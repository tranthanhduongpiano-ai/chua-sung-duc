import { Viewer } from "../lib/psv-core.js";
import { MarkersPlugin } from "../lib/psv-markers-plugin.js";
import { VirtualTourPlugin } from "../lib/psv-virtual-tour-plugin.js";
import { AutorotatePlugin } from "../lib/psv-autorotate-plugin.js";
import { SITE, SPOTS, SCENES, PHOTOS, PLAN } from "./data.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const deg = (d) => (d * Math.PI) / 180;
const toDeg = (r) => (r * 180) / Math.PI;
const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
// máy yếu / màn nhỏ: dùng ảnh 360 bản nhẹ (6144 px) và không tải trước cảnh kế bên
const maxTex = (() => { try { const g = document.createElement("canvas").getContext("webgl"); return g ? g.getParameter(g.MAX_TEXTURE_SIZE) : 4096; } catch { return 4096; } })();
const LITE = matchMedia("(max-width: 900px)").matches || maxTex < 8192;
const panoSrc = (src) => (LITE ? src.replace(/\.jpg$/, "-m.jpg") : src);
const sceneById = Object.fromEntries(SCENES.map((s) => [s.id, s]));
// điểm chụp mặc định của mỗi điểm thông tin: điểm chụp đầu tiên có nó
const HOME_SCENE = {};
for (const sc of SCENES) for (const s of sc.spots) HOME_SCENE[s.id] ??= sc.id;
// chưa có ảnh 360 (đang chụp lại): tour vẫn mở đủ khung, phần ảnh là khung chờ
const EMPTY = SCENES.length === 0;
const FIRST = EMPTY ? null : SCENES[0].id;

document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-goto]");
  if (g) {
    e.preventDefault();
    const [scene, spot] = g.dataset.goto.split(":");
    openTour({ scene, spot, skipIntro: true });
    return;
  }
  const st = e.target.closest("[data-start]");
  if (st) { e.preventDefault(); openTour({}); }
});

/* ---------------- tour 360° ---------------- */
$("#t-intro-sub").textContent = SITE.tourSub;
const app = $("#tour-app");
const panel = $("#t-panel");
let viewer = null, markers = null, tour = null, autorotate = null;
let started = false, currentId = FIRST, pendingSpot = null, panelKind = null, lightIndex = 0;

function makeArrow() {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "tour-arrow";
  b.setAttribute("aria-label", "Đi tới điểm chụp khác");
  b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle class="ring" cx="50" cy="50" r="44" fill="rgba(20,12,8,.55)" stroke="#fff" stroke-width="5"/>
    <path d="M28 60 L50 36 L72 60" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return b;
}

function makeMarker(sc, s) {
  const info = SPOTS[s.id];
  return {
    id: `${sc.id}__${s.id}`,
    position: { yaw: deg(s.yaw), pitch: deg(s.pitch) },
    html: `<span class="spot" role="button" aria-label="${esc(info.title)}"><span class="spot-dot">${icon("i")}</span><span class="spot-label">${esc(info.title)}</span></span>`,
    anchor: "center center",
    zIndex: 20,
    data: { spot: s.id },
  };
}

function initViewer(startId) {
  const sc = sceneById[startId];
  const nodes = SCENES.map((n) => ({
    id: n.id,
    panorama: panoSrc(n.panorama),
    thumbnail: n.thumb,
    name: n.name,
    caption: `${SITE.name} · ${n.name}`,
    links: n.links.map((l) => ({ nodeId: l.to, position: { yaw: deg(l.yaw), pitch: deg(-10) } })),
    markers: n.spots.map((s) => makeMarker(n, s)),
  }));
  viewer = new Viewer({
    container: $("#viewer"),
    navbar: false,
    defaultYaw: deg(sc.start.yaw),
    defaultPitch: deg(sc.start.pitch),
    defaultZoomLvl: 10,
    minFov: 35,
    maxFov: 100,
    mousewheelCtrlKey: false,
    touchmoveTwoFingers: false,
    loadingTxt: "Đang tải ảnh 360°…",
    lang: {
      loadError: "Không tải được ảnh 360°.",
      webglError: "Trình duyệt này không hỗ trợ WebGL.",
      twoFingers: "Dùng hai ngón tay để di chuyển",
      ctrlZoom: "Giữ Ctrl và lăn chuột để phóng to",
    },
    plugins: [
      [MarkersPlugin, {}],
      [AutorotatePlugin, { autostartDelay: null, autostartOnIdle: false, autorotateSpeed: "0.8rpm", autorotatePitch: deg(4) }],
      [VirtualTourPlugin, {
        positionMode: "manual",
        renderMode: "3d",
        nodes,
        startNodeId: startId,
        preload: () => !LITE,
        transitionOptions: { showLoader: true, speed: "25rpm", effect: "fade", rotation: true },
        arrowStyle: { element: makeArrow, size: { width: 70, height: 70 } },
        getLinkTooltip: (content, link) => `Đi tới: ${esc(sceneById[link.nodeId]?.name ?? "")}`,
      }],
    ],
  });
  markers = viewer.getPlugin(MarkersPlugin);
  tour = viewer.getPlugin(VirtualTourPlugin);
  autorotate = viewer.getPlugin(AutorotatePlugin);

  tour.addEventListener("node-changed", ({ node }) => {
    currentId = node.id;
    paintScene();
    if (pendingSpot) { const p = pendingSpot; pendingSpot = null; focusSpot(p); }
  });
  markers.addEventListener("select-marker", ({ marker }) => openSpot(marker.data.spot));
  viewer.addEventListener("position-updated", ({ position }) => paintCone(position.yaw));
  autorotate.addEventListener("autorotate", ({ autorotateEnabled }) => press("rotate", autorotateEnabled));
  viewer.addEventListener("ready", () => {
    if (!started && !reduceMotion) autorotate.start();
    paintCone(viewer.getPosition().yaw);
  }, { once: true });
}

function openTour({ scene = FIRST, spot = null, skipIntro = false } = {}) {
  const wasHidden = app.hidden;
  app.hidden = false;
  document.body.style.overflow = "hidden";
  if (location.hash !== "#tour") history.pushState(null, "", "#tour");
  if (skipIntro && !started) startTour(false);
  if (EMPTY) {
    if (!viewer) { viewer = "empty"; initEmpty(); }
    if (spot) openSpot(spot);
  } else if (!viewer) {
    currentId = scene;
    pendingSpot = spot;
    initViewer(scene);
    buildStrip();
    buildMap();
    paintScene();
  } else if (scene !== currentId) {
    pendingSpot = spot;
    goScene(scene);
  } else if (spot) {
    focusSpot(spot);
  }
  if (wasHidden) setTimeout(() => $(started ? "#t-menu" : "#t-start").focus(), 50);
}

function initEmpty() {
  $("#viewer").innerHTML = `<div class="v-empty" role="note">
    <svg aria-hidden="true"><use href="#i-360"/></svg>
    <b>Ảnh 360° đang được chụp lại</b>
    <p>Tour sẽ có ảnh mới sau đợt chụp bằng máy ảnh 360. Trong lúc chờ, bạn vẫn xem được hiện vật, ảnh tư liệu và nghe thuyết minh.</p>
  </div>`;
  buildStrip();
  buildMap();
  paintScene();
}

function closeTour() {
  stopSpeech();
  closePanel();
  closeLight();
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  autorotate?.stop();
  app.hidden = true;
  document.body.style.overflow = "";
  if (location.hash === "#tour") history.pushState(null, "", location.pathname + location.search);
}

function startTour(stopRotate = true) {
  started = true;
  const ti = $("#t-intro");
  if (reduceMotion || ti.hidden) ti.hidden = true;
  else { ti.classList.add("out"); setTimeout(() => { ti.hidden = true; ti.classList.remove("out"); }, 340); }
  if (stopRotate) autorotate?.stop();
  showStrip(false);
  if (innerWidth > 900) showMap(true);
}

function goScene(id, spot = null) {
  if (EMPTY) { if (spot) openSpot(spot); return; }
  if (spot) pendingSpot = spot;
  if (id === currentId) {
    const s = sceneById[id].start;
    viewer.animate({ yaw: deg(s.yaw), pitch: deg(s.pitch), speed: "10rpm" });
    if (pendingSpot) { const p = pendingSpot; pendingSpot = null; focusSpot(p); }
    return;
  }
  const s = sceneById[id].start;
  tour.setCurrentNode(id, { rotateTo: { yaw: deg(s.yaw), pitch: deg(s.pitch) } }).catch(() => {});
}

function focusSpot(spotId) {
  if (EMPTY) return openSpot(spotId);
  const s = sceneById[currentId].spots.find((x) => x.id === spotId);
  if (!s) {
    // hiện vật chưa gắn với điểm chụp nào: mở thẳng bảng thông tin
    if (!HOME_SCENE[spotId] || HOME_SCENE[spotId] === currentId) return openSpot(spotId);
    goScene(HOME_SCENE[spotId], spotId); return;
  }
  const target = { yaw: deg(s.yaw), pitch: deg(s.pitch), zoom: 30 };
  if (reduceMotion) { viewer.rotate(target); viewer.zoom(30); openSpot(spotId); return; }
  viewer.animate({ ...target, speed: "8rpm" }).then(() => openSpot(spotId));
}

function paintScene() {
  if (EMPTY) {
    $("#t-scene").textContent = "Ảnh 360° đang cập nhật";
    if (panelKind === "spots" || panelKind === "menu") renderListPanel(panelKind);
    return;
  }
  const sc = sceneById[currentId];
  $("#t-scene").textContent = `Điểm ${sc.no} · ${sc.name}`;
  $$("#t-strip button").forEach((b) => b.setAttribute("aria-current", String(b.dataset.scene === currentId)));
  $$("#t-map-svg .node").forEach((n) => n.classList.toggle("on", n.dataset.node === currentId));
  const cone = $("#cone");
  if (cone) cone.setAttribute("data-x", sc.plan.x);
  if (panelKind === "spots" || panelKind === "menu") renderListPanel(panelKind);
  if (viewer) paintCone(viewer.getPosition().yaw);
}

/* ---------- bảng bên ---------- */
function openPanel(kind, html) {
  panelKind = kind;
  panel.innerHTML = `<button class="icon-btn x" type="button" data-close-panel aria-label="Đóng bảng">${icon("close")}</button>${html}`;
  panel.hidden = false;
  panel.scrollTop = 0;
  app.classList.add("panel-open");
  press("intro", kind === "intro");
  press("spots", kind === "spots" || kind === "menu");
}
function closePanel() {
  panel.hidden = true;
  panelKind = null;
  app.classList.remove("panel-open");
  press("intro", false);
  press("spots", false);
}

function openSpot(id) {
  const s = SPOTS[id];
  if (!s) return;
  const todo = s.pending ? `<div class="todo"><b>Phần chờ bổ sung.</b> ${esc(s.pending.replace(/^CHỜ BỔ SUNG:\s*/, ""))}</div>` : "";
  openPanel("spot", `
    <div class="ph"><img src="${s.img}" alt="${esc(s.title)}" width="1200" height="900"></div>
    <div class="in">
      <span class="kicker">${esc(s.kicker)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      ${todo}
      <div class="row"><button class="btn btn-red btn-sm" type="button" data-speak="${id}">${icon("sound")}Nghe thuyết minh</button></div>
    </div>`);
}

function openIntro() {
  openPanel("intro", `
    <div class="ph"><img src="${SITE.introImg}" alt="${esc(SITE.name)}" width="1200" height="900"></div>
    <div class="in">
      <span class="kicker">${esc(SITE.place)}</span>
      <h3>${esc(SITE.name)}</h3>
      <p>${esc(SITE.intro)}</p>
      <h4>Các điểm chụp</h4>
      ${sceneList()}
    </div>`);
}

function sceneList() {
  if (EMPTY) return `<p class="note-empty">Chưa có điểm chụp. Ảnh 360° sẽ được thêm sau đợt chụp lại.</p>`;
  return `<ul class="list">${SCENES.map((sc) => `<li><button type="button" data-scene-go="${sc.id}" aria-current="${sc.id === currentId}">
    <img src="${sc.thumb}" alt="" width="640" height="400"><span><b>${sc.no}. ${esc(sc.name)}</b><small>${sc.spots.length} điểm thông tin</small></span></button></li>`).join("")}</ul>`;
}

function renderListPanel(kind) {
  const sc = EMPTY ? null : sceneById[currentId];
  const here = EMPTY ? [] : sc.spots.map((s) => s.id);
  const others = Object.keys(SPOTS).filter((id) => !here.includes(id));
  const item = (id, where) => `<li><button type="button" data-spot-go="${id}"><img src="${SPOTS[id].img}" alt="" width="1200" height="900">
    <span><b>${esc(SPOTS[id].title)}</b><small>${where}</small></span></button></li>`;
  const html = `<div class="in">
    ${kind === "menu" ? `<h4>Các điểm chụp</h4>${sceneList()}` : ""}
    ${EMPTY ? `<h4>Các điểm thông tin</h4><ul class="list">${others.map((id) => item(id, esc(SPOTS[id].kicker))).join("")}</ul>` : `
    ${here.length ? `<h4>Điểm thông tin tại đây</h4>
    <ul class="list">${here.map((id) => item(id, esc(SPOTS[id].kicker))).join("")}</ul>` : ""}
    ${others.length ? `<h4>${here.length ? "Ở điểm chụp khác" : "Các điểm thông tin"}</h4><ul class="list">${others.map((id) => item(id, HOME_SCENE[id] ? `Điểm ${sceneById[HOME_SCENE[id]].no} · ${esc(sceneById[HOME_SCENE[id]].name)}` : esc(SPOTS[id].kicker))).join("")}</ul>` : ""}`}
  </div>`;
  openPanel(kind, `<div style="height:44px"></div>${html}`);
}

/* ---------- dải cảnh + bản đồ ---------- */
function buildStrip() {
  if (EMPTY) { $("#t-strip").innerHTML = `<p class="note-empty">Các cảnh 360° sẽ hiện ở đây sau đợt chụp lại.</p>`; return; }
  $("#t-strip").innerHTML = SCENES.map((sc) => `<button type="button" data-scene-go="${sc.id}" aria-current="${sc.id === currentId}">
    <img src="${sc.thumb}" alt="" width="640" height="400"><span>${sc.no}. ${esc(sc.name)}</span></button>`).join("");
}
function showStrip(on) {
  const strip = $("#t-strip");
  strip.hidden = !on;
  press("scenes", on);
  // đẩy mũi tên dưới nền lên trên dải ảnh để không bị che
  const arrows = $("#viewer .psv-virtual-tour-arrows");
  if (arrows) arrows.style.marginBottom = on ? `${strip.offsetHeight + 16}px` : "";
}
function showMap(on) { $("#t-map").hidden = !on; press("map", on); }

function buildMap() {
  if (EMPTY) { $("#t-map-svg").innerHTML = `<p class="note-empty">Sơ đồ vị trí các điểm chụp sẽ có khi có ảnh 360°.</p>`; return; }
  const v = PLAN.view;
  const k = Math.max(1, v.w / 38); // so do lon hon thi phong to nut va chu theo
  // nhan moc: chon vi tri lech it de khong de len so diem chup
  const nodesXY = SCENES.map((sc) => [sc.plan.x, -sc.plan.y]);
  const placed = [];
  const spotFor = (x, y, txt) => {
    const w = txt.length * 0.48 * k, h = 1.1 * k;
    let best = null;
    for (const [dx, dy] of [[0, 0], [0, -1.6], [0, 1.9], [0, -3.2], [0, 3.4], [2.5, 0], [-2.5, 0]]) {
      const cx = x + dx * k, cy = y + dy * k;
      let pen = 0;
      for (const [nx, ny] of nodesXY) {
        const ox = Math.max(0, Math.abs(nx - cx) - w / 2), oy = Math.max(0, Math.abs(ny - (cy - h / 3)) - h / 2);
        const d = Math.hypot(ox, oy);
        if (d < 1.3 * k) pen += 1.3 * k - d;
      }
      for (const [px, py, pw] of placed) if (Math.abs(px - cx) < (pw + w) / 2 && Math.abs(py - cy) < h) pen += 2 * k;
      pen += Math.hypot(dx, dy) * 0.05 * k;
      if (!best || pen < best[0]) best = [pen, cx, cy, w];
    }
    placed.push([best[1], best[2], best[3]]);
    return best;
  };
  let svg = `<svg viewBox="${v.x} ${v.y} ${v.w} ${v.h}" style="--k:${k}" role="img" aria-label="Sơ đồ khuôn viên chùa và vị trí các điểm chụp">`;
  for (const s of PLAN.shapes) {
    if (s.type === "rect") {
      svg += `<rect class="${s.cls}" x="${s.x}" y="${-(s.y + s.h)}" width="${s.w}" height="${s.h}" rx=".35" stroke-width=".12"/>`;
      const ty = s.cls === "main" ? -(s.y + s.h / 2) + 0.35 : -s.y + 1.15;
      if (s.label) svg += `<text x="${s.x + s.w / 2}" y="${ty}" text-anchor="middle">${s.label}</text>`;
    } else if (s.type === "circle") {
      svg += `<circle class="${s.cls}" cx="${s.x}" cy="${-s.y}" r="${s.r}" stroke-width=".1"/>`;
      if (s.label) svg += `<text x="${s.x}" y="${-s.y + s.r + 1.1}" text-anchor="middle">${s.label}</text>`;
    } else if (s.type === "label") {
      const [, lx, ly] = spotFor(s.x, -s.y, s.label);
      svg += `<circle class="lm-dot" cx="${s.x}" cy="${-s.y}" r="${0.28 * k}"/><text class="lm" x="${lx}" y="${ly}" text-anchor="middle" font-size="${0.95 * k}">${s.label}</text>`;
    } else if (s.type === "gate") {
      svg += `<path class="gate" d="M${s.x - 0.9} ${-s.y + 0.7} v-1.4 h1.8 v1.4" stroke-width=".18"/><text x="${s.x}" y="${-s.y + 1.9}" text-anchor="middle">${s.label}</text>`;
    }
  }
  svg += `<g id="cone"><path class="cone" d="M0 0 L${-2.6 * k} ${-5.6 * k} A${6.2 * k} ${6.2 * k} 0 0 1 ${2.6 * k} ${-5.6 * k} Z"/></g>`;
  for (const sc of SCENES) {
    svg += `<g class="node${sc.id === currentId ? " on" : ""}" data-node="${sc.id}" transform="translate(${sc.plan.x} ${-sc.plan.y})" role="button" aria-label="Đi tới điểm ${sc.no}">
      <circle r="${0.95 * k}" stroke-width="${0.16 * k}"/><text y="${0.32 * k}" text-anchor="middle" font-size="${0.85 * k}">${sc.no}</text></g>`;
  }
  svg += `</svg>`;
  $("#t-map-svg").innerHTML = svg;
  $$("#t-map-svg .node").forEach((n) => n.addEventListener("click", () => { started || startTour(); goScene(n.dataset.node); }));
}
function paintCone(yaw) {
  if (EMPTY) return;
  const cone = $("#cone");
  if (!cone) return;
  const sc = sceneById[currentId];
  cone.setAttribute("transform", `translate(${sc.plan.x} ${-sc.plan.y}) rotate(${toDeg(yaw) + sc.plan.offset})`);
}

/* ---------- ảnh tư liệu ---------- */
function openLight(i = 0) {
  lightIndex = (i + PHOTOS.length) % PHOTOS.length;
  const p = PHOTOS[lightIndex];
  const img = $("#t-light-img");
  img.src = p.src;
  img.alt = p.cap;
  $("#t-light-cap").textContent = `${lightIndex + 1}/${PHOTOS.length} · ${p.cap}`;
  const th = $("#t-light-thumbs");
  if (!th.children.length) {
    th.innerHTML = PHOTOS.map((q, k) => `<button type="button" data-light="${k}" aria-label="${esc(q.cap)}"><img src="${q.thumb}" alt="" width="64" height="64"></button>`).join("");
  }
  $$("button", th).forEach((b) => b.setAttribute("aria-current", String(Number(b.dataset.light) === lightIndex)));
  $("#t-light").hidden = false;
  press("photos", true);
}
function closeLight() { $("#t-light").hidden = true; press("photos", false); }

/* ---------- thuyết minh (giọng đọc của máy) ---------- */
let speaking = false;
function stopSpeech() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  speaking = false;
  press("voice", false);
}
function getViVoice() {
  return new Promise((resolve) => {
    const pick = () => speechSynthesis.getVoices().find((v) => /^vi/i.test(v.lang));
    const v = pick();
    if (v || speechSynthesis.getVoices().length) return resolve(v || null);
    speechSynthesis.addEventListener("voiceschanged", () => resolve(pick() || null), { once: true });
    setTimeout(() => resolve(pick() || null), 1200);
  });
}
async function speak(text) {
  if (!("speechSynthesis" in window)) { toast("Trình duyệt này không hỗ trợ đọc thuyết minh."); return; }
  stopSpeech();
  const voice = await getViVoice();
  if (!voice) { toast("Thiết bị này chưa có giọng đọc tiếng Việt. Bản chính thức sẽ dùng file ghi âm thuyết minh."); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice; u.lang = voice.lang; u.rate = 0.95;
  u.onend = u.onerror = () => { speaking = false; press("voice", false); };
  speechSynthesis.speak(u);
  speaking = true;
  press("voice", true);
}
function narrationFor() {
  if (panelKind === "spot") {
    const id = panel.querySelector("[data-speak]")?.dataset.speak;
    if (id) return `${SPOTS[id].title}. ${SPOTS[id].text}`;
  }
  if (EMPTY) return `${SITE.name}. ${SITE.intro}`;
  const sc = sceneById[currentId];
  return `${SITE.name}. Điểm ${sc.no}, ${sc.name}. ${sc.desc}`;
}

/* ---------- tiện ích ---------- */
function press(act, on) {
  const b = $(`.rb[data-act="${act}"]`);
  if (b) b.setAttribute("aria-pressed", String(!!on));
}
let toastTimer = 0;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 4200);
}
const canFull = !!(document.fullscreenEnabled && app.requestFullscreen);
if (!canFull) $('.rb[data-act="full"]').hidden = true;
document.addEventListener("fullscreenchange", () => press("full", !!document.fullscreenElement));

/* ---------- sự kiện trong tour ---------- */
$("#t-start").addEventListener("click", () => startTour());
$("#t-close").addEventListener("click", closeTour);
$("#t-menu").addEventListener("click", () => (panelKind === "menu" ? closePanel() : renderListPanel("menu")));

app.addEventListener("click", (e) => {
  const t = e.target;
  if (t.closest("[data-close-panel]")) return closePanel();
  if (t.closest("[data-close-light]")) return closeLight();
  const step = t.closest("[data-light-step]");
  if (step) return openLight(lightIndex + Number(step.dataset.lightStep));
  const li = t.closest("[data-light]");
  if (li) return openLight(Number(li.dataset.light));
  const sg = t.closest("[data-scene-go]");
  if (sg) { started || startTour(); if (panelKind && panelKind !== "spot") closePanel(); return goScene(sg.dataset.sceneGo); }
  const sp = t.closest("[data-spot-go]");
  if (sp) { closePanel(); return focusSpot(sp.dataset.spotGo); }
  const spk = t.closest("[data-speak]");
  if (spk) return speaking ? stopSpeech() : speak(narrationFor());
  const rb = t.closest(".rb");
  if (rb) {
    if (!started) startTour();
    const on = rb.getAttribute("aria-pressed") === "true";
    switch (rb.dataset.act) {
      case "intro": return on ? closePanel() : openIntro();
      case "scenes": return showStrip(!on);
      case "spots": return on ? closePanel() : renderListPanel("spots");
      case "photos": return on ? closeLight() : openLight(lightIndex);
      case "map": return showMap(!on);
      case "voice": return speaking ? stopSpeech() : speak(narrationFor());
      case "rotate": return EMPTY ? toast("Chưa có ảnh 360° để tự xoay.") : autorotate?.toggle();
      case "full":
        if (document.fullscreenElement) return document.exitFullscreen().catch(() => {});
        return app.requestFullscreen().catch(() => toast("Thiết bị này không cho bật toàn màn hình."));
    }
  }
});

document.addEventListener("keydown", (e) => {
  if (app.hidden) return;
  if (!$("#t-light").hidden) {
    if (e.key === "Escape") closeLight();
    if (e.key === "ArrowRight") openLight(lightIndex + 1);
    if (e.key === "ArrowLeft") openLight(lightIndex - 1);
    return;
  }
  if (e.key === "Escape") { if (!panel.hidden) closePanel(); else closeTour(); }
});

addEventListener("hashchange", () => {
  if (location.hash === "#tour" && app.hidden) openTour({});
  else if (location.hash !== "#tour" && !app.hidden) closeTour();
});
if (location.hash === "#tour") openTour({});

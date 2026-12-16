import { Viewer } from "../lib/psv-core.js";
import { MarkersPlugin } from "../lib/psv-markers-plugin.js";
import { VirtualTourPlugin } from "../lib/psv-virtual-tour-plugin.js";
import { AutorotatePlugin } from "../lib/psv-autorotate-plugin.js";
import { makeDiem } from "./diem-di-toi.js";
import { senCheChan } from "./che-chan-may.js"; // đóa sen che chân máy ở đáy ảnh (Drake duyệt 4/12/2026), dùng chung 3 web chùa
import { SITE, AREAS, SPOTS, SCENES, PHOTOS, PLAN } from "./data.js";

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
const panoSrc = (src) => (LITE ? src.replace(/\.(jpg|webp)$/, "-m.$1") : src);
// ảnh chú thích: tên ngắn -> assets/photo/<tên>.jpg, bản nhỏ là <tên>-t.jpg
const full = (n) => (n.includes("/") ? n : `assets/photo/${n}.jpg`);
const thumb = (n) => (n.includes("/") ? n : `assets/photo/${n}-t.jpg`);
const areaById = Object.fromEntries(AREAS.map((a) => [a.id, a]));
// Mỗi ảnh 360 chụp theo một hướng khác nhau. Xoay tất cả về chung một hướng (0 = từ cổng nhìn vào chánh điện)
// để bước qua mũi tên thì vẫn nhìn về đúng phía cũ, không bị giật hướng.
for (const sc of SCENES) {
  const o = sc.plan.offset;
  sc.pan = o;
  sc.start.yaw += o;
  for (const l of sc.links) { l.yaw += o; if (l.at) l.at = [l.at[0] + o, l.at[1]]; }
  for (const m of sc.spots) m.yaw += o;
  sc.plan.offset = 0;
}
const sceneById = Object.fromEntries(SCENES.map((s) => [s.id, s]));
// Góc nhìn: giữ bề ngang khoảng 98 độ. Rộng hơn thì hai mép bị kéo dãn, xoay sẽ thấy cong và chóng mặt.
const MIN_FOV = 30;
function fovFor() {
  const r = $("#viewer").getBoundingClientRect();
  const a = (r.width || innerWidth) / (r.height || innerHeight);
  const vertical = (h, lo, hi) => Math.min(hi, Math.max(lo, toDeg(2 * Math.atan(Math.tan(deg(h) / 2) / a))));
  return { base: vertical(98, 40, 80), max: vertical(110, 46, 88) };
}
const zoomOf = (fov, max) => ((max - fov) / (max - MIN_FOV)) * 100;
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

// Điểm đi tới (mẫu "Vòng Thiền", xem diem-di-toi.js). Vị trí: l.at = [yaw, pitch] là chỗ đã chọn trên nền lối đi
// (soạn ở cong-cu-ghep-360/v5-insta360/dat.json); không có thì tính theo hướng và khoảng cách tới điểm kế.
const CAM_H = 1.5; // chiều cao máy quay (mét), để tính vòng nằm xa hay gần trên nền
function linkPlace(from, l) {
  const a = from.plan, b = sceneById[l.to].plan;
  const d = Math.max(0.8, Math.hypot(b.x - a.x, b.y - a.y));
  const [yaw, pitch] = l.at || [l.yaw, -Math.min(19, Math.max(7, toDeg(Math.atan2(CAM_H, d))))];
  const far = CAM_H / Math.tan(deg(-pitch)); // khoảng cách trên nền tại chỗ đặt vòng
  return { yaw, pitch, flat: Math.min(0.62, Math.max(0.3, Math.sin(deg(-pitch)) * 1.35)), size: Math.min(1.15, Math.max(0.68, 1.28 - far * 0.055)) };
}
function makeArrow(link) {
  const d = link.data;
  return makeDiem({ label: `Đi tới: ${sceneById[link.nodeId].name}`, flat: d.flat, size: d.size, wait: -d.k * 0.53 });
}

function makeMarker(sc, s) {
  const info = SPOTS[s.id];
  const quiet = sc.spots.length > 6 ? " quiet" : ""; // nhiều chấm: chỉ hiện tên khi rê chuột
  return {
    id: `${sc.id}__${s.id}`,
    position: { yaw: deg(s.yaw), pitch: deg(s.pitch) },
    html: `<span class="spot${quiet}" role="button" aria-label="${esc(info.title || info.kicker)}"><span class="spot-dot">${icon("i")}</span>${info.title ? `<span class="spot-label">${esc(info.title)}</span>` : ""}</span>`,
    anchor: "center center",
    zIndex: 20,
    data: { spot: s.id },
  };
}

// lúc tới nơi không ngước quá cao, để còn thấy vòng tròn đi tiếp trên nền
const startPitch = (sc) => Math.min(sc.start.pitch, Math.max(-4, fovFor().base / 2 - 36));

function initViewer(startId) {
  const sc = sceneById[startId];
  const fov = fovFor();
  const nodes = SCENES.map((n) => ({
    id: n.id,
    panorama: panoSrc(n.panorama),
    thumbnail: n.thumb,
    name: n.name,
    sphereCorrection: { pan: deg(-n.pan) },
    caption: `${SITE.name} · ${n.name}`,
    links: n.links.map((l, k) => {
      const place = linkPlace(n, l);
      return { nodeId: l.to, position: { yaw: deg(place.yaw), pitch: deg(place.pitch) }, data: { ...place, k } };
    }),
    markers: [senCheChan("assets/img/sen-che-chan.webp"), ...n.spots.map((s) => makeMarker(n, s))],
  }));
  viewer = new Viewer({
    container: $("#viewer"),
    navbar: false,
    defaultYaw: deg(sc.start.yaw),
    defaultPitch: deg(startPitch(sc)),
    sphereCorrection: { pan: deg(-sc.pan) },
    minFov: MIN_FOV,
    maxFov: fov.max,
    defaultZoomLvl: zoomOf(fov.base, fov.max),
    moveInertia: false, // kéo tới đâu ảnh theo tới đó, không trôi thêm
    moveSpeed: 1.25,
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
      [AutorotatePlugin, { autostartDelay: null, autostartOnIdle: false, autorotateSpeed: "0.5rpm", autorotatePitch: null }],
      [VirtualTourPlugin, {
        positionMode: "manual",
        renderMode: "2d",
        nodes,
        startNodeId: startId,
        preload: () => !LITE,
        // qua điểm khác: mờ dần tại chỗ, giữ nguyên hướng đang nhìn và độ phóng, máy quay không xoay
        transitionOptions: () => {
          const p = viewer.getPosition();
          return { showLoader: true, effect: "fade", rotation: false, speed: 700, rotateTo: { yaw: p.yaw, pitch: Math.abs(p.pitch) > deg(25) ? 0 : p.pitch }, zoomTo: viewer.getZoomLevel() };
        },
        arrowStyle: { element: makeArrow, size: { width: 84, height: 84 } },
        showLinkTooltip: false,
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
  markers.addEventListener("select-marker", ({ marker }) => { if (marker.data?.spot) openSpot(marker.data.spot); });
  // xoay ngang/dọc máy hoặc đổi cỡ cửa sổ: tính lại góc nhìn (giữ nguyên nếu người xem đã tự phóng)
  let fovNow = fov;
  viewer.addEventListener("size-updated", () => {
    const f = fovFor();
    const asIs = Math.abs(viewer.state.vFov - fovNow.base) < 2;
    const keep = viewer.state.vFov;
    viewer.setOptions({ maxFov: f.max });
    viewer.zoom(zoomOf(asIs ? f.base : Math.min(keep, f.max), f.max));
    fovNow = f;
  });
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
    viewer.animate({ yaw: deg(s.yaw), pitch: deg(startPitch(sceneById[id])), speed: "6rpm" });
    if (pendingSpot) { const p = pendingSpot; pendingSpot = null; focusSpot(p); }
    return;
  }
  const s = sceneById[id].start;
  tour.setCurrentNode(id, { rotateTo: { yaw: deg(s.yaw), pitch: deg(startPitch(sceneById[id])) } }).catch(() => {});
}

function focusSpot(spotId) {
  if (EMPTY) return openSpot(spotId);
  const s = sceneById[currentId].spots.find((x) => x.id === spotId);
  if (!s) {
    // hiện vật chưa gắn với điểm chụp nào: mở thẳng bảng thông tin
    if (!HOME_SCENE[spotId] || HOME_SCENE[spotId] === currentId) return openSpot(spotId);
    goScene(HOME_SCENE[spotId], spotId); return;
  }
  const target = { yaw: deg(s.yaw), pitch: deg(s.pitch) };
  if (reduceMotion) { viewer.rotate(target); openSpot(spotId); return; }
  viewer.animate({ ...target, speed: "6rpm" }).then(() => openSpot(spotId));
}

function paintScene() {
  if (EMPTY) {
    $("#t-scene").textContent = "Ảnh 360° đang cập nhật";
    if (panelKind === "spots" || panelKind === "menu") renderListPanel(panelKind);
    return;
  }
  const sc = sceneById[currentId];
  $("#t-scene").textContent = `${areaById[sc.area].name} · ${sc.name}`;
  if (stripArea !== sc.area || !$("#t-strip").children.length) { stripArea = sc.area; buildStrip(); }
  $$("#t-strip [data-scene-go]").forEach((b) => b.setAttribute("aria-current", String(b.dataset.sceneGo === currentId)));
  centerStrip();
  buildMap();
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
  const shots = s.imgs;
  const more = shots.length > 1 ? `<div class="shots">${shots.map((m, k) => `<button type="button" data-shot="${k}" data-of="${id}" aria-label="Xem ảnh ${k + 1}: ${esc(m.cap || s.title)}"><img src="${thumb(m.n)}" alt="" loading="lazy"></button>`).join("")}</div>` : "";
  openPanel("spot", `
    <button class="ph${shots[0].tall ? " tall" : ""}" type="button" data-shot="0" data-of="${id}" aria-label="Phóng to ảnh ${esc(s.title)}"><img src="${full(shots[0].n)}" alt="${esc(shots[0].cap || s.title)}"><span class="zoom">${icon("image")}Phóng to</span></button>
    ${more}
    <div class="in">
      <span class="kicker">${esc(s.kicker)}</span>
      ${s.title ? `<h3>${esc(s.title)}</h3>` : ""}
      ${richText(s.text)}
      ${todo}
      ${s.title || s.text ? `<div class="row"><button class="btn btn-red btn-sm" type="button" data-speak="${id}">${icon("sound")}Nghe thuyết minh</button></div>` : ""}
    </div>`);
}

/* Nội dung dấu: dòng "# ..." là tiêu đề nhỏ; dòng "§Hán|phiên âm|nghĩa" là một khối chữ Hán */
function richText(text) {
  if (!text) return "";
  return text.split("\n").map((t) => {
    if (t.startsWith("# ")) return `<h5 class="sub">${esc(t.slice(2))}</h5>`;
    if (t.startsWith("§")) {
      const [han, am, nghia] = t.slice(1).split("|");
      return `<div class="hb">${han ? `<p class="hb-han" lang="zh-Hant">${esc(han)}</p>` : ""}${am ? `<p class="hb-am">${esc(am)}</p>` : ""}${nghia ? `<p class="hb-nghia">${esc(nghia)}</p>` : ""}</div>`;
    }
    return `<p>${esc(t)}</p>`;
  }).join("");
}
function plainText(text) {
  return (text || "").split("\n").map((t) => {
    if (t.startsWith("# ")) return t.slice(2) + ".";
    if (t.startsWith("§")) { const [, am, nghia] = t.slice(1).split("|"); return [am, nghia].filter(Boolean).join(": ") + "."; }
    return t;
  }).join(" ");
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

// danh sách gấp theo khu vực; khu vực đang đứng thì mở sẵn
function byArea(items, areaOf, row) {
  const now = EMPTY ? null : sceneById[currentId].area;
  return AREAS.map((a) => {
    const own = items.filter((x) => areaOf(x) === a.id);
    if (!own.length) return "";
    return `<details class="grp"${a.id === now ? " open" : ""}><summary>${esc(a.name)}<small>${own.length}</small></summary><ul class="list">${own.map(row).join("")}</ul></details>`;
  }).join("");
}

function sceneList() {
  if (EMPTY) return `<p class="note-empty">Chưa có điểm chụp. Ảnh 360° sẽ được thêm sau đợt chụp lại.</p>`;
  return byArea(SCENES, (sc) => sc.area, (sc) => `<li><button type="button" data-scene-go="${sc.id}" aria-current="${sc.id === currentId}">
    <img src="${sc.thumb}" alt="" width="640" height="400" loading="lazy"><span><b>${sc.no}. ${esc(sc.name)}</b><small>${sc.spots.length ? `${sc.spots.length} điểm thông tin` : "Điểm ngắm cảnh"}</small></span></button></li>`);
}

function renderListPanel(kind) {
  const sc = EMPTY ? null : sceneById[currentId];
  const here = EMPTY ? [] : sc.spots.map((s) => s.id);
  const others = Object.keys(SPOTS).filter((id) => !here.includes(id));
  const item = (id) => `<li><button type="button" data-spot-go="${id}"><img src="${thumb(SPOTS[id].imgs[0].n)}" alt="" loading="lazy">
    <span><b>${esc(SPOTS[id].title || "Ảnh")}</b><small>${esc(SPOTS[id].kicker)}</small></span></button></li>`;
  const html = `<div class="in">
    ${kind === "menu" ? `<h4>Các điểm chụp</h4>${sceneList()}` : ""}
    ${here.length ? `<h4>Điểm thông tin tại đây</h4><ul class="list">${here.map(item).join("")}</ul>` : ""}
    ${others.length ? `<h4>${here.length ? "Ở điểm chụp khác" : "Các điểm thông tin"}</h4>${EMPTY
      ? `<ul class="list">${others.map(item).join("")}</ul>`
      : byArea(others, (id) => sceneById[HOME_SCENE[id]]?.area ?? AREAS[0].id, item)}` : ""}
  </div>`;
  openPanel(kind, `<div style="height:44px"></div>${html}`);
}

/* ---------- dải cảnh + bản đồ ---------- */
let stripArea = EMPTY ? null : SCENES[0].area;
function buildStrip() {
  if (EMPTY) { $("#t-strip").innerHTML = `<p class="note-empty">Các cảnh 360° sẽ hiện ở đây sau đợt chụp lại.</p>`; return; }
  $("#t-strip").innerHTML = `<div class="areas">${AREAS.map((a) => `<button type="button" data-area="${a.id}" aria-pressed="${a.id === stripArea}">${esc(a.name)}</button>`).join("")}</div>
  <div class="thumbs-row">${SCENES.filter((sc) => sc.area === stripArea).map((sc) => `<button type="button" data-scene-go="${sc.id}" aria-current="${sc.id === currentId}">
    <img src="${sc.thumb}" alt="" width="640" height="400" loading="lazy"><span>${sc.no}. ${esc(sc.name)}</span></button>`).join("")}</div>`;
  centerStrip();
}
// cuộn ngang dải cảnh tới mục đang chọn (không dùng scrollIntoView để khỏi đẩy cả trang)
function centerStrip() {
  for (const q of ['.areas [aria-pressed="true"]', '.thumbs-row [aria-current="true"]']) {
    const b = $(`#t-strip ${q}`);
    if (b) b.parentElement.scrollLeft = b.offsetLeft - (b.parentElement.clientWidth - b.offsetWidth) / 2;
  }
}
function showStrip(on) {
  const strip = $("#t-strip");
  strip.hidden = !on;
  press("scenes", on);
}
function showMap(on) { $("#t-map").hidden = !on; press("map", on); }

let mapWide = false; // false: quanh chỗ đang đứng; true: toàn khuôn viên
function buildMap() {
  if (EMPTY) { $("#t-map-svg").innerHTML = `<p class="note-empty">Sơ đồ vị trí các điểm chụp sẽ có khi có ảnh 360°.</p>`; return; }
  const cur = sceneById[currentId].plan;
  const v = mapWide ? PLAN.view : { x: cur.x - 13, y: -cur.y - 10.5, w: 26, h: 21 };
  const k = mapWide ? Math.max(1, v.w / 46) : 1;
  let svg = `<svg viewBox="${v.x} ${v.y} ${v.w} ${v.h}" class="${mapWide ? "wide" : ""}" role="img" aria-label="Sơ đồ khuôn viên chùa và vị trí các điểm chụp">`;
  for (const s of PLAN.shapes) {
    if (s.type === "poly") svg += `<polygon class="${s.cls}" points="${s.pts.map(([x, y]) => `${x},${-y}`).join(" ")}" stroke-width="${0.12 * k}"/>`;
  }
  for (const s of PLAN.shapes) {
    if (s.type === "line") svg += `<line class="${s.cls}" x1="${s.pts[0][0]}" y1="${-s.pts[0][1]}" x2="${s.pts[1][0]}" y2="${-s.pts[1][1]}" stroke-width="${0.16 * k}"/>`;
  }
  svg += `<g id="cone"><path class="cone" d="M0 0 L${-2.6 * k} ${-5.6 * k} A${6.2 * k} ${6.2 * k} 0 0 1 ${2.6 * k} ${-5.6 * k} Z"/></g>`;
  for (const s of PLAN.shapes) if (s.type === "label" && (mapWide ? s.big : !s.big)) svg += `<text class="lm" x="${s.x}" y="${-s.y}" text-anchor="${s.anchor || "middle"}" font-size="${(mapWide ? 1.9 : 1) * k}">${esc(s.label)}</text>`;
  for (const sc of SCENES) {
    const on = sc.id === currentId;
    svg += `<g class="node${on ? " on" : ""}" data-node="${sc.id}" transform="translate(${sc.plan.x} ${-sc.plan.y})" role="button" aria-label="Đi tới điểm ${sc.no}: ${esc(sc.name)}">
      <circle r="${(mapWide ? (on ? 0.95 : 0.5) : 0.7) * k}" stroke-width="${0.1 * k}"/>${mapWide ? "" : `<text y="0.22" text-anchor="middle" font-size="0.62">${sc.no}</text>`}<title>${sc.no}. ${esc(sc.name)}</title></g>`;
  }
  svg += `</svg>`;
  $("#t-map-svg").innerHTML = svg;
  if (viewer?.state?.ready) paintCone(viewer.getPosition().yaw);
}
$("#t-map-svg").addEventListener("click", (e) => {
  const n = e.target.closest("[data-node]");
  if (n) { started || startTour(); goScene(n.dataset.node); }
});
$("#t-map-zoom").addEventListener("click", () => {
  mapWide = !mapWide;
  $("#t-map-zoom").textContent = mapWide ? "Quanh đây" : "Toàn cảnh";
  buildMap();
});
function paintCone(yaw) {
  if (EMPTY) return;
  const cone = $("#cone");
  if (!cone) return;
  const sc = sceneById[currentId];
  cone.setAttribute("transform", `translate(${sc.plan.x} ${-sc.plan.y}) rotate(${toDeg(yaw) + sc.plan.offset})`);
}

/* ---------- ảnh tư liệu ---------- */
let lightSet = PHOTOS, lightTitle = "Ảnh tư liệu";
function openLight(i = 0, set = lightSet, title = lightTitle) {
  const changed = set !== lightSet;
  lightSet = set;
  lightTitle = title;
  lightIndex = (i + set.length) % set.length;
  const p = set[lightIndex];
  const img = $("#t-light-img");
  img.src = p.src;
  img.alt = p.cap;
  $("#t-light header b").textContent = title;
  $("#t-light-cap").textContent = set.length > 1 ? `${lightIndex + 1}/${set.length}${p.cap ? " · " + p.cap : ""}` : p.cap;
  const th = $("#t-light-thumbs");
  if (changed || !th.children.length) {
    th.innerHTML = set.length > 1 ? set.map((q, k) => `<button type="button" data-light="${k}" aria-label="${esc(q.cap)}"><img src="${q.thumb}" alt="" width="64" height="64" loading="lazy"></button>`).join("") : "";
  }
  $$("button", th).forEach((b) => b.setAttribute("aria-current", String(Number(b.dataset.light) === lightIndex)));
  const onB = $('[aria-current="true"]', th);
  if (onB) th.scrollLeft = onB.offsetLeft - (th.clientWidth - onB.offsetWidth) / 2;
  $$("#t-light [data-light-step]").forEach((b) => (b.style.visibility = set.length > 1 ? "" : "hidden"));
  $("#t-light").hidden = false;
  press("photos", set === PHOTOS);
}
const spotShots = {};
function openShots(id, k) {
  const s = SPOTS[id];
  spotShots[id] ??= s.imgs.map((m) => ({ src: full(m.n), thumb: thumb(m.n), cap: m.cap || s.title }));
  openLight(k, spotShots[id], s.title);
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
    if (id) return `${SPOTS[id].title ? SPOTS[id].title + ". " : ""}${plainText(SPOTS[id].text)}`;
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
  const shot = t.closest("[data-shot]");
  if (shot) return openShots(shot.dataset.of, Number(shot.dataset.shot));
  const ar = t.closest("[data-area]");
  if (ar) { stripArea = ar.dataset.area; buildStrip(); return showStrip(true); }
  const sg = t.closest("[data-scene-go]");
  if (sg) { started || startTour(); if (panelKind && panelKind !== "spot") closePanel(); if (innerWidth <= 640) showStrip(false); return goScene(sg.dataset.sceneGo); }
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
      case "photos": return on ? closeLight() : openLight(lightSet === PHOTOS ? lightIndex : 0, PHOTOS, "Ảnh tư liệu");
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
  if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("go")) {
    e.preventDefault();
    const l = tour.getCurrentNode().links.find((x) => e.target.getAttribute("aria-label") === `Đi tới: ${sceneById[x.nodeId].name}`);
    if (l) tour.setCurrentNode(l.nodeId, null, l);
    return;
  }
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

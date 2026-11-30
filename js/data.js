// ============================================================
// NỘI DUNG TOUR 360° - CHÙA SÙNG ĐỨC
// Sinh tự động bởi cong-cu-ghep-360/v4-anh-goc/build_data.py.
// Sửa chữ: sửa scenes_text.json rồi chạy lại build_data.py (hoặc sửa thẳng file này).
// yaw: góc ngang (độ, dương = sang phải); pitch: góc đứng (độ, dương = ngước lên).
// plan: vị trí trên sơ đồ (mét; trục y hướng từ cổng vào chánh điện).
// ============================================================

export const SITE = {
  "name": "Chùa Sùng Đức",
  "han": "崇德寺",
  "place": "Phường Thủ Đức, TP. Hồ Chí Minh",
  "shotDate": "",
  "tourSub": "Ảnh 360° đang được chụp lại bằng máy ảnh 360. Trong lúc chờ, bạn vẫn xem được hiện vật và ảnh tư liệu.",
  "intro": "Chùa Sùng Đức, số 50 đường Số 3, khu phố 51, phường Thủ Đức, là di tích kiến trúc nghệ thuật cấp thành phố (Quyết định 3040/QĐ-UBND ngày 20/6/2009). Ảnh 360° của tour đang được chụp lại. Khi có ảnh, người xem sẽ nhìn quanh 360°, đi giữa các điểm chụp bằng mũi tên dưới nền và bấm chấm đỏ để đọc thông tin từng công trình.",
  "introImg": "assets/img/cong.jpg"
};

export const SPOTS = {
  "cong-tam-quan": {
    "title": "Cổng tam quan",
    "kicker": "Lối vào chùa",
    "img": "assets/img/cong.jpg",
    "text": "Cổng tam quan lợp ngói hình lượn sóng, giữa cổng có biển chữ \"Sùng Đức Tự\". Trên hai cột cổng có đề hai câu đối chữ Hán; hai bên là tượng nhân sư canh giữ lối vào.",
    "pending": ""
  },
  "co-thu": {
    "title": "Cây cổ thụ và hàng cờ",
    "kicker": "Sân trước",
    "img": "assets/img/spot-co-thu.jpg",
    "text": "Cây cổ thụ tán rộng giữa sân trước, dưới gốc là hàng cờ Phật giáo. Sân lát đá, nhiều cây xanh, đúng như mô tả khuôn viên \"thoáng đãng nhiều cây xanh\" của chùa.",
    "pending": ""
  },
  "mieu-ngu-hanh": {
    "title": "Miếu Ngũ Hành",
    "kicker": "Sân trước",
    "img": "assets/img/spot-mieu.jpg",
    "text": "Miếu nhỏ mái ngói hai tầng, đầu đao uốn cong. Trên cửa có bảng chữ Hán 五行廟 (Ngũ Hành miếu), hai bên cửa là câu đối; trước miếu đặt lư hương đá.",
    "pending": "CHỜ BỔ SUNG: năm dựng hoặc trùng tu miếu."
  },
  "tuong-bo-tat-voi": {
    "title": "Tượng Bồ Tát cưỡi voi",
    "kicker": "Sân trước",
    "img": "assets/img/spot-tuong-voi.jpg",
    "text": "Tượng đá trắng tạc hình Bồ Tát ngồi trên lưng voi, đặt trên bệ sen giữa bồn cây. Voi trắng là hình tượng gắn với Bồ Tát Phổ Hiền.",
    "pending": ""
  },
  "chanh-dien": {
    "title": "Chánh điện",
    "kicker": "Công trình chính",
    "img": "assets/img/tongquan.jpg",
    "text": "Chánh điện rộng 217 m², mái cong lợp ngói vảy cá. Bên trong, điện thờ chia hai tầng: tầng trên thờ Đức Phật Thích Ca ngồi giữa, Bồ Tát Văn Thù và Bồ Tát Phổ Hiền đứng hai bên; tầng dưới thờ Bồ Tát Quán Thế Âm và Bồ Tát Địa Tạng. Ngoài ra còn có bàn thờ Thập Điện Diêm Vương và các vị thần.",
    "pending": "CHỜ BỔ SUNG: ảnh 360° bên trong chánh điện."
  },
  "lu-huong": {
    "title": "Lư hương đá",
    "kicker": "Trước chánh điện",
    "img": "assets/img/tongquan.jpg",
    "text": "Lư hương bằng đá trắng đặt trước bậc cấp chánh điện. Thân lư chạm nổi hoa văn, hai bên có quai tạo hình đầu rồng; nắp tạo dáng một ngôi đình nhỏ.",
    "pending": ""
  },
  "lau-chuong": {
    "title": "Lầu chuông",
    "kicker": "Sân trước chánh điện",
    "img": "assets/img/chuong.jpg",
    "text": "Lầu gỗ mái ngói cong, bên trong treo đại hồng chung bằng đồng, thân chuông có chữ Hán đúc nổi. Theo tư liệu, chùa còn giữ một đại hồng chung bằng đồng cao 1,30 m, đường kính 67 cm.",
    "pending": "CHỜ BỔ SUNG: đối chiếu quả chuông trong lầu với quả chuông cổ được ghi trong tư liệu."
  },
  "lau-trong": {
    "title": "Lầu trống",
    "kicker": "Sân trước chánh điện",
    "img": "assets/img/spot-lau-trong.jpg",
    "text": "Lầu gỗ đối xứng với lầu chuông. Bên trong đặt một chiếc trống lớn trên giá gỗ chạm. Tư liệu ghi chùa còn giữ chiếc trống cổ bằng gỗ dài 1,34 m, đường kính 75 cm.",
    "pending": "CHỜ BỔ SUNG: đối chiếu chiếc trống trong lầu với trống cổ được ghi trong tư liệu."
  },
  "quan-am": {
    "title": "Tượng Quan Thế Âm",
    "kicker": "Vườn hoa",
    "img": "assets/img/spot-quan-am.jpg",
    "text": "Tượng Bồ Tát Quán Thế Âm màu trắng đứng trên đài sen, phía sau có vầng hào quang, đặt giữa vườn hoa và cây cảnh.",
    "pending": ""
  },
  "tuong-phat": {
    "title": "Tượng Phật trên đài sen",
    "kicker": "Vườn chùa",
    "img": "assets/img/spot-tuong-phat.jpg",
    "text": "Tượng Phật đứng màu vàng trên đài sen hồng, sau lưng là vầng hào quang nhiều lớp màu, đặt giữa vườn cây.",
    "pending": ""
  },
  "tuong-ngoi": {
    "title": "Cụm tượng Lộc Uyển",
    "kicker": "Vườn chùa",
    "img": "assets/img/spot-tuong-ngoi.jpg",
    "text": "Tượng Phật ngồi áo đỏ, tay phải giơ lên, phía trước là năm tượng quỳ khoác áo vàng chắp tay hướng về Phật; quanh đó có tượng nai. Cách bài trí gợi tích Đức Phật thuyết pháp lần đầu cho năm anh em Kiều Trần Như ở vườn Lộc Uyển.",
    "pending": "CHỜ BỔ SUNG: hỏi nhà chùa tên gọi của cụm tượng."
  },
  "vuon-bia": {
    "title": "Vườn bia Thập chú",
    "kicker": "Vườn chùa",
    "img": "assets/img/spot-bia.jpg",
    "text": "Các trụ bia đá đen dựng thành vòng dưới tán cây, mỗi trụ khắc một bài trong Thập chú, mười bài chú ngắn của kinh nhật tụng, như Tiêu tai cát tường thần chú, Công đức bảo sơn thần chú, Quán Âm linh cảm chơn ngôn, Thất Phật diệt tội chơn ngôn. Chân trụ chạm hoa sen thếp vàng.",
    "pending": ""
  },
  "nha-go": {
    "title": "Nhà gỗ",
    "kicker": "Vườn chùa",
    "img": "assets/img/spot-nha-go.jpg",
    "text": "Nếp nhà gỗ mái ngói, vách và cửa bằng gỗ, hiên có lan can con tiện.",
    "pending": "CHỜ BỔ SUNG: công năng và năm dựng."
  },
  "ho-ca": {
    "title": "Hồ cá",
    "kicker": "Vườn chùa",
    "img": "assets/img/spot-ho-ca.jpg",
    "text": "Hồ nước nhỏ kè đá, có lối bước đá đi ngang, nằm cạnh nếp nhà gỗ trong vườn.",
    "pending": ""
  },
  "tuong-di-lac": {
    "title": "Tượng Phật Di Lặc",
    "kicker": "Vườn bia Thập chú",
    "img": "assets/img/spot-di-lac.jpg",
    "text": "Tượng Phật Di Lặc dáng cười, áo vàng, đứng trên bệ sóng nước màu xanh giữa vòng bia Thập chú.",
    "pending": ""
  },
  "tuong-dan-sanh": {
    "title": "Cụm tượng trên bãi cỏ",
    "kicker": "Vườn chùa",
    "img": "assets/img/spot-dan-sanh.jpg",
    "text": "Hàng đài sen hồng trải trên bãi cỏ, cạnh đó là cụm tượng nhiều màu: hình em bé một tay chỉ trời, một người ngồi và nhiều người quỳ lạy. Cách bài trí gợi tích Thái tử Tất Đạt Đa đản sanh, bước đi trên hoa sen.",
    "pending": ""
  },
  "tuong-phat-nam": {
    "title": "Tượng Phật nằm",
    "kicker": "Sát tường rào",
    "img": "assets/img/spot-phat-nam.jpg",
    "text": "Tượng Phật nằm nghiêng, áo vàng, đặt trên bệ sát tường rào, phía sau là bức tranh tường vẽ cây lớn và thác nước. Tư thế nằm nghiêng là cách thể hiện Đức Phật nhập Niết bàn.",
    "pending": ""
  },
  "cong-phu": {
    "title": "Cổng phụ",
    "kicker": "Bên phải khuôn viên",
    "img": "assets/img/spot-cong-phu.jpg",
    "text": "Cổng phụ có hai trụ vữa đắp gờ chỉ, mái che cong và cổng sắt, mở ra lối đi bên hông chùa.",
    "pending": ""
  },
  "lau-luc-giac": {
    "title": "Lầu thờ tượng đá trắng",
    "kicker": "Vườn sau",
    "img": "assets/img/spot-lau-nho.jpg",
    "text": "Lầu nhỏ mái ngói hai tầng, đầu đao uốn cong, đặt trên bệ cao trang trí mây hồng. Giữa lầu là pho tượng đá trắng đứng.",
    "pending": "CHỜ BỔ SUNG: tên pho tượng trong lầu."
  }
};

// ẢNH THỬ Insta360 X5 (30/11/2026) - xóa hai cảnh này khi có ảnh thật tại chùa
export const SCENES = [
  {
    "id": "thu-1",
    "no": 1,
    "name": "Ảnh thử Insta360 X5 (1)",
    "panorama": "assets/pano/thu-1.jpg",
    "thumb": "assets/pano/thu-1-thumb.jpg",
    "desc": "Ảnh chụp thử bằng Insta360 X5 ngày 30/11/2026 để kiểm tra chất lượng máy, chưa phải ảnh tại chùa.",
    "plan": {
      "x": 0,
      "y": 0,
      "offset": 0
    },
    "start": {
      "yaw": -40,
      "pitch": 0
    },
    "links": [
      {
        "to": "thu-2",
        "yaw": -179
      }
    ],
    "spots": []
  },
  {
    "id": "thu-2",
    "no": 2,
    "name": "Ảnh thử Insta360 X5 (2)",
    "panorama": "assets/pano/thu-2.jpg",
    "thumb": "assets/pano/thu-2-thumb.jpg",
    "desc": "Ảnh chụp thử thứ hai, cách ảnh thứ nhất vài bước, để thử mũi tên đi giữa hai điểm chụp.",
    "plan": {
      "x": 0,
      "y": -2,
      "offset": -62.5
    },
    "start": {
      "yaw": 20,
      "pitch": 0
    },
    "links": [
      {
        "to": "thu-1",
        "yaw": 62.5
      }
    ],
    "spots": []
  }
];

export const PHOTOS = [
  {
    "src": "assets/img/cong.jpg",
    "thumb": "assets/img/th-cong.jpg",
    "cap": "Cổng tam quan"
  },
  {
    "src": "assets/img/tongquan.jpg",
    "thumb": "assets/img/th-tongquan.jpg",
    "cap": "Chánh điện và lư hương đá"
  },
  {
    "src": "assets/img/chuong.jpg",
    "thumb": "assets/img/th-chuong.jpg",
    "cap": "Đại hồng chung trong lầu chuông"
  },
  {
    "src": "assets/img/g4.jpg",
    "thumb": "assets/img/th-g4.jpg",
    "cap": "Trống lớn trong lầu trống"
  },
  {
    "src": "assets/img/g3.jpg",
    "thumb": "assets/img/th-g3.jpg",
    "cap": "Miếu Ngũ Hành"
  },
  {
    "src": "assets/img/g2.jpg",
    "thumb": "assets/img/th-g2.jpg",
    "cap": "Tượng Quan Thế Âm"
  },
  {
    "src": "assets/img/g6.jpg",
    "thumb": "assets/img/th-g6.jpg",
    "cap": "Tượng Phật trên đài sen"
  },
  {
    "src": "assets/img/g1.jpg",
    "thumb": "assets/img/th-g1.jpg",
    "cap": "Hồ cá và nhà gỗ"
  },
  {
    "src": "assets/img/g7.jpg",
    "thumb": "assets/img/th-g7.jpg",
    "cap": "Nhà gỗ trong vườn"
  },
  {
    "src": "assets/img/lichsu.jpg",
    "thumb": "assets/img/th-lichsu.jpg",
    "cap": "Cây cổ thụ và hàng cờ ở sân trước"
  }
];

export const PLAN = {
  "view": { "x": -6, "y": -5, "w": 12, "h": 10 },
  "shapes": []
};

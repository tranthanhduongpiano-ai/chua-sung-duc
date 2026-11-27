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
  "shotDate": "25/11/2026",
  "tourSub": "Khuôn viên chùa qua các điểm chụp 360°, ngày 25/11/2026.",
  "intro": "Chùa Sùng Đức, số 50 đường Số 3, khu phố 51, phường Thủ Đức, là di tích kiến trúc nghệ thuật cấp thành phố (Quyết định 3040/QĐ-UBND ngày 20/6/2009). Tour dựng từ ảnh chụp thực địa ngày 25/11/2026: người xem nhìn quanh 360°, đi giữa các điểm chụp bằng mũi tên dưới nền và bấm chấm đỏ để đọc thông tin từng công trình.",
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

export const SCENES = [
  {
    "id": "d16",
    "no": 1,
    "name": "Trước cổng tam quan",
    "panorama": "assets/pano/d16.jpg",
    "thumb": "assets/pano/d16-thumb.jpg",
    "desc": "Điểm đứng trên đường Số 3, trước cổng chùa. Cổng tam quan có biển \"Sùng Đức Tự\", hai trụ đề câu đối chữ Hán, hai bên là tượng nhân sư.",
    "plan": {
      "x": -2.52,
      "y": -2.17,
      "offset": -0.7
    },
    "start": {
      "yaw": 0,
      "pitch": 8
    },
    "links": [
      {
        "to": "d20",
        "yaw": -7.9
      }
    ],
    "spots": [
      {
        "id": "cong-tam-quan",
        "yaw": 0,
        "pitch": 15
      }
    ]
  },
  {
    "id": "d20",
    "no": 2,
    "name": "Giữa cổng tam quan",
    "panorama": "assets/pano/d20.jpg",
    "thumb": "assets/pano/d20-thumb.jpg",
    "desc": "Đứng giữa hai trụ cổng tam quan. Phía trên là biển tên chùa; trụ cổng đề câu đối bằng chữ Quốc ngữ, phía ngoài là đường Số 3.",
    "plan": {
      "x": -4.16,
      "y": 8.62,
      "offset": 149.4
    },
    "start": {
      "yaw": -35,
      "pitch": 12
    },
    "links": [
      {
        "to": "d19",
        "yaw": -101.6
      },
      {
        "to": "d16",
        "yaw": 22.0
      },
      {
        "to": "d17",
        "yaw": -142.9
      }
    ],
    "spots": [
      {
        "id": "cong-tam-quan",
        "yaw": -38,
        "pitch": 24
      }
    ]
  },
  {
    "id": "d19",
    "no": 3,
    "name": "Sau cổng tam quan",
    "panorama": "assets/pano/d19.jpg",
    "thumb": "assets/pano/d19-thumb.jpg",
    "desc": "Ngay phía trong cổng. Hai cánh cổng sắt mạ vàng mở vào sân; trụ cổng đề câu đối chữ Quốc ngữ. Bên trái là tượng Bồ Tát cưỡi voi và miếu Ngũ Hành.",
    "plan": {
      "x": -0.89,
      "y": 11.58,
      "offset": -175.5
    },
    "start": {
      "yaw": 25,
      "pitch": 10
    },
    "links": [
      {
        "to": "d20",
        "yaw": 43.3
      },
      {
        "to": "d17",
        "yaw": 164.2
      },
      {
        "to": "d18",
        "yaw": -139.9
      },
      {
        "to": "d16",
        "yaw": 2.3
      }
    ],
    "spots": [
      {
        "id": "cong-tam-quan",
        "yaw": 30,
        "pitch": 20
      },
      {
        "id": "tuong-bo-tat-voi",
        "yaw": -116,
        "pitch": 6
      },
      {
        "id": "mieu-ngu-hanh",
        "yaw": -145,
        "pitch": 8
      }
    ]
  },
  {
    "id": "d17",
    "no": 4,
    "name": "Sân trước, sau cổng tam quan",
    "panorama": "assets/pano/d17.jpg",
    "thumb": "assets/pano/d17-thumb.jpg",
    "desc": "Sân lát đá rộng ngay sau cổng. Bên trái là cây cổ thụ với hàng cờ Phật giáo; bên phải là miếu Ngũ Hành và tượng Bồ Tát cưỡi voi; cổng tam quan ở sau lưng.",
    "plan": {
      "x": -2.76,
      "y": 20.9,
      "offset": 1.6
    },
    "start": {
      "yaw": -25,
      "pitch": 5
    },
    "links": [
      {
        "to": "d18",
        "yaw": 102.5
      },
      {
        "to": "d19",
        "yaw": 167.1
      },
      {
        "to": "d29",
        "yaw": 23.6
      },
      {
        "to": "d21",
        "yaw": -79.6
      }
    ],
    "spots": [
      {
        "id": "co-thu",
        "yaw": -48,
        "pitch": 9
      },
      {
        "id": "mieu-ngu-hanh",
        "yaw": 95,
        "pitch": 5
      },
      {
        "id": "tuong-bo-tat-voi",
        "yaw": 117,
        "pitch": 3
      },
      {
        "id": "cong-tam-quan",
        "yaw": 178,
        "pitch": 9
      }
    ]
  },
  {
    "id": "d18",
    "no": 5,
    "name": "Miếu Ngũ Hành",
    "panorama": "assets/pano/d18.jpg",
    "thumb": "assets/pano/d18-thumb.jpg",
    "desc": "Trước miếu Ngũ Hành ở góc sân trước. Bên phải là tượng Bồ Tát cưỡi voi và cổng tam quan; bên trái là bức tranh tường và các chậu cây cảnh.",
    "plan": {
      "x": 6.1,
      "y": 18.68,
      "offset": 76.8
    },
    "start": {
      "yaw": 0,
      "pitch": 6
    },
    "links": [
      {
        "to": "d17",
        "yaw": -152.7
      },
      {
        "to": "d19",
        "yaw": 147.8
      }
    ],
    "spots": [
      {
        "id": "mieu-ngu-hanh",
        "yaw": 0,
        "pitch": 6
      },
      {
        "id": "tuong-bo-tat-voi",
        "yaw": 83,
        "pitch": 5
      },
      {
        "id": "cong-tam-quan",
        "yaw": 144,
        "pitch": 9
      }
    ]
  },
  {
    "id": "d29",
    "no": 6,
    "name": "Sân phía lầu trống",
    "panorama": "assets/pano/d29.jpg",
    "thumb": "assets/pano/d29-thumb.jpg",
    "desc": "Sân lát đá ở phía bên phải khuôn viên. Phía trước là lầu trống, xa hơn là tượng Quan Thế Âm; sau lưng, sát tường rào là tượng Phật nằm trước bức tranh tường.",
    "plan": {
      "x": 7.44,
      "y": 42.54,
      "offset": 0.6
    },
    "start": {
      "yaw": -20,
      "pitch": 8
    },
    "links": [
      {
        "to": "d32",
        "yaw": -14.7
      },
      {
        "to": "d44",
        "yaw": -60.0
      },
      {
        "to": "d17",
        "yaw": -155.4
      }
    ],
    "spots": [
      {
        "id": "lau-trong",
        "yaw": -22,
        "pitch": 8
      },
      {
        "id": "tuong-phat-nam",
        "yaw": 152,
        "pitch": 2
      }
    ]
  },
  {
    "id": "d44",
    "no": 7,
    "name": "Tượng Quan Thế Âm",
    "panorama": "assets/pano/d44.jpg",
    "thumb": "assets/pano/d44-thumb.jpg",
    "desc": "Trước tượng Quan Thế Âm giữa vườn hoa, nhìn thẳng về chánh điện. Hai bên là lầu chuông và lầu trống.",
    "plan": {
      "x": -2.92,
      "y": 48.66,
      "offset": 1.1
    },
    "start": {
      "yaw": 0,
      "pitch": 12
    },
    "links": [
      {
        "to": "d33a",
        "yaw": 5.2
      },
      {
        "to": "d33b",
        "yaw": -63.4
      },
      {
        "to": "d32",
        "yaw": 55.3
      },
      {
        "to": "d29",
        "yaw": 119.5
      }
    ],
    "spots": [
      {
        "id": "quan-am",
        "yaw": 0,
        "pitch": 14
      },
      {
        "id": "lau-chuong",
        "yaw": -54,
        "pitch": 12
      },
      {
        "id": "lau-trong",
        "yaw": 54,
        "pitch": 12
      }
    ]
  },
  {
    "id": "d33a",
    "no": 8,
    "name": "Trước chánh điện",
    "panorama": "assets/pano/d33a.jpg",
    "thumb": "assets/pano/d33a-thumb.jpg",
    "desc": "Giữa sân trước chánh điện, sau lư hương đá. Bên trái là lầu chuông, bên phải là lầu trống, sau lưng là tượng Quan Thế Âm.",
    "plan": {
      "x": -1.99,
      "y": 57.1,
      "offset": -0.7
    },
    "start": {
      "yaw": 0,
      "pitch": 10
    },
    "links": [
      {
        "to": "d32",
        "yaw": 117.9
      },
      {
        "to": "d44",
        "yaw": -173.0
      },
      {
        "to": "d31",
        "yaw": 82.2
      },
      {
        "to": "d33b",
        "yaw": -114.9
      }
    ],
    "spots": [
      {
        "id": "chanh-dien",
        "yaw": -12,
        "pitch": 24
      },
      {
        "id": "lu-huong",
        "yaw": 7,
        "pitch": -4
      },
      {
        "id": "lau-chuong",
        "yaw": -117,
        "pitch": 10
      },
      {
        "id": "lau-trong",
        "yaw": 120,
        "pitch": 8
      },
      {
        "id": "quan-am",
        "yaw": 179,
        "pitch": 22
      }
    ]
  },
  {
    "id": "d33b",
    "no": 9,
    "name": "Bên lầu chuông",
    "panorama": "assets/pano/d33b.jpg",
    "thumb": "assets/pano/d33b-thumb.jpg",
    "desc": "Cạnh lầu chuông, phía trái sân trước chánh điện. Sau lưng là đại hồng chung treo trong lầu; phía trước bên phải là bậc cấp chánh điện và tượng Quan Thế Âm.",
    "plan": {
      "x": -10.88,
      "y": 52.84,
      "offset": -0.6
    },
    "start": {
      "yaw": 30,
      "pitch": 10
    },
    "links": [
      {
        "to": "d44",
        "yaw": 118.3
      },
      {
        "to": "d33a",
        "yaw": 65.0
      },
      {
        "to": "d35",
        "yaw": -85.1
      }
    ],
    "spots": [
      {
        "id": "chanh-dien",
        "yaw": 35,
        "pitch": 22
      },
      {
        "id": "quan-am",
        "yaw": 77,
        "pitch": 15
      },
      {
        "id": "lau-chuong",
        "yaw": 165,
        "pitch": 12
      }
    ]
  },
  {
    "id": "d32",
    "no": 10,
    "name": "Lầu trống",
    "panorama": "assets/pano/d32.jpg",
    "thumb": "assets/pano/d32-thumb.jpg",
    "desc": "Trong lầu trống. Trống lớn đặt trên giá gỗ chạm, hai chân giá tạc hình đầu thú. Từ đây nhìn ra sân trước chánh điện và cổng phụ.",
    "plan": {
      "x": 4.64,
      "y": 53.69,
      "offset": 173.3
    },
    "start": {
      "yaw": -5,
      "pitch": 10
    },
    "links": [
      {
        "to": "d31",
        "yaw": -149.1
      },
      {
        "to": "d33a",
        "yaw": 123.9
      },
      {
        "to": "d44",
        "yaw": 63.1
      },
      {
        "to": "d29",
        "yaw": -7.4
      }
    ],
    "spots": [
      {
        "id": "lau-trong",
        "yaw": -5,
        "pitch": 12
      }
    ]
  },
  {
    "id": "d31",
    "no": 11,
    "name": "Cổng phụ",
    "panorama": "assets/pano/d31.jpg",
    "thumb": "assets/pano/d31-thumb.jpg",
    "desc": "Bên cổng phụ phía phải chùa, có hai trụ vữa và cổng sắt. Sau lưng là lầu trống, bên trái là bờ tường bên chánh điện.",
    "plan": {
      "x": 6.75,
      "y": 58.4,
      "offset": -5.5
    },
    "start": {
      "yaw": 95,
      "pitch": 8
    },
    "links": [
      {
        "to": "d32",
        "yaw": -150.3
      },
      {
        "to": "d33a",
        "yaw": -93.0
      }
    ],
    "spots": [
      {
        "id": "cong-phu",
        "yaw": 95,
        "pitch": 12
      },
      {
        "id": "lau-trong",
        "yaw": -150,
        "pitch": 8
      }
    ]
  },
  {
    "id": "d21",
    "no": 12,
    "name": "Sân lát đá dưới tán cây",
    "panorama": "assets/pano/d21.jpg",
    "thumb": "assets/pano/d21-thumb.jpg",
    "desc": "Sân lát đá vụn nhiều màu dưới tán cây lớn, rải rác đèn đá và ghế đá. Phía bên phải là cây cổ thụ với hàng cờ Phật giáo.",
    "plan": {
      "x": -24.68,
      "y": 25.55,
      "offset": -70.3
    },
    "start": {
      "yaw": 0,
      "pitch": 4
    },
    "links": [
      {
        "to": "d24",
        "yaw": -120.9
      },
      {
        "to": "d25",
        "yaw": -68.6
      },
      {
        "to": "d22",
        "yaw": 45.8
      },
      {
        "to": "d23",
        "yaw": 3.9
      },
      {
        "to": "d17",
        "yaw": 172.3
      }
    ],
    "spots": [
      {
        "id": "co-thu",
        "yaw": 140,
        "pitch": 12
      }
    ]
  },
  {
    "id": "d24",
    "no": 13,
    "name": "Vườn bia Thập chú",
    "panorama": "assets/pano/d24.jpg",
    "thumb": "assets/pano/d24-thumb.jpg",
    "desc": "Giữa vòng bia đá khắc Thập chú dưới tán cây. Quanh vườn có ghế đá và các chậu cây cảnh.",
    "plan": {
      "x": -22.77,
      "y": 15.84,
      "offset": -91.5
    },
    "start": {
      "yaw": -15,
      "pitch": 6
    },
    "links": [
      {
        "to": "d25",
        "yaw": 15.0
      },
      {
        "to": "d21",
        "yaw": 80.3
      },
      {
        "to": "d26",
        "yaw": -63.4
      },
      {
        "to": "d28",
        "yaw": -89.5
      }
    ],
    "spots": [
      {
        "id": "vuon-bia",
        "yaw": -14,
        "pitch": 8
      }
    ]
  },
  {
    "id": "d25",
    "no": 14,
    "name": "Tượng Phật Di Lặc",
    "panorama": "assets/pano/d25.jpg",
    "thumb": "assets/pano/d25-thumb.jpg",
    "desc": "Giữa vòng bia Thập chú, trước tượng Phật Di Lặc trên bệ sóng nước.",
    "plan": {
      "x": -31.36,
      "y": 17.9,
      "offset": -3.9
    },
    "start": {
      "yaw": 0,
      "pitch": 10
    },
    "links": [
      {
        "to": "d24",
        "yaw": 107.4
      },
      {
        "to": "d21",
        "yaw": 45.0
      },
      {
        "to": "d23",
        "yaw": -26.9
      },
      {
        "to": "d26",
        "yaw": 179.5
      }
    ],
    "spots": [
      {
        "id": "tuong-di-lac",
        "yaw": 0,
        "pitch": 18
      },
      {
        "id": "vuon-bia",
        "yaw": 70,
        "pitch": 8
      }
    ]
  },
  {
    "id": "d28",
    "no": 15,
    "name": "Vườn sát tường rào",
    "panorama": "assets/pano/d28.jpg",
    "thumb": "assets/pano/d28-thumb.jpg",
    "desc": "Góc vườn sát tường rào, nền lát đá vụn, có ghế đá dưới tán cây và một chòi nhỏ mái ngói.",
    "plan": {
      "x": -22.45,
      "y": -2.05,
      "offset": 150.4
    },
    "start": {
      "yaw": -60,
      "pitch": 4
    },
    "links": [
      {
        "to": "d26",
        "yaw": 136.9
      },
      {
        "to": "d24",
        "yaw": -151.4
      }
    ],
    "spots": []
  },
  {
    "id": "d26",
    "no": 16,
    "name": "Cụm tượng Lộc Uyển",
    "panorama": "assets/pano/d26.jpg",
    "thumb": "assets/pano/d26-thumb.jpg",
    "desc": "Trên sân đá giữa vườn, trước cụm tượng Phật ngồi áo đỏ và năm tượng quỳ áo vàng; quanh đó có tượng nai và tường rào trổ ô chữ Thọ.",
    "plan": {
      "x": -30.02,
      "y": 0.31,
      "offset": -133.5
    },
    "start": {
      "yaw": 0,
      "pitch": 4
    },
    "links": [
      {
        "to": "d28",
        "yaw": -119.2
      },
      {
        "to": "d24",
        "yaw": 158.6
      },
      {
        "to": "d25",
        "yaw": 129.1
      }
    ],
    "spots": [
      {
        "id": "tuong-ngoi",
        "yaw": 2,
        "pitch": 10
      }
    ]
  },
  {
    "id": "d22",
    "no": 17,
    "name": "Vườn tượng trên bãi cỏ",
    "panorama": "assets/pano/d22.jpg",
    "thumb": "assets/pano/d22-thumb.jpg",
    "desc": "Lối đi lát đá giữa vườn cây. Phía trước là bãi cỏ có hàng đài sen hồng và cụm tượng nhiều màu; bên trái là một nếp nhà gỗ.",
    "plan": {
      "x": -30.51,
      "y": 38.36,
      "offset": -16.7
    },
    "start": {
      "yaw": 25,
      "pitch": 0
    },
    "links": [
      {
        "to": "d42",
        "yaw": -62.3
      },
      {
        "to": "d23",
        "yaw": -106.7
      },
      {
        "to": "d39",
        "yaw": 0.7
      },
      {
        "to": "d21",
        "yaw": 172.2
      },
      {
        "to": "d35",
        "yaw": 46.8
      }
    ],
    "spots": [
      {
        "id": "tuong-dan-sanh",
        "yaw": 30,
        "pitch": -4
      }
    ]
  },
  {
    "id": "d23",
    "no": 18,
    "name": "Hiên nhà gỗ",
    "panorama": "assets/pano/d23.jpg",
    "thumb": "assets/pano/d23-thumb.jpg",
    "desc": "Trên hiên lát gỗ của nếp nhà gỗ trong vườn. Cột gỗ kê trên chân tảng đá, cửa bàn khoa chạm hoa lá; quanh hiên là vườn cây và đèn đá.",
    "plan": {
      "x": -39.88,
      "y": 32.19,
      "offset": -100.8
    },
    "start": {
      "yaw": 15,
      "pitch": 8
    },
    "links": [
      {
        "to": "d42",
        "yaw": 123.6
      },
      {
        "to": "d22",
        "yaw": 157.4
      },
      {
        "to": "d21",
        "yaw": -145.6
      },
      {
        "to": "d25",
        "yaw": -110.0
      }
    ],
    "spots": [
      {
        "id": "nha-go",
        "yaw": 15,
        "pitch": 12
      }
    ]
  },
  {
    "id": "d42",
    "no": 19,
    "name": "Bên hông nhà gỗ",
    "panorama": "assets/pano/d42.jpg",
    "thumb": "assets/pano/d42-thumb.jpg",
    "desc": "Lối đi lát đá vụn bên hông nếp nhà gỗ. Bên phải là hiên nhà có lan can con tiện, xa hơn là chòi nghỉ, hồ cá và lầu thờ tượng đá trắng; bên trái là hòn non bộ có tượng người phụ nữ giơ cao một tay.",
    "plan": {
      "x": -36.77,
      "y": 39.58,
      "offset": 165.9
    },
    "start": {
      "yaw": 40,
      "pitch": 6
    },
    "links": [
      {
        "to": "d22",
        "yaw": -64.9
      },
      {
        "to": "d40",
        "yaw": 158.1
      },
      {
        "to": "d23",
        "yaw": 36.9
      },
      {
        "to": "d39",
        "yaw": -152.3
      }
    ],
    "spots": [
      {
        "id": "nha-go",
        "yaw": 55,
        "pitch": 12
      },
      {
        "id": "lau-luc-giac",
        "yaw": 160,
        "pitch": 16
      }
    ]
  },
  {
    "id": "d40",
    "no": 20,
    "name": "Bên hồ cá",
    "panorama": "assets/pano/d40.jpg",
    "thumb": "assets/pano/d40-thumb.jpg",
    "desc": "Bên bờ hồ cá kè đá, lối bước đá dẫn qua mặt nước tới chòi nghỉ mái ngói. Bên trái là nếp nhà gỗ có lan can con tiện, bên phải là lầu thờ tượng đá trắng.",
    "plan": {
      "x": -41.39,
      "y": 45.93,
      "offset": -103.2
    },
    "start": {
      "yaw": -20,
      "pitch": -4
    },
    "links": [
      {
        "to": "d42",
        "yaw": -112.8
      },
      {
        "to": "d39",
        "yaw": 159.7
      },
      {
        "to": "d37",
        "yaw": 120.5
      }
    ],
    "spots": [
      {
        "id": "ho-ca",
        "yaw": -20,
        "pitch": -18
      },
      {
        "id": "nha-go",
        "yaw": -72,
        "pitch": 8
      },
      {
        "id": "lau-luc-giac",
        "yaw": 70,
        "pitch": 16
      }
    ]
  },
  {
    "id": "d39",
    "no": 21,
    "name": "Vườn hồ cá",
    "panorama": "assets/pano/d39.jpg",
    "thumb": "assets/pano/d39-thumb.jpg",
    "desc": "Bãi cỏ trong vườn, trước hồ cá có lối bước đá. Bên kia hồ là nếp nhà gỗ có lan can con tiện và một chòi nhỏ mái ngói; phía sau bên phải là lầu thờ tượng đá trắng.",
    "plan": {
      "x": -34.07,
      "y": 50.78,
      "offset": 164.6
    },
    "start": {
      "yaw": 55,
      "pitch": 4
    },
    "links": [
      {
        "to": "d36",
        "yaw": -131.3
      },
      {
        "to": "d37",
        "yaw": 161.6
      },
      {
        "to": "d40",
        "yaw": 71.9
      },
      {
        "to": "d42",
        "yaw": 29.0
      },
      {
        "to": "d22",
        "yaw": -0.6
      }
    ],
    "spots": [
      {
        "id": "nha-go",
        "yaw": 40,
        "pitch": 10
      },
      {
        "id": "ho-ca",
        "yaw": 72,
        "pitch": -8
      },
      {
        "id": "lau-luc-giac",
        "yaw": 125,
        "pitch": 14
      }
    ]
  },
  {
    "id": "d35",
    "no": 22,
    "name": "Lối đi trong vườn",
    "panorama": "assets/pano/d35.jpg",
    "thumb": "assets/pano/d35-thumb.jpg",
    "desc": "Lối đi giữa vườn cây phía trái chánh điện, hai bên là bồn cây, đèn đá và cây cảnh. Phía bên phải nhìn thấy mái chánh điện.",
    "plan": {
      "x": -21.65,
      "y": 53.66,
      "offset": -78.9
    },
    "start": {
      "yaw": 0,
      "pitch": 4
    },
    "links": [
      {
        "to": "d36",
        "yaw": -0.5
      },
      {
        "to": "d33b",
        "yaw": 173.2
      },
      {
        "to": "d22",
        "yaw": -71.0
      }
    ],
    "spots": [
      {
        "id": "chanh-dien",
        "yaw": 125,
        "pitch": 16
      }
    ]
  },
  {
    "id": "d36",
    "no": 23,
    "name": "Tượng Phật trên đài sen",
    "panorama": "assets/pano/d36.jpg",
    "thumb": "assets/pano/d36-thumb.jpg",
    "desc": "Trước tượng Phật đứng trên đài sen hồng, phía trước đặt cuốn kinh bằng đá. Bên trái, xa hơn là lầu nhỏ thờ tượng đá trắng.",
    "plan": {
      "x": -31.03,
      "y": 55.41,
      "offset": 4.0
    },
    "start": {
      "yaw": 0,
      "pitch": 14
    },
    "links": [
      {
        "to": "d39",
        "yaw": -150.7
      },
      {
        "to": "d37",
        "yaw": -83.7
      },
      {
        "to": "d35",
        "yaw": 96.6
      },
      {
        "to": "d43",
        "yaw": -47.1
      }
    ],
    "spots": [
      {
        "id": "tuong-phat",
        "yaw": 0,
        "pitch": 18
      },
      {
        "id": "lau-luc-giac",
        "yaw": -90,
        "pitch": 12
      }
    ]
  },
  {
    "id": "d37",
    "no": 24,
    "name": "Bãi cỏ trong vườn",
    "panorama": "assets/pano/d37.jpg",
    "thumb": "assets/pano/d37-thumb.jpg",
    "desc": "Bãi cỏ giữa vườn cây phía sau chùa. Phía trước là lầu nhỏ thờ tượng đá trắng; bên trái là tượng Phật ngồi áo đỏ trên bệ sen trắng; bên phải, xa hơn là tượng Phật trên đài sen.",
    "plan": {
      "x": -38.03,
      "y": 56.69,
      "offset": -98.0
    },
    "start": {
      "yaw": 0,
      "pitch": 10
    },
    "links": [
      {
        "to": "d39",
        "yaw": -115.8
      },
      {
        "to": "d36",
        "yaw": -161.7
      },
      {
        "to": "d43",
        "yaw": 84.9
      },
      {
        "to": "d40",
        "yaw": -64.7
      }
    ],
    "spots": [
      {
        "id": "lau-luc-giac",
        "yaw": 0,
        "pitch": 16
      },
      {
        "id": "tuong-phat",
        "yaw": 166,
        "pitch": 10
      }
    ]
  },
  {
    "id": "d38",
    "no": 25,
    "name": "Vườn cây cảnh",
    "panorama": "assets/pano/d38.jpg",
    "thumb": "assets/pano/d38-thumb.jpg",
    "desc": "Bãi cỏ trước giàn cây cảnh dưới lưới che nắng. Phía sau giàn là ngôi nhà tường vàng mái ngói hai tầng; bên phải là mặt sau tượng Phật trên đài sen, bên trái là lầu thờ tượng đá trắng.",
    "plan": {
      "x": -38.53,
      "y": 68.62,
      "offset": 13.1
    },
    "start": {
      "yaw": -30,
      "pitch": 8
    },
    "links": [
      {
        "to": "d43",
        "yaw": -171.8
      },
      {
        "to": "d36",
        "yaw": 137.3
      }
    ],
    "spots": [
      {
        "id": "tuong-phat",
        "yaw": 125,
        "pitch": 10
      },
      {
        "id": "lau-luc-giac",
        "yaw": -160,
        "pitch": 12
      }
    ]
  },
  {
    "id": "d43",
    "no": 26,
    "name": "Chòi nghỉ trong vườn",
    "panorama": "assets/pano/d43.jpg",
    "thumb": "assets/pano/d43-thumb.jpg",
    "desc": "Dưới chòi nghỉ mái ngói tròn giữa vườn sau, quanh chân cột là chum gốm trồng cây. Phía trước là ngôi nhà tường vàng mái ngói hai tầng; bên trái là lầu thờ tượng đá trắng, bên phải xa hơn là tượng Phật trên đài sen.",
    "plan": {
      "x": -39.96,
      "y": 64.96,
      "offset": -3.2
    },
    "start": {
      "yaw": 10,
      "pitch": 6
    },
    "links": [
      {
        "to": "d38",
        "yaw": 24.5
      },
      {
        "to": "d37",
        "yaw": 170.1
      },
      {
        "to": "d36",
        "yaw": 140.1
      }
    ],
    "spots": [
      {
        "id": "lau-luc-giac",
        "yaw": -135,
        "pitch": 14
      },
      {
        "id": "tuong-phat",
        "yaw": 125,
        "pitch": 10
      }
    ]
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
  "view": {
    "x": -56.7,
    "y": -73.1,
    "w": 75.5,
    "h": 79.5
  },
  "shapes": [
    {
      "type": "label",
      "x": -3.8,
      "y": 69.1,
      "label": "Chánh điện"
    },
    {
      "type": "label",
      "x": -12.6,
      "y": 30.1,
      "label": "Cây cổ thụ"
    },
    {
      "type": "label",
      "x": -2.7,
      "y": 8.2,
      "label": "Cổng tam quan"
    },
    {
      "type": "label",
      "x": 9.8,
      "y": 58.4,
      "label": "Cổng phụ"
    },
    {
      "type": "label",
      "x": -29.5,
      "y": 42.5,
      "label": "Tượng đản sanh"
    },
    {
      "type": "label",
      "x": -31.5,
      "y": 19.9,
      "label": "Vườn bia"
    },
    {
      "type": "label",
      "x": -9.2,
      "y": 52.9,
      "label": "Lầu chuông"
    },
    {
      "type": "label",
      "x": -47.7,
      "y": 55.6,
      "label": "Lầu tượng đá"
    },
    {
      "type": "label",
      "x": 4.6,
      "y": 53.6,
      "label": "Lầu trống"
    },
    {
      "type": "label",
      "x": -33.0,
      "y": -2.4,
      "label": "Cụm tượng Lộc Uyển"
    },
    {
      "type": "label",
      "x": 8.9,
      "y": 20.1,
      "label": "Miếu Ngũ Hành"
    },
    {
      "type": "label",
      "x": -42.9,
      "y": 32.4,
      "label": "Nhà gỗ"
    },
    {
      "type": "label",
      "x": -1.9,
      "y": 53.8,
      "label": "Tượng Quan Âm"
    },
    {
      "type": "label",
      "x": -30.8,
      "y": 59.4,
      "label": "Tượng Phật"
    },
    {
      "type": "label",
      "x": 7.5,
      "y": 15.0,
      "label": "Tượng Bồ Tát cưỡi voi"
    }
  ]
};

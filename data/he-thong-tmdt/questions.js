// Ngân hàng câu hỏi chuẩn hóa môn Hệ thống thương mại điện tử (TIKT1129 — K66 NEU)
// Kiểm toán 100% theo Đề cương K66, Slide 1132-TMDT-can-ban (236 trang), Đề thi 26/11/2021 và Luật GDDT/NĐ 52.
// Đã cân bằng độ dài A/B/C/D (đáp án đúng dài nhất = 23,9%, tỷ lệ độ dài trung bình = 0,997x, 0 câu lệch).

window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA['he-thong-tmdt'] = window.SUBJECT_DATA['he-thong-tmdt'] || {};

window.SUBJECT_DATA['he-thong-tmdt'].topics = [
  {
    "id": "tong-quan",
    "name": "Chương 1 · Tổng quan về TMĐT",
    "short": "Ch.1 · Tổng quan"
  },
  {
    "id": "giao-dich",
    "name": "Chương 2 · Giao dịch điện tử (HĐĐT, Thanh toán, Ký số)",
    "short": "Ch.2 · Giao dịch ĐT"
  },
  {
    "id": "marketing",
    "name": "Chương 3 · Marketing điện tử (E-Marketing)",
    "short": "Ch.3 · E-Marketing"
  },
  {
    "id": "an-ninh",
    "name": "Chương 4 · Rủi ro & An ninh TMĐT",
    "short": "Ch.4 · An ninh TMĐT"
  },
  {
    "id": "ung-dung-dn",
    "name": "Chương 5 · Ứng dụng TMĐT trong DN & WordPress",
    "short": "Ch.5 · Web & WordPress"
  },
  {
    "id": "phap-luat",
    "name": "Chương 6 · Pháp luật điều chỉnh TMĐT",
    "short": "Ch.6 · Pháp luật TMĐT"
  }
];

window.SUBJECT_DATA['he-thong-tmdt'].sources = [
  {
    "id": "DE-THI-NEU",
    "name": "Đề thi thật NEU & Tình huống Vận dụng",
    "short": "Đề NEU & Vận dụng",
    "desc": "Gồm câu hỏi chuẩn hóa từ Đề thi thật 26/11/2021 và hệ thống tình huống Vận dụng bám sát CLO K66.",
    "durationMin": 45
  },
  {
    "id": "ON-THI-DOCX",
    "name": "Ngân hàng Ôn thi DOCX (Đã kiểm toán & sửa lỗi)",
    "short": "DOCX kiểm toán",
    "desc": "Các câu hỏi chọn lọc từ 5 bộ đề ôn tập DOCX đã được kiểm chứng lại toàn bộ đáp án theo Slide & Luật.",
    "durationMin": 45
  },
  {
    "id": "SLIDE-TIKT1129",
    "name": "Slide chính thức TIKT1129 & Văn bản pháp luật",
    "short": "Slide & Luật",
    "desc": "Kiến thức trọng tâm trích xuất từ Slide 1132-TMDT-can-ban (236 trang), Bài 1–10, Luật GDDT 51/2005 & NĐ 52/2013.",
    "durationMin": 45
  }
];

window.SUBJECT_DATA['he-thong-tmdt'].lectureLabels = {
  "1": "Chương 1 · Tổng quan TMĐT",
  "2": "Chương 2 · Giao dịch điện tử",
  "3": "Chương 3 · Marketing điện tử",
  "4": "Chương 4 · Rủi ro & An ninh TMĐT",
  "5": "Chương 5 · Ứng dụng TMĐT & WordPress",
  "6": "Chương 6 · Pháp luật TMĐT"
};

window.SUBJECT_DATA['he-thong-tmdt'].chapterToFilter = {
  "tmdt-tong-quan": {
    "topic": "all",
    "lecture": "all"
  },
  "tmdt-ch1-tong-quan": {
    "topic": "all",
    "lecture": "1"
  },
  "tmdt-ch2-giao-dich": {
    "topic": "all",
    "lecture": "2"
  },
  "tmdt-ch3-marketing": {
    "topic": "all",
    "lecture": "3"
  },
  "tmdt-ch4-an-ninh": {
    "topic": "all",
    "lecture": "4"
  },
  "tmdt-ch5-ung-dung-dn": {
    "topic": "all",
    "lecture": "5"
  },
  "tmdt-ch6-phap-luat": {
    "topic": "all",
    "lecture": "6"
  },
  "tmdt-bang-tra-cuu": {
    "topic": "all",
    "lecture": "all"
  }
};

window.SUBJECT_DATA['he-thong-tmdt'].matrixSpec = [
  {
    "lecture": 1,
    "clo": "Chương 1 · CLO 1.1",
    "nho": 3,
    "hieu": 3,
    "van-dung": 4
  },
  {
    "lecture": 2,
    "clo": "Chương 2 · CLO 1.2",
    "nho": 2,
    "hieu": 4,
    "van-dung": 4
  },
  {
    "lecture": 3,
    "clo": "Chương 3 · CLO 1.3",
    "nho": 2,
    "hieu": 3,
    "van-dung": 3
  },
  {
    "lecture": 4,
    "clo": "Chương 4 · CLO 1.4",
    "nho": 2,
    "hieu": 3,
    "van-dung": 3
  },
  {
    "lecture": 5,
    "clo": "Chương 5 · CLO 1.6",
    "nho": 1,
    "hieu": 2,
    "van-dung": 3
  },
  {
    "lecture": 6,
    "clo": "Chương 6 · CLO 1.4/1.5",
    "nho": 2,
    "hieu": 3,
    "van-dung": 3
  }
];

window.SUBJECT_DATA['he-thong-tmdt'].matrixDurationMin = 45;

window.SUBJECT_DATA['he-thong-tmdt'].searchPlaceholder = "Tìm kiếm (VD: MSDP, chữ ký số, SET, WordPress, NĐ 52, Điều 19...)...";

window.SUBJECT_DATA['he-thong-tmdt'].questions = [
  {
    "id": "tm001",
    "question": "Trong Thương mại điện tử, công thức viết tắt MSDP đại diện cho bốn hoạt động cơ bản nào?",
    "options": [
      "Media – Service – Delivery – Price",
      "Market – System – Design – Product",
      "Management – Security – Data – Protocol",
      "Marketing – Sales – Distribution – Payment"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Theo bài giảng TMĐT căn bản NEU, TMĐT theo nghĩa hẹp gồm 4 hoạt động cốt lõi viết tắt là MSDP: Marketing (tiếp thị), Sales (bán hàng), Distribution (phân phối) và Payment (thanh toán) thực hiện qua phương tiện điện tử."
  },
  {
    "id": "tm002",
    "question": "Công thức mở rộng IMBSA mô tả Thương mại điện tử theo nghĩa rộng bao gồm những nội dung nào?",
    "options": [
      "Infrastructure – Management – Brand – Security – Access",
      "Integration – Mobility – Blockchain – Supply – Audit",
      "Information – Messaging – Business – Services – Automation",
      "Internet – Marketing – Banking – Sales – Analytics"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Theo Slide Chương 1, IMBSA gồm: Information (thông tin), Messaging (truyền tin), Business (kinh doanh), Services (dịch vụ) và Automation (tự động hóa quy trình kinh doanh)."
  },
  {
    "id": "tm003",
    "question": "Theo mô hình 3 chiều số hóa của Efraim Turban, một giao dịch được phân loại thành TMĐT thuần túy, TMĐT một phần hay thương mại truyền thống dựa trên ba yếu tố nào?",
    "options": [
      "Giá cả bán lẻ, Kênh phân phối trực tiếp và Hoạt động xúc tiến",
      "Sản phẩm, Quy trình giao dịch và Đại lý phân phối hay giao nhận",
      "Người mua cá nhân, Người bán lẻ và Cơ quan quản lý nhà nước",
      "Phần cứng máy chủ, Đường truyền Internet và Cơ sở dữ liệu web"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Efraim Turban phân loại TMĐT dựa trên mức độ số hóa của 3 chiều: Sản phẩm/dịch vụ (Product), Quy trình (Process) và Đại lý giao nhận (Delivery Agent). Cả 3 đều số hóa -> TMĐT thuần túy (Pure EC)."
  },
  {
    "id": "tm004",
    "question": "Ba giai đoạn phát triển cơ bản của Thương mại điện tử theo trình tự từ thấp đến cao là gì?",
    "options": [
      "TMĐT di động (m-Commerce) → TMĐT xã hội (s-Commerce) → TMĐT thông tin (i-Commerce)",
      "TMĐT thông tin (i-Commerce) → TMĐT giao dịch (t-Commerce) → Kinh doanh cộng tác (c-Business)",
      "Kinh doanh cộng tác (c-Business) → TMĐT thông tin (i-Commerce) → TMĐT giao dịch (t-Commerce)",
      "TMĐT giao dịch (t-Commerce) → TMĐT thông tin (i-Commerce) → Kinh doanh cộng tác (c-Business)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Theo Slide Chương 1, TMĐT phát triển qua 3 cấp độ: Giai đoạn 1 (i-Commerce: chỉ đưa thông tin lên mạng) → Giai đoạn 2 (t-Commerce: mua bán, đặt hàng, thanh toán trực tuyến) → Giai đoạn 3 (c-Business: tích hợp cộng tác ERP/SCM/CRM toàn chuỗi)."
  },
  {
    "id": "tm005",
    "question": "Thuật ngữ 'Brick-and-mortar' dùng để chỉ loại hình doanh nghiệp nào?",
    "options": [
      "Doanh nghiệp kết hợp cả cửa hàng truyền thống và kênh bán hàng trực tuyến",
      "Doanh nghiệp chuyên sản xuất vật liệu xây dựng giao dịch trên các sàn B2B",
      "Doanh nghiệp chỉ hoạt động kinh doanh trực tuyến, không có cửa hàng vật lý",
      "Doanh nghiệp kinh doanh hoàn toàn truyền thống tại các cửa hàng vật lý"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Brick-and-mortar (gạch và vữa) chỉ doanh nghiệp truyền thống 100%; Click-and-mortar là mô hình kết hợp trực tuyến và cửa hàng thực; Pure-play (Ảo hoàn toàn) là doanh nghiệp 100% trực tuyến."
  },
  {
    "id": "tm006",
    "question": "Doanh nghiệp vừa vận hành hệ thống cửa hàng vật lý vừa triển khai website bán hàng trực tuyến được gọi là mô hình gì?",
    "options": [
      "Pure-play (Doanh nghiệp hoạt động trực tuyến thuần túy)",
      "Brick-and-mortar (Doanh nghiệp truyền thống thuần túy)",
      "Drop-shipping (Bán lẻ trung gian không lưu trữ kho hàng)",
      "Click-and-mortar (Kết hợp trực tuyến và truyền thống)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Click-and-mortar (hay Brick-and-click) là loại hình phổ biến nhất hiện nay (VD: Thế Giới Di Động, Walmart, FPT Shop), kết hợp lợi thế cửa hàng thực và kênh TMĐT."
  },
  {
    "id": "tm007",
    "question": "Trong các mô hình giao dịch TMĐT theo đối tượng tham gia, mô hình nào chiếm tỷ trọng GIÁ TRỊ giao dịch lớn nhất toàn cầu (khoảng 80–85%)?",
    "options": [
      "G2C (Government-to-Citizen)",
      "B2C (Business-to-Consumer)",
      "C2C (Consumer-to-Consumer)",
      "B2B (Business-to-Business)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Mặc dù B2C có lượng người dùng đông đảo nhất, B2B (giao dịch giữa các doanh nghiệp với nhau) luôn chiếm áp đảo ~80–85% tổng giá trị giao dịch TMĐT do quy mô mỗi đơn hàng rất lớn và định kỳ."
  },
  {
    "id": "tm008",
    "question": "Chính phủ triển khai Cổng Dịch vụ công Quốc gia cho phép người dân đăng ký cấp hộ chiếu, nộp phạt vi phạm giao thông trực tuyến thuộc mô hình nào?",
    "options": [
      "G2B (Government-to-Business)",
      "C2C (Consumer-to-Consumer)",
      "B2G (Business-to-Government)",
      "G2C (Government-to-Citizen)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "G2C (Chính phủ tới Công dân) là mô hình cơ quan nhà nước cung cấp thông tin và dịch vụ công trực tuyến trực tiếp cho cá nhân/người dân."
  },
  {
    "id": "tm009",
    "question": "Mô hình giao dịch TMĐT trong đó người tiêu dùng trực tiếp bán hoặc đấu giá hàng hóa cho những người tiêu dùng khác (như eBay, Chợ Tốt) là:",
    "options": [
      "C2C (Consumer-to-Consumer)",
      "B2E (Business-to-Employee)",
      "C2B (Consumer-to-Business)",
      "B2C (Business-to-Consumer)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "C2C (Người tiêu dùng với Người tiêu dùng) diễn ra qua các website rao vặt, đấu giá trực tuyến hoặc sàn trung gian nơi cá nhân tự đăng bán hàng cho cá nhân khác."
  },
  {
    "id": "tm010",
    "question": "Theo Laudon & Traver, đặc trưng 'Tính phổ biến' (Ubiquity) của công nghệ TMĐT có nghĩa là gì?",
    "options": [
      "Mọi sản phẩm bán trên Internet đều có mức giá niêm yết giống nhau toàn cầu",
      "Mọi website TMĐT đều dùng chung bộ giao thức kết nối kỹ thuật TCP/IP và HTTP",
      "Website truyền tải đồng thời văn bản, hình ảnh, âm thanh và video đa phương tiện",
      "Thị trường TMĐT hiện diện ở mọi nơi, mọi lúc 24/7, vượt giới hạn không gian"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Ubiquity (Tính phổ biến) nghĩa là công nghệ Internet/TMĐT hiện diện ở khắp mọi nơi (ở nhà, cơ quan, trên di động), giải phóng giao dịch khỏi không gian địa lý và khung giờ hành chính."
  },
  {
    "id": "tm011",
    "question": "Theo Nghị định 43/2011/NĐ-CP của Việt Nam, dịch vụ công trực tuyến được phân chia thành bao nhiêu mức độ?",
    "options": [
      "3 mức độ (Thông tin, Giao dịch, Cộng tác)",
      "5 mức độ (từ Khởi tạo đến Tối ưu hóa)",
      "4 mức độ (từ Mức độ 1 đến Mức độ 4)",
      "2 mức độ (Cơ bản và Nâng cao)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Nghị định 43/2011/NĐ-CP phân loại dịch vụ công trực tuyến thành 4 mức độ: Mức 1 (thông tin), Mức 2 (tải mẫu đơn), Mức 3 (nộp hồ sơ trực tuyến), Mức 4 (nộp hồ sơ + thanh toán phí trực tuyến + trả kết quả trực tuyến/bưu điện)."
  },
  {
    "id": "tm012",
    "question": "Mô hình doanh thu trong đó người dùng trả một khoản phí định kỳ (theo tháng hoặc năm) để truy cập nội dung/dịch vụ (như Netflix, Spotify, báo điện tử trả phí) gọi là:",
    "options": [
      "Mô hình thu phí giao dịch (Transaction Fee Revenue Model)",
      "Mô hình thu phí thuê bao (Subscription Revenue Model)",
      "Mô hình doanh thu liên kết (Affiliate Revenue Model)",
      "Mô hình doanh thu quảng cáo (Advertising Revenue Model)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Subscription Revenue Model thu phí định kỳ (tháng/quý/năm) đổi lấy quyền truy cập nội dung số hoặc phần mềm dịch vụ (SaaS)."
  },
  {
    "id": "tm013",
    "question": "Hệ thống mạng nội bộ của một doanh nghiệp sử dụng công nghệ Internet (TCP/IP, trình duyệt web) nhưng chỉ dành riêng cho nhân viên nội bộ truy cập gọi là gì?",
    "options": [
      "Intranet",
      "Extranet",
      "Internet công cộng",
      "Darknet"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Intranet là mạng riêng nội bộ doanh nghiệp; Extranet mở rộng một phần Intranet có bảo mật cho đối tác/nhà cung cấp/khách hàng bên ngoài kết nối (rất quan trọng trong B2B)."
  },
  {
    "id": "tm014",
    "question": "Nhận định nào sau đây phân biệt CHÍNH XÁC nhất giữa Thương mại điện tử (E-Commerce) và Kinh doanh điện tử (E-Business)?",
    "options": [
      "E-Commerce có phạm vi rộng hơn E-Business vì bao gồm cả giao dịch tiền mặt và chuyển khoản tại cửa hàng",
      "E-Business chỉ áp dụng trong bán lẻ B2C tới người tiêu dùng, còn E-Commerce chỉ áp dụng trong giao dịch B2B",
      "E-Commerce và E-Business là hai thuật ngữ hoàn toàn đồng nhất về phạm vi, không có sự khác biệt về bản chất",
      "E-Business rộng hơn E-Commerce, bao gồm cả mua bán trực tuyến lẫn quy trình nội bộ và cộng tác điện tử"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "E-Commerce tập trung vào các giao dịch trao đổi thương mại (mua bán qua mạng) với bên ngoài, còn E-Business bao trùm rộng hơn: số hóa cả quy trình vận hành nội bộ, quản trị nhân sự, sản xuất và cộng tác đối tác."
  },
  {
    "id": "tm015",
    "question": "Điểm khác biệt cốt lõi nhất về CHỦ THỂ tham gia giữa giao dịch Thương mại điện tử so với Thương mại truyền thống là gì?",
    "options": [
      "Bắt buộc hai bên mua và bán phải gặp mặt trực tiếp tại trụ sở để ký xác nhận đơn hàng",
      "Loại bỏ hoàn toàn vai trò của người bán vì hệ thống máy tính tự động sản xuất hàng hóa",
      "Không cần sự tham gia của hệ thống ngân hàng thanh toán hay các đơn vị vận chuyển hàng",
      "Xuất hiện thêm bên thứ ba gồm nhà cung cấp hạ tầng mạng, trung tâm thanh toán và tổ chức CA"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Slide Chương 1 nhấn mạnh: nếu thương mại truyền thống chủ yếu có 2 bên (người mua – người bán), thì TMĐT luôn có ít nhất 3 chủ thể với sự tham gia bắt buộc của bên thứ ba (ISP, cổng thanh toán, tổ chức chứng thực chữ ký số CA...)."
  },
  {
    "id": "tm016",
    "question": "Hiện tượng 'Giảm trung gian' (Disintermediation) trong Thương mại điện tử mang lại tác động nào?",
    "options": [
      "Ngừng hoàn toàn việc sử dụng cổng thanh toán điện tử và các hãng chuyển phát hàng hóa",
      "Nhà sản xuất bán trực tiếp cho người tiêu dùng qua mạng, cắt bớt khâu đại lý truyền thống",
      "Mở rộng thêm nhiều tầng đại lý vật lý nhằm gia tăng độ phủ phân phối khắp các tỉnh thành",
      "Buộc tất cả doanh nghiệp thương mại phải chuyển đổi từ bán lẻ B2C sang bán buôn B2B"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Disintermediation là việc loại bỏ bớt trung gian truyền thống (nhà phân phối, đại lý cấp 1–2) giúp giảm chi phí và giá bán (VD: Dell bán máy tính trực tiếp qua web). Đồng thời TMĐT cũng sinh ra trung gian số mới (Reintermediation) như sàn Shopee, Traveloka."
  },
  {
    "id": "tm017",
    "question": "Trong B2B, sự khác biệt giữa Sàn giao dịch điện tử theo chiều dọc (Vertical e-Marketplace) và theo chiều ngang (Horizontal e-Marketplace) là gì?",
    "options": [
      "Sàn dọc chỉ phục vụ khách hàng cá nhân B2C quy mô nhỏ, còn sàn ngang chỉ phục vụ doanh nghiệp lớn B2B",
      "Sàn dọc chuyên giao dịch các hàng hóa và phần mềm số hóa, còn sàn ngang chỉ giao dịch hàng hóa vật lý",
      "Sàn dọc do cơ quan Chính phủ trực tiếp quản lý vận hành, còn sàn ngang do doanh nghiệp tư nhân sở hữu",
      "Sàn dọc chuyên sâu một ngành cụ thể, còn sàn ngang cung cấp hàng hóa dùng chung cho nhiều ngành"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Slide Bài 6 (B2B): Vertical Marketplace tập trung sâu vào nguyên liệu/sản phẩm đặc thù của một ngành công nghiệp (VD: Covisint cho ngành ô tô); Horizontal Marketplace bán vật tư dùng chung (MRO, văn phòng phẩm) cho doanh nghiệp thuộc mọi ngành."
  },
  {
    "id": "tm018",
    "question": "Trong các đặc trưng công nghệ TMĐT, 'Mật độ thông tin' (Information Density) gia tăng dẫn tới hệ quả kinh tế trực tiếp nào?",
    "options": [
      "Giới hạn chặt chẽ số lượng nhà cung cấp được phép tham gia vào cùng một thị trường trực tuyến",
      "Giảm mạnh chi phí thu thập, xử lý, lưu trữ thông tin và nâng cao độ minh bạch về giá cả",
      "Làm tăng chi phí tìm kiếm thông tin khiến người tiêu dùng khó so sánh giá giữa các người bán",
      "Buộc tất cả các website thương mại điện tử phải áp dụng một cấu trúc giao diện giống hệt nhau"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Mật độ thông tin tăng (thông tin nhiều hơn, chính xác hơn, cập nhật theo thời gian thực với chi phí cực thấp) giúp tăng minh bạch giá (Price Transparency), giảm bất cân xứng thông tin và hỗ trợ phân biệt giá linh hoạt."
  },
  {
    "id": "tm019",
    "question": "Sự khác biệt giữa Dịch vụ công trực tuyến Mức độ 3 và Mức độ 4 theo Nghị định 43/2011/NĐ-CP nằm ở điểm nào?",
    "options": [
      "Mức độ 4 cho phép thanh toán và nhận kết quả trực tuyến/bưu điện, còn Mức độ 3 làm tại trụ sở cơ quan",
      "Mức độ 3 chỉ cho phép tra cứu thông tin hành chính, còn Mức độ 4 mới cho tải biểu mẫu về máy",
      "Mức độ 3 chỉ cung cấp cho công dân (G2C), còn Mức độ 4 chỉ cung cấp riêng cho doanh nghiệp (G2B)",
      "Mức độ 4 bắt buộc người dân nộp bản giấy có chữ ký công chứng trước khi tải hồ sơ lên cổng mạng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Theo NĐ 43/2011/NĐ-CP: Mức 3 cho điền và gửi hồ sơ online nhưng nộp phí & nhận kết quả trực tiếp; Mức 4 hoàn tất toàn trình online kể cả thanh toán lệ phí trực tuyến và trả kết quả qua mạng/bưu điện."
  },
  {
    "id": "tm020",
    "question": "Trong mô hình B2B, 'Mua sắm điện tử' (e-Procurement / Buy-side B2B) mang lại lợi ích nổi bật nào cho bên mua?",
    "options": [
      "Chỉ phù hợp áp dụng cho các giao dịch mua sắm bán lẻ có giá trị nhỏ dưới 1 triệu đồng",
      "Tập trung nhiều nhà cung cấp báo giá cạnh tranh, giảm chi phí và rút ngắn chu kỳ đặt hàng",
      "Bắt buộc doanh nghiệp bên mua phải nhập hàng duy nhất từ một nhà cung cấp độc quyền cố định",
      "Loại bỏ hoàn toàn nhu cầu kiểm định chất lượng nguyên vật liệu đầu vào của doanh nghiệp"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Buy-side B2B (1 người mua lớn – nhiều người bán) thường dùng đấu thầu điện tử/đấu giá ngược (Reverse Auction) để các nhà cung cấp cạnh tranh hạ giá, minh bạch hóa quy trình mua sắm và giảm chi phí quản trị."
  },
  {
    "id": "tm021",
    "question": "Yếu tố nào sau đây KHÔNG thuộc nhóm hạn chế về mặt KỸ THUẬT của Thương mại điện tử?",
    "options": [
      "Các tiêu chuẩn an ninh, bảo mật và độ tin cậy của hệ thống vẫn phải liên tục được nâng cấp",
      "Khó khăn khi tích hợp phần mềm TMĐT mới với hệ thống cơ sở dữ liệu cũ sẵn có của doanh nghiệp",
      "Băng thông viễn thông và tốc độ đường truyền Internet vẫn chưa đồng đều ở nhiều khu vực",
      "Thói quen thích xem tận tay sản phẩm và tâm lý e ngại thanh toán trước của khách hàng"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Thói quen mua sắm trực tiếp và tâm lý e ngại của khách hàng là hạn chế PHI KỸ THUẬT (thuộc về văn hóa, xã hội, tâm lý người tiêu dùng), không phải hạn chế kỹ thuật."
  },
  {
    "id": "tm022",
    "question": "Vì sao 'Chuẩn chung toàn cầu' (Universal Standards — TCP/IP, HTTP, HTML) lại được xem là lợi thế lớn của TMĐT?",
    "options": [
      "Cho phép các doanh nghiệp công nghệ độc quyền khóa chặt khách hàng bằng định dạng phần cứng riêng",
      "Ngăn chặn tuyệt đối mọi hình thức tấn công mạng, virus và mã độc lây lan trên môi trường Internet",
      "Giảm mạnh chi phí gia nhập thị trường và chi phí tìm kiếm nhờ mọi hệ thống đều tương thích nhau",
      "Đảm bảo mọi quốc gia trên thế giới áp dụng thống nhất một mức thuế suất giá trị gia tăng duy nhất"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Vì cả thế giới dùng chung chuẩn kỹ thuật Internet (TCP/IP, HTTP/HTTPS), bất kỳ máy tính/điện thoại nào cũng truy cập được mọi website TMĐT mà không cần phần mềm chuyên biệt đắt tiền như mạng VAN trước đây."
  },
  {
    "id": "tm023",
    "question": "Sự khác biệt giữa 'Mạng ngoại bộ' (Extranet) và 'Mạng nội bộ' (Intranet) trong hạ tầng TMĐT doanh nghiệp là gì?",
    "options": [
      "Extranet cấp quyền truy cập có kiểm soát cho đối tác bên ngoài; Intranet chỉ phục vụ nhân viên nội bộ",
      "Extranet vận hành độc lập không dùng bộ giao thức TCP/IP; Intranet bắt buộc triển khai trên nền TCP/IP",
      "Extranet là mạng công cộng mở hoàn toàn không cần xác thực; Intranet yêu cầu truy cập bằng tên miền .vn",
      "Intranet chỉ ứng dụng cho giao dịch cá nhân C2C; Extranet chỉ ứng dụng trong dịch vụ công trực tuyến G2C"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Extranet kết nối mạng nội bộ của doanh nghiệp với các đối tác kinh doanh tin cậy bên ngoài (nhà cung cấp, đại lý phân phối) thông qua cơ chế xác thực/VPN, là nền tảng phổ biến cho B2B."
  },
  {
    "id": "tm024",
    "question": "Phân biệt 'Cá nhân hóa' (Personalization) và 'Tùy biến sản phẩm' (Customization) trong TMĐT:",
    "options": [
      "Cá nhân hóa là cho khách tự chọn màu sắc sản phẩm; Tùy biến là gửi cùng một email tiếp thị hàng loạt",
      "Cá nhân hóa chỉ áp dụng trong sàn giao dịch B2B; Tùy biến chỉ áp dụng cho dịch vụ công trực tuyến G2C",
      "Cá nhân hóa điều chỉnh thông điệp theo hồ sơ cá nhân; Tùy biến thay đổi sản phẩm theo yêu cầu riêng",
      "Cả hai khái niệm đều nhằm ẩn danh hoàn toàn thông tin cá nhân của khách hàng trong quá trình mua sắm"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Personalization hướng tới cá nhân hóa thông điệp marketing/gợi ý sản phẩm dựa trên dữ liệu hành vi (VD: Amazon/Shopee gợi ý 'Có thể bạn thích'); Customization là điều chỉnh chính sản phẩm/dịch vụ (VD: Dell cho khách tự chọn cấu hình RAM/SSD)."
  },
  {
    "id": "tm025",
    "question": "Trong các yếu tố cấu thành hạ tầng TMĐT, vì sao Hạ tầng Pháp lý giữ vai trò không thể thiếu dù công nghệ đã rất phát triển?",
    "options": [
      "Đảm bảo mọi doanh nghiệp khởi nghiệp TMĐT đều chắc chắn đạt lợi nhuận ngay trong năm tài chính đầu tiên",
      "Công nhận giá trị pháp lý của thông điệp dữ liệu, hợp đồng điện tử, chữ ký số và bảo vệ các bên tranh chấp",
      "Loại bỏ hoàn toàn nhu cầu cài đặt tường lửa, chứng chỉ SSL và phần mềm mã hóa dữ liệu trên máy chủ",
      "Thay thế trực tiếp chức năng truyền dẫn và định tuyến gói tin của hạ tầng mạng viễn thông Internet"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Không có khung pháp lý (Luật GDDT, chữ ký số, bảo vệ người tiêu dùng, sở hữu trí tuệ), các giao dịch điện tử thiếu niềm tin và không có căn cứ giải quyết tranh chấp/lừa đảo."
  },
  {
    "id": "tm026",
    "question": "Tại sao mô hình TMĐT B2C thường gặp rào cản cao hơn B2B trong khâu giao nhận chặng cuối (Last-mile delivery) ở các nước đang phát triển?",
    "options": [
      "Các giao dịch bán lẻ B2C không được phép ký hợp đồng sử dụng dịch vụ của hãng chuyển phát bên thứ ba",
      "Đơn hàng B2C giá trị nhỏ, phân tán nhiều địa chỉ lẻ, tỷ lệ thu tiền mặt (COD) và hoàn hàng còn cao",
      "Các doanh nghiệp bán lẻ B2C chưa thể xây dựng website có chức năng giỏ hàng và tính phí ship tự động",
      "Khách hàng tiêu dùng B2C không đặt mua hàng hóa vật lý mà chỉ giao dịch các phần mềm số qua mạng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX"
    ],
    "explanation": "Trong B2C, mỗi đơn hàng lẻ nhỏ nhưng giao đến tận từng hộ gia đình/cá nhân nên chi phí vận chuyển chặng cuối cao, kèm rủi ro khách từ chối nhận hàng (bom hàng COD)."
  },
  {
    "id": "tm027",
    "question": "Một sinh viên đặt mua cuốn sách giấy trên Tiki, thanh toán bằng thẻ Visa trực tuyến và nhận sách do nhân viên giao hàng mang tới tận nhà. Theo mô hình 3 chiều số hóa của Efraim Turban, đây là hình thức nào?",
    "options": [
      "Thương mại điện tử một phần (Partial E-Commerce)",
      "Thương mại điện tử thuần túy (Pure E-Commerce)",
      "Thương mại truyền thống hoàn toàn (Traditional Commerce)",
      "Kinh doanh cộng tác chuỗi cung ứng (c-Business)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Ở đây chỉ có Quy trình (đặt hàng & thanh toán) được số hóa; còn Sản phẩm (sách giấy) và Đại lý giao nhận (shipper) vẫn là vật lý (1/3 chiều số hóa) -> TMĐT một phần (Partial EC)."
  },
  {
    "id": "tm028",
    "question": "Một lập trình viên mua bản quyền phần mềm diệt virus trên website hãng, thanh toán bằng thẻ quốc tế và tải ngay bộ cài đặt cùng mã kích hoạt qua mạng. Đây là ví dụ điển hình của:",
    "options": [
      "Mô hình đấu giá ngược C2B",
      "Thương mại điện tử thuần túy (Pure E-Commerce)",
      "Thương mại truyền thống (Brick-and-mortar)",
      "Thương mại điện tử một phần (Partial E-Commerce)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Cả 3 chiều đều số hóa 100%: Sản phẩm (phần mềm số), Quy trình (đặt mua & thanh toán online) và Đại lý phân phối (tải trực tiếp qua Internet) -> TMĐT thuần túy (Pure EC)."
  },
  {
    "id": "tm029",
    "question": "Một doanh nghiệp xuất khẩu gốm sứ mới chỉ lập website tĩnh giới thiệu lịch sử công ty, hình ảnh sản phẩm và số điện thoại/email liên hệ (chưa có giỏ hàng hay thanh toán online). Doanh nghiệp này đang ở giai đoạn phát triển TMĐT nào?",
    "options": [
      "Giai đoạn 3: Kinh doanh cộng tác (c-Business)",
      "Giai đoạn 1: TMĐT thông tin (i-Commerce)",
      "Giai đoạn 4: TMĐT thuần túy tích hợp AI",
      "Giai đoạn 2: TMĐT giao dịch (t-Commerce)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Website chỉ dùng để đăng tải thông tin giới thiệu doanh nghiệp và sản phẩm mà chưa có chức năng đặt hàng/thanh toán trực tuyến -> đúng bản chất Giai đoạn 1 (i-Commerce)."
  },
  {
    "id": "tm030",
    "question": "Tập đoàn bán lẻ kết nối trực tiếp hệ thống ERP/SCM của mình với hàng trăm nhà cung cấp qua mạng để tự động chia sẻ dữ liệu bán hàng theo thời gian thực và tự động bổ sung hàng tồn kho. Đây là giai đoạn nào của TMĐT?",
    "options": [
      "Giai đoạn khởi tạo trang thông tin tĩnh (Static Web)",
      "Kinh doanh cộng tác (Collaborative Commerce)",
      "Thương mại điện tử bán lẻ ngang hàng (C2C)",
      "Thương mại điện tử thông tin (i-Commerce)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Tích hợp sâu hệ thống nội bộ (ERP/SCM) để cộng tác dự báo nhu cầu, quản lý tồn kho và sản xuất giữa các đối tác theo thời gian thực là đỉnh cao Giai đoạn 3: c-Business."
  },
  {
    "id": "tm031",
    "question": "Một khách hàng đăng yêu cầu tìm phòng khách sạn tại Đà Nẵng với mức giá mong muốn 1 triệu/đêm lên một nền tảng trực tuyến để các khách sạn tự gửi báo giá cạnh tranh chào đón. Đây là mô hình TMĐT nào?",
    "options": [
      "C2B (Consumer-to-Business)",
      "B2B (Business-to-Business)",
      "B2C (Business-to-Consumer)",
      "G2C (Government-to-Citizen)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Khi cá nhân chủ động đưa ra mức giá/nhu cầu (đấu giá ngược — như mô hình Priceline) để các doanh nghiệp cạnh tranh đáp ứng, đó là mô hình C2B (Consumer-to-Business)."
  },
  {
    "id": "tm032",
    "question": "Một công ty vận tải kê khai và nộp thuế doanh nghiệp qua Cổng thông tin điện tử của Tổng cục Thuế, đồng thời tham gia đấu thầu dự án trên Hệ thống mạng đấu thầu quốc gia. Đây là mô hình giao dịch nào?",
    "options": [
      "G2G (Chính phủ – Chính phủ)",
      "G2B / B2G (Chính phủ – Doanh nghiệp)",
      "B2B (Doanh nghiệp – Doanh nghiệp)",
      "G2C (Chính phủ – Công dân)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Các giao dịch hành chính công, thuế điện tử, hải quan điện tử, đấu thầu mua sắm công giữa cơ quan nhà nước và doanh nghiệp thuộc nhóm G2B (hoặc B2G)."
  },
  {
    "id": "tm033",
    "question": "Sàn giao dịch Shopee không tự sản xuất phần lớn hàng hóa bán trên sàn mà thu một tỷ lệ phần trăm hoa hồng trên mỗi đơn hàng giao dịch thành công giữa các shop và người mua. Nguồn thu chính này thuộc mô hình doanh thu nào?",
    "options": [
      "Mô hình thu phí giao dịch (Transaction Fee Revenue Model)",
      "Mô hình bán bản quyền phần mềm đóng gói",
      "Mô hình bán hàng trực tiếp (Sales Revenue Model)",
      "Mô hình phí thuê bao định kỳ (Subscription Revenue Model)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Nền tảng trung gian kết nối người mua – người bán và thu phí/hoa hồng trên mỗi giao dịch thành công (như Shopee, eBay, Airbnb, Grab) là mô hình doanh thu phí giao dịch (Transaction Fee)."
  },
  {
    "id": "tm034",
    "question": "Một công ty sản xuất linh kiện ô tô chỉ mở cổng website bán hàng cho các hãng lắp ráp ô tô đặt mua số lượng lớn theo hợp đồng định kỳ. Đây là mô hình B2B nào?",
    "options": [
      "B2B thiên về bên mua (Buy-side B2B)",
      "B2C bán lẻ trực tuyến",
      "B2B thiên về bên bán (Sell-side B2B)",
      "Sàn giao dịch ngang (Horizontal e-Marketplace)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Mô hình 1 doanh nghiệp bán hàng trực tiếp qua cổng web riêng cho nhiều khách hàng doanh nghiệp khác (1 người bán – nhiều người mua, như Cisco, Dell B2B) là Sell-side B2B."
  },
  {
    "id": "tm035",
    "question": "Một tập đoàn sản xuất lớn mở cổng đấu thầu điện tử công khai yêu cầu cung cấp 500 tấn bao bì, mời hàng chục nhà cung cấp nộp báo giá giảm dần để chọn đơn vị giá tốt nhất. Hình thức này gọi là:",
    "options": [
      "Đấu giá ngược trong mua sắm điện tử B2B (Reverse Auction)",
      "Đấu giá xuôi trực tuyến (Forward Auction) mô hình C2C",
      "Mô hình tiếp thị liên kết hoa hồng (Affiliate Marketing)",
      "Mô hình bán lẻ hàng tiêu dùng trực tuyến (B2C E-tailing)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Trong Buy-side B2B (1 người mua – nhiều người bán), đấu giá ngược (Reverse Auction) khiến các nhà cung cấp cạnh tranh hạ giá xuống mức thấp nhất để giành hợp đồng."
  },
  {
    "id": "tm036",
    "question": "Một công dân lên Cổng dịch vụ công trực tuyến của thành phố để điền biểu mẫu và nộp hồ sơ đăng ký kinh doanh online, nhưng vẫn phải đến bộ phận một cửa để đóng lệ phí và lấy giấy phép bản cứng. Dịch vụ này đang đạt mức độ mấy theo NĐ 43/2011/NĐ-CP?",
    "options": [
      "Mức độ 1",
      "Mức độ 3",
      "Mức độ 4",
      "Mức độ 2"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Đúng định nghĩa Mức độ 3 (NĐ 43/2011): cho phép điền và gửi trực tuyến hồ sơ tới cơ quan xử lý, nhưng việc thanh toán lệ phí và trả kết quả vẫn thực hiện trực tiếp tại cơ quan nhà nước."
  },
  {
    "id": "tm037",
    "question": "Một chuỗi siêu thị điện máy có hơn 100 cửa hàng trên toàn quốc đầu tư thêm website bán hàng online cho phép khách đặt mua trên mạng và chọn nhận hàng ngay tại cửa hàng gần nhất (Click & Collect). Doanh nghiệp này đang áp dụng mô hình tổ chức nào?",
    "options": [
      "Click-and-mortar (Kết hợp trực tuyến và cửa hàng)",
      "Brick-and-mortar (Kinh doanh truyền thống thuần túy)",
      "C2C (Mô hình người tiêu dùng bán cho người tiêu dùng)",
      "Pure-play (Doanh nghiệp chỉ bán hàng trên mạng)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Doanh nghiệp vừa sở hữu hệ thống cửa hàng vật lý vừa kinh doanh trực tuyến và tích hợp hai kênh (đặt online – nhận tại cửa hàng) chính là mô hình Click-and-mortar (Omnichannel)."
  },
  {
    "id": "tm038",
    "question": "Một blogger chuyên review công nghệ gắn đường dẫn mua tai nghe trên Shopee vào bài viết của mình; mỗi khi độc giả bấm vào link đó và mua hàng thành công, blogger nhận 5% hoa hồng. Đây là mô hình doanh thu nào?",
    "options": [
      "Mô hình doanh thu liên kết (Affiliate Revenue Model)",
      "Mô hình bán hàng trực tiếp (Sales Revenue Model)",
      "Mô hình thu phí đấu giá (Auction Fee)",
      "Mô hình thu phí thuê bao (Subscription Revenue Model)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Mô hình Affiliate trả hoa hồng cho đối tác giới thiệu khi họ dẫn khách hàng từ nội dung của mình tới trang bán hàng và tạo ra giao dịch thành công."
  },
  {
    "id": "tm039",
    "question": "Công ty A xây dựng một cổng thông tin nội bộ cho phép nhân viên tự đăng ký nghỉ phép, xem bảng lương, đăng ký khóa đào tạo và mua bảo hiểm ưu đãi của công ty trực tuyến. Đây là mô hình TMĐT nào?",
    "options": [
      "B2B (Business-to-Business)",
      "B2C (Business-to-Consumer)",
      "B2E (Business-to-Employee)",
      "G2E (Government-to-Employee)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "B2E (Doanh nghiệp tới Nhân viên) là mô hình TMĐT nội bộ giúp doanh nghiệp cung cấp dịch vụ, phúc lợi, đào tạo và thông tin trực tiếp cho đội ngũ nhân viên qua mạng Intranet."
  },
  {
    "id": "tm040",
    "question": "Khi phân tích tính năng của một sàn TMĐT mới, khách hàng có thể chat trực tiếp với người bán, xem livestream thử đồ và nhận gợi ý sản phẩm dựa trên lịch sử tìm kiếm. Các tính năng này minh họa trực tiếp cho hai đặc trưng công nghệ nào của TMĐT?",
    "options": [
      "Mạng nội bộ (Intranet) và Tường lửa lọc gói (Firewall)",
      "Chuẩn chung toàn cầu (Universal Standards) và Giảm trung gian",
      "Thương mại bán buôn (B2B) và Đấu giá ngược (Reverse Auction)",
      "Tính tương tác (Interactivity) và Cá nhân hóa (Personalization)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Chat trực tiếp và livestream tương tác thể hiện Interactivity (tương tác 2 chiều theo thời gian thực); hệ thống tự đề xuất sản phẩm theo lịch sử xem thể hiện Personalization (cá nhân hóa)."
  },
  {
    "id": "tm041",
    "question": "Theo Luật Giao dịch điện tử và bài giảng TIKT1129, Hợp đồng điện tử được định nghĩa là:",
    "options": [
      "Hợp đồng được thiết lập dưới dạng thông điệp dữ liệu theo pháp luật về giao dịch điện tử",
      "Mọi cuộc gọi điện thoại thỏa thuận miệng trực tiếp giữa bên mua và bên bán hàng hóa",
      "Hợp đồng bản giấy được soạn thảo, in ra từ máy tính rồi hai bên ký tên đóng dấu trực tiếp",
      "Hợp đồng thương mại chỉ áp dụng riêng cho việc mua bán thiết bị điện tử và phần mềm máy tính"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Điều 33 Luật Giao dịch điện tử 51/2005/QH11 & Slide Bài 9-HDDT định nghĩa: Hợp đồng điện tử là hợp đồng được thiết lập dưới dạng thông điệp dữ liệu."
  },
  {
    "id": "tm042",
    "question": "Thuật ngữ EDI (Electronic Data Interchange) là gì?",
    "options": [
      "Trao đổi dữ liệu kinh doanh giữa máy tính theo định dạng chuẩn, ít cần can thiệp thủ công",
      "Giao thức mã hóa bảo mật đường truyền dữ liệu giữa trình duyệt khách hàng và máy chủ web",
      "Hệ thống thanh toán trực tuyến bằng thẻ tín dụng quốc tế dành riêng cho người tiêu dùng B2C",
      "Phần mềm thiết kế giao diện website bán lẻ mã nguồn mở hỗ trợ quản trị giỏ hàng trực tuyến"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "EDI (Trao đổi dữ liệu điện tử) cho phép máy tính của các doanh nghiệp (B2B) tự động truyền nhận chứng từ thương mại (đơn hàng, hóa đơn, vận đơn) theo chuẩn thống nhất (UN/EDIFACT, ANSI X12)."
  },
  {
    "id": "tm043",
    "question": "Để tạo ra Chữ ký số (Digital Signature) cho một thông điệp dữ liệu, người gửi sử dụng khóa nào để mã hóa bản tóm tắt thông điệp (Message Digest)?",
    "options": [
      "Khóa bí mật của người gửi (Sender's Private Key)",
      "Khóa bí mật của người nhận (Receiver's Private Key)",
      "Khóa công khai của người gửi (Sender's Public Key)",
      "Khóa công khai của người nhận (Receiver's Public Key)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Quy tắc vàng (Slide Bai 9-HDDT tr. 7): Chữ ký số = Mã hóa bản băm H(M) bằng KHÓA BÍ MẬT của người gửi. Vì chỉ người gửi sở hữu khóa này nên không ai giả mạo được và người gửi không thể chối bỏ."
  },
  {
    "id": "tm044",
    "question": "Khi người nhận muốn kiểm tra tính xác thực và toàn vẹn của Chữ ký số đính kèm thông điệp, người nhận phải dùng khóa nào để giải mã Chữ ký số đó?",
    "options": [
      "Khóa công khai của người gửi (Sender's Public Key)",
      "Khóa bí mật của người nhận (Receiver's Private Key)",
      "Khóa bí mật của người gửi (Sender's Private Key)",
      "Khóa công khai của người nhận (Receiver's Public Key)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Vì Chữ ký số được tạo bằng Khóa bí mật của người gửi nên chỉ giải mã được bằng Khóa công khai tương ứng của người gửi (lấy từ Chứng thư số do CA cấp) để thu lại bản tóm tắt H1 đem so sánh với bản băm H2."
  },
  {
    "id": "tm045",
    "question": "Trong kỹ thuật Phong bì số (Digital Envelope), người gửi mã hóa toàn bộ thông điệp kèm chữ ký số bằng khóa nào để đảm bảo tính bí mật trên đường truyền?",
    "options": [
      "Khóa bí mật của người gửi (Sender's Private Key)",
      "Khóa công khai của người nhận (Receiver's Public Key)",
      "Khóa công khai của người gửi (Sender's Public Key)",
      "Khóa bí mật của cơ quan chứng thực CA"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Để chỉ duy nhất người nhận đọc được, người gửi bọc Phong bì số bằng KHÓA CÔNG KHAI của người nhận; khi tới nơi, chỉ người nhận có KHÓA BÍ MẬT của mình mới mở được phong bì đó."
  },
  {
    "id": "tm046",
    "question": "Loại thẻ thanh toán nào cho phép chủ thẻ chi tiêu trước, trả tiền sau nhưng BẮT BUỘC phải thanh toán toàn bộ 100% dư nợ vào cuối mỗi kỳ sao kê (không cho phép trả góp nợ quay vòng)?",
    "options": [
      "Thẻ tín dụng quay vòng (Credit Card)",
      "Thẻ ghi nợ tài khoản (Debit Card)",
      "Thẻ thanh toán trả trước (Prepaid Card)",
      "Thẻ tính phí cuối kỳ (Charge Card)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Theo Slide Bài 8 (Thanh toán trực tuyến), Charge Card (điển hình là thẻ American Express truyền thống) không có hạn mức trả góp quay vòng mà bắt buộc chủ thẻ thanh toán đủ 100% số tiền đã tiêu vào cuối kỳ."
  },
  {
    "id": "tm047",
    "question": "Loại thẻ thanh toán nào liên kết trực tiếp với tài khoản ngân hàng của chủ thẻ và trừ tiền NGAY LẬP TỨC ngay khi giao dịch được thực hiện?",
    "options": [
      "Thẻ ghi nợ (Debit Card)",
      "Thẻ tính phí (Charge Card)",
      "Séc điện tử (E-Check)",
      "Thẻ tín dụng (Credit Card)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Thẻ ghi nợ (Debit Card) chỉ cho phép chi tiêu trong phạm vi số dư hiện có trong tài khoản thanh toán của chủ thẻ và trừ tiền tức thì."
  },
  {
    "id": "tm048",
    "question": "Thẻ thông minh (Smart Card) khác biệt về mặt vật lý so với thẻ từ truyền thống ở điểm nào?",
    "options": [
      "Chỉ dùng để rút tiền tại cây ATM, không thể thực hiện giao dịch thanh toán trên Internet",
      "Được phát hành tự do mà không cần sự quản lý của bất kỳ ngân hàng hay tổ chức tài chính nào",
      "Được gắn chip vi xử lý có khả năng lưu trữ dữ liệu lớn và hỗ trợ xử lý mã hóa bảo mật cao",
      "Được sản xuất hoàn toàn bằng chất liệu giấy đặc biệt để tránh hiện tượng mất dữ liệu từ tính"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Smart Card tích hợp chip vi mạch điện tử, lưu trữ được lượng dữ liệu lớn gấp ~100 lần dải từ truyền thống, khó làm giả hơn và có thể lưu giữ giá trị tiền điện tử."
  },
  {
    "id": "tm049",
    "question": "Trong quy trình thanh toán thẻ trực tuyến, giai đoạn kiểm tra tính hợp lệ của thẻ và xác minh hạn mức/số dư tài khoản của khách hàng được gọi là bước gì?",
    "options": [
      "Hậu kiểm lưu trữ (Archiving)",
      "Xác thực / Cấp phép (Authorization)",
      "Bù trừ / Quyết toán (Settlement)",
      "Phát hành thẻ (Issuing)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Quy trình thanh toán thẻ gồm 2 pha lớn: (1) Xác thực (Authorization — kiểm tra thẻ hợp lệ, chưa bị khóa và đủ hạn mức/số dư); (2) Thanh toán/Bù trừ (Settlement — chuyển tiền thực tế giữa hai ngân hàng).",
    "examNote": "Đã kiểm toán và loại bỏ lỗi trùng 2 phương án 'Thanh toán' từ file DOCX cũ."
  },
  {
    "id": "tm050",
    "question": "Trong hệ thống chuyển tiền điện tử (EFT), mạng lưới nào chuyên xử lý thanh toán bù trừ tự động theo lô cho các giao dịch GIÁ TRỊ NHỎ, định kỳ (như trả lương, thanh toán hóa đơn, séc điện tử)?",
    "options": [
      "ACH (Hệ thống thanh toán bù trừ tự động)",
      "CHIPS (Hệ thống thanh toán liên ngân hàng)",
      "SWIFT (Mạng viễn thông tài chính toàn cầu)",
      "FEDWIRE (Hệ thống chuyển tiền Cục Dự trữ Mỹ)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Slide Chương 2 phân biệt rõ: SWIFT, FEDWIRE và CHIPS là hệ thống EFT chuyển tiền liên ngân hàng GIÁ TRỊ LỚN; còn ACH (Automated Clearing House) xử lý các giao dịch giá trị nhỏ, theo lô, định kỳ."
  },
  {
    "id": "tm051",
    "question": "Tổ chức thứ ba đáng tin cậy có nhiệm vụ xác minh danh tính các bên và cấp phát, quản lý Chứng thư số trong hệ thống khóa công khai (PKI) được viết tắt là gì?",
    "options": [
      "CA (Certificate Authority)",
      "DNS (Domain Name System)",
      "ISP (Internet Service Provider)",
      "VAN (Value-Added Network)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "CA (Certificate Authority) là cơ quan chứng thực (VD: VeriSign, VNPT-CA, Viettel-CA) đảm bảo rằng một Khóa công khai thực sự thuộc về đúng cá nhân/doanh nghiệp được ghi trên Chứng thư số."
  },
  {
    "id": "tm052",
    "question": "Trong hợp đồng điện tử trên website B2C, hình thức yêu cầu khách hàng phải chủ động bấm nút 'Tôi đồng ý với các điều khoản' (hoặc tích vào ô xác nhận) trước khi đặt hàng gọi là gì?",
    "options": [
      "Hợp đồng miệng truyền thống",
      "Hợp đồng EDI qua mạng VAN",
      "Hợp đồng Click-wrap",
      "Hợp đồng Browse-wrap"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Click-wrap yêu cầu hành động thể hiện ý chí rõ ràng (bấm nút 'Đồng ý' / tích checkbox), có giá trị ràng buộc pháp lý chặt chẽ hơn nhiều so với Browse-wrap (chỉ để link điều khoản ở chân trang)."
  },
  {
    "id": "tm053",
    "question": "Tại sao trong quy trình tạo Chữ ký số, người ta lại băm (Hash) thông điệp gốc thành Bản tóm tắt H(M) rồi mới mã hóa bằng Khóa bí mật thay vì mã hóa trực tiếp toàn bộ thông điệp gốc?",
    "options": [
      "Vì hàm băm cho phép giải mã ngược thành văn bản gốc nhanh hơn nhiều so với thuật toán đối xứng AES",
      "Vì mã hóa bất đối xứng chạy chậm nên băm thành chuỗi ngắn giúp ký nhanh mà vẫn phát hiện mọi sửa đổi",
      "Vì Luật Giao dịch điện tử nghiêm cấm mã hóa trực tiếp các tệp văn bản có dung lượng dưới 1 MB",
      "Vì các thuật toán mã hóa khóa công khai chỉ hỗ trợ ký tự ASCII, không mã hóa được tiếng Việt"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Hàm băm 1 chiều (SHA/MD5) nén thông điệp dài bất kỳ thành chuỗi tóm tắt ngắn cố định cực nhanh; mã hóa chuỗi ngắn này bằng Private Key vừa tiết kiệm thời gian tính toán vừa đảm bảo tính toàn vẹn tuyệt đối."
  },
  {
    "id": "tm054",
    "question": "Vì sao Internet-EDI / Web-EDI (sử dụng chuẩn XML) ngày càng thay thế EDI truyền thống chạy qua mạng giá trị gia tăng (VAN)?",
    "options": [
      "Internet công cộng tự thân an toàn tuyệt đối hơn mạng riêng VAN mà không cần thêm cơ chế mã hóa",
      "Web-EDI không đòi hỏi doanh nghiệp hai bên phải thống nhất bất kỳ chuẩn định dạng dữ liệu nào",
      "Chi phí triển khai và vận hành rẻ hơn nhờ chuẩn mở Internet, giúp doanh nghiệp SME dễ tham gia",
      "Mạng giá trị gia tăng VAN đã bị các tổ chức thương mại quốc tế cấm sử dụng kể từ sau năm 2000"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "EDI truyền thống qua mạng VAN riêng có chi phí thuê bao và cài đặt cực kỳ đắt đỏ nên chỉ tập đoàn lớn dùng nổi. Web-EDI / XML chạy qua hạ tầng Internet sẵn có nên rẻ, linh hoạt và mở rộng tới SME."
  },
  {
    "id": "tm055",
    "question": "Ưu điểm nổi bật của Séc điện tử (E-Check) so với Thẻ tín dụng khi áp dụng trong thanh toán B2B là gì?",
    "options": [
      "Chi phí giao dịch thấp hơn nhiều, phù hợp đơn hàng giá trị lớn và khớp quy trình kế toán doanh nghiệp",
      "Tiền thanh toán có thể rút ngay lập tức dưới dạng tiền mặt tại máy tính của doanh nghiệp bán hàng",
      "Cho phép hai doanh nghiệp giao dịch hoàn toàn ẩn danh mà không cần mở tài khoản tại ngân hàng",
      "Bỏ qua hoàn toàn chữ ký số cũng như mọi quy trình đối chiếu, xác thực của hệ thống ngân hàng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Thanh toán thẻ tín dụng chịu phí chiết khấu theo % rất tốn kém cho đơn hàng B2B giá trị lớn. E-Check dùng chữ ký số và bù trừ qua ACH với phí cố định rất thấp, rất phù hợp cho doanh nghiệp."
  },
  {
    "id": "tm056",
    "question": "Đặc tính nổi bật nhất khiến Tiền mặt điện tử (E-Cash / Digital Cash) phù hợp cho các giao dịch 'Vi thanh toán' (Micropayments — giá trị rất nhỏ như đọc 1 bài báo, tải 1 bài hát) là gì?",
    "options": [
      "Mọi khoản thanh toán đều phải qua bước kiểm duyệt thủ công của các ngân hàng trung gian",
      "Chi phí giao dịch cực thấp và hỗ trợ tính ẩn danh tương tự như tiền mặt truyền thống",
      "Chỉ được phép sử dụng cho các giao dịch thương mại B2B có giá trị từ 100 triệu trở lên",
      "Cho phép người mua trả góp các khoản tiền rất nhỏ trong thời hạn tối đa đến 12 tháng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Thẻ tín dụng không kinh tế cho giao dịch vài nghìn đồng do phí giao dịch tối thiểu lớn. E-Cash có chi phí xử lý cực nhỏ và dùng chữ ký mù (Blind Signature) để giữ tính ẩn danh như tiền mặt."
  },
  {
    "id": "tm057",
    "question": "Trong quy trình thanh toán thẻ trực tuyến, vai trò của 'Trung tâm thanh toán / Cổng thanh toán' (Clearinghouse / Payment Gateway) là gì?",
    "options": [
      "Trực tiếp sản xuất, đóng gói và vận chuyển hàng hóa vật lý từ kho bán lẻ đến tận nhà khách hàng",
      "Tiếp nhận dữ liệu thanh toán mã hóa từ website bán, chuyển ngân hàng xác thực và hỗ trợ bù trừ tiền",
      "Trực tiếp phát hành thẻ tín dụng quốc tế và cấp hạn mức vay tiêu dùng định kỳ cho từng cá nhân",
      "Thiết kế giao diện trang chủ website và vận hành các chiến dịch quảng cáo Google Ads cho shop"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Payment Gateway / Clearinghouse đóng vai trò cầu nối trung gian an toàn giữa website TMĐT của người bán với mạng lưới ngân hàng thanh toán (Acquiring Bank) và ngân hàng phát hành (Issuing Bank)."
  },
  {
    "id": "tm058",
    "question": "Phân biệt Ngân hàng phát hành (Issuing Bank) và Ngân hàng thanh toán (Acquiring Bank) trong một giao dịch thẻ trực tuyến:",
    "options": [
      "Ngân hàng phát hành chỉ xử lý thẻ ghi nợ nội địa; Ngân hàng thanh toán chỉ thu hộ tiền mặt COD",
      "Ngân hàng phát hành cấp thẻ cho bên mua; Ngân hàng thanh toán mở tài khoản thu thẻ cho bên bán",
      "Ngân hàng phát hành thuộc về phía doanh nghiệp bán; Ngân hàng thanh toán thuộc về phía khách mua",
      "Hai ngân hàng này theo quy định bắt buộc luôn phải là cùng một tổ chức tài chính duy nhất"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Issuing Bank (NH phát hành) cấp thẻ cho người mua và kiểm tra số dư/hạn mức khi xác thực; Acquiring Bank (NH thanh toán) là ngân hàng đại diện cho người bán (Merchant) để nhận tiền quyết toán về tài khoản người bán."
  },
  {
    "id": "tm059",
    "question": "Trong hợp đồng điện tử, vai trò của 'Bên thứ ba' (nhà cung cấp dịch vụ mạng, tổ chức chứng thực CA) có đặc điểm pháp lý gì?",
    "options": [
      "Có thẩm quyền tự ý điều chỉnh giá bán và số lượng hàng trong hợp đồng mà không cần hỏi hai bên",
      "Chỉ được pháp luật yêu cầu tham gia khi tổng giá trị của hợp đồng điện tử vượt quá 1 tỷ đồng",
      "Là chủ thể trực tiếp chịu trách nhiệm giao hàng và bảo hành nếu doanh nghiệp bán bị phá sản",
      "Không tham gia đàm phán mua bán, nhưng làm trung gian truyền gửi, lưu trữ và chứng thực hợp đồng"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Slide Bai 9-HDDT nhấn mạnh: Bên thứ ba là yếu tố kỹ thuật/chứng thực giúp giao dịch điện tử có hiệu lực và an toàn, không phải là chủ thể hưởng quyền hay chịu nghĩa vụ mua bán hàng hóa."
  },
  {
    "id": "tm060",
    "question": "Vì sao hình thức 'Thu tiền mặt khi giao hàng' (COD — Cash on Delivery) vẫn rất phổ biến trong TMĐT B2C tại Việt Nam dù không phải thanh toán điện tử thuần túy?",
    "options": [
      "Giúp chuyển tiền ngay lập tức vào tài khoản người bán ngay cả trước khi đóng gói và gửi hàng",
      "Giảm lo ngại lừa đảo, hàng kém chất lượng hoặc lộ số thẻ khi khách chưa tin tưởng người bán",
      "Vì pháp luật Việt Nam hiện hành cấm thanh toán trực tuyến bằng thẻ ngân hàng trên các sàn TMĐT",
      "Giúp người bán triệt tiêu 100% chi phí hoàn hàng và không bao giờ gặp tình trạng từ chối nhận"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "COD giải quyết bài toán niềm tin của người tiêu dùng (kiểm tra hàng rồi mới trả tiền), nhưng lại gây rủi ro tỷ lệ hoàn đơn cao và chậm quay vòng vốn cho người bán."
  },
  {
    "id": "tm061",
    "question": "Trong quy trình 9 bước ký số và phong bì số, bước cuối cùng để người nhận khẳng định thông điệp KHÔNG bị sửa đổi trên đường truyền là gì?",
    "options": [
      "Tự băm thông điệp nhận được (H2) và đối chiếu với bản tóm tắt giải mã từ chữ ký số (H1)",
      "Dùng Khóa công khai của chính người nhận để giải mã lớp vỏ bảo vệ của phong bì số gửi tới",
      "Kiểm tra kích thước tệp tin đính kèm xem có vượt ngưỡng an toàn tối thiểu 100 KB hay không",
      "Gọi điện thoại trực tiếp đọc lại toàn bộ nội dung hợp đồng điện tử cho phía người gửi nghe"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Bước 8–9 của quy trình ký số: B tự băm thông điệp nhận được ra H2 và đối chiếu với H1 (giải mã từ chữ ký bằng Pub_A). Chỉ khi H1 === H2 mới kết luận dữ liệu toàn vẹn và chính chủ."
  },
  {
    "id": "tm062",
    "question": "Ví điện tử (E-Wallet như PayPal, MoMo, Apple Pay) giải quyết nhược điểm nào của việc thanh toán trực tiếp bằng thẻ tín dụng trên nhiều website khác nhau?",
    "options": [
      "Tránh phải nhập lại số thẻ trên nhiều website và giảm nguy cơ lộ thông tin thẻ cho bên bán lẻ",
      "Thay thế trực tiếp vai trò của Ngân hàng Nhà nước trong việc in ấn và phát hành tiền pháp định",
      "Cho phép thực hiện giao dịch thanh toán tức thì ngay cả khi không có Internet hay điện thoại",
      "Tự động miễn toàn bộ thuế giá trị gia tăng và phí vận chuyển cho mọi đơn hàng mua sắm online"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Ví điện tử lưu tập trung thông tin thẻ/tài khoản, cho phép thanh toán chỉ bằng vài thao tác xác thực mà không cần tiết lộ số thẻ gốc cho từng website người bán."
  },
  {
    "id": "tm063",
    "question": "Phân biệt 'Chữ ký điện tử' (Electronic Signature) và 'Chữ ký số' (Digital Signature):",
    "options": [
      "Chữ ký điện tử luôn bắt buộc tạo lập từ cặp khóa RSA do tổ chức chứng thực CA cấp phát",
      "Chữ ký số là một dạng của chữ ký điện tử, tạo lập dựa trên công nghệ mã hóa bất đối xứng",
      "Chữ ký số và chữ ký điện tử là hai khái niệm hoàn toàn tách biệt, không có quan hệ bao hàm",
      "Chữ ký điện tử chỉ là ảnh chữ ký tay scan vào Word nhưng lại có độ an toàn cao hơn chữ ký số"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Chữ ký điện tử là khái niệm rộng (gồm từ, chữ, số, ký hiệu, sinh trắc học, ảnh chữ ký...); Chữ ký số là một dạng chữ ký điện tử an toàn cao sử dụng hệ mật mã bất đối xứng (cặp khóa công khai – bí mật)."
  },
  {
    "id": "tm064",
    "question": "Tại sao phương thức thanh toán 'Chuyển khoản ngân hàng trả trước' thường gây bất lợi hơn cho người mua so với thanh toán qua Ví trung gian có cơ chế giữ tiền (Escrow)?",
    "options": [
      "Cơ chế giữ tiền trung gian (Escrow) luôn khóa vĩnh viễn và không giải ngân tiền cho bên bán",
      "Tiền sang tài khoản bên bán ngay nên bên mua chịu rủi ro cao nếu không nhận hàng hoặc hàng giả",
      "Chuyển khoản ngân hàng truyền thống không áp dụng được với các đơn hàng dưới 5 triệu đồng",
      "Chuyển khoản ngân hàng trả trước đòi hỏi người mua phải sở hữu thẻ tính phí American Express"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Cơ chế Escrow (như Shopee/Alipay giữ tiền tạm thời) chỉ giải ngân cho người bán sau khi người mua xác nhận đã nhận đúng hàng, bảo vệ người mua tốt hơn nhiều so với chuyển khoản trực tiếp trước."
  },
  {
    "id": "tm065",
    "question": "Hợp đồng điện tử hình thành qua giao dịch tự động trên website bán lẻ (chọn sản phẩm → giỏ hàng → điền thông tin → bấm 'Đặt hàng') có điểm thuận lợi nào nhất cho doanh nghiệp?",
    "options": [
      "Tự động hóa hàng loạt giao dịch chuẩn hóa 24/7 cho lượng khách lớn mà không cần đàm phán từng đơn",
      "Loại bỏ hoàn toàn nghĩa vụ quản lý tồn kho vật lý và trách nhiệm xuất hóa đơn bán hàng cho khách",
      "Không chịu sự điều chỉnh pháp lý của Luật Giao dịch điện tử và Luật Bảo vệ quyền lợi người tiêu dùng",
      "Cho phép từng khách hàng lẻ tự do chỉnh sửa lại toàn bộ điều khoản giao dịch chuẩn của doanh nghiệp"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Đây là loại HĐĐT phổ biến nhất trong B2C (dạng hợp đồng gia nhập / Click-wrap): điều khoản chuẩn hóa sẵn, xử lý đồng thời hàng nghìn đơn hàng tự động."
  },
  {
    "id": "tm066",
    "question": "Rủi ro lớn nhất đối với NGƯỜI BÁN khi chấp nhận thanh toán bằng thẻ tín dụng trực tuyến (Card-Not-Present) là gì?",
    "options": [
      "Người bán bắt buộc phải thu thập và lưu giữ bản photocopy căn cước giấy của tất cả khách mua online",
      "Rủi ro bị hoàn tiền (Chargeback) khi kẻ gian dùng thẻ đánh cắp mua hàng và chủ thẻ thật gửi khiếu nại",
      "Ngân hàng phát hành không cho phép doanh nghiệp bán lẻ rút doanh thu thẻ về tài khoản thanh toán",
      "Hệ thống thẻ tín dụng chỉ chấp nhận thanh toán vào khung giờ hành chính từ thứ Hai đến thứ Sáu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trong giao dịch không xuất trình thẻ vật lý (CNP — mua online), nếu không áp dụng 3D-Secure/OTP và bị kẻ gian dùng thẻ trộm, người bán thường phải gánh thiệt hại Chargeback (vừa mất hàng vừa bị đòi lại tiền)."
  },
  {
    "id": "tm067",
    "question": "Công ty A muốn gửi một bản hợp đồng điện tử M sang cho Công ty B sao cho: (1) Đảm bảo đúng Công ty A ký gửi không thể chối cãi, và (2) Không ai đọc trộm được trên đường truyền. Thứ tự sử dụng khóa chuẩn xác của Công ty A là gì?",
    "options": [
      "Dùng Khóa công khai của A mã hóa bản băm H(M); sau đó dùng Khóa bí mật của B mã hóa toàn bộ gói tin",
      "Dùng Khóa công khai của B mã hóa bản băm H(M); sau đó dùng Khóa bí mật của A mã hóa toàn bộ gói tin",
      "Dùng Khóa bí mật của A mã hóa H(M) tạo chữ ký số; rồi dùng Khóa công khai của B mã hóa gói dữ liệu",
      "Chỉ dùng Khóa bí mật của A mã hóa trực tiếp văn bản M rồi gửi công khai mà không cần dùng hàm băm"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Chuẩn 9 bước ký số + phong bì số: Ký = Private_A trên H(M) -> đảm bảo xác thực & chống phủ định; Bọc phong bì = Public_B trên [M + Chữ ký] -> đảm bảo tính bí mật tuyệt đối."
  },
  {
    "id": "tm068",
    "question": "Khi Công ty B nhận được phong bì số từ Công ty A, bước giải mã đúng trình tự mà Công ty B phải thực hiện là gì?",
    "options": [
      "Dùng Khóa công khai của B mở phong bì số, sau đó dùng Khóa bí mật của A để giải mã chữ ký số kèm theo",
      "Dùng Khóa công khai của A mở phong bì số trước, sau đó dùng Khóa bí mật của B để xác minh chữ ký số",
      "Tự băm lớp ngoài phong bì số trước khi giải mã rồi đối chiếu với Khóa công khai của tổ chức CA",
      "Dùng Khóa bí mật của B mở phong bì số, sau đó dùng Khóa công khai của A giải mã chữ ký và so sánh H(M)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Lớp ngoài cùng bọc bằng Public_B -> B mở bằng Private_B. Bên trong có Chữ ký số tạo bằng Private_A -> B mở bằng Public_A để lấy H1 đối chiếu với H2 = Hash(M)."
  },
  {
    "id": "tm069",
    "question": "Trên đường truyền, một tin tặc chặn được hợp đồng điện tử đã ký số của A gửi cho B và lén sửa giá trị đơn hàng từ 100 triệu thành 900 triệu rồi chuyển tiếp cho B. Điều gì sẽ xảy ra khi B kiểm tra chữ ký số?",
    "options": [
      "Hợp đồng điện tử bị sửa đổi sẽ tự động biến mất khỏi máy tính của B ngay trước khi kịp mở tệp",
      "B vẫn thu được giá trị băm H1 trùng khớp H2 vì tin tặc chỉ thay đổi duy nhất một chữ số nhỏ",
      "Chữ ký số đi kèm tự động tính lại theo con số 900 triệu nên hệ thống của B không phát hiện ra",
      "Bản băm H2 do B tự tính sẽ khác với H1 giải mã từ chữ ký số, giúp B phát hiện ngay việc sửa đổi"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Hàm băm mật mã có tính nhạy tuyệt đối (hiệu ứng tuyết lở): chỉ sửa 1 ký tự từ '1' thành '9' sẽ tạo ra chuỗi băm H2 khác hoàn toàn H1. Tin tặc không có Private_A nên không thể tạo chữ ký giả khớp H2!"
  },
  {
    "id": "tm070",
    "question": "Một tờ báo điện tử muốn thu phí cực nhỏ (2.000 VNĐ/bài viết) đối với độc giả vãng lai đọc bài chuyên sâu mà không muốn phí giao dịch ăn hết doanh thu. Công cụ thanh toán phù hợp nhất về mặt lý thuyết TMĐT là:",
    "options": [
      "Hệ thống chuyển tiền liên ngân hàng SWIFT",
      "Tiền mặt điện tử vi thanh toán (E-Cash)",
      "Thẻ tính phí quốc tế cuối kỳ (Charge Card)",
      "Séc điện tử doanh nghiệp B2B (E-Check)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Giao dịch giá trị rất nhỏ (Micropayment) cần chi phí giao dịch gần như bằng 0 -> E-Cash hoặc ví vi thanh toán trả trước là tối ưu nhất, tránh phí cố định cao của thẻ quốc tế hay SWIFT."
  },
  {
    "id": "tm071",
    "question": "Một doanh nghiệp sản xuất lớn hàng tháng cần thanh toán định kỳ hàng trăm hóa đơn nguyên vật liệu cho các nhà cung cấp trong nước với chi phí giao dịch thấp và hạch toán tự động. Hệ thống nào phù hợp nhất?",
    "options": [
      "Thẻ thanh toán trả trước mua game (Prepaid Card)",
      "Thu tiền mặt trực tiếp khi giao hàng (COD)",
      "Séc điện tử (E-Check) qua mạng bù trừ ACH",
      "Thanh toán qua tin nhắn SMS đầu số di động"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Thanh toán B2B định kỳ qua Séc điện tử (E-Check) xử lý theo lô trên hệ thống ACH giúp tối ưu chi phí (rẻ hơn nhiều so với thẻ tín dụng) và dễ tích hợp phần mềm kế toán."
  },
  {
    "id": "tm072",
    "question": "Công ty xuất nhập khẩu Việt Nam cần chuyển khoản thanh toán lô hàng trị giá 500.000 USD sang tài khoản đối tác tại Đức ngay trong ngày. Hệ thống chuyển tiền điện tử (EFT) nào được các ngân hàng sử dụng?",
    "options": [
      "Ví điện tử nội địa không có kết nối quốc tế",
      "Mạng viễn thông tài chính liên ngân hàng SWIFT (EFT)",
      "Hệ thống thanh toán bù trừ lô nhỏ nội địa ACH",
      "Tiền mặt điện tử dùng cho vi thanh toán E-Cash"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "SWIFT là mạng viễn thông tài chính liên ngân hàng toàn cầu tiêu chuẩn cho các giao dịch chuyển tiền quốc tế giá trị lớn giữa các ngân hàng ở các quốc gia khác nhau."
  },
  {
    "id": "tm073",
    "question": "Ông Nam sở hữu thẻ American Express (dạng Charge Card) chi tiêu 40 triệu đồng trong tháng 5. Đến ngày sao kê cuối tháng, ông Nam muốn chỉ trả trước 10 triệu và trả góp 30 triệu còn lại sang các tháng sau. Điều gì xảy ra?",
    "options": [
      "Khoản dư nợ còn lại tự động được miễn trừ nếu chủ thẻ mua sắm trên các sàn TMĐT liên kết",
      "Ngân hàng phát hành tự động chuyển sang chế độ khấu trừ dần vào tài khoản của doanh nghiệp bán",
      "Được phép trả tối thiểu 5% dư nợ tương tự như cơ chế quay vòng của thẻ tín dụng Visa/MasterCard",
      "Không được trả góp nợ quay vòng; chủ thẻ Charge Card bắt buộc thanh toán đủ 100% dư nợ khi đến hạn"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Đặc điểm nhận diện cốt lõi của Charge Card so với Credit Card: Charge Card không có hạn mức tín dụng quay vòng — bắt buộc thanh toán 100% toàn bộ số tiền chi tiêu vào cuối kỳ sao kê."
  },
  {
    "id": "tm074",
    "question": "Trong phiên thanh toán mua laptop trực tuyến, khách hàng nhập đúng số thẻ Visa nhưng bị website báo 'Giao dịch bị từ chối' ngay sau vài giây do vượt hạn mức tín dụng còn lại. Sự cố này xảy ra ở pha nào của quy trình thanh toán thẻ?",
    "options": [
      "Pha Xác thực (Authorization) kiểm tra hiệu lực và hạn mức thẻ",
      "Pha Quyết toán và bù trừ liên ngân hàng cuối ngày (Settlement)",
      "Pha Đóng gói và giao nhận hàng hóa của đơn vị chuyển phát nhanh",
      "Pha Tổng hợp và gửi bảng sao kê thanh toán cuối tháng cho chủ thẻ"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Việc kiểm tra thẻ hợp lệ và đủ hạn mức/số dư diễn ra theo thời gian thực ngay tại bước Xác thực (Authorization) bởi Ngân hàng phát hành trước khi đơn hàng được xác nhận thành công."
  },
  {
    "id": "tm075",
    "question": "Một doanh nghiệp vừa và nhỏ (SME) cung cấp nông sản cho chuỗi siêu thị lớn muốn trao đổi đơn đặt hàng và hóa đơn điện tử tự động với đối tác nhưng không đủ ngân sách thuê đường truyền VAN đắt đỏ. Giải pháp phù hợp nhất là:",
    "options": [
      "Chỉ sử dụng thanh toán tiền mặt COD và bỏ hợp đồng điện tử",
      "Chuyển sang gửi toàn bộ hóa đơn bằng bưu điện truyền thống",
      "Triển khai Internet-EDI / Web-EDI dựa trên chuẩn XML",
      "Tự xây dựng mạng viễn thông vệ tinh riêng nối tới siêu thị"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Web-EDI / Internet-EDI dùng chuẩn XML qua mạng Internet sẵn có giúp SME kết nối dữ liệu tự động với chuỗi cung ứng lớn với chi phí cực thấp so với EDI-VAN truyền thống."
  },
  {
    "id": "tm076",
    "question": "Khi thiết kế trang thanh toán cho website bán vé máy bay trực tuyến, để hợp đồng mua vé có giá trị pháp lý vững chắc nhất khi xảy ra tranh chấp về điều kiện hoàn/hủy vé, doanh nghiệp nên dùng cơ chế nào?",
    "options": [
      "Không công bố điều khoản trên web mà chỉ gửi bản in bưu điện sau khi khách đã bay xong",
      "Click-wrap: yêu cầu khách tích ô đồng ý với điều khoản vận chuyển trước khi kích hoạt thanh toán",
      "Yêu cầu hành khách phải in và gửi bản fax giấy có chữ ký tay trước mỗi lần đặt mua vé online",
      "Browse-wrap: chỉ đặt một dòng chữ nhỏ dẫn link điều khoản ở góc chân trang mà không xác nhận"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Click-wrap tạo bằng chứng điện tử rõ ràng về việc khách hàng đã tiếp cận và chủ động chấp thuận điều khoản hợp đồng, có giá trị chứng cứ cao hơn hẳn Browse-wrap."
  },
  {
    "id": "tm077",
    "question": "Một khách hàng dùng tài khoản ngân hàng còn số dư 3 triệu đồng nhưng thử đặt mua chiếc điện thoại giá 8 triệu đồng bằng thẻ ghi nợ (Debit Card). Kết quả giao dịch sẽ như thế nào?",
    "options": [
      "Giao dịch vẫn thành công và khách hàng thanh toán đủ 8 triệu vào cuối tháng như Charge Card",
      "Giao dịch được duyệt ngay và ngân hàng tự động cho vay thấu chi không lãi suất 5 triệu đồng",
      "Hệ thống website tự động áp mã giảm giá sản phẩm xuống đúng bằng số dư 3 triệu đồng hiện có",
      "Giao dịch bị từ chối ở bước xác thực vì thẻ ghi nợ chỉ chi tiêu trong phạm vi số dư tài khoản"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Thẻ ghi nợ (Debit Card) trừ tiền trực tiếp vào tài khoản thanh toán ngay lập tức nên nếu số dư (3 triệu) nhỏ hơn giá trị đơn hàng (8 triệu), ngân hàng phát hành sẽ từ chối cấp phép."
  },
  {
    "id": "tm078",
    "question": "Một công ty thương mại ký hợp đồng điện tử bán lô hàng qua email nhưng đối tác sau đó chối bỏ rằng 'email đó là do người khác giả mạo gửi chứ không phải công ty tôi'. Công cụ kỹ thuật nào giúp công ty chứng minh chắc chắn nguồn gốc và chống phủ định trước tòa?",
    "options": [
      "Ảnh chụp chữ ký tay của giám đốc dán ở cuối tệp hợp đồng Word",
      "Nén tệp hợp đồng thành định dạng ZIP có đặt mật khẩu đơn giản",
      "Chữ ký số gắn với Chứng thư số hợp lệ do tổ chức CA cấp phát",
      "Định dạng phông chữ tiêu đề email sang màu đỏ đậm và in nghiêng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Chỉ có Chữ ký số (tạo bằng Private Key duy nhất của người gửi và gắn với Chứng thư số do CA cấp) mới đảm bảo tính pháp lý về Xác thực danh tính và Chống phủ định (Non-repudiation)."
  },
  {
    "id": "tm079",
    "question": "Một sàn TMĐT muốn bảo vệ đồng thời cả người mua (sợ chuyển tiền xong không nhận được hàng) lẫn người bán (sợ giao hàng xong bị bom hàng COD). Cơ chế thanh toán nào giải quyết tốt nhất bài toán này?",
    "options": [
      "Bắt buộc toàn bộ khách mua chuyển khoản thẳng vào tài khoản cá nhân của người bán trước 100%",
      "Chỉ áp dụng phương thức thu tiền mặt COD và miễn hoàn toàn phí vận chuyển cho mọi đơn hàng",
      "Tắt toàn bộ cổng thanh toán tích hợp trên sàn để hai bên tự hẹn gặp mặt thanh toán trực tiếp",
      "Thanh toán qua tài khoản trung gian giữ tiền (Escrow), chỉ giải ngân khi giao hàng thành công"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Cơ chế Escrow (đảm bảo thanh toán trung gian) giúp người bán yên tâm tiền đã được người mua thanh toán sẵn vào sàn, còn người mua yên tâm sẽ được hoàn tiền nếu hàng lỗi/không giao."
  },
  {
    "id": "tm080",
    "question": "Công ty X muốn trả lương hàng tháng tự động vào tài khoản cho 2.000 nhân viên cùng lúc với chi phí xử lý thấp nhất. Kênh chuyển tiền điện tử (EFT) nào được ngân hàng sử dụng để xử lý theo lô cho giao dịch này?",
    "options": [
      "Hệ thống chuyển tiền quốc tế giá trị lớn SWIFT",
      "Hệ thống thanh toán bù trừ tự động ACH",
      "Mạng chuyển tiền FEDWIRE dành cho giao dịch khẩn cấp đơn lẻ",
      "Thanh toán bằng thẻ thông minh Smart Card ngoại tuyến"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trả lương định kỳ theo lô (Direct Deposit) là ứng dụng kinh điển số một của hệ thống thanh toán bù trừ tự động ACH (Automated Clearing House)."
  },
  {
    "id": "tm081",
    "question": "Mô hình hành vi khách hàng AISAS đặc trưng cho thời đại Internet và Mạng xã hội gồm 5 giai đoạn nào theo đúng thứ tự?",
    "options": [
      "Analysis (Phân tích) → Implementation (Triển khai) → Strategy (Chiến lược) → Audit (Kiểm toán) → Scale (Mở rộng)",
      "Attention (Chú ý) → Interest (Thích thú) → Desire (Khao khát) → Action (Hành động) → Satisfaction (Hài lòng)",
      "Awareness (Nhận biết) → Interaction (Tương tác) → Sale (Bán hàng) → After-sale (Hậu mãi) → Support (Hỗ trợ)",
      "Attention (Chú ý) → Interest (Thích thú) → Search (Tìm kiếm) → Action (Hành động) → Share (Chia sẻ)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Khác với AIDA truyền thống (Attention – Interest – Desire – Action), mô hình AISAS (Dentsu) phản ánh hành vi mua sắm thời Internet với 2 bước đặc trưng là Search (tìm kiếm review/giá) và Share (chia sẻ đánh giá lên mạng xã hội)."
  },
  {
    "id": "tm082",
    "question": "Trong sự dịch chuyển Marketing Mix từ 4P sang 4C trong thời đại Marketing điện tử, 4 chữ C bao gồm:",
    "options": [
      "Content (Nội dung số) – Click (Lượt nhấp chuột) – Cookie (Tệp theo dõi) – Conversion (Chuyển đổi)",
      "Company (Doanh nghiệp) – Cash (Tiền mặt) – Channel (Kênh phân phối) – Control (Kiểm soát bán)",
      "Commerce (Thương mại) – Credit (Tín dụng thẻ) – Cloud (Đám mây số) – Cyber (Không gian mạng)",
      "Customer Value (Giá trị) – Cost (Chi phí) – Convenience (Tiện lợi) – Communication (Giao tiếp)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Cặp chuyển đổi chuẩn từ 4P (góc nhìn người bán) sang 4C (góc nhìn khách hàng): Product ↔ Customer Value, Price ↔ Cost, Place ↔ Convenience, Promotion ↔ Communication."
  },
  {
    "id": "tm083",
    "question": "Trong quảng cáo trực tuyến, mô hình tính phí CPM (Cost Per Mille) có nghĩa là nhà quảng cáo trả tiền dựa trên:",
    "options": [
      "Mỗi 1 đơn hàng thanh toán thành công trên website",
      "Mỗi 1.000 lượt hiển thị mẫu quảng cáo (Impressions)",
      "Mỗi 1 triệu người dùng đăng ký tài khoản mới",
      "Mỗi 1 lượt người dùng nhấp chuột vào mẫu quảng cáo"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Mille trong tiếng Latinh là 1.000. CPM = chi phí cho 1.000 lượt hiển thị quảng cáo, thường dùng cho mục tiêu phủ sóng và tăng nhận diện thương hiệu."
  },
  {
    "id": "tm084",
    "question": "Chỉ số CTR (Click-Through Rate) trong quảng cáo trực tuyến được tính bằng công thức nào?",
    "options": [
      "(Tổng ngân sách quảng cáo / Số lượt nhấp chuột)",
      "(Số đơn hàng thành công / Số lượt hiển thị) × 100%",
      "(Số lượt nhấp chuột / Số lượt hiển thị) × 100%",
      "(Tổng doanh thu / Tổng chi phí marketing) × 100%"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "CTR (Tỷ lệ nhấp) = Clicks / Impressions × 100%, dùng để đo lường mức độ hấp dẫn và phù hợp của mẫu quảng cáo đối với người xem."
  },
  {
    "id": "tm085",
    "question": "Trong Email Marketing, hình thức 'Opt-in' được hiểu là gì?",
    "options": [
      "Khách hàng chủ động đăng ký hoặc đồng ý trước khi doanh nghiệp gửi email tiếp thị",
      "Gửi email ẩn danh không hiển thị địa chỉ người gửi để vượt qua bộ lọc thư rác tự động",
      "Chỉ gửi email chăm sóc cho nhóm khách hàng cũ từng gửi phản hồi khiếu nại về sản phẩm",
      "Doanh nghiệp tự ý gửi email quảng cáo hàng loạt trước, nếu khách không thích thì tự bấm hủy"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Opt-in (Permission Marketing) yêu cầu sự đồng ý trước của người nhận — là chuẩn mực đạo đức và pháp lý giúp tăng tỷ lệ mở thư và tránh bị đánh dấu Spam (trái với Opt-out)."
  },
  {
    "id": "tm086",
    "question": "Trong quá trình giao dịch điện tử, website bán hàng sử dụng thông tin về các sản phẩm, dịch vụ CÓ LIÊN QUAN (như mua điện thoại gợi ý thêm ốp lưng, dán màn hình) để chào bán cho khách hàng gọi là:",
    "options": [
      "Bán gia tăng lên phiên bản cao cấp hơn (Up-selling)",
      "Bán chéo các sản phẩm, dịch vụ liên quan (Cross-selling)",
      "Tiếp thị lan truyền qua cộng đồng (Viral Marketing)",
      "Nghiên cứu thị trường bằng dữ liệu thứ cấp trực tuyến"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Cross-selling (bán chéo) là gợi ý sản phẩm bổ trợ/liên quan (điện thoại + tai nghe/ốp lưng); còn Up-selling (bán thêm/nâng cấp) là khuyến khích khách mua phiên bản đắt tiền, cấu hình cao hơn của chính sản phẩm đó."
  },
  {
    "id": "tm087",
    "question": "SEO (Search Engine Optimization) là viết tắt của hoạt động nào trong Marketing điện tử?",
    "options": [
      "Mua vị trí quảng cáo tìm kiếm trả phí theo từng lượt nhấp chuột (PPC) trên Google Ads",
      "Tối ưu hóa tốc độ giao hàng và lộ trình vận chuyển của các đối tác logistics chặng cuối",
      "Gửi hàng loạt tin nhắn SMS quảng cáo tự động đến danh sách số điện thoại của khách hàng",
      "Tối ưu hóa website nhằm nâng cao thứ hạng hiển thị tự nhiên trên công cụ tìm kiếm"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "SEO tập trung tối ưu nội dung, từ khóa, cấu trúc kỹ thuật và liên kết để website xuất hiện cao ở phần kết quả tự nhiên (Organic Search) mà không tốn phí trả cho mỗi lượt click."
  },
  {
    "id": "tm088",
    "question": "5 mục tiêu cốt lõi của Marketing điện tử theo mô hình 5S (Dave Chaffey) bao gồm:",
    "options": [
      "Strategy (Chiến lược) – Structure (Cấu trúc) – System (Hệ thống) – Staff (Nhân sự) – Style (Phong cách)",
      "Search (Tìm kiếm) – Share (Chia sẻ) – Security (An ninh) – Speed (Tốc độ) – Scale (Mở rộng quy mô)",
      "Site (Trang web) – Server (Máy chủ) – Software (Phần mềm) – Support (Hỗ trợ) – Sales (Doanh số bán)",
      "Sell (Bán hàng) – Serve (Phục vụ) – Speak (Tương tác) – Save (Tiết kiệm) – Sizzle (Làm nổi bật thương hiệu)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Mô hình 5S của Dave Chaffey là khung hoạch định mục tiêu E-Marketing kinh điển: Sell (tăng doanh số), Serve (tăng giá trị phục vụ), Speak (giao tiếp gần gũi), Save (giảm chi phí), Sizzle (xây dựng thương hiệu ấn tượng trực tuyến)."
  },
  {
    "id": "tm089",
    "question": "Tệp văn bản nhỏ do máy chủ web gửi và lưu trữ trên trình duyệt máy tính người dùng nhằm ghi nhớ giỏ hàng, phiên đăng nhập và hành vi duyệt web phục vụ cá nhân hóa/quảng cáo gọi là:",
    "options": [
      "Domain Name",
      "Cookie",
      "Hash Digest",
      "Firewall"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Cookies giúp website nhận diện người dùng quay lại, giữ trạng thái giỏ hàng và theo dõi sở thích để cá nhân hóa nội dung/quảng cáo (nhưng cũng đặt ra vấn đề về quyền riêng tư Privacy)."
  },
  {
    "id": "tm090",
    "question": "Hình thức tiếp thị trong đó doanh nghiệp tạo ra thông điệp hấp dẫn để chính khách hàng tự nguyện lan truyền tới bạn bè, người thân trên mạng xã hội hoặc email được gọi là:",
    "options": [
      "Marketing lan truyền (Viral Marketing)",
      "Quảng cáo tìm kiếm trả phí (PPC)",
      "Nghiên cứu dữ liệu thị trường thứ cấp",
      "Quảng cáo cửa sổ bật lên (Pop-up Ads)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Viral Marketing (tiếp thị truyền miệng điện tử — eWOM) tận dụng hiệu ứng mạng lưới để khách hàng tự chia sẻ thông điệp theo cấp số nhân với chi phí cực thấp."
  },
  {
    "id": "tm091",
    "question": "Phân biệt chính xác giữa SEM (Search Engine Marketing) và SEO (Search Engine Optimization):",
    "options": [
      "SEO có phạm vi rộng hơn, bao gồm cả SEM và các hình thức quảng cáo truyền hình truyền thống",
      "SEM rộng hơn SEO, bao gồm cả tối ưu hóa tìm kiếm tự nhiên (SEO) và quảng cáo trả phí (PPC)",
      "SEO mang lại lưu lượng truy cập tức thì ngay trong vài phút đầu, còn SEM phải mất 6–12 tháng",
      "SEM chỉ triển khai trên mạng xã hội Facebook, còn SEO chỉ áp dụng riêng trên công cụ Google"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "SEM = SEO (kết quả tự nhiên, bền vững nhưng cần thời gian) + PPC/Paid Search (trả phí theo nhấp chuột, lên top ngay lập tức nhưng dừng trả tiền là biến mất)."
  },
  {
    "id": "tm092",
    "question": "Tại sao mô hình định giá quảng cáo CPA (Cost Per Action / Acquisition) được coi là ÍT RỦI RO NHẤT cho nhà quảng cáo so với CPM và CPC?",
    "options": [
      "Mô hình CPA không cần thiết lập mã theo dõi chuyển đổi hay đo lường hành vi trên website",
      "Mô hình CPA luôn ấn định mức đơn giá cho mỗi hành động thấp hơn 100 đồng trên mọi nền tảng",
      "Mô hình CPA buộc các công cụ tìm kiếm phải ưu tiên hiển thị quảng cáo miễn phí trọn đời",
      "Nhà quảng cáo chỉ trả tiền khi người dùng hoàn thành hành động mục tiêu cụ thể như mua hàng"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Với CPM (trả theo hiển thị) hay CPC (trả theo cú click), nhà quảng cáo vẫn mất tiền nếu khách bấm vào rồi thoát ngay không mua. Với CPA, chỉ trả tiền khi tạo ra chuyển đổi thực tế."
  },
  {
    "id": "tm093",
    "question": "Hiện tượng 'Mù banner' (Banner Blindness) trong quảng cáo trực tuyến đề cập đến vấn đề gì?",
    "options": [
      "Chi phí đặt banner hiển thị trên báo điện tử rẻ hơn nhiều so với chi phí gửi email tiếp thị",
      "Người dùng Internet có xu hướng vô thức bỏ qua hoặc chặn các khung quảng cáo banner quen thuộc",
      "Website gặp lỗi phông chữ và đường truyền khiến các hình ảnh banner quảng cáo không thể tải lên",
      "Người truy cập web chỉ bấm xem các banner quảng cáo mà không đọc nội dung chính của bài viết"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Do bị quá tải quảng cáo, người dùng phát triển thói quen lờ đi các vùng đặt banner quen thuộc, làm giảm mạnh tỷ lệ nhấp (CTR) của quảng cáo hiển thị truyền thống."
  },
  {
    "id": "tm094",
    "question": "Ưu điểm nổi bật của Nghiên cứu thị trường trực tuyến so với phương pháp phỏng vấn giấy truyền thống là gì?",
    "options": [
      "Tiết kiệm chi phí, thời gian, phủ rộng địa lý, tổng hợp dữ liệu tự động và theo dõi clickstream",
      "Đảm bảo 100% người tham gia trả lời bảng hỏi khảo sát trực tuyến đều cung cấp thông tin trung thực",
      "Loại bỏ hoàn toàn sai lệch chọn mẫu vì mọi nhóm đối tượng dân cư đều dùng Internet giống hệt nhau",
      "Giúp doanh nghiệp không cần thiết kế bảng câu hỏi khảo sát hay xác định mục tiêu nghiên cứu ban đầu"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Nghiên cứu thị trường online rất nhanh, rẻ, tự động hóa phân tích và ghi nhận được hành vi thực tế (clickstream); tuy nhiên nhược điểm là khó xác minh tuyệt đối danh tính người trả lời và có thể thiên lệch mẫu theo nhóm người dùng Internet."
  },
  {
    "id": "tm095",
    "question": "Sự khác biệt giữa 'Bán chéo' (Cross-selling) và 'Bán gia tăng / Bán nâng cấp' (Up-selling) trên website TMĐT là gì?",
    "options": [
      "Cross-selling chào bán sản phẩm bổ sung liên quan; Up-selling gợi ý phiên bản cao cấp đắt hơn",
      "Hai kỹ thuật này hoàn toàn đồng nhất về bản chất và đều thuộc nhóm quảng cáo hiển thị Pop-up",
      "Cross-selling chỉ áp dụng cho khách hàng mua lẻ mới; Up-selling chỉ áp dụng cho đối tác B2B",
      "Up-selling là giảm giá sâu 50% hàng tồn kho; Cross-selling là tặng kèm sản phẩm mẫu miễn phí"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "VD dễ nhớ: Khách chọn mua iPhone 128GB -> Web gợi ý nâng lên bản 256GB/Pro là Up-selling; Web gợi ý mua kèm AirPods, củ sạc, ốp lưng là Cross-selling."
  },
  {
    "id": "tm096",
    "question": "Vì sao trong mô hình Marketing Mix mở rộng cho dịch vụ trực tuyến (7P), bên cạnh 4P truyền thống lại phải bổ sung thêm 3P mới là People, Process và Physical Evidence?",
    "options": [
      "Vì thuật toán xếp hạng của công cụ tìm kiếm Google yêu cầu website bán hàng phải có đủ 7 trang con",
      "Vì 3 chữ P bổ sung chỉ phục vụ việc quyết toán thuế thu nhập doanh nghiệp TMĐT vào cuối năm tài chính",
      "Vì mô hình 4P truyền thống trước đây chưa bao gồm hai yếu tố cốt lõi là Giá cả (Price) và Sản phẩm",
      "Vì mua online thiếu tiếp xúc vật lý nên nhân sự hỗ trợ, quy trình mượt mà và giao diện tạo niềm tin"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trong môi trường số, giao diện website chuyên nghiệp, chứng nhận Bộ Công Thương, ảnh thật & review khách hàng đóng vai trò Physical Evidence; quy trình đặt/đổi trả là Process; CSKH trực tuyến là People."
  },
  {
    "id": "tm097",
    "question": "Vì sao việc sử dụng Email Marketing theo kiểu 'Opt-out' (mua danh sách email rồi gửi hàng loạt không xin phép trước) thường phản tác dụng đối với thương hiệu?",
    "options": [
      "Vì hệ thống gửi thư Opt-out bị giới hạn kỹ thuật chỉ gửi được tối đa 5 địa chỉ email mỗi ngày",
      "Vì phương thức gửi thư Opt-out tốn chi phí phát hành trên mỗi bức thư cao gấp 100 lần Opt-in",
      "Dễ bị báo thư rác (Spam), xấu uy tín thương hiệu, bị chặn tên miền và nguy cơ vi phạm luật",
      "Vì các trình duyệt web và ứng dụng hộp thư không hỗ trợ hiển thị hình ảnh trong email Opt-out"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Gửi email không được sự đồng ý trước bị coi là Spam (vi phạm NĐ 91/2020/NĐ-CP ở VN), gây phản cảm và khiến IP/tên miền gửi thư bị đưa vào danh sách đen (Blacklist)."
  },
  {
    "id": "tm098",
    "question": "Phân biệt dữ liệu Sơ cấp (Primary Data) và dữ liệu Thứ cấp (Secondary Data) trong nghiên cứu thị trường trực tuyến:",
    "options": [
      "Dữ liệu sơ cấp luôn được cung cấp miễn phí trên mạng, còn dữ liệu thứ cấp phải tự khảo sát mới có",
      "Dữ liệu sơ cấp do doanh nghiệp tự thu thập mới; dữ liệu thứ cấp là số liệu sẵn có đã công bố",
      "Dữ liệu thứ cấp chỉ được lưu hành trên báo cáo giấy truyền thống, không tồn tại trên môi trường mạng",
      "Dữ liệu sơ cấp luôn có độ chính xác thấp hơn nên cần loại bỏ khi lập kế hoạch marketing trực tuyến"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Nên luôn tìm dữ liệu thứ cấp trước (nhanh, rẻ, nắm bức tranh chung), sau đó mới thu thập dữ liệu sơ cấp (khảo sát, A/B testing, phân tích hành vi người dùng trên web) để trả lời vấn đề đặc thù của doanh nghiệp."
  },
  {
    "id": "tm099",
    "question": "Trong E-Marketing, 'Tiếp thị lại' (Remarketing / Retargeting) hoạt động dựa trên cơ chế kỹ thuật chính nào?",
    "options": [
      "Tự động xóa toàn bộ lịch sử duyệt web của khách hàng nhằm khiến họ quên website đối thủ cạnh tranh",
      "Thiết lập tổng đài tự động gọi điện thoại tiếp thị liên tục tới mọi thuê bao di động trên toàn quốc",
      "Tự động trích nợ tiền từ thẻ tín dụng của khách ngay khi họ bấm xem chi tiết hình ảnh sản phẩm",
      "Gắn Cookie/Pixel khi khách xem hàng chưa mua, rồi hiển thị lại quảng cáo đó trên các trang web khác"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Remarketing dùng Cookies/Pixel để nhắc nhớ đúng nhóm khách hàng đã thể hiện sự quan tâm (đã xem hàng hoặc bỏ quên giỏ hàng), nhờ đó tăng tỷ lệ chuyển đổi đơn hàng rất cao."
  },
  {
    "id": "tm100",
    "question": "Yếu tố 'Price' (Giá) trong 4P chuyển dịch sang 'Cost' (Chi phí của khách hàng) trong 4C nhấn mạnh điều gì trong TMĐT?",
    "options": [
      "Các doanh nghiệp bán lẻ TMĐT bắt buộc phải niêm yết mọi sản phẩm số hóa ở mức giá bằng 0 đồng",
      "Khách tính tổng chi phí sở hữu gồm giá bán, phí vận chuyển, thời gian chờ và rủi ro đổi trả",
      "Tổng chi phí sản xuất nội bộ của doanh nghiệp là biến số duy nhất quyết định hành vi mua hàng",
      "Người tiêu dùng trực tuyến chỉ quan tâm giá niêm yết và bỏ qua phí vận chuyển khi thanh toán"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trong TMĐT, nhiều khách bỏ giỏ hàng không phải vì giá sản phẩm đắt mà vì phí ship cao, quy trình thanh toán rườm rà hoặc thời gian giao quá lâu — đó chính là góc nhìn Cost trong 4C."
  },
  {
    "id": "tm101",
    "question": "Tại sao doanh nghiệp TMĐT thường cần kết hợp CẢ SEO và Quảng cáo trả phí (PPC) thay vì chỉ chọn một trong hai?",
    "options": [
      "PPC tạo truy cập tức thì cho chiến dịch ngắn hạn, còn SEO xây dựng lưu lượng tự nhiên bền vững",
      "Vì chính sách của Google cấm website tối ưu SEO tự nhiên nếu doanh nghiệp không mua thêm gói PPC",
      "Vì chạy đồng thời cả hai kênh giúp tự động tăng gấp đôi giá thầu tối đa cho mỗi lượt nhấp chuột",
      "Vì kết quả SEO chỉ hiển thị trên thiết bị di động, còn quảng cáo PPC chỉ hiển thị trên máy tính bàn"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "PPC nhanh nhưng tốn ngân sách liên tục; SEO tốn công ban đầu và cần thời gian nhưng bền vững, độ tin cậy cao -> kết hợp cả hai tối ưu hóa cả ngắn hạn lẫn dài hạn."
  },
  {
    "id": "tm102",
    "question": "Trong mô hình hành vi AISAS, vì sao bước cuối cùng 'Share' (Chia sẻ) lại có sức mạnh tạo vòng lặp tăng trưởng cho doanh nghiệp TMĐT?",
    "options": [
      "Vì bước Share thay thế hoàn toàn nghĩa vụ đóng gói và giao hàng đúng hẹn của doanh nghiệp bán",
      "Vì tất cả bình luận và đánh giá chia sẻ của người mua trên mạng xã hội luôn mang tính tích cực",
      "Đánh giá và hình ảnh thực tế của người mua trước thành nguồn tin cậy cho bước Search của khách mới",
      "Vì bước Share yêu cầu người mua cũ chia sẻ thông tin thẻ thanh toán cho bạn bè để nhận ưu đãi"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Nội dung do người dùng tạo (UGC / Review) ở bước Share có độ tin cậy cao hơn nhiều so với quảng cáo tự khen của nhãn hàng, trực tiếp thúc đẩy quyết định mua của người tìm kiếm (Search) sau đó."
  },
  {
    "id": "tm103",
    "question": "Một chiến dịch quảng cáo banner đạt 50.000 lượt hiển thị (Impressions) và thu về 1.500 lượt nhấp chuột (Clicks) với tổng ngân sách 6.000.000 VNĐ. Tỷ lệ nhấp chuột (CTR) và chi phí mỗi lượt nhấp (CPC) lần lượt là:",
    "options": [
      "CTR = 30% và CPC = 120 VNĐ",
      "CTR = 3,0% và CPC = 4.000 VNĐ",
      "CTR = 0,3% và CPC = 40.000 VNĐ",
      "CTR = 3,0% và CPC = 120.000 VNĐ"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Áp dụng đúng công thức: CTR = (1.500 / 50.000) × 100% = 3,0%. CPC = 6.000.000 / 1.500 = 4.000 VNĐ/click."
  },
  {
    "id": "tm104",
    "question": "Một nhãn hàng chi 10.000.000 VNĐ cho chiến dịch hiển thị đạt 200.000 lượt hiển thị (Impressions), mang về 2.000 lượt nhấp và 50 đơn hàng thành công. Chi phí cho mỗi 1.000 lượt hiển thị (CPM) và chi phí mỗi đơn hàng (CPA) lần lượt là:",
    "options": [
      "CPM = 50.000 VNĐ và CPA = 200.000 VNĐ",
      "CPM = 500.000 VNĐ và CPA = 20.000 VNĐ",
      "CPM = 50.000 VNĐ và CPA = 5.000 VNĐ",
      "CPM = 5.000 VNĐ và CPA = 5.000 VNĐ"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "200.000 lượt hiển thị = 200 đơn vị nghìn -> CPM = 10.000.000 / 200 = 50.000 VNĐ. Có 50 đơn hàng -> CPA = 10.000.000 / 50 = 200.000 VNĐ/đơn."
  },
  {
    "id": "tm105",
    "question": "Một chiến dịch quảng cáo Google Ads mang về 2.500 lượt nhấp chuột vào trang sản phẩm và tạo ra 100 đơn hàng thành công. Tỷ lệ chuyển đổi (Conversion Rate — CR) của trang sản phẩm là bao nhiêu?",
    "options": [
      "25%",
      "2,5%",
      "4,0%",
      "0,4%"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Tỷ lệ chuyển đổi CR = (Số đơn hàng / Số lượt nhấp truy cập) × 100% = (100 / 2.500) × 100% = 4,0%."
  },
  {
    "id": "tm106",
    "question": "Một thương hiệu nước giải khát mới ra mắt muốn phủ sóng hình ảnh nhận diện thương hiệu tới hàng triệu người dùng trên các báo điện tử lớn trong tuần đầu tiên với ngân sách tối ưu theo độ phủ. Mô hình tính phí quảng cáo nào phù hợp nhất?",
    "options": [
      "CPM (Trả tiền theo mỗi 1.000 lượt hiển thị)",
      "Chỉ làm SEO tự nhiên không chạy quảng cáo hiển thị",
      "Email Opt-out gửi hàng loạt không xin phép",
      "CPA (Chỉ trả tiền khi khách ký hợp đồng B2B)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Mục tiêu là nhận diện thương hiệu (Brand Awareness) trên diện rộng trong thời gian ngắn -> CPM là lựa chọn chuẩn xác nhất."
  },
  {
    "id": "tm107",
    "question": "Một sinh viên khởi nghiệp bán phụ kiện công nghệ có ngân sách quảng cáo rất hạn hẹp, chỉ muốn trả hoa hồng cho các KOC/TikToker khi link giới thiệu thực sự phát sinh đơn hàng giao thành công. Hình thức và mô hình định giá phù hợp nhất là:",
    "options": [
      "Mua banner trang chủ báo điện tử tính phí hiển thị theo CPM",
      "Tiếp thị liên kết (Affiliate Marketing) theo mô hình CPA/CPS",
      "Thuê hệ thống biển quảng cáo tấm lớn ngoài trời truyền thống",
      "Mua danh sách 50.000 email cá nhân gửi quảng cáo kiểu Opt-out"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Affiliate Marketing trả phí theo CPA/CPS (Cost Per Sale) giúp startup vốn ít loại bỏ rủi ro đốt tiền quảng cáo mà không ra đơn."
  },
  {
    "id": "tm108",
    "question": "Khi khách hàng bấm xem chiếc laptop bản RAM 8GB giá 16 triệu, hệ thống website hiển thị khung so sánh nổi bật gợi ý nâng cấp lên bản RAM 16GB SSD 1TB giá 18,5 triệu với hiệu năng mượt hơn gấp đôi. Kỹ thuật bán hàng này là:",
    "options": [
      "Bán chéo phụ kiện đi kèm (Cross-selling)",
      "Đấu giá ngược trực tuyến (Reverse Auction)",
      "Quảng cáo hiển thị tính theo lượt xem (CPM)",
      "Bán gia tăng / Bán nâng cấp (Up-selling)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Khuyến khích khách mua phiên bản cấu hình cao hơn/đắt tiền hơn của chính sản phẩm đang định mua là Up-selling (còn gợi ý mua thêm chuột, balo, đế tản nhiệt mới là Cross-selling)."
  },
  {
    "id": "tm109",
    "question": "Hãng phần mềm Dropbox triển khai chương trình: 'Mời 1 người bạn đăng ký tài khoản mới -> cả bạn và người được mời đều được tặng thêm 500 MB dung lượng lưu trữ miễn phí', giúp lượng người dùng tăng bùng nổ theo cấp số nhân. Đây là ví dụ kinh điển của:",
    "options": [
      "Phân tích môi trường vĩ mô theo mô hình PEST",
      "Nghiên cứu thị trường bằng dữ liệu thứ cấp",
      "Quảng cáo tìm kiếm trả phí theo nhấp (PPC)",
      "Marketing lan truyền (Viral / Referral)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Khuyến khích người dùng hiện tại chủ động giới thiệu bạn bè cùng hưởng lợi ích hai chiều là chiến thuật Viral Marketing kinh điển."
  },
  {
    "id": "tm110",
    "question": "Chị Lan xem một mẫu váy trên website thời trang lúc buổi sáng nhưng chưa mua vì đang bận họp. Đến buổi tối khi chị lướt Facebook và đọc báo điện tử, mẫu váy đó lại xuất hiện kèm mã giảm giá 10%. Doanh nghiệp đã ứng dụng kỹ thuật nào?",
    "options": [
      "Tấn công chặn bắt và nghe lén gói tin mạng (Sniffing)",
      "Tối ưu hóa nội dung tìm kiếm tự nhiên (SEO On-page)",
      "Gửi thư điện tử quảng cáo Opt-out hàng loạt tự động",
      "Tiếp thị lại (Remarketing / Retargeting) dựa trên Cookie"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Remarketing bám đuổi khách hàng đã truy cập website nhưng chưa hoàn tất giao dịch bằng quảng cáo cá nhân hóa đúng sản phẩm họ đã xem."
  },
  {
    "id": "tm111",
    "question": "Bạn Minh nhìn thấy video giới thiệu một mẫu tai nghe mới trên TikTok (Attention → Interest). Trước khi quyết định mua, Minh lên YouTube xem đánh giá chi tiết và lên Shopee so sánh giá 3 shop khác nhau rồi mới đặt hàng và viết review 5 sao kèm ảnh. Hành động 'lên YouTube xem đánh giá và so sánh giá' thuộc bước nào trong mô hình AISAS?",
    "options": [
      "Bước Search (Tìm kiếm và đối chiếu thông tin)",
      "Bước Desire (Khơi gợi khao khát sở hữu hàng)",
      "Bước Attention (Thu hút sự chú ý ban đầu)",
      "Bước Share (Chia sẻ trải nghiệm sau khi mua)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trong AISAS, sau khi chú ý (A) và thích thú (I), khách hàng thời số sẽ chủ động Search (S1) tìm review, kiểm chứng uy tín và so sánh giá trước khi mua (A) và chia sẻ (S2)."
  },
  {
    "id": "tm112",
    "question": "Một công ty bán khóa học trực tuyến có tỷ lệ CTR quảng cáo rất cao (5,5%) nhưng tỷ lệ chuyển đổi mua hàng (CR) trên trang đích lại cực thấp (0,2%). Nguyên nhân khả dĩ nhất và hướng khắc phục ưu tiên là gì?",
    "options": [
      "Công ty đang đặt mức phí CPM quá thấp nên cần tăng gấp đôi ngân sách giá thầu quảng cáo ngay",
      "Quảng cáo hấp dẫn nhưng trang đích tải chậm, lệch nội dung hoặc thanh toán rườm rà cần tối ưu",
      "Thị trường trực tuyến đã bão hòa nên cần chuyển toàn bộ chiến dịch sang gửi thư giấy qua bưu điện",
      "Mẫu quảng cáo hiển thị quá nhàm chán không ai bấm vào nên cần ưu tiên thiết kế lại ảnh banner mới"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "CTR cao chứng tỏ quảng cáo kéo được nhiều người bấm vào; nhưng CR cực thấp cho thấy khách rời bỏ ngay khi vào trang đích (vấn đề nằm ở trải nghiệm trang đích, niềm tin hoặc quy trình đặt hàng)."
  },
  {
    "id": "tm113",
    "question": "Một cửa hàng mỹ phẩm trực tuyến thu thập dữ liệu bằng cách đặt biểu mẫu tặng mã giảm giá 15% cho khách hàng tự nguyện nhập email và tích chọn đồng ý nhận bản tin ưu đãi hàng tuần. Cách làm này tuân thủ nguyên tắc nào?",
    "options": [
      "Kỹ thuật giả mạo lừa đảo thông tin (Phishing)",
      "Email Marketing dạng Opt-in (được cho phép)",
      "Email Marketing dạng Opt-out (gửi hàng loạt)",
      "Phân tích dữ liệu thị trường thứ cấp có sẵn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Khách hàng tự nguyện điền email và tích xác nhận đồng ý nhận tin để đổi lấy ưu đãi là mô hình Opt-in chuẩn mực, xây dựng tệp khách hàng chất lượng cao."
  },
  {
    "id": "tm114",
    "question": "Một nhà bán lẻ trực tuyến muốn cải thiện yếu tố 'Convenience' (Tiện lợi — tương ứng Place trong 4P) để giảm tỷ lệ khách bỏ giỏ hàng. Giải pháp nào sau đây đánh trúng trọng tâm nhất?",
    "options": [
      "Rút gọn thanh toán một trang, hỗ trợ nhiều cách trả tiền, tối ưu di động và chọn giờ giao hàng",
      "Ẩn hoàn toàn phí vận chuyển trên trang thanh toán cho đến tận lúc nhân viên giao hàng gọi điện",
      "Giới hạn chỉ cho phép khách hàng đặt đơn trên máy tính bàn trong khung giờ hành chính 8h đến 17h",
      "Bổ sung thêm 5 bước xác minh mật khẩu và bảng khảo sát dài 20 câu trước khi cho phép bấm đặt hàng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Convenience trong 4C tập trung vào sự dễ dàng, nhanh chóng, thuận tiện tối đa cho khách từ lúc tìm hàng, thanh toán đa kênh cho tới nhận/đổi trả hàng."
  },
  {
    "id": "tm115",
    "question": "Khả năng đảm bảo rằng dữ liệu hoặc thông tin khi trình bày trên trang web, trong quá trình truyền và sau khi nhận được KHÔNG bị thay đổi trái phép là khía cạnh an ninh nào trong TMĐT?",
    "options": [
      "Tính sẵn sàng (Availability)",
      "Tính chống phủ định (Non-repudiation)",
      "Tính toàn vẹn (Integrity)",
      "Tính bí mật (Confidentiality)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Slide 155 (1132-TMDT-can-ban) định nghĩa rõ: Tính toàn vẹn (Integrity) đảm bảo thông tin không bị sửa đổi trái phép trong quá trình lưu trữ hoặc truyền nhận trên Internet.",
    "examNote": "CẢNH BÁO BẪY FILE DOCX CŨ: File ôn thi trên mạng từng đánh nhầm câu này thành 'Tính chống phủ định' — hoàn toàn SAI! 'Không bị thay đổi' chắc chắn là Tính toàn vẹn (Integrity)."
  },
  {
    "id": "tm116",
    "question": "Khả năng đảm bảo rằng các bên tham gia giao dịch TMĐT (người gửi hoặc người nhận) KHÔNG THỂ chối bỏ hành động gửi hoặc nhận thông điệp mà mình đã thực hiện là khía cạnh an ninh nào?",
    "options": [
      "Tính chống phủ định (Non-repudiation)",
      "Tính sẵn sàng hệ thống (Availability)",
      "Tính bí mật dữ liệu (Confidentiality)",
      "Tính toàn vẹn thông tin (Integrity)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Tính chống phủ định (Non-repudiation) ngăn chặn việc một bên đã gửi/ký giao dịch nhưng sau đó chối bỏ rằng mình không thực hiện (được bảo đảm bằng Chữ ký số + Chứng thư số CA)."
  },
  {
    "id": "tm117",
    "question": "Khả năng đảm bảo website và các dịch vụ của hệ thống TMĐT luôn hoạt động liên tục, ổn định và sẵn sàng phục vụ khách hàng khi có yêu cầu gọi là:",
    "options": [
      "Tính chống phủ định (Non-repudiation)",
      "Tính xác thực (Authentication)",
      "Tính sẵn sàng (Availability)",
      "Tính bí mật (Confidentiality)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Tính sẵn sàng (Availability) bảo đảm hệ thống TMĐT không bị gián đoạn/tê liệt (mục tiêu trực tiếp mà các cuộc tấn công DoS/DDoS nhắm vào để phá hoại)."
  },
  {
    "id": "tm118",
    "question": "Khả năng xác minh chính xác danh tính của các cá nhân, tổ chức hoặc website tham gia vào một giao dịch TMĐT được gọi là:",
    "options": [
      "Tính sẵn sàng (Availability)",
      "Quyền riêng tư (Privacy)",
      "Tính xác thực (Authentication)",
      "Tính toàn vẹn (Integrity)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Tính xác thực (Authentication) trả lời câu hỏi 'Bên kia có đúng là người/website mà họ tự xưng không?', chống lại giả mạo (Spoofing / Phishing)."
  },
  {
    "id": "tm119",
    "question": "Chỉ ra rủi ro KHÔNG cùng loại với ba rủi ro còn lại trong Thương mại điện tử:",
    "options": [
      "Các đoạn mã nguy hiểm (virus, sâu máy tính, trojan...)",
      "Rủi ro về đường truyền và lỗi phần mềm",
      "Rủi ro khước từ dịch vụ (DoS / DDoS)",
      "Tin tặc và các chương trình phá hoại"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Câu 3 Đề thi thật HTTMDT 26/11/2021: Mã độc, Tin tặc và Tấn công DoS đều là các hành vi tấn công phá hoại có chủ đích từ bên ngoài; riêng 'Rủi ro về đường truyền và lỗi phần mềm' là sự cố kỹ thuật khách quan của hệ thống.",
    "examNote": "Câu 3 Đề thi NEU 26/11/2021. Một số bản DOCX sao chép trên mạng đánh nhầm sang DoS — đáp án chuẩn xác là 'Rủi ro về đường truyền và lỗi phần mềm'!"
  },
  {
    "id": "tm120",
    "question": "Giao thức thanh toán điện tử an toàn SET (Secure Electronic Transaction) được khởi xướng và phát triển bởi hai tổ chức thẻ quốc tế lớn nào (cùng sự tham gia của IBM, Microsoft, Netscape)?",
    "options": [
      "PayPal và Alipay",
      "Google và Amazon",
      "Visa và MasterCard",
      "Cisco và Oracle"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "SET do Visa và MasterCard đồng phát triển nhằm chuẩn hóa giao dịch thẻ tín dụng cực kỳ an toàn với chứng thư số cho cả 3 bên và cơ chế chữ ký kép (Dual Signature)."
  },
  {
    "id": "tm121",
    "question": "Giao thức bảo mật đường truyền SSL (Secure Sockets Layer — tiền thân của TLS, hiển thị giao thức https://) ban đầu do công ty nào phát triển?",
    "options": [
      "IBM",
      "Visa và MasterCard",
      "WIPO",
      "Netscape"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "SSL do Netscape phát triển từ giữa thập niên 1990 và trở thành chuẩn bảo mật kênh truyền phổ biến nhất trên web (ngày nay nâng cấp thành TLS)."
  },
  {
    "id": "tm122",
    "question": "Hệ thống mã hóa trong đó cả người gửi và người nhận sử dụng CHUNG MỘT KHÓA BÍ MẬT duy nhất để mã hóa và giải mã dữ liệu (như DES, 3DES, AES) gọi là:",
    "options": [
      "Mã hóa bất đối xứng (Asymmetric Encryption)",
      "Mã hóa đối xứng (Symmetric Encryption)",
      "Chứng thư số xác thực (Digital Certificate)",
      "Hàm băm một chiều (One-way Hash Function)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Mã hóa đối xứng dùng chung 1 khóa bí mật cho cả 2 chiều mã hóa & giải mã — ưu điểm tốc độ rất nhanh nhưng khó phân phối khóa an toàn qua mạng công cộng."
  },
  {
    "id": "tm123",
    "question": "Thuật toán RSA nổi tiếng là đại diện tiêu biểu cho phương pháp mã hóa nào trong Thương mại điện tử?",
    "options": [
      "Giao thức phân giải tên miền Internet (DNS)",
      "Mã hóa đối xứng khóa bí mật (Symmetric Key)",
      "Mã hóa bất đối xứng khóa công khai (PKI)",
      "Thuật toán nén dữ liệu không mất mát (ZIP)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "RSA (Rivest–Shamir–Adleman) là thuật toán mã hóa khóa công khai (bất đối xứng) phổ biến nhất, sử dụng cặp khóa Public Key – Private Key và là nền tảng của chữ ký số, SSL/TLS và SET."
  },
  {
    "id": "tm124",
    "question": "Hình thức tấn công trong đó kẻ gian gửi hàng loạt yêu cầu giả mạo làm quá tải băng thông hoặc tài nguyên máy chủ, khiến người dùng hợp lệ không thể truy cập website TMĐT gọi là:",
    "options": [
      "Tấn công từ chối dịch vụ (DoS / DDoS)",
      "Lừa đảo đánh cắp danh tính (Phishing)",
      "Tấn công chèn mã SQL (SQL Injection)",
      "Tấn công nghe lén gói tin (Sniffing)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "DoS (từ 1 nguồn) và DDoS (từ mạng Botnet nhiều máy tính ma) làm cạn kiệt tài nguyên máy chủ/băng thông, trực tiếp đánh sập Tính sẵn sàng (Availability) của website."
  },
  {
    "id": "tm125",
    "question": "Chương trình độc hại ngụy trang dưới vỏ bọc một phần mềm hữu ích hoặc trò chơi miễn phí để lừa người dùng cài đặt, sau đó mở cửa hậu (Backdoor) cho tin tặc kiểm soát máy tính gọi là:",
    "options": [
      "Ngựa thành Troy (Trojan Horse)",
      "Tường lửa (Firewall)",
      "Phần mềm quảng cáo hợp pháp",
      "Sâu máy tính (Worm)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trojan Horse không tự nhân bản như virus/worm mà đánh lừa người dùng tự cài đặt thông qua vỏ bọc phần mềm hợp pháp/hấp dẫn để đánh cắp dữ liệu hoặc mở cửa hậu."
  },
  {
    "id": "tm126",
    "question": "Hệ thống phần cứng hoặc phần mềm đặt ở ranh giới giữa mạng nội bộ doanh nghiệp và mạng Internet bên ngoài nhằm kiểm soát, lọc các gói tin ra vào theo chính sách bảo mật gọi là:",
    "options": [
      "Tường lửa (Firewall)",
      "Hàm băm mật mã (Hash)",
      "Công cụ tìm kiếm (Search Engine)",
      "Trung tâm thanh toán (Clearinghouse)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Firewall (Tường lửa) đóng vai trò người gác cổng lọc lưu lượng mạng ra vào dựa trên địa chỉ IP, cổng (Port), giao thức hoặc nội dung ứng dụng."
  },
  {
    "id": "tm127",
    "question": "Sự khác biệt CƠ BẢN NHẤT giữa Virus máy tính và Sâu máy tính (Worm) là gì?",
    "options": [
      "Sâu máy tính không gây hại cho hệ thống mạng, còn Virus máy tính mới có khả năng phá hoại dữ liệu",
      "Virus chỉ lây lan qua kết nối mạng Wi-Fi công cộng, còn Sâu chỉ lây truyền qua ổ đĩa CD ngoại tuyến",
      "Virus chỉ tấn công các máy chủ thanh toán ngân hàng, còn Sâu chỉ tấn công thiết bị di động cá nhân",
      "Virus cần bám vào tệp tin vật chủ mới phát tán được; còn Sâu là chương trình độc lập tự nhân bản qua mạng"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Slide & tài liệu HTTMDT nêu rõ: Virus cần tệp vật chủ (host file/program) và thao tác kích hoạt; Worm (Sâu) tự hoạt động độc lập, khai thác lỗ hổng mạng để tự lan truyền hàng loạt cực nhanh.",
    "examNote": "Đã chuẩn hóa lại từ câu mơ hồ trong file DOCX cũ để bám sát 100% kiến thức kỹ thuật chuẩn."
  },
  {
    "id": "tm128",
    "question": "Điểm khác biệt bảo mật LỚN NHẤT giữa giao thức SET và giao thức SSL/TLS khi khách hàng thanh toán bằng thẻ tín dụng trên website TMĐT là gì?",
    "options": [
      "SSL có độ bảo mật cao hơn SET nhưng đòi hỏi chi phí triển khai rất lớn nên ít doanh nghiệp áp dụng",
      "Trong giao thức SSL, đường truyền không được mã hóa dữ liệu nên tin tặc dễ dàng đọc trộm số thẻ",
      "Trong SET, người bán không thấy số thẻ và các bên đều có chứng thư số; còn trong SSL người bán nhận số thẻ",
      "Trong giao thức SET, cả người mua lẫn người bán đều không cần cài đặt chứng thư số hay ví điện tử"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Đây là câu phân biệt trọng tâm Chương 4: SSL mã hóa đường truyền Client ↔ Server nhưng máy chủ người bán vẫn giải mã thấy số thẻ (dễ lộ nếu web bán bị hack); SET dùng Chữ ký kép (Dual Signature) ẩn số thẻ khỏi người bán và ẩn chi tiết món hàng khỏi ngân hàng."
  },
  {
    "id": "tm129",
    "question": "Dù giao thức SET có mức độ bảo mật cao hơn SSL/TLS, tại sao trên thực tế SSL/TLS vẫn chiếm ưu thế áp đảo trong TMĐT toàn cầu?",
    "options": [
      "Vì các trình duyệt web phổ biến hiện nay đã chặn hoàn toàn cơ chế mã hóa khóa công khai bất đối xứng",
      "Vì tiêu chuẩn kỹ thuật của giao thức SET không tương thích với mạng lưới thẻ quốc tế Visa, MasterCard",
      "Vì bản thân giao thức SSL/TLS tự động ngăn chặn tuyệt đối 100% rủi ro gian lận từ phía doanh nghiệp bán",
      "SSL/TLS tích hợp sẵn, triển khai gọn rẻ; còn SET phức tạp, buộc khách cài ví và chứng thư số riêng"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Rào cản lớn nhất khiến SET không phổ biến bằng SSL/TLS là tính phức tạp và trải nghiệm bất tiện cho người dùng cuối (phải đăng ký chứng thư số và cài đặt phần mềm riêng trên máy)."
  },
  {
    "id": "tm130",
    "question": "Trong thực tiễn TMĐT (như SSL/TLS hoặc Phong bì số), tại sao người ta thường KẾT HỢP cả mã hóa đối xứng và mã hóa bất đối xứng thay vì chỉ dùng duy nhất mã hóa bất đối xứng?",
    "options": [
      "Vì thuật toán mã hóa đối xứng có thể tự tạo ra Chữ ký số xác thực mà không cần dùng cặp khóa công khai",
      "Vì Luật Giao dịch điện tử bắt buộc mọi gói tin thương mại đều phải qua tối thiểu bốn lớp mã hóa khác nhau",
      "Dùng mã hóa bất đối xứng trao đổi khóa phiên an toàn, rồi dùng mã hóa đối xứng mã hóa dữ liệu nhanh",
      "Vì các thuật toán mã hóa bất đối xứng chỉ xử lý được văn bản thường, không mã hóa được số thẻ tín dụng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Mã hóa lai (Hybrid Encryption) kết hợp ưu điểm của cả hai: tính bảo mật trao đổi khóa của bất đối xứng (RSA) + tốc độ xử lý nhanh gấp hàng trăm lần của đối xứng (AES)."
  },
  {
    "id": "tm131",
    "question": "Nhận định nào sau đây nêu ĐÚNG giới hạn của Tường lửa (Firewall) trong hệ thống bảo mật TMĐT?",
    "options": [
      "Tường lửa có thể thay thế hoàn toàn chức năng xác thực của tổ chức chứng thực CA và chữ ký số",
      "Tường lửa chỉ phát huy tác dụng bảo vệ khi doanh nghiệp ngắt hoàn toàn kết nối Internet ra ngoài",
      "Tường lửa không ngăn được đe dọa từ nội bộ và mã độc ẩn trong luồng lưu lượng được phép đi qua",
      "Tường lửa đảm bảo tuyệt đối 100% máy chủ web không bao giờ bị virus hay tin tặc tấn công xâm nhập"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "An ninh TMĐT phải là phòng thủ theo chiều sâu (Defense-in-Depth): Firewall lọc truy cập vòng ngoài nhưng vẫn cần phần mềm diệt virus, phân quyền nội bộ, cập nhật vá lỗi và mã hóa."
  },
  {
    "id": "tm132",
    "question": "Sự khác biệt giữa 'Tính bí mật' (Confidentiality) và 'Quyền riêng tư' (Privacy) trong TMĐT là gì?",
    "options": [
      "Tính bí mật chỉ áp dụng cho dữ liệu khách hàng cá nhân, còn Quyền riêng tư chỉ áp dụng cho máy chủ",
      "Hai khái niệm này hoàn toàn tương đương nhau về cả phạm vi điều chỉnh pháp lý lẫn biện pháp kỹ thuật",
      "Tính bí mật ngăn người lạ đọc trộm dữ liệu; Quyền riêng tư là quyền kiểm soát việc thu thập, dùng dữ liệu",
      "Mọi vấn đề về Quyền riêng tư khách hàng đều được giải quyết triệt để chỉ bằng việc cài chứng chỉ SSL"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Một website có thể dùng HTTPS rất bí mật trên đường truyền (đạt Confidentiality) nhưng sau đó lại tự ý bán danh sách số điện thoại/email khách hàng cho bên thứ ba -> vi phạm Quyền riêng tư (Privacy)!"
  },
  {
    "id": "tm133",
    "question": "Mâu thuẫn (căng thẳng) kinh điển giữa 'An ninh hệ thống' và 'Sự thuận tiện khi sử dụng' (Ease of Use) trong TMĐT thể hiện ở điểm nào?",
    "options": [
      "Thiết lập mật khẩu chỉ gồm một ký tự duy nhất giúp hệ thống vừa an toàn tuyệt đối vừa thuận tiện nhất",
      "Yêu cầu kỹ thuật về bảo mật hệ thống không hề có mối liên hệ hay ảnh hưởng nào tới trải nghiệm mua hàng",
      "Càng thêm nhiều lớp xác thực và mật khẩu phức tạp thì càng an toàn nhưng mua hàng rườm rà, dễ bỏ giỏ",
      "Website thiết lập càng nhiều rào cản bảo mật thì tốc độ tải trang và tỷ lệ chốt đơn càng tăng đột biến"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Doanh nghiệp TMĐT luôn phải tìm điểm cân bằng tối ưu giữa bảo mật chặt chẽ (tránh gian lận) và trải nghiệm mượt mà (tránh làm khách nản lòng thoát trang)."
  },
  {
    "id": "tm134",
    "question": "Phân biệt giữa tấn công 'Nghe lén' (Sniffing) và tấn công 'Giả mạo lừa đảo' (Phishing):",
    "options": [
      "Sniffing làm tê liệt băng thông máy chủ web bán hàng; còn Phishing là thiết bị tường lửa lọc gói tin",
      "Sniffing chặn bắt đọc trộm gói tin trên mạng; Phishing giả danh đơn vị uy tín để lừa lấy mật khẩu/OTP",
      "Cả hai kỹ thuật tấn công này đều chỉ nhằm mục đích duy nhất là phá hủy Tính sẵn sàng của máy chủ web",
      "Phishing chỉ phát sinh khi thiết bị mất kết nối Wi-Fi; còn Sniffing là hành vi gửi email quảng cáo Opt-in"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Sniffing là tấn công kỹ thuật thụ động trên đường truyền (phòng chống bằng mã hóa SSL/TLS, VPN); Phishing là tấn công kỹ nghệ xã hội (Social Engineering) đánh vào tâm lý con người."
  },
  {
    "id": "tm135",
    "question": "Mạng riêng ảo VPN (Virtual Private Network) mang lại lợi ích cốt lõi nào cho doanh nghiệp triển khai TMĐT và làm việc từ xa?",
    "options": [
      "Thay thế trực tiếp toàn bộ vai trò lưu trữ và truy vấn của hệ quản trị cơ sở dữ liệu quan hệ MySQL",
      "Tạo đường hầm mã hóa an toàn qua Internet công cộng với chi phí thấp hơn thuê kênh truyền riêng",
      "Tự động nhân gấp mười lần dung lượng băng thông vật lý tối đa của đường truyền cáp quang doanh nghiệp",
      "Cung cấp miễn phí vĩnh viễn toàn bộ tên miền quốc tế cùng chi phí thuê máy chủ lưu trữ Web Hosting"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "VPN tận dụng Internet công cộng sẵn có kết hợp giao thức đường hầm mã hóa (Tunneling) để kết nối bảo mật giữa các chi nhánh, đối tác Extranet hoặc nhân viên từ xa với chi phí tiết kiệm."
  },
  {
    "id": "tm136",
    "question": "Mục đích chính của vùng mạng trung lập DMZ (Demilitarized Zone) trong kiến trúc bảo mật hệ thống TMĐT doanh nghiệp là gì?",
    "options": [
      "Dùng làm kho lưu trữ bản sao dự phòng dữ liệu đơn hàng bằng văn bản giấy đặt ở ngoài trụ sở công ty",
      "Đặt máy chủ công khai vào vùng đệm tách biệt khỏi mạng lõi để hạn chế hacker xâm nhập trực tiếp vào CSDL",
      "Vô hiệu hóa hoàn toàn tường lửa công ty để mọi người dùng Internet truy cập thẳng vào máy chủ dữ liệu",
      "Tạo phân vùng máy chủ riêng biệt chỉ dùng để khởi chạy các chiến dịch quảng cáo tìm kiếm Google Ads"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "DMZ nằm giữa tường lửa ngoài và tường lửa trong: khách bên ngoài chỉ tiếp xúc được Web Server ở vùng DMZ, còn dữ liệu nhạy cảm nằm sâu trong mạng nội bộ được bảo vệ thêm một lớp tường lửa nữa."
  },
  {
    "id": "tm137",
    "question": "Tại sao 'Chứng thư số' (Digital Certificate) do cơ quan CA cấp lại là mảnh ghép bắt buộc giúp hệ thống mã hóa khóa công khai (PKI) chống lại tấn công giả mạo khóa (Man-in-the-Middle)?",
    "options": [
      "Chứng thư số giúp tăng tốc độ xử lý của thuật toán khóa công khai RSA lên nhanh hơn nhiều so với AES",
      "CA xác minh danh tính và ký gắn Khóa công khai với đúng chủ sở hữu, ngăn kẻ gian mạo danh gửi khóa giả",
      "Chứng thư số lưu trữ công khai luôn cả Khóa bí mật của người dùng để hỗ trợ khôi phục khi quên mật khẩu",
      "Chứng thư số tự động chặn đứng toàn bộ các đợt tấn công từ chối dịch vụ phân tán DDoS vào máy chủ web"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Nếu không có CA chứng thực, tin tặc có thể tự tạo cặp khóa rồi rao lên mạng rằng 'đây là khóa công khai của Ngân hàng X'. Chứng thư số do CA ký sẽ loại bỏ lỗ hổng giả mạo danh tính khóa này."
  },
  {
    "id": "tm138",
    "question": "Tấn công 'Người đứng giữa' (Man-in-the-Middle — MITM) đặc biệt nguy hiểm vì nó có thể đồng thời xâm phạm hai yêu cầu an ninh nào?",
    "options": [
      "Chỉ tác động đến giao diện đồ họa, màu sắc và bố cục hiển thị trên trang chủ của website",
      "Chỉ xâm phạm Tính sẵn sàng bằng cách làm đầy dung lượng ổ cứng lưu trữ của máy chủ bán hàng",
      "Không xâm phạm bất kỳ yêu cầu an ninh nào vì các gói tin giao dịch vẫn đi tới được máy đích",
      "Tính bí mật (nghe lén dữ liệu) và Tính toàn vẹn (chặn sửa đổi nội dung trên đường truyền)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Kẻ tấn công MITM xen vào giữa hai bên giao tiếp nên vừa đọc trộm được dữ liệu (mất bí mật), vừa có thể âm thầm sửa số tài khoản nhận tiền/giá trị đơn hàng (mất toàn vẹn)."
  },
  {
    "id": "tm139",
    "question": "Tấn công SQL Injection (Chèn mã SQL) xảy ra chủ yếu do lỗ hổng ở khâu nào của website TMĐT?",
    "options": [
      "Khách hàng mua sắm trực tuyến quên bấm nút đăng xuất tài khoản sau khi hoàn tất phiên giao dịch",
      "Website không lọc dữ liệu nhập vào biểu mẫu hoặc URL trước khi ghép thẳng vào câu truy vấn CSDL",
      "Doanh nghiệp vận hành website bán hàng nhưng chưa đăng ký sử dụng tên miền cấp quốc gia đuôi .vn",
      "Đường truyền cáp quang biển quốc tế gặp sự cố đứt gãy làm tăng độ trễ khi tải trang sản phẩm"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "SQL Injection lợi dụng lỗi lập trình không lọc đầu vào (Input Validation / Prepared Statements) để chèn lệnh SQL độc hại vào ô tìm kiếm/đăng nhập nhằm đánh cắp hoặc xóa sạch CSDL khách hàng."
  },
  {
    "id": "tm140",
    "question": "Giám đốc Marketing thúc ép đội ngũ kỹ thuật: 'Tôi không cần biết các anh đã kịp kiểm thử bảo mật xong chưa, website bắt buộc phải mở bán trước mùa Giáng sinh để không mất doanh thu!'. Tình huống này phản ánh trực tiếp vấn đề nào trong quản trị an ninh TMĐT?",
    "options": [
      "Sự xung đột kỹ thuật giữa tính sẵn sàng của máy chủ và tốc độ đường truyền mạng Wi-Fi khách hàng",
      "Ưu điểm vượt trội về tốc độ triển khai của phương pháp tự xây dựng hệ thống website (Insourcing)",
      "Áp lực thị trường và mục tiêu kinh doanh ngắn hạn lấn át an toàn bảo mật, gây ra lỗ hổng hệ thống",
      "Sự cố hỏng hóc phần cứng máy chủ vật lý phát sinh đột ngột tại trung tâm dữ liệu của doanh nghiệp"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Theo giáo trình Efraim Turban (Chương An ninh TMĐT), áp lực tung sản phẩm nhanh ra thị trường (Time-to-market / Mục tiêu kinh doanh lấn át an ninh) là nguyên nhân quản trị hàng đầu dẫn tới website bị hack ngay sau khi ra mắt.",
    "examNote": "Đã chuẩn hóa đáp án chính xác theo giáo trình Turban (tránh nhầm sang 'an ninh vs thuận tiện sử dụng' trong một số bản DOCX cũ)."
  },
  {
    "id": "tm141",
    "question": "Đúng 0h00 ngày siêu khuyến mại 11/11, hàng chục nghìn máy tính bị nhiễm mã độc trên khắp thế giới đồng loạt gửi yêu cầu truy cập liên tục vào website của một sàn TMĐT làm trang web sập hoàn toàn suốt 3 giờ. Đây là loại tấn công nào và xâm phạm yêu cầu an ninh nào?",
    "options": [
      "Tấn công nghe lén gói tin (Sniffing) — xâm phạm trực tiếp Tính bí mật dữ liệu",
      "Tấn công lừa đảo giả mạo (Phishing) — xâm phạm trực tiếp Tính chống phủ định",
      "Tấn công từ chối dịch vụ phân tán (DDoS) — xâm phạm trực tiếp Tính sẵn sàng",
      "Tấn công chèn mã truy vấn (SQL Injection) — xâm phạm trực tiếp Tính xác thực"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Huy động mạng lưới máy tính ma (Botnet) tấn công đồng loạt làm sập web là DDoS, đánh trực tiếp vào yêu cầu Tính sẵn sàng (Availability) của hệ thống TMĐT."
  },
  {
    "id": "tm142",
    "question": "Chị Mai nhận được email có logo giống hệt ngân hàng mình đang dùng, báo 'Tài khoản sắp bị khóa, hãy bấm vào link http://nganhang-xacminh-24h.xyz để đăng nhập và nhập mã OTP ngay'. Đây là hình thức tấn công gì?",
    "options": [
      "Tấn công từ chối dịch vụ (DoS)",
      "Quảng cáo tiếp thị lại (Remarketing)",
      "Tấn công giả mạo lừa đảo (Phishing)",
      "Ngựa thành Troy (Trojan Horse) lây qua USB"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Giả mạo email/thương hiệu uy tín với tên miền lạ để tạo tâm lý hoảng sợ, lừa nạn nhân tự nhập mật khẩu và mã OTP là kịch bản kinh điển của Phishing."
  },
  {
    "id": "tm143",
    "question": "Một cửa hàng trực tuyến chỉ sử dụng kết nối SSL/TLS (https://) khi thanh toán và lưu lại thông tin thẻ tín dụng của khách trong cơ sở dữ liệu web để tiện mua lại. Sau đó tin tặc tấn công được vào CSDL cửa hàng và đánh cắp 10.000 số thẻ. Vì sao SSL không ngăn được vụ rò rỉ này?",
    "options": [
      "Vì tiêu chuẩn SSL chỉ hỗ trợ bảo vệ thẻ ghi nợ nội địa, không mã hóa giao dịch thẻ tín dụng quốc tế",
      "Vì giao thức SSL chỉ xác thực tên miền website chứ không thực hiện mã hóa số thẻ trên đường truyền",
      "Vì các trình duyệt web mặc định tự động đồng bộ và công khai số thẻ tín dụng lên mạng xã hội liên kết",
      "Vì SSL chỉ mã hóa trên đường truyền; khi vào máy chủ, dữ liệu thẻ được giải mã và lưu kém bảo mật"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Hiểu đúng phạm vi bảo vệ của SSL/TLS: SSL bảo vệ dữ liệu đang di chuyển (in transit), KHÔNG tự động bảo vệ dữ liệu nằm yên trong CSDL máy chủ người bán (at rest) — đó là lý do SET (hoặc chuẩn PCI-DSS / Tokenization) ra đời để người bán không nắm giữ số thẻ gốc."
  },
  {
    "id": "tm144",
    "question": "Một khách hàng truy cập vào quán cà phê dùng Wi-Fi công cộng không mật khẩu để đăng nhập vào website bán hàng chỉ dùng giao thức http:// (không có chữ 's'). Nguy cơ bảo mật cao nhất khách hàng này đối mặt là gì?",
    "options": [
      "Bị tấn công từ chối dịch vụ DDoS làm hư hỏng trực tiếp linh kiện phần cứng màn hình điện thoại",
      "Bị kẻ gian cùng mạng Wi-Fi nghe lén gói tin (Sniffing), đọc trực tiếp mật khẩu và dữ liệu bản rõ",
      "Trình duyệt web trên điện thoại tự động chuyển đổi sang kích hoạt giao thức thanh toán SET của Visa",
      "Tên miền của website bán hàng tự động bị đổi hướng vĩnh viễn sang một địa chỉ IP quốc tế khác"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Giao thức HTTP truyền dữ liệu ở dạng văn bản rõ (Plaintext), không mã hóa — nên trên mạng Wi-Fi công cộng rất dễ bị công cụ Sniffer chặn đọc toàn bộ thông tin nhạy cảm."
  },
  {
    "id": "tm145",
    "question": "Kẻ tấn công gõ chuỗi ký tự `' OR '1'='1` vào ô tên đăng nhập trên một website bán hàng kém bảo mật và bất ngờ đăng nhập thành công vào tài khoản Quản trị viên (Admin) mà không cần biết mật khẩu. Website này đã mắc lỗi gì?",
    "options": [
      "Tấn công từ chối dịch vụ (DoS)",
      "Lỗi xung đột địa chỉ DNS",
      "Nhiễm sâu máy tính (Worm)",
      "Lỗ hổng chèn mã SQL (SQL Injection)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Chuỗi `' OR '1'='1` biến điều kiện kiểm tra mật khẩu trong câu truy vấn SQL thành luôn ĐÚNG (TRUE) — ví dụ kinh điển nhất của lỗ hổng SQL Injection."
  },
  {
    "id": "tm146",
    "question": "Một nhân viên văn phòng tải phần mềm 'bẻ khóa' miễn phí từ trang web không rõ nguồn gốc về cài lên máy tính công ty. Phần mềm vẫn mở ra giao diện bình thường nhưng âm thầm ghi lại toàn bộ phím gõ (Keylogger) và gửi mật khẩu ngân hàng công ty về cho hacker. Loại mã độc này là:",
    "options": [
      "Hàm băm mật mã một chiều (SHA-256 / MD5)",
      "Ngựa thành Troy (Trojan) kèm Keylogger",
      "Tấn công từ chối dịch vụ phân tán (DDoS)",
      "Tường lửa lọc gói tin mạng (Firewall)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Núp bóng phần mềm bẻ khóa miễn phí để lừa người dùng cài đặt rồi âm thầm đánh cắp dữ liệu gõ phím là hành vi đặc trưng của Trojan Horse + Spyware."
  },
  {
    "id": "tm147",
    "question": "Một doanh nghiệp TMĐT có 3 chi nhánh ở Hà Nội, Đà Nẵng, TP.HCM muốn nhân viên làm việc từ xa có thể truy cập an toàn vào hệ thống ERP/kho hàng nội bộ qua đường Internet sẵn có mà không tốn hàng trăm triệu thuê kênh riêng. Giải pháp hạ tầng bảo mật tối ưu là:",
    "options": [
      "Mở công khai toàn bộ máy chủ ERP ra Internet không đặt tường lửa",
      "Yêu cầu mọi nhân viên di chuyển về trụ sở Hà Nội làm việc",
      "Gửi toàn bộ cơ sở dữ liệu qua email cá nhân mỗi cuối ngày",
      "Triển khai Mạng riêng ảo (VPN) kết hợp xác thực đa yếu tố (2FA)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "VPN thiết lập kênh truyền mã hóa an toàn trên nền Internet công cộng với chi phí hợp lý, kết hợp 2FA chống lộ mật khẩu."
  },
  {
    "id": "tm148",
    "question": "Một hệ thống TMĐT gặp sự cố: khách hàng đã thanh toán thành công, nhưng một nhân viên kho bất mãn lợi dụng quyền tài khoản nội bộ vào sửa địa chỉ giao hàng của 50 đơn hàng giá trị cao về địa chỉ của mình. Biện pháp nào sau đây KHÔNG ngăn được trực tiếp sự cố này?",
    "options": [
      "Ghi nhật ký kiểm toán (Audit Log) bắt buộc mọi thay đổi đơn hàng phải lưu vết tài khoản sửa",
      "Áp dụng phân quyền tối thiểu (Least Privilege) và phân tách nhiệm vụ nội bộ",
      "Áp dụng cơ chế xác nhận OTP/email gửi thẳng cho khách hàng mỗi khi có yêu cầu đổi địa chỉ giao hàng",
      "Chỉ nâng cấp tường lửa vòng ngoài (External Firewall) chặn lưu lượng từ Internet"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Tường lửa vòng ngoài chỉ lọc truy cập từ bên ngoài Internet vào; nó KHÔNG ngăn được mối đe dọa nội gián (Insider Threat) đến từ nhân viên hợp pháp bên trong mạng công ty!"
  },
  {
    "id": "tm149",
    "question": "Khi thiết kế trang thanh toán, đội IT yêu cầu khách hàng mỗi lần mua một món đồ 50.000 VNĐ đều phải nhập mật khẩu 16 ký tự, giải 2 lần mã xác nhận, nhập OTP email và trả lời 3 câu hỏi bảo mật; kết quả là 70% khách hàng bỏ giữa chừng. Đây là bài học thực tế về:",
    "options": [
      "Lỗ hổng bảo mật chèn mã truy vấn cơ sở dữ liệu (SQL Injection)",
      "Thiếu cơ chế mã hóa khóa công khai RSA trên đường truyền mạng",
      "Mất cân bằng giữa An ninh và Sự thuận tiện sử dụng (Ease of Use)",
      "Vi phạm nguyên tắc không phân biệt đối xử trong Luật GDDT 51/2005"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Bảo mật quá mức cần thiết so với mức độ rủi ro giao dịch nhỏ sẽ phá hủy trải nghiệm khách hàng (Ease of Use), làm tụt giảm nghiêm trọng doanh thu."
  },
  {
    "id": "tm150",
    "question": "Một tập đoàn thương mại thiết kế hạ tầng máy chủ TMĐT theo mô hình phòng thủ nhiều lớp. Máy chủ Web (tiếp nhận truy cập của khách hàng Internet) và Máy chủ Cơ sở dữ liệu (lưu thông tin mật khẩu, đơn hàng) nên được bố trí như thế nào là chuẩn nhất?",
    "options": [
      "Đặt Máy chủ CSDL trực tiếp trên máy tính văn phòng cá nhân của từng nhân viên bộ phận bán hàng",
      "Đặt Máy chủ CSDL ở vùng công khai ngoài tường lửa còn Máy chủ Web tách biệt không cho ai truy cập",
      "Đặt cả Máy chủ Web và Máy chủ CSDL chung một máy tính nối thẳng ra Internet mà không cần tường lửa",
      "Đặt Máy chủ Web trong vùng đệm DMZ sau tường lửa ngoài và Máy chủ CSDL sâu trong mạng nội bộ"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Kiến trúc DMZ tách biệt rõ ràng Web Server tiếp xúc công khai với Database Server lõi bên trong, ngăn chặn hacker chạm trực tiếp vào CSDL từ Internet."
  },
  {
    "id": "tm151",
    "question": "Một tổ chức giáo dục phát hiện một máy tính trong phòng thực hành bị nhiễm mã độc; chỉ trong vòng 10 phút, mà KHÔNG cần ai mở file hay cắm USB, toàn bộ 80 máy tính còn lại trong cùng mạng LAN đều bị lây nhiễm và chậm treo. Mã độc này thuộc loại nào?",
    "options": [
      "Chứng thư số hết hạn",
      "Sâu máy tính (Worm)",
      "Cookie quảng cáo trình duyệt",
      "Virus cổ điển chỉ bám file văn bản Word"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Khả năng tự động khai thác lỗ hổng mạng để nhân bản và lan truyền hàng loạt sang hàng chục máy tính khác mà không cần sự tương tác của người dùng là dấu hiệu điển hình của Sâu máy tính (Worm)."
  },
  {
    "id": "tm152",
    "question": "Để đảm bảo website bán hàng vừa chống được nghe lén trên đường truyền (Bí mật), vừa chứng minh với trình duyệt khách hàng rằng website đúng là chính chủ (Xác thực máy chủ), doanh nghiệp tối thiểu phải triển khai giải pháp nào?",
    "options": [
      "Thiết kế logo hình ổ khóa bảo mật bằng phần mềm đồ họa rồi gắn ở góc chân trang website",
      "Đăng ký Chứng thư số SSL/TLS do cơ quan CA uy tín cấp và bật HTTPS cho toàn bộ website",
      "Tắt hoàn toàn tính năng giỏ hàng trực tuyến và chuyển sang chỉ nhận đặt đơn qua điện thoại",
      "Chuyển đổi toàn bộ website bán hàng sang tệp HTML tĩnh rồi phân phát cho khách qua ổ USB"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Chứng chỉ SSL/TLS từ CA đáng tin cậy (hiển thị ổ khóa HTTPS hợp lệ trên trình duyệt) cung cấp đồng thời mã hóa kênh truyền (Bí mật) và xác thực danh tính tên miền máy chủ."
  },
  {
    "id": "tm153",
    "question": "Hệ thống địa chỉ dựa theo tên cho phép xác định các website hoặc máy chủ web kết nối vào Internet được gọi là gì?",
    "options": [
      "Tên miền (Domain Name)",
      "Địa chỉ MAC vật lý",
      "Chứng thư số (Digital Certificate)",
      "Cổng thanh toán (Payment Gateway)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Câu 9 Đề thi thật HTTMDT 26/11/2021: Hệ thống địa chỉ dựa theo tên dễ nhớ giúp xác định website/máy chủ web trên Internet là Domain Name (được hệ thống DNS dịch sang địa chỉ IP số).",
    "examNote": "Câu 9 Đề thi thật NEU 26/11/2021 (đã phục hồi nguyên văn câu dẫn bị lỗi OCR trong file DOCX cũ)."
  },
  {
    "id": "tm154",
    "question": "Gói phần mềm tích hợp sẵn cửa hàng trực tuyến, giỏ mua hàng, mẫu đặt hàng và cơ sở dữ liệu mô tả sản phẩm, giá cả và đơn hàng được gọi là gì?",
    "options": [
      "Hệ quản trị mạng cục bộ nội bộ doanh nghiệp (LAN)",
      "Trọn gói phần mềm về TMĐT (E-Commerce Software Suite)",
      "Phần mềm tường lửa lọc gói tin mạng (Firewall)",
      "Một danh mục sản phẩm điện tử tĩnh (E-Catalog)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Gói phần mềm TMĐT trọn gói (Merchant Server / E-Commerce Suite) cung cấp đầy đủ các chức năng cốt lõi từ trưng bày hàng, giỏ hàng, tính tiền đến quản trị cơ sở dữ liệu đơn hàng."
  },
  {
    "id": "tm155",
    "question": "Trong thiết kế cấu trúc một website thương mại điện tử, trang web có chức năng chính hỗ trợ khách hàng thực hiện các thao tác đặt mua và thanh toán (giỏ hàng, điền địa chỉ, xác nhận đơn) gọi là:",
    "options": [
      "Trang nội dung (Content Page)",
      "Trang trợ giúp (Help Page)",
      "Trang giới thiệu tĩnh (Splash Page)",
      "Trang giao dịch (Transaction Page)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Cấu trúc website TMĐT gồm 4 nhóm trang chính: Trang chủ (Home), Trang nội dung (thông tin SP/dịch vụ), Trang giao dịch (giúp khách hàng mua hàng/thanh toán) và Trang trợ giúp (hướng dẫn/điều hướng)."
  },
  {
    "id": "tm156",
    "question": "Các trang web cung cấp thông tin chi tiết về sản phẩm, dịch vụ, thông tin trong quá trình mua sắm và dịch vụ sau bán được gọi là:",
    "options": [
      "Trang chủ (Home Page)",
      "Trang giao dịch (Transaction Page)",
      "Trang trợ giúp (Help Page)",
      "Trang nội dung (Content Page)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trang nội dung (Content Page) chứa thông tin mô tả sản phẩm, thông số kỹ thuật, chính sách bảo hành và dịch vụ hậu mãi."
  },
  {
    "id": "tm157",
    "question": "Việc doanh nghiệp tự mua sắm phần cứng máy chủ, phần mềm, đường truyền băng thông rộng và tuyển dụng nhân sự IT để tự vận hành lưu trữ website của mình gọi là:",
    "options": [
      "Tự lưu trữ (Self-hosting)",
      "Dịch vụ lưu trữ thuần túy (Pure Web Hosting)",
      "Thuê lưu trữ chia sẻ (Shared Hosting)",
      "Thuê nền tảng SaaS (Leasing)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Self-hosting (tự xây dựng hạ tầng máy chủ lưu trữ nội bộ) cho quyền kiểm soát cao nhất nhưng tốn kém chi phí đầu tư phần cứng, đường truyền và đội ngũ kỹ thuật 24/7."
  },
  {
    "id": "tm158",
    "question": "Một module trên website cho phép người xem tự do đăng nhập, đặt câu hỏi, bình luận và trao đổi ý kiến công khai theo chủ đề gọi là gì?",
    "options": [
      "Diễn đàn thảo luận điện tử (Discussion Forum)",
      "Hệ thống trao đổi dữ liệu điện tử chuẩn (EDI)",
      "Cổng thanh toán trung gian trực tuyến (Gateway)",
      "Danh sách gửi thư quảng cáo tự động (Opt-out)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Diễn đàn thảo luận điện tử (Forum) cho phép thành viên đăng bài, đặt câu hỏi và trao đổi phản hồi có tổ chức theo từng chủ đề trên website."
  },
  {
    "id": "tm159",
    "question": "Theo một số nghiên cứu về khả năng sử dụng website (Efraim Turban — quy tắc 3 cú nhấp chuột), người xem website nên tìm thấy thông tin hoặc sản phẩm họ quan tâm trong điều kiện nào?",
    "options": [
      "Không quá 3 cái nhấp chuột (trong vòng tối đa 3 lần nhấp chuột)",
      "Không cần nhấp chuột nào vì mọi thông tin dồn hết vào 1 trang duy nhất",
      "Ít nhất phải hơn 5 cái nhấp chuột để tăng thời gian ở lại trang",
      "Trong vòng tối thiểu 10 phút tìm kiếm liên tục"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Quy tắc thiết kế giao diện nổi tiếng '3-click rule': cấu trúc điều hướng website phải tối ưu để khách hàng tìm thấy nội dung/sản phẩm cần thiết trong KHÔNG QUÁ 3 cú nhấp chuột.",
    "examNote": "CẢNH BÁO LỖI DỊCH FILE DOCX CŨ: File ôn thi trên mạng từng dịch nhầm thành 'Hơn 3 cái nhấp chuột' — SAI NGƯỢC NGHĨA! Chuẩn giáo trình là 'Không quá 3 cái nhấp chuột'."
  },
  {
    "id": "tm160",
    "question": "Bước ĐẦU TIÊN khi xây dựng một đơn vị/dự án kinh doanh Thương mại điện tử mới là gì?",
    "options": [
      "Vay nguồn vốn ngân hàng quy mô lớn nhất có thể trước khi nghĩ sản phẩm kinh doanh",
      "Tuyển lập trình viên thiết kế giao diện đồ họa trang chủ website bán hàng ngay lập tức",
      "Đăng ký mua sẵn hàng trăm tên miền đẹp khác nhau trước khi tiến hành khảo sát thị trường",
      "Xác định những nhu cầu hiện tại chưa được đáp ứng của người tiêu dùng hoặc doanh nghiệp"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Theo giáo trình Turban (DOCX #005), điểm khởi đầu của mọi dự án kinh doanh mới luôn là xác định nhu cầu thị trường chưa được đáp ứng (identify a consumer or business need that isn't presently being met)."
  },
  {
    "id": "tm161",
    "question": "Trong phân tích chiến lược ứng dụng TMĐT của doanh nghiệp, công cụ PEST phân tích 4 yếu tố nào của môi trường vĩ mô?",
    "options": [
      "Chính trị/Pháp lý (Political) – Kinh tế (Economic) – Xã hội (Social) – Công nghệ (Technological)",
      "Lập kế hoạch (Planning) – Thiết kế (Design) – Kiểm thử (Testing) – Bảo trì hệ thống (Maintenance)",
      "Sản phẩm (Product) – Giá cả (Price) – Kênh phân phối (Place) – Hoạt động xúc tiến (Promotion)",
      "Điểm mạnh (Strengths) – Điểm yếu (Weaknesses) – Cơ hội (Opportunities) – Thách thức (Threats)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "PEST là công cụ phân tích môi trường kinh doanh vĩ mô (Political, Economic, Social, Technological) trước khi hoạch định chiến lược TMĐT."
  },
  {
    "id": "tm162",
    "question": "Hệ thống hoạch định nguồn lực doanh nghiệp tích hợp dữ liệu tài chính, kế toán, nhân sự, sản xuất và quản lý kho trong nội bộ doanh nghiệp được viết tắt là gì?",
    "options": [
      "CRM (Customer Relationship Management)",
      "SEO (Search Engine Optimization)",
      "ERP (Enterprise Resource Planning)",
      "DNS (Domain Name System)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Phân biệt bộ 3 hệ thống doanh nghiệp: ERP (nguồn lực nội bộ), SCM (chuỗi cung ứng từ nhà cung cấp đến khách hàng), CRM (quản trị quan hệ và chăm sóc khách hàng)."
  },
  {
    "id": "tm163",
    "question": "Theo thống kê thực tế trong triển khai hệ thống TMĐT, mối tương quan giữa chi phí XÂY DỰNG – LẮP ĐẶT ban đầu và chi phí VẬN HÀNH – DUY TRÌ hệ thống có đặc điểm gì?",
    "options": [
      "Chi phí vận hành và duy trì hệ thống thường LỚN HƠN nhiều so với chi phí xây dựng và lắp đặt ban đầu",
      "Chi phí xây dựng ban đầu luôn chiếm 95% tổng chi phí vòng đời, sau đó gần như không tốn phí duy trì",
      "Không bao giờ phát sinh chi phí nâng cấp, bảo mật hay marketing sau khi mở website",
      "Chi phí vận hành và duy trì luôn bằng 0 nếu doanh nghiệp dùng mã nguồn mở WordPress"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Kinh nghiệm quản trị dự án TMĐT (Turban, DOCX #014): Việc dựng website chỉ là phần nổi; chi phí duy trì máy chủ, cập nhật nội dung, vá lỗi bảo mật, CSKH và nâng cấp hệ thống (Operating & Maintenance) lớn hơn nhiều so với chi phí xây dựng ban đầu."
  },
  {
    "id": "tm164",
    "question": "Việc doanh nghiệp TỰ XÂY DỰNG website TMĐT bằng đội ngũ nội bộ (Insourcing) mang lại các lợi ích sau, NGOẠI TRỪ:",
    "options": [
      "Đem lại tốc độ đưa hệ thống ra thị trường nhanh nhất",
      "Giúp bảo hộ bí quyết quy trình và công nghệ độc quyền của công ty",
      "Cho phép tận dụng năng lực chuyên gia công nghệ nội bộ",
      "Cho phép kiểm soát chặt chẽ toàn bộ quy trình và mã nguồn website hoàn thiện"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "DOCX #012: Tự xây dựng (Insourcing) tối ưu cho bảo mật, kiểm soát và tạo lợi thế khác biệt chiến lược, nhưng nhược điểm lớn nhất là tốn nhiều thời gian và chi phí phát triển -> KHÔNG phải là cách ra thị trường nhanh nhất (nhanh nhất là Leasing/Mua sẵn)."
  },
  {
    "id": "tm165",
    "question": "Trong quy trình kiểm thử dự án TMĐT, việc xác định xem website hoàn thiện có đáp ứng đúng các MỤC TIÊU KINH DOANH và tầm nhìn ban đầu của doanh nghiệp hay không được gọi là:",
    "options": [
      "Kiểm thử khả năng sử dụng giao diện (Usability Testing)",
      "Kiểm thử tích hợp giữa các phân hệ (Integration Testing)",
      "Kiểm thử hiệu năng chịu tải hệ thống (Performance Testing)",
      "Kiểm thử chấp nhận mục tiêu kết quả (Acceptance Testing)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Phân biệt 4 loại Testing (DOCX #006, #021, #022): Acceptance = có đáp ứng mục tiêu kinh doanh & yêu cầu nghiệm thu không; Integration = các module phối hợp nhau tốt không; Usability = cảm nhận dễ dùng của người sử dụng; Performance = tốc độ & chịu tải."
  },
  {
    "id": "tm166",
    "question": "Việc chạy thử hệ thống TMĐT nhằm đánh giá trải nghiệm, cảm nhận và mức độ dễ dàng thao tác của người dùng thực tế khi tương tác với website được gọi là gì?",
    "options": [
      "Kiểm thử chấp nhận (Acceptance Testing)",
      "Kiểm thử tích hợp (Integration Testing)",
      "Kiểm thử hiệu năng (Performance Testing)",
      "Kiểm thử khả năng sử dụng (Usability Testing)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Usability Testing kiểm tra xem người dùng thật có dễ tìm sản phẩm, hiểu thanh điều hướng và hoàn tất giỏ hàng mượt mà hay không."
  },
  {
    "id": "tm167",
    "question": "Việc chạy thử để đảm bảo các phân hệ/module khác nhau (như giỏ hàng, quản lý kho, cổng thanh toán, vận chuyển) trong dự án TMĐT phối hợp ăn khớp với nhau gọi là:",
    "options": [
      "Kiểm thử khả năng sử dụng (Usability Testing)",
      "Kiểm thử đơn vị độc lập nhỏ lẻ (Unit Testing)",
      "Kiểm thử thẩm mỹ màu sắc và bố cục giao diện",
      "Kiểm thử tích hợp (Integration Testing)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Integration Testing kiểm tra sự kết nối và trao đổi dữ liệu trơn tru giữa các module chức năng khi ghép nối lại thành hệ thống hoàn chỉnh."
  },
  {
    "id": "tm168",
    "question": "Yêu cầu về 'Tính nhất quán' (Consistency) trong thiết kế giao diện website TMĐT nhằm đạt mục tiêu cốt lõi nào?",
    "options": [
      "Đảm bảo toàn bộ website chỉ gồm một trang HTML duy nhất không chứa bất kỳ siêu liên kết nào",
      "Đảm bảo các trang con có bố cục, màu sắc, phông chữ và điều hướng đồng nhất tránh gây rối",
      "Đảm bảo tất cả các sản phẩm bày bán trên gian hàng trực tuyến đều có mức giá niêm yết bằng nhau",
      "Đảm bảo mọi khách hàng ở các quốc gia khác nhau đều phải đặt mua cùng một số lượng sản phẩm"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Tính nhất quán (Consistency — DOCX #007) giúp người dùng dễ dàng nhận diện thương hiệu và thao tác quen thuộc xuyên suốt mọi trang con trên website."
  },
  {
    "id": "tm169",
    "question": "Theo mô hình 5 lực lượng cạnh tranh của Michael Porter, sự phổ biến của Internet và TMĐT thường tác động như thế nào đến QUYỀN LỰC KHÁCH HÀNG và RÀO CẢN GIA NHẬP NGÀNH?",
    "options": [
      "Làm tăng quyền lực thương lượng của khách hàng và làm giảm rào cản gia nhập ngành của đối thủ mới",
      "Không tạo ra bất kỳ sự biến đổi nào đối với cấu trúc cạnh tranh truyền thống trong mọi ngành hàng",
      "Triệt tiêu hoàn toàn áp lực cạnh tranh giữa các doanh nghiệp hiện hữu đang hoạt động cùng ngành",
      "Làm giảm mạnh quyền lực khách hàng và đẩy rào cản gia nhập ngành tăng cao gấp nhiều lần trước đây"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Internet giúp người mua so sánh giá và chất lượng chỉ trong vài giây (tăng quyền lực khách hàng), đồng thời chi phí mở một gian hàng online thấp hơn nhiều so với mở chuỗi cửa hàng vật lý (giảm rào cản gia nhập)."
  },
  {
    "id": "tm170",
    "question": "Trong kiến trúc Web 3 tầng (3-Tier Architecture) của một hệ thống TMĐT động (như WordPress + WooCommerce), vai trò của ba tầng lần lượt là gì?",
    "options": [
      "Tầng truyền dẫn vật lý ↔ Tầng liên kết khung dữ liệu ↔ Tầng định tuyến mạng viễn thông",
      "Tầng trình bày (Trình duyệt) ↔ Tầng xử lý ứng dụng (Web Server) ↔ Tầng dữ liệu (CSDL)",
      "Tầng ban giám đốc điều hành ↔ Tầng phòng kế toán tài chính ↔ Tầng nhân viên kho vận",
      "Tầng cổng thanh toán thẻ ↔ Tầng hãng vận chuyển chặng cuối ↔ Tầng quảng cáo mạng xã hội"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Kiến trúc 3 tầng tách biệt rõ Giao diện người dùng (Browser), Xử lý nghiệp vụ (Apache/PHP) và Lưu trữ dữ liệu (MySQL) giúp hệ thống dễ bảo trì, mở rộng và bảo mật hơn."
  },
  {
    "id": "tm171",
    "question": "Khi đánh giá một gói phần mềm ứng dụng TMĐT, việc xem xét kỹ lưỡng khả năng thu thập, lưu trữ, truy xuất dữ liệu và cấu trúc cơ sở dữ liệu của gói phần mềm đó thuộc tiêu chí đánh giá nào?",
    "options": [
      "Tính linh hoạt giao diện (Flexibility)",
      "Sự thân thiện với người dùng (User Friendliness)",
      "Yêu cầu về thông tin (Information Requirements)",
      "Tốc độ phát triển công nghệ (Technological Evolution)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "DOCX #024 (Turban): Tiêu chí Information Requirements đánh giá khả năng quản lý, lưu trữ, truy vấn và cấu trúc cơ sở dữ liệu phục vụ báo cáo & vận hành kinh doanh."
  },
  {
    "id": "tm172",
    "question": "Trong quá trình chuyển đổi từng bước từ thương mại truyền thống sang TMĐT, nhận định nào sau đây phản ánh ĐÚNG thực tế thường xảy ra ở nhiều doanh nghiệp?",
    "options": [
      "Bắt buộc phải đóng cửa ngay lập tức 100% cửa hàng vật lý và hủy bỏ toàn bộ quy trình cũ ngay ngày đầu",
      "Chỉ có duy nhất bộ phận hành chính bảo vệ chịu tác động khi doanh nghiệp triển khai website bán hàng",
      "Chỉ cần thay đổi bộ nhận diện logo bên ngoài mà không bao giờ cần điều chỉnh quy trình vận hành nào",
      "Ban đầu sự thay đổi có thể chỉ tác động tới một số phòng ban chức năng rồi mở rộng dần toàn doanh nghiệp"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "DOCX #023 (Turban): Quá trình chuyển đổi sang TMĐT thường diễn ra theo lộ trình, ban đầu tác động tới một hoặc vài phòng ban chức năng (bán hàng, CSKH, marketing) rồi mới tích hợp sâu toàn doanh nghiệp."
  },
  {
    "id": "tm173",
    "question": "Sự khác biệt cơ bản giữa Website TĨNH (Static Web) và Website ĐỘNG (Dynamic Web) khi xây dựng hệ thống TMĐT là gì?",
    "options": [
      "Website động nối CSDL tạo nội dung linh hoạt theo tương tác; website tĩnh chỉ hiển thị HTML cố định",
      "Website động vận hành độc lập không cần đăng ký tên miền và không hiển thị được trên trình duyệt web",
      "Website tĩnh luôn yêu cầu cài đặt hệ quản trị cơ sở dữ liệu MySQL kết hợp ngôn ngữ lập trình PHP",
      "Website tĩnh có khả năng tự động xử lý giỏ hàng và đồng bộ hàng nghìn đơn hàng tốt hơn website động"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Website TMĐT có giỏ hàng, đăng nhập, quản lý tồn kho và tìm kiếm sản phẩm bắt buộc phải là Website động kết nối CSDL (VD: PHP + MySQL như WordPress/WooCommerce)."
  },
  {
    "id": "tm174",
    "question": "Một công ty chuyên cung cấp dịch vụ lưu trữ website với đa dạng gói tài nguyên (Shared Hosting, VPS, Dedicated Server) cho nhiều loại hình doanh nghiệp khác nhau được gọi là:",
    "options": [
      "Sàn giao dịch đấu giá ngược doanh nghiệp B2B",
      "Hệ thống tự lưu trữ máy chủ nội bộ (Self-hosting)",
      "Tổ chức quốc tế quản lý tên miền và số IP (ICANN)",
      "Dịch vụ lưu trữ web thuần túy (Pure Web Hosting)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "ON-THI-DOCX",
      "SLIDE-TIKT1129"
    ],
    "explanation": "DOCX #020: Pure Web Hosting Service là nhà cung cấp chuyên nghiệp về không gian lưu trữ máy chủ với nhiều gói giải pháp khác nhau phù hợp quy mô từng doanh nghiệp."
  },
  {
    "id": "tm175",
    "question": "Trình tự 5 bước CHUẨN XÁC để cài đặt website WordPress trên máy chủ cục bộ (Localhost dùng XAMPP) là:",
    "options": [
      "1. Tạo CSDL UTF8 trên Google Drive → 2. Cài Apache → 3. Mua tên miền .com → 4. Copy mã nguồn vào htdocs → 5. Tắt dịch vụ MySQL",
      "1. Cài Apache & MySQL → 2. Copy WordPress vào htdocs → 3. Tạo CSDL UTF8 → 4. Chạy cài đặt trên trình duyệt → 5. Mở web & wp-admin",
      "1. Chạy trình duyệt nhập đường dẫn cài đặt → 2. Cài đặt gói XAMPP → 3. Copy WordPress vào htdocs → 4. Tạo CSDL → 5. Đóng trình duyệt",
      "1. Mở trang quản trị wp-admin → 2. Copy mã nguồn WordPress vào Desktop → 3. Cài đặt Apache → 4. Xóa bỏ MySQL → 5. Chạy trình duyệt"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Câu 8 Đề thi thật HTTMDT 26/11/2021! Trình tự chuẩn: (1) Cài Apache & MySQL -> (2) Copy mã nguồn WordPress vào htdocs -> (3) Tạo CSDL chuẩn UTF8 trong phpMyAdmin -> (4) Mở trình duyệt gõ localhost/... tiến hành cài -> (5) Mở 2 trang: xem nội dung & quản trị.",
    "examNote": "Câu 8 Đề thi thật NEU 26/11/2021 — cực kỳ hay ra lại cho sinh viên K66 thực hành WordPress!"
  },
  {
    "id": "tm176",
    "question": "Tiến sĩ Hoa mua và tải về một phần mềm tường lửa trực tuyến. Sau khi cài xong, máy tính không kết nối được Internet. Cô vào website nhà cung cấp, đọc mục Câu hỏi thường gặp (FAQ) và tự khắc phục được sự cố. Đây là ví dụ minh họa cho chức năng nào của website TMĐT?",
    "options": [
      "Chức năng thực hiện đơn hàng (Order Fulfillment Function)",
      "Chức năng giới thiệu sản phẩm (Product Presentation Function)",
      "Chức năng hỗ trợ về sản phẩm (Product Support Function)",
      "Chức năng cung cấp dịch vụ khách hàng (Customer Service Function)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "DOCX #001 (Turban): Hướng dẫn kỹ thuật, khắc phục sự cố sử dụng sản phẩm qua mục FAQ thuộc Chức năng hỗ trợ sản phẩm (Product Support Function)."
  },
  {
    "id": "tm177",
    "question": "Giáo sư Chi mua một cuốn e-book trực tuyến; đang tải về thì mất điện. Khi mở lại máy để tải tiếp, hệ thống báo 'quá trình tải đã hoàn tất' và không cho tải nữa dù file bị hỏng. Để được cấp lại lượt tải, giáo sư Chi cần sử dụng chức năng nào của website?",
    "options": [
      "Chức năng cung cấp dịch vụ khách hàng (Customer Service Function)",
      "Chức năng hỗ trợ kỹ thuật cài đặt sản phẩm (Product Support Function)",
      "Chức năng thực hiện đóng gói đơn hàng vật lý (Order Fulfillment Function)",
      "Chức năng giới thiệu sản phẩm (Product Presentation Function)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "DOCX #018 (Turban — đã diễn đạt lại câu hỏi rõ ràng): Sự cố giao dịch/quyền lợi đơn hàng cần nhân viên xử lý cấp lại lượt tải hoặc hoàn tiền thuộc Chức năng dịch vụ khách hàng (Customer Service Function)."
  },
  {
    "id": "tm178",
    "question": "Một doanh nghiệp cần triển khai nhanh một ứng dụng TMĐT trong thời gian ngắn với nguồn vốn ít, và hệ thống mới này KHÔNG giữ vị trí chiến lược cốt lõi tạo khác biệt cạnh tranh. Lựa chọn xây dựng hệ thống nào là phù hợp nhất?",
    "options": [
      "Tích hợp lại toàn bộ chuỗi cung ứng toàn cầu trước khi mở bán",
      "Mua ứng dụng thương mại có sẵn / Thuê nền tảng sẵn có (Buy / Lease)",
      "Tự xây dựng trung tâm dữ liệu riêng (Self-hosting) và viết hệ điều hành mới",
      "Tự xây dựng hoàn toàn từ đầu bằng đội ngũ nội bộ (Insourcing)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "DOCX #003: Khi vốn ít, cần ra mắt nhanh và ứng dụng không mang tính độc quyền chiến lược -> Mua gói phần mềm có sẵn (hoặc thuê nền tảng SaaS) là tối ưu nhất về thời gian và chi phí."
  },
  {
    "id": "tm179",
    "question": "Một tập đoàn công nghệ lớn muốn phát triển một nền tảng TMĐT mang tính CHIẾN LƯỢC đặc thù nhằm tạo lợi thế cạnh tranh khác biệt hoàn toàn với đối thủ và bảo mật tuyệt đối bí quyết kinh doanh. Phương pháp phát triển nào phù hợp nhất?",
    "options": [
      "Thuê nền tảng dùng chung đại trà (Leasing)",
      "Chỉ bán hàng qua trang rao vặt miễn phí",
      "Tự phát triển nội bộ (Insourcing)",
      "Mua gói phần mềm đóng gói giống hệt đối thủ"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "DOCX #009: Insourcing (tự phát triển nội bộ) tuy tốn chi phí và thời gian nhưng là lựa chọn chuẩn cho các ứng dụng chiến lược tạo khác biệt cạnh tranh và bảo vệ công nghệ độc quyền."
  },
  {
    "id": "tm180",
    "question": "Một cửa hàng đặc sản gia đình có quy mô nhỏ, không có nhân viên IT và chỉ có ngân sách 3 triệu đồng nhưng muốn mở ngay website có giỏ hàng và thanh toán QR trong vòng 3 ngày. Giải pháp triển khai hợp lý nhất là:",
    "options": [
      "Thuê nền tảng bán hàng trọn gói dạng SaaS (như Haravan, Sapo, Shopify)",
      "Tuyển đội ngũ 5 kỹ sư phần mềm xây dựng hệ thống mới từ đầu (Insourcing)",
      "Mua máy chủ vật lý riêng lắp đặt và tự vận hành tại nhà (Self-hosting)",
      "Triển khai hệ thống hoạch định nguồn lực ERP dành cho quy mô tập đoàn"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Với vốn nhỏ, không có nhân lực IT và cần chạy ngay trong vài ngày -> Leasing (thuê nền tảng SaaS) giúp tối thiểu hóa chi phí đầu tư ban đầu và loại bỏ gánh nặng kỹ thuật."
  },
  {
    "id": "tm181",
    "question": "Trước đợt sale lớn Black Friday dự kiến có 50.000 người truy cập đồng thời vào lúc 0h00, đội kỹ thuật sử dụng công cụ giả lập hàng chục nghìn lượt truy cập cùng lúc để kiểm tra tốc độ phản hồi và ngưỡng chịu tải của máy chủ. Đây là loại kiểm thử nào?",
    "options": [
      "Kiểm thử lỗi chính tả và biên tập nội dung trang bài viết",
      "Kiểm thử khả năng sử dụng giao diện web (Usability Testing)",
      "Kiểm thử chấp nhận mục tiêu kinh doanh (Acceptance Testing)",
      "Kiểm thử hiệu năng và chịu tải (Performance / Load Testing)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Giả lập lưu lượng truy cập lớn để đo tốc độ tải trang và đảm bảo máy chủ không bị sập khi cao điểm chính là Performance / Stress Testing."
  },
  {
    "id": "tm182",
    "question": "Một sinh viên đã cài xong WordPress trên máy tính cá nhân bằng XAMPP. Để biến trang web tin tức WordPress này thành một cửa hàng TMĐT đầy đủ (có danh mục sản phẩm, giá, giỏ hàng, thanh toán, quản lý đơn hàng), bước mở rộng chuẩn nhất là:",
    "options": [
      "Chuyển toàn bộ các trang nội dung web sang định dạng tệp ảnh tĩnh JPG",
      "Vào trang quản trị wp-admin, cài đặt và kích hoạt plugin WooCommerce",
      "Xóa bỏ hoàn toàn hệ quản trị cơ sở dữ liệu MySQL đang chạy trong XAMPP",
      "Gỡ bỏ dịch vụ máy chủ web Apache khỏi bảng điều khiển phần mềm XAMPP"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "WooCommerce là plugin TMĐT mã nguồn mở phổ biến nhất trên WordPress (và là công cụ thực hành chính thức trong học phần TIKT1129 tại NEU)."
  },
  {
    "id": "tm183",
    "question": "Một nhóm sinh viên tạo CSDL trong phpMyAdmin khi cài đặt WordPress nhưng quên chọn bảng mã UTF-8 (utf8mb4) mà để bảng mã Latin1 cũ. Lỗi thực tế nào dễ xảy ra nhất khi đăng sản phẩm tiếng Việt?",
    "options": [
      "Tên sản phẩm và mô tả tiếng Việt có dấu bị lỗi hiển thị thành ký tự lạ hoặc dấu hỏi chấm",
      "Địa chỉ máy chủ cục bộ localhost tự động bị chuyển đổi thành địa chỉ IP công cộng quốc tế",
      "Trang quản trị WordPress không thể tích hợp kết nối tới cổng thanh toán thẻ quốc tế Visa",
      "Dịch vụ máy chủ web Apache trong bộ XAMPP tự động ngắt kết nối và tắt nguồn sau 5 phút"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Bảng mã UTF-8 (utf8_general_ci / utf8mb4_unicode_ci) hỗ trợ đầy đủ bộ ký tự Unicode tiếng Việt; chọn sai bảng mã Latin1 gây hỏng ký tự có dấu khi lưu vào MySQL."
  },
  {
    "id": "tm184",
    "question": "Khi kiểm tra trải nghiệm website bán giày của công ty, khách hàng phản ánh họ phải bấm qua 7 danh mục con phức tạp mới tìm thấy bảng chọn size và nút 'Thêm vào giỏ hàng'. Website này đang vi phạm nguyên tắc thiết kế nào?",
    "options": [
      "Nguyên tắc bảo mật trao đổi khóa bằng thuật toán mã hóa bất đối xứng RSA",
      "Nguyên tắc phân tách máy chủ web và máy chủ dữ liệu qua vùng mạng đệm DMZ",
      "Quy tắc 'Không quá 3 cú nhấp chuột' (3-click rule) về điều hướng web",
      "Quy định thủ tục thông báo website thương mại điện tử với Bộ Công Thương"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Buộc khách hàng nhấp tới 7 tầng menu mới tới sản phẩm/giỏ hàng vi phạm trực tiếp quy tắc 3 cú nhấp chuột, làm tăng tỷ lệ thoát trang (Bounce Rate) rất cao."
  },
  {
    "id": "tm185",
    "question": "Một doanh nghiệp đã mua xong tên miền `gomsucaocap.vn` và viết xong bộ mã nguồn website WordPress, nhưng khi gõ tên miền trên Internet vẫn không ai truy cập được. Bước quyết định tiếp theo liên quan đến 'xác định nơi đặt website' mà doanh nghiệp cần làm là gì?",
    "options": [
      "Thực hiện thủ tục chuyển đổi đuôi tên miền quốc gia từ dạng .vn sang tên miền giáo dục .edu",
      "In toàn bộ tệp mã nguồn WordPress ra giấy và gửi chuyển phát nhanh quốc tế cho tổ chức ICANN",
      "Thuê dịch vụ Web Hosting, tải mã nguồn và CSDL lên máy chủ rồi trỏ DNS tên miền về địa chỉ IP đó",
      "Lưu giữ thư mục mã nguồn website trong ổ đĩa C của máy tính cá nhân văn phòng rồi tắt máy tính"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "DOCX #019: Để website chạy công khai 24/7 trên Internet, ngoài Tên miền và Mã nguồn, bắt buộc phải có Web Host (máy chủ lưu trữ kết nối Internet liên tục) và cấu hình bản ghi DNS trỏ tên miền về IP máy chủ."
  },
  {
    "id": "tm186",
    "question": "Một doanh nghiệp thời trang vừa triển khai website TMĐT mới, đồng thời muốn hệ thống tự động đồng bộ lịch sử mua hàng, điểm tích lũy, sinh nhật và lịch sử khiếu nại của từng khách hàng để chăm sóc cá nhân hóa. Hệ thống phần mềm doanh nghiệp nào đảm nhận chính nhiệm vụ này?",
    "options": [
      "SCM (Hệ thống quản trị chuỗi cung ứng nguyên liệu đầu vào)",
      "CRM (Hệ thống quản trị quan hệ khách hàng)",
      "Firewall (Tường lửa bảo mật mạng)",
      "DNS (Hệ thống phân giải tên miền)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "CRM (Customer Relationship Management) lưu trữ tập trung dữ liệu 360 độ về khách hàng, hỗ trợ bán hàng, chăm sóc sau bán và tối ưu giữ chân khách hàng trung thành."
  },
  {
    "id": "tm187",
    "question": "Khi phân tích SWOT cho một cửa hàng sách truyền thống lâu năm chuẩn bị lên sàn TMĐT, yếu tố 'Kho sách phong phú và thương hiệu uy tín 20 năm tại địa phương' và yếu tố 'Đối thủ TMĐT lớn đang đốt tiền trợ giá miễn phí vận chuyển' lần lượt thuộc nhóm nào?",
    "options": [
      "Cả hai yếu tố đều thuộc nhóm Điểm mạnh (Strength) bên trong nội bộ",
      "Điểm mạnh (Strength — nội bộ) và Thách thức (Threat — bên ngoài)",
      "Cơ hội (Opportunity — bên ngoài) và Điểm yếu (Weakness — nội bộ)",
      "Điểm yếu (Weakness — nội bộ) và Cơ hội (Opportunity — bên ngoài)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Trong ma trận SWOT: S và W là yếu tố NỘI BỘ doanh nghiệp (kho sách & thương hiệu sẵn có = Strength); O và T là yếu tố BÊN NGOÀI thị trường (đối thủ trợ giá mạnh = Threat)."
  },
  {
    "id": "tm188",
    "question": "Một doanh nghiệp thương mại muốn xây dựng website B2C thiết kế riêng mang đậm dấu ấn thương hiệu nhưng công ty KHÔNG có phòng IT chuyên sâu. Giải pháp nào cân bằng tốt nhất giữa tính tùy biến riêng và hạn chế nhân sự nội bộ?",
    "options": [
      "Thuê ngoài phát triển website (Outsourcing) cho đơn vị chuyên nghiệp kèm hợp đồng bảo trì",
      "Tự mua sắm máy chủ vật lý riêng về lắp đặt và tự vận hành tại phòng kế toán (Self-hosting)",
      "Tạm dừng toàn bộ kế hoạch mở rộng kênh bán hàng trực tuyến để chỉ duy trì cửa hàng vật lý",
      "Tổ chức cho nhân sự bán hàng tự học lập trình từ đầu trong 2 năm rồi tự viết (Insourcing)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Outsourcing là lựa chọn hợp lý nhất khi doanh nghiệp cần website thiết kế riêng theo yêu cầu đặc thù nhưng không sở hữu đội ngũ lập trình viên nội bộ."
  },
  {
    "id": "tm189",
    "question": "Tổ chức quốc tế nào của Liên Hợp Quốc đã ban hành 'Luật mẫu về Thương mại điện tử' (năm 1996) và 'Luật mẫu về Chữ ký điện tử' (năm 2001) làm cơ sở tham chiếu cho pháp luật TMĐT nhiều quốc gia (trong đó có Việt Nam)?",
    "options": [
      "WHO (Tổ chức Y tế Thế giới thuộc hệ thống Liên Hợp Quốc)",
      "UNCITRAL (Ủy ban Liên Hợp Quốc về Luật Thương mại Quốc tế)",
      "ICANN (Tổ chức Quốc tế Quản lý Tên miền và Địa chỉ IP)",
      "WIPO (Tổ chức Sở hữu Trí tuệ Thế giới có trụ sở tại Geneva)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "UNCITRAL ban hành Luật mẫu về TMĐT (1996) và Luật mẫu về Chữ ký điện tử (2001) — đặt nền móng cho nguyên tắc 'tương đương chức năng' và Luật GDDT 51/2005 của Việt Nam."
  },
  {
    "id": "tm190",
    "question": "Tổ chức quốc tế đã đưa ra các hướng dẫn chính sách cụ thể về ứng dụng Internet vào Kinh doanh quốc tế (thuế TMĐT, bảo vệ người tiêu dùng trực tuyến, quyền riêng tư) là:",
    "options": [
      "UNCITRAL (Ủy ban LHQ về Luật Thương mại Quốc tế)",
      "OECD (Tổ chức Hợp tác và Phát triển Kinh tế)",
      "WTO (Tổ chức Thương mại Thế giới)",
      "APEC (Diễn đàn Hợp tác Kinh tế Châu Á – Thái Bình Dương)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "DE-THI-NEU",
      "ON-THI-DOCX"
    ],
    "explanation": "Câu 1 Đề thi thật HTTMDT 26/11/2021 (đồng thời khớp ngân hàng chuẩn NEU & Slide Chương 6): OECD ban hành các bộ hướng dẫn cụ thể về ứng dụng Internet vào kinh doanh quốc tế, bảo vệ NTD, thuế và quyền riêng tư; còn UNCITRAL ban hành Luật mẫu TMĐT 1996.",
    "examNote": "Câu 1 Đề thi thật NEU 26/11/2021 — phân biệt thật kỹ: 'Hướng dẫn cụ thể ứng dụng Internet vào KDQT' = OECD; 'Luật mẫu về TMĐT 1996' = UNCITRAL!"
  },
  {
    "id": "tm191",
    "question": "Tổ chức quốc tế chịu trách nhiệm quản lý hệ thống tên miền (DNS) cấp cao toàn cầu và phân bổ địa chỉ IP trên Internet là:",
    "options": [
      "ICANN",
      "UNCITRAL",
      "WIPO",
      "WTO"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "ICANN (Internet Corporation for Assigned Names and Numbers) quản lý hệ thống tên miền và địa chỉ IP toàn cầu; còn WIPO quản lý sở hữu trí tuệ và giải quyết tranh chấp tên miền (UDRP)."
  },
  {
    "id": "tm192",
    "question": "Tổ chức quốc tế chuyên phụ trách bảo vệ quyền sở hữu trí tuệ (bản quyền tác giả số, nhãn hiệu) và vận hành cơ chế giải quyết tranh chấp tên miền thống nhất (UDRP) là:",
    "options": [
      "SWIFT (Hiệp hội Viễn thông Tài chính Toàn cầu)",
      "OECD (Tổ chức Hợp tác và Phát triển Kinh tế)",
      "ICANN (Tổ chức Quản lý Tên miền và Địa chỉ IP)",
      "WIPO (Tổ chức Sở hữu Trí tuệ Thế giới)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "WIPO (World Intellectual Property Organization) bảo hộ bản quyền/nhãn hiệu trên môi trường số và là trung tâm trọng tài giải quyết tranh chấp tên miền hàng đầu thế giới."
  },
  {
    "id": "tm193",
    "question": "Luật Giao dịch điện tử đầu tiên của Việt Nam được Quốc hội thông qua ngày 29/11/2005 (có hiệu lực từ 01/03/2006) mang số hiệu nào?",
    "options": [
      "Luật số 51/2005/QH11",
      "Luật số 130/2018/QH14",
      "Luật số 52/2013/NĐ-CP",
      "Luật số 43/2011/QH12"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Luật Giao dịch điện tử số 51/2005/QH11 là văn bản luật nền tảng đầu tiên điều chỉnh giao dịch điện tử tại Việt Nam (được dạy trực tiếp trong Đề cương K66 & Slide Chương 6)."
  },
  {
    "id": "tm194",
    "question": "Văn bản pháp quy quan trọng của Chính phủ Việt Nam quy định trực tiếp về quản lý hoạt động Thương mại điện tử (như thông báo website bán hàng, đăng ký sàn giao dịch TMĐT) là:",
    "options": [
      "Thông tư của Ngân hàng Nhà nước về quản lý hoạt động in ấn và phát hành tiền giấy",
      "Nghị định số 43/2011/NĐ-CP về cung cấp thông tin và dịch vụ công trực tuyến nhà nước",
      "Nghị định số 130/2018/NĐ-CP hướng dẫn thi hành Luật GDDT về chữ ký số và chứng thực",
      "Nghị định số 52/2013/NĐ-CP về Thương mại điện tử và Nghị định 85/2021/NĐ-CP sửa đổi"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Nghị định 52/2013/NĐ-CP (sửa đổi bởi NĐ 85/2021/NĐ-CP) là khung pháp lý trực tiếp điều chỉnh mọi hoạt động TMĐT, website bán hàng, sàn giao dịch TMĐT và bảo vệ người tiêu dùng trực tuyến."
  },
  {
    "id": "tm195",
    "question": "Nghị định số 130/2018/NĐ-CP của Chính phủ Việt Nam (thay thế Nghị định 26/2007/NĐ-CP) quy định chi tiết thi hành Luật Giao dịch điện tử về lĩnh vực cụ thể nào?",
    "options": [
      "Đăng ký cấp giấy chứng nhận quyền sử dụng đất",
      "Chữ ký số và dịch vụ chứng thực chữ ký số",
      "Thuế xuất nhập khẩu hàng hóa vật lý",
      "Dịch vụ bưu chính chuyển phát nhanh"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Nghị định 130/2018/NĐ-CP quy định chi tiết về chữ ký số, chứng thư số, tổ chức cung cấp dịch vụ chứng thực chữ ký số (CA) công cộng và chuyên dùng."
  },
  {
    "id": "tm196",
    "question": "Theo Điều 1 Luật Giao dịch điện tử 51/2005/QH11, nhóm giao dịch nào sau đây KHÔNG thuộc phạm vi áp dụng của Luật này?",
    "options": [
      "Cấp giấy chứng nhận quyền sử dụng đất, bất động sản, thừa kế, hôn nhân, khai sinh, khai tử, hối phiếu",
      "Cung cấp các thủ tục dịch vụ công trực tuyến mức độ 3 và mức độ 4 của các cơ quan quản lý nhà nước",
      "Hoạt động lập tờ khai điện tử, nộp thuế doanh nghiệp và xuất hóa đơn điện tử qua cổng thuế nhà nước",
      "Hoạt động đàm phán và giao kết hợp đồng mua bán hàng hóa thương mại B2B, B2C trên mạng Internet"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Điều 1 Luật GDDT 51/2005 liệt kê chính xác danh mục loại trừ bắt buộc (giấy CNQSDĐ/BĐS, thừa kế, hộ tịch kết hôn/ly hôn/khai sinh/khai tử, hối phiếu và giấy tờ có giá khác)."
  },
  {
    "id": "tm197",
    "question": "Theo Nghị định 52/2013/NĐ-CP, thương nhân thiết lập 'Website TMĐT bán hàng' (tự bán hàng hóa/dịch vụ của chính mình) phải thực hiện thủ tục gì với Bộ Công Thương?",
    "options": [
      "Thông báo website TMĐT bán hàng với Bộ Công Thương",
      "Xin giấy phép mở sàn giao dịch chứng khoán",
      "Đăng ký cấp phép hoạt động ngân hàng thương mại",
      "Không cần thực hiện bất kỳ nghĩa vụ thông báo hay công bố thông tin nào"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "NĐ 52/2013 phân biệt rất rõ: Website TMĐT bán hàng (tự bán) -> THÔNG BÁO (tích xanh); Website cung cấp dịch vụ TMĐT (Sàn giao dịch, khuyến mại trực tuyến, đấu giá trực tuyến) -> ĐĂNG KÝ (tích đỏ)."
  },
  {
    "id": "tm198",
    "question": "Theo Nghị định 52/2013/NĐ-CP, tổ chức thiết lập 'Website cung cấp dịch vụ TMĐT' (Sàn giao dịch TMĐT, website đấu giá trực tuyến, website khuyến mại trực tuyến) phải thực hiện thủ tục gì với Bộ Công Thương?",
    "options": [
      "Chỉ cần gửi thông báo hoạt động cho UBND cấp phường nơi đặt trụ sở",
      "Chỉ cần cài đặt chứng chỉ SSL/HTTPS, không cần liên hệ Bộ Công Thương",
      "Chỉ cần gửi tin nhắn SMS xác nhận tên miền tới đầu số của nhà mạng",
      "Thực hiện thủ tục ĐĂNG KÝ website dịch vụ TMĐT với Bộ Công Thương"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Vì website cung cấp dịch vụ TMĐT là trung gian cho nhiều thương nhân/người dùng khác tham gia giao dịch nên quản lý chặt hơn: bắt buộc làm thủ tục ĐĂNG KÝ với Bộ Công Thương (logo đỏ 'Đã đăng ký')."
  },
  {
    "id": "tm199",
    "question": "Hành vi cố tình đăng ký trước tên miền trùng hoặc gần giống với nhãn hiệu nổi tiếng của doanh nghiệp khác nhằm mục đích bán lại kiếm lời bất chính hoặc gây nhầm lẫn gọi là gì?",
    "options": [
      "Đầu cơ, chiếm dụng tên miền (Cybersquatting)",
      "Tiếp thị liên kết hoa hồng (Affiliate Marketing)",
      "Thuê dịch vụ lưu trữ chia sẻ (Shared Hosting)",
      "Tối ưu hóa thứ hạng tìm kiếm tự nhiên (SEO)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Cybersquatting là hành vi xâm phạm quyền sở hữu trí tuệ trên môi trường số phổ biến, thường bị xử lý thu hồi tên miền theo cơ chế UDRP của WIPO hoặc pháp luật sở hữu trí tuệ quốc gia."
  },
  {
    "id": "tm200",
    "question": "Nguyên tắc 'Không phân biệt đối xử' đối với thông điệp dữ liệu tại Điều 11 Luật Giao dịch điện tử 51/2005/QH11 (và Luật mẫu UNCITRAL) có ý nghĩa gì?",
    "options": [
      "Mọi cá nhân bắt buộc phải ký kết toàn bộ hợp đồng qua email và không được dùng bản giấy",
      "Mọi website thương mại điện tử phải áp dụng cùng một mức giá niêm yết cho mọi khách hàng",
      "Thông tin trong thông điệp dữ liệu không bị phủ nhận giá trị pháp lý chỉ vì ở dạng điện tử",
      "Thông điệp dữ liệu mặc nhiên luôn có hiệu lực pháp lý cao hơn mọi văn bản giấy có công chứng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Đây là nguyên tắc nền tảng nhất của pháp luật TMĐT hiện đại: không được bác bỏ tính hợp pháp của hợp đồng/chứng từ chỉ vì nó tồn tại ở dạng điện tử thay vì giấy mực."
  },
  {
    "id": "tm201",
    "question": "Theo Điều 13 Luật Giao dịch điện tử 51/2005/QH11, một thông điệp dữ liệu có giá trị pháp lý như BẢN GỐC khi đáp ứng đủ hai điều kiện nào?",
    "options": [
      "Thông điệp dữ liệu chỉ được lưu giữ duy nhất trên một chiếc ổ USB ngoại tuyến không nối mạng",
      "Thông điệp dữ liệu phải được in toàn văn ra giấy khổ A4 và có đóng dấu mực đỏ của cơ quan",
      "Thông điệp dữ liệu phải có dung lượng tối thiểu 10 MB và bắt buộc truyền gửi qua mạng riêng VAN",
      "Nội dung được bảo đảm toàn vẹn từ khi khởi tạo lần đầu và có thể truy cập, sử dụng khi cần thiết"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Điều 13 Luật GDDT 51/2005 quy định rõ 2 tiêu chuẩn để thông điệp dữ liệu có giá trị như bản gốc: (1) Đảm bảo tính toàn vẹn từ lúc khởi tạo hoàn chỉnh đầu tiên; (2) Có thể truy cập, sử dụng hoàn chỉnh khi cần thiết."
  },
  {
    "id": "tm202",
    "question": "Theo Điều 12 Luật Giao dịch điện tử 51/2005/QH11, trường hợp pháp luật yêu cầu thông tin phải được thể hiện bằng VĂN BẢN thì thông điệp dữ liệu được xem là đáp ứng yêu cầu đó nếu:",
    "options": [
      "Thông điệp dữ liệu đó được định dạng thống nhất bằng phông chữ Times New Roman cỡ chữ 14",
      "Thông tin chứa trong thông điệp dữ liệu có thể truy cập và sử dụng được để tham chiếu khi cần",
      "Thông điệp dữ liệu đó bắt buộc phải được chuyển đổi định dạng sang tệp ghi âm chuẩn MP3",
      "Thông điệp dữ liệu đó phải được gửi bản sao đồng thời tới cơ quan công an địa phương quản lý"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Điều 12 Luật GDDT 51/2005: Giá trị như văn bản chỉ yêu cầu thông tin trong thông điệp dữ liệu có thể truy cập và sử dụng được để tham chiếu khi cần thiết (nhẹ hơn yêu cầu của bản gốc tại Điều 13)."
  },
  {
    "id": "tm203",
    "question": "Theo Điều 17 Luật Giao dịch điện tử 51/2005/QH11 (nếu các bên không có thỏa thuận khác), THỜI ĐIỂM GỬI một thông điệp dữ liệu được xác định là lúc nào?",
    "options": [
      "Thời điểm bên nhận mở hộp thư điện tử ra và đọc xong toàn bộ nội dung văn bản gửi tới",
      "Thời điểm sau tròn 24 giờ hành chính kể từ lúc người khởi tạo bấm nút gửi thông điệp",
      "Thời điểm thông điệp dữ liệu nhập vào hệ thống ngoài sự kiểm soát của người khởi tạo",
      "Thời điểm người khởi tạo bắt đầu gõ những ký tự đầu tiên trong cửa sổ soạn bản nháp"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Điều 17 Luật GDDT: Thời điểm gửi = thời điểm thông điệp dữ liệu rời khỏi hệ thống thông tin dưới sự kiểm soát của người khởi tạo (tức nhập vào hệ thống ngoài tầm kiểm soát của họ)."
  },
  {
    "id": "tm204",
    "question": "Theo Điều 19 Luật Giao dịch điện tử 51/2005/QH11 (khi người nhận đã chỉ định một hệ thống thông tin để nhận), THỜI ĐIỂM NHẬN một thông điệp dữ liệu là lúc nào?",
    "options": [
      "Thời điểm người khởi tạo bắt đầu soạn thảo nội dung văn bản trên máy tính cá nhân của mình",
      "Thời điểm người nhận thực hiện lệnh in toàn bộ thông điệp dữ liệu đó ra máy in văn phòng",
      "Thời điểm thông điệp nhập vào hệ thống được chỉ định, không phụ thuộc người nhận đã đọc chưa",
      "Chỉ tính từ thời điểm người nhận bấm mở đọc tệp đính kèm và gửi email phản hồi xác nhận đã xem"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Điều 19 Luật GDDT: Nếu người nhận đã chỉ định địa chỉ/hệ thống nhận (VD: email công ty), thời điểm nhận là lúc thông điệp nhập vào hệ thống đó — không phụ thuộc việc người nhận có mở đọc ngay hay không!"
  },
  {
    "id": "tm205",
    "question": "Theo Luật Giao dịch điện tử 51/2005/QH11, ĐỊA ĐIỂM GỬI và ĐỊA ĐIỂM NHẬN thông điệp dữ liệu (nếu các bên không có thỏa thuận khác) được xác định theo nguyên tắc nào?",
    "options": [
      "Luôn được mặc định là thủ đô của quốc gia nơi đặt trụ sở chính của tổ chức tên miền ICANN",
      "Là địa chỉ quán cà phê, sân bay hoặc khách sạn nơi người gửi thực tế đang kết nối Wi-Fi",
      "Là trụ sở của cơ quan, tổ chức hoặc nơi cư trú của cá nhân, không phụ thuộc vị trí máy chủ",
      "Là quốc gia nơi đặt trung tâm máy chủ (Server) của nhà cung cấp dịch vụ email như Google"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129",
      "ON-THI-DOCX"
    ],
    "explanation": "Điều 17 & 19 Luật GDDT quy định địa điểm gửi/nhận gắn với trụ sở pháp lý (tổ chức) hoặc nơi cư trú (cá nhân) để tránh tình trạng không xác định được luật áp dụng khi máy chủ đặt ở nước ngoài (Cloud)."
  },
  {
    "id": "tm206",
    "question": "Theo Luật Giao dịch điện tử 51/2005/QH11, giá trị làm CHỨNG CỨ của một thông điệp dữ liệu trước Tòa án được xác định căn cứ vào yếu tố nào?",
    "options": [
      "Tổng độ dài số trang và định dạng phông chữ của thông điệp dữ liệu sau khi được in ra giấy",
      "Giá trị bằng tiền và cấu hình phần cứng của máy tính được dùng để soạn thảo thông điệp đó",
      "Độ tin cậy của cách khởi tạo, lưu trữ, truyền gửi, duy trì toàn vẹn và xác định người gửi",
      "Thông điệp dữ liệu hoàn toàn không được phép công nhận làm chứng cứ pháp lý trước Tòa án"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Điều 14 Luật GDDT 51/2005 quy định thông điệp dữ liệu không bị phủ nhận giá trị dùng làm chứng cứ; trọng số chứng cứ phụ thuộc độ tin cậy kỹ thuật của quá trình tạo lập, lưu trữ, bảo toàn vẹn và định danh người khởi tạo."
  },
  {
    "id": "tm207",
    "question": "Nguyên tắc 'Trung lập về thuế' (Tax Neutrality) do OECD đề xuất đối với Thương mại điện tử có ý nghĩa cốt lõi gì?",
    "options": [
      "TMĐT và thương mại truyền thống tương đương chịu thuế công bằng, không đặt thuế phân biệt mới",
      "Áp dụng mức thuế suất cao gấp đôi với hàng hóa bán trên sàn TMĐT nhằm bảo hộ chợ truyền thống",
      "Thực hiện chính sách miễn 100% mọi loại thuế vĩnh viễn cho các hoạt động kinh doanh trực tuyến",
      "Chỉ áp dụng nghĩa vụ nộp thuế với doanh nghiệp nước ngoài, miễn thuế cho doanh nghiệp nội địa"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Khung chính sách thuế TMĐT Ottawa của OECD đề cao tính trung lập (Neutrality), hiệu quả, chắc chắn/đơn giản, công bằng và linh hoạt — không phân biệt đối xử giữa thương mại số và truyền thống."
  },
  {
    "id": "tm208",
    "question": "Cam kết quan trọng trong khuôn khổ WTO (Tuyên bố Bộ trưởng về TMĐT) về thuế quan đối với 'truyền dẫn điện tử' (Electronic Transmissions) có nội dung gì?",
    "options": [
      "Xóa bỏ hoàn toàn sắc thuế giá trị gia tăng (VAT) nội địa tại tất cả các quốc gia thành viên",
      "Cấm tuyệt đối hoạt động bán hàng hóa xuyên biên giới giữa các quốc gia thành viên tổ chức WTO",
      "Áp đặt mức thuế nhập khẩu đồng loạt 50% đối với mọi thư điện tử thương mại gửi ra nước ngoài",
      "Tạm hoãn không áp thuế hải quan đối với bản thân các truyền dẫn điện tử xuyên biên giới"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "WTO duy trì lệnh tạm hoãn đánh thuế hải quan đối với truyền dẫn điện tử (Moratorium on Customs Duties on Electronic Transmissions) nhằm thúc đẩy thương mại số toàn cầu (vẫn cho phép áp thuế nội địa như VAT/GST theo luật mỗi nước)."
  },
  {
    "id": "tm209",
    "question": "Theo Nghị định 52/2013/NĐ-CP, vì sao các thương nhân sở hữu website TMĐT bán hàng bắt buộc phải công khai rõ Chính sách bảo vệ thông tin cá nhân của người tiêu dùng ngay trên website?",
    "options": [
      "Nhằm tối ưu hóa và cắt giảm dung lượng lưu trữ cơ sở dữ liệu đơn hàng trên máy chủ web",
      "Nhằm giúp website được miễn trừ bước yêu cầu khách hàng xác nhận đặt hàng trước khi mua",
      "Để khách biết mục đích, phạm vi, thời gian lưu trữ và quyền chỉnh sửa, hủy dữ liệu cá nhân",
      "Để các công ty quảng cáo bên thứ ba thuận tiện sao chép danh sách số điện thoại người mua"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "NĐ 52/2013 (Mục Bảo vệ thông tin cá nhân trong TMĐT) yêu cầu minh bạch mục đích, xin sự đồng ý trước khi thu thập/sử dụng và bảo đảm an toàn dữ liệu cá nhân của khách hàng."
  },
  {
    "id": "tm210",
    "question": "Theo quy định về giao kết hợp đồng điện tử (Luật GDDT & NĐ 52/2013), một thông báo 'Thu hồi đề nghị giao kết hợp đồng điện tử' chỉ có hiệu lực pháp lý khi nào?",
    "options": [
      "Vào bất kỳ thời điểm nào tùy ý, kể cả sau khi hai bên đã hoàn tất giao hàng và thanh toán",
      "Trong thời hạn tối đa 30 ngày kể từ sau khi bên được đề nghị đã bấm nút chấp nhận hợp đồng",
      "Khi bên được đề nghị nhận thông báo thu hồi trước hoặc cùng lúc nhận đề nghị giao kết đó",
      "Chỉ cần người gửi tự xóa bức thư chào hàng trong thư mục 'Đã gửi' trên máy tính cá nhân"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Tương tự nguyên tắc của Bộ luật Dân sự và Công ước Viên (CISG), thông báo hủy bỏ/thu hồi chào hàng chỉ có hiệu lực nếu đến trước hoặc cùng lúc với chào hàng."
  },
  {
    "id": "tm211",
    "question": "Theo Nghị định 52/2013/NĐ-CP, quy trình đặt hàng trực tuyến trên website TMĐT bán hàng bắt buộc phải cung cấp cơ chế gì cho khách hàng trước thời điểm bấm xác nhận gửi đề nghị giao kết hợp đồng cuối cùng?",
    "options": [
      "Tự động chốt đơn và trừ tiền tài khoản ngay khi khách vừa di chuột lướt qua ảnh sản phẩm",
      "Khóa cố định giỏ hàng và không cho phép khách hàng hủy bỏ hay chỉnh sửa lại số lượng mua",
      "Cho phép khách rà soát, sửa đổi và xác nhận lại toàn bộ thông tin đơn hàng trước khi gửi",
      "Ẩn toàn bộ chi phí vận chuyển và thuế giá trị gia tăng cho tới sau khi giao hàng thành công"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "NĐ 52/2013 quy định chức năng rà soát và xác nhận đơn hàng nhằm bảo vệ người tiêu dùng khỏi lỗi nhập liệu (input errors) khi giao dịch tự động trên website."
  },
  {
    "id": "tm212",
    "question": "Trong pháp luật Việt Nam (Luật GDDT & NĐ 130/2018), chữ ký số được xem là 'bảo đảm an toàn' và có giá trị pháp lý tương đương chữ ký tay + con dấu khi nào?",
    "options": [
      "Được tạo từ cặp khóa do chính bên mua tự sinh ngẫu nhiên trên máy tính mà không qua chứng thực CA",
      "Chỉ cần gõ đầy đủ họ tên in hoa cùng chức vụ ở cuối thư điện tử gửi từ tài khoản Gmail miễn phí",
      "Tạo khi chứng thư số CA còn hiệu lực, kiểm tra bằng khóa công khai và người ký giữ khóa bí mật",
      "Chỉ cần quét (scan) hình ảnh chữ ký tay kèm con dấu mực đỏ của công ty rồi chèn vào tệp tin PDF"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Điều 9 Nghị định 130/2018/NĐ-CP quy định chặt chẽ điều kiện bảo đảm an toàn cho chữ ký số (chứng thư số có hiệu lực do CA hợp pháp cấp + khóa bí mật do duy nhất người ký kiểm soát)."
  },
  {
    "id": "tm213",
    "question": "Cơ chế giải quyết tranh chấp tên miền thống nhất UDRP (Uniform Domain-Name Dispute-Resolution Policy) của ICANN & WIPO bảo vệ quyền lợi chủ sở hữu nhãn hiệu khi chứng minh được điều kiện nào?",
    "options": [
      "Tên miền đã được sử dụng liên tục hợp pháp suốt 20 năm nhưng đăng ký dưới đuôi quốc gia .vn",
      "Người đăng ký tên miền cư trú tại châu Á trong khi doanh nghiệp chủ nhãn hiệu đóng tại châu Âu",
      "Doanh nghiệp khiếu nại chứng minh được doanh thu hàng năm cao hơn bên đang sở hữu tên miền",
      "Tên miền trùng/gây nhầm nhãn hiệu bảo hộ, bên giữ không có quyền hợp pháp và có dụng ý xấu"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-TIKT1129"
    ],
    "explanation": "Ba tiêu chuẩn kinh điển của UDRP để thu hồi tên miền bị đầu cơ (Cybersquatting): (1) Trùng/gây nhầm lẫn với nhãn hiệu; (2) Không có quyền lợi hợp pháp; (3) Đăng ký và sử dụng với dụng ý xấu."
  },
  {
    "id": "tm214",
    "question": "Giám đốc một công ty có trụ sở chính tại Hà Nội đang đi công tác ở Tokyo (Nhật Bản), sử dụng hệ thống email có máy chủ đặt tại Singapore để gửi đề nghị giao kết hợp đồng cho đối tác có trụ sở tại TP.HCM. Nếu hai bên không có thỏa thuận khác, theo Luật GDDT VN, ĐỊA ĐIỂM GỬI và ĐỊA ĐIỂM NHẬN lần lượt là:",
    "options": [
      "Địa điểm gửi: Hà Nội · Địa điểm nhận: TP.HCM",
      "Địa điểm gửi: Tokyo (Nhật Bản) · Địa điểm nhận: Singapore",
      "Địa điểm gửi: Singapore · Địa điểm nhận: TP.HCM",
      "Địa điểm gửi: Tokyo (Nhật Bản) · Địa điểm nhận: Hà Nội"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Theo Điều 17 và Điều 19 Luật GDDT 51/2005: Địa điểm gửi/nhận là TRỤ SỞ của tổ chức (Hà Nội và TP.HCM), hoàn toàn không phụ thuộc vào nơi đi công tác (Tokyo) hay nơi đặt máy chủ email (Singapore)!"
  },
  {
    "id": "tm215",
    "question": "Công ty A gửi email chấp nhận chào hàng tới địa chỉ email giao dịch chính thức mà Công ty B đã chỉ định; thông điệp vào hộp thư đến của Công ty B lúc 14h00 ngày 10/10, nhưng đến 09h00 sáng hôm sau (11/10) nhân viên Công ty B mới mở máy tính ra đọc. Theo Điều 19 Luật GDDT, THỜI ĐIỂM NHẬN là khi nào?",
    "options": [
      "14h00 ngày 11/10 (tính tròn 24 giờ sau thời điểm Công ty A bấm nút gửi email)",
      "14h00 ngày 10/10 (thời điểm thông điệp nhập vào hệ thống thông tin Công ty B chỉ định)",
      "09h00 ngày 11/10 (thời điểm nhân viên Công ty B bật máy tính và mở email ra đọc)",
      "Chưa được tính là đã nhận nếu Công ty B chưa gửi bản thư giấy xác nhận phản hồi"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Theo Điều 19 Luật GDDT 51/2005: Khi người nhận đã chỉ định hệ thống nhận (email giao dịch chính thức), thời điểm nhận là ngay khi thông điệp nhập vào hộp thư đó (14h00 ngày 10/10), không đợi đến lúc mở đọc."
  },
  {
    "id": "tm216",
    "question": "Ông Hùng và bà Lan tự thỏa thuận chuyển nhượng một mảnh đất thổ cư bằng cách trao đổi email có đính kèm chữ ký điện tử rồi yêu cầu cơ quan chức năng công nhận giao dịch theo Luật GDDT 51/2005/QH11. Kết luận pháp lý nào đúng?",
    "options": [
      "Hợp đồng tự động có đầy đủ hiệu lực pháp lý để sang tên sổ đỏ ngay mà không cần công chứng",
      "Hợp đồng được công nhận hiệu lực hoàn toàn nếu sử dụng máy chủ email đặt tại lãnh thổ Việt Nam",
      "Hai bên chỉ cần gắn thêm biểu tượng xác nhận của Bộ Công Thương vào email là đủ sang tên sổ đỏ",
      "Không áp dụng Luật GDDT 51/2005 vì cấp giấy chứng nhận quyền sử dụng đất, BĐS thuộc loại trừ"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Điều 1 Luật GDDT 51/2005/QH11 loại trừ rõ việc cấp giấy CNQSDĐ, quyền sở hữu nhà và bất động sản khác, văn bản thừa kế, đăng ký kết hôn, quyết định ly hôn, khai sinh, khai tử, hối phiếu và giấy tờ có giá."
  },
  {
    "id": "tm217",
    "question": "Công ty thời trang X tự xây dựng website `thoitrangx.vn` chỉ để bán các sản phẩm quần áo do chính công ty sản xuất (không cho bên thứ ba mở gian hàng). Theo Nghị định 52/2013/NĐ-CP, công ty X phải làm thủ tục gì với Bộ Công Thương?",
    "options": [
      "Không cần làm thủ tục thông báo vì công ty chỉ bán hàng tự sản xuất",
      "Nộp hồ sơ xin cấp giấy phép trung gian thanh toán tại Ngân hàng Nhà nước",
      "Làm thủ tục THÔNG BÁO website TMĐT bán hàng trên cổng Bộ Công Thương",
      "Làm thủ tục ĐĂNG KÝ sàn giao dịch TMĐT cung cấp dịch vụ với Bộ Công Thương"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Website do thương nhân tự lập để bán hàng của chính mình là 'Website TMĐT bán hàng' -> bắt buộc làm thủ tục THÔNG BÁO với Bộ Công Thương (gắn biểu tượng tích xanh 'Đã thông báo')."
  },
  {
    "id": "tm218",
    "question": "Một startup xây dựng website `chohangxanh.vn` cho phép hàng trăm hợp tác xã và nông dân tự mở gian hàng, đăng bán nông sản trực tiếp cho người mua và startup thu phí duy trì gian hàng. Theo Nghị định 52/2013/NĐ-CP, startup này phải làm thủ tục gì với Bộ Công Thương?",
    "options": [
      "Làm thủ tục ĐĂNG KÝ website cung cấp dịch vụ TMĐT với Bộ Công Thương",
      "Chỉ cần hoàn tất đăng ký tên miền quốc gia .vn với VNNIC là được chạy",
      "Hoạt động nông sản không thuộc phạm vi điều chỉnh của NĐ 52/2013/NĐ-CP",
      "Chỉ cần làm thủ tục Thông báo website TMĐT bán hàng thông thường là đủ"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Website cho phép các thương nhân/cá nhân khác (không phải chủ website) mở gian hàng bán hàng hóa là Sàn giao dịch TMĐT (Website cung cấp dịch vụ TMĐT) -> bắt buộc ĐĂNG KÝ với Bộ Công Thương (logo đỏ)."
  },
  {
    "id": "tm219",
    "question": "Trong vụ tranh chấp hợp đồng mua bán hàng hóa B2B, Công ty B cho rằng hợp đồng ký kết qua hệ thống đặt hàng điện tử không có bản giấy đóng dấu đỏ nên 'vô hiệu, không có giá trị pháp lý'. Lập luận này của Công ty B đúng hay sai theo Luật GDDT?",
    "options": [
      "SAI — theo Điều 11 và 34 Luật GDDT, hợp đồng không bị phủ nhận giá trị chỉ vì ở dạng dữ liệu",
      "ĐÚNG — hợp đồng điện tử chỉ mang giá trị tham khảo nội bộ, không có hiệu lực ràng buộc nghĩa vụ",
      "ĐÚNG — mọi hợp đồng thương mại B2B tại Việt Nam đều bắt buộc in bản giấy đóng dấu mới hiệu lực",
      "SAI — nhưng hợp đồng điện tử chỉ được công nhận hiệu lực khi tổng giá trị dưới 1 triệu đồng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Điều 11 và Điều 34 Luật GDDT 51/2005 khẳng định rõ giá trị pháp lý của hợp đồng điện tử không thể bị phủ nhận chỉ vì nó được thể hiện dưới dạng thông điệp dữ liệu."
  },
  {
    "id": "tm220",
    "question": "Một cá nhân phát hiện một thương hiệu trà sữa nổi tiếng ở nước ngoài sắp mở chuỗi tại Việt Nam nên nhanh tay đăng ký sẵn tên miền trùng nhãn hiệu đó rồi chào bán lại cho hãng với giá 2 tỷ đồng (không hề kinh doanh liên quan). Hãng trà sữa có thể dựa vào cơ chế quốc tế nào để đòi lại tên miền?",
    "options": [
      "Chấp nhận đàm phán trả 2 tỷ đồng vì pháp luật quốc tế chưa có cơ chế xử lý tranh chấp tên miền",
      "Khởi kiện theo chính sách UDRP tại WIPO để chứng minh hành vi đầu cơ tên miền dụng ý xấu",
      "Gửi đơn khiếu nại tranh chấp tên miền lên hệ thống thanh toán bù trừ điện tử tự động ACH",
      "Gửi yêu cầu tới mạng viễn thông SWIFT để phong tỏa tên miền và tài khoản email người đăng ký"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Đăng ký tên miền trùng nhãn hiệu nổi tiếng chỉ để đòi tiền chuộc là bằng chứng rõ ràng về dụng ý xấu (Bad Faith) trong Cybersquatting -> đủ cả 3 tiêu chuẩn UDRP để WIPO ra phán quyết thu hồi/chuyển giao tên miền."
  },
  {
    "id": "tm221",
    "question": "Một website bán mỹ phẩm thu thập số điện thoại, địa chỉ nhà và email của 20.000 khách hàng khi họ đặt mua hàng. Sau đó chủ website bán toàn bộ danh sách này cho một công ty bất động sản gọi điện chào bán đất mà không hề xin phép khách hàng. Hành vi này vi phạm quy định cốt lõi nào trong NĐ 52/2013/NĐ-CP?",
    "options": [
      "Vi phạm nghĩa vụ bảo vệ thông tin cá nhân khi chia sẻ sai mục đích mà chưa được khách đồng ý",
      "Không vi phạm quy định pháp luật nào vì khách hàng đã tự nguyện nhập thông tin lúc đặt hàng",
      "Vi phạm quy chuẩn kỹ thuật về thiết lập bảng mã tiếng Việt UTF-8 trong cơ sở dữ liệu MySQL",
      "Vi phạm quy định bắt buộc về tối ưu tốc độ tải trang chủ website thương mại điện tử dưới 3 giây"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Nghị định 52/2013 (và Luật Bảo vệ quyền lợi NTD, NĐ 13/2023 về bảo vệ dữ liệu cá nhân) nghiêm cấm mua bán, chuyển giao thông tin cá nhân khách hàng cho bên thứ ba khi chưa có sự đồng ý rõ ràng."
  },
  {
    "id": "tm222",
    "question": "Ông Tùng gửi email đề nghị bán lô hàng giá ưu đãi cho đối tác lúc 08h00 sáng; nhưng lúc 08h02 ông phát hiện gõ nhầm thiếu một số 0 (từ 500 triệu thành 50 triệu). Nếu hệ thống email công ty đối tác đang bảo trì nên email chào hàng chưa vào hộp thư đến cho tới 08h15, còn ông Tùng gọi điện trực tiếp báo hủy đề nghị cho giám đốc đối tác lúc 08h05, thì việc thu hồi đề nghị có hiệu lực không?",
    "options": [
      "KHÔNG có hiệu lực — vì Luật GDDT nghiêm cấm dùng cuộc gọi điện thoại để báo thu hồi đề nghị",
      "KHÔNG có hiệu lực — vì đã bấm gửi lúc 08h00 nên bên chào hàng không bao giờ được phép rút lại",
      "CÓ hiệu lực — vì thông báo thu hồi (08h05) đến trước khi đối tác nhận email đề nghị (08h15)",
      "CÓ hiệu lực thu hồi — nhưng ông Tùng vẫn bắt buộc phải giao bán toàn bộ lô hàng giá 50 triệu"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Theo nguyên tắc thu hồi đề nghị giao kết hợp đồng: thông báo thu hồi có hiệu lực nếu đến TRƯỚC hoặc CÙNG LÚC bên được đề nghị nhận được đề nghị giao kết (08h05 < 08h15)."
  },
  {
    "id": "tm223",
    "question": "Một doanh nghiệp lập website bán đồ gia dụng nhưng trên toàn bộ website KHÔNG công bố tên công ty, địa chỉ trụ sở, mã số thuế, số điện thoại liên hệ, giá bán niêm yết và chính sách đổi trả, đồng thời chưa thông báo với Bộ Công Thương. Rủi ro pháp lý trực tiếp là gì?",
    "options": [
      "Không gặp rủi ro pháp lý nào miễn là website bán hàng đã được cài đặt chứng chỉ bảo mật HTTPS",
      "Cơ quan quản lý nhà nước chỉ gửi văn bản nhắc nhở nếu phát sinh đơn hàng từ khách nước ngoài",
      "Doanh nghiệp chỉ bị coi là vi phạm quy định thương mại điện tử nếu doanh thu vượt 100 tỷ đồng",
      "Vi phạm nghĩa vụ lập website TMĐT bán hàng theo NĐ 52/2013/NĐ-CP và bị xử phạt hành chính"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "NĐ 52/2013 quy định bắt buộc website TMĐT bán hàng phải thông báo với Bộ Công Thương và công khai minh bạch thông tin chủ sở hữu, hàng hóa, giá cả, điều kiện giao dịch chung, vận chuyển, thanh toán và bảo mật."
  },
  {
    "id": "tm224",
    "question": "Một cá nhân tự soạn thảo bản di chúc phân chia tài sản trên máy tính, ký bằng chữ ký số cá nhân rồi gửi email lưu trên hộp thư của con cái và yêu cầu công nhận di chúc có giá trị pháp lý theo Luật Giao dịch điện tử 51/2005/QH11. Phán quyết chuẩn là gì?",
    "options": [
      "Di chúc điện tử này chỉ có giá trị pháp lý nếu được ký qua giao thức thanh toán SET",
      "Không thuộc phạm vi Luật GDDT 51/2005 vì Điều 1 loại trừ rõ các văn bản về thừa kế",
      "Di chúc chỉ có hiệu lực nếu được gửi qua sàn giao dịch TMĐT đã đăng ký Bộ Công Thương",
      "Di chúc điện tử này có giá trị pháp lý tuyệt đối tương đương bản di chúc có công chứng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Văn bản về thừa kế (di chúc) là một trong các trường hợp loại trừ đặc thù được nêu đích danh tại Điều 1 Luật Giao dịch điện tử 51/2005/QH11."
  },
  {
    "id": "tm225",
    "question": "Một công ty phần mềm bán bản quyền sách điện tử (e-book) trực tuyến bị một website lậu sao chép toàn bộ nội dung PDF rồi đăng tải công khai cho người dùng tải miễn phí để thu tiền quảng cáo. Website lậu này đã xâm phạm trực tiếp quyền pháp lý nào trong TMĐT?",
    "options": [
      "Vi phạm nguyên tắc trung lập về thuế TMĐT của tổ chức OECD",
      "Vi phạm quy định về thời điểm gửi nhận thông điệp dữ liệu",
      "Xâm phạm quyền sở hữu trí tuệ, cụ thể là quyền tác giả số",
      "Vi phạm tiêu chuẩn bảo mật dữ liệu thẻ thanh toán PCI-DSS"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Sao chép, phân phối lại sản phẩm số (e-book, phần mềm, nhạc, phim) mà không được phép của chủ sở hữu là hành vi xâm phạm bản quyền tác giả (Copyright) trong môi trường số."
  },
  {
    "id": "tm226",
    "question": "Trên một website bán lẻ tự động, khách hàng định đặt mua 1 chiếc máy lọc không khí nhưng gõ nhầm thành 100 chiếc; website KHÔNG hề có bước hiển thị tóm tắt cho khách rà soát, sửa lỗi mà tự động chốt đơn ngay lập tức. Theo pháp luật về giao kết HĐĐT, tình huống này nhấn mạnh nghĩa vụ nào của thương nhân?",
    "options": [
      "Phải cung cấp cơ chế cho khách rà soát, sửa lỗi nhập liệu và xác nhận lại thông tin trước khi đặt hàng",
      "Thương nhân có quyền tự động nhân đôi số lượng sản phẩm trong giỏ hàng nhằm tối ưu hóa doanh thu",
      "Website bán lẻ trực tuyến chỉ có nghĩa vụ hiển thị tổng số tiền thanh toán sau khi đã giao hàng",
      "Khách hàng phải chịu 100% trách nhiệm pháp lý nhận mua đủ 100 chiếc máy trong mọi tình huống lỗi"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU",
      "SLIDE-TIKT1129"
    ],
    "explanation": "Cả Luật mẫu UNCITRAL và Nghị định 52/2013/NĐ-CP đều bảo vệ người dùng trước lỗi nhập liệu (Input Error) bằng cách bắt buộc website có bước rà soát – sửa lỗi – xác nhận rõ ràng trước khi hoàn tất đơn hàng."
  }
];

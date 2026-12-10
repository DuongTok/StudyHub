// Ngân hàng câu hỏi chuẩn hóa môn Hệ thống thương mại điện tử (TIKT1129 — K66 NEU)
// Kiểm toán 100% theo Đề cương K66, Slide 1132-TMDT-can-ban (236 trang), Đề thi 26/11/2021 và Luật GDDT/NĐ 52.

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
    "id": "DUONG-DOCX",
    "name": "Bộ đề file Word 'câu hỏi' (Duong_1 – Duong_5)",
    "short": "Đề Duong (DOCX)",
    "desc": "192 câu hỏi kiểm toán 100% từ file Word 'câu hỏi.docx' chia đều thành 5 đề không trùng lặp Duong_1 đến Duong_5 (tm367–tm558).",
    "durationMin": 35
  },
  {
    "id": "LMS-NEU",
    "name": "Bộ đề mẫu LMS NEU (Song ngữ & Tình huống)",
    "short": "LMS NEU",
    "desc": "140 câu hỏi trắc nghiệm song ngữ, tình huống doanh nghiệp, tính toán RSA/CTR/CPA và đề mẫu chuẩn LMS NEU (tm227–tm366).",
    "durationMin": 30
  },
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

window.SUBJECT_DATA['he-thong-tmdt'].searchPlaceholder = 'Tìm kiếm (VD: MSDP, chữ ký số, SET, WordPress, NĐ 52, Điều 19...)...';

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
      "Giá cả, Kênh phân phối và Hoạt động xúc tiến bán hàng",
      "Sản phẩm, Quy trình giao dịch và Đại lý phân phối",
      "Người mua, Người bán và Cơ quan quản lý nhà nước",
      "Phần cứng máy chủ, Đường truyền Internet và Hệ quản trị cơ sở dữ liệu"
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
      "Doanh nghiệp chuyên sản xuất vật liệu xây dựng kinh doanh trên sàn B2B",
      "Doanh nghiệp chỉ hoạt động trực tuyến, không có cửa hàng vật lý",
      "Doanh nghiệp chỉ kinh doanh theo phương thức truyền thống tại cửa hàng"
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
      "Pure-play (Doanh nghiệp ảo hoàn toàn)",
      "Brick-and-mortar (Truyền thống thuần túy)",
      "Drop-shipping thuần túy",
      "Click-and-mortar (Trực tuyến & vật lý)"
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
      "Mọi sản phẩm trên Internet đều có giá bán giống hệt nhau trên toàn thế giới",
      "Mọi website TMĐT đều sử dụng chung bộ giao thức kỹ thuật TCP/IP và HTTP",
      "Website có thể truyền tải đồng thời văn bản, hình ảnh, âm thanh và video",
      "Thị trường TMĐT hiện diện mọi lúc, mọi nơi, không giới hạn không gian"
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
      "E-Commerce có phạm vi rộng hơn E-Business vì bao gồm cả giao dịch tiền mặt tại cửa hàng",
      "E-Business chỉ áp dụng cho giao dịch B2C, còn E-Commerce chỉ áp dụng cho B2B",
      "E-Commerce và E-Business là hai khái niệm hoàn toàn đồng nhất, không có sự khác biệt",
      "E-Business rộng hơn E-Commerce, gồm cả mua bán trực tuyến và quy trình nội bộ số hóa"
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
      "Bắt buộc hai bên mua và bán phải gặp mặt trực tiếp để xác nhận đơn hàng",
      "Loại bỏ hoàn toàn vai trò của người bán vì máy tính tự sản xuất hàng hóa",
      "Không cần sự tham gia của hệ thống ngân hàng hay đơn vị vận chuyển",
      "Có thêm bên thứ ba (nhà mạng, thanh toán, CA) ngoài người mua và bán"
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
      "Ngừng hoàn toàn việc sử dụng cổng thanh toán điện tử và đơn vị chuyển phát",
      "Nhà sản xuất bán trực tiếp cho người tiêu dùng, cắt bớt khâu trung gian",
      "Tăng thêm nhiều tầng đại lý vật lý để phủ sóng khắp các tỉnh thành",
      "Buộc mọi doanh nghiệp phải chuyển từ bán lẻ B2C sang bán buôn B2B"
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
      "Sàn dọc chỉ phục vụ khách hàng cá nhân B2C, còn sàn ngang phục vụ doanh nghiệp B2B",
      "Sàn dọc giao dịch hàng hóa số hóa, còn sàn ngang chỉ giao dịch hàng hóa vật lý",
      "Sàn dọc do Chính phủ quản lý, còn sàn ngang do tư nhân điều hành",
      "Sàn dọc chuyên sâu một ngành cụ thể; sàn ngang cung cấp hàng dùng chung đa ngành"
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
      "Giới hạn số lượng người bán được phép tham gia vào cùng một thị trường trực tuyến",
      "Giảm chi phí thu thập, xử lý thông tin và tăng tính minh bạch về giá trên thị trường",
      "Làm tăng chi phí tìm kiếm thông tin khiến người tiêu dùng khó so sánh giá giữa các nhà cung cấp",
      "Buộc tất cả website phải sử dụng một giao diện đồ họa giống nhau hoàn toàn"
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
      "Mức 4 cho thanh toán lệ phí và nhận kết quả trực tuyến/bưu điện, Mức 3 thì không",
      "Mức độ 3 chỉ cho phép xem thông tin, còn Mức độ 4 mới cho phép tải biểu mẫu về máy",
      "Mức độ 3 dành cho công dân (G2C), còn Mức độ 4 chỉ dành cho doanh nghiệp (G2B)",
      "Mức độ 4 yêu cầu người dân phải có chữ ký tay công chứng trước khi gửi hồ sơ"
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
      "Chỉ áp dụng được cho giao dịch bán lẻ giá trị nhỏ dưới 1 triệu đồng",
      "Tạo cạnh tranh báo giá giữa nhà cung cấp, giảm chi phí và thời gian đặt hàng",
      "Bắt buộc bên mua phải nhập hàng duy nhất từ một nhà cung cấp độc quyền cố định",
      "Loại bỏ nhu cầu kiểm tra chất lượng hàng hóa đầu vào của doanh nghiệp"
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
      "Các tiêu chuẩn an ninh, bảo mật và độ tin cậy hệ thống vẫn đang liên tục phải cập nhật",
      "Khó khăn khi tích hợp phần mềm TMĐT mới với hệ thống cơ sở dữ liệu cũ của doanh nghiệp",
      "Băng thông viễn thông và tốc độ đường truyền Internet chưa đồng đều ở một số khu vực",
      "Thói quen xem hàng trực tiếp và tâm lý e ngại thanh toán trước của người tiêu dùng"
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
      "Cho phép doanh nghiệp độc quyền khóa chặt khách hàng bằng định dạng phần cứng riêng",
      "Ngăn chặn hoàn toàn mọi hình thức tấn công mạng và mã độc trên Internet",
      "Giảm chi phí gia nhập thị trường và tìm kiếm nhờ mọi hệ thống tương thích nhau",
      "Đảm bảo mọi quốc gia trên thế giới áp dụng chung một mức thuế suất giá trị gia tăng"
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
      "Extranet mở rộng cho đối tác bên ngoài; Intranet chỉ dành cho nội bộ",
      "Extranet không sử dụng giao thức TCP/IP còn Intranet bắt buộc dùng TCP/IP",
      "Extranet là mạng mở công khai ai cũng vào được không cần mật khẩu",
      "Intranet chỉ dùng cho giao dịch C2C còn Extranet chỉ dùng cho G2C"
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
      "Cá nhân hóa là cho khách tự chọn màu áo, còn Tùy biến là gửi email hàng loạt giống nhau",
      "Cá nhân hóa chỉ dùng trong B2B, còn Tùy biến chỉ dùng trong G2C",
      "Cá nhân hóa điều chỉnh thông điệp theo cá nhân; Tùy biến thay đổi sản phẩm theo yêu cầu",
      "Hai khái niệm này đều có nghĩa là ẩn danh thông tin khách hàng khi mua sắm"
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
      "Đảm bảo mọi doanh nghiệp TMĐT đều chắc chắn có lãi ngay trong năm đầu tiên",
      "Công nhận giá trị pháp lý giao dịch điện tử, chữ ký số và giải quyết tranh chấp",
      "Loại bỏ nhu cầu sử dụng tường lửa và phần mềm mã hóa dữ liệu",
      "Thay thế hoàn toàn chức năng định tuyến gói tin của hạ tầng viễn thông Internet"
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
      "Giao dịch B2C không được phép sử dụng dịch vụ của các hãng chuyển phát thứ ba",
      "Đơn hàng nhỏ lẻ, giao phân tán nhiều địa chỉ, tỷ lệ COD và hoàn hàng cao",
      "Các công ty B2C không thể xây dựng website có chức năng giỏ hàng trực tuyến",
      "Khách hàng B2C không bao giờ mua hàng hóa vật lý mà chỉ mua phần mềm số"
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
      "Giai đoạn khởi tạo trang web tĩnh",
      "Kinh doanh cộng tác (c-Business)",
      "TMĐT bán lẻ C2C",
      "TMĐT thông tin (i-Commerce)"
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
      "Đấu giá ngược (Reverse Auction) trong B2B",
      "Đấu giá xuôi (Forward Auction) trong mô hình C2C",
      "Mô hình tiếp thị liên kết Affiliate",
      "Mô hình bán lẻ trực tuyến B2C"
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
      "Click-and-mortar (Trực tuyến và vật lý)",
      "Brick-and-mortar (Truyền thống hoàn toàn)",
      "C2C (Người tiêu dùng với người tiêu dùng)",
      "Pure-play (Doanh nghiệp ảo hoàn toàn)"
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
      "Mạng nội bộ Intranet và Bảo mật tường lửa",
      "Chuẩn chung toàn cầu (Universal Standards) và Giảm trung gian",
      "Bán buôn B2B và Đấu giá ngược C2B",
      "Tương tác hai chiều (Interactivity) và Cá nhân hóa"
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
      "Hợp đồng thiết lập dưới dạng thông điệp dữ liệu theo quy định pháp luật",
      "Mọi cuộc gọi điện thoại thỏa thuận miệng giữa người mua và người bán",
      "Hợp đồng bản giấy được in ra từ máy tính rồi ký tay trực tiếp giữa hai bên",
      "Hợp đồng chỉ áp dụng cho việc mua bán thiết bị điện tử và phần mềm máy tính"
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
      "Trao đổi dữ liệu tự động giữa các máy tính theo định dạng chuẩn hóa",
      "Giao thức mã hóa đường truyền giữa trình duyệt web và máy chủ web",
      "Hệ thống thanh toán trực tuyến bằng thẻ tín dụng dành cho khách hàng cá nhân B2C",
      "Phần mềm thiết kế giao diện website bán hàng mã nguồn mở"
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
      "Thẻ tín dụng (Credit Card)",
      "Thẻ ghi nợ (Debit Card)",
      "Thẻ trả trước (Prepaid Card)",
      "Thẻ tính phí (Charge Card)"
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
      "Chỉ sử dụng được tại máy ATM, không thể thanh toán trực tuyến",
      "Không cần bất kỳ ngân hàng hay tổ chức tài chính nào phát hành",
      "Gắn chip vi xử lý lưu trữ dữ liệu lớn và hỗ trợ mã hóa bảo mật",
      "Được làm hoàn toàn bằng giấy để tránh bị từ hóa"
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
      "ACH",
      "CHIPS",
      "SWIFT",
      "FEDWIRE"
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
      "Vì hàm băm cho phép giải mã ngược lại thành văn bản gốc nhanh hơn AES",
      "Vì mã hóa bất đối xứng chậm nên băm ngắn giúp ký nhanh và đảm bảo tính toàn vẹn",
      "Vì Luật Giao dịch điện tử cấm mã hóa trực tiếp tệp đính kèm có dung lượng dưới 1 MB",
      "Vì thuật toán mã hóa khóa công khai không thể mã hóa được văn bản tiếng Việt"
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
      "Internet công cộng tự thân an toàn tuyệt đối hơn mạng riêng VAN mà không cần mã hóa",
      "Web-EDI không cần sử dụng bất kỳ tiêu chuẩn định dạng dữ liệu nào",
      "Chi phí triển khai rẻ, dùng chuẩn mở Internet giúp cả doanh nghiệp SME tham gia",
      "Mạng VAN bị cấm sử dụng trong thương mại quốc tế từ năm 2000"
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
      "Phí giao dịch thấp, hợp đơn hàng giá trị lớn và quy trình kế toán",
      "Tiền được rút ra dưới dạng tiền mặt ngay tại máy tính của người bán",
      "Cho phép giao dịch hoàn toàn ẩn danh mà không cần tài khoản ngân hàng",
      "Không cần chữ ký số hay bất kỳ bước xác thực ngân hàng nào"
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
      "Bắt buộc phải qua kiểm duyệt thủ công của 3 ngân hàng trung gian",
      "Chi phí giao dịch cực thấp và hỗ trợ tính ẩn danh như tiền mặt truyền thống",
      "Chỉ sử dụng được cho các giao dịch B2B có giá trị từ 100 triệu đồng trở lên",
      "Cho phép người mua trả góp khoản tiền nhỏ trong vòng 12 tháng"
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
      "Trực tiếp sản xuất và giao hàng hóa vật lý từ kho tới nhà khách hàng",
      "Cầu nối chuyển dữ liệu thanh toán mã hóa từ web tới ngân hàng xác thực",
      "Phát hành thẻ tín dụng và cấp hạn mức vay tiêu dùng cho từng cá nhân",
      "Thiết kế giao diện trang chủ và chạy quảng cáo Google Ads cho người bán"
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
      "Ngân hàng phát hành chỉ xử lý thẻ nội địa; Ngân hàng thanh toán chỉ xử lý tiền mặt",
      "NH phát hành cấp thẻ cho người mua; NH thanh toán nhận quyết toán cho người bán",
      "Ngân hàng phát hành thuộc về người bán; Ngân hàng thanh toán thuộc về người mua",
      "Hai ngân hàng này bắt buộc luôn phải là cùng một ngân hàng duy nhất"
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
      "Có quyền tự ý sửa đổi giá bán trong hợp đồng mà không cần hỏi hai bên",
      "Chỉ xuất hiện khi giá trị hợp đồng vượt quá 1 tỷ đồng",
      "Là bên chịu trách nhiệm trực tiếp giao hàng nếu người bán phá sản",
      "Không tham gia mua bán, chỉ hỗ trợ truyền gửi, lưu trữ và chứng thực"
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
      "Vì COD giúp chuyển tiền ngay lập tức vào tài khoản người bán trước khi đóng gói hàng",
      "Giảm lo ngại lừa đảo, hàng kém chất lượng và lộ thông tin thẻ khi chưa tin người bán",
      "Vì pháp luật Việt Nam cấm thanh toán trực tuyến bằng thẻ ngân hàng trên sàn TMĐT",
      "Giúp người bán giảm 100% chi phí hoàn hàng và không bao giờ bị khách từ chối nhận hàng"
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
      "Tự băm thông điệp nhận được (H2) và đối chiếu H1 giải mã từ chữ ký",
      "Giải mã phong bì số bằng Khóa công khai của chính người nhận",
      "Kiểm tra xem dung lượng file có lớn hơn 100 KB hay không",
      "Gọi điện thoại đọc lại toàn bộ nội dung văn bản cho người gửi nghe"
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
      "Không phải nhập lại số thẻ nhiều lần và hạn chế lộ thông tin thẻ cho web bán",
      "Thay thế hoàn toàn chức năng của Ngân hàng Nhà nước trong việc phát hành tiền",
      "Cho phép thanh toán ngay cả khi không có kết nối Internet hay điện thoại",
      "Tự động miễn mọi loại thuế giá trị gia tăng cho mọi đơn hàng mua sắm"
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
      "Chữ ký điện tử luôn bắt buộc phải dùng cặp khóa RSA do CA cấp",
      "Chữ ký số là một dạng của chữ ký điện tử, dùng công nghệ mã hóa bất đối xứng (PKI)",
      "Chữ ký số và chữ ký điện tử là hai khái niệm hoàn toàn tách biệt, không liên quan nhau",
      "Chữ ký điện tử chỉ là hình ảnh chữ ký tay scan lên Word và có độ bảo mật cao hơn chữ ký số"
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
      "Cơ chế giữ tiền trung gian (Escrow) không bao giờ giải ngân tiền cho người bán",
      "Tiền sang tài khoản người bán ngay nên người mua chịu rủi ro nếu không nhận hàng",
      "Chuyển khoản ngân hàng không thể thực hiện được với các đơn hàng dưới 5 triệu đồng",
      "Chuyển khoản ngân hàng yêu cầu người mua phải có thẻ American Express"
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
      "Tự động hóa giao dịch chuẩn hóa quy mô lớn 24/7 không cần đàm phán thủ công",
      "Loại bỏ hoàn toàn nhu cầu quản lý tồn kho và xuất hóa đơn",
      "Không chịu sự điều chỉnh của Luật Giao dịch điện tử và Luật Bảo vệ người tiêu dùng",
      "Cho phép từng khách hàng lẻ tự do sửa đổi toàn bộ điều khoản pháp lý của công ty"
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
      "Người bán bắt buộc phải lưu giữ bản photocopy chứng minh thư giấy của mọi khách hàng",
      "Rủi ro hoàn tiền (Chargeback) khi thẻ bị đánh cắp và chủ thẻ đòi lại sau giao hàng",
      "Ngân hàng phát hành không bao giờ cho phép người bán rút tiền về tài khoản công ty",
      "Thẻ tín dụng chỉ thanh toán được vào giờ hành chính từ thứ Hai đến thứ Sáu"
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
      "Dùng Khóa công khai của A mã hóa H(M); sau đó dùng Khóa bí mật của B mã hóa toàn bộ",
      "Dùng Khóa công khai của B mã hóa H(M); sau đó dùng Khóa bí mật của A mã hóa toàn bộ",
      "Dùng Khóa bí mật của A mã hóa H(M); sau đó dùng Khóa công khai của B mã hóa toàn bộ",
      "Chỉ dùng Khóa bí mật của A mã hóa M rồi gửi công khai không cần hàm băm"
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
      "Dùng Khóa công khai của B mở phong bì số, rồi dùng Khóa bí mật của A để giải mã chữ ký",
      "Dùng Khóa công khai của A mở phong bì số trước, rồi dùng Khóa bí mật của B kiểm tra chữ ký",
      "Tự băm phong bì số trước khi mở rồi so sánh với Khóa công khai của CA",
      "Dùng Khóa bí mật của B mở phong bì số, rồi dùng Khóa công khai của A kiểm tra chữ ký số"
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
      "Hợp đồng tự động biến mất khỏi máy tính của B trước khi mở",
      "B vẫn thấy H1 bằng H2 vì tin tặc chỉ sửa đúng 1 chữ số",
      "Chữ ký số tự động cập nhật theo con số 900 triệu nên B không thể phát hiện ra",
      "Bản băm H2 từ hợp đồng bị sửa sẽ khác H1 giải mã từ chữ ký nên B phát hiện ra"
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
      "Chuyển tiền liên ngân hàng SWIFT",
      "Tiền mặt điện tử (E-Cash)",
      "Thẻ tính phí quốc tế Charge Card",
      "Séc điện tử B2B (E-Check)"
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
      "Thẻ trả trước mua game (Prepaid Card)",
      "Tiền mặt khi giao hàng (COD)",
      "Séc điện tử (E-Check) qua mạng ACH",
      "Thanh toán qua tin nhắn SMS đầu số"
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
      "Ví điện tử nội địa không liên kết quốc tế",
      "Mạng chuyển tiền quốc tế SWIFT",
      "ACH (Automated Clearing House)",
      "Tiền mặt điện tử E-Cash"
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
      "Khoản nợ tự động được xóa bỏ nếu chủ thẻ mua hàng trên website TMĐT",
      "Ngân hàng tự động chuyển sang chế độ trừ dần vào thẻ ghi nợ của người bán",
      "Được tự do trả tối thiểu 5% (2 triệu) giống thẻ tín dụng Visa/MasterCard",
      "Không được trả góp; chủ thẻ Charge Card bắt buộc thanh toán đủ 40 triệu"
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
      "Pha Xác thực giao dịch (Authorization)",
      "Pha Quyết toán / Bù trừ cuối ngày (Settlement)",
      "Pha Giao hàng của đơn vị vận chuyển",
      "Pha Gửi sao kê cuối tháng cho chủ thẻ"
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
      "Không hiển thị điều khoản trên web mà chỉ gửi qua bưu điện sau khi khách đã bay xong",
      "Cơ chế Click-wrap: bắt buộc tích chọn đồng ý điều khoản trước khi thanh toán",
      "Yêu cầu khách gửi bản fax giấy trước mỗi lần mua vé online",
      "Cơ chế Browse-wrap: chỉ đặt một dòng chữ nhỏ dẫn link điều khoản ở góc cuối trang chủ"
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
      "Giao dịch thành công và khách hàng trả đủ 8 triệu vào cuối tháng như Charge Card",
      "Giao dịch vẫn thành công và ngân hàng tự động cho vay thấu chi không lãi suất 5 triệu",
      "Website tự động giảm giá sản phẩm xuống còn 3 triệu đồng",
      "Giao dịch bị từ chối vì thẻ ghi nợ chỉ chi tiêu trong phạm vi số dư tài khoản"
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
      "Ảnh chụp màn hình chữ ký tay dán vào cuối file Word",
      "Sử dụng giao thức nén file ZIP có đặt mật khẩu đơn giản",
      "Chữ ký số gắn Chứng thư số hợp lệ do tổ chức CA cấp",
      "Đổi phông chữ tiêu đề email sang màu đỏ đậm"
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
      "Bắt buộc toàn bộ khách hàng chuyển khoản thẳng vào tài khoản cá nhân của người bán trước 100%",
      "Chỉ cho phép thanh toán tiền mặt COD không thu phí vận chuyển",
      "Tắt hoàn toàn tính năng thanh toán trên sàn và để hai bên tự gặp nhau trả tiền",
      "Thanh toán qua cơ chế giữ tiền trung gian (Escrow), giải ngân sau khi giao hàng thành công"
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
      "Content (Nội dung) – Click (Lượt nhấp) – Cookie – Conversion (Chuyển đổi)",
      "Company (Công ty) – Cash (Tiền mặt) – Channel (Kênh) – Control (Kiểm soát)",
      "Commerce (Thương mại) – Credit (Tín dụng) – Cloud (Đám mây) – Cyber (Không gian mạng)",
      "Customer Value (Giá trị) – Cost (Chi phí) – Convenience (Tiện lợi) – Communication"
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
      "Khách hàng chủ động đăng ký hoặc đồng ý trước khi doanh nghiệp gửi email tiếp thị tới họ",
      "Gửi email ẩn danh không ghi rõ địa chỉ người gửi để tránh bị lọc thư rác",
      "Chỉ gửi email cho khách hàng cũ đã từng khiếu nại sản phẩm",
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
      "Bán chéo sản phẩm/dịch vụ liên quan (Cross-selling)",
      "Tiếp thị lan truyền (Viral Marketing)",
      "Nghiên cứu thị trường thứ cấp"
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
      "Mua vị trí quảng cáo trả tiền theo từng lượt nhấp chuột (PPC) trên Google Ads",
      "Tối ưu hóa tốc độ giao hàng của đối tác logistics chặng cuối",
      "Gửi hàng loạt tin nhắn SMS quảng cáo tự động tới số điện thoại khách hàng",
      "Tối ưu hóa website để nâng thứ hạng hiển thị tự nhiên trên công cụ tìm kiếm"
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
      "Strategy – Structure – System – Staff – Style",
      "Search (Tìm kiếm) – Share (Chia sẻ) – Security (An ninh) – Speed (Tốc độ) – Scale (Quy mô)",
      "Site – Server – Software – Support – Sales",
      "Sell (Bán) – Serve (Phục vụ) – Speak (Giao tiếp) – Save (Tiết kiệm) – Sizzle (Thương hiệu)"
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
      "Tiếp thị lan truyền (Viral)",
      "Tiếp thị tìm kiếm trả phí (PPC)",
      "Nghiên cứu dữ liệu thứ cấp",
      "Quảng cáo Pop-up bắt buộc"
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
      "SEO bao gồm cả SEM và quảng cáo truyền hình truyền thống",
      "SEM rộng hơn SEO, bao gồm cả tìm kiếm tự nhiên (SEO) và quảng cáo trả phí (PPC)",
      "SEO mang lại lưu lượng truy cập tức thì ngay trong 5 phút đầu tiên, còn SEM mất 6–12 tháng",
      "SEM chỉ áp dụng cho mạng xã hội Facebook, còn SEO chỉ áp dụng cho Google"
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
      "CPA không cần đo lường hay gắn mã theo dõi chuyển đổi trên website",
      "CPA có đơn giá trên mỗi hành động luôn thấp hơn 100 đồng",
      "CPA bắt buộc công cụ tìm kiếm phải hiển thị quảng cáo miễn phí trọn đời",
      "Chỉ trả tiền khi người dùng hoàn thành hành động mục tiêu cụ thể"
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
      "Chi phí mua banner trên báo điện tử rẻ hơn chi phí gửi email",
      "Người dùng có xu hướng vô thức bỏ qua các khung quảng cáo banner",
      "Website bị lỗi phông chữ khiến hình ảnh banner không thể tải được",
      "Khách hàng chỉ bấm vào banner mà không bao giờ đọc nội dung bài viết"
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
      "Giảm chi phí, thời gian, tiếp cận rộng và tự động ghi nhận dữ liệu thực tế",
      "Đảm bảo 100% người trả lời khảo sát trực tuyến đều trung thực tuyệt đối",
      "Loại bỏ hoàn toàn sai lệch chọn mẫu (vì ai cũng sử dụng Internet giống nhau)",
      "Không cần thiết kế bảng câu hỏi hay xác định mục tiêu nghiên cứu"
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
      "Cross-selling bán sản phẩm kèm theo; Up-selling gợi ý phiên bản cao cấp hơn",
      "Hai khái niệm này hoàn toàn giống nhau và đều thuộc quảng cáo Pop-up",
      "Cross-selling chỉ dành cho khách hàng mới; Up-selling chỉ dành cho doanh nghiệp B2B",
      "Up-selling là giảm giá 50% sản phẩm tồn kho; Cross-selling là tặng hàng miễn phí"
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
      "Vì công cụ tìm kiếm Google bắt buộc website phải có đủ 7 trang con",
      "Vì 3P mới chỉ dùng để tính thuế thu nhập doanh nghiệp cuối năm",
      "Vì 4P truyền thống không có yếu tố Giá cả (Price) và Sản phẩm (Product)",
      "Vì mua online không tiếp xúc trực tiếp nên 3P mới quyết định niềm tin"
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
      "Vì Opt-out chỉ gửi được cho tối đa 5 địa chỉ email mỗi ngày",
      "Vì hình thức Opt-out có chi phí gửi mỗi bức thư cao gấp 100 lần Opt-in",
      "Dễ bị đánh dấu Spam, giảm uy tín, bị chặn tên miền và vi phạm luật",
      "Vì trình duyệt web không cho phép hiển thị hình ảnh trong email Opt-out"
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
      "Dữ liệu sơ cấp luôn miễn phí, còn dữ liệu thứ cấp luôn phải tự đi phỏng vấn mới có",
      "Dữ liệu sơ cấp tự thu thập mới; dữ liệu thứ cấp là nguồn có sẵn từ bên khác",
      "Dữ liệu thứ cấp chỉ tồn tại trên giấy, không bao giờ có trên Internet",
      "Dữ liệu sơ cấp chính xác kém hơn nên luôn phải bỏ qua khi lập kế hoạch marketing"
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
      "Xóa toàn bộ lịch sử duyệt web của khách hàng để họ quên đối thủ cạnh tranh",
      "Gọi điện thoại tự động liên tục tới tất cả thuê bao di động trên toàn quốc",
      "Tự động trừ tiền trong thẻ tín dụng của khách ngay khi họ bấm xem hình ảnh sản phẩm",
      "Dùng Cookie/Pixel bám đuổi hiển thị lại quảng cáo sản phẩm khách đã xem trên web"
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
      "Doanh nghiệp TMĐT bắt buộc phải bán mọi sản phẩm với giá bằng 0 đồng",
      "Khách tính tổng chi phí gồm giá bán, phí vận chuyển, thời gian và rủi ro",
      "Chi phí sản xuất của doanh nghiệp là yếu tố duy nhất quyết định hành vi mua",
      "Khách hàng không bao giờ quan tâm đến phí giao hàng khi mua sắm online"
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
      "PPC kéo truy cập ngay cho ngắn hạn, còn SEO xây nguồn tự nhiên bền vững",
      "Vì Google cấm các website làm SEO nếu không mua quảng cáo PPC",
      "Vì kết hợp cả hai sẽ làm tăng gấp đôi giá thầu mỗi lượt nhấp chuột",
      "Vì SEO chỉ hoạt động trên điện thoại, còn PPC chỉ hiển thị trên máy tính để bàn"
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
      "Vì bước Share thay thế hoàn toàn nhu cầu giao hàng đúng hẹn của doanh nghiệp",
      "Vì mọi bình luận chia sẻ của khách hàng trên mạng xã hội luôn tích cực 100%",
      "Đánh giá của người mua trước là nguồn tin cậy cho bước Search của khách mới",
      "Vì bước Share buộc khách hàng phải chia sẻ mật khẩu ngân hàng cho bạn bè"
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
      "Mua banner trang chủ báo lớn tính phí theo CPM",
      "Tiếp thị liên kết (Affiliate Marketing) theo mô hình CPA / CPS",
      "Thuê biển quảng cáo ngoài trời truyền thống",
      "Mua danh sách 50.000 email cá nhân để gửi quảng cáo Opt-out"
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
      "Bán chéo (Cross-selling)",
      "Đấu giá ngược (Reverse Auction)",
      "Quảng cáo hiển thị CPM",
      "Bán nâng cấp (Up-selling)"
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
      "Phân tích đối thủ theo mô hình PEST",
      "Nghiên cứu thị trường thứ cấp",
      "Quảng cáo tìm kiếm trả phí (PPC)",
      "Marketing lan truyền (Viral)"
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
      "Tấn công nghe lén mạng (Sniffing)",
      "Tối ưu hóa tìm kiếm tự nhiên (SEO On-page)",
      "Gửi thư rác Opt-out hàng loạt",
      "Tiếp thị lại (Remarketing / Retargeting)"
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
      "Bước Search (Tìm thông tin)",
      "Bước Desire (Khao khát)",
      "Bước Attention (Thu hút chú ý)",
      "Bước Share (Chia sẻ sau mua)"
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
      "Công ty đang trả phí theo CPM quá rẻ nên cần tăng gấp đôi giá thầu",
      "Quảng cáo hấp dẫn nhưng trang đích kém hiệu quả -> cần tối ưu trang đích",
      "Cần chuyển toàn bộ sang gửi thư giấy qua bưu điện",
      "Mẫu quảng cáo quá nhàm chán không ai thèm bấm vào -> cần đổi ảnh banner mới"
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
      "Kỹ thuật tấn công lừa đảo Phishing",
      "Email Marketing dạng Opt-in",
      "Email Marketing dạng Opt-out",
      "Phân tích dữ liệu thứ cấp"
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
      "Rút gọn thanh toán, đa dạng hình thức trả tiền và tối ưu giao diện di động",
      "Ẩn phí vận chuyển cho đến tận lúc shipper gọi điện giao hàng",
      "Chỉ cho phép khách hàng đặt mua trên máy tính để bàn từ 8h đến 17h hàng ngày",
      "Tăng thêm 5 bước nhập lại mật khẩu và khảo sát dài 20 câu trước khi bấm đặt hàng"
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
      "Chống phủ định (Non-repudiation)",
      "Tính sẵn sàng (Availability)",
      "Tính bí mật (Confidentiality)",
      "Tính toàn vẹn (Integrity)"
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
      "Mã hóa bất đối xứng (Asymmetric Encryption / PKI)",
      "Mã hóa đối xứng (Symmetric Encryption)",
      "Chứng thư số (Digital Certificate)",
      "Hàm băm một chiều (Hash Function)"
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
      "Giao thức phân giải tên miền DNS",
      "Mã hóa đối xứng khóa bí mật (Symmetric Key)",
      "Mã hóa bất đối xứng (Public Key)",
      "Hàm nén dữ liệu không mất mát"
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
      "Tấn công từ chối dịch vụ (DoS/DDoS)",
      "Lừa đảo đánh cắp danh tính (Phishing)",
      "Tấn công chèn mã SQL (SQL Injection)",
      "Tấn công nghe lén (Sniffing)"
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
      "Sâu máy tính không thể gây hại hệ thống, còn Virus mới gây hại",
      "Virus chỉ lây qua mạng Wi-Fi, còn Sâu chỉ lây qua đĩa CD ngoại tuyến",
      "Virus chỉ tấn công máy chủ ngân hàng, còn Sâu chỉ tấn công điện thoại di động",
      "Virus cần tệp vật chủ để lây nhiễm; Sâu máy tính tự nhân bản, lan qua mạng"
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
      "SSL an toàn hơn SET nhưng tốn kém chi phí triển khai hơn nhiều nên ít được dùng",
      "Trong SSL, đường truyền không hề được mã hóa nên ai cũng đọc trộm được số thẻ",
      "SET ẩn số thẻ khỏi người bán và xác thực cả 3 bên; SSL để người bán thấy số thẻ",
      "Trong SET, khách hàng không cần sử dụng bất kỳ chứng thư số hay phần mềm ví nào"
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
      "Vì các trình duyệt web hiện đại cấm sử dụng mã hóa bất đối xứng",
      "Vì SET không hỗ trợ thẻ Visa và MasterCard",
      "Vì SSL/TLS tự động ngăn chặn 100% gian lận từ phía người bán",
      "SSL/TLS có sẵn trên trình duyệt, dễ dùng; SET phức tạp, tốn kém"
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
      "Vì mã hóa đối xứng có thể tự tạo ra Chữ ký số không cần cặp khóa",
      "Vì Luật Giao dịch điện tử yêu cầu mỗi gói tin phải mã hóa ít nhất 4 lần",
      "Dùng bất đối xứng để trao đổi khóa và đối xứng để mã hóa dữ liệu nhanh",
      "Vì mã hóa bất đối xứng không thể mã hóa được số thẻ tín dụng"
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
      "Tường lửa thay thế hoàn toàn chức năng của chứng thư số CA và chữ ký số",
      "Tường lửa chỉ hoạt động khi ngắt hoàn toàn kết nối Internet của công ty",
      "Tường lửa không chặn được đe dọa nội bộ và mã độc ẩn trong lưu lượng cho phép",
      "Tường lửa đảm bảo 100% máy chủ web không bao giờ bị virus hay hacker xâm nhập"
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
      "Tính bí mật chỉ áp dụng cho khách hàng cá nhân, còn Quyền riêng tư chỉ áp dụng cho máy chủ",
      "Hai khái niệm này hoàn toàn giống nhau về mặt pháp lý và kỹ thuật",
      "Bí mật chống đọc trộm dữ liệu; Quyền riêng tư là quyền kiểm soát dữ liệu cá nhân của khách",
      "Quyền riêng tư được giải quyết 100% chỉ bằng việc cài đặt chứng chỉ SSL"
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
      "Đặt mật khẩu 1 ký tự duy nhất giúp vừa an toàn tuyệt đối vừa thuận tiện nhất",
      "Không có bất kỳ mối liên hệ nào giữa yêu cầu bảo mật và trải nghiệm người dùng",
      "Tăng lớp bảo mật giúp hệ thống an toàn hơn nhưng làm thao tác rườm rà, khách dễ bỏ mua",
      "Website càng an toàn thì tốc độ tải trang và số lượng khách bấm mua càng tự động tăng vọt"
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
      "Sniffing làm tê liệt máy chủ web; Phishing là một loại tường lửa phần cứng",
      "Sniffing chặn đọc trộm gói tin mạng; Phishing giả danh lừa người dùng lộ thông tin",
      "Cả hai hình thức này đều chỉ đánh vào Tính sẵn sàng của máy chủ",
      "Phishing chỉ xảy ra khi mạng Wi-Fi bị hỏng, còn Sniffing là gửi thư quảng cáo Opt-in"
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
      "Thay thế hoàn toàn chức năng của hệ quản trị cơ sở dữ liệu MySQL",
      "Tạo đường hầm mã hóa trên Internet công cộng với chi phí thấp",
      "Tự động tăng gấp 10 lần băng thông vật lý của đường truyền cáp quang",
      "Miễn phí toàn bộ tên miền quốc tế và chi phí thuê Web Hosting"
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
      "Lưu trữ bản sao dự phòng bằng đĩa giấy ngoài văn phòng",
      "Đặt máy chủ công khai ở vùng đệm tách biệt để ngăn tin tặc xâm nhập thẳng vào mạng lõi nội bộ",
      "Tắt tường lửa hoàn toàn để tất cả mọi người trên Internet truy cập thẳng vào máy chủ cơ sở dữ liệu",
      "Dùng để chạy riêng chiến dịch quảng cáo Google Ads"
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
      "Chứng thư số làm tăng tốc độ chạy thuật toán RSA lên nhanh hơn AES",
      "CA xác thực và gắn khóa công khai với đúng chủ sở hữu, chống giả mạo",
      "Chứng thư số chứa luôn Khóa bí mật của tất cả mọi người để dễ khôi phục",
      "Chứng thư số tự động chặn mọi cuộc tấn công DDoS vào máy chủ"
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
      "Chỉ ảnh hưởng đến giao diện màu sắc của trang chủ website",
      "Chỉ xâm phạm Tính sẵn sàng bằng cách làm đầy ổ cứng máy chủ",
      "Không xâm phạm yêu cầu an ninh nào vì gói tin vẫn đến được máy đích",
      "Tính bí mật (nghe lén) và Tính toàn vẹn (sửa đổi dữ liệu truyền)"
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
      "Khách hàng quên bấm nút đăng xuất sau khi mua sắm xong",
      "Không lọc dữ liệu nhập vào trước khi ghép vào câu lệnh SQL",
      "Doanh nghiệp chưa đăng ký tên miền quốc gia .vn",
      "Đường truyền cáp quang biển bị đứt làm tăng độ trễ truy cập"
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
      "Sự xung đột giữa tính sẵn sàng và tốc độ mạng Wi-Fi của khách hàng",
      "Ưu điểm vượt trội của phương pháp tự xây dựng website (Insourcing)",
      "Mục tiêu kinh doanh và tiến độ lấn át yêu cầu an toàn bảo mật",
      "Lỗi phần cứng máy chủ vật lý tại trung tâm dữ liệu"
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
      "Tấn công nghe lén Sniffing — xâm phạm trực tiếp Tính bí mật",
      "Tấn công Phishing — xâm phạm trực tiếp Tính chống phủ định",
      "Tấn công phân tán DDoS — xâm phạm trực tiếp Tính sẵn sàng",
      "Tấn công SQL Injection — xâm phạm trực tiếp Tính xác thực"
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
      "Vì SSL chỉ hoạt động với thẻ ghi nợ nội địa, không hoạt động với thẻ quốc tế",
      "Vì SSL không mã hóa được dữ liệu số thẻ tín dụng trên đường truyền",
      "Vì trình duyệt web tự động công khai số thẻ lên mạng xã hội",
      "Vì SSL chỉ mã hóa trên đường truyền, không bảo vệ dữ liệu lưu ở máy chủ bán"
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
      "Bị tấn công DDoS làm hỏng phần cứng màn hình điện thoại",
      "Bị nghe lén gói tin (Sniffing) đọc trộm mật khẩu ở dạng rõ",
      "Trình duyệt tự động kích hoạt giao thức SET của Visa",
      "Tên miền của website tự động chuyển đổi sang địa chỉ IP khác"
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
      "Lỗ hổng chèn mã SQL Injection"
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
      "Hàm băm mật mã một chiều (SHA-256)",
      "Ngựa thành Troy (Trojan Horse) và Spyware",
      "Tấn công từ chối dịch vụ phân tán (DDoS)",
      "Tường lửa lọc gói tin (Packet-filtering Firewall)"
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
      "Lỗ hổng bảo mật SQL Injection",
      "Thiếu mã hóa bất đối xứng RSA trên đường truyền",
      "Mất cân bằng giữa An ninh và Sự thuận tiện khi sử dụng",
      "Vi phạm nguyên tắc không phân biệt đối xử của Luật GDDT"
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
      "Đặt Máy chủ CSDL trên máy tính cá nhân của nhân viên bán hàng",
      "Đặt Máy chủ CSDL ở vùng công khai ngoài tường lửa còn Máy chủ Web giấu kín không ai truy cập được",
      "Đặt cả Máy chủ Web và Máy chủ CSDL chung một máy tính nối thẳng ra Internet không tường lửa",
      "Đặt Máy chủ Web trong vùng đệm DMZ và đặt Máy chủ CSDL sâu trong mạng nội bộ sau tường lửa trong"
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
      "Chỉ gắn logo hình ổ khóa tự vẽ bằng Photoshop ở góc dưới trang web",
      "Cài Chứng thư số SSL/TLS do CA cấp và bật kết nối HTTPS cho website",
      "Tắt tính năng giỏ hàng trực tuyến và chỉ nhận đơn qua điện thoại bàn",
      "Chuyển toàn bộ website từ web động sang file HTML tĩnh gửi qua USB"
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
      "Hệ quản trị mạng nội bộ LAN",
      "Phần mềm TMĐT trọn gói (Suite)",
      "Phần mềm tường lửa lọc gói tin",
      "Một catalog điện tử đơn thuần"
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
      "Diễn đàn thảo luận điện tử",
      "Hệ thống trao đổi dữ liệu EDI",
      "Cổng thanh toán trung gian",
      "Danh sách gửi thư tự động Opt-out"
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
      "Vay vốn ngân hàng càng nhiều càng tốt rồi mới nghĩ xem sẽ bán sản phẩm gì",
      "Thuê lập trình viên viết giao diện trang chủ ngay lập tức",
      "Đăng ký ngay 100 tên miền khác nhau trước khi khảo sát thị trường",
      "Xác định nhu cầu chưa được đáp ứng của khách hàng hoặc doanh nghiệp"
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
      "Chính trị/Pháp luật – Kinh tế – Văn hóa/Xã hội – Công nghệ",
      "Lập kế hoạch – Thiết kế – Kiểm thử – Bảo trì",
      "Sản phẩm (Product) – Giá (Price) – Phân phối (Place) – Xúc tiến (Promotion)",
      "Điểm mạnh – Điểm yếu – Cơ hội – Thách thức"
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
      "Kiểm thử khả năng sử dụng (Usability Testing)",
      "Kiểm thử tích hợp (Integration Testing)",
      "Kiểm thử hiệu năng / chịu tải (Performance Testing)",
      "Kiểm thử chấp nhận (Acceptance Testing)"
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
      "Kiểm thử khả dụng (Usability Testing)"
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
      "Kiểm thử đơn vị độc lập (Unit Testing)",
      "Kiểm thử thiết kế màu sắc",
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
      "Đảm bảo website chỉ có duy nhất một trang HTML không có liên kết",
      "Đảm bảo bố cục, màu sắc, phông chữ và điều hướng đồng nhất mọi trang",
      "Đảm bảo giá của mọi sản phẩm trên website đều bằng nhau",
      "Đảm bảo mọi khách hàng trên thế giới đều phải mua cùng một số lượng hàng"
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
      "Làm TĂNG quyền lực thương lượng của khách hàng và GIẢM rào cản gia nhập ngành",
      "Không gây ra bất kỳ thay đổi nào tới cấu trúc cạnh tranh của thị trường",
      "Loại bỏ hoàn toàn sự cạnh tranh giữa các doanh nghiệp hiện tại trong ngành",
      "Làm GIẢM quyền lực khách hàng và làm TĂNG rào cản gia nhập ngành lên gấp 10 lần"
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
      "Tầng vật lý ↔ Tầng liên kết dữ liệu ↔ Tầng mạng",
      "Tầng trình bày ↔ Tầng xử lý ứng dụng ↔ Tầng dữ liệu",
      "Tầng giám đốc ↔ Tầng kế toán ↔ Tầng bảo vệ",
      "Tầng thanh toán ↔ Tầng vận chuyển ↔ Tầng quảng cáo Facebook"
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
      "Bắt buộc phải xóa bỏ ngay lập tức 100% cửa hàng truyền thống và toàn bộ quy trình cũ trong ngày đầu tiên",
      "Chỉ có bộ phận bảo vệ là chịu ảnh hưởng khi triển khai website TMĐT",
      "Chỉ cần thay đổi màu logo bên ngoài mà không bao giờ cần thay đổi bất kỳ quy trình nào",
      "Ban đầu sự thay đổi chỉ ảnh hưởng đến một số phòng ban chức năng trước khi mở rộng toàn doanh nghiệp"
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
      "Website động nối CSDL tạo nội dung theo tương tác; web tĩnh hiển thị HTML cố định",
      "Website động không cần sử dụng tên miền và không chạy được trên trình duyệt Chrome",
      "Website tĩnh luôn sử dụng hệ quản trị cơ sở dữ liệu MySQL và ngôn ngữ PHP",
      "Website tĩnh có thể xử lý hàng nghìn đơn hàng tự động tốt hơn website động"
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
      "Sàn đấu giá ngược B2B",
      "Tự lưu trữ nội bộ (Self-hosting)",
      "Cơ quan quản lý tên miền ICANN",
      "Dịch vụ lưu trữ web thuần túy"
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
      "1. Tạo CSDL UTF8 trên Google Drive → 2. Cài Apache → 3. Mua tên miền .com → 4. Copy vào htdocs → 5. Tắt MySQL",
      "1. Cài Apache & MySQL → 2. Copy WordPress vào htdocs → 3. Tạo CSDL UTF8 → 4. Chạy cài đặt trên trình duyệt → 5. Mở 2 trang",
      "1. Chạy trình duyệt nhập địa chỉ cài đặt → 2. Cài đặt XAMPP → 3. Copy WordPress vào htdocs → 4. Tạo CSDL → 5. Đóng trình duyệt",
      "1. Mở trang quản trị wp-admin → 2. Copy WordPress vào Desktop → 3. Cài Apache → 4. Xóa MySQL → 5. Chạy trình duyệt"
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
      "Thuê nền tảng bán hàng trọn gói có sẵn (Leasing / SaaS)",
      "Tuyển 5 kỹ sư phần mềm xây dựng hệ thống mới hoàn toàn (Insourcing)",
      "Mua máy chủ vật lý riêng lắp đặt tại nhà (Self-hosting)",
      "Triển khai hệ thống ERP doanh nghiệp quy mô tập đoàn"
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
      "Kiểm thử chính tả nội dung bài viết",
      "Kiểm thử khả năng sử dụng (Usability Testing)",
      "Kiểm thử chấp nhận mục tiêu kinh doanh (Acceptance Testing)",
      "Kiểm thử hiệu năng / chịu tải (Performance / Load Testing)"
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
      "Chuyển toàn bộ các trang web sang định dạng ảnh tĩnh JPG",
      "Cài đặt và kích hoạt plugin WooCommerce trong wp-admin",
      "Xóa toàn bộ hệ quản trị cơ sở dữ liệu MySQL",
      "Gỡ bỏ máy chủ web Apache khỏi XAMPP"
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
      "Nội dung tiếng Việt có dấu bị lỗi font, hiện ký tự lạ",
      "Tên miền localhost tự động đổi thành địa chỉ IP quốc tế",
      "Website không thể kết nối tới cổng thanh toán quốc tế Visa",
      "Máy chủ Apache tự động tắt nguồn sau 5 phút"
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
      "Nguyên tắc bảo mật mật mã bất đối xứng RSA",
      "Nguyên tắc phân tách vùng mạng DMZ",
      "Quy tắc không quá 3 cú nhấp chuột (3-click)",
      "Quy định thông báo website với Bộ Công Thương"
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
      "Đổi đuôi tên miền từ .vn sang .edu",
      "Gửi bản in mã nguồn qua đường bưu điện cho tổ chức ICANN",
      "Thuê Web Hosting, tải mã nguồn và CSDL lên rồi trỏ DNS về IP máy chủ",
      "Chỉ cần lưu thư mục mã nguồn vào ổ đĩa C của máy tính cá nhân rồi tắt máy"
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
      "Cả hai đều là yếu tố Điểm mạnh nội bộ",
      "Điểm mạnh (Strength) và Thách thức (Threat)",
      "Cơ hội (Opportunity) và Điểm yếu (Weakness)",
      "Điểm yếu (Weakness) và Cơ hội (Opportunity)"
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
      "Thuê ngoài đơn vị chuyên nghiệp phát triển website (Outsourcing)",
      "Tự mua máy chủ vật lý về lắp đặt tại phòng kế toán (Self-hosting)",
      "Ngừng kế hoạch kinh doanh trực tuyến hoàn toàn",
      "Tự học lập trình từ đầu trong 2 năm rồi mới triển khai (Insourcing)"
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
      "WHO (Tổ chức Y tế Thế giới)",
      "UNCITRAL (Ủy ban LHQ về Luật Thương mại QT)",
      "ICANN (Tổ chức Quản lý Tên miền và Địa chỉ IP)",
      "WIPO (Tổ chức Sở hữu Trí tuệ Thế giới)"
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
      "SWIFT",
      "OECD",
      "ICANN",
      "WIPO"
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
      "Thông tư về quản lý phát hành tiền giấy",
      "Nghị định số 43/2011/NĐ-CP về Cổng thông tin điện tử cơ quan nhà nước",
      "Nghị định số 130/2018/NĐ-CP về Chữ ký số",
      "Nghị định 52/2013/NĐ-CP (sửa đổi bởi NĐ 85/2021/NĐ-CP) về TMĐT"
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
      "Cấp giấy CNQSDĐ/nhà ở, thừa kế, hộ tịch, hối phiếu và giấy tờ có giá",
      "Cung cấp dịch vụ công trực tuyến mức độ 3 và 4 của cơ quan nhà nước",
      "Hoạt động kê khai và nộp thuế doanh nghiệp qua mạng",
      "Giao kết hợp đồng mua bán hàng hóa thương mại B2B và B2C trên Internet"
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
      "Chỉ cần thông báo cho UBND phường nơi đặt trụ sở",
      "Chỉ cần gắn chứng chỉ SSL là đủ, không cần liên hệ Bộ Công Thương",
      "Chỉ cần gửi thông báo qua tin nhắn SMS",
      "Đăng ký với Bộ Công Thương"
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
      "Chiếm dụng tên miền (Cybersquatting)",
      "Tiếp thị liên kết (Affiliate Marketing)",
      "Thuê lưu trữ chia sẻ (Shared Hosting)",
      "Tối ưu hóa tìm kiếm tự nhiên (SEO)"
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
      "Mọi cá nhân bắt buộc phải ký kết tất cả hợp đồng bằng email, cấm dùng hợp đồng giấy",
      "Tất cả website TMĐT phải bán cùng một mức giá cho mọi khách hàng",
      "Không bị phủ nhận giá trị pháp lý chỉ vì thể hiện dưới dạng thông điệp dữ liệu",
      "Thông điệp dữ liệu luôn có giá trị pháp lý cao hơn mọi văn bản giấy có công chứng"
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
      "Thông điệp đó chỉ được lưu duy nhất trên một chiếc USB ngoại tuyến",
      "Thông điệp đó phải được in ra giấy khổ A4 và đóng dấu mực đỏ",
      "Thông điệp đó phải có dung lượng tối thiểu 10 MB và gửi qua mạng VAN",
      "Nội dung toàn vẹn từ lúc khởi tạo và truy cập, sử dụng hoàn chỉnh"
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
      "Thông điệp đó được soạn thảo bằng phông chữ Times New Roman cỡ 14",
      "Thông tin trong đó truy cập và sử dụng được để tham chiếu khi cần",
      "Thông điệp đó bắt buộc phải được chuyển đổi sang tệp âm thanh MP3",
      "Thông điệp đó phải được gửi đồng thời tới cơ quan công an địa phương"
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
      "Thời điểm người nhận mở email ra đọc xong toàn bộ nội dung",
      "Thời điểm tròn 24 giờ sau khi người khởi tạo bấm nút Gửi",
      "Thời điểm thông điệp nhập vào hệ thống ngoài kiểm soát của người gửi",
      "Thời điểm người khởi tạo bắt đầu gõ những chữ đầu tiên trong bản nháp"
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
      "Thời điểm người khởi tạo bắt đầu soạn thảo văn bản trên máy tính của mình",
      "Thời điểm người nhận in thông điệp đó ra máy in văn phòng",
      "Thời điểm thông điệp nhập vào hệ thống đã chỉ định, không cần mở đọc",
      "Chỉ tính từ thời điểm người nhận bấm mở đọc và gửi email trả lời 'Đã xem'"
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
      "Luôn mặc định là thủ đô của quốc gia nơi có trụ sở tổ chức ICANN",
      "Là địa chỉ quán cà phê hoặc khách sạn nơi người gửi kết nối Wi-Fi",
      "Là trụ sở (tổ chức) hoặc nơi cư trú (cá nhân) của các bên, không phụ thuộc vị trí máy chủ",
      "Là quốc gia nơi đặt máy chủ (Server) của nhà cung cấp dịch vụ email như Google hay Microsoft"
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
      "Độ dài số trang của thông điệp dữ liệu khi in ra giấy",
      "Giá trị bằng tiền của thiết bị máy tính dùng để soạn thảo thông điệp",
      "Độ tin cậy khởi tạo, lưu trữ, truyền gửi, duy trì toàn vẹn và định danh người gửi",
      "Thông điệp dữ liệu hoàn toàn không bao giờ được công nhận làm chứng cứ tại Tòa án"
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
      "Đối xử thuế bình đẳng giữa TMĐT và thương mại truyền thống, không tạo thuế phân biệt",
      "Đánh thuế suất gấp đôi đối với hàng hóa bán trên sàn TMĐT để bảo vệ chợ truyền thống",
      "Miễn thuế 100% vĩnh viễn cho mọi hoạt động kinh doanh bán hàng trực tuyến",
      "Chỉ đánh thuế đối với doanh nghiệp nước ngoài, không đánh thuế doanh nghiệp trong nước"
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
      "Xóa bỏ toàn bộ thuế giá trị gia tăng (VAT) nội địa của các quốc gia",
      "Cấm hoàn toàn việc bán hàng xuyên biên giới giữa các nước thành viên WTO",
      "Áp mức thuế nhập khẩu 50% cho mọi bức email gửi ra nước ngoài",
      "Tạm hoãn áp đặt thuế hải quan đối với truyền dẫn điện tử xuyên biên giới"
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
      "Để giảm dung lượng lưu trữ cơ sở dữ liệu của máy chủ web",
      "Để website có thể bỏ qua bước xin xác nhận đặt hàng của khách",
      "Để người mua biết mục đích, phạm vi dùng, lưu trữ và quyền chỉnh sửa dữ liệu cá nhân",
      "Để các công ty quảng cáo bên ngoài dễ dàng sao chép danh sách số điện thoại khách hàng"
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
      "Tại bất kỳ thời điểm nào, kể cả sau khi hai bên đã giao hàng và thanh toán xong",
      "Trong vòng 30 ngày sau khi bên kia đã bấm chấp nhận hợp đồng",
      "Khi bên được đề nghị nhận thông báo thu hồi trước hoặc cùng lúc với đề nghị",
      "Chỉ cần người gửi tự xóa email trong thư mục 'Đã gửi' trên máy tính của mình"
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
      "Tự động chốt đơn và trừ tiền ngay khi khách vừa di chuột qua ảnh sản phẩm",
      "Không cho phép khách hàng hủy hoặc sửa số lượng hàng trong giỏ",
      "Cho phép khách hàng rà soát, sửa đổi và xác nhận nội dung trước khi gửi",
      "Ẩn toàn bộ chi phí vận chuyển và thuế cho đến sau khi giao hàng"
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
      "Phải được ký bằng cặp khóa do chính người mua tự sinh ngẫu nhiên không qua CA",
      "Chỉ cần gõ họ tên in hoa ở cuối email gửi từ tài khoản Gmail miễn phí",
      "Tạo khi chứng thư số CA còn hiệu lực và khóa bí mật do duy nhất người ký giữ",
      "Chỉ cần quét (scan) hình ảnh chữ ký tay và con dấu đỏ rồi dán vào tệp PDF"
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
      "Tên miền đã được sử dụng hợp pháp suốt 20 năm nhưng có đuôi .vn",
      "Người đăng ký tên miền cư trú ở châu Á còn công ty sở hữu nhãn hiệu ở châu Âu",
      "Chỉ cần chứng minh doanh nghiệp khiếu nại có doanh thu cao hơn người giữ tên miền",
      "Trùng/nhầm lẫn nhãn hiệu, không có quyền lợi hợp pháp và dùng với dụng ý xấu"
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
      "14h00 ngày 11/10 (sau tròn 24 giờ kể từ lúc gửi)",
      "14h00 ngày 10/10 (lúc thông điệp vào hệ thống Công ty B chỉ định)",
      "09h00 ngày 11/10 (thời điểm nhân viên Công ty B mở email ra đọc)",
      "Không được coi là đã nhận nếu Công ty B chưa gửi thư giấy xác nhận"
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
      "Hợp đồng tự động có hiệu lực sang tên sổ đỏ ngay lập tức không cần công chứng",
      "Hợp đồng có hiệu lực nếu sử dụng máy chủ email đặt tại Việt Nam",
      "Chỉ cần gắn thêm logo Bộ Công Thương vào email là đủ sang tên sổ đỏ",
      "Không áp dụng Luật GDDT 51/2005 vì BĐS thuộc diện loại trừ tại Điều 1"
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
      "Không cần thông báo vì công ty chỉ bán hàng của chính mình",
      "Xin giấy phép trung gian thanh toán của Ngân hàng Nhà nước",
      "Thủ tục thông báo website TMĐT bán hàng với Bộ Công Thương",
      "Làm thủ tục ĐĂNG KÝ sàn giao dịch TMĐT với Bộ Công Thương"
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
      "Làm thủ tục đăng ký website dịch vụ TMĐT với Bộ Công Thương",
      "Chỉ cần đăng ký tên miền .vn với VNNIC là được phép hoạt động ngay",
      "Không thuộc phạm vi điều chỉnh của Nghị định 52/2013/NĐ-CP",
      "Chỉ cần làm thủ tục Thông báo website TMĐT bán hàng thông thường"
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
      "SAI — theo Điều 11 và 34 Luật GDDT, hợp đồng không vô hiệu chỉ vì ở dạng điện tử",
      "ĐÚNG — hợp đồng điện tử chỉ có giá trị tham khảo, không có giá trị ràng buộc nghĩa vụ",
      "ĐÚNG — mọi hợp đồng thương mại tại Việt Nam đều bắt buộc in ra giấy mới có hiệu lực",
      "SAI — chỉ đúng khi giá trị hợp đồng nhỏ hơn 1 triệu đồng"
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
      "Chấp nhận trả 2 tỷ vì pháp luật quốc tế không điều chỉnh tranh chấp tên miền",
      "Khởi kiện tranh chấp tên miền theo chính sách UDRP tại trọng tài WIPO",
      "Khiếu nại lên hệ thống thanh toán bù trừ tự động ACH",
      "Yêu cầu tổ chức SWIFT phong tỏa tài khoản email của người đăng ký"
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
      "Vi phạm nghĩa vụ bảo vệ thông tin cá nhân khi tự ý chia sẻ trái phép",
      "Không vi phạm pháp luật vì khách hàng đã tự gõ thông tin khi mua hàng",
      "Vi phạm quy chuẩn bảng mã UTF-8 trong cơ sở dữ liệu MySQL",
      "Vi phạm quy định về tốc độ tải trang web dưới 3 giây"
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
      "KHÔNG có hiệu lực — vì Luật GDDT cấm sử dụng điện thoại để thông báo thu hồi",
      "KHÔNG có hiệu lực — vì đã bấm nút gửi lúc 08h00 nên tuyệt đối không bao giờ được thu hồi",
      "CÓ hiệu lực — vì thông báo thu hồi (08h05) đến trước khi đối tác nhận đề nghị (08h15)",
      "CÓ hiệu lực nhưng ông Tùng vẫn phải bán lô hàng giá 50 triệu"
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
      "Không sao cả miễn là website có cài chứng chỉ HTTPS",
      "Chỉ bị nhắc nhở nếu khách hàng đến từ nước ngoài",
      "Chỉ vi phạm nếu doanh thu vượt quá 100 tỷ đồng/năm",
      "Vi phạm Nghị định 52/2013 và bị xử phạt hành chính"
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
      "Chỉ có hiệu lực nếu sử dụng giao thức thanh toán SET",
      "Không áp dụng Luật GDDT 51/2005 vì Điều 1 loại trừ văn bản thừa kế",
      "Chỉ có hiệu lực nếu gửi qua sàn giao dịch TMĐT đã đăng ký Bộ Công Thương",
      "Có giá trị pháp lý tuyệt đối như di chúc có công chứng"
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
      "Vi phạm nguyên tắc trung lập về thuế của OECD",
      "Vi phạm quy định về thời điểm gửi thông điệp dữ liệu",
      "Xâm phạm quyền tác giả (Copyright) tác phẩm số",
      "Vi phạm chuẩn giao thức thẻ tín dụng PCI-DSS"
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
      "Thương nhân phải có cơ chế cho khách rà soát, sửa lỗi và xác nhận trước khi gửi",
      "Thương nhân có quyền tự tăng gấp đôi số lượng hàng trong giỏ để tối ưu doanh thu",
      "Website chỉ cần hiển thị tổng số tiền sau khi giao hàng thành công",
      "Khách hàng phải chịu 100% trách nhiệm mua đủ 100 chiếc máy trong mọi trường hợp"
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
  },
  {
    "id": "tm227",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tiến sĩ Tang đặt mua một chiếc máy tính xách tay tại Denn Computer. Trong những ngày chờ nhận hàng, ông liên tục nhận được email thông báo tiến độ lắp ráp máy và thời điểm đơn hàng bắt đầu được giao. Hoạt động này minh họa cho hình thức nào?",
    "options": [
      "Hỗ trợ khách hàng trước khi mua hàng (customer support before purchase)",
      "Hỗ trợ khách hàng trong suốt quá trình mua hàng (customer support during purchase)",
      "Hỗ trợ khách hàng sau khi mua hàng (customer support after purchase)",
      "Hỗ trợ kỹ thuật bảo hành sản phẩm (technical warranty support)"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Hỗ trợ khách hàng trong suốt quá trình mua hàng (customer support during purchase)** vì đơn hàng đã được đặt nhưng chưa hoàn tất giao nhận; các email cập nhật trạng thái lắp ráp và thời điểm giao hàng giúp khách hàng theo dõi tiến độ thực hiện đơn hàng. Các phương án nhiễu: hỗ trợ trước khi mua (before purchase) gồm tư vấn, so sánh sản phẩm; hỗ trợ sau khi mua (after purchase) và bảo hành diễn ra sau khi khách đã nhận hàng."
  },
  {
    "id": "tm228",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Công ty EcomPro trước đây vận hành nhiều website riêng lẻ cho từng nhãn hiệu. Hiện nay, công ty gộp chúng vào một website trung tâm để cung cấp thông tin chung và liên kết tới toàn bộ các trang nhãn hiệu con. Website trung tâm này được gọi là gì?",
    "options": [
      "Cổng thông tin (a portal)",
      "Trung tâm mua sắm điện tử (an e-mall)",
      "Gian hàng trực tuyến (a storefront)",
      "Sàn giao dịch điện tử (an exchange)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Cổng thông tin (a portal)** — điểm truy cập trung tâm tích hợp thông tin chung, công cụ tìm kiếm và các liên kết dẫn đến nhiều website hoặc nguồn tài nguyên khác nhau. Các phương án nhiễu: e-mall tập trung nhiều cửa hàng bán lẻ độc lập để mua sắm; storefront là một gian hàng trực tuyến đơn lẻ của một doanh nghiệp; exchange là sàn giao dịch kết nối nhiều người mua và nhiều người bán."
  },
  {
    "id": "tm229",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong giai đoạn kiểm thử dự án thương mại điện tử, hoạt động chạy thử nhằm đảm bảo các mô-đun chức năng riêng lẻ trong toàn bộ hệ thống phối hợp và trao đổi dữ liệu tốt với nhau được gọi là gì?",
    "options": [
      "Kiểm thử đơn vị độc lập (unit testing)",
      "Kiểm thử tính khả dụng (usability testing)",
      "Kiểm tra khả năng tương tác (integration testing)",
      "Kiểm thử chấp nhận người dùng (acceptance testing)"
    ],
    "correct": [
      2
    ],
    "explanation": "Đáp án đúng là **Kiểm tra khả năng tương tác / kiểm thử tích hợp (integration testing)**, nhằm xác minh các mô-đun phần mềm (như giỏ hàng, thanh toán, quản lý kho) kết nối và hoạt động đồng bộ với nhau. Unit testing chỉ kiểm tra từng thành phần riêng lẻ; usability testing đánh giá mức độ dễ sử dụng giao diện; acceptance testing xác nhận hệ thống đáp ứng yêu cầu nghiệp vụ của khách hàng trước khi bàn giao."
  },
  {
    "id": "tm230",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo nghiên cứu về thiết kế website thương mại điện tử (quy tắc điều hướng trong giáo trình Efraim Turban), người truy cập website nên tìm thấy thông tin họ quan tâm trong điều kiện nào sau đây?",
    "options": [
      "Chỉ với một lần nhấp chuột duy nhất (within 1 click)",
      "Nhiều hơn 3 lần nhấp chuột liên tiếp (more than 3 clicks)",
      "Trong vòng 10 phút tìm kiếm hoặc ít hơn (within 10 minutes or less)",
      "Trong vòng 3 lần nhấp chuột (within 3 clicks)"
    ],
    "correct": [
      3
    ],
    "explanation": "Đáp án đúng là **Trong vòng 3 lần nhấp chuột (within 3 clicks)** — tuân theo quy tắc nổi tiếng **3-click rule** trong thiết kế web: người dùng không nên phải nhấp chuột quá 3 lần để đi từ trang chủ tới thông tin hoặc sản phẩm mong muốn, nếu không tỷ lệ rời bỏ trang sẽ tăng cao. Yêu cầu 1 click là quá hẹp với website nhiều danh mục, còn hơn 3 clicks hoặc tới 10 phút đều gây trải nghiệm kém.",
    "examNote": "Ghi nhớ quy tắc chuẩn 3-click rule trong sách Efraim Turban & đề LMS NEU: người dùng cần tìm được thông tin quan tâm trong vòng 3 lần nhấp chuột (within 3 clicks). Đọc kỹ phương án để tránh nhầm với 'hơn 3 cái nhấp chuột' hoặc 'chỉ 1 cái nhấp chuột'."
  },
  {
    "id": "tm231",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong kiến trúc của một cửa hàng trực tuyến B2C, chức năng đảm nhiệm việc hiển thị và cung cấp đầy đủ thông tin sản phẩm cho khách hàng thông qua trình duyệt web được gọi là gì?",
    "options": [
      "Chức năng giới thiệu sản phẩm (product presentation function)",
      "Chức năng thực hiện đơn hàng (order fulfillment function)",
      "Chức năng xử lý thanh toán (payment processing function)",
      "Chức năng quản trị quan hệ khách hàng (CRM function)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Chức năng giới thiệu sản phẩm (product presentation function)**, cho phép trình bày danh mục, hình ảnh, mô tả, thông số kỹ thuật và giá bán sản phẩm tới người mua qua trình duyệt web. Order fulfillment xử lý đóng gói và giao nhận; payment processing xử lý giao dịch tài chính; CRM quản lý tương tác và dữ liệu khách hàng lâu dài."
  },
  {
    "id": "tm232",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một chợ điện tử (e-market) đóng vai trò trung gian liên kết trực tiếp nhiều người mua và nhiều người bán với nhau để thực hiện giao dịch được gọi là gì?",
    "options": [
      "Cửa hàng bán lẻ trực tuyến (e-tailer)",
      "Cổng thông tin doanh nghiệp (corporate portal)",
      "Sàn giao dịch điện tử (exchange)",
      "Hệ thống mua sắm riêng (private e-procurement)"
    ],
    "correct": [
      2
    ],
    "explanation": "Đáp án đúng là **Sàn giao dịch điện tử (exchange)** — mô hình thị trường điện tử nhiều người mua - nhiều người bán (many-to-many e-marketplace) cho phép các bên khớp lệnh và giao dịch trực tiếp. E-tailer là mô hình một người bán - nhiều người mua; corporate portal là cổng thông tin nội bộ/đối tác; private e-procurement là hệ thống một người mua - nhiều nhà cung cấp."
  },
  {
    "id": "tm233",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi khách hàng đang xem một mẫu điện thoại tầm trung trên website bán hàng, hệ thống gợi ý các phiên bản liên quan có mức giá cao hơn kèm chất lượng và tính năng vượt trội hơn. Đây là kỹ thuật bán hàng nào?",
    "options": [
      "Bán chéo sản phẩm liên quan (cross-selling)",
      "Bán nâng cấp sản phẩm (up-selling)",
      "Bán kèm theo gói ưu đãi (bundle selling)",
      "Bán thanh lý hàng tồn kho (clearance selling)"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Bán nâng cấp sản phẩm (up-selling)** — thuyết phục khách hàng chọn phiên bản cao cấp hơn, nhiều tính năng và giá cao hơn so với sản phẩm đang cân nhắc. Cross-selling là gợi ý mua thêm sản phẩm bổ trợ khác loại (như ốp lưng, tai nghe); bundle selling là gom nhiều món bán chung một giá; clearance selling là giảm giá xả hàng tồn."
  },
  {
    "id": "tm234",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Toàn bộ các dịch vụ và quy trình hậu cần nhằm đảm bảo khách hàng nhận được đúng sản phẩm đã đặt mua qua mạng trong khoảng thời gian đã cam kết được gọi là gì?",
    "options": [
      "Quản trị danh mục điện tử (e-catalog management)",
      "Tiếp thị liên kết trực tuyến (affiliate marketing)",
      "Xác thực thanh toán điện tử (payment verification)",
      "Thực hiện đơn hàng (order fulfillment)"
    ],
    "correct": [
      3
    ],
    "explanation": "Đáp án đúng là **Thực hiện đơn hàng (order fulfillment)**, bao gồm tiếp nhận đơn, kiểm tra tồn kho, lấy hàng, đóng gói, vận chuyển và giao tận tay khách hàng đúng hạn cam kết. E-catalog management quản lý thông tin hàng hóa; affiliate marketing là quảng bá qua đối tác; payment verification chỉ xác minh giao dịch thanh toán."
  },
  {
    "id": "tm235",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi đánh giá và lựa chọn gói phần mềm ứng dụng thương mại điện tử, tiêu chí xem xét khả năng thu thập, lưu trữ, truy xuất thông tin cũng như cấu trúc cơ sở dữ liệu thuộc nhóm nào?",
    "options": [
      "Yêu cầu thông tin (information requirements)",
      "Khả năng mở rộng hệ thống (scalability)",
      "Tính thân thiện với người dùng (user friendliness)",
      "Khả năng tương thích phần cứng (hardware compatibility)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Yêu cầu thông tin (information requirements)**, tập trung đánh giá cách gói ứng dụng tổ chức cấu trúc cơ sở dữ liệu, thu thập, lưu trữ, xử lý và truy xuất thông tin phục vụ quản trị. Scalability đo khả năng mở rộng quy mô; user friendliness đánh giá độ dễ sử dụng; hardware compatibility kiểm tra sự tương thích thiết bị vật lý."
  },
  {
    "id": "tm236",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi thẩm định một gói giải pháp thương mại điện tử, tiêu chí đánh giá khả năng mở rộng hệ thống theo nhiều chiều để đáp ứng lưu lượng lớn hơn và cung cấp thêm nhiều sản phẩm, dịch vụ mới là gì?",
    "options": [
      "Tính khả dụng giao diện (usability)",
      "Yêu cầu thông tin dữ liệu (information requirements)",
      "Khả năng mở rộng (scalability)",
      "Tính bảo mật hệ thống (system security)"
    ],
    "correct": [
      2
    ],
    "explanation": "Đáp án đúng là **Khả năng mở rộng (scalability)** — năng lực mở rộng quy mô hệ thống (cả về hạ tầng, số lượng người dùng lẫn danh mục sản phẩm/dịch vụ mới) mà vẫn duy trì hiệu năng ổn định. Usability liên quan đến trải nghiệm thao tác; information requirements liên quan đến cấu trúc dữ liệu; system security liên quan đến an toàn thông tin."
  },
  {
    "id": "tm237",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong phân loại quản trị nội dung doanh nghiệp thương mại điện tử, những tài liệu và dữ liệu tuyệt mật không bao giờ được phép truy cập qua môi trường web thuộc loại nội dung nào?",
    "options": [
      "Nội dung phổ thông công khai (commodity content)",
      "Thông tin nội bộ cục bộ (local content)",
      "Nội dung dành cho thành viên (member content)",
      "Nội dung cao cấp trả phí (premium content)"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Thông tin nội bộ cục bộ (local content)** — các nội dung lưu trữ cục bộ chỉ phục vụ nội bộ và không bao giờ đưa lên truy cập qua web. Ngược lại, commodity content được cung cấp miễn phí trên web; member content dành cho người đã đăng ký tài khoản web; premium content được bán hoặc thu phí thuê bao qua web."
  },
  {
    "id": "tm238",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong hoạt động thương mại điện tử, quy trình tổ chức thu hồi và vận chuyển hàng trả lại từ những khách hàng không hài lòng quay ngược về nhà cung cấp hoặc trung tâm xử lý được gọi là gì?",
    "options": [
      "Hậu cần đầu vào (inbound logistics)",
      "Hậu cần đầu ra (outbound logistics)",
      "Giao hàng chặng cuối (last-mile delivery)",
      "Hậu cần ngược (reverse logistics)"
    ],
    "correct": [
      3
    ],
    "explanation": "Đáp án đúng là **Hậu cần ngược (reverse logistics)** — dòng chảy hàng hóa đi ngược từ người tiêu dùng về lại nhà bán lẻ hoặc nhà sản xuất để đổi trả, sửa chữa, tái chế hoặc hoàn tiền. Inbound logistics là dòng nguyên vật liệu đầu vào; outbound logistics và last-mile delivery là dòng giao hàng xuôi từ kho tới tay khách hàng."
  },
  {
    "id": "tm239",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tại một website bán băng đĩa trực tuyến, mỗi khi khách hàng hoàn tất đặt mua một đĩa CD, phần mềm quản lý kho lập tức nhận được thông báo tự động rằng đĩa CD đó đã được đặt để giữ hàng và chuẩn bị xuất kho. Đây là biểu hiện của chức năng nào?",
    "options": [
      "Chức năng thực hiện đơn hàng (order fulfillment function)",
      "Chức năng giới thiệu sản phẩm (product presentation function)",
      "Chức năng tiếp thị cá nhân hóa (personalized marketing function)",
      "Chức năng chăm sóc sau bán hàng (post-purchase support function)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Chức năng thực hiện đơn hàng (order fulfillment function)** vì việc tự động kết nối từ đơn đặt hàng trực tuyến sang hệ thống kho để cập nhật tồn kho, giữ hàng và xuất kho là khâu cốt lõi trong thực hiện đơn hàng. Product presentation chỉ hiển thị thông tin sản phẩm; personalized marketing đề xuất quảng cáo; post-purchase support hỗ trợ sau khi đã giao hàng."
  },
  {
    "id": "tm240",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Kỹ thuật phát triển và triển khai ứng dụng thương mại điện tử cho phép kết nối đồng bộ, chia sẻ dữ liệu và tương thích giữa hệ thống nội bộ của doanh nghiệp với hệ thống của các đối tác kinh doanh được gọi là gì?",
    "options": [
      "Phát triển phần mềm nội bộ (in-house development)",
      "Thuê ngoài toàn phần ứng dụng (full outsourcing)",
      "Tích hợp ứng dụng doanh nghiệp (EAI)",
      "Chuyển đổi số cục bộ từng phòng ban (siloed digitization)"
    ],
    "correct": [
      2
    ],
    "explanation": "Đáp án đúng là **Tích hợp ứng dụng doanh nghiệp (Enterprise Application Integration - EAI)**, sử dụng kiến trúc middleware/giao diện chuẩn để liên kết đồng bộ các ứng dụng TMĐT với hệ thống ERP, kho vận nội bộ và hệ thống của các đối tác. In-house development và full outsourcing là phương thức xây dựng phần mềm; siloed digitization tạo ra các hệ thống rời rạc, thiếu đồng bộ."
  },
  {
    "id": "tm241",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo kinh nghiệm quản trị dự án thương mại điện tử trong doanh nghiệp, yếu tố nào sau đây đóng vai trò quan trọng nhất để đảm bảo triển khai dự án TMĐT thành công?",
    "options": [
      "Đầu tư ngân sách tối đa cho hạ tầng máy chủ mới nhất",
      "Sự phối hợp giữa chuyên gia công nghệ, kinh doanh và thương mại điện tử",
      "Giao toàn quyền quyết định thiết kế cho bộ phận công nghệ thông tin",
      "Sao chép nguyên mẫu giao diện của đối thủ dẫn đầu thị trường"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Sự phối hợp giữa chuyên gia công nghệ, kinh doanh và thương mại điện tử** vì dự án TMĐT vừa mang tính kỹ thuật vừa gắn chặt với mô hình kinh doanh và trải nghiệm thị trường. Chỉ đầu tư hạ tầng đắt tiền, giao khoán hoàn toàn cho bộ phận CNTT hay sao chép đối thủ đều dễ dẫn đến hệ thống xa rời nhu cầu kinh doanh thực tế."
  },
  {
    "id": "tm242",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trước khi chính thức đưa cổng thương mại điện tử mới vào vận hành, ban giám đốc và nhân viên kinh doanh của công ty ViệtMart trực tiếp chạy thử các kịch bản đặt hàng, xuất hóa đơn để xác nhận hệ thống đáp ứng đúng yêu cầu nghiệp vụ đã cam kết. Hoạt động này là gì?",
    "options": [
      "Kiểm thử đơn vị mã nguồn (unit testing)",
      "Kiểm thử tải trọng máy chủ (stress testing)",
      "Kiểm thử khả năng tích hợp (integration testing)",
      "Kiểm thử chấp nhận (acceptance testing)"
    ],
    "correct": [
      3
    ],
    "explanation": "Đáp án đúng là **Kiểm thử chấp nhận (acceptance testing)** — bước kiểm thử cuối cùng do người dùng nghiệp vụ hoặc khách hàng thực hiện nhằm xác nhận hệ thống thỏa mãn đầy đủ yêu cầu kinh doanh trước khi ký nghiệm thu. Unit testing kiểm tra từng đoạn mã; stress testing kiểm tra giới hạn chịu tải; integration testing kiểm tra sự phối hợp giữa các mô-đun."
  },
  {
    "id": "tm243",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Để chuẩn bị cho chiến dịch Flash Sale 11/11, đội kỹ thuật của sàn ShopVN sử dụng công cụ giả lập 50.000 người dùng truy cập và thanh toán đồng thời nhằm đo tốc độ phản hồi trang và độ ổn định máy chủ. Đây là loại kiểm thử nào?",
    "options": [
      "Kiểm thử hiệu năng (performance testing)",
      "Kiểm thử tính khả dụng (usability testing)",
      "Kiểm thử chấp nhận nghiệp vụ (acceptance testing)",
      "Kiểm thử tính tương thích nội dung (content testing)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Kiểm thử hiệu năng (performance testing)**, dùng để đo thời gian phản hồi, thông lượng xử lý và mức độ ổn định của hệ thống TMĐT dưới tải lượng truy cập lớn. Usability testing đánh giá độ thân thiện giao diện; acceptance testing xác nhận yêu cầu nghiệp vụ; content testing kiểm tra tính chính xác của văn bản, hình ảnh."
  },
  {
    "id": "tm244",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trước khi ra mắt ứng dụng mua sắm mới, công ty mời 20 khách hàng mục tiêu thực hiện tìm kiếm sản phẩm, lọc giá và thanh toán trên bản thử nghiệm để quan sát xem giao diện có trực quan, dễ thao tác và ít gây nhầm lẫn hay không. Đây là loại kiểm thử nào?",
    "options": [
      "Kiểm thử hiệu năng hệ thống (performance testing)",
      "Kiểm thử tính khả dụng (usability testing)",
      "Kiểm thử tích hợp mô-đun (integration testing)",
      "Kiểm thử xâm nhập bảo mật (penetration testing)"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Kiểm thử tính khả dụng (usability testing)**, tập trung đánh giá trải nghiệm người dùng thực tế về độ trực quan, dễ học, dễ điều hướng và hiệu quả thao tác. Performance testing đo tốc độ/tải lượng; integration testing kiểm tra liên kết giữa các mô-đun; penetration testing kiểm tra lỗ hổng bảo mật."
  },
  {
    "id": "tm245",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi đánh giá gói phần mềm thương mại điện tử, doanh nghiệp xem xét khả năng dễ dàng tùy biến quy trình khuyến mãi, thay đổi biểu mẫu và thích ứng nhanh khi mô hình kinh doanh thay đổi mà không phải xây dựng lại từ đầu. Tiêu chí này được gọi là gì?",
    "options": [
      "Khả năng mở rộng quy mô (scalability)",
      "Yêu cầu thông tin dữ liệu (information requirements)",
      "Tính linh hoạt (flexibility)",
      "Tính thân thiện người dùng (user friendliness)"
    ],
    "correct": [
      2
    ],
    "explanation": "Đáp án đúng là **Tính linh hoạt (flexibility)** — khả năng phần mềm dễ dàng điều chỉnh, tùy biến chức năng và quy trình để thích ứng với thay đổi của môi trường kinh doanh. Cần phân biệt rõ với **scalability** (khả năng mở rộng về quy mô tải lượng, người dùng, danh mục); information requirements nói về cấu trúc CSDL; user friendliness nói về độ dễ sử dụng."
  },
  {
    "id": "tm246",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một doanh nghiệp bán lẻ cần chọn phần mềm quản trị gian hàng trực tuyến cho đội ngũ nhân viên không chuyên về CNTT vận hành hàng ngày. Tiêu chí đánh giá giao diện trực quan, dễ học, có hướng dẫn rõ ràng và hạn chế sai sót khi thao tác thuộc nhóm nào?",
    "options": [
      "Khả năng tiến hóa công nghệ (technological evolution)",
      "Khả năng mở rộng hệ thống (scalability)",
      "Yêu cầu tích hợp dữ liệu (information requirements)",
      "Tính thân thiện với người dùng (user friendliness)"
    ],
    "correct": [
      3
    ],
    "explanation": "Đáp án đúng là **Tính thân thiện với người dùng (user friendliness)** — tiêu chí đánh giá mức độ dễ sử dụng, dễ học, trực quan và hỗ trợ thao tác thuận tiện cho người vận hành lẫn khách hàng. Technological evolution đánh giá lộ trình nâng cấp công nghệ; scalability đánh giá khả năng mở rộng quy mô; information requirements đánh giá cấu trúc và truy xuất dữ liệu."
  },
  {
    "id": "tm247",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong quá trình lựa chọn nhà cung cấp giải pháp thương mại điện tử, doanh nghiệp kiểm tra xem phần mềm có lộ trình cập nhật phiên bản mới, hỗ trợ các chuẩn công nghệ tương lai (như API mở, thanh toán di động, AI) để tránh bị lạc hậu hay không. Đây là tiêu chí nào?",
    "options": [
      "Khả năng tiến hóa công nghệ (technological evolution)",
      "Tính thân thiện với người dùng (user friendliness)",
      "Yêu cầu thông tin nội bộ (information requirements)",
      "Tính khả dụng giao diện (interface usability)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Khả năng tiến hóa công nghệ (technological evolution)** — đánh giá khả năng gói ứng dụng cập nhật, thích nghi và tích hợp các tiến bộ công nghệ mới theo thời gian mà không trở nên lỗi thời. User friendliness và interface usability tập trung vào trải nghiệm sử dụng; information requirements tập trung vào quản lý và cấu trúc dữ liệu."
  },
  {
    "id": "tm248",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi khách hàng thêm một chiếc máy ảnh kỹ thuật số vào giỏ hàng trên website PhotoHub, hệ thống tự động hiển thị mục 'Thường được mua cùng' gợi ý thêm thẻ nhớ tốc độ cao, chân máy và túi chống sốc. Đây là kỹ thuật gì?",
    "options": [
      "Bán nâng cấp sản phẩm (up-selling)",
      "Định giá động theo nhu cầu (dynamic pricing)",
      "Bán chéo sản phẩm (cross-selling)",
      "Đấu giá trực tuyến ngược (reverse auction)"
    ],
    "correct": [
      2
    ],
    "explanation": "Đáp án đúng là **Bán chéo sản phẩm (cross-selling)** — gợi ý khách hàng mua thêm các sản phẩm bổ trợ có liên quan đến món hàng đang chọn (máy ảnh kèm thẻ nhớ, túi đựng). Phân biệt với **up-selling** là gợi ý chuyển sang phiên bản máy ảnh đắt tiền và cao cấp hơn; dynamic pricing là thay đổi giá linh hoạt; reverse auction là đấu giá giảm dần."
  },
  {
    "id": "tm249",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Website bán đồ nội thất HomeDecor cung cấp bảng so sánh chất liệu gỗ, công cụ đo kích thước phòng 3D, đánh giá từ người mua trước và chatbot tư vấn thông số để khách hàng cân nhắc trước khi quyết định đặt hàng. Hoạt động này thuộc giai đoạn hỗ trợ nào?",
    "options": [
      "Hỗ trợ trong quá trình mua hàng (during-purchase support)",
      "Hỗ trợ trước khi mua hàng (pre-purchase support)",
      "Hỗ trợ sau khi mua hàng (post-purchase support)",
      "Hỗ trợ thực hiện đơn hàng (order fulfillment support)"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Hỗ trợ trước khi mua hàng (pre-purchase support)** vì toàn bộ công cụ so sánh, tư vấn và đánh giá đều nhằm giúp khách hàng tìm kiếm thông tin và ra quyết định chọn mua sản phẩm. During-purchase support diễn ra khi đang đặt và chờ giao hàng; post-purchase support diễn ra sau khi khách nhận hàng; order fulfillment thuộc khâu giao nhận."
  },
  {
    "id": "tm250",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Sau khi giao thành công máy lọc không khí cho khách hàng, công ty AirPure gửi email hướng dẫn lắp màng lọc, kích hoạt bảo hành điện tử và cung cấp kênh tiếp nhận yêu cầu đổi trả hoặc sửa chữa. Đây là hình thức hỗ trợ nào?",
    "options": [
      "Hỗ trợ trước khi mua hàng (pre-purchase support)",
      "Hỗ trợ trong quá trình đặt hàng (during-purchase support)",
      "Hỗ trợ tìm kiếm thông tin sản phẩm (product search support)",
      "Hỗ trợ sau khi mua hàng (post-purchase support)"
    ],
    "correct": [
      3
    ],
    "explanation": "Đáp án đúng là **Hỗ trợ sau khi mua hàng (post-purchase support)** — bao gồm hướng dẫn sử dụng, bảo hành, bảo trì, giải quyết khiếu nại và đổi trả sau khi giao dịch mua bán đã hoàn tất giao nhận. Pre-purchase và product search hỗ trợ giai đoạn tìm hiểu sản phẩm; during-purchase hỗ trợ trong lúc đặt hàng và theo dõi giao vận."
  },
  {
    "id": "tm251",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong mô hình vận hành doanh nghiệp thương mại điện tử, các hoạt động tương tác trực tiếp với khách hàng như hiển thị danh mục sản phẩm, giỏ hàng điện tử, tư vấn trực tuyến và giao diện thanh toán thuộc nhóm nào?",
    "options": [
      "Hoạt động tiền sảnh / giao diện khách hàng (front-office operations)",
      "Hoạt động hậu trường / xử lý nội bộ (back-office operations)",
      "Hoạt động hậu cần thu hồi hàng lỗi (reverse logistics operations)",
      "Hoạt động quản trị kho bãi vật lý (warehouse operations)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Hoạt động tiền sảnh / giao diện khách hàng (front-office operations)** — nơi doanh nghiệp tiếp xúc trực tiếp với khách hàng qua website/ứng dụng (danh mục, giỏ hàng, thanh toán, chăm sóc khách hàng). Ngược lại, back-office operations, warehouse operations và reverse logistics là các hoạt động xử lý phía sau không hiển thị trực tiếp tới khách."
  },
  {
    "id": "tm252",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong quy trình vận hành một sàn thương mại điện tử, các hoạt động diễn ra phía sau như kiểm soát tồn kho, đóng gói tại nhà kho, đối soát kế toán và điều phối đội xe vận chuyển thuộc nhóm hoạt động nào?",
    "options": [
      "Hoạt động tiền sảnh tiếp xúc khách hàng (front-office operations)",
      "Hoạt động quảng bá thương hiệu trực tuyến (online branding operations)",
      "Hoạt động hậu trường nội bộ (back-office operations)",
      "Hoạt động giới thiệu danh mục sản phẩm (product presentation operations)"
    ],
    "correct": [
      2
    ],
    "explanation": "Đáp án đúng là **Hoạt động hậu trường nội bộ (back-office operations)** — bao gồm quản lý kho, đóng gói, vận chuyển, kế toán và mua hàng, không tương tác trực tiếp trên giao diện với khách nhưng quyết định khả năng hoàn tất đơn hàng. Front-office, online branding và product presentation đều là các hoạt động hướng ra phía khách hàng."
  },
  {
    "id": "tm253",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một tạp chí tài chính trực tuyến cho phép mọi độc giả đọc miễn phí tin tức thị trường cơ bản, nhưng yêu cầu trả phí thuê bao để truy cập các báo cáo phân tích chuyên sâu và bộ dữ liệu độc quyền. Các báo cáo thu phí đó thuộc loại nội dung nào?",
    "options": [
      "Nội dung phổ thông miễn phí (commodity content)",
      "Nội dung cao cấp trả phí (premium content)",
      "Thông tin nội bộ cục bộ (local content)",
      "Nội dung trao đổi cộng đồng (community content)"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Nội dung cao cấp trả phí (premium content)** — thông tin có giá trị gia tăng cao, chuyên sâu hoặc độc quyền mà người dùng phải trả phí để truy cập. Commodity content là thông tin phổ thông miễn phí (như tin tức cơ bản); local content không bao giờ đưa lên web; community content do người dùng đóng góp thảo luận."
  },
  {
    "id": "tm254",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Thay vì vận hành một cửa hàng đơn lẻ của riêng mình, tập đoàn MegaShop xây dựng một website tập hợp hàng trăm gian hàng độc lập của nhiều thương hiệu bán lẻ khác nhau dưới cùng một địa chỉ truy cập chung. Mô hình này được gọi là gì?",
    "options": [
      "Gian hàng trực tuyến đơn lẻ (electronic storefront)",
      "Cổng mua sắm nội bộ doanh nghiệp (private e-procurement)",
      "Sàn đấu giá ngược B2B (reverse auction exchange)",
      "Trung tâm mua sắm điện tử (electronic mall / e-mall)"
    ],
    "correct": [
      3
    ],
    "explanation": "Đáp án đúng là **Trung tâm mua sắm điện tử (electronic mall / e-mall)** — tập hợp nhiều cửa hàng trực tuyến độc lập dưới một mái nhà chung trên Internet, tương tự trung tâm thương mại truyền thống. Electronic storefront chỉ là một cửa hàng của một đơn vị duy nhất; private e-procurement và reverse auction thuộc lĩnh vực mua sắm B2B."
  },
  {
    "id": "tm255",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong hoạt động mua sắm điện tử (e-procurement), một tập đoàn xây dựng đăng tải yêu cầu mua 5.000 tấn thép lên hệ thống đấu thầu trực tuyến để nhiều nhà cung cấp cạnh tranh chào giá thấp dần nhằm giành hợp đồng. Đây là hình thức gì?",
    "options": [
      "Đấu giá ngược (reverse auction)",
      "Đấu giá xuôi truyền thống (forward auction)",
      "Bán chéo sản phẩm B2B (B2B cross-selling)",
      "Mua sắm qua danh mục cố định (fixed-price catalog buying)"
    ],
    "correct": [
      0
    ],
    "explanation": "Đáp án đúng là **Đấu giá ngược (reverse auction)** — hình thức phổ biến trong mua sắm điện tử B2B, nơi một người mua đưa ra yêu cầu và nhiều nhà cung cấp cạnh tranh hạ giá chào thầu xuống mức thấp nhất. Forward auction là nhiều người mua cạnh tranh đẩy giá lên cao; fixed-price catalog mua theo giá niêm yết sẵn; cross-selling là gợi ý sản phẩm bổ trợ."
  },
  {
    "id": "tm256",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một startup thời trang có ngân sách ban đầu hạn chế và không có đội ngũ lập trình viên riêng nên chọn trả phí thuê bao hàng tháng cho một nền tảng TMĐT dựng sẵn (như Shopify/Haravan) để mở cửa hàng trực tuyến trong 2 ngày. Phương thức phát triển hệ thống này là gì?",
    "options": [
      "Tự phát triển nội bộ hoàn toàn (insourcing / in-house development)",
      "Thuê giải pháp phần mềm sẵn có (leasing / SaaS)",
      "Thuê gia công lập trình riêng biệt (custom outsourcing)",
      "Tích hợp ứng dụng doanh nghiệp quy mô lớn (EAI)"
    ],
    "correct": [
      1
    ],
    "explanation": "Đáp án đúng là **Thuê giải pháp phần mềm sẵn có (leasing / SaaS)** — doanh nghiệp trả phí định kỳ để sử dụng nền tảng TMĐT đã xây dựng sẵn, giúp triển khai nhanh, chi phí đầu tư ban đầu thấp và không cần đội ngũ CNTT riêng. Insourcing là tự lập trình bằng nhân sự nội bộ; custom outsourcing là thuê đối tác viết phần mềm riêng; EAI là tích hợp các hệ thống doanh nghiệp."
  },
  {
    "id": "tm257",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Chuỗi bán lẻ thời trang Việt Tiến duy trì hơn 1.000 cửa hàng vật lý trên toàn quốc đồng thời vận hành website bán hàng trực tuyến và gian hàng trên sàn Shopee. Mô hình kinh doanh của doanh nghiệp này thuộc loại nào?",
    "options": [
      "Doanh nghiệp thuần túy truyền thống - Brick-and-mortar",
      "Doanh nghiệp kết hợp truyền thống và trực tuyến - Click-and-mortar",
      "Doanh nghiệp thuần túy trực tuyến không cửa hàng - Pure-play",
      "Doanh nghiệp môi giới trung gian trực tuyến - Virtual broker"
    ],
    "correct": [
      1
    ],
    "explanation": "Click-and-mortar (còn gọi là Brick-and-click) là mô hình doanh nghiệp kết hợp vận hành đồng thời cả kênh cửa hàng vật lý truyền thống lẫn kênh thương mại điện tử trực tuyến."
  },
  {
    "id": "tm258",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khán giả đang xem chương trình giới thiệu đồ gia dụng trên truyền hình tương tác VTVcab có thể dùng điều khiển từ xa bấm nút đặt mua sản phẩm ngay trên màn hình TV. Hình thức giao dịch này được gọi là gì?",
    "options": [
      "Thương mại qua mạng Internet - i-Commerce",
      "Kinh doanh hợp tác điện tử - c-Business",
      "Thương mại qua truyền hình tương tác - t-Commerce",
      "Thương mại qua thiết bị di động - m-Commerce"
    ],
    "correct": [
      2
    ],
    "explanation": "t-Commerce (Television Commerce) là hình thức thương mại điện tử cho phép người xem tương tác và đặt mua hàng hóa, dịch vụ trực tiếp thông qua hệ thống truyền hình kỹ thuật số tương tác."
  },
  {
    "id": "tm259",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Website ChemConnect.com chỉ tập trung cung cấp tin tức chuyên ngành, danh mục nhà cung cấp và sàn giao dịch riêng cho các doanh nghiệp thuộc ngành công nghiệp hóa chất toàn cầu. Đây là ví dụ điển hình của loại cổng thông tin nào?",
    "options": [
      "Cổng thông tin dọc chuyên ngành - Vertical portal (Vortal)",
      "Cổng thông tin ngang đa lĩnh vực - Horizontal portal",
      "Cổng thông tin nội bộ doanh nghiệp - Corporate portal",
      "Cổng thông tin tìm kiếm đại chúng - Search portal"
    ],
    "correct": [
      0
    ],
    "explanation": "Vertical portal (Vortal) là cổng thông tin dọc chuyên sâu vào một ngành nghề hoặc lĩnh vực cụ thể (như hóa chất, y tế, thép), khác với Horizontal portal cung cấp thông tin tổng hợp đa lĩnh vực."
  },
  {
    "id": "tm260",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tập đoàn Điện lực Việt Nam (EVN) đăng tải hồ sơ mời mua 5.000 máy biến áp lên hệ thống mạng đấu thầu quốc gia để các nhà sản xuất nộp hồ sơ chào giá cạnh tranh trực tuyến. Mô hình giao dịch nào đang được áp dụng?",
    "options": [
      "Mô hình khách hàng tự định giá - Name your own price",
      "Mô hình mua chung theo nhóm lớn - Group purchasing",
      "Mô hình bán hàng trực tiếp tới người dùng - Direct marketing",
      "Mô hình đấu thầu mua sắm điện tử - Electronic tendering"
    ],
    "correct": [
      3
    ],
    "explanation": "Electronic tendering (đấu thầu điện tử) thường được các doanh nghiệp lớn và cơ quan chính phủ sử dụng để mời nhiều nhà cung cấp chào giá cạnh tranh trực tuyến cho các gói thầu giá trị cao."
  },
  {
    "id": "tm261",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Nhà máy dệt May 10 phát sinh sự cố hỏng van hơi đột xuất nên phòng vật tư lập tức đặt mua lô phụ tùng bảo trì, sửa chữa (MROs) trên sàn B2B theo giá thị trường hiện tại mà không ký hợp đồng dài hạn. Đây là phương thức mua sắm nào?",
    "options": [
      "Tìm nguồn cung ứng chiến lược dài hạn - Strategic sourcing",
      "Mua sắm giao ngay theo nhu cầu đột xuất - Spot buying",
      "Mua sắm nguyên liệu trực tiếp theo kế hoạch - Direct sourcing",
      "Hợp đồng cung ứng định kỳ theo chu kỳ - Systematic sourcing"
    ],
    "correct": [
      1
    ],
    "explanation": "Spot buying là hoạt động mua sắm giao ngay theo giá thị trường khi phát sinh nhu cầu tức thời, thường áp dụng cho nhóm hàng hóa gián tiếp như vật tư bảo trì, sửa chữa và vận hành (MROs)."
  },
  {
    "id": "tm262",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trên website của Công ty Máy tính An Phát, khách hàng chọn cấu hình PC, điền địa chỉ giao hàng, chọn phương thức vận chuyển và nhấn nút xác nhận để hệ thống tạo mã đơn hàng. Quy trình này thuộc chức năng nào trong giao dịch TMĐT?",
    "options": [
      "Chức năng tiếp nhận và nhập đơn hàng - Order entry function",
      "Chức năng thanh toán điện tử trực tuyến - Electronic payment function",
      "Chức năng hoàn tất và giao nhận hàng hóa - Order fulfillment function",
      "Chức năng chăm sóc khách hàng sau bán - Post-sale service function"
    ],
    "correct": [
      0
    ],
    "explanation": "Order entry function (chức năng nhập/tiếp nhận đơn hàng) bao gồm các bước khách hàng lựa chọn sản phẩm, nhập thông tin giao nhận và gửi yêu cầu đặt mua để hệ thống ghi nhận đơn hàng."
  },
  {
    "id": "tm263",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Sau khi khách hàng thanh toán bằng thẻ Visa trên website đặt phòng Agoda và ngân hàng phát hành đã kiểm tra đủ hạn mức, bước tiếp theo để tiền thực sự được chuyển vào tài khoản của Agoda tại ngân hàng thanh toán được gọi là gì?",
    "options": [
      "Giai đoạn xác thực danh tính chủ thẻ - Cardholder authentication",
      "Giai đoạn cấp phép hạn mức giao dịch - Payment authorization",
      "Giai đoạn thanh quyết toán giao dịch - Payment settlement",
      "Giai đoạn mã hóa thông tin thẻ tín dụng - Card encryption"
    ],
    "correct": [
      2
    ],
    "explanation": "Trong thanh toán thẻ, Authorization là bước kiểm tra tính hợp lệ và giữ hạn mức, còn Settlement (thanh quyết toán) là bước luân chuyển tiền thực sự từ ngân hàng phát hành sang tài khoản người bán."
  },
  {
    "id": "tm264",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Giám đốc Công ty Minh Long sử dụng loại thẻ American Express không áp đặt hạn mức chi tiêu cố định hằng tháng, nhưng hợp đồng quy định bắt buộc phải thanh toán toàn bộ 100% dư nợ vào cuối mỗi kỳ sao kê. Đây là loại thẻ nào?",
    "options": [
      "Thẻ tín dụng cho phép trả góp xoay vòng - Credit card",
      "Thẻ ghi nợ trừ trực tiếp vào tài khoản - Debit card",
      "Thẻ thông minh tích hợp ví điện tử - Smart card",
      "Thẻ thanh toán phải tất toán cuối kỳ - Charge card"
    ],
    "correct": [
      3
    ],
    "explanation": "Charge card (thẻ thanh toán/thẻ tính phí) cho phép chi tiêu trước trả tiền sau và thường không giới hạn hạn mức cứng, nhưng chủ thẻ bắt buộc phải thanh toán toàn bộ dư nợ vào cuối kỳ chứ không được trả tối thiểu xoay vòng như Credit card."
  },
  {
    "id": "tm265",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Công ty Xuất nhập khẩu Cà phê Đắk Lắk cần gửi điện chuyển tiền thanh toán lô máy rang xay trị giá 250.000 USD cho đối tác tại Đức thông qua hệ thống liên ngân hàng quốc tế. Mạng lưới truyền thông tài chính nào được các ngân hàng sử dụng?",
    "options": [
      "Hệ thống thanh toán bù trừ tự động nội địa - ACH",
      "Hiệp hội viễn thông tài chính liên ngân hàng - SWIFT",
      "Hệ thống chuyển tiền điện tử tại điểm bán - EFTPOS",
      "Mạng lưới thanh toán thẻ nội địa quốc gia - NAPAS"
    ],
    "correct": [
      1
    ],
    "explanation": "SWIFT (Society for Worldwide Interbank Financial Telecommunication) là mạng lưới viễn thông tài chính chuẩn hóa được các ngân hàng trên toàn cầu sử dụng để thực hiện các giao dịch chuyển tiền quốc tế an toàn."
  },
  {
    "id": "tm266",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong quy trình thanh toán thẻ trực tuyến, nếu cửa hàng TMĐT không hoàn tất việc giao hàng và gửi yêu cầu thanh quyết toán trong thời hạn hiệu lực chuẩn của mã cấp phép (Authorization), mã này sẽ hết hạn và người bán chịu rủi ro bị từ chối thanh toán. Thời hạn này thông thường là bao lâu?",
    "options": [
      "Trong vòng 3 ngày kể từ khi cấp phép",
      "Trong vòng 15 ngày kể từ khi cấp phép",
      "Trong vòng 30 ngày kể từ khi cấp phép",
      "Trong vòng 45 ngày kể từ khi cấp phép"
    ],
    "correct": [
      0
    ],
    "explanation": "Theo quy định chuẩn trong thanh toán thẻ trực tuyến (giáo trình TIKT1129), thời hạn hiệu lực thông thường của một lần cấp phép (Authorization) là 3 ngày; nếu vượt quá, người bán cần xin cấp phép lại để tránh rủi ro thanh toán."
  },
  {
    "id": "tm267",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Công ty Nội thất Hòa Phát chi ngân sách đấu giá từ khóa \"bàn làm việc văn phòng\" trên Google Ads để hiển thị ở vị trí đầu trang có gắn nhãn \"Được tài trợ\" và trả phí mỗi khi người dùng nhấp chuột. Hoạt động này thuộc phạm trù nào?",
    "options": [
      "Tối ưu hóa thứ hạng tìm kiếm tự nhiên - SEO",
      "Tiếp thị lan truyền qua mạng xã hội - Viral marketing",
      "Tiếp thị trả phí trên công cụ tìm kiếm - SEM",
      "Tiếp thị liên kết trả hoa hồng đối tác - Affiliate marketing"
    ],
    "correct": [
      2
    ],
    "explanation": "SEM (Search Engine Marketing) là hoạt động tiếp thị trên công cụ tìm kiếm, đặc trưng bởi việc mua quảng cáo từ khóa trả phí theo lượt nhấp (PPC) để xuất hiện nổi bật, khác với SEO tập trung tối ưu kết quả tự nhiên không trả phí."
  },
  {
    "id": "tm268",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi đăng ký tài khoản tại hệ thống nhà sách Fahasa, khách hàng phải tự tay tích chọn ô \"Tôi đồng ý nhận bản tin khuyến mại qua email\" thì hệ thống mới gửi thư quảng cáo. Đây là cơ chế email marketing nào?",
    "options": [
      "Gửi thư hàng loạt không xin phép trước - Spam email",
      "Gửi thư mặc định và cho phép hủy sau - Opt-out email",
      "Gửi thư tự động theo hành vi bỏ giỏ hàng - Retargeting email",
      "Gửi thư khi có sự đồng ý chủ động - Opt-in email"
    ],
    "correct": [
      3
    ],
    "explanation": "Opt-in email marketing yêu cầu khách hàng chủ động đăng ký và đồng ý nhận thông tin quảng cáo, giúp tăng tỷ lệ mở thư và tuân thủ quy định chống thư rác (khác với Opt-out mặc định gửi trước)."
  },
  {
    "id": "tm269",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi độc giả nhấp chuột chuyển từ trang chủ báo điện tử sang một bài viết chi tiết, một màn hình quảng cáo toàn trang của hãng xe VinFast xuất hiện xen giữa trong 5 giây trước khi nội dung bài báo tải xong. Định dạng quảng cáo này là gì?",
    "options": [
      "Quảng cáo cửa sổ bật lên đè trang chính - Pop-up ad",
      "Quảng cáo xen kẽ giữa hai trang web - Interstitial ad",
      "Quảng cáo cửa sổ ẩn dưới màn hình chính - Pop-under ad",
      "Quảng cáo biểu ngữ cố định đầu trang - Banner ad"
    ],
    "correct": [
      1
    ],
    "explanation": "Interstitials (quảng cáo xen kẽ) là các trang quảng cáo xuất hiện chèn giữa hai trang nội dung trong lúc chuyển trang, khác với Pop-up (bật cửa sổ mới phía trên) và Pop-under (bật cửa sổ ẩn phía dưới)."
  },
  {
    "id": "tm270",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Chiến dịch quảng cáo biểu ngữ của thương hiệu mỹ phẩm Cocoon đạt 50.000 lượt hiển thị (impressions) và thu về 1.000 lượt nhấp chuột (clicks) với tổng chi phí 4.000.000 VNĐ. Tỷ lệ nhấp chuột (CTR) và chi phí mỗi lượt nhấp (CPC) lần lượt là bao nhiêu?",
    "options": [
      "CTR đạt 2% và CPC bằng 4.000 VNĐ",
      "CTR đạt 5% và CPC bằng 4.000 VNĐ",
      "CTR đạt 2% và CPC bằng 8.000 VNĐ",
      "CTR đạt 0,5% và CPC bằng 2.000 VNĐ"
    ],
    "correct": [
      0
    ],
    "explanation": "CTR = (1.000 / 50.000) × 100% = 2%. CPC = Tổng chi phí / Số lượt nhấp = 4.000.000 / 1.000 = 4.000 VNĐ."
  },
  {
    "id": "tm271",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Hãng giày Biti's mở nền tảng trực tuyến cho phép cộng đồng người tiêu dùng tự thiết kế phối màu mới cho dòng Hunter và bình chọn mẫu đẹp nhất để đưa vào sản xuất hàng loạt. Hoạt động này thể hiện rõ nhất chữ C nào trong mô hình 4Cs của Marketing số?",
    "options": [
      "Định giá linh hoạt theo nhu cầu - Currency",
      "Đối thoại hai chiều với khách hàng - Conversation",
      "Đồng sáng tạo sản phẩm cùng khách hàng - Co-creation",
      "Kích hoạt phân phối qua cộng đồng - Communal Activation"
    ],
    "correct": [
      2
    ],
    "explanation": "Trong mô hình 4Cs (Co-creation, Currency, Communal Activation, Conversation), Co-creation (đồng sáng tạo) là chiến lược phát triển sản phẩm mới có sự tham gia đóng góp ý tưởng trực tiếp từ khách hàng."
  },
  {
    "id": "tm272",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Sau khi ký số xác nhận đơn đặt mua lô hàng 500 tấn thép trên sàn B2B, bên mua muốn hủy kèo nên tuyên bố mình chưa từng gửi đơn hàng đó. Yêu cầu an ninh nào trong TMĐT được thiết kế để ngăn chặn hành vi phủ nhận giao dịch này?",
    "options": [
      "Tính bí mật của dữ liệu truyền tải - Confidentiality",
      "Tính toàn vẹn của thông điệp dữ liệu - Integrity",
      "Tính sẵn sàng của hệ thống máy chủ - Availability",
      "Tính chống chối bỏ giao dịch đã thực hiện - Non-repudiation"
    ],
    "correct": [
      3
    ],
    "explanation": "Non-repudiation (tính chống chối bỏ) đảm bảo các bên tham gia giao dịch điện tử không thể phủ nhận việc mình đã gửi, nhận thông điệp hoặc thực hiện giao dịch, thường được đảm bảo nhờ chữ ký số."
  },
  {
    "id": "tm273",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi so sánh giao thức SSL/TLS và giao thức SET trong thanh toán thẻ trực tuyến, điểm ưu việt đặc trưng của giao thức SET nhờ cơ chế chữ ký kép (Dual Signature) là gì?",
    "options": [
      "Người bán không thấy số thẻ còn ngân hàng không thấy chi tiết đơn hàng",
      "Người bán lưu trực tiếp mã PIN thẻ để xử lý thanh toán nhanh hơn",
      "Khách hàng không cần sử dụng chứng thư số khi thanh toán trực tuyến",
      "Hệ thống chỉ mã hóa đường truyền mà không cần xác thực các bên giao dịch"
    ],
    "correct": [
      0
    ],
    "explanation": "Giao thức SET (Secure Electronic Transaction) sử dụng chữ ký kép (Dual Signature) giúp tách biệt thông tin đặt hàng và thông tin thanh toán: người bán chỉ thấy đơn hàng (không thấy số thẻ) còn ngân hàng chỉ thấy thông tin thanh toán (không thấy chi tiết hàng hóa)."
  },
  {
    "id": "tm274",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tin tặc cài đặt một chương trình nghe lén trên mạng Wi-Fi công cộng tại quán cà phê để âm thầm thu thập các gói tin chưa mã hóa chứa tên đăng nhập và mật khẩu của khách hàng đang mua sắm trực tuyến. Công cụ tấn công này là gì?",
    "options": [
      "Tấn công từ chối dịch vụ phân tán - DDoS attack",
      "Chương trình nghe lén gói tin mạng - Sniffer",
      "Tấn công giả mạo trang web lừa đảo - Phishing",
      "Mã độc tống tiền mã hóa dữ liệu - Ransomware"
    ],
    "correct": [
      1
    ],
    "explanation": "Sniffer (chương trình nghe lén/đánh hơi gói tin) được dùng để theo dõi và đánh cắp dữ liệu truyền qua mạng, trực tiếp đe dọa tính bí mật (Confidentiality) của giao dịch TMĐT."
  },
  {
    "id": "tm275",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Ngân hàng Vietcombank áp dụng thuật toán RSA để trao đổi khóa phiên an toàn với khách hàng, trong đó dữ liệu được mã hóa bằng khóa công khai (Public key) của người nhận và chỉ giải mã được bằng khóa bí mật (Private key) tương ứng. Đây là phương pháp mã hóa nào?",
    "options": [
      "Mã hóa đối xứng dùng chung khóa - Symmetric encryption",
      "Mã hóa băm một chiều không giải mã - Hash function",
      "Mã hóa bất đối xứng khóa công khai - Asymmetric encryption",
      "Mã hóa khối dữ liệu chuẩn cũ - DES encryption"
    ],
    "correct": [
      2
    ],
    "explanation": "RSA là thuật toán tiêu biểu của mã hóa bất đối xứng (Asymmetric / Public-key encryption), sử dụng cặp khóa khác nhau gồm khóa công khai và khóa bí mật, khắc phục nhược điểm phân phối khóa của mã hóa đối xứng (DES, 3-DES)."
  },
  {
    "id": "tm276",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong quy trình tạo lập chữ ký số (Digital Signature) theo hạ tầng khóa công khai PKI, sau khi dùng hàm băm (Hash function) để tạo ra bản đại diện thông điệp (Message digest), người gửi sẽ thực hiện bước nào tiếp theo để tạo chữ ký số?",
    "options": [
      "Mã hóa bản đại diện thông điệp bằng khóa bí mật của người gửi",
      "Mã hóa bản đại diện thông điệp bằng khóa công khai của người gửi",
      "Mã hóa toàn bộ văn bản gốc bằng khóa bí mật của tổ chức CA",
      "Giải mã bản đại diện thông điệp bằng khóa công khai của người nhận"
    ],
    "correct": [
      0
    ],
    "explanation": "Để tạo chữ ký số, người gửi băm văn bản gốc thành Message digest rồi mã hóa Message digest đó bằng Private key (khóa bí mật) của chính mình; người nhận sẽ dùng Public key của người gửi (được CA chứng thực) để kiểm tra."
  },
  {
    "id": "tm277",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tập đoàn Toyota Việt Nam cho phép hơn 40 nhà cung cấp linh kiện bên ngoài truy cập vào hệ thống quản lý tồn kho của hãng thông qua đường hầm mã hóa bảo mật (Tunnel/VPN) trên nền Internet. Mạng này được gọi là gì?",
    "options": [
      "Mạng nội bộ chỉ dành cho nhân viên - Intranet",
      "Mạng mở rộng kết nối với đối tác - Extranet",
      "Mạng cục bộ trong một tòa nhà - LAN",
      "Mạng công cộng mở cho mọi người - Public Internet"
    ],
    "correct": [
      1
    ],
    "explanation": "Extranet là mạng mở rộng cho phép các đối tác kinh doanh, nhà cung cấp hoặc khách hàng được ủy quyền bên ngoài truy cập an toàn vào một phần mạng nội bộ doanh nghiệp thông qua cơ chế đường hầm bảo mật (Tunnel/VPN)."
  },
  {
    "id": "tm278",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Công ty Cổ phần MISA tự đầu tư mua sắm toàn bộ hệ thống máy chủ phần cứng đắt tiền, sau đó chỉ thuê không gian tủ rack, nguồn điện dự phòng và đường truyền Internet tốc độ cao tại trung tâm dữ liệu của Viettel IDC. Dịch vụ này là gì?",
    "options": [
      "Dịch vụ thuê lưu trữ chia sẻ - Shared hosting",
      "Dịch vụ thuê máy chủ ảo hóa - Virtual private server",
      "Dịch vụ phần mềm đám mây - Software as a Service",
      "Dịch vụ thuê chỗ đặt máy chủ - Co-location"
    ],
    "correct": [
      3
    ],
    "explanation": "Co-location là dịch vụ doanh nghiệp tự sở hữu và quản trị phần cứng máy chủ của mình, chỉ thuê chỗ đặt vật lý, điện, điều hòa và kết nối băng thông tại trung tâm dữ liệu của nhà cung cấp (ISP/IDC)."
  },
  {
    "id": "tm279",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một startup TMĐT vừa thành lập quyết định sử dụng hạ tầng Điện toán đám mây (Cloud Computing) của AWS thay vì tự mua máy chủ vật lý ngay từ đầu. Lợi ích kinh tế trực tiếp quan trọng nhất của giải pháp này là gì?",
    "options": [
      "Giảm chi phí đầu tư hạ tầng IT ban đầu và mở rộng linh hoạt theo nhu cầu",
      "Loại bỏ hoàn toàn nhu cầu kết nối Internet tốc độ cao khi vận hành web",
      "Đảm bảo website tự động đứng top đầu kết quả tìm kiếm mà không cần SEO",
      "Miễn trừ toàn bộ trách nhiệm pháp lý về bảo mật dữ liệu khách hàng"
    ],
    "correct": [
      0
    ],
    "explanation": "Cloud Computing giúp doanh nghiệp giảm đáng kể chi phí đầu tư cố định (CAPEX) cho phần cứng IT ban đầu, chỉ trả tiền theo mức sử dụng thực tế và dễ dàng co giãn tài nguyên khi lưu lượng truy cập tăng đột biến."
  },
  {
    "id": "tm280",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Để kết nối mạng cục bộ (LAN) tại văn phòng chi nhánh với mạng diện rộng (WAN) bên ngoài và định tuyến các gói tin giữa các mạng khác nhau, quản trị viên cần sử dụng thiết bị mạng chủ chốt nào?",
    "options": [
      "Bộ chia tín hiệu tầng vật lý - Hub",
      "Bộ chuyển mạch mạng nội bộ - Switch",
      "Bộ định tuyến kết nối liên mạng - Router",
      "Cảm biến không dây tầm ngắn - Zigbee"
    ],
    "correct": [
      2
    ],
    "explanation": "Trong hạ tầng mạng, Hub và Switch chủ yếu hoạt động trong mạng cục bộ (LAN), còn Router (bộ định tuyến) dùng để kết nối và định tuyến gói tin giữa các mạng khác nhau (như kết nối LAN ra WAN/Internet)."
  },
  {
    "id": "tm281",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi xây dựng website bán hàng trực tuyến cho thương hiệu thời trang Canifa, đội ngũ kỹ thuật cần tích hợp một thành phần phần mềm đóng vai trò cầu nối truyền tải dữ liệu thẻ được mã hóa giữa website và hệ thống ngân hàng để xử lý thanh toán. Thành phần này là gì?",
    "options": [
      "Danh mục sản phẩm trực tuyến - Online catalog",
      "Cổng thanh toán điện tử - Payment gateway",
      "Phần mềm giỏ hàng điện tử - Shopping cart",
      "Hệ thống quản trị nội dung - Content management"
    ],
    "correct": [
      1
    ],
    "explanation": "Payment gateway (cổng thanh toán điện tử) là cầu nối kỹ thuật bảo mật giữa website TMĐT và mạng lưới ngân hàng/tổ chức thẻ nhằm xác thực và xử lý các giao dịch thanh toán trực tuyến."
  },
  {
    "id": "tm282",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Công ty Phần mềm FPT phát hiện một cá nhân ở nước ngoài đăng ký trái phép tên miền quốc tế \".com\" trùng với nhãn hiệu đã đăng ký của mình. Tổ chức quốc tế nào chịu trách nhiệm quản lý hệ thống tên miền toàn cầu và điều phối chính sách giải quyết tranh chấp tên miền này?",
    "options": [
      "Ủy ban Luật Thương mại Quốc tế LHQ - UNCITRAL",
      "Tổ chức Thương mại Thế giới toàn cầu - WTO",
      "Phòng Thương mại Quốc tế tại Paris - ICC",
      "Tổ chức quản lý tên miền và địa chỉ IP - ICANN"
    ],
    "correct": [
      3
    ],
    "explanation": "ICANN (Internet Corporation for Assigned Names and Numbers) là tổ chức quản lý hệ thống tên miền (DNS) và địa chỉ IP toàn cầu, đồng thời ban hành chính sách giải quyết tranh chấp tên miền thống nhất (UDRP)."
  },
  {
    "id": "tm283",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo Luật Giao dịch điện tử số 51/2005/QH11 của Việt Nam (Điều 12), một thông điệp dữ liệu được công nhận có giá trị pháp lý như văn bản giấy khi đáp ứng điều kiện cốt lõi nào sau đây?",
    "options": [
      "Thông điệp dữ liệu đó phải được in ra giấy và đóng dấu đỏ lưu kho",
      "Thông tin chứa trong thông điệp dữ liệu có thể truy cập và tham chiếu khi cần",
      "Thông điệp dữ liệu đó bắt buộc phải công chứng tại cơ quan tư pháp",
      "Thông điệp dữ liệu đó phải được lưu trữ trên máy chủ đặt tại nước ngoài"
    ],
    "correct": [
      1
    ],
    "explanation": "Điều 12 Luật Giao dịch điện tử 51/2005/QH11 quy định: trường hợp pháp luật yêu cầu thông tin phải được thể hiện bằng văn bản thì thông điệp dữ liệu được xem là đáp ứng yêu cầu nếu thông tin chứa trong đó có thể truy cập và sử dụng được để tham chiếu khi cần thiết."
  },
  {
    "id": "tm284",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Cổng Dịch vụ công Quốc gia cho phép công dân nộp hồ sơ cấp đổi hộ chiếu trực tuyến, thanh toán lệ phí ngay qua tài khoản ngân hàng trực tuyến và nhận kết quả chuyển phát tận nhà mà không cần đến cơ quan nhà nước. Theo Nghị định 43/2011/NĐ-CP, đây là dịch vụ công trực tuyến mức độ mấy?",
    "options": [
      "Dịch vụ công trực tuyến mức độ 4",
      "Dịch vụ công trực tuyến mức độ 3",
      "Dịch vụ công trực tuyến mức độ 2",
      "Dịch vụ công trực tuyến mức độ 1"
    ],
    "correct": [
      0
    ],
    "explanation": "Theo Nghị định 43/2011/NĐ-CP, dịch vụ công trực tuyến mức độ 4 là mức cao nhất, cho phép người sử dụng điền, gửi hồ sơ, thanh toán lệ phí hoàn toàn trực tuyến và nhận kết quả trực tuyến hoặc qua bưu điện."
  },
  {
    "id": "tm285",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo mô hình 4 giai đoạn phát triển Chính phủ điện tử của Gartner, khi cơ quan thuế triển khai cổng điện tử cho phép doanh nghiệp kê khai, nộp thuế trực tuyến và nhận biên lai điện tử hoàn chỉnh trên mạng, hệ thống đang ở giai đoạn nào?",
    "options": [
      "Giai đoạn hiện diện thông tin cơ bản - Presence",
      "Giai đoạn tương tác tải biểu mẫu đơn giản - Interaction",
      "Giai đoạn thực hiện giao dịch trực tuyến - Transaction",
      "Giai đoạn chuyển đổi tái cấu trúc toàn diện - Transformation"
    ],
    "correct": [
      2
    ],
    "explanation": "Theo mô hình 4 giai đoạn của Gartner (Presence → Interaction → Transaction → Transformation), giai đoạn Transaction (Giao dịch) cho phép công dân và doanh nghiệp thực hiện trọn vẹn các giao dịch hành chính/tài chính như nộp thuế, cấp phép trực tuyến."
  },
  {
    "id": "tm286",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Công ty Tiki xây dựng nền tảng cho phép hàng nghìn nhà bán hàng bên thứ ba mở gian hàng, đăng bán sản phẩm và giao dịch với người mua trên cùng một hệ thống. Theo Nghị định 52/2013/NĐ-CP, Tiki phải thực hiện thủ tục pháp lý nào với Bộ Công Thương?",
    "options": [
      "Thực hiện thủ tục thông báo website TMĐT bán hàng",
      "Miễn thực hiện thủ tục nếu chưa thu phí gian hàng",
      "Chỉ cần đăng ký bảo hộ bản quyền tên miền website",
      "Thực hiện thủ tục đăng ký website cung cấp dịch vụ"
    ],
    "correct": [
      3
    ],
    "explanation": "Theo Nghị định 52/2013/NĐ-CP, website TMĐT bán hàng (tự bán hàng của mình) thực hiện thủ tục Thông báo, còn website cung cấp dịch vụ TMĐT (như sàn giao dịch TMĐT, website đấu giá, website khuyến mại trực tuyến) bắt buộc phải thực hiện thủ tục Đăng ký với Bộ Công Thương."
  },
  {
    "id": "tm287",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong mô hình thương mại điện tử C2C, hai hình thức giao dịch phổ biến nhất hiện nay giữa các cá nhân thông qua website trung gian là gì?",
    "options": [
      "Bán buôn hợp đồng dài hạn và phân phối độc quyền",
      "Đấu giá trực tuyến và đăng tin rao vặt trực tuyến",
      "Đấu thầu ngược trực tuyến và cung ứng chuỗi giá trị",
      "Nhượng quyền thương hiệu số và liên kết tiếp thị"
    ],
    "correct": [
      1
    ],
    "explanation": "Trong mô hình C2C (Consumer-to-Consumer), người tiêu dùng giao dịch trực tiếp với nhau thông qua bên trung gian, trong đó phổ biến nhất là đấu giá trực tuyến (như eBay) và rao vặt trực tuyến (như Chợ Tốt, Craigslist)."
  },
  {
    "id": "tm288",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Xét về tổng giá trị giao dịch trên thị trường thương mại điện tử toàn cầu, mô hình B2B thường chiếm tỷ trọng xấp xỉ bao nhiêu phần trăm?",
    "options": [
      "Khoảng 35% tổng giá trị giao dịch toàn cầu",
      "Khoảng 55% tổng giá trị giao dịch toàn cầu",
      "Khoảng 85% tổng giá trị giao dịch toàn cầu",
      "Khoảng 15% tổng giá trị giao dịch toàn cầu"
    ],
    "correct": [
      2
    ],
    "explanation": "Dù B2C có số lượng giao dịch rất lớn và quen thuộc với người tiêu dùng, B2B (Business-to-Business) có quy mô đơn hàng rất lớn nên chiếm khoảng 85% tổng giá trị giao dịch thương mại điện tử."
  },
  {
    "id": "tm289",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Đặc điểm cốt lõi để phân biệt hàng hóa vô hình (sản phẩm số) với hàng hóa hữu hình trong thương mại điện tử là gì?",
    "options": [
      "Không tồn tại dưới dạng vật lý và có thể truyền tải trực tiếp qua mạng",
      "Có hình thái vật chất cụ thể và cần đóng gói vận chuyển qua kho bãi",
      "Chỉ được phép giao dịch trong mô hình B2B với các đơn hàng quy mô lớn",
      "Luôn có chi phí sao chép biên tăng nhanh khi số lượng khách hàng mở rộng"
    ],
    "correct": [
      0
    ],
    "explanation": "Hàng hóa vô hình (sản phẩm số như phần mềm, e-book, nhạc số, khóa học trực tuyến) không tồn tại dưới dạng vật lý, có thể phân phối tức thời qua mạng Internet với chi phí sao chép cận biên gần như bằng không."
  },
  {
    "id": "tm290",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Nhận định nào sau đây phản ánh đúng cả lợi ích nổi bật lẫn hạn chế kỹ thuật của thương mại điện tử trong giao dịch thương mại quốc tế?",
    "options": [
      "Loại bỏ hoàn toàn rào cản thuế quan nhưng làm chậm tốc độ trao đổi chứng từ",
      "Giảm chi phí đầu tư thiết bị ban đầu nhưng thu hẹp phạm vi tiếp cận thị trường",
      "Xóa bỏ mọi rủi ro pháp lý xuyên biên giới nhưng tăng chi phí thuê mặt bằng",
      "Giúp giao tiếp và giao dịch dễ dàng hơn nhưng đòi hỏi phần cứng, phần mềm và nối mạng"
    ],
    "correct": [
      3
    ],
    "explanation": "TMĐT giúp các bên giao tiếp, đàm phán và giao dịch xuyên biên giới dễ dàng, nhanh chóng hơn; tuy nhiên hạn chế kỹ thuật cơ bản là các bên bắt buộc phải đầu tư phần cứng, phần mềm và hạ tầng kết nối mạng phù hợp."
  },
  {
    "id": "tm291",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Thuật ngữ nào sau đây KHÔNG phản ánh hoàn toàn chính xác bản chất của Thương mại điện tử, và đặc trưng nào KHÔNG phải là đặc trưng riêng có của TMĐT?",
    "options": [
      "E-Commerce; giao dịch không bị giới hạn bởi biên giới địa lý quốc gia",
      "Electronic Commerce; mạng Internet là hạ tầng truyền tải thông tin chính",
      "Electronic Business; thông tin thị trường là công cụ cạnh tranh của doanh nghiệp",
      "Online Retailing; quá trình đặt hàng thực hiện qua hệ thống máy tính kết nối mạng"
    ],
    "correct": [
      2
    ],
    "explanation": "Electronic Business (Kinh doanh điện tử) có phạm vi rộng hơn TMĐT (bao gồm cả quy trình nội bộ không phát sinh giao dịch thương mại). Tương tự, việc coi thông tin thị trường là công cụ cạnh tranh tồn tại trong cả thương mại truyền thống lẫn TMĐT, không phải đặc trưng riêng của TMĐT."
  },
  {
    "id": "tm292",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "So với mô hình E-tailer (bán lẻ trực tuyến trực tiếp cho người tiêu dùng), mô hình doanh thu của Amazon Marketplace chủ yếu dựa trên nguồn nào?",
    "options": [
      "Thu phí hoa hồng theo tỷ lệ phần trăm giao dịch kết hợp phí đăng ký cố định",
      "Thu phí bản quyền phần mềm quản trị kho vận từ các hãng sản xuất thiết bị",
      "Bán dữ liệu định danh cá nhân của người mua cho các công ty nghiên cứu thị trường",
      "Thu phí quảng cáo hiển thị độc quyền mà không thu bất kỳ khoản phí bán hàng nào"
    ],
    "correct": [
      0
    ],
    "explanation": "E-tailer tự nhập hàng và bán trực tiếp cho người tiêu dùng để hưởng chênh lệch giá, còn Amazon Marketplace hoạt động như sàn giao dịch trung gian thu phí hoa hồng theo % giá trị đơn hàng (referral fee) cùng phí đăng ký tài khoản bán hàng cố định hàng tháng."
  },
  {
    "id": "tm293",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Điểm khác biệt cơ bản giữa mô hình E-distributor, sàn giao dịch B2B (Exchange) và mô hình doanh thu liên kết (Affiliate) là gì?",
    "options": [
      "E-distributor thu hoa hồng giới thiệu, Exchange tự bán lẻ, còn Affiliate cung ứng vật tư",
      "E-distributor chỉ thu phí thuê bao, Exchange bán quảng cáo, còn Affiliate bán hàng trực tiếp",
      "E-distributor phục vụ cá nhân C2C, Exchange phục vụ bán lẻ, còn Affiliate thu phí đăng tin",
      "E-distributor bán trực tiếp cho DN, Exchange thu phí giao dịch B2B, còn Affiliate nhận hoa hồng giới thiệu"
    ],
    "correct": [
      3
    ],
    "explanation": "E-distributor là nhà phân phối điện tử cung cấp sản phẩm/dịch vụ trực tiếp cho doanh nghiệp; Exchange là sàn giao dịch điện tử B2B thu phí hoa hồng trên mỗi giao dịch thành công; mô hình Affiliate nhận hoa hồng khi giới thiệu khách hàng hoặc đơn hàng cho đối tác."
  },
  {
    "id": "tm294",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong cấu trúc mô hình kinh doanh TMĐT, 'Mục tiêu giá trị' (Value Proposition) xác định điều gì, và hình thức đấu thầu trực tuyến (Electronic Tendering) vận hành theo cơ chế nào?",
    "options": [
      "Xác định cơ cấu tổ chức nội bộ; nhiều người mua cạnh tranh đẩy giá sản phẩm tăng dần",
      "Xác định cách sản phẩm đáp ứng nhu cầu khách hàng; nhiều nhà cung cấp cạnh tranh giảm giá chào thầu",
      "Xác định ngân sách quảng cáo số; một nhà cung cấp duy nhất ấn định mức giá bán cố định",
      "Xác định quy trình bảo mật máy chủ; người bán và người mua trao đổi hàng hóa không dùng tiền"
    ],
    "correct": [
      1
    ],
    "explanation": "Mục tiêu giá trị (Value Proposition) giải thích cách thức sản phẩm hoặc dịch vụ của doanh nghiệp thỏa mãn nhu cầu của khách hàng. Đấu thầu trực tuyến (electronic tendering / reverse auction) hoạt động theo cơ chế đấu giá ngược: bên mua đưa ra yêu cầu và nhiều nhà cung cấp cạnh tranh nhau chào mức giá thấp nhất."
  },
  {
    "id": "tm295",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Đặc điểm nổi bật nhất của hình thức thanh toán ngang hàng (P2P - Peer-to-Peer) trong thương mại điện tử là gì?",
    "options": [
      "Cho phép chuyển tiền trực tiếp giữa hai cá nhân mà không cần trung gian tài chính truyền thống",
      "Chỉ áp dụng cho các giao dịch thanh toán thuế và lệ phí giữa doanh nghiệp với cơ quan nhà nước",
      "Bắt buộc sử dụng séc giấy có chữ ký tươi và đối chiếu trực tiếp tại quầy giao dịch ngân hàng",
      "Giới hạn trong các hợp đồng xuất nhập khẩu giá trị lớn sử dụng thư tín dụng chứng từ (L/C)"
    ],
    "correct": [
      0
    ],
    "explanation": "Thanh toán ngang hàng (P2P) cho phép hai cá nhân chuyển và nhận tiền trực tiếp với nhau thông qua nền tảng số hoặc mạng phi tập trung mà không cần qua các bước trung gian tài chính truyền thống phức tạp."
  },
  {
    "id": "tm296",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong quy trình chuyển khoản trực tuyến áp dụng xác thực hai yếu tố (2FA), mã OTP (One-Time Password) đóng vai trò cốt lõi nào sau đây?",
    "options": [
      "Tự động giảm mức phí giao dịch liên ngân hàng khi người dùng chuyển khoản giá trị cao",
      "Thay thế hoàn toàn số tài khoản ngân hàng và thông tin định danh của người thụ hưởng",
      "Xác thực danh tính người dùng tại thời điểm giao dịch nhằm ngăn chặn truy cập trái phép",
      "Lưu trữ lịch sử mua sắm dài hạn trên trình duyệt để tự động điền thông tin cho lần sau"
    ],
    "correct": [
      2
    ],
    "explanation": "Mã OTP là mật khẩu dùng một lần có thời hạn hiệu lực rất ngắn, đóng vai trò là yếu tố xác thực thứ hai (trong cơ chế 2FA) giúp xác minh đúng chủ tài khoản đang thực hiện giao dịch, giảm thiểu rủi ro gian lận nếu mật khẩu đăng nhập bị lộ."
  },
  {
    "id": "tm297",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Xét về chức năng trong hệ sinh thái thanh toán điện tử, nhận định nào mô tả chính xác về PayPal và công nghệ mã QR (QR Code)?",
    "options": [
      "PayPal là ngân hàng trung ương toàn cầu, còn QR Code dùng để mã hóa phần cứng máy chủ",
      "PayPal là cổng thanh toán điện tử quốc tế, còn QR Code giúp tạo mã nhận diện thanh toán nhanh",
      "PayPal chỉ hỗ trợ thanh toán nội địa bằng tiền mặt, còn QR Code dùng để lưu trữ hợp đồng giấy",
      "PayPal là thiết bị quẹt thẻ vật lý tại điểm bán, còn QR Code dùng để thay thế đường truyền Internet"
    ],
    "correct": [
      1
    ],
    "explanation": "PayPal là cổng/ví thanh toán điện tử quốc tế phổ biến giúp giao dịch xuyên biên giới an toàn mà không cần chia sẻ trực tiếp thông tin thẻ; còn QR Code mã hóa thông tin tài khoản/đơn hàng thành ma trận vuông giúp quét và thanh toán tức thời."
  },
  {
    "id": "tm298",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi đánh giá tác động của thanh toán điện tử đối với nền kinh tế số, nhận định nào sau đây là SAI?",
    "options": [
      "Góp phần giảm chi phí in ấn, lưu thông và bảo quản tiền mặt trong nền kinh tế",
      "Tăng cường tính minh bạch của dòng tiền và hỗ trợ cơ quan quản lý dễ dàng truy vết",
      "Thúc đẩy tốc độ luân chuyển vốn và mở rộng khả năng giao dịch thương mại xuyên biên giới",
      "Tạo điều kiện thuận lợi hơn cho các hành vi rửa tiền và trốn thuế so với dùng tiền mặt"
    ],
    "correct": [
      3
    ],
    "explanation": "Thanh toán điện tử để lại dấu vết dữ liệu số rõ ràng trên hệ thống ngân hàng và trung gian thanh toán, giúp tăng tính minh bạch và hạn chế (chứ không phải tạo thuận lợi cho) các hành vi rửa tiền hay trốn thuế."
  },
  {
    "id": "tm299",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo nội dung học phần, hoạt động nào thường được xem là chưa hoàn hảo trong TMĐT do tính phức tạp về pháp lý, và theo khảo sát của Nielsen (2010), mặt hàng nào được mua trực tuyến nhiều nhất?",
    "options": [
      "Quảng cáo trực tuyến; mặt hàng được mua nhiều nhất là đồ nội thất gia đình",
      "Ký kết và thực hiện hợp đồng; mặt hàng được mua nhiều nhất là sách",
      "Tìm kiếm thông tin sản phẩm; mặt hàng được mua nhiều nhất là ô tô cũ",
      "So sánh giá bán sản phẩm; mặt hàng được mua nhiều nhất là bất động sản"
    ],
    "correct": [
      1
    ],
    "explanation": "Trong TMĐT, hoạt động hợp đồng (đàm phán điều khoản phức tạp, ràng buộc pháp lý, giải quyết tranh chấp) vẫn là khâu chưa hoàn hảo nhất. Theo khảo sát toàn cầu của Nielsen năm 2010, Sách là nhóm mặt hàng được người tiêu dùng mua trực tuyến nhiều nhất."
  },
  {
    "id": "tm300",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo thống kê của InternetWorldStats (tính đến 31/12/2011), khu vực nào chiếm tỷ lệ phân bố người dùng Internet cao nhất thế giới, và địa phương nào dẫn đầu bảng xếp hạng dịch vụ công trực tuyến năm 2010 tại Việt Nam?",
    "options": [
      "Châu Á dẫn đầu về tỷ lệ người dùng Internet; Thừa Thiên Huế dẫn đầu bảng xếp hạng",
      "Châu Âu dẫn đầu về tỷ lệ người dùng Internet; Thành phố Hồ Chí Minh dẫn đầu bảng xếp hạng",
      "Bắc Mỹ dẫn đầu về tỷ lệ người dùng Internet; Thành phố Hà Nội dẫn đầu bảng xếp hạng",
      "Châu Phi dẫn đầu về tỷ lệ người dùng Internet; Thành phố Đà Nẵng dẫn đầu bảng xếp hạng"
    ],
    "correct": [
      0
    ],
    "explanation": "Theo thống kê của InternetWorldStats tính đến 31/12/2011, Châu Á chiếm tỷ lệ phân bố người dùng Internet lớn nhất thế giới (hơn 44%). Tại Việt Nam, theo bảng xếp hạng dịch vụ công trực tuyến cấp tỉnh/thành năm 2010, Thừa Thiên Huế giữ vị trí dẫn đầu."
  },
  {
    "id": "tm301",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Đối với lĩnh vực giao dịch bất động sản trên Internet, nhận định nào sau đây phản ánh đúng hạn chế thực tế của kênh trực tuyến?",
    "options": [
      "Không cho phép người mua xem trước hình ảnh mặt bằng và vị trí trên bản đồ số",
      "Không thể cung cấp công cụ ước tính khoản vay ngân hàng hoặc so sánh giá khu vực",
      "Không làm giảm nhu cầu khách hàng phải đến tận nơi khảo sát thực tế trước khi mua",
      "Không hỗ trợ môi giới đăng tải thông tin mô tả diện tích và tình trạng pháp lý cơ bản"
    ],
    "correct": [
      2
    ],
    "explanation": "Dù Internet giúp sàng lọc thông tin, xem ảnh/video và so sánh giá bất động sản rất thuận tiện, nhưng do bất động sản có giá trị lớn và gắn với yếu tố vị trí, môi trường sống thực tế nên kênh trực tuyến không làm giảm nhu cầu khách hàng đến tận nơi xem trực tiếp."
  },
  {
    "id": "tm302",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong tiếp thị nội dung (Content Marketing), khái niệm 'Evergreen content' (nội dung thường xanh) được hiểu chính xác là gì?",
    "options": [
      "Nội dung tin tức thời sự nóng hổi chỉ thu hút lượt xem trong vòng vài giờ đăng tải",
      "Nội dung khuyến mãi giảm giá ngắn hạn gắn liền với từng dịp lễ hội theo mùa trong năm",
      "Nội dung quảng cáo hiển thị dạng cửa sổ bật lên yêu cầu người dùng bấm để đóng lại",
      "Nội dung có giá trị bền vững lâu dài, không bị lỗi thời và duy trì lưu lượng tìm kiếm ổn định"
    ],
    "correct": [
      3
    ],
    "explanation": "Evergreen content là loại nội dung luôn giữ được tính hữu ích và phù hợp với người đọc theo thời gian (như bài hướng dẫn cơ bản, định nghĩa, cẩm nang), không nhanh chóng lỗi thời như tin tức thời sự."
  },
  {
    "id": "tm303",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Kỹ thuật 'White hat SEO' có bản chất là gì, và tiếp thị qua công cụ tìm kiếm (SEM) bao gồm hai hợp phần cơ bản nào?",
    "options": [
      "Dùng thủ thuật ẩn từ khóa để thao túng thứ hạng; SEM gồm Email Marketing và Social Media",
      "Tối ưu hóa website hợp pháp, bền vững theo chuẩn công cụ tìm kiếm; SEM gồm SEO và PPC",
      "Mua liên kết hàng loạt để tăng thứ hạng tức thì; SEM gồm quảng cáo truyền hình và báo in",
      "Sao chép nội dung từ đối thủ để tăng số trang web; SEM gồm PR trực tuyến và bán hàng trực tiếp"
    ],
    "correct": [
      1
    ],
    "explanation": "White hat SEO là phương pháp tối ưu hóa website tuân thủ đúng nguyên tắc của công cụ tìm kiếm (tập trung vào nội dung chất lượng, trải nghiệm người dùng) để đạt thứ hạng bền vững. SEM (Search Engine Marketing) gồm 2 hợp phần chính: SEO (tối ưu tự nhiên) và PPC/SEA (quảng cáo trả phí theo lượt nhấp)."
  },
  {
    "id": "tm304",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong phân phối điện tử, sự khác biệt giữa 'Disintermediation' và 'Reintermediation' được thể hiện đúng nhất qua cặp ví dụ nào?",
    "options": [
      "Hãng bán trực tiếp qua web riêng loại bỏ đại lý; xuất hiện sàn TMĐT, OTA và web so sánh giá",
      "Doanh nghiệp mở thêm nhiều cửa hàng vật lý; cắt giảm hoàn toàn nhân sự chăm sóc khách hàng",
      "Khách hàng tự vận chuyển hàng hóa về nhà; doanh nghiệp ngừng hoạt động trên mạng Internet",
      "Nhà sản xuất tăng số lượng đại lý cấp 1 và cấp 2; người tiêu dùng chỉ mua hàng qua điện thoại"
    ],
    "correct": [
      0
    ],
    "explanation": "Disintermediation (phi trung gian hóa) là việc loại bỏ các khâu trung gian truyền thống để nhà sản xuất bán thẳng tới người mua. Reintermediation (tái trung gian hóa) là sự hình thành các trung gian điện tử mới tạo giá trị gia tăng như sàn TMĐT, đại lý du lịch trực tuyến (OTA) hay website so sánh giá."
  },
  {
    "id": "tm305",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi phân nhóm hành vi khách hàng truy cập website TMĐT, điểm khác biệt giữa nhóm 'Seekers' và nhóm 'Buyers' là gì?",
    "options": [
      "Seekers chỉ mua hàng có giá trị lớn, còn Buyers chỉ truy cập để đọc tin tức giải trí",
      "Seekers đã thanh toán xong đơn hàng, còn Buyers đang yêu cầu hoàn tiền và đổi trả sản phẩm",
      "Seekers đang tìm hiểu và so sánh thông tin, còn Buyers đã có ý định rõ ràng và sẵn sàng mua",
      "Seekers là các doanh nghiệp mua sỉ B2B, còn Buyers là các cơ quan quản lý nhà nước"
    ],
    "correct": [
      2
    ],
    "explanation": "Seekers (người tìm kiếm) truy cập web chủ yếu để thu thập, nghiên cứu và so sánh thông tin sản phẩm trước khi cân nhắc; trong khi Buyers (người mua) đã xác định rõ nhu cầu và sẵn sàng thực hiện hành vi đặt mua."
  },
  {
    "id": "tm306",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo phân loại người tiêu dùng trực tuyến của McKinsey, hai nhóm 'Simplifiers' và 'Surfers' có đặc trưng hành vi tương ứng như thế nào?",
    "options": [
      "Simplifiers thích săn mã giảm giá kéo dài, còn Surfers chỉ mua duy nhất một thương hiệu quen",
      "Simplifiers dành nhiều giờ đọc diễn đàn thảo luận, còn Surfers tránh xa mọi nội dung đa phương tiện",
      "Simplifiers chủ yếu sử dụng Internet để chơi game, còn Surfers chỉ giao dịch qua cửa hàng vật lý",
      "Simplifiers ưa sự đơn giản, tiện lợi và tiết kiệm thời gian, còn Surfers thích khám phá nội dung phong phú"
    ],
    "correct": [
      3
    ],
    "explanation": "Trong nghiên cứu của McKinsey, nhóm Simplifiers (người ưa đơn giản) đánh giá cao sự tiện lợi, quy trình mua nhanh gọn và tiết kiệm thời gian; còn nhóm Surfers (người lướt web) dành nhiều thời gian trực tuyến để khám phá thông tin, sản phẩm và nội dung mới mẻ."
  },
  {
    "id": "tm307",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong mô hình 7C thiết kế giao diện khách hàng của Rayport & Jaworski, tính năng tự động gợi ý sản phẩm theo lịch sử xem và khu vực bình luận đánh giá của người mua lần lượt thuộc yếu tố nào?",
    "options": [
      "Customization (Tùy biến) và Community (Cộng đồng)",
      "Context (Bối cảnh) và Commerce (Thương mại)",
      "Content (Nội dung) và Communication (Truyền thông)",
      "Connection (Kết nối) và Context (Bối cảnh)"
    ],
    "correct": [
      0
    ],
    "explanation": "Customization (Tùy biến/Cá nhân hóa) là khả năng website tự điều chỉnh giao diện hoặc gợi ý nội dung theo hành vi và sở thích từng người dùng; Community (Cộng đồng) cho phép người dùng tương tác với nhau qua bình luận, đánh giá, diễn đàn."
  },
  {
    "id": "tm308",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong mô hình 7C về thiết kế giao diện website TMĐT, yếu tố 'Connection' (Kết nối) phản ánh khía cạnh nào sau đây?",
    "options": [
      "Tốc độ xử lý thanh toán thẻ tín dụng tại bước xác nhận đơn hàng cuối cùng",
      "Mức độ liên kết (links) giữa website doanh nghiệp với các website và đối tác bên ngoài",
      "Bố cục màu sắc, phông chữ và tính thẩm mỹ trực quan của trang chủ website",
      "Khả năng bảo mật dữ liệu mật khẩu người dùng bằng thuật toán mã hóa đối xứng"
    ],
    "correct": [
      1
    ],
    "explanation": "Trong mô hình 7C, Connection đo lường mức độ website được kết nối với các trang web khác thông qua các siêu liên kết (links), liên kết đối tác, mạng xã hội hoặc nội dung nhúng từ bên ngoài."
  },
  {
    "id": "tm309",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi chuyển dịch từ mô hình Marketing 4P truyền thống sang mô hình 4C lấy khách hàng làm trung tâm trong E-Marketing, cặp tương ứng nào sau đây là ĐÚNG?",
    "options": [
      "Cost thay cho Product; Convenience thay cho Promotion; Communication thay cho Price",
      "Cost thay cho Place; Convenience thay cho Price; Communication thay cho Product",
      "Cost to Customer thay cho Price; Convenience thay cho Place; Communication thay cho Promotion",
      "Cost to Customer thay cho Promotion; Convenience thay cho Product; Communication thay cho Place"
    ],
    "correct": [
      2
    ],
    "explanation": "Mô hình 4C tương ứng với 4P như sau: Customer Solutions (C1) ↔ Product, Cost to Customer (C2) ↔ Price, Convenience (C3) ↔ Place, và Communication (C4 - đối thoại 2 chiều) ↔ Promotion."
  },
  {
    "id": "tm310",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong đo lường và triển khai E-Marketing, nhận định nào sau đây mô tả CHÍNH XÁC các khái niệm CTR, CPA, Opt-in và mô hình AIDA?",
    "options": [
      "CTR là chi phí mỗi đơn hàng; CPA là tỷ lệ nhấp; Opt-in là gửi email tự động; AIDA bắt đầu từ Action",
      "CTR đo tổng doanh thu; CPA là giá mỗi nghìn hiển thị; Opt-in là từ chối tin; AIDA kết thúc ở Attention",
      "CTR là tỷ lệ thoát trang; CPA là lượt lan truyền Viral; Opt-in là chặn quảng cáo; AIDA bỏ qua Desire",
      "CTR = (Nhấp / Hiển thị) × 100%; CPA là phí mỗi hành động; Opt-in là chủ động đăng ký; AIDA đi tới Action"
    ],
    "correct": [
      3
    ],
    "explanation": "CTR (Click-Through Rate) = (Clicks / Impressions) × 100%; CPA (Cost Per Action) là chi phí quảng cáo tính trên mỗi hành động chuyển đổi cụ thể; Opt-in là việc người dùng chủ động đồng ý đăng ký nhận thông tin (ngược với Opt-out là hủy đăng ký); AIDA gồm 4 bước: Attention → Interest → Desire → Action."
  },
  {
    "id": "tm311",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Áp dụng thuật toán chữ ký số RSA với hai số nguyên tố p = 3, q = 11 và số mũ công khai e = 17. Với thông điệp (giá trị băm) M = 4, cặp khóa công khai, khóa bí mật và chữ ký số S tạo ra lần lượt là bao nhiêu?",
    "options": [
      "Khóa công khai (17, 33); khóa bí mật (7, 33); chữ ký số S = 16",
      "Khóa công khai (17, 33); khóa bí mật (13, 33); chữ ký số S = 31",
      "Khóa công khai (13, 33); khóa bí mật (17, 33); chữ ký số S = 19",
      "Khóa công khai (17, 20); khóa bí mật (13, 20); chữ ký số S = 25"
    ],
    "correct": [
      1
    ],
    "explanation": "Ta có n = p × q = 3 × 11 = 33 và φ(n) = (3 - 1)(11 - 1) = 20. Tìm d sao cho 17 × d ≡ 1 (mod 20) → d = 13 (vì 17 × 13 = 221 = 11 × 20 + 1). Vậy khóa công khai là (17, 33), khóa bí mật là (13, 33). Chữ ký số S = M^d mod n = 4^13 mod 33. Do 4^5 = 1024 ≡ 1 (mod 33), nên 4^13 = (4^5)^2 × 4^3 ≡ 1 × 64 ≡ 31 (mod 33)."
  },
  {
    "id": "tm312",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Hình thức tấn công mạng 'SQL Injection' nhắm tới mục tiêu chủ yếu nào trong hệ thống website thương mại điện tử?",
    "options": [
      "Chèn mã truy vấn độc hại vào ô nhập liệu nhằm truy cập trái phép hoặc thao túng cơ sở dữ liệu",
      "Gửi hàng triệu gói tin rác cùng lúc để làm cạn kiệt băng thông đường truyền mạng của máy chủ",
      "Giả mạo giao diện trang đăng nhập ngân hàng để lừa người dùng tự nhập mật khẩu tài khoản",
      "Lây nhiễm mã độc qua thiết bị lưu trữ ngoài nhằm mã hóa toàn bộ tệp tin cá nhân đòi tiền chuộc"
    ],
    "correct": [
      0
    ],
    "explanation": "SQL Injection khai thác lỗ hổng kiểm tra dữ liệu đầu vào của ứng dụng web bằng cách chèn các câu lệnh SQL độc hại, cho phép kẻ tấn công đọc trộm, chỉnh sửa hoặc xóa dữ liệu trong cơ sở dữ liệu."
  },
  {
    "id": "tm313",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Điểm khác biệt cơ bản giữa tấn công từ chối dịch vụ phân tán (DDoS) và tấn công giả mạo (Phishing) trong an ninh TMĐT là gì?",
    "options": [
      "DDoS đánh cắp thông tin thẻ tín dụng qua email, còn Phishing làm hỏng phần cứng máy chủ mạng",
      "DDoS chỉ nhắm vào thiết bị di động cá nhân, còn Phishing chỉ xảy ra trên mạng nội bộ doanh nghiệp",
      "DDoS cài phần mềm gián điệp theo dõi bàn phím, còn Phishing mã hóa dữ liệu website đòi tiền chuộc",
      "DDoS làm quá tải gây gián đoạn website, còn Phishing giả mạo email/web để lừa lấy thông tin nhạy cảm"
    ],
    "correct": [
      3
    ],
    "explanation": "DDoS (Distributed Denial of Service) huy động lưu lượng truy cập khổng lồ từ nhiều nguồn làm quá tải tài nguyên khiến website bị gián đoạn; còn Phishing sử dụng kỹ thuật lừa đảo xã hội qua email, tin nhắn hoặc website giả mạo để đánh cắp mật khẩu, mã OTP hay thông tin thẻ."
  },
  {
    "id": "tm314",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Quy trình 4 bước chuẩn để doanh nghiệp xây dựng và vận hành kế hoạch an ninh thương mại điện tử theo đúng trình tự là gì?",
    "options": [
      "Triển khai → Đánh giá → Lập kế hoạch → Giám sát",
      "Lập kế hoạch → Giám sát → Đánh giá → Triển khai",
      "Đánh giá → Lập kế hoạch → Triển khai → Giám sát",
      "Giám sát → Triển khai → Đánh giá → Lập kế hoạch"
    ],
    "correct": [
      2
    ],
    "explanation": "Một kế hoạch an ninh TMĐT bài bản gồm 4 bước tuần tự: (1) Đánh giá rủi ro và hiện trạng an ninh → (2) Lập kế hoạch và chính sách bảo mật → (3) Triển khai các giải pháp kỹ thuật & tổ chức → (4) Giám sát, kiểm tra và cải tiến liên tục."
  },
  {
    "id": "tm315",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong các giao thức bảo mật giao dịch điện tử, giao thức SET và giao thức SSL có đặc điểm tương ứng nào sau đây?",
    "options": [
      "SET do Visa và MasterCard phát triển cho thanh toán thẻ; SSL xác thực và mã hóa dữ liệu giữa trình duyệt và máy chủ",
      "SET dùng để lọc gói tin mạng nội bộ; SSL dùng để chống thư rác quảng cáo gửi qua hệ thống email",
      "SET là chuẩn nén tệp hình ảnh trên web; SSL là hệ thống quản trị cơ sở dữ liệu quan hệ trực tuyến",
      "SET chỉ mã hóa mật khẩu quản trị viên; SSL do các ngân hàng phát hành để thay thế hoàn toàn thẻ vật lý"
    ],
    "correct": [
      0
    ],
    "explanation": "SET (Secure Electronic Transaction) do Visa và MasterCard khởi xướng nhằm bảo mật giao dịch thanh toán thẻ trực tuyến; SSL (Secure Sockets Layer, tiền thân của TLS) đảm bảo xác thực và mã hóa kênh truyền dữ liệu giữa trình duyệt người dùng và máy chủ web."
  },
  {
    "id": "tm316",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tường lửa (Firewall) có chức năng chính là gì, và việc một nhà cung cấp tự ý bán số điện thoại, địa chỉ khách hàng cho bên thứ ba đã vi phạm khía cạnh an ninh nào?",
    "options": [
      "Sao lưu tự động toàn bộ cơ sở dữ liệu giao dịch; vi phạm tính sẵn sàng của hệ thống",
      "Mã hóa chữ ký số của người mua hàng trực tuyến; vi phạm tính chống chối bỏ giao dịch",
      "Tăng tốc độ tải trang web trên thiết bị di động; vi phạm tính toàn vẹn dữ liệu truyền tải",
      "Kiểm soát và lọc lưu lượng truy cập giữa mạng nội bộ với bên ngoài; vi phạm tính riêng tư"
    ],
    "correct": [
      3
    ],
    "explanation": "Tường lửa (Firewall) là hàng rào bảo vệ kiểm soát luồng dữ liệu ra vào giữa mạng tin cậy bên trong và mạng Internet bên ngoài. Việc bán thông tin cá nhân (SĐT, địa chỉ) của khách hàng cho bên thứ ba khi chưa được đồng ý là hành vi vi phạm tính riêng tư (Privacy)."
  },
  {
    "id": "tm317",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Cơ chế công nghệ nền tảng của chữ ký số (như chuẩn RSA) là gì, và hai yêu cầu an ninh cốt lõi nhất mà chữ ký số đảm bảo cho thông điệp dữ liệu là gì?",
    "options": [
      "Mã hóa đối xứng dùng chung một khóa; đảm bảo tốc độ truyền tải và khả năng nén tệp",
      "Mã hóa bất đối xứng dùng cặp khóa công khai - bí mật; đảm bảo tính toàn vẹn và tính xác thực",
      "Giao thức truyền tệp không mã hóa; đảm bảo tính ẩn danh tuyệt đối và miễn trừ trách nhiệm",
      "Cơ chế lọc gói tin theo địa chỉ IP; đảm bảo tính sẵn sàng cao và mở rộng băng thông mạng"
    ],
    "correct": [
      1
    ],
    "explanation": "Chữ ký số dựa trên hạ tầng khóa công khai (PKI) và thuật toán mã hóa bất đối xứng (như RSA) kết hợp hàm băm, giúp đảm bảo tính toàn vẹn (nội dung không bị sửa đổi) và tính xác thực / chống chối bỏ (đúng chủ thể đã ký)."
  },
  {
    "id": "tm318",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong hạ tầng khóa công khai (PKI), vai trò của Chứng thư số (Digital Certificate) và tổ chức có thẩm quyền cấp phát loại chứng thư này là gì?",
    "options": [
      "Cung cấp tên miền quốc gia cho website doanh nghiệp và do nhà cung cấp dịch vụ Internet (ISP) cấp",
      "Lưu trữ lịch sử giao dịch ngân hàng của cá nhân và do cổng thanh toán thương mại điện tử cấp",
      "Xác thực danh tính chủ sở hữu khóa công khai của người ký và do Tổ chức chứng thực chữ ký số (CA) cấp",
      "Thay thế giấy phép đăng ký kinh doanh bản giấy và do các sàn thương mại điện tử tự cấp phát"
    ],
    "correct": [
      2
    ],
    "explanation": "Chứng thư số (Digital Certificate) là một dạng 'chứng minh thư điện tử' gắn khóa công khai với danh tính thực của tổ chức/cá nhân người ký, do Tổ chức cung cấp dịch vụ chứng thực chữ ký số (CA - Certificate Authority) cấp phát và xác nhận."
  },
  {
    "id": "tm319",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Nguy cơ lớn nhất khi sử dụng chữ ký số là gì, biện pháp lưu trữ bảo vệ khóa an toàn nhất là gì, và cần xử lý ra sao khi phát hiện bị lộ hoặc mất khóa riêng tư?",
    "options": [
      "Mất quyền kiểm soát khóa riêng tư; bảo vệ bằng USB Token/HSM; yêu cầu thu hồi chứng thư số cũ và đăng ký lại",
      "Lộ khóa công khai cho đối tác; lưu khóa trực tiếp trong tệp văn bản trên máy tính; đổi mật khẩu đăng nhập email",
      "Hết dung lượng bộ nhớ trên trình duyệt; sao chép khóa lên thư mục công cộng; tiếp tục dùng khóa cũ đến hết hạn",
      "Website đối tác thay đổi giao diện; gửi khóa riêng qua tin nhắn để sao lưu; tạm ngừng ký văn bản trong 24 giờ"
    ],
    "correct": [
      0
    ],
    "explanation": "Nguy cơ lớn nhất của chữ ký số là mất quyền kiểm soát khóa riêng tư (private key) vì kẻ gian có thể mạo danh để ký hợp đồng/giao dịch. Cách bảo vệ tốt nhất là lưu trong thiết bị phần cứng chuyên dụng (USB Token hoặc HSM). Khi mất/lộ khóa riêng, phải lập tức yêu cầu CA thu hồi chứng thư số cũ và cấp mới."
  },
  {
    "id": "tm320",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong tối ưu hóa website thương mại điện tử, mục đích của kỹ thuật 'A/B testing' là gì, và quy trình thanh toán (Checkout process) hiệu quả cần đáp ứng tiêu chí nào?",
    "options": [
      "Kiểm tra tốc độ phần cứng máy chủ; quy trình thanh toán cần nhiều bước nhập liệu lặp lại để giữ khách lâu hơn",
      "Đo lường chi phí quảng cáo báo giấy; quy trình thanh toán nên ẩn phí vận chuyển đến sau khi trừ tiền thẻ",
      "So sánh hai phiên bản giao diện để tối ưu hiệu suất chuyển đổi; quy trình thanh toán cần đơn giản, nhanh chóng và minh bạch",
      "Sao lưu dữ liệu đơn hàng định kỳ hàng tuần; quy trình thanh toán bắt buộc khách tạo tài khoản mới trước khi xem giá"
    ],
    "correct": [
      2
    ],
    "explanation": "A/B testing thử nghiệm song song hai phiên bản (A và B) của một trang web hoặc nút kêu gọi hành động trên các nhóm người dùng khác nhau để chọn phương án đạt tỷ lệ chuyển đổi cao hơn. Quy trình checkout tối ưu phải đơn giản, ít bước, nhanh chóng và minh bạch mọi khoản chi phí."
  },
  {
    "id": "tm321",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong hệ thống phân giải tên miền Internet, máy chủ Root DNS đảm nhiệm vai trò gì, và yếu tố nào KHÔNG thuộc hạ tầng mạng của thương mại điện tử?",
    "options": [
      "Lưu trữ mã nguồn giao diện website bán hàng; yếu tố không thuộc hạ tầng mạng là bộ định tuyến (Router)",
      "Cấp phát chứng thư số bảo mật thanh toán trực tuyến; yếu tố không thuộc hạ tầng mạng là giao thức TCP/IP",
      "Cung cấp dịch vụ lưu trữ email cho doanh nghiệp; yếu tố không thuộc hạ tầng mạng là đường truyền cáp quang",
      "Quản lý tên miền cấp cao nhất (TLD); yếu tố không thuộc hạ tầng mạng là các nguyên tắc thiết kế website"
    ],
    "correct": [
      3
    ],
    "explanation": "Root DNS nằm ở đỉnh phân cấp DNS, quản lý danh sách và định hướng truy vấn đến các máy chủ tên miền cấp cao nhất (TLD như .com, .vn, .org). Các nguyên tắc thiết kế website thuộc khía cạnh giao diện/trải nghiệm người dùng (UI/UX), không phải thành phần của hạ tầng mạng."
  },
  {
    "id": "tm322",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi phân biệt công nghệ lập trình web trong xây dựng hệ thống TMĐT, chức năng nào sau đây KHÔNG thuộc phạm vi xử lý trực tiếp của ngôn ngữ hướng máy khách (Client-side)?",
    "options": [
      "Kiểm tra định dạng dữ liệu người dùng vừa nhập vào biểu mẫu đăng ký ngay trên trình duyệt",
      "Kết nối và truy vấn trực tiếp vào hệ quản trị cơ sở dữ liệu sản phẩm nằm trên máy chủ",
      "Tạo hiệu ứng tương tác giao diện, chuyển ảnh sản phẩm và hiển thị thông báo động trên màn hình",
      "Điều chỉnh bố cục hiển thị của trang bán hàng cho phù hợp với kích thước màn hình thiết bị"
    ],
    "correct": [
      1
    ],
    "explanation": "Ngôn ngữ hướng máy khách (Client-side như HTML, CSS, JavaScript chạy trên trình duyệt) không kết nối và thao tác trực tiếp với cơ sở dữ liệu máy chủ vì lý do kiến trúc và bảo mật; nhiệm vụ giao tiếp trực tiếp với CSDL thuộc về ngôn ngữ hướng máy chủ (Server-side như PHP, Java, Python, C#)."
  },
  {
    "id": "tm323",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Nguyên nhân trực tiếp nhất giải thích vì sao sự phát triển mạnh mẽ của thương mại điện tử lại thúc đẩy ngành công nghệ thông tin và viễn thông tăng trưởng là gì?",
    "options": [
      "Do nhu cầu sử dụng kết nối Internet băng thông rộng, phần mềm ứng dụng và thiết bị điện tử tăng cao",
      "Do các cơ quan quản lý bắt buộc mọi doanh nghiệp bán lẻ phải tự sản xuất phần cứng máy chủ nội bộ",
      "Do thương mại điện tử làm triệt tiêu hoàn toàn nhu cầu sử dụng dịch vụ logistics và vận tải hàng hóa",
      "Do chi phí đầu tư hạ tầng cáp quang quốc tế giảm xuống bằng không khi số lượng website bán hàng tăng lên"
    ],
    "correct": [
      0
    ],
    "explanation": "Khi TMĐT mở rộng, cả doanh nghiệp lẫn người tiêu dùng đều gia tăng mạnh nhu cầu về đường truyền Internet tốc độ cao, thiết bị thông minh, điện toán đám mây, giải pháp bảo mật và phần mềm quản trị, tạo động lực trực tiếp thúc đẩy ngành CNTT và viễn thông."
  },
  {
    "id": "tm324",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tại Việt Nam, cơ quan nào chịu trách nhiệm quản lý nhà nước về chữ ký điện tử và chữ ký số, và Nghị định số 52/2013/NĐ-CP về thương mại điện tử chính thức có hiệu lực từ ngày nào?",
    "options": [
      "Bộ Công Thương; Nghị định 52/2013/NĐ-CP có hiệu lực từ ngày 01/01/2013",
      "Bộ Thông tin và Truyền thông; Nghị định 52/2013/NĐ-CP có hiệu lực từ ngày 01/07/2013",
      "Ngân hàng Nhà nước Việt Nam; Nghị định 52/2013/NĐ-CP có hiệu lực từ ngày 16/05/2013",
      "Bộ Khoa học và Công nghệ; Nghị định 52/2013/NĐ-CP có hiệu lực từ ngày 01/09/2013"
    ],
    "correct": [
      1
    ],
    "explanation": "Theo quy định pháp luật Việt Nam (Luật Giao dịch điện tử và các nghị định hướng dẫn), Bộ Thông tin và Truyền thông thực hiện quản lý nhà nước về chữ ký điện tử và dịch vụ chứng thực chữ ký số. Nghị định 52/2013/NĐ-CP ban hành ngày 16/05/2013 và chính thức có hiệu lực từ ngày 01/07/2013."
  },
  {
    "id": "tm325",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo Luật Giao dịch điện tử (Điều 13), hợp đồng soạn trên Word đã ký điện tử rồi chuyển sang PDF và đặt mật khẩu cấm chỉnh sửa (không thay đổi nội dung) có giá trị như bản gốc không, và thời điểm nhận thông điệp dữ liệu được xác định khi nào?",
    "options": [
      "Không có giá trị như bản gốc; thời điểm nhận tính khi người nhận in văn bản đó ra giấy",
      "Chỉ có giá trị tham khảo nội bộ; thời điểm nhận tính khi người gửi bắt đầu soạn thảo văn bản",
      "Có giá trị như bản gốc; thời điểm nhận là khi thông điệp dữ liệu nhập vào hệ thống thông tin được chỉ định",
      "Không có giá trị pháp lý nào; thời điểm nhận tính sau 24 giờ kể từ lúc máy chủ gửi đi thành công"
    ],
    "correct": [
      2
    ],
    "explanation": "Theo Điều 13 Luật Giao dịch điện tử 2005, thông điệp dữ liệu có giá trị như bản gốc khi nội dung được bảo đảm toàn vẹn kể từ lần đầu khởi tạo dưới dạng hoàn chỉnh và có thể truy cập, sử dụng khi cần thiết (chuyển định dạng sang PDF khóa sửa không làm đổi nội dung vẫn đảm bảo toàn vẹn). Thời điểm nhận là khi thông điệp dữ liệu nhập vào hệ thống thông tin mà người nhận đã chỉ định."
  },
  {
    "id": "tm326",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo pháp luật về giao dịch điện tử và thương mại điện tử tại Việt Nam, thông điệp dữ liệu KHÔNG mang giá trị pháp lý nào sau đây, và hành vi nào bị nghiêm cấm trong hoạt động TMĐT?",
    "options": [
      "Không có giá trị như văn bản; hành vi bị cấm là công khai chính sách bảo vệ thông tin khách hàng",
      "Không có giá trị làm chứng cứ; hành vi bị cấm là cung cấp nhiều phương thức thanh toán trực tuyến",
      "Không có giá trị như bản gốc; hành vi bị cấm là thông báo website bán hàng với cơ quan quản lý",
      "Không có giá trị như di sản văn hóa; hành vi bị cấm là giả mạo thông tin đăng ký website để kinh doanh"
    ],
    "correct": [
      3
    ],
    "explanation": "Thông điệp dữ liệu được pháp luật thừa nhận có giá trị như văn bản, có giá trị làm chứng cứ và có giá trị như bản gốc khi đáp ứng điều kiện luật định — không phải 'di sản văn hóa'. Theo Nghị định 52/2013/NĐ-CP, giả mạo thông tin đăng ký website thương mại điện tử để hoạt động kinh doanh là hành vi bị nghiêm cấm."
  },
  {
    "id": "tm327",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một sinh viên đăng bán chiếc máy tính xách tay đã qua sử dụng cho một sinh viên khác trên sàn rao vặt trực tuyến, còn sàn chỉ thu phí trung gian kết nối. Giao dịch này thuộc mô hình thương mại điện tử nào?",
    "options": [
      "Mô hình B2C giữa doanh nghiệp phân phối và người tiêu dùng cuối",
      "Mô hình C2C giữa các cá nhân tiêu dùng với nhau qua sàn trung gian",
      "Mô hình B2B giữa hai tổ chức kinh doanh mua bán thiết bị đầu vào",
      "Mô hình G2C giữa cơ quan nhà nước và công dân qua cổng dịch vụ"
    ],
    "correct": [
      1
    ],
    "explanation": "Cả người bán lẫn người mua đều là cá nhân tiêu dùng, còn sàn giao dịch chỉ đóng vai trò trung gian kết nối và thu phí, do đó đây là mô hình C2C (Consumer-to-Consumer)."
  },
  {
    "id": "tm328",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Đặc điểm nào giúp phân biệt rõ nhất sản phẩm số (sản phẩm vô hình) với sản phẩm vật lý truyền thống trong thương mại điện tử?",
    "options": [
      "Sản phẩm số bắt buộc phải lưu kho tập trung và giao qua đơn vị vận chuyển",
      "Sản phẩm số luôn có chi phí sản xuất đơn vị tăng nhanh theo quy mô tiêu thụ",
      "Sản phẩm số có thể phân phối tức thời qua mạng với chi phí biên gần bằng không",
      "Sản phẩm số chỉ được phép thanh toán bằng tiền mặt khi nhận hàng trực tiếp"
    ],
    "correct": [
      2
    ],
    "explanation": "Sản phẩm số như sách điện tử, phần mềm hay bản nhạc số có thể sao chép và truyền tải trực tiếp qua Internet với chi phí biên gần như bằng 0, không cần vận chuyển vật lý."
  },
  {
    "id": "tm329",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong quản trị thương mại điện tử, khái niệm mô hình doanh thu (Revenue Model) mô tả trực tiếp nội dung cốt lõi nào của doanh nghiệp?",
    "options": [
      "Cách thức tạo doanh thu, sinh lợi nhuận và đạt ROI cao hơn kênh đầu tư khác",
      "Quy trình thiết kế giao diện website, chọn màu sắc chủ đạo và tối ưu hình ảnh",
      "Hệ thống quy định nội bộ về tuyển dụng nhân sự, chấm công và đào tạo định kỳ",
      "Phương pháp đóng gói hàng hóa, phân loại kho bãi và điều phối xe giao nhận"
    ],
    "correct": [
      0
    ],
    "explanation": "Mô hình doanh thu giải thích cách doanh nghiệp thương mại điện tử tạo ra doanh thu, thu về lợi nhuận và đạt tỷ suất hoàn vốn (ROI) lớn hơn so với các cơ hội đầu tư thay thế khác."
  },
  {
    "id": "tm330",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một nền tảng thiết kế đồ họa trực tuyến yêu cầu người dùng trả phí cố định 150.000 đồng mỗi tháng để mở khóa toàn bộ kho mẫu và công cụ nâng cao. Đây là mô hình doanh thu nào?",
    "options": [
      "Mô hình bán lẻ trực tuyến (E-tailer) bán đứt từng đơn hàng riêng lẻ",
      "Mô hình nhà phân phối điện tử (E-distributor) cung cấp vật tư cho doanh nghiệp",
      "Mô hình sàn giao dịch (Exchange) thu hoa hồng khớp lệnh giữa nhiều tổ chức",
      "Mô hình thuê bao định kỳ (Subscription) thu phí truy cập theo chu kỳ thời gian"
    ],
    "correct": [
      3
    ],
    "explanation": "Thu phí cố định định kỳ (theo tháng hoặc năm) để đổi lấy quyền truy cập liên tục vào nội dung hoặc dịch vụ phần mềm là đặc trưng của mô hình thuê bao (Subscription)."
  },
  {
    "id": "tm331",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Nhiều người tiêu dùng vẫn ngần ngại đặt mua áo vest cao cấp qua mạng vì không thể sờ trực tiếp chất liệu vải hay thử độ vừa vặn. Tình huống này phản ánh hạn chế nào của thương mại điện tử?",
    "options": [
      "Hạn chế về khả năng tiếp cận khách hàng ở các khu vực địa lý xa trung tâm",
      "Hạn chế về trải nghiệm trực giác đối với sản phẩm vật lý trước khi quyết định mua",
      "Hạn chế về tốc độ cập nhật bảng giá và thông tin khuyến mãi trên cửa hàng số",
      "Hạn chế về khả năng hoạt động liên tục suốt 24 giờ mỗi ngày của hệ thống web"
    ],
    "correct": [
      1
    ],
    "explanation": "Người mua hàng trực tuyến không thể trực tiếp chạm, thử hoặc cảm nhận sản phẩm vật lý trước khi nhận hàng; đây là một hạn chế phổ biến của thương mại điện tử."
  },
  {
    "id": "tm332",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tổ chức quốc tế nào đã ban hành Luật mẫu về Thương mại điện tử (1996) và Luật mẫu về Chữ ký điện tử (2001) làm cơ sở hài hòa hóa pháp luật cho nhiều quốc gia?",
    "options": [
      "UNCITRAL — Ủy ban của Liên Hợp Quốc về Luật Thương mại Quốc tế",
      "WIPO — Tổ chức Sở hữu Trí tuệ Thế giới chuyên về bản quyền và sáng chế",
      "OECD — Tổ chức Hợp tác và Phát triển Kinh tế chuyên nghiên cứu chính sách",
      "WTO — Tổ chức Thương mại Thế giới quản lý các hiệp định thuế quan hàng hóa"
    ],
    "correct": [
      0
    ],
    "explanation": "UNCITRAL (Ủy ban Liên Hợp Quốc về Luật Thương mại Quốc tế) soạn thảo Luật mẫu về TMĐT (1996) và Luật mẫu về Chữ ký điện tử (2001), là nền tảng tham khảo quan trọng khi Việt Nam xây dựng Luật Giao dịch điện tử."
  },
  {
    "id": "tm333",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Hoạt động nào dưới đây KHÔNG thuộc phạm vi triển khai dịch vụ công của Chính phủ điện tử (e-Government)?",
    "options": [
      "Doanh nghiệp kê khai và nộp thuế điện tử trên cổng thông tin Tổng cục Thuế",
      "Công dân nộp hồ sơ cấp đổi hộ chiếu trực tuyến qua Cổng Dịch vụ công Quốc gia",
      "Công ty tư nhân mở phiên đấu giá thanh lý hàng tồn kho trên sàn thương mại điện tử",
      "Cơ quan quản lý tổ chức đấu thầu mua sắm công qua Hệ thống mạng đấu thầu quốc gia"
    ],
    "correct": [
      2
    ],
    "explanation": "Phiên đấu giá hàng tồn kho của một công ty tư nhân trên sàn thương mại điện tử là giao dịch thương mại thuần túy (B2B hoặc B2C), không phải hoạt động cung cấp dịch vụ công của Chính phủ điện tử."
  },
  {
    "id": "tm334",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Hai người bạn chia tiền ăn trưa và chuyển trực tiếp số tiền tương ứng cho nhau qua ứng dụng ví điện tử mà không cần đến quầy ngân hàng. Hình thức này được gọi là gì?",
    "options": [
      "Thanh toán qua thư tín dụng chứng từ (L/C) dành cho xuất nhập khẩu",
      "Thanh toán bằng séc giấy truyền thống thông qua bù trừ tại chi nhánh",
      "Thanh toán thu hộ tiền mặt khi giao hàng (COD) qua nhân viên bưu tá",
      "Thanh toán ngang hàng (P2P — Peer-to-Peer) trực tiếp giữa các cá nhân"
    ],
    "correct": [
      3
    ],
    "explanation": "Thanh toán ngang hàng (P2P) cho phép các cá nhân chuyển và nhận tiền trực tiếp với nhau thông qua ứng dụng ví điện tử hoặc mạng lưới thanh toán số một cách nhanh chóng."
  },
  {
    "id": "tm335",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi thanh toán trực tuyến, hệ thống yêu cầu khách hàng nhập mật khẩu tài khoản kết hợp mã OTP dùng một lần gửi về điện thoại cá nhân. Cơ chế này thể hiện giải pháp bảo mật nào?",
    "options": [
      "Xác thực hai yếu tố (2FA) kết hợp thứ người dùng biết và thứ người dùng sở hữu",
      "Mã hóa đối xứng một chiều nhằm nén dung lượng dữ liệu trước khi gửi qua mạng",
      "Tự động lưu trữ thông tin thẻ thanh toán trên trình duyệt để bỏ qua bước kiểm tra",
      "Chuyển đổi giao dịch thẻ quốc tế sang thanh toán tiền mặt tại điểm giao hàng"
    ],
    "correct": [
      0
    ],
    "explanation": "Xác thực hai yếu tố (2FA) yêu cầu hai lớp chứng thực độc lập: mật khẩu cố định (yếu tố biết) và mã OTP trên điện thoại (yếu tố sở hữu), giúp giảm mạnh rủi ro gian lận khi lộ mật khẩu."
  },
  {
    "id": "tm336",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Tại quầy thu ngân siêu thị, khách hàng dùng ứng dụng ngân hàng quét mã QR động hiển thị trên màn hình POS để trả đúng số tiền hóa đơn. Ưu điểm nổi bật nhất của mã QR động so với nhập tay số tài khoản là gì?",
    "options": [
      "Cho phép khách hàng thanh toán mà hoàn toàn không cần kết nối Internet di động",
      "Tự động điền chính xác thông tin thụ hưởng và số tiền, giảm sai sót nhập liệu",
      "Tự động miễn toàn bộ thuế giá trị gia tăng cho mọi đơn hàng bán lẻ tại siêu thị",
      "Thay thế hoàn toàn vai trò xác thực giao dịch của ngân hàng phát hành tài khoản"
    ],
    "correct": [
      1
    ],
    "explanation": "Mã QR động chứa sẵn thông tin người nhận, mã hóa đơn và số tiền chính xác cho từng giao dịch, giúp rút ngắn thời gian thanh toán và tránh nhầm lẫn khi nhập tay."
  },
  {
    "id": "tm337",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Vì sao nhiều người mua hàng xuyên biên giới ưu tiên thanh toán qua PayPal thay vì nhập trực tiếp số thẻ tín dụng lên từng website bán lẻ nhỏ ở nước ngoài?",
    "options": [
      "Vì PayPal không bao giờ thu bất kỳ khoản phí chuyển đổi ngoại tệ nào",
      "Vì PayPal cho phép mua hàng quốc tế mà không cần liên kết tài khoản hay thẻ",
      "Vì PayPal làm trung gian giấu thông tin thẻ với người bán và hỗ trợ bảo vệ người mua",
      "Vì PayPal trực tiếp vận chuyển hàng hóa quốc tế và làm thủ tục thông quan hộ"
    ],
    "correct": [
      2
    ],
    "explanation": "PayPal đóng vai trò trung gian thanh toán uy tín: người bán không thấy trực tiếp số thẻ tín dụng của người mua, đồng thời PayPal có cơ chế giải quyết tranh chấp và hoàn tiền bảo vệ người mua."
  },
  {
    "id": "tm338",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Xét trên góc độ vĩ mô và quản trị doanh nghiệp, việc mở rộng thanh toán điện tử mang lại nhóm lợi ích tổng hợp nào sau đây?",
    "options": [
      "Loại bỏ hoàn toàn nhu cầu xây dựng hệ thống an ninh mạng tại các ngân hàng",
      "Gia tăng lượng tiền mặt lưu thông ngoài xã hội và kéo dài chu kỳ thanh toán",
      "Buộc mọi doanh nghiệp nhỏ phải ngừng bán hàng tại các cửa hàng truyền thống",
      "Tăng tính minh bạch dòng tiền, giảm chi phí quản lý tiền mặt và thúc đẩy kinh tế số"
    ],
    "correct": [
      3
    ],
    "explanation": "Thanh toán điện tử giúp minh bạch hóa giao dịch, tiết giảm chi phí in ấn, kiểm đếm, vận chuyển tiền mặt, tăng tốc độ luân chuyển vốn và là hạ tầng thiết yếu của kinh tế số."
  },
  {
    "id": "tm339",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong quy trình chấp nhận thanh toán thẻ trực tuyến, doanh nghiệp thương mại điện tử cần thực hiện trách nhiệm bảo mật quan trọng nào dưới đây?",
    "options": [
      "Lưu giữ nguyên văn mã bảo mật CVV/CVC của khách hàng để tự động trừ tiền sau này",
      "Tuân thủ chuẩn bảo mật dữ liệu thẻ (PCI-DSS) và kết nối qua cổng thanh toán an toàn",
      "Yêu cầu khách hàng chụp ảnh hai mặt thẻ tín dụng gửi qua tin nhắn để nhân viên đối chiếu",
      "Chia sẻ danh sách số thẻ của khách hàng thân thiết cho đối tác quảng cáo bên ngoài"
    ],
    "correct": [
      1
    ],
    "explanation": "Doanh nghiệp chấp nhận thẻ phải tuân thủ tiêu chuẩn bảo mật PCI-DSS, tuyệt đối không lưu trữ trái phép mã CVV/CVC và sử dụng cổng thanh toán đạt chuẩn mã hóa để bảo vệ dữ liệu chủ thẻ."
  },
  {
    "id": "tm340",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một website thương mại điện tử thu thập số điện thoại và địa chỉ nhà của khách hàng khi đặt hàng cần tuân thủ nguyên tắc bảo vệ thông tin cá nhân nào?",
    "options": [
      "Công khai minh bạch mục đích thu thập, xin sự đồng ý và bảo mật dữ liệu khách hàng",
      "Tự động thu thập toàn bộ dữ liệu cá nhân ngầm mà không cần thông báo trước cho người mua",
      "Được phép bán danh sách thông tin liên hệ cho bên thứ ba nếu đã hoàn tất giao hàng",
      "Công khai địa chỉ và lịch sử mua hàng của từng cá nhân trên trang chủ để tăng uy tín"
    ],
    "correct": [
      0
    ],
    "explanation": "Chính sách bảo mật thông tin cá nhân chuẩn mực đòi hỏi sự minh bạch, công khai mục đích sử dụng, có sự đồng ý của chủ thể dữ liệu và cam kết không chia sẻ trái phép cho bên thứ ba."
  },
  {
    "id": "tm341",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Để đẩy nhanh thứ hạng từ khóa trên Google, một quản trị viên web cố tình nhồi nhét hàng trăm từ khóa ẩn trùng màu nền và mua hàng nghìn liên kết rác từ các trang kém chất lượng. Kỹ thuật này thuộc loại nào?",
    "options": [
      "White hat SEO — tối ưu hóa công cụ tìm kiếm bền vững theo chuẩn khuyến nghị",
      "Inbound Marketing — thu hút khách hàng tự nhiên bằng nội dung có giá trị cao",
      "Black hat SEO — thủ thuật gian lận thuật toán dễ bị công cụ tìm kiếm xử phạt",
      "Affiliate Marketing — tiếp thị liên kết trả hoa hồng theo đơn hàng thành công"
    ],
    "correct": [
      2
    ],
    "explanation": "Nhồi nhét từ khóa ẩn (keyword stuffing/hidden text) và mua backlink rác là các thủ thuật Black hat SEO vi phạm nguyên tắc của công cụ tìm kiếm và có thể khiến website bị phạt tụt hạng hoặc xóa khỏi chỉ mục."
  },
  {
    "id": "tm342",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một cửa hàng thể thao xuất bản bài viết 'Hướng dẫn chi tiết cách đo kích cỡ chân chọn giày chạy bộ chuẩn', giúp thu hút lượng tìm kiếm ổn định suốt nhiều năm mà ít lỗi thời. Đây là dạng nội dung nào?",
    "options": [
      "Trending content — nội dung bắt kịp trào lưu ngắn hạn trong vài ngày",
      "User-generated content — nội dung do khách hàng tự bình luận đánh giá",
      "Sponsored content — bài viết quảng cáo tài trợ chỉ hiển thị trong đợt khuyến mãi",
      "Evergreen content — nội dung thường xanh giữ nguyên giá trị lâu dài theo thời gian"
    ],
    "correct": [
      3
    ],
    "explanation": "Evergreen content (nội dung thường xanh) là các bài hướng dẫn, kiến thức nền tảng luôn hữu ích với người đọc trong thời gian dài, khác với Trending content chỉ nóng theo sự kiện nhất thời."
  },
  {
    "id": "tm343",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một hãng hàng không đầu tư mạnh vào website và ứng dụng di động để bán vé máy bay trực tiếp cho hành khách, cắt giảm dần vai trò của các phòng vé truyền thống. Hiện tượng này gọi là gì?",
    "options": [
      "Phi trung gian hóa (Disintermediation) — loại bỏ khâu trung gian truyền thống",
      "Tái trung gian hóa (Reintermediation) — hình thành thêm các đại lý trung gian mới",
      "Đa kênh đồng bộ (Omnichannel) — hợp nhất dữ liệu giữa cửa hàng và kho vận",
      "Phân khúc thị trường (Segmentation) — chia nhỏ nhóm hành khách theo thu nhập"
    ],
    "correct": [
      0
    ],
    "explanation": "Khi nhà sản xuất hoặc nhà cung cấp dịch vụ bán trực tiếp cho người tiêu dùng cuối qua kênh số, loại bỏ đại lý trung gian truyền thống, đó là hiện tượng phi trung gian hóa (Disintermediation)."
  },
  {
    "id": "tm344",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Nhóm người dùng thường xuyên truy cập các trang thương mại điện tử để đọc bình luận, so sánh cấu hình và theo dõi mức giá nhưng chưa vội đặt mua được xếp vào nhóm khách hàng trực tuyến nào?",
    "options": [
      "Nhóm Buyers — khách hàng có ý định rõ ràng và thực hiện đặt mua ngay lập tức",
      "Nhóm Seekers — người chủ yếu tìm kiếm, tra cứu và đối chiếu thông tin sản phẩm",
      "Nhóm Loyalists — khách hàng trung thành lặp lại giao dịch nhiều lần mỗi tháng",
      "Nhóm Advocates — khách hàng tích cực giới thiệu thương hiệu cho bạn bè xung quanh"
    ],
    "correct": [
      1
    ],
    "explanation": "Trong phân loại hành vi trực tuyến, Seekers là nhóm người dùng truy cập với mục tiêu chính là tìm kiếm và thu thập thông tin trước khi ra quyết định, phân biệt với Buyers (người sẵn sàng mua)."
  },
  {
    "id": "tm345",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo phân khúc khách hàng trực tuyến của McKinsey, nhóm người tiêu dùng coi trọng sự tiện lợi, thích giao diện mua sắm gọn nhẹ, ít thao tác và sẵn sàng chi tiêu thường xuyên để tiết kiệm thời gian là nhóm nào?",
    "options": [
      "Nhóm Surfers — người lướt web đa dạng để khám phá trải nghiệm mới mẻ",
      "Nhóm Bargainers — người dành nhiều thời gian săn mã giảm giá và hàng rẻ nhất",
      "Nhóm Simplifiers — người ưu tiên sự thuận tiện và quy trình mua sắm nhanh gọn",
      "Nhóm Connectors — người lên mạng chủ yếu để trò chuyện và kết nối cộng đồng"
    ],
    "correct": [
      2
    ],
    "explanation": "Theo nghiên cứu của McKinsey, Simplifiers (nhóm ưa đơn giản) tìm kiếm sự tiện lợi từ đầu đến cuối quy trình mua hàng và đóng góp tỷ trọng doanh thu trực tuyến rất lớn nếu website phục vụ nhanh gọn."
  },
  {
    "id": "tm346",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một sàn thương mại điện tử tự động thay đổi danh mục sản phẩm gợi ý trên trang chủ dựa theo lịch sử tìm kiếm và sở thích riêng của từng tài khoản đăng nhập. Tính năng này minh họa chữ C nào trong mô hình 7C?",
    "options": [
      "Context — bố cục thẩm mỹ và cấu trúc trình bày tổng thể của giao diện web",
      "Community — không gian diễn đàn giúp người mua trao đổi kinh nghiệm với nhau",
      "Connection — mức độ liên kết giữa website hiện tại với các trang web bên ngoài",
      "Customization — khả năng tùy biến nội dung và trải nghiệm theo từng cá nhân"
    ],
    "correct": [
      3
    ],
    "explanation": "Trong mô hình 7C (Context, Content, Community, Customization, Communication, Connection, Commerce), Customization thể hiện khả năng cá nhân hóa nội dung, sản phẩm gợi ý và giao diện cho từng người dùng."
  },
  {
    "id": "tm347",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi chuyển dịch tư duy từ mô hình 4P truyền thống sang mô hình 4C lấy khách hàng làm trung tâm trong E-Marketing, yếu tố 'Convenience' (Sự thuận tiện) tương ứng trực tiếp với yếu tố nào của 4P?",
    "options": [
      "Place — kênh phân phối và điểm tiếp cận để khách hàng dễ dàng mua sản phẩm",
      "Product — thiết kế đặc tính kỹ thuật và bao bì của hàng hóa cung ứng ra thị trường",
      "Price — chính sách định giá niêm yết và mức chiết khấu bán hàng của doanh nghiệp",
      "Promotion — hoạt động quảng cáo, khuyến mãi và truyền thông thương hiệu đại chúng"
    ],
    "correct": [
      0
    ],
    "explanation": "Bốn cặp tương ứng chuẩn giữa 4P và 4C là: Product – Customer Solution, Price – Customer Cost, Place – Convenience (Sự thuận tiện khi tiếp cận mua hàng), và Promotion – Communication."
  },
  {
    "id": "tm348",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một chiến dịch quảng cáo trực tuyến có tổng chi phí 5.000.000 đồng, đạt 25.000 lượt hiển thị, thu về 500 lượt nhấp chuột và 100 đơn đăng ký thành công. Tỷ lệ nhấp chuột (CTR) và chi phí mỗi chuyển đổi (CPA) lần lượt bằng bao nhiêu?",
    "options": [
      "CTR = 2% và CPA = 10.000 đồng mỗi đơn đăng ký",
      "CTR = 2% và CPA = 50.000 đồng mỗi đơn đăng ký",
      "CTR = 5% và CPA = 50.000 đồng mỗi đơn đăng ký",
      "CTR = 0,4% và CPA = 20.000 đồng mỗi đơn đăng ký"
    ],
    "correct": [
      1
    ],
    "explanation": "Ta tính được: CTR = (500 / 25.000) × 100% = 2%; CPA = Tổng chi phí / Số chuyển đổi = 5.000.000 / 100 = 50.000 đồng/đơn."
  },
  {
    "id": "tm349",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trước khi gửi bản tin khuyến mãi hàng tuần, một thương hiệu mỹ phẩm yêu cầu khách hàng tự đánh dấu vào ô đồng ý nhận thư và bấm xác nhận trong email chào mừng. Quy trình này áp dụng cơ chế nào?",
    "options": [
      "Opt-out mặc định — tự động gửi thư hàng loạt rồi chờ khách hàng bấm hủy nhận",
      "Cold emailing — gửi thư quảng cáo ngẫu nhiên tới danh sách địa chỉ mua từ bên ngoài",
      "Opt-in chủ động — chỉ gửi email tiếp thị khi có sự đồng ý rõ ràng từ người nhận",
      "Remarketing hiển thị — bám đuổi bằng biểu ngữ hình ảnh trên các trang báo điện tử"
    ],
    "correct": [
      2
    ],
    "explanation": "Cơ chế Opt-in (đặc biệt là Double Opt-in khi có bước xác nhận qua email) đảm bảo người nhận thực sự đồng ý nhận bản tin, giúp nâng cao tỷ lệ mở thư và tránh vi phạm quy định chống thư rác."
  },
  {
    "id": "tm350",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong hệ mật chữ ký số RSA, cho hai số nguyên tố p = 3, q = 11, số mũ công khai e = 7 và thông điệp cần ký có giá trị số M = 2. Giá trị chữ ký số S = M^d mod n bằng bao nhiêu?",
    "options": [
      "Giá trị chữ ký số S = 4",
      "Giá trị chữ ký số S = 14",
      "Giá trị chữ ký số S = 21",
      "Giá trị chữ ký số S = 8"
    ],
    "correct": [
      3
    ],
    "explanation": "Ta có n = p × q = 3 × 11 = 33 và φ(n) = (3 − 1)(11 − 1) = 20. Tìm d sao cho 7 × d ≡ 1 (mod 20) ⇒ d = 3 (vì 7 × 3 = 21 ≡ 1 mod 20). Do đó chữ ký số S = 2^3 mod 33 = 8."
  },
  {
    "id": "tm351",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Cho hệ mật khóa công khai RSA với hai số nguyên tố p = 5, q = 11 và số mũ công khai e = 3. Cặp khóa công khai (e, n) và cặp khóa bí mật (d, n) tương ứng là cặp nào sau đây?",
    "options": [
      "Khóa công khai là (3, 55) và khóa bí mật là (27, 55)",
      "Khóa công khai là (3, 55) và khóa bí mật là (13, 55)",
      "Khóa công khai là (3, 40) và khóa bí mật là (27, 40)",
      "Khóa công khai là (3, 55) và khóa bí mật là (17, 55)"
    ],
    "correct": [
      0
    ],
    "explanation": "Ta có n = 5 × 11 = 55 và φ(n) = (5 − 1)(11 − 1) = 40. Tìm d sao cho 3 × d ≡ 1 (mod 40) ⇒ d = 27 (vì 3 × 27 = 81 = 2 × 40 + 1 ≡ 1 mod 40). Vậy khóa công khai là (3, 55) và khóa bí mật là (27, 55)."
  },
  {
    "id": "tm352",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Kẻ tấn công nhập chuỗi ký tự `' OR '1'='1` vào ô tên đăng nhập trên website bán hàng không kiểm lọc dữ liệu đầu vào nhằm vượt qua bước xác thực mật khẩu và trích xuất dữ liệu khách hàng. Đây là kiểu tấn công nào?",
    "options": [
      "Tấn công giả mạo thư điện tử (Phishing) đánh lừa nhân viên quản trị",
      "Tấn công chèn mã truy vấn cơ sở dữ liệu (SQL Injection) qua biểu mẫu web",
      "Tấn công từ chối dịch vụ phân tán (DDoS) làm nghẽn băng thông máy chủ",
      "Tấn công nghe lén gói tin (Sniffing) trên mạng không dây công cộng"
    ],
    "correct": [
      1
    ],
    "explanation": "Chèn biểu thức logic như `' OR '1'='1` vào ô nhập liệu để làm sai lệch câu lệnh truy vấn cơ sở dữ liệu và bỏ qua xác thực là kỹ thuật điển hình của tấn công SQL Injection."
  },
  {
    "id": "tm353",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong ngày hội mua sắm lớn, kẻ xấu điều khiển hàng chục nghìn máy tính nhiễm mã độc đồng loạt gửi yêu cầu truy cập giả mạo làm sập máy chủ của một sàn thương mại điện tử. Đây là hình thức tấn công nào?",
    "options": [
      "Tấn công Phishing nhằm đánh cắp thông tin đăng nhập tài khoản ngân hàng",
      "Tấn công Sniffer nhằm đọc trộm nội dung gói tin truyền trên đường mạng",
      "Tấn công DDoS nhằm làm quá tải tài nguyên và gián đoạn dịch vụ máy chủ",
      "Tấn công Ransomware nhằm mã hóa tệp tin trên máy cá nhân để đòi tiền chuộc"
    ],
    "correct": [
      2
    ],
    "explanation": "Sử dụng mạng máy tính ma (botnet) phân tán gửi lưu lượng truy cập khổng lồ để làm cạn kiệt tài nguyên và khiến hệ thống ngừng phục vụ người dùng hợp pháp là tấn công DDoS (Distributed Denial of Service)."
  },
  {
    "id": "tm354",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Khi khách hàng đăng nhập tài khoản trên một trang web chỉ dùng giao thức HTTP không mã hóa qua Wi-Fi công cộng, kẻ gian dùng phần mềm thu bắt toàn bộ gói tin chứa mật khẩu đi qua mạng. Phần mềm đó thuộc loại nào?",
    "options": [
      "Tường lửa ứng dụng web (WAF) lọc lưu lượng truy cập bất thường",
      "Chứng thư số điện tử (Digital Certificate) xác minh danh tính máy chủ",
      "Phần mềm diệt virus (Antivirus) quét mã độc trên ổ đĩa cứng cục bộ",
      "Công cụ nghe lén gói tin (Sniffer) giám sát và đánh cắp dữ liệu truyền tải"
    ],
    "correct": [
      3
    ],
    "explanation": "Sniffer (bộ nghe lén mạng) cho phép kẻ tấn công bắt giữ và đọc nội dung các gói tin truyền dạng văn bản rõ (plaintext) trên mạng không được mã hóa như HTTP qua Wi-Fi công cộng."
  },
  {
    "id": "tm355",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trình tự đúng của 4 giai đoạn cơ bản trong quy trình xây dựng và vận hành kế hoạch an ninh thương mại điện tử của doanh nghiệp là gì?",
    "options": [
      "Đánh giá rủi ro → Lập kế hoạch an ninh → Triển khai thực hiện → Giám sát",
      "Triển khai thực hiện → Đánh giá rủi ro → Giám sát → Lập kế hoạch an ninh",
      "Lập kế hoạch an ninh → Giám sát → Đánh giá rủi ro → Triển khai thực hiện",
      "Giám sát → Triển khai thực hiện → Lập kế hoạch an ninh → Đánh giá rủi ro"
    ],
    "correct": [
      0
    ],
    "explanation": "Một kế hoạch an ninh thương mại điện tử chuẩn được thực hiện theo chu trình khép kín gồm 4 giai đoạn: Đánh giá rủi ro (Assessment) → Lập kế hoạch (Planning) → Triển khai (Implementation) → Giám sát và cải tiến (Monitoring)."
  },
  {
    "id": "tm356",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "So với giao thức SSL/TLS thông thường, giao thức thanh toán điện tử an toàn SET (Secure Electronic Transaction) có điểm nổi bật nào?",
    "options": [
      "SET không sử dụng bất kỳ thuật toán mã hóa nào nên tốc độ xử lý nhanh hơn SSL",
      "SET dùng chữ ký số kép giúp ẩn thông tin thẻ của người mua khỏi người bán",
      "SET chỉ bảo mật đường truyền từ trình duyệt tới máy chủ mà không xác thực các bên",
      "SET cho phép bỏ qua hoàn toàn vai trò xác thực của ngân hàng và tổ chức cấp chứng thư"
    ],
    "correct": [
      1
    ],
    "explanation": "SET sử dụng cơ chế chữ ký số kép (Dual Signature) và chứng thư số cho tất cả các bên tham gia, đảm bảo người bán chỉ thấy thông tin đơn hàng còn ngân hàng chỉ thấy thông tin thanh toán."
  },
  {
    "id": "tm357",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo nguyên lý mã hóa khóa công khai (mã hóa bất đối xứng), khi người gửi A muốn truyền một tài liệu mật sao cho CHỈ người nhận B giải mã đọc được, cặp khóa nào sẽ được sử dụng?",
    "options": [
      "A mã hóa bằng khóa bí mật của A và B giải mã bằng khóa công khai của A",
      "A mã hóa bằng khóa bí mật của B và B giải mã bằng khóa công khai của B",
      "A mã hóa bằng khóa công khai của B và B giải mã bằng khóa bí mật của B",
      "A mã hóa bằng khóa công khai của A và B giải mã bằng khóa bí mật của B"
    ],
    "correct": [
      2
    ],
    "explanation": "Để đảm bảo tính bí mật (confidentiality) trong mã hóa khóa công khai, người gửi mã hóa thông điệp bằng khóa công khai của người nhận (B); khi đó chỉ duy nhất người nhận B có khóa bí mật tương ứng mới giải mã được."
  },
  {
    "id": "tm358",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một nhân viên kế toán làm thất lạc thiết bị USB Token chứa khóa bí mật dùng để ký hóa đơn điện tử của công ty. Hành động ưu tiên cần thực hiện ngay lập tức là gì?",
    "options": [
      "Chờ đến khi hết hạn chứng thư số hiện tại rồi mới đăng ký mua thiết bị mới",
      "Gửi email thông báo công khai khóa bí mật cũ lên website để khách hàng tự cảnh giác",
      "Cài đặt lại hệ điều hành máy tính văn phòng nhưng vẫn tiếp tục dùng chứng thư cũ",
      "Liên hệ tổ chức chứng thực chữ ký số (CA) yêu cầu tạm dừng hoặc thu hồi chứng thư số"
    ],
    "correct": [
      3
    ],
    "explanation": "Khi thiết bị lưu khóa bí mật (USB Token/HSM) bị mất hoặc có nguy cơ lộ lọt, thuê bao phải lập tức yêu cầu tổ chức cung cấp dịch vụ chứng thực chữ ký số (CA) tạm dừng hoặc thu hồi chứng thư số để vô hiệu hóa mọi chữ ký giả mạo."
  },
  {
    "id": "tm359",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Bộ phận vận hành website chia ngẫu nhiên người truy cập thành hai nhóm 50%–50%: nhóm một thấy nút 'Mua ngay' màu xanh lá, nhóm hai thấy nút màu cam để so sánh tỷ lệ chuyển đổi. Kỹ thuật này là gì?",
    "options": [
      "Thử nghiệm phân tách (A/B Testing) nhằm chọn phương án tối ưu bằng dữ liệu thực",
      "Kiểm thử xâm nhập (Penetration Testing) nhằm phát hiện lỗ hổng bảo mật máy chủ",
      "Tối ưu hóa công cụ tìm kiếm (SEO) nhằm tăng số lượng liên kết trỏ về trang chủ",
      "Phân tích giỏ hàng (Market Basket Analysis) nhằm tìm các cặp hàng hay mua kèm"
    ],
    "correct": [
      0
    ],
    "explanation": "A/B Testing là phương pháp chia lưu lượng truy cập thành hai nhóm ngẫu nhiên để thử nghiệm hai phiên bản giao diện hoặc nội dung khác nhau, từ đó đo lường hiệu quả thực tế dựa trên tỷ lệ chuyển đổi."
  },
  {
    "id": "tm360",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Biện pháp nào dưới đây mang lại hiệu quả trực tiếp nhất trong việc tối ưu quy trình thanh toán (Checkout process) để giảm tỷ lệ khách hàng bỏ giỏ hàng?",
    "options": [
      "Bắt buộc khách hàng tạo tài khoản với 10 trường thông tin trước khi xem phí giao hàng",
      "Rút gọn số bước thanh toán, hỗ trợ mua không cần đăng ký và minh bạch chi phí từ sớm",
      "Ẩn toàn bộ chi phí vận chuyển và phụ phí cho đến sau khi khách hàng bấm xác nhận thẻ",
      "Chỉ duy trì duy nhất một phương thức chuyển khoản thủ công để giảm chi phí tích hợp"
    ],
    "correct": [
      1
    ],
    "explanation": "Khách hàng thường bỏ giỏ hàng do quy trình quá rườm rà, bị ép đăng ký tài khoản hoặc phát sinh phí ẩn; do đó tối ưu checkout tập trung vào giảm số bước, hỗ trợ Guest checkout, minh bạch phí và đa dạng thanh toán."
  },
  {
    "id": "tm361",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Một sàn thương mại điện tử phục vụ khách hàng tại nhiều châu lục đã triển khai hệ thống máy chủ biên phân tán địa lý để lưu đệm hình ảnh và tệp giao diện gần người dùng nhất. Giải pháp hạ tầng này là gì?",
    "options": [
      "Hệ thống tên miền gốc (Root DNS) dùng để phân giải địa chỉ IP của tên miền cấp cao",
      "Hệ thống hoạch định nguồn lực (ERP) quản lý kế toán và nhân sự nội bộ doanh nghiệp",
      "Mạng phân phối nội dung (CDN) giúp giảm độ trễ và tăng tốc độ tải trang web toàn cầu",
      "Giao thức truyền tệp (FTP) chuyên dùng để quản trị viên tải mã nguồn lên máy chủ gốc"
    ],
    "correct": [
      2
    ],
    "explanation": "CDN (Content Delivery Network) phân phối các bản sao nội dung tĩnh (ảnh, CSS, JS, video) trên các máy chủ đặt gần vị trí địa lý của người dùng, giúp giảm độ trễ và giảm tải cho máy chủ gốc."
  },
  {
    "id": "tm362",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Trong kiến trúc phát triển website thương mại điện tử, nhóm ngôn ngữ nào sau đây thuộc loại ngôn ngữ phía máy chủ (Server-side), xử lý logic đơn hàng và truy vấn cơ sở dữ liệu?",
    "options": [
      "HTML, CSS và JavaScript chạy trực tiếp trên trình duyệt của người mua hàng",
      "CSS, SVG và XML chỉ đảm nhiệm việc định dạng bố cục hiển thị trên màn hình",
      "HTML5, Bootstrap và jQuery chuyên dùng để tạo hiệu ứng nút bấm ở phía khách",
      "PHP, Java và Python thực thi trên máy chủ web trước khi trả kết quả về trình duyệt"
    ],
    "correct": [
      3
    ],
    "explanation": "PHP, Java và Python là các ngôn ngữ lập trình phía máy chủ (Server-side) xử lý nghiệp vụ, giỏ hàng, thanh toán và truy vấn cơ sở dữ liệu; trong khi HTML, CSS và JavaScript thuần là công nghệ phía máy khách (Client-side)."
  },
  {
    "id": "tm363",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo quy định của khung pháp luật Việt Nam về giao dịch điện tử, cơ quan nào giữ vai trò quản lý nhà nước chuyên ngành về chữ ký số và dịch vụ chứng thực chữ ký số?",
    "options": [
      "Bộ Thông tin và Truyền thông",
      "Bộ Công Thương",
      "Ngân hàng Nhà nước Việt Nam",
      "Bộ Kế hoạch và Đầu tư"
    ],
    "correct": [
      0
    ],
    "explanation": "Theo Luật Giao dịch điện tử và Nghị định 130/2018/NĐ-CP, Bộ Thông tin và Truyền thông chịu trách nhiệm quản lý nhà nước về chữ ký số và dịch vụ chứng thực chữ ký số; còn Bộ Công Thương quản lý về thương mại điện tử."
  },
  {
    "id": "tm364",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Nghị định số 52/2013/NĐ-CP của Chính phủ về Thương mại điện tử được ban hành và bắt đầu có hiệu lực thi hành vào các mốc thời gian nào sau đây?",
    "options": [
      "Ban hành ngày 01/05/2013 và có hiệu lực thi hành từ ngày 15/06/2013",
      "Ban hành ngày 16/05/2013 và có hiệu lực thi hành từ ngày 01/07/2013",
      "Ban hành ngày 20/06/2013 và có hiệu lực thi hành từ ngày 01/08/2013",
      "Ban hành ngày 16/05/2014 và có hiệu lực thi hành từ ngày 01/07/2014"
    ],
    "correct": [
      1
    ],
    "explanation": "Nghị định 52/2013/NĐ-CP về Thương mại điện tử được Chính phủ ban hành ngày 16/05/2013 và chính thức có hiệu lực thi hành từ ngày 01/07/2013."
  },
  {
    "id": "tm365",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo Điều 13 Luật Giao dịch điện tử năm 2005, một thông điệp dữ liệu sau khi chuyển đổi định dạng vẫn có giá trị pháp lý như bản gốc khi đáp ứng đủ điều kiện nào?",
    "options": [
      "Chỉ cần được lưu trữ trên máy chủ đặt tại nước ngoài và không cần kiểm tra nội dung",
      "Bắt buộc phải in ra bản giấy, đóng dấu đỏ và lưu tại văn phòng công chứng địa phương",
      "Chỉ cần được gửi qua thư điện tử có tiêu đề rõ ràng mà không cần bảo toàn nội dung",
      "Nội dung được bảo đảm toàn vẹn từ lúc khởi tạo lần đầu và có thể truy cập hoàn chỉnh"
    ],
    "correct": [
      3
    ],
    "explanation": "Theo Điều 13 Luật Giao dịch điện tử 2005, thông điệp dữ liệu có giá trị như bản gốc khi đáp ứng hai điều kiện: (1) nội dung được bảo đảm toàn vẹn kể từ khi được khởi tạo lần đầu dưới dạng hoàn chỉnh; và (2) nội dung có thể truy cập và sử dụng được dưới dạng hoàn chỉnh khi cần thiết."
  },
  {
    "id": "tm366",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "LMS-NEU"
    ],
    "question": "Theo quy định của Luật Giao dịch điện tử, hành vi nào dưới đây KHÔNG thuộc danh mục các hành vi bị nghiêm cấm trong giao dịch điện tử?",
    "options": [
      "Cản trở trái phép việc tổ chức, cá nhân lựa chọn sử dụng giao dịch điện tử",
      "Thay đổi, xóa, hủy, giả mạo hoặc sao chép trái phép thông điệp dữ liệu",
      "Sao lưu thông điệp dữ liệu hợp pháp sang hệ thống dự phòng để bảo toàn an toàn",
      "Gian lận, mạo nhận hoặc chiếm đoạt trái phép chữ ký điện tử của người khác"
    ],
    "correct": [
      2
    ],
    "explanation": "Sao lưu hợp pháp thông điệp dữ liệu lên hệ thống dự phòng là biện pháp kỹ thuật nhằm đảm bảo an toàn và toàn vẹn dữ liệu, không bị cấm; ba phương án còn lại đều là các hành vi bị nghiêm cấm theo Luật Giao dịch điện tử."
  },
  {
    "id": "tm367",
    "question": "Mô hình doanh thu của \"Cổng thông tin\" (Portal) như Yahoo hay Google thường bao gồm những nguồn nào?",
    "options": [
      "Phí hoa hồng từ việc đấu giá sản phẩm.",
      "Quảng cáo, phí đăng ký và phí giao dịch.",
      "Doanh thu từ việc sản xuất nội dung số.",
      "Chỉ từ bán hàng hóa hữu hình."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cổng thông tin (Portal) như Yahoo, Google tạo doanh thu chủ yếu từ quảng cáo, phí đăng ký dịch vụ và phí giao dịch."
  },
  {
    "id": "tm368",
    "question": "Mô hình doanh thu liên kết (Affiliate Revenue Model) hoạt động dựa trên nguyên tắc nào?",
    "options": [
      "Doanh nghiệp nhận phí từ việc giới thiệu khách hàng hoặc dẫn link đến các nhà cung cấp khác.",
      "Thu phí từ các doanh nghiệp muốn đặt banner quảng cáo.",
      "Thu phí người dùng để họ được truy cập vào nội dung số.",
      "Bán các giải pháp bảo mật cho doanh nghiệp đối tác."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Mô hình doanh thu liên kết (Affiliate) cho phép website nhận hoa hồng/phí giới thiệu khi dẫn khách hàng sang nhà cung cấp khác mua hàng."
  },
  {
    "id": "tm369",
    "question": "Theo định nghĩa của Airfame Turbon trong tài liệu, mô hình kinh doanh được hiểu là gì?",
    "options": [
      "Việc nghiên cứu các sản phẩm, dịch vụ để lập kế hoạch thực hiện các hoạt động xúc tiến.",
      "Khả năng sản xuất một loại sản phẩm có chất lượng cao hơn và bán với giá thấp hơn đối thủ.",
      "Cách bố trí, sắp xếp các sản phẩm, dịch vụ và các dòng thông tin của doanh nghiệp.",
      "Phương pháp tiến hành kinh doanh qua đó doanh nghiệp có được doanh thu, điều kiện cơ bản để tồn tại và phát triển trên thị trường."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo Efraim Turban (trong file ghi Airfame Turbon), mô hình kinh doanh là phương pháp tiến hành kinh doanh giúp doanh nghiệp tạo doanh thu để tồn tại và phát triển."
  },
  {
    "id": "tm370",
    "question": "Nghị định số 52/2013/NĐ-CP của Chính phủ về thương mại điện tử chính thức có hiệu lực thi hành từ ngày nào?",
    "options": [
      "Ngày 16 tháng 05 năm 2013",
      "Ngày 01 tháng 07 năm 2013",
      "Ngày 01 tháng 01 năm 2013",
      "Ngày 20 tháng 01 năm 2015"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nghị định 52/2013/NĐ-CP ban hành ngày 16/05/2013 và chính thức có hiệu lực thi hành từ ngày 01/07/2013."
  },
  {
    "id": "tm371",
    "question": "Theo tài liệu, mô hình doanh thu được định nghĩa là gì?",
    "options": [
      "Là cách thức sắp xếp các dòng thông tin và sản phẩm của doanh nghiệp.",
      "Là cấu trúc tổ chức nhằm đảm bảo thực thi chiến lược kinh doanh.",
      "Là phương pháp để doanh nghiệp có được doanh thu, tạo ra lợi nhuận và có mức lợi nhuận trên vốn đầu tư lớn hơn các hình thức đầu tư khác.",
      "Là kế hoạch để tiếp thị sản phẩm đến với người tiêu dùng toàn cầu."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Mô hình doanh thu (Revenue Model) mô tả cách doanh nghiệp tạo ra doanh thu, lợi nhuận và đạt tỷ suất sinh lời trên vốn đầu tư cao hơn các kênh khác."
  },
  {
    "id": "tm372",
    "question": "\"Nhà bán lẻ điện tử\" (E-tailer) như Amazon hay Walmart tạo ra doanh thu chính từ đâu?",
    "options": [
      "Thu phí từ người xem quảng cáo.",
      "Nhận hoa hồng liên kết từ các website khác.",
      "Thu phí đăng ký thành viên hàng tháng.",
      "Bán hàng hóa trực tiếp cho người tiêu dùng."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nhà bán lẻ điện tử (E-tailer) như Amazon, Walmart tạo nguồn doanh thu cốt lõi từ việc bán hàng hóa trực tiếp cho người tiêu dùng cuối."
  },
  {
    "id": "tm373",
    "question": "Mục tiêu giá trị trong thương mại điện tử bao gồm những yếu tố nào sau đây?",
    "options": [
      "Đào tạo đội ngũ nhân sự quản trị có năng lực kỹ thuật cao để vận hành hệ thống.",
      "Cá nhân hóa và cá biệt hóa sản phẩm, giảm chi phí tìm kiếm sản phẩm, so sánh giá cả và sự thuận tiện trong giao dịch.",
      "Tối đa hóa doanh thu quảng cáo và tối ưu hóa phí đăng ký thành viên định kỳ.",
      "Nghiên cứu hành vi đối thủ cạnh tranh và thiết lập các rào cản gia nhập thị trường."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Mục tiêu giá trị (Value Proposition) trong TMĐT thể hiện ở khả năng cá nhân hóa/cá biệt hóa, giảm chi phí tìm kiếm, dễ so sánh giá và tăng sự thuận tiện."
  },
  {
    "id": "tm374",
    "question": "Trong mô hình B2C, \"Trung gian giao dịch\" (như Expedia) có nguồn doanh thu chính là gì?",
    "options": [
      "Phí liên kết (Affiliate fee).",
      "Phí đăng ký (Subscription fee).",
      "Doanh thu quảng cáo (Advertising revenue).",
      "Phí giao dịch (Transaction fee)."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trung gian giao dịch B2C (Transaction Broker) như Expedia, E*Trade thu doanh thu chính từ phí giao dịch (Transaction fee) trên mỗi lần đặt chỗ/giao dịch."
  },
  {
    "id": "tm375",
    "question": "Theo Nghị định 185/2013/NĐ-CP, hành vi giả mạo hoặc sao chép giao diện website thương mại điện tử của tổ chức, cá nhân khác để kiếm lợi sẽ bị xử phạt hành chính ở mức tiền phạt nào đối với cá nhân?",
    "options": [
      "Từ 10 triệu đồng đến 60 triệu đồng",
      "Từ 60 triệu đồng đến 80 triệu đồng",
      "Từ 5 triệu đồng đến 30 triệu đồng",
      "Từ 80 triệu đồng đến 100 triệu đồng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo bộ đề chuẩn về NĐ 185/2013/NĐ-CP, mức phạt cho hành vi giả mạo/sao chép giao diện website TMĐT của tổ chức, cá nhân khác để kiếm lợi là 60–80 triệu đồng.",
    "examNote": "Theo NĐ 185/2013/NĐ-CP (Điều 84), mức phạt tổ chức gấp đôi cá nhân (tổ chức 60–80 triệu đồng, cá nhân 30–40 triệu đồng); bộ đề gốc ghi phương án đúng là 60–80 triệu đồng."
  },
  {
    "id": "tm376",
    "question": "Mặc dù số lượng giao dịch không lớn, tổng giá trị giao dịch từ mô hình thương mại điện tử B2B chiếm tỷ trọng khoảng bao nhiêu trong tổng giá trị giao dịch thương mại điện tử?",
    "options": [
      "Khoảng 85%",
      "Khoảng 19%",
      "Khoảng 50%",
      "Khoảng 5% đến 10%"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Dù số lượng đơn hàng ít hơn B2C, giá trị mỗi đơn hàng B2B rất lớn nên B2B chiếm khoảng 85% tổng giá trị giao dịch TMĐT."
  },
  {
    "id": "tm377",
    "question": "Đâu là các mô hình doanh thu chủ yếu trong thương mại điện tử?",
    "options": [
      "Quảng cáo, Đăng ký, Thu phí giao dịch, Bán hàng, Liên kết.",
      "Chỉ bao gồm Bán hàng trực tiếp và Quảng cáo.",
      "Đấu giá, Giao vặt, Môi giới, Sản xuất, Vận chuyển.",
      "Tài trợ, Quyên góp, Thuế, Phí dịch vụ công, Lệ phí."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "5 mô hình doanh thu chủ yếu trong TMĐT gồm: Quảng cáo (Advertising), Đăng ký (Subscription), Phí giao dịch (Transaction fee), Bán hàng (Sales) và Liên kết (Affiliate)."
  },
  {
    "id": "tm378",
    "question": "Hai hình thức phổ biến nhất của thương mại điện tử giữa người tiêu dùng với người tiêu dùng (C2C) trên thế giới là gì?",
    "options": [
      "Cổng thông tin và cung cấp nội dung trực tuyến.",
      "Bán lẻ trực tuyến và cung cấp dịch vụ số.",
      "Chia sẻ tệp tin ngang hàng và gọi điện thoại thời gian thực.",
      "Đấu giá trực tuyến và rao vặt."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Hai hình thức phổ biến nhất của mô hình C2C trên thế giới là đấu giá trực tuyến (như eBay) và rao vặt trực tuyến (như Craigslist, Chợ Tốt)."
  },
  {
    "id": "tm379",
    "question": "Các cổng thông tin tổng hợp (Portal) như Yahoo hay Google thường lấy doanh thu từ những nguồn chủ yếu nào?",
    "options": [
      "Doanh thu trực tiếp từ việc bán hàng hóa tiêu dùng số lượng lớn.",
      "Phí dịch vụ bảo trì phần mềm và hỗ trợ kỹ thuật trực tuyến.",
      "Phí hoa hồng liên kết và phí tham khảo từ việc chia sẻ các tác phẩm nghệ thuật số.",
      "Quảng cáo, phí đăng ký và phí giao dịch."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Các cổng thông tin tổng hợp (Portal) như Yahoo, Google thu doanh thu từ quảng cáo, phí đăng ký và phí giao dịch."
  },
  {
    "id": "tm380",
    "question": "Điểm khác biệt về mô hình doanh thu của \"Nhà phân phối điện tử\" (E-distributor) trong B2B là gì?",
    "options": [
      "Họ chỉ thu phí từ các đơn vị quảng cáo.",
      "Họ sống dựa vào phí hoa hồng môi giới.",
      "Họ tạo doanh thu từ việc bán trực tiếp hàng hóa và dịch vụ cho doanh nghiệp.",
      "Họ cung cấp nội dung số miễn phí để thu hút người dùng."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nhà phân phối điện tử (E-distributor) trong B2B cung cấp trực tiếp hàng hóa, linh kiện và dịch vụ cho các doanh nghiệp khác và thu doanh thu bán hàng trực tiếp."
  },
  {
    "id": "tm381",
    "question": "Theo số liệu năm 2014 được đề cập trong tài liệu, ba quốc gia có số lượng người sử dụng Internet cao nhất trên thế giới là những nước nào?",
    "options": [
      "Trung Quốc, Hàn Quốc và Indonesia.",
      "Hoa Kỳ, Đức và Nhật Bản.",
      "Trung Quốc, Hoa Kỳ và Ấn Độ.",
      "Hoa Kỳ, Anh và Pháp."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo số liệu năm 2014 trong tài liệu, top 3 quốc gia có lượng người dùng Internet lớn nhất thế giới là Trung Quốc, Hoa Kỳ và Ấn Độ."
  },
  {
    "id": "tm382",
    "question": "Bộ đôi luật nào được coi là bản lề của hệ thống pháp luật về thương mại điện tử Việt Nam?",
    "options": [
      "Luật thương mại năm 2005 và Luật dân sự năm 2015.",
      "Luật công nghệ thông tin năm 2006 và Luật quảng cáo năm 2012.",
      "Luật bảo vệ người tiêu dùng năm 2010 và Luật cạnh tranh năm 2004.",
      "Luật giao dịch điện tử năm 2005 và Luật công nghệ thông tin năm 2006."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Hai đạo luật bản lề đặt nền móng cho hệ thống pháp luật TMĐT Việt Nam là Luật Giao dịch điện tử năm 2005 (51/2005/QH11) và Luật Công nghệ thông tin năm 2006 (67/2006/QH11)."
  },
  {
    "id": "tm383",
    "question": "\"Nhà tạo lập thị trường\" (Market maker) như Priceline thường thu lợi nhuận từ nguồn nào?",
    "options": [
      "Doanh thu quảng cáo.",
      "Bán dữ liệu khách hàng cho bên thứ ba.",
      "Phí đăng ký thành viên.",
      "Phí dịch vụ (Service fees)."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nhà tạo lập thị trường (Market maker) như Priceline kết nối cung cầu trên thị trường số và thu lợi nhuận từ phí dịch vụ (Service fees)."
  },
  {
    "id": "tm384",
    "question": "Đặc điểm rõ nét nhất của mô hình thương mại điện tử doanh nghiệp với người tiêu dùng (B2C) là gì?",
    "options": [
      "Khả năng thiết lập mối quan hệ trực tiếp với khách hàng mà không có sự tham gia của khâu trung gian.",
      "Đòi hỏi trình độ kỹ thuật và công nghệ cực kỳ phức tạp từ phía người tiêu dùng.",
      "Sự tham gia bắt buộc của các cơ quan chính phủ làm trung gian kiểm soát.",
      "Chỉ bán các sản phẩm và tác phẩm nghệ thuật đã được số hóa hoàn toàn."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Đặc điểm nổi bật nhất của B2C là doanh nghiệp thiết lập quan hệ trực tiếp với người tiêu dùng cuối mà không cần qua khâu trung gian truyền thống."
  },
  {
    "id": "tm385",
    "question": "Khi Amazon vận hành dưới hình thức \"Chợ điện tử\" (Marketplace), họ thu được những nguồn doanh thu nào từ các cửa hàng tham gia?",
    "options": [
      "Tiền bán hàng hóa trực tiếp.",
      "Phí thiết kế website cho các cửa hàng.",
      "Phí vận chuyển hàng hóa toàn cầu.",
      "Hoa hồng (tính trên % giá trị giao dịch) và phí đăng ký cố định."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khi vận hành dạng Chợ điện tử (Marketplace), Amazon thu phí hoa hồng theo % giá trị giao dịch và phí đăng ký cố định từ các gian hàng tham gia."
  },
  {
    "id": "tm386",
    "question": "Mô hình doanh thu của \"Sở giao dịch\" (Exchange) trong thương mại điện tử B2B là gì?",
    "options": [
      "Bán phần mềm quản lý chuỗi cung ứng.",
      "Phí hoa hồng thông qua các giao dịch thành công giữa bên mua và bên bán.",
      "Phí đăng ký sử dụng mạng lưới nội bộ.",
      "Doanh thu từ việc cung cấp dịch vụ vận tải."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Sở giao dịch (Exchange) trong B2B kết nối nhiều người mua – nhiều người bán trong ngành và thu phí hoa hồng trên mỗi giao dịch thành công."
  },
  {
    "id": "tm387",
    "question": "Tổ chức đã đưa ra các hướng dẫn cụ thể về ứng dụng Internet vào Kinh doanh quốc tế là",
    "options": [
      "APEC",
      "OECD",
      "UNCITRAL",
      "WTO"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "OECD (Tổ chức Hợp tác và Phát triển Kinh tế) là tổ chức đưa ra các hướng dẫn cụ thể về ứng dụng Internet vào kinh doanh quốc tế.",
    "examNote": "Một số tài liệu cũ ghi UNCITRAL (Luật mẫu TMĐT 1996), nhưng bộ đề chuẩn 'Tổng hợp trắc nghiệm TMĐT' chọn OECD (Tổ chức đưa ra các hướng dẫn cụ thể về ứng dụng Internet vào kinh doanh quốc tế)."
  },
  {
    "id": "tm388",
    "question": "Trong bảng xếp hạng mức độ cung cấp dịch vụ công trực tuyến trên Website/Portal của các địa phương năm 2010 thì địa phương được xếp hạng cao nhất là",
    "options": [
      "Yên Bái",
      "Long An",
      "Hậu Giang",
      "Thừa Thiên Huế"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo bảng xếp hạng mức độ cung cấp dịch vụ công trực tuyến trên Website/Portal các địa phương năm 2010, Thừa Thiên Huế xếp hạng cao nhất."
  },
  {
    "id": "tm389",
    "question": "Website XYZ có dịch vụ giúp các cá nhân bán hàng cho các cá nhân khác và thu một khoản phí trên các giao dịch được thực hiện. Website XYZ là mô hình TMĐT nào?",
    "options": [
      "C2C",
      "B2C",
      "P2P",
      "B2B"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Website làm trung gian cho các cá nhân bán hàng cho cá nhân khác và thu phí giao dịch là mô hình C2C (Consumer-to-Consumer)."
  },
  {
    "id": "tm390",
    "question": "Chỉ ra yếu tố KHÔNG phải lợi thế của Internet khi hỗ trợ các giao dịch về bất động sản.",
    "options": [
      "Dịch vụ qua mạng giảm nhu cầu đến tận nơi để xem",
      "Thông tin chi tiết về sản phẩm rút ngắn thời gian ra quyết định mua",
      "Sắp xếp các sản phẩm theo thuộc tính để đánh giá nhanh hơn",
      "Xem sản phẩm qua mạng, tiết kiệm thời gian"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Bất động sản có giá trị lớn và gắn với vị trí thực tế nên dịch vụ qua mạng KHÔNG làm giảm nhu cầu khách hàng phải đến tận nơi xem trực tiếp."
  },
  {
    "id": "tm391",
    "question": "Đặc trưng nào KHÔNG phải của riêng thương mại điện tử.",
    "options": [
      "Thông tin thị trường trở thành công cụ cạnh tranh đắc lực",
      "Sự tham gia của các cơ quan chứng thực là tất yếu",
      "“Xoá nhoà” khái niệm biên giới quốc gia",
      "Các bên giao dịch không cần gặp trực tiếp, không cần biết nhau từ trước"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Thông tin thị trường là công cụ cạnh tranh trong cả thương mại truyền thống lẫn TMĐT, không phải đặc trưng riêng chỉ có ở TMĐT."
  },
  {
    "id": "tm392",
    "question": "Theo BC TM ĐT trở ngại đối với ứng dụng của TMĐT của doanh nghiệp Việt Nam năm 2010 là.",
    "options": [
      "An ninh mạng chưa đảm bảo",
      "Nhận thức của người dân về TMĐT thấp",
      "Môi trường xã hội và tập quán kinh doanh",
      "Hệ thống thanh toán điện tử chưa hoàn thiện"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo Báo cáo TMĐT Việt Nam năm 2010, trở ngại lớn nhất đối với ứng dụng TMĐT của doanh nghiệp Việt Nam là môi trường xã hội và tập quán kinh doanh."
  },
  {
    "id": "tm393",
    "question": "Chỉ ra hoạt động chưa hoàn hảo trong TMĐT",
    "options": [
      "Hợp đồng",
      "Chào hàng",
      "Hỏi hàng",
      "Xác nhận"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trong các khâu giao dịch TMĐT, hoạt động ký kết và thực hiện hợp đồng vẫn chưa hoàn hảo do tính phức tạp về điều khoản và pháp lý."
  },
  {
    "id": "tm394",
    "question": "Chỉ ra yếu tố không phải hạn chế của TMĐT",
    "options": [
      "Sự thống nhất về phần cứng, phần mềm",
      "Vấn đề an toàn",
      "Văn hoá của những người sử dụng Internet",
      "Thói quen mua sắm truyền thống"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Sự thống nhất về phần cứng, phần mềm là điều kiện thuận lợi, không phải hạn chế (ngược lại, sự thiếu chuẩn hóa mới là hạn chế của TMĐT)."
  },
  {
    "id": "tm395",
    "question": "Theo dữ liệu dựa trên một cuộc khảo sát của Nielsen năm 2010 của hơn 27.000 người sử dụng Internet từ Bắc Mỹ, Nam Mỹ, Châu Á Thái Bình Dương, Châu Âu và Trung Đông thì mặt hàng được mua nhiều nhất trên Internet là",
    "options": [
      "Quần áo",
      "Vé máy bay",
      "Sách",
      "Đồ điện tử"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo khảo sát toàn cầu năm 2010 của Nielsen trên hơn 27.000 người dùng Internet, Sách là mặt hàng được mua trực tuyến nhiều nhất."
  },
  {
    "id": "tm396",
    "question": "Chỉ ra thứ tự đúng của quá trình mặc cả, giao dịch trên mạng",
    "options": [
      "Tìm kiếm, lựa chọn, thương lượng, tiếp tục lựa chọn, thương lượng, hoàn thành giao dịch",
      "Tìm kiếm, lựa chọn, thương lượng, hoàn thành giao dịch",
      "Tìm kiếm, thương lượng, lựa chọn, tiếp tục lựa chọn và thương lượng",
      "Tìm kiếm, thương lượng, lựa chọn, hoàn thành giao dịch"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Quy trình mặc cả, giao dịch trên mạng diễn ra lặp lại bước lựa chọn – thương lượng: Tìm kiếm → lựa chọn → thương lượng → tiếp tục lựa chọn → thương lượng → hoàn thành giao dịch."
  },
  {
    "id": "tm397",
    "question": "Cách gọi nào KHÔNG đúng bản chất thương mại điện tử:",
    "options": [
      "Cyber trade (Thương mại điều khiển học)",
      "Tất cả các phương án đều đúng",
      "Electronic Business (Kinh doanh điện tử)",
      "Online trade (Thương mại trực tuyến)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo đáp án chuẩn ngân hàng đề NEU, phương án được chọn là 'Tất cả các phương án đều đúng'.",
    "examNote": "Ngân hàng đề gốc NEU chấm phương án 'Tất cả các phương án đều đúng' (lưu ý phân biệt theo nghĩa rộng/hẹp giữa E-Commerce và E-Business)."
  },
  {
    "id": "tm398",
    "question": "Yếu tố nào tác động trực tiếp nhất đến sự phát triển Thương mại điện tử.",
    "options": [
      "Các chương trình đào tạo về Thương mại điện tử",
      "Cơ sở pháp lý",
      "Nhận thức của người dân",
      "Chính sách phát triển Thương mại điện tử"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cơ sở pháp lý (khung luật về giao dịch điện tử, chữ ký số, bảo vệ người tiêu dùng) là yếu tố tác động trực tiếp nhất đến sự phát triển TMĐT."
  },
  {
    "id": "tm399",
    "question": "Chính phủ điện tử KHÔNG gồm hoạt động nào dưới đây.",
    "options": [
      "Cung cấp các tiện ích cho mọi công dân",
      "Cung cấp các mẫu form của nhà nước",
      "Cung cấp cổng truy cập vào thông tin của Chính phủ",
      "Bán hàng hoá và dịch vụ"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chính phủ điện tử cung cấp thông tin, biểu mẫu hành chính và tiện ích dịch vụ công cho công dân, không thực hiện hoạt động bán hàng hóa và dịch vụ thương mại."
  },
  {
    "id": "tm400",
    "question": "Theo báo cáo TMĐT năm 2010, lý do lớn nhất mà các hộ gia đình tại Hà Nội chưa tham gia mua hàng trực tuyến là:",
    "options": [
      "Chưa có cơ hội",
      "Thích mua theo cách truyền thống",
      "Chưa nghe nói đến",
      "Không biết cách"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo Báo cáo TMĐT năm 2010, lý do lớn nhất khiến các hộ gia đình tại Hà Nội chưa mua hàng trực tuyến là thói quen thích mua sắm theo cách truyền thống."
  },
  {
    "id": "tm401",
    "question": "Hình thức ứng dụng thương mại điện tử cao nhất trên thế giới hiện nay là.",
    "options": [
      "Giao dịch, chia sẻ thông tin và phối hợp hoạt động với các bên liên quan",
      "Chấp nhận và xử lý các đơn đặt hàng tự động",
      "Xử lý các đơn đặt hàng và thanh toán qua mạng",
      "Thực hiện các giao dịch và chia sẻ thông tin với các đối tác, nhà cung cấp và KH"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Mức độ ứng dụng TMĐT cao nhất hiện nay là tích hợp toàn diện: giao dịch, chia sẻ thông tin và phối hợp hoạt động trực tuyến với tất cả các bên liên quan."
  },
  {
    "id": "tm402",
    "question": "Chỉ ra yếu tố không phải là lợi ích của TMĐT:",
    "options": [
      "Tăng phúc lợi xã hội",
      "Khách hàng có nhiều sự lựa chọn hơn",
      "Khung pháp lý mới, hoàn chỉnh hơn",
      "Tiếp cận nhiều thị trường mới hơn"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khung pháp lý mới, hoàn chỉnh hơn là yêu cầu/điều kiện để phát triển TMĐT chứ không phải lợi ích tự thân do TMĐT tạo ra."
  },
  {
    "id": "tm403",
    "question": "Theo cách hiểu chung hiện nay, TMĐT là việc sử dụng…….để tiến hành các hoạt động thương mại",
    "options": [
      "Các phương tiện điện tử và mạng Internet",
      "Các phương tiện điện tử",
      "Internet",
      "Các mạng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo cách hiểu chung hiện nay, TMĐT là việc sử dụng các phương tiện điện tử và mạng Internet để tiến hành các hoạt động thương mại."
  },
  {
    "id": "tm404",
    "question": "Chỉ ra yếu tố KHÔNG phải là lợi ích của Thương mại điện tử.",
    "options": [
      "Dịch vụ khách hàng tốt hơn",
      "Giao dịch an toàn hơn",
      "Giảm chi phí, tăng lợi nhuận",
      "Tăng thêm cơ hội kinh doanh"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Giao dịch trên mạng đối mặt nhiều rủi ro lừa đảo và tấn công mạng nên 'giao dịch an toàn hơn' KHÔNG phải lợi ích của TMĐT."
  },
  {
    "id": "tm405",
    "question": "Theo thống kê của internetworldstats, tính đến 31/12/2011, tỷ lệ người dùng Internet tại đâu là cao nhất?",
    "options": [
      "Châu Mỹ",
      "Châu Phi",
      "Châu Á",
      "Châu Âu"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo thống kê của InternetWorldStats tính đến 31/12/2011, Châu Á là khu vực chiếm tỷ lệ người dùng Internet cao nhất thế giới (hơn 44%)."
  },
  {
    "id": "tm406",
    "question": "Thành phần nào KHÔNG trực tiếp tác động đến sự phát triển Thương mại điện tử",
    "options": [
      "Chuyên gia tin học",
      "Dân chúng",
      "Nhà kinh doanh thương mại điện tử",
      "Người biết sử dụng Internet"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Dân chúng nói chung không trực tiếp tác động bằng các nhóm tham gia trực tiếp như chuyên gia tin học, nhà kinh doanh TMĐT và người biết dùng Internet."
  },
  {
    "id": "tm407",
    "question": "Chỉ ra yếu tố KHÔNG phải khó khăn khi tham gia thương mại điện tử",
    "options": [
      "Nhân lực: Đội ngũ chuyên gia kém cả về số lượng và chất lượng",
      "Vốn: thiếu vốn đầu tư xây dựng hạ tầng viễn thông",
      "Thương mại truyền thống chưa phát triển",
      "Nhận thức quá “đơn giản” về thương mại điện tử"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Thương mại truyền thống chưa phát triển KHÔNG phải khó khăn trực tiếp khi tham gia TMĐT (các khó khăn cốt lõi là nhân lực, vốn hạ tầng viễn thông và nhận thức quá đơn giản)."
  },
  {
    "id": "tm408",
    "question": "Chỉ ra hạn chế của Thương mại điện tử",
    "options": [
      "Yêu cầu về hệ thống phần cứng, phần mềm, nối mạng",
      "Khó mở rộng ra thị trường quốc tế",
      "Liên kết với hệ thống thông tin của nhà cung cấp, nhà phân phối",
      "Khả năng hoạt động liên tục 24/7"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Yêu cầu đầu tư hệ thống phần cứng, phần mềm và kết nối mạng là một hạn chế kỹ thuật của TMĐT."
  },
  {
    "id": "tm409",
    "question": "Chỉ ra loại hình giao dịch Thương mại điện tử chưa phổ biến hiện nay",
    "options": [
      "B2C",
      "G2C",
      "B2B",
      "B2G"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "So với B2B, B2C hay B2G, mô hình G2C (Chính phủ – Công dân) được xem là loại hình giao dịch TMĐT chưa phổ biến rộng rãi bằng trong đề gốc."
  },
  {
    "id": "tm410",
    "question": "Chỉ ra lợi ích của Thương mại điện tử:",
    "options": [
      "Khách hàng mua hàng có thể yên tâm hơn về an ninh TMĐT",
      "TMĐT và các công nghệ liên quan ngày càng phát triển mạnh",
      "Khắc phục hạn chế về đường truyền",
      "Mọi người có thể giao tiếp, giao dịch dễ dàng hơn"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Lợi ích rõ nét của TMĐT là giúp mọi người giao tiếp, trao đổi thông tin và tiến hành giao dịch dễ dàng, nhanh chóng hơn mọi lúc mọi nơi."
  },
  {
    "id": "tm411",
    "question": "Chỉ ra giải pháp KHÔNG có chung tính chất với các giải pháp còn lại.",
    "options": [
      "Đầu tư phát triển nguồn nhân lực cho thương mại điện tử",
      "Đầu tư phát triển hệ thống thông tin cho các tổ chức, doanh nghiệp",
      "Luật hoá vấn đề bảo mật thông tin cá nhân",
      "Xây dựng lộ trình cụ thể ứng dụng thương mại điện tử cho doanh nghiệp XNK"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "tong-quan",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Luật hóa bảo mật thông tin cá nhân là giải pháp thuộc nhóm pháp lý (tầm vĩ mô Nhà nước), khác tính chất với 3 giải pháp triển khai/đầu tư hạ tầng – nhân lực – lộ trình."
  },
  {
    "id": "tm412",
    "question": "Ai có thể cấp chứng thư số hợp pháp?",
    "options": [
      "Bất kỳ ai có khóa riêng tư",
      "Doanh nghiệp có phần mềm chữ ký số",
      "Tổ chức cung cấp dịch vụ chứng thực chữ ký số (CA - Certification Authority)",
      "Cá nhân tự tạo chứng thư số"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chỉ tổ chức cung cấp dịch vụ chứng thực chữ ký số (CA - Certification Authority) được cấp phép mới có thẩm quyền cấp chứng thư số hợp pháp."
  },
  {
    "id": "tm413",
    "question": "Rủi ro lớn nhất khi sử dụng chữ ký điện tử là gì?",
    "options": [
      "Không được chấp nhận trong giao dịch điện tử",
      "Không thể lưu trữ lâu dài",
      "Không thể xác minh người ký",
      "Mất quyền kiểm soát khóa riêng tư"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Rủi ro lớn nhất khi dùng chữ ký điện tử là mất quyền kiểm soát khóa riêng tư (private key), dẫn đến nguy cơ bị người khác ký giả mạo."
  },
  {
    "id": "tm414",
    "question": "Hàm băm (Hash Function) có vai trò gì trong chữ ký số?",
    "options": [
      "Giúp mở khóa tài liệu đã ký",
      "Tạo ra một mã đại diện duy nhất cho nội dung văn bản",
      "Xác định địa chỉ IP của người ký",
      "Mã hóa toàn bộ nội dung văn bản"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Hàm băm (Hash Function) chuyển đổi nội dung văn bản thành một chuỗi mã băm đại diện có độ dài cố định và duy nhất để kiểm tra toàn vẹn."
  },
  {
    "id": "tm415",
    "question": "Chữ ký điện tử thường được sử dụng trong lĩnh vực nào?",
    "options": [
      "Chính phủ điện tử",
      "Thương mại điện tử",
      "Dịch vụ ngân hàng trực tuyến",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử được ứng dụng rộng rãi trong Chính phủ điện tử, ngân hàng trực tuyến và thương mại điện tử."
  },
  {
    "id": "tm416",
    "question": "Chữ ký số khác chữ ký điện tử ở điểm nào?",
    "options": [
      "Chữ ký số sử dụng mật mã khóa công khai",
      "Chữ ký số không được pháp luật công nhận",
      "Chữ ký số có thể thay đổi nội dung sau khi ký",
      "Chữ ký số không thể xác thực người ký"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số là một dạng đặc biệt của chữ ký điện tử, hoạt động dựa trên hệ mật mã khóa công khai (mã hóa bất đối xứng)."
  },
  {
    "id": "tm417",
    "question": "Loại chữ ký điện tử nào có giá trị pháp lý cao nhất?",
    "options": [
      "Chữ ký quét từ giấy",
      "Chữ ký hình ảnh",
      "Chữ ký số",
      "Chữ ký bằng mật khẩu"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trong các loại chữ ký điện tử, chữ ký số (có chứng thư số do CA cấp) có mức độ bảo mật và giá trị pháp lý cao nhất."
  },
  {
    "id": "tm418",
    "question": "Điều gì xảy ra nếu khóa riêng tư của chữ ký điện tử bị mất?",
    "options": [
      "Người ký cần thu hồi chứng thư số cũ và đăng ký lại",
      "Chữ ký điện tử vẫn hợp lệ",
      "Không có ảnh hưởng gì",
      "Người ký có thể cấp lại khóa riêng tư cũ"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khi mất khóa riêng tư, người ký phải lập tức yêu cầu CA thu hồi chứng thư số cũ và đăng ký cấp cặp khóa/chứng thư số mới."
  },
  {
    "id": "tm419",
    "question": "Biện pháp nào giúp bảo vệ chữ ký điện tử khỏi bị đánh cắp?",
    "options": [
      "Sử dụng chứng thư số",
      "Sử dụng phần mềm chống virus",
      "Giữ bí mật khóa riêng tư",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Để bảo vệ chữ ký điện tử cần kết hợp giữ bí mật khóa riêng tư, dùng chứng thư số hợp lệ và cài phần mềm chống virus."
  },
  {
    "id": "tm420",
    "question": "Nếu chữ ký số không hợp lệ khi kiểm tra, bạn nên làm gì?",
    "options": [
      "Ký lại tài liệu bằng chữ ký tay",
      "Chia sẻ với nhiều người để kiểm tra",
      "Liên hệ với tổ chức cấp chứng thư số để xác minh",
      "Cứ sử dụng vì lỗi nhỏ không quan trọng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khi kiểm tra thấy chữ ký số không hợp lệ, cần liên hệ với tổ chức cấp chứng thư số (CA) để xác minh tình trạng chứng thư và danh tính."
  },
  {
    "id": "tm421",
    "question": "Chữ ký số có thể được sử dụng để ký những loại tài liệu nào?",
    "options": [
      "Hợp đồng điện tử",
      "Email quan trọng",
      "Hóa đơn điện tử",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số có thể dùng để ký hợp đồng điện tử, hóa đơn điện tử, tờ khai thuế và các email quan trọng."
  },
  {
    "id": "tm422",
    "question": "Cơ quan nào tại Việt Nam chịu trách nhiệm quản lý chữ ký điện tử?",
    "options": [
      "Bộ Khoa học và Công nghệ",
      "Ngân hàng Nhà nước Việt Nam",
      "Bộ Công an",
      "Bộ Thông tin và Truyền thông"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tại Việt Nam, Bộ Thông tin và Truyền thông là cơ quan quản lý nhà nước về chữ ký điện tử và dịch vụ chứng thực chữ ký số."
  },
  {
    "id": "tm423",
    "question": "Chữ ký điện tử thường sử dụng thuật toán mã hóa nào?",
    "options": [
      "RSA",
      "MD5",
      "AES",
      "DES"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "RSA là thuật toán mã hóa bất đối xứng phổ biến nhất dùng trong tạo và xác thực chữ ký điện tử/chữ ký số (AES, DES là đối xứng; MD5 là hàm băm)."
  },
  {
    "id": "tm424",
    "question": "Một chữ ký số hợp lệ cần đáp ứng điều kiện nào?",
    "options": [
      "Được tạo bằng khóa riêng tư hợp lệ",
      "Không bị sửa đổi sau khi ký",
      "Có thể xác thực bằng chứng thư số",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số hợp lệ phải được tạo bằng khóa riêng tư hợp lệ, xác thực được bằng chứng thư số và dữ liệu không bị sửa đổi sau khi ký."
  },
  {
    "id": "tm425",
    "question": "SHA-256 là thuật toán dùng để làm gì trong chữ ký số?",
    "options": [
      "Giải mã nội dung chữ ký",
      "Mã hóa dữ liệu",
      "Sinh giá trị băm của văn bản",
      "Xác định địa chỉ email người gửi"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "SHA-256 thuộc họ hàm băm mật mã SHA-2, dùng để sinh giá trị băm dài 256 bit đại diện cho toàn bộ văn bản trước khi ký số."
  },
  {
    "id": "tm426",
    "question": "Nếu khóa riêng tư của chữ ký số bị đánh cắp, điều gì sẽ xảy ra?",
    "options": [
      "Chữ ký số vẫn hợp lệ",
      "Chứng thư số tự động hủy",
      "Không có ảnh hưởng gì",
      "Người khác có thể ký giả mạo"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nếu khóa riêng tư bị đánh cắp, kẻ gian có thể dùng khóa đó để ký giả mạo danh nghĩa chủ sở hữu cho đến khi chứng thư số bị thu hồi."
  },
  {
    "id": "tm427",
    "question": "Chữ ký điện tử là gì?",
    "options": [
      "Một mã QR dùng để xác minh danh tính",
      "Một kỹ thuật mã hóa tệp tin",
      "Một hình thức chữ ký viết tay được số hóa",
      "Một dạng dữ liệu điện tử gắn với văn bản để xác thực"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử là dữ liệu điện tử gắn liền hoặc kết hợp lô-gic với thông điệp dữ liệu nhằm xác nhận người ký và sự chấp thuận nội dung."
  },
  {
    "id": "tm428",
    "question": "Chữ ký điện tử có thể bị giả mạo không?",
    "options": [
      "Có, nếu khóa riêng tư bị đánh cắp",
      "Không, vì chỉ có người ký mới có thể tạo chữ ký",
      "Có, nhưng chỉ trong trường hợp dùng RSA",
      "Không, vì nó hoàn toàn an toàn"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử vẫn có thể bị giả mạo nếu người dùng làm lộ hoặc bị đánh cắp khóa riêng tư."
  },
  {
    "id": "tm429",
    "question": "Chữ ký số giúp đảm bảo điều gì trong giao dịch điện tử?",
    "options": [
      "Tăng tốc độ truyền tải dữ liệu",
      "Bảo mật, xác thực và tính toàn vẹn của dữ liệu",
      "Thay thế hoàn toàn mật khẩu",
      "Giảm kích thước tệp tin"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số đảm bảo tính xác thực nguồn gốc (không thể chối bỏ), tính bảo mật và tính toàn vẹn của dữ liệu điện tử."
  },
  {
    "id": "tm430",
    "question": "Tại Việt Nam, chữ ký số có giá trị pháp lý không?",
    "options": [
      "Chỉ có giá trị trong giao dịch cá nhân",
      "Có, nếu được cấp bởi tổ chức cung cấp dịch vụ chứng thực chữ ký số",
      "Chỉ được chấp nhận trong một số ngành nhất định",
      "Không, vì nó không có xác thực"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tại Việt Nam, chữ ký số có đầy đủ giá trị pháp lý tương đương chữ ký tay/con dấu nếu được cấp bởi tổ chức CA hợp pháp và đáp ứng điều kiện luật định."
  },
  {
    "id": "tm431",
    "question": "Cách bảo vệ khóa riêng tư tốt nhất là gì?",
    "options": [
      "Lưu trên máy tính cá nhân",
      "Chia sẻ với đồng nghiệp để dự phòng",
      "Lưu trên thiết bị bảo mật như USB Token hoặc HSM",
      "Ghi vào sổ tay cá nhân"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cách an toàn nhất để bảo vệ khóa riêng tư là lưu trữ trong thiết bị phần cứng chuyên dụng như USB Token hoặc HSM."
  },
  {
    "id": "tm432",
    "question": "Chữ ký số hoạt động dựa trên loại mã hóa nào?",
    "options": [
      "Mã hóa XOR",
      "Mã hóa đối xứng",
      "Mã hóa một chiều",
      "Mã hóa bất đối xứng"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số dựa trên mật mã bất đối xứng (mã hóa khóa công khai): ký bằng khóa riêng tư, xác minh bằng khóa công khai."
  },
  {
    "id": "tm433",
    "question": "Một cách phổ biến để lưu trữ khóa riêng tư an toàn là gì?",
    "options": [
      "Lưu trên USB Token hoặc HSM (Hardware Security Module)",
      "Lưu trên điện thoại cá nhân",
      "Gửi qua email cho bản thân",
      "Ghi vào sổ tay"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "USB Token hoặc HSM (Hardware Security Module) là phương tiện phần cứng chuẩn giúp khóa riêng tư không thể bị sao chép ra ngoài."
  },
  {
    "id": "tm434",
    "question": "Nguy cơ lớn nhất khi sử dụng chữ ký số là gì?",
    "options": [
      "Mất quyền kiểm soát khóa riêng tư",
      "Không thể lưu trữ lâu dài",
      "Không được pháp luật công nhận",
      "Không thể xác minh danh tính người ký"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nguy cơ lớn nhất khi dùng chữ ký số là mất quyền kiểm soát khóa riêng tư (bị lộ, mất thiết bị lưu khóa)."
  },
  {
    "id": "tm435",
    "question": "Mã băm của văn bản khi sử dụng thuật toán SHA-256 có độ dài bao nhiêu bit?",
    "options": [
      "256 bit",
      "512 bit",
      "128 bit",
      "1024 bit"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Thuật toán băm SHA-256 luôn tạo ra chuỗi giá trị băm (hash digest) có độ dài cố định 256 bit (64 ký tự hex)."
  },
  {
    "id": "tm436",
    "question": "Trong giao dịch điện tử, chữ ký điện tử có giá trị pháp lý khi nào?",
    "options": [
      "Khi được tạo bằng phần mềm bất kỳ",
      "Khi có chứng thực bởi tổ chức cung cấp dịch vụ chứng thực chữ ký số",
      "Khi có chữ ký tay kèm theo",
      "Khi được gửi qua email"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử/chữ ký số có giá trị pháp lý an toàn khi được chứng thực bởi tổ chức cung cấp dịch vụ chứng thực chữ ký số (CA) hợp pháp."
  },
  {
    "id": "tm437",
    "question": "Chữ ký số được sử dụng trong lĩnh vực nào?",
    "options": [
      "Hóa đơn điện tử",
      "Hợp đồng điện tử",
      "Giao dịch ngân hàng trực tuyến",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số được dùng phổ biến trong hóa đơn điện tử, hợp đồng điện tử và các giao dịch ngân hàng trực tuyến."
  },
  {
    "id": "tm438",
    "question": "Cơ quan nào tại Việt Nam chịu trách nhiệm quản lý chữ ký số?",
    "options": [
      "Bộ Công an",
      "Bộ Khoa học và Công nghệ",
      "Bộ Thông tin và Truyền thông",
      "Ngân hàng Nhà nước"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Bộ Thông tin và Truyền thông là cơ quan quản lý nhà nước đối với hoạt động chứng thực chữ ký số tại Việt Nam."
  },
  {
    "id": "tm439",
    "question": "Thuật toán mã hóa phổ biến dùng trong chữ ký số là gì?",
    "options": [
      "DES",
      "RSA",
      "MD5",
      "AES"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "RSA là thuật toán mật mã khóa công khai tiêu chuẩn dùng phổ biến nhất trong chữ ký số."
  },
  {
    "id": "tm440",
    "question": "Chữ ký số được tạo bằng cách nào?",
    "options": [
      "Mã hóa nội dung bằng khóa riêng tư",
      "Sử dụng mật khẩu cá nhân",
      "Mã hóa nội dung bằng khóa công khai",
      "Sử dụng mã PIN"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số được tạo ra bằng cách dùng khóa riêng tư của người ký để mã hóa (giá trị băm của) nội dung văn bản."
  },
  {
    "id": "tm441",
    "question": "Điều gì giúp phát hiện chữ ký số bị giả mạo?",
    "options": [
      "So sánh với chữ ký viết tay",
      "Kiểm tra bằng phần mềm quét virus",
      "Kiểm tra tính toàn vẹn của dữ liệu",
      "Xác minh qua cuộc gọi điện thoại"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Kiểm tra tính toàn vẹn của dữ liệu (so sánh mã băm giải mã từ chữ ký bằng khóa công khai với mã băm tính lại từ văn bản) giúp phát hiện giả mạo/chỉnh sửa."
  },
  {
    "id": "tm442",
    "question": "Chữ ký điện tử có thể được sử dụng để ký loại tài liệu nào?",
    "options": [
      "Hóa đơn điện tử",
      "Email",
      "Hợp đồng thương mại",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử có thể ký trên hóa đơn điện tử, hợp đồng thương mại điện tử và email giao dịch."
  },
  {
    "id": "tm443",
    "question": "Chữ ký điện tử hoạt động dựa trên mô hình mã hóa nào?",
    "options": [
      "Nén dữ liệu",
      "Mã hóa đối xứng",
      "Mã hóa bất đối xứng",
      "Mã hóa một chiều"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử/chữ ký số hoạt động dựa trên mô hình mã hóa bất đối xứng (sử dụng cặp khóa công khai – bí mật)."
  },
  {
    "id": "tm444",
    "question": "Hàm băm (Hash Function) đóng vai trò gì trong chữ ký điện tử?",
    "options": [
      "Mở khóa tài liệu được ký",
      "Tạo ra một giá trị duy nhất đại diện cho dữ liệu",
      "Mã hóa toàn bộ nội dung văn bản",
      "Xác định địa chỉ IP của người ký"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Hàm băm (Hash Function) tạo ra một giá trị đại diện duy nhất (dấu vân tay số) cho dữ liệu; chỉ cần đổi 1 ký tự mã băm sẽ thay đổi hoàn toàn."
  },
  {
    "id": "tm445",
    "question": "Cặp khóa trong chữ ký số bao gồm những gì?",
    "options": [
      "Khóa công khai và khóa riêng tư",
      "Mật khẩu và mã PIN",
      "Khóa bảo mật và mật khẩu",
      "Mã QR và mã vạch"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Mỗi chủ thể chữ ký số sở hữu một cặp khóa liên kết toán học gồm khóa công khai (Public Key) và khóa riêng tư (Private Key)."
  },
  {
    "id": "tm446",
    "question": "Chữ ký số là gì?",
    "options": [
      "Một tập hợp dữ liệu dùng để xác thực danh tính điện tử",
      "Một dạng chữ ký viết tay được số hóa",
      "Một mã QR để quét danh tính",
      "Một tệp hình ảnh chữ ký"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký số là tập hợp dữ liệu mật mã dùng để xác thực danh tính người ký và tính toàn vẹn của thông điệp điện tử."
  },
  {
    "id": "tm447",
    "question": "Yếu tố nào không phải là đặc điểm của chữ ký điện tử?",
    "options": [
      "Không thể giả mạo",
      "Được tạo bằng thuật toán mã hóa",
      "Có thể bị thay đổi sau khi ký mà không ai phát hiện",
      "Có thể xác minh danh tính người ký"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử/số phát hiện ngay lập tức mọi sửa đổi sau khi ký, nên 'có thể bị thay đổi sau khi ký mà không ai phát hiện' là SAI."
  },
  {
    "id": "tm448",
    "question": "Chứng thư số (Digital Certificate) có tác dụng gì?",
    "options": [
      "Mã hóa nội dung văn bản",
      "Xác thực danh tính của người ký",
      "Giảm thời gian ký số",
      "Nén tài liệu đã ký"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chứng thư số (Digital Certificate) do CA cấp giống như 'CCCD số', dùng để xác thực danh tính người ký gắn với khóa công khai tương ứng."
  },
  {
    "id": "tm449",
    "question": "Chữ ký điện tử giúp đảm bảo điều gì?",
    "options": [
      "Tăng tốc độ truyền tải dữ liệu",
      "Tính bảo mật và xác thực của dữ liệu",
      "Giảm dung lượng tệp tin",
      "Thay thế hoàn toàn mật khẩu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "giao-dich",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chữ ký điện tử đảm bảo tính bảo mật, xác thực danh tính người gửi và sự chấp thuận đối với nội dung dữ liệu."
  },
  {
    "id": "tm450",
    "question": "Trong mô hình AIDA, giai đoạn \"Action\" (Hành động) trên website thương mại điện tử tập trung tối ưu hóa yếu tố nào để tăng tỷ lệ chuyển đổi?",
    "options": [
      "Tăng thời gian chờ xử lý trang web",
      "Yêu cầu khách hàng trả lời bài khảo sát 100 câu hỏi",
      "Đăng tải thêm nhiều bài viết lịch sử thành lập công ty",
      "Thiết kế nút \"Mua hàng / Thanh toán\" rõ ràng, quy trình đặt hàng và thanh toán đơn giản, nhanh chóng"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Giai đoạn Action (Hành động) trong mô hình AIDA tập trung tối ưu nút kêu gọi hành động (CTA) và quy trình đặt hàng – thanh toán đơn giản để chốt đơn."
  },
  {
    "id": "tm451",
    "question": "Vì sao việc áp dụng chiến lược định giá phân biệt theo khu vực địa lý (Geographic Price Discrimination) trên Internet gặp nhiều rào cản lớn?",
    "options": [
      "Do tính minh bạch thông tin trên Internet cao, người tiêu dùng dễ dàng tra cứu, so sánh giá giữa các khu vực và phát hiện sự chênh lệch",
      "Do chi phí lưu kho trên Internet bằng không",
      "Do tất cả các quốc gia đều sử dụng chung một loại tiền tệ",
      "Do pháp luật quốc tế cấm doanh nghiệp niêm yết giá bán"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tính minh bạch thông tin rất cao trên Internet giúp người dùng dễ dàng tra cứu, so sánh giá giữa các khu vực và phát hiện định giá phân biệt địa lý."
  },
  {
    "id": "tm452",
    "question": "Yếu tố \"Convenience\" (Sự tiện lợi - C3) trong mô hình 4C tập trung giải quyết vấn đề gì nhằm thay thế cho chữ P \"Place\" (Địa điểm / Phân phối)?",
    "options": [
      "Tăng giá bán sản phẩm để nâng cao hình ảnh thương hiệu",
      "Tạo sự thuận tiện tối đa cho khách hàng trong việc tìm kiếm thông tin, mua sắm và nhận hàng mọi lúc mọi nơi",
      "Tăng số lượng cửa hàng đại lý vật lý tại các trung tâm thương mại lớn",
      "Bắt buộc khách hàng phải đến trực tiếp trụ sở doanh nghiệp để thanh toán"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Convenience (Sự tiện lợi) thay thế cho Place trong 4P, nhấn mạnh sự thuận tiện tối đa khi tìm kiếm, đặt mua và nhận hàng mọi lúc mọi nơi."
  },
  {
    "id": "tm453",
    "question": "Yếu tố \"Connection\" (Sự kết nối) trong mô hình 7C của website thương mại điện tử phản ánh điều gì?",
    "options": [
      "Số lượng nhân viên trực tổng đài tư vấn khách hàng",
      "Mức độ liên kết giữa website với các trang web, nền tảng đối tác bên ngoài thông qua các đường dẫn (links)",
      "Băng thông đường truyền kết nối Internet của máy chủ doanh nghiệp",
      "Quy mô kho bãi chứa hàng hóa hữu hình"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Connection trong mô hình 7C phản ánh mức độ liên kết giữa website với các trang web và nền tảng đối tác bên ngoài thông qua đường dẫn (links)."
  },
  {
    "id": "tm454",
    "question": "Trong sự chuyển dịch từ mô hình 4P (truyền thống) sang mô hình 4C (E-Marketing), yếu tố \"Product\" (Sản phẩm) được thay thế bằng góc nhìn nào từ phía khách hàng?",
    "options": [
      "Cost to the Customer (Chi phí của khách hàng)",
      "Customer Needs and Wants (Nhu cầu và mong muốn của khách hàng)",
      "Communication (Sự giao tiếp, truyền thông)",
      "Convenience (Sự tiện lợi)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khi chuyển từ 4P sang 4C, Product (Sản phẩm) được thay bằng Customer Needs and Wants (Nhu cầu và mong muốn của khách hàng)."
  },
  {
    "id": "tm455",
    "question": "Khi phân loại khách hàng trực tuyến thành hai nhóm \"Seekers\" (Người tìm hiểu) và \"Buyers\" (Người mua hàng), nhóm \"Seekers\" có nhu cầu cốt lõi nào khi vào website?",
    "options": [
      "Thu thập, so sánh thông tin sản phẩm, tính năng và đánh giá trước khi đưa ra quyết định mua",
      "Tìm kiếm thông tin tuyển dụng của công ty",
      "Yêu cầu doanh nghiệp giao hàng ngay lập tức trong 1 giờ",
      "Đã quyết định mua và chỉ cần nút thanh toán nhanh"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nhóm Seekers (Người tìm hiểu) truy cập web chủ yếu để thu thập, so sánh thông tin, tính năng và đánh giá sản phẩm trước khi quyết định mua."
  },
  {
    "id": "tm456",
    "question": "Khách hàng truy cập website thuộc nhóm \"Surfers\" (Thích tìm kiếm) theo McKinsey thường có hành vi ứng xử như thế nào?",
    "options": [
      "Chỉ vào web khi có mã giảm giá đặc biệt",
      "Thích khám phá các trang web có nội dung phong phú, cập nhật thiết kế mới và tìm kiếm nhiều nguồn thông tin",
      "Quyết định mua hàng ngay trong vòng 30 giây đầu tiên",
      "Không bao giờ nhấp vào các đường liên kết quảng cáo"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo McKinsey, nhóm Surfers (Thích tìm kiếm) ưa khám phá website có nội dung phong phú, thiết kế mới mẻ và tìm kiếm đa nguồn thông tin."
  },
  {
    "id": "tm457",
    "question": "Mô hình tính chi phí quảng cáo CPA (Cost Per Action) được áp dụng khi người dùng thực hiện hành động cụ thể nào sau đây?",
    "options": [
      "Thực hiện một hành động mục tiêu được xác định trước như điền biểu mẫu đăng ký, tải ứng dụng hoặc hoàn tất mua hàng",
      "Tắt trình duyệt web mà không xem sản phẩm",
      "Chỉ cần nhìn thấy hình ảnh banner quảng cáo trên trang báo",
      "Di chuyển con trỏ chuột qua hình ảnh sản phẩm"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "CPA (Cost Per Action) chỉ tính phí quảng cáo khi người dùng hoàn tất một hành động mục tiêu xác định trước (đăng ký form, tải app, mua hàng)."
  },
  {
    "id": "tm458",
    "question": "Cơ chế \"Opt-out\" trong Email Marketing mang lại quyền hạn nào cho người nhận thư quảng cáo?",
    "options": [
      "Cho phép người nhận chỉnh sửa nội dung bài viết của doanh nghiệp",
      "Cho phép người nhận gửi thông báo hủy đăng ký, từ chối tiếp tục nhận các email quảng cáo tiếp theo",
      "Cho phép người nhận yêu cầu doanh nghiệp tặng quà miễn phí",
      "Cho phép người nhận chia sẻ mật khẩu email cho bên thứ ba"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cơ chế Opt-out trong Email Marketing cho phép người nhận chủ động hủy đăng ký (unsubscribe), từ chối nhận tiếp email quảng cáo."
  },
  {
    "id": "tm459",
    "question": "Nhóm khách hàng nào theo phân loại của McKinsey & Company chỉ chiếm tỷ lệ nhỏ trong tổng số người dùng Internet nhưng lại chiếm thị phần áp đảo tại các sàn đấu giá trực tuyến như eBay?",
    "options": [
      "Surfers (Thích tìm kiếm)",
      "Bargainers (Thích mặc cả)",
      "Routiners (Thích thói quen)",
      "Connectors (Thích hòa đồng)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo phân loại McKinsey, nhóm Bargainers (Thích mặc cả) tuy chiếm tỷ lệ nhỏ nhưng chiếm thị phần áp đảo trên các sàn đấu giá như eBay."
  },
  {
    "id": "tm460",
    "question": "Dịch vụ \"Cơ hội kinh doanh điện tử\" (Electronic Trade Opportunity - ETO) gắn liền với hệ thống hỗ trợ xúc tiến thương mại quốc tế nào do LHQ (UNCTAD) khởi xướng?",
    "options": [
      "Các ngân hàng thương mại cổ phần",
      "Mạng lưới bưu cục chuyển phát nhanh",
      "Hệ thống các \"Tâm điểm thương mại\" (Trade Point)",
      "Các hiệp hội người tiêu dùng địa phương"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Dịch vụ Cơ hội kinh doanh điện tử (ETO) gắn liền với mạng lưới Tâm điểm thương mại (Trade Point) do UNCTAD (LHQ) khởi xướng."
  },
  {
    "id": "tm461",
    "question": "Hiện tượng \"Loại bỏ trung gian\" (Disintermediation) trong kênh phân phối điện tử diễn ra khi nào?",
    "options": [
      "Doanh nghiệp đóng cửa toàn bộ website bán hàng trực tuyến",
      "Doanh nghiệp sản xuất bán hàng trực tiếp tới người tiêu dùng cuối cùng qua mạng, bỏ qua các đại lý bán buôn, bán lẻ truyền thống",
      "Cơ quan nhà nước thu hồi giấy phép kinh doanh của nhà sản xuất",
      "Doanh nghiệp tuyển thêm nhiều đại lý trung gian phân phối mặt hàng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Disintermediation (Loại bỏ/phi trung gian hóa) xảy ra khi nhà sản xuất bán thẳng tới người tiêu dùng cuối qua mạng, bỏ qua đại lý bán buôn/bán lẻ."
  },
  {
    "id": "tm462",
    "question": "Mô hình 7C dùng để đánh giá thiết kế và chức năng của website thương mại điện tử do Rayport và Jaworski đề xuất bao gồm những yếu tố nào?",
    "options": [
      "Product, Price, Place, Promotion, People, Process, Physical Evidence",
      "Context, Content, Community, Customization, Communication, Connection, Commerce",
      "Cost, Customer, Convenience, Communication, Control, Channel, Content",
      "Capital, Capacity, Company, Customer, Competitor, Climate, Change"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Mô hình 7C của Rayport & Jaworski gồm: Context, Content, Community, Customization, Communication, Connection và Commerce."
  },
  {
    "id": "tm463",
    "question": "Trong mô hình 4C, chữ C thứ tư \"Communication\" (Sự truyền thông, giao tiếp) khác biệt như thế nào so với \"Promotion\" (Xúc tiến) trong 4P?",
    "options": [
      "Communication cấm doanh nghiệp sử dụng các hình thức quảng cáo trả phí",
      "Communication chỉ thực hiện truyền thông một chiều từ doanh nghiệp tới công chúng",
      "Communication nhấn mạnh sự đối thoại hai chiều, tương tác và xây dựng mối quan hệ lâu dài với khách hàng",
      "Communication chỉ áp dụng cho các sản phẩm dịch vụ phi thương mại"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khác với Promotion (truyền thông một chiều) trong 4P, Communication trong 4C nhấn mạnh đối thoại hai chiều, tương tác và xây dựng quan hệ lâu dài."
  },
  {
    "id": "tm464",
    "question": "Trong mô hình AIDA áp dụng thiết kế website TMĐT, giai đoạn \"Attention\" (Gây sự chú ý) thường được giải quyết bằng giải pháp kỹ thuật/thiết kế nào?",
    "options": [
      "Nút hủy đơn hàng đặt ở góc ẩn",
      "Giao diện thiết kế đồ họa ấn tượng, banner hình ảnh nổi bật, tiêu đề thu hút ngay tại trang chủ",
      "Quy trình điền thông tin thẻ ngân hàng phức tạp",
      "Bảng điều khoản pháp lý dài 50 trang"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Giai đoạn Attention (Gây chú ý) trong AIDA được giải quyết bằng giao diện đồ họa ấn tượng, banner nổi bật và tiêu đề thu hút ngay trang chủ."
  },
  {
    "id": "tm465",
    "question": "Chiến lược \"Định giá động\" (Dynamic Pricing) trong thương mại điện tử cho phép doanh nghiệp thực hiện điều gì?",
    "options": [
      "Chỉ cho phép thanh toán bằng tiền mặt khi nhận hàng",
      "Tự động điều chỉnh linh hoạt giá bán sản phẩm theo thời gian thực dựa trên mức độ cầu, tồn kho, thời điểm và dữ liệu hành vi người mua",
      "Bắt buộc bán dưới giá vốn cho tất cả mọi khách hàng",
      "Cố định một mức giá duy nhất trong suốt 10 năm"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Định giá động (Dynamic Pricing) cho phép tự động điều chỉnh giá bán theo thời gian thực dựa trên cung cầu, tồn kho, thời điểm và hành vi khách hàng."
  },
  {
    "id": "tm466",
    "question": "Trong mô hình 7C, yếu tố \"Community\" (Cộng đồng) trên website thương mại điện tử được thể hiện thông qua tính năng nào?",
    "options": [
      "Khả năng tích hợp cổng thanh toán trực tuyến qua ngân hàng",
      "Cho phép người dùng trao đổi, bình luận, chia sẻ đánh giá và tương tác với nhau",
      "Tốc độ tải trang web dưới 3 giây",
      "Việc niêm yết công khai giấy phép đăng ký kinh doanh của doanh nghiệp"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Community (Cộng đồng) trong mô hình 7C thể hiện qua tính năng cho phép người dùng trao đổi, bình luận, đánh giá và tương tác với nhau."
  },
  {
    "id": "tm467",
    "question": "Mô hình tính chi phí quảng cáo CPC (Cost Per Click) trong E-Marketing nghĩa là doanh nghiệp quảng cáo chỉ phải trả tiền khi nào?",
    "options": [
      "Mỗi khi người dùng thực sự nhấp chuột vào liên kết quảng cáo",
      "Mỗi khi doanh nghiệp đăng bài viết mới lên website",
      "Mỗi khi người dùng hoàn tất việc thanh toán đơn hàng",
      "Mỗi khi quảng cáo xuất hiện 1.000 lần trên màn hình người dùng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "CPC (Cost Per Click) nghĩa là nhà quảng cáo chỉ trả tiền mỗi khi có người dùng thực sự nhấp chuột vào liên kết quảng cáo."
  },
  {
    "id": "tm468",
    "question": "Theo nghiên cứu phân đoạn thị trường của McKinsey & Company về hành vi người dùng Internet, nhóm khách hàng \"Simplifiers\" (Thích sự tiện lợi) có đặc điểm nổi bật nào?",
    "options": [
      "Chỉ truy cập mạng để tham gia các phiên đấu giá trực tuyến",
      "Dành nhiều thời gian để lướt web tìm kiếm trải nghiệm mới",
      "Ưa thích sự đơn giản, nhanh chóng, đề cao sự tiện lợi trong mua sắm và không muốn tốn thời gian",
      "Thường xuyên chia sẻ thông tin cá nhân trên các diễn đàn cộng đồng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo McKinsey, nhóm Simplifiers (Thích sự tiện lợi) chuộng sự đơn giản, nhanh chóng, thuận tiện trong mua sắm và không muốn tốn thời gian."
  },
  {
    "id": "tm469",
    "question": "Điểm khác biệt bản chất lớn nhất giữa Marketing điện tử và Marketing truyền thống nằm ở yếu tố nào?",
    "options": [
      "Khả năng thay thế hoàn toàn nhu cầu tiêu dùng sản phẩm hữu hình của xã hội",
      "Môi trường hoạt động trên không gian mạng số hóa và khả năng tương tác hai chiều thời gian thực với khách hàng",
      "Yêu cầu doanh nghiệp không cần sử dụng nguồn lực tài chính khi tiếp thị",
      "Việc cắt giảm 100% chi phí sản xuất sản phẩm"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Điểm khác biệt bản chất nhất của E-Marketing so với Marketing truyền thống là môi trường không gian mạng số hóa và khả năng tương tác hai chiều thời gian thực."
  },
  {
    "id": "tm470",
    "question": "Chiến dịch tiếp thị lan tỏa (Viral Marketing) vận hành dựa trên nguyên lý cốt lõi nào?",
    "options": [
      "Thu thuê nhân viên phát tờ rơi tại các ngã tư đường phố",
      "Gửi email trực tiếp cho từng khách hàng theo danh sách mua từ ngân hàng",
      "Tạo ra nội dung hoặc công cụ hấp dẫn để chính người dùng tự nguyện chia sẻ, lan truyền cho bạn bè và cộng đồng",
      "Doanh nghiệp chi tiền mua toàn bộ thời lượng quảng cáo giờ vàng trên truyền hình"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Viral Marketing (Tiếp thị lan tỏa) tạo nội dung/công cụ hấp dẫn để chính người dùng tự nguyện chia sẻ, lan truyền mạnh mẽ tới cộng đồng."
  },
  {
    "id": "tm471",
    "question": "Thư rác (Spam Email) trong hoạt động E-Marketing bị định nghĩa là loại email nào?",
    "options": [
      "Email chăm sóc khách hàng định kỳ sau khi mua hàng",
      "Email xác nhận đơn hàng thành công từ website",
      "Email thông báo thay đổi mật khẩu tài khoản",
      "Email thương mại được gửi hàng loạt đến người nhận khi chưa có sự đồng ý hoặc vi phạm quy định pháp luật"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Spam Email (Thư rác) là email thương mại gửi hàng loạt cho người nhận khi chưa có sự đồng ý của họ hoặc vi phạm quy định pháp luật."
  },
  {
    "id": "tm472",
    "question": "Hiện tượng \"Tái lập trung gian\" (Reintermediation) trong E-Marketing xuất hiện dưới hình thức nào?",
    "options": [
      "Sự biến mất hoàn toàn của các công ty logistics và vận chuyển",
      "Việc cấm sử dụng thẻ ngân hàng trong giao dịch",
      "Việc quay trở lại sử dụng hoàn toàn chợ truyền thống",
      "Sự ra đời của các trung gian điện tử mới như sàn giao dịch TMĐT, cổng so sánh giá, đại lý du lịch trực tuyến (OTA)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Reintermediation (Tái lập trung gian) là sự xuất hiện của các trung gian điện tử mới như sàn TMĐT, cổng so sánh giá, đại lý du lịch trực tuyến (OTA)."
  },
  {
    "id": "tm473",
    "question": "Khả năng của một website thương mại điện tử trong việc tự động điều chỉnh giao diện, hiển thị ngôn ngữ hoặc gợi ý sản phẩm dựa trên lịch sử truy cập và sở thích cá nhân của từng khách hàng thể hiện yếu tố nào trong mô hình 7C?",
    "options": [
      "Connection (Liên kết)",
      "Customization (Cá biệt hóa)",
      "Context (Bối cảnh / Hình thức)",
      "Commerce (Thương mại)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Customization (Cá biệt hóa) trong 7C là khả năng website tự điều chỉnh giao diện, ngôn ngữ và gợi ý sản phẩm theo lịch sử và sở thích từng cá nhân."
  },
  {
    "id": "tm474",
    "question": "Mô hình \"Tiếp thị liên kết\" (Affiliate Marketing) trong E-Marketing hoạt động theo cơ chế thanh toán nào?",
    "options": [
      "Doanh nghiệp trả tiền cho người xem quảng cáo",
      "Doanh nghiệp nhận tiền tài trợ từ đối tác quảng cáo",
      "Doanh nghiệp trả tiền hoa hồng cho đối tác (publisher) khi họ giới thiệu được khách hàng thực hiện mua hàng thành công qua liên kết giới thiệu",
      "Doanh nghiệp trả lương cố định hằng tháng cho nhân viên tiếp thị"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Affiliate Marketing trả hoa hồng cho đối tác (publisher) khi khách hàng mua hàng thành công thông qua đường liên kết giới thiệu của họ."
  },
  {
    "id": "tm475",
    "question": "Chỉ số CTR (Click-Through Rate - Tỷ lệ nhấp chuột) trong quảng cáo trực tuyến được tính toán theo công thức nào?",
    "options": [
      "(Tổng doanh thu / Tổng chi phí marketing) x 100%",
      "(Số người mua hàng / Tổng số lượt truy cập website) x 100%",
      "(Tổng số chi phí quảng cáo / Tổng số đơn hàng) x 100%",
      "(Tổng số lượt nhấp chuột vào quảng cáo / Tổng số lượt hiển thị quảng cáo) x 100%"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "CTR (Click-Through Rate) = (Tổng số lượt nhấp chuột / Tổng số lượt hiển thị quảng cáo) × 100%."
  },
  {
    "id": "tm476",
    "question": "Mục tiêu cốt lõi của Marketing điện tử và Marketing truyền thống có điểm đồng nhất nào sau đây?",
    "options": [
      "Đều loại bỏ hoàn toàn các kênh phân phối trung gian trong chuỗi cung ứng",
      "Đều sử dụng hạ tầng mạng Internet và công nghệ số để tiếp cận khách hàng",
      "Đều hướng tới đối tượng trung tâm là khách hàng nhằm đạt các mục tiêu doanh số, lợi nhuận và thị phần",
      "Đều tập trung triển khai các chiến lược tiếp thị đẩy trên truyền hình và báo in"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cả Marketing điện tử và Marketing truyền thống đều có mục tiêu cốt lõi hướng tới khách hàng nhằm đạt doanh số, lợi nhuận và thị phần."
  },
  {
    "id": "tm477",
    "question": "Trong tiếp thị qua email (Email Marketing), cơ chế \"Opt-in\" được hiểu là gì?",
    "options": [
      "Doanh nghiệp tự do thu thập email trên mạng và gửi quảng cáo hàng loạt",
      "Khách hàng gửi thư khiếu nại về chất lượng dịch vụ",
      "Người nhận chủ động đăng ký và chấp thuận cho phép doanh nghiệp gửi email thông tin/quảng cáo",
      "Việc doanh nghiệp tự động trừ tiền trong tài khoản của khách hàng sau khi gửi email"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Opt-in trong Email Marketing nghĩa là người nhận chủ động đăng ký và đồng ý cho phép doanh nghiệp gửi email thông tin/quảng cáo."
  },
  {
    "id": "tm478",
    "question": "Trong mô hình 4C của E-Marketing, yếu tố \"Cost to the Customer\" (C2) được sử dụng để thay thế cho chữ P nào trong mô hình 4P truyền thống?",
    "options": [
      "Promotion (Xúc tiến)",
      "Product (Sản phẩm)",
      "Place (Phân phối)",
      "Price (Giá cả)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trong mô hình 4C, Cost to the Customer (C2 — Chi phí của khách hàng) thay thế cho chữ P 'Price' (Giá cả) trong 4P."
  },
  {
    "id": "tm479",
    "question": "Trong tiếp thị qua công cụ tìm kiếm (SEM - Search Engine Marketing), hai hợp phần quan trọng nhất cấu thành nên SEM là gì?",
    "options": [
      "Bán hàng qua tivi và Bán hàng qua đài phát thanh",
      "Email spam và Quảng cáo tờ rơi",
      "Tiếp thị nội bộ và Tiếp thị quan hệ công chúng",
      "SEO (Tối ưu hóa công cụ tìm kiếm tự nhiên) và PPC (Quảng cáo trả phí theo lượt nhấp)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "marketing",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "SEM (Search Engine Marketing) gồm 2 hợp phần cốt lõi: SEO (tối ưu tìm kiếm tự nhiên) và PPC (quảng cáo trả phí theo lượt nhấp)."
  },
  {
    "id": "tm480",
    "question": "Để bảo vệ thông tin thanh toán trực tuyến, cần làm gì?",
    "options": [
      "Chỉ sử dụng kết nối Wi-Fi công cộng để thanh toán",
      "Không chia sẻ thông tin thẻ tín dụng với bên thứ ba không đáng tin cậy",
      "Gửi thông tin thẻ qua email",
      "Lưu mật khẩu thẻ ngân hàng trên trình duyệt"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nguyên tắc cơ bản để bảo vệ thông tin thanh toán trực tuyến là tuyệt đối không chia sẻ thông tin thẻ tín dụng cho bên thứ ba không đáng tin cậy."
  },
  {
    "id": "tm481",
    "question": "Một doanh nghiệp thương mại điện tử có trách nhiệm gì trong việc bảo vệ khách hàng?",
    "options": [
      "Cung cấp môi trường mua sắm an toàn",
      "Đảm bảo thông tin khách hàng không bị đánh cắp",
      "Tuân thủ các quy định về bảo mật và thanh toán điện tử",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Doanh nghiệp TMĐT có trách nhiệm tạo môi trường mua sắm an toàn, bảo vệ dữ liệu khách hàng và tuân thủ quy định bảo mật thanh toán."
  },
  {
    "id": "tm482",
    "question": "Phương thức tấn công mạng phổ biến nhất trong thương mại điện tử là gì?",
    "options": [
      "SQL Injection",
      "DDoS (Tấn công từ chối dịch vụ)",
      "Phishing (Lừa đảo trực tuyến)",
      "Tất cả các đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "SQL Injection, DDoS và Phishing đều là những phương thức tấn công mạng phổ biến nhất nhắm vào hệ thống và người dùng TMĐT."
  },
  {
    "id": "tm483",
    "question": "Lừa đảo trực tuyến (phishing) thường sử dụng phương thức nào?",
    "options": [
      "Gửi email giả mạo để lừa người dùng cung cấp thông tin cá nhân",
      "Tấn công từ chối dịch vụ (DDoS)",
      "Hack trực tiếp vào tài khoản ngân hàng",
      "Tạo virus để đánh cắp thông tin"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Phishing (Lừa đảo trực tuyến) thường dùng email/tin nhắn hoặc trang web giả mạo tổ chức uy tín để lừa người dùng cung cấp thông tin nhạy cảm."
  },
  {
    "id": "tm484",
    "question": "Hình thức thanh toán nào được coi là an toàn nhất trong thương mại điện tử?",
    "options": [
      "Thanh toán bằng tiền mặt khi nhận hàng",
      "Cung cấp thông tin thẻ qua email",
      "Chuyển khoản ngân hàng với xác thực hai lớp",
      "Nhập thông tin thẻ trên website không có chứng chỉ SSL"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chuyển khoản ngân hàng có xác thực hai lớp (2FA/OTP) đảm bảo mức độ an toàn cao hơn so với gửi thẻ qua email hay nhập trên web không có SSL."
  },
  {
    "id": "tm485",
    "question": "Giao thức SET (Secure Electronic Transaction) trong thanh toán thương mại điện tử được phát triển bởi các tổ chức thẻ quốc tế hàng đầu nào?",
    "options": [
      "Visa và MasterCard",
      "American Express và Discover",
      "PayPal và 2CheckOut",
      "Western Union và MoneyGram"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Giao thức thanh toán điện tử an toàn SET (Secure Electronic Transaction) do Visa và MasterCard đồng phát triển."
  },
  {
    "id": "tm486",
    "question": "Bản chất của cuộc tấn công từ chối dịch vụ phân tán (DDoS - Distributed Denial of Service) vào các website thương mại điện tử là gì?",
    "options": [
      "Mạo danh email của giám đốc để yêu cầu kế toán chuyển tiền cho đối tác",
      "Sao chép toàn bộ cơ sở dữ liệu khách hàng và bán cho đối thủ cạnh tranh",
      "Đánh cắp mật khẩu đăng nhập của người quản trị website để thay đổi giao diện",
      "Huy động mạng lưới máy tính ma (botnet) gửi đồng loạt hàng loạt gói tin yêu cầu xử lý khiến hệ thống bị quá tải và ngưng trệ"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "DDoS huy động mạng máy tính ma (botnet) gửi đồng loạt lượng lớn yêu cầu khiến máy chủ/băng thông quá tải và ngưng phục vụ người dùng thật."
  },
  {
    "id": "tm487",
    "question": "Doanh nghiệp thương mại điện tử X muốn kết nối các chi nhánh và đối tác B2B truy cập an toàn vào hệ thống dữ liệu nội bộ qua mạng Internet công cộng với chi phí tiết kiệm hơn thuê đường truyền riêng. Doanh nghiệp X nên lựa chọn giải pháp hạ tầng nào?",
    "options": [
      "Mạng xã hội công cộng",
      "Mạng riêng ảo (VPN - Virtual Private Network)",
      "Kết nối quay số Modem truyền thống (Dial-up)",
      "Cổng thông tin quảng cáo banner"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Mạng riêng ảo (VPN) tạo đường hầm mã hóa an toàn qua Internet công cộng, kết nối chi nhánh và đối tác B2B tiết kiệm hơn thuê kênh riêng."
  },
  {
    "id": "tm488",
    "question": "Theo nguyên lý của phương pháp mã hóa khóa công khai (PKI / Mã hóa bất đối xứng), cặp khóa được sử dụng trong quá trình mã hóa và giải mã có đặc điểm gì?",
    "options": [
      "Sử dụng hai khóa hoàn toàn độc lập và không có mối quan hệ toán học nào với nhau",
      "Sử dụng một cặp khóa gồm khóa công khai để mã hóa và khóa bí mật tương ứng của chủ thể để giải mã",
      "Chỉ sử dụng duy nhất một khóa dùng chung cho cả hai quá trình mã hóa và giải mã",
      "Sử dụng mã PIN ngẫu nhiên do ngân hàng gửi qua tin nhắn SMS cho mỗi lần giao dịch"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "PKI / mã hóa bất đối xứng dùng cặp khóa liên kết toán học: khóa công khai (public key) để mã hóa và khóa bí mật (private key) tương ứng để giải mã."
  },
  {
    "id": "tm489",
    "question": "Điểm khác biệt cốt lõi về cơ chế bảo mật thông tin thẻ tín dụng giữa giao thức SET và giao thức SSL là gì?",
    "options": [
      "SET đảm bảo thông tin thẻ được chuyển thẳng tới cổng thanh toán/ngân hàng mà người bán không thể xem hay lưu trữ, còn SSL chỉ mã hóa đường truyền tới máy chủ người bán",
      "SSL chỉ hoạt động trên mạng nội bộ LAN, còn SET hoạt động trên toàn mạng Internet",
      "SET miễn phí hoàn toàn dịch vụ cho doanh nghiệp, còn SSL bắt buộc thu phí theo từng giao dịch",
      "SSL yêu cầu sử dụng thẻ thông minh có gắn chip, còn SET chỉ áp dụng cho thẻ từ truyền thống"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "SET tách biệt thông tin đặt hàng và thông tin thẻ (chữ ký kép) nên người bán không thấy số thẻ; còn SSL chỉ mã hóa đường truyền từ trình duyệt tới máy chủ người bán."
  },
  {
    "id": "tm490",
    "question": "Nguyên nhân chính dẫn đến mất an toàn trong thương mại điện tử là gì?",
    "options": [
      "Thiếu bảo mật thông tin",
      "Không có nhiều sản phẩm đa dạng",
      "Hệ thống thanh toán chậm",
      "Dịch vụ khách hàng kém"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Thiếu bảo mật thông tin là nguyên nhân cốt lõi dẫn đến mất an toàn, rò rỉ dữ liệu và gian lận trong TMĐT."
  },
  {
    "id": "tm491",
    "question": "Chứng chỉ SSL (Secure Sockets Layer) có vai trò gì?",
    "options": [
      "Giảm chi phí vận hành website",
      "Mã hóa dữ liệu truyền giữa người dùng và máy chủ",
      "Giúp trang web hiển thị quảng cáo tốt hơn",
      "Tăng tốc độ tải trang"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chứng chỉ SSL/TLS giúp xác thực máy chủ và mã hóa toàn bộ dữ liệu truyền tải giữa trình duyệt người dùng và máy chủ website."
  },
  {
    "id": "tm492",
    "question": "Luật An ninh mạng của Việt Nam quy định gì về bảo vệ dữ liệu cá nhân?",
    "options": [
      "Khách hàng phải tự bảo vệ thông tin cá nhân, doanh nghiệp không chịu trách nhiệm",
      "Doanh nghiệp phải có trách nhiệm bảo vệ thông tin cá nhân của khách hàng",
      "Không có quy định nào về bảo vệ dữ liệu cá nhân",
      "Dữ liệu cá nhân có thể được bán công khai nếu khách hàng đồng ý"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "phap-luat",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Luật An ninh mạng Việt Nam quy định doanh nghiệp cung cấp dịch vụ trên không gian mạng có trách nhiệm bảo vệ thông tin cá nhân của khách hàng."
  },
  {
    "id": "tm493",
    "question": "An toàn trong thương mại điện tử là gì?",
    "options": [
      "Đảm bảo giao dịch trực tuyến không bị tấn công hoặc lừa đảo",
      "Chỉ áp dụng cho doanh nghiệp lớn",
      "Chỉ liên quan đến bảo vệ dữ liệu cá nhân",
      "Bảo vệ cửa hàng vật lý khỏi trộm cắp"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "An toàn trong TMĐT là đảm bảo các giao dịch và hệ thống trực tuyến vận hành tin cậy, không bị tấn công, đánh cắp dữ liệu hay lừa đảo."
  },
  {
    "id": "tm494",
    "question": "Yếu tố nào quan trọng nhất trong bảo mật thương mại điện tử?",
    "options": [
      "Giao diện thân thiện",
      "Tốc độ tải trang",
      "Xác thực, mã hóa và bảo vệ dữ liệu",
      "Quảng cáo hiệu quả"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Ba trụ cột quan trọng nhất của bảo mật TMĐT là xác thực (authentication), mã hóa (encryption) và bảo vệ toàn vẹn/bí mật dữ liệu."
  },
  {
    "id": "tm495",
    "question": "Giao thức SSL (Secure Socket Layer) được ứng dụng phổ biến trong thương mại điện tử nhằm mục đích bảo mật nào sau đây?",
    "options": [
      "Tăng tốc độ đường truyền Internet của người dùng lên gấp đôi",
      "Tự động thanh toán hóa đơn điện nước hàng tháng cho khách hàng",
      "Kiểm tra chất lượng và nguồn gốc xuất xứ của hàng hóa hữu hình",
      "Xác thực và mã hóa thông điệp dữ liệu truyền giữa trình duyệt của người mua và máy chủ của người bán"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Giao thức SSL giúp xác thực máy chủ và mã hóa thông điệp dữ liệu truyền giữa trình duyệt người mua và máy chủ người bán (HTTPS)."
  },
  {
    "id": "tm496",
    "question": "Một website bán hàng trực tuyến bị tin tặc liên tục truy cập trái phép từ các địa chỉ IP lạ bên ngoài để thăm dò lỗ hổng cơ sở dữ liệu. Thiết bị hoặc phần mềm nào đóng vai trò hàng rào bảo vệ kiểm soát toàn bộ luồng thông tin ra/vào mạng nội bộ?",
    "options": [
      "Phần mềm soạn thảo văn bản",
      "Công cụ tìm kiếm (Search Engine)",
      "Bộ cân bằng tải (Load Balancer)",
      "Tường lửa (Firewall)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tường lửa (Firewall) đóng vai trò hàng rào kiểm soát, lọc các luồng lưu lượng mạng ra/vào để ngăn chặn truy cập trái phép từ bên ngoài."
  },
  {
    "id": "tm497",
    "question": "Khi nhận được email từ ngân hàng yêu cầu cung cấp thông tin tài khoản, bạn nên làm gì?",
    "options": [
      "Xóa email ngay lập tức mà không cần kiểm tra",
      "Chia sẻ email đó với bạn bè để cảnh báo",
      "Kiểm tra lại địa chỉ email gửi đến và liên hệ trực tiếp với ngân hàng",
      "Nhập ngay thông tin theo hướng dẫn để tránh mất tài khoản"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khi nhận email đáng ngờ từ ngân hàng yêu cầu cung cấp thông tin, cần kiểm tra kỹ địa chỉ người gửi và liên hệ trực tiếp tổng đài/kênh chính thức của ngân hàng."
  },
  {
    "id": "tm498",
    "question": "Công nghệ xác thực hai yếu tố (2FA) giúp bảo mật như thế nào?",
    "options": [
      "Giảm tốc độ đăng nhập tài khoản",
      "Yêu cầu người dùng nhập mật khẩu hai lần",
      "Chỉ áp dụng cho hệ thống ngân hàng",
      "Cung cấp một lớp bảo vệ bổ sung bằng mã OTP hoặc sinh trắc học"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Xác thực hai yếu tố (2FA) bổ sung lớp bảo vệ thứ hai (mã OTP, ứng dụng xác thực hoặc sinh trắc học) bên cạnh mật khẩu truyền thống."
  },
  {
    "id": "tm499",
    "question": "Tấn công DDoS có thể gây ra hậu quả gì?",
    "options": [
      "Giảm tốc độ xử lý đơn hàng",
      "Website bị quá tải và ngừng hoạt động",
      "Đánh cắp thông tin cá nhân của khách hàng",
      "Tăng doanh số bán hàng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Hậu quả trực tiếp của tấn công DDoS là làm cạn kiệt tài nguyên, khiến website bị quá tải và ngừng hoạt động (mất tính sẵn sàng)."
  },
  {
    "id": "tm500",
    "question": "Hình thức tấn công Phishing (\"Kẻ giả mạo\") vào các khách hàng mua sắm trực tuyến và ngân hàng điện tử được thực hiện bằng thủ đoạn chính nào?",
    "options": [
      "Đột nhập trực tiếp vào kho hàng hữu hình của doanh nghiệp để lấy trộm hàng hóa",
      "Gửi hàng loạt tập tin dung lượng lớn làm tràn bộ nhớ ổ cứng của máy tính cá nhân",
      "Cắt đứt cáp quang biển để làm gián đoạn kết nối Internet toàn khu vực",
      "Gửi email, tin nhắn pop-up hoặc tạo trang web giả mạo tổ chức uy tín để lừa người dùng cung cấp thông tin tài khoản và thẻ nhạy cảm"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "an-ninh",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Phishing sử dụng email, tin nhắn pop-up hoặc website giả mạo thương hiệu uy tín nhằm đánh lừa người dùng nhập thông tin tài khoản, mật khẩu và thẻ."
  },
  {
    "id": "tm501",
    "question": "Trang web giúp mọi người xem tìm hiểu chung về website và giới thiệu về website được gọi là gì?",
    "options": [
      "Trang giao dịch",
      "Trang nội dung",
      "Trang chủ",
      "Trang trợ giúp"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trang chủ (Home page) là trang mở đầu giúp khách truy cập tìm hiểu tổng quan và giới thiệu về website/doanh nghiệp."
  },
  {
    "id": "tm502",
    "question": "Sự khác biệt lớn nhất giữa một kế hoạch kinh doanh truyền thống và kế hoạch kinh doanh điện tử là gì",
    "options": [
      "Nhận thức được các quy tắc truyền thống không thể ứng dụng được khi kinh doanh trên mạng internet - understand that traditional rules do not apply when doing business on the internet.",
      "Hiểu được mọi mặt về công nghệ cần thiết để triển khai một dự án - understand all aspects of the technology required to implement the plan.",
      "Nhận thức được kinh doanh trong môi trường internet là kinh doanh trong một môi trường kinh doanh đặc thù - understand that the internet is an unique sales channel.",
      "Phát triển một kế hoạch kinh doanh kéo dài ít nhất là 20 năm - develop a plan that spans at least twenty years."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo Turban, điểm khác biệt lớn nhất của kế hoạch kinh doanh điện tử là nhận thức Internet là một kênh bán hàng/môi trường kinh doanh đặc thù."
  },
  {
    "id": "tm503",
    "question": "Tất cả các dịch vụ nhằm đảm bảo khách hàng nhận được sản phẩm mà họ đặt mua qua mạng trong thời gian đã cam kết được gọi là gì?",
    "options": [
      "Thực hiện đơn hàng - order fulfillment.",
      "back-office operations.",
      "Vận tải - transport.",
      "logistics."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Thực hiện đơn hàng (Order fulfillment) bao gồm toàn bộ các dịch vụ đảm bảo khách hàng nhận đúng sản phẩm đặt mua trong thời gian đã cam kết."
  },
  {
    "id": "tm504",
    "question": "Theo thống kê chung, tương quan giữa chi phí xây dựng và lắp đặt một hệ thống thương mại điện tử và chi phí vận hành và duy trì hệ thống có đặc điểm gì?",
    "options": [
      "Chi phí xây dựng và lắp đặt một hệ thống thương mại điện tử nhỏ hơn chi phí vận hành và duy trì hệ thống - It costs much more to operate and maintain an EC system than to build and install it.",
      "Chi phí xây dựng và lắp đặt một hệ thống thương mại điện tử tương đương chi phí vận hành và duy trì hệ thống - It costs about as much time, effort, and money to operate and maintain as to build and install a system.",
      "Không có một mối quan hệ tổng thể nào giữa chi phí xây dựng và lắp đặt một hệ thống thương mại điện tử và chi phí vận hành và duy trì hệ thống - There is no general relationship between the cost of building and installing an EC system and the cost of operating and maintaining it.",
      "Chi phí xây dựng và lắp đặt một hệ thống thương mại điện tử lớn hơn chi phí vận hành và duy trì hệ thống - It costs much more to build and install an EC system than to operate and maintain it."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo thống kê trong giáo trình Turban, chi phí vận hành và duy trì một hệ thống TMĐT lớn hơn nhiều so với chi phí xây dựng và lắp đặt ban đầu."
  },
  {
    "id": "tm505",
    "question": "Việc xây dựng website nội bộ có những lợi ích sau, NGOẠI TRỪ:",
    "options": [
      "Cho phép công ty sử dụng chuyên gia nội bộ",
      "Cho phép công ty mở rộng tầm kiểm soát hơn trong quy trình và các trang web đã hoàn thành",
      "Cho phép công ty bảo hộ công nghệ độc quyền",
      "Cung cấp tốc độ nhanh nhất ra thị trường"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tự xây dựng website nội bộ (Insourcing) mất nhiều thời gian nên KHÔNG mang lại tốc độ nhanh nhất ra thị trường."
  },
  {
    "id": "tm506",
    "question": "Khi lập một dự án Thương mại điện tử, người lập dự án đầu tiên phải quan tâm đến những vấn đề nào?",
    "options": [
      "Chi phí để triển khai dự án - the cost of implementing the project.",
      "Các nguồn lực về công nghệ hiện có có thể sử dụng cho dự án - the existing computer resources available for the project.",
      "Vạch sẵn khung thời gian để triển khai và hoàn thành dự án - a time line for completion and implementation.",
      "Xem xét mức độ phù hợp của dự án thương mại điện tử với chiến lược tổng thể của doanh nghiệp - how the ec project aligns with the organization’s overall business plans and processes."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khi lập dự án TMĐT, bước quan tâm đầu tiên là xem xét mức độ phù hợp của dự án với chiến lược và quy trình kinh doanh tổng thể của doanh nghiệp."
  },
  {
    "id": "tm507",
    "question": "Một công ty, đại học, hoặc một tổ chức phi lợi nhuận hỗ trợ các doanh nghiệp tiềm năng trong giai đoạn đầu xây dựng và phát triển được gọi là gì?",
    "options": [
      "Lồng ấp - incubator",
      "Doanh nhân - entrepreneur",
      "Nhà đầu tư mạo hiểm - venture capitalist.",
      "Nhà đầu tư thiên thần - angel investor."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Vườn ươm/Lồng ấp doanh nghiệp (Incubator) là công ty, trường đại học hoặc tổ chức phi lợi nhuận hỗ trợ startup trong giai đoạn đầu khởi nghiệp."
  },
  {
    "id": "tm508",
    "question": "Kỹ thuật phát triển các ứng dụng thương mại điện tử nào theo đó các ứng dụng được triển khai đồng bộ và tương thích với hệ thống của các đối tác?",
    "options": [
      "Tích hợp ứng dụng doanh nghiệp",
      "Outsourcing",
      "Leasing",
      "Insourcing"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tích hợp ứng dụng doanh nghiệp (EAI) giúp triển khai các ứng dụng đồng bộ và tương thích liền mạch với hệ thống nội bộ và hệ thống đối tác."
  },
  {
    "id": "tm509",
    "question": "Trong quá trình giao dịch điện tử, website bán hàng sử dụng các thông tin về sản phẩm, dịch vụ liên quan để đưa ra các chào bán cho khách hàng. Quá trình này được gọi là:",
    "options": [
      "Bình luận - comment.",
      "Xúc tiến - promotion.",
      "Bán sản phẩm dịch vụ liên quan - cross selling.",
      "Bán thêm các sản phẩm dịch vụ khác - up selling."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cross-selling (Bán chéo) là gợi ý thêm các sản phẩm, dịch vụ có liên quan bổ trợ cho sản phẩm khách hàng đang mua."
  },
  {
    "id": "tm510",
    "question": "Bước đầu tiên trong xây dựng dự án Thương mại điện tử là gì?",
    "options": [
      "Lựa chọn một phương án phát triển - select a development option.",
      "Cài đặt, kiểm tra, kết nối, và triển khai các ứng dụng - install, test, connect, and deploy the application.",
      "Thiết kế cấu trúc kinh doanh thương mại điện tử - create the ec architecture.",
      "Xác định, đánh giá và lập kế hoạch xây dựng hệ thống thương mại điện tử - identify, justify, and plan the ec system."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Bước đầu tiên trong quy trình xây dựng dự án TMĐT là xác định, đánh giá tính khả thi và lập kế hoạch xây dựng hệ thống (Identify, justify, and plan)."
  },
  {
    "id": "tm511",
    "question": "Các trang web cung cấp thông tin về sản phẩm, dịch vụ, thông tin trong quá trình mua sắm, thông tin sau khi mua và dịch vụ sau bán được gọi là gì?",
    "options": [
      "Trang nội dung",
      "Trang giao dịch",
      "Trang chủ",
      "Trang trợ giúp"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trang nội dung (Content page) cung cấp thông tin chi tiết về sản phẩm, dịch vụ, hướng dẫn mua sắm và thông tin sau bán hàng."
  },
  {
    "id": "tm512",
    "question": "Một website với mục đích chính là cung cấp thông tin về doanh nghiệp và sản phẩm, dịch vụ được gọi là gì?",
    "options": [
      "Trang web cho phép giao dịch - transactional site.",
      "Trang web nhằm thu hút khách hàng - attractor.",
      "Trang web cung cấp thông tin - informational site.",
      "Trang web tương tác - interactive site."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Informational site (Trang web cung cấp thông tin) có mục đích chính là giới thiệu về doanh nghiệp và danh mục sản phẩm, dịch vụ."
  },
  {
    "id": "tm513",
    "question": "Một nhà sản xuất lớn có tám nhà máy tại một số địa điểm khác nhau. Công ty có website giới thiệu từng nhà máy trên 10 năm nay, tại đó có thông tin đầy đủ về tên, địa chỉ, điện thoại, email liên hệ cho từng nhà máy. Những thông tin này không thay đổi từ khi website được xây dựng và công ty không có nhu cầu thay đổi các thông tin này. Đây là ví dụ về:",
    "options": [
      "Nội dung động - dynamic content.",
      "Nội dung tĩnh - static content.",
      "Nội dung đặc biệt - premium content.",
      "Nội dung tối ưu - optimized content."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Thông tin ít hoặc không thay đổi suốt nhiều năm (tên, địa chỉ, email nhà máy) là ví dụ điển hình về nội dung tĩnh (Static content)."
  },
  {
    "id": "tm514",
    "question": "Trong quá trình chuyển đổi từ thương mại truyền thống sang thương mại điện tử, vấn đề nào sau đây thường xảy ra?",
    "options": [
      "Sẽ có sự thay đổi về hình thức bên ngoài, tuy nhiên có rất ít thay đổi trong quá trình triển khai hay trong quyết định đầu tư vào cơ sở hạ tầng - there is a change in outlook, but rarely a change in procedures or investment in infrastructure.",
      "Sẽ có sự thay đổi ngày càng nhiều về cách thức triển khai các hoạt động của doanh nghiệp - there are incremental changes to the ways things have always been done.",
      "Sự thay đổi có thể chỉ ảnh hưởng đến một hoặc một số các phòng ban chức năng của doanh nghiệp - the change may affect only one or a few of the functional areas of the business.",
      "Hầu hết mọi hoạt động của doanh nghiệp đều có thể phải thay đổi và cách thức làm truyền thống sẽ phải dẹp bỏ - there is always a sharp break with the past and every aspect of the business will probably change."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo giáo trình Turban, khi chuyển đổi sang TMĐT, sự thay đổi có thể chỉ ảnh hưởng trước hết đến một hoặc một số phòng ban chức năng của doanh nghiệp."
  },
  {
    "id": "tm515",
    "question": "Khi triển khai một dự án thương mại điện tử, việc chạy thử để đảm bảo các module trong toàn bộ dự án hoạt động phối hợp tốt với nhau gọi là gì?",
    "options": [
      "Kiểm tra khả năng tương tác - integration testing.",
      "Kiểm tra khả năng sử dụng - usability testing.",
      "Kiểm tra kết quả - acceptance testing.",
      "Kiểm tra khả năng hoạt động - performance testing."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Kiểm thử tích hợp (Integration testing) chạy thử để đảm bảo các module trong toàn hệ thống phối hợp hoạt động chính xác với nhau."
  },
  {
    "id": "tm516",
    "question": "Vai trò của 3PL trong logistics đối với các công ty thương mại điện tử có đặc điểm gì?",
    "options": [
      "Rất quan trọng lúc trong giai đoạn khởi đầu của các doanh nghiệp, nhưng nhiều doanh nghiệp thương mại điện tử lớn hiện nay đang tự triển khai hệ thống logistics nội bộ - crucial at start-up, but many large e-commerce companies are now developing internal logistical components.",
      "Tất cả các dịch vụ logistics phục vụ cho các công ty kinh doanh trực tuyến phải do các bên thứ ba cung cấp- all logistics services for online companies must be provided by 3PL suppliers.",
      "Các doanh nghiệp thương mại điện tử phối hợp với các bên thứ ba để thực hiện các hoạt động logistics - 3PL suppliers coordinate internal and external logistics functions in e-commerce companies",
      "Các doanh nghiệp thương mại điện tử ít khi sử dụng các bên thứ ba - 3PL suppliers are rarely used by e-commerce companies."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nhà cung cấp logistics bên thứ ba (3PL) rất quan trọng khi doanh nghiệp TMĐT mới khởi nghiệp, nhưng nhiều hãng lớn sau đó tự xây dựng hạ tầng logistics nội bộ."
  },
  {
    "id": "tm517",
    "question": "Đối với những ứng dụng thương mại điện tử cần triển khai nhanh chóng, mất nhiều chi phí xây dựng và duy trì, vận hành hệ thống, lựa chọn nào sau đây là phù hợp nhất?",
    "options": [
      "Leasing",
      "Outsourcing",
      "Insourcing",
      "Tích hợp ứng dụng doanh nghiệp"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Thuê dịch vụ (Leasing) là lựa chọn phù hợp nhất khi cần triển khai nhanh mà chi phí tự xây dựng và duy trì hệ thống quá cao."
  },
  {
    "id": "tm518",
    "question": "Mức độ thuận tiện của hệ thống nhằm giúp người dùng trung bình có thể sử dụng được dễ dàng được gọi là gì?",
    "options": [
      "Flexibility",
      "User friendliness",
      "Technological evolution.",
      "Information requirements."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "User friendliness (Tính thân thiện với người dùng) đo mức độ dễ sử dụng của hệ thống đối với người dùng trung bình."
  },
  {
    "id": "tm519",
    "question": "Ngược với giao dịch thương mại truyền thống theo kiểu đẩy-push, giao dịch thương mại điện tử thường theo kiểu kéo-pull và có đặc điểm là:",
    "options": [
      "Bắt đầu với việc tiến hành sản xuất sản phẩm để lưu kho - begin with manufacturing a product which is shipped to inventory",
      "Khởi đầu với một đơn hàng - begins with an order.",
      "Có số lượng hàng thành phẩm lưu kho lớn hơn - has a much larger finished goods inventory level.",
      "Xây dựng kho hàng mà không cần quan tâm đến nhu cầu tiềm năng - builds inventory without regard for potential demand."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khác với mô hình đẩy (Push — sản xuất trước lưu kho), giao dịch TMĐT thường theo mô hình kéo (Pull — khởi đầu từ một đơn đặt hàng cụ thể)."
  },
  {
    "id": "tm520",
    "question": "Chiến lược thực hiện đơn hàng theo đó các linh kiện, bộ phận cấu thành sản phẩm được tập hợp từ nhiều hơn hai địa điểm được gọi là gì?",
    "options": [
      "Giao hàng tập trung - leveraged shipments.",
      "Trì hoãn thực hiện đơn hàng - order postponement",
      "Merge-in-transit.",
      "Kho hàng lưu động - a rolling warehouse."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Merge-in-transit là chiến lược tập hợp các linh kiện/bộ phận của một đơn hàng từ nhiều hơn hai địa điểm trên đường vận chuyển rồi giao gộp cho khách."
  },
  {
    "id": "tm521",
    "question": "1 portal đóng vai trò cổng kết nối đến các portal và web khác của công ty đc gọi là?",
    "options": [
      "Cổng cung cấp sản phẩm tự phục vụ",
      "Cổng thông tin nội bộ",
      "Cổng thông tin doanh nghiệp",
      "Cổng thông tin cá nhân"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cổng thông tin doanh nghiệp (Corporate/Enterprise Portal) đóng vai trò cửa ngõ kết nối tập trung tới các portal và website khác của công ty."
  },
  {
    "id": "tm522",
    "question": "Một công ty lưu trữ website cung cấp nhiều dịch vụ lưu trữ khác nhau cho các loại hình doanh nghiệp khác nhau được gọi là gì?",
    "options": [
      "Pure web hosting service.",
      "Isp hosting.",
      "Self-hosting.",
      "A storebuilder."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Pure web hosting service là công ty chuyên cung cấp đa dạng gói dịch vụ lưu trữ website cho nhiều loại hình doanh nghiệp."
  },
  {
    "id": "tm523",
    "question": "Một module của website cho phép khách truy cập và giao tiếp trực tuyến đồng thời với nhau được gọi là:",
    "options": [
      "Chat group",
      "Diễn đàn thảo luận điện tử",
      "Danh sách thảo luận qua email",
      "Danh sách chung"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Chat group cho phép nhiều khách truy cập giao tiếp trực tuyến đồng thời theo thời gian thực."
  },
  {
    "id": "tm524",
    "question": "Trang web giúp khách hàng trong quá trình mua hàng được gọi là gì?",
    "options": [
      "Trang trợ giúp",
      "Trang nội dung",
      "Trang giao dịch",
      "Trang chủ"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trang giao dịch (Transaction page) là trang hỗ trợ khách hàng thực hiện các thao tác đặt hàng, giỏ hàng và thanh toán mua hàng."
  },
  {
    "id": "tm525",
    "question": "Những nội dung trên website cho phép truy cập miễn phí hoặc tự do được gọi là gì?",
    "options": [
      "Thông tin đặc biệt - premium content.",
      "Thông tin thương mại - commodity content.",
      "Thông tin nội bộ - local content.",
      "Thông tin dành cho thành viên - member content."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Commodity content (Thông tin thương mại phổ thông) là loại nội dung được cung cấp miễn phí, cho phép truy cập tự do trên website."
  },
  {
    "id": "tm526",
    "question": "Trong một cửa hàng trực tuyến B2C, chức năng cung cấp cho khách hàng thông tin về sản phẩm qua các phần mềm duyệt web gọi là gì?",
    "options": [
      "Chức năng đặt hàng trực tuyến - order entry function.",
      "Chức năng thực hiện đơn hàng - order fulfillment function.",
      "Chức năng giới thiệu sản phẩm - product presentation function",
      "Chức năng thanh toán trực tuyến - electronic payment function."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Product presentation function (Chức năng giới thiệu sản phẩm) cung cấp thông tin, hình ảnh, mô tả sản phẩm cho khách hàng qua trình duyệt web."
  },
  {
    "id": "tm527",
    "question": "Việc lưu trữ website, theo đó các doanh nghiệp mua phần cứng, phần mềm, tuyển dụng nhân sự và đường truyền để lưu trữ các website của mình được gọi là gì?",
    "options": [
      "Using a storebuilder.",
      "Mirror hosting.",
      "ISP hosting.",
      "Self-hosting."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Self-hosting là việc doanh nghiệp tự mua phần cứng, phần mềm, đường truyền và thuê nhân sự vận hành máy chủ lưu trữ website của riêng mình."
  },
  {
    "id": "tm528",
    "question": "Dr. Tang đặt mua một chiếc laptop tại Denn Computer qua website của công ty. Công ty xác nhận đơn hàng sau 10 phút và hạn giao hàng là 3 ngày. Mỗi ngày sau đó, Denn đều gửi cho Dr. Tang email thông báo về tình hình lắp ráp chiếc laptop theo yêu cầu đó. Khi hàng bắt đầu giao, Dr. Tang nhận được một email thông báo thời gian bắt đầu giao hàng. Đây là ví dụ về:",
    "options": [
      "Giao hàng - purchase dispatch.",
      "Hỗ trợ trước khi mua hàng - pre-purchase support.",
      "Hỗ trợ sau khi mua - postpurchase support.",
      "Hỗ trợ khách hàng trong suốt quá trình mua hàng - customer support during purchase."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Việc xác nhận đơn hàng, cập nhật tiến độ lắp ráp và báo thời điểm giao hàng sau khi Dr. Tang đã đặt mua là hỗ trợ sau khi mua (Postpurchase support)."
  },
  {
    "id": "tm529",
    "question": "Khi đánh giá một gói ứng dụng thương mại điện tử, khả năng thu thập, lưu trữ, truy xuất thông tin và cấu trúc cơ sở dữ liệu của hệ thống đó cần được tiến hành cẩn thận. Quá trình đánh giá này gọi là gì?",
    "options": [
      "Flexibility.",
      "User friendliness.",
      "Technological evolution.",
      "Information requirements"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Information requirements (Yêu cầu thông tin) đánh giá khả năng thu thập, lưu trữ, truy xuất dữ liệu và cấu trúc cơ sở dữ liệu của gói ứng dụng TMĐT."
  },
  {
    "id": "tm530",
    "question": "Việc website và các trang web trên đó được sắp xếp, đặt tên, liên kết để hỗ trợ quá trình xem và duyệt web hay tìm kiếm được gọi là gì?",
    "options": [
      "The web format",
      "Cấu trúc thông tin",
      "The web template",
      "Thiết kế website"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cấu trúc thông tin (Information architecture) là cách sắp xếp, đặt tên và liên kết các trang web giúp người dùng duyệt và tìm kiếm dễ dàng."
  },
  {
    "id": "tm531",
    "question": "Theo một số nghiên cứu, khách hàng cần có khả năng trở về trang chủ của website với điều kiện nào sau đây?",
    "options": [
      "Chỉ với một cái nhấp chuột",
      "Hơn 3 cái nhấp chuột",
      "Trong vòng 10 phút hoặc kém hơn",
      "Không cần nhấp chuột"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo nghiên cứu khả năng sử dụng (usability), người dùng cần quay về trang chủ chỉ với 1 cú nhấp chuột (ví dụ bấm vào logo ở mọi trang)."
  },
  {
    "id": "tm532",
    "question": "Một module trên website cho phép người xem tự do đăng nhập, đặt câu hỏi, bình luận và trao đổi ý kiến gọi là:",
    "options": [
      "Danh sách chung",
      "Chat group",
      "Diễn đàn thảo luận điện tử",
      "Danh sách thảo luận qua email"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Diễn đàn thảo luận điện tử (Discussion forum) là module cho phép người xem đăng nhập, đặt câu hỏi, bình luận và trao đổi ý kiến không đồng bộ."
  },
  {
    "id": "tm533",
    "question": "GS. Chi mua một e-book từ một nhà xuất bản qua mạng. Trong khi đang download tài liệu về thì máy tính gặp sự cố mất điện. Khi kết nối lại và bắt đầu download lại tài liệu thì nhận được thông báo rằng quá trình download đã hoàn tất. GS. Chi phải làm gì tiếp theo?",
    "options": [
      "Chức năng hỗ trợ về sản phẩm - product support function.",
      "Chức năng cung cấp dịch vụ khách hàng - customer service function.",
      "Chức năng giới thiệu sản phẩm - product presentation function",
      "Chức năng thực hiện đơn hàng - order fulfillment function."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Khi gặp sự cố tải e-book bị báo hoàn tất dù mất điện giữa chừng, GS. Chi cần liên hệ chức năng cung cấp dịch vụ khách hàng (Customer service function) để cấp lại lượt tải."
  },
  {
    "id": "tm534",
    "question": "Bán hàng, quảng cáo và hỗ trợ khách hàng trực tuyến là ví dụ về mảng hoạt động nào trong thương mại điện tử?",
    "options": [
      "Back-office operations.",
      "Thực hiện đơn hàng - order fulfillment.",
      "Dịch vụ khách hàng - customer service.",
      "Hoạt động bán hàng - front-office operations."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Bán hàng, quảng cáo và hỗ trợ khách hàng trực tiếp thuộc hoạt động tiền sảnh/tuyến trước (Front-office operations)."
  },
  {
    "id": "tm535",
    "question": "Mỗi lần khách hàng đặt hàng một đĩa CD từ cửa hàng bán đĩa nhạc trực tuyến, phần mềm quản lý kho hàng thông báo rằng một chiếc đĩa loại đó đã được đặt hàng. Đây là ví dụ về:",
    "options": [
      "Chức năng thực hiện đơn hàng - order fulfillment function",
      "Chức năng hỗ trợ sản phẩm - product support function.",
      "Chức năng cung cấp dịch vụ khách hàng - customer service function",
      "Chức năng đặt hàng trực tuyến - order entry function."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Hệ thống quản lý kho tự động ghi nhận đơn đặt đĩa CD để chuẩn bị xuất kho thuộc chức năng thực hiện đơn hàng (Order fulfillment function)."
  },
  {
    "id": "tm536",
    "question": "Cá nhân giàu có đóng góp quỹ và có thể là kiến thức chuyên môn trong giai đoạn đầu tiên xây dựng một doanh nghiệp mới được gọi là gì?",
    "options": [
      "Nhà đầu tư mạo hiểm - venture capitalist.",
      "Lồng ấp - incubator",
      "Nhà đầu tư thiên thần - angel investor.",
      "Doanh nhân – entrepreneur"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Nhà đầu tư thiên thần (Angel investor) là cá nhân giàu có góp vốn và thường chia sẻ cả kinh nghiệm/kiến thức chuyên môn cho startup ở giai đoạn rất sớm."
  },
  {
    "id": "tm537",
    "question": "Hệ thống đặt tên cho các máy tính kết nối vào Internet được gọi là gì?",
    "options": [
      "Domain name.",
      "URL name.",
      "Host name.",
      "ISP address."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Domain name (Tên miền) là hệ thống đặt tên dễ nhớ bằng chữ tương ứng với địa chỉ IP của các máy tính/máy chủ kết nối Internet.",
    "examNote": "File Word gốc bị lỗi ký tự gõ ('Hệ ` vào Internet...'), đã khôi phục nguyên văn chuẩn giáo trình Turban về Domain name."
  },
  {
    "id": "tm538",
    "question": "Bước đầu tiên trong việc xây dựng một đơn vị kinh doanh mới là gì?",
    "options": [
      "Tìm kiếm nguồn vốn cần thiết để đảm bảo sự thành công - find the money needed to make the business successful.",
      "Xác định những nhu cầu hiện tại chưa được đáp ứng của người tiêu dùng hoặc doanh nghiệp - identify a consumer or business need that isn’t presently being met.",
      "Xem xét toàn bộ các cơ hội kinh doanh hiện hữu - investigate all existing opportunities.",
      "Xây dựng kế hoạch kinh doanh - write a business case."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo Turban, bước đầu tiên khi xây dựng đơn vị kinh doanh mới là xác định nhu cầu hiện tại chưa được đáp ứng của người tiêu dùng hoặc doanh nghiệp."
  },
  {
    "id": "tm539",
    "question": "Trong thương mại điện tử, các hoạt động sau là ví dụ về hoạt động hỗ trợ khách hàng trực tuyến, NGOẠI TRỪ",
    "options": [
      "Cung cấp dữ liệu kịp thời ngay trên website - timeliness of data on the Web site.",
      "Sự hiện diện của website - site availability.",
      "Hỗ trợ đối với sản phẩm hư hỏng - product failure rate.",
      "Thời gian trả lời - response time."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tỷ lệ sản phẩm hư hỏng (product failure rate) thuộc chất lượng sản phẩm vật lý, KHÔNG phải chỉ tiêu hoạt động hỗ trợ khách hàng trực tuyến trên website."
  },
  {
    "id": "tm540",
    "question": "Với mức thiệt hại trên 1.2 tỷ USD, thiệt hại lớn nhất trong lịch sử các công ty dot.com xảy ra với:",
    "options": [
      "Webvan.",
      "E-Toys.",
      "Amazon.com.",
      "Kozmo.com."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Webvan (siêu thị tạp hóa trực tuyến) phá sản năm 2001 với khoản lỗ trên 1,2 tỷ USD — vụ đổ vỡ lớn nhất lịch sử bong bóng dot.com."
  },
  {
    "id": "tm541",
    "question": "Khi đánh giá một dự án thương mại điện tử, việc đảm bảo hệ thống máy tính, hệ điều hành của hệ thống thương mại điện tử mới tương thích với hệ thống hiện tại được gọi là gì?",
    "options": [
      "Information requirements",
      "Flexibility.",
      "User friendliness.",
      "Hardware and software resources."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Hardware and software resources đánh giá mức độ tương thích về máy tính, hệ điều hành và hạ tầng phần mềm mới với hệ thống hiện tại."
  },
  {
    "id": "tm542",
    "question": "1 chợ điện tử e-market liên kết nhiều người mua và nhiều người bán với nhau gọi là?",
    "options": [
      "Đấu thầu",
      "Đấu giá",
      "Mua sắm trực tuyến",
      "Sàn giao dịch"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Sàn giao dịch (Exchange) là chợ điện tử kết nối nhiều người mua với nhiều người bán trên cùng một nền tảng."
  },
  {
    "id": "tm543",
    "question": "Những nội dung thông tin không bao giờ được truy cập qua web được gọi là gì?",
    "options": [
      "Thông tin nội bộ - local content",
      "Thông tin thương mại – commodity content",
      "Thông tin đặc biệt – premium content",
      "Thông tin dành cho thành viên – member content."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Local content (Thông tin nội bộ) là những dữ liệu chỉ dùng cục bộ bên trong doanh nghiệp, không bao giờ cho phép truy cập qua web."
  },
  {
    "id": "tm544",
    "question": "Kế toán và logistics là hai ví dụ về mảng hoạt động nào khi triển khai thương mại điện tử? Accounting and logistics are examples of:",
    "options": [
      "Dịch vụ vận chuyển - transportation services.",
      "Thực hiện đơn hàng - order fulfillment",
      "Back-office operations.",
      "Dịch vụ khách hàng - customer service."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Kế toán, quản lý kho và logistics là các nghiệp vụ hậu cần tuyến sau (Back-office operations)."
  },
  {
    "id": "tm545",
    "question": "Việc tổ chức nhận hàng trả lại từ những khách hàng không hài lòng đến người cung cấp được gọi là gì?",
    "options": [
      "order fulfillment",
      "logistics.",
      "reverse logistics.",
      "front-office operations."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Reverse logistics (Logistics ngược) là quy trình tổ chức tiếp nhận, vận chuyển và xử lý hàng hóa trả lại từ khách hàng về nhà cung cấp."
  },
  {
    "id": "tm546",
    "question": "Dr. Van truy cập một website ở đó có chức năng truy cập tiếp vào các thông tin được cá biệt hóa theo đúng nhu cầu của cô, đây là ví dụ về mô hình gì?",
    "options": [
      "Sàn giao dịch",
      "Cổng thông tin",
      "Trình duyệt",
      "Cửa hàng trực tuyến"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cổng thông tin (Portal) là cửa ngõ tập trung cho phép truy cập tiếp tới nhiều nguồn thông tin được cá biệt hóa theo nhu cầu người dùng."
  },
  {
    "id": "tm547",
    "question": "Một gói phần mềm tập hợp các công cụ thương mại điện tử, các module và components tích hợp với nhau trong một hệ thống thương mại điện tử gọi là gì?",
    "options": [
      "Một gói phần mềm theo chức năng",
      "Trọn gói phần mềm về TMĐT",
      "Phần mềm trang chủ bán hàng",
      "Một catalog điện tử"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Trọn gói phần mềm về TMĐT (E-commerce suite) tích hợp sẵn các công cụ, module và thành phần cần thiết trong một hệ thống đồng bộ."
  },
  {
    "id": "tm548",
    "question": "Công ty Ecom Pro sản xuất và bán các loại hàng điện tử dưới nhiều nhãn hiệu khác nhau, có một số website riêng cho từng nhãn hiệu này. Công ty quyết định tập hợp tất cả các website riêng lẻ đó vào một website, từ đó liên kết đến các website riêng, bên cạnh đó cung cấp thông tin chung về công ty, thông tin hỗ trợ khách hàng, ban quản lý, lịch sử công ty… Đây là ví dụ về:",
    "options": [
      "Đấu thầu – a reserve auction.",
      "Cổng thông tin – a portal.",
      "Cửa hàng trực tuyến – a storefront",
      "E-procurement"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tập hợp tất cả website các nhãn hiệu riêng lẻ về một trang cửa ngõ chung kèm thông tin doanh nghiệp và hỗ trợ khách hàng là mô hình Cổng thông tin (Portal)."
  },
  {
    "id": "tm549",
    "question": "Trong quá trình giao dịch trực tuyến, website bán hàng cung cấp các phiếu mua hàng, phiếu giảm giá, dịch vụ miễn phí được gọi là gì?",
    "options": [
      "Bán thêm các sản phẩm dịch vụ khác - up selling.",
      "Bán sản phẩm dịch vụ liên quan - cross selling.",
      "Bình luận - comment.",
      "Xúc tiến - promotion."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Cung cấp phiếu mua hàng, phiếu giảm giá và dịch vụ miễn phí để kích thích mua sắm là hoạt động xúc tiến (Promotion)."
  },
  {
    "id": "tm550",
    "question": "FTU lập ra danh mục các câu hỏi và câu trả lời mà sinh viên mới vào trường hay quan tâm dựa trên một điều tra quy mô trong vài năm. Đây là hình thức gì?",
    "options": [
      "Ứng dụng chiến lược khách hàng trung tâm - a customer-centric intelligence application.",
      "Ứng dụng chiến lược giao tiếp với khách hàng - a customer-facing application.",
      "Bảng câu hỏi - a FAQ page.",
      "Hoạt động trực tuyến - online networking."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Danh mục câu hỏi thường gặp kèm câu trả lời chuẩn bị sẵn dựa trên thắc mắc phổ biến của sinh viên là trang FAQ (Frequently Asked Questions)."
  },
  {
    "id": "tm551",
    "question": "GS. Dang lên website của công ty DennVN để mua một chiếc máy tính. Trong quá trình mua hàng, GS. Dang lựa chọn linh kiện và cấu hình máy tính phù hợp và nhận được mức giá cụ thể đối với từng loại máy tính bà xem xét và thời hạn giao hàng đối với từng loại. Đây là ví dụ về hoạt động nào?",
    "options": [
      "Hỗ trợ sau khi mua - postpurchase support.",
      "Hỗ trợ khách hàng trong suốt quá trình mua hàng - customer support during purchase.",
      "Hỗ trợ trước khi mua - pre-purchase support.",
      "Giao hàng - purchase dispatch."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Công cụ cho phép chọn cấu hình, xem giá cụ thể và thời hạn giao hàng ngay trong lúc đang lựa chọn mua là hỗ trợ khách hàng trong suốt quá trình mua hàng."
  },
  {
    "id": "tm552",
    "question": "Yêu cầu về thống nhất “consistency” trong thiết kế website nhằm mục tiêu nào sau đây?",
    "options": [
      "Đảm bảo rằng các trang web phải nhất quán với nhau",
      "Đảm bảo rằng tất cả visitors tìm thấy được những gì mà họ cần tìm",
      "Đảm bảo rằng các khách hàng được đối xử như nhau khi họ tiếp xúc với dịch vụ khách hàng",
      "Đảm bảo rằng các tin nhắn được gửi đến cho những khách hàng đã tiếp xúc với công ty là nhất quán"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Yêu cầu nhất quán (Consistency) trong thiết kế website nhằm đảm bảo bố cục, phong cách và điều hướng giữa các trang web nhất quán với nhau."
  },
  {
    "id": "tm553",
    "question": "Theo một số nghiên cứu, người xem website nên tìm được thông tin họ quan tâm với điều kiện nào sau đây?",
    "options": [
      "Chỉ với một cái nhấp chuột",
      "Hơn 3 cái nhấp chuột",
      "Không cần nhấp chuột",
      "Trong vòng 10 phút hoặc kém hơn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Theo bộ đề gốc Turban/NEU, câu hỏi này gắn với quy tắc tìm thông tin trong 3 cú nhấp chuột (file đề gốc ghi 'Hơn 3 cái nhấp chuột' và chấm đáp án này).",
    "examNote": "Quy tắc chuẩn trong giáo trình Turban là 'trong vòng 3 cú nhấp chuột' (Three-Click Rule / ≤ 3 clicks), nhưng ngân hàng đề gốc dịch nhầm thành 'Hơn 3 cái nhấp chuột' và chấm đáp án này."
  },
  {
    "id": "tm554",
    "question": "Khi TS. Vu vừa hoàn thành đơn đặt hàng mua một hộp mực in cho máy in của mình, website của công ty TA lập tức đưa ra gợi ý về hộp mực màu cho loại máy in đó và các loại giấy in phù hợp. Đây là ví dụ về hình thức bán hàng nào?",
    "options": [
      "Bán thêm sản phẩm dịch vụ gia tăng - up-selling.",
      "Thu hút khách hàng tiềm năng - prospecting.",
      "Chương trình xác định khách hàng trung thành - a customer loyalty program.",
      "Bán những sản phẩm liên quan - cross-selling."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Gợi ý mua thêm hộp mực màu và giấy in liên quan tới hộp mực in vừa đặt là hình thức bán chéo sản phẩm liên quan (Cross-selling)."
  },
  {
    "id": "tm555",
    "question": "Để triển khai dự án thương mại điện tử thành công, yếu tố nào sau đây đóng vai trò quan trọng nhất?",
    "options": [
      "Sự phối hợp giữa chuyên gia công nghệ, kinh doanh và thương mại điện tử",
      "Ban lãnh đạo am hiểu thương mại điện tử",
      "Đội ngũ kỹ sư tin học tốt",
      "Đội ngũ chuyên gia thương mại điện tử"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Yếu tố quan trọng nhất quyết định thành công của dự án TMĐT là sự phối hợp chặt chẽ giữa chuyên gia công nghệ, kinh doanh và thương mại điện tử."
  },
  {
    "id": "tm556",
    "question": "Dr. Hoa mua và download một phần mềm tường lửa trực tuyến. Sau khi cài đặt phần mềm này trên máy tính xong, cô phát hiện ra máy tính không thể kết nối Internet được. Dr. Hoa truy cập vào website của nhà cung cấp phần mềm, xem mục FAQ của phần mềm này và tìm được cách khắc phục sự cố. Đây là ví dụ minh họa hoạt động nào?",
    "options": [
      "Chức năng hỗ trợ về sản phẩm - product support function.",
      "Chức năng giới thiệu sản phẩm - product presentation function.",
      "Chức năng cung cấp dịch vụ khách hàng - customer service function.",
      "Chức năng thực hiện đơn hàng - order fulfillment function."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Tra cứu mục FAQ trên website nhà cung cấp để khắc phục lỗi kỹ thuật sau khi cài phần mềm thuộc chức năng hỗ trợ về sản phẩm (Product support function)."
  },
  {
    "id": "tm557",
    "question": "Việc đánh giá khả năng mở rộng của hệ thống thương mại điện tử theo nhiều chiều khác nhau để có thể cung cấp thêm các sản phẩm dịch vụ mới được gọi là gì?",
    "options": [
      "Flexibility.",
      "Hardware and software resources.",
      "Information requirements",
      "Scalability."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Scalability (Khả năng mở rộng) đánh giá khả năng hệ thống mở rộng theo nhiều chiều khi tăng lưu lượng hoặc bổ sung sản phẩm, dịch vụ mới."
  },
  {
    "id": "tm558",
    "question": "Một nhóm người cùng có một số mối quan tâm và giao tiếp với nhau qua email list đc gọi là gì?",
    "options": [
      "Chat group",
      "Danh sách thảo luận qua email",
      "Danh sách chung",
      "Diễn đàn thảo luận điện tử"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ung-dung-dn",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "DUONG-DOCX"
    ],
    "explanation": "Một nhóm người có chung mối quan tâm và giao tiếp trao đổi qua email list được gọi là Danh sách thảo luận qua email (Mailing/Discussion list)."
  }
];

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
      "Sản phẩm (dịch vụ), Quy trình (mua bán/thanh toán) và Đại lý (phân phối/giao nhận)",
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
      "Doanh nghiệp kinh doanh hoàn toàn theo phương thức truyền thống (chỉ bán tại cửa hàng vật lý)"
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
      "Mọi sản phẩm trên Internet đều có giá bán giống hệt nhau trên toàn thế giới",
      "Mọi website TMĐT đều sử dụng chung bộ giao thức kỹ thuật TCP/IP và HTTP",
      "Website có thể truyền tải đồng thời văn bản, hình ảnh, âm thanh và video",
      "Thị trường TMĐT có mặt ở mọi nơi và mọi lúc (24/7), không bị giới hạn bởi không gian vật lý"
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
      "Mô hình thu phí thuê bao / đăng ký (Subscription Revenue Model)",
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
      "E-Business có phạm vi rộng hơn E-Commerce, bao gồm cả giao dịch mua bán trực tuyến lẫn các quy trình nội bộ và cộng tác điện tử (ERP, SCM, CRM)"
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
      "Xuất hiện thêm bên thứ ba (nhà cung cấp hạ tầng mạng, trung tâm thanh toán, cơ quan chứng thực CA) bên cạnh người mua và người bán"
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
      "Nhà sản xuất bán hàng trực tiếp tới người tiêu dùng cuối cùng qua Internet, cắt bỏ bớt các khâu đại lý bán buôn/bán lẻ truyền thống",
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
      "Sàn dọc phục vụ chuyên sâu một ngành cụ thể (thép, ô tô, hóa chất), còn sàn ngang cung cấp hàng hóa/dịch vụ dùng chung cho nhiều ngành (văn phòng phẩm, MRO)"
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
      "Giảm mạnh chi phí thu thập, xử lý, lưu trữ thông tin và làm tăng tính minh bạch về giá cả trên thị trường",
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
      "Mức độ 4 cho phép thanh toán lệ phí trực tuyến và nhận kết quả trực tuyến/bưu điện, còn Mức độ 3 vẫn phải thanh toán và nhận kết quả trực tiếp tại cơ quan nhà nước",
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
      "Tập trung nhiều nhà cung cấp cạnh tranh báo giá (đấu thầu ngược), giảm chi phí mua hàng và rút ngắn chu kỳ đặt hàng",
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
      "Thói quen thích xem, sờ tận tay sản phẩm và tâm lý ngại thanh toán trước của người tiêu dùng"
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
      "Giảm mạnh chi phí gia nhập thị trường cho doanh nghiệp và giảm chi phí tìm kiếm cho người tiêu dùng vì mọi hệ thống đều tương thích nhau",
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
      "Extranet mở rộng quyền truy cập có kiểm soát cho các đối tác, nhà cung cấp và khách hàng bên ngoài; còn Intranet chỉ phục vụ nhân viên bên trong doanh nghiệp",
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
      "Cá nhân hóa là điều chỉnh thông điệp tiếp thị/gợi ý theo hồ sơ từng cá nhân; Tùy biến là thay đổi đặc tính sản phẩm/dịch vụ theo yêu cầu riêng của khách hàng",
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
      "Công nhận giá trị pháp lý của thông điệp dữ liệu, hợp đồng điện tử, chữ ký số và bảo vệ quyền lợi các bên khi phát sinh tranh chấp",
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
      "Đơn hàng B2C có giá trị nhỏ, phân tán tới rất nhiều địa chỉ lẻ, tỷ lệ thanh toán tiền mặt khi nhận hàng (COD) và hoàn hàng cao",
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
      "Kinh doanh cộng tác (c-Business / Collaborative Commerce)",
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
      "Đấu giá ngược trong mua sắm điện tử (Buy-side B2B / Reverse Auction)",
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
      "Click-and-mortar (Kết hợp trực tuyến và cửa hàng vật lý)",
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
      "Tính tương tác hai chiều (Interactivity) và Tính cá nhân hóa (Personalization)"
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
      "Hợp đồng được thiết lập dưới dạng thông điệp dữ liệu theo quy định của pháp luật về giao dịch điện tử",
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
      "Trao đổi dữ liệu kinh doanh giữa các máy tính theo một định dạng chuẩn hóa mà ít hoặc không cần can thiệp thủ công của con người",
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
      "Thẻ mua hàng / Thẻ tính phí (Charge Card — VD: American Express)"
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
      "Được gắn chip vi xử lý (vi mạch điện tử) có khả năng lưu trữ dữ liệu lớn gấp hàng trăm lần và hỗ trợ xử lý mã hóa bảo mật",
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
      "ACH (Automated Clearing House)",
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
      "CA (Certificate Authority — Tổ chức cung cấp dịch vụ chứng thực chữ ký số)",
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
      "Vì mã hóa bất đối xứng (PKI) chạy rất chậm nên băm thành chuỗi cố định ngắn giúp ký nhanh hơn nhiều, đồng thời vẫn đảm bảo phát hiện mọi thay đổi nhỏ nhất của thông điệp",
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
      "Chi phí triển khai và vận hành rẻ hơn rất nhiều, dựa trên chuẩn mở Internet giúp cả doanh nghiệp vừa và nhỏ (SME) dễ dàng tham gia",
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
      "Chi phí giao dịch thấp hơn nhiều (không mất 2–3% phí chiết khấu thẻ), phù hợp giao dịch giá trị lớn và tương thích quy trình kế toán doanh nghiệp",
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
      "Chi phí giao dịch cực thấp (gần như bằng 0) và hỗ trợ tính ẩn danh tương tự tiền mặt truyền thống",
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
      "Làm cầu nối kỹ thuật tiếp nhận dữ liệu thanh toán mã hóa từ website người bán, chuyển tới ngân hàng phát hành để xác thực và hỗ trợ bù trừ thanh toán",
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
      "Ngân hàng phát hành là ngân hàng cấp thẻ cho khách hàng mua; Ngân hàng thanh toán là ngân hàng mở tài khoản chấp nhận thanh toán thẻ cho người bán",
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
      "Không tham gia đàm phán hay thực hiện nghĩa vụ mua bán hàng hóa, nhưng tham gia với tư cách tổ chức trung gian hỗ trợ tạo lập, truyền gửi, lưu trữ và chứng thực tính hợp pháp của hợp đồng"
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
      "Giúp người mua giảm bớt lo ngại về rủi ro lừa đảo, hàng kém chất lượng hoặc lộ thông tin thẻ khi chưa hoàn toàn tin tưởng người bán trực tuyến",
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
      "Tự chạy hàm băm trên thông điệp vừa nhận (H2) rồi so sánh với bản tóm tắt thu được khi giải mã chữ ký số (H1): nếu H1 = H2 thì toàn vẹn",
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
      "Giúp người mua không phải nhập đi nhập lại số thẻ trên nhiều trang web khác nhau và hạn chế nguy cơ lộ thông tin thẻ gốc cho người bán nhỏ lẻ",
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
      "Chữ ký số là một dạng đặc biệt (tập con) của chữ ký điện tử, được tạo lập dựa trên công nghệ mã hóa bất đối xứng (khóa công khai PKI)",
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
      "Khi chuyển khoản trực tiếp trước, tiền đã sang tài khoản người bán ngay nên người mua chịu rủi ro cao nếu người bán không giao hàng hoặc giao hàng giả",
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
      "Tự động hóa hàng loạt giao dịch tiêu chuẩn hóa với số lượng khách hàng cực lớn 24/7 mà không cần nhân viên đàm phán từng hợp đồng",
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
      "Rủi ro hoàn trả tiền (Chargeback) khi kẻ gian dùng thẻ tín dụng bị đánh cắp để mua hàng và chủ thẻ thật khiếu nại đòi lại tiền sau khi hàng đã giao",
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
      "Dùng Khóa bí mật của A mã hóa bản băm H(M) để tạo chữ ký số; sau đó dùng Khóa công khai của B mã hóa toàn bộ [M + Chữ ký số]",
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
      "Dùng Khóa bí mật của B mở phong bì số lấy [M + Chữ ký số], rồi dùng Khóa công khai của A giải mã Chữ ký số lấy H1 và so sánh với H(M) tự băm lại"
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
      "Bản tóm tắt H2 mà B tự băm từ hợp đồng bị sửa sẽ KHÁC bản tóm tắt H1 giải mã từ chữ ký số -> B phát hiện ngay hợp đồng đã bị thay đổi"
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
      "Tiền mặt điện tử / Ví vi thanh toán (E-Cash / Micropayment)",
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
      "Séc điện tử (E-Check) / Hệ thống bù trừ tự động ACH",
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
      "SWIFT (Society for Worldwide Interbank Financial Telecommunication)",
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
      "Không được phép trả góp dư nợ như thẻ tín dụng thông thường; chủ thẻ Charge Card bắt buộc phải thanh toán đủ 100% số dư (40 triệu) khi đến hạn"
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
      "Pha Xác thực (Authorization) — khi Ngân hàng phát hành kiểm tra tính hợp lệ và hạn mức thẻ",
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
      "Cơ chế Click-wrap: bắt buộc khách tích ô 'Tôi đã đọc và đồng ý với Điều khoản vận chuyển' trước khi nút Thanh toán được kích hoạt",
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
      "Giao dịch thất bại ngay ở bước xác thực vì thẻ ghi nợ chỉ chi tiêu trong phạm vi số dư thực có trong tài khoản"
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
      "Chữ ký số gắn với Chứng thư số hợp lệ do tổ chức CA được công nhận cấp phát",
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
      "Thanh toán trực tuyến qua cơ chế tài khoản trung gian giữ tiền (Escrow) — chỉ giải ngân cho người bán khi giao hàng thành công"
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
      "Customer Value (Giá trị KH) – Cost (Chi phí) – Convenience (Tiện lợi) – Communication (Giao tiếp)"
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
      "Tối ưu hóa website nhằm nâng cao thứ hạng hiển thị tự nhiên (không trả phí mỗi nhấp chuột) trên trang kết quả công cụ tìm kiếm"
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
      "SEM có phạm vi rộng hơn SEO, bao gồm cả tối ưu hóa tìm kiếm tự nhiên (SEO) và quảng cáo tìm kiếm trả phí (PPC / SEA)",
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
      "Nhà quảng cáo chỉ phải trả tiền khi người dùng thực sự hoàn thành hành động mục tiêu mang lại giá trị cụ thể (điền form, cài ứng dụng, mua hàng)"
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
      "Người dùng Internet có xu hướng vô thức bỏ qua, không chú ý hoặc dùng công cụ chặn các khung quảng cáo banner đặt ở vị trí quen thuộc trên trang web",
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
      "Tiết kiệm mạnh chi phí và thời gian thu thập, tiếp cận phạm vi địa lý rộng, tự động tổng hợp dữ liệu và theo dõi được hành vi clickstream thực tế",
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
      "Cross-selling chào bán sản phẩm bổ sung có liên quan; Up-selling thuyết phục khách chọn phiên bản cao cấp/đắt tiền hơn của chính sản phẩm khách đang xem",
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
      "Vì khách hàng mua online không tiếp xúc vật lý trực tiếp nên đội ngũ hỗ trợ (People), quy trình đặt hàng/giao nhận mượt mà (Process) và giao diện uy tín/đánh giá thực tế (Physical Evidence) quyết định niềm tin mua hàng"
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
      "Dễ bị khách hàng đánh dấu là thư rác (Spam), làm xấu uy tín thương hiệu, bị bộ lọc email chặn tên miền và có nguy cơ vi phạm quy định pháp luật chống thư rác",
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
      "Dữ liệu sơ cấp do doanh nghiệp tự thu thập mới trực tiếp cho mục tiêu nghiên cứu (khảo sát online, clickstream); dữ liệu thứ cấp là số liệu đã có sẵn do bên khác công bố (báo cáo ngành, tổng cục thống kê)",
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
      "Gắn mã theo dõi/Cookie khi người dùng ghé thăm website xem sản phẩm nhưng chưa mua, sau đó hiển thị lại quảng cáo đúng sản phẩm đó khi họ lướt các trang web/mạng xã hội khác"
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
      "Khách hàng không chỉ cân nhắc giá niêm yết mà tính tổng chi phí sở hữu: phí vận chuyển, thời gian chờ giao hàng, rủi ro đổi trả và công sức tìm kiếm",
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
      "PPC mang lại lưu lượng truy cập ngay lập tức cho chiến dịch ngắn hạn/ra mắt sản phẩm, còn SEO xây dựng nguồn truy cập tự nhiên bền vững và tiết kiệm chi phí dài hạn",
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
      "Đánh giá, hình ảnh thực tế và chia sẻ của người mua trước trở thành nguồn thông tin tin cậy nhất cho bước 'Search' của hàng loạt khách hàng tiềm năng tiếp theo",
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
      "Phân tích đối thủ theo mô hình PEST",
      "Nghiên cứu thị trường thứ cấp",
      "Quảng cáo tìm kiếm trả phí (PPC)",
      "Marketing lan truyền (Viral Marketing / Referral)"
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
      "Tiếp thị lại (Remarketing / Retargeting) dựa trên Cookie/Pixel theo dõi"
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
      "Bước Search (Tìm kiếm thông tin & đối chiếu)",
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
      "Mẫu quảng cáo hấp dẫn nhưng trang đích (Landing Page) có vấn đề (tải chậm, nội dung không khớp quảng cáo, giá/quy trình thanh toán rườm rà) -> cần tối ưu trang đích và UX",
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
      "Email Marketing dạng Opt-in (Tiếp thị được sự cho phép — Permission Marketing)",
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
      "Rút gọn quy trình thanh toán còn 1 trang, hỗ trợ nhiều phương thức (ví điện tử, QR, COD), tối ưu giao diện di động và cho phép chọn khung giờ giao hàng linh hoạt",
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
      "Tính chống phủ định (Non-repudiation)",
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
      "Mã hóa đối xứng (Symmetric Encryption / Mã hóa khóa bí mật)",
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
      "Mã hóa bất đối xứng / Mã hóa khóa công khai (Public Key Encryption)",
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
      "Tấn công từ chối dịch vụ (DoS / DDoS — Denial of Service)",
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
      "Virus phải bám/lây nhiễm vào tệp tin hoặc chương trình vật chủ mới phát tán được; còn Sâu máy tính (Worm) là chương trình độc lập tự nhân bản và lan truyền trực tiếp qua mạng"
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
      "Trong SET, người bán KHÔNG nhận và không nhìn thấy số thẻ tín dụng của khách (số thẻ đi thẳng tới ngân hàng) và cả 3 bên đều được xác thực bằng chứng thư số; còn trong SSL người bán vẫn nhận/lưu được số thẻ",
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
      "SSL/TLS tích hợp sẵn trên mọi trình duyệt web, triển khai đơn giản, chi phí thấp; còn SET phức tạp, yêu cầu cả khách hàng phải cài ví điện tử và có chứng thư số riêng"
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
      "Dùng mã hóa bất đối xứng (PKI) để trao đổi an toàn khóa phiên và xác thực; sau đó dùng mã hóa đối xứng (AES) để mã hóa khối lượng dữ liệu lớn với tốc độ cực nhanh",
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
      "Tường lửa không thể tự ngăn chặn các mối đe dọa xuất phát từ chính nhân viên nội bộ và không tự diệt được mã độc ẩn trong các tệp/kênh lưu lượng được phép đi qua",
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
      "Tính bí mật tập trung bảo vệ dữ liệu khỏi bị người không có thẩm quyền đọc trộm; Quyền riêng tư là quyền của khách hàng kiểm soát việc doanh nghiệp thu thập, sử dụng và chia sẻ dữ liệu cá nhân của mình",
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
      "Tăng càng nhiều lớp xác thực, mật khẩu phức tạp và kiểm tra bảo mật thì hệ thống càng an toàn nhưng trải nghiệm mua hàng càng rườm rà, dễ khiến khách hàng bỏ giỏ hàng",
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
      "Sniffing là âm thầm chặn bắt, đọc trộm gói tin truyền trên mạng; Phishing là giả danh tổ chức uy tín (ngân hàng, sàn TMĐT) qua email/tin nhắn để lừa nạn nhân tự tiết lộ mật khẩu/mã OTP",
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
      "Tạo đường hầm mã hóa an toàn trên nền hạ tầng Internet công cộng với chi phí thấp hơn rất nhiều so với thuê đường truyền riêng (Leased Line)",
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
      "Đặt các máy chủ công khai (Web Server, Mail Server) vào vùng đệm tách biệt với mạng nội bộ (CSDL tài chính/khách hàng) để nếu máy chủ web bị xâm nhập thì hacker cũng không vào thẳng được mạng lõi",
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
      "CA xác minh danh tính thật và ký bảo đảm gắn chặt một Khóa công khai với đúng tên chủ sở hữu, ngăn kẻ gian mạo danh gửi Khóa công khai giả",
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
      "Tính bí mật (nghe lén thông tin) và Tính toàn vẹn (chặn sửa đổi nội dung giao dịch trên đường truyền)"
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
      "Website không kiểm tra, lọc sạch dữ liệu người dùng nhập vào các ô biểu mẫu/URL trước khi ghép trực tiếp vào câu lệnh truy vấn cơ sở dữ liệu",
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
      "Áp lực thị trường và mục tiêu kinh doanh ngắn hạn lấn át mục tiêu an toàn bảo mật, tạo ra lỗ hổng nghiêm trọng cho hệ thống",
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
      "Tấn công từ chối dịch vụ phân tán (DDoS) — xâm phạm trực tiếp Tính sẵn sàng (Availability)",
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
      "Vì SSL chỉ mã hóa dữ liệu trên ĐƯỜNG TRUYỀN từ trình duyệt tới máy chủ web; khi vào tới máy chủ người bán, dữ liệu thẻ được giải mã và nếu người bán lưu trữ kém bảo mật thì vẫn bị đánh cắp"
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
      "Bị kẻ gian cùng mạng Wi-Fi nghe lén gói tin (Sniffing) đọc trực tiếp tên đăng nhập, mật khẩu và thông tin thanh toán ở dạng bản rõ",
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
      "Hàm băm mật mã một chiều (SHA-256)",
      "Ngựa thành Troy (Trojan Horse) kết hợp Spyware/Keylogger",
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
      "Mất cân bằng giữa yêu cầu An ninh (Security) và Sự thuận tiện sử dụng (Ease of Use)",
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
      "Đặt Máy chủ Web trong vùng đệm DMZ (sau tường lửa ngoài) và đặt Máy chủ CSDL sâu trong mạng nội bộ (được bảo vệ thêm bởi tường lửa trong)"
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
      "Đăng ký Chứng thư số SSL/TLS do cơ quan CA uy tín cấp và bật kết nối HTTPS cho toàn bộ website",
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
      "Trọn gói phần mềm về thương mại điện tử (E-Commerce Software Suite)",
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
      "Diễn đàn thảo luận điện tử (Electronic Discussion Forum)",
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
      "Chính trị/Pháp luật (Political) – Kinh tế (Economic) – Văn hóa/Xã hội (Social) – Công nghệ (Technological)",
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
      "Kiểm thử chấp nhận / Kiểm tra kết quả (Acceptance Testing)"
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
      "Kiểm thử đơn vị độc lập (Unit Testing)",
      "Kiểm thử thiết kế màu sắc",
      "Kiểm thử tích hợp / tương tác (Integration Testing)"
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
      "Đảm bảo các trang con trong toàn bộ website có bố cục, màu sắc, phông chữ và thanh điều hướng đồng nhất giúp người dùng không bị bối rối",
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
      "Làm TĂNG quyền lực thương lượng của khách hàng (dễ so sánh giá, chi phí chuyển đổi thấp) và làm GIẢM rào cản gia nhập ngành đối với đối thủ mới",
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
      "Tầng trình bày (Trình duyệt khách hàng) ↔ Tầng xử lý ứng dụng (Web/App Server như Apache/PHP) ↔ Tầng dữ liệu (Hệ quản trị CSDL như MySQL)",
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
      "Ban đầu sự thay đổi có thể chỉ ảnh hưởng đến một hoặc một số phòng ban chức năng nhất định (như Marketing, Bán hàng) trước khi mở rộng dần sang toàn doanh nghiệp"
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
      "Website động kết nối với cơ sở dữ liệu để sinh nội dung linh hoạt theo từng tương tác khách hàng (lọc giá, giỏ hàng, quản trị đơn), còn website tĩnh chỉ hiển thị trang HTML cố định giống nhau cho mọi người",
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
      "Dịch vụ lưu trữ web thuần túy (Pure Web Hosting Service)"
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
      "1. Cài Apache & MySQL (XAMPP) → 2. Copy WordPress vào thư mục htdocs → 3. Tạo CSDL chuẩn UTF8 → 4. Chạy trình duyệt nhập địa chỉ cài đặt → 5. Mở 2 trang (xem nội dung & trang quản trị wp-admin)",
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
      "Thuê nền tảng bán hàng trọn gói (Leasing / SaaS như Haravan, Sapo, Shopify)",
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
      "Vào trang quản trị wp-admin, cài đặt và kích hoạt plugin WooCommerce",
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
      "Nội dung mô tả sản phẩm và tên hàng tiếng Việt có dấu bị lỗi hiển thị thành các ký tự lạ hoặc dấu hỏi chấm (?)",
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
      "Quy tắc 'Không quá 3 cú nhấp chuột' (3-click rule) về khả năng điều hướng và sử dụng",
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
      "Thuê dịch vụ lưu trữ web (Web Host / Hosting), tải mã nguồn + CSDL lên máy chủ và trỏ DNS tên miền về địa chỉ IP của máy chủ đó",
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
      "Điểm mạnh (Strength — nội bộ) và Thách thức (Threat — bên ngoài)",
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
      "Thuê ngoài thiết kế phát triển website (Outsourcing) cho đơn vị chuyên nghiệp kèm hợp đồng bảo trì rõ ràng",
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
      "UNCITRAL (Ủy ban Liên Hợp Quốc về Luật Thương mại Quốc tế)",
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
      "Thông tư về quản lý phát hành tiền giấy",
      "Nghị định số 43/2011/NĐ-CP về Cổng thông tin điện tử cơ quan nhà nước",
      "Nghị định số 130/2018/NĐ-CP về Chữ ký số",
      "Nghị định số 52/2013/NĐ-CP về Thương mại điện tử (và NĐ 85/2021/NĐ-CP sửa đổi, bổ sung)"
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
      "Cấp giấy chứng nhận quyền sử dụng đất, quyền sở hữu nhà/BĐS, văn bản thừa kế, đăng ký kết hôn, quyết định ly hôn, khai sinh, khai tử, hối phiếu và giấy tờ có giá khác",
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
      "Đầu cơ / Chiếm dụng tên miền (Cybersquatting)",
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
      "Thông tin trong thông điệp dữ liệu không bị phủ nhận giá trị pháp lý chỉ vì thông tin đó được thể hiện dưới dạng thông điệp dữ liệu",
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
      "Nội dung của thông điệp dữ liệu được bảo đảm toàn vẹn kể từ khi được khởi tạo lần đầu tiên dưới dạng hoàn chỉnh, VÀ có thể truy cập và sử dụng được dưới dạng hoàn chỉnh khi cần thiết"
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
      "Thông tin chứa trong thông điệp dữ liệu đó có thể truy cập và sử dụng được để tham chiếu khi cần thiết",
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
      "Thời điểm thông điệp dữ liệu đó nhập vào một hệ thống thông tin nằm ngoài sự kiểm soát của người khởi tạo (rời khỏi hệ thống do người khởi tạo kiểm soát)",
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
      "Thời điểm thông điệp dữ liệu nhập vào hệ thống thông tin được chỉ định đó (và có thể truy cập được), KHÔNG phụ thuộc vào việc người nhận đã mở ra đọc hay chưa",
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
      "Là trụ sở của người khởi tạo / người nhận (nếu là cơ quan, tổ chức) hoặc nơi cư trú (nếu là cá nhân), KHÔNG phụ thuộc vào vị trí đặt máy chủ hay nơi đang đi công tác",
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
      "Độ tin cậy của cách thức khởi tạo, lưu trữ hoặc truyền gửi thông điệp; cách thức bảo đảm và duy trì tính toàn vẹn; và cách thức xác định người khởi tạo",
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
      "Giao dịch TMĐT và giao dịch thương mại truyền thống tương đương phải chịu đối xử thuế công bằng, bình đẳng như nhau; không tạo ra thuế phân biệt mới chỉ vì giao dịch thực hiện qua Internet",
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
      "Tạm hoãn (không áp đặt) thuế hải quan đối với bản thân các truyền dẫn điện tử xuyên biên giới (như luồng dữ liệu tải phần mềm, ebook, âm nhạc qua mạng)"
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
      "Để người tiêu dùng biết rõ mục đích thu thập, phạm vi sử dụng, thời gian lưu trữ, đối tượng được tiếp cận thông tin và có quyền yêu cầu kiểm tra, chỉnh sửa hoặc hủy bỏ dữ liệu cá nhân của mình",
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
      "Khi bên được đề nghị nhận được thông báo thu hồi TRƯỚC HOẶC CÙNG THỜI ĐIỂM nhận được đề nghị giao kết hợp đồng đó",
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
      "Cho phép khách hàng rà soát, bổ sung, sửa đổi và xác nhận lại toàn bộ nội dung giao dịch (tên hàng, số lượng, tổng giá, phí ship, phương thức thanh toán) trước khi gửi đơn chính thức",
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
      "Được tạo ra trong thời gian chứng thư số còn hiệu lực, kiểm tra được bằng khóa công khai ghi trên chứng thư số do tổ chức CA hợp pháp cấp, và khóa bí mật chỉ thuộc quyền kiểm soát duy nhất của người ký",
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
      "Tên miền trùng/gây nhầm lẫn với nhãn hiệu đang được bảo hộ, người đăng ký không có quyền/lợi ích hợp pháp đối với tên miền đó, và tên miền được đăng ký/sử dụng với dụng ý xấu (bad faith)"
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
      "14h00 ngày 10/10 (thời điểm thông điệp nhập vào hệ thống thông tin do Công ty B chỉ định)",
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
      "KHÔNG áp dụng Luật GDDT 51/2005 vì việc cấp giấy chứng nhận quyền sử dụng đất, quyền sở hữu nhà và bất động sản khác thuộc danh mục loại trừ tại Điều 1"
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
      "Làm thủ tục THÔNG BÁO website TMĐT bán hàng với Bộ Công Thương (online.gov.vn)",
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
      "Làm thủ tục ĐĂNG KÝ website cung cấp dịch vụ TMĐT (Sàn giao dịch TMĐT) với Bộ Công Thương",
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
      "SAI — vi phạm nguyên tắc không phân biệt đối xử (Điều 11 & Điều 34 Luật GDDT): hợp đồng không thể bị phủ nhận giá trị pháp lý chỉ vì được thể hiện dưới dạng thông điệp dữ liệu",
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
      "Khởi kiện theo chính sách giải quyết tranh chấp tên miền thống nhất UDRP tại Trung tâm trọng tài WIPO (chứng minh hành vi Cybersquatting với dụng ý xấu)",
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
      "Vi phạm nghĩa vụ bảo vệ thông tin cá nhân của người tiêu dùng (sử dụng/chia sẻ thông tin sai mục đích ban đầu khi chưa có sự đồng ý của chủ thể thông tin)",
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
      "CÓ hiệu lực — vì thông báo thu hồi (08h05) đến với bên được đề nghị TRƯỚC thời điểm bên đó nhận được thông điệp đề nghị giao kết (08h15)",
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
      "Vi phạm nghiêm trọng nghĩa vụ của thương nhân thiết lập website TMĐT bán hàng theo Nghị định 52/2013/NĐ-CP và bị xử phạt vi phạm hành chính"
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
      "KHÔNG thuộc phạm vi áp dụng của Luật GDDT 51/2005/QH11 (Điều 1 loại trừ rõ văn bản về thừa kế)",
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
      "Xâm phạm quyền sở hữu trí tuệ — cụ thể là quyền tác giả (Copyright) đối với tác phẩm số",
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
      "Thương nhân phải xây dựng cơ chế cho phép khách hàng rà soát, sửa đổi lỗi nhập liệu và xác nhận lại thông tin giao dịch trước khi gửi đề nghị giao kết hợp đồng chính thức",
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
  }
];

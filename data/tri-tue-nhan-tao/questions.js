window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA['tri-tue-nhan-tao'] = window.SUBJECT_DATA['tri-tue-nhan-tao'] || {};
// Audited question bank for CNTT1140 (FIT NEU + Slide TS. Lưu Minh Tuấn + Bài tập & Đề thi NEU)
window.SUBJECT_DATA['tri-tue-nhan-tao'].topics = [
  {
    "id": "ttnt-ch1-overview",
    "name": "Chương 1 · Tổng quan về TTNT",
    "short": "Ch.1 Tổng quan"
  },
  {
    "id": "ttnt-ch2-agents",
    "name": "Chương 2 · Tác tử thông minh (PEAS)",
    "short": "Ch.2 Tác tử"
  },
  {
    "id": "ttnt-ch3-search",
    "name": "Chương 3 · Giải quyết vấn đề & Tìm kiếm",
    "short": "Ch.3 Tìm kiếm"
  },
  {
    "id": "ttnt-ch4-logic",
    "name": "Chương 4 · Lôgíc mệnh đề & Chứng minh tự động",
    "short": "Ch.4 Lôgíc"
  },
  {
    "id": "ttnt-ch5-knowledge",
    "name": "Chương 5 · Biểu diễn & Xử lý tri thức",
    "short": "Ch.5 Tri thức"
  },
  {
    "id": "ttnt-ch6-ml-ann-fuzzy",
    "name": "Chương 6 · Học máy, ANN, Lôgíc mờ & GA",
    "short": "Ch.6 ML/ANN/Mờ"
  }
];

window.SUBJECT_DATA['tri-tue-nhan-tao'].sources = [
  {
    "id": "FIT-NEU",
    "name": "64 câu chính thức FIT NEU (CNTT1140)",
    "short": "FIT-NEU",
    "desc": "Trọn bộ 64 câu hỏi lý thuyết & đáp án chuẩn trên trang fit.neu.edu.vn/post/tri-tue-nhan-tao-cntt-1140 (6 chương).",
    "durationMin": 60
  },
  {
    "id": "SLIDE-CHINH",
    "name": "Lý thuyết chuẩn Slide TS. Lưu Minh Tuấn",
    "short": "Slide chính",
    "desc": "Bộ câu hỏi Nhớ & Hiểu chắt lọc trực tiếp từ 186 trang Slide chính CNTT1140 (FIT - NCT - NEU).",
    "durationMin": 60
  },
  {
    "id": "DE-THI-NEU",
    "name": "Bài tập & Vận dụng Đề thi NEU",
    "short": "Bài tập & Đề NEU",
    "desc": "Bộ câu hỏi Vận dụng/tính toán chuẩn: PEAS, BFS/DFS/A*/Nhánh-Cận, Vương Hạo/Robinson, Suy diễn tiến-lùi, ANN & Lôgíc mờ.",
    "durationMin": 60
  }
];

window.SUBJECT_DATA['tri-tue-nhan-tao'].lectureLabels = {
  "1": "Chương 1 · Tổng quan TTNT",
  "2": "Chương 2 · Tác tử thông minh (PEAS)",
  "3": "Chương 3 · Giải quyết vấn đề & Tìm kiếm",
  "4": "Chương 4 · Lôgíc & Chứng minh tự động",
  "5": "Chương 5 · Biểu diễn & Xử lý tri thức",
  "6": "Chương 6 · Học máy, ANN, Mờ & GA"
};

window.SUBJECT_DATA['tri-tue-nhan-tao'].chapterToFilter = {
  "ttnt-tong-quan": {
    "lecture": "all",
    "topic": "all"
  },
  "ttnt-ch1-tong-quan": {
    "lecture": "1",
    "topic": "all"
  },
  "ttnt-ch2-tac-tu": {
    "lecture": "2",
    "topic": "all"
  },
  "ttnt-ch3-tim-kiem": {
    "lecture": "3",
    "topic": "all"
  },
  "ttnt-ch4-logic": {
    "lecture": "4",
    "topic": "all"
  },
  "ttnt-ch5-tri-thuc": {
    "lecture": "5",
    "topic": "all"
  },
  "ttnt-ch6-hoc-may": {
    "lecture": "6",
    "topic": "all"
  },
  "ttnt-cong-thuc-bai-tap": {
    "lecture": "all",
    "topic": "all"
  }
};

window.SUBJECT_DATA['tri-tue-nhan-tao'].matrixSpec = [
  {
    "lecture": 1,
    "clo": "Chương 1",
    "nho": 3,
    "hieu": 2,
    "van-dung": 0
  },
  {
    "lecture": 2,
    "clo": "Chương 2",
    "nho": 2,
    "hieu": 3,
    "van-dung": 1
  },
  {
    "lecture": 3,
    "clo": "Chương 3",
    "nho": 2,
    "hieu": 3,
    "van-dung": 3
  },
  {
    "lecture": 4,
    "clo": "Chương 4",
    "nho": 2,
    "hieu": 2,
    "van-dung": 3
  },
  {
    "lecture": 5,
    "clo": "Chương 5",
    "nho": 1,
    "hieu": 3,
    "van-dung": 2
  },
  {
    "lecture": 6,
    "clo": "Chương 6",
    "nho": 2,
    "hieu": 3,
    "van-dung": 3
  }
];

window.SUBJECT_DATA['tri-tue-nhan-tao'].matrixDurationMin = 60;
window.SUBJECT_DATA['tri-tue-nhan-tao'].searchPlaceholder = 'Tìm từ khóa (VD: PEAS, A*, Horn, Hamming, Hopfield)...';

window.SUBJECT_DATA['tri-tue-nhan-tao'].questions = [
  {
    "id": "tt001",
    "question": "Trí tuệ nhân tạo là gì?",
    "options": [
      "Trí tuệ máy móc",
      "Ngành của khoa học máy tính",
      "Trí tuệ con người",
      "Nơ ron sinh học"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 1 (TS. Lưu Minh Tuấn) và tài liệu FIT NEU, Trí tuệ nhân tạo (AI) là một ngành của khoa học máy tính nghiên cứu xây dựng các hệ thống thông minh."
  },
  {
    "id": "tt002",
    "question": "Hệ chuyên gia là:",
    "options": [
      "Hệ thống giải toán",
      "Hệ thống máy tính mô phỏng khả năng ra quyết định và giải quyết vấn đề của chuyên gia trong một lĩnh vực cụ thể",
      "Hệ thống truyền dữ liệu",
      "Hệ thống xử lý dữ liệu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Hệ chuyên gia (Expert System) là hệ thống máy tính mô phỏng khả năng ra quyết định và giải quyết vấn đề của chuyên gia trong một lĩnh vực cụ thể (ví dụ: MYCIN, DENDRAL)."
  },
  {
    "id": "tt003",
    "question": "Hệ thống giải trí là:",
    "options": [
      "Các chương trình trò chơi",
      "Hệ thống giải bài tập",
      "Hệ thống cả phần mềm và phần cứng",
      "hệ thống phần mềm quản lý"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo phân loại lĩnh vực ứng dụng TTNT trong slide Chương 1, hệ thống giải trí là các chương trình trò chơi (cờ vua, cờ vây, trò chơi trí tuệ)."
  },
  {
    "id": "tt004",
    "question": "NLP là viết tắt của:",
    "options": [
      "Null Language Processing",
      "Natural Language Processing",
      "Natural Language Program",
      "Natural Language Product"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "NLP là viết tắt của Natural Language Processing — Xử lý ngôn ngữ tự nhiên (giúp máy tính hiểu, diễn giải và tạo ra ngôn ngữ nói và viết của con người)."
  },
  {
    "id": "tt005",
    "question": "Học máy được hiểu là?",
    "options": [
      "Một lĩnh vực của trí tuệ nhân tạo",
      "Một lĩnh vực nằm trong học sâu",
      "Một lĩnh vực nằm trong thống kê kinh tế",
      "Một lĩnh vực trong toán học"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Học máy (Machine Learning) là một lĩnh vực nằm trong Trí tuệ nhân tạo (và Học sâu / Deep Learning mới nằm trong Học máy)."
  },
  {
    "id": "tt006",
    "question": "Vai trò của học máy là gì?",
    "options": [
      "Phát triển các phần mềm máy tính",
      "Nghiên cứu và xây dựng các kĩ thuật cho phép các hệ thống có thể \"học\"",
      "Nghiên cứu và phát triển các kĩ thuật tính toán",
      "Nghiên cứu và phát triển các robốt"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Vai trò cốt lõi của Học máy là nghiên cứu và xây dựng các kỹ thuật cho phép các hệ thống máy tính có thể tự 'học' từ dữ liệu và kinh nghiệm."
  },
  {
    "id": "tt007",
    "question": "Mạng nơ ron nhân tạo được hiểu là:",
    "options": [
      "Một mạng máy tính",
      "Nơ ron của bộ não con người",
      "Mô hình tính toán được xây dựng dựa trên các mạng nơ ron sinh học",
      "Không có phương án nào đúng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Mạng nơ-ron nhân tạo (ANN) là một mô hình tính toán được xây dựng mô phỏng theo cấu trúc và hoạt động của mạng nơ-ron sinh học."
  },
  {
    "id": "tt008",
    "question": "Trí tuệ con người trong lĩnh vực trí tuệ nhân tạo được hiểu đúng nhất là:",
    "options": [
      "Trí tuệ máy móc do con người tạo ra",
      "Đã có các định nghĩa về trí tuệ con người",
      "Độ thông minh của bộ não con người",
      "Chỉ có dấu hiệu nhận biết"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 1, trí tuệ con người ĐÃ có các định nghĩa cụ thể (Alan Turing, từ điển Webster, tâm lý học với 4 thao tác), khác với trí tuệ máy chỉ mới có dấu hiệu nhận biết."
  },
  {
    "id": "tt009",
    "question": "Trí tuệ máy được hiểu đúng nhất là:",
    "options": [
      "Trí tuệ do con người tạo ra cho máy móc",
      "Chỉ có dấu hiệu nhận biết",
      "Độ thông minh của người máy",
      "Đã có các định nghĩa cụ thể"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 1, khác với trí tuệ con người đã có định nghĩa, trí tuệ máy hiện chỉ có các dấu hiệu để nhận biết và 8 khả năng đặc trưng."
  },
  {
    "id": "tt010",
    "question": "Người máy là?",
    "options": [
      "Một loại máy móc do con người tạo ra",
      "Một loại máy có thể thực hiện những công việc tự động bằng sự điều khiển của máy tính",
      "Một loại máy có thể thực hiện những công việc một cách tự động",
      "Không có phương án nào đúng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo định nghĩa trong slide Chương 1 & FIT NEU, người máy (Robot) là loại máy có thể thực hiện công việc tự động dưới sự điều khiển của máy tính hoặc vi mạch."
  },
  {
    "id": "tt011",
    "question": "Tác tử trong trí tuệ nhân tạo là gì?",
    "options": [
      "Một chương trình phần mềm có thể tự sao chép",
      "Một thực thể có thể cảm nhận môi trường và hành động lên nó",
      "Một hệ thống lưu trữ dữ liệu lớn",
      "Một thuật toán tìm kiếm tối ưu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tác tử (Agent) là bất kỳ thực thể nào có khả năng cảm nhận môi trường thông qua cảm biến (sensors) và tác động lên môi trường thông qua bộ kích hoạt (actuators)."
  },
  {
    "id": "tt012",
    "question": "Đa tác tử là:",
    "options": [
      "Một hệ thống gồm nhiều tác tử (agent) phụ thuộc nhau, để giải quyết một hoặc nhiều vấn đề chung khác nhau",
      "Một hệ thống gồm nhiều tác tử (agent) độc lập, tương tác với nhau để giải quyết một vấn đề chung hoặc thực hiện một nhiệm vụ nào đó",
      "Một hệ thống gồm các tác tử tự sao chép",
      "Một thuật toán tìm kiếm nào đó"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Hệ đa tác tử (Multi-agent System) gồm nhiều tác tử độc lập, tương tác với nhau để giải quyết một vấn đề chung hoặc thực hiện nhiệm vụ cụ thể."
  },
  {
    "id": "tt013",
    "question": "Thành phần nào không nằm trong mô hình PEAS?",
    "options": [
      "Độ đo hiệu năng (Performance measure)",
      "Môi trường (Environment)",
      "Bộ điều khiển hành động (Action controller)",
      "Cảm biến (Sensor)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Mô hình PEAS gồm 4 thành phần: Performance measure (Độ đo hiệu năng), Environment (Môi trường), Actuators (Bộ kích hoạt), Sensors (Cảm biến). 'Action controller' không thuộc PEAS."
  },
  {
    "id": "tt014",
    "question": "Đâu là tác tử học?",
    "options": [
      "Bộ điều nhiệt cơ học",
      "Tác tử tìm kiếm Google",
      "Robot có khả năng thích nghi với địa hình mới",
      "Cửa tự động đóng mở"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Robot có khả năng tự điều chỉnh, thích nghi với địa hình mới qua kinh nghiệm là tác tử học; bộ điều nhiệt cơ học và cửa tự động là tác tử phản xạ đơn giản."
  },
  {
    "id": "tt015",
    "question": "Tác tử phản xạ đơn giản hoạt động dựa trên:",
    "options": [
      "Tri thức thu thập từ quá khứ",
      "Mục tiêu dài hạn",
      "Cảm nhận hiện tại và luật điều kiện-hành động",
      "Suy diễn logic phức tạp"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tác tử phản xạ đơn giản (Simple Reflex Agent) chọn hành động chỉ dựa trên cảm nhận hiện tại kết hợp với tập luật điều kiện – hành động (if-then), không lưu lịch sử."
  },
  {
    "id": "tt016",
    "question": "Tính \"tự trị\" của một tác tử thể hiện ở khả năng:",
    "options": [
      "Thực hiện chính xác lệnh đã lập trình",
      "Phản ứng nhanh với môi trường",
      "Quyết định hành vi dựa trên kinh nghiệm riêng",
      "Chạy các chương trình nền hiệu quả"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tính tự trị (Autonomy) thể hiện ở việc tác tử quyết định hành vi dựa trên kinh nghiệm và tri thức của chính mình thay vì chỉ lệ thuộc tri thức lập trình cứng từ đầu."
  },
  {
    "id": "tt017",
    "question": "Tác tử hướng mục đích (mục tiêu) cần có khả năng:",
    "options": [
      "Tự động tạo cảm biến",
      "Lập kế hoạch để đạt mục tiêu",
      "Hành động ngẫu nhiên",
      "Lưu trữ toàn bộ trạng thái môi trường"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tác tử hướng mục đích (Goal-based Agent) không chỉ phản ứng mà còn cần khả năng lập kế hoạch (tìm kiếm chuỗi hành động) để đạt tới mục tiêu đề ra."
  },
  {
    "id": "tt018",
    "question": "Trong môi trường \"không xác định\", điều gì là đúng?",
    "options": [
      "Kết quả hành động luôn có thể dự đoán",
      "Môi trường không thay đổi khi tác tử hoạt động",
      "Kết quả hành động có thể thay đổi không lường trước",
      "Chỉ có một tác tử tồn tại"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Môi trường không xác định (Non-deterministic / Stochastic) là môi trường mà trạng thái kế tiếp không hoàn toàn xác định trước bởi trạng thái hiện tại và hành động — kết quả có yếu tố ngẫu nhiên/không lường trước."
  },
  {
    "id": "tt019",
    "question": "Tác tử hướng lợi ích khác tác tử hướng mục đích (mục tiêu) ở điểm chủ yếu nào?",
    "options": [
      "Không cần cảm biến",
      "Không cần mục tiêu cụ thể",
      "Cân nhắc mức độ lợi ích của các hành động",
      "Chỉ sử dụng bảng điều khiển"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tác tử hướng lợi ích (Utility-based Agent) đánh giá mức độ 'có lợi' (hàm hữu ích / utility) để chọn phương án tối ưu nhất khi có nhiều cách đạt mục tiêu hoặc nhiều mục tiêu xung đột."
  },
  {
    "id": "tt020",
    "question": "Môi trường nào sau đây được coi là \"động\"?",
    "options": [
      "Môi trường thay đổi khi tác tử không hành động",
      "Môi trường không thay đổi trong suốt quá trình tác tử hoạt động",
      "Môi trường chứa một tác tử duy nhất",
      "Môi trường có trạng thái rời rạc"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Môi trường động (Dynamic) là môi trường tự thay đổi ngay cả khi tác tử đang suy nghĩ hoặc không hành động (ví dụ: lái xe taxi ngoài đường phố)."
  },
  {
    "id": "tt021",
    "question": "Tác tử phản xạ có trạng thái khác tác tử phản xạ đơn giản ở điểm nào?",
    "options": [
      "Có khả năng học tập từ dữ liệu lớn",
      "Không cần cảm biến",
      "Lưu trữ trạng thái nội tại để phản ánh những phần không quan sát được của môi trường",
      "Không cần bộ kích hoạt"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tác tử phản xạ có trạng thái (Model-based Reflex Agent) lưu trữ trạng thái nội tại (internal state) để theo dõi các phần môi trường không quan sát trực tiếp được."
  },
  {
    "id": "tt022",
    "question": "Giải quyết vấn đề (Solving problem) trong trí tuệ nhân tạo là:",
    "options": [
      "Xử lý một vấn đề nào đó xảy ra trong đời sống thường nhật",
      "Giải quyết một bài toán nào đó trong trí tuệ nhân tạo",
      "Phát triển một ứng dụng trí tuệ nhân tạo",
      "Giải quyết một bài toán trong lĩnh vực máy tính và công nghệ thông tin"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Giải quyết vấn đề (Solving problem) trong TTNT là quá trình giải quyết một bài toán nào đó bằng các phương pháp biểu diễn và tìm kiếm/suy diễn của TTNT."
  },
  {
    "id": "tt023",
    "question": "Các phương pháp giải quyết vấn đề chủ yếu có thể kể đến là:",
    "options": [
      "Giải bài toán nhờ một chuyên gia, tìm kiếm heuristic, phương pháp Thử và Sai, phương pháp Nhánh - Cận",
      "Tính toán nhờ một giải thuật, tìm kiếm heuristic, phương pháp Thử và Sai, phương pháp Nhánh - Cận",
      "Giải bài toán nhờ một chuyên gia, sử dụng chat GPT, phương pháp vét cạn, phương pháp Nhánh - Cận",
      "Giải bài toán bằng một phần mềm chuyên dụng, tìm kiếm bằng công cụ Google Search, phương pháp Thử và Sai, phương pháp Nhánh - Cận"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 3 & FIT NEU, các phương pháp giải quyết vấn đề chủ yếu gồm: tính toán nhờ một giải thuật, tìm kiếm heuristic, phương pháp Thử và Sai, phương pháp Nhánh - Cận."
  },
  {
    "id": "tt024",
    "question": "Vấn đề được chia thành các loại chủ yếu là:",
    "options": [
      "Vấn đề phát biểu chính xác và vấn đề phát biểu đúng đắn",
      "Vấn đề phát biểu hoàn chỉnh và vấn đề phát biểu không hoàn chỉnh",
      "Vấn đề phát biểu vô hạn và vấn đề phát biểu hữu hạn",
      "Vấn đề phát biểu hoàn chỉnh, vấn đề phát biểu không hoàn chỉnh và vấn đề phát biểu bán hoàn chỉnh"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo cách phân loại trong slide Chương 3, vấn đề được chia thành 2 loại chính: vấn đề phát biểu hoàn chỉnh (well-defined) và vấn đề phát biểu không hoàn chỉnh (ill-defined)."
  },
  {
    "id": "tt025",
    "question": "Hệ thống GQVĐ:",
    "options": [
      "Chỉ có cơ sở dữ liệu",
      "Vừa có cơ sở dữ liệu và vừa cơ sở tri thức",
      "Chỉ có cơ sở tri thức",
      "Không có phương án nào đúng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 3 (ví dụ hệ MYCIN), hệ thống giải quyết vấn đề của TTNT gồm cả cơ sở dữ liệu (CSDL) và cơ sở tri thức (CSTT)."
  },
  {
    "id": "tt026",
    "question": "Biểu diễn một vấn đề trong KGTT cần biết",
    "options": [
      "Trạng thái ban đầu (bài toán cần giải), tập các toán tử, tập các trạng thái kết thúc (trạng thái đích)",
      "Trạng thái ban đầu (bài toán cần giải), một toán tử, tập các trạng thái kết thúc (trạng thái đích)",
      "Trạng thái ban đầu (bài toán cần giải), tập các toán tử, một trạng thái kết thúc (trạng thái đích)",
      "Trạng thái ban đầu (bài toán cần giải), một toán tử, một trạng thái kết thúc (trạng thái đích)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Biểu diễn bài toán trong không gian trạng thái (KGTT) cần xác định 3 thành phần: trạng thái ban đầu, tập các toán tử (quy tắc chuyển trạng thái) và tập các trạng thái kết thúc (đích)."
  },
  {
    "id": "tt027",
    "question": "Để biểu diễn một vấn đề trong KGTT thì việc đầu tiên cần thực hiện là:",
    "options": [
      "Xác định trạng thái ban đầu (bài toán cần giải), tập các toán tử, tập các trạng thái kết thúc (trạng thái đích)",
      "Tìm dạng biểu diễn thích hợp của các trạng thái",
      "Trạng thái ban đầu (bài toán cần giải), một toán tử, tập các trạng thái kết thúc (trạng thái đích)",
      "Trạng thái ban đầu (bài toán cần giải), một toán tử, một trạng thái kết thúc (trạng thái đích)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Bẫy hay gặp: Trước khi liệt kê 3 thành phần KGTT, việc ĐẦU TIÊN cần làm là tìm dạng biểu diễn thích hợp cho các trạng thái (ví dụ bộ số, ma trận, tọa độ)."
  },
  {
    "id": "tt028",
    "question": "Khi biểu diễn một vấn đề thông qua các trạng thái và các toán tử thì việc tìm lời giải của vấn đề được quy về việc:",
    "options": [
      "Tìm cây nghiệm",
      "Tìm đường đi từ trạng thái ban đầu tới một trạng thái kết thúc nào đó",
      "Tìm cây tìm kiếm",
      "Tìm cây nhị phân"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Khi biểu diễn vấn đề bằng không gian trạng thái (đỉnh = trạng thái, cung = toán tử), tìm lời giải được quy về tìm một đường đi từ trạng thái ban đầu tới một trạng thái kết thúc."
  },
  {
    "id": "tt029",
    "question": "Trong kỹ thuật tìm kiếm theo chiều rộng, tại mỗi bước ta sẽ chọn trạng thái để phát triển là:",
    "options": [
      "Trạng thái được sinh ra trước các trạng thái chờ phát triển khác",
      "Trạng thái được sinh ra sau các trạng thái chờ phát triển khác",
      "Trạng thái được sinh ra ngẫu nhiên",
      "Trạng thái được sinh ra do người dùng tự chọn"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tìm kiếm theo chiều rộng (BFS) dùng danh sách L kiểu hàng đợi (FIFO — thêm vào cuối, lấy ở đầu), nên luôn chọn phát triển trạng thái được sinh ra trước nhất."
  },
  {
    "id": "tt030",
    "question": "Trong kỹ thuật tìm kiếm theo chiều sâu, tại mỗi bước ta sẽ chọn trạng thái để phát triển là:",
    "options": [
      "Trạng thái được sinh ra trước các trạng thái chờ phát triển",
      "Trạng thái được sinh ra sau cùng trong số các trạng thái chờ phát triển",
      "Trạng thái được sinh ra ngẫu nhiên",
      "Trạng thái được sinh ra sau một số trạng thái chờ phát triển"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tìm kiếm theo chiều sâu (DFS) dùng danh sách L kiểu ngăn xếp (LIFO — thêm vào đầu, lấy ở đầu), nên luôn chọn phát triển trạng thái được sinh ra sau cùng."
  },
  {
    "id": "tt031",
    "question": "Đồ thị VÀ/HOẶC (AND/OR):",
    "options": [
      "Là mạng lưới giao thông",
      "Mô tả việc quy vấn đề về các vấn đề con",
      "Là mạng LAN",
      "Đồ thị biểu diễn hàm số toán học"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Đồ thị VÀ/HOẶC (AND/OR) là đồ thị có hướng đặc biệt dùng để mô tả phương pháp quy một vấn đề lớn về các vấn đề con."
  },
  {
    "id": "tt032",
    "question": "Mệnh đề là:",
    "options": [
      "Mệnh lệnh cần thực hiện",
      "Phát biểu khẳng định tính ĐÚNG/SAI (True/False)",
      "Câu phát biểu của người dùng",
      "Công cụ lập trình"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Mệnh đề (Statement/Proposition) là một phát biểu khẳng định có giá trị chân lý xác định là ĐÚNG (True) hoặc SAI (False), không thể vừa đúng vừa sai."
  },
  {
    "id": "tt033",
    "question": "Câu trong lôgíc mệnh đề:",
    "options": [
      "Được cấu tạo từ các ký hiệu sơ cấp theo các luật: Tất cả các ký hiệu mệnh đề, ký hiệu chân lý,…đều là câu",
      "Được cấu tạo từ các ký tự, dấu ngắt câu,…trong bảng từ điển",
      "Gồm chủ ngữ và vị ngữ.",
      "Không có phương án nào đúng."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Câu (Sentence) trong lôgíc mệnh đề được cấu tạo từ các ký hiệu sơ cấp theo các luật cú pháp: mọi ký hiệu mệnh đề, ký hiệu chân lý (True/False) đều là câu."
  },
  {
    "id": "tt034",
    "question": "Công thức trong lôgíc mệnh đề:",
    "options": [
      "Là câu bất kỳ",
      "Là câu hợp lệ",
      "Là công thức tính toán",
      "Để tính toán giá trị lôgíc"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo định nghĩa trong slide Chương 4 & FIT NEU, công thức (Formula / WFF) trong lôgíc mệnh đề là một câu hợp lệ theo đúng luật cú pháp."
  },
  {
    "id": "tt035",
    "question": "Các câu trong ngôn ngữ biểu diễn tri thức gồm:",
    "options": [
      "Cú pháp và Ngữ nghĩa",
      "Chủ ngữ và vị ngữ",
      "Trạng ngữ, chủ ngữ và vị ngữ",
      "Tri thức, chủ ngữ và vị ngữ"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Mọi ngôn ngữ biểu diễn tri thức nói chung và lôgíc nói riêng đều gồm 2 thành phần cốt lõi của câu: Cú pháp (Syntax) và Ngữ nghĩa (Semantics)."
  },
  {
    "id": "tt036",
    "question": "Cú pháp trong lôgíc mệnh đề được hiểu là:",
    "options": [
      "Ngữ pháp của câu",
      "Tập các ký hiệu và tập các luật xây dựng công thức",
      "Ngữ nghĩa của câu",
      "Quy định luật tạo ra biểu thức"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Cú pháp (Syntax) trong lôgíc mệnh đề là tập các ký hiệu và tập các luật quy định cách ghép chúng để xây dựng công thức hợp lệ."
  },
  {
    "id": "tt037",
    "question": "Ngữ nghĩa trong lôgíc mệnh đề:",
    "options": [
      "Xác định giá trị Đúng (True) của các câu",
      "Xác định ý nghĩa của các công thức",
      "Xác định giá trị Sai (False) của các câu",
      "Xác định ý nghĩa của các câu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Ngữ nghĩa (Semantics) trong lôgíc mệnh đề xác định ý nghĩa (giá trị chân lý dưới các phép gán) của các công thức."
  },
  {
    "id": "tt038",
    "question": "Dạng chuẩn HỘI (CNF - Conjunctive Normal Form) là:",
    "options": [
      "Tuyển của các biểu thức hội",
      "Hội của các biểu thức tuyển/literal",
      "Gồm phép toán VÀ (AND) và phép kéo theo",
      "Biểu thức lôgíc bất kỳ"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Dạng chuẩn HỘI (CNF — Conjunctive Normal Form) là phép HỘI (∧) của các biểu thức TUYỂN (∨) các literal (hoặc bản thân các literal)."
  },
  {
    "id": "tt039",
    "question": "Dạng chuẩn TUYỂN (DNF - Disjunctive Normal Form) là:",
    "options": [
      "Tuyển của các biểu thức hội/literal",
      "Hội của các biểu thức tuyển",
      "Gồm phép toán VÀ (AND) và phép kéo theo",
      "Biểu thức lôgíc bất kỳ"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Dạng chuẩn TUYỂN (DNF — Disjunctive Normal Form) là phép TUYỂN (∨) của các biểu thức HỘI (∧) các literal (hoặc bản thân các literal)."
  },
  {
    "id": "tt040",
    "question": "Dạng chuẩn Horn (câu Horn) là:",
    "options": [
      "Tuyển của các biểu thức hội",
      "Hội của các biểu thức tuyển, trong đó các biểu thức tuyển có nhiều nhất 1 ký hiệu khẳng định (literal dương)",
      "Tuyển của các biểu thức HỘI, trong đó các biểu thức HỘI có nhiều nhất 1 ký hiệu khẳng định (literal dương)",
      "Gồm phép toán VÀ (AND) và phép kéo theo"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Câu Horn (dạng chuẩn Horn) là dạng đặc biệt của CNF: là hội của các biểu thức tuyển, trong đó mỗi biểu thức tuyển có nhiều nhất 1 literal dương (ký hiệu khẳng định)."
  },
  {
    "id": "tt041",
    "question": "Ý nghĩa của các tính chất, các luật trong lôgíc mệnh đề:",
    "options": [
      "Cho biết các đặc trưng của biểu thức lôgíc.",
      "Để biến đổi các biểu thức lôgíc về một trong các dạng chuẩn",
      "Cho biết tính phức tạp của biểu thức lôgíc",
      "Cho biết dạng chuẩn của biểu thức lôgíc"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Các tính chất (giao hoán, kết hợp, phân phối, De Morgan) và các luật biến đổi tương đương được dùng để chuẩn hóa công thức lôgíc về dạng chuẩn (CNF, DNF hoặc Horn)."
  },
  {
    "id": "tt042",
    "question": "Tri thức được hiểu là:",
    "options": [
      "Học thức của con người",
      "Mô tả thế giới bên ngoài dưới dạng sao cho các máy tính thông minh có thể hiểu được",
      "Hiểu biết của con người về xã hội",
      "Các thông tin máy tính cung cấp cho con người"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 5 & FIT NEU, tri thức (Knowledge) là mô tả thế giới bên ngoài dưới dạng cấu trúc sao cho máy tính thông minh có thể hiểu và suy diễn được."
  },
  {
    "id": "tt043",
    "question": "Tri thức là:",
    "options": [
      "Các đại lượng mang tính định lượng",
      "Bit, số nguyên, mảng",
      "Các kết quả tính toán con người nhận được từ máy tính",
      "Các đại lượng mang tính định tính"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Phân biệt chuẩn slide Chương 5: Dữ liệu là đại lượng mang tính ĐỊNH LƯỢNG (bit, số nguyên, mảng), còn Tri thức là đại lượng mang tính ĐỊNH TÍNH."
  },
  {
    "id": "tt044",
    "question": "Tri thức được phân loại thành các loại chính là:",
    "options": [
      "Tri thức tính toán, tri thức định tính",
      "Tri thức định lượng, tri thức định tính",
      "Tri thức định lượng, tri thức lập luận",
      "Tri thức định tính, tri thức bán tự động"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 5, tri thức được phân thành 2 loại chính: tri thức định lượng (gắn với hàm đánh giá/tính toán) và tri thức định tính."
  },
  {
    "id": "tt045",
    "question": "Tri thức định tính bao gồm các loại chủ yếu là:",
    "options": [
      "Tri thức thủ tục, tri thức mô tả, tri thức định lượng",
      "Tri thức thủ tục, tri thức mô tả, tri thức điều khiển",
      "Tri thức định lượng, tri thức mô tả, tri thức điều khiển",
      "Tri thức thủ tục, tri thức điều khiển, tri thức định lượng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Tri thức định tính gồm 3 loại chủ yếu: tri thức thủ tục (cách làm), tri thức mô tả (sự vật/quan hệ) và tri thức điều khiển (chiến lược chọn luật/suy diễn)."
  },
  {
    "id": "tt046",
    "question": "Phương pháp biểu diễn tri thức bằng lôgíc hình thức là:",
    "options": [
      "Tri thức được thể hiện qua các biến lôgíc",
      "Tri thức được thể hiện qua các biểu thức lôgíc",
      "Tri thức được thể hiện qua các phép toán lôgíc",
      "Tri thức được thể hiện qua các hình thức khác nhau"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Biểu diễn tri thức bằng lôgíc hình thức là phương pháp thể hiện các tri thức và sự kiện thông qua các biểu thức lôgíc."
  },
  {
    "id": "tt047",
    "question": "Phương pháp biểu diễn tri thức bằng luật sản xuất là:",
    "options": [
      "Tri thức được thể hiện qua các biểu thức lôgíc ở dạng chuẩn hội",
      "Tri thức được thể hiện qua các sự kiện",
      "Tri thức được thể hiện qua các biểu thức lôgíc ở dạng chuẩn Horn",
      "Tri thức được thể hiện qua các biểu thức lôgíc ở dạng chuẩn hoặc"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Luật sản xuất dạng IF P1 ∧ P2 ∧ ... ∧ Pn THEN Q tương đương ¬P1 ∨ ¬P2 ∨ ... ∨ ¬Pn ∨ Q — có đúng 1 literal dương nên chính là dạng chuẩn Horn."
  },
  {
    "id": "tt048",
    "question": "Phương pháp biểu diễn tri thức bằng khung tri thức (Frame) là:",
    "options": [
      "Tri thức gồm tập hợp các bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Giá trị (Value))",
      "Tri thức gồm một bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Giá trị (Value))",
      "Tri thức gồm hai hoặc ba bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Giá trị (Value))",
      "Tri thức gồm tập hợp các bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Véc tơ (Vector))"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Khung tri thức (Frame) biểu diễn tri thức về một đối tượng/khái niệm bằng một TẬP HỢP các bộ ba tham số O-A-V (Object – Attribute – Value)."
  },
  {
    "id": "tt049",
    "question": "Trong phương pháp biểu diễn tri thức bằng mạng ngữ nghĩa (semantic) thì mạng ngữ nghĩa gồm:",
    "options": [
      "Một mạng không dây (Wifi)",
      "Một mạng cục bộ LAN",
      "Mạng ngữ nghĩa gồm các nút biểu diễn các sự kiện của đối tượng và giữa các nút có quan hệ với nhau bằng các cung",
      "Một mạng nơ ron nhân tạo"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Mạng ngữ nghĩa (Semantic Network) là đồ thị gồm các nút (nodes) biểu diễn các đối tượng/khái niệm/sự kiện và các cung có hướng (arcs) biểu diễn quan hệ giữa chúng."
  },
  {
    "id": "tt050",
    "question": "Suy diễn tri thức là:",
    "options": [
      "Cơ chế liên kết các tri thức đã có để làm giảm bớt tri thức",
      "Cơ chế loại bỏ bớt các tri thức không có ý nghĩa",
      "Cơ chế xác định tất cả các tri thức của hệ thống có sử dụng tri thức",
      "Cơ chế liên kết các tri thức đã có để suy ra tri thức mới"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Suy diễn tri thức là cơ chế liên kết, kết hợp các tri thức và sự kiện đã có trong cơ sở tri thức để suy ra tri thức/kết luận mới."
  },
  {
    "id": "tt051",
    "question": "Suy diễn tri thức gồm 2 loại phổ biến là:",
    "options": [
      "Suy diễn tiến, suy diễn lùi",
      "Suy diễn tiến, suy diễn ngang bằng",
      "Suy ngẫu nhiên, suy diễn lùi",
      "Suy diễn dựa trên ngôn ngữ tự nhiên, suy diễn dựa trên ảnh"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Hai chiến lược suy diễn tri thức phổ biến nhất trên hệ luật sản xuất là suy diễn tiến (forward chaining) và suy diễn lùi (backward chaining)."
  },
  {
    "id": "tt052",
    "question": "Học máy là:",
    "options": [
      "Máy học như con người",
      "Máy bắt chước con người",
      "Ngành khoa học nghiên cứu các thuật toán cho phép máy tính có thể học được các khái niệm",
      "Lĩnh vực thuộc khoa học dữ liệu"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Theo slide Chương 6 & FIT NEU, Học máy (Machine Learning) là ngành khoa học nghiên cứu các thuật toán cho phép máy tính có thể học được các khái niệm (concept) từ dữ liệu."
  },
  {
    "id": "tt053",
    "question": "Các giai đoạn quan trọng của hệ thống học máy có thể gồm:",
    "options": [
      "Thu thập dữ liệu, tiền xử lý dữ liệu",
      "Xử lý dữ liệu, trực quan hóa dữ liệu",
      "Kiểm tra, kiểm thử",
      "Huấn luyện, kiểm thử"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Hai giai đoạn cốt lõi của một hệ thống học máy là Huấn luyện (Training — xây dựng mô hình) và Kiểm thử (Testing — đánh giá mô hình)."
  },
  {
    "id": "tt054",
    "question": "Hai nhóm giải thuật học máy chủ yếu là:",
    "options": [
      "Học có giám sát, học bán giám sát",
      "Học có giám sát, học không giám sát",
      "Học có giám sát, học tăng cường",
      "Học bán giám sát, học tăng cường"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Hai nhóm giải thuật học máy chủ yếu và nền tảng nhất là Học có giám sát (Supervised Learning) và Học không giám sát (Unsupervised Learning)."
  },
  {
    "id": "tt055",
    "question": "Nhóm các thuật toán học máy có giám sát có thể là:",
    "options": [
      "Máy véc tơ hỗ trợ (SVM - Support Vector Machine); Các kỹ thuật cây quyết định & rừng ngẫu nhiên; Phân lớp dựa trên xác suất; Các kỹ thuật hồi quy",
      "Máy véc tơ hỗ trợ (SVM - Support Vector Machine): Kỹ thuật phân cụm dữ liệu K-means; phân lớp dựa trên xác suất; Phân lớp dựa trên K-láng giềng gần nhất",
      "Quản lý giá trị thu được (EVM - Earned Value Management); Phân tích thành phần suy biến; Phân lớp dựa trên xác suất; Phân lớp dựa trên K-láng giềng gần nhất",
      "Kỹ thuật phân cụm dữ liệu dựa trên lưới; Phân tích thành phần suy biến, Phân lớp dựa trên xác suất; Phân lớp dựa trên K-láng giềng gần nhất"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "SVM, Cây quyết định/Rừng ngẫu nhiên, Phân lớp xác suất (Naive Bayes), KNN và Hồi quy đều học từ dữ liệu có nhãn → thuộc nhóm học có giám sát. K-means và phân cụm theo lưới/mật độ là không giám sát."
  },
  {
    "id": "tt056",
    "question": "Nhóm các thuật toán học máy không giám sát có thể là:",
    "options": [
      "Phân cụm dữ liệu dựa trên lưới; Phân cụm dữ liệu dựa trên mật độ; Kỹ thuật hồi quy tuyến tính",
      "Phân cụm dữ liệu dựa trên mật độ; Phân cụm dữ liệu dựa trên lưới; Kỹ thuật K-láng giềng gần nhất",
      "Phân cụm dữ liệu dựa trên lưới; Phân cụm dữ liệu dựa trên mật độ; Phân cụm phân hoạch dữ liệu",
      "Phân cụm dữ liệu dựa trên mật độ; Phân cụm dữ liệu dựa trên lưới; Kỹ thuật cây quyết định CART"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Phân cụm dữ liệu (dựa trên lưới, dựa trên mật độ, phân hoạch như K-means) học từ dữ liệu không nhãn → thuộc nhóm học không giám sát. Hồi quy tuyến tính, KNN, CART đều là có giám sát."
  },
  {
    "id": "tt057",
    "question": "Mạng nơ ron nhân tạo là:",
    "options": [
      "Một mạng cục bộ LAN",
      "Một công cụ tính toán",
      "Một mạng diện rộng WAN",
      "Mạng Internet"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Mạng nơ-ron nhân tạo (ANN) không phải mạng máy tính (LAN/WAN/Internet) mà là một công cụ/mô hình tính toán mô phỏng nơ-ron sinh học."
  },
  {
    "id": "tt058",
    "question": "Mô hình nơ ron nhân tạo:",
    "options": [
      "Thể hiện cấu trúc của mạng nơ ron nhân tạo",
      "Thể hiện cấu tạo của nơ ron nhân tạo",
      "Thể hiện hình ảnh trực quan của nơ ron",
      "Thể hiện cấu tạo của nơ ron sinh học"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Mô hình nơ-ron nhân tạo mô tả cấu tạo toán học của MỘT nơ-ron nhân tạo (tín hiệu vào s_j, trọng số w_j, hàm tổng Net, hàm kích hoạt g và đầu ra out)."
  },
  {
    "id": "tt059",
    "question": "Mạng nơ ron nhân tạo được phân loại dựa trên kiểu liên kết gồm:",
    "options": [
      "Mạng nơ ron một lớp, mạng nơ ron nhiều lớp",
      "Mạng nơ ron một lớp, mạng nơ ron hồi qui",
      "Mạng nơ ron truyền thẳng, mạng nơ ron hồi qui",
      "Mạng nơ ron nhiều lớp, mạng nơ ron truyền thẳng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Phân loại ANN theo KIỂU LIÊN KẾT gồm: mạng truyền thẳng (Feed-forward) và mạng hồi quy (Recurrent). Còn 'một lớp / nhiều lớp' là phân loại theo SỐ LỚP."
  },
  {
    "id": "tt060",
    "question": "Kỹ thuật học tham số trong mạng nơ ron nhằm:",
    "options": [
      "Hiệu chỉnh các trọng số liên kết",
      "Hiệu chỉnh cấu trúc của ANN (số lớp, số nơ ron trong 1 lớp,….).",
      "Hiệu chỉnh hàm kích hoạt tại các nơ ron.",
      "Hiệu chỉnh số tín hiệu vào tại các nơ ron."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Kỹ thuật học tham số (Parameter learning) trong ANN chỉ giữ nguyên kiến trúc và hiệu chỉnh các trọng số liên kết (W) để giảm sai số."
  },
  {
    "id": "tt061",
    "question": "Kỹ thuật học cấu trúc trong mạng nơ ron nhằm:",
    "options": [
      "Hiệu chỉnh các trọng số liên kết.",
      "Hiệu chỉnh hàm kích hoạt tại các nơ ron.",
      "Hiệu chỉnh cấu trúc của ANN (số lớp, số nơ ron trong 1 lớp,….)",
      "Hiệu chỉnh số tín hiệu vào tại các nơ ron."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Kỹ thuật học cấu trúc (Structural learning) nhằm hiệu chỉnh chính cấu trúc của ANN như số lớp, số nơ-ron trong mỗi lớp hoặc thêm/bớt liên kết."
  },
  {
    "id": "tt062",
    "question": "Lôgíc mờ được phát triển từ lý thuyết tập mờ để:",
    "options": [
      "Thực hiện tính toán các giá trị lôgíc cổ điển.",
      "Thực hiện lập luận một cách xấp xỉ",
      "Lập luận chính xác theo lôgíc cổ điển.",
      "Là ứng dụng của lý thuyết tập rõ để xử lý các giá trị trong thế giới thực cho các bài toán phức tạp."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Lôgíc mờ (Fuzzy Logic) phát triển từ lý thuyết tập mờ của L. Zadeh nhằm thực hiện lập luận xấp xỉ với thông tin không chắc chắn/mơ hồ thay vì đúng/sai tuyệt đối."
  },
  {
    "id": "tt063",
    "question": "Chỉ số mờ của một tập mờ:",
    "options": [
      "Được xác định dựa vào 2 tập mờ khác nhau.",
      "Được xác định dựa vào tập mờ và tập rõ gần tập mờ nhất",
      "Không phụ thuộc vào loại khoảng cách giữa 2 tập mờ.",
      "Được xác định dựa vào tập mờ và một tập rõ bất kỳ."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Chỉ số mờ (Fuzziness Index) đo độ 'mờ' của một tập mờ dựa trên khoảng cách (Hamming hoặc Ơclít) giữa tập mờ đó và tập rõ gần nó nhất (ngưỡng 0.5)."
  },
  {
    "id": "tt064",
    "question": "Các bài toán khai phá dữ liệu phổ biến gồm:",
    "options": [
      "Khai phá tập mục thường xuyên (Frequent Itemset Mining), khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification), phân cụm (Clustering)",
      "Khai phá tập mục thường xuyên (Frequent Itemset Mining), khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification), tiền xử lý dữ liệu",
      "Trực quan hóa dữ liệu, Khai phá tập mục thường xuyên (Frequent Itemset Mining), khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification)",
      "Khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification), phân cụm (Clustering), thu thập dữ liệu."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "FIT-NEU"
    ],
    "explanation": "Các bài toán khai phá dữ liệu phổ biến gồm: khai phá tập mục thường xuyên, khai phá luật kết hợp, phân lớp, hồi quy và phân cụm (tiền xử lý/trực quan hóa/thu thập chỉ là các bước trong quy trình KDD)."
  },
  {
    "question": "Ai là người khởi xướng những ý tưởng nền tảng đầu tiên về máy tính và trí tuệ nhân tạo vào năm 1930?",
    "options": [
      "John McCarthy",
      "Alan Turing",
      "Marvin Minsky",
      "Claude Shannon"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo bảng mốc lịch sử slide Chương 1 (TS. Lưu Minh Tuấn), năm 1930 Alan Turing đề xuất ý tưởng máy Turing và đặt nền móng đầu tiên cho TTNT.",
    "id": "tt065"
  },
  {
    "question": "Sự kiện đánh dấu sự ra đời chính thức của lĩnh vực Trí tuệ nhân tạo (với các nhà khoa học J. McCarthy, M. Minsky, A. Newell, C. Shannon, H. Simon) diễn ra vào năm nào?",
    "options": [
      "1945",
      "1956",
      "1965",
      "1972"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Hội thảo Dartmouth năm 1956 do J. McCarthy, M. Minsky, A. Newell, C. Shannon và H. Simon khởi xướng là mốc ra đời chính thức của ngành TTNT.",
    "id": "tt066"
  },
  {
    "question": "Ngôn ngữ lập trình nào nổi tiếng dành cho nghiên cứu Trí tuệ nhân tạo ra đời tại Viện Công nghệ Massachusetts (MIT) vào năm 1960?",
    "options": [
      "Python",
      "Prolog",
      "LISP",
      "Fortran"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo slide Chương 1, năm 1960 ngôn ngữ LISP ra đời tại MIT (còn Prolog ra đời muộn hơn trong giai đoạn 1972–1980).",
    "id": "tt067"
  },
  {
    "question": "Theo slide Chương 1, ba tiền đề khoa học cơ bản cho sự ra đời và phát triển của Trí tuệ nhân tạo là gì?",
    "options": [
      "Lôgíc hình thức, Tâm lý học nhận thức và Tự động hóa",
      "Giải tích số, Vật lý lượng tử và Mạng máy tính",
      "Kinh tế lượng, Quản trị hệ thống và Thống kê mô tả",
      "Sinh học phân tử, Hóa học hữu cơ và Cơ học cổ điển"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 1 nêu rõ 3 tiền đề của TTNT: Lôgíc hình thức (toán học/suy luận), Tâm lý học nhận thức (cơ chế tư duy con người) và Tự động hóa (kỹ thuật điều khiển).",
    "id": "tt068"
  },
  {
    "question": "Giai đoạn 1972–1980 trong lịch sử phát triển TTNT (theo slide Chương 1) gắn liền với những thành tựu nổi bật nào?",
    "options": [
      "Sự ra đời của ngôn ngữ LISP và phép thử Turing",
      "Xử lý ngôn ngữ tự nhiên (NLP), ngôn ngữ Prolog và các Hệ chuyên gia",
      "Sự xuất hiện của ChatGPT và mô hình ngôn ngữ lớn",
      "Giai đoạn bế tắc hoàn toàn về bộ nhớ và tốc độ xử lý"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo slide Chương 1: 1970–1971 là giai đoạn gặp bế tắc do giới hạn bộ nhớ/tốc độ; sang 1972–1980 TTNT phát triển mạnh NLP, ngôn ngữ Prolog và các Hệ chuyên gia.",
    "id": "tt069"
  },
  {
    "question": "Theo định nghĩa của các nhà tâm lý học được trình bày trong slide Chương 1, trí tuệ con người bao gồm 4 thao tác cơ bản nào?",
    "options": [
      "Thu thập, Lưu trữ, Truyền tải và In ấn dữ liệu",
      "Tiếp thu, Bảo tồn, Sử dụng và Sáng tạo tri thức",
      "Lập trình, Biên dịch, Kiểm thử và Bảo trì phần mềm",
      "Cảm nhận, Phản xạ, Di chuyển và Giao tiếp"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 1 định nghĩa theo Tâm lý học: trí tuệ con người gồm 4 thao tác cơ bản đối với tri thức là Tiếp thu, Bảo tồn, Sử dụng và Sáng tạo tri thức.",
    "id": "tt070"
  },
  {
    "question": "Giải thuật di truyền (GA — Genetic Algorithm) được xây dựng dựa trên nguyên lý nào sau đây?",
    "options": [
      "Cấu trúc truyền tín hiệu của nơ-ron sinh học",
      "Quá trình tiến hóa tự nhiên và nguyên tắc chọn lọc tự nhiên",
      "Các luật suy diễn của lôgíc mệnh đề cổ điển",
      "Phép biến đổi Fourier trong xử lý tín hiệu số"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Giải thuật di truyền (GA) là kỹ thuật tìm kiếm và tối ưu hóa mô phỏng quá trình tiến hóa và chọn lọc tự nhiên trong sinh học.",
    "id": "tt071"
  },
  {
    "question": "Trong giai đoạn 1970–1971, nguyên nhân chính khiến nghiên cứu Trí tuệ nhân tạo rơi vào bế tắc là gì?",
    "options": [
      "Thiếu các bài toán thực tế cần giải quyết",
      "Hạn chế nghiêm trọng về dung lượng bộ nhớ và tốc độ tính toán của máy tính",
      "Chưa có ngôn ngữ lập trình bậc cao nào ra đời",
      "Các nhà khoa học ngừng nghiên cứu hoàn toàn về lôgíc"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 1 ghi nhận giai đoạn 1970–1971 TTNT gặp bế tắc do phần cứng thời đó còn hạn chế nặng về bộ nhớ và tốc độ xử lý.",
    "id": "tt072"
  },
  {
    "question": "Phép thử Turing (Turing Test) do Alan Turing đề xuất nhằm mục đích gì?",
    "options": [
      "Đo tốc độ tính toán phép nhân ma trận của bộ vi xử lý",
      "Đánh giá xem một máy tính có thể thể hiện hành vi thông minh không phân biệt được với con người qua hội thoại hay không",
      "Kiểm tra độ chính xác của hệ thống lưu trữ cơ sở dữ liệu",
      "Đo dung lượng bộ nhớ tối thiểu để chạy ngôn ngữ LISP"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Phép thử Turing kiểm tra dấu hiệu trí tuệ máy: nếu giám khảo giao tiếp qua văn bản mà không thể phân biệt máy với người thì máy được coi là vượt qua phép thử.",
    "id": "tt073"
  },
  {
    "question": "Phát biểu nào sau đây thể hiện ĐÚNG mối quan hệ bao hàm giữa Trí tuệ nhân tạo (AI), Học máy (ML) và Học sâu (Deep Learning)?",
    "options": [
      "Học máy bao hàm Trí tuệ nhân tạo, và Trí tuệ nhân tạo bao hàm Học sâu",
      "Trí tuệ nhân tạo bao hàm Học máy, và Học máy bao hàm Học sâu",
      "Học sâu bao hàm Học máy, và Học máy bao hàm Trí tuệ nhân tạo",
      "Ba lĩnh vực hoàn toàn độc lập, không có phần giao nhau"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo kiến trúc ngành trong slide Chương 1 & Chương 6: AI là lĩnh vực rộng nhất, chứa Machine Learning (ML), và bên trong ML có Deep Learning (DL).",
    "id": "tt074"
  },
  {
    "question": "Điểm khác biệt cốt lõi giữa việc định nghĩa 'Trí tuệ con người' và 'Trí tuệ máy' theo slide Chương 1 là gì?",
    "options": [
      "Trí tuệ máy đã có định nghĩa thống nhất duy nhất còn trí tuệ con người thì chưa",
      "Trí tuệ con người đã có các định nghĩa cụ thể, còn trí tuệ máy chủ yếu được nhận diện qua các dấu hiệu và khả năng",
      "Cả hai đều có công thức toán học tuyệt đối giống hệt nhau",
      "Trí tuệ máy chỉ áp dụng cho robot công nghiệp có cánh tay cơ khí"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 1 nhấn mạnh: Trí tuệ con người đã có định nghĩa (Turing, Webster, tâm lý học), trong khi trí tuệ máy hiện chỉ nhận biết qua các dấu hiệu và 8 khả năng.",
    "id": "tt075"
  },
  {
    "question": "Khả năng nào sau đây KHÔNG thuộc các dấu hiệu/khả năng đặc trưng của trí tuệ máy theo slide Chương 1?",
    "options": [
      "Khả năng học tập và thích nghi từ dữ liệu/kinh nghiệm",
      "Khả năng suy luận và giải quyết vấn đề phức tạp",
      "Khả năng nhận thức, xử lý ngôn ngữ tự nhiên và nhận dạng mẫu",
      "Khả năng tự ý thức cảm xúc sinh học hoàn toàn giống con người"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "8 khả năng của trí tuệ máy tập trung vào học tập, suy luận, giải quyết vấn đề, hiểu ngôn ngữ, nhận dạng, lập kế hoạch... không bao gồm ý thức cảm xúc sinh học.",
    "id": "tt076"
  },
  {
    "question": "Hệ thống MYCIN (chẩn đoán bệnh nhiễm khuẩn và đề xuất kháng sinh) là ví dụ kinh điển của lĩnh vực nào trong TTNT?",
    "options": [
      "Hệ chuyên gia (Expert System)",
      "Hệ thống giải trí",
      "Thị giác máy tính",
      "Điều khiển robot tự hành"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "MYCIN là hệ chuyên gia y khoa kinh điển sử dụng tập luật sản xuất và hệ số tin cậy (CF) để mô phỏng chuyên gia chẩn đoán bệnh.",
    "id": "tt077"
  },
  {
    "question": "Theo slide Chương 1 & 3, sự khác biệt đặc trưng giữa bài toán CNTT truyền thống và bài toán Trí tuệ nhân tạo là gì?",
    "options": [
      "CNTT truyền thống không dùng máy tính, còn TTNT mới dùng máy tính",
      "CNTT truyền thống thiên về tính toán, quản lý dữ liệu theo thuật toán xác định; TTNT thiên về chẩn đoán, lập luận tri thức, xử lý tri thức không chắc chắn và sáng tạo",
      "TTNT chỉ xử lý số nguyên, còn CNTT truyền thống xử lý văn bản",
      "Bài toán TTNT luôn có thời gian chạy nhanh hơn CNTT truyền thống"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 3 phân biệt rõ: CNTT truyền thống mạnh về tính toán, lưu trữ, quản lý; TTNT giải quyết bài toán chẩn đoán/sửa chữa, suy diễn tri thức và sáng tạo.",
    "id": "tt078"
  },
  {
    "question": "Một hệ thống tự động dịch giọng nói tiếng Việt sang văn bản tiếng Anh và tóm tắt nội dung thuộc lĩnh vực nghiên cứu nào của TTNT?",
    "options": [
      "Giải thuật di truyền (GA)",
      "Xử lý ngôn ngữ tự nhiên (NLP)",
      "Hệ thống giải trí (Game AI)",
      "Tối ưu hóa tổ hợp tuyến tính"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Nhận dạng tiếng nói, dịch máy và tóm tắt văn bản đều thuộc lĩnh vực Xử lý ngôn ngữ tự nhiên (NLP — Natural Language Processing).",
    "id": "tt079"
  },
  {
    "question": "Vì sao 'Hệ thống nhận dạng khuôn mặt FaceID' được xếp vào hệ thống Trí tuệ nhân tạo hiện đại (theo tài liệu FIT NEU)?",
    "options": [
      "Vì FaceID chỉ so sánh tên người dùng lưu trong bảng Excel",
      "Vì FaceID sử dụng kỹ thuật nhận dạng mẫu, học máy và mạng nơ-ron để trích xuất đặc trưng và thích nghi thay đổi khuôn mặt",
      "Vì FaceID hoạt động hoàn toàn bằng công tắc cơ học",
      "Vì FaceID là một trình duyệt web có kết nối Internet"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch1-overview",
    "lecture": 1,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Bài tập thực hành Chương 1 trên FIT NEU nêu FaceID, ChatGPT, Gemini là các hệ thống TTNT hiện đại nhờ khả năng học, nhận dạng mẫu và thích nghi.",
    "id": "tt080"
  },
  {
    "question": "Hàm tác tử (Agent Function) được biểu diễn bằng ánh xạ toán học nào sau đây?",
    "options": [
      "f : A → P*",
      "f : P* → A",
      "f : E → S",
      "f : S → P"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo slide Chương 2, hàm tác tử f : P* → A ánh xạ chuỗi các cảm nhận (percept sequence P*) từ trước đến hiện tại sang một hành động (action A).",
    "id": "tt081"
  },
  {
    "question": "Trong kiến trúc tác tử, sự khác nhau giữa 'Hàm tác tử' (Agent Function) và 'Chương trình tác tử' (Agent Program) là gì?",
    "options": [
      "Hàm tác tử là mô tả toán học trừu tượng; Chương trình tác tử là phần mềm cài đặt cụ thể hàm đó trên phần cứng",
      "Hàm tác tử là phần cứng; Chương trình tác tử là cảm biến",
      "Hai khái niệm hoàn toàn giống nhau, không phân biệt",
      "Chương trình tác tử chỉ tồn tại trong môi trường tĩnh"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Hàm tác tử f : P* → A là mô tả toán học hành vi, còn Chương trình tác tử là mã nguồn/phần mềm chạy trên kiến trúc phần cứng để hiện thực hóa hàm đó.",
    "id": "tt082"
  },
  {
    "question": "Trong phân loại tác tử theo slide Chương 2, có tất cả bao nhiêu loại tác tử thông minh cơ bản?",
    "options": [
      "3 loại",
      "4 loại",
      "5 loại",
      "6 loại"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 2 trình bày 5 loại tác tử: (1) Phản xạ đơn giản, (2) Phản xạ có trạng thái, (3) Hướng mục đích, (4) Hướng lợi ích, (5) Tác tử học.",
    "id": "tt083"
  },
  {
    "question": "Một tác tử học (Learning Agent) tiêu chuẩn gồm 4 thành phần chức năng nào sau đây?",
    "options": [
      "Cảm biến, Bộ kích hoạt, Môi trường và Bảng tra cứu",
      "Thành phần học (Learning element), Thành phần thực thi (Performance element), Bộ phê bình (Critic) và Bộ sinh bài toán (Problem generator)",
      "Đầu vào, Lớp ẩn, Lớp ra và Hàm kích hoạt",
      "Cơ sở dữ liệu, Cơ sở tri thức, Luật sản xuất và Máy suy diễn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 2 nêu rõ 4 bộ phận của tác tử học: Performance element (chọn hành động), Critic (đánh giá phản hồi), Learning element (cải thiện) và Problem generator (gợi ý thử nghiệm mới).",
    "id": "tt084"
  },
  {
    "question": "Trong mô hình PEAS, chữ 'A' (Actuators) biểu thị thành phần nào của tác tử?",
    "options": [
      "Thuật toán học máy",
      "Bộ kích hoạt / cơ cấu chấp hành tác động lên môi trường",
      "Kiến trúc mạng máy tính",
      "Độ chính xác trung bình"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "PEAS = Performance measure (Độ đo hiệu năng), Environment (Môi trường), Actuators (Bộ kích hoạt), Sensors (Cảm biến).",
    "id": "tt085"
  },
  {
    "question": "Môi trường có số lượng trạng thái và hành động hữu hạn, phân định rõ ràng (như bàn cờ vua) được gọi là môi trường gì?",
    "options": [
      "Liên tục (Continuous)",
      "Rời rạc (Discrete)",
      "Động (Dynamic)",
      "Không quan sát được (Unobservable)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Môi trường rời rạc (Discrete) có tập trạng thái và tập hành động tách biệt, đếm được rõ ràng (như các ô cờ, nước đi trong cờ vua).",
    "id": "tt086"
  },
  {
    "question": "Trong 5 cặp đặc điểm phân loại môi trường tác tử (slide Chương 2), cặp nào phản ánh số lượng tác tử cùng tồn tại và tương tác?",
    "options": [
      "Tĩnh vs Động",
      "Đơn tác tử (Single-agent) vs Đa tác tử (Multi-agent)",
      "Xác định vs Không xác định",
      "Quan sát đầy đủ vs Quan sát từng phần"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "5 đặc điểm môi trường trong slide Chương 2: Quan sát đầy đủ/từng phần, Xác định/ngẫu nhiên, Tĩnh/động, Rời rạc/liên tục, Đơn tác tử/đa tác tử.",
    "id": "tt087"
  },
  {
    "question": "Nhược điểm nghiêm trọng nhất của tác tử điều khiển bằng bảng tra cứu (Table-driven Agent) là gì?",
    "options": [
      "Không thể viết được bằng ngôn ngữ lập trình",
      "Kích thước bảng bùng nổ theo cấp số nhân khi chuỗi cảm nhận dài, tốn bộ nhớ và không khả thi trong thực tế",
      "Không sử dụng được cảm biến",
      "Chỉ chạy được trên hệ đa tác tử"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 2 chỉ rõ: nếu mỗi bước có |P| cảm nhận trong T bước, bảng phải lưu tới ∑ |P|^t dòng — bùng nổ tổ hợp nên không khả thi.",
    "id": "tt088"
  },
  {
    "question": "Trong tác tử học (Learning Agent), vai trò của bộ phận Phê bình (Critic) là gì?",
    "options": [
      "Trực tiếp điều khiển động cơ tác động lên môi trường",
      "Đánh giá mức độ tốt/xấu của hành động tác tử so với chuẩn hiệu năng và gửi phản hồi cho thành phần học",
      "Tự động tạo ra các tình huống mới để khám phá môi trường",
      "Lưu trữ toàn bộ bản đồ môi trường dưới dạng bảng tra cứu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Critic nhận tín hiệu từ cảm biến, so sánh với tiêu chuẩn hiệu năng cố định và báo cho Learning element biết tác tử đang làm tốt hay kém.",
    "id": "tt089"
  },
  {
    "question": "Trong tác tử học (Learning Agent), vai trò của Bộ sinh bài toán (Problem Generator) là gì?",
    "options": [
      "Đề xuất các hành động thử nghiệm mới nhằm thu thập thêm kinh nghiệm khám phá thay vì chỉ lặp lại phương án cũ",
      "Xóa bớt các cảm biến không cần thiết",
      "Chấm điểm kết quả cuối cùng thay cho độ đo hiệu năng",
      "Ngăn không cho tác tử thay đổi tri thức đã có"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Problem Generator khuyến khích tác tử khám phá (exploration) các hành động mới có thể mang lại kinh nghiệm giá trị về lâu dài.",
    "id": "tt090"
  },
  {
    "question": "Một tác tử được gọi là 'tác tử hợp lý' (Rational Agent) khi nào?",
    "options": [
      "Khi nó biết trước hoàn toàn tương lai của môi trường",
      "Khi với mỗi chuỗi cảm nhận, nó chọn hành động tối đa hóa giá trị kỳ vọng của độ đo hiệu năng dựa trên tri thức và cảm nhận hiện có",
      "Khi nó không bao giờ mắc bất kỳ sai lầm nào ngay cả khi cảm biến bị hỏng",
      "Khi nó luôn chọn hành động ngẫu nhiên để tiết kiệm thời gian"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Tính hợp lý (Rationality) ≠ toàn tri (Omniscience): tác tử hợp lý tối đa hóa kỳ vọng độ đo hiệu năng dựa trên chuỗi cảm nhận đã nhận và tri thức sẵn có.",
    "id": "tt091"
  },
  {
    "question": "Khi nào tác tử phản xạ đơn giản (Simple Reflex Agent) dễ rơi vào vòng lặp vô hạn?",
    "options": [
      "Khi môi trường hoàn toàn quan sát được và tĩnh",
      "Khi môi trường chỉ quan sát được từng phần nên hai trạng thái khác nhau tạo ra cùng một cảm nhận hiện tại",
      "Khi tác tử có bộ nhớ lưu trạng thái nội tại",
      "Khi tác tử sử dụng hàm hữu ích (Utility)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Vì Simple Reflex Agent không lưu lịch sử trạng thái, trong môi trường quan sát từng phần nó có thể lặp lại cùng một hành động mãi mãi.",
    "id": "tt092"
  },
  {
    "question": "Vì sao với bài toán tìm đường giao hàng có nhiều tuyến cùng tới đích nhưng khác nhau về thời gian, chi phí xăng và độ an toàn, nên chọn Tác tử hướng lợi ích thay vì Tác tử hướng mục đích?",
    "options": [
      "Vì tác tử hướng mục đích không thể tìm được đường tới đích",
      "Vì tác tử hướng mục đích chỉ phân biệt đạt/chưa đạt mục tiêu, còn tác tử hướng lợi ích dùng hàm hữu ích để cân nhắc và chọn phương án tối ưu nhất",
      "Vì tác tử hướng lợi ích không cần cảm biến",
      "Vì tác tử hướng lợi ích chỉ cần dùng bảng tra cứu cố định"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Goal-based chỉ cho biết trạng thái có đạt đích hay không (nhị phân), còn Utility-based đánh giá mức độ hài lòng/lợi ích (số thực) để chọn đường tốt nhất.",
    "id": "tt093"
  },
  {
    "question": "Xét mô hình PEAS cho tác tử 'Xe taxi tự lái' (Automated Taxi Driver). Cặp (Actuators — Sensors) nào sau đây được xác định CHÍNH XÁC nhất?",
    "options": [
      "Actuators: Camera, Radar, GPS — Sensors: Vô lăng, Chân ga, Phanh, Còi",
      "Actuators: Vô lăng, Chân ga, Phanh, Đèn xi-nhan, Còi — Sensors: Camera, Lidar/Radar, GPS, Cảm biến tốc độ",
      "Actuators: Đường phố, Hành khách — Sensors: An toàn, Nhanh chóng, Lợi nhuận",
      "Actuators: An toàn, Đúng luật — Sensors: Đường phố, Đèn giao thông"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Actuators là cơ cấu tác động ra môi trường (vô lăng, ga, phanh, xi-nhan, còi); Sensors là thiết bị thu nhận thông tin từ môi trường (camera, lidar, GPS, tốc độ).",
    "id": "tt094"
  },
  {
    "question": "Môi trường hoạt động của tác tử 'Xe taxi tự lái' trên đường phố thực tế có đặc điểm nào sau đây?",
    "options": [
      "Quan sát đầy đủ, Xác định, Tĩnh, Rời rạc, Đơn tác tử",
      "Quan sát từng phần, Không xác định, Động, Liên tục, Đa tác tử",
      "Quan sát đầy đủ, Không xác định, Tĩnh, Liên tục, Đơn tác tử",
      "Quan sát từng phần, Xác định, Tĩnh, Rời rạc, Đa tác tử"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Lái xe ngoài đường: khuất tầm nhìn (quan sát từng phần), xe khác/thời tiết khó lường (không xác định), giao thông đổi liên tục (động & liên tục), nhiều xe/người cùng tham gia (đa tác tử).",
    "id": "tt095"
  },
  {
    "question": "Xét tác tử 'Chơi cờ vua không tính đồng hồ' giữa hai người chơi. Bộ đặc điểm môi trường nào sau đây là ĐÚNG?",
    "options": [
      "Quan sát đầy đủ, Xác định, Tĩnh, Rời rạc, Đa tác tử",
      "Quan sát từng phần, Không xác định, Động, Liên tục, Đa tác tử",
      "Quan sát đầy đủ, Xác định, Động, Rời rạc, Đơn tác tử",
      "Quan sát từng phần, Xác định, Tĩnh, Rời rạc, Đơn tác tử"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Cờ vua không đồng hồ: thấy toàn bộ bàn cờ (quan sát đầy đủ), nước đi có kết quả chắc chắn (xác định), bàn cờ không đổi khi đang nghĩ (tĩnh), ô/nước đi hữu hạn (rời rạc), có đối thủ (đa tác tử).",
    "id": "tt096"
  },
  {
    "question": "Một robot hút bụi chỉ có cảm biến phát hiện bụi tại ô hiện tại và cảm biến chạm tường, hoạt động theo đúng 2 luật: 'Nếu ô hiện tại bẩn thì Hút; nếu sạch thì Đi sang ô tiếp theo'. Đây là loại tác tử nào?",
    "options": [
      "Tác tử phản xạ đơn giản (Simple Reflex Agent)",
      "Tác tử hướng mục đích (Goal-based Agent)",
      "Tác tử hướng lợi ích (Utility-based Agent)",
      "Tác tử có khả năng học (Learning Agent)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Robot chỉ căn cứ vào cảm nhận hiện tại để kích hoạt trực tiếp luật điều kiện – hành động, không lưu bản đồ hay lập kế hoạch → Simple Reflex Agent.",
    "id": "tt097"
  },
  {
    "question": "Một tác tử 'Giám sát thời tiết và gửi cảnh báo bão' (bài tập FIT NEU Chương 2) thu thập dữ liệu nhiệt độ, độ ẩm, áp suất, tốc độ gió từ các trạm đo và gửi thông báo SMS/App cho người dân. Trong mô hình PEAS, 'Hệ thống gửi tin nhắn SMS/App cảnh báo' thuộc thành phần nào?",
    "options": [
      "Performance measure (P)",
      "Environment (E)",
      "Actuators (A)",
      "Sensors (S)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Cơ chế phát hành động/tác động ra bên ngoài (hiển thị cảnh báo, gửi SMS/App) chính là Actuators (A); còn các trạm đo nhiệt độ/áp suất/gió là Sensors (S).",
    "id": "tt098"
  },
  {
    "question": "Một tác tử chơi cờ caro online (bài tập FIT NEU Chương 2) lưu lại thế cờ, tìm trước chuỗi nước đi để tạo thành 5 quân thẳng hàng và chặn đối thủ. Loại tác tử tối thiểu phù hợp nhất để thiết kế chức năng này là gì?",
    "options": [
      "Tác tử bảng tra cứu toàn bộ mọi ván cờ",
      "Tác tử phản xạ đơn giản không có bộ nhớ",
      "Tác tử hướng mục đích (hoặc hướng lợi ích dùng hàm đánh giá thế cờ)",
      "Tác tử chỉ có cảm biến mà không có bộ kích hoạt"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch2-agents",
    "lecture": 2,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Chơi cờ caro cần tìm kiếm trước chuỗi nước đi để đạt mục tiêu 5 quân thẳng hàng (Goal-based) hoặc đánh giá điểm thế cờ tối ưu (Utility-based).",
    "id": "tt099"
  },
  {
    "question": "Theo slide Chương 3, bốn phương pháp biểu diễn vấn đề cơ bản trong Trí tuệ nhân tạo gồm những gì?",
    "options": [
      "Biểu diễn bằng KGTT, Quy về các bài toán con, Biểu diễn bằng lôgíc hình thức và Biểu diễn bằng đồ thị",
      "Biểu diễn bằng bảng tính, Biểu đồ cột, Mạng LAN và HTML",
      "Chỉ có cây nhị phân và danh sách liên kết",
      "Hồi quy tuyến tính, K-means, SVM và PCA"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 3 liệt kê 4 phương pháp biểu diễn vấn đề: KGTT, quy về bài toán con (đồ thị VÀ/HOẶC), lôgíc hình thức và biểu diễn đồ thị.",
    "id": "tt100"
  },
  {
    "question": "Hai chiến lược tìm kiếm lớn trên đồ thị không gian trạng thái là gì?",
    "options": [
      "Tìm kiếm tuyến tính và Tìm kiếm nhị phân",
      "Tìm kiếm mù (không có thông tin) và Tìm kiếm heuristic (kinh nghiệm/có thông tin)",
      "Tìm kiếm tuần tự và Tìm kiếm song song",
      "Tìm kiếm có giám sát và Tìm kiếm không giám sát"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 3 chia kỹ thuật tìm kiếm thành: Tìm kiếm mù (BFS, DFS...) và Tìm kiếm heuristic/kinh nghiệm (Best-First, Leo đồi, A*, Nhánh-Cận).",
    "id": "tt101"
  },
  {
    "question": "Kỹ thuật tìm kiếm tốt nhất – đầu tiên (Best-First Search) được xây dựng bằng cách kết hợp hai thành phần nào?",
    "options": [
      "Tìm kiếm theo chiều sâu (DFS) + Hàm đánh giá h(u)",
      "Tìm kiếm theo chiều rộng (BFS) + Hàm đánh giá h(u)",
      "Tìm kiếm nhị phân + Chi phí thực tế g(u)",
      "Thuật toán Robinson + Hàm hữu ích"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo slide Chương 3 & FIT NEU: Best-First Search = BFS + Hàm đánh giá h(u) (sắp xếp toàn bộ danh sách L theo giá trị h tăng dần).",
    "id": "tt102"
  },
  {
    "question": "Kỹ thuật tìm kiếm leo đồi (Hill-Climbing Search) được xây dựng theo công thức khái niệm nào trong slide Chương 3?",
    "options": [
      "Tìm kiếm theo chiều rộng (BFS) + Hàm đánh giá h(u)",
      "Tìm kiếm theo chiều sâu (DFS) + Hàm đánh giá h(u)",
      "Tìm kiếm theo chiều rộng (BFS) + Hàm f(u) = g(u) + h(u)",
      "Tìm kiếm theo chiều sâu (DFS) + Cắt tỉa Alpha-Beta"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo slide Chương 3 & FIT NEU: Leo đồi (Hill-Climbing) = DFS + Hàm đánh giá h(u) (sắp xếp các đỉnh con của u theo h rồi chèn vào đầu danh sách L).",
    "id": "tt103"
  },
  {
    "question": "Thuật toán A* (A-Star) được định nghĩa ngắn gọn theo slide Chương 3 & FIT NEU là sự kết hợp của:",
    "options": [
      "Tìm kiếm theo chiều sâu + Hàm đánh giá h(u)",
      "Tìm kiếm tốt nhất – đầu tiên (Best-First) + Hàm đánh giá f(u) = g(u) + h(u)",
      "Tìm kiếm leo đồi + Hàm đánh giá f(u) = g(u) + h(u)",
      "Tìm kiếm mù BFS + Danh sách đóng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 3 & FIT NEU tổng kết cực gọn: A* = Best-First + f(u); còn Nhánh – Cận (Branch and Bound) = Leo đồi + f(u) + biến cost.",
    "id": "tt104"
  },
  {
    "question": "Thuật toán Nhánh – Cận (Branch and Bound) theo slide Chương 3 & FIT NEU là sự kết hợp của:",
    "options": [
      "Tìm kiếm theo chiều rộng (BFS) + Hàm h(u)",
      "Tìm kiếm tốt nhất – đầu tiên (Best-First) + Hàm f(u)",
      "Tìm kiếm leo đồi (Hill-Climbing) + Hàm đánh giá f(u) = g(u) + h(u) kèm ngưỡng cắt cận cost",
      "Đồ thị VÀ/HOẶC + Tìm kiếm ngẫu nhiên"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Nhánh – Cận phát triển theo chiều sâu như Leo đồi, dùng f(u) = g(u) + h(u) và duy trì giá trị cận tốt nhất cost để cắt bỏ mọi nhánh có f(u) > cost.",
    "id": "tt105"
  },
  {
    "question": "Trong thuật toán A*, hàm đánh giá f(u) = g(u) + h(u) có ý nghĩa gì đối với đỉnh u?",
    "options": [
      "g(u) là ước lượng từ u tới đích; h(u) là độ dài thực tế từ đỉnh đầu tới u",
      "g(u) là độ dài đường đi thực tế từ đỉnh ban đầu đến u; h(u) là ước lượng độ dài đường đi ngắn nhất từ u tới trạng thái đích",
      "g(u) là số đỉnh con của u; h(u) là bậc của đồ thị",
      "Cả g(u) và h(u) đều là hằng số cố định bằng 1"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Trong A* và Nhánh-Cận: g(u) là chi phí thực tế đã đi từ trạng thái đầu tới u; h(u) là ước lượng heuristic từ u đến đích; f(u) ước lượng tổng chi phí đường đi qua u.",
    "id": "tt106"
  },
  {
    "question": "Điều kiện để hàm heuristic h(u) được gọi là 'chấp nhận được' (admissible) — đảm bảo thuật toán A* tìm ra đường đi tối ưu ngắn nhất — là gì?",
    "options": [
      "h(u) >= h*(u) với mọi đỉnh u (luôn đánh giá cao hơn thực tế)",
      "0 <= h(u) <= h*(u) với mọi đỉnh u (không bao giờ đánh giá quá cao chi phí thực tế còn lại h*(u))",
      "h(u) = g(u) với mọi đỉnh u",
      "h(u) luôn lớn hơn chi phí đường đi từ đỉnh đầu đến đích"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo định lý tối ưu của A* (slide Chương 3): nếu h(u) <= h*(u) với mọi u (không đánh giá quá thực tế) và tồn tại đường đi tới đích thì A* chắc chắn tìm được lời giải tối ưu.",
    "id": "tt107"
  },
  {
    "question": "Khi cài đặt danh sách các trạng thái chờ phát triển L trong BFS và DFS, thao tác thêm đỉnh con v của u vào L khác nhau như thế nào?",
    "options": [
      "BFS thêm vào ĐẦU danh sách L; DFS thêm vào CUỐI danh sách L",
      "BFS thêm vào CUỐI danh sách L (hàng đợi FIFO); DFS thêm vào ĐẦU danh sách L (ngăn xếp LIFO)",
      "Cả BFS và DFS đều thêm ngẫu nhiên vào giữa danh sách L",
      "Cả BFS và DFS đều sắp xếp toàn bộ L theo thứ tự bảng chữ cái"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 3 (giả mã BFS/DFS): lấy u ở đầu L; BFS chèn các đỉnh kề v vào CUỐI L (FIFO), còn DFS chèn vào ĐẦU L (LIFO).",
    "id": "tt108"
  },
  {
    "question": "Điểm khác biệt cốt lõi giữa tìm kiếm Tốt nhất – Đầu tiên (Best-First) và Leo đồi (Hill-Climbing) trong cách cập nhật danh sách L là gì?",
    "options": [
      "Best-First sắp xếp TOÀN BỘ danh sách L tăng dần theo h; Leo đồi chỉ sắp xếp danh sách L1 gồm các đỉnh con của u rồi chèn L1 vào ĐẦU danh sách L",
      "Leo đồi sắp xếp toàn bộ danh sách L; Best-First không sắp xếp gì cả",
      "Best-First không dùng hàm h(u); Leo đồi mới dùng hàm h(u)",
      "Leo đồi luôn đảm bảo tìm được đường đi ngắn nhất toàn cục, còn Best-First thì không"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Trong slide Chương 3: Best-First cho đỉnh kề vào L rồi sắp xếp toàn bộ L theo h (toàn cục); Leo đồi chỉ sắp xếp L1 (các con của u) rồi đẩy vào đầu L (cục bộ).",
    "id": "tt109"
  },
  {
    "question": "Trong bài toán tìm kiếm mù trên đồ thị không trọng số (mọi cung có độ dài bằng 1), thuật toán nào đảm bảo tìm ra đường đi có số bước ít nhất (nếu tồn tại lời giải)?",
    "options": [
      "Tìm kiếm theo chiều sâu (DFS)",
      "Tìm kiếm theo chiều rộng (BFS)",
      "Tìm kiếm leo đồi (Hill-Climbing)",
      "Tìm kiếm ngẫu nhiên"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "BFS duyệt từng mức độ sâu d = 0, 1, 2,... nên khi gặp đích lần đầu chắc chắn đó là đường đi ít bước nhất; DFS có thể đi sâu vào nhánh dài hoặc kẹt chu trình.",
    "id": "tt110"
  },
  {
    "question": "Trong thuật toán Nhánh – Cận (Branch and Bound), khi tìm thấy một trạng thái đích u có chi phí g(u) < cost, thuật toán sẽ thực hiện hành động nào tiếp theo?",
    "options": [
      "Dừng thuật toán ngay lập tức và trả về u vì chắc chắn là tối ưu",
      "Cập nhật cost = g(u), lưu lại nghiệm tạm thời và TIẾP TỤC duyệt danh sách L (cắt bỏ các nhánh có f(v) > cost) cho tới khi L rỗng",
      "Xóa toàn bộ danh sách L và bắt đầu lại từ đỉnh gốc",
      "Tăng giá trị h(u) lên gấp đôi"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Bẫy quan trọng của Nhánh – Cận (slide p.90–93): gặp đích lần đầu CHƯA DỪNG ngay mà cập nhật cost = g(u) rồi tiếp tục tìm xem còn nhánh nào tốt hơn không, đồng thời cắt nhánh có f > cost!",
    "id": "tt111"
  },
  {
    "question": "Trong đồ thị VÀ/HOẶC (AND/OR), một đỉnh u KHÔNG phải đỉnh kết thúc được định nghĩa là GIẢI ĐƯỢC (GĐ) theo đệ quy khi nào?",
    "options": [
      "Nếu u là đỉnh VÀ thì chỉ cần 1 đỉnh con giải được; nếu u là đỉnh HOẶC thì mọi đỉnh con phải giải được",
      "Nếu u là đỉnh VÀ thì MỌI đỉnh con của u đều giải được; nếu u là đỉnh HOẶC thì có ÍT NHẤT MỘT đỉnh con của u giải được",
      "Khi u không có bất kỳ đỉnh con nào",
      "Khi tổng số cạnh đi ra từ u là số chẵn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Định nghĩa đệ quy trong slide Chương 3: đỉnh kết thúc là GĐ; đỉnh VÀ giải được khi TẤT CẢ con đều GĐ; đỉnh HOẶC giải được khi TỒN TẠI ít nhất 1 con GĐ.",
    "id": "tt112"
  },
  {
    "question": "Nhược điểm kinh điển của thuật toán Leo đồi (Hill-Climbing) là gì?",
    "options": [
      "Luôn cần bộ nhớ lưu toàn bộ đồ thị lớn hơn BFS",
      "Dễ bị mắc kẹt tại cực trị địa phương (local optimum), vùng bằng phẳng (plateau) hoặc không tìm được lời giải tối ưu toàn cục",
      "Không thể sử dụng hàm đánh giá h(u)",
      "Chỉ áp dụng được cho đồ thị có đúng 2 đỉnh"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Vì Leo đồi chỉ chọn bước đi tốt nhất cục bộ trong số các đỉnh con của đỉnh hiện tại, nó dễ kẹt ở cực trị địa phương hoặc đi vào ngõ cụt.",
    "id": "tt113"
  },
  {
    "question": "Trong bài toán 'Đong nước' (cho 2 bình rỗng dung tích X lít và Y lít, cần đong đúng Z lít nước), cách biểu diễn trạng thái tự nhiên và phổ biến nhất trong KGTT là gì?",
    "options": [
      "Một cặp số nguyên (x, y) thể hiện lượng nước hiện có trong bình 1 và bình 2 (0 <= x <= X, 0 <= y <= Y)",
      "Một ma trận 8 × 8 đánh dấu vị trí các quân hậu",
      "Một chuỗi ký tự nhị phân dài 64 bit",
      "Một tập hợp các mệnh đề Horn"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Trong slide Chương 3 (ví dụ bài toán rót nước), mỗi trạng thái được biểu diễn bởi bộ đôi (x, y) với x, y là lượng nước hiện tại trong hai bình.",
    "id": "tt114"
  },
  {
    "question": "Cho đồ thị KGTT có các cung có hướng: A → B, A → C, B → D, B → E, C → F, E → G (đỉnh đầu A, đỉnh đích G; thứ tự các đỉnh kề sinh ra theo bảng chữ cái). Thứ tự các đỉnh được lấy ra khỏi danh sách L để phát triển theo BFS là:",
    "options": [
      "A, B, D, E, G",
      "A, B, C, D, E, F, G",
      "A, C, F, B, E, G",
      "A, B, C, E, G"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "BFS (FIFO): lấy A → L=[B,C]; lấy B → L=[C,D,E]; lấy C → L=[D,E,F]; lấy D → L=[E,F]; lấy E → L=[F,G]; lấy F → L=[G]; lấy G (đích). Thứ tự: A, B, C, D, E, F, G.",
    "id": "tt115"
  },
  {
    "question": "Với cùng đồ thị có hướng: A → B, A → C, B → D, B → E, C → F, E → G (đỉnh đầu A, đỉnh đích G; mỗi bước chèn các đỉnh kề theo thứ tự bảng chữ cái vào ĐẦU danh sách L). Thứ tự các đỉnh được lấy ra để phát triển theo DFS là:",
    "options": [
      "A, B, C, D, E, F, G",
      "A, B, D, E, G",
      "A, C, F, B, D, E, G",
      "A, B, E, G"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "DFS (LIFO, chèn con theo thứ tự bảng chữ cái vào đầu L): lấy A → L=[B,C]; lấy B → L=[D,E,C]; lấy D → L=[E,C]; lấy E → L=[G,C]; lấy G (đích, dừng!). Thứ tự: A, B, D, E, G.",
    "id": "tt116"
  },
  {
    "question": "Xét bài toán tìm đường tối ưu bằng A* / Nhánh-Cận (bài tập mẫu slide Chương 3 trang 88–93 và Bài 5 FIT NEU): xuất phát từ A, đích là B hoặc G; trên đường đi A → D (7) → E (4) → I (3) → B (5). Tổng độ dài đường đi tối ưu từ A đến B bằng bao nhiêu?",
    "options": [
      "15",
      "17",
      "19",
      "21"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Theo lời giải chuẩn trên slide trang 89–93 & FIT NEU Bài 5: đường đi tối ưu là A → D → E → I → B với độ dài g(B) = 7 + 4 + 3 + 5 = 19.",
    "id": "tt117"
  },
  {
    "question": "Xét bài toán A* trong đề thi K57 NEU: xuất phát từ X, tập đích T = {F, D}; đường đi tối ưu tìm được là X → B (6) → C (3) → G (2) → F (4). Tổng độ dài đường đi ngắn nhất bằng bao nhiêu?",
    "options": [
      "12",
      "15",
      "17",
      "19"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Theo Giải đề K57 NEU: đường đi tối ưu X → B → C → G → F có tổng chi phí = 6 + 3 + 2 + 4 = 15.",
    "id": "tt118"
  },
  {
    "question": "Trong quá trình chạy thuật toán A*, trạng thái u có chi phí thực tế đã đi từ gốc g(u) = 11 và giá trị hàm heuristic ước lượng tới đích h(u) = 8. Từ u có cung nối trực tiếp sang đỉnh v với trọng số k(u, v) = 4 và h(v) = 5. Giá trị g(v) và f(v) lần lượt bằng bao nhiêu?",
    "options": [
      "g(v) = 15 và f(v) = 20",
      "g(v) = 12 và f(v) = 17",
      "g(v) = 15 và f(v) = 19",
      "g(v) = 19 và f(v) = 24"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Ta có g(v) = g(u) + k(u, v) = 11 + 4 = 15; suy ra f(v) = g(v) + h(v) = 15 + 5 = 20.",
    "id": "tt119"
  },
  {
    "question": "Trong thuật toán Nhánh – Cận, giả sử đã tìm được một đường đi tạm thời tới đích với chi phí tốt nhất hiện tại là cost = 19. Khi xét tiếp một đỉnh u còn trong danh sách L có g(u) = 13 và h(u) = 8, thuật toán sẽ xử lý đỉnh u như thế nào?",
    "options": [
      "Phát triển tiếp tất cả các đỉnh con của u vì g(u) = 13 < 19",
      "Cắt bỏ (không phát triển) nhánh đi qua u vì f(u) = g(u) + h(u) = 21 > cost = 19",
      "Cập nhật cost = 21 và dừng thuật toán",
      "Đưa u xuống cuối danh sách L để xét lại sau"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Điều kiện cắt cận của Nhánh – Cận dựa trên f(u) = g(u) + h(u): ở đây f(u) = 13 + 8 = 21 > cost = 19 nên nhánh qua u chắc chắn không thể ngắn hơn 19 → cắt bỏ ngay.",
    "id": "tt120"
  },
  {
    "question": "Cho một đồ thị có chi phí đường đi ngắn nhất thực tế từ mỗi đỉnh tới đích là: h*(A) = 14, h*(B) = 8, h*(C) = 6, h*(G) = 0. Hàm heuristic h nào sau đây là CHẤP NHẬN ĐƯỢC (admissible)?",
    "options": [
      "h(A) = 15, h(B) = 7, h(C) = 5, h(G) = 0",
      "h(A) = 12, h(B) = 8, h(C) = 4, h(G) = 0",
      "h(A) = 10, h(B) = 9, h(C) = 6, h(G) = 0",
      "h(A) = 14, h(B) = 6, h(C) = 7, h(G) = 0"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Điều kiện chấp nhận được: 0 <= h(u) <= h*(u) với mọi đỉnh u. Chỉ phương án B thỏa mãn tất cả: 12<=14, 8<=8, 4<=6, 0<=0 (A vi phạm tại A, C vi phạm tại B, D vi phạm tại C).",
    "id": "tt121"
  },
  {
    "question": "Xét thuật toán Best-First Search. Tại bước hiện tại, danh sách L đang chứa 2 đỉnh chờ là C(h=9) và D(h=6). Đỉnh vừa lấy ra phát triển là B, sinh ra 2 đỉnh con E(h=10) và F(h=4). Sau khi cập nhật, danh sách L mới (sắp xếp theo thứ tự ưu tiên lấy ra ở đầu) là:",
    "options": [
      "[E(10), F(4), C(9), D(6)]",
      "[F(4), D(6), C(9), E(10)]",
      "[F(4), E(10), D(6), C(9)]",
      "[D(6), C(9), F(4), E(10)]"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Best-First Search gộp các đỉnh con vào L rồi sắp xếp TOÀN BỘ L theo h tăng dần: F(4) < D(6) < C(9) < E(10).",
    "id": "tt122"
  },
  {
    "question": "Với cùng dữ liệu trên: danh sách L đang là [D(h=6), C(h=9)]; đỉnh vừa lấy ra phát triển là B, sinh ra 2 đỉnh con E(h=10) và F(h=4). Nếu chạy thuật toán LEO ĐỒI (Hill-Climbing), danh sách L mới sau khi cập nhật là:",
    "options": [
      "[F(4), D(6), C(9), E(10)]",
      "[F(4), E(10), D(6), C(9)]",
      "[D(6), C(9), F(4), E(10)]",
      "[E(10), F(4), D(6), C(9)]"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Leo đồi chỉ sắp xếp danh sách con L1 = [F(4), E(10)] theo h tăng dần rồi chèn toàn bộ L1 vào ĐẦU L cũ → [F(4), E(10), D(6), C(9)].",
    "id": "tt123"
  },
  {
    "question": "Cho bài toán quy về bài toán con với trạng thái đầu a, tập đỉnh kết thúc T = {b, c, e, g, h, i} và các toán tử (Bài 3 & 4 FIT NEU): R1: a → d, e, f; R4: d → b, c; R6: f → c, g. Hỏi bộ toán tử {R1, R4, R6} có tạo thành một cây nghiệm giải được bài toán a không?",
    "options": [
      "Có, vì các đỉnh lá của cây nghiệm là {b, c, e, g} đều thuộc tập đỉnh kết thúc T",
      "Không, vì đỉnh d và f không nằm trong T",
      "Không, vì thiếu toán tử R2 và R3",
      "Không, vì đỉnh c xuất hiện hai lần"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Áp dụng R1 quy a thành (d VÀ e VÀ f); áp dụng R4 quy d thành (b VÀ c); áp dụng R6 quy f thành (c VÀ g). Mọi lá {b, c, e, g} đều thuộc T nên a GIẢI ĐƯỢC!",
    "id": "tt124"
  },
  {
    "question": "Cho đồ thị VÀ/HOẶC trong đó đỉnh gốc S là đỉnh HOẶC nối tới 2 nhánh: Nhánh 1 là đỉnh VÀ A (có 2 con là X giải được và Y không giải được); Nhánh 2 là đỉnh VÀ B (có 2 con là Z giải được và W giải được). Kết luận nào đúng?",
    "options": [
      "A giải được, B giải được, S giải được",
      "A không giải được, B giải được, S giải được",
      "A không giải được, B giải được, S không giải được",
      "Cả A, B, S đều không giải được"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "A là đỉnh VÀ nhưng có con Y không giải được → A không giải được. B là đỉnh VÀ và cả Z, W đều giải được → B giải được. S là đỉnh HOẶC có nhánh B giải được → S giải được!",
    "id": "tt125"
  },
  {
    "question": "Trong bài toán A*, giả sử danh sách L hiện có 3 đỉnh với (g, h) như sau: P(g=6, h=7), Q(g=9, h=3), R(g=5, h=9). Đỉnh nào sẽ được thuật toán A* chọn lấy ra phát triển tiếp theo?",
    "options": [
      "Đỉnh P (f = 13)",
      "Đỉnh Q (f = 12)",
      "Đỉnh R (f = 14)",
      "Đỉnh R vì g(R) = 5 nhỏ nhất"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "A* chọn đỉnh có f(u) = g(u) + h(u) nhỏ nhất: f(P)=13, f(Q)=12, f(R)=14 → chọn Q (f = 12).",
    "id": "tt126"
  },
  {
    "question": "Trong bài toán tìm đường đi ngắn nhất trên đồ thị, nếu ta chọn hàm heuristic h(u) = 0 với mọi đỉnh u, thì thuật toán A* sẽ suy biến thành thuật toán nào?",
    "options": [
      "Tìm kiếm theo chiều sâu (DFS)",
      "Tìm kiếm chi phí đồng nhất (Uniform-Cost Search / Dijkstra) chỉ xét g(u)",
      "Tìm kiếm leo đồi (Hill-Climbing)",
      "Thuật toán hợp giải Robinson"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Khi h(u) = 0 với mọi u, ta có f(u) = g(u) + 0 = g(u), tức A* luôn mở rộng đỉnh có chi phí thực tế g(u) nhỏ nhất — chính là Uniform-Cost Search (Dijkstra).",
    "id": "tt127"
  },
  {
    "question": "Cho bài toán 8-puzzle (sắp 8 ô số trên bảng 3×3). Nếu định nghĩa h1(u) là số ô số đang nằm sai vị trí so với trạng thái đích (không tính ô trống), nhận xét nào sau đây là ĐÚNG về h1(u)?",
    "options": [
      "h1(u) không chấp nhận được vì luôn lớn hơn số bước di chuyển thực tế",
      "h1(u) là hàm heuristic chấp nhận được vì mỗi ô sai vị trí cần ít nhất 1 bước di chuyển để về đúng chỗ",
      "h1(u) luôn bằng 0 với mọi trạng thái",
      "h1(u) chỉ dùng được cho thuật toán DFS"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch3-search",
    "lecture": 3,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Mỗi ô sai vị trí cần tối thiểu 1 bước trượt để về đúng đích nên h1(u) <= h*(u) với mọi trạng thái u → h1(u) là heuristic chấp nhận được (admissible).",
    "id": "tt128"
  },
  {
    "question": "Theo slide Chương 4, hai thuật toán chứng minh tự động tiêu biểu trên lôgíc mệnh đề là gì?",
    "options": [
      "Thuật toán A* và Thuật toán Nhánh – Cận",
      "Thuật toán tách chuyển vế Vương Hạo (Wong. H) và Thuật toán hợp giải Robinson",
      "Thuật toán K-means và Thuật toán SVM",
      "Thuật toán Perceptron và Thuật toán lan truyền ngược"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 4 & FIT NEU trình bày 2 thuật toán chứng minh tự động kinh điển: thuật toán tách chuyển vế Vương Hạo (Wong. H) và thuật toán hợp giải Robinson.",
    "id": "tt129"
  },
  {
    "question": "Trong các luật suy diễn cơ bản của lôgíc mệnh đề, quy tắc từ hai tiền đề (p → q) và p suy ra kết luận q có tên gọi là gì?",
    "options": [
      "Modus Tollens",
      "Modus Ponens (Luật tách)",
      "Luật phản chứng",
      "Luật phân phối"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Modus Ponens: từ (p → q) và p suy ra q. Còn Modus Tollens là từ (p → q) và ¬q suy ra ¬p.",
    "id": "tt130"
  },
  {
    "question": "Theo slide Chương 4 (TS. Lưu Minh Tuấn), độ phức tạp tính toán của thuật toán Vương Hạo và thuật toán hợp giải Robinson (với n là số ký hiệu/mệnh đề trong bài toán chuẩn) được nêu là:",
    "options": [
      "O(1)",
      "O(n)",
      "O(log n)",
      "Không xác định được"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Ghi nhớ đúng theo slide Chương 4 của TS. Lưu Minh Tuấn: độ phức tạp được nêu cho cả thuật toán Vương Hạo và Robinson là O(n).",
    "id": "tt131"
  },
  {
    "question": "Câu Horn (Horn Clause) được đặt theo tên nhà toán học nào và công bố vào năm nào (theo slide Chương 4)?",
    "options": [
      "Alan Turing, năm 1930",
      "Alfred Horn, năm 1951",
      "Robert Kowalski, năm 1971",
      "John Alan Robinson, năm 1965"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 4 ghi rõ: Câu Horn do nhà toán học Alfred Horn đưa ra năm 1951 (còn dạng câu Kowalski do Robert Kowalski đề xuất năm 1971).",
    "id": "tt132"
  },
  {
    "question": "Trong thuật toán tách chuyển vế Vương Hạo (Wong. H), một dòng/nhánh suy diễn dạng `VT ⇒ VP` được kết luận là ĐÚNG (chứng minh xong nhánh đó) khi nào?",
    "options": [
      "Khi cả VT và VP đều rỗng",
      "Khi VT và VP chỉ còn các mệnh đề đơn và có ít nhất một mệnh đề chung xuất hiện ở cả hai vế (VT ∩ VP ≠ ∅)",
      "Khi VT chứa đúng 1 mệnh đề và VP chứa 2 mệnh đề",
      "Khi mọi mệnh đề ở VT đều mang dấu phủ định"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Điều kiện dừng của thuật toán Vương Hạo: một mệnh đề chuẩn `VT ⇒ VP` được chứng minh là đúng khi tồn tại ít nhất một mệnh đề chung thuộc cả hai vế (VT ∩ VP ≠ ∅).",
    "id": "tt133"
  },
  {
    "question": "Để chứng minh `GT ⇒ KL` là ĐÚNG bằng thuật toán tách chuyển vế Vương Hạo, điều kiện cần và đủ trên cây tách nhánh là gì?",
    "options": [
      "Chỉ cần có ít nhất 1 nhánh lá được chứng minh đúng",
      "TẤT CẢ mọi nhánh lá sau khi tách chuyển vế đều phải được chứng minh đúng (VT ∩ VP ≠ ∅)",
      "Số nhánh tách ra phải là số chẵn",
      "Không được xuất hiện phép tuyển (∨) ở vế phải"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Mệnh đề ban đầu chỉ được chứng minh là ĐÚNG khi MỌI nhánh con tách ra đều đúng; chỉ cần tồn tại 1 nhánh không có phần tử chung giữa VT và VP thì kết luận KHÔNG được chứng minh.",
    "id": "tt134"
  },
  {
    "question": "Nguyên lý cốt lõi của thuật toán hợp giải Robinson khi chứng minh kết luận KL từ tập giả thiết GT là gì?",
    "options": [
      "Chứng minh trực tiếp bằng cách thêm KL vào GT",
      "Chứng minh bằng phản chứng: đưa các giả thiết và PHỦ ĐỊNH của kết luận (¬KL) về dạng tuyển các literal, sau đó hợp giải để dẫn tới mâu thuẫn (câu rỗng ∅ / cặp c và ¬c)",
      "Lập bảng chân trị cho toàn bộ 2^n trường hợp",
      "Biến đổi mọi mệnh đề về dạng chuẩn tuyển DNF"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Robinson dùng phương pháp phản chứng: hợp giải trên tập mệnh đề chuẩn của `GT ∪ {¬KL}`; nếu suy ra được mâu thuẫn (cặp literal đối nhau p và ¬p tạo câu rỗng) thì KL đúng.",
    "id": "tt135"
  },
  {
    "question": "Phép tương đương lôgíc nào sau đây được dùng để khử phép kéo theo `p → q` khi chuẩn hóa công thức về dạng chuẩn CNF?",
    "options": [
      "p → q ≡ p ∧ ¬q",
      "p → q ≡ ¬p ∨ q",
      "p → q ≡ ¬p ∧ q",
      "p → q ≡ p ∨ ¬q"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Luật khử phép kéo theo cơ bản: `p → q ≡ ¬p ∨ q` (chỉ sai khi p đúng và q sai).",
    "id": "tt136"
  },
  {
    "question": "Theo luật De Morgan trong lôgíc mệnh đề, hai đẳng thức nào sau đây là ĐÚNG?",
    "options": [
      "¬(p ∧ q) ≡ ¬p ∧ ¬q  và  ¬(p ∨ q) ≡ ¬p ∨ ¬q",
      "¬(p ∧ q) ≡ ¬p ∨ ¬q  và  ¬(p ∨ q) ≡ ¬p ∧ ¬q",
      "¬(p ∧ q) ≡ p ∨ q  và  ¬(p ∨ q) ≡ p ∧ q",
      "¬(p → q) ≡ ¬p → ¬q"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Luật De Morgan: phủ định của hội bằng tuyển các phủ định `¬(p ∧ q) ≡ ¬p ∨ ¬q`; phủ định của tuyển bằng hội các phủ định `¬(p ∨ q) ≡ ¬p ∧ ¬q`.",
    "id": "tt137"
  },
  {
    "question": "Trong thuật toán Vương Hạo, khi gặp dấu phủ định `¬a` ở Vế Trái (VT) hoặc Vế Phải (VP), ta xử lý như thế nào?",
    "options": [
      "Xóa bỏ hoàn toàn mệnh đề a khỏi cả hai vế",
      "Chuyển sang vế đối diện và bỏ dấu phủ định (¬a ở VT chuyển thành a ở VP; ¬a ở VP chuyển thành a ở VT)",
      "Tách dòng thành 2 nhánh con giống nhau",
      "Đổi ¬a thành a ngay tại vế hiện tại"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Bước 'chuyển vế' trong Vương Hạo: mệnh đề có dấu phủ định ở vế này được chuyển sang vế kia và bỏ dấu phủ định (¬).",
    "id": "tt138"
  },
  {
    "question": "Trong thuật toán Vương Hạo, trường hợp nào sau đây làm TÁCH một dòng thành 2 dòng (2 nhánh con)?",
    "options": [
      "Gặp phép hội (∧) ở Vế Trái hoặc phép tuyển (∨) ở Vế Phải",
      "Gặp phép tuyển (∨) ở Vế Trái hoặc phép hội (∧) ở Vế Phải",
      "Gặp dấu phủ định (¬) ở Vế Trái",
      "Gặp dấu phẩy (,) ngăn cách các mệnh đề"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Mẹo nhớ Vương Hạo: VT dấu phẩy nghĩa là VÀ (nên gặp ∧ ở VT chỉ thay bằng dấu phẩy, còn gặp ∨ ở VT phải tách 2 nhánh); VP dấu phẩy nghĩa là HOẶC (nên gặp ∨ ở VP thay bằng dấu phẩy, còn gặp ∧ ở VP phải tách 2 nhánh).",
    "id": "tt139"
  },
  {
    "question": "Luật suy diễn Modus Tollens phát biểu đúng dưới dạng nào sau đây?",
    "options": [
      "Từ (p → q) và p suy ra q",
      "Từ (p → q) và ¬q suy ra ¬p",
      "Từ (p → q) và q suy ra p",
      "Từ (p ∨ q) và p suy ra ¬q"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Modus Tollens (phủ định hậu kiện): nếu p kéo theo q mà q sai (¬q) thì chắc chắn p sai (¬p).",
    "id": "tt140"
  },
  {
    "question": "Đặt a: 'n là số nguyên chẵn', b: 'n là số nguyên tố', c: 'n = 2'. Tri thức 'Nếu n là số nguyên chẵn và n là số nguyên tố thì n = 2' (Bài 1 FIT NEU Chương 4) được biểu diễn bằng lôgíc mệnh đề là:",
    "options": [
      "(a ∨ b) → c",
      "(a ∧ b) → c",
      "a → (b ∧ c)",
      "c → (a ∧ b)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Theo hướng dẫn lời giải FIT NEU Bài 1 Chương 4: điều kiện đồng thời 'chẵn VÀ nguyên tố' là (a ∧ b), kéo theo kết luận c: `(a ∧ b) → c`.",
    "id": "tt141"
  },
  {
    "question": "Biểu thức nào sau đây là MỘT CÂU HORN (dạng chuẩn Horn)?",
    "options": [
      "¬a ∨ b ∨ c",
      "¬a ∨ ¬b ∨ c",
      "a ∨ b",
      "(a ∧ b) ∨ (c ∧ d)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Câu Horn là tuyển các literal có NHIỀU NHẤT 1 literal dương. `¬a ∨ ¬b ∨ c` chỉ có đúng 1 literal dương là c (tương đương `a ∧ b → c`). Các đáp án A, C có 2 literal dương; D là DNF.",
    "id": "tt142"
  },
  {
    "question": "Biến đổi biểu thức `(a ∧ b) → c` về dạng chuẩn hội (CNF) thu được kết quả nào sau đây?",
    "options": [
      "¬a ∧ ¬b ∨ c",
      "¬a ∨ ¬b ∨ c",
      "(¬a ∨ c) ∧ (¬b ∨ c)",
      "a ∨ b ∨ ¬c"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Khử phép kéo theo: `(a ∧ b) → c ≡ ¬(a ∧ b) ∨ c`. Áp dụng De Morgan: `¬a ∨ ¬b ∨ c`. Đây vừa là CNF vừa là câu Horn!",
    "id": "tt143"
  },
  {
    "question": "Biến đổi biểu thức `(a ∨ b) → c` về dạng chuẩn hội (CNF / dạng chuẩn Horn) thu được kết quả nào sau đây?",
    "options": [
      "¬a ∨ ¬b ∨ c",
      "(¬a ∨ c) ∧ (¬b ∨ c)",
      "(a ∨ ¬c) ∧ (b ∨ ¬c)",
      "¬a ∧ ¬b ∧ c"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Ta có `(a ∨ b) → c ≡ ¬(a ∨ b) ∨ c ≡ (¬a ∧ ¬b) ∨ c`. Phân phối ∨ qua ∧ thu được `(¬a ∨ c) ∧ (¬b ∨ c)` (gồm 2 câu Horn: `a → c` và `b → c`).",
    "id": "tt144"
  },
  {
    "question": "Biến đổi biểu thức `a → (b ∧ c)` về dạng chuẩn hội (CNF) thu được kết quả nào sau đây?",
    "options": [
      "¬a ∨ b ∨ c",
      "(¬a ∨ b) ∧ (¬a ∨ c)",
      "(a ∨ ¬b) ∧ (a ∨ ¬c)",
      "¬a ∧ b ∧ c"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Ta có `a → (b ∧ c) ≡ ¬a ∨ (b ∧ c) ≡ (¬a ∨ b) ∧ (¬a ∨ c)` (gồm 2 câu Horn: `a → b` và `a → c`).",
    "id": "tt145"
  },
  {
    "question": "Biểu thức nào sau đây đang ở ĐÚNG dạng chuẩn TUYỂN (DNF — Disjunctive Normal Form)?",
    "options": [
      "(a ∨ ¬b) ∧ (b ∨ c)",
      "(a ∧ ¬b) ∨ (¬a ∧ c) ∨ b",
      "a → (b ∨ c)",
      "¬(a ∧ b) ∧ c"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "DNF là TUYỂN (∨) của các biểu thức HỘI (∧) các literal hoặc literal đơn. Chỉ `(a ∧ ¬b) ∨ (¬a ∧ c) ∨ b` đúng định nghĩa DNF.",
    "id": "tt146"
  },
  {
    "question": "Áp dụng quy tắc hợp giải Robinson cho hai câu `C1 = ¬a ∨ ¬b ∨ c` và `C2 = ¬c ∨ d` (hợp giải theo cặp đối ngẫu c và ¬c) thu được câu giải thức nào?",
    "options": [
      "¬a ∨ ¬b ∨ d",
      "a ∨ b ∨ d",
      "¬a ∧ ¬b ∧ d",
      "¬a ∨ ¬b ∨ ¬d"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Hợp giải `C1` và `C2` bằng cách khử cặp literal đối nhau `c` và `¬c`, gộp các literal còn lại bằng phép tuyển: `¬a ∨ ¬b ∨ d`.",
    "id": "tt147"
  },
  {
    "question": "Cho tập giả thiết GT = {a, b}, hai luật `a ∧ b → c` và `b ∧ c → d`, cần chứng minh kết luận KL = {d} bằng thuật toán hợp giải Robinson (Bài 3 FIT NEU Chương 4). Tập các câu chuẩn đầu vào cho Robinson gồm những câu nào?",
    "options": [
      "{a, b, ¬a ∨ ¬b ∨ c, ¬b ∨ ¬c ∨ d, d}",
      "{a, b, ¬a ∨ ¬b ∨ c, ¬b ∨ ¬c ∨ d, ¬d}",
      "{¬a, ¬b, a ∨ b ∨ ¬c, b ∨ c ∨ ¬d, d}",
      "{a ∧ b, c, d, ¬d}"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Robinson đưa các giả thiết về dạng chuẩn tuyển literal (`a`, `b`, `¬a ∨ ¬b ∨ c`, `¬b ∨ ¬c ∨ d`) và THÊM PHỦ ĐỊNH của kết luận (`¬d`), rồi hợp giải ra câu rỗng (mâu thuẫn).",
    "id": "tt148"
  },
  {
    "question": "Với tập mệnh đề chuẩn của Robinson ở bài toán trên `{1: a; 2: b; 3: ¬a ∨ ¬b ∨ c; 4: ¬b ∨ ¬c ∨ d; 5: ¬d}`, khi hợp giải (4) với (5) rồi hợp giải kết quả với (2), ta thu được câu nào?",
    "options": [
      "c",
      "¬c",
      "¬a",
      "Câu rỗng ngay lập tức"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Hợp giải (4) `¬b ∨ ¬c ∨ d` với (5) `¬d` được `¬b ∨ ¬c`; hợp giải tiếp với (2) `b` khử `b` và `¬b` thu được `¬c` (sau đó hợp giải với (3), (1), (2) ra mâu thuẫn).",
    "id": "tt149"
  },
  {
    "question": "Khi chứng minh `a, b, (a ∧ b) → c, (b ∧ c) → d ⇒ d` bằng thuật toán Vương Hạo (Bài 2 FIT NEU Chương 4), sau khi khử phép kéo theo `¬(a ∧ b) ∨ c` ở Vế Trái và tách nhánh theo dấu tuyển `∨`, hai nhánh con đầu tiên là gì?",
    "options": [
      "Nhánh 1: `a, b, ¬(a ∧ b), (b ∧ c) → d ⇒ d`  và  Nhánh 2: `a, b, c, (b ∧ c) → d ⇒ d`",
      "Nhánh 1: `a, b ⇒ d`  và  Nhánh 2: `c ⇒ d`",
      "Nhánh 1: `a, b, c ⇒ d`  và  Nhánh 2: `a, b, ¬c ⇒ d`",
      "Không tách nhánh vì dấu ∨ nằm ở Vế Trái"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Gặp biểu thức tuyển `¬(a ∧ b) ∨ c` ở Vế Trái phải tách thành 2 nhánh con tương ứng với hai vế của phép tuyển: một nhánh chứa `¬(a ∧ b)` (chuyển vế thành `a ∧ b` ở VP rồi đúng ngay) và một nhánh chứa `c`.",
    "id": "tt150"
  },
  {
    "question": "Xét nhánh Vương Hạo đã tách xong: `a, b ⇒ b, c, d`. Kết luận về nhánh này là gì?",
    "options": [
      "Nhánh ĐÚNG (được chứng minh) vì có mệnh đề chung b ∈ VT ∩ VP",
      "Nhánh SAI vì a không xuất hiện ở VP",
      "Cần chuyển tiếp c và d sang VT",
      "Nhánh không xác định vì VT có 2 phần tử còn VP có 3 phần tử"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Ở nhánh `a, b ⇒ b, c, d`, cả hai vế chỉ còn mệnh đề đơn và `VT ∩ VP = {b} ≠ ∅` nên nhánh này ĐÚNG ngay lập tức.",
    "id": "tt151"
  },
  {
    "question": "Xét bài toán: cho giả thiết `p ∨ q`, `p → r`, `q → r`. Bằng suy diễn lôgíc mệnh đề, kết luận nào chắc chắn đúng?",
    "options": [
      "r",
      "¬r",
      "p ∧ q",
      "¬p ∧ ¬q"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Đây là luật Chứng minh theo trường hợp: vì `p ∨ q` đúng nên hoặc p đúng (suy ra r) hoặc q đúng (suy ra r). Trong mọi trường hợp r đều đúng.",
    "id": "tt152"
  },
  {
    "question": "Biến đổi phép tương đương hai chiều `p ↔ q` về dạng chuẩn hội (CNF) thu được biểu thức nào sau đây?",
    "options": [
      "(¬p ∨ q) ∧ (¬q ∨ p)",
      "(p ∧ q) ∨ (¬p ∧ ¬q)",
      "¬p ∨ ¬q",
      "(p ∨ q) ∧ (¬p ∨ ¬q)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Ta có `p ↔ q ≡ (p → q) ∧ (q → p) ≡ (¬p ∨ q) ∧ (¬q ∨ p)`. Đây là dạng chuẩn hội CNF (còn đáp án B là dạng chuẩn tuyển DNF).",
    "id": "tt153"
  },
  {
    "question": "Xét bài toán chứng minh `a ∨ b ⇒ a` bằng thuật toán Vương Hạo. Khi tách nhánh `a ∨ b` ở VT ta được hai nhánh `a ⇒ a` và `b ⇒ a`. Kết luận cuối cùng của thuật toán là gì?",
    "options": [
      "Chứng minh được (ĐÚNG) vì nhánh `a ⇒ a` đúng",
      "KHÔNG chứng minh được (SAI) vì nhánh `b ⇒ a` có VT ∩ VP = ∅",
      "Cần đảo vế thành `a ⇒ b` để chứng minh tiếp",
      "Thuật toán bị lặp vô hạn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch4-logic",
    "lecture": 4,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Vương Hạo đòi hỏi MỌI nhánh đều phải có phần tử chung giữa VT và VP. Nhánh `b ⇒ a` không có phần tử chung nên `a ∨ b ⇒ a` KHÔNG được chứng minh (và thực tế sai khi a=False, b=True).",
    "id": "tt154"
  },
  {
    "question": "Trong biểu diễn tri thức không chắc chắn (ví dụ hệ chuyên gia MYCIN, slide Chương 5), Hệ số tin cậy CF (Certainty Factor) được xác định theo công thức nào?",
    "options": [
      "CF(h, e) = MB(h, e) + MD(h, e)",
      "CF(h, e) = MB(h, e) - MD(h, e)",
      "CF(h, e) = MB(h, e) × MD(h, e)",
      "CF(h, e) = MB(h, e) / MD(h, e)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Theo slide Chương 5: CF(h, e) = MB(h, e) − MD(h, e), trong đó MB là độ đo tin cậy (Measure of Belief) và MD là độ đo không tin cậy (Measure of Disbelief).",
    "id": "tt155"
  },
  {
    "question": "Miền giá trị của Hệ số tin cậy CF(h, e) trong biểu diễn tri thức không chắc chắn là khoảng nào?",
    "options": [
      "[0; 1]",
      "[-1; 1]",
      "(-∞; +∞)",
      "[0; 100]"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Vì MB(h, e) ∈ [0; 1] và MD(h, e) ∈ [0; 1], nên CF(h, e) = MB − MD nhận giá trị trong đoạn [-1; 1] (+1: hoàn toàn tin, -1: hoàn toàn bác bỏ, 0: không có bằng chứng).",
    "id": "tt156"
  },
  {
    "question": "Trong phương pháp biểu diễn tri thức bằng bộ ba O – A – V, ba chữ cái O, A, V lần lượt viết tắt của những gì?",
    "options": [
      "Output – Action – Variable",
      "Object (Đối tượng) – Attribute (Thuộc tính) – Value (Giá trị)",
      "Operator – Algorithm – Vector",
      "Order – Array – Vertex"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Bộ ba liên hợp O – A – V gồm: Object (Đối tượng), Attribute (Thuộc tính) và Value (Giá trị), là đơn vị cơ sở cấu thành nên Khung tri thức (Frame).",
    "id": "tt157"
  },
  {
    "question": "Cấu trúc cơ bản của một Hệ cơ sở tri thức / Hệ chuyên gia gồm hai thành phần cốt lõi nào?",
    "options": [
      "Bộ biên dịch và Trình thông dịch",
      "Cơ sở tri thức (Knowledge Base) và Động cơ/Máy suy diễn (Inference Engine)",
      "Cảm biến và Bộ kích hoạt",
      "Lớp đầu vào và Lớp đầu ra"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Hệ cơ sở tri thức tách biệt rõ tri thức lưu trữ (Cơ sở tri thức gồm sự kiện & luật) với cơ chế lập luận (Động cơ suy diễn tiến/lùi).",
    "id": "tt158"
  },
  {
    "question": "Cơ chế hoạt động của kỹ thuật Suy diễn tiến (Forward Chaining) trên hệ luật sản xuất diễn ra theo chu trình nào?",
    "options": [
      "Xuất phát từ kết luận (đích), tìm ngược các luật có vế phải chứa đích để chứng minh vế trái",
      "Xuất phát từ tập sự kiện ban đầu (GT), lặp bước so khớp (match) luật thỏa điều kiện và kích hoạt (execute) để thêm sự kiện mới vào GT cho tới khi đạt đích hoặc không còn luật nào áp dụng được",
      "Chọn ngẫu nhiên một luật bất kỳ rồi gán giá trị True",
      "Chuyển toàn bộ luật sang đồ thị vô hướng rồi chạy Prim"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 5 mô tả Suy diễn tiến theo hướng dẫn bởi dữ liệu (data-driven) với chu trình match – execute: từ GT suy dần ra các sự kiện mới cho đến khi KL ⊆ GT.",
    "id": "tt159"
  },
  {
    "question": "Cơ chế hoạt động của kỹ thuật Suy diễn lùi (Backward Chaining) có đặc điểm nào sau đây?",
    "options": [
      "Dẫn bởi dữ liệu (data-driven): đi từ sự kiện ban đầu để sinh mọi hệ quả có thể",
      "Dẫn bởi mục tiêu (goal-driven): xuất phát từ đích cần chứng minh p, tìm các luật sinh ra p rồi đệ quy chứng minh các điều kiện ở vế trái cho đến khi mọi điều kiện đều nằm trong tập sự kiện ban đầu",
      "Không cần tập luật sản xuất",
      "Luôn sinh ra nhiều sự kiện trung gian dư thừa hơn suy diễn tiến"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Suy diễn lùi đi ngược từ mục tiêu cần chứng minh về tập giả thiết GT, nhờ đó chỉ tập trung vào các luật liên quan tới mục tiêu.",
    "id": "tt160"
  },
  {
    "question": "Theo slide Chương 5, Suy diễn tiến (Forward Chaining) thường phù hợp nhất với nhóm bài toán ứng dụng nào?",
    "options": [
      "Lập kế hoạch, điều hành, giám sát, điều khiển và diễn dịch dữ liệu",
      "Chỉ dùng cho bài toán chứng minh định lý hình học",
      "Chỉ dùng khi không có bất kỳ sự kiện đầu vào nào",
      "Chỉ dùng cho mạng nơ-ron nhiều lớp"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 5 nêu rõ: Suy diễn tiến phù hợp với lập kế hoạch, điều hành, điều khiển, diễn dịch (khi có nhiều dữ liệu ban đầu và cần biết hệ quả).",
    "id": "tt161"
  },
  {
    "question": "Theo slide Chương 5, Suy diễn lùi (Backward Chaining) thường phù hợp nhất với nhóm bài toán ứng dụng nào?",
    "options": [
      "Tổng hợp toàn bộ dữ liệu cảm biến theo thời gian thực",
      "Chẩn đoán bệnh, tìm lỗi hệ thống và kiểm chứng một giả thuyết/kết luận cụ thể",
      "Phân cụm dữ liệu không nhãn",
      "Vẽ đồ thị hàm số liên tục"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Suy diễn lùi cực kỳ hiệu quả cho chẩn đoán (ví dụ chẩn đoán bệnh/tìm lỗi thiết bị) khi đã có một số giả thuyết/đích cụ thể cần kiểm chứng.",
    "id": "tt162"
  },
  {
    "question": "Trong phân loại tri thức định tính (slide Chương 5), 'Tri thức thủ tục' (Procedural knowledge) mô tả nội dung gì?",
    "options": [
      "Mô tả các sự vật, khái niệm và thuộc tính tĩnh của đối tượng",
      "Mô tả CÁCH THỨC thực hiện một công việc, quy trình hay các bước giải quyết vấn đề (how-to)",
      "Mô tả chiến lược lựa chọn luật ưu tiên khi có nhiều luật cùng thỏa mãn",
      "Mô tả các đại lượng đo đạc số học thuần túy"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Phân biệt 3 loại tri thức định tính: Mô tả (biết cái gì — what), Thủ tục (biết cách làm — how), Điều khiển (biết khi nào dùng luật nào — meta-knowledge).",
    "id": "tt163"
  },
  {
    "question": "Trong phân loại tri thức định tính (slide Chương 5), 'Tri thức điều khiển' (Control knowledge) giữ vai trò gì?",
    "options": [
      "Lưu trữ tên và thuộc tính của từng đối tượng",
      "Chỉ dẫn chiến lược điều phối quá trình suy diễn, quyết định nên áp dụng luật/tri thức nào trước khi giải quyết xung đột",
      "Biểu diễn các con số nguyên trong bảng dữ liệu",
      "Thay thế hoàn toàn vai trò của tập sự kiện ban đầu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Tri thức điều khiển (siêu tri thức) hướng dẫn hệ thống chọn luật hợp lý khi tập xung đột (conflict set) có nhiều luật cùng kích hoạt được.",
    "id": "tt164"
  },
  {
    "question": "Trong mạng ngữ nghĩa (Semantic Network), hai loại quan hệ phổ biến nhất dùng để biểu diễn tính phân cấp và kế thừa thuộc tính giữa các khái niệm là gì?",
    "options": [
      "Quan hệ 'AND' và 'OR'",
      "Quan hệ 'IS-A' (là một) và 'HAS-A' / 'PART-OF' (có / là bộ phận của)",
      "Quan hệ 'TCP' và 'UDP'",
      "Quan hệ 'FIFO' và 'LIFO'"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Mạng ngữ nghĩa dùng các cung có nhãn như `IS-A` (kế thừa phân cấp lớp – đối tượng) và `HAS-A` / `PART-OF` (thuộc tính – thành phần).",
    "id": "tt165"
  },
  {
    "question": "Ưu điểm nổi bật của phương pháp biểu diễn tri thức bằng Khung (Frame) so với bộ ba O-A-V rời rạc là gì?",
    "options": [
      "Gom nhóm toàn bộ các khe (slot) thuộc tính của một đối tượng vào một cấu trúc thống nhất, hỗ trợ giá trị mặc định và kế thừa theo phân cấp",
      "Không cần định nghĩa đối tượng hay thuộc tính",
      "Tự động giải được mọi bài toán học sâu không cần dữ liệu",
      "Chỉ tốn đúng 1 bit bộ nhớ cho mỗi đối tượng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Frame tổ chức tập hợp các O-A-V của cùng đối tượng thành các khe (slots), cho phép kế thừa (inheritance), giá trị mặc định (default) và gắn thủ tục (demons).",
    "id": "tt166"
  },
  {
    "question": "Trong hệ suy diễn luật sản xuất, khi tại một bước có NHIỀU hơn một luật cùng khớp với tập sự kiện hiện tại (tập xung đột — conflict set), ta cần áp dụng kỹ thuật gì?",
    "options": [
      "Chiến lược giải quyết xung đột (như chọn luật đứng đầu, chọn luật đặc thù hơn, hoặc chọn luật chưa dùng)",
      "Xóa toàn bộ tập sự kiện hiện tại và kết luận bài toán vô nghiệm",
      "Chuyển đổi toàn bộ luật sang dạng DNF",
      "Dừng ngay chương trình vì bị lỗi cú pháp"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Khi có nhiều luật thỏa mãn đồng thời (tập SAT/conflict set), động cơ suy diễn dùng chiến lược giải quyết xung đột (ví dụ chọn luật chỉ số nhỏ nhất, chọn luật cụ thể nhất, hoặc không dùng lại luật đã bắn).",
    "id": "tt167"
  },
  {
    "question": "Cho hệ số đo mức độ tin cậy MB(h, e) = 0.85 và độ đo không tin cậy MD(h, e) = 0.25. Giá trị hệ số tin cậy CF(h, e) bằng bao nhiêu?",
    "options": [
      "1.10",
      "0.60",
      "-0.60",
      "0.2125"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Áp dụng công thức CF(h, e) = MB(h, e) − MD(h, e) = 0.85 − 0.25 = 0.60 (mức độ nghiêng về tin tưởng giả thuyết h).",
    "id": "tt168"
  },
  {
    "question": "Trong bài tập FIT NEU Chương 5 (Bài 1), luật `r3: b ∨ c → e` chưa ở dạng chuẩn Horn (luật sản xuất chuẩn). Khi tách chuẩn hóa `r3` về dạng chuẩn Horn, ta thu được các luật nào?",
    "options": [
      "Một luật duy nhất: `b ∧ c → e`",
      "Hai luật Horn: `r3a: b → e` và `r3b: c → e`",
      "Một luật duy nhất: `e → b ∧ c`",
      "Không thể đưa về dạng chuẩn Horn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Vì `(b ∨ c) → e ≡ ¬(b ∨ c) ∨ e ≡ (¬b ∨ e) ∧ (¬c ∨ e)`, nên `r3` tách tương đương thành đúng 2 luật Horn: `b → e` và `c → e`.",
    "id": "tt169"
  },
  {
    "question": "Cho tập sự kiện ban đầu GT = {a, b}, kết luận KL = {g} và tập luật (Bài 2 FIT NEU Chương 5): r1: a → c; r2: b → d; r3: c → e; r4: a ∧ d → e; r5: b ∧ c → f; r6: e ∧ f → g. Thực hiện Suy diễn tiến (mỗi bước ưu tiên chọn luật chỉ số nhỏ nhất chưa dùng trong tập SAT), thứ tự kích hoạt luật để chứng minh g là:",
    "options": [
      "r1 → r2 → r3 → r5 → r6 (hoặc r1 → r3 → r5 → r6 nếu dùng LIFO/ưu tiên luật mới)",
      "r6 → r5 → r3 → r1",
      "r1 → r2 → r4 → r6 (thiếu f)",
      "Không thể chứng minh được g từ GT = {a, b}"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Chạy suy diễn tiến chọn chỉ số nhỏ nhất chưa dùng: GT={a,b} → bắn r1 thêm c ({a,b,c}) → bắn r2 thêm d ({a,b,c,d}) → bắn r3 thêm e ({a,b,c,d,e}) → bắn r4 (e đã có) hoặc r5 thêm f → bắn r6 thêm g ∈ GT! (Trong mọi chiến lược hợp lệ đều cần sinh c, e, f rồi r6 sinh g).",
    "id": "tt170"
  },
  {
    "question": "Với tập luật ở bài trên (r1: a → c; r2: b → d; r3: c → e; r4: a ∧ d → e; r5: b ∧ c → f; r6: e ∧ f → g) và GT = {a, b}, số lượng luật TỐI THIỂU cần kích hoạt để suy diễn tiến ra được {g} là bao nhiêu?",
    "options": [
      "3 luật",
      "4 luật (r1, r3, r5, r6)",
      "5 luật",
      "6 luật"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Để bắn r6 (cần e và f): r1 (a→c) sinh c; r3 (c→e) sinh e; r5 (b∧c→f) sinh f; cuối cùng r6 (e∧f→g) sinh g. Chỉ cần tối thiểu 4 luật: r1, r3, r5, r6!",
    "id": "tt171"
  },
  {
    "question": "Cho GT = {t, r}, KL = {s} và tập luật (Bài 3 FIT NEU Chương 5): r1: t → q; r2: q ∧ r → s. Khi chạy Suy diễn lùi để chứng minh {s}, bước đầu tiên hệ thống sẽ làm gì?",
    "options": [
      "Kích hoạt ngay r1 từ t để suy ra q",
      "Tìm luật có vế phải là s (luật r2: q ∧ r → s), từ đó quy mục tiêu {s} về tập mục tiêu con {q, r}",
      "Thêm ¬s vào tập GT rồi hợp giải",
      "Kết luận ngay s sai vì s chưa nằm trong GT"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Suy diễn lùi xuất phát từ mục tiêu s → khớp vế phải luật r2 → sinh ra 2 mục tiêu con q và r (r đã thuộc GT; tiếp tục khớp q với r1 cần t ∈ GT → chứng minh thành công).",
    "id": "tt172"
  },
  {
    "question": "Cho GT = {a, b} và tập luật: r1: a ∧ b → c; r2: a ∧ h → d; r3a: b → e; r3b: c → e; r4: a ∧ d → m; r5: a ∧ b → o; r6: o ∧ e → m (từ Bài 1 FIT NEU Chương 5). Hỏi kết luận {m} có chứng minh được không và qua các sự kiện trung gian nào?",
    "options": [
      "Chứng minh được qua r5 (sinh o), r3a (sinh e) và r6 (o ∧ e → m)",
      "Chứng minh được qua r2 (sinh d) và r4 (a ∧ d → m)",
      "Không chứng minh được vì thiếu sự kiện h",
      "Không chứng minh được vì không có luật nào có vế phải là m"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Tuy không có h để kích hoạt r2/r4, nhưng từ GT={a,b}: r5 (a∧b→o) sinh o; r3a (b→e) sinh e; rồi r6 (o∧e→m) sinh m! Vậy {m} chứng minh được.",
    "id": "tt173"
  },
  {
    "question": "Xét câu mô tả: 'Chiếc xe ô tô VinFast VF8 có màu sắc là Trắng'. Biểu diễn đúng câu này theo bộ ba liên hợp O – A – V là:",
    "options": [
      "(Màu sắc, Trắng, Xe VF8)",
      "(Xe VF8, Màu sắc, Trắng)",
      "(Trắng, Xe VF8, Màu sắc)",
      "(Xe VF8, Trắng, Màu sắc)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Đúng thứ tự (Object, Attribute, Value): Đối tượng O = Xe VF8, Thuộc tính A = Màu sắc, Giá trị V = Trắng.",
    "id": "tt174"
  },
  {
    "question": "Cho mạng ngữ nghĩa có các cung: `Chim cánh cụt —(IS-A)→ Chim`, `Chim —(HAS)→ Cánh`, `Chim —(CAN)→ Bay`, và tại nút `Chim cánh cụt` có ghi đè `Chim cánh cụt —(CAN)→ Không bay`. Kết luận đúng theo cơ chế kế thừa (inheritance) là:",
    "options": [
      "Chim cánh cụt có cánh (kế thừa từ Chim) và không bay (giá trị đặc thù tại nút con ghi đè nút cha)",
      "Chim cánh cụt bay được vì nút cha luôn ghi đè nút con",
      "Chim cánh cụt không có cánh vì đã có thuộc tính ghi đè",
      "Mạng ngữ nghĩa không biểu diễn được ngoại lệ"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Trong mạng ngữ nghĩa và Frame, nút con kế thừa thuộc tính của nút cha (`có cánh`), nhưng thuộc tính định nghĩa trực tiếp ở nút con (`không bay`) sẽ ghi đè mặc định của cha.",
    "id": "tt175"
  },
  {
    "question": "Cho GT = {a}, tập luật: r1: a → b; r2: b ∧ c → d; r3: a → e; r4: e → c. Khi thực hiện Suy diễn tiến đến khi dừng (bão hòa), tập sự kiện cuối cùng thu được là:",
    "options": [
      "{a, b, e}",
      "{a, b, c, e}",
      "{a, b, c, d, e}",
      "{a, e, c}"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Bước 1: r1 thêm b ({a,b}); r3 thêm e ({a,b,e}); r4 thêm c ({a,b,e,c}); r2 (b∧c→d) thỏa mãn thêm d → tập bão hòa là {a, b, c, d, e}.",
    "id": "tt176"
  },
  {
    "question": "Một hệ chuyên gia chẩn đoán lỗi mạng có 500 luật sản xuất nhưng người dùng chỉ muốn kiểm tra duy nhất 1 giả thuyết: 'Có phải máy tính đang bị lỗi DNS không?'. Chiến lược suy diễn nào tiết kiệm số bước kiểm tra nhất?",
    "options": [
      "Suy diễn tiến toàn bộ 500 luật rồi xem có sinh ra lỗi DNS không",
      "Suy diễn lùi xuất phát từ mục tiêu 'Lỗi DNS' để chỉ kiểm tra các luật và triệu chứng liên quan trực tiếp",
      "Tìm kiếm theo chiều rộng trên toàn bộ cơ sở dữ liệu",
      "Biểu diễn bằng giải thuật di truyền"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch5-knowledge",
    "lecture": 5,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Khi chỉ cần kiểm chứng một giả thuyết/đích cụ thể giữa hàng trăm luật, Suy diễn lùi (goal-driven) tối ưu nhất vì chỉ truy vấn các điều kiện dẫn tới đích đó.",
    "id": "tt177"
  },
  {
    "question": "Theo định nghĩa kinh điển của Tom Mitchell trong slide Chương 6, một bài toán học máy được mô tả bởi bộ ba (T, P, E) lần lượt là gì?",
    "options": [
      "Time (Thời gian), Process (Quy trình), Error (Sai số)",
      "Task (Nhiệm vụ), Performance measure (Độ đo hiệu năng), Experience (Kinh nghiệm/Dữ liệu)",
      "Training (Huấn luyện), Prediction (Dự đoán), Evaluation (Đánh giá)",
      "Tree (Cây), Perceptron (Nơ-ron), Entropy (Độ hỗn loạn)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Định nghĩa Tom Mitchell (slide Chương 6): một chương trình máy tính học từ kinh nghiệm E đối với lớp nhiệm vụ T và độ đo hiệu năng P nếu hiệu năng trên T (đo bởi P) tăng theo E.",
    "id": "tt178"
  },
  {
    "question": "Trong thực hành xây dựng mô hình học máy (slide Chương 6), tập dữ liệu ban đầu thường được phân hoạch thành 3 tập con không giao nhau nào?",
    "options": [
      "Input set, Hidden set, Output set",
      "Tập huấn luyện (Training set), Tập kiểm định/tinh chỉnh (Validation set) và Tập kiểm thử (Test set)",
      "Tập có giám sát, Tập không giám sát và Tập tăng cường",
      "Tập mờ, Tập rõ và Tập mức alpha"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 6 trình bày chuẩn 3 tập: Training set (huấn luyện tham số), Validation set (chọn mô hình/siêu tham số) và Test set (đánh giá khách quan cuối cùng).",
    "id": "tt179"
  },
  {
    "question": "Định lý 'Không có bữa trưa miễn phí' (No-Free-Lunch Theorem — Wolpert & Macready, 1997) trong Học máy khẳng định điều gì?",
    "options": [
      "Mạng nơ-ron sâu luôn vượt trội mọi thuật toán khác trên mọi tập dữ liệu",
      "Không tồn tại một thuật toán học máy duy nhất nào là tốt nhất cho tất cả mọi bài toán và mọi tập dữ liệu",
      "Mọi thuật toán học máy đều cho độ chính xác giống hệt nhau trên cùng 1 tập dữ liệu",
      "Học không giám sát luôn tốt hơn học có giám sát"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Định lý No-Free-Lunch (slide Chương 6): không có thuật toán nào tốt nhất cho mọi bài toán; cần chọn thuật toán phù hợp với đặc trưng bài toán và dữ liệu.",
    "id": "tt180"
  },
  {
    "question": "Trong Giải thuật di truyền (GA — Genetic Algorithm), ba toán tử di truyền cơ bản tạo thế hệ mới gồm những gì?",
    "options": [
      "Hội, Tuyển và Phủ định",
      "Chọn lọc (Selection), Lai ghép (Crossover) và Đột biến (Mutation)",
      "Lan truyền thuận, Lan truyền ngược và Chuẩn hóa",
      "Huấn luyện, Kiểm định và Kiểm thử"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Chu trình chuẩn của GA: Khởi tạo quần thể → Đánh giá hàm thích nghi (Fitness) → Chọn lọc (Selection) → Lai ghép (Crossover) → Đột biến (Mutation) → Lặp tới điều kiện dừng.",
    "id": "tt181"
  },
  {
    "question": "Mạng nơ-ron Hopfield (đề xuất năm 1982) có đặc điểm cấu trúc nào sau đây theo slide Chương 6?",
    "options": [
      "Mạng truyền thẳng nhiều lớp dùng lan truyền ngược",
      "Mạng hồi quy 1 lớp, tự kết hợp (auto-associative), các đầu vào/ra dạng lưỡng cực {-1, +1}, đường chéo ma trận trọng số w_ii = 0",
      "Mạng chỉ có 1 nơ-ron duy nhất dùng hàm sigmoid",
      "Mạng chỉ áp dụng cho bài toán hồi quy tuyến tính liên tục"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 6 mô tả mạng Hopfield: 1 lớp, hồi quy (liên kết đối xứng w_ij = w_ji, không tự nối w_ii = 0), hoạt động với giá trị lưỡng cực {-1, 1} và hàm kích hoạt dấu (sign).",
    "id": "tt182"
  },
  {
    "question": "Trong lý thuyết tập mờ (slide Chương 6), Giá (Support) của tập mờ A trên vũ trụ U được định nghĩa là tập rõ nào?",
    "options": [
      "Tập các phần tử x ∈ U có độ thuộc μ_A(x) = 1",
      "Tập các phần tử x ∈ U có độ thuộc μ_A(x) > 0 (ký hiệu A_0^0)",
      "Tập các phần tử x ∈ U có độ thuộc μ_A(x) >= 0.5",
      "Tập các phần tử x ∈ U có độ thuộc μ_A(x) = 0"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "nho",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 6: Tập mức α là A_α = {x ∈ U | μ_A(x) >= α}; còn Giá (Support) của tập mờ A là A_0^0 = {x ∈ U | μ_A(x) > 0}.",
    "id": "tt183"
  },
  {
    "question": "Hiện tượng 'Quá khớp' (Overfitting) trong Học máy xảy ra khi nào?",
    "options": [
      "Mô hình đạt độ chính xác rất cao trên tập huấn luyện nhưng dự đoán kém trên tập kiểm thử (khả năng tổng quát hóa kém)",
      "Mô hình dự đoán kém trên cả tập huấn luyện lẫn tập kiểm thử",
      "Tập dữ liệu huấn luyện có quá ít thuộc tính đầu vào",
      "Mô hình dự đoán đúng 100% trên cả tập huấn luyện và tập kiểm thử"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Overfitting (phương sai cao): mô hình học thuộc lòng cả nhiễu của tập huấn luyện nên sai số train rất thấp nhưng sai số test cao. Ngược lại, Underfitting (độ lệch cao) kém trên cả train và test.",
    "id": "tt184"
  },
  {
    "question": "Phân biệt hai bài toán chính trong Học có giám sát: Phân lớp (Classification) và Hồi quy (Regression)?",
    "options": [
      "Phân lớp dự đoán nhãn đầu ra RỜI RẠC (lớp/danh mục); Hồi quy dự đoán giá trị đầu ra LIÊN TỤC (số thực)",
      "Phân lớp là học không giám sát; Hồi quy là học có giám sát",
      "Phân lớp dự đoán giá trị số thực liên tục; Hồi quy dự đoán nhãn rời rạc",
      "Cả hai đều không sử dụng dữ liệu gán nhãn khi huấn luyện"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Classification dự đoán biến mục tiêu rời rạc (VD: email spam/không spam, loại bệnh); Regression dự đoán biến mục tiêu số thực liên tục (VD: giá nhà, nhiệt độ ngày mai).",
    "id": "tt185"
  },
  {
    "question": "Mạng Perceptron một lớp (Rosenblatt, 1960) có hạn chế toán học kinh điển nào?",
    "options": [
      "Không thể học được bất kỳ hàm logic nào, kể cả AND và OR",
      "Chỉ phân lớp chính xác các tập dữ liệu TÁCH BIỆT TUYẾN TÍNH (linearly separable), không biểu diễn được hàm XOR",
      "Không có thuật toán cập nhật trọng số",
      "Chỉ chạy được với 1 đầu vào duy nhất"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Perceptron một lớp chỉ tạo ra siêu phẳng tuyến tính nên biểu diễn được AND, OR, NOT nhưng KHÔNG giải được bài toán XOR (không tách biệt tuyến tính) — cần mạng nhiều lớp (MLP/BPNN).",
    "id": "tt186"
  },
  {
    "question": "Theo slide Chương 6 về Mạng nơ-ron nhiều lớp lan truyền ngược (BPNN), khả năng xấp xỉ hàm của mạng có 1 lớp ẩn và 2 lớp ẩn như thế nào?",
    "options": [
      "1 lớp ẩn chỉ xấp xỉ được hàm bậc nhất; 2 lớp ẩn chỉ xấp xỉ được hàm bậc hai",
      "Mạng 1 lớp ẩn có thể xấp xỉ mọi hàm liên tục; mạng 2 lớp ẩn có thể xấp xỉ mọi hàm bất kỳ (kể cả không liên tục) với độ chính xác tùy ý",
      "Số lớp ẩn không ảnh hưởng gì đến khả năng biểu diễn hàm",
      "Mạng lan truyền ngược không có lớp ẩn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Slide Chương 6 nêu rõ: BPNN với 1 lớp ẩn xấp xỉ được mọi hàm liên tục; với 2 lớp ẩn xấp xỉ được mọi hàm bất kỳ.",
    "id": "tt187"
  },
  {
    "question": "Sự khác biệt quan trọng giữa tính chất của Tập mờ (Fuzzy Set) và Tập rõ (Crisp Set) đối với luật bù là gì?",
    "options": [
      "Với tập mờ A, luôn có A ∪ Ā = U và A ∩ Ā = ∅ giống hệt tập rõ",
      "Với tập mờ A nói chung, A ∪ Ā ≠ U và A ∩ Ā ≠ ∅ (không thỏa luật bài trung và luật phi mâu thuẫn của tập rõ)",
      "Tập mờ không định nghĩa được phép bù Ā",
      "Độ thuộc của phần tử trong tập mờ có thể lớn hơn 1 hoặc nhỏ hơn 0"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Vì μ_Ā(x) = 1 − μ_A(x) ∈ [0; 1], ví dụ tại μ_A(x) = 0.6 thì μ_Ā(x) = 0.4 → max(0.6, 0.4) = 0.6 ≠ 1 và min(0.6, 0.4) = 0.4 ≠ 0. Do đó A ∪ Ā ≠ U và A ∩ Ā ≠ ∅!",
    "id": "tt188"
  },
  {
    "question": "Trong đại số tập mờ, hai phép toán cơ bản Hợp (A ∪ B) và Giao (A ∩ B) chuẩn Zadeh được định nghĩa thông qua hàm thuộc như thế nào?",
    "options": [
      "μ_{A∪B}(x) = min(μ_A(x), μ_B(x))  và  μ_{A∩B}(x) = max(μ_A(x), μ_B(x))",
      "μ_{A∪B}(x) = max(μ_A(x), μ_B(x))  và  μ_{A∩B}(x) = min(μ_A(x), μ_B(x))",
      "μ_{A∪B}(x) = μ_A(x) + μ_B(x)  và  μ_{A∩B}(x) = μ_A(x) - μ_B(x)",
      "μ_{A∪B}(x) = μ_A(x) × μ_B(x)  và  μ_{A∩B}(x) = 1 - μ_A(x)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Định nghĩa chuẩn Zadeh (slide Chương 6): Hợp (Union) lấy MAX, Giao (Intersection) lấy MIN, Bù (Complement) lấy 1 − μ(x).",
    "id": "tt189"
  },
  {
    "question": "Trong Giải thuật di truyền (GA), vai trò chính của toán tử Đột biến (Mutation) là gì?",
    "options": [
      "Loại bỏ tất cả cá thể tốt nhất khỏi quần thể",
      "Tạo ra sự đa dạng di truyền mới, giúp thuật toán tránh bị kẹt tại cực trị địa phương",
      "Thay thế hoàn toàn hàm đánh giá độ thích nghi (Fitness)",
      "Đảm bảo quần thể luôn giữ nguyên không đổi qua mọi thế hệ"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Đột biến (thay đổi ngẫu nhiên một vài gen với xác suất nhỏ) giúp duy trì tính đa dạng quần thể và thoát khỏi bẫy cực trị địa phương.",
    "id": "tt190"
  },
  {
    "question": "Trong Học máy, điểm khác nhau giữa Học tăng cường (Reinforcement Learning) và Học có giám sát (Supervised Learning) là gì?",
    "options": [
      "Học tăng cường học thông qua tương tác với môi trường và nhận tín hiệu thưởng/phạt (reward/penalty) thay vì được cấp sẵn cặp (đầu vào, nhãn đúng) cho từng bước",
      "Học tăng cường không có mục tiêu tối ưu hóa nào",
      "Học tăng cường chỉ dùng cho bài toán phân tích bảng Excel tĩnh",
      "Học có giám sát không dùng dữ liệu có nhãn"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Học tăng cường cho tác tử thử hành động trong môi trường và tối đa hóa tổng phần thưởng tích lũy dài hạn thay vì học từ nhãn đáp án tĩnh.",
    "id": "tt191"
  },
  {
    "question": "Trong bài toán Khai phá dữ liệu (Data Mining), kỹ thuật tìm ra quy luật dạng 'Khách hàng mua bánh mì và bơ thường mua thêm sữa (độ hỗ trợ 40%, độ tin cậy 80%)' thuộc bài toán nào?",
    "options": [
      "Phân lớp (Classification)",
      "Khai phá luật kết hợp (Association Rule Mining)",
      "Hồi quy (Regression)",
      "Phân cụm theo mật độ (Density-based Clustering)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Khai phá luật kết hợp (Association Rule Mining — ví dụ thuật toán Apriori) tìm các luật kéo theo X → Y dựa trên hai độ đo Support (độ hỗ trợ) và Confidence (độ tin cậy).",
    "id": "tt192"
  },
  {
    "question": "Trong mô hình một nơ-ron nhân tạo, hai hàm thành phần chính xử lý các tín hiệu đầu vào s_j kèm trọng số w_j để tạo đầu ra là gì?",
    "options": [
      "Hàm tổng có trọng số Net = ∑(w_j × s_j) và Hàm kích hoạt (hàm truyền) out = g(Net)",
      "Hàm hợp max và Hàm giao min",
      "Hàm chi phí g(u) và Hàm heuristic h(u)",
      "Hàm chọn lọc và Hàm đột biến"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "hieu",
    "sources": [
      "SLIDE-CHINH"
    ],
    "explanation": "Cấu tạo toán học một nơ-ron (slide Chương 6): bước 1 tính tổng có trọng số `Net = ∑ w_j · s_j`; bước 2 đưa qua hàm kích hoạt (step, sign, sigmoid...) `out = g(Net)`.",
    "id": "tt193"
  },
  {
    "question": "Cho tập mờ A = 0.3/x1 + 0.9/x2 + 0.7/x3 + 0.4/x4 (Bài tập slide Chương 6 trang 177 & Bài 2 FIT NEU). Tập rõ gần tập mờ A nhất (A_rõ) là:",
    "options": [
      "0/x1 + 1/x2 + 1/x3 + 0/x4",
      "1/x1 + 1/x2 + 1/x3 + 1/x4",
      "0/x1 + 1/x2 + 0/x3 + 0/x4",
      "0/x1 + 1/x2 + 1/x3 + 1/x4"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Quy tắc xác định tập rõ gần nhất (slide p.177): μ >= 0.5 thì gán 1, μ < 0.5 thì gán 0. Với (0.3, 0.9, 0.7, 0.4) → (0, 1, 1, 0).",
    "id": "tt194"
  },
  {
    "question": "Với tập mờ A = 0.3/x1 + 0.9/x2 + 0.7/x3 + 0.4/x4 (Bài 2 FIT NEU Chương 6), khoảng cách Hamming d(A, A_rõ) và chỉ số mờ theo khoảng cách Hamming ν(A) lần lượt bằng bao nhiêu?",
    "options": [
      "d = 1.10 và ν(A) = 0.55",
      "d = 0.55 và ν(A) = 1.10",
      "d = 1.10 và ν(A) = 0.275",
      "d = 2.30 và ν(A) = 1.15"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "A_rõ = (0, 1, 1, 0). Khoảng cách Hamming d = |0.3-0| + |0.9-1| + |0.7-1| + |0.4-0| = 0.3 + 0.1 + 0.3 + 0.4 = 1.1. Chỉ số mờ ν(A) = (2/n)·d = (2/4)·1.1 = 0.55 (khớp 100% đáp án FIT NEU!).",
    "id": "tt195"
  },
  {
    "question": "Với tập mờ A = 0.3/x1 + 0.9/x2 + 0.7/x3 + 0.4/x4 (Bài 2 FIT NEU Chương 6), chỉ số mờ theo khoảng cách Ơclít η(A) = (2/√n)·e(A, A_rõ) bằng bao nhiêu (làm tròn 2 chữ số thập phân)?",
    "options": [
      "0.35",
      "0.55",
      "0.59",
      "0.70"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "e(A, A_rõ) = √(0.3² + 0.1² + 0.3² + 0.4²) = √(0.09 + 0.01 + 0.09 + 0.16) = √0.35 ≈ 0.5916. Với n = 4 thì 2/√4 = 1 ⇒ η(A) = 1 × √0.35 ≈ 0.59 (khớp 100% đáp án FIT NEU!).",
    "id": "tt196"
  },
  {
    "question": "Cho tập mờ B = 0.2/x1 + 0.6/x2 + 0.8/x3 + 0.5/x4. Tính chỉ số mờ theo khoảng cách Hamming ν(B) = (2/n)·d(B, B_rõ):",
    "options": [
      "0.55",
      "0.60",
      "0.65",
      "0.75"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Quy ước >= 0.5 → 1: B_rõ = (0, 1, 1, 1). d = |0.2-0| + |0.6-1| + |0.8-1| + |0.5-1| = 0.2 + 0.4 + 0.2 + 0.5 = 1.3. Do đó ν(B) = (2/4)·1.3 = 0.65.",
    "id": "tt197"
  },
  {
    "question": "Cho tập mờ A = 0.2/x1 + 0.7/x2 + 0.5/x3 + 0.9/x4 + 0.0/x5. Tập mức α với α = 0.5 (ký hiệu A_0.5) gồm những phần tử nào?",
    "options": [
      "{x2, x4}",
      "{x2, x3, x4}",
      "{x1, x2, x3, x4}",
      "{x1, x3, x5}"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Tập mức α định nghĩa là A_α = {x ∈ U | μ_A(x) >= α}. Với α = 0.5, các phần tử có μ >= 0.5 là x2 (0.7), x3 (0.5) và x4 (0.9) → {x2, x3, x4}.",
    "id": "tt198"
  },
  {
    "question": "Với cùng tập mờ A = 0.2/x1 + 0.7/x2 + 0.5/x3 + 0.9/x4 + 0.0/x5, Giá (Support) của tập mờ A là tập hợp nào?",
    "options": [
      "{x2, x3, x4}",
      "{x1, x2, x3, x4}",
      "{x1, x2, x3, x4, x5}",
      "{x4}"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Giá của tập mờ là A_0^0 = {x ∈ U | μ_A(x) > 0}. Ngoại trừ x5 có μ = 0, cả 4 phần tử x1, x2, x3, x4 đều có μ > 0 → {x1, x2, x3, x4}.",
    "id": "tt199"
  },
  {
    "question": "Cho hai tập mờ tại phần tử x có độ thuộc μ_A(x) = 0.6 và μ_B(x) = 0.5. Tính giá trị độ thuộc của Tổng đại số (A ⊕ B) và Tích đại số (A · B) tại x theo slide Chương 6:",
    "options": [
      "Tổng đại số = 1.1; Tích đại số = 0.3",
      "Tổng đại số = 0.8; Tích đại số = 0.3",
      "Tổng đại số = 0.6; Tích đại số = 0.5",
      "Tổng đại số = 0.8; Tích đại số = 0.1"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Công thức slide Chương 6: Tổng đại số = μ_A + μ_B − μ_A·μ_B = 0.6 + 0.5 − 0.3 = 0.8; Tích đại số = μ_A·μ_B = 0.6 × 0.5 = 0.3.",
    "id": "tt200"
  },
  {
    "question": "Cho hai tập mờ A = 0.2/x1 + 0.7/x2 + 0.4/x3 và B = 0.5/x1 + 0.3/x2 + 0.8/x3. Kết quả của phép Hợp (A ∪ B), Giao (A ∩ B) và khoảng cách Hamming d(A, B) là:",
    "options": [
      "A∪B = (0.5, 0.7, 0.8); A∩B = (0.2, 0.3, 0.4); d(A,B) = 1.1",
      "A∪B = (0.2, 0.3, 0.4); A∩B = (0.5, 0.7, 0.8); d(A,B) = 1.1",
      "A∪B = (0.5, 0.7, 0.8); A∩B = (0.2, 0.3, 0.4); d(A,B) = 0.9",
      "A∪B = (0.7, 1.0, 1.2); A∩B = (0.1, 0.21, 0.32); d(A,B) = 1.1"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Hợp lấy max: (0.5, 0.7, 0.8); Giao lấy min: (0.2, 0.3, 0.4); Hamming d(A,B) = |0.2-0.5| + |0.7-0.3| + |0.4-0.8| = 0.3 + 0.4 + 0.4 = 1.1.",
    "id": "tt201"
  },
  {
    "question": "Cho hai tập mờ A = 0.1/x1 + 0.5/x2 và B = 0.4/x1 + 0.9/x2. Khoảng cách Ơclít e(A, B) giữa hai tập mờ này bằng bao nhiêu?",
    "options": [
      "0.25",
      "0.50",
      "0.70",
      "0.35"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Khoảng cách Ơclít: e(A, B) = √((0.1 − 0.4)² + (0.5 − 0.9)²) = √(0.09 + 0.16) = √0.25 = 0.50.",
    "id": "tt202"
  },
  {
    "question": "Thiết kế một nơ-ron nhân tạo mô phỏng cổng lôgíc AND 2 đầu vào nhị phân x1, x2 ∈ {0, 1} sử dụng hàm kích hoạt bước (out = 1 nếu Net >= θ, ngược lại 0). Bộ tham số (w1, w2, ngưỡng θ) nào sau đây ĐÚNG (theo slide Chương 6 & Bài 1 FIT NEU)?",
    "options": [
      "w1 = 1, w2 = 1, θ = 0.5",
      "w1 = 1, w2 = 1, θ = 1.5",
      "w1 = -1, w2 = -1, θ = -0.5",
      "w1 = 1, w2 = -1, θ = 1.5"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Kiểm tra với w1=1, w2=1, θ=1.5: (0,0)→0<1.5(0); (0,1)→1<1.5(0); (1,0)→1<1.5(0); (1,1)→2>=1.5(1) → đúng cổng AND! (Còn θ=0.5 là cổng OR).",
    "id": "tt203"
  },
  {
    "question": "Thiết kế một nơ-ron nhân tạo mô phỏng cổng lôgíc OR 2 đầu vào nhị phân x1, x2 ∈ {0, 1} dùng hàm bước (out = 1 nếu Net >= θ, ngược lại 0). Bộ tham số (w1, w2, θ) nào sau đây ĐÚNG?",
    "options": [
      "w1 = 1, w2 = 1, θ = 0.5",
      "w1 = 1, w2 = 1, θ = 1.5",
      "w1 = -1, w2 = 1, θ = 0.5",
      "w1 = 1, w2 = 1, θ = 2.5"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Kiểm tra với w1=1, w2=1, θ=0.5: (0,0)→0<0.5(0); (0,1)→1>=0.5(1); (1,0)→1>=0.5(1); (1,1)→2>=0.5(1) → đúng cổng OR!",
    "id": "tt204"
  },
  {
    "question": "Thiết kế một nơ-ron mô phỏng cổng đảo NOT 1 đầu vào x ∈ {0, 1} dùng hàm bước (out = 1 nếu w·x >= θ, ngược lại 0). Cặp tham số (w, θ) nào sau đây ĐÚNG?",
    "options": [
      "w = 1, θ = 0.5",
      "w = -1, θ = -0.5",
      "w = -1, θ = 0.5",
      "w = 1, θ = -0.5"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Kiểm tra với w = -1, θ = -0.5: khi x = 0 → Net = 0 >= -0.5 ⇒ out = 1; khi x = 1 → Net = -1 < -0.5 ⇒ out = 0. Đúng chuẩn cổng NOT!",
    "id": "tt205"
  },
  {
    "question": "Trong mạng nơ-ron Hopfield huấn luyện với 2 mẫu lưỡng cực p1 = (1, -1, 1) và p2 = (-1, -1, 1), áp dụng công thức w_ji = ∑(x_sj · x_si) (với i ≠ j, w_ii = 0). Giá trị hai trọng số w_12 và w_23 lần lượt bằng bao nhiêu?",
    "options": [
      "w_12 = 0 và w_23 = -2",
      "w_12 = -2 và w_23 = 0",
      "w_12 = 2 và w_23 = -2",
      "w_12 = 0 và w_23 = 2"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Tính trực tiếp theo slide Chương 6: w_12 = (1)(-1) + (-1)(-1) = -1 + 1 = 0; w_23 = (-1)(1) + (-1)(1) = -1 + (-1) = -2.",
    "id": "tt206"
  },
  {
    "question": "Trong quá trình huấn luyện mạng Perceptron theo luật cập nhật `W_j(mới) = W_j(cũ) + α · X_j · Err` (với Err = T − O). Biết W_j(cũ) = 0.2, tốc độ học α = 0.1, đầu vào X_j = 1, đầu ra mong muốn T = 1 nhưng đầu ra thực tế mạng dự đoán O = 0. Giá trị W_j(mới) bằng bao nhiêu?",
    "options": [
      "0.1",
      "0.2",
      "0.3",
      "0.4"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ttnt-ch6-ml-ann-fuzzy",
    "lecture": 6,
    "bloom": "van-dung",
    "sources": [
      "DE-THI-NEU"
    ],
    "explanation": "Sai số Err = T − O = 1 − 0 = 1. Cập nhật trọng số: W_j(mới) = 0.2 + 0.1 × 1 × 1 = 0.3.",
    "id": "tt207"
  }
];

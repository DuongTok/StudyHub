window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA["tri-tue-nhan-tao"] = window.SUBJECT_DATA["tri-tue-nhan-tao"] || {};

window.SUBJECT_DATA["tri-tue-nhan-tao"].knowledge = [
  {
    id: "ttnt-tong-quan",
    badge: "Đề cương & Cấu trúc thi",
    title: "Cấu trúc thi CNTT1140 & Lộ trình 6 Chương",
    subtitle: "Chuẩn slide TS. Lưu Minh Tuấn (FIT NEU) · Thi máy 40 câu / 60 phút",
    sections: [
      {
        heading: "Hình thức thi & Cơ cấu đánh giá học phần CNTT1140",
        summary: "Theo Slide bài giảng (trang 9) và Tài liệu hướng dẫn học tập trên fit.neu.edu.vn/post/tri-tue-nhan-tao-cntt-1140.",
        table: {
          headers: ["Hạng mục", "Quy định chính thức"],
          rows: [
            ["Cơ cấu điểm", "Chuyên cần 10% · Quá trình 40% (Kiểm tra 20% + Bài tập nhóm 20%) · Thi kết thúc 50%"],
            ["Điều kiện dự thi", "Điểm chuyên cần >= 5.0 điểm"],
            ["Hình thức thi kết thúc", "Trắc nghiệm trên máy tính, KHÔNG sử dụng tài liệu"],
            ["Số câu & Thời gian", "40 câu trắc nghiệm (chọn 1 đáp án đúng) · 60 phút"]
          ]
        }
      },
      {
        heading: "Lộ trình 6 Chương & Phân bổ đề luyện chuẩn (40 câu)",
        table: {
          headers: ["Chương", "Nội dung trọng tâm theo Slide & Đề cương", "Phân bổ đề 40 câu"],
          rows: [
            ["Chương 1", "Tổng quan về TTNT: lịch sử 1930–nay, tiền đề, trí tuệ người vs máy, lĩnh vực ứng dụng", "5 câu (3N · 2H · 0VD)"],
            ["Chương 2", "Tác tử thông minh: Agent, Multi-agent, PEAS, 5 đặc điểm môi trường, 5 loại tác tử", "6 câu (2N · 3H · 1VD)"],
            ["Chương 3", "Giải quyết vấn đề bằng tìm kiếm: KGTT, BFS, DFS, AND/OR, Best-First, Leo đồi, A*, Nhánh-Cận", "8 câu (2N · 3H · 3VD)"],
            ["Chương 4", "Lôgíc mệnh đề & Chứng minh tự động: CNF, DNF, Horn, luật suy diễn, Vương Hạo, Robinson", "7 câu (2N · 2H · 3VD)"],
            ["Chương 5", "Biểu diễn & Xử lý tri thức: Định lượng/định tính, O-A-V, Frame, Semantic Net, CF, Suy diễn tiến & lùi", "6 câu (1N · 3H · 2VD)"],
            ["Chương 6", "Học máy, Mạng nơ-ron (ANN), Lôgíc mờ (Fuzzy), Giải thuật di truyền (GA) & Khai phá dữ liệu", "8 câu (2N · 3H · 3VD)"],
            ["Tổng cộng", "6 Chương chuẩn Slide TS. Lưu Minh Tuấn & FIT NEU", "40 câu (12N · 16H · 12VD)"]
          ]
        }
      }
    ]
  },
  {
    id: "ttnt-ch1-tong-quan",
    badge: "Chương 1 · Tổng quan TTNT",
    title: "Tổng quan về Trí tuệ nhân tạo",
    subtitle: "Lịch sử phát triển, Tiền đề, Trí tuệ người & máy, Các lĩnh vực ứng dụng",
    sections: [
      {
        heading: "1. Lịch sử phát triển & Tiền đề của TTNT",
        points: [
          "Khoảng năm 1930: Người nghĩ ra ý tưởng Trí tuệ nhân tạo là Alan Turing.",
          "Năm 1956: J. McCarthy, M. Minsky, A. Newell, Shannon, Simon… đưa ra khái niệm 'Trí tuệ nhân tạo' (Hội thảo Dartmouth).",
          "Năm 1960: Tại Đại học MIT ra đời ngôn ngữ lập trình LISP — ngôn ngữ lập trình đầu tiên dùng cho TTNT.",
          "Năm 1961: Thuật ngữ 'trí tuệ nhân tạo' lần đầu tiên được dùng tại MIT. Thập kỷ 1960 là thời kỳ lạc quan (chương trình trò chơi, chứng minh tự động, tích phân bất định, điều khiển robot).",
          "Đầu những năm 1970 (1970–1971): TTNT rơi vào bế tắc do hạn chế về bộ nhớ và tốc độ tính toán của máy tính.",
          "1972–1980: Ra đời xử lý ngôn ngữ tự nhiên (NLP), biểu diễn tri thức, ngôn ngữ Prolog, các hệ chuyên gia.",
          "Những năm 1980: Ứng dụng trong thiết bị dân dụng (máy giặt, máy ảnh…), hệ thống nhận dạng, xử lý ảnh, tiếng nói. Từ 1990 đến nay: cơ chế suy diễn, TTNT phân tán, các mô hình tác tử.",
          "3 Tiền đề cho sự phát triển của TTNT: (1) Lôgíc hình thức, (2) Tâm lý học nhận thức, (3) Tự động hóa. 3 Ứng dụng nền tảng trên sơ đồ slide: Hệ chuyên gia, Robốt, Xử lý tri thức."
        ]
      },
      {
        heading: "2. Khái niệm Trí tuệ con người, Trí tuệ máy & TTNT",
        points: [
          "Trí tuệ nhân tạo (AI — Artificial Intelligence): Là một ngành của khoa học máy tính liên quan đến việc tự động hóa các hành vi thông minh. Đặt trên 3 nguyên lý: (1) Các cấu trúc dữ liệu để biểu diễn tri thức, (2) Các thuật toán áp dụng cho tri thức đó, (3) Các ngôn ngữ và kỹ thuật lập trình để cài đặt.",
          "Trí tuệ con người: ĐÃ CÓ các định nghĩa cụ thể — (1) Alan Turing: những gì đánh giá qua trắc nghiệm thông minh; (2) Từ điển Webster: phản ứng thích hợp trước tình huống mới qua hiệu chỉnh hành vi; (3) Các nhà tâm lý học: tiến hành qua 4 thao tác (Xác định đích -> Xác định sự kiện/luật liên quan -> Thu gọn giảm KGTT -> Dùng cơ chế suy diễn).",
          "Trí tuệ máy: CHƯA CÓ định nghĩa cụ thể mà CHỈ CÓ DẤU HIỆU NHẬN BIẾT (và 8 khả năng: học, mô phỏng hành vi người, trừu tượng hóa/tổng quát hóa/suy diễn, tự giải thích hành vi, thích nghi thu nạp tri thức, xử lý biểu diễn hình thức/danh sách, dùng tri thức heuristic, xử lý thông tin không đầy đủ/không chính xác)."
        ]
      },
      {
        heading: "3. Các lĩnh vực nghiên cứu & ứng dụng chuẩn FIT NEU",
        table: {
          headers: ["Thuật ngữ", "Định nghĩa chính xác theo Slide & FIT NEU"],
          rows: [
            ["Hệ chuyên gia (Expert System)", "Hệ thống máy tính mô phỏng khả năng ra quyết định và giải quyết vấn đề của chuyên gia trong một lĩnh vực cụ thể (VD: MYCIN)"],
            ["Hệ thống giải trí", "Các chương trình trò chơi"],
            ["Học máy (ML - Machine Learning)", "Một lĩnh vực của TTNT nghiên cứu và xây dựng các kỹ thuật cho phép hệ thống có thể 'học'"],
            ["Người máy (Robot)", "Một loại máy có thể thực hiện những công việc tự động bằng sự điều khiển của máy tính hoặc các vi mạch"],
            ["Mạng nơ-ron nhân tạo (ANN)", "Một mô hình tính toán được xây dựng dựa trên các mạng nơ-ron sinh học"],
            ["Giải thuật di truyền (GA)", "Kỹ thuật tối ưu hóa dựa trên quá trình tiến hóa tự nhiên, dùng nguyên tắc chọn lọc tự nhiên để tìm lời giải tốt nhất"],
            ["Xử lý ngôn ngữ tự nhiên (NLP)", "Natural Language Processing — giúp máy tính hiểu, diễn giải và tạo ra ngôn ngữ con người (nói & viết)"]
          ]
        },
        callout: {
          type: "warning",
          title: "Bẫy hay gặp ở Chương 1",
          text: "1) Trí tuệ con người -> 'Đã có các định nghĩa về trí tuệ con người'; Trí tuệ máy -> 'Chỉ có dấu hiệu nhận biết'. 2) Người máy phải có vế 'bằng sự điều khiển của máy tính', KHÔNG chọn đáp án chỉ nói 'một cách tự động'. 3) Trí tuệ nhân tạo là 'Ngành của khoa học máy tính'."
        }
      }
    ]
  },
  {
    id: "ttnt-ch2-tac-tu",
    badge: "Chương 2 · Tác tử thông minh",
    title: "Tác tử thông minh (Intelligent Agents)",
    subtitle: "Agent, Multi-agent, PEAS, 5 đặc điểm môi trường & 5 loại tác tử",
    sections: [
      {
        heading: "1. Khái niệm Tác tử, Hàm tác tử & Đặc điểm",
        points: [
          "Tác tử (Agent): Bất kỳ thực thể nào có khả năng cảm nhận môi trường xung quanh qua cảm biến (Sensors) và tác động trở lại môi trường qua bộ kích hoạt (Actuators / Effectors). VD: con người (mắt/tai -> tay/chân), robot Asimo (camera/hồng ngoại -> mô-tơ), MYCIN, Google Search, cửa tự động.",
          "Đa tác tử (Multi-agent): Hệ thống gồm nhiều tác tử độc lập, tương tác với nhau để giải quyết một vấn đề chung hoặc thực hiện một nhiệm vụ nào đó.",
          "Hàm tác tử (Agent Function): Ánh xạ từ chuỗi cảm nhận trong quá khứ tới hành động tương ứng f: P* -> A. Chương trình tác tử (Agent program) chạy trên phần cứng vật lý để thực hiện hàm f.",
          "Tác tử bảng điều khiển (Table-based / Table-driven Agent): Ánh xạ trực tiếp chuỗi cảm nhận sang hành động bằng bảng tra cứu. Nhược điểm lớn nhất: SỰ BÙNG NỔ KÍCH THƯỚC của bảng table.",
          "Tính tự trị (Autonomy): Khả năng tác tử xác định hành vi dựa trên kinh nghiệm và tri thức của chính bản thân nó (với khả năng học và thích nghi), không phụ thuộc cứng vào tri thức cài sẵn ban đầu."
        ]
      },
      {
        heading: "2. Mô hình PEAS & 5 Đặc điểm của môi trường",
        points: [
          "Mô hình PEAS gồm đúng 4 yếu tố khi thiết kế tác tử: P = Performance measure (Độ đo hiệu năng), E = Environment (Môi trường), A = Actuators (Bộ kích hoạt), S = Sensors (Cảm biến). Lưu ý: 'Bộ điều khiển hành động (Action controller)' KHÔNG nằm trong PEAS!",
          "Ví dụ PEAS trên slide: Lái xe tự động (P: an toàn, tốc độ, đúng luật; E: đường, giao thông, người đi bộ; A: bánh xe, chân ga, phanh; S: camera, máy đo tốc độ); Lọc thư rác (P: số thư phân loại sai; E: phần mềm email; A: gắn nhãn thư; S: nội dung, tiêu đề, thời gian)."
        ],
        table: {
          headers: ["Đặc điểm môi trường", "Phân biệt chuẩn"],
          rows: [
            ["Quan sát được (Observability)", "Đầy đủ (Fully observable — cảm biến thấy toàn bộ trạng thái liên quan) vs Bộ phận (Partially observable)"],
            ["Tính xác định (Determinism)", "Xác định (trạng thái tiếp theo xác định hoàn toàn bởi trạng thái hiện tại + hành động) vs Không xác định (kết quả hành động có thể thay đổi không lường trước)"],
            ["Tính động (Dynamics)", "Tĩnh (Static — không đổi khi tác tử đang suy nghĩ/chưa hành động) vs Động (Dynamic — môi trường thay đổi ngay cả khi tác tử không hành động)"],
            ["Rời rạc vs Liên tục", "Rời rạc (số lượng trạng thái/hành động hữu hạn, rành mạch như cờ vua) vs Liên tục (thay đổi mượt mà như lái xe)"],
            ["Đơn tác tử vs Đa tác tử", "Một tác tử duy nhất (giải ô chữ) vs Nhiều tác tử cùng hoạt động (chơi cờ, giao thông)"]
          ]
        }
      },
      {
        heading: "3. Phân loại 5 loại Tác tử thông minh",
        table: {
          headers: ["Loại tác tử", "Cơ chế hoạt động & Điểm khác biệt cốt lõi"],
          rows: [
            ["1. Phản xạ đơn giản (Simple Reflex)", "Hành động CHỈ dựa trên cảm nhận hiện tại và tập luật điều kiện – hành động (condition-action rules), KHÔNG xét quá khứ (VD: cửa tự động, bộ điều nhiệt cơ học)"],
            ["2. Phản xạ có trạng thái (Model-based)", "Khác loại 1 ở chỗ lưu trữ TRẠNG THÁI NỘI TẠI (internal state) dựa trên chuỗi percept để phản ánh những phần không quan sát trực tiếp được của môi trường"],
            ["3. Hướng mục đích (Goal-based)", "Kết hợp thông tin mục tiêu (Goals) để suy luận về tương lai và LẬP KẾ HOẠCH hành động nhằm đạt mục tiêu (3 dạng đích: 1 trạng thái, tập trạng thái, hoặc phép thử đích)"],
            ["4. Hướng lợi ích (Utility-based)", "Khác loại 3 ở chỗ dùng hàm lợi ích (Utility) để cân nhắc mức độ 'có lợi' về lâu dài, chọn phương án tối ưu khi có nhiều đích xung đột hoặc bất định"],
            ["5. Tác tử học (Learning Agent)", "Tự điều chỉnh hành vi qua kinh nghiệm (VD: robot thích nghi địa hình mới). Gồm 4 thành phần: Critic (đánh giá), Learning element (học), Performance element (thực thi), Problem generator (sinh bài toán thử nghiệm)"]
          ]
        }
      }
    ]
  },
  {
    id: "ttnt-ch3-tim-kiem",
    badge: "Chương 3 · Tìm kiếm",
    title: "Giải quyết vấn đề bằng tìm kiếm",
    subtitle: "KGTT, BFS/DFS, Đồ thị VÀ/HOẶC, Best-First, Leo đồi, A* & Nhánh-Cận",
    sections: [
      {
        heading: "1. Giải quyết vấn đề (GQVĐ) & Phân loại vấn đề",
        points: [
          "Hoạt động con người: Tính toán & Quản lý là vấn đề CNTT truyền thống; Sửa chữa/chẩn đoán & Hoạt động sáng tạo là vấn đề TTNT.",
          "Chương trình truyền thống = CTDL + Giải thuật; Chương trình TTNT = Tri thức + Suy diễn.",
          "4 phương pháp GQVĐ chủ yếu: (1) Tính toán nhờ một giải thuật, (2) Tìm kiếm heuristic, (3) Phương pháp Thử và Sai, (4) Phương pháp Nhánh - Cận.",
          "Mô hình xử lý thông tin con người gồm 3 hệ thống: Hệ thống cảm nhận (cơ quan thụ cảm, vùng đệm), Hệ thống nhận thức (bộ nhớ dài hạn dạng 'bó' phân cấp, bộ nhớ ngắn hạn, bộ xử lý nhận thức chạy chu trình nhận dạng – hành động match-execute), Hệ thống hành động.",
          "4 chiến lược GQVĐ của con người: (1) Ước lược độ phức tạp, (2) Nới lỏng vài ràng buộc, (3) Chia bài toán lớn thành bài toán con + cắt tỉa nhánh, (4) Chuyển thông tin ngoài thành ký hiệu.",
          "Phân loại 2 loại vấn đề: Vấn đề phát biểu chỉnh (4 điều kiện: đích đặt ra, biết trạng thái đầu, xác định được thao tác, nhận biết được lời giải — VD: sắp số n^2-1, Tháp Hà Nội, rót nước 7L/5L -> 6L, khỉ khều chuối, cân bi) vs Vấn đề phát biểu không chỉnh (5 đặc điểm: đích không tường minh, KGBT rời rạc, KGBT vô hạn, thao tác không chỉ ra, không ràng buộc thời gian).",
          "Hệ thống GQVĐ: Vừa có Cơ sở dữ liệu (CSDL) vừa có Cơ sở tri thức (CSTT) — VD: Hệ MYCIN."
        ]
      },
      {
        heading: "2. Biểu diễn trong KGTT & Đồ thị VÀ/HOẶC (AND/OR)",
        points: [
          "4 phương pháp biểu diễn vấn đề: Không gian trạng thái (KGTT), Quy bài toán thành bài toán con, Lôgíc hình thức, Đồ thị có hướng G=(V, E) (đường đi gồm k đỉnh có độ dài k - 1).",
          "Việc ĐẦU TIÊN khi biểu diễn vấn đề trong KGTT: Tìm dạng biểu diễn thích hợp của các trạng thái. Sau đó xác định 3 thành phần: Trạng thái ban đầu u0, Tập các toán tử R: U -> U, Tập các trạng thái kết thúc T.",
          "Tìm lời giải trong KGTT được quy về: Tìm đường đi từ trạng thái ban đầu tới một trạng thái kết thúc nào đó.",
          "Đồ thị VÀ/HOẶC (AND/OR): Mô tả việc quy vấn đề về các vấn đề con. Cây nghiệm có gốc là bài toán cần giải, tất cả các lá là đỉnh kết thúc (sơ cấp). Định nghĩa đệ quy: Đỉnh kết thúc là Giải được (GĐ); u là GĐ nếu có ít nhất 1 toán tử R mà MỌI đỉnh kề theo R đều GĐ; u là Không giải được (KGĐ) nếu không có đỉnh kề hoặc với MỌI toán tử R đều có ít nhất 1 đỉnh kề KGĐ. Thuật toán tìm kiếm dùng hàm đệ quy Solvable(u) theo chiều sâu + Operator(u)."
        ]
      },
      {
        heading: "3. So sánh 6 Giải thuật tìm kiếm trọng tâm",
        table: {
          headers: ["Giải thuật", "Nhóm", "Công thức / Cơ chế chọn đỉnh phát triển từ danh sách L"],
          rows: [
            ["Tìm kiếm theo chiều rộng (BFS)", "Tìm kiếm mù", "Chọn trạng thái ĐƯỢC SINH RA TRƯỚC (đặt v vào CUỐI danh sách L — hàng đợi FIFO)"],
            ["Tìm kiếm theo chiều sâu (DFS)", "Tìm kiếm mù", "Chọn trạng thái ĐƯỢC SINH RA SAU CÙNG (đặt v vào ĐẦU danh sách L — ngăn xếp LIFO)"],
            ["Tốt nhất - đầu tiên (Best-First)", "Heuristic", "BFS + Hàm đánh giá h(u): xen v vào L sao cho TOÀN BỘ L tăng dần theo h(u) -> chọn h(u) nhỏ nhất toàn cục"],
            ["Tìm kiếm leo đồi (Hill-Climbing)", "Heuristic", "DFS + Hàm đánh giá h(u): sắp xếp tập con L1 của u tăng dần theo h rồi đưa L1 lên ĐẦU danh sách L"],
            ["Thuật toán A* (A-Star)", "Tối ưu", "Best-First + Hàm f(u) = g(u) + h(u): sắp xếp toàn bộ L tăng dần theo f(u). Dừng ngay khi lấy đỉnh đích ra khỏi đầu L"],
            ["Nhánh - Cận (Branch & Bound)", "Tối ưu", "Leo đồi + Hàm f(u) = g(u) + h(u) + biến cost (ban đầu +vô cùng): gặp đích cập nhật cost = min(cost, g(u)); cắt tỉa nhánh khi f(u) > cost; tiếp tục tới khi L rỗng"]
          ]
        },
        callout: {
          type: "tip",
          title: "Điều kiện chấp nhận được của h(u) & Mẹo phân biệt nhanh",
          text: "Trong tìm kiếm tối ưu: g(u) là độ dài đường đi ngắn nhất từ u0 -> u; h(u) gọi là CHẤP NHẬN ĐƯỢC (admissible) nếu h(u) <= độ dài đường đi ngắn nhất thực tế từ u -> đích (h(đích) = 0). Nhớ nhanh: Best-First = BFS + h; Leo đồi = DFS + h; A* = Best-First + f; Nhánh-Cận = Leo đồi + f."
        }
      }
    ]
  },
  {
    id: "ttnt-ch4-logic",
    badge: "Chương 4 · Lôgíc & Chứng minh",
    title: "Lôgíc mệnh đề & Chứng minh tự động",
    subtitle: "Cú pháp/Ngữ nghĩa, CNF/DNF/Horn, Luật suy diễn, Vương Hạo & Robinson",
    sections: [
      {
        heading: "1. Khái niệm cơ bản, Cú pháp, Ngữ nghĩa & 3 Dạng chuẩn",
        points: [
          "Mệnh đề (Statement): Phát biểu khẳng định tính ĐÚNG hoặc SAI (True/False). Câu (Sentence): cấu tạo từ ký hiệu sơ cấp theo các luật. Công thức: là câu HỢP LỆ.",
          "Tri thức gồm 2 thành phần: Cú pháp (tập ký hiệu và tập luật xây dựng công thức) và Ngữ nghĩa (xác định ý nghĩa của các công thức qua bảng chân lý). Công thức slide: Ngôn ngữ biểu diễn tri thức = Cú pháp + Ngữ nghĩa + Cơ chế suy diễn.",
          "Literal: P là literal dương (khẳng định), ¬P là literal âm (phủ định). Bảng chân lý phép kéo theo P -> Q: CHỈ SAI khi P = True và Q = False (3 trường hợp còn lại đều True).",
          "Dạng chuẩn HỘI (CNF — chuẩn VÀ): Hội (∧) của các biểu thức tuyển (∨) / literal. VD: (¬P ∨ Q ∨ ¬R) ∧ (¬P ∨ Q ∨ S).",
          "Dạng chuẩn TUYỂN (DNF — chuẩn HOẶC): Tuyển (∨) của các biểu thức hội (∧) / literal.",
          "Câu Kowalski (1971): P1 ∧ ... ∧ Pm -> Q1 ∨ ... ∨ Qn. Khi n <= 1 (mỗi câu tuyển có NHIỀU NHẤT 1 literal dương) gọi là Dạng chuẩn Horn / Câu Horn (Alfred Horn, 1951): (1) m>0, n=1 là luật If-Then (P1 ∧ ... ∧ Pm -> Q); (2) m=0, n=1 là sự kiện đơn Q; (3) m>0, n=0 là câu phủ định ¬P1 ∨ ... ∨ ¬Pm.",
          "Ý nghĩa các tính chất & luật biến đổi tương đương: Dùng để biến đổi các biểu thức lôgíc về một trong các dạng chuẩn."
        ]
      },
      {
        heading: "2. Các tính chất, Luật tương đương & 7 Luật suy diễn",
        table: {
          headers: ["Nhóm luật", "Công thức chuẩn trong Slide"],
          rows: [
            ["Bỏ kéo theo & Tương đương", "A -> B ≡ ¬A ∨ B  |  A <-> B ≡ (A -> B) ∧ (B -> A)  |  ¬(¬A) ≡ A"],
            ["Tách luật về chuẩn Horn", "A -> (B ∧ C) ≡ (A -> B) và (A -> C)  |  (A ∨ B) -> C ≡ (A -> C) và (B -> C)"],
            ["Luật De Morgan", "¬(A ∨ B) ≡ ¬A ∧ ¬B  |  ¬(A ∧ B) ≡ ¬A ∨ ¬B"],
            ["Luật phân phối", "A ∨ (B ∧ C) ≡ (A ∨ B) ∧ (A ∨ C)  |  A ∧ (B ∨ C) ≡ (A ∧ B) ∨ (A ∧ C)"],
            ["Modus Ponens / Modus Tollens", "Modus Ponens: (α -> β, α) => β  |  Modus Tollens: (α -> β, ¬β) => ¬α"],
            ["Bắc cầu / Hội / Tuyển", "Bắc cầu: (α -> β, β -> γ) => α -> γ | Loại bỏ hội: α1∧...∧αm => αi | Đưa vào hội / Đưa vào tuyển"],
            ["Luật phân giải (Resolution)", "(α ∨ β) và (¬β ∨ γ) => α ∨ γ  (trên câu Horn: P∧S->Q và R->S => P∧R->Q)"]
          ]
        }
      },
      {
        heading: "3. Hai thuật toán chứng minh tự động — Độ phức tạp O(n)",
        points: [
          "Cả hai thuật toán (Tách - Chuyển vế Wong. H và Hợp giải Robinson) đều yêu cầu bước đầu tiên (TRANS) đưa các biểu thức về dạng CHUẨN HOẶC (chỉ gồm các phép toán ¬ và ∨) và có độ phức tạp tính toán cấp đa thức O(n) theo slide.",
          "Thuật toán Tách - Chuyển vế Wong. H (Vương Hạo): Viết GT1, ..., GTn -> KL1, ..., KLm (VT -> VP). (1) Chuyển vế: chuyển các literal phủ định ¬x ở VT sang VP thành x (và ngược lại). (2) Tách: nếu VT có phép ∨ hoặc VP có phép ∧ thì tách thành 2 dòng con. (3) Kiểm tra: 1 dòng được chứng minh khi VT ∩ VP ≠ ∅ (có chung ít nhất 1 mệnh đề ở cả 2 vế). Bài toán được chứng minh khi TẤT CẢ các dòng con đều được chứng minh.",
          "Thuật toán Hợp giải Robinson (chứng minh PHẢN CHỨNG): Đưa giả thiết GT và PHỦ ĐỊNH của kết luận (¬KL) vào cùng tập P (dạng chuẩn hội/chuẩn hoặc). Lặp lại bước hợp giải hopgiai(p1, a, p2) (từ ¬a ∨ b và a ∨ c suy ra b ∨ c) cho tới khi xuất hiện 2 mệnh đề đối lập nhau (c và ¬c => MÂU THUẪN) -> kết luận được chứng minh."
        ]
      }
    ]
  },
  {
    id: "ttnt-ch5-tri-thuc",
    badge: "Chương 5 · Tri thức & Suy diễn",
    title: "Biểu diễn và Xử lý tri thức",
    subtitle: "Tri thức vs Dữ liệu, 5 phương pháp biểu diễn, CF, Suy diễn tiến & lùi",
    sections: [
      {
        heading: "1. Phân biệt Tri thức với Dữ liệu & Phân loại tri thức",
        points: [
          "Tri thức (Knowledge): Mô tả thế giới bên ngoài dưới dạng sao cho các máy tính thông minh có thể hiểu được; là các đại lượng mang tính ĐỊNH TÍNH (còn Dữ liệu là các đại lượng mang tính ĐỊNH LƯỢNG như bit, số nguyên, mảng).",
          "Tiến hóa: Dữ liệu định lượng (bit, số, mảng) -> Ký hiệu tượng trưng (xâu, danh sách) -> Dữ liệu phù hợp (hướng đối tượng, đa danh sách) -> Tri thức.",
          "Phân loại 2 loại tri thức chính: (1) Tri thức định lượng (liên quan kỹ thuật tính toán, phụ thuộc hàm đánh giá) và (2) Tri thức định tính gồm 3 loại: Tri thức thủ tục (ghép nối, suy diễn như If...Then...), Tri thức mô tả (thông tin sự kiện/hiện tượng không phụ thuộc không gian/thời gian), Tri thức điều khiển (điều khiển quá trình xử lý & cạnh tranh)."
        ]
      },
      {
        heading: "2. Năm phương pháp biểu diễn tri thức & Độ chắc chắn CF",
        table: {
          headers: ["Phương pháp", "Đặc trưng cốt lõi theo Slide & FIT NEU"],
          rows: [
            ["1. Lôgíc hình thức", "Tri thức thể hiện qua các biểu thức lôgíc. Bổ sung độ chắc chắn CF(h,e) = MB(h,e) - MD(h,e) ∈ [-1; 1] (với MB là độ tin tưởng ∈ [0;1], MD là độ nghi ngờ ∈ [0;1])"],
            ["2. Luật sản xuất", "Tri thức thể hiện qua các sự kiện (Fact) và biểu thức lôgíc ở DẠNG CHUẨN HORN (If p1 and ... and pn then q)"],
            ["3. Bộ ba tham số O-A-V", "Object (Đối tượng) – Attribute (Thuộc tính) – Value (Giá trị). VD: 'An 32 tuổi' -> Tuổi(An, 32)"],
            ["4. Khung tri thức (Frame)", "Phù hợp biểu diễn đối tượng; gồm TẬP HỢP các bộ ba tham số O-A-V"],
            ["5. Mạng ngữ nghĩa (Semantic Net)", "Gồm các nút biểu diễn sự kiện của đối tượng và các cung biểu diễn quan hệ giữa chúng — gần với cách biểu diễn trong bộ não con người"]
          ]
        },
        callout: {
          type: "info",
          title: "2 phương pháp phổ biến nhất",
          text: "Slide Chương 5 nhận xét: Biểu diễn bằng Lôgíc hình thức và Luật sản xuất được sử dụng phổ biến nhất."
        }
      },
      {
        heading: "3. Xử lý tri thức: Suy diễn tiến vs Suy diễn lùi",
        points: [
          "Suy diễn tri thức: Cơ chế liên kết các tri thức đã có để suy ra tri thức mới. Gồm 2 loại phổ biến: Suy diễn tiến (Forward chaining) và Suy diễn lùi (Backward chaining)."
        ],
        table: {
          headers: ["Tiêu chí", "Suy diễn tiến (Forward chaining)", "Suy diễn lùi (Backward chaining)"],
          rows: [
            ["Hướng suy diễn", "Từ tập giả thiết F (vế trái) áp dụng luật khả hợp (match-execute) mở rộng T cho đến khi G ⊂ T", "Xuất phát từ kết luận G cần chứng minh, tìm tập luật S(p) có vế phải là p thay bằng vế trái cho đến khi T ⊂ F"],
            ["Ưu điểm & Bài toán phù hợp", "Sinh nhiều thông tin mới từ dữ kiện đầu; tốt cho LẬP KẾ HOẠCH, ĐIỀU HÀNH, ĐIỀU KHIỂN, DIỄN DỊCH", "Tập trung vào đích đã cho, chỉ hỏi câu liên quan; tốt cho CHẨN ĐOÁN, DỰ ĐOÁN, TÌM LỖI, kiểm chứng giả thuyết"],
            ["Nhược điểm", "Có thể hỏi nhiều câu không liên quan đến mục tiêu, gây lúng túng cho người dùng", "Thường tiếp tục theo dòng suy diễn thay vì dừng lại chuyển nhánh khác"]
          ]
        }
      }
    ]
  },
  {
    id: "ttnt-ch6-hoc-may",
    badge: "Chương 6 · Học máy, ANN & Mờ",
    title: "Học máy, Mạng Nơ-ron (ANN), Lôgíc mờ, GA & Khai phá dữ liệu",
    subtitle: "Supervised/Unsupervised, Overfitting, Hopfield/Perceptron/BPNN, Tập mờ & Chỉ số mờ",
    sections: [
      {
        heading: "1. Tổng quan về Học máy (Machine Learning)",
        points: [
          "Khái niệm: Ngành khoa học nghiên cứu các thuật toán cho phép máy tính học được các khái niệm (concept), cải thiện hiệu quả nhiệm vụ T theo tiêu chí P qua kinh nghiệm E (bộ ba T, P, E).",
          "2 phương pháp học máy chính: Quy nạp (dựa trên dữ liệu sẵn có) và Suy diễn (dựa trên luật/tri thức chuyên ngành). 2 giai đoạn chính của hệ thống học máy: Huấn luyện (Training) và Kiểm thử (Testing). Dữ liệu phân hoạch thành 3 tập: Training set, Validation set (tối ưu tham số), Test set (đánh giá).",
          "4 nhóm giải thuật (2 nhóm chủ yếu là Có giám sát & Không giám sát): (1) Có giám sát — mẫu có đầu ra đích: Phân lớp rời rạc (SVM, Cây quyết định ID3/C4.5/CART, Rừng ngẫu nhiên, Naive Bayes, KNN) & Hồi quy liên tục (Regression); (2) Không giám sát — không có nhãn đích: Phân cụm (K-means phân hoạch, mật độ, dựa trên lưới) & Luật kết hợp; (3) Bán giám sát (chỉ 1 phần có nhãn); (4) Học tăng cường (tối đa hóa điểm thưởng reward).",
          "Định lý No-free-lunch (Wolpert & Macready, 1997): Không có thuật toán nào luôn hiệu quả nhất trên mọi miền ứng dụng.",
          "Overfitting (Quá khớp — học vẹt): Chính xác rất cao trên tập huấn luyện nhưng thấp trên tập kiểm thử (do nhiễu, ít mẫu, mô hình quá phức tạp/nhiều tham số). Underfitting (Kém khớp — high bias): Mô hình quá đơn giản không mô tả được xu hướng dữ liệu."
        ]
      },
      {
        heading: "2. Mạng Nơ-ron nhân tạo (ANN)",
        points: [
          "Nơ-ron sinh học gồm: thân chứa nhân (soma), đầu ra (axon), nhánh vào (dendrite). Mô hình nơ-ron nhân tạo gồm thành phần tuyến tính Net = Σ(w_j * s_j) và thành phần phi tuyến out = g(Net) qua hàm kích hoạt g (3 hàm phổ biến: step, sign, sigmoid).",
          "Biểu diễn cổng logic bằng 1 nơ-ron (hàm step ngưỡng θ): AND (w1=1, w2=1, θ=1.5), OR (w1=1, w2=1, θ=0.5), NOT (w=-1, θ=-0.5).",
          "Phân loại theo KIỂU LIÊN KẾT: Mạng truyền thẳng (Feed-forward — đồ thị không chu trình DAG) vs Mạng hồi quy (Recurrent — cho phép tạo chu trình, lưu được trạng thái trong). Phân loại theo SỐ LỚP: 1 lớp vs Nhiều lớp.",
          "Vai trò: Mạng nơ-ron là một công cụ tính toán (Y = TINHTOAN(X, NN)) và hệ thống thích nghi. Học tham số: hiệu chỉnh các trọng số liên kết W (kích thước k×l). Học cấu trúc: hiệu chỉnh cấu trúc ANN (số lớp L, số nơ-ron mỗi lớp n_j, ngưỡng θ).",
          "Mạng 1 lớp: (1) Hopfield (J. Hopfield, 1982 — tự kết hợp/hồi tưởng, đầu vào lưỡng cực -1 và 1, hàm kích hoạt dấu sign, ma trận W kích thước m×m với w_ji = Σ x_sj*x_si nếu i≠j và w_ii = 0); (2) Perceptron (F. Rosenblatt, 1960 — truyền thẳng 1 lớp, khởi tạo trọng số ngẫu nhiên trong [-0.5; 0.5], cập nhật W_j = W_j + α * X_sj * Err với Err = Y_s - out_s).",
          "Mạng nhiều lớp: Back-propagation (lan truyền ngược: 1 lớp ẩn xấp xỉ được 1 hàm liên tục; 2 lớp ẩn xấp xỉ được 1 hàm bất kỳ; δ_i = Err_i * g'(Net_i)) và Counter-propagation (ngược hướng)."
        ]
      },
      {
        heading: "3. Lôgíc mờ (Fuzzy Logic), Giải thuật di truyền (GA) & Khai phá dữ liệu",
        points: [
          "Lôgíc mờ: Phát triển từ lý thuyết tập mờ để thực hiện LẬP LUẬN XẤP XỈ thay vì lập luận chính xác nhị phân cổ điển. Độ thuộc μ_A(x) ∈ [0; 1].",
          "Đại số tập mờ: Tập con A ⊆ B <=> μ_A(x) <= μ_B(x); Hợp = max(μ_A, μ_B); Giao = min(μ_A, μ_B); Phần bù = 1 - μ_A(x); Tổng đại số = μ_A + μ_B - μ_A*μ_B; Tích đại số = μ_A * μ_B. Khác biệt so với tập rõ: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅.",
          "Tập rõ gần tập mờ A nhất (A_rõ): μ = 1 nếu μ_A(x) >= 0.5; μ = 0 nếu μ_A(x) < 0.5.",
          "Khoảng cách & Chỉ số mờ (Fuzziness Index — xác định dựa vào tập mờ A và tập rõ gần A nhất):",
          "  + Khoảng cách Hamming: d(A, B) = Σ |μ_i - μ'_i| (tương đối δ = d/m). Chỉ số mờ Hamming: ν(A) = (2/n) * d(A, A_rõ) = 2 * δ.",
          "  + Khoảng cách Ơclít: e(A, B) = √(Σ (μ_i - μ'_i)^2) (tương đối ε = e/√m). Chỉ số mờ Ơclít: η(A) = (2/√n) * e(A, A_rõ) = 2 * ε.",
          "Quan hệ tập mờ và tập rõ: Tập mức α (α-cut): A_α = {x ∈ U | μ_A(x) >= α}; Tập mức α chặt: μ_A(x) > α; Giá của tập mờ là tập mức 0 chặt (μ_A(x) > 0).",
          "Khai phá dữ liệu (Data Mining): 5 bài toán phổ biến: Khai phá tập mục thường xuyên (Frequent Itemset Mining), Khai phá luật kết hợp (Association Rule Mining), Phân lớp (Classification), Hồi quy (Regression), Phân cụm (Clustering)."
        ]
      }
    ]
  },
  {
    id: "ttnt-cong-thuc-bai-tap",
    badge: "Công thức & Giải nhanh",
    title: "Tổng hợp Công thức & Quy tắc tính nhanh khi làm bài",
    subtitle: "Tra cứu nhanh mọi công thức tính toán từ các đề thi K57, K60 & Slide",
    sections: [
      {
        heading: "Bảng công thức & mẹo giải nhanh 6 dạng bài tập",
        table: {
          headers: ["Dạng bài tập", "Công thức / Quy tắc tính nhanh"],
          rows: [
            ["Tìm kiếm A* & Nhánh-Cận", "g(v) = g(u) + k(u,v); f(v) = g(v) + h(v). A* chọn f nhỏ nhất toàn L; Nhánh-Cận sắp L1 tăng theo f đặt đầu L, gặp đích cập nhật cost = min(cost, g(u)), cắt tỉa nếu f(u) > cost"],
            ["Đưa về Chuẩn Hoặc (CNF)", "Bỏ a -> b bằng ¬a ∨ b; De Morgan ¬(a ∧ b) ≡ ¬a ∨ ¬b; phân phối a ∨ (b ∧ c) ≡ (a ∨ b) ∧ (a ∨ c)"],
            ["Đưa về Chuẩn Horn", "Tách vế phải hội: a -> b ∧ c thành a -> b và a -> c; Tách vế trái tuyển: (a ∨ b) -> c thành a -> c và b -> c"],
            ["Độ chắc chắn CF", "CF(h,e) = MB(h,e) - MD(h,e) ∈ [-1; 1] (MB, MD ∈ [0;1])"],
            ["Nơ-ron & Hopfield & Perceptron", "Net = Σ w_j*s_j; AND(w=1,1; θ=1.5), OR(w=1,1; θ=0.5), NOT(w=-1; θ=-0.5); Hopfield w_ji = Σ x_sj*x_si (i≠j), w_ii=0; Perceptron W_j := W_j + α*X_sj*(Y_s - out_s)"],
            ["Tập mờ & Chỉ số mờ", "A_rõ: >=0.5 -> 1, <0.5 -> 0. Hamming: d = Σ|μ - μ_rõ|, ν = (2/n)*d. Ơclít: e = √(Σ(μ - μ_rõ)^2), η = (2/√n)*e. Tập mức α: chọn mọi x có μ(x) >= α"]
          ]
        }
      }
    ]
  }
];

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
        heading: "1. Hình thức thi & Cơ cấu đánh giá học phần CNTT1140",
        summary: "Môn Trí tuệ nhân tạo có 6 chương: 2 chương đầu thiên về khái niệm & phân loại; 4 chương sau (Chương 3, 4, 5, 6) có nhiều bài tập chạy tay thuật toán và tính toán số học. Hãy đọc kèm hình tương tác ở mỗi chương để hiểu bản chất thay vì học thuộc lòng.",
        table: {
          headers: ["Hạng mục", "Quy định chính thức (Slide trang 9 & FIT NEU)"],
          rows: [
            ["Cơ cấu điểm", "Chuyên cần 10% · Quá trình 40% (Kiểm tra 20% + Bài tập nhóm 20%) · Thi kết thúc 50%"],
            ["Điều kiện dự thi", "Điểm chuyên cần >= 5.0 điểm"],
            ["Hình thức thi", "Trắc nghiệm trên máy tính, KHÔNG sử dụng tài liệu"],
            ["Số câu & Thời gian", "40 câu trắc nghiệm (chọn 1 đáp án đúng) · 60 phút (~1.5 phút/câu)"]
          ]
        }
      },
      {
        heading: "2. Bản đồ 6 Chương & Những chỗ có hình tương tác",
        table: {
          headers: ["Chương", "Trọng tâm cần hiểu bản chất", "Hình tương tác đi kèm", "Phân bổ đề 40 câu"],
          rows: [
            ["Chương 1", "Lịch sử 1930–nay, 3 tiền đề, phân biệt trí tuệ người vs máy, các lĩnh vực AI", "Bảng mốc lịch sử & sơ đồ bao hàm AI > ML > DL", "5 câu (3N · 2H)"],
            ["Chương 2", "Tác tử thông minh, PEAS, 5 đặc điểm môi trường, 5 cấp độ tác tử", "Sơ đồ vòng lặp PEAS & 4 tình huống thực tế", "6 câu (2N · 3H · 1VD)"],
            ["Chương 3", "KGTT, 6 giải thuật tìm kiếm (BFS/DFS/Best-First/Leo đồi/A*/Nhánh-Cận) & AND/OR", "2 mô phỏng: Chạy tay 6 thuật toán + Đồ thị VÀ/HOẶC bấm lá", "8 câu (2N · 3H · 3VD)"],
            ["Chương 4", "Chuẩn hóa CNF/DNF/Horn, luật suy diễn, Vương Hạo & Robinson", "Trình chạy từng bước Vương Hạo (Đúng/Sai) & Robinson", "7 câu (2N · 2H · 3VD)"],
            ["Chương 5", "Định tính vs định lượng, O-A-V, Frame, Semantic Net, CF, Suy diễn tiến & lùi", "Mô phỏng Suy diễn tiến/lùi & Thanh trượt tính CF", "6 câu (1N · 3H · 2VD)"],
            ["Chương 6", "Học máy, Mạng Nơ-ron (AND/OR/NOT, Hopfield, Perceptron), Lôgíc mờ, GA", "2 mô phỏng: Nơ-ron + đường phân tách 2D & Tập mờ/Chỉ số mờ", "8 câu (2N · 3H · 3VD)"]
          ]
        }
      }
    ]
  },

  {
    id: "ttnt-ch1-tong-quan",
    badge: "Chương 1 · Tổng quan TTNT",
    title: "Tổng quan về Trí tuệ nhân tạo",
    subtitle: "Lịch sử phát triển, 3 tiền đề, Trí tuệ người vs máy, Các lĩnh vực ứng dụng",
    sections: [
      {
        heading: "1. Hiểu đúng bản chất các khái niệm cốt lõi (hay ra trắc nghiệm nhất)",
        summary: "Đề thi Chương 1 rất hay hỏi định nghĩa chuẩn từ slide TS. Lưu Minh Tuấn và gài bẫy nhầm giữa 'Trí tuệ con người' với 'Trí tuệ máy', hoặc nhầm cấp bậc giữa AI, Học máy và Học sâu.",
        points: [
          "Trí tuệ nhân tạo (AI): Là một NGÀNH CỦA KHOA HỌC MÁY TÍNH (không phải chỉ là 'trí tuệ máy móc' nói chung).",
          "Quan hệ bao hàm chuẩn: AI (rộng nhất) ⊃ Học máy / Machine Learning (nghiên cứu kỹ thuật giúp hệ thống tự 'học') ⊃ Học sâu / Deep Learning (dùng mạng nơ-ron sâu).",
          "3 tiền đề khoa học tạo nên TTNT: (1) Lôgíc hình thức (toán học/suy luận), (2) Tâm lý học nhận thức (cơ chế tư duy người), (3) Tự động hóa (kỹ thuật điều khiển).",
          "Người máy (Robot): Không chỉ là 'máy móc làm tự động' mà phải có cụm 'bằng sự điều khiển của máy tính hoặc vi mạch'.",
          "Hệ chuyên gia (Expert System): Mô phỏng khả năng ra quyết định & giải quyết vấn đề của CHUYÊN GIA trong một lĩnh vực cụ thể (VD kinh điển: MYCIN chẩn đoán bệnh nhiễm khuẩn)."
        ],
        callout: {
          type: "warn",
          title: "Bẫy kinh điển Chương 1: Trí tuệ con người vs Trí tuệ máy",
          text: "Trong slide và đề FIT NEU: 'Trí tuệ con người' ĐÃ CÓ CÁC ĐỊNH NGHĨA cụ thể (Alan Turing, từ điển Webster, Tâm lý học với 4 thao tác: Tiếp thu - Bảo tồn - Sử dụng - Sáng tạo tri thức). Ngược lại, 'Trí tuệ máy' CHỈ CÓ DẤU HIỆU NHẬN BIẾT (như Phép thử Turing) và 8 khả năng đặc trưng."
        }
      },
      {
        heading: "2. Các mốc lịch sử & Lĩnh vực nghiên cứu cần nhớ nhanh",
        table: {
          headers: ["Mốc / Lĩnh vực", "Từ khóa nhớ ngay"],
          rows: [
            ["1930 · Alan Turing", "Khởi xướng ý tưởng đầu tiên về máy tính (máy Turing) và trí tuệ nhân tạo"],
            ["1956 · Hội thảo Dartmouth", "Ra đời chính thức ngành TTNT (J. McCarthy, M. Minsky, A. Newell, C. Shannon, H. Simon)"],
            ["1960 · MIT", "Ngôn ngữ lập trình LISP ra đời tại MIT (1961 dùng chính thức thuật ngữ TTNT tại MIT)"],
            ["1970–1971 · Bế tắc", "Gặp bế tắc do giới hạn phần cứng: bộ nhớ quá nhỏ và tốc độ xử lý quá chậm"],
            ["1972–1980 · Bùng nổ ứng dụng", "Phát triển mạnh NLP, ngôn ngữ Prolog và các Hệ chuyên gia"],
            ["Hệ thống giải trí", "Là các chương trình trò chơi (cờ vua, cờ vây...)"],
            ["NLP (Natural Language Processing)", "Xử lý ngôn ngữ tự nhiên: giúp máy hiểu, diễn giải và tạo ra ngôn ngữ nói & viết của con người"],
            ["Mạng nơ-ron nhân tạo (ANN)", "Mô hình/công cụ tính toán mô phỏng mạng nơ-ron sinh học (KHÔNG phải mạng LAN/WAN)"],
            ["Giải thuật di truyền (GA)", "Kỹ thuật tìm kiếm & tối ưu hóa dựa trên tiến hóa và chọn lọc tự nhiên"]
          ]
        }
      }
    ]
  },

  {
    id: "ttnt-ch2-tac-tu",
    badge: "Chương 2 · Tác tử thông minh",
    title: "Tác tử thông minh (Intelligent Agents) & PEAS",
    subtitle: "Hiểu logic vòng lặp Cảm biến -> Tác tử -> Bộ kích hoạt, PEAS và 5 cấp độ tác tử",
    sections: [
      {
        heading: "1. Bản chất của Tác tử & Vòng lặp tương tác với Môi trường",
        summary: "Hãy tưởng tượng Tác tử (Agent) giống như một con người hoặc một con robot đặt vào một thế giới (Môi trường). Nó nhìn/nghe thế giới bằng Cảm biến (Sensors), suy nghĩ trong não theo Hàm tác tử f : P* -> A, rồi dùng tay chân là Bộ kích hoạt (Actuators) để làm thay đổi thế giới đó.",
        points: [
          "Tác tử (Agent): Thực thể cảm nhận môi trường qua Cảm biến (Sensors) và tác động ngược lại môi trường qua Bộ kích hoạt (Actuators).",
          "Đa tác tử (Multi-agent): Nhiều tác tử ĐỘC LẬP tương tác với nhau để giải quyết vấn đề chung (chú ý chữ 'độc lập', không phải 'phụ thuộc nhau').",
          "Hàm tác tử f : P* -> A là ánh xạ toán học (từ toàn bộ chuỗi cảm nhận P* trong quá khứ đến hành động A); còn Chương trình tác tử là phần mềm cài đặt hàm đó lên phần cứng.",
          "Vì sao Tác tử bảng tra cứu (Table-driven) thất bại? Vì cứ thêm bước thời gian thì số chuỗi cảm nhận P* tăng theo hàm mũ -> bảng phình to khổng lồ, tràn bộ nhớ!",
          "Tính tự trị (Autonomy): Tự quyết định hành vi dựa trên KINH NGHIỆM của chính mình, thay vì chỉ làm theo lệnh lập trình cứng từ đầu."
        ]
      },
      {
        heading: "2. Hình tương tác: Khám phá mô hình PEAS, 5 đặc điểm môi trường & 5 loại Tác tử",
        summary: "Mô hình PEAS là khung 4 câu hỏi bắt buộc trước khi thiết kế bất kỳ tác tử nào: (P) Làm sao chấm điểm tốt/xấu? (E) Hoạt động ở đâu? (A) Tác động bằng gì? (S) Thu nhận thông tin bằng gì? Hãy bấm trực tiếp vào từng tình huống và từng khối bên dưới để tự phân tích!",
        widget: "ttnt-agent-peas",
        callout: {
          type: "warn",
          title: "Bẫy hay ra trong đề FIT NEU Chương 2",
          text: "PEAS gồm: Performance measure, Environment, Actuators, Sensors. 'Action controller' (Bộ điều khiển hành động) KHÔNG thuộc PEAS! Ngoài ra, phân biệt nhanh 5 đặc điểm môi trường: Quan sát đầy đủ vs Từng phần (thấy hết không?); Xác định vs Không xác định (hành động có ra kết quả chắc chắn không?); Tĩnh vs Động (môi trường có tự đổi khi tác tử đứng yên không?); Rời rạc vs Liên tục (trạng thái đếm được rời rạc hay mượt liên tục?); Đơn tác tử vs Đa tác tử."
        }
      }
    ]
  },

  {
    id: "ttnt-ch3-tim-kiem",
    badge: "Chương 3 · Tìm kiếm",
    title: "Giải quyết vấn đề bằng Tìm kiếm (KGTT, 6 Giải thuật & AND/OR)",
    subtitle: "Hiểu tường tận bản chất danh sách L, cách chạy tay từng thuật toán và cách cắt cận",
    sections: [
      {
        heading: "1. Tư duy gốc: Đưa bài toán về Đồ thị Không gian trạng thái (KGTT)",
        summary: "Thay vì viết công thức giải trực tiếp, TTNT coi bài toán như một bản đồ đường đi: mỗi 'trạng thái' là một đỉnh, mỗi 'hành động hợp lệ' (toán tử) là một mũi tên nối đỉnh này sang đỉnh khác. Giải bài toán trở thành: tìm đường đi từ đỉnh Bắt đầu tới một đỉnh Đích.",
        points: [
          "Phân loại vấn đề: Phát biểu hoàn chỉnh (well-defined — đủ dữ kiện, biết rõ đích như 8-puzzle, rót nước, Tháp Hà Nội) vs Phát biểu không hoàn chỉnh.",
          "Hệ thống GQVĐ của TTNT gồm CẢ HAI: Cơ sở dữ liệu (CSDL) và Cơ sở tri thức (CSTT).",
          "Bẫy hay sai: Để biểu diễn bài toán bằng KGTT, VIỆC ĐẦU TIÊN phải làm là 'Tìm dạng biểu diễn thích hợp cho các trạng thái' (VD: bài rót nước chọn cặp số (x, y)), SAU ĐÓ mới xác định 3 thành phần: (1) Trạng thái ban đầu, (2) Tập toán tử, (3) Tập trạng thái kết thúc."
        ]
      },
      {
        heading: "2. Hiểu bản chất 6 Giải thuật Tìm kiếm — Khác nhau duy nhất ở cách quản lý Danh sách L!",
        summary: "Đừng học thuộc vẹt bảng 6 thuật toán! Toàn bộ 6 thuật toán đều chung ĐÚNG MỘT KHUNG VÒNG LẶP: 'Lấy đỉnh u ở ĐẦU danh sách L -> kiểm tra đích -> sinh các đỉnh kề v của u -> nhét v vào L'. Chúng chỉ khác nhau đúng 2 điểm: (1) Có dùng hàm đánh giá không? và (2) Nhét con vào ĐẦU L, CUỐI L hay SẮP XẾP L?",
        steps: [
          {
            label: "Nhóm 1 · Tìm kiếm mù",
            title: "BFS (Chiều rộng) vs DFS (Chiều sâu) — Chỉ khác vị trí nhét đỉnh con!",
            detail: "Không biết đích ở hướng nào. BFS nhét con vào CUỐI L (xếp hàng FIFO -> duyệt hết từng tầng gần gốc trước -> đảm bảo ít cạnh nhất). DFS nhét con vào ĐẦU L (chồng đĩa LIFO -> cứ lao sâu xuống 1 nhánh tới đáy rồi mới quay lui)."
          },
          {
            label: "Nhóm 2 · Heuristic h(u)",
            title: "Best-First vs Leo đồi — Khác ở chữ 'TOÀN CỤC' hay 'CỤC BỘ'!",
            detail: "Cả hai cùng dùng hàm ước lượng khoảng cách tới đích h(u) (h càng nhỏ càng gần đích). Best-First = BFS + h: đổ con vào L rồi SẮP XẾP TOÀN BỘ L theo h (luôn chọn đỉnh ngon nhất toàn bản đồ). Leo đồi = DFS + h: chỉ sắp xếp đám con L1 của riêng u rồi nhét L1 lên ĐẦU L (nếu con của u có h xấu hơn đỉnh cũ ở dưới L, Leo đồi vẫn đâm đầu đi con của u trước -> dễ kẹt cực trị địa phương!)."
          },
          {
            label: "Nhóm 3 · Tối ưu f = g + h",
            title: "A* vs Nhánh – Cận — Vì sao A* dừng ngay, còn Nhánh – Cận phải đi tiếp?",
            detail: "Chỉ dùng h(u) dễ bị lừa vào đường cụt hoặc đường dài, nên phải cộng thêm chi phí ĐÃ ĐI g(u): f(u) = g(u) + h(u). Khi h(u) chấp nhận được (h(u) <= h*(u), không nói quá thực tế): A* sắp TOÀN BỘ L theo f tăng dần nên hễ đỉnh Đích ngoi lên ĐẦU L thì chắc chắn không còn đường nào ngắn hơn -> DỪNG NGAY! Ngược lại, Nhánh – Cận đi theo kiểu Leo đồi (sắp L1 đặt lên đầu L), nên lần đầu chạm đích có thể chưa phải ngắn nhất -> phải lưu tạm vào biến cost, tiếp tục duyệt L và CẮT BỎ mọi nhánh có f(u) > cost cho tới khi L rỗng!",
            formula: "g(v) = g(u) + k(u, v)    |    f(v) = g(v) + h(v)    |    Điều kiện cắt Nhánh-Cận: f(u) > cost"
          }
        ],
        table: {
          headers: ["Giải thuật", "Công thức nhớ siêu tốc", "Cách cập nhật danh sách L", "Điều kiện dừng"],
          rows: [
            ["BFS", "Tìm mù · Hàng đợi FIFO", "Chèn các đỉnh kề v vào CUỐI L", "Lấy được đỉnh đích ở đầu L"],
            ["DFS", "Tìm mù · Ngăn xếp LIFO", "Chèn các đỉnh kề v vào ĐẦU L", "Lấy được đỉnh đích ở đầu L"],
            ["Best-First", "BFS + h(u)", "Gộp con vào L rồi SẮP XẾP TOÀN BỘ L tăng theo h", "Lấy được đỉnh đích ở đầu L"],
            ["Leo đồi", "DFS + h(u)", "Sắp xếp L1 (con của u) tăng theo h -> đặt L1 lên ĐẦU L", "Lấy được đỉnh đích ở đầu L"],
            ["A* (A-Star)", "Best-First + f = g + h", "Gộp con vào L rồi SẮP XẾP TOÀN BỘ L tăng theo f", "Lấy được đỉnh đích ở đầu L (Tối ưu nếu h <= h*)"],
            ["Nhánh – Cận", "Leo đồi + f + biến cost", "Sắp L1 tăng theo f -> đặt đầu L; cắt đỉnh nếu f > cost", "Gặp đích cập nhật cost = min(cost, g); dừng khi L RỖNG"]
          ]
        },
        widget: "ttnt-search-sim"
      },
      {
        heading: "3. Đồ thị VÀ/HOẶC (AND/OR) — Quy bài toán lớn về bài toán con",
        summary: "Nhiều bài toán không chỉ là chọn 1 bước đi (HOẶC) mà đòi hỏi phải giải ĐỒNG THỜI nhiều bài toán con (VÀ). Ví dụ: muốn nấu phở (a) thì phải vừa có nước dùng (d) VÀ bánh phở (e) VÀ thịt (f). Trên hình vẽ, các cạnh thuộc phép VÀ được nối với nhau bằng một đường vòng cung!",
        points: [
          "Định nghĩa đệ quy Đỉnh GIẢI ĐƯỢC (GĐ): (1) Đỉnh kết thúc (đã biết lời giải) là GĐ; (2) Đỉnh VÀ là GĐ khi TẤT CẢ các đỉnh con của nó đều GĐ; (3) Đỉnh HOẶC là GĐ khi có ÍT NHẤT MỘT đỉnh con là GĐ.",
          "Cây nghiệm (Solution Tree): Một cây con trích từ đồ thị AND/OR bắt đầu từ gốc a, tại mỗi đỉnh HOẶC chọn 1 nhánh con, tại mỗi đỉnh VÀ giữ đủ mọi nhánh con, và tất cả đỉnh lá đều là đỉnh kết thúc thuộc T."
        ],
        widget: "ttnt-andor-sim"
      }
    ]
  },

  {
    id: "ttnt-ch4-logic",
    badge: "Chương 4 · Lôgíc & Chứng minh",
    title: "Lôgíc mệnh đề & Chứng minh tự động (Vương Hạo · Robinson)",
    subtitle: "Quy trình chuẩn hóa công thức 4 bước & Chạy từng bước 2 thuật toán chứng minh",
    sections: [
      {
        heading: "1. Cú pháp, Ngữ nghĩa & 3 Dạng chuẩn (CNF, DNF, Horn)",
        summary: "Mục tiêu của Chương 4 là dạy máy tính tự kiểm tra xem từ các Giả thiết (GT) có suy ra được Kết luận (KL) hay không. Để máy xử lý đồng nhất, mọi biểu thức rối rắm (chứa →, ↔, dấu ngoặc) đều phải biến đổi về dạng chuẩn.",
        points: [
          "Mệnh đề: Phát biểu khẳng định ĐÚNG hoặc SAI. Công thức: Câu hợp lệ. Ngôn ngữ biểu diễn tri thức gồm Cú pháp (ký hiệu & luật ghép) và Ngữ nghĩa (ý nghĩa/chân trị của công thức).",
          "Dạng chuẩn HỘI (CNF): HỘI (∧) ở ngoài, TUYỂN (∨) ở trong — VD: (¬a ∨ b) ∧ (¬b ∨ c). Đây là dạng chuẩn dùng cho hợp giải Robinson.",
          "Dạng chuẩn TUYỂN (DNF): TUYỂN (∨) ở ngoài, HỘI (∧) ở trong — VD: (a ∧ ¬b) ∨ (¬a ∧ c).",
          "Câu Horn (Alfred Horn, 1951): Là CNF mà mỗi cụm tuyển có NHIỀU NHẤT 1 literal dương (không có dấu ¬). Mẹo nhận diện nhanh: luật `a ∧ b → c` đổi thành `¬a ∨ ¬b ∨ c` (chỉ có 1 chữ dương là `c` -> đúng câu Horn!)."
        ],
        steps: [
          {
            label: "Bước 1",
            title: "Khử phép tương đương (↔) và phép kéo theo (→)",
            detail: "Đổi `p ↔ q` thành `(p → q) ∧ (q → p)`. Sau đó đổi mọi `p → q` thành `¬p ∨ q`.",
            formula: "p → q  ≡  ¬p ∨ q"
          },
          {
            label: "Bước 2",
            title: "Đẩy dấu phủ định (¬) vào sát từng chữ cái bằng De Morgan",
            detail: "Phá ngoặc có dấu ¬ đứng trước: ¬(p ∧ q) đổi dấu thành ¬p ∨ ¬q; ¬(p ∨ q) đổi thành ¬p ∧ ¬q; xóa hai dấu phủ định kép ¬¬p ≡ p.",
            formula: "¬(p ∧ q) ≡ ¬p ∨ ¬q    |    ¬(p ∨ q) ≡ ¬p ∧ ¬q"
          },
          {
            label: "Bước 3",
            title: "Phân phối để tách thành các cụm chuẩn CNF / Horn",
            detail: "Ví dụ: `(a ∨ b) → c ≡ ¬(a ∨ b) ∨ c ≡ (¬a ∧ ¬b) ∨ c ≡ (¬a ∨ c) ∧ (¬b ∨ c)` (tách thành 2 câu Horn: `a → c` và `b → c`). Tương tự `a → (b ∧ c)` tách thành `(¬a ∨ b) ∧ (¬a ∨ c)`."
          }
        ]
      },
      {
        heading: "2. Hiểu logic 2 thuật toán Chứng minh tự động: Vương Hạo vs Robinson",
        summary: "Sinh viên hay nhầm 2 thuật toán này vì đọc giả mã khô khan. Hãy nhớ sự khác biệt cực dễ hiểu sau rồi bấm chạy thử trực tiếp bên dưới:",
        table: {
          headers: ["Tiêu chí", "Tách chuyển vế Vương Hạo (Wong. H)", "Hợp giải Robinson (Phản chứng)"],
          rows: [
            ["Ý tưởng gốc", "Viết `GT ⇒ KL`, tách dần phép toán và chuyển vế bỏ dấu `¬` thành nhiều nhánh đơn giản", "Giả sử kết luận SAI (thêm `¬KL` vào GT), ghép cặp đối ngẫu `(c, ¬c)` cho đến khi ra Mâu thuẫn `∅`"],
            ["Quy tắc VÀ / HOẶC", "Vế Trái: `∧` thay bằng dấu phẩy, `∨` TÁCH 2 NHÁNH. Vế Phải: `∨` thay bằng dấu phẩy, `∧` TÁCH 2 NHÁNH", "Đưa tất cả về dạng tuyển các literal (CNF), cứ thấy `X ∨ p` và `Y ∨ ¬p` thì gộp thành `X ∨ Y`"],
            ["Xử lý dấu ¬", "Gặp `¬a` ở vế này thì CHUYỂN sang vế kia và BỎ dấu `¬`", "Đẩy dấu `¬` vào sát từng biến bằng De Morgan ngay từ đầu"],
            ["Khi nào ĐÚNG?", "TẤT CẢ mọi nhánh lá đều có chung ít nhất 1 biến ở cả 2 vế (`VT ∩ VP ≠ ∅`)", "Tồn tại dãy hợp giải suy ra được Câu rỗng `∅` (mâu thuẫn)"],
            ["Độ phức tạp (Slide)", "O(n)", "O(n)"]
          ]
        },
        widget: "ttnt-logic-prover",
        callout: {
          type: "tip",
          title: "Mẹo nhớ không bao giờ lẫn Vương Hạo: 'Trái LÀ VÀ, Phải LÀ HOẶC'",
          text: "Vì dấu phẩy ở Vế Trái mang nghĩa VÀ (`∧`) nên gặp `∧` ở VT cứ thay thẳng thành dấu phẩy; ngược lại gặp `∨` ở VT là khác loại -> phải tách nhánh! Ở Vế Phải dấu phẩy mang nghĩa HOẶC (`∨`) nên gặp `∨` ở VP thay thẳng thành dấu phẩy; gặp `∧` ở VP là khác loại -> phải tách nhánh!"
        }
      }
    ]
  },

  {
    id: "ttnt-ch5-tri-thuc",
    badge: "Chương 5 · Tri thức & Suy diễn",
    title: "Biểu diễn Tri thức & Suy diễn Tiến / Suy diễn Lùi",
    subtitle: "Phân biệt 5 cách biểu diễn tri thức, trực quan hóa Suy diễn Tiến vs Lùi và tính CF",
    sections: [
      {
        heading: "1. Dữ liệu vs Tri thức & 5 Cách biểu diễn Tri thức",
        summary: "Dữ liệu là con số thô mang tính ĐỊNH LƯỢNG (VD: '39.5°C'). Tri thức là mối liên hệ/hiểu biết mang tính ĐỊNH TÍNH giúp máy suy luận (VD: 'Nếu nhiệt độ > 38.5°C thì bệnh nhân đang sốt cao').",
        table: {
          headers: ["Phương pháp biểu diễn", "Bản chất trực quan & Ví dụ dễ nhớ"],
          rows: [
            ["1. Lôgíc hình thức", "Dùng biểu thức lôgíc chặt chẽ (VD: `Sot ∧ Ho → CamCum`)."],
            ["2. Luật sản xuất (IF-THEN)", "Dạng chuẩn Horn (`IF tiền đề THEN kết luận`). Dễ tách biệt Cơ sở tri thức và Động cơ suy diễn."],
            ["3. Bộ ba O – A – V", "Gắn 1 thuộc tính vào 1 đối tượng: `(Object, Attribute, Value)` — VD: `(Xe VF8, Màu sắc, Trắng)`."],
            ["4. Khung tri thức (Frame)", "Gom TẬP HỢP nhiều bộ ba O-A-V của cùng 1 đối tượng vào các khe (slot), có giá trị mặc định & kế thừa."],
            ["5. Mạng ngữ nghĩa (Semantic Net)", "Đồ thị gồm các nút (đối tượng/sự kiện) nối nhau bằng cung quan hệ (`IS-A`, `HAS-A`, `CAN`). Nút con kế thừa nút cha nhưng được phép ghi đè ngoại lệ (VD: Chim cánh cụt IS-A Chim -> có cánh, nhưng ghi đè Không bay)."]
          ]
        },
        points: [
          "Phân loại tri thức chính: Tri thức định lượng (gắn với hàm đánh giá/tính toán) và Tri thức định tính.",
          "3 loại tri thức định tính: (1) Mô tả (biết cái gì — sự vật/thuộc tính), (2) Thủ tục (biết cách làm — quy trình), (3) Điều khiển (siêu tri thức — quyết định chọn luật nào trước khi nhiều luật cùng thỏa mãn)."
        ]
      },
      {
        heading: "2. Suy diễn Tiến vs Suy diễn Lùi & Hệ số tin cậy CF (Có mô phỏng tương tác)",
        summary: "Hai kỹ thuật suy diễn trên hệ luật sản xuất đi theo 2 chiều ngược nhau hoàn toàn: Suy diễn tiến đi TỪ DỮ LIỆU ĐÃ CÓ tiến dần ra kết luận (hợp lập kế hoạch, điều khiển, giám sát); Suy diễn lùi đi TỪ GIẢ THUYẾT/ĐÍCH lùi ngược về kiểm tra xem các điều kiện có trong GT hay không (cực nhanh cho chẩn đoán bệnh, tìm lỗi!).",
        widget: "ttnt-inference-sim",
        callout: {
          type: "warn",
          title: "Nhớ mẹo chuẩn hóa luật trước khi suy diễn (Bài 1 FIT NEU Chương 5)",
          text: "Luật sản xuất chuẩn (dạng Horn) chỉ cho phép phép VÀ (∧) ở vế trái và 1 kết luận ở vế phải. Nếu đề cho luật `b ∨ c → e`, PHẢI tách thành 2 luật Horn riêng: `b → e` và `c → e` trước khi chạy suy diễn!"
        }
      }
    ]
  },

  {
    id: "ttnt-ch6-hoc-may",
    badge: "Chương 6 · Học máy, ANN & Mờ",
    title: "Học máy, Mạng Nơ-ron (ANN), Lôgíc mờ (Fuzzy) & GA",
    subtitle: "Hiểu bản chất qua 2 phòng thí nghiệm tương tác: Nơ-ron 2D & Chỉ số mờ Hamming/Ơclít",
    sections: [
      {
        heading: "1. Học máy (Machine Learning) & Khai phá dữ liệu — Nhớ đúng để không nhầm nhóm",
        summary: "Học máy là ngành nghiên cứu thuật toán cho phép máy tính tự học khái niệm từ dữ liệu theo bộ ba (T: Nhiệm vụ, P: Độ đo hiệu năng, E: Kinh nghiệm). Hai giai đoạn quan trọng nhất là Huấn luyện (Training) và Kiểm thử (Testing).",
        table: {
          headers: ["Nhóm học máy", "Đặc trưng cốt lõi", "Thuật toán tiêu biểu hay hỏi trong đề"],
          rows: [
            ["Có giám sát (Supervised)", "Dữ liệu ĐÃ GÁN NHÃN đáp án trước. Gồm Phân lớp (nhãn rời rạc) & Hồi quy (số thực liên tục)", "SVM, Cây quyết định (CART/ID3), Rừng ngẫu nhiên, Phân lớp xác suất (Naive Bayes), KNN, Hồi quy tuyến tính"],
            ["Không giám sát (Unsupervised)", "Dữ liệu KHÔNG CÓ NHÃN — máy tự gom nhóm hoặc tìm luật ẩn", "Phân cụm phân hoạch (K-means), Phân cụm theo mật độ, Phân cụm theo lưới, Khai phá luật kết hợp (Apriori)"],
            ["Học tăng cường (RL)", "Tác tử tương tác môi trường và học qua tín hiệu Thưởng / Phạt", "Q-Learning, Robot thích nghi địa hình, AI chơi game"]
          ]
        },
        points: [
          "Phân hoạch 3 tập dữ liệu: Training set (huấn luyện trọng số) · Validation set (tinh chỉnh siêu tham số/chọn mô hình) · Test set (đánh giá khách quan cuối cùng).",
          "Định lý No-Free-Lunch (Wolpert & Macready, 1997): KHÔNG tồn tại một thuật toán học máy duy nhất tốt nhất cho mọi bài toán.",
          "Overfitting (Quá khớp / học vẹt): Đúng rất cao trên tập huấn luyện nhưng sai nhiều trên tập kiểm thử. Underfitting (Kém khớp): Mô hình quá đơn giản nên kém trên cả 2 tập.",
          "5 bài toán Khai phá dữ liệu (Data Mining): Tập mục thường xuyên, Luật kết hợp, Phân lớp, Hồi quy, Phân cụm (KHÔNG gồm thu thập/tiền xử lý/trực quan hóa!).",
          "Giải thuật di truyền (GA): Mô phỏng tiến hóa sinh học qua 3 toán tử: Chọn lọc (Selection) -> Lai ghép (Crossover) -> Đột biến (Mutation — tạo đa dạng giúp thoát cực trị địa phương)."
        ]
      },
      {
        heading: "2. Mạng Nơ-ron nhân tạo (ANN) — Trực quan hóa cách 1 nơ-ron 'vẽ đường thẳng'",
        summary: "Một nơ-ron nhân tạo thực chất làm đúng 2 phép tính cực đơn giản: (1) Nhân từng đầu vào với trọng số rồi cộng lại `Net = Σ w_j·x_j`, (2) So sánh `Net` với ngưỡng `θ` qua hàm kích hoạt để bật ra 1 hoặc 0. Về mặt hình học, điều kiện `w1·x1 + w2·x2 = θ` chính là MỘT ĐƯỜNG THẲNG chia mặt phẳng thành 2 miền!",
        points: [
          "Phân loại ANN — Chú ý đúng tiêu chí hỏi: Theo KIỂU LIÊN KẾT gồm Truyền thẳng (Feed-forward) vs Hồi quy (Recurrent). Theo SỐ LỚP gồm 1 lớp vs Nhiều lớp.",
          "Học tham số = hiệu chỉnh các TRỌNG SỐ liên kết W. Học cấu trúc = hiệu chỉnh SỐ LỚP, SỐ NƠ-RON trong mỗi lớp.",
          "Mạng 1 lớp Hopfield (1982): Mạng hồi quy tự kết hợp, giá trị lưỡng cực {-1, +1}, hàm dấu sign, công thức trọng số `w_ji = Σ (x_sj · x_si)` với i ≠ j và đường chéo `w_ii = 0`.",
          "Mạng 1 lớp Perceptron (Rosenblatt, 1960): Khởi tạo trọng số ngẫu nhiên trong [-0.5; 0.5], công thức học `W_j(mới) = W_j(cũ) + α · X_j · (T − O)`.",
          "Mạng nhiều lớp lan truyền ngược (BPNN): 1 lớp ẩn xấp xỉ mọi hàm liên tục; 2 lớp ẩn xấp xỉ mọi hàm bất kỳ (giải được bài toán XOR mà Perceptron 1 lớp chịu thua)."
        ],
        widget: "ttnt-ann-sim"
      },
      {
        heading: "3. Lôgíc mờ (Fuzzy Logic) — Kéo thanh trượt để hiểu Tập rõ gần nhất, Tập mức α & Chỉ số mờ",
        summary: "Trong lôgíc cổ điển (tập rõ), một phần tử chỉ có thể thuộc (1) hoặc không thuộc (0). Trong thực tế (VD: 'trời hơi nóng', 'người khá cao'), ranh giới không rạch ròi nên Lôgíc mờ cho phép độ thuộc `μ_A(x)` nhận mọi số thực trong `[0; 1]` để lập luận xấp xỉ.",
        steps: [
          {
            label: "Bước 1",
            title: "Tìm Tập rõ gần tập mờ A nhất (A_rõ)",
            detail: "Xét từng phần tử x_i: nếu `μ_A(x_i) >= 0.5` thì làm tròn lên `1`, nếu `< 0.5` thì làm tròn xuống `0`. (VD Slide p.177: `0.3, 0.9, 0.7, 0.4` -> `A_rõ = 0, 1, 1, 0`)."
          },
          {
            label: "Bước 2",
            title: "Tính khoảng cách từ A tới A_rõ (Hamming d và Ơclít e)",
            detail: "Hamming cộng trị tuyệt đối độ lệch `|μ_i − μ_rõ|`. Ơclít lấy căn bậc hai tổng bình phương độ lệch `√(Σ(μ_i − μ_rõ)²)`. Ý nghĩa: tập nào có nhiều giá trị sát 0.5 thì càng xa tập rõ -> độ mờ càng cao!",
            formula: "d = Σ |μ_i − μ_rõ|    |    e = √(Σ (μ_i − μ_rõ)²)"
          },
          {
            label: "Bước 3",
            title: "Chuẩn hóa về [0; 1] để ra Chỉ số mờ ν(A) và η(A)",
            detail: "Vì độ lệch lớn nhất tại mỗi phần tử là 0.5 (khi μ = 0.5), ta nhân hệ số `2/n` (cho Hamming) và `2/√n` (cho Ơclít) để chỉ số mờ luôn nằm gọn trong `[0; 1]` (`0` = tập rõ hoàn toàn, `1` = mờ tối đa khi mọi μ = 0.5).",
            formula: "ν(A) = (2 / n) · d(A, A_rõ)    |    η(A) = (2 / √n) · e(A, A_rõ)"
          }
        ],
        widget: "ttnt-fuzzy-sim"
      }
    ]
  },

  {
    id: "ttnt-cong-thuc-bai-tap",
    badge: "Công thức & Giải nhanh",
    title: "Tổng hợp Công thức & Quy tắc tính nhanh khi làm bài",
    subtitle: "Tra cứu nhanh mọi công thức tính toán từ các đề thi K57, K60, FIT NEU & Slide",
    sections: [
      {
        heading: "Bảng công thức & Mẹo giải nhanh 6 dạng bài tập Vận dụng",
        table: {
          headers: ["Dạng bài tập", "Công thức & Quy tắc tính không thể nhầm"],
          rows: [
            ["Tìm kiếm A* & Nhánh-Cận", "g(v) = g(u) + k(u,v); f(v) = g(v) + h(v). A* sắp toàn bộ L tăng theo f, dừng khi đích ở đầu L. Nhánh-Cận sắp L1 tăng theo f đặt đầu L, gặp đích cập nhật cost = min(cost, g), cắt khi f(u) > cost, dừng khi L rỗng."],
            ["Đưa về CNF & Chuẩn Horn", "Khử `p -> q` bằng `¬p ∨ q`; De Morgan `¬(p∧q) ≡ ¬p∨¬q`; tách `(a∨b) -> c` thành 2 luật Horn `a -> c` và `b -> c`; tách `a -> (b∧c)` thành `a -> b` và `a -> c`."],
            ["Vương Hạo vs Robinson", "Vương Hạo: VT gặp `∨` tách nhánh, VP gặp `∧` tách nhánh, gặp `¬` chuyển vế bỏ dấu, ĐÚNG khi MỌI nhánh có `VT ∩ VP ≠ ∅`. Robinson: thêm `¬KL` vào GT, hợp giải cặp `(p, ¬p)` ra `∅` là ĐÚNG."],
            ["Độ chắc chắn CF", "CF(h, e) = MB(h, e) − MD(h, e) ∈ [-1; 1] (với MB, MD ∈ [0; 1])."],
            ["Nơ-ron, Hopfield & Perceptron", "Net = Σ w_j·x_j; AND(1, 1; θ=1.5), OR(1, 1; θ=0.5), NOT(-1; θ=-0.5). Hopfield: `w_ji = Σ x_sj·x_si` (i≠j), `w_ii = 0`. Perceptron: `W_j(mới) = W_j(cũ) + α·X_j·(T − O)`."],
            ["Tập mờ & Chỉ số mờ", "A_rõ: `>=0.5 -> 1`, `<0.5 -> 0`. Hamming: `d = Σ|μ - μ_rõ|`, `ν = (2/n)·d`. Ơclít: `e = √(Σ(μ - μ_rõ)²)`, `η = (2/√n)·e`. Hợp = `max`, Giao = `min`, Bù = `1-μ`, Tổng đại số = `μA+μB-μA·μB`, Tích = `μA·μB`. Tập mức α: `μ >= α`; Giá: `μ > 0`."]
          ]
        }
      }
    ]
  }
];

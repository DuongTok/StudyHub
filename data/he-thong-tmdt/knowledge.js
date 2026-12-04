// Kiến thức trọng tâm môn Hệ thống thương mại điện tử (TIKT1129 — K66 NEU)
// Đối chiếu trực tiếp: Đề cương K66 TIKT1129 (QĐ 811/2024), Slide 1132-TMDT-can-ban (236 trang),
// Các bài giảng Bai 1–10, Đề thi thật 26/11/2021 và Văn bản pháp luật TMĐT Việt Nam & Quốc tế.

window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA['he-thong-tmdt'] = window.SUBJECT_DATA['he-thong-tmdt'] || {};

window.SUBJECT_DATA['he-thong-tmdt'].knowledge = [
  // =========================================================================
  // 0. TỔNG QUAN HỌC PHẦN & MA TRẬN ĐỀ THI CHÍNH THỨC K66
  // =========================================================================
  {
    id: 'tmdt-tong-quan',
    badge: 'Đề cương & Ma trận thi',
    title: 'Đề cương K66 & Ma trận đề thi TIKT1129',
    subtitle: 'Cấu trúc 6 chương chính thức, Ma trận 50 câu (12 Nhớ · 18 Hiểu · 20 Vận dụng) & Quy chế phòng thi',
    sections: [
      {
        heading: '1. Thông tin học phần Hệ thống thương mại điện tử (TIKT1129)',
        summary: 'Học phần 3 tín chỉ thuộc Khoa Hệ thống thông tin quản lý (Viện CNTT & Kinh tế số — Đại học Kinh tế Quốc dân), trang bị toàn diện từ mô hình kinh doanh, giao dịch điện tử, thanh toán, E-Marketing, an ninh bảo mật, triển khai website WordPress đến khung pháp lý TMĐT.',
        points: [
          'Giáo trình & tài liệu gốc: Trần Văn Hòe (2015), Giáo trình Thương mại điện tử căn bản (NXB ĐH KTQD); Bài giảng chính thức 1132-TMDT-can-ban (236 trang); Efraim Turban, Electronic Commerce; Phần mềm thực hành: WordPress (XAMPP).',
          'Cơ cấu điểm: Chuyên cần 10% (qua 8 buổi seminar; nghỉ quá 2 buổi = 0 điểm học lại) · Đánh giá quá trình 40% (2 bài tập nhóm 20% + 20%) · Thi cuối kỳ 50% (Trắc nghiệm khách quan trên máy tính).',
          'Quy chế phòng thi (Bảng 7.1 Đề cương K66): Thi trắc nghiệm trên máy tính, ĐƯỢC PHÉP SỬ DỤNG TÀI LIỆU GIẤY (tuyệt đối không sử dụng điện thoại hay tài liệu điện tử). Phụ lục 1 Ma trận đề thi quy định 50 câu · 45 phút (0,2 điểm/câu); Bảng 7.1 ghi 60 phút — bộ đề Ma trận trong StudyHub đặt chuẩn 45 phút để bạn rèn tốc độ dư dả khi vào phòng thi.',
        ],
      },
      {
        heading: '2. Ma trận đề thi chính thức (Phụ lục 1 · Đề cương K66 TIKT1129)',
        table: {
          headers: ['Chương / Nội dung', 'CLO', 'Nhớ', 'Hiểu', 'Vận dụng', 'Tổng'],
          rows: [
            ['Chương 1 · Tổng quan về TMĐT', '1.1', '3', '3', '4', '10 câu (20%)'],
            ['Chương 2 · Giao dịch điện tử (HĐĐT, Thanh toán, Chữ ký số)', '1.2', '2', '4', '4', '10 câu (20%)'],
            ['Chương 3 · Marketing điện tử (E-Marketing)', '1.3', '2', '3', '3', '8 câu (16%)'],
            ['Chương 4 · Rủi ro & Phòng tránh rủi ro (An ninh TMĐT)', '1.4', '2', '3', '3', '8 câu (16%)'],
            ['Chương 5 · Ứng dụng TMĐT trong DN & Website/WordPress', '1.6 / 2.1', '1', '2', '3', '6 câu (12%)'],
            ['Chương 6 · Pháp luật điều chỉnh TMĐT (Quốc tế & VN)', '1.4 / 1.5', '2', '3*', '3', '8 câu (16%)'],
            ['TỔNG CỘNG (0,2 điểm/câu · 45 phút)', 'All', '12 (24%)', '18 (36%)', '20 (40%)', '50 câu (100%)'],
          ],
        },
        callout: {
          type: 'warn',
          title: 'Cảnh báo quan trọng về lỗi sai trong các file trắc nghiệm DOCX cũ trên mạng',
          text: 'Khi kiểm toán 5 file DOCX ôn thi cũ, phát hiện nhiều đáp án bị đánh sai nghiêm trọng: nhầm định nghĩa Tính toàn vẹn thành Tính chống phủ định; dịch ngược quy tắc "không quá 3 nhấp chuột" thành "hơn 3 nhấp chuột"; nhầm rủi ro kỹ thuật với tấn công DoS; số liệu cũ năm 2010. Toàn bộ 226 câu hỏi trong StudyHub đã được đối chiếu lại 100% theo Slide gốc NEU và văn bản luật. (*Lưu ý: Bản in Phụ lục 1 ghi nhầm ô Hiểu Ch.6 là 4 làm tổng cột thành 19; đã chuẩn hóa về 3 để khớp đúng 8 câu Ch.6 và tổng 18 Hiểu / 50 câu toàn đề.)',
        },
      },
    ],
  },

  // =========================================================================
  // CHƯƠNG 1: TỔNG QUAN VỀ THƯƠNG MẠI ĐIỆN TỬ
  // =========================================================================
  {
    id: 'tmdt-ch1-tong-quan',
    badge: 'Chương 1 · Tổng quan TMĐT',
    title: 'Tổng quan về Thương mại điện tử',
    subtitle: 'MSDP / IMBSA · Khối 3 chiều số hóa · 3 giai đoạn i→t→c · Mô hình B2B/B2C/C2C/G2C & 8 đặc trưng',
    sections: [
      {
        heading: '1. Bản chất, Khái niệm & Công thức ghi nhớ TMĐT (Slide 1–16)',
        summary: 'Thương mại điện tử (E-Commerce) theo nghĩa hẹp là mua bán hàng hóa, dịch vụ qua mạng máy tính/Internet; theo nghĩa rộng là toàn bộ quá trình kinh doanh điện tử từ tiếp thị, đàm phán, ký hợp đồng, thanh toán đến giao hàng và dịch vụ sau bán.',
        points: [
          'Công thức MSDP (4 chữ viết tắt hay thi): M (Marketing — tiếp thị), S (Sales — bán hàng), D (Distribution — phân phối), P (Payment — thanh toán) thực hiện qua phương tiện điện tử.',
          'Công thức IMBSA (theo nghĩa rộng): I (Information — thông tin), M (Messaging — truyền tin), B (Business — kinh doanh), S (Services — dịch vụ), A (Automation — tự động hóa).',
          'Phân biệt E-Commerce vs E-Business: E-Business (Kinh doanh điện tử) có phạm vi RỘNG HƠN E-Commerce — bao gồm cả mua bán trực tuyến (E-Commerce) VÀ các quy trình nội bộ/cộng tác điện tử (ERP, SCM, CRM, đào tạo trực tuyến, cộng tác đối tác).',
          '4 thành phần cơ sở hạ tầng TMĐT: (1) Hạ tầng CNTT & Viễn thông (Internet, băng thông, phần mềm); (2) Hạ tầng Pháp lý (Luật GDDT, chữ ký số, bảo vệ NTD); (3) Hạ tầng Thanh toán điện tử (thẻ, cổng thanh toán, ngân hàng); (4) Hạ tầng Logistics / Chuyển phát & Nhân lực.',
        ],
      },
      {
        heading: '2. Mô phỏng 3 chiều số hóa (Efraim Turban), 3 Giai đoạn & Đối tượng tham gia',
        summary: 'Câu hỏi hay ra nhất Chương 1 là phân biệt TMĐT thuần túy vs TMĐT một phần và doanh nghiệp Brick-and-mortar vs Click-and-mortar. Hãy bấm thử công tắc bên dưới để nắm chắc bản chất 3 trục số hóa.',
        widget: 'tmdt-models-sim',
      },
      {
        heading: '3. 8 Đặc trưng công nghệ TMĐT, Mô hình Doanh thu & Chính phủ điện tử',
        table: {
          headers: ['Nhóm kiến thức', 'Nội dung cốt lõi cần nhớ để khoanh trắc nghiệm'],
          rows: [
            ['8 đặc trưng của công nghệ TMĐT (Laudon & Traver)', '1. Tính phổ biến (Ubiquity — mọi lúc mọi nơi 24/7) · 2. Phạm vi toàn cầu (Global reach) · 3. Chuẩn chung toàn cầu (Universal standards — TCP/IP, HTTP) · 4. Tính giàu thông tin (Richness — chữ, ảnh, âm thanh, video) · 5. Tính tương tác hai chiều (Interactivity) · 6. Mật độ thông tin cao (Information density — tăng minh bạch giá) · 7. Cá nhân hóa / Tùy biến (Personalization / Customization) · 8. Công nghệ xã hội (Social technology).'],
            ['Khác biệt cốt lõi so với TM truyền thống', 'Các bên KHÔNG cần gặp mặt trực tiếp; thị trường phi biên giới 24/7; luôn có sự tham gia của BÊN THỨ BA (ISP, tổ chức chứng thực CA, cổng thanh toán); mạng lưới thông tin chính là thị trường.'],
            ['5 Mô hình doanh thu chính', '1. Bán hàng trực tiếp (Sales — Amazon, Tiki) · 2. Phí giao dịch / Hoa hồng (Transaction fee — Shopee, eBay, Airbnb) · 3. Phí thuê bao định kỳ (Subscription — Netflix, Spotify) · 4. Quảng cáo (Advertising — Google, Facebook) · 5. Liên kết (Affiliate — giới thiệu khách hưởng hoa hồng).'],
            ['Giảm trung gian & Các mô hình B2B', 'Disintermediation = cắt bớt trung gian bán buôn/lẻ truyền thống. B2B gồm: Sell-side (1 bán – nhiều mua), Buy-side / e-Procurement (1 mua lớn – nhiều NCC đấu thầu ngược), e-Marketplace (Sàn dọc chuyên 1 ngành vs Sàn ngang dùng chung đa ngành).'],
            ['Chính phủ điện tử (NĐ 43/2011 — 4 mức độ)', 'Mức 1: Thông tin thủ tục · Mức 2: Tải biểu mẫu về điền · Mức 3: Điền và gửi hồ sơ trực tuyến (thanh toán & nhận kết quả vẫn trực tiếp) · Mức 4: Toàn trình trực tuyến — kể cả thanh toán lệ phí trực tuyến và trả kết quả qua mạng/bưu điện.'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Mẹo phân biệt nhanh: B2B vs B2C & Intranet vs Extranet',
          text: 'B2B luôn chiếm tỷ trọng GIÁ TRỊ giao dịch lớn nhất (~80–85%), còn B2C đông số lượng người dùng nhất. Intranet là mạng nội bộ chỉ dành cho nhân viên công ty; Extranet mở rộng có kiểm soát cho đối tác/nhà cung cấp bên ngoài kết nối.',
        },
      },
    ],
  },

  // =========================================================================
  // CHƯƠNG 2: GIAO DỊCH ĐIỆN TỬ
  // =========================================================================
  {
    id: 'tmdt-ch2-giao-dich',
    badge: 'Chương 2 · Giao dịch điện tử',
    title: 'Giao dịch điện tử: HĐĐT, EDI, Chữ ký số & Thanh toán',
    subtitle: 'Hợp đồng điện tử · EDI-VAN vs Web-EDI · Ký số 9 bước · Thẻ tín dụng/Charge/Debit & Hệ thống EFT',
    sections: [
      {
        heading: '1. Hợp đồng điện tử (HĐĐT) & Trao đổi dữ liệu điện tử (EDI)',
        summary: 'Hợp đồng điện tử là hợp đồng được thiết lập dưới dạng thông điệp dữ liệu theo quy định của Luật Giao dịch điện tử (Điều 33 Luật GDDT 51/2005).',
        points: [
          '3 Đặc điểm nổi bật của HĐĐT: (1) Hình thức thể hiện là thông điệp dữ liệu; (2) Có sự tham gia của ít nhất 3 chủ thể (Bên bán, Bên mua và Bên thứ ba như ISP, tổ chức chứng thực CA — không tham gia đàm phán hàng hóa nhưng đảm bảo tính hợp pháp kỹ thuật); (3) Phạm vi ký kết phi biên giới 24/7.',
          '3 Loại hợp đồng điện tử phổ biến (Slide Bai 9-HDDT): (1) Hợp đồng truyền thống đưa lên web (tải file PDF/Word); (2) Hợp đồng giao kết qua Email; (3) Hợp đồng hình thành qua giao dịch tự động trên Website (bấm nút Click-wrap "Tôi đồng ý / Đặt hàng" — phổ biến nhất trong B2C).',
          'Click-wrap vs Browse-wrap: Click-wrap yêu cầu khách hàng chủ động tích ô/bấm nút "Đồng ý" điều khoản (giá trị chứng cứ mạnh); Browse-wrap chỉ gắn link điều khoản nhỏ ở chân trang.',
          'EDI (Trao đổi dữ liệu điện tử): Truyền chứng từ kinh doanh (đơn hàng, hóa đơn, vận đơn) giữa các máy tính theo định dạng chuẩn hóa (UN/EDIFACT, ANSI X12). EDI truyền thống qua mạng VAN an toàn nhưng rất đắt (chỉ DN lớn dùng nổi); Internet-EDI / Web-EDI (XML) chạy qua Internet nên rẻ, giúp SME tham gia dễ dàng.',
        ],
      },
      {
        heading: '2. Mô phỏng Quy trình Ký số 9 bước & Thanh toán Thẻ trực tuyến 6 bước',
        summary: 'Đề thi Chương 2 rất hay hỏi ngược về 4 chiếc chìa khóa trong Ký số & Phong bì số, cũng như phân biệt Xác thực (Authorization) với Thanh toán (Settlement). Hãy bấm từng bước mô phỏng bên dưới.',
        widget: 'tmdt-payment-sig-sim',
        steps: [
          {
            label: 'Bước 1–3',
            title: 'Người gửi A tạo Chữ ký số (Đảm bảo Xác thực & Chống phủ định)',
            detail: 'Soạn thông điệp gốc M → Chạy hàm băm 1 chiều (SHA/MD5) tạo Bản tóm tắt H(M) → Mã hóa H(M) bằng KHÓA BÍ MẬT của chính người gửi (Priv_A) để tạo Chữ ký số.',
            formula: 'Digital Signature = Encrypt(Hash(M), Priv_A)',
          },
          {
            label: 'Bước 4–5',
            title: 'Người gửi A bọc Phong bì số & gửi qua Internet (Đảm bảo Tính bí mật)',
            detail: 'Gộp [Thông điệp M + Chữ ký số] rồi mã hóa toàn bộ bằng KHÓA CÔNG KHAI của người nhận (Pub_B) tạo thành Phong bì số, sau đó gửi qua mạng Internet.',
            formula: 'Digital Envelope = Encrypt(M + Signature, Pub_B)',
          },
          {
            label: 'Bước 6–9',
            title: 'Người nhận B mở Phong bì & Kiểm tra toàn vẹn (H1 == H2)',
            detail: 'B dùng KHÓA BÍ MẬT của B (Priv_B) mở phong bì lấy [M + Chữ ký số] → dùng KHÓA CÔNG KHAI của A (Pub_A) giải mã Chữ ký số lấy H1 → B tự băm M nhận được ra H2 → So sánh H1 với H2: nếu khớp 100% thì văn bản toàn vẹn và đúng do A gửi!',
            formula: 'H1 = Decrypt(Signature, Pub_A)  ?=  H2 = Hash(M_received)',
          },
        ],
      },
      {
        heading: '3. Phân biệt các Công cụ Thanh toán điện tử & Hệ thống chuyển tiền (EFT)',
        table: {
          headers: ['Công cụ / Hệ thống', 'Bản chất & Cơ chế hoạt động', 'Từ khóa ăn điểm khi thi'],
          rows: [
            ['Thẻ tín dụng (Credit Card)', 'Chi tiêu trước, trả tiền sau trong hạn mức tín dụng; có thể trả dần (chịu lãi phần dư nợ quay vòng).', 'Chi tiêu trước – trả sau · Có hạn mức tín dụng (Visa, MasterCard)'],
            ['Thẻ mua hàng / Tính phí (Charge Card)', 'Chi tiêu trước, trả sau nhưng BẮT BUỘC thanh toán đủ 100% số dư vào cuối kỳ sao kê (không cho trả góp).', 'American Express · Trả đủ 100% cuối kỳ, không có hạn mức trả góp'],
            ['Thẻ ghi nợ (Debit Card)', 'Liên kết trực tiếp tài khoản ngân hàng — trừ tiền NGAY LẬP TỨC khi giao dịch trong phạm vi số dư có sẵn.', 'Trừ tiền trực tiếp ngay vào tài khoản thanh toán'],
            ['Thẻ thông minh (Smart Card)', 'Gắn chip vi xử lý (vi mạch) lưu lượng dữ liệu lớn gấp ~100 lần thẻ từ, hỗ trợ mã hóa & lưu tiền điện tử.', 'Gắn chip vi mạch · Bảo mật cao · Dùng cho vi thanh toán'],
            ['Ví điện tử (E-Wallet)', 'Lưu tập trung thông tin thẻ/tài khoản giúp thanh toán nhanh không cần nhập lại số thẻ trên nhiều trang web.', 'PayPal, MoMo, VNPay, Apple Pay'],
            ['Séc điện tử (E-Check)', 'Phiên bản số của séc giấy, ký bằng chữ ký số, bù trừ qua ACH; chi phí thấp hơn thẻ tín dụng nhiều lần.', 'Dùng chữ ký số · Rất phù hợp thanh toán B2B giá trị lớn'],
            ['Tiền mặt điện tử (E-Cash)', 'Chuỗi bit ký mã hóa (chữ ký mù — Blind Signature), hỗ trợ ẩn danh như tiền mặt, phí xử lý cực nhỏ.', 'Ẩn danh · Vi thanh toán (Micropayment — vài nghìn đồng)'],
            ['EFT giá trị lớn (SWIFT, FEDWIRE, CHIPS)', 'Mạng chuyển tiền điện tử liên ngân hàng quy mô lớn, tốc độ cao cho thanh toán quốc tế & B2B.', 'SWIFT (quốc tế), FEDWIRE & CHIPS (Mỹ — giá trị lớn)'],
            ['EFT giá trị nhỏ theo lô — ACH', 'Automated Clearing House: xử lý thanh toán bù trừ tự động theo lô cho trả lương, hóa đơn định kỳ, séc điện tử.', 'Trả lương tự động, hóa đơn định kỳ, séc điện tử'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Câu thần chú 4 chiếc chìa khóa không bao giờ nhầm',
          text: 'Ký thì dùng KHÓA BÍ MẬT của MÌNH (A) — Gửi bí mật thì bọc bằng KHÓA CÔNG KHAI của NGƯỜI NHẬN (B). Khi nhận: Mở bọc bằng KHÓA BÍ MẬT của MÌNH (B) — Kiểm tra chữ ký bằng KHÓA CÔNG KHAI của NGƯỜI GỬI (A).',
        },
      },
    ],
  },

  // =========================================================================
  // CHƯƠNG 3: MARKETING ĐIỆN TỬ (E-MARKETING)
  // =========================================================================
  {
    id: 'tmdt-ch3-marketing',
    badge: 'Chương 3 · Marketing điện tử',
    title: 'Marketing điện tử (E-Marketing)',
    subtitle: '5S · 4P → 7P → 4C · AIDA vs AISAS · SEO/SEM, Opt-in/Opt-out, Viral Marketing & CTR/CPC/CPM/CPA',
    sections: [
      {
        heading: '1. Bản chất, Mục tiêu 5S & Các công cụ Marketing điện tử trọng tâm',
        summary: 'Marketing điện tử ứng dụng Internet và công nghệ số để nghiên cứu thị trường, quảng bá thương hiệu, thu hút và giữ chân khách hàng theo hướng tương tác hai chiều, đo lường chính xác và cá nhân hóa.',
        points: [
          '5 mục tiêu 5S (Dave Chaffey): Sell (Tăng doanh số), Serve (Phục vụ, tăng giá trị khách hàng), Speak (Tương tác gần gũi), Save (Tiết kiệm chi phí), Sizzle (Làm nổi bật & mở rộng thương hiệu trực tuyến).',
          'SEO vs SEM (PPC): SEO tối ưu website để đạt thứ hạng tự nhiên (Organic) không trả phí theo từng lượt click; SEM rộng hơn, bao gồm cả SEO và quảng cáo trả phí trên công cụ tìm kiếm (PPC — Google Ads).',
          'Email Marketing — Opt-in vs Opt-out: Opt-in là khách hàng chủ động đăng ký/đồng ý trước khi nhận email (chuẩn mực, tỷ lệ mở cao, không bị coi là Spam); Opt-out là gửi email trước rồi cho nút hủy sau (rất dễ bị coi là thư rác Spam).',
          'Cross-selling vs Up-selling: Cross-selling (bán chéo) là chào bán sản phẩm bổ trợ có liên quan (mua điện thoại gợi ý ốp lưng/tai nghe); Up-selling (bán nâng cấp) là thuyết phục khách mua phiên bản đắt hơn/cấu hình cao hơn của chính sản phẩm đó.',
          'Viral Marketing (lan truyền — khuyến khích khách tự chia sẻ như Dropbox/Hotmail), Affiliate Marketing (tiếp thị liên kết trả hoa hồng theo CPA/CPS), Remarketing (dùng Cookie/Pixel bám đuổi hiển thị lại sản phẩm khách đã xem).',
          'Nghiên cứu thị trường trực tuyến: Dữ liệu Sơ cấp (tự khảo sát online, theo dõi clickstream) vs Thứ cấp (báo cáo ngành có sẵn). Ưu điểm: nhanh, rẻ, phạm vi rộng; Nhược điểm: khó xác minh tuyệt đối độ tin cậy mẫu trả lời.',
        ],
      },
      {
        heading: '2. Máy tính chỉ số Quảng cáo (CTR, CR, CPC, CPM, CPA) & AIDA / AISAS / 4P–4C',
        summary: 'Hãy kéo thử các thanh trượt lượt hiển thị, lượt nhấp, đơn hàng và ngân sách để thấy ngay công thức tính CTR, CR, CPM, CPC, CPA và chuyển sang tab 2 để ôn nhanh AISAS & 4C.',
        widget: 'tmdt-marketing-sim',
      },
      {
        heading: '3. Bảng so sánh các Hình thức Quảng cáo & Định giá trực tuyến',
        table: {
          headers: ['Thuật ngữ', 'Ý nghĩa & Công thức tính', 'Khi nào nên lựa chọn?'],
          rows: [
            ['CTR (Click-Through Rate)', 'CTR = (Số lượt nhấp / Số lượt hiển thị) × 100%', 'Đo sức hấp dẫn của mẫu quảng cáo. Nếu CTR cao mà CR thấp -> trang đích (Landing Page) có vấn đề!'],
            ['CR (Conversion Rate)', 'CR = (Số đơn hàng / Số lượt nhấp truy cập) × 100%', 'Đo hiệu quả chốt đơn của trang sản phẩm & quy trình thanh toán.'],
            ['CPM (Cost Per Mille)', 'Chi phí cho mỗi 1.000 lượt hiển thị (Impressions)', 'Tối ưu cho chiến dịch phủ sóng & tăng nhận diện thương hiệu (Brand Awareness).'],
            ['CPC / PPC (Cost Per Click)', 'Chỉ trả tiền khi người dùng nhấp chuột vào quảng cáo', 'Tối ưu cho mục tiêu kéo lưu lượng truy cập (Traffic) về website.'],
            ['CPA / CPS (Cost Per Action / Sale)', 'Chỉ trả tiền khi phát sinh hành động/đơn hàng thành công', 'Ít rủi ro nhất cho nhà quảng cáo — chuẩn cho Affiliate Marketing.'],
            ['Banner Blindness (Mù banner)', 'Người dùng vô thức bỏ qua các khung banner ở vị trí quen thuộc', 'Giải thích vì sao quảng cáo banner tĩnh ngày càng có CTR thấp.'],
          ],
        },
      },
    ],
  },

  // =========================================================================
  // CHƯƠNG 4: RỦI RO & PHÒNG TRÁNH RỦI RO (AN NINH TMĐT)
  // =========================================================================
  {
    id: 'tmdt-ch4-an-ninh',
    badge: 'Chương 4 · An ninh TMĐT',
    title: 'Rủi ro & Phòng tránh rủi ro trong TMĐT',
    subtitle: '5 Yêu cầu An ninh · Virus/Worm/Trojan/DoS/Phishing/SQLi · Mã hóa Đối xứng vs PKI · SSL vs SET & Firewall',
    sections: [
      {
        heading: '1. Phân loại Rủi ro & Các mối đe dọa kỹ thuật trọng tâm (Slide 149–168)',
        summary: 'Trong hệ thống TMĐT, lỗ hổng có thể xuất hiện ở cả 3 mắt xích: Máy khách (Client), Đường truyền (Internet) và Máy chủ thương mại (Server + CSDL).',
        points: [
          'Lỗi kỹ thuật vs Tấn công có chủ đích (Câu 3 Đề thi 26/11/2021): Rủi ro về đường truyền và lỗi phần mềm là sự cố kỹ thuật khách quan; còn Mã độc (Virus, Worm), Tin tặc và Tấn công DoS/DDoS đều là hành vi tấn công phá hoại có chủ đích.',
          'Virus vs Sâu máy tính (Worm) vs Trojan Horse: Virus bám/lây nhiễm vào tệp hoặc chương trình vật chủ mới phát tán; Sâu máy tính (Worm) là chương trình độc lập tự nhân bản và lan truyền trực tiếp qua mạng không cần tệp vật chủ; Trojan Horse ngụy trang phần mềm hữu ích để lừa người dùng cài đặt rồi mở cửa hậu.',
          'DoS vs DDoS: Gửi lượng yêu cầu khổng lồ làm sập máy chủ (phá hoại Tính sẵn sàng); DDoS huy động mạng lưới hàng nghìn máy tính ma (Botnet/Zombie) tấn công đồng loạt.',
          'Sniffing vs Spoofing vs Phishing vs SQL Injection: Sniffing = nghe lén gói tin bản rõ (HTTP/Wi-Fi công cộng); Spoofing = giả mạo địa chỉ; Phishing = giả danh ngân hàng/sàn lừa nạn nhân tự nhập mật khẩu & OTP; SQL Injection = chèn mã SQL (VD: \' OR \'1\'=\'1) vào ô nhập liệu không được lọc để chiếm quyền CSDL.',
          'Rủi ro quản trị kinh doanh: Áp lực tung website ra thị trường sớm khiến mục tiêu kinh doanh lấn át mục tiêu an toàn; Mâu thuẫn giữa An ninh (bảo mật chặt) và Sự thuận tiện sử dụng (quá nhiều bước xác thực khiến khách bỏ giỏ hàng).',
        ],
      },
      {
        heading: '2. Mô phỏng So sánh SSL/TLS vs SET & 5 Yêu cầu An ninh TMĐT',
        summary: 'Hãy bấm chuyển đổi giữa SSL và SET để nhìn rõ sự khác biệt về đường đi của số thẻ tín dụng, đồng thời bấm từng trụ cột trong 5 Yêu cầu An ninh để tránh bẫy file DOCX cũ.',
        widget: 'tmdt-security-sim',
      },
      {
        heading: '3. Mã hóa Đối xứng vs Bất đối xứng (PKI), CA, Firewall, DMZ & VPN',
        table: {
          headers: ['Công nghệ bảo mật', 'Cơ chế hoạt động cốt lõi', 'Ưu / Nhược điểm & Ghi nhớ đi thi'],
          rows: [
            ['Mã hóa Đối xứng (DES, 3DES, AES)', 'Dùng CHUNG 1 khóa bí mật duy nhất cho cả mã hóa và giải mã.', 'Tốc độ cực nhanh nhưng khó trao đổi khóa an toàn qua Internet; không chống phủ định được.'],
            ['Mã hóa Bất đối xứng / PKI (RSA)', 'Dùng 1 cặp khóa: Khóa công khai (Public Key) & Khóa bí mật (Private Key).', 'Giải quyết trao đổi khóa & tạo Chữ ký số; tốc độ chậm hơn đối xứng -> thực tế hay kết hợp cả hai (Mã hóa lai).'],
            ['Cơ quan Chứng thực (CA) & Chứng thư số', 'Tổ chức tin cậy thứ ba (VeriSign, VNPT-CA, Viettel-CA) xác minh danh tính và ký gắn Khóa công khai với chủ sở hữu.', 'Ngăn kẻ gian giả mạo Khóa công khai (tấn công Man-in-the-Middle).'],
            ['Tường lửa (Firewall) & Vùng DMZ', 'Lọc gói tin ra vào giữa mạng nội bộ và Internet. Vùng đệm DMZ đặt Web Server công khai tách biệt khỏi máy chủ CSDL lõi bên trong.', 'Giới hạn của Firewall: KHÔNG ngăn được mối đe dọa nội gián (nhân viên bên trong) và KHÔNG tự diệt được virus giấu trong file hợp lệ!'],
            ['Mạng riêng ảo (VPN)', 'Tạo đường hầm mã hóa (Tunneling) trên nền Internet công cộng để kết nối chi nhánh/nhân viên từ xa.', 'An toàn với chi phí rẻ hơn nhiều so với thuê đường truyền vật lý riêng (Leased Line).'],
          ],
        },
      },
    ],
  },

  // =========================================================================
  // CHƯƠNG 5: ỨNG DỤNG TMĐT TRONG DOANH NGHIỆP & WEBSITE / WORDPRESS
  // =========================================================================
  {
    id: 'tmdt-ch5-ung-dung-dn',
    badge: 'Chương 5 · Web & WordPress',
    title: 'Ứng dụng TMĐT trong DN, Xây dựng Web & WordPress',
    subtitle: 'PEST / Porter 5 Forces / SWOT · Tên miền, Hosting, 4 loại Kiểm thử · 5 bước cài đặt WordPress XAMPP',
    sections: [
      {
        heading: '1. Chiến lược, Thiết kế Website & Quản trị Hệ thống TMĐT trong doanh nghiệp',
        summary: 'Triển khai hệ thống TMĐT thành công bắt đầu từ việc xác định nhu cầu thị trường chưa được đáp ứng, phân tích chiến lược, chọn phương thức xây dựng phù hợp và kiểm thử chặt chẽ trước khi vận hành.',
        points: [
          'Công cụ phân tích chiến lược: PEST (Chính trị/Pháp luật – Kinh tế – Xã hội – Công nghệ); Mô hình 5 lực lượng cạnh tranh của Michael Porter (Internet làm TĂNG quyền lực khách hàng và GIẢM rào cản gia nhập ngành); SWOT (S/W nội bộ · O/T bên ngoài).',
          'Chi phí vòng đời hệ thống: Theo thống kê thực tế (Turban), chi phí VẬN HÀNH VÀ DUY TRÌ một hệ thống TMĐT thường LỚN HƠN nhiều so với chi phí xây dựng và lắp đặt ban đầu.',
          '4 nhóm trang trên Website TMĐT: Trang chủ (Home), Trang nội dung (Content — thông tin SP/dịch vụ/hậu mãi), Trang giao dịch (Transaction — giỏ hàng/mua hàng/thanh toán) và Trang trợ giúp (Help — hướng dẫn/điều hướng).',
          'Tên miền (Domain Name — Câu 9 Đề 26/11/2021): Hệ thống địa chỉ dựa theo tên cho phép xác định website/máy chủ web kết nối Internet (DNS dịch tên miền sang IP). Để chạy công khai 24/7 cần có thêm Web Host (Self-hosting tự sắm phần cứng/nhân lực hoặc thuê Pure Web Hosting Service).',
          'Tính nhất quán (Consistency) & Quy tắc 3 cú nhấp chuột: Các trang con phải đồng bộ giao diện; người xem nên tìm thấy thông tin/sản phẩm họ quan tâm trong KHÔNG QUÁ 3 cú nhấp chuột (3-click rule — nhớ tránh bẫy dịch sai "Hơn 3 cái nhấp chuột" trong file DOCX cũ!).',
          'Phân biệt chức năng hỗ trợ khách hàng (Turban): Tự xem FAQ khắc phục lỗi cài phần mềm = Product Support Function; Yêu cầu xử lý sự cố đơn hàng/cấp lại lượt tải ebook bị mất điện = Customer Service Function.',
        ],
      },
      {
        heading: '2. Mô phỏng 5 bước cài đặt WordPress (XAMPP) & Chọn Phương thức Xây dựng Web',
        summary: 'Đề thi 26/11/2021 (Câu 8) hỏi chính xác thứ tự 5 bước cài đặt WordPress trên Localhost. Hãy tương tác với mô phỏng bên dưới để thuộc làu thứ tự và phân biệt 4 lựa chọn xây dựng hệ thống.',
        widget: 'tmdt-web-wp-sim',
        steps: [
          {
            label: 'Bước 1–2',
            title: 'Chuẩn bị Máy chủ Web cục bộ & Mã nguồn',
            detail: 'Cài đặt bộ máy chủ Apache và Hệ quản trị CSDL MySQL (XAMPP), bật chạy cả hai dịch vụ -> Giải nén và copy toàn bộ thư mục WordPress vào C:\\xampp\\htdocs\\<ten_web>.',
          },
          {
            label: 'Bước 3–4',
            title: 'Khởi tạo Cơ sở dữ liệu chuẩn UTF-8 & Cài đặt',
            detail: 'Mở phpMyAdmin tạo CSDL mới chọn bảng mã UTF-8 (tránh lỗi font tiếng Việt) -> Mở trình duyệt nhập http://localhost/<ten_web> để điền thông số kết nối DB và tạo tài khoản Admin.',
          },
          {
            label: 'Bước 5',
            title: 'Vận hành song song 2 trang & Cài WooCommerce',
            detail: 'Mở 2 trang web: trang xem nội dung (Front-end) và trang quản trị (wp-admin) để cài giao diện (Theme) và plugin WooCommerce biến WordPress thành cửa hàng TMĐT.',
          },
        ],
      },
      {
        heading: '3. Kiến trúc Web 3 tầng, Web tĩnh vs động & ERP / SCM / CRM',
        table: {
          headers: ['Khái niệm', 'Nội dung trọng tâm cần nhớ'],
          rows: [
            ['Kiến trúc Web 3 tầng (3-Tier)', 'Tầng 1: Trình bày (Browser) ↔ Tầng 2: Xử lý ứng dụng (Apache/PHP) ↔ Tầng 3: Dữ liệu (MySQL).'],
            ['Web tĩnh vs Web động', 'Web tĩnh (HTML cố định, giống nhau mọi người xem) · Web động (kết nối CSDL, có giỏ hàng, lọc sản phẩm, tài khoản — bắt buộc cho TMĐT).'],
            ['4 loại Kiểm thử Website', 'Acceptance (đáp ứng mục tiêu kinh doanh ban đầu) · Integration (các module phối hợp ăn khớp) · Usability (cảm nhận dễ dùng của người sử dụng) · Performance (tốc độ & khả năng chịu tải).'],
            ['ERP · SCM · CRM', 'ERP = Hoạch định nguồn lực nội bộ (kế toán, kho, nhân sự) · SCM = Quản trị chuỗi cung ứng · CRM = Quản trị quan hệ & chăm sóc khách hàng.'],
          ],
        },
      },
    ],
  },

  // =========================================================================
  // CHƯƠNG 6: PHÁP LUẬT ĐIỀU CHỈNH THƯƠNG MẠI ĐIỆN TỬ
  // =========================================================================
  {
    id: 'tmdt-ch6-phap-luat',
    badge: 'Chương 6 · Pháp luật TMĐT',
    title: 'Pháp luật điều chỉnh Thương mại điện tử',
    subtitle: 'UNCITRAL · OECD · WIPO · ICANN · Luật GDDT 51/2005 (Điều 1, 11–19, 33) · NĐ 52/2013 & NĐ 130/2018',
    sections: [
      {
        heading: '1. Hệ thống văn bản Pháp luật TMĐT Việt Nam trọng tâm (Slide 195–236)',
        summary: 'Chương 6 chiếm 8 câu (16%) trong đề thi chuẩn ma trận — đặc biệt hay hỏi tình huống Vận dụng về thời điểm/địa điểm gửi nhận email, danh mục loại trừ của Luật GDDT và thủ tục Thông báo vs Đăng ký website với Bộ Công Thương.',
        points: [
          'Luật Giao dịch điện tử 51/2005/QH11 (thông qua 29/11/2005, hiệu lực 01/03/2006): Điều 11 (Nguyên tắc không phân biệt đối xử: không phủ nhận giá trị pháp lý chỉ vì ở dạng thông điệp dữ liệu); Điều 12 (Giá trị như văn bản: có thể truy cập tham chiếu); Điều 13 (Giá trị như bản gốc: bảo đảm toàn vẹn từ lần khởi tạo hoàn chỉnh đầu tiên + truy cập sử dụng được); Điều 14 (Giá trị làm chứng cứ).',
          'Danh mục KHÔNG áp dụng Luật GDDT 51/2005 (Điều 1 — Rất hay thi!): Cấp giấy chứng nhận quyền sử dụng đất, quyền sở hữu nhà và BĐS khác; văn bản thừa kế (di chúc); giấy đăng ký kết hôn, quyết định ly hôn; giấy khai sinh, giấy khai tử; hối phiếu và giấy tờ có giá khác.',
          'Nghị định 52/2013/NĐ-CP về TMĐT (sửa đổi bởi NĐ 85/2021): Website TMĐT bán hàng (tự bán hàng của chính mình) -> THÔNG BÁO với Bộ Công Thương (tích xanh). Website cung cấp dịch vụ TMĐT (Sàn giao dịch, khuyến mại trực tuyến, đấu giá trực tuyến) -> ĐĂNG KÝ với Bộ Công Thương (tích đỏ).',
          'Nghị định 130/2018/NĐ-CP (thay NĐ 26/2007): Quy định chi tiết về Chữ ký số và dịch vụ chứng thực chữ ký số (chữ ký số an toàn phải tạo trong thời gian chứng thư số còn hiệu lực, do CA hợp pháp cấp và khóa bí mật chỉ thuộc quyền kiểm soát duy nhất của người ký).',
          'Nghĩa vụ bảo vệ người tiêu dùng & sở hữu trí tuệ: Phải công khai thông tin chủ sở hữu, giá cả, chính sách đổi trả, bảo mật dữ liệu cá nhân (cấm tự ý bán dữ liệu khách cho bên thứ ba); bắt buộc có bước rà soát/sửa lỗi nhập liệu trước khi chốt đơn; chống đầu cơ tên miền (Cybersquatting — xử lý qua UDRP tại WIPO).',
        ],
      },
      {
        heading: '2. Phòng xử án Tình huống Luật TMĐT & Bản đồ 5 Tổ chức Quốc tế',
        summary: 'Bấm chọn từng vụ án thực tế bên dưới để nắm chắc phán quyết theo Điều 1, 17, 19 Luật GDDT và NĐ 52/2013, đồng thời phân biệt rành mạch vai trò của UNCITRAL vs OECD vs WIPO vs ICANN vs WTO.',
        widget: 'tmdt-law-sim',
      },
      {
        heading: '3. Bảng tra cứu nhanh Thời điểm & Địa điểm Gửi / Nhận Thông điệp dữ liệu',
        table: {
          headers: ['Nội dung pháp lý (Luật GDDT 51/2005)', 'Quy định chuẩn khi không có thỏa thuận khác', 'Bẫy hay gặp khi làm bài thi'],
          rows: [
            ['Thời điểm GỬI (Điều 17)', 'Khi thông điệp dữ liệu rời khỏi hệ thống thông tin dưới sự kiểm soát của người khởi tạo.', 'Không phải lúc mới gõ nháp chưa bấm Gửi.'],
            ['Thời điểm NHẬN (Điều 19)', 'Khi thông điệp dữ liệu nhập vào hệ thống thông tin do người nhận chỉ định và có thể truy cập được.', 'Bẫy: KHÔNG đợi đến lúc người nhận mở đọc email!'],
            ['Địa điểm GỬI (Điều 17)', 'Trụ sở của người khởi tạo (tổ chức) hoặc nơi cư trú (cá nhân).', 'Bẫy: KHÔNG phải nơi đặt máy chủ (server) hay nơi đang đi công tác!'],
            ['Địa điểm NHẬN (Điều 19)', 'Trụ sở của người nhận (tổ chức) hoặc nơi cư trú (cá nhân).', 'Độc lập hoàn toàn với vị trí vật lý của máy chủ email.'],
            ['Thu hồi đề nghị giao kết HĐĐT', 'Chỉ có hiệu lực khi bên được đề nghị nhận thông báo thu hồi TRƯỚC HOẶC CÙNG LÚC nhận được đề nghị giao kết.', 'Nếu thông báo thu hồi đến sau khi chào hàng đã vào hộp thư -> không còn quyền thu hồi tự do.'],
          ],
        },
      },
    ],
  },

  // =========================================================================
  // 7. BẢNG TRA CỨU NHANH & NHẬT KÝ SỬA BẪY ĐI THI
  // =========================================================================
  {
    id: 'tmdt-bang-tra-cuu',
    badge: 'Tra cứu nhanh & Bẫy thi',
    title: 'Bảng tra cứu 3 giây & Nhật ký kiểm toán 6 lỗi file DOCX cũ',
    subtitle: 'Tóm gọn mọi thuật ngữ viết tắt, cặp dễ nhầm và danh sách đáp án sai đã được sửa chuẩn 100%',
    sections: [
      {
        heading: '1. Bảng giải mã nhanh các Thuật ngữ viết tắt hay ra thi nhất',
        table: {
          headers: ['Viết tắt', 'Tên đầy đủ', 'Từ khóa nhận diện 1 giây'],
          rows: [
            ['MSDP', 'Marketing – Sales – Distribution – Payment', '4 hoạt động cốt lõi của TMĐT theo nghĩa hẹp'],
            ['i / t / c', 'i-Commerce → t-Commerce → c-Business', '3 giai đoạn: Thông tin → Giao dịch → Cộng tác'],
            ['EDI / VAN', 'Electronic Data Interchange / Value-Added Network', 'Trao đổi dữ liệu chuẩn B2B; VAN đắt -> chuyển Web-EDI (XML)'],
            ['CA / PKI', 'Certificate Authority / Public Key Infrastructure', 'Cơ quan cấp Chứng thư số / Hạ tầng khóa công khai (RSA)'],
            ['SSL / SET', 'Secure Sockets Layer / Secure Electronic Transaction', 'SSL người bán thấy số thẻ; SET (Visa/MC) người bán KHÔNG thấy số thẻ'],
            ['ACH / SWIFT', 'Automated Clearing House / SWIFT', 'ACH = lô giá trị nhỏ (lương, hóa đơn); SWIFT = liên NH quốc tế giá trị lớn'],
            ['AIDA / AISAS', 'Attention-Interest-Desire-Action / ...-Search-Action-Share', 'AISAS là mô hình hành vi thời Internet (thêm Search & Share)'],
            ['CTR / CPC / CPM / CPA', 'Click-Through Rate · Cost Per Click / Mille / Action', 'Mille = 1.000 hiển thị; Action = chuyển đổi/đơn hàng'],
            ['SEO / SEM', 'Search Engine Optimization / Marketing', 'SEO = tối ưu tự nhiên miễn phí; SEM = SEO + quảng cáo trả phí PPC'],
            ['Opt-in / Opt-out', 'Chủ động đăng ký / Hủy sau', 'Opt-in = xin phép trước (chuẩn); Opt-out = gửi trước hủy sau (dễ thành Spam)'],
            ['UNCITRAL / OECD', 'Ủy ban Luật TM LHQ / Tổ chức HT & PT Kinh tế', 'UNCITRAL = Luật mẫu TMĐT 1996; OECD = hướng dẫn ứng dụng Internet vào KDQT'],
            ['WIPO / ICANN', 'Sở hữu trí tuệ TG / Quản lý Tên miền & IP', 'WIPO = bản quyền & tranh chấp tên miền (UDRP); ICANN = quản lý DNS & IP'],
          ],
        },
      },
      {
        heading: '2. Nhật ký kiểm toán: 6 lỗi sai trong file DOCX cũ tuyệt đối KHÔNG học vẹt',
        table: {
          headers: ['Câu hỏi gốc dễ gặp', 'Đáp án SAI trong file DOCX cũ', 'Đáp án CHUẨN (Đối chiếu Slide & Luật)'],
          rows: [
            ['"Đảm bảo dữ liệu sau khi truyền/nhận KHÔNG bị thay đổi là khía cạnh..."', 'Tính chống phủ định (SAI!)', 'Tính toàn vẹn (Integrity) — Slide 155'],
            ['"Người xem website nên tìm được thông tin họ quan tâm với điều kiện..."', 'Hơn 3 cái nhấp chuột (LỖI DỊCH!)', 'Không quá 3 cái nhấp chuột (3-click rule — Turban)'],
            ['"Chỉ ra rủi ro KHÔNG cùng loại với 3 rủi ro còn lại" (Câu 3 Đề 26/11/2021)', 'Rủi ro khước từ dịch vụ DoS (SAI!)', 'Rủi ro về đường truyền và lỗi phần mềm (3 cái kia đều là tấn công có chủ đích)'],
            ['"Sự khác biệt cơ bản giữa Virus và Sâu máy tính (Worm)"', 'Khả năng phá hoại tài nguyên (Mơ hồ)', 'Virus bám tệp vật chủ; Sâu tự lan truyền độc lập qua mạng'],
            ['"Thứ tự 5 bước cài đặt WordPress trên Localhost" (Câu 8 Đề 26/11/2021)', 'Nhầm thứ tự tạo DB trước khi copy', '1. Apache/MySQL → 2. Copy WP vào htdocs → 3. DB UTF-8 → 4. Trình duyệt cài → 5. Mở 2 trang'],
            ['"Địa điểm gửi email khi Giám đốc ở Hà Nội đi công tác Nhật dùng server Mỹ"', 'Tại Nhật Bản / Tại Mỹ (SAI!)', 'Tại trụ sở chính (Hà Nội) — Điều 17 Luật GDDT'],
          ],
        },
      },
    ],
  },
];

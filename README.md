# StudyHub — Hệ thống Ôn tập Kiến thức & Thi thử Trắc nghiệm theo Môn học

> **Tài liệu bàn giao cho AI & Nhà phát triển (Agent Handoff & Operations Guide)**
> Mọi AI hoặc lập trình viên tiếp quản dự án này cần đọc kỹ toàn bộ tệp này trước khi sửa code hoặc cập nhật dữ liệu, đồng thời **cập nhật lại phần Nhật ký thay đổi (Changelog)** ở cuối tệp sau mỗi lần chỉnh sửa hệ thống.

---

## 1. Tổng quan & Ràng buộc bắt buộc

- **Mục tiêu:** Ứng dụng web tĩnh (Pure Static HTML/CSS/JS) giúp ôn tập kiến thức theo chương/lecture, luyện tập câu hỏi trắc nghiệm/flashcard và thi thử tính giờ theo đề trường hoặc **Ma trận đề thi chuẩn chương trình**.
- **Kiến trúc không máy chủ (Zero-Backend / Zero-Build):**
  - Mở chạy trực tiếp qua giao thức `file:///` bằng [index.html](file:///D:/o_D/Học/Trac_Nghiem/index.html) hoặc shortcut Desktop `On Thi Trac Nghiem.lnk`.
  - **KHÔNG** dùng React/Vite/Webpack hay bất kỳ build step / ES Modules (`import`/`export` sẽ bị chặn CORS khi mở `file:///`). Toàn bộ dữ liệu và logic nạp tuần tự qua thẻ `<script>` gắn vào global `window.APP_SUBJECTS` và `window.SUBJECT_DATA`.
  - **KHÔNG** khởi chạy background server, dev server hay tiến trình nền lâu dài khi kiểm thử/bàn giao.
  - Trên Windows tại máy người dùng, tránh chạy binary Vite/Rollup native nếu bị chặn bởi chính sách Application Control; kiểm tra code JS bằng `node` VM (synchronous) trước khi kết thúc tác vụ.
- **Quy ước giao diện:**
  - Giao diện sạch, không rối mắt, **không dùng emoji** (sử dụng SVG nét mảnh tích hợp trong `ICONS` của `js/app.js`).
  - Hỗ trợ Light/Dark mode (`data-theme`), lưu tiến độ học theo từng môn qua `localStorage` (`STORAGE_KEY = 'studyhub_state_v2'`).
  - Mỗi môn học nằm ở một khu vực riêng ở thanh bên trái (`Quản trị mạng`, `Trí tuệ nhân tạo`, `An toàn thông tin`). Các môn chưa có tài liệu để trống dữ liệu (`topics: []`, `sources: []`, `questions: []`, `knowledge: []`) để hiển thị màn hình chờ gọn gàng.

---

## 2. Cấu trúc thư mục hiện tại

```text
D:\o_D\Học\Trac_Nghiem\
├── index.html                          # Entry point (nạp CSS + toàn bộ script data + js/app.js)
├── README.md                           # Tài liệu kỹ thuật, quy trình chuẩn & nhật ký cập nhật
├── assets/
│   ├── styles.css                      # Hệ thống theme, layout sidebar/workspace, card, table, quiz UI
│   ├── app-icon.png                    # Icon ứng dụng (phong cách đồng bộ wallpaper Desktop)
│   └── app.ico                         # File .ico gắn cho Desktop/Taskbar shortcut & favicon
├── js/
│   ├── ai.js                           # Module Gia sư AI Gemini (gọi API v1beta, bơm ngữ cảnh chương, chắt lọc JSON note)
│   ├── visuals.js                      # Module 13 hình vẽ & mô phỏng tương tác (7 widget TTNT + 6 widget Hệ thống TMĐT, SVG/CSS thuần)
│   └── app.js                          # Toàn bộ state, router/view, EXAM_MATRIX_SPEC, AI Tutor UI, Practice/Exam/Knowledge
├── data/
│   ├── subjects.js                     # Danh sách môn học (window.APP_SUBJECTS)
│   ├── quan-tri-mang/
│   │   ├── knowledge.js                # Tổng hợp kiến thức (8 phần bám sát 4 Chương / 6 Lecture)
│   │   ├── questions.js                # Ngân hàng 352 câu hỏi kèm tag lecture (1..6) & bloom
│   │   └── matrix-exams.js             # Bộ 10 đề chuẩn Ma trận cố định (MA-TRAN-01..10, 50 câu/đề)
│   ├── tri-tue-nhan-tao/
│   │   ├── knowledge.js                # Tổng hợp kiến thức CNTT1140 (8 phần bám sát 6 Chương Slide TS. Lưu Minh Tuấn & FIT NEU)
│   │   ├── questions.js                # Ngân hàng 207 câu hỏi chuẩn (64 câu FIT-NEU + 85 Slide chính + 58 Bài tập/Đề NEU)
│   │   ├── matrix-exams.js             # Bộ 10 đề chuẩn CNTT1140 (TTNT-DE-01..10, 40 câu / 60 phút)
│   │   └── index.js                    # Khung dự phòng cũ (đã thay bằng 3 tệp trên trong index.html)
│   ├── he-thong-tmdt/
│   │   ├── knowledge.js                # Tổng hợp kiến thức TIKT1129 (8 phần: Đề cương K66, 6 Chương + Bảng tra cứu & bẫy thi)
│   │   ├── questions.js                # Ngân hàng 226 câu hỏi chuẩn đã kiểm toán 100% (tm001–tm226)
│   │   └── matrix-exams.js             # Bộ 10 đề chuẩn Ma trận K66 (TMDT-DE-01..10, 50 câu / 45 phút)
│   └── an-toan-thong-tin/
│       └── index.js                    # Khung dữ liệu rỗng cho môn An toàn thông tin
├── Thương mại điện tử/                 # Kho tài liệu gốc môn Hệ thống TMĐT (Slide 236 trang, Bài 1–10, Đề 26/11/2021, 5 file Ôn thi)
├── Trí tuệ nhân tạo/                   # Kho tài liệu gốc của môn Trí tuệ nhân tạo (Slide chính 186 trang, Đề K57/K60/KT, Ôn thi)
└── Quản trị mạng/                      # Kho tài liệu gốc của môn Quản trị mạng
    ├── Tom_tat_kien_thuc_di_thi_QTM.docx  # Bản tóm tắt kiến thức phần Nhớ phân cấp -, --, ---- (tra cứu nhanh L1–L6 + bẫy)
    ├── Ma_tran_de_thi/                 # 11 tệp chuẩn chương trình (Ma_tran_de_thi.png, lecture1-6.png, Slide chương I-IV.pdf)
    ├── NOTE_CLASS/                     # Thư mục chứa file ghi âm buổi học trên lớp (chờ xử lý ở kỳ sau)
    ├── Bài tập lớn/
    ├── Kiểm tra giữa kì/
    ├── Silde/
    ├── Thực hành/
    └── Đề Thi/
```

- **Quy ước lưu tiến độ (`localStorage`):** `STORAGE_KEY = 'studyhub_state_v2'` lưu `{ subjectId, theme, aiConfig, bySubject: { [id]: { progress, bookmarks, aiNotes, aiChats, examHistory } } }`. Trong đó `aiConfig` lưu `{ apiKey, model, availableModels, allowInActiveExam }` ở phía client (không hardcode API key trong mã nguồn) và `examHistory` lưu điểm cao nhất/số lượt làm từng đề thi thử. **KHÔNG đổi tên `STORAGE_KEY` hoặc đánh số lại các `id` câu hỏi đã có (`q001`–`q352`)**, vì sẽ làm mất lịch sử đúng/sai, bookmark và liên kết câu trong `aiNotes`/`matrix-exams.js`. Câu mới luôn nối tiếp (`q353`, `q354`…).
- **Icon ứng dụng:** [app-icon.png](file:///D:/o_D/Học/Trac_Nghiem/assets/app-icon.png) và [app.ico](file:///D:/o_D/Học/Trac_Nghiem/assets/app.ico) được thiết kế đồng bộ tone với wallpaper `D:\My UI\Wallpapers\cozy_pink_room_hd.jpg`; trang mở trực tiếp từ [index.html](file:///D:/o_D/Học/Trac_Nghiem/index.html) (hoặc shortcut trình duyệt/Windows dùng icon này).

---

## 3. Đặc tả cấu trúc dữ liệu (Data Schema)

Mỗi môn học nạp dữ liệu vào `window.SUBJECT_DATA[subjectId]`. Thứ tự nạp thẻ `<script>` trong `index.html` luôn là: `data/subjects.js` -> các tệp dữ liệu từng môn -> cuối cùng là `js/app.js`.

### 3.1. `data/subjects.js` (`window.APP_SUBJECTS`)
```js
window.APP_SUBJECTS = [
  {
    id: 'quan-tri-mang',       // Trùng key trong window.SUBJECT_DATA[...]
    code: 'QTM',               // Ký hiệu ngắn trên sidebar
    name: 'Quản trị mạng',     // Tên hiển thị
    subtitle: '...',           // Mô tả ngắn
    accent: '#2563eb',         // Màu nhấn
  },
];
```

### 3.2. `questions.js` (`topics`, `sources`, `questions`)
- `topics`: mảng `{ id, name, short }` dùng để lọc chuyên đề và thống kê kết quả thi. Ở môn `quan-tri-mang` hiện có đúng 8 `topic.id`:
  - `network-basics`, `ip-subnetting`, `cisco-routing`, `snmp-management`, `dns-dhcp-services`, `ad-ws2012`, `disk-file-print`, `policy-security`.
- `sources`: mảng `{ id, name, desc?, durationMin?, badge? }`. Khi `getExamPresets()` chạy, mỗi nguồn có câu hỏi sẽ tự thành một bộ đề thi thử (nếu thiếu `durationMin` sẽ tính fallback `Math.max(30, Math.round(qs.length * 1.4))`). Ở môn `quan-tri-mang` hiện có 6 `source.id`:
  - `K52`, `K54-K55`, `WS2012R2`, `108-QTM`, `SLIDE-LAB`, `SLIDE-CHUAN`.
- Mỗi phần tử trong `questions` có schema chuẩn:
```js
{
  "id": "q269",                        // Câu mới kế tiếp phải dùng q331 trở đi
  "topic": "snmp-management",          // Phải khớp một id trong topics
  "lecture": 1,                        // Số nguyên 1..6 (tương ứng Lecture trong đề cương)
  "bloom": "nho",                      // "nho" | "hieu" | "van-dung"
  "type": "single",                    // "single" (1 đáp án) | "multi" (nhiều đáp án)
  "sources": ["SLIDE-CHUAN"],          // Mảng các id trong sources
  "question": "Nội dung câu hỏi...",
  "options": ["A...", "B...", "C...", "D..."],
  "correct": [1],                      // Mảng chỉ số 0-based trong options (bắt buộc 0 <= i < options.length)
  "explanation": "Giải thích chuẩn theo slide/giáo trình...",
  "examNote": "(Tùy chọn) Lưu ý đối chiếu nếu đề gốc trên mạng có đáp án sai/gây tranh cãi"
}
```

### 3.3. `knowledge.js` (`knowledge`)
Mỗi chương/phần kiến thức là một object trong mảng `window.SUBJECT_DATA[subjectId].knowledge`:
```js
{
  id: "chuong-1-lecture-1",            // Khớp với CHAPTER_TO_FILTER trong js/app.js để nút "Luyện câu hỏi phần này" hoạt động
  badge: "Chương I · Lecture 1",
  title: "Tiêu đề phần kiến thức",
  subtitle: "Mô tả ngắn / phân bổ số câu",
  sections: [
    {
      heading: "Tiêu đề mục nhỏ",
      summary: "Đoạn tóm tắt tùy chọn",
      points: ["Ý 1...", "Ý 2..."],
      table: {
        headers: ["Cột 1", "Cột 2"],
        rows: [["Giá trị 1", "Giá trị 2"]]
      },
      code: "! Đoạn lệnh CLI mẫu (có nút Copy sẵn)",
      callout: {
        type: "info",                  // "info" | "tip" | "warning" | "warn" | "important"
        title: "Tiêu đề lưu ý",
        text: "Nội dung bẫy đề thi / ghi chú..."
      }
    }
  ]
}
```

### 3.4. Logic Ma trận đề thi trong `js/app.js`
- `EXAM_MATRIX_SPEC` định nghĩa số câu cần rút ngẫu nhiên không hoàn lại cho từng cặp `(lecture, bloom)`:
  - **Lecture 1 (CLO 1.1):** 3 Nhớ, 5 Hiểu, 0 Vận dụng (8 câu)
  - **Lecture 2 (CLO 1.2):** 2 Nhớ, 4 Hiểu, 3 Vận dụng (9 câu)
  - **Lecture 3 (CLO 1.2):** 2 Nhớ, 3 Hiểu, 3 Vận dụng (8 câu)
  - **Lecture 4 (CLO 1.3):** 2 Nhớ, 4 Hiểu, 3 Vận dụng (9 câu)
  - **Lecture 5 (CLO 1.3):** 2 Nhớ, 3 Hiểu, 3 Vận dụng (8 câu)
  - **Lecture 6 (CLO 1.4):** 3 Nhớ, 5 Hiểu, 0 Vận dụng (8 câu)
  - **Tổng:** 12 Nhớ (24%) + 20 Hiểu (40%) + 18 Vận dụng (36%) = **50 câu / 70 phút** (`MA-TRAN-CHUAN`).
- `CHAPTER_TO_FILTER`: ánh xạ `id` của chương trong `knowledge.js` sang `{ lecture, topic }` khi bấm nút **"Luyện câu hỏi phần này"**.

---

## 4. Quy trình chuẩn (SOP) cho AI khi tiếp quản & cập nhật

### Quy trình A: Thêm môn học mới hoặc nạp dữ liệu vào môn đang trống
1. Tạo thư mục tài liệu gốc cho môn mới ở cấp gốc workspace (ví dụ `D:\o_D\Học\Trac_Nghiem\Trí tuệ nhân tạo\`), tách riêng các thư mục con `Slide/`, `Ma_tran_de_thi/`, `NOTE_CLASS/`, `Đề Thi/`.
2. Nếu là môn hoàn toàn mới (chưa có trong `data/subjects.js`), thêm entry vào `window.APP_SUBJECTS` và thêm thẻ `<script>` vào `index.html` **trước** `<script src="js/app.js"></script>`.
3. Nếu nạp dữ liệu cho môn đã tạo sẵn khung rỗng (`tri-tue-nhan-tao` hoặc `an-toan-thong-tin`), chia thành `knowledge.js` và `questions.js` (hoặc cập nhật trực tiếp `index.js`) đảm bảo `window.SUBJECT_DATA[subjectId]` có đủ `topics`, `sources`, `questions`, `knowledge`.
4. Nếu môn mới có Ma trận đề thi riêng khác `Quản trị mạng`, nâng cấp `EXAM_MATRIX_SPEC` trong `js/app.js` theo từng `subjectId` (ví dụ map `MATRIX_BY_SUBJECT[subjectId]`) thay vì ghi đè ma trận của `Quản trị mạng`.

### Quy trình B: Tổng hợp từ Slide chuẩn & Ma trận đề thi (`Ma_tran_de_thi`)
1. Đọc toàn bộ ảnh `Ma_tran_de_thi.*`, `lecture*.png` và các file `Slide *.pdf` trong thư mục `Ma_tran_de_thi/` của môn đó.
2. Viết lại `knowledge.js` theo đúng cấu trúc Chương/Lecture trong đề cương, giữ lại các bảng đối chiếu và lưu ý thực tế dễ nhầm (ví dụ bảng bẫy đề thi).
3. Rà soát toàn bộ câu hỏi hiện có: sửa lại `topic` nếu bị gán nhầm, gán đúng `lecture` và `bloom` cho từng câu, ghi chú `examNote` nếu phát hiện đáp án đề cũ khác giáo trình.
4. Viết bổ sung câu hỏi từ Slide chuẩn để mọi ô `(lecture, bloom)` trong ma trận đều có số câu dự phòng **lớn hơn hoặc bằng** (khuyến nghị tối thiểu gấp 2 lần) số câu phải bốc.

### Quy trình C: Xử lý ghi âm buổi học trong `NOTE_CLASS` (Voice-to-Text & Chắt lọc)
Khi người dùng bỏ file ghi âm điện thoại (`.m4a`, `.mp3`, `.wav`, `.ogg`…) — có thể kèm ảnh chụp bảng — vào thư mục `NOTE_CLASS/<Buổi hoặc Chương>/`:
1. **Chuẩn bị file âm thanh dài:** Máy người dùng đã cài sẵn `ffmpeg.exe`. Nếu file ghi âm dài (trên 15–20 phút) hoặc dung lượng lớn, dùng `ffmpeg` tách thành các đoạn 10–15 phút vào thư mục tạm (`<AppData>/.../scratch/` — **không** tạo file rác trong workspace chính), ví dụ:
   ```powershell
   ffmpeg -i "input.m4a" -f segment -segment_time 900 -c copy "chunk_%03d.m4a"
   ```
   *(Nếu codec không hỗ trợ `-c copy`, chuyển về `-c:a aac -b:a 96k` hoặc `.mp3`).*
2. **Nghe & đối chiếu đa phương thức:**
   - Dùng công cụ đọc file audio trực tiếp trên từng chunk theo đúng thứ tự thời gian. *(Nếu AI/model ở phiên sau không hỗ trợ đọc file audio trực tiếp, kiểm tra xem máy có cài `whisper` / Python STT hay không hoặc báo thẳng cho người dùng cung cấp transcript trước; **tuyệt đối không** bịa nội dung ghi âm).*
   - Đọc kèm **Slide của chương/buổi tương ứng** và **ảnh chụp bảng** (nếu có) để sửa chính xác 100% thuật ngữ chuyên ngành tiếng Anh/ký hiệu kỹ thuật mà âm thanh có thể bị mờ.
3. **Chắt lọc dữ liệu (KHÔNG chép thô verbatim dài dòng):**
   - Loại bỏ tạp âm, điểm danh, nói lặp, tán gẫu ngoài lề.
   - Rút gọn thành 3 nhóm thông tin giá trị cao:
     1. **Kiến thức trọng tâm trên lớp:** Giải thích bản chất/ví dụ trực quan thầy/cô giảng thêm ngoài slide.
     2. **Giảng viên nhấn mạnh / Khả năng cao ra thi:** Mọi câu kiểu *"chỗ này hay hỏi trắc nghiệm"*, *"coi chừng nhầm A với B"*, *"kỳ trước nhiều bạn sai câu này"*.
     3. **Bài tập mẫu / Ví dụ chữa tại lớp:** Từng bước giải chi tiết.
4. **Cập nhật lên hệ thống:**
   - Đưa phần tóm tắt đã lọc vào mục tương ứng trong `knowledge.js` (nên dùng `callout` loại `warn`/`tip` cho mục *"Giảng viên nhấn mạnh trên lớp"*).
   - Nếu nguồn `NOTE-CLASS` chưa có trong mảng `sources` của môn đó thì thêm vào trước khi gắn `sources: ["NOTE-CLASS"]` cho các câu hỏi mới (nối tiếp từ `q331` trở đi, gán đúng `lecture` và `bloom`).
   - Xóa file chunk tạm ở thư mục tạm sau khi xong.

### Quy trình D: Kiểm thử bắt buộc sau mọi chỉnh sửa
Trước khi báo hoàn thành với người dùng, **BẮT BUỘC** chạy kiểm thử đồng bộ bằng Node VM (không khởi chạy server nền):
1. Đảm bảo toàn bộ tệp dữ liệu và `js/app.js` không có syntax error JS.
2. Kiểm tra toàn bộ `questions`: không có câu hỏi rỗng, không có `correct` vượt chỉ số `options`, không trùng `id`, mọi `topic` đều tồn tại trong `topics`, mọi câu của môn có ma trận đều có đủ `lecture` (`1..6`) và `bloom` (`nho`/`hieu`/`van-dung`), mọi ô ma trận đủ số lượng câu tối thiểu. Lệnh kiểm tra nhanh dữ liệu bằng Node (chạy tại gốc workspace):
   ```powershell
   node -e "const fs=require('fs'),vm=require('vm'),c={window:{SUBJECT_DATA:{}}};['data/subjects.js','data/quan-tri-mang/questions.js','data/quan-tri-mang/knowledge.js','data/tri-tue-nhan-tao/index.js','data/an-toan-thong-tin/index.js'].forEach(f=>vm.runInNewContext(fs.readFileSync(f,'utf8'),c));const q=c.window.SUBJECT_DATA['quan-tri-mang'].questions,t=new Set(c.window.SUBJECT_DATA['quan-tri-mang'].topics.map(x=>x.id));console.log('Total:',q.length,'Empty:',q.filter(x=>!x.question?.trim()).length,'BadCorr:',q.filter(x=>!x.correct?.length||x.correct.some(i=>i<0||i>=x.options.length)).length,'BadTopic:',q.filter(x=>!t.has(x.topic)).length,'Dup:',q.length-new Set(q.map(x=>x.id)).size)"
   ```
3. Chạy `js/app.js` trong Node VM với DOM mock, giả lập chuyển trang (`overview`, `knowledge`, `practice`, `exam`), chạy thử `buildMatrixExam` (`MA-TRAN-CHUAN`) xác minh đủ 50 câu đúng tỷ lệ ma trận, và test chuyển sang các môn trống (`tri-tue-nhan-tao`, `an-toan-thong-tin`) không văng exception.
4. Cập nhật mục **5. Nhật ký xây dựng & cập nhật (Changelog)** ngay bên dưới trong `README.md`.

---

## 5. Nhật ký xây dựng & cập nhật (Changelog)

### Phiên bản 1.0 — Khởi tạo hệ thống & Bộ câu hỏi ban đầu (`Quản trị mạng`)
- Xây dựng ứng dụng web tĩnh không cần server tại [index.html](file:///D:/o_D/Học/Trac_Nghiem/index.html), [styles.css](file:///D:/o_D/Học/Trac_Nghiem/assets/styles.css), [js/app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js) chạy trực tiếp từ file hệ thống.
- Tổ chức cấu trúc đa môn học qua [subjects.js](file:///D:/o_D/Học/Trac_Nghiem/data/subjects.js) với 3 khu vực: `Quản trị mạng`, `Trí tuệ nhân tạo` (trống), `An toàn thông tin` (trống).
- Tổng hợp bộ câu hỏi ban đầu từ các nguồn đề `K52`, `K54-K55`, `WS2012R2`, `108-QTM`, `SLIDE-LAB` (268 câu); rà soát sửa lỗi thiếu nội dung ở `q177`, `q201` và bổ sung 17 ghi chú đối chiếu đáp án (`examNote`).
- Tạo bộ nhận diện icon ([app-icon.png](file:///D:/o_D/Học/Trac_Nghiem/assets/app-icon.png), [app.ico](file:///D:/o_D/Học/Trac_Nghiem/assets/app.ico)) đồng bộ màu với ảnh nền Desktop `D:\My UI\Wallpapers\cozy_pink_room_hd.jpg`.

### Phiên bản 2.0 — Chuẩn hóa theo 4 Chương · 6 Lecture & Ma trận đề thi (`2026-11-18`)
- Đóng gói 11 tệp tài liệu chuẩn chương trình vào thư mục [Ma_tran_de_thi](file:///D:/o_D/Học/Trac_Nghiem/Quản%20trị%20mạng/Ma_tran_de_thi) (`Ma_tran_de_thi.png`, `lecture1.png`–`lecture6.png`, `Slide Bài giảng chương I.pdf`–`IV.pdf`).
- Biên soạn lại toàn bộ [knowledge.js](file:///D:/o_D/Học/Trac_Nghiem/data/quan-tri-mang/knowledge.js) thành 8 phần bám sát 4 Chương / 6 Lecture, bảng phân bổ Ma trận, thuật toán/lệnh Cisco OSPF/RIPv2/VTP/VLAN/NAT, Windows Server 2016 Standard vs Datacenter, AD/GPMC/NTFS/Share/Backup và toàn bộ Chương IV (ATTT, Risk, Session Hijacking, DoS/DDoS, NIDS/HIDS, Firewall 3 mô hình & 7 thuộc tính).
- Chuẩn hóa lại topic cho các câu bị lệch nhóm trong [questions.js](file:///D:/o_D/Học/Trac_Nghiem/data/quan-tri-mang/questions.js), gắn tag `lecture` (`1..6`) và `bloom` (`"nho" | "hieu" | "van-dung"`) cho toàn bộ 268 câu cũ, đồng thời biên soạn bổ sung **62 câu mới** (`q269`–`q330`, nguồn `SLIDE-CHUAN`), nâng tổng số lên **330 câu**.
- Nâng cấp [js/app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js): thêm `EXAM_MATRIX_SPEC`, bộ lọc `Lecture 1–6` trong Luyện tập, hiển thị tag `Lecture` + mức `Nhớ/Hiểu/Vận dụng`, ánh xạ `CHAPTER_TO_FILTER` nối trực tiếp Kiến thức -> Luyện tập theo Lecture, và thêm chế độ thi **`Đề thi chuẩn Ma trận chương trình (50 câu)`** (70 phút) kèm thống kê kết quả theo từng Lecture & mức Bloom.
- Xác minh bằng Node VM: 330 câu sạch (`EMPTY_Q: []`, `BAD_CORR: []`, `MISSING_META: []`, `DUP_IDS: 0`), chế độ thi Ma trận rút đủ 50 câu, toàn bộ view render không lỗi.

### Phiên bản 2.1 — Thiết lập quy trình `NOTE_CLASS` & Tài liệu bàn giao `README.md` (`2026-11-19`)
- Kiểm tra cấu trúc thư mục `NOTE_CLASS` ([Quản trị mạng/NOTE_CLASS](file:///D:/o_D/Học/Trac_Nghiem/Quản%20trị%20mạng/NOTE_CLASS)) và xác nhận công cụ `ffmpeg.exe` sẵn có trên máy để phục vụ cắt/xử lý file ghi âm buổi học dài cho các học kỳ tiếp theo.
- Tạo mới [README.md](file:///D:/o_D/Học/Trac_Nghiem/README.md) đóng vai trò tài liệu kiến trúc + quy trình thao tác chuẩn (SOP A–D) + nhật ký lịch sử cho các phiên AI tiếp theo.

### Phiên bản 2.2 — Tích hợp Gia sư AI (Gemini) & Ghi chú tự động vào Kiến thức chương (`2026-11-19`)
- Tạo mới module [js/ai.js](file:///D:/o_D/Học/Trac_Nghiem/js/ai.js) (`window.StudyAI`) kết nối trực tiếp Gemini API (`generativelanguage.googleapis.com/v1beta`, mặc định `gemini-3.8-flash` / `gemini-3.5-flash-lite` + nút tải danh sách model trực tiếp từ API Key của người dùng).
- Tự động bơm ngữ cảnh câu hỏi (đề bài, lựa chọn sai/đúng, `explanation`, `examNote`) kết hợp nội dung chương/Lecture tương ứng trong `knowledge.js` để giải thích sát giáo trình.
- Tích hợp khung **Hỏi AI câu này** + nút **Chốt vào Kiến thức Chương** (`extractNote` trả JSON `{ title, takeaway, trap }` cho xem trước & chỉnh sửa trước khi lưu vào `bySubject[id].aiNotes`) ngay trong Luyện tập và Thi thử (mặc định khóa Hỏi AI lúc đang làm bài thi cho tới khi Nộp bài, có thể bật trong Cài đặt AI).
- Hiển thị khối **"Lưu ý cá nhân từ Hỏi đáp AI"** bên trong từng chương của tab Tổng hợp kiến thức (kèm nút **Ôn lại câu này** nhảy thẳng về đúng câu trắc nghiệm gốc) và thống kê chủ đề hỏi AI nhiều nhất ở trang Tổng quan.
- Thêm Modal **Cài đặt Gia sư AI (Gemini)** ở thanh bên trái cùng chức năng Xuất `.md` / Xuất `.json` / Nhập `.json` sao lưu ghi chú.
- Xác minh bằng Node VM (`verify_app.js`): luồng `askQuestion`, `extractNote`, lưu vào `localStorage`, hiển thị trong Kiến thức chương, khóa/mở khóa AI khi Thi thử, kiểm tra chống XSS (`renderMarkdownSafe`), và toàn bộ 330 câu hỏi hoạt động không lỗi.

### Phiên bản 2.3 — Giao diện Hồng Pastel & Hỗ trợ Auth Key `AQ.` (`2026-11-21`)
- Cập nhật bảng màu Light & Dark mode trong [styles.css](file:///D:/o_D/Học/Trac_Nghiem/assets/styles.css) và màu nhấn trong [subjects.js](file:///D:/o_D/Học/Trac_Nghiem/data/subjects.js) theo tone **hồng pastel cánh hoa hồng & nắng ấm** dựa trực tiếp trên ảnh nền `D:\My UI\Wallpapers\cozy_pink_room_hd.jpg` (`--bg: #fff6f9`, `--primary: #d95b8c`, `--primary-soft: #fdecf3`, Light & Dark mode dịu mắt).
- Chuyển cơ chế truyền Gemini API Key trong [ai.js](file:///D:/o_D/Học/Trac_Nghiem/js/ai.js) từ query param `?key=` sang header chuẩn `x-goog-api-key` để tương thích đầy đủ với định dạng Auth Key mới (`AQ....`) lẫn key cũ (`AIza...`) khi gọi trực tiếp từ `file:///`.

### Phiên bản 2.4 — Tăng tốc & Streaming trực tiếp cho Gia sư AI (`2026-11-21`)
- Chuyển [ai.js](file:///D:/o_D/Học/Trac_Nghiem/js/ai.js) sang dùng `:streamGenerateContent?alt=sse` để hiện chữ từng phần ngay sau ~1 giây, kết hợp thiết lập `thinkingConfig` mức thấp (`thinkingLevel: 'low'` cho `gemini-3*`, `thinkingBudget: 0` cho `gemini-2.5*`, tự fallback nếu model từ chối) và rút gọn ngữ cảnh chương còn `~2600` ký tự để giảm độ trễ.
- Bổ sung bộ đếm giây trực tiếp, nút **Dừng**, và `AbortController` timeout 30 giây trong [app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js) cùng làm sạch lịch sử hội thoại (`normalizeAlternatingHistory`) tránh gửi 2 lượt `user` liên tiếp khi bấm gửi lại.

### Phiên bản 2.5 — Bộ 10 Đề thi chuẩn Ma trận khác nhau & Rà soát ngân hàng 352 câu (`2026-11-29`)
- Rà soát toàn bộ 330 câu hỏi, sửa các lỗi chính tả nhỏ từ đề gốc (`q056`, `q078`, `q109`, `q114`, `q172`, `q173`, `q183`, `q206`, `q210`, `q234`) không làm thay đổi ID hay đáp án đúng, đồng thời bổ sung **22 câu hỏi chuẩn từ Slide Chương I, II, IV** (`q331`–`q352`) vào các ô ma trận còn mỏng (`L1`, `L3 Vận dụng`, `L6`), nâng tổng ngân hàng môn `Quản trị mạng` lên **352 câu**.
- Tạo mới [matrix-exams.js](file:///D:/o_D/Học/Trac_Nghiem/data/quan-tri-mang/matrix-exams.js) chứa **10 đề thi chuẩn Ma trận cố định (`MA-TRAN-01` – `MA-TRAN-10`)**: mỗi đề đúng 50 câu (12 Nhớ · 20 Hiểu · 18 Vận dụng · L1–L6), rải đều câu hỏi từ tất cả 6 nguồn (`K52`, `K54-K55`, `WS2012R2`, `108-QTM`, `SLIDE-LAB`, `SLIDE-CHUAN`), phủ 291/352 câu duy nhất và độ trùng lặp giữa hai đề bất kỳ tối đa 12/50 câu.
- Cập nhật [index.html](file:///D:/o_D/Học/Trac_Nghiem/index.html) và [app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js): tách mục **Bộ 10 Đề thi chuẩn Ma trận chương trình** riêng ở tab Thi thử (hiển thị phân bổ nguồn, lưu điểm cao nhất/số lượt thi trong `examHistory`, giữ thêm nút tạo đề Ma trận ngẫu nhiên).

### Phiên bản 2.6 — Tài liệu Word tóm tắt kiến thức đi thi (`2026-11-30`)
- Tạo [Tom_tat_kien_thuc_di_thi_QTM.docx](file:///D:/o_D/Học/Trac_Nghiem/Quản%20trị%20mạng/Tom_tat_kien_thuc_di_thi_QTM.docx) gói gọn trong **2 trang A4** (`83` đoạn văn bản thuần) theo định dạng phân cấp dấu trừ (`-`, `--`, `----`) cách dòng thoáng, không bảng, không in đậm, không in nghiêng, không ký tự đặc biệt hay tiêu đề in hoa, tập trung thẳng vào mẹo nhớ nhanh: cổng dịch vụ, tầng OSI & TCP/IP, số bit & lớp IP/Subnet, bảng AD/OSPF/VLAN/NAT, Windows Server/AD/GPO/NTFS/Backup, Bảo mật Chương IV và các câu đề K55/108 hay nhầm.

### Phiên bản 2.7 — Hỗ trợ tạm vô hiệu hóa môn học (`disabled: true`) (`2026-12-02`)
- Thêm cờ `disabled: true` trong [subjects.js](file:///D:/o_D/Học/Trac_Nghiem/data/subjects.js) cho môn `quan-tri-mang` (giữ nguyên toàn bộ dữ liệu trên ổ đĩa để có thể bật lại bất cứ lúc nào).
- Cập nhật [app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js) tự động lọc bỏ các môn `disabled: true` khỏi thanh bên trái và tự chuyển môn mặc định sang môn đang mở tiếp theo (`tri-tue-nhan-tao`) ngay cả khi `localStorage` trước đó đang lưu `quan-tri-mang`.

### Phiên bản 3.0 — Hoàn thiện môn Trí tuệ nhân tạo (CNTT1140 · FIT NEU) & Kiến trúc Đa ma trận (`2026-12-02`)
- Khảo sát và đối chiếu toàn bộ nguồn tài liệu chuẩn CNTT1140: trang chính thức `https://fit.neu.edu.vn/post/tri-tue-nhan-tao-cntt-1140`, toàn bộ 186 trang [slide chính.pdf](file:///D:/o_D/Học/Trac_Nghiem/Trí%20tuệ%20nhân%20tạo/Slide/slide%20chính.pdf) (TS. Lưu Minh Tuấn), 6 ảnh đề cương Lecture 1–6, đề thi K57, K60 (OL1/OL2), `On tap 2.pdf`, `Bai tap.docx` và `De KT tri tue nhan tao.docx`.
- Biên soạn đầy đủ [knowledge.js](file:///D:/o_D/Học/Trac_Nghiem/data/tri-tue-nhan-tao/knowledge.js) gồm **8 phần kiến thức cốt lõi** (Cấu trúc thi máy 40 câu / 60 phút, 6 Chương từ Tổng quan TTNT, Tác tử PEAS, Tìm kiếm KGTT/A*/Nhánh-Cận, Lôgíc mệnh đề/Vương Hạo/Robinson, Biểu diễn & Suy diễn tri thức, Học máy/ANN/Hopfield/Perceptron/Lôgíc mờ/GA/Khai phá dữ liệu, và Bảng công thức giải nhanh).
- Xây dựng ngân hàng [questions.js](file:///D:/o_D/Học/Trac_Nghiem/data/tri-tue-nhan-tao/questions.js) gồm **207 câu hỏi chuẩn xác (`tt001`–`tt207`)** đã kiểm tra toán học/logic tự động: **64 câu chính thức FIT NEU** (`FIT-NEU`), **85 câu lý thuyết & hiểu từ 186 trang Slide chính** (`SLIDE-CHINH`), và **58 câu bài tập/vận dụng tính toán chuẩn đề NEU** (`DE-THI-NEU`), kèm `lectureLabels`, `chapterToFilter`, `matrixSpec` (`40 câu: 12 Nhớ · 16 Hiểu · 12 Vận dụng`), `matrixDurationMin: 60`.
- Tạo bộ **10 Đề thi chuẩn CNTT1140 cố định** trong [matrix-exams.js](file:///D:/o_D/Học/Trac_Nghiem/data/tri-tue-nhan-tao/matrix-exams.js) (`TTNT-DE-01` – `TTNT-DE-10`), mỗi đề đúng 40 câu · 60 phút (12 Nhớ · 16 Hiểu · 12 Vận dụng across 6 Chương), phủ **206/207 câu duy nhất**, độ trùng lặp giữa 2 đề bất kỳ trung bình chỉ `4.8/40` câu (tối đa `9/40`).
- Nâng cấp [app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js) và [ai.js](file:///D:/o_D/Học/Trac_Nghiem/js/ai.js) hỗ trợ cấu hình ma trận, thời lượng thi, nhãn Chương/Lecture, bảng nguồn đề, `chapterToFilter` và bơm ngữ cảnh Gia sư AI (`Chương 1`–`Chương 6`, cap 4500 ký tự) động theo từng môn học; cập nhật [index.html](file:///D:/o_D/Học/Trac_Nghiem/index.html) và [subjects.js](file:///D:/o_D/Học/Trac_Nghiem/data/subjects.js).
- Xác minh bằng Node VM: **476/476 kiểm thử vượt qua** (UI Tổng quan, 8 chương Kiến thức, Luyện tập + bộ lọc 6 chương, toàn bộ 10 đề ma trận 40 câu/60 phút, AI Tutor khớp đúng chương, `Quản trị mạng` giữ trạng thái ẩn).

### Phiên bản 3.1 — Nâng cấp Kiến thức TTNT giải thích bản chất & 7 Hình vẽ tương tác (`2026-12-03`)
- Tạo mới module [js/visuals.js](file:///D:/o_D/Học/Trac_Nghiem/js/visuals.js) (`window.StudyVisuals`, SVG & JS thuần không thư viện ngoài, tương thích cả Light/Dark mode) gồm **7 mô phỏng tương tác** cho các phần bài tập và kiến thức khó của môn Trí tuệ nhân tạo:
  1. `ttnt-agent-peas` (Chương 2): Sơ đồ vòng lặp Tác tử & PEAS bấm được từng khối trên 4 tình huống thực tế (Taxi tự lái, Robot hút bụi, Cờ vua, Cảnh báo bão) + bảng so sánh nâng cấp 5 loại tác tử.
  2. `ttnt-search-sim` (Chương 3): Mô phỏng chạy từng bước **cả 6 giải thuật tìm kiếm** (`BFS`, `DFS`, `Best-First`, `Leo đồi`, `A*`, `Nhánh – Cận`) kèm danh sách `L`, chi phí `g/h/f`, biến `cost`, hiệu ứng cắt nhánh (`f > cost`) trên 2 đồ thị: Đồ thị so sánh 6 thuật toán (`tối ưu = 12`) và Đồ thị mẫu Slide trang 88–93 (`A → D → E → I → B = 19`).
  3. `ttnt-andor-sim` (Chương 3): Đồ thị VÀ/HOẶC tương tác (Bài 3–4 FIT NEU) cho bấm trực tiếp vào đỉnh lá đổi GĐ/KGĐ và xem lan truyền ngược lên gốc `a`.
  4. `ttnt-logic-prover` (Chương 4): Trình chạy từng bước chứng minh tự động **Vương Hạo** (bài đúng FIT NEU & phản ví dụ sai `a ∨ b ⇒ a`) và **Hợp giải Robinson** (phản chứng thêm `¬d` dẫn tới `∅`).
  5. `ttnt-inference-sim` (Chương 5): Mô phỏng **Suy diễn tiến** (Bài 2 FIT NEU) và **Suy diễn lùi** (Bài 3 FIT NEU) theo dõi tập luật `SAT` & `GT`, kèm thanh trượt tính Hệ số tin cậy `CF = MB − MD ∈ [-1; 1]`.
  6. `ttnt-ann-sim` (Chương 6): Mô phỏng 1 Nơ-ron nhân tạo kèm mặt phẳng phân tách tuyến tính 2D (`AND`, `OR`, `NOT`, `XOR`) có thanh trượt trọng số `w1, w2`, ngưỡng `θ` và bảng chân trị cập nhật trực tiếp.
  7. `ttnt-fuzzy-sim` (Chương 6): Phòng thí nghiệm **Tập mờ, Tập mức α & Chỉ số mờ** (mặc định đúng Bài 2 FIT NEU / Slide p.177 cho `ν = 0.55`, `η = 0.59`) + tab phép toán 2 tập mờ chứng minh `A ∪ Ā ≠ U` và `A ∩ Ā ≠ ∅`.
- Biên soạn lại [knowledge.js](file:///D:/o_D/Học/Trac_Nghiem/data/tri-tue-nhan-tao/knowledge.js) theo lối giải thích bản chất dễ hiểu kèm thẻ hướng dẫn từng bước (`sec.steps`), tích hợp vào [index.html](file:///D:/o_D/Học/Trac_Nghiem/index.html), [app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js), [ai.js](file:///D:/o_D/Học/Trac_Nghiem/js/ai.js) và [styles.css](file:///D:/o_D/Học/Trac_Nghiem/assets/styles.css).
- Xác minh bằng Node VM: **68/68 kiểm thử toán học & widget tương tác** + **476/476 kiểm thử ứng dụng** vượt qua (chưa đẩy lên GitHub theo yêu cầu người dùng).

### Phiên bản 4.0 — Hoàn thiện môn Hệ thống thương mại điện tử (TIKT1129 · K66 NEU) & 6 Mô phỏng Tương tác (`2026-12-03`)
- Khảo sát và đối chiếu 100% tài liệu chuẩn **TIKT1129**: Đề cương chi tiết K66 (`https://courses.neu.edu.vn/syllabus/K66/vi/TIKT1129`, QĐ 811/QĐ-ĐHKTQD 29/07/2024), toàn bộ 236 trang Slide chính thức `1132-TMDT-can-ban.pdf` + 9 bài giảng `Bai 1–10`, Đề thi thật NEU `26/11/2021`, tài liệu `HTTMDT-câu-9-13.docx`, Luật Giao dịch điện tử `51/2005/QH11`, Nghị định `52/2013/NĐ-CP`, `130/2018/NĐ-CP`, `43/2011/NĐ-CP` và kiểm toán toàn bộ 5 file ngân hàng DOCX (phát hiện & sửa sạch 6 lỗi sai kinh điển từ file trôi nổi trên mạng).
- Mở rộng [js/visuals.js](file:///D:/o_D/Học/Trac_Nghiem/js/visuals.js) thêm **6 mô phỏng trực quan tương tác** cho 6 chương môn Hệ thống TMĐT:
  1. `tmdt-models-sim` (Chương 1): Khối lập phương 3 chiều số hóa (Efraim Turban) bấm bật/tắt phân loại *Truyền thống / TMĐT một phần / TMĐT thuần túy* & *Brick-and-mortar / Click-and-mortar / Ảo hoàn toàn* + tab 3 giai đoạn `i-Commerce → t-Commerce → c-Business` và ma trận đối tượng `B2B/B2C/C2C/G2C/G2B/C2B`.
  2. `tmdt-payment-sig-sim` (Chương 2): Mô phỏng **Quy trình Ký số & Phong bì số 9 bước** chuẩn Slide Bài 9 (tô màu rõ 4 chiếc chìa khóa `Priv_A`, `Pub_B`, `Priv_B`, `Pub_A`) + tab **Quy trình Thanh toán thẻ trực tuyến 6 bước** qua Clearinghouse (`Authorization` vs `Settlement`).
  3. `tmdt-marketing-sim` (Chương 3): Máy tính chỉ số quảng cáo trực tuyến (`CTR`, `CR`, `CPM`, `CPC`, `CPA`) kéo thanh trượt trực tiếp + tab đối chiếu `AIDA vs AISAS` & `4P → 4C`.
  4. `tmdt-security-sim` (Chương 4): So sánh trực quan luồng dữ liệu thẻ giữa **SSL/TLS** (người bán vẫn xem/lưu được số thẻ) vs **SET** (Visa/MasterCard — người bán KHÔNG thấy số thẻ) + tab tra cứu 5 yêu cầu an ninh & cảnh báo bẫy file DOCX cũ.
  5. `tmdt-web-wp-sim` (Chương 5): Mô phỏng **5 bước cài đặt WordPress trên Localhost (XAMPP)** chuẩn Câu 8 Đề thi 26/11/2021 + bộ chọn 4 phương thức xây dựng hệ thống (`Insourcing / Outsourcing / Leasing / Mua sẵn`) & 4 loại kiểm thử website.
  6. `tmdt-law-sim` (Chương 6): Phòng xử án tình huống Luật GDDT VN (Điều 1, 17, 19 & NĐ 52/2013 về địa điểm/thời điểm gửi nhận email, danh mục loại trừ, Thông báo vs Đăng ký BCT) + bản đồ 5 tổ chức quốc tế (`UNCITRAL`, `OECD`, `WIPO`, `ICANN`, `WTO`).
- Tạo mới [knowledge.js](file:///D:/o_D/Học/Trac_Nghiem/data/he-thong-tmdt/knowledge.js) (8 phần: Đề cương & Ma trận K66, 6 Chương gắn đủ 6 widget tương tác & thẻ `sec.steps`, cùng Bảng tra cứu 3 giây & Nhật ký kiểm toán 6 bẫy file DOCX cũ).
- Xây dựng ngân hàng [questions.js](file:///D:/o_D/Học/Trac_Nghiem/data/he-thong-tmdt/questions.js) gồm **226 câu hỏi chuẩn xác (`tm001`–`tm226`)** đã trộn đều đáp án A/B/C/D (`59/64/49/54`), đính kèm `examNote` cảnh báo các câu có bẫy file DOCX cũ hoặc câu Đề thi thật 26/11/2021.
- Tạo bộ **10 Đề thi chuẩn Ma trận K66 cố định** trong [matrix-exams.js](file:///D:/o_D/Học/Trac_Nghiem/data/he-thong-tmdt/matrix-exams.js) (`TMDT-DE-01` – `TMDT-DE-10`), mỗi đề đúng **50 câu · 45 phút** (`12 Nhớ · 18 Hiểu · 20 Vận dụng` phân bổ chuẩn 6 chương: `10 / 10 / 8 / 8 / 6 / 8`), phủ **100% (226/226 câu)** ngân hàng với độ trùng lặp trung bình chỉ `7.7/50` câu.
- Tích hợp vào [subjects.js](file:///D:/o_D/Học/Trac_Nghiem/data/subjects.js) (giữ nguyên `Trí tuệ nhân tạo` đang mở và `Quản trị mạng` ở trạng thái `disabled: true`), [index.html](file:///D:/o_D/Học/Trac_Nghiem/index.html) và [app.js](file:///D:/o_D/Học/Trac_Nghiem/js/app.js).
- Xác minh bằng Node VM: toàn bộ kiểm thử **Hệ thống TMĐT** + **68/68 kiểm thử Visuals TTNT** + **476/476 kiểm thử ứng dụng TTNT** đều vượt qua 100% (giữ tại máy cục bộ, chưa đẩy lên GitHub theo yêu cầu người dùng).

### Phiên bản 4.1 — Cân bằng độ dài đáp án A/B/C/D môn Hệ thống TMĐT (`2026-12-09`)
- Rà soát và viết lại cân bằng độ dài cho toàn bộ **158 câu hỏi bị lệch độ dài** trong [questions.js](file:///D:/o_D/Học/Trac_Nghiem/data/he-thong-tmdt/questions.js) (giữ nguyên 100% ID `tm001`–`tm226`, chỉ số `correct`, giải thích và tính chính xác học thuật/pháp lý):
  - Tỷ lệ đáp án đúng dài nhất giảm từ **73,0% (166/226)** xuống **23,9% (54/226)** (đúng chuẩn ngẫu nhiên 25% của trắc nghiệm 4 lựa chọn).
  - Tỷ lệ đáp án đúng ngắn nhất tăng từ **7,5% (17/226)** lên **26,5% (60/226)**.
  - Tỷ lệ độ dài trung bình (`đáp án đúng / trung bình 3 nhiễu`) giảm từ **1,71x** về đúng **0,997x**; số câu lệch độ dài còn **0/226**.
- Xác minh bằng Node VM: **2.606/2.606** kiểm thử Hệ thống TMĐT + **68/68** Visuals + **476/476** ứng dụng vượt qua hoàn toàn.

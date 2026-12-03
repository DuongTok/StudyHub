window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA['quan-tri-mang'] = window.SUBJECT_DATA['quan-tri-mang'] || {};
// Audited & tagged against official 4-chapter / 6-lecture syllabus & Ma_tran_de_thi
window.SUBJECT_DATA['quan-tri-mang'].topics = [
  {
    "id": "network-basics",
    "name": "Mạng căn bản & OSI/TCP-IP",
    "short": "Mạng căn bản"
  },
  {
    "id": "ip-subnetting",
    "name": "Địa chỉ IP, Subnet & IPv6",
    "short": "IP & Subnet"
  },
  {
    "id": "cisco-routing",
    "name": "Cisco IOS, Định tuyến & Labs",
    "short": "Cisco & Labs"
  },
  {
    "id": "snmp-management",
    "name": "Tổng quan QTM, FCAPS & SNMP",
    "short": "FCAPS & SNMP"
  },
  {
    "id": "dns-dhcp-services",
    "name": "Dịch vụ DNS, DHCP, Mail & FTP",
    "short": "DNS, DHCP & Mail"
  },
  {
    "id": "ad-ws2012",
    "name": "Windows Server 2012 R2 & AD",
    "short": "Win Server & AD"
  },
  {
    "id": "disk-file-print",
    "name": "Quản lý Đĩa, File NTFS & Máy in",
    "short": "Đĩa, File & In ấn"
  },
  {
    "id": "policy-security",
    "name": "GPO, Chính sách, Bảo mật & Hyper-V",
    "short": "GPO, Security & Hyper-V"
  }
];

window.SUBJECT_DATA['quan-tri-mang'].sources = [
  {
    "id": "K52",
    "name": "Đề kiểm tra K52 (30 câu)",
    "desc": "Trọn bộ 30 câu hỏi Đề K52 (mã 132/209/357/485/570/628) kèm đáp án chuẩn giáo trình.",
    "durationMin": 45
  },
  {
    "id": "K54-K55",
    "name": "Đề thi K54 & K55 (NEU)",
    "desc": "Các câu hỏi trích xuất từ đề thi K54 (ảnh 0–4.jpg) và K55 mã đề 5 kèm chú thích rà soát đáp án.",
    "durationMin": 50
  },
  {
    "id": "WS2012R2",
    "name": "Ngân hàng Windows Server 2012 R2",
    "desc": "90 câu hỏi chuyên sâu Windows Server 2012 R2, AD, Hyper-V, GPO, Đĩa & In ấn (gồm câu chọn nhiều đáp án).",
    "durationMin": 90
  },
  {
    "id": "108-QTM",
    "name": "108 câu Trắc nghiệm Mạng & Cisco",
    "desc": "Bộ 108 câu hỏi ôn tập mạng máy tính, chia subnet, mô hình OSI/TCP-IP & giao thức.",
    "durationMin": 90
  },
  {
    "id": "SLIDE-LAB",
    "name": "Ôn tập Slide Chương 1–4 & Lab",
    "desc": "20 câu hỏi trọng tâm tổng hợp từ Slide Chương 1, 2, 3, 4 (Firewall/ACL/IDS-IPS) & 7 bài Lab Packet Tracer.",
    "durationMin": 25
  },
  {
    "id": "SLIDE-CHUAN",
    "name": "Slide Bài giảng 4 Chương & Ma trận chuẩn",
    "badge": "Slide chuẩn"
  }
];

window.SUBJECT_DATA['quan-tri-mang'].questions = [
  {
    "id": "q001",
    "question": "Khi lược sử của 1 NSD bị hỏng, không đăng nhập được, cần thực hiện thao tác gì",
    "options": [
      "Đặt quyền chỉ đọc cho thư mục chứa lược sử của NSD",
      "Xóa lược sử cũ của NSD",
      "Thay đổi tên file NTUser.man thành file ntuser.dat",
      "Thay đổi tên file NTUser.dat thành file ntuser.man"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K52"
    ],
    "explanation": "Khi User Profile bị hỏng (corrupted) không đăng nhập được, cần xóa (hoặc đổi tên/sao lưu) thư mục profile cũ để Windows tạo lại profile mới sạch khi đăng nhập lại. Đổi ntuser.dat -> ntuser.man chỉ tạo Mandatory profile chứ không sửa file hỏng.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q002",
    "question": "Trong cơ chế Poll, khởi phát phiên truyền thông là:",
    "options": [
      "MNS",
      "Manager",
      "Device",
      "Agent"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "snmp-management",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Trong cơ chế Poll (hỏi vòng), Manager (NMS) chủ động gửi yêu cầu (GetRequest/GetNextRequest) để hỏi thông tin từ Agent/Device.",
    "lecture": 1,
    "bloom": "nho"
  },
  {
    "id": "q003",
    "question": "Group policy dùng để",
    "options": [
      "Ấn định quyền hạn User",
      "Thiết lập kịch bản logon",
      "Triển khai phần mềm ứng dụng cho Client",
      "Tất cả"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Group Policy (GPO) hỗ trợ cả 3 tác vụ: ấn định quyền hạn người dùng, thiết lập kịch bản (Logon/Logoff/Startup/Shutdown scripts), và triển khai phần mềm (.msi) cho Client.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q004",
    "question": "DHCPACK, đây là gói tin nhằm giúp",
    "options": [
      "DHCP server xác nhận thông tin áp dụng cho client",
      "DHCP server đề nghị danh sách các IP cho thuê đến client",
      "Client thỉnh cầu đến DHCP server",
      "Client xác nhận đề nghị đến DHCP server"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Trong quy trình DHCP (DORA): Discover -> Offer -> Request -> Ack. Gói DHCPACK do DHCP Server gửi để xác nhận chính thức cấu hình IP và thời hạn thuê cho Client.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q005",
    "question": "Khi nào quyền của file hoặc thư mục không thay đổi",
    "options": [
      "Di chuyển từ một phân vùng NTFS sang phân vùng Non NTFS",
      "Di chuyển từ một phân vùng NTFS sang phân vùng NTFS khác",
      "Di chuyển trong một phân vùng NTFS",
      "Di chuyển từ một phân vùng Non NTFS sang phân vùng NTFS"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52"
    ],
    "explanation": "Khi di chuyển (Move) tệp/thư mục trong CÙNG một phân vùng NTFS, hệ thống chỉ cập nhật con trỏ bảng MFT nên giữ nguyên quyền NTFS cũ. Di chuyển khác phân vùng hoặc copy sẽ kế thừa quyền thư mục đích.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q006",
    "question": "Thông tin người dùng được quản lý bởi dịch vụ Active Directory và được lưu trữ trên Domain Controller với tập tin là:",
    "options": [
      "NTDS.DAT",
      "NTDS.DIT",
      "NTDS.EXE",
      "NTDS.TXT"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K52"
    ],
    "explanation": "Cơ sở dữ liệu Active Directory lưu thông tin đối tượng (User, Computer, Group...) trong tệp NTDS.DIT (mặc định tại %SystemRoot%\\Ntds\\ntds.dit) trên Domain Controller.",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q007",
    "question": "Một thư mục Dir1 được chia sẻ cho NSD u01 với quyền full-control. NSD u01 chỉ có quyền đọc với thư mục Dir1 theo quyền NTFS. Quyền thực sự của u01 trên Dir1 là quyền gì:",
    "options": [
      "Read",
      "Full Control",
      "Modify",
      "Write"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Khi kết hợp quyền Share và quyền NTFS (truy cập qua mạng), quyền hiệu lực là giao (mức hạn chế nhất) của hai tập quyền: min(Full Control, Read) = Read.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q008",
    "question": "DHCPREQUEST, đây là thông điệp trao đổi giữa DHCP Client và DHCP Server. Thông điệp này nằm ở bước thứ mấy trong quy trình",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K52"
    ],
    "explanation": "Quy trình DHCP gồm 4 bước (DORA): 1. DHCPDISCOVER -> 2. DHCPOFFER -> 3. DHCPREQUEST -> 4. DHCPACK. Do đó DHCPREQUEST nằm ở bước thứ 3.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q009",
    "question": "User đăng nhập bằng cách gõ tên đăng nhập và password. Windows 2003 kiểm chứng thông tin về user. Nếu đăng nhập vào domain-Windows 2003 kiểm chứng thông tin trên một:",
    "options": [
      "Local Security Database",
      "Stand Alone Server",
      "Workstation",
      "Domain Controller"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K52"
    ],
    "explanation": "Khi đăng nhập vào Domain, Windows xác thực tài khoản thông qua Domain Controller (dịch vụ KDC/Kerberos trên AD). Đăng nhập máy cục bộ mới dùng Local Security Database (SAM).",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q010",
    "question": "NSD u01 thuộc về hai nhóm g1 và g2. Nhóm g2 có quyền full control trên file f1. Nhóm g1 bị từ chối quyền write trên file f1. Quyền thực tế trên f1 của u01 là gì:",
    "options": [
      "Read/Write",
      "Read/Write/Execute",
      "Read/Execute",
      "Full Control"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Quyền NTFS có tính tích lũy nhưng Deny luôn thắng Allow. u01 có Full Control từ g2, bị Deny Write từ g1 -> còn lại Read & Execute.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q011",
    "question": "Để kiểm tra dịch vụ DNS ta sử dụng lệnh nào?",
    "options": [
      "tracert",
      "ipconfig",
      "telnet",
      "nslookup"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Lệnh nslookup (Name Server Lookup) dùng để kiểm tra và truy vấn phân giải tên miền trên DNS Server.",
    "lecture": 3,
    "bloom": "van-dung"
  },
  {
    "id": "q012",
    "question": "Thứ tự thực thi các GPOs trong cấu trúc của Active Directory",
    "options": [
      "Site, Domain, OU",
      "Domain, Site, OU",
      "OU, Domain, Site",
      "Domain, OU, Site"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng (Chương 3 - Chính sách nhóm), thứ tự thực thi GPO chuẩn là L-S-D-O-U: Local -> Site -> Domain -> OU (mức sau ghi đè mức trước nếu xung đột).",
    "examNote": "Lưu ý: Đáp án photo đề K55 câu 22 từng đánh dấu nhầm 'Domain, OU, Site', nhưng slide chính thức Chương 3 khẳng định thứ tự đúng là Local → Site → Domain → OU.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q013",
    "question": "Đáp án nào ĐÚNG khi so sánh giữa System Policy và Group Policy",
    "options": [
      "Chính sách nhóm chứa tất cả các chức năng của chính sách hệ thống",
      "Chính sách hệ thống được áp dụng nhiều hơn chính sách nhóm",
      "Chính sách hệ thống chứa tất cả các chức năng của chính sách nhóm",
      "Đáp án A và C"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K52"
    ],
    "explanation": "Group Policy kế thừa toàn bộ chức năng của System Policy (NT 4.0) và mở rộng thêm rất nhiều cấu hình cho AD (Software Installation, Scripts, Folder Redirection...).",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q014",
    "question": "Hệ điều hành Windows Server 2003 mặc định hỗ trợ cài đặt:",
    "options": [
      "IIS 5.0",
      "IIS 7.0",
      "IIS 6.0",
      "IIS 4.0"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K52"
    ],
    "explanation": "Windows Server 2003 tích hợp sẵn IIS 6.0 (Win2000 là IIS 5.0; Win2008 là IIS 7.0; Win2012 là IIS 8.0/8.5).",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q015",
    "question": "Bản ghi nào cho biết Mail server",
    "options": [
      "MX",
      "SOA",
      "CNAME",
      "NS"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K52"
    ],
    "explanation": "Bản ghi MX (Mail Exchanger) trong DNS dùng để chỉ định Mail Server tiếp nhận email cho tên miền.",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q016",
    "question": "Để giải nén một file đã được nén bằng NTFS, cần",
    "options": [
      "Sử dụng chương trình giải nén",
      "Khi mở file, hệ thống tự động giải nén",
      "Nhấn chuột phải vào file, chọn Un Compress",
      "Không có lựa chọn nào đúng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Trong Windows NTFS, nén/giải nén thuộc tính NTFS thực hiện qua Properties -> Advanced (bỏ chọn Compress) hoặc menu chuột phải/lệnh compact, không dùng phần mềm nén ngoài; mở file chỉ giải nén tạm trên RAM.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q017",
    "question": "Quyền nào trong các quyền sau đây cho phép thực hiện nội dung của file",
    "options": [
      "Modify",
      "Không có câu trả lời đúng",
      "Read/Execute",
      "Read/Write"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Quyền Read & Execute cho phép xem nội dung và thực thi (chạy) các tệp chương trình/script.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q018",
    "question": "DFS viết tắt cho…",
    "options": [
      "Datashare File System",
      "Domain File Share",
      "Domain Full Share",
      "Distributed File System"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52"
    ],
    "explanation": "DFS là viết tắt của Distributed File System (Hệ thống tệp phân tán), giúp gom nhiều thư mục chia sẻ ở các server khác nhau vào một không gian tên thống nhất.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q019",
    "question": "Để thay đổi chính sách về mật khẩu trên miền ta sử dụng công cụ nào trong Administrative Tools",
    "options": [
      "Computer Management",
      "Domain Controller Security Policy",
      "Active Directory Users and Computers",
      "Domain Security Policy"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K52"
    ],
    "explanation": "Chính sách mật khẩu (Password Policy) của toàn miền nằm trong Default Domain Policy, chỉnh sửa qua Domain Security Policy (không phải Domain Controller Security Policy).",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q020",
    "question": "Nếu đĩa định dạng là NTFS thì trong hộp thoại Properties sẽ có thêm một Tab gì so với hộp thoại Properties nếu ổ đĩa định dạng là FAT:",
    "options": [
      "Tab Sharing",
      "Tab Port",
      "Tab Security",
      "Tab General"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Ổ đĩa định dạng NTFS hỗ trợ phân quyền chi tiết nên có thêm tab Security trong hộp thoại Properties (FAT/FAT32 không có).",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q021",
    "question": "Để làm cho các thay đổi về môi trường không tác động lên lược sử mạng, cần làm thao tác gì:",
    "options": [
      "Đặt quyền chỉ đọc cho thư mục chứa lược sử của NSD",
      "Thay đổi tên file ntuser.dat thành file ntuser.man",
      "Thay đổi tên file ntuser.man thành file ntuser.dat",
      "Xóa lược sử cũ của NSD"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K52"
    ],
    "explanation": "Đổi tên tập tin hồ sơ người dùng từ ntuser.dat thành ntuser.man biến Roaming Profile thành Mandatory Profile (chỉ đọc), mọi thay đổi môi trường của user sẽ không lưu lại sau khi đăng xuất.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q022",
    "question": "Chức năng của Active Directory",
    "options": [
      "Lưu trữ các thông tin người dùng và máy tính",
      "Đóng vai trò chứng thực (Authentication server) và quản lý đăng nhập (Logon server). Duy trì bản chỉ mục (Index) giúp cho quá trình tìm kiếm tài nguyên mạng nhanh hơn",
      "Cho phép tạo ra nhiều tài khoản người dùng với mức độ quyền khác nhau. Chia nhỏ domain thành nhiều subdomain hay OU (Organizational Unit)",
      "Cả 3 đáp án trên"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K52"
    ],
    "explanation": "Active Directory thực hiện cả 3 chức năng: lưu trữ thông tin đối tượng, đóng vai trò Authentication/Logon server + duy trì chỉ mục tìm kiếm, và phân cấp quản trị bằng Domain/Subdomain/OU.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q023",
    "question": "Chọn đáp án sai khi nói về quyền NTFS:",
    "options": [
      "Quyền thư mục NTFS trội hơn quyền file NTFS",
      "User có nhiều loại quyền.",
      "Quyền được tích lũy",
      "Quyền từ chối trội hơn các quyền khác."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Trong NTFS, quyền trên TẬP TIN (File) trội hơn/ghi đè quyền trên THƯ MỤC (Folder) chứa nó — không phải ngược lại.",
    "examNote": "Lưu ý: Đáp án photo K55 câu 6 có sự nhầm lẫn đánh dấu D, nhưng slide Quản trị File khẳng định: 'Quyền file NTFS trội hơn quyền thư mục NTFS'.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q024",
    "question": "Khi 1 file nén được copy từ 1 phân chương đến 1 thư mục nén trên 1 phân chương khác thì:",
    "options": [
      "Phải giải nén, copy trong trạng thái không nén, sau đó lại nén lại.",
      "Copy trong trạng thái nén, sau đó giải nén",
      "Copy trong trạng thái nén",
      "Phải giải nén, copy trong trạng thái không nén"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52"
    ],
    "explanation": "Theo nguyên tắc NTFS Compression: khi copy tệp nén sang một thư mục ở phân vùng NTFS khác, hệ thống giải nén tệp để truyền ở trạng thái không nén, sau đó nén lại theo thuộc tính của thư mục đích.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q025",
    "question": "Một Cơ sở đào tạo có 100 sinh viên và 20 giáo viên. Các giáo viên được in trên 2 máy in HP01 và HP02 thuộc 2 máy tính khác nhau trong domain của cơ sở. Sinh viên chỉ được sử dụng máy in HP02. Chiến lược phân nhóm nào sau đây là hợp lý",
    "options": [
      "Tạo 2 nhóm cục bộ LG1 và LG2. Gán quyền sử dụng HP01 và HP02 cho LG1, HP02 cho LG2. Thêm các giáo viên vào LG1, các sinh viên vào LG2",
      "Tạo 2 nhóm cục bộ LG1 và LG2 và hai nhóm toàn thể GG1 và GG2. Gán quyền sử dụng HP01 cho LG1, HP02 cho LG2. Thêm các giáo viên vào GG1, các sinh viên vào GG2. Đưa GG1 thành thành viên của HP01 và HP02, GG2 là thành viên của HP02.",
      "Tạo 2 nhóm cục bộ LG1 và LG2. Gán quyền sử dụng HP01 cho LG1, HP02 cho LG2. Thêm các giáo viên vào LG1 và LG2, các sinh viên vào LG2",
      "Tạo 2 nhóm cục bộ LG1 và LG2 và hai nhóm toàn thể GG1 và GG2. Gán quyền sử dụng HP01 và HP02 cho LG1, HP02 cho LG2. Thêm các giáo viên vào GG1, các sinh viên vào GG2. Đưa GG1 thành thành viên của LG01, GG2 là thành viên của LG02."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52"
    ],
    "explanation": "Theo chiến lược chuẩn Microsoft AGDLP (Account -> Global Group -> Domain Local Group -> Permission): đưa user vào Global Group (GG1, GG2), cấp quyền tài nguyên cho Domain Local Group (LG1, LG2), rồi lồng GG vào LG.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q026",
    "question": "Loại backup nào sau đây có thể được thực hiện qua mạng",
    "options": [
      "Trạng thái hệ thống",
      "Các tệp và thư mục",
      "Full Backup",
      "Không"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52"
    ],
    "explanation": "Với Windows Backup (Server 2003), sao lưu 'Files and Folders' có thể thực hiện qua mạng, còn System State chỉ backup cục bộ.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q027",
    "question": "Giả sử ổ đĩa C: đã được định dạng với hệ thống tệp tin FAT, cần sử dụng lệnh nào dưới đây để chuyển đổi ổ này sang hệ thống tệp tin NTFS?",
    "options": [
      "convert C: /fs:ntfs",
      "convert C: /fat:ntfs",
      "convetr C: /ntfs:fat",
      "convert C: /ntfs:fs"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K52"
    ],
    "explanation": "Cú pháp chuẩn trong Windows để chuyển phân vùng FAT/FAT32 sang NTFS không mất dữ liệu là: convert <ổ_đĩa>: /fs:ntfs.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q028",
    "question": "Loại nhóm nào không dùng để gán quyền cho tài nguyên:",
    "options": [
      "Nhóm cục bộ miền",
      "Nhóm phân phối",
      "Nhóm toàn thể",
      "Nhóm an ninh"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Trong AD có 2 loại nhóm: Security Group (dùng gán quyền & gửi mail) và Distribution Group (Nhóm phân phối — chỉ dùng cho email, KHÔNG dùng để gán quyền cho tài nguyên).",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q029",
    "question": "Trong giao thức quản trị mạng đơn giản SNMP, chọn mô tả đúng cho phương thức Trap:",
    "options": [
      "Agent gửi Trap đến Manager để trả lời khi nhận được SetRequest từ Manager",
      "Manager gửi Trap đến Agent để thiết lập giá trị cho Object nào đó trong Agent",
      "Agent tự động gửi Trap đến Manager khi có một sự kiện xảy ra ở Object nào đó trong Agent",
      "Manager gửi Trap đến Agent để yêu cầu cung cấp thông tin"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "snmp-management",
    "sources": [
      "K52",
      "K54-K55"
    ],
    "explanation": "Trong SNMP, Trap là cơ chế Agent tự động gửi thông báo (Alert) về Manager khi có sự kiện bất thường/ngưỡng xảy ra mà không cần Manager hỏi trước (cổng UDP 162).",
    "lecture": 1,
    "bloom": "hieu"
  },
  {
    "id": "q030",
    "question": "Hãy xác định 1 thành phần dưới đây không phải là thành phần trong cấu trúc logic của Active Directory",
    "options": [
      "Tree",
      "Forest",
      "Site",
      "Domain"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K52"
    ],
    "explanation": "Site (cùng với Domain Controller) thuộc cấu trúc VẬT LÝ của Active Directory (liên quan vị trí địa lý/mạng IP), không phải cấu trúc logic (Domain, Tree, Forest, OU, Schema, Partition).",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q031",
    "question": "Có thể sử dụng vi xử lý nào dưới đây để cài đặt Windows Server 2012 R2?",
    "options": [
      "Chỉ có vi xử lý 32-bit",
      "Chỉ có vi xử lý 64-bit",
      "Vi xử lý 32-bit hoặc vi xử lý 64-bit",
      "Vi xử lý 64-bit hoặc vi xử lý Itanium"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Chỉ có vi xử lý 64-bit.",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q032",
    "question": "Giải pháp nâng cấp lên Windows Server 2012 R2 nào sau đây có thể thực hiện được?",
    "options": [
      "Từ Windows Server 2003 Standard lên Windows Server 2012 R2 Standard",
      "Từ Windows Server 2008 Standard lên Windows Server 2012 R2 Standard",
      "Từ Windows Server 2008 32-bit lên Windows Server 2012 R2 64-bit",
      "Từ Windows 7 Ultimate lên Windows Server 2012 R2 Essentials"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Từ Windows Server 2008 Standard lên Windows Server 2012 R2 Standard.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q033",
    "question": "Để chuyển Windows Server 2012 R2 từ chế độ Server Core sang Minimal Server Interface, bạn phải cài đặt feature nào?",
    "options": [
      "Graphical Management Tools and Infrastructure",
      "Server Graphical Shell",
      "Windows PowerShell",
      "Microsoft Management Console"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Trong Windows Server 2012 R2, Server Core giảm bề mặt tấn công và có thể chuyển qua lại với GUI/Minimal Server Interface (chỉ cài Graphical Management Tools and Infrastructure) qua WinSxS mà không cần cài lại OS. Đáp án: Graphical Management Tools and Infrastructure.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q034",
    "question": "Cho biết tên của thư mục mà Windows sử dụng để lưu toàn bộ các thành phần cần thiết liên quan đến việc cài đặt các chức năng của hệ điều hành sau này?",
    "options": [
      "Windows",
      "System32",
      "bin",
      "WinSxS"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: WinSxS.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q035",
    "question": "Các lý do để sử dụng chế độ Server Core (có thể chọn nhiều đáp án)?",
    "options": [
      "Có thể chuyển server từ chế độ Server Core sang chế độ GUI mà không phải cài đặt lại hệ điều hành",
      "Tập lệnh của Windows PowerShell 4.0 trong Windows Server 2012 R2 nhiều hơn gấp 10 lần so với Windows PowerShell 2.0",
      "Bản Server Manager mới trong Windows Server 2012 R2 giúp việc quản trị từ xa dễ dàng hơn",
      "Giá bản quyền của Windows Server 2012 R2 Server Core thấp hơn đáng kể so với bản GUI"
    ],
    "correct": [
      0,
      2
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Trong Windows Server 2012 R2, Server Core giảm bề mặt tấn công và có thể chuyển qua lại với GUI/Minimal Server Interface (chỉ cài Graphical Management Tools and Infrastructure) qua WinSxS mà không cần cài lại OS. Đáp án: Có thể chuyển server từ chế độ Server Core sang chế độ GUI mà không phải cài đặt lại hệ điều hành; Bản Server Manager mới trong Windows Server 2012 R2 giúp việc quản trị từ xa dễ dàng hơn.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q036",
    "question": "Để chuyển từ giao diện đồ họa (GUI) sang giao diện dòng lệnh (Server Core) cần gỡ bỏ các thiết lập nào? (chọn nhiều đáp án)",
    "options": [
      "Windows Management Instrumentation (WMI)",
      "Graphical Management Tools and Infrastructure",
      "Desktop Experience",
      "Server Graphical Shell"
    ],
    "correct": [
      1,
      3
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Trong Windows Server 2012 R2, Server Core giảm bề mặt tấn công và có thể chuyển qua lại với GUI/Minimal Server Interface (chỉ cài Graphical Management Tools and Infrastructure) qua WinSxS mà không cần cài lại OS. Đáp án: Graphical Management Tools and Infrastructure; Server Graphical Shell.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q037",
    "question": "Kiểu cấu hình gộp cạc mạng nào sau đây, vừa cung cấp khả năng chịu lỗi, vừa tăng băng thông cho hệ thống?",
    "options": [
      "Hyper-V live migration",
      "Switch Independent Mode",
      "Switch Dependent Mode",
      "Link Aggregation Control Protocol"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Switch Independent Mode.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q038",
    "question": "Để kết nối (join) một máy tính vào domain, sử dụng lệnh của chương trình nào sau đây?",
    "options": [
      "Net.exe",
      "Netsh.exe",
      "Netdom.exe",
      "Ipconfig.exe"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Netdom.exe.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q039",
    "question": "Câu nào sau đây nói không đúng về Server Manager?",
    "options": [
      "Server Manager có thể cùng một lúc cài đặt nhiều chức năng cho nhiều server",
      "Server Manager có thể cài đặt các chức năng vào các đĩa cứng ảo (VHD – Virtual Hard Disk) ngay cả khi máy ảo (VM – Virtual Machine) đang tắt",
      "Server Manager có thể cài đặt nhiều chức năng (role và feature) cùng lúc",
      "Server Manager có thể cài đặt các chức năng cho mọi máy Windows Server 2012 trên mạng"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Server Manager có thể cùng một lúc cài đặt nhiều chức năng cho nhiều server.",
    "examNote": "Bẫy dịch ngược từ đề Microsoft 70-410: Cả file 'câu hỏi trắc nghiệm QTM.docx' lẫn đáp án photo K55 câu 36 đều đánh dấu phương án A ('cùng một lúc cài đặt nhiều chức năng cho nhiều server'). Thực tế kỹ thuật, Server Manager 2012 R2 CÓ làm được A, B, C; phát biểu không đúng thực ra là D ('cho mọi máy Windows Server 2012 trên mạng' — vì phải thêm server vào pool và bật quản trị từ xa). Khi thi NEU chú ý đối chiếu kỹ ngữ cảnh đề.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q040",
    "question": "Những thao tác nào sau đây không thể thực hiện được với một dịch vụ (service) trong Server Manager?",
    "options": [
      "Tắt một dịch vụ đang chạy (Stop)",
      "Chạy một dịch vụ (Start)",
      "Vô hiệu một dịch vụ (Disable)",
      "Cấu hình để một dịch vụ tự chạy khi máy tính khởi động"
    ],
    "correct": [
      2,
      3
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Vô hiệu một dịch vụ (Disable); Cấu hình để một dịch vụ tự chạy khi máy tính khởi động.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q041",
    "question": "Các phát biểu nào sau đây nói đúng về volume kiểu striped? (chọn tất cả các khả năng)",
    "options": [
      "Volume kiểu striped giúp nâng cao hiệu xuất xử lý so với volume kiểu simple.",
      "Volume kiểu striped có khả năng chịu lỗi tốt hơn volume kiểu simple.",
      "Sau khi được tạo, bạn vẫn có thể mở rộng volume kiểu striped.",
      "Nếu một trong các đĩa cứng thuộc volume bị hư, toàn bộ dữ liệu sẽ bị mất."
    ],
    "correct": [
      0,
      3
    ],
    "type": "multi",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo quản lý đĩa Windows Server 2012 R2: Striped (RAID-0) tăng hiệu năng nhưng không chịu lỗi và không mở rộng được; Mirrored (RAID-1) và RAID-5 có khả năng chịu lỗi. Đáp án: Volume kiểu striped giúp nâng cao hiệu xuất xử lý so với volume kiểu simple.; Nếu một trong các đĩa cứng thuộc volume bị hư, toàn bộ dữ liệu sẽ bị mất..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q042",
    "question": "Các phát biểu nào sau đây mô tả đúng nhất về các yêu cầu khi muốn mở rộng một volume trên đĩa kiểu dynamic? (chọn tất cả các khả năng).",
    "options": [
      "Nếu bạn muốn mở rộng một volume kiểu simple, và sau khi mở rộng nó vẫn thuộc kiểu simple, thì bạn chỉ có thể sử dụng không gian đĩa còn trống trên cùng một đĩa cứng vật lý.",
      "Trước khi bạn có thể mở rộng một volume kiểu simple hoặc spanned, volume đó phải được định dạng theo một hệ thống quản lý tập tin (file system) cụ thể.",
      "Trước khi bạn có thể mở rộng một volume kiểu simple hoặc spanned, volume đó phải được định dạng theo FAT hoặc FAT32.",
      "Bạn có thể mở rộng một volume kiểu simple sang các đĩa cứng khác, miễn là volume đó không phải là system volume hoặc boot volume."
    ],
    "correct": [
      0,
      3
    ],
    "type": "multi",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo quản lý đĩa Windows Server 2012 R2: Striped (RAID-0) tăng hiệu năng nhưng không chịu lỗi và không mở rộng được; Mirrored (RAID-1) và RAID-5 có khả năng chịu lỗi. Đáp án: Nếu bạn muốn mở rộng một volume kiểu simple, và sau khi mở rộng nó vẫn thuộc kiểu simple, thì bạn chỉ có thể sử dụng không gian đĩa còn trống trên cùng một đĩa cứng vật lý.; Bạn có thể mở rộng một volume kiểu simple sang các đĩa cứng khác, miễn là volume đó không phải là system volume hoặc boot volume..",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q043",
    "question": "Kiểu volume nào sau đây được Windows Server 2012 R2 hỗ trợ và có khả năng chịu lỗi? (chọn tất cả các khả năng).",
    "options": [
      "Striped",
      "Spanned",
      "Mirrored",
      "RAID-5"
    ],
    "correct": [
      2,
      3
    ],
    "type": "multi",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Mirrored; RAID-5.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q044",
    "question": "Khay chứa đĩa cứng dựa trên công nghệ JBOD có thể sử dụng để thay thế cho các công nghệ lưu trữ nào sau đây?",
    "options": [
      "SAN",
      "SCSI",
      "RAID",
      "iSCSI"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo quản lý đĩa Windows Server 2012 R2: Striped (RAID-0) tăng hiệu năng nhưng không chịu lỗi và không mở rộng được; Mirrored (RAID-1) và RAID-5 có khả năng chịu lỗi. Đáp án: RAID.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q045",
    "question": "Số shadow copies tối đa mà hệ thống Windows Server 2012 R2 cho phép duy trì trên mỗi volume là:",
    "options": [
      "8",
      "16",
      "64",
      "128"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: 64.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q046",
    "question": "Thuật ngữ nào sau đây diễn đạt quá trình hệ thống xem xét người dùng được phép làm gì trên một thư mục chia sẻ, bằng cách đọc các quyền mà họ đã được cấp.",
    "options": [
      "Authentication",
      "Authorization",
      "Enumeration",
      "Assignment"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Authorization.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q047",
    "question": "Tác vụ nào sau đây có thể thực hiện bằng quota trong File Server Resource Manager nhưng không thể thực hiện được bằng quota của NTFS?",
    "options": [
      "Gửi một email tới người quản trị, khi người dùng sử dụng vượt quá định mức của họ.",
      "Thiết lập định mức đĩa khác nhau cho mỗi người dùng.",
      "Không cho phép người dùng sử dụng không gian đĩa nằm ngoài định mức đã được cấp.",
      "Gửi cảnh cáo đến người dùng khi họ sử dụng gần hết định mức."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Gửi một email tới người quản trị, khi người dùng sử dụng vượt quá định mức của họ..",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q048",
    "question": "Trong hệ thống quyền NTFS của Windows Server 2012 R2, kết hợp các quyền kiểu advanced sẽ tạo thành các quyền kiểu gì? (chọn nhiều khả năng).",
    "options": [
      "Special",
      "Basic",
      "Share",
      "Standard"
    ],
    "correct": [
      1,
      3
    ],
    "type": "multi",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Basic; Standard.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q049",
    "question": "Phát biểu nào sau đây mô tả đúng nhất về đối tượng được cấp quyền (security principal) liên quan đến quá trình cấp quyền NTFS?",
    "options": [
      "Đối tượng được cấp quyền là người duy nhất được sử dụng tập tin mà không cần quyền sử dụng.",
      "Đối tượng được cấp quyền là người chịu trách nhiệm tạo ra các loại quyền.",
      "Đối tượng được cấp quyền là người đang thực hiện cấp quyền sử dụng tài nguyên.",
      "Đối tượng được cấp quyền là người sẽ được nhận các quyền sử dụng tài nguyên."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Đối tượng được cấp quyền là người sẽ được nhận các quyền sử dụng tài nguyên..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q050",
    "question": "Thuật ngữ nào sau đây nói về một thành phần giao tiếp mềm (software interface). Nó giúp máy tính giao tiếp với thiết bị in?",
    "options": [
      "Printer",
      "Print server",
      "Printer driver",
      "Print Management console"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Printer.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q051",
    "question": "Bạn đang thực hiện cài đặt một printer pool trên máy Windows Server 2012 R2. Printer pool gồm ba thiết bị in giống nhau. Bạn mở cửa sổ Properties của printer, chọn táp Ports và đánh dấu chọn mục Enable Printer Pooling. Bước tiếp theo bạn phải thực hiện là:",
    "options": [
      "Cấu hình cổng LPT1 để nó hỗ trợ ba printer.",
      "Chọn hoặc tạo ra các cổng phù hợp với kết nối của ba printer.",
      "Trên táp Device Settings, cấu hình để hệ thống hỗ trợ thêm hai thiết bị in.",
      "Trên táp Advanced, cấu hình độ ưu tiên (priority) cho mỗi thiết bị in, nhằm chia công việc in ấn cho ba thiết bị."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Chọn hoặc tạo ra các cổng phù hợp với kết nối của ba printer..",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q052",
    "question": "Trong hệ thống mạng có một trong các thiết bị in không hoạt động được, và bạn muốn người dùng tạm thời không được phép gửi yêu cầu in tới printer nối với thiết bị đó. Bạn sẽ thực hiện hành động nào sau đây?",
    "options": [
      "Ngưng việc chia sẻ printer.",
      "Gỡ printer ra khỏi Active Directory.",
      "Thay đổi cổng của printer.",
      "Đổi tên chia sẻ của printer."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Ngưng việc chia sẻ printer..",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q053",
    "question": "Bạn đang quản trị một máy print server chạy Windows Server 2012 R2. Người dùng thuộc nhóm Marketing cho biết, họ không thể in được tài liệu khi sử dụng printer trên máy print server. Bạn kiểm tra quyền trên printer thì thấy nhóm Marketing có quyền Manage Documents. Phát biểu nào sau đây giải thích đúng nhất lý do mà người dùng không thể in được tài liệu?",
    "options": [
      "Nhóm Everyone phải có quyền Manage Documents.",
      "Nhóm Administrator phải có quyền Manage Printer.",
      "Nhóm Marketing phải có quyền Print.",
      "Nhóm Marketing phải có quyền Manage Printers."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Nhóm Marketing phải có quyền Print..",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q054",
    "question": "Bạn đang quản trị một máy print server chạy Windows Server 2012 R2. Bạn muốn tiến hành bảo trì một thiết bị in đang gắn trực tiếp với print server. Tuy nhiên, đang có một số tài liệu in nằm trên hàng đợi. Bạn không muốn thiết bị in in các tài liệu này, nhưng cũng không muốn người dùng phải gửi lại các yêu cầu in đã được gửi tới hàng đợi. Giải pháp nào sau đây là tốt nhất để giải quyết tình huống này?",
    "options": [
      "Mở cửa sổ Properties của printer, chọn táp Sharing, chọn mục Do Not Share This Printer.",
      "Mở cửa sổ Properties của printer, chọn táp Ports, chọn một cổng mà nó không nối với bất kì thiết bị in nào.",
      "Mở cửa sổ hàng đợi của printer, chọn tài liệu đầu tiên trong hàng đợi, thiết lập chế độ tạm dừng (pause) trong trình đơn Documents.",
      "Mở cửa sổ hàng đợi của printer, chọn tạm dừng in (pause printing) trong trình đơn Printer."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Mở cửa sổ hàng đợi của printer, chọn tạm dừng in (pause printing) trong trình đơn Printer..",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q055",
    "question": "Bạn phải thực hiện công việc nào sau đây, trước khi bạn có thể quản lý Windows Server 2012 R2 ở xa bằng Computer Management snap-in?",
    "options": [
      "Bật WinRM của server ở xa.",
      "Kích hoạt luật (rule) COM+ Network Access trên server ở xa.",
      "Kích hoạt luật Remote Event Log Management trên server ở xa.",
      "Cài Remote Server Administration Tools trên server ở xa."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Kích hoạt luật (rule) COM+ Network Access trên server ở xa..",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q056",
    "question": "Để liệt kê các luật hiện tại của Windows Firewall trên một máy tính đang chạy Windows Server 2012 R2, sử dụng lệnh Windows PowerShell nào? (có thể chọn nhiều đáp án)",
    "options": [
      "Get-NetFirewallRule",
      "Set-NetFirewallRule",
      "Show-NetFirewallRule",
      "New-NetFirewallRule"
    ],
    "correct": [
      0,
      2
    ],
    "type": "multi",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Get-NetFirewallRule; Show-NetFirewallRule.",
    "lecture": 6,
    "bloom": "hieu"
  },
  {
    "id": "q057",
    "question": "Công việc nào sau đây bạn không thể thực hiện được từ xa, khi server ở xa đang chạy Windows Server 2008?",
    "options": [
      "Cài đặt các role bằng Server Manager.",
      "Cài đặt các role bằng Windows PowerShell.",
      "Kết nối tới server ở xa bằng Computer Management snap-in.",
      "Theo dõi các sự kiện trong event log."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Cài đặt các role bằng Server Manager..",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q058",
    "question": "Server ở xa đang chạy Windows Server 2008, để kết nối tới server này bằng Server Manager từ Windows Server 2012 R2, bạn phải cập nhật các gói nào? (chọn nhiều phương án).",
    "options": [
      ".NET Framework 3.5",
      ".NET Framework 4.0",
      "Windows Management Framework 3.0",
      "Windows Server 2008 R2."
    ],
    "correct": [
      1,
      2
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: .NET Framework 4.0; Windows Management Framework 3.0.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q059",
    "question": "Khi bạn chạy Server Manager trên máy trạm Windows 8 bằng Remote Server Administrator Tools, mặc định, thành phần nào sau đây không được hiển thị?",
    "options": [
      "Daskboard.",
      "Trang quản lý của Local Server.",
      "Trang quản lý của All Servers.",
      "Trang Welcome."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Trang quản lý của Local Server..",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q060",
    "question": "Phát biểu nào sau đây phù hợp với ảo hóa loại 1, và loại 2? (chọn các đáp án phù hợp)",
    "options": [
      "Trong ảo hóa loại 1, hypervisor chạy trên nền hệ điều hành của máy thật.",
      "Trong ảo hóa loại 1, hypervisor chạy trực tiếp trên phần cứng của máy thật.",
      "Trong ảo hóa loại 2, hypervisor chạy trên nền hệ điều hành của máy thật.",
      "Trong ảo hóa loại 2, hypervisor chạy trực tiếp trên phần cứng của máy thật."
    ],
    "correct": [
      1,
      2
    ],
    "type": "multi",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Trong ảo hóa loại 1, hypervisor chạy trực tiếp trên phần cứng của máy thật.; Trong ảo hóa loại 2, hypervisor chạy trên nền hệ điều hành của máy thật..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q061",
    "question": "Trong vận hành thực tế, loại ảo hóa server nào sau đây cung cấp hiệu suất xử lý tốt nhất cho các server đòi hỏi lưu lượng xử lý lớn?",
    "options": [
      "Ảo hóa loại 1.",
      "Ảo hóa loại 2.",
      "Ảo hóa giao diện (presentation virtualization).",
      "Ứng dụng từ xa (RemoteApp)."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Ảo hóa loại 1..",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q062",
    "question": "Giấy phép bản quyền của hệ điều hành nào sau đây không giới hạn số lượng các bản cài trên máy ảo?",
    "options": [
      "Hyper-V Server.",
      "Windows Server 2012 R2 Datacenter.",
      "Windows Server 2012 R2 Standard.",
      "Windows Server 2012 R2 Foundation."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Windows Server 2012 R2 Datacenter..",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q063",
    "question": "Các (tiện ích) feature nào sau đây của Hyper-V, cho phép giá trị Minimum RAM trong một máy ảo có thể nhỏ hơn giá trị Startup RAM? (chọn các đáp án phù hợp).",
    "options": [
      "Smart paging.",
      "Dynamic Memory.",
      "Memory Weight.",
      "Guest Integration Services."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "type": "multi",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Smart paging.; Dynamic Memory.; Guest Integration Services..",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q064",
    "question": "Khi bạn cài role Hyper-V trên server Windows Server 2012 R2, hệ điều hành trên server đó sẽ được chuyển vào đối tượng nào?",
    "options": [
      "Hypervisor.",
      "Virtual Machine Monitor.",
      "Parent partition.",
      "Child partititon."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Parent partition..",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q065",
    "question": "Phát biểu nào sau đây phù hợp với máy ảo thế hệ 1 và máy ảo thế hệ 2? (chọn các đáp án phù hợp).",
    "options": [
      "Bạn phải tạo máy ảo thế hệ một trước khi bạn có thể tạo máy ảo thế hệ 2.",
      "Việc tạo máy ảo thế hệ 2 thì nhanh hơn so với việc tạo ra máy ảo thế hệ 1.",
      "Chỉ cài được hệ điều hành Windows Server 2012 R2 và Windows 8.1 trên máy ảo thế hệ 2.",
      "Máy ảo thế hệ 2 sử dụng các driver của thiết bị phần cứng giống với máy ảo thế hệ 1."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Việc tạo máy ảo thế hệ 2 thì nhanh hơn so với việc tạo ra máy ảo thế hệ 1..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q066",
    "question": "Phát biểu nào sau đây nói không đúng về đĩa cứng định dạng VHDX?",
    "options": [
      "Kích thước đĩa VHDX có thể lớn tới 64 TB.",
      "Chỉ có thể mở các đĩa VHDX bằng Windows Server 2012 R2 và Windows Server 2012.",
      "Các đĩa VHDX hỗ trợ đơn vị cấp phát đĩa (block size) lớn hơn đĩa VHD.",
      "Đĩa VHDX hỗ trợ đơn vị cấp phát đĩa 4-KB."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Chỉ có thể mở các đĩa VHDX bằng Windows Server 2012 R2 và Windows Server 2012..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q067",
    "question": "Với một đĩa cứng ảo kiểu pass-through, yêu cầu nào sau đây là đúng?",
    "options": [
      "Đĩa ảo kiểu pass-through phải được thiết lập chế độ offline trong máy ảo.",
      "Đĩa được sử dụng để làm đĩa ảo kiểu pass-through phải được thiết lập chế độ offline trong partition cha của Hyper-V server.",
      "Đĩa ảo kiểu pass-through chỉ sử dụng cổng kết nối SCSI.",
      "Đĩa ảo kiểu pass-through phải được gắn với máy ảo bằng snap-in Disk Management."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Đĩa được sử dụng để làm đĩa ảo kiểu pass-through phải được thiết lập chế độ offline trong partition cha của Hyper-V server..",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q068",
    "question": "Chức năng Merge (trộn) chỉ xuất hiện trong Edit Virtual Hard Disk với các điều kiện nào sau đây?",
    "options": [
      "Khi bạn lựa chọn một tập tin VHDX để điều chỉnh.",
      "Khi bạn lựa chọn từ hai đĩa trở lên để điều chỉnh.",
      "Khi bạn lựa chọn một đĩa đang có không gian trống bên trong.",
      "Khi bạn lựa chọn một đĩa cứng kiểu differencing để điều chỉnh."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Khi bạn lựa chọn một đĩa cứng kiểu differencing để điều chỉnh..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q069",
    "question": "Những lí do nào sau đây cho thấy không nên thực hiện tạo ra checkpoint cho máy ảo? (chọn các đáp án đúng)",
    "options": [
      "Checkpoint tiêu hao một không gian đĩa cứng rất lớn.",
      "Mỗi checkpoint yêu cầu cấp phát thêm một lần bộ nhớ của máy ảo.",
      "Phải mất vài giờ để thực hiện một checkpoint.",
      "Các checkpoint đã có sẽ làm giảm hiệu suất của các máy ảo."
    ],
    "correct": [
      0,
      3
    ],
    "type": "multi",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Checkpoint tiêu hao một không gian đĩa cứng rất lớn.; Các checkpoint đã có sẽ làm giảm hiệu suất của các máy ảo..",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q070",
    "question": "Yêu cầu nào sau đây không cần phải có, khi gắn một cạc Fibre Channel tới một máy ảo trong Hyper-V?",
    "options": [
      "Bạn phải tạo một Fibre Channel Virtual SAN.",
      "Trên máy thật phải có một cạc Fibre Channel.",
      "Bạn phải có một driver của cạc Fibre Channel có hỗ trợ ảo hóa.",
      "Bạn phải có một cáp nối SCSI để kết nối cạc Fibre Channel và thiết bị lưu trữ."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Bạn phải có một cáp nối SCSI để kết nối cạc Fibre Channel và thiết bị lưu trữ..",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q071",
    "question": "Các lý do nào sau đây dẫn tới việc chúng ta sẽ sử dụng cạc mạng kiểu emulated thay cho cạc mạng kiểu synthetic? (chọn nhiều đáp án)",
    "options": [
      "Bạn muốn cài đặt hệ điều hành trên máy ảo bằng Windows Deployment Services server.",
      "Hệ điều hành bạn dự định cài trên máy ảo không có gói Guest Integration Services.",
      "Nhà sản xuất cạc mạng (đang được gắn trên máy thật) chưa cung cấp driver kiểu synthetic.",
      "Cạc mạng kiểu emulated có hiệu suất hoạt động tốt hơn."
    ],
    "correct": [
      0,
      1
    ],
    "type": "multi",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Bạn muốn cài đặt hệ điều hành trên máy ảo bằng Windows Deployment Services server.; Hệ điều hành bạn dự định cài trên máy ảo không có gói Guest Integration Services..",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q072",
    "question": "Các phát biểu nào sau đây nói không đúng về cạc mạng kiểu synthetic?",
    "options": [
      "Cạc mạng kiểu synthetic giao tiếp với partition cha bằng VMBus.",
      "Cạc mạng kiểu synthetic yêu cầu phải cài đặt gói Guest Integration Services trên hệ điều hành máy ảo.",
      "Cạc mạng kiểu synthetic có hiệu suất hoạt động tốt hơn cạc mạng kiểu emulated.",
      "Cạc mạng kiểu synthetic có thể khởi động máy ảo bằng kĩ thuật khởi động qua mạng PXE."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Cạc mạng kiểu synthetic có thể khởi động máy ảo bằng kĩ thuật khởi động qua mạng PXE..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q073",
    "question": "Trong Hyper-V, switch ảo có số cổng tối đa là?",
    "options": [
      "8",
      "256",
      "4096",
      "Không giới hạn"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Không giới hạn.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q074",
    "question": "Switch ảo nào sau đây không cho phép hệ điều hành trên máy ảo giao tiếp với partition cha?",
    "options": [
      "External",
      "Internal",
      "Private",
      "Isolated"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: Private.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q075",
    "question": "Mặc định, hyper-V server có thể gán bao nhiêu địa chỉ MAC cho các cạc mạng ảo?",
    "options": [
      "8",
      "256",
      "4096",
      "Không giới hạn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Kiến thức ảo hóa Hyper-V trên Windows Server 2012 R2 (Hypervisor loại 1 chạy trực tiếp trên phần cứng, VHDX hỗ trợ tới 64 TB, Switch Private cô lập khỏi parent partition, Synthetic qua VMBus không hỗ trợ PXE boot). Đáp án: 256.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q076",
    "question": "Trong việc truyền các gói tin IPv6 trên nền IPv4, giải pháp nào sau đây được sử dụng phổ biến?",
    "options": [
      "Subnetting.",
      "Tunneling.",
      "Supernetting.",
      "Contracting."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Tunneling..",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q077",
    "question": "Loại địa chỉ IPv6 nào sau đây tương đương với IPv4 private?",
    "options": [
      "Link-local unicast.",
      "Global unique unicast.",
      "Unique local unicast.",
      "Anycast."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Unique local unicast..",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q078",
    "question": "Giải pháp tạo đường hầm tự động nào sau đây được hệ điều hành Windows sử dụng, trong trường hợp máy tính nằm sau NAT router?",
    "options": [
      "Teredo",
      "6TO4",
      "ISATAP",
      "APIPA"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Teredo.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q079",
    "question": "Một hệ thống muốn được nhận ra trên Internet, thì nó phải sử dụng loại địa chỉ IP nào?",
    "options": [
      "Registered (được đăng kí).",
      "Binary.",
      "Class B.",
      "Subnetted."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Registered (được đăng kí)..",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q080",
    "question": "Cho địa chỉ mạng là 172.16.32.0/19, vậy subnet mask sẽ là?",
    "options": [
      "255.224.0.0",
      "255.240.0.0",
      "255.255.224.0",
      "255.255.240.0",
      "255.255.255.240"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: 255.255.224.0.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q081",
    "question": "Thành phần nào sau đây giúp DHCP client có thể giao tiếp với DHCP server nằm trên mạng con khác?",
    "options": [
      "Forwarder",
      "Resolver",
      "Scope",
      "Relay agent"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Relay agent.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q082",
    "question": "Gói tin nào sau đây không được sử dụng trong quá trình trao đổi để cấp một địa chỉ IP cho client?",
    "options": [
      "DHCPDISCOVER",
      "DHCPREQUEST",
      "DHCPACK",
      "DHCPINFORM"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: DHCPINFORM.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q083",
    "question": "Trong các chế độ cấp địa chỉ IP cho client của DHCP Windows Server 2012 R2, thuật ngữ nào sau đây tương đương với “reservation”?",
    "options": [
      "Cấp Dynamic",
      "Cấp Automatic",
      "Cấp Manual",
      "Cấp Hybrid"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Cấp Manual.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q084",
    "question": "Các thành phần mạng nào sau có thể hoạt động với vai trò giống như một trạm chuyển tiếp DHCP (DHCP relay agents)?",
    "options": [
      "Máy Windows 8.1",
      "Routers",
      "Switches",
      "Máy Windows Server 2012 R2"
    ],
    "correct": [
      1,
      3
    ],
    "type": "multi",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Routers; Máy Windows Server 2012 R2.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q085",
    "question": "Các thông tin cấu hình TCP/IP nào sau đây thường được cấu hình ở mức scope option trong DHCP?",
    "options": [
      "DNS Server",
      "Subnet Mask",
      "Thời hạn sử dụng IP",
      "Default Gateway"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Default Gateway.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q086",
    "question": "Bản ghi nào sau đây có chứa thông tin phục vụ cho quá trình phân giải ngược của hệ thống DNS?",
    "options": [
      "A",
      "CNAME",
      "SOA",
      "PTR"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: PTR.",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q087",
    "question": "Một máy tính có địa chỉ IP là 10.75.143.88, bản ghi nào sau đây trong reverse lookup zone là dạng tên đầy đủ (FQDN) của nó?",
    "options": [
      "88.143.75.10.in-addr.arpa",
      "10.75.143.88.in-addr.arpa",
      "in-addr.arpa.88.143.75.10",
      "arpa.in-addr.10.75.143.88"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: 88.143.75.10.in-addr.arpa.",
    "examNote": "Đáp án chuẩn RFC & bộ câu hỏi WS2012R2 là '88.143.75.10.in-addr.arpa' (đảo ngược thứ tự 4 octet). Trong file đáp án K55 câu 32 từng đánh dấu nhầm '10.75.143.88.in-addr.arpa'.",
    "lecture": 3,
    "bloom": "van-dung"
  },
  {
    "id": "q088",
    "question": "Cái nào sau đây không phải là một thành phần của hệ thống DNS?",
    "options": [
      "Resolvers",
      "Relay agents",
      "Name servers",
      "Namespace"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Relay agents.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q089",
    "question": "Trong hoạt động của DNS, hệ thống sẽ tạo ra một truy vấn kiểu đệ quy trong tình huống nào sau đây?",
    "options": [
      "DNS client yêu cầu DNS server của nó phân giải tên miền www.adatum.com sang địa chỉ IP.",
      "DNS server (của DNS client) yêu cầu root domain server cho biết name server nào đang chứa thông tin về tên miền mức một (top-level domain) com.",
      "DNS server (của DNS client) yêu cầu name server com cho biết name server nào đang chứa thông tin của adatum.com.",
      "DNS server (của DNS client) yêu cầu name server adatum.comcho biết địa chỉ IP tương ứng với tên www."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: DNS client yêu cầu DNS server của nó phân giải tên miền www.adatum.com sang địa chỉ IP..",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q090",
    "question": "Cái nào sau đây cho phép điều chỉnh việc lưu tạm (caching) của hệ thống DNS?",
    "options": [
      "Táp Forwarders trong mục Properties của server.",
      "Táp Start of Authority (SOA) trong mục Properties của zone.",
      "Táp Root Hints trong mục Properties của server.",
      "Trong New Zone Wizard"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Táp Start of Authority (SOA) trong mục Properties của zone..",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q091",
    "question": "Trong môi trường AD, đối tượng nào sau đây không thể chứa các domain?",
    "options": [
      "OU",
      "Site",
      "Tree",
      "Forest"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: OU.",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q092",
    "question": "Hai loại (lớp) đối tượng quan trọng trong AD là?",
    "options": [
      "Tài nguyên (resource)",
      "Đối tượng nút lá, không thể chứa các đối tượng khác (Leaf)",
      "Domain",
      "Thùng chứa (Container)"
    ],
    "correct": [
      1,
      3
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Đối tượng nút lá, không thể chứa các đối tượng khác (Leaf); Thùng chứa (Container).",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q093",
    "question": "Trong các phát biểu liên quan đến thuộc tính (attribute) của một đối tượng (object), phát biểu nào sau đây không đúng?",
    "options": [
      "Người quản trị phải cung cấp thông tin bằng tay cho một số thuộc tính.",
      "Mỗi đối tượng thuộc kiểu thùng chứa (container) có một thuộc tính là danh sách các đối tượng mà nó chứa.",
      "Các đối tượng thuộc kiểu leaf không chứa thuộc tính.",
      "Active Directory sẽ tự động tạo GUID cho mỗi đối tượng (globally unique identifier)."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Các đối tượng thuộc kiểu leaf không chứa thuộc tính..",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q094",
    "question": "Khi thiết kế hạ tầng Active Directory, để hạn chế tới mức tối đa việc tạo domain, lý do nào sau đây không hợp lý?",
    "options": [
      "Việc tạo thêm domain sẽ làm tăng thêm các công việc cài đặt.",
      "Mỗi domain được thêm vào sẽ làm tăng chi phí phần cứng.",
      "Một vài ứng dụng sẽ gặp trục trặc khi làm việc trong forest có nhiều domain.",
      "Bạn phải trả tiền bản quyền cho Microsoft với mỗi domain được tạo ra."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Bạn phải trả tiền bản quyền cho Microsoft với mỗi domain được tạo ra..",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q095",
    "question": "Trong môi trường Active Directory, dịch vụ nào sau đây được client sử dụng để tìm kiếm các đối tượng trên domain khác?",
    "options": [
      "DNS",
      "Global Catalog",
      "DHCP",
      "Site Link"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Global Catalog.",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q096",
    "question": "Chương trình nào sau đây có thể sử dụng để thêm, xóa hoặc thay đổi các đối tượng trong AD, nếu cần thiết có thể thay đổi schema?",
    "options": [
      "DCPROMO",
      "LDIFDE",
      "CSVDE",
      "NSLOOKUP"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: LDIFDE.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q097",
    "question": "Khi sử dụng CSVDE, hàng dữ liệu đầu tiên trong tập tin .CSV được gọi là gì?",
    "options": [
      "Header row",
      "Header record",
      "Name row",
      "Name recor"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Header record.",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q098",
    "question": "Tiện ích nào sau đây được sử dụng để kết nối gián tiếp (offline) máy tính tới domain?",
    "options": [
      "net join",
      "join",
      "djoin",
      "dconnect"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: djoin.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q099",
    "question": "Trong Windows Server 2012 R2, loại tài khoản nào sau đây không cho phép cấu hình?",
    "options": [
      "Local accounts",
      "Domain accounts",
      "Network accounts",
      "Built-in accounts"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Network accounts.",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q100",
    "question": "Trong Windows Server 2012 R2, có hai tài khoản người dùng tạo sẵn (built-in) nào?",
    "options": [
      "Network",
      "Interactive",
      "Administrator",
      "Guest"
    ],
    "correct": [
      2,
      3
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Administrator; Guest.",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q101",
    "question": "Group nào được sử dụng để tập hợp người dùng và group trên nhiều domain hoặc toàn forest?",
    "options": [
      "Global",
      "Domain local",
      "Built-in",
      "Universal"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Universal.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q102",
    "question": "Phát biểu nào không đúng về mục đích tạo OU?",
    "options": [
      "Để tạo một thùng chứa cố định, không thể di chuyển hoặc đổi tên.",
      "Mô phỏng các phòng ban trong tổ chức trên hệ thống AD.",
      "Ủy quyền quản trị.",
      "Tạo các chính sách riêng biệt bằng group policy, sau đó áp dụng trên các nhóm người dùng và máy tính."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Để tạo một thùng chứa cố định, không thể di chuyển hoặc đổi tên..",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q103",
    "question": "Việc chuyển đổi kiểu của group nào sau đây không cho phép làm trong mọi tình huống?",
    "options": [
      "Từ global sang universal",
      "Từ global sang domain local",
      "Từ universal sang global",
      "Từ domain local sang universal"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Từ global sang domain local.",
    "lecture": 4,
    "bloom": "hieu"
  },
  {
    "id": "q104",
    "question": "Trong domain đang chạy ở chế độ Windows Server 2012 R2 (Windows Server 2012 R2 domain functional level), các đối tượng nào có thể là thành viên của group kiểu global? (chọn nhiều đáp án)",
    "options": [
      "Các tài khoản người dùng.",
      "Các tài khoản máy tính.",
      "Group kiểu universal.",
      "Group kiểu global."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Các tài khoản người dùng.; Các tài khoản máy tính.; Group kiểu global..",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q105",
    "question": "Khi bạn sử dụng Active Directory Users And Computers để xóa một group kiểu global, tuy nhiên, hệ thống không cho phép thực hiện. Đâu là nguyên nhân? (chọn nhiều đáp án)",
    "options": [
      "Group đang còn chứa các thành viên.",
      "Group có chứa thành viên được thiết lập là primary group.",
      "Tài khoản hiện tại không có quyền xóa các đối tượng.",
      "Không thể xóa group kiểu global bằng công cụ Active Directory Users And Computers."
    ],
    "correct": [
      1,
      2
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Group có chứa thành viên được thiết lập là primary group.; Tài khoản hiện tại không có quyền xóa các đối tượng..",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q106",
    "question": "Các công cụ làm việc với nhóm chính sách có thể truy cập loại tập tin nào trong Central Store?",
    "options": [
      "ADM",
      "ADMX",
      "Group Policy Objects",
      "Security templates"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: ADMX.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q107",
    "question": "Trong máy cục bộ có nhiều local GPO, local GPO nào có quyền ưu tiên cao nhất?",
    "options": [
      "Local group policy",
      "Administrators group policy",
      "Non-Administrators group policy",
      "User-specific group policy"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: User-specific group policy.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q108",
    "question": "Để áp dụng GPO trên một nhóm người dùng cụ thể trong OU, bạn sử dụng kĩ thuật nào sau đây?",
    "options": [
      "GPO linking (gắn GPO)",
      "Administrative templates (thiết lập theo mẫu)",
      "Security filtering (lọc)",
      "Starter GPOs"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: Security filtering (lọc).",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q109",
    "question": "Sau đây là các mô tả về Starter GPO, mô tả nào phù hợp nhất?",
    "options": [
      "Starter GPO được sử dụng như một bản mẫu để tạo ra các GPO mới",
      "Starter GPO là GPO đầu tiên tác động trên mọi máy client của domain",
      "Starter GPO sử dụng một giao diện đơn giản giúp người dùng dễ thao tác",
      "Starter GPO chứa tất cả các thiết lập có trong default domain policy GPO"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: Starter GPO được sử dụng như một bản mẫu để tạo ra các GPO mới.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q110",
    "question": "Có một chức năng trong hệ thống đã được thiết lập là disabled, bạn muốn thay đổi chức năng này bằng cách sử dụng GPO, cụ thể, trong GPO bạn thiết lập giá trị cho nó là Not Configured. Kết quả của thiết lập này là?",
    "options": [
      "Trạng thái của chứng năng đó vẫn là disabled",
      "Trạng thái của chứng năng đó sẽ chuyển thành Not Configured",
      "Trạng thái của chứng năng đó sẽ chuyển thành enabled",
      "Thiết lập này sẽ tạo ra lỗi tranh chấp"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: Trạng thái của chứng năng đó vẫn là disabled.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q111",
    "question": "Để triển khai một mẫu bảo mật cho tất cả các máy tính trong AD DS, bạn sử dụng các công cụ nào sau đây (chọn nhiều đáp án)?",
    "options": [
      "Active Directory Users and Computers",
      "Security Templates snap-in",
      "Group Policy Object Editor",
      "Group Policy Management"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Security Templates snap-in; Group Policy Object Editor; Group Policy Management.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q112",
    "question": "Bạn có thể thêm thành viên cho nhóm nào sau đây bằng Control Panel (chọn nhiều đáp án)?",
    "options": [
      "Users",
      "Power Users",
      "Administrators",
      "Non-Administrators"
    ],
    "correct": [
      0,
      2
    ],
    "type": "multi",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Users; Administrators.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q113",
    "question": "Công cụ nào sau đây được sử dụng để thực hiện các cấu hình cho thiết lập mẫu?",
    "options": [
      "Active Directory Users and Computers",
      "Security Templates snap-in",
      "Group Policy Object Editor",
      "Group Policy Management"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Security Templates snap-in.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q114",
    "question": "Trong Windows Server 2012 R2, các nhóm cục bộ của hệ thống (built-in) sẽ nhận các thiết lập đặc biệt thông qua cơ chế nào?",
    "options": [
      "Security options",
      "Các luật của Windows Firewall",
      "Quyền NTFS",
      "Quyền hạn người dùng (user right)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "WS2012R2",
      "K54-K55"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Quyền hạn người dùng (user right).",
    "lecture": 4,
    "bloom": "nho"
  },
  {
    "id": "q115",
    "question": "Trong Windows Server 2012 R2, sau khi cấu hình và triển khai Audit Directory Service Access, bạn phải làm gì tiếp theo thì hệ thống mới thực hiện theo dõi việc truy cập Active Directory?",
    "options": [
      "Sử dụng Active Directory Users and Computers để lựa chọn các đối tượng trong Active Directory sẽ bị theo dõi",
      "Phải đợi cho tới khi chính sách theo dõi được gửi tới tất cả các domain controller trong mạng",
      "Phải mở Audit Directory Service Access Properties và chọn tất cả các đối tượng cần theo dõi trong Active Directory",
      "Thêm dấu gạch thấp ( _ ) vào tên của các đối tượng Active Directory mà bạn muốn theo dõi"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Sử dụng Active Directory Users and Computers để lựa chọn các đối tượng trong Active Directory sẽ bị theo dõi.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q116",
    "question": "Loại luật nào sau đây không có trong Software Restriction Policies của Windows Server 2012 R2?",
    "options": [
      "Hash rules",
      "Certificate rules",
      "Path rules",
      "Firewall rules"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: Firewall rules.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q117",
    "question": "Trong Software Restriction Policies, chiến lược nào sẽ cấm chạy mọi phần mềm, ngoại trừ các phần mềm đã được Administrator cho phép chạy một cách tường minh?",
    "options": [
      "Basic user",
      "Disallowed",
      "Power user",
      "Unrestricted"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: Disallowed.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q118",
    "question": "Tình huống nào sau đây làm cho hash rule bị mất tác dụng trong việc kiểm soát các phần mềm? (chọn tất cả các khả năng)",
    "options": [
      "Khi bạn di chuyển tập tin đang được thiết lập hash rule tới thư mục khác.",
      "Khi bạn nâng cấp tập tin đang được thiết lập hash rule lên phiên bản mới.",
      "Khi tập tin đang được thiết lập hash rule bị virus làm thay đổi nội dung.",
      "Khi bạn thay đổi quyền sử dụng (NTFS) trên tập tin đang được thiết lập hash rule."
    ],
    "correct": [
      1,
      2
    ],
    "type": "multi",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: Khi bạn nâng cấp tập tin đang được thiết lập hash rule lên phiên bản mới.; Khi tập tin đang được thiết lập hash rule bị virus làm thay đổi nội dung..",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q119",
    "question": "Loại luật nào sau đây sẽ kiểm soát các tập tin có phần mở rộng là .msi?",
    "options": [
      "Executable rules",
      "Windows Installer rules",
      "Script rules",
      "Packaged app rules"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo giáo trình Quản trị mạng Windows Server 2012 R2. Đáp án: Windows Installer rules.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q120",
    "question": "Bạn phải khởi chạy bằng tay dịch vụ nào sau đây của Windows, để AppLocker có thể thực hiện các chính sách của nó?",
    "options": [
      "Application Identity",
      "Application Management",
      "Credential Manager",
      "Network Connectivity Assistant"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "WS2012R2"
    ],
    "explanation": "Theo cơ chế Group Policy & Bảo mật Windows Server 2012 R2 (ADMX trong Central Store, Not Configured không ghi đè trạng thái sẵn có, AppLocker cần dịch vụ Application Identity). Đáp án: Application Identity.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q121",
    "question": "Lệnh nào dùng để lưu file cấu hình đang chạy trên RAM (file running-config) vào NVRAM?",
    "options": [
      "Router(config)# copy startup-config running-config",
      "Router(config)# copy running-config startup-config",
      "Router# copy startup-config running-config",
      "Router# copy running-config startup-config"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Lệnh 'copy running-config startup-config' phải được thực thi tại chế độ Đặc quyền (Privileged EXEC — dấu nhắc Router#), không phải ở Global Configuration (Router(config)#).",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q122",
    "question": "Dấu nhắc nào cho biết đang ở chế độ cấu hình Global Configuration?",
    "options": [
      "Router(config)#",
      "Router>",
      "Router#",
      "Router(config-if)#"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Các dấu nhắc Cisco IOS: Router> (User EXEC), Router# (Privileged EXEC), Router(config)# (Global Configuration), Router(config-if)# (Interface Configuration).",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q123",
    "question": "Bản ghi DNS quy định tên các máy chủ DNS (Name Server) quản lý vùng là:",
    "options": [
      "SOA",
      "MX",
      "NS",
      "CNAME"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Bản ghi NS (Name Server) xác định các máy chủ DNS có thẩm quyền (authoritative) cho miền. SOA chứa thông số quản trị gốc của zone; MX trỏ Mail Server; CNAME là bí danh.",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q124",
    "question": "Tiện ích nào sau đây là một phương thức bảo mật truy cập từ xa tốt hơn Telnet?",
    "options": [
      "IPSec",
      "SSL",
      "SSH",
      "VPN"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K54-K55"
    ],
    "explanation": "SSH (Secure Shell, cổng TCP 22) mã hóa toàn bộ phiên dòng lệnh từ xa, khắc phục nhược điểm truyền bản rõ (cleartext) của Telnet (cổng 23).",
    "lecture": 6,
    "bloom": "nho"
  },
  {
    "id": "q125",
    "question": "Khẳng định nào sau đây là KHÔNG đúng khi nói về cơ chế Poll trong quản trị mạng?",
    "options": [
      "Mỗi khi trong Device xảy ra một sự kiện (event) nào đó thì Device sẽ tự động gửi thông báo cho Manager.",
      "Trung tâm giám sát (Manager) sẽ thường xuyên hỏi thông tin của thiết bị cần giám sát (Device).",
      "Nếu Manager không hỏi thì Device không trả lời, nếu Manager hỏi thì Device phải trả lời.",
      "Manager sẽ luôn cập nhật được thông tin mới nhất từ Device."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "snmp-management",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Việc Device tự động gửi thông báo khi có sự kiện xảy ra là cơ chế Alert/Trap, KHÔNG phải Poll. Trong cơ chế Poll, Manager chủ động hỏi định kỳ.",
    "lecture": 1,
    "bloom": "hieu"
  },
  {
    "id": "q126",
    "question": "Chính sách tài khoản nào nên được thiết lập để ngăn chặn các cuộc tấn công ác ý (dò mật khẩu) vào tài khoản của user?",
    "options": [
      "Disable tài khoản không dùng đến",
      "Hạn chế thời gian đăng nhập",
      "Giới hạn số lần Logon (Account Lockout Policy)",
      "Ngày hết hạn tài khoản"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Account Lockout Policy (Account lockout threshold) tự động khóa tài khoản sau một số lần nhập sai mật khẩu liên tiếp để chống tấn công brute-force.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q127",
    "question": "Cụm từ nào sau đây KHÔNG phải là tên của một lĩnh vực trong mô hình quản trị mạng ISO (FCAPS)?",
    "options": [
      "Group management",
      "Fault management",
      "Configuration management",
      "Accounting management"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "snmp-management",
    "sources": [
      "K54-K55"
    ],
    "explanation": "5 lĩnh vực quản trị mạng chuẩn ISO (FCAPS) gồm: Fault (Sự cố), Configuration (Cấu hình), Accounting (Tính cước/Thống kê), Performance (Hiệu năng) và Security (Bảo mật). Group management không thuộc FCAPS.",
    "lecture": 1,
    "bloom": "nho"
  },
  {
    "id": "q128",
    "question": "Cụm từ nào sau đây là tên của một lĩnh vực trong mô hình quản trị mạng ISO (FCAPS)?",
    "options": [
      "Security management",
      "User management",
      "Network security management",
      "Device management"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "snmp-management",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Security management (Quản trị bảo mật — chữ 'S' trong FCAPS) là một trong 5 lĩnh vực chính của công tác quản trị mạng.",
    "lecture": 1,
    "bloom": "nho"
  },
  {
    "id": "q129",
    "question": "Profile có 2 loại là Network Profile và Local Profile. Vậy Network Profile có những loại nào?",
    "options": [
      "Mandatory profile và User profile",
      "Roaming profile và Group profile",
      "Roaming profile và Mandatory profile",
      "User profile và Group profile"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Network Profile (lưu tập trung trên Server) gồm 2 loại: Roaming Profile (lưu lại thay đổi của user về server khi logoff) và Mandatory Profile (chỉ đọc — ntuser.man, không lưu thay đổi).",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q130",
    "question": "Bộ định tuyến (router) của công ty Banana có địa chỉ IP là 172.16.1.1 do đó công ty quyết định lấy mạng con (Subnet) là 172.16.1.0/24 để gán địa chỉ IP cho các máy trạm. Giả sử IP của DHCP server là 172.16.1.250 và 25 địa chỉ đầu tiên trong Subnet không được gán cho các máy trạm. Không gian IP (Scope) nào sau đây là phù hợp khi cấu hình DHCP?",
    "options": [
      "172.16.0.1 - 172.16.1.1/16, Default Gateway: 172.16.1.1",
      "172.16.1.226 - 172.16.1.249/24, Default Gateway: 172.16.1.250",
      "172.16.1.126 - 172.16.1.249/24, Default Gateway: 172.16.1.1",
      "172.16.0.1 - 172.16.1.1/16, Default Gateway: 172.16.0.1"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Subnet là 172.16.1.0/24, Default Gateway phải là IP của Router (172.16.1.1), tránh 25 IP đầu (.1–.25) và IP của DHCP Server (.250) -> dải 172.16.1.126 - 172.16.1.249/24 với Gateway 172.16.1.1 là phương án hợp lệ duy nhất.",
    "examNote": "Trong đề thi K54/K55 bản in gốc bị gõ nhầm '17.16.1.1' ở đề bài, ý nghĩa đúng là '172.16.1.1'.",
    "lecture": 3,
    "bloom": "van-dung"
  },
  {
    "id": "q131",
    "question": "Chọn phát biểu KHÔNG đúng khi nói về giao thức POP (Post Office Protocol):",
    "options": [
      "POP là giao thức cung cấp cơ chế truy cập và lưu trữ hộp thư cho người dùng.",
      "Hai phiên bản của POP được sử dụng rộng rãi là POP2 và POP3.",
      "POP là giao thức tin cậy chịu trách nhiệm phân phát mail, nó chuyển mail từ hệ thống mạng này sang hệ thống mạng khác, chuyển mail trong hệ thống mạng nội bộ.",
      "Mặc định POP2 sử dụng Port 109 và POP3 sử dụng Port 110."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Phát biểu C thực chất mô tả giao thức SMTP (chuyển/phân phát thư giữa các mail server), KHÔNG phải POP (giao thức nhận thư về client qua cổng 109/110).",
    "examNote": "Lưu ý: Đáp án photo K55 câu 37 đánh dấu A, nhưng về mặt kỹ thuật mạng phát biểu sai rõ ràng là C (mô tả nhầm chức năng của SMTP).",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q132",
    "question": "Công nghệ nào cho phép ta kết nối đến một mạng LAN của công ty qua Internet thông qua một kênh được mã hóa an toàn?",
    "options": [
      "Modem",
      "Telnet",
      "VPN",
      "WEP"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K54-K55"
    ],
    "explanation": "VPN (Virtual Private Network - Mạng riêng ảo) thiết lập đường hầm (tunnel) được mã hóa trên nền Internet công cộng để truy cập an toàn vào mạng nội bộ doanh nghiệp.",
    "lecture": 6,
    "bloom": "nho"
  },
  {
    "id": "q133",
    "question": "Lệnh nào dùng để xóa file cấu hình đang lưu trong NVRAM?",
    "options": [
      "Router# erase startup-config",
      "Router(config)# erase startup-config",
      "Router# erase running-config",
      "Router(config)# erase running-config"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "K54-K55"
    ],
    "explanation": "File cấu hình khởi động lưu trong NVRAM là startup-config. Lệnh xóa là 'erase startup-config' thực hiện ở chế độ Đặc quyền (Router#).",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q134",
    "question": "Trên máy tính A, người dùng hocvien có quyền NTFS là Full Control trên thư mục D:\\DATA. Sau đó chia sẻ thư mục này với tên DULIEU và cấp quyền truy cập thư mục chia sẻ (Share) cho người dùng hocvien là Read. Người dùng hocvien ngồi tại máy tính B và truy cập vào tài nguyên chia sẻ DULIEU thì sẽ có quyền gì?",
    "options": [
      "Write",
      "Full Control",
      "Read",
      "Không được phép truy cập"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Khi truy cập thư mục chia sẻ qua mạng, quyền thực tế là phần giao (hạn chế nhất) giữa Share Permission và NTFS Permission: min(Read, Full Control) = Read.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q135",
    "question": "Lệnh nào dùng để đặt tên hostname cho Router là Cisco?",
    "options": [
      "Router(config)# hostname Cisco",
      "Router# hostname Cisco",
      "Router(config)# ip hostname Cisco",
      "Router(config-if)# hostname Cisco"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Đặt tên thiết bị thực hiện ở chế độ Global Configuration (Router(config)#) với cú pháp: hostname <tên>.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q136",
    "question": "Trong domain đang chạy ở chế độ Windows Server 2012 R2 (Windows Server 2012 R2 domain functional level), đối tượng nào KHÔNG thể là thành viên của group kiểu Global?",
    "options": [
      "Các tài khoản người dùng.",
      "Group kiểu Universal.",
      "Các tài khoản máy tính.",
      "Group kiểu Global."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ad-ws2012",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Global Group trong một domain chỉ có thể chứa User, Computer và các Global Group khác cùng domain; KHÔNG thể chứa Universal Group hoặc Domain Local Group.",
    "lecture": 4,
    "bloom": "van-dung"
  },
  {
    "id": "q137",
    "question": "Resource Record nào ánh xạ tên máy (hostname) vào địa chỉ IP version 6?",
    "options": [
      "A (Address)",
      "CNAME (Canonical Name)",
      "AAAA",
      "NS (Name Server)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Bản ghi A ánh xạ hostname -> IPv4 (32-bit), còn bản ghi AAAA (Quad-A) ánh xạ hostname -> IPv6 (128-bit).",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q138",
    "question": "Câu lệnh nào cấu hình định tuyến mặc định (Default Route) cho router qua next-hop 10.1.1.1?",
    "options": [
      "router(config)# ip default-route 10.1.1.0",
      "router(config)# ip route 0.0.0.0 0.0.0.0 10.1.1.1",
      "router(config)# ip route 0.0.0.0 10.1.1.0 10.1.1.1",
      "router(config)# ip default-gateway 10.1.1.0"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Cú pháp định tuyến mặc định (Default Static Route) trên Cisco IOS: ip route 0.0.0.0 0.0.0.0 <next-hop-ip hoặc exit-interface>.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q139",
    "question": "Roaming profile cho phép lưu profile của user trên đâu?",
    "options": [
      "PC",
      "Client",
      "Server",
      "Server và Client"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Roaming Profile được lưu trữ tập trung trên một thư mục chia sẻ trên Server (File Server/DC) để người dùng đăng nhập máy trạm nào trong domain cũng nhận được cấu hình cá nhân của mình.",
    "examNote": "Lưu ý: Trong file 'câu hỏi trắc nghiệm QTM.docx' (phần CÂU HỎI TRONG HÌNH) từng bôi đậm nhầm 'Client', nhưng đáp án K55 câu 48 và lý thuyết chuẩn là 'Server'.",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q140",
    "question": "FTP sử dụng cổng nào để truyền lệnh (Control connection)?",
    "options": [
      "21",
      "22",
      "25",
      "20"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "K54-K55"
    ],
    "explanation": "Giao thức FTP sử dụng 2 cổng TCP: cổng 21 để truyền lệnh điều khiển (Control) và cổng 20 để truyền dữ liệu (Data).",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q141",
    "question": "Địa chỉ IP có độ dài bao nhiêu bit và được phân thành bao nhiêu lớp?",
    "options": [
      "32 bit, 4 lớp (A, B,C,D)",
      "32 bit, 5 lớp (A,B,C,D,E)",
      "48 bit, 4 lớp (A,B,C, D)",
      "48 bit, 5 lớp (A,B,C,D,E)"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 32 bit, 5 lớp (A,B,C,D,E).",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q142",
    "question": "Server là gì?",
    "options": [
      "Là một máy tính, cài đặt chương trình phần mềm cung cấp dịch vụ cho các máy tính khác",
      "Là một tập hợp các máy tính có cấu hình mạnh, cung cấp dịch vụ cho các máy tính khác",
      "Là một chương trình phần mềm cung cấp dịch vụ cho các máy tính khác",
      "Là một máy tính có cấu hình mạnh"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Là một máy tính, cài đặt chương trình phần mềm cung cấp dịch vụ cho các máy tính khác.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q143",
    "question": "Lớp Truy nhập mạng trong mô hình giao thức TCP/IP tương ứng với lớp/cụm các lớp nào trong mô hình OSI?",
    "options": [
      "Lớp Vật lý.",
      "Lớp Vật lý, Lớp Liên kết dữ liệu.",
      "Lớp Mạng.",
      "Lớp Vật lý, Lớp Liên kết dữ liệu, Lớp Mạng."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Lớp Vật lý, Lớp Liên kết dữ liệu..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q144",
    "question": "Chức năng của lớp truy nhập mạng trong mô hình TCP/IP là?",
    "options": [
      "Đóng gói dữ liệu IP vào khung.",
      "Điều khiển luồng.",
      "Định tuyến.",
      "Ánh xạ địa chỉ IP sang địa chỉ vật lý."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Lớp Truy nhập mạng (Network Access Layer) trong TCP/IP tương ứng Tầng Vật lý + Liên kết dữ liệu của OSI, có nhiệm vụ đóng gói gói tin IP thành khung (Frame) và truyền trên đường truyền vật lý. Định tuyến là chức năng của lớp Liên mạng (Internet).",
    "examNote": "Nguồn blog (108 câu) tô đỏ nhầm đáp án 'c. Định tuyến'. Đáp án đúng kỹ thuật là 'a. Đóng gói dữ liệu IP vào khung.'",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q145",
    "question": "Kỹ thuật CSMA/CD thì mỗi nút mạng sẽ thử truy cập ngẫu nhiên và đợi trong khoảng thời gian là bao lâu?",
    "options": [
      "102.2μs.",
      "Bằng số ngẫu nhiên nhân với khe thời gian.",
      "51.2μs.",
      "52.1μs."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Bằng số ngẫu nhiên nhân với khe thời gian..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q146",
    "question": "Kỹ thuật chuyển thẻ bài được sử dụng trong cấu trúc mạng nào?",
    "options": [
      "Cấu trúc Ring.",
      "Cấu trúc Bus.",
      "Cấu trúc Mesh.",
      "Cấu trúc Star."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Cấu trúc Ring..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q147",
    "question": "Định dạng đơn vị thông tin tại lớp truy nhập mạng là?",
    "options": [
      "Đoạn dữ liệu.",
      "Gói dữ liệu.",
      "Bản tin.",
      "Khung dữ liệu."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Khung dữ liệu..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q148",
    "question": "Định dạng đơn vị thông tin tại lớp Liên mạng là?",
    "options": [
      "Gói dữ liệu.",
      "Đoạn dữ liệu.",
      "Bản tin.",
      "Khung dữ liệu."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Gói dữ liệu..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q149",
    "question": "Định dạng đơn vị thông tin lớp Giao vận là?",
    "options": [
      "Khung dữ liệu.",
      "Đoạn dữ liệu.",
      "Bản tin.",
      "Gói dữ liệu."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Đoạn dữ liệu..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q150",
    "question": "Định dạng đơn vị thông tin tại lớp Ứng dụng là?",
    "options": [
      "Bản tin.",
      "Khung dữ liệu.",
      "Đoạn dữ liệu.",
      "Gói dữ liệu."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Bản tin..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q151",
    "question": "Giao thức IP hoạt động tại lớp nào trong mô hình TCP/IP?",
    "options": [
      "Lớp truy nhập mạng.",
      "Lớp liên mạng.",
      "Lớp phiên.",
      "Lớp truyền tải."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Lớp liên mạng..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q152",
    "question": "Chức năng của giao thức IP là?",
    "options": [
      "Định nghĩa cơ chế định địa chỉ trong mạng Internet.",
      "Phân đoạn và tái tạo dữ liệu.",
      "Định hướng đường cho các đơn vị dữ liệu đến các host ở xa.",
      "Phân đoạn."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Định nghĩa cơ chế định địa chỉ trong mạng Internet..",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q153",
    "question": "Client là gì?",
    "options": [
      "Là máy tính sử dụng các dịch vụ do máy Server cung cấp",
      "Là một chương trình phần mềm yêu cầu phục vụ từ các Server",
      "Là một tập hợp các chương trình phần mềm thông thường",
      "Là một máy tính có cấu hình mạnh"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Là máy tính sử dụng các dịch vụ do máy Server cung cấp.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q154",
    "question": "Chức năng của giao thức bản tin điều khiển (ICMP- lệnh ping) là?",
    "options": [
      "Định tuyến lại.",
      "Điều khiển luồng; Phát hiện sự không đến đích.",
      "Kiểm tra các host ở xa có hoạt động hay không.",
      "Điều khiển luồng."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Kiểm tra các host ở xa có hoạt động hay không..",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q155",
    "question": "Cho địa chỉ IP 192.168.2.30/12, mặt nạ mạng là?",
    "options": [
      "255.240.0.0",
      "255.255.0.0",
      "255.255.255.0",
      "255.255.240.0"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 255.240.0.0.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q156",
    "question": "Cho địa chỉ IP 192.55.12.120/28, địa chỉ quảng bá là?",
    "options": [
      "192.55.255.255",
      "192.255.255.255",
      "192.55.12.255",
      "192.55.12.127"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Với 192.55.12.120/28: bước nhảy (block size) ở octet thứ 4 là 256 - 240 = 16. Các mạng con là .0, .16, ..., .112 (chứa .120). Mạng tiếp theo là .128 => Địa chỉ Broadcast của mạng .112/28 là 192.55.12.127.",
    "examNote": "Nguồn blog (108 câu) tô đỏ nhầm 'c. 192.55.12.255'. Tính đúng theo /28 phải là 'd. 192.55.12.127'.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q157",
    "question": "Cho địa chỉ IP 192.55.12.120/28, mặt nạ mạng là?",
    "options": [
      "192.55.12.240",
      "192.55.12.255",
      "192.55.12.28",
      "255.255.255.240"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 255.255.255.240.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q158",
    "question": "Cho địa chỉ IP 192.55.12.120/28, địa chỉ mạng là?",
    "options": [
      "192.55.12.232",
      "192.55.120.112",
      "192.55.12.122",
      "192.55.12.112"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 192.55.12.112.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q159",
    "question": "Cho địa chỉ IP 192.55.12.120/28, dải địa chỉ IP hợp lệ là?",
    "options": [
      "192.55.12.1 đến 192.55.12.254",
      "192.55.12.113 đến 192.55.12.126",
      "192.55.12.254 đến 192.55.12.126",
      "192.55.12.1 đến 192.55.12.126"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 192.55.12.113 đến 192.55.12.126.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q160",
    "question": "Địa chỉ IP 123.12.22.1 thuộc lớp nào?",
    "options": [
      "Lớp B.",
      "Lớp C.",
      "Lớp A.",
      "Lớp D."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp A..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q161",
    "question": "Địa chỉ IP 128.122.11.1 thuộc lớp nào?",
    "options": [
      "Lớp B.",
      "Lớp D.",
      "Lớp A.",
      "Lớp C."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp B..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q162",
    "question": "Địa chỉ IP 132.168.33.1 thuộc lớp nào?",
    "options": [
      "Lớp D.",
      "Lớp A.",
      "Lớp B.",
      "Lớp C."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp B..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q163",
    "question": "Địa chỉ IP 191.11.20.3 thuộc lớp nào?",
    "options": [
      "Lớp A.",
      "Lớp D.",
      "Lớp C.",
      "Lớp B."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp B..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q164",
    "question": "Mạng LAN có các đặc điểm nào sau đây. Hãy chọn câu trả lời chính xác nhất?",
    "options": [
      "Có phạm vi rộng, băng thông thấp, quản trị mạng phức tạp",
      "Có phạm vi hẹp, băng thông lớn, dễ quản trị mạng và giá thành thấp",
      "Có phạm vi rộng, băng thông lớn, quản trị mạng đơn giản",
      "Có phạm vi hẹp, băng thông thấp, dễ quản trị và giá thành cao"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Có phạm vi hẹp, băng thông lớn, dễ quản trị mạng và giá thành thấp.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q165",
    "question": "Địa chỉ IP 192.132.20.3 thuộc lớp nào?",
    "options": [
      "Lớp A.",
      "Lớp B.",
      "Lớp C.",
      "Lớp D."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp C..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q166",
    "question": "Địa chỉ IP 223.111.80.3 thuộc lớp nào?",
    "options": [
      "Lớp A.",
      "Lớp C.",
      "Lớp D.",
      "Lớp B."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp C..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q167",
    "question": "Địa chỉ IP 225.11.20.3 thuộc lớp nào?",
    "options": [
      "Lớp A.",
      "Lớp B.",
      "Lớp D.",
      "Lớp C."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp D..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q168",
    "question": "Địa chỉ IP 239.11.20.3 thuộc lớp nào?",
    "options": [
      "Lớp C.",
      "Lớp D.",
      "Lớp A.",
      "Lớp B."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Lớp D..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q169",
    "question": "Subnet mask 255.0.0.0 dành cho lớp địa chỉ nào?",
    "options": [
      "Lớp A.",
      "Lớp D.",
      "Lớp B.",
      "Lớp C."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Lớp A..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q170",
    "question": "Subnet mask 255.255.0.0 dành cho lớp địa chỉ nào?",
    "options": [
      "Lớp C.",
      "Lớp A.",
      "Lớp D.",
      "Lớp B."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Lớp B..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q171",
    "question": "Subnet mask 255.255.255.0 dành cho lớp địa chỉ nào?",
    "options": [
      "Lớp D.",
      "Lớp B.",
      "Lớp A.",
      "Lớp C."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Lớp C..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q172",
    "question": "Địa chỉ IP lớp A có bao nhiêu bit dành cho phần mạng?",
    "options": [
      "4.",
      "8.",
      "16.",
      "12."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 8..",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q173",
    "question": "Địa chỉ IP lớp B có bao nhiêu bit dành cho phần mạng?",
    "options": [
      "8.",
      "12.",
      "16.",
      "4."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 16..",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q174",
    "question": "Mạng WAN có các đặc điểm nào sau đây. Hãy chọn câu trả lời chính xác nhất?",
    "options": [
      "Có phạm vi hẹp, băng thông thấp, dễ quản trị và giá thành cao",
      "Có phạm vi rộng, băng thông thấp, quản trị mạng phức tạp",
      "Có phạm vi rộng, băng thông lớn, quản trị mạng đơn giản",
      "Có phạm vi hẹp, băng thông lớn, dễ quản trị mạng và giá thành thấp"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Có phạm vi rộng, băng thông thấp, quản trị mạng phức tạp.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q175",
    "question": "Địa chỉ IP lớp C có bao nhiêu bit dành cho phần mạng?",
    "options": [
      "8.",
      "24.",
      "20.",
      "16."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 24..",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q176",
    "question": "Khối đầu tiên của địa chỉ lớp B có giá trị trong khoảng nào?",
    "options": [
      "129 đến 191.",
      "128 đến 191.",
      "128 đến 193.",
      "128 đến 192."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 128 đến 191..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q177",
    "question": "Khối đầu tiên của địa chỉ lớp C có giá trị trong khoảng nào?",
    "options": [
      "192 đến 224.",
      "191 đến 223.",
      "190 đến 223.",
      "192 đến 223."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 192 đến 223..",
    "examNote": "File gốc '108 câu hỏi...docx' (Câu 37) bị gõ thiếu dòng đề bài, chỉ ghi 4 phương án a..d. Theo mạch Câu 36 (lớp B) – Câu 38 (lớp D) và đáp án '192 đến 223', câu hỏi đầy đủ là khoảng octet đầu của lớp C.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q178",
    "question": "Khối đầu tiên của địa chỉ lớp D có giá trị trong khoảng nào?",
    "options": [
      "221 đến 239.",
      "223 đến 239.",
      "224 đến 238.",
      "224 đến 239."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 224 đến 239..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q179",
    "question": "Địa chỉ nào sau đây là địa chỉ IP lớp C?",
    "options": [
      "135.23.112.57",
      "10.10.14.118",
      "204.67.118.54",
      "191.200.199.199"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 204.67.118.54.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q180",
    "question": "Chọn phát biểu ĐÚNG về đặc tính của mạng LAN?",
    "options": [
      "Tốc độ dữ liệu không cao, phạm vi địa lý không giới hạn và ít lỗi",
      "Tốc độ dữ liệu không cao, phạm vi địa lý bị giới hạn và ít lỗi",
      "Tốc độ truyền dữ liệu cao, không giới hạn phạm vi và ít lỗi",
      "Tốc độ dữ liệu cao, phạm vi địa lý bị giới hạn và ít lỗi"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Tốc độ dữ liệu cao, phạm vi địa lý bị giới hạn và ít lỗi.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q181",
    "question": "Lớp nào (Layer) trong mô hình OSI chịu trách nhiệm mã hoá (encryption) dữ liệu?",
    "options": [
      "Presentation",
      "Application",
      "Session",
      "Transport"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Presentation.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q182",
    "question": "Card mạng (NIC) thuộc tầng nào trong mô hình OSI?",
    "options": [
      "Layer 3",
      "Layer 5",
      "Layer 2",
      "Layer 4"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Layer 2.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q183",
    "question": "Nếu 4 PCs kết nối với nhau thông qua HUB thì cần bao nhiêu địa chỉ IP cho 5 trang thiết bị mạng này?",
    "options": [
      "2",
      "4",
      "1",
      "5"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 4.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q184",
    "question": "Cho địa chỉ IP của một máy tính trong mạng LAN có dạng 192.168.255.252/255.255.255.0. Hỏi máy tính này có địa chỉ Subnetmask nào sau đây?",
    "options": [
      "192.168.255.255",
      "192.168.255.0",
      "192.168.0.0",
      "255.255.255.0"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 255.255.255.0.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q185",
    "question": "Routers định tuyến gói dữ liệu ở tầng nào trong mô hình TCP/IP?",
    "options": [
      "Layer 3",
      "Layer 1",
      "Layer 4",
      "Layer 2"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Layer 3.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q186",
    "question": "Công nghệ LAN nào sử dụng CSMA/CD?",
    "options": [
      "Ethernet",
      "Các phương án khác đều đúng",
      "Token Ring",
      "FDDI"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Ethernet.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q187",
    "question": "Trang thiết bị mạng nào làm giảm bớt sự va chạm (collisions)?",
    "options": [
      "Switch",
      "Hub",
      "Các phương án khác đều đúng",
      "NIC"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Switch.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q188",
    "question": "Công nghệ mạng LAN nào được sử dụng rộng rãi nhất hiện nay?",
    "options": [
      "Token Ring",
      "FDDI",
      "ArcNet",
      "Ethernet"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Ethernet.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q189",
    "question": "Phần nào trong địa chỉ IP được ROUTER sử dụng khi tìm đường đi?",
    "options": [
      "Router address (địa chỉ của ROUTER)",
      "Network address (địa chỉ mạng)",
      "FDDI",
      "Host address"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Network address (địa chỉ mạng).",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q190",
    "question": "Địa chỉ nào là địa chỉ Broadcast của lớp C?",
    "options": [
      "190.44.255.255",
      "190.12.253.255",
      "129.219.145.255",
      "221.218.253.255"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 221.218.253.255.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q191",
    "question": "Trong HEADER của IP PACKET có chứa :",
    "options": [
      "Source and Destination addresses",
      "Source address",
      "Không chứa địa chỉ nào cả",
      "Destination address"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Source and Destination addresses.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q192",
    "question": "Tầng nào trong mô hình TCP/IP đóng gói dữ liệu kèm theo IP HEADER?:",
    "options": [
      "Layer 3",
      "Layer 4",
      "Layer 1",
      "Layer 2"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Layer 3.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q193",
    "question": "Địa chỉ 139.219.255.255 là địa chỉ gì?",
    "options": [
      "Broadcast lớp A",
      "Broadcast lớp C",
      "Broadcast lớp B",
      "Host lớp B"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Broadcast lớp B.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q194",
    "question": "Độ dài của địa chỉ MAC là?",
    "options": [
      "24 bits",
      "8 bits",
      "36 bits",
      "48 bits"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 48 bits.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q195",
    "question": "Cho địa chỉ IP của một máy tính trong mạng LAN có dạng 192.168.255.253/255.255.255.0. Hỏi máy tính này có địa chỉ quảng bá nào sau đây?",
    "options": [
      "192.168.255.255",
      "192.168.0.0",
      "192.168.255.0",
      "255.255.255.0"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 192.168.255.255.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q196",
    "question": "Địa chỉ IP nào sau đây là hợp lệ:",
    "options": [
      "192.168.1.2",
      "Các phương án khác đều đúng",
      "255.255.255.254",
      "10.20.30.40"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "192.168.1.2 (Lớp C private) và 10.20.30.40 (Lớp A private) là các địa chỉ IP hợp lệ. Nguồn blog chọn đáp án 'Các phương án khác đều đúng'.",
    "examNote": "Lưu ý kỹ thuật: 255.255.255.254 thực tế thuộc dải 240–255 (Lớp E thử nghiệm) và thường dùng làm Subnet Mask /31 chứ không gán làm IP host thông thường; tuy nhiên trong bộ 108 câu (Câu 56) đáp án tô đỏ là 'Các phương án khác đều đúng'.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q197",
    "question": "Thiết bị mạng nào sau đây là không thể thiếu được trong mạng Internet (là thành phần cơ bản tạo lên mạng Internet)",
    "options": [
      "ROUTER",
      "HUB",
      "SWITCH",
      "BRIGDE"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: ROUTER.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q198",
    "question": "Địa chỉ IP nào sau đây thuộc lớp C:",
    "options": [
      "10.0.0.1",
      "190.184.254.20",
      "195.148.21.10",
      "225.198.20.10"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 195.148.21.10.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q199",
    "question": "Lệnh PING dùng để:",
    "options": [
      "Kiểm tra các máy tính có đĩa cứng hay không",
      "Các phương án khác đều đúng",
      "Kiểm tra các máy tính có hoạt động tốt hay không",
      "Kiểm tra các máy tính trong mạng có liên thông không"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Kiểm tra các máy tính trong mạng có liên thông không.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q200",
    "question": "Lệnh nào sau đây cho biết địa chỉ IP của máy tính:",
    "options": [
      "IP",
      "FTP",
      "IPCONFIG",
      "TCP_IP"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: IPCONFIG.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q201",
    "question": "Trong mạng máy tính dùng giao thức TCP/IP và đều dùng Subnet Mask là 255.255.255.0 thì cặp máy tính nào sau đây liên thông (cùng mạng)?",
    "options": [
      "192.168.15.1 và 192.168.15.254",
      "172.25.11.1 và 172.26.11.2",
      "192.168.1.3 và 192.168.100.1",
      "192.168.100.15 và 192.186.100.16"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 192.168.15.1 và 192.168.15.254.",
    "examNote": "File gốc '108 câu hỏi...docx' (Câu 61) bị gõ thiếu vế hỏi cuối sau '255.255.255.0', đã được bổ sung rõ ý để làm bài.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q202",
    "question": "Trong mạng máy tính dùng giao thức TCP/IP và đều dùng Subnet Mask là 255.255.255.240 thì cặp máy tính nào sau đây liên thông?",
    "options": [
      "192.1.1.254 và 192.1.100.234",
      "192.168.1.1 và 192.168.1.254",
      "192.1.1.247 và 192.1.1.254",
      "172.168.11.1 và 192.168.1.254"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 192.1.1.247 và 192.1.1.254.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q203",
    "question": "Để kiểm tra hoạt động của máy chủ DHCP trong việc cấp phát các địa chỉ IP, ta sử dụng cách thức nào sau đây.",
    "options": [
      "Từ máy Client sử dụng Ping đến máy chủ DHCP",
      "Sử dụng lệnh IPCONFIG tại các Client",
      "Sử dụng lệnh Telnet đến máy chủ DHCP",
      "Các phương án khác đều đúng"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Để kiểm tra xem Client đã nhận được cấu hình IP từ DHCP Server chưa (IP, Subnet Mask, Gateway, DNS, Lease time...), tại Client ta dùng lệnh ipconfig (hoặc ipconfig /all).",
    "examNote": "Nguồn blog (108 câu) tô đỏ 'a. Ping đến DHCP', nhưng ipconfig mới xem được thông tin cấp phát IP động tại client.",
    "lecture": 3,
    "bloom": "van-dung"
  },
  {
    "id": "q204",
    "question": "Chuẩn IEEE sử dụng cho Ethernet là?",
    "options": [
      "802.3",
      "802.6",
      "802.5",
      "802.4"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 802.3.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q205",
    "question": "Router là thiết bị hoạt động tại tầng?",
    "options": [
      "Vật lý (Physical)",
      "Liên kết dữ liệu (Data-link)",
      "Mạng (Network)",
      "Giao vận (Transport)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Mạng (Network).",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q206",
    "question": "Cho một mạng máy tính gồm 14 máy. Hỏi cần sử dụng bao nhiêu bit của phần máy để ấn định địa chỉ IP cho tất cả các máy tính trong mạng một cách hiệu quả?",
    "options": [
      "6bit",
      "5bit",
      "3bit",
      "4bit"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 4bit.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q207",
    "question": "Router thực hiện chức năng?",
    "options": [
      "Chọn đường đi và chuyển gói",
      "Lọc và nén dữ liệu",
      "Sửa lỗi",
      "Mã hóa dữ liệu"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Chọn đường đi và chuyển gói.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q208",
    "question": "Địa chỉ MAC có chiều dài?",
    "options": [
      "48 bit",
      "32 bit",
      "128 bit",
      "64 bit"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 48 bít.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q209",
    "question": "Địa chỉ MAC sử dụng tại tầng?",
    "options": [
      "Liên kết dữ liệu (Data-link)",
      "Mạng (Network)",
      "Vật lý (Physical)",
      "Ứng dụng (Application)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Liên kết dữ liệu (Data-link).",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q210",
    "question": "Địa chỉ IPv4 có chiều dài?",
    "options": [
      "48 bit",
      "16 bit",
      "64 bit",
      "32 bit"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 32 bít.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q211",
    "question": "Phần mạng trong địa chỉ lớp A (chuẩn) có chiều dài?",
    "options": [
      "4 bit",
      "8 bit",
      "24 bit",
      "16 bit"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 8 bít.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q212",
    "question": "Địa chỉ lớp A (chuẩn) có mặt nạ mạng (subnetmask) là?",
    "options": [
      "255.255.0.0",
      "255.0.0.0",
      "255.255.255.0",
      "255.255.255.255"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Quy tắc phân lớp IPv4 chuẩn: Lớp A (1–126, /8, 255.0.0.0), Lớp B (128–191, /16, 255.255.0.0), Lớp C (192–223, /24, 255.255.255.0), Lớp D (224–239, Multicast), Lớp E (240–255). Đáp án đúng: 255.0.0.0.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q213",
    "question": "Cho trước 2 địa chỉ IP và mặt nạ mạng, muốn xác định địa chỉ mạng của hai địa chỉ IP trên ta sử dụng phép toán?",
    "options": [
      "OR",
      "AND",
      "XOR",
      "NOT"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: AND.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q214",
    "question": "Địa chỉ 149.16.1.9 là địa chỉ lớp?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: B.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q215",
    "question": "Trình tự đóng gói dữ liệu khi truyền từ máy A đến máy B là?",
    "options": [
      "Data, packet, segment, frame, bit.",
      "Data, segment, frame, packet, bit.",
      "Data, frame, packet, segment, bit.",
      "Data, segment, packet, frame, bit."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Data, segment, packet, frame, bit..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q216",
    "question": "Một máy chủ DHCP cần cấp phát tự động và đầy đủ các thông số nào sau đây cho các máy tính trong mạng?",
    "options": [
      "Địa chỉ IP, Subnet Mask, DNS Server",
      "Địa chỉ IP, Subnet Mask, Default Gateway, Địa chỉ quảng bá",
      "Địa chỉ IP, Subnet Mask, Default Gateway, DNS Server",
      "Địa chỉ IP, Default Gateway, DNS Server, Địa chỉ mạng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Địa chỉ IP, Subnet Mask, Default Gateway, DNS Server.",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q217",
    "question": "WAN là từ viết tắt của thuật ngữ nào sau đây?",
    "options": [
      "Wide Arena Network.",
      "Wide Area Network.",
      "Wide Area News.",
      "World Area Network."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Wide Area Network..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q218",
    "question": "LAN là từ viết tắt của thuật ngữ nào sau đây?",
    "options": [
      "Local Area Network.",
      "Local Area News.",
      "Local Arena Network.",
      "Logical Area Network."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Local Area Network..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q219",
    "question": "Lệnh Ping sử dụng giao thức nào sau đây?",
    "options": [
      "ARP.",
      "ICMP",
      "RARP.",
      "FTP."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: ICMP.",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q220",
    "question": "Địa chỉ nào bên dưới là địa chỉ loopback?",
    "options": [
      "172.0.0.1",
      "150.5.0.3",
      "203.100.60.1",
      "127.0.0.1"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 127.0.0.1.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q221",
    "question": "Đầu cắm kết nối mạng của máy tính sử dụng chuẩn nào dưới đây?",
    "options": [
      "V35.",
      "RJ-11.",
      "RJ-45.",
      "X21."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: RJ-45..",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q222",
    "question": "Hub, Repeater hoạt động tại tầng?",
    "options": [
      "Mạng (Network)",
      "Liên kết dữ liệu (Data-link).",
      "Vật lý (Physical).",
      "Giao vận (Transport)."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Vật lý (Physical)..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q223",
    "question": "Repeater dùng để làm gì?",
    "options": [
      "Mã hóa dữ liệu",
      "Khuếch đại tín hiệu.",
      "Chống nghẽn mạng.",
      "Lọc dữ liệu."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Khuếch đại tín hiệu..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q224",
    "question": "Tiện ích dùng để kiểm tra thông mạng là?",
    "options": [
      "Arp.",
      "Route.",
      "Netstat.",
      "Ping."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Ping..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q225",
    "question": "Dữ liệu truyền từ máy tính A đến máy tính B phải trải qua quá trình nào sau đây?",
    "options": [
      "Nén và đóng gói dữ liệu.",
      "Kiểm tra dữ liệu.",
      "Lọc dữ liệu.",
      "Phân tích dữ liệu."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Nén và đóng gói dữ liệu..",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q226",
    "question": "Đơn vị dữ liệu tại tầng application là?",
    "options": [
      "Frame.",
      "Segment.",
      "Packet.",
      "Data."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Data..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q227",
    "question": "Hãy chọn câu chính xác nhất trong các câu sau đây?",
    "options": [
      "DNS dùng để thiết lập kết nối Internet",
      "DNS trợ giúp cho truy cập Internet đơn giản nhất mà không cần các kỹ thuật khác",
      "Mỗi một máy tính phân giải tên/địa chỉ (ví dụ: gateway, router) phải có khả năng liên lạc được với ít nhất một DNS",
      "DNS dùng để thiết lập tên định danh đến máy chủ trên mạng"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Mỗi một máy tính phân giải tên/địa chỉ (ví dụ: gateway, router) phải có khả năng liên lạc được với ít nhất một DNS.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q228",
    "question": "Hai máy tính nối trực tiếp với nhau sử dụng loại cáp nào dưới đây?",
    "options": [
      "Cáp xoắn.",
      "Cáp đồng trục.",
      "Cáp chéo.",
      "Cáp thẳng."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Cáp chéo..",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q229",
    "question": "Cho địa chỉ IP 192.168.1.32/27. Dãy địa chỉ IP có thể gán cho máy tính là?",
    "options": [
      "192.168.1.32 – 192.168.1.64",
      "192.168.1.33 – 192.168.1.62",
      "192.168.1.32 – 192.168.1.62",
      "192.168.1.33 – 192.168.1.63"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Mạng 192.168.1.32/27 có bước nhảy = 32 -> Network ID: .32, Broadcast: .63. Do đó dải IP hợp lệ gán cho host là từ .33 đến .62.",
    "examNote": "Nguồn blog (108 câu) tô đỏ nhầm 'd. 192.168.1.33 – 192.168.1.63' (bao gồm cả địa chỉ broadcast .63).",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q230",
    "question": "Giao thức dùng để phân giải từ địa chỉ IP sang địa chỉ MAC là?",
    "options": [
      "ARP.",
      "ICMP.",
      "RARP.",
      "TCP."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: ARP..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q231",
    "question": "Đơn vị cơ bản dùng để đo tốc độ truyền dữ liệu là?",
    "options": [
      "Byte.",
      "b/s.",
      "bit.",
      "Hz."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: b/s..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q232",
    "question": "Địa chỉ IP nào bên dưới có cùng địa chỉ mạng với địa chỉ 192.168.1.10/24?",
    "options": [
      "192.168.11.12/24",
      "192.168.10.1/24",
      "192.168.1.32/24",
      "192.168.1.256/24"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 192.168.1.32/24.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q233",
    "question": "Thứ tự các lớp từ cao đến thấp trong mô hình TCP/IP?",
    "options": [
      "Application – Transport – Network Access – Internet.",
      "Application – Internet – Transport – Network Access.",
      "Application – Transport – Internet – Network Access .",
      "Application –Network Access – Internet – Transport."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Application – Transport – Internet – Network Access ..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q234",
    "question": "Cho biết địa chỉ broadcast trong mạng 192.168.1.128/26?",
    "options": [
      "192.168.1.191",
      "192.168.1.193",
      "192.168.1.192",
      "192.168.1.190"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "ip-subnetting",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: 192.168.1.191.",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q235",
    "question": "Chọn phát biểu đúng?",
    "options": [
      "10Base-T sử dụng cáp xoắn cặp có độ dài tối đa 100m, tốc độ truyền 10Mb/s.",
      "100Base-TX sử dụng cáp xoắn cặp có độ dài tối đa 50m, tốc độ truyền 10Mb/s.",
      "100Base-FX sử dụng cáp quang có độ dài tối đa 2000m, tốc độ truyền 100Mb/s.",
      "10Base-2 sử dụng cáp đồng trục có độ dài tối đa 500m, tốc độ truyền 10Mb/s."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 10Base-T sử dụng cáp xoắn cặp có độ dài tối đa 100m, tốc độ truyền 10Mb/s..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q236",
    "question": "Chọn phát biểu đúng?",
    "options": [
      "100Base-TX sử dụng cáp xoắn cặp có độ dài tối đa 100m, tốc độ truyền 100Mb/s.",
      "10Base-2 sử dụng cáp đồng trục có độ dài tối đa 400m, tốc độ truyền 10Mb/s.",
      "1000Base-SX sử dụng cáp quang có độ dài tối đa 450m, tốc độ truyền 1000Mb/s.",
      "1000Base-T sử dụng cáp xoắn cặp có độ dài tối đa 100m, tốc độ truyền 1000Mb/s."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "1000Base-T truyền tốc độ 1000 Mb/s (1 Gbps) trên cáp xoắn đôi (Cat5e/6) tối đa 100 m.",
    "examNote": "Lưu ý kỹ thuật: Phương án A ('100Base-TX sử dụng cáp xoắn cặp có độ dài tối đa 100m, tốc độ truyền 100Mb/s') cũng đúng theo chuẩn IEEE 802.3u; trong bộ 108 câu (Câu 96) nguồn blog chỉ tô đỏ phương án D.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q237",
    "question": "DHCP dùng để?",
    "options": [
      "Truy cập web.",
      "Phân giải tên miền.",
      "Gửi thư điện tử.",
      "Cấp phát IP động."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Cấp phát IP động..",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q238",
    "question": "Mạng máy tính là gì? hãy chọn đáp án chính xác nhất sau đây:",
    "options": [
      "Các phương án khác đều đúng",
      "Là nhóm các máy tính, kết nối bởi các phương tiện truyền dẫn, đảm bảo truyền thông dữ liệu dễ dàng",
      "Là nhóm các máy tính",
      "Là nhóm các máy tính, kết nối bởi các phương tiện truyền dẫn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Là nhóm các máy tính, kết nối bởi các phương tiện truyền dẫn, đảm bảo truyền thông dữ liệu dễ dàng.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q239",
    "question": "Các giao thức hoạt động tại tầng Transport?",
    "options": [
      "FTP, HTTP.",
      "SMTP, FTP.",
      "TCP, UDP.",
      "DNS, TFTP."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: TCP, UDP..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q240",
    "question": "TCP là giao thức?",
    "options": [
      "Phi kết nối (Connectionless)",
      "Hướng kết nối (Connection-oriented)",
      "Định tuyến (Routing)",
      "Không tin cậy"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Hướng kết nối (Connection-oriented).",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q241",
    "question": "UDP là giao thức?",
    "options": [
      "Phi kết nối (Connectionless)",
      "Tin cậy.",
      "Định tuyến (Routing).",
      "Hướng kết nối (Connection-oriented)."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Phi kết nối (Connectionless).",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q242",
    "question": "DNS sử dụng cổng?",
    "options": [
      "21.",
      "20.",
      "53.",
      "69."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 53..",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q243",
    "question": "DNS dùng để?",
    "options": [
      "Định tuyến.",
      "Duyệt web.",
      "Cấp phát IP tĩnh.",
      "Phân giải tên miền."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: Phân giải tên miền..",
    "lecture": 3,
    "bloom": "nho"
  },
  {
    "id": "q244",
    "question": "Công ty ABC có hai mạng LAN. LAN 1 sử dụng địa chỉ 172.16.0.0/16. LAN 2 sử dụng địa chỉ 192.168.1.0/24. Công ty muốn kết nối 2 mạng LAN đó với nhau thì sử dụng thiết bị nào?",
    "options": [
      "Firewall.",
      "Hub/Repeater.",
      "Router.",
      "Bridge/Switch."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Router..",
    "lecture": 2,
    "bloom": "van-dung"
  },
  {
    "id": "q245",
    "question": "Cổng mặc định sử dụng cho FTP Server có giá trị là bao nhiêu?",
    "options": [
      "25 và 69.",
      "20 và 21 .",
      "80 và 8080.",
      "23 và 25."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "dns-dhcp-services",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Kiến thức mạng căn bản & mô hình OSI/TCP-IP. Đáp án đúng: 20 và 21 ..",
    "lecture": 3,
    "bloom": "hieu"
  },
  {
    "id": "q246",
    "question": "Chuẩn Fast Ethernet sử dụng trong mạng LAN có tốc độ truyền dữ liệu cơ bản bao nhiêu?",
    "options": [
      "1000Mbps.",
      "10Mbps.",
      "10000Mbps.",
      "100Mbps."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Chuẩn Fast Ethernet (IEEE 802.3u / 100BASE-TX) có tốc độ truyền dữ liệu cơ bản là 100 Mbps (Ethernet thường là 10 Mbps, Gigabit Ethernet là 1000 Mbps).",
    "examNote": "Nguồn blog (108 câu) tô đỏ nhầm 'b. 10Mbps'. Fast Ethernet chuẩn là 'd. 100Mbps'.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q247",
    "question": "Bộ giao thức TCP/IP gồm những lớp nào?",
    "options": [
      "Lớp Vật lý, Lớp Liên mạng, Lớp Giao vận, Lớp Ứng dụng.",
      "Lớp Truy nhập mạng, Lớp Liên kết dữ liệu, Lớp Giao vận, Lớp Ứng dụng.",
      "Lớp Truy nhập mạng, Lớp Liên mạng, Lớp Giao vận, Lớp Ứng dụng.",
      "Lớp Truy nhập mạng, Lớp Mạng, Lớp Giao vận, Lớp Ứng dụng ."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Mô hình TCP/IP gồm 4 lớp (từ dưới lên): Lớp Truy nhập mạng (Network Access) -> Lớp Liên mạng (Internet) -> Lớp Giao vận (Transport) -> Lớp Ứng dụng (Application).",
    "examNote": "Nguồn blog (108 câu) tô đỏ nhầm 'd. Lớp Mạng' (tên gọi của mô hình OSI) thay vì 'c. Lớp Liên mạng'.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q248",
    "question": "Lớp ứng dụng trong mô hình giao thức TCP/IP tương ứng với lớp/cụm các lớp nào trong mô hình OSI?",
    "options": [
      "Lớp Phiên.",
      "Lớp Ứng dụng, Lớp Trình diễn, Lớp Phiên.",
      "Lớp Ứng dụng.",
      "Lớp Ứng dụng, Lớp Trình diễn."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "network-basics",
    "sources": [
      "108-QTM"
    ],
    "explanation": "Dùng phép toán AND giữa IP và Subnet Mask để tìm Network ID, từ đó suy ra dải host khả dụng và địa chỉ Broadcast (tất cả bit host = 1). Đáp án: Lớp Ứng dụng, Lớp Trình diễn, Lớp Phiên..",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q249",
    "question": "Trong SNMP, Manager sử dụng cổng UDP nào để gửi yêu cầu Polling (Get/Set) và Agent sử dụng cổng UDP nào để gửi Trap?",
    "options": [
      "Polling: UDP 161; Trap: UDP 162",
      "Polling: UDP 162; Trap: UDP 161",
      "Polling: TCP 161; Trap: TCP 162",
      "Polling: UDP 160; Trap: UDP 161"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "snmp-management",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 1 (QTM-Chuong 1): Agent lắng nghe yêu cầu Poll/Get/Set trên cổng UDP 161, còn Manager lắng nghe thông báo Trap từ Agent trên cổng UDP 162.",
    "lecture": 1,
    "bloom": "nho"
  },
  {
    "id": "q250",
    "question": "Trong cây MIB của SNMP, OID bắt đầu từ nút gốc 1.3.6.1.2.1 tương ứng với nhánh nào?",
    "options": [
      "iso.org.dod.internet.private.enterprises",
      "iso.org.dod.internet.mgmt.mib-2",
      "iso.org.dod.internet.security.snmpV2",
      "iso.org.dod.internet.experimental"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "snmp-management",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 1: 1(iso).3(org).6(dod).1(internet).2(mgmt).1(mib-2). Nhánh private.enterprises là 1.3.6.1.4.1 (Cisco = .9, Microsoft = .311).",
    "lecture": 1,
    "bloom": "nho"
  },
  {
    "id": "q251",
    "question": "Trên Router Cisco, bộ nhớ nào dùng để lưu file cấu hình đang chạy (running-config) và bảng định tuyến (bị mất dữ liệu khi mất điện)?",
    "options": [
      "NVRAM",
      "Flash",
      "ROM",
      "RAM (DRAM)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 2: RAM/DRAM lưu IOS đang chạy, running-config, bảng định tuyến, bảng ARP (mất khi tắt nguồn). NVRAM lưu startup-config; Flash lưu IOS image; ROM lưu Bootstrap/POST/ROMMON.",
    "lecture": 2,
    "bloom": "nho"
  },
  {
    "id": "q252",
    "question": "Khi kết nối cổng Console của Router với cổng COM trên PC bằng cáp Rollover, thông số mặc định của Terminal là gì?",
    "options": [
      "9600 bps, 8 data bits, None parity, 1 stop bit (9600-8-N-1)",
      "115200 bps, 8 data bits, Even parity, 1 stop bit",
      "9600 bps, 7 data bits, Odd parity, 2 stop bits",
      "19200 bps, 8 data bits, None parity, 1 stop bit"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 2: Cổng Console chuẩn dùng cáp Rollover RJ45-DB9 với cấu hình Terminal mặc định 9600-8-N-1, Flow control: None.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q253",
    "question": "Khi kết nối trực tiếp hai Router bằng cáp Serial, đầu cáp nào bắt buộc phải cấu hình lệnh 'clock rate'?",
    "options": [
      "Đầu DTE",
      "Đầu DCE",
      "Cả hai đầu DTE và DCE",
      "Không cần cấu hình clock rate"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 2: Thiết bị/đầu cáp DCE (Data Communications Equipment) chịu trách nhiệm cấp xung đồng bộ bằng lệnh 'clock rate <tốc_độ>' trong chế độ config-if.",
    "lecture": 2,
    "bloom": "hieu"
  },
  {
    "id": "q254",
    "question": "Trong bài Lab cấu hình DHCP Relay trên Router Cisco để chuyển tiếp yêu cầu cấp IP từ LAN khác sang DHCP Server có IP 192.168.1.5, ta cấu hình lệnh nào?",
    "options": [
      "Vào Global config: ip dhcp relay 192.168.1.5",
      "Vào interface cổng LAN nhận gói Broadcast: ip helper-address 192.168.1.5",
      "Vào interface cổng WAN: ip forward-protocol 192.168.1.5",
      "Vào router rip: network 192.168.1.5"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Lab 2/4/5 (Thực hành Chương 2): Lệnh 'ip helper-address <IP_DHCP_Server>' được gõ tại cổng (interface) của Router nơi tiếp nhận gói DHCPDISCOVER broadcast từ client.",
    "lecture": 3,
    "bloom": "van-dung"
  },
  {
    "id": "q255",
    "question": "Trong bài Lab 6 cấu hình PAT/NAT Overload trên Router Cisco, câu lệnh nào ánh xạ mạng nội bộ (ACL 10) ra dải địa chỉ công cộng POOL-1 dùng chung một IP?",
    "options": [
      "ip nat inside source list 10 pool POOL-1 overload",
      "ip nat outside source list 10 pool POOL-1",
      "ip nat pool list 10 overload",
      "access-list 10 nat inside overload"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Lab 6: Đánh dấu cổng 'ip nat inside' / 'ip nat outside', tạo ACL permit mạng LAN, tạo 'ip nat pool', rồi dùng 'ip nat inside source list 10 pool POOL-1 overload'.",
    "lecture": 3,
    "bloom": "van-dung"
  },
  {
    "id": "q256",
    "question": "Trong bài Lab 7 (Inter-VLAN Routing trên Switch Layer 3 và Router-on-a-stick), lệnh nào bắt buộc phải bật trên Switch Layer 3 để định tuyến giữa các VLAN?",
    "options": [
      "ip routing",
      "router rip",
      "switchport mode trunk",
      "no shutdown"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "cisco-routing",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Lab 7: Trên Switch Layer 3 (DSW1), ngoài việc tạo interface vlan và đặt IP gateway cho từng VLAN, phải bật lệnh 'ip routing' ở Global config thì Switch L3 mới định tuyến được giữa các VLAN.",
    "lecture": 3,
    "bloom": "van-dung"
  },
  {
    "id": "q257",
    "question": "Trên chuẩn ổ đĩa MBR (Master Boot Record), tối đa một đĩa vật lý có thể chia thành bao nhiêu phân vùng (partition) chính?",
    "options": [
      "128 Primary partitions",
      "4 Primary partitions (hoặc 3 Primary + 1 Extended)",
      "2 Primary + 2 Extended",
      "Không giới hạn"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Quản lý đĩa: MBR hỗ trợ tối đa 4 Primary partitions (hoặc 3 Primary + 1 Extended chứa nhiều Logical drives), kích thước ổ tối đa ~2 TB. GPT hỗ trợ tới 128 Primary partitions.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q258",
    "question": "Hệ thống tệp tin ReFS (Resilient File System) trên Windows Server 2012 R2 KHÔNG hỗ trợ tính năng nào sau đây?",
    "options": [
      "Khắc phục lỗi dữ liệu tự động trên Storage Spaces",
      "Nén (Compression), mã hóa EFS và Disk Quota",
      "Kích thước tệp và phân vùng cực lớn",
      "Hoạt động trên phân vùng lưu trữ dữ liệu"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "disk-file-print",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Quản lý đĩa: ReFS được thiết kế chống hỏng dữ liệu (resilience) nhưng KHÔNG hỗ trợ NTFS Compression, EFS Encryption, Disk Quota và không thể dùng để boot hệ điều hành.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q259",
    "question": "Chính sách mật khẩu mặc định trong Windows Server 2012 R2 Domain (Default Domain Policy) quy định độ dài tối thiểu (Minimum password length) và tuổi mật khẩu tối đa (Maximum password age) là bao nhiêu?",
    "options": [
      "7 ký tự và 42 ngày",
      "8 ký tự và 30 ngày",
      "6 ký tự và 90 ngày",
      "0 ký tự và Không giới hạn"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chính sách hệ thống & nhóm: Mặc định Default Domain Policy có Minimum password length = 7 ký tự, Enforce password history = 24, Maximum password age = 42 ngày, Minimum = 1 ngày, Complexity = Enabled.",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q260",
    "question": "Chu kỳ làm mới (refresh interval) mặc định của Group Policy trên máy Client/Member Server và trên Domain Controller lần lượt là:",
    "options": [
      "90 phút (Client) và 5 phút (DC)",
      "15 phút (Client) và 60 phút (DC)",
      "30 phút (Client) và 10 phút (DC)",
      "120 phút (Client) và 15 phút (DC)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chính sách nhóm: GPO tự động cập nhật ngầm mỗi 90 phút (+/- 30 phút ngẫu nhiên) đối với Client/Member Server, và mỗi 5 phút đối với Domain Controller (hoặc ép ngay bằng lệnh 'gpupdate /force').",
    "lecture": 5,
    "bloom": "nho"
  },
  {
    "id": "q261",
    "question": "Khi cấu hình GPO, nếu cấp cha (Domain) bật 'Enforced' (No Override) trên một GPO và cấp con (OU) bật 'Block Inheritance', GPO nào sẽ thắng khi có xung đột?",
    "options": [
      "GPO bị Block Inheritance sẽ không bao giờ áp dụng",
      "GPO cấp cha có bật Enforced vẫn được áp dụng và ghi đè OU con",
      "Cả hai GPO đều bị vô hiệu hóa",
      "Người dùng phải chọn thủ công khi logon"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo nguyên tắc thừa kế GPO: 'Enforced' (No Override) luôn vượt qua (thắng) 'Block Inheritance', đảm bảo chính sách bắt buộc từ cấp Domain/Site không bị OU con chặn.",
    "lecture": 5,
    "bloom": "van-dung"
  },
  {
    "id": "q262",
    "question": "Trong Software Installation qua GPO, sự khác nhau giữa chế độ Assign (Gán) và Publish (Công bố) cho phần mềm .MSI là gì?",
    "options": [
      "Publish áp dụng được cho Computer; Assign chỉ áp dụng cho User",
      "Assign có thể gán cho User hoặc Computer (tự cài cho Computer hoặc hiện shortcut cho User); Publish chỉ dành cho User (cài qua Add/Remove Programs)",
      "Cả hai đều bắt buộc cài đặt ngay khi máy khởi động",
      "Assign dùng file .exe, Publish dùng file .msi"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chính sách nhóm: Assign áp dụng cho cả Computer (tự cài khi khởi động) và User (cài khi mở shortcut/file liên kết). Publish CHỈ áp dụng cho User (tự chọn cài trong Control Panel -> Programs).",
    "lecture": 5,
    "bloom": "hieu"
  },
  {
    "id": "q263",
    "question": "Trong mô hình bảo mật thông tin CIA (Security Triad), ba thuộc tính cốt lõi của an toàn thông tin là gì?",
    "options": [
      "Confidentiality, Integrity, Availability",
      "Control, Inspection, Authentication",
      "Confidentiality, Identification, Authorization",
      "Cryptography, Intrusion, Auditing"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 4 (Chapter 1 - CCNA Security): Tam giác bảo mật CIA gồm Confidentiality (Bí mật), Integrity (Toàn vẹn) và Availability (Sẵn sàng).",
    "lecture": 6,
    "bloom": "nho"
  },
  {
    "id": "q264",
    "question": "Kiểu tấn công DoS nào gửi các gói ICMP Echo Request giả mạo địa chỉ IP nguồn là IP của nạn nhân đến địa chỉ Broadcast của một mạng trung gian để làm ngập lụt nạn nhân bằng ICMP Echo Reply?",
    "options": [
      "SYN Flood Attack",
      "Teardrop Attack",
      "Smurf Attack",
      "Buffer Overflow"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 4 (Chapter 1): Smurf Attack lợi dụng ICMP Broadcast + IP Spoofing (giả IP nguồn = nạn nhân) để khuếch đại lưu lượng Echo Reply dội ngược về nạn nhân. Teardrop sửa sai fragment offset; SYN Flood gửi hàng loạt TCP SYN.",
    "lecture": 6,
    "bloom": "hieu"
  },
  {
    "id": "q265",
    "question": "Về vị trí đặt ACL (Access Control List) trên Router theo khuyến nghị của Cisco, phát biểu nào là đúng?",
    "options": [
      "Standard ACL đặt gần nguồn nhất; Extended ACL đặt gần đích nhất",
      "Extended ACL đặt càng gần nguồn (source) càng tốt; Standard ACL đặt càng gần đích (destination) càng tốt",
      "Cả Standard và Extended đều phải đặt sát nguồn",
      "Cả Standard và Extended đều phải đặt sát đích"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 4 (Chapter 4): Extended ACL lọc chi tiết (IP nguồn/đích, giao thức, port) nên đặt gần nguồn để chặn sớm, tiết kiệm băng thông. Standard ACL chỉ lọc theo IP nguồn nên đặt gần đích để tránh chặn nhầm lưu lượng hợp lệ đi hướng khác.",
    "lecture": 6,
    "bloom": "hieu"
  },
  {
    "id": "q266",
    "question": "Số hiệu Standard IP ACL và Extended IP ACL dạng số (Numbered) lần lượt nằm trong khoảng nào?",
    "options": [
      "Standard: 1–99; Extended: 100–199",
      "Standard: 100–199; Extended: 1–99",
      "Standard: 1–50; Extended: 51–100",
      "Standard: 200–299; Extended: 300–399"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 4 (Chapter 4): Standard Numbered ACL dùng dải 1–99 (và mở rộng 1300–1999); Extended Numbered ACL dùng dải 100–199 (và mở rộng 2000–2699). Mọi ACL đều có câu lệnh 'deny any' ngầm ở cuối.",
    "lecture": 6,
    "bloom": "nho"
  },
  {
    "id": "q267",
    "question": "Trong Zone-Based Policy Firewall (ZBF) của Cisco IOS, ba hành động (Action) áp dụng cho lưu lượng đi qua Zone-Pair là gì?",
    "options": [
      "Permit, Deny, Log",
      "Inspect, Drop, Pass",
      "Allow, Block, Audit",
      "Accept, Reject, Forward"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 4 (Chapter 4): ZBF sử dụng C3PL với 3 hành động: Inspect (kiểm tra trạng thái stateful, tự động mở đường về), Drop (tương đương deny), Pass (tương đương permit một chiều không stateful).",
    "lecture": 6,
    "bloom": "hieu"
  },
  {
    "id": "q268",
    "question": "Sự khác biệt cơ bản nhất về chế độ triển khai và xử lý lưu lượng giữa IDS và IPS là gì?",
    "options": [
      "IDS chạy inline chặn gói tin ngay lập tức; IPS chạy promiscuous chỉ gửi cảnh báo",
      "IDS triển khai ở chế độ Promiscuous (nhận bản sao lưu lượng để phát hiện và cảnh báo); IPS triển khai Inline (nằm trên đường đi gói tin, có thể drop/chặn tấn công tức thì)",
      "IDS chỉ bảo vệ máy chủ Windows; IPS chỉ chạy trên Switch",
      "IDS không dùng chữ ký (signature); IPS chỉ dùng mật mã"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "topic": "policy-security",
    "sources": [
      "SLIDE-LAB"
    ],
    "explanation": "Theo Slide Chương 4 (Chapter 5): IDS hoạt động thụ động (Promiscuous Mode) nhận bản sao gói tin nên gói tấn công vẫn tới đích trước khi có phản ứng; IPS đặt trực tiếp trên đường truyền (Inline Mode) nên drop ngay gói tin vi phạm.",
    "lecture": 6,
    "bloom": "hieu"
  },
  {
    "id": "q269",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong 5 tác vụ quản trị mạng của mô hình ISO (FCAPS), tác vụ nào được coi là phức tạp nhất?",
    "options": [
      "Quản trị cấu hình (Configuration Management)",
      "Quản trị lỗi (Fault Management)",
      "Quản trị hiệu năng (Performance Management)",
      "Quản trị tài khoản (Accounting Management)"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương I khẳng định Fault Management (Quản trị lỗi) là tác vụ phức tạp nhất vì phải đối mặt với nhiều tình huống bất định qua 3 bước: xác định vị trí lỗi, cô lập phần mạng còn lại và xử lý sự cố."
  },
  {
    "id": "q270",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Quản trị hiệu năng (Performance Management) trong mô hình FCAPS gồm 3 bước theo thứ tự nào?",
    "options": [
      "Xác định vị trí -> Cô lập mạng -> Xử lý sự cố",
      "Tập hợp dữ liệu hoạt động -> Phân tích đưa ra thông số chuẩn -> Đặt ngưỡng đánh giá hiệu suất",
      "Tìm thông tin nhạy cảm -> Xác định điểm kết nối -> Bảo mật điểm kết nối",
      "Thống kê tài nguyên -> Ấn định hạn mức -> Tính toán chi phí"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương I nêu 3 bước Quản trị hiệu năng: (1) Tập hợp dữ liệu về trạng thái hoạt động, (2) Phân tích dữ liệu đưa ra thông số chuẩn, (3) Đặt ngưỡng đánh giá hiệu suất."
  },
  {
    "id": "q271",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Các phiên bản SNMPv1, SNMPv2 và SNMPv3 lần lượt ra đời vào những năm nào?",
    "options": [
      "1988, 1993, 2000",
      "1990, 1996, 2003",
      "1992, 1998, 2005",
      "1995, 1999, 2008"
    ],
    "correct": [
      1
    ],
    "explanation": "Theo Slide Chương I: SNMPv1 (1990), SNMPv2 (1996), SNMPv3 (2003 bổ sung xác thực và mã hóa)."
  },
  {
    "id": "q272",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong cấu trúc hệ thống quản trị mạng, thành phần nào đóng vai trò trung gian cho phép giám sát các thiết bị không hỗ trợ giao thức SNMP chuẩn?",
    "options": [
      "Agent",
      "MIB (Management Information Base)",
      "Proxy",
      "Syslog Server"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương I: Proxy đóng vai trò chuyển đổi thông tin/giao thức giữa NMS và các thiết bị không hỗ trợ trực tiếp giao thức quản trị (như SNMP)."
  },
  {
    "id": "q273",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi so sánh cơ chế Poll và Alert trong quản trị mạng, trường hợp nào sau đây sử dụng cả hai cơ chế Poll và Alert?",
    "options": [
      "Giao thức Syslog gửi log lỗi về máy chủ tập trung",
      "Chương trình NetworkView ping kiểm tra trạng thái các thiết bị định kỳ",
      "Giao thức Spanning Tree (STP) trao đổi gói BPDU định kỳ và gửi TCN khi cấu trúc liên kết thay đổi",
      "Quản trị viên chạy thủ công lệnh snmpget lấy tên thiết bị"
    ],
    "correct": [
      2
    ],
    "explanation": "Ví dụ trong Slide Chương I: Syslog dùng Alert, NetworkView ping dùng Poll, còn Spanning Tree Protocol (STP) dùng cả Poll (BPDU định kỳ) và Alert (TCN báo thay đổi topology)."
  },
  {
    "id": "q274",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong các đối tượng MIB-II sau, đối tượng nào có quyền truy cập READ_WRITE cho phép NMS thay đổi bằng lệnh snmpset?",
    "options": [
      "ifOperStatus (1.3.6.1.2.1.2.2.1.8)",
      "ifInOctets (1.3.6.1.2.1.2.2.1.10)",
      "ifAdminStatus (1.3.6.1.2.1.2.2.1.7)",
      "ifPhysAddress (1.3.6.1.2.1.2.2.1.6)"
    ],
    "correct": [
      2
    ],
    "explanation": "ifAdminStatus (trạng thái quản trị mong muốn: 1=UP, 2=DOWN, 3=TESTING) và sysName/sysLocation/sysContact có quyền READ_WRITE; còn ifOperStatus, ifInOctets, ifPhysAddress chỉ là READ_ONLY."
  },
  {
    "id": "q275",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Vì sao khi truy vấn một đối tượng vô hướng (scalar) như sysName (1.3.6.1.2.1.1.5) bằng snmpget, quản trị viên phải ghi hậu tố .0 thành 1.3.6.1.2.1.1.5.0?",
    "options": [
      "Vì .0 đại diện cho phiên bản SNMPv1",
      "Vì mọi đối tượng vô hướng trong MIB đều phải có chỉ số instance sub-id là .0",
      "Vì cổng 0 là cổng quản trị mặc định của Agent",
      "Vì đó là mật khẩu community string dạng số"
    ],
    "correct": [
      1
    ],
    "explanation": "Theo quy tắc MIB/SMI trong Slide Chương I, đối tượng scalar (chỉ có 1 thực thể duy nhất) luôn gắn hậu tố instance .0 ở cuối OID."
  },
  {
    "id": "q276",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Thao tác snmpgetnext trả về kết quả theo nguyên tắc nào và là nền tảng của lệnh nào?",
    "options": [
      "Trả về ngẫu nhiên một OID trong nhánh System; là nền tảng của snmpset",
      "Trả về đối tượng kế tiếp theo thứ tự từ điển (lexicographic order) trong cây MIB; là nền tảng của snmpwalk",
      "Gửi bản tin cảnh báo bất đồng bộ về NMS; là nền tảng của snmptrap",
      "Chỉ đọc các giá trị dạng Counter64; là nền tảng của ping"
    ],
    "correct": [
      1
    ],
    "explanation": "snmpgetnext duyệt tuần tự theo thứ tự từ điển (lexicographic) trên cây MIB nên công cụ snmpwalk dùng lặp lại GetNext để lấy toàn bộ bảng hoặc nhánh MIB."
  },
  {
    "id": "q277",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong bản tin phản hồi SNMP, giá trị ErrorStatus nào báo hiệu yêu cầu snmpset cố gắng ghi vào một đối tượng chỉ đọc?",
    "options": [
      "noSuchName (2)",
      "badValue (3)",
      "readOnly (4)",
      "tooBig (1)"
    ],
    "correct": [
      2
    ],
    "explanation": "Bảng mã lỗi SNMP ErrorStatus (0..5): 0=noError, 1=tooBig, 2=noSuchName, 3=badValue, 4=readOnly, 5=genErr."
  },
  {
    "id": "q278",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Sự khác biệt chính giữa bản tin Trap (SNMPv1/v2-Trap) và InformRequest (bổ sung ở SNMPv2) là gì?",
    "options": [
      "Trap dùng TCP còn InformRequest dùng UDP",
      "InformRequest yêu cầu NMS gửi lại bản tin xác nhận (Response/ACK) còn Trap thì không có xác nhận",
      "Trap chỉ gửi được tối đa 64 byte còn InformRequest không giới hạn",
      "InformRequest chỉ chạy trên SNMPv1"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương I: InformRequest giống Trap ở chỗ cảnh báo từ Agent/NMS nhưng yêu cầu bên nhận phản hồi xác nhận (Response) để đảm bảo độ tin cậy."
  },
  {
    "id": "q279",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong SNMPv1/v2c, để vừa cho phép NMS đọc nhánh MIB cụ thể, vừa giới hạn đúng địa chỉ IP của NMS được quyền truy cập Agent, người quản trị kết hợp các cơ chế nào?",
    "options": [
      "SNMP View và SNMP ACL kết hợp Community String",
      "Chỉ đặt mật khẩu enable secret trên Router",
      "Chỉ đổi cổng UDP 161 thành TCP 80",
      "Cấu hình Spanning Tree PortFast"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương I trình bày 3 lớp bảo mật SNMPv1/v2c: Community String (Read/Write/Trap), SNMP View (giới hạn nhánh MIB) và SNMP ACL (giới hạn IP NMS)."
  },
  {
    "id": "q280",
    "topic": "cisco-routing",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi Router Cisco mới khởi động nhưng không tìm thấy file cấu hình startup-config trong NVRAM, Router sẽ chuyển sang trạng thái nào?",
    "options": [
      "Chế độ ROM Monitor (rommon >)",
      "Chế độ Setup Mode (Initial Configuration Dialog)",
      "Chế độ Privileged EXEC (#) với đầy đủ định tuyến OSPF",
      "Router tắt nguồn tự động"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II (3 giai đoạn khởi động IOS): POST -> nạp IOS từ Flash -> đọc startup-config từ NVRAM; nếu NVRAM trống, Router hỏi vào Setup Mode."
  },
  {
    "id": "q281",
    "topic": "cisco-routing",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Nếu trên cùng một Router Cisco bạn cấu hình cả 'enable password cisco' và 'enable secret class', mật khẩu nào có hiệu lực khi gõ lệnh enable?",
    "options": [
      "enable password (cisco) được ưu tiên hơn",
      "enable secret (class) luôn được ưu tiên và tự động băm (MD5) trong running-config",
      "Router yêu cầu nhập cả hai mật khẩu liên tiếp",
      "Cả hai vô hiệu hóa lẫn nhau"
    ],
    "correct": [
      1
    ],
    "explanation": "Theo Slide Chương II: enable secret luôn có độ ưu tiên cao hơn enable password và được mã hóa mạnh hơn; lệnh service password-encryption không tác động lại enable secret."
  },
  {
    "id": "q282",
    "topic": "cisco-routing",
    "lecture": 2,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Cáp Console (Rollover) dùng để cấu hình Router/Switch Cisco có sơ đồ bấm dây 8 chân RJ-45 giữa hai đầu như thế nào?",
    "options": [
      "Nối thẳng 1-1, 2-2, ..., 8-8",
      "Chỉ đổi cặp dây 1-2 sang 3-6",
      "Đảo ngược hoàn toàn thứ tự chân từ 1–8 sang 8–1",
      "Chỉ nối 4 chân 1, 2, 3, 6"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương II: Cáp Rollover đảo ngược hoàn toàn pinout 1-8, 2-7, 3-6, 4-5, 5-4, 6-3, 7-2, 8-1."
  },
  {
    "id": "q283",
    "topic": "cisco-routing",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Chức năng nào sau đây là chức năng PHỤ của Router theo Slide Chương II (bên cạnh 2 chức năng chính là tìm đường đi và chuyển tiếp gói tin)?",
    "options": [
      "Khuếch đại tín hiệu điện tầng vật lý không cần xử lý gói tin",
      "Hỗ trợ QoS, kiểm soát tắc nghẽn, thực hiện NAT/DHCP, lọc gói ACL và chặn broadcast liên mạng",
      "Cung cấp bộ nhớ ROM lưu ảnh hệ điều hành cho PC trong LAN",
      "Chia Collision Domain trên từng chân hub thụ động"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II liệt kê 5 chức năng phụ của Router: hỗ trợ QoS, kiểm soát tắc nghẽn, thực hiện NAT/DHCP, lọc gói (ACL) và chặn gói broadcast giữa các mạng."
  },
  {
    "id": "q284",
    "topic": "cisco-routing",
    "lecture": 2,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "So sánh giá trị Administrative Distance (AD) mặc định của Static Route khi chỉ rõ cổng ra (outgoing interface) và khi chỉ rõ địa chỉ next-hop IP là bao nhiêu?",
    "options": [
      "Đều bằng 1",
      "Đều bằng 0",
      "Outgoing interface có AD = 0, Next-hop IP có AD = 1",
      "Outgoing interface có AD = 1, Next-hop IP có AD = 110"
    ],
    "correct": [
      2
    ],
    "explanation": "Theo bảng AD chuẩn Cisco trong Slide Chương II: Connected = 0, Static (outgoing interface) = 0, Static (next-hop IP) = 1."
  },
  {
    "id": "q285",
    "topic": "cisco-routing",
    "lecture": 2,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Để cấu hình một tuyến đường tĩnh dự phòng (Floating Static Route) tới mạng 172.16.2.0/24 qua next-hop 10.0.0.2 chỉ hoạt động khi tuyến OSPF (AD=110) bị mất, lệnh nào đúng?",
    "options": [
      "ip route 172.16.2.0 255.255.255.0 10.0.0.2",
      "ip route 172.16.2.0 255.255.255.0 10.0.0.2 90",
      "ip route 172.16.2.0 255.255.255.0 10.0.0.2 130",
      "ip route 172.16.2.0 0.0.0.255 10.0.0.2 110"
    ],
    "correct": [
      2
    ],
    "explanation": "Floating Static Route cần có AD lớn hơn AD của giao thức chính (OSPF = 110). Giá trị 130 (> 110) khiến route tĩnh đứng dự phòng trong cấu hình và chỉ vào bảng định tuyến khi route OSPF mất."
  },
  {
    "id": "q286",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Giá trị Administrative Distance (AD) mặc định trên Router Cisco của lần lượt Internal EIGRP, OSPF và RIP là bao nhiêu?",
    "options": [
      "90, 110, 120",
      "110, 120, 90",
      "20, 110, 120",
      "100, 115, 120"
    ],
    "correct": [
      0
    ],
    "explanation": "Bảng AD chuẩn Cisco: Internal EIGRP = 90, IGRP = 100, OSPF = 110, IS-IS = 115, RIP = 120."
  },
  {
    "id": "q287",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong giao thức RIP, chu kỳ gửi bảng định tuyến cập nhật định kỳ và số hop tối đa hợp lệ (vẫn đi được) lần lượt là bao nhiêu?",
    "options": [
      "10 giây và tối đa 255 hop",
      "30 giây và tối đa 15 hop (16 hop = unreachable)",
      "60 giây và tối đa 16 hop",
      "5 giây và tối đa 100 hop"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II (Lab 3): RIP dùng thuật toán Bellman-Ford, gửi bản tin định kỳ mỗi 30 giây, hop count tối đa 15 (metric = 16 coi như không tới được)."
  },
  {
    "id": "q288",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong cấu hình VLAN trên Switch Cisco, hai khoảng VLAN ID 1–1001 và 1002–1005 tương ứng với loại VLAN nào?",
    "options": [
      "1–1001 là Extended VLAN; 1002–1005 là Native VLAN",
      "1–1001 là Normal Range VLAN; 1002–1005 dành riêng cho Token Ring / FDDI (không xóa được)",
      "1–1001 dùng riêng cho VTP Transparent; 1002–1005 dành cho Router-on-a-stick",
      "Cả hai khoảng đều bị cấm sử dụng (reserved)"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II: 0 và 4095 reserved; 1–1001 là Normal VLAN (VLAN 1 là mặc định); 1002–1005 dành cho Token Ring/FDDI; 1006–4094 là Extended VLAN."
  },
  {
    "id": "q289",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Phát biểu nào sau đây ĐÚNG về giao thức CDP (Cisco Discovery Protocol)?",
    "options": [
      "CDP là giao thức định tuyến Link-State thay thế OSPF",
      "CDP là giao thức độc quyền của Cisco hoạt động ở Tầng 2 dùng để khám phá thông tin thiết bị Cisco kết nối trực tiếp",
      "CDP hoạt động ở Tầng 4 TCP cổng 179 để định tuyến liên AS",
      "CDP đồng bộ cấu hình VLAN giữa các Switch như VTP"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II nhấn mạnh: CDP hoạt động ở Tầng 2 (Data Link), giúp xem thiết bị Cisco láng giềng qua 'show cdp neighbors' và KHÔNG phải giao thức định tuyến."
  },
  {
    "id": "q290",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "4 bước hoạt động chuẩn của giao thức định tuyến OSPF diễn ra theo thứ tự nào?",
    "options": [
      "Tính Dijkstra -> Chọn Router-ID -> Thiết lập Neighbor -> Đồng bộ LSDB",
      "Thiết lập Router-ID -> Thiết lập quan hệ láng giềng (Neighbor) -> Trao đổi LSA xây dựng LSDB -> Chạy Dijkstra lập bảng định tuyến",
      "Gửi toàn bộ bảng định tuyến mỗi 30s -> Chạy Bellman-Ford -> Đặt hold-down timer",
      "Gán VLAN trunking -> Bật ip routing -> Gán metric hop count"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II (Mục OSPF): (1) Thiết lập Router-ID -> (2) Thiết lập Neighbor (Hello) -> (3) Đồng bộ hóa LSDB qua LSA -> (4) Chạy thuật toán Dijkstra (SPF) tạo bảng định tuyến."
  },
  {
    "id": "q291",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi xóa một VLAN bằng lệnh 'no vlan 20', điều gì xảy ra với các cổng Access đang được gán vào VLAN 20 đó?",
    "options": [
      "Các cổng tự động chuyển về VLAN 1 mặc định và hoạt động bình thường",
      "Các cổng trở thành cổng mồ côi (orphan ports / inactive) cho tới khi được gán lại vào VLAN hợp lệ khác",
      "Switch tự động xóa cấu hình giao diện vật lý khỏi BIOS",
      "Các cổng chuyển thành cổng Trunk IEEE 802.1Q"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II lưu ý: khi xóa VLAN, port thuộc VLAN bị xóa trở thành orphan port (không truyền được dữ liệu) chứ không tự nhảy về VLAN 1."
  },
  {
    "id": "q292",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong 3 chế độ VTP (Server, Client, Transparent), switch ở chế độ nào nhận và chuyển tiếp gói tin VTP quảng bá nhưng tự quản lý danh sách VLAN cục bộ mà không đồng bộ theo Server?",
    "options": [
      "VTP Server",
      "VTP Client",
      "VTP Transparent",
      "VTP Passive"
    ],
    "correct": [
      2
    ],
    "explanation": "VTP Transparent chuyển tiếp quảng bá VTP qua trunk nhưng không áp dụng cấu hình VLAN của Server mà tự tạo/xóa VLAN cục bộ."
  },
  {
    "id": "q293",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong NAT, cặp khái niệm 'Inside Local' và 'Inside Global' được hiểu đúng là gì?",
    "options": [
      "Inside Local là IP public của máy chủ web trên Internet; Inside Global là IP máy trong LAN",
      "Inside Local là IP thật (thường là private) của máy nội bộ trong LAN; Inside Global là IP công cộng đại diện cho máy đó khi nhìn từ Internet",
      "Inside Local là địa chỉ MAC; Inside Global là Subnet Mask",
      "Hai thuật ngữ hoàn toàn đồng nghĩa với Outside Local"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II (Lab 7 NAT): Inside Local là IP nội bộ thật (ví dụ 192.168.1.10), Inside Global là IP đại diện đã NAT nhìn từ bên ngoài (ví dụ 203.162.1.5)."
  },
  {
    "id": "q294",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Để khai báo mạng 192.168.10.0/26 thuộc Area 0 vào tiến trình OSPF 1 trên Router Cisco, câu lệnh nào đúng?",
    "options": [
      "network 192.168.10.0 255.255.255.192 area 0",
      "network 192.168.10.0 0.0.0.63 area 0",
      "network 192.168.10.0 0.0.0.255 area 0",
      "network 192.168.10.0 0.0.0.31 area 0"
    ],
    "correct": [
      1
    ],
    "explanation": "/26 có Subnet Mask 255.255.255.192 -> Wildcard Mask = 255.255.255.255 - 255.255.255.192 = 0.0.0.63."
  },
  {
    "id": "q295",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Một liên kết mạng chạy OSPF có băng thông 100 Mbps (100.000 kbps). Với băng thông tham chiếu mặc định 10^8 bps, giá trị Cost của đường liên kết này bằng bao nhiêu?",
    "options": [
      "1",
      "10",
      "100",
      "1000"
    ],
    "correct": [
      0
    ],
    "explanation": "Công thức chuẩn trong Slide Chương II: Cost = 10^8 / Bandwidth(bps) = 10^5 / Bandwidth(kbps). Với 100 Mbps = 100.000 kbps => Cost = 100.000 / 100.000 = 1."
  },
  {
    "id": "q296",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi cấu hình RIPv2 cho một mạng sử dụng chia subnet VLSM (như 172.16.1.0/24 và 172.16.2.0/24 bị ngăn cách bởi mạng lớp C), lệnh bắt buộc phải thêm trong mode (config-router)# để tránh tóm tắt sai về 172.16.0.0/16 là gì?",
    "options": [
      "version 1",
      "no auto-summary",
      "passive-interface default",
      "default-information originate"
    ],
    "correct": [
      1
    ],
    "explanation": "Lệnh 'no auto-summary' tắt tính năng tự động tóm tắt về ranh giới lớp mặc định (classful), giúp RIPv2/EIGRP quảng bá chính xác subnet mask theo VLSM."
  },
  {
    "id": "q297",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo bảng so sánh trong Slide Chương III, phiên bản Windows Server 2016 Standard hỗ trợ tối đa bao nhiêu máy ảo (VMs) bản quyền trên một giấy phép (kèm 1 Hyper-V host)?",
    "options": [
      "1 máy ảo",
      "2 máy ảo",
      "4 máy ảo",
      "Không giới hạn máy ảo"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III: Windows Server 2016 Standard cấp phép tối đa 2 máy ảo (và 1 Hyper-V host chỉ để quản trị ảo hóa); bản Datacenter hỗ trợ Unlimited VMs kèm S2D và SDN."
  },
  {
    "id": "q298",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Cơ sở dữ liệu tài khoản người dùng trong mô hình Workgroup và mô hình Active Directory Domain lần lượt được lưu trong hai tệp nào?",
    "options": [
      "NTDS.DIT (Workgroup) và SAM (Domain)",
      "SAM trong C:\\Windows\\system32\\config (Workgroup) và NTDS.DIT trong C:\\Windows\\NTDS (Domain)",
      "winlogon.exe và lsass.exe",
      "sysvol.dat và registry.pol"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III: Workgroup lưu cục bộ trong tệp SAM; Domain lưu tập trung trên Domain Controller trong tệp cơ sở dữ liệu NTDS.DIT."
  },
  {
    "id": "q299",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo quy chuẩn đặt tên tài khoản người dùng (User logon name) trong Windows Server, tên tài khoản dài tối đa bao nhiêu ký tự và KHÔNG được chứa nhóm ký tự nào?",
    "options": [
      "Tối đa 8 ký tự; cấm dấu gạch dưới _",
      "1–20 ký tự; cấm \" / \\ [ ] : ; | = , + * ? < >",
      "Tối đa 64 ký tự; cấm chữ số 0–9",
      "Không giới hạn độ dài và ký tự"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III: Username từ 1–20 ký tự, không phân biệt hoa thường và cấm các ký tự đặc biệt \" / \\ [ ] : ; | = , + * ? < >."
  },
  {
    "id": "q300",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong kiến trúc Active Directory, vì sao nên triển khai Additional Domain Controller (ADC) song song với Primary Domain Controller (PDC) và hạn chế hạ cấp PDC?",
    "options": [
      "Để dự phòng lỗi (failover) và cân bằng tải xác thực thay cho việc để 1 DC duy nhất nắm giữ toàn bộ dữ liệu Domain",
      "Vì PDC không thể tham gia mạng TCP/IP",
      "Vì mỗi ADC chỉ dùng được trong mô hình Workgroup",
      "Vì hạ cấp PDC sẽ tự động tăng tốc độ CPU lên gấp đôi"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương III khuyến nghị: KHÔNG nên hạ cấp PDC đang chạy hệ thống mà triển khai thêm ADC để nhân bản dữ liệu AD DS, dự phòng sự cố và chia tải đăng nhập."
  },
  {
    "id": "q301",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi triển khai máy chủ RODC (Read-Only Domain Controller) tại chi nhánh bảo mật vật lý kém, hai tính năng đi kèm quan trọng của RODC là gì?",
    "options": [
      "Tự động mở khóa Firewall và chia sẻ Administrator trống mật khẩu",
      "Credential Caching (chỉ lưu bộ đệm mật khẩu của các tài khoản được chỉ định) và Read-only DNS",
      "Cho phép xóa hàng loạt OU từ chi nhánh không cần xác thực",
      "Biến máy trạm chi nhánh thành DHCP Server duy nhất của Forest"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III: RODC chỉ lưu bản sao chỉ đọc của AD DS, kết hợp Password Replication Policy (Credential Caching) và Read-only DNS để giảm rủi ro lộ toàn bộ mật khẩu Domain khi bị đánh cắp thiết bị."
  },
  {
    "id": "q302",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Phát biểu nào ĐÚNG về mối quan hệ giữa Forest, Tree, Domain và Organizational Unit (OU) trong Active Directory?",
    "options": [
      "OU là đơn vị lớn nhất chứa nhiều Forest khác Schema",
      "OU là đơn vị logic nhỏ nhất có thể gán GPO và ủy quyền quản trị (Delegate Control); các Domain trong một Forest dùng chung Schema và Global Catalog",
      "Các Tree trong cùng một Forest có Schema hoàn toàn tách biệt",
      "Mỗi Domain chỉ được phép tạo tối đa 1 OU"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III: Forest chia sẻ chung Schema, Configuration và Global Catalog với quan hệ tin cậy bắc cầu 2 chiều; OU là container nhỏ nhất để phân cấp quản trị, ủy quyền và liên kết GPO."
  },
  {
    "id": "q303",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi thiết lập mạng cho máy ảo lab Windows Server trong VMware Workstation, chế độ card mạng nào cho phép máy ảo nhận IP cùng lớp mạng LAN thật với máy chủ vật lý như một máy độc lập trong phòng lab?",
    "options": [
      "VMnet1 (Host-only)",
      "VMnet8 (NAT)",
      "VMnet0 (Bridged)",
      "Internal Network cô lập hoàn toàn"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương III: VMnet0 (Bridged) nối thẳng card ảo ra card mạng vật lý của host; VMnet1 (Host-only) chỉ giao tiếp nội bộ với host; VMnet8 (NAT) dùng chung IP host ra ngoài."
  },
  {
    "id": "q304",
    "topic": "ad-ws2012",
    "lecture": 4,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong mô hình nhiều Domain cùng một Forest (Multi-Domain), chiến lược tổ chức nhóm chuẩn khuyến nghị của Microsoft để gán quyền cho người dùng truy cập tài nguyên ở nhiều miền là gì?",
    "options": [
      "A - DL - G - P",
      "A - G - U - DL - P (Account -> Global -> Universal -> Domain Local -> Permission)",
      "U - DL - A - G - P",
      "Chỉ tạo tài khoản trực tiếp vào ACL của mọi tệp tin không qua Group"
    ],
    "correct": [
      1
    ],
    "explanation": "Với Single Domain dùng A-G-DL-P; khi gom người dùng từ nhiều Domain khác nhau trong Forest dùng chiến lược mở rộng A-G-U-DL-P (Global của mỗi domain -> Universal -> Domain Local chứa tài nguyên)."
  },
  {
    "id": "q305",
    "topic": "policy-security",
    "lecture": 5,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong chính sách khóa tài khoản (Account Lockout Policy) của Windows Server, mối quan hệ bắt buộc giữa thời gian khóa (Account lockout duration — T1) và thời gian đặt lại bộ đếm sai mật khẩu (Reset account lockout counter after — T2) là gì?",
    "options": [
      "T1 phải nhỏ hơn T2 (T1 < T2)",
      "T1 phải lớn hơn hoặc bằng T2 (T1 >= T2)",
      "T1 luôn bằng 0 phút khi ngưỡng khóa > 0",
      "Hai thông số này độc lập hoàn toàn"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III (System Policy): Khi thiết lập Account lockout threshold > 0, Account lockout duration luôn phải >= Reset account lockout counter after."
  },
  {
    "id": "q306",
    "topic": "policy-security",
    "lecture": 5,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Chính sách 'Store passwords using reversible encryption' trong Password Policy mặc định phải đặt ở trạng thái nào để đảm bảo an toàn mật khẩu?",
    "options": [
      "Enabled",
      "Disabled",
      "Not Defined nhưng tự động lưu dạng văn bản rõ",
      "Chỉ bật cho tài khoản Administrator"
    ],
    "correct": [
      1
    ],
    "explanation": "Lưu mật khẩu bằng mã hóa thuận nghịch 2 chiều gần tương đương lưu plain-text, nên mặc định và khuyến nghị bảo mật luôn để Disabled."
  },
  {
    "id": "q307",
    "topic": "disk-file-print",
    "lecture": 5,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Hệ thống quyền NTFS trên Windows Server gồm bao nhiêu quyền cơ bản (Basic Permissions) và bao nhiêu quyền đặc biệt (Special Permissions)?",
    "options": [
      "3 Basic và 6 Special",
      "6 Basic (Full Control, Modify, Read & Execute, List Folder Contents, Read, Write) và 14 Special Permissions",
      "4 Basic và 8 Special",
      "10 Basic và 10 Special"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III (Mục 3.5 Quản trị File): NTFS có 6 Basic Permissions (cho thư mục) và 14 Special Permissions chi tiết (như Traverse Folder, Take Ownership...)."
  },
  {
    "id": "q308",
    "topic": "policy-security",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi sử dụng Group Policy Management Console (GPMC), điểm khác biệt quan trọng của thao tác 'Import Settings' so với tạo mới/khôi phục trực tiếp là gì?",
    "options": [
      "Import Settings tự động xóa toàn bộ GPO trong Domain",
      "Import Settings nhập các thiết lập cấu hình từ bản sao lưu vào một GPO đích đang tồn tại nhưng vẫn GIỮ NGUYÊN Links và Security Filtering của GPO đích",
      "Import Settings chỉ hoạt động với Workgroup không có AD DS",
      "Import Settings bắt buộc phải tắt toàn bộ DC trong Forest"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III (GPMC): Import Settings đưa nội dung thiết lập vào GPO có sẵn mà không ghi đè các liên kết (GPO Links) và bộ lọc bảo mật (Security Filtering) của GPO đích."
  },
  {
    "id": "q309",
    "topic": "disk-file-print",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trên Windows Server, khi tạo thư mục chia sẻ mới (Shared Folder) với cấu hình mặc định (chưa sửa Permissions), nhóm nào được gán và với quyền Share là gì?",
    "options": [
      "Nhóm Domain Admins được quyền Change",
      "Nhóm Everyone được quyền Read",
      "Nhóm Authenticated Users được quyền Full Control",
      "Không có nhóm nào được cấp quyền mặc định"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III: Khi vừa Share một folder theo cấu hình chuẩn ban đầu, nhóm Everyone có quyền Read (3 mức Share là Read, Change, Full Control)."
  },
  {
    "id": "q310",
    "topic": "disk-file-print",
    "lecture": 5,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong sao lưu dữ liệu Windows Server, sự khác biệt về cờ Archive bit giữa Incremental Backup và Differential Backup là gì?",
    "options": [
      "Cả hai đều xóa cờ Archive bit sau khi sao lưu",
      "Incremental Backup XÓA cờ Archive bit sau khi sao lưu; Differential Backup KHÔNG XÓA cờ Archive bit",
      "Differential Backup xóa cờ Archive bit còn Incremental giữ nguyên",
      "Chỉ có Copy Backup mới xóa cờ Archive bit"
    ],
    "correct": [
      1
    ],
    "explanation": "Full và Incremental Backup xóa cờ Archive bit (đánh dấu đã sao lưu); Differential Backup sao lưu toàn bộ thay đổi kể từ lần Full gần nhất và giữ nguyên cờ Archive bit."
  },
  {
    "id": "q311",
    "topic": "disk-file-print",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Thư mục C:\\BaoCao đang được chia sẻ (Share) trên mạng. Nếu quản trị viên thực hiện thao tác Copy thư mục đó sang D:\\BaoCao_Copy hoặc Move sang C:\\Data\\BaoCao, trạng thái chia sẻ (Share) sẽ thay đổi ra sao?",
    "options": [
      "Cả bản copy và bản sau khi Move đều tự động giữ nguyên quyền Share",
      "Khi Copy: bản gốc giữ Share còn bản copy KHÔNG được share; khi Move: thư mục được chuyển đi bị MẤT trạng thái Share",
      "Khi Move giữ Share, còn Copy làm mất Share của cả thư mục gốc",
      "Cả hai thao tác đều bị hệ điều hành cấm nếu đang Share"
    ],
    "correct": [
      1
    ],
    "explanation": "Quy tắc trong Slide Chương III: Copy shared folder thì bản gốc giữ nguyên share còn bản sao không được share; Move shared folder thì trạng thái share bị hủy bỏ."
  },
  {
    "id": "q312",
    "topic": "policy-security",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Để tắt hộp thoại hỏi lý do mỗi khi tắt máy trên Windows Server (Shutdown Event Tracker), bạn mở gpedit.msc (hoặc GPMC) tại Computer Configuration -> Administrative Templates -> System và đặt chính sách nào thành Disabled?",
    "options": [
      "Interactive logon: Do not display last user name",
      "Display Shutdown Event Tracker",
      "Prohibit access to Control Panel",
      "Require CTRL+ALT+DEL"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương III phần Group Policy hướng dẫn trực tiếp: vào Computer Configuration -> Administrative Templates -> System -> Display Shutdown Event Tracker -> chọn Disabled để bỏ hộp thoại hỏi lý do tắt/khởi động lại Server."
  },
  {
    "id": "q313",
    "topic": "disk-file-print",
    "lecture": 5,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Bạn di chuyển (Move) tệp TinTuc.docx từ C:\\Nguon (định dạng NTFS, quyền Read) sang D:\\Dich (phân vùng khác, định dạng NTFS, quyền Modify). Quyền NTFS áp dụng lên TinTuc.docx tại D:\\Dich sẽ là gì?",
    "options": [
      "Giữ nguyên quyền Read của C:\\Nguon",
      "Nhận quyền Modify kế thừa từ thư mục đích D:\\Dich",
      "Mất toàn bộ quyền NTFS thành Everyone Full Control",
      "Lấy giao quyền hẹp nhất là Deny"
    ],
    "correct": [
      1
    ],
    "explanation": "Move KHÁC phân vùng NTFS thực chất là Copy sang đích rồi Delete bản gốc, nên tệp sẽ kế thừa quyền NTFS của thư mục đích (Modify); chỉ Move CÙNG phân vùng NTFS mới giữ nguyên quyền cũ."
  },
  {
    "id": "q314",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo Slide Chương IV (Bảo mật mạng), An toàn thông tin bao gồm 5 yếu tố cơ bản nào?",
    "options": [
      "Bí mật, Toàn vẹn, Sẵn sàng, Chính xác, Không khước từ (Chống chối bỏ)",
      "Tốc độ cao, Băng thông lớn, Tiết kiệm điện, Dễ cài đặt, Giá rẻ",
      "Fault, Configuration, Accounting, Performance, Security",
      "Định tuyến tĩnh, Định tuyến động, NAT, VLAN, DHCP"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương IV liệt kê đầy đủ 5 yếu tố ATTT: Bí mật (Confidentiality), Toàn vẹn (Integrity), Sẵn sàng (Availability), Chính xác (Accuracy) và Không khước từ (Non-repudiation)."
  },
  {
    "id": "q315",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo Slide Chương IV, công thức xác định Nguy cơ (Risk) trong bảo mật mạng là gì?",
    "options": [
      "Nguy cơ = Mối đe dọa × Băng thông",
      "Nguy cơ = Mối đe dọa + Lỗ hổng hệ thống",
      "Nguy cơ = Tường lửa - Mã hóa",
      "Nguy cơ = Khả năng truy cập + Tốc độ CPU"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV ghi rõ: Nguy cơ (Risk) = Mối đe dọa (Threat) + Lỗ hổng hệ thống (Vulnerability)."
  },
  {
    "id": "q316",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Công cụ nào sau đây chuyên được liệt kê trong Slide Chương IV dùng để thực hiện tấn công Chiếm phiên (Session Hijacking)?",
    "options": [
      "Juggernaut, Hunt, Burp Suite",
      "Nmap, Ping Sweep, SNMPWalk",
      "Wireshark, Traceroute, NsLookup",
      "Diskpart, Robocopy, Wbadmin"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương IV (mục Session Hijacking): 3 bước Dò tìm -> Tái đồng bộ RST/FIN -> Chèn packet; công cụ tiêu biểu gồm Juggernaut, Hunt và Burp Suite."
  },
  {
    "id": "q317",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Kiểu tấn công từ chối dịch vụ (DoS) nào gửi gói tin giả mạo có địa chỉ IP nguồn trùng với địa chỉ IP đích khiến máy nạn nhân tự trả lời chính nó dẫn đến treo hệ thống?",
    "options": [
      "Ping of Death",
      "LAND Attack",
      "WinNuke",
      "Bubonic"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV: LAND Attack đặt IP nguồn = IP đích (và port nguồn = port đích); Ping of Death gửi ICMP vượt 65.535 byte; WinNuke gửi gói OOB tới port 139."
  },
  {
    "id": "q318",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Tấn công WinNuke nhắm vào dịch vụ NetBIOS trên hệ điều hành Windows qua cổng nào?",
    "options": [
      "Cổng 23 (Telnet)",
      "Cổng 80 (HTTP)",
      "Cổng 139 (OOB data)",
      "Cổng 443 (HTTPS)"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương IV: WinNuke gửi dữ liệu Out-of-Band (OOB) bất thường vào cổng 139 gây lỗi màn hình xanh / treo hệ thống."
  },
  {
    "id": "q319",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Một cuộc tấn công DDoS điển hình gồm 3 thành phần nào theo thứ tự phân cấp điều khiển?",
    "options": [
      "Router, Switch, Hub",
      "Master (Handler), Slave (Zombie / Bot), Victim",
      "NIDS, HIDS, Firewall",
      "Client, DNS Server, DHCP Server"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV: Kiến trúc DDoS gồm kẻ tấn công điều khiển Master (Handler) -> ra lệnh cho mạng máy tính ma Slave/Zombie -> đồng loạt tấn công Victim."
  },
  {
    "id": "q320",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Quy trình hoạt động cơ bản của một hệ thống phát hiện xâm nhập (IDS) gồm 3 bước nào?",
    "options": [
      "Mã hóa -> Nén dữ liệu -> Truyền tải",
      "Thu thập dữ liệu -> Phân tích -> Cảnh báo",
      "Ngắt kết nối -> Khởi động lại -> Sao lưu",
      "Cấp IP -> Định tuyến -> Phân giải tên miền"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV (4.3 Giải pháp IDS): 3 bước hoạt động là Thu thập dữ liệu (Capture/Logs) -> Phân tích (Signature/Anomaly) -> Cảnh báo (Alert)."
  },
  {
    "id": "q321",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Mỗi luật (Rule) trên Firewall thông thường được mô tả bởi bao nhiêu thuộc tính cơ bản (vùng nguồn/đích, IP nguồn/đích, cổng nguồn/đích, hành động)?",
    "options": [
      "3 thuộc tính",
      "5 thuộc tính",
      "7 thuộc tính",
      "12 thuộc tính"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương IV liệt kê 7 thuộc tính của 1 luật Firewall: Giao diện/vùng nguồn, IP nguồn, Port nguồn, Giao diện/vùng đích, IP đích, Port/giao thức đích, và Hành động (Allow/Deny)."
  },
  {
    "id": "q322",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong nguyên tắc thiết kế bảo mật mạng, mối quan hệ giữa Khả năng truy cập (Accessibility) và Khả năng bảo mật (Security) là gì?",
    "options": [
      "Luôn tỉ lệ thuận: mở truy cập càng rộng thì hệ thống càng an toàn",
      "Luôn tỉ lệ nghịch: tăng mức độ bảo mật thường làm giảm sự thuận tiện/khả năng truy cập và ngược lại",
      "Hoàn toàn độc lập, không ảnh hưởng lẫn nhau",
      "Chỉ liên quan trong mạng không có Internet"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV nêu nguyên tắc nền tảng: Khả năng truy cập tỉ lệ nghịch với khả năng bảo mật — người quản trị phải cân bằng giữa an toàn và tính tiện dụng."
  },
  {
    "id": "q323",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo phân loại mức độ rủi ro trong Slide Chương IV, kết nối vật lý không an toàn (như cáp mạng, cổng thiết bị đặt nơi công cộng không kiểm soát) được xếp vào mức nguy cơ nào?",
    "options": [
      "Nguy cơ thấp vì đã có mật khẩu đăng nhập",
      "Không phải nguy cơ bảo mật",
      "Nguy cơ ở mức độ CAO",
      "Chỉ là nguy cơ trung bình nếu dùng Switch"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương IV nhấn mạnh: kết nối vật lý không an toàn cho phép kẻ tấn công cắm trực tiếp hoặc nghe lén hạ tầng nên xếp vào nhóm nguy cơ cấp độ CAO."
  },
  {
    "id": "q324",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Sự khác biệt bản chất giữa tấn công Giả mạo (Spoofing) và tấn công Chiếm phiên (Session Hijacking) là gì?",
    "options": [
      "Spoofing chỉ tấn công lớp vật lý, còn Hijacking chỉ đánh sập nguồn điện",
      "Spoofing giả mạo danh tính/IP ngay từ đầu để vượt bộ lọc; Session Hijacking đánh cắp cookie hoặc đồng bộ số thứ tự TCP của một phiên hợp pháp đang tồn tại sau khi nạn nhân đã xác thực",
      "Session Hijacking không cần nạn nhân đăng nhập trước",
      "Hai khái niệm hoàn toàn giống hệt nhau"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV phân biệt rõ: Session Hijacking tận dụng phiên làm việc đã xác thực của nạn nhân bằng cách đánh cắp cookie/TCP sequence và tái đồng bộ bằng gói RST/FIN rồi chèn dữ liệu."
  },
  {
    "id": "q325",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Để phát hiện gói tin bị giả mạo địa chỉ IP nguồn (IP Spoofing) trên đường truyền mạng, giải pháp đối phó nào được nêu trong Slide Chương IV?",
    "options": [
      "Cho phép mọi gói tin có bật Source Routing đi qua tự do",
      "Tắt Source Routing và đối chiếu/so sánh giá trị TTL (Time To Live) bất thường của gói tin đến",
      "Mở toàn bộ cổng UDP 161 và 162 ra Internet",
      "Tăng kích thước MTU lên 65.535 byte"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV: kẻ giả mạo khó bắt chước chính xác số chặng hop thật nên giá trị TTL tại điểm nhận thường lệch bất thường; đồng thời cần tắt tính năng Source Routing."
  },
  {
    "id": "q326",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo Slide Chương IV, hệ thống nào sau đây KHÔNG PHẢI là hệ thống phát hiện xâm nhập (IDS)?",
    "options": [
      "Hệ thống HIDS phân tích log và file hệ thống trên máy chủ",
      "Hệ thống NIDS phân tích bản sao lưu lượng trên phân đoạn mạng theo dấu hiệu",
      "Công cụ quét lỗ hổng (Vulnerability Scanner), phần mềm Antivirus, Firewall hoặc hệ thống mật mã VPN/SSL/Kerberos",
      "Hệ thống phát hiện xâm nhập dựa trên hành vi bất thường (Anomaly-based IDS)"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương IV liệt kê 5 hệ thống KHÔNG phải IDS: giám sát lưu lượng DoS đơn thuần, Vulnerability Scanner, Antivirus, Firewall truyền thống, và các hệ thống mật mã (VPN, SSL, Kerberos, RADIUS)."
  },
  {
    "id": "q327",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi so sánh giữa NIDS (Network-based IDS) và HIDS (Host-based IDS), ưu thế nổi bật của HIDS mà NIDS KHÔNG làm được là gì?",
    "options": [
      "HIDS phát hiện được hoạt động quét cổng (Port Scan) trên toàn mạng tốt hơn NIDS",
      "HIDS không bị ảnh hưởng ngay cả khi hệ điều hành trên host bị hạ gục",
      "HIDS đọc được nội dung gói tin mã hóa SSL/SSH/IPSec sau khi host đã giải mã và xác định được cuộc tấn công đã thành công hay chưa",
      "HIDS không hề tiêu tốn tài nguyên CPU/RAM của máy chủ cần bảo vệ"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương IV: NIDS mù trước traffic mã hóa (SSL/SSH/IPSec), dễ bị đánh lừa bởi phân mảnh chồng chéo, còn HIDS cài trên host nên biết user, đọc dữ liệu sau giải mã và biết attack có thành công hay không (nhưng nhược điểm là sập theo OS và không thấy Port Scan)."
  },
  {
    "id": "q328",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong kiến trúc phân vùng bảo mật Firewall, các máy chủ công cộng như Web Server, Mail Server, DNS và các máy chủ dữ liệu lõi như Database, LDAP nên đặt lần lượt ở hai vùng nào?",
    "options": [
      "Web/Mail/DNS ở vùng Internet; Database ở vùng DMZ",
      "Web/Mail/DNS ở vùng DMZ (vùng đệm); Database/LDAP ở vùng Server Farm (nội bộ bảo vệ chặt)",
      "Cả hai nhóm đều đặt chung trong mạng LAN của nhân viên văn phòng",
      "Cả hai nhóm đều đặt ngoài Firewall không cần kiểm soát"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV phân chia 4 vùng bảo mật: Internal (nội bộ), DMZ (chứa Web, Mail, DNS, FTP cho bên ngoài truy cập có kiểm soát), Server Farm (chứa Database, LDAP) và Internet."
  },
  {
    "id": "q329",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Ưu điểm của mô hình triển khai 2 Firewall đặt nối tiếp cô lập vùng DMZ ở giữa (so với mô hình 1 Firewall có 3 cổng) là gì?",
    "options": [
      "Tiết kiệm chi phí mua thiết bị hơn mô hình 1 Firewall",
      "Cô lập hoàn toàn vùng DMZ; nếu Firewall ngoài bị xuyên thủng thì Firewall trong vẫn bảo vệ được mạng Nội bộ và Server Farm",
      "Loại bỏ hoàn toàn nhu cầu cấu hình rule trên cả hai Firewall",
      "Cho phép dữ liệu từ Internet đi thẳng vào Database mà không qua kiểm tra"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV trình bày 3 mô hình Firewall: mô hình 1 Firewall (3 interface), mô hình 2 Firewall cô lập DMZ ở giữa tăng cường phòng thủ chiều sâu (defense in depth), và mô hình 3 Firewall kiểm soát chéo mọi cặp vùng."
  },
  {
    "id": "q330",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Vì sao hacker khi cài Backdoor (cửa hậu) trên máy chủ Windows thường ngụy trang tiến trình độc hại dưới tên các dịch vụ hệ thống đang không hoạt động?",
    "options": [
      "Để tối ưu hiệu năng card đồ họa cho quản trị viên",
      "Để qua mắt quản trị viên và công cụ kiểm tra thông thường vì tên dịch vụ trông hợp pháp như dịch vụ chuẩn của Windows",
      "Để tự động gỡ cài đặt hệ điều hành ngay lập tức",
      "Để chuyển Backdoor thành thiết bị Firewall phần cứng"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV (mục Backdoor): Kẻ tấn công thường giả tên các dịch vụ Windows có sẵn nhưng đang không chạy nhằm che giấu cửa hậu tồn tại lâu dài trên máy nạn nhân."
  },
  {
    "id": "q331",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong mô hình quản trị mạng ISO (FCAPS), tác vụ Quản trị lỗi (Fault Management) gồm 3 bước thực hiện theo đúng thứ tự nào?",
    "options": [
      "Tập hợp dữ liệu -> Phân tích thông số chuẩn -> Đặt ngưỡng cảnh báo",
      "Xác định vị trí xảy ra lỗi -> Cô lập phần còn lại của mạng -> Xử lý sự cố",
      "Thống kê tài nguyên -> Ấn định hạn mức -> Tính toán chi phí",
      "Tìm thông tin nhạy cảm -> Xác định điểm kết nối -> Bảo mật điểm kết nối"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương I nêu 3 bước của Quản trị lỗi (Fault Management): (1) Xác định vị trí xảy ra lỗi, (2) Cô lập phần còn lại của mạng để tránh lan rộng, (3) Xử lý sự cố."
  },
  {
    "id": "q332",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong mô hình FCAPS, tác vụ Quản trị tài khoản (Accounting Management) bao gồm 3 bước nào?",
    "options": [
      "Xác định vị trí lỗi -> Cô lập mạng -> Xử lý sự cố",
      "Đưa ra bảng thống kê tài nguyên sử dụng -> Ấn định hạn mức (quota) -> Tính toán chi phí sử dụng",
      "Tập hợp dữ liệu -> Phân tích hiệu năng -> Đặt ngưỡng cảnh báo",
      "Cài đặt Agent -> Khai báo Community -> Bật Trap"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương I: Quản trị tài khoản (Accounting) theo dõi mức sử dụng tài nguyên của người dùng qua 3 bước: thống kê tài nguyên sử dụng, ấn định hạn mức và tính toán chi phí."
  },
  {
    "id": "q333",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Quản trị bảo mật (Security Management) trong mô hình quản trị mạng ISO (FCAPS) gồm 3 bước nào?",
    "options": [
      "Tìm ra các thông tin nhạy cảm -> Xác định các điểm kết nối mạng -> Bảo mật các điểm kết nối đó",
      "Đóng gói dữ liệu -> Mã hóa đường truyền -> Phân giải DNS",
      "Thống kê tài nguyên -> Ấn định hạn mức -> Tính chi phí",
      "Kiểm tra POST -> Nạp IOS từ Flash -> Nạp startup-config"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương I trình bày 3 bước của Quản trị bảo mật: (1) Tìm ra các thông tin nhạy cảm, (2) Xác định các điểm kết nối mạng (access points), (3) Bảo mật các điểm kết nối đó."
  },
  {
    "id": "q334",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong 7 loại Generic Trap chuẩn của SNMPv1 (đánh số từ 0 đến 6), các mã số 0, 2 và 4 lần lượt tương ứng với sự kiện nào?",
    "options": [
      "warmStart (0), linkUp (2), egpNeighborLoss (4)",
      "coldStart (0), linkDown (2), authenticationFailure (4)",
      "linkDown (0), coldStart (2), enterpriseSpecific (4)",
      "authenticationFailure (0), warmStart (2), linkUp (4)"
    ],
    "correct": [
      1
    ],
    "explanation": "7 Generic Trap của SNMPv1 trong Slide Chương I: 0=coldStart, 1=warmStart, 2=linkDown, 3=linkUp, 4=authenticationFailure, 5=egpNeighborLoss, 6=enterpriseSpecific."
  },
  {
    "id": "q335",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong kiến trúc 5 thành phần của hệ thống quản trị mạng, thành phần nào là tiến trình phần mềm cài trên thiết bị bị quản trị để trả lời truy vấn của NMS và chủ động phát Trap khi có sự cố?",
    "options": [
      "Managing Entity (NMS)",
      "Agent",
      "Management Database (MIB)",
      "Proxy"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương I: Agent là tiến trình chạy trên các thiết bị bị quản trị (router, switch, server...), có nhiệm vụ truy cập MIB cục bộ để trả lời NMS và gửi cảnh báo Trap."
  },
  {
    "id": "q336",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo ví dụ minh họa trong Slide Chương I, cặp công cụ/giao thức nào sau đây lần lượt hoạt động theo cơ chế Alert và cơ chế Poll?",
    "options": [
      "Syslog (Alert) và NetworkView ping định kỳ (Poll)",
      "NetworkView ping định kỳ (Alert) và Syslog (Poll)",
      "Cả Syslog và NetworkView đều chỉ dùng Alert",
      "SNMP GetRequest (Alert) và SNMP Trap (Poll)"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương I lấy ví dụ chuẩn: Syslog dùng cơ chế Alert (thiết bị tự gửi log về server), NetworkView ping định kỳ dùng cơ chế Poll, còn STP (BPDU/TCN) kết hợp cả Poll và Alert."
  },
  {
    "id": "q337",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi so sánh về độ tin cậy phát hiện sự cố giữa cơ chế Poll và Alert (SNMP Trap), vì sao hệ thống quản trị mạng vẫn phải duy trì Poll định kỳ dù đã bật Trap?",
    "options": [
      "Vì Poll hoàn toàn không tiêu tốn băng thông mạng",
      "Vì Poll phát hiện được thiết bị mất kết nối hoặc mất nguồn đột ngột qua timeout, còn gói UDP Trap trong cơ chế Alert dễ bị thất lạc khi mạng nghẽn hoặc thiết bị sập nguồn",
      "Vì Trap không thể gửi từ Router sang NMS",
      "Vì Poll chạy nhanh tức thời hơn Trap ngay khi lỗi xảy ra"
    ],
    "correct": [
      1
    ],
    "explanation": "Bảng so sánh 6 tiêu chí Poll vs Alert (Slide Chương I): Alert báo tức thời nhưng dễ thất lạc gói UDP Trap khi mạng nghẽn hoặc thiết bị chết nguồn không kịp gửi; Poll phát hiện được mất kết nối nhờ hết thời gian chờ (timeout)."
  },
  {
    "id": "q338",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Cải tiến quan trọng nhất về mặt bảo mật của phiên bản SNMPv3 (2003) so với SNMPv1 và SNMPv2c là gì?",
    "options": [
      "Chuyển từ UDP sang sử dụng hoàn toàn giao thức ICMP",
      "Bổ sung cơ chế xác thực mạnh (HMAC-MD5/SHA) và mã hóa nội dung gói tin (DES/AES) thay vì truyền chuỗi Community dạng văn bản rõ",
      "Bỏ hẳn cấu trúc cây MIB để giảm dung lượng gói tin",
      "Chỉ cho phép đọc dữ liệu, cấm hoàn toàn thao tác SetRequest"
    ],
    "correct": [
      1
    ],
    "explanation": "SNMPv1 và SNMPv2c chỉ dùng chuỗi Community dạng clear-text dễ bị nghe lén; SNMPv3 (2003) khắc phục bằng xác thực người dùng (Auth) và mã hóa gói tin (Priv)."
  },
  {
    "id": "q339",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Bản tin GetBulkRequest (PDU 5) được bổ sung từ phiên bản SNMPv2 nhằm khắc phục hạn chế nào của SNMPv1?",
    "options": [
      "Cho phép NMS lấy một khối lượng lớn dữ liệu/dòng bảng MIB chỉ trong một yêu cầu thay vì gửi lặp lại nhiều gói GetNextRequest tuần tự",
      "Dùng để khởi động lại thiết bị mạng từ xa khi mất mật khẩu",
      "Thay thế hoàn toàn cổng UDP 162 của bản tin Trap",
      "Tự động định tuyến gói tin thay cho OSPF"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương I: GetBulkRequest cho phép truyền tải khối lượng lớn dữ liệu bảng MIB hiệu quả hơn nhiều so với vòng lặp GetNextRequest trong SNMPv1."
  },
  {
    "id": "q340",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong trường mã lỗi ErrorStatus của bản tin phản hồi SNMP, sự khác biệt giữa mã lỗi noSuchName (2) và badValue (3) là gì?",
    "options": [
      "noSuchName báo gói tin quá lớn vượt MTU; badValue báo sai mật khẩu community",
      "noSuchName báo OID được yêu cầu không tồn tại trên Agent; badValue báo kiểu dữ liệu hoặc giá trị gửi trong lệnh Set không hợp lệ",
      "noSuchName báo ghi vào biến chỉ đọc; badValue báo mất kết nối vật lý",
      "Hai mã lỗi này hoàn toàn đồng nghĩa"
    ],
    "correct": [
      1
    ],
    "explanation": "Bảng ErrorStatus (0..5) trong Slide Chương I: 0=noError, 1=tooBig, 2=noSuchName (không tìm thấy OID), 3=badValue (sai kiểu/giá trị khi Set), 4=readOnly, 5=genErr."
  },
  {
    "id": "q341",
    "topic": "snmp-management",
    "lecture": 1,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong cây MIB-II chuẩn, để theo dõi số byte nhận vào của giao diện mạng và kiểm tra trạng thái hoạt động thực tế của giao diện đó, NMS cần đọc cặp đối tượng READ_ONLY nào?",
    "options": [
      "sysName và ifAdminStatus",
      "ifInOctets (1.3.6.1.2.1.2.2.1.10) và ifOperStatus (1.3.6.1.2.1.2.2.1.8)",
      "sysContact và sysLocation",
      "ifAdminStatus và sysObjectID"
    ],
    "correct": [
      1
    ],
    "explanation": "Theo bảng MIB-II Slide Chương I: ifInOctets (.10) đếm số byte nhận vào (Counter32, READ_ONLY) và ifOperStatus (.8) cho biết trạng thái hoạt động thực tế (READ_ONLY); trong khi ifAdminStatus và sysName là READ_WRITE."
  },
  {
    "id": "q342",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Để khai báo mạng 10.10.20.0/27 vào Area 0 trong tiến trình OSPF 10 trên Router Cisco, câu lệnh nào đúng?",
    "options": [
      "network 10.10.20.0 255.255.255.224 area 0",
      "network 10.10.20.0 0.0.0.31 area 0",
      "network 10.10.20.0 0.0.0.63 area 0",
      "network 10.10.20.0 0.0.0.255 area 0"
    ],
    "correct": [
      1
    ],
    "explanation": "Prefix /27 tương ứng Subnet Mask 255.255.255.224 -> Wildcard Mask = 255.255.255.255 - 255.255.255.224 = 0.0.0.31."
  },
  {
    "id": "q343",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Một cổng Ethernet chạy OSPF có băng thông 10 Mbps (10.000 kbps). Với băng thông tham chiếu mặc định 10^8 bps của Cisco IOS, giá trị Cost OSPF của liên kết này bằng bao nhiêu?",
    "options": [
      "1",
      "10",
      "64",
      "100"
    ],
    "correct": [
      1
    ],
    "explanation": "Công thức Cost OSPF trong Slide Chương II: Cost = 10^8 / Bandwidth(bps) = 10^5 / Bandwidth(kbps) = 100.000 / 10.000 = 10."
  },
  {
    "id": "q344",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi cấu hình Router Cisco làm DHCP Server cho mạng 192.168.5.0/24 và muốn loại trừ không cấp phát 20 địa chỉ đầu (192.168.5.1 đến 192.168.5.20), câu lệnh đúng ở chế độ Global Configuration là gì?",
    "options": [
      "ip dhcp pool excluded 192.168.5.1 192.168.5.20",
      "ip dhcp excluded-address 192.168.5.1 192.168.5.20",
      "no ip dhcp address 192.168.5.1 192.168.5.20",
      "ip helper-address 192.168.5.1 192.168.5.20"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II (Lab 5 DHCP): Cú pháp loại trừ dải IP tĩnh trên Router Cisco là 'ip dhcp excluded-address <low-ip> <high-ip>' tại chế độ (config)#."
  },
  {
    "id": "q345",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Để cấu hình Static NAT ánh xạ 1-1 cho máy chủ Web nội bộ 192.168.10.100 ra địa chỉ IP public 203.162.10.5 trên Router Cisco, lệnh nào chính xác?",
    "options": [
      "ip nat inside source static 192.168.10.100 203.162.10.5",
      "ip nat outside source list 1 203.162.10.5 overload",
      "ip nat pool WEB 192.168.10.100 203.162.10.5",
      "ip route 203.162.10.5 255.255.255.255 192.168.10.100"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương II (Lab 7 NAT): Cú pháp Static NAT là 'ip nat inside source static <inside-local-ip> <inside-global-ip>' (kèm gán ip nat inside / ip nat outside lên các cổng)."
  },
  {
    "id": "q346",
    "topic": "cisco-routing",
    "lecture": 3,
    "bloom": "van-dung",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong mô hình Router-on-a-stick (Lab 8 Inter-VLAN), để cấu hình cổng con g0/0.30 làm Default Gateway (192.168.30.1/24) cho VLAN 30, hai lệnh bắt buộc trong mode (config-subif)# là gì?",
    "options": [
      "switchport mode access và switchport access vlan 30",
      "encapsulation dot1Q 30 và ip address 192.168.30.1 255.255.255.0",
      "ip routing và vlan 30",
      "clock rate 64000 và encapsulation ppp"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương II (Lab 8): Trên subinterface của Router phải cấu hình 'encapsulation dot1Q <vlan-id>' trước rồi mới gán 'ip address <ip> <mask>', đồng thời bật 'no shutdown' trên cổng vật lý g0/0."
  },
  {
    "id": "q347",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Theo Slide Chương IV (Bảo mật mạng), một Mối đe dọa (Threat) gồm 3 thành phần cấu thành nào?",
    "options": [
      "Mục tiêu (Target), Tác nhân (Agent) và Hành vi",
      "Router, Switch và Firewall",
      "Bí mật, Toàn vẹn và Sẵn sàng",
      "Master, Slave và Victim"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương IV (mục 4.1): Mỗi Mối đe dọa (Threat) gồm 3 yếu tố: Mục tiêu (Target), Tác nhân (Agent) và Hành vi (phân loại có mục đích/không mục đích, bên trong/bên ngoài)."
  },
  {
    "id": "q348",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Slide Chương IV nêu 5 tiêu chí dùng để đánh giá mức độ hậu quả của một nguy cơ mất an toàn mạng, đó là những tiêu chí nào?",
    "options": [
      "Chi phí, Thời gian, Danh dự, Tài nguyên hệ thống, Cơ hội kinh doanh",
      "Fault, Configuration, Accounting, Performance, Security",
      "IP nguồn, IP đích, Cổng nguồn, Cổng đích, Hành động",
      "Băng thông, Độ trễ, Độ tin cậy, Tải, MTU"
    ],
    "correct": [
      0
    ],
    "explanation": "Slide Chương IV liệt kê đúng 5 tiêu chí đánh giá tác hại của nguy cơ: Chi phí tài chính, Thời gian khắc phục, Danh dự/uy tín, Tài nguyên hệ thống và Cơ hội kinh doanh."
  },
  {
    "id": "q349",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "nho",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong các dạng tấn công DoS kinh điển nêu ở Slide Chương IV, kiểu tấn công nào gửi các gói ICMP có tổng kích thước vượt quá giới hạn tối đa 65.535 byte của gói IP làm treo hệ thống đích?",
    "options": [
      "LAND Attack",
      "WinNuke",
      "Ping of Death",
      "Port Scanning"
    ],
    "correct": [
      2
    ],
    "explanation": "Slide Chương IV: Ping of Death tạo gói ICMP phân mảnh khi ghép lại vượt 65.535 byte gây tràn bộ đệm/treo máy; LAND dùng IP nguồn = IP đích; WinNuke gửi OOB vào cổng 139."
  },
  {
    "id": "q350",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi so sánh hai phương pháp phát hiện của IDS là Dựa trên dấu hiệu (Signature-based) và Dựa trên bất thường (Anomaly-based), nhận định nào ĐÚNG?",
    "options": [
      "Signature-based phát hiện tốt các tấn công mới (zero-day) chưa từng xuất hiện",
      "Signature-based nhanh và chính xác với tấn công đã biết nhưng bỏ sót tấn công mới; Anomaly-based so với đường chuẩn baseline nên phát hiện được tấn công mới nhưng dễ gây nhiều báo động giả",
      "Anomaly-based không bao giờ tạo ra cảnh báo sai (false positive)",
      "Cả hai phương pháp chỉ hoạt động trên thiết bị Hub tầng 1"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV (mục 4.3 IDS): Signature-based khớp mẫu dấu hiệu có sẵn nên chính xác nhưng không bắt được tấn công mới; Anomaly-based phát hiện sai lệch so với baseline nên bắt được biến thể mới nhưng nhiều false positive."
  },
  {
    "id": "q351",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Khi phân loại Firewall theo khả năng xử lý, sự khác biệt giữa Packet Filter, Application Filter và Stateful Inspection Filter là gì?",
    "options": [
      "Packet Filter chỉ xử lý ở Tầng 7; Application Filter xử lý ở Tầng 3",
      "Packet Filter lọc theo header Tầng 3–4 độc lập từng gói; Application Filter kiểm tra sâu dữ liệu Tầng 7; Stateful Filter theo dõi trạng thái kết nối xuyên suốt Tầng 3–7",
      "Cả ba loại đều chỉ lọc theo địa chỉ MAC ở Tầng 2",
      "Stateful Filter chỉ là một dạng phần mềm diệt virus cài trên USB"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV: Phân loại theo khả năng xử lý gồm Packet Filter (Tầng 3–4), Application Filter/Proxy (Tầng 7) và Stateful Inspection Filter (theo dõi trạng thái phiên Tầng 3–7)."
  },
  {
    "id": "q352",
    "topic": "policy-security",
    "lecture": 6,
    "bloom": "hieu",
    "type": "single",
    "sources": [
      "SLIDE-CHUAN"
    ],
    "question": "Trong quy trình 3 bước của tấn công Chiếm phiên (Session Hijacking: Dò tìm -> Tái đồng bộ -> Chèn gói tin), mục đích của việc kẻ tấn công gửi gói RST/FIN ở bước 2 là gì?",
    "options": [
      "Để mã hóa đường truyền SSL cho máy nạn nhân an toàn hơn",
      "Để ngắt/tái đồng bộ trạng thái kết nối TCP của máy nạn nhân nhằm giành quyền kiểm soát phiên đang hoạt động trước khi chèn gói tin độc hại",
      "Để xin cấp địa chỉ IP mới từ DHCP Server",
      "Để quét danh sách cổng đang mở giống Nmap"
    ],
    "correct": [
      1
    ],
    "explanation": "Slide Chương IV (mục Session Hijacking): Sau khi dò tìm được phiên đang tồn tại, kẻ tấn công dùng gói RST/FIN tái đồng bộ (ngắt phía nạn nhân/lệch số thứ tự TCP) để chèn gói tin vào phiên đã xác thực."
  }
];

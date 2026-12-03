window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA["quan-tri-mang"] = window.SUBJECT_DATA["quan-tri-mang"] || {};

window.SUBJECT_DATA["quan-tri-mang"].knowledge = [
  {
    id: "tong-quan-ma-tran",
    badge: "Đề cương & Ma trận",
    title: "Ma trận đề thi & Lộ trình 6 Lecture",
    subtitle: "Chuẩn đề cương 4 chương · 6 Lecture (50 câu trắc nghiệm)",
    sections: [
      {
        heading: "Phân bổ câu hỏi theo Ma trận đề thi chuẩn",
        summary: "Đề thi gồm 50 câu trắc nghiệm phân bổ qua 4 CLO và 6 Lecture (Nhớ: 12 câu = 24%, Hiểu: 20 câu = 40%, Vận dụng: 18 câu = 36%).",
        table: {
          headers: ["Lecture", "Nội dung chính", "CLO", "Nhớ", "Hiểu", "Vận dụng", "Tổng"],
          rows: [
            ["Lecture 1", "Chương 1: Tổng quan QTM & SNMP (1.1–1.3)", "CLO 1.1", "3", "5", "0", "8"],
            ["Lecture 2", "Chương 2: Thiết bị mạng, CLI cơ bản & Định tuyến tĩnh (2.1–2.3)", "CLO 1.2", "2", "4", "3", "9"],
            ["Lecture 3", "Chương 2: Định tuyến động (RIPv2, OSPF) & Dịch vụ/NAT/VLAN (2.4–2.5)", "CLO 1.2", "2", "3", "3", "8"],
            ["Lecture 4", "Chương 3: Windows Server, Active Directory, User & Group (3.1–3.3)", "CLO 1.3", "2", "4", "3", "9"],
            ["Lecture 5", "Chương 3: Policy/GPO, File, Đĩa, Dịch vụ mạng & Sao lưu (3.4–3.8)", "CLO 1.3", "2", "3", "3", "8"],
            ["Lecture 6", "Chương 4: Khái niệm ATTT, Nguy cơ tấn công & Giải pháp IDS/Firewall (4.1–4.3)", "CLO 1.4", "3", "5", "0", "8"],
            ["Tổng cộng", "Toàn bộ 4 chương / 6 Lecture", "4 CLO", "12 (24%)", "20 (40%)", "18 (36%)", "50 (100%)"]
          ]
        }
      },
      {
        heading: "Trọng tâm Seminar & Thực hành theo từng Lecture",
        points: [
          "Lecture 1 (Tuần 1–2): Giới thiệu chung QTM, 5 tác vụ ISO FCAPS, hệ thống NMS/Agent/MIB, SNMPv1/v2/v3. Seminar 1: Giám sát thiết bị mạng bằng SNMP.",
          "Lecture 2 (Tuần 3–4): Router/Switch, phần cứng IOS, cáp mạng, CLI các mode và định tuyến tĩnh. Seminar 2: Cấu hình Router/Switch cơ bản, kết nối 2 mạng LAN bằng định tuyến tĩnh.",
          "Lecture 3 (Tuần 5–6): Giao thức định tuyến động (RIPv2, OSPF), VLAN/Trunking/VTP, NAT/PAT, DHCP/DNS/Email/HTTP. Seminar 3: Định tuyến động RIPv2, OSPF, cấu hình dịch vụ Email, DHCP, Web.",
          "Lecture 4 (Tuần 7–8): Windows Server, Workgroup vs Domain, kiến trúc logic/vật lý AD, RODC, User/Group/SID/ACL. Seminar 4: Cài đặt Windows Server, quản trị tài khoản người dùng & nhóm.",
          "Lecture 5 (Tuần 9–10): Local Policy, Group Policy/GPMC, quản trị File/NTFS/Share, quản trị đĩa, dịch vụ mạng & Backup/Restore. Seminar 5: Cấu hình GPO & System Policy.",
          "Lecture 6 (Tuần 11–12): 5 yếu tố ATTT, Nguy cơ = Mối đe dọa + Lỗ hổng, Scanning/Spoofing/Hijacking/DoS/DDoS/Backdoor, IDS (NIDS/HIDS) & Firewall. Seminar 6: Các bài lab bảo mật mạng cơ bản."
        ],
        callout: {
          type: "info",
          title: "Chiến lược ôn thi theo Ma trận",
          text: "Lecture 1 và Lecture 6 không có câu Vận dụng (chỉ 3 Nhớ + 5 Hiểu mỗi Lecture) nên cần thuộc chắc định nghĩa, bảng so sánh, con số (port, OID, trap, 5 yếu tố ATTT, 3 mô hình Firewall). Lecture 2–5 chiếm toàn bộ 18 câu Vận dụng: tập trung vào lệnh CLI, tính wildcard/metric, chia quyền Share+NTFS, thứ tự L-S-D-O-U và chiến lược nhóm A-G-DL-P."
        }
      }
    ]
  },
  {
    id: "chuong-1-lecture-1",
    badge: "Chương I · Lecture 1",
    title: "Tổng quan QTM, Mô hình FCAPS & Giao thức SNMP",
    subtitle: "8 câu trong đề chuẩn (3 Nhớ · 5 Hiểu · 0 Vận dụng)",
    sections: [
      {
        heading: "1. Khái niệm Quản trị mạng & 5 tác vụ ISO (FCAPS)",
        points: [
          "Mạng máy tính là tập hợp các máy tính và thiết bị ngoại vi kết nối qua hạ tầng mạng nhằm chia sẻ dữ liệu và tài nguyên.",
          "Quản trị mạng gồm 3 mục tiêu: theo dõi tài nguyên và trạng thái hoạt động; phát hiện/khắc phục sự cố và điều khiển để nâng hiệu quả; thu thập/lưu trữ dữ liệu và phân tích dự báo quy hoạch mở rộng.",
          "F — Fault Management (Quản trị lỗi): Là chức năng phức tạp nhất trong 5 tác vụ ISO vì xử lý nhiều trạng thái sự cố bất định; gồm 3 bước: (1) Xác định vị trí xảy ra lỗi, (2) Cô lập phần còn lại của mạng, (3) Xử lý sự cố.",
          "C — Configuration Management (Quản trị cấu hình): Tìm hiểu và thiết lập hoạt động của mạng, quản lý file cấu hình, theo dõi thay đổi phần cứng/phần mềm.",
          "A — Accounting Management (Quản trị tài khoản): Ghi nhận mức sử dụng tài nguyên của người dùng; gồm 3 bước: (1) Đưa ra bảng thống kê tài nguyên sử dụng, (2) Ấn định hạn mức (quota), (3) Tính toán chi phí sử dụng.",
          "P — Performance Management (Quản trị hiệu năng): Duy trì hoạt động mạng ở trạng thái tối ưu; gồm 3 bước: (1) Tập hợp dữ liệu hoạt động, (2) Phân tích dữ liệu đưa ra thông số chuẩn (baseline), (3) Đặt ngưỡng (threshold) đánh giá hiệu suất.",
          "S — Security Management (Quản trị bảo mật): Kiểm soát truy cập tài nguyên; gồm 3 bước: (1) Tìm ra các thông tin nhạy cảm, (2) Xác định các điểm kết nối mạng (access points), (3) Bảo mật các điểm kết nối đó."
        ]
      },
      {
        heading: "2. Kiến trúc hệ thống QTM & Cơ chế Poll vs Alert",
        points: [
          "5 thành phần của hệ thống QTM: (1) Thực thể quản trị (Managing Entity / NMS — gửi truy vấn, nhận cảnh báo), (2) Thực thể bị quản trị (Managed Devices — router, switch, server, printer...), (3) Tiến trình Agent (cài trên thiết bị bị quản trị, trả lời NMS và gửi Trap), (4) Cơ sở dữ liệu quản trị (Management Database / MIB), (5) Proxy (trung gian chuyển đổi khi thiết bị không hỗ trợ SNMP).",
          "Giao thức quản trị chính: SNMP (phổ biến cho thiết bị mạng, chuẩn IETF), CMIP (ISO), RMON (giám sát mạng từ xa), DMI (Desktop Management Interface)."
        ],
        table: {
          headers: ["Tiêu chí", "Poll (Lấy thông tin / Polling)", "Alert (Cảnh báo / Trap)"],
          rows: [
            ["Chiều khởi tạo", "NMS chủ động gửi yêu cầu tới Agent", "Agent chủ động gửi thông báo tới NMS"],
            ["Bản chất", "Kiểm tra định kỳ trạng thái, thống kê", "Báo cáo tức thời khi có sự kiện bất thường"],
            ["Độ trễ phát hiện", "Phụ thuộc chu kỳ poll", "Tức thời ngay khi sự cố xảy ra"],
            ["Tải mạng", "Tăng đều theo tần suất polling", "Thấp lúc bình thường; tăng đột biến khi lỗi hàng loạt"],
            ["Độ tin cậy", "Phát hiện được thiết bị mất kết nối (timeout)", "Dễ thất lạc gói UDP Trap khi mạng nghẽn hoặc mất điện"],
            ["Ví dụ trong slide", "NetworkView ping định kỳ; SNMP Get", "Syslog; SNMP Trap (cả 2: STP BPDU/TCN dùng Poll + Alert)"]
          ]
        }
      },
      {
        heading: "3. Giao thức SNMP (v1, v2, v3) & MIB Tree",
        points: [
          "Phiên bản: SNMPv1 (RFC 1157, năm 1990 — xác thực community string dạng clear text), SNMPv2/v2c (năm 1996 — thêm GetBulkRequest, InformRequest), SNMPv3 (năm 2003 — bổ sung xác thực HMAC-MD5/SHA và mã hóa DES/AES).",
          "Cổng giao vận UDP: Port 161 dùng cho Agent lắng nghe polling (Get/Set từ NMS); Port 162 dùng cho NMS lắng nghe Trap/Inform từ Agent.",
          "Cây MIB (Management Information Base): Cấu trúc phân cấp dựa trên SMI. Nhánh chuẩn Internet mib-2 có OID: 1.3.6.1.2.1 (iso.org.dod.internet.mgmt.mib-2).",
          "Quy tắc đánh chỉ số (Instance Sub-ID): Đối tượng vô hướng (scalar) luôn thêm hậu tố .0 ở cuối OID (ví dụ sysName là 1.3.6.1.2.1.1.5.0); đối tượng dạng bảng (tabular) nối chỉ số dòng (ví dụ ifIndex)."
        ],
        table: {
          headers: ["Tên đối tượng MIB-II", "OID chuẩn", "Truy cập & Ý nghĩa"],
          rows: [
            ["sysDescr / sysObjectID / sysUpTime", ".1.1 / .1.2 / .1.3", "READ_ONLY — mô tả hệ thống, định danh hãng, thời gian chạy"],
            ["sysContact / sysName / sysLocation", ".1.4 / .1.5 / .1.6", "READ_WRITE — liên hệ quản trị, tên thiết bị, vị trí vật lý"],
            ["ifNumber", "1.3.6.1.2.1.2.1 (.0)", "READ_ONLY — tổng số giao diện mạng trên thiết bị"],
            ["ifPhysAddress", "1.3.6.1.2.1.2.2.1.6", "READ_ONLY — địa chỉ MAC vật lý của interface"],
            ["ifAdminStatus", "1.3.6.1.2.1.2.2.1.7", "READ_WRITE — trạng thái quản trị mong muốn (1=UP, 2=DOWN, 3=TESTING)"],
            ["ifOperStatus", "1.3.6.1.2.1.2.2.1.8", "READ_ONLY — trạng thái hoạt động thực tế của interface"],
            ["ifInOctets / ifOutOctets", "1.3.6.1.2.1.2.2.1.10 / .16", "READ_ONLY (Counter32) — số byte nhận vào / gửi ra"]
          ]
        }
      },
      {
        heading: "4. Các PDU, Thao tác SNMP, Mã lỗi & Bảo mật",
        points: [
          "Thao tác cơ bản: snmpget (lấy giá trị 1 hoặc nhiều OID xác định), snmpgetnext (duyệt từ điển — lexicographic order để lấy đối tượng kế tiếp trong MIB, là nền tảng của snmpwalk), snmpset (thay đổi đối tượng READ_WRITE).",
          "Các PDU chính: GetRequest (0), GetNextRequest (1), GetResponse / Response (2), SetRequest (3), Trap (4 — SNMPv1), GetBulkRequest (5 — SNMPv2), InformRequest (6 — có xác nhận ACK), SNMPv2-Trap (7), Report (8).",
          "Mã lỗi SNMP ErrorStatus (0..5): 0 = noError, 1 = tooBig (gói tin vượt MTU), 2 = noSuchName (OID không tồn tại), 3 = badValue (sai kiểu/giá trị khi Set), 4 = readOnly (ghi vào đối tượng chỉ đọc), 5 = genErr (lỗi chung).",
          "7 Generic Trap trong SNMPv1 (0..6): 0 = coldStart, 1 = warmStart, 2 = linkDown, 3 = linkUp, 4 = authenticationFailure, 5 = egpNeighborLoss, 6 = enterpriseSpecific.",
          "Bảo mật SNMPv1/v2c: Dùng 3 cơ chế: (1) Community String (Read-only mặc định public, Read-write mặc định private, Trap community), (2) SNMP View (giới hạn nhánh MIB được phép xem/sửa), (3) SNMP ACL (giới hạn IP của NMS được phép truy vấn)."
        ],
        callout: {
          type: "warning",
          title: "Bẫy hay gặp ở Lecture 1",
          text: "1) Port 161 dùng cho Poll (NMS -> Agent), Port 162 dùng cho Trap (Agent -> NMS). 2) Fault Management có 3 bước (xác định vị trí -> cô lập -> xử lý), KHÔNG phải cấu hình hay hiệu năng là phức tạp nhất. 3) Đối tượng READ_WRITE chỉ sửa được bằng snmpset; ifOperStatus là READ_ONLY, chỉ ifAdminStatus là READ_WRITE."
        }
      }
    ]
  },
  {
    id: "chuong-2-lecture-2",
    badge: "Chương II · Lecture 2",
    title: "Thiết bị mạng, Cisco IOS CLI & Định tuyến tĩnh",
    subtitle: "9 câu trong đề chuẩn (2 Nhớ · 4 Hiểu · 3 Vận dụng)",
    sections: [
      {
        heading: "1. Thiết bị mạng, Phần cứng Router & Kết nối vật lý",
        points: [
          "Hub/Repeater hoạt động ở Tầng 1 (Vật lý); Switch/Bridge ở Tầng 2 (Liên kết dữ liệu — chia collision domain); Router ở Tầng 3 (Mạng — chia broadcast domain, định tuyến liên mạng).",
          "Chức năng chính của Router: Xác định đường đi (Routing) và Chuyển tiếp gói tin (Forwarding). 5 chức năng phụ trong slide: hỗ trợ QoS, kiểm soát tắc nghẽn, thực hiện NAT/DHCP, lọc gói ACL, và chặn broadcast liên mạng.",
          "4 loại bộ nhớ Router: ROM (chứa POST, Bootstrap, ROM Monitor, Mini-IOS), RAM/DRAM (mất khi tắt nguồn: running-config, bảng định tuyến, bảng ARP, packet buffer), Flash (bộ nhớ không bay hơi chứa file ảnh Cisco IOS .bin), NVRAM (lưu startup-config)."
        ],
        table: {
          headers: ["Thành phần / Loại cáp", "Chức năng & Quy tắc nối"],
          rows: [
            ["Cáp thẳng (Straight-through)", "Nối thiết bị khác loại: PC–Switch, Router–Switch (theo chuẩn T568A–T568A hoặc T568B–T568B)"],
            ["Cáp chéo (Crossover)", "Nối thiết bị cùng loại: Switch–Switch, Router–Router, PC–PC, PC–Router (đổi cặp 1-2 sang 3-6)"],
            ["Cáp Rollover (Console)", "Nối cổng Console (RJ45) của Router/Switch với cổng COM/USB máy tính (đảo ngược pinout 1–8 sang 8–1)"],
            ["Cáp Serial DCE / DTE", "Nối trực tiếp 2 cổng Serial giữa hai Router trong lab; đầu DCE phải cấu hình lệnh clock rate (ví dụ 64000)"]
          ]
        }
      },
      {
        heading: "2. Khởi động IOS & Các chế độ dòng lệnh Cisco CLI",
        points: [
          "3 giai đoạn khởi động Router: (1) POST kiểm tra phần cứng từ ROM, (2) Bootstrap nạp Cisco IOS từ Flash (nếu lỗi vào ROMMON hoặc Rxboot), (3) Nạp startup-config từ NVRAM vào running-config trên RAM (nếu NVRAM trống -> vào Setup Mode hỏi có tiếp tục initial configuration dialog không).",
          "3 phương thức vào CLI: cổng Console (vật lý trực tiếp), cổng AUX (modem từ xa), Telnet/SSH qua đường mạng (cấu hình trên line vty 0 4).",
          "Ưu tiên mật khẩu đặc quyền: nếu đặt cả enable password và enable secret thì Router luôn dùng enable secret (mã hóa MD5 mặc định). Lệnh service password-encryption mã hóa (kiểu 7 yếu) tất cả mật khẩu trừ enable secret (đã băm MD5)."
        ],
        table: {
          headers: ["Chế độ CLI", "Dấu nhắc", "Lệnh chuyển vào & Mục đích"],
          rows: [
            ["User EXEC", "Router>", "Mặc định khi mới đăng nhập — chỉ xem thông tin cơ bản (show version, ping)"],
            ["Privileged EXEC", "Router#", "Lệnh enable — toàn quyền kiểm tra (show running-config, debug, copy run start)"],
            ["Global Configuration", "Router(config)#", "Lệnh configure terminal (conf t) — cấu hình toàn cục (hostname, ip route, enable secret)"],
            ["Interface / Subinterface", "(config-if)# / (config-subif)#", "interface f0/0 hoặc interface f0/0.10 — gán IP, no shutdown, encapsulation dot1Q"],
            ["Line Configuration", "(config-line)#", "line console 0 hoặc line vty 0 4 — đặt password & login cho Console/Telnet"],
            ["Router Configuration", "(config-router)#", "router rip hoặc router ospf 1 — cấu hình giao thức định tuyến động"],
            ["ROM Monitor", "rommon 1 >", "Chế độ khôi phục mật khẩu hoặc nạp lại IOS qua TFTP khi hỏng Flash"]
          ]
        }
      },
      {
        heading: "3. Phân loại Định tuyến, AD, Metric & Định tuyến tĩnh",
        points: [
          "IGP (Interior Gateway Protocol — chạy trong 1 AS): RIP, IGRP, EIGRP, OSPF, IS-IS. EGP (Exterior Gateway Protocol — nối giữa các AS): BGP (số AS được đăng ký qua InterNIC/IANA).",
          "Distance Vector (RIPv1/v2, IGRP): gửi toàn bộ bảng định tuyến định kỳ cho láng giềng (tin đồn). Link State (OSPF, IS-IS): gửi LSA mô tả trạng thái liên kết để mọi router tự dựng LSDB và chạy thuật toán Dijkstra SPF. Hybrid / Advanced DV: EIGRP.",
          "Classful (RIPv1, IGRP): KHÔNG mang subnet mask trong gói update (không hỗ trợ VLSM/CIDR). Classless (RIPv2, EIGRP, OSPF, BGP): mang subnet mask trong gói update (hỗ trợ VLSM/CIDR).",
          "Administrative Distance (AD — độ tin cậy của nguồn học route, càng nhỏ càng ưu tiên): Connected = 0, Static (outgoing interface) = 0, Static (next-hop IP) = 1, External BGP = 20, Internal EIGRP = 90, IGRP = 100, OSPF = 110, IS-IS = 115, RIP = 120, External EIGRP = 170, Internal BGP = 200, Unknown/Unusable = 255.",
          "Metric (chi phí đo đường đi trong cùng 1 giao thức): RIP dùng Hop count (tối đa 15, 16 là unreachable); OSPF dùng Cost = 10^8 / Bandwidth(bps) = 10^5 / Bandwidth(kbps); EIGRP mặc định dùng Bandwidth + Delay (có thể tính Reliability, Load, MTU).",
          "Quy tắc chọn route: Router luôn ưu tiên Prefix dài nhất (Longest Prefix Match) trước -> sau đó mới so AD (nếu học từ nhiều giao thức khác nhau) -> cuối cùng so Metric (nếu cùng giao thức)."
        ],
        code: `Router(config)# ip route <Network_Đích> <Subnet_Mask> <Next_Hop_IP | Exit_Interface> [AD]
! Default Route (đẩy mọi lưu lượng chưa biết ra cổng ISP):
Router(config)# ip route 0.0.0.0 0.0.0.0 203.162.1.1
! Floating Static Route (dự phòng khi route chính có AD nhỏ hơn bị mất):
Router(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2 130
! Kiểm tra & lưu cấu hình:
Router# show ip route
Router# copy running-config startup-config   (hoặc write memory)`
      }
    ]
  },
  {
    id: "chuong-2-lecture-3",
    badge: "Chương II · Lecture 3",
    title: "Định tuyến động (RIPv2, OSPF), VLAN, NAT & Dịch vụ",
    subtitle: "8 câu trong đề chuẩn (2 Nhớ · 3 Hiểu · 3 Vận dụng)",
    sections: [
      {
        heading: "1. Giao thức RIPv1 / RIPv2 & OSPF",
        points: [
          "RIP (Routing Information Protocol): Giao thức Distance Vector dựa trên thuật toán Bellman-Ford, AD = 120, chu kỳ cập nhật định kỳ 30 giây, hold-down/invalid timers, tối đa 15 hop (16 = không tới được).",
          "So sánh RIPv1 và RIPv2: RIPv1 dùng Broadcast (255.255.255.255), Classful (tự tóm tắt theo lớp mạng, không mang subnet mask); RIPv2 dùng Multicast 224.0.0.9, Classless (hỗ trợ VLSM với lệnh no auto-summary) và hỗ trợ xác thực.",
          "OSPF (Open Shortest Path First): Giao thức Link-State, AD = 110, phân cấp theo Area (Area 0 là Backbone Area), dùng Dijkstra (SPF) tính cây đường đi ngắn nhất, dùng Wildcard Mask (255.255.255.255 - Subnet Mask).",
          "4 bước hoạt động của OSPF: (1) Thiết lập Router-ID -> (2) Thiết lập quan hệ láng giềng (Neighbor via Hello packets, multicast 224.0.0.5/224.0.0.6) -> (3) Trao đổi LSA để đồng bộ cơ sở dữ liệu trạng thái liên kết (LSDB) -> (4) Chạy thuật toán Dijkstra xây dựng bảng định tuyến.",
          "CDP (Cisco Discovery Protocol): Giao thức sở hữu độc quyền của Cisco hoạt động ở Tầng 2 (Data Link) để khám phá thiết bị Cisco láng giềng kết nối trực tiếp (show cdp neighbors [detail]). Lưu ý: CDP KHÔNG phải giao thức định tuyến."
        ],
        code: `! Cấu hình RIPv2 hỗ trợ VLSM:
Router(config)# router rip
Router(config-router)# version 2
Router(config-router)# no auto-summary
Router(config-router)# network 192.168.1.0

! Cấu hình OSPF (process-id cục bộ 1..65535, mạng 192.168.10.0/26 -> wildcard 0.0.0.63):
Router(config)# router ospf 1
Router(config-router)# network 192.168.10.0 0.0.0.63 area 0
Router# show ip route ospf`
      },
      {
        heading: "2. Switch, VLAN, Trunking, VTP & Inter-VLAN Routing",
        points: [
          "Phạm vi VLAN ID (0..4095): 0 và 4095 dành riêng (reserved); 1002–1005 dành riêng cho Token Ring/FDDI (không xóa được); Normal VLAN: 1–1001 (VLAN 1 là Native VLAN mặc định); Extended VLAN: 1006–4094.",
          "Xóa VLAN (no vlan <id>): các cổng đang thuộc VLAN đó trở thành cổng mồ côi (orphan ports — inactive) cho đến khi được gán lại vào VLAN khác bằng switchport access vlan <id>.",
          "Switchport Mode: access (kết nối thiết bị đầu cuối, chỉ thuộc 1 VLAN dữ liệu) vs trunk (truyền tải nhiều VLAN qua 1 liên kết vật lý giữa Switch–Switch hoặc Switch–Router).",
          "Giao thức đóng gói Trunking: IEEE 802.1Q (dot1Q — chuẩn mở quốc tế, chèn thẻ 4 byte vào Ethernet frame, hỗ trợ Native VLAN không gắn thẻ) và ISL (Inter-Switch Link — độc quyền Cisco, đóng gói thêm header 26B + trailer 4B).",
          "VTP (VLAN Trunking Protocol): Đồng bộ cấu hình VLAN giữa các Switch qua cổng Trunk khi trùng Domain Name. 3 mode: Server (tạo/sửa/xóa VLAN & quảng bá), Client (nhận đồng bộ, không tự tạo/sửa), Transparent (chỉ chuyển tiếp thông tin VTP nhưng tự quản lý VLAN cục bộ).",
          "Inter-VLAN Routing: 2 cách — (1) Router-on-a-stick (chia subinterface trên cổng Router, bật no shutdown trên cổng vật lý và gán encapsulation dot1Q <vlan-id> + IP gateway), (2) Switch Layer 3 (tạo SVI interface vlan <id> và bật lệnh ip routing)."
        ],
        code: `! Router-on-a-stick cho VLAN 10 và VLAN 20:
Router(config)# interface g0/0
Router(config-if)# no shutdown
Router(config)# interface g0/0.10
Router(config-subif)# encapsulation dot1Q 10
Router(config-subif)# ip address 192.168.10.1 255.255.255.0`
      },
      {
        heading: "3. NAT / PAT & Cấu hình dịch vụ DHCP, DNS, Mail, Web",
        points: [
          "3 dải IP Private chuẩn RFC 1918 (không định tuyến trên Internet): Lớp A: 10.0.0.0/8; Lớp B: 172.16.0.0 – 172.31.255.255 (/12); Lớp C: 192.168.0.0 – 192.168.255.255 (/16).",
          "4 khái niệm địa chỉ NAT: Inside Local (IP nội bộ thật của máy nguồn, thường là private), Inside Global (IP đại diện cho máy nguồn nhìn từ bên ngoài/Internet, thường là public), Outside Local (IP của đích bên ngoài nhìn từ bên trong), Outside Global (IP thật trên Internet của đích bên ngoài).",
          "3 loại NAT: Static NAT (ánh xạ tĩnh 1-1 cho Web/Mail server cần truy cập từ Internet), Dynamic NAT (ánh xạ động 1-1 từ dải private theo ACL sang pool public), PAT / NAT Overload (nhiều IP private dùng chung 1 IP public bằng cách phân biệt qua số Port nguồn, có từ khóa overload).",
          "DHCP Relay (ip helper-address <IP_DHCP_Server>): cấu hình trên cổng Router nối LAN khi DHCP Server nằm ở subnet khác, giúp chuyển tiếp gói Broadcast DHCPDiscover thành Unicast tới DHCP Server.",
          "Dịch vụ tầng ứng dụng trong Packet Tracer / Lab: DNS phân giải tên miền sang IP (UDP/TCP 53), Web HTTP/HTTPS (TCP 80/443), Email gồm SMTP gửi thư (TCP 25) và POP3/IMAP nhận thư (TCP 110/143)."
        ],
        code: `! Cấu hình DHCP Server trên Router:
Router(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10
Router(config)# ip dhcp pool LAN_1
Router(dhcp-config)# network 192.168.1.0 255.255.255.0
Router(dhcp-config)# default-router 192.168.1.1
Router(dhcp-config)# dns-server 8.8.8.8

! Cấu hình PAT (NAT Overload):
Router(config)# access-list 1 permit 192.168.1.0 0.0.0.255
Router(config)# ip nat inside source list 1 interface s0/0/0 overload
Router(config)# interface f0/0
Router(config-if)# ip nat inside
Router(config)# interface s0/0/0
Router(config-if)# ip nat outside`
      }
    ]
  },
  {
    id: "chuong-3-lecture-4",
    badge: "Chương III · Lecture 4",
    title: "Windows Server, Active Directory, User & Group",
    subtitle: "9 câu trong đề chuẩn (2 Nhớ · 4 Hiểu · 3 Vận dụng)",
    sections: [
      {
        heading: "1. Windows Server, Workgroup vs Domain & Các phiên bản",
        points: [
          "So sánh giới hạn phần cứng (slide Ch.III): Windows Client hỗ trợ tối đa 2 CPU vật lý và 2 TB RAM; Windows Server hỗ trợ tới 64 CPU vật lý và 24 TB RAM.",
          "Windows Server 2016 Standard vs Datacenter: Cả hai hỗ trợ đầy đủ vai trò AD, DNS, DHCP, File; nhưng Standard giới hạn tối đa 2 máy ảo (VMs) + 1 Hyper-V host, còn Datacenter cho phép không giới hạn VM (Unlimited VMs) và có thêm Storage Spaces Direct, Shielded VMs, Software-Defined Networking (SDN).",
          "Workgroup vs Domain: Workgroup quản lý phân tán (khuyến nghị < 10 máy), CSDL tài khoản nằm trong SAM (C:\\Windows\\system32\\config). Domain quản lý tập trung bằng Active Directory, CSDL nằm trong tệp NTDS.DIT (C:\\Windows\\NTDS) trên Domain Controller (DC).",
          "3 vai trò máy chủ: Stand-alone Server (độc lập trong Workgroup), Member Server (gia nhập Domain nhưng không giữ NTDS.DIT), Domain Controller — DC (chạy AD DS, xác thực đăng nhập Domain). Lưu ý: Không nên hạ cấp (demote) PDC trừ khi bất khả kháng; dùng ADC (Additional DC) để dự phòng và cân bằng tải.",
          "RODC (Read-Only Domain Controller): DC chỉ đọc đặt tại chi nhánh bảo mật vật lý kém; kết hợp Credential Caching (lưu cache mật khẩu được chỉ định) và Read-only DNS."
        ]
      },
      {
        heading: "2. Kiến trúc Active Directory (AD DS)",
        points: [
          "4 thành phần dữ liệu: Objects (tài nguyên như User, Group, Computer, OU), Attributes (thuộc tính của object như tên, email), Schema (định nghĩa mọi Class objects và Attribute objects — quan hệ 1-nhiều giữa Class và Attributes), Container (chứa các objects khác).",
          "Cấu trúc Logic (4 thành phần): Domain (ranh giới quản trị/bảo mật/nhân bản cơ bản) -> OU (Organizational Unit — đơn vị tổ chức nhỏ nhất có thể gán GPO và ủy quyền quản trị Delegate Control) -> Tree (tập các Domain chung không gian tên DNS liên kết tin cậy 2 chiều) -> Forest (tập các Tree chung Schema, chung Global Catalog — GC và tin cậy bắc cầu 2 chiều).",
          "Cấu trúc Vật lý: Site (tập các subnet IP kết nối tốc độ cao, dùng kiểm soát nhân bản AD và tối ưu đăng nhập), Domain Controller, và WAN link nối giữa các Site.",
          "Hệ thống định danh & ủy quyền IDA (Identity & Access Management) trong AD gồm 4 chức năng: quản lý dịch vụ thư mục, cung cấp thông tin định danh cho ứng dụng, bảo vệ thông tin/quyền truy cập, và xác thực tập trung (Single Sign-On / Kerberos).",
          "VMware Lab chuẩn bị mạng: VMnet0 (Bridged — nối trực tiếp mạng vật lý), VMnet1 (Host-only — cô lập nội bộ), VMnet8 (NAT — ra Internet qua IP máy host); hỗ trợ tới 20 card mạng ảo."
        ]
      },
      {
        heading: "3. Tài khoản User, Group, SID/ACL & Chiến lược phân quyền",
        points: [
          "Công cụ quản trị: Tài khoản cục bộ dùng lusrmgr.msc hoặc compmgmt.msc; tài khoản Domain dùng Active Directory Users and Computers (dsa.msc).",
          "Quy tắc đặt tên User: 1–20 ký tự, không phân biệt hoa thường, KHÔNG được chứa: \" / \\ [ ] : ; | = , + * ? < >. Tài khoản Built-in (Administrator, Guest) KHÔNG thể xóa nhưng có thể đổi tên hoặc vô hiệu hóa.",
          "Mỗi đối tượng có DN (Distinguished Name — đường dẫn LDAP đầy đủ, duy nhất toàn Domain) và RDN (Relative Distinguished Name — phần định danh trong container hiện tại). Bảo vệ OU khỏi xóa nhầm bằng thuộc tính Protect object from accidental deletion.",
          "Security Group (có SID, gán vào ACL để cấp quyền và dùng làm nhóm mail) vs Distribution Group (không có SID, không gán vào ACL, chỉ dùng phân phối email).",
          "4 phạm vi nhóm (Group Scope): Local (chỉ trên 1 máy), Domain Local (gán quyền tài nguyên trong chính Domain đó), Global (nhóm user cùng Domain, có thể gán vào DL/U của bất kỳ Domain nào), Universal (gom user từ nhiều Domain trong Forest)."
        ],
        table: {
          headers: ["Chiến lược / Khái niệm", "Chuẩn Microsoft & Ý nghĩa thực tế"],
          rows: [
            ["A - G - DL - P (1 Domain)", "Account -> Global Group -> Domain Local Group -> Permission (khuyến nghị cho Single Domain)"],
            ["A - G - U - DL - P (Multi-Domain)", "Account -> Global -> Universal -> Domain Local -> Permission (chuẩn Multi-Domain / Forest)"],
            ["A - DL - P / A - G - P / A - G - L - P", "Các biến thể trong tài liệu học phần (A - G - L - P dùng nhóm Local trên máy thành viên/Workgroup)"],
            ["SID, ACE & ACL", "Mỗi User/Group có SID duy nhất; DACL gồm các ACE xác định Allow/Deny cho từng SID; SACL ghi nhận Audit"],
            ["Lệnh CLI quản trị nhanh", "net user, net localgroup, net group (cục bộ/domain); dsadd, dsrm, dsmove, dsget, dsmod, dsquery (AD DS)"]
          ]
        }
      }
    ]
  },
  {
    id: "chuong-3-lecture-5",
    badge: "Chương III · Lecture 5",
    title: "Policy/GPO, Quản trị File/NTFS, Đĩa, Dịch vụ & Sao lưu",
    subtitle: "8 câu trong đề chuẩn (2 Nhớ · 3 Hiểu · 3 Vận dụng)",
    sections: [
      {
        heading: "1. Local Security Policy (secpol.msc) & Group Policy (gpedit.msc / GPMC)",
        points: [
          "Password Policy mặc định trong AD Domain: Enforce password history = 24 mật khẩu, Maximum password age = 42 ngày, Minimum password age = 1 ngày, Password must meet complexity = Enabled, Store passwords using reversible encryption = Disabled (lưu 2 chiều rất kém an toàn -> phải tắt).",
          "Account Lockout Policy: Account lockout threshold mặc định = 0 (không khóa). Khi đặt threshold > 0 (ví dụ 5 lần), buộc phải có Account lockout duration (T1 >= T2) >= Reset account lockout counter after (T2).",
          "Security Options hay thi: Interactive logon: Do not display last user name; Do not require CTRL+ALT+DEL; Shutdown: Allow system to be shutdown without having to log on; Accounts: Rename administrator account. User Rights Assignment: nguyên tắc Deny luôn thắng Allow.",
          "Group Policy (GPO): Mở cục bộ bằng gpedit.msc, cập nhật cưỡng bức ngay lập tức bằng gpupdate /force (hoặc gpresult /r để kiểm tra). Mỗi chính sách có 3 trạng thái: Not configured, Enabled, Disabled. Ví dụ cấu hình: tắt Shutdown Event Tracker (Display Shutdown Event Tracker -> Disabled), ẩn Control Panel, Start Menu, Desktop.",
          "Thứ tự áp dụng GPO: Local -> Site -> Domain -> OU cha -> OU con (L-S-D-O-U). Khi xung đột, cấp sau/cấp thấp hơn (gần User/Computer nhất) sẽ thắng. Computer Configuration luôn xử lý trước khi User đăng nhập.",
          "Ngoại lệ thừa kế: Block Inheritance (chặn GPO từ cấp trên) nhưng bị vô hiệu hóa bởi No Override / Enforced (ép buộc GPO cấp trên luôn thắng). Starter GPOs chỉ hỗ trợ nhánh Administrative Templates.",
          "Sao lưu & phục hồi GPO trong GPMC (gpmc.msc): Back Up (lưu bản dự phòng), Restore (khôi phục đúng GPO cũ), Copy/Paste (nhân bản GPO mới), Import Settings (nhập thiết lập vào GPO khác và giữ nguyên Links & Security Filtering hiện tại của GPO đích)."
        ]
      },
      {
        heading: "2. Quản trị File, Quyền Share & Quyền NTFS",
        points: [
          "Nguyên tắc chia sẻ (Share): Chỉ chia sẻ được Thư mục (Folder), KHÔNG chia sẻ được tệp (File) riêng lẻ. Khi Copy thư mục đang share -> bản gốc giữ share, bản copy mất share; khi Move thư mục đang share -> mất share.",
          "Quyền Share (3 mức): Read, Change, Full Control (khi tạo Share mới trên Server, mặc định nhóm Everyone có quyền Read — cần đổi sang Authenticated Users hoặc phân quyền chặt hơn). Giám sát qua Computer Management -> Shared Folders (Shares, Sessions, Open Files).",
          "Quyền NTFS (kiểm tra Access Token chứa SID người dùng/nhóm đối chiếu với DACL): 6 Basic Permissions (Full Control, Modify, Read & Execute, List Folder Contents, Read, Write) và 14 Special Permissions (như Traverse Folder/Execute File, Take Ownership, Change Permissions...).",
          "5 nguyên tắc kết hợp quyền NTFS: (1) Đa quyền có tính tích lũy (cộng dồn tất cả quyền Allow từ các nhóm), (2) Quyền trên File thắng quyền trên Folder, (3) Deny luôn thắng Allow, (4) Khi tắt thừa kế (Disable Inheritance) có 2 chọn lựa: Convert inherited permissions thành explicit hoặc Remove all inherited permissions, (5) Khi truy cập qua mạng (Share + NTFS) thì áp dụng quyền HẸP NHẤT (Most Restrictive — giao của Share và NTFS), còn đăng nhập cục bộ chỉ chịu NTFS.",
          "Quy tắc Copy / Move đối với NTFS: Copy (cùng hay khác phân vùng) luôn tạo bản sao kế thừa quyền của thư mục ĐÍCH; Move cùng phân vùng NTFS giữ nguyên quyền CŨ; Move khác phân vùng thực chất là Copy rồi Delete nên nhận quyền của thư mục ĐÍCH; Copy/Move sang phân vùng FAT32/non-NTFS làm mất toàn bộ quyền NTFS."
        ]
      },
      {
        heading: "3. Quản trị Đĩa, Máy in, Dịch vụ mạng & Sao lưu phục hồi",
        points: [
          "Basic Disk vs Dynamic Disk: Basic Disk hỗ trợ MBR (tối đa 4 Primary hoặc 3 Primary + 1 Extended chứa Logical, dung lượng partition max ~2TB) và GPT (tới 128 Primary, > 2TB). Dynamic Disk cho phép tạo các Volume linh hoạt (Simple, Spanned — ghép nhiều đĩa, Striped/RAID-0 — tăng tốc không chịu lỗi, Mirrored/RAID-1 — nhân đôi chịu 1 đĩa hỏng dung lượng 50%, RAID-5 — tối thiểu 3 đĩa chịu 1 đĩa hỏng dùng parity).",
          "Dịch vụ mạng trên Windows Server: DNS (Active Directory-Integrated Zone lưu trong AD, Forward/Reverse Lookup, bản ghi A/AAAA/PTR/MX/CNAME/SRV/NS), DHCP (khởi tạo DORA: Discover -> Offer -> Request -> Acknowledge; cấp phát IP, Subnet Mask, Gateway, DNS; tạo Scope & Reservation theo MAC), Web/IIS & FTP, Print Server (quản lý máy in mạng, Printer Pool).",
          "Sao lưu & Phục hồi (Windows Server Backup — wbadmin): Full Backup (sao lưu toàn bộ và XÓA cờ Archive bit), Incremental Backup (chỉ sao lưu file mới/đổi kể từ Full/Incremental gần nhất và XÓA Archive bit -> backup nhanh nhất, restore chậm phải ghép Full + nhiều Incremental), Differential Backup (sao lưu file đổi kể từ Full gần nhất và KHÔNG XÓA Archive bit -> restore chỉ cần Full + Differential cuối). Shadow Copies (Previous Versions) cho phép khôi phục phiên bản cũ của file dùng chung."
        ],
        callout: {
          type: "warning",
          title: "Bẫy hay gặp ở Lecture 5",
          text: "1) Share Everyone mặc định là Read; nếu Share cho Everyone=Read mà NTFS cho User=Full Control thì truy cập qua mạng chỉ được READ! 2) Import GPO trong GPMC giữ nguyên Links & Security Filtering của GPO đích. 3) Incremental xóa Archive bit còn Differential giữ nguyên Archive bit."
        }
      }
    ]
  },
  {
    id: "chuong-4-lecture-6",
    badge: "Chương IV · Lecture 6",
    title: "Bảo mật mạng: Khái niệm, Nguy cơ tấn công & IDS / Firewall",
    subtitle: "8 câu trong đề chuẩn (3 Nhớ · 5 Hiểu · 0 Vận dụng)",
    sections: [
      {
        heading: "1. Khái niệm cơ bản An toàn thông tin (4.1)",
        points: [
          "Định nghĩa theo ITU: Bảo mật thông tin là các quy chuẩn đảm bảo ngăn chặn sự truy nhập, tiết lộ hoặc phá hoại thông tin trái phép. Nguyên tắc cơ bản: Khả năng truy cập (Accessibility) luôn TỈ LỆ NGHỊCH với khả năng bảo mật (Security).",
          "5 yếu tố của An toàn thông tin: (1) Bí mật (Confidentiality), (2) Toàn vẹn (Integrity), (3) Sẵn sàng (Availability), (4) Chính xác (Accuracy), (5) Không khước từ / Chống chối bỏ (Non-repudiation).",
          "Mối đe dọa (Threat) gồm 3 thành phần: Mục tiêu (Target), Tác nhân (Agent), Hành vi; phân loại theo có mục đích/không mục đích và từ bên trong/bên ngoài.",
          "Lỗ hổng hệ thống (Vulnerable): điểm yếu trong lập trình (back-door), hệ điều hành, ứng dụng, cấu hình vật lý, hoặc quy trình quản lý. Lưu ý: kết nối vật lý không an toàn là nguy cơ cấp độ CAO.",
          "Công thức chuẩn trong slide: Nguy cơ (Risk) = Mối đe dọa (Threat) + Lỗ hổng hệ thống (Vulnerability). Chia 3 cấp độ (Cao, Trung bình, Thấp) và đánh giá hậu quả theo 5 tiêu chí: Chi phí tài chính, Thời gian khắc phục, Danh dự/uy tín, Tài nguyên hệ thống, Cơ hội kinh doanh."
        ]
      },
      {
        heading: "2. Các nguy cơ tấn công mạng (4.2)",
        table: {
          headers: ["Loại tấn công", "Cơ chế, Công cụ & Cách phòng chống"],
          rows: [
            ["Scanning (Dò quét)", "Gồm Port Scanning (Nmap), Vulnerability Scanning, Network Scanning (Ping Sweep). Phòng chống: bật IDS phát hiện, lọc/chặn ICMP echo từ bên ngoài"],
            ["Spoofing (Giả mạo)", "Giả địa chỉ IP nguồn / lợi dụng Source Routing để vượt bộ lọc. Đối phó: tắt source routing, lọc egress/ingress và so sánh giá trị TTL bất thường"],
            ["Session Hijacking (Chiếm phiên)", "Khác Spoofing ở chỗ đánh cắp cookie/số thứ tự TCP của phiên đang tồn tại. 3 bước: (1) Dò tìm phiên, (2) Tái đồng bộ bằng gói RST/FIN, (3) Chèn gói dữ liệu. Công cụ: Juggernaut, Hunt, Burp Suite"],
            ["DoS (Từ chối dịch vụ)", "Các kiểu kinh điển: Ping of Death (gói ICMP > 65.535 byte), LAND Attack (đặt IP nguồn = IP đích gây vòng lặp vô hạn), WinNuke (gửi dữ liệu OOB vào cổng 139 làm treo Windows), CPU Hog, Bubonic, RPC Locator, SSPing/Targa"],
            ["DDoS (DoS phân tán)", "3 thành phần: Master (Handler), Slave (Zombie/Bot), Victim. Phòng chống: Network-ingress filtering, Rate-limiting / Traffic shaping, IDS, Host/Network-auditing, công cụ dò Find_ddos / SARA / Zombi Zapper, và thiết bị DPS (như FortGuard, NetScaler)"],
            ["Backdoor / Trojan", "Kẻ tấn công ẩn tiến trình dưới tên dịch vụ Windows đang không hoạt động (idle) để duy trì cửa hậu lâu dài"]
          ]
        }
      },
      {
        heading: "3. Giải pháp Bảo mật: Hệ thống phát hiện xâm nhập (IDS)",
        points: [
          "IDS (Intrusion Detection System): Hệ thống giám sát lưu lượng/nhật ký để phát hiện hành vi xâm nhập hoặc vi phạm chính sách. Quy trình 3 bước: (1) Thu thập dữ liệu -> (2) Phân tích -> (3) Cảnh báo.",
          "5 hệ thống KHÔNG PHẢI là IDS (hay ra trắc nghiệm): (1) Công cụ giám sát lưu lượng DoS đơn thuần, (2) Công cụ quét lỗ hổng (Vulnerability Scanner), (3) Phần mềm Antivirus, (4) Firewall truyền thống, (5) Hệ thống mật mã / VPN / SSL / Kerberos / RADIUS.",
          "2 phương pháp phân tích của IDS: Dựa trên dấu hiệu (Signature-based — nhanh, chính xác với tấn công đã biết, không phát hiện zero-day) và Dựa trên bất thường (Anomaly-based — so với đường chuẩn baseline, phát hiện tấn công mới nhưng nhiều báo động giả)."
        ],
        table: {
          headers: ["Tiêu chí", "NIDS (Network-based IDS)", "HIDS (Host-based IDS)"],
          rows: [
            ["Vị trí đặt", "Cảm biến giám sát trên phân đoạn mạng (SPAN/Mirror port)", "Cài trực tiếp trên các host xung yếu hoặc máy chủ vùng DMZ"],
            ["Ưu điểm", "Giám sát rộng toàn mạng, phát hiện được Port Scan (Nmap), không tốn tài nguyên các máy trạm", "Biết chính xác tài khoản user, đọc được dữ liệu ĐÃ GIẢI MÃ, xác định được cuộc tấn công đã thành công hay chưa"],
            ["Nhược điểm", "Tỉ lệ False Positive cao; KHÔNG đọc được traffic mã hóa (SSL/SSH/IPSec); có độ trễ; dễ bị đánh lừa bởi phân mảnh gói tin chồng chéo", "Nếu hệ điều hành bị hạ gục thì HIDS cũng sập theo; KHÔNG phát hiện được Port Scan trên toàn mạng"]
          ]
        }
      },
      {
        heading: "4. Giải pháp Bảo mật: Tường lửa (Firewall)",
        points: [
          "4 vùng bảo mật (Security Zones): Mạng nội bộ (Internal/LAN), Vùng đệm DMZ (chứa các máy chủ công cộng: Web, Mail, DNS, FTP), Server Farm (chứa máy chủ dữ liệu lõi: Database, LDAP), và Internet (mạng không tin cậy).",
          "Phân loại Firewall: Theo vị trí (Network Firewall vs Host-based Firewall); Theo nền tảng (Software vs Hardware); Theo khả năng xử lý (Packet Filter — Tầng 3–4, Application Proxy/Filter — Tầng 7, Stateful Inspection Filter — kiểm tra trạng thái kết nối Tầng 3–7).",
          "3 mô hình triển khai Firewall: (1) Mô hình 1 Firewall có 3 giao diện chia 3 vùng (Internal, DMZ, Internet); (2) Mô hình 2 Firewall (External + Internal) cô lập hoàn toàn vùng DMZ nằm giữa; (3) Mô hình 3 Firewall kiểm soát chéo độc lập mọi cặp vùng lưu lượng.",
          "7 thuộc tính của mỗi luật (Rule) Firewall: (1) Vùng/Giao diện nguồn (Source Zone/Interface), (2) Địa chỉ nguồn (Source IP), (3) Cổng nguồn (Source Port), (4) Vùng/Giao diện đích (Dest Zone/Interface), (5) Địa chỉ đích (Dest IP), (6) Cổng/Giao thức đích (Dest Port/Protocol), (7) Hành động (Action: Allow / Deny / Drop)."
        ],
        callout: {
          type: "info",
          title: "Trọng tâm Lecture 6",
          text: "Lecture 6 chỉ ra 3 câu Nhớ và 5 câu Hiểu. Hãy nhớ kỹ: công thức Nguy cơ = Mối đe dọa + Lỗ hổng; 5 yếu tố ATTT; HIDS đọc được traffic sau giải mã còn NIDS thì không; HIDS không bắt được Port Scan; LAND attack dùng IP nguồn = IP đích; WinNuke tấn công port 139; và 5 hệ thống KHÔNG phải IDS."
        }
      }
    ]
  },
  {
    id: "bay-de-thi-tong-hop",
    badge: "Đối chiếu & Bẫy đề",
    title: "Tổng hợp Bẫy đề thi & Quy đổi số liệu dễ nhầm",
    subtitle: "Những con số, từ khóa và câu hỏi dễ mất điểm nhất",
    sections: [
      {
        heading: "Bảng quy đổi con số & thông số chuẩn Slide",
        table: {
          headers: ["Chủ đề", "Thông số chuẩn theo Slide", "Bẫy hay sai"],
          rows: [
            ["SNMP Ports", "161 = Polling (NMS -> Agent), 162 = Trap (Agent -> NMS)", "Đảo ngược 161 và 162 hoặc chọn TCP"],
            ["Administrative Distance", "Connected 0, Static next-hop 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120", "Nhớ nhầm OSPF 120 / RIP 110"],
            ["RIP Hop Count", "Tối đa 15 hop; 16 hop = không tới được (unreachable)", "Chọn tối đa 16 hop hợp lệ"],
            ["VLAN ID", "0 & 4095 reserved; 1–1001 Normal (1 = Native mặc định); 1002–1005 Token Ring; 1006–4094 Extended", "Tưởng xóa được VLAN 1 hoặc 1002–1005"],
            ["Win Server 2016 License", "Standard: tối đa 2 VMs + 1 Hyper-V host; Datacenter: Unlimited VMs + SDN/S2D", "Nhầm Standard được 4 VM hoặc không chạy Hyper-V"],
            ["Password & Lockout Policy", "History = 24, Max age = 42 ngày, Min age = 1 ngày, Lockout Duration >= Reset Counter", "Chọn Lockout Duration < Reset Counter"],
            ["Thứ tự & Phản hồi GPO", "Áp dụng L -> S -> D -> OU (thấp hơn thắng); Block Inheritance thua Enforced", "Tưởng Site thắng OU hoặc Block thắng Enforced"],
            ["Share + NTFS", "Cả hai cùng tồn tại -> lấy giao quyền HẸP NHẤT; Copy luôn nhận quyền đích", "Cộng dồn Share và NTFS khi truy cập qua mạng"],
            ["DoS & Session Hijacking", "LAND: Src IP = Dst IP; WinNuke: port 139; Hijacking: Juggernaut, Hunt, Burp Suite", "Nhầm Nmap là công cụ Hijacking"],
            ["NIDS vs HIDS", "NIDS không đọc được SSL/SSH, bắt được Port Scan; HIDS đọc sau giải mã, không bắt Port Scan", "Nhầm NIDS đọc được traffic mã hóa"]
          ]
        }
      }
    ]
  }
];

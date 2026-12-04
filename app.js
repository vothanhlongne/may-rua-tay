/* ====== DỮ LIỆU ====== */
const PARTS = [
  {n:"Hộp pin 3×AAA, dây dài 20cm", img:"g_pin.jpg", c:"dien", spec:"3 pin × 1,5V = 4,5V · vỏ nhựa PP", d:"Nguồn chung cho cả mạch. 4,5V nằm trong dải làm việc 3–5V của cảm biến, relay và bơm.", url:"https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm"},
  {n:"Pin AAA", img:"g_aaa.jpg", c:"dien", spec:"1,5V · 3 viên", d:"Lắp đúng chiều. Bơm tiêu thụ 100–200mA nên pin yếu nhanh – nên dùng pin sạc hoặc có pin dự phòng."},
  {n:"Module 1 relay 5V kích mức cao/thấp", img:"g_relay.jpg", c:"dien", spec:"Nguồn 5VDC · tải 250V/10A · cách ly opto · jumper H/L", d:"Công tắc điện từ: tín hiệu nhỏ từ cảm biến (chân IN) điều khiển đóng/ngắt tiếp điểm COM–NO cấp nguồn cho bơm. Jumper H/L chọn mức kích hoạt.", url:"https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap"},
  {n:"Cảm biến vật cản hồng ngoại", img:"g_cb.jpg", c:"dien", spec:"3,3–5VDC · phát hiện 1–7cm · ngõ ra TTL", d:"Có LED hồng ngoại phát và LED thu. Khi có vật cản, tia phản xạ làm ngõ ra OUT đổi mức, đèn báo sáng. Biến trở chỉnh khoảng cách/độ nhạy. Ba chân: VCC, GND, OUT.", url:"https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl"},
  {n:"Máy bơm chìm mini 5V", img:"g_bom.jpg", c:"dien", spec:"3–5VDC · 100–200mA · 1,2–1,6 L/phút", d:"Động cơ chống nước. Phải ngập hoàn toàn trong nước khi chạy – không để chạy khô.", url:"https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut"},
  {n:"Ống nước nhựa dẻo 6mm", img:"g_ong.jpg", c:"dien", spec:"Đường kính trong 6mm · ngoài 8mm", d:"Dẫn nước từ bơm ra vòi. Cần lắp khít miệng bơm (nên thử khi nhận hàng vì loại ống ghi cho bơm R385).", url:"https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385"},
  {n:"Dây bẹ đực-cái", img:"g_day.jpg", c:"dien", spec:"Dài 20cm · chân 2,54mm", d:"Đầu cái cắm vào chân module, đầu đực cắm vào cút nối nhanh hoặc chân khác.", url:"https://www.thegioiic.com/day-be-duc-cai-dai-20cm"},
  {n:"Cút nối dây nhanh", img:"g_wago.jpg", c:"dien", spec:"Loại 2 cổng · 2 cái", d:"Dùng làm thanh nối chung cho dây nguồn (+) và (−), không cần hàn."},
  {n:"Bìa carton đã cắt", img:"g_carton.jpg", c:"vo", spec:"2 tấm 30×20 · 2 tấm 20×12 · 3 tấm 20×20 · 2 tấm 20×5 (cm)", d:"Vật liệu làm vỏ. Ghi kích thước lên từng tấm để dễ nhận biết khi lắp."},
  {n:"Súng bắn keo nến", img:"g_glue.jpg", c:"vo", spec:"Keo nến dạng thanh", d:"Dán các tấm bìa. Đầu súng rất nóng – không chạm tay, dán nhanh rồi giữ chặt vài giây cho keo nguội."},
  {n:"Hộp nhựa trong (khay)", img:"g_tray.jpg", c:"vo", spec:"Đặt vừa trong thân hộp", d:"Khay hứng nước và chứa nước cho bơm chìm."}
];

const WIRES = [
  {id:"w1", c:"#d32f2f", t:"Pin (+) → thanh nối (+) → VCC cảm biến", d:"Cấp nguồn 4,5V cho cảm biến. VCC chịu được 3,3–5V."},
  {id:"w2", c:"#222", t:"Pin (−) → thanh nối (−) → GND cảm biến", d:"Mass chung của cảm biến."},
  {id:"w3", c:"#16a34a", t:"OUT cảm biến → IN relay (dây tín hiệu)", d:"Khi có tay, OUT đổi mức làm relay hoạt động. Đặt jumper H/L trên relay khớp với mức ngõ ra của cảm biến; nếu relay chạy ngược logic thì đổi H ↔ L."},
  {id:"w4", c:"#d32f2f", t:"Thanh nối (+) → DC+ relay", d:"Cấp nguồn 5V (ở đây 4,5V) cho cuộn hút và mạch opto của relay."},
  {id:"w5", c:"#222", t:"Thanh nối (−) → DC− relay", d:"Mass chung của relay."},
  {id:"w6", c:"#d32f2f", t:"Thanh nối (+) → COM relay", d:"Nguồn dương của bơm đi qua tiếp điểm relay (mạch động lực)."},
  {id:"w7", c:"#d32f2f", t:"NO relay → dây (+) bơm", d:"Khi relay đóng, COM nối với NO và dòng chạy tới bơm. Siết chặt đầu dây vào cổng vít."},
  {id:"w8", c:"#222", t:"Dây (−) bơm → thanh nối (−)", d:"Đóng kín mạch động lực của bơm."}
];

const STEPS = [
  {g:"A. Chế tạo vỏ bằng bìa carton", n:"Chuẩn bị vật liệu, dụng cụ", img:["s1.jpg"], req:["Đủ số lượng, đúng chủng loại theo bảng vật liệu.","Linh kiện không nứt vỡ, chân không cong gãy.","Sắp xếp gọn gàng trên thảm cắt."], tip:"Đối chiếu từng món với bảng ở mục Linh kiện trước khi bắt đầu."},
  {g:"A. Chế tạo vỏ bằng bìa carton", n:"Đo, vạch dấu và cắt bìa carton", img:["s2.jpg"], req:["Đúng kích thước: 2 tấm 30×20cm, 2 tấm 20×12cm, 3 tấm 20×20cm, 2 tấm 20×5cm.","Đường cắt thẳng, mép không bị xơ.","Ghi kích thước lên từng tấm để dễ nhận biết khi lắp."], tip:"Đo hai lần, cắt một lần."},
  {g:"A. Chế tạo vỏ bằng bìa carton", n:"Dán thân hộp (đáy và các thành bên)", img:["s3.jpg"], req:["Các thành vuông góc với đáy.","Keo nến dán kín mép, chắc, không tràn keo ra ngoài.","Giữ yên vài giây cho keo nguội trước khi dán tiếp."], tip:"Đầu súng keo rất nóng – tuyệt đối không chạm tay."},
  {g:"A. Chế tạo vỏ bằng bìa carton", n:"Dán vách ngăn và tấm che", img:["s4.jpg"], req:["Tấm 20×12cm dán đúng vị trí, tạo ngăn phía trên đặt mạch điện, chừa khoảng trống phía dưới đặt khay hứng nước.","Mối dán chắc, không xô lệch."]},
  {g:"A. Chế tạo vỏ bằng bìa carton", n:"Hoàn thiện thân hộp", img:["s5.jpg"], req:["Thân hộp ổn định, đặt phẳng, các mối dán chắc.","Đủ chỗ đặt khay nhựa trong và có thể thao tác lắp mạch bên trong."]},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Cố định hộp pin, cút nối và relay lên thanh bìa", img:["s6.jpg"], req:["Hộp pin, 2 cút nối nhanh, module relay bố trí thẳng hàng trên thanh bìa (tấm 20×5cm).","Dán chắc bằng keo nến, keo không dính vào chân linh kiện."]},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Đấu nối nguồn và tín hiệu cho cảm biến, relay", img:["s7.jpg"], req:["Dây (+) hộp pin → cút nối (+) → VCC cảm biến và DC+ relay.","Dây (−) hộp pin → cút nối (−) → GND cảm biến và DC− relay.","Chân OUT cảm biến → chân IN relay.","Đúng cực, đúng sơ đồ; mối nối chắc, các đầu dây không chạm nhau."], tip:"Mở mục Sơ đồ nối dây để đối chiếu từng sợi dây."},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Nối bơm chìm và ống dẫn nước", img:["s8.jpg"], req:["Dây (+) nguồn → COM relay; NO relay → dây (+) bơm; dây (−) bơm → cút nối (−).","Dùng tua vít siết chặt đầu dây vào cổng vít của relay.","Ống nước lắp khít vào miệng bơm, không rò."]},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Lắp pin và kiểm tra mạch", img:["s9.jpg"], req:["Lắp đúng chiều 3 pin AAA.","Đưa tay trước cảm biến: đèn báo sáng, relay đóng (nghe tiếng “tách”), bơm chạy; rút tay: bơm dừng.","Nếu relay đóng/ngắt ngược logic thì đổi vị trí jumper H/L.","Chỉ cho bơm chạy khi đã nhúng trong nước."], tip:"Bơm chìm chạy khô sẽ nhanh hỏng – luôn thử trong nước."},
  {g:"C. Lắp hoàn thiện và vận hành", n:"Lắp mạch điện và bơm vào thân hộp", img:["s10.jpg"], req:["Thanh bìa mạch điện cố định chắc ở ngăn phía trên.","Bơm đặt trong nước, ống dẫn đi lên cố định gọn, dây không bị kẹt."]},
  {g:"C. Lắp hoàn thiện và vận hành", n:"Lắp khay hứng nước, cố định ống và cảm biến", img:["s11a.jpg","s11b.jpg"], req:["Đầu ống nước nằm đúng phía trên khay hứng.","Mắt cảm biến hướng ra lỗ ở mặt trước, phát hiện được tay ở khoảng 1–7cm."]},
  {g:"C. Lắp hoàn thiện và vận hành", n:"Chạy thử và hiệu chỉnh", img:["s12b.jpg","s12.jpg"], req:["Đưa tay vào: nước chảy ra; rút tay: nước dừng.","Chỉnh biến trở trên cảm biến để có khoảng cách phát hiện phù hợp.","Nước không rò ra ngoài, mạch điện không bị ướt."], tip:"Hoàn thành! Hãy chuyển sang phần Sai hỏng và Ôn tập."}
];

const FAULTS = [
  {s:"Bơm không chạy khi đưa tay vào", c:"Pin yếu hoặc lắp ngược chiều; đấu sai COM–NO; dây lỏng, chưa siết chặt cổng vít; chưa nối nguồn cho relay.", f:"Thay pin mới, kiểm tra chiều pin; đấu lại theo sơ đồ; siết chặt đầu dây."},
  {s:"Relay không ngắt / bơm chạy liên tục (hoặc chạy ngược: có tay thì dừng)", c:"Jumper H/L không khớp với mức ngõ ra của cảm biến; cảm biến luôn “thấy” vật cản do quá nhạy hoặc bìa carton đặt gần mắt cảm biến phản xạ tia.", f:"Đổi jumper H ↔ L; chỉnh biến trở giảm độ nhạy; chỉnh lại hướng, tránh vật phản xạ gần cảm biến."},
  {s:"Cảm biến không nhận biết tay", c:"Chưa cấp đủ nguồn; sai dây VCC/GND/OUT; tay ngoài khoảng 1–7cm; biến trở chưa chỉnh phù hợp.", f:"Kiểm tra VCC, GND, OUT; đưa tay trong khoảng 1–7cm; chỉnh biến trở đến khi đèn báo sáng khi có tay."},
  {s:"Bơm chạy nhưng nước không ra hoặc yếu", c:"Bơm chưa ngập nước; ống tuột, bị gập hoặc lắp không khít; pin yếu.", f:"Thêm nước cho ngập bơm; lắp lại ống khít, thẳng; thay pin mới."},
  {s:"Nước rò rỉ, làm ướt mạch điện", c:"Ống lỏng; đầu ống không hướng đúng khay hứng; mạch đặt thấp, gần nước.", f:"Siết lại ống, chỉnh đầu ống ngay phía trên khay; đặt mạch ở ngăn trên; che chắn mạch điện."},
  {s:"Thân hộp lệch, mối dán bong", c:"Cắt sai kích thước; keo nguội trước khi dán; không giữ đủ thời gian.", f:"Đo, cắt chính xác; dán nhanh, giữ chặt 5–10 giây; bổ sung keo."},
  {s:"Chập mạch, pin nóng", c:"Đầu dây trần chạm nhau; cút nối chưa siết; đấu nhầm cực (+)/(−).", f:"Ngắt nguồn trước khi sửa; bọc cách điện, đấu lại đúng cực."}
];

const TL = [
  {n:"Ổn định", m:5, col:"#64748b", d:"Kiểm tra sĩ số, chia nhóm, bố trí vị trí thực hành; phổ biến nội quy và quy định an toàn (điện, súng bắn keo)."},
  {n:"A. Dẫn nhập", m:10, col:"#0ea5e9", d:"GV chiếu video/mô hình mẫu, đặt câu hỏi gợi mở “Vì sao nước chảy khi đưa tay vào?”; giới thiệu mục tiêu. HS quan sát, trả lời, nêu thắc mắc."},
  {n:"B. Hướng dẫn ban đầu", m:40, col:"#2f5597", d:"1) Chuẩn bị vật liệu, dụng cụ (5′) · 2) Trình bày quy trình 12 bước, sơ đồ khối, sơ đồ nối dây (10′) · 3) Làm mẫu các thao tác trọng tâm (15′) · 4) Phân tích sai hỏng thường gặp (5′) · 5) Giao nhiệm vụ, phân công vị trí (5′)."},
  {n:"C. Hướng dẫn thường xuyên", m:110, col:"#1f3864", d:"HS luyện tập lắp ráp theo nhóm/cá nhân (100′); GV quan sát, uốn nắn, nhắc an toàn, giúp HS yếu; thu nhận thông tin về kết quả và hạn chế (10′)."},
  {n:"D. Hướng dẫn kết thúc", m:15, col:"#c00000", d:"Ôn tập, củng cố, đánh giá sản phẩm theo tiêu chí, nhấn mạnh an toàn và lỗi thường gặp (10′); giao bài vận dụng: cải tiến mô hình (thêm mạch trễ, công tắc nguồn, vỏ chống nước) (5′)."}
];

const LEVELS = [
  ["5. Làm thuần thục","Làm với độ chính xác và tốc độ cao"],
  ["4. Làm phối hợp","Làm được trong các hoàn cảnh/điều kiện khác nhau"],
  ["3. Làm chính xác","Làm đúng hướng dẫn, không thiếu thao tác, không thừa động tác"],
  ["2. Làm được","Làm được nhưng còn thiếu thao tác, động tác thừa"],
  ["1. Bắt chước","Sao chép, rập khuôn máy móc"]
];

const RUBRIC = [
  ["Vỏ mô hình","Đúng kích thước, mối dán chắc, thẩm mỹ",2],
  ["Mạch điện","Đấu nối đúng sơ đồ, mối nối chắc, dây gọn",3],
  ["Hoạt động","Bơm chạy khi có tay, dừng khi rút tay; nước không rò rỉ",3],
  ["An toàn, vệ sinh","Thao tác an toàn, dọn dẹp vị trí thực hành",1],
  ["Thời gian, làm việc nhóm","Hoàn thành đúng thời gian, phân công hợp lý",1]
];

const QUIZ = [
  {q:"Khi đưa tay vào vùng phát hiện, bộ phận nào thay đổi tín hiệu đầu tiên?", a:["Cảm biến hồng ngoại","Bơm chìm","Hộp pin","Ống dẫn nước"], k:0, e:"Cảm biến phát hiện vật cản và đổi mức tín hiệu ở chân OUT, sau đó relay mới hoạt động."},
  {q:"Chức năng của module relay trong mô hình là gì?", a:["Phát tia hồng ngoại","Dùng tín hiệu nhỏ để đóng/ngắt mạch cấp nguồn cho bơm","Lọc nước","Tăng điện áp pin"], k:1, e:"Relay là công tắc điện từ: tín hiệu IN điều khiển tiếp điểm COM–NO."},
  {q:"Hộp pin 3×AAA cung cấp điện áp khoảng bao nhiêu?", a:["1,5V","3V","4,5V","12V"], k:2, e:"3 pin × 1,5V = 4,5V, nằm trong dải 3–5V của các linh kiện."},
  {q:"Khoảng cách phát hiện của cảm biến trong bài là bao nhiêu?", a:["1–7cm","10–30cm","50–80cm","Trên 1m"], k:0, e:"Cảm biến vật cản hồng ngoại dùng trong bài có khoảng phát hiện 1–7cm."},
  {q:"Điều kiện bắt buộc khi cho bơm chìm chạy là gì?", a:["Bơm phải khô ráo","Bơm phải ngập hoàn toàn trong nước","Chạy ở 12V","Gắn thêm quạt"], k:1, e:"Bơm chìm cần nước để làm mát/bôi trơn; chạy khô sẽ nhanh hỏng."},
  {q:"Jumper H/L trên module relay dùng để làm gì?", a:["Chọn mức tín hiệu kích relay (cao hoặc thấp)","Chỉnh lưu lượng bơm","Đổi chiều quay bơm","Chọn điện áp pin"], k:0, e:"Cần đặt khớp với mức ngõ ra của cảm biến khi có vật cản."},
  {q:"Chân OUT của cảm biến được nối vào chân nào của relay?", a:["DC+","DC−","IN","NO"], k:2, e:"OUT → IN là dây tín hiệu điều khiển relay."},
  {q:"Bơm được nối qua cặp tiếp điểm nào của relay?", a:["COM – NO","DC+ – DC−","VCC – GND","IN – OUT"], k:0, e:"Nguồn (+) vào COM, NO ra bơm; relay đóng thì bơm chạy."},
  {q:"Bơm không chạy khi đưa tay vào. Nên kiểm tra đầu tiên điều gì?", a:["Màu bìa carton","Pin, chiều pin và các mối nối dây","Chiều dài ống","Kích thước khay"], k:1, e:"Pin yếu/ngược cực hoặc dây lỏng là nguyên nhân thường gặp nhất."},
  {q:"Bơm chạy liên tục dù không có tay. Cách xử lý phù hợp?", a:["Thêm nước vào khay","Đổi jumper H↔L và chỉnh biến trở giảm độ nhạy","Thay ống dài hơn","Dán thêm bìa"], k:1, e:"Do sai mức kích hoạt hoặc cảm biến quá nhạy/bị phản xạ."},
  {q:"Vì sao mạch điện nên đặt ở ngăn phía trên, tách khỏi khay nước?", a:["Cho đẹp","Tránh nước làm ướt, chập mạch","Để tiết kiệm bìa","Để cảm biến xa tay hơn"], k:1, e:"Nước rò hoặc bắn có thể gây chập mạch, làm hỏng linh kiện."},
  {q:"Khi dùng súng bắn keo cần lưu ý gì?", a:["Chạm đầu súng để thử độ nóng","Không chạm đầu súng nóng; dán nhanh và giữ chặt vài giây","Dán lúc keo đã nguội hẳn","Dùng keo cho cả chân linh kiện"], k:1, e:"Đầu súng rất nóng; keo phải còn ấm khi dán, sau đó giữ chặt cho nguội."},
  {q:"Kích thước các tấm bìa 20×20cm cần cắt bao nhiêu tấm?", a:["1","2","3","4"], k:2, e:"Bộ bìa gồm 2 tấm 30×20, 2 tấm 20×12, 3 tấm 20×20 và 2 tấm 20×5 (cm)."},
  {q:"Mức kỹ năng “Làm chính xác” nghĩa là gì?", a:["Chỉ sao chép máy móc","Làm đúng hướng dẫn, không thiếu thao tác, không thừa động tác","Làm trong nhiều hoàn cảnh khác nhau","Làm với tốc độ rất cao"], k:1, e:"Đây là mức kỹ năng cần đạt của bài thực hành này."},
  {q:"Mục tiêu “lắp ráp và đấu nối mạch đúng sơ đồ” thuộc mức nào của thang Bloom?", a:["Biết","Hiểu","Vận dụng","Đánh giá"], k:2, e:"Thiết lập, thực hiện, tạo dựng là các từ khoá của mức Vận dụng."}
];

const CARDS = [
  ["Cảm biến vật cản hồng ngoại","Phát và thu tia hồng ngoại; khi có vật cản, chân OUT đổi mức. Phát hiện 1–7cm, nguồn 3,3–5V."],
  ["Module relay 5V","Công tắc điện từ có cách ly opto; tải 250V/10A; jumper H/L chọn mức kích."],
  ["COM – NO","Cặp tiếp điểm của relay: đóng lại khi relay hoạt động, cấp nguồn cho bơm."],
  ["Bơm chìm mini 5V","3–5VDC, 100–200mA, 1,2–1,6 L/phút. Phải ngập nước khi chạy."],
  ["Hộp pin 3×AAA","Nguồn 4,5V cho toàn mạch."],
  ["Cút nối dây nhanh","Làm thanh nối chung (+) và (−), không cần hàn."],
  ["Mạch điều khiển","Cảm biến + relay: phát hiện tay và ra lệnh đóng/ngắt."],
  ["Mạch động lực","Pin → COM–NO relay → bơm: phần cấp điện cho bơm làm việc."],
  ["Thực hành 3 bước","Hướng dẫn ban đầu → Hướng dẫn thường xuyên → Hướng dẫn kết thúc."],
  ["Cấp độ kỹ năng cần đạt","Mức 3 – Làm chính xác: đúng hướng dẫn, không thiếu thao tác, không thừa động tác."]
];

/* ====== TIỆN ÍCH ====== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

/* ====== NAV ====== */
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
$$("#nav a").forEach(a => a.onclick = () => $("#nav").classList.remove("open"));
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#scrollBar").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  let cur = "";
  $$("main section").forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
  $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
});

/* ====== MÔ PHỎNG ====== */
(function(){
  const demo = $("#demo"), btn = $("#handBtn"), txt = $("#demoText");
  let on = false;
  btn.onclick = () => {
    on = !on;
    $("#d-hand").classList.toggle("in", on);
    demo.classList.toggle("running", on);
    $("#d-led").setAttribute("fill", on ? "#22c55e" : "#9aa");
    $("#d-relay-state").textContent = on ? "ĐÓNG" : "NGẮT";
    $("#d-beam").setAttribute("opacity", on ? "1" : ".5");
    $("#d-drops").setAttribute("opacity", on ? "1" : "0");
    btn.textContent = on ? "✋ Rút tay ra" : "🖐 Đưa tay vào";
    txt.textContent = on ? "Cảm biến thấy tay → OUT đổi mức → relay đóng COM–NO → bơm chạy, nước chảy."
                         : "Chưa có vật cản trước cảm biến → relay ngắt → bơm đứng yên.";
    $$(".flow li").forEach(li => li.classList.toggle("on", on));
  };
})();

/* ====== LINH KIỆN ====== */
(function(){
  const box = $("#parts");
  box.innerHTML = PARTS.map((p,i) => `
    <article class="part" data-c="${p.c}" data-i="${i}">
      <img src="assets/${p.img}" alt="${p.n}" loading="lazy">
      <div class="body">
        <span class="tag">${p.c==="dien" ? "Linh kiện điện" : "Vật liệu làm vỏ"}</span>
        <h4>${p.n}</h4>
        <p class="spec">${p.spec}</p>
        <div class="more">${p.d}${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">Xem trên thegioiic.com ↗</a>` : ""}</div>
      </div>
    </article>`).join("");
  $$(".part", box).forEach(el => el.onclick = e => { if (e.target.tagName !== "A") el.classList.toggle("open"); });
  $$("#partFilter button").forEach(b => b.onclick = () => {
    $$("#partFilter button").forEach(x => x.classList.toggle("on", x === b));
    $$(".part", box).forEach(el => el.style.display = (b.dataset.f === "all" || el.dataset.c === b.dataset.f) ? "" : "none");
  });
})();

/* ====== SƠ ĐỒ ====== */
(function(){
  const svg = $("#wiring"), list = $("#wireList"), info = $("#wireInfo");
  $$(".wire", svg).forEach(w => w.style.setProperty("--c", w.dataset.c));
  list.innerHTML = WIRES.map(w => `<li data-id="${w.id}"><span class="sw" style="background:${w.c}"></span>${w.t}</li>`).join("");
  const clear = () => { $$(".wire", svg).forEach(x => x.classList.remove("on")); svg.classList.remove("dim"); $$("li", list).forEach(x => x.classList.remove("on")); };
  const pick = id => {
    clear();
    const w = WIRES.find(x => x.id === id);
    $("#" + id, svg).classList.add("on"); svg.classList.add("dim");
    $(`li[data-id="${id}"]`, list).classList.add("on");
    info.innerHTML = `<b>${w.t}</b><br>${w.d}`;
  };
  $$("li", list).forEach(li => { li.onmouseenter = () => pick(li.dataset.id); li.onclick = () => pick(li.dataset.id); });
  $$(".wire", svg).forEach(g => g.onmouseenter = () => pick(g.id));
  list.onmouseleave = () => {};
})();

/* ====== QUY TRÌNH ====== */
(function(){
  const KEY = "ruatay_steps_v1";
  let done = JSON.parse(localStorage.getItem(KEY) || "[]");
  let cur = 0;
  const tabs = $("#stepTabs"), view = $("#stepView");
  tabs.innerHTML = STEPS.map((s,i) => `<button data-i="${i}" title="${s.n}">${i+1}</button>`).join("");
  $("#stepTable tbody").innerHTML = STEPS.map((s,i) => `<tr><td>${i+1}</td><td><b>${s.n}</b></td><td>${s.req.map(r=>"– "+r).join("<br>")}</td></tr>`).join("");
  const save = () => localStorage.setItem(KEY, JSON.stringify(done));
  function render(){
    const s = STEPS[cur];
    view.innerHTML = `<div class="card step">
      <div class="imgs">${s.img.map(f => `<img src="assets/${f}" alt="Bước ${cur+1}">`).join("")}</div>
      <div>
        <div class="grp">${s.g}</div>
        <h3>Bước ${cur+1}. ${s.n}</h3>
        <ul class="req">${s.req.map(r => `<li>${r}</li>`).join("")}</ul>
        ${s.tip ? `<div class="tip">💡 ${s.tip}</div>` : ""}
        <label class="check"><input type="checkbox" id="stepDone" ${done.includes(cur) ? "checked" : ""}> Đã xong bước này</label>
      </div></div>`;
    $("#stepDone").onchange = e => {
      done = e.target.checked ? [...new Set([...done, cur])] : done.filter(x => x !== cur);
      save(); refresh();
    };
    refresh();
  }
  function refresh(){
    $$("button", tabs).forEach((b,i) => { b.classList.toggle("on", i === cur); b.classList.toggle("done", done.includes(i)); });
    $("#stepBar").style.width = (done.length / STEPS.length * 100) + "%";
    $("#stepCount").textContent = `${done.length} / ${STEPS.length} bước`;
    $("#prevStep").disabled = cur === 0; $("#nextStep").disabled = cur === STEPS.length - 1;
  }
  $$("button", tabs).forEach(b => b.onclick = () => { cur = +b.dataset.i; render(); });
  $("#prevStep").onclick = () => { if (cur > 0) { cur--; render(); } };
  $("#nextStep").onclick = () => { if (cur < STEPS.length - 1) { cur++; render(); } };
  $("#stepReset").onclick = () => { done = []; save(); cur = 0; render(); };
  render();
})();

/* ====== SAI HỎNG ====== */
(function(){
  const box = $("#faults");
  box.innerHTML = FAULTS.map((f,i) => `<div class="fault" data-t="${(f.s+" "+f.c+" "+f.f).toLowerCase()}">
    <button>${i+1}. ${f.s}</button>
    <div class="body"><div><b>Nguyên nhân</b>${f.c}</div><div class="fix"><b>Cách khắc phục</b>${f.f}</div></div></div>`).join("");
  $$(".fault button", box).forEach(b => b.onclick = () => b.parentElement.classList.toggle("open"));
  $("#faultSearch").oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    $$(".fault", box).forEach(el => el.style.display = el.dataset.t.includes(q) ? "" : "none");
  };
})();

/* ====== GIÁO ÁN ====== */
(function(){
  const tl = $("#timeline"), info = $("#tlInfo");
  tl.innerHTML = TL.map((t,i) => `<div class="tl" data-i="${i}" style="flex:${t.m} 1 0;min-width:96px;background:${t.col}">${t.n}<small>${t.m} phút</small></div>`).join("");
  const pick = i => {
    $$(".tl", tl).forEach((x,j) => x.classList.toggle("on", i === j));
    info.innerHTML = `<b>${TL[i].n} – ${TL[i].m} phút</b><br>${TL[i].d}`;
  };
  $$(".tl", tl).forEach(el => el.onclick = () => pick(+el.dataset.i));
  pick(2);
  $("#levels").innerHTML = LEVELS.map(l => `<div class="lv ${l[0].startsWith("3") ? "target" : ""}"><b>${l[0]}</b> – ${l[1]}</div>`).join("");
  $("#rubric").innerHTML = RUBRIC.map((r,i) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td>
    <td><input type="range" min="0" max="${r[2]}" step="0.5" value="0" data-i="${i}"><small><span id="rv${i}">0</span>/${r[2]}</small></td></tr>`).join("");
  const upd = () => {
    let t = 0;
    $$("#rubric input").forEach(inp => { $("#rv" + inp.dataset.i).textContent = inp.value; t += +inp.value; });
    $("#rubTotal").textContent = t;
  };
  $$("#rubric input").forEach(i => i.oninput = upd);
})();

/* ====== ÔN TẬP ====== */
(function(){
  $$("#studyTabs button").forEach(b => b.onclick = () => {
    $$("#studyTabs button").forEach(x => x.classList.toggle("on", x === b));
    $$(".pane").forEach(p => p.classList.toggle("on", p.id === b.dataset.t));
  });

  /* quiz */
  let order, idx, score, locked;
  const start = () => { order = shuffle(QUIZ); idx = 0; score = 0; $("#qResult").hidden = true; $(".quiz").hidden = false; show(); };
  function show(){
    const q = order[idx]; locked = false;
    $("#qNum").textContent = `Câu ${idx+1}/${order.length}`;
    $("#qScore").textContent = `Điểm: ${score}`;
    $("#qText").textContent = q.q;
    $("#qFb").textContent = "";
    $("#qNext").disabled = true;
    $("#qNext").textContent = idx === order.length - 1 ? "Xem kết quả" : "Câu tiếp →";
    const opts = shuffle(q.a.map((t,i) => ({t, ok: i === q.k})));
    $("#qOpts").innerHTML = opts.map((o,i) => `<button class="opt" data-ok="${o.ok}">${String.fromCharCode(65+i)}. ${o.t}</button>`).join("");
    $$(".opt").forEach(b => b.onclick = () => {
      if (locked) return; locked = true;
      const ok = b.dataset.ok === "true";
      if (ok) score++;
      $$(".opt").forEach(x => { x.disabled = true; if (x.dataset.ok === "true") x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      $("#qFb").innerHTML = (ok ? "✅ Chính xác! " : "❌ Chưa đúng. ") + q.e;
      $("#qScore").textContent = `Điểm: ${score}`;
      $("#qNext").disabled = false;
    });
  }
  $("#qNext").onclick = () => {
    if (idx < order.length - 1) { idx++; show(); return; }
    $(".quiz").hidden = true;
    const r = $("#qResult"); r.hidden = false;
    const pct = Math.round(score / order.length * 100);
    r.innerHTML = `<div class="big">${score}/${order.length}</div><p>${pct >= 80 ? "Xuất sắc! Bạn đã nắm vững bài." : pct >= 50 ? "Khá tốt – hãy xem lại các câu sai ở mục Quy trình và Sai hỏng." : "Cần ôn thêm – quay lại mục Linh kiện và Sơ đồ nhé."}</p><button class="btn primary" id="qAgain">Làm lại</button>`;
    $("#qAgain").onclick = start;
  };
  start();

  /* flashcards */
  let deck = CARDS.slice(), fi = 0;
  const flash = $("#flash");
  function fshow(){
    flash.classList.remove("flip");
    $("#fFront").textContent = deck[fi][0];
    $("#fBack").textContent = deck[fi][1];
    $("#fCount").textContent = `${fi+1} / ${deck.length}`;
  }
  flash.onclick = () => flash.classList.toggle("flip");
  $("#fPrev").onclick = () => { fi = (fi - 1 + deck.length) % deck.length; fshow(); };
  $("#fNext").onclick = () => { fi = (fi + 1) % deck.length; fshow(); };
  $("#fShuffle").onclick = () => { deck = shuffle(deck); fi = 0; fshow(); };
  fshow();
})();


/* ====== BẢN PHÁC CẤU TRÚC ====== */
(function(){
  const svg = $("#sketch"), list = $("#skLegend");
  if (!svg || !list) return;
  const clear = () => { svg.classList.remove("dim"); $$(".skg", svg).forEach(g => g.classList.remove("on")); $$("li", list).forEach(l => l.classList.remove("on")); };
  const pick = k => {
    clear();
    const g = $("#sk" + k, svg); if (!g) return;
    svg.classList.add("dim"); g.classList.add("on"); $(`li[data-k="${k}"]`, list).classList.add("on");
  };
  $$("li", list).forEach(li => { li.onmouseenter = () => pick(li.dataset.k); li.onclick = () => pick(li.dataset.k); });
  list.onmouseleave = () => { if (matchMedia("(hover:hover)").matches) clear(); };
})();
/* ====== DỮ LIỆU ====== */
const PARTS = [
  {n:"Hộp pin 3×AAA, dây dài 20cm", img:"g_pin.jpg", c:"dien", spec:"3 pin × 1,5V = 4,5V · vỏ nhựa PP", d:"Nguồn chung cho cả mạch. 4,5V nằm trong dải làm việc 3–5V của cảm biến, relay và bơm.", url:"https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm"},
  {n:"Pin AAA 1,5V", img:"g_aaa.jpg", c:"dien", spec:"1,5V · 3 viên", d:"Lắp đúng chiều (+)/(−). Bơm tiêu thụ 100–200mA nên pin yếu khá nhanh – nên dùng pin tốt/pin sạc hoặc có pin dự phòng.", url:"https://www.thegioiic.com/pin-aaa-1-5v-maxell"},
  {n:"Module 1 relay 5V kích mức cao/thấp", img:"g_relay.jpg", c:"dien", spec:"Nguồn 5VDC · tải 250V/10A · cách ly opto · jumper H/L", d:"Công tắc điện từ: tín hiệu nhỏ từ cảm biến (chân IN) điều khiển đóng/ngắt tiếp điểm COM–NO cấp nguồn cho bơm. Jumper H/L chọn mức kích hoạt.", url:"https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap"},
  {n:"Cảm biến vật cản hồng ngoại", img:"g_cb.jpg", c:"dien", spec:"3,3–5VDC · phát hiện 1–7cm · ngõ ra TTL", d:"Có LED hồng ngoại phát và LED thu. Khi có vật cản, tia phản xạ làm ngõ ra OUT đổi mức, đèn báo sáng. Biến trở chỉnh khoảng cách/độ nhạy. Ba chân: VCC, GND, OUT.", url:"https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl"},
  {n:"Máy bơm chìm mini 5V", img:"g_bom.jpg", c:"dien", spec:"3–5VDC · 100–200mA · 1,2–1,6 L/phút", d:"Động cơ chống nước. Phải ngập hoàn toàn trong nước khi chạy – không để chạy khô.", url:"https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut"},
  {n:"Ống nước nhựa dẻo 6mm", img:"g_ong.jpg", c:"dien", spec:"Đường kính trong 6mm · ngoài 8mm", d:"Dẫn nước từ bơm ra vòi. Cần lắp khít miệng bơm (nên thử khi nhận hàng vì loại ống ghi cho bơm R385).", url:"https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385"},
  {n:"Dây bẹ đực-cái", img:"g_day.jpg", c:"dien", spec:"Dài 20cm · chân 2,54mm", d:"Đầu cái cắm vào chân module, đầu đực cắm vào cút nối nhanh hoặc chân khác.", url:"https://www.thegioiic.com/day-be-duc-cai-dai-20cm"},
  {n:"Cút nối dây nhanh CH-2", img:"g_wago.jpg", c:"dien", spec:"Loại 2 cổng kẹp lò xo · 2 cái", d:"Dùng làm thanh nối chung cho dây nguồn (+) và (−), thao tác nhấn – kẹp nhanh gọn không cần hàn.", url:"https://www.thegioiic.com/ch2-khop-noi-cut-noi-2-day-10a-220v-co-day-0-5-1-5mm2"},
  {n:"Bìa carton đã cắt", img:"g_carton.jpg", c:"vo", spec:"2 tấm 30×20 · 2 tấm 20×12 · 3 tấm 20×20 · 2 tấm 20×5 (cm)", d:"Vật liệu làm vỏ mô hình. Ghi kích thước lên từng tấm để dễ nhận biết khi lắp."},
  {n:"Súng bắn keo nến", img:"g_glue.jpg", c:"vo", spec:"Keo nến silicon · có công tắc", d:"Dán cố định các tấm bìa. Đầu súng rất nóng – không chạm tay, dán nhanh rồi giữ chặt vài giây cho keo nguội.", url:"https://www.thegioiic.com/sung-ban-keo-silicon-5-8mm-110-240vac-20w-co-cong-tac"},
  {n:"Hộp nhựa trong (khay)", img:"g_tray.jpg", c:"vo", spec:"Đặt vừa trong thân hộp", d:"Khay hứng nước phía dưới vòi, đồng thời chứa nước ngập bơm chìm."}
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
const esc = s => String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const onKeyActivate = (el, fn) => {
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(e); }
  });
};

/* ====== NAV & CHẾ ĐỘ XEM (HS / GV) ====== */
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
$$("#nav a").forEach(a => a.onclick = () => $("#nav").classList.remove("open"));
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#scrollBar").style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%";
  let cur = "";
  $$("main section").forEach(s => { if (s.offsetParent !== null && s.getBoundingClientRect().top < 140) cur = s.id; });
  $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
});

(function(){
  const btns = $$(".role-bar button");
  function setRole(role, scrollGv){
    btns.forEach(b => b.classList.toggle("on", b.dataset.role === role));
    const isHs = role === "hs";
    document.body.classList.toggle("mode-hs", isHs);
    const navGa = $("#navGiaoAn"), titleGa = $("#giaoAnTitle");
    if (navGa) navGa.textContent = isHs ? "Tự đánh giá" : "Đánh giá & Giáo án";
    if (titleGa) titleGa.textContent = isHs ? "Tự đánh giá sản phẩm (10 điểm)" : "Tự đánh giá sản phẩm & Giáo án 3 bước";
    if (role === "gv" && scrollGv) {
      const sec = $("#giao-an");
      if (sec) sec.scrollIntoView({behavior:"smooth"});
    }
  }
  btns.forEach(b => b.onclick = () => setRole(b.dataset.role, true));
})();

/* ====== HỘP THOẠI PHÓNG TO ẢNH (LIGHTBOX) ====== */
const Lightbox = (function(){
  const lb = $("#lightbox"), img = $("#lbImg"), cap = $("#lbCap"), cnt = $("#lbCount");
  const btnPrev = $("#lbPrev"), btnNext = $("#lbNext"), btnZoom = $("#lbZoom"), btnClose = $("#lbClose"), stage = $("#lbStage");
  let list = [], idx = 0, zoomed = false, lastFocus = null;

  function setZoom(z){
    zoomed = z;
    lb.classList.toggle("zoomed", zoomed);
    btnZoom.textContent = zoomed ? "🔎 Thu nhỏ" : "🔍 Phóng to 2×";
    if (!zoomed) { stage.scrollTop = 0; stage.scrollLeft = 0; }
  }
  function show(){
    const it = list[idx];
    setZoom(false);
    img.src = it.src;
    img.alt = it.alt || "";
    cap.innerHTML = it.cap || "";
    cnt.textContent = list.length > 1 ? `${idx + 1} / ${list.length}` : "";
    btnPrev.hidden = list.length <= 1;
    btnNext.hidden = list.length <= 1;
  }
  function open(items, start, trigger){
    list = items; idx = start || 0; lastFocus = trigger || document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    show();
    btnClose.focus();
  }
  function close(){
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  btnClose.onclick = close;
  btnZoom.onclick = () => setZoom(!zoomed);
  img.onclick = e => { e.stopPropagation(); setZoom(!zoomed); };
  stage.onclick = e => { if (e.target === stage) close(); };
  btnPrev.onclick = () => { idx = (idx - 1 + list.length) % list.length; show(); };
  btnNext.onclick = () => { idx = (idx + 1) % list.length; show(); };
  window.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && list.length > 1) btnPrev.onclick();
    else if (e.key === "ArrowRight" && list.length > 1) btnNext.onclick();
  });

  // Kích hoạt cho các hình tĩnh có class .zoomable (vd: Sơ đồ khối)
  $$("figure.zoomable").forEach(fig => {
    fig.tabIndex = 0; fig.setAttribute("role", "button");
    const launch = () => open([{src: fig.dataset.zoom, alt: fig.dataset.cap, cap: `<b>${fig.dataset.cap}</b>`}], 0, fig);
    fig.onclick = launch;
    onKeyActivate(fig, launch);
  });

  return { open };
})();

/* ====== MINH HOẠ NHANH NGUYÊN LÝ ====== */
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
  const gallery = PARTS.map(p => ({
    src: `assets/${p.img}`,
    alt: p.n,
    cap: `<b>${p.n}</b> (${p.spec}) — ${p.d}`
  }));
  box.innerHTML = PARTS.map((p,i) => `
    <article class="part" data-c="${p.c}" data-i="${i}" tabindex="0" role="button" aria-expanded="false">
      <div class="part-img-wrap">
        <img src="assets/${p.img}" alt="${p.n}" loading="lazy">
        <button type="button" class="zoom-icon" data-zi="${i}" aria-label="Phóng to ảnh ${p.n}" title="Phóng to ảnh">🔍</button>
      </div>
      <div class="body">
        <span class="tag">${p.c==="dien" ? "Linh kiện điện" : "Vật liệu làm vỏ"}</span>
        <h4>${p.n}</h4>
        <p class="spec">${p.spec}</p>
        <div class="more">${p.d}${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">Xem trên thegioiic.com ↗</a>` : ""}</div>
      </div>
    </article>`).join("");
  $$(".zoom-icon", box).forEach(zb => {
    zb.onclick = e => { e.stopPropagation(); Lightbox.open(gallery, +zb.dataset.zi, zb); };
  });
  const toggleCard = el => {
    const open = el.classList.toggle("open");
    el.setAttribute("aria-expanded", open ? "true" : "false");
  };
  $$(".part", box).forEach(el => {
    el.onclick = e => { if (e.target.tagName !== "A" && !e.target.closest(".zoom-icon")) toggleCard(el); };
    onKeyActivate(el, e => { if (e.target === el) toggleCard(el); });
  });
  $$("#partFilter button").forEach(b => b.onclick = () => {
    $$("#partFilter button").forEach(x => x.classList.toggle("on", x === b));
    $$(".part", box).forEach(el => el.style.display = (b.dataset.f === "all" || el.dataset.c === b.dataset.f) ? "" : "none");
  });
})();

/* ====== SƠ ĐỒ ====== */
(function(){
  const svg = $("#wiring"), list = $("#wireList"), info = $("#wireInfo");
  $$(".wire", svg).forEach(w => w.style.setProperty("--c", w.dataset.c));
  list.innerHTML = WIRES.map(w => `<li data-id="${w.id}" tabindex="0" role="button"><span class="sw" style="background:${w.c}"></span>${w.t}</li>`).join("");
  const clear = () => { $$(".wire", svg).forEach(x => x.classList.remove("on")); svg.classList.remove("dim"); $$("li", list).forEach(x => x.classList.remove("on")); };
  const pick = id => {
    clear();
    const w = WIRES.find(x => x.id === id);
    $("#" + id, svg).classList.add("on"); svg.classList.add("dim");
    $(`li[data-id="${id}"]`, list).classList.add("on");
    info.innerHTML = `<b>${w.t}</b><br>${w.d}`;
  };
  $$("li", list).forEach(li => {
    li.onmouseenter = () => pick(li.dataset.id);
    li.onclick = () => pick(li.dataset.id);
    li.onfocus = () => pick(li.dataset.id);
    onKeyActivate(li, () => pick(li.dataset.id));
  });
  $$(".wire", svg).forEach(g => g.onmouseenter = () => pick(g.id));
})();

/* ====== QUY TRÌNH 12 BƯỚC ====== */
let getDoneSteps = () => [], syncPrintReport = () => {};
(function(){
  const KEY = "ruatay_steps_v1";
  let done = JSON.parse(localStorage.getItem(KEY) || "[]");
  getDoneSteps = () => done.slice();
  let cur = 0;
  const tabs = $("#stepTabs"), view = $("#stepView");
  // Xây dựng bộ sưu tập tất cả ảnh của 12 bước để xem liên hoàn trong Lightbox
  const stepGallery = [];
  STEPS.forEach((s, si) => {
    s.img.forEach((f, ii) => {
      stepGallery.push({
        stepIdx: si, imgIdx: ii,
        src: `assets/${f}`,
        alt: `Bước ${si+1}: ${s.n}`,
        cap: `<b>Bước ${si+1}. ${s.n}</b>${s.img.length > 1 ? ` (ảnh ${ii+1}/${s.img.length})` : ""} — ${s.req[0]}`
      });
    });
  });

  tabs.innerHTML = STEPS.map((s,i) => `<button data-i="${i}" title="Bước ${i+1}: ${s.n}">${i+1}</button>`).join("");
  $("#stepTable tbody").innerHTML = STEPS.map((s,i) => `<tr><td>${i+1}</td><td><b>${s.n}</b></td><td>${s.req.map(r=>"– "+r).join("<br>")}</td></tr>`).join("");
  const save = () => { localStorage.setItem(KEY, JSON.stringify(done)); syncPrintReport(); };
  function render(){
    const s = STEPS[cur];
    view.innerHTML = `<div class="card step">
      <div class="imgs">${s.img.map((f, ii) => {
        const gIdx = stepGallery.findIndex(g => g.stepIdx === cur && g.imgIdx === ii);
        return `<div class="step-img-wrap" data-gi="${gIdx}" tabindex="0" role="button" aria-label="Phóng to ảnh bước ${cur+1}">
          <img src="assets/${f}" alt="Bước ${cur+1}: ${s.n}">
          <span class="zoom-pill">🔍 Nhấn để phóng to</span>
        </div>`;
      }).join("")}</div>
      <div>
        <div class="grp">${s.g}</div>
        <h3>Bước ${cur+1}. ${s.n}</h3>
        <ul class="req">${s.req.map(r => `<li>${r}</li>`).join("")}</ul>
        ${s.tip ? `<div class="tip">💡 ${s.tip}</div>` : ""}
        <label class="check"><input type="checkbox" id="stepDone" ${done.includes(cur) ? "checked" : ""}> Đã xong bước này</label>
      </div></div>`;
    $$(".step-img-wrap", view).forEach(w => {
      const launch = () => Lightbox.open(stepGallery, +w.dataset.gi, w);
      w.onclick = launch;
      onKeyActivate(w, launch);
    });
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
    <button type="button" aria-expanded="false">${i+1}. ${f.s}</button>
    <div class="body"><div><b>Nguyên nhân</b>${f.c}</div><div class="fix"><b>Cách khắc phục</b>${f.f}</div></div></div>`).join("");
  $$(".fault button", box).forEach(b => b.onclick = () => {
    const open = b.parentElement.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $("#faultSearch").oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    $$(".fault", box).forEach(el => el.style.display = el.dataset.t.includes(q) ? "" : "none");
  };
})();

/* ====== GIÁO ÁN, RUBRIC & IN PHIẾU ĐÁNH GIÁ ====== */
(function(){
  const tl = $("#timeline"), info = $("#tlInfo");
  tl.innerHTML = TL.map((t,i) => `<div class="tl" data-i="${i}" tabindex="0" role="button" style="flex:${t.m} 1 0;min-width:96px;background:${t.col}">${t.n}<small>${t.m} phút</small></div>`).join("");
  const pick = i => {
    $$(".tl", tl).forEach((x,j) => x.classList.toggle("on", i === j));
    info.innerHTML = `<b>${TL[i].n} – ${TL[i].m} phút</b><br>${TL[i].d}`;
  };
  $$(".tl", tl).forEach(el => {
    el.onclick = () => pick(+el.dataset.i);
    onKeyActivate(el, () => pick(+el.dataset.i));
  });
  pick(2);

  $("#levels").innerHTML = LEVELS.map(l => `<div class="lv ${l[0].startsWith("3") ? "target" : ""}"><b>${l[0]}</b> – ${l[1]}</div>`).join("");
  $("#rubric").innerHTML = RUBRIC.map((r,i) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td>
    <td><input type="range" min="0" max="${r[2]}" step="0.5" value="0" data-i="${i}" aria-label="Điểm ${r[0]}"><small><span id="rv${i}">0</span>/${r[2]}</small></td></tr>`).join("");

  const META_KEY = "ruatay_meta_v1";
  const metaSaved = JSON.parse(localStorage.getItem(META_KEY) || "{}");
  const mGroup = $("#metaGroup"), mClass = $("#metaClass");
  if (metaSaved.g) mGroup.value = metaSaved.g;
  if (metaSaved.c) mClass.value = metaSaved.c;
  const saveMeta = () => { localStorage.setItem(META_KEY, JSON.stringify({g: mGroup.value, c: mClass.value})); buildPrintSheet(); };
  mGroup.oninput = saveMeta; mClass.oninput = saveMeta;

  const upd = () => {
    let t = 0;
    $$("#rubric input").forEach(inp => { $("#rv" + inp.dataset.i).textContent = inp.value; t += +inp.value; });
    $("#rubTotal").textContent = t;
    buildPrintSheet();
  };
  $$("#rubric input").forEach(i => { i.oninput = upd; i.onchange = upd; });

  function buildPrintSheet(){
    const done = getDoneSteps();
    const scores = $$("#rubric input").map(inp => +inp.value);
    const total = scores.reduce((a, b) => a + b, 0);
    const grp = esc(mGroup.value.trim()) || "........................................";
    const cls = esc(mClass.value.trim()) || "....................";
    const today = new Date().toLocaleDateString("vi-VN");
    $("#printReport").innerHTML = `
      <div class="pr-head">
        <div><b>TRƯỜNG ĐH CÔNG NGHỆ KỸ THUẬT TP.HCM – VIỆN SƯ PHẠM KỸ THUẬT</b><br><small>Học phần Giáo dục STEM · Chủ đề Công nghệ 8: Mô hình máy rửa tay tự động</small></div>
        <div class="pr-date">Ngày: ${today}</div>
      </div>
      <h1>PHIẾU TỰ ĐÁNH GIÁ SẢN PHẨM &amp; TIẾN ĐỘ LẮP RÁP</h1>
      <p class="pr-meta"><b>Nhóm / Học sinh:</b> ${grp} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Lớp:</b> ${cls} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tiến độ:</b> ${done.length}/${STEPS.length} bước</p>
      <h2>1. Bảng tự chấm điểm sản phẩm</h2>
      <table>
        <thead><tr><th>TT</th><th>Tiêu chí</th><th>Yêu cầu cần đạt</th><th>Điểm tối đa</th><th>Điểm tự chấm</th></tr></thead>
        <tbody>
          ${RUBRIC.map((r,i) => `<tr><td>${i+1}</td><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td><b>${scores[i]}</b></td></tr>`).join("")}
          <tr><td colspan="3" style="text-align:right"><b>Tổng cộng</b></td><td><b>10</b></td><td><b>${total} / 10</b></td></tr>
        </tbody>
      </table>
      <h2>2. Bảng kiểm 12 bước quy trình lắp ráp</h2>
      <div class="pr-steps">
        ${STEPS.map((s,i) => `<div class="pr-step">${done.includes(i) ? "☑" : "☐"} <b>Bước ${i+1}:</b> ${s.n}</div>`).join("")}
      </div>
      <p class="pr-sign"><b>Nhận xét / Rút kinh nghiệm của nhóm:</b> .................................................................................................................................................<br>....................................................................................................................................................................................................................</p>
    `;
  }
  syncPrintReport = buildPrintSheet;
  buildPrintSheet();
  window.addEventListener("beforeprint", buildPrintSheet);
  const triggerPrint = () => { buildPrintSheet(); window.print(); };
  $("#printSheetBtn").onclick = triggerPrint;
  $("#printSheetBtn2").onclick = triggerPrint;
})();

/* ====== ÔN TẬP (TRẮC NGHIỆM CÓ XEM LẠI CÂU SAI + THẺ GHI NHỚ) ====== */
(function(){
  $$("#studyTabs button").forEach(b => b.onclick = () => {
    $$("#studyTabs button").forEach(x => x.classList.toggle("on", x === b));
    $$(".pane").forEach(p => p.classList.toggle("on", p.id === b.dataset.t));
  });

  /* quiz */
  let order, idx, score, locked, history;
  const start = (subset) => {
    order = shuffle(subset || QUIZ);
    idx = 0; score = 0; history = [];
    $("#qResult").hidden = true;
    $(".quiz").hidden = false;
    show();
  };
  function show(){
    const q = order[idx]; locked = false;
    $("#qNum").textContent = `Câu ${idx+1}/${order.length}`;
    $("#qScore").textContent = `Điểm: ${score}/${idx}`;
    $("#qText").textContent = q.q;
    $("#qFb").textContent = "";
    $("#qNext").disabled = true;
    $("#qNext").textContent = idx === order.length - 1 ? "Xem kết quả →" : "Câu tiếp →";
    const opts = shuffle(q.a.map((t,i) => ({t, ok: i === q.k})));
    $("#qOpts").innerHTML = opts.map((o,i) => `<button type="button" class="opt" data-ok="${o.ok}" data-txt="${o.t.replace(/"/g,'&quot;')}">${String.fromCharCode(65+i)}. ${o.t}</button>`).join("");
    $$(".opt").forEach(b => b.onclick = () => {
      if (locked) return; locked = true;
      const ok = b.dataset.ok === "true";
      if (ok) score++;
      $$(".opt").forEach(x => { x.disabled = true; if (x.dataset.ok === "true") x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      history.push({ q: q.q, chosen: b.dataset.txt, right: q.a[q.k], ok, e: q.e, src: q });
      $("#qFb").innerHTML = (ok ? "✅ Chính xác! " : "❌ Chưa đúng. ") + q.e;
      $("#qScore").textContent = `Điểm: ${score}/${idx+1}`;
      $("#qNext").disabled = false;
    });
  }
  function renderResult(){
    $(".quiz").hidden = true;
    const r = $("#qResult"); r.hidden = false;
    const pct = Math.round(score / order.length * 100);
    const wrongList = history.filter(h => !h.ok);
    const rightCount = history.length - wrongList.length;
    r.innerHTML = `
      <div class="big">${score}/${order.length} <small>(${pct}%)</small></div>
      <p>${pct >= 80 ? "🎉 Xuất sắc! Bạn đã nắm vững nguyên lý và quy trình lắp ráp." : pct >= 50 ? "👍 Khá tốt! Hãy xem lại các câu chưa đúng bên dưới để nhớ kỹ hơn." : "📚 Cần ôn thêm – hãy đọc giải thích các câu sai bên dưới rồi thử lại nhé."}</p>
      <div class="res-btns">
        <button type="button" class="btn primary" id="qAgain">🔄 Làm lại toàn bộ (15 câu)</button>
        ${wrongList.length ? `<button type="button" class="btn" id="qRetryWrong">🎯 Làm lại câu sai (${wrongList.length} câu)</button>` : ""}
      </div>
      <div class="rev-wrap">
        <div class="rev-head">
          <h4>Chi tiết bài làm</h4>
          <div class="filter" id="revFilter">
            <button type="button" class="on" data-rf="all">Tất cả (${history.length})</button>
            <button type="button" data-rf="wrong">Câu sai (${wrongList.length})</button>
            <button type="button" data-rf="right">Câu đúng (${rightCount})</button>
          </div>
        </div>
        <div class="rev-list" id="revList">
          ${history.map((h, i) => `
            <div class="rev-item ${h.ok ? "ok" : "bad"}" data-st="${h.ok ? "right" : "wrong"}">
              <div class="rev-q"><span>${h.ok ? "✅" : "❌"}</span> <b>Câu ${i+1}:</b> ${h.q}</div>
              <div class="rev-a">Bạn chọn: <b>${h.chosen}</b> ${h.ok ? "" : `· Đáp án đúng: <b class="cor">${h.right}</b>`}</div>
              <div class="rev-e">💡 ${h.e}</div>
            </div>`).join("")}
        </div>
      </div>`;
    $("#qAgain").onclick = () => start(QUIZ);
    if ($("#qRetryWrong")) $("#qRetryWrong").onclick = () => start(wrongList.map(h => h.src));
    $$("#revFilter button", r).forEach(b => b.onclick = () => {
      $$("#revFilter button", r).forEach(x => x.classList.toggle("on", x === b));
      const f = b.dataset.rf;
      $$(".rev-item", r).forEach(it => it.style.display = (f === "all" || it.dataset.st === f) ? "" : "none");
    });
  }
  $("#qNext").onclick = () => {
    if (idx < order.length - 1) { idx++; show(); }
    else renderResult();
  };
  $("#qShuffle").onclick = () => start(QUIZ);
  start(QUIZ);

  /* flashcards */
  let deck = CARDS.slice(), fi = 0;
  const flash = $("#flash");
  function fshow(){
    flash.classList.remove("flip");
    $("#fFront").textContent = deck[fi][0];
    $("#fBack").textContent = deck[fi][1];
    $("#fCount").textContent = `${fi+1} / ${deck.length}`;
  }
  const flipCard = () => flash.classList.toggle("flip");
  flash.onclick = flipCard;
  flash.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipCard(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); $("#fPrev").onclick(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); $("#fNext").onclick(); }
  });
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
  $$("li", list).forEach(li => {
    li.tabIndex = 0;
    li.setAttribute("role", "button");
    li.onmouseenter = () => pick(li.dataset.k);
    li.onclick = () => pick(li.dataset.k);
    li.onfocus = () => pick(li.dataset.k);
    onKeyActivate(li, () => pick(li.dataset.k));
  });
  list.onmouseleave = () => { if (matchMedia("(hover:hover)").matches) clear(); };
})();

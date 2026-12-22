/*! Học liệu số STEM Công nghệ 8: Mô hình máy rửa tay tự động | Thiết kế & phát triển web: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) */
/* ====== DỮ LIỆU CHUẨN BÁM SÁT BÁO CÁO HOÀN CHỈNH ====== */
const PARTS = [
  {n:"Hộp pin 3×AAA, dây nối dài 20cm", img:"g_pin.jpg", c:"dien", ref:"[2]", spec:"Vỏ nhựa PP · mắc nối tiếp 3 × 1,5V = 4,5VDC · 01 cái", d:"Nguồn điện cho toàn mạch.", g:"Nguồn nuôi chung 4,5VDC cho toàn mạch, đảm bảo an toàn điện một chiều áp thấp cho học sinh lớp 8.", url:"https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm"},
  {n:"Pin AAA 1,5V", img:"g_aaa.jpg", c:"dien", photo:true, ref:"[1]", spec:"Điện áp 1,5V · 03 viên (pin mới, cùng loại)", d:"Dùng 3 viên mới, cùng loại.", g:"Cần dùng đồng bộ 3 viên pin mới để tránh sụt áp dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) khi bơm khởi động."},
  {n:"Module 1 relay 5V kích mức cao/thấp", img:"g_relay.jpg", c:"dien", ref:"[3]", spec:"Cuộn hút 5VDC · tải 250VAC/10A hoặc 30VDC/10A · cách ly opto · jumper H/L", d:"Công tắc đóng/ngắt bằng tín hiệu điện. Xem lại kết quả của nhóm ở Trạm 2.", g:"Công tắc điện từ điều khiển bằng tín hiệu dòng nhỏ tại chân IN, đóng/ngắt tiếp điểm thường hở COM–NO cho bơm. Cắm jumper ở L khi dùng cảm biến xuất mức thấp.", url:"https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap"},
  {n:"Cảm biến vật cản hồng ngoại", img:"g_cb.jpg", c:"dien", ref:"[6]", spec:"Nguồn 3,3–5VDC · khoảng cách 1–7cm (biến trở) · ngõ ra TTL (VCC, GND, OUT)", d:"Nhận biết vật ở gần. Xem lại kết quả của nhóm ở Trạm 1.", g:"Gồm LED phát hồng ngoại và photodiode thu (LED thu). Loại thông dụng dùng IC LM393: khi có bàn tay chắn, chân OUT xuống mức thấp (LOW ≈ 0V) và đèn báo sáng.", url:"https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl"},
  {n:"Máy bơm chìm mini 5V", img:"g_bom.jpg", c:"dien", ref:"[4]", spec:"Nguồn 3–5VDC · dòng 100–200mA · lưu lượng 1,2–1,6 L/phút", d:"Hút và đẩy nước. An toàn: luôn đặt bơm ngập trong nước, không để chạy khô.", g:"Động cơ một chiều có vỏ và buồng cánh bơm kín chống nước. Bắt buộc đặt ngập hoàn toàn trong cốc nước cấp phía sau, không chạy khô.", url:"https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut"},
  {n:"Ống nước nhựa dẻo 6mm", img:"g_ong.jpg", c:"dien", ref:"[5]", spec:"Đường kính trong 6mm, ngoài 8mm · dài ~30cm · 01 đoạn", d:"Dẫn nước. Không để ống bị gập.", g:"Lồng khít vào miệng ra của bơm ở cốc cấp phía sau, luồn qua lỗ vách lên ngăn trên ra đầu vòi phía trước, không để gập khúc.", url:"https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385"},
  {n:"Dây bẹ đực-cái", img:"g_day.jpg", c:"dien", ref:"[7]", spec:"Dài 20cm · chuẩn chân cắm 2,54mm · 06 sợi", d:"Nối các chân linh kiện theo sơ đồ của nhóm.", g:"Đầu cái cắm vào các chân VCC, GND, OUT (cảm biến) và DC+, DC−, IN (module relay); đầu đực kẹp vào cút nối nhanh hoặc cổng vít COM.", url:"https://www.thegioiic.com/day-be-duc-cai-dai-20cm"},
  {n:"Cút nối dây nhanh", img:"g_wago.jpg", c:"dien", photo:true, ref:"[1]", spec:"Loại nhiều cổng (4–5 cổng) hoặc kẹp lò xo CH-2 · 02 cái", d:"Nối chung nhiều đầu dây mà không cần hàn.", g:"Tạo hai thanh nối nguồn chung (+) và (−) gọn chắc mà không cần hàn; tuyệt đối tách riêng kênh (+) và kênh (−)."},
  {gv:true, n:"Bìa carton đã cắt, ghi kích thước", img:"g_carton.jpg", c:"vo", ref:"[1]", spec:"2 tấm 30×20 (chữ C) · 3 tấm 20×20 · 2 tấm 20×12 · 2 tấm 20×5 (cm)", d:"Gia công hai thành bên chữ C (khoét hốc mặt trước sâu 12cm), đáy, vách đứng, nắp, tấm che khoang trên, gờ chắn trước và thanh gắn mạch."},
  {n:"Súng bắn keo nến và keo nến", img:"g_glue.jpg", c:"vo", ref:"[1]", spec:"Công suất 20–60W · 02–03 thanh keo nến · 01 bộ", d:"Dán vật liệu. An toàn: đặt súng lên chân đế, không chạm đầu kim loại nóng.", g:"Bắn keo đều, ghép vuông góc khi keo còn nóng chảy và giữ cố định 5–10 giây. Đặt súng lên chân đế, không chạm đầu kim loại nóng."},
  {gv:true, n:"Hộp nhựa trong (khay hứng nước)", img:"g_tray.jpg", c:"vo", ref:"[1]", spec:"Hình chữ nhật · đặt vừa khoang dưới phía trước · 01 cái", d:"Đặt ở khoang dưới phía trước để hứng nước từ vòi chảy xuống (tách riêng với cốc/hộp chứa nước cấp đặt ngập bơm ở phía sau)."}
];

const MATERIALS_20 = [
  [1, "Hộp pin 3×AAA, dây nối dài 20cm", "Vỏ nhựa PP; mắc nối tiếp 3 pin × 1,5V = 4,5VDC", "Cái", "01"],
  [2, "Pin AAA", "Điện áp 1,5V (pin mới, cùng loại để tránh sụt áp)", "Viên", "03"],
  [3, "Module 1 relay 5V kích mức cao/thấp", "Cuộn hút 5VDC; tiếp điểm tải 250VAC/10A hoặc 30VDC/10A; cách ly opto; có jumper chọn mức kích H/L", "Cái", "01"],
  [4, "Cảm biến vật cản hồng ngoại", "Nguồn 3,3–5VDC; khoảng cách phát hiện 1–7cm (chỉnh bằng biến trở); ngõ ra số TTL (3 chân VCC, GND, OUT)", "Cái", "01"],
  [5, "Máy bơm chìm mini 5V", "Nguồn 3–5VDC; dòng tiêu thụ 100–200mA; lưu lượng 1,2–1,6 L/phút", "Cái", "01"],
  [6, "Ống nước nhựa dẻo", "Đường kính trong 6mm, đường kính ngoài 8mm; dài khoảng 30cm", "Đoạn", "01"],
  [7, "Dây bẹ đực-cái", "Dài 20cm; chuẩn chân cắm 2,54mm", "Sợi", "06"],
  [8, "Cút nối dây nhanh", "Loại nhiều cổng (4–5 cổng) cho thanh (+) và (−), hoặc cút nối nhanh kẹp lò xo CH-2 (Hình 1), đủ nối chung các dây nguồn", "Cái", "02"],
  [9, "Bìa carton", "2 tấm 30×20cm (thành bên chữ C); 3 tấm 20×20cm (đáy, vách đứng, nắp); 2 tấm 20×12cm (vách/tấm che khoang trên); 2 tấm 20×5cm (gờ chắn trước; bìa dư làm thanh gắn mạch)", "Bộ", "01"],
  [10, "Cốc/hộp nhựa chứa nước cấp", "Cao ≥ 6cm, đặt phía sau thân hộp để chứa nước sạch ngập bơm chìm", "Cái", "01"],
  [11, "Hộp nhựa trong (khay hứng nước)", "Hình chữ nhật, đặt vừa khoang dưới phía trước để hứng nước từ vòi chảy xuống", "Cái", "01"],
  [12, "Súng bắn keo nến và keo nến", "Súng công suất 20–60W; keo nến dạng thanh (02–03 thanh)", "Bộ", "01"],
  [13, "Kéo hoặc dao rọc giấy", "Lưỡi sắc, có chốt khóa an toàn, dùng cắt bìa carton", "Cái", "01"],
  [14, "Thước thẳng", "Dài ≥ 30cm, có vạch chia mm", "Cái", "01"],
  [15, "Bút lông hoặc bút bi", "Vạch dấu, ghi kích thước và tên chi tiết lên tấm bìa", "Cái", "01"],
  [16, "Tua vít nhỏ", "Đầu dẹt/bake 2–3mm, siết vít cổng relay và chỉnh biến trở cảm biến", "Cái", "01"],
  [17, "Kìm tuốt dây (hoặc kìm cắt dây)", "Cắt và tuốt vỏ cách điện đầu dây nối", "Cái", "01"],
  [18, "Băng keo cách điện", "Bọc cách điện các đầu dây và mối nối trần", "Cuộn", "01"],
  [19, "Thảm cắt (hoặc tấm lót bàn)", "Khổ ≥ A3, lót mặt bàn khi cắt bìa và bắn keo nến", "Tấm", "01"],
  [20, "Nước sạch", "Đủ ngập hoàn toàn thân máy bơm chìm trong cốc cấp nước", "Lít", "0,5"]
];

const WIRES = [
  {id:"w1", c:"#d32f2f", t:"Dây (+) hộp pin → cút nối (+) → VCC cảm biến", d:"Cấp dương nguồn 4,5VDC cho cảm biến hồng ngoại (dải định mức 3,3–5VDC)."},
  {id:"w2", c:"#222", t:"Dây (−) hộp pin → cút nối (−) → GND cảm biến", d:"Đấu âm nguồn (mass chung) cho cảm biến hồng ngoại."},
  {id:"w3", c:"#16a34a", t:"Chân OUT cảm biến → chân IN relay (dây tín hiệu)", d:"Với cảm biến dùng IC LM393, khi có tay chắn chân OUT xuống mức thấp (LOW ≈ 0V) → cắm jumper trên relay ở vị trí L. Nếu mạch chạy ngược logic thì ngắt nguồn rồi đổi H ↔ L."},
  {id:"w4", c:"#d32f2f", t:"Cút nối (+) → chân DC+ relay", d:"Cấp dương nguồn nuôi mạch opto và cuộn hút relay (định mức 5VDC – cần dùng pin AAA còn mới để tránh sụt áp)."},
  {id:"w5", c:"#222", t:"Cút nối (−) → chân DC− relay", d:"Đấu âm nguồn nuôi module relay."},
  {id:"w6", c:"#d32f2f", t:"Cút nối (+) → cổng COM relay (mạch động lực)", d:"Đưa nguồn (+) vào chân chung COM của tiếp điểm thường hở COM–NO. Dùng kìm tuốt dây vừa đủ và tua vít siết chặt."},
  {id:"w7", c:"#d32f2f", t:"Cổng NO relay → dây (+) máy bơm chìm", d:"Khi relay đóng, tiếp điểm thường hở COM–NO nối thông cấp điện cho bơm. Bọc băng keo cách điện các mối nối trần."},
  {id:"w8", c:"#222", t:"Dây (−) máy bơm chìm → cút nối (−)", d:"Khép kín mạch động lực của máy bơm chìm về âm nguồn."}
];

const STEPS = [
  {g:"A. Gia công và lắp ghép vỏ mô hình bằng bìa carton", n:"Chuẩn bị vật liệu, dụng cụ", img:["s1.jpg"], req:[
    "Đủ số lượng, đúng chủng loại theo danh mục vật liệu (20 mục của phương án tham khảo).",
    "Linh kiện nguyên vẹn, chân cắm thẳng; 3 viên pin AAA còn mới, cùng loại.",
    "Sắp xếp gọn gàng trên thảm cắt; kiểm tra an toàn súng bắn keo."
  ], tip:"Đối chiếu đủ 20 mục trong danh mục trước khi bắt đầu gia công."},
  {g:"A. Gia công và lắp ghép vỏ mô hình bằng bìa carton", n:"Đo, vạch dấu và cắt bìa carton", img:["s2.jpg"], req:[
    "Đúng kích thước: 2 tấm 30×20cm (khoét hốc mặt trước sâu 12cm tạo thành bên chữ C), 3 tấm 20×20cm, 2 tấm 20×12cm, 2 tấm 20×5cm.",
    "Đường cắt thẳng trên thảm lót, đẩy lưỡi dao xa người; mép cắt phẳng, không xơ.",
    "Ghi kích thước và vai trò (đáy, thành bên, vách đứng, tấm che, gờ chắn, thanh gắn mạch) lên từng tấm."
  ], tip:"Xem ngay “📐 Bản vẽ vạch dấu & cắt bộ bìa carton 9 tấm” bên dưới để đo chuẩn hốc chữ C sâu 12cm."},
  {g:"A. Gia công và lắp ghép vỏ mô hình bằng bìa carton", n:"Dán thân hộp (đáy, hai thành bên và gờ chắn)", img:["s3.jpg"], req:[
    "Hai thành bên chữ C và gờ chắn (20×5cm) vuông góc với tấm đáy (20×20cm).",
    "Đường keo nến kín mép, chắc chắn, không lem keo ra mặt ngoài.",
    "Giữ cố định 5–10 giây cho keo nguội hẳn trước khi dán chi tiết tiếp theo."
  ], tip:"Đặt súng bắn keo lên chân đế sau mỗi lần bơm; tuyệt đối không chạm đầu kim loại nóng."},
  {g:"A. Gia công và lắp ghép vỏ mô hình bằng bìa carton", n:"Dán vách ngăn đứng và tấm che khoang trên", img:["s4.jpg"], req:[
    "Vách đứng và tấm che (20×12cm) dán đúng vị trí, tạo ngăn khô phía trên đặt mạch điện và khoang trống phía trước đặt khay hứng nước.",
    "Mối dán vuông vắn, chắc chắn, không xô lệch."
  ]},
  {g:"A. Gia công và lắp ghép vỏ mô hình bằng bìa carton", n:"Hoàn thiện thân hộp và khoét lỗ kỹ thuật", img:["s5.jpg"], req:[
    "Thân hộp cứng vững, đặt cân bằng trên mặt phẳng.",
    "Khoét lỗ gọn trên vách/tấm che trước để luồn đầu vòi nước và hướng mắt cảm biến ra vùng đưa tay; mép lỗ phẳng, không che đầu thu – phát."
  ], tip:"Mép bìa quanh lỗ cảm biến phải phẳng gọn, tránh nhô ra gây phản xạ tia hồng ngoại liên tục (sự cố #2)."},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Cố định hộp pin, cút nối và relay lên thanh bìa", img:["s6.jpg"], req:[
    "Hộp pin, cút nối nhanh và module relay bố trí thẳng hàng trên thanh bìa gắn mạch (~20×5cm).",
    "Dán chắc bằng keo nến; tuyệt đối không để keo dính vào chân cắm, cổng vít hay jumper H/L."
  ]},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Đấu nối nguồn và tín hiệu cho cảm biến, relay", img:["s7.jpg"], req:[
    "Dây (+) hộp pin → cút nối (+) → chân VCC cảm biến và chân DC+ relay.",
    "Dây (−) hộp pin → cút nối (−) → chân GND cảm biến và chân DC− relay.",
    "Chân OUT cảm biến → chân IN relay; cắm jumper H/L đúng mức kích (thường ở L).",
    "Đúng cực theo sơ đồ nối dây; giắc cắm và mối kẹp chắc, không chạm chập."
  ], tip:"Tách riêng hoàn toàn kênh (+) và kênh (−) trên hai cút nối nhanh."},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Đấu nối máy bơm chìm và lắp ống dẫn nước", img:["s8.jpg"], req:[
    "Cút nối (+) → cổng COM relay; cổng NO relay → dây (+) bơm; dây (−) bơm → cút nối (−).",
    "Dùng kìm tuốt đầu dây vừa đủ, dùng tua vít siết chặt vít cổng COM, NO; bọc băng keo cách điện mối nối trần.",
    "Ống nhựa 6mm lồng khít vào miệng ra của bơm, không gập hay rò nước."
  ]},
  {g:"B. Lắp ráp và đấu nối mạch điện", n:"Lắp pin và kiểm tra mạch ngoài hộp", img:["s9.jpg"], req:[
    "Lắp đúng chiều 3 viên pin AAA; đặt bơm ngập hoàn toàn trong cốc nước sạch trước khi thử.",
    "Đưa tay cách cảm biến 3–6cm: đèn báo sáng, relay đóng (“tách” dứt khoát), bơm chạy; rút tay: bơm dừng.",
    "Nếu mạch chạy ngược logic (có tay dừng, rút tay chạy) thì ngắt nguồn rồi đổi vị trí jumper H ↔ L."
  ], tip:"Không bao giờ cấp điện thử bơm khi bơm chưa ngập trong nước sạch."},
  {g:"C. Lắp hoàn thiện và vận hành hiệu chỉnh", n:"Lắp mạch điện vào hộp và đặt bơm vào cốc cấp nước", img:["s10.jpg"], req:[
    "Cố định chắc thanh bìa mạch điện ở ngăn khô phía trên, cách ly với nước.",
    "Đặt bơm chìm ngập trong cốc/hộp nước sạch ở phía sau hộp; luồn ống dẫn nước qua lỗ vách ra phía trước gọn gàng, không kẹt dây."
  ]},
  {g:"C. Lắp hoàn thiện và vận hành hiệu chỉnh", n:"Đặt khay hứng nước, cố định đầu vòi và cảm biến", img:["s11a.jpg","s11b.jpg"], req:[
    "Đặt hộp nhựa trong (khay hứng nước) ngay ngắn vào khoang dưới phía trước; đầu vòi hướng thẳng vào lòng khay.",
    "Cố định cảm biến hướng ra lỗ mặt trước, phát hiện tốt bàn tay ở khoảng 3–6cm (trong dải 1–7cm)."
  ]},
  {g:"C. Lắp hoàn thiện và vận hành hiệu chỉnh", n:"Chạy thử hoàn thiện và hiệu chỉnh", img:["s12.jpg","s12b.jpg"], req:[
    "Đưa tay vào dưới vòi: nước chảy đều xuống tay và rơi gọn vào khay hứng; rút tay ra: nước dừng ngay.",
    "Tinh chỉnh biến trở trên cảm biến để khoảng cách tác động nhạy, không báo giả.",
    "Nước không rò rỉ hay bắn ướt vỏ bìa carton và mạch điện."
  ], tip:"Sau khi nghiệm thu, nhớ tháo pin, đổ nước, lau khô và thu dọn sạch vị trí thực hành."}
];

const FAULTS = [
  {s:"Bơm không chạy khi đưa tay vào", sim:"fault1", c:"Pin yếu hoặc lắp ngược cực; đấu nhầm tiếp điểm COM–NO sang NC (khi vẫn để jumper L); đầu dây lỏng, chưa siết chặt vít cổng relay; chưa cấp nguồn DC+/DC− cho relay.", f:"Kiểm tra và lắp đúng chiều 3 pin mới; đối chiếu đấu lại đúng sơ đồ đã duyệt; siết chặt vít cổng COM, NO và các đầu kẹp nguồn."},
  {s:"Relay không ngắt, bơm chạy liên tục dù đã rút tay", sim:"fault2", c:"Biến trở cảm biến chỉnh quá nhạy; mắt cảm biến đặt sát hoặc bị vách bìa carton che khuất gây phản xạ tia hồng ngoại liên tục.", f:"Xoay biến trở giảm nhẹ độ nhạy; điều chỉnh lại vị trí và gọt phẳng mép lỗ mắt cảm biến thoáng phía trước, không bị mép bìa phản xạ."},
  {s:"Mạch chạy ngược logic (đưa tay vào bơm dừng, rút tay ra bơm chạy)", sim:"fault3", c:"Cầu nối (jumper) chọn mức kích H/L trên module relay đặt ngược với mức logic ngõ ra chân OUT của cảm biến khi có vật cản.", f:"Ngắt nguồn, rút jumper đổi sang vị trí còn lại H ↔ L (với module cảm biến thông dụng dùng IC LM393 xuất mức thấp khi có tay, cắm jumper ở L)."},
  {s:"Cảm biến không nhận biết bàn tay (đèn báo vật cản không sáng)", sim:"fault4", c:"Chưa cấp đủ nguồn hoặc cắm nhầm chân VCC, GND, OUT; đưa tay ngoài vùng 1–7cm; biến trở chỉnh độ nhạy quá thấp.", f:"Kiểm tra lại thứ tự dây VCC, GND, OUT; đưa lòng bàn tay vào khoảng 3–6cm trước đầu thu – phát và chỉnh từ từ biến trở đến khi đèn báo sáng."},
  {s:"Bơm có tiếng quay nhưng nước không lên hoặc chảy rất yếu", sim:"fault5", c:"Mực nước trong cốc cấp chưa ngập buồng bơm (lọt khí); ống dẫn bị gập, tuột hoặc hở miệng nối; pin yếu.", f:"Châm thêm nước sạch ngập hoàn toàn thân bơm trong cốc cấp phía sau; uốn cong ống mềm mại không gập khúc, cắm khít ống vào miệng bơm; thay pin mới."},
  {s:"Nước rò rỉ hoặc bắn làm ướt vỏ bìa và mạch điện", c:"Khớp nối ống ở miệng bơm lỏng; đầu vòi đặt lệch khỏi khay hứng hoặc quá cao; mạch điện đặt thấp gần nước.", f:"Ấn khít đầu ống vào miệng bơm; cố định đầu vòi hướng thẳng vào giữa khay hứng ở độ cao vừa phải; đặt mạch ở ngăn khô phía trên có vách ngăn che chắn."},
  {s:"Thân hộp xô lệch, mối dán bong hở", c:"Đo, cắt sai kích thước hoặc mép cắt vát; đặt bìa khi keo nến đã nguội khô; buông tay quá sớm.", f:"Đo và vạch dấu bằng thước trước khi cắt; bắn keo đều và ghép ngay khi keo còn nóng chảy, giữ cố định 5–10 giây; gia cố thêm keo mặt trong."},
  {s:"Chập mạch, hộp pin và dây dẫn nóng lên nhanh", c:"Hai đầu dây trần (+) và (−) chạm nhau; kẹp nhầm hai dây khác cực vào cùng một kênh cút nối; đấu ngược cực nguồn module.", f:"Tháo ngay pin để ngắt nguồn; kiểm tra tách riêng kênh (+) và kênh (−) trên cút nối, bọc băng keo cách điện các mối nối trần trước khi cấp điện lại."},
  {s:"Relay đóng ngắt liên tục (kêu “tạch tạch”), bơm chạy giật cục", sim:"fault9", c:"Điện áp hộp pin 4,5V bị sụt dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) mỗi khi dòng khởi động của bơm tăng vọt, do pin yếu hoặc tiếp xúc nguồn lỏng.", f:"Thay đồng bộ 3 viên pin AAA mới chất lượng tốt; kiểm tra và siết chặt các điểm tiếp xúc lò xo hộp pin, cút nối; hoặc nâng cấp dùng nguồn 5VDC ngoài (mục V)."},
  {s:"Bỏng nhẹ do keo nến nóng; trầy xước, đứt tay do dao/kéo", c:"Chạm tay vào đầu kim loại súng bắn keo hoặc giọt keo vừa bơm còn nóng; cắt bìa không kê thảm, kéo lưỡi dao hướng về phía tay giữ bìa.", f:"Đặt súng lên chân đế, chờ keo nguội mới chạm tay; luôn cắt trên thảm lót, đặt tay giữ bìa lệch khỏi đường cắt; nếu bỏng nhẹ, xả ngay dưới nước mát sạch và báo giáo viên."}
];

const REFS = [
  'Thầy giáo công nghệ (@dinhcn5) (2025), “Hướng dẫn làm mô hình rửa tay tự động đơn giản | STEM Công nghệ 8”, TikTok, đăng ngày 04/07/2025, <a href="https://www.tiktok.com/@dinhcn5/video/7523051383809969426" target="_blank" rel="noopener">https://www.tiktok.com/@dinhcn5/video/7523051383809969426</a> (truy cập ngày 04/12/2026).',
  'Thế Giới IC, “Hộp Pin, Khay Pin 3xAAA Dây Nối Dài 20cm”, <a href="https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm" target="_blank" rel="noopener">https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm</a> (truy cập ngày 04/12/2026).',
  'Thế Giới IC, “Module 1 Relay 5V Kích Mức Cao/Thấp”, <a href="https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap" target="_blank" rel="noopener">https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap</a> (truy cập ngày 04/12/2026).',
  'Thế Giới IC, “Máy Bơm Chìm Mini 5V 1.2-1.6L/phút”, <a href="https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut" target="_blank" rel="noopener">https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut</a> (truy cập ngày 04/12/2026).',
  'Thế Giới IC, “Ống Nước Nhựa Dẻo 6mm Cho Máy Bơm R385”, <a href="https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385" target="_blank" rel="noopener">https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385</a> (truy cập ngày 04/12/2026).',
  'Thế Giới IC, “Cảm Biến Vật Cản Hồng Ngoại Khoảng Cách 1-7cm Ngõ Ra TTL”, <a href="https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl" target="_blank" rel="noopener">https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl</a> (truy cập ngày 04/12/2026).',
  'Thế Giới IC, “Dây Bẹ Đực-Cái Dài 20cm”, <a href="https://www.thegioiic.com/day-be-duc-cai-dai-20cm" target="_blank" rel="noopener">https://www.thegioiic.com/day-be-duc-cai-dai-20cm</a> (truy cập ngày 04/12/2026).',
  'Bộ Giáo dục và Đào tạo (2018), <i>Chương trình giáo dục phổ thông – Chương trình môn Công nghệ</i> (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ trưởng Bộ Giáo dục và Đào tạo), Hà Nội.',
  'Bộ Giáo dục và Đào tạo (2020), <i>Công văn số 3089/BGDĐT-GDTrH ngày 14/08/2020 về việc triển khai thực hiện giáo dục STEM trong giáo dục trung học</i>, Hà Nội.',
  'Bùi Văn Hồng (Chủ biên), Phan Nguyễn Trúc Phương, Nguyễn Quốc Tiệp (2024), <i>Giáo dục STEM trong giáo dục nghề nghiệp</i>, NXB Đại học Quốc gia TP. Hồ Chí Minh.',
  'Bloom, B. S. (Ed.) (1956), <i>Taxonomy of Educational Objectives, Handbook I: Cognitive Domain</i>, David McKay, New York; Dave, R. H. (1970), “Psychomotor Levels”, trong R. J. Armstrong (Ed.), <i>Developing and Writing Behavioral Objectives</i>, Educational Innovators Press.'
];

const QUIZ = [
  {q:"Ở mô đun cảm biến vật cản hồng ngoại thông dụng, khi có bàn tay chắn phía trước thì chân OUT có trạng thái nào và cần đặt jumper rơ le ở đâu để đưa tay vào thì bơm chạy (mắc qua COM–NO)?", a:["OUT xuống mức thấp (LOW ≈ 0V) → cắm jumper ở L","OUT lên mức cao (HIGH ≈ 5V) → cắm jumper ở H","OUT không đổi mức → tháo bỏ hẳn jumper","OUT phát xung xoay chiều → cắm cả H và L"], k:0, e:"Tia hồng ngoại phản xạ về mắt thu làm mạch so sánh kéo chân OUT xuống mức thấp (LOW ≈ 0V) và bật đèn báo; jumper ở L (kích mức thấp) giúp rơ le được kích đúng lúc có tay."},
  {q:"Hiện tượng rơ le đóng ngắt liên tục (kêu “tạch tạch”) và bơm chạy giật cục khi đưa tay vào thường do nguyên nhân nào?", a:["Jumper H/L đặt sai vị trí nên rơ le liên tục đảo trạng thái giữa mức kích cao và mức kích thấp","Điện áp pin 4,5V yếu bị sụt dưới ngưỡng giữ của cuộn hút rơ le (định mức 5VDC) khi bơm khởi động","Ống dẫn nước bị gập khúc làm áp suất trong bơm tăng, đẩy tiếp điểm rơ le bật mở ra liên tục","Mắt cảm biến bị mép bìa che khuất nên rơ le đóng mãi, không ngắt dù đã rút tay ra"], k:1, e:"Dòng khởi động của bơm làm điện áp pin yếu tụt dưới ngưỡng giữ của cuộn hút rơ le 5VDC: rơ le nhả ra, bơm dừng, áp hồi lại, rơ le lại hút… Khắc phục: thay đồng bộ 3 pin AAA mới hoặc dùng nguồn 5VDC ổn định."},
  {q:"Vì sao mô hình cần có ngăn khô đặt mạch điện tách biệt với khu vực nước?", a:["Để nước không bắn, rò vào mối nối và linh kiện gây chập mạch, hỏng mạch và mất an toàn điện","Để tia hồng ngoại của cảm biến không bị nước hấp thụ làm giảm khoảng cách phát hiện bàn tay","Để máy bơm chìm luôn được làm mát bằng không khí khô, tránh bị nóng khi chạy liên tục","Để rơ le 5V đóng ngắt nhanh hơn vì cuộn hút chỉ hoạt động được trong môi trường khô ráo"], k:0, e:"Nguyên tắc an toàn bắt buộc của bài học: tách biệt khu vực mạch điện khỏi nước. Nước lọt vào mối nối, chân linh kiện có thể gây chập mạch và hỏng mô đun."},
  {q:"Nếu mô hình chạy ngược logic (đưa tay vào bơm dừng, rút tay ra bơm lại chạy), cách xử lý đúng và an toàn là gì?", a:["Giữ nguyên nguồn, đảo chiều 3 viên pin AAA để đổi mức logic ở chân OUT của cảm biến","Ngắt nguồn điện, rút cầu nối jumper trên rơ le đổi sang vị trí còn lại (H ↔ L)","Vẫn cấp nguồn, dùng tua vít đổi jumper H ↔ L ngay khi mạch đang chạy để thử nhanh","Xoay biến trở cảm biến hết cỡ để tăng độ nhạy tối đa, rồi cấp nguồn chạy thử lại"], k:1, e:"Jumper H/L đang đặt ngược với mức tín hiệu chân OUT của cảm biến. Phải ngắt nguồn trước rồi mới đổi jumper H ↔ L."},
  {q:"Khi khảo sát, tờ giấy đen thường chỉ được phát hiện ở khoảng cách rất gần (có khi không phát hiện được). Vì sao?", a:["Bề mặt đen hấp thụ phần lớn tia hồng ngoại nên lượng tia phản xạ về mắt thu quá yếu","Bề mặt đen phát ra tia hồng ngoại mạnh hơn mắt phát nên làm mắt thu bị chói và tắt","Giấy đen dẫn điện tốt nên làm thay đổi điện áp ở chân OUT của mô đun cảm biến","Giấy đen nặng hơn giấy trắng nên phải đưa lại thật gần thì cảm biến mới nhận ra"], k:0, e:"Mắt thu chỉ nhận ra vật khi tia phản xạ về đủ mạnh. Bề mặt tối màu hấp thụ nhiều hồng ngoại, bề mặt sáng màu (giấy trắng) phản xạ nhiều nên được phát hiện ở xa hơn."},
  {q:"Chức năng của mô đun rơ le 5V trong mạch điện điều khiển máy rửa tay tự động là gì?", a:["Bộ ổn áp tuyến tính, hạ điện áp hộp pin 4,5V xuống 3,3V để cấp nguồn an toàn cho cả cảm biến hồng ngoại và máy bơm chìm","Công tắc điện từ, dùng tín hiệu dòng nhỏ từ chân OUT của cảm biến để đóng/ngắt tiếp điểm cấp nguồn cho bơm","Bộ phát và thu tia hồng ngoại, phát hiện bàn tay trong vùng 1–7cm rồi gửi tín hiệu thẳng sang máy bơm chìm","Bộ biến đổi điện một chiều 4,5V thành điện xoay chiều 220V để máy bơm chìm hút và đẩy được nhiều nước hơn"], k:1, e:"Tín hiệu ở chân OUT chỉ là dòng nhỏ, không đủ chạy bơm; rơ le là khối đóng – ngắt trung gian, dùng tín hiệu nhỏ đó để đóng/ngắt tiếp điểm cấp điện cho bơm."},
  {q:"Biến trở trên mô đun cảm biến hồng ngoại dùng để làm gì?", a:["Chỉnh độ nhạy, tức là thay đổi khoảng cách phát hiện vật cản của cảm biến","Chỉnh điện áp nguồn cấp từ hộp pin lên đúng 5V cho cuộn hút rơ le","Chỉnh lưu lượng nước chảy ra vòi mỗi lần đưa tay vào dưới cảm biến","Chỉnh thời gian bơm tiếp tục chạy sau khi đã rút tay ra khỏi cảm biến"], k:0, e:"Biến trở thay đổi ngưỡng của mạch so sánh, nhờ đó điều chỉnh khoảng cách phát hiện (độ nhạy) của cảm biến."},
  {q:"Sơ đồ khối nào đúng với mạch điện điều khiển của máy rửa tay tự động?", a:["Nguồn điện → Mô đun cảm biến hồng ngoại → Rơ le → Bơm nước","Nguồn điện → Rơ le → Mô đun cảm biến hồng ngoại → Bơm nước","Nguồn điện → Bơm nước → Rơ le → Mô đun cảm biến hồng ngoại","Mô đun cảm biến hồng ngoại → Bơm nước → Nguồn điện → Rơ le"], k:0, e:"Khối nguồn cấp điện; mô đun cảm biến phát hiện tay và xuất tín hiệu; khối đóng – ngắt (rơ le) nhận tín hiệu để đóng/ngắt; đối tượng điều khiển là bơm nước."},
  {q:"Chân OUT của cảm biến hồng ngoại được đấu vào chân nào trên mô đun rơ le 5V?", a:["DC+","DC−","IN","COM"], k:2, e:"Dây tín hiệu nối từ chân OUT của cảm biến vào chân IN (ngõ vào điều khiển) của mô đun rơ le."},
  {q:"Với jumper đặt ở L, máy bơm cần mắc qua cặp cổng nào của rơ le để đưa tay vào thì bơm chạy, rút tay ra thì bơm dừng?", a:["COM và NO (tiếp điểm thường mở)","COM và NC (tiếp điểm thường đóng)","DC+ và DC− (nguồn nuôi cuộn hút)","IN và DC− (ngõ vào tín hiệu điều khiển)"], k:0, e:"Jumper L: có tay → rơ le được kích → COM–NO đóng → bơm chạy. Nếu mắc qua COM–NC mà vẫn để jumper L thì bơm chạy khi KHÔNG có tay (ngược yêu cầu)."},
  {q:"Khi dán ghép các tấm vật liệu bằng súng bắn keo nến, thao tác nào đúng yêu cầu kỹ thuật và an toàn?", a:["Bắn keo đều lên cả hai mép bìa, đợi keo nguội đông lại hoàn toàn rồi mới ép hai tấm, giữ cố định 5–10 giây cho chắc chắn","Bắn keo đều, ghép ngay khi keo còn nóng chảy, giữ cố định 5–10 giây; đặt súng lên chân đế, không chạm đầu kim loại nóng","Bắn keo thành giọt cách quãng, dùng ngón tay miết dàn đều lớp keo còn nóng rồi ghép ngay để mối dán phẳng đẹp","Bắn keo phủ kín cả chân cắm và jumper H/L trên thanh gắn mạch để chống bung mối nối và chống nước lọt vào tuyệt đối khi vận hành"], k:1, e:"Keo phải ghép lúc còn nóng chảy và giữ 5–10 giây; không chạm đầu súng nóng và không để keo dính vào chân cắm, jumper."},
  {q:"Quy tắc an toàn nào cần tuân thủ khi dùng dao rọc giấy cắt vật liệu và khi chỉnh sửa mạch điện?", a:["Cắt trên thảm lót, kéo lưỡi dao về phía người cho dễ lấy lực, tay giữ vật liệu đặt ngay trên đường cắt; giữ nguồn khi sửa mạch để thấy kết quả","Cắt trên thảm lót, đẩy lưỡi dao xa người, tay giữ vật liệu lệch khỏi đường cắt; tháo pin ngắt nguồn trước khi chỉnh sửa mạch","Kê vật liệu lên đùi để cắt cho chắc tay; dùng răng tuốt vỏ dây điện cho nhanh, chỉ tháo pin khi thấy mạch đã nóng lên","Cắt trực tiếp trên mặt bàn không cần thảm, đẩy dao một nhát thật nhanh; vừa cấp nguồn vừa đổi dây để tiết kiệm thời gian"], k:1, e:"Luôn cắt trên thảm, đẩy dao xa người, tay giữ lệch khỏi đường cắt; tháo pin ngắt nguồn trước mọi thao tác sửa mạch."},
  {q:"Theo nguyên tắc an toàn bắt buộc của bài học, nhóm được lắp pin vào mạch khi nào?", a:["Chỉ sau khi GV đã duyệt sơ đồ mạch và kiểm tra an toàn chống chập cực","Ngay khi đấu xong dây nguồn để kiểm tra đèn báo của cảm biến có sáng không","Ngay từ đầu Tiết 2 để vừa thi công vừa chạy thử từng bộ phận cho nhanh","Bất kì lúc nào nhóm muốn, miễn là đã đổ đầy nước vào bình chứa trước"], k:0, e:"Chỉ lắp pin sau khi GV đã duyệt sơ đồ mạch và kiểm tra an toàn chống chập cực; chỉ dùng pin 4,5V DC, tuyệt đối không dùng điện lưới."},
  {q:"Khi rơ le CHƯA được kích (cuộn hút không có điện), cặp tiếp điểm nào đang nối thông với nhau?", a:["COM và NC (tiếp điểm thường đóng)","COM và NO (tiếp điểm thường mở)","NO và NC (hai tiếp điểm hai bên)","Không cặp nào nối với nhau cả"], k:0, e:"NC (Normally Closed) – thường đóng: nối với COM khi rơ le chưa kích và mở ra khi rơ le được kích; NO (Normally Open) – thường mở: chỉ đóng khi rơ le được kích."},
  {q:"Nếu lắp máy ở khu vực ngoài trời có nắng gắt, vì sao cảm biến hồng ngoại dễ hoạt động sai?", a:["Ánh nắng chứa nhiều tia hồng ngoại chiếu vào mắt thu, gây nhiễu nên dễ báo sai","Nhiệt độ cao làm pin 4,5V tăng điện áp quá mức khiến cuộn rơ le bị cháy ngay","Ánh nắng làm bay hơi hết nước trong bình chứa nên bơm chìm luôn chạy khô","Tia cực tím trong nắng phá hủy lớp vỏ nhựa của mắt phát chỉ sau vài phút đầu"], k:0, e:"Bức xạ mặt trời có thành phần hồng ngoại mạnh, lẫn vào tia phản xạ mà mắt thu nhận nên dễ báo sai. Khắc phục: che chắn mắt cảm biến, đặt dưới mái che, hoặc cân nhắc loại cảm biến khác."},
  {q:"Để lượng nước mỗi lần rửa không phụ thuộc vào việc giữ tay lâu hay mau, có thể nâng cấp mô hình theo hướng nào?", a:["Thay ống dẫn 6mm bằng ống 12mm để nước chảy nhanh hơn, rút ngắn thời gian người dùng phải giữ tay dưới vòi","Thêm mạch tạo trễ (tụ – transistor hoặc mô đun timer) để bơm tự ngắt sau 2–3 giây giúp định lượng nước ổn định","Nối tiếp thêm 5 viên pin AAA (tổng 8 viên, 12V) để bơm chạy mạnh hơn, đẩy đủ nước trong thời gian rất ngắn","Bỏ cảm biến hồng ngoại, thay bằng nút nhấn cơ khí để người dùng tự quyết định thời gian lấy nước mỗi lần"], k:1, e:"Mạch tạo trễ giữ bơm chạy một khoảng thời gian cố định rồi tự ngắt, giúp định lượng nước — một trong các hướng nâng cấp khi triển khai thực tế (cùng nguồn ổn định, van điện từ, vỏ chống nước)."},
  {q:"Loại cảm biến nào ít phụ thuộc vào màu sắc bề mặt và ánh sáng môi trường, có thể thay cảm biến hồng ngoại ở nơi nắng gắt?", a:["Cảm biến siêu âm (đo thời gian sóng siêu âm dội về)","Cảm biến ánh sáng (quang trở đo độ sáng xung quanh)","Cảm biến nhiệt độ (đo nhiệt độ không khí xung quanh)","Cảm biến độ ẩm (đo lượng hơi nước trong không khí)"], k:0, e:"Cảm biến siêu âm dựa vào sóng âm dội lại nên ít phụ thuộc màu sắc và ánh sáng; tuy nhiên loại thông dụng thường cần thêm mạch xử lí (vi điều khiển) để điều khiển rơ le."},
  {q:"Vì sao mô hình trong bài học không dùng trực tiếp để rửa tay sát khuẩn thực tế?", a:["Vì tia hồng ngoại của cảm biến chiếu liên tục ở khoảng cách 1–7cm trong thời gian dài có thể gây bỏng nhẹ và kích ứng da tay của người sử dụng","Vì mô hình làm từ vật liệu đơn giản, dùng nước sạch để minh họa nguyên lý tự động hóa, chưa có bình chứa kín và dung dịch sát khuẩn chuyên dụng","Vì điện áp hộp pin 4,5VDC truyền theo dòng nước chảy ra có thể gây giật điện nguy hiểm khi người dùng đưa tay ướt vào ngay dưới vòi nước","Vì máy bơm chìm mini chỉ bơm được dung dịch sát khuẩn đặc, hoàn toàn không bơm được nước sạch có độ nhớt thấp như nước máy thông thường"], k:1, e:"Mô hình chỉ minh họa nguyên lý tự động hóa; muốn dùng thực tế cần vỏ chống nước khép kín, nguồn ổn định và bình chứa dung dịch rửa tay chuyên dụng."}
];

const CARDS = [
  ["2 vấn đề xuyên suốt bài học", "Vấn đề 1 (Mục đích): máy rửa tay không chạm – đưa tay vào nước chảy, rút tay ra nước ngừng, tránh lây nhiễm chéo. Vấn đề 2 (Giải pháp): dùng mô đun cảm biến hồng ngoại tự thiết kế mạch điều khiển và mô hình an toàn, hiệu quả."],
  ["Cấu tạo mô đun cảm biến hồng ngoại", "Mắt phát (LED hồng ngoại), mắt thu (photodiode), mạch so sánh, đèn báo nguồn, đèn báo vật cản, biến trở chỉnh độ nhạy và 3 chân VCC – GND – OUT."],
  ["Tín hiệu chân OUT", "Có vật cản: tia phản xạ về mắt thu → OUT mức thấp (LOW ≈ 0V), đèn báo sáng. Không có vật cản: OUT mức cao (HIGH)."],
  ["Ảnh hưởng của bề mặt", "Bề mặt sáng (giấy trắng) phản xạ nhiều hồng ngoại → phát hiện ở xa; bề mặt tối (giấy đen) hấp thụ nhiều → phải đưa rất gần, có khi không phát hiện."],
  ["Sơ đồ khối mạch điều khiển", "Nguồn điện → Mô đun cảm biến hồng ngoại → Mô đun đóng – ngắt (Rơ le) → Đối tượng điều khiển (Bơm nước)."],
  ["Jumper H/L trên rơ le", "Chọn mức tín hiệu kích rơ le (H: kích mức cao; L: kích mức thấp). Với cảm biến xuất LOW khi có tay, cắm jumper ở L để đồng bộ."],
  ["Tiếp điểm COM – NO – NC", "NO (thường mở): đóng với COM khi rơ le được kích. NC (thường đóng): nối COM khi rơ le chưa kích, mở ra khi được kích."],
  ["Hai cách đấu bơm đúng nguyên lí", "Jumper L + COM–NO (phổ biến). Hoặc jumper H + COM–NC: vẫn đúng logic nhưng cuộn hút rơ le bị kích suốt khi không có tay nên tốn pin hơn."],
  ["Nguyên tắc an toàn bắt buộc", "Chỉ dùng pin 4,5V DC; chỉ lắp pin sau khi GV duyệt sơ đồ và kiểm tra chống chập cực; tách mạch điện khỏi nước; không để bơm chạy khô; an toàn dao rọc giấy, súng bắn keo."],
  ["Thử nghiệm và hoàn thiện", "Thử ít nhất 03 lần liên tiếp: đo khoảng cách nhận diện, kiểm tra đưa tay chảy – rút tay ngừng, độ kín nước; ghi trung thực vào Phần 4 và tự hiệu chỉnh."],
  ["Mở rộng: cảm biến khác", "Siêu âm: ít phụ thuộc màu và ánh sáng, thường cần mạch xử lí. Ánh sáng (quang trở): rẻ nhưng phụ thuộc mạnh ánh sáng môi trường. Hồng ngoại dễ nhiễu dưới nắng gắt."],
  ["Nâng cấp khi triển khai thực tế", "Nguồn ổn định (5VDC), van điện từ, mạch tạo trễ định lượng nước, vỏ chống nước khép kín."]
];


/* ====== TIỆN ÍCH & ĐỒNG BỘ THANH TIẾN ĐỘ ====== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const esc = s => String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const fmtScore = n => Number(n).toFixed(1).replace(".", ",");
const setHidden = (el, flag) => {
  if (!el) return;
  if (flag) el.setAttribute("hidden", "");
  else el.removeAttribute("hidden");
};
const onKeyActivate = (el, fn) => {
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(e); }
  });
};

/* ====== DỮ LIỆU TRÒ CHƠI (HĐ1, HĐ2) – từ khóa theo KHBD, gợi ý do nhóm biên soạn ====== */
const CROSS = [
  {w:"LÂY NHIỄM", c:"Hiện tượng mầm bệnh truyền từ người này sang người khác qua bề mặt dùng chung như tay vặn vòi nước."},
  {w:"KHÔNG CHẠM", c:"Yêu cầu của vòi rửa tay mới: bàn tay sạch … vào vòi khi mở và khóa nước."},
  {w:"TIẾT KIỆM", c:"Nước chỉ chảy khi đưa tay vào, rút tay ra là ngừng giúp … nước."},
  {w:"CẢM BIẾN", c:"Thiết bị nhận biết sự thay đổi của môi trường (vật cản, ánh sáng, nhiệt độ…) và chuyển thành tín hiệu điện."},
  {w:"HỒNG NGOẠI", c:"Loại tia không nhìn thấy được mà mắt phát của mô đun cảm biến vật cản chiếu ra để dò vật."},
  {w:"AN TOÀN", c:"Yêu cầu bắt buộc khi điện và nước ở gần nhau: chỉ dùng pin 4,5V, tách mạch điện khỏi nước để bảo đảm …"}
];
const CROSS_KEY = {w:"TỰ ĐỘNG", c:"Từ khóa chủ đề: máy rửa tay tự mở nước khi có tay và tự ngừng khi rút tay, không cần người điều khiển."};
const BINGO = [
  ["HỒNG NGOẠI","Loại bức xạ không nhìn thấy mà mắt phát của cảm biến chiếu ra để dò vật cản."],
  ["PHẢN XẠ","Hiện tượng tia hồng ngoại gặp bàn tay bị hắt ngược trở lại mắt thu."],
  ["BIẾN TRỞ","Linh kiện trên mô đun cảm biến dùng để chỉnh độ nhạy (khoảng cách phát hiện)."],
  ["RƠ LE","Công tắc điện từ dùng tín hiệu nhỏ từ cảm biến để đóng/ngắt mạch cấp điện cho bơm."],
  ["TIẾP ĐIỂM NO","Tiếp điểm thường mở: chỉ nối với COM khi cuộn hút rơ le được kích."],
  ["TIẾP ĐIỂM NC","Tiếp điểm thường đóng: nối với COM khi rơ le chưa kích, mở ra khi rơ le được kích."],
  ["BƠM CHÌM","Đối tượng điều khiển, bắt buộc đặt ngập trong nước, không được chạy khô."],
  ["NGUỒN 4,5V","Khối nguồn an toàn gồm 3 pin AAA mắc nối tiếp cấp điện cho toàn mạch."],
  ["NGĂN KHÔ","Khoang đặt mạch điện tách biệt khỏi nước để bảo đảm an toàn điện."]
];
const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "D").replace(/[^a-z0-9]/gi, "").toUpperCase();
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};

/* ====== THANH TIẾN ĐỘ ====== */
const Progress = {
  wireOk: store.get("ruatay_wire_ok", 0) === 1,
  bestQuiz: store.get("ruatay_best_quiz", null),
  crossSolved: 0, sheetParts: 0,
  refresh() {
    const set = (id, txt, done) => { const el = $(id); if (!el) return; el.textContent = txt; el.closest(".ps-item").classList.toggle("done", !!done); };
    set("#psCross", `${this.crossSolved} / ${CROSS.length} hàng`, this.crossSolved === CROSS.length);
    set("#psSheet", `${this.sheetParts} / 5 phần`, this.sheetParts === 5);
    const n = typeof Stations === "undefined" ? 0 : Stations.count();
    set("#psWire", `${n} / 3 trạm`, n === 3);
    if (this.bestQuiz) {
      const pct = Math.round(this.bestQuiz.s / this.bestQuiz.t * 100);
      set("#psQuiz", `Tốt nhất: ${this.bestQuiz.s}/${this.bestQuiz.t} (${pct}%)`, pct >= 80);
    } else set("#psQuiz", `Chưa làm (${QUIZ.length} câu)`, false);
  }
};

/* ====== GÓC GIÁO VIÊN: KHÓA MÃ ======
   Trang web tĩnh nên khóa này chỉ để giữ giao diện HS sạch trong giờ học,
   KHÔNG phải bảo mật: người rành kĩ thuật vẫn đọc được mã nguồn.
   Đổi mã: thay HASH bằng SHA-256 của chuỗi "ruatay-gv:" + mã mới (chữ thường). */
const GV = (function(){
  const HASH = "f5dcfd8b6d4f62038877d43d536f1010f0c5c81bee80447954546f6a3118dad6";
  const dlg = $("#gvDialog"), code = $("#gvCode"), err = $("#gvErr");
  const subs = [];
  const on = () => !document.body.classList.contains("mode-hs");
  const ss = { get(){ try { return sessionStorage.getItem("ruatay_gv") === "1"; } catch(e){ return false; } },
               set(v){ try { v ? sessionStorage.setItem("ruatay_gv", "1") : sessionStorage.removeItem("ruatay_gv"); } catch(e){} } };
  function apply(v){
    document.body.classList.toggle("mode-hs", !v);
    ss.set(v);
    const k = $(".gv-key"); k.textContent = v ? "🔓 Khóa" : "🔒 GV"; k.setAttribute("aria-label", v ? "Khóa Góc Giáo viên" : "Góc Giáo viên");
    subs.forEach(f => f(v));
  }
  async function sha(t){
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  }
  $$("[data-gv-toggle]").forEach(b => b.onclick = () => {
    if (on()) { apply(false); $("#tong-quan").scrollIntoView(); return; }
    code.value = ""; err.textContent = ""; dlg.showModal(); code.focus();
  });
  $("#gvCancel").onclick = () => dlg.close();
  $("#gvForm").onsubmit = async e => {
    e.preventDefault();
    if (!window.crypto || !crypto.subtle) { err.textContent = "Trình duyệt không hỗ trợ. Hãy mở web bằng địa chỉ https."; return; }
    if (await sha("ruatay-gv:" + code.value.trim().toLowerCase()) !== HASH) { err.textContent = "Mã chưa đúng. Hãy nhập lại."; code.select(); return; }
    dlg.close(); apply(true); $("#khu-gv").scrollIntoView({behavior: "smooth"});
  };
  return { on, onChange: f => subs.push(f), start: () => apply(ss.get()) };
})();

/* ====== 3 TRẠM TRẢI NGHIỆM: LÀM XONG MỚI MỞ KẾT LUẬN ====== */
const Stations = (function(){
  const KEY = "ruatay_stations_v1";
  const st = Object.assign({ log: [], obs: {} }, store.get(KEY, {}));
  let answers = {};
  const has = k => String(answers[k] || "").trim() !== "";
  const NAMES = { hand: "Bàn tay", white: "Giấy trắng", black: "Giấy đen" };
  const TODO = {
    1: () => [["hand", "white", "black"].every(v => st.log.some(r => r.v === v && r.on)), new Set(st.log.map(r => r.p)).size >= 2, has("p2_t1a") && has("p2_t1b")],
    2: () => [["H0", "H1", "L0", "L1"].every(k => k in st.obs), has("p2_t2a") && has("p2_t2b")],
    3: () => [Progress.wireOk, has("p2_t3a")]
  };
  const done = n => TODO[n]().every(Boolean);
  const count = () => [1, 2, 3].filter(done).length;
  const save = () => { store.set(KEY, st); refresh(); };
  function closeConcl(n){ setHidden($("#concl" + n), true); const b = $(`[data-concl="${n}"]`); b.setAttribute("aria-expanded", "false"); b.textContent = "Xem kết luận đối chiếu"; }
  function refresh(){
    const gv = GV.on();
    [1, 2, 3].forEach(n => {
      const t = TODO[n](), ok = t.every(Boolean);
      t.forEach((v, i) => $(`[data-todo="${n}.${i}"]`).classList.toggle("ok", !!v));
      const s = $(`[data-st-state="${n}"]`); s.textContent = ok ? "✔ Xong" : "Chưa xong"; s.classList.toggle("ok", ok);
      $(`[data-concl="${n}"]`).disabled = !ok && !gv;
      if (!ok && !gv) closeConcl(n);
    });
    $$("[data-need]").forEach(el => setHidden(el, !gv && ![1, 2, 3].slice(0, +el.dataset.need).every(done)));
    $$("[data-lock-note]").forEach(el => setHidden(el, gv || [1, 2, 3].slice(0, +el.dataset.lockNote).every(done)));
    $("#svLogBody").innerHTML = st.log.length ? st.log.map(r => `<tr><td>${NAMES[r.v]}</td><td>${r.p}%</td><td>${r.d.toFixed(1).replace(".", ",")} cm</td><td>${r.on ? "🟢 Sáng" : "⚪ Tắt"}</td></tr>`).join("")
      : `<tr><td colspan="4" class="empty">Chưa có lần đo nào</td></tr>`;
    $$("[data-obs]").forEach(td => { const v = st.obs[td.dataset.obs]; td.textContent = v == null ? "?" : v ? "💧 Chạy" : "Dừng"; td.className = v == null ? "" : v ? "run" : "stop"; });
    Progress.refresh();
  }
  $$("[data-concl]").forEach(b => b.onclick = () => {
    const n = b.dataset.concl, box = $("#concl" + n), open = box.hasAttribute("hidden");
    if (!open) return closeConcl(n);
    setHidden(box, false); b.setAttribute("aria-expanded", "true"); b.textContent = "Ẩn kết luận";
  });
  $("#svLogClear").onclick = () => { st.log = []; save(); };
  GV.onChange(refresh);
  return {
    count, refresh,
    log(r){ st.log.push(r); if (st.log.length > 12) st.log.shift(); save(); },
    observe(jumper, hand, pump){ const k = jumper + (hand ? 1 : 0), v = pump ? 1 : 0; if (st.obs[k] === v) return; st.obs[k] = v; save(); },
    setAnswers(d){ answers = d; refresh(); }
  };
})();

/* ====== IN A4 MỘT KHỐI NỘI DUNG ====== */
function printBlock(id){
  const el = document.getElementById(id);
  if (!el) return;
  const hidden = [];
  for (let n = el; n && n.tagName !== "MAIN" && n.parentElement; n = n.parentElement) {
    [...n.parentElement.children].forEach(c => { if (c !== n && !c.classList.contains("print-hide")) { c.classList.add("print-hide"); hidden.push(c); } });
  }
  document.body.classList.add("print-one");
  $$("textarea", el).forEach(t => { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; });
  let cleaned = false;
  const done = () => { if (cleaned) return; cleaned = true; hidden.forEach(c => c.classList.remove("print-hide")); document.body.classList.remove("print-one"); };
  window.addEventListener("afterprint", done, {once: true});
  window.print();
  setTimeout(done, 1000);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-print]");
  if (b) printBlock(b.dataset.print);
});

/* ====== NỘI DUNG KHBD: THÔNG TIN STEM, HỌC LIỆU, AN TOÀN ====== */
(function(){
  const lines = arr => arr.map(l => `<div>${esc(l)}</div>`).join("");
  const st = $("#stemTable tbody");
  if (st) st.innerHTML = KHBD.stem.map(r => `<tr><th style="width:24%">${esc(r[0].join(" "))}</th><td>${lines(r[1])}</td></tr>`).join("");
  const mat = KHBD.materials.map(r => `<tr><td style="text-align:center">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("");
  ["#khbdMatMain tbody", "#khbdMat tbody"].forEach(s => { const t = $(s); if (t) t.innerHTML = mat; });
  const sf = $("#safetyText");
  if (sf) sf.textContent = KHBD.safety.replace(/^Nguyên tắc an toàn bắt buộc:\s*/, "");
})();

/* ====== HĐ1: Ô CHỮ “MẬT MÃ KHÔNG CHẠM” ====== */
(function(){
  const box = $("#crossRows"); if (!box) return;
  const KEY = "ruatay_cross_v1";
  let solved = store.get(KEY, []), keyOk = store.get(KEY + "_key", false);
  const msg = $("#crossMsg");
  const cells = w => [...w.replace(/\s/g, "")];
  function render(){
    box.innerHTML = CROSS.map((r, i) => {
      const ok = solved.includes(i), letters = cells(r.w);
      return `<div class="cross-row ${ok ? "ok" : ""}">
        <span class="cr-n">${i + 1}</span>
        <div class="cr-main">
          <p class="cr-clue">${esc(r.c)} <small>(${letters.length} chữ cái)</small></p>
          <div class="cr-cells">${letters.map(ch => `<span>${ok ? ch : ""}</span>`).join("")}</div>
          ${ok ? "" : `<input type="text" data-i="${i}" autocomplete="off" aria-label="Đáp án hàng ${i + 1}" placeholder="Nhập đáp án hàng ${i + 1}…">`}
        </div></div>`;
    }).join("");
    $$("input", box).forEach(inp => inp.onkeydown = e => { if (e.key === "Enter") check(inp); });
    $$("input", box).forEach(inp => inp.onblur = () => { if (inp.value.trim()) check(inp, true); });
    Progress.crossSolved = solved.length; Progress.refresh();
    if (keyOk) { msg.className = "msg good"; msg.innerHTML = `🎉 Từ khóa chủ đề: <b>${CROSS_KEY.w}</b> — ${esc(CROSS_KEY.c.replace(/^Từ khóa chủ đề:\s*/, ""))}`; }
    else if (solved.length === CROSS.length) { msg.className = "msg good"; msg.textContent = "Đã giải đủ 6 hàng ngang! Hãy đoán từ khóa chủ đề."; }
    else { msg.className = "msg idle"; msg.textContent = solved.length ? `Đã giải ${solved.length}/6 hàng.` : "Chưa giải hàng nào."; }
  }
  function check(inp, quiet){
    const i = +inp.dataset.i;
    if (norm(inp.value) === norm(CROSS[i].w)) { solved = [...new Set([...solved, i])]; store.set(KEY, solved); render(); }
    else if (!quiet) { inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake"); msg.className = "msg warn"; msg.textContent = `Hàng ${i + 1} chưa đúng, thử lại nhé.`; }
  }
  $("#crossKeyBtn").onclick = () => {
    const v = $("#crossKey").value;
    if (norm(v) === norm(CROSS_KEY.w)) { keyOk = true; store.set(KEY + "_key", true); render(); }
    else { msg.className = "msg warn"; msg.textContent = "Từ khóa chưa đúng. Gợi ý: " + CROSS_KEY.c.replace(/^Từ khóa chủ đề:\s*/, ""); }
  };
  $("#crossKey").onkeydown = e => { if (e.key === "Enter") $("#crossKeyBtn").click(); };
  $("#crossReset").onclick = () => { solved = []; keyOk = false; store.set(KEY, []); store.set(KEY + "_key", false); $("#crossKey").value = ""; render(); };
  render();

  const vb = $("#vanDeBtn");
  if (vb) vb.onclick = () => {
    const body = $("#vanDeBody"), open = body.hidden;
    body.hidden = !open; vb.setAttribute("aria-expanded", open ? "true" : "false");
    vb.textContent = open ? "Ẩn kết luận" : "Hiện kết luận của GV (Bước 4)";
  };
})();

/* ====== TRẠM 1: THỬ NGHIỆM CẢM BIẾN (MÔ PHỎNG ĐỊNH TÍNH) ====== */
(function(){
  const D = $("#svD"); if (!D) return;
  const P = $("#svP"), obj = $("#svObj"), led = $("#svLed"), back = $("#svBack"), beam = $("#svBeam"), msg = $("#svMsg");
  const SURF = { hand:{k:.75, fill:"#f2c9a0", stroke:"#8a5a2b", n:"Bàn tay"}, white:{k:1, fill:"#ffffff", stroke:"#64748b", n:"Giấy trắng"}, black:{k:.22, fill:"#111827", stroke:"#111827", n:"Giấy đen"} };
  let surf = "hand", on = false;
  const X0 = 88, PXCM = 35; // 1 cm = 35 px trên hình
  $("#svTicks").innerHTML = Array.from({length: 13}, (_, i) => `<line x1="${X0 + i * PXCM}" y1="146" x2="${X0 + i * PXCM}" y2="154" stroke="#94a3b8"/><text x="${X0 + i * PXCM}" y="166" text-anchor="middle" class="svgt s">${i}</text>`).join("");
  const fmt = n => n.toFixed(1).replace(".", ",");
  function upd(){
    const d = +D.value, pot = +P.value;
    const dmax = (1.5 + pot / 100 * 5.5) * SURF[surf].k;   // tầm phát hiện tối đa (minh họa định tính)
    on = d <= dmax;
    const x = X0 + d * PXCM;
    obj.setAttribute("x", x); obj.setAttribute("fill", SURF[surf].fill); obj.setAttribute("stroke", SURF[surf].stroke);
    beam.setAttribute("x2", x); back.setAttribute("x1", x); back.setAttribute("opacity", on ? ".9" : "0");
    $("#svDist").setAttribute("x", x + 9); $("#svDist").textContent = fmt(d) + " cm";
    led.setAttribute("fill", on ? "#22c55e" : "#94a3b8");
    $("#svDv").textContent = fmt(d) + " cm"; $("#svPv").textContent = pot + "%";
    msg.className = "msg " + (on ? "good" : "idle");
    msg.innerHTML = `${SURF[surf].n}, cách ${fmt(d)} cm: đèn báo <b>${on ? "SÁNG" : "TẮT"}</b>`;
  }
  $$("#svSurface button").forEach(b => b.onclick = () => { $$("#svSurface button").forEach(x => x.classList.toggle("on", x === b)); surf = b.dataset.v; upd(); });
  $("#svLog").onclick = () => Stations.log({ v: surf, p: +P.value, d: +D.value, on });
  D.oninput = upd; P.oninput = upd; upd();
})();

/* ====== HĐ2: BINGO ====== */
(function(){
  const grid = $("#bingoGrid"); if (!grid) return;
  let cells, marked, pool, cur, done;
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function newGame(){
    cells = shuffle(BINGO.map(b => b[0])); marked = []; pool = shuffle(BINGO.slice()); cur = null; done = false;
    $("#bingoCall").textContent = "Chưa bốc định nghĩa nào."; $("#bingoCall").className = "bingo-call";
    render();
  }
  function render(){
    grid.innerHTML = cells.map((t, i) => `<button type="button" class="bg-cell ${marked.includes(i) ? "on" : ""}" data-i="${i}">${t}</button>`).join("");
    $$(".bg-cell", grid).forEach(b => b.onclick = () => pick(+b.dataset.i, b));
    $("#bingoStat").textContent = `Đã đánh dấu ${marked.length}/9 · còn ${pool.length} định nghĩa`;
  }
  function pick(i, btn){
    if (!cur || done) return;
    if (cells[i] === cur[0]) {
      marked.push(i); cur = null;
      $("#bingoCall").className = "bingo-call ok"; $("#bingoCall").textContent = "✔ Chính xác! Bốc định nghĩa tiếp theo.";
      render();
      const win = LINES.find(l => l.every(x => marked.includes(x)));
      if (win) {
        done = true;
        win.forEach(x => grid.children[x].classList.add("win"));
        $("#bingoCall").className = "bingo-call win";
        $("#bingoCall").innerHTML = `🎉 <b>BINGO!</b> Nhóm giải thích ý nghĩa công nghệ của các thuật ngữ <b>${win.map(x => cells[x]).join(", ")}</b> đối với Vấn đề 2.`;
      }
    } else {
      btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake");
    }
  }
  $("#bingoDraw").onclick = () => {
    if (done) return;
    if (cur) { $("#bingoCall").className = "bingo-call"; $("#bingoCall").innerHTML = `Hãy tìm ô đúng cho định nghĩa: <b>${esc(cur[1])}</b>`; return; }
    if (!pool.length) { $("#bingoCall").textContent = "Đã hết định nghĩa."; return; }
    cur = pool.pop();
    $("#bingoCall").className = "bingo-call"; $("#bingoCall").innerHTML = `📢 <b>${esc(cur[1])}</b>`;
    render();
  };
  $("#bingoNew").onclick = newGame;
  newGame();
})();

/* ====== PHIẾU HỌC TẬP STEM SỐ (PHỤ LỤC 3) ====== */
(function(){
  const sheet = $("#sheet"); if (!sheet) return;
  const KEY = "ruatay_sheet_v1";
  let data = store.get(KEY, {});
  const rows = (n, cols) => Array.from({length: n}, (_, i) => cols(i)).join("");
  $("#costBody").innerHTML = rows(6, i => `<tr><td><input data-f="c_n${i}" type="text"></td><td><input data-f="c_q${i}" type="number" min="0" step="1" inputmode="numeric"></td><td><input data-f="c_p${i}" type="number" min="0" step="500" inputmode="numeric"></td><td class="num" data-sum="${i}">0</td></tr>`);
  $("#planBody").innerHTML = rows(5, i => `<tr><td><b>${i + 1}.</b> <input data-f="k_c${i}" type="text"></td><td><input data-f="k_m${i}" type="text"></td><td><input data-f="k_t${i}" type="text"></td></tr>`);
  $("#testBody").innerHTML = rows(3, i => `<tr><td>Lần ${i + 1}</td><td><input data-f="t_d${i}" type="text" inputmode="decimal"></td><td><select data-f="t_ok${i}"><option value=""></option><option>Đạt</option><option>Chưa</option></select></td><td><input data-f="t_k${i}" type="text"></td><td><input data-f="t_a${i}" type="text"></td></tr>`);
  $("#selfBody").innerHTML = KHBD.self.map((r, i) => `<tr><td style="text-align:center">${esc(r[0])}</td><td>${esc(r[1])}</td>${[1,2,3].map(s => `<td class="star-c"><input type="radio" name="self${i}" data-f="s_${i}" value="${s}" aria-label="${s} sao"></td>`).join("")}</tr>`).join("");

  const fields = () => $$("[data-f]", sheet);
  function load(){
    fields().forEach(el => {
      const v = data[el.dataset.f];
      if (el.type === "radio") el.checked = v === el.value;
      else if (v != null) el.value = v;
    });
  }
  // Ô trả lời ngay tại trạm và ô trong phiếu là một: gõ ở đâu cũng cập nhật cả hai
  function mirror(){
    $$("[data-q]").forEach(el => { const v = data[el.dataset.q] || ""; if (el.value !== v) el.value = v; });
    Stations.setAnswers(data);
  }
  $$("[data-q]").forEach(el => el.addEventListener("input", () => {
    const f = $(`[data-f="${el.dataset.q}"]`, sheet); f.value = el.value;
    f.dispatchEvent(new Event("input", { bubbles: true }));
  }));
  const fmtVnd = n => n.toLocaleString("vi-VN");
  function calcCost(){
    let tot = 0;
    for (let i = 0; i < 6; i++) {
      const q = parseFloat(data["c_q" + i]) || 0, p = parseFloat(data["c_p" + i]) || 0, s = q * p;
      tot += s; const td = $(`[data-sum="${i}"]`, sheet); if (td) td.textContent = fmtVnd(s);
    }
    $("#costTotal").textContent = fmtVnd(tot) + " đ";
  }
  const PARTS = {
    1: ["p1_v1","p1_v2","p1_yc"],
    2: ["p2_t1a","p2_t1b","p2_t2a","p2_t2b","p2_t3a","p2_d1","p2_d2","p2_d3","p2_kl","p2_b1","p2_b2","p2_b3","p2_rl"],
    3: ["p3_pa1","p3_pa2","p3_opt","p3_ct","p3_kq","k_c0"],
    4: ["t_d0","t_d1","t_d2","t_ok0","t_ok1","t_ok2"],
    5: ["p5_kt","p5_v1","p5_v2","p5_mr","s_0","s_1","s_2","s_3","s_4"]
  };
  function count(){
    const has = k => data[k] != null && String(data[k]).trim() !== "";
    const n = Object.values(PARTS).filter(keys => keys.every(has)).length;
    Progress.sheetParts = n; Progress.refresh();
    const filled = Object.values(data).filter(v => String(v).trim() !== "").length;
    $("#sheetSaved").textContent = filled ? `✔ Đã tự lưu ${filled} ô trên máy này · hoàn thành ${n}/5 phần` : "Phiếu trống.";
    $$("#sheetTabs button").forEach(b => b.classList.toggle("done", PARTS[b.dataset.p].every(has)));
  }
  sheet.addEventListener("input", e => {
    const f = e.target.dataset && e.target.dataset.f; if (!f) return;
    data[f] = e.target.type === "radio" ? e.target.value : e.target.value;
    store.set(KEY, data); calcCost(); count(); mirror();
  });
  $$("input[type=radio][data-f], select[data-f]", sheet).forEach(el => el.addEventListener("change", () => {
    data[el.dataset.f] = el.value; store.set(KEY, data); count();
  }));

  let cur = 1;
  function show(p){
    cur = p;
    $$("#sheetTabs button").forEach(b => b.classList.toggle("on", +b.dataset.p === p));
    $$(".sheet-part", sheet).forEach(d => d.classList.toggle("on", +d.dataset.part === p));
    $("#sheetPrev").disabled = p === 1; $("#sheetNext").disabled = p === 5;
  }
  $$("#sheetTabs button").forEach(b => b.onclick = () => show(+b.dataset.p));
  $("#sheetPrev").onclick = () => show(Math.max(1, cur - 1));
  $("#sheetNext").onclick = () => show(Math.min(5, cur + 1));
  $$("[data-sheet-tab]").forEach(a => a.addEventListener("click", () => show(+a.dataset.sheetTab)));
  $("#sheetClear").onclick = () => {
    if (!confirm("Xóa toàn bộ nội dung phiếu học tập đã nhập trên máy này?")) return;
    data = {}; store.set(KEY, data);
    fields().forEach(el => { if (el.type === "radio") el.checked = false; else el.value = ""; });
    calcCost(); count(); mirror();
  };
  $("#blkCheck").onclick = () => {
    const a = [data.p2_b1, data.p2_b2, data.p2_b3].map(v => norm(v || ""));
    const ok = [/CAMBIEN/.test(a[0]), /(ROLE|RELAY|DONGNGAT)/.test(a[1]), /(BOM|DOITUONG|TAI)/.test(a[2])];
    const m = $("#blkMsg"); m.hidden = false;
    m.className = "msg no-print " + (ok.every(Boolean) ? "good" : "warn");
    m.innerHTML = ok.every(Boolean) ? "✔ Đúng: Nguồn → Mô đun cảm biến hồng ngoại → Mô đun đóng – ngắt (rơ le) → Đối tượng điều khiển (bơm nước)."
      : `Chưa đúng ở khối ${ok.map((v, i) => v ? null : i + 1).filter(Boolean).join(", ")}. Gợi ý: khối nào phát hiện tay, khối nào đóng – ngắt, khối nào là đối tượng được điều khiển?`;
  };
  load(); calcCost(); count(); show(1); mirror();
})();

/* ====== HĐ4: ĐỒNG HỒ TRÌNH BÀY 05 PHÚT ====== */
(function(){
  const v = $("#timerV"); if (!v) return;
  let left = 300, t = null;
  const draw = () => { v.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`; v.classList.toggle("warn", left <= 60); v.classList.toggle("end", left === 0); };
  $("#timerGo").onclick = () => {
    if (t) { clearInterval(t); t = null; $("#timerGo").textContent = "▶ Tiếp tục"; return; }
    if (left === 0) left = 300;
    t = setInterval(() => { left = Math.max(0, left - 1); draw(); if (!left) { clearInterval(t); t = null; $("#timerGo").textContent = "▶ Bắt đầu"; } }, 1000);
    $("#timerGo").textContent = "⏸ Tạm dừng";
  };
  $("#timerReset").onclick = () => { clearInterval(t); t = null; left = 300; $("#timerGo").textContent = "▶ Bắt đầu"; draw(); };
  draw();
})();

/* ====== HĐ4: PHIẾU ĐÁNH GIÁ CHÉO DẠNG SAO (PHỤ LỤC 1.1) ====== */
(function(){
  const body = $("#ceBody"); if (!body) return;
  const KEY = "ruatay_cross_eval_v1";
  let all = store.get(KEY, {});
  const from = $("#ceFrom"), to = $("#ceTo");
  from.innerHTML = [1,2,3,4,5,6].map(n => `<option value="${n}">Nhóm ${n}</option>`).join("");
  body.innerHTML = KHBD.cross.map((r, i) => `<tr><td style="text-align:center">${esc(r[0])}</td><td>${esc(r[1])}</td>${[1,2,3].map(s => `<td class="star-c"><input type="radio" name="ce${i}" value="${s}" aria-label="${s} sao"></td>`).join("")}</tr>`).join("");
  const target = n => n % 6 + 1;
  function load(){
    const g = from.value, d = all[g] || {};
    to.value = `Nhóm ${target(+g)}`;
    KHBD.cross.forEach((_, i) => $$(`input[name=ce${i}]`, body).forEach(r => r.checked = String(d["s" + i]) === r.value));
    $("#ceGood").value = d.good || ""; $("#ceImprove").value = d.imp || ""; $("#ceClass").value = d.cls || "";
    sum();
  }
  function save(){
    const g = from.value, d = { good: $("#ceGood").value, imp: $("#ceImprove").value, cls: $("#ceClass").value };
    KHBD.cross.forEach((_, i) => { const r = $(`input[name=ce${i}]:checked`, body); if (r) d["s" + i] = +r.value; });
    all[g] = d; store.set(KEY, all); sum();
  }
  function sum(){
    const d = all[from.value] || {}, vals = KHBD.cross.map((_, i) => d["s" + i]).filter(Boolean);
    $("#ceSum").textContent = vals.length ? `Đã chấm ${vals.length}/6 tiêu chí · tổng ${vals.reduce((a, b) => a + b, 0)}/18 sao.` : "Chưa chấm tiêu chí nào.";
  }
  from.onchange = load;
  ["#ceGood", "#ceImprove", "#ceClass"].forEach(s => $(s).oninput = save);
  body.onchange = save;
  load();
})();

/* ====== HĐ4: BẢNG CHẤM ĐIỂM GV 3–5–2 (PHỤ LỤC 1.2) ====== */
(function(){
  const body = $("#gsBody"); if (!body) return;
  const KEY = "ruatay_gv_score_v1";
  let all = store.get(KEY, {});
  const grp = $("#gsGroup");
  grp.innerHTML = [1,2,3,4,5,6].map(n => `<option value="${n}">Nhóm ${n}</option>`).join("");
  const R = KHBD.gvRubric, max = r => parseFloat(r[3].replace(",", "."));
  const LV = [["", "— chọn —"], ["1", "Đạt đầy đủ (100%)"], ["0.75", "Đạt một phần (75%)"], ["0.5", "Đạt một phần (50%)"], ["0", "Không có / vi phạm an toàn (0)"]];
  body.innerHTML = R.map((r, i) => {
    const first = i === 0 || R[i - 1][0] !== r[0], span = R.filter(x => x[0] === r[0]).length;
    return `<tr>${first ? `<th rowspan="${span}">${esc(r[0])}</th>` : ""}<td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="num">${esc(r[3])}</td>
      <td><select data-i="${i}" aria-label="Mức đạt ${esc(r[1])}">${LV.map(l => `<option value="${l[0]}">${l[1]}</option>`).join("")}</select></td><td class="num" data-sc="${i}">–</td></tr>`;
  }).join("");
  $("#gsRule").textContent = KHBD.gvRule;
  const f1 = n => n.toFixed(2).replace(/0$/, "").replace(".", ",");
  function calc(g){
    const d = all[g] || {};
    let tot = 0, n = 0;
    R.forEach((r, i) => { if (d[i] !== undefined && d[i] !== "") { tot += max(r) * d[i]; n++; } });
    return { tot, n };
  }
  function load(){
    const d = all[grp.value] || {};
    $$("select", body).forEach(s => { s.value = d[s.dataset.i] != null ? String(d[s.dataset.i]) : ""; });
    upd();
  }
  function upd(){
    const d = all[grp.value] || {};
    R.forEach((r, i) => { const c = $(`[data-sc="${i}"]`, body); c.textContent = d[i] !== undefined && d[i] !== "" ? f1(max(r) * d[i]) : "–"; });
    const { tot } = calc(grp.value);
    $("#gsTotal").textContent = f1(tot);
    $("#gsSum").innerHTML = `<tr>${[1,2,3,4,5,6].map(g => `<th>Nhóm ${g}</th>`).join("")}</tr><tr>${[1,2,3,4,5,6].map(g => { const c = calc(g); return `<td>${c.n ? f1(c.tot) + (c.n < R.length ? ` <small>(${c.n}/${R.length})</small>` : "") : "–"}</td>`; }).join("")}</tr>`;
  }
  body.onchange = e => {
    const s = e.target; if (!s.dataset.i) return;
    const d = all[grp.value] = all[grp.value] || {};
    if (s.value === "") delete d[s.dataset.i]; else d[s.dataset.i] = parseFloat(s.value);
    store.set(KEY, all); upd();
  };
  grp.onchange = load;
  load();
})();

/* ====== HỒ SƠ KHBD (DÀNH CHO GV) ====== */
(function(){
  const info = $("#infoTable tbody"); if (!info) return;
  const I = KHBD.info;
  info.innerHTML = [["Vị trí", I.bai], ["Thời gian thực hiện", I.time], ["Đối tượng", I.doi_tuong], ["Tổ chức", I.to_chuc], ["Học phần", I.mon], ["Giảng viên hướng dẫn", I.gvhd], ["Đơn vị thực hiện", I.nhom]]
    .map(r => `<tr><th style="width:30%">${r[0]}</th><td>${esc(r[1])}</td></tr>`).join("");
  const li = (title, arr) => `<h4 class="tbl-sub">${title}</h4><ul class="ticks">${arr.map(x => { const m = x.match(/^([^:]{2,40}):\s*(.*)$/); return `<li>${m ? `<b>${esc(m[1])}:</b> ${esc(m[2])}` : esc(x)}</li>`; }).join("")}</ul>`;
  $("#objBox").innerHTML = li("Yêu cầu cần đạt (CTGDPT 2018 – TT 32/2018)", KHBD.yccd) + li("Phẩm chất", KHBD.pc) + li("Năng lực chung", KHBD.nlc) + li("Năng lực công nghệ", KHBD.nlcn);
  // Tiến trình 6E: gộp các dòng phụ (dòng thứ 2 của mỗi hoạt động chỉ ghi giai đoạn 6E hoặc tiêu đề phụ)
  const prog = []; KHBD.progress.forEach(r => {
    if (!r[0] && prog.length) { const p = prog[prog.length - 1]; if (r[2]) p[2] += " · " + r[2]; if (r[1]) p[1] += " " + r[1]; }
    else prog.push(r.slice());
  });
  $("#progTable tbody").innerHTML = prog.map(r => `<tr><td style="text-align:center">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td></tr>`).join("");

  const ACTS = [
    { t: "HĐ1. Xác định vấn đề", m: 0, tables: [0] },
    { t: "HĐ2. Khám phá kiến thức nền", m: 1, tables: [1] },
    { t: "HĐ3. Giải quyết vấn đề", m: 2, tables: [2, 3, 4], sub: ["4.3.1. Thảo luận nhiều giải pháp, tự tính toán, lập kế hoạch và thiết kế trên A4 (30 phút, Tiết 2)", "4.3.2. Tự thi công mô hình và hệ thống dẫn nước (15 phút, Tiết 2)", "4.3.3. Tự lắp ráp mạch điện, thử nghiệm và hoàn thiện sản phẩm (45 phút, Tiết 3)"] },
    { t: "HĐ4. Vận dụng, chia sẻ, đánh giá", m: 3, tables: [5] }
  ];
  const cellHtml = lines => lines.map(l => /^Bước \d/.test(l) ? `<p class="step-h">${esc(l)}</p>` : `<p>${esc(l)}</p>`).join("");
  const tbl = rows => `<div class="table-wrap"><table class="act-tbl"><thead><tr><th>Hoạt động của giáo viên</th><th>Hoạt động của học sinh</th></tr></thead><tbody>${rows.map(r => `<tr><td>${cellHtml(r[0])}</td><td>${cellHtml(r[1])}</td></tr>`).join("")}</tbody></table></div>`;
  const tabs = $("#actTabs"), view = $("#actView");
  tabs.innerHTML = ACTS.map((a, i) => `<button data-i="${i}">${a.t}</button>`).join("");
  function show(i){
    $$("button", tabs).forEach(b => b.classList.toggle("on", +b.dataset.i === i));
    const a = ACTS[i], M = KHBD.actsMeta[a.m];
    view.innerHTML = `<div class="card act-card">
      <p class="note">${esc(M.time)}</p>
      <p><b>a) Mục tiêu:</b> ${esc(M.a)}</p>
      <p><b>b) Nội dung:</b> ${M.b ? esc(M.b) : ""}</p>${(M.stages || []).map(s => `<p class="indent">${esc(s)}</p>`).join("")}
      <p><b>c) Sản phẩm:</b> ${esc(M.c)}</p>
      <p><b>d) Tổ chức thực hiện:</b> ${esc(M.d)}</p>
      ${a.tables.map((t, k) => (a.sub ? `<h4 class="tbl-sub">${esc(a.sub[k])}</h4>` : "") + tbl(KHBD.acts[t])).join("")}
    </div>`;
  }
  $$("button", tabs).forEach(b => b.onclick = () => show(+b.dataset.i));
  show(0);
  $("#p2Note").textContent = KHBD.p2note;
  $("#abbrBox").innerHTML = KHBD.abbr.map(x => `<p class="note">${esc(x)}</p>`).join("");
  $("#refsList").innerHTML = KHBD.refs.map(r => `<li>${esc(r.replace(/^\[\d+\]\s*/, ""))}</li>`).join("");
  $("#srcList").innerHTML = REFS.slice(0, 7).map(r => `<li>${r}</li>`).join("");
  const tg = $("#toGuideWiring");
  if (tg) tg.addEventListener("click", () => { const b = $('#wireModeBar button[data-wm="guide"]'); if (b) b.click(); });
})();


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
    txt.textContent = on ? "Tay chắn vùng 3–6cm → OUT xuống LOW (~0V) → relay đóng COM–NO → bơm hút nước từ cốc sau chảy ra vòi vào khay trước."
                         : "Chưa có vật cản trước cảm biến → OUT mức cao → relay ngắt → bơm đứng yên.";
    $$(".flow li").forEach(li => li.classList.toggle("on", on));
  };
})();

/* ====== HÌNH 1 & BẢNG 4 VẬT LIỆU – DỤNG CỤ ====== */
(function(){
  const box = $("#parts");
  // HS chỉ thấy ảnh và mô tả không lộ cách lắp; GV (đã mở khóa) thấy đầy đủ
  const visible = () => PARTS.filter(p => !p.gv || GV.on());
  const gallery = () => visible().map(p => ({
    src: `assets/${p.img}`,
    alt: p.n,
    cap: `<b>${p.n}</b> <small>(Nguồn: ${p.ref})</small> — ${p.spec} · ${GV.on() && p.g || p.d}`
  }));
  box.innerHTML = PARTS.map((p,i) => `
    <article class="part${p.gv ? " gv-only" : ""}" data-c="${p.c}" data-i="${i}" ${p.photo ? 'data-photo="1"' : ""} tabindex="0" role="button" aria-expanded="false">
      <div class="part-img-wrap">
        <img src="assets/${p.img}" alt="${p.n}" loading="lazy">
        <button type="button" class="zoom-icon" data-zi="${i}" aria-label="Phóng to ảnh ${p.n}" title="Phóng to ảnh">🔍</button>
      </div>
      <div class="body">
        <span class="tag">${p.c==="dien" ? "Linh kiện điện" : "Vật liệu & dụng cụ"}</span><span class="part-src">Nguồn: ${p.ref}</span>
        <h4>${p.n}</h4>
        <p class="spec">${p.spec}</p>
        <div class="more">${p.d}${p.g ? `<span class="gv-only"><br><b>GV:</b> ${p.g}</span>` : ""}${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">Tham khảo thông số ${p.ref} (Thế Giới IC) ↗</a>` : ""}</div>
      </div>
    </article>`).join("");
  $$(".zoom-icon", box).forEach(zb => {
    zb.onclick = e => { e.stopPropagation(); Lightbox.open(gallery(), visible().indexOf(PARTS[+zb.dataset.zi]), zb); };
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

  const mt = $("#matTable tbody");
  if (mt) {
    mt.innerHTML = MATERIALS_20.map(r => `<tr><td style="text-align:center">${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td style="text-align:center">${r[3]}</td><td style="text-align:center">${r[4]}</td></tr>`).join("");
  }
})();

/* ====== SƠ ĐỒ MẠCH ĐIỆN (HÌNH 3) & PHÒNG THỰC HÀNH TỰ ĐẤU DÂY ẢO ====== */
(function(){
  const svg = $("#wiring"), list = $("#wireList"), info = $("#wireInfo");
  $$(".wire", svg).forEach(w => w.style.setProperty("--c", w.dataset.c));
  list.innerHTML = WIRES.map(w => `<li data-id="${w.id}" tabindex="0" role="button"><span class="sw" style="background:${w.c}"></span>${w.t}</li>`).join("");
  const clearGuide = () => { $$(".wire", svg).forEach(x => x.classList.remove("on")); svg.classList.remove("dim"); $$("li", list).forEach(x => x.classList.remove("on")); };
  const pickGuide = id => {
    clearGuide();
    const w = WIRES.find(x => x.id === id);
    $("#" + id, svg).classList.add("on"); svg.classList.add("dim");
    $(`li[data-id="${id}"]`, list).classList.add("on");
    info.innerHTML = `<b>${w.t}</b><br>${w.d}`;
  };
  $$("li", list).forEach(li => {
    li.onmouseenter = () => pickGuide(li.dataset.id);
    li.onclick = () => pickGuide(li.dataset.id);
    li.onfocus = () => pickGuide(li.dataset.id);
    onKeyActivate(li, () => pickGuide(li.dataset.id));
  });
  $$(".wire", svg).forEach(g => g.onmouseenter = () => pickGuide(g.id));

  /* --- Chế độ Tự đấu dây thực hành ảo --- */
  const PINS = [
    {id:"bat_p", n:"Pin (+)", x:190, y:60, role:"pos"},
    {id:"bat_n", n:"Pin (−)", x:190, y:120, role:"neg"},
    {id:"bus_p", n:"Cút nối 1", x:345, y:60, role:"bus"},
    {id:"bus_n", n:"Cút nối 2", x:345, y:120, role:"bus"},
    {id:"vcc",   n:"VCC cảm biến", x:240, y:330, role:"pos"},
    {id:"gnd",   n:"GND cảm biến", x:310, y:330, role:"neg"},
    {id:"out",   n:"OUT cảm biến", x:400, y:330, role:"sig"},
    {id:"dcp",   n:"DC+ relay", x:580, y:330, role:"pos"},
    {id:"dcn",   n:"DC− relay", x:650, y:330, role:"neg"},
    {id:"rin",   n:"IN relay", x:725, y:330, role:"sig"},
    {id:"com",   n:"COM relay", x:820, y:365, role:"pos"},
    {id:"no",    n:"NO relay", x:820, y:410, role:"load"},
    {id:"nc",    n:"NC relay", x:820, y:450, role:"nc"},
    {id:"pmp_p", n:"Bơm (+)", x:870, y:480, role:"load"},
    {id:"pmp_n", n:"Bơm (−)", x:930, y:480, role:"neg"}
  ];
  const CANONICAL_HINTS = [
    ["bat_p","bus_p"], ["bat_n","bus_n"],
    ["bus_p","vcc"], ["bus_n","gnd"], ["out","rin"],
    ["bus_p","dcp"], ["bus_n","dcn"],
    ["bus_p","com"], ["no","pmp_p"], ["bus_n","pmp_n"]
  ];
  const pinMap = Object.fromEntries(PINS.map(p => [p.id, p]));
  const pinsLayer = $("#pracPins"), uwLayer = $("#userWires"), uwList = $("#userWireList"), fb = $("#pracFeedback");
  let selPin = null, conns = [], jumperPos = "H", tries = 0;

  pinsLayer.innerHTML = PINS.map(p => `
    <g class="p-pin" data-pid="${p.id}" tabindex="0" role="button" aria-label="Chân ${p.n}">
      <circle class="hit" cx="${p.x}" cy="${p.y}" r="19"/>
      <circle class="dot" cx="${p.x}" cy="${p.y}" r="8.5"/>
    </g>`).join("");

  // Lưới điện: gộp các chân nối thông nhau (Union-Find)
  function nets(extra) {
    const parent = Object.fromEntries(PINS.map(p => [p.id, p.id]));
    const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));
    [...conns, ...(extra || [])].forEach(([a, b]) => { parent[find(a)] = find(b); });
    return (a, b) => find(a) === find(b);
  }
  function wireColor(a, same) {
    return same(a, "bat_p") ? "#d32f2f" : same(a, "bat_n") ? "#1e293b" : "#16a34a";
  }
  // Đi dây vuông góc: mỗi dây có làn riêng để không chạy đè qua chân khác
  function routePoints(p1, p2, idx) {
    const kind = p => p.id.startsWith("bat_") ? "bat" : p.id.startsWith("bus_") ? "bus" : p.x === 820 ? "right" : p.y === 480 ? "pump" : "top";
    const rank = { bat: 0, bus: 1, top: 2, right: 3, pump: 4 };
    let a = p1, b = p2;
    if (rank[kind(a)] > rank[kind(b)]) [a, b] = [b, a];
    const ka = kind(a), kb = kind(b), lane = 304 - (idx % 7) * 11, rx = 832 + (idx % 4) * 8, bx = a.x + 14 + (idx % 4) * 7;
    let mid;
    if (ka === "bat" && kb === "bat") mid = [[bx, a.y], [bx, b.y]];
    else if (ka === "bat" && kb === "bus") mid = a.y === b.y ? [] : [[bx + 60, a.y], [bx + 60, b.y]];
    else if (ka === "bus" && kb === "bus") mid = [[a.x - 20, a.y], [a.x - 20, b.y]];
    else if (ka === "bus") mid = kb === "right" ? [[rx, a.y], [rx, b.y]] : [[b.x, a.y]];
    else if (ka === "right" && kb === "right") mid = [[rx, a.y], [rx, b.y]];
    else if (ka === "right") mid = [[b.x, a.y]];
    else if (ka === "pump") mid = [[a.x, 464], [b.x, 464]];
    else {
      const start = ka === "bat" ? [[bx, a.y], [bx, lane]] : [[a.x, lane]];
      mid = kb === "right" ? [...start, [rx, lane], [rx, b.y]] : [...start, [b.x, lane]];
    }
    return [[a.x, a.y], ...mid, [b.x, b.y]].map(p => p.join(",")).join(" ");
  }

  function setFb(html, cls="idle") {
    fb.className = "msg mt-sm " + cls;
    fb.innerHTML = html;
  }

  function renderPractice() {
    const same = nets();
    $$(".p-pin", pinsLayer).forEach(g => g.classList.toggle("sel", g.dataset.pid === selPin));
    uwLayer.innerHTML = conns.map(([a, b], i) => {
      const col = wireColor(a, same);
      const pts = routePoints(pinMap[a], pinMap[b], i);
      return `<g class="u-wire" data-wi="${i}"><title>Nhấn để gỡ dây: ${pinMap[a].n} ↔ ${pinMap[b].n}</title><polyline points="${pts}" stroke="${col}"/></g>`;
    }).join("");
    $$(".u-wire", uwLayer).forEach(g => g.onclick = () => {
      conns.splice(+g.dataset.wi, 1);
      changed();
      setFb("Đã gỡ 1 dây.");
    });

    if (!conns.length) {
      uwList.innerHTML = `<li class="empty">Chưa có dây nào</li>`;
    } else {
      uwList.innerHTML = conns.map(([a, b], i) => `
        <li><span><span class="sw" style="display:inline-block;width:10px;height:10px;margin-right:6px;background:${wireColor(a, same)}"></span><b>${pinMap[a].n}</b> ↔ <b>${pinMap[b].n}</b></span>
        <button type="button" class="uw-del" data-di="${i}">✕ Gỡ</button></li>`).join("");
      $$(".uw-del", uwList).forEach(btn => btn.onclick = () => {
        conns.splice(+btn.dataset.di, 1);
        changed();
      });
    }
    $("#pracWireCnt").textContent = conns.length;
    $("#pracJumperLbl").textContent = `Jumper: ${jumperPos} (Nhấn để đổi)`;
    $("#pracJumperBtn rect").setAttribute("fill", jumperPos === "L" ? "#1f3864" : "#b91c1c");
  }

  function onPinPick(pid) {
    if (!selPin) {
      selPin = pid;
      renderPractice();
      setFb(`Đang chọn <b>${pinMap[pid].n}</b>. Nhấn chân thứ hai để nối.`);
      return;
    }
    if (selPin === pid) {
      selPin = null;
      renderPractice();
      setFb("Đã bỏ chọn.");
      return;
    }
    const pair = [selPin, pid];
    const exists = conns.some(([a, b]) => (a === pair[0] && b === pair[1]) || (a === pair[1] && b === pair[0]));
    selPin = null;
    if (!exists) { conns.push(pair); changed(); } else renderPractice();
    setFb(exists ? "Hai chân này đã có dây nối rồi." : `Đã nối <b>${pinMap[pair[0]].n} ↔ ${pinMap[pair[1]].n}</b>.`);
  }

  $$(".p-pin", pinsLayer).forEach(g => {
    g.onclick = () => onPinPick(g.dataset.pid);
    onKeyActivate(g, () => onPinPick(g.dataset.pid));
  });
  [$("#pracBus rect:first-of-type"), $("#pracBus rect:last-of-type")].forEach((r, idx) => {
    if (r) { r.style.cursor = "pointer"; r.onclick = () => onPinPick(idx === 0 ? "bus_p" : "bus_n"); }
  });
  const jBtn = $("#pracJumperBtn");
  if (jBtn) {
    const toggleJ = () => { jumperPos = jumperPos === "L" ? "H" : "L"; changed(); setFb(`Đã gạt jumper sang <b>${jumperPos}</b>.`); };
    jBtn.onclick = toggleJ;
    onKeyActivate(jBtn, toggleJ);
  }

  /* Thử mạch bằng cách mô phỏng theo nguyên lí, không so với sơ đồ mẫu.
     Với mỗi trường hợp (có tay / không tay) xét cả hai vị trí tiếp điểm rơ le rồi tìm trạng thái ổn định. */
  function simulate() {
    const contact = on => [["com", on ? "no" : "nc"]];
    const short = same => same("bat_p", "bat_n");
    // Ngược cực hoặc chân tín hiệu chạm nguồn: hỏng mô đun
    const damage = same => ["vcc", "dcp"].some(p => same(p, "bat_n")) || ["gnd", "dcn"].some(p => same(p, "bat_p")) || ["out", "rin"].some(p => same(p, "bat_p") || same(p, "bat_n"));
    const energised = (same, hand) => {
      if (!(same("dcp", "bat_p") && same("dcn", "bat_n"))) return false;                          // rơ le chưa có nguồn
      if (!(same("vcc", "bat_p") && same("gnd", "bat_n") && same("out", "rin"))) return false;    // chưa có tín hiệu
      return jumperPos === "L" ? hand : !hand;                                                     // có tay: OUT mức thấp
    };
    const off = nets(contact(false)), on = nets(contact(true));
    const reachOn = [true, false].some(h => energised(off, h));
    if (short(off) || (reachOn && short(on))) return { v: "short" };
    if (damage(off) || (reachOn && damage(on))) return { v: "fail", damage: true };
    const run = {};
    for (const hand of [true, false]) {
      const states = [[false, off], [true, on]].filter(([r, same]) => energised(same, hand) === r);
      const pumps = states.map(([, same]) => same("pmp_p", "bat_p") && same("pmp_n", "bat_n"));
      run[hand] = pumps.length === 0 ? "chập chờn" : pumps.every(p => p === pumps[0]) ? pumps[0] : "không ổn định";
    }
    return { v: run[true] === true && run[false] === false ? "pass" : "fail", run };
  }

  // Chẩn đoán chi tiết: chỉ hiện ở Góc Giáo viên
  function diagnose(r) {
    const same = nets();
    if (r.v === "short") return same("bat_p", "bat_n") ? "Cực (+) và cực (−) của pin đang nối thông nhau." : "Cực (+) và (−) bị nối thông qua tiếp điểm rơ le (COM–NC lúc nghỉ hoặc COM–NO lúc hút).";
    if (r.damage) return "Mô đun bị cấp ngược cực, hoặc chân tín hiệu OUT/IN chạm đường nguồn. Có thể làm hỏng mô đun.";
    const viaNO = same("no", "pmp_p") || same("no", "pmp_n"), txt = x => x === true ? "chạy" : x === false ? "dừng" : x;
    if (r.v === "pass") return `Đúng nguyên lí: có tay bơm chạy, không tay bơm dừng. Bơm qua COM–${viaNO ? "NO" : "NC"}, jumper ${jumperPos}.` + (viaNO ? "" : " Cách này làm rơ le hút suốt khi không có tay nên tốn pin hơn; cần thử trên mô đun thật xem mức cao của chân OUT có đủ kích rơ le không.");
    const miss = [
      [same("bat_p", "vcc") && same("bat_n", "gnd"), "cảm biến chưa đủ nguồn (VCC, GND)"],
      [same("bat_p", "dcp") && same("bat_n", "dcn"), "rơ le chưa đủ nguồn (DC+, DC−)"],
      [same("out", "rin"), "chưa nối OUT cảm biến với IN rơ le"],
      [!(same("pmp_p", "bat_p") && same("pmp_n", "bat_n")), "bơm nối thẳng vào pin, không qua rơ le"],
      [!same("no", "nc"), "NO và NC bị nối tắt"],
      [["no", "nc", "com"].some(p => same(p, "pmp_p") || same(p, "pmp_n")), "bơm chưa đi qua tiếp điểm rơ le"]
    ].filter(c => !c[0]).map(c => c[1]);
    return `Có tay: bơm ${txt(r.run[true])}. Không tay: bơm ${txt(r.run[false])}. ` + (miss.length ? "Kiểm tra: " + miss.join("; ") + "." : r.run[true] === false && r.run[false] === true ? "Mạch chạy ngược logic: xem lại jumper hoặc tiếp điểm NO/NC." : "Kiểm tra đường điện của bơm và cổng COM.");
  }

  const VERDICT = {
    idle:  ["idle", "Chưa thử", "Nối dây xong thì bấm thử mạch"],
    pass:  ["pass", "✅ ĐẠT", "Có tay thì bơm chạy, rút tay thì bơm dừng"],
    fail:  ["fail", "❌ CHƯA ĐẠT", "Mạch chưa chạy đúng yêu cầu. Chưa được lắp pin"],
    short: ["short", "🔥 CHẬP MẠCH", "Nguy hiểm! Tuyệt đối không lắp pin"]
  };
  function setVerdict(k) {
    const [cls, t, sub] = VERDICT[k], el = $("#pracVerdict");
    el.className = "verdict " + cls;
    el.innerHTML = `<b>${t}</b><small>${sub}${k !== "idle" ? ` · Lần thử ${tries}` : ""}</small>`;
    svg.classList.toggle("shorted", k === "short");
  }
  // Mỗi khi đổi dây hoặc jumper thì kết quả thử cũ hết hiệu lực
  function changed() { renderPractice(); setVerdict("idle"); $("#pracDiag").textContent = "Bấm “Thử mạch” để xem nguyên nhân."; }

  $("#btnCheckCircuit").onclick = () => {
    if (!conns.length) { setFb("Chưa có dây nào để thử."); return; }
    tries++;
    const r = simulate();
    setVerdict(r.v); setFb("Muốn sửa thì gỡ dây hoặc gạt jumper rồi thử lại.");
    if (r.v === "pass") setFb("Vẽ lại sơ đồ này lên giấy A4 của nhóm.");
    $("#pracDiag").textContent = diagnose(r);
    if (r.v === "pass" && !Progress.wireOk) { Progress.wireOk = true; store.set("ruatay_wire_ok", 1); Stations.refresh(); }
  };
  $("#btnClearWires").onclick = () => { conns = []; selPin = null; jumperPos = "H"; tries = 0; changed(); setFb("Đã xóa hết dây."); };
  $("#btnHintWire").onclick = () => {
    const next = CANONICAL_HINTS.find(([a, b]) => !conns.some(([x, y]) => (x === a && y === b) || (x === b && y === a)));
    selPin = null;
    if (next) { conns.push(next); changed(); setFb(`💡 Gợi ý: <b>${pinMap[next[0]].n} ↔ ${pinMap[next[1]].n}</b>.`); }
    else { jumperPos = "L"; changed(); setFb("💡 Đã đủ dây của sơ đồ đối chiếu, jumper ở L."); }
  };

  $$("#wireModeBar button").forEach(btn => btn.onclick = () => {
    $$("#wireModeBar button").forEach(b => b.classList.toggle("on", b === btn));
    const prac = btn.dataset.wm === "practice";
    clearGuide();
    setHidden($("#guideBus"), prac);
    setHidden($("#guideWires"), prac);
    setHidden($("#wireGuideSide"), prac);
    setHidden($("#pracBus"), !prac);
    setHidden($("#userWires"), !prac);
    setHidden($("#pracPins"), !prac);
    setHidden($("#pracJumperBtn"), !prac);
    setHidden($("#ncPinLbl"), !prac);
    setHidden($("#relayJumperTxt"), prac);
    setHidden($("#wirePracSide"), !prac);
    $("#wireModeSub").textContent = prac ? "" : "Sơ đồ đối chiếu dành cho GV (Phụ lục 2): chạm vào từng nhánh dây để xem vai trò kĩ thuật.";
    $("#wireFootNote").textContent = prac
      ? "Nhấn 2 chấm tròn để nối dây. Nhấn vào dây để gỡ. Nhấn nút Jumper để gạt H/L."
      : "Chấm tròn đặc: điểm nối vào thanh nối. Đường giao nhau không có chấm: không nối.";
    if (prac) renderPractice();
  });
  GV.onChange(on => { if (!on) $('#wireModeBar button[data-wm="practice"]').click(); });
  changed(); setFb("Nhấn một chấm tròn để bắt đầu.");
})();

/* ====== QUY TRÌNH 12 BƯỚC (BẢNG 5) ====== */
let getDoneSteps = () => [], syncPrintReport = () => {};
(function(){
  const KEY = "ruatay_steps_v1";
  let done = JSON.parse(localStorage.getItem(KEY) || "[]");
  getDoneSteps = () => done.slice();
  Progress.stepsDone = done.length;
  let cur = 0;
  const tabs = $("#stepTabs"), view = $("#stepView"), bp = $("#blueprintDetails");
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
  $("#stepTable tbody").innerHTML = STEPS.map((s,i) => `<tr><td style="text-align:center">${i+1}</td><td><small style="color:var(--red);font-weight:700">${s.g}</small><br><b>${s.n}</b></td><td>${s.req.map(r=>"– "+r).join("<br>")}</td></tr>`).join("");
  const save = () => {
    localStorage.setItem(KEY, JSON.stringify(done));
    Progress.stepsDone = done.length;
    Progress.refresh();
    syncPrintReport();
  };
  function render(){
    const s = STEPS[cur];
    if (bp && cur === 1) bp.open = true; // Tự mở bản vẽ kích thước 9 tấm bìa khi xem Bước 2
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
        <label class="check"><input type="checkbox" id="stepDone" ${done.includes(cur) ? "checked" : ""}> Đã hoàn thành bước này</label>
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

/* ====== BẢNG 6 – 10 SAI HỎNG & LIÊN KẾT MÔ PHỎNG ====== */
(function(){
  const box = $("#faults");
  box.innerHTML = FAULTS.map((f,i) => `<div class="fault" data-t="${(f.s+" "+f.c+" "+f.f).toLowerCase()}">
    <button type="button" aria-expanded="false">${i+1}. ${f.s}</button>
    <div class="body">
      <div><b>Nguyên nhân</b>${f.c}</div>
      <div class="fix"><b>Cách khắc phục / Phòng tránh</b>${f.f}</div>
      ${f.sim ? `<div class="fault-act"><button type="button" class="btn small primary fault-sim-btn" data-sim="${f.sim}">▶ Mô phỏng hiện tượng #${i+1} trên máy ảo</button></div>` : ""}
    </div></div>`).join("");
  $$(".fault > button", box).forEach(b => b.onclick = () => {
    const open = b.parentElement.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$(".fault-sim-btn", box).forEach(btn => btn.onclick = () => {
    if (window.SimControl) window.SimControl.applyPreset(btn.dataset.sim);
  });
  $("#faultSearch").oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    $$(".fault", box).forEach(el => el.style.display = el.dataset.t.includes(q) ? "" : "none");
  };
  $$("[data-sim-stem]").forEach(btn => btn.onclick = () => {
    if (window.SimControl) window.SimControl.applyPreset("stem_" + btn.dataset.simStem);
  });
})();

/* ====== ÔN TẬP (18 CÂU TRẮC NGHIỆM + 12 THẺ GHI NHỚ + TAB CẢI TIẾN STEM) ====== */
(function(){
  $$("#studyTabs button").forEach(b => b.onclick = () => {
    $$("#studyTabs button").forEach(x => x.classList.toggle("on", x === b));
    $$(".pane").forEach(p => p.classList.toggle("on", p.id === b.dataset.t));
  });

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
    if (order.length === QUIZ.length && (!Progress.bestQuiz || score > Progress.bestQuiz.s)) {
      Progress.bestQuiz = { s: score, t: order.length };
      localStorage.setItem("ruatay_best_quiz", JSON.stringify(Progress.bestQuiz));
      Progress.refresh();
    }
    const wrongList = history.filter(h => !h.ok);
    const rightCount = history.length - wrongList.length;
    r.innerHTML = `
      <div class="big">${score}/${order.length} <small>(${pct}%)</small></div>
      <p>${pct >= 80 ? "🎉 Xuất sắc! Bạn đã nắm rất chắc kiến thức của bài." : pct >= 50 ? "👍 Khá tốt! Hãy xem lại giải thích các câu chưa đúng bên dưới để nắm vững hoàn toàn." : "📚 Cần ôn thêm – hãy đọc kỹ giải thích bên dưới rồi luyện lại các câu sai nhé."}</p>
      <div class="res-btns">
        <button type="button" class="btn primary" id="qAgain">🔄 Làm lại toàn bộ (${QUIZ.length} câu)</button>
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

/* ====== BẢN PHÁC CẤU TRÚC (1–11) ====== */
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

GV.start();
console.info("%c STEM Công nghệ 8 – Máy rửa tay tự động %c Thiết kế & phát triển web: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) ", "background:#1f3864;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px;font-weight:700", "background:#e8eef8;color:#1f3864;border-radius:0 4px 4px 0;padding:2px 6px");

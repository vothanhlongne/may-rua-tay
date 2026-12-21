/*! Học liệu số STEM Công nghệ 8: Mô hình máy rửa tay tự động | Thiết kế & phát triển web: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) */
/* ====== DỮ LIỆU CHUẨN BÁM SÁT BÁO CÁO HOÀN CHỈNH ====== */
const PARTS = [
  {n:"Hộp pin 3×AAA, dây nối dài 20cm", img:"g_pin.jpg", c:"dien", ref:"[2]", spec:"Vỏ nhựa PP · mắc nối tiếp 3 × 1,5V = 4,5VDC · 01 cái", d:"Nguồn nuôi chung 4,5VDC cho toàn mạch, đảm bảo an toàn điện một chiều áp thấp cho học sinh lớp 8.", url:"https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm"},
  {n:"Pin AAA 1,5V", img:"g_aaa.jpg", c:"dien", photo:true, ref:"[1]", spec:"Điện áp 1,5V · 03 viên (pin mới, cùng loại)", d:"Cần dùng đồng bộ 3 viên pin mới để tránh sụt áp dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) khi bơm khởi động."},
  {n:"Module 1 relay 5V kích mức cao/thấp", img:"g_relay.jpg", c:"dien", ref:"[3]", spec:"Cuộn hút 5VDC · tải 250VAC/10A hoặc 30VDC/10A · cách ly opto · jumper H/L", d:"Công tắc điện từ điều khiển bằng tín hiệu dòng nhỏ tại chân IN, đóng/ngắt tiếp điểm thường hở COM–NO cho bơm. Cắm jumper ở L khi dùng cảm biến xuất mức thấp.", url:"https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap"},
  {n:"Cảm biến vật cản hồng ngoại", img:"g_cb.jpg", c:"dien", ref:"[6]", spec:"Nguồn 3,3–5VDC · khoảng cách 1–7cm (biến trở) · ngõ ra TTL (VCC, GND, OUT)", d:"Gồm LED phát hồng ngoại và photodiode thu (LED thu). Loại thông dụng dùng IC LM393: khi có bàn tay chắn, chân OUT xuống mức thấp (LOW ≈ 0V) và đèn báo sáng.", url:"https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl"},
  {n:"Máy bơm chìm mini 5V", img:"g_bom.jpg", c:"dien", ref:"[4]", spec:"Nguồn 3–5VDC · dòng 100–200mA · lưu lượng 1,2–1,6 L/phút", d:"Động cơ một chiều có vỏ và buồng cánh bơm kín chống nước. Bắt buộc đặt ngập hoàn toàn trong cốc nước cấp phía sau, không chạy khô.", url:"https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut"},
  {n:"Ống nước nhựa dẻo 6mm", img:"g_ong.jpg", c:"dien", ref:"[5]", spec:"Đường kính trong 6mm, ngoài 8mm · dài ~30cm · 01 đoạn", d:"Lồng khít vào miệng ra của bơm ở cốc cấp phía sau, luồn qua lỗ vách lên ngăn trên ra đầu vòi phía trước, không để gập khúc.", url:"https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385"},
  {n:"Dây bẹ đực-cái", img:"g_day.jpg", c:"dien", ref:"[7]", spec:"Dài 20cm · chuẩn chân cắm 2,54mm · 06 sợi", d:"Đầu cái cắm vào các chân VCC, GND, OUT (cảm biến) và DC+, DC−, IN (module relay); đầu đực kẹp vào cút nối nhanh hoặc cổng vít COM.", url:"https://www.thegioiic.com/day-be-duc-cai-dai-20cm"},
  {n:"Cút nối dây nhanh", img:"g_wago.jpg", c:"dien", photo:true, ref:"[1]", spec:"Loại nhiều cổng (4–5 cổng) hoặc kẹp lò xo CH-2 · 02 cái", d:"Tạo hai thanh nối nguồn chung (+) và (−) gọn chắc mà không cần hàn; tuyệt đối tách riêng kênh (+) và kênh (−)."},
  {n:"Bìa carton đã cắt, ghi kích thước", img:"g_carton.jpg", c:"vo", ref:"[1]", spec:"2 tấm 30×20 (chữ C) · 3 tấm 20×20 · 2 tấm 20×12 · 2 tấm 20×5 (cm)", d:"Gia công hai thành bên chữ C (khoét hốc mặt trước sâu 12cm), đáy, vách đứng, nắp, tấm che khoang trên, gờ chắn trước và thanh gắn mạch."},
  {n:"Súng bắn keo nến và keo nến", img:"g_glue.jpg", c:"vo", ref:"[1]", spec:"Công suất 20–60W · 02–03 thanh keo nến · 01 bộ", d:"Bắn keo đều, ghép vuông góc khi keo còn nóng chảy và giữ cố định 5–10 giây. Đặt súng lên chân đế, không chạm đầu kim loại nóng."},
  {n:"Hộp nhựa trong (khay hứng nước)", img:"g_tray.jpg", c:"vo", ref:"[1]", spec:"Hình chữ nhật · đặt vừa khoang dưới phía trước · 01 cái", d:"Đặt ở khoang dưới phía trước để hứng nước từ vòi chảy xuống (tách riêng với cốc/hộp chứa nước cấp đặt ngập bơm ở phía sau)."}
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
    "Đủ số lượng, đúng chủng loại theo Bảng 4 (20 danh mục).",
    "Linh kiện nguyên vẹn, chân cắm thẳng; 3 viên pin AAA còn mới, cùng loại.",
    "Sắp xếp gọn gàng trên thảm cắt; kiểm tra an toàn súng bắn keo."
  ], tip:"Đối chiếu đủ 20 mục trong Bảng 4 trước khi bắt đầu gia công."},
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
    "Đúng cực theo Hình 3; giắc cắm và mối kẹp chắc, không chạm chập."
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
  {s:"Bơm không chạy khi đưa tay vào", sim:"fault1", c:"Pin yếu hoặc lắp ngược cực; đấu nhầm tiếp điểm COM–NO sang NC; đầu dây lỏng, chưa siết chặt vít cổng relay; chưa cấp nguồn DC+/DC− cho relay.", f:"Kiểm tra và lắp đúng chiều 3 pin mới; đối chiếu đấu lại đúng sơ đồ Hình 3; siết chặt vít cổng COM, NO và các đầu kẹp nguồn."},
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

const TL = [
  {n:"I. Ổn định lớp", m:5, col:"#64748b", d:"Kiểm tra sĩ số, chia nhóm nhỏ (3–4 học sinh/nhóm), bố trí vị trí thực hành; phổ biến nội quy phòng thực hành và quy định an toàn (điện, nhiệt keo nến, dao rọc giấy, nước)."},
  {n:"A. Dẫn nhập", m:10, col:"#0ea5e9", d:"GV vận hành mô hình mẫu/chiếu video, nêu câu hỏi gợi mở “Vì sao đưa tay vào dưới vòi thì nước tự chảy, rút tay ra nước tự ngắt?”; giới thiệu mục tiêu (mức 3 – Làm chính xác), tiến trình 3 bước và Bảng 7. HS quan sát, thảo luận nhanh và nắm yêu cầu."},
  {n:"B. Hướng dẫn ban đầu", m:40, col:"#2f5597", d:"1) Kiểm đếm vật liệu, dụng cụ theo Bảng 4 & nhắc an toàn (5′) · 2) Phân tích Hình 2, Hình 3, jumper H/L và tổng quan 12 bước Bảng 5 (10′) · 3) Làm mẫu thao tác trọng tâm: cắt thành chữ C, dán vuông góc, kẹp cút nối, siết vít relay, nhúng ngập bơm vào cốc nước để thử (15′) · 4) Phân tích 10 sai hỏng Bảng 6 (5′) · 5) Giao phiếu nhiệm vụ & phân công bàn thực hành (5′)."},
  {n:"C. Hướng dẫn thường xuyên", m:110, col:"#1f3864", d:"Tổ chức HS luyện tập theo quy trình 12 bước (100′) – GV bao quát, uốn nắn và kiểm tra mạch trước khi cho cấp điện thử với nước; hỗ trợ nhóm gặp khó khăn bằng câu hỏi gợi mở theo Bảng 6 (xen kẽ); thu nhận thông tin vào phiếu quan sát & nghiệm thu sơ bộ tại bàn (10′)."},
  {n:"D. Hướng dẫn kết thúc", m:15, col:"#c00000", d:"Trưng bày, chạy thử mô hình, chấm điểm theo Bảng 7, tự đánh giá – đánh giá chéo, tháo pin – đổ nước – thu dọn sạch gọn (10′); giao nhiệm vụ vận dụng cải tiến STEM: mạch trễ 2–3s, công tắc + nguồn USB 5V, vỏ fomex/mica chịu nước (5′)."}
];

const PLAN_ROWS = [
  ["I", "<b>Ổn định lớp học</b>", "Kiểm tra sĩ số, chia nhóm (3–4 HS/nhóm), bố trí bàn thực hành; phổ biến nội quy và quy định an toàn (điện, nhiệt keo nến, dao rọc giấy, nước).", "Ổn định chỗ ngồi theo nhóm, lắng nghe và ghi nhớ quy định an toàn.", "5′"],
  ["A", "<b>Dẫn nhập</b><br><small><i>(gợi mở, trao đổi phương pháp học, tạo tâm thế tích cực)</i></small>", "– Vận hành mô hình mẫu/chiếu video máy rửa tay tự động; nêu câu hỏi gợi mở: “Vì sao đưa tay vào dưới vòi thì nước tự chảy, rút tay ra nước tự ngắt?”.<br>– Giới thiệu mục tiêu (mức 3 – Làm chính xác), tiến trình 3 bước và tiêu chí đánh giá (Bảng 7).", "– Quan sát mô hình, thảo luận nhanh và trả lời câu hỏi gợi mở.<br>– Nắm rõ mục tiêu, yêu cầu an toàn và tiêu chí đánh giá.", "10′"],
  ["B.1", "<b>Hướng dẫn ban đầu:</b> Chuẩn bị vật liệu, dụng cụ và điều kiện thực hiện", "– Giới thiệu và hướng dẫn các nhóm kiểm đếm vật liệu, linh kiện, dụng cụ theo Bảng 4.<br>– Nhắc lại quy tắc an toàn khi dùng súng bắn keo, dao rọc giấy và khi thử bơm với nước.", "– Nhận bộ vật liệu, dụng cụ; kiểm tra tình trạng linh kiện và sắp xếp gọn lên thảm cắt.", "5′"],
  ["B.2", "Tìm hiểu quy trình và sơ đồ mạch", "– Phân tích sơ đồ khối (Hình 2), sơ đồ nối dây (Hình 3), cách chọn jumper H/L và trình bày tổng quan quy trình lắp ráp 12 bước (Bảng 5).<br>– Đặt câu hỏi kiểm tra nhanh kiến thức trước khi làm mẫu.", "– Theo dõi sơ đồ, đối chiếu chân linh kiện thực tế (VCC, GND, OUT; DC+, DC−, IN, COM, NO), ghi chú và nêu câu hỏi.", "10′"],
  ["B.3", "Tạo lập động hình vận động (làm mẫu thao tác)", "– Làm mẫu trực quan các thao tác trọng tâm: vạch dấu – cắt thành bên chữ C trên thảm, dán vuông góc bằng keo nến, đấu dây nguồn qua cút nối nhanh, siết vít cổng relay, nhúng ngập bơm vào cốc nước để thử mạch.<br>– Vừa thao tác vừa phân tích yêu cầu kỹ thuật.", "– Quan sát kỹ thao tác mẫu và tư thế sử dụng dụng cụ an toàn.<br>– Đại diện HS thực hiện thử thao tác kẹp cút nối nhanh và siết vít relay dưới sự giám sát của GV.", "15′"],
  ["B.4", "Lưu ý những sai hỏng thường gặp và cách phòng tránh", "– Phân tích Bảng 6 (10 sai hỏng/sự cố điển hình): bơm không chạy, mạch chạy ngược logic H/L, relay kêu “tạch tạch” do sụt áp pin, rò nước, chập mạch, bỏng keo nến...", "– Ghi nhớ dấu hiệu nhận biết, cách phòng tránh và nguyên tắc ngắt nguồn trước khi chỉnh sửa mạch.", "5′"],
  ["B.5", "Giao nhiệm vụ và phân công vị trí luyện tập", "– Giao phiếu nhiệm vụ thực hành, quy định thời gian hoàn thành (100 phút) và phân công bàn thực hành cho từng nhóm.", "– Nhận phiếu nhiệm vụ, phân công công việc trong nhóm (gia công vỏ, lắp – đấu mạch, kiểm tra – hoàn thiện).", "5′"],
  ["C.1", "<b>Hướng dẫn thường xuyên:</b> Tổ chức cho HS luyện tập theo quy trình", "– Bao quát lớp, quan sát từng nhóm thực hiện quy trình 12 bước; uốn nắn kịp thời thao tác cắt bìa, dán keo, đấu dây và nhắc nhở an toàn.<br>– Kiểm tra mạch của nhóm trước khi cho cấp điện thử với nước.", "– Thực hành gia công vỏ, đấu nối mạch, thử mạch ngoài hộp rồi lắp hoàn thiện và hiệu chỉnh theo quy trình (Bảng 5).", "100′"],
  ["C.2", "Hỗ trợ HS/nhóm gặp khó khăn", "– Đặt câu hỏi gợi mở để nhóm tự chẩn đoán lỗi theo Bảng 6; hướng dẫn riêng hoặc làm mẫu lại thao tác khi cần.", "– Chủ động trao đổi, đối chiếu sơ đồ Hình 3 và Bảng 6 để xử lý vướng mắc.", "xen kẽ"],
  ["C.3", "Thu nhận thông tin quá trình luyện tập và nghiệm thu sơ bộ", "– Theo dõi tiến độ, ghi nhận ưu điểm và các lỗi điển hình vào phiếu quan sát để làm cơ sở nhận xét cuối bài.", "– Báo cáo hoàn thành, vận hành thử sản phẩm tại bàn và tự rà soát theo tiêu chí Bảng 7.", "10′"],
  ["D.1", "<b>Hướng dẫn kết thúc:</b> Tổng kết, đánh giá kết quả và rút kinh nghiệm", "– Tổ chức các nhóm trưng bày, chạy thử mô hình; nhận xét quá trình, chấm điểm sản phẩm theo Bảng 7.<br>– Hệ thống hóa kiến thức, kỹ năng trọng tâm, an toàn và phân tích rút kinh nghiệm các lỗi thực tế đã gặp.", "– Trình bày, vận hành sản phẩm; tự đánh giá, đánh giá chéo và rút kinh nghiệm.<br>– Tháo pin, đổ nước, lau khô và thu dọn sạch gọn vị trí thực hành.", "10′"],
  ["D.2", "Giao và hướng dẫn nhiệm vụ vận dụng", "– Giao nhiệm vụ cải tiến STEM (mục V Phần 2): thiết kế thêm mạch trễ định lượng nước, công tắc nguồn, nguồn USB 5V và vỏ chống thấm nước.", "– Ghi nhận nhiệm vụ và trao đổi ý tưởng cải tiến của nhóm.", "5′"]
];

const STRUCT_ROWS = [
  ["Môn học &amp; Chủ đề", "<b>Công nghệ 8 – Chủ đề STEM:</b> Lắp ráp mô hình máy rửa tay tự động · <b>Thời gian:</b> 4 tiết (180 phút) · <b>Người thiết kế:</b> Nhóm 4 – Sư phạm Công nghệ (12/2026)"],
  ["1. Năng lực (Yêu cầu cần đạt)", "Lắp ráp, đấu nối và vận hành mô hình máy rửa tay tự động (đạt <b>mức 3 – Làm chính xác</b>, Bảng 3).<br>• <i>Năng lực công nghệ:</i> nhận thức công nghệ (nguyên lý, chức năng linh kiện); sử dụng công nghệ (lắp ráp, đấu nối, vận hành an toàn); đánh giá công nghệ (kiểm tra, đánh giá, đề xuất cải tiến mô hình).<br>• <i>Năng lực chung &amp; phẩm chất:</i> giao tiếp và hợp tác; giải quyết vấn đề và sáng tạo; chăm chỉ, trung thực, trách nhiệm."],
  ["2. Nội dung (Kiến thức &amp; Kỹ năng)", "Nguyên lý hoạt động; cấu tạo &amp; chức năng cảm biến hồng ngoại, module relay 5V, bơm chìm mini, hộp pin; đọc sơ đồ khối &amp; sơ đồ nối dây; gia công vỏ bìa carton; đấu nối mạch điều khiển – động lực theo quy trình 12 bước; kiểm tra, vận hành, hiệu chỉnh &amp; xử lý sai hỏng; củng cố, vận dụng; tự đánh giá, rút kinh nghiệm."],
  ["3. Hoạt động dạy học", "<b>a) Hướng dẫn ban đầu (40′):</b> hệ thống hóa lý thuyết liên quan, hướng dẫn tìm hiểu quy trình 12 bước &amp; làm mẫu thao tác trọng tâm, kiểm tra vật liệu/dụng cụ &amp; phổ biến an toàn.<br><b>b) Hướng dẫn thường xuyên (110′):</b> tổ chức luyện tập theo nhóm 3–4 HS, quan sát, uốn nắn và hỗ trợ xử lý sai hỏng.<br><b>c) Hướng dẫn kết thúc (15′):</b> củng cố, đánh giá sản phẩm, rút kinh nghiệm và giao nhiệm vụ vận dụng. <i>(Kèm 5′ ổn định lớp + 10′ dẫn nhập)</i>."],
  ["4. Phương tiện &amp; điều kiện", "Mô hình mẫu, video hướng dẫn [1], Hình 2, Hình 3; bộ linh kiện &amp; dụng cụ gia công/đấu nối theo Bảng 4 (có tua vít, kìm tuốt dây, băng keo cách điện, cốc chứa nước cấp, hộp nhựa hứng nước, nước sạch, thảm cắt); phiếu nhiệm vụ &amp; phiếu đánh giá Bảng 7."],
  ["5 &amp; 6. Tiêu chí &amp; hình thức đánh giá", "• <i>Kiến thức &amp; an toàn:</i> vấn đáp nhanh / trắc nghiệm.<br>• <i>Quá trình thực hành:</i> phiếu quan sát thao tác dụng cụ, tuân thủ quy trình &amp; hợp tác nhóm.<br>• <i>Sản phẩm thực hành:</i> chấm theo thang điểm Bảng 7 kết hợp tự đánh giá &amp; đánh giá chéo."]
];

const BLOOM_ROWS = [
  ["1. Biết", "Xác định, gọi tên, nhận biết, liệt kê", "Nhận biết và gọi đúng tên, các chân kết nối của cảm biến hồng ngoại, module relay 5V, máy bơm chìm mini, hộp pin, cút nối nhanh."],
  ["2. Hiểu", "Giải thích, tóm tắt, mô tả, suy luận", "Giải thích được nguyên lý: đưa tay vào vùng cảm biến → chân OUT đổi mức → relay đóng tiếp điểm COM–NO → bơm hút nước đẩy ra vòi."],
  ["3. Vận dụng (Trọng tâm)", "Thực hiện, lắp ráp, đấu nối, vận hành", "Gia công vỏ hộp bìa carton và đấu nối mạch điện đúng sơ đồ; sử dụng đúng và an toàn súng bắn keo, dao cắt, tua vít, kìm tuốt dây."],
  ["4. Phân tích", "So sánh, phân biệt, chẩn đoán, lựa chọn", "Phân tích nguyên nhân các sự cố (bơm không chạy, relay kêu “tạch tạch”, mạch chạy ngược logic...); chọn đúng vị trí jumper H/L và chỉnh độ nhạy."],
  ["5. Tổng hợp", "Thiết kế lại, kết hợp, đề xuất cải tiến", "Đề xuất phương án cải tiến mô hình (bổ sung mạch tạo trễ, công tắc nguồn, nguồn 5V ổn định, vỏ nhựa/mica chống thấm nước)."],
  ["6. Đánh giá", "Đánh giá, nhận xét, đối chiếu tiêu chí", "Tự đánh giá và đánh giá chéo chất lượng sản phẩm theo thang điểm tiêu chí (Bảng 7); rút kinh nghiệm về kỹ thuật và an toàn."]
];

const LEVELS = [
  ["1. Bắt chước", "Quan sát mẫu và sao chép, làm theo từng thao tác.", "Lắp theo mẫu từng bước nhưng còn lúng túng; mối dán chưa kín, mối nối dây còn lỏng, khoảng cách cảm biến chưa phù hợp."],
  ["2. Làm được", "Thực hiện được công việc theo hướng dẫn nhưng còn thiếu sót nhỏ hoặc động tác thừa.", "Hoàn thành vỏ và mạch điện nhưng phải chỉnh sửa lại một vài mối nối, chiều pin hoặc vị trí jumper H/L mới vận hành đúng."],
  ["3. Làm chính xác (Mức cần đạt)", "Thực hiện độc lập, đúng quy trình kỹ thuật, chính xác, không còn thao tác thừa.", "Gia công vỏ vuông vắn, đấu nối đúng sơ đồ, bơm chạy/dừng dứt khoát theo tay đưa vào, nước chảy gọn vào khay hứng, đảm bảo an toàn."],
  ["4. Làm phối hợp", "Phối hợp linh hoạt nhiều kỹ năng và thích ứng khi thay đổi điều kiện, linh kiện.", "Lắp ráp và hiệu chỉnh thành công ngay cả khi thay đổi loại cảm biến, đổi sang nguồn USB 5V hoặc thay đổi kết cấu vỏ hộp."],
  ["5. Làm thuần thục", "Thực hiện công việc tự nhiên, chuẩn xác với tốc độ cao và tính thẩm mỹ tốt.", "Hoàn thành mô hình sớm hơn thời gian quy định, chạy ổn định ngay lần thử đầu tiên, bố trí dây gọn đẹp, hỗ trợ được nhóm khác xử lý lỗi."]
];

// Bảng 7: Ma trận Rubric chuẩn theo đúng từng mốc điểm và mô tả trong báo cáo
const RUBRIC = [
  {
    name: "Vỏ mô hình",
    max: 2.0,
    levels: [
      { pts: 2.0, tier: "best", label: "Tốt", desc: "Đúng kích thước, vuông vắn, lỗ khoét gọn, mối dán kín chắc và sạch keo." },
      { pts: 1.0, tier: "mid", span: 2, label: "Cần chỉnh sửa", desc: "Lệch nhẹ kích thước hoặc còn 1–2 mối dán lem keo, chưa thật cứng vững." },
      { pts: 0.0, tier: "zero", label: "Chưa đạt", desc: "Sai lệch nhiều, thân hộp xô vẹo hoặc bong rời mối dán." }
    ]
  },
  {
    name: "Mạch điện",
    max: 3.0,
    core: "Cốt lõi ≥ 2,0đ",
    levels: [
      { pts: 3.0, tier: "best", label: "Tốt", desc: "Đấu nối đúng sơ đồ Hình 3, đúng cực, vít và cút nối chắc, bọc cách điện an toàn, bố trí dây gọn." },
      { pts: 2.0, tier: "good", label: "Đạt chuẩn", desc: "Đúng sơ đồ nhưng đi dây chưa gọn hoặc phải siết/chỉnh lại 1 mối nối." },
      { pts: 1.0, tier: "low", label: "Chưa đạt ngưỡng", desc: "Còn nhầm lẫn nhỏ (như đặt sai jumper H/L), cần giáo viên gợi ý mới tự sửa được." },
      { pts: 0.0, tier: "zero", label: "Chưa đạt", desc: "Đấu sai sơ đồ gây chập mạch hoặc không hoàn thành mạch." }
    ]
  },
  {
    name: "Khả năng vận hành",
    max: 3.0,
    core: "Cốt lõi ≥ 2,0đ",
    levels: [
      { pts: 3.0, tier: "best", label: "Tốt", desc: "Đưa tay (3–6cm) nước chảy ngay, rút tay ngắt dứt khoát; nước chảy gọn vào khay hứng, không rò rỉ." },
      { pts: 2.0, tier: "good", label: "Đạt chuẩn", desc: "Hoạt động đúng nguyên lý nhưng phải chỉnh lại biến trở/đầu vòi hoặc còn bắn nhẹ nước." },
      { pts: 1.0, tier: "low", label: "Chưa đạt ngưỡng", desc: "Hoạt động chập chờn, đóng ngắt chưa dứt khoát hoặc nước lên yếu." },
      { pts: 0.0, tier: "zero", label: "Chưa đạt", desc: "Mô hình không hoạt động." }
    ]
  },
  {
    name: "An toàn và vệ sinh",
    max: 1.0,
    core: "Bắt buộc > 0đ",
    levels: [
      { pts: 1.0, tier: "best", label: "Tốt", desc: "Tuân thủ nghiêm an toàn điện, súng bắn keo, dao cắt; thu dọn sạch và khô ráo vị trí thực hành." },
      { pts: 0.5, tier: "mid", span: 2, label: "Đạt", desc: "Thao tác an toàn nhưng thu dọn dụng cụ, vệ sinh bàn thực hành chưa triệt để." },
      { pts: 0.0, tier: "zero", label: "Vi phạm (Liệt)", desc: "Vi phạm quy tắc an toàn hoặc để khu vực thực hành bừa bộn, ướt nước." }
    ]
  },
  {
    name: "Thời gian và hợp tác nhóm",
    max: 1.0,
    levels: [
      { pts: 1.0, tier: "best", label: "Tốt", desc: "Hoàn thành đúng thời gian, phân công hợp lý, mọi thành viên đều tham gia thao tác." },
      { pts: 0.5, tier: "mid", span: 2, label: "Đạt", desc: "Hoàn thành trễ nhẹ (&lt; 5 phút) hoặc phân công công việc chưa đồng đều." },
      { pts: 0.0, tier: "zero", label: "Chưa đạt", desc: "Không hoàn thành trong thời gian quy định hoặc thiếu hợp tác nhóm." }
    ]
  }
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
  {q:"Ở module cảm biến hồng ngoại thông dụng dùng IC LM393, khi có bàn tay chắn phía trước thì chân OUT có trạng thái nào và cần đặt jumper relay ở đâu?", a:["OUT xuống mức thấp (LOW ≈ 0V) → cắm jumper ở L","OUT lên mức cao (HIGH ≈ 5V) → cắm jumper ở H","OUT không đổi mức → tháo bỏ jumper","OUT phát xung xoay chiều → cắm cả H và L"], k:0, e:"Tia hồng ngoại phản xạ về photodiode thu làm IC so sánh LM393 kéo chân OUT xuống mức thấp (LOW ≈ 0V), nên cần cắm cầu nối jumper trên relay ở L (kích mức thấp)."},
  {q:"Hiện tượng relay đóng ngắt liên tục (kêu “tạch tạch”) và bơm chạy giật cục khi đưa tay vào là do nguyên nhân nào?", a:["Jumper H/L đặt sai vị trí nên relay liên tục đảo trạng thái giữa mức kích cao và mức kích thấp","Điện áp pin 4,5V yếu bị sụt dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) khi bơm khởi động","Ống dẫn nước bị gập khúc làm áp suất trong bơm tăng, đẩy tiếp điểm relay bật mở ra liên tục","Mắt cảm biến bị mép bìa carton che khuất nên relay đóng mãi, không ngắt dù đã rút tay ra"], k:1, e:"Theo Bảng 6 (mục 9), dòng khởi động của bơm làm áp pin 4,5V yếu tụt dưới ngưỡng giữ của cuộn hút relay 5VDC; cần thay đồng bộ 3 pin AAA mới hoặc dùng nguồn 5VDC ổn định."},
  {q:"Trong mô hình chuẩn của bài thực hành, máy bơm chìm và khay hứng nước được bố trí như thế nào?", a:["Bơm chìm đặt ngập trong khay hứng phía trước; cốc nước sạch phía sau chỉ dùng để châm thêm nước khi cần","Bơm chìm đặt ngập trong cốc nước sạch phía sau hộp; khay nhựa trong đặt ở khoang dưới phía trước để hứng nước","Bơm chìm đặt ở ngăn khô phía trên cạnh relay cho an toàn; ống hút thả xuống cốc nước sạch đặt ở phía sau hộp","Bơm chìm và mạch điện đặt chung trong khoang dưới phía trước để rút ngắn dây dẫn và ống nước"], k:1, e:"Cốc/hộp nước cấp đặt phía sau chứa nước sạch ngập bơm chìm; hộp nhựa trong ở khoang dưới phía trước chỉ hứng nước chảy xuống; mạch điện ở ngăn khô phía trên."},
  {q:"Nếu mô hình chạy ngược logic (đưa tay vào bơm dừng, rút tay ra bơm lại chạy), cách xử lý đúng và an toàn là gì?", a:["Giữ nguyên nguồn, đảo chiều 3 viên pin AAA để đổi mức logic ở chân OUT của cảm biến","Ngắt nguồn điện, rút cầu nối jumper trên relay đổi sang vị trí còn lại (H ↔ L)","Vẫn cấp nguồn, dùng tua vít đổi jumper H ↔ L ngay khi mạch đang chạy để thử nhanh","Xoay biến trở cảm biến hết cỡ để tăng độ nhạy tối đa, rồi cấp nguồn chạy thử lại"], k:1, e:"Theo Bảng 6 (mục 3), do jumper H/L đặt ngược mức logic chân OUT của cảm biến; cần ngắt nguồn rồi đổi jumper H ↔ L."},
  {q:"Hai thành bên chữ C của vỏ mô hình được gia công từ tấm bìa carton có kích thước ban đầu bao nhiêu?", a:["2 tấm 30×20cm (khoét hốc mặt trước sâu 12cm)","2 tấm 20×12cm (dán vuông góc với tấm đáy)","2 tấm 20×5cm (khoét hốc mặt trước sâu 3cm)","3 tấm 20×20cm (khoét hốc mặt trước sâu 12cm)"], k:0, e:"Bộ bìa gồm 2 tấm 30×20cm khoét hốc sâu 12cm làm thành bên chữ C, 3 tấm 20×20cm (đáy, vách đứng, nắp), 2 tấm 20×12cm và 2 tấm 20×5cm."},
  {q:"Chức năng của module relay 5V trong sơ đồ khối máy rửa tay tự động là gì?", a:["Bộ ổn áp tuyến tính, hạ điện áp hộp pin 4,5V xuống 3,3V để cấp nguồn an toàn cho cả cảm biến hồng ngoại và máy bơm chìm","Công tắc điện từ có cách ly opto, dùng tín hiệu dòng nhỏ từ cảm biến để đóng/ngắt tiếp điểm COM–NO cấp nguồn cho bơm","Bộ phát và thu tia hồng ngoại, phát hiện bàn tay trong vùng 1–7cm rồi gửi tín hiệu thẳng sang máy bơm chìm","Bộ biến đổi điện một chiều 4,5V thành điện xoay chiều 220V để máy bơm chìm hút và đẩy được nhiều nước hơn"], k:1, e:"Relay cách ly mạch điều khiển với mạch động lực và đóng/ngắt tiếp điểm thường hở COM–NO cho máy bơm."},
  {q:"Khi bơm có tiếng quay nhưng nước không lên hoặc chảy rất yếu, nguyên nhân nào sau đây là phù hợp nhất?", a:["Mực nước trong cốc cấp chưa ngập buồng bơm (gây lọt khí), ống bị gập/hở hoặc pin yếu","Jumper đặt sai vị trí H/L nên relay chỉ đóng được nửa chừng, cấp dòng yếu cho bơm","Biến trở cảm biến chỉnh quá nhạy nên gửi tín hiệu liên tục, làm bơm quá tải và yếu đi","Khay hứng phía trước đặt quá sát đầu vòi nên nước bị đẩy ngược trở lại vào ống dẫn"], k:0, e:"Theo Bảng 6 (mục 5), cần châm nước ngập hoàn toàn thân bơm trong cốc cấp, kiểm tra ống dẫn không gập khúc và thay pin mới."},
  {q:"Relay không ngắt, bơm chạy liên tục dù đã rút tay ra ngoài thường xuất phát từ lỗi nào khi lắp vỏ?", a:["Biến trở chỉnh quá thấp hoặc mắt cảm biến đặt quá xa vùng đưa tay nên không nhận được tia hồng ngoại phản xạ","Biến trở chỉnh quá nhạy hoặc mắt cảm biến bị mép vách bìa carton che khuất gây phản xạ tia hồng ngoại liên tục","Thiếu dây GND cho module relay nên tiếp điểm COM–NO bị dính lại, không nhả ra được khi chân OUT đổi mức","Cốc nước cấp phía sau đổ quá đầy nên nước tràn vào buồng bơm, làm bơm tự quay dù relay đã ngắt tiếp điểm"], k:1, e:"Theo Bảng 6 (mục 2), mép lỗ bìa carton che trước đầu thu – phát sẽ phản xạ tia hồng ngoại liên tục làm cảm biến luôn báo có vật cản."},
  {q:"Chân OUT của cảm biến hồng ngoại được đấu vào chân nào trên module relay 5V?", a:["DC+","DC−","IN","COM"], k:2, e:"Theo Hình 3, dây tín hiệu nối từ chân OUT của cảm biến vào chân IN của module relay."},
  {q:"Trong mạch động lực (Hình 3), máy bơm chìm được mắc qua cặp cổng vít nào của module relay?", a:["COM và NO (tiếp điểm thường hở)","COM và NC (tiếp điểm thường đóng)","DC+ và DC− (nguồn nuôi cuộn hút)","IN và DC− (ngõ vào tín hiệu điều khiển)"], k:0, e:"Cút nối (+) → COM; NO → dây (+) bơm; dây (−) bơm → cút nối (−). Nếu đấu nhầm sang NC bơm sẽ không hoạt động đúng."},
  {q:"Khi dán ghép các tấm bìa carton bằng súng bắn keo nến, thao tác nào đúng yêu cầu kỹ thuật và an toàn?", a:["Bắn keo đều lên cả hai mép bìa, đợi keo nguội đông lại hoàn toàn rồi mới ép hai tấm, giữ cố định 5–10 giây cho chắc chắn","Bắn keo đều, ghép vuông góc ngay khi keo còn nóng chảy, giữ cố định 5–10 giây; đặt súng lên chân đế, không chạm đầu kim loại nóng","Bắn keo thành giọt cách quãng, dùng ngón tay miết dàn đều lớp keo còn nóng rồi ghép ngay để mối dán phẳng đẹp","Bắn keo phủ kín cả chân cắm và jumper H/L trên thanh bìa gắn mạch để chống bung mối nối và chống nước lọt vào tuyệt đối khi vận hành"], k:1, e:"Keo phải ghép lúc còn nóng chảy và giữ 5–10 giây; tuyệt đối không chạm đầu súng nóng và không để keo dính vào chân cắm/jumper."},
  {q:"Quy tắc an toàn nào cần tuân thủ khi dùng dao rọc giấy cắt bìa và khi chỉnh sửa mạch điện?", a:["Cắt trên thảm lót, kéo lưỡi dao về phía người cho dễ lấy lực, tay giữ bìa đặt ngay trên đường cắt; giữ nguồn khi sửa mạch để thấy kết quả","Cắt trên thảm lót, đẩy lưỡi dao xa người, tay giữ bìa lệch khỏi đường cắt; tháo pin ngắt nguồn trước khi chỉnh sửa mạch","Kê bìa lên đùi để cắt cho chắc tay; dùng răng tuốt vỏ dây điện cho nhanh, chỉ tháo pin khi thấy mạch đã nóng lên","Cắt trực tiếp trên mặt bàn không cần thảm, đẩy dao một nhát thật nhanh; vừa cấp nguồn vừa đổi dây để tiết kiệm thời gian"], k:1, e:"Luôn cắt trên thảm cắt, đẩy dao xa người, dùng kìm tuốt dây và tháo pin ngắt nguồn trước mọi thao tác sửa mạch."},
  {q:"Theo Bảng 7, điều kiện để sản phẩm thực hành được công nhận ĐẠT yêu cầu (chuẩn mức 3 – Làm chính xác) là gì?", a:["Tổng điểm từ 5,0/10 trở lên, trong đó Vỏ mô hình ≥ 2,0đ, Mạch điện ≥ 1,0đ và hoàn thành đúng thời gian quy định","Tổng điểm từ 7,0/10 trở lên, trong đó Mạch điện ≥ 2,0đ, Khả năng vận hành ≥ 2,0đ và không vi phạm an toàn","Tổng điểm từ 7,0/10 trở lên, không cần điều kiện điểm thành phần, chỉ cần nộp sản phẩm trước khi hết buổi học","Tổng điểm đạt tuyệt đối 10,0/10, mọi tiêu chí đều đạt điểm tối đa và không vi phạm bất kỳ quy định an toàn nào"], k:1, e:"Bảng 7 quy định: tổng điểm ≥ 7,0/10, đồng thời hai tiêu chí cốt lõi Mạch điện và Khả năng vận hành đều ≥ 2,0 điểm và không vi phạm an toàn."},
  {q:"Chuẩn đầu ra kỹ năng “Thực hiện độc lập, đúng quy trình kỹ thuật, chính xác, không còn thao tác thừa” tương ứng cấp độ nào trong Bảng 3?", a:["Mức 1 – Bắt chước","Mức 2 – Làm được","Mức 3 – Làm chính xác","Mức 5 – Làm thuần thục"], k:2, e:"Mức 3 – Làm chính xác là chuẩn đầu ra kỹ năng cần đạt của bài thực hành."},
  {q:"Hoạt động “chẩn đoán nguyên nhân relay kêu tạch tạch hoặc mạch chạy ngược logic và chọn đúng jumper H/L” thuộc cấp độ nào của thang nhận thức Bloom (Bảng 2)?", a:["1. Biết","2. Hiểu","4. Phân tích","6. Sáng tạo"], k:2, e:"Theo Bảng 2, so sánh, phân biệt, chẩn đoán sự cố và lựa chọn cấu hình phù hợp thuộc cấp độ 4 – Phân tích."},
  {q:"Để khắc phục hiện tượng lượng nước chảy ra phụ thuộc thời gian giữ tay lâu hay mau, báo cáo đề xuất hướng cải tiến STEM nào ở mục V?", a:["Thay ống dẫn 6mm bằng ống 12mm để nước chảy nhanh hơn, rút ngắn thời gian người dùng phải giữ tay dưới vòi","Thêm mạch tạo trễ (tụ – transistor hoặc module timer) để bơm tự ngắt sau 2–3 giây giúp định lượng nước ổn định","Nối tiếp thêm 5 viên pin AAA (tổng 8 viên, 12V) để bơm chạy mạnh hơn, đẩy đủ nước trong thời gian rất ngắn","Bỏ cảm biến hồng ngoại, thay bằng nút nhấn cơ khí để người dùng tự quyết định thời gian lấy nước mỗi lần"], k:1, e:"Mục V đề xuất 3 cải tiến: (1) mạch tạo trễ 2–3 giây định lượng nước; (2) công tắc + nguồn USB 5VDC ổn định; (3) vỏ fomex/mica chịu nước khép kín."},
  {q:"Trong giáo án thực hành 3 bước (Bảng 8 – tổng 180 phút), thời lượng dành cho giai đoạn C – Hướng dẫn thường xuyên là bao nhiêu?", a:["40 phút (30 phút làm mẫu thao tác + 10 phút kiểm tra hiểu biết của học sinh)","15 phút (10 phút nhận xét, rút kinh nghiệm + 5 phút thu dọn, vệ sinh xưởng)","110 phút (100 phút luyện tập + 10 phút thu nhận thông tin, nghiệm thu sơ bộ)","175 phút (toàn bộ thời lượng trừ 5 phút ổn định tổ chức lớp đầu buổi học)"], k:2, e:"Phân bổ 180 phút gồm: Ổn định 5′ + A. Dẫn nhập 10′ + B. Hướng dẫn ban đầu 40′ + C. Hướng dẫn thường xuyên 110′ + D. Hướng dẫn kết thúc 15′."},
  {q:"Vì sao mô hình trong bài thực hành không dùng trực tiếp để rửa tay sát khuẩn vệ sinh thực tế?", a:["Vì tia hồng ngoại của cảm biến chiếu liên tục ở khoảng cách 1–7cm trong thời gian dài có thể gây bỏng nhẹ và kích ứng da tay người dùng","Vì mô hình dùng vỏ bìa carton và nước sạch để minh họa nguyên lý tự động hóa, chưa có bình chứa kín và dung dịch sát khuẩn chuyên dụng","Vì điện áp hộp pin 4,5VDC truyền theo dòng nước chảy ra có thể gây giật điện nguy hiểm khi người dùng đưa tay ướt vào ngay dưới vòi nước","Vì máy bơm chìm mini chỉ bơm được dung dịch sát khuẩn đặc, không bơm được nước sạch có độ nhớt thấp như nước máy thông thường"], k:1, e:"Theo mục III.1 Phần 2, mô hình dùng nước sạch minh họa nguyên lý tự động hóa; muốn dùng thực tế cần cải tiến lên vỏ nhựa fomex/mica khép kín chứa dung dịch rửa tay."}
];

const CARDS = [
  ["IC LM393 & chân OUT cảm biến", "Khi có bàn tay chắn trong vùng 1–7cm, tia hồng ngoại phản xạ về photodiode thu làm IC LM393 kéo chân OUT xuống mức thấp (LOW ≈ 0V) và sáng đèn báo."],
  ["Cầu nối Jumper H/L trên Relay 5V", "Chọn mức tín hiệu kích relay (H: kích mức cao; L: kích mức thấp). Với cảm biến xuất LOW khi có tay, phải cắm jumper ở L."],
  ["Nguyên nhân Relay kêu “tạch tạch”", "Nguồn pin 4,5V yếu bị sụt áp dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) mỗi khi dòng khởi động của bơm tăng vọt (Bảng 6 – mục 9)."],
  ["Bố trí cấp nước & hứng nước", "Cốc nước cấp đặt PHÍA SAU chứa nước sạch ngập hoàn toàn bơm chìm; hộp nhựa trong đặt khoang dưới PHÍA TRƯỚC hứng nước từ vòi."],
  ["Ngăn khô phía trên", "Tạo bởi vách đứng và tấm che 20×12cm để đặt thanh bìa mạch điện (pin, cút nối, relay) cách ly an toàn với nước."],
  ["Kích thước bộ bìa carton (Bảng 4)", "2 tấm 30×20cm (khoét sâu 12cm tạo thành bên chữ C); 3 tấm 20×20cm (đáy, vách đứng, nắp); 2 tấm 20×12cm; 2 tấm 20×5cm."],
  ["Mạch điều khiển & Mạch động lực", "Điều khiển: Cảm biến (OUT) → Relay (IN). Động lực: Cút nối (+) → COM – NO relay → Bơm chìm (+) → Cút nối (−)."],
  ["Chuẩn kỹ năng Mức 3 – Làm chính xác", "Thực hiện độc lập, đúng quy trình kỹ thuật, chính xác, không còn thao tác thừa (tương ứng trọng tâm mức Vận dụng thang Bloom)."],
  ["Điều kiện Đạt yêu cầu (Bảng 7)", "Tổng điểm ≥ 7,0/10, trong đó Mạch điện ≥ 2,0đ, Khả năng vận hành ≥ 2,0đ và không vi phạm an toàn (An toàn & vệ sinh > 0)."],
  ["Tiến trình dạy học thực hành 3 bước", "Ổn định (5′) + Dẫn nhập (10′) → B. Hướng dẫn ban đầu (40′) → C. Hướng dẫn thường xuyên (110′) → D. Hướng dẫn kết thúc (15′) = 180′."],
  ["3 hướng cải tiến STEM (Mục V)", "(1) Mạch tạo trễ tự ngắt sau 2–3s định lượng nước; (2) Công tắc + nguồn USB 5VDC ổn định; (3) Vỏ nhựa fomex/mica chịu nước khép kín."],
  ["Quy tắc an toàn cốt lõi", "Tháo pin ngắt nguồn trước khi sửa mạch/đổi jumper; đặt súng keo lên chân đế, không chạm đầu nóng; cắt bìa trên thảm lót, đẩy dao xa người."]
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

const Progress = {
  wireOk: localStorage.getItem("ruatay_wire_ok") === "1",
  bestQuiz: JSON.parse(localStorage.getItem("ruatay_best_quiz") || "null"),
  stepsDone: 0,
  rubricScore: 0,
  rubricGraded: 0,
  rubricPass: false,
  refresh() {
    const wEl = $("#psWire"), sEl = $("#psSteps"), qEl = $("#psQuiz"), rEl = $("#psRubric");
    if (wEl) {
      wEl.textContent = this.wireOk ? "✔ Đạt chuẩn an toàn" : "Chưa kiểm tra";
      wEl.closest(".ps-item").classList.toggle("done", this.wireOk);
    }
    if (sEl) {
      sEl.textContent = `${this.stepsDone} / 12 bước`;
      sEl.closest(".ps-item").classList.toggle("done", this.stepsDone === 12);
    }
    if (qEl) {
      if (this.bestQuiz) {
        const pct = Math.round(this.bestQuiz.s / this.bestQuiz.t * 100);
        qEl.textContent = `Tốt nhất: ${this.bestQuiz.s}/${this.bestQuiz.t} (${pct}%)`;
        qEl.closest(".ps-item").classList.toggle("done", pct >= 80);
      } else {
        qEl.textContent = "Chưa làm (18 câu)";
      }
    }
    if (rEl) {
      if (this.rubricGraded === 0) {
        rEl.textContent = "Chưa chấm (10,0đ)";
      } else if (this.rubricGraded < RUBRIC.length) {
        rEl.textContent = `${fmtScore(this.rubricScore)}đ (${this.rubricGraded}/${RUBRIC.length} tiêu chí)`;
      } else {
        rEl.textContent = `${fmtScore(this.rubricScore)} / 10,0 ${this.rubricPass ? "(Đạt)" : "(Chưa đạt)"}`;
      }
      rEl.closest(".ps-item").classList.toggle("done", this.rubricPass);
    }
  }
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
    if (titleGa) titleGa.textContent = isHs ? "Phiếu tự đánh giá kết quả thực hành (Bảng 7)" : "Đánh giá kết quả (Bảng 7) & Hồ sơ sư phạm";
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
  const gallery = PARTS.map(p => ({
    src: `assets/${p.img}`,
    alt: p.n,
    cap: `<b>${p.n}</b> <small>(Nguồn: ${p.ref})</small> — ${p.spec} · ${p.d}`
  }));
  box.innerHTML = PARTS.map((p,i) => `
    <article class="part" data-c="${p.c}" data-i="${i}" ${p.photo ? 'data-photo="1"' : ""} tabindex="0" role="button" aria-expanded="false">
      <div class="part-img-wrap">
        <img src="assets/${p.img}" alt="${p.n}" loading="lazy">
        <button type="button" class="zoom-icon" data-zi="${i}" aria-label="Phóng to ảnh ${p.n}" title="Phóng to ảnh">🔍</button>
      </div>
      <div class="body">
        <span class="tag">${p.c==="dien" ? "Linh kiện điện" : "Vật liệu & dụng cụ"}</span><span class="part-src">Nguồn: ${p.ref}</span>
        <h4>${p.n}</h4>
        <p class="spec">${p.spec}</p>
        <div class="more">${p.d}${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">Tham khảo thông số ${p.ref} (Thế Giới IC) ↗</a>` : ""}</div>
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
    {id:"bus_p", n:"Cút nối (+)", x:345, y:60, role:"pos"},
    {id:"bus_n", n:"Cút nối (−)", x:345, y:120, role:"neg"},
    {id:"vcc",   n:"VCC cảm biến", x:240, y:330, role:"pos"},
    {id:"gnd",   n:"GND cảm biến", x:310, y:330, role:"neg"},
    {id:"out",   n:"OUT cảm biến", x:400, y:330, role:"sig"},
    {id:"dcp",   n:"DC+ relay", x:580, y:330, role:"pos"},
    {id:"dcn",   n:"DC− relay", x:650, y:330, role:"neg"},
    {id:"rin",   n:"IN relay", x:725, y:330, role:"sig"},
    {id:"com",   n:"COM relay", x:820, y:365, role:"pos"},
    {id:"no",    n:"NO relay", x:820, y:410, role:"load"},
    {id:"nc",    n:"NC relay (thường đóng)", x:820, y:450, role:"nc"},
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
  let selPin = null, conns = [], jumperPos = "L";

  pinsLayer.innerHTML = PINS.map(p => `
    <g class="p-pin" data-pid="${p.id}" tabindex="0" role="button" aria-label="Chân ${p.n}">
      <circle class="hit" cx="${p.x}" cy="${p.y}" r="19"/>
      <circle class="dot" cx="${p.x}" cy="${p.y}" r="8.5"/>
    </g>`).join("");

  function wireColor(a, b) {
    const roles = [pinMap[a].role, pinMap[b].role];
    if (roles.includes("sig")) return "#16a34a";
    if (roles.includes("neg")) return "#1e293b";
    return "#d32f2f";
  }
  function routePoints(p1, p2, idx) {
    if (p1.y === p2.y) return `${p1.x},${p1.y} ${p2.x},${p2.y}`;
    if ((p1.id === "out" && p2.id === "rin") || (p1.id === "rin" && p2.id === "out")) {
      return `${p1.x},${p1.y} ${p1.x},250 ${p2.x},250 ${p2.x},${p2.y}`;
    }
    if (p1.id.startsWith("bus_") || p2.id.startsWith("bus_")) {
      const bus = p1.id.startsWith("bus_") ? p1 : p2;
      const oth = bus === p1 ? p2 : p1;
      if (oth.id === "com" || oth.id === "no" || oth.id === "nc") {
        const rx = 842 + (idx % 3) * 8;
        return `${bus.x},${bus.y} ${rx},${bus.y} ${rx},${oth.y} ${oth.x},${oth.y}`;
      }
      return `${bus.x},${bus.y} ${oth.x},${bus.y} ${oth.x},${oth.y}`;
    }
    const midY = Math.round((p1.y + p2.y) / 2) - (idx % 3) * 10;
    return `${p1.x},${p1.y} ${p1.x},${midY} ${p2.x},${midY} ${p2.x},${p2.y}`;
  }

  function setFb(html, cls="idle") {
    fb.className = "msg mt-sm " + cls;
    fb.innerHTML = html;
  }

  function renderPractice() {
    $$(".p-pin", pinsLayer).forEach(g => g.classList.toggle("sel", g.dataset.pid === selPin));
    uwLayer.innerHTML = conns.map(([a, b], i) => {
      const col = wireColor(a, b);
      const pts = routePoints(pinMap[a], pinMap[b], i);
      return `<g class="u-wire" data-wi="${i}"><title>Nhấn để gỡ dây: ${pinMap[a].n} ↔ ${pinMap[b].n}</title><polyline points="${pts}" stroke="${col}"/></g>`;
    }).join("");
    $$(".u-wire", uwLayer).forEach(g => g.onclick = () => {
      conns.splice(+g.dataset.wi, 1);
      renderPractice();
      setFb(`Đã gỡ dây. Số dây hiện tại: <b>${conns.length}</b>.`, "idle");
    });

    if (!conns.length) {
      uwList.innerHTML = `<li class="empty">Chưa có dây nào. Hãy nhấn chọn 1 chân tròn trên sơ đồ rồi nhấn chân đích để nối dây!</li>`;
    } else {
      uwList.innerHTML = conns.map(([a, b], i) => `
        <li><span><span class="sw" style="display:inline-block;width:10px;height:10px;margin-right:6px;background:${wireColor(a,b)}"></span><b>${pinMap[a].n}</b> ↔ <b>${pinMap[b].n}</b></span>
        <button type="button" class="uw-del" data-di="${i}">✕ Gỡ</button></li>`).join("");
      $$(".uw-del", uwList).forEach(btn => btn.onclick = () => {
        conns.splice(+btn.dataset.di, 1);
        renderPractice();
      });
    }
    $("#pracJumperLbl").textContent = `Jumper: ${jumperPos} (Nhấn để đổi)`;
    $("#pracJumperBtn rect").setAttribute("fill", jumperPos === "L" ? "#1f3864" : "#b91c1c");
  }

  function onPinPick(pid) {
    if (!selPin) {
      selPin = pid;
      renderPractice();
      setFb(`Đang chọn chân <b>${pinMap[pid].n}</b> → hãy nhấn chân thứ hai để nối dây.`, "idle");
      return;
    }
    if (selPin === pid) {
      selPin = null;
      renderPractice();
      setFb(`Đã hủy chọn chân. Số dây đã nối: <b>${conns.length}</b>.`, "idle");
      return;
    }
    const pair = [selPin, pid];
    const exists = conns.some(([a, b]) => (a === pair[0] && b === pair[1]) || (a === pair[1] && b === pair[0]));
    selPin = null;
    if (!exists) conns.push(pair);
    renderPractice();
    setFb(exists ? "Hai chân này đã có dây nối rồi." : `Đã nối <b>${pinMap[pair[0]].n} ↔ ${pinMap[pair[1]].n}</b> (tổng ${conns.length} dây). Nhấn “⚡ Kiểm tra mạch” khi hoàn tất!`, "idle");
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
    const toggleJ = () => { jumperPos = jumperPos === "L" ? "H" : "L"; renderPractice(); setFb(`Đã chuyển cầu nối trên module relay sang <b>Jumper ${jumperPos}</b>.`, "idle"); };
    jBtn.onclick = toggleJ;
    onKeyActivate(jBtn, toggleJ);
  }

  // Kiểm tra mạch điện bằng đồ thị liên thông (Union-Find)
  function checkCircuit() {
    const parent = {};
    PINS.forEach(p => parent[p.id] = p.id);
    const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));
    const unite = (a, b) => { parent[find(a)] = find(b); };
    conns.forEach(([a, b]) => unite(a, b));
    const same = (a, b) => find(a) === find(b);

    // 1. Kiểm tra chập nguồn (+) và (-) -> Sự cố #8
    if (same("bat_p", "bat_n") || same("bus_p", "bus_n") || same("bat_p", "bus_n") || same("bat_n", "bus_p")) {
      setFb("🚨 <b>NGUY HIỂM – Sự cố #8 (Bảng 6): CHẬP MẠCH NGUỒN (+) VÀ (−)!</b> Hai cực nguồn đang nối thông nhau sẽ làm hộp pin và dây dẫn nóng rực. Tuyệt đối không lắp pin, hãy kiểm tra gỡ dây chập!", "bad");
      return;
    }
    // 2. Kiểm tra ngược cực linh kiện
    if (same("bat_p", "gnd") || same("bat_p", "dcn") || same("bat_n", "vcc") || same("bat_n", "dcp")) {
      setFb("🚨 <b>LỖI NGƯỢC CỰC NGUỒN (Sự cố #8):</b> Bạn đang đấu nhầm cực (+) vào chân âm (GND/DC−) hoặc cực (−) vào chân dương (VCC/DC+)! Có thể gây hỏng IC LM393 và opto relay.", "bad");
      return;
    }
    // 3. Kiểm tra đấu nhầm cổng thường đóng NC -> Sự cố #1
    if (conns.some(([a, b]) => a === "nc" || b === "nc")) {
      setFb("⚠ <b>Sự cố #1 (Bảng 6):</b> Bạn đang đấu dây vào cổng thường đóng <b>NC</b> của relay! Phải đấu mạch bơm qua cặp tiếp điểm thường hở <b>COM – NO</b>.", "bad");
      return;
    }
    // 4. Kiểm tra chạm tín hiệu OUT/IN vào đường nguồn
    if (same("out", "bat_p") || same("out", "bat_n") || same("rin", "bat_p") || same("rin", "bat_n")) {
      setFb("⚠ <b>Sai đường tín hiệu:</b> Chân <b>OUT</b> cảm biến và chân <b>IN</b> relay là đường tín hiệu logic riêng, không được đấu chập vào thanh nguồn (+) hay (−)!", "bad");
      return;
    }
    if (same("no", "bat_p") || same("pmp_p", "bat_p")) {
      setFb("⚠ <b>Bơm chạy trực tiếp không qua relay:</b> Dây (+) máy bơm đang nối thẳng vào nguồn (+) nên bơm sẽ chạy suốt không ngắt được! Phải đi qua tiếp điểm <b>COM → NO → Bơm (+)</b>.", "bad");
      return;
    }

    // 5. Kiểm tra đủ các nhánh bắt buộc theo Hình 3
    const checks = [
      [same("bat_p", "bus_p"), "Chưa nối dây (+) hộp pin vào Cút nối (+)"],
      [same("bat_n", "bus_n"), "Chưa nối dây (−) hộp pin vào Cút nối (−)"],
      [same("bat_p", "vcc"), "Chưa cấp nguồn (+) cho chân VCC cảm biến"],
      [same("bat_n", "gnd"), "Chưa nối âm nguồn (−) cho chân GND cảm biến"],
      [same("out", "rin"), "Chưa nối dây tín hiệu OUT cảm biến → IN relay"],
      [same("bat_p", "dcp"), "Chưa cấp nguồn (+) cho chân DC+ relay"],
      [same("bat_n", "dcn"), "Chưa nối âm nguồn (−) cho chân DC− relay"],
      [same("bat_p", "com"), "Chưa cấp nguồn (+) vào cổng chung COM của relay"],
      [same("no", "pmp_p"), "Chưa nối cổng thường hở NO của relay tới dây (+) máy bơm"],
      [same("bat_n", "pmp_n"), "Chưa nối dây (−) máy bơm về Cút nối (−)"]
    ];
    const missing = checks.filter(c => !c[0]).map(c => c[1]);
    if (missing.length) {
      setFb(`🔧 <b>Mạch chưa đủ dây (${10 - missing.length}/10 kết nối):</b><br>• ${missing.slice(0, 3).join("<br>• ")}${missing.length > 3 ? `<br><i>(và ${missing.length - 3} kết nối khác — có thể nhấn “💡 Gợi ý 1 dây”)</i>` : ""}`, "warn");
      return;
    }
    // 6. Kiểm tra Jumper L
    if (jumperPos !== "L") {
      setFb("⚠ <b>Sự cố #3 (Bảng 6):</b> Toàn bộ dây nối đã đúng Hình 3, nhưng cầu nối trên relay đang đặt ở <b>Jumper H</b> → mạch sẽ chạy ngược logic (có tay dừng, rút tay chạy)! Hãy nhấn nút Jumper trên thân Relay để đổi về <b>L</b>.", "warn");
      return;
    }
    Progress.wireOk = true;
    localStorage.setItem("ruatay_wire_ok", "1");
    Progress.refresh();
    setFb("✅ <b>ĐẠT CHUẨN AN TOÀN ĐIỆN (Hình 3)!</b> Đủ mạch điều khiển, mạch động lực COM–NO, tách biệt cực (+)/(−) và Jumper đặt đúng ở <b>L</b>. Nhóm đủ điều kiện lắp pin và nhúng bơm vào cốc nước để chạy thử!", "good");
  }

  $("#btnCheckCircuit").onclick = checkCircuit;
  $("#btnClearWires").onclick = () => { conns = []; selPin = null; jumperPos = "L"; renderPractice(); setFb("Đã xóa toàn bộ dây để đấu lại từ đầu.", "idle"); };
  $("#btnHintWire").onclick = () => {
    const next = CANONICAL_HINTS.find(([a, b]) => !conns.some(([x, y]) => (x === a && y === b) || (x === b && y === a)));
    if (!next) {
      if (jumperPos !== "L") { jumperPos = "L"; renderPractice(); setFb("💡 Gợi ý: Đã đổi Jumper trên relay về vị trí <b>L</b>. Hãy nhấn “⚡ Kiểm tra mạch”!", "good"); }
      else setFb("💡 Bạn đã nối đủ cả 10 đoạn dây chuẩn rồi! Hãy nhấn “⚡ Kiểm tra mạch”.", "good");
      return;
    }
    conns.push(next); selPin = null; renderPractice();
    setFb(`💡 Đã gợi ý nối: <b>${pinMap[next[0]].n} ↔ ${pinMap[next[1]].n}</b>.`, "idle");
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
    $("#wireModeSub").textContent = prac
      ? "Chế độ thực hành ảo: tự nối dây giữa các chân linh kiện và bấm “⚡ Kiểm tra mạch” trước khi lắp thật."
      : "Chế độ xem giải thích: chạm hoặc rê chuột vào từng nhánh dây để tô sáng và xem vai trò kỹ thuật.";
    $("#wireFootNote").textContent = prac
      ? "Nhấn chọn 2 chân tròn để nối dây; nhấn vào dây để gỡ; nhấn nút Jumper trên Relay để chọn L/H."
      : "Chấm tròn đặc: điểm nối vào thanh nối. Đường giao nhau không có chấm: không nối.";
    if (prac) renderPractice();
  });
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

/* ====== ĐÁNH GIÁ TOÀN DIỆN (MỤC IV.1, IV.2, BẢNG 7), HỒ SƠ SƯ PHẠM & IN A4 ====== */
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

  if ($("#planTable tbody")) {
    $("#planTable tbody").innerHTML = PLAN_ROWS.map(r => `<tr><td style="text-align:center"><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td style="text-align:center">${r[4]}</td></tr>`).join("");
  }
  $("#levels").innerHTML = LEVELS.map(l => `<div class="lv ${l[0].startsWith("3") ? "target" : ""}"><b>${l[0]}</b> — ${l[1]}<div class="lv-ex">↳ <i>Biểu hiện:</i> ${l[2]}</div></div>`).join("");
  if ($("#structTable tbody")) {
    $("#structTable tbody").innerHTML = STRUCT_ROWS.map(r => `<tr><th style="width:26%">${r[0]}</th><td>${r[1]}</td></tr>`).join("");
  }
  if ($("#bloomTable tbody")) {
    $("#bloomTable tbody").innerHTML = BLOOM_ROWS.map(r => `<tr class="${r[0].startsWith("3") ? "bloom-focus" : ""}"><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");
  }
  if ($("#refsList")) {
    $("#refsList").innerHTML = REFS.map(r => `<li>${r}</li>`).join("");
  }

  // Trạng thái lưu trữ Phiếu đánh giá Rubric (v3: chưa chọn mặc định = null, chỉ nhận đúng mốc điểm chuẩn)
  const EVAL_KEY = "ruatay_eval_v3";
  const legacyEval = JSON.parse(localStorage.getItem("ruatay_eval_v2") || "{}");
  const savedEval = JSON.parse(localStorage.getItem(EVAL_KEY) || "null") || {
    g: legacyEval.g || "",
    c: legacyEval.c || "",
    obs: legacyEval.obs || {},
    scores: [null, null, null, null, null]
  };
  let scores = RUBRIC.map((r, i) => {
    const raw = Array.isArray(savedEval.scores) ? savedEval.scores[i] : null;
    if (raw === null || raw === undefined || raw === "") return null;
    const num = Number(raw);
    return r.levels.some(lv => lv.pts === num) ? num : null;
  });
  let obs = savedEval.obs || {};

  const mGroup = $("#metaGroup"), mClass = $("#metaClass");
  if (savedEval.g) mGroup.value = savedEval.g;
  if (savedEval.c) mClass.value = savedEval.c;

  $$("[data-obs]").forEach(chk => {
    const k = chk.dataset.obs;
    chk.checked = !!obs[k];
    chk.onchange = () => { obs[k] = chk.checked; persistEval(); };
  });

  const fmtPtsLabel = p => p === 0 ? "0 điểm" : `${fmtScore(p)} điểm`;

  // Render Bảng 7 theo ma trận Rubric tương tác (mỗi ô = 1 mức điểm kèm mô tả chuẩn)
  function renderRubricRows() {
    $("#rubric").innerHTML = RUBRIC.map((r, i) => {
      const selVal = scores[i];
      const hasScore = selVal !== null;
      const cellsHtml = r.levels.map(lv => {
        const isSel = hasScore && selVal === lv.pts;
        return `<td class="rub-cell-td" ${lv.span ? `colspan="${lv.span}"` : ""}>
          <button type="button" class="rub-cell tier-${lv.tier}${isSel ? " on" : ""}" data-ri="${i}" data-val="${lv.pts}" aria-pressed="${isSel ? "true" : "false"}">
            <span class="rc-top">
              <span class="rc-chk" aria-hidden="true">${isSel ? "✔" : ""}</span>
              <span class="rc-pts">${fmtPtsLabel(lv.pts)}</span>
            </span>
            <span class="rc-lbl">${lv.label}</span>
            <span class="rc-desc">${lv.desc}</span>
          </button>
        </td>`;
      }).join("");

      return `<tr data-row="${i}">
        <td class="rub-tt">${i + 1}</td>
        <td class="rub-crit">
          <div class="rub-crit-head">
            <span class="rub-m-tt">${i + 1}.</span>
            <b>${r.name}</b>
          </div>
          <div class="rub-max">Tối đa ${fmtScore(r.max)} điểm</div>
          ${r.core ? `<span class="rub-req-tag">${r.core}</span>` : ""}
        </td>
        ${cellsHtml}
        <td class="rub-score-td">
          <div class="rub-row-score${hasScore ? " graded" : ""}" id="rvBox${i}">
            <b id="rv${i}">${hasScore ? fmtScore(selVal) : "—"}</b>
            <small>/ ${fmtScore(r.max)}đ</small>
          </div>
        </td>
      </tr>`;
    }).join("");

    $$(".rub-cell", $("#rubric")).forEach(btn => {
      btn.onclick = () => {
        const ri = +btn.dataset.ri;
        const val = +btn.dataset.val;
        scores[ri] = (scores[ri] === val) ? null : val;
        const row = $(`tr[data-row="${ri}"]`, $("#rubric"));
        $$(".rub-cell", row).forEach(b => {
          const on = scores[ri] !== null && +b.dataset.val === scores[ri];
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
          $(".rc-chk", b).textContent = on ? "✔" : "";
        });
        const has = scores[ri] !== null;
        $("#rv" + ri).textContent = has ? fmtScore(scores[ri]) : "—";
        $("#rvBox" + ri).classList.toggle("graded", has);
        upd();
      };
    });
  }

  renderRubricRows();

  function evalPass(sc){
    const graded = sc.filter(v => v !== null).length;
    const total = sc.reduce((a, b) => a + (b ?? 0), 0);
    const complete = graded === RUBRIC.length;
    const reasons = [];
    if (complete) {
      if (total < 7.0) reasons.push("tổng điểm < 7,0");
      if (sc[1] < 2.0) reasons.push("Mạch điện < 2,0đ");
      if (sc[2] < 2.0) reasons.push("Khả năng vận hành < 2,0đ");
      if (sc[3] <= 0) reasons.push("vi phạm An toàn & vệ sinh (0đ)");
    }
    return { total, graded, complete, pass: complete && reasons.length === 0, reasons };
  }

  function persistEval(){
    localStorage.setItem(EVAL_KEY, JSON.stringify({
      g: mGroup.value, c: mClass.value, scores, obs
    }));
    buildPrintSheet();
  }

  function buildPrintSheet(){
    const done = getDoneSteps();
    const ev = evalPass(scores);
    const grp = esc(mGroup.value.trim()) || "........................................";
    const cls = esc(mClass.value.trim()) || "....................";
    const today = new Date().toLocaleDateString("vi-VN");
    const kList = [
      ["k1", "Câu 1: Trình bày đúng nguyên lý hoạt động theo sơ đồ khối (Hình 2)"],
      ["k2", "Câu 2: Giải thích đúng vai trò relay 5V, jumper H/L (đặt ở L) & biến trở cảm biến"],
      ["k3", "Câu 3: Giải thích vì sao cấm bơm chạy khô & vì sao pin 4,5V yếu làm relay kêu “tạch tạch”"]
    ];
    const pList = [
      ["p1", "Tuân thủ đúng trình tự 12 bước quy trình lắp ráp (Bảng 5)"],
      ["p2", "Thao tác dụng cụ đúng kỹ thuật (cắt trên thảm, kẹp cút nối, siết vít relay, bọc cách điện)"],
      ["p3", "Thực hiện nghiêm an toàn điện – nhiệt keo nến – cơ khí & hợp tác nhóm đều"],
      ["p4", "Chủ động phân tích, chẩn đoán & tự xử lý vướng mắc theo Bảng 6"]
    ];
    $("#printReport").innerHTML = `
      <div class="pr-head">
        <div><b>TRƯỜNG ĐH CÔNG NGHỆ KỸ THUẬT TP.HCM – VIỆN SƯ PHẠM KỸ THUẬT</b><br><small>Học phần Giáo dục STEM · Công nghệ 8: Thực hành lắp ráp mô hình máy rửa tay tự động</small></div>
        <div class="pr-date">Ngày: ${today}</div>
      </div>
      <h1>PHIẾU RUBRIC ĐÁNH GIÁ KẾT QUẢ THỰC HÀNH (MỤC IV &amp; BẢNG 7)</h1>
      <p class="pr-meta"><b>Nhóm / Học sinh:</b> ${grp} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Lớp:</b> ${cls} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tiến độ quy trình:</b> ${done.length}/${STEPS.length} bước</p>
      <h2>1. Đánh giá kiến thức cốt lõi &amp; Quan sát quá trình thực hành (Mục IV.1 – IV.2)</h2>
      <div class="pr-steps">
        ${kList.map(([k, t]) => `<div>${obs[k] ? "☑" : "☐"} ${t}</div>`).join("")}
        ${pList.map(([k, t]) => `<div>${obs[k] ? "☑" : "☐"} ${t}</div>`).join("")}
      </div>
      <h2>2. Bảng Rubric chấm điểm sản phẩm thực hành (Bảng 7)</h2>
      <table>
        <thead><tr><th style="width:34px">TT</th><th style="width:140px">Tiêu chí</th><th>Mức độ &amp; Mô tả yêu cầu đạt được theo Rubric</th><th style="width:74px">Tối đa</th><th style="width:78px">Điểm đạt</th></tr></thead>
        <tbody>
          ${RUBRIC.map((r,i) => {
            const sc = scores[i];
            const lv = sc !== null ? r.levels.find(x => x.pts === sc) : null;
            const descCell = lv
              ? `<b>☑ ${fmtPtsLabel(lv.pts)} (${lv.label}):</b> ${lv.desc}`
              : r.levels.map(x => `☐ <b>${fmtPtsLabel(x.pts)}:</b> ${x.desc}`).join("<br>");
            const scoreCell = sc !== null ? `<b>${fmtScore(sc)}</b>` : "........";
            return `<tr><td style="text-align:center">${i+1}</td><td><b>${r.name}</b>${r.core ? `<br><small>(${r.core})</small>` : ""}</td><td>${descCell}</td><td style="text-align:center">${fmtScore(r.max)}</td><td style="text-align:center">${scoreCell}</td></tr>`;
          }).join("")}
          <tr><td colspan="3" style="text-align:right"><b>Tổng cộng</b></td><td style="text-align:center"><b>10,0</b></td><td style="text-align:center"><b>${ev.graded > 0 ? fmtScore(ev.total) + " / 10,0" : "........ / 10,0"}</b></td></tr>
        </tbody>
      </table>
      <p><b>Kết luận chuẩn đầu ra (Mức 3 – Làm chính xác):</b> ${!ev.complete ? "☐ ĐẠT YÊU CẦU &nbsp;&nbsp;&nbsp; ☐ CHƯA ĐẠT &nbsp; <i>(Điều kiện: Tổng ≥ 7,0/10; Mạch điện ≥ 2,0đ; Khả năng vận hành ≥ 2,0đ; An toàn &amp; vệ sinh &gt; 0đ)</i>" : (ev.pass ? "☑ ĐẠT YÊU CẦU (≥ 7,0/10; Mạch điện ≥ 2,0đ; Khả năng vận hành ≥ 2,0đ; đảm bảo an toàn)" : "☒ CHƯA ĐẠT (" + ev.reasons.join("; ") + ")")}</p>
      <h2>3. Bảng kiểm 12 bước quy trình thực hành (Bảng 5)</h2>
      <div class="pr-steps">
        ${STEPS.map((s,i) => `<div class="pr-step">${done.includes(i) ? "☑" : "☐"} <b>Bước ${i+1}:</b> ${s.n}</div>`).join("")}
      </div>
      <p class="pr-sign"><b>Nhận xét &amp; hướng cải tiến STEM của nhóm:</b> .................................................................................................................................<br>....................................................................................................................................................................................................................</p>
      <div class="pr-credit">Học liệu số STEM Công nghệ 8 · Thiết kế &amp; phát triển web: Võ Thành Long (Nhóm 4 – Sư phạm Công nghệ, HCM-UTE)</div>
    `;
  }

  mGroup.oninput = persistEval;
  mClass.oninput = persistEval;

  function upd(){
    const ev = evalPass(scores);
    $("#rubTotal").textContent = fmtScore(ev.total);
    const pill = $("#rubCountPill");
    if (pill) {
      pill.textContent = `Đã chấm: ${ev.graded}/${RUBRIC.length} tiêu chí`;
      pill.classList.toggle("done", ev.complete);
    }
    const badge = $("#rubPassBadge");
    if (badge) {
      if (ev.graded === 0) {
        badge.textContent = "Chưa chấm — hãy nhấn chọn mức điểm trên bảng Rubric";
        badge.className = "pass-badge wait";
      } else if (!ev.complete) {
        badge.textContent = `Đang chấm (${ev.graded}/${RUBRIC.length} tiêu chí) — hãy chọn đủ ${RUBRIC.length} hàng`;
        badge.className = "pass-badge wait";
      } else if (ev.pass) {
        badge.textContent = "✔ ĐẠT chuẩn Mức 3 – Làm chính xác";
        badge.className = "pass-badge ok";
      } else {
        badge.textContent = `Chưa đạt (${ev.reasons.join(", ")})`;
        badge.className = "pass-badge bad";
      }
    }
    Progress.rubricScore = ev.total;
    Progress.rubricGraded = ev.graded;
    Progress.rubricPass = ev.pass;
    Progress.refresh();
    persistEval();
  }

  if ($("#rubResetBtn")) {
    $("#rubResetBtn").onclick = () => {
      scores = RUBRIC.map(() => null);
      obs = {};
      $$("[data-obs]").forEach(c => c.checked = false);
      renderRubricRows();
      upd();
    };
  }

  syncPrintReport = buildPrintSheet;
  upd();
  window.addEventListener("beforeprint", buildPrintSheet);
  const triggerPrint = () => { buildPrintSheet(); window.print(); };
  $("#printSheetBtn").onclick = triggerPrint;
  $("#printSheetBtn2").onclick = triggerPrint;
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
      <p>${pct >= 80 ? "🎉 Xuất sắc! Bạn đã nắm rất chắc lý thuyết, quy trình 12 bước và cách xử lý sai hỏng." : pct >= 50 ? "👍 Khá tốt! Hãy xem lại giải thích các câu chưa đúng bên dưới để nắm vững hoàn toàn." : "📚 Cần ôn thêm – hãy đọc kỹ giải thích bên dưới rồi luyện lại các câu sai nhé."}</p>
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

Progress.refresh();
console.info("%c STEM Công nghệ 8 – Máy rửa tay tự động %c Thiết kế & phát triển web: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) ", "background:#1f3864;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px;font-weight:700", "background:#e8eef8;color:#1f3864;border-radius:0 4px 4px 0;padding:2px 6px");

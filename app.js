/*! Học liệu số STEM Công nghệ 8: Mô hình máy rửa tay tự động | Thiết kế & phát triển web: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) */
/* ====== DỮ LIỆU CHUẨN BÁM SÁT BÁO CÁO ====== */
const PARTS = [
  {n:"Hộp pin 3×AAA, dây nối dài 20cm", img:"g_pin.jpg", c:"dien", spec:"Vỏ nhựa PP · mắc nối tiếp 3 × 1,5V = 4,5VDC · 01 cái", d:"Nguồn nuôi chung 4,5VDC cho toàn mạch, đảm bảo an toàn điện một chiều áp thấp cho học sinh lớp 8.", url:"https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm"},
  {n:"Pin AAA 1,5V", img:"g_aaa.jpg", c:"dien", spec:"Điện áp 1,5V · 03 viên (pin mới, cùng loại)", d:"Cần dùng đồng bộ 3 viên pin mới để tránh sụt áp dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) khi bơm khởi động.", url:"https://www.thegioiic.com/pin-aaa-1-5v-maxell"},
  {n:"Module 1 relay 5V kích mức cao/thấp", img:"g_relay.jpg", c:"dien", spec:"Cuộn hút 5VDC · tải 250VAC/10A hoặc 30VDC/10A · cách ly opto · jumper H/L", d:"Công tắc điện từ điều khiển bằng tín hiệu dòng nhỏ tại chân IN, đóng/ngắt tiếp điểm thường hở COM–NO cho bơm. Cắm jumper ở L khi dùng cảm biến xuất mức thấp.", url:"https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap"},
  {n:"Cảm biến vật cản hồng ngoại", img:"g_cb.jpg", c:"dien", spec:"Nguồn 3,3–5VDC · khoảng cách 1–7cm (biến trở) · ngõ ra TTL (VCC, GND, OUT)", d:"Gồm LED phát hồng ngoại và photodiode thu (LED thu). Loại thông dụng dùng IC LM393: khi có bàn tay chắn, chân OUT xuống mức thấp (LOW ≈ 0V) và đèn báo sáng.", url:"https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl"},
  {n:"Máy bơm chìm mini 5V", img:"g_bom.jpg", c:"dien", spec:"Nguồn 3–5VDC · dòng 100–200mA · lưu lượng 1,2–1,6 L/phút", d:"Động cơ một chiều có vỏ và buồng cánh bơm kín chống nước. Bắt buộc đặt ngập hoàn toàn trong cốc nước cấp phía sau, không chạy khô.", url:"https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut"},
  {n:"Ống nước nhựa dẻo 6mm", img:"g_ong.jpg", c:"dien", spec:"Đường kính trong 6mm, ngoài 8mm · dài ~30cm · 01 đoạn", d:"Lồng khít vào miệng ra của bơm ở cốc cấp phía sau, luồn qua lỗ vách lên ngăn trên ra đầu vòi phía trước, không để gập khúc.", url:"https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385"},
  {n:"Dây bẹ đực-cái", img:"g_day.jpg", c:"dien", spec:"Dài 20cm · chuẩn chân cắm 2,54mm · 06 sợi", d:"Đầu cái cắm vào các chân VCC, GND, OUT (cảm biến) và DC+, DC−, IN (module relay); đầu đực kẹp vào cút nối nhanh.", url:"https://www.thegioiic.com/day-be-duc-cai-dai-20cm"},
  {n:"Cút nối dây nhanh", img:"g_wago.jpg", c:"dien", spec:"Loại nhiều cổng (4–5 cổng) hoặc kẹp lò xo CH-2 · 02 cái", d:"Tạo hai thanh nối nguồn chung (+) và (−) gọn chắc mà không cần hàn; tuyệt đối tách riêng kênh (+) và kênh (−).", url:"https://www.thegioiic.com/ch2-khop-noi-cut-noi-2-day-10a-220v-co-day-0-5-1-5mm2"},
  {n:"Bìa carton đã cắt, ghi kích thước", img:"g_carton.jpg", c:"vo", spec:"2 tấm 30×20 (chữ C) · 3 tấm 20×20 · 2 tấm 20×12 · 2 tấm 20×5 (cm)", d:"Gia công hai thành bên chữ C (khoét hốc mặt trước sâu 12cm), đáy, vách đứng, nắp, tấm che khoang trên, gờ chắn trước và thanh gắn mạch."},
  {n:"Súng bắn keo nến và keo nến", img:"g_glue.jpg", c:"vo", spec:"Công suất 20–60W · 02–03 thanh keo nến · 01 bộ", d:"Bắn keo đều, ghép vuông góc khi keo còn nóng chảy và giữ cố định 5–10 giây. Đặt súng lên chân đế, không chạm đầu kim loại nóng.", url:"https://www.thegioiic.com/sung-ban-keo-silicon-5-8mm-110-240vac-20w-co-cong-tac"},
  {n:"Hộp nhựa trong (khay hứng nước)", img:"g_tray.jpg", c:"vo", spec:"Hình chữ nhật · đặt vừa khoang dưới phía trước · 01 cái", d:"Đặt ở khoang dưới phía trước để hứng nước từ vòi chảy xuống (tách riêng với cốc/hộp chứa nước cấp đặt ngập bơm ở phía sau)."}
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
  ], tip:"Luôn cắt trên thảm lót, đặt tay giữ bìa lệch khỏi đường đi của lưỡi dao."},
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
  ], tip:"Mép bìa quanh lỗ cảm biến phải gọn, tránh che khuất làm phản xạ tia hồng ngoại liên tục."},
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
  {s:"Bơm không chạy khi đưa tay vào", c:"Pin yếu hoặc lắp ngược cực; đấu nhầm tiếp điểm COM–NO sang NC; đầu dây lỏng, chưa siết chặt vít cổng relay; chưa cấp nguồn DC+/DC− cho relay.", f:"Kiểm tra và lắp đúng chiều 3 pin mới; đối chiếu đấu lại đúng sơ đồ Hình 3; siết chặt vít cổng COM, NO và các đầu kẹp nguồn."},
  {s:"Relay không ngắt, bơm chạy liên tục dù đã rút tay", c:"Biến trở cảm biến chỉnh quá nhạy; mắt cảm biến đặt sát hoặc bị vách bìa carton che khuất gây phản xạ tia hồng ngoại liên tục.", f:"Xoay biến trở giảm nhẹ độ nhạy; điều chỉnh lại vị trí và hướng mắt cảm biến thoáng phía trước, không bị mép bìa phản xạ."},
  {s:"Mạch chạy ngược logic (đưa tay vào bơm dừng, rút tay ra bơm chạy)", c:"Cầu nối (jumper) chọn mức kích H/L trên module relay đặt ngược với mức logic ngõ ra chân OUT của cảm biến khi có vật cản.", f:"Ngắt nguồn, rút jumper đổi sang vị trí còn lại H ↔ L (với module cảm biến thông dụng dùng IC LM393 xuất mức thấp khi có tay, cắm jumper ở L)."},
  {s:"Cảm biến không nhận biết bàn tay (đèn báo vật cản không sáng)", c:"Chưa cấp đủ nguồn hoặc cắm nhầm chân VCC, GND, OUT; đưa tay ngoài vùng 1–7cm; biến trở chỉnh độ nhạy quá thấp.", f:"Kiểm tra lại thứ tự dây VCC, GND, OUT; đưa lòng bàn tay vào khoảng 3–6cm trước đầu thu – phát và chỉnh từ từ biến trở đến khi đèn báo sáng."},
  {s:"Bơm có tiếng quay nhưng nước không lên hoặc chảy rất yếu", c:"Mực nước trong cốc cấp chưa ngập buồng bơm (lọt khí); ống dẫn bị gập, tuột hoặc hở miệng nối; pin yếu.", f:"Châm thêm nước sạch ngập hoàn toàn thân bơm trong cốc cấp phía sau; uốn cong ống mềm mại không gập khúc, cắm khít ống vào miệng bơm; thay pin mới."},
  {s:"Nước rò rỉ hoặc bắn làm ướt vỏ bìa và mạch điện", c:"Khớp nối ống ở miệng bơm lỏng; đầu vòi đặt lệch khỏi khay hứng hoặc quá cao; mạch điện đặt thấp gần nước.", f:"Ấn khít đầu ống vào miệng bơm; cố định đầu vòi hướng thẳng vào giữa khay hứng ở độ cao vừa phải; đặt mạch ở ngăn khô phía trên có vách ngăn che chắn."},
  {s:"Thân hộp xô lệch, mối dán bong hở", c:"Đo, cắt sai kích thước hoặc mép cắt vát; đặt bìa khi keo nến đã nguội khô; buông tay quá sớm.", f:"Đo và vạch dấu bằng thước trước khi cắt; bắn keo đều và ghép ngay khi keo còn nóng chảy, giữ cố định 5–10 giây; gia cố thêm keo mặt trong."},
  {s:"Chập mạch, hộp pin và dây dẫn nóng lên nhanh", c:"Hai đầu dây trần (+) và (−) chạm nhau; kẹp nhầm hai dây khác cực vào cùng một kênh cút nối; đấu ngược cực nguồn module.", f:"Tháo ngay pin để ngắt nguồn; kiểm tra tách riêng kênh (+) và kênh (−) trên cút nối, bọc băng keo cách điện các mối nối trần trước khi cấp điện lại."},
  {s:"Relay đóng ngắt liên tục (kêu “tạch tạch”), bơm chạy giật cục", c:"Điện áp hộp pin 4,5V bị sụt dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) mỗi khi dòng khởi động của bơm tăng vọt, do pin yếu hoặc tiếp xúc nguồn lỏng.", f:"Thay đồng bộ 3 viên pin AAA mới chất lượng tốt; kiểm tra và siết chặt các điểm tiếp xúc lò xo hộp pin, cút nối; hoặc nâng cấp dùng nguồn 5VDC ngoài (cáp USB)."},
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
  ["A", "<b>Dẫn nhập</b><br><small><i>(gợi mở, tạo tâm thế tích cực)</i></small>", "– Vận hành mô hình mẫu/chiếu video; nêu câu hỏi: “Vì sao đưa tay vào dưới vòi nước tự chảy, rút tay ra nước tự ngắt?”.<br>– Giới thiệu mục tiêu (mức 3 – Làm chính xác), tiến trình 3 bước và tiêu chí Bảng 7.", "– Quan sát mô hình, thảo luận nhanh và trả lời câu hỏi gợi mở.<br>– Nắm rõ mục tiêu, yêu cầu an toàn và tiêu chí đánh giá.", "10′"],
  ["B.1", "<b>Hướng dẫn ban đầu:</b> Chuẩn bị vật liệu, dụng cụ", "– Hướng dẫn các nhóm kiểm đếm vật liệu, linh kiện, dụng cụ theo Bảng 4.<br>– Nhắc lại quy tắc an toàn súng bắn keo, dao rọc giấy và khi thử bơm với nước.", "– Nhận bộ vật liệu, dụng cụ; kiểm tra tình trạng linh kiện và sắp xếp gọn lên thảm cắt.", "5′"],
  ["B.2", "Tìm hiểu quy trình và sơ đồ mạch", "– Phân tích sơ đồ khối (Hình 2), sơ đồ nối dây (Hình 3), cách chọn jumper H/L và tổng quan quy trình 12 bước (Bảng 5).<br>– Đặt câu hỏi kiểm tra nhanh trước khi làm mẫu.", "– Theo dõi sơ đồ, đối chiếu chân linh kiện thực tế (VCC, GND, OUT; DC+, DC−, IN, COM, NO), ghi chú và nêu câu hỏi.", "10′"],
  ["B.3", "Tạo lập động hình vận động (làm mẫu thao tác)", "– Làm mẫu trực quan: vạch dấu – cắt thành bên chữ C trên thảm, dán vuông góc bằng keo nến, đấu dây nguồn qua cút nối nhanh, siết vít cổng relay, nhúng ngập bơm vào cốc nước để thử.<br>– Vừa thao tác vừa phân tích yêu cầu kỹ thuật.", "– Quan sát kỹ thao tác mẫu và tư thế dùng dụng cụ an toàn.<br>– Đại diện HS thực hiện thử thao tác kẹp cút nối nhanh và siết vít relay dưới sự giám sát của GV.", "15′"],
  ["B.4", "Lưu ý những sai hỏng thường gặp &amp; phòng tránh", "– Phân tích Bảng 6 (10 sai hỏng/sự cố điển hình): bơm không chạy, ngược logic H/L, relay kêu “tạch tạch” do sụt áp pin, rò nước, chập mạch, bỏng keo nến...", "– Ghi nhớ dấu hiệu nhận biết, cách phòng tránh và nguyên tắc ngắt nguồn trước khi chỉnh sửa mạch.", "5′"],
  ["B.5", "Giao nhiệm vụ &amp; phân công vị trí luyện tập", "– Giao phiếu nhiệm vụ thực hành, quy định thời gian (100 phút) và phân công bàn thực hành cho từng nhóm.", "– Nhận phiếu nhiệm vụ, phân công trong nhóm (gia công vỏ, lắp – đấu mạch, kiểm tra – hoàn thiện).", "5′"],
  ["C.1", "<b>Hướng dẫn thường xuyên:</b> Tổ chức luyện tập theo quy trình", "– Bao quát lớp, quan sát từng nhóm thực hiện 12 bước; uốn nắn thao tác cắt bìa, dán keo, đấu dây và nhắc an toàn.<br>– Kiểm tra mạch của nhóm trước khi cho cấp điện thử với nước.", "– Thực hành gia công vỏ, đấu nối mạch, thử mạch ngoài hộp rồi lắp hoàn thiện và hiệu chỉnh theo Bảng 5.", "100′"],
  ["C.2", "Hỗ trợ HS/nhóm gặp khó khăn", "– Đặt câu hỏi gợi mở để nhóm tự chẩn đoán lỗi theo Bảng 6; hướng dẫn riêng hoặc làm mẫu lại khi cần.", "– Chủ động trao đổi, đối chiếu sơ đồ Hình 3 và Bảng 6 để xử lý vướng mắc.", "xen kẽ"],
  ["C.3", "Thu nhận thông tin &amp; nghiệm thu sơ bộ", "– Theo dõi tiến độ, ghi nhận ưu điểm và lỗi điển hình vào phiếu quan sát.", "– Báo cáo hoàn thành, vận hành thử tại bàn và tự rà soát theo tiêu chí Bảng 7.", "10′"],
  ["D.1", "<b>Hướng dẫn kết thúc:</b> Tổng kết, đánh giá &amp; rút kinh nghiệm", "– Tổ chức trưng bày, chạy thử mô hình; nhận xét quá trình, chấm điểm sản phẩm theo Bảng 7.<br>– Hệ thống hóa kiến thức, kỹ năng trọng tâm, an toàn và phân tích rút kinh nghiệm.", "– Trình bày, vận hành sản phẩm; tự đánh giá, đánh giá chéo và rút kinh nghiệm.<br>– Tháo pin, đổ nước, lau khô và thu dọn sạch gọn vị trí thực hành.", "10′"],
  ["D.2", "Giao và hướng dẫn nhiệm vụ vận dụng", "– Giao nhiệm vụ cải tiến STEM (mục V Phần 2): thêm mạch trễ 2–3s, công tắc nguồn + nguồn USB 5V, vỏ chống thấm nước.", "– Ghi nhận nhiệm vụ và trao đổi ý tưởng cải tiến của nhóm.", "5′"]
];

const STRUCT_ROWS = [
  ["Môn học &amp; Chủ đề", "<b>Công nghệ 8 – Chủ đề STEM:</b> Lắp ráp mô hình máy rửa tay tự động · <b>Thời gian:</b> 4 tiết (180 phút) · <b>Người thiết kế:</b> Nhóm 4 – Sư phạm Công nghệ (12/2026)"],
  ["1. Năng lực (Yêu cầu cần đạt)", "Lắp ráp, đấu nối và vận hành mô hình máy rửa tay tự động (đạt <b>mức 3 – Làm chính xác</b>).<br>• <i>Năng lực công nghệ:</i> nhận thức công nghệ, sử dụng công nghệ, đánh giá công nghệ.<br>• <i>Năng lực chung &amp; phẩm chất:</i> giao tiếp và hợp tác; giải quyết vấn đề và sáng tạo; chăm chỉ, trung thực, trách nhiệm."],
  ["2. Nội dung dạy học", "Nguyên lý hoạt động; cấu tạo &amp; chức năng cảm biến hồng ngoại, relay 5V, bơm chìm, hộp pin; đọc sơ đồ khối &amp; sơ đồ nối dây; gia công vỏ bìa carton; đấu nối mạch điều khiển – động lực theo 12 bước; kiểm tra, hiệu chỉnh, xử lý sai hỏng; tự đánh giá &amp; cải tiến."],
  ["3. Hoạt động dạy học", "<b>a) Hướng dẫn ban đầu (40′):</b> lý thuyết liên quan, tìm hiểu quy trình 12 bước, làm mẫu thao tác trọng tâm, kiểm tra vật tư &amp; an toàn.<br><b>b) Hướng dẫn thường xuyên (110′):</b> luyện tập theo nhóm 3–4 HS, quan sát, uốn nắn, hỗ trợ xử lý sai hỏng.<br><b>c) Hướng dẫn kết thúc (15′):</b> đánh giá sản phẩm, rút kinh nghiệm, giao nhiệm vụ vận dụng. <i>(Kèm 5′ ổn định + 10′ dẫn nhập)</i>."],
  ["4. Phương tiện &amp; điều kiện", "Mô hình mẫu, video hướng dẫn [1], Hình 2, Hình 3; bộ linh kiện &amp; dụng cụ gia công/đấu nối theo Bảng 4 (có kìm tuốt dây, băng keo cách điện, cốc nước cấp, khay hứng nước, thảm cắt); phiếu nhiệm vụ &amp; phiếu đánh giá Bảng 7."],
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

// Bảng 3: Thứ tự chuẩn từ 1 -> 5 theo đúng báo cáo
const LEVELS = [
  ["1. Bắt chước", "Quan sát mẫu và sao chép, làm theo từng thao tác.", "Lắp theo mẫu từng bước nhưng còn lúng túng; mối dán chưa kín, mối nối dây còn lỏng, khoảng cách cảm biến chưa phù hợp."],
  ["2. Làm được", "Thực hiện được công việc theo hướng dẫn nhưng còn thiếu sót nhỏ hoặc động tác thừa.", "Hoàn thành vỏ và mạch điện nhưng phải chỉnh sửa lại một vài mối nối, chiều pin hoặc vị trí jumper H/L mới vận hành đúng."],
  ["3. Làm chính xác (Mức cần đạt)", "Thực hiện độc lập, đúng quy trình kỹ thuật, chính xác, không còn thao tác thừa.", "Gia công vỏ vuông vắn, đấu nối đúng sơ đồ, bơm chạy/dừng dứt khoát theo tay đưa vào, nước chảy gọn vào khay hứng, đảm bảo an toàn."],
  ["4. Làm phối hợp", "Phối hợp linh hoạt nhiều kỹ năng và thích ứng khi thay đổi điều kiện, linh kiện.", "Lắp ráp và hiệu chỉnh thành công ngay cả khi thay đổi loại cảm biến, đổi sang nguồn USB 5V hoặc thay đổi kết cấu vỏ hộp."],
  ["5. Làm thuần thục", "Thực hiện công việc tự nhiên, chuẩn xác với tốc độ cao và tính thẩm mỹ tốt.", "Hoàn thành mô hình sớm hơn thời gian quy định, chạy ổn định ngay lần thử đầu tiên, bố trí dây gọn đẹp, hỗ trợ được nhóm khác xử lý lỗi."]
];

// Bảng 7: Đầy đủ mô tả từng mức điểm
const RUBRIC = [
  ["Vỏ mô hình", "<b>2,0đ:</b> Đúng kích thước, vuông vắn, lỗ khoét gọn, mối dán kín chắc và sạch keo.<br><b>1,0đ:</b> Lệch nhẹ kích thước hoặc còn 1–2 mối dán lem keo, chưa thật cứng vững.<br><b>0đ:</b> Sai lệch nhiều, thân hộp xô vẹo hoặc bong rời mối dán.", 2],
  ["Mạch điện", "<b>3,0đ:</b> Đấu nối đúng sơ đồ Hình 3, đúng cực, vít và cút nối chắc, bọc cách điện an toàn, bố trí dây gọn.<br><b>2,0đ:</b> Đúng sơ đồ nhưng đi dây chưa gọn hoặc phải siết/chỉnh lại 1 mối nối.<br><b>1,0đ:</b> Còn nhầm lẫn nhỏ (như đặt sai jumper H/L), cần GV gợi ý mới tự sửa được.<br><b>0đ:</b> Đấu sai sơ đồ gây chập mạch hoặc không hoàn thành mạch.", 3],
  ["Khả năng vận hành", "<b>3,0đ:</b> Đưa tay (3–6cm) nước chảy ngay, rút tay ngắt dứt khoát; nước chảy gọn vào khay hứng, không rò rỉ.<br><b>2,0đ:</b> Hoạt động đúng nguyên lý nhưng phải chỉnh lại biến trở/đầu vòi hoặc còn bắn nhẹ nước.<br><b>1,0đ:</b> Hoạt động chập chờn, đóng ngắt chưa dứt khoát hoặc nước lên yếu.<br><b>0đ:</b> Mô hình không hoạt động.", 3],
  ["An toàn và vệ sinh", "<b>1,0đ:</b> Tuân thủ nghiêm an toàn điện, súng bắn keo, dao cắt; thu dọn sạch và khô ráo vị trí thực hành.<br><b>0,5đ:</b> Thao tác an toàn nhưng thu dọn dụng cụ, vệ sinh bàn chưa triệt để.<br><b>0đ:</b> Vi phạm quy tắc an toàn hoặc để khu vực thực hành bừa bộn, ướt nước.", 1],
  ["Thời gian và hợp tác nhóm", "<b>1,0đ:</b> Hoàn thành đúng thời gian, phân công hợp lý, mọi thành viên đều tham gia thao tác.<br><b>0,5đ:</b> Hoàn thành trễ nhẹ (&lt; 5 phút) hoặc phân công công việc chưa đồng đều.<br><b>0đ:</b> Không hoàn thành trong thời gian quy định hoặc thiếu hợp tác nhóm.", 1]
];

const REFS = [
  'Thầy giáo công nghệ (@dinhcn5) (2025), “Hướng dẫn làm mô hình rửa tay tự động đơn giản | STEM Công nghệ 8”, TikTok, đăng ngày 04/07/2025, <a href="https://www.tiktok.com/@dinhcn5/video/7523051383809969426" target="_blank" rel="noopener">tiktok.com/@dinhcn5/video/7523051383809969426</a>.',
  'Thế Giới IC, “Hộp Pin, Khay Pin 3xAAA Dây Nối Dài 20cm”, <a href="https://www.thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm" target="_blank" rel="noopener">thegioiic.com/hop-pin-khay-pin-3xaaa-day-noi-dai-20cm</a>.',
  'Thế Giới IC, “Module 1 Relay 5V Kích Mức Cao/Thấp”, <a href="https://www.thegioiic.com/module-1-relay-5v-kich-muc-cao-thap" target="_blank" rel="noopener">thegioiic.com/module-1-relay-5v-kich-muc-cao-thap</a>.',
  'Thế Giới IC, “Máy Bơm Chìm Mini 5V 1.2-1.6L/phút”, <a href="https://www.thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut" target="_blank" rel="noopener">thegioiic.com/may-bom-chim-mini-5v-1-2-1-6l-phut</a>.',
  'Thế Giới IC, “Ống Nước Nhựa Dẻo 6mm Cho Máy Bơm R385”, <a href="https://www.thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385" target="_blank" rel="noopener">thegioiic.com/ong-nuoc-nhua-deo-6mm-cho-may-bom-r385</a>.',
  'Thế Giới IC, “Cảm Biến Vật Cản Hồng Ngoại Khoảng Cách 1-7cm Ngõ Ra TTL”, <a href="https://www.thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl" target="_blank" rel="noopener">thegioiic.com/cam-bien-vat-can-hong-ngoai-khoang-cach-1-7cm-ngo-ra-ttl</a>.',
  'Thế Giới IC, “Dây Bẹ Đực-Cái Dài 20cm”, <a href="https://www.thegioiic.com/day-be-duc-cai-dai-20cm" target="_blank" rel="noopener">thegioiic.com/day-be-duc-cai-dai-20cm</a>.',
  'Bộ Giáo dục và Đào tạo (2018), <i>Chương trình giáo dục phổ thông – Chương trình môn Công nghệ</i> (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018), Hà Nội.',
  'Bộ Giáo dục và Đào tạo (2020), <i>Công văn số 3089/BGDĐT-GDTrH ngày 14/08/2020 về việc triển khai thực hiện giáo dục STEM trong giáo dục trung học</i>, Hà Nội.',
  'Bùi Văn Hồng (Chủ biên), Phan Nguyễn Trúc Phương, Nguyễn Quốc Tiệp (2024), <i>Giáo dục STEM trong giáo dục nghề nghiệp</i>, NXB Đại học Quốc gia TP. Hồ Chí Minh.',
  'Bloom, B. S. (Ed.) (1956), <i>Taxonomy of Educational Objectives, Handbook I: Cognitive Domain</i>, David McKay, New York; Dave, R. H. (1970), “Psychomotor Levels”, Educational Innovators Press.'
];

const QUIZ = [
  {q:"Ở module cảm biến hồng ngoại thông dụng dùng IC LM393, khi có bàn tay chắn phía trước thì chân OUT có trạng thái nào và cần đặt jumper relay ở đâu?", a:["OUT xuống mức thấp (LOW ≈ 0V) → cắm jumper ở L","OUT lên mức cao (HIGH ≈ 5V) → cắm jumper ở H","OUT không đổi mức → tháo bỏ jumper","OUT phát xung xoay chiều → cắm cả H và L"], k:0, e:"Tia hồng ngoại phản xạ về photodiode thu làm IC so sánh LM393 kéo chân OUT xuống mức thấp (LOW ≈ 0V), nên cần cắm cầu nối jumper trên relay ở L (kích mức thấp)."},
  {q:"Hiện tượng relay đóng ngắt liên tục (kêu “tạch tạch”) và bơm chạy giật cục khi đưa tay vào là do nguyên nhân nào?", a:["Ống dẫn nước quá ngắn","Điện áp pin 4,5V yếu bị sụt dưới ngưỡng giữ của cuộn hút relay (định mức 5VDC) khi bơm khởi động","Đặt nhầm khay hứng nước ở phía trước","Biến trở cảm biến chỉnh quá thấp"], k:1, e:"Theo Bảng 6 (mục 9), dòng khởi động của bơm làm áp pin 4,5V yếu tụt dưới ngưỡng giữ của cuộn hút relay 5VDC; cần thay đồng bộ 3 pin AAA mới hoặc dùng nguồn 5VDC ổn định."},
  {q:"Trong mô hình chuẩn của bài thực hành, máy bơm chìm và khay hứng nước được bố trí như thế nào?", a:["Bơm chìm đặt ngay trong khay hứng nước phía trước","Bơm chìm đặt ngập trong cốc nước sạch phía sau hộp; khay nhựa trong đặt ở khoang dưới phía trước để hứng nước","Bơm chìm treo khô ở ngăn trên cùng với relay","Cả bơm và mạch điện đặt chung ở đáy hộp"], k:1, e:"Cốc/hộp nước cấp đặt phía sau chứa nước sạch ngập bơm chìm; hộp nhựa trong ở khoang dưới phía trước chỉ hứng nước chảy xuống; mạch điện ở ngăn khô phía trên."},
  {q:"Nếu mô hình chạy ngược logic (đưa tay vào bơm dừng, rút tay ra bơm lại chạy), cách xử lý đúng và an toàn là gì?", a:["Đảo ngược chiều 3 viên pin AAA","Ngắt nguồn điện, rút cầu nối jumper trên relay đổi sang vị trí còn lại (H ↔ L)","Châm thêm nước vào cốc cấp","Cắt ngắn ống dẫn nước"], k:1, e:"Theo Bảng 6 (mục 3), do jumper H/L đặt ngược mức logic chân OUT của cảm biến; cần ngắt nguồn rồi đổi jumper H ↔ L."},
  {q:"Hai thành bên chữ C của vỏ mô hình được gia công từ tấm bìa carton có kích thước ban đầu bao nhiêu?", a:["2 tấm 30×20cm (khoét hốc mặt trước sâu 12cm)","2 tấm 20×12cm","2 tấm 20×5cm","3 tấm 20×20cm"], k:0, e:"Bộ bìa gồm 2 tấm 30×20cm khoét hốc sâu 12cm làm thành bên chữ C, 3 tấm 20×20cm (đáy, vách đứng, nắp), 2 tấm 20×12cm và 2 tấm 20×5cm."},
  {q:"Chức năng của module relay 5V trong sơ đồ khối máy rửa tay tự động là gì?", a:["Phát và thu tia hồng ngoại","Công tắc điện từ có cách ly opto, dùng tín hiệu dòng nhỏ từ cảm biến để đóng/ngắt tiếp điểm COM–NO cấp nguồn cho bơm","Hút nước trực tiếp đẩy lên vòi","Biến đổi điện áp 4,5V thành 220V"], k:1, e:"Relay cách ly mạch điều khiển với mạch động lực và đóng/ngắt tiếp điểm thường hở COM–NO cho máy bơm."},
  {q:"Khi bơm có tiếng quay nhưng nước không lên hoặc chảy rất yếu, nguyên nhân nào sau đây là phù hợp nhất?", a:["Mực nước trong cốc cấp chưa ngập buồng bơm (gây lọt khí), ống bị gập/hở hoặc pin yếu","Jumper đặt sai vị trí H/L","Cảm biến hỏng LED báo","Mạch bị chập cực (+) và (−)"], k:0, e:"Theo Bảng 6 (mục 5), cần châm nước ngập hoàn toàn thân bơm trong cốc cấp, kiểm tra ống dẫn không gập khúc và thay pin mới."},
  {q:"Relay không ngắt, bơm chạy liên tục dù đã rút tay ra ngoài thường xuất phát từ lỗi nào khi lắp vỏ?", a:["Đấu thiếu dây GND","Biến trở chỉnh quá nhạy hoặc mắt cảm biến bị mép vách bìa carton che khuất gây phản xạ tia hồng ngoại liên tục","Ống nước lồng quá chặt","Cốc nước cấp đặt ở phía sau"], k:1, e:"Theo Bảng 6 (mục 2), mép lỗ bìa carton che trước đầu thu – phát sẽ phản xạ tia hồng ngoại liên tục làm cảm biến luôn báo có vật cản."},
  {q:"Chân OUT của cảm biến hồng ngoại được đấu vào chân nào trên module relay 5V?", a:["DC+","DC−","IN","COM"], k:2, e:"Theo Hình 3, dây tín hiệu nối từ chân OUT của cảm biến vào chân IN của module relay."},
  {q:"Trong mạch động lực (Hình 3), máy bơm chìm được mắc qua cặp cổng vít nào của module relay?", a:["COM và NO (tiếp điểm thường hở)","COM và NC (tiếp điểm thường đóng)","DC+ và DC−","VCC và GND"], k:0, e:"Cút nối (+) → COM; NO → dây (+) bơm; dây (−) bơm → cút nối (−). Nếu đấu nhầm sang NC bơm sẽ chạy ngược trạng thái."},
  {q:"Khi dán ghép các tấm bìa carton bằng súng bắn keo nến, thao tác nào đúng yêu cầu kỹ thuật và an toàn?", a:["Đợi keo trên bìa nguội khô rồi mới ép hai tấm vào nhau","Bắn keo đều, ghép vuông góc ngay khi keo còn nóng chảy, giữ cố định 5–10 giây; đặt súng lên chân đế, không chạm đầu kim loại nóng","Dùng tay miết trực tiếp lên giọt keo vừa bơm ra","Bắn keo phủ kín cả chân cắm và jumper H/L để chống bung"], k:1, e:"Keo phải ghép lúc còn nóng chảy và giữ 5–10 giây; tuyệt đối không chạm đầu súng nóng và không để keo dính vào chân cắm/jumper."},
  {q:"Quy tắc an toàn nào cần tuân thủ khi dùng dao rọc giấy cắt bìa và khi chỉnh sửa mạch điện?", a:["Kéo lưỡi dao hướng về phía tay giữ bìa; vừa cấp nguồn vừa đổi dây","Cắt trên thảm lót, đẩy lưỡi dao xa người, tay giữ bìa lệch khỏi đường cắt; tháo pin ngắt nguồn trước khi chỉnh sửa mạch","Kê bìa lên đùi để cắt; dùng răng tuốt vỏ dây điện","Chỉ cần rút ống nước, không cần tháo pin khi chập mạch"], k:1, e:"Luôn cắt trên thảm cắt, đẩy dao xa người, dùng kìm tuốt dây và tháo pin ngắt nguồn trước mọi thao tác sửa mạch."},
  {q:"Theo Bảng 7, điều kiện để sản phẩm thực hành được công nhận ĐẠT yêu cầu (chuẩn mức 3 – Làm chính xác) là gì?", a:["Tổng điểm từ 5,0/10 trở lên, không cần điều kiện thành phần","Tổng điểm từ 7,0/10 trở lên, trong đó Mạch điện ≥ 2,0đ, Khả năng vận hành ≥ 2,0đ và không vi phạm an toàn","Chỉ cần Vỏ mô hình đạt 2,0đ và hoàn thành sớm","Tổng điểm phải đạt tuyệt đối 10,0/10"], k:1, e:"Bảng 7 quy định: tổng điểm ≥ 7,0/10, đồng thời hai tiêu chí cốt lõi Mạch điện và Khả năng vận hành đều ≥ 2,0 điểm và không vi phạm an toàn."},
  {q:"Chuẩn đầu ra kỹ năng “Thực hiện độc lập, đúng quy trình kỹ thuật, chính xác, không còn thao tác thừa” tương ứng cấp độ nào trong Bảng 3?", a:["Mức 1 – Bắt chước","Mức 2 – Làm được","Mức 3 – Làm chính xác","Mức 5 – Làm thuần thục"], k:2, e:"Mức 3 – Làm chính xác là chuẩn đầu ra kỹ năng cần đạt của bài thực hành."},
  {q:"Hoạt động “chẩn đoán nguyên nhân relay kêu tạch tạch hoặc mạch chạy ngược logic và chọn đúng jumper H/L” thuộc cấp độ nào của thang nhận thức Bloom (Bảng 2)?", a:["1. Biết","2. Hiểu","4. Phân tích","1. Bắt chước"], k:2, e:"Theo Bảng 2, so sánh, phân biệt, chẩn đoán sự cố và lựa chọn cấu hình phù hợp thuộc cấp độ 4 – Phân tích."},
  {q:"Để khắc phục hiện tượng lượng nước chảy ra phụ thuộc thời gian giữ tay lâu hay mau, báo cáo đề xuất hướng cải tiến STEM nào ở mục V?", a:["Thay ống nước to gấp đôi","Thêm mạch tạo trễ (tụ – transistor hoặc module timer) để bơm tự ngắt sau 2–3 giây giúp định lượng nước ổn định","Tăng lên 8 viên pin AAA nối tiếp (12V)","Bỏ cảm biến hồng ngoại, dùng nút nhấn cơ"], k:1, e:"Mục V đề xuất 3 cải tiến: (1) mạch tạo trễ 2–3 giây định lượng nước; (2) công tắc + nguồn USB 5VDC ổn định; (3) vỏ fomex/mica chịu nước khép kín."},
  {q:"Trong giáo án thực hành 3 bước (Bảng 8 – tổng 180 phút), thời lượng dành cho giai đoạn C – Hướng dẫn thường xuyên là bao nhiêu?", a:["15 phút","40 phút","110 phút (100 phút luyện tập + 10 phút thu nhận thông tin, nghiệm thu sơ bộ)","175 phút"], k:2, e:"Phân bổ 180 phút gồm: Ổn định 5′ + A. Dẫn nhập 10′ + B. Hướng dẫn ban đầu 40′ + C. Hướng dẫn thường xuyên 110′ + D. Hướng dẫn kết thúc 15′."},
  {q:"Vì sao mô hình trong bài thực hành không dùng trực tiếp để rửa tay sát khuẩn vệ sinh thực tế?", a:["Vì tia hồng ngoại gây hại cho da tay","Vì mô hình dùng vỏ bìa carton và nước sạch để minh họa nguyên lý tự động hóa, chưa có bình chứa kín và dung dịch sát khuẩn chuyên dụng","Vì điện áp 4,5VDC gây giật","Vì máy bơm chìm không bơm được nước sạch"], k:1, e:"Theo mục III.1 Phần 2, mô hình dùng nước sạch minh họa nguyên lý tự động hóa; muốn dùng thực tế cần cải tiến lên vỏ nhựa fomex/mica khép kín chứa dung dịch rửa tay."}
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

/* ====== TIỆN ÍCH ====== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const esc = s => String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const fmtScore = n => Number(n).toFixed(1).replace(".", ",");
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
    if (titleGa) titleGa.textContent = isHs ? "Phiếu tự đánh giá sản phẩm (Bảng 7)" : "Đánh giá kết quả (Bảng 7) & Hồ sơ sư phạm";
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
    cap: `<b>${p.n}</b> (${p.spec}) — ${p.d}`
  }));
  box.innerHTML = PARTS.map((p,i) => `
    <article class="part" data-c="${p.c}" data-i="${i}" tabindex="0" role="button" aria-expanded="false">
      <div class="part-img-wrap">
        <img src="assets/${p.img}" alt="${p.n}" loading="lazy">
        <button type="button" class="zoom-icon" data-zi="${i}" aria-label="Phóng to ảnh ${p.n}" title="Phóng to ảnh">🔍</button>
      </div>
      <div class="body">
        <span class="tag">${p.c==="dien" ? "Linh kiện điện" : "Vật liệu & dụng cụ"}</span>
        <h4>${p.n}</h4>
        <p class="spec">${p.spec}</p>
        <div class="more">${p.d}${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">Tham khảo thông số (Thế Giới IC) ↗</a>` : ""}</div>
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

  // Render Bảng 4 đầy đủ 20 mục
  const mt = $("#matTable tbody");
  if (mt) {
    mt.innerHTML = MATERIALS_20.map(r => `<tr><td style="text-align:center">${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td style="text-align:center">${r[3]}</td><td style="text-align:center">${r[4]}</td></tr>`).join("");
  }
})();

/* ====== SƠ ĐỒ MẠCH ĐIỆN (HÌNH 3) ====== */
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

/* ====== QUY TRÌNH 12 BƯỚC (BẢNG 5) ====== */
let getDoneSteps = () => [], syncPrintReport = () => {};
(function(){
  const KEY = "ruatay_steps_v1";
  let done = JSON.parse(localStorage.getItem(KEY) || "[]");
  getDoneSteps = () => done.slice();
  let cur = 0;
  const tabs = $("#stepTabs"), view = $("#stepView");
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

/* ====== BẢNG 6 – 10 SAI HỎNG & SỰ CỐ THƯỜNG GẶP ====== */
(function(){
  const box = $("#faults");
  box.innerHTML = FAULTS.map((f,i) => `<div class="fault" data-t="${(f.s+" "+f.c+" "+f.f).toLowerCase()}">
    <button type="button" aria-expanded="false">${i+1}. ${f.s}</button>
    <div class="body"><div><b>Nguyên nhân</b>${f.c}</div><div class="fix"><b>Cách khắc phục / Phòng tránh</b>${f.f}</div></div></div>`).join("");
  $$(".fault button", box).forEach(b => b.onclick = () => {
    const open = b.parentElement.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $("#faultSearch").oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    $$(".fault", box).forEach(el => el.style.display = el.dataset.t.includes(q) ? "" : "none");
  };
})();

/* ====== ĐÁNH GIÁ (BẢNG 7), HỒ SƠ SƯ PHẠM (BẢNG 1–3, BẢNG 8, TLTK) & IN PHIẾU A4 ====== */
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

  // Bảng 8, Bảng 3, Bảng 1, Bảng 2, Tài liệu tham khảo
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

  // Bảng 7 Rubric + Kiểm tra điều kiện ĐẠT mức 3 – Làm chính xác
  $("#rubric").innerHTML = RUBRIC.map((r,i) => `<tr>
    <td style="text-align:center">${i+1}</td>
    <td><b>${r[0]}</b><br><small style="color:var(--muted)">Tối đa ${fmtScore(r[2])}đ</small></td>
    <td class="rub-desc">${r[1]}</td>
    <td><input type="range" min="0" max="${r[2]}" step="0.5" value="0" data-i="${i}" aria-label="Điểm ${r[0]}"><small><b><span id="rv${i}">0,0</span></b> / ${fmtScore(r[2])}</small></td>
  </tr>`).join("");

  const META_KEY = "ruatay_meta_v1";
  const metaSaved = JSON.parse(localStorage.getItem(META_KEY) || "{}");
  const mGroup = $("#metaGroup"), mClass = $("#metaClass");
  if (metaSaved.g) mGroup.value = metaSaved.g;
  if (metaSaved.c) mClass.value = metaSaved.c;

  function evalPass(scores){
    const total = scores.reduce((a, b) => a + b, 0);
    const reasons = [];
    if (total < 7.0) reasons.push("tổng điểm < 7,0");
    if (scores[1] < 2.0) reasons.push("Mạch điện < 2,0đ");
    if (scores[2] < 2.0) reasons.push("Khả năng vận hành < 2,0đ");
    if (scores[3] <= 0) reasons.push("vi phạm An toàn & vệ sinh (0đ)");
    return { total, pass: reasons.length === 0, reasons };
  }

  function buildPrintSheet(){
    const done = getDoneSteps();
    const scores = $$("#rubric input").map(inp => +inp.value);
    const ev = evalPass(scores);
    const grp = esc(mGroup.value.trim()) || "........................................";
    const cls = esc(mClass.value.trim()) || "....................";
    const today = new Date().toLocaleDateString("vi-VN");
    $("#printReport").innerHTML = `
      <div class="pr-head">
        <div><b>TRƯỜNG ĐH CÔNG NGHỆ KỸ THUẬT TP.HCM – VIỆN SƯ PHẠM KỸ THUẬT</b><br><small>Học phần Giáo dục STEM · Công nghệ 8: Thực hành lắp ráp mô hình máy rửa tay tự động</small></div>
        <div class="pr-date">Ngày: ${today}</div>
      </div>
      <h1>PHIẾU ĐÁNH GIÁ SẢN PHẨM (BẢNG 7) &amp; TIẾN ĐỘ QUY TRÌNH</h1>
      <p class="pr-meta"><b>Nhóm / Học sinh:</b> ${grp} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Lớp:</b> ${cls} &nbsp;&nbsp;|&nbsp;&nbsp; <b>Tiến độ quy trình:</b> ${done.length}/${STEPS.length} bước</p>
      <h2>1. Kết quả chấm điểm sản phẩm thực hành (Bảng 7)</h2>
      <table>
        <thead><tr><th>TT</th><th>Tiêu chí</th><th>Điểm tối đa</th><th>Điểm đạt</th></tr></thead>
        <tbody>
          ${RUBRIC.map((r,i) => `<tr><td style="text-align:center">${i+1}</td><td><b>${r[0]}</b></td><td style="text-align:center">${fmtScore(r[2])}</td><td style="text-align:center"><b>${fmtScore(scores[i])}</b></td></tr>`).join("")}
          <tr><td colspan="2" style="text-align:right"><b>Tổng cộng</b></td><td style="text-align:center"><b>10,0</b></td><td style="text-align:center"><b>${fmtScore(ev.total)} / 10,0</b></td></tr>
        </tbody>
      </table>
      <p><b>Kết luận chuẩn đầu ra (Mức 3 – Làm chính xác):</b> ${ev.pass ? "ĐẠT YÊU CẦU (≥ 7,0/10; Mạch điện ≥ 2,0đ; Khả năng vận hành ≥ 2,0đ; đảm bảo an toàn)" : "CHƯA ĐẠT (" + ev.reasons.join("; ") + ")"}</p>
      <h2>2. Bảng kiểm 12 bước quy trình thực hành (Bảng 5)</h2>
      <div class="pr-steps">
        ${STEPS.map((s,i) => `<div class="pr-step">${done.includes(i) ? "☑" : "☐"} <b>Bước ${i+1}:</b> ${s.n}</div>`).join("")}
      </div>
      <p class="pr-sign"><b>Nhận xét &amp; hướng cải tiến STEM của nhóm:</b> .................................................................................................................................<br>....................................................................................................................................................................................................................</p>
      <div class="pr-credit">Học liệu số: vothanhlongne.github.io/may-rua-tay · Thiết kế &amp; phát triển web: Võ Thành Long (Nhóm 4 – Sư phạm Công nghệ, HCM-UTE)</div>
    `;
  }

  const saveMeta = () => { localStorage.setItem(META_KEY, JSON.stringify({g: mGroup.value, c: mClass.value})); buildPrintSheet(); };
  mGroup.oninput = saveMeta; mClass.oninput = saveMeta;

  const upd = () => {
    const scores = $$("#rubric input").map(inp => {
      const v = +inp.value;
      $("#rv" + inp.dataset.i).textContent = fmtScore(v);
      return v;
    });
    const ev = evalPass(scores);
    $("#rubTotal").textContent = fmtScore(ev.total);
    const badge = $("#rubPassBadge");
    if (badge) {
      badge.textContent = ev.pass ? "✔ ĐẠT chuẩn Mức 3 – Làm chính xác" : `Chưa đạt (${ev.reasons.join(", ")})`;
      badge.className = "pass-badge " + (ev.pass ? "ok" : "wait");
    }
    buildPrintSheet();
  };
  $$("#rubric input").forEach(i => { i.oninput = upd; i.onchange = upd; });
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

console.info("%c STEM Công nghệ 8 – Máy rửa tay tự động %c Thiết kế & phát triển web: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) ", "background:#1f3864;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px;font-weight:700", "background:#e8eef8;color:#1f3864;border-radius:0 4px 4px 0;padding:2px 6px");

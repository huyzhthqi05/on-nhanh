const icons = {
  cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5m4-2v6"/>',
  home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book:'<path d="M12 6C9 3 5 4 3 5v14c3-2 7-2 9 0 2-2 6-2 9 0V5c-2-1-6-2-9 1v13"/>',
  cards:'<rect x="5" y="6" width="15" height="14" rx="2"/><path d="M16 3H5a3 3 0 0 0-3 3v10m7-5h7m-7 4h4"/>',
  quiz:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2m-6 9 2 2 4-4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  chart:'<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  spark:'<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  math:'<path d="M5 7h6M8 4v6m6 7h6m-6 3h6M5 15l5 5m0-5-5 5m9-13h6"/>',
  pen:'<path d="m4 16-1 5 5-1L21 7l-4-4L4 16zm10-10 4 4"/>',
  language:'<path d="M3 5h13M9 3v2m4 0c-1 6-5 10-10 12m3-9c1 3 3 5 7 7m1 6 4-10 4 10m-7-3h6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const accountingExam = {
  title:'Phương trình kế toán, chứng từ và định khoản',
  quizQuestions:[
    ['Tổng tài sản của doanh nghiệp được xác định bằng:', ['Nguồn vốn chủ sở hữu − Nợ phải trả','Nguồn vốn kinh doanh − Nợ phải trả','Nguồn vốn chủ sở hữu + Nợ phải trả','Nguồn vốn kinh doanh + Nợ phải trả'],2],
    ['Nợ phải trả của doanh nghiệp được xác định bằng:', ['Tổng tài sản + Tổng nguồn vốn chủ sở hữu','Tổng tài sản − Tổng nguồn vốn chủ sở hữu','Tổng tài sản − Nguồn vốn kinh doanh','Tổng tài sản + Nguồn vốn kinh doanh'],1],
    ['Để nghiên cứu các đối tượng của mình, kế toán sử dụng bao nhiêu phương pháp?', ['3','4','5','6'],1],
    ['Khách hàng trả nợ cho doanh nghiệp bằng chuyển khoản 20 triệu đồng. Nghiệp vụ này sẽ làm cho:', ['Tổng tài sản không thay đổi','Tài sản tăng 20 triệu đồng, nợ phải trả tăng 20 triệu đồng','Tài sản tăng 20 triệu đồng, nợ phải trả giảm 20 triệu đồng','Tài sản tăng 20 triệu đồng, nguồn vốn kinh doanh tăng 20 triệu đồng'],0],
    ['Định khoản trên chứng từ kế toán là:', ['Yếu tố bổ sung','Yếu tố cơ bản','Có thể là yếu tố cơ bản hoặc yếu tố bổ sung','Không thể là yếu tố cơ bản hoặc yếu tố bổ sung'],0],
    ['Theo công dụng, chứng từ kế toán được phân thành:', ['Chứng từ mệnh lệnh, chứng từ thủ tục kế toán, chứng từ liên hợp','Chứng từ mệnh lệnh, chứng từ thủ tục kế toán','Chứng từ mệnh lệnh, chứng từ thủ tục kế toán, chứng từ liên hợp, chứng từ thực hiện','Chứng từ mệnh lệnh, chứng từ liên hợp'],2],
    ['Mua hàng hóa nhập kho, tổng giá thanh toán 220.000.000 đồng, chưa trả tiền cho người bán. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],2],
    ['Tạm ứng cho nhân viên thu mua đi công tác bằng tiền mặt 3.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],0],
    ['Rút 100.000.000 đồng tiền gửi ngân hàng về nhập quỹ tiền mặt. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],0],
    ['Chuyển 200.000.000 đồng tiền gửi ngân hàng để trả nợ người bán. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],3],
    ['Chi tiền mặt trả lương cho người lao động 100.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],3],
    ['Mua nguyên vật liệu nhập kho trị giá 330.000.000 đồng, đã thanh toán bằng tiền gửi ngân hàng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],0],
    ['Chi tiền mặt trả lương cho người lao động. Kế toán ghi nhận:', ['Nợ TK 334 / Có TK 112','Nợ TK 336 / Có TK 111','Nợ TK 334 / Có TK 111','Nợ TK 111 / Có TK 334'],2],
    ['Hàng hóa gửi đi bán tháng trước không bán được, đem về nhập kho. Kế toán ghi nhận:', ['Nợ TK 156 / Có TK 154','Nợ TK 157 / Có TK 156','Nợ TK 156 / Có TK 157','Nợ TK 151 / Có TK 156'],2],
    ['Công ty B mua 1.000 kg vật liệu với giá hóa đơn 121.000.000 đồng, gồm thuế GTGT 10%. Chi phí vận chuyển, bốc dỡ đã chi bằng tiền mặt là 3.000.000 đồng, chưa bao gồm thuế GTGT đầu vào được khấu trừ. Công ty tính thuế theo phương pháp khấu trừ. Tổng giá trị vật liệu nhập kho là bao nhiêu?', ['121.000.000 đồng','124.000.000 đồng','110.000.000 đồng','113.000.000 đồng'],3],
    ['Mua lô nguyên vật liệu A giá chưa thuế GTGT 100.000.000 đồng, thuế suất 10%. Người bán chiết khấu thương mại 5% trên giá chưa thuế. Chi phí vận chuyển về nhập kho là 2.000.000 đồng. Công ty tính thuế theo phương pháp khấu trừ. Tổng giá trị vật liệu nhập kho là bao nhiêu?', ['107.000.000 đồng','97.000.000 đồng','102.000.000 đồng','95.000.000 đồng'],1],
    ['Vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 5/1 nhập 300 kg, đơn giá 12. Ngày 20/1 xuất 500 kg. Theo phương pháp nhập trước, xuất trước, tổng giá trị xuất kho ngày 20/1 là bao nhiêu?', ['5.300','5.200','5.000','5.400'],2],
    ['Số dư bên Có của TK 214 – Hao mòn TSCĐ được trình bày trên Báo cáo tình hình tài chính bằng cách:', ['Ghi âm bên phần tài sản','Ghi âm bên phần nguồn vốn','Ghi bình thường bên phần tài sản','Ghi bình thường bên phần nguồn vốn'],0],
    ['Số liệu trên Báo cáo tình hình tài chính phản ánh:', ['Doanh thu và chi phí','Tài sản và nguồn vốn','Tài sản, nguồn vốn, doanh thu và chi phí','Tài sản, doanh thu'],2,'Chấm theo phương án tô vàng trong ảnh. Theo cách hiểu thông thường, Báo cáo tình hình tài chính phản ánh tài sản và nguồn vốn.'],
    ['Tạm ứng cho giám đốc đi công tác Hà Nội bằng tiền mặt 10 triệu đồng. Nghiệp vụ này sẽ làm cho:', ['Tổng tài sản không thay đổi','Tài sản giảm 10 triệu đồng, nợ phải trả giảm 10 triệu đồng','Tài sản tăng 10 triệu đồng, nguồn vốn chủ sở hữu tăng 10 triệu đồng','Tài sản giảm 10 triệu đồng, nguồn vốn chủ sở hữu giảm 10 triệu đồng'],0]
  ],
  shortQuestions:[
    ['Bổ sung vốn đầu tư của chủ sở hữu từ nguồn vốn đầu tư xây dựng cơ bản 160.000.000 đồng. Định khoản nghiệp vụ.', 'Nợ TK 441: 160.000.000 đồng. Có TK 411: 160.000.000 đồng.'],
    ['Chi tiền mặt trả lương cho cán bộ công nhân viên 100.000.000 đồng. Định khoản nghiệp vụ.', 'Nợ TK 334: 100.000.000 đồng. Có TK 111: 100.000.000 đồng.'],
    ['Mua nguyên vật liệu nhập kho, giá gồm thuế GTGT 10% là 38.500.000 đồng, thanh toán bằng chuyển khoản. Doanh nghiệp tính thuế GTGT theo phương pháp trực tiếp. Định khoản nghiệp vụ.', 'Nợ TK 152: 38.500.000 đồng. Có TK 112: 38.500.000 đồng.'],
    ['Chuyển tiền gửi ngân hàng trả nợ vay ngắn hạn 150.000.000 đồng. Định khoản nghiệp vụ.', 'Nợ TK 341: 150.000.000 đồng. Có TK 112: 150.000.000 đồng.']
  ]
};

const majors = [
  {name:'Logistics & Quản lý chuỗi cung ứng', icon:'book', colors:['#efe7ff','#7444dc'], topics:[
    {id:'kinh-te-van-tai', title:'Kinh Tế Vận Tải', exams:[
      {title:'Chi phí vận tải', quiz:['Khoản nào thường biến đổi theo quãng đường xe chạy?','Chi phí nhiên liệu','Tiền thuê văn phòng','Phí đăng ký xe hằng năm'], short:['Chi phí chuyến là 2 triệu đồng và tải thực tế là 5 tấn. Chi phí trên mỗi tấn là bao nhiêu?','400.000 đồng/tấn.'], essay:['Phân tích ảnh hưởng của chiều về xe rỗng đến chi phí vận tải.','Xe vẫn phát sinh chi phí ở chiều về. Phân tích chi phí cả vòng xe và khả năng tìm hàng chiều về.']},
      {title:'Năng suất vận tải', quiz:['Đơn vị nào đo khối lượng luân chuyển hàng hóa?','Tấn-km','Tấn','Km'], short:['Xe chở 8 tấn đi 150 km. Khối lượng luân chuyển là bao nhiêu?','1.200 tấn-km.'], essay:['So sánh phương án đi một chuyến đầy tải với hai chuyến ít tải hơn.','So sánh chi phí, thời hạn giao hàng và mức sử dụng tải trọng.']}
    ]},
    {id:'nguyen-ly-ke-toan-1', title:'Nguyên Lý Kế Toán 1', exams:[
      {...accountingExam, essay:['Giải thích thay đổi của phương trình kế toán khi doanh nghiệp vay tiền và nhận tiền vào tài khoản ngân hàng.','Tiền gửi ngân hàng và nợ phải trả tăng cùng số tiền. Vốn chủ sở hữu giữ nguyên.']},
      {title:'Ghi sổ kép', quizQuestions:[
        ["“Doanh thu và thu nhập chỉ được ghi nhận khi có bằng chứng chắc chắn về khả năng thu được lợi ích kinh tế” thuộc nguyên tắc nào?",["Nguyên tắc doanh thu","Nguyên tắc nhất quán","Nguyên tắc thận trọng","Nguyên tắc phù hợp"],2],
        ["Nội dung của nguyên tắc thận trọng là gì?",["Lập dự phòng nhưng không lập quá lớn","Không đánh giá cao hơn giá trị của tài sản và các khoản thu nhập","Không đánh giá thấp hơn giá trị của nợ phải trả và chi phí","Cả A, B và C"],3],
        ["Kế toán quản trị là phân hệ kế toán có đặc điểm nào?",["Thông tin về những sự kiện đang và sắp xảy ra","Không mang tính pháp lệnh, có tính thích ứng và linh hoạt","Thông tin gắn liền với từng bộ phận, từng chức năng hoạt động","Cả A, B và C"],3],
        ["Yêu cầu “dễ hiểu” đối với thông tin kế toán là gì?",["Có thể so sánh thông tin giữa các kỳ kế toán","Thông tin trình bày trong báo cáo tài chính phải rõ ràng, dễ hiểu","Thông tin phải phản ánh đúng các nghiệp vụ xảy ra","Phải phản ánh ngay khi nghiệp vụ kinh tế phát sinh"],1],
        ["Để ghi chép số lượng sản phẩm do mỗi công nhân sản xuất ra, kế toán có thể sử dụng chứng từ nào?",["Hợp đồng giao khoán","Bảng chấm công làm thêm giờ","Phiếu xác nhận sản phẩm hoàn thành","Bảng chấm công"],2],
        ["Các khoản đem đi cầm cố, ký quỹ, ký cược ngắn hạn thuộc nhóm nào?",["Tài sản","Nợ phải trả","Vốn chủ sở hữu","Tài sản và nợ phải trả"],0],
        ["Trong hóa đơn giá trị gia tăng, yếu tố nào là bắt buộc?",["Số lượng, thành tiền hàng mua","Ngày, tháng, năm","Phương thức thanh toán","Cả A và B"],3],
        ["Nguyên tắc kế toán nào đề cập đến những sai sót nhỏ không ảnh hưởng đến bản chất của báo cáo tài chính?",["Phù hợp","Doanh thu","Thận trọng","Trọng yếu"],3],
        ["Có bao nhiêu phương pháp tính giá hàng xuất kho theo tài liệu?",["2","3","4","5"],1],
        ["Yếu tố nào sau đây không phải là yếu tố bắt buộc của một hóa đơn bán hàng?",["Ngày, tháng, năm","Tên, địa chỉ người bán và người mua","Phương thức bán hàng","Tên, số lượng, giá trị hàng"],2],
        ["Những yếu tố cơ bản của một chứng từ kế toán là gì?",["Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh","Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày tháng năm lập chứng từ","Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày tháng năm lập chứng từ, chỉ tiêu về số lượng và giá trị","Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày tháng năm lập chứng từ, chỉ tiêu về số lượng và giá trị, chữ ký và con dấu của cá nhân, tổ chức liên quan"],3],
        ["Khi kiểm tra nội dung chứng từ, cần kiểm tra những gì?",["Việc tính toán số liệu trên chứng từ","Tính hợp pháp của nghiệp vụ kinh tế phản ánh trên chứng từ","Quy mô nghiệp vụ có đúng mức phê chuẩn hay không","Cả A, B và C"],3],
        ["Để sao chụp nghiệp vụ thu tiền, kế toán cần sử dụng chứng từ nào theo tài liệu?",["Phiếu thu","Biên lai thu tiền","Hóa đơn thu tiền","Cả A, B và C"],3],
        ["Nguyên tắc nào yêu cầu ghi nhận tài sản, công nợ, chi phí và doanh thu theo thời điểm phát sinh, bất kể thời điểm thực tế thu hoặc chi tiền?",["Cơ sở dồn tích","Doanh thu","Thận trọng","Giá gốc"],0],
        ["Theo tài liệu, kế toán có bao nhiêu đối tượng nghiên cứu?",["2","3","4","5"],2]
      ], short:['Khi mua hàng hóa nhập kho bằng tiền mặt theo phương pháp kê khai thường xuyên, bỏ qua thuế, ghi Có tài khoản nào?','Ghi Có tài khoản Tiền mặt.'], essay:['Phân tích bút toán khi thanh toán khoản nợ nhà cung cấp bằng chuyển khoản.','Ghi Nợ khoản phải trả người bán và ghi Có tiền gửi ngân hàng cùng số tiền.']},
      {title:'Nguyên tắc và chứng từ kế toán', quizQuestions:[
        ["Khi ghi nhận một khoản doanh thu, phải ghi nhận khoản chi phí tương ứng đã tạo ra doanh thu đó. Đây là nguyên tắc nào?",["Doanh thu","Nhất quán","Trọng yếu","Phù hợp"],3],
        ["Những yếu tố cơ bản của một chứng từ kế toán là gì?",["Tên, số hiệu chứng từ và nội dung nghiệp vụ phát sinh","Tên, số hiệu chứng từ, nội dung nghiệp vụ phát sinh và ngày lập chứng từ","Tên, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày lập chứng từ và chỉ tiêu về số lượng, giá trị","Tên, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày lập chứng từ, chỉ tiêu về số lượng, giá trị, chữ ký và con dấu của cá nhân, tổ chức liên quan"],3],
        ["Kế toán tài chính là phân hệ kế toán có những đặc điểm nào?",["Thông tin về những sự kiện đã xảy ra","Có tính pháp lệnh và phải có độ tin cậy cao","Thông tin gắn liền với phạm vi kế toán doanh nghiệp","Cả A, B và C"],3],
        ["Theo nguyên tắc cơ sở dồn tích, phát biểu nào sau đây đúng?",["Doanh thu và chi phí được ghi nhận vào lúc thực tế thu hoặc chi tiền","Báo cáo tài chính được lập trên giả định doanh nghiệp sẽ hoạt động liên tục","Việc ghi nhận doanh thu và chi phí phải phù hợp","Tất cả đều sai"],3],
        ["Để ghi chép số lượng sản phẩm do mỗi công nhân sản xuất ra, kế toán có thể sử dụng chứng từ nào?",["Hợp đồng giao khoán","Bảng chấm công làm thêm giờ","Phiếu xác nhận sản phẩm hoàn thành","Bảng chấm công"],2],
        ["Ứng trước tiền cho người bán thuộc nhóm nào?",["Tài sản","Phải trả cho người bán","Vốn chủ sở hữu","Vừa tài sản, vừa vốn chủ sở hữu"],1,"Phương án B chỉ tài khoản 331 – Phải trả cho người bán. Khoản ứng trước được ghi bên Nợ của tài khoản này và thường được trình bày là tài sản trên báo cáo tài chính."],
        ["Theo tài liệu, chứng từ kế toán ở một doanh nghiệp bao gồm những nhóm nào?",["Chứng từ tiền lương, tiền và hàng tồn kho","Chứng từ tiền lương, tiền, hàng tồn kho và tài sản cố định","Chứng từ tiền lương, tiền, hàng tồn kho, tài sản cố định và bán hàng","Phiếu thu, phiếu chi và hóa đơn GTGT"],2],
        ["Nguyên tắc kế toán nào đề cập đến những sai sót nhỏ không ảnh hưởng đến bản chất của báo cáo tài chính?",["Phù hợp","Doanh thu","Thận trọng","Trọng yếu"],3],
        ["Theo tài liệu, có bao nhiêu phương pháp tính giá hàng xuất kho?",["2","3","4","5"],1],
        ["Theo tài liệu, kế toán có bao nhiêu đối tượng nghiên cứu?",["2","3","4","5"],2],
        ["Quy định nào sau đây đúng về việc lập chứng từ kế toán?",["Chỉ được phép lập một lần cho mỗi nghiệp vụ phát sinh","Có thể lập lại nếu bị mất hoặc thất lạc","Lập khi có yêu cầu của các bên liên quan trong nghiệp vụ","Lập khi cần thiết"],0],
        ["Khi kiểm tra nội dung chứng từ, cần kiểm tra những gì?",["Việc tính toán số liệu trên chứng từ","Tính hợp pháp của nghiệp vụ kinh tế phản ánh trên chứng từ","Quy mô nghiệp vụ có đúng mức phê chuẩn hay không","Cả A, B và C"],3],
        ["Đơn vị bán mặt hàng chịu thuế GTGT và tính thuế theo phương pháp khấu trừ sẽ lập chứng từ nào khi bán hàng?",["Hóa đơn GTGT","Hóa đơn bán hàng thông thường","Hóa đơn bán lẻ","Cả A, B và C"],0],
        ["Nguyên tắc nào yêu cầu căn cứ vào giá thực tế tại thời điểm phát sinh khi tính toán tài sản, công nợ, chi phí và doanh thu, bất kể giá thị trường?",["Cơ sở dồn tích","Doanh thu","Thận trọng","Giá gốc"],3],
        ["Để sao chụp nghiệp vụ giao nhận tài sản cố định, kế toán sử dụng chứng từ nào theo tài liệu?",["Biên bản bàn giao tài sản cố định","Biên bản giao nhận tài sản cố định","Thẻ tài sản cố định","Cả A, B và C"],3]
      ]},
      {title:'Tính giá và phương pháp hạch toán', quizQuestions:[
        ["Tài khoản chi phí là tài khoản có kết cấu như thế nào?",["Giống tài khoản nguồn vốn nhưng không có số dư","Giống tài khoản tài sản nhưng không có số dư","Giống tài khoản nguồn vốn","Giống tài khoản tài sản"],1],
        ["Nhập mua nguyên vật liệu chưa thanh toán tiền cho người bán thuộc trường hợp nào?",["Một tài sản giảm, một nguồn vốn giảm","Một nguồn vốn tăng, một nguồn vốn khác giảm","Một tài sản tăng, một tài sản khác giảm","Một tài sản tăng, một nguồn vốn tăng"],3],
        ["Chi phí sản xuất dở dang cuối kỳ là 50.000, chi phí nguyên vật liệu trực tiếp 225.000, chi phí nhân công trực tiếp 125.000, chi phí sản xuất chung 150.000 và chi phí bán hàng 158.000. Đầu kỳ không có sản phẩm dở dang. Tổng giá thành sản xuất của lô sản phẩm hoàn thành là bao nhiêu?",["525.500","376.500","450.000","420.000"],2],
        ["Một công ty có vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 8/1 nhập kho 300 kg, đơn giá 10. Ngày 10/1 xuất kho 500 kg. Theo phương pháp nhập trước, xuất trước, tổng giá trị vật liệu xuất kho ngày 10/1 là bao nhiêu? Đơn vị tính: 1.000 đồng.",["5.300","5.200","5.000","6.000"],2],
        ["Công ty M mua một tài sản cố định hữu hình với giá chưa có thuế GTGT 10% là 500 triệu đồng. Chi phí chạy thử là 2 triệu đồng, đã gồm thuế GTGT 10%. Doanh nghiệp nộp thuế GTGT theo phương pháp trực tiếp. Nguyên giá của tài sản cố định này là bao nhiêu?",["467,5 triệu đồng","498 triệu đồng","500 triệu đồng","552 triệu đồng"],3],
        ["Công thức tính giá vật tư, hàng hóa mua ngoài là gì?",["Giá nhập kho = Giá mua trên hóa đơn + các khoản thuế không được hoàn lại + chi phí mua − các khoản giảm trừ hàng mua","Giá nhập kho = Giá mua trên hóa đơn + các khoản thuế không được hoàn lại + chi phí mua + các khoản giảm trừ hàng mua","Giá nhập kho = Giá mua trên hóa đơn + các khoản thuế không được hoàn lại + thuế GTGT đầu vào + chi phí mua − các khoản giảm trừ hàng mua","Giá nhập kho = Giá mua trên hóa đơn − các khoản thuế không được hoàn lại + thuế GTGT đầu vào + chi phí mua − các khoản giảm trừ hàng mua"],0],
        ["Tổng giá thành sản phẩm hoàn thành trong kỳ được tính theo công thức nào?",["Chi phí sản xuất dở dang đầu kỳ + chi phí sản xuất phát sinh trong kỳ + chi phí sản xuất dở dang cuối kỳ","Chi phí sản xuất dở dang đầu kỳ + chi phí sản xuất phát sinh trong kỳ − chi phí sản xuất dở dang cuối kỳ","Chi phí mua hàng đầu kỳ + chi phí sản xuất phát sinh trong kỳ − chi phí sản xuất dở dang cuối kỳ","Chi phí sản xuất phát sinh trong kỳ − chi phí sản xuất dở dang cuối kỳ"],1],
        ["Hạch toán kế toán có chức năng gì?",["Thông tin","Kiểm tra","Thông tin và kiểm tra","Ghi chép"],2],
        ["Hạch toán kế toán bắt buộc sử dụng loại thước đo nào?",["Thước đo giá trị","Thước đo hiện vật","Thước đo lao động","Thước đo hiện vật và lao động"],0],
        ["Theo đề bài, giá trị ghi sổ của tài sản cố định được gọi là gì?",["Nguyên giá","Giá trị còn lại","Hao mòn lũy kế","Bảng giá"],0],
        ["Phương pháp nào cung cấp thông tin và kiểm tra khái quát tình hình tài sản, kết quả kinh doanh của đơn vị hạch toán trong từng thời kỳ nhất định?",["Phương pháp chứng từ","Phương pháp tài khoản và ghi kép","Phương pháp tính giá","Phương pháp tổng hợp và cân đối"],3],
        ["Chỉ tiêu doanh thu thuần trên Báo cáo kết quả hoạt động kinh doanh được tính như thế nào?",["Doanh thu tiêu thụ trừ các khoản giảm trừ doanh thu","Doanh thu khác trừ các khoản giảm trừ doanh thu","Doanh thu tiêu thụ","Doanh thu tiêu thụ cộng các khoản giảm trừ doanh thu"],0],
        ["Sản phẩm dở dang là những sản phẩm nào?",["Đang trên dây chuyền công nghệ sản xuất","Đã hoàn thành","Đang bán","Đã bán"],0],
        ["Trình tự tính giá bao gồm các bước nào?",["Tập hợp và phân bổ chi phí","Tổng hợp và tính giá trị ghi sổ","Tổng hợp các chi phí thực tế và tính toán xác định giá trị thực tế của tài sản","Tập hợp, phân bổ chi phí, tổng hợp các chi phí thực tế và tính toán xác định giá trị thực tế của tài sản"],3],
        ["Số tiền ứng trước cho người bán được trình bày trên Báo cáo tình hình tài chính ở phần nào?",["Tài sản","Nguồn vốn","Ngoài Báo cáo tình hình tài chính","Doanh thu"],1,"Bài chấm theo đáp án tô vàng trong tài liệu. Trên Báo cáo tình hình tài chính, số trả trước cho người bán thường được trình bày ở phần tài sản."],
        ["Giá thành đơn vị được tính bằng công thức nào?",["Tổng giá thành chia cho tổng số lượng sản phẩm hoàn thành nhập kho","Tổng chi phí sản xuất chia cho tổng số lượng sản phẩm hoàn thành nhập kho","Tổng giá thành chia cho tổng số lượng sản phẩm dở dang","Tổng chi phí sản xuất chia cho tổng số lượng sản phẩm dở dang"],0],
        ["Chi phí sản xuất trong đơn vị thường bao gồm những khoản mục nào?",["Chi phí nguyên vật liệu chính trực tiếp và chi phí nhân công trực tiếp","Chi phí nguyên vật liệu chính trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung","Chi phí nguyên vật liệu trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung","Chi phí nguyên vật liệu trực tiếp và chi phí sản xuất chung"],2],
        ["Khi nhập khẩu vật tư, hàng hóa, thuế nhập khẩu phải nộp được tính vào đâu?",["Chi phí sản xuất","Chi phí bán hàng","Chi phí quản lý doanh nghiệp","Giá nhập kho"],3],
        ["Hạch toán kế toán sử dụng những phương pháp nào?",["Phương pháp chứng từ kế toán","Phương pháp tài khoản và ghi kép","Phương pháp tính giá","Phương pháp tổng hợp và cân đối, phương pháp chứng từ, phương pháp tài khoản và ghi kép, phương pháp tính giá"],3],
        ["Tài sản có tính hai mặt. Một mặt là sự hiện hữu của tài sản, mặt còn lại là gì?",["Nợ phải trả","Nguồn hình thành tài sản","Nguồn vốn chủ sở hữu","Vay"],1]
      ]},
      {title:'Hạch toán nghiệp vụ và tính giá', quizQuestions:[
        ["Khi mua nguyên vật liệu về nhập kho, kế toán ghi:",["Nợ TK 152","Có TK 153","Nợ TK 621","Có TK 152"],0],
        ["Trường hợp nào dưới đây doanh nghiệp được phép ghi nhận doanh thu?",["Xuất kho hàng hóa lên xe vận chuyển đến cho khách hàng","Xuất kho hàng hóa giao cho đại lý","Xuất kho hàng hóa gửi đi bán cho khách hàng","Xuất kho hàng hóa tiêu thụ trực tiếp, khách hàng đã thanh toán bằng chuyển khoản"],2,"Chấm theo phương án tô vàng. Chỉ xuất kho gửi hàng chưa đủ điều kiện ghi nhận doanh thu. Phương án D mô tả một giao dịch bán trực tiếp đã thanh toán."],
        ["Ngày 01/01/N, doanh nghiệp trả trước bằng tiền mặt 120 triệu đồng tiền thuê nhà cho 12 tháng, từ 01/01/N đến 31/12/N. Chi phí thuê nhà ghi nhận trong tháng 1 là bao nhiêu?",["120 triệu đồng","60 triệu đồng","10 triệu đồng","Không ghi nhận chi phí thuê nhà trong tháng 01/N"],2],
        ["Nợ phải trả của doanh nghiệp được xác định bằng:",["Nợ ngắn hạn + Tài sản ngắn hạn","Tổng tài sản − Nguồn vốn chủ sở hữu","Tổng tài sản − Nguồn vốn kinh doanh","Nợ dài hạn + Tài sản dài hạn"],1],
        ["Tổng tài sản của doanh nghiệp được xác định bằng:",["Nguồn vốn chủ sở hữu − Nợ phải trả","Nguồn vốn kinh doanh − Tài sản dài hạn","Tài sản ngắn hạn + Tài sản dài hạn","Tổng tài sản − Nợ phải trả"],2],
        ["Có bao nhiêu phương pháp hạch toán kế toán?",["3","4","5","6"],1],
        ["Khách hàng trả nợ cho doanh nghiệp bằng chuyển khoản 20 triệu đồng. Nghiệp vụ này làm cho:",["Tổng tài sản không thay đổi","Tài sản tăng 20 triệu đồng, nợ phải trả tăng 20 triệu đồng","Tài sản tăng 20 triệu đồng, nợ phải trả giảm 20 triệu đồng","Tài sản tăng 20 triệu đồng, nguồn vốn kinh doanh tăng 20 triệu đồng"],0],
        ["Doanh nghiệp chuyển khoản trả lương cho cán bộ công nhân viên 120 triệu đồng. Nghiệp vụ này làm cho:",["Tài sản không thay đổi","Tài sản tăng 120 triệu đồng, nguồn vốn tăng 120 triệu đồng","Tài sản giảm 10 triệu đồng, vốn chủ sở hữu giảm 120 triệu đồng","Tài sản giảm 120 triệu đồng, nợ phải trả giảm 120 triệu đồng"],3],
        ["Doanh nghiệp tạm ứng bằng tiền mặt 10 triệu đồng cho giám đốc đi công tác Hà Nội. Nghiệp vụ này làm cho:",["Tổng tài sản không thay đổi","Tài sản giảm 10 triệu đồng, nợ phải trả giảm 10 triệu đồng","Tài sản tăng 10 triệu đồng, nguồn vốn tăng 10 triệu đồng","Tài sản tăng 10 triệu đồng, nguồn vốn giảm 10 triệu đồng"],0],
        ["Doanh nghiệp nhận vốn góp liên doanh bằng một tài sản cố định hữu hình trị giá 100 triệu đồng. Nghiệp vụ này làm cho:",["Tài sản không thay đổi","Tài sản tăng 100 triệu đồng, vốn chủ sở hữu tăng 100 triệu đồng","Tài sản tăng 100 triệu đồng, nợ phải trả tăng 100 triệu đồng","Tài sản tăng 100 triệu đồng, nguồn vốn giảm 100 triệu đồng"],1],
        ["Hạch toán kế toán có các chức năng nào?",["Thông tin và hoạch định","Thông tin và kiểm tra","Hoạch định và kiểm tra","Hoạch định và dự báo"],1],
        ["Trình tự tính giá bao gồm các bước nào?",["Tập hợp và phân bổ chi phí","Tổng hợp và tính giá trị ghi sổ","Tập hợp chi phí","Tập hợp và phân bổ chi phí, tổng hợp và tính giá trị ghi sổ"],3],
        ["Công thức phân bổ chi phí liên quan đến nhiều đối tượng tính giá là gì?",["Chi phí phân bổ cho đối tượng i = (Tổng chi phí cần phân bổ ÷ Tổng tiêu thức phân bổ của các đối tượng) × Tiêu thức phân bổ của đối tượng i","Chi phí phân bổ cho đối tượng i = (Tổng chi phí cần phân bổ ÷ Tổng tiêu thức phân bổ của các đối tượng) × Tổng tiêu thức phân bổ","Chi phí phân bổ cho đối tượng i = (Tổng tiêu thức phân bổ của các đối tượng ÷ Tổng chi phí cần phân bổ) × Tổng tiêu thức phân bổ đối tượng","Chi phí phân bổ cho đối tượng i = (Tổng chi phí cần phân bổ ÷ Tổng tiêu thức phân bổ của các đối tượng) × Tổng tiêu thức phân bổ của tất cả đối tượng"],0],
        ["Công ty ABC nhận vốn góp liên doanh bằng một tài sản cố định hữu hình có nguyên giá tại đơn vị góp vốn là 320 triệu đồng. Hội đồng liên doanh định giá tài sản 300 triệu đồng. Chi phí vận chuyển, chạy thử trước khi đưa vào sử dụng là 1,2 triệu đồng. Giá trị ghi sổ của tài sản là bao nhiêu?",["321,2 triệu đồng","301,2 triệu đồng","300 triệu đồng","320 triệu đồng"],0,"Chấm theo phương án tô vàng. Nếu lấy giá trị được hội đồng định giá làm cơ sở, nguyên giá là 300 + 1,2 = 301,2 triệu đồng."],
        ["Khách hàng ứng trước tiền hàng cho doanh nghiệp bằng tiền gửi ngân hàng 100 triệu đồng. Nghiệp vụ này thuộc quan hệ đối ứng kế toán loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],0,"Chấm theo phương án tô vàng. Nếu khoản ứng trước làm tăng tiền gửi ngân hàng và tăng nghĩa vụ với khách hàng, nghiệp vụ thuộc loại 3 theo cách phân loại tài sản và nguồn vốn cùng tăng."],
        ["Chứng từ bắt buộc phải có các yếu tố nào sau đây?",["Yếu tố cơ bản","Yếu tố bổ sung","Ngày chứng từ, tên chứng từ, chữ ký và con dấu của cơ quan liên quan","Quan hệ đối ứng tài khoản trên chứng từ, hình thức thanh toán"],0],
        ["Công ty A có vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 05/01 nhập 300 kg, đơn giá 11. Ngày 20/01 xuất 500 kg. Theo phương pháp FIFO, giá trị vật liệu xuất kho ngày 20/01 là bao nhiêu?",["5.300","5.200","5.000","5.100"],2],
        ["Khi nhập khẩu vật tư, hàng hóa, thuế nhập khẩu phải nộp được tính vào đâu?",["Chi phí sản xuất","Chi phí bán hàng","Chi phí quản lý doanh nghiệp","Giá nhập kho"],3],
        ["Các phương pháp tính giá hàng xuất kho là gì?",["Nhập trước xuất trước, nhập sau xuất trước, bình quân","Nhập trước xuất trước, nhập sau xuất trước, bình quân gia quyền, giá đích danh","Nhập trước xuất sau, bình quân gia quyền, giá đích danh, nhập trước xuất trước","Bình quân gia quyền, giá đích danh, nhập trước xuất trước"],3],
        ["Tài khoản 214 có kết cấu như thế nào?",["Số dư bên Nợ, phát sinh tăng bên Nợ, phát sinh giảm bên Có","Số dư bên Có, phát sinh tăng bên Có, phát sinh giảm bên Nợ","Số dư bên Nợ, phát sinh tăng bên Có, phát sinh giảm bên Nợ","Số dư bên Có, phát sinh tăng bên Nợ, phát sinh giảm bên Có"],1]
      ]},
      {title:'Định khoản và quan hệ đối ứng', quizQuestions:[
        ["Tạm ứng cho nhân viên thu mua đi công tác bằng tiền mặt. Kế toán ghi nhận:",["Nợ TK 136 / Có TK 111","Nợ TK 138 / Có TK 111","Nợ TK 141 / Có TK 111","Nợ TK 111 / Có TK 141"],2],
        ["Số dư của tài khoản cấp 1 bằng:",["Tổng số dư của tất cả tài khoản cấp 2","Tổng số dư của tất cả sổ chi tiết tài khoản","Tổng số phát sinh của tài khoản cấp 2","Tổng số phát sinh của tất cả sổ chi tiết tài khoản"],0],
        ["Doanh nghiệp chuyển khoản ứng trước cho người bán 150.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],3,"Chấm theo đáp án trong ảnh. Nếu khoản ứng trước được xét là tài sản và tiền gửi ngân hàng giảm, đây là quan hệ loại 1."],
        ["Bổ sung nguồn vốn kinh doanh từ lợi nhuận chưa phân phối. Kế toán ghi nhận:",["Nợ TK 421 / Có TK 411","Nợ TK 411 / Có TK 421","Nợ TK 222 / Có TK 411","Nợ TK 411 / Có TK 222"],0],
        ["Doanh nghiệp chuyển khoản ứng trước cho người bán. Kế toán ghi nhận:",["Nợ TK 131 / Có TK 112","Nợ TK 141 / Có TK 112","Nợ TK 331 / Có TK 112","Nợ TK 112 / Có TK 331"],2],
        ["Chi phí sản xuất trong đơn vị thường bao gồm những khoản mục nào?",["Chi phí nguyên vật liệu chính trực tiếp và chi phí nhân công trực tiếp","Chi phí nguyên vật liệu chính trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung","Chi phí nguyên vật liệu trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung","Chi phí nguyên vật liệu chính trực tiếp, chi phí nhân công trực tiếp và chi phí quản lý doanh nghiệp"],2],
        ["Bổ sung vốn chủ sở hữu từ nguồn vốn đầu tư xây dựng cơ bản. Kế toán ghi nhận:",["Nợ TK 411 / Có TK 421","Nợ TK 411 / Có TK 414","Nợ TK 414 / Có TK 411","Nợ TK 441 / Có TK 411"],3],
        ["Mua một tài sản cố định hữu hình chưa thanh toán cho người bán. Kế toán ghi nhận:",["Nợ TK 211 / Có TK 331","Nợ TK 211 / Có TK 341","Nợ TK 211 / Có TK 336","Nợ TK 336 / Có TK 211"],0],
        ["Khách hàng chuyển khoản ứng trước cho doanh nghiệp 50.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],0,"Chấm theo đáp án trong ảnh. Nếu tiền gửi ngân hàng và nghĩa vụ với khách hàng cùng tăng, đây là quan hệ loại 3."],
        ["Nếu giá trị sản phẩm dở dang đầu kỳ và cuối kỳ đều bằng 0, khi chi phí sản xuất tăng gấp đôi thì tổng giá thành sản phẩm hoàn thành sẽ:",["Giảm một nửa","Tăng gấp đôi","Không thay đổi","Thay đổi không theo tỷ lệ nào"],1],
        ["Một đơn vị có tổng giá thành ghi trong tài liệu là 90.000 đồng và giá trị sản phẩm dở dang đầu kỳ 30.000.000 đồng. Chi phí nguyên vật liệu trực tiếp, nhân công trực tiếp và sản xuất chung trong kỳ lần lượt là 20.000.000, 30.000.000 và 20.000.000 đồng. Chi phí bán hàng là 10.000.000 đồng. Giá trị sản phẩm dở dang cuối kỳ là bao nhiêu?",["0 đồng","10.000.000 đồng","20.000.000 đồng","30.000.000 đồng"],0,"Phương án A được tô vàng. Dòng tổng giá thành trong ảnh ghi «90000đ» và không nhất quán với đáp án; vì vậy câu này không đủ dữ kiện đáng tin cậy để tự tính."],
        ["Xuất nguyên vật liệu đi gia công với giá xuất kho 100.000.000 đồng. Tiền gia công 20.000.000 đồng chưa thuế GTGT 10%. Chi phí vận chuyển, bốc dỡ đã gồm thuế GTGT 10% là 1.100.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Tổng giá trị vật liệu nhập kho là bao nhiêu?",["132.000.000 đồng","121.000.000 đồng","121.100.000 đồng","123.100.000 đồng"],3],
        ["Vay ngắn hạn ngân hàng 150.000.000 đồng và nhập quỹ tiền mặt. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],2],
        ["Vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 5/1 nhập 300 kg, đơn giá 15. Ngày 20/1 xuất 500 kg. Theo FIFO, tổng giá trị vật liệu xuất ngày 20/1 là bao nhiêu?",["5.000","7.500","6.500","6.000"],0],
        ["Khách hàng chuyển khoản ứng trước cho doanh nghiệp. Kế toán ghi nhận:",["Nợ TK 112 / Có TK 131","Nợ TK 141 / Có TK 112","Nợ TK 112 / Có TK 331","Nợ TK 131 / Có TK 112"],0],
        ["Nhận vốn góp liên doanh bằng tiền mặt 300.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],2],
        ["Mua ô tô vận tải giá chưa thuế GTGT là 580.000.000 đồng, thuế suất 10%. Lệ phí trước bạ là 2% trên giá thanh toán. Chi phí lắp đặt, bốc dỡ, chạy thử là 12.000.000 đồng. Công ty tính thuế GTGT theo phương pháp trực tiếp. Nguyên giá ô tô là bao nhiêu?",["592.000.000 đồng","662.760.000 đồng","604.760.000 đồng","638.000.000 đồng"],1],
        ["Đơn vị có tổng giá thành là 90.000.000 đồng. Sản phẩm dở dang đầu kỳ bằng một nửa chi phí sản xuất phát sinh, còn sản phẩm dở dang cuối kỳ bằng ba phần tư chi phí đó. Chi phí sản xuất phát sinh trong kỳ là bao nhiêu?",["120.000.000 đồng","130.000.000 đồng","125.000.000 đồng","135.000.000 đồng"],0],
        ["Chi phí vận chuyển hai loại vật liệu A và B là 1.200.000 đồng. Vật liệu A nặng 8.000 kg, giá mua 10.000.000 đồng; vật liệu B nặng 4.000 kg, giá mua 20.000.000 đồng. Nếu phân bổ theo trọng lượng, giá nhập kho của mỗi loại là bao nhiêu?",["A: 10.400.000 đồng; B: 20.800.000 đồng","A: 10.800.000 đồng; B: 20.400.000 đồng","A: 10.000.000 đồng; B: 20.000.000 đồng","A: 11.200.000 đồng; B: 21.200.000 đồng"],1],
        ["Tài khoản phân tích (tài khoản chi tiết) có đặc điểm nào?",["Có kết cấu giống tài khoản tổng hợp của cùng đối tượng","Có kết cấu ngược với tài khoản tổng hợp của cùng đối tượng","Chỉ được sử dụng trong phân tích tài chính doanh nghiệp","Tùy tài khoản chi tiết mà có kết cấu giống hoặc ngược với tài khoản tổng hợp của cùng đối tượng"],3]
      ]},
      {title:'Cơ sở dồn tích và giá nhập kho', quizQuestions:[
        ["Cơ sở dồn tích yêu cầu điều gì?",["Phải ghi nhận các khoản thực thu","Phải ghi nhận các khoản thực chi","Phải ghi nhận các khoản như bán hàng chưa thu được tiền và mua hàng chưa trả tiền","Không ghi nhận các khoản như bán hàng chưa thu được tiền và mua hàng chưa trả tiền"],2],
        ["Để xác định đúng kết quả kinh doanh, kế toán phải tuân thủ nguyên tắc nào?",["Thận trọng","Trọng yếu","Nhất quán","Phù hợp"],3],
        ["Đối tượng nào sau đây là đối tượng của kế toán trong doanh nghiệp?",["Khoản tiền kế toán trưởng cho nhân viên vay","Xe máy của nhân viên đang gửi trong bãi xe của doanh nghiệp","Nhà văn phòng mà doanh nghiệp đang cho thuê","Ô tô riêng của giám đốc mua để đi lại"],2],
        ["Thuế giá trị gia tăng đầu vào được khấu trừ thuộc nhóm nào?",["Nợ phải trả","Vốn chủ sở hữu","Các khoản phải thu","Các khoản đầu tư tài chính"],2],
        ["Công cụ, dụng cụ thuộc nhóm nào?",["Hàng tồn kho","Tiền và tương đương tiền","Các khoản phải thu","Các khoản đầu tư tài chính"],0],
        ["Mua tài sản cố định hữu hình đưa vào sử dụng. Giá mua chưa thuế GTGT 10% là 50.000.000 đồng, chi phí vận chuyển chưa thuế GTGT 5% là 1.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp khấu trừ. Nguyên giá là bao nhiêu?",["51.000.000 đồng","55.000.000 đồng","56.000.000 đồng","50.000.000 đồng"],0],
        ["Mua nguyên vật liệu nhập kho, đã thanh toán bằng chuyển khoản 77.000.000 đồng, gồm thuế GTGT 10%. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Kế toán ghi bên Nợ tài khoản nào, số tiền bao nhiêu?",["TK 112: 70.000.000 đồng","TK 112: 77.000.000 đồng","TK 152: 70.000.000 đồng","TK 152: 77.000.000 đồng"],3],
        ["Hàng hóa mua đi đường tháng trước về nhập kho, trị giá chưa thuế GTGT 10% là 25.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Kế toán ghi bên Có tài khoản nào, số tiền bao nhiêu?",["TK 156: 27.500.000 đồng","TK 156: 27.500.000 đồng","TK 151: 27.500.000 đồng","TK 151: 25.000.000 đồng"],2,"Hai phương án A và B trùng nhau trong ảnh. Bút toán là Nợ TK 156 / Có TK 151: 27.500.000 đồng."],
        ["Chi tiền mặt trả lương cho người lao động 100.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],3],
        ["Nguyên tắc ghi chép trên tài khoản nguồn vốn là gì?",["Số phát sinh tăng trong kỳ và số dư cuối kỳ ghi Nợ","Số phát sinh tăng trong kỳ và số dư đầu kỳ ghi Có","Số phát sinh giảm trong kỳ và số dư cuối kỳ ghi Nợ","Số phát sinh giảm trong kỳ và số dư cuối kỳ ghi Có"],1],
        ["Vay ngắn hạn ngân hàng 150.000.000 đồng về nhập quỹ tiền mặt. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],2],
        ["Nhận vốn góp liên doanh bằng tiền mặt 300.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],2],
        ["Khách hàng chuyển khoản ứng trước cho doanh nghiệp 50.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],0,"Chấm theo phương án tô vàng. Nếu tiền gửi ngân hàng và nghĩa vụ với khách hàng cùng tăng, đây là quan hệ loại 3."],
        ["Doanh nghiệp chuyển khoản ứng trước cho người bán 150.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],3,"Chấm theo phương án tô vàng. Nếu khoản ứng trước làm tăng tài sản và giảm tiền gửi ngân hàng, đây là quan hệ loại 1."],
        ["Bổ sung vốn chủ sở hữu từ nguồn vốn đầu tư xây dựng cơ bản. Kế toán ghi nhận:",["Nợ TK 411 / Có TK 421","Nợ TK 411 / Có TK 414","Nợ TK 414 / Có TK 411","Nợ TK 441 / Có TK 411"],3],
        ["Theo tài liệu, các phương pháp tính giá hàng xuất kho là gì?",["Nhập trước, xuất trước; kỹ thuật giá bán lẻ; bình quân gia quyền","Nhập trước, xuất trước; kỹ thuật giá bán lẻ; bình quân gia quyền; thực tế đích danh","Nhập trước, xuất trước; bình quân gia quyền; thực tế đích danh","Nhập sau, xuất trước; bình quân gia quyền; thực tế đích danh"],2],
        ["Vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 5/1 nhập kho 300 kg, đơn giá 12. Ngày 20/1 xuất kho 500 kg. Theo FIFO, tổng giá trị vật liệu xuất ngày 20/1 là bao nhiêu?",["5.300","5.200","5.000","5.100"],2],
        ["Công ty mua một tài sản cố định hữu hình giá chưa thuế GTGT 10% là 425 triệu đồng. Lệ phí trước bạ là 5 triệu đồng, chi phí chạy thử là 2 triệu đồng đã gồm thuế GTGT 10%. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Nguyên giá là bao nhiêu?",["467,5 triệu đồng","432,2 triệu đồng","432 triệu đồng","474,5 triệu đồng"],3],
        ["Mua một lô vật liệu giá chưa thuế GTGT là 100.000.000 đồng, thuế suất 10%. Chiết khấu thương mại 5% trên giá chưa thuế, chi phí vận chuyển nhập kho 2.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp khấu trừ. Tổng giá nhập kho là bao nhiêu?",["107.000.000 đồng","97.000.000 đồng","102.000.000 đồng","95.000.000 đồng"],1],
        ["Mua một lô vật liệu giá chưa thuế GTGT là 100.000.000 đồng, thuế suất 10%. Chiết khấu thương mại 5% trên giá chưa thuế, chi phí vận chuyển nhập kho 2.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Tổng giá nhập kho là bao nhiêu?",["107.000.000 đồng","97.000.000 đồng","102.000.000 đồng","106.500.000 đồng"],0,"Chấm theo phương án tô vàng. Nếu giá tính thuế đã trừ chiết khấu, kết quả là 95.000.000 × 1,10 + 2.000.000 = 106.500.000 đồng (D)."]
      ]}
    ]},
    {id:'kinh-te-vi-mo', title:'Căn Bản Kinh Tế Vĩ Mô', exams:[
      {title:'Tổng sản phẩm trong nước', quiz:['Theo phương pháp chi tiêu, thành phần nào của GDP phản ánh xuất khẩu trừ nhập khẩu?','Xuất khẩu ròng','Đầu tư','Tiêu dùng hộ gia đình'], short:['Tiêu dùng là 500, đầu tư là 100, chi tiêu chính phủ là 120 và xuất khẩu ròng là −20. GDP là bao nhiêu?','700, tính bằng 500 + 100 + 120 − 20.'], essay:['Giải thích vì sao GDP danh nghĩa có thể tăng dù sản lượng không đổi.','GDP danh nghĩa được tính theo giá hiện hành. Mức giá tăng có thể làm GDP danh nghĩa tăng dù sản lượng giữ nguyên.']},
      {title:'Lạm phát', quiz:['Lạm phát mô tả hiện tượng nào?','Mức giá chung tăng theo thời gian','Giá của một mặt hàng tăng một lần','Sản lượng tăng liên tục'], short:['Chỉ số giá tiêu dùng tăng từ 100 lên 105. Tỷ lệ lạm phát là bao nhiêu?','5%, tính bằng (105 − 100) ÷ 100 × 100%.'], essay:['Phân biệt lạm phát do cầu kéo và do chi phí đẩy, mỗi loại cho một ví dụ.','Cầu kéo xuất hiện khi tổng cầu tăng mạnh. Chi phí đẩy xuất hiện khi chi phí đầu vào tăng, chẳng hạn giá nhiên liệu tăng.']}
    ]},
    {id:'gioi-thieu-logistics', title:'Giới Thiệu Logistics & Quản lý Chuỗi cung Ứng', exams:[
      {title:'Dòng hàng trong chuỗi cung ứng', quiz:['Hoạt động nào thuộc logistics đầu ra?','Giao thành phẩm cho khách hàng','Mua nguyên liệu để sản xuất','Tuyển dụng nhân viên'], short:['Nêu ba dòng chính trong chuỗi cung ứng.','Dòng hàng hóa, dòng thông tin và dòng tài chính.'], essay:['Mô tả hành trình của một đơn hàng từ lúc đặt đến khi giao.','Trình bày các bước tiếp nhận đơn, kiểm tra tồn kho, lấy hàng, đóng gói, vận chuyển và xác nhận giao hàng.']},
      {title:'Mức độ phục vụ khách hàng', quiz:['OTIF cho biết điều gì?','Tỷ lệ đơn giao đúng hạn và đủ số lượng','Tỷ lệ hàng tồn hư hỏng','Mức chi phí lưu kho'], short:['Trong 100 đơn, 94 đơn giao đúng hạn và đủ số lượng. OTIF là bao nhiêu?','94%.'], essay:['Đề xuất cách cải thiện tỷ lệ giao đúng hạn và đủ số lượng.','Kiểm tra nguyên nhân thiếu hàng và giao trễ, cải thiện dự báo, cập nhật tồn kho và theo dõi năng lực vận tải.']}
    ]}
  ]}
];
const durationMinutes = 30;
const modes = [
  {id:'quiz', label:'Trắc nghiệm', icon:'quiz'},
  {id:'short', label:'Trả lời ngắn', icon:'pen'},
  {id:'essay', label:'Tự luận', icon:'book'}
];
const pages = [['home','Tổng quan','home'],['majors','Ngành học','book'],['account','Tài khoản','user']];
const view = document.querySelector('#view');
const nav = document.querySelector('#nav');
const date = new Intl.DateTimeFormat('vi-VN',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
document.querySelector('#date').innerHTML = icon('calendar') + date;
const accountsKey = 'on-nhanh-accounts-v1';
const sessionKey = 'on-nhanh-session-v1';
function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
const cloudConfig = window.onNhanhFirebaseConfig;
let cloud;
let cloudReady = false;
let stopWatching;
let cloudRows = [];
let account = cloudConfig ? null : readStorage(accountsKey,[]).find(item=>item.email===readStorage(sessionKey,null)) ?? null;
let accountView = 'menu';
const resultsKey = () => account ? 'on-nhanh-exams-v1:'+account.email : 'on-nhanh-exams-v1';
let results = cloudConfig ? {} : readStorage(resultsKey(), {});
let page = 'home';
let majorIndex = null;
let subjectIndex = null;
let mode = null;
let started = false;
let topicIndex = null;
let submission = null;
let showDetails = false;
const examsFor = (major, subject) => majors[major].topics[subject].exams;
const hasFormat = (exam, format) => Boolean(exam[format] || exam[format+'Questions']);
const subjectTotal = subject => subject.exams.reduce((sum,exam)=>sum+modes.filter(format=>hasFormat(exam,format.id)).length,0);
const totalFor = major => major.topics.reduce((sum, subject) => sum + subjectTotal(subject), 0);
const total = majors.reduce((sum, major) => sum + totalFor(major), 0);
const key = (major, subject, format, examIndex) =>
  [majors[major].topics[subject].id, format, examIndex].join(':');
const countFor = (major, index) => major.topics.reduce((sum, _, subject) =>
  sum + modes.reduce((count, format) => count + examsFor(index, subject).filter((exam, examIndex) =>
    hasFormat(exam,format.id) && Object.hasOwn(results, key(index, subject, format.id, examIndex))).length, 0), 0);
const button = (label, action, style='primary') => '<button type="button" class="'+style+'" data-action="'+action+'">'+label+'</button>';
const tile = (symbol, colors=['#efe7ff','#7444dc']) => '<span class="tile-icon" style="--bg:'+colors[0]+';--fg:'+colors[1]+'">'+icon(symbol)+'</span>';
const intro = (title, detail) => '<div class="intro"><h1 tabindex="-1">'+title+'</h1><p>'+detail+'</p></div>';
const card = (title, description, footer, action, symbol, colors) =>
  '<button type="button" class="card" data-action="'+action+'">'+tile(symbol,colors)+'<h3>'+title+'</h3><p>'+description+'</p><footer><span>'+footer+'</span>'+icon('arrow')+'</footer></button>';
const majorCards = () => '<div class="cards">'+majors.map((major,index) =>
  card(major.name,major.topics.map(topic=>topic.title).join(' · '),totalFor(major)+' đề','major:'+index,major.icon,major.colors)).join('')+'</div>';
const stats = done => '<div class="stats'+(account?'':' guest-stats')+'">'+[
  ['book','Ngành học',majors.length],
  ['quiz','Đề ôn tập',total],
  ['chart','Đề đã nộp',done+'/'+total]
].slice(0,account?3:2).map(([symbol,label,value])=>'<div class="stat">'+tile(symbol)+'<div><small>'+label+'</small><b>'+value+'</b></div></div>').join('')+'</div>';
const meter = value => '<div class="meter" role="progressbar" aria-label="Tỉ lệ đề đã nộp" aria-valuenow="'+value+'"><span style="width:'+value+'%"></span></div>';
nav.innerHTML = pages.map(([id,label,symbol])=>button(icon(symbol)+label,id,'nav-button')).join('');

function questionsFor(topic, format) {
  if (format==='quiz' && topic.quizQuestions) return topic.quizQuestions;
  if (format==='short' && topic.shortQuestions) return topic.shortQuestions.map(([prompt,answer])=>[prompt,[answer],0]);
  const [prompt,...answers]=topic[format];
  return [[prompt,answers,0]];
}

function exam(major, subject, format, topic) {
  const questions=questionsFor(topic,format.id);
  const quiz=format.id==='quiz';
  const heading=intro('Đề '+(topicIndex+1)+' · '+topic.title,major.name+' · '+subject.title+' · '+format.label);
  if (submission===null) {
    const fields=questions.map(([prompt,answers],q)=>{
      const name='answer-'+q;
      const offset=topic.quizQuestions?0:topicIndex%answers.length;
      const options=answers.map((_, index)=>(index+answers.length-offset)%answers.length);
      const inputs=quiz
        ? options.map((index,letter)=>'<label class="option"><input required type="radio" name="'+name+'" value="'+index+'"> '+String.fromCharCode(65+letter)+'. '+answers[index]+'</label>').join('')
        : '<label for="'+name+'">Câu trả lời của bạn</label><textarea required maxlength="'+Math.floor(9000/questions.length)+'" name="'+name+'" id="'+name+'" rows="'+(format.id==='essay'?7:3)+'"></textarea>';
      return '<fieldset><legend>Câu '+(q+1)+'. '+prompt+'</legend>'+inputs+'</fieldset>';
    }).join('');
    return heading+'<form id="exam" class="panel activity">'+fields+'<button class="primary" type="submit">Nộp bài</button></form>';
  }
  const correct=questions.filter(([, , answer],q)=>submission[q]===String(answer)).length;
  const summary=quiz ? 'Đúng '+correct+'/'+questions.length+' câu' +
    ' · '+(10*correct/questions.length).toLocaleString('vi-VN',{maximumFractionDigits:2})+'/10 điểm' : 'Bài làm đã kết thúc.';
  const details=showDetails ? '<section class="result-details" aria-labelledby="detail-title"><h3 id="detail-title" tabindex="-1">Kết quả chi tiết</h3>'+
    questions.map(([prompt,answers,answer,note],q)=>{
      const status=!submission[q]?'Chưa trả lời':quiz?(submission[q]===String(answer)?'Chính xác':'Chưa đúng'):'Đã trả lời';
      return '<article><h4>Câu '+(q+1)+'. '+prompt+'</h4><p><b>'+status+'</b></p><p>Bài làm của bạn</p>'+
        '<p class="written-answer" data-answer="'+q+'"></p><p><b>'+(quiz?'Đáp án đúng':'Gợi ý tự đối chiếu')+
        '</b></p><p>'+answers[answer]+'</p>'+(note?'<p>'+note+'</p>':'')+'</article>';
    }).join('')+'</section>' : '';
  return heading+'<section class="panel activity"><h2 tabindex="-1">Kết quả bài làm</h2><p>'+summary+'</p>'+
    '<div class="actions result-actions">'+button('Làm lại','redo','secondary')+
    button('Xem kết quả','details')+button('Trở về','mode:'+mode,'secondary')+'</div>'+syncLabel()+details+'</section>';
}

function localPasswordKey(password, salt) {
  const bytes = new TextEncoder().encode(password);
  return crypto.subtle.importKey('raw',bytes,'PBKDF2',false,['deriveBits']).then(secret=>
    crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(salt),iterations:600000,hash:'SHA-256'},secret,256)
  ).then(bits=>Array.from(new Uint8Array(bits)));
}

function authScreen() {
  return button('← Tổng quan','home','link')+
    intro('Đăng nhập',cloudConfig?'Dùng tài khoản được cấp để xem tiến độ trên các thiết bị.':'Đăng nhập bằng tài khoản đã lưu trong trình duyệt này.')+
    '<p class="auth-notice" role="status">Vui lòng đăng nhập để truy cập các mục học tập và xem tiến độ.</p>'+
    '<form id="auth" class="panel activity auth-form">'+
    '<label>Email<input name="email" type="email" required maxlength="254" autocomplete="username"></label>'+
    '<label>Mật khẩu<input name="password" type="password" required maxlength="128" autocomplete="current-password"></label>'+
    '<p class="auth-error" role="alert"></p><button class="primary" type="submit">Đăng nhập</button></form>';
}

function renderAccount(done) {
  const back=button('← Tài khoản','account','link');
  if (accountView==='login') {
    view.innerHTML=authScreen();
  } else if (accountView==='profile') {
    view.innerHTML=back+intro('Hồ sơ','Thông tin tài khoản của bạn.')+
      '<section class="panel activity"><dl class="account-info"><dt>Họ và tên</dt><dd id="account-name"></dd><dt>Email</dt><dd id="account-email"></dd></dl></section>';
    view.querySelector('#account-name').textContent=account.name;
    view.querySelector('#account-email').textContent=account.email;
  } else if (accountView==='progress') {
    const importButton = cloud && legacyProgress().length ? button('Nhập tiến độ từ trình duyệt này','import-progress','secondary') : '';
    view.innerHTML = back+intro('Tiến độ học tập','Xem số đề đã nộp theo từng ngành.')+syncLabel()+importButton+stats(done)+'<section class="panel"><h2>Kết quả theo ngành</h2>'+majors.map((major,index)=>{
      const count=countFor(major,index);
      return '<div class="progress-row"><div><b>'+major.name+'</b><span>'+count+'/'+totalFor(major)+' đề</span></div>'+meter(Math.round(count/totalFor(major)*100))+'</div>';
    }).join('')+'</section>';
    if (cloudConfig && cloudRows.length) {
      view.insertAdjacentHTML('beforeend','<section class="panel activity"><h2>Lịch sử làm bài</h2><ul id="attempt-history"></ul></section>');
      const list=view.querySelector('#attempt-history');
      const labels=new Map(majors.flatMap((major, majorIndex)=>major.topics.flatMap((subject, subjectIndex)=>
        modes.flatMap(format=>subject.exams.map((_, index)=>[
          key(majorIndex,subjectIndex,format.id,index),subject.title+' · '+format.label+' · Đề '+(index+1)
        ]))
      )));
      for (const row of [...cloudRows].sort((a,b)=>b.submittedAt-a.submittedAt)) {
        const item=document.createElement('li');
        const status=row.correct===null?'Đã nộp':row.correct?'Đúng':'Sai';
        item.textContent=[labels.get(row.examKey) ?? row.examKey,status,
          row.submittedAt ? new Date(row.submittedAt).toLocaleString('vi-VN') : 'Tiến độ đã nhập'].join(' · ');
        list.append(item);
      }
    }
  } else {
    view.innerHTML=intro('Tài khoản','Quản lý hồ sơ và tiến độ học tập.')+
      '<div class="cards">'+card('Hồ sơ','Xem tên và email đăng ký','Xem hồ sơ','account:profile','user')+
      card('Đăng xuất','Kết thúc phiên đăng nhập trên trình duyệt này','Đăng xuất','logout','user')+
      card('Tiến độ','Theo dõi số đề đã nộp theo ngành','Xem tiến độ','account:progress','chart')+'</div>';
  }
}

async function submitAuth(form) {
  const data=new FormData(form);
  const email=data.get('email').trim().toLowerCase();
  const password=data.get('password');
  const error=form.querySelector('.auth-error');
  const submit=form.querySelector('[type="submit"]');
  if (submit.disabled) return;
  error.textContent='';
  submit.disabled=true;
  try {
    if (cloudConfig) {
      if (!cloudReady) {
        error.textContent='Chưa kết nối được Firebase. Vui lòng thử tải lại trang.';
        return;
      }
      const credential=await cloud.login(email,password);
      applyCloudAccount(credential.user ?? credential);
      return;
    }
    const candidate=readStorage(accountsKey,[]).find(item=>item.email===email);
    if (!candidate || (await localPasswordKey(password,candidate.salt)).some((byte,index)=>byte!==candidate.verifier[index])) {
      error.textContent='Email hoặc mật khẩu chưa đúng.';
      return;
    }
    if (!form.isConnected) return;
    localStorage.setItem(sessionKey,JSON.stringify(email));
    account=candidate;
    results=readStorage(resultsKey(),{});
    accountView='menu';
    render();
    view.querySelector('h1').focus();
  } catch {
    error.textContent=cloudConfig
      ? 'Không thể đăng nhập. Hãy kiểm tra email, mật khẩu và kết nối mạng.'
      : 'Không thể lưu hoặc mở tài khoản trên trình duyệt này.';
  } finally {
    submit.disabled=false;
  }
}

function render() {
  document.querySelector('#crumb').textContent = pages.find(item=>item[0]===page)[1];
  for (const item of nav.querySelectorAll('button')) {
    if (item.dataset.action===page) item.setAttribute('aria-current','page');
    else item.removeAttribute('aria-current');
  }
  document.querySelector('.profile b').textContent=account?.name ?? 'Bạn học';
  document.querySelector('.avatar').textContent=account?.name.slice(0,1).toUpperCase() ?? 'B';
  const done = majors.reduce((sum, major, index)=>sum+countFor(major,index),0);
  if (page==='home') {
    view.innerHTML = '<section class="hero"><img class="hero-art" src="hero.webp" alt=""><div class="hero-content"><span class="badge">'+icon('spark')+' GÓC ÔN TẬP</span><h1>Học hôm nay,<br><span>nhớ lâu hơn.</span></h1><p>Chọn ngành học và làm đề theo hình thức bạn muốn ôn.</p>'+button('Chọn ngành học '+icon('arrow'),'majors')+'</div></section>'+stats(done)+'<section><div class="section-head"><h2>Ngành học</h2></div>'+majorCards()+'</section>';
  } else if (page==='account') {
    if (!account) accountView='login';
    renderAccount(done);
  } else if (majorIndex===null) {
    view.innerHTML = intro('Ngành học','Chọn ngành bạn muốn ôn tập.')+majorCards();
  } else {
    const major=majors[majorIndex];
    const subject=major.topics[subjectIndex];
    const format=modes.find(item=>item.id===mode);
    if (!subject) {
      view.innerHTML = button('← Ngành học','majors','link')+intro(major.name,'Chọn môn học bạn muốn ôn tập.')+
        '<div class="cards">'+major.topics.map((item,index)=>card(item.title,'',subjectTotal(item)+' đề',
          'subject:'+index,'book',major.colors)).join('')+'</div>';
    } else if (!format) {
      view.innerHTML = button('← '+major.name,'major:'+majorIndex,'link')+intro(subject.title,'Chọn hình thức làm bài.')+
        '<div class="cards">'+modes.map(item=>card(item.label,{
          quiz:'Chọn đáp án đúng',short:'Viết câu trả lời ngắn',essay:'Trình bày và giải thích câu trả lời'
        }[item.id],subject.exams.filter(exam=>hasFormat(exam,item.id)).length+' đề','mode:'+item.id,item.icon,major.colors)).join('')+'</div>';
    } else if (!started) {
      const exams=examsFor(majorIndex,subjectIndex);
      view.innerHTML = button('← '+subject.title,'subject:'+subjectIndex,'link')+intro(format.label,'Chọn đề bạn muốn làm.')+
        '<div class="cards">'+exams.map((topic,index)=>hasFormat(topic,mode)?card('Đề '+(index+1),topic.title,
          Object.hasOwn(results,key(majorIndex,subjectIndex,mode,index))?'Đã nộp':questionsFor(topic,mode).length+' câu hỏi','topic:'+index,format.icon,major.colors):'').join('')+'</div>';
      if (topicIndex!==null) {
        view.insertAdjacentHTML('beforeend','<dialog class="panel exam-notice" aria-labelledby="exam-notice-title"><h2 id="exam-notice-title">Đề '+(topicIndex+1)+'</h2><p>'+exams[topicIndex].title+'</p><dl><div><dt>Số lượng câu hỏi</dt><dd>'+questionsFor(exams[topicIndex],mode).length+' câu</dd></div><div><dt>Thời gian</dt><dd>'+durationMinutes+' phút</dd></div></dl><div class="actions">'+button('Quay lại','mode:'+mode,'secondary')+button('Bắt đầu làm bài','start')+'</div></dialog>');
        const dialog=view.querySelector('dialog');
        const trigger=view.querySelector('[data-action="topic:'+topicIndex+'"]');
        trigger.focus();
        dialog.addEventListener('close',()=>{
          if(dialog.isConnected) topicIndex=null;
        });
        dialog.showModal();
      }
    } else {
      const topic=examsFor(majorIndex,subjectIndex)[topicIndex];
      view.innerHTML = (submission===null ? button('← Danh sách đề','mode:'+mode,'link') : '')+
        exam(major,subject,format,topic);
      for (const response of view.querySelectorAll('[data-answer]')) {
        const index=Number(response.dataset.answer);
        const answer=submission[index];
        response.textContent=answer ? (mode==='quiz' ? questionsFor(topic,mode)[index][1][Number(answer)] : answer) : 'Bỏ trống';
      }
    }
  }
}

function warnBeforeUnload(event) {
  event.preventDefault();
  event.returnValue = true;
}

function completeExam(form) {
  const questions=questionsFor(examsFor(majorIndex,subjectIndex)[topicIndex],mode);
  const data=new FormData(form);
  submission=questions.map((_,index)=>String(data.get('answer-'+index) ?? '').trim());
  const examKey=key(majorIndex,subjectIndex,mode,topicIndex);
  const correct=mode==='quiz'?questions.every(([, , answer],index)=>submission[index]===String(answer)):null;
  results[examKey]={correct};
  if (cloud && account?.uid) {
    syncStatus='Chờ đồng bộ';
    cloud.save(account.uid,{examKey,answer:submission.length===1?submission[0]:submission.join("\n\n"),correct,submittedAt:Date.now()}).catch(()=>{
      updateSyncStatus('Chưa lưu được kết quả lên Firebase.');
    });
  } else {
    try { localStorage.setItem(resultsKey(),JSON.stringify(results)); } catch {}
  }
  window.removeEventListener('beforeunload',warnBeforeUnload);
  render();
  view.querySelector('.activity h2').focus();
}

function confirmExit() {
  view.insertAdjacentHTML('beforeend','<dialog class="panel exam-notice" aria-labelledby="exit-title"><h2 id="exit-title">Kết thúc bài làm?</h2><p>Nếu đồng ý, các câu đã trả lời sẽ được nộp và bạn sẽ chuyển đến kết quả bài làm.</p><div class="actions">'+
    '<button type="button" class="secondary" data-action="continue" autofocus>Tiếp tục làm</button>'+button('Đồng ý','finish')+'</div></dialog>');
  const dialog=view.querySelector('dialog');
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
}

document.addEventListener('click',event=>{
  const control=event.target.closest('button[data-action]');
  if (!control) return;
  const [action,arg]=control.dataset.action.split(':');
  const form=view.querySelector('#exam');
  if (form) {
    if (action==='continue') view.querySelector('dialog')?.close();
    else if (action==='finish') completeExam(form);
    else if (!view.querySelector('dialog[open]')) confirmExit();
    return;
  }
  if (action==='details') {
    showDetails=true;
    render();
    view.querySelector('#detail-title').focus();
    return;
  }
  if (action==='import-progress' && cloud && account?.uid) {
    control.disabled=true;
    updateSyncStatus('Chờ đồng bộ tiến độ đã nhập');
    cloud.importProgress(account.uid,legacyProgress()).catch(()=>{
      control.disabled=false;
      updateSyncStatus('Không thể nhập tiến độ.');
    });
    return;
  }
  if (!account && action!=='home') {
    page='account';
    accountView='login';
  } else if (action==='logout') {
    if (cloud) {
      control.disabled=true;
      cloud.logout().catch(()=>{control.disabled=false;});
      return;
    }
    localStorage.removeItem(sessionKey);
    account=null;
    results=readStorage(resultsKey(),{});
    accountView='login';
  } else if (pages.some(item=>item[0]===action)) {
    if (action==='account') accountView=arg ?? 'menu';
    page=action;
    majorIndex=subjectIndex=mode=topicIndex=null;
  } else if(action==='major') {
    page='majors';
    majorIndex=Number(arg);
    subjectIndex=mode=topicIndex=null;
  } else if(action==='subject') {
    subjectIndex=Number(arg);
    mode=topicIndex=null;
  } else if(action==='mode') {
    mode=arg;
    topicIndex=null;
  } else if(action==='topic') {
    topicIndex=Number(arg);
  }
  started=action==='start' || action==='redo';
  submission=null;
  showDetails=false;
  if (started) window.addEventListener('beforeunload',warnBeforeUnload);
  render();
  window.scrollTo(0,0);
  if (action!=='topic') view.querySelector('h1')?.focus({preventScroll:true});
});

view.addEventListener('submit',event=>{
  if (event.target.id==='auth') {
    event.preventDefault();
    void submitAuth(event.target);
    return;
  }
  if (event.target.id!=='exam') return;
  event.preventDefault();
  const blank=[...event.target.querySelectorAll('textarea')].find(field=>!field.value.trim());
  if (blank) {
    blank.focus();
    return;
  }
  completeExam(event.target);
});
render();

function syncLabel() {
  return cloudConfig ? '<p id="sync-status" role="status">'+syncStatus+'</p>' : '';
}

function updateSyncStatus(message) {
  syncStatus=message;
  const label=view.querySelector('#sync-status');
  if (label) label.textContent=message;
}

function legacyProgress() {
  const local=readStorage('on-nhanh-exams-v1:'+account.email.toLowerCase(),{});
  return majors.flatMap((major, majorIndex)=>major.topics.flatMap((subject, subjectIndex)=>
    modes.flatMap(format=>subject.exams.flatMap((_, examIndex)=>{
      const examKey=key(majorIndex,subjectIndex,format.id,examIndex);
      return Object.hasOwn(local,examKey) ? [{
        examKey,answer:null,correct:typeof local[examKey]?.correct==='boolean'?local[examKey].correct:null,submittedAt:null
      }] : [];
    }))
  ));
}

function applyCloudAccount(user) {
  const uid=user?.uid ?? null;
  const sameAccount=(account?.uid ?? null)===uid;
  account=user ? {uid,email:user.email,name:user.displayName || user.email} : null;
  if (!sameAccount) {
    stopWatching?.();
    cloudRows=[];
    results={};
    accountView=user?'menu':'login';
    syncStatus=user?'Đang tải tiến độ':'';
    if (!user) {
      started=false;
      submission=null;
      topicIndex=null;
      window.removeEventListener('beforeunload',warnBeforeUnload);
      page='account';
    }
    if (user) {
      stopWatching=cloud.watch(uid,(rows,metadata)=>{
        if (account?.uid!==uid) return;
        cloudRows=rows;
        results=Object.fromEntries(cloudRows.map(row=>[row.examKey,row]));
        updateSyncStatus(metadata.hasPendingWrites?'Chờ đồng bộ':metadata.fromCache?'Đang xem dữ liệu đã lưu trên thiết bị':'Đã đồng bộ');
        if (page==='home' || (page==='account' && accountView==='progress')) render();
      },()=>{
        if (account?.uid===uid) updateSyncStatus('Không thể tải tiến độ từ Firebase.');
      });
    }
  }
  if (user || !sameAccount) {
    if (!view.querySelector('#exam')) render();
  }
}

if (cloudConfig) {
  import('./firebase-sync.js').then(({connect})=>{
    cloud=connect(cloudConfig);
    cloud.session(user=>{
      cloudReady=true;
      applyCloudAccount(user);
    });
  }).catch(()=>{
    updateSyncStatus('Không thể khởi động Firebase.');
  });
}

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
  menu:'<path d="M5 6h14M5 12h14M5 18h14"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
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
    ['Tổng tài sản của doanh nghiệp được xác định bằng:', ['Nguồn vốn chủ sở hữu − Nợ phải trả','Nguồn vốn kinh doanh − Nợ phải trả','Nguồn vốn chủ sở hữu + Nợ phải trả','Nguồn vốn kinh doanh + Nợ phải trả'],2,"Tài sản là toàn bộ nguồn lực kế toán ghi nhận. Chúng được tài trợ bằng nợ phải trả hoặc vốn chủ sở hữu, nên Tài sản = Nợ phải trả + Vốn chủ sở hữu."],
    ['Nợ phải trả của doanh nghiệp được xác định bằng:', ['Tổng tài sản + Tổng nguồn vốn chủ sở hữu','Tổng tài sản − Tổng nguồn vốn chủ sở hữu','Tổng tài sản − Nguồn vốn kinh doanh','Tổng tài sản + Nguồn vốn kinh doanh'],1,"Từ Tài sản = Nợ phải trả + Vốn chủ sở hữu, chuyển vốn chủ sở hữu sang vế trái sẽ được Nợ phải trả = Tài sản − Vốn chủ sở hữu."],
    ['Để nghiên cứu các đối tượng của mình, kế toán sử dụng bao nhiêu phương pháp?', ['3','4','5','6'],1,"Bốn phương pháp trong giáo trình là chứng từ, tài khoản và ghi kép, tính giá, tổng hợp và cân đối."],
    ['Khách hàng trả nợ cho doanh nghiệp bằng chuyển khoản 20 triệu đồng. Nghiệp vụ này sẽ làm cho:', ['Tổng tài sản không thay đổi','Tài sản tăng 20 triệu đồng, nợ phải trả tăng 20 triệu đồng','Tài sản tăng 20 triệu đồng, nợ phải trả giảm 20 triệu đồng','Tài sản tăng 20 triệu đồng, nguồn vốn kinh doanh tăng 20 triệu đồng'],0,"Tiền gửi ngân hàng tăng 20 triệu và khoản phải thu khách hàng giảm 20 triệu. Hai biến động bù nhau trong phần tài sản."],
    ['Định khoản trên chứng từ kế toán là:', ['Yếu tố bổ sung','Yếu tố cơ bản','Có thể là yếu tố cơ bản hoặc yếu tố bổ sung','Không thể là yếu tố cơ bản hoặc yếu tố bổ sung'],0,"Định khoản giúp phân loại nghiệp vụ để ghi sổ. Theo cách phân loại trong đề, nó là yếu tố bổ sung của chứng từ."],
    ['Theo công dụng, chứng từ kế toán được phân thành:', ['Chứng từ mệnh lệnh, chứng từ thủ tục kế toán, chứng từ liên hợp','Chứng từ mệnh lệnh, chứng từ thủ tục kế toán','Chứng từ mệnh lệnh, chứng từ thủ tục kế toán, chứng từ liên hợp, chứng từ thực hiện','Chứng từ mệnh lệnh, chứng từ liên hợp'],2,"Bốn nhóm phân theo công dụng là mệnh lệnh, thực hiện, thủ tục kế toán và liên hợp. Chứng từ liên hợp kết hợp nhiều công dụng."],
    ['Mua hàng hóa nhập kho, tổng giá thanh toán 220.000.000 đồng, chưa trả tiền cho người bán. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],2,"Hàng tồn kho tăng và khoản phải trả nhà cung cấp tăng. Tài sản và nguồn vốn cùng tăng, tương ứng loại 3."],
    ['Tạm ứng cho nhân viên thu mua đi công tác bằng tiền mặt 3.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],0,"Ghi Nợ TK 141 và Có TK 111. Khoản tạm ứng tăng, tiền mặt giảm, nên đây là đối ứng giữa hai tài sản."],
    ['Rút 100.000.000 đồng tiền gửi ngân hàng về nhập quỹ tiền mặt. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],0,"Ghi Nợ TK 111 và Có TK 112. Chuyển tiền từ ngân hàng vào quỹ chỉ thay đổi cơ cấu tài sản."],
    ['Chuyển 200.000.000 đồng tiền gửi ngân hàng để trả nợ người bán. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],3,"Tiền gửi ngân hàng giảm và nợ người bán giảm. Một tài sản và một khoản nguồn vốn cùng giảm, tương ứng loại 4."],
    ['Chi tiền mặt trả lương cho người lao động 100.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],3,"Giả sử lương đã được ghi nhận phải trả. Chi trả làm giảm tiền mặt và giảm khoản phải trả người lao động, tương ứng loại 4."],
    ['Mua nguyên vật liệu nhập kho trị giá 330.000.000 đồng, đã thanh toán bằng tiền gửi ngân hàng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?', ['Loại 1','Loại 2','Loại 3','Loại 4'],0,"Nguyên vật liệu tăng còn tiền gửi ngân hàng giảm. Hai tài sản biến động trái chiều, tương ứng loại 1."],
    ['Chi tiền mặt trả lương cho người lao động. Kế toán ghi nhận:', ['Nợ TK 334 / Có TK 112','Nợ TK 336 / Có TK 111','Nợ TK 334 / Có TK 111','Nợ TK 111 / Có TK 334'],2,"Ghi Nợ TK 334 để giảm khoản phải trả người lao động và Có TK 111 để giảm tiền mặt."],
    ['Hàng hóa gửi đi bán tháng trước không bán được, đem về nhập kho. Kế toán ghi nhận:', ['Nợ TK 156 / Có TK 154','Nợ TK 157 / Có TK 156','Nợ TK 156 / Có TK 157','Nợ TK 151 / Có TK 156'],2,"Hàng quay về kho làm tăng TK 156; lượng hàng đang gửi bán giảm nên ghi Có TK 157."],
    ['Công ty B mua 1.000 kg vật liệu với giá hóa đơn 121.000.000 đồng, gồm thuế GTGT 10%. Chi phí vận chuyển, bốc dỡ đã chi bằng tiền mặt là 3.000.000 đồng, chưa bao gồm thuế GTGT đầu vào được khấu trừ. Công ty tính thuế theo phương pháp khấu trừ. Tổng giá trị vật liệu nhập kho là bao nhiêu?', ['121.000.000 đồng','124.000.000 đồng','110.000.000 đồng','113.000.000 đồng'],3,"Giá chưa thuế là 121.000.000 ÷ 1,10 = 110.000.000 đồng. Cộng 3.000.000 đồng chi phí vận chuyển, bốc dỡ được 113.000.000 đồng."],
    ['Mua lô nguyên vật liệu A giá chưa thuế GTGT 100.000.000 đồng, thuế suất 10%. Người bán chiết khấu thương mại 5% trên giá chưa thuế. Chi phí vận chuyển về nhập kho là 2.000.000 đồng. Công ty tính thuế theo phương pháp khấu trừ. Tổng giá trị vật liệu nhập kho là bao nhiêu?', ['107.000.000 đồng','97.000.000 đồng','102.000.000 đồng','95.000.000 đồng'],1,"Chiết khấu là 5.000.000 đồng. Giá nhập kho = 100.000.000 − 5.000.000 + 2.000.000 = 97.000.000 đồng; thuế GTGT được khấu trừ tính riêng."],
    ['Vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 5/1 nhập 300 kg, đơn giá 12. Ngày 20/1 xuất 500 kg. Theo phương pháp nhập trước, xuất trước, tổng giá trị xuất kho ngày 20/1 là bao nhiêu?', ['5.300','5.200','5.000','5.400'],2,"FIFO lấy 500 kg từ lô tồn đầu kỳ có 1.000 kg. Giá xuất = 500 × 10 = 5.000."],
    ['Số dư bên Có của TK 214 – Hao mòn TSCĐ được trình bày trên Báo cáo tình hình tài chính bằng cách:', ['Ghi âm bên phần tài sản','Ghi âm bên phần nguồn vốn','Ghi bình thường bên phần tài sản','Ghi bình thường bên phần nguồn vốn'],0,"TK 214 có số dư Có nhưng là tài khoản điều chỉnh giảm tài sản. Hao mòn lũy kế được trình bày giảm trừ nguyên giá."],
    ["Số liệu trên Báo cáo tình hình tài chính phản ánh:", ["Doanh thu và chi phí", "Tài sản và nguồn vốn", "Tài sản, nguồn vốn, doanh thu và chi phí", "Tài sản, doanh thu"], 1, "Báo cáo này trình bày tài sản, nợ phải trả và vốn chủ sở hữu tại một thời điểm. Doanh thu và chi phí là chỉ tiêu của Báo cáo kết quả hoạt động kinh doanh."],
    ['Tạm ứng cho giám đốc đi công tác Hà Nội bằng tiền mặt 10 triệu đồng. Nghiệp vụ này sẽ làm cho:', ['Tổng tài sản không thay đổi','Tài sản giảm 10 triệu đồng, nợ phải trả giảm 10 triệu đồng','Tài sản tăng 10 triệu đồng, nguồn vốn chủ sở hữu tăng 10 triệu đồng','Tài sản giảm 10 triệu đồng, nguồn vốn chủ sở hữu giảm 10 triệu đồng'],0,"Tạm ứng làm tăng khoản phải thu tạm ứng và giảm tiền mặt cùng 10 triệu đồng. Tổng tài sản giữ nguyên."]
  ],
  shortQuestions:[
    ['Bổ sung vốn đầu tư của chủ sở hữu từ nguồn vốn đầu tư xây dựng cơ bản 160.000.000 đồng. Định khoản nghiệp vụ trên sổ kế toán của doanh nghiệp.', 'Nợ TK 441: 160.000.000 đồng. Có TK 411: 160.000.000 đồng.',"Theo hệ thống tài khoản trong đề, TK 441 giảm và vốn đầu tư của chủ sở hữu ở TK 411 tăng."],
    ['Chi tiền mặt trả lương cho cán bộ công nhân viên 100.000.000 đồng. Định khoản nghiệp vụ trên sổ kế toán của doanh nghiệp.', 'Nợ TK 334: 100.000.000 đồng. Có TK 111: 100.000.000 đồng.',"Thanh toán lương đã ghi nhận làm giảm khoản phải trả người lao động và giảm tiền mặt."],
    ['Mua nguyên vật liệu nhập kho, giá gồm thuế GTGT 10% là 38.500.000 đồng, thanh toán bằng chuyển khoản. Doanh nghiệp tính thuế GTGT theo phương pháp trực tiếp. Định khoản nghiệp vụ trên sổ kế toán của doanh nghiệp.', 'Nợ TK 152: 38.500.000 đồng. Có TK 112: 38.500.000 đồng.',"Giá gồm thuế GTGT theo đề được tính vào giá nhập kho; chuyển khoản làm giảm tiền gửi ngân hàng."],
    ['Chuyển tiền gửi ngân hàng trả nợ vay ngắn hạn 150.000.000 đồng. Định khoản nghiệp vụ trên sổ kế toán của doanh nghiệp.', 'Nợ TK 341: 150.000.000 đồng. Có TK 112: 150.000.000 đồng.',"Khoản vay giảm bên Nợ TK 341. Tiền gửi giảm bên Có TK 112."],
    ["Chi tiền mặt nộp các khoản phải nộp Nhà nước 15.000.000 đồng. Định khoản nghiệp vụ trên sổ kế toán của doanh nghiệp.","Nợ TK 333: 15.000.000 đồng. Có TK 111: 15.000.000 đồng.","Khoản đã ghi nhận phải nộp Nhà nước giảm nên ghi Nợ TK 333. Tiền mặt xuất quỹ giảm nên ghi Có TK 111."],
    ["Vay ngắn hạn 120.000.000 đồng để trả nợ người bán. Định khoản nghiệp vụ trên sổ kế toán của doanh nghiệp.","Trên sổ của doanh nghiệp đi vay, nếu ngân hàng giải ngân trực tiếp cho người bán: Nợ TK 331 và Có TK 341, cùng 120.000.000 đồng.","Khoản nợ của doanh nghiệp đối với người bán giảm và khoản nợ của doanh nghiệp đối với ngân hàng tăng. Nếu giải ngân vào tài khoản doanh nghiệp trước, ghi Nợ TK 112 / Có TK 341 khi nhận tiền, rồi Nợ TK 331 / Có TK 112 khi chuyển trả người bán. Mỗi bút toán là 120.000.000 đồng."]
  ]
};

const majors = [
  {name:'Logistics & Quản lý chuỗi cung ứng', icon:'book', colors:['#e8edf1','#354b5d'], topics:[
    {id:'kinh-te-van-tai', title:'Kinh Tế Vận Tải', exams:[
      {title:"Nhu cầu và phương thức vận tải", quizQuestions:[
        ["Đặc điểm nào không mô tả bản chất của sản phẩm vận tải?", ["Vô hình", "Không dễ hỏng", "Tạo ra sự thay đổi vị trí", "Sản xuất và tiêu dùng diễn ra đồng thời"], 1, "Dịch vụ vận tải được tạo ra và sử dụng đồng thời. “Không dễ hỏng” là cách mô tả độ bền của hàng hóa hữu hình."],
        ["Yếu tố nào không phải là lợi thế của vận tải đường sắt?", ["Phù hợp với hàng siêu trường, siêu trọng", "Vốn đầu tư hạ tầng thấp", "Có lợi thế trên cự ly dài", "Năng lực chuyên chở lớn"], 1, "Đường ray, ga và hệ thống điều hành đòi hỏi vốn đầu tư hạ tầng đáng kể."],
        ["Yêu cầu nào trực tiếp bảo đảm hàng hóa giữ nguyên chất lượng khi vận tải?", ["Kinh tế", "Đúng hạn", "An toàn", "Nhanh chóng"], 2, "An toàn hàng hóa bao gồm phòng ngừa hư hỏng, mất mát và suy giảm chất lượng."],
        ["Nhược điểm điển hình của vận tải hàng không so với các phương thức khác là gì?", ["Tốc độ thấp", "Giá cước cao", "Khả năng thông qua lớn", "Vốn đầu tư thấp"], 1, "Hàng không có lợi thế về tốc độ, nhưng chi phí khai thác cao thường dẫn đến giá cước cao."],
        ["Phương thức nào thường phù hợp nhất cho du lịch quốc tế đường dài khi ưu tiên thời gian?", ["Đường sắt", "Đường bộ", "Đường hàng không", "Đường thủy nội địa"], 2, "Hàng không rút ngắn thời gian di chuyển trên các tuyến quốc tế đường dài."],
        ["Yếu tố nào không trực tiếp giải thích nguồn gốc phát sinh nhu cầu vận chuyển trong các lựa chọn sau?", ["Tài nguyên phân bố không đều", "Lực lượng sản xuất phân bố không đều", "Sự ổn định kinh tế toàn cầu", "Chuyên môn hóa sản xuất"], 2, "Sự khác biệt giữa nơi có nguồn lực, nơi sản xuất và nơi tiêu dùng tạo ra nhu cầu di chuyển."],
        ["Sự phân bố không đều của yếu tố nào có thể làm phát sinh nhu cầu vận chuyển?", ["Tài nguyên thiên nhiên", "Cơ sở văn hóa", "Lực lượng sản xuất", "Cả A, B và C"], 3, "Tài nguyên, hoạt động sản xuất và cơ sở văn hóa đặt ở các địa điểm khác nhau đều có thể tạo nhu cầu đi lại hoặc chở hàng."],
        ["Chuyên môn hóa sản xuất tạo nhu cầu vận chuyển chủ yếu bằng cách nào?", ["Làm mọi nhà máy dùng cùng lượng nguyên liệu", "Tách nơi sản xuất và nơi tiêu thụ", "Thay đổi mẫu mã sản phẩm", "Giảm chi phí tại một nhà máy"], 1, "Khi cơ sở chuyên sản xuất ở một nơi nhưng thị trường ở nơi khác, hàng phải được vận chuyển giữa hai nơi."],
        ["Nhu cầu vận chuyển biến động theo thời gian có thể phụ thuộc vào yếu tố nào?", ["Tính mùa vụ", "Chu kỳ kinh tế", "Điều kiện khí tượng thủy văn", "Cả A, B và C"], 3, "Mùa vụ, chu kỳ và điều kiện thời tiết đều có thể làm lượng hàng hoặc hành khách thay đổi."],
        ["Hình thức nào trực quan nhất để thể hiện hướng di chuyển và quy mô luồng hàng giữa các địa điểm trên bản đồ?", ["Sơ đồ luồng hàng", "Bảng số liệu", "Ma trận điểm đi – điểm đến", "Biểu đồ cột không gian thời gian"], 0, "Sơ đồ có thể dùng mũi tên để thể hiện hướng và độ dày để biểu diễn lưu lượng."],
        ["Theo nghĩa rộng được dùng trong tài liệu, vận tải có thể bao gồm sự dịch chuyển những gì?", ["Chỉ hàng hóa và con người", "Hàng hóa, con người và thông tin", "Chỉ thông tin", "Hoạt động sản xuất và tiêu dùng hàng hóa"], 1, "Đáp án dùng nghĩa rộng của tài liệu. Trong cách dùng thông thường, vận tải chủ yếu chỉ sự di chuyển người và hàng hóa."],
        ["Vận tải có vai trò gì trong nền kinh tế?", ["Tạo giá trị về địa điểm cho sản phẩm", "Chỉ phục vụ thương mại", "Là mắt xích quan trọng của sản xuất kinh doanh", "Cả A và C"], 3, "Vận tải đưa sản phẩm đến nơi cần dùng và kết nối các khâu của chuỗi sản xuất, phân phối."],
        ["Yêu cầu nào cần ưu tiên để bảo vệ người và hàng hóa trong vận tải?", ["Nhanh chóng", "Kinh tế", "An toàn", "Đúng hạn"], 2, "An toàn giúp bảo vệ người, hàng hóa và phương tiện trong suốt chuyến đi."],
        ["Phương thức nào thường linh hoạt nhất cho giao nhận tận nơi?", ["Đường sắt", "Đường biển", "Đường bộ", "Đường ống"], 2, "Đường bộ dễ thay đổi tuyến và có thể giao nhận từ cửa đến cửa."],
        ["Vận tải đường biển có ưu điểm điển hình nào với lô hàng lớn trên tuyến xa?", ["Chi phí thấp trên mỗi đơn vị hàng", "Tốc độ cao", "Có thể giao tận cửa bằng tàu", "Chỉ chở hàng nguy hiểm"], 0, "Tàu chở khối lượng lớn giúp phân bổ chi phí trên nhiều đơn vị hàng, nhất là trên tuyến xa."],
        ["Vận tải hàng không phù hợp nhất với loại hàng nào khi cần giao nhanh?", ["Hàng rời khối lượng rất lớn", "Hàng giá trị thấp không gấp", "Hàng dễ hỏng và có giá trị cao", "Mọi loại hàng nguy hiểm"], 2, "Tốc độ cao giúp giảm thời gian hàng dễ hỏng nằm trên đường; giá trị cao giúp bù chi phí cước."],
        ["Phương thức nào thích hợp để chuyển chất lỏng liên tục qua tuyến cố định, chẳng hạn dầu thô?", ["Đường bộ", "Đường sắt", "Đường ống", "Đường biển"], 2, "Đường ống cho phép dòng chất lỏng được bơm liên tục giữa các điểm cố định."],
        ["Đơn vị nào đo khối lượng hàng hóa luân chuyển?", ["Người/km", "Tấn/km", "Hành khách/km", "Tấn·km hoặc tấn·hải lý"], 3, "Khối lượng luân chuyển = khối lượng hàng × cự ly vận chuyển. Đơn vị là tích của tấn và đơn vị cự ly."],
        ["Ưu điểm chính của sơ đồ luồng hàng là gì?", ["Tăng tính trực quan", "Luôn hiện đủ mọi chi tiết", "Chỉ phù hợp doanh nghiệp nhỏ", "Áp dụng giống nhau trong mọi tình huống"], 0, "Sơ đồ giúp người xem nhanh chóng nhận ra hướng, điểm đi, điểm đến và quy mô tương đối."],
        ["Phương pháp dự báo nào kéo dài xu hướng vận động trong quá khứ về tương lai?", ["Phương pháp chuyên gia", "Hồi quy dùng các biến giải thích", "Ngoại suy xu hướng", "Phương pháp hệ số vận tải"], 2, "Ngoại suy dùng xu hướng đã quan sát để ước lượng các kỳ tiếp theo."],
        ["Theo cách định nghĩa dùng trong tài liệu, hệ số vận tải phản ánh điều gì?", ["Tỷ trọng giá trị sản phẩm quốc dân trải qua vận tải", "Tỷ lệ xuất khẩu so với nhập khẩu", "Tốc độ vận chuyển trung bình", "Mức đổi của nhu cầu vận tải trong kỳ"], 0, "Chỉ tiêu trong tài liệu gắn hoạt động vận tải với phần sản phẩm quốc dân có phát sinh vận chuyển."],
        ["Phương pháp chuyên gia dự báo nhu cầu vận chuyển dựa chủ yếu vào đâu?", ["Chỉ dùng phần mềm thống kê", "Đánh giá của người có chuyên môn, kinh nghiệm và quan sát thị trường", "Chỉ dùng GDP và hệ số vận tải", "Chỉ kéo dài xu hướng của chuỗi thời gian"], 1, "Điểm cốt lõi là tổng hợp nhận định chuyên môn, nhất là khi số liệu lịch sử không đầy đủ."],
        ["Chỉ tiêu nào không trực tiếp đo chất lượng dự báo nhu cầu?", ["Sai số tuyệt đối", "Sai số tương đối", "Chi phí vận chuyển", "Hệ số tương quan"], 2, "Chi phí vận chuyển là chỉ tiêu kinh tế. Sai số đo trực tiếp độ lệch, còn tương quan có thể hỗ trợ đánh giá mức độ liên hệ."],
        ["Công cụ nào thường hỗ trợ ước lượng mô hình hồi quy để dự báo?", ["Kinh nghiệm thực tế dùng riêng lẻ", "Phần mềm thống kê", "Sơ đồ luồng hàng", "Bảng ma trận điểm đi – điểm đến"], 1, "Hồi quy là phương pháp ước lượng quan hệ giữa các biến. Phần mềm thống kê hỗ trợ tính hệ số và kiểm định mô hình."],
        ["Mục tiêu trực tiếp của dự báo nhu cầu vận chuyển là gì?", ["Giảm chi phí tức thì", "Ước lượng nhu cầu vận tải trong tương lai", "Tăng ngay khả năng cung cấp vận tải", "Tối ưu ngay nguồn lực"], 1, "Dự báo cung cấp ước lượng tương lai để lập kế hoạch phương tiện, năng lực và nguồn lực."],
        ["Nếu đo mức bất bình hành bằng nhu cầu cao điểm so với bình quân, công thức là gì?", ["Qmax ÷ Qtb ≥ 1", "Qmin ÷ Qtb ≤ 1", "Qtb ÷ Qmax ≤ 1", "Qtb ÷ Qmin ≥ 1"], 0, "Nhu cầu lớn nhất không thấp hơn mức bình quân. Tỷ số Qmax ÷ Qtb đo độ cao của đỉnh nhu cầu."],
        ["Ô tô chở khách thường được phân loại theo tiêu chí nào trong tài liệu?", ["Tải trọng hàng", "Số lượng động cơ", "Sức chứa, chẳng hạn số chỗ", "Tốc độ di chuyển"], 2, "Số chỗ phản ánh năng lực chuyên chở hành khách và thường được dùng để phân nhóm xe."]
      ]},
      {title:"Phương tiện và năng suất khai thác", quizQuestions:[
        ["Theo cách phân loại trong tài liệu, xe tải trọng rất nhỏ chở hàng có tải trọng bao nhiêu?", ["Dưới 0,75 tấn", "Từ 0,75 đến 2 tấn", "Từ 2 đến 5 tấn", "Trên 10 tấn"], 0, "Mốc dưới 0,75 tấn là quy ước của bộ tài liệu này; cách phân loại có thể khác ở hệ thống khác."],
        ["Thành phần nào không thuộc cấu trúc cơ bản của đoàn tàu hỏa thông thường?", ["Đầu máy", "Toa xe", "Hệ thống xếp dỡ tự động", "Bánh xe chạy trên ray"], 2, "Hệ thống xếp dỡ có thể là thiết bị tại ga hoặc bãi hàng, không phải thành phần cơ bản của đoàn tàu."],
        ["Tàu sông có thể được phân loại theo yếu tố nào?", ["Tốc độ", "Đối tượng vận chuyển", "Tính chuyên dụng", "Cả A, B và C"], 3, "Tàu sông có thể được nhóm theo nhiều tiêu chí, bao gồm công năng, loại hàng hoặc khách và đặc tính vận hành."],
        ["Chiều dài tối đa thông thường của tàu Panamax qua hệ thống âu tàu cũ là khoảng bao nhiêu, trước khi xét ngoại lệ theo loại tàu?", ["150 m", "289,6 m", "366 m", "400 m"], 1, "Mức thông thường xấp xỉ 289,6 m. Một số trường hợp được áp dụng giới hạn khác, nên không dùng 275 m như mức tối đa chung."],
        ["Theo ký hiệu trong tài liệu, lượng chiếm nước của tàu biển khi không hàng được ký hiệu thế nào?", ["DWT", "D₀h (Doh)", "V₀h", "Tmax"], 1, "D₀h ký hiệu lượng chiếm nước không hàng trong tài liệu. DWT biểu thị trọng tải toàn phần có thể chuyên chở."],
        ["Máy bay có thể được phân loại theo tiêu chí nào?", ["Loại động cơ", "Trọng lượng cất cánh", "Số lượng tầng cánh", "Cả A, B và C"], 3, "Động cơ, trọng lượng và cấu hình cánh đều có thể dùng để phân loại máy bay."],
        ["Ưu điểm chính của vận tải đường ống là gì?", ["Luôn có tốc độ dòng cao nhất", "Năng lực vận chuyển lớn và liên tục", "Dễ thay đổi tuyến", "Vốn đầu tư ban đầu luôn thấp"], 1, "Đường ống có thể vận chuyển liên tục lượng lớn chất phù hợp qua một hành lang cố định."],
        ["Tàu VLCC phù hợp nhất với loại hàng nào?", ["Hàng khô", "Dầu thô dạng lỏng", "Hàng siêu trường, siêu trọng", "Container"], 1, "VLCC là tàu chở dầu thô cỡ rất lớn, được thiết kế cho hàng lỏng."],
        ["Khổ đường ray tiêu chuẩn Stephenson là bao nhiêu?", ["1.435 mm", "1.067 mm", "1.524 mm", "1.667 mm"], 0, "Khổ tiêu chuẩn là 1.435 milimét, đo khoảng cách giữa hai mặt trong của ray."],
        ["Nếu L là quãng đường chuyến và T là tổng thời gian khai thác chuyến gồm chạy và đỗ, tốc độ khai thác bình quân là gì?", ["L ÷ T", "Trọng tải ÷ T", "Khối lượng hàng ÷ L", "T ÷ L"], 0, "Tốc độ là quãng đường chia cho thời gian tương ứng. Khi đo khai thác cả chuyến, mẫu số gồm thời gian chạy và đỗ trong chuyến."],
        ["Sà lan không tự hành di chuyển bằng cách nào?", ["Dùng năng lượng mặt trời", "Được tàu khác kéo hoặc đẩy", "Dùng động cơ điện riêng", "Dùng hệ thống tự động hóa riêng"], 1, "Sà lan không tự hành không có lực đẩy riêng để chạy tuyến, cần tàu kéo hoặc tàu đẩy."],
        ["Thể tích không gian thực dùng để xếp hàng trong khoang tàu được gọi là gì?", ["Trọng tải toàn bộ", "Khối lượng hàng xếp", "Dung tích khoang", "Trọng tải đăng kiểm"], 2, "Dung tích đo thể tích, thường bằng m³. Trọng tải đo khối lượng, thường bằng tấn."],
        ["Trong ngữ cảnh vận tải thủy của tài liệu, đoạn tuyến nối hai điểm xếp dỡ được mô tả ra sao?", ["Đoạn đường giữa hai bến cảng", "Toàn bộ thời gian neo đậu", "Đoạn đường nội địa bắt buộc", "Toàn bộ hành trình qua nhiều chặng"], 0, "Đoạn tuyến trong câu là cự ly nối hai bến hoặc cảng; một hành trình có thể gồm nhiều đoạn."],
        ["Theo cách phân loại trong tài liệu, hành trình phức tạp có đặc điểm nào?", ["Chỉ có một quá trình vận chuyển", "Có trên hai quá trình vận chuyển", "Luôn kết thúc ở nơi bắt đầu", "Chỉ đi qua một cảng"], 1, "Tài liệu phân biệt theo số quá trình vận chuyển hợp thành hành trình, không theo việc có quay về điểm đầu hay không."],
        ["Khoảng thời gian nào được tính vào thời gian phương tiện thực tế hoạt động trong năm?", ["Ngày nghỉ lễ mà phương tiện ngừng hoạt động", "Thời gian sửa chữa lớn và ngừng chạy", "Thời gian ngừng vì thời tiết xấu", "Thời gian phương tiện thực hiện chuyến vận chuyển"], 3, "Nếu xét thời gian thực tế hoạt động, các khoảng dừng vì sửa chữa, nghỉ hoặc thời tiết không tính."],
        ["Hệ số lợi dụng trọng tải tĩnh của phương tiện là tỷ số nào?", ["Khối lượng thực chở ÷ Trọng tải phương tiện", "Quãng đường có hàng ÷ Quãng đường không hàng", "Tổng hàng trên một chuyến", "Số cảng ghé qua"], 0, "Hệ số tĩnh đo phần năng lực tải trọng được sử dụng, bằng lượng thực chở chia cho tải trọng tương ứng."],
        ["Hệ số lợi dụng quãng đường có hàng được tính như thế nào?", ["Quãng đường có hàng ÷ Tổng quãng đường", "Tổng lượng hàng ÷ Số chuyến", "Thời gian chạy ÷ Thời gian dừng", "Số lần ghé cảng ÷ Cự ly"], 0, "Chia quãng đường chạy có hàng cho tổng quãng đường, kể cả đoạn chạy rỗng."],
        ["Khi cùng một chỗ chở được dỡ hàng và xếp lô mới ở một điểm trung gian, điều gì có thể xảy ra trong cả hành trình?", ["Tổng khối lượng hàng đã vận chuyển có thể lớn hơn khối lượng chở tại một thời điểm", "Tải trọng thiết kế của phương tiện tự tăng", "Tổng quãng đường trở thành cự ly có hàng", "Thời gian chạy luôn giảm một nửa"], 0, "Hàng được thay trên các chặng khác nhau. Cộng các lượt hàng đã phục vụ có thể cho khối lượng lớn hơn tải đồng thời."],
        ["Đơn vị của sản lượng hàng hóa luân chuyển khi cự ly tính theo kilômét là gì?", ["Tấn·km", "Tấn", "Tấn/giờ", "Tấn/m³"], 0, "Sản lượng luân chuyển cộng tích khối lượng với cự ly tương ứng, nên có đơn vị tấn·km."],
        ["Nếu t_c là thời gian chạy và t_đ là thời gian đỗ trong chuyến, thời gian chuyến đi được tính thế nào?", ["t_ch = t_c + t_đ", "t_ch = t_c − t_đ", "t_ch = t_c × t_đ", "t_ch = t_c ÷ t_đ"], 0, "Thời gian của cả chuyến cộng hai khoảng chạy và đỗ."],
        ["Theo phương pháp đường thẳng, nếu bỏ qua giá trị thanh lý, khấu hao hằng năm dựa trên gì?", ["Chỉ số năm sử dụng", "Chỉ nguyên giá phương tiện", "Chỉ chi phí vận hành", "Nguyên giá và số năm sử dụng"], 3, "Theo giả định của đề, khấu hao hằng năm bằng nguyên giá chia cho thời gian sử dụng hữu ích."],
        ["Theo quy ước ε_đ = thời gian đỗ ÷ thời gian chạy, ε_đ phản ánh điều gì?", ["Số giờ chạy trong năm", "Số giờ đỗ tuyệt đối", "Thời gian đỗ so với thời gian chạy", "Thời gian đỗ so với tổng thời gian chuyến"], 2, "Mẫu số là thời gian chạy, khác tỷ trọng đỗ trên tổng thời gian chuyến."],
        ["Với Qᵢ là khối lượng lô i và lᵢ là cự ly của lô đó, cự ly vận chuyển bình quân bằng gì?", ["Σ(Qᵢ × lᵢ) ÷ ΣQᵢ", "ΣQᵢ ÷ Σlᵢ", "Σ(Qᵢ × lᵢ)", "Σlᵢ ÷ ΣQᵢ"], 0, "Đây là trung bình gia quyền theo khối lượng. Tử số là khối lượng luân chuyển, mẫu số là tổng khối lượng."],
        ["Sản lượng khai thác phương tiện trong năm có thể phụ thuộc vào yếu tố nào?", ["Mức lợi dụng trọng tải", "Mức lợi dụng quãng đường", "Mức thay hàng trên các chặng", "Cả A, B và C"], 3, "Tải thực chở, chiều chạy có hàng và việc xếp dỡ thay lô đều ảnh hưởng sản lượng đạt được."],
        ["Trong bài toán vận tải hàng hóa này, sản lượng vận chuyển Q thường được đo bằng đơn vị nào?", ["Tấn", "Kilômét", "Tấn·km", "Hành khách"], 0, "Q đo lượng hàng đã chở. Tấn·km đo luân chuyển, tức lượng hàng nhân cự ly."],
        ["Năng suất khai thác phương tiện phản ánh điều gì?", ["Kết quả vận tải tạo ra trên một đơn vị nguồn lực hoặc thời gian", "Chỉ số chuyến đi trong năm", "Chỉ tỷ lệ thời gian chạy và đỗ", "Chỉ tổng khối lượng hàng vận chuyển"], 0, "Năng suất đặt sản lượng trong quan hệ với nguồn lực sử dụng, chẳng hạn tấn·km trên một xe-ngày."]
      ], short:['Xe chở 8 tấn đi 150 km. Khối lượng luân chuyển là bao nhiêu?','1.200 tấn-km.',"Khối lượng luân chuyển bằng khối lượng nhân cự ly: 8 × 150 = 1.200 tấn·km."]},
      {title:"Chi phí, giá cước và lợi nhuận", quizQuestions:[
        ["Giá thành vận chuyển đơn vị là gì?", ["Chỉ chi phí trực tiếp chở hàng", "Tổng chi phí vận chuyển tính cho một đơn vị sản lượng tương ứng", "Chỉ chi phí nhiên liệu", "Chỉ chi phí quản lý"], 1, "Phân bổ các khoản chi phí liên quan lên một đơn vị như tấn, hành khách hoặc tấn·km tùy chỉ tiêu."],
        ["Nội dung nào không phải là công dụng trực tiếp của chỉ tiêu giá thành vận chuyển?", ["Tham khảo khi xác định giá cước", "Đánh giá hiệu quả kinh doanh", "Làm căn cứ pháp lý trực tiếp để tính thuế cho doanh nghiệp", "Hỗ trợ so sánh các phương án điều động"], 2, "Giá thành hỗ trợ phân tích chi phí. Căn cứ tính thuế được xác định theo quy định của từng sắc thuế."],
        ["Chi phí nào thường biến đổi theo mức hoạt động thay vì được xếp là chi phí cố định?", ["Khấu hao theo phương pháp đường thẳng", "Phí bảo hiểm phương tiện theo năm", "Nhiên liệu", "Lương cố định của người điều khiển"], 2, "Quãng đường hoặc thời gian vận hành tăng thường kéo theo tiêu hao nhiên liệu tăng."],
        ["Khoản nào thường là chi phí biến đổi nếu thu theo từng lượt khai thác?", ["Sửa chữa lớn theo kế hoạch", "Phí bến cảng, luồng tuyến thu theo lượt", "Bảo hiểm phương tiện theo năm", "Quản lý hành chính cố định"], 1, "Khi phí phát sinh theo lượt, chạy nhiều lượt làm tổng khoản phí tăng."],
        ["Theo phạm vi tính, giá thành vận chuyển được phân thành hai chỉ tiêu nào?", ["Giá thành đơn vị và giá thành kế hoạch", "Giá thành toàn bộ sản lượng và giá thành đơn vị", "Giá thành thực tế và giá thành kế hoạch", "Giá thành cố định và giá thành biến đổi"], 1, "Có thể tính chi phí cho toàn bộ sản lượng hoặc bình quân trên một đơn vị sản lượng."],
        ["Giá thành kế hoạch được xác định dựa trên gì?", ["Chi phí thực tế đã phát sinh", "Định mức và dự kiến về chi phí, sản lượng", "Chỉ tỷ lệ lợi nhuận kỳ vọng", "Chỉ sản lượng thực tế đã đạt"], 1, "Giá thành kế hoạch được tính trước kỳ từ định mức, dự toán và sản lượng dự kiến."],
        ["Khoản nào không thuộc nhóm chi phí trực tiếp thực hiện vận chuyển trong cách phân loại này?", ["Nhiên liệu dùng cho chuyến", "Khoản bảo hiểm theo lương của lao động trực tiếp", "Vật tư thay thế phục vụ phương tiện", "Chi phí bán hàng"], 3, "Chi phí bán hàng phát sinh ở khâu tiêu thụ dịch vụ, khác chi phí trực tiếp vận hành chuyến."],
        ["Yếu tố nào thuộc nội bộ doanh nghiệp thay vì môi trường bên ngoài?", ["Điều kiện khí tượng thủy văn", "Năng lực người điều khiển phương tiện", "Chính sách nhà nước", "Trình độ phát triển khoa học công nghệ"], 1, "Năng lực người điều khiển là đặc điểm nguồn nhân lực của doanh nghiệp."],
        ["Yếu tố nào thường không thuộc chi phí cố định?", ["Khấu hao đường thẳng", "Bảo hiểm phương tiện theo năm", "Nhiên liệu", "Chi phí quản lý cố định"], 2, "Nhiên liệu thường thay đổi cùng mức chạy xe, tàu hoặc phương tiện."],
        ["Chi phí biến đổi phụ thuộc chủ yếu vào yếu tố nào?", ["Mức hoạt động hoặc sản lượng khai thác", "Chỉ số lượng phương tiện sở hữu", "Riêng chi phí khấu hao", "Tỷ lệ nhân viên quản lý"], 0, "Khi mức hoạt động tăng, các khoản biến đổi như nhiên liệu hoặc phí theo lượt thường tăng."],
        ["Khi chi phí vận chuyển năm gồm chi phí cố định C_cđ và chi phí biến đổi C_bđ, tổng chi phí C_n bằng gì?", ["C_n = C_cđ + C_bđ", "C_n = C_cđ × C_bđ", "C_n = C_cđ − C_bđ", "C_n = C_bđ − C_cđ"], 0, "Cộng hai nhóm chi phí của cùng kỳ để được tổng chi phí."],
        ["Giá thành cho một tấn·hải lý được tính như thế nào?", ["Tổng chi phí ÷ Tổng sản lượng tính bằng tấn·hải lý", "Tổng chi phí × Tổng sản lượng tính bằng tấn·hải lý", "Tổng chi phí + Tổng sản lượng tính bằng tấn·hải lý", "Tổng sản lượng tính bằng tấn·hải lý − Tổng chi phí"], 0, "Muốn biết chi phí của một đơn vị luân chuyển, chia tổng chi phí cho tổng số tấn·hải lý đã thực hiện."],
        ["Giá thành trên một đơn vị sản lượng Q được tính theo công thức nào?", ["ΣC ÷ ΣQ", "ΣC × ΣQ", "ΣQ − ΣC", "ΣC + ΣQ"], 0, "Lấy tổng chi phí chia cho tổng sản lượng tương ứng để được chi phí bình quân một đơn vị."],
        ["Giá cước vận chuyển là gì?", ["Chi phí sản xuất dịch vụ vận tải", "Khoản giá khách hàng trả để sử dụng dịch vụ vận chuyển", "Lợi nhuận từ vận tải", "Chi phí cố định của chuyến"], 1, "Giá cước là mức giá thanh toán cho dịch vụ; giá thành là chi phí để cung ứng dịch vụ."],
        ["Yếu tố nào có thể ảnh hưởng đến giá cước vận chuyển?", ["Đặc tính hàng hóa", "Uy tín doanh nghiệp", "Chất lượng dịch vụ", "Cả A, B và C"], 3, "Hàng khó xử lý, chất lượng hoặc độ tin cậy dịch vụ có thể tác động đến mức giá và mức khách sẵn sàng trả."],
        ["Nếu hợp đồng thuê xe quy định giá cước tính theo quãng đường xe chạy, đơn vị công bố phù hợp là gì?", ["Đồng/giờ", "Đồng/hành khách", "Đồng/km", "Đồng/ngày"], 2, "Đơn giá tính trên mỗi kilômét phải có đơn vị đồng/km. Các cách tính cước khác dùng đơn vị khác."],
        ["Biến động giá cước do khủng hoảng kinh tế bất ngờ được phân loại thế nào khi đối chiếu với biến động mùa vụ?", ["Biến động mùa vụ đều đặn", "Biến động do cú sốc bên ngoài", "Biến động luôn xảy ra vào cùng tháng mỗi năm", "Giá cước không thể bị ảnh hưởng"], 1, "Khủng hoảng tác động đến cung và cầu vận tải như một cú sốc; nó không nhất thiết lặp lại theo mùa."],
        ["Biến động giá cước theo mùa là gì?", ["Biến động do chiến tranh", "Biến động lặp lại có quy luật theo thời điểm trong năm", "Biến động do khủng hoảng tài chính", "Biến động ngẫu nhiên không thường xuyên"], 1, "Mùa cao điểm, thu hoạch hoặc lễ Tết có thể tạo mô hình giá lặp lại theo thời gian."],
        ["Giá cước vận tải chuyên tuyến áp dụng cho loại hình nào?", ["Tuyến vận tải cố định", "Chỉ vận tải hành khách quốc tế", "Chỉ vận tải hàng hóa khối lượng lớn", "Các tuyến vận tải bất kỳ"], 0, "Vận tải chuyên tuyến tổ chức theo hành trình cố định giữa những điểm xác định."],
        ["Lợi nhuận từ khai thác phương tiện là gì?", ["Tổng doanh thu của doanh nghiệp", "Chênh lệch giữa doanh thu và chi phí khai thác", "Tổng vốn đầu tư phương tiện", "Chỉ doanh thu dịch vụ phụ trợ"], 1, "Lấy doanh thu khai thác trừ các chi phí khai thác liên quan trong cùng phạm vi."],
        ["Khoản nào không xuất hiện trực tiếp dưới dạng một hạng mục trong công thức lợi nhuận chuyến đi bằng doanh thu chuyến trừ chi phí chuyến?", ["Doanh thu từ chuyến đi", "Chi phí bảo trì phân bổ cho chuyến", "Toàn bộ giá trị tài sản cố định của doanh nghiệp", "Chi phí nhiên liệu chuyến đi"], 2, "Toàn bộ giá trị tài sản cố định không ghi thẳng vào chi phí chuyến. Tài sản có thể ảnh hưởng gián tiếp qua chi phí khấu hao phân bổ."],
        ["Lợi nhuận kế toán sau thuế được xác định như thế nào?", ["Bằng tổng doanh thu", "Lợi nhuận kế toán trước thuế trừ chi phí thuế thu nhập doanh nghiệp", "Bằng chênh lệch doanh thu và chi phí trước thuế", "Bằng tổng các khoản chi phí vận tải"], 1, "Dùng lợi nhuận kế toán trước thuế làm cơ sở và trừ chi phí thuế TNDN. Thu nhập chịu thuế có thể khác lợi nhuận kế toán."],
        ["Giá cước vận chuyển có thể phân loại theo những tiêu chí nào trong tài liệu?", ["Phương thức khai thác", "Đối tượng vận chuyển", "Riêng tình hình thị trường", "Cả A và B"], 3, "Có thể phân loại theo cách khai thác tuyến và theo loại đối tượng được vận chuyển."],
        ["Để tính lợi nhuận khai thác vận tải trong năm cần dùng yếu tố nào?", ["Tổng doanh thu và tổng chi phí khai thác trong năm", "Chỉ giá trị tài sản cố định", "Chỉ tốc độ tăng trưởng thị trường", "Chỉ khoản giảm trừ doanh thu"], 0, "Doanh thu và chi phí phải thuộc cùng kỳ và cùng phạm vi khai thác rồi mới lấy chênh lệch."],
        ["Nếu D_ch là doanh thu chuyến và C_ch là chi phí chuyến, lợi nhuận chuyến đi bằng gì?", ["D_ch − C_ch", "C_ch − D_ch", "D_ch × C_ch", "D_ch + C_ch"], 0, "Lợi nhuận bằng doanh thu trừ chi phí của chuyến đi."],
        ["Trong mô hình giản đơn chỉ xét lợi nhuận gộp L_g, chi phí bán hàng C_bh và chi phí quản lý C_ql, lợi nhuận trước thuế bằng gì?", ["L_g − (C_bh + C_ql)", "L_g + (C_bh + C_ql)", "C_bh − L_g", "L_g × C_bh"], 0, "Với giả định không có kết quả tài chính hay thu nhập, chi phí khác, lấy lợi nhuận gộp trừ chi phí bán hàng và quản lý. Khi có các khoản đó, phải tính cả chúng."]
      ], essaySource:"Nguồn đề bài: Giảng viên Nguyễn Thị Hạnh", essayQuestions:[
        ["Bài tập 1. Xác định doanh thu và lợi nhuận của một chuyến vận tải\nDoanh nghiệp vận tải đường bộ chở 16 tấn hàng từ Đà Nẵng đến Quy Nhơn. Cự ly tính cước là 320 km, đơn giá vận chuyển là 3.500 đồng/tấn·km. Doanh nghiệp thu phí xếp dỡ 900.000 đồng và phụ phí nhiên liệu bằng 5% cước vận chuyển. Doanh nghiệp giảm giá cho khách hàng 300.000 đồng.\nChi phí biến đổi gồm nhiên liệu 6.800.000 đồng, lương lái xe 1.500.000 đồng, cầu đường 1.100.000 đồng và bốc xếp do doanh nghiệp chi trả 500.000 đồng. Chi phí cố định phân bổ cho chuyến là 2.200.000 đồng.\n1. Tính cước vận chuyển.\n2. Tính doanh thu thuần của chuyến.\n3. Tính giá thành và lợi nhuận chuyến.\n4. Tính ROS theo lợi nhuận chuyến và tỷ suất lợi nhuận trên chi phí.", "Cước vận chuyển 17.920.000 đồng. Doanh thu thuần 19.416.000 đồng. Giá thành chuyến 12.100.000 đồng, lợi nhuận 7.316.000 đồng. ROS ≈ 37,68%, tỷ suất lợi nhuận trên chi phí ≈ 60,46%.", "1. Khối lượng luân chuyển = 16 × 320 = 5.120 tấn·km. Cước vận chuyển = 5.120 × 3.500 = 17.920.000 đồng.\n2. Phụ phí nhiên liệu = 17.920.000 × 5% = 896.000 đồng. Doanh thu thuần = 17.920.000 + 900.000 + 896.000 − 300.000 = 19.416.000 đồng.\n3. Chi phí biến đổi = 6.800.000 + 1.500.000 + 1.100.000 + 500.000 = 9.900.000 đồng. Cộng 2.200.000 đồng chi phí cố định được giá thành 12.100.000 đồng. Lợi nhuận = 19.416.000 − 12.100.000 = 7.316.000 đồng.\n4. ROS = 7.316.000 ÷ 19.416.000 × 100% ≈ 37,68%. Tỷ suất lợi nhuận trên chi phí = 7.316.000 ÷ 12.100.000 × 100% ≈ 60,46%."],
        ["Bài tập 5. Phân tích hiệu quả khai thác đội xe\nDoanh nghiệp thực hiện 100 chuyến mỗi tháng. Giá cước bình quân là 12 triệu đồng/chuyến, doanh thu bổ sung từ dịch vụ và phụ phí là 0,8 triệu đồng/chuyến, chi phí biến đổi bình quân là 7,2 triệu đồng/chuyến. Tổng chi phí cố định đội xe và quản lý là 300 triệu đồng/tháng. Vốn đầu tư bình quân dành cho đội xe là 2.400 triệu đồng.\nPhương án A tăng giá cước vận chuyển chính 4% và giữ nguyên sản lượng. Phương án B giữ nguyên giá cước nhưng giá nhiên liệu tăng làm chi phí biến đổi bình quân tăng 6%. Ở cả hai phương án, doanh thu bổ sung, số chuyến và chi phí cố định giữ nguyên. Chi phí biến đổi ở phương án A giữ nguyên.\n1. Tính doanh thu thuần, lãi góp và lợi nhuận hiện tại.\n2. Tính ROS và ROI năm hóa đơn giản nếu lợi nhuận tháng ổn định trong 12 tháng.\n3. Tính lợi nhuận và ROS theo từng phương án A, B.", "Hiện tại mỗi tháng doanh thu thuần 1.280 triệu đồng, lãi góp 560 triệu đồng và lợi nhuận 260 triệu đồng. ROS ≈ 20,31%, ROI năm hóa 130%.\nPhương án A có lợi nhuận 308 triệu đồng/tháng, ROS ≈ 23,19%. Phương án B có lợi nhuận 216,8 triệu đồng/tháng, ROS ≈ 16,94%.", "1. Đơn vị tính là triệu đồng. Doanh thu thuần = 100 × (12 + 0,8) = 1.280. Chi phí biến đổi = 100 × 7,2 = 720. Lãi góp = 1.280 − 720 = 560. Lợi nhuận tháng = 560 − 300 = 260.\n2. ROS = 260 ÷ 1.280 × 100% ≈ 20,31%. Lợi nhuận năm giả định = 260 × 12 = 3.120. ROI năm hóa đơn giản = 3.120 ÷ 2.400 × 100% = 130%.\n3. A: Cước chính mới = 12 × 1,04 = 12,48/chuyến. Doanh thu thuần = 100 × (12,48 + 0,8) = 1.328. Lợi nhuận = 1.328 − 720 − 300 = 308. ROS = 308 ÷ 1.328 × 100% ≈ 23,19%.\nB: Chi phí biến đổi mới = 7,2 × 1,06 = 7,632/chuyến, tương đương 763,2/tháng. Lợi nhuận = 1.280 − 763,2 − 300 = 216,8. ROS = 216,8 ÷ 1.280 × 100% ≈ 16,94%."]
      ]},
      {title:"Ôn tập đề", essayQuestions:[
        ["Bài 1. Doanh thu và lợi nhuận một chuyến xe\nDoanh nghiệp vận tải chở 18 tấn hàng trên cự ly tính cước 280 km, với đơn giá 3.200 đồng/tấn·km. Doanh nghiệp thu 750.000 đồng phí xếp dỡ và phụ phí nhiên liệu bằng 4% cước vận chuyển. Doanh nghiệp giảm giá 250.000 đồng cho khách hàng.\nChi phí chuyến gồm nhiên liệu 5.800.000 đồng, lương lái xe 1.300.000 đồng, phí cầu đường 900.000 đồng, chi phí bốc xếp 450.000 đồng và chi phí cố định phân bổ 1.950.000 đồng. Các khoản tiền đều chưa có thuế GTGT.\n1. Tính cước vận chuyển.\n2. Tính doanh thu thuần của chuyến.\n3. Tính giá thành và lợi nhuận chuyến.\n4. Tính ROS và tỷ suất lợi nhuận trên chi phí.", "Cước vận chuyển 16.128.000 đồng. Doanh thu thuần 17.273.120 đồng. Giá thành 10.400.000 đồng. Lợi nhuận 6.873.120 đồng. ROS ≈ 39,79%. Tỷ suất lợi nhuận trên chi phí ≈ 66,09%.", "1. Khối lượng luân chuyển = 18 × 280 = 5.040 tấn·km. Cước vận chuyển = 5.040 × 3.200 = 16.128.000 đồng.\n2. Phụ phí nhiên liệu = 16.128.000 × 4% = 645.120 đồng. Doanh thu thuần = 16.128.000 + 750.000 + 645.120 − 250.000 = 17.273.120 đồng.\n3. Chi phí biến đổi = 5.800.000 + 1.300.000 + 900.000 + 450.000 = 8.450.000 đồng. Giá thành = 8.450.000 + 1.950.000 = 10.400.000 đồng. Lợi nhuận = 17.273.120 − 10.400.000 = 6.873.120 đồng.\n4. ROS = 6.873.120 ÷ 17.273.120 × 100% ≈ 39,79%. Tỷ suất lợi nhuận trên chi phí = 6.873.120 ÷ 10.400.000 × 100% ≈ 66,09%."],
        ["Bài 2. Hiệu quả khai thác đội xe theo hai phương án\nDoanh nghiệp thực hiện 120 chuyến mỗi tháng. Giá cước chính bình quân là 10,5 triệu đồng/chuyến và doanh thu bổ sung là 0,75 triệu đồng/chuyến. Chi phí biến đổi bình quân là 6,4 triệu đồng/chuyến. Chi phí cố định là 330 triệu đồng/tháng. Vốn đầu tư bình quân dành cho đội xe là 2.800 triệu đồng.\nPhương án A tăng giá cước chính 5%, chi phí biến đổi giữ nguyên. Phương án B giữ nguyên giá cước chính, nhưng giá nhiên liệu tăng làm chi phí biến đổi bình quân tăng 8%. Cả hai phương án đều giữ nguyên số chuyến, doanh thu bổ sung mỗi chuyến và chi phí cố định.\n1. Tính doanh thu thuần, lãi góp và lợi nhuận tháng hiện tại.\n2. Tính ROS và ROI năm hóa đơn giản nếu lợi nhuận tháng ổn định trong 12 tháng.\n3. Tính lợi nhuận tháng và ROS của từng phương án.", "Hiện tại doanh thu thuần 1.350 triệu đồng/tháng, lãi góp 582 triệu đồng/tháng và lợi nhuận 252 triệu đồng/tháng. ROS ≈ 18,67%. ROI năm hóa 108%.\nPhương án A có lợi nhuận 315 triệu đồng/tháng và ROS ≈ 22,29%. Phương án B có lợi nhuận 190,56 triệu đồng/tháng và ROS ≈ 14,12%.", "1. Tính theo triệu đồng. Doanh thu thuần = 120 × (10,5 + 0,75) = 1.350. Tổng chi phí biến đổi = 120 × 6,4 = 768. Lãi góp = 1.350 − 768 = 582. Lợi nhuận = 582 − 330 = 252.\n2. ROS = 252 ÷ 1.350 × 100% ≈ 18,67%. Lợi nhuận năm = 252 × 12 = 3.024. ROI năm hóa = 3.024 ÷ 2.800 × 100% = 108%.\n3. Phương án A. Cước chính mới = 10,5 × 1,05 = 11,025/chuyến. Doanh thu thuần = 120 × (11,025 + 0,75) = 1.413. Lợi nhuận = 1.413 − 768 − 330 = 315. ROS = 315 ÷ 1.413 × 100% ≈ 22,29%.\nPhương án B. Tổng chi phí biến đổi = 768 × 1,08 = 829,44. Lợi nhuận = 1.350 − 829,44 − 330 = 190,56. ROS = 190,56 ÷ 1.350 × 100% ≈ 14,12%."]
      ]},
      {title:"Đề kiểm tra giữa kỳ ngày 31-10 · Đề 1",
        quizQuestions:[
          ["Trong quá trình sản xuất vận tải, phương tiện vận tải đóng vai trò gì?", ["Sức lao động", "Tư liệu lao động chỉ tác động gián tiếp lên đối tượng vận chuyển", "Tư liệu lao động chủ yếu trực tiếp tác động lên đối tượng vận chuyển", "Sản phẩm đầu ra cuối cùng"], 2, "Phương tiện là tư liệu lao động dùng trực tiếp để thay đổi vị trí của hàng hóa hoặc hành khách. Phương án B trong ảnh gần trùng với C nên đã làm rõ sự khác biệt."],
          ["Ưu điểm chính của tổ hợp đầu kéo – sơ-mi rơ-moóc so với xe tải liền khối là gì?", ["Tách bộ phận tạo lực kéo khỏi bộ phận mang tải, giúp đổi moóc nhanh và tăng số vòng quay", "Không cần bảo dưỡng phanh", "Luôn dễ đi vào hẻm nhỏ", "Giá mua luôn rẻ hơn xe tải nhẹ"], 0, "Đầu kéo có thể đổi sang moóc đã sẵn sàng thay vì chờ một moóc xếp hoặc dỡ hàng."],
          ["TEU dùng để đo năng lực của loại phương tiện hoặc thiết bị nào?", ["Toa xe bồn", "Tàu thủy và thiết bị vận chuyển container", "Xe ben chở cát đá", "Máy bay chở khách cỡ nhỏ"], 1, "Một TEU tương đương một container tiêu chuẩn dài 20 feet."],
          ["Theo cách tính trong đề, tốc độ khai thác của phương tiện được xác định thế nào?", ["Quãng đường rỗng ÷ thời gian chạy rỗng", "Tổng quãng đường ÷ tổng thời gian thực hiện nhiệm vụ, kể cả dừng, chờ và xếp dỡ", "Tốc độ tối đa ghi trên đồng hồ xe", "Quãng đường chạy ÷ thời gian xe thực sự di chuyển"], 1, "Chỉ tiêu trong đề bao quát cả thời gian chạy và thời gian phục vụ chuyến. Chia riêng cho thời gian chạy cho tốc độ khi di chuyển."],
          ["Hệ số sử dụng quãng đường β được tính thế nào?", ["Quãng đường rỗng ÷ quãng đường có hàng", "Quãng đường có hàng ÷ tổng quãng đường", "Tổng quãng đường ÷ quãng đường có hàng", "Quãng đường rỗng ÷ tổng quãng đường"], 1, "β đo phần quãng đường có hàng trong toàn bộ hành trình."],
          ["Tỷ lệ chạy rỗng r₀ = 25% có nghĩa là gì?", ["Trong 100 km, xe chạy có hàng 25 km", "Xe sử dụng 25% tải trọng danh nghĩa", "Xe nằm xưởng 25% thời gian", "Trong 100 km, xe chạy không mang hàng 25 km"], 3, "Tỷ lệ chạy rỗng tính theo quãng đường, không theo thời gian hay tải trọng."],
          ["Hệ số sử dụng trọng tải động phản ánh điều gì?", ["Mức đầy tải lúc rời kho", "Mức sử dụng năng lực trọng tải có xét cự ly, bằng tấn·km thực tế chia tấn·km cung ứng", "Tỷ lệ thời gian xe chạy trên đường", "Tỷ lệ số xe hoạt động trên tổng số xe"], 1, "So sánh khối lượng luân chuyển thực tế với năng lực luân chuyển trên phạm vi quãng đường dùng để tính chỉ tiêu."],
          ["Công thức nào xác định số xe tối thiểu để thực hiện kế hoạch Qₖₕ, khi Q₁ₓₑ là sản lượng thực hiện được của một xe trong cùng kỳ?", ["A cần = Qₖₕ ÷ Q₁ₓₑ, làm tròn lên. Có thể ước tính Q₁ₓₑ từ tải trọng, hệ số sử dụng tải, số vòng và hệ số hoàn thành.", "A cần = Qₖₕ × Q₁ₓₑ", "A cần = khối lượng luân chuyển ÷ cự ly bình quân", "A cần = số vòng quay ÷ tải trọng danh nghĩa"], 0, "Chia tổng sản lượng yêu cầu cho khả năng của một xe rồi làm tròn lên để đủ xe."],
          ["Sản lượng hòa vốn khi so sánh đội xe tự đầu tư và thuê ngoài là bao nhiêu? Gọi F là chi phí cố định, v là chi phí biến đổi đơn vị và p là đơn giá thuê ngoài, với p > v.", ["Q* = v ÷ F", "Q* = F ÷ (p − v)", "Q* = F ÷ p", "Q* = F + v"], 1, "Tại điểm hòa vốn, F + vQ = pQ. Chuyển vế được Q* = F ÷ (p − v)."],
          ["Mô hình đội lõi và năng lực linh hoạt có ưu điểm gì?", ["Sở hữu đủ xe cho ngày cao điểm nhất năm", "Thuê ngoài toàn bộ và không sở hữu phương tiện", "Dùng xe sở hữu cho nhu cầu nền ổn định, kết hợp thuê ngoài cho phần biến động cao điểm", "Chỉ sử dụng xe tải nhẹ dưới 1 tấn"], 2, "Đội lõi đáp ứng khối lượng ổn định, còn thuê ngoài giúp bổ sung năng lực khi nhu cầu tăng."],
          ["Đối tượng lao động trong sản xuất vận tải là gì?", ["Hàng hóa hoặc hành khách cần thay đổi vị trí không gian", "Xe tải, đường sá, công nghệ thông tin và luật pháp", "Lái xe và nhân viên điều độ", "Nhiên liệu"], 0, "Sản xuất vận tải tác động lên vị trí của hàng hóa hoặc hành khách."],
          ["Cự ly vận chuyển bình quân của hàng hóa được tính thế nào? Gọi P là khối lượng luân chuyển, Q là khối lượng vận chuyển.", ["Q ÷ P", "P ÷ Q", "Q × P", "Tải trọng xe ÷ số chuyến"], 1, "Tấn·km chia cho tấn cho kết quả tính bằng km."],
          ["Vì sao vận tải có thể làm tăng giá trị sử dụng của hàng hóa dù không tạo ra vật phẩm mới?", ["Vì vận tải sơn lại bao bì", "Vì vận tải tăng sức chứa kho bãi", "Vì giá cước do Nhà nước quy định", "Vì hàng được đưa đến đúng địa điểm và thời điểm có nhu cầu"], 3, "Đưa hàng đến nơi và lúc cần dùng giúp khách hàng tiếp cận và sử dụng hàng hóa."],
          ["Tổ hợp công cụ nào giúp cân bằng cung – cầu khi nhu cầu vận tải tăng vào giờ cao điểm?", ["Phạt khách đi vào giờ thấp điểm", "Chỉ mua xe và để trống giờ thấp điểm", "Định giá theo thời điểm, đặt chỗ sớm, điều độ linh hoạt và quản lý lịch hẹn", "Chỉ áp dụng đặt chỗ sớm và cố định cửa đến"], 2, "Định giá và đặt chỗ có thể dàn đều nhu cầu, còn điều độ và lịch hẹn giúp phân bổ năng lực theo từng khung giờ."],
          ["Hiệu ứng mạng trong vận tải biểu hiện thế nào?", ["Giá trị dịch vụ có thể tăng khi số điểm kết nối, tần suất và khả năng chuyển tiếp tăng", "Giá trị dịch vụ luôn không đổi khi kết nối tăng", "Nhiên liệu tiêu thụ giảm về 0", "Hiệu ứng chỉ áp dụng với đường ống"], 0, "Mạng lưới có nhiều kết nối và chuyến hơn thường cho người dùng thêm lựa chọn đi lại hoặc gửi hàng."],
          ["Phương án nào liệt kê đầy đủ nhất các nhóm hàng trong cách phân loại dùng ở đề?", ["Nội địa và quốc tế", "Bách hóa, container, rời, lỏng, lạnh, nguy hiểm, siêu trường siêu trọng", "Bách hóa, container, rời, lỏng, lạnh, nguy hiểm", "Đơn phương thức và đa phương thức"], 1, "B đầy đủ hơn C vì có nhóm hàng siêu trường, siêu trọng."],
          ["Phương thức nào phù hợp nhất để vận chuyển 20.000 tấn than trên cự ly 800 km, nếu có hạ tầng phù hợp?", ["Xe tải nhẹ", "Máy bay chở hàng", "Đường thủy, đường biển hoặc đường sắt", "Chuyển phát nhanh bưu điện"], 2, "Các phương thức này phù hợp với hàng rời khối lượng lớn trên cự ly dài."],
          ["Nếu rút ngắn vận chuyển từ 10 ngày xuống 4 ngày, khoản nào giảm trực tiếp theo thời gian hàng nằm trên đường, các yếu tố khác giữ nguyên?", ["Cước tàu biển", "Phí bảo hiểm hàng hóa", "Chi phí bốc xếp cảng", "Chi phí tồn kho trên đường"], 3, "Hàng đi ít ngày hơn làm giảm chi phí vốn bị giữ trong hàng tồn kho đang vận chuyển."],
          ["Tỷ suất lợi nhuận trên doanh thu ROS được tính thế nào?", ["Lợi nhuận ÷ doanh thu × 100%", "Doanh thu ÷ chi phí × 100%", "Tấn·km ÷ tổng chi phí × 100%", "Lợi nhuận ÷ vốn cố định × 100%"], 0, "ROS đo phần lợi nhuận trên mỗi đồng doanh thu trong cùng kỳ."],
          ["Mất cân đối luồng hàng hai chiều thường gây hậu quả kinh tế trực tiếp nào?", ["Tăng quãng đường chạy rỗng và chi phí bình quân trên đơn vị hàng", "Tăng tốc độ xe và vì thế tăng chi phí bình quân", "Giảm thời gian bảo dưỡng", "Tự động tăng giá trị hàng hóa"], 0, "Chiều ít hàng vẫn phát sinh chi phí vận hành, khiến chi phí phân bổ cho hàng thực chở tăng."]
        ],
        essayQuestions:[
          ["Bài 1. Đội xe bưu chính chặng cuối xử lý 15.000 đơn/ngày, bình quân 1,5 kg/đơn. Tỷ lệ giao lần đầu thành công là 80%. Các đơn không thành công được giao lại một lần.\na) Tính khối lượng giao đi ban đầu.\nb) Tính số đơn giao lại và tổng khối lượng xử lý qua hai lượt.", "Ban đầu 22,5 tấn. Có 3.000 đơn giao lại. Tổng khối lượng xử lý qua hai lượt là 27 tấn.", "Ban đầu: 15.000 × 1,5 = 22.500 kg = 22,5 tấn. Số đơn giao lại = 15.000 × 20% = 3.000 đơn. Lượt hai xử lý 3.000 × 1,5 = 4.500 kg = 4,5 tấn, giả sử đơn giao lại vẫn có khối lượng bình quân 1,5 kg/đơn. Tổng hai lượt = 22,5 + 4,5 = 27 tấn."],
          ["Bài 2. Đoàn tàu chở 1.500 tấn từ A đến B trên cự ly 600 km, rồi chạy rỗng 200 km theo đường tắt từ B về A. Tính tổng quãng đường, hệ số sử dụng quãng đường β và tỷ lệ chạy rỗng r₀.", "Tổng quãng đường 800 km. β = 0,75 (75%). r₀ = 25%.", "Tổng quãng đường = 600 + 200 = 800 km. β = 600 ÷ 800 = 0,75. Tỷ lệ chạy rỗng = 200 ÷ 800 × 100% = 25%."],
          ["Bài 3. Doanh nghiệp cân nhắc tự mua xe chuyên dụng hoặc thuê ngoài 3PL. Tự mua xe có chi phí cố định 240 triệu đồng/năm và chi phí biến đổi 1,5 triệu đồng/tấn. Thuê 3PL có giá 2,3 triệu đồng/tấn.\na) Tính sản lượng hòa vốn.\nb) Nếu sản lượng dao động từ 100 đến 500 tấn/năm, nên chọn phương án nào?", "Hòa vốn ở 300 tấn/năm. Dưới 300 tấn, thuê ngoài rẻ hơn. Trên 300 tấn, tự mua rẻ hơn theo dữ liệu đề. Nếu nhu cầu chưa ổn định và thường xuống dưới ngưỡng, thuê ngoài giúp tránh gánh chi phí cố định.", "Gọi Q là sản lượng năm. Chi phí tự mua = 240 + 1,5Q, chi phí thuê = 2,3Q, cùng tính bằng triệu đồng. Cho hai chi phí bằng nhau được Q = 240 ÷ 0,8 = 300.\nỞ 100 tấn: tự mua 390 triệu đồng, thuê 230 triệu đồng. Ở 500 tấn: tự mua 990 triệu đồng, thuê 1.150 triệu đồng. Khoảng 100–500 tấn nằm hai phía của ngưỡng, nên muốn chọn một phương án cho cả kỳ cần thêm dự báo hoặc xác suất sản lượng. Nếu có nhu cầu nền đủ ổn định, doanh nghiệp cũng có thể xem xét đội xe lõi kết hợp thuê cho phần cao điểm."]
        ]
      },
      {title:"Đề kiểm tra giữa kỳ ngày 31-10 · Đề 2",
        quizQuestions:[
          ["Theo nghĩa kinh tế – kinh doanh, vận tải được hiểu là gì?", ["Sự đi lại tự do của phương tiện trên mạng lưới đường bộ", "Chỉ thực hiện bốc xếp tại kho bãi của doanh nghiệp", "Sản xuất, chế tạo phương tiện vận tải mới", "Cung ứng dịch vụ dịch chuyển hàng hóa theo cam kết về thời gian, an toàn, chất lượng và giá cả"], 3, "Doanh nghiệp cung ứng sự dịch chuyển theo điều kiện dịch vụ. Bốc xếp có thể là hoạt động hỗ trợ. Phương án B được làm rõ để tránh chồng lấn."],
          ["Sản phẩm cốt lõi của hoạt động vận tải là gì?", ["Vật phẩm tiêu dùng mới tạo ra trong kho", "Số phương tiện hiện có của doanh nghiệp", "Sự thay đổi có ích về vị trí không gian của đối tượng vận tải", "Hành khách, hàng hóa và hạ tầng tại điểm đến"], 2, "Kết quả cốt lõi là hàng hóa hoặc hành khách được đưa đến vị trí cần thiết."],
          ["Chỉ tiêu nào phản ánh đồng thời khối lượng và cự ly vận chuyển?", ["Khối lượng luân chuyển (tấn·km hoặc hành khách·km)", "Khối lượng vận chuyển (tấn hoặc hành khách)", "Cự ly vận chuyển bình quân (km)", "Số chuyến phương tiện trong kỳ"], 0, "Khối lượng luân chuyển bằng tổng khối lượng nhân cự ly tương ứng của từng lô hoặc chặng."],
          ["Nhu cầu vận tải có đặc điểm kinh tế quan trọng nào?", ["Nhu cầu độc lập với nền kinh tế", "Nhu cầu dẫn xuất từ sản xuất, tiêu dùng và thương mại", "Chỉ xuất hiện ở đô thị lớn", "Chỉ phát sinh theo mùa và không liên quan đến nhu cầu hoạt động tại điểm đến"], 1, "Người dùng cần vận tải để thực hiện hoạt động khác. Mùa vụ, không gian và thời gian ảnh hưởng đến mức nhu cầu."],
          ["Vì sao năng lực vận tải chưa sử dụng không thể cất kho để dùng sau?", ["Vì phương tiện có giá trị lớn", "Vì giá nhiên liệu biến động", "Vì pháp luật cấm lưu kho dịch vụ", "Vì sản xuất và tiêu dùng dịch vụ vận tải diễn ra đồng thời"], 3, "Chỗ trống trên một chuyến đã khởi hành không thể chuyển sang chuyến sau dưới dạng dịch vụ tồn kho."],
          ["Kinh tế mật độ trong vận tải thể hiện khi nào?", ["Chi phí bình quân tăng khi mở mạng lưới sang vùng mới", "Chi phí đơn vị giảm khi khối lượng trên một tuyến hoặc mạng lưới xác định tăng", "Doanh nghiệp mua thêm nhiều phương tiện cùng loại", "Giá cước tăng vào giờ cao điểm"], 1, "Trên mạng lưới xác định, lưu lượng cao hơn có thể phân bổ chi phí cố định cho nhiều đơn vị và cải thiện mức khai thác."],
          ["Chỉ tiêu OTD (On-Time Delivery) phản ánh thuộc tính nào?", ["Khối lượng hàng đã vận chuyển", "Tỷ lệ chạy rỗng", "Độ đúng hạn và độ tin cậy về thời gian của dịch vụ", "Tỷ suất lợi nhuận trên doanh thu"], 2, "OTD đo tỷ lệ giao đúng hạn theo mốc thời gian cam kết."],
          ["Nếu giao nhanh hơn và thời gian giao ổn định hơn, nhóm chi phí tồn kho nào có thể giảm?", ["Chỉ cước vận tải trực tiếp", "Chi phí nhiên liệu và chi phí bảo dưỡng", "Tồn kho trên đường và tồn kho an toàn", "Chỉ chi phí bảo dưỡng"], 2, "Thời gian vận chuyển ngắn hơn giảm tồn kho trên đường. Tồn kho an toàn có thể giảm nếu thời gian chờ ngắn hơn hoặc ít biến động hơn, tùy cách tính và mức phục vụ."],
          ["Vận tải tự dùng có ưu thế chủ yếu nào?", ["Tính chủ động cao, dễ kiểm soát chất lượng và bảo mật", "Tối ưu hóa mật độ cho toàn thị trường", "Không cần đầu tư vốn cố định ban đầu", "Tải trọng luôn được sử dụng 100% cả hai chiều"], 0, "Tổ chức nội bộ giúp doanh nghiệp chủ động lịch trình, tiêu chuẩn phục vụ và quy trình bảo mật."],
          ["Vận tải đường bộ có ưu thế tương đối nổi bật nào?", ["Cước đơn vị luôn thấp nhất", "Cung cấp dịch vụ cửa đến cửa linh hoạt và có thể khai thác tần suất cao", "Không chịu ảnh hưởng của ùn tắc", "Chở đồng thời lô hàng siêu nặng hàng vạn tấn"], 1, "Mạng đường bộ rộng giúp tiếp cận trực tiếp điểm lấy và giao hàng."],
          ["Nhu cầu và lượng cầu vận tải khác nhau thế nào?", ["Nhu cầu mô tả quan hệ giữa các mức giá và lượng dịch vụ muốn mua. Lượng cầu là lượng mua tại một mức giá xác định.", "Nhu cầu là lượng tại một mức giá, còn lượng cầu là toàn bộ quan hệ cầu – giá.", "Hai thuật ngữ hoàn toàn đồng nghĩa.", "Lượng cầu luôn lớn hơn nhu cầu."], 0, "Thay đổi giá làm thay đổi lượng cầu dọc theo đường cầu. Các yếu tố ngoài giá có thể làm dịch chuyển đường cầu."],
          ["Trường hợp nào mô tả nhu cầu vận tải bị kìm nén?", ["Khách mua được vé xe buýt giá rẻ ngoài giờ cao điểm", "Chủ hàng muốn gửi hàng nhưng không thể thực hiện do thiếu phương tiện hoặc cước quá cao", "Doanh nghiệp vẫn gửi hàng nhưng chuyển từ đường sắt sang đường bộ", "Khách chủ động hoãn chuyến vì đổi kế hoạch dù vẫn có phương tiện và giá phù hợp"], 1, "Nhu cầu tiềm ẩn không thành chuyến thực tế vì có rào cản. Phương án D đã được làm rõ vì bản gốc cũng mô tả nhu cầu bị kìm nén."],
          ["Công thức độ co giãn của lượng cầu theo giá cước là gì?", ["% thay đổi lượng cầu ÷ % thay đổi giá cước", "% thay đổi giá cước ÷ % thay đổi lượng cầu", "% thay đổi lượng cầu ÷ % thay đổi thu nhập", "Lượng cầu thực tế − lượng cầu dự báo"], 0, "Chỉ tiêu đo lượng cầu thay đổi bao nhiêu phần trăm khi giá cước thay đổi một phần trăm."],
          ["Nhu cầu vận chuyển nhóm hàng nào thường ít nhạy với giá cước nhất khi thiếu phương án thay thế?", ["Vật liệu xây dựng giá trị thấp đi xa", "Hàng thông thường có thể trì hoãn và dễ đổi phương thức", "Hàng cấp bách, linh kiện sản xuất JIT hoặc hàng giá trị rất cao cần giao đúng hẹn", "Chuyến du lịch giải trí gia đình"], 2, "Chi phí chậm giao hoặc gián đoạn sản xuất có thể lớn hơn mức chênh lệch giá cước. Phương án B được làm rõ vì bản gốc lặp ví dụ ở C."],
          ["Chi phí khái quát của hành trình thường bao gồm gì?", ["Chỉ giá cước trực tiếp", "Giá cước, phí đường nếu có, giá trị thời gian và chi phí rủi ro hoặc bất tiện", "Luôn cộng cả giá mua phương tiện vào giá cước của mỗi chuyến", "Chỉ bảo dưỡng và lương lái xe"], 1, "Chi phí khái quát quy thời gian và các bất tiện về cùng đơn vị tiền với chi phí trực tiếp. Chỉ cộng khoản phí phát sinh riêng để tránh tính trùng."],
          ["Khi công nghiệp chuyển sang chế biến sâu và hàng nhẹ có giá trị cao, cường độ vận tải (tấn·km/GDP) có xu hướng thế nào?", ["Tăng mạnh", "Không chịu ảnh hưởng của cơ cấu sản xuất", "Luôn giữ nguyên", "Giảm"], 3, "GDP có thể tăng nhanh hơn khối lượng luân chuyển, khiến số tấn·km trên mỗi đơn vị GDP giảm."],
          ["Mô hình trung bình động đơn giản MA(n) có đặc điểm nào?", ["Đặt trọng số lớn nhất lên quan sát xa nhất", "Làm trơn biến động ngắn hạn bằng trung bình cộng của n kỳ gần nhất", "Dự báo tuyệt đối chính xác các điểm gãy", "Bắt buộc phải có biến giải thích như GDP"], 1, "MA(n) gán trọng số bằng nhau cho n quan sát trong cửa sổ gần nhất."],
          ["MAPE được tính theo công thức nào? Gọi Yₜ là số thực tế khác 0, Fₜ là số dự báo và n là số kỳ.", ["(100 ÷ n) × tổng các giá trị tuyệt đối của tỷ số (Yₜ − Fₜ) ÷ Yₜ", "Tổng sai số ÷ n", "Căn bậc hai của trung bình bình phương sai số", "Tổng dự báo ÷ tổng thực tế × 100"], 0, "MAPE là trung bình sai số phần trăm tuyệt đối. Dấu giá trị tuyệt đối đã được bổ sung vì công thức trong ảnh thiếu dấu này."],
          ["Trong mô hình dự báo nhu cầu vận tải bốn bước, bước thứ hai là gì?", ["Phát sinh và thu hút chuyến đi", "Phân phối chuyến đi giữa các cặp vùng đi – đến (O–D)", "Lựa chọn phương thức vận tải", "Phân bổ luồng lên mạng lưới"], 1, "Trình tự chuẩn là phát sinh chuyến, phân phối chuyến, chọn phương thức và phân bổ lên mạng."],
          ["Phương pháp Delphi có ưu điểm nổi bật nào?", ["Cho kết quả trong năm phút", "Không cần kinh nghiệm con người", "Dựa hoàn toàn vào hồi quy tuyến tính", "Tham vấn chuyên gia qua nhiều vòng ẩn danh để giảm áp lực nhóm và hỗ trợ đồng thuận"], 3, "Ẩn danh giúp hạn chế ảnh hưởng cá nhân nổi trội. Phản hồi qua các vòng giúp chuyên gia xem xét lại nhận định."]
        ],
        essayQuestions:[
          ["Bài 1. Trong một ngày, doanh nghiệp vận chuyển ba lô hàng: 40 tấn đi 50 km, 25 tấn đi 120 km và 15 tấn đi 200 km. Tính tổng khối lượng vận chuyển Q, tổng khối lượng luân chuyển P và cự ly vận chuyển bình quân.", "Q = 80 tấn. P = 8.000 tấn·km. Cự ly bình quân = 100 km.", "Q = 40 + 25 + 15 = 80 tấn. P = 40 × 50 + 25 × 120 + 15 × 200 = 2.000 + 3.000 + 3.000 = 8.000 tấn·km. Cự ly bình quân = P ÷ Q = 8.000 ÷ 80 = 100 km."],
          ["Bài 2. Nhu cầu vận chuyển bình quân là 100 đơn vị/ngày. Thời gian vận chuyển từ nhà cung cấp về kho là 8 ngày, có thể giảm còn 5 ngày. Tính lượng tồn kho trên đường trước và sau khi cải tiến, rồi tính lượng giảm.", "Trước cải tiến: 800 đơn vị. Sau cải tiến: 500 đơn vị. Giảm 300 đơn vị.", "Khi lưu lượng bình quân ổn định, tồn kho trên đường = nhu cầu bình quân mỗi ngày × số ngày vận chuyển. Ban đầu 100 × 8 = 800. Sau cải tiến 100 × 5 = 500. Mức giảm = 800 − 500 = 300 đơn vị."],
          ["Bài 3. Doanh nghiệp cân nhắc mua xe chuyên dụng hoặc thuê 3PL. Tự mua có chi phí cố định 240 triệu đồng/năm và chi phí biến đổi 1,5 triệu đồng/tấn. Thuê 3PL có giá 2,3 triệu đồng/tấn. Tính sản lượng hòa vốn và phân tích lựa chọn nếu sản lượng dao động từ 100 đến 500 tấn/năm.", "Hòa vốn ở 300 tấn/năm. Dưới ngưỡng, thuê ngoài rẻ hơn. Trên ngưỡng, tự mua rẻ hơn theo dữ liệu đề.", "Đặt 240 + 1,5Q = 2,3Q, suy ra Q = 240 ÷ 0,8 = 300 tấn/năm. Ở 100 tấn, tự mua tốn 390 triệu đồng và thuê tốn 230 triệu đồng. Ở 500 tấn, hai chi phí lần lượt là 990 và 1.150 triệu đồng. Khoảng dự báo đi qua ngưỡng hòa vốn, nên lựa chọn cần dựa vào sản lượng kỳ vọng và rủi ro. Nếu thường xuyên có năm sản lượng thấp, thuê ngoài giúp tránh chi phí cố định."]
        ]
      },
      {title:"Chương 4 · Hành trình và hệ số khai thác", shortQuestions:[
        ["Phân biệt quá trình vận chuyển và hành trình.", "Quá trình vận chuyển đưa hàng hoặc hành khách từ điểm đi đến điểm đến. Hành trình là lộ trình phương tiện thực hiện, có thể gồm nhiều chặng.", "Tàu chạy hành trình A–B–C–A có thể phục vụ nhiều lô hàng với điểm đi, điểm đến khác nhau. Một chặng của hành trình cũng có thể chạy rỗng."],
        ["Nêu các chỉ tiêu thời gian khai thác phương tiện trong năm, cách tính, đơn vị và ý nghĩa.", "Các chỉ tiêu gồm thời gian có mặt, thời gian khai thác, thời gian chạy, thời gian đỗ, hệ số vận doanh và hệ số vận hành.", "Thời gian khai thác = thời gian có mặt − thời gian không khai thác. Thời gian chuyến = thời gian chạy + thời gian đỗ. Quy đổi về cùng đơn vị giờ hoặc ngày.\nHệ số vận doanh = thời gian khai thác ÷ thời gian có mặt. Hệ số vận hành = thời gian chạy ÷ thời gian khai thác. Chúng phản ánh mức huy động phương tiện và phần thời gian thực sự chạy."],
        ["Nêu cách tính, ý nghĩa của hệ số lợi dụng trọng tải, hệ số lợi dụng quãng đường có hàng và hệ số thay đổi hàng hóa trong chuyến.", "Ba hệ số đo mức dùng sức chở, tỷ lệ quãng đường có hàng và mức thay hàng dọc tuyến.", "Gọi D là trọng tải, P là khối lượng luân chuyển, Lₕ là quãng đường có hàng, L là tổng quãng đường và Q là khối lượng vận chuyển. Hệ số trọng tải theo cự ly có hàng α = P ÷ (D × Lₕ). Hệ số quãng đường γ = Lₕ ÷ L. Với cùng quy ước α, hệ số thay đổi hàng β = Q ÷ (D × α)."]
      ]},
      {title:"Chương 4 · Sản lượng và năng suất", shortQuestions:[
        ["Sản lượng khai thác phương tiện trong chuyến đi là gì và tính như thế nào?", "Gồm khối lượng vận chuyển Q và khối lượng luân chuyển P.", "Q là tổng khối lượng các lô nhận xếp trong chuyến, tính mỗi lô một lần. P = Σ(qᵢ × lᵢ), với qᵢ là tải trên chặng i và lᵢ là cự ly chặng. Q tính bằng tấn hoặc TEU, P bổ sung đơn vị cự ly."],
        ["Sản lượng khai thác phương tiện trong năm là gì và tính như thế nào?", "Là tổng sản lượng vận chuyển và luân chuyển của các chuyến trong năm.", "Cộng Q và P của từng chuyến. Nếu các chuyến tương đương, nhân sản lượng một chuyến với số chuyến. Khi tính số chuyến hoàn thành, lấy phần nguyên của thời gian khai thác năm chia thời gian một chuyến."],
        ["Năng suất khai thác phương tiện là gì, có ý nghĩa và tính như thế nào?", "Là sản lượng trên một đơn vị thời gian hoặc năng lực phương tiện.", "Ví dụ, năng suất ngày chạy = P ÷ số ngày chạy. Năng suất trên tấn trọng tải-ngày = P ÷ (trọng tải × số ngày được xét). Chỉ so sánh các chỉ tiêu có cùng đơn vị và cơ sở thời gian."]
      ]},
      {title:"Chương 4 · Bài 1–2 · Khai thác đội xe", essayQuestions:[
        ["Bài 1. Xe tải có trọng tải thực chở 22 tấn, tốc độ khai thác 60 km/h, sửa chữa lớn 15 ngày và ngừng vì thời tiết xấu 27 ngày trong năm. Xe chạy tuyến AB cự ly 350 km, thời gian chuyến 27 giờ.\nTính hệ số vận doanh, hệ số vận hành và nhận xét.", "Hệ số vận doanh ≈ 0,885; hệ số vận hành ≈ 0,216 nếu 350 km là tổng cự ly chuyến.", "Giả sử năm 365 ngày và hai khoảng ngừng không trùng nhau. Thời gian khai thác = 365 − 15 − 27 = 323 ngày; hệ số vận doanh = 323 ÷ 365 ≈ 88,49%.\nNếu 60 km/h là tốc độ khi chạy và 350 km là tổng cự ly chuyến, thời gian chạy = 350 ÷ 60 ≈ 5,83 giờ. Hệ số vận hành = (350 ÷ 60) ÷ 27 ≈ 21,60%. Nếu 350 km là cự ly một chiều và 27 giờ tính cho cả vòng, hệ số là (700 ÷ 60) ÷ 27 ≈ 43,21%.\nXe tham gia khai thác phần lớn thời gian có mặt, nhưng thời gian chạy chiếm chưa tới nửa thời gian chuyến theo cả hai cách hiểu."],
        ["Bài 2. Đội xe có 20 chiếc, trọng tải thực chở bình quân 22,5 tấn. Có 13 xe không khai thác 47 ngày, 7 xe còn lại không khai thác 25 ngày. Bình quân mỗi xe chạy 4.800 giờ/năm.\nTính hệ số vận doanh, hệ số vận hành và nhận xét.", "Hệ số vận doanh ≈ 0,892; hệ số vận hành ≈ 0,614.", "Giả sử năm 365 ngày. Số xe-ngày có mặt = 20 × 365 = 7.300. Số xe-ngày khai thác = 7.300 − 13 × 47 − 7 × 25 = 6.514. Hệ số vận doanh ≈ 89,23%.\nSố xe-giờ chạy = 20 × 4.800 = 96.000; số xe-giờ khai thác = 6.514 × 24 = 156.336. Hệ số vận hành = 96.000 ÷ 156.336 ≈ 61,41%. Khoảng 38,59% thời gian khai thác là thời gian xe không chạy."]
      ]},
      {title:"Chương 4 · Bài 3–4 · Sản lượng tàu biển", essayQuestions:[
        ["Bài 3. Tàu chở tối đa 11.300 tấn, tốc độ 14,5 hải lý/giờ, chạy vòng A–B–C–D–A trong 32 ngày. Cự ly AB, BC, CD, DA lần lượt là 1.200; 1.500; 2.200; 1.200 hải lý.\nLượng xếp tại A, B, C, D là 9.500; 8.100; 7.200; 7.700 tấn. Lượng dỡ tương ứng là 10.200; 6.300; 7.500; 8.500 tấn. Tính Q, P, hệ số vận hành và hệ số thời gian đỗ.", "Q = 32.500 tấn; P = 64.790.000 tấn·hải lý. Hệ số vận hành ≈ 0,548; tỷ lệ đỗ trên thời gian chuyến ≈ 45,22%.", "Giả sử dỡ trước rồi xếp. Tải trước A phải đủ 10.200 tấn để dỡ, nhưng sau A và B tải tăng ròng 1.100 tấn và không vượt 11.300 tấn. Do đó tải trước A là 10.200 tấn.\nTải AB, BC, CD, DA lần lượt là 9.500; 11.300; 11.000; 10.200 tấn. Q là tổng lượng nhận xếp. P = 9.500 × 1.200 + 11.300 × 1.500 + 11.000 × 2.200 + 10.200 × 1.200.\nThời gian chạy = 6.100 ÷ (14,5 × 24) ≈ 17,53 ngày; thời gian đỗ ≈ 14,47 ngày. Hệ số vận hành lấy ngày chạy chia 32. Nếu dùng εđ = thời gian đỗ ÷ thời gian chạy, kết quả ≈ 0,826."],
        ["Bài 4. Tàu chở tối đa 21.300 tấn, tốc độ 15,5 hải lý/giờ. Vòng A–B–C–D–A có cự ly 1.200; 1.500; 2.500; 1.000 hải lý. Tàu khai thác 327 ngày/năm.\nXếp tại A, B, C, D: 19.500; 18.100; 17.200; 7.700 tấn. Dỡ: 20.200; 16.300; 17.500; 8.500 tấn. Mức xếp dỡ tổng hợp 5.060,73 tấn/ngày. Tính sản lượng chuyến, số chuyến, sản lượng năm và năng suất.", "Mỗi chuyến đạt 62.500 tấn và 128.050.000 tấn·hải lý. Nếu chỉ tính chuyến hoàn thành, 7 chuyến đạt 437.500 tấn và 896.350.000 tấn·hải lý.", "Giả sử dỡ trước rồi xếp. Điều kiện đủ hàng dỡ tại A và giới hạn tải chặng BC cho tải trước A là 20.200 tấn. Tải AB, BC, CD, DA là 19.500; 21.300; 21.000; 20.200 tấn. Nhân tải với cự ly từng chặng rồi cộng để tính P.\nThời gian chạy = 6.200 ÷ (15,5 × 24) ≈ 16,67 ngày. Thời gian xếp dỡ = (62.500 + 62.500) ÷ 5.060,73 ≈ 24,70 ngày. Mỗi vòng mất ≈ 41,37 ngày; 327 ÷ 41,37 ≈ 7,90 vòng tương đương, hay 7 vòng hoàn thành.\nVới 7 vòng, năng suất trên 327 ngày khai thác ≈ 2.741.131 tấn·hải lý/ngày, hay 128,69 tấn·hải lý/(tấn trọng tải·ngày)."]
      ]},
      {title:"Chương 4 · Bài 5–6 · Năng suất tàu và khai thác container", essayQuestions:[
        ["Bài 5. Tàu 15.500 DWT, trọng tải thực chở bằng 95% DWT, tốc độ 15 hải lý/giờ. Vòng A–B–C–D–A có cự ly 1.500; 1.700; 2.000; 1.000 hải lý.\nXếp tại A, B, C: 12.700; 10.200; 7.200 tấn. Dỡ tại B, C, D: 9.300; 7.500; 13.300 tấn. Mức xếp 570, mức dỡ 610 tấn/máng-ca; cảng làm 8 giờ/ca, 3 ca/ngày và tàu mở 2 máng. Tính Q, P và năng suất.", "Q = 30.100 tấn; P = 68.770.000 tấn·hải lý. Năng suất ≈ 2.008.034 tấn·hải lý/ngày chuyến.", "Tàu bắt đầu tại A không hàng. Trọng tải thực chở = 15.500 × 95% = 14.725 tấn. Tải bốn chặng lần lượt 12.700; 13.600; 13.300; 0 tấn. Nhân tải từng chặng với cự ly và cộng để tính P.\nThời gian chạy = 6.200 ÷ (15 × 24) ≈ 17,22 ngày. Với 2 máng và 3 ca/ngày, năng lực xếp 3.420 tấn/ngày, dỡ 3.660 tấn/ngày. Giả sử xếp và dỡ không chồng thời gian: thời gian vòng ≈ 17,22 + 30.100 ÷ 3.420 + 30.100 ÷ 3.660 = 34,25 ngày.\nChia P cho thời gian vòng chưa làm tròn để tính năng suất, hoặc chia tiếp cho 14.725 để được ≈ 136,37 tấn·hải lý/(tấn trọng tải·ngày)."],
        ["Bài 6. Tàu container sức chở 2.500 TEU, tốc độ 16 hải lý/giờ, khai thác 297,50 ngày và có mặt 330 ngày. Tuyến Sài Gòn–Singapore 800 hải lý mỗi chiều; sử dụng 98,12% sức chở chiều đi và 95,52% chiều về. Một vòng kéo dài 8,75 ngày.\nTính sản lượng vòng và năm, hai hệ số thời gian và nhận xét.", "Mỗi vòng: 4.841 TEU và 3.872.800 TEU·hải lý. Cả năm: 34 vòng, 164.594 TEU và 131.675.200 TEU·hải lý. Hệ số vận doanh ≈ 0,902; vận hành ≈ 0,476.", "Chiều đi 2.500 × 98,12% = 2.453 TEU; chiều về 2.500 × 95,52% = 2.388 TEU. Cộng hai chiều rồi nhân 800 hải lý để tính P. Số vòng = 297,50 ÷ 8,75 = 34.\nHệ số vận doanh = 297,50 ÷ 330 ≈ 90,15%. Thời gian chạy mỗi vòng = 1.600 ÷ (16 × 24) ≈ 4,17 ngày; chia cho 8,75 được hệ số vận hành ≈ 47,62% (dùng số chưa làm tròn). Hai chiều đều tận dụng trên 95% sức chở."]
      ]},
      {title:"Chương 4 · Bài 7–8 · Trọng tải và dung tích chở hàng", essayQuestions:[
        ["Bài 7. Đoàn tàu có một đầu máy và 12 toa, mỗi toa tải trọng 40,46 tấn, kích thước trong toa 14 × 2,44 × 1,05 m. Tốc độ 60 km/h, cự ly AB 1.750 km. Chiều đi chở phoi bào (2,5 m³/tấn), chiều về chở gang thỏi (pig iron, 0,35 m³/tấn), nguồn hàng dồi dào.\nTính lượng tối đa mỗi chiều và sản lượng vòng đi–về theo các hệ số khai thác.", "Chiều đi ≈ 172,17 tấn, chiều về 485,52 tấn. Cả vòng ≈ 657,69 tấn và 1.150.951,20 tấn·km.", "Dung tích mỗi toa = 14 × 2,44 × 1,05 = 35,868 m³. Lượng mỗi toa bằng min(40,46; dung tích ÷ hệ số chất xếp). Phoi bào bị giới hạn bởi dung tích; gang bị giới hạn bởi tải trọng. Nhân 12 toa cho hai chiều.\nTrọng tải đoàn tàu D = 485,52 tấn. Hệ số trọng tải bình quân α = 657,6864 ÷ (2 × 485,52) ≈ 0,6773; hệ số quãng đường có hàng γ = 1; hệ số thay hàng β = 2. Với số chưa làm tròn, Q = D × α × β và P = D × α × γ × 3.500."],
        ["Bài 8. Tàu chở tối đa 22.000 tấn, dung tích hàng rời 33.500 m³, hàng bao kiện 31.200 m³, tốc độ 19 hải lý/giờ. Tuyến AB dài 3.249 hải lý.\nChiều đi chở phoi bào (2,5 m³/tấn), xếp dỡ 300 tấn/máng-ca; chiều về chở lúa mì đóng bao (1,35 m³/tấn), xếp dỡ 500,28 tấn/máng-ca. Cảng làm 3 ca/ngày, 8 giờ/ca, tàu mở 4 máng; nguồn hàng dồi dào. Tính lượng tối đa mỗi chiều, sản lượng vòng theo các hệ số khai thác và năng suất ngày tàu chạy.", "Chiều đi 13.400 tấn, chiều về 22.000 tấn. Cả vòng: 35.400 tấn và 115.014.600 tấn·hải lý. Năng suất ngày chạy: 8.071.200 tấn·hải lý/ngày.", "Chiều đi min(22.000; 33.500 ÷ 2,5) = 13.400 tấn; chiều về min(22.000; 31.200 ÷ 1,35) = 22.000 tấn.\nHệ số α = 35.400 ÷ (2 × 22.000) ≈ 0,8045, γ = 1 và β = 2. Q = 22.000 × α × β = 35.400 tấn; P = Q × 3.249 = 115.014.600 tấn·hải lý.\nHai chiều chạy 6.498 ÷ (19 × 24) = 14,25 ngày. Chia P cho 14,25 được 8.071.200 tấn·hải lý/ngày, tương đương ≈ 2.484,21 tấn/ngày chạy. Mức xếp dỡ không đi vào mẫu số của năng suất ngày chạy."]
      ]},
      {title:"Đề thi thử Kinh tế vận tải",
        quizQuestions:[
          ["Một phương tiện chạy tổng cộng 600 km trong chuyến, trong đó có hàng trên 420 km. Hệ số lợi dụng quãng đường có hàng bằng bao nhiêu?", ["0,30", "1,43", "0,70", "0,42"], 2, "Hệ số bằng quãng đường có hàng chia cho tổng quãng đường: 420 ÷ 600 = 0,70."],
          ["Một lô hàng đi lần lượt bằng đường bộ, đường biển và đường bộ theo một hợp đồng duy nhất bao trùm toàn hành trình. Đặc điểm nào phù hợp nhất với cách tổ chức này?", ["Người kinh doanh vận tải đa phương thức nhận trách nhiệm thực hiện hợp đồng trên toàn hành trình.", "Mỗi phương thức bắt buộc có hợp đồng riêng với chủ hàng.", "Người kinh doanh chỉ chịu trách nhiệm cho chặng do mình trực tiếp khai thác.", "Khi đổi phương thức bắt buộc phải đổi đơn vị xếp dỡ chứa hàng."], 0, "Một hợp đồng bao trùm nhiều phương thức. Người kinh doanh vận tải đa phương thức chịu trách nhiệm thực hiện hợp đồng với chủ hàng trên toàn hành trình."],
          ["Bên thuê container đã nhận đề nghị thanh toán nhưng vẫn chưa trả tiền sau 8 ngày. Giả sử hợp đồng cho phép thu hồi khi quá 7 ngày kể từ khi bên thuê nhận đề nghị thanh toán. Bên cho thuê có thể làm gì theo điều khoản này?", ["Thu hồi container khi đã quá 7 ngày kể từ lúc bên thuê nhận đề nghị thanh toán.", "Yêu cầu bên thuê gia hạn hợp đồng trước khi được thu hồi container.", "Tự động chấm dứt hợp đồng và giữ toàn bộ tiền cọc ngay trong ngày đầu tiên.", "Chỉ được thu hồi container sau khi có phán quyết của tòa án."], 0, "Theo giả định của bài, thời hạn 7 ngày đã qua. Việc thu hồi cần thực hiện đúng trình tự theo hợp đồng và quy định áp dụng."],
          ["Bibica dự báo nhu cầu nguyên liệu mùa Trung thu dựa vào kế hoạch sản xuất, lượng tồn kho và nhu cầu thị trường theo mùa. Cách làm này chủ yếu nhằm mục đích gì?", ["Chuyển toàn bộ hoạt động mua hàng sang nhà cung cấp nước ngoài.", "Xác định nhu cầu mua và thời điểm cung ứng để hạn chế thiếu hụt hoặc dư thừa.", "Thay thế việc đánh giá chất lượng nguyên liệu đầu vào.", "Tăng tồn kho bất kể nhu cầu sản xuất thực tế."], 1, "Đối chiếu sản xuất, nhu cầu và tồn kho giúp xác định lượng mua ròng và lịch đặt hàng."],
          ["Đơn vị nào phù hợp để báo cáo sản lượng luân chuyển hàng hóa?", ["Tấn·km hoặc tấn·hải lý.", "Giờ phương tiện hoạt động.", "Tấn.", "Số chuyến xe."], 0, "Sản lượng luân chuyển tính bằng khối lượng hàng nhân cự ly vận chuyển."],
          ["Một chủ hàng so sánh các tuyến có cự ly khác nhau. Nhóm căn cứ nào giúp chọn tuyến phù hợp?", ["Số lượng phương thức trên tuyến và mức độ quen thuộc của người điều độ.", "Chỉ cự ly và số điểm trung chuyển.", "Màu phương tiện, quy mô nhà vận tải và số chứng từ phát hành.", "Đặc điểm hàng hóa, chi phí, thời gian, địa lý, an toàn, rủi ro và quy định hải quan."], 3, "Tuyến phù hợp cần đáp ứng yêu cầu của lô hàng và cân đối tổng chi phí, thời gian, an toàn và các ràng buộc vận hành."],
          ["Trong vận tải đa phương thức, hàng được chuyển tiếp mà không phải dỡ khỏi đơn vị xếp dỡ tiêu chuẩn. Container hóa mang lại lợi ích trực tiếp nào?", ["Tăng số lần chuyển tải hàng và nhu cầu chứng từ.", "Giảm chi phí, thời gian bốc xếp và hạn chế hư hỏng, mất mát.", "Loại bỏ hoàn toàn nhu cầu phối hợp giữa các phương thức.", "Buộc mỗi chặng dùng container có kích thước khác nhau."], 1, "Có thể chuyển nguyên container giữa các phương thức, giảm số lần xử lý trực tiếp hàng hóa."],
          ["Bộ phận thu mua của nhà sản xuất cần cung ứng nguyên vật liệu, máy móc, thiết bị và thông tin cho hoạt động sản xuất, kinh doanh. Đây là khâu nào?", ["Logistics đầu vào.", "Logistics phân phối đầu ra.", "Logistics hoàn trả hàng hóa.", "Logistics vận tải hành khách."], 0, "Logistics đầu vào tổ chức luồng vật tư và thông tin từ nhà cung cấp đến doanh nghiệp."],
          ["Một lô hàng chiếm nguyên container, còn lô khác ghép chung với hàng của nhiều chủ hàng. Cặp thuật ngữ nào đúng?", ["FCL là hàng lẻ ghép chung, LCL là hàng nguyên container.", "FCL là hàng nguyên container, LCL là hàng lẻ ghép chung.", "FCL là container lạnh, LCL là container bồn.", "FCL là vận tải đường bộ, LCL là vận tải đường biển."], 1, "FCL là Full Container Load, LCL là Less than Container Load."],
          ["Kế hoạch thu mua phải bảo đảm sản xuất liên tục và kiểm soát giá mua, mức tồn kho. Đánh giá theo cách nào phù hợp nhất?", ["Chỉ theo số nhà cung cấp ký hợp đồng.", "Chỉ theo giá mua thấp nhất của từng đơn.", "Chỉ theo mức tồn kho cao nhất có thể duy trì.", "Xem đồng thời tính liên tục của sản xuất, giá cạnh tranh và tồn kho hợp lý."], 3, "Cần cân đối mức đáp ứng sản xuất, chi phí và lượng tồn, vì tối ưu một chỉ tiêu riêng có thể làm xấu chỉ tiêu khác."],
          ["Khi bàn giao container, hai bên lập biên bản tình trạng thiết bị. Khi tranh chấp lúc trả container, biên bản có vai trò gì?", ["Làm căn cứ đối chiếu tình trạng lúc nhận và lúc trả, hỗ trợ xác định hư hỏng và trách nhiệm.", "Thay thế toàn bộ nghĩa vụ thanh toán tiền thuê.", "Tự động xác định mọi vết xước là hao mòn tự nhiên.", "Làm cho tiền đặt cọc không còn cần thiết."], 0, "Biên bản giúp phân biệt hư hỏng đã có từ trước với hư hỏng phát sinh trong thời gian thuê."],
          ["Xe container thường ùn tắc khi ra vào cảng, làm tăng thời gian hành trình và chi phí. Giải pháp nào phù hợp nhất?", ["Tăng tải trọng để bù thời gian chờ và giữ nguyên lịch trình.", "Luôn chọn tuyến dài hơn để tránh mọi chi phí vận hành.", "Cải thiện điều độ và kết nối tuyến với cảng, tính thời gian ùn tắc khi lập kế hoạch chuyến.", "Bỏ qua thời gian xếp dỡ vì không ảnh hưởng số vòng xe."], 2, "Điều độ theo khung giờ và tính đủ thời gian chờ giúp lập lịch khả thi, giảm thời gian chết và cải thiện số vòng xe."],
          ["Hai đội xe có cùng số phương tiện và số ngày hoạt động. Nếu các yếu tố khác tương đương, đội nào có khả năng tạo sản lượng khai thác cao hơn?", ["Đội có tỷ lệ chạy không hàng cao hơn.", "Đội có hệ số lợi dụng trọng tải, lợi dụng quãng đường và thay đổi hàng hóa cao hơn.", "Đội dừng tại bến lâu hơn.", "Đội có tải trọng thực chở thấp hơn so với tải trọng phương tiện."], 1, "Tận dụng tải trọng, quãng đường và cơ hội nhận hàng dọc tuyến giúp tăng sản lượng với cùng quy mô phương tiện."],
          ["Doanh nghiệp cần chứng từ xác nhận hàng được bảo hiểm trong quá trình vận chuyển quốc tế. Chứng từ nào đáp ứng yêu cầu?", ["Hóa đơn thương mại.", "Vận đơn.", "Chứng nhận xuất xứ hàng hóa.", "Chứng từ bảo hiểm."], 3, "Đơn bảo hiểm hoặc giấy chứng nhận bảo hiểm là căn cứ thể hiện phạm vi bảo hiểm của lô hàng."],
          ["Nhu cầu nguyên liệu của Bibica tăng vào mùa Tết và Trung thu, trong khi giá đầu vào có thể biến động. Phương án nào giảm gián đoạn và hỗ trợ kiểm soát thu mua?", ["Tăng tồn kho mọi nguyên liệu đến mức tối đa, không xét hạn sử dụng.", "Phụ thuộc hoàn toàn vào một nhà cung cấp để giảm việc quản lý.", "Dự báo theo mùa, duy trì tồn kho an toàn và phát triển nhiều nguồn cung phù hợp.", "Chỉ mua sau khi dây chuyền đã thiếu hàng."], 2, "Dự báo giúp mua đúng thời điểm, tồn kho an toàn hấp thụ biến động và nguồn dự phòng giúp giảm phụ thuộc."],
          ["Bên thuê muốn tiếp tục dùng container sau khi hết hạn, nhưng hai bên chưa ký phụ lục. Cách xử lý nào phù hợp với điều khoản yêu cầu gia hạn bằng văn bản?", ["Bên cho thuê hoàn cọc trước khi hai bên thống nhất.", "Tiếp tục sử dụng là đủ để tự động gia hạn với điều kiện cũ.", "Thỏa thuận và ký phụ lục. Nếu không thống nhất, thực hiện việc kết thúc hợp đồng theo thời hạn đã ký.", "Bên thuê tự quyết định thời gian và mức phí mới."], 2, "Phụ lục ghi nhận sự đồng ý của hai bên về thời hạn, giá và điều kiện gia hạn."],
          ["Xe thường chờ lâu tại kho để xếp dỡ. Điều này ảnh hưởng thế nào khi đơn vị vận tải muốn rút ngắn vòng xe?", ["Không ảnh hưởng năng suất phương tiện.", "Có thể làm giảm số vòng xe hoàn thành trong ngày.", "Làm tăng quãng đường có hàng của hành trình.", "Chỉ ảnh hưởng chất lượng nguyên liệu."], 1, "Chờ xếp dỡ kéo dài thời gian một vòng xe nên số vòng có thể thực hiện trong ngày giảm."],
          ["Xe có trọng tải 10 tấn đang chở 8 tấn. Hệ số lợi dụng trọng tải của chuyến là bao nhiêu?", ["1,25", "8,00", "0,20", "0,80"], 3, "Lấy tải thực chở chia trọng tải của xe: 8 ÷ 10 = 0,80."],
          ["Nhà máy tổ chức cung ứng nguyên vật liệu từ nhà cung cấp đến điểm sản xuất sao cho phù hợp về vị trí, thời gian và chi phí. Hoạt động thuộc phạm vi nào?", ["Logistics đầu vào.", "Quản trị vận tải hành khách.", "Quản lý khiếu nại của người nhận hàng.", "Phân phối thành phẩm đến người tiêu dùng cuối cùng."], 0, "Luồng nguyên vật liệu đi từ nhà cung cấp vào nhà máy, phục vụ sản xuất."]
        ],
        shortQuestions:[
          ["Câu gốc 20. Hợp đồng thuê container yêu cầu báo trước 3 ngày nếu không tiếp tục thuê, nhưng ghi thời hạn kết thúc khi hai bên thanh lý và chưa rõ thời hạn thuê tối thiểu. Nêu ba nội dung cần làm rõ để giảm tranh chấp về thời hạn và thu hồi container.", "1. Ghi ngày bắt đầu, ngày hết hạn và thời gian thuê tối thiểu.\n2. Quy định cách tính và gửi thông báo trước 3 ngày, cách xác nhận đã nhận thông báo và thủ tục gia hạn.\n3. Ấn định trường hợp, thời hạn, địa điểm và thủ tục trả hoặc thu hồi container.", "Quy định thời điểm hết hạn và thời điểm thanh lý riêng để tránh tình trạng thời hạn thuê bị kéo dài vì chưa ký biên bản. Nêu rõ chi phí và cách xử lý khi chậm trả."],
          ["Câu gốc 21. Bibica đã dùng kế hoạch sản xuất, đơn hàng dự kiến và tồn kho để xác định nhu cầu nguyên vật liệu. Trình bày ba bước thu mua tiếp theo.", "1. Tìm và đánh giá nhà cung cấp theo yêu cầu kỹ thuật, giá và khả năng giao hàng.\n2. Chọn nhà cung cấp, đàm phán và phát hành đơn mua hoặc ký hợp đồng.\n3. Theo dõi đơn, nhận và kiểm tra nguyên liệu, rồi đối chiếu chứng từ.", "Chốt tiêu chuẩn chất lượng, lịch giao và quy trình xử lý hàng không đạt trước khi đặt mua để nguyên liệu phù hợp kế hoạch sản xuất."],
          ["Câu gốc 22. Nhà cung cấp chào giá thấp nhưng chất lượng nguyên liệu chưa ổn định và thường giao trễ. Nêu ba tiêu chí cần cân nhắc cùng với giá mua.", "1. Chất lượng và tỷ lệ lô đạt chuẩn.\n2. Tỷ lệ giao đúng hạn, đủ số lượng và độ ổn định của thời gian giao.\n3. Tổng chi phí phát sinh do hàng lỗi, giao trễ và xử lý sự cố.", "Dùng dữ liệu từ các lần giao để so sánh. Giá mua thấp có thể bị triệt tiêu bởi chi phí đổi trả, mua gấp hoặc dừng dây chuyền."],
          ["Câu gốc 23. Kho Bibica dùng ERP nhưng cảnh báo hạn sử dụng còn hạn chế và một số ghi chép ban đầu vẫn làm thủ công. Đề xuất ba biện pháp giảm sai lệch tồn kho và hàng quá hạn.", "1. Quét mã lô và cập nhật nhập, xuất ngay trên ERP.\n2. Bật cảnh báo cận hạn và xuất theo FEFO.\n3. Kiểm kê luân phiên và đối chiếu ERP với tồn thực tế.", "FEFO ưu tiên xuất lô hết hạn trước. Kết hợp ghi nhận theo lô, cảnh báo sớm và kiểm kê giúp phát hiện chênh lệch và xử lý hàng cận hạn."],
          ["Câu gốc 24. Khi bàn giao container thuê, các bên không chụp ảnh. Bên cho thuê muốn khấu trừ tiền cọc vì hư hỏng, còn bên thuê cho rằng đó là hao mòn tự nhiên. Nêu ba bước xử lý.", "1. Thu thập hợp đồng, biên bản giao nhận và hồ sơ sửa chữa.\n2. Kiểm tra chung hoặc thuê giám định độc lập để phân biệt hao mòn và hư hỏng.\n3. Lập biên bản, thống nhất trách nhiệm và quyết toán tiền cọc theo chứng cứ, điều khoản.", "Nếu còn tranh chấp, ghi rõ phần chưa thống nhất và dùng quy trình giải quyết đã thỏa thuận. Biên bản nên chỉ rõ tình trạng, nguyên nhân và cơ sở tính chi phí."],
          ["Câu gốc 25. Doanh nghiệp cần chọn nhà vận tải phân phối hàng đến nhiều tỉnh và muốn theo dõi tiến độ. Nêu ba căn cứ cụ thể để so sánh trước khi ký hợp đồng.", "1. Độ phủ tuyến, năng lực phương tiện và lịch giao.\n2. Tỷ lệ giao đúng hạn, khả năng theo dõi và xác nhận giao hàng.\n3. Tổng cước và phụ phí, bảo hiểm và cam kết xử lý sự cố.", "Có thể dùng dữ liệu lịch sử, chạy thử trên tuyến tiêu biểu và ghi các chỉ tiêu dịch vụ vào hợp đồng."]
        ],
        essayQuestions:[
          ["Câu gốc 26. Bibica có nhu cầu nguyên vật liệu tăng theo mùa, giá đầu vào biến động và có nguy cơ thiếu hàng khi dự báo chưa chính xác. Xây dựng phương án cải thiện thu mua và chuỗi cung ứng, bao gồm dự báo, nhà cung cấp, tồn kho, phối hợp nội bộ và đánh giá kết quả.", "Kết hợp dự báo theo mùa với kế hoạch mua cuốn chiếu. Bảo đảm nguồn cung bằng nhà cung cấp dự phòng và quản lý tồn kho theo mức phục vụ, hạn sử dụng. Phối hợp định kỳ và đo hiệu quả bằng dữ liệu vận hành.", "1. Dự báo nhu cầu theo tuần cho từng nguyên liệu. Dùng số liệu Tết và Trung thu các năm trước, đơn hàng, khuyến mãi và kế hoạch sản xuất. Cập nhật kịch bản thấp, cơ sở và cao.\n2. Xác định nhà cung cấp chính và dự phòng theo chất lượng, giao đúng hạn và tổng chi phí. Thỏa thuận khung giá, lượng tối thiểu, lịch giao và phương án bổ sung khi nhu cầu tăng.\n3. Tính mức đặt lại từ nhu cầu trong thời gian chờ cộng tồn kho an toàn. Theo dõi lô, hạn dùng và áp dụng FEFO. Điều chỉnh mức tồn theo độ biến động của nhu cầu và nguồn cung.\n4. Bộ phận bán hàng, sản xuất, kho, thu mua và tài chính thống nhất dự báo, ngân sách và lịch giao trên ERP. Phân công người xử lý cảnh báo thiếu hàng.\n5. Theo dõi sai số dự báo, tỷ lệ giao đúng hạn đủ lượng, số lần thiếu nguyên liệu, giá mua và lượng hàng hủy. Sau mỗi mùa, so với kế hoạch để điều chỉnh."],
          ["Câu gốc 27. Bên thuê thông báo trả container. Bên cho thuê cho rằng sàn và điều hòa bị hư và dự định giữ tiền cọc. Hợp đồng còn trống thời hạn hoàn cọc và mức phí quá hạn, hồ sơ tình trạng lúc bàn giao chưa đầy đủ. Đề xuất phương án xử lý có căn cứ, cân bằng quyền lợi hai bên và các điều chỉnh cho hợp đồng sau.", "Kiểm tra và lập biên bản chung, xác định trách nhiệm dựa trên hồ sơ và kết quả giám định. Quyết toán khoản có căn cứ và ghi nhận riêng phần tranh chấp. Bổ sung điều khoản rõ về trả thiết bị, hao mòn, phí và hoàn cọc cho lần sau.", "1. Chốt bằng văn bản thời điểm nhận thông báo và lịch trả container. Ghi mã thiết bị, kiểm tra sàn và chạy thử điều hòa trước sự chứng kiến hai bên. Lập biên bản, chụp ảnh và để mỗi bên ghi ý kiến.\n2. Đối chiếu hồ sơ lúc nhận, nhật ký sử dụng và bảo dưỡng. Nếu chưa rõ nguyên nhân, thống nhất đơn vị giám định độc lập và dự toán sửa chữa. Phân biệt hao mòn thông thường, lỗi có từ trước và hư hỏng phát sinh do sử dụng.\n3. Quyết toán tiền thuê và các khoản sửa chữa có chứng cứ, theo hợp đồng và quy định áp dụng. Thống nhất bằng văn bản thời điểm hoàn phần cọc không tranh chấp. Chuyển phần chưa thống nhất qua cơ chế giải quyết tranh chấp.\n4. Cho hợp đồng sau, quy định biên bản kèm ảnh lúc giao và trả, tiêu chí hao mòn, cách báo trả hoặc gia hạn, mức và cách tính phí quá hạn, thời hạn hoàn cọc và chứng từ để khấu trừ."]
        ]
      },
      {title:"Doanh thu và lợi nhuận vận tải", essayQuestions:[
        ["Bài tập 2. Xe tải 8 tấn của Công ty Minh Phát hoàn thành 15 chuyến trong tháng. Mỗi chuyến chở bình quân 7 tấn, cự ly tính cước 250 km, đơn giá 3.200 đồng/tấn·km. Mỗi chuyến thu bình quân 450.000 đồng phí giao hàng nhiều điểm và 350.000 đồng phí chờ.\nKhoản giảm trừ doanh thu trong tháng là 1.200.000 đồng. Chi phí biến đổi của cả 15 chuyến là 48.000.000 đồng. Chi phí cố định gồm khấu hao 18.000.000 đồng, bảo hiểm và đăng kiểm 3.000.000 đồng, quản lý xe phân bổ 7.000.000 đồng. Tổng quãng đường xe chạy trong tháng là 6.000 km.\nTính doanh thu vận chuyển chính, doanh thu bổ sung, doanh thu thuần; lãi góp, lợi nhuận xe, lợi nhuận bình quân mỗi chuyến; ROS và lợi nhuận trên mỗi xe·km.", "Doanh thu chính 84 triệu đồng, doanh thu bổ sung 12 triệu đồng, doanh thu thuần 94,8 triệu đồng. Lãi góp 46,8 triệu đồng, lợi nhuận xe 18,8 triệu đồng, bình quân khoảng 1.253.333 đồng/chuyến. ROS khoảng 19,83%, lợi nhuận khoảng 3.133,33 đồng/xe·km.", "1. Khối lượng luân chuyển tính cước = 15 × 7 × 250 = 26.250 tấn·km. Doanh thu chính = 26.250 × 3.200 = 84.000.000 đồng.\n2. Doanh thu bổ sung = 15 × (450.000 + 350.000) = 12.000.000 đồng. Doanh thu thuần = 84 + 12 − 1,2 = 94,8 triệu đồng.\n3. Lãi góp = 94,8 − 48 = 46,8 triệu đồng. Chi phí cố định = 18 + 3 + 7 = 28 triệu đồng. Lợi nhuận = 46,8 − 28 = 18,8 triệu đồng. Chia cho 15 chuyến để tính lợi nhuận bình quân.\n4. ROS = 18,8 ÷ 94,8 × 100% ≈ 19,83%. Lợi nhuận trên mỗi xe·km = 18.800.000 ÷ 6.000 ≈ 3.133,33 đồng."],
        ["Bài tập 3. Tháng 9, Công ty Vận tải Thành Công có doanh thu vận chuyển 1.450, doanh thu dịch vụ bổ sung và phụ phí 130, chiết khấu và giảm giá 20, chi phí biến đổi khai thác 820, chi phí cố định đội xe 360, chi phí bán hàng và quản lý 150 và chi phí lãi vay 45. Đơn vị tính là triệu đồng. Doanh nghiệp không có thu nhập hoặc chi phí khác. Thuế TNDN giả định bằng 20% lợi nhuận trước thuế nếu lợi nhuận trước thuế dương.\nTính doanh thu thuần, lãi góp, EBIT, lợi nhuận trước thuế và sau thuế. Tính biên lãi góp, ROS theo EBIT, ROS theo lợi nhuận sau thuế và tỷ suất lợi nhuận trước thuế trên tổng chi phí.", "Doanh thu thuần 1.560 triệu đồng. Lãi góp 740 triệu đồng. EBIT 230 triệu đồng. Lợi nhuận trước thuế 185 triệu đồng, sau thuế 148 triệu đồng. Biên lãi góp 47,44%, ROS theo EBIT 14,74%, ROS theo lợi nhuận sau thuế 9,49%. Tỷ suất lợi nhuận trước thuế trên tổng chi phí trước thuế 13,45%.", "Tính theo triệu đồng. Doanh thu thuần = 1.450 + 130 − 20 = 1.560. Lãi góp = 1.560 − 820 = 740. EBIT = 740 − 360 − 150 = 230. Lợi nhuận trước thuế = 230 − 45 = 185. Thuế TNDN = 185 × 20% = 37. Lợi nhuận sau thuế = 185 − 37 = 148.\nBiên lãi góp = 740 ÷ 1.560 × 100% ≈ 47,44%. ROS theo EBIT = 230 ÷ 1.560 × 100% ≈ 14,74%. ROS theo lợi nhuận sau thuế = 148 ÷ 1.560 × 100% ≈ 9,49%.\nTổng chi phí trước thuế = 820 + 360 + 150 + 45 = 1.375. Tỷ suất lợi nhuận trước thuế trên tổng chi phí = 185 ÷ 1.375 × 100% ≈ 13,45%."]
      ]},
      {title:"So sánh hiệu quả các tuyến vận tải", essayQuestions:[
        ["Bài tập 4. Một doanh nghiệp khai thác bốn tuyến. Số liệu theo thứ tự doanh thu thuần, chi phí biến đổi, chi phí phục vụ và cố định phân bổ, tính bằng triệu đồng.\nTuyến A: 520, 300, 125.\nTuyến B: 460, 275, 130.\nTuyến C: 390, 245, 120.\nTuyến D: 310, 205, 125.\nTính lãi góp, lợi nhuận và ROS từng tuyến. Xếp hạng theo lợi nhuận tuyệt đối và ROS. Đề xuất hướng quản trị đối với tuyến có lợi nhuận thấp nhất.", "Lãi góp A/B/C/D lần lượt là 220/185/145/105 triệu đồng. Lợi nhuận lần lượt là 95/55/25/−20 triệu đồng. ROS tương ứng 18,27%/11,96%/6,41%/−6,45%. Cả hai thứ hạng đều là A, B, C, D.", "Lãi góp = doanh thu thuần − chi phí biến đổi. Lợi nhuận = lãi góp − chi phí phục vụ và cố định phân bổ. ROS = lợi nhuận ÷ doanh thu thuần × 100%.\nTuyến D lỗ 20 triệu đồng sau phân bổ nhưng vẫn tạo lãi góp 105 triệu đồng. Cần rà soát tải chiều về, thời gian chờ, giá cước, tần suất và các khoản chi thực sự tiết kiệm được nếu giảm hoặc dừng tuyến. Chỉ nên dừng nếu chi phí tránh được và lợi ích từ việc điều chuyển năng lực lớn hơn phần lãi góp bị mất."]
      ]},
      {title:"Giá thành chuyến vận tải thủy", essayQuestions:[
        ["Bài tập 1. Phương tiện thủy có trọng tải thực chở 7.250 tấn, tốc độ khai thác 14 hải lý/giờ. Trong năm khai thác 300 ngày, thời gian một chuyến là 25 ngày. Tuyến AB dài 749,28 hải lý một chiều, chở hàng hai chiều và dùng tối đa trọng tải.\nĐịnh mức FO là 13 tấn/ngày chạy, DO là 0,5 tấn/ngày khai thác. Giá FO 4.728.000 đồng/tấn, DO 6.275.000 đồng/tấn. Phí đại lý 45 triệu đồng/cảng, cảng phí 110 triệu đồng/cảng.\nChi phí trong năm gồm thuyền viên 3,9 tỷ đồng, sửa chữa 0,95 tỷ, khấu hao 4,5 tỷ, vật liệu và phụ tùng 0,9 tỷ, bảo hiểm phương tiện và hàng hóa 0,9 tỷ, quản lý phân bổ 0,45 tỷ.\na) Tính giá thành sản lượng vận chuyển của phương tiện trong chuyến đi.", "Giả sử một chuyến là vòng A–B–A và tính phí tại hai cảng trong mỗi vòng. Tổng chi phí khoảng 1.629.233.607 đồng/chuyến, giá thành khoảng 112.360,94 đồng/tấn.", "1. Sản lượng chuyến = 7.250 × 2 = 14.500 tấn. Quãng đường chạy = 2 × 749,28 = 1.498,56 hải lý. Thời gian chạy = 1.498,56 ÷ (14 × 24) = 4,46 ngày. Số chuyến trong năm = 300 ÷ 25 = 12.\n2. FO = 4,46 × 13 = 57,98 tấn, chi phí 274.129.440 đồng. DO = 25 × 0,5 = 12,5 tấn, chi phí 78.437.500 đồng. Phí đại lý và cảng phí = 2 × (45 + 110) = 310 triệu đồng.\n3. Chi phí theo năm là 11,6 tỷ đồng, phân bổ cho mỗi chuyến 11,6 tỷ ÷ 12 ≈ 966.666.667 đồng. Cộng các khoản của chuyến được khoảng 1.629.233.607 đồng.\n4. Chia tổng chi phí cho 14.500 tấn để ra giá thành theo sản lượng vận chuyển. Nếu tính theo khối lượng luân chuyển, mẫu số là 14.500 × 749,28 = 10.864.560 tấn·hải lý, tương ứng khoảng 149,96 đồng/tấn·hải lý."]
      ]}
    ]},
    {id:'nguyen-ly-ke-toan-1', title:'Nguyên Lý Kế Toán 1', exams:[
      {...accountingExam, essay:["Doanh nghiệp mua và nhập kho 8.000 đơn vị nguyên vật liệu M, đơn giá chưa thuế GTGT 16.000 đồng/đơn vị, và 3.000 đơn vị nguyên vật liệu N, đơn giá chưa thuế 11.000 đồng/đơn vị. Thuế suất GTGT của cả hai loại là 10%.\nChi phí vận chuyển chung là 16.500.000 đồng chưa thuế GTGT 10%, phân bổ theo số lượng vận chuyển.\nĐứng trên góc độ doanh nghiệp mua, hãy xác định tổng giá nhập kho và đơn giá nhập kho doanh nghiệp ghi nhận cho mỗi loại trong hai trường hợp: thuế GTGT đầu vào được khấu trừ và thuế GTGT đầu vào không được khấu trừ theo giả định của đề.","Được khấu trừ: M = 140.000.000 đồng, đơn giá 17.500 đồng; N = 37.500.000 đồng, đơn giá 12.500 đồng.\nKhông được khấu trừ: M = 154.000.000 đồng, đơn giá 19.250 đồng; N = 41.250.000 đồng, đơn giá 13.750 đồng.","1. Giá mua chưa thuế của M = 8.000 × 16.000 = 128.000.000 đồng. Giá mua của N = 3.000 × 11.000 = 33.000.000 đồng.\n2. Tổng số lượng là 11.000 đơn vị. Chi phí vận chuyển chưa thuế mỗi đơn vị = 16.500.000 ÷ 11.000 = 1.500 đồng. Phân bổ cho M 12.000.000 đồng, cho N 4.500.000 đồng.\n3. Nếu thuế GTGT được khấu trừ, cộng giá mua và vận chuyển chưa thuế: M = 128.000.000 + 12.000.000 = 140.000.000 đồng; N = 33.000.000 + 4.500.000 = 37.500.000 đồng.\n4. Nếu thuế GTGT không được khấu trừ, tính cả thuế 10% trên giá mua và vận chuyển: M = 140.000.000 × 1,10 = 154.000.000 đồng; N = 37.500.000 × 1,10 = 41.250.000 đồng. Đơn giá bằng tổng giá nhập kho chia số lượng từng loại."]},
      {title:'Ghi sổ kép', quizQuestions:[
        ["“Doanh thu và thu nhập chỉ được ghi nhận khi có bằng chứng chắc chắn về khả năng thu được lợi ích kinh tế” thuộc nguyên tắc nào?", ["Nguyên tắc doanh thu", "Nguyên tắc nhất quán", "Nguyên tắc thận trọng", "Nguyên tắc phù hợp"], 2, "Nguyên tắc thận trọng đòi hỏi căn cứ đủ chắc chắn khi ghi nhận doanh thu và thu nhập để tránh ghi nhận lợi ích kinh tế quá sớm."],
        ["Nội dung của nguyên tắc thận trọng là gì?", ["Lập dự phòng nhưng không lập quá lớn", "Không đánh giá cao hơn giá trị của tài sản và các khoản thu nhập", "Không đánh giá thấp hơn giá trị của nợ phải trả và chi phí", "Cả A, B và C"], 3, "Thận trọng yêu cầu dự phòng ở mức hợp lý, tránh ghi cao tài sản và thu nhập, đồng thời tránh ghi thấp nợ phải trả và chi phí."],
        ["Kế toán quản trị là phân hệ kế toán có đặc điểm nào?", ["Thông tin về những sự kiện đang và sắp xảy ra", "Không mang tính pháp lệnh, có tính thích ứng và linh hoạt", "Thông tin gắn liền với từng bộ phận, từng chức năng hoạt động", "Cả A, B và C"], 3, "Kế toán quản trị phục vụ người quản lý nội bộ, linh hoạt theo từng bộ phận và có thể cung cấp dự báo để ra quyết định."],
        ["Yêu cầu “dễ hiểu” đối với thông tin kế toán là gì?", ["Có thể so sánh thông tin giữa các kỳ kế toán", "Thông tin trình bày trong báo cáo tài chính phải rõ ràng, dễ hiểu", "Thông tin phải phản ánh đúng các nghiệp vụ xảy ra", "Phải phản ánh ngay khi nghiệp vụ kinh tế phát sinh"], 1, "Dễ hiểu liên quan đến cách trình bày rõ ràng. So sánh được, phản ánh đúng và ghi nhận kịp thời là các yêu cầu khác."],
        ["Để ghi chép số lượng sản phẩm do mỗi công nhân sản xuất ra, kế toán có thể sử dụng chứng từ nào?", ["Hợp đồng giao khoán", "Bảng chấm công làm thêm giờ", "Phiếu xác nhận sản phẩm hoàn thành", "Bảng chấm công"], 2, "Phiếu xác nhận sản phẩm hoàn thành ghi nhận số lượng sản phẩm thực tế; bảng chấm công theo dõi thời gian làm việc."],
        ["Các khoản đem đi cầm cố, ký quỹ, ký cược ngắn hạn thuộc nhóm nào?", ["Tài sản", "Nợ phải trả", "Vốn chủ sở hữu", "Tài sản và nợ phải trả"], 0, "Khoản tiền hoặc tài sản doanh nghiệp đem ký quỹ, ký cược thể hiện quyền hoặc lợi ích của doanh nghiệp; đề hỏi bên đem đi, nên chọn tài sản."],
        ["Trong hóa đơn giá trị gia tăng, yếu tố nào là bắt buộc?", ["Số lượng, thành tiền hàng mua", "Ngày, tháng, năm", "Phương thức thanh toán", "Cả A và B"], 3, "Số lượng, thành tiền và ngày lập là nội dung nhận diện giao dịch và hóa đơn trong đề. Phương thức thanh toán không thuộc cặp yếu tố được hỏi."],
        ["Nguyên tắc kế toán nào đề cập đến những sai sót nhỏ không ảnh hưởng đến bản chất của báo cáo tài chính?", ["Phù hợp", "Doanh thu", "Thận trọng", "Trọng yếu"], 3, "Trọng yếu xét liệu sai sót hoặc thiếu thông tin có thể ảnh hưởng đến quyết định của người sử dụng báo cáo hay không."],
        ["Có bao nhiêu phương pháp tính giá hàng xuất kho theo tài liệu?", ["2", "3", "4", "5"], 1, "Theo phạm vi giáo trình này, ba phương pháp là thực tế đích danh, bình quân gia quyền và nhập trước xuất trước."],
        ["Yếu tố nào sau đây không phải là yếu tố bắt buộc của một hóa đơn bán hàng?", ["Ngày, tháng, năm", "Tên, địa chỉ người bán và người mua", "Phương thức bán hàng", "Tên, số lượng, giá trị hàng"], 2, "Phương thức bán hàng là cách tổ chức bán, khác với thông tin về bên giao dịch, ngày lập và hàng hóa trên hóa đơn."],
        ["Những yếu tố cơ bản của một chứng từ kế toán là gì?", ["Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh", "Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày tháng năm lập chứng từ", "Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày tháng năm lập chứng từ, chỉ tiêu về số lượng và giá trị", "Tên chứng từ, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày tháng năm lập chứng từ, chỉ tiêu về số lượng và giá trị, chữ ký và con dấu của cá nhân, tổ chức liên quan"], 3, "D là phương án đầy đủ nhất trong bộ lựa chọn. Việc có đóng dấu hay không còn tùy loại chứng từ và quy định áp dụng."],
        ["Khi kiểm tra nội dung chứng từ, cần kiểm tra những gì?", ["Việc tính toán số liệu trên chứng từ", "Tính hợp pháp của nghiệp vụ kinh tế phản ánh trên chứng từ", "Quy mô nghiệp vụ có đúng mức phê chuẩn hay không", "Cả A, B và C"], 3, "Kiểm tra nội dung bao gồm tính chính xác của số liệu, tính hợp pháp của nghiệp vụ và mức phê duyệt."],
        ["Để sao chụp nghiệp vụ thu tiền, kế toán cần sử dụng chứng từ nào theo tài liệu?", ["Phiếu thu", "Biên lai thu tiền", "Hóa đơn thu tiền", "Cả A, B và C"], 3, "Tài liệu chọn cả ba chứng từ. Trong thực tế, chọn chứng từ phù hợp với nghiệp vụ; chẳng hạn thu tiền mặt tại quỹ thường dùng phiếu thu."],
        ["Nguyên tắc nào yêu cầu ghi nhận tài sản, công nợ, chi phí và doanh thu theo thời điểm phát sinh, bất kể thời điểm thực tế thu hoặc chi tiền?", ["Cơ sở dồn tích", "Doanh thu", "Thận trọng", "Giá gốc"], 0, "Cơ sở dồn tích ghi nhận khi nghiệp vụ phát sinh và đáp ứng điều kiện ghi nhận, dù tiền được thu hoặc chi ở thời điểm khác."],
        ["Theo tài liệu, kế toán có bao nhiêu đối tượng nghiên cứu?", ["2", "3", "4", "5"], 2, "Đề dùng cách phân nhóm của tài liệu và chọn 4. Cần đối chiếu danh mục phân nhóm trong giáo trình vì câu hỏi không nêu tiêu chí phân loại."]
      ], shortQuestions:[
        ["Doanh nghiệp chỉ được ghi nhận doanh thu khi đã thu được tiền bán hàng. Đúng hay sai?","Sai. Doanh nghiệp có thể ghi nhận doanh thu bán chịu khi đáp ứng các điều kiện ghi nhận doanh thu.","Theo cơ sở dồn tích, thời điểm ghi nhận doanh thu có thể khác thời điểm thu tiền. Khi bán chịu đủ điều kiện ghi nhận, doanh nghiệp đồng thời theo dõi khoản phải thu của khách hàng."],
        ["Nợ phải trả là gì?","Nợ phải trả là nghĩa vụ hiện tại của doanh nghiệp phát sinh từ giao dịch hoặc sự kiện đã qua và phải được thanh toán bằng nguồn lực của doanh nghiệp.","Ví dụ: khoản vay ngân hàng, nợ người bán hoặc lương phải trả người lao động. Nghĩa vụ có thể phát sinh dù doanh nghiệp chưa chi tiền."],
        ["Khi tính giá nhập kho, doanh nghiệp có thể gặp những khoản thuế không được hoàn lại nào?","Ví dụ: thuế nhập khẩu không được hoàn lại và thuế GTGT đầu vào không được khấu trừ hoặc hoàn lại.","Chỉ cộng khoản thuế liên quan đến hàng mua mà doanh nghiệp thực sự phải chịu. Thuế GTGT đủ điều kiện khấu trừ được theo dõi riêng. Thuế xuất khẩu không mặc nhiên là một khoản tính vào giá nhập kho của doanh nghiệp mua."],
        ["Tài sản của doanh nghiệp giảm 300 và nợ phải trả giảm 200. Vốn chủ sở hữu thay đổi bao nhiêu?","Vốn chủ sở hữu giảm 100.","Vốn chủ sở hữu = Tài sản − Nợ phải trả. Mức thay đổi = (−300) − (−200) = −100, cùng đơn vị với số liệu đề bài."]
      ], essayQuestions:[
        ["Doanh nghiệp mua 100 kg NVL A, đơn giá 110 đồng/kg đã gồm VAT 10%, và 500 kg NVL B, tổng giá thanh toán 220.000 đồng đã gồm VAT 10%. Chi phí vận chuyển hai loại là 9.000 đồng chưa VAT 10%, phân bổ theo trọng lượng. Doanh nghiệp được hưởng chiết khấu đối với A bằng 2% giá mua chưa thuế và tính thuế GTGT theo phương pháp khấu trừ.\nTính tổng giá nhập kho và đơn giá nhập kho của A và B.","A: 11.300 đồng, đơn giá 113 đồng/kg.\nB: 207.500 đồng, đơn giá 415 đồng/kg.","A: giá chưa thuế = 100 × (110 ÷ 1,10) = 10.000 đồng. Sau chiết khấu 2%, giá mua còn 9.800 đồng. B: giá chưa thuế = 220.000 ÷ 1,10 = 200.000 đồng.\nTổng trọng lượng 600 kg, nên vận chuyển chưa thuế là 9.000 ÷ 600 = 15 đồng/kg. A nhận 1.500 đồng, B nhận 7.500 đồng.\nCộng giá mua sau chiết khấu với vận chuyển phân bổ. Thuế GTGT được khấu trừ không cộng vào giá nhập kho. Chia giá nhập kho từng loại cho số kg tương ứng để có đơn giá."],
        ["Doanh nghiệp mua thiết bị giá chưa thuế GTGT 59.400.000 đồng, thuế suất 10%. Cước vận chuyển chưa thuế là 1.500.000 đồng, thuế suất 10%. Chi phí khác trực tiếp để đưa thiết bị vào sử dụng là 800.000 đồng, đã chi tiền mặt và không có thuế tách riêng.\nXác định nguyên giá thiết bị trong hai trường hợp thuế GTGT đầu vào được khấu trừ hoặc không được khấu trừ.","Được khấu trừ: 61.700.000 đồng. Không được khấu trừ: 67.790.000 đồng.","Nếu được khấu trừ, nguyên giá = 59.400.000 + 1.500.000 + 800.000 = 61.700.000 đồng. Thuế GTGT đầu vào được theo dõi riêng.\nNếu không được khấu trừ, cộng thuế của thiết bị là 5.940.000 đồng và thuế vận chuyển là 150.000 đồng, được 67.790.000 đồng. Đề gốc chưa nêu phương pháp thuế ở câu này nên lời giải trình bày cả hai trường hợp."],
        ["Vật liệu A tồn đầu tháng 200 kg, đơn giá 40. Ngày 3/3 nhập 600 kg, đơn giá 45; ngày 4/3 xuất 100 kg phục vụ phân xưởng; ngày 5/3 xuất 400 kg sản xuất; ngày 10/3 nhập 700 kg, đơn giá 50; ngày 15/3 xuất 600 kg sản xuất.\nTính trị giá từng lần xuất, tổng trị giá xuất trong tháng và trị giá tồn cuối kỳ theo FIFO và bình quân gia quyền cuối kỳ.","FIFO: xuất 50.000, tồn 20.000.\nBình quân gia quyền cuối kỳ: xuất 51.333,33, tồn 18.666,67. Số tiền theo đơn vị của đề.","Tổng có thể sử dụng: 1.500 kg, trị giá 200 × 40 + 600 × 45 + 700 × 50 = 70.000. Xuất 1.100 kg, còn 400 kg.\nFIFO: ngày 4/3 xuất 100 × 40 = 4.000; ngày 5/3 xuất 100 × 40 + 300 × 45 = 17.500; ngày 15/3 xuất 300 × 45 + 300 × 50 = 28.500. Tồn 400 kg ở lô đơn giá 50, trị giá 20.000.\nBình quân cuối kỳ dùng chung đơn giá 70.000 ÷ 1.500 ≈ 46,6667/kg. Giá xuất các ngày 4, 5 và 15/3 lần lượt là 4.666,67; 18.666,67; 28.000. Tổng xuất = 1.100 × (70.000 ÷ 1.500) ≈ 51.333,33; tồn = 400 × (70.000 ÷ 1.500) ≈ 18.666,67. Dùng đơn giá chưa làm tròn khi tính tổng."]
      ]},
      {title:'Nguyên tắc và chứng từ kế toán', quizQuestions:[
        ["Khi ghi nhận một khoản doanh thu, phải ghi nhận khoản chi phí tương ứng đã tạo ra doanh thu đó. Đây là nguyên tắc nào?", ["Doanh thu", "Nhất quán", "Trọng yếu", "Phù hợp"], 3, "Nguyên tắc phù hợp yêu cầu ghi nhận chi phí liên quan đến doanh thu trong cùng kỳ để xác định kết quả kinh doanh."],
        ["Những yếu tố cơ bản của một chứng từ kế toán là gì?", ["Tên, số hiệu chứng từ và nội dung nghiệp vụ phát sinh", "Tên, số hiệu chứng từ, nội dung nghiệp vụ phát sinh và ngày lập chứng từ", "Tên, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày lập chứng từ và chỉ tiêu về số lượng, giá trị", "Tên, số hiệu chứng từ, nội dung nghiệp vụ phát sinh, ngày lập chứng từ, chỉ tiêu về số lượng, giá trị, chữ ký và con dấu của cá nhân, tổ chức liên quan"], 3, "D liệt kê nhiều thành phần nhất trong các lựa chọn. Yêu cầu về con dấu phụ thuộc loại chứng từ và quy định áp dụng."],
        ["Kế toán tài chính là phân hệ kế toán có những đặc điểm nào?", ["Thông tin về những sự kiện đã xảy ra", "Có tính pháp lệnh và phải có độ tin cậy cao", "Thông tin gắn liền với phạm vi kế toán doanh nghiệp", "Cả A, B và C"], 3, "Kế toán tài chính chủ yếu phản ánh các giao dịch đã xảy ra của đơn vị và lập báo cáo theo các yêu cầu kế toán áp dụng."],
        ["Theo nguyên tắc cơ sở dồn tích, phát biểu nào sau đây đúng?", ["Doanh thu và chi phí được ghi nhận vào lúc thực tế thu hoặc chi tiền", "Báo cáo tài chính được lập trên giả định doanh nghiệp sẽ hoạt động liên tục", "Việc ghi nhận doanh thu và chi phí phải phù hợp", "Tất cả đều sai"], 3, "Cơ sở dồn tích ghi nhận khi phát sinh. A mô tả cơ sở tiền, B mô tả hoạt động liên tục, C mô tả nguyên tắc phù hợp."],
        ["Để ghi chép số lượng sản phẩm do mỗi công nhân sản xuất ra, kế toán có thể sử dụng chứng từ nào?", ["Hợp đồng giao khoán", "Bảng chấm công làm thêm giờ", "Phiếu xác nhận sản phẩm hoàn thành", "Bảng chấm công"], 2, "Phiếu xác nhận sản phẩm hoàn thành ghi số lượng sản phẩm thực tế. Bảng chấm công đo thời gian, còn hợp đồng giao khoán nêu thỏa thuận."],
        ["Ứng trước tiền cho người bán thuộc nhóm nào?", ["Tài sản", "Phải trả cho người bán", "Vốn chủ sở hữu", "Vừa tài sản, vừa vốn chủ sở hữu"], 1, "Đề dùng B theo tên TK 331. Khi ứng trước, kế toán ghi Nợ TK 331 theo từng người bán; số trả trước thường được trình bày ở phần tài sản."],
        ["Theo tài liệu, chứng từ kế toán ở một doanh nghiệp bao gồm những nhóm nào?", ["Chứng từ tiền lương, tiền và hàng tồn kho", "Chứng từ tiền lương, tiền, hàng tồn kho và tài sản cố định", "Chứng từ tiền lương, tiền, hàng tồn kho, tài sản cố định và bán hàng", "Phiếu thu, phiếu chi và hóa đơn GTGT"], 2, "Các nhóm trong tài liệu gồm lao động, tiền lương; tiền; hàng tồn kho; tài sản cố định và bán hàng. D chỉ liệt kê một vài chứng từ cụ thể."],
        ["Nguyên tắc kế toán nào đề cập đến những sai sót nhỏ không ảnh hưởng đến bản chất của báo cáo tài chính?", ["Phù hợp", "Doanh thu", "Thận trọng", "Trọng yếu"], 3, "Trọng yếu đánh giá mức độ ảnh hưởng của sai sót đến quyết định của người đọc báo cáo."],
        ["Theo tài liệu, có bao nhiêu phương pháp tính giá hàng xuất kho?", ["2", "3", "4", "5"], 1, "Tài liệu dùng ba phương pháp: thực tế đích danh, bình quân gia quyền và FIFO."],
        ["Theo tài liệu, kế toán có bao nhiêu đối tượng nghiên cứu?", ["2", "3", "4", "5"], 2, "Đáp án 4 theo cách phân nhóm mà giáo trình sử dụng. Câu hỏi không nêu tiêu chí phân nhóm, nên cần học theo nội dung tài liệu của môn."],
        ["Quy định nào sau đây đúng về việc lập chứng từ kế toán?", ["Chỉ được phép lập một lần cho mỗi nghiệp vụ phát sinh", "Có thể lập lại nếu bị mất hoặc thất lạc", "Lập khi có yêu cầu của các bên liên quan trong nghiệp vụ", "Lập khi cần thiết"], 0, "Chứng từ được lập cho nghiệp vụ phát sinh để tránh ghi nhận lặp lại cùng một giao dịch."],
        ["Khi kiểm tra nội dung chứng từ, cần kiểm tra những gì?", ["Việc tính toán số liệu trên chứng từ", "Tính hợp pháp của nghiệp vụ kinh tế phản ánh trên chứng từ", "Quy mô nghiệp vụ có đúng mức phê chuẩn hay không", "Cả A, B và C"], 3, "Phải kiểm tra số liệu, tính hợp pháp và việc nghiệp vụ có nằm trong phạm vi được duyệt hay không."],
        ["Đơn vị bán mặt hàng chịu thuế GTGT và tính thuế theo phương pháp khấu trừ sẽ lập chứng từ nào khi bán hàng?", ["Hóa đơn GTGT", "Hóa đơn bán hàng thông thường", "Hóa đơn bán lẻ", "Cả A, B và C"], 0, "Cơ sở tính thuế GTGT theo phương pháp khấu trừ sử dụng hóa đơn GTGT theo trường hợp đề nêu."],
        ["Nguyên tắc nào yêu cầu căn cứ vào giá thực tế tại thời điểm phát sinh khi tính toán tài sản, công nợ, chi phí và doanh thu, bất kể giá thị trường?", ["Cơ sở dồn tích", "Doanh thu", "Thận trọng", "Giá gốc"], 3, "Giá gốc là giá trị xác định tại thời điểm ghi nhận ban đầu. Câu hỏi đối chiếu cơ sở này với giá thị trường."],
        ["Để sao chụp nghiệp vụ giao nhận tài sản cố định, kế toán sử dụng chứng từ nào theo tài liệu?", ["Biên bản bàn giao tài sản cố định", "Biên bản giao nhận tài sản cố định", "Thẻ tài sản cố định", "Cả A, B và C"], 3, "Tài liệu chọn cả ba loại. Biên bản ghi nhận việc giao nhận, còn thẻ tài sản cố định theo dõi tài sản sau ghi nhận."]
      ], shortQuestions:[
        ["Tài sản là gì?","Tài sản là nguồn lực do doanh nghiệp kiểm soát, phát sinh từ giao dịch hoặc sự kiện đã qua và có thể mang lại lợi ích kinh tế trong tương lai.","Ví dụ, nguyên vật liệu doanh nghiệp đã mua và kiểm soát có thể được dùng để sản xuất hàng bán, tạo lợi ích kinh tế."],
        ["Giá nhập kho khác nhau thế nào giữa trường hợp thuế GTGT đầu vào được khấu trừ và không được khấu trừ?","Thuế GTGT đầu vào được khấu trừ thì theo dõi riêng. Thuế không được khấu trừ hoặc hoàn lại được tính vào giá nhập kho.","Trong ví dụ mua hàng 100.000 đồng chưa thuế, thuế GTGT 10.000 đồng, nếu doanh nghiệp khấu trừ được thuế thì phần giá mua tính vào giá nhập kho là 100.000 đồng. Nếu doanh nghiệp phải chịu khoản thuế này, phần giá mua gồm thuế là 110.000 đồng. Các chi phí mua và khoản giảm trừ được xử lý riêng."],
        ["Kế toán chỉ cung cấp thông tin nội bộ cho doanh nghiệp. Đúng hay sai?","Sai. Thông tin kế toán phục vụ cả người dùng nội bộ và bên ngoài doanh nghiệp.","Kế toán quản trị chủ yếu phục vụ nhà quản lý nội bộ. Kế toán tài chính còn cung cấp thông tin cho nhà đầu tư, chủ nợ và cơ quan nhà nước theo quy định."],
        ["Tài sản doanh nghiệp tăng 300, nợ phải trả giảm 200. Vốn chủ sở hữu thay đổi bao nhiêu?","Vốn chủ sở hữu tăng 500.","Vốn chủ sở hữu = Tài sản − Nợ phải trả, nên mức thay đổi là 300 − (−200) = 500, cùng đơn vị với đề bài."]
      ], essayQuestions:[
        ["Doanh nghiệp mua 400 kg nguyên vật liệu A, đơn giá chưa VAT 10% là 20 đồng/kg, và 500 kg vật liệu B, tổng giá thanh toán đã gồm VAT 10% là 13.200 đồng. Chi phí vận chuyển chung chưa VAT 10% là 9.000 đồng, phân bổ theo trọng lượng. Doanh nghiệp được giảm 2% trên giá mua chưa thuế của A và tính thuế GTGT theo phương pháp khấu trừ.\nTính tổng giá và đơn giá nhập kho của A và B.","A: 11.840 đồng, đơn giá 29,60 đồng/kg.\nB: 17.000 đồng, đơn giá 34 đồng/kg.","Giá mua A sau giảm trừ = 400 × 20 × (1 − 2%) = 7.840 đồng. Giá mua chưa VAT của B = 13.200 ÷ 1,10 = 12.000 đồng.\nCước vận chuyển phân bổ theo khối lượng: 9.000 ÷ (400 + 500) = 10 đồng/kg. A nhận 4.000 đồng, B nhận 5.000 đồng.\nCộng giá mua và chi phí phân bổ cho từng loại rồi chia số kg tương ứng để ra đơn giá. Thuế GTGT được khấu trừ được theo dõi riêng."],
        ["Doanh nghiệp mua một thiết bị với giá chưa thuế GTGT 50.000.000 đồng, thuế suất 10%. Cước vận chuyển đã gồm thuế GTGT 10% là 1.760.000 đồng. Chi phí khác liên quan trực tiếp đến việc đưa thiết bị vào sử dụng là 800.000 đồng, giả sử không có thuế tách riêng.\nXác định nguyên giá trong hai trường hợp thuế GTGT đầu vào được và không được khấu trừ.","Được khấu trừ: 52.400.000 đồng.\nKhông được khấu trừ hoặc hoàn lại: 57.560.000 đồng.","Cước chưa thuế = 1.760.000 ÷ 1,10 = 1.600.000 đồng. Nếu được khấu trừ, nguyên giá = 50.000.000 + 1.600.000 + 800.000 = 52.400.000 đồng.\nNếu không được khấu trừ hoặc hoàn lại, nguyên giá = 50.000.000 × 1,10 + 1.760.000 + 800.000 = 57.560.000 đồng. Đề gốc chưa nêu phương pháp thuế nên trình bày hai trường hợp."],
        ["Vật liệu A tồn đầu tháng 200 kg, đơn giá 20. Ngày 3/3 nhập 600 kg, đơn giá 25; ngày 4/3 xuất 100 kg phục vụ phân xưởng; ngày 5/3 xuất 400 kg sản xuất. Ngày 10/3 nhập 700 kg, đơn giá 30; ngày 15/3 xuất 600 kg sản xuất.\nTính trị giá từng lần xuất, tổng trị giá xuất trong tháng và tồn cuối kỳ theo FIFO và bình quân gia quyền cuối kỳ.","FIFO: tổng xuất 28.000, tồn 12.000.\nBình quân gia quyền cuối kỳ: tổng xuất 29.333,33, tồn 10.666,67. Số tiền theo đơn vị của đề.","Tổng vật liệu có thể sử dụng = 1.500 kg, trị giá 200 × 20 + 600 × 25 + 700 × 30 = 40.000. Xuất 1.100 kg, còn 400 kg.\nFIFO: ngày 4/3 xuất 100 × 20 = 2.000; ngày 5/3 xuất 100 × 20 + 300 × 25 = 9.500; ngày 15/3 xuất 300 × 25 + 300 × 30 = 16.500. Tồn cuối kỳ 400 × 30 = 12.000.\nBình quân cuối kỳ: dùng chung đơn giá 40.000 ÷ 1.500 ≈ 26,6667/kg. Ba lần xuất lần lượt là 2.666,67; 10.666,67; 16.000. Tính tổng xuất và tồn bằng đơn giá chưa làm tròn, nên tổng xuất có thể lệch 0,01 so với cộng các dòng đã làm tròn."]
      ]},
      {title:'Tính giá và phương pháp hạch toán', quizQuestions:[
        ["Tài khoản chi phí là tài khoản có kết cấu như thế nào?", ["Giống tài khoản nguồn vốn nhưng không có số dư", "Giống tài khoản tài sản nhưng không có số dư", "Giống tài khoản nguồn vốn", "Giống tài khoản tài sản"], 1, "Tài khoản chi phí thường tăng bên Nợ như tài khoản tài sản. Cuối kỳ chi phí được kết chuyển, nên tài khoản chi phí không còn số dư."],
        ["Nhập mua nguyên vật liệu chưa thanh toán tiền cho người bán thuộc trường hợp nào?", ["Một tài sản giảm, một nguồn vốn giảm", "Một nguồn vốn tăng, một nguồn vốn khác giảm", "Một tài sản tăng, một tài sản khác giảm", "Một tài sản tăng, một nguồn vốn tăng"], 3, "Nhập kho làm nguyên vật liệu tăng. Chưa thanh toán làm nợ phải trả người bán tăng. Tài sản và nguồn vốn cùng tăng."],
        ["Chi phí sản xuất dở dang cuối kỳ là 50.000, chi phí nguyên vật liệu trực tiếp 225.000, chi phí nhân công trực tiếp 125.000, chi phí sản xuất chung 150.000 và chi phí bán hàng 158.000. Đầu kỳ không có sản phẩm dở dang. Tổng giá thành sản xuất của lô sản phẩm hoàn thành là bao nhiêu?", ["525.500", "376.500", "450.000", "420.000"], 2, "Giá thành = 0 + 225.000 + 125.000 + 150.000 − 50.000 = 450.000. Chi phí bán hàng không đưa vào giá thành sản xuất."],
        ["Một công ty có vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 8/1 nhập kho 300 kg, đơn giá 10. Ngày 10/1 xuất kho 500 kg. Theo phương pháp nhập trước, xuất trước, tổng giá trị vật liệu xuất kho ngày 10/1 là bao nhiêu? Đơn vị tính: 1.000 đồng.", ["5.300", "5.200", "5.000", "6.000"], 2, "FIFO xuất lô tồn đầu trước. Lấy 500 kg với đơn giá 10 cho kết quả 5.000 theo đơn vị 1.000 đồng của đề."],
        ["Công ty M mua một tài sản cố định hữu hình với giá chưa có thuế GTGT 10% là 500 triệu đồng. Chi phí chạy thử là 2 triệu đồng, đã gồm thuế GTGT 10%. Doanh nghiệp nộp thuế GTGT theo phương pháp trực tiếp. Nguyên giá của tài sản cố định này là bao nhiêu?", ["467,5 triệu đồng", "498 triệu đồng", "500 triệu đồng", "552 triệu đồng"], 3, "Thuế GTGT không được khấu trừ theo giả định của đề. Nguyên giá = 500 + 50 tiền thuế + 2 chi phí chạy thử = 552 triệu đồng."],
        ["Công thức tính giá vật tư, hàng hóa mua ngoài là gì?", ["Giá nhập kho = Giá mua trên hóa đơn + các khoản thuế không được hoàn lại + chi phí mua − các khoản giảm trừ hàng mua", "Giá nhập kho = Giá mua trên hóa đơn + các khoản thuế không được hoàn lại + chi phí mua + các khoản giảm trừ hàng mua", "Giá nhập kho = Giá mua trên hóa đơn + các khoản thuế không được hoàn lại + thuế GTGT đầu vào + chi phí mua − các khoản giảm trừ hàng mua", "Giá nhập kho = Giá mua trên hóa đơn − các khoản thuế không được hoàn lại + thuế GTGT đầu vào + chi phí mua − các khoản giảm trừ hàng mua"], 0, "Chi phí mua và thuế không hoàn lại làm tăng giá nhập kho, còn chiết khấu hoặc giảm giá hàng mua làm giảm giá nhập kho."],
        ["Tổng giá thành sản phẩm hoàn thành trong kỳ được tính theo công thức nào?", ["Chi phí sản xuất dở dang đầu kỳ + chi phí sản xuất phát sinh trong kỳ + chi phí sản xuất dở dang cuối kỳ", "Chi phí sản xuất dở dang đầu kỳ + chi phí sản xuất phát sinh trong kỳ − chi phí sản xuất dở dang cuối kỳ", "Chi phí mua hàng đầu kỳ + chi phí sản xuất phát sinh trong kỳ − chi phí sản xuất dở dang cuối kỳ", "Chi phí sản xuất phát sinh trong kỳ − chi phí sản xuất dở dang cuối kỳ"], 1, "Giá thành hoàn thành gồm dở dang đầu kỳ cộng chi phí sản xuất trong kỳ, rồi trừ phần còn dở dang cuối kỳ."],
        ["Hạch toán kế toán có chức năng gì?", ["Thông tin", "Kiểm tra", "Thông tin và kiểm tra", "Ghi chép"], 2, "Kế toán tạo thông tin về nghiệp vụ kinh tế và hỗ trợ kiểm tra tài sản, nguồn vốn cùng các giao dịch."],
        ["Hạch toán kế toán bắt buộc sử dụng loại thước đo nào?", ["Thước đo giá trị", "Thước đo hiện vật", "Thước đo lao động", "Thước đo hiện vật và lao động"], 0, "Thước đo giá trị quy đổi nghiệp vụ về tiền để tổng hợp. Hiện vật và lao động có thể dùng bổ trợ."],
        ["Theo đề bài, giá trị ghi sổ của tài sản cố định được gọi là gì?", ["Nguyên giá", "Giá trị còn lại", "Hao mòn lũy kế", "Bảng giá"], 0, "Đề dùng giá trị ghi sổ theo nghĩa giá gốc ghi ở tài khoản tài sản cố định. Nếu hỏi giá trị ghi sổ thuần, phải xét hao mòn lũy kế."],
        ["Phương pháp nào cung cấp thông tin và kiểm tra khái quát tình hình tài sản, kết quả kinh doanh của đơn vị hạch toán trong từng thời kỳ nhất định?", ["Phương pháp chứng từ", "Phương pháp tài khoản và ghi kép", "Phương pháp tính giá", "Phương pháp tổng hợp và cân đối"], 3, "Tổng hợp và cân đối dùng các báo cáo, bảng tổng hợp để trình bày tình hình tài sản và kết quả kinh doanh."],
        ["Chỉ tiêu doanh thu thuần trên Báo cáo kết quả hoạt động kinh doanh được tính như thế nào?", ["Doanh thu tiêu thụ trừ các khoản giảm trừ doanh thu", "Doanh thu khác trừ các khoản giảm trừ doanh thu", "Doanh thu tiêu thụ", "Doanh thu tiêu thụ cộng các khoản giảm trừ doanh thu"], 0, "Doanh thu thuần là doanh thu bán hàng và cung cấp dịch vụ sau khi trừ các khoản giảm trừ doanh thu."],
        ["Sản phẩm dở dang là những sản phẩm nào?", ["Đang trên dây chuyền công nghệ sản xuất", "Đã hoàn thành", "Đang bán", "Đã bán"], 0, "Sản phẩm dở dang còn nằm trong quá trình sản xuất và chưa hoàn tất các công đoạn cần thiết."],
        ["Trình tự tính giá bao gồm các bước nào?", ["Tập hợp và phân bổ chi phí", "Tổng hợp và tính giá trị ghi sổ", "Tổng hợp các chi phí thực tế và tính toán xác định giá trị thực tế của tài sản", "Tập hợp, phân bổ chi phí, tổng hợp các chi phí thực tế và tính toán xác định giá trị thực tế của tài sản"], 3, "Cần tập hợp chi phí liên quan, phân bổ phần dùng chung, sau đó tổng hợp để xác định giá trị thực tế ghi sổ."],
        ["Số tiền ứng trước cho người bán được trình bày trên Báo cáo tình hình tài chính ở phần nào?", ["Tài sản", "Nguồn vốn", "Ngoài Báo cáo tình hình tài chính", "Doanh thu"], 0, "Khoản trả trước cho người bán là quyền nhận hàng hóa, dịch vụ hoặc thu hồi tiền theo điều kiện giao dịch; nó được trình bày ở phần tài sản."],
        ["Giá thành đơn vị được tính bằng công thức nào?", ["Tổng giá thành chia cho tổng số lượng sản phẩm hoàn thành nhập kho", "Tổng chi phí sản xuất chia cho tổng số lượng sản phẩm hoàn thành nhập kho", "Tổng giá thành chia cho tổng số lượng sản phẩm dở dang", "Tổng chi phí sản xuất chia cho tổng số lượng sản phẩm dở dang"], 0, "Giá thành đơn vị = Tổng giá thành sản phẩm hoàn thành ÷ Số lượng sản phẩm hoàn thành."],
        ["Chi phí sản xuất trong đơn vị thường bao gồm những khoản mục nào?", ["Chi phí nguyên vật liệu chính trực tiếp và chi phí nhân công trực tiếp", "Chi phí nguyên vật liệu chính trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung", "Chi phí nguyên vật liệu trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung", "Chi phí nguyên vật liệu trực tiếp và chi phí sản xuất chung"], 2, "Ba khoản mục là nguyên vật liệu trực tiếp, nhân công trực tiếp và sản xuất chung. Nguyên vật liệu trực tiếp có thể bao gồm cả vật liệu phụ trực tiếp."],
        ["Khi nhập khẩu vật tư, hàng hóa, thuế nhập khẩu phải nộp được tính vào đâu?", ["Chi phí sản xuất", "Chi phí bán hàng", "Chi phí quản lý doanh nghiệp", "Giá nhập kho"], 3, "Thuế nhập khẩu phải nộp, theo giả định không được hoàn lại, thuộc chi phí mua và được cộng vào giá nhập kho."],
        ["Hạch toán kế toán sử dụng những phương pháp nào?", ["Phương pháp chứng từ kế toán", "Phương pháp tài khoản và ghi kép", "Phương pháp tính giá", "Phương pháp tổng hợp và cân đối, phương pháp chứng từ, phương pháp tài khoản và ghi kép, phương pháp tính giá"], 3, "Bốn phương pháp là chứng từ, tài khoản và ghi kép, tính giá, tổng hợp và cân đối."],
        ["Tài sản có tính hai mặt. Một mặt là sự hiện hữu của tài sản, mặt còn lại là gì?", ["Nợ phải trả", "Nguồn hình thành tài sản", "Nguồn vốn chủ sở hữu", "Vay"], 1, "Tài sản cho biết doanh nghiệp có nguồn lực gì. Nguồn hình thành cho biết tài sản được tài trợ từ nợ phải trả hay vốn chủ sở hữu."]
      ], shortQuestions:[
        ["Doanh nghiệp mua một lô hàng hóa nhập kho trị giá 200.000, chưa gồm thuế GTGT 10%, chưa trả tiền người bán. Doanh nghiệp tính thuế GTGT theo phương pháp trực tiếp. Định khoản. Đơn vị: nghìn đồng.","Nợ TK 156: 220.000. Có TK 331: 220.000.","Theo giả định của đề, thuế GTGT đầu vào không được khấu trừ nên được tính vào giá nhập kho: 200.000 × 1,10 = 220.000. Hàng hóa tăng, đồng thời khoản phải trả người bán tăng."],
        ["Khách hàng chuyển khoản ứng trước cho doanh nghiệp 80.000 để mua hàng. Định khoản. Đơn vị: nghìn đồng.","Nợ TK 112: 80.000. Có TK 131: 80.000.","Tiền gửi ngân hàng tăng. Khoản khách hàng ứng trước được theo dõi bên Có TK 131 theo từng khách hàng. Việc nhận tiền ứng trước chưa đủ điều kiện để ghi nhận doanh thu."],
        ["Doanh nghiệp bổ sung vốn đầu tư của chủ sở hữu từ lợi nhuận sau thuế chưa phân phối 50.000. Định khoản. Đơn vị: nghìn đồng.","Nợ TK 421: 50.000. Có TK 411: 50.000.","Lợi nhuận sau thuế chưa phân phối giảm, vốn đầu tư của chủ sở hữu tăng. Tổng vốn chủ sở hữu giữ nguyên."],
        ["Doanh nghiệp xuất hàng hóa gửi đi bán, trị giá xuất kho 65.000. Định khoản. Đơn vị: nghìn đồng.","Nợ TK 157: 65.000. Có TK 156: 65.000.","Hàng hóa trong kho giảm, hàng gửi đi bán tăng. Doanh nghiệp chưa ghi nhận doanh thu hay giá vốn vì hàng chưa được xác định là đã bán."],
        ["Doanh nghiệp chuyển khoản trả nợ cho người bán 85.000. Định khoản. Đơn vị: nghìn đồng.","Nợ TK 331: 85.000. Có TK 112: 85.000.","Ghi Nợ TK 331 để giảm khoản phải trả người bán đã ghi nhận, đồng thời ghi Có TK 112 để giảm tiền gửi ngân hàng."],
        ["Doanh nghiệp tạm ứng tiền mặt 10.000 cho nhân viên đi công tác. Định khoản. Đơn vị: nghìn đồng.","Nợ TK 141: 10.000. Có TK 111: 10.000.","Khoản tạm ứng cho nhân viên tăng, tiền mặt giảm. Chi phí công tác được xem xét khi nhân viên quyết toán khoản tạm ứng."]
      ], essayQuestions:[
        ["Nguyên vật liệu A tồn đầu tháng 5/N là 100 kg, đơn giá 5.000 đồng/kg. Ngày 3/5 nhập 300 kg giá 4.800 đồng/kg; ngày 5/5 xuất 200 kg cho sản xuất. Ngày 10/5 nhập 300 kg giá 4.500 đồng/kg; ngày 15/5 xuất 300 kg cho sản xuất.\nTính trị giá từng lần xuất và tổng trị giá vật liệu xuất kho trong tháng theo FIFO và bình quân gia quyền theo thời điểm (bình quân sau mỗi lần nhập).","FIFO: xuất ngày 5/5 là 980.000 đồng, ngày 15/5 là 1.410.000 đồng. Tổng giá xuất 2.390.000 đồng, tồn cuối kỳ 900.000 đồng.\nBình quân theo thời điểm: xuất ngày 5/5 là 970.000 đồng, ngày 15/5 là 1.392.000 đồng. Tổng giá xuất 2.362.000 đồng, tồn cuối kỳ 928.000 đồng.","FIFO: ngày 5/5 xuất 100 kg × 5.000 + 100 kg × 4.800 = 980.000 đồng. Ngày 15/5 xuất 200 kg × 4.800 + 100 kg × 4.500 = 1.410.000 đồng. Còn 200 kg của lô ngày 10/5, trị giá 900.000 đồng.\nBình quân theo thời điểm: sau nhập ngày 3/5, đơn giá = (100 × 5.000 + 300 × 4.800) ÷ 400 = 4.850 đồng/kg. Ngày 5/5 xuất 200 × 4.850 = 970.000 đồng.\nSau nhập ngày 10/5, đơn giá mới = (200 × 4.850 + 300 × 4.500) ÷ 500 = 4.640 đồng/kg. Ngày 15/5 xuất 300 × 4.640 = 1.392.000 đồng. Còn 200 kg × 4.640 = 928.000 đồng."]
      ]},
      {title:'Hạch toán nghiệp vụ và tính giá', quizQuestions:[
        ["Khi mua nguyên vật liệu về nhập kho, kế toán ghi:", ["Nợ TK 152", "Có TK 153", "Nợ TK 621", "Có TK 152"], 0, "TK 152 là tài khoản nguyên liệu, vật liệu. Khi nhập kho làm vật liệu tăng, tài khoản được ghi Nợ."],
        ["Trường hợp nào dưới đây doanh nghiệp được phép ghi nhận doanh thu?", ["Xuất kho hàng hóa lên xe vận chuyển đến cho khách hàng", "Xuất kho hàng hóa giao cho đại lý", "Xuất kho hàng hóa gửi đi bán cho khách hàng", "Xuất kho hàng hóa tiêu thụ trực tiếp, khách hàng đã thanh toán bằng chuyển khoản"], 3, "Bán trực tiếp đã hoàn tất và được thanh toán phù hợp với tình huống ghi nhận doanh thu trong đề. Việc chuyển hàng hoặc gửi đại lý chưa tự xác lập doanh thu."],
        ["Ngày 01/01/N, doanh nghiệp trả trước bằng tiền mặt 120 triệu đồng tiền thuê nhà cho 12 tháng, từ 01/01/N đến 31/12/N. Chi phí thuê nhà ghi nhận trong tháng 1 là bao nhiêu?", ["120 triệu đồng", "60 triệu đồng", "10 triệu đồng", "Không ghi nhận chi phí thuê nhà trong tháng 01/N"], 2, "Tiền thuê trả trước được phân bổ cho 12 tháng sử dụng. Chi phí tháng 1 là 120 ÷ 12 = 10 triệu đồng."],
        ["Nợ phải trả của doanh nghiệp được xác định bằng:", ["Nợ ngắn hạn + Tài sản ngắn hạn", "Tổng tài sản − Nguồn vốn chủ sở hữu", "Tổng tài sản − Nguồn vốn kinh doanh", "Nợ dài hạn + Tài sản dài hạn"], 1, "Theo phương trình kế toán, lấy tổng tài sản trừ vốn chủ sở hữu sẽ còn nợ phải trả."],
        ["Tổng tài sản của doanh nghiệp được xác định bằng:", ["Nguồn vốn chủ sở hữu − Nợ phải trả", "Nguồn vốn kinh doanh − Tài sản dài hạn", "Tài sản ngắn hạn + Tài sản dài hạn", "Tổng tài sản − Nợ phải trả"], 2, "Phân loại theo kỳ hạn, tổng tài sản bằng toàn bộ tài sản ngắn hạn cộng tài sản dài hạn."],
        ["Có bao nhiêu phương pháp hạch toán kế toán?", ["3", "4", "5", "6"], 1, "Chứng từ, tài khoản và ghi kép, tính giá, tổng hợp và cân đối là bốn phương pháp được học."],
        ["Khách hàng trả nợ cho doanh nghiệp bằng chuyển khoản 20 triệu đồng. Nghiệp vụ này làm cho:", ["Tổng tài sản không thay đổi", "Tài sản tăng 20 triệu đồng, nợ phải trả tăng 20 triệu đồng", "Tài sản tăng 20 triệu đồng, nợ phải trả giảm 20 triệu đồng", "Tài sản tăng 20 triệu đồng, nguồn vốn kinh doanh tăng 20 triệu đồng"], 0, "Chuyển khoản làm tăng TK 112, đồng thời khoản phải thu TK 131 giảm 20 triệu. Tổng tài sản giữ nguyên."],
        ["Doanh nghiệp chuyển khoản trả lương cho cán bộ công nhân viên 120 triệu đồng. Nghiệp vụ này làm cho:", ["Tài sản không thay đổi", "Tài sản tăng 120 triệu đồng, nguồn vốn tăng 120 triệu đồng", "Tài sản giảm 10 triệu đồng, vốn chủ sở hữu giảm 120 triệu đồng", "Tài sản giảm 120 triệu đồng, nợ phải trả giảm 120 triệu đồng"], 3, "Khi thanh toán lương đã ghi nhận phải trả, tiền gửi ngân hàng và khoản phải trả người lao động cùng giảm 120 triệu."],
        ["Doanh nghiệp tạm ứng bằng tiền mặt 10 triệu đồng cho giám đốc đi công tác Hà Nội. Nghiệp vụ này làm cho:", ["Tổng tài sản không thay đổi", "Tài sản giảm 10 triệu đồng, nợ phải trả giảm 10 triệu đồng", "Tài sản tăng 10 triệu đồng, nguồn vốn tăng 10 triệu đồng", "Tài sản tăng 10 triệu đồng, nguồn vốn giảm 10 triệu đồng"], 0, "Tiền mặt giảm 10 triệu và tạm ứng tăng 10 triệu, nên chỉ thay đổi cơ cấu tài sản."],
        ["Doanh nghiệp nhận vốn góp liên doanh bằng một tài sản cố định hữu hình trị giá 100 triệu đồng. Nghiệp vụ này làm cho:", ["Tài sản không thay đổi", "Tài sản tăng 100 triệu đồng, vốn chủ sở hữu tăng 100 triệu đồng", "Tài sản tăng 100 triệu đồng, nợ phải trả tăng 100 triệu đồng", "Tài sản tăng 100 triệu đồng, nguồn vốn giảm 100 triệu đồng"], 1, "Tài sản cố định tăng 100 triệu và vốn góp của chủ sở hữu tăng tương ứng."],
        ["Hạch toán kế toán có các chức năng nào?", ["Thông tin và hoạch định", "Thông tin và kiểm tra", "Hoạch định và kiểm tra", "Hoạch định và dự báo"], 1, "Hai chức năng được hỏi là cung cấp thông tin và kiểm tra các hoạt động kinh tế, tài chính."],
        ["Trình tự tính giá bao gồm các bước nào?", ["Tập hợp và phân bổ chi phí", "Tổng hợp và tính giá trị ghi sổ", "Tập hợp chi phí", "Tập hợp và phân bổ chi phí, tổng hợp và tính giá trị ghi sổ"], 3, "Tập hợp và phân bổ chi phí trước, rồi tổng hợp để xác định giá trị ghi sổ."],
        ["Công thức phân bổ chi phí liên quan đến nhiều đối tượng tính giá là gì?", ["Chi phí phân bổ cho đối tượng i = (Tổng chi phí cần phân bổ ÷ Tổng tiêu thức phân bổ của các đối tượng) × Tiêu thức phân bổ của đối tượng i", "Chi phí phân bổ cho đối tượng i = (Tổng chi phí cần phân bổ ÷ Tổng tiêu thức phân bổ của các đối tượng) × Tổng tiêu thức phân bổ", "Chi phí phân bổ cho đối tượng i = (Tổng tiêu thức phân bổ của các đối tượng ÷ Tổng chi phí cần phân bổ) × Tổng tiêu thức phân bổ đối tượng", "Chi phí phân bổ cho đối tượng i = (Tổng chi phí cần phân bổ ÷ Tổng tiêu thức phân bổ của các đối tượng) × Tổng tiêu thức phân bổ của tất cả đối tượng"], 0, "Tính đơn giá phân bổ bằng tổng chi phí chia tổng tiêu thức, sau đó nhân với tiêu thức của đối tượng i."],
        ["Công ty ABC nhận vốn góp liên doanh bằng một tài sản cố định hữu hình có nguyên giá tại đơn vị góp vốn là 320 triệu đồng. Hội đồng liên doanh định giá tài sản 300 triệu đồng. Chi phí vận chuyển, chạy thử trước khi đưa vào sử dụng là 1,2 triệu đồng. Giá trị ghi sổ của tài sản là bao nhiêu?", ["321,2 triệu đồng", "301,2 triệu đồng", "300 triệu đồng", "320 triệu đồng"], 1, "Lấy giá do hội đồng định giá 300 triệu và cộng 1,2 triệu chi phí trực tiếp trước khi đưa vào sử dụng. Giá trị ghi sổ là 301,2 triệu."],
        ["Khách hàng ứng trước tiền hàng cho doanh nghiệp bằng tiền gửi ngân hàng 100 triệu đồng. Nghiệp vụ này thuộc quan hệ đối ứng kế toán loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền gửi tăng và nghĩa vụ giao hàng hoặc hoàn tiền cho khách cũng tăng. Đây là tài sản và nguồn vốn cùng tăng, loại 3."],
        ["Chứng từ bắt buộc phải có các yếu tố nào sau đây?", ["Yếu tố cơ bản", "Yếu tố bổ sung", "Ngày chứng từ, tên chứng từ, chữ ký và con dấu của cơ quan liên quan", "Quan hệ đối ứng tài khoản trên chứng từ, hình thức thanh toán"], 0, "Chứng từ bắt buộc có các yếu tố cơ bản. Các yếu tố bổ sung được ghi theo mục đích quản lý và biểu mẫu."],
        ["Công ty A có vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 05/01 nhập 300 kg, đơn giá 11. Ngày 20/01 xuất 500 kg. Theo phương pháp FIFO, giá trị vật liệu xuất kho ngày 20/01 là bao nhiêu?", ["5.300", "5.200", "5.000", "5.100"], 2, "FIFO sử dụng 500 kg tồn đầu kỳ có đơn giá 10, nên giá xuất bằng 5.000."],
        ["Khi nhập khẩu vật tư, hàng hóa, thuế nhập khẩu phải nộp được tính vào đâu?", ["Chi phí sản xuất", "Chi phí bán hàng", "Chi phí quản lý doanh nghiệp", "Giá nhập kho"], 3, "Thuế nhập khẩu không hoàn lại được tính vào giá mua hàng nhập kho."],
        ["Các phương pháp tính giá hàng xuất kho là gì?", ["Nhập trước xuất trước, nhập sau xuất trước, bình quân", "Nhập trước xuất trước, nhập sau xuất trước, bình quân gia quyền, giá đích danh", "Nhập trước xuất sau, bình quân gia quyền, giá đích danh, nhập trước xuất trước", "Bình quân gia quyền, giá đích danh, nhập trước xuất trước"], 3, "Ba phương pháp theo đề là bình quân gia quyền, thực tế đích danh và nhập trước xuất trước."],
        ["Tài khoản 214 có kết cấu như thế nào?", ["Số dư bên Nợ, phát sinh tăng bên Nợ, phát sinh giảm bên Có", "Số dư bên Có, phát sinh tăng bên Có, phát sinh giảm bên Nợ", "Số dư bên Nợ, phát sinh tăng bên Có, phát sinh giảm bên Nợ", "Số dư bên Có, phát sinh tăng bên Nợ, phát sinh giảm bên Có"], 1, "TK 214 phản ánh hao mòn lũy kế. Hao mòn tăng ghi Có, giảm ghi Nợ và tài khoản thường có số dư Có."]
      ], shortQuestions:[
        ["Nhân viên X hoàn ứng bằng tiền mặt 5 triệu đồng. Định khoản trên sổ kế toán của doanh nghiệp.","Nợ TK 111: 5.000.000 đồng. Có TK 141: 5.000.000 đồng.","Tiền mặt nhập quỹ tăng và khoản tạm ứng của nhân viên giảm."],
        ["Doanh nghiệp chuyển khoản ứng trước 100 triệu đồng cho người bán A để mua hàng. Định khoản.","Nợ TK 331: 100.000.000 đồng. Có TK 112: 100.000.000 đồng.","Khoản trả trước được theo dõi bên Nợ TK 331 theo người bán A. Tiền gửi ngân hàng giảm bên Có TK 112."],
        ["Doanh nghiệp mua lô hàng hóa giá 200 triệu đồng, chưa thanh toán. Cuối kỳ hàng chưa về kho nhưng doanh nghiệp đã có quyền sở hữu. Định khoản.","Nợ TK 151: 200.000.000 đồng. Có TK 331: 200.000.000 đồng.","Doanh nghiệp theo dõi hàng mua đang đi đường trên TK 151 cho đến khi nhập kho. Khoản nợ người bán tăng bên Có TK 331."],
        ["Khách hàng chuyển khoản ứng trước 50 triệu đồng tiền hàng cho doanh nghiệp. Định khoản.","Nợ TK 112: 50.000.000 đồng. Có TK 131: 50.000.000 đồng.","Tiền gửi ngân hàng tăng. Khoản ứng trước được theo dõi bên Có TK 131 theo từng khách hàng. Doanh nghiệp chưa ghi nhận doanh thu chỉ vì nhận khoản ứng trước."],
        ["Chiết khấu thương mại là gì?","Là khoản giảm giá cho người mua khi đạt số lượng, khối lượng hoặc doanh số theo thỏa thuận mua bán.","Ví dụ, nhà cung cấp giảm 2% giá niêm yết khi doanh nghiệp mua đủ số lượng cam kết. Khoản này khác chiết khấu thanh toán, vốn gắn với điều kiện thanh toán."],
        ["Doanh nghiệp mua nguyên vật liệu nhập kho, giá trên hóa đơn chưa thuế GTGT 10% là 20 triệu đồng. Toàn bộ tiền hàng đã trả bằng tiền mặt. Doanh nghiệp tính thuế GTGT theo phương pháp trực tiếp. Định khoản.","Nợ TK 152: 22.000.000 đồng. Có TK 111: 22.000.000 đồng.","Thuế đầu vào không được khấu trừ theo giả định của đề, nên giá nhập kho gồm thuế: 20.000.000 × 1,10 = 22.000.000 đồng."]
      ], essayQuestions:[
        ["Vật liệu A tồn đầu tháng 3/N là 200 kg, đơn giá 4.000 đồng/kg. Ngày 3/3 nhập 600 kg, giá 3.900 đồng/kg. Ngày 5/3 xuất 400 kg cho sản xuất. Ngày 10/3 nhập 700 kg, giá 3.950 đồng/kg. Ngày 15/3 xuất 600 kg cho sản xuất.\nTính trị giá từng lần xuất và tổng giá xuất kho trong tháng theo FIFO và bình quân gia quyền theo thời điểm (bình quân sau mỗi lần nhập).","FIFO: ngày 5/3 xuất 1.580.000 đồng; ngày 15/3 xuất 2.350.000 đồng. Tổng xuất 3.930.000 đồng; tồn cuối kỳ 1.975.000 đồng.\nBình quân theo thời điểm: ngày 5/3 xuất 1.570.000 đồng; ngày 15/3 xuất 2.364.545,45 đồng. Tổng xuất 3.934.545,45 đồng; tồn cuối kỳ 1.970.454,55 đồng.","FIFO: ngày 5/3 xuất 200 × 4.000 + 200 × 3.900 = 1.580.000 đồng. Ngày 15/3 xuất 400 × 3.900 + 200 × 3.950 = 2.350.000 đồng. Tồn 500 kg của lô ngày 10/3, trị giá 500 × 3.950 = 1.975.000 đồng.\nBình quân sau lần nhập 3/3: (200 × 4.000 + 600 × 3.900) ÷ 800 = 3.925 đồng/kg. Ngày 5/3 xuất 400 × 3.925 = 1.570.000 đồng, còn 400 kg trị giá 1.570.000 đồng.\nSau lần nhập 10/3, tổng giá trị = 1.570.000 + 700 × 3.950 = 4.335.000 đồng, với 1.100 kg. Đơn giá mới ≈ 3.940,9091 đồng/kg. Tính xuất 600 kg và tồn 500 kg theo đơn giá chưa làm tròn, rồi làm tròn kết quả đến hai chữ số thập phân."]
      ]},
      {title:'Định khoản và quan hệ đối ứng', quizQuestions:[
        ["Tạm ứng cho nhân viên thu mua đi công tác bằng tiền mặt. Kế toán ghi nhận:", ["Nợ TK 136 / Có TK 111", "Nợ TK 138 / Có TK 111", "Nợ TK 141 / Có TK 111", "Nợ TK 111 / Có TK 141"], 2, "Khoản tạm ứng cho nhân viên tăng ghi Nợ TK 141; tiền mặt xuất quỹ giảm ghi Có TK 111."],
        ["Số dư của tài khoản cấp 1 bằng:", ["Tổng số dư của tất cả tài khoản cấp 2", "Tổng số dư của tất cả sổ chi tiết tài khoản", "Tổng số phát sinh của tài khoản cấp 2", "Tổng số phát sinh của tất cả sổ chi tiết tài khoản"], 0, "Số dư tài khoản cấp 1 tổng hợp số dư của các tài khoản cấp 2 trực thuộc, xét đúng bên Nợ và bên Có."],
        ["Doanh nghiệp chuyển khoản ứng trước cho người bán 150.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 0, "Quyền nhận hàng do trả trước tăng trong khi tiền gửi ngân hàng giảm. Hai khoản tài sản biến động trái chiều nên là loại 1."],
        ["Bổ sung nguồn vốn kinh doanh từ lợi nhuận chưa phân phối. Kế toán ghi nhận:", ["Nợ TK 421 / Có TK 411", "Nợ TK 411 / Có TK 421", "Nợ TK 222 / Có TK 411", "Nợ TK 411 / Có TK 222"], 0, "Lợi nhuận chưa phân phối giảm ghi Nợ TK 421; nguồn vốn đầu tư của chủ sở hữu tăng ghi Có TK 411."],
        ["Doanh nghiệp chuyển khoản ứng trước cho người bán. Kế toán ghi nhận:", ["Nợ TK 131 / Có TK 112", "Nợ TK 141 / Có TK 112", "Nợ TK 331 / Có TK 112", "Nợ TK 112 / Có TK 331"], 2, "Ghi Nợ TK 331 để theo dõi số trả trước theo người bán, đồng thời ghi Có TK 112 vì tiền gửi giảm."],
        ["Chi phí sản xuất trong đơn vị thường bao gồm những khoản mục nào?", ["Chi phí nguyên vật liệu chính trực tiếp và chi phí nhân công trực tiếp", "Chi phí nguyên vật liệu chính trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung", "Chi phí nguyên vật liệu trực tiếp, chi phí nhân công trực tiếp và chi phí sản xuất chung", "Chi phí nguyên vật liệu chính trực tiếp, chi phí nhân công trực tiếp và chi phí quản lý doanh nghiệp"], 2, "Chi phí sản xuất gồm nguyên vật liệu trực tiếp, nhân công trực tiếp và sản xuất chung. Chi phí quản lý doanh nghiệp không phải khoản mục giá thành trong đề."],
        ["Bổ sung vốn chủ sở hữu từ nguồn vốn đầu tư xây dựng cơ bản. Kế toán ghi nhận:", ["Nợ TK 411 / Có TK 421", "Nợ TK 411 / Có TK 414", "Nợ TK 414 / Có TK 411", "Nợ TK 441 / Có TK 411"], 3, "Theo hệ thống tài khoản của tài liệu, chuyển nguồn vốn đầu tư xây dựng cơ bản sang vốn chủ sở hữu bằng Nợ TK 441 và Có TK 411."],
        ["Mua một tài sản cố định hữu hình chưa thanh toán cho người bán. Kế toán ghi nhận:", ["Nợ TK 211 / Có TK 331", "Nợ TK 211 / Có TK 341", "Nợ TK 211 / Có TK 336", "Nợ TK 336 / Có TK 211"], 0, "Tài sản cố định hữu hình tăng ghi Nợ TK 211. Nợ nhà cung cấp tăng ghi Có TK 331."],
        ["Khách hàng chuyển khoản ứng trước cho doanh nghiệp 50.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Nhận ứng trước làm tăng tiền gửi và tăng nghĩa vụ với khách hàng, tương ứng loại 3."],
        ["Nếu giá trị sản phẩm dở dang đầu kỳ và cuối kỳ đều bằng 0, khi chi phí sản xuất tăng gấp đôi thì tổng giá thành sản phẩm hoàn thành sẽ:", ["Giảm một nửa", "Tăng gấp đôi", "Không thay đổi", "Thay đổi không theo tỷ lệ nào"], 1, "Khi không có dở dang đầu kỳ và cuối kỳ, tổng giá thành bằng chi phí sản xuất trong kỳ. Chi phí tăng gấp đôi thì giá thành cũng tăng gấp đôi."],
        ["Một đơn vị có tổng giá thành sản phẩm hoàn thành là 90.000.000 đồng và giá trị sản phẩm dở dang đầu kỳ 30.000.000 đồng. Chi phí nguyên vật liệu trực tiếp, nhân công trực tiếp và sản xuất chung trong kỳ lần lượt là 20.000.000, 30.000.000 và 20.000.000 đồng. Chi phí bán hàng là 10.000.000 đồng. Giá trị sản phẩm dở dang cuối kỳ là bao nhiêu?", ["0 đồng", "10.000.000 đồng", "20.000.000 đồng", "30.000.000 đồng"], 1, "Chi phí dở dang cuối kỳ = 30 + 20 + 30 + 20 − 90 = 10 triệu đồng. Chi phí bán hàng được tính riêng."],
        ["Xuất nguyên vật liệu đi gia công với giá xuất kho 100.000.000 đồng. Tiền gia công 20.000.000 đồng chưa thuế GTGT 10%. Chi phí vận chuyển, bốc dỡ đã gồm thuế GTGT 10% là 1.100.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Tổng giá trị vật liệu nhập kho là bao nhiêu?", ["132.000.000 đồng", "121.000.000 đồng", "121.100.000 đồng", "123.100.000 đồng"], 3, "Giá nhập kho = 100.000.000 + 20.000.000 × 1,10 + 1.100.000 = 123.100.000 đồng do thuế GTGT không được khấu trừ theo đề."],
        ["Vay ngắn hạn ngân hàng 150.000.000 đồng và nhập quỹ tiền mặt. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Vay ngân hàng làm tăng tiền mặt và nợ vay cùng 150 triệu đồng, tương ứng loại 3."],
        ["Vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 5/1 nhập 300 kg, đơn giá 15. Ngày 20/1 xuất 500 kg. Theo FIFO, tổng giá trị vật liệu xuất ngày 20/1 là bao nhiêu?", ["5.000", "7.500", "6.500", "6.000"], 0, "FIFO lấy 500 kg từ tồn đầu kỳ có đơn giá 10. Kết quả 500 × 10 = 5.000."],
        ["Khách hàng chuyển khoản ứng trước cho doanh nghiệp. Kế toán ghi nhận:", ["Nợ TK 112 / Có TK 131", "Nợ TK 141 / Có TK 112", "Nợ TK 112 / Có TK 331", "Nợ TK 131 / Có TK 112"], 0, "Tiền gửi ngân hàng tăng ghi Nợ TK 112. Tiền khách ứng trước được theo dõi bên Có TK 131."],
        ["Nhận vốn góp liên doanh bằng tiền mặt 300.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền mặt tăng, vốn góp tăng. Tài sản và nguồn vốn cùng tăng, tương ứng loại 3."],
        ["Mua ô tô vận tải giá chưa thuế GTGT là 580.000.000 đồng, thuế suất 10%. Lệ phí trước bạ là 2% trên giá thanh toán. Chi phí lắp đặt, bốc dỡ, chạy thử là 12.000.000 đồng. Công ty tính thuế GTGT theo phương pháp trực tiếp. Nguyên giá ô tô là bao nhiêu?", ["592.000.000 đồng", "662.760.000 đồng", "604.760.000 đồng", "638.000.000 đồng"], 1, "Giá thanh toán là 580 × 1,10 = 638 triệu. Lệ phí trước bạ là 638 × 2% = 12,76 triệu. Nguyên giá = 638 + 12,76 + 12 = 662,76 triệu đồng."],
        ["Đơn vị có tổng giá thành là 90.000.000 đồng. Sản phẩm dở dang đầu kỳ bằng một nửa chi phí sản xuất phát sinh, còn sản phẩm dở dang cuối kỳ bằng ba phần tư chi phí đó. Chi phí sản xuất phát sinh trong kỳ là bao nhiêu?", ["120.000.000 đồng", "130.000.000 đồng", "125.000.000 đồng", "135.000.000 đồng"], 0, "Gọi chi phí phát sinh là X. Giá thành = 0,5X + X − 0,75X = 0,75X. Vậy X = 90 ÷ 0,75 = 120 triệu đồng."],
        ["Chi phí vận chuyển hai loại vật liệu A và B là 1.200.000 đồng. Vật liệu A nặng 8.000 kg, giá mua 10.000.000 đồng; vật liệu B nặng 4.000 kg, giá mua 20.000.000 đồng. Nếu phân bổ theo trọng lượng, giá nhập kho của mỗi loại là bao nhiêu?", ["A: 10.400.000 đồng; B: 20.800.000 đồng", "A: 10.800.000 đồng; B: 20.400.000 đồng", "A: 10.000.000 đồng; B: 20.000.000 đồng", "A: 11.200.000 đồng; B: 21.200.000 đồng"], 1, "Tổng trọng lượng là 12.000 kg. A chịu 800.000 đồng, B chịu 400.000 đồng. Cộng giá mua được 10.800.000 và 20.400.000 đồng."],
        ["Tài khoản phân tích (tài khoản chi tiết) có đặc điểm nào?", ["Có kết cấu giống tài khoản tổng hợp của cùng đối tượng", "Có kết cấu ngược với tài khoản tổng hợp của cùng đối tượng", "Chỉ được sử dụng trong phân tích tài chính doanh nghiệp", "Tùy tài khoản chi tiết mà có kết cấu giống hoặc ngược với tài khoản tổng hợp của cùng đối tượng"], 0, "Tài khoản chi tiết mở để theo dõi từng đối tượng của tài khoản tổng hợp tương ứng, theo cùng kết cấu ghi tăng và ghi giảm."]
      ], shortQuestions:[
        ["Tạm ứng tiền mặt 10.000.000 đồng cho nhân viên đi công tác. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 141: 10.000.000 đồng. Có TK 111: 10.000.000 đồng.","Khoản tạm ứng tăng, tiền mặt giảm. Doanh nghiệp xác định chi phí khi nhân viên quyết toán."],
        ["Chuyển khoản ứng trước cho người bán 50.000.000 đồng để mua hàng. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 331: 50.000.000 đồng. Có TK 112: 50.000.000 đồng.","Theo dõi khoản trả trước bên Nợ TK 331 theo từng người bán. Tiền gửi ngân hàng giảm."],
        ["Chi tiền mặt 100.000.000 đồng thanh toán lương đã ghi nhận phải trả người lao động. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 334: 100.000.000 đồng. Có TK 111: 100.000.000 đồng.","Thanh toán làm giảm khoản phải trả người lao động và giảm tiền mặt."],
        ["Doanh nghiệp chuyển khoản trả nợ nhà cung cấp 10.000.000 đồng. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 331: 10.000.000 đồng. Có TK 112: 10.000.000 đồng.","Nợ nhà cung cấp và tiền gửi ngân hàng cùng giảm."],
        ["Hàng hóa gửi bán không bán được, nhập lại kho trị giá 20.000.000 đồng. Doanh nghiệp áp dụng phương pháp kê khai thường xuyên. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 156: 20.000.000 đồng. Có TK 157: 20.000.000 đồng.","Chuyển giá trị hàng từ hàng gửi đi bán về hàng hóa trong kho. Không phát sinh doanh thu từ việc nhập lại."],
        ["Mua công cụ, dụng cụ nhập kho trị giá 22.000.000 đồng đã gồm thuế GTGT 10%, chưa thanh toán. Doanh nghiệp áp dụng kê khai thường xuyên và tính thuế GTGT theo phương pháp trực tiếp. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 153: 22.000.000 đồng. Có TK 331: 22.000.000 đồng.","Thuế đầu vào không được khấu trừ theo đề nên toàn bộ giá thanh toán được tính vào giá nhập kho."]
      ], essayQuestions:[
        ["Doanh nghiệp hạch toán hàng tồn kho theo phương pháp kê khai thường xuyên, thuế GTGT theo phương pháp trực tiếp. Đơn vị tính: nghìn đồng.\nSố dư đầu tháng 8/N: TK 112: 900.000; TK 157: 350.000; TK 155: 400.000; TK 211: 900.000; TK 341: 500.000; TK 331: 300.000; TK 411: 1.600.000; TK 414: 150.000.\n1. Chuyển khoản trả nợ vay ngân hàng 250.000.\n2. Chủ sở hữu góp thêm vốn bằng công cụ, dụng cụ trị giá 220.000.\n3. Nhận vốn góp liên doanh bằng quyền sử dụng đất trị giá 700.000.\n4. Vay ngân hàng, nhận tiền mặt 450.000.\n5. Khách hàng ứng trước tiền mua hàng bằng tiền mặt 310.000.\n6. Chuyển khoản 130.000 từ Quỹ đầu tư phát triển cho nhân viên học cao học.\n7. Chi tiền mặt ứng trước cho người bán 330.000.\nXác định loại quan hệ đối ứng kế toán và định khoản từng nghiệp vụ trên sổ doanh nghiệp.","1. Nợ TK 341 / Có TK 112: 250.000, loại 4.\n2. Nợ TK 153 / Có TK 411: 220.000, loại 3.\n3. Nợ TK 213 / Có TK 411: 700.000, loại 3, nếu quyền sử dụng đất đủ điều kiện ghi nhận là TSCĐ vô hình và khoản góp được ghi vào vốn chủ sở hữu.\n4. Nợ TK 111 / Có TK 341: 450.000, loại 3.\n5. Nợ TK 111 / Có TK 131: 310.000, loại 3.\n6. Nợ TK 414 / Có TK 112: 130.000, loại 4, theo giả định khoản chi đã được duyệt và được phép ghi giảm trực tiếp quỹ.\n7. Nợ TK 331 / Có TK 111: 330.000, loại 1.","Loại 1: một tài sản tăng, tài sản khác giảm. Loại 3: tài sản và nguồn vốn cùng tăng. Loại 4: tài sản và nguồn vốn cùng giảm.\nNghiệp vụ 5 làm tăng tiền mặt và nghĩa vụ với khách hàng, dù khoản ứng trước theo dõi bên Có TK 131. Nghiệp vụ 7 làm tăng khoản trả trước cho người bán, một tài sản được theo dõi bên Nợ TK 331, và giảm tiền mặt.\nNghiệp vụ 6: mục đích cho nhân viên học cao học chưa đủ để kết luận được phép ghi giảm TK 414. Bút toán trên dựa vào giả định khoản chi được duyệt và được hạch toán trực tiếp từ quỹ."]
      ]},
      {title:'Cơ sở dồn tích và giá nhập kho', quizQuestions:[
        ["Cơ sở dồn tích yêu cầu điều gì?", ["Phải ghi nhận các khoản thực thu", "Phải ghi nhận các khoản thực chi", "Phải ghi nhận các khoản như bán hàng chưa thu được tiền và mua hàng chưa trả tiền", "Không ghi nhận các khoản như bán hàng chưa thu được tiền và mua hàng chưa trả tiền"], 2, "Dồn tích ghi nhận giao dịch khi phát sinh và đủ điều kiện, kể cả bán chịu và mua chịu."],
        ["Để xác định đúng kết quả kinh doanh, kế toán phải tuân thủ nguyên tắc nào?", ["Thận trọng", "Trọng yếu", "Nhất quán", "Phù hợp"], 3, "Nguyên tắc phù hợp ghép doanh thu với chi phí tạo ra doanh thu đó, giúp tính kết quả đúng kỳ."],
        ["Đối tượng nào sau đây là đối tượng của kế toán trong doanh nghiệp?", ["Khoản tiền kế toán trưởng cho nhân viên vay", "Xe máy của nhân viên đang gửi trong bãi xe của doanh nghiệp", "Nhà văn phòng mà doanh nghiệp đang cho thuê", "Ô tô riêng của giám đốc mua để đi lại"], 2, "Nhà văn phòng do doanh nghiệp kiểm soát và cho thuê là nguồn lực của doanh nghiệp. Tài sản riêng của nhân viên hoặc giám đốc không thuộc đối tượng của doanh nghiệp."],
        ["Thuế giá trị gia tăng đầu vào được khấu trừ thuộc nhóm nào?", ["Nợ phải trả", "Vốn chủ sở hữu", "Các khoản phải thu", "Các khoản đầu tư tài chính"], 2, "Thuế GTGT đầu vào được khấu trừ là khoản được bù trừ hoặc có thể được hoàn nếu đáp ứng điều kiện; đề xếp vào các khoản phải thu."],
        ["Công cụ, dụng cụ thuộc nhóm nào?", ["Hàng tồn kho", "Tiền và tương đương tiền", "Các khoản phải thu", "Các khoản đầu tư tài chính"], 0, "Công cụ, dụng cụ còn trong kho thuộc hàng tồn kho. Khi xuất dùng, tùy trường hợp sẽ ghi chi phí hoặc theo dõi phân bổ."],
        ["Mua tài sản cố định hữu hình đưa vào sử dụng. Giá mua chưa thuế GTGT 10% là 50.000.000 đồng, chi phí vận chuyển chưa thuế GTGT 5% là 1.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp khấu trừ. Nguyên giá là bao nhiêu?", ["51.000.000 đồng", "55.000.000 đồng", "56.000.000 đồng", "50.000.000 đồng"], 0, "Thuế GTGT được khấu trừ tính riêng. Nguyên giá = 50.000.000 + 1.000.000 = 51.000.000 đồng."],
        ["Mua nguyên vật liệu nhập kho, đã thanh toán bằng chuyển khoản 77.000.000 đồng, gồm thuế GTGT 10%. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Kế toán ghi bên Nợ tài khoản nào, số tiền bao nhiêu?", ["TK 112: 70.000.000 đồng", "TK 112: 77.000.000 đồng", "TK 152: 70.000.000 đồng", "TK 152: 77.000.000 đồng"], 3, "Doanh nghiệp áp dụng phương pháp trực tiếp theo đề, nên giá nhập kho gồm thuế. Ghi Nợ TK 152: 77.000.000 đồng và Có TK 112 cùng số tiền."],
        ["Hàng hóa mua đi đường tháng trước về nhập kho, trị giá chưa thuế GTGT 10% là 25.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Kế toán ghi bên Có tài khoản nào, số tiền bao nhiêu?", ["TK 156: 27.500.000 đồng", "TK 156: 27.500.000 đồng", "TK 151: 27.500.000 đồng", "TK 151: 25.000.000 đồng"], 2, "Hàng từ TK 151 chuyển sang TK 156 khi về kho. Ghi Có TK 151 theo giá gồm thuế: 25.000.000 × 1,10 = 27.500.000 đồng. A và B trùng nhau trong ảnh."],
        ["Chi tiền mặt trả lương cho người lao động 100.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 3, "Chi trả khoản lương đã ghi nhận phải trả làm giảm tiền mặt và giảm nợ phải trả, tương ứng loại 4."],
        ["Nguyên tắc ghi chép trên tài khoản nguồn vốn là gì?", ["Số phát sinh tăng trong kỳ và số dư cuối kỳ ghi Nợ", "Số phát sinh tăng trong kỳ và số dư đầu kỳ ghi Có", "Số phát sinh giảm trong kỳ và số dư cuối kỳ ghi Nợ", "Số phát sinh giảm trong kỳ và số dư cuối kỳ ghi Có"], 1, "Tài khoản nguồn vốn thường tăng bên Có, giảm bên Nợ. Số dư đầu kỳ thông thường ghi bên Có."],
        ["Vay ngắn hạn ngân hàng 150.000.000 đồng về nhập quỹ tiền mặt. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền mặt và nợ vay cùng tăng 150.000.000 đồng, tương ứng loại 3."],
        ["Nhận vốn góp liên doanh bằng tiền mặt 300.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền mặt tăng 300.000.000 đồng và vốn góp cũng tăng 300.000.000 đồng, tương ứng loại 3."],
        ["Khách hàng chuyển khoản ứng trước cho doanh nghiệp 50.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 0, "Tài liệu chọn loại 1. Nếu nhận ứng trước làm tăng tiền gửi và tăng nghĩa vụ với khách hàng, cả tài sản và nguồn vốn cùng tăng, tương ứng loại 3."],
        ["Doanh nghiệp chuyển khoản ứng trước cho người bán 150.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 3, "Tài liệu chọn loại 4. Nếu xét khoản trả trước là tài sản, trả trước làm giảm tiền gửi và tăng khoản trả trước, tương ứng loại 1."],
        ["Bổ sung vốn chủ sở hữu từ nguồn vốn đầu tư xây dựng cơ bản. Kế toán ghi nhận:", ["Nợ TK 411 / Có TK 421", "Nợ TK 411 / Có TK 414", "Nợ TK 414 / Có TK 411", "Nợ TK 441 / Có TK 411"], 3, "Theo hệ thống tài khoản trong tài liệu, ghi Nợ TK 441 để giảm nguồn vốn đầu tư xây dựng cơ bản, Có TK 411 để tăng vốn của chủ sở hữu."],
        ["Theo tài liệu, các phương pháp tính giá hàng xuất kho là gì?", ["Nhập trước, xuất trước; kỹ thuật giá bán lẻ; bình quân gia quyền", "Nhập trước, xuất trước; kỹ thuật giá bán lẻ; bình quân gia quyền; thực tế đích danh", "Nhập trước, xuất trước; bình quân gia quyền; thực tế đích danh", "Nhập sau, xuất trước; bình quân gia quyền; thực tế đích danh"], 2, "Theo tài liệu, ba phương pháp là FIFO, bình quân gia quyền và thực tế đích danh."],
        ["Vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 5/1 nhập kho 300 kg, đơn giá 12. Ngày 20/1 xuất kho 500 kg. Theo FIFO, tổng giá trị vật liệu xuất ngày 20/1 là bao nhiêu?", ["5.300", "5.200", "5.000", "5.100"], 2, "FIFO lấy từ tồn đầu kỳ trước. 500 kg × 10 = 5.000."],
        ["Công ty mua một tài sản cố định hữu hình giá chưa thuế GTGT 10% là 425 triệu đồng. Lệ phí trước bạ là 5 triệu đồng, chi phí chạy thử là 2 triệu đồng đã gồm thuế GTGT 10%. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Nguyên giá là bao nhiêu?", ["467,5 triệu đồng", "432,2 triệu đồng", "432 triệu đồng", "474,5 triệu đồng"], 3, "Giá mua gồm thuế = 425 × 1,10 = 467,5 triệu đồng. Cộng 5 triệu lệ phí và 2 triệu chạy thử được 474,5 triệu đồng."],
        ["Mua một lô vật liệu giá chưa thuế GTGT là 100.000.000 đồng, thuế suất 10%. Chiết khấu thương mại 5% trên giá chưa thuế, chi phí vận chuyển nhập kho 2.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp khấu trừ. Tổng giá nhập kho là bao nhiêu?", ["107.000.000 đồng", "97.000.000 đồng", "102.000.000 đồng", "95.000.000 đồng"], 1, "Chiết khấu 5% làm giá mua giảm còn 95 triệu. Cộng 2 triệu vận chuyển và tách thuế được khấu trừ, giá nhập kho là 97 triệu đồng."],
        ["Mua một lô vật liệu giá chưa thuế GTGT là 100.000.000 đồng, thuế suất 10%. Chiết khấu thương mại 5% trên giá chưa thuế và được trừ trước khi tính thuế GTGT. Chi phí vận chuyển nhập kho là 2.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Tổng giá nhập kho là bao nhiêu?", ["107.000.000 đồng", "97.000.000 đồng", "102.000.000 đồng", "106.500.000 đồng"], 3, "Giá sau chiết khấu là 95 triệu. Tính thuế trên mức đó được 9,5 triệu. Giá nhập kho = 95 + 9,5 + 2 = 106,5 triệu đồng."]
      ], shortQuestions:[
        ["Doanh nghiệp nhận một tài sản cố định hữu hình trị giá 250.000.000 đồng làm vốn góp liên doanh. Định khoản trên sổ của doanh nghiệp nhận vốn.","Nợ TK 211: 250.000.000 đồng. Có TK 411: 250.000.000 đồng.","Giả sử khoản góp được ghi nhận vào vốn đầu tư của chủ sở hữu. Tài sản cố định hữu hình và vốn chủ sở hữu cùng tăng."],
        ["Doanh nghiệp rút tiền gửi ngân hàng 100.000.000 đồng về nhập quỹ tiền mặt. Định khoản.","Nợ TK 111: 100.000.000 đồng. Có TK 112: 100.000.000 đồng.","Tiền mặt tăng và tiền gửi ngân hàng giảm cùng số tiền. Tổng tài sản giữ nguyên."],
        ["Doanh nghiệp chuyển khoản trả phần nợ vay ngắn hạn còn lại của kỳ trước là 28.000.000 đồng. Định khoản.","Nợ TK 341: 28.000.000 đồng. Có TK 112: 28.000.000 đồng.","Khoản nợ vay giảm bên Nợ TK 341, tiền gửi ngân hàng giảm bên Có TK 112."],
        ["Doanh nghiệp tạm ứng tiền mặt 15.000.000 đồng cho kế toán trưởng đi công tác tại Hà Nội. Định khoản.","Nợ TK 141: 15.000.000 đồng. Có TK 111: 15.000.000 đồng.","Khoản tạm ứng cho nhân viên tăng và tiền mặt xuất quỹ giảm. Chi phí công tác được xác định khi quyết toán khoản tạm ứng."],
        ["Doanh nghiệp mua nguyên vật liệu nhập kho, giá đã gồm thuế GTGT 10% là 22.000.000 đồng, chưa thanh toán cho người bán. Doanh nghiệp tính thuế GTGT theo phương pháp trực tiếp. Định khoản.","Nợ TK 152: 22.000.000 đồng. Có TK 331: 22.000.000 đồng.","Thuế đầu vào không được khấu trừ theo giả định của đề, nên toàn bộ 22.000.000 đồng được ghi vào giá nhập kho. Khoản phải trả người bán tăng tương ứng."],
        ["Doanh nghiệp chuyển khoản hoàn trả 50.000.000 đồng vốn góp cho chủ sở hữu sau khi việc giảm vốn được phê duyệt. Định khoản.","Nợ TK 411: 50.000.000 đồng. Có TK 112: 50.000.000 đồng.","Vốn đầu tư của chủ sở hữu giảm bên Nợ TK 411. Tiền gửi ngân hàng dùng để hoàn trả giảm bên Có TK 112."]
      ], essayQuestions:[
        ["Doanh nghiệp mua nguyên vật liệu A và B để sản xuất kinh doanh, tính thuế GTGT theo phương pháp khấu trừ.\nA: 200 kg, đơn giá chưa thuế GTGT 10% là 55.000 đồng/kg. B: 300 kg, tổng giá mua đã gồm thuế GTGT 10% là 19.800.000 đồng. Doanh nghiệp được giảm giá B bằng 2% giá mua chưa thuế.\nChi phí vận chuyển và bốc xếp chung là 5.500.000 đồng chưa thuế GTGT 10%, phân bổ theo khối lượng nhập kho. Tính tổng giá nhập kho và đơn giá nhập kho của mỗi loại.","A: 13.200.000 đồng, đơn giá 66.000 đồng/kg.\nB: 20.940.000 đồng, đơn giá 69.800 đồng/kg.\nTổng giá nhập kho hai loại: 34.140.000 đồng.","Giá mua chưa thuế của A = 200 × 55.000 = 11.000.000 đồng. Giá mua chưa thuế của B = 19.800.000 ÷ 1,10 = 18.000.000 đồng. Sau khi giảm 2%, giá mua B còn 17.640.000 đồng.\nChi phí vận chuyển và bốc xếp trên mỗi kg = 5.500.000 ÷ (200 + 300) = 11.000 đồng/kg. Phân bổ cho A 2.200.000 đồng, cho B 3.300.000 đồng.\nCộng giá mua sau giảm giá với chi phí phân bổ: A = 11.000.000 + 2.200.000 = 13.200.000 đồng; B = 17.640.000 + 3.300.000 = 20.940.000 đồng. Chia tổng giá từng loại cho số kg tương ứng để ra đơn giá. Thuế GTGT được khấu trừ được theo dõi riêng."]
      ]},
      {title:'Nguồn vốn, chứng từ và tính giá', quizQuestions:[
        ["Công thức phân bổ chi phí liên quan đến nhiều đối tượng là gì?",["Chi phí phân bổ cho i = (Tổng chi phí cần phân bổ ÷ Tổng tiêu thức của các đối tượng) × Tiêu thức của đối tượng i","Chi phí phân bổ cho i = (Tổng chi phí cần phân bổ × Tổng tiêu thức của các đối tượng) × Tiêu thức của đối tượng i","Chi phí phân bổ cho i = (Tổng tiêu thức của các đối tượng + Tổng chi phí cần phân bổ) × Tiêu thức của đối tượng i","Chi phí phân bổ cho i = (Tổng tiêu thức của các đối tượng − Tổng chi phí cần phân bổ) × Tiêu thức của đối tượng i"],0,"Chia tổng chi phí cho tổng tiêu thức để tìm chi phí trên một đơn vị tiêu thức, sau đó nhân với tiêu thức riêng của đối tượng i."],
        ["Tổng giá trị nguồn vốn được xác định bằng:",["Tài sản ngắn hạn − Tài sản dài hạn","Vốn chủ sở hữu + Hàng tồn kho","Nợ phải trả + Vốn chủ sở hữu","Tài sản ngắn hạn + Nợ phải trả"],2,"Nguồn vốn cho biết tài sản được tài trợ từ đâu. Hai nguồn là nợ phải trả và vốn chủ sở hữu."],
        ["Công ty ABC nhận góp vốn liên doanh bằng một lô nguyên vật liệu có giá tại đơn vị góp vốn là 320 triệu đồng. Hội đồng liên doanh định giá 300 triệu đồng. Chi phí vận chuyển trước khi đưa vào sử dụng là 1,2 triệu đồng. Giá ghi sổ của lô nguyên vật liệu là bao nhiêu?",["321,2 triệu đồng","301,2 triệu đồng","300 triệu đồng","320 triệu đồng"],1,"Lấy giá được hội đồng liên doanh định là 300 triệu, cộng 1,2 triệu chi phí vận chuyển. Giá ghi sổ là 301,2 triệu đồng."],
        ["Yếu tố nào sau đây khiến chứng từ kế toán không bảo đảm về hình thức?",["Ghi số tiền đầy đủ","Có đầy đủ chữ ký","Ghi nội dung kinh tế của nghiệp vụ","Tẩy xóa"],3,"Tẩy xóa làm mất tính nguyên vẹn của chứng từ. Việc xử lý chứng từ lập sai phải theo quy định áp dụng."],
        ["Tài khoản tài sản gồm những tài khoản nào?",["Các tài khoản phản ánh tài sản ngắn hạn và tài sản dài hạn","Các tài khoản phản ánh nợ phải trả và vốn chủ sở hữu","Các tài khoản phản ánh nợ phải trả ngắn hạn và dài hạn","Các tài khoản doanh thu và chi phí"],0,"Tài khoản tài sản theo dõi nguồn lực của doanh nghiệp, gồm cả tài sản ngắn hạn và dài hạn."],
        ["Giá đơn vị của tài sản i được xác định bằng:",["Trị giá mua tài sản i cộng chi phí thu mua tài sản i","Tổng giá mua tài sản i trừ chi phí thu mua","Tổng giá trị tài sản i chia cho số lượng tài sản i","Tổng giá trị tài sản i nhân với số lượng tài sản i"],2,"Chia tổng giá trị của cùng loại tài sản cho tổng số lượng để xác định giá trị trên một đơn vị."],
        ["Lợi nhuận gộp trên Báo cáo kết quả hoạt động kinh doanh được tính như thế nào?",["Doanh thu thuần − Giá vốn hàng bán","Doanh thu − Giá vốn hàng bán","Doanh thu thuần + Giá vốn hàng bán","Nguồn vốn + Giá vốn hàng bán"],0,"Lấy doanh thu sau các khoản giảm trừ rồi trừ giá vốn của hàng hóa, dịch vụ đã bán."],
        ["Tài khoản tài sản đa số có kết cấu như thế nào?",["Số dư bên Nợ, tăng bên Nợ, giảm bên Có","Số dư bên Có, tăng bên Nợ, giảm bên Có","Số dư bên Nợ, tăng bên Có, giảm bên Nợ","Tăng bên Có, giảm bên Nợ"],0,"Tài khoản tài sản thông thường ghi tăng bên Nợ và giảm bên Có, nên số dư thông thường ở bên Nợ."],
        ["Doanh nghiệp dùng tiền gửi ngân hàng trả nợ người bán 50.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],3,"Tiền gửi ngân hàng và nợ phải trả người bán cùng giảm 50 triệu. Tài sản và nguồn vốn cùng giảm, tương ứng loại 4."],
        ["Căn cứ vào nội dung kinh tế, hệ thống tài khoản kế toán được phân thành:",["Tài khoản phản ánh tài sản, nguồn vốn và quá trình kinh doanh","Tài khoản phản ánh tài sản và nguồn vốn","Tài khoản phản ánh tài sản và quá trình kinh doanh","Tài khoản phản ánh tài sản và chi phí"],0,"Cách phân loại trong đề gồm nhóm phản ánh tài sản, nhóm phản ánh nguồn vốn và nhóm theo dõi quá trình kinh doanh."],
        ["Tài sản và nguồn vốn có mối quan hệ như thế nào?",["Tổng tài sản = Tài sản ngắn hạn","Tổng tài sản = Vốn chủ sở hữu","Tổng tài sản = Tổng nguồn vốn","Tổng tài sản = Nợ phải trả"],2,"Tổng nguồn vốn bằng nợ phải trả cộng vốn chủ sở hữu. Theo phương trình kế toán, tổng này bằng tổng tài sản."],
        ["Doanh nghiệp vay ngắn hạn ngân hàng 100.000.000 đồng để trả trực tiếp nợ người bán. Nghiệp vụ thuộc quan hệ đối ứng loại nào?",["Loại 1","Loại 2","Loại 3","Loại 4"],1,"Nợ vay tăng và nợ người bán giảm cùng số tiền. Chỉ cơ cấu nguồn vốn thay đổi, tương ứng loại 2."],
        ["Đối tượng kế toán nào sau đây thuộc nhóm hàng tồn kho?",["Nguyên liệu, vật liệu","Phải thu của khách hàng","Tạm ứng","Tiền mặt"],0,"Nguyên liệu, vật liệu được giữ để sử dụng trong sản xuất hoặc kinh doanh, nên được xếp vào hàng tồn kho."],
        ["Khi thuế GTGT đầu vào không được khấu trừ hoặc hoàn lại, giá thực tế của tài sản mua vào xử lý khoản thuế này như thế nào?",["Bao gồm thuế GTGT đầu vào","Không bao gồm thuế GTGT đầu vào","Xác định theo giá chưa bao gồm thuế thu nhập doanh nghiệp","Luôn bằng giá thanh toán"],0,"Thuế GTGT đầu vào không được khấu trừ hoặc hoàn lại là một phần chi phí mua, nên được tính vào giá trị tài sản."],
        ["Theo hệ thống tài khoản dùng trong đề, nhóm tài khoản nào được sử dụng để lập Báo cáo tình hình tài chính?",["Tài khoản đầu 1, 2, 3, 4","Tài khoản đầu 5, 6, 7, 8, 9","Tài khoản đầu 2, 4, 6, 8","Tài khoản đầu 2, 4"],0,"Các nhóm 1, 2, 3 và 4 phản ánh tài sản, nợ phải trả và vốn chủ sở hữu. Nhóm doanh thu và chi phí phục vụ xác định kết quả kinh doanh."],
        ["Tài khoản nguồn vốn gồm những tài khoản nào?",["Các tài khoản phản ánh tài sản ngắn hạn và dài hạn","Các tài khoản phản ánh nợ phải trả và vốn chủ sở hữu","Các tài khoản phản ánh nợ phải trả ngắn hạn và dài hạn","Các tài khoản phản ánh doanh thu và chi phí"],1,"Nguồn vốn gồm cả phần doanh nghiệp có nghĩa vụ hoàn trả và phần thuộc vốn chủ sở hữu."],
        ["Chi phí nào sau đây thuộc chi phí nguyên vật liệu trực tiếp?",["Chi phí nguyên vật liệu xuất dùng trực tiếp để sản xuất sản phẩm","Tiền lương trả cho công nhân trực tiếp sản xuất","Khấu hao máy móc thiết bị sử dụng tại phân xưởng","Nguyên vật liệu xuất dùng cho bộ phận quản lý phân xưởng"],0,"Vật liệu đưa trực tiếp vào sản xuất thuộc chi phí nguyên vật liệu trực tiếp. Lương công nhân là nhân công trực tiếp, còn chi phí phục vụ chung của phân xưởng là chi phí sản xuất chung."],
        ["Doanh nghiệp vay ngắn hạn ngân hàng 50 triệu đồng để trả trực tiếp nợ người bán. Nghiệp vụ này có ảnh hưởng gì?",["Làm thay đổi tổng tài sản và tổng nguồn vốn","Làm thay đổi cơ cấu nguồn vốn, tổng nguồn vốn không đổi","Làm tài sản và nguồn vốn cùng tăng 50 triệu đồng","Làm tài sản và nguồn vốn cùng giảm 50 triệu đồng"],1,"Khoản vay tăng 50 triệu và khoản phải trả người bán giảm 50 triệu. Hai thay đổi bù nhau trong nguồn vốn."],
        ["Định khoản giản đơn liên quan đến bao nhiêu tài khoản trong cùng một nghiệp vụ kinh tế?",["Hai tài khoản","Ít nhất hai tài khoản","Ba tài khoản","Ít nhất ba tài khoản"],0,"Định khoản giản đơn có đúng một tài khoản ghi Nợ và một tài khoản ghi Có, tổng cộng hai tài khoản."],
        ["Đối tượng kế toán nào sau đây thuộc nhóm tài sản ngắn hạn?",["Phải trả cho người bán","Vốn đầu tư của chủ sở hữu","Tài sản cố định hữu hình","Tiền gửi ngân hàng"],3,"Tiền gửi ngân hàng thông thường có thể sử dụng ngay và được trình bày trong nhóm tiền của tài sản ngắn hạn."]
      ], shortQuestions:[
        ["Doanh nghiệp rút tiền gửi ngân hàng 50.000.000 đồng, trong đó nhập quỹ tiền mặt 20.000.000 đồng và dùng số còn lại để trả nợ người bán M. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 111: 20.000.000 đồng.\nNợ TK 331: 30.000.000 đồng.\nCó TK 112: 50.000.000 đồng.","Số trả người bán là 50.000.000 − 20.000.000 = 30.000.000 đồng. Tổng phát sinh Nợ bằng tổng phát sinh Có."],
        ["Doanh nghiệp vay ngắn hạn ngân hàng 200.000.000 đồng để trả nợ người bán. Hãy định khoản trên sổ doanh nghiệp.","Nếu ngân hàng giải ngân trực tiếp cho người bán: Nợ TK 331 / Có TK 341, cùng 200.000.000 đồng.","Nếu tiền vay vào tài khoản doanh nghiệp trước, ghi Nợ TK 112 / Có TK 341 khi nhận tiền, rồi Nợ TK 331 / Có TK 112 khi chuyển trả người bán."],
        ["Doanh nghiệp rút tiền gửi ngân hàng 60.000.000 đồng, dùng 20.000.000 đồng để nộp thuế đã ghi nhận phải nộp, còn lại nhập quỹ tiền mặt. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 333: 20.000.000 đồng.\nNợ TK 111: 40.000.000 đồng.\nCó TK 112: 60.000.000 đồng.","Nợ thuế giảm 20.000.000 đồng. Tiền mặt tăng 40.000.000 đồng và tiền gửi giảm 60.000.000 đồng."],
        ["Doanh nghiệp chuyển khoản ứng lương đợt 1 cho người lao động 60.000.000 đồng. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 334: 60.000.000 đồng. Có TK 112: 60.000.000 đồng.","Khoản ứng lương được theo dõi bên Nợ TK 334 để đối trừ khi thanh toán lương. Tiền gửi ngân hàng giảm bên Có TK 112."],
        ["Doanh nghiệp chuyển khoản ứng trước 50.000.000 đồng cho người bán X để mua hàng. Hãy định khoản trên sổ doanh nghiệp.","Nợ TK 331: 50.000.000 đồng. Có TK 112: 50.000.000 đồng.","Ghi theo từng người bán để theo dõi quyền nhận hàng hoặc thu hồi khoản ứng trước. Tiền gửi ngân hàng giảm."],
        ["Doanh nghiệp nhập kho nguyên liệu mua bằng khoản vay ngắn hạn ngân hàng, giá chưa thuế GTGT là 100.000.000 đồng, thuế suất 10%. Doanh nghiệp tính thuế GTGT theo phương pháp trực tiếp. Hãy định khoản trên sổ doanh nghiệp.","Nếu ngân hàng giải ngân trực tiếp cho nhà cung cấp: Nợ TK 152 / Có TK 341, cùng 110.000.000 đồng.","Giá nguyên liệu gồm thuế GTGT đầu vào không được khấu trừ: 100.000.000 × 1,10 = 110.000.000 đồng. Nếu tiền vay vào tài khoản doanh nghiệp trước và doanh nghiệp thanh toán ngay, ghi Nợ TK 112 / Có TK 341 khi nhận tiền, rồi Nợ TK 152 / Có TK 112 khi mua."]
      ], essayQuestions:[
        ["Tại doanh nghiệp XYZ, nguyên liệu A tồn đầu tháng 1/N là 600 kg, đơn giá 2.000/kg. Ngày 01 nhập kho 400 kg, đơn giá 2.100/kg; ngày 03 xuất 500 kg cho sản xuất; ngày 10 nhập 1.000 kg, đơn giá 2.200/kg; ngày 15 xuất 200 kg cho sản xuất. Đơn vị tiền: nghìn đồng.\nTính trị giá từng lần xuất, tổng trị giá xuất tháng 1/N và trị giá tồn cuối kỳ theo FIFO và bình quân cả kỳ dự trữ.","FIFO: xuất ngày 03 là 1.000.000, ngày 15 là 410.000; tổng xuất 1.410.000, tồn cuối kỳ 2.830.000.\nBình quân cả kỳ dự trữ: xuất ngày 03 là 1.060.000, ngày 15 là 424.000; tổng xuất 1.484.000, tồn cuối kỳ 2.756.000.\nCác số tiền tính bằng nghìn đồng.","Tổng có thể sử dụng là 600 + 400 + 1.000 = 2.000 kg, trị giá 600 × 2.000 + 400 × 2.100 + 1.000 × 2.200 = 4.240.000. Tổng xuất 700 kg, còn 1.300 kg.\nFIFO: ngày 03 xuất 500 kg từ lô đầu kỳ. Ngày 15 xuất 100 kg còn lại từ lô đầu kỳ và 100 kg từ lô ngày 01, trị giá 100 × 2.000 + 100 × 2.100 = 410.000. Tồn cuối kỳ gồm 300 kg đơn giá 2.100 và 1.000 kg đơn giá 2.200, trị giá 2.830.000.\nBình quân cả kỳ dự trữ: đơn giá chung = 4.240.000 ÷ 2.000 = 2.120/kg. Hai lần xuất lần lượt là 500 × 2.120 và 200 × 2.120. Tồn cuối kỳ = 1.300 × 2.120 = 2.756.000."]
      ]},
      {title:"Đề kiểm tra (Đề 1)", quizQuestions:[
        ["Cơ sở dồn tích yêu cầu điều gì?", ["Phải ghi nhận các khoản thực thu", "Phải ghi nhận các khoản thực chi", "Phải ghi nhận các khoản như bán hàng chưa thu được tiền và mua hàng chưa trả tiền", "Không ghi nhận các khoản như bán hàng chưa thu được tiền và mua hàng chưa trả tiền"], 2, "Dồn tích ghi nhận giao dịch khi phát sinh và đủ điều kiện, kể cả bán chịu và mua chịu."],
        ["Để xác định đúng kết quả kinh doanh, kế toán phải tuân thủ nguyên tắc nào?", ["Thận trọng", "Trọng yếu", "Nhất quán", "Phù hợp"], 3, "Nguyên tắc phù hợp ghép doanh thu với chi phí tạo ra doanh thu đó, giúp tính kết quả đúng kỳ."],
        ["Đối tượng nào sau đây là đối tượng của kế toán trong doanh nghiệp?", ["Khoản tiền kế toán trưởng cho nhân viên vay", "Xe máy của nhân viên đang gửi trong bãi xe của doanh nghiệp", "Nhà văn phòng mà doanh nghiệp đang cho thuê", "Ô tô riêng của giám đốc mua để đi lại"], 2, "Nhà văn phòng do doanh nghiệp kiểm soát và cho thuê là nguồn lực của doanh nghiệp. Tài sản riêng của nhân viên hoặc giám đốc không thuộc đối tượng của doanh nghiệp."],
        ["Thuế giá trị gia tăng đầu vào được khấu trừ thuộc nhóm nào?", ["Nợ phải trả", "Vốn chủ sở hữu", "Các khoản phải thu", "Các khoản đầu tư tài chính"], 2, "Thuế GTGT đầu vào được khấu trừ là khoản được bù trừ hoặc có thể được hoàn nếu đáp ứng điều kiện; đề xếp vào các khoản phải thu."],
        ["Công cụ, dụng cụ thuộc nhóm nào?", ["Hàng tồn kho", "Tiền và tương đương tiền", "Các khoản phải thu", "Các khoản đầu tư tài chính"], 0, "Công cụ, dụng cụ còn trong kho thuộc hàng tồn kho. Khi xuất dùng, tùy trường hợp sẽ ghi chi phí hoặc theo dõi phân bổ."],
        ["Mua tài sản cố định hữu hình đưa vào sử dụng. Giá mua chưa thuế GTGT 10% là 50.000.000 đồng, chi phí vận chuyển chưa thuế GTGT 5% là 1.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp khấu trừ. Nguyên giá là bao nhiêu?", ["51.000.000 đồng", "55.000.000 đồng", "56.000.000 đồng", "50.000.000 đồng"], 0, "Thuế GTGT được khấu trừ tính riêng. Nguyên giá = 50.000.000 + 1.000.000 = 51.000.000 đồng."],
        ["Mua nguyên vật liệu nhập kho, đã thanh toán bằng chuyển khoản 77.000.000 đồng, gồm thuế GTGT 10%. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Kế toán ghi bên Nợ tài khoản nào, số tiền bao nhiêu?", ["TK 112: 70.000.000 đồng", "TK 112: 77.000.000 đồng", "TK 152: 70.000.000 đồng", "TK 152: 77.000.000 đồng"], 3, "Doanh nghiệp áp dụng phương pháp trực tiếp theo đề, nên giá nhập kho gồm thuế. Ghi Nợ TK 152: 77.000.000 đồng và Có TK 112 cùng số tiền."],
        ["Hàng hóa mua đi đường tháng trước về nhập kho, trị giá chưa thuế GTGT 10% là 25.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Kế toán ghi bên Có tài khoản nào, số tiền bao nhiêu?", ["TK 156: 27.500.000 đồng", "TK 156: 25.000.000 đồng", "TK 151: 27.500.000 đồng", "TK 151: 25.000.000 đồng"], 2, "Khi hàng về kho, ghi Nợ TK 156 và Có TK 151. Thuế đầu vào không được khấu trừ, nên số tiền ghi Có TK 151 là 25.000.000 × 1,10 = 27.500.000 đồng."],
        ["Chi tiền mặt trả lương cho người lao động 100.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 3, "Chi trả khoản lương đã ghi nhận phải trả làm giảm tiền mặt và giảm nợ phải trả, tương ứng loại 4."],
        ["Nguyên tắc ghi chép trên tài khoản nguồn vốn là gì?", ["Số phát sinh tăng trong kỳ và số dư cuối kỳ ghi Nợ", "Số phát sinh tăng trong kỳ và số dư đầu kỳ ghi Có", "Số phát sinh giảm trong kỳ và số dư cuối kỳ ghi Nợ", "Số phát sinh giảm trong kỳ và số dư cuối kỳ ghi Có"], 1, "Tài khoản nguồn vốn thường tăng bên Có, giảm bên Nợ. Số dư đầu kỳ thông thường ghi bên Có."],
        ["Vay ngắn hạn ngân hàng 150.000.000 đồng về nhập quỹ tiền mặt. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền mặt và nợ vay cùng tăng 150.000.000 đồng, tương ứng loại 3."],
        ["Nhận vốn góp liên doanh bằng tiền mặt 300.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền mặt tăng 300.000.000 đồng và vốn góp cũng tăng 300.000.000 đồng, tương ứng loại 3."],
        ["Khách hàng chuyển khoản ứng trước 50.000.000 đồng cho đơn hàng mới, không dùng để thanh toán khoản phải thu đã ghi nhận. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền gửi ngân hàng và nghĩa vụ với khách hàng cùng tăng nên thuộc loại 3. Ghi Nợ TK 112 và Có TK 131 theo chi tiết khách hàng ứng trước."],
        ["Doanh nghiệp chuyển khoản ứng trước 150.000.000 đồng cho người bán để mua hàng, không dùng để trả khoản nợ đã ghi nhận. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 0, "Tiền gửi ngân hàng giảm, khoản trả trước cho người bán tăng. Đây là hai tài sản biến động ngược chiều, thuộc loại 1. Ghi Nợ TK 331 theo chi tiết người bán và Có TK 112."],
        ["Bổ sung vốn chủ sở hữu từ nguồn vốn đầu tư xây dựng cơ bản. Kế toán ghi nhận:", ["Nợ TK 411 / Có TK 421", "Nợ TK 411 / Có TK 414", "Nợ TK 414 / Có TK 411", "Nợ TK 441 / Có TK 411"], 3, "Theo hệ thống tài khoản trong tài liệu, ghi Nợ TK 441 để giảm nguồn vốn đầu tư xây dựng cơ bản, Có TK 411 để tăng vốn của chủ sở hữu."],
        ["Danh sách nào gồm đủ các phương pháp tính giá hàng xuất kho theo phạm vi của đề, kể cả kỹ thuật giá bán lẻ khi phù hợp?", ["Nhập trước, xuất trước; kỹ thuật giá bán lẻ; bình quân gia quyền", "Nhập trước, xuất trước; kỹ thuật giá bán lẻ; bình quân gia quyền; thực tế đích danh", "Nhập trước, xuất trước; bình quân gia quyền; thực tế đích danh", "Nhập sau, xuất trước; bình quân gia quyền; thực tế đích danh"], 1, "Danh sách gồm FIFO, bình quân gia quyền, thực tế đích danh và phương pháp giá bán lẻ dùng khi điều kiện bán lẻ phù hợp. Nếu chỉ hỏi ba phương pháp thông dụng không gồm giá bán lẻ, phạm vi sẽ tương ứng với phương án C."],
        ["Vật liệu tồn đầu tháng 1 là 1.000 kg, đơn giá 10. Ngày 5/1 nhập kho 300 kg, đơn giá 12. Ngày 20/1 xuất kho 500 kg. Theo FIFO, tổng giá trị vật liệu xuất ngày 20/1 là bao nhiêu?", ["5.300", "5.200", "5.000", "5.100"], 2, "FIFO lấy từ tồn đầu kỳ trước. 500 kg × 10 = 5.000."],
        ["Công ty mua một tài sản cố định hữu hình giá chưa thuế GTGT 10% là 425 triệu đồng. Lệ phí trước bạ là 5 triệu đồng, chi phí chạy thử là 2 triệu đồng đã gồm thuế GTGT 10%. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Nguyên giá là bao nhiêu?", ["467,5 triệu đồng", "432,2 triệu đồng", "432 triệu đồng", "474,5 triệu đồng"], 3, "Giá mua gồm thuế = 425 × 1,10 = 467,5 triệu đồng. Cộng 5 triệu lệ phí và 2 triệu chạy thử được 474,5 triệu đồng."],
        ["Mua một lô vật liệu giá chưa thuế GTGT là 100.000.000 đồng, thuế suất 10%. Chiết khấu thương mại 5% trên giá chưa thuế, chi phí vận chuyển nhập kho 2.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp khấu trừ. Tổng giá nhập kho là bao nhiêu?", ["107.000.000 đồng", "97.000.000 đồng", "102.000.000 đồng", "95.000.000 đồng"], 1, "Chiết khấu 5% làm giá mua giảm còn 95 triệu. Cộng 2 triệu vận chuyển và tách thuế được khấu trừ, giá nhập kho là 97 triệu đồng."],
        ["Mua một lô vật liệu giá chưa thuế GTGT là 100.000.000 đồng, thuế suất 10%. Chiết khấu thương mại 5% trên giá chưa thuế và được trừ trước khi tính thuế GTGT. Chi phí vận chuyển nhập kho là 2.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Tổng giá nhập kho là bao nhiêu?", ["107.000.000 đồng", "97.000.000 đồng", "102.000.000 đồng", "106.500.000 đồng"], 3, "Giá sau chiết khấu là 95 triệu. Tính thuế trên mức đó được 9,5 triệu. Giá nhập kho = 95 + 9,5 + 2 = 106,5 triệu đồng."]
      ], essayQuestions:[
        ["Doanh nghiệp hạch toán hàng tồn kho theo phương pháp kê khai thường xuyên. Tồn đầu tháng 4/N: 500 kg nguyên vật liệu, đơn giá 20.000 đồng/kg.\n03/4: nhập 400 kg × 22.000 đồng/kg.\n06/4: nhập 100 kg × 24.000 đồng/kg.\n10/4: xuất 600 kg.\n14/4: nhập 100 kg × 20.000 đồng/kg.\n18/4: nhập 200 kg × 26.000 đồng/kg.\n22/4: xuất 500 kg.\n26/4: nhập 200 kg × 24.000 đồng/kg.\nTính trị giá từng lần xuất, tổng trị giá xuất trong tháng và trị giá tồn cuối tháng theo FIFO và bình quân sau mỗi lần nhập.", "FIFO: xuất ngày 10/4 là 12.200.000 đồng, ngày 22/4 là 11.000.000 đồng. Tổng xuất 23.200.000 đồng. Tồn cuối tháng 400 kg, trị giá 10.000.000 đồng.\nBình quân sau mỗi lần nhập: xuất ngày 10/4 là 12.720.000 đồng, ngày 22/4 là 11.200.000 đồng. Tổng xuất 23.920.000 đồng. Tồn cuối tháng 400 kg, trị giá 9.280.000 đồng.", "FIFO\n• Ngày 10/4: xuất hết 500 kg tồn đầu kỳ và 100 kg của lô 03/4. Trị giá = 500 × 20.000 + 100 × 22.000 = 12.200.000 đồng.\n• Ngày 22/4: lần lượt xuất 300 kg của lô 03/4, 100 kg của lô 06/4 và 100 kg của lô 14/4. Trị giá = 300 × 22.000 + 100 × 24.000 + 100 × 20.000 = 11.000.000 đồng.\n• Cuối kỳ còn 200 kg của lô 18/4 và 200 kg của lô 26/4. Trị giá = 200 × 26.000 + 200 × 24.000 = 10.000.000 đồng.\nBình quân sau mỗi lần nhập\n• Sau 03/4: tồn 900 kg trị giá 18.800.000 đồng, đơn giá ≈ 20.888,89 đồng/kg. Sau 06/4: tồn 1.000 kg trị giá 21.200.000 đồng, đơn giá 21.200 đồng/kg. Xuất 10/4: 600 × 21.200 = 12.720.000 đồng, còn 400 kg trị giá 8.480.000 đồng.\n• Sau 14/4: tồn 500 kg trị giá 10.480.000 đồng, đơn giá 20.960 đồng/kg. Sau 18/4: tồn 700 kg trị giá 15.680.000 đồng, đơn giá 22.400 đồng/kg. Xuất 22/4: 500 × 22.400 = 11.200.000 đồng, còn 200 kg trị giá 4.480.000 đồng.\n• Sau 26/4: tồn 400 kg, trị giá 4.480.000 + 200 × 24.000 = 9.280.000 đồng, đơn giá 23.200 đồng/kg.\nKiểm tra: tổng trị giá tồn đầu kỳ và nhập trong tháng là 33.200.000 đồng, bằng tổng trị giá xuất cộng tồn cuối kỳ theo cả hai phương pháp."],
        ["Doanh nghiệp hạch toán hàng tồn kho theo phương pháp kê khai thường xuyên và tính thuế GTGT theo phương pháp trực tiếp. Định khoản các nghiệp vụ tháng 8/N sau đây. Đơn vị tính: nghìn đồng.\n1. Chủ sở hữu bổ sung vốn kinh doanh bằng một lô công cụ, dụng cụ trị giá 220.000.\n2. Nhận vốn góp liên doanh bằng một lô đất trị giá 700.000.\n3. Vay ngân hàng và nhận tiền mặt 450.000.\n4. Khách hàng ứng trước tiền mua hàng bằng tiền mặt 310.000.\n5. Chuyển khoản 130.000 từ quỹ đầu tư phát triển cho nhân viên học cao học.", "1. Nợ TK 153 / Có TK 411: 220.000.\n2. Nợ TK 213 (chi tiết quyền sử dụng đất) / Có TK 411: 700.000, nếu đáp ứng điều kiện ghi nhận là TSCĐ vô hình.\n3. Nợ TK 111 / Có TK 341: 450.000.\n4. Nợ TK 111 / Có TK 131: 310.000, chi tiết khách hàng ứng trước.\n5. Theo giả định bài tập cho phép ghi giảm quỹ trực tiếp: Nợ TK 414 / Có TK 112: 130.000.", "1. Doanh nghiệp nhận công cụ, dụng cụ làm tăng TK 153 và tăng vốn góp.\n2. Doanh nghiệp nhận góp vốn ghi tăng quyền sử dụng đất và vốn góp nếu quyền sử dụng đất đủ điều kiện ghi nhận là TSCĐ vô hình.\n3. Nhận tiền vay làm tăng tiền mặt và tăng nợ vay.\n4. Tiền mặt tăng. Khoản khách hàng ứng trước theo dõi bên Có TK 131 theo từng khách hàng. Doanh thu được ghi nhận khi đủ điều kiện.\n5. Chuyển khoản làm giảm tiền gửi ngân hàng. Bút toán Nợ TK 414 dựa trên giả định đề đã cho phép chi trực tiếp từ quỹ. Trong thực tế, cần xem quyết định sử dụng quỹ và chế độ kế toán áp dụng để xác định tài khoản ghi Nợ."]
      ]},
      {title:"Đề ôn tập (1)",
        quizQuestions:[
          ["Khách hàng ứng trước tiền mua hàng cho doanh nghiệp bằng tiền mặt. Kế toán ghi nhận thế nào?", ["Nợ TK 111 / Có TK 131", "Nợ TK 141 / Có TK 112", "Nợ TK 111 / Có TK 331", "Nợ TK 131 / Có TK 111"], 0, "Tiền mặt tăng. Khoản ứng trước theo dõi bên Có TK 131 chi tiết khách hàng."],
          ["Nhận vốn góp liên doanh bằng tiền gửi ngân hàng 600.000.000 đồng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền gửi ngân hàng và vốn chủ sở hữu cùng tăng."],
          ["Doanh nghiệp mua 1.000 kg vật liệu với giá hóa đơn 121.000.000 đồng đã gồm thuế GTGT 10%. Chi phí vận chuyển, bốc dỡ chưa thuế là 2.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp khấu trừ. Tổng giá nhập kho là bao nhiêu?", ["121.000.000 đồng", "124.000.000 đồng", "110.000.000 đồng", "112.000.000 đồng"], 3, "Giá mua chưa thuế = 121.000.000 ÷ 1,10 = 110.000.000 đồng. Cộng chi phí vận chuyển và bốc dỡ được 112.000.000 đồng."],
          ["Chi phí sản xuất dở dang đầu kỳ bằng 0, cuối kỳ 50.000. Chi phí nguyên vật liệu trực tiếp 250.000, nhân công trực tiếp 125.000, sản xuất chung 42.000 và bán hàng 158.000. Tổng giá thành sản xuất hoàn thành là bao nhiêu?", ["525.000", "376.000", "417.000", "367.000"], 3, "Giá thành sản xuất = 0 + 250.000 + 125.000 + 42.000 − 50.000 = 367.000. Chi phí bán hàng không tính vào giá thành sản xuất."],
          ["Doanh nghiệp mua TSCĐ hữu hình và thanh toán bằng tiền gửi ngân hàng. Bút toán phản ánh nguyên giá và khoản tiền chi là gì, khi không có thuế GTGT đầu vào tách riêng?", ["Nợ TK 211 / Có TK 112", "Nợ TK 211 / Có TK 214", "Nợ TK 214 / Có TK 121", "Nợ TK 214 / Có TK 112"], 0, "TSCĐ hữu hình tăng bên Nợ TK 211, tiền gửi giảm bên Có TK 112."],
          ["Doanh nghiệp tính thuế GTGT theo phương pháp trực tiếp. Giá mua TSCĐ chưa thuế là 325 triệu đồng, thuế suất 10%, lệ phí trước bạ 5 triệu đồng và chi phí chạy thử đã gồm thuế là 2 triệu đồng. Nguyên giá là bao nhiêu?", ["367,5 triệu đồng", "332,2 triệu đồng", "332 triệu đồng", "364,5 triệu đồng"], 3, "Nguyên giá = 325 × 1,10 + 5 + 2 = 364,5 triệu đồng. Chi phí chạy thử đã gồm thuế nên chỉ cộng một lần."],
          ["Tài khoản phân tích chi tiết thông thường có gì giống tài khoản tổng hợp của cùng đối tượng?", ["Kết cấu", "Cơ cấu", "Số dư", "Số phát sinh"], 0, "Các tài khoản chi tiết của cùng đối tượng thường có kết cấu ghi tăng, giảm như tài khoản tổng hợp. Số dư hay phát sinh của từng tài khoản chi tiết chỉ là một phần của tổng số."],
          ["Doanh nghiệp ứng trước 15.000.000 đồng bằng tiền mặt cho người bán để mua hàng mới. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 0, "Tiền mặt giảm, khoản trả trước cho người bán tăng. Hai khoản tài sản biến động ngược chiều."],
          ["Tạm ứng cho nhân viên thu mua đi công tác bằng tiền gửi ngân hàng. Kế toán ghi nhận thế nào?", ["Nợ TK 136 / Có TK 112", "Nợ TK 138 / Có TK 112", "Nợ TK 141 / Có TK 112", "Nợ TK 112 / Có TK 141"], 2, "Khoản tạm ứng tăng bên Nợ TK 141 và tiền gửi giảm bên Có TK 112."],
          ["Theo hệ thống tài khoản dùng trong đề, bổ sung nguồn vốn đầu tư xây dựng cơ bản từ vốn đầu tư của chủ sở hữu được ghi thế nào?", ["Nợ TK 411 / Có TK 421", "Nợ TK 411 / Có TK 441", "Nợ TK 414 / Có TK 411", "Nợ TK 441 / Có TK 411"], 1, "Theo chiều chuyển nguồn đề cho, ghi giảm TK 411 và tăng TK 441. Bút toán áp dụng theo hệ thống tài khoản của đề."],
          ["Vật liệu tồn đầu kỳ 1.000 kg, đơn giá 10. Ngày 5/1 nhập 300 kg, đơn giá 12. Ngày 20/1 xuất 600 kg. Trị giá xuất theo FIFO là bao nhiêu?", ["6.300", "6.200", "6.000", "6.100"], 2, "Cả 600 kg được lấy từ lô đầu kỳ. Giá xuất = 600 × 10 = 6.000."],
          ["Mua nguyên vật liệu giá chưa thuế GTGT 100.000.000 đồng, thuế suất 10%, chiết khấu thương mại 5% trên giá chưa thuế và chi phí vận chuyển nhập kho 1.000.000 đồng. Doanh nghiệp áp dụng phương pháp khấu trừ. Tổng giá nhập kho là bao nhiêu?", ["106.000.000 đồng", "96.000.000 đồng", "102.000.000 đồng", "95.000.000 đồng"], 1, "Giá nhập kho = 100.000.000 × (1 − 5%) + 1.000.000 = 96.000.000 đồng."],
          ["Tổng giá thành sản phẩm hoàn thành = chi phí sản xuất dở dang đầu kỳ + khoản nào − chi phí sản xuất dở dang cuối kỳ?", ["Chi phí sản xuất phát sinh trong kỳ", "Chỉ chi phí nguyên vật liệu", "Chỉ chi phí nhân công", "Chỉ chi phí sản xuất chung"], 0, "Phải cộng toàn bộ chi phí sản xuất phát sinh trong kỳ."],
          ["Mua nguyên vật liệu giá chưa thuế 100.000.000 đồng, thuế GTGT 10% tính trên giá sau chiết khấu thương mại 5%. Chi phí vận chuyển vào kho là 1.000.000 đồng. Doanh nghiệp tính thuế theo phương pháp trực tiếp. Tổng giá nhập kho là bao nhiêu?", ["106.000.000 đồng", "96.000.000 đồng", "102.000.000 đồng", "105.500.000 đồng"], 3, "Giá mua sau chiết khấu 95.000.000 đồng, thuế GTGT 9.500.000 đồng. Cộng vận chuyển 1.000.000 được 105.500.000 đồng. Phương án D trong ảnh là 106.500.000 đồng, đã sửa theo phép tính."],
          ["Danh sách nào đầy đủ nếu tính cả phương pháp giá bán lẻ khi điều kiện áp dụng phù hợp?", ["FIFO, giá bán lẻ, bình quân gia quyền", "FIFO, giá bán lẻ, bình quân gia quyền, thực tế đích danh", "FIFO, bình quân gia quyền, thực tế đích danh", "LIFO, bình quân gia quyền, thực tế đích danh"], 1, "B liệt kê đầy đủ theo phạm vi đã nêu. Nếu chỉ xét ba phương pháp thông dụng ngoài giá bán lẻ thì tương ứng phương án C."],
          ["Doanh nghiệp ứng trước tiền mặt cho người bán để mua hàng. Kế toán ghi nhận thế nào?", ["Nợ TK 131 / Có TK 111", "Nợ TK 141 / Có TK 111", "Nợ TK 331 / Có TK 111", "Nợ TK 111 / Có TK 331"], 2, "Ghi Nợ TK 331 chi tiết người bán nhận ứng trước, Có TK 111 để giảm tiền mặt."],
          ["Ngân hàng giải ngân khoản vay ngắn hạn 100.000.000 đồng để thanh toán trực tiếp nợ người bán. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 1, "Nợ người bán giảm, nợ vay tăng. Hai khoản nguồn vốn biến động ngược chiều."],
          ["Khách hàng ứng trước 5.000.000 đồng tiền mặt để mua hàng. Nghiệp vụ thuộc quan hệ đối ứng loại nào?", ["Loại 1", "Loại 2", "Loại 3", "Loại 4"], 2, "Tiền mặt và nghĩa vụ với khách hàng cùng tăng."],
          ["Số dư của tài khoản cấp 1 bằng gì của các tài khoản cấp 2 trực thuộc, khi đối chiếu cùng bên hoặc theo số dư thuần nhất quán?", ["Tổng số dư", "Số phát sinh", "Chỉ tổng số dư Nợ", "Số phát sinh Nợ"], 0, "Tổng hợp số dư chi tiết cho ra số dư tài khoản tổng hợp theo cùng cách trình bày."],
          ["Theo chiều chuyển nguồn được viết trong đề, bổ sung lợi nhuận chưa phân phối từ vốn kinh doanh. Kế toán ghi nhận thế nào?", ["Nợ TK 421 / Có TK 411", "Nợ TK 411 / Có TK 421", "Nợ TK 222 / Có TK 411", "Nợ TK 411 / Có TK 222"], 1, "Nếu hiểu đúng thứ tự câu chữ thì vốn kinh doanh giảm và lợi nhuận chưa phân phối tăng. Nếu ý đề là bổ sung vốn kinh doanh từ lợi nhuận chưa phân phối thì làm ngược lại, chọn A. Việc giảm vốn thực tế cần có căn cứ phù hợp."]
        ],
        shortQuestions:[
          ["Câu gốc 21. Doanh nghiệp trả nợ nhà cung cấp 10.000.000 đồng bằng tiền gửi ngân hàng.", "Nợ TK 331 / Có TK 112: 10.000.000 đồng.", "Nợ phải trả người bán và tiền gửi ngân hàng cùng giảm."],
          ["Câu gốc 22. Chi tiền mặt thanh toán khoản lương 100.000.000 đồng đã ghi nhận phải trả.", "Nợ TK 334 / Có TK 111: 100.000.000 đồng.", "Giảm khoản phải trả người lao động và giảm tiền mặt."],
          ["Câu gốc 23. Hàng gửi đi bán không bán được, nhập lại kho hàng hóa 20.000.000 đồng. Doanh nghiệp áp dụng kê khai thường xuyên.", "Nợ TK 156 / Có TK 157: 20.000.000 đồng.", "Hàng hóa trong kho tăng, hàng gửi đi bán giảm."],
          ["Câu gốc 24. Chuyển khoản tạm ứng 10.000.000 đồng cho Phó Giám đốc đi công tác.", "Nợ TK 141 / Có TK 112: 10.000.000 đồng.", "Tăng khoản tạm ứng và giảm tiền gửi ngân hàng."],
          ["Câu gốc 25. Mua công cụ, dụng cụ nhập kho, giá chưa thuế 12.000.000 đồng, thuế GTGT 10%, đã chuyển khoản. Doanh nghiệp áp dụng kê khai thường xuyên và tính thuế GTGT trực tiếp.", "Nợ TK 153 / Có TK 112: 13.200.000 đồng.", "Giá nhập kho gồm thuế đầu vào không được khấu trừ: 12.000.000 × 1,10 = 13.200.000 đồng."],
          ["Câu gốc 26. Chủ sở hữu rút vốn 500.000.000 đồng bằng tiền gửi ngân hàng.", "Nợ TK 411 / Có TK 112: 500.000.000 đồng.", "Vốn góp của chủ sở hữu và tiền gửi ngân hàng cùng giảm khi doanh nghiệp hoàn trả phần vốn."]
        ],
        essayQuestions:[
          ["Câu gốc 27. Doanh nghiệp Z tính thuế GTGT theo phương pháp trực tiếp. Đơn vị tính: nghìn đồng.\nĐầu tháng 06/N: tiền mặt 25.000, tiền gửi ngân hàng 185.000, thành phẩm 315.000, nguyên vật liệu 50.000, phải trả người bán 57.000, phải thu khách hàng 80.000, vay ngắn hạn 20.000, phải trả người lao động 70.000, thuế và các khoản phải nộp Nhà nước 5.000, vốn kinh doanh 1.305.000, quỹ đầu tư phát triển 33.000, lợi nhuận chưa phân phối 90.000, công cụ dụng cụ 125.000, TSCĐ hữu hình 900.000, hao mòn TSCĐ hữu hình 100.000.\nTrong tháng: (1) Rút tiền gửi nhập quỹ 20.000. (2) Chuyển khoản trả toàn bộ lương còn nợ tháng trước. (3) Chuyển khoản trả người bán 20.000. (4) Chi tiền mặt nộp thuế 5.000. (5) Bổ sung vốn đầu tư của chủ sở hữu từ lợi nhuận chưa phân phối 50.000. (6) Chuyển khoản trả hết vay ngắn hạn còn nợ tháng trước. (7) Mua nguyên vật liệu nhập kho chưa thanh toán, giá đã gồm thuế GTGT 10% là 275.000.\n27.1. Viết phương trình kế toán đầu tháng và sau mỗi nghiệp vụ.\n27.2. Định khoản các nghiệp vụ phát sinh.", "Đầu tháng: 1.580.000 = 152.000 + 1.428.000. Cuối tháng: 1.740.000 = 312.000 + 1.428.000.\nBút toán theo thứ tự: (1) Nợ 111/Có 112: 20.000. (2) Nợ 334/Có 112: 70.000. (3) Nợ 331/Có 112: 20.000. (4) Nợ 333/Có 111: 5.000. (5) Nợ 421/Có 411: 50.000. (6) Nợ 341/Có 112: 20.000. (7) Nợ 152/Có 331: 275.000.", "Đơn vị tính: nghìn đồng. Viết theo thứ tự Tài sản = Nợ phải trả + Vốn chủ sở hữu.\nĐầu tháng: tài sản = 25.000 + 185.000 + 315.000 + 50.000 + 80.000 + 125.000 + 900.000 − 100.000 = 1.580.000. Nợ phải trả = 57.000 + 20.000 + 70.000 + 5.000 = 152.000. Vốn chủ sở hữu = 1.305.000 + 33.000 + 90.000 = 1.428.000.\n(1) Tiền mặt tăng và tiền gửi giảm 20.000: 1.580.000 = 152.000 + 1.428.000.\n(2) Tiền gửi và nợ lương cùng giảm 70.000: 1.510.000 = 82.000 + 1.428.000.\n(3) Tiền gửi và nợ nhà cung cấp cùng giảm 20.000: 1.490.000 = 62.000 + 1.428.000.\n(4) Tiền mặt và thuế phải nộp cùng giảm 5.000: 1.485.000 = 57.000 + 1.428.000.\n(5) Vốn góp tăng và lợi nhuận chưa phân phối giảm 50.000: 1.485.000 = 57.000 + 1.428.000.\n(6) Tiền gửi và nợ vay cùng giảm 20.000: 1.465.000 = 37.000 + 1.428.000.\n(7) Tính cả thuế vào giá nhập kho. Nguyên vật liệu và phải trả người bán cùng tăng 275.000: 1.740.000 = 312.000 + 1.428.000."]
        ]
      }
    ]},
    {id:'kinh-te-vi-mo', title:'Căn Bản Kinh Tế Vĩ Mô', exams:[
      {title:'Tổng quan kinh tế vĩ mô và sản lượng cân bằng',
        quizQuestions:[
          ["Chỉ tiêu nào phản ánh sự thay đổi sản lượng sản xuất của quốc gia mà loại trừ ảnh hưởng của biến động giá?", ["GDP danh nghĩa", "GNP danh nghĩa", "GDP thực tế", "Cả A và C"], 2, "GDP thực tế định giá sản lượng theo giá năm gốc."],
          ["Đường giới hạn khả năng sản xuất (PPF) phản ánh điều gì?", ["Khả năng tiêu dùng của cá nhân", "Phương án sản xuất khi nguồn lực vô hạn", "Các kết hợp sản lượng tối đa có thể đạt với nguồn lực và công nghệ hiện có", "Tất cả đều sai"], 2, "Các điểm trên PPF thể hiện những kết hợp sản lượng khả thi và hiệu quả về mặt sản xuất."],
          ["Ngân hàng trung ương dùng công cụ nào để kiểm soát cung tiền?", ["Nghiệp vụ thị trường mở", "Tỷ lệ dự trữ bắt buộc", "Lãi suất chiết khấu", "Tất cả đều đúng"], 3, "Cả ba công cụ đều có thể ảnh hưởng đến dự trữ, tín dụng và cung tiền."],
          ["Khoa học công nghệ phát triển có thể thúc đẩy điều gì trong dài hạn?", ["Tăng trưởng kinh tế", "Suy thoái kinh tế", "Lạm phát gia tăng", "Thất nghiệp gia tăng"], 0, "Công nghệ tốt hơn có thể tăng năng suất và sản lượng tiềm năng."],
          ["Tại sao không cộng riêng giá trị hàng hóa trung gian khi tính GDP theo hàng hóa cuối cùng?", ["Giá trị đã nằm trong giá hàng hóa cuối cùng", "Để phản ánh sai GDP", "Cộng riêng sẽ bị tính trùng", "A và C đúng"], 3, "Giá trị đầu vào đã được tính trong hàng hóa cuối cùng nên cộng lần nữa sẽ làm GDP bị tính trùng."],
          ["Kinh tế học nghiên cứu điều gì?", ["Lựa chọn trong điều kiện khan hiếm", "Chỉ việc sử dụng hết nguồn lực", "Nguồn lực vô hạn", "Chỉ việc hoạch định chính sách"], 0, "Kinh tế học nghiên cứu cách lựa chọn và phân bổ nguồn lực khan hiếm."],
          ["Yếu tố nào có thể góp phần tạo nên chu kỳ kinh doanh?", ["Cú sốc năng suất", "Khủng hoảng tài chính", "Thay đổi chính sách tiền tệ", "Tất cả đều đúng"], 3, "Cả ba có thể làm sản lượng hoặc việc làm dao động."],
          ["Nhóm nào có thể thuộc thất nghiệp tạm thời khi đang chủ động tìm việc và sẵn sàng làm việc?", ["Sinh viên mới ra trường", "Người tự nguyện nghỉ việc và đang tìm việc mới", "Người chuyển việc để tìm cơ hội mới", "Tất cả đều đúng"], 3, "Thất nghiệp tạm thời phát sinh trong quá trình tìm và ghép nối việc làm."],
          ["Trong cách phân nhóm tiền từ M0 đến M3 theo thanh khoản giảm dần của các cấu phần bổ sung, nhóm nào rộng nhất và chứa các tài sản kém thanh khoản nhất?", ["M0", "M1", "M2", "M3"], 3, "Các nhóm tiền lồng nhau. M3 là nhóm rộng nhất trong các lựa chọn và bổ sung các tài sản kém thanh khoản hơn."],
          ["Thu nhập từ lao động của người nước ngoài làm việc lâu dài tại Việt Nam được tính vào GDP của đâu khi lao động đó tạo ra sản lượng tại Việt Nam?", ["Không tính vào GDP", "Việt Nam", "Làm giảm GDP Việt Nam", "Chỉ tính vào GDP nước ngoài"], 1, "GDP được xác định theo nơi sản xuất, không theo quốc tịch người lao động."],
          ["Chi tiêu quá mức của khu vực tư nhân hoặc Chính phủ có thể gây ra loại lạm phát nào?", ["Lạm phát do cầu kéo", "Lạm phát chi phí đẩy", "A và B đều đúng", "A và B đều sai"], 0, "Chi tiêu tăng làm tổng cầu tăng và có thể gây áp lực lên mức giá."],
          ["Nếu giảm chi tiêu Chính phủ, điều gì xảy ra với đường IS?", ["Dịch sang phải", "Dịch sang trái", "Không thay đổi", "Di chuyển dọc đường IS"], 1, "Chi tiêu tự định giảm khiến sản lượng cân bằng thấp hơn tại mỗi mức lãi suất."],
          ["Kinh tế học vĩ mô nghiên cứu những vấn đề gì?", ["Lạm phát và thất nghiệp", "Chỉ số giá và xuất nhập khẩu", "Chính sách ổn định kinh tế", "Tất cả đều đúng"], 3, "Đây đều là các vấn đề của nền kinh tế ở cấp tổng thể."],
          ["MPC = 0,75 và thuế suất t = 0,2. Trong mô hình giản đơn không có nhập khẩu và đầu tư không phụ thuộc sản lượng, nếu đầu tư giảm 100 thì sản lượng thay đổi thế nào?", ["Tăng 250", "Giảm 250", "Tăng 4", "Giảm 4"], 1, "Số nhân = 1 ÷ [1 − 0,75 × (1 − 0,2)] = 2,5. Thay đổi sản lượng = −100 × 2,5 = −250."],
          ["Với C = 100 + 0,8Yd, nếu thu nhập khả dụng tăng 100 thì tiêu dùng thay đổi thế nào?", ["Tăng 80", "Tăng 180", "Không đổi", "Giảm nhưng chưa xác định mức giảm"], 0, "Phần tiêu dùng tự định không đổi. ΔC = 0,8 × 100 = 80."],
          ["Biện pháp nào ngân hàng trung ương không dùng để tăng cung tiền trong mô hình chuẩn?", ["Giảm tỷ lệ dự trữ bắt buộc", "Tăng lãi suất chiết khấu", "Mua trái phiếu Chính phủ", "Giảm lãi suất chiết khấu"], 1, "Tăng lãi suất chiết khấu làm ngân hàng thương mại tốn thêm chi phí khi vay từ ngân hàng trung ương."],
          ["Hàng hóa trung gian và hàng hóa cuối cùng khác nhau ở điểm nào?", ["Đặc điểm hàng hóa", "Công nghệ sản xuất", "Mục đích sử dụng", "Tất cả đều đúng"], 2, "Một hàng hóa có thể là đầu vào trung gian hoặc hàng cuối cùng tùy cách sử dụng."],
          ["Tại điểm tiêu dùng vừa đủ, quan hệ giữa thu nhập khả dụng Yd, tiêu dùng C và tiết kiệm S là gì?", ["Yd = C và S = 0", "Yd < C", "C = 0", "Tất cả đều đúng"], 0, "Hộ gia đình dùng toàn bộ thu nhập khả dụng để tiêu dùng, nên S = Yd − C = 0. Phương án A đã được sửa từ Yd = S trong ảnh."],
          ["Chi phí sản xuất tăng kéo dài có thể gây ra điều gì?", ["Tăng trưởng kinh tế", "Lạm phát cầu kéo", "Lạm phát chi phí đẩy", "Không ý nào đúng"], 2, "Chi phí tăng làm tổng cung ngắn hạn giảm và có thể đẩy mức giá lên."],
          ["Khi năng lực sản xuất tăng nhờ nhiều vốn, lao động hoặc công nghệ tốt hơn, PPF thay đổi thế nào?", ["Dịch ra ngoài", "Dịch vào trong", "Không thay đổi", "Chưa xác định"], 0, "Với nguồn lực hoặc năng suất cao hơn, nền kinh tế có thể sản xuất nhiều hơn."]
        ],
        shortQuestions:[
          ["Câu gốc 21. Thất nghiệp dùng để chỉ mọi người không có việc làm. Đúng hay sai? Vì sao?", "Sai.", "Theo cách phân loại thông thường, người thất nghiệp không có việc, đang tìm việc và sẵn sàng làm việc. Người không có việc nhưng không tìm việc thường nằm ngoài lực lượng lao động."],
          ["Câu gốc 22. Dịch chuyển cơ cấu ngành nghề dẫn đến thất nghiệp ma sát. Đúng hay sai? Vì sao?", "Sai. Đây chủ yếu là thất nghiệp cơ cấu.", "Nhu cầu lao động thay đổi làm kỹ năng hoặc địa điểm của người lao động không còn phù hợp với việc làm. Thất nghiệp ma sát là thời gian tìm việc trong quá trình chuyển tiếp."],
          ["Câu gốc 23. Lạm phát 3%/năm được xếp vào mức nào?", "Lạm phát vừa phải.", "Theo cách phân loại nhập môn thường dùng, lạm phát một chữ số mỗi năm được xếp vào mức vừa phải."],
          ["Câu gốc 24. Lạm phát và thất nghiệp có mối quan hệ gì trong ngắn hạn?", "Có thể biến động ngược chiều theo đường Phillips ngắn hạn.", "Khi tổng cầu tăng, thất nghiệp có thể giảm và lạm phát tăng, nếu kỳ vọng lạm phát và các cú sốc cung giữ nguyên."],
          ["Câu gốc 25. Nếu S = −100 + 0,25Yd, hãy viết hàm tiêu dùng C.", "C = 100 + 0,75Yd.", "Từ Yd = C + S, suy ra C = Yd − (−100 + 0,25Yd)."],
          ["Câu gốc 26. Nêu mối quan hệ giữa lãi suất và tổng cầu (AD) trong ngắn hạn.", "Lãi suất tăng thường làm tổng cầu giảm, nếu các yếu tố khác giữ nguyên.", "Chi phí vay cao hơn thường làm giảm đầu tư và tiêu dùng nhạy với lãi suất. Ở mỗi mức giá, chi tiêu giảm làm đường AD dịch trái."]
        ],
        essayQuestions:[
          ["Câu gốc 27. Một nền kinh tế có các hàm sau, đơn vị nghìn tỷ đồng: S = −70 + 0,3Yd, I = 55 + 0,3Y, G = 141, T = 0,2Y, X = 225, IM = 0,3Y và Yp = 1.500.\na) Xác định MPC, MPI, MPM và viết hàm tổng chi tiêu theo Y.\nb) Xác định sản lượng cân bằng.\nc) Xác định tình trạng ngân sách và cán cân thương mại tại mức cân bằng.\nd) Chính phủ cần thay đổi chi tiêu bao nhiêu để đạt sản lượng tiềm năng Yp?", "a) MPC = 0,7, MPI = 0,3, MPM = 0,3. Tổng chi tiêu = 491 + 0,56Y.\nb) Sản lượng cân bằng ≈ 1.115,91 nghìn tỷ đồng.\nc) Ngân sách thặng dư ≈ 82,18 nghìn tỷ đồng. Cán cân thương mại thâm hụt ≈ 109,77 nghìn tỷ đồng.\nd) Tăng G thêm 169 nghìn tỷ đồng, lên 310 nghìn tỷ đồng.", "1. Yd = Y − T = 0,8Y. Từ C = Yd − S, suy ra C = 70 + 0,7Yd = 70 + 0,56Y. Hệ số của Y trong I và IM lần lượt là MPI = 0,3 và MPM = 0,3.\n2. Tổng chi tiêu = C + I + G + X − IM = 70 + 55 + 141 + 225 + (0,56 + 0,3 − 0,3)Y = 491 + 0,56Y. Cân bằng khi Y = 491 + 0,56Y, nên Y = 491 ÷ 0,44 ≈ 1.115,91.\n3. Với số chưa làm tròn, T − G = 0,2Y − 141 ≈ 82,18 và X − IM = 225 − 0,3Y ≈ −109,77.\n4. Số nhân chi tiêu = 1 ÷ 0,44. Giữ các yếu tố khác cố định, ΔG = 0,44 × (1.500 − 491 ÷ 0,44) = 169."]
        ],
      },
      {title:'Mô hình IS–LM và cân bằng ngân sách',
        quizQuestions:[
          ["Trên đường LM, điều kiện nào được thỏa mãn?", ["Chỉ sản lượng luôn cân bằng", "Chỉ lãi suất luôn cân bằng", "Mỗi cặp sản lượng và lãi suất làm thị trường tiền tệ cân bằng", "Không có cặp sản lượng và lãi suất nào cân bằng"], 2, "Đường LM tập hợp các cặp (Y, i) tại đó cầu tiền bằng cung tiền."],
          ["Giữ các yếu tố khác không đổi, thu nhập thực tăng làm đường cầu tiền theo lãi suất dịch chuyển thế nào?", ["Di chuyển dọc đường cầu tiền", "Dịch sang phải", "Dịch sang trái", "Không đổi"], 1, "Thu nhập tăng làm nhu cầu giữ tiền cho giao dịch tăng ở mỗi mức lãi suất. Đề gốc thiếu tên biến tăng, câu này dùng giả định thu nhập thực tăng."],
          ["Khi ngân hàng trung ương giảm lãi suất chiết khấu, đường cung tiền dịch chuyển thế nào trong mô hình chuẩn?", ["Di chuyển dọc đường", "Không đổi", "Dịch sang trái", "Dịch sang phải"], 3, "Chi phí vay từ ngân hàng trung ương giảm, tạo điều kiện mở rộng dự trữ, tín dụng và cung tiền."],
          ["Những nguồn nào có thể dùng để huy động vốn bù đắp bội chi ngân sách?", ["Vay trong nước", "Vay nước ngoài", "Vay từ ngân hàng nếu pháp luật cho phép", "Cả A, B và C"], 3, "Các phương án huy động vốn có thể gồm vay trong nước và nước ngoài. Khả năng vay từ ngân hàng phụ thuộc quy định và cơ chế vay áp dụng. Câu gốc ghi chưa rõ đối tượng cần tài trợ."],
          ["Đường IS mô tả điều gì?", ["Giá trị của số nhân khi sản lượng cân bằng", "Sản lượng cân bằng luôn cố định", "Tác động của sản lượng đến số nhân", "Quan hệ giữa lãi suất và sản lượng cân bằng trên thị trường hàng hóa"], 3, "Mỗi điểm trên IS là một cặp sản lượng và lãi suất làm chi tiêu dự kiến bằng sản lượng."],
          ["Điểm cân bằng IS–LM đòi hỏi điều kiện nào?", ["Sản lượng bằng tổng chi tiêu dự kiến", "Cung tiền bằng cầu tiền", "Chỉ cần A hoặc B", "Cả A và B"], 3, "Giao điểm IS–LM thỏa mãn đồng thời điều kiện cân bằng thị trường hàng hóa và thị trường tiền tệ."],
          ["Đường cầu tiền dốc xuống thể hiện mối quan hệ nào khi giữ thu nhập cố định?", ["Thu nhập và lãi suất tỷ lệ nghịch", "Thu nhập và lãi suất tỷ lệ thuận", "Lãi suất tăng thì lượng cầu tiền giảm", "Lãi suất tăng thì lượng cầu tiền tăng"], 2, "Lãi suất là chi phí cơ hội của việc giữ tiền. Chi phí này tăng làm lượng tiền muốn nắm giữ giảm."],
          ["Nếu công chúng không giữ tiền mặt ngoài hệ thống ngân hàng, biến nào bằng 0? Quy ước Đ là tiền mặt công chúng nắm giữ.", ["Dự trữ ngân hàng Rb", "Tiết kiệm S", "Cơ sở tiền tệ H", "Tiền mặt công chúng nắm giữ Đ"], 3, "Tiền mặt ngoài ngân hàng bằng 0 theo giả thiết. Dự trữ ngân hàng và cơ sở tiền tệ vẫn có thể dương."],
          ["Tiền tệ có những chức năng nào?", ["Phương tiện trao đổi", "Đơn vị tính toán", "Phương tiện dự trữ giá trị", "Cả A, B và C"], 3, "Tiền dùng để giao dịch, biểu thị và so sánh giá, đồng thời chuyển sức mua sang tương lai. Phương án B đã được sửa vì chữ trong ảnh bị lỗi."],
          ["Khoản nào là ví dụ rõ nhất về chi đầu tư phát triển của Chính phủ?", ["Đầu tư xây dựng công trình kết cấu hạ tầng kinh tế – xã hội", "Chi mua văn phòng phẩm định kỳ", "Chi hoạt động an ninh thường xuyên", "Cả A, B và C"], 0, "Xây dựng hạ tầng tạo tài sản phục vụ nhiều kỳ. Câu được chỉnh để phân biệt rõ với các khoản chi thường xuyên."],
          ["Nhập khẩu tự định tăng làm đường IS thay đổi thế nào?", ["LM dịch sang phải", "IS dịch sang phải", "IS dịch sang trái", "IS không đổi"], 2, "Tại mỗi mức sản lượng, nhập khẩu tăng làm xuất khẩu ròng và chi tiêu dự kiến giảm."],
          ["Khi nền kinh tế tăng trưởng quá nóng, ngân hàng trung ương có thể làm gì để thắt chặt tiền tệ?", ["Tăng tỷ lệ dự trữ bắt buộc", "Giảm lãi suất chiết khấu", "Mua trái phiếu Chính phủ", "Tất cả đều đúng"], 0, "Tăng dự trữ bắt buộc làm giảm khả năng mở rộng tín dụng của ngân hàng thương mại trong mô hình chuẩn."],
          ["Hàm tiêu dùng Keynes thể hiện mối quan hệ giữa các đại lượng nào?", ["Tổng sử dụng và tổng đầu vào", "Tổng tiêu dùng và tổng tiết kiệm", "Tổng tiêu dùng và tổng đầu tư", "Tiêu dùng và thu nhập khả dụng"], 3, "Dạng đơn giản là C = C₀ + MPC × Yd. Phương án D thay cho lựa chọn chung chung trong đề gốc."],
          ["Tại sao không cộng riêng giá trị sản phẩm trung gian khi tính GDP theo hàng hóa cuối cùng?", ["Sản phẩm trung gian không đáp ứng nhu cầu sử dụng", "Mọi sản phẩm trung gian đều chưa hoàn thiện", "Để tránh tính trùng giá trị", "Cả A, B và C"], 2, "Giá trị sản phẩm trung gian đã được phản ánh trong giá trị sản phẩm cuối cùng."],
          ["Nguồn thu chính của ngân sách nhà nước thường là gì?", ["Các khoản thu thuế", "Các khoản vay trong nước", "Các khoản vay nước ngoài", "Lợi nhuận từ chênh lệch tỷ giá"], 0, "Thuế là nguồn thu chủ yếu. Khoản vay là nguồn tài trợ và phát sinh nghĩa vụ trả nợ."],
          ["Nhân tố nào ảnh hưởng đến xuất nhập khẩu?", ["Lợi thế so sánh", "Tỷ giá hối đoái", "Chính sách thương mại quốc gia", "Tất cả các phương án trên"], 3, "Các yếu tố này ảnh hưởng đến cơ cấu thương mại, giá tương đối và chi phí giao dịch quốc tế."],
          ["Cho C = 200 + 0,8Yd, I = 150 − 40i, G = 700, T = 100 + 0,2Y, MS = 1.500, MD = 800 + 0,3Y − 35i. Cặp phương trình IS–LM gần đúng nào phù hợp?", ["IS: i ≈ −20 + 0,0086Y. LM: Y ≈ 2.694,44 − 111,11i.", "IS: Y ≈ 2.694,44 − 111,11i. LM: i ≈ −20 + 0,0086Y.", "IS: i = 300 − 0,32Y. LM: i = 29 + 120Y.", "Đáp án khác"], 1, "Yd = 0,8Y − 100 nên C = 120 + 0,64Y. Cân bằng hàng hóa cho 0,36Y = 970 − 40i. Cân bằng tiền tệ cho 35i = 0,3Y − 700. Hệ số đã được làm tròn nhất quán trong đáp án."],
          ["Khi ngân hàng trung ương bán trái phiếu Chính phủ trên thị trường mở, mức cung tiền thay đổi thế nào?", ["Tăng", "Giảm", "Không thể kết luận trong mô hình chuẩn", "Không đổi"], 1, "Người mua thanh toán cho ngân hàng trung ương, làm giảm cơ sở tiền tệ và có xu hướng giảm cung tiền."],
          ["Để thu hẹp tín dụng trong mô hình chuẩn, ngân hàng trung ương có thể dùng biện pháp nào?", ["Tăng tỷ lệ dự trữ bắt buộc", "Bán trái phiếu Chính phủ trên thị trường mở", "Tăng lãi suất chiết khấu", "Tất cả đều đúng"], 3, "Các công cụ trên thuộc ngân hàng trung ương. Đề gốc ghi ngân hàng trung gian nên đã sửa chủ thể."],
          ["Điểm nằm ngoài đường giới hạn khả năng sản xuất thể hiện điều gì?", ["Phương án tối ưu", "Phương án khả thi nhưng không hiệu quả", "Phương án không thể thực hiện với nguồn lực và công nghệ hiện tại", "Không có phương án đúng"], 2, "Điểm ngoài PPF vượt khả năng sản xuất hiện tại."]
        ],
        shortQuestions:[
          ["Câu gốc 21. Suy thoái làm doanh nghiệp sa thải lao động. Đây là loại thất nghiệp nào?", "Thất nghiệp chu kỳ.", "Tổng cầu và sản lượng giảm trong suy thoái làm doanh nghiệp cần ít lao động hơn."],
          ["Câu gốc 22. Chính phủ tăng chi tiêu và giảm thuế đang thực hiện chính sách gì?", "Chính sách tài khóa mở rộng.", "Chi tiêu chính phủ tăng và giảm thuế có thể kích thích tổng cầu."],
          ["Câu gốc 23. Ngân hàng trung ương mua trái phiếu Chính phủ là chính sách gì?", "Chính sách tiền tệ mở rộng thông qua nghiệp vụ thị trường mở.", "Mua trái phiếu bơm tiền vào hệ thống, làm tăng cơ sở tiền tệ."],
          ["Câu gốc 24. Giữa GNP và GDP, chỉ tiêu nào đo lường thành tựu kinh tế tốt hơn?", "Tùy mục đích. GDP phù hợp để đo sản lượng trong lãnh thổ. GNP phù hợp để đo thu nhập gắn với các đơn vị cư trú.", "GNP = GDP + thu nhập nhân tố ròng từ nước ngoài. Cần chọn chỉ tiêu theo phạm vi cần so sánh."],
          ["Câu gốc 25. Vì sao loại sản phẩm trung gian khi tính GDP theo hàng hóa cuối cùng?", "Để tránh tính trùng.", "Giá trị đầu vào đã nằm trong giá trị sản phẩm cuối cùng. Theo cách tiếp cận giá trị gia tăng, có thể cộng phần giá trị tăng thêm của từng khâu."],
          ["Câu gốc 26. Những điểm nằm bên trong đường giới hạn khả năng sản xuất thể hiện điều gì?", "Phương án sản xuất khả thi nhưng chưa hiệu quả.", "Nền kinh tế có thể tăng sản lượng ít nhất một mặt hàng mà không phải giảm mặt hàng còn lại, do nguồn lực chưa được sử dụng hiệu quả."]
        ],
        essayQuestions:[
          ["Câu gốc 27. Nền kinh tế mở có C = 30 + 0,8Yd, I = 180, X = 170, T = 0,2Y, IM = 20 + 0,2Y và sản lượng tiềm năng Y* = 1.000. Các đại lượng tính bằng tỷ USD. Giả sử không có khoản chuyển giao.\na) Tính sản lượng cân bằng khi ngân sách cân bằng và đối chiếu với sản lượng tiềm năng.\nb) Nếu G = 230, tính sản lượng cân bằng và xác định tình trạng ngân sách.", "a) Y = 1.000 tỷ USD, bằng sản lượng tiềm năng. G = T = 200 tỷ USD.\nb) Y ≈ 1.053,57 tỷ USD. Ngân sách thâm hụt ≈ 19,29 tỷ USD.", "1. Yd = Y − T = 0,8Y nên C = 30 + 0,64Y. Tổng chi tiêu = C + I + G + X − IM = 360 + G + 0,44Y. Điều kiện cân bằng hàng hóa là 0,56Y = 360 + G.\n2. Ngân sách cân bằng khi G = T = 0,2Y. Thay vào phương trình được 0,36Y = 360, suy ra Y = 1.000, trùng sản lượng tiềm năng đã cho.\n3. Nếu G = 230, Y = 590 ÷ 0,56 ≈ 1.053,57. Thu thuế T = 0,2Y ≈ 210,71. Vì T − G ≈ −19,29 nên ngân sách thâm hụt khoảng 19,29 tỷ USD."]
        ],
      },
      {title:"Tổng cung, IS–LM và cân bằng sản lượng",
        quizQuestions:[
          ["Nhân tố nào có thể làm dịch chuyển đường tổng cung?", ["Chỉ số giá tiêu dùng (CPI)", "Nguồn tài nguyên thiên nhiên", "Công nghệ", "Cả B và C"], 3, "Tài nguyên và công nghệ ảnh hưởng đến năng lực sản xuất. Thay đổi mức giá, khi các yếu tố khác giữ nguyên, gây di chuyển dọc đường tổng cung ngắn hạn. Phương án D đã được sửa để phân biệt hai tác động."],
          ["Đường LM phản ánh tác động của yếu tố nào trong điều kiện thị trường tiền tệ cân bằng?", ["Lãi suất tới sản lượng cân bằng trên thị trường hàng hóa", "Lãi suất tới sản lượng cân bằng trên thị trường tiền tệ", "Sản lượng tới lãi suất cân bằng trên thị trường hàng hóa", "Sản lượng tới lãi suất cân bằng trên thị trường tiền tệ"], 3, "Khi cung tiền thực giữ nguyên, sản lượng tăng làm cầu tiền giao dịch tăng, nên lãi suất cân bằng tăng."],
          ["Đường LM biểu thị mối quan hệ nào?", ["Lãi suất và đầu tư khi thị trường hàng hóa cân bằng", "Lãi suất và đầu tư khi thị trường tiền tệ cân bằng", "Lãi suất và thu nhập khi thị trường hàng hóa cân bằng", "Lãi suất và thu nhập khi thị trường tiền tệ cân bằng"], 3, "LM tập hợp các cặp (Y, i) tại đó lượng cầu tiền bằng lượng cung tiền."],
          ["Giao dịch nào làm tăng GDP năm hiện hành?", ["Một gia đình mua tủ lạnh mới sản xuất trong nước trong năm", "Doanh nghiệp bán ô tô đã sản xuất và nhập tồn kho từ năm trước, bỏ qua dịch vụ bán hàng", "Cả hai giao dịch", "Không giao dịch nào"], 0, "Tủ lạnh là sản phẩm nội địa của năm hiện hành. Với xe đã ghi vào tồn kho năm trước, tiêu dùng tăng được bù bởi đầu tư tồn kho giảm. Mốc thời gian được bổ sung để làm rõ phương án B."],
          ["Yếu tố nào sau đây làm dịch chuyển đường LM?", ["Thuế", "Cung tiền", "Lãi suất", "Mức đầu tư tự định"], 1, "Khi mức giá giữ nguyên, thay đổi cung tiền danh nghĩa làm cung tiền thực thay đổi. Thay đổi lãi suất dọc theo quan hệ LM không tự làm dịch chuyển đường."],
          ["Một chức năng của ngân hàng trung ương là gì?", ["Kinh doanh tiền tệ như một ngân hàng thương mại", "Quản lý và điều tiết lượng tiền trong nền kinh tế", "Cung cấp dịch vụ ngân hàng cho mọi cá nhân", "Làm thủ quỹ cho các doanh nghiệp"], 1, "Ngân hàng trung ương thực thi chính sách tiền tệ và điều tiết cung tiền."],
          ["Cho C = 200 + 0,8Yd, I = 150 − 40i, G = 700, T = 100 + 0,2Y, MS = 1.500 và MD = 800 + 0,3Y − 0,35i. Theo đúng hệ số trong đề, cân bằng IS–LM ở đâu?", ["Y = 2.514 tỷ, i = 1,62%", "Y = 914 tỷ, i = 7,37%", "Y = 243 tỷ, i = 2,2%", "Kết quả khác"], 3, "Từ Yd = 0,8Y − 100, suy ra IS: 0,36Y = 970 − 40i. LM: 0,35i = 0,3Y − 700. Giải hệ được Y ≈ 2.337,09 tỷ và i ≈ 3,22% nếu i đo theo điểm phần trăm."],
          ["Nhận định nào về thất nghiệp là sai?", ["Khi kinh tế tăng trưởng tốt, thất nghiệp nhất thiết tiến về 0", "Nền kinh tế có thể có thất nghiệp tự nhiên ngay cả khi đạt sản lượng tiềm năng", "Cả hai nhận định đều đúng", "Cả hai nhận định đều sai"], 0, "Ngay cả ở sản lượng tiềm năng, vẫn có thể có thất nghiệp ma sát và thất nghiệp cơ cấu."],
          ["Khi MS và MD đều đo bằng tiền thực, thị trường tiền tệ cân bằng khi nào?", ["MS = MD", "MD ÷ CPI = MS", "MD = MS ÷ CPI", "MD = MS ÷ H"], 0, "Lượng cung tiền thực bằng lượng cầu tiền thực. Nếu MS đo bằng tiền danh nghĩa, cần chia MS cho mức giá trước khi so sánh với cầu tiền thực."],
          ["Yếu tố nào làm đường IS dịch sang trái, các yếu tố khác giữ nguyên?", ["Chi tiêu tự định tăng", "Thuế tăng", "Cung tiền tăng", "Tiền lương danh nghĩa tăng"], 1, "Thuế tăng làm giảm thu nhập khả dụng và tiêu dùng, khiến sản lượng cân bằng giảm tại mỗi mức lãi suất."],
          ["Đường LM dốc lên thể hiện điều gì?", ["Mọi sự gia tăng sản lượng đều khiến lãi suất tăng trong mọi thị trường", "Lãi suất tăng trực tiếp làm sản lượng tăng", "Khi cung tiền thực cố định, sản lượng tăng đi cùng lãi suất cân bằng tiền tệ cao hơn", "Mức giá giảm luôn làm sản lượng cân bằng tăng"], 2, "Thu nhập cao hơn làm cầu tiền tăng. Với cung tiền thực cố định, lãi suất phải tăng để thị trường tiền tệ trở lại cân bằng."],
          ["Khối tiền M1 gồm những gì theo định nghĩa nhập môn dùng trong đề?", ["Tiền mặt ngoài hệ thống ngân hàng và tiền gửi thanh toán", "Tiền mặt và mọi loại tiền gửi ngân hàng", "Tiền gửi ngân hàng và tiền gửi tại tổ chức tài chính phi ngân hàng", "Cả A, B và C đều sai"], 0, "M1 gồm tiền mặt công chúng nắm giữ và các khoản tiền gửi dùng trực tiếp để thanh toán theo định nghĩa của đề."],
          ["Khoản nào không phải chi chuyển nhượng?", ["Trợ cấp cho cựu chiến binh", "Trợ cấp hưu trí", "Trợ cấp thất nghiệp", "Chi xây dựng trường học"], 3, "Xây trường là chi mua hàng hóa và dịch vụ để hình thành tài sản, khác với các khoản trợ cấp chuyển nhượng."],
          ["Trong mô hình IS–LM, nếu mức giá cố định, thay đổi nào trực tiếp làm dịch chuyển LM?", ["Thay đổi thuế", "Thay đổi cung tiền", "Thay đổi lãi suất dọc theo đường LM", "Thay đổi chi tiêu Chính phủ"], 1, "Thay đổi cung tiền ở mức giá cố định làm thay đổi cung tiền thực, khiến LM dịch chuyển."],
          ["Yếu tố nào trực tiếp thúc đẩy tăng trưởng sản lượng tiềm năng dài hạn?", ["Gia tăng hiệu quả sản xuất", "Chỉ tăng nhu cầu sử dụng hàng hóa và dịch vụ", "Cả A và B", "Cả A và B đều sai"], 0, "Hiệu quả sản xuất cao hơn nâng năng lực sản xuất. Câu được làm rõ theo nghĩa tăng trưởng dài hạn vì kích cầu có thể ảnh hưởng sản lượng thực trong ngắn hạn."],
          ["Trong chế độ tỷ giá cố định, nếu nhập khẩu tăng mạnh làm cầu ngoại tệ tăng, ngân hàng trung ương sẽ làm gì để giữ tỷ giá?", ["Bán ngoại tệ", "Mua ngoại tệ", "Nâng giá nội tệ chính thức", "Phá giá nội tệ"], 0, "Bán ngoại tệ từ dự trữ làm tăng cung ngoại tệ và giảm áp lực mất giá của nội tệ."],
          ["Nếu tỷ lệ dự trữ vượt mức do ngân hàng thương mại tự chọn giảm, số nhân tiền tệ thay đổi thế nào?", ["Tăng", "Giảm", "Không đổi", "Không thể kết luận khi các tỷ lệ khác giữ nguyên"], 0, "Trong mô hình số nhân tiền tệ, tỷ lệ dự trữ vượt mức giảm làm mẫu số giảm. Chủ thể được làm rõ vì dự trữ vượt mức do ngân hàng thương mại lựa chọn."],
          ["Yếu tố nào trực tiếp làm dịch chuyển đường tổng cầu khi tăng, với các yếu tố khác giữ nguyên?", ["Mức giá chung, đo bằng CPI", "Lượng cầu tại một điểm trên đường AD", "Chi tiêu mua hàng hóa và dịch vụ của Chính phủ", "Cả A, B và C"], 2, "Chi tiêu Chính phủ tăng làm tổng cầu tăng tại mỗi mức giá. Thay đổi mức giá gây di chuyển dọc đường AD. Câu gốc được làm rõ để phân biệt hai tác động."],
          ["Nếu lãi suất giảm do nới lỏng tiền tệ, ở mức giá cho trước và các yếu tố khác không đổi, tổng cầu thay đổi thế nào?", ["Tăng", "Giảm", "Không đổi", "Không thể kết luận trong mô hình chuẩn"], 0, "Lãi suất thấp hơn kích thích đầu tư và các khoản tiêu dùng nhạy với chi phí vay."],
          ["Tăng trưởng kinh tế có thể hỗ trợ mục tiêu nào?", ["Tạo việc làm", "Gia tăng thu nhập trong nước", "Cả A và B", "Cả A và B đều sai"], 2, "Sản lượng tăng có thể nâng thu nhập và tạo thêm việc làm, tùy cơ cấu tăng trưởng và năng suất."]
        ],
        shortQuestions:[
          ["Câu gốc 21. Chính phủ giảm chi tiêu và tăng thuế đang thực hiện chính sách gì?", "Chính sách tài khóa thắt chặt.", "Cả hai biện pháp đều có xu hướng làm giảm tổng cầu."],
          ["Câu gốc 22. Nêu các nguồn tài trợ thâm hụt ngân sách.", "Chính phủ có thể vay trong nước hoặc vay nước ngoài.", "Ví dụ gồm phát hành trái phiếu và vay các tổ chức quốc tế. Một số mô hình còn xét tài trợ bằng tạo tiền, tùy thể chế và quy định."],
          ["Câu gốc 23. Đường IS dốc âm thể hiện điều gì?", "Lãi suất cao hơn đi cùng sản lượng cân bằng trên thị trường hàng hóa thấp hơn.", "Lãi suất tăng làm đầu tư giảm, kéo tổng chi tiêu dự kiến và sản lượng cân bằng giảm."],
          ["Câu gốc 24. GDP danh nghĩa là gì?", "Giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ ở một kỳ, tính theo giá hiện hành của kỳ đó.", "GDP danh nghĩa thay đổi khi sản lượng hoặc giá thay đổi."],
          ["Câu gốc 25. Nếu C = 60 + 0,75Yd, hãy viết hàm tiết kiệm.", "S = −60 + 0,25Yd.", "Lấy S = Yd − C = Yd − (60 + 0,75Yd)."],
          ["Câu gốc 26. Hiện tượng rò rỉ tiền mặt là gì?", "Công chúng giữ một phần tiền dưới dạng tiền mặt thay vì gửi vào ngân hàng.", "Việc giữ tiền ngoài hệ thống làm lượng tiền quay lại ngân hàng giảm, hạn chế khả năng tạo tiền gửi trong mô hình số nhân tiền."]
        ],
        essayQuestions:[
          ["Câu gốc 27. Xét nền kinh tế đóng, đơn vị tỷ đồng, có T = tY, C = 100 + 0,8Yd, I = 250 và G = 300. Giả sử không có chuyển giao.\n1. Xác định thuế suất t để ngân sách Chính phủ cân bằng tại mức sản lượng cân bằng.\n2. Nếu t = 0,3, xác định mức sản lượng cân bằng tương ứng và vẽ đồ thị.", "1. Thuế suất t = 6/41 ≈ 14,63%, sản lượng cân bằng Y = 2.050 tỷ đồng.\n2. Với t = 0,3, sản lượng cân bằng Y ≈ 1.477,27 tỷ đồng.", "1. Yd = (1 − t)Y nên tổng chi tiêu dự kiến AE = 650 + 0,8(1 − t)Y. Điều kiện Y = AE cho (0,2 + 0,8t)Y = 650. Ngân sách cân bằng khi tY = G = 300. Thế vào được 0,2Y + 240 = 650, nên Y = 2.050 và t = 300 ÷ 2.050 = 6/41.\n2. Với t = 0,3, AE = 650 + 0,56Y. Cho Y = AE, ta được Y = 650 ÷ 0,44 ≈ 1.477,27. Đường AE cắt trục đứng tại 650 và cắt đường 45° tại E, nơi Y = AE ≈ 1.477,27.\n<svg viewBox=\"0 0 420 340\" width=\"100%\" role=\"img\" aria-label=\"Đồ thị: đường tổng chi tiêu AE cắt đường 45 độ tại Y bằng 1.477,27 tỷ đồng\"><path d=\"M55 280H385 M55 280V24\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M55 280L295 40\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M55 202L295 67.6\" fill=\"none\" stroke=\"#2b3d4d\" stroke-width=\"3\"/><path d=\"M55 102.73H232.27V280\" fill=\"none\" stroke=\"#64748b\" stroke-dasharray=\"5 4\"/><circle cx=\"232.27\" cy=\"102.73\" r=\"4\" fill=\"#2b3d4d\"/><g fill=\"#263247\" font-size=\"13\" font-family=\"sans-serif\"><text x=\"12\" y=\"18\">AE (tỷ đồng)</text><text x=\"300\" y=\"39\">AE = Y</text><text x=\"301\" y=\"69\">AE = 650 + 0,56Y</text><text x=\"242\" y=\"124\">E</text><text x=\"16\" y=\"207\">650</text><text x=\"48\" y=\"300\">0</text><text x=\"232\" y=\"301\" text-anchor=\"middle\">1.477,27</text><text x=\"378\" y=\"320\" text-anchor=\"end\">Y (tỷ đồng)</text></g></svg>"]
        ],
      },
      {title:"Tiền tệ, tài khóa và các chỉ tiêu vĩ mô",
        quizQuestions:[
          ["Một người Việt Nam vẫn là đơn vị cư trú của Việt Nam nhưng làm việc ngắn hạn ở nước ngoài. Phần thu nhập lao động từ hoạt động sản xuất ở nước ngoài được phản ánh trong chỉ tiêu nào?", ["GDP Việt Nam", "GNP Việt Nam", "GDP nước nơi người đó làm việc", "B và C đều đúng"], 3, "GDP tính theo lãnh thổ sản xuất. GNP tính theo thu nhập của các đơn vị cư trú. Đề được bổ sung điều kiện cư trú vì quốc tịch không đủ để xác định GNP."],
          ["Tiền cơ sở bằng gì?", ["Chỉ tiền mặt do công chúng nắm giữ", "Chỉ dự trữ của ngân hàng thương mại", "Tiền mặt do công chúng nắm giữ cộng dự trữ của ngân hàng thương mại", "Cả A, B và C"], 2, "H = U + R. U là tiền mặt ngoài hệ thống ngân hàng, R là dự trữ của ngân hàng thương mại."],
          ["Theo lý thuyết thất nghiệp cổ điển, tình huống nào có thể gây thất nghiệp do tiền lương cao hơn mức cân bằng?", ["Suy thoái làm giảm tổng cầu", "Cơ cấu ngành nghề thay đổi", "Công đoàn đẩy tiền lương lên cao hơn mức cân bằng", "Sinh viên mới tốt nghiệp đang tìm việc"], 2, "Tiền lương cao hơn mức cân bằng làm lượng lao động cung ứng lớn hơn lượng lao động doanh nghiệp muốn thuê."],
          ["Sản lượng tiềm năng là mức sản lượng nào?", ["Mức nền kinh tế có thể duy trì khi sử dụng nguồn lực ở mức bình thường", "Mức chỉ đạt được khi lạm phát tăng nhanh", "Mức chỉ đạt được khi thất nghiệp bằng 0", "Cả A, B và C"], 0, "Sản lượng tiềm năng là mức bền vững ứng với việc làm toàn dụng, vẫn có thể có thất nghiệp tự nhiên."],
          ["Biện pháp nào thuộc chính sách tiền tệ mở rộng?", ["Phát hành trái phiếu Chính phủ để tài trợ chi tiêu", "Hạ lãi suất chính sách, giảm tỷ lệ dự trữ bắt buộc hoặc mua chứng khoán trên thị trường mở", "Giảm thuế và tăng trợ cấp", "Tăng lãi suất, tăng dự trữ bắt buộc hoặc bán chứng khoán trên thị trường mở"], 1, "Các công cụ ở B hỗ trợ tăng thanh khoản và nới điều kiện tín dụng."],
          ["Kinh tế học là gì?", ["Khoa học nghiên cứu lựa chọn trong điều kiện tài nguyên khan hiếm", "Khoa học về nguồn lực vô hạn", "Môn học dành riêng cho nhà hoạch định chính sách", "Môn chỉ nghiên cứu việc sử dụng hết toàn bộ tài nguyên"], 0, "Sự khan hiếm buộc cá nhân và xã hội phải lựa chọn cách phân bổ nguồn lực."],
          ["Chỉ tiêu nào phù hợp nhất trong các lựa chọn để so sánh mức sống vật chất bình quân của một nước qua thời gian?", ["GDP thực", "GDP danh nghĩa bình quân đầu người", "GDP danh nghĩa", "GDP thực bình quân đầu người"], 3, "Chỉ tiêu này loại trừ ảnh hưởng của biến động giá và điều chỉnh theo quy mô dân số."],
          ["Công cụ nào không thuộc chính sách tiền tệ?", ["Nghiệp vụ thị trường mở", "Tỷ lệ dự trữ bắt buộc", "Lãi suất chiết khấu", "Thuế thu nhập"], 3, "Thuế thu nhập thuộc chính sách tài khóa."],
          ["Chi phí cơ hội của một lựa chọn là gì?", ["Phương án chưa từng được cân nhắc", "Giá trị của phương án tốt nhất đã bỏ qua", "Giá trị của tất cả phương án đã bỏ qua", "Chi phí do Chính phủ ấn định"], 1, "Chi phí cơ hội đo lợi ích của phương án thay thế tốt nhất bị từ bỏ."],
          ["Khi thực hiện chính sách tài khóa, Chính phủ sử dụng công cụ gì?", ["Thuế và chi tiêu công", "Giá cả và tiền lương", "Dự trữ bắt buộc, lãi suất và nghiệp vụ thị trường mở", "Tỷ giá hối đoái"], 0, "Ngân sách nhà nước tác động đến nền kinh tế thông qua thuế và chi tiêu công."],
          ["Nếu suy thoái do thiếu hụt tổng cầu, Chính phủ có thể dùng chính sách tài khóa nào để kích thích kinh tế?", ["Tài khóa mở rộng", "Tiền tệ thu hẹp", "Kết hợp tài khóa mở rộng với tiền tệ thu hẹp trong mọi trường hợp", "Tài khóa thu hẹp"], 0, "Tăng chi tiêu công hoặc giảm thuế có thể hỗ trợ tăng tổng cầu."],
          ["Trong mô hình Keynes đơn giản của nền kinh tế đóng, với giá cố định và thuế khoán, nếu G và T cùng tăng 100 thì sản lượng cân bằng thay đổi thế nào?", ["Giảm 100", "Không đổi", "Tăng 100", "Chưa thể kết luận"], 2, "Với c là MPC, ΔY = (ΔG − cΔT) ÷ (1 − c) = 100. Các giả định được bổ sung vì số nhân ngân sách cân bằng bằng 1 trong mô hình này."],
          ["Phát biểu nào đúng về GNP?", ["Luôn dễ thu thập hơn GDP", "GNP = GDP + thu nhập nhân tố ròng từ nước ngoài", "GNP = GDP − thu nhập nhân tố ròng từ nước ngoài", "GNP cộng sản lượng của mọi đối tượng trong và ngoài nước"], 1, "Thu nhập nhân tố ròng bằng thu nhập nhân tố từ nước ngoài của đơn vị cư trú trừ thu nhập nhân tố trả cho đơn vị không cư trú."],
          ["Trong mô hình LM chuẩn, cầu tiền vẫn nhạy với lãi suất. Khi nào LM nằm ngang?", ["Cầu tiền không phụ thuộc lãi suất", "Cung tiền không phụ thuộc thu nhập", "Cầu tiền không phụ thuộc thu nhập", "Không có đáp án đúng"], 2, "Nếu MD = kY − hi và h dương, độ dốc LM là k ÷ h. Khi k = 0, lãi suất cân bằng không đổi theo Y."],
          ["Giá trị nào không tính vào GDP năm 1989?", ["Giá trị căn nhà xây xong năm 1988 và bán lần đầu năm 1989", "Dịch vụ môi giới thực hiện năm 1989", "Dịch vụ cắt tóc thực hiện năm 1989", "Tất cả đều tính vào GDP năm 1989"], 0, "Giá trị căn nhà thuộc năm sản xuất. Dịch vụ môi giới phát sinh trong năm 1989 vẫn tính vào năm 1989."],
          ["Trong mô hình tổng cung – tổng cầu, tiến bộ công nghệ giúp tăng sản lượng tiềm năng thuộc nhóm yếu tố nào?", ["Yếu tố cung", "Yếu tố cầu", "Yếu tố chỉ tác động đến mức giá", "Cả A, B và C"], 0, "Tiến bộ công nghệ làm tăng năng suất và mở rộng khả năng sản xuất. Câu được giới hạn theo mô hình tổng cung – tổng cầu để tránh chồng lấn giữa yếu tố cung và hiệu quả."],
          ["Trong mô hình Keynes giản đơn, dấu hiệu nào cho biết sản lượng cân bằng?", ["Chi tiêu dự kiến bằng sản lượng", "Tổng cung và tổng cầu bằng nhau theo cách biểu diễn cân bằng của mô hình", "Đường tổng chi tiêu dự kiến cắt đường 45°", "Cả A, B và C"], 3, "Điều kiện Y = AE là điểm tại đó đường tổng chi tiêu dự kiến cắt đường 45°."],
          ["GDP được xác định theo phạm vi và thời gian nào?", ["Chỉ theo quốc tịch người sản xuất", "Cộng sản lượng trong và ngoài nước", "Hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ trong kỳ", "Mọi sản phẩm cuối cùng, không xét nơi hoặc kỳ sản xuất"], 2, "GDP đo giá trị hàng hóa và dịch vụ cuối cùng được sản xuất trong phạm vi lãnh thổ trong một kỳ nhất định."],
          ["Loại thất nghiệp nào có thể tồn tại dù tiền lương ở mức cạnh tranh?", ["Thất nghiệp do lương tối thiểu cao hơn mức cân bằng", "Thất nghiệp tạm thời", "Thất nghiệp do lương hiệu quả", "Thất nghiệp do công đoàn đẩy lương lên"], 1, "Người lao động vẫn cần thời gian tìm và ghép nối với việc làm phù hợp ngay cả ở mức lương cạnh tranh."],
          ["Giữ mức giá và các yếu tố khác không đổi, yếu tố nào trực tiếp làm tăng cầu tiền để giao dịch trong mô hình chuẩn?", ["Thu nhập thực tăng", "Chỉ thay đổi dự đoán giá hàng hóa trong tương lai", "Thuế thu nhập tăng trong khi thu nhập giao dịch giữ nguyên", "Thuế GTGT tăng trong khi mức giá và khối lượng giao dịch giữ nguyên"], 0, "Thu nhập và hoạt động giao dịch cao hơn làm tăng nhu cầu tiền phục vụ thanh toán. Câu gốc hỏi yếu tố không làm tăng và có nhiều phương án có thể phù hợp, nên đã đổi cách hỏi."]
        ],
        shortQuestions:[
          ["Câu gốc 21. Lạm phát do chi phí đầu vào sản xuất tăng đột biến gọi là gì?", "Lạm phát chi phí đẩy.", "Khi đầu vào đắt hơn, tổng cung ngắn hạn có thể dịch trái, làm mức giá tăng và sản lượng giảm."],
          ["Câu gốc 22. Người mới gia nhập thị trường lao động và đang tìm việc thuộc loại thất nghiệp nào?", "Thất nghiệp tạm thời, còn gọi là thất nghiệp ma sát.", "Người sẵn sàng làm việc thường cần thời gian để tìm và ghép nối với việc làm phù hợp."],
          ["Câu gốc 23. Lực lượng lao động của một nước gồm những ai?", "Người có việc làm và người thất nghiệp theo tiêu chí thống kê.", "Người thất nghiệp cần đáp ứng tiêu chí như đang tìm việc và sẵn sàng làm việc. Người ngoài lực lượng lao động không được cộng vào."],
          ["Câu gốc 24. Công cụ của chính sách tài khóa là gì?", "Thuế và chi tiêu của Chính phủ, gồm cả các khoản chuyển giao khi phân tích ngân sách.", "Chính phủ điều chỉnh những khoản này để tác động đến thu nhập khả dụng và tổng cầu."],
          ["Câu gốc 25. Công cụ của chính sách tiền tệ là gì?", "Nghiệp vụ thị trường mở, tỷ lệ dự trữ bắt buộc và lãi suất chính sách như lãi suất chiết khấu.", "Ngân hàng trung ương sử dụng các công cụ này để tác động đến thanh khoản, tín dụng và lãi suất."],
          ["Câu gốc 26. Trong ngắn hạn, lãi suất ngân hàng thay đổi tác động đến tổng cung hay tổng cầu?", "Trong mô hình chuẩn của bài, lãi suất tác động chủ yếu đến tổng cầu.", "Lãi suất giảm thường làm chi phí vay giảm, từ đó kích thích đầu tư và tiêu dùng nhạy với lãi suất. Lãi suất tăng thường tác động theo chiều ngược lại."]
        ],
        essayQuestions:[
          ["Câu gốc 27. Cầu tiền thực MD = 2.700 − 250i và cung tiền thực MSᵣ = 1.750. Lãi suất i tính bằng %, các đại lượng tiền tính bằng tỷ USD.\n1. Tính lãi suất cân bằng và vẽ đồ thị thị trường tiền tệ.\n2. Nếu MSᵣ = 1.850, tính lãi suất cân bằng mới và cho biết đầu tư thay đổi thế nào.\n3. Muốn duy trì i = 4,5%, ngân hàng trung ương cần đặt cung tiền thực ở mức nào? Minh họa trên đồ thị.", "1. Lãi suất ban đầu 3,8%.\n2. Lãi suất mới 3,4%. Đầu tư tăng nếu lãi suất là yếu tố thay đổi duy nhất và đầu tư phản ứng nghịch với lãi suất.\n3. Cần cung tiền thực 1.575 tỷ USD.", "1. Cân bằng khi MD = MSᵣ. Với 1.750 = 2.700 − 250i, suy ra i = 950 ÷ 250 = 3,8%.\n2. Khi cung tiền thực tăng lên 1.850, i = (2.700 − 1.850) ÷ 250 = 3,4%. Lãi suất giảm 0,4 điểm phần trăm. Không có hàm đầu tư để tính mức tăng cụ thể.\n3. Tại i = 4,5%, lượng cầu tiền là 2.700 − 250 × 4,5 = 1.575. Đặt cung tiền thực bằng mức này để cân bằng.\nĐồ thị phóng to vùng giao điểm. Các đường cung tiền thẳng đứng, lần lượt ứng với mức ban đầu MS₁, mức tăng MS₂ và mức mục tiêu MS₃.\n<svg viewBox=\"0 0 420 260\" width=\"100%\" role=\"img\" aria-label=\"Cầu tiền dốc xuống cắt ba đường cung tiền tại (1.575; 4,5%), (1.750; 3,8%) và (1.850; 3,4%).\"><path d=\"M55 200H380 M55 200V45\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M55 60L355 180\" fill=\"none\" stroke=\"#2b3d4d\" stroke-width=\"3\"/><path d=\"M130 58V200 M235 58V200 M295 58V200\" fill=\"none\" stroke=\"#08795e\" stroke-width=\"2\"/><path d=\"M55 90H130 M55 132H235 M55 156H295\" fill=\"none\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/><g fill=\"#2b3d4d\"><circle cx=\"130\" cy=\"90\" r=\"4\"/><circle cx=\"235\" cy=\"132\" r=\"4\"/><circle cx=\"295\" cy=\"156\" r=\"4\"/></g><g fill=\"#263247\" font-size=\"13\" font-family=\"sans-serif\"><text x=\"22\" y=\"32\">i (%)</text><text x=\"20\" y=\"94\">4,5</text><text x=\"20\" y=\"136\">3,8</text><text x=\"20\" y=\"160\">3,4</text><text x=\"130\" y=\"51\" text-anchor=\"middle\">MS₃</text><text x=\"235\" y=\"51\" text-anchor=\"middle\">MS₁</text><text x=\"295\" y=\"51\" text-anchor=\"middle\">MS₂</text><text x=\"363\" y=\"184\">MD</text><text x=\"130\" y=\"219\" text-anchor=\"middle\">1.575</text><text x=\"235\" y=\"219\" text-anchor=\"middle\">1.750</text><text x=\"295\" y=\"219\" text-anchor=\"middle\">1.850</text><text x=\"380\" y=\"244\" text-anchor=\"end\">Lượng tiền thực (tỷ USD)</text></g></svg>"],
          ["Câu gốc 14. Cho C = 400 + 0,8Yd, I = 1.200 + 0,1Y − 200i, G = 800, T = 100 + 0,2Y, X = 530, IM = 50 + 0,14Y và MD = 400 + 0,1Y − 50i. Tiền cơ sở H = 300. Tỷ lệ tiền mặt ngoài ngân hàng trên tiền gửi là 80%, tỷ lệ dự trữ chung là 10%.\na) Lập phương trình IS và LM.\nb) Tìm lãi suất và sản lượng cân bằng.\nc) Nếu Chính phủ tăng chi tiêu hàng hóa và dịch vụ thêm 100, viết IS mới.\nd) Tìm cân bằng mới.\ne) Từ cân bằng mới, nếu ngân hàng trung ương mở rộng tiền tệ thì lãi suất và sản lượng thay đổi thế nào?", "a) IS: 0,4Y = 2.800 − 200i. LM: i = 0,002Y − 4.\nb) Y = 4.500, i = 5%.\nc) IS mới: 0,4Y = 2.900 − 200i.\nd) Y = 4.625, i = 5,25%.\ne) Sản lượng tăng và lãi suất giảm so với cân bằng ở ý d.", "a) Giả sử không có chuyển giao, i đo theo điểm phần trăm và cung, cầu tiền được biểu diễn cùng đơn vị ở mức giá cố định. Yd = Y − T = 0,8Y − 100 nên C = 320 + 0,64Y. Cân bằng hàng hóa Y = C + I + G + X − IM cho Y = 2.800 + 0,6Y − 200i. Số nhân tiền = (1 + 0,8) ÷ (0,8 + 0,1) = 2, nên MS = 2 × 300 = 600. Đặt 600 = 400 + 0,1Y − 50i để tìm LM.\nb) Thay LM vào IS, được 0,8Y = 3.600, suy ra Y = 4.500 và i = 5%.\nc) G tăng từ 800 lên 900, nên hằng số của IS tăng từ 2.800 lên 2.900.\nd) LM giữ nguyên. Thay vào IS mới được 0,8Y = 3.700, suy ra Y = 4.625 và i = 5,25%.\ne) Cung tiền tăng làm LM dịch xuống/phải trong khi IS giữ nguyên. Lãi suất cân bằng giảm, kích thích đầu tư và làm sản lượng tăng. Đề không cho mức tăng cung tiền nên chỉ xác định được chiều thay đổi."],
          ["Câu gốc 15. Cho C = 800 + 0,8Yd, I = 1.400 + 0,16Y, X = 600, IM = 70 + 0,2Y, G = 750, T = 150 + 0,2Y và sản lượng tiềm năng Y* = 8.500.\na) Tính sản lượng cân bằng, nhận xét ngân sách và cán cân thương mại.\nb) Nếu xuất khẩu tăng thêm 60, tính sản lượng cân bằng mới và nhận xét cán cân thương mại.\nc) Để đạt sản lượng tiềm năng, Chính phủ cần thay đổi G hoặc T thế nào nếu chỉ dùng từng công cụ riêng lẻ?\nd) Trở về dữ kiện ban đầu, đổi hàm đầu tư thành I = 1.400 + 0,16Y − 60i. Viết phương trình IS.\ne) Cho MD = 700 + 0,2Y − 40i, H = 300, tỷ lệ dự trữ thực tế 10% và tỷ lệ tiền mặt ngoài ngân hàng trên tiền gửi 20%. Viết phương trình LM.\nf) Từ IS và LM, tìm lãi suất và sản lượng cân bằng chung.", "a) Y = 8.400. Ngân sách thặng dư 1.080. Cán cân thương mại thâm hụt 1.150.\nb) Y mới = 8.550. Thâm hụt thương mại giảm còn 1.120.\nc) Từ dữ kiện ban đầu, tăng G thêm 40 hoặc giảm thuế tự định 50. Nếu giữ mức xuất khẩu tăng ở ý b, giảm G 20 hoặc tăng thuế tự định 25.\nd) IS: 0,4Y = 3.360 − 60i.\ne) LM: i = 0,005Y − 12,5.\nf) Y ≈ 5.871,43 và i ≈ 16,86%.", "a) Với Yd = Y − T, ta có C = 680 + 0,64Y. Tổng chi tiêu dự kiến AE = 3.360 + 0,6Y. Đặt Y = AE, được Y = 8.400. Ngân sách T − G = 150 + 0,2 × 8.400 − 750 = 1.080. Cán cân thương mại X − IM = 600 − (70 + 0,2 × 8.400) = −1.150.\nb) Tăng X từ 600 lên 660 làm Y tăng thêm 60 ÷ 0,4 = 150. Tại Y = 8.550, X − IM = 660 − (70 + 0,2 × 8.550) = −1.120. Thâm hụt thu hẹp 30 vì nhập khẩu tăng 30 trong khi xuất khẩu tăng 60.\nc) Giữ thuế suất 20% cố định và thay đổi thuế tự định nếu chỉ dùng T. Số nhân G = 1 ÷ 0,4 = 2,5. Số nhân thuế tự định = −0,8 ÷ 0,4 = −2. Từ 8.400, cần tăng Y thêm 100, tương ứng ΔG = 40 hoặc ΔT₀ = −50. Nếu nối tiếp ý b, cần giảm Y từ 8.550 về 8.500, tương ứng ΔG = −20 hoặc ΔT₀ = 25.\nd) Dùng X và G ban đầu, thêm −60i vào AE. Từ Y = 3.360 + 0,6Y − 60i suy ra IS.\ne) Số nhân tiền = (1 + 0,2) ÷ (0,2 + 0,1) = 4, nên MS = 4 × 300 = 1.200. Giả sử cung và cầu tiền cùng đơn vị ở mức giá cố định, đặt 1.200 = 700 + 0,2Y − 40i để tìm LM.\nf) Thay LM vào IS được 0,7Y = 4.110. Suy ra Y ≈ 5.871,43. Thay lại LM, với i đo theo điểm phần trăm, được i ≈ 16,86%."]
        ]
      },
      {title:"Tăng trưởng, thu nhập quốc dân và chính sách vĩ mô",
        quizQuestions:[
          ["Tiêu dùng hộ gia đình tăng mạnh và kéo dài, trong khi tổng cung không tăng tương ứng, có thể gây ra điều gì?", ["Suy thoái kinh tế", "Lạm phát chi phí đẩy", "Lạm phát do cầu kéo", "Chưa thể kết luận trong mọi trường hợp"], 2, "Tiêu dùng tăng đẩy tổng cầu lên. Khi sản xuất không theo kịp, mức giá chịu áp lực tăng."],
          ["Trên đường IS, nếu các yếu tố khác không đổi, lãi suất tăng làm sản lượng cân bằng trên thị trường hàng hóa thay đổi thế nào?", ["Không đổi", "Giảm", "Tăng", "Không thể xác định trong mô hình chuẩn"], 1, "Lãi suất tăng làm đầu tư giảm, kéo tổng chi tiêu dự kiến và sản lượng cân bằng giảm."],
          ["Đầu tư của tư nhân hoặc Chính phủ tăng quá mức so với năng lực sản xuất có thể gây lạm phát do yếu tố nào?", ["Sức ỳ của nền kinh tế", "Cầu kéo", "Chi phí đẩy", "Cả ba yếu tố"], 1, "Chi tiêu đầu tư tăng làm tổng cầu tăng. Khi năng lực sản xuất hạn chế, mức giá có thể tăng."],
          ["Khi phân biệt ba nhóm yếu tố cung về số lượng nguồn lực, cầu và hiệu quả, nâng cao hiệu quả sản xuất thuộc nhóm nào?", ["Tăng số lượng nguồn lực", "Yếu tố hiệu quả", "Yếu tố cầu", "Tất cả các nhóm trên"], 1, "Sử dụng đầu vào hiệu quả hơn làm tăng sản lượng trên cùng một lượng nguồn lực. Xét theo mô hình tổng cung, hiệu quả cao hơn cũng có thể làm tổng cung tăng."],
          ["Việc gia tăng số lượng lao động để thúc đẩy tăng trưởng kinh tế thuộc nhóm yếu tố nào?", ["Yếu tố cung", "Yếu tố hiệu quả sử dụng nguồn lực", "Yếu tố cầu", "Tất cả các nhóm trên"], 0, "Lao động là đầu vào sản xuất. Tăng lượng lao động có thể mở rộng năng lực sản xuất."],
          ["Nếu MPS = 0,2 và tiêu dùng tự định bằng 500, hàm tiêu dùng là gì?", ["C = 500 + 0,8Y", "C = −500 + 0,8Yd", "C = 500 + 0,8Yd", "C = 500 + 0,2Yd"], 2, "MPC = 1 − MPS = 0,8. Hàm tiêu dùng có dạng C = C₀ + MPC × Yd."],
          ["Đường giới hạn khả năng sản xuất (PPF) phản ánh điều gì?", ["Các phương án sản xuất khi nguồn lực vô hạn", "Các kết hợp sản lượng tối đa với nguồn lực và công nghệ hiện có", "Khả năng tiêu dùng của cá nhân", "Tất cả đều sai"], 1, "PPF thể hiện những kết hợp sản lượng khả thi và hiệu quả khi nguồn lực có giới hạn."],
          ["Trong mô hình đơn giản, cầu tiền giao dịch tăng cùng thu nhập khả dụng thực. Yếu tố nào làm giảm cầu tiền giao dịch nếu mức giá và các yếu tố khác giữ nguyên?", ["Thu nhập khả dụng tăng", "Khối lượng giao dịch tăng", "Mức chi tiêu thực tăng", "Thuế thu nhập tăng làm giảm thu nhập khả dụng"], 3, "Thuế thu nhập cao hơn làm giảm thu nhập khả dụng và nhu cầu giữ tiền cho giao dịch theo giả định. Câu gốc được làm rõ vì tác động của VAT và kỳ vọng giá tùy mô hình."],
          ["Giao dịch nào là mua quyền sở hữu vốn thay vì cho vay để nhận tiền lãi?", ["Cho vay theo hợp đồng có lãi", "Mua trái phiếu Chính phủ có lãi", "Mua cổ phiếu phổ thông", "Gửi tiết kiệm có lãi tại ngân hàng"], 2, "Cổ phiếu là quyền sở hữu, có thể đem lại cổ tức. Mua bán tài sản tài chính tự nó không tạo GDP. Câu được làm rõ vì không phải mọi khoản lãi đều là thu nhập từ sản xuất hiện hành."],
          ["Kinh tế học nghiên cứu điều gì?", ["Cách lựa chọn khi nguồn lực khan hiếm", "Chỉ cách các nhà hoạch định xây dựng chính sách", "Cách phân bổ nguồn lực vô hạn", "Chỉ cách sử dụng hết nguồn lực"], 0, "Kinh tế học nghiên cứu cách cá nhân và xã hội lựa chọn trong điều kiện khan hiếm."],
          ["Trong mô hình IS–LM chuẩn, khi IS thẳng đứng vì đầu tư không nhạy với lãi suất, chính sách tác động đến sản lượng thế nào?", ["Tiền tệ làm thay đổi sản lượng, tài khóa không tác động", "Tiền tệ không làm thay đổi sản lượng, tài khóa có thể làm sản lượng thay đổi", "Cả hai chính sách đều không tác động", "Cả hai có tác động như nhau"], 1, "Dịch LM chỉ làm thay đổi lãi suất. Tài khóa dịch IS và làm thay đổi sản lượng cân bằng. Các lựa chọn được làm rõ để tránh đáp án chồng lấn."],
          ["Nếu GDP lớn hơn GNP của Việt Nam, suy ra điều gì?", ["GDP thực lớn hơn GDP danh nghĩa", "Thu nhập nhân tố trả ra nước ngoài lớn hơn thu nhập nhân tố nhận từ nước ngoài", "GNP thực lớn hơn GNP danh nghĩa", "Thu nhập nhân tố ròng từ nước ngoài dương"], 1, "GNP = GDP + thu nhập nhân tố ròng từ nước ngoài. Nếu GNP thấp hơn GDP thì khoản ròng này âm."],
          ["Biện pháp nào không mặc nhiên thúc đẩy tăng trưởng dài hạn chỉ vì thay đổi hình thức sở hữu?", ["Khuyến khích nghiên cứu và công nghệ", "Quốc hữu hóa các ngành quan trọng", "Thúc đẩy thương mại để mở rộng thị trường", "Khuyến khích tiết kiệm và đầu tư có hiệu quả"], 1, "Đổi hình thức sở hữu tự nó không bảo đảm tăng năng suất. Hiệu quả còn phụ thuộc cách quản trị và điều kiện thực thi."],
          ["Một lao động vẫn là đơn vị cư trú của Việt Nam và làm việc ngắn hạn ở nước ngoài. Thu nhập lao động tăng thêm được phản ánh trong chỉ tiêu nào?", ["GDP Việt Nam", "GDP nước nơi người đó làm việc", "GNP Việt Nam", "Cả B và C"], 3, "GDP ghi nhận sản xuất theo lãnh thổ. GNP ghi nhận thu nhập của các đơn vị cư trú. Điều kiện cư trú làm rõ phạm vi của câu."],
          ["Trong mô hình AD–AS, yếu tố nào trực tiếp làm dịch chuyển đường tổng cung do thay đổi năng lực sản xuất?", ["Thay đổi chi tiêu ngân sách chỉ qua kênh tổng cầu", "Thay đổi mức giá chung", "Thay đổi công nghệ sản xuất", "Thu nhập quốc gia giữ nguyên"], 2, "Công nghệ ảnh hưởng năng suất và năng lực sản xuất. Thay đổi mức giá, giữ các yếu tố khác cố định, gây di chuyển dọc đường tổng cung ngắn hạn."],
          ["Theo mô hình IS–LM chuẩn với mức giá cố định, ngân hàng trung ương tăng cung tiền thì điều gì xảy ra?", ["Thu nhập tăng, tiêu dùng tăng, lãi suất giảm, đầu tư tăng", "Thu nhập giảm, tiêu dùng tăng, lãi suất giảm, đầu tư tăng", "Thu nhập tăng, tiêu dùng giảm, lãi suất tăng, đầu tư giảm", "Thu nhập tăng, tiêu dùng tăng, lãi suất tăng, đầu tư giảm"], 0, "LM dịch sang phải, lãi suất giảm và sản lượng tăng. Đầu tư tăng do lãi suất giảm, tiêu dùng tăng do thu nhập tăng."],
          ["Nếu thu nhập nhân tố ròng từ nước ngoài của Việt Nam âm, kết luận nào đúng?", ["Việt Nam đang suy thoái", "Dòng vốn đầu tư ròng chắc chắn chảy ra ngoài", "Dòng vốn đầu tư ròng chắc chắn chảy vào Việt Nam", "Chưa thể kết luận A, B hoặc C chỉ từ số liệu này"], 3, "Thu nhập nhân tố ròng âm cho biết phần trả ra lớn hơn phần nhận vào. Chỉ tiêu này không xác định trạng thái chu kỳ hoặc dòng đầu tư ròng."],
          ["Xét tăng trưởng sản lượng tiềm năng trong dài hạn, yếu tố nào có thể trực tiếp nâng năng lực sản xuất?", ["Chỉ tăng nhu cầu hiện tại", "Tăng lao động, tài nguyên khai thác được hoặc tiến bộ công nghệ", "Cải thiện hiệu quả sản xuất", "B và C đều đúng"], 3, "Nguồn lực, công nghệ và hiệu quả sản xuất có thể làm tăng sản lượng tiềm năng. Kích cầu đơn thuần chủ yếu tác động đến sản lượng thực trong ngắn hạn."],
          ["Trong IS–LM chuẩn, khi thuế khoán tăng, giữ nguyên cung tiền thực và các yếu tố khác, tiêu dùng, đầu tư và lãi suất thực thay đổi thế nào?", ["Tiêu dùng giảm, đầu tư giảm, lãi suất thực giảm", "Tiêu dùng giảm, đầu tư tăng, lãi suất thực giảm", "Tiêu dùng tăng, đầu tư tăng, lãi suất thực tăng", "Tiêu dùng tăng, đầu tư giảm, lãi suất thực tăng"], 1, "Thuế tăng làm thu nhập khả dụng và tiêu dùng giảm, khiến IS dịch trái. Lãi suất giảm và đầu tư nhạy với lãi suất tăng, với kỳ vọng lạm phát không đổi."],
          ["Trong mô hình AD–AS, thay đổi nào chắc chắn làm AD dịch phải nếu các yếu tố còn lại giữ nguyên?", ["Nhập khẩu và xuất khẩu cùng tăng nhưng chưa biết mức tăng", "Giảm cả trợ cấp lẫn thuế nhưng chưa biết tác động ròng", "Chính phủ tăng mua hàng hóa và dịch vụ quốc phòng", "Tất cả đều đúng"], 2, "Chi mua quốc phòng làm G tăng. A phụ thuộc thay đổi xuất khẩu ròng, B phụ thuộc tác động ròng lên thu nhập khả dụng."]
        ],
        shortQuestions:[
          ["Câu gốc 21. Thất nghiệp tự nguyện được hiểu như thế nào?", "Người lao động chủ động chưa nhận việc ở mức lương hoặc điều kiện hiện có và vẫn tìm cơ hội phù hợp.", "Trong thống kê, để được tính là thất nghiệp, họ vẫn cần đáp ứng tiêu chí như đang tìm việc và sẵn sàng làm việc."],
          ["Câu gốc 22. Thiếu thông tin về việc làm giữa các địa phương có thể dẫn đến loại thất nghiệp nào?", "Thất nghiệp ma sát nếu người lao động cần thời gian tìm thông tin và việc làm phù hợp.", "Nếu cơ hội việc làm tập trung ở nơi khác và việc di chuyển khó khăn tạo ra sự lệch cung – cầu kéo dài, đó là thất nghiệp cơ cấu theo vùng. Đề gốc gộp cả hai dấu hiệu."],
          ["Câu gốc 23. Sản phẩm trung gian và sản phẩm cuối cùng khác nhau như thế nào?", "Sản phẩm trung gian được dùng làm đầu vào cho quá trình sản xuất khác. Sản phẩm cuối cùng được mua cho mục đích sử dụng cuối cùng.", "Phân loại theo mục đích sử dụng. Giá trị đầu vào trung gian đã nằm trong giá trị sản phẩm cuối cùng."],
          ["Câu gốc 24. Đường IS dốc âm thể hiện điều gì?", "Lãi suất cao hơn đi cùng sản lượng cân bằng trên thị trường hàng hóa thấp hơn.", "Lãi suất tăng làm đầu tư giảm, kéo chi tiêu dự kiến và sản lượng cân bằng giảm."],
          ["Câu gốc 25. Đường LM dốc dương thể hiện điều gì?", "Khi cung tiền thực cố định, thu nhập cao hơn đi cùng lãi suất cân bằng trên thị trường tiền tệ cao hơn.", "Thu nhập tăng làm cầu tiền giao dịch tăng. Lãi suất cần tăng để lượng cầu tiền trở về bằng lượng cung."]
        ]
      },
      {title:"ECO 152 · Hạch toán quốc gia", quizQuestions:[
        ["Khoản trợ cấp không đổi lấy sản phẩm hiện tại. Đây là khái niệm nào?", ["GNI", "NDP", "GDP", "Chuyển nhượng"], 3, "Chuyển nhượng"],
        ["GDP cộng thu nhập sơ cấp ròng từ nước ngoài. Đây là khái niệm nào?", ["GDP", "Đầu tư gộp", "GNI", "Chuyển nhượng"], 2, "GNI"],
        ["Giá trị sản phẩm trong nước sau khi trừ khấu hao khỏi GDP. Đây là khái niệm nào?", ["Đầu tư gộp", "Chuyển nhượng", "GNI", "NDP"], 3, "NDP"],
        ["Khoản chi hình thành vốn cố định và phần tăng tồn kho trong mô hình đơn giản. Đây là khái niệm nào?", ["GDP", "GNI", "Chuyển nhượng", "Đầu tư gộp"], 3, "Đầu tư gộp"],
        ["Giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước trong kỳ. Đây là khái niệm nào?", ["Đầu tư gộp", "GDP", "Chuyển nhượng", "NDP"], 1, "GDP"],
        ["Mô tả nào phù hợp với “NDP”?", ["Giá trị sản phẩm trong nước sau khi trừ khấu hao khỏi GDP", "GDP cộng thu nhập sơ cấp ròng từ nước ngoài", "Khoản trợ cấp không đổi lấy sản phẩm hiện tại", "Giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước trong kỳ"], 0, "NDP"],
        ["Mô tả nào phù hợp với “GNI”?", ["Khoản chi hình thành vốn cố định và phần tăng tồn kho trong mô hình đơn giản", "GDP cộng thu nhập sơ cấp ròng từ nước ngoài", "Khoản trợ cấp không đổi lấy sản phẩm hiện tại", "Giá trị sản phẩm trong nước sau khi trừ khấu hao khỏi GDP"], 1, "GNI"],
        ["Mô tả nào phù hợp với “GDP”?", ["GDP cộng thu nhập sơ cấp ròng từ nước ngoài", "Giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước trong kỳ", "Khoản trợ cấp không đổi lấy sản phẩm hiện tại", "Giá trị sản phẩm trong nước sau khi trừ khấu hao khỏi GDP"], 1, "GDP"],
        ["Mô tả nào phù hợp với “Đầu tư gộp”?", ["GDP cộng thu nhập sơ cấp ròng từ nước ngoài", "Giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước trong kỳ", "Giá trị sản phẩm trong nước sau khi trừ khấu hao khỏi GDP", "Khoản chi hình thành vốn cố định và phần tăng tồn kho trong mô hình đơn giản"], 3, "Đầu tư gộp"],
        ["Mô tả nào phù hợp với “Chuyển nhượng”?", ["Khoản chi hình thành vốn cố định và phần tăng tồn kho trong mô hình đơn giản", "Giá trị sản phẩm trong nước sau khi trừ khấu hao khỏi GDP", "Giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước trong kỳ", "Khoản trợ cấp không đổi lấy sản phẩm hiện tại"], 3, "Chuyển nhượng"],
        ["C=400, I=120, G=150, X=90, IM=20. Tính GDP.", ["760", "770", "740", "750"], 2, "400 + 120 + 150 + 90 − IM = 740"],
        ["GDP=900, khấu hao=20. Tính NDP.", ["910", "880", "890", "870"], 1, "GDP − khấu hao = 880"],
        ["C=400, I=120, G=150, X=90, IM=30. Tính GDP.", ["730", "740", "720", "750"], 0, "400 + 120 + 150 + 90 − IM = 730"],
        ["GDP=900, khấu hao=30. Tính NDP.", ["860", "880", "890", "870"], 3, "GDP − khấu hao = 870"],
        ["C=400, I=120, G=150, X=90, IM=40. Tính GDP.", ["720", "710", "740", "750"], 0, "400 + 120 + 150 + 90 − IM = 720"],
        ["GDP=900, khấu hao=40. Tính NDP.", ["870", "850", "880", "860"], 3, "GDP − khấu hao = 860"],
        ["C=400, I=120, G=150, X=90, IM=50. Tính GDP.", ["740", "700", "730", "710"], 3, "400 + 120 + 150 + 90 − IM = 710"],
        ["GDP=900, khấu hao=50. Tính NDP.", ["850", "870", "880", "860"], 0, "GDP − khấu hao = 850"],
        ["C=400, I=120, G=150, X=90, IM=60. Tính GDP.", ["700", "690", "720", "730"], 0, "400 + 120 + 150 + 90 − IM = 700"],
        ["GDP=900, khấu hao=60. Tính NDP.", ["830", "840", "870", "860"], 1, "GDP − khấu hao = 840"]
      ], shortQuestions:[
        ["Vì sao không cộng riêng bột mì đã dùng làm bánh vào GDP?", "Giá bánh đã gồm giá trị bột. Cộng thêm bột sẽ tính trùng."],
        ["Xe cũ bán lại có làm tăng GDP kỳ này?", "Giá xe không tính lại. Dịch vụ môi giới mới phát sinh được tính."],
        ["Hàng sản xuất nhưng chưa bán được ghi thế nào?", "Phần tăng tồn kho được tính vào đầu tư của kỳ sản xuất."],
        ["Vì sao phải trừ nhập khẩu khi tính GDP?", "C, I và G có thể chứa hàng ngoại. Trừ IM để chỉ giữ sản phẩm trong nước."],
        ["Trợ cấp thất nghiệp có thuộc G không?", "Không. Đây là chuyển nhượng, không phải khoản mua sản phẩm hiện tại."]
      ]},
      {title:"ECO 152 · Giá cả và tăng trưởng", quizQuestions:[
        ["Tỷ số GDP danh nghĩa trên GDP thực nhân 100. Đây là khái niệm nào?", ["GDP danh nghĩa", "Chỉ số giảm phát GDP", "CPI", "GDP thực"], 1, "Chỉ số giảm phát GDP"],
        ["Sản lượng kỳ hiện tại tính theo giá kỳ hiện tại. Đây là khái niệm nào?", ["Lạm phát", "Chỉ số giảm phát GDP", "GDP thực", "GDP danh nghĩa"], 3, "GDP danh nghĩa"],
        ["Sự tăng lên của mức giá chung theo thời gian. Đây là khái niệm nào?", ["CPI", "Chỉ số giảm phát GDP", "Lạm phát", "GDP danh nghĩa"], 2, "Lạm phát"],
        ["Sản lượng kỳ hiện tại tính theo giá năm gốc. Đây là khái niệm nào?", ["GDP thực", "Lạm phát", "GDP danh nghĩa", "CPI"], 0, "GDP thực"],
        ["Chỉ số chi phí của giỏ tiêu dùng cố định so với kỳ gốc. Đây là khái niệm nào?", ["Lạm phát", "Chỉ số giảm phát GDP", "GDP danh nghĩa", "CPI"], 3, "CPI"],
        ["Mô tả nào phù hợp với “GDP thực”?", ["Sản lượng kỳ hiện tại tính theo giá năm gốc", "Chỉ số chi phí của giỏ tiêu dùng cố định so với kỳ gốc", "Sản lượng kỳ hiện tại tính theo giá kỳ hiện tại", "Tỷ số GDP danh nghĩa trên GDP thực nhân 100"], 0, "GDP thực"],
        ["Mô tả nào phù hợp với “CPI”?", ["Chỉ số chi phí của giỏ tiêu dùng cố định so với kỳ gốc", "Sản lượng kỳ hiện tại tính theo giá năm gốc", "Sự tăng lên của mức giá chung theo thời gian", "Tỷ số GDP danh nghĩa trên GDP thực nhân 100"], 0, "CPI"],
        ["Mô tả nào phù hợp với “Lạm phát”?", ["Sự tăng lên của mức giá chung theo thời gian", "Sản lượng kỳ hiện tại tính theo giá năm gốc", "Tỷ số GDP danh nghĩa trên GDP thực nhân 100", "Chỉ số chi phí của giỏ tiêu dùng cố định so với kỳ gốc"], 0, "Lạm phát"],
        ["Mô tả nào phù hợp với “Chỉ số giảm phát GDP”?", ["Sự tăng lên của mức giá chung theo thời gian", "Sản lượng kỳ hiện tại tính theo giá năm gốc", "Chỉ số chi phí của giỏ tiêu dùng cố định so với kỳ gốc", "Tỷ số GDP danh nghĩa trên GDP thực nhân 100"], 3, "Chỉ số giảm phát GDP"],
        ["Mô tả nào phù hợp với “GDP danh nghĩa”?", ["Sự tăng lên của mức giá chung theo thời gian", "Sản lượng kỳ hiện tại tính theo giá kỳ hiện tại", "Sản lượng kỳ hiện tại tính theo giá năm gốc", "Chỉ số chi phí của giỏ tiêu dùng cố định so với kỳ gốc"], 1, "GDP danh nghĩa"],
        ["Giỏ gốc giá 200, nay giá 220. Tính CPI.", ["110", "210", "230", "250"], 0, "CPI = 220 ÷ 200 × 100 = 110."],
        ["GDP thực từ 500 lên 520. Tăng bao nhiêu %?", ["6", "4", "8", "10"], 1, "Mức tăng / 500 × 100 = 4"],
        ["Giỏ gốc giá 200, nay giá 230. Tính CPI.", ["260", "220", "240", "115"], 3, "CPI = 230 ÷ 200 × 100 = 115."],
        ["GDP thực từ 500 lên 530. Tăng bao nhiêu %?", ["6", "10", "8", "12"], 0, "Mức tăng / 500 × 100 = 6"],
        ["Giỏ gốc giá 200, nay giá 240. Tính CPI.", ["230", "120", "250", "270"], 1, "CPI = 240 ÷ 200 × 100 = 120."],
        ["GDP thực từ 500 lên 540. Tăng bao nhiêu %?", ["6", "8", "12", "14"], 1, "Mức tăng / 500 × 100 = 8"],
        ["Giỏ gốc giá 200, nay giá 250. Tính CPI.", ["125", "240", "280", "260"], 0, "CPI = 250 ÷ 200 × 100 = 125."],
        ["GDP thực từ 500 lên 550. Tăng bao nhiêu %?", ["12", "14", "10", "8"], 2, "Mức tăng / 500 × 100 = 10"],
        ["Giỏ gốc giá 200, nay giá 260. Tính CPI.", ["130", "250", "270", "290"], 0, "CPI = 260 ÷ 200 × 100 = 130."],
        ["GDP thực từ 500 lên 560. Tăng bao nhiêu %?", ["18", "12", "16", "14"], 1, "Mức tăng / 500 × 100 = 12"]
      ], shortQuestions:[
        ["GDP danh nghĩa tăng có chắc sản lượng tăng?", "Không. Giá tăng đủ mạnh có thể làm GDP danh nghĩa tăng dù sản lượng giảm."],
        ["CPI từ 120 lên 126 có nghĩa gì?", "Giỏ hàng đắt hơn kỳ trước 6/120 = 5%, cao hơn năm gốc 26%."],
        ["Giảm lạm phát khác giảm phát thế nào?", "Giảm lạm phát là tốc độ tăng giá chậm lại. Giảm phát là mức giá chung giảm."],
        ["Giá điện thoại nhập khẩu tăng ảnh hưởng chỉ số nào trực tiếp?", "CPI nếu có trong giỏ. Chỉ số giảm phát GDP loại hàng nhập khẩu."],
        ["Khi nào tiền lương thực tế giảm?", "Khi lương danh nghĩa tăng chậm hơn mức giá chung."]
      ]},
      {title:"ECO 152 · Lao động", quizQuestions:[
        ["Tình trạng mất việc do tổng cầu suy giảm trong suy thoái. Đây là khái niệm nào?", ["Lực lượng lao động", "Thất nghiệp tạm thời", "Thất nghiệp chu kỳ", "Người thất nghiệp"], 2, "Thất nghiệp chu kỳ"],
        ["Tình trạng chưa có việc trong thời gian tìm nơi làm phù hợp khi đổi việc. Đây là khái niệm nào?", ["Thất nghiệp chu kỳ", "Người thất nghiệp", "Lực lượng lao động", "Thất nghiệp tạm thời"], 3, "Thất nghiệp tạm thời"],
        ["Tổng số người có việc và người thất nghiệp. Đây là khái niệm nào?", ["Thất nghiệp chu kỳ", "Người thất nghiệp", "Thất nghiệp cơ cấu", "Lực lượng lao động"], 3, "Lực lượng lao động"],
        ["Người không có việc, đang tìm việc và sẵn sàng làm việc. Đây là khái niệm nào?", ["Thất nghiệp tạm thời", "Thất nghiệp cơ cấu", "Người thất nghiệp", "Thất nghiệp chu kỳ"], 2, "Người thất nghiệp"],
        ["Tình trạng kỹ năng lao động không phù hợp với công nghệ mới. Đây là khái niệm nào?", ["Thất nghiệp cơ cấu", "Người thất nghiệp", "Thất nghiệp chu kỳ", "Thất nghiệp tạm thời"], 0, "Thất nghiệp cơ cấu"],
        ["Mô tả nào phù hợp với “Người thất nghiệp”?", ["Người không có việc, đang tìm việc và sẵn sàng làm việc", "Tình trạng chưa có việc trong thời gian tìm nơi làm phù hợp khi đổi việc", "Tổng số người có việc và người thất nghiệp", "Tình trạng mất việc do tổng cầu suy giảm trong suy thoái"], 0, "Người thất nghiệp"],
        ["Mô tả nào phù hợp với “Thất nghiệp tạm thời”?", ["Tình trạng chưa có việc trong thời gian tìm nơi làm phù hợp khi đổi việc", "Tình trạng kỹ năng lao động không phù hợp với công nghệ mới", "Người không có việc, đang tìm việc và sẵn sàng làm việc", "Tổng số người có việc và người thất nghiệp"], 0, "Thất nghiệp tạm thời"],
        ["Mô tả nào phù hợp với “Lực lượng lao động”?", ["Tổng số người có việc và người thất nghiệp", "Tình trạng mất việc do tổng cầu suy giảm trong suy thoái", "Người không có việc, đang tìm việc và sẵn sàng làm việc", "Tình trạng chưa có việc trong thời gian tìm nơi làm phù hợp khi đổi việc"], 0, "Lực lượng lao động"],
        ["Mô tả nào phù hợp với “Thất nghiệp cơ cấu”?", ["Tình trạng kỹ năng lao động không phù hợp với công nghệ mới", "Tình trạng chưa có việc trong thời gian tìm nơi làm phù hợp khi đổi việc", "Tình trạng mất việc do tổng cầu suy giảm trong suy thoái", "Người không có việc, đang tìm việc và sẵn sàng làm việc"], 0, "Thất nghiệp cơ cấu"],
        ["Mô tả nào phù hợp với “Thất nghiệp chu kỳ”?", ["Tổng số người có việc và người thất nghiệp", "Tình trạng chưa có việc trong thời gian tìm nơi làm phù hợp khi đổi việc", "Tình trạng mất việc do tổng cầu suy giảm trong suy thoái", "Người không có việc, đang tìm việc và sẵn sàng làm việc"], 2, "Thất nghiệp chu kỳ"],
        ["Lực lượng lao động 500, thất nghiệp 20. Tỷ lệ thất nghiệp (%)?", ["6", "4", "2", "10"], 1, "U / 500 × 100 = 4"],
        ["Có 350 người đi làm và 20 người thất nghiệp. Lực lượng lao động là bao nhiêu?", ["370", "400", "390", "360"], 0, "350 + U = 370"],
        ["Lực lượng lao động 500, thất nghiệp 30. Tỷ lệ thất nghiệp (%)?", ["10", "12", "6", "4"], 2, "U / 500 × 100 = 6"],
        ["Có 350 người đi làm và 30 người thất nghiệp. Lực lượng lao động là bao nhiêu?", ["400", "410", "380", "390"], 2, "350 + U = 380"],
        ["Lực lượng lao động 500, thất nghiệp 40. Tỷ lệ thất nghiệp (%)?", ["6", "12", "8", "10"], 2, "U / 500 × 100 = 8"],
        ["Có 350 người đi làm và 40 người thất nghiệp. Lực lượng lao động là bao nhiêu?", ["400", "390", "410", "380"], 1, "350 + U = 390"],
        ["Lực lượng lao động 500, thất nghiệp 50. Tỷ lệ thất nghiệp (%)?", ["16", "14", "10", "12"], 2, "U / 500 × 100 = 10"],
        ["Có 350 người đi làm và 50 người thất nghiệp. Lực lượng lao động là bao nhiêu?", ["430", "400", "410", "390"], 1, "350 + U = 400"],
        ["Lực lượng lao động 500, thất nghiệp 60. Tỷ lệ thất nghiệp (%)?", ["18", "12", "14", "16"], 1, "U / 500 × 100 = 12"],
        ["Có 350 người đi làm và 60 người thất nghiệp. Lực lượng lao động là bao nhiêu?", ["410", "400", "440", "420"], 0, "350 + U = 410"]
      ], shortQuestions:[
        ["Người bỏ tìm việc có được tính là thất nghiệp?", "Theo định nghĩa chuẩn trong bài, họ ra khỏi lực lượng lao động."],
        ["Vì sao toàn dụng lao động vẫn có thất nghiệp?", "Vẫn có người chuyển việc và người có kỹ năng chưa phù hợp."],
        ["Sinh viên làm thêm có thuộc lực lượng lao động?", "Có, nếu đáp ứng tiêu chí có việc làm trong kỳ khảo sát."],
        ["Đào tạo lại phù hợp loại thất nghiệp nào?", "Thất nghiệp cơ cấu vì đào tạo giúp kỹ năng phù hợp nhu cầu tuyển dụng."],
        ["Tỷ lệ thất nghiệp giảm có chắc số việc tăng?", "Không. Một số người thất nghiệp có thể ngừng tìm việc."]
      ]},
      {title:"ECO 152 · Tiêu dùng và tiết kiệm", quizQuestions:[
        ["Mức chi tiêu của hộ khi thu nhập khả dụng bằng 0. Đây là khái niệm nào?", ["Tiêu dùng tự định", "MPS", "Thu nhập khả dụng", "MPC"], 0, "Tiêu dùng tự định"],
        ["Mức thu nhập khả dụng tại đó tiết kiệm bằng 0. Đây là khái niệm nào?", ["MPS", "MPC", "Điểm hòa vốn của hộ", "Thu nhập khả dụng"], 2, "Điểm hòa vốn của hộ"],
        ["Phần thu nhập khả dụng tăng thêm được dùng để tiêu dùng. Đây là khái niệm nào?", ["MPC", "MPS", "Điểm hòa vốn của hộ", "Thu nhập khả dụng"], 0, "MPC"],
        ["Phần thu nhập khả dụng tăng thêm được tiết kiệm. Đây là khái niệm nào?", ["MPC", "Điểm hòa vốn của hộ", "Tiêu dùng tự định", "MPS"], 3, "MPS"],
        ["Thu nhập còn lại sau khi trừ thuế ròng. Đây là khái niệm nào?", ["Tiêu dùng tự định", "Thu nhập khả dụng", "MPS", "Điểm hòa vốn của hộ"], 1, "Thu nhập khả dụng"],
        ["Mô tả nào phù hợp với “Tiêu dùng tự định”?", ["Mức chi tiêu của hộ khi thu nhập khả dụng bằng 0", "Mức thu nhập khả dụng tại đó tiết kiệm bằng 0", "Phần thu nhập khả dụng tăng thêm được tiết kiệm", "Thu nhập còn lại sau khi trừ thuế ròng"], 0, "Tiêu dùng tự định"],
        ["Mô tả nào phù hợp với “MPC”?", ["Mức thu nhập khả dụng tại đó tiết kiệm bằng 0", "Phần thu nhập khả dụng tăng thêm được dùng để tiêu dùng", "Phần thu nhập khả dụng tăng thêm được tiết kiệm", "Thu nhập còn lại sau khi trừ thuế ròng"], 1, "MPC"],
        ["Mô tả nào phù hợp với “MPS”?", ["Mức chi tiêu của hộ khi thu nhập khả dụng bằng 0", "Phần thu nhập khả dụng tăng thêm được tiết kiệm", "Thu nhập còn lại sau khi trừ thuế ròng", "Mức thu nhập khả dụng tại đó tiết kiệm bằng 0"], 1, "MPS"],
        ["Mô tả nào phù hợp với “Điểm hòa vốn của hộ”?", ["Mức thu nhập khả dụng tại đó tiết kiệm bằng 0", "Thu nhập còn lại sau khi trừ thuế ròng", "Phần thu nhập khả dụng tăng thêm được dùng để tiêu dùng", "Mức chi tiêu của hộ khi thu nhập khả dụng bằng 0"], 0, "Điểm hòa vốn của hộ"],
        ["Mô tả nào phù hợp với “Thu nhập khả dụng”?", ["Phần thu nhập khả dụng tăng thêm được dùng để tiêu dùng", "Thu nhập còn lại sau khi trừ thuế ròng", "Phần thu nhập khả dụng tăng thêm được tiết kiệm", "Mức chi tiêu của hộ khi thu nhập khả dụng bằng 0"], 1, "Thu nhập khả dụng"],
        ["C=60+0,8Yd. Nếu Yd=20 thì C bằng bao nhiêu?", ["106", "96", "76", "86"], 2, "60 + 0,8 × Yd = 76"],
        ["Yd=300, C=220. Tính S.", ["100", "90", "80", "110"], 2, "Yd − C = 80"],
        ["C=60+0,8Yd. Nếu Yd=30 thì C bằng bao nhiêu?", ["114", "94", "74", "84"], 3, "60 + 0,8 × Yd = 84"],
        ["Yd=300, C=230. Tính S.", ["60", "90", "70", "100"], 2, "Yd − C = 70"],
        ["C=60+0,8Yd. Nếu Yd=40 thì C bằng bao nhiêu?", ["102", "122", "82", "92"], 3, "60 + 0,8 × Yd = 92"],
        ["Yd=300, C=240. Tính S.", ["70", "60", "90", "50"], 1, "Yd − C = 60"],
        ["C=60+0,8Yd. Nếu Yd=50 thì C bằng bao nhiêu?", ["110", "90", "100", "130"], 2, "60 + 0,8 × Yd = 100"],
        ["Yd=300, C=250. Tính S.", ["60", "50", "70", "80"], 1, "Yd − C = 50"],
        ["C=60+0,8Yd. Nếu Yd=60 thì C bằng bao nhiêu?", ["138", "118", "108", "98"], 2, "60 + 0,8 × Yd = 108"],
        ["Yd=300, C=260. Tính S.", ["50", "40", "70", "60"], 1, "Yd − C = 40"]
      ], shortQuestions:[
        ["Vì sao MPC + MPS = 1?", "Mỗi đồng thu nhập khả dụng tăng thêm được chia cho tiêu dùng và tiết kiệm."],
        ["Tiết kiệm âm được tài trợ thế nào?", "Hộ có thể vay hoặc dùng tài sản đã tích lũy."],
        ["MPC khác APC ở đâu?", "MPC = ΔC/ΔYd đo thay đổi biên. APC = C/Yd đo tỷ trọng bình quân."],
        ["Thuế khoán tăng 10 với MPC 0,8 tác động ban đầu ra sao?", "Ở Y cố định, Yd giảm 10, C giảm 8 và S giảm 2."],
        ["Hàm C dịch lên khi nào?", "Khi tiêu dùng tự định tăng, hộ chi nhiều hơn tại cùng Yd."]
      ]},
      {title:"ECO 152 · Cân bằng hàng hóa", quizQuestions:[
        ["Tổng C + I + G + X − IM theo kế hoạch. Đây là khái niệm nào?", ["Khuynh hướng đầu tư biên", "Tồn kho ngoài dự kiến tăng", "Sản lượng cân bằng", "Chi tiêu dự kiến"], 3, "Chi tiêu dự kiến"],
        ["Mức Y tại đó chi tiêu dự kiến bằng sản lượng. Đây là khái niệm nào?", ["Khuynh hướng đầu tư biên", "Tồn kho ngoài dự kiến tăng", "Sản lượng cân bằng", "Chi tiêu dự kiến"], 2, "Sản lượng cân bằng"],
        ["Mức đầu tư tăng thêm khi sản lượng tăng một đơn vị, giữ lãi suất cố định. Đây là khái niệm nào?", ["Tồn kho ngoài dự kiến tăng", "Chi tiêu dự kiến", "Số nhân chi tiêu", "Khuynh hướng đầu tư biên"], 3, "Khuynh hướng đầu tư biên"],
        ["Mức tăng của Y cân bằng khi chi tự định tăng một đơn vị. Đây là khái niệm nào?", ["Chi tiêu dự kiến", "Tồn kho ngoài dự kiến tăng", "Số nhân chi tiêu", "Khuynh hướng đầu tư biên"], 2, "Số nhân chi tiêu"],
        ["Hệ quả trực tiếp khi sản lượng vượt chi tiêu dự kiến. Đây là khái niệm nào?", ["Khuynh hướng đầu tư biên", "Số nhân chi tiêu", "Chi tiêu dự kiến", "Tồn kho ngoài dự kiến tăng"], 3, "Tồn kho ngoài dự kiến tăng"],
        ["Mô tả nào phù hợp với “Sản lượng cân bằng”?", ["Hệ quả trực tiếp khi sản lượng vượt chi tiêu dự kiến", "Mức đầu tư tăng thêm khi sản lượng tăng một đơn vị, giữ lãi suất cố định", "Mức tăng của Y cân bằng khi chi tự định tăng một đơn vị", "Mức Y tại đó chi tiêu dự kiến bằng sản lượng"], 3, "Sản lượng cân bằng"],
        ["Mô tả nào phù hợp với “Chi tiêu dự kiến”?", ["Mức đầu tư tăng thêm khi sản lượng tăng một đơn vị, giữ lãi suất cố định", "Tổng C + I + G + X − IM theo kế hoạch", "Hệ quả trực tiếp khi sản lượng vượt chi tiêu dự kiến", "Mức Y tại đó chi tiêu dự kiến bằng sản lượng"], 1, "Chi tiêu dự kiến"],
        ["Mô tả nào phù hợp với “Số nhân chi tiêu”?", ["Mức Y tại đó chi tiêu dự kiến bằng sản lượng", "Mức tăng của Y cân bằng khi chi tự định tăng một đơn vị", "Hệ quả trực tiếp khi sản lượng vượt chi tiêu dự kiến", "Tổng C + I + G + X − IM theo kế hoạch"], 1, "Số nhân chi tiêu"],
        ["Mô tả nào phù hợp với “Khuynh hướng đầu tư biên”?", ["Mức tăng của Y cân bằng khi chi tự định tăng một đơn vị", "Mức Y tại đó chi tiêu dự kiến bằng sản lượng", "Tổng C + I + G + X − IM theo kế hoạch", "Mức đầu tư tăng thêm khi sản lượng tăng một đơn vị, giữ lãi suất cố định"], 3, "Khuynh hướng đầu tư biên"],
        ["Mô tả nào phù hợp với “Tồn kho ngoài dự kiến tăng”?", ["Mức đầu tư tăng thêm khi sản lượng tăng một đơn vị, giữ lãi suất cố định", "Hệ quả trực tiếp khi sản lượng vượt chi tiêu dự kiến", "Tổng C + I + G + X − IM theo kế hoạch", "Mức Y tại đó chi tiêu dự kiến bằng sản lượng"], 1, "Tồn kho ngoài dự kiến tăng"],
        ["AE=20+0,75Y. Tính Y cân bằng.", ["110", "80", "70", "100"], 1, "Chi tự định / (1 − 0,75) = 80"],
        ["Y=500, AE=420. Tồn kho ngoài dự kiến tăng bao nhiêu?", ["100", "90", "70", "80"], 3, "Y − AE = 80"],
        ["AE=30+0,75Y. Tính Y cân bằng.", ["140", "120", "110", "150"], 1, "Chi tự định / (1 − 0,75) = 120"],
        ["Y=500, AE=430. Tồn kho ngoài dự kiến tăng bao nhiêu?", ["80", "60", "70", "90"], 2, "Y − AE = 70"],
        ["AE=40+0,75Y. Tính Y cân bằng.", ["180", "190", "160", "150"], 2, "Chi tự định / (1 − 0,75) = 160"],
        ["Y=500, AE=440. Tồn kho ngoài dự kiến tăng bao nhiêu?", ["50", "80", "60", "90"], 2, "Y − AE = 60"],
        ["AE=50+0,75Y. Tính Y cân bằng.", ["200", "230", "190", "220"], 0, "Chi tự định / (1 − 0,75) = 200"],
        ["Y=500, AE=450. Tồn kho ngoài dự kiến tăng bao nhiêu?", ["50", "60", "80", "40"], 0, "Y − AE = 50"],
        ["AE=60+0,75Y. Tính Y cân bằng.", ["270", "240", "250", "260"], 1, "Chi tự định / (1 − 0,75) = 240"],
        ["Y=500, AE=460. Tồn kho ngoài dự kiến tăng bao nhiêu?", ["40", "70", "50", "60"], 0, "Y − AE = 40"]
      ], shortQuestions:[
        ["Nếu AE lớn hơn Y, doanh nghiệp sẽ làm gì?", "Tồn kho giảm ngoài dự kiến, tạo động lực tăng sản xuất."],
        ["Vì sao số nhân có thể lớn hơn 1?", "Chi tiêu ban đầu tạo thu nhập, từ đó phát sinh thêm nhiều vòng tiêu dùng."],
        ["Tăng MPS tác động đến số nhân thế nào?", "Ở mô hình đơn giản k = 1/MPS, nên MPS tăng làm k giảm."],
        ["Y cân bằng có luôn là Y tiềm năng?", "Không. Chi tiêu dự kiến có thể bằng sản lượng ở mức thấp hơn tiềm năng."],
        ["Vì sao nhập khẩu làm số nhân nhỏ đi?", "Một phần chi tăng thêm mua sản phẩm nước ngoài nên tạo ít thu nhập trong nước hơn."]
      ]},
      {title:"ECO 152 · Chính sách tài khóa", quizQuestions:[
        ["Tình trạng chi mua của chính phủ lớn hơn thuế ròng. Đây là khái niệm nào?", ["Tài khóa mở rộng", "Tài khóa thắt chặt", "Thuế suất biên", "Thâm hụt ngân sách"], 3, "Thâm hụt ngân sách"],
        ["Biện pháp tăng thuế khi giữ chi tiêu công cố định. Đây là khái niệm nào?", ["Thâm hụt ngân sách", "Thuế suất biên", "Tài khóa mở rộng", "Tài khóa thắt chặt"], 3, "Tài khóa thắt chặt"],
        ["Cơ chế thuế và trợ cấp tự điều chỉnh theo chu kỳ mà không cần quyết định mới. Đây là khái niệm nào?", ["Tài khóa thắt chặt", "Tài khóa mở rộng", "Thâm hụt ngân sách", "Ổn định tự động"], 3, "Ổn định tự động"],
        ["Biện pháp tăng mua sắm công khi giữ thuế cố định. Đây là khái niệm nào?", ["Ổn định tự động", "Thâm hụt ngân sách", "Thuế suất biên", "Tài khóa mở rộng"], 3, "Tài khóa mở rộng"],
        ["Phần thuế tăng thêm khi thu nhập tăng một đơn vị. Đây là khái niệm nào?", ["Thâm hụt ngân sách", "Thuế suất biên", "Tài khóa thắt chặt", "Ổn định tự động"], 1, "Thuế suất biên"],
        ["Mô tả nào phù hợp với “Ổn định tự động”?", ["Biện pháp tăng mua sắm công khi giữ thuế cố định", "Tình trạng chi mua của chính phủ lớn hơn thuế ròng", "Cơ chế thuế và trợ cấp tự điều chỉnh theo chu kỳ mà không cần quyết định mới", "Phần thuế tăng thêm khi thu nhập tăng một đơn vị"], 2, "Ổn định tự động"],
        ["Mô tả nào phù hợp với “Tài khóa thắt chặt”?", ["Phần thuế tăng thêm khi thu nhập tăng một đơn vị", "Tình trạng chi mua của chính phủ lớn hơn thuế ròng", "Biện pháp tăng thuế khi giữ chi tiêu công cố định", "Biện pháp tăng mua sắm công khi giữ thuế cố định"], 2, "Tài khóa thắt chặt"],
        ["Mô tả nào phù hợp với “Thuế suất biên”?", ["Phần thuế tăng thêm khi thu nhập tăng một đơn vị", "Biện pháp tăng mua sắm công khi giữ thuế cố định", "Biện pháp tăng thuế khi giữ chi tiêu công cố định", "Cơ chế thuế và trợ cấp tự điều chỉnh theo chu kỳ mà không cần quyết định mới"], 0, "Thuế suất biên"],
        ["Mô tả nào phù hợp với “Tài khóa mở rộng”?", ["Biện pháp tăng mua sắm công khi giữ thuế cố định", "Tình trạng chi mua của chính phủ lớn hơn thuế ròng", "Phần thuế tăng thêm khi thu nhập tăng một đơn vị", "Cơ chế thuế và trợ cấp tự điều chỉnh theo chu kỳ mà không cần quyết định mới"], 0, "Tài khóa mở rộng"],
        ["Mô tả nào phù hợp với “Thâm hụt ngân sách”?", ["Biện pháp tăng mua sắm công khi giữ thuế cố định", "Phần thuế tăng thêm khi thu nhập tăng một đơn vị", "Cơ chế thuế và trợ cấp tự điều chỉnh theo chu kỳ mà không cần quyết định mới", "Tình trạng chi mua của chính phủ lớn hơn thuế ròng"], 3, "Thâm hụt ngân sách"],
        ["T=20+0,2Y. Với Y=520, thuế bằng bao nhiêu?", ["144", "124", "134", "154"], 1, "20 + 0,2 × Y = 124"],
        ["Số nhân G bằng 3. Tăng G thêm 20 làm Y tăng bao nhiêu?", ["60", "90", "80", "50"], 0, "3 × ΔG = 60"],
        ["T=20+0,2Y. Với Y=530, thuế bằng bao nhiêu?", ["126", "156", "146", "136"], 0, "20 + 0,2 × Y = 126"],
        ["Số nhân G bằng 3. Tăng G thêm 30 làm Y tăng bao nhiêu?", ["110", "100", "90", "80"], 2, "3 × ΔG = 90"],
        ["T=20+0,2Y. Với Y=540, thuế bằng bao nhiêu?", ["128", "138", "158", "148"], 0, "20 + 0,2 × Y = 128"],
        ["Số nhân G bằng 3. Tăng G thêm 40 làm Y tăng bao nhiêu?", ["120", "110", "130", "140"], 0, "3 × ΔG = 120"],
        ["T=20+0,2Y. Với Y=550, thuế bằng bao nhiêu?", ["150", "160", "130", "140"], 2, "20 + 0,2 × Y = 130"],
        ["Số nhân G bằng 3. Tăng G thêm 50 làm Y tăng bao nhiêu?", ["150", "140", "180", "160"], 0, "3 × ΔG = 150"],
        ["T=20+0,2Y. Với Y=560, thuế bằng bao nhiêu?", ["162", "132", "142", "152"], 1, "20 + 0,2 × Y = 132"],
        ["Số nhân G bằng 3. Tăng G thêm 60 làm Y tăng bao nhiêu?", ["170", "200", "180", "210"], 2, "3 × ΔG = 180"]
      ], shortQuestions:[
        ["Giảm thuế kích cầu qua kênh nào?", "Yd tăng làm C tăng, kéo chi dự kiến và sản lượng cân bằng tăng."],
        ["Vì sao kT thường âm?", "Thuế tăng làm giảm Yd và tiêu dùng khi MPC dương."],
        ["Phân biệt thâm hụt với nợ công.", "Thâm hụt là dòng thiếu hụt trong kỳ. Nợ công là số dư tại một thời điểm."],
        ["Tăng G và T khoán bằng nhau có tác động gì?", "Trong mô hình đóng, I cố định và giá cố định, kG + kT = 1 nên Y tăng bằng ΔG."],
        ["Ví dụ về ổn định tự động?", "Khi thu nhập giảm, thuế theo thu nhập giảm, hạn chế mức giảm Yd."]
      ]},
      {title:"ECO 152 · Tiền tệ và ngân hàng", quizQuestions:[
        ["Tỷ số giữa cung tiền và tiền cơ sở. Đây là khái niệm nào?", ["Nghiệp vụ thị trường mở", "Tiền cơ sở", "Dự trữ bắt buộc", "Số nhân tiền"], 3, "Số nhân tiền"],
        ["Tổng tiền mặt ngoài ngân hàng và dự trữ ngân hàng. Đây là khái niệm nào?", ["Tiền cơ sở", "Nghiệp vụ thị trường mở", "Cầu tiền giao dịch", "Dự trữ bắt buộc"], 0, "Tiền cơ sở"],
        ["Nhu cầu giữ phương tiện thanh toán cho các khoản mua bán thường ngày. Đây là khái niệm nào?", ["Cầu tiền giao dịch", "Số nhân tiền", "Nghiệp vụ thị trường mở", "Dự trữ bắt buộc"], 0, "Cầu tiền giao dịch"],
        ["Lượng tiền ngân hàng phải giữ theo tỷ lệ quy định trên tiền gửi thuộc diện dự trữ. Đây là khái niệm nào?", ["Dự trữ bắt buộc", "Tiền cơ sở", "Nghiệp vụ thị trường mở", "Cầu tiền giao dịch"], 0, "Dự trữ bắt buộc"],
        ["Hoạt động mua bán giấy tờ có giá của ngân hàng trung ương. Đây là khái niệm nào?", ["Dự trữ bắt buộc", "Số nhân tiền", "Nghiệp vụ thị trường mở", "Cầu tiền giao dịch"], 2, "Nghiệp vụ thị trường mở"],
        ["Mô tả nào phù hợp với “Dự trữ bắt buộc”?", ["Tỷ số giữa cung tiền và tiền cơ sở", "Lượng tiền ngân hàng phải giữ theo tỷ lệ quy định trên tiền gửi thuộc diện dự trữ", "Nhu cầu giữ phương tiện thanh toán cho các khoản mua bán thường ngày", "Hoạt động mua bán giấy tờ có giá của ngân hàng trung ương"], 1, "Dự trữ bắt buộc"],
        ["Mô tả nào phù hợp với “Nghiệp vụ thị trường mở”?", ["Lượng tiền ngân hàng phải giữ theo tỷ lệ quy định trên tiền gửi thuộc diện dự trữ", "Hoạt động mua bán giấy tờ có giá của ngân hàng trung ương", "Tổng tiền mặt ngoài ngân hàng và dự trữ ngân hàng", "Nhu cầu giữ phương tiện thanh toán cho các khoản mua bán thường ngày"], 1, "Nghiệp vụ thị trường mở"],
        ["Mô tả nào phù hợp với “Cầu tiền giao dịch”?", ["Nhu cầu giữ phương tiện thanh toán cho các khoản mua bán thường ngày", "Tổng tiền mặt ngoài ngân hàng và dự trữ ngân hàng", "Tỷ số giữa cung tiền và tiền cơ sở", "Lượng tiền ngân hàng phải giữ theo tỷ lệ quy định trên tiền gửi thuộc diện dự trữ"], 0, "Cầu tiền giao dịch"],
        ["Mô tả nào phù hợp với “Tiền cơ sở”?", ["Tổng tiền mặt ngoài ngân hàng và dự trữ ngân hàng", "Tỷ số giữa cung tiền và tiền cơ sở", "Lượng tiền ngân hàng phải giữ theo tỷ lệ quy định trên tiền gửi thuộc diện dự trữ", "Nhu cầu giữ phương tiện thanh toán cho các khoản mua bán thường ngày"], 0, "Tiền cơ sở"],
        ["Mô tả nào phù hợp với “Số nhân tiền”?", ["Tỷ số giữa cung tiền và tiền cơ sở", "Nhu cầu giữ phương tiện thanh toán cho các khoản mua bán thường ngày", "Hoạt động mua bán giấy tờ có giá của ngân hàng trung ương", "Tổng tiền mặt ngoài ngân hàng và dự trữ ngân hàng"], 0, "Số nhân tiền"],
        ["Tiền gửi 1.000, dự trữ bắt buộc 20%. Tính số tiền phải dự trữ.", ["200", "210", "220", "230"], 0, "1.000 × tỷ lệ dự trữ = 200"],
        ["Tiền cơ sở 20, số nhân tiền 5. Tính cung tiền.", ["120", "110", "90", "100"], 3, "5 × tiền cơ sở = 100"],
        ["Tiền gửi 1.000, dự trữ bắt buộc 30%. Tính số tiền phải dự trữ.", ["310", "290", "330", "300"], 3, "1.000 × tỷ lệ dự trữ = 300"],
        ["Tiền cơ sở 30, số nhân tiền 5. Tính cung tiền.", ["150", "180", "170", "160"], 0, "5 × tiền cơ sở = 150"],
        ["Tiền gửi 1.000, dự trữ bắt buộc 40%. Tính số tiền phải dự trữ.", ["390", "430", "410", "400"], 3, "1.000 × tỷ lệ dự trữ = 400"],
        ["Tiền cơ sở 40, số nhân tiền 5. Tính cung tiền.", ["190", "200", "220", "210"], 1, "5 × tiền cơ sở = 200"],
        ["Tiền gửi 1.000, dự trữ bắt buộc 50%. Tính số tiền phải dự trữ.", ["490", "500", "530", "510"], 1, "1.000 × tỷ lệ dự trữ = 500"],
        ["Tiền cơ sở 50, số nhân tiền 5. Tính cung tiền.", ["240", "260", "270", "250"], 3, "5 × tiền cơ sở = 250"],
        ["Tiền gửi 1.000, dự trữ bắt buộc 60%. Tính số tiền phải dự trữ.", ["620", "610", "590", "600"], 3, "1.000 × tỷ lệ dự trữ = 600"],
        ["Tiền cơ sở 60, số nhân tiền 5. Tính cung tiền.", ["310", "290", "300", "330"], 2, "5 × tiền cơ sở = 300"]
      ], shortQuestions:[
        ["Ngân hàng trung ương bán trái phiếu có tác động gì?", "Khi các yếu tố khác giữ nguyên, tiền cơ sở giảm và lãi suất chịu áp lực tăng."],
        ["Vì sao giữ tiền mặt làm giảm khả năng tạo tiền gửi?", "Tiền giữ ngoài ngân hàng không quay lại làm cơ sở cho vòng cho vay tiếp theo."],
        ["Cầu tiền thay đổi thế nào khi Y tăng?", "Ở cùng lãi suất, nhu cầu giao dịch tăng nên cầu tiền thường tăng."],
        ["Khi nào dùng m = 1/rr?", "Mô hình không có tiền mặt ngoài ngân hàng và không có dự trữ vượt mức."],
        ["Vì sao lãi suất cao làm giảm cầu tiền?", "Giữ tiền không sinh lãi khiến người giữ bỏ lỡ thu nhập lãi lớn hơn."]
      ]},
      {title:"ECO 152 · Mô hình IS–LM", quizQuestions:[
        ["Hiện tượng đầu tư tư nhân giảm do lãi suất tăng sau khi chính phủ tăng chi. Đây là khái niệm nào?", ["Đường LM", "Bẫy thanh khoản", "Giao điểm IS và LM", "Hiệu ứng lấn át"], 3, "Hiệu ứng lấn át"],
        ["Trường hợp cầu tiền cực kỳ nhạy với lãi suất ở mức rất thấp. Đây là khái niệm nào?", ["Bẫy thanh khoản", "Đường IS", "Hiệu ứng lấn át", "Đường LM"], 0, "Bẫy thanh khoản"],
        ["Trạng thái hai thị trường hàng hóa và tiền tệ cùng cân bằng. Đây là khái niệm nào?", ["Bẫy thanh khoản", "Hiệu ứng lấn át", "Đường LM", "Giao điểm IS và LM"], 3, "Giao điểm IS và LM"],
        ["Tập hợp các cặp sản lượng và lãi suất làm thị trường tiền tệ cân bằng. Đây là khái niệm nào?", ["Hiệu ứng lấn át", "Giao điểm IS và LM", "Đường LM", "Đường IS"], 2, "Đường LM"],
        ["Tập hợp các cặp sản lượng và lãi suất làm thị trường hàng hóa cân bằng. Đây là khái niệm nào?", ["Hiệu ứng lấn át", "Giao điểm IS và LM", "Đường IS", "Đường LM"], 2, "Đường IS"],
        ["Mô tả nào phù hợp với “Đường LM”?", ["Hiện tượng đầu tư tư nhân giảm do lãi suất tăng sau khi chính phủ tăng chi", "Tập hợp các cặp sản lượng và lãi suất làm thị trường tiền tệ cân bằng", "Trạng thái hai thị trường hàng hóa và tiền tệ cùng cân bằng", "Tập hợp các cặp sản lượng và lãi suất làm thị trường hàng hóa cân bằng"], 1, "Đường LM"],
        ["Mô tả nào phù hợp với “Giao điểm IS và LM”?", ["Tập hợp các cặp sản lượng và lãi suất làm thị trường hàng hóa cân bằng", "Hiện tượng đầu tư tư nhân giảm do lãi suất tăng sau khi chính phủ tăng chi", "Tập hợp các cặp sản lượng và lãi suất làm thị trường tiền tệ cân bằng", "Trạng thái hai thị trường hàng hóa và tiền tệ cùng cân bằng"], 3, "Giao điểm IS và LM"],
        ["Mô tả nào phù hợp với “Bẫy thanh khoản”?", ["Tập hợp các cặp sản lượng và lãi suất làm thị trường hàng hóa cân bằng", "Tập hợp các cặp sản lượng và lãi suất làm thị trường tiền tệ cân bằng", "Trường hợp cầu tiền cực kỳ nhạy với lãi suất ở mức rất thấp", "Trạng thái hai thị trường hàng hóa và tiền tệ cùng cân bằng"], 2, "Bẫy thanh khoản"],
        ["Mô tả nào phù hợp với “Hiệu ứng lấn át”?", ["Hiện tượng đầu tư tư nhân giảm do lãi suất tăng sau khi chính phủ tăng chi", "Trường hợp cầu tiền cực kỳ nhạy với lãi suất ở mức rất thấp", "Tập hợp các cặp sản lượng và lãi suất làm thị trường hàng hóa cân bằng", "Trạng thái hai thị trường hàng hóa và tiền tệ cùng cân bằng"], 0, "Hiệu ứng lấn át"],
        ["Mô tả nào phù hợp với “Đường IS”?", ["Trường hợp cầu tiền cực kỳ nhạy với lãi suất ở mức rất thấp", "Tập hợp các cặp sản lượng và lãi suất làm thị trường tiền tệ cân bằng", "Tập hợp các cặp sản lượng và lãi suất làm thị trường hàng hóa cân bằng", "Hiện tượng đầu tư tư nhân giảm do lãi suất tăng sau khi chính phủ tăng chi"], 2, "Đường IS"],
        ["IS có Y=900−10r. Tính Y khi r=20 (đơn vị điểm %).", ["720", "730", "700", "690"], 2, "900 − 10r = 700"],
        ["LM có Y=200+20r. Tính Y khi r=20 (đơn vị điểm %).", ["610", "600", "630", "620"], 1, "200 + 20r = 600"],
        ["IS có Y=900−10r. Tính Y khi r=30 (đơn vị điểm %).", ["610", "590", "600", "620"], 2, "900 − 10r = 600"],
        ["LM có Y=200+20r. Tính Y khi r=30 (đơn vị điểm %).", ["820", "790", "810", "800"], 3, "200 + 20r = 800"],
        ["IS có Y=900−10r. Tính Y khi r=40 (đơn vị điểm %).", ["490", "510", "530", "500"], 3, "900 − 10r = 500"],
        ["LM có Y=200+20r. Tính Y khi r=40 (đơn vị điểm %).", ["1000", "1010", "990", "1020"], 0, "200 + 20r = 1000"],
        ["IS có Y=900−10r. Tính Y khi r=50 (đơn vị điểm %).", ["400", "410", "420", "430"], 0, "900 − 10r = 400"],
        ["LM có Y=200+20r. Tính Y khi r=50 (đơn vị điểm %).", ["1190", "1200", "1220", "1210"], 1, "200 + 20r = 1200"],
        ["IS có Y=900−10r. Tính Y khi r=60 (đơn vị điểm %).", ["310", "330", "300", "290"], 2, "900 − 10r = 300"],
        ["LM có Y=200+20r. Tính Y khi r=60 (đơn vị điểm %).", ["1400", "1430", "1410", "1390"], 0, "200 + 20r = 1400"]
      ], shortQuestions:[
        ["Vì sao IS dốc xuống?", "r tăng làm I giảm, kéo chi dự kiến và Y cân bằng giảm."],
        ["Vì sao LM thường dốc lên?", "Y tăng làm cầu tiền tăng. Với cung tiền thực cố định, r phải tăng để cân bằng."],
        ["Tăng G làm đường nào dịch chuyển?", "IS dịch phải. Nếu cung tiền thực và hàm cầu tiền giữ nguyên thì LM không đổi."],
        ["Cung tiền thực tăng làm cân bằng thay đổi thế nào?", "LM dịch phải, r giảm và Y tăng trong trường hợp thông thường."],
        ["Vẽ giao điểm IS–LM như thế nào?", "Đặt Y trên trục ngang, r trên trục đứng. Lấy hai điểm mỗi đường rồi nối và chiếu giao điểm lên hai trục."]
      ]},
      {title:"ECO 152 · Tổng cầu và tổng cung", quizQuestions:[
        ["Giá chung tăng do cú sốc bất lợi từ chi phí đầu vào. Đây là khái niệm nào?", ["Sản lượng tiềm năng", "Lạm phát chi phí đẩy", "Lạm phát cầu kéo", "Tổng cung ngắn hạn"], 1, "Lạm phát chi phí đẩy"],
        ["Quan hệ giữa mức giá và lượng sản phẩm trong nước được dự định mua. Đây là khái niệm nào?", ["Lạm phát chi phí đẩy", "Sản lượng tiềm năng", "Tổng cung ngắn hạn", "Tổng cầu"], 3, "Tổng cầu"],
        ["Giá chung tăng do tổng cầu mở rộng khi cung ngắn hạn dốc lên. Đây là khái niệm nào?", ["Sản lượng tiềm năng", "Tổng cung ngắn hạn", "Lạm phát cầu kéo", "Lạm phát chi phí đẩy"], 2, "Lạm phát cầu kéo"],
        ["Mức sản lượng bền vững tại tỷ lệ thất nghiệp tự nhiên. Đây là khái niệm nào?", ["Tổng cầu", "Tổng cung ngắn hạn", "Sản lượng tiềm năng", "Lạm phát chi phí đẩy"], 2, "Sản lượng tiềm năng"],
        ["Quan hệ giữa mức giá và sản lượng doanh nghiệp cung ứng khi một số giá đầu vào còn cứng nhắc. Đây là khái niệm nào?", ["Tổng cung ngắn hạn", "Lạm phát chi phí đẩy", "Lạm phát cầu kéo", "Tổng cầu"], 0, "Tổng cung ngắn hạn"],
        ["Mô tả nào phù hợp với “Lạm phát chi phí đẩy”?", ["Giá chung tăng do tổng cầu mở rộng khi cung ngắn hạn dốc lên", "Mức sản lượng bền vững tại tỷ lệ thất nghiệp tự nhiên", "Giá chung tăng do cú sốc bất lợi từ chi phí đầu vào", "Quan hệ giữa mức giá và lượng sản phẩm trong nước được dự định mua"], 2, "Lạm phát chi phí đẩy"],
        ["Mô tả nào phù hợp với “Tổng cung ngắn hạn”?", ["Quan hệ giữa mức giá và lượng sản phẩm trong nước được dự định mua", "Quan hệ giữa mức giá và sản lượng doanh nghiệp cung ứng khi một số giá đầu vào còn cứng nhắc", "Giá chung tăng do tổng cầu mở rộng khi cung ngắn hạn dốc lên", "Giá chung tăng do cú sốc bất lợi từ chi phí đầu vào"], 1, "Tổng cung ngắn hạn"],
        ["Mô tả nào phù hợp với “Lạm phát cầu kéo”?", ["Mức sản lượng bền vững tại tỷ lệ thất nghiệp tự nhiên", "Giá chung tăng do tổng cầu mở rộng khi cung ngắn hạn dốc lên", "Quan hệ giữa mức giá và lượng sản phẩm trong nước được dự định mua", "Quan hệ giữa mức giá và sản lượng doanh nghiệp cung ứng khi một số giá đầu vào còn cứng nhắc"], 1, "Lạm phát cầu kéo"],
        ["Mô tả nào phù hợp với “Tổng cầu”?", ["Giá chung tăng do tổng cầu mở rộng khi cung ngắn hạn dốc lên", "Quan hệ giữa mức giá và lượng sản phẩm trong nước được dự định mua", "Giá chung tăng do cú sốc bất lợi từ chi phí đầu vào", "Quan hệ giữa mức giá và sản lượng doanh nghiệp cung ứng khi một số giá đầu vào còn cứng nhắc"], 1, "Tổng cầu"],
        ["Mô tả nào phù hợp với “Sản lượng tiềm năng”?", ["Mức sản lượng bền vững tại tỷ lệ thất nghiệp tự nhiên", "Giá chung tăng do cú sốc bất lợi từ chi phí đầu vào", "Giá chung tăng do tổng cầu mở rộng khi cung ngắn hạn dốc lên", "Quan hệ giữa mức giá và lượng sản phẩm trong nước được dự định mua"], 0, "Sản lượng tiềm năng"],
        ["Y tiềm năng 800, Y thực tế 720. Thiếu hụt sản lượng bao nhiêu?", ["110", "100", "80", "90"], 2, "800 − Y thực tế = 80"],
        ["AD có Y=1.000−2P. Khi P tăng 20 đơn vị, lượng cầu giảm bao nhiêu?", ["60", "70", "40", "30"], 2, "2 × mức tăng P = 40"],
        ["Y tiềm năng 800, Y thực tế 730. Thiếu hụt sản lượng bao nhiêu?", ["80", "90", "100", "70"], 3, "800 − Y thực tế = 70"],
        ["AD có Y=1.000−2P. Khi P tăng 30 đơn vị, lượng cầu giảm bao nhiêu?", ["60", "50", "90", "70"], 0, "2 × mức tăng P = 60"],
        ["Y tiềm năng 800, Y thực tế 740. Thiếu hụt sản lượng bao nhiêu?", ["80", "90", "60", "70"], 2, "800 − Y thực tế = 60"],
        ["AD có Y=1.000−2P. Khi P tăng 40 đơn vị, lượng cầu giảm bao nhiêu?", ["100", "80", "110", "90"], 1, "2 × mức tăng P = 80"],
        ["Y tiềm năng 800, Y thực tế 750. Thiếu hụt sản lượng bao nhiêu?", ["80", "70", "60", "50"], 3, "800 − Y thực tế = 50"],
        ["AD có Y=1.000−2P. Khi P tăng 50 đơn vị, lượng cầu giảm bao nhiêu?", ["130", "100", "120", "90"], 1, "2 × mức tăng P = 100"],
        ["Y tiềm năng 800, Y thực tế 760. Thiếu hụt sản lượng bao nhiêu?", ["70", "50", "60", "40"], 3, "800 − Y thực tế = 40"],
        ["AD có Y=1.000−2P. Khi P tăng 60 đơn vị, lượng cầu giảm bao nhiêu?", ["130", "120", "110", "150"], 1, "2 × mức tăng P = 120"]
      ], shortQuestions:[
        ["Giá dầu tăng mạnh có thể gây hậu quả gì?", "SRAS dịch trái, giá tăng và sản lượng giảm nếu AD giữ nguyên."],
        ["Phân biệt dịch chuyển AD và di chuyển dọc AD.", "Thay đổi P gây di chuyển dọc đường. Thay đổi chi tự định gây dịch chuyển đường."],
        ["Vì sao LRAS thẳng đứng trong mô hình chuẩn?", "Sản lượng dài hạn do nguồn lực và công nghệ quyết định, độc lập với mức giá chung."],
        ["Khoảng cách suy thoái xuất hiện khi nào?", "Khi Y thực tế thấp hơn Y tiềm năng. Độ thiếu hụt là Y tiềm năng trừ Y thực tế."],
        ["Năng suất tăng tác động đến tổng cung thế nào?", "Chi phí đơn vị có thể giảm và năng lực sản xuất tăng, làm tổng cung dịch phải."]
      ]},
      {title:"ECO 152 · Kinh tế mở", quizQuestions:[
        ["Lượng nhập khẩu tăng thêm khi thu nhập tăng một đơn vị. Đây là khái niệm nào?", ["Rò rỉ", "Bơm vào", "Khuynh hướng nhập khẩu biên", "Nội tệ mất giá"], 2, "Khuynh hướng nhập khẩu biên"],
        ["Phần thu nhập đi vào tiết kiệm, thuế ròng và nhập khẩu trong mô hình dòng chu chuyển. Đây là khái niệm nào?", ["Khuynh hướng nhập khẩu biên", "Xuất khẩu ròng", "Nội tệ mất giá", "Rò rỉ"], 3, "Rò rỉ"],
        ["Chênh lệch giữa xuất khẩu và nhập khẩu hàng hóa, dịch vụ. Đây là khái niệm nào?", ["Nội tệ mất giá", "Rò rỉ", "Khuynh hướng nhập khẩu biên", "Xuất khẩu ròng"], 3, "Xuất khẩu ròng"],
        ["Nhóm khoản chi gồm đầu tư, mua sắm công và xuất khẩu trong dòng chu chuyển. Đây là khái niệm nào?", ["Rò rỉ", "Bơm vào", "Nội tệ mất giá", "Xuất khẩu ròng"], 1, "Bơm vào"],
        ["Biến động khiến cần nhiều nội tệ hơn để mua một đơn vị ngoại tệ trên thị trường. Đây là khái niệm nào?", ["Rò rỉ", "Xuất khẩu ròng", "Khuynh hướng nhập khẩu biên", "Nội tệ mất giá"], 3, "Nội tệ mất giá"],
        ["Mô tả nào phù hợp với “Xuất khẩu ròng”?", ["Biến động khiến cần nhiều nội tệ hơn để mua một đơn vị ngoại tệ trên thị trường", "Nhóm khoản chi gồm đầu tư, mua sắm công và xuất khẩu trong dòng chu chuyển", "Chênh lệch giữa xuất khẩu và nhập khẩu hàng hóa, dịch vụ", "Phần thu nhập đi vào tiết kiệm, thuế ròng và nhập khẩu trong mô hình dòng chu chuyển"], 2, "Xuất khẩu ròng"],
        ["Mô tả nào phù hợp với “Nội tệ mất giá”?", ["Chênh lệch giữa xuất khẩu và nhập khẩu hàng hóa, dịch vụ", "Phần thu nhập đi vào tiết kiệm, thuế ròng và nhập khẩu trong mô hình dòng chu chuyển", "Lượng nhập khẩu tăng thêm khi thu nhập tăng một đơn vị", "Biến động khiến cần nhiều nội tệ hơn để mua một đơn vị ngoại tệ trên thị trường"], 3, "Nội tệ mất giá"],
        ["Mô tả nào phù hợp với “Khuynh hướng nhập khẩu biên”?", ["Phần thu nhập đi vào tiết kiệm, thuế ròng và nhập khẩu trong mô hình dòng chu chuyển", "Biến động khiến cần nhiều nội tệ hơn để mua một đơn vị ngoại tệ trên thị trường", "Chênh lệch giữa xuất khẩu và nhập khẩu hàng hóa, dịch vụ", "Lượng nhập khẩu tăng thêm khi thu nhập tăng một đơn vị"], 3, "Khuynh hướng nhập khẩu biên"],
        ["Mô tả nào phù hợp với “Bơm vào”?", ["Biến động khiến cần nhiều nội tệ hơn để mua một đơn vị ngoại tệ trên thị trường", "Nhóm khoản chi gồm đầu tư, mua sắm công và xuất khẩu trong dòng chu chuyển", "Chênh lệch giữa xuất khẩu và nhập khẩu hàng hóa, dịch vụ", "Lượng nhập khẩu tăng thêm khi thu nhập tăng một đơn vị"], 1, "Bơm vào"],
        ["Mô tả nào phù hợp với “Rò rỉ”?", ["Chênh lệch giữa xuất khẩu và nhập khẩu hàng hóa, dịch vụ", "Biến động khiến cần nhiều nội tệ hơn để mua một đơn vị ngoại tệ trên thị trường", "Lượng nhập khẩu tăng thêm khi thu nhập tăng một đơn vị", "Phần thu nhập đi vào tiết kiệm, thuế ròng và nhập khẩu trong mô hình dòng chu chuyển"], 3, "Rò rỉ"],
        ["X=180, IM=20. Tính NX.", ["150", "180", "170", "160"], 3, "180 − IM = 160"],
        ["IM=30+0,1Y. Nếu Y=620 thì IM bằng bao nhiêu?", ["92", "122", "82", "112"], 0, "30 + 0,1 × Y = 92"],
        ["X=180, IM=30. Tính NX.", ["150", "140", "180", "170"], 0, "180 − IM = 150"],
        ["IM=30+0,1Y. Nếu Y=630 thì IM bằng bao nhiêu?", ["123", "113", "103", "93"], 3, "30 + 0,1 × Y = 93"],
        ["X=180, IM=40. Tính NX.", ["140", "130", "160", "170"], 0, "180 − IM = 140"],
        ["IM=30+0,1Y. Nếu Y=640 thì IM bằng bao nhiêu?", ["94", "84", "114", "124"], 0, "30 + 0,1 × Y = 94"],
        ["X=180, IM=50. Tính NX.", ["150", "130", "140", "120"], 1, "180 − IM = 130"],
        ["IM=30+0,1Y. Nếu Y=650 thì IM bằng bao nhiêu?", ["125", "105", "85", "95"], 3, "30 + 0,1 × Y = 95"],
        ["X=180, IM=60. Tính NX.", ["120", "110", "140", "150"], 0, "180 − IM = 120"],
        ["IM=30+0,1Y. Nếu Y=660 thì IM bằng bao nhiêu?", ["116", "96", "86", "106"], 1, "30 + 0,1 × Y = 96"]
      ], shortQuestions:[
        ["Khi nào nền kinh tế nhập siêu?", "Khi IM lớn hơn X nên NX âm."],
        ["Thu nhập trong nước tăng ảnh hưởng NX ra sao?", "Với X cố định và MPM dương, IM tăng nên NX giảm."],
        ["Tỷ giá VND/USD tăng nghĩa là gì?", "Cần nhiều đồng hơn để mua một USD, tức VND giảm giá so với USD."],
        ["Vì sao nội tệ giảm giá chưa chắc cải thiện NX ngay?", "Giá nhập khẩu tăng trước khi lượng mua bán điều chỉnh do hợp đồng và độ trễ."],
        ["Xuất khẩu tăng khác gì với nhập khẩu giảm cùng lượng trong AE?", "Cả hai làm AE tăng cùng lượng ở Y cho trước nếu thay đổi là tự định."]
      ]},
      {title:"ECO 152 · Luyện tổng hợp 01", quizQuestions:[
        ["Khoản trợ cấp không đổi lấy sản phẩm hiện tại. Đây là khái niệm nào?", ["GNI", "NDP", "GDP", "Chuyển nhượng"], 3, "Chuyển nhượng"],
        ["Giỏ gốc giá 200, nay giá 220. Tính CPI.", ["110", "210", "230", "250"], 0, "CPI = 220 ÷ 200 × 100 = 110."],
        ["Tình trạng mất việc do tổng cầu suy giảm trong suy thoái. Đây là khái niệm nào?", ["Lực lượng lao động", "Thất nghiệp tạm thời", "Thất nghiệp chu kỳ", "Người thất nghiệp"], 2, "Thất nghiệp chu kỳ"],
        ["C=60+0,8Yd. Nếu Yd=20 thì C bằng bao nhiêu?", ["106", "96", "76", "86"], 2, "60 + 0,8 × Yd = 76"],
        ["Tổng C + I + G + X − IM theo kế hoạch. Đây là khái niệm nào?", ["Khuynh hướng đầu tư biên", "Tồn kho ngoài dự kiến tăng", "Sản lượng cân bằng", "Chi tiêu dự kiến"], 3, "Chi tiêu dự kiến"],
        ["T=20+0,2Y. Với Y=520, thuế bằng bao nhiêu?", ["144", "124", "134", "154"], 1, "20 + 0,2 × Y = 124"],
        ["Tỷ số giữa cung tiền và tiền cơ sở. Đây là khái niệm nào?", ["Nghiệp vụ thị trường mở", "Tiền cơ sở", "Dự trữ bắt buộc", "Số nhân tiền"], 3, "Số nhân tiền"],
        ["IS có Y=900−10r. Tính Y khi r=20 (đơn vị điểm %).", ["720", "730", "700", "690"], 2, "900 − 10r = 700"],
        ["Giá chung tăng do cú sốc bất lợi từ chi phí đầu vào. Đây là khái niệm nào?", ["Sản lượng tiềm năng", "Lạm phát chi phí đẩy", "Lạm phát cầu kéo", "Tổng cung ngắn hạn"], 1, "Lạm phát chi phí đẩy"],
        ["X=180, IM=20. Tính NX.", ["150", "180", "170", "160"], 3, "180 − IM = 160"]
      ], shortQuestions:[
        ["Vì sao không cộng riêng bột mì đã dùng làm bánh vào GDP?", "Giá bánh đã gồm giá trị bột. Cộng thêm bột sẽ tính trùng."],
        ["Giảm thuế kích cầu qua kênh nào?", "Yd tăng làm C tăng, kéo chi dự kiến và sản lượng cân bằng tăng."],
        ["Vì sao IS dốc xuống?", "r tăng làm I giảm, kéo chi dự kiến và Y cân bằng giảm."]
      ]},
      {title:"ECO 152 · Luyện tổng hợp 02", quizQuestions:[
        ["GDP cộng thu nhập sơ cấp ròng từ nước ngoài. Đây là khái niệm nào?", ["GDP", "Đầu tư gộp", "GNI", "Chuyển nhượng"], 2, "GNI"],
        ["GDP thực từ 500 lên 520. Tăng bao nhiêu %?", ["6", "4", "8", "10"], 1, "Mức tăng / 500 × 100 = 4"],
        ["Tình trạng chưa có việc trong thời gian tìm nơi làm phù hợp khi đổi việc. Đây là khái niệm nào?", ["Thất nghiệp chu kỳ", "Người thất nghiệp", "Lực lượng lao động", "Thất nghiệp tạm thời"], 3, "Thất nghiệp tạm thời"],
        ["Yd=300, C=220. Tính S.", ["100", "90", "80", "110"], 2, "Yd − C = 80"],
        ["Mức Y tại đó chi tiêu dự kiến bằng sản lượng. Đây là khái niệm nào?", ["Khuynh hướng đầu tư biên", "Tồn kho ngoài dự kiến tăng", "Sản lượng cân bằng", "Chi tiêu dự kiến"], 2, "Sản lượng cân bằng"],
        ["Số nhân G bằng 3. Tăng G thêm 20 làm Y tăng bao nhiêu?", ["60", "90", "80", "50"], 0, "3 × ΔG = 60"],
        ["Tổng tiền mặt ngoài ngân hàng và dự trữ ngân hàng. Đây là khái niệm nào?", ["Tiền cơ sở", "Nghiệp vụ thị trường mở", "Cầu tiền giao dịch", "Dự trữ bắt buộc"], 0, "Tiền cơ sở"],
        ["LM có Y=200+20r. Tính Y khi r=20 (đơn vị điểm %).", ["610", "600", "630", "620"], 1, "200 + 20r = 600"],
        ["Quan hệ giữa mức giá và lượng sản phẩm trong nước được dự định mua. Đây là khái niệm nào?", ["Lạm phát chi phí đẩy", "Sản lượng tiềm năng", "Tổng cung ngắn hạn", "Tổng cầu"], 3, "Tổng cầu"],
        ["IM=30+0,1Y. Nếu Y=620 thì IM bằng bao nhiêu?", ["92", "122", "82", "112"], 0, "30 + 0,1 × Y = 92"]
      ], shortQuestions:[
        ["Xe cũ bán lại có làm tăng GDP kỳ này?", "Giá xe không tính lại. Dịch vụ môi giới mới phát sinh được tính."],
        ["Vì sao kT thường âm?", "Thuế tăng làm giảm Yd và tiêu dùng khi MPC dương."],
        ["Vì sao LM thường dốc lên?", "Y tăng làm cầu tiền tăng. Với cung tiền thực cố định, r phải tăng để cân bằng."]
      ]},
      {title:"ECO 152 · Luyện tổng hợp 03", quizQuestions:[
        ["Giá trị sản phẩm trong nước sau khi trừ khấu hao khỏi GDP. Đây là khái niệm nào?", ["Đầu tư gộp", "Chuyển nhượng", "GNI", "NDP"], 3, "NDP"],
        ["Giỏ gốc giá 200, nay giá 230. Tính CPI.", ["260", "220", "240", "115"], 3, "CPI = 230 ÷ 200 × 100 = 115."],
        ["Tổng số người có việc và người thất nghiệp. Đây là khái niệm nào?", ["Thất nghiệp chu kỳ", "Người thất nghiệp", "Thất nghiệp cơ cấu", "Lực lượng lao động"], 3, "Lực lượng lao động"],
        ["C=60+0,8Yd. Nếu Yd=30 thì C bằng bao nhiêu?", ["114", "94", "74", "84"], 3, "60 + 0,8 × Yd = 84"],
        ["Mức đầu tư tăng thêm khi sản lượng tăng một đơn vị, giữ lãi suất cố định. Đây là khái niệm nào?", ["Tồn kho ngoài dự kiến tăng", "Chi tiêu dự kiến", "Số nhân chi tiêu", "Khuynh hướng đầu tư biên"], 3, "Khuynh hướng đầu tư biên"],
        ["T=20+0,2Y. Với Y=530, thuế bằng bao nhiêu?", ["126", "156", "146", "136"], 0, "20 + 0,2 × Y = 126"],
        ["Nhu cầu giữ phương tiện thanh toán cho các khoản mua bán thường ngày. Đây là khái niệm nào?", ["Cầu tiền giao dịch", "Số nhân tiền", "Nghiệp vụ thị trường mở", "Dự trữ bắt buộc"], 0, "Cầu tiền giao dịch"],
        ["IS có Y=900−10r. Tính Y khi r=30 (đơn vị điểm %).", ["610", "590", "600", "620"], 2, "900 − 10r = 600"],
        ["Giá chung tăng do tổng cầu mở rộng khi cung ngắn hạn dốc lên. Đây là khái niệm nào?", ["Sản lượng tiềm năng", "Tổng cung ngắn hạn", "Lạm phát cầu kéo", "Lạm phát chi phí đẩy"], 2, "Lạm phát cầu kéo"],
        ["X=180, IM=30. Tính NX.", ["150", "140", "180", "170"], 0, "180 − IM = 150"]
      ], shortQuestions:[
        ["Hàng sản xuất nhưng chưa bán được ghi thế nào?", "Phần tăng tồn kho được tính vào đầu tư của kỳ sản xuất."],
        ["Phân biệt thâm hụt với nợ công.", "Thâm hụt là dòng thiếu hụt trong kỳ. Nợ công là số dư tại một thời điểm."],
        ["Tăng G làm đường nào dịch chuyển?", "IS dịch phải. Nếu cung tiền thực và hàm cầu tiền giữ nguyên thì LM không đổi."]
      ]},
      {title:"ECO 152 · Luyện tổng hợp 04", quizQuestions:[
        ["Khoản chi hình thành vốn cố định và phần tăng tồn kho trong mô hình đơn giản. Đây là khái niệm nào?", ["GDP", "GNI", "Chuyển nhượng", "Đầu tư gộp"], 3, "Đầu tư gộp"],
        ["GDP thực từ 500 lên 530. Tăng bao nhiêu %?", ["6", "10", "8", "12"], 0, "Mức tăng / 500 × 100 = 6"],
        ["Người không có việc, đang tìm việc và sẵn sàng làm việc. Đây là khái niệm nào?", ["Thất nghiệp tạm thời", "Thất nghiệp cơ cấu", "Người thất nghiệp", "Thất nghiệp chu kỳ"], 2, "Người thất nghiệp"],
        ["Yd=300, C=230. Tính S.", ["60", "90", "70", "100"], 2, "Yd − C = 70"],
        ["Mức tăng của Y cân bằng khi chi tự định tăng một đơn vị. Đây là khái niệm nào?", ["Chi tiêu dự kiến", "Tồn kho ngoài dự kiến tăng", "Số nhân chi tiêu", "Khuynh hướng đầu tư biên"], 2, "Số nhân chi tiêu"],
        ["Số nhân G bằng 3. Tăng G thêm 30 làm Y tăng bao nhiêu?", ["110", "100", "90", "80"], 2, "3 × ΔG = 90"],
        ["Lượng tiền ngân hàng phải giữ theo tỷ lệ quy định trên tiền gửi thuộc diện dự trữ. Đây là khái niệm nào?", ["Dự trữ bắt buộc", "Tiền cơ sở", "Nghiệp vụ thị trường mở", "Cầu tiền giao dịch"], 0, "Dự trữ bắt buộc"],
        ["LM có Y=200+20r. Tính Y khi r=30 (đơn vị điểm %).", ["820", "790", "810", "800"], 3, "200 + 20r = 800"],
        ["Mức sản lượng bền vững tại tỷ lệ thất nghiệp tự nhiên. Đây là khái niệm nào?", ["Tổng cầu", "Tổng cung ngắn hạn", "Sản lượng tiềm năng", "Lạm phát chi phí đẩy"], 2, "Sản lượng tiềm năng"],
        ["IM=30+0,1Y. Nếu Y=630 thì IM bằng bao nhiêu?", ["123", "113", "103", "93"], 3, "30 + 0,1 × Y = 93"]
      ], shortQuestions:[
        ["Vì sao phải trừ nhập khẩu khi tính GDP?", "C, I và G có thể chứa hàng ngoại. Trừ IM để chỉ giữ sản phẩm trong nước."],
        ["Tăng G và T khoán bằng nhau có tác động gì?", "Trong mô hình đóng, I cố định và giá cố định, kG + kT = 1 nên Y tăng bằng ΔG."],
        ["Cung tiền thực tăng làm cân bằng thay đổi thế nào?", "LM dịch phải, r giảm và Y tăng trong trường hợp thông thường."]
      ]},
      {title:"ECO 152 · Luyện tổng hợp 05", quizQuestions:[
        ["Giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước trong kỳ. Đây là khái niệm nào?", ["Đầu tư gộp", "GDP", "Chuyển nhượng", "NDP"], 1, "GDP"],
        ["Giỏ gốc giá 200, nay giá 240. Tính CPI.", ["230", "120", "250", "270"], 1, "CPI = 240 ÷ 200 × 100 = 120."],
        ["Tình trạng kỹ năng lao động không phù hợp với công nghệ mới. Đây là khái niệm nào?", ["Thất nghiệp cơ cấu", "Người thất nghiệp", "Thất nghiệp chu kỳ", "Thất nghiệp tạm thời"], 0, "Thất nghiệp cơ cấu"],
        ["C=60+0,8Yd. Nếu Yd=40 thì C bằng bao nhiêu?", ["102", "122", "82", "92"], 3, "60 + 0,8 × Yd = 92"],
        ["Hệ quả trực tiếp khi sản lượng vượt chi tiêu dự kiến. Đây là khái niệm nào?", ["Khuynh hướng đầu tư biên", "Số nhân chi tiêu", "Chi tiêu dự kiến", "Tồn kho ngoài dự kiến tăng"], 3, "Tồn kho ngoài dự kiến tăng"],
        ["T=20+0,2Y. Với Y=540, thuế bằng bao nhiêu?", ["128", "138", "158", "148"], 0, "20 + 0,2 × Y = 128"],
        ["Hoạt động mua bán giấy tờ có giá của ngân hàng trung ương. Đây là khái niệm nào?", ["Dự trữ bắt buộc", "Số nhân tiền", "Nghiệp vụ thị trường mở", "Cầu tiền giao dịch"], 2, "Nghiệp vụ thị trường mở"],
        ["IS có Y=900−10r. Tính Y khi r=40 (đơn vị điểm %).", ["490", "510", "530", "500"], 3, "900 − 10r = 500"],
        ["Quan hệ giữa mức giá và sản lượng doanh nghiệp cung ứng khi một số giá đầu vào còn cứng nhắc. Đây là khái niệm nào?", ["Tổng cung ngắn hạn", "Lạm phát chi phí đẩy", "Lạm phát cầu kéo", "Tổng cầu"], 0, "Tổng cung ngắn hạn"],
        ["X=180, IM=40. Tính NX.", ["140", "130", "160", "170"], 0, "180 − IM = 140"]
      ], shortQuestions:[
        ["Trợ cấp thất nghiệp có thuộc G không?", "Không. Đây là chuyển nhượng, không phải khoản mua sản phẩm hiện tại."],
        ["Ví dụ về ổn định tự động?", "Khi thu nhập giảm, thuế theo thu nhập giảm, hạn chế mức giảm Yd."],
        ["Vẽ giao điểm IS–LM như thế nào?", "Đặt Y trên trục ngang, r trên trục đứng. Lấy hai điểm mỗi đường rồi nối và chiếu giao điểm lên hai trục."]
      ]},
      {title:"PPS ECO 152 · Đề luyện 01", quizQuestions:[
        ["Mỗi điểm trên đường LM biểu diễn điều gì?", ["Sản lượng luôn cân bằng, lãi suất có thể cân bằng, có thể không", "Lãi suất luôn cân bằng, sản lượng có thể cân bằng, có thể không", "Một cặp sản lượng và lãi suất làm thị trường tiền tệ cân bằng", "Sản lượng và lãi suất đều không cân bằng"], 2, "LM thỏa mãn điều kiện cung tiền thực bằng cầu tiền thực tại mỗi cặp sản lượng và lãi suất."],
        ["Giả sử các yếu tố khác không đổi, lãi suất tăng sẽ làm đường AD:", ["Di chuyển", "Dịch chuyển sang phải", "Dịch chuyển sang trái", "Không thay đổi"], 2],
        ["Trong mô hình IS–LM, nếu giảm lãi suất chiết khấu làm cung tiền thực tăng, đường LM thay đổi thế nào?", ["Di chuyển", "Không thay đổi", "Dịch chuyển sang trái", "Dịch chuyển sang phải"], 3],
        ["Các giải pháp có thể sử dụng để tài trợ cho thâm hụt ngân sách:", ["Vay nợ trong nước", "Vay nợ nước ngoài", "Vay nợ ngân hàng", "A, B, C đều đúng"], 3],
        ["Đường IS mô tả:", ["Giá trị của lãi suất cân bằng khi sản lượng cân bằng.", "Giá trị của sản lượng khi lãi suất cân bằng", "Tác động của sản lượng đối với lãi suất cân bằng", "Tác động của lãi suất đối với sản lượng cân bằng"], 3],
        ["Điểm cân bằng trong mô hình IS – LM thể hiện:", ["Tổng thu nhập bằng với tổng chi tiêu.", "Cung tiền và cầu tiền bằng nhau", "A hoặc B", "A và B"], 3],
        ["Đường cầu về tiền có hướng nghiêng dốc xuống thể hiện:", ["Mối quan hệ tỷ lệ nghịch giữa thu nhập với lãi suất.", "Mối quan hệ tỷ lệ thuận giữa thu nhập với lãi suất", "Mối quan hệ tỷ lệ nghịch giữa lãi suất với mức cầu về tiền.", "Mối quan hệ tỷ lệ thuận giữa lãi suất với mức cầu về tiền."], 2],
        ["Chức năng của tiền tệ là:", ["Phương tiện trao đổi", "Phương tiện hạch toán", "Phương tiện dự trữ giá trị", "Cả A, B và C đều đúng"], 3],
        ["Khoản nào dưới đây là một ví dụ điển hình về chi đầu tư phát triển của Chính phủ?", ["Đầu tư xây dựng các công trình kết cấu hạ tầng kinh tế xã hội", "Chi trả lương thường xuyên cho công chức", "Chi quốc phòng thường xuyên", "Chi trả trợ cấp thất nghiệp"], 0, "Xây dựng kết cấu hạ tầng là chi đầu tư phát triển."],
        ["Một sự gia tăng trong nhập khẩu tự định sẽ:", ["Dịch chuyển đường LM sang phải", "Dịch chuyển đường IS sang phải", "Dịch chuyển đường IS sang trái"], 2],
        ["Hàm tiêu dùng thể hiện mối quan hệ giữa:", ["Tổng tiêu dùng và thu nhập khả dụng", "Tổng tiêu dùng và tổng tiết kiệm", "Tổng tiêu dùng và tổng đầu tư", "Ý kiến khác"], 0, "Hàm tiêu dùng cơ bản có dạng C = C₀ + MPC × Yd."],
        ["Khi tính GDP sẽ loại bỏ sản phẩm trung gian vì:", ["Sản phẩm trung gian chưa đáp ứng được nhu cầu sử dụng.", "Sản phẩm trung gian chưa phải là thành phẩm.", "Nếu không loại bỏ sẽ bị tính trùng (tính 2 lần).", "Cả A, B, C đều đúng."], 2],
        ["Nguồn thu chính của ngân sách Nhà nước là từ:", ["Các khoản thu thuế", "Các khoản vay nợ từ người dân trong nước", "Các khoản vay nợ từ nước ngoài", "Các khoản lợi nhuận từ chênh lệch tỷ giá"], 0],
        ["Nhân tố ảnh hưởng đến xuất nhập khẩu?", ["Lợi thế so sánh", "Tỷ giá hối đoái", "Chính sách thương mại của quốc gia", "Tất cả các phương án trên"], 3],
        ["Trên đồ thị, trục hoành ghi sản lượng quốc gia, trục tung ghi mức giá chung, đường tổng cầu AD dịch sang phải khi:", ["Nhập khẩu và xuất khẩu tăng", "Chính phủ cắt giảm các khoản trợ cấp và giảm thuế cho quốc phòng", "Chính phủ tăng chi tiêu", "Các lựa chọn đều đúng"], 2],
        ["Yếu tố nào có thể trực tiếp làm tăng năng lực sản xuất dài hạn?", ["CPI tăng", "Nguồn tài nguyên có thể khai thác tăng", "Công nghệ sản xuất tiến bộ", "Cả B và C"], 3, "Tài nguyên và công nghệ có thể làm sản lượng tiềm năng tăng."],
        ["Ý nghĩa thành lập đường LM là để phản ánh sự tác động của:", ["Lãi suất vào mức sản lượng cân bằng trên thị trường tiền tệ", "Lãi suất vào mức sản lượng cân bằng trên thị trường hàng hóa", "Sản lượng vào mức lãi suất cân bằng trên thị trường tiền tệ", "Sản lượng vào mức lãi suất cân bằng trên thị trường hàng hóa"], 2]
      ], shortQuestions:[
        ["Suy thoái kinh tế, các doanh nghiệp sa thải lao động. Dẫn đến loại thất nghiệp nào?", "Thất nghiệp chu kỳ."],
        ["Chính phủ tăng chi tiêu, giảm thuế là Chính phủ đang thực hiện chính sách gì?", "Chính sách tài khóa mở rộng."],
        ["Chính phủ giảm chi tiêu, tăng thuế là Chính phủ đang thực hiện chính sách gì?", "Chính sách tài khóa thắt chặt."],
        ["Ngân hàng trung ương mua trái phiếu Chính phủ là nội dung của chính sách gì?", "Chính sách tiền tệ nới lỏng (mở rộng): NHTW bơm tiền ra lưu thông, làm tăng cung tiền và giảm lãi suất."],
        ["Lạm phát xảy ra mà nguyên nhân là do chi phí đầu vào các yếu tố sản xuất tăng đột biến, gọi là loại lạm phát gì?", "Lạm phát chi phí đẩy."],
        ["Người lao động mới bước chân vào thị trường lao động tìm kiếm việc, thuộc loại thất nghiệp gì?", "Thất nghiệp tạm thời (thất nghiệp ma sát)."],
        ["Lực lượng lao động của một đất nước gồm những nhóm đối tượng nào?", "Những người trong độ tuổi lao động đang có việc làm và những người thất nghiệp (chưa có việc làm nhưng đang tìm việc)."],
        ["Giữa GNP và GDP, chỉ tiêu nào đo thành tựu kinh tế tốt hơn?", "Tùy mục đích đo lường. GDP đo sản xuất trong lãnh thổ. GNP đo thu nhập từ sản xuất của các đơn vị cư trú, bằng GDP cộng thu nhập nhân tố ròng từ nước ngoài."],
        ["Công cụ để thực hiện chính sách tài khóa là gì?", "Thuế và chi tiêu ngân sách của Chính phủ."],
        ["Công cụ để thực hiện chính sách tiền tệ là gì?", "Các công cụ điều chỉnh cung tiền và lãi suất: nghiệp vụ thị trường mở, lãi suất chiết khấu, tỷ lệ dự trữ bắt buộc."]
      ], essayQuestions:[
        ["Câu gốc 1. Cho nền kinh tế có các số liệu sau (đơn vị: nghìn tỷ đồng):\nS = −70 + 0,3Yd; I = 55 + 0,3Y; G = 141; T = 0,2Y; X = 225; IM = 0,3Y; Yp = 1.500.\na) Xác định MPC, MPI, MPM và viết hàm chi tiêu dự kiến theo Y.\nb) Tìm sản lượng cân bằng.\nc) Xác định tình trạng ngân sách và cán cân thương mại tại mức sản lượng cân bằng.\nd) Chính phủ cần thay đổi chi tiêu bao nhiêu để đạt sản lượng tiềm năng?", "a) MPC = 0,7; MPI = 0,3; MPM = 0,3; AE = 491 + 0,56Y.\nb) Y ≈ 1.115,91.\nc) Ngân sách thặng dư 82,18, thương mại thâm hụt 109,77.\nd) Tăng G thêm 169, lên 310.", "Từ Yd = Y − T = 0,8Y và C = Yd − S, suy ra C = 70 + 0,56Y. Cộng C + I + G + X − IM được AE = 491 + 0,56Y.\nCân bằng khi Y = AE, tức 0,44Y = 491. Tại mức này, T − G = 0,2Y − 141 ≈ 82,18 và NX = 225 − 0,3Y ≈ −109,77.\nKhi thay G bằng G mới, AE = 350 + G mới + 0,56Y. Thế Y = 1.500 vào điều kiện cân bằng cho G mới = 0,44 × 1.500 − 350 = 310."]
      ]},
      {title:"PPS ECO 152 · Đề luyện 02", quizQuestions:[
        ["Giao dịch nào sau đây làm tăng GDP năm nay do có sản phẩm mới được sản xuất trong năm?", ["Gia đình mua tủ lạnh sản xuất trong nước trong năm nay", "Doanh nghiệp bán ô tô sản xuất từ năm trước và đã ghi vào tồn kho", "Cả hai đều đúng.", "Cả hai đều sai."], 0, "Hàng tồn kho đã được tính vào GDP năm sản xuất. Khi bán lại, tiêu dùng và thay đổi tồn kho bù trừ nhau trong ví dụ này."],
        ["Đường LM dịch chuyển khi các yếu tố sau thay đổi?", ["Thuế", "Cung tiền", "Lãi suất", "Yếu tố khác"], 1],
        ["Một trong những chức năng chủ yếu của NHTW là:", ["Kinh doanh tiền tệ", "Quản lý và điều tiết lượng tiền trong xã hội", "Ngân hàng của mọi thành phần trong xã hội", "Thủ quỹ của các doanh nghiệp"], 1],
        ["Nhận định nào sai?", ["Thất nghiệp sẽ tiến dần đến 0 khi nền kinh tế tăng trưởng tốt", "Luôn tồn tại thất nghiệp tự nhiên trong nền kinh tế", "Cả 2 đều đúng", "Cả 2 đều sai"], 0],
        ["Nếu MD là cầu tiền thực, MS là cung tiền danh nghĩa và P là mức giá, điều kiện xác định lãi suất cân bằng là gì?", ["MD = MS", "MD = MS / P", "MD / P = MS", "MD = MS × P"], 1, "Chia cung tiền danh nghĩa cho mức giá để đưa về cùng đơn vị với cầu tiền thực."],
        ["Nhân tố nào sau đây làm cho đường IS dịch chuyển sang trái?", ["Chi tiêu tự định tăng lên", "Thuế tăng", "Lượng cung ứng tiền tăng", "Tiền lương danh nghĩa tăng"], 1],
        ["Đường LM dốc lên thể hiện:", ["Khi sản lượng tăng thì lãi suất tăng", "Khi lãi suất tăng thì sản lượng tăng", "Khi sản lượng tăng thì lãi suất cân bằng tăng", "Khi lãi suất tăng thì sản lượng cân bằng tăng"], 2],
        ["Khối tiền M1 bao gồm:", ["M1 = Tiền mặt ngoài lưu thông + Tiền gửi thanh toán tại ngân hàng", "M1 = Tiền mặt ngoài lưu thông + Tiền gửi ngân hàng", "M1 = Tiền gửi ngân hàng + Tiền gửi tại các tổ chức tài chính phi ngân hàng", "Cả A, B, C đều sai"], 0],
        ["Khoản chi nào không phải là chi chuyển nhượng?", ["Chính phủ trợ cấp cho cựu chiến binh.", "Trợ cấp hưu trí.", "Trợ cấp thất nghiệp.", "Chi xây dựng trường học."], 3],
        ["Trong dài hạn, yếu tố nào có thể nâng sản lượng tiềm năng?", ["Gia tăng hiệu quả sản xuất.", "Chỉ tăng nhu cầu sử dụng hàng hóa và dịch vụ", "Gia tăng các yếu tố thuộc nguồn cung.", "Cả A và C"], 3, "Năng suất cao hơn và nguồn lực sản xuất tăng có thể mở rộng năng lực sản xuất dài hạn."],
        ["Giả sử các yếu tố khác không đổi, khi NHTM giảm tỷ lệ dự trữ tùy ý, số nhân tiền tệ sẽ:", ["Tăng", "Giảm", "Không đổi", "Không thể kết luận"], 0],
        ["Yếu tố nào làm đường tổng cầu dịch chuyển tại cùng một mức giá?", ["Chỉ thay đổi mức giá chung", "Các hộ tăng tiêu dùng tự định", "Chính phủ tăng chi mua hàng hóa và dịch vụ", "Cả B và C"], 3, "Tiêu dùng tự định và chi mua của Chính phủ tăng làm AD dịch phải. Thay đổi mức giá gây di chuyển dọc AD."],
        ["Giả sử các yếu tố khác không đổi, khi lãi suất giảm, tổng cầu:", ["Tăng", "Giảm", "Không đổi", "Không thể kết luận"], 0],
        ["Mục tiêu của tăng trưởng kinh tế là:", ["Tạo công ăn việc làm.", "Gia tăng thu nhập trong nước", "Cả 2 đều đúng.", "Cả 2 đều sai"], 2],
        ["Người lao động vẫn là cư dân kinh tế của Việt Nam nhưng làm việc tạm thời ở nước ngoài. Giá trị sản xuất và tiền công của người này được phản ánh thế nào?", ["Giá trị sản xuất tính vào GDP Việt Nam", "Tiền công tính vào thu nhập quốc gia của Việt Nam", "Giá trị sản xuất tính vào GDP nước nơi người đó làm việc", "Cả B và C"], 3, "GDP căn cứ vào nơi sản xuất, còn thu nhập quốc gia căn cứ vào tình trạng cư trú kinh tế."],
        ["Với MPS = 0,2; t = 0,2; MPI = 0,06; MPM = 0,1. Hỏi khi các nhà đầu tư trong nước tăng đầu tư thêm 100, sản lượng cân bằng của nền kinh tế thay đổi như thế nào?", ["Sản lượng giảm 217,4", "Sản lượng tăng 217,4", "Sản lượng giảm 250", "Sản lượng tăng 250"], 3, "MPC = 0,8. Hệ số chi tiêu dự kiến là 0,8 × (1 − 0,2) + 0,06 − 0,1 = 0,6. Sản lượng tăng 100 ÷ (1 − 0,6) = 250."],
        ["Điều nào dưới đây dẫn đến thất nghiệp theo lý thuyết cổ điển:", ["Suy thoái kinh tế diễn ra, nhiều người bị mất việc", "Cơ cấu ngành nghề trong nền kinh tế đột nhiên bị thay đổi", "Công đoàn biểu tình đòi gia tăng mức lương hiện hành (mức lương này cao hơn mức lương cân bằng).", "Lượng sinh viên mới tốt nghiệp ra trường chưa tìm được việc gia tăng"], 2]
      ], shortQuestions:[
        ["Trong ngắn hạn, lãi suất ngân hàng thay đổi làm ảnh hưởng đến Tổng cung hay Tổng cầu?", "Tổng cầu (lãi suất thay đổi làm đầu tư và tiêu dùng thay đổi)."],
        ["Thất nghiệp tự nguyện được hiểu như thế nào?", "Là thất nghiệp do yếu tố chủ quan từ người lao động: người lao động không muốn làm việc ở mức lương hiện hành hoặc tự nguyện bỏ việc."],
        ["Các nhân tố tác động đến đầu tư?", "Nhu cầu, chi phí và kỳ vọng của nhà đầu tư."],
        ["Thất nghiệp do thiếu thông tin, mà nguyên nhân là sự phát triển kinh tế không đều nhau giữa các địa phương, gọi là thất nghiệp gì?", "Thiếu thông tin trong quá trình tìm việc có thể gây thất nghiệp ma sát. Nếu cơ hội việc làm và lao động lệch nhau kéo dài giữa các địa phương, đó là thất nghiệp cơ cấu theo vùng."],
        ["Thu nhập khả dụng là gì?", "Là phần thu nhập còn lại sau khi nộp thuế ròng, dùng để tiêu dùng và tiết kiệm: Yd = Y – T."],
        ["Điểm cân bằng trong mô hình IS – LM thể hiện điều gì?", "Lãi suất và thu nhập (sản lượng) cân bằng, tức thị trường hàng hóa và thị trường tiền tệ đồng thời cân bằng."],
        ["Muốn giảm số nhân tiền, ngân hàng trung ương cần làm gì?", "Tăng tỷ lệ dự trữ bắt buộc."],
        ["Yếu tố “Công nghệ” tác động đến tổng cung (AS) hay tổng cầu (AD)?", "Tổng cung (AS)."],
        ["Thất nghiệp dùng để chỉ những người không có việc làm. Nhận định này đúng hay sai? Vì sao?", "Sai. Thất nghiệp chỉ gồm những người trong lực lượng lao động (trong độ tuổi lao động, có khả năng và muốn làm việc, đang tìm việc) nhưng chưa có việc làm. Người không có việc làm nhưng không muốn hoặc không tìm việc (học sinh, sinh viên, nội trợ, người mất khả năng lao động…) không được tính là thất nghiệp."],
        ["Khi có sự chuyển dịch cơ cấu ngành nghề sẽ dẫn đến thất nghiệp ma sát. Đúng hay sai? Vì sao?", "Sai. Chuyển dịch cơ cấu ngành nghề làm kỹ năng của người lao động không phù hợp với nhu cầu mới, dẫn đến thất nghiệp cơ cấu. Thất nghiệp ma sát là thất nghiệp do mất thời gian tìm việc, thiếu thông tin và di chuyển bình thường trên thị trường lao động."]
      ], essayQuestions:[
        ["Câu gốc 2. Cho nền kinh tế mở (đơn vị: tỷ USD):\nC = 30 + 0,8Yd; I = 180; X = 170; T = 0,2Y; IM = 20 + 0,2Y; Y* = 1.000.\na) Tìm sản lượng cân bằng khi ngân sách cân bằng và so sánh với Y*.\nb) Nếu G = 230, tìm sản lượng cân bằng và xác định tình trạng ngân sách.", "a) Y = 1.000, bằng sản lượng tiềm năng, với G = T = 200.\nb) Y ≈ 1.053,57. Ngân sách thâm hụt khoảng 19,29 tỷ USD.", "C = 30 + 0,64Y, nên AE = 360 + G + 0,44Y.\nKhi ngân sách cân bằng, G = T = 0,2Y tại mức sản lượng cần tìm. Thế vào Y = AE được 0,36Y = 360, nên Y = 1.000 và G = 200.\nKhi G = 230, 0,56Y = 590 nên Y ≈ 1.053,57. Khi đó T ≈ 210,71 và T − G ≈ −19,29."]
      ]},
      {title:"PPS ECO 152 · Đề luyện 03", quizQuestions:[
        ["Sản lượng tiềm năng (sản lượng toàn dụng) là mức sản lượng:", ["Sản lượng tối đa về mặt vật chất", "Mức sản lượng bền vững khi nguồn lực được sử dụng ở mức bình thường", "Mức sản lượng tại đó thất nghiệp bằng 0", "Các lựa chọn đều đúng"], 1, "Tại sản lượng tiềm năng vẫn tồn tại thất nghiệp tự nhiên."],
        ["Mở rộng tiền tệ (hoặc nới lỏng tiền tệ):", ["Là một chính sách do NHTƯ thực hiện để kích cầu bằng cách phát hành trái phiếu", "Là một chính sách do NHTƯ thực hiện để kích cầu bằng cách hạ lãi suất chiết khấu, giảm tỷ lệ dự trữ bắt buộc, hoặc mua các chứng khoán nhà nước", "Là một chính sách do NHTƯ thực hiện để kích cầu bằng cách giảm thuế, tăng trợ cấp xã hội, hoặc tăng chi tiêu ngân sách", "Là một chính sách do NHTƯ thực hiện để kích cầu bằng cách tăng lãi suất chiết khấu, tăng tỷ lệ dự trữ bắt buộc, hoặc bán ra chứng khoán nhà nước"], 1],
        ["Điền vào chỗ trống: “Kinh tế học là…”", ["Một môn khoa học về cách thức lựa chọn trong nền kinh tế khi các nguồn lực bị khan hiếm", "Một môn khoa học nghiên cứu cách thức lựa chọn các nguồn lực vô hạn trong nền kinh tế", "Một môn khoa học nâng cao, chỉ chuyên dùng cho các nhà hoạch định chính sách", "Một môn khoa học nghiên cứu cách sử dụng hết toàn bộ nguồn lực sẵn có trong nền kinh tế"], 0],
        ["Thước đo hợp lý đối với mức sống của một nước là:", ["GDP thực", "GDP danh nghĩa bình quân đầu người", "GDP danh nghĩa", "GDP thực bình quân đầu người"], 3],
        ["Điều nào dưới đây không thuộc chính sách tiền tệ?", ["Nghiệp vụ thị trường mở", "Tỷ lệ dự trữ bắt buộc", "Tỷ lệ chiết khấu", "Thuế thu nhập"], 3],
        ["Với cung tiền thực cố định và cầu tiền giảm theo lãi suất, đường LM nằm ngang khi:", ["Cầu tiền hoàn toàn không phụ thuộc vào lãi suất", "Cung tiền hoàn toàn không phụ thuộc thu nhập", "Cầu tiền hoàn toàn không phụ thuộc thu nhập", "Không có đáp án đúng"], 2, "Nếu cầu tiền không phụ thuộc thu nhập, lãi suất cân bằng trên thị trường tiền tệ giữ nguyên khi sản lượng thay đổi."],
        ["Khoản mục nào sau đây không được tính vào GDP của năm 1989. Doanh thu của:", ["Một ngôi nhà được xây dựng năm 1988 và được bán lần đầu tiên trong năm 1989", "Dịch vụ của nhà môi giới bất động sản", "Dịch vụ cắt tóc", "Tất cả các lựa chọn đều được tính vào GDP năm 1989."], 0],
        ["Việc phát triển khoa học công nghệ nhằm thúc đẩy tăng trưởng kinh tế, thuộc nhóm:", ["Thuộc nhóm yếu tố cung", "Thuộc nhóm yếu tố cầu", "Thuộc nhóm yếu tố hiệu quả", "Tất cả các nhóm trên"], 0],
        ["Loại thất nghiệp nào sau đây tồn tại ngay cả khi tiền lương ở mức cân bằng cạnh tranh:", ["Thất nghiệp do luật tiền lương tối thiểu", "Thất nghiệp tạm thời", "Thất nghiệp do tiền lương hiệu quả", "Thất nghiệp do công đoàn"], 1],
        ["Tiêu dùng của hộ gia đình gia tăng mạnh trong một khoảng thời gian dài có thể dẫn đến:", ["Suy thoái kinh tế", "Lạm phát chi phí đẩy", "Lạm phát do cầu kéo", "Chưa kết luận được"], 2],
        ["Nâng cao hiệu quả sản xuất nhằm thúc đẩy tăng trưởng kinh tế, thuộc:", ["Thuộc nhóm yếu tố cung", "Thuộc nhóm yếu tố hiệu quả", "Thuộc nhóm yếu tố cầu", "Tất cả các nhóm trên"], 1],
        ["Việc gia tăng số lượng và chất lượng nguồn lao động để thúc đẩy tăng trưởng kinh tế thuộc nhóm yếu tố:", ["Thuộc nhóm yếu tố cung", "Thuộc nhóm yếu tố cầu", "Thuộc nhóm yếu tố hiệu quả", "Tất cả các nhóm trên"], 0],
        ["Khi MPS = 0,2 và tiêu dùng tự định là 500 thì công thức tiêu dùng là:", ["C = 500 + 0,2Yd", "C = 500 + 0,8Y", "C = –500 + 0,8Yd", "C = 500 + 0,8Yd"], 3],
        ["Đường giới hạn khả năng sản xuất (PPF) phản ánh:", ["Các phương án sản xuất hợp lý của một quốc gia khi nguồn lực vô hạn", "Các phương án sản xuất hợp lý của một quốc gia trong điều kiện khan hiếm nguồn lực", "Khả năng tiêu dùng của cá nhân trong nền kinh tế với giới hạn nguồn lực", "Tất cả đều sai"], 1],
        ["Nếu GDP lớn hơn GNP của Việt Nam thì:", ["GDP thực tế lớn hơn GDP danh nghĩa", "Thu nhập nhân tố ròng từ nước ngoài của Việt Nam âm", "GNP thực tế lớn hơn GNP danh nghĩa", "Thu nhập nhân tố ròng từ nước ngoài của Việt Nam dương"], 1, "GNP = GDP + thu nhập nhân tố ròng từ nước ngoài. GDP lớn hơn GNP khi phần thu nhập ròng này âm."],
        ["Thu nhập ròng từ yếu tố nước ngoài của Việt Nam âm, ta có thể kết luận:", ["Việt Nam đang trong giai đoạn suy thoái", "Việt Nam đầu tư rất nhiều tiền ra bên ngoài", "Việt Nam nhận nhiều đầu tư từ bên ngoài", "Chưa thể kết luận A, B hay C"], 3, "Thu nhập nhân tố ròng âm nghĩa là khoản trả ra lớn hơn khoản nhận vào. Dữ kiện này không xác định dòng vốn đầu tư hay trạng thái chu kỳ."],
        ["Yếu tố nào trực tiếp góp phần nâng năng lực sản xuất dài hạn?", ["Tổng cầu tăng trong ngắn hạn", "Nhóm yếu tố về lao động, nguồn lực tự nhiên, công nghệ và tư liệu sản xuất", "Nhóm yếu tố hiệu quả sản xuất", "Cả B và C"], 3]
      ], shortQuestions:[
        ["Khi tỷ lệ lạm phát của Việt Nam ở mức 3%/năm thì đây là mức lạm phát vừa phải, phi mã hay siêu lạm phát?", "Lạm phát vừa phải (lạm phát một chữ số, dưới 10%/năm)."],
        ["Lạm phát và thất nghiệp có mối quan hệ gì trong ngắn hạn?", "Quan hệ nghịch chiều (đánh đổi) theo đường Phillips ngắn hạn: muốn giảm thất nghiệp phải chấp nhận lạm phát cao hơn và ngược lại."],
        ["Khi S = –100 + 0,25Yd thì tại thời điểm này công thức của tiêu dùng C là như thế nào?", "C = Yd – S = 100 + 0,75Yd."],
        ["Nêu mối quan hệ giữa lãi suất và AD trong ngắn hạn?", "Quan hệ nghịch chiều: lãi suất tăng làm chi phí vốn tăng, đầu tư (và tiêu dùng) giảm nên AD giảm; lãi suất giảm thì AD tăng."],
        ["Vì sao khi tính GDP phải loại bỏ sản phẩm trung gian?", "Để tránh tính trùng (tính nhiều lần), vì giá trị sản phẩm trung gian đã nằm trong giá trị của sản phẩm cuối cùng."],
        ["Những điểm nằm trong giới hạn sản xuất (PPF) cho biết điều gì?", "Nền kinh tế sản xuất chưa hiệu quả: nguồn lực chưa được sử dụng hết hoặc sử dụng kém hiệu quả (còn thất nghiệp, công suất nhàn rỗi), có thể tăng sản lượng mà không phải hy sinh hàng hóa khác."],
        ["Các nguồn tài trợ cho ngân sách thâm hụt?", "Chính phủ có thể vay trong nước, chẳng hạn phát hành trái phiếu, hoặc vay nước ngoài. Việc tài trợ từ ngân hàng trung ương phụ thuộc vào khuôn khổ pháp lý."],
        ["Đường IS có độ dốc âm thể hiện điều gì?", "Quan hệ nghịch chiều giữa lãi suất và sản lượng cân bằng trên thị trường hàng hóa: lãi suất giảm thì đầu tư tăng, AD tăng nên sản lượng cân bằng tăng."],
        ["GDP danh nghĩa là gì?", "Là giá trị thị trường của toàn bộ hàng hóa và dịch vụ cuối cùng được sản xuất ra trong phạm vi lãnh thổ một quốc gia trong một thời kỳ nhất định (thường là một năm), tính theo giá hiện hành."],
        ["Nếu hàm tiêu dùng C = 60 + 0,75Yd thì hàm tiết kiệm là?", "S = –60 + 0,25Yd."],
        ["Hiện tượng rò rỉ tiền mặt là gì?", "Là việc dân cư giữ một phần tiền dưới dạng tiền mặt, không gửi vào ngân hàng; phần tiền này rò rỉ ra khỏi hệ thống ngân hàng, làm giảm khả năng tạo tiền gửi và tín dụng nên làm giảm số nhân tiền."]
      ], essayQuestions:[
        ["Câu gốc 4. Cho nền kinh tế có các số liệu sau (đơn vị: nghìn tỷ đồng):\nC = 700 + 0,8Yd; I = 300; G = 300; X = 200; T = 0,2Y; IM = 0,04Y; Y* = 4.000.\na) Tìm sản lượng cân bằng và xác định trạng thái của nền kinh tế so với sản lượng tiềm năng.\nb) Tìm sản lượng cân bằng mới khi Chính phủ tăng chi tiêu thêm 50.", "a) Y = 3.750, thấp hơn sản lượng tiềm năng 250.\nb) Sản lượng cân bằng mới là 3.875.", "Từ Yd = 0,8Y suy ra C = 700 + 0,64Y. Khi G = 300, AE = 1.500 + 0,60Y, nên Y = 1.500 ÷ 0,40 = 3.750. Mức này thấp hơn Y* = 4.000, tạo khoảng cách suy thoái 250.\nSố nhân chi tiêu là 1 ÷ (1 − 0,60) = 2,5. G tăng 50 làm Y tăng thêm 125, lên 3.875."],
        ["Câu gốc 5. Cho hàm tiêu dùng C = 2.000 + 0,6Yd.\na) Xác định tiêu dùng tự định và khuynh hướng tiêu dùng cận biên (MPC). Nếu thu nhập khả dụng tăng 10 triệu đồng, tiêu dùng tăng bao nhiêu?\nb) Viết hàm tiết kiệm.", "a) Tiêu dùng tự định là 2.000, MPC = 0,6. Tiêu dùng tăng 6 triệu đồng.\nb) S = −2.000 + 0,4Yd.", "Hệ số chặn là tiêu dùng tự định. Hệ số của Yd là MPC, nên ΔC = 0,6 × 10 = 6 triệu đồng.\nTheo S = Yd − C, suy ra S = −2.000 + (1 − 0,6)Yd."]
      ]}
    ]},
    {id:'gioi-thieu-logistics', title:'Giới Thiệu Logistics & Quản lý Chuỗi cung Ứng', exams:[
      {title:'Dòng hàng trong chuỗi cung ứng', sampleOnly:true, short:['Nêu ba dòng chính trong chuỗi cung ứng.','Dòng hàng hóa, dòng thông tin và dòng tài chính.',"Hàng hóa là luồng vật chất; đơn hàng và dự báo thuộc luồng thông tin; thanh toán và công nợ thuộc luồng tài chính."], essay:['Mô tả hành trình của một đơn hàng từ lúc đặt đến khi giao.','Trình bày các bước tiếp nhận đơn, kiểm tra tồn kho, lấy hàng, đóng gói, vận chuyển và xác nhận giao hàng.',"Kiểm tra tồn kho giúp xác nhận khả năng giao. Đóng gói và kiểm đếm trước khi bàn giao giúp tránh thiếu hàng. Xác nhận giao hàng dùng để cập nhật đơn và xử lý chênh lệch."]},
      {title:'Mức độ phục vụ khách hàng', sampleOnly:true, short:['Trong 100 đơn, 94 đơn giao đúng hạn và đủ số lượng. OTIF là bao nhiêu?','94%.',"OTIF = số đơn vừa đúng hạn vừa đủ hàng ÷ tổng số đơn × 100%, tức 94 ÷ 100 × 100%."], essay:['Đề xuất cách cải thiện tỷ lệ giao đúng hạn và đủ số lượng.','Kiểm tra nguyên nhân thiếu hàng và giao trễ, cải thiện dự báo, cập nhật tồn kho và theo dõi năng lực vận tải.',"Tách nguyên nhân thiếu hàng khỏi nguyên nhân giao trễ. Kiểm tra dự báo và tồn kho để giảm thiếu hàng, theo dõi lịch xuất kho và năng lực giao để giảm giao trễ."]},
      {title:"Ôn tập Logistics · Câu 1–30", quizQuestions:[
        ["… bao gồm việc thiết kế và quản lý các hệ thống để kiểm soát dòng nguyên liệu và tồn kho thành phẩm nhằm hỗ trợ chiến lược của đơn vị kinh doanh.",["Quản lý logistics","Quản lý vật liệu","Hóa đơn Vật liệu","Quản lý phân phối"],0,"Mô tả quản lý hệ thống dòng nguyên liệu và thành phẩm để hỗ trợ chiến lược kinh doanh là quản lý logistics."],
        ["Thuật ngữ \"Logistics\" có nguồn gốc từ ngôn ngữ nào?",["Hy Lạp (logistikos)","La Tinh","Pháp","Anh"],0,"Gốc xa là từ Hy Lạp logistikos. Tiếng Pháp là nguồn vay mượn gần của thuật ngữ logistics trong tiếng Anh."],
        ["Quá trình phát triển của logistics kinh doanh trên thế giới được chia thành mấy giai đoạn theo phạm vi và quy mô?",["3 giai đoạn","4 giai đoạn","5 giai đoạn","6 giai đoạn"],3,"Đáp án tham khảo. Theo cách chia sáu cấp độ trong bộ câu hỏi: tại chỗ, cơ sở, công ty, chuỗi cung ứng, toàn cầu và hợp tác."],
        ["Dòng vận động của nguyên vật liệu tại một vị trí làm việc, nhằm hợp lý hoá hoạt động của một cá nhân hay một dây chuyền sản xuất, được gọi là:",["Logistics tại chỗ (workplace logistics)","Logistics cơ sở sản xuất (facility logistics)","Logistics công ty (corporate logistics)","Logistics chuỗi cung ứng (supply chain logistics)"],0,"Phạm vi chỉ là một vị trí hay công đoạn làm việc."],
        ["Logistics công ty (corporate logistics) chính thức được áp dụng trong kinh doanh vào giai đoạn nào?",["Những năm 1950","Những năm 1960","Những năm 1970","Những năm 1980"],2,"Đáp án tham khảo. Theo trình tự lịch sử thường dùng với khung sáu cấp độ của đề, logistics công ty gắn với thập niên 1970. Đây không phải một mốc áp dụng chung cho mọi doanh nghiệp."],
        ["Logistics chuỗi cung ứng (supply chain logistics) phát triển vào giai đoạn nào?",["Những năm 1960","Những năm 1970","Những năm 1980","Những năm 1990"],2,"Đáp án tham khảo. Trong khung sáu cấp độ được suy ra từ đề, logistics chuỗi cung ứng gắn với thập niên 1980. Mốc có thể khác theo giáo trình."],
        ["Trong chuỗi cung ứng, có bao nhiêu dòng liên kết chính theo nội dung bài giảng?",["2","3","4","5"],1,"Ba dòng là sản phẩm, thông tin và tài chính."],
        ["Dòng nào sau đây thế hiện việc giao và nhận đơn đặt hàng, theo dõi quá trình dịch chuyển của hàng hóa và chứng từ?",["Dòng thông tin","Dòng sản phẩm","Dòng tài chính","Dòng nguyên liệu"],0,"Đơn đặt hàng, chứng từ và dữ liệu theo dõi là thông tin."],
        ["Hình thức logistics nào liên kết các nhà cung ứng của các nhà cung ứng với khách hàng của khách hàng trên toàn thế giới?",["Logistics công ty","Logistics chuỗi cung ứng","Logistics toàn cầu","Logistics tại chỗ"],2,"Mạng lưới được mô tả có phạm vi toàn thế giới."],
        ["Hình thức logistics được xây dựng dựa trên việc tối ưu hoá thời gian thực hiện và liên kết giữa tất cả các thành phần tham gia trong chuỗi cung ứng được gọi là:",["Logistics công ty","Logistics hợp tác (collaborative logistics)","Logistics tại chỗ","Logistics đảo ngược"],1,"Logistics hợp tác nhấn mạnh phối hợp các bên để giảm thời gian và tối ưu vận hành."],
        ["Hình thức mà mọi hoạt động logistics được thực hiện bởi nhà cung ứng logistics thứ 3 và bị kiểm soát bởi một nhà cung ứng thứ 4 được gọi là:",["E-logistics","Fourth-party logistics (4PL)","Third-party logistics (3PL)","Reverse logistics"],1,"4PL tổ chức, tích hợp và điều phối các nhà cung cấp dịch vụ như 3PL."],
        ["Chuỗi các hoạt động kinh doanh mà mỗi hoạt động đóng góp vào tạo ra giá trị cuối cùng cho sản phẩm hoặc dịch vụ của một tổ chức, theo Porter (1985), được gọi là:",["Chuỗi cung ứng","Chuỗi giá trị","Chuỗi logistics","Chuỗi phân phối"],1,"Chuỗi giá trị của Porter phân tích các hoạt động tạo giá trị cho khách hàng và tổ chức."],
        ["Hoạt động nào thường khởi đầu dòng nguyên liệu qua một tổ chức bằng cách gửi đơn đặt hàng cho nhà cung cấp?",["Mua sắm hoặc mua hàng","Kho hoặc cửa hàng","Kiểm soát hàng tồn kho","Chọn đơn hàng"],0,"Bộ phận mua hàng khởi tạo việc cung ứng bằng đơn đặt hàng."],
        ["Hoạt động thu thập nguyên liệu, kiểm tra hư hỏng và phân loại nguyên liệu vừa nhận được gọi là:",["Mua sắm","Việc nhận hàng","Kho hoặc cửa hàng","Xử lý nguyên liệu"],1,"Kiểm nhận, kiểm tra và phân loại khi hàng đến là công đoạn nhận hàng."],
        ["Hoạt động trả lại vật liệu (như pallet, hộp giao hàng) về tổ chức để tái sử dụng, tái chế hoặc xử lý an toàn được gọi là:",["Quản lý phân phối","Hậu cần ngược (hoặc phân phối ngược)","Xử lý nguyên liệu","Kiểm soát hàng tồn kho"],1,"Vật liệu quay về để tái sử dụng, tái chế hoặc xử lý thuộc logistics ngược."],
        ["Tổ chức truyền thống của nhiều doanh nghiệp thường tạo nhóm các hoạt động theo mấy chức năng chủ yếu?",["2","3","4","5"],1,"Sơ đồ truyền thống trong đề gồm ba nhóm chức năng."],
        ["Ba chức năng chủ yếu trong sơ đồ tổ chức truyền thống của doanh nghiệp là:",["Marketing, Tài chính, Sản xuất","Marketing, Nhân sự, Kỹ thuật","Tài chính, Nhân sự, Bán hàng","Sản xuất, Nghiên cứu, Phát triển"],0,"Ba chức năng được hỏi là marketing, tài chính và sản xuất."],
        ["Doanh nghiệp có mấy cách lựa chọn về hình thức cấu trúc tổ chức logistics và quản lý chuỗi cung ứng?",["2 cách","3 cách","4 cách","5 cách"],1,"Có ba hình thức: không chính tắc, nửa chính tắc và chính tắc."],
        ["Hình thức tổ chức nào không đòi hỏi bất kỳ sự thay đổi nào trong cấu trúc tổ chức hiện tại, mà dựa vào sự bắt buộc hoặc thuyết phục để tạo nên sự phối hợp?",["Hình thức tổ chức không chính tắc","Hình thức tổ chức nửa chính tắc","Hình thức tổ chức chính tắc","Hình thức tổ chức ma trận thuần túy"],0,"Tổ chức không chính tắc điều phối thông qua ảnh hưởng, thuyết phục hoặc cơ chế phối hợp."],
        ["Kiểu cấu trúc tổ chức trong đó nhà quản lý logistics chịu trách nhiệm đối với toàn bộ hệ thống logistics nhưng không có quyền lực trực tiếp đối với các hoạt động từng phần được gọi là:",["Hình thức tổ chức không chính tắc","Hình thức tổ chức nửa chính tắc (tổ chức ma trận)","Hình thức tổ chức chính tắc","Hình thức tổ chức phân tán"],1,"Trong mô hình ma trận, trách nhiệm và quyền quyết định được chia sẻ giữa các bộ phận."],
        ["Chiến lược nào tập trung vào việc kết hợp các hoạt động mua hàng, cung ứng, tồn kho, vận chuyển và thực hiện đơn đặt hàng nhằm đạt hiệu quả tối đa trong vận động hàng hóa?",["Chiến lược quá trình (process strategy)","Chiến lược thị trường (market strategy)","Chiến lược thông tin (information strategy)","Chiến lược cạnh tranh"],0,"Chiến lược quá trình tích hợp các khâu để tối ưu dòng hàng."],
        ["Thiết kế tổ chức của doanh nghiệp nhằm theo đuổi mấy chiến lược công ty theo bài giảng?",["2 chiến lược","3 chiến lược","4 chiến lược","5 chiến lược"],1,"Ba định hướng trong bộ câu hỏi là quá trình, thị trường và thông tin."],
        ["Chiến lược nào tập trung vào việc kết hợp các hoạt động mua hàng, cung ứng, tồn kho, vận chuyển và thực hiện đơn đặt hàng nhằm đạt hiệu quả tối đa trong vận động hàng hóa?",["Chiến lược quá trình (process strategy)","Chiến lược thị trường (market strategy)","Chiến lược thông tin (information strategy)","Chiến lược cạnh tranh"],0,"Mục tiêu tối ưu dòng hàng xuyên suốt các khâu thuộc chiến lược quá trình."],
        ["Mục tiêu chính của Lean là gì?",["Giảm thiểu một phần lãng phí trong sản xuất","Loại bỏ tất cả những lãng phí đến mức có thể trong quá trình sản xuất","Tăng quy mô lô sản xuất","Tăng mức tồn kho để đảm bảo nguồn cung"],1,"Lean hướng đến loại bỏ các hoạt động không tạo giá trị và giảm lãng phí."],
        ["Theo bảng so sánh, sản xuất LEAN có định hướng theo:",["Cung cấp (đẩy)","Khách hàng (kéo)","Dự báo bán hàng","Quy mô lô lớn"],1,"Hệ thống kéo khởi phát từ nhu cầu của khách hàng hoặc công đoạn sau."],
        ["Mô hình Lean được đảm bảo hoạt động hiệu quả dựa trên bao nhiêu nguyên lý chính?",["4 nguyên lý","5 nguyên lý","6 nguyên lý","7 nguyên lý"],1,"Đáp án tham khảo. Khung Lean phổ biến có năm nguyên lý: giá trị, dòng giá trị, dòng chảy, kéo và hoàn thiện. Nếu giáo trình dùng một khung khác, số nguyên lý có thể khác."],
        ["Nguyên lý nào của Lean liên quan đến việc không ngừng phát hiện những nguyên nhân tiềm tàng của hoạt động không tạo ra giá trị và loại bỏ chúng?",["Nhận diện các lãng phí","Dòng chảy liên tục","Cơ chế kéo trong sản xuất","Cải tiến liên tục (KAIZEN)"],3,"Kaizen là cải tiến liên tục nhằm tìm và loại bỏ nguyên nhân gây lãng phí."],
        ["Ai phát triển và hoàn thiện JIT (Just in Time), và được xem là “cha đẻ” của phương pháp này?",["James Womack","Taiichi Ohno (Toyota)","Michael Porter","Peter Drucker"],1,"Taiichi Ohno là nhân vật chủ chốt phát triển Hệ thống Sản xuất Toyota và triển khai JIT."],
        ["JIT được hiểu với nghĩa đơn giản nhất là gì?",["Đúng sản phẩm - đúng số lượng - đúng nơi - đúng thời điểm cần thiết","Sản xuất hàng loạt với số lượng lớn nhất có thể","Dự trữ tồn kho tối đa để đáp ứng nhu cầu","Tối đa hóa lợi nhuận trong ngắn hạn"],0,"JIT cung ứng đúng thứ cần thiết, đúng lượng, đúng nơi và đúng lúc."],
        ["Theo bài giảng, JIT xác định có bao nhiêu loại lãng phí cần loại bỏ trong hệ thống sản xuất?",["5 loại","6 loại","7 loại","8 loại"],2,"Hệ thống Sản xuất Toyota truyền thống nhận diện bảy loại lãng phí; một số tài liệu Lean mở rộng thành tám."]
      ]},
      {title:"Ôn tập Logistics · Câu 31–60", quizQuestions:[
        ["Công cụ hỗ trợ vận hành hệ thống JIT, là một chiếc thẻ chứa thông tin về sản phẩm, sức chứa container và địa chỉ quy trình làm việc, được gọi là:",["Thẻ SCOR","Kanban","Thẻ CPFR","Thẻ ERP"],1,"Kanban là tín hiệu cho phép bổ sung, sản xuất hoặc di chuyển một lượng hàng xác định."],
        ["Mô hình SCOR đề xuất doanh nghiệp cần lưu ý đo lường và cải thiện khả năng trong mấy lĩnh vực hoạt động chính của chuỗi cung ứng?",["3 lĩnh vực","4 lĩnh vực (Lập kế hoạch, Cung ứng, Sản xuất, Phân phối)","5 lĩnh vực","6 lĩnh vực"],1,"Đáp án tham khảo. Đề gọi tên bốn hoạt động Plan, Source, Make và Deliver. Các phiên bản SCOR đầy đủ khác có thể gồm Return, Enable hoặc nhóm quy trình khác."],
        ["CPFR là viết tắt của cụm từ nào?",["Customer Planning, Forecasting, and Replenishment","Collaborative Planning, Forecasting, and Replenishment","Central Planning, Forecasting, and Retailing","Company Planning, Forecasting, and Reporting"],1,"CPFR là lập kế hoạch, dự báo và bổ sung hàng trên cơ sở hợp tác."],
        ["Hệ thống kiểm soát nào kết hợp cả kiểm soát đóng và mở, cho phép nhà quản lý hành động như “chiếc van an toàn” khi hệ thống tự động bị rối loạn?",["Hệ thống kiểm soát mở","Hệ thống kiểm soát đóng","Hệ thống kiểm soát hỗn hợp","Hệ thống kiểm soát tự động hoàn toàn"],2,"Hệ thống hỗn hợp kết hợp phản hồi tự động với khả năng can thiệp của nhà quản lý."],
        ["Logistics được hiểu là quá trình tối ưu hóa về vị trí, vận chuyển và dự trữ các nguồn tài nguyên từ điểm đầu tiên của dây chuyền cung ứng đến:",["Người tiêu dùng cuối cùng","Nhà sản xuất","Nhà cung cấp nguyên liệu","Bộ phận sản xuất"],0,"Dòng logistics đầu ra phục vụ việc đưa hàng đến người tiêu dùng cuối cùng."],
        ["Trong hoạt động kinh doanh, logistics mô tả cách doanh nghiệp mua, xử lý, lưu trữ và:",["Sản xuất sản phẩm","Di chuyển hàng hóa trong chuỗi cung ứng nội bộ","Quảng bá sản phẩm","Xác định giá bán"],1,"Di chuyển và lưu trữ hàng là chức năng logistics trực tiếp."],
        ["Mục tiêu quan trọng của logistics là đảm bảo hàng hóa được giao:",["Với chi phí sản xuất cao nhất","Sau thời gian lưu kho dài nhất","Theo kế hoạch marketing","Đúng thời gian, địa điểm và số lượng mong muốn"],3,"Mục tiêu phục vụ là giao đúng thời gian, địa điểm và số lượng."],
        ["Theo cách tiếp cận trong bài giảng, chuỗi cung ứng nội bộ của doanh nghiệp bắt đầu khi doanh nghiệp:",["Đặt mua hàng hóa, vật tư hoặc nguyên liệu","Bán sản phẩm cho khách hàng","Xuất hóa đơn cho khách hàng","Hoàn thành sản xuất"],0,"Theo phạm vi mô tả của đề, quá trình nội bộ bắt đầu từ việc đặt mua đầu vào."],
        ["Chuỗi cung ứng nội bộ kết thúc khi hàng hóa:",["Được nhập vào kho nguyên liệu","Được đưa vào sản xuất","Rời khỏi cơ sở chuỗi cung ứng cuối cùng để đến khách hàng bên ngoài","Được kiểm tra chất lượng"],2,"Đề xác định ranh giới cuối của chuỗi nội bộ khi hàng rời cơ sở cuối để đến khách bên ngoài."],
        ["Trong chương 1 của bài giảng, nguyên liệu thô, con người, thiết bị và thông tin được xem là:",["Hoạt động","Đầu vào","Đầu ra","Dịch vụ"],1,"Nhân lực, vật tư, thiết bị và thông tin là nguồn lực đưa vào quá trình."],
        ["Trong quá trình tạo ra đầu ra của tổ chức, sản xuất, phục vụ, vận tải và bán hàng thuộc nhóm:",["Đầu vào","Đầu ra","Hoạt động","Nguồn lực tài chính"],2,"Sản xuất, phục vụ, vận tải và bán hàng là các hoạt động xử lý hoặc cung ứng."],
        ["Một trong những yếu tố đầu ra của hoạt động tổ chức được đề cập trong bài giảng là:",["Nguyên liệu thô","Thiết bị","Thông tin","Hàng hóa"],3,"Hàng hóa là một đầu ra của quá trình tổ chức được mô tả."],
        ["Một trong những yếu tố thúc đẩy sự phát triển của logistics hiện đại là:",["Giảm ứng dụng công nghệ thông tin","Thương mại hóa thiết bị vi xử lý","Giảm trao đổi dữ liệu","Hạn chế sử dụng máy tính"],1,"Vi xử lý giúp phổ cập xử lý dữ liệu, tự động hóa và theo dõi vận hành."],
        ["Công nghệ mã vạch (bar code) được đề cập trong bài giảng như một tiến bộ hỗ trợ:",["Hoạt động marketing","Hoạt động tài chính","Hoạt động logistics","Hoạt động tuyển dụng"],2,"Mã vạch hỗ trợ nhận diện, kiểm kê, theo dõi hàng và xử lý giao nhận."],
        ["EDI trong logistics được sử dụng nhằm:",["Thay thế hoàn toàn phương tiện vận tải","Trao đổi dữ liệu điện tử giữa các cơ sở kinh doanh","Tăng mức tồn kho","Giảm nhu cầu trao đổi thông tin"],1,"EDI trao đổi chứng từ hoặc dữ liệu chuẩn hóa giữa các hệ thống doanh nghiệp."],
        ["Theo bài giảng, sự phát triển của logistics kinh doanh có thể được chia thành:",["3 giai đoạn","4 giai đoạn","5 giai đoạn","6 giai đoạn"],3,"Đáp án tham khảo. Cùng khung sáu cấp độ với câu 3."],
        ["Logistics tại chỗ (workplace logistics) tập trung vào:",["Dòng vận động nguyên vật liệu tại một vị trí làm việc","Dòng tiền giữa các doanh nghiệp","Hoạt động bán hàng quốc tế","Quản lý mạng lưới khách hàng"],0,"Logistics tại chỗ xét dòng vật liệu trong một vị trí làm việc."],
        ["Logistics cơ sở sản xuất (facility logistics) tập trung vào dòng vận động của nguyên liệu:",["Giữa các quốc gia","Giữa các xưởng làm việc trong nội bộ một cơ sở sản xuất","Giữa khách hàng và nhà bán lẻ","Giữa các ngân hàng"],1,"Logistics cơ sở xét các xưởng hoặc công đoạn trong cùng một cơ sở."],
        ["Logistics công ty (corporate logistics) liên quan đến dòng vận động của:",["Chỉ tiền mặt","Chỉ hàng hóa thành phẩm","Nguyên vật liệu và thông tin giữa các cơ sở sản xuất và quá trình sản xuất trong công ty","Chỉ thông tin marketing"],2,"Logistics công ty liên kết dòng nguyên vật liệu và thông tin trong phạm vi doanh nghiệp."],
        ["Ba dòng liên kết chủ yếu trong chuỗi cung ứng gồm:",["Dòng sản xuất, dòng marketing, dòng nhân sự","Dòng thông tin, dòng sản phẩm và dòng tài chính","Dòng tiền, dòng nhân sự và dòng marketing","Dòng bán hàng, dòng quảng cáo và dòng sản xuất"],1,"Ba dòng là thông tin, sản phẩm và tài chính."],
        ["Dòng thông tin trong chuỗi cung ứng thế hiện:",["Giao nhận đơn đặt hàng và theo dõi quá trình dịch chuyển hàng hóa, chứng từ","Chỉ sự vận động của hàng hóa","Chỉ sự chuyển giao tiền","Chỉ hoạt động sản xuất"],0,"Đơn đặt hàng, dữ liệu theo dõi và chứng từ thuộc luồng thông tin."],
        ["Dòng sản phẩm trong chuỗi cung ứng là:",["Dòng tiền giữa khách hàng và nhà cung cấp","Dòng chứng từ thanh toán","Con đường dịch chuyển của hàng hóa và dịch vụ từ nhà cung cấp tới khách hàng","Dòng dữ liệu dự báo"],2,"Dòng sản phẩm thể hiện việc dịch chuyển hàng hóa hoặc dịch vụ đến khách hàng."],
        ["Dòng tài chính trong chuỗi cung ứng thể hiện:",["Sự di chuyển của nguyên liệu","Dòng tiền và chứng từ thanh toán giữa khách hàng và nhà cung cấp","Sự di chuyển của sản phẩm","Hoạt động lưu kho"],1,"Dòng tài chính gồm thanh toán, công nợ và chứng từ gắn với dòng tiền."],
        ["Điểm nhấn của logistics chuỗi cung ứng là:",["Tính độc lập giữa các doanh nghiệp","Tập trung vào một bộ phận duy nhất","Tính tương tác và sự kết nối giữa các chủ thể trong chuỗi","Loại bỏ hoàn toàn nhà cung cấp"],2,"Tính liên kết và phối hợp giữa các chủ thể là điểm cốt lõi."],
        ["Việc thiết lập tổ chức logistics và quản lý chuỗi cung ứng nhằm tạo điều kiện thuận lợi cho doanh nghiệp:",["Tăng số lượng phòng ban","Tối ưu hóa các hoạt động logistics","Giảm vai trò của nhà quản lý","Loại bỏ hệ thống kiểm soát"],1,"Cấu trúc tổ chức giúp phối hợp và tối ưu các hoạt động logistics."],
        ["Theo bài giảng, mọi doanh nghiệp đều cần một cấu trúc chức năng nhất định để:",["Chỉ quản lý tài chính","Chỉ quản lý nhân sự","Đảm bảo sự dịch chuyển của hàng hóa và dịch vụ","Chỉ thực hiện hoạt động marketing"],2,"Cơ cấu chức năng phân vai để hàng hóa và dịch vụ vận động thông suốt."],
        ["Cấu trúc tổ chức truyền thống thường nhóm các hoạt động theo các chức năng chủ yếu như:",["Tài chính, sản xuất và marketing","Logistics, vận tải và kho hàng","Mua hàng, bán hàng và vận tải","Kho hàng, cảng biển và hải quan"],0,"Ba nhóm truyền thống trong đề là tài chính, sản xuất và marketing."],
        ["Một vấn đề của việc phân tán hoạt động logistics trong các phòng ban chức năng là:",["Luôn làm giảm chi phí logistics","Có thể phát sinh mâu thuẫn giữa các mục tiêu chức năng","Làm tăng sự thống nhất tuyệt đối","Loại bỏ nhu cầu phối hợp"],1,"Từng bộ phận có thể tối ưu chỉ tiêu riêng và làm phát sinh xung đột mục tiêu."],
        ["Một doanh nghiệp muốn tập trung mua hàng, cung ứng, tồn kho, vận chuyển và thực hiện đơn hàng nên xem xét:",["Chiến lược quá trình","Chiến lược thị trường","Chiến lược thông tin","Chiến lược tài chính"],0,"Tích hợp các nghiệp vụ để vận hành dòng hàng là chiến lược quá trình."],
        ["Một doanh nghiệp muốn tập trung mua hàng, cung ứng, tồn kho, vận chuyển và thực hiện đơn hàng nên xem xét:",["Chiến lược quá trình","Chiến lược thị trường","Chiến lược thông tin","Chiến lược tài chính"],0,"Câu lặp của câu 59, cùng đáp án."]
      ]},
      {title:"Ôn tập Logistics · Câu 61–90", quizQuestions:[
        ["Mục tiêu chính của chiến lược quá trình là:",["Tập trung vào quảng cáo sản phẩm","Đạt hiệu quả tối đa trong vận động hàng hóa từ nguồn hàng đến khách hàng","Tăng số lượng trung gian","Chỉ tăng mức tồn kho"],1,"Chiến lược quá trình hướng đến hiệu quả toàn tuyến từ nguồn đến khách hàng."],
        ["Chiến lược thị trường định hướng mạnh vào:",["Giảm số lượng khách hàng","Tăng hàng tồn kho","Dịch vụ khách hàng","Giảm thông tin giữa các bộ phận"],2,"Chiến lược thị trường ưu tiên nhu cầu và chất lượng phục vụ khách hàng."],
        ["Trong chiến lược thị trường, hoạt động nào được kết hợp để hướng đến dịch vụ khách hàng?",["Tài chính và sản xuất","Bán hàng và logistics","Sản xuất và kế toán","Mua hàng và nhân sự"],1,"Kết hợp bán hàng với logistics giúp cân đối cam kết dịch vụ và năng lực giao hàng."],
        ["Chiến lược thông tin đặc biệt quan trọng đối với doanh nghiệp có:",["Quy mô phân phối nhỏ và tồn kho thấp","Ít điểm phân phối","Mạng lưới phân phối đáng kể và lượng tồn kho cao","Không có hệ thống phân phối"],2,"Mạng phân phối lớn và nhiều tồn kho làm tăng nhu cầu thông tin kịp thời."],
        ["Theo bài giảng, ba hình thức tổ chức logistics và SCM gồm:",["Không chính tắc, bán chính thức và chính tắc","Đóng, mở và hỗn hợp","Quá trình, thị trường và thông tin","Lean, JIT và SCOR"],0,"Ba dạng cơ cấu được nêu gồm không chính tắc, nửa chính tắc và chính tắc."],
        ["Hình thức tổ chức không chính tắc chủ yếu tìm cách:",["Thay đổi hoàn toàn cơ cấu tổ chức","Phối hợp hoạt động mà không nhất thiết thay đổi cơ cấu hiện tại","Loại bỏ quyền của nhà quản lý","Tách logistics khỏi doanh nghiệp"],1,"Hình thức này tăng phối hợp trong cơ cấu hiện có."],
        ["Trong tổ chức ma trận, nhà quản lý logistics và SCM:",["Có quyền lực trực tiếp đối với mọi hoạt động bộ phận","Không chịu trách nhiệm về logistics","Chia sẻ quyền quyết định và giải quyết vấn đề với nhà quản lý khu vực hoạt động","Thay thế hoàn toàn cơ cấu tổ chức truyền thống"],2,"Quyết định được chia sẻ giữa quản lý logistics và các quản lý chức năng."],
        ["Một đặc điểm của hình thức tổ chức chính tắc là:",["Không có tuyến quyền lực","Không xác định trách nhiệm","Tạo ra các tuyến quyền lực và trách nhiệm rõ ràng đối với logistics và SCM","Không có nhà quản lý logistics"],2,"Hình thức chính tắc xác định rõ thẩm quyền và trách nhiệm."],
        ["Mục tiêu cơ bản của mô hình LEAN là:",["Loại bỏ lãng phí và nâng cao hiệu quả","Tăng tồn kho","Tăng thời gian chờ","Tăng các hoạt động không tạo giá trị"],0,"Lean tăng giá trị cho khách hàng bằng việc giảm lãng phí."],
        ["Trong Lean, “dòng chảy liên tục” hướng đến việc gì?",["Tăng thời gian chờ giữa các công đoạn","Hạn chế sự dừng, chờ, gián đoạn và các điểm thắt cổ chai","Tăng tồn kho giữa các công đoạn","Tăng số lần quay lại của sản phẩm"],1,"Dòng chảy liên tục giảm thời gian chờ, điểm nghẽn và gián đoạn."],
        ["Cơ chế kéo trong sản xuất của Lean còn được gọi là:",["TQM","SCOR","JIT","CPFR"],2,"Đáp án tham khảo. JIT là phương thức cung ứng đúng lúc sử dụng cơ chế kéo. Hai khái niệm liên hệ chặt chẽ nhưng không hoàn toàn đồng nghĩa."],
        ["JIT được hiểu đơn giản là:",["Sản xuất càng nhiều càng tốt","Đúng sản phẩm, đúng số lượng, đúng nơi, đúng thời điểm cần thiết","Duy trì tồn kho ở mức cao","Sản xuất trước khi có nhu cầu"],1,"JIT tập trung cung ứng đúng sản phẩm, số lượng, nơi và thời điểm cần."],
        ["Một mục tiêu quan trọng của JIT là:",["Tăng tồn kho thành phẩm","Tăng thời gian giao hàng","Giảm tồn kho đến mức tối thiểu có thể","Tăng thời gian thiết lập sản xuất"],2,"JIT giảm tồn kho dư thừa trong khi vẫn phải đáp ứng nhu cầu."],
        ["Trong JIT, \"Leadtime\" là:",["Thời gian thiết lập hệ thống sản xuất","Thời gian từ lúc đặt hàng đến khi hàng được giao","Thời gian lưu kho thành phẩm","Thời gian vận chuyển nội bộ"],1,"Câu này dùng lead time theo nghĩa thời gian từ đặt hàng đến giao hàng."],
        ["Một trong những yếu tố chính của hệ thống JIT là:",["Tồn kho cao","Kích thước lô hàng lớn","Kích thước lô hàng nhỏ","Sản xuất không ổn định"],2,"Lô nhỏ hỗ trợ bổ sung thường xuyên và giảm tồn kho giữa các công đoạn."],
        ["Chủ doanh nghiệp thuê một công ty cung cấp dịch vụ cho một hoạt động đơn lẻ làm thủ tục hải quan thì được xem là:",["1PL (Logistics bên thứ nhất).","2PL (Logistics bên thứ hai).","3PL (Logistics bên thứ ba).","4PL (Logistics bên thứ tư)."],1,"Đáp án tham khảo. Theo cách phân loại đơn giản trong đề, thuê một dịch vụ đơn lẻ được xếp 2PL. Trong thực tiễn, dịch vụ khai thuê hải quan cũng có thể nằm trong gói 3PL."],
        ["Kanban là công cụ được sử dụng để:",["Tăng sản xuất thừa","Hỗ trợ vận hành hệ thống JIT và kiểm soát số lượng linh kiện trong từng quy trình","Thay thế hoàn toàn hệ thống vận tải","Tăng mức tồn kho an toàn"],1,"Kanban kiểm soát lượng sản phẩm hoặc linh kiện và kích hoạt bổ sung theo nhu cầu."],
        ["Mô hình SCOR gồm bốn lĩnh vực lớn nào?",["Plan - Source - Make - Deliver","Buy - Store - Sell - Return","Plan - Buy - Store - Sell","Source - Transport - Store - Market"],0,"Đáp án tham khảo. Bốn nhóm đề hỏi là Plan, Source, Make, Deliver. Không nên xem đây là danh mục của mọi phiên bản SCOR."],
        ["Logistics hàng tiêu dùng nhanh (FMCG) chủ yếu liên quan đến loại hàng hóa nào?",["Hàng tiêu dùng thiết yếu có thời hạn sử dụng ngắn.","Hàng hóa độc hại.","Hàng hóa xa xỉ.","Máy móc công nghiệp."],0,"Đáp án tham khảo. A gần nhất. FMCG chủ yếu là hàng tiêu dùng bán nhanh và mua thường xuyên; không phải mọi mặt hàng FMCG đều có hạn sử dụng ngắn."],
        ["Thời gian trong vận tải bao gồm:",["Thời gian chuyên chở, thời gian dừng, thời gian vận hành không có hàng.","Thời gian vận chuyển hàng hóa, thời gian chờ đợi bốc, xếp hàng hóa.","Thời gian vận chuyển hàng hóa, thời gian chờ đợi bốc, xếp hàng hóa và làm thủ tục xuất phát phương tiện vận tải.","Thời gian chuyên chở, thời gian dừng, thời gian chờ đợi bốc, xếp hàng hóa."],0,"Đáp án tham khảo. Nếu tính toàn bộ thời gian vận hành phương tiện, xét cả thời gian có hàng, dừng và chạy rỗng. Cần nêu phạm vi vì các phương án khác cũng liệt kê một số cấu phần."],
        ["Theo hình thái vận động của sản phẩm trong hệ thống logistics, tồn kho được chia thành loại:",["Tồn kho trong các cơ sở logistics.","Tồn kho trong kho nguyên vật liệu và thành phẩm.","Tồn kho tại các cơ sở logistics và tồn kho trên đường vận chuyển.","Tồn kho chu kỳ và tồn kho thường xuyên."],2,"Theo trạng thái vận động, hàng có thể đang lưu tại cơ sở hoặc đang vận chuyển."],
        ["Mua hàng theo lô lớn có đặc điểm là:",["Mua ít hơn nhu cầu bán ra trong một thời gian.","Mua nhiều hơn nhu cầu bán ra trong một thời gian.","Mua chính xác theo nhu cầu bán ra.","Không dựa trên dự báo nhu cầu."],1,"Một lô lớn có thể vượt nhu cầu bán ra trong kỳ ngắn và tạo tồn kho chu kỳ."],
        ["Mô hình Just-in-Time (JIT) nhấn mạnh:",["Mua hàng số lượng lớn để dự trữ","Cung ứng đúng số lượng, đúng thời điểm cần thiết","Tăng tồn kho an toàn","Mua hàng giá thấp nhất"],1,"JIT bổ sung theo nhu cầu thực về lượng và thời điểm."],
        ["Đối tượng hàng hóa xuất nhập khẩu kho ngoại quan là:",["Hàng hóa được sản xuất tại Việt Nam.","Hàng hóa được sản xuất tại các nước ngoài.","Hàng đã làm xong thủ tục hải quan chờ xuất khẩu.","Hàng hóa được sản xuất bởi các doanh nghiệp nước có vốn đầu tư nước ngoài."],2,"Hàng đã làm thủ tục chờ xuất khẩu là nhóm phù hợp trong các lựa chọn, không phải nhóm duy nhất có thể gửi kho ngoại quan."],
        ["Đối tượng hàng hóa xuất nhập khẩu kho ngoại quan là:",["Hàng hóa được sản xuất tại Việt Nam.","Hàng hóa được sản xuất tại các nước ngoài.","Hàng đã làm xong thủ tục hải quan chờ xuất khẩu.","Hàng hóa được sản xuất bởi các doanh nghiệp nước có vốn đầu tư nước ngoài."],2,"Câu lặp của câu 84, cùng đáp án."],
        ["Mục tiêu của mua hàng là:",["Đảm bảo cho hoạt động của doanh nghiệp được liên tục, ổn định.","Mua được hàng với giá cạnh tranh.","Tồn kho tối ưu.","Đảm bảo hoạt động liên tục, mua hàng với giá cạnh tranh và duy trì tồn kho tối ưu"],3,"Mua hàng cần cân bằng tính liên tục, giá mua và mức tồn kho."],
        ["Logistics đầu vào (Inbound logistics) liên quan đến:",["Các hoạt động đảm bảo cung ứng sản phẩm đến tay khách hàng.","Các hoạt động đảm bảo cung ứng sản phẩm đến tay khách hàng một cách tối ưu về vị trí, thời gian và chi phí.","Các hoạt động nhằm đảm bảo cung ứng một cách tối ưu (cả về vị trí, thời gian và chi phí) các yếu tố đầu vào (nguyên vật liệu, máy móc, thiết bị, thông tin, ...) cho hoạt động sản xuất kinh doanh của doanh nghiệp.","Các hoạt động phân phối sản phẩm đầu ra đến khách hàng một cách tối ưu về vị trí, thời gian và chi phí."],2,"Inbound logistics tổ chức đưa và xử lý đầu vào để phục vụ sản xuất, kinh doanh."],
        ["Thời gian trong vận tải bao gồm:",["Thời gian chuyên chở, thời gian dừng, thời gian vận hành không có hàng.","Thời gian vận chuyển hàng hóa, thời gian chờ đợi bốc, xếp hàng hóa.","Thời gian vận chuyển hàng hóa, thời gian chờ đợi bốc, xếp hàng hóa và làm thủ tục xuất phát phương tiện vận tải.","Thời gian chuyên chở, thời gian dừng, thời gian chờ đợi bốc, xếp hàng hóa."],0,"Đáp án tham khảo. Câu lặp của câu 80, cùng giả định về phạm vi thời gian."],
        ["Quản lý hàng hóa tại kho ngoại quan thuộc về:",["UBND các tỉnh, thành phố trực thuộc Trung ương","Tổng cục Hải quan Việt Nam","Cục Hải quan tỉnh/ thành phố","Cơ quan quản lý nhà nước tại địa phương và cơ quan hải quan có thẩm quyền."],2,"Đáp án tham khảo. Ý được hỏi là cơ quan hải quan quản lý trực tiếp kho. Tên đơn vị có thể thay đổi theo tổ chức quản lý từng thời kỳ."],
        ["Kho ngoại quan được thành lập ở các khu vực sau:",["Các tỉnh, thành phố lớn.","Các khu vực có điều kiện thuận lợi cho việc vận chuyển hàng hóa.","Các khu công nghiệp, khu công nghệ cao, khu chế xuất, các khu kinh tế đặc biệt khác theo quy định của chính phủ","Các khu vực có điều kiện thuận lợi cho vận chuyển hàng hóa và các tỉnh, thành phố lớn."],2,"Đáp án tham khảo. C nêu nhóm địa bàn được quy định cụ thể nhất trong các lựa chọn. Danh mục địa bàn thực tế không chỉ gồm nhóm này."]
      ]},
      {title:"Ôn tập Logistics · Câu 91–118", quizQuestions:[
        ["Đối tượng hàng hóa xuất nhập khẩu kho ngoại quan là:",["Hàng đã làm xong thủ tục hải quan chờ xuất khẩu.","Hàng hóa được sản xuất tại Việt Nam.","Hàng hóa được sản xuất tại các nước ngoài.","Hàng hóa được sản xuất bởi các doanh nghiệp nước có vốn đầu tư nước ngoài."],0,"Cùng nội dung với câu 84, nhưng phương án đúng được chuyển lên A."],
        ["Kho định hướng thị trường được xây dựng chủ yếu ở đâu để tối ưu khả năng phân phối hàng hóa?",["Các khu công nghiệp.","Gần khách hàng mục tiêu.","Gần nhà cung cấp.","Ở những nơi sản xuất có chi phí thấp nhất."],1,"Đặt kho gần khách mục tiêu giúp giảm cự ly phân phối cuối và cải thiện thời gian phục vụ."],
        ["Logistics ngược (Reverse Logistics) tập trung vào:",["Vận chuyển hàng xuất khẩu","Thu hồi, tái chế, xử lý sản phẩm sau tiêu dùng","Nhập khẩu nguyên liệu","Phân phối bán lẻ"],1,"Logistics ngược tổ chức dòng thu hồi, đổi trả, tái sử dụng, tái chế hoặc xử lý."],
        ["Chức năng của kho hàng:",["Lưu giữ hàng hóa.","Gom hàng.","Bảo quản hàng hóa.","Thực hiện chức năng lưu giữ, gom và bảo quản hàng hóa trong quá trình lưu thông."],3,"Kho kết hợp lưu giữ, bảo quản và gom hàng trong lưu thông."],
        ["Tính năng vận hành của Hệ thống thông tin WMS:",["Tối ưu không gian kho; theo dõi hàng tồn kho; Nhập hàng và lưu kho; Bốc dỡ và bốc xếp; Quản lý đặt hàng; Quản lý nhân lực; Quản lý bến bãi; báo cáo kho.","Tối ưu không gian kho; theo dõi hàng tồn kho; Nhập hàng và lưu kho; Bốc dỡ và bốc xếp; Quản lý đặt hàng; Quản lý nhân lực.","Tối ưu không gian kho; theo dõi hàng tồn kho; Nhập hàng và lưu kho; Bốc dỡ và bốc xếp; Quản lý đặt hàng; Quản lý bến bãi; báo cáo kho.","Tối ưu không gian kho; theo dõi hàng tồn kho; Nhập hàng và lưu kho; Bốc dỡ và bốc xếp; Quản lý đặt hàng; Quản lý nhân lực; báo cáo kho."],0,"A liệt kê đầy đủ nhất các tính năng trong đề. WMS thực tế có thể tích hợp hệ thống quản lý bến bãi."],
        ["Một công ty bán trung bình 20 đơn vị hàng mỗi ngày và làm việc 240 ngày mỗi năm. Giá hàng là 100 USD/đơn vị. Hãy tính lượng đặt hàng tối ưu (EOQ), với giả định chi phí mỗi lần đặt hàng là 60 USD và tỷ lệ lưu kho hằng năm là 20% giá hàng.",["EOQ = 160 đơn vị","EOQ = 180 đơn vị","EOQ = 170 đơn vị","EOQ = 190 đơn vị"],2,"Đáp án tham khảo. Giả sử 60 USD là chi phí mỗi lần đặt và 20%/năm là tỷ lệ lưu kho. D = 20 × 240 = 4.800, H = 100 × 20% = 20 USD/đơn vị/năm. EOQ = √(2 × 4.800 × 60 ÷ 20) ≈ 169,71, chọn 170."],
        ["Các loại container phổ biến hiện nay là:",["Container 20 feet","Container 20 feet và container 30 feet.","Container 40 feet","Container 20 feet và container 40 feet."],3,"Hai kích cỡ container phổ biến là 20 feet và 40 feet."],
        ["Logistics bên thứ ba (3PL) là:",["Doanh nghiệp tự tổ chức logistics cho mình","Nhà sản xuất đảm nhận logistics","Doanh nghiệp thuê ngoài cung cấp dịch vụ logistics chuyên nghiệp","Cơ quan quản lý nhà nước"],2,"3PL là nhà cung cấp bên ngoài đảm nhận các dịch vụ logistics cho doanh nghiệp."],
        ["Trong các hoạt động sau, đâu được xem là dịch vụ logistics theo quy định hiện hành?",["Sản xuất.","Hoạt động chế biến và tạo ra sản phẩm mới từ hàng hóa.","Gia công hàng hóa.","Thủ tục hải quan (Khai tờ khai hải quan xuất khẩu và nhập khẩu)."],3,"Khai thuê hải quan là dịch vụ hỗ trợ logistics được nhận diện rõ trong các lựa chọn."],
        ["Nguyên tắc \"Phù hợp về số lượng\" trong mua hàng nhằm:",["Đảm bảo hàng mua về luôn dư thừa.","Tránh tình trạng gián đoạn sản xuất hoặc tồn kho quá mức.","Giảm chất lượng hàng hóa mua vào.","Tăng chi phí vận chuyển."],1,"Mua đúng lượng giúp tránh thiếu vật tư và giảm tồn kho dư thừa."],
        ["Logistics ngược có thể xuất phát từ:",["Sản xuất","Phân phối","Tiêu dùng","Nhiều khâu của quá trình lưu chuyển hàng hóa trong chuỗi cung ứng"],3,"Hàng có thể quay ngược từ khâu sản xuất, phân phối hoặc tiêu dùng."],
        ["Mục tiêu của mua hàng là:",["Đảm bảo cho hoạt động của doanh nghiệp được liên tục, ổn định.","Mua được hàng với giá cạnh tranh.","Tồn kho tối ưu.","Đảm bảo hoạt động liên tục, mua hàng với giá cạnh tranh và duy trì tồn kho tối ưu."],3,"Câu lặp của câu 86, cùng đáp án."],
        ["Đặc điểm của vận chuyển hàng hóa:",["Là một hoạt động dịch chuyển vị trí của hàng hóa và phương tiện vận chuyển.","Là hoạt động vận chuyển xuyên qua nhiều lãnh thổ, địa bàn, biên giới của nhiều quốc gia, liên quan đến cơ chế quản lý điều hành hàng hóa xuất nhập khẩu của các quốc gia, các cam kết quốc tế, luật quốc tế, hiệp hội về vận tải quốc tế.","Chi phí vận chuyển làm tăng hiệu quả kinh doanh xuất nhập khẩu của các doanh nghiệp.","Là hoạt động đưa hàng hóa từ nơi này đến nơi khác nhằm đáp ứng nhu cầu lưu thông và phân phối hàng hóa."],3,"Đáp án tham khảo. D mô tả đầy đủ mục đích của vận chuyển nói chung. A cũng mô tả đặc điểm dịch chuyển, nên câu cần làm rõ phạm vi."],
        ["Lý do doanh nghiệp mua hàng là:",["Đáp ứng nhu cầu tiêu dùng và sử dụng hàng hóa trong doanh nghiệp.","Đảm bảo hàng dự trữ, nguồn hàng bán ra và đáp ứng các hoạt động dịch vụ hỗ trợ khác.","Phục vụ chủ yếu cho hoạt động sản xuất và gia công sản phẩm.","Đáp ứng nhu cầu mua sắm cá nhân của người lao động trong doanh nghiệp."],1,"Đáp án tham khảo. B là phương án bao quát nhất trong đề. Mua hàng còn có thể phục vụ sản xuất hoặc nhu cầu sử dụng nội bộ."],
        ["Logistics được hiểu như là:",["Các hoạt động dịch vụ gắn liền với quá trình phân phối, lưu thông hàng hóa và các hoạt động thương mại có liên quan.","Hoạt động sản xuất hàng hóa gắn liền với quá trình tạo ra và hoàn thiện sản phẩm.","Hoạt động mua bán hàng hóa gắn liền với quá trình trao đổi giữa các chủ thể trên thị trường.","Hoạt động tiêu dùng hàng hóa gắn liền với quá trình sử dụng sản phẩm của khách hàng."],0,"Logistics liên quan đến quản lý dòng hàng, lưu thông và các dịch vụ hỗ trợ."],
        ["Chi phí vận tải trong logistics và quản lý chuỗi cung ứng phụ thuộc vào các yếu tố sau:",["Đối tượng chuyên chở, công cụ vận tải, khoảng cách địa lý, thời gian trong vận tải.","Đối tượng chuyên chở, thời gian trong vận tải, khoảng cách địa lý.","Đối tượng chuyên chở, khoảng cách địa lý.","Đối tượng chuyên chở, thời gian vận tải."],0,"Loại hàng, phương tiện, cự ly và thời gian đều có thể tác động đến chi phí."],
        ["Mô hình chuỗi Logistics, dịch vụ Logistics được cung cấp đầy đủ, một \"chuỗi\", được quản lý chặt chẽ theo hệ thống và mang giá trị cốt lõi, tầm chiến lược, hợp tác lâu bền.",["Logistics bên thứ nhất (1PL- First Party Logistics)","Logistics bên thứ hai (2PL- Second Party Logistics)","Logistics bên thứ ba (3PL- Third Party Logistics)","Logistics bên thứ tư (4PL- Fourth Party Logistics)"],3,"4PL nhấn mạnh tích hợp nhiều dịch vụ và quản trị chuỗi ở cấp chiến lược."],
        ["Chi phí vận tải trong logistics và quản lý chuỗi cung ứng phụ thuộc vào các yếu tố sau:",["Đối tượng chuyên chở, công cụ vận tải, khoảng cách địa lý, thời gian trong vận tải.","Đối tượng chuyên chở, thời gian trong vận tải, khoảng cách địa lý.","Đối tượng chuyên chở, khoảng cách địa lý.","Đối tượng chuyên chở, thời gian vận tải."],0,"Câu lặp của câu 106, cùng đáp án."],
        ["Vai trò của kho hàng là:",["Đảm bảo tính liên tục của quá trình sản xuất và phân phối hàng hóa.","Phối hợp sản phẩm.","Hỗ trợ quá trình cung cấp dịch vụ khách hàng.","Đảm bảo sự cân đối giữa hoạt động lưu trữ, sản xuất và phân phối hàng hóa."],3,"Đáp án tham khảo. D bao quát vai trò điều hòa giữa lưu trữ, sản xuất và phân phối. A–C cũng có thể là những vai trò cụ thể."],
        ["Hoạt động vận chuyển hàng hóa thường có sự tham gia của những chủ thể nào?",["Người gửi hàng, người nhận hàng, nhà vận chuyển.","Người gửi hàng, người nhận hàng, nhà vận chuyển và chính phủ.","Người gửi hàng, người nhận hàng, nhà vận chuyển, chính phủ và công chúng.","Người gửi hàng, người nhận hàng, nhà vận chuyển, chính phủ, công chúng và một số doanh nghiệp có liên quan."],3,"Đáp án tham khảo. D bao quát các bên trực tiếp và liên quan; nếu chỉ hỏi ba bên trực tiếp chính của giao dịch thì A sát hơn."],
        ["Theo tiêu chí quyền sở hữu, loại hình kho nào dưới đây là đúng?",["Kho lạnh","Kho công cộng","Kho kín","Kho mở"],1,"Kho công cộng là một loại kho trong cách phân loại theo sở hữu hoặc quyền sử dụng; kho lạnh, mở và kín mô tả đặc tính khác."],
        ["Đặc điểm của logistics:",["Logistics là một hoạt động riêng lẻ.","Logistics liên quan đến tài nguyên, các yếu tố đầu vào cần thiết.","Logistics là một quá trình, không phải là một hoạt động riêng lẻ.","Logistics là một quá trình liên quan đến tài nguyên và các yếu tố đầu vào cần thiết."],3,"D kết hợp cả đặc điểm logistics là một quá trình và phạm vi liên quan đến các nguồn lực."],
        ["Các dịch vụ cung cấp tại kho CFS đảm nhận:",["Vận chuyển hàng hóa.","Hỗ trợ chủ hàng, bên vận tải chia tách lô hàng nhập khẩu chờ làm thủ tục hải quan, hoặc đóng ghép container xuất sang các nước thứ ba.","Làm thủ tục thuê tàu biển vận chuyển.","Cung cấp dịch vụ lưu trữ và bảo quản hàng hóa trong quá trình vận chuyển."],1,"CFS tập trung gom hàng lẻ, chia tách lô hàng và đóng ghép container."],
        ["Kho ngoại quan được thành lập ở các khu vực sau:",["Các tỉnh, thành phố lớn.","Các khu vực có điều kiện thuận lợi cho việc vận chuyển hàng hóa.","Các khu công nghiệp, khu công nghệ cao, khu chế xuất, các khu kinh tế đặc biệt khác theo quy định của chính phủ.","Các khu vực tập trung nhiều doanh nghiệp xuất nhập khẩu và hoạt động thương mại."],2,"Đáp án tham khảo. C là lựa chọn cụ thể nhất trong bộ đáp án, tương tự câu 90."],
        ["Hệ thống bảo quản hàng hóa trong kho không bao gồm yếu tố nào sau đây?",["Số lượng nhân viên bán hàng.","Trang thiết bị công nghệ.","Hệ thống thông tin và quản lý kho.","Tổ chức lao động trong kho."],0,"Nhân viên bán hàng không phải một cấu phần của hệ thống bảo quản trong kho."],
        ["Chủ doanh nghiệp thuê một công ty cung cấp dịch vụ cho một hoạt động đơn lẻ làm thủ tục hải quan thì được xem là:",["1PL (Logistics bên thứ nhất).","2PL (Logistics bên thứ hai).","3PL (Logistics bên thứ ba).","4PL (Logistics bên thứ tư)."],1,"Đáp án tham khảo. Câu lặp của câu 76, cùng quy ước phân loại dịch vụ đơn lẻ."],
        ["Theo hình thái vận động của sản phẩm trong hệ thống logistics là:",["Tồn kho trong các cơ sở logistics.","Tồn kho trong kho nguyên vật liệu và thành phẩm.","Tồn kho tại các cơ sở logistics và tồn kho trên đường vận chuyển.","Tồn kho chu kỳ và tồn kho thường xuyên"],2,"Cùng nội dung với câu 81: tồn kho tại cơ sở và tồn kho đang vận chuyển."],
        ["Chức năng bảo quản hàng hóa của kho hàng là:",["Phải đảm bảo chăm sóc và giữ gìn hàng hóa không bị hư hỏng hay mất mát, nguyên vẹn về số lượng, chất lượng.","Phải đảm bảo chăm sóc và giữ gìn hàng hóa không bị hư hỏng hay mất mát, nguyên vẹn về số lượng, chất lượng trong suốt quá trình hàng hóa lưu kho; chất xếp hàng phải tận dụng được tối đa diện tích và dung tích kho.","Phải đảm bảo chăm sóc và giữ gìn hàng hóa không bị hư hỏng hay mất mát, nguyên vẹn về số lượng, chất lượng trong suốt quá trình hàng hóa lưu kho; chất xếp hàng phải tận dụng được tối đa diện tích và dung tích kho, thuận tiện cho việc nhặt hàng.","Phải đảm bảo chăm sóc và giữ gìn hàng hóa không bị hư hỏng hay mất mát, nguyên vẹn về số lượng, chất lượng trong suốt quá trình hàng hóa lưu kho; chất xếp hàng phải tận dụng được tối đa diện tích và dung tích kho."],2,"Đáp án tham khảo. C đầy đủ nhất vì nêu bảo quản nguyên vẹn, tận dụng dung tích và thuận tiện lấy hàng. B và D bị trùng trong bản gốc."]
      ]}
    ]},
    {id:'phap-luat-dai-cuong', title:'Pháp luật đại cương', exams:[]},
    {id:'tiep-thi-can-ban', title:'Tiếp thị căn bản', exams:[]},
    {id:'logistics-va-van-tai-da-phuong-thuc', title:'Logistics và vận tải đa phương thức', exams:[]},
    {id:'quan-tri-thu-mua-va-chuoi-cung-ung', title:'Quản trị thu mua và chuỗi cung ứng', exams:[]},
    {id:'nguyen-ly-ke-toan-2', title:'Nguyên lý kế toán 2', exams:[]}
  ]}
];
const durationMinutes = 30;
const modes = [
  {id:'quiz', label:'Trắc nghiệm', icon:'quiz'},
  {id:'short', label:'Trả lời ngắn', icon:'pen'},
  {id:'essay', label:'Tự luận', icon:'book'}
];
const pages = [['home','Tổng quan','home'],['majors','Ngành học','book'],['gpa','Tính điểm','math'],['forum','Diễn đàn','pen'],['account','Tài khoản','user']];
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
let resultRankingMessage = '';
let showDetails = false;
const examsFor = (major, subject) => majors[major].topics[subject].exams;
const hasFormat = (exam, format) => Boolean(exam[format] || exam[format+'Questions']);
const examNumber = (exams, format, index) =>
  exams.slice(0,index+1).filter(topic=>hasFormat(topic,format)).length;
const subjectTotal = subject => subject.exams.reduce((sum,exam)=>sum+modes.filter(format=>hasFormat(exam,format.id)).length,0);
const totalFor = major => major.topics.reduce((sum, subject) => sum + subjectTotal(subject), 0);
const total = majors.reduce((sum, major) => sum + totalFor(major), 0);
const key = (major, subject, format, examIndex) =>
  [majors[major].topics[subject].id, format, examIndex].join(':');
const quizTotalFor = major => major.topics.reduce((sum,subject)=>
  sum+subject.exams.filter(exam=>hasFormat(exam,'quiz')).length,0);
const quizTotal = majors.reduce((sum,major)=>sum+quizTotalFor(major),0);
const countFor = (major,index) => major.topics.reduce((sum,subject,subjectIndex)=>
  sum+subject.exams.filter((exam,examIndex)=>hasFormat(exam,'quiz') &&
    Object.hasOwn(results,key(index,subjectIndex,'quiz',examIndex))).length,0);
const button = (label, action, style='primary') => '<button type="button" class="'+style+'" data-action="'+action+'">'+label+'</button>';
const backButton = (destination, action) =>
  button('<span class="back-arrow" aria-hidden="true">←</span><span>Quay lại <span class="back-destination">'+destination+'</span></span>', action, 'back-button');
const tile = (symbol, colors=['#e8edf1','#354b5d']) => '<span class="tile-icon" style="--bg:'+colors[0]+';--fg:'+colors[1]+'">'+icon(symbol)+'</span>';
const intro = (title, detail) => '<div class="intro"><h1 tabindex="-1">'+title+'</h1><p>'+detail+'</p></div>';
const accountingPerspective = subject => subject.id==='nguyen-ly-ke-toan-1'
  ? '<p class="auth-notice">Khi làm bài, hãy đứng trên góc độ của doanh nghiệp được nêu trong đề và ghi nhận nghiệp vụ trên sổ kế toán của doanh nghiệp đó.</p>'
  : '';
const card = (title, description, footer, action, symbol, colors) =>
  '<button type="button" class="card" data-action="'+action+'">'+tile(symbol,colors)+'<h3>'+title+'</h3><p>'+description+'</p><footer><span>'+footer+'</span>'+icon('arrow')+'</footer></button>';
const majorCards = () => '<div class="cards">'+majors.map((major,index) =>
  card(major.name,major.topics.map(topic=>topic.title).join(' · '),totalFor(major)+' đề','major:'+index,major.icon,major.colors)).join('')+'</div>';
function subjectSearch(currentMajor = null) {
  return '<section class="subject-search" aria-label="Tìm kiếm môn học">'+
    '<label for="subject-search">Tìm môn học</label>'+
    '<div class="subject-search-field">'+icon('search')+
    '<input id="subject-search" type="search" placeholder="Ví dụ: kinh tế vĩ mô" autocomplete="off" aria-controls="subject-search-results"></div>'+
    '<div id="subject-search-results" class="cards">'+
    (currentMajor===null?'':subjectSearchCards('',currentMajor))+'</div>'+
    '<p class="subject-search-status" role="status"></p></section>';
}

function subjectSearchCards(query, currentMajor) {
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
  const terms=normalize(query).trim().split(/\s+/).filter(Boolean);
  if (!terms.length && currentMajor===null) return '';
  return majors.flatMap((major,majorId)=>{
    if (currentMajor!==null && majorId!==currentMajor) return [];
    return major.topics.map((subject,subjectId)=>{
      const title=normalize(subject.title);
      return terms.every(term=>title.includes(term))
        ? card(subject.title,currentMajor===null?major.name:'',subjectTotal(subject)+' đề',
            'subject:'+subjectId+':'+majorId,'book',major.colors)
        : '';
    });
  }).join('');
}

const stats = done => '<div class="stats'+(account?'':' guest-stats')+'">'+[
  ['book','Ngành học',majors.length],
  ['quiz','Đề ôn tập',total],
  ['chart','Đề trắc nghiệm đã nộp',done+'/'+quizTotal]
].slice(0,account?3:2).map(([symbol,label,value])=>'<div class="stat">'+tile(symbol)+'<div><small>'+label+'</small><b>'+value+'</b></div></div>').join('')+'</div>';
const meter = value => '<div class="meter" role="progressbar" aria-label="Tỉ lệ đề đã nộp" aria-valuenow="'+value+'"><span style="width:'+value+'%"></span></div>';
nav.innerHTML = pages.map(([id,label,symbol])=>button(icon(symbol)+label,id,'nav-button')).join('');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileNav = mobileMenu.querySelector('nav');
mobileNav.innerHTML = pages.map(([id,label,symbol])=>
  button(icon(symbol)+'<span>'+label+'</span>'+icon('arrow'),id,'nav-button')).join('');

function mobileOverview() {
  const positions=[[50,9],[85,37],[74,81],[26,81],[15,37]];
  return '<section class="mobile-overview"><h1 tabindex="-1">Học hôm nay, nhớ lâu hơn.</h1>'+
    '<nav class="orbit-menu" aria-label="Điều hướng nhanh">'+
    pages.map(([id,label,symbol],index)=>{
      const [x,y]=positions[index];
      return '<button type="button" class="orbit-item" data-action="'+id+'" style="--orbit-x:'+x+'%;--orbit-y:'+y+'%"'+
        (id===page?' aria-current="page"':'')+'>'+icon(symbol)+'<span>'+label+'</span></button>';
    }).join('')+
    '<button type="button" class="orbit-center" data-menu-open aria-haspopup="dialog" aria-controls="mobile-menu">'+
    icon('menu')+'<span>Menu</span></button></nav></section>';
}

document.addEventListener('click',event=>{
  if (event.target.closest('[data-menu-open]')) mobileMenu.showModal();
});
mobileMenu.addEventListener('click',event=>{
  if (event.target===mobileMenu || event.target.closest('[data-menu-close], button[data-action]')) mobileMenu.close();
});
matchMedia('(max-width: 700px)').addEventListener('change',event=>{
  if (!event.matches && mobileMenu.open) mobileMenu.close();
});


function questionsFor(topic, format) {
  if (format==='quiz' && topic.quizQuestions) return topic.quizQuestions;
  const writtenQuestions=format==='short'?topic.shortQuestions:topic.essayQuestions;
  if (format!=='quiz' && writtenQuestions) return writtenQuestions.map(([prompt,answer,note])=>[prompt,[answer],0,note]);
  if (format!=='quiz') {
    const [prompt,answer,note]=topic[format];
    return [[prompt,[answer],0,note]];
  }
  const [prompt,...answers]=topic[format];
  return [[prompt,answers,0,topic.quizExplanation]];
}

function subjectUpdates() {
  const rows = majors.flatMap(major=>major.topics.map(subject=>{
    const counts = modes.map(({id})=>{
      const count = subject.exams.reduce((sum, topic)=>
        sum + (!topic.sampleOnly && hasFormat(topic,id) ? questionsFor(topic,id).length : 0),0);
      const hasSamples = subject.exams.some(topic=>topic.sampleOnly && hasFormat(topic,id));
      const label = count ? count+' câu' : 'Chưa cập nhật'+(hasSamples ? '<br><small>Có câu mẫu</small>' : '');
      return '<td>'+label+'</td>';
    });
    return '<tr><th scope="row">'+subject.title+'</th>'+counts.join('')+'</tr>';
  }));
  return '<section class="panel study-updates" aria-labelledby="study-updates-title">'+
    '<h2 id="study-updates-title">Cập nhật các môn học</h2>'+
    '<div class="study-updates-scroll" role="region" aria-labelledby="study-updates-title" tabindex="0">'+
    '<table><thead><tr><th scope="col">Môn học</th>'+
    modes.map(({label})=>'<th scope="col">'+label+'</th>').join('')+
    '</tr></thead><tbody>'+rows.join('')+'</tbody></table></div></section>';
}

function optionLabel(topic, answers, index) {
  const offset=topic.quizQuestions?0:topicIndex%answers.length;
  const position=(index+offset)%answers.length;
  return String.fromCharCode(65+position)+'. '+answers[index];
}

const subjectTheory = {
  'phap-luat-dai-cuong': [
    ['Nhà nước và pháp luật', 'Nhà nước tổ chức quyền lực công và quản lý xã hội. Pháp luật là hệ thống quy tắc xử sự chung do Nhà nước ban hành hoặc thừa nhận và bảo đảm thực hiện.', 'Khi phân tích tình huống, hãy phân biệt quy tắc pháp luật với chuẩn mực đạo đức và quy định nội bộ.'],
    ['Quy phạm và quan hệ pháp luật', 'Khi đọc một quy phạm, xác định hoàn cảnh áp dụng, cách xử sự và hậu quả pháp lý nếu có. Các nội dung này có thể nằm ở nhiều điều khoản.', 'Khi phân tích quan hệ pháp luật, xác định chủ thể, đối tượng mà các bên hướng đến, quyền và nghĩa vụ của từng bên.'],
    ['Vi phạm và trách nhiệm pháp lý', 'Xét hành vi, căn cứ pháp luật và các điều kiện phát sinh trách nhiệm theo từng lĩnh vực. Các dạng thường gặp gồm trách nhiệm hình sự, hành chính, dân sự và kỷ luật.', 'Ví dụ, vi phạm nghĩa vụ hợp đồng có thể dẫn đến trách nhiệm dân sự. Cần đọc điều khoản hợp đồng và quy định áp dụng trước khi kết luận.'],
    ['Nhập môn dân sự và lao động', 'Pháp luật dân sự điều chỉnh nhiều quan hệ tài sản và nhân thân trên cơ sở bình đẳng. Pháp luật lao động điều chỉnh quan hệ lao động và các quan hệ liên quan.', 'Khi đọc tình huống hợp đồng, ghi lại các bên, nội dung cam kết, thời điểm thực hiện và dữ kiện cho thấy cam kết đã được thực hiện ra sao.']
  ],
  'tiep-thi-can-ban': [
    ['Giá trị khách hàng và nghiên cứu thị trường', 'Tiếp thị bắt đầu từ việc hiểu khách hàng, thiết kế giá trị và đưa giá trị đó đến thị trường. Nghiên cứu thị trường cần xác định câu hỏi, nguồn dữ liệu và cách chọn mẫu.', 'Ví dụ, khảo sát lý do bỏ giỏ hàng để phân biệt trở ngại về giá, phí giao hàng và quy trình thanh toán.'],
    ['Phân khúc, chọn thị trường và định vị', 'STP gồm phân khúc thị trường, chọn nhóm khách hàng mục tiêu và xác định vị trí thương hiệu muốn tạo trong nhận thức của nhóm đó.', 'Một ứng dụng ôn tập có thể nhắm đến sinh viên cần luyện nhanh và định vị bằng đề ngắn kèm lời giải.'],
    ['Sản phẩm, giá, phân phối và xúc tiến', '4P gồm sản phẩm, giá, phân phối và xúc tiến. Các quyết định cần phù hợp với định vị và hành vi mua của nhóm mục tiêu.', 'Ví dụ, nếu nhắm đến khách mua nhanh, hãy kiểm tra mức độ thuận tiện của kênh bán cùng với giá và thông điệp truyền thông.'],
    ['Đo lường kết quả tiếp thị', 'Chọn chỉ số theo mục tiêu. Độ phủ đo số người được tiếp cận. Tỷ lệ chuyển đổi lấy số lượt đạt hành động mục tiêu chia cho số lượt đủ điều kiện trong cùng kỳ.', 'Nếu 40 trong 1.000 lượt truy cập hoàn tất đơn hàng thì tỷ lệ chuyển đổi theo lượt truy cập là 4%.']
  ],
  'logistics-va-van-tai-da-phuong-thuc': [
    ['Phương thức và tổ chức vận tải', 'So sánh đường bộ, đường sắt, đường biển, đường thủy nội địa và hàng không theo chi phí, thời gian, năng lực chuyên chở và mức độ ổn định.', 'Một tuyến có thể dùng xe tải để gom hàng, tàu biển cho chặng chính và xe tải giao chặng cuối.'],
    ['Hợp đồng và chứng từ vận tải đa phương thức', 'Vận tải đa phương thức sử dụng ít nhất hai phương thức theo một hợp đồng vận tải đa phương thức. Người kinh doanh vận tải đa phương thức chịu trách nhiệm thực hiện hợp đồng đã nhận.', 'Khi đọc chứng từ, xác định nơi nhận và giao hàng, các bên, mô tả hàng, thời điểm bàn giao và các điều kiện trách nhiệm.'],
    ['Container và điểm chuyển tải', 'Container chuẩn hóa đơn vị xếp dỡ, giúp chuyển phương thức thuận tiện. Điểm chuyển tải cần phối hợp lịch phương tiện, bãi và chứng từ.', 'Nếu tàu đến sau giờ đóng bãi của chặng tiếp theo, thời gian chờ có thể làm mất lợi thế của tuyến nhanh hơn.'],
    ['Chi phí, thời gian và rủi ro tuyến', 'So sánh tổng chi phí từ nơi nhận đến nơi giao, gồm cước từng chặng, xếp dỡ, lưu kho và phụ phí. Đánh giá thêm thời gian chờ và độ biến động.', 'So sánh các tuyến ở cùng phạm vi dịch vụ, cùng loại hàng và cùng thời hạn giao.']
  ],
  'quan-tri-thu-mua-va-chuoi-cung-ung': [
    ['Quy trình thu mua', 'Bắt đầu từ nhu cầu và đặc tả, sau đó tìm nguồn cung, đánh giá chào giá, đặt hàng, theo dõi giao và đối chiếu chứng từ.', 'Trước khi đặt hàng, kiểm tra số lượng, tiêu chuẩn chất lượng, hạn giao và điều kiện nghiệm thu.'],
    ['Đánh giá nhà cung cấp và tổng chi phí sở hữu', 'Đánh giá giá mua cùng với chất lượng, độ tin cậy giao hàng, năng lực và rủi ro. Tổng chi phí sở hữu có thể gồm vận chuyển, kiểm tra, tồn kho và xử lý lỗi.', 'Báo giá thấp hơn có thể dẫn đến tổng chi phí cao hơn nếu thường xuyên phải đổi hàng hoặc mua gấp để bù thiếu.'],
    ['Dự báo, tồn kho và điểm đặt hàng lại', 'Trong mô hình đơn giản, điểm đặt hàng lại bằng nhu cầu dự kiến trong thời gian chờ cộng tồn kho an toàn.', 'Nếu dùng 20 đơn vị mỗi ngày, thời gian chờ là 5 ngày và tồn kho an toàn là 30 đơn vị thì điểm đặt hàng lại là 130 đơn vị.'],
    ['Phối hợp chuỗi và đo hiệu suất', 'Chia sẻ dự báo, lịch giao và tồn kho giữa các bên để hạn chế khuếch đại biến động đơn hàng. Theo dõi giao đúng hạn, giao đủ và tỷ lệ hàng lỗi.', 'Khi dùng OTIF, chỉ tính đơn đạt đồng thời đúng hạn và đủ lượng, theo cùng một quy ước và kỳ đo.']
  ],
  'nguyen-ly-ke-toan-2': [
    ['Chu trình kế toán và bút toán điều chỉnh', 'Chu trình đi từ chứng từ đến ghi sổ, điều chỉnh, lập báo cáo và khóa sổ. Kế toán dồn tích ghi nhận nghiệp vụ vào kỳ phát sinh theo điều kiện ghi nhận.', 'Ví dụ, phần tiền thuê đã trả trước được phân bổ vào chi phí theo kỳ sử dụng.'],
    ['Hàng tồn kho và giá vốn', 'Phân biệt giá trị hàng tồn kho với giá vốn đã ghi nhận. Các phương pháp tính giá xuất kho thường học gồm nhập trước xuất trước, bình quân gia quyền và thực tế đích danh.', 'Kiểm tra số lượng và giá trị theo công thức tồn đầu kỳ + nhập trong kỳ − xuất trong kỳ = tồn cuối kỳ.'],
    ['Tài sản cố định và khấu hao', 'Nguyên giá tập hợp các khoản đủ điều kiện để đưa tài sản vào trạng thái sẵn sàng sử dụng. Khấu hao phân bổ giá trị phải khấu hao qua thời gian sử dụng.', 'Ví dụ minh họa đường thẳng, tài sản có nguyên giá 120 triệu, giá trị thanh lý ước tính 20 triệu và dùng 5 năm thì khấu hao là 20 triệu mỗi năm.'],
    ['Doanh thu, chi phí và báo cáo tài chính', 'Kết quả kinh doanh phản ánh doanh thu, thu nhập và chi phí trong kỳ. Bảng cân đối kế toán phản ánh tài sản, nợ phải trả và vốn chủ sở hữu tại một thời điểm.', 'Bán chịu có thể phát sinh doanh thu và khoản phải thu khi đáp ứng điều kiện ghi nhận. Thu tiền sau đó làm giảm khoản phải thu.']
  ]
};

function renderTheory(subject, chapters) {
  return backButton(subject.title,'subject:'+subjectIndex)+intro('Lý thuyết',subject.title)+
    '<section class="panel activity" aria-labelledby="theory-chapters"><h2 id="theory-chapters">Các chương</h2>'+
    chapters.map(([title, ...paragraphs],index)=>
      '<details class="review-explanation"><summary>Chương '+(index+1)+' · '+title+'</summary><div>'+
      paragraphs.map(paragraph=>'<p>'+paragraph+'</p>').join('')+'</div></details>'
    ).join('')+'</section>';
}

const subjectGuides = {
  'kinh-te-van-tai': [
    ['Sản lượng và giá cước', 'Khối lượng luân chuyển = tổng (khối lượng hàng × cự ly từng chặng). Nếu đơn giá tính theo tấn·km, cước vận chuyển = khối lượng luân chuyển tính cước × đơn giá.'],
    ['Doanh thu và giá thành', 'Doanh thu thuần = cước và các khoản thu bổ sung − giảm trừ. Giá thành chuyến = chi phí biến đổi + chi phí cố định phân bổ. Giá thành đơn vị = tổng chi phí ÷ sản lượng tương ứng.'],
    ['Lãi góp và lợi nhuận', 'Lãi góp = doanh thu thuần − chi phí biến đổi. Lợi nhuận theo mô hình của đề = lãi góp − chi phí cố định.'],
    ['ROS, ROI và tỷ suất trên chi phí', 'ROS = lợi nhuận ÷ doanh thu thuần × 100%. Tỷ suất lợi nhuận trên chi phí = lợi nhuận ÷ tổng chi phí × 100%. ROI năm hóa đơn giản = lợi nhuận tháng × 12 ÷ vốn đầu tư bình quân × 100%, nếu lợi nhuận tháng ổn định.'],
    ['Cách làm', 'Đổi về cùng đơn vị và cùng kỳ. Khi so sánh hai phương án, tính lại các biến thay đổi trước rồi mới tính lợi nhuận và tỷ suất.']
  ],
  'nguyen-ly-ke-toan-1': [
    ['Phương trình kế toán', 'Tài sản = Nợ phải trả + Vốn chủ sở hữu. Xác định khoản mục nào tăng hoặc giảm từ góc độ doanh nghiệp trong đề.'],
    ['Định khoản', 'Tài khoản tài sản thường tăng bên Nợ, giảm bên Có. Nợ phải trả và vốn chủ sở hữu thường tăng bên Có, giảm bên Nợ. Kiểm tra tổng Nợ bằng tổng Có và lưu ý các tài khoản điều chỉnh hoặc công nợ ứng trước.'],
    ['Giá nhập kho', 'Giá gốc = giá mua − khoản giảm giá hoặc chiết khấu thương mại + chi phí thu mua trực tiếp + thuế không được hoàn lại. Tách riêng thuế GTGT đầu vào được khấu trừ.'],
    ['Giá xuất kho', 'FIFO lấy từ lô nhập sớm nhất còn tồn. Bình quân cả kỳ = tổng giá trị hàng có thể xuất ÷ tổng số lượng hàng có thể xuất trong kỳ. Nếu bình quân sau mỗi lần nhập, tính lại đơn giá từ lượng và giá trị tồn ngay sau lần nhập đó.'],
    ['Cách làm', 'Ghi rõ đơn vị tiền của đề. Với bài tồn kho, theo dõi số lượng và giá trị sau từng lần nhập, xuất rồi đối chiếu tồn cuối kỳ.']
  ],
  'kinh-te-vi-mo': [
    ['GDP theo chi tiêu', 'GDP = C + I + G + (X − M), lần lượt gồm tiêu dùng, đầu tư, chi tiêu chính phủ cho hàng hóa và dịch vụ, và xuất khẩu ròng.'],
    ['GDP danh nghĩa và thực', 'GDP danh nghĩa dùng giá hiện hành. GDP thực dùng giá năm gốc. Chỉ số điều chỉnh GDP = GDP danh nghĩa ÷ GDP thực × 100 khi hai chỉ tiêu dùng cùng quy ước năm gốc.'],
    ['Lạm phát', 'Tỷ lệ lạm phát theo CPI = (CPI kỳ này − CPI kỳ trước) ÷ CPI kỳ trước × 100%. So sánh hai kỳ tương ứng.'],
    ['Cách làm', 'Xác định đề hỏi mức giá, tốc độ thay đổi giá hay sản lượng. Khi tính GDP, kiểm tra hàng hóa và dịch vụ có được sản xuất trong nước trong kỳ hay không và tránh tính trùng đầu vào trung gian.']
  ],
  'gioi-thieu-logistics': [
    ['Lượng đặt hàng kinh tế', 'EOQ = √(2DS ÷ H), với D là nhu cầu năm, S là chi phí mỗi lần đặt, H là chi phí lưu kho một đơn vị mỗi năm. Nếu đề cho tỷ lệ lưu kho năm, H = đơn giá × tỷ lệ lưu kho.'],
    ['Điểm đặt hàng lại', 'Khi nhu cầu bình quân ổn định, điểm đặt hàng lại = nhu cầu bình quân mỗi ngày × thời gian chờ tính bằng ngày + tồn kho an toàn nếu có.'],
    ['Mức độ phục vụ', 'OTIF = số đơn vừa đúng hạn vừa đủ lượng ÷ tổng số đơn được đánh giá × 100%.'],
    ['Cách làm', 'Với câu lý thuyết, xác định dòng hàng, thông tin hoặc tài chính, sau đó xác định công đoạn và bên chịu trách nhiệm. Với bài tính, kiểm tra chi phí tính theo lần đặt hay theo đơn vị, rồi quy đổi về cùng kỳ.']
  ]
};

function renderSubjectGuide(subject, number) {
  const guide = subjectGuides[subject.id];
  if (!guide) return '';
  return '<details class="review-explanation"><summary>Xem công thức và hướng dẫn <span class="review-sr">câu '+number+'</span></summary>'+
    '<div>'+guide.map(([title, text])=>'<p><strong>'+title+'</strong><br>'+text+'</p>').join('')+'</div></details>';
}

function renderStudyTopic(major, subject, format, topic) {
  const questions=questionsFor(topic,format.id);
  return intro('Đề '+examNumber(subject.exams,format.id,topicIndex)+' · '+topic.title,major.name+' · '+subject.title+' · '+format.label)+accountingPerspective(subject)+
    (format.id==='essay' && topic.essaySource ? '<p class="auth-notice">'+topic.essaySource+'</p>' : '')+
    '<section class="panel activity" aria-labelledby="study-questions"><h2 id="study-questions">'+questions.length+' câu hỏi</h2>'+
    questions.map(([prompt,answers,answer,note],index)=>{
      const number=index+1;
      const label=format.id==='essay'?'Bài giải gợi ý':'Đáp án mẫu';
      return '<article class="review-card"><header class="review-head"><span class="review-number">Câu '+number+'</span></header>'+
        '<h4>'+prompt.split('\n').join('<br>')+'</h4><details class="review-explanation"><summary>Xem đáp án và giải thích <span class="review-sr">câu '+number+'</span></summary>'+
        '<div><p><strong>'+label+'</strong><br>'+answers[answer].split('\n').join('<br>')+'</p>'+
        (note?'<p><strong>Giải thích</strong></p>'+note.split('\n').map(step=>'<p>'+step+'</p>').join(''):'')+'</div></details>'+renderSubjectGuide(subject,number)+'</article>';
    }).join('')+'</section>';
}

function exam(major, subject, format, topic) {
  const questions=questionsFor(topic,'quiz');
  const heading=intro('Đề '+examNumber(subject.exams,format.id,topicIndex)+' · '+topic.title,major.name+' · '+subject.title+' · '+format.label)+accountingPerspective(subject);
  if (submission===null) {
    const fields=questions.map(([prompt,answers],q)=>{
      const name='answer-'+q;
      const offset=topic.quizQuestions?0:topicIndex%answers.length;
      const options=answers.map((_, index)=>(index+answers.length-offset)%answers.length);
      const inputs=options.map(index=>'<label class="option"><input type="radio" name="'+name+'" value="'+index+'"> '+optionLabel(topic,answers,index)+'</label>').join('');
      return '<fieldset><legend>Câu '+(q+1)+'. '+prompt+'</legend>'+inputs+'</fieldset>';
    }).join('');
    return heading+'<form id="exam" class="panel activity">'+fields+'<button class="primary" type="submit">Nộp bài</button></form>';
  }
  const correct=questions.filter(([, , answer],q)=>submission[q]===String(answer)).length;
  const summary='Đúng '+correct+'/'+questions.length+' câu · '+
    (10*correct/questions.length).toLocaleString('vi-VN',{maximumFractionDigits:2})+'/10 điểm';
  const details=showDetails ? '<section class="result-details" aria-labelledby="detail-title"><h3 id="detail-title" tabindex="-1">Kết quả chi tiết</h3>'+
    questions.map(([prompt,answers,answer,note],q)=>{
      const selected=submission[q];
      const state=!selected?'blank':selected===String(answer)?'correct':'incorrect';
      const status={blank:'Bỏ trống',correct:'Đúng',incorrect:'Sai'}[state];
      const explanation=note || 'Đối chiếu với đáp án đúng ở trên.';
      return '<article class="review-card review-'+state+'"><header class="review-head"><span class="review-number">Câu '+(q+1)+'</span>'+
        '<span class="review-status">'+status+'</span></header><h4>'+prompt+'</h4>'+
        '<dl class="review-answers"><div><dt>Bạn trả lời</dt><dd class="review-answer" data-answer="'+q+'"></dd></div>'+
        '<div><dt>Đáp án đúng</dt><dd>'+optionLabel(topic,answers,answer)+'</dd></div>'+'</dl>'+
        '<details class="review-explanation"><summary>Giải thích chi tiết <span class="review-sr">câu '+(q+1)+'</span></summary>'+
        '<div><p>'+explanation+'</p></div></details>'+renderSubjectGuide(subject,q+1)+'</article>';
    }).join('')+'</section>' : '';
  return heading+'<section class="panel activity"><h2 tabindex="-1">Kết quả bài làm</h2><p>'+summary+'</p>'+
    (resultRankingMessage?'<p class="result-ranking" id="result-ranking" role="status">'+resultRankingMessage+'</p>':'')+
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
  return backButton('Tổng quan','home')+
    intro('Đăng nhập',cloudConfig?'Dùng tài khoản được cấp để xem tiến độ trên các thiết bị.':'Đăng nhập bằng tài khoản đã lưu trong trình duyệt này.')+
    '<p class="auth-notice" role="status">Vui lòng đăng nhập để truy cập các mục học tập và xem tiến độ.</p>'+
    '<form id="auth" class="panel activity auth-form">'+
    '<label>Email<input name="email" type="email" required maxlength="254" autocomplete="username"></label>'+
    '<label>Mật khẩu<input name="password" type="password" required maxlength="128" autocomplete="current-password"></label>'+
    '<p class="auth-error" role="alert"></p><button class="primary" type="submit">Đăng nhập</button></form>';
}

function rankingScores(attempts) {
  const validKeys=new Set(majors.flatMap((major,majorIndex)=>major.topics.flatMap((subject,subjectIndex)=>
    subject.exams.flatMap((topic,index)=>hasFormat(topic,'quiz')?[key(majorIndex,subjectIndex,'quiz',index)]:[])
  )));
  const submitted=new Set();
  const perfect=new Set();
  for (const attempt of attempts) {
    if (!validKeys.has(attempt.examKey)) continue;
    submitted.add(attempt.examKey);
    if (attempt.correct===true) perfect.add(attempt.examKey);
  }
  return {completed:submitted.size,perfect:perfect.size};
}

function needsProfile() {
  return Boolean(account && (account.profileLoading || account.profileLoadFailed ||
    !account.name || !account.birthDate || !account.alias || (cloudConfig && !account.hasRanking)));
}

const weeklySubjects=majors.flatMap(major=>major.topics);
const vietnamDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'});

function rankingWeek(now=Date.now()) {
  const monday=new Date(vietnamDay.format(now)+'T00:00:00Z');
  monday.setUTCDate(monday.getUTCDate()-(monday.getUTCDay()+6)%7);
  const end=new Date(monday);
  end.setUTCDate(end.getUTCDate()+7);
  const key=monday.toISOString().slice(0,10);
  return {
    key,
    start:Date.parse(key+'T00:00:00+07:00'),
    end:Date.parse(end.toISOString().slice(0,10)+'T00:00:00+07:00')
  };
}

function weeklyScores(attempts,week) {
  const quizzes=new Map();
  majors.forEach((major,majorIndex)=>major.topics.forEach((subject,subjectIndex)=>{
    subject.exams.forEach((exam,index)=>{
      if (hasFormat(exam,'quiz')) quizzes.set(key(majorIndex,subjectIndex,'quiz',index),{
        subject:subject.id, questions:questionsFor(exam,'quiz'), scores:[]
      });
    });
  }));
  for (const attempt of attempts) {
    const quiz=quizzes.get(attempt.examKey);
    if (!quiz || !Number.isInteger(attempt.submittedAt) || attempt.submittedAt>=week.end) continue;
    if (typeof attempt.answer!=='string') continue;
    const answers=attempt.answer.split('\n\n');
    if (answers.length!==quiz.questions.length) continue;
    const correct=quiz.questions.filter(([, , answer],index)=>answers[index]===String(answer)).length;
    quiz.scores.push({time:attempt.submittedAt,points:10*correct/quiz.questions.length});
  }
  const totals=new Map(['all',...weeklySubjects.map(subject=>subject.id)].map(id=>[id,{
    exams:0, points:0, retakes:0, gain:0
  }]));
  for (const {subject,scores} of quizzes.values()) {
    if (!scores.length) continue;
    scores.sort((a,b)=>a.time-b.time);
    const inWeek=scores.filter(attempt=>attempt.time>=week.start);
    if (!inWeek.length) continue;
    const best=inWeek.reduce((highest,attempt)=>Math.max(highest,attempt.points),0);
    const retakes=scores.slice(1).filter(attempt=>attempt.time>=week.start);
    for (const group of [totals.get('all'),totals.get(subject)]) {
      group.exams++;
      group.points+=best;
      if (retakes.length) {
        group.retakes++;
        group.gain+=retakes.reduce((highest,attempt)=>Math.max(highest,attempt.points),0)-scores[0].points;
      }
    }
  }
  return Object.fromEntries([...totals].map(([id,group])=>[id,{
    exams:group.exams, average:group.exams?Math.round(100*group.points/group.exams):0,
    retakes:group.retakes, improvement:group.retakes?Math.round(100*group.gain/group.retakes):0
  }]));
}

function publishWeeklyRanking(uid,attempts,week=rankingWeek()) {
  return cloud.saveWeeklyRanking(uid,week.key,{revision:attempts.length,subjects:weeklyScores(attempts,week)});
}

function rankingTable(entries,uid,metric,title,column,format) {
  const number=new Intl.NumberFormat('vi-VN');
  const group=document.createElement('section');
  group.className='leaderboard-card';
  group.innerHTML='<h2 id="ranking-'+metric+'">'+title+'</h2>';
  const ranked=[...entries].sort((a,b)=>
    b[metric]-a[metric] || a.alias.localeCompare(b.alias,'vi'));
  if (ranked.length===0) {
    group.insertAdjacentHTML('beforeend','<p>Chưa có kết quả.</p>');
  } else {
    group.insertAdjacentHTML('beforeend','<table class="leaderboard-table" aria-labelledby="ranking-'+metric+'">'+
      '<thead><tr><th scope="col">Hạng</th><th scope="col">Biệt danh</th><th scope="col">'+column+'</th></tr></thead><tbody></tbody></table>');
    const body=group.querySelector('tbody');
    let rank=0;
    ranked.forEach((entry,index)=>{
      if (entry[metric]!==ranked[index-1]?.[metric]) rank=index+1;
      const row=body.insertRow();
      const badge=document.createElement('span');
      badge.className='leaderboard-rank';
      badge.dataset.rank=String(rank);
      badge.textContent=number.format(rank);
      row.insertCell().append(badge);

      const nickname=document.createElement('th');
      nickname.scope='row';
      nickname.textContent=entry.alias;
      if (entry.uid===uid) {
        row.className='is-current';
        const marker=document.createElement('span');
        marker.className='leaderboard-you';
        marker.textContent='(Bạn)';
        nickname.append(marker);
      }
      row.append(nickname);
      row.insertCell().textContent=format(entry[metric]);
    });
  }
  return group;
}

function renderLeaderboards() {
  const uid=account.uid;
  view.innerHTML=backButton('Tài khoản','account')+intro('Bảng xếp hạng','So sánh tiến độ trắc nghiệm với những người tham gia.')+
    '<section class="panel activity" id="leaderboard"><p role="status">Đang tải bảng xếp hạng…</p></section>';
  const panel=view.querySelector('#leaderboard');
  if (!cloud || !uid) {
    panel.firstElementChild.textContent='Bảng xếp hạng dùng tài khoản Firebase để đồng bộ giữa các thiết bị.';
    return;
  }

  async function refresh() {
    const entries=await cloud.readLeaderboard();
    if (!panel.isConnected || account?.uid!==uid) return;
    panel.innerHTML='<div class="actions">'+button('Đổi biệt danh','account:edit-profile','secondary')+
      '<button class="primary" type="button" id="refresh-ranking">Cập nhật kết quả</button></div><p role="status"></p>';
    const update=panel.querySelector('#refresh-ranking');
    const status=panel.querySelector('[role="status"]');
    update.addEventListener('click',async ()=>{
      if (update.disabled || account?.uid!==uid) return;
      update.disabled=true;
      status.textContent='Đang cập nhật…';
      try {
        const attempts=await cloud.readAttempts(uid);
        await cloud.updateRanking(uid,rankingScores(attempts));
        const weeklySaved=await publishWeeklyRanking(uid,attempts).then(()=>true,()=>false);
        await refresh();
        if (!weeklySaved && panel.isConnected) {
          panel.querySelector('[role="status"]').textContent='Đã cập nhật tích lũy. Chưa lưu được điểm xếp hạng tuần.';
        }
      } catch {
        status.textContent='Chưa cập nhật được kết quả. Vui lòng thử lại.';
      } finally {
        update.disabled=false;
      }
    });

    const weekly=document.createElement('section');
    weekly.className='weekly-rankings';
    weekly.innerHTML='<h2>Xếp hạng tuần</h2><p>Tuần bắt đầu vào thứ Hai, giờ Việt Nam.</p>'+
      '<label>Môn học <select aria-label="Môn học"><option value="all">Tất cả môn học</option></select></label>'+
      '<p role="status">Đang tải xếp hạng tuần…</p><div class="leaderboard-grid"></div>';
    const select=weekly.querySelector('select');
    select.disabled=true;
    for (const subject of weeklySubjects) select.add(new Option(subject.title,subject.id));
    panel.append(weekly);
    const week=rankingWeek();
    cloud.readWeeklyRanking(week.key).then(rows=>{
      if (!weekly.isConnected || account?.uid!==uid) return;
      const weeklyStatus=weekly.querySelector('[role="status"]');
      const grid=weekly.querySelector('.leaderboard-grid');
      const aliases=new Map(entries.map(entry=>[entry.uid,entry.alias]));
      function drawWeek() {
        const scores=rows.flatMap(row=>{
          const stats=row.subjects?.[select.value];
          return aliases.has(row.uid) && stats?[{...stats,uid:row.uid,alias:aliases.get(row.uid)}]:[];
        });
        const average=scores.filter(entry=>entry.exams>=3);
        const improvement=scores.filter(entry=>entry.retakes>0);
        const points=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:2});
        weeklyStatus.textContent='Thành tích tính điểm cao nhất mỗi đề, tối thiểu 3 đề khác nhau. Tiến bộ lấy điểm làm lại tốt nhất trong tuần so với lần làm đầu.';
        grid.replaceChildren(
          rankingTable(average,uid,'average','Thành tích tuần','Điểm / 10',value=>points.format(value/100)),
          rankingTable(improvement,uid,'improvement','Tiến bộ trong tuần','Chênh lệch',value=>
            (value>0?'+':'')+points.format(value/100)+' điểm')
        );
      }
      select.disabled=false;
      select.addEventListener('change',drawWeek);
      drawWeek();
    }).catch(()=>{
      if (weekly.isConnected) weekly.querySelector('[role="status"]').textContent='Chưa tải được xếp hạng tuần. Vui lòng thử lại sau.';
    });

    const grid=document.createElement('div');
    grid.className='leaderboard-grid';
    const number=new Intl.NumberFormat('vi-VN');
    grid.append(
      rankingTable(entries,uid,'completed','Số đề đã nộp','Số đề',value=>number.format(value)),
      rankingTable(entries,uid,'perfect','Số đề từng đạt điểm tuyệt đối','Số đề',value=>number.format(value))
    );
    panel.append(grid);
    const activity=document.createElement('div');
    activity.className='leaderboard-grid';
    activity.innerHTML='<p role="status">Đang tải thời gian hoạt động…</p>';
    panel.append(activity);
    const aliases=new Map(entries.map(entry=>[entry.uid,entry.alias]));
    cloud.readActiveRanking(week.key).then(rows=>{
      if (!activity.isConnected || account?.uid!==uid) return;
      const activeRows=rows.filter(row=>aliases.has(row.uid) && row.activeMs>=1000)
        .map(row=>({...row,alias:aliases.get(row.uid),seconds:Math.floor(row.activeMs/1000)}));
      function duration(seconds) {
        const hours=Math.floor(seconds/3600);
        const minutes=Math.floor(seconds/60)%60;
        return [hours?hours+' giờ':'',minutes?minutes+' phút':'',seconds%60+' giây'].filter(Boolean).join(' ');
      }
      const table=rankingTable(activeRows,uid,'seconds','Thời gian hoạt động trong tuần','Thời gian',duration);
      const note=document.createElement('p');
      note.textContent='Chỉ tính khi tab Ôn Nhanh có tiêu điểm. Bộ đếm dừng sau 30 giây không thao tác.';
      table.append(note);
      activity.replaceChildren(table);
    }).catch(()=>{
      if (activity.isConnected) activity.firstElementChild.textContent='Chưa tải được bảng thời gian hoạt động.';
    });
  }
  refresh().catch(()=>{
    if (panel.isConnected) panel.firstElementChild.textContent='Chưa tải được bảng xếp hạng. Hãy mở lại mục này để thử lại.';
  });
}

function renderAccount(done) {
  const back=backButton('Tài khoản','account');
  if (accountView==='login') {
    view.innerHTML=authScreen();
  } else if (accountView==='profile') {
    view.innerHTML=back+intro('Hồ sơ','Thông tin tài khoản của bạn.')+
      '<section class="panel activity"><dl class="account-info"><dt>Họ và tên</dt><dd id="account-name"></dd><dt>Ngày sinh</dt><dd id="account-birth-date"></dd><dt>Email</dt><dd id="account-email"></dd></dl></section>';
    view.querySelector('#account-name').textContent=account.name;
    view.querySelector('#account-email').textContent=account.email;
    view.querySelector('#account-birth-date').textContent=account.birthDate ? account.birthDate.split('-').reverse().join('/') : 'Chưa cập nhật';
  } else if (accountView==='edit-profile') {
    const required=needsProfile();
    view.innerHTML=(required?'':back)+intro(required?'Hoàn tất thông tin tài khoản':'Chỉnh sửa thông tin',
      required?'Điền họ và tên, ngày sinh đầy đủ và biệt danh để tiếp tục. Bảng xếp hạng hiển thị biệt danh và số đề của bạn.':'Cập nhật thông tin tài khoản.')+
      '<form id="profile-edit" class="panel activity auth-form">'+
      '<label>Họ và tên<input name="fullName" autocomplete="name" maxlength="100" required></label>'+
      '<label>Ngày sinh<input name="birthDate" type="date" autocomplete="bday" required></label>'+
      '<label>Biệt danh bảng xếp hạng<input name="alias" maxlength="40" required></label>'+
      '<p class="auth-error" role="alert"></p><p role="status"></p>'+
      '<div class="actions"><button class="primary" type="submit">Lưu thông tin</button>'+
      (required?button('Đăng xuất','logout','secondary'):'')+
      (account.profileLoadFailed?button('Thử tải lại','retry-profile','secondary'):'')+'</div></form>';
    const form=view.querySelector('#profile-edit');
    form.elements.fullName.value=account.name===account.email?'':account.name;
    form.elements.alias.value=account.alias ?? '';
    form.elements.birthDate.value=account.birthDate ?? '';
    form.elements.birthDate.max=localDate();
    form.querySelector('[type="submit"]').disabled=Boolean(account.profileLoading || account.profileLoadFailed);
    if (account.profileLoading) form.querySelector('[role="status"]').textContent='Đang tải thông tin…';
    if (account.profileLoadFailed) form.querySelector('.auth-error').textContent='Chưa tải được hồ sơ. Hãy thử tải lại.';
  } else if (accountView==='password') {
    view.innerHTML=back+intro('Đổi mật khẩu','Nhập mật khẩu hiện tại và mật khẩu mới.')+
      '<form id="password-change" class="panel activity auth-form">'+
      '<label>Mật khẩu hiện tại<input name="current" type="password" autocomplete="current-password" maxlength="128" required></label>'+
      '<label>Mật khẩu mới<input name="next" type="password" autocomplete="new-password" minlength="6" maxlength="128" required></label>'+
      '<label>Nhập lại mật khẩu mới<input name="confirm" type="password" autocomplete="new-password" minlength="6" maxlength="128" required></label>'+
      '<p>Mật khẩu mới cần ít nhất 6 ký tự.</p><p class="auth-error" role="alert"></p><p role="status"></p>'+
      '<button class="primary" type="submit">Lưu mật khẩu mới</button></form>';
  } else if (accountView==='leaderboard') {
    renderLeaderboards();
  } else if (accountView==='progress') {
    const importButton = cloud && legacyProgress().length ? button('Nhập tiến độ từ trình duyệt này','import-progress','secondary') : '';
    view.innerHTML = back+intro('Tiến độ học tập','Xem số đề trắc nghiệm đã nộp theo từng ngành.')+syncLabel()+importButton+stats(done)+'<section class="panel"><h2>Kết quả theo ngành</h2>'+majors.map((major,index)=>{
      const count=countFor(major,index);
      const available=quizTotalFor(major);
      return '<div class="progress-row"><div><b>'+major.name+'</b><span>'+count+'/'+available+' đề trắc nghiệm</span></div>'+meter(available?Math.round(count/available*100):0)+'</div>';
    }).join('')+'</section>';
    if (cloudConfig && cloudRows.length) {
      view.insertAdjacentHTML('beforeend','<section class="panel activity"><h2>Lịch sử làm bài</h2><ul id="attempt-history"></ul></section>');
      const list=view.querySelector('#attempt-history');
      const labels=new Map(majors.flatMap((major, majorIndex)=>major.topics.flatMap((subject, subjectIndex)=>
        modes.flatMap(format=>subject.exams.map((_, index)=>[
          key(majorIndex,subjectIndex,format.id,index),subject.title+' · '+format.label+' · Đề '+(hasFormat(subject.exams[index],format.id) ? examNumber(subject.exams,format.id,index) : index+1)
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
      '<div class="cards">'+card('Hồ sơ','Xem họ tên, ngày sinh và email','Xem hồ sơ','account:profile','user')+
      card('Chỉnh sửa thông tin','Cập nhật họ và tên, ngày sinh','Chỉnh sửa','account:edit-profile','pen')+
      card('Đổi mật khẩu','Cập nhật mật khẩu đăng nhập','Đổi mật khẩu','account:password','user')+
      card('Đăng xuất','Kết thúc phiên đăng nhập trên trình duyệt này','Đăng xuất','logout','user')+
      card('Bảng xếp hạng','Xem thứ hạng theo kết quả trắc nghiệm','Xem bảng xếp hạng','account:leaderboard','chart')+
      card('Tiến độ','Theo dõi số đề đã nộp theo ngành','Xem tiến độ','account:progress','chart')+'</div>';
  }
}

function localDate() {
  const now=new Date();
  return [now.getFullYear(),now.getMonth()+1,now.getDate()].map(value=>String(value).padStart(2,'0')).join('-');
}

async function saveProfile(form) {
  const submit=form.querySelector('[type="submit"]');
  if (submit.disabled || !account) return;
  const error=form.querySelector('.auth-error');
  const status=form.querySelector('[role="status"]');
  const data=new FormData(form);
  const name=data.get('fullName').trim();
  const birthDate=data.get('birthDate');
  const alias=data.get('alias').trim();
  error.textContent=status.textContent='';
  if (!name || name.length>100) {
    error.textContent='Hãy nhập họ và tên, tối đa 100 ký tự.';
    return;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || birthDate>localDate() || !Number.isFinite(Date.parse(birthDate)) || new Date(birthDate).toISOString().slice(0,10)!==birthDate) {
    error.textContent='Ngày sinh phải là ngày hợp lệ và không nằm trong tương lai.';
    return;
  }
  if (!alias || alias.length>40) {
    error.textContent='Hãy nhập biệt danh, tối đa 40 ký tự.';
    return;
  }
  const signedIn=account;
  const required=needsProfile();
  submit.disabled=true;
  try {
    if (cloudConfig) {
      const scores=signedIn.hasRanking ? null : rankingScores(await cloud.readAttempts(signedIn.uid));
      if (account?.uid!==signedIn.uid) return;
      await cloud.saveProfile(signedIn.uid,{name,birthDate},alias,scores);
      if (account?.uid!==signedIn.uid) return;
    } else {
      const accounts=readStorage(accountsKey,[]);
      const index=accounts.findIndex(item=>item.email===signedIn.email);
      if (index<0) throw new Error('Missing local account');
      accounts[index]={...accounts[index],name,birthDate,alias};
      localStorage.setItem(accountsKey,JSON.stringify(accounts));
    }
    Object.assign(account,{name,birthDate,alias,hasRanking:Boolean(cloudConfig)});
    if (required && form.isConnected) {
      accountView='menu';
      render();
      view.querySelector('h1')?.focus();
      return;
    }
    document.querySelector('.profile b').textContent=name;
    document.querySelector('.avatar').textContent=name.slice(0,1).toUpperCase();
    status.textContent='Đã lưu thông tin.';
  } catch {
    error.textContent='Chưa lưu được thông tin. Vui lòng thử lại.';
  } finally {
    submit.disabled=false;
  }
}

function loadCloudProfile(uid) {
  Promise.all([cloud.readProfile(uid),cloud.readRanking(uid)]).then(([profile,ranking])=>{
    if (account?.uid!==uid) return;
    if (profile) Object.assign(account,profile);
    account.alias=ranking?.alias ?? '';
    account.hasRanking=Boolean(ranking);
    account.profileLoadFailed=false;
  }).catch(()=>{
    if (account?.uid===uid) account.profileLoadFailed=true;
  }).finally(()=>{
    if (account?.uid!==uid) return;
    account.profileLoading=false;
    if (!needsProfile() && page==='account' && accountView==='edit-profile') accountView='menu';
    render();
    if (page==='account' && needsProfile()) view.querySelector('h1')?.focus();
  });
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

async function submitPasswordChange(form) {
  const submit=form.querySelector('[type="submit"]');
  if (submit.disabled || !account) return;
  const error=form.querySelector('.auth-error');
  const status=form.querySelector('[role="status"]');
  const data=new FormData(form);
  const current=data.get('current');
  const next=data.get('next');
  error.textContent=status.textContent='';
  if (next!==data.get('confirm')) {
    error.textContent='Mật khẩu xác nhận chưa khớp.';
    return;
  }
  if (next===current) {
    error.textContent='Hãy chọn mật khẩu mới khác mật khẩu hiện tại.';
    return;
  }

  const signedIn=account;
  submit.disabled=true;
  try {
    if (cloudConfig) {
      await cloud.changePassword(signedIn.uid,current,next);
    } else {
      const saved=readStorage(accountsKey,[]).find(item=>item.email===signedIn.email);
      if (!saved || (await localPasswordKey(current,saved.salt)).some((byte,index)=>byte!==saved.verifier[index])) {
        error.textContent='Mật khẩu hiện tại chưa đúng.';
        return;
      }
      const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)));
      const verifier=await localPasswordKey(next,salt);
      if (account!==signedIn || readStorage(sessionKey,null)!==signedIn.email) return;
      const accounts=readStorage(accountsKey,[]);
      const index=accounts.findIndex(item=>item.email===signedIn.email);
      if (index<0 || JSON.stringify(accounts[index].verifier)!==JSON.stringify(saved.verifier)) {
        error.textContent='Thông tin tài khoản vừa thay đổi. Hãy thử lại với mật khẩu hiện tại.';
        return;
      }
      accounts[index]={...accounts[index],salt,verifier};
      localStorage.setItem(accountsKey,JSON.stringify(accounts));
      account=accounts[index];
    }
    form.reset();
    status.textContent='Đã đổi mật khẩu.';
  } catch (failure) {
    const messages={
      'auth/invalid-credential':'Mật khẩu hiện tại chưa đúng.',
      'auth/wrong-password':'Mật khẩu hiện tại chưa đúng.',
      'auth/weak-password':'Mật khẩu mới chưa đáp ứng yêu cầu bảo mật.',
      'auth/password-does-not-meet-requirements':'Mật khẩu mới chưa đáp ứng yêu cầu bảo mật.',
      'auth/network-request-failed':'Không kết nối được. Hãy kiểm tra mạng và thử lại.',
      'auth/too-many-requests':'Đã thử quá nhiều lần. Vui lòng thử lại sau.',
      'auth/user-mismatch':'Phiên đăng nhập đã thay đổi. Hãy đăng nhập lại.'
    };
    error.textContent=messages[failure?.code] ?? 'Không thể đổi mật khẩu. Vui lòng thử lại.';
  } finally {
    submit.disabled=false;
  }
}

const contactAnnouncement = `
  <section class="panel contact-announcement" aria-labelledby="contact-title">
    <div>
      <h2 id="contact-title">Chia sẻ tài liệu và Ôn Nhanh</h2>
      <p>Bạn có tài liệu? Bạn muốn chia sẻ web học tập này cho những người bạn khác? Hãy liên hệ với mình.</p>
    </div>
    <div class="contact-links">
      <a href="https://discord.gg/egnBhNh2SY" target="_blank" rel="noopener noreferrer">Discord</a>
      <a href="https://www.instagram.com/hyzh.th/" target="_blank" rel="noopener noreferrer">Instagram</a>
      <a href="https://t.me/hyzhth" target="_blank" rel="noopener noreferrer">Telegram</a>
    </div>
  </section>`;

const gpaScale=[
  [9,'A+',4],[8.5,'A',3.7],[8,'B+',3.5],[7,'B',3],[6.5,'C+',2.5],
  [5.5,'C',2],[5,'D+',1.5],[4,'D',1],[0,'F',0]
];

function gradeFor(score) {
  return gpaScale.find(([minimum])=>score+1e-10>=minimum);
}

function gpaProjection(weighted,remaining,total,target) {
  const required=(target*total-weighted)/remaining;
  const number=value=>value.toLocaleString('vi-VN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const score=value=>value.toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1});
  const uniformGrade=[...gpaScale].reverse().find(([, ,points])=>points>=required-1e-10);
  const minimum=uniformGrade?.[0];
  const scenarios=[...new Set([5,5.5,6,6.5,7,7.5,8,8.5,9,...(minimum===undefined?[]:[minimum])])].sort((a,b)=>a-b);
  const rows=scenarios.map(mark=>{
    const [,letter,points]=gradeFor(mark);
    const finalGpa=(weighted+points*remaining)/total;
    const reached=finalGpa>=target-1e-10;
    return '<tr'+(reached?' class="gpa-scenario-reached"':'')+'>'+
      '<th scope="row">'+score(mark)+'</th><td>'+letter+'</td><td>'+number(finalGpa)+'</td>'+
      '<td><span class="gpa-scenario-status">'+(reached?'Đạt':'Chưa đạt')+'</span></td></tr>';
  }).join('');

  const displayRequired=Math.ceil(Math.max(0,required)*100-1e-9)/100;
  const headline=uniformGrade?'Cần trung bình tối thiểu '+number(displayRequired)+' / 4':
    'Mục tiêu vượt mức có thể đạt với số tín chỉ còn lại';
  const explanation=uniformGrade?'Nếu các môn còn lại đạt cùng mức điểm, cần từ '+score(minimum)+'/10 ('+uniformGrade[1]+').':
    'GPA cao nhất có thể đạt là '+number((weighted+4*remaining)/total)+'/4.';
  return '<h2 id="gpa-projection-title">Để chạm GPA '+number(target)+'</h2>'+
    '<div class="gpa-projection-highlight"><strong>'+headline+'</strong><p>'+explanation+'</p></div>'+
    '<dl class="gpa-projection-metrics"><div><dt>Mỗi môn nếu cùng mức điểm</dt><dd>'+
      (uniformGrade?'≥ '+score(minimum)+'/10':'Vượt thang điểm 10')+'</dd></div>'+
    '<div><dt>Còn phải học</dt><dd>'+remaining.toLocaleString('vi-VN')+' tín chỉ</dd></div></dl>'+
    '<table class="gpa-scenarios"><caption>Nếu các môn còn lại đạt cùng mức điểm</caption>'+
    '<thead><tr><th scope="col">Điểm /10</th><th scope="col">Điểm chữ</th><th scope="col">GPA cuối</th><th scope="col">Kết quả</th></tr></thead>'+
    '<tbody>'+rows+'</tbody></table>'+
    '<p class="gpa-projection-note">GPA dự báo = (tổng điểm hệ 4 có trọng số đã tích lũy + điểm hệ 4 giả định × tín chỉ còn lại) ÷ tổng tín chỉ tính GPA.</p>';
}

function gpaDashboard(gpa,average10,passed,total,target) {
  const decimal=value=>value.toLocaleString('vi-VN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const percent=gpa===null?0:Math.round(100*gpa/4);
  const hasTotal=Number.isFinite(total) && total>0;
  const progress=hasTotal?Math.min(100,100*passed/total):0;
  return '<div class="gpa-dashboard-top"><div><h2>GPA tích lũy · Hệ 4</h2>'+
    '<p class="gpa-dashboard-value"><strong>'+(gpa===null?'—':decimal(gpa))+'</strong> / 4,0</p>'+
    '<p>Hệ 10 <strong>'+(average10===null?'—':decimal(average10))+'</strong></p></div>'+
    '<div class="gpa-dashboard-ring" style="--progress:'+percent+'%" role="img" aria-label="GPA bằng '+percent+'% mức tối đa">'+
    '<strong aria-hidden="true">'+(gpa===null?'—':percent+'%')+'</strong></div></div>'+
    '<p class="gpa-credit-label"><strong>Tiến độ tín chỉ</strong><span>'+passed+' / '+(hasTotal?total:'—')+' TC</span></p>'+
    '<progress class="gpa-credit-progress" value="'+progress+'" max="100" aria-label="Tiến độ tín chỉ đã đạt"></progress>'+
    '<dl class="gpa-dashboard-metrics"><div><dt>Đã đạt</dt><dd>'+passed+' TC</dd></div>'+
    '<div><dt>Còn lại</dt><dd>'+(hasTotal?Math.max(total-passed,0)+' TC':'—')+'</dd></div>'+
    '<div><dt>Mục tiêu</dt><dd>'+(Number.isFinite(target)?decimal(target)+' GPA':'—')+'</dd></div></dl>';
}

function parseGpaCourses(text) {
  const rows=[];
  const lines=text.split(/\r?\n/);
  for (const [index,line] of lines.entries()) {
    if (!line.trim()) continue;
    const fields=line.split(/[\t|;]/).map(value=>value.trim());
    if (index===0 && /^(tên môn( học)?|học phần)$/iu.test(fields[0]) &&
        /^tín chỉ$/iu.test(fields[1] ?? '') && /^điểm( hệ 10)?$/iu.test(fields[2] ?? '')) continue;
    const [name,creditText,scoreText]=fields;
    const credits=Number(creditText);
    const score=Number(scoreText?.replace(',','.'));
    if (fields.length!==3 || !name || !/^\d+$/.test(creditText) || !Number.isSafeInteger(credits) || credits<1 ||
        !/^\d+(?:[.,]\d+)?$/.test(scoreText) || score>10) {
      return {error:'Dòng '+(index+1)+' chưa hợp lệ. Nhập tên môn, số tín chỉ nguyên dương và điểm từ 0 đến 10.'};
    }
    rows.push({name,credits,score});
  }
  return rows.length?{rows}:{error:'Hãy nhập ít nhất một môn.'};
}

function renderGpa() {
  view.innerHTML=intro('Tính điểm DTU','Tính điểm học phần, GPA theo tín chỉ và mức điểm cần đạt.')+
    '<section class="panel activity gpa-dashboard" id="gpa-dashboard" aria-label="Tóm tắt GPA và tín chỉ"></section>'+
    '<div class="gpa-grid">'+
    '<section class="panel activity"><h2>Điểm học phần</h2><form id="course-grade" class="auth-form">'+
    '<div id="grade-components"></div><div class="actions"><button class="secondary" type="button" id="add-component">Thêm thành phần</button></div>'+
    '<p>Nhập trọng số theo đề cương môn học. Tổng trọng số phải bằng 100%.</p><p class="gpa-output" role="status"></p></form></section>'+
    '<section class="panel activity"><h2>GPA và mục tiêu</h2><form id="gpa-courses" class="auth-form">'+
    '<div id="gpa-rows"></div><datalist id="gpa-course-names"></datalist><button class="secondary" type="button" id="add-gpa-course">Thêm học phần</button>'+
    '<details class="gpa-quick"><summary>Nhập nhanh các môn</summary>'+
    '<p>Mỗi dòng theo thứ tự <strong>Tên môn | Tín chỉ | Điểm hệ 10</strong>. Có thể dán ba cột từ Excel hoặc Google Sheets.</p>'+
    '<label>Danh sách môn<textarea id="gpa-quick-input" placeholder="Kinh tế vận tải | 3 | 8,5"></textarea></label>'+
    '<button type="button" class="secondary" id="gpa-quick-add">Thêm các môn</button><p class="gpa-quick-status" role="status"></p></details>'+
    '<div class="gpa-target"><label>Tổng tín chỉ dự kiến<input name="total" type="number" min="1" step="1"></label>'+
    '<label>GPA mục tiêu<input name="target" type="number" min="0" max="4" step="0.01" value="3"></label></div>'+
    '<p>Với môn học lại, nhập kết quả được tính vào GPA theo bảng điểm DTU.</p><p class="gpa-output" role="status"></p></form></section></div>'+
    '<section class="panel activity gpa-projection" id="gpa-projection" aria-labelledby="gpa-projection-title" hidden></section>'+
    '<section class="panel activity"><h2>Bảng quy đổi tham khảo</h2>'+
    '<p>Bảng dưới đây lấy từ công cụ mẫu. Hãy đối chiếu quy chế DTU của khóa học và bảng điểm chính thức khi dùng kết quả.</p>'+
    '<table class="leaderboard-table"><thead><tr><th scope="col">Điểm từ</th><th scope="col">Điểm chữ</th><th scope="col">Hệ 4</th></tr></thead><tbody>'+
    gpaScale.map(([min,letter,points])=>'<tr><td>'+min.toLocaleString('vi-VN')+'</td><th scope="row">'+letter+'</th><td>'+points.toLocaleString('vi-VN')+'</td></tr>').join('')+
    '</tbody></table></section>';

  const componentForm=view.querySelector('#course-grade');
  const gpaForm=view.querySelector('#gpa-courses');
  const projection=view.querySelector('#gpa-projection');
  const dashboard=view.querySelector('#gpa-dashboard');
  const suggestions=gpaForm.querySelector('#gpa-course-names');
  for (const title of new Set(majors.flatMap(major=>major.topics.map(subject=>subject.title)))) {
    const option=document.createElement('option');
    option.value=title;
    suggestions.append(option);
  }
  const format=value=>value.toLocaleString('vi-VN',{maximumFractionDigits:3});
  function calculateCourse() {
    const rows=[...componentForm.querySelectorAll('.gpa-row')];
    const output=componentForm.querySelector('[role="status"]');
    if (rows.some(row=>!row.querySelector('[name=score]').value || !row.querySelector('[name=weight]').value)) {
      output.textContent='Nhập điểm và trọng số cho từng thành phần.';
      return;
    }
    if (!componentForm.checkValidity()) {
      output.textContent='Điểm cần nằm trong khoảng 0–10 và trọng số trong khoảng 0–100%.';
      return;
    }
    const total=rows.reduce((sum,row)=>sum+row.querySelector('[name=weight]').valueAsNumber,0);
    if (Math.abs(total-100)>0.00001) {
      output.textContent='Tổng trọng số hiện tại: '+format(total)+'%.';
      return;
    }
    const score=rows.reduce((sum,row)=>sum+row.querySelector('[name=score]').valueAsNumber*row.querySelector('[name=weight]').valueAsNumber,0)/100;
    const [,letter,points]=gradeFor(score);
    output.textContent='Điểm học phần: '+format(score)+'/10 · '+letter+' · '+format(points)+'/4.';
  }

  function calculateGpa() {
    const rows=[...gpaForm.querySelectorAll('.gpa-row')];
    const output=gpaForm.querySelector('.gpa-output');
    projection.hidden=true;
    projection.replaceChildren();
    const total=gpaForm.elements.total.valueAsNumber;
    const target=gpaForm.elements.target.valueAsNumber;
    dashboard.innerHTML=gpaDashboard(null,null,0,total,target);
    for (const [index,row] of rows.entries()) {
      const name=row.querySelector('[name=course]').value.trim();
      const score=row.querySelector('[name=score]').valueAsNumber;
      const result=row.querySelector('.gpa-course-result');
      if (Number.isFinite(score) && score>=0 && score<=10) {
        const [,letter,points]=gradeFor(score);
        result.textContent=(name || 'Học phần '+(index+1))+' · '+letter+' · '+format(points)+'/4';
      } else {
        result.textContent='';
      }
    }
    if (!gpaForm.checkValidity()) {
      output.textContent='Kiểm tra số tín chỉ, điểm hệ 10 và GPA mục tiêu.';
      return;
    }
    let credits=0, weighted=0, weighted10=0, passed=0;
    for (const row of rows) {
      const score=row.querySelector('[name=score]').valueAsNumber;
      const count=row.querySelector('[name=credits]').valueAsNumber;
      if (Number.isNaN(score) && Number.isNaN(count)) continue;
      if (Number.isNaN(score) || Number.isNaN(count)) {
        output.textContent='Nhập đủ điểm và tín chỉ cho từng học phần đã chọn.';
        return;
      }
      const [, ,points]=gradeFor(score);
      credits+=count;
      weighted+=count*points;
      weighted10+=count*score;
      if (points>0) passed+=count;
    }
    const remaining=total-credits;
    if (remaining>0 && Number.isFinite(target)) {
      projection.innerHTML=gpaProjection(weighted,remaining,total,target);
      projection.hidden=false;
    }
    if (!credits) {
      output.textContent='Nhập điểm và tín chỉ các môn đã học để tính GPA hiện tại.';
      return;
    }
    const gpa=weighted/credits;
    dashboard.innerHTML=gpaDashboard(gpa,weighted10/credits,passed,total,target);
    let summary='GPA: '+format(gpa)+'/4 · Tín chỉ tính GPA: '+credits+' · Tín chỉ đạt: '+passed+'.';
    if (Number.isFinite(total) && Number.isFinite(target)) {
      if (remaining<0) summary+=' Tổng tín chỉ dự kiến phải từ '+credits+' trở lên.';
      else if (remaining===0) summary+=gpa>=target?' Đã đạt mục tiêu.':' Đã nhập đủ tín chỉ dự kiến. GPA hiện tại thấp hơn mục tiêu.';
      else {
        const required=(target*total-weighted)/remaining;
        summary+=' Còn '+remaining+' tín chỉ.';
        summary+=required>4?' Mục tiêu vượt mức có thể đạt theo dữ liệu đã nhập.':
          ' Cần đạt GPA trung bình tối thiểu '+format(Math.ceil(Math.max(0,required)*1000-1e-9)/1000)+'/4 ở phần tín chỉ còn lại.';
      }
    }
    output.textContent=summary;
  }

  function addRow(container,html,calculate,showCourseResult=false) {
    const row=document.createElement('div');
    row.className='gpa-row';
    row.innerHTML=html+'<button class="secondary" type="button" aria-label="Xóa dòng">Xóa</button>';
    row.querySelector('button').addEventListener('click',()=>{row.remove();calculate();});
    if (showCourseResult) row.insertAdjacentHTML('beforeend','<p class="gpa-course-result"></p>');
    container.append(row);
    return row;
  }

  const score='<label>Điểm hệ 10<input name="score" type="number" min="0" max="10" step="any"></label>';
  const components=view.querySelector('#grade-components');
  const courses=view.querySelector('#gpa-rows');
  const addComponent=(title='',weight='')=>addRow(components,
    '<label>Thành phần<input name="description" value="'+title+'"></label>'+score+
    '<label>Trọng số (%)<input name="weight" type="number" min="0" max="100" step="any" value="'+weight+'"></label>',calculateCourse);
  const addCourse=()=>addRow(courses,'<label>Tên môn học<input name="course" list="gpa-course-names" placeholder="Nhập hoặc chọn tên môn"></label>'+score+
    '<label>Tín chỉ<input name="credits" type="number" min="1" step="1"></label>',calculateGpa,true);
  view.querySelector('#add-component').addEventListener('click',()=>addComponent());
  view.querySelector('#add-gpa-course').addEventListener('click',addCourse);
  const quickInput=view.querySelector('#gpa-quick-input');
  const quickStatus=gpaForm.querySelector('.gpa-quick-status');
  view.querySelector('#gpa-quick-add').addEventListener('click',()=>{
    const {rows,error}=parseGpaCourses(quickInput.value);
    if (error) {
      quickStatus.textContent=error;
      return;
    }
    for (const row of courses.querySelectorAll('.gpa-row')) {
      if ([...row.querySelectorAll('input')].every(input=>!input.value)) row.remove();
    }
    for (const course of rows) {
      const row=addCourse();
      row.querySelector('[name=course]').value=course.name;
      row.querySelector('[name=credits]').value=course.credits;
      row.querySelector('[name=score]').value=course.score;
    }
    quickInput.value='';
    quickStatus.textContent='Đã thêm '+rows.length+' môn.';
    calculateGpa();
  });
  for (const [form,calculate] of [[componentForm,calculateCourse],[gpaForm,calculateGpa]]) {
    form.addEventListener('input',calculate);
    form.addEventListener('submit',event=>{event.preventDefault();calculate();});
  }
  addComponent('Quá trình');
  addComponent('Cuối kỳ');
  addCourse();
  calculateCourse();
  calculateGpa();
}

const forumAdminEmail='huyzhthqi5@gmail.com';
let stopForum = null;

function renderForum() {
  view.innerHTML=intro('Diễn đàn','Đặt câu hỏi, chia sẻ cách làm bài và trao đổi với các bạn học.')+
    '<section id="forum" aria-label="Diễn đàn học tập"></section>';
  const panel=view.querySelector('#forum');
  if (!cloud || !account?.uid) {
    panel.textContent='Diễn đàn cần tài khoản đồng bộ qua Firebase.';
    return;
  }

  const uid=account.uid;
  panel.innerHTML='<details class="panel activity forum-composer"><summary><span class="forum-composer-open">Viết bài</span><span class="forum-composer-close">Ẩn khung viết bài</span></summary>'+
    '<form id="forum-post" class="auth-form"><p class="forum-quota">Tối đa 5 bài mỗi ngày theo giờ Việt Nam.</p>'+
    '<label>Tiêu đề<input name="title" maxlength="120" required></label>'+
    '<label>Nội dung<textarea name="body" maxlength="5000" rows="4" required></textarea></label>'+
    '<button type="submit" class="primary">Đăng bài</button><p role="status"></p></form></details>'+
    '<section aria-labelledby="forum-feed-title"><h2 id="forum-feed-title">Bài viết gần đây</h2>'+
    '<p id="forum-feed-status" role="status">Đang tải bài viết…</p><div class="forum-feed"></div></section>';
  const isAdminAccount=account.email===forumAdminEmail;
  const isForumAdmin=isAdminAccount && account.emailVerified;
  let forumAdminUid=isForumAdmin?uid:null;
  let publishingBadge=false;
  if (isAdminAccount) {
    const adminNotice=document.createElement('section');
    adminNotice.className='panel activity';
    adminNotice.innerHTML='<h2>Quản trị diễn đàn</h2>'+
      (isForumAdmin?'<p>Bạn có thể xóa bài đăng cần kiểm duyệt.</p>':
        '<p>Xác minh email để sử dụng quyền quản trị.</p><div class="actions">'+
        '<button type="button" class="secondary" id="forum-send-verification">Gửi email xác minh</button>'+
        '<button type="button" class="secondary" id="forum-check-verification">Kiểm tra xác minh</button>'+
        '</div><p role="status"></p>');
    panel.prepend(adminNotice);
    if (!isForumAdmin) {
      const send=adminNotice.querySelector('#forum-send-verification');
      const check=adminNotice.querySelector('#forum-check-verification');
      const status=adminNotice.querySelector('[role="status"]');
      async function verify(action) {
        send.disabled=check.disabled=true;
        status.textContent='Đang xử lý…';
        try {
          await action();
        } catch {
          status.textContent='Chưa thực hiện được. Vui lòng thử lại sau.';
        } finally {
          send.disabled=check.disabled=false;
        }
      }
      send.addEventListener('click',()=>void verify(async ()=>{
        await cloud.sendForumVerification(uid);
        status.textContent='Đã gửi email. Mở liên kết xác minh rồi quay lại bấm Kiểm tra xác minh.';
      }));
      check.addEventListener('click',()=>void verify(async ()=>{
        const verified=await cloud.checkForumVerification(uid);
        if (account?.uid!==uid) return;
        account.emailVerified=verified;
        if (verified && panel.isConnected) render();
        else status.textContent='Firebase chưa xác nhận email. Hãy mở liên kết trong hộp thư rồi thử lại.';
      }));
    }
  }

  const feed=panel.querySelector('.forum-feed');
  const feedStatus=panel.querySelector('#forum-feed-status');
  const cards=new Map();
  const dateFormat=new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short'});
  let closeComments;

  function bindWrite(form, submit) {
    const button=form.querySelector('[type="submit"]');
    const status=form.querySelector('[role="status"]');
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      if (button.disabled || account?.uid!==uid) return;
      const fields=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,value.trim()]));
      if (Object.values(fields).some(value=>!value)) {
        status.textContent='Hãy điền đủ nội dung.';
        return;
      }
      button.disabled=true;
      status.textContent='Đang gửi…';
      try {
        const remaining=await submit({...fields,uid,alias:account.alias});
        form.reset();
        status.textContent=Number.isInteger(remaining)?'Đã đăng bài. Bạn còn '+remaining+' lượt đăng hôm nay.':'Đã đăng.';
      } catch (error) {
        status.textContent=error?.code==='forum/daily-limit'
          ? 'Bạn đã đăng đủ 5 bài hôm nay. Bạn có thể đăng tiếp sau 0 giờ theo giờ Việt Nam.'
          : 'Chưa đăng được. Nội dung vẫn ở trong ô để bạn thử lại.';
      } finally {
        button.disabled=false;
      }
    });
  }
  bindWrite(panel.querySelector('#forum-post'),entry=>cloud.createForumPost(entry));

  function fillEntry(element,entry) {
    const created=entry.createdAt?.toDate();
    const meta=element.querySelector('.forum-meta');
    const badge=element.querySelector('.forum-admin-badge');
    meta.replaceChildren(document.createTextNode(entry.alias));
    if (badge) meta.append(badge);
    if (created) meta.append(document.createTextNode(' · '+dateFormat.format(created)));
    element.querySelector('.forum-body').textContent=entry.body;
  }

  function createCard(post) {
    const article=document.createElement('article');
    article.className='panel activity forum-card';
    article.dataset.authorUid=post.uid;
    article.innerHTML='<header><span class="forum-author-mark" aria-hidden="true"></span><p class="forum-meta"></p><span class="forum-admin-badge" hidden>Admin</span></header>'+
      '<p class="forum-pin-label" hidden>Đã ghim</p><h3></h3><p class="forum-body"></p>'+
      '<div class="actions"><button type="button" class="secondary forum-toggle" aria-expanded="false">Bình luận</button>'+
      (isForumAdmin?'<button type="button" class="secondary forum-pin" aria-pressed="false">Ghim bài</button>':'')+
      (post.uid===uid || isForumAdmin?'<button type="button" class="secondary forum-delete">Xóa bài</button>':'')+
      '</div><p class="forum-delete-status" role="status"></p><section class="forum-comments" hidden></section>';
    const expand=article.querySelector('.forum-toggle');
    let commentCount;
    let countRequest=0;
    function updateCommentLabel() {
      const label=expand.getAttribute('aria-expanded')==='true'?'Ẩn bình luận':'Bình luận';
      expand.textContent=commentCount===undefined?label:`${label} (${commentCount})`;
    }
    async function refreshCommentCount() {
      const request=++countRequest;
      try {
        const count=await cloud.readForumCommentCount(post.id);
        if (request!==countRequest) return;
        commentCount=count;
        updateCommentLabel();
      } catch {
        // Keep the last known count when the server is unavailable.
      }
    }
    refreshCommentCount();
    const pin=article.querySelector('.forum-pin');
    pin?.addEventListener('click',async ()=>{
      if (pin.disabled || account?.uid!==uid) return;
      const status=article.querySelector('.forum-delete-status');
      const pinned=pin.getAttribute('aria-pressed')==='true';
      pin.disabled=true;
      status.textContent='';
      try {
        await cloud.setForumPostPinned(post.id,!pinned);
      } catch {
        status.textContent=pinned?'Chưa bỏ ghim được. Vui lòng thử lại.':'Chưa ghim được. Vui lòng thử lại.';
      } finally {
        pin.disabled=false;
      }
    });
    const remove=article.querySelector('.forum-delete');
    remove?.addEventListener('click',async ()=>{
      if (remove.disabled || account?.uid!==uid || !window.confirm('Xóa bài đăng này khỏi diễn đàn?')) return;
      const status=article.querySelector('.forum-delete-status');
      remove.disabled=true;
      status.textContent='Đang xóa bài…';
      try {
        await cloud.deleteForumPost(post.id);
        if (panel.isConnected && account?.uid===uid) {
          const heading=panel.querySelector('#forum-feed-title');
          heading.tabIndex=-1;
          heading.focus();
        }
      } catch {
        status.textContent='Chưa xóa được bài đăng. Vui lòng thử lại.';
        remove.disabled=false;
      }
    });
    const comments=article.querySelector('.forum-comments');
    expand.addEventListener('click',()=>{
      if (!comments.hidden) {
        closeComments?.();
        return;
      }
      closeComments?.();
      comments.hidden=false;
      expand.setAttribute('aria-expanded','true');
      updateCommentLabel();
      comments.innerHTML='<h4>Bình luận gần đây</h4><p class="forum-comments-status" role="status">Đang tải bình luận…</p>'+
        '<ul class="forum-comments-list"></ul><form class="auth-form">'+
        '<label>Viết bình luận<textarea name="body" maxlength="1500" rows="2" required></textarea></label>'+
        '<button type="submit" class="primary">Gửi bình luận</button><p role="status"></p></form>';
      const commentList=comments.querySelector('ul');
      const commentStatus=comments.querySelector('.forum-comments-status');
      bindWrite(comments.querySelector('form'),entry=>cloud.createForumComment(post.id,entry));
      const stop=cloud.watchForumComments(post.id,(entries,metadata)=>{
        if (metadata && !metadata.fromCache && !metadata.hasPendingWrites) {
          if (entries.length<100) {
            countRequest++;
            commentCount=entries.length;
            updateCommentLabel();
          } else {
            refreshCommentCount();
          }
        }
        commentStatus.textContent=entries.length?'':'Chưa có bình luận.';
        commentList.replaceChildren(...[...entries].reverse().map(entry=>{
          const item=document.createElement('li');
          item.innerHTML='<p class="forum-meta"></p><p class="forum-body"></p>';
          fillEntry(item,entry);
          return item;
        }));
      },()=>{commentStatus.textContent='Chưa tải được bình luận. Hãy mở lại để thử.';});
      closeComments=()=>{
        stop();
        comments.hidden=true;
        expand.setAttribute('aria-expanded','false');
        updateCommentLabel();
        closeComments=null;
      };
    });
    return article;
  }

  const stopFeed=cloud.watchForumPosts(posts=>{
    feedStatus.textContent=posts.length?'':'Chưa có bài viết. Bạn có thể mở đầu cuộc thảo luận.';
    const visible=new Set(posts.map(post=>post.id));
    for (const [id,article] of cards) {
      if (visible.has(id)) continue;
      if (article.querySelector('.forum-toggle').getAttribute('aria-expanded')==='true') closeComments?.();
      article.remove();
      cards.delete(id);
    }
    posts.forEach((post,index)=>{
      const article=cards.get(post.id) ?? createCard(post);
      cards.set(post.id,article);
      article.querySelector('.forum-author-mark').textContent=[...post.alias.trim()][0]?.toLocaleUpperCase('vi-VN') ?? '•';
      article.querySelector('h3').textContent=post.title;
      const pinned=Boolean(post.pinnedAt);
      article.classList.toggle('forum-card-pinned',pinned);
      article.querySelector('.forum-pin-label').hidden=!pinned;
      const pin=article.querySelector('.forum-pin');
      if (pin) {
        pin.textContent=pinned?'Bỏ ghim':'Ghim bài';
        pin.setAttribute('aria-pressed',String(pinned));
      }
      article.querySelector('.forum-admin-badge').hidden=post.uid!==forumAdminUid;
      fillEntry(article,post);
      if (feed.children[index]!==article) feed.insertBefore(article,feed.children[index] ?? null);
    });
  },()=>{feedStatus.textContent='Chưa tải được diễn đàn. Hãy mở lại mục này để thử.';});

  const stopBadge=cloud.watchForumAdmin(adminUid=>{
    forumAdminUid=isForumAdmin?uid:adminUid;
    for (const article of cards.values()) {
      article.querySelector('.forum-admin-badge').hidden=article.dataset.authorUid!==forumAdminUid;
    }
    if (isForumAdmin && adminUid!==uid && !publishingBadge) {
      publishingBadge=true;
      void cloud.publishForumAdmin(uid).catch(()=>{publishingBadge=false;});
    }
  },()=>{});
  stopForum=()=>{
    stopBadge();
    stopFeed();
    closeComments?.();
  };
}

function render() {
  stopForum?.();
  stopForum=null;
  if (needsProfile() && !['home','gpa'].includes(page)) {
    page='account';
    accountView='edit-profile';
  }
  document.querySelector('#crumb').textContent = pages.find(item=>item[0]===page)[1];
  for (const item of [...nav.querySelectorAll('button'), ...mobileNav.querySelectorAll('button')]) {
    if (item.dataset.action===page) item.setAttribute('aria-current','page');
    else item.removeAttribute('aria-current');
  }
  document.querySelector('.profile b').textContent=account?.name ?? 'Bạn học';
  document.querySelector('.avatar').textContent=account?.name.slice(0,1).toUpperCase() ?? 'B';
  const done = majors.reduce((sum, major, index)=>sum+countFor(major,index),0);
  if (page==='home') {
    view.innerHTML = mobileOverview()+'<section class="hero"><img class="hero-art" src="hero.webp" alt=""><div class="hero-content"><span class="badge">'+icon('spark')+' GÓC ÔN TẬP</span><h1 tabindex="-1">Học hôm nay,<br><span>nhớ lâu hơn.</span></h1><p>Chọn môn để làm trắc nghiệm hoặc xem lời giải.</p>'+button('Chọn ngành học '+icon('arrow'),'majors')+'</div></section>'+subjectSearch()+contactAnnouncement+
      '<section class="panel contact-announcement" aria-labelledby="source-title"><div><h2 id="source-title">Lưu ý!</h2><p>Dữ liệu được tham khảo trên <a href="https://studocu.vn/" target="_blank" rel="noopener noreferrer">studocu.vn</a>.</p></div></section>'+
      subjectUpdates()+stats(done)+'<section><div class="section-head"><h2>Ngành học</h2></div>'+majorCards()+'</section>';
  } else if (page==='forum') {
    renderForum();
  } else if (page==='gpa') {
    renderGpa();
  } else if (page==='account') {
    if (!account) accountView='login';
    renderAccount(done);
  } else if (majorIndex===null) {
    view.innerHTML = intro('Ngành học','Chọn ngành bạn muốn ôn tập.')+subjectSearch()+majorCards();
  } else {
    const major=majors[majorIndex];
    const subject=major.topics[subjectIndex];
    const format=modes.find(item=>item.id===mode);
    if (!subject) {
      view.innerHTML = backButton('Ngành học','majors')+intro(major.name,'Chọn môn học bạn muốn ôn tập.')+
        subjectSearch(majorIndex);
    } else if (mode==='theory' && subjectTheory[subject.id]) {
      view.innerHTML = renderTheory(subject,subjectTheory[subject.id]);
    } else if (!subject.exams.length) {
      const chapters=subjectTheory[subject.id];
      view.innerHTML = backButton(major.name,'major:'+majorIndex)+
        intro(subject.title,'Môn này chưa có đề ôn tập.')+
        (chapters?'<div class="cards">'+card('Lý thuyết','Đọc nội dung theo chương',
          chapters.length+' chương','mode:theory','book',major.colors)+'</div>':'');
    } else if (!format) {
      view.innerHTML = backButton(major.name,'major:'+majorIndex)+intro(subject.title,'Chọn hình thức ôn tập.')+accountingPerspective(subject)+
        '<div class="cards">'+modes.map(item=>card(item.label,{
          quiz:'Làm bài và xem điểm',short:'Xem câu hỏi và đáp án mẫu',essay:'Xem câu hỏi và hướng dẫn giải'
        }[item.id],subject.exams.filter(exam=>hasFormat(exam,item.id)).length+' đề','mode:'+item.id,item.icon,major.colors)).join('')+
        (subjectTheory[subject.id]?card('Lý thuyết','Đọc nội dung theo chương',
          subjectTheory[subject.id].length+' chương','mode:theory','book',major.colors):'')+'</div>';
    } else if (mode!=='quiz' && topicIndex!==null) {
      view.innerHTML=backButton('Danh sách đề','mode:'+mode)+
        renderStudyTopic(major,subject,format,subject.exams[topicIndex]);
    } else if (!started) {
      const exams=examsFor(majorIndex,subjectIndex);
      view.innerHTML = backButton(subject.title,'subject:'+subjectIndex)+intro(format.label,mode==='quiz'?'Chọn đề bạn muốn làm.':'Chọn đề để xem câu hỏi và lời giải.')+
        '<div class="cards">'+exams.map((topic,index)=>hasFormat(topic,mode)?card('Đề '+examNumber(exams,mode,index),topic.title,
          mode==='quiz' && Object.hasOwn(results,key(majorIndex,subjectIndex,mode,index))?'Đã nộp':questionsFor(topic,mode).length+' câu hỏi','topic:'+index,format.icon,major.colors):'').join('')+'</div>';
      if (topicIndex!==null) {
        view.insertAdjacentHTML('beforeend','<dialog class="panel exam-notice" aria-labelledby="exam-notice-title"><h2 id="exam-notice-title">Đề '+examNumber(exams,mode,topicIndex)+'</h2><p>'+exams[topicIndex].title+'</p><dl><div><dt>Số lượng câu hỏi</dt><dd>'+questionsFor(exams[topicIndex],mode).length+' câu</dd></div><div><dt>Thời gian</dt><dd>'+durationMinutes+' phút</dd></div></dl><div class="actions">'+button('Quay lại','mode:'+mode,'secondary')+button('Bắt đầu làm bài','start')+'</div></dialog>');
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
      view.innerHTML = (submission===null ? backButton('Danh sách đề','mode:'+mode) : '')+
        exam(major,subject,format,topic);
      for (const response of view.querySelectorAll('[data-answer]')) {
        const index=Number(response.dataset.answer);
        const answer=submission[index];
        response.textContent=answer ? optionLabel(topic,questionsFor(topic,'quiz')[index][1],Number(answer)) : 'Bỏ trống';
      }
    }
  }
}

function warnBeforeUnload(event) {
  event.preventDefault();
  event.returnValue = true;
}

async function syncResultRanking(uid, attempt, submittedAnswers) {
  function showRanking(message) {
    if (account?.uid!==uid || submission!==submittedAnswers) return;
    resultRankingMessage=message;
    const notice=view.querySelector('#result-ranking');
    if (notice) notice.textContent=message;
  }

  try {
    await cloud.save(uid,attempt);
  } catch {
    if (account?.uid===uid) updateSyncStatus('Chưa lưu được kết quả lên Firebase.');
    showRanking('Thứ hạng chưa cập nhật vì kết quả chưa được đồng bộ.');
    return;
  }

  try {
    if (account?.uid!==uid) return;
    const attempts=await cloud.readAttempts(uid);
    await cloud.updateRanking(uid,rankingScores(attempts));
    // Weekly rankings are synced separately so their availability cannot block cumulative ranks.
    void publishWeeklyRanking(uid,attempts).catch(()=>{});
    const entries=await cloud.readLeaderboard();
    const own=entries.find(entry=>entry.uid===uid);
    if (!own) throw new Error('Missing leaderboard entry');
    const rankFor=metric=>1+entries.filter(entry=>entry[metric]>own[metric]).length;
    const count=entries.length.toLocaleString('vi-VN');
    showRanking('Bạn đang xếp hạng '+rankFor('completed').toLocaleString('vi-VN')+'/'+count+
      ' theo số đề đã nộp và hạng '+rankFor('perfect').toLocaleString('vi-VN')+'/'+count+
      ' theo số đề từng đạt điểm tuyệt đối.');
  } catch {
    showRanking('Chưa cập nhật được thứ hạng. Bạn có thể thử lại trong mục Bảng xếp hạng.');
  }
}

function completeExam(form) {
  const questions=questionsFor(examsFor(majorIndex,subjectIndex)[topicIndex],mode);
  const data=new FormData(form);
  submission=questions.map((_,index)=>String(data.get('answer-'+index) ?? '').trim());
  const examKey=key(majorIndex,subjectIndex,mode,topicIndex);
  const correct=questions.every(([, , answer],index)=>submission[index]===String(answer));
  results[examKey]={correct};
  resultRankingMessage='';
  if (cloud && account?.uid) {
    syncStatus='Chờ đồng bộ';
    resultRankingMessage='Đang cập nhật thứ hạng…';
    const attempt={examKey,answer:submission.length===1?submission[0]:submission.join("\n\n"),correct,submittedAt:Date.now()};
    void syncResultRanking(account.uid,attempt,submission);
  } else {
    try { localStorage.setItem(resultsKey(),JSON.stringify(results)); } catch {}
  }
  window.removeEventListener('beforeunload',warnBeforeUnload);
  render();
  view.querySelector('.activity h2').focus();
}

function confirmExamSubmission(blankQuestions=[]) {
  const missing=blankQuestions.length>0;
  const title=missing?'Bạn còn câu chưa trả lời':'Kết thúc bài làm?';
  const message=missing
    ? 'Bạn đang bỏ trống câu '+blankQuestions.join(', ')+'. Bạn có muốn tiếp tục nộp bài không?'
    : 'Nếu đồng ý, các câu đã trả lời sẽ được nộp và bạn sẽ chuyển đến kết quả bài làm.';
  view.insertAdjacentHTML('beforeend','<dialog class="panel exam-notice" aria-labelledby="exit-title" aria-describedby="exit-message"><h2 id="exit-title">'+title+'</h2><p id="exit-message">'+message+'</p><div class="actions">'+
    '<button type="button" class="secondary" data-action="continue" autofocus>Tiếp tục làm</button>'+button(missing?'Vẫn nộp bài':'Đồng ý','finish')+'</div></dialog>');
  const dialog=view.querySelector('dialog');
  dialog.addEventListener('close',()=>{
    dialog.remove();
    if (missing) view.querySelector('#exam [name="answer-'+(blankQuestions[0]-1)+'"]')?.focus();
  },{once:true});
  dialog.showModal();
}

document.addEventListener('click',event=>{
  const control=event.target.closest('button[data-action]');
  if (!control) return;
  const [action,arg,subjectMajor]=control.dataset.action.split(':');
  if (needsProfile() && !['home','gpa','logout'].includes(action)) {
    if (page!=='account' || accountView!=='edit-profile') {
      page='account';
      accountView='edit-profile';
      render();
      view.querySelector('h1')?.focus();
    }
    if (action==='retry-profile' && account.uid && !account.profileLoading) {
      account.profileLoading=true;
      account.profileLoadFailed=false;
      render();
      loadCloudProfile(account.uid);
    }
    return;
  }
  const form=view.querySelector('#exam');
  if (form) {
    if (action==='continue') view.querySelector('dialog')?.close();
    else if (action==='finish') completeExam(form);
    else if (!view.querySelector('dialog[open]')) confirmExamSubmission();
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
  if (!account && !['home','gpa'].includes(action)) {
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
    if (action==='account') {
      accountView=arg ?? 'menu';
      if (['profile','edit-profile'].includes(accountView) && account.profileLoadFailed) {
        account.profileLoading=true;
        loadCloudProfile(account.uid);
      }
    }
    page=action;
    majorIndex=subjectIndex=mode=topicIndex=null;
  } else if(action==='major') {
    page='majors';
    majorIndex=Number(arg);
    subjectIndex=mode=topicIndex=null;
  } else if(action==='subject') {
    page='majors';
    if (subjectMajor!==undefined) majorIndex=Number(subjectMajor);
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
  if (action!=='topic' || mode!=='quiz') view.querySelector(page==='home' && !matchMedia('(max-width: 700px)').matches ? '.hero h1' : 'h1')?.focus({preventScroll:true});
});

view.addEventListener('input',event=>{
  if (event.target.id!=='subject-search') return;
  const query=event.target.value;
  const results=subjectSearchCards(query,majorIndex);
  view.querySelector('#subject-search-results').innerHTML=results;
  view.querySelector('.subject-search-status').textContent=
    query.trim() && !results?'Không tìm thấy môn học phù hợp.':'';
});

view.addEventListener('submit',event=>{
  if (event.target.id==='auth') {
    event.preventDefault();
    void submitAuth(event.target);
    return;
  }
  if (event.target.id==='profile-edit') {
    event.preventDefault();
    void saveProfile(event.target);
    return;
  }
  if (event.target.id==='password-change') {
    event.preventDefault();
    void submitPasswordChange(event.target);
    return;
  }
  if (event.target.id!=='exam') return;
  event.preventDefault();
  if (view.querySelector('dialog[open]')) return;
  const data=new FormData(event.target);
  const count=questionsFor(examsFor(majorIndex,subjectIndex)[topicIndex],mode).length;
  const blankQuestions=Array.from({length:count},(_,index)=>index+1)
    .filter(number=>!String(data.get('answer-'+(number-1)) ?? '').trim());
  if (blankQuestions.length) confirmExamSubmission(blankQuestions);
  else completeExam(event.target);
});
function trackActiveTime() {
  const idleLimit=30_000;
  const tickLength=5_000;
  const maxTickGap=7_500;
  const maxInterval=30_000;
  let lastInteraction=0;
  let lastTick=Date.now();
  let activeUid=null;
  let queue=[];
  let saving=false;

  function eligibleUid() {
    return account?.hasRanking && !needsProfile() && cloud ? account.uid : null;
  }

  function sample(now) {
    const uid=eligibleUid();
    const from=lastTick;
    lastTick=now;
    if (uid!==activeUid) {
      activeUid=uid;
      lastInteraction=0;
      queue=[];
      return;
    }
    if (!uid || !lastInteraction || document.visibilityState!=='visible' || !document.hasFocus() ||
        now<=from || now-from>maxTickGap) return;
    let start=Math.max(from,lastInteraction);
    const end=Math.min(now,lastInteraction+idleLimit);
    while (start<end) {
      const week=rankingWeek(start);
      const tail=queue.at(-1);
      const next=Math.min(end,week.end);
      if (tail?.week===week.key && tail.end===start && next-tail.start<=maxInterval) {
        tail.end=next;
      } else {
        queue.push({week:week.key,start,end:next});
        if (queue.length>30) queue.shift();
      }
      start=next;
    }
  }

  async function flush() {
    if (saving || !activeUid || activeUid!==eligibleUid() || !queue.length) return;
    const uid=activeUid;
    const interval=queue.shift();
    saving=true;
    try {
      await cloud.addActiveTime(uid,interval.week,interval.start,interval.end);
    } catch (error) {
      if (activeUid===uid && error?.code==='unavailable') queue.unshift(interval);
    } finally {
      saving=false;
    }
  }

  function recordInteraction(event) {
    if (!event.isTrusted || document.visibilityState!=='visible' || !document.hasFocus()) return;
    const now=Date.now();
    if (now-lastInteraction<250) return;
    sample(now);
    if (activeUid) lastInteraction=now;
  }

  function pause() {
    lastInteraction=0;
    lastTick=Date.now();
    void flush();
  }

  for (const event of ['pointerdown','keydown','wheel','touchstart']) {
    document.addEventListener(event,recordInteraction,{passive:true});
  }
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',pause);
  window.setInterval(()=>{
    sample(Date.now());
    const oldest=queue[0];
    if (oldest && (Date.now()-oldest.start>=maxInterval || !lastInteraction || Date.now()-lastInteraction>=idleLimit)) {
      void flush();
    }
  },tickLength);
}

render();
trackActiveTime();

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
  if (!sameAccount) account=user ? {uid,email:user.email,name:user.displayName || user.email,profileLoading:true} : null;
  if (account && user) account.emailVerified=user.emailVerified===true;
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
      loadCloudProfile(uid);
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

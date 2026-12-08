// Số giả định cho các chỗ chưa có số thật. Khoá là nhãn của chỗ trống (như danh sách
// "Số giả định" cuối trang). Mỗi dòng: [giá trị hiện trên trang, cơ sở của giả định].
// Có số thật thì sửa ở đây; chỗ nào xoá khỏi bảng sẽ hiện lại "[cần điền]".

// Mốc chung các số bên dưới dựa vào: khoảng 26.000 hoá đơn online mỗi tháng (158.363 trong
// sáu tháng đầu 2026), khoảng 450.000 hộ liên kết, khoảng 120.000 người mở app mỗi tháng.
export const ASSUMPTIONS = {
  // Tóm tắt
  'Mục tiêu nhà hoạt động hằng tuần cuối tháng 6/2027': ['75.000', 'Gấp ba số nền giả định 25.000; đây là mức tăng thường thấy khi một app có thêm lý do để người dùng mở hàng tuần.'],
  'Nhà hoạt động hằng tuần hiện tại': ['25.000', 'Khoảng 20% của 120.000 người mở app mỗi tháng. Đây là tỷ lệ tuần trên tháng thường gặp ở app tiện ích mà người dùng chỉ mở theo kỳ hoá đơn.'],
  'Nguồn lực và ngân sách thưởng H1': ['12 người; thưởng 2,1 tỷ đồng', 'Gồm đội sản phẩm, kỹ thuật, dữ liệu và vận hành dịch vụ. Ngân sách thưởng gồm điểm 1,8 tỷ và quà trong túi quà 300 triệu (50 triệu mỗi tháng).'],

  // I. Hiện trạng
  'Quý III/2026: Hoá đơn': ['khoảng 80.000', 'Giữ nhịp trung bình quý của nửa đầu năm (158.363 chia hai).'],
  'Tháng 10 và 11/2026: Hoá đơn': ['khoảng 54.000', 'Khoảng 27.000 hoá đơn mỗi tháng, bằng nhịp nửa đầu năm cộng mức tăng nhẹ.'],
  'Điểm Google Play': ['3,6 sao', 'Thấp hơn App Store (3,9) một chút, như thường gặp ở app thanh toán có nhiều người dùng Android.'],
  'Số người mở app mỗi tháng': ['khoảng 120.000', 'Khoảng 4 người mở app trên mỗi hoá đơn trả trong app; tương ứng khoảng 27% số hộ đã liên kết.'],
  'Hộ đã liên kết mã điện: Số nền': ['khoảng 450.000', 'Website công bố hơn 3 triệu khách hàng; giả định phần lớn đã ngừng liên kết hoặc chỉ tạo tài khoản mà không dùng.'],
  'MAU, WAU, DAU: Số nền': ['120.000 / 25.000 / 7.000', 'Tỷ lệ tuần trên tháng khoảng 20%, ngày trên tháng khoảng 6%.'],
  'Giữ chân D1, D7, D30: Số nền': ['35% / 18% / 9%', 'Mức thường gặp của app tiện ích khi người dùng chỉ quay lại lúc có hoá đơn.'],
  'Số ngày mở app trung bình mỗi tháng: Số nền': ['2,1 ngày', 'Mỗi tháng người dùng mở app một lần xem hoá đơn, một lần thanh toán, thỉnh thoảng thêm một lần xem điện.'],
  'Tỷ lệ trả hoá đơn trong app trên hộ đã liên kết: Số nền': ['khoảng 6%', '27.000 hoá đơn mỗi tháng trên 450.000 hộ liên kết.'],
  'Thời gian tải Trang chủ, tỷ lệ thanh toán thành công: Số nền': ['5 giây; 88%', 'Thời gian tải đo theo trải nghiệm thực tế ghi trong bản trước; tỷ lệ thành công thấp do luồng thẻ nội địa thường xuyên lỗi.'],
  'Điểm Google Play và ba phàn nàn nhiều nhất 12 tháng: Số nền': ['3,6 sao; lỗi thẻ nội địa, tải chậm, phải đăng nhập lại', 'Ba phàn nàn lấy từ đánh giá trên Google Play và App Store.'],

  // III. Định hướng
  'Khách chính: Số hộ': ['khoảng 330.000', 'Số hộ đã liên kết ở vùng EVNHANOI, EVNHCMC, EVNSPC, chiếm khoảng 73% tổng số.'],
  'Khách phụ: Số hộ': ['khoảng 120.000', 'Số hộ đã liên kết còn lại, ở vùng EVNCPC và EVNNPC.'],
  'Trả tiền điện: tỷ lệ thanh toán thành công tối thiểu': ['97', 'Mức các ví điện tử lớn ở Việt Nam đạt được với thẻ đã lưu; tăng từ mức 88% giả định hiện nay.'],
  'Túi quà: tổng giá trị quà mỗi tháng': ['50 triệu đồng', 'Khoảng 1.800 đồng trên mỗi hoá đơn ở mức 27.000 hoá đơn, ngang mức phí ePoint thu được trên mỗi hoá đơn. Điểm người dùng bỏ ra để đổi túi vàng bù lại một phần chi phí.'],
  'Điểm cho mỗi hoá đơn trả trong app': ['100', 'Một điểm giả định bằng 10 đồng, nên chi phí thưởng mỗi hoá đơn là 1.000 đồng, thấp hơn phí thu được.'],
  'Điểm thưởng khi trả trong ngày có hoá đơn': ['50', 'Bằng một nửa điểm hoá đơn, đủ để người dùng thấy khác biệt mà không đội chi phí.'],
  'Số ô theo dõi giá có sẵn mỗi nhà': ['1', 'Người dùng thử ngay với một món hàng; từ ô thứ hai trở đi, người dùng cần thanh toán tiền điện trong app để mở thêm.'],
  'Số ô theo dõi giá tối đa mỗi nhà': ['6', 'Đủ cho nửa năm thanh toán đều đặn; nhiều hơn thì thông báo giảm giá dễ gây phiền.'],

  // IV. Chỉ số (bảng số nền và mục tiêu)
  'Hộ gia đình hoạt động hàng tuần: Số nền tháng 1': ['25.000', 'Bằng số hiện tại ở phần Tóm tắt.'],
  'Hộ gia đình hoạt động hàng tuần: Mục tiêu tháng 6': ['75.000', 'Bằng mục tiêu ở phần Tóm tắt.'],
  'Hộ gia đình hoạt động trong tháng (định nghĩa cũ): Số nền tháng 1': ['110.000', 'Thấp hơn 120.000 người mở app vì đếm theo hộ gia đình, một hộ có thể có nhiều người dùng.'],
  'Hộ gia đình hoạt động trong tháng (định nghĩa cũ): Mục tiêu tháng 6': ['180.000', 'Tăng khoảng 60%, chậm hơn chỉ số tuần vì mục tiêu chính là tăng tần suất sử dụng.'],
  'WAU/MAU: Số nền tháng 1': ['23%', '25.000 trên 110.000.'],
  'WAU/MAU: Mục tiêu tháng 6': ['42%', '75.000 trên 180.000.'],
  'Nhà mới liên kết mỗi tuần: Số nền tháng 1': ['2.500', 'Nhịp liên kết tự nhiên khi chưa có tính năng mời bạn và công cụ web.'],
  'Nhà mới liên kết mỗi tuần: Mục tiêu tháng 6': ['6.000', 'Có thêm tính năng mời bạn, công cụ web và các đợt ra mắt theo phường.'],
  'Kích hoạt 7 ngày: Số nền tháng 1': ['30%', 'Nhiều hộ liên kết chỉ để thanh toán một hoá đơn.'],
  'Kích hoạt 7 ngày: Mục tiêu tháng 6': ['50%', 'Nhờ Trang chủ mới và ba bước kích hoạt rõ ràng.'],
  'Giữ chân tuần 4: Số nền tháng 1': ['20%', 'Gần mức D30 hiện nay vì người dùng chỉ quay lại theo kỳ hoá đơn.'],
  'Giữ chân tuần 4: Mục tiêu tháng 6': ['35%', 'Điểm thưởng hàng tuần và xếp hạng phường tạo lý do để người dùng quay lại.'],
  'Giữ chân D30: Số nền tháng 1': ['9%', 'Bằng số nền giữ chân hiện có; đo lại theo bảng ở mục 1.2.'],
  'Giữ chân D30: Mục tiêu tháng 6': ['18%', 'Gấp đôi số nền; mức tăng thường thấy khi có thêm cơ chế thưởng hàng tuần.'],
  'Hoá đơn online mỗi tháng: Số nền tháng 1': ['27.000', 'Theo nhịp cuối năm 2026.'],
  'Hoá đơn online mỗi tháng: Mục tiêu tháng 6': ['45.000', 'Nhờ thanh toán nhanh, có thưởng sau khi thanh toán và nhắc kỳ; tương đương 10% số hộ đã liên kết.'],
  'Lead solar thành hợp đồng: Mục tiêu tháng 6': ['10%', 'Tỷ lệ lead thành khảo sát 40% nhân tỷ lệ khảo sát thành hợp đồng 25%.'],
  'Đơn Điện 24/7 hoàn thành mỗi tháng: Mục tiêu tháng 6': ['600', 'Hai khu vực, mỗi khu khoảng 10 đơn mỗi ngày.'],
  'Chi phí mỗi nhà kích hoạt từ giới thiệu: Mục tiêu tháng 6': ['60.000 đồng', 'Thấp hơn khoảng 30% so với chi phí thu hút một người dùng tích cực qua quảng cáo.'],

  // V. Tăng trưởng
  '% hoa hồng mời bạn trên mỗi đơn dịch vụ': ['5', 'Nằm trong phần doanh thu ePoint giữ lại (khoảng 15% với Điện 24/7) nên ePoint vẫn có lãi.'],
  'Số tháng người mời được hưởng hoa hồng': ['6', 'Đủ dài để người mời nhận được tiền thực tế, đủ ngắn để giới hạn chi phí.'],
  'Số khách sạn làm tay ở H2': ['10', 'Đủ để kiểm chứng phòng có bán được hay không trước khi đầu tư xây công cụ.'],
  'Số phường làm điểm đầu ở Hà Nội và TP.HCM': ['6', 'Ba phường mỗi thành phố, chọn nơi có nhiều nhà riêng và nhiều hộ đã liên kết.'],
  'Ngưỡng nhà hoạt động hằng tuần để mở phường mới': ['500', 'Đủ đông để bảng xếp hạng phường có ý nghĩa và thợ có việc đều.'],

  // VI. Doanh thu
  'E solar: % hoa hồng': ['5%', 'Mức hoa hồng giới thiệu thường gặp với nhà lắp đặt điện mặt trời.'],
  'E solar: tỷ lệ lead thành khảo sát': ['40%', 'Khách hàng tiềm năng đã dùng bộ tính trong app nên đã có ý định lắp đặt.'],
  'E solar: tỷ lệ khảo sát thành hợp đồng': ['25%', 'Khách hàng có gói vay Agribank và đã xem phương án trước khi khảo sát.'],
  'E solar: chi phí mỗi lần khảo sát': ['500.000 đồng', 'Chi phí một lượt kỹ thuật viên đến nhà trong nội thành.'],
  'Điện 24/7: giá trị đơn trung bình': ['450.000 đồng', 'Đơn gọi thợ từ 150.000 đồng, cộng vật tư và các đơn vệ sinh điều hoà.'],
  'Điện 24/7: % ePoint giữ mỗi đơn': ['15%', 'Mức phí các nền tảng gọi thợ thường giữ lại.'],
  'Điện 24/7: chi phí bảo hành': ['3% giá trị đơn', 'Bằng trần tỷ lệ bảo hành trong tiêu chí tháng 5.'],
  'Điện 24/7: khoản trả thêm cho thợ ghi hồ sơ': ['20.000 đồng mỗi đơn', 'Đủ để khuyến khích thợ ghi đầy đủ hồ sơ điện mà không chiếm hết phần doanh thu ePoint giữ lại.'],
  'Gói tháng: giá gói': ['99.000 đồng mỗi tháng', 'Rẻ hơn một lần gọi thợ lẻ, ngang các gói dịch vụ tháng phổ biến.'],
  'Gói tháng: tỷ lệ dùng quyền lợi': ['30%', 'Phần lớn khách hàng mua gói để yên tâm và ít khi dùng hết quyền lợi.'],
  'Gói tháng: chi phí mỗi lần dùng': ['150.000 đồng', 'Giá một lần thợ đến nhà ở mức thấp nhất.'],
  'Săn deal: % hoa hồng theo ngành hàng': ['3%', 'Mức hoa hồng tiếp thị liên kết thường gặp với đồ điện máy.'],
  'Săn deal: giá trị đơn': ['8 triệu đồng', 'Điều hoà, tủ lạnh, máy giặt là các sản phẩm người dùng thường theo dõi giá.'],
  'Săn deal: tỷ lệ báo deal thành đơn': ['1,5%', 'Mức thường gặp của thông báo giảm giá cho sản phẩm người dùng đã tự chọn theo dõi.'],
  'Thanh toán: phí hoặc hoa hồng hiện có': ['khoảng 1.500 đồng mỗi hoá đơn', 'Mức thu hộ tiền điện thường gặp giữa đơn vị thu hộ và bên điện.'],
  'Khách sạn, vé máy bay: hoa hồng mỗi lượt đặt': ['khoảng 8% giá phòng, 30.000 đồng mỗi vé', 'Mức thường gặp của đại lý đặt phòng và vé trong nước.'],
  'Giá trị một điểm': ['10 đồng', 'Đủ nhỏ để chi phí thưởng mỗi hoá đơn vẫn thấp hơn phí thu được.'],
  'Ngân sách điểm tối đa': ['1,8 tỷ đồng cho H1', 'Khoảng 300 triệu mỗi tháng, gồm điểm hoá đơn, điểm tiết kiệm và hoa hồng mời bạn.'],

  // VII. Roadmap
  'Người chịu trách nhiệm kết quả từng mảng': ['lõi: quản lý sản phẩm app; dịch vụ: trưởng vận hành; tăng trưởng: trưởng Marketing; đo lường: trưởng dữ liệu', 'Theo vai trò; tên người do Ban lãnh đạo chỉ định.'],
  'Tháng 2: thời gian tải Trang chủ tối đa (giây)': ['2', 'Giảm từ khoảng 5 giây xuống mức người dùng không còn cảm giác phải chờ.'],
  'Tháng 2: tỷ lệ thanh toán thành công tối thiểu': ['97', 'Bằng mục tiêu thanh toán nhanh ở mục 3.5.'],
  'Tháng 2: số lead solar đủ điều kiện': ['200', 'Đủ để đo tỷ lệ lead thành khảo sát trong tháng 3.'],
  'Tháng 3: số quận pilot Điện 24/7': ['1', 'Theo phần Tóm tắt: triển khai ở một quận trước.'],
  'Tháng 3: chênh WAU/MAU nhóm thử so với đối chứng (điểm %)': ['5', 'Đủ lớn để loại trừ khả năng do nhiễu sau 4 tuần.'],
  'Tháng 4: số hợp đồng E solar': ['20', '200 lead mỗi tháng nhân 10% thành hợp đồng.'],
  'Tháng 4: tỷ lệ lead solar thành hợp đồng': ['8', 'Thấp hơn mục tiêu 10% tháng 6 vì đội bán còn mới.'],
  'Tháng 5: số đơn Điện 24/7 hoàn thành': ['300', 'Một khu vận hành đủ tháng và khu thứ hai vừa mở.'],
  'Tháng 5: điểm hài lòng tối thiểu': ['4,5/5', 'Mức sàn của các app gọi thợ được khách hàng tin dùng.'],
  'Tháng 5: số giờ tối đa để thợ đến nhà': ['4', 'Thợ đến trong ngày, kể cả giờ cao điểm mùa nóng.'],
  'Tháng 5: % đơn có hồ sơ điện đủ': ['90', 'Hồ sơ điện là điểm khác biệt của dịch vụ nên gần như đơn nào cũng cần có.'],
  'Tháng 5: tỷ lệ bảo hành tối đa': ['3', 'Mức chấp nhận được với việc sửa điện nhỏ.'],
  'Chi phí giới thiệu tối đa mỗi nhà kích hoạt (đồng)': ['60.000', 'Bằng mục tiêu chi phí ở bảng chỉ số.'],
  'Tỷ lệ gian lận giới thiệu tối đa': ['3', 'Nhờ quy tắc giới thiệu một tầng và mỗi mã điện chỉ được thưởng một lần.'],

  // VIII. Giả định cần kiểm chứng
  'Khách mở app mỗi tuần vì xếp hạng phường và điểm: Tín hiệu đạt': ['5', 'Bằng tiêu chí tháng 3.'],
  'Khách tin để thợ do ePoint gửi vào nhà: Tín hiệu đạt': ['25% đặt lần hai', 'Một phần tư khách hàng đặt lại trong ba tháng là dấu hiệu họ tin dịch vụ.'],
  'Hoa hồng giới thiệu kéo nhà mới rẻ hơn quảng cáo: Tín hiệu đạt': ['30', 'Bằng mục tiêu chi phí mỗi hộ kích hoạt.'],
  'Khách trả gói tháng cho chăm sóc điện: Tín hiệu đạt': ['10', 'Một trên mười khách hàng đã đặt thợ đồng ý đăng ký gói trước.'],
  'Chủ khách sạn chịu đăng phòng giờ chót qua ePoint: Thử thế nào': ['10', 'Bằng số khách sạn làm thủ công ở H2.'],
  // Ba nguồn thu mới (6.1)
  'CSKH AI: phí triển khai': ['150 triệu đồng mỗi khách hàng', 'Mức thường gặp khi dựng trợ lý chăm sóc khách hàng riêng cho một doanh nghiệp vừa: kết nối dữ liệu, soạn kịch bản, kiểm thử.'],
  'CSKH AI: thuê bao tháng': ['20 triệu đồng', 'Gồm vận hành, cập nhật kịch bản và một mức lượt hỏi cố định mỗi tháng.'],
  'CSKH AI: phí theo lượt': ['500 đồng mỗi lượt hỏi', 'Áp cho phần vượt mức trong gói, đủ bù chi phí gọi mô hình AI.'],
  'Mini app EVN CSKH: phần Paytech giữ mỗi giao dịch': ['khoảng 1.000 đồng', 'Thấp hơn mức 1.500 đồng ở kênh ePoint vì phải chia sẻ doanh thu với EVN.'],
  'Mini app EVN CSKH: khách mở mini app mỗi tháng': ['30.000', 'Khoảng 3% của hơn 1 triệu người dùng EVN CSKH, nếu mini app nằm ở mục dịch vụ.'],
  'Loyalty: phí tài trợ mỗi chiến dịch': ['50 triệu đồng', 'Bằng ngân sách quà trong túi quà một tháng; đổi lại, nhà tài trợ có quà mang thương hiệu của mình trong túi.'],
  'Loyalty: phí merchant trên giá trị đổi điểm': ['3%', 'Mức phí hay gặp của chương trình điểm liên kết nhiều cửa hàng.'],
  'Trợ lý: tỷ lệ tự xong': ['70% câu hỏi', 'Phần lớn câu hỏi về tiền điện, lịch cắt điện, điểm thưởng; trợ lý đã có dữ liệu để trả lời. Phần còn lại là khiếu nại và sự cố cần nhân viên xử lý.'],
  'Trợ lý: tỷ lệ ra đơn': ['5% hội thoại', 'Chỉ tính hội thoại mà người dùng bấm nút đặt dịch vụ và tạo đơn. Đây là mốc ban đầu để đo, sẽ điều chỉnh sau tháng đầu vận hành thực tế.'],
};

export const ASSUMPTION_NOTE = 'Số giả định, chưa phải số liệu thực tế';

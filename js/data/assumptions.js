// Số giả định cho các chỗ chưa có số thật. Khoá là nhãn của chỗ trống (như danh sách
// "Số giả định" cuối trang). Mỗi dòng: [giá trị hiện trên trang, cơ sở của giả định].
// Có số thật thì sửa ở đây; chỗ nào xoá khỏi bảng sẽ hiện lại "[cần điền]".

// Mốc chung các số bên dưới dựa vào: khoảng 26.000 hoá đơn online mỗi tháng (158.363 trong
// sáu tháng đầu 2026), khoảng 450.000 hộ liên kết, khoảng 120.000 người mở app mỗi tháng.
export const ASSUMPTIONS = {
  // Tóm tắt
  'Mục tiêu nhà hoạt động hằng tuần cuối tháng 6/2027': ['75.000', 'Gấp ba số nền giả định 25.000, mức tăng thường thấy khi một app thêm lý do mở hằng tuần.'],
  'Nhà hoạt động hằng tuần hiện tại': ['25.000', 'Khoảng 20% của 120.000 người mở app mỗi tháng, tỷ lệ tuần trên tháng hay gặp ở app tiện ích dùng theo hoá đơn.'],
  'Nguồn lực và ngân sách thưởng H1': ['12 người; thưởng 2,1 tỷ đồng', 'Đội sản phẩm, kỹ thuật, dữ liệu và vận hành dịch vụ. Thưởng gồm điểm 1,8 tỷ và quà trong túi quà 300 triệu (50 triệu mỗi tháng).'],

  // I. Hiện trạng
  'Quý III/2026: Hoá đơn': ['khoảng 80.000', 'Giữ nhịp trung bình quý của nửa đầu năm (158.363 chia hai).'],
  'Tháng 10 và 11/2026: Hoá đơn': ['khoảng 54.000', 'Khoảng 27.000 hoá đơn mỗi tháng, nhịp nửa đầu năm cộng mức tăng nhẹ.'],
  'Điểm Google Play': ['3,6 sao', 'Thấp hơn App Store (3,9) một chút, như thường gặp ở app thanh toán có nhiều khách Android.'],
  'Số người mở app mỗi tháng': ['khoảng 120.000', 'Khoảng 4 người mở app trên mỗi hoá đơn trả trong app; khớp với 27% hộ liên kết.'],
  'Hộ đã liên kết mã điện: Số nền': ['khoảng 450.000', 'Website ghi hơn 3 triệu khách hàng; giả định phần lớn đã không còn liên kết hoặc chỉ tạo tài khoản.'],
  'MAU, WAU, DAU: Số nền': ['120.000 / 25.000 / 7.000', 'Tỷ lệ tuần trên tháng khoảng 20%, ngày trên tháng khoảng 6%.'],
  'Giữ chân D1, D7, D30: Số nền': ['35% / 18% / 9%', 'Mức thường gặp của app tiện ích khi khách chỉ quay lại lúc có hoá đơn.'],
  'Số ngày mở app trung bình mỗi tháng: Số nền': ['2,1 ngày', 'Một lần xem hoá đơn, một lần trả, thỉnh thoảng thêm một lần xem điện.'],
  'Tỷ lệ trả hoá đơn trong app trên hộ đã liên kết: Số nền': ['khoảng 6%', '27.000 hoá đơn mỗi tháng trên 450.000 hộ liên kết.'],
  'Thời gian tải Trang chủ, tỷ lệ thanh toán thành công: Số nền': ['5 giây; 88%', 'Thời gian tải theo trải nghiệm cá nhân trong bản trước; tỷ lệ thành công thấp vì luồng thẻ nội địa hay lỗi.'],
  'Điểm Google Play và ba phàn nàn nhiều nhất 12 tháng: Số nền': ['3,6 sao; lỗi thẻ nội địa, tải chậm, phải đăng nhập lại', 'Ba phàn nàn suy từ bốn vấn đề ở mục 1.2 và đánh giá trên App Store.'],

  // III. Định hướng
  'Khách chính: Số hộ': ['khoảng 330.000', 'Phần hộ liên kết ở vùng EVNHANOI, EVNHCMC, EVNSPC, khoảng 73% tổng số.'],
  'Khách phụ: Số hộ': ['khoảng 120.000', 'Phần hộ liên kết còn lại, ở vùng EVNCPC và EVNNPC.'],
  'Trả tiền điện: tỷ lệ thanh toán thành công tối thiểu': ['97', 'Mức các ví lớn ở Việt Nam đạt với thẻ đã lưu; tăng từ 88% giả định hiện nay.'],
  'Túi quà: tổng giá trị quà mỗi tháng': ['50 triệu đồng', 'Khoảng 1.800 đồng trên mỗi hoá đơn ở mức 27.000 hoá đơn, ngang phí thu được mỗi hoá đơn. Điểm đổi túi vàng bù lại một phần.'],
  'Điểm cho mỗi hoá đơn trả trong app': ['100', 'Một điểm giả định bằng 10 đồng, nên mỗi hoá đơn tốn 1.000 đồng, dưới phí thu được.'],
  'Điểm thưởng khi trả trong ngày có hoá đơn': ['50', 'Bằng nửa điểm hoá đơn, đủ để thấy khác mà không đội chi phí.'],
  'Số ô theo dõi giá có sẵn mỗi nhà': ['1', 'Cho khách thử ngay một món; ô thứ hai trở đi phải trả tiền điện trong app.'],
  'Số ô theo dõi giá tối đa mỗi nhà': ['6', 'Đủ cho nửa năm trả đều; nhiều hơn thì báo giảm giá dễ thành phiền.'],

  // IV. Chỉ số (bảng số nền và mục tiêu)
  'Nhà hoạt động hằng tuần: Số nền tháng 1': ['25.000', 'Giống số hiện tại ở phần Tóm tắt.'],
  'Nhà hoạt động hằng tuần: Mục tiêu tháng 6': ['75.000', 'Giống mục tiêu ở phần Tóm tắt.'],
  'Nhà hoạt động trong tháng (định nghĩa cũ): Số nền tháng 1': ['110.000', 'Thấp hơn 120.000 người mở app vì đếm theo nhà, một nhà có thể nhiều người.'],
  'Nhà hoạt động trong tháng (định nghĩa cũ): Mục tiêu tháng 6': ['180.000', 'Tăng khoảng 60%, chậm hơn số tuần vì mục tiêu chính là tăng tần suất.'],
  'WAU/MAU: Số nền tháng 1': ['23%', '25.000 trên 110.000.'],
  'WAU/MAU: Mục tiêu tháng 6': ['42%', '75.000 trên 180.000.'],
  'Nhà mới liên kết mỗi tuần: Số nền tháng 1': ['2.500', 'Nhịp liên kết tự nhiên khi chưa có mời bạn và công cụ web.'],
  'Nhà mới liên kết mỗi tuần: Mục tiêu tháng 6': ['6.000', 'Thêm mời bạn, công cụ web và ra mắt theo phường.'],
  'Kích hoạt 7 ngày: Số nền tháng 1': ['30%', 'Nhiều nhà liên kết chỉ để trả một hoá đơn.'],
  'Kích hoạt 7 ngày: Mục tiêu tháng 6': ['50%', 'Trang chủ mới và ba bước kích hoạt rõ ràng.'],
  'Giữ chân tuần 4: Số nền tháng 1': ['20%', 'Gần D30 hiện nay vì khách chỉ quay lại theo hoá đơn.'],
  'Giữ chân tuần 4: Mục tiêu tháng 6': ['35%', 'Có điểm tuần và xếp hạng phường kéo khách quay lại.'],
  'Giữ chân D30: Số nền tháng 1': ['9%', 'Giống số nền giữ chân ở phần I.'],
  'Giữ chân D30: Mục tiêu tháng 6': ['18%', 'Gấp đôi, mức tăng thường thấy khi thêm vòng thưởng hằng tuần.'],
  'Hoá đơn online mỗi tháng: Số nền tháng 1': ['27.000', 'Nhịp cuối năm 2026.'],
  'Hoá đơn online mỗi tháng: Mục tiêu tháng 6': ['45.000', 'Trả nhanh, trả xong có thưởng và nhắc kỳ; tương đương 10% hộ liên kết.'],
  'Lead solar thành hợp đồng: Mục tiêu tháng 6': ['10%', 'Lead thành khảo sát 40% nhân khảo sát thành hợp đồng 25%.'],
  'Đơn Điện 24/7 hoàn thành mỗi tháng: Mục tiêu tháng 6': ['600', 'Hai khu, mỗi khu khoảng 10 đơn mỗi ngày.'],
  'Chi phí mỗi nhà kích hoạt từ giới thiệu: Mục tiêu tháng 6': ['60.000 đồng', 'Thấp hơn khoảng 30% so với chi phí kéo một người dùng tích cực bằng quảng cáo.'],

  // V. Tăng trưởng
  '% hoa hồng mời bạn trên mỗi đơn dịch vụ': ['5', 'Nằm trong phần ePoint giữ (khoảng 15% với Điện 24/7) nên vẫn có lãi.'],
  'Số tháng người mời được hưởng hoa hồng': ['6', 'Đủ dài để người mời thấy tiền về, đủ ngắn để chi phí có trần.'],
  'Số khách sạn làm tay ở H2': ['10', 'Đủ để thấy phòng có bán được không mà chưa cần xây công cụ.'],
  'Số phường làm điểm đầu ở Hà Nội và TP.HCM': ['6', 'Ba phường mỗi thành phố, chọn nơi có nhiều nhà riêng và nhiều hộ đã liên kết.'],
  'Ngưỡng nhà hoạt động hằng tuần để mở phường mới': ['500', 'Đủ đông để bảng xếp hạng phường có nghĩa và thợ có việc đều.'],

  // VI. Doanh thu
  'E solar: % hoa hồng': ['5%', 'Mức hoa hồng giới thiệu thường gặp với nhà lắp đặt điện mặt trời.'],
  'E solar: tỷ lệ lead thành khảo sát': ['40%', 'Lead đã qua bộ tính trong app nên đã có ý định.'],
  'E solar: tỷ lệ khảo sát thành hợp đồng': ['25%', 'Khách có vay Agribank và đã xem phương án trước khi khảo sát.'],
  'E solar: chi phí mỗi lần khảo sát': ['500.000 đồng', 'Một lượt kỹ thuật đến nhà trong nội thành.'],
  'Điện 24/7: giá trị đơn trung bình': ['450.000 đồng', 'Đơn gọi thợ từ 150.000 đồng, cộng vật tư và các đơn vệ sinh điều hoà.'],
  'Điện 24/7: % ePoint giữ mỗi đơn': ['15%', 'Mức các sàn gọi thợ thường giữ.'],
  'Điện 24/7: chi phí bảo hành': ['3% giá trị đơn', 'Giống trần tỷ lệ bảo hành ở tiêu chí tháng 5.'],
  'Điện 24/7: khoản trả thêm cho thợ ghi hồ sơ': ['20.000 đồng mỗi đơn', 'Đủ để thợ chịu ghi đủ hồ sơ điện mà không ăn hết phần ePoint giữ.'],
  'Gói tháng: giá gói': ['99.000 đồng mỗi tháng', 'Rẻ hơn một lần gọi thợ lẻ, ngang các gói dịch vụ tháng phổ biến.'],
  'Gói tháng: tỷ lệ dùng quyền lợi': ['30%', 'Phần lớn khách mua gói để yên tâm, ít dùng hết.'],
  'Gói tháng: chi phí mỗi lần dùng': ['150.000 đồng', 'Giá một lần thợ đến nhà ở mức thấp nhất.'],
  'Săn deal: % hoa hồng theo ngành hàng': ['3%', 'Mức hoa hồng tiếp thị liên kết thường gặp với đồ điện máy.'],
  'Săn deal: giá trị đơn': ['8 triệu đồng', 'Điều hoà, tủ lạnh, máy giặt là các món khách hay theo dõi.'],
  'Săn deal: tỷ lệ báo deal thành đơn': ['1,5%', 'Mức thường gặp của thông báo giảm giá cho món khách đã tự chọn.'],
  'Thanh toán: phí hoặc hoa hồng hiện có': ['khoảng 1.500 đồng mỗi hoá đơn', 'Mức thu hộ tiền điện thường gặp giữa đơn vị thu hộ và bên điện.'],
  'Khách sạn, vé máy bay: hoa hồng mỗi lượt đặt': ['khoảng 8% giá phòng, 30.000 đồng mỗi vé', 'Mức thường gặp của đại lý đặt phòng và vé trong nước.'],
  'Giá trị một điểm': ['10 đồng', 'Đủ nhỏ để thưởng mỗi hoá đơn vẫn dưới phí thu được.'],
  'Ngân sách điểm tối đa': ['1,8 tỷ đồng cho H1', 'Khoảng 300 triệu mỗi tháng, gồm điểm hoá đơn, điểm tiết kiệm và hoa hồng mời bạn.'],

  // VII. Roadmap
  'Người chịu trách nhiệm kết quả từng mảng': ['lõi: PM app; dịch vụ: trưởng vận hành; tăng trưởng: trưởng Marketing; đo lường: trưởng dữ liệu', 'Theo vai trò; tên người do Ban lãnh đạo chỉ định.'],
  'Tháng 2: thời gian tải Trang chủ tối đa (giây)': ['2', 'Giảm từ khoảng 5 giây; mức mà khách thôi thấy chờ.'],
  'Tháng 2: tỷ lệ thanh toán thành công tối thiểu': ['97', 'Giống mục tiêu trả nhanh ở mục 3.5.'],
  'Tháng 2: số lead solar đủ điều kiện': ['200', 'Đủ để đo tỷ lệ lead thành khảo sát trong tháng 3.'],
  'Tháng 3: số quận pilot Điện 24/7': ['1', 'Theo phần Tóm tắt: mở ở một quận trước.'],
  'Tháng 3: chênh WAU/MAU nhóm thử so với đối chứng (điểm %)': ['5', 'Đủ lớn để không phải nhiễu sau 4 tuần.'],
  'Tháng 4: số hợp đồng E solar': ['20', '200 lead mỗi tháng nhân 10% thành hợp đồng.'],
  'Tháng 4: tỷ lệ lead solar thành hợp đồng': ['8', 'Thấp hơn mục tiêu 10% tháng 6 vì đội bán còn mới.'],
  'Tháng 5: số đơn Điện 24/7 hoàn thành': ['300', 'Một khu chạy đủ tháng và khu thứ hai vừa mở.'],
  'Tháng 5: điểm hài lòng tối thiểu': ['4,5/5', 'Mức sàn của các app gọi thợ được khách tin dùng.'],
  'Tháng 5: số giờ tối đa để thợ đến nhà': ['4', 'Trong ngày, kể cả giờ cao điểm mùa nóng.'],
  'Tháng 5: % đơn có hồ sơ điện đủ': ['90', 'Hồ sơ điện là điểm khác biệt nên gần như đơn nào cũng phải có.'],
  'Tháng 5: tỷ lệ bảo hành tối đa': ['3', 'Mức chấp nhận được với việc sửa điện nhỏ.'],
  'Chi phí giới thiệu tối đa mỗi nhà kích hoạt (đồng)': ['60.000', 'Giống mục tiêu chi phí ở bảng chỉ số.'],
  'Tỷ lệ gian lận giới thiệu tối đa': ['3', 'Có luật một tầng và mỗi mã điện thưởng một lần.'],

  // VIII. Giả định cần kiểm chứng
  'Khách mở app mỗi tuần vì xếp hạng phường và điểm: Tín hiệu đạt': ['5', 'Giống tiêu chí tháng 3.'],
  'Khách tin để thợ do ePoint gửi vào nhà: Tín hiệu đạt': ['25% đặt lần hai', 'Một phần tư khách quay lại đặt trong ba tháng là dấu hiệu tin.'],
  'Hoa hồng giới thiệu kéo nhà mới rẻ hơn quảng cáo: Tín hiệu đạt': ['30', 'Giống mục tiêu chi phí mỗi nhà kích hoạt.'],
  'Khách trả gói tháng cho chăm sóc điện: Tín hiệu đạt': ['10', 'Một trên mười khách đã đặt thợ chịu đăng ký trước.'],
  'Chủ khách sạn chịu đăng phòng giờ chót qua ePoint: Thử thế nào': ['10', 'Giống số khách sạn làm tay ở H2.'],
  // Ba nguồn thu mới (6.1)
  'CSKH AI: phí triển khai': ['150 triệu đồng mỗi khách', 'Mức thường gặp khi dựng trợ lý CSKH riêng cho một doanh nghiệp vừa: nối dữ liệu, soạn kịch bản, kiểm thử.'],
  'CSKH AI: thuê bao tháng': ['20 triệu đồng', 'Gồm vận hành, cập nhật kịch bản và một mức lượt hỏi cố định mỗi tháng.'],
  'CSKH AI: phí theo lượt': ['500 đồng mỗi lượt hỏi', 'Áp cho phần vượt mức trong gói, đủ bù chi phí gọi mô hình AI.'],
  'Mini app EVN CSKH: phần Paytech giữ mỗi giao dịch': ['khoảng 1.000 đồng', 'Thấp hơn mức 1.500 đồng ở kênh ePoint vì phải chia với EVN.'],
  'Mini app EVN CSKH: khách mở mini app mỗi tháng': ['30.000', 'Khoảng 3% của hơn 1 triệu người dùng EVN CSKH, nếu mini app nằm ở mục dịch vụ.'],
  'Loyalty: phí tài trợ mỗi chiến dịch': ['50 triệu đồng', 'Bằng ngân sách quà túi quà một tháng; nhà tài trợ đổi lại có quà mang tên mình trong túi.'],
  'Loyalty: phí merchant trên giá trị đổi điểm': ['3%', 'Mức phí hay gặp của chương trình điểm liên kết nhiều cửa hàng.'],
  'Trợ lý: tỷ lệ tự xong': ['70% câu hỏi', 'Phần lớn câu hỏi là tiền điện, lịch cắt, điểm: trợ lý đã có số để trả lời. Phần còn lại là khiếu nại và sự cố cần người.'],
  'Trợ lý: tỷ lệ ra đơn': ['5% hội thoại', 'Chỉ tính hội thoại có nút đặt dịch vụ được bấm và ra đơn; mốc đầu để đo, chỉnh sau tháng đầu chạy thật.'],
};

export const ASSUMPTION_NOTE = 'Giả định, chưa phải số thật';

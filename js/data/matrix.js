// Ma trận 12 nền tảng × 11 nhóm năng lực, chép từ Hình 3 bản trước (đã đối chiếu màu từng ô).
// Ký hiệu: B = đã ghi nhận, Y = lịch sử hoặc hệ sinh thái liên quan, "-" = chưa ghi nhận.

export const CAPABILITIES = [
  'Theo dõi điện',
  'Ngân sách, dự báo',
  'Cảnh báo, phân tích',
  'Hoá đơn, tài khoản',
  'Điện mặt trời, năng lượng',
  'Điểm, ưu đãi',
  'Mua sắm, dịch vụ',
  'Thiết bị, tự động hoá',
  'Carbon, sống xanh',
  'Điều chỉnh phụ tải',
  'Thử thách, cộng đồng',
];

// id trỏ về js/data/apps.js (icon, cờ). full: tên app trên kho ứng dụng hoặc tên dịch vụ. what: app làm gì. learn: điều ePoint học được.
export const APPS = [
  { id: 'sp', name: 'SP', full: 'SP: Utilities & EV Charging', where: 'Singapore', scale: '>1,6 triệu đăng ký app (năm tài chính 23/24)', marks: 'B-BBYBYYY-Y',
    what: 'Quản lý hoá đơn điện, nước, gas của mọi hộ gia đình ở Singapore; theo dõi điện và sạc xe điện trong cùng một app.', learn: 'Gom mọi nhu cầu về điện vào một app, kể cả sạc xe điện.' },
  { id: 'octopus', name: 'Octopus', full: 'Octopus Energy', where: 'Anh, quốc tế', scale: '10 triệu khách hàng (năm tài chính 25)', marks: 'B-BBYBYBYBB',
    what: 'Hãng bán lẻ điện lớn ở Anh; app cho xem điện năng theo từng nửa giờ và giá điện theo giờ.', learn: 'Thưởng cho khách hàng giảm dùng điện giờ cao điểm; thưởng khi giới thiệu người mới.' },
  { id: 'tibber', name: 'Tibber', full: 'Tibber: Smarter power', where: 'Na Uy, Thuỵ Điển, Đức, Hà Lan', scale: 'Chưa rõ số người dùng app', marks: 'B-BBYBYB-B-',
    what: 'Bán điện theo giá thị trường từng giờ, thu phí tháng; kết nối thiết bị trong nhà.', learn: 'App tự bật sạc xe và bơm nhiệt vào giờ điện rẻ.' },
  { id: 'clp', name: 'CLP', full: 'CLP HK', where: 'Hong Kong', scale: 'Chưa rõ số người dùng app', marks: 'B-BB-BB---B',
    what: 'App của công ty điện Hong Kong: theo dõi điện, hoá đơn, điểm thưởng.', learn: 'Khách hàng dùng điểm thưởng ngay trong cửa hàng đồ điện của app.' },
  { id: 'mytnb', name: 'myTNB', full: 'myTNB (Tenaga Nasional)', where: 'Malaysia', scale: '>7,5 triệu người dùng; 4,3 triệu hoạt động (3/26)', marks: 'BBBBY---Y--',
    what: 'App của công ty điện quốc gia Malaysia: hoá đơn, theo dõi điện, báo mất điện.', learn: 'Tính năng ngân sách tiền điện có hơn 2,6 triệu lượt đăng ký năm 2025.' },
  { id: 'agl', name: 'AGL', full: 'AGL Energy', where: 'Australia', scale: '4,6 triệu tài khoản dịch vụ (năm tài chính 26)', marks: 'B-BBBBYY-B-',
    what: 'Hãng điện và gas bán lẻ lớn ở Australia; app theo dõi điện và hoá đơn.', learn: 'Bán điện mặt trời và pin lưu trữ cho khách hàng đang dùng app.' },
  { id: 'edf', name: 'EDF', full: 'EDF UK', where: 'Anh', scale: 'Chưa rõ số người dùng app', marks: 'B-BB-B-Y-B-',
    what: 'Nhánh bán lẻ điện tại Anh của EDF; app theo dõi điện và hoá đơn.', learn: 'Thưởng khi khách hàng dời việc dùng điện khỏi giờ cao điểm.' },
  { id: 'powershop', name: 'Powershop', full: 'Powershop AU', where: 'Australia', scale: '66.615 khách hàng điện dân dụng (6/25)', marks: 'BBBB-Y--B--',
    what: 'Bán điện theo gói mua trước; app dự báo tiền điện.', learn: 'Dự báo hoá đơn và ngân sách theo tuần.' },
  { id: 'tepco', name: 'Kurashi TEPCO', full: 'くらしTEPCO web', where: 'Nhật Bản', scale: 'Hơn 7 triệu hội viên (3/2026)', marks: 'B--B--B----',
    what: 'Cổng hội viên của TEPCO: theo dõi điện, hoá đơn, điểm, dịch vụ trong nhà.', learn: 'Gói sửa chữa từ 300 yên/tháng; hội viên nhận 50 điểm mỗi tháng chỉ cần đăng nhập.' },
  { id: 'sense', name: 'Sense', full: 'Sense Home', where: 'Mỹ', scale: 'Chưa rõ số người dùng app', marks: 'B-B-B--B---',
    what: 'Thiết bị đo gắn ở tủ điện; app nhận diện từng thiết bị đang chạy.', learn: 'App chỉ ra thiết bị nào tốn điện, nhưng khách hàng phải mua phần cứng.' },
  { id: 'emaps', name: 'Electricity Maps', full: 'Electricity Maps', where: 'Đan Mạch, toàn cầu', scale: 'Chưa rõ số người dùng app', marks: '--B-----B--',
    what: 'Bản đồ lượng carbon của lưới điện theo giờ, cho nhiều nước.', learn: 'Cho người dùng biết giờ nào điện sạch để dời việc dùng điện sang giờ đó.' },
  { id: 'ohm', name: 'OhmConnect', full: 'OhmConnect', where: 'Mỹ, đã đóng cửa', scale: '>200.000 khách hàng kết nối (2022)', marks: '--Y--Y-Y-YY',
    what: 'Trả tiền cho hộ gia đình giảm dùng điện trong giờ cao điểm ở California.', learn: 'Tự chi thưởng lớn rồi phải đóng cửa: chương trình thưởng cần có bên chi trả.' },
];

// Cột mà phần đọc ma trận nhắc tới, để tô đậm số đếm.
export const HIGHLIGHT_COLUMNS = [1, 6];

// Bốn nhóm app, mỗi app nằm ở một nhóm chính (SP có cả thử thách xanh nhưng xếp ở nhóm 01).
export const APP_GROUPS = [
  { num: '01', title: 'Tiện ích điện', desc: 'Theo dõi điện, hoá đơn, tài khoản. Người dùng truy cập theo kỳ hoá đơn hàng tháng.', ids: ['mytnb', 'sp', 'edf', 'powershop'] },
  { num: '02', title: 'Năng lượng thông minh', desc: 'Giá điện theo giờ, thiết bị trong nhà, tự động hoá.', ids: ['octopus', 'tibber', 'sense'] },
  { num: '03', title: 'Dịch vụ và thương mại', desc: 'Điện mặt trời, sửa chữa, mua sắm.', ids: ['tepco', 'agl', 'clp'] },
  { num: '04', title: 'Sống xanh, giảm điện giờ cao điểm', desc: 'Theo dõi carbon, thưởng khi giảm tải giờ cao điểm. SP cũng có thử thách xanh.', ids: ['emaps', 'ohm'] },
];

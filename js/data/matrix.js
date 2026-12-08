// Ma trận 12 nền tảng × 11 nhóm năng lực, chép từ Hình 3 bản trước (đã đối chiếu màu từng ô).
// Ký hiệu: B = đã ghi nhận, Y = lịch sử hoặc hệ sinh thái liên quan, "-" = chưa ghi nhận.

export const CAPABILITIES = [
  'Theo dõi điện',
  'Ngân sách, dự báo',
  'Cảnh báo, phân tích',
  'Hoá đơn, tài khoản',
  'Solar, năng lượng',
  'Điểm, ưu đãi',
  'Mua sắm, dịch vụ',
  'Thiết bị, tự động',
  'Carbon, sống xanh',
  'Điều chỉnh phụ tải',
  'Thử thách, cộng đồng',
];

// id trỏ về js/data/apps.js (icon, cờ). full: tên app trên kho ứng dụng hoặc tên dịch vụ. what: app làm gì. learn: điều ePoint học được.
export const APPS = [
  { id: 'sp', name: 'SP', full: 'SP: Utilities & EV Charging', where: 'Singapore', scale: '>1,6 triệu đăng ký app (FY23/24)', marks: 'B-BBYBYYY-Y',
    what: 'Hoá đơn điện, nước, gas của mọi hộ ở Singapore; xem điện, sạc xe điện trong cùng app.', learn: 'Gom mọi việc điện vào một app, kể cả sạc xe.' },
  { id: 'octopus', name: 'Octopus', full: 'Octopus Energy', where: 'Anh, quốc tế', scale: '10 triệu khách hàng (FY25)', marks: 'B-BBYBYBYBB',
    what: 'Hãng bán lẻ điện lớn ở Anh; app xem điện theo nửa giờ, giá điện theo giờ.', learn: 'Thưởng khi giảm điện giờ cao điểm; thưởng giới thiệu.' },
  { id: 'tibber', name: 'Tibber', full: 'Tibber: Smarter power', where: 'Na Uy, Thuỵ Điển, Đức, Hà Lan', scale: 'Chưa rõ số user app', marks: 'B-BBYBYB-B-',
    what: 'Bán điện theo giá giờ của thị trường, thu phí tháng; nối thiết bị trong nhà.', learn: 'Tự bật sạc xe, bơm nhiệt vào giờ điện rẻ.' },
  { id: 'clp', name: 'CLP', full: 'CLP HK', where: 'Hong Kong', scale: 'Chưa rõ số user app', marks: 'B-BB-BB---B',
    what: 'App của công ty điện Hong Kong: xem điện, hoá đơn, điểm thưởng.', learn: 'Điểm thưởng tiêu được ngay trong cửa hàng đồ điện của app.' },
  { id: 'mytnb', name: 'myTNB', full: 'myTNB (Tenaga Nasional)', where: 'Malaysia', scale: '>7,5 triệu user; 4,3 triệu active (3/26)', marks: 'BBBBY---Y--',
    what: 'App của công ty điện quốc gia Malaysia: hoá đơn, xem điện, báo mất điện.', learn: 'Ngân sách tiền điện: hơn 2,6 triệu đăng ký năm 2025.' },
  { id: 'agl', name: 'AGL', full: 'AGL Energy', where: 'Australia', scale: '4,6 triệu dịch vụ khách hàng (FY26)', marks: 'B-BBBBYY-B-',
    what: 'Hãng điện và gas bán lẻ lớn ở Australia; app xem điện, hoá đơn.', learn: 'Bán điện mặt trời, pin lưu trữ cho khách đang dùng app.' },
  { id: 'edf', name: 'EDF', full: 'EDF UK', where: 'Anh', scale: 'Chưa rõ số user app', marks: 'B-BB-B-Y-B-',
    what: 'Nhánh bán lẻ điện tại Anh của EDF; app xem điện, hoá đơn.', learn: 'Thưởng khi dời việc dùng điện khỏi giờ cao điểm.' },
  { id: 'powershop', name: 'Powershop', full: 'Powershop AU', where: 'Australia', scale: '66.615 khách điện dân dụng (6/25)', marks: 'BBBB-Y--B--',
    what: 'Bán điện theo gói mua trước; app dự báo tiền điện.', learn: 'Dự báo hoá đơn và ngân sách theo tuần.' },
  { id: 'tepco', name: 'Kurashi TEPCO', full: 'くらしTEPCO web', where: 'Nhật Bản', scale: 'Hơn 7 triệu hội viên (3/2026)', marks: 'B--B--B----',
    what: 'Cổng hội viên của TEPCO: xem điện, hoá đơn, điểm, dịch vụ trong nhà.', learn: 'Gói sửa chữa từ 300 yên/tháng; 50 điểm mỗi tháng chỉ cần đăng nhập.' },
  { id: 'sense', name: 'Sense', full: 'Sense Home', where: 'Mỹ', scale: 'Chưa rõ số user app', marks: 'B-B-B--B---',
    what: 'Thiết bị đo gắn ở tủ điện; app nhận ra từng thiết bị đang chạy.', learn: 'Chỉ ra món nào ăn điện, nhưng khách phải mua phần cứng.' },
  { id: 'emaps', name: 'Electricity Maps', full: 'Electricity Maps', where: 'Đan Mạch, toàn cầu', scale: 'Chưa rõ số user app', marks: '--B-----B--',
    what: 'Bản đồ lượng carbon của lưới điện theo giờ, cho nhiều nước.', learn: 'Cho biết giờ nào điện sạch để dời việc dùng điện.' },
  { id: 'ohm', name: 'OhmConnect', full: 'OhmConnect', where: 'Mỹ, đã đóng cửa', scale: '>200.000 khách kết nối (2022)', marks: '--Y--Y-Y-YY',
    what: 'Trả tiền cho hộ giảm điện trong giờ cao điểm ở California.', learn: 'Tự trả thưởng lớn rồi đóng cửa: thưởng phải có bên trả.' },
];

// Cột mà phần đọc ma trận nhắc tới, để tô đậm số đếm.
export const HIGHLIGHT_COLUMNS = [1, 6];

// Bốn nhóm app, mỗi app nằm ở một nhóm chính (SP có cả thử thách xanh nhưng xếp ở nhóm 01).
export const APP_GROUPS = [
  { num: '01', title: 'Tiện ích điện', desc: 'Xem điện, hoá đơn, tài khoản. Khách dùng mỗi tháng.', ids: ['mytnb', 'sp', 'edf', 'powershop'] },
  { num: '02', title: 'Năng lượng thông minh', desc: 'Giá điện theo giờ, thiết bị trong nhà, tự động hoá.', ids: ['octopus', 'tibber', 'sense'] },
  { num: '03', title: 'Dịch vụ và thương mại', desc: 'Điện mặt trời, sửa chữa, mua sắm.', ids: ['tepco', 'agl', 'clp'] },
  { num: '04', title: 'Sống xanh, giảm điện giờ cao điểm', desc: 'Carbon, thưởng khi giảm tải. SP cũng có thử thách xanh.', ids: ['emaps', 'ohm'] },
];

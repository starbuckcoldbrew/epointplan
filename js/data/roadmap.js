// Roadmap H1/2027 bản sửa (mục 7.2) và bảng thay đổi so với bản trước (mục 7.4).

export const MONTHS = ['T12/2026', 'T01', 'T02', 'T03', 'T04', 'T05', 'T06'];
export const HOT_FROM = 4; // T04 đến T06 là mùa nóng (chỉ số trong MONTHS)

export const KINDS = {
  decide: { glyph: '◆', label: 'Quyết định' },
  prep: { glyph: '○', label: 'Chuẩn bị' },
  pilot: { glyph: '◐', label: 'Pilot với khách thật' },
  ship: { glyph: '●', label: 'Phát hành' },
  review: { glyph: '▲', label: 'Đánh giá' },
};

// Mỗi dòng: tên mảng và 7 ô theo MONTHS; ô rỗng là null, ô có việc là [loại, nội dung].
export const TRACKS = [
  {
    name: 'Chiến lược và chỉ số',
    cells: [
      ['decide', 'Duyệt chiến lược, North Star, phạm vi'],
      ['prep', 'Metric Dictionary; số nền'],
      ['decide', 'Khoá mục tiêu H1'],
      ['review', 'Đánh giá quý I, cổng làm tiếp hay dừng'],
      null,
      ['prep', 'Rà nguồn lực'],
      ['review', 'Đánh giá H1, kế hoạch H2'],
    ],
  },
  {
    name: 'Tracking và dashboard',
    cells: [
      ['prep', 'Chốt định nghĩa chỉ số'],
      ['ship', 'Tracking plan, Unified ID; nối dashboard demo vào dữ liệu thật'],
      ['ship', 'Dashboard quản trị, phễu kích hoạt'],
      ['ship', 'Giữ chân theo nhóm tuần'],
      ['ship', 'Dashboard dịch vụ (solar, thợ)'],
      ['ship', 'CAC, LTV theo kênh'],
      ['review', 'Báo cáo H1, đối soát'],
    ],
  },
  {
    name: 'Trang chủ và thanh toán',
    cells: [
      null,
      ['pilot', 'Trang chủ mới (beta); audit thanh toán'],
      ['ship', 'Thanh toán V1: phiếu bốc thăm, điểm, ô theo dõi giá'],
      ['ship', 'Nhắc kỳ, trả trong ngày nhận điểm'],
      null,
      null,
      ['review', 'Hiệu quả thanh toán H1'],
    ],
  },
  {
    name: 'Tiết kiệm có thưởng, xếp hạng phường',
    cells: [
      null,
      ['prep', 'Chốt luật mức nền, nguồn tài trợ thưởng'],
      ['pilot', 'Pilot ở phường thử, có nhóm đối chứng'],
      ['decide', 'Đọc kết quả 4 tuần; mở rộng nếu đạt'],
      ['ship', 'Thử thách mùa nóng'],
      ['ship', 'Hạng thành viên bản đơn giản'],
      ['review', 'Giữ chân theo hạng'],
    ],
  },
  {
    name: 'E solar',
    cells: [
      null,
      ['prep', 'Sales kit, giá, đối tác lắp đặt và cho vay'],
      ['pilot', 'Bán với khách thật'],
      ['pilot', 'Theo dõi lead, khảo sát, hợp đồng'],
      ['ship', 'Thương mại nếu đạt tiêu chí'],
      ['ship', 'Theo dõi sau lắp'],
      ['review', 'P&L'],
    ],
  },
  {
    name: 'Điện 24/7 và hồ sơ điện',
    cells: [
      null,
      null,
      ['prep', 'Đối tác thợ, bảng giá cố định, cam kết giờ, bảo hành'],
      ['pilot', 'Gọi từng lần ở một quận'],
      ['ship', 'Vệ sinh điều hoà theo mùa'],
      ['pilot', 'Khu thứ hai nếu đạt; thử gói tháng (đăng ký trước)'],
      ['review', 'P&L; quyết định gói tháng'],
    ],
  },
  {
    name: 'Săn deal điện máy và điểm',
    cells: [
      null,
      null,
      null,
      ['prep', 'Đối tác bán lẻ; sổ điểm'],
      ['pilot', 'Beta: dùng ô theo dõi đã mở, báo deal, mua qua đối tác'],
      ['ship', 'Tiêu điểm khi mua'],
      ['review', 'Đánh giá giá trị đơn'],
    ],
  },
  {
    name: 'Tăng trưởng',
    cells: [
      null,
      ['ship', 'Link tải mới, mã QR; thông điệp App V2'],
      ['ship', 'Công cụ web tính tiền điện; ASO'],
      ['pilot', 'Mời bạn V1'],
      ['ship', 'Hoa hồng theo dịch vụ; nội dung mùa nóng'],
      ['ship', 'Thẻ chia sẻ xếp hạng'],
      ['review', 'Kết quả kênh, kế hoạch H2'],
    ],
  },
  {
    name: 'AI tư vấn',
    cells: [
      null,
      null,
      ['ship', 'AI giải thích tiền điện tăng giảm'],
      ['pilot', 'AI trong luồng solar và thợ, chuyển lead'],
      null,
      ['ship', 'Tối ưu theo tỷ lệ chuyển'],
      null,
    ],
  },
];

export const CHANGE_KINDS = {
  keep: 'Giữ',
  early: 'Sớm hơn',
  change: 'Đổi cách làm',
  merge: 'Gộp',
  stop: 'Bỏ',
  slim: 'Thu gọn',
};

export const CHANGES = [
  { item: 'App V2', before: 'Demo UI/UX tháng 1', now: 'Trang chủ mới phát hành beta tháng 1 và 2, từ app demo có sẵn', kind: 'early', why: 'Đã có demo' },
  { item: 'Thanh toán', before: 'V1 tháng 2', now: 'Giữ', kind: 'keep', why: 'Đúng ưu tiên' },
  { item: 'Solar', before: 'Demo T01, MVP T02, pilot bán T03, thương mại T04', now: 'Pilot bán T02, thương mại T04 nếu đạt', kind: 'early', why: 'E solar đã sẵn' },
  { item: 'Điện 24/7', before: 'Demo T03; MVP, pilot đơn lẻ cùng thuê bao T04; thương mại T05', now: 'Pilot đơn lẻ T03 có hồ sơ điện; khu thứ hai T05; gói tháng thử T05, bán từ H2', kind: 'change', why: 'Gọi từng lần trước, gói chăm sóc sau; thêm hồ sơ điện đã chốt ngày 05/12' },
  { item: 'AI CSKH và bán hàng', before: 'Demo T02, MVP T03', now: 'AI giải thích hoá đơn T02; AI trong luồng solar và thợ T03', kind: 'change', why: 'AI hỗ trợ chuyển đổi, không làm sản phẩm riêng' },
  { item: 'Carbon Footprint', before: 'V1 T04', now: 'Một dòng CO₂ trong màn tiết kiệm', kind: 'merge', why: 'Khách nhạy với tiền điện hơn carbon' },
  { item: 'Carbon Credit', before: 'Demo T06', now: 'Bỏ', kind: 'stop', why: 'Xa nhu cầu hộ, pháp lý phức tạp' },
  { item: 'Referral', before: 'Demo T04, V1 T05', now: 'Mời bạn V1 T03; hoa hồng theo dịch vụ T04', kind: 'early', why: 'Vòng lặp tăng trưởng chính, cần chạy trước mùa nóng' },
  { item: 'Hạng thành viên', before: 'MVP T05', now: 'Giữ T05, bản đơn giản', kind: 'keep', why: '' },
  { item: 'Green Challenge', before: 'Demo T03, pilot T05', now: 'Gộp vào tiết kiệm tuần, pilot T02', kind: 'merge', why: 'Một cơ chế thay hai' },
  { item: 'Minigame', before: 'Demo T04, pilot T06', now: 'Bỏ', kind: 'stop', why: 'Audit kết luận hiệu quả ngắn hạn' },
  { item: 'Loyalty (mô hình điểm, Merchant App/Portal, Engine, Marketplace)', before: 'T05 và T06', now: 'Săn deal qua đối tác bán lẻ T04; sổ điểm tối thiểu; merchant offline sang H2', kind: 'slim', why: 'Đúng dàn ý, nhẹ hơn' },
  { item: 'Website, ASO', before: 'Demo web T02, Website V2 T03', now: 'Link tải mới và mã QR T01; công cụ web T02 và T03', kind: 'early', why: 'Link cũ có thể hỏng; web phải kéo được khách' },
  { item: 'Dashboard', before: 'Yêu cầu T01, MVP T02', now: 'Nối dashboard demo vào dữ liệu thật T01', kind: 'early', why: 'Đã có dashboard demo' },
];

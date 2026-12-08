// Roadmap H1/2027 bản sửa (mục 7.2) và bảng thay đổi so với bản trước (mục 7.4).

export const MONTHS = ['T12/2026', 'T01', 'T02', 'T03', 'T04', 'T05', 'T06'];
export const HOT_FROM = 4; // T04 đến T06 là mùa nóng (chỉ số trong MONTHS)

export const KINDS = {
  decide: { glyph: '◆', label: 'Quyết định' },
  prep: { glyph: '○', label: 'Chuẩn bị' },
  pilot: { glyph: '◐', label: 'Thử nghiệm với khách hàng thật' },
  ship: { glyph: '●', label: 'Phát hành' },
  review: { glyph: '▲', label: 'Đánh giá' },
};

// Mỗi dòng: tên mảng và 7 ô theo MONTHS; ô rỗng là null, ô có việc là [loại, nội dung].
export const TRACKS = [
  {
    name: 'Chiến lược và chỉ số',
    cells: [
      ['decide', 'Duyệt chiến lược, chỉ số trọng tâm (WAH), phạm vi'],
      ['prep', 'Từ điển chỉ số; chốt số nền'],
      ['decide', 'Chốt mục tiêu H1'],
      ['review', 'Đánh giá quý I; quyết định tiếp tục hay dừng'],
      null,
      ['prep', 'Rà soát nguồn lực'],
      ['review', 'Đánh giá H1, lập kế hoạch H2'],
    ],
  },
  {
    name: 'Đo lường và bảng quản trị',
    cells: [
      ['prep', 'Chốt định nghĩa chỉ số'],
      ['ship', 'Kế hoạch đo lường, mã định danh chung; nối bảng quản trị mẫu với dữ liệu thật'],
      ['ship', 'Bảng quản trị, phễu kích hoạt'],
      ['ship', 'Tỷ lệ giữ chân theo nhóm tuần'],
      ['ship', 'Bảng theo dõi dịch vụ (E solar, Điện 24/7)'],
      ['ship', 'Chi phí thu hút và giá trị vòng đời theo kênh'],
      ['review', 'Báo cáo H1, đối soát số liệu'],
    ],
  },
  {
    name: 'Trang chủ và thanh toán',
    cells: [
      null,
      ['pilot', 'Trang chủ mới (bản beta); rà soát luồng thanh toán'],
      ['ship', 'Thanh toán V1: túi quà, điểm, ô theo dõi giá'],
      ['ship', 'Nhắc kỳ thanh toán; thưởng điểm khi trả trong ngày'],
      null,
      null,
      ['review', 'Đánh giá hiệu quả thanh toán H1'],
    ],
  },
  {
    name: 'Tiết kiệm có thưởng, xếp hạng phường',
    cells: [
      null,
      ['prep', 'Chốt quy tắc mức nền, nguồn tài trợ thưởng'],
      ['pilot', 'Thử nghiệm ở phường mẫu, có nhóm đối chứng'],
      ['decide', 'Đánh giá kết quả 4 tuần; mở rộng nếu đạt'],
      ['ship', 'Thử thách tiết kiệm mùa nóng'],
      ['ship', 'Hạng thành viên bản đơn giản'],
      ['review', 'Đánh giá giữ chân theo hạng'],
    ],
  },
  {
    name: 'E solar',
    cells: [
      null,
      ['prep', 'Bộ tài liệu bán hàng, giá, đối tác lắp đặt và cho vay'],
      ['pilot', 'Bán thử, kiểm chứng nhu cầu'],
      ['pilot', 'Theo dõi khách hàng tiềm năng, khảo sát, hợp đồng'],
      ['ship', 'Triển khai thương mại nếu đạt tiêu chí'],
      ['ship', 'Theo dõi sau lắp đặt'],
      ['review', 'Báo cáo lãi lỗ'],
    ],
  },
  {
    name: 'Điện 24/7 và hồ sơ điện',
    cells: [
      null,
      null,
      ['prep', 'Đối tác thợ, bảng giá cố định, cam kết thời gian, bảo hành'],
      ['pilot', 'Thử dịch vụ theo lượt ở một quận'],
      ['ship', 'Vệ sinh điều hoà theo mùa'],
      ['pilot', 'Mở khu thứ hai nếu đạt; thử gói tháng (đăng ký trước)'],
      ['review', 'Báo cáo lãi lỗ; quyết định gói tháng'],
    ],
  },
  {
    name: 'Săn ưu đãi điện máy và điểm',
    cells: [
      null,
      null,
      null,
      ['prep', 'Đối tác bán lẻ; sổ điểm'],
      ['pilot', 'Bản beta: dùng ô theo dõi giá đã mở, báo ưu đãi, mua qua đối tác'],
      ['ship', 'Dùng điểm khi mua hàng'],
      ['review', 'Đánh giá giá trị đơn'],
    ],
  },
  {
    name: 'Tăng trưởng',
    cells: [
      null,
      ['ship', 'Đường dẫn tải mới, mã QR; thông điệp App V2'],
      ['ship', 'Công cụ web tính tiền điện; tối ưu kho ứng dụng (ASO)'],
      ['pilot', 'Mời bạn V1'],
      ['ship', 'Hoa hồng theo dịch vụ; nội dung mùa nóng'],
      ['ship', 'Thẻ chia sẻ xếp hạng'],
      ['review', 'Đánh giá kênh, lập kế hoạch H2'],
    ],
  },
  {
    name: 'Trợ lý AI tư vấn',
    cells: [
      null,
      null,
      ['ship', 'AI giải thích tiền điện tăng giảm'],
      ['pilot', 'AI trong luồng E solar và Điện 24/7; chuyển khách hàng tiềm năng'],
      null,
      ['ship', 'Tối ưu theo tỷ lệ chuyển đổi'],
      null,
    ],
  },
];

export const CHANGE_KINDS = {
  keep: 'Giữ nguyên',
  early: 'Sớm hơn',
  change: 'Đổi cách làm',
  merge: 'Gộp',
  stop: 'Loại bỏ',
  slim: 'Thu gọn',
};

export const CHANGES = [
  { item: 'App V2', before: 'Bản demo giao diện tháng 1', now: 'Phát hành bản beta Trang chủ mới trong tháng 1 và 2, dựa trên app demo có sẵn', kind: 'early', why: 'App demo đã sẵn sàng' },
  { item: 'Thanh toán', before: 'V1 tháng 2', now: 'Giữ nguyên', kind: 'keep', why: 'Phù hợp thứ tự ưu tiên' },
  { item: 'E solar', before: 'Demo T01, bản tối thiểu (MVP) T02, bán thử T03, thương mại T04', now: 'Bán thử T02, triển khai thương mại T04 nếu đạt', kind: 'early', why: 'E solar đã sẵn sàng trong app' },
  { item: 'Điện 24/7', before: 'Demo T03; MVP, thử đơn lẻ cùng thuê bao T04; thương mại T05', now: 'Thử đơn lẻ T03, kèm hồ sơ điện; khu thứ hai T05; thử gói tháng T05, bán chính thức từ H2', kind: 'change', why: 'Làm dịch vụ theo lượt trước, gói chăm sóc sau; bổ sung hồ sơ điện theo quyết định ngày 05/12' },
  { item: 'AI chăm sóc khách hàng và bán hàng', before: 'Demo T02, MVP T03', now: 'AI giải thích hoá đơn T02; AI trong luồng E solar và Điện 24/7 T03', kind: 'change', why: 'AI phục vụ chuyển đổi trong app, không tách thành sản phẩm riêng' },
  { item: 'Dấu chân carbon (Carbon Footprint)', before: 'V1 T04', now: 'Hiển thị một dòng CO₂ trong màn hình tiết kiệm', kind: 'merge', why: 'Người dùng quan tâm đến tiền điện nhiều hơn lượng carbon' },
  { item: 'Tín chỉ carbon (Carbon Credit)', before: 'Demo T06', now: 'Loại khỏi phạm vi', kind: 'stop', why: 'Xa nhu cầu của hộ gia đình, pháp lý phức tạp' },
  { item: 'Giới thiệu bạn bè (Referral)', before: 'Demo T04, V1 T05', now: 'Mời bạn V1 T03; hoa hồng theo dịch vụ T04', kind: 'early', why: 'Cơ chế tăng trưởng chính, cần chạy trước mùa cao điểm' },
  { item: 'Hạng thành viên', before: 'MVP T05', now: 'Giữ mốc T05, bản đơn giản', kind: 'keep', why: '' },
  { item: 'Thử thách xanh (Green Challenge)', before: 'Demo T03, thử nghiệm T05', now: 'Gộp vào thử thách tiết kiệm tuần, thử nghiệm T02', kind: 'merge', why: 'Dùng một cơ chế thay cho hai' },
  { item: 'Minigame', before: 'Demo T04, thử nghiệm T06', now: 'Loại khỏi phạm vi', kind: 'stop', why: 'Rà soát kết luận minigame chỉ hiệu quả ngắn hạn' },
  { item: 'Chương trình khách hàng thân thiết (Loyalty): mô hình điểm, app và cổng cho đối tác, hệ thống điểm, sàn đổi điểm', before: 'T05 và T06', now: 'Săn ưu đãi qua đối tác bán lẻ T04; sổ điểm bản tối thiểu; đối tác cửa hàng trực tiếp chuyển sang H2', kind: 'slim', why: 'Giữ đúng định hướng, phạm vi gọn hơn' },
  { item: 'Website, tối ưu kho ứng dụng (ASO)', before: 'Demo web T02, Website V2 T03', now: 'Đường dẫn tải mới và mã QR T01; công cụ web T02 và T03', kind: 'early', why: 'Đường dẫn cũ có thể đã hỏng; website cần thu hút được người dùng mới' },
  { item: 'Bảng quản trị (dashboard)', before: 'Chốt yêu cầu T01, MVP T02', now: 'Nối bảng quản trị mẫu với dữ liệu thật T01', kind: 'early', why: 'Bảng quản trị mẫu đã có sẵn' },
];

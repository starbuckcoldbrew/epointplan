// Dữ liệu các bảng dài: quyết định từ benchmark (2.4), danh mục tính năng (3.7),
// số nền và mục tiêu (4.3), rủi ro (8.1). Chữ "[cần điền]" được hiện thành nhãn vàng.

const FILL = '[cần điền]';

export const BOARD = [
  {
    key: 'do', title: 'Làm trong H1',
    cards: [
      { what: 'Dự báo tiền tháng, ngân sách, cảnh báo trên Trang chủ', who: 'myTNB', how: 'Làm', why: 'Có dữ liệu ngày; ít app làm; myTNB có hơn 2,6 triệu đăng ký.' },
      { what: 'So với hàng xóm, xếp hạng tiết kiệm theo phường', who: 'Opower, Taipower, KEPCO', how: 'Làm', why: 'Bằng chứng giảm 2%, nhóm dùng nhiều giảm 6,3%; app demo đã có luật xếp hạng theo mức nền.' },
      { what: 'Thưởng nhỏ mà đều', who: 'Octopus, Kurashi TEPCO', how: 'Làm', why: 'Điểm tuần nhỏ, quà do đối tác tài trợ.' },
      { what: 'Đặt thợ giá cố định, thợ xác minh, nền tảng bảo hành', who: 'Urban Company, Thợ Điện Máy XANH', how: 'Làm, pilot một quận', why: 'EVN CSKH và ví không có; thêm hồ sơ điện của căn nhà.' },
      { what: 'Bán solar, theo dõi sau lắp', who: 'AGL, Octopus, myTNB (GSPARX)', how: 'Làm', why: 'E solar đã sẵn; giá trị đơn cao; theo dõi sau lắp giữ khách.' },
      { what: 'Theo dõi giá, báo deal', who: 'Keepa, Honey, Hopper', how: 'Làm cho điện máy', why: 'Thêm lý do mở app hằng tuần; hoa hồng liên kết.' },
      { what: 'Một app, mở cho cả người chưa là khách', who: 'SP (gom sạc xe vào app chính)', how: 'Làm', why: 'Khách vùng chưa có dữ liệu vẫn đặt thợ, săn deal. Malaysia và Thái Lan tách app thì khách bị chia nhỏ.' },
      { what: 'Giới thiệu có thưởng sau hành vi đủ điều kiện', who: 'Octopus, EDF', how: 'Làm, thêm hoa hồng theo dịch vụ, một tầng', why: 'Vòng lặp tăng trưởng chính.' },
    ],
  },
  {
    key: 'try', title: 'Thử nhỏ, bản nhẹ, gộp',
    cards: [
      { what: 'Gói chăm sóc nhà theo tháng', who: 'British Gas HomeCare, Kurashi TEPCO', how: 'Thử nhỏ cuối H1', why: 'Cần dữ liệu tỷ lệ dùng quyền lợi từ đơn lẻ (bài học TEPCO).' },
      { what: 'Cửa hàng điểm, merchant', who: 'CLP Domeo, 网上国网', how: 'Bản nhẹ: điểm tiêu được khi mua deal; merchant offline để H2', why: 'Mạng merchant và tài chính điểm tốn công, chưa có nhịp mua.' },
      { what: 'Carbon footprint, thử thách xanh', who: 'SP GreenUP, Electricity Maps', how: 'Gộp vào tiết kiệm (một dòng CO₂ ước tính)', why: 'Khách nhạy với tiền điện hơn carbon.' },
    ],
  },
  {
    key: 'later', title: 'Để sau',
    cards: [
      { what: 'Phiên giảm đỉnh có trả tiền', who: 'Octopus, OhmConnect, AGL', how: 'Để sau', why: 'Cần EVN trả cho phần giảm đỉnh; OhmConnect đã đóng cửa.' },
    ],
  },
  {
    key: 'stop', title: 'Không làm',
    cards: [
      { what: 'Giá điện linh hoạt, pin ảo', who: 'Octopus Agile, AGL VPP, Tibber', how: 'Không làm', why: 'Chưa có cơ chế thị trường cho hộ gia đình.' },
      { what: 'Bán thiết bị đo, phần cứng', who: 'Sense, Tibber Pulse', how: 'Không làm', why: 'Sense ngừng bán thiết bị đo từ 31/12/2025.' },
      { what: 'Tín chỉ carbon', who: 'Ngoài phạm vi các app trong nhóm (SP chỉ bán chứng chỉ năng lượng tái tạo)', how: 'Không làm', why: 'Pháp lý phức tạp, xa nhu cầu hộ.' },
    ],
  },
];

// layer: core | service | reward | none
export const FEATURES = [
  { name: 'Trang chủ mới: điện hôm qua, dự báo tiền tháng, ngân sách', layer: 'core', demo: 'Có', plan: 'Phát hành tháng 1 và 2' },
  { name: 'Thanh toán V1: ba chạm, QR, thẻ nội địa; trả xong có phiếu bốc thăm, điểm, thêm món theo dõi giá', layer: 'core', demo: 'Một phần (điểm trên hoá đơn)', plan: 'Phát hành tháng 2' },
  { name: 'AI giải thích tiền điện tăng giảm', layer: 'core', demo: 'Có trợ lý AI', plan: 'Tháng 2' },
  { name: 'Tiết kiệm có thưởng, xếp hạng phường', layer: 'core', demo: 'Có (xếp hạng theo mức nền)', plan: 'Pilot tháng 2, mở rộng tháng 3 và 4' },
  { name: 'E solar', layer: 'service', demo: 'Có (tích hợp trong app)', plan: 'Pilot bán tháng 2, thương mại tháng 4' },
  { name: 'Điện 24/7 và hồ sơ điện', layer: 'service', demo: 'Có (đặt thợ, app ePoint Thợ, hồ sơ điện)', plan: 'Pilot tháng 3' },
  { name: 'Săn deal điện máy', layer: 'service', demo: 'Có', plan: 'Beta tháng 4' },
  { name: 'Mời bạn nhận hoa hồng', layer: 'reward', demo: 'Có (điểm từ bạn bè)', plan: 'Tháng 3 và 4' },
  { name: 'Hạng thành viên', layer: 'reward', demo: 'Có', plan: 'Bản đơn giản tháng 5' },
  { name: 'Khách sạn giờ chót, vé máy bay', layer: 'service', demo: 'Có', plan: 'H2, thử có điều kiện', later: true },
  { name: 'Carbon Footprint', layer: 'core', demo: '', plan: 'Gộp thành một dòng CO₂', merge: true },
  { name: 'Green Challenge', layer: 'core', demo: 'Có thử thách', plan: 'Gộp vào thử thách tuần', merge: true },
  { name: 'Carbon Credit, Minigame', layer: 'none', demo: '', plan: 'Bỏ', stop: true },
  { name: 'Merchant App/Portal offline', layer: 'reward', demo: '', plan: 'H2', later: true },
];

export const LAYER_LABELS = { core: 'Lõi', service: 'Dịch vụ', reward: 'Vòng thưởng', none: '' };

export const METRICS = {
  columns: ['Chỉ số', 'Cách đo', 'Số nền tháng 1', 'Mục tiêu tháng 6'],
  rows: [
    ['Nhà hoạt động hằng tuần', 'Theo định nghĩa 4.1, trung bình 4 tuần', FILL, FILL],
    ['Nhà hoạt động trong tháng (định nghĩa cũ)', 'Cửa sổ 30 ngày', FILL, FILL],
    ['WAU/MAU', 'Người dùng tuần chia tháng', FILL, FILL],
    ['Nhà mới liên kết mỗi tuần', 'Đếm mã điện liên kết mới, theo nguồn', FILL, FILL],
    ['Kích hoạt 7 ngày', 'Nhà làm đủ ba bước trên nhà mới liên kết', FILL, FILL],
    ['Giữ chân tuần 4', 'Nhà còn hoạt động ở tuần 4 trên nhóm tuần liên kết', FILL, FILL],
    ['Giữ chân D30', 'Người dùng quay lại ngày 30', FILL, FILL],
    ['Hoá đơn online mỗi tháng', 'Hệ thống thanh toán', FILL, FILL],
    ['Lead solar thành hợp đồng', 'Hợp đồng ký trên lead đủ điều kiện', 'Chưa có', FILL],
    ['Đơn Điện 24/7 hoàn thành mỗi tháng', 'Đơn đóng có nghiệm thu', 'Chưa có', FILL],
    ['Chi phí mỗi nhà kích hoạt từ giới thiệu', 'Thưởng và hoa hồng trên nhà kích hoạt', 'Chưa có', FILL],
  ],
};

// likely: 2 = Trung bình, 3 = Cao. impact: 2 = Trung bình, 3 = Cao, 4 = Rất cao.
export const RISKS = [
  { short: 'Dữ liệu điện ngày gián đoạn', risk: 'Dữ liệu điện ngày từ EVN gián đoạn hoặc bị dừng (đã có lúc gián đoạn)', likely: 3, impact: 4, fix: 'Thoả thuận dữ liệu bằng văn bản; hiện trạng thái dữ liệu thiếu trên app; dịch vụ không phụ thuộc dữ liệu (thợ, deal) vẫn chạy', watch: 'Độ trễ và tỷ lệ phủ dữ liệu ngày' },
  { short: 'EVN CSKH làm tính năng tương tự', risk: 'EVN CSKH làm thêm các tính năng tương tự', likely: 3, impact: 3, fix: 'Đi vào chỗ EVN không làm: dịch vụ sau công tơ, hồ sơ điện, deal; mời EVN làm đối tác cung cấp thợ', watch: 'Tính năng mới của EVN CSKH mỗi quý' },
  { short: 'Sự cố thợ trong nhà khách', risk: 'Sự cố an toàn hoặc chất lượng thợ trong nhà khách', likely: 2, impact: 4, fix: 'Thợ xác minh; bảo hiểm trách nhiệm; nền tảng chịu bảo hành; quy trình xử lý sự cố', watch: 'Tỷ lệ bảo hành, khiếu nại' },
  { short: 'Gian lận giới thiệu, pháp lý hoa hồng', risk: 'Gian lận giới thiệu, điểm; rủi ro pháp lý của hoa hồng', likely: 2, impact: 3, fix: 'Một tầng; thưởng sau hành vi đủ điều kiện; trần thưởng; pháp chế duyệt', watch: 'Tỷ lệ gian lận, chi phí mỗi nhà kích hoạt' },
  { short: 'Nợ điểm vượt ngân sách', risk: 'Nợ điểm thưởng vượt ngân sách', likely: 2, impact: 2, fix: 'Điểm do đối tác tài trợ; hạn dùng; kiểm kê điểm cũ; đối soát tháng', watch: 'Chi phí thưởng mỗi nhà hoạt động' },
  { short: 'Dàn trải nguồn lực', risk: 'Dàn trải nguồn lực', likely: 3, impact: 3, fix: 'Phạm vi đã cắt; cổng làm tiếp hay dừng mỗi tháng', watch: 'Số hạng mục trễ hạn' },
  { short: 'Niềm tin thương hiệu', risk: 'Niềm tin thương hiệu (ICOM, PAYTECH; đánh giá "lừa đảo")', likely: 2, impact: 3, fix: 'Thống nhất pháp nhân hiển thị; kênh xác minh chính thức; trả lời đánh giá', watch: 'Điểm kho ứng dụng' },
  { short: 'Dữ liệu cá nhân trong hồ sơ điện', risk: 'Dữ liệu cá nhân trong hồ sơ điện (ảnh tủ điện, sơ đồ trong nhà)', likely: 2, impact: 3, fix: 'Chỉ chủ nhà xem toàn bộ; thợ đọc khi có đơn mở và mất quyền khi đóng đơn; chủ nhà tải về hoặc xoá được', watch: 'Yêu cầu xoá, sự cố dữ liệu' },
  { short: 'Hai vùng chưa có dữ liệu ngày', risk: 'Hai trên năm vùng chưa có dữ liệu ngày', likely: 3, impact: 2, fix: 'Dịch vụ mở cho mọi vùng', watch: 'Nhà hoạt động ở vùng EVNCPC, EVNNPC' },
];

export const LEVEL_LABELS = { 2: 'Trung bình', 3: 'Cao', 4: 'Rất cao' };

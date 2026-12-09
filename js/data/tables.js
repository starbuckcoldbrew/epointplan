// Dữ liệu các bảng dài: quyết định từ benchmark (2.4), danh mục tính năng (3.7),
// số nền và mục tiêu (4.3), rủi ro (8.1). Chữ "[cần điền]" được hiện thành nhãn vàng.

const FILL = '[cần điền]';

export const BOARD = [
  {
    key: 'do', title: 'Triển khai trong H1',
    cards: [
      { what: 'Dự báo tiền điện tháng, ngân sách, cảnh báo trên Trang chủ', who: 'myTNB', how: 'Triển khai', why: 'ePoint có dữ liệu điện theo ngày; ít ứng dụng làm tính năng này. Tính năng ngân sách của myTNB có hơn 2,6 triệu lượt đăng ký.' },
      { what: 'So sánh với hàng xóm, xếp hạng tiết kiệm theo phường', who: 'Opower, Taipower, KEPCO', how: 'Triển khai', why: 'Các nghiên cứu ghi nhận mức giảm 2% điện năng tiêu thụ, nhóm dùng nhiều giảm 6,3%. App demo đã có quy tắc xếp hạng theo mức nền.' },
      { what: 'Thưởng nhỏ, đều đặn', who: 'Octopus, Kurashi TEPCO', how: 'Triển khai', why: 'Điểm thưởng hàng tuần ở mức nhỏ; quà do đối tác tài trợ.' },
      { what: 'Đặt thợ giá cố định, thợ đã xác minh, nền tảng chịu bảo hành', who: 'Urban Company, Thợ Điện Máy XANH', how: 'Triển khai, thử ở một quận', why: 'EVN CSKH và các ví điện tử chưa có dịch vụ này. ePoint bổ sung hồ sơ điện của từng ngôi nhà.' },
      { what: 'Bán điện mặt trời, theo dõi sau lắp đặt', who: 'AGL, Octopus, myTNB (GSPARX)', how: 'Triển khai', why: 'E solar đã sẵn sàng; giá trị đơn cao; theo dõi sau lắp đặt giúp giữ chân khách hàng.' },
      { what: 'Theo dõi giá, báo ưu đãi', who: 'Keepa, Honey, Hopper', how: 'Triển khai cho điện máy', why: 'Tạo thêm lý do để người dùng mở app hàng tuần; ePoint nhận hoa hồng liên kết.' },
      { what: 'Một app, mở cho cả người chưa là khách hàng', who: 'SP (gom sạc xe vào app chính)', how: 'Triển khai', why: 'Người dùng ở vùng chưa có dữ liệu điện vẫn đặt thợ và săn ưu đãi được. Malaysia và Thái Lan tách nhiều app nên tệp khách hàng bị chia nhỏ.' },
      { what: 'Giới thiệu có thưởng sau hành vi đủ điều kiện', who: 'Octopus, EDF', how: 'Triển khai, thêm hoa hồng theo dịch vụ, chỉ một tầng', why: 'Đây là cơ chế tăng trưởng chính.' },
    ],
  },
  {
    key: 'try', title: 'Thử quy mô nhỏ, bản gọn hoặc gộp',
    cards: [
      { what: 'Gói chăm sóc nhà theo tháng', who: 'British Gas HomeCare, Kurashi TEPCO', how: 'Thử quy mô nhỏ cuối H1', why: 'Cần có trước dữ liệu tỷ lệ dùng quyền lợi từ các đơn lẻ (bài học của TEPCO).' },
      { what: 'Cửa hàng đổi điểm, đối tác bán hàng', who: 'CLP Domeo, 网上国网', how: 'Demo online và offline tháng 3 theo Master Roadmap', why: 'Merchant Loyalty mở mạng đối tác và nguồn thu từ merchant.' },
      { what: 'Dấu chân carbon, thử thách xanh', who: 'SP GreenUP, Electricity Maps', how: 'Hai tính năng riêng, demo tháng 5 theo Master Roadmap', why: 'Green Living tạo giá trị sử dụng và tương tác.' },
    ],
  },
  {
    key: 'later', title: 'Giai đoạn sau',
    cards: [
      { what: 'Giảm điện giờ cao điểm có trả tiền', who: 'Octopus, OhmConnect, AGL', how: 'Giai đoạn sau', why: 'Cần EVN chi trả cho phần điện giảm giờ cao điểm; OhmConnect đã đóng cửa.' },
    ],
  },
  {
    key: 'stop', title: 'Không triển khai',
    cards: [
      { what: 'Giá điện linh hoạt, nhà máy điện ảo', who: 'Octopus Agile, AGL VPP, Tibber', how: 'Không triển khai', why: 'Chưa có cơ chế thị trường điện cho hộ gia đình.' },
      { what: 'Bán thiết bị đo, phần cứng', who: 'Sense, Tibber Pulse', how: 'Không triển khai', why: 'Sense ngừng bán thiết bị đo từ 31/12/2025.' },
      { what: 'Tín chỉ carbon', who: 'Chưa app nào trong nhóm tham chiếu làm (SP chỉ bán chứng chỉ năng lượng tái tạo)', how: 'Không triển khai', why: 'Pháp lý phức tạp, xa nhu cầu của hộ gia đình.' },
    ],
  },
];

// layer: nhóm trong Master Roadmap (energy | ai | service | shop | benefit | green | none)
export const FEATURES = [
  { name: 'Trang chủ mới: điện hôm qua, dự báo tiền điện tháng, ngân sách', layer: 'energy', demo: 'Có', plan: 'App V2: demo tháng 1, triển khai tháng 2' },
  { name: 'Thanh toán V1: ba thao tác, QR, thẻ nội địa; thanh toán xong nhận điểm, túi quà, thêm ô theo dõi giá', layer: 'energy', demo: 'Một phần (điểm trên hoá đơn)', plan: 'Triển khai tháng 2 cùng App V2' },
  { name: 'AI tư vấn, chăm sóc khách hàng, giải thích tiền điện', layer: 'ai', demo: 'Có trợ lý AI', plan: 'Demo tháng 1, AI MVP tháng 2' },
  { name: 'Tiết kiệm có thưởng, xếp hạng phường', layer: 'benefit', demo: 'Có (xếp hạng theo mức nền)', plan: 'Giả thuyết thử nghiệm sau App V2; không có mốc riêng trong Master Roadmap', trial: true },
  { name: 'Grab thợ điện (Điện 24/7) và hồ sơ điện', layer: 'service', demo: 'Có (đặt thợ, app ePoint Thợ, hồ sơ điện)', plan: 'Demo tháng 2, mô hình tháng 3, pilot tháng 4' },
  { name: 'Smart Deal Hunter: điện máy, khách sạn, vé máy bay', layer: 'shop', demo: 'Có', plan: 'Demo tháng 3 cả ba mảng, mô hình tháng 4, MVP tháng 5 với điện máy trước' },
  { name: 'E solar', layer: 'service', demo: 'Có (tích hợp trong app)', plan: 'Demo tháng 12, mô hình tháng 1, pilot tháng 2' },
  { name: 'Bảo hiểm điện, cháy nổ, nhà ở', layer: 'shop', demo: 'Có (chợ bảo hiểm)', plan: 'Demo tháng 6; khách tự tìm hiểu trong mục Dịch vụ, không gắn vào luồng thanh toán' },
  { name: 'Home Care: vệ sinh điều hoà, máy giặt, bảo dưỡng', layer: 'service', demo: '', plan: 'Demo tháng 5' },
  { name: 'EV Charging: tìm, thuê, lắp trạm sạc tại nhà', layer: 'service', demo: '', plan: 'Demo tháng 6' },
  { name: 'Tích, đổi điểm online và offline', layer: 'shop', demo: 'Có (điểm, túi quà)', plan: 'Demo tháng 3, mô hình tháng 4, MVP tháng 5' },
  { name: 'Merchant App, Portal và Dashboard', layer: 'shop', demo: '', plan: 'Demo tháng 3, beta tháng 4' },
  { name: 'Mời bạn nhận hoa hồng (Referral)', layer: 'benefit', demo: 'Có (điểm từ bạn bè)', plan: 'Demo tháng 4, triển khai tháng 5' },
  { name: 'Hạng thành viên', layer: 'benefit', demo: 'Có', plan: 'Demo tháng 4, triển khai tháng 5' },
    { name: 'Carbon Footprint (dấu chân carbon)', layer: 'green', demo: '', plan: 'Demo tháng 5, MVP tháng 6' },
  { name: 'Green Challenge (thử thách xanh)', layer: 'green', demo: 'Có thử thách', plan: 'Demo tháng 5, pilot tháng 6' },
  { name: 'Minigame', layer: 'benefit', demo: '', plan: 'Demo tháng 6' },
  { name: 'Tín chỉ carbon', layer: 'none', demo: '', plan: 'Không có trong Master Roadmap', stop: true },
];

export const LAYER_LABELS = {
  energy: 'Smart Energy', ai: 'AI Assistant', service: 'Energy Services', shop: 'Loyalty & Shopping',
  benefit: 'Member Benefits', green: 'Green Living', none: '',
};

// Cột 0 và tiêu đề cột 2, 3 ghép thành khoá tra số giả định (assumptions.js): đổi chữ ở đây thì đổi cả khoá bên đó.
export const METRICS = {
  columns: ['Chỉ số', 'Cách đo', 'Số nền tháng 1', 'Mục tiêu tháng 6'],
  rows: [
    ['Monthly Energy-Active Users', 'North Star ứng viên: hành động có giá trị về năng lượng trong 30 ngày', FILL, FILL],
    ['Hộ gia đình hoạt động hàng tuần (WAH)', 'Thử nghiệm, theo định nghĩa 4.1, trung bình 4 tuần', FILL, FILL],
    ['WAH trên Monthly Energy-Active Users', 'Tỷ lệ người dùng tháng đã thành thói quen tuần', FILL, FILL],
    ['Nhà mới liên kết mỗi tuần', 'Số mã điện liên kết mới, tách theo nguồn', FILL, FILL],
    ['Kích hoạt 7 ngày', 'Số hộ làm đủ ba bước trên số hộ mới liên kết', FILL, FILL],
    ['Giữ chân tuần 4', 'Số hộ còn hoạt động ở tuần 4, theo nhóm tuần liên kết', FILL, FILL],
    ['Giữ chân D30', 'Tỷ lệ người dùng quay lại vào ngày 30', FILL, FILL],
    ['Online Paid Bills mỗi tháng', 'Số hoá đơn thanh toán online, từ hệ thống thanh toán', FILL, FILL],
    ['Doanh thu, contribution margin từng dịch vụ', 'Báo cáo lãi lỗ theo dịch vụ (phần VI)', 'Chưa có', FILL],
    ['Lead solar thành hợp đồng', 'Số hợp đồng ký trên số khách hàng tiềm năng (lead) đủ điều kiện', 'Chưa có', FILL],
    ['Đơn Điện 24/7 hoàn thành mỗi tháng', 'Đơn đã đóng và được nghiệm thu', 'Chưa có', FILL],
    ['Chi phí mỗi nhà kích hoạt từ giới thiệu', 'Tổng thưởng và hoa hồng chia cho số hộ kích hoạt', 'Chưa có', FILL],
  ],
};

// likely: 2 = Trung bình, 3 = Cao. impact: 2 = Trung bình, 3 = Cao, 4 = Rất cao.
export const RISKS = [
  { short: 'Dữ liệu điện theo ngày gián đoạn', risk: 'Dữ liệu điện theo ngày từ EVN bị gián đoạn hoặc dừng cung cấp (đã từng gián đoạn)', likely: 3, impact: 4, fix: 'Có thoả thuận dữ liệu bằng văn bản; app hiển thị rõ khi thiếu dữ liệu; các dịch vụ không phụ thuộc dữ liệu (đặt thợ, săn ưu đãi) vẫn hoạt động', watch: 'Độ trễ và tỷ lệ phủ của dữ liệu theo ngày' },
  { short: 'EVN CSKH làm tính năng tương tự', risk: 'Ứng dụng EVN CSKH bổ sung các tính năng tương tự', likely: 3, impact: 3, fix: 'Tập trung vào mảng EVN không làm: dịch vụ sau công tơ, hồ sơ điện, săn ưu đãi; mời EVN làm đối tác cung cấp thợ', watch: 'Tính năng mới của EVN CSKH mỗi quý' },
  { short: 'Sự cố khi thợ làm tại nhà khách hàng', risk: 'Sự cố an toàn hoặc chất lượng khi thợ làm việc tại nhà khách hàng', likely: 2, impact: 4, fix: 'Thợ đã xác minh; bảo hiểm trách nhiệm; nền tảng chịu bảo hành; quy trình xử lý sự cố', watch: 'Tỷ lệ bảo hành, khiếu nại' },
  { short: 'Gian lận giới thiệu, pháp lý hoa hồng', risk: 'Gian lận khi giới thiệu và tích điểm; rủi ro pháp lý của cơ chế hoa hồng', likely: 2, impact: 3, fix: 'Chỉ một tầng giới thiệu; thưởng sau hành vi đủ điều kiện; có trần thưởng; bộ phận pháp chế duyệt', watch: 'Tỷ lệ gian lận, chi phí mỗi hộ kích hoạt' },
  { short: 'Nợ điểm vượt ngân sách', risk: 'Nợ điểm thưởng vượt ngân sách', likely: 2, impact: 2, fix: 'Điểm do đối tác tài trợ; điểm có hạn dùng; kiểm kê điểm cũ; đối soát hàng tháng', watch: 'Chi phí thưởng trên mỗi hộ gia đình hoạt động' },
  { short: 'Dàn trải nguồn lực', risk: 'Dàn trải nguồn lực', likely: 3, impact: 3, fix: 'Phạm vi đã thu gọn; mỗi tháng có mốc quyết định tiếp tục hay dừng', watch: 'Số hạng mục trễ hạn' },
  { short: 'Niềm tin thương hiệu', risk: 'Niềm tin vào thương hiệu (pháp nhân hiển thị lẫn giữa ICOM và PAYTECH; có đánh giá "lừa đảo")', likely: 2, impact: 3, fix: 'Thống nhất pháp nhân hiển thị; có kênh xác minh chính thức; phản hồi các đánh giá', watch: 'Điểm đánh giá trên kho ứng dụng' },
  { short: 'Dữ liệu cá nhân trong hồ sơ điện', risk: 'Dữ liệu cá nhân trong hồ sơ điện (ảnh tủ điện, sơ đồ trong nhà)', likely: 2, impact: 3, fix: 'Chỉ chủ nhà xem được toàn bộ; thợ chỉ đọc khi có đơn đang mở và mất quyền khi đơn đóng; chủ nhà có thể tải về hoặc xoá', watch: 'Yêu cầu xoá, sự cố dữ liệu' },
  { short: 'Hai vùng chưa có dữ liệu theo ngày', risk: 'Hai trên năm vùng chưa có dữ liệu điện theo ngày', likely: 3, impact: 2, fix: 'Mở các dịch vụ cho mọi vùng', watch: 'Số hộ gia đình hoạt động ở vùng EVNCPC, EVNNPC' },
];

export const LEVEL_LABELS = { 2: 'Trung bình', 3: 'Cao', 4: 'Rất cao' };

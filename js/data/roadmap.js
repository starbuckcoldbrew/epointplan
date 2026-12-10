// Roadmap mục 5.1: xếp theo sáu tính năng chính (góp ý 10/12/2026); mốc lấy từ Master Roadmap tháng 12/2026 đến 6/2027
// (docs/source/17-master-roadmap-t12-2026-t06-2027.md). Ô có ghi chú "Đề xuất" chưa có trong Master Roadmap.
// Ba loại ô theo bảng gốc; loại của từng ô đoán theo chữ vì bản chia sẻ mất màu.

export const MONTHS = ['T12/26', 'T01/27', 'T02/27', 'T03/27', 'T04/27', 'T05/27', 'T06/27'];
export const HOT_FROM = 4; // T04 đến T06 là mùa nóng (chỉ số trong MONTHS)

// Hai lớp roadmap (mục 5.1): ô demo và nghiên cứu là cam kết bàn giao thiết kế; ô triển khai là việc của các đội.
export const LAYERS = [
  { key: 'design', label: 'Lớp 1 · Product & Business Design, cam kết bàn giao' },
  { key: 'exec', label: 'Lớp 2 · Execution & Commercial, các đội triển khai' },
];

export const KINDS = {
  demo: { glyph: '●', label: 'Demo UI/UX và tính năng', layer: 'design' },
  research: { glyph: '◆', label: 'Nghiên cứu, mô hình và định hướng', layer: 'design' },
  deploy: { glyph: '○', label: 'Optional, phối hợp triển khai', layer: 'exec' },
};

// Mỗi hạng mục: cells là đối tượng { chỉ số tháng: [loại, câu việc, ghi chú?] }.
const PROPOSED = 'Đề xuất, chưa có trong Master Roadmap.';

export const GROUPS = [
  {
    code: '00',
    name: 'Strategy, định hướng chung',
    items: [
      { name: 'Chiến lược và Roadmap', cells: {
        0: ['research', 'Thống nhất mục tiêu, North Star Metric và timeline H1'],
        6: ['research', 'Định hướng H2'],
      } },
    ],
  },
  {
    code: '01',
    name: 'Áp mái, điện mặt trời',
    items: [
      { name: 'E solar', cells: {
        0: ['demo', 'Demo Solar'],
        1: ['research', 'Mô hình kinh doanh, pricing, sales kit và tools'],
        2: ['deploy', 'Pilot kinh doanh'],
      } },
    ],
  },
  {
    code: '02',
    name: 'Điện 24/7, thợ điện tận nhà',
    items: [
      { name: 'Điện 24/7', cells: {
        2: ['demo', 'Demo đặt dịch vụ theo lần và thuê bao tháng'],
        3: ['research', 'Mô hình kinh doanh, pricing, sales kit và tools'],
        4: ['deploy', 'Pilot dịch vụ'],
      } },
    ],
  },
  {
    code: '03',
    name: 'Đồng hành cùng EVN: tiết kiệm điện, điều chỉnh phụ tải',
    items: [
      { name: 'Chương trình cùng EVN', cells: {
        2: ['research', 'Thống nhất với EVN chương trình tiết kiệm điện và điều chỉnh phụ tải', PROPOSED],
        3: ['demo', 'Demo nhắc tiết kiệm điện và giảm dùng điện giờ cao điểm', PROPOSED],
        4: ['deploy', 'Chạy chương trình mùa nóng', PROPOSED],
      } },
    ],
  },
  {
    code: '04',
    name: 'Thanh toán điện toàn trình',
    items: [
      { name: 'App V2', cells: {
        1: ['demo', 'Demo UI/UX, tính năng điện cốt lõi, tối ưu thanh toán điện và tiện ích cơ bản'],
        2: ['deploy', 'Triển khai App V2'],
      } },
    ],
  },
  {
    code: '05',
    name: 'Tích đổi điểm',
    items: [
      { name: 'Loyalty', cells: {
        3: ['demo', 'Demo tích, đổi điểm online và offline'],
        4: ['research', 'Mô hình kinh doanh, cơ chế điểm, pricing và chính sách merchant'],
        5: ['deploy', 'Triển khai MVP'],
      } },
      { name: 'Merchant App và Dashboard', cells: {
        3: ['demo', 'Demo Merchant App, Portal và Dashboard'],
        4: ['deploy', 'Triển khai beta'],
      } },
      { name: 'Referral', cells: {
        4: ['demo', 'Demo Referral và chính sách thưởng'],
        5: ['deploy', 'Triển khai Referral'],
      } },
      { name: 'Hạng thành viên', cells: {
        4: ['demo', 'Demo và chính sách phân hạng, quyền lợi'],
        5: ['deploy', 'Triển khai Membership'],
      } },
    ],
  },
  {
    code: '06',
    name: 'Sống xanh',
    items: [
      { name: 'Carbon Footprint', cells: {
        5: ['demo', 'Demo Carbon Footprint'],
        6: ['deploy', 'Triển khai MVP'],
      } },
      { name: 'Green Challenge', cells: {
        5: ['demo', 'Demo Green Challenge và cơ chế thưởng'],
        6: ['deploy', 'Pilot chương trình'],
      } },
    ],
  },
  {
    code: '07',
    name: 'AI chăm sóc khách hàng và bán hàng',
    items: [
      { name: 'AI CSKH và bán hàng', cells: {
        1: ['demo', 'Demo AI tư vấn, chăm sóc khách hàng, gợi ý dịch vụ và ưu đãi phù hợp'],
        2: ['deploy', 'Triển khai AI MVP'],
        3: ['research', 'A/B test: khách tự tìm tính năng hay AI hỗ trợ toàn trình', PROPOSED],
      } },
    ],
  },
  {
    code: '08',
    name: 'Dữ liệu hộ gia đình, báo cáo và tracking',
    items: [
      { name: 'Thu thập dữ liệu hộ gia đình', cells: {
        1: ['research', 'Kế hoạch thu dữ liệu: chiến dịch qua các TCT EVN, nhãn hàng tặng quà', PROPOSED],
        3: ['deploy', 'Chạy chiến dịch với các TCT EVN và nhãn hàng', PROPOSED],
        4: ['deploy', 'Thợ Điện 24/7 ghi thông tin khi tới nhà', PROPOSED],
      } },
      { name: 'Customer Journey Tracking', cells: {
        1: ['research', 'Tracking Plan'],
        2: ['demo', 'Demo hệ thống tracking tổng thể'],
        3: ['deploy', 'Triển khai tracking'],
      } },
      { name: 'Dashboard quản trị', cells: {
        1: ['demo', 'Demo Dashboard quản trị realtime'],
        2: ['deploy', 'Triển khai Dashboard'],
      } },
      { name: 'Dashboard phòng ban', cells: {
        2: ['demo', 'Demo Dashboard Marketing, Sales và Vận hành'],
        3: ['deploy', 'Triển khai Dashboard'],
      } },
    ],
  },
  {
    code: '09',
    name: 'Hạng mục khác trong Master Roadmap',
    items: [
      { name: 'Home Care, chăm sóc thiết bị gia đình', cells: {
        5: ['demo', 'Demo đặt dịch vụ vệ sinh điều hoà, máy giặt và bảo dưỡng thiết bị'],
      } },
      { name: 'EV Charging Services, dịch vụ trạm sạc', cells: {
        6: ['demo', 'Demo tìm trạm sạc gần đây, cho thuê trạm sạc, lắp đặt trạm sạc tại nhà'],
      } },
      { name: 'Smart Deal Hunter, săn deal tự động', cells: {
        3: ['demo', 'Demo theo dõi giá, săn deal tự động và thông báo ưu đãi điện máy, khách sạn, vé máy bay'],
        4: ['research', 'Nghiên cứu mô hình kinh doanh và hợp tác đối tác'],
        5: ['deploy', 'Triển khai MVP'],
      } },
      { name: 'Insurance, bảo hiểm', cells: {
        6: ['demo', 'Demo tư vấn và mua bảo hiểm điện, cháy nổ, nhà ở'],
      } },
      { name: 'Minigame', cells: {
        6: ['demo', 'Demo minigame và cơ chế tương tác'],
      } },
      { name: 'Website V2', cells: {
        3: ['demo', 'Demo Website V2'],
      } },
    ],
  },
];

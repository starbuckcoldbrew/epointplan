// Danh bạ app tham khảo: icon (img/apps/<id>.webp, lấy từ App Store) và nước chính app hoạt động (img/flags/<cc>.svg, gói flag-icons).
// icon: false nghĩa là app không có trên App Store, trang vẽ ô chữ cái thay icon.

export const COUNTRIES = {
  sg: 'Singapore', gb: 'Anh', no: 'Na Uy', hk: 'Hong Kong', my: 'Malaysia', au: 'Australia',
  jp: 'Nhật Bản', us: 'Mỹ', dk: 'Đan Mạch', kr: 'Hàn Quốc', tw: 'Đài Loan', id: 'Indonesia',
  cn: 'Trung Quốc', vn: 'Việt Nam', in: 'Ấn Độ', th: 'Thái Lan', nl: 'Hà Lan', de: 'Đức',
};

export const APP_INDEX = {
  sp: { name: 'SP', cc: 'sg' },
  octopus: { name: 'Octopus', cc: 'gb' },
  tibber: { name: 'Tibber', cc: 'no' },
  clp: { name: 'CLP', cc: 'hk' },
  mytnb: { name: 'myTNB', cc: 'my' },
  agl: { name: 'AGL', cc: 'au' },
  edf: { name: 'EDF', cc: 'gb' },
  powershop: { name: 'Powershop', cc: 'au' },
  tepco: { name: 'Kurashi TEPCO', cc: 'jp', icon: false },
  sense: { name: 'Sense', cc: 'us' },
  emaps: { name: 'Electricity Maps', cc: 'dk' },
  ohm: { name: 'OhmConnect', cc: 'us', icon: false },
  britishgas: { name: 'British Gas HomeCare', cc: 'gb' },
  opower: { name: 'Opower', cc: 'us', icon: false },
  taipower: { name: 'Taipower', cc: 'tw' },
  kepco: { name: 'KEPCO', cc: 'kr' },
  grab: { name: 'Grab', cc: 'sg' },
  gojek: { name: 'Gojek', cc: 'id' },
  meituan: { name: 'Meituan', cc: 'cn' },
  alipay: { name: 'Alipay', cc: 'cn' },
  momo: { name: 'MoMo', cc: 'vn' },
  zalo: { name: 'Zalo mini app', cc: 'vn' },
  urban: { name: 'Urban Company', cc: 'in' },
  btaskee: { name: 'bTaskee', cc: 'vn' },
  jupviec: { name: 'JupViec', cc: 'vn' },
  dmx: { name: 'Thợ Điện Máy XANH', cc: 'vn' },
  keepa: { name: 'Keepa', cc: 'de' },
  camel: { name: 'CamelCamelCamel', cc: 'us', icon: false },
  honey: { name: 'Honey', cc: 'us' },
  hopper: { name: 'Hopper', cc: 'us' },
  agoda: { name: 'Agoda', cc: 'sg' },
  traveloka: { name: 'Traveloka', cc: 'id' },
  booking: { name: 'Booking', cc: 'nl' },
};

// Tên viết trong chữ (cột "ai đã làm") trỏ về id trong danh bạ.
export const APP_ALIASES = [
  ['British Gas HomeCare', 'britishgas'], ['Kurashi TEPCO', 'tepco'], ['Thợ Điện Máy XANH', 'dmx'],
  ['Urban Company', 'urban'], ['Electricity Maps', 'emaps'], ['OhmConnect', 'ohm'], ['myTNB', 'mytnb'],
  ['Octopus', 'octopus'], ['Opower', 'opower'], ['Taipower', 'taipower'], ['KEPCO', 'kepco'],
  ['AGL', 'agl'], ['EDF', 'edf'], ['Keepa', 'keepa'], ['Honey', 'honey'], ['Hopper', 'hopper'],
  ['CLP', 'clp'], ['SP', 'sp'], ['Tibber', 'tibber'], ['Powershop', 'powershop'], ['Sense', 'sense'],
];

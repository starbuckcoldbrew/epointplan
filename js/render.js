// Dựng các bảng và hình lấy từ js/data. Chỉ dùng createElement và textContent, không dùng innerHTML.

import { APPS, APP_GROUPS, CAPABILITIES, HIGHLIGHT_COLUMNS } from './data/matrix.js';
import { MONTHS, HOT_FROM, KINDS, LAYERS, GROUPS } from './data/roadmap.js';
import { BOARD, FEATURES, LAYER_LABELS, METRICS, RISKS, LEVEL_LABELS } from './data/tables.js';
import { APP_INDEX } from './data/apps.js';
import { appIcon, flag, iconsFor, renderAppCards } from './apps.js';
import { renderMatrixList, renderRoadmapList } from './compact.js';

const FILL_TEXT = '[cần điền]';
const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Tạo phần tử với class, thuộc tính và con (chuỗi thành text node).
 * @param {string} tag
 * @param {Record<string, string>} [attrs]
 * @param {Array<Node|string|null|undefined>} [children]
 * @returns {HTMLElement}
 */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'class') node.className = value;
    else node.setAttribute(key, value);
  });
  children.forEach((child) => {
    if (child === null || child === undefined) return;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  });
  return node;
}

/**
 * Ghép chữ vào phần tử, đổi mỗi "[cần điền]" thành nhãn vàng.
 * @param {HTMLElement} parent
 * @param {string} text
 * @returns {HTMLElement}
 */
function rich(parent, text) {
  const parts = String(text).split(FILL_TEXT);
  parts.forEach((part, i) => {
    if (part) parent.append(document.createTextNode(part));
    if (i < parts.length - 1) parent.append(el('span', { class: 'fill' }, [FILL_TEXT]));
  });
  return parent;
}

function svg(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
  return node;
}

/* Ma trận năng lực */
function renderMatrix(host) {
  const MARK = { B: ['●', 'mk mk--yes', 'đã ghi nhận'], Y: ['○', 'mk mk--eco', 'lịch sử hoặc hệ sinh thái liên quan'] };
  const headRow = el('tr', {}, [el('th', { scope: 'col' }, ['Ứng dụng, quy mô tham chiếu'])]);
  CAPABILITIES.forEach((cap) => headRow.append(el('th', { scope: 'col' }, [cap])));

  const body = el('tbody');
  APPS.forEach((app) => {
    const info = APP_INDEX[app.id];
    const head = el('th', { scope: 'row' }, [
      el('div', { class: 'mx-app' }, [
        appIcon(app.id, 'sm'),
        el('div', {}, [
          el('b', {}, [app.name, info ? flag(info.cc) : null]),
          el('span', {}, [`${app.where}. ${app.scale}`]),
        ]),
      ]),
    ]);
    const row = el('tr', {}, [head]);
    [...app.marks].forEach((code, col) => {
      const mark = MARK[code];
      const cell = el('td', { 'data-col': String(col) });
      if (mark) {
        cell.setAttribute('data-tip', `${app.name}, ${CAPABILITIES[col]}: ${mark[2]}`);
        cell.append(el('span', { class: mark[1], 'aria-hidden': 'true' }, [mark[0]]), el('span', { class: 'visually-hidden' }, [mark[2]]));
      }
      row.append(cell);
    });
    body.append(row);
  });

  const countRow = el('tr', {}, [el('th', { scope: 'row' }, ['Số app có ●'])]);
  CAPABILITIES.forEach((cap, col) => {
    const yes = APPS.filter((app) => app.marks[col] === 'B').length;
    const eco = APPS.filter((app) => app.marks[col] === 'Y').length;
    const cell = el('td', { 'data-col': String(col), 'data-tip': `${cap}: ${yes} app đã ghi nhận, ${eco} app lịch sử hoặc hệ sinh thái` }, [String(yes)]);
    if (HIGHLIGHT_COLUMNS.includes(col)) cell.classList.add('col-hi');
    const bar = el('span', { class: 'count-bar', 'aria-hidden': 'true' });
    bar.style.height = `${Math.max(2, yes * 3)}px`;
    cell.append(bar);
    countRow.append(cell);
  });

  const table = el('table', { class: 'matrix' }, [
    el('caption', { class: 'visually-hidden' }, ['Ma trận 12 nền tảng và 11 nhóm năng lực']),
    el('thead', {}, [headRow]),
    body,
    el('tfoot', {}, [countRow]),
  ]);
  table.addEventListener('pointerover', (event) => {
    const cell = event.target instanceof Element ? event.target.closest('[data-col]') : null;
    table.querySelectorAll('.is-col').forEach((node) => node.classList.remove('is-col'));
    if (!cell) return;
    table.querySelectorAll(`[data-col="${cell.getAttribute('data-col')}"]`).forEach((node) => node.classList.add('is-col'));
  });
  table.addEventListener('pointerleave', () => table.querySelectorAll('.is-col').forEach((node) => node.classList.remove('is-col')));
  host.append(el('div', { class: 'matrix-wrap', tabindex: '0', role: 'region', 'aria-label': 'Ma trận năng lực, cuộn ngang' }, [table]));
  renderMatrixList(host);
}

/* Bảng quyết định từ benchmark */
function renderBoard(host) {
  const board = el('div', { class: 'board' });
  BOARD.forEach((col) => {
    const list = el('div', { class: 'board-list' });
    col.cards.forEach((card) => {
      list.append(el('article', { class: 'bcard' }, [
        el('b', {}, [card.what]),
        el('span', { class: 'who' }, [iconsFor(card.who), el('span', {}, [card.who])]),
        el('span', { class: 'how' }, [card.how]),
        el('div', {}, [card.why]),
      ]));
    });
    board.append(el('section', { class: `board-col board-col--${col.key}`, 'aria-label': col.title }, [
      el('h4', {}, [col.title, el('span', {}, [String(col.cards.length)])]),
      list,
    ]));
  });
  host.append(board);
}

/* Bảng chung */
function renderTable(host, columns, rows, className = 't') {
  const head = el('tr', {}, columns.map((label) => el('th', { scope: 'col' }, [label])));
  const body = el('tbody', {}, rows.map((cells) => el('tr', {}, cells.map((cell) => {
    if (cell instanceof Node) return el('td', {}, [cell]);
    return rich(el('td'), cell);
  }))));
  host.append(el('div', { class: 'table-wrap' }, [el('table', { class: className }, [el('thead', {}, [head]), body])]));
}

function chip(text, kind) {
  return el('span', { class: `chip chip--${kind}` }, [text]);
}

function renderFeatures(host) {
  const rows = FEATURES.map((f) => {
    let plan = f.plan;
    if (f.stop) plan = chip(f.plan, 'stop');
    else if (f.merge) plan = el('span', {}, [chip('Gộp', 'merge'), ` ${f.plan}`]);
    else if (f.later) plan = el('span', {}, [chip('Để sau', 'later'), ` ${f.plan}`]);
    else if (f.trial) plan = el('span', {}, [chip('Thử nghiệm', 'merge'), ` ${f.plan}`]);
    const layer = LAYER_LABELS[f.layer] ? chip(LAYER_LABELS[f.layer], f.layer) : '';
    return [f.name, layer, f.demo || 'Chưa', plan];
  });
  renderTable(host, ['Tính năng', 'Nhóm', 'Có trong demo', 'Mốc H1'], rows, 't t--compact');
}

function renderMetrics(host) {
  renderTable(host, METRICS.columns, METRICS.rows, 't t--compact');
}

/* Master Roadmap: mảng, hạng mục, ba loại ô */
function roadmapCell(cell, monthIndex) {
  const td = el('td', { class: monthIndex >= HOT_FROM ? 'rm-cell is-hot' : 'rm-cell' });
  if (!cell) return td;
  const [kind, text, note] = cell;
  const meta = KINDS[kind];
  const tip = `${meta.label}, ${MONTHS[monthIndex]}: ${text}${note ? `. ${note}` : ''}`;
  td.append(el('div', { class: `rm-item rm-k--${kind}`, 'data-tip': tip }, [
    el('span', { class: 'rm-g', 'aria-hidden': 'true' }, [meta.glyph]),
    el('span', {}, [
      el('span', { class: 'visually-hidden' }, [`${meta.label}: `]),
      text,
      note ? el('small', { class: 'rm-note' }, [note]) : null,
    ]),
  ]));
  return td;
}

function renderRoadmap(host) {
  const table = el('table', { class: 'roadmap' });
  const colgroup = el('colgroup', {}, [el('col', { class: 'rm-col-track' })]);
  MONTHS.forEach(() => colgroup.append(el('col')));
  const band = el('tr', { class: 'rm-bandrow' }, [
    el('td', { colspan: String(HOT_FROM + 1), class: 'rm-band-pad' }),
    el('td', { colspan: String(MONTHS.length - HOT_FROM), class: 'rm-band' }, ['Mùa nóng']),
  ]);
  const head = el('tr', {}, [el('th', { scope: 'col', class: 'rm-h' }, ['Hạng mục'])]);
  MONTHS.forEach((month, i) => {
    const th = el('th', { scope: 'col', class: 'rm-h' }, [month]);
    if (i === 0) th.classList.add('is-now');
    if (i >= HOT_FROM) th.classList.add('is-hot');
    head.append(th);
  });
  const body = el('tbody');
  GROUPS.forEach((group) => {
    body.append(el('tr', { class: 'rm-grouprow' }, [
      el('th', { scope: 'colgroup', colspan: String(MONTHS.length + 1), class: 'rm-group' }, [
        el('span', { class: 'rm-group-label' }, [el('span', { class: 'rm-code' }, [group.code]), group.name]),
      ]),
    ]));
    group.items.forEach((item) => {
      const row = el('tr', {}, [el('th', { scope: 'row', class: 'rm-track' }, [item.name])]);
      MONTHS.forEach((_, i) => row.append(roadmapCell(item.cells[i], i)));
      body.append(row);
    });
  });
  table.append(el('caption', { class: 'visually-hidden' }, ['Master Roadmap tháng 12/2026 đến 6/2027 theo mảng, hạng mục và tháng']), colgroup, el('thead', {}, [band, head]), body);
  host.append(el('div', { class: 'roadmap-wrap', tabindex: '0', role: 'region', 'aria-label': 'Roadmap, cuộn ngang' }, [table]));
  renderRoadmapList(host);
  const legend = el('div', { class: 'rm-legend rm-legend--layers', role: 'list', 'aria-label': 'Chú giải' });
  LAYERS.forEach((layer) => {
    const items = Object.entries(KINDS).filter(([, meta]) => meta.layer === layer.key);
    legend.append(el('div', { class: `rm-layer rm-layer--${layer.key}`, role: 'listitem' }, [
      el('b', {}, [layer.label]),
      el('ul', {}, items.map(([kind, meta]) => el('li', {}, [
        el('span', { class: `rm-swatch rm-k--${kind}`, 'aria-hidden': 'true' }, [meta.glyph]), meta.label,
      ]))),
    ]));
  });
  host.append(legend);
}

/* Rủi ro */
function renderRiskMap(host) {
  const map = el('div', { class: 'risk-map', role: 'group', 'aria-label': 'Bản đồ rủi ro theo khả năng và ảnh hưởng' });
  map.append(el('div', { class: 'risk-axis' }, ['Khả năng ↓ / Ảnh hưởng →']));
  [2, 3, 4].forEach((impact) => map.append(el('div', { class: 'risk-axis risk-axis--x' }, [LEVEL_LABELS[impact]])));
  [3, 2].forEach((likely) => {
    map.append(el('div', { class: 'risk-axis' }, [LEVEL_LABELS[likely]]));
    [2, 3, 4].forEach((impact) => {
      const cell = el('div', { class: 'risk-cell', 'data-sev': String(likely + impact - 2) });
      RISKS.forEach((risk, i) => {
        if (risk.likely !== likely || risk.impact !== impact) return;
        cell.append(el('span', { class: 'risk-dot', tabindex: '0', 'data-tip': `${i + 1}. ${risk.short}`, 'aria-label': `Rủi ro ${i + 1}: ${risk.short}` }, [String(i + 1)]));
      });
      map.append(cell);
    });
  });
  host.append(map);
}

function renderRisks(host) {
  const rows = RISKS.map((r, i) => [
    el('span', {}, [el('span', { class: 'risk-no' }, [String(i + 1)]), ` ${r.risk}`]),
    LEVEL_LABELS[r.likely], LEVEL_LABELS[r.impact], r.fix, r.watch,
  ]);
  renderTable(host, ['Rủi ro', 'Khả năng', 'Ảnh hưởng', 'Cách giảm', 'Theo dõi bằng'], rows, 't t--compact');
}

/* Vòng lặp: vòng tròn có mũi tên giữa các bước */
function renderRing(host, index) {
  const steps = Number(host.dataset.steps) || 4;
  const size = 160;
  const center = size / 2;
  const radius = 58;
  const gap = 19;
  const point = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return [center + radius * Math.cos(rad), center + radius * Math.sin(rad)];
  };
  const root = svg('svg', { viewBox: `0 0 ${size} ${size}`, class: 'ring', role: 'img', 'aria-label': `Vòng lặp ${steps} bước` });
  const markerId = `ring-arrow-${index}`;
  const marker = svg('marker', { id: markerId, viewBox: '0 0 8 8', refX: 6, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
  marker.append(svg('path', { d: 'M0,0 L8,4 L0,8 Z', class: 'arrowhead' }));
  const defs = svg('defs');
  defs.append(marker);
  root.append(defs, svg('circle', { class: 'track', cx: center, cy: center, r: radius }));
  const step = 360 / steps;
  for (let i = 0; i < steps; i += 1) {
    const from = point(-90 + i * step + gap);
    const to = point(-90 + (i + 1) * step - gap);
    const large = step - 2 * gap > 180 ? 1 : 0;
    root.append(svg('path', { class: 'arc', d: `M${from[0].toFixed(1)},${from[1].toFixed(1)} A${radius},${radius} 0 ${large} 1 ${to[0].toFixed(1)},${to[1].toFixed(1)}`, 'marker-end': `url(#${markerId})` }));
  }
  for (let i = 0; i < steps; i += 1) {
    const [x, y] = point(-90 + i * step);
    root.append(svg('circle', { class: 'node', cx: x.toFixed(1), cy: y.toFixed(1), r: 13 }));
    const label = svg('text', { class: 'node-t', x: x.toFixed(1), y: (y + 4).toFixed(1), 'text-anchor': 'middle' });
    label.textContent = String(i + 1);
    root.append(label);
  }
  const lines = (host.dataset.label || '').split('|');
  lines.forEach((line, i) => {
    const t = svg('text', { class: 'center-t', x: center, y: center - (lines.length - 1) * 8 + i * 16 + 4, 'text-anchor': 'middle' });
    t.textContent = line;
    root.append(t);
  });
  host.append(root);
}

const RENDERERS = {
  apps: (host) => renderAppCards(host, APPS, APP_GROUPS),
  matrix: renderMatrix,
  board: renderBoard,
  features: renderFeatures,
  metrics: renderMetrics,
  roadmap: renderRoadmap,
  'risk-map': renderRiskMap,
  risks: renderRisks,
};

/**
 * Dựng mọi chỗ có data-render và mọi vòng lặp có class ring-host.
 * @returns {void}
 */
export function renderAll() {
  document.querySelectorAll('[data-render]').forEach((host) => {
    const render = RENDERERS[host.getAttribute('data-render')];
    if (render) render(host);
  });
  document.querySelectorAll('.ring-host').forEach((host, i) => renderRing(host, i));
}

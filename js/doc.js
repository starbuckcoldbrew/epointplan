// Hành vi của trang: dựng hình, mục lục theo vị trí đọc,
// điền số giả định, chú thích khi rê chuột, in.

import { renderAll } from './render.js';
import { enhanceAppTags } from './apps.js';
import { ASSUMPTIONS, ASSUMPTION_NOTE } from './data/assumptions.js';

const LABEL_MAX = 110;

function text(node) {
  return (node?.textContent || '').replace(/\s+/g, ' ').trim();
}

function make(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

/* Mục lục */
function buildToc() {
  const list = document.getElementById('toc-list');
  if (!list) return [];
  const headings = [];
  document.querySelectorAll('.doc-section').forEach((section) => {
    const h2 = section.querySelector('h2[id]');
    if (!h2) return;
    const item = make('li');
    const link = make('a', '', section.dataset.toc || text(h2));
    link.href = `#${h2.id}`;
    item.append(link);
    headings.push({ el: h2, link, item });
    const subs = [...section.querySelectorAll('h3[id]')];
    if (subs.length) {
      const sub = make('ol');
      subs.forEach((h3) => {
        const subItem = make('li', h3.classList.contains('m-hide') ? 'm-hide' : '');
        const subLink = make('a', '', h3.dataset.toc || text(h3));
        subLink.href = `#${h3.id}`;
        subItem.append(subLink);
        sub.append(subItem);
        headings.push({ el: h3, link: subLink, item, parent: link });
      });
      item.append(sub);
    }
    list.append(item);
  });
  return headings;
}

// Mục đang đọc là tiêu đề cuối cùng đã qua vạch 40% chiều cao màn hình.
function watchToc(headings) {
  if (!headings.length) return;
  let last = null;
  let queued = false;
  const update = () => {
    queued = false;
    const line = Math.min(window.innerHeight * 0.4, 360);
    // Tiêu đề bị ẩn (chỉ có trên máy tính) không có hộp, bỏ qua.
    const passed = headings.filter((h) => h.el.getClientRects().length && h.el.getBoundingClientRect().top <= line);
    const current = passed[passed.length - 1] || headings[0];
    if (current === last) return;
    last = current;
    headings.forEach((h) => {
      h.link.removeAttribute('aria-current');
      h.item.classList.remove('is-open');
    });
    current.link.setAttribute('aria-current', 'true');
    if (current.parent) current.parent.setAttribute('aria-current', 'true');
    current.item.classList.add('is-open');
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}

// Mục lục: trên máy tính là cột trái; trên điện thoại mở bằng nút ở thanh trên hoặc nút nổi góc dưới phải.
function initDrawer() {
  const toc = document.getElementById('toc');
  const buttons = ['toc-btn', 'dock-toc'].map((id) => document.getElementById(id)).filter(Boolean);
  const dockLabel = document.querySelector('#dock-toc .dock-label');
  if (!toc || !buttons.length) return;
  const set = (open) => {
    document.body.classList.toggle('toc-open', open);
    buttons.forEach((button) => button.setAttribute('aria-expanded', String(open)));
    if (dockLabel) dockLabel.textContent = open ? 'Đóng' : 'Mục lục';
  };
  buttons.forEach((button) => button.addEventListener('click', (event) => {
    event.stopPropagation();
    set(!document.body.classList.contains('toc-open'));
  }));
  toc.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) set(false);
  });
  document.addEventListener('click', (event) => {
    if (!document.body.classList.contains('toc-open')) return;
    if (event.target instanceof Element && event.target.closest('#toc, .dock, #toc-btn')) return;
    set(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') set(false);
  });
}

/* Bảng thành thẻ trên điện thoại: mỗi ô mang nhãn cột của nó */
function labelTables() {
  document.querySelectorAll('table.t').forEach((table) => {
    // Tiêu đề cột có hai bản chữ (máy tính, điện thoại): thẻ trên điện thoại dùng bản điện thoại.
    const heads = [...table.querySelectorAll('thead tr:last-child th')].map((th) => text(th.querySelector('.v-m') || th));
    table.querySelectorAll('tbody tr').forEach((row) => {
      [...row.cells].forEach((cell, i) => {
        if (heads[i]) cell.setAttribute('data-label', heads[i]);
      });
    });
  });
}

/* Số giả định */
function labelFor(fill) {
  if (fill.dataset.fill) return fill.dataset.fill;
  const cell = fill.closest('td');
  if (cell) {
    const row = cell.closest('tr');
    const table = cell.closest('table');
    const headRow = table?.querySelector('thead tr:last-child');
    const rowLabel = text(row?.cells[0]);
    const colLabel = text(headRow?.cells[cell.cellIndex]);
    return colLabel ? `${rowLabel}: ${colLabel}` : rowLabel;
  }
  const holder = fill.closest('li, p, dd, div');
  const raw = text(holder);
  return raw.length > LABEL_MAX ? `${raw.slice(0, LABEL_MAX - 1)}…` : raw;
}

/** Điền số giả định vào chỗ trống; trả về giá trị đã điền, hoặc '' nếu chưa có giả định. */
function applyAssumption(fill, label) {
  const entry = ASSUMPTIONS[label];
  if (!entry) {
    fill.setAttribute('title', 'Số chưa có, cần điền');
    return '';
  }
  const [value, why] = entry;
  fill.textContent = value;
  fill.classList.add('fill--assumed');
  fill.dataset.tip = `${ASSUMPTION_NOTE}. ${why}`;
  fill.setAttribute('tabindex', '0');
  fill.setAttribute('aria-label', `${value}, ${ASSUMPTION_NOTE.toLowerCase()}: ${why}`);
  return value;
}

function collectFills() {
  const fills = [...document.querySelectorAll('.paper .fill')].filter((f) => !f.classList.contains('fill--sample'));
  fills.forEach((fill) => applyAssumption(fill, labelFor(fill)));
  // Bản chữ điện thoại lặp lại chỗ trống của bản máy tính, nên chỉ đếm bản máy tính.
  const counted = fills.filter((f) => !f.closest('.v-m'));
  document.querySelectorAll('[data-fill-count]').forEach((node) => {
    node.textContent = String(counted.length);
  });
}

/* Chú thích khi rê chuột hoặc focus */
function initTips() {
  const tip = make('div', 'tip');
  tip.setAttribute('role', 'tooltip');
  document.body.append(tip);
  const show = (target) => {
    const content = target.getAttribute('data-tip');
    if (!content) return;
    tip.textContent = content;
    tip.classList.add('is-on');
    const box = target.getBoundingClientRect();
    const tipBox = tip.getBoundingClientRect();
    let left = box.left + box.width / 2 - tipBox.width / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - tipBox.width - 8));
    let top = box.top - tipBox.height - 8;
    if (top < 8) top = box.bottom + 8;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  };
  const hide = () => tip.classList.remove('is-on');
  const find = (event) => (event.target instanceof Element ? event.target.closest('[data-tip]') : null);
  document.addEventListener('pointerover', (event) => {
    const target = find(event);
    if (target) show(target);
    else hide();
  });
  document.addEventListener('focusin', (event) => {
    const target = find(event);
    if (target) show(target);
  });
  document.addEventListener('focusout', hide);
  document.addEventListener('click', (event) => {
    const target = find(event);
    if (target) show(target);
    else hide();
  });
  window.addEventListener('scroll', hide, { passive: true });
}

/* In: mở hết phần thu gọn rồi trả lại như cũ */
function initPrint() {
  document.getElementById('print-btn')?.addEventListener('click', () => window.print());
  let reopened = [];
  window.addEventListener('beforeprint', () => {
    reopened = [...document.querySelectorAll('details:not([open])')];
    reopened.forEach((node) => node.setAttribute('open', ''));
  });
  window.addEventListener('afterprint', () => {
    reopened.forEach((node) => node.removeAttribute('open'));
    reopened = [];
  });
}

renderAll();
labelTables();
enhanceAppTags();
watchToc(buildToc());
initDrawer();
collectFills();
initTips();
initPrint();

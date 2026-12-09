// Bản điện thoại của ma trận và roadmap: danh sách dọc, không phải cuộn ngang.
// CSS chỉ hiện các khối này dưới 640 px; trên máy tính vẫn là bảng.

import { APPS, CAPABILITIES } from './data/matrix.js';
import { MONTHS, KINDS, GROUPS } from './data/roadmap.js';
import { appIcon } from './apps.js';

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

function appChip(app, kind) {
  return el('li', { class: `mxl-app mxl-app--${kind}` }, [appIcon(app.id, 'xs'), app.name]);
}

/**
 * Mỗi nhóm tính năng một thẻ: bao nhiêu app có, app nào có.
 * @param {HTMLElement} host
 */
export function renderMatrixList(host) {
  const list = el('ol', { class: 'mx-list', 'aria-label': 'Ma trận năng lực theo nhóm tính năng' });
  CAPABILITIES.forEach((cap, col) => {
    const yes = APPS.filter((app) => app.marks[col] === 'B');
    const eco = APPS.filter((app) => app.marks[col] === 'Y');
    const apps = el('ul', { class: 'mxl-apps' }, [...yes.map((app) => appChip(app, 'yes')), ...eco.map((app) => appChip(app, 'eco'))]);
    list.append(el('li', { class: 'mxl' }, [
      el('div', { class: 'mxl-head' }, [
        el('b', {}, [cap]),
        el('span', { class: 'mxl-count' }, [`${yes.length}/${APPS.length}`]),
      ]),
      el('span', { class: 'mxl-bar', 'aria-hidden': 'true', style: `--w:${Math.round((yes.length / APPS.length) * 100)}%` }),
      yes.length || eco.length ? apps : el('p', { class: 'mxl-none' }, ['Chưa app nào có']),
    ]));
  });
  host.append(list);
}

/**
 * Roadmap theo mảng: mỗi hạng mục là một danh sách tháng.
 * @param {HTMLElement} host
 */
export function renderRoadmapList(host) {
  const wrap = el('div', { class: 'rm-list' });
  GROUPS.forEach((group) => {
    const items = group.items.map((item) => {
      const steps = Object.entries(item.cells)
        .map(([i, cell]) => [Number(i), cell])
        .sort((a, b) => a[0] - b[0])
        .map(([i, [kind, text, note]]) => el('li', { class: `rml-step rm-k--${kind}` }, [
          el('span', { class: 'rml-month' }, [MONTHS[i].replace('/', '.')]),
          el('span', { class: 'rml-glyph', 'aria-hidden': 'true' }, [KINDS[kind].glyph]),
          el('span', { class: 'rml-text' }, [
            el('span', { class: 'visually-hidden' }, [`${KINDS[kind].label}: `]),
            text,
            note ? el('small', {}, [note]) : null,
          ]),
        ]));
      return el('li', { class: 'rml-item' }, [el('b', {}, [item.name]), el('ol', { class: 'rml-steps' }, steps)]);
    });
    wrap.append(el('section', { class: 'rml-group', 'aria-label': group.name }, [
      el('h4', {}, [el('span', { class: 'rm-code' }, [group.code]), group.name]),
      el('ul', { class: 'rml-items' }, items),
    ]));
  });
  host.append(wrap);
}

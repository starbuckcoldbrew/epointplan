// Icon app và cờ nước cho phần Bài học thị trường. Chỉ dùng createElement và textContent.

import { APP_INDEX, APP_ALIASES, COUNTRIES } from './data/apps.js';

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
 * Icon của app; app không có trên App Store thì vẽ ô chữ cái đầu.
 * @param {string} id
 * @param {string} [size] sm | md | lg
 * @returns {HTMLElement|null}
 */
export function appIcon(id, size = 'sm') {
  const app = APP_INDEX[id];
  if (!app) return null;
  if (app.icon === false) {
    return el('span', { class: `app-ic app-ic--${size} app-ic--mono`, 'aria-hidden': 'true' }, [app.name.charAt(0)]);
  }
  return el('span', { class: `app-ic app-ic--${size}`, 'aria-hidden': 'true' }, [
    el('img', { src: `img/apps/${id}.webp`, alt: '', width: '128', height: '128', loading: 'lazy', decoding: 'async' }),
  ]);
}

/**
 * Cờ nước chính app hoạt động.
 * @param {string} cc mã nước hai chữ
 * @returns {HTMLElement|null}
 */
export function flag(cc) {
  if (!COUNTRIES[cc]) return null;
  return el('img', { class: 'flag', src: `img/flags/${cc}.svg`, alt: `Cờ ${COUNTRIES[cc]}`, title: COUNTRIES[cc], width: '20', height: '15', loading: 'lazy' });
}

/** Thêm icon và cờ vào mọi nhãn có data-app. */
export function enhanceAppTags() {
  document.querySelectorAll('[data-app]').forEach((tag) => {
    const id = tag.getAttribute('data-app') || '';
    const app = APP_INDEX[id];
    if (!app) return;
    tag.classList.add('tag--app');
    const icon = appIcon(id, 'sm');
    if (icon) tag.prepend(icon);
    const mark = flag(app.cc);
    if (mark) tag.append(mark);
    tag.setAttribute('data-tip', `${app.name}: ${COUNTRIES[app.cc]}`);
  });
  document.querySelectorAll('[data-apps]').forEach((row) => {
    const ids = (row.getAttribute('data-apps') || '').split(',').map((id) => id.trim());
    row.prepend(el('span', { class: 'app-stack', 'aria-hidden': 'true' }, ids.map((id) => appIcon(id, 'xs'))));
  });
}

/**
 * Dãy icon cho chuỗi tên app như "Octopus, Kurashi TEPCO".
 * @param {string} text
 * @returns {HTMLElement|null}
 */
export function iconsFor(text) {
  const found = [];
  let rest = String(text);
  APP_ALIASES.forEach(([name, id]) => {
    // Chỉ khớp cả từ, để "SP" không khớp vào "GSPARX".
    const match = new RegExp(`(^|[^A-Za-z])${name}(?![A-Za-z])`).exec(rest);
    if (!match) return;
    const at = match.index + match[1].length;
    found.push([at, id]);
    rest = rest.slice(0, at) + ' '.repeat(name.length) + rest.slice(at + name.length);
  });
  if (!found.length) return null;
  found.sort((a, b) => a[0] - b[0]);
  return el('span', { class: 'app-stack', 'aria-hidden': 'true' }, found.map(([, id]) => appIcon(id, 'xs')));
}

function appCard(app) {
  const info = APP_INDEX[app.id];
  const cc = info ? info.cc : '';
  return el('li', { class: 'app-card' }, [
    el('div', { class: 'app-card-head' }, [
      appIcon(app.id, 'lg'),
      el('div', {}, [
        el('h5', {}, [app.name]),
        el('p', { class: 'app-full' }, [app.full]),
      ]),
    ]),
    el('p', { class: 'app-where' }, [flag(cc), el('span', {}, [app.where])]),
    el('p', { class: 'app-what' }, [app.what]),
    el('p', { class: 'app-learn' }, [el('span', { class: 'app-learn-k' }, ['Học được']), app.learn]),
    el('p', { class: 'app-scale' }, [app.scale]),
  ]);
}

/**
 * Thẻ 12 app theo bốn nhóm: icon, cờ, tên đầy đủ, app làm gì, điều ePoint học được, quy mô.
 * @param {HTMLElement} host
 * @param {Array<{id:string,name:string,full:string,where:string,scale:string,what:string,learn:string}>} apps
 * @param {Array<{num:string,title:string,desc:string,ids:string[]}>} groups
 */
export function renderAppCards(host, apps, groups) {
  const byId = new Map(apps.map((app) => [app.id, app]));
  groups.forEach((group) => {
    const list = el('ul', { class: 'app-cards' }, group.ids.map((id) => byId.get(id)).filter(Boolean).map(appCard));
    host.append(el('section', { class: 'app-group', 'aria-label': group.title }, [
      el('header', { class: 'app-group-head' }, [
        el('span', { class: 'group-num' }, [group.num]),
        el('h4', {}, [group.title]),
        el('p', {}, [group.desc]),
      ]),
      list,
    ]));
  });
}

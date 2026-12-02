// Faith — an explorable map of The Awakening of Faith in the Mahāyāna.
// Plain script (no modules) so index.html also works when opened from disk.
(function () {
  'use strict';

  // ── Layout constants (world units) ─────────────────────────
  const NODE_W = 180;
  const NODE_H = 72;
  const LEVEL_GAP = 70;    // top-down: vertical space between depth levels
  const SIB_GAP = 16;      // top-down: horizontal space between neighbouring leaves
  const STACK_INDENT = 28; // top-down: indent of children stacked in a column
  const STACK_GAP = 14;    // top-down: vertical space between stacked children
  const COL_GAP = 70;      // left-right: horizontal space between depth levels
  const ROW_GAP = 14;      // left-right: vertical space between leaves
  const MIN_K = 0.15;
  const MAX_K = 2.5;
  const FOCUS_K = 1.3;     // zoom level used when focusing a node
  const PART_COUNT = 7; // number of part colours defined in style.css (.part-0 … .part-6)
  const STORE_KEY = 'faith.view';

  const svg = document.getElementById('graph');
  const world = document.getElementById('world');
  const edgeLayer = document.getElementById('edges');
  const nodeLayer = document.getElementById('nodes');
  const panel = document.getElementById('panel');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  // ── Build the tree from the flat node list ─────────────────
  const byId = new Map();
  let root = null;

  for (const n of window.FAITH_TEXT.nodes) {
    if (byId.has(n.id)) console.warn('Duplicate node id:', n.id);
    // allChildren: every child; children: the ones shown in the current view (see applyDetailMode).
    byId.set(n.id, Object.assign({}, n, { allChildren: [], children: [], parentNode: null }));
  }
  for (const n of byId.values()) {
    if (!n.parent) {
      if (root) console.warn('More than one root node; extra root:', n.id);
      else root = n;
      continue;
    }
    const p = byId.get(n.parent);
    if (!p) { console.warn('Node', n.id, 'has unknown parent', n.parent); continue; }
    n.parentNode = p;
    p.allChildren.push(n);
  }
  if (!root) throw new Error('No root node found in data.js');
  document.getElementById('source').textContent = window.FAITH_TEXT.source || '';

  (function assignParts(n, depth, partIndex) {
    n.depth = depth;
    n.part = partIndex;
    n.allChildren.forEach((c, i) => assignParts(c, depth + 1, depth === 0 ? i : partIndex));
  })(root, 0, -1);

  // ── View state: direction and collapsed nodes (remembered) ─
  let orientation = 'down'; // 'down' (top-down) or 'right' (left-right)
  let detailed = false;     // false: "Sections" view; true: "Detailed" view with the finer divisions
  const collapsed = new Set();

  function applyDetailMode() {
    for (const n of byId.values()) n.children = detailed ? n.allChildren : n.allChildren.filter(c => !c.detail);
  }

  (function loadState() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { /* ignore */ }
    if (saved && (saved.orientation === 'down' || saved.orientation === 'right')) orientation = saved.orientation;
    if (saved && typeof saved.detailed === 'boolean') detailed = saved.detailed;
    applyDetailMode();
    if (saved && Array.isArray(saved.collapsed)) {
      saved.collapsed.forEach(id => { if (byId.has(id)) collapsed.add(id); });
    } else {
      // First visit: show the treatise and its parts; everything below starts collapsed.
      for (const n of byId.values()) if (n.depth >= 1 && n.children.length) collapsed.add(n.id);
    }
  })();
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ orientation, detailed, collapsed: [...collapsed] })); } catch (e) { /* ignore */ }
  }

  function visibleKids(n) { return collapsed.has(n.id) ? [] : n.children; }
  function isShown(n) {
    for (let p = n.parentNode; p; p = p.parentNode) if (collapsed.has(p.id)) return false;
    return true;
  }

  // ── Layout ─────────────────────────────────────────────────
  function computeLayout() {
    for (const n of byId.values()) { n.visible = false; n.stacked = false; }
    let next = 0;
    if (orientation === 'down') {
      // Each depth level is a row; leaves go left to right and each parent is
      // centred above its children. A node whose children are all leaves
      // gets them stacked in a column, which keeps the tree from getting very wide.
      // (Collapsed sections are not stacked, so they still read as branches.)
      (function lay(n, y) {
        n.visible = true;
        n.y = y;
        const kids = visibleKids(n);
        if (kids.length === 0) {
          n.x = next;
          next += NODE_W + SIB_GAP;
        } else if (kids.length > 1 && kids.every(c => c.children.length === 0)) {
          n.x = next;
          kids.forEach((c, i) => {
            c.visible = true;
            c.stacked = true;
            c.x = n.x + STACK_INDENT;
            c.y = y + (NODE_H + STACK_GAP) * (i + 1);
          });
          next += NODE_W + STACK_INDENT + SIB_GAP;
        } else {
          kids.forEach(c => lay(c, y + NODE_H + LEVEL_GAP));
          n.x = (kids[0].x + kids[kids.length - 1].x) / 2;
        }
      })(root, 0);
    } else {
      // Each depth level is a column; leaves go top to bottom and each parent is
      // centred beside its children.
      (function lay(n) {
        n.visible = true;
        n.x = n.depth * (NODE_W + COL_GAP);
        const kids = visibleKids(n);
        if (kids.length === 0) {
          n.y = next;
          next += NODE_H + ROW_GAP;
        } else {
          kids.forEach(lay);
          n.y = (kids[0].y + kids[kids.length - 1].y) / 2;
        }
      })(root);
    }
  }

  function edgePath(n) {
    const p = n.parentNode;
    if (orientation === 'right') {
      const sx = p.x + NODE_W, sy = p.y + NODE_H / 2;
      const tx = n.x, ty = n.y + NODE_H / 2;
      const mx = (sx + tx) / 2;
      return `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${tx},${ty}`;
    }
    if (n.stacked) {
      // Elbow from the parent's lower-left down to the child's left side.
      const sx = p.x + STACK_INDENT / 2, sy = p.y + NODE_H, ty = n.y + NODE_H / 2;
      return `M${sx},${sy} V${ty - 8} Q${sx},${ty} ${sx + 8},${ty} H${n.x}`;
    }
    const sx = p.x + NODE_W / 2, sy = p.y + NODE_H;
    const tx = n.x + NODE_W / 2, ty = n.y;
    const my = (sy + ty) / 2;
    return `M${sx},${sy} C${sx},${my} ${tx},${my} ${tx},${ty}`;
  }

  function countDescendants(n) {
    return n.children.reduce((sum, c) => sum + 1 + countDescendants(c), 0);
  }

  function applyLayout() {
    computeLayout();
    for (const n of byId.values()) {
      n.el.style.display = n.visible ? '' : 'none';
      if (n.edgeEl) n.edgeEl.style.display = n.visible ? '' : 'none';
      if (!n.visible) continue;
      n.el.setAttribute('transform', `translate(${n.x},${n.y})`);
      if (n.edgeEl) n.edgeEl.setAttribute('d', edgePath(n));
      if (n.toggleEl) {
        n.toggleEl.style.display = n.children.length ? '' : 'none';
        const isCollapsed = n.children.length > 0 && collapsed.has(n.id);
        n.el.classList.toggle('collapsed', isCollapsed);
        const [tx, ty] = orientation === 'right' ? [NODE_W, NODE_H / 2] : [NODE_W / 2, NODE_H];
        n.toggleEl.setAttribute('transform', `translate(${tx},${ty})`);
        n.toggleEl.querySelector('text').textContent = isCollapsed ? '+' : '−';
        n.toggleEl.querySelector('title').textContent = isCollapsed
          ? `Expand (${countDescendants(n)} sections inside)`
          : 'Collapse';
      }
    }
  }

  function subtreeBox(n) {
    let x0 = n.x, y0 = n.y, x1 = n.x + NODE_W, y1 = n.y + NODE_H;
    (function walk(m) {
      x0 = Math.min(x0, m.x); y0 = Math.min(y0, m.y);
      x1 = Math.max(x1, m.x + NODE_W); y1 = Math.max(y1, m.y + NODE_H);
      visibleKids(m).forEach(walk);
    })(n);
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }

  function familyBox(n) {
    // The node together with its visible children: what "zooming in" shows.
    const members = [n, ...visibleKids(n)];
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const m of members) {
      x0 = Math.min(x0, m.x); y0 = Math.min(y0, m.y);
      x1 = Math.max(x1, m.x + NODE_W); y1 = Math.max(y1, m.y + NODE_H);
    }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }

  // ── Render SVG (elements are created once; applyLayout positions them) ─
  function el(name, attrs, parent) {
    const e = document.createElementNS(SVG_NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // Wraps a title to the box width, measured with the font the title is drawn in.
  // Long hyphenated words (e.g. "Particularisation-Consciousness") may break after
  // a hyphen; a word too long even then is broken wherever it has to be.
  const TITLE_W = NODE_W - 24;
  const measureCtx = document.createElement('canvas').getContext('2d');
  function wrap(text, maxLines, bold) {
    const family = getComputedStyle(document.body).fontFamily || 'system-ui, sans-serif';
    measureCtx.font = (bold ? '700 ' : '') + '14.5px ' + family;
    const fits = (s) => measureCtx.measureText(s).width <= TITLE_W;

    // Pieces of text with the separator that goes before each: ' ' between words, '' after a hyphen.
    // Only words too wide for a line of their own are split at their hyphens.
    const pieces = [];
    for (const word of text.split(/\s+/).filter(Boolean)) {
      const parts = fits(word) ? [word] : word.split(/(?<=-)/);
      parts.forEach((part, i) => pieces.push({ sep: i ? '' : ' ', text: part }));
    }

    const lines = [];
    let line = '';
    for (const { sep, text: piece } of pieces) {
      const candidate = line ? line + sep + piece : piece;
      if (fits(candidate)) { line = candidate; continue; }
      if (line) lines.push(line);
      line = piece;
      while (!fits(line)) {            // a single piece wider than the box
        let cut = line.length - 1;
        while (cut > 1 && !fits(line.slice(0, cut) + '-')) cut--;
        lines.push(line.slice(0, cut) + '-');
        line = line.slice(cut);
      }
    }
    if (line) lines.push(line);

    if (lines.length > maxLines) {
      lines.length = maxLines;
      let last = lines[maxLines - 1];
      while (last && !fits(last + '…')) last = last.replace(/[\s-]*[^\s-]*$/, '');
      lines[maxLines - 1] = last + '…';
    }
    return lines;
  }

  for (const n of byId.values()) {

    if (n.parentNode) n.edgeEl = el('path', { class: 'edge' }, edgeLayer);

    const g = el('g', { class: 'node' + (n === root ? ' root' : '') + (n.detail ? ' detail' : ''), 'data-id': n.id }, nodeLayer);
    if (n.part >= 0) g.classList.add('part-' + (n.part % PART_COUNT));
    el('title', {}, g).textContent = (n.label ? n.label + ': ' : '') + n.title;
    if (n.allChildren.length) el('rect', { class: 'stack', x: 5, y: 5, width: NODE_W, height: NODE_H, rx: 10, ry: 10 }, g);
    el('rect', { class: 'box', width: NODE_W, height: NODE_H, rx: 10, ry: 10 }, g);

    const lines = wrap(n.title, n.label ? 3 : 4, n === root);
    const lineH = 17;
    const blockH = (n.label ? 15 : 0) + lines.length * lineH;
    let y = (NODE_H - blockH) / 2 + 12;
    if (n.label) {
      el('text', { class: 'label', x: 12, y }, g).textContent = n.label;
      y += 16;
    }
    for (const line of lines) {
      el('text', { class: 'title', x: 12, y }, g).textContent = line;
      y += lineH;
    }

    if (n.allChildren.length) {
      const t = el('g', { class: 'toggle', 'data-toggle': n.id }, g);
      el('title', {}, t);
      el('circle', { r: 11 }, t);
      el('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central' }, t);
      n.toggleEl = t;
    }
    n.el = g;
  }

  // ── Expanding & collapsing ─────────────────────────────────
  // Re-layout while keeping `anchor` at the same place on screen.
  function relayoutAround(anchor) {
    const before = { x: anchor.x * cam.k + cam.x, y: anchor.y * cam.k + cam.y };
    applyLayout();
    stopAnim();
    cam.x = before.x - anchor.x * cam.k;
    cam.y = before.y - anchor.y * cam.k;
    applyCam();
  }

  function setCollapsed(n, value) {
    if (!n.children.length || collapsed.has(n.id) === value) return false;
    if (value) collapsed.add(n.id); else collapsed.delete(n.id);
    saveState();
    return true;
  }

  function toggleNode(n) {
    setCollapsed(n, !collapsed.has(n.id));
    relayoutAround(n);
    // If the selected node was just hidden, move the selection to this node.
    if (selected && !isShown(selected)) go(n.id);
  }

  function revealNode(n) {
    // Expand every collapsed ancestor so n is on screen.
    let changed = false;
    for (let p = n.parentNode; p; p = p.parentNode) changed = setCollapsed(p, false) || changed;
    return changed;
  }

  function expandAll() {
    collapsed.clear();
    saveState();
    applyLayout();
    if (selected) fitBox(familyBox(selected), FOCUS_K); else fitBox(subtreeBox(root), 1);
  }

  function collapseAll() {
    for (const n of byId.values()) if (n.depth >= 1 && n.children.length) collapsed.add(n.id);
    saveState();
    applyLayout();
    if (selected && !isShown(selected)) clearSelection();
    else fitBox(subtreeBox(root), 1);
  }

  function setDetailed(value) {
    if (value === detailed) return;
    detailed = value;
    saveState();
    applyDetailMode();
    syncRadios();
    applyLayout();
    if (selected && selected.detail && !detailed) {
      // The selected division no longer exists in this view: show its parent instead.
      let p = selected.parentNode;
      while (p.detail) p = p.parentNode;
      go(p.id);
    } else if (selected) {
      select(selected);
    } else {
      fitBox(subtreeBox(root), 1, false);
    }
  }

  function syncRadios() {
    for (const r of document.querySelectorAll('input[name="orient"]')) r.checked = r.value === orientation;
    for (const r of document.querySelectorAll('input[name="detail"]')) r.checked = (r.value === 'detailed') === detailed;
  }

  function setOrientation(value) {
    if (value === orientation) return;
    orientation = value;
    saveState();
    applyLayout();
    if (selected) fitBox(familyBox(selected), FOCUS_K, false);
    else fitBox(subtreeBox(viewRoot || root), 1, false);
  }

  // ── Camera (pan / zoom) ────────────────────────────────────
  const cam = { x: 0, y: 0, k: 1 };
  let anim = null;

  function applyCam() {
    world.setAttribute('transform', `translate(${cam.x},${cam.y}) scale(${cam.k})`);
  }

  function viewSize() {
    const r = svg.getBoundingClientRect();
    return { w: r.width, h: r.height };
  }

  function clampK(k) { return Math.max(MIN_K, Math.min(MAX_K, k)); }

  function animateTo(target, duration = 500) {
    if (anim) cancelAnimationFrame(anim.frame);
    const { w, h } = viewSize();
    // Interpolate the world point at the centre of the view and log(zoom),
    // which gives a smooth "fly" instead of a sideways swing.
    const from = { cx: (w / 2 - cam.x) / cam.k, cy: (h / 2 - cam.y) / cam.k, lk: Math.log(cam.k) };
    const to = { cx: (w / 2 - target.x) / target.k, cy: (h / 2 - target.y) / target.k, lk: Math.log(target.k) };
    const start = performance.now();
    const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    anim = {};
    const step = now => {
      const t = Math.min(1, (now - start) / duration);
      const e = ease(t);
      const k = Math.exp(from.lk + (to.lk - from.lk) * e);
      const cx = from.cx + (to.cx - from.cx) * e;
      const cy = from.cy + (to.cy - from.cy) * e;
      cam.k = k;
      cam.x = w / 2 - cx * k;
      cam.y = h / 2 - cy * k;
      applyCam();
      if (t < 1) anim.frame = requestAnimationFrame(step);
      else anim = null;
    };
    anim.frame = requestAnimationFrame(step);
  }

  function stopAnim() {
    if (anim) { cancelAnimationFrame(anim.frame); anim = null; }
  }

  function fitBox(box, maxK, animate = true) {
    const { w, h } = viewSize();
    const pad = 40;
    const k = clampK(Math.min(maxK, (w - 2 * pad) / box.w, (h - 2 * pad) / box.h));
    const target = { k, x: w / 2 - (box.x + box.w / 2) * k, y: h / 2 - (box.y + box.h / 2) * k };
    if (animate) animateTo(target);
    else { stopAnim(); Object.assign(cam, target); applyCam(); }
  }

  function zoomAt(factor, px, py) {
    stopAnim();
    const k = clampK(cam.k * factor);
    const f = k / cam.k;
    cam.x = px - (px - cam.x) * f;
    cam.y = py - (py - cam.y) * f;
    cam.k = k;
    applyCam();
  }

  function zoomCentre(factor) {
    const { w, h } = viewSize();
    zoomAt(factor, w / 2, h / 2);
  }

  // ── Selection & navigation ─────────────────────────────────
  let selected = null;
  let viewRoot = null; // node whose subtree is shown by "zoom out"

  function siblingsOf(n) { return n.parentNode ? n.parentNode.children : [n]; }

  function go(id) {
    // Navigate via the URL hash, so the browser's back/forward buttons work.
    if (location.hash.slice(1) === id) select(byId.get(id));
    else location.hash = id;
  }

  function select(n, animate = true) {
    if (!n) return;
    selected = n;
    viewRoot = null;
    // Selecting a node opens it and makes sure it is not inside a collapsed branch.
    const changed = revealNode(n) | setCollapsed(n, false);
    if (changed) applyLayout();

    const related = new Set([n.parentNode, ...siblingsOf(n), ...n.children].filter(Boolean));
    for (const m of byId.values()) {
      m.el.classList.toggle('selected', m === n);
      m.el.classList.toggle('related', related.has(m) && m !== n);
      if (m.edgeEl) m.edgeEl.classList.toggle('related', m === n || m.parentNode === n);
    }
    svg.classList.add('has-selection');

    const wasHidden = panel.hidden;
    renderPanel(n);
    panel.hidden = false;
    if (wasHidden) panel.scrollTop = 0;

    // The panel changes the size of the graph area, so measure after layout.
    requestAnimationFrame(() => fitBox(familyBox(n), FOCUS_K, animate));
  }

  function clearSelection(updateUrl = true) {
    selected = null;
    viewRoot = null;
    svg.classList.remove('has-selection');
    for (const m of byId.values()) {
      m.el.classList.remove('selected', 'related');
      if (m.edgeEl) m.edgeEl.classList.remove('related');
    }
    panel.hidden = true;
    if (updateUrl && location.hash) history.pushState(null, '', location.pathname + location.search);
    requestAnimationFrame(() => fitBox(subtreeBox(root), 1));
  }

  function zoomOutStructure() {
    // Each press shows the subtree one level further up, ending at the whole text.
    const from = viewRoot || selected;
    viewRoot = from && from.parentNode ? from.parentNode : root;
    fitBox(subtreeBox(viewRoot), 1);
  }

  // ── Reading panel ──────────────────────────────────────────
  function link(n, text) {
    const a = document.createElement('a');
    a.href = '#' + n.id;
    a.textContent = text || n.title;
    return a;
  }

  function linkList(heading, nodes, current) {
    const frag = document.createDocumentFragment();
    const h = document.createElement('h3');
    h.textContent = heading;
    const ul = document.createElement('ul');
    for (const m of nodes) {
      const li = document.createElement('li');
      if (m === current) {
        li.className = 'current';
        li.textContent = m.title + ' (this section)';
      } else {
        li.appendChild(link(m));
      }
      ul.appendChild(li);
    }
    frag.append(h, ul);
    return frag;
  }

  function renderPanel(n) {
    // Breadcrumb of ancestors
    const crumbs = document.getElementById('breadcrumb');
    crumbs.replaceChildren();
    const ancestors = [];
    for (let p = n.parentNode; p; p = p.parentNode) ancestors.unshift(p);
    ancestors.forEach(a => {
      crumbs.appendChild(link(a, a.label && a !== root ? a.label : a.title));
      const sep = document.createElement('span');
      sep.className = 'sep';
      sep.textContent = '›';
      crumbs.appendChild(sep);
    });
    const here = document.createElement('span');
    here.textContent = n.title;
    crumbs.appendChild(here);

    document.getElementById('node-label').textContent = n.label || (n.detail ? 'Detailed view' : '');
    document.getElementById('node-title').textContent = n.title;

    const body = document.getElementById('node-body');
    body.replaceChildren();
    const addParagraphs = text => {
      for (const para of (text || '').split(/\n\s*\n/)) {
        if (!para.trim()) continue;
        const p = document.createElement('p');
        // _word_ marks Suzuki's italics; a single newline is a line break (lists, verse).
        para.trim().split(/(_[^_]+_|\n)/).forEach(part => {
          if (part === '\n') p.appendChild(document.createElement('br'));
          else if (/^_[^_]+_$/.test(part)) {
            const em = document.createElement('em');
            em.textContent = part.slice(1, -1);
            p.appendChild(em);
          } else if (part) p.appendChild(document.createTextNode(part));
        });
        body.appendChild(p);
      }
    };
    const note = text => {
      const p = document.createElement('p');
      p.className = 'view-note';
      p.textContent = text;
      body.appendChild(p);
    };

    // In the "Sections" view, the finer divisions are read inside their parent,
    // with a marker where each one begins in the "Detailed" view.
    const divisions = detailed ? [] : n.allChildren.filter(c => c.detail);
    if (divisions.length) {
      note(`The Detailed view divides this passage into ${divisions.length} sections. The markers show where each begins.`);
    } else if (detailed && !(n.body || '').trim() && n.children.some(c => c.detail)) {
      note('The Detailed view divides this passage into the sections listed below.');
    }
    addParagraphs(n.body);
    for (const c of divisions) {
      const marker = document.createElement('p');
      marker.className = 'division-marker';
      marker.textContent = c.title;
      body.appendChild(marker);
      addParagraphs(c.body);
    }

    // Links to parent, previous/next sibling, children, siblings
    const links = document.getElementById('links');
    links.replaceChildren();

    if (n.parentNode) links.appendChild(linkList('Part of', [n.parentNode]));

    const sibs = siblingsOf(n);
    const i = sibs.indexOf(n);
    if (sibs.length > 1) {
      const step = document.createElement('div');
      step.className = 'step';
      if (i > 0) step.appendChild(link(sibs[i - 1], '← ' + sibs[i - 1].title));
      if (i < sibs.length - 1) {
        const next = link(sibs[i + 1], sibs[i + 1].title + ' →');
        next.className = 'next';
        step.appendChild(next);
      }
      const h = document.createElement('h3');
      h.textContent = 'Previous / next';
      links.append(h, step);
    }

    if (n.children.length) links.appendChild(linkList('Contains', n.children));
    if (sibs.length > 1) links.appendChild(linkList('Alongside', sibs, n));
  }

  // ── Input: pointer drag, pinch, wheel ──────────────────────
  const pointers = new Map();
  let drag = null;

  svg.addEventListener('pointerdown', e => {
    // The first finger of a new gesture: forget any pointer whose lift was never
    // reported (iOS can drop it after a pinch), or every later tap would look
    // like part of a two-finger gesture and be ignored.
    if (e.isPrimary) pointers.clear();
    svg.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stopAnim();
    const nodeEl = e.target.closest('.node');
    const toggleEl = e.target.closest('.toggle');
    drag = {
      moved: false, startX: e.clientX, startY: e.clientY,
      slop: e.pointerType === 'mouse' ? 4 : 10,   // fingers wobble more than a mouse
      nodeId: nodeEl && nodeEl.dataset.id,
      toggleId: toggleEl && toggleEl.dataset.toggle
    };
  });

  svg.addEventListener('pointermove', e => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const cur = { x: e.clientX, y: e.clientY };

    if (pointers.size === 2) {
      // Pinch zoom
      const [a, b] = [...pointers.entries()].map(([id, p]) => (id === e.pointerId ? cur : p));
      const [pa, pb] = [...pointers.values()];
      const d0 = Math.hypot(pa.x - pb.x, pa.y - pb.y);
      const d1 = Math.hypot(a.x - b.x, a.y - b.y);
      const r = svg.getBoundingClientRect();
      if (d0 > 0) zoomAt(d1 / d0, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      if (drag) drag.moved = true;
    } else {
      if (drag && !drag.moved && Math.hypot(cur.x - drag.startX, cur.y - drag.startY) > drag.slop) {
        drag.moved = true;
        svg.classList.add('dragging');
      }
      if (drag && drag.moved) {
        cam.x += cur.x - prev.x;
        cam.y += cur.y - prev.y;
        applyCam();
      }
    }
    pointers.set(e.pointerId, cur);
  });

  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size > 0) return;
    svg.classList.remove('dragging');
    if (drag && !drag.moved && e.type === 'pointerup') {
      if (drag.toggleId) toggleNode(byId.get(drag.toggleId));
      else if (drag.nodeId) go(drag.nodeId);
    }
    drag = null;
  }
  svg.addEventListener('pointerup', endPointer);
  svg.addEventListener('pointercancel', endPointer);

  svg.addEventListener('wheel', e => {
    e.preventDefault();
    const r = svg.getBoundingClientRect();
    const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    zoomAt(Math.exp(-delta * 0.0015), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });

  // ── Buttons & keyboard ─────────────────────────────────────
  document.getElementById('btn-zoom-in').addEventListener('click', () => zoomCentre(1.25));
  document.getElementById('btn-zoom-out').addEventListener('click', () => (selected ? zoomOutStructure() : zoomCentre(0.8)));
  document.getElementById('btn-overview').addEventListener('click', () => { viewRoot = root; fitBox(subtreeBox(root), 1); });
  document.getElementById('btn-close').addEventListener('click', () => clearSelection());
  document.getElementById('btn-expand-all').addEventListener('click', expandAll);
  document.getElementById('btn-collapse-all').addEventListener('click', collapseAll);
  syncRadios();
  for (const radio of document.querySelectorAll('input[name="orient"]')) {
    radio.addEventListener('change', () => { if (radio.checked) setOrientation(radio.value); });
  }
  for (const radio of document.querySelectorAll('input[name="detail"]')) {
    radio.addEventListener('change', () => { if (radio.checked) setDetailed(radio.value === 'detailed'); });
  }

  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    const n = selected;
    // Arrow keys follow the drawing: towards the parent, towards the children, or along the siblings.
    const dirs = orientation === 'down'
      ? { ArrowUp: 'parent', ArrowDown: 'child', ArrowLeft: 'prev', ArrowRight: 'next' }
      : { ArrowLeft: 'parent', ArrowRight: 'child', ArrowUp: 'prev', ArrowDown: 'next' };
    const move = dirs[e.key];
    if (move) {
      e.preventDefault();
      if (!n) { go(root.id); return; }
      const s = siblingsOf(n), i = s.indexOf(n);
      if (move === 'parent' && n.parentNode) go(n.parentNode.id);
      if (move === 'child' && n.children.length) go(n.children[0].id);
      if (move === 'prev' && i > 0) go(s[i - 1].id);
      if (move === 'next' && i < s.length - 1) go(s[i + 1].id);
      return;
    }
    switch (e.key) {
      case '+': case '=': zoomCentre(1.25); break;
      case '-': case '_': if (selected) zoomOutStructure(); else zoomCentre(0.8); break;
      case '0': viewRoot = root; fitBox(subtreeBox(root), 1); break;
      case 'Escape': if (selected) clearSelection(); break;
      default: return;
    }
    e.preventDefault();
  });

  // ── Routing ────────────────────────────────────────────────
  function fromHash(animate) {
    const id = decodeURIComponent(location.hash.slice(1));
    const n = byId.get(id);
    if (n && n.detail && !detailed) {
      // A link to one of the finer divisions: switch to the Detailed view to show it.
      detailed = true;
      saveState();
      applyDetailMode();
      syncRadios();
      applyLayout();
    }
    if (n) select(n, animate);
    else if (selected) clearSelection(false);
  }
  window.addEventListener('hashchange', () => fromHash(true));

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (selected) fitBox(familyBox(selected), FOCUS_K, false);
      else fitBox(subtreeBox(viewRoot || root), 1, false);
    }, 150);
  });

  // ── Start ──────────────────────────────────────────────────
  applyLayout();
  fitBox(subtreeBox(root), 1, false);
  if (location.hash) fromHash(false);
})();

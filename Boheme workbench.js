(function () {
  'use strict';
  const IC = {
    select: '<path d="M5 3l14 8-6.2 1.8L11 19z"/>',
    wire: '<path d="M4 19V11h16V5"/><circle cx="4" cy="19" r="1.8"/><circle cx="20" cy="5" r="1.8"/>',
    node: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
    erase: '<path d="M15.5 3.5l5 5L10 19H5.5l-2.5-2.5z"/><path d="M9 10l5 5"/>',
    lib: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><path d="M17.25 14v6.5M14 17.25h6.5"/>',
    play: '<path d="M7 4.5l12.5 7.5L7 19.5z"/>',
    schema: '<path d="M3 7h5M16 7h5M8 4h8v6H8zM12 10v4M5 14h14v6H5z"/>',
    pressure: '<path d="M4 17a8 8 0 1116 0"/><path d="M12 17l4.5-5.5"/><circle cx="12" cy="17" r="1.4"/>',
    speed: '<path d="M3 12h10M3 7h14M3 17h8"/><path d="M17 15.5l4-3.5-4-3.5"/>',
    flow: '<path d="M12 3.5s6 6.8 6 10.7a6 6 0 01-12 0c0-3.9 6-10.7 6-10.7z"/>',
    anim: '<path d="M2 12h4l3-7 4.5 14 3-7H22"/>',
    fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    focus: '<path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5"/><rect x="8" y="8" width="8" height="8" rx="1.5"/>',
    zin: '<circle cx="11" cy="11" r="6.5"/><path d="M11 8v6M8 11h6M20.5 20.5l-4.8-4.8"/>',
    zout: '<circle cx="11" cy="11" r="6.5"/><path d="M8 11h6M20.5 20.5l-4.8-4.8"/>',
    open: '<path d="M3 6.5h6l2 2h10V19H3z"/>',
    save: '<path d="M5 3h11.5L20 6.5V21H5z"/><path d="M8.5 3v5.5h7V3M8.5 21v-6.5h7V21"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14.5h18M9 4v16"/>',
    csv: '<path d="M6 3h9l4 4v14H6z"/><path d="M14.5 3v4.5H19M9 13h6M9 17h6"/>',
    undo: '<path d="M9 5L4 10l5 5"/><path d="M4 10h10a6 6 0 010 12h-2"/>',
    redo: '<path d="M15 5l5 5-5 5"/><path d="M20 10H10a6 6 0 000 12h2"/>',
    eye: '<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M10.5 5.6A10 10 0 0122 12s-1.2 2.1-3.4 3.9M6.1 6.4C3.5 8.2 2 12 2 12s3.8 6.5 10 6.5c1.5 0 2.9-.4 4.1-.9"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.8-4.8"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    project: '<path d="M3 7.5l9-4.5 9 4.5-9 4.5z"/><path d="M3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>',
    circuit: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v5.5M12 14.5V20M4 12h5.5M14.5 12H20"/>',
    pump: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5L20 12H4z"/>',
    valve: '<path d="M3 6.5l9 5.5-9 5.5zM21 6.5L12 12l9 5.5z"/><path d="M12 12V5M9 5h6"/>',
    act: '<rect x="2.5" y="8" width="13" height="8" rx="2"/><path d="M15.5 12H22M7 8v8"/>',
    pipe: '<rect x="2.5" y="8" width="19" height="8" rx="4"/><path d="M7 12h10" stroke-dasharray="2 2.5"/>',
    nodes: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 8.2L10.8 16M16.5 8.2L13.2 16M8.5 6h7"/>',
    fluid: '<path d="M12 3.5s6 6.8 6 10.7a6 6 0 01-12 0c0-3.9 6-10.7 6-10.7z"/><path d="M9 15a3 3 0 003 3"/>',
    solver: '<path d="M4 6h16M4 12h9M4 18h6"/><circle cx="17.5" cy="15.5" r="3"/><path d="M19.7 17.7L22 20"/>',
    warn: '<path d="M12 3.5l9.5 17h-19z"/><path d="M12 10v4.5M12 17.5v.5"/>',
    ok: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.5 9"/>',
    hist: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.3 2"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M2 20.5h20"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.4"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    locate: '<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>',
    rotate: '<path d="M20 11.5a8 8 0 10-2.3 5.6"/><path d="M20.5 4v7.5H13"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    panelL: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    panelR: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
    panelB: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    hand: '<path d="M8 11V5.5a1.5 1.5 0 013 0V11M11 10V4a1.5 1.5 0 013 0v6M14 10V5.5a1.5 1.5 0 013 0V13c0 4-2.5 8-7 8-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 012.6-1.5L8 14"/>'
  };
  const icon = (n, s) => `<svg class="wbi" viewBox="0 0 24 24" width="${s || 18}" height="${s || 18}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[n] || ''}</svg>`;
  const $ = (q, r) => (r || document).querySelector(q);
  const $$ = (q, r) => [...(r || document).querySelectorAll(q)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (v, n) => (Number.isFinite(v) ? (Math.abs(v) >= 1e4 ? v.toFixed(0) : v.toFixed(n == null ? 3 : n)) : '–');
  const CAT = {
    pumps: { title: 'Pumps', icon: 'pump', kinds: ['P', 'UPM', 'UCP', 'UPTa', 'UPTb'] },
    valves: { title: 'Valves & regulators', icon: 'valve', kinds: ['RK', 'UCV', 'UPR', 'RL'] },
    actuators: { title: 'Consumers', icon: 'act', kinds: ['U'] },
    lines: { title: 'Lines & losses', icon: 'pipe', kinds: ['R', 'RZ', 'RR'] }
  };
  const LIB_TEXT = {
    R: 'Straight line with laminar/turbulent friction (Hagen–Poiseuille / Colebrook-type).',
    RZ: 'Local loss with loss coefficient ζ (bends, fittings, filters).',
    RL: 'Linear resistance Δp = R·Q, used as switchable valve (Rl_…).',
    RR: 'Orifice/restrictor defined by its bore diameter.',
    RK: 'Valve characterised by its flow coefficient kv (switchable Rk_…).',
    UCV: 'Check / relief valve opening above the cracking pressure.',
    UPR: 'Pressure regulator holding a set pressure at an Nr node.',
    P: 'Pump with fixed delivered flow.',
    UPM: 'Pressure-compensated axial piston pump (e.g. engine-driven pump): holds the set pressure up to the maximum flow; the swashplate angle follows Q/Qmax.',
    UCP: 'Pump with linear characteristic between Q at Δp = 0 and shut-off Δp.',
    U: 'Universal consumer (actuator) with Δp and flow.',
    UPTa: 'Power-transfer unit, hydraulic motor side.',
    UPTb: 'Power-transfer unit, pump side.'
  };
  const W = { S: null, tabL: 'objects', tabR: 'props', tabB: 'results', search: '', hiddenGroups: new Set(), hl: null, history: [], card: true, solving: false, sel: null, collapsed: {}, mode: 'p', lastStatus: '' };

  function load() { try { Object.assign(W, JSON.parse(localStorage.getItem('boheme_wb2') || '{}'), { hiddenGroups: new Set(), history: [], solving: false, sel: null }); } catch (e) { } }
  function save() { try { localStorage.setItem('boheme_wb2', JSON.stringify({ tabL: W.tabL, tabR: W.tabR, tabB: W.tabB, tabRt: W.tabRt, card: W.card, collapsed: W.collapsed, mode: W.mode, bottomH: W.bottomH, leftW: W.leftW, hideL: W.hideL, hideB: W.hideB, outline: W.outline, probesOff: W.probesOff, labelsOff: W.labelsOff })); } catch (e) { } }

  function build() {
    const tab = $('#tab-comp');
    const legacy = $('#comp-main');
    if (!tab || !legacy || $('#wb')) return false;
    legacy.classList.add('wb-legacy');
    const wb = document.createElement('div');
    wb.id = 'wb';
    wb.className = 'wb';
    wb.innerHTML = `
<div class="wb-ribbon">
  <div class="wb-rtabs"><span class="wb-app">BOHEME</span><button data-rt="home">Home</button><button data-rt="results">Results</button><button data-rt="display">Display</button>
    <div class="wb-rright">
      <button class="wb-ib" data-act="undo" title="Undo (Ctrl+Z)">${icon('undo', 16)}</button>
      <button class="wb-ib" data-act="redo" title="Redo (Ctrl+Y)">${icon('redo', 16)}</button>
    </div>
  </div>
  <div class="wb-rgroups">
    <div class="wb-rg" data-rtab="home"><div class="wb-rg-b">
      ${rbtn('select', 'select', 'Select', 'Select objects (V)')}
      ${rbtn('wire', 'wire', 'Line', 'Draw a connection: drag from a node or component – pipe and end node are added automatically (W)')}
      ${rbtn('node', 'node', 'Node', 'Place a node (N)')}
      ${rbtn('erase', 'erase', 'Erase', 'Erase cells (E)')}
      ${rbtn('cleanup', 'erase', 'Clean up', 'Remove loose line pieces (small dots) and nodes that are not connected to anything')}
    </div><div class="wb-rg-l">Edit</div></div>
    <div class="wb-rg" data-rtab="home"><div class="wb-rg-b">
      <button class="wb-rb" id="wbLibBtn" title="Insert a component">${icon('lib', 24)}<span>Component ▾</span></button>
    </div><div class="wb-rg-l">Insert</div></div>
    <div class="wb-rg" data-rtab="home"><div class="wb-rg-b">
      <button class="wb-rb wb-solve" id="wbSolve" title="Solve the steady-state network">${icon('bolt', 24)}<span>Solve</span></button>
    </div><div class="wb-rg-l">Solve</div></div>
    <div class="wb-rg" data-rtab="home"><div class="wb-rg-b">
      ${rbtn('open', 'open', 'Open', 'Open a BOHEME project (.json)')}
      ${rbtn('save', 'save', 'Save', 'Save the project as .json')}
      ${rbtn('paste', 'table', 'Import', 'Paste a schematic copied from Excel')}
      ${rbtn('csv', 'csv', 'Export', 'Export the result table as CSV')}
    </div><div class="wb-rg-l">Project</div></div>
    <div class="wb-rg" data-rtab="results"><div class="wb-rg-b">
      ${rbtn('m-p', 'pressure', 'Total Pressure', 'Contour plot of the total pressure')}
      ${rbtn('m-u', 'speed', 'Velocity', 'Contour plot of the flow velocity')}
      ${rbtn('m-q', 'flow', 'Volume Flow', 'Contour plot of the volume flow')}
      ${rbtn('m-none', 'schema', 'Geometry', 'Show the model without results')}
    </div><div class="wb-rg-l">Result</div></div>
    <div class="wb-rg" data-rtab="results"><div class="wb-rg-b">
      ${rbtn('anim', 'anim', 'Flow Arrows', 'Animated flow-direction arrows')}
      ${rbtn('card', 'chart', 'Legend', 'Show the contour legend')}
      ${rbtn('probes', 'locate', 'Max / Min', 'Show maximum and minimum probes')}
      ${rbtn('labels', 'info', 'Labels', 'Show component and node annotations')}
    </div><div class="wb-rg-l">Display</div></div>
    <div class="wb-rg" data-rtab="display"><div class="wb-rg-b">
      ${rbtn('fit', 'fit', 'Fit', 'Zoom to fit (F)')}
      ${rbtn('v-iso', 'project', 'Isometric', 'Isometric view')}
      ${rbtn('v-top', 'panelB', 'Top', 'View from above')}
      ${rbtn('v-front', 'panelL', 'Front', 'Front view')}
    </div><div class="wb-rg-l">View</div></div>
    <div class="wb-rg" data-rtab="display"><div class="wb-rg-b">
      ${rbtn('toggleL', 'panelL', 'Outline', 'Show / hide outline and details')}
      ${rbtn('toggleB', 'panelB', 'Tables', 'Show / hide the tabular panel')}
      ${rbtn('sizeL', 'panelL', 'Outline M', 'Outline width: narrow (S) · normal (M) · wide (L) – click to switch')}
      ${rbtn('sizeB', 'panelB', 'Tables M', 'Table height: low (S) · normal (M) · high (L) – click to switch')}
      ${rbtn('focus', 'focus', 'Full Screen', 'Graphics only (M)')}
    </div><div class="wb-rg-l">Windows</div></div>
  </div>
</div>
<div class="wb-docbar"><span id="wbProj">A320 hydraulic network</span><span id="wbCrumb"></span></div>
<div class="wb-main">
  <aside class="wb-left">
    <div class="wb-box">
      <div class="wb-tabs"><button data-tl="objects">${icon('nodes', 13)} Outline</button><button data-tl="toggles">${icon('gear', 13)} Toggle Buttons</button><button data-tl="library">${icon('lib', 13)} Library</button><span class="wb-pctl">${pbtn('lw-', '◂', 'Narrower side panel')}${pbtn('lw+', '▸', 'Wider side panel')}${pbtn('toggleL', '✕', 'Hide side panel – the button “Side panel ▸” in the view brings it back')}</span></div>
      <div class="wb-pane" data-pl="objects">
        <div class="wb-search">${icon('search', 13)}<input id="wbSearch" placeholder="Search outline" autocomplete="off"></div>
        <div class="wb-tree" id="wbTree"></div>
      </div>
      <div class="wb-pane wb-scroll" data-pl="toggles" id="wbToggles"></div>
      <div class="wb-pane" data-pl="library"><div class="wb-lib" id="wbLib"></div></div>
    </div>
    <div class="wb-split" id="wbSplit"></div>
    <div class="wb-box">
      <div class="wb-boxh"><span id="wbDetT">Details of “Project”</span></div>
      <div class="wb-tabs"><button data-tr="props">Details</button><button data-tr="analysis">Results</button></div>
      <div class="wb-pane wb-scroll" data-pr="props" id="wbProps"></div>
      <div class="wb-pane wb-scroll" data-pr="analysis" id="wbAnalysis"></div>
    </div>
  </aside>
  <section class="wb-center">
    <div class="wb-gtool">
      ${vbtn('select', 'select', 'Select (V)')}${vbtn('wire', 'wire', 'Line (W)')}${vbtn('node', 'node', 'Node (N)')}${vbtn('erase', 'erase', 'Erase (E)')}
      <span class="wb-gsep"></span>
      ${vbtn('nav-pan', 'hand', 'Pan: drag with the left mouse button to move the view')}${vbtn('nav-rot', 'rotate', 'Rotate: drag with the left mouse button to rotate the model')}
      <span class="wb-gsep"></span>
      ${vbtn('zin', 'zin', 'Zoom in')}${vbtn('zout', 'zout', 'Zoom out')}${vbtn('fit', 'fit', 'Zoom to fit (F)')}
      <span class="wb-gsep"></span>
      ${vbtn('v-iso', 'project', 'Isometric view')}${vbtn('v-top', 'panelB', 'Top view')}${vbtn('v-front', 'panelL', 'Front view')}
      <span class="wb-gsep"></span>
      <div id="wbModes"></div>
      <div class="wb-hint" id="wbHint"></div>
    </div>
    <div class="wb-viewport" id="wbViewport">
      <div class="wb-leg" id="wbCard"></div>
      <div class="wb-alert" id="wbAlert"></div>
      <div class="wb-zoom" id="wbZoom">100 %</div>
      <button class="wb-restore wb-restore-l" data-act="toggleL" title="Show the side panel again">Side panel ▸</button>
      <button class="wb-restore wb-restore-b" data-act="toggleB" title="Show the table panel again">Tables ▴</button>
    </div>
  </section>
</div>
<div class="wb-bottom" id="wbBottom">
  <div class="wb-bhandle" id="wbBHandle"></div>
  <div class="wb-tabs wb-btabs"><button data-tb="results">Tabular Data</button><button data-tb="charts">Graph</button><button data-tb="check">Model Check <i id="wbCheckBadge"></i></button><button data-tb="history">Messages</button><button data-tb="raster">Cell Grid (Expert)</button><span class="wb-btab-actions" id="wbBActions"></span><span class="wb-pctl">${pbtn('bh-', '▾', 'Lower table panel')}${pbtn('bh+', '▴', 'Higher table panel')}${pbtn('toggleB', '✕', 'Hide table panel – the button “Tables ▴” in the view brings it back')}</span></div>
  <div class="wb-bpane" data-pb="results" id="wbResults"></div>
  <div class="wb-bpane" data-pb="charts" id="wbCharts"></div>
  <div class="wb-bpane" data-pb="check" id="wbCheck"></div>
  <div class="wb-bpane" data-pb="history" id="wbHistory"></div>
  <div class="wb-bpane" data-pb="raster" id="wbRaster"></div>
</div>
<div class="wb-status" id="wbStatus"></div>
<div class="wb-flyout" id="wbFly"></div>`;
    tab.appendChild(wb);
    const vp = $('#wbViewport');
    const sw = $('#studioWrap');
    if (sw) { sw.style.display = ''; vp.insertBefore(sw, vp.firstChild); }
    const rt = $('#resultTable');
    if (rt) { const wrap = rt.parentElement; $('#wbResults').appendChild(wrap); wrap.classList.add('wb-rtable'); }
    const fb = $('#tab-comp .formula-bar'), gw = $('#tab-comp .grid-wrap');
    const rp = $('#wbRaster');
    rp.innerHTML = `<div class="wb-raster-note">${icon('info', 14)} Expert view of the solver input. Every cell is synchronised with the workbench – paste from Excel with Ctrl+V after selecting a cell.</div>`;
    if (fb) rp.appendChild(fb);
    if (gw) { gw.style.display = ''; rp.appendChild(gw); }
    buildSolverPanel();
    buildLibrary();
    wire();
    return true;
  }
  function rbtn(act, ic, label, title) { return `<button class="wb-rb" data-act="${act}" title="${esc(title)}">${icon(ic, 24)}<span>${label}</span></button>`; }
  function pbtn(act, txt, title) { return `<button class="wb-pb" type="button" data-act="${act}" title="${esc(title)}">${txt}</button>`; }
  function vbtn(act, ic, title) { return `<button class="wb-ib" data-act="${act}" title="${esc(title)}">${icon(ic, 16)}</button>`; }

  function rowOf(id) { const e = document.getElementById(id); return e ? (e.closest('.toggle-item') || e) : null; }
  function section(container, id, title, ic, bodyHTML, opts) {
    const sec = document.createElement('div');
    const closed = W.collapsed[id] === undefined ? !!(opts && opts.closed) : !!W.collapsed[id];
    sec.className = 'wb-sec' + (closed ? ' closed' : '') + (opts && opts.cls ? ' ' + opts.cls : '');
    sec.dataset.sec = id;
    sec.innerHTML = `<div class="wb-sec-h">${icon(ic, 15)}<span>${title}</span>${opts && opts.extra ? opts.extra : ''}<i class="wb-sec-c">${icon('chev', 14)}</i></div><div class="wb-sec-b"></div>`;
    const b = sec.querySelector('.wb-sec-b');
    if (typeof bodyHTML === 'string') b.innerHTML = bodyHTML;
    else if (bodyHTML) b.appendChild(bodyHTML);
    sec.querySelector('.wb-sec-h').addEventListener('click', e => { if (e.target.closest('button,select,input')) return; sec.classList.toggle('closed'); W.collapsed[id] = sec.classList.contains('closed'); save(); });
    container.appendChild(sec);
    return b;
  }

  function buildSolverPanel() {
    const box = $('#wbToggles');
    box.innerHTML = '';
    const note = t => `<div class="wb-note">${t}</div>`;
    const bar = document.createElement('div');
    bar.className = 'wb-tglbar';
    bar.innerHTML = '<span>Most used first · advanced settings below</span><button type="button" class="wb-btn" data-all="open">Expand all</button><button type="button" class="wb-btn" data-all="close">Collapse all</button>';
    box.appendChild(bar);
    const t4 = section(box, 't-ptu', 'PTU (power transfer unit)', 'bolt', note('<b>AUTO</b>: runs only if the Green–Yellow pressure difference without PTU exceeds the threshold (A320: 500 psi) · <b>ON</b>: always running · <b>OFF</b>: switched off, no transfer. A change re-solves automatically.'));
    const pr = rowOf('itPtuLogic'), pb = document.getElementById('itPtuLogic');
    if (pr && pb) {
      const seg = document.createElement('div');
      seg.className = 'wb-seg';
      seg.innerHTML = ['AUTO', 'ON', 'OFF'].map(m => `<button type="button" data-ptu="${m}">${m}</button>`).join('');
      pb.style.display = 'none';
      pr.appendChild(seg);
      t4.appendChild(pr);
      const sync = () => { const m = typeof ptuMode === 'function' ? ptuMode() : 'AUTO'; seg.querySelectorAll('[data-ptu]').forEach(b => b.classList.toggle('on', b.dataset.ptu === m)); };
      seg.addEventListener('click', e => { const b = e.target.closest('[data-ptu]'); if (!b) return; if (typeof setPtuMode === 'function') setPtuMode(b.dataset.ptu); sync(); setTimeout(afterValve, 30); });
      new MutationObserver(sync).observe(pb, { childList: true, characterData: true, subtree: true });
      sync();
    }
    { const r = rowOf('itPtuDp'); if (r) t4.appendChild(r); }
    const t5 = section(box, 't-valves', 'Valves (ON / OFF)', 'valve', note('One button per valve cell in the schematic: “Rl_…” (linear resistance, ON = Rl_on, OFF = Rl_off) and “Rk_…” (k<sub>V</sub> valve, ON = Rk_on_0.1 or Rk_on_0.54, OFF = Rk_off).'));
    const list = $('#valveList');
    if (list) t5.appendChild(list);
    const add = document.createElement('div');
    add.className = 'wb-row-btns';
    add.innerHTML = `<button class="wb-btn" data-place="RK">${icon('plus', 14)} Add k<sub>V</sub> valve (Rk_)</button><button class="wb-btn" data-place="RL">${icon('plus', 14)} Add Rl valve (Rl_)</button>`;
    t5.appendChild(add);
    add.querySelectorAll('[data-place]').forEach(b => b.addEventListener('click', () => { W.S.setPlace(b.dataset.place); hint('Click a free cell in the model to place the valve.'); }));
    const t3 = section(box, 't-fluid', 'Fluid and temperature', 'fluid', '');
    const fp = $('#fluidPreset');
    if (fp) { const d = document.createElement('div'); d.className = 'wb-field-full'; d.appendChild(fp); t3.appendChild(d); }
    ['fluidT', 'fluidRho', 'fluidMue'].forEach(id => { const r = rowOf(id); if (r) t3.appendChild(r); });
    const nu = document.createElement('div');
    nu.className = 'wb-kv';
    nu.id = 'wbNu';
    t3.appendChild(nu);
    const fm = $('#fluidModel');
    if (fm) t3.appendChild(fm);
    const t6 = section(box, 't-env', 'Environment and pipes', 'gear', note('Ambient pressure, gravity, pipe wall roughness and the laminar/turbulent transition Reynolds number.'), { closed: true });
    ['pamb', 'grav', 'krough', 'redcrit'].forEach(id => { const r = rowOf(id); if (r) t6.appendChild(r); });
    const t1 = section(box, 't-toggle', 'Valve ON / OFF values (Rl, Rk)', 'gear', note('As in Excel sheet “Comp” · Rl_on/Rl_off and Rk_on/Rk_off are written into the valve cells Rl_…/Rk_… · values go directly into the solver'), { closed: true });
    ['tglRlOn', 'tglRlOff', 'tglRkOn1', 'tglRkOn54', 'tglRkOff'].forEach(id => { const r = rowOf(id); if (r) t1.appendChild(r); });
    const t2 = section(box, 't-iter', 'Iteration controls (solver)', 'solver', note('Only for solver experts – the defaults converge for the A320 network.'), { closed: true });
    ['itLambda', 'itDUcrit', 'itNiter', 'itKReD', 'itProtect', 'itZanke'].forEach(id => { const r = rowOf(id); if (r) t2.appendChild(r); });
    bar.addEventListener('click', e => { const b = e.target.closest('[data-all]'); if (!b) return; const cl = b.dataset.all === 'close'; box.querySelectorAll('.wb-sec').forEach(sec => { sec.classList.toggle('closed', cl); W.collapsed[sec.dataset.sec] = cl; }); save(); });
    box.addEventListener('change', () => setTimeout(() => { renderNu(); renderStatus(); renderTree(); }, 30));
    box.addEventListener('click', e => { const path = e.composedPath ? e.composedPath() : []; if (path.some(n => n && (n.id === 'valveList' || n.id === 'itPtuLogic')) && path.some(n => n && (n.tagName === 'BUTTON' || n.tagName === 'SELECT'))) setTimeout(afterValve, 30); });
    box.addEventListener('change', e => { if (e.target.closest && e.target.closest('#valveList')) setTimeout(afterValve, 30); });
  }

  function buildLibrary() {
    const lib = $('#wbLib');
    const S = W.S;
    lib.innerHTML = '<div class="wb-note">Click a component, then click a free cell, a line or a pipe in the schematic (on a pipe it takes the pipe’s place) – or drag it onto the canvas. Tip: draw the connection first with Line, then drop the component onto the new pipe.</div>' + S.PALETTE.map(([kk]) => {
      const k = S.KIND[kk];
      return `<div class="wb-libc" draggable="true" data-kk="${kk}">${S.symbolSVG(kk, 64, 46)}<div><b>${k.title}</b><small>${LIB_TEXT[kk] || ''}</small><code>${k.prefix}… ${k.fields.map(f => f[0]).join(' ')} ^</code></div></div>`;
    }).join('');
    lib.querySelectorAll('.wb-libc').forEach(c => {
      c.addEventListener('click', () => { S.setPlace(c.dataset.kk); hint('Click a free cell to place: ' + S.KIND[c.dataset.kk].title + ' · Esc cancels'); });
      c.addEventListener('dragstart', e => e.dataTransfer.setData('text/bs-kind', c.dataset.kk));
    });
    const fly = $('#wbFly');
    fly.innerHTML = '<div class="wb-fly-t">Component library</div><div class="wb-fly-g">' + S.PALETTE.map(([kk, lab]) => `<button data-kk="${kk}" title="${esc(S.KIND[kk].title)}">${S.symbolSVG(kk, 54, 38)}<span>${lab}</span></button>`).join('') + '</div>';
    fly.querySelectorAll('[data-kk]').forEach(b => b.addEventListener('click', () => { S.setPlace(b.dataset.kk); fly.classList.remove('open'); hint('Click a free cell to place: ' + S.KIND[b.dataset.kk].title + ' · Esc cancels'); }));
  }

  function wire() {
    const S = W.S;
    $$('.wb-ribbon [data-act], .wb-gtool [data-act], .wb-pctl [data-act], .wb-restore[data-act]').forEach(b => b.addEventListener('click', () => act(b.dataset.act)));
    $$('[data-rt]').forEach(b => b.addEventListener('click', () => { W.tabRt = b.dataset.rt; tabs(); save(); }));
    const sp = $('#wbSplit');
    sp.addEventListener('pointerdown', e => {
      const box = $('.wb-left').getBoundingClientRect();
      sp.setPointerCapture(e.pointerId);
      const mv = ev => { const f = Math.max(0.15, Math.min(0.85, (ev.clientY - box.top) / box.height)); if (W.tabL === 'toggles') W.tabL = W.tabL; W.outline = Math.round(f * 100); $('#wb').style.setProperty('--wb-outline', W.outline + '%'); };
      const up = () => { sp.removeEventListener('pointermove', mv); sp.removeEventListener('pointerup', up); save(); };
      sp.addEventListener('pointermove', mv);
      sp.addEventListener('pointerup', up);
    });
    $('#wbSolve').addEventListener('click', () => window.compute && window.compute());
    $('#wbLibBtn').addEventListener('click', e => { const f = $('#wbFly'); const r = e.currentTarget.getBoundingClientRect(); f.style.left = r.left + 'px'; f.style.top = (r.bottom + 6) + 'px'; f.classList.toggle('open'); e.stopPropagation(); });
    document.addEventListener('click', e => { if (!e.target.closest('#wbFly')) $('#wbFly').classList.remove('open'); });
    $$('[data-tl]').forEach(b => b.addEventListener('click', () => { W.tabL = b.dataset.tl; tabs(); save(); }));
    $$('[data-tr]').forEach(b => b.addEventListener('click', () => { W.tabR = b.dataset.tr; tabs(); save(); crumb(); }));
    $$('[data-tb]').forEach(b => b.addEventListener('click', () => { W.tabB = b.dataset.tb; W.rasterBig = rasterBigFor(); applyLayout(); markTools(); tabs(); save(); if (W.tabB === 'charts') renderCharts(); if (W.tabB === 'raster' && W.S && W.S.refreshGrid && W.S.state.gridDirty) W.S.refreshGrid(); }));
    $('#wbSearch').addEventListener('input', e => { W.search = e.target.value.trim().toLowerCase(); renderTree(); });
    const handle = $('#wbBHandle');
    handle.addEventListener('pointerdown', e => {
      const startY = e.clientY, startH = $('#wbBottom').offsetHeight;
      handle.setPointerCapture(e.pointerId);
      const mv = ev => { W.rasterBig = 0; W.bottomH = Math.max(120, Math.min(window.innerHeight * 0.7, startH - (ev.clientY - startY))); applyLayout(); };
      const up = () => { handle.removeEventListener('pointermove', mv); handle.removeEventListener('pointerup', up); save(); markTools(); S.fit(); };
      handle.addEventListener('pointermove', mv);
      handle.addEventListener('pointerup', up);
    });
    const rb = $('#resultBody');
    if (rb) rb.addEventListener('click', e => { const tr = e.target.closest('tr'); if (!tr) return; const name = (tr.cells[0] || {}).textContent; const k = keyOfName(name && name.trim()); if (k) S.focusKey(k, 1.0); const nn = (tr.cells[16] || {}).textContent; if (!k && nn) { const kn = keyOfName(nn.trim()); if (kn) S.focusKey(kn, 1.0); } });
    document.addEventListener('keydown', e => {
      if (!$('#tab-comp').classList.contains('active')) return;
      if (window.bohemeGridActive && window.bohemeGridActive()) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); S.undo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); S.redo(); }
      else if (e.key === 'Escape') { S.setTool('select'); S.select(null); S.highlight(null); W.hl = null; hint(''); }
      else if (e.key === 'Delete' && W.sel) { S.commit([[W.sel, null]], 'Deleted ' + nameOfKey(W.sel)); S.select(null); }
      else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        const k = e.key.toLowerCase();
        if (k === 'v') act('select'); else if (k === 'w') act('wire'); else if (k === 'n') act('node'); else if (k === 'e') act('erase'); else if (k === 'f') act('fit'); else if (k === 'm') act('focus'); else if (k === 'r' && W.sel) S.rotateSel();
      }
    });
    S.on('select', k => { W.sel = k; if (k) { W.tabR = 'props'; tabs(); } renderProps(); renderTree(); crumb(); });
    S.on('change', label => { addHistory('edit', label || 'Edited the schematic'); scheduleRefresh(); });
    S.on('redraw', () => scheduleRefresh());
    S.on('results', r => { renderAll(); });
    S.on('tool', t => { if (t && t.tool === 'select') hint(''); markTools(t); const wb = document.getElementById('wb'); if (wb) { wb.classList.toggle('wb-tool-on', !!t && t.tool !== 'select'); wb.classList.toggle('wb-tool-wire', !!t && t.tool === 'wire'); } });
    S.on('view', v => { const z = $('#wbZoom'); if (z) z.textContent = Math.round(v.k * 100) + ' %'; });
    const si = $('#statusInfo');
    if (si) new MutationObserver(() => { W.lastStatus = si.textContent; renderStatus(); const bt = $('#wbBusyTxt'); if (bt && W.busyFirst && W.lastStatus) bt.textContent = W.lastStatus; }).observe(si, { childList: true, characterData: true, subtree: true });
    if (typeof window.compute === 'function' && !window.compute.__wb) {
      const orig = window.compute;
      const wrapped = async function () {
        const first = (typeof pyodide === 'undefined' || !pyodide);
        busy(true, first);
        W.solving = true; renderStatus();
        const t0 = performance.now();
        try { await orig.apply(this, arguments); } finally {
          busy(false);
          W.solving = false;
          const r = (typeof loadedResults !== 'undefined') ? loadedResults : null;
          setTimeout(() => { renderValidation(); const v = W.lastVal || []; addHistory('solve', `Validation after solve: ${v.length} checks, ${v.filter(x => x.st === 'fail').length} failed, ${v.filter(x => x.st === 'warn').length} warnings`); }, 400);
          if (r) addHistory('solve', `Solved: ${r.ncomp} components, ${r.nnode} nodes, ${r.iterations} iterations, residual ${Number(r.residual).toExponential(2)} (${((performance.now() - t0) / 1000).toFixed(1)} s)`);
          renderStatus();
        }
      };
      wrapped.__wb = true;
      window.compute = wrapped;
    }
    const ft = $('#fluidT'), fps = $('#fluidPreset');
    [ft, fps].forEach(x => x && x.addEventListener('change', () => { addHistory('fluid', 'Fluid: ' + fluidLabel() + ' at ' + (ft ? ft.value : '') + ' °C'); setTimeout(() => { renderNu(); renderStatus(); renderProps(); }, 30); }));
    window.addEventListener('resize', () => { if (W.tabB === 'raster') W.rasterBig = rasterBigFor(); applyLayout(); });
    const vp = $('#wbViewport');
    vp.addEventListener('contextmenu', e => { if (e.target.closest('.wb-grid2d')) e.preventDefault(); });
    vp.addEventListener('pointerdown', e => {
      const gw = e.target.closest('.wb-grid2d') && $('#wbGrid2d .grid-wrap');
      if (!gw || (e.button !== 1 && e.button !== 2)) return;
      e.preventDefault();
      const x0 = e.clientX, y0 = e.clientY, sl = gw.scrollLeft, stp = gw.scrollTop;
      gw.style.cursor = 'grabbing';
      const mv = ev => { gw.scrollLeft = sl - (ev.clientX - x0); gw.scrollTop = stp - (ev.clientY - y0); };
      const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); gw.style.cursor = ''; };
      window.addEventListener('pointermove', mv);
      window.addEventListener('pointerup', up);
    });
  }

  function busy(on, first) {
    const vp = $('#wbViewport');
    if (!vp) return;
    clearTimeout(W.busyT);
    if (!on) { const o = $('#wbBusy'); if (o) { o.classList.add('out'); setTimeout(() => o.remove(), 250); } W.busyFirst = false; return; }
    W.busyFirst = first;
    W.busyT = setTimeout(() => {
      if (!W.solving || $('#wbBusy')) return;
      const o = document.createElement('div');
      o.id = 'wbBusy';
      o.className = 'wb-busy';
      o.innerHTML = `<div class="wb-ring"></div><b>${first ? 'Starting the Python solver' : 'Solving the network'}</b><span id="wbBusyTxt">${first ? 'Pyodide and NumPy are loaded once per visit (about 10 MB) …' : 'Newton iteration with the BOHEME thesis solver …'}</span>`;
      vp.appendChild(o);
    }, first ? 0 : 250);
  }

  function act(a) {
    const S = W.S;
    if (a === 'select' || a === 'wire' || a === 'node' || a === 'erase') { S.setTool(a); hint({ select: '', wire: 'Drag from a node or component to where the new line should go – it may have one bend. A pipe and, at a free end, a new node are added automatically. Green = possible, red = not possible (reason shown here).', node: 'Click a free cell to place a node.', erase: 'Click cells to erase them.' }[a]); }
    else if (a === 'nav-pan' || a === 'nav-rot') { if (window.BohemeScene3D) BohemeScene3D.setNav(a === 'nav-pan' ? 'pan' : 'rotate'); }
    else if (a === 'zin' && $('#wbViewport').classList.contains('wb-is-grid')) { W.gz = Math.min(2, (W.gz || 1) * 1.15); const g = $('#grid'); if (g) g.style.zoom = W.gz; }
    else if (a === 'zout' && $('#wbViewport').classList.contains('wb-is-grid')) { W.gz = Math.max(0.4, (W.gz || 1) / 1.15); const g = $('#grid'); if (g) g.style.zoom = W.gz; }
    else if (a === 'fit' && $('#wbViewport').classList.contains('wb-is-grid')) { W.gz = 1; const g = $('#grid'); if (g) g.style.zoom = 1; }
    else if (a === 'zin') { if (window.BohemeScene3D && BohemeScene3D.active()) BohemeScene3D.zoomBy(1.3); else S.zoomBy(1.25); }
    else if (a === 'zout') { if (window.BohemeScene3D && BohemeScene3D.active()) BohemeScene3D.zoomBy(0.77); else S.zoomBy(0.8); }
    else if (a === 'fit') { if (window.BohemeScene3D && BohemeScene3D.active()) BohemeScene3D.fit(); else S.fit(); }
    else if (a === 'focus') { document.getElementById('wb').classList.toggle('wb-focus'); applyLayout(); setTimeout(() => S.fit(), 80); }
    else if (a === 'card') { W.card = !W.card; save(); renderCard(); markTools(); }
    else if (a === 'probes' || a === 'labels') { W[a + 'Off'] = !W[a + 'Off']; save(); markTools(); if (window.BohemeScene3D) BohemeScene3D.rebuild(); }
    else if (a.startsWith('v-')) { if (window.BohemeScene3D && BohemeScene3D.active()) BohemeScene3D.view(a.slice(2)); else S.fit(); }
    else if (a === 'anim') { S.setAnim(!S.state.anim); markTools(); }
    else if (a.startsWith('m-')) setMode(a.slice(2));
    else if (a === 'undo') S.undo();
    else if (a === 'cleanup') { const lw = looseWires(), ln = looseNodes(); if (!lw.length && !ln.length) hint('Nothing to clean – every line and every node is connected.'); else { const parts = []; if (lw.length) parts.push(`${lw.length} loose line cell${lw.length > 1 ? 's' : ''}`); if (ln.length) parts.push(`${ln.length} unconnected node${ln.length > 1 ? 's' : ''}`); S.commit([...lw, ...ln].map(k => [k, null]), 'Removed ' + parts.join(' and ')); hint(`Removed ${parts.join(' and ')} (Undo brings them back).`); } }
    else if (a === 'redo') S.redo();
    else if (a === 'open') { const fi = $('#fileInput'); if (fi) { if (fi.parentElement !== document.body) document.body.appendChild(fi); fi.value = ''; fi.click(); } }
    else if (a === 'save') { if (typeof saveDataToFile === 'function') saveDataToFile(); addHistory('file', 'Saved the project file'); }
    else if (a === 'paste') { if (typeof openPasteDialog === 'function') openPasteDialog(); }
    else if (a === 'csv') { if (typeof exportResultsCSV === 'function') exportResultsCSV(); }
    else if (a === 'toggleL') { const wbE = $('#wb'); if (wbE.classList.contains('wb-focus')) { wbE.classList.remove('wb-focus'); W.hideL = false; W.hideB = true; } else W.hideL = !W.hideL; applyLayout(); save(); setTimeout(() => S.fit(), 80); }
    else if (a === 'toggleR') { W.hideR = !W.hideR; applyLayout(); save(); setTimeout(() => S.fit(), 80); }
    else if (a === 'toggleB') { const wbE = $('#wb'); if (wbE.classList.contains('wb-focus')) { wbE.classList.remove('wb-focus'); W.hideB = false; W.hideL = true; } else W.hideB = !W.hideB; applyLayout(); save(); setTimeout(() => S.fit(), 80); }
    else if (a === 'lw-' || a === 'lw+') { W.leftW = stepSize(W.leftW || 'M', a.endsWith('+') ? 1 : -1); W.hideL = false; applyLayout(); save(); markTools(); setTimeout(() => S.fit(), 80); }
    else if (a === 'bh-' || a === 'bh+') { W.bottomH = BOTTOM_H[stepSize(bottomSize(), a.endsWith('+') ? 1 : -1)](); W.hideB = false; W.rasterBig = 0; applyLayout(); save(); markTools(); setTimeout(() => S.fit(), 80); }
    else if (a === 'sizeL') { W.leftW = nextSize(W.leftW || 'M'); W.hideL = false; applyLayout(); save(); markTools(); setTimeout(() => S.fit(), 80); }
    else if (a === 'sizeB') { const z = nextSize(bottomSize()); W.bottomH = BOTTOM_H[z](); W.hideB = false; W.rasterBig = 0; applyLayout(); save(); markTools(); setTimeout(() => S.fit(), 80); }
  }
  const LEFT_W = { S: 'min(280px,34vw)', M: 'min(400px,42vw)', L: 'min(560px,55vw)' };
  const BOTTOM_H = { S: () => 130, M: () => 210, L: () => Math.round(window.innerHeight * 0.5) };
  function nextSize(z) { return { S: 'M', M: 'L', L: 'S' }[z] || 'M'; }
  function stepSize(z, d) { const o = ['S', 'M', 'L']; const i = Math.max(0, o.indexOf(z)); return o[Math.min(2, Math.max(0, i + d))]; }
  function bottomSize() { const h = W.bottomH || 190; return h < 170 ? 'S' : h < window.innerHeight * 0.38 ? 'M' : 'L'; }

  function setMode(m) { W.mode = m; save(); W.S.setColorMode(m); markTools(); renderCard(); }
  function markTools(t) {
    const S = W.S, st = S.state;
    const tool = st.tool;
    $$('[data-act="select"],[data-act="wire"],[data-act="node"],[data-act="erase"]').forEach(b => b.classList.toggle('on', b.dataset.act === tool));
    $$('#wbModes [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === W.mode));
    $$('[data-act^="m-"]').forEach(b => b.classList.toggle('on', b.dataset.act === 'm-' + W.mode));
    $$('[data-act="anim"]').forEach(b => b.classList.toggle('on', st.anim));
    const in2d = !!($('#wbViewport') && $('#wbViewport').classList.contains('wb-is-grid'));
    const only3d = (b, on) => { b.classList.toggle('on', !in2d && on); b.disabled = in2d; if (in2d) b.dataset.t0 = b.dataset.t0 || b.title, b.title = 'Only in the 3D view – the 2D view shows the cell grid'; else if (b.dataset.t0) b.title = b.dataset.t0; };
    $$('[data-act="card"]').forEach(b => only3d(b, W.card));
    $$('[data-act="probes"]').forEach(b => only3d(b, !W.probesOff));
    $$('[data-act="labels"]').forEach(b => only3d(b, !W.labelsOff));
    const focusOn = !!($('#wb') && $('#wb').classList.contains('wb-focus'));
    $$('.wb-ribbon [data-act="toggleL"]').forEach(b => b.classList.toggle('on', !W.hideL && !focusOn));
    $$('.wb-ribbon [data-act="toggleB"]').forEach(b => b.classList.toggle('on', !W.hideB && !focusOn));
    $$('[data-act="sizeL"] span').forEach(e => { e.textContent = 'Outline ' + (W.leftW || 'M'); });
    $$('[data-act="sizeB"] span').forEach(e => { e.textContent = 'Tables ' + bottomSize(); });
    $$('[data-act="lw-"]').forEach(b => { b.disabled = (W.leftW || 'M') === 'S'; });
    $$('[data-act="lw+"]').forEach(b => { b.disabled = (W.leftW || 'M') === 'L'; });
    $$('[data-act="bh-"]').forEach(b => { b.disabled = bottomSize() === 'S'; });
    $$('[data-act="bh+"]').forEach(b => { b.disabled = bottomSize() === 'L'; });
    $$('[data-act="focus"]').forEach(b => b.classList.toggle('on', $('#wb').classList.contains('wb-focus')));
    if (tool === 'place' && st.place) hint('Click a free cell to place: ' + S.KIND[st.place].title + ' · Esc cancels');
  }
  function hint(t) { const h = $('#wbHint'); if (h) { h.innerHTML = t ? icon('info', 14) + ' ' + esc(t) : ''; h.classList.toggle('on', !!t); } }
  function tabs() {
    W.tabRt = W.tabRt || 'home';
    if (W.tabR === 'solver') W.tabR = 'props';
    $$('[data-rt]').forEach(b => b.classList.toggle('on', b.dataset.rt === W.tabRt));
    $$('[data-rtab]').forEach(g => g.classList.toggle('vis', g.dataset.rtab === W.tabRt));
    $$('[data-tl]').forEach(b => b.classList.toggle('on', b.dataset.tl === W.tabL));
    $$('[data-pl]').forEach(p => p.classList.toggle('on', p.dataset.pl === W.tabL));
    applyLayout();
    $$('[data-tr]').forEach(b => b.classList.toggle('on', b.dataset.tr === W.tabR));
    $$('[data-pr]').forEach(p => p.classList.toggle('on', p.dataset.pr === W.tabR));
    $$('[data-tb]').forEach(b => b.classList.toggle('on', b.dataset.tb === W.tabB));
    $$('[data-pb]').forEach(p => p.classList.toggle('on', p.dataset.pb === W.tabB));
    const ba = $('#wbBActions');
    if (ba) ba.innerHTML = W.tabB === 'results' ? `<button class="wb-btn" data-bact="csv">${icon('csv', 14)} Export CSV</button>` : W.tabB === 'history' ? `<button class="wb-btn" data-bact="clearh">Clear</button>` : '';
    if (ba) ba.querySelectorAll('[data-bact]').forEach(b => b.addEventListener('click', () => { if (b.dataset.bact === 'csv') act('csv'); else { W.history = []; renderHistory(); } }));
  }
  function applyLayout() {
    const wb = $('#wb');
    if (!wb) return;
    const hd = document.querySelector('header');
    wb.style.setProperty('--wb-top', (hd ? hd.offsetHeight : 56) + 'px');
    wb.style.setProperty('--wb-bottom-h', ((W.tabB === 'raster' && W.rasterBig) ? W.rasterBig : (W.bottomH || 190)) + 'px');
    wb.style.setProperty('--wb-outline', (W.outline || 52) + '%');
    if (W.leftW && LEFT_W[W.leftW]) wb.style.setProperty('--wb-left-w', LEFT_W[W.leftW]); else wb.style.removeProperty('--wb-left-w');
    wb.classList.toggle('wb-tgl-full', W.tabL === 'toggles');
    wb.classList.toggle('wb-hide-l', !!W.hideL);
    wb.classList.toggle('wb-hide-r', !!W.hideR);
    wb.classList.toggle('wb-hide-b', !!W.hideB);
    if (W.S && W.S.state) markTools();
  }

  function model() { return W.S.state.model; }
  function results() { const st = W.S.state; return st.results && !st.stale ? st.results : null; }
  function resOf(name) { const r = results(); return r ? (r.components || []).find(c => String(c.name).trim() === name) : null; }
  function nodeRes(name) { const r = results(); return r ? (r.nodes || []).find(n => String(n.id).trim().toUpperCase() === String(name).toUpperCase()) : null; }
  function keyOfName(name) { if (!name) return null; const M = model(); if (!M) return null; const c = M.comps.find(x => x.name === name); if (c) return c.cell.key; const n = M.nodes.find(x => x.name.toUpperCase() === name.toUpperCase()); return n ? n.cell.key : null; }
  function nameOfKey(k) { const t = (typeof D !== 'undefined' && D[k]) || ''; return String(t).trim().split(/\s+/)[0] || k; }
  function cellName(k) { const [r, c] = k.split(',').map(Number); return typeof cn === 'function' ? cn(r, c) : k; }
  function catOf(kk) { for (const id in CAT) if (CAT[id].kinds.includes(kk)) return id; return 'lines'; }
  function fluidLabel() { const f = window.BohemeFluid; if (!f) return 'Fluid'; const p = f.PRESETS[f.state.id]; return p ? p.label.replace(/ – BOHEME default/, '') : 'Custom fluid'; }

  function circuits() {
    const M = model();
    const parent = new Map();
    const find = x => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
    const add = x => { if (!parent.has(x)) parent.set(x, x); };
    const union = (a, b) => { add(a); add(b); const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb); };
    for (const c of M.comps) {
      const ns = c.ends.map(e => String(e.node.text).split(/\s+/)[0].toUpperCase()).filter(n => n !== 'S');
      ns.forEach(add);
      if (ns.length === 2) union(ns[0], ns[1]);
    }
    const groups = new Map();
    for (const c of M.comps) {
      const ns = c.ends.map(e => String(e.node.text).split(/\s+/)[0].toUpperCase()).filter(n => n !== 'S');
      if (!ns.length) continue;
      const r = find(ns[0]);
      if (!groups.has(r)) groups.set(r, { comps: [], nodes: new Set() });
      groups.get(r).comps.push(c);
      ns.forEach(n => groups.get(r).nodes.add(n));
    }
    const list = [...groups.values()].filter(g => g.comps.length > 1).sort((a, b) => b.comps.length - a.comps.length);
    return list.map((g, i) => {
      const pumps = g.comps.filter(c => CAT.pumps.kinds.includes(c.kk)).map(c => c.name);
      const keys = g.comps.map(c => c.cell.key).concat(M.nodes.filter(n => g.nodes.has(n.name.toUpperCase())).map(n => n.cell.key));
      return { id: 'circ' + i, title: 'Circuit ' + (i + 1) + (pumps.length ? ' · ' + pumps.slice(0, 2).join(', ') + (pumps.length > 2 ? '…' : '') : ''), comps: g.comps, keys };
    });
  }

  function itemMeta(c) {
    const r = resOf(c.name);
    if (r) return fmt(Math.abs(Number(r.q)), 2) + ' m³/h';
    const v = W.S.fieldValues(c.kk, c.tok) || [];
    const f = (W.S.KIND[c.kk] || { fields: [] }).fields;
    return f.slice(0, 2).map((x, i) => (Number.isFinite(v[i]) ? +Number(v[i]).toPrecision(4) : '–') + (x[2] && x[2] !== '–' ? ' ' + x[2] : '')).join(' · ');
  }

  const STAT = {
    ok: '<svg class="wb-stat" viewBox="0 0 12 12"><path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#2e7d32" stroke-width="2"/></svg>',
    need: '<svg class="wb-stat" viewBox="0 0 12 12"><path d="M7 1L2.5 7H6l-1 4 4.5-6H6z" fill="#f2b600" stroke="#8a6500" stroke-width=".6"/></svg>',
    err: '<svg class="wb-stat" viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6" stroke="#c62828" stroke-width="2"/></svg>',
    none: '<svg class="wb-stat" viewBox="0 0 12 12"></svg>'
  };
  function renderTree() {
    const box = $('#wbTree');
    const M = model();
    if (!box || !M) return;
    const S = W.S;
    const q = W.search;
    const match = t => !q || String(t).toLowerCase().includes(q);
    const vs = typeof ValveRegistry !== 'undefined' ? ValveRegistry.valves : new Map();
    const solved = !!results();
    const hasErr = M.comps.some(c => c.error);
    const solStat = hasErr ? 'err' : solved ? 'ok' : 'need';
    let h = '';
    W._groupKeys = {};
    const open = id => !W.collapsed['t-' + id];
    const branch = (id, ic, title, meta, stat, inner, attrs) => {
      h += `<div class="wb-tg${open(id) ? ' open' : ''}" data-g="${id}"><div class="wb-ti${attrs && attrs.hl ? ' hl' : ''}" ${attrs && attrs.data ? attrs.data : `data-tog="${id}"`}><i class="wb-tw">${icon('chev', 11)}</i>${STAT[stat || 'none']}${icon(ic, 15)}<span>${title}</span>${meta ? `<em>${meta}</em>` : ''}${attrs && attrs.eye !== undefined ? `<button class="wb-eye${attrs.eye ? ' off' : ''}" data-eye="${id}" title="Show / hide in the graphics window">${icon(attrs.eye ? 'eyeoff' : 'eye', 13)}</button>` : ''}</div><div class="wb-tc">`;
      inner();
      h += '</div></div>';
    };
    const leaf = (attrs, stat, iconHTML, title, meta, cls) => { h += `<div class="wb-ti wb-leaf${cls || ''}" ${attrs}><i class="wb-tw"></i>${STAT[stat || 'none']}${iconHTML}<span>${title}</span>${meta ? `<em>${meta}</em>` : ''}</div>`; };
    const group = (gid, title, ic, list, keys, render) => {
      W._groupKeys[gid] = keys;
      branch(gid, ic, title, String(list.length), list.some(x => x.error) ? 'err' : 'ok', () => list.forEach(render), { eye: W.hiddenGroups.has(gid), hl: W.hl && W.hl.id === gid, data: `data-gk="${gid}"` });
    };
    branch('project', 'project', 'Project', '', 'none', () => {
      branch('model', 'project', 'Model (A320 hydraulic network)', '', hasErr ? 'err' : 'ok', () => {
        leaf('data-goto="solver"', 'ok', icon('fluid', 15), 'Fluid Properties', esc(fluidLabel().split(' (')[0]));
        branch('network', 'nodes', 'Network', `${M.comps.length} components`, hasErr ? 'err' : 'ok', () => {
          const circ = circuits().filter(c => !q || c.comps.some(x => match(x.name)));
          W._circ = Object.fromEntries(circ.map(c => [c.id, c.keys]));
          group('circuits', 'Circuits', 'circuit', circ, circ.flatMap(c => c.keys), c => leaf(`data-hl="${c.id}"`, 'ok', icon('circuit', 14), esc(c.title), String(c.comps.length), W.hl && W.hl.id === c.id ? ' hl' : ''));
          for (const id in CAT) {
            const comps = M.comps.filter(c => catOf(c.kk) === id && match(c.name)).sort((x, y) => x.name.localeCompare(y.name, undefined, { numeric: true }));
            group(id, CAT[id].title, CAT[id].icon, comps, comps.map(c => c.cell.key), c => {
              const v = vs.get(c.name);
              leaf(`data-k="${c.cell.key}"`, c.error ? 'err' : 'ok', S.symbolSVG(c.kk, 26, 18), esc(c.name) + (v ? ` <b class="wb-vs ${v.open ? 'on' : 'off'}">${v.open ? 'open' : 'closed'}</b>` : ''), esc(itemMeta(c)), (W.sel === c.cell.key ? ' sel' : '') + (c.error ? ' err' : ''));
            });
          }
          const nodes = M.nodes.filter(n => match(n.name)).sort((x, y) => x.name.localeCompare(y.name, undefined, { numeric: true }));
          group('nodes', 'Nodes & Reservoirs', 'nodes', nodes, nodes.map(n => n.cell.key), n => {
            const r = nodeRes(n.name);
            leaf(`data-k="${n.cell.key}"`, 'ok', S.nodeSVG(n.name[0].toUpperCase() === 'S', 15), esc(n.name), r ? fmt(Number(r.ptot), 2) + ' bar' : n.nr ? 'set ' + fmt(n.pset, 1) + ' bar' : 'z ' + fmt(n.z, 2) + ' m', W.sel === n.cell.key ? ' sel' : '');
          });
        });
        branch('analysis', 'solver', 'Steady-State Hydraulics (A)', '', solStat, () => {
          leaf('data-goto="solver"', 'ok', icon('gear', 15), 'Analysis Settings', 'λU ' + esc(($('#itLambda') || {}).value || '') + ' · niter ' + esc(($('#itNiter') || {}).value || ''));
          branch('solution', 'bolt', 'Solution (A6)', solved ? 'solved' : '', solStat, () => {
            const K = kpis();
            leaf('data-goto="analysis"', solStat, icon('info', 15), 'Solution Information', K ? K.it + ' iterations' : '');
            [['p', 'pressure', 'Total Pressure', K ? fmt(K.pmin, 1) + ' … ' + fmt(K.pmax, 1) + ' bar' : ''], ['u', 'speed', 'Flow Velocity', K ? 'max ' + fmt(K.umax, 2) + ' m/s' : ''], ['q', 'flow', 'Volume Flow', K ? 'pumps ' + fmt(K.qpump, 2) + ' m³/h' : '']].forEach(([m, ic, t, meta]) => leaf(`data-res="${m}"`, solved ? 'ok' : 'need', icon(ic, 15), t, meta, W.mode === m && solved ? ' sel' : ''));
          });
        });
      });
    });
    box.innerHTML = h;
    box.querySelectorAll('[data-tog]').forEach(el => el.addEventListener('click', () => { const g = el.parentElement; g.classList.toggle('open'); W.collapsed['t-' + g.dataset.g] = !g.classList.contains('open'); save(); }));
    box.querySelectorAll('[data-gk]').forEach(el => el.addEventListener('click', e => {
      if (e.target.closest('[data-eye]')) return;
      const g = el.parentElement;
      if (e.target.closest('.wb-tw')) { g.classList.toggle('open'); W.collapsed['t-' + g.dataset.g] = !g.classList.contains('open'); save(); return; }
      const gid = el.dataset.gk;
      if (W.hl && W.hl.id === gid) { W.hl = null; S.highlight(null); } else { W.hl = { id: gid }; S.highlight(W._groupKeys[gid]); }
      renderTree();
    }));
    box.querySelectorAll('[data-eye]').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      const g = b.dataset.eye;
      if (W.hiddenGroups.has(g)) W.hiddenGroups.delete(g); else W.hiddenGroups.add(g);
      const dim = new Set();
      W.hiddenGroups.forEach(id => (W._groupKeys[id] || []).forEach(k => dim.add(k)));
      S.state.dim = dim;
      S.redraw();
    }));
    box.querySelectorAll('[data-hl]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.hl;
      if (W.hl && W.hl.id === id) { W.hl = null; S.highlight(null); } else { W.hl = { id }; S.highlight(W._circ[id]); }
      renderTree();
    }));
    box.querySelectorAll('[data-k]').forEach(el => el.addEventListener('click', () => S.focusKey(el.dataset.k, 0.95)));
    box.querySelectorAll('[data-goto]').forEach(el => el.addEventListener('click', () => { if (el.dataset.goto === 'solver') { W.tabL = 'toggles'; } else { W.tabR = el.dataset.goto; } tabs(); save(); crumb(); }));
    box.querySelectorAll('[data-res]').forEach(el => el.addEventListener('click', () => { setMode(el.dataset.res); W.tabR = 'analysis'; tabs(); save(); crumb(); renderTree(); }));
  }

  function propHead(svg, title, sub, badges) {
    return `<div class="wb-ph"><div class="wb-ph-ic">${svg}</div><div class="wb-ph-t"><b>${esc(title)}</b><small>${sub}</small><div class="wb-badges">${badges || ''}</div></div></div>`;
  }
  function metricRow(label, val, unit, frac, cls) {
    return `<div class="wb-met"><span>${label}</span><b>${val}<small> ${unit}</small></b>${frac != null ? `<i class="wb-mbar ${cls || ''}"><s style="width:${Math.max(2, Math.min(100, frac * 100)).toFixed(1)}%"></s></i>` : ''}</div>`;
  }

  function renderProps() {
    const box = $('#wbProps');
    if (!box) return;
    const S = W.S;
    const k = W.sel;
    const t = k && typeof D !== 'undefined' ? D[k] : null;
    box.innerHTML = '';
    if (!t) return renderOverview(box);
    if (S.isComponentText(t)) return renderComp(box, k, t);
    if (S.isNodeText(t)) return renderNode(box, k, t);
    box.innerHTML = propHead(icon('wire', 30), S.isWireText(t) ? 'Connection line' : 'Text cell', 'Cell ' + cellName(k)) + `<div class="wb-sec"><div class="wb-sec-b"><div class="wb-note">Raw cell content: <code>${esc(t)}</code></div><button class="wb-btn danger" id="wbDel">${icon('trash', 14)} Delete</button></div></div>`;
    $('#wbDel').addEventListener('click', () => { S.commit([[k, null]], 'Deleted line at ' + cellName(k)); S.select(null); });
  }

  function renderComp(box, k, t) {
    const S = W.S;
    const tok = S.parseTok(t);
    const kk = S.kindKey(tok.name);
    const info = S.KIND[kk];
    const comp = model() && model().comps.find(c => c.cell.key === k);
    const vs = typeof ValveRegistry !== 'undefined' ? ValveRegistry.valves.get(tok.name) : null;
    const r = resOf(tok.name);
    const fam = info ? { pipe: 'Line', res: 'Resistance', valve: 'Valve', pump: 'Pump', actuator: 'Consumer' }[info.family] : 'Unknown';
    let badges = `<i class="wb-bdg">${fam}</i>`;
    if (vs) badges += `<i class="wb-bdg ${vs.open ? 'ok' : 'bad'}">${vs.open ? 'open' : 'closed'}</i>`;
    if (comp && comp.error) badges += `<i class="wb-bdg bad">${esc(comp.error)}</i>`;
    if (r) badges += `<i class="wb-bdg ok">solved</i>`;
    else if (S.state.stale) badges += '<i class="wb-bdg warn">result outdated</i>';
    box.innerHTML = propHead(S.symbolSVG(kk || '?', 70, 50), tok.name, (info ? info.title : 'Unknown component') + ' · cell ' + cellName(k), badges);
    const g = section(box, 'p-general', 'General', 'info', '');
    g.innerHTML = `<div class="wb-f"><label>Name</label><input id="wbName" value="${esc(tok.name)}"></div>
<div class="wb-f"><label>Type</label><div class="wb-ro">${info ? info.title : '–'}</div></div>
<div class="wb-f"><label>Orientation</label><div class="wb-seg" id="wbOr">${['^', '>', 'v', '<'].map(o => `<button data-o="${o}" class="${(tok.orient || '^') === o ? 'on' : ''}">${{ '^': '↑', '>': '→', 'v': '↓', '<': '←' }[o]}</button>`).join('')}</div></div>`;
    const p = section(box, 'p-params', 'Parameters', 'gear', '');
    const vals = info ? S.fieldValues(kk, tok) : tok.nums;
    if (info) p.innerHTML = info.fields.map((f, i) => `<div class="wb-f"><label>${f[1]}</label><div class="wb-in"><input data-i="${i}" value="${vals[i] != null ? +Number(vals[i]).toPrecision(10) : f[3]}"><span>${f[2] === '–' ? '' : f[2]}</span></div></div>`).join('');
    else p.innerHTML = '<div class="wb-note">Unknown component type – edit the token in the cell grid.</div>';
    const di = info ? info.fields.findIndex(f => f[0] === 'd' && f[2] === 'mm') : -1;
    if (di >= 0 && typeof isoSel === 'function' && typeof ISO_OD !== 'undefined') {
      const cur = Number(vals[di]);
      const grp = (tag, cls) => cls ? `<optgroup label="${tag} – ${esc(cls.lbl)}">${Object.keys(cls.wt).map(dn => { const id = ISO_OD[dn] - 2 * cls.wt[dn]; return `<option value="${id.toFixed(2)}">dash ${dn} · OD ${ISO_OD[dn].toFixed(2)} × ${cls.wt[dn].toFixed(2)} → ID ${id.toFixed(2)} mm</option>`; }).join('')}</optgroup>` : '';
      const hpC = isoSel('HP'), lpC = isoSel('LP');
      const row = document.createElement('div');
      row.className = 'wb-f';
      row.innerHTML = `<label title="Pick a standard tube – sets the inner diameter d to its ID">ISO 8575 tube</label><select id="wbDash" style="min-width:0;width:100%"><option value="">custom d (no standard tube)</option>${grp('HP pressure lines', hpC)}${grp('LP suction / return', lpC)}</select>`;
      p.appendChild(row);
      const sel = row.querySelector('select');
      let best = -1, bd = 0.05;
      [...sel.options].forEach((o, i) => { if (o.value && Math.abs(Number(o.value) - cur) < bd) { bd = Math.abs(Number(o.value) - cur); best = i; } });
      sel.selectedIndex = best >= 0 ? best : 0;
      sel.addEventListener('change', () => { if (!sel.value) return; const inp = $$('input[data-i]', p)[di]; inp.value = sel.value; apply(); });
    }
    const apply = () => {
      const nm = $('#wbName').value.trim() || tok.name;
      if (S.kindOf(nm) !== S.kindOf(tok.name)) { $('#wbName').classList.add('bad'); hint('The name must keep its type prefix (e.g. R… for a pipe).'); return; }
      if (nm.toUpperCase() !== tok.name.toUpperCase() && Object.keys(D).some(q => q !== k && String(D[q] || '').trim().split(/\s+/)[0].toUpperCase() === nm.toUpperCase())) { $('#wbName').classList.add('bad'); hint(`The name ${nm} already exists – every component needs its own name.`); return; }
      const nv = info ? $$('input[data-i]', p).map(i => Number(String(i.value).replace(',', '.'))) : tok.nums;
      if (nv.some(v => !Number.isFinite(v))) { $$('input[data-i]', p).forEach(i => i.classList.toggle('bad', !Number.isFinite(Number(String(i.value).replace(',', '.'))))); return; }
      S.commit([[k, S.buildTok(nm, nv, tok.orient, tok.rest)]], 'Changed ' + nm);
    };
    $('#wbName').addEventListener('change', apply);
    $$('input[data-i]', p).forEach(i => i.addEventListener('change', apply));
    $$('#wbOr [data-o]').forEach(b => b.addEventListener('click', () => S.commit([[k, S.buildTok(tok.name, info ? S.fieldValues(kk, tok) : tok.nums, b.dataset.o, tok.rest)]], 'Rotated ' + tok.name)));
    const cs = section(box, 'p-conn', 'Connection', 'nodes', '');
    if (comp && comp.ends.length === 2) {
      cs.innerHTML = `<div class="wb-conn">${comp.ends.map((e, i) => { const nm = String(e.node.text).split(/\s+/)[0]; const nr = nodeRes(nm); return `<button class="wb-chip" data-k="${e.node.key}">${W.S.nodeSVG(nm[0].toUpperCase() === 'S', 16)}<b>${esc(nm)}</b>${nr ? `<small>${fmt(Number(nr.ptot), 1)} bar</small>` : ''}</button>${i === 0 ? `<span class="wb-arrow">${icon('chev', 16)}</span>` : ''}`; }).join('')}</div>${r ? `<div class="wb-note">Flow direction: <b>${Number(r.q) >= 0 ? esc(r.n1) + ' → ' + esc(r.n2) : esc(r.n2) + ' → ' + esc(r.n1)}</b></div>` : ''}`;
      $$('[data-k]', cs).forEach(b => b.addEventListener('click', () => W.S.focusKey(b.dataset.k, 1)));
    } else cs.innerHTML = `<div class="wb-warnbox">${icon('warn', 15)} ${esc(comp ? comp.error : 'not analysed')}. Connect the component to two nodes with straight lines.</div>`;
    if (vs) {
      const v = section(box, 'p-valve', 'Valve state', 'valve', '');
      v.innerHTML = `<div class="wb-f"><label>State</label><button class="wb-switch ${vs.open ? 'on' : ''}" id="wbVSw"><i></i><span>${vs.open ? 'Open' : 'Closed'}</span></button></div>${vs.kind === 'RK' ? `<div class="wb-f"><label>ON value kv</label><div class="wb-seg" id="wbRk"><button data-v="0.1" class="${vs.rkSet === '0.1' ? 'on' : ''}">0.1</button><button data-v="0.54" class="${vs.rkSet === '0.54' ? 'on' : ''}">0.54</button></div></div>` : ''}<div class="wb-note">Current solver value: <code>${esc(vs.value)}</code></div>`;
      $('#wbVSw').addEventListener('click', () => { vs.toggle(); addHistory('edit', tok.name + (vs.open ? ' opened' : ' closed')); afterValve(); });
      $$('#wbRk [data-v]').forEach(b => b.addEventListener('click', () => { vs.setRkSet(b.dataset.v); addHistory('edit', tok.name + ' ON value ' + b.dataset.v); afterValve(); }));
    }
    const ds = section(box, 'p-desc', 'Description', 'info', '');
    let desc = '';
    try { desc = localStorage.getItem('boheme_comp_' + tok.name) || ''; } catch (e) { }
    if (!desc) { const it = $$('.comp-item').find(x => (x.querySelector('.type') || {}).textContent === tok.name); if (it) desc = it.querySelector('.desc').value; }
    ds.innerHTML = `<textarea id="wbDesc" rows="2" placeholder="Notes, data source, part number…">${esc(desc)}</textarea>`;
    $('#wbDesc').addEventListener('change', e => { try { localStorage.setItem('boheme_comp_' + tok.name, e.target.value); } catch (er) { } const it = $$('.comp-item').find(x => (x.querySelector('.type') || {}).textContent === tok.name); if (it) it.querySelector('.desc').value = e.target.value; });
    if (r) {
      const sc = W.S.state.scales;
      const rs = section(box, 'p-res', 'Results', 'chart', '', { cls: 'wb-sec-res' });
      const aq = Math.abs(Number(r.q)), u = Math.abs(Number(r.u)), re = Number(r.reD);
      rs.innerHTML = metricRow('Flow rate Q', fmt(aq), 'm³/h', sc ? aq / sc.qmax : null, 'q') + `<div class="wb-sub2">${fmt(aq * 1000 / 60, 2)} l/min</div>` +
        metricRow('Velocity U', fmt(u), 'm/s', sc ? u / sc.umax : null, 'u') +
        metricRow('Total Δp', fmt(Number(r.dp), 3), 'bar', null) +
        metricRow('Reynolds', fmt(re, 0), '', null) + `<div class="wb-sub2"><i class="wb-bdg ${re < 2000 ? 'ok' : re < 4000 ? 'warn' : 'info'}">${W.S.regime(re)}</i></div>` +
        metricRow('Hydraulic power', fmt(Number(r.pow), 3), 'kW', null) +
        metricRow('Dynamic pressure q', fmt(Number(r.qdyn), 5), 'bar', null);
    }
    const dz = document.createElement('div');
    dz.className = 'wb-actions';
    dz.innerHTML = `<button class="wb-btn" id="wbFocus">${icon('locate', 14)} Show</button><button class="wb-btn" id="wbRot">${icon('rotate', 14)} Rotate</button><button class="wb-btn danger" id="wbDel">${icon('trash', 14)} Delete</button>`;
    box.appendChild(dz);
    $('#wbFocus').addEventListener('click', () => S.focusKey(k, 1.1));
    $('#wbRot').addEventListener('click', () => S.rotateSel());
    $('#wbDel').addEventListener('click', () => { S.commit([[k, null]], 'Deleted ' + tok.name); S.select(null); });
    const raw = document.createElement('div');
    raw.className = 'wb-raw';
    raw.innerHTML = `<small>Solver token</small><code>${esc(t)}</code>`;
    box.appendChild(raw);
  }

  function renderNode(box, k, t) {
    const S = W.S;
    const p = String(t).split(/\s+/);
    const ground = p[0][0].toUpperCase() === 'S';
    const nr = /^nr/i.test(p[0]);
    const res = nodeRes(p[0]);
    box.innerHTML = propHead(S.nodeSVG(ground, 46), p[0], (ground ? 'Reservoir / ambient' : nr ? 'Pressure set-point node' : 'Node') + ' · cell ' + cellName(k), res ? '<i class="wb-bdg ok">solved</i>' : '');
    const g = section(box, 'p-general', 'General', 'info', '');
    g.innerHTML = `<div class="wb-f"><label>Name</label><input id="wbNName" value="${esc(p[0])}"></div><div class="wb-f"><label>${nr ? 'Set total pressure' : 'Elevation z'}</label><div class="wb-in"><input id="wbNZ" value="${p[1] != null ? esc(p[1]) : '0'}"><span>${nr ? 'bar' : 'm'}</span></div></div>`;
    const apply = () => { const z = Number(String($('#wbNZ').value).replace(',', '.')); if (!Number.isFinite(z)) { $('#wbNZ').classList.add('bad'); return; } S.commit([[k, [$('#wbNName').value.trim() || p[0], String(z)].concat(p.slice(2)).join(' ')]], 'Changed node ' + p[0]); };
    $('#wbNName').addEventListener('change', apply);
    $('#wbNZ').addEventListener('change', apply);
    const M = model();
    const conn = M ? M.comps.filter(c => c.ends.some(e => e.node.key === k)) : [];
    const cs = section(box, 'p-conn', 'Connected components', 'nodes', '');
    cs.innerHTML = conn.length ? conn.map(c => { const r = resOf(c.name); return `<button class="wb-crow" data-k="${c.cell.key}">${S.symbolSVG(c.kk, 30, 21)}<b>${esc(c.name)}</b><em>${r ? fmt(Math.abs(Number(r.q)), 3) + ' m³/h' : esc(S.KIND[c.kk] ? S.KIND[c.kk].title : '')}</em></button>`; }).join('') : '<div class="wb-note">No component is connected to this cell.</div>';
    $$('[data-k]', cs).forEach(b => b.addEventListener('click', () => S.focusKey(b.dataset.k, 1)));
    if (res) {
      const sc = S.state.scales;
      const rs = section(box, 'p-res', 'Results', 'chart', '', { cls: 'wb-sec-res' });
      rs.innerHTML = metricRow('Total pressure', fmt(Number(res.ptot), 3), 'bar', sc ? (Number(res.ptot) - sc.pmin) / ((sc.pmax - sc.pmin) || 1) : null, 'p') + metricRow('Ptot − ρ·g·z', fmt(Number(res.pstat), 3), 'bar', null) + metricRow('Elevation', fmt(Number(res.z), 2), 'm', null) + metricRow('In psi', fmt(Number(res.ptot) * 14.5037738, 0), 'psi', null);
    }
    const dz = document.createElement('div');
    dz.className = 'wb-actions';
    dz.innerHTML = `<button class="wb-btn" id="wbFocus">${icon('locate', 14)} Show</button><button class="wb-btn danger" id="wbDel">${icon('trash', 14)} Delete</button>`;
    box.appendChild(dz);
    $('#wbFocus').addEventListener('click', () => S.focusKey(k, 1.1));
    $('#wbDel').addEventListener('click', () => { S.commit([[k, null]], 'Deleted node ' + p[0]); S.select(null); });
  }

  function kpis() {
    const r = results();
    if (!r) return null;
    const comps = r.components || [];
    const pumps = comps.filter(c => /^(P|UPM|UCP|UPT)/i.test(String(c.type || '')));
    let umax = 0, uname = '';
    comps.forEach(c => { const u = Math.abs(Number(c.u)); if (u > umax && u < 1e3) { umax = u; uname = c.name; } });
    const ps = (r.nodes || []).map(n => Number(n.ptot)).filter(Number.isFinite);
    const nmax = Number((document.getElementById('itNiter') || {}).value || 1e9), dcrit = Number((document.getElementById('itDUcrit') || {}).value || 0);
    return { ppow: pumps.reduce((s, c) => s + Math.abs(Number(c.pow) || 0), 0), qpump: pumps.reduce((s, c) => s + Math.abs(Number(c.q) || 0), 0), umax, uname, pmin: Math.min(...ps), pmax: Math.max(...ps), it: r.iterations, res: Number(r.residual), conv: !(r.iterations >= nmax && Number(r.residual) > dcrit), ptu: r.ptu };
  }

  function renderOverview(box) {
    const M = model();
    const K = kpis();
    const S = W.S;
    box.innerHTML = propHead(icon('project', 34), 'A320 hydraulic network', 'Project · nothing selected', K ? `<i class="wb-bdg ${K.conv ? 'ok' : 'bad'}">${K.conv ? 'converged' : 'not converged'}</i>` : '<i class="wb-bdg warn">not solved yet</i>');
    if (!M) return;
    const counts = {};
    M.comps.forEach(c => { const id = catOf(c.kk); counts[id] = (counts[id] || 0) + 1; });
    const n = section(box, 'o-net', 'Network', 'nodes', '');
    n.innerHTML = Object.keys(CAT).map(id => `<div class="wb-kv2">${icon(CAT[id].icon, 15)}<span>${CAT[id].title}</span><b>${counts[id] || 0}</b></div>`).join('') + `<div class="wb-kv2">${icon('nodes', 15)}<span>Nodes & reservoirs</span><b title="${M.nodes.length} node cells in the grid">${(() => { const nm = [...new Set(M.nodes.map(n => String(n.name).toUpperCase()))]; const nS = nm.filter(x => /^S(_|$)/.test(x)).length; return (nm.length - nS) + (nS ? ' + S' : ''); })()}</b></div><div class="wb-kv2">${icon('circuit', 15)}<span>Circuits</span><b>${circuits().length}</b></div>`;
    const f = section(box, 'o-fluid', 'Fluid', 'fluid', '');
    const T = Number(($('#fluidT') || {}).value), rho = Number(($('#pRho') || {}).value), mue = Number(($('#pMue') || {}).value);
    f.innerHTML = `<div class="wb-kv2"><span>Model</span><b class="wb-wrap">${esc(fluidLabel())}</b></div><div class="wb-kv2"><span>Temperature</span><b>${fmt(T, 1)} °C</b></div><div class="wb-kv2"><span>Density ρ</span><b>${fmt(rho, 2)} kg/m³</b></div><div class="wb-kv2"><span>Viscosity μ</span><b>${fmt(mue, 5)} Pa·s</b></div><div class="wb-kv2"><span>Kinematic ν</span><b>${fmt(mue / rho * 1e6, 2)} mm²/s</b></div><button class="wb-btn" id="wbToSolver">${icon('solver', 14)} Open Toggle Buttons</button>`;
    $('#wbToSolver').addEventListener('click', () => { W.tabL = 'toggles'; tabs(); save(); });
    const s = section(box, 'o-sol', 'Last solution', 'chart', '');
    s.innerHTML = K ? `<div class="wb-kpi2">${kpiTile('Pump power', fmt(K.ppow, 2), 'kW')}${kpiTile('Pump flow', fmt(K.qpump, 2), 'm³/h')}${kpiTile('Max. velocity', fmt(K.umax, 2), 'm/s', K.uname)}${kpiTile('Pressure range', fmt(K.pmin, 1) + '–' + fmt(K.pmax, 1), 'bar')}</div>` : `<div class="wb-empty">${icon('play', 28)}<div>Press <b>Solve</b> to compute pressures and flows.</div><button class="wb-btn primary" id="wbSolve2">${icon('play', 14)} Solve now</button></div>`;
    const s2 = $('#wbSolve2');
    if (s2) s2.addEventListener('click', () => window.compute());
    const ch = section(box, 'o-check', 'Model check', 'ok', '');
    const issues = checks();
    ch.innerHTML = issues.length ? `<div class="wb-warnbox">${icon('warn', 15)} ${issues.filter(i => i.lvl === 'err').length} errors, ${issues.filter(i => i.lvl === 'warn').length} warnings – see “Model check” below.</div>` : `<div class="wb-okbox">${icon('ok', 15)} Topology consistent: every component is connected to two nodes.</div>`;
  }
  function kpiTile(l, v, u, sub) { return `<div class="wb-kpi"><span>${l}</span><b>${v}<small> ${u}</small></b>${sub ? `<em>${esc(sub)}</em>` : ''}</div>`; }

  function renderAnalysis() {
    const box = $('#wbAnalysis');
    if (!box) return;
    const K = kpis();
    box.innerHTML = '';
    if (!K) { box.innerHTML = `<div class="wb-empty">${icon('chart', 30)}<div>${W.S.state.stale ? 'The model changed since the last solution.' : 'No solution yet.'} Press <b>Solve</b> to get the analysis.</div><button class="wb-btn primary" id="wbSolve3">${icon('play', 14)} Solve now</button></div>`; $('#wbSolve3').addEventListener('click', () => window.compute()); return; }
    const r = results();
    const a = section(box, 'a-kpi', 'Key figures', 'chart', '');
    a.innerHTML = `<div class="wb-kpi2">${kpiTile('Pump power', fmt(K.ppow, 2), 'kW')}${kpiTile('Pump flow', fmt(K.qpump, 2), 'm³/h')}${kpiTile('Max. velocity', fmt(K.umax, 2), 'm/s', K.uname)}${kpiTile('Pressure', fmt(K.pmin, 1) + '–' + fmt(K.pmax, 1), 'bar')}${kpiTile('Iterations', K.it, '', 'residual ' + K.res.toExponential(1))}${K.ptu && K.ptu.present ? kpiTile('PTU', K.ptu.active ? 'active' : 'off', '', K.ptu.mode === 'OFF' ? 'switched off' : K.ptu.mode === 'ON' ? 'always on' : (K.ptu.dpOffPsi != null ? 'AUTO · Δp w/o PTU ' + Math.round(K.ptu.dpOffPsi) + ' psi' : 'AUTO')) : ''}</div>`;
    const comps = (r.components || []).slice();
    const top = (title, id, ic, arr, val, unit, cls) => {
      const b = section(box, id, title, ic, '');
      const mx = Math.max(...arr.map(val), 1e-12);
      b.innerHTML = arr.map(c => `<button class="wb-bar" data-n="${esc(c.name)}"><span>${esc(c.name)}</span><i class="wb-mbar ${cls}"><s style="width:${(100 * val(c) / mx).toFixed(1)}%"></s></i><b>${fmt(val(c), 3)} ${unit}</b></button>`).join('');
      $$('[data-n]', b).forEach(x => x.addEventListener('click', () => { const k = keyOfName(x.dataset.n); if (k) W.S.focusKey(k, 1); }));
    };
    top('Largest pressure losses', 'a-dp', 'pressure', comps.filter(c => !/^(P|UPM|UCP|UPT)/i.test(String(c.type || ''))).sort((x, y) => Math.abs(Number(y.dp)) - Math.abs(Number(x.dp))).slice(0, 8), c => Math.abs(Number(c.dp)), 'bar', 'p');
    top('Highest velocities', 'a-u', 'speed', comps.filter(c => Math.abs(Number(c.u)) < 1e3).sort((x, y) => Math.abs(Number(y.u)) - Math.abs(Number(x.u))).slice(0, 8), c => Math.abs(Number(c.u)), 'm/s', 'u');
    top('Largest flows', 'a-q', 'flow', comps.slice().sort((x, y) => Math.abs(Number(y.q)) - Math.abs(Number(x.q))).slice(0, 8), c => Math.abs(Number(c.q)), 'm³/h', 'q');
    const vs = typeof ValveRegistry !== 'undefined' ? [...ValveRegistry.valves.values()] : [];
    if (vs.length) {
      const v = section(box, 'a-valves', 'Valve states', 'valve', '');
      v.innerHTML = vs.map(x => `<div class="wb-f"><label>${esc(x.name)}</label><button class="wb-switch ${x.open ? 'on' : ''}" data-v="${esc(x.name)}"><i></i><span>${x.open ? 'Open' : 'Closed'}</span></button></div>`).join('');
      $$('[data-v]', v).forEach(b => b.addEventListener('click', () => { const x = ValveRegistry.valves.get(b.dataset.v); if (x) { x.toggle(); addHistory('edit', x.name + (x.open ? ' opened' : ' closed')); afterValve(); } }));
    }
  }

  function afterValve() {
    const S = W.S;
    const had = !!S.state.results;
    if (had) S.state.stale = true;
    S.redraw();
    renderAll();
    if (had && typeof window.compute === 'function') { W.lastStatus = 'Switch changed – solving again …'; renderAll(); Promise.resolve(window.compute()).catch(() => {}); }
  }

  function renderNu() {
    const e = $('#wbNu');
    if (!e) return;
    const rho = Number(($('#pRho') || {}).value), mue = Number(($('#pMue') || {}).value);
    e.innerHTML = `<span>Kinematic viscosity ν</span><b>${fmt(mue / rho * 1e6, 3)} mm²/s</b>`;
  }

  function renderCard() {
    const c = $('#wbCard');
    if (!c) return;
    const S = W.S;
    const sc = S.state.scales;
    const r = results();
    if (!W.card || !r || !sc || W.mode === 'none') { c.innerHTML = ''; c.style.display = 'none'; return; }
    const isP = W.mode === 'p';
    const lo = isP ? sc.pmin : 0, hi = isP ? sc.pmax : W.mode === 'u' ? sc.umax : sc.qmax;
    const vAt = t => isP ? lo + t * (hi - lo) : t * t * hi;
    const name = { p: 'Total Pressure', u: 'Flow Velocity', q: 'Volume Flow' }[W.mode];
    const unit = { p: 'bar', u: 'm/s', q: 'm³/h' }[W.mode];
    const K = kpis();
    let vals;
    if (isP) vals = (r.nodes || []).map(n => Number(n.ptot)).filter(Number.isFinite);
    else if (W.mode === 'u') vals = (r.components || []).map(x => Math.abs(Number(x.u))).filter(v => Number.isFinite(v) && v < 1e3);
    else vals = (r.components || []).map(x => Math.abs(Number(x.q))).filter(Number.isFinite);
    const vmax = Math.max(...vals), vmin = Math.min(...vals);
    const N = 9, H = 20;
    const bands = Array.from({ length: N }, (_, i) => `<i style="background:${S.pcol((N - 1 - i) / (N - 1))}"></i>`).join('');
    const labs = Array.from({ length: N + 1 }, (_, i) => {
      const t = 1 - i / N;
      const v = i === 0 ? vmax : i === N ? vmin : vAt(t);
      const flag = i === 0 ? ' <b class="mx">Max</b>' : i === N ? ' <b class="mn">Min</b>' : '';
      return `<span style="top:${i * H}px">${fmt(v, Math.abs(v) >= 100 ? 2 : 3)}${flag}</span>`;
    }).join('');
    c.innerHTML = `<div class="wb-leg-h"><b>A: Steady-State Hydraulics</b><div><b>${name}</b></div><div>Type: ${name}</div><div>Unit: ${unit}</div><div>Fluid: ${esc(fluidLabel().split(' (')[0])}, ${esc(($('#fluidT') || {}).value)} °C</div><div>Iterations: ${K ? K.it : '–'}${isP ? '' : ' · scale √(x/x<sub>max</sub>)'}</div></div><div class="wb-leg-b"><div class="wb-leg-c">${bands}</div><div class="wb-leg-v" style="height:${N * H}px">${labs}</div></div>`;
    c.style.display = '';
  }

  function looseWires() {
    const M = model() || W.S.analyse();
    if (!M) return [];
    const used = new Set();
    M.comps.forEach(c => c.ends.forEach(e => e.path.forEach(w => used.add(w.key))));
    return M.wires.filter(w => !used.has(w.key)).map(w => w.key);
  }
  function cellLabel(k) { const [r, c] = String(k).split(',').map(Number); let n = c, s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s + r; }
  function looseNodes() {
    const M = model() || W.S.analyse();
    if (!M) return [];
    const usedCells = new Set();
    M.comps.forEach(c => c.ends.forEach(e => usedCells.add(e.node.key)));
    return M.nodes.filter(n => !usedCells.has(n.cell.key) && n.name[0].toUpperCase() !== 'S').map(n => n.cell.key);
  }
  function checks() {
    const M = model();
    if (!M) return [];
    const out = [];
    M.comps.forEach(c => { if (c.error) out.push({ lvl: 'err', key: c.cell.key, text: `${c.name}: ${c.error}` }); });
    const used = new Set();
    M.comps.forEach(c => c.ends.forEach(e => used.add(String(e.node.text).trim().split(/\s+/)[0].toUpperCase())));
    M.nodes.forEach(n => { if (!used.has(n.name.toUpperCase()) && n.name[0].toUpperCase() !== 'S') out.push({ lvl: 'warn', key: n.cell.key, text: `${n.name} is not connected to any component – ignored by the solver (Home → Clean up removes it)` }); });
    { const uc = new Set(); M.comps.forEach(c => c.ends.forEach(e => uc.add(e.node.key))); M.nodes.forEach(n => { if (used.has(n.name.toUpperCase()) && !uc.has(n.cell.key) && n.name[0].toUpperCase() !== 'S') out.push({ lvl: 'warn', key: n.cell.key, text: `Extra ${n.name} cell (cell ${cellLabel(n.cell.key)}) is connected to nothing – Home → Clean up removes it` }); }); }
    const names = {};
    M.comps.forEach(c => { names[c.name.toUpperCase()] = (names[c.name.toUpperCase()] || 0) + 1; });
    Object.keys(names).filter(n => names[n] > 1).forEach(n => out.push({ lvl: 'warn', key: keyOfName(M.comps.find(c => c.name.toUpperCase() === n).name), text: `Component name ${n} is used ${names[n]} times` }));
    const r = results();
    if (r) {
      physics(r).forEach(f => out.push({ lvl: f.lvl === 'fail' ? 'err' : f.lvl, key: f.key, text: `${f.item} – ${f.detail}` }));
      const K = kpis();
      if (K && !K.conv) out.push({ lvl: 'err', key: null, text: 'Solver did not converge within niter – results are not valid' });
    }
    const lw = looseWires();
    if (lw.length) out.push({ lvl: 'warn', key: lw[0], text: `${lw.length} loose line cell${lw.length > 1 ? 's' : ''} connect${lw.length > 1 ? '' : 's'} nothing (small dots) – Home → Clean up removes them` });
    const vs = typeof ValveRegistry !== 'undefined' ? [...ValveRegistry.valves.values()].filter(v => !v.open) : [];
    vs.forEach(v => out.push({ lvl: 'info', key: keyOfName(v.name), text: `${v.name} is closed` }));
    return out;
  }
  const PIN_MIN_ABS = 0.8, PIN_WARN_ABS = 1.0;
  function physics(rIn) {
    const r = rIn || results();
    const out = [];
    if (!r || !Array.isArray(r.components)) return out;
    const add = (lvl, cat, item, detail, key) => out.push({ lvl, cat, item, detail, key: key || null });
    const fnum = (id, d) => { const el = document.getElementById(id); const v = el ? parseFloat(String(el.value).replace(',', '.')) : NaN; return Number.isFinite(v) && (!/^iso/.test(id) || v > 0) ? v : d; };
    const pamb = fnum('pamb', 1.01325);
    const pdes = fnum('isoPdes', 206);
    const comps = r.components.map(c => ({ c, n: String(c.name).trim(), t: String(c.type || '').toUpperCase(), n1: String(c.n1).trim(), n2: String(c.n2).trim(), q: Number(c.q), dp: Number(c.dp), u: Math.abs(Number(c.u)), d: Number(c.d), re: Number(c.reD) }));
    const P = {};
    (r.nodes || []).forEach(n => { P[String(n.id).trim().toUpperCase()] = Number(n.ptot); });
    const isS = n => /^S/i.test(n);
    const pAt = n => isS(n) ? 0 : P[String(n).toUpperCase()];
    const kOf = n => keyOfName(n);
    const isPump = x => /^(P|UPM|UCP)$/.test(x.t) || /^UPT\d*B$/i.test(x.n);
    const pumps = comps.filter(isPump);
    const inletOf = x => (x.q >= 0 ? x.n1 : x.n2);
    const flagged = new Set();
    const nodeName = n => String(n).toUpperCase();
    pumps.forEach(x => {
      const inl = inletOf(x);
      if (isS(inl)) return;
      const p = pAt(inl);
      if (!Number.isFinite(p)) return;
      const pa = p + pamb;
      if (pa >= PIN_WARN_ABS) return;
      if (pa >= PIN_MIN_ABS) { add('warn', 'cav', `${x.n}: pump inlet ${inl} close to the cavitation limit`, `p_abs = ${fmt(pa, 2)} bar – between ${PIN_MIN_ABS} bar (minimum) and ${PIN_WARN_ABS} bar (minimum for higher pump speeds, Bosch Rexroth axial-piston data sheets). Little margin: a colder fluid or a longer suction line pushes it into cavitation.`, kOf(inl)); flagged.add(nodeName(inl)); return; }
      flagged.add(nodeName(inl));
      const up = comps.filter(y => y !== x && (nodeName(y.n1) === nodeName(inl) || nodeName(y.n2) === nodeName(inl))).sort((a, b) => Math.abs(b.dp) - Math.abs(a.dp));
      const cul = up[0];
      let fix = '';
      if (cul) {
        const deficit = PIN_MIN_ABS - pa, dpn = Math.abs(cul.dp), allow = dpn - deficit;
        fix = ` Largest loss on the suction side: ${cul.n} with ${fmt(dpn, 2)} bar.`;
        if (/^R$/.test(cul.t) && cul.d > 0 && allow > 0) fix += ` ${cul.n} needs an inner diameter of at least ≈ ${fmt(cul.d * 1000 * Math.pow(dpn / allow, 0.25), 1)} mm (now ${fmt(cul.d * 1000, 1)} mm; estimate at the current flow with Δp ∝ 1/d⁴). A larger line lets the pump draw more flow, so solve again and check – the real minimum can be larger.`;
        else if (allow <= 0) fix += ' Even without this loss the inlet would stay too low – raise the reservoir pressure or shorten/enlarge the whole suction path.';
      }
      add('fail', 'cav', `${x.n}: pump inlet ${inl} cavitates`, `p_abs = ${fmt(pa, 2)} bar < ${PIN_MIN_ABS} bar minimum inlet pressure of axial-piston pumps (e.g. Bosch Rexroth A10VSO/A10VO data sheets). The solver is single-phase and incompressible and has no cavitation model: in reality the pump cannot draw this flow, so ${x.n} delivers less than computed and every value of this solution is physically invalid.${fix}`, kOf(inl) || kOf(x.n));
    });
    const group = (lvl, cat, list, one, many, detail) => {
      if (!list.length) return;
      list.sort((x, y) => x[1] - y[1]);
      const names = list.map(e => e[0]);
      add(lvl, cat, list.length === 1 ? `Node ${names[0]}: ${one}` : `${list.length} nodes: ${many}`, (list.length > 1 ? `${names.slice(0, 12).join(', ')}${names.length > 12 ? ' …' : ''}. ` : '') + detail(list), kOf(list[0][0]));
    };
    const neg = [], low = [];
    Object.keys(P).forEach(id => {
      if (isS(id) || flagged.has(id)) return;
      const pa = P[id] + pamb;
      if (!Number.isFinite(pa)) return;
      if (pa <= 0) neg.push([id, pa]);
      else if (pa < PIN_MIN_ABS) low.push([id, pa]);
    });
    group('fail', 'cav', neg, 'negative absolute pressure', 'negative absolute pressure', l => `Lowest p_abs = ${fmt(l[0][1], 2)} bar at ${l[0][0]} – impossible for a liquid (it would vaporise / cavitate). The incompressible solver has no cavitation model, so this solution is physically invalid. Reduce the losses upstream of these nodes.`);
    group('warn', 'cav', low, `absolute pressure below ${PIN_MIN_ABS} bar`, `absolute pressure below ${PIN_MIN_ABS} bar`, l => `Lowest p_abs = ${fmt(l[0][1], 2)} bar at ${l[0][0]} – dissolved air is released and cavitation is likely.`);
    const proof = [], over = [], relief = [];
    Object.keys(P).forEach(id => {
      if (isS(id) || !Number.isFinite(P[id])) return;
      if (P[id] > 1.5 * pdes) proof.push([id, -P[id]]);
      else if (P[id] > 1.25 * pdes) relief.push([id, -P[id]]);
      else if (P[id] > 1.02 * pdes) over.push([id, -P[id]]);
    });
    group('fail', 'press', proof, 'above proof pressure', 'above proof pressure', l => `Highest p = ${fmt(-l[0][1], 1)} bar at ${l[0][0]} > 1.5 × design pressure ${fmt(pdes, 0)} bar (proof factor, CS 25.1435 / 14 CFR 25.1435). Tubes and fittings are not qualified for this.`);
    group('warn', 'press', relief, 'above relief / test pressure', 'above relief / test pressure', l => `Highest p = ${fmt(-l[0][1], 1)} bar at ${l[0][0]} > 1.25 × design pressure ${fmt(pdes, 0)} bar – above the pressure at which the system relief valve should open and the system is tested (CS 25.1435). Still below proof pressure ${fmt(1.5 * pdes, 0)} bar.`);
    group('warn', 'press', over, 'above design pressure', 'above design pressure', l => `Highest p = ${fmt(-l[0][1], 1)} bar at ${l[0][0]} > design pressure ${fmt(pdes, 0)} bar (ISO tab “HP design p”).`);
    const PASSIVE = /^(R|RZ|RR|RL|RK)$/;
    const nbOf = (n, ex) => comps.filter(y => y !== ex && (nodeName(y.n1) === n || nodeName(y.n2) === n));
    const tankLine = (n0, ex) => {
      const seen = new Set([n0]), q = [n0], via = [];
      let tank = false;
      while (q.length) {
        const n = q.shift();
        for (const y of nbOf(n, ex)) {
          if (!PASSIVE.test(y.t)) return null;
          if (!via.includes(y.n)) via.push(y.n);
          const o = nodeName(nodeName(y.n1) === n ? y.n2 : y.n1);
          if (isS(o)) { tank = true; continue; }
          if (!seen.has(o)) { seen.add(o); q.push(o); }
          if (seen.size > 40) return null;
        }
      }
      return tank ? via : null;
    };
    pumps.forEach(x => {
      const inl = nodeName(inletOf(x)), outl = nodeName(x.q >= 0 ? x.n2 : x.n1);
      if (isS(outl) || isS(inl)) { if (isS(outl) && !isS(inl)) add('fail', 'pump', `${x.n}: orientation reversed – it delivers into the reservoir`, `${x.n} pumps from ${inl} straight into reservoir S. Turn the arrow in the cell (e.g. ^ ↔ v) so the pump draws from the reservoir side.`, kOf(x.n)); return; }
      const tIn = tankLine(inl, x), tOut = tankLine(outl, x);
      const pin = pAt(inl), pout = pAt(outl);
      const msg = via => `${x.n} draws from ${inl} and delivers into ${outl}, which leads straight back to reservoir S via ${via.join(', ')}. Turn the arrow in the ${x.n} cell (e.g. ^ ↔ v). The other messages (cavitation at ${inl}, consumers, relief valve) follow from this.`;
      if (tOut && !tIn) add('fail', 'pump', `${x.n}: orientation reversed – it pumps into its suction line`, msg(tOut), kOf(x.n));
      else if (tOut && tIn && Number.isFinite(pin) && Number.isFinite(pout) && pin + pamb < PIN_MIN_ABS && -pin > Math.abs(pout)) add('fail', 'pump', `${x.n}: orientation probably reversed – it sucks through the restrictive line`, `Suction at ${inl} (${fmt(pin, 1)} bar) is stronger than the delivery pressure at ${outl} (${fmt(pout, 1)} bar): the pump draws through ${tIn.join(', ')} and delivers into ${tOut.join(', ')}. Turn the arrow in the ${x.n} cell (e.g. ^ ↔ v).`, kOf(x.n));
    });
    comps.filter(x => /^UPT\d*A$/i.test(x.n) && x.q < -1e-3).forEach(x => add('info', 'pump', `${x.n}: flow runs against the arrow of the PTU motor`, `Q = ${fmt(x.q, 3)} m³/h in the direction of the cell arrow, so the motor is driven from ${x.n2} to ${x.n1}. The model treats the PTU motor the same in both directions, so the results do not change – turn the arrow so that the drawing matches the flow.`, kOf(x.n)));
    pumps.forEach(x => {
      if (/^(P|UPM)$/.test(x.t) && x.q < -1e-6) add('fail', 'pump', `${x.n}: flow through the pump is reversed`, `Q = ${fmt(x.q, 4)} m³/h – a displacement pump cannot deliver backwards; check the orientation.`, kOf(x.n));
    });
    const M = model();
    if (M) M.comps.filter(mc => mc.kk === 'UPM').forEach(mc => {
      const x = comps.find(y => y.n.toUpperCase() === mc.name.toUpperCase());
      if (!x) return;
      const v = W.S.fieldValues('UPM', mc.tok).map(Number), pset = v[0], qmax = v[1];
      const preg = pAt(x.n2);
      if (qmax > 0 && Math.abs(x.q) >= 0.999 * qmax && Number.isFinite(preg) && preg < 0.98 * pset) add('warn', 'pump', `${x.n}: compensator at full stroke – set pressure not reached`, `Q = Q_max = ${fmt(qmax, 2)} m³/h, ${x.n2} = ${fmt(preg, 1)} bar < set pressure ${fmt(pset, 0)} bar. Consumers and/or the relief valve draw more than the pump can deliver.`, kOf(x.n));
    });
    if (r.ptu && r.ptu.present && r.ptu.active && r.ptu.mode !== 'OFF') {
      comps.filter(y => /^UPT\d*B$/i.test(y.n)).forEach(b => {
        const a = comps.find(y => y.n.toUpperCase() === b.n.toUpperCase().replace(/B$/, 'A'));
        const pw = Math.abs(b.dp * b.q) / 36;
        if (Math.abs(b.q) < 0.1) add('warn', 'ptu', `${b.n.replace(/b$/i, '')}: PTU runs but transfers almost nothing`, `Q_b = ${fmt(Math.abs(b.q), 4)} m³/h, ${fmt(pw * 1000, 0)} W hydraulic power${a ? ` (motor side Q_a = ${fmt(Math.abs(a.q), 4)} m³/h)` : ''}. The B circuit is blocked or heavily restricted – check its lines.`, kOf(b.n));
      });
    }
    const closedV = [];
    if (typeof ValveRegistry !== 'undefined' && ValveRegistry.valves) ValveRegistry.valves.forEach((v, name) => { if (!v.open) closedV.push(name); });
    closedV.forEach(name => {
      const x = comps.find(y => y.n.toUpperCase() === name.toUpperCase());
      if (!x) return;
      const aq = Math.abs(x.q);
      add('info', 'valve', `${name} is closed – leakage ${fmt(aq, 4)} m³/h`, `A closed valve is modelled as in the Excel sheet with the OFF resistance (Rl_off / Rk_off in Toggle Buttons), not as a hard zero. Remaining leakage ${fmt(aq, 4)} m³/h = ${fmt(aq * 1000 / 60, 3)} l/min at Δp = ${fmt(Math.abs(x.dp), 1)} bar – practically no flow. For a tight valve (Q ≈ 0 l/min) set Rl_off to 1e9 in Toggle Buttons – the solver handles it. Flow arrows below the low-flow cutoff (Toggle Buttons → Display) are hidden.`, kOf(name));
    });
    if (typeof window.isoIsConsumer === 'function' && typeof window.isoPnomGet === 'function' && typeof window.isoPow === 'function') {
      const pct = fnum('isoPmin', 80) / 100, slowC = [];
      r.components.filter(window.isoIsConsumer).forEach(c => {
        const pn = window.isoPnomGet(c.name);
        if (pn == null || !(pn > 0)) return;
        const pa = window.isoPow(c);
        if (pa < 0) { add('warn', 'cons', `${String(c.name).trim()}: delivers power instead of absorbing it`, `Pow = ${fmt(pa, 3)} kW – the consumer adds energy to the fluid like a pump. Check the sign of its ΔP_oc / Q values in the cell (a consumer needs a negative ΔP_oc, e.g. “${String(c.name).trim()} -5 0.01 999”).`, kOf(String(c.name).trim())); return; }
        if (pct < 1 && pa >= pn * pct && pa < pn) slowC.push(String(c.name).trim() + ' ' + (window.bohemePct ? bohemePct(pa / pn * 100, 100) : fmt(pa / pn * 100, 0)) + ' %');
        if (pa < pn * pct) add('warn', 'cons', `${String(c.name).trim()}: only ${window.bohemePctPair ? bohemePctPair(pa / pn * 100, pct * 100)[0] : fmt(pa / pn * 100, 0)} % of rated power`, `${fmt(pa, 3)} kW delivered, rated ${fmt(pn, 2)} kW, minimum ${window.bohemePctPair ? bohemePctPair(pa / pn * 100, pct * 100)[1] : fmt(pct * 100, 0)} % (ISO tab). ${closedV.length ? `Closed valve${closedV.length > 1 ? 's' : ''}: ${closedV.join(', ')} – if this consumer sits behind ${closedV.length > 1 ? 'one of them' : 'it'}, the low power is intended.` : 'The lines feeding this consumer lose too much pressure or flow.'}`, kOf(String(c.name).trim()));
      });
      if (slowC.length) add('info', 'cons', `${slowC.length} consumer(s) between ${window.bohemeLim ? bohemeLim(pct * 100) : fmt(pct * 100, 0)} and 100 % of rated power`, `${slowC.slice(0, 8).join(', ')}${slowC.length > 8 ? ' …' : ''} – allowed (yellow): the actuator works but moves slower than rated.`, null);
    }
    const FL = window.BohemeFluid, Tf = fnum('fluidT', NaN);
    if (FL && FL.state && FL.state.model && Number.isFinite(Tf)) {
      const m = FL.state.model, lo = Number(m.Tmin), hi = Number(m.Tmax), ex = Tf < lo ? lo - Tf : Tf > hi ? Tf - hi : 0, sing = Number.isFinite(Number(m.C)) && Tf + 273.15 <= Number(m.C) + 5;
      if (sing || ex > 0) add(sing || ex > 10 ? 'fail' : 'warn', 'fluid', `Fluid temperature ${fmt(Tf, 1)} °C is outside the fluid model (${fmt(lo, 0)} … ${fmt(hi, 0)} °C)`, `${fluidLabel()}: density and viscosity are extrapolated ${sing ? 'into the singularity of the viscosity law – the values are meaningless' : `${fmt(ex, 0)} K beyond the data`}. ${Tf > hi ? 'Above the upper limit the fluid can degrade or boil (check flash point and data sheet).' : 'Below the lower limit the fluid may gel or exceed the pump’s cold-start viscosity.'} ${sing || ex > 10 ? 'The results are not valid.' : 'Treat the results as an estimate.'} Change T in Toggle Buttons → Fluid, or enter a fluid model that covers this temperature.`, null);
    }
    (r.notes || []).forEach(t => add(/not reliable/.test(t) ? 'fail' : 'info', 'solver', 'Solver note', t, null));
    const LIM = { s: fnum('isoUmaxS', 3), r: fnum('isoUmaxLP', 6), p: fnum('isoUmaxHP', 9) }, NAME = { s: 'suction', r: 'return', p: 'pressure' }, nearV = [];
    const inlets = new Set(pumps.map(x => nodeName(inletOf(x))));
    const pTop = Math.max(...Object.values(P).filter(Number.isFinite), 1);
    comps.filter(x => /^(R|RZ|RR)$/.test(x.t) && x.d > 0 && x.d < 0.2 && Number.isFinite(x.u)).forEach(x => {
      const lo = Math.max(pAt(x.n1) || 0, pAt(x.n2) || 0) < 0.25 * pTop;
      const k = !lo ? 'p' : (inlets.has(nodeName(x.n1)) || inlets.has(nodeName(x.n2)) ? 's' : 'r');
      if (x.u <= LIM[k] && x.u > 0.8 * LIM[k]) nearV.push(x.n + ' ' + fmt(x.u / LIM[k] * 100, 0) + ' %');
      if (x.u > LIM[k]) add('warn', 'vel', `${x.n}: velocity above the ${NAME[k]}-line limit`, `U = ${fmt(x.u, 2)} m/s > ${LIM[k]} m/s (limits from the ISO tab) at d = ${fmt(x.d * 1000, 1)} mm – size up the line (ISO tab shows the recommended tube).`, kOf(x.n));
    });
    if (nearV.length) add('info', 'vel', `${nearV.length} pipe(s) at 80 – 100 % of the velocity limit`, `${nearV.slice(0, 8).join(', ')}${nearV.length > 8 ? ' …' : ''} – still allowed (yellow), but little margin.`, null);
    const trans = comps.filter(x => /^(R|RZ|RR)$/.test(x.t) && x.re > 2320 && x.re < 4000);
    if (trans.length) add('info', 'vel', `${trans.length} pipe(s) in the laminar–turbulent transition`, `${trans.slice(0, 6).map(x => x.n + ' Re ' + fmt(x.re, 0)).join(', ')}${trans.length > 6 ? ' …' : ''} – the friction factor is uncertain between Re 2320 and ≈ 4000.`, kOf(trans[0].n));
    out.sort((a, b) => (/orientation (probably )?reversed/.test(b.item) ? 1 : 0) - (/orientation (probably )?reversed/.test(a.item) ? 1 : 0));
    out.forEach(f => { f.amp = f.lvl === 'fail' ? 'r' : f.lvl === 'warn' ? ((f.cat === 'vel' || f.cat === 'cons' || /absolute pressure below/.test(f.item)) ? 'r' : 'y') : (/80 – 100 %|and 100 % of rated/.test(f.item) ? 'y' : null); });
    return out;
  }
  const PCATS = { cav: 'Pump inlets and absolute pressure ≥ ' + PIN_MIN_ABS + ' bar (no cavitation)', press: 'Pressures ≤ design pressure', pump: 'Pumps deliver forward and hold their set pressure', ptu: 'PTU transfers power when running', cons: 'Consumers get their rated power (ISO tab)', valve: 'Closed valves (leakage of the OFF resistance)', vel: 'Pipe velocities within the ISO-tab limits', fluid: 'Fluid temperature inside the validity range of the fluid model', solver: 'Solver iteration notes' };
  const VGROUPS = [['input', 'Input data'], ['topo', 'Topology'], ['conv', 'Solver convergence'], ['mass', 'Mass conservation (ΣQ = 0 at every node)'], ['law', 'Component laws'], ['derived', 'Derived quantities'], ['plaus', 'Physical plausibility'], ['display', 'Display ↔ solver values']];
  function validate() {
    const out = [];
    const add = (g, item, ok, detail, key, lvl) => out.push({ g, item, st: ok ? 'pass' : (lvl || 'fail'), detail, key });
    const M = model();
    const S = W.S;
    if (!M) return out;
    const num = id => Number(String(($('#' + id) || {}).value).replace(',', '.'));
    const rho = num('pRho'), mue = num('pMue');
    add('input', 'Fluid density ρ', rho > 500 && rho < 2000, `ρ = ${fmt(rho, 2)} kg/m³ (allowed 500 … 2000)`);
    add('input', 'Fluid dynamic viscosity μ', mue > 1e-5 && mue < 20, `μ = ${fmt(mue, 6)} Pa·s (allowed 1e-5 … 20)`);
    const names = {};
    const NAME_OK = /^[A-Za-z][A-Za-z0-9_.+\-]*$/;
    for (const n of M.nodes) {
      if (!NAME_OK.test(String(n.name))) add('input', `${n.name} (Node)`, false, 'the name may only contain letters, digits and _ . + -', n.cell.key);
      const t = String((typeof D !== 'undefined' && D[n.cell.key]) || '').trim().split(/\s+/);
      if (t.length > 1 && !/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t[1])) add('input', `${n.name} (Node)`, false, `height z “${t[1]}” is not a plain decimal number`, n.cell.key);
    }
    for (const c of M.comps) {
      const info = S.KIND[c.kk];
      names[c.name.toUpperCase()] = (names[c.name.toUpperCase()] || 0) + 1;
      if (!info) { add('input', c.name, false, 'unknown component type', c.cell.key); continue; }
      const v = S.fieldValues(c.kk, c.tok);
      const bad = [];
      const junk = (c.tok && c.tok.rest || []).filter(t => !/^[<>^v]$/.test(t));
      if (!NAME_OK.test(String(c.name))) bad.push('the name may only contain letters, digits and _ . + -');
      if (junk.length) bad.push(`“${junk[0]}” is not a plain decimal number (use e.g. 28.2 or 1e-3)`);
      info.fields.forEach((f, i) => {
        const x = Number(v[i]), id = f[0];
        if (!Number.isFinite(x)) { if (!junk.length) bad.push(`${f[1]} is missing`); return; }
        if (id === 'L' && !(x > 0 && x < 1000)) bad.push(`length ${x} m – must be greater than 0 and below 1000 m`);
        if (id === 'd' && c.kk === 'R' && x === 999) bad.push('diameter 999 means “no pipe diameter” – a pipe needs a real inner diameter (at most 200 mm)');
        if (id === 'd' && x !== 999 && !(x > 0 && x <= 200)) bad.push(`diameter ${x} mm – must be greater than 0 and at most 200 mm (999 = no pipe diameter)`);
        if (id === 'zeta' && x < 0) bad.push(`ζ = ${x} is negative`);
        if (id === 'kv' && !(x > 0)) bad.push(`kv = ${x} must be > 0`);
        if ((id === 'etaV' || id === 'etaHm') && !(x > 0 && x <= 1)) bad.push(`${f[1]} = ${x} outside (0, 1]`);
        if (id === 'ratio' && !(x > 0)) bad.push(`displacement ratio ${x} must be > 0`);
        if (id === 'R' && !(x > 0)) bad.push(`resistance ${x} must be > 0`);
        if (id === 'R0' && x < 0) bad.push(`R0 = ${x} is negative`);
        if ((id === 'pset' || id === 'Qmax') && !(x > 0)) bad.push(`${f[1]} = ${x} must be > 0`);
        if (id === 'Q' && (c.kk === 'U' || c.kk === 'UCP') && x === 0) bad.push('Q = 0 makes r_d = −ΔP_oc/Q_sc infinite');
      });
      add('input', `${c.name} (${info.title})`, !bad.length, bad.length ? bad.join('; ') : info.fields.map((f, i) => `${f[0]} = ${+Number(v[i]).toPrecision(6)}`).join(', '), c.cell.key);
      add('topo', `${c.name} connected to two nodes`, !c.error && c.ends.length === 2, c.error || c.ends.map(e => String(e.node.text).split(/\s+/)[0]).join(' ↔ '), c.cell.key);
    }
    Object.keys(names).filter(n => names[n] > 1).forEach(n => add('input', `Name ${n} unique`, false, `used ${names[n]} times – the solver cannot tell them apart`, keyOfName(n)));
    const nn = {};
    M.nodes.forEach(n => { nn[n.name.toUpperCase()] = (nn[n.name.toUpperCase()] || 0) + 1; });
    Object.keys(nn).filter(n => nn[n] > 1 && n !== 'S').forEach(n => add('topo', `Node ${n} defined once`, true, `${nn[n]} cells share this node name (joined electrically)`));
    const r = results();
    if (!r) { add('conv', 'Solution available', false, W.S.state.stale ? 'model changed since the last solution – press Solve' : 'not solved yet – press Solve', null, 'warn'); return out; }
    const nmax = num('itNiter'), dcrit = num('itDUcrit');
    add('conv', 'Residual below dUcrit', Number(r.residual) <= dcrit, `residual ${Number(r.residual).toExponential(3)} ≤ ${dcrit}`);
    add('conv', 'Iterations below niter', r.iterations < nmax, `${r.iterations} < ${nmax}`);
    const P = {};
    (r.nodes || []).forEach(n => { P[String(n.id).trim().toUpperCase()] = n; });
    const comps = r.components || [];
    const qmax = Math.max(...comps.map(c => Math.abs(Number(c.q)) || 0), 1e-9);
    const pmax = Math.max(...(r.nodes || []).map(n => Math.abs(Number(n.ptot)) || 0), 1e-9);
    const bal = {};
    comps.forEach(c => { const a = String(c.n1).trim().toUpperCase(), b = String(c.n2).trim().toUpperCase(), q = Number(c.q); bal[a] = (bal[a] || 0) - q; bal[b] = (bal[b] || 0) + q; });
    const tolQ = 1e-6 * qmax + 1e-9;
    Object.keys(bal).sort((x, y) => x.localeCompare(y, undefined, { numeric: true })).forEach(n => {
      if (/^S/.test(n) || /^NR/.test(n)) return;
      const e = bal[n];
      add('mass', `Node ${n}`, Math.abs(e) <= 1e-4 * qmax, `ΣQ = ${e.toExponential(2)} m³/h (pass ≤ ${(1e-4 * qmax).toExponential(1)}, ${(Math.abs(e) / qmax * 100).toExponential(1)} % of the largest flow)`, keyOfName(n), Math.abs(e) <= 1e-3 * qmax ? 'warn' : 'fail');
    });
    const tolP = 1e-6 * pmax + 1e-9;
    const close = (a, b, scale) => Math.abs(a - b) <= 1e-5 * (Math.abs(scale) + Math.abs(b)) + 1e-9;
    const T = q => q / 3600;
    for (const c of comps) {
      const k = keyOfName(String(c.name).trim());
      const a = P[String(c.n1).trim().toUpperCase()], b = P[String(c.n2).trim().toUpperCase()];
      const dp = Number(c.dp), q = Number(c.q);
      if (a && b) { const d = Number(a.ptot) - Number(b.ptot); add('law', `${c.name}: Δp = p(${c.n1}) − p(${c.n2})`, Math.abs(dp - d) <= tolP * 10, `Δp = ${fmt(dp, 5)} bar, node difference ${fmt(d, 5)} bar`, k); }
      const ty = String(c.type || '').toUpperCase();
      if (/^(R|RZ|RR|RL|RK)$/.test(ty)) add('law', `${c.name}: Δp = R·Q`, close(dp, Number(c.rval) * q, dp), `Δp = ${fmt(dp, 5)} bar, R·Q = ${fmt(Number(c.rval) * q, 5)} bar`, k);
      else if (ty === 'UCV') {
        const closedV = Math.abs(q) <= tolQ * 100;
        if (closedV) add('law', `${c.name}: closed check valve, Δp ≤ ΔP_oc`, dp <= Number(c.dpoc) + tolP * 10, `Q = 0, Δp = ${fmt(dp, 3)} bar below cracking pressure ${fmt(Number(c.dpoc), 3)} bar`, k);
        else add('law', `${c.name}: open check valve, Δp = ΔP_oc + r_d·Q`, close(dp, Number(c.dpoc) + Number(c.rd) * q, dp), `Δp = ${fmt(dp, 5)} bar, ΔP_oc + r_d·Q = ${fmt(Number(c.dpoc) + Number(c.rd) * q, 5)} bar`, k);
      }
      else if (/^(U|UCP|UPR)$/.test(ty)) add('law', `${c.name}: Δp = ΔP_oc + r_d·Q`, close(dp, Number(c.dpoc) + Number(c.rd) * q, dp), `Δp = ${fmt(dp, 5)} bar, ΔP_oc + r_d·Q = ${fmt(Number(c.dpoc) + Number(c.rd) * q, 5)} bar`, k);
      else if (/^(P|UPM)$/.test(ty)) add('law', `${c.name}: Q = Q_sc (delivered flow)`, close(q, Number(c.qsc), q), `Q = ${fmt(q, 5)} m³/h, Q_sc = ${fmt(Number(c.qsc), 5)} m³/h`, k);
      const d = Number(c.d);
      if (d > 0 && d < 0.5) {
        const uc = T(Math.abs(q)) / (Math.PI * d * d / 4);
        add('derived', `${c.name}: U = 4Q/(πd²)`, close(Math.abs(Number(c.u)), uc, uc) || Math.abs(Math.abs(Number(c.u)) - uc) <= 1e-6, `U = ${fmt(Math.abs(Number(c.u)), 5)} m/s, recomputed ${fmt(uc, 5)} m/s`, k);
        const re = uc * d * rho / mue;
        add('derived', `${c.name}: Re = U·d·ρ/μ`, close(Number(c.reD), re, re) || Math.abs(Number(c.reD) - re) <= 1e-3, `Re = ${fmt(Number(c.reD), 3)}, recomputed ${fmt(re, 3)}`, k, 'warn');
        const qd = rho * uc * uc / 2 / 1e5;
        add('derived', `${c.name}: q = ρU²/2`, close(Number(c.qdyn), qd, qd), `q = ${Number(c.qdyn).toExponential(4)} bar, recomputed ${qd.toExponential(4)} bar`, k, 'warn');
      }
      const pw = Math.abs(dp * q) / 36;
      add('derived', `${c.name}: P = |Δp·Q|`, close(Math.abs(Number(c.pow)), pw, pw), `P = ${fmt(Math.abs(Number(c.pow)), 6)} kW, recomputed ${fmt(pw, 6)} kW`, k, 'warn');
      if (ty === 'UCV') add('plaus', `${c.name}: check valve without reverse flow`, q >= -tolQ, `Q = ${fmt(q, 6)} m³/h`, k);
    }
    const phys = physics(r);
    Object.keys(PCATS).forEach(cat => {
      const fs = phys.filter(f => f.cat === cat);
      if (!fs.length) { if (cat !== 'solver' && cat !== 'valve') add('plaus', PCATS[cat], true, 'all components and nodes pass'); return; }
      fs.forEach(f => out.push({ g: 'plaus', item: f.item, st: f.lvl === 'fail' ? 'fail' : f.lvl === 'warn' ? 'warn' : 'pass', detail: f.detail, key: f.key, amp: f.amp }));
    });
    if (r.ptu && r.ptu.present && r.ptu.mode === 'OFF') { const pq = comps.filter(x => /^UPT/i.test(String(x.name).trim())).map(x => Math.abs(Number(x.q))); add('plaus', 'PTU switched off – no flow through the PTU', pq.every(v => v <= 1e-3), `|Q| = ${pq.map(v => fmt(v, 6)).join(', ')} m³/h (≤ 0.001 m³/h counts as zero – the solver blocks the motor with a very large resistance)`); }
    if (r.ptu && r.ptu.present) { const on = r.ptu.active, need = Number(r.ptu.dpOffPsi) >= Number(r.ptu.thresholdPsi); add('plaus', 'PTU switching logic', !r.ptu.enabled || on === need, `PTU ${on ? 'active' : 'off'}, Δp without PTU ${fmt(Number(r.ptu.dpOffPsi), 0)} psi vs threshold ${fmt(Number(r.ptu.thresholdPsi), 0)} psi`); }
    const s3 = window.BohemeScene3D && BohemeScene3D.state && BohemeScene3D.active() ? BohemeScene3D.state.labels : [];
    let nl = 0, badL = [];
    s3.forEach(l => {
      const m = String(l.el.textContent).match(/^(.+?):\s*(-?[\d.]+)\s*(bar|m³\/h)/);
      if (!m) return;
      const name = m[1].trim(), v = Number(m[2]);
      let ref = null;
      if (m[3] === 'bar') { const n = P[name.toUpperCase()]; if (n) ref = Number(n.ptot); }
      else { const c = comps.find(x => String(x.name).trim() === name); if (c) ref = Math.abs(Number(c.q)); }
      if (ref == null) return;
      nl++;
      const dec = (m[2].split('.')[1] || '').length;
      if (Math.abs(v - ref) > 0.51 * Math.pow(10, -dec)) badL.push(`${name}: shown ${m[2]}, solver ${ref}`);
    });
    if (nl) add('display', `3D annotations (${nl} values)`, !badL.length, badL.length ? badL.slice(0, 6).join('; ') : 'every label equals the rounded solver value');
    const tb = $('#resultBody');
    if (tb) {
      const hd = [...document.querySelectorAll('#resultTable thead th')].map(t => t.childNodes[0] ? String(t.childNodes[0].textContent).trim() : '');
      const iq = hd.indexOf('Q'), ip = hd.indexOf('Ptot');
      let nt = 0; const badT = [];
      [...tb.rows].forEach(tr => {
        const name = (tr.cells[0] || {}).textContent;
        const c = comps.find(x => String(x.name).trim() === String(name).trim());
        if (c && iq >= 0) { nt++; const v = Number(tr.cells[iq].textContent); if (Math.abs(v - Number(c.q)) > 1e-4 + 1e-6 * Math.abs(v)) badT.push(`${name}: Q ${tr.cells[iq].textContent} vs ${Number(c.q).toFixed(6)}`); }
      });
      add('display', `Result table (${nt} rows)`, nt > 0 && !badT.length, badT.length ? badT.slice(0, 6).join('; ') : 'every Q cell equals the solver value');
    }
    const sc = W.S.state.scales;
    if (sc) { const ps = (r.nodes || []).map(n => Number(n.ptot)); add('display', 'Legend range = pressure extremes', close(sc.pmax, Math.max(...ps), sc.pmax) && close(sc.pmin, Math.min(...ps), sc.pmax), `legend ${fmt(sc.pmin, 3)} … ${fmt(sc.pmax, 3)} bar, nodes ${fmt(Math.min(...ps), 3)} … ${fmt(Math.max(...ps), 3)} bar`); }
    return out;
  }
  function renderValidation() {
    const box = $('#wbCheck');
    if (!box) return;
    const list = validate();
    W.lastVal = list;
    const cnt = st => list.filter(x => x.st === st).length;
    const nf = cnt('fail'), nw = cnt('warn'), np = cnt('pass');
    const badge = $('#wbCheckBadge');
    if (badge) { badge.textContent = nf + nw ? String(nf + nw) : ''; badge.className = nf ? 'err' : nw ? 'warn' : ''; }
    const ico = { pass: STAT.ok, warn: STAT.need, fail: STAT.err };
    let h = `<div class="wb-vhead"><span class="wb-vsum ${nf ? 'bad' : nw ? 'warn' : 'ok'}">${nf ? '✗' : '✓'} Validation: ${list.length} checks · ${np} passed · ${nw} warnings · ${nf} failed</span><span class="wb-vtime">${new Date().toLocaleTimeString()}</span><button class="wb-btn" id="wbValRun">Run validation</button></div>`;
    for (const [g, title] of VGROUPS) {
      const items = list.filter(x => x.g === g);
      if (!items.length) continue;
      const gf = items.filter(x => x.st === 'fail').length, gw = items.filter(x => x.st === 'warn').length;
      const open = gf || gw || W.vOpen === g;
      h += `<div class="wb-vg${open ? ' open' : ''}" data-vg="${g}"><div class="wb-vgh">${icon('chev', 12)}${gf ? STAT.err : gw ? STAT.need : STAT.ok}<b>${title}</b><em>${items.length - gf - gw}/${items.length} passed${gw ? ` · ${gw} warnings` : ''}${gf ? ` · ${gf} failed` : ''}</em></div><div class="wb-vgb">`;
      items.sort((x, y) => ({ fail: 0, warn: 1, pass: 2 }[x.st] - { fail: 0, warn: 1, pass: 2 }[y.st]));
      const AMPC = (window.BohemeAmpel && BohemeAmpel.light) || { g: '#2e7d32', y: '#c88a00', r: '#c62828' };
      const ampOf = x => x.g !== 'plaus' ? '' : (x.amp || (x.st === 'pass' ? 'g' : ''));
      h += items.map(x => `<div class="wb-vr ${x.st}"${x.key ? ` data-k="${x.key}"` : ''}>${ico[x.st]}<span>${ampOf(x) ? `<i class="wb-amp" style="background:${AMPC[ampOf(x)]}" title="Traffic light (same limits as the ISO tab): ${{ g: 'green – ok', y: 'yellow – close to the limit or reduced performance', r: 'red – limit exceeded' }[ampOf(x)]}"></i>` : ''}${esc(x.item)}</span><em title="${esc(x.detail || '')}">${esc(x.detail || '')}</em></div>`).join('');
      h += '</div></div>';
    }
    box.innerHTML = h;
    $('#wbValRun').addEventListener('click', () => { renderValidation(); addHistory('edit', 'Validation run: ' + ($('#wbCheck .wb-vsum') || {}).textContent); });
    $$('.wb-vgh', box).forEach(x => x.addEventListener('click', () => { const g = x.parentElement; g.classList.toggle('open'); W.vOpen = g.classList.contains('open') ? g.dataset.vg : null; }));
    $$('.wb-vr[data-k]', box).forEach(x => x.addEventListener('click', () => W.S.focusKey(x.dataset.k, 1.1)));
    renderStatus();
  }

  function renderCheck() { renderValidation(); }

  function addHistory(kind, text) {
    W.history.unshift({ t: new Date(), kind, text });
    if (W.history.length > 200) W.history.pop();
    if (W.tabB === 'history') renderHistory();
  }
  function renderHistory() {
    const box = $('#wbHistory');
    if (!box) return;
    const ic = { edit: 'erase', solve: 'play', fluid: 'fluid', file: 'save' };
    box.innerHTML = W.history.length ? W.history.map(h => `<div class="wb-hrow ${h.kind}">${icon(ic[h.kind] || 'info', 14)}<time>${h.t.toLocaleTimeString()}</time><span>${esc(h.text)}</span></div>`).join('') : '<div class="wb-note">No actions yet in this session. Edits, solutions and fluid changes are listed here.</div>';
  }

  function renderCharts() {
    const box = $('#wbCharts');
    if (!box) return;
    const r = results();
    if (!r) { box.innerHTML = `<div class="wb-empty">${icon('chart', 28)}<div>Charts appear after <b>Solve</b>.</div></div>`; return; }
    const S = W.S, sc = S.state.scales;
    const mode = ['p', 'q', 'u'].includes(W.chartMode) ? W.chartMode : 'p';
    const BW = Math.max(600, box.clientWidth || 1200), BH = Math.max(190, (box.clientHeight || 300) - 40);
    const wide = BW >= 900;
    const H = wide ? Math.max(150, BH - 46) : Math.max(150, Math.floor(BH / 2) - 46);
    const w1 = wide ? Math.floor((BW - 40) * 0.62) : BW - 30, w2 = wide ? Math.floor((BW - 40) * 0.38) : BW - 30;
    const vbars = (items, o) => {
      const AX = 52, TOP = 14, LAB = 58, ph = Math.max(80, H - TOP - LAB);
      const W1 = Math.max(w1 - 18, AX + items.length * 16), bw = (W1 - AX) / Math.max(1, items.length);
      const vmax = Math.max(o.max != null ? o.max : 0, ...items.map(x => x.v), 1e-9);
      const lines = (o.lines || []).filter(l => l.v <= vmax * 0.995);
      const vm2 = vmax, lo = Math.min(0, o.min != null ? o.min : 0), span = (vm2 - lo) || 1;
      const fsN = Math.max(10, Math.min(13, bw * 0.62));
      const Y = v => TOP + ph - ph * (v - lo) / span;
      const bars = items.map((x, i) => { const h = Math.max(2, ph * (x.v - lo) / span), X = AX + i * bw, cx = X + bw / 2; return `<g data-n="${esc(x.n)}" class="wb-cb"><rect x="${X + 2}" y="${TOP + ph - h}" width="${Math.max(2, bw - 4)}" height="${h}" rx="2" fill="${x.col}"${x.warn ? ' stroke="#c62828" stroke-width="2"' : ''}/>${bw >= 30 ? `<text x="${cx}" y="${TOP + ph - h - 4}" text-anchor="middle" class="wb-gt">${fmt(x.v, o.dec)}</text>` : ''}<text x="${cx}" y="${TOP + ph + 14}" text-anchor="end" style="font-size:${fsN}px" transform="rotate(-50 ${cx} ${TOP + ph + 14})">${esc(x.n)}</text><title>${esc(x.n)}: ${fmt(x.v, o.dec + 1)} ${o.unit}${x.tip ? ' · ' + esc(x.tip) : ''}</title></g>`; }).join('');
      const grid = [0, 0.25, 0.5, 0.75, 1].map(t => { const v = lo + t * span, y = Y(v); return `<line x1="${AX}" x2="${W1}" y1="${y}" y2="${y}" class="wb-gl"/><text x="${AX - 6}" y="${y + 4}" text-anchor="end" class="wb-gt">${fmt(v, o.axDec != null ? o.axDec : 0)}</text>`; }).join('');
      const gl = lines.map(l => `<line x1="${AX}" x2="${W1}" y1="${Y(l.v)}" y2="${Y(l.v)}" stroke="${l.c}" stroke-width="1.6" stroke-dasharray="7 5"/><text x="${W1 - 4}" y="${Y(l.v) - 4}" text-anchor="end" style="fill:${l.c};font-weight:600">${esc(l.t)} ${fmt(l.v, 2)} ${o.unit}</text>`).join('');
      return `<div class="wb-chart-s"><svg width="${W1}" height="${TOP + ph + LAB}">${grid}${bars}${gl}</svg></div>`;
    };
    const hbars = (items, o) => {
      const rh = Math.max(18, Math.min(30, (H - 6) / Math.max(1, items.length))), NW = 70, VW = o.vw || 64, BWd = Math.max(120, w2 - 18 - NW - VW);
      const vmax = Math.max(o.max != null ? o.max : 0, ...items.map(c => c.v), 1e-9);
      const ref = o.ref != null ? NW + BWd * o.ref / vmax : null;
      const rows = items.map((c, i) => { const y = i * rh + 3, bl = Math.max(1, BWd * c.v / vmax); return `<g data-n="${esc(c.n)}" class="wb-cb"><text x="${NW - 6}" y="${y + rh * 0.62}" text-anchor="end">${esc(c.n)}</text><rect x="${NW}" y="${y + rh * 0.16}" width="${bl}" height="${rh * 0.62}" rx="3" fill="${c.col || 'url(#wbg1)'}"/><text x="${NW + bl + 5}" y="${y + rh * 0.62}" class="wb-gt">${c.lab != null ? c.lab : fmt(c.v, o.dec)}</text><title>${esc(c.n)}: ${c.tip || fmt(c.v, o.dec + 1) + ' ' + o.unit}</title></g>`; }).join('');
      const rl = ref != null ? `<line x1="${ref}" x2="${ref}" y1="0" y2="${items.length * rh + 6}" stroke="#c62828" stroke-width="1.4" stroke-dasharray="5 4"/>` : '';
      return `<svg width="${NW + BWd + VW}" height="${items.length * rh + 8}"><defs><linearGradient id="wbg1" x1="0" x2="1"><stop offset="0" stop-color="#38e1c8"/><stop offset="1" stop-color="#8a6bff"/></linearGradient></defs>${rows}${rl}</svg>`;
    };
    const nMax = Math.max(6, Math.min(20, Math.floor((H - 6) / 22)));
    const comps = (r.components || []).map(c => ({ n: String(c.name).trim(), t: String(c.type || '').toUpperCase(), q: Math.abs(Number(c.q)), u: Math.abs(Number(c.u)), dp: Math.abs(Number(c.dp)), d: Number(c.d), n1: String(c.n1).trim(), n2: String(c.n2).trim() }));
    const card = (t, sub, body, cls) => `<div class="wb-chart ${cls}"><div class="wb-chart-t">${t} <small>${sub}</small></div>${body}</div>`;
    let c1 = '', c2 = '', note = '';
    if (mode === 'p') {
      const nodes = (r.nodes || []).map(n => ({ n: String(n.id), p: Number(n.ptot) })).filter(x => Number.isFinite(x.p)).sort((a, b) => b.p - a.p);
      const items = nodes.map(x => ({ n: x.n, v: x.p, col: S.pcol(0.22 + 0.78 * (x.p - sc.pmin) / ((sc.pmax - sc.pmin) || 1)) }));
      c1 = card('Total pressure per node [bar]', 'sorted · click a bar', vbars(items, { unit: 'bar', dec: 0, min: Math.min(0, sc.pmin), max: sc.pmax }), 'wb-chart-1');
      const top = comps.filter(c => !/^(P|UPM|UCP|UPT)/.test(c.t) && Number.isFinite(c.dp)).sort((a, b) => b.dp - a.dp).slice(0, nMax).map(c => ({ n: c.n, v: c.dp }));
      c2 = card('Largest pressure drops |Δp| [bar]', 'all non-pump components', hbars(top, { unit: 'bar', dec: 2 }), 'wb-chart-2');
    } else if (mode === 'q') {
      const all = comps.filter(c => Number.isFinite(c.q) && c.q > 1e-6).sort((a, b) => b.q - a.q);
      const qm = Math.max(...all.map(c => c.q), 1e-9);
      const items = all.map(c => ({ n: c.n, v: c.q, col: S.pcol(0.22 + 0.78 * c.q / qm), tip: c.t }));
      c1 = card('Flow rate per component |Q| [m³/h]', 'sorted · click a bar · components without flow are left out', vbars(items, { unit: 'm³/h', dec: 2, axDec: 1 }), 'wb-chart-1');
      const pumps = comps.filter(c => /^(P|UPM|UCP)/.test(c.t)).reduce((a, c) => a + c.q, 0);
      const users = comps.filter(c => c.t === 'U' && c.q > 1e-6).sort((a, b) => b.q - a.q).slice(0, nMax).map(c => ({ n: c.n, v: c.q, lab: fmt(c.q, 3) + (pumps > 0 ? '  (' + fmt(100 * c.q / pumps, 1) + ' %)' : ''), tip: fmt(c.q, 4) + ' m³/h' + (pumps > 0 ? ' = ' + fmt(100 * c.q / pumps, 1) + ' % of the pump flow' : '') }));
      c2 = card('Consumers |Q| [m³/h]', pumps > 0 ? 'share of the pump flow ' + fmt(pumps, 3) + ' m³/h' : 'consumers U…', users.length ? hbars(users, { unit: 'm³/h', dec: 3, vw: 120 }) : '<div class="wb-empty">No consumers with flow.</div>', 'wb-chart-2');
    } else {
      const inlets = new Set(comps.filter(c => /^(P|UPM|UCP)/.test(c.t) || /^UPT\d*B$/i.test(c.n)).map(c => c.n1.toUpperCase()));
      const isS = n => /^S/i.test(n);
      const isoV = (id, dflt) => { const el = document.getElementById(id); const v = el ? parseFloat(String(el.value).replace(',', '.')) : NaN; return v > 0 ? v : dflt; };
      const LIM = { s: isoV('isoUmaxS', 3), r: isoV('isoUmaxLP', 6), p: isoV('isoUmaxHP', 9) }, COL = { s: '#7b3fbf', r: '#1e88e5', p: '#e65100' }, NAME = { s: 'suction', r: 'return', p: 'pressure' };
      const PN = {}; (r.nodes || []).forEach(n => { PN[String(n.id).trim().toUpperCase()] = Number(n.ptot); });
      const pAt = n => isS(n) ? 0 : (Number.isFinite(PN[n.toUpperCase()]) ? PN[n.toUpperCase()] : 0);
      const pTop = Math.max(...Object.values(PN).filter(Number.isFinite), 1);
      const pipes = comps.filter(c => /^(R|RZ|RR)$/.test(c.t) && Number.isFinite(c.u) && c.d > 0 && c.d < 0.2).map(c => {
        const low = Math.max(pAt(c.n1), pAt(c.n2)) < 0.25 * pTop;
        const k = !low ? 'p' : (inlets.has(c.n1.toUpperCase()) || inlets.has(c.n2.toUpperCase()) ? 's' : 'r');
        return Object.assign(c, { k, ratio: c.u / LIM[k] });
      }).sort((a, b) => b.u - a.u);
      const items = pipes.map(c => ({ n: c.n, v: c.u, col: COL[c.k], warn: c.ratio > 1, tip: NAME[c.k] + ' line · d = ' + fmt(c.d * 1000, 1) + ' mm · limit ' + LIM[c.k] + ' m/s' }));
      const umax = Math.max(...pipes.map(c => c.u), 0.1) * 1.18;
      const above = [['suction', LIM.s], ['return', LIM.r], ['pressure', LIM.p]].filter(x => x[1] > umax * 0.995).map(x => x[0] + ' ' + x[1]);
      c1 = card('Flow velocity per pipe u [m/s]', '<span style="color:' + COL.p + '">■</span> pressure · <span style="color:' + COL.r + '">■</span> return · <span style="color:' + COL.s + '">■</span> suction line · dashed: limits from the ISO tab' + (above.length ? ' (above the chart: ' + above.join(', ') + ' m/s)' : ''), vbars(items, { unit: 'm/s', dec: 2, axDec: 1, max: umax, lines: [{ v: LIM.s, t: 'suction limit', c: COL.s }, { v: LIM.r, t: 'return limit', c: COL.r }, { v: LIM.p, t: 'pressure limit', c: COL.p }] }), 'wb-chart-1');
      const rk = pipes.slice().sort((a, b) => b.ratio - a.ratio).slice(0, nMax).map(c => ({ n: c.n, v: c.ratio, col: c.ratio > 1 ? ((window.BohemeAmpel && BohemeAmpel.light.r) || '#c62828') : c.ratio > 0.8 ? ((window.BohemeAmpel && BohemeAmpel.light.y) || '#c88a00') : COL[c.k], lab: fmt(100 * c.ratio, 0) + ' %  (' + fmt(c.u, 2) + ' m/s, ' + NAME[c.k] + ')', tip: fmt(c.u, 3) + ' m/s = ' + fmt(100 * c.ratio, 0) + ' % of the ' + NAME[c.k] + '-line limit ' + LIM[c.k] + ' m/s' }));
      c2 = card('Velocity relative to limit', 'u / u<sub>max</sub> · red line = 100 % · bars: red > 100 %, yellow 80 – 100 %', hbars(rk, { unit: '', dec: 2, vw: 200, ref: 1, max: 1.05 }), 'wb-chart-2');
      note = '<div class="wb-chart-note">Velocity limits are taken from the ISO tab (U max HP ' + LIM.p + ' / return ' + LIM.r + ' / suction ' + LIM.s + ' m/s; course values: b) aeronautical 9 / 6 / 3 m/s, a) standard hydraulics 6 / 4 / 1.5 m/s) – change them there. Line type from the solution: low-pressure pipes (both ends below 25 % of the highest system pressure) feeding a pump inlet = suction, other low-pressure pipes = return, all others = pressure.</div>';
    }
    const bar = `<div class="wb-chart-bar"><span class="wb-seg wb-cseg">${[['p', 'Pressure'], ['q', 'Flow'], ['u', 'Velocity']].map(([k, t]) => `<button data-cm="${k}" class="${mode === k ? 'on' : ''}">${t}</button>`).join('')}</span></div>`;
    box.innerHTML = bar + `<div class="wb-charts${wide ? '' : ' wb-charts-col'}">${c1}${c2}</div>` + note;
    $$('[data-cm]', box).forEach(b => b.addEventListener('click', () => { W.chartMode = b.dataset.cm; renderCharts(); }));
    $$('[data-n]', box).forEach(g => g.addEventListener('click', () => { const k = keyOfName(g.dataset.n); if (k) W.S.focusKey(k, 1.1); }));
    if (!W.chartRO && typeof ResizeObserver !== 'undefined') { let tmr = 0, last = ''; W.chartRO = new ResizeObserver(() => { const sz = box.clientWidth + 'x' + box.clientHeight; if (sz === last) return; last = sz; clearTimeout(tmr); tmr = setTimeout(() => { if (W.tabB === 'charts' && box.offsetParent) renderCharts(); }, 120); }); W.chartRO.observe(box); }
  }

  function renderStatus() {
    const s = $('#wbStatus');
    if (!s) return;
    const M = model();
    const K = kpis();
    const st = W.S.state;
    const T = ($('#fluidT') || {}).value;
    const state = W.solving ? ['busy', 'Solving…'] : st.stale ? ['warn', 'Model changed – solve again'] : K ? (K.conv ? ['ok', 'Solved'] : ['bad', 'Not converged']) : ['idle', 'Ready'];
    s.innerHTML = `<span class="wb-st ${state[0]}"><i></i>${state[1]}</span>${(() => { const nAll = M ? M.comps.length : 0, nOk = M ? M.comps.filter(c => !c.error && c.ends && c.ends.length === 2).length : 0; return `<span title="${nAll} component cells in the grid">${nOk} components${nAll > nOk ? ` <b style="color:#c62828">+ ${nAll - nOk} not connected</b>` : ''}</span>`; })()}${(() => { const nm = M ? [...new Set(M.nodes.map(n => String(n.name).toUpperCase()))] : []; const nS = nm.filter(x => /^S(_|$)/.test(x)).length; return `<span title="${M ? M.nodes.length : 0} node cells in the grid – a node can sit in several cells, and every S cell is the same reservoir (pressure reference). The solver counts the ${nm.length - nS} hydraulic nodes; the 3D tab draws one tank per circuit.">${nm.length - nS} nodes ${nS ? '+ reservoir S' : '· <b style="color:#c62828">no reservoir S</b>'}</span>`; })()}<span class="wb-st-ci">${M ? circuits().length : 0} circuits</span><span class="wb-st-fl" title="${esc(fluidLabel())} · ${esc(T)} °C">${icon('fluid', 13)} <em>${esc(fluidLabel())}</em> · ${esc(T)} °C</span>${K ? `<span>iterations ${K.it}</span><span class="wb-st-res">residual ${K.res.toExponential(2)}</span>` : ''}${(() => { const r = results(); const pf = r && !W.solving ? physics(r) : []; const nf = pf.filter(f => f.lvl === 'fail').length, nw = pf.filter(f => f.lvl === 'warn').length; return nf ? `<span class="wb-st-phys bad" title="${esc(pf.filter(f => f.lvl === 'fail').map(f => f.item).join(' · '))}">⚠ not physical (${nf})</span>` : nw ? `<span class="wb-st-phys warn" title="${esc(pf.filter(f => f.lvl === 'warn').map(f => f.item).join(' · '))}">⚠ ${nw} physics warning${nw > 1 ? 's' : ''}</span>` : ''; })()}<span class="wb-st-msg">${esc(W.lastStatus || '')}</span>${W.lastVal && W.lastVal.length ? `<span class="wb-st-val ${W.lastVal.some(x => x.st === 'fail') ? 'bad' : W.lastVal.some(x => x.st === 'warn') ? 'warn' : 'ok'}" title="Result of the validation loop – details in Model Check">Validation ${W.lastVal.filter(x => x.st === 'pass').length}/${W.lastVal.length}</span>` : ''}<span class="wb-st-r">Units: bar · m³/h · m/s · mm</span><span class="wb-st-v" title="Loaded version of the BOHEME modules">BOHEME v${esc(window.BOHEME_V || '?')}</span>`;
    const sb = $('#wbSolve');
    if (sb) sb.classList.toggle('busy', W.solving);
    renderAlert();
  }
  function renderAlert() {
    const a = $('#wbAlert');
    if (!a) return;
    const r = results();
    const fs = r && !W.solving ? physics(r).filter(f => f.lvl === 'fail') : [];
    const sig = fs.map(f => f.item).join('|');
    if (!fs.length) { a.style.display = 'none'; a.innerHTML = ''; W.alertSig = ''; return; }
    if (W.alertSig === sig && a.innerHTML) { a.style.display = W.alertHide === sig ? 'none' : ''; return; }
    W.alertSig = sig;
    a.innerHTML = `<b>${icon('warn', 15)} Solution not physical – ${fs.length} critical finding${fs.length > 1 ? 's' : ''}</b><ul>${fs.slice(0, 4).map(f => `<li${f.key ? ` data-k="${f.key}"` : ''}><span>${esc(f.item)}</span></li>`).join('')}${fs.length > 4 ? `<li>… ${fs.length - 4} more</li>` : ''}</ul><div class="wb-alert-a"><button class="wb-btn" data-al="check">Details in Model Check</button><button class="wb-btn" data-al="hide">Hide</button></div>`;
    a.style.display = W.alertHide === sig ? 'none' : '';
    $$('li[data-k]', a).forEach(li => li.addEventListener('click', () => W.S.focusKey(li.dataset.k, 1.1)));
    $('[data-al="check"]', a).addEventListener('click', () => { W.tabB = 'check'; if (W.hideB) { W.hideB = false; applyLayout(); } tabs(); save(); renderValidation(); });
    $('[data-al="hide"]', a).addEventListener('click', () => { W.alertHide = sig; a.style.display = 'none'; });
  }
  function crumb() {
    const c = $('#wbCrumb'); if (c) c.textContent = W.sel ? nameOfKey(W.sel) : '';
    const d = $('#wbDetT');
    if (d) d.textContent = W.tabR === 'analysis' ? 'Details of “Solution”' : W.sel ? 'Details of “' + nameOfKey(W.sel) + '”' : 'Details of “Model”';
  }

  let rt = 0;
  function scheduleRefresh() { clearTimeout(rt); rt = setTimeout(renderAll, 40); }
  function renderAll() {
    renderTree();
    renderProps();
    renderAnalysis();
    renderCard();
    renderCheck();
    renderHistory();
    if (W.tabB === 'charts') renderCharts();
    renderNu();
    renderStatus();
    markTools();
    crumb();
  }

  const THEME = {
    bg: { '#0f0f1f': '#ffffff', '#1a1a2e': '#ffffff', '#16213e': '#eef1f5', '#0a0a1a': '#ffffff', '#15152a': '#fafafa', '#1a2a2a': '#f1f8f1', '#0f3460': '#e8e8e8', '#2a2a4a': '#f3f3f3', '#1a2a1a': '#e8f2e8', '#1f3a1f': '#e8f5e9', '#3a1f24': '#fdecea', '#2a1a3e': '#e5f1fb', '#1a4a80': '#e5f1fb', '#1a2a4a': '#eef1f5', '#2a1a1a': '#fdecea', '#2a2a1a': '#fff8e1', '#0a2a1a': '#e8f5e9', '#1a1a1a': '#f3f3f3', '#2a1a4a': '#f3e5f5', '#1a1a2a': '#f3f3f3', '#3a2a1a': '#fff3e0', '#1e2a3a': '#eef1f5', '#141428': '#fafafa', '#0d1b2a': '#ffffff', '#4472c4': '#e5f1fb', '#e94560': '#c62828', '#4caf50': '#2e7d32', '#2c3e50': '#eef1f5', '#2a2a3a': '#f3f3f3', '#0f2a1a': '#e8f5e9' },
    fg: { '#ffffff': '#1f1f1f', '#e0e0e0': '#1f1f1f', '#aaaacc': '#333333', '#c8d2e0': '#333333', '#aab3cc': '#444444', '#ffdd44': '#8a6500', '#6fc3f7': '#1565c0', '#e94560': '#c62828', '#4caf50': '#2e7d32', '#9fe79f': '#2e7d32', '#5fd068': '#2e7d32', '#ff6b81': '#c62828', '#ff8844': '#b5520b', '#888888': '#5f6368', '#ffd740': '#8a6500', '#ff5252': '#c62828', '#ccc': '#333333', '#cccccc': '#333333', '#ddd': '#333333', '#dddddd': '#333333', '#8fa3bf': '#5f6368', '#ffcc00': '#8a6500', '#ff6b6b': '#c62828', '#66bb6a': '#2e7d32', '#81c784': '#2e7d32', '#ffb300': '#c88a00', '#ffb74d': '#b26a00', '#ffa726': '#b26a00', '#ff9800': '#b26a00', '#90caf9': '#1565c0', '#64b5f6': '#1565c0', '#aaa': '#555555', '#aaaaaa': '#555555', '#bbb': '#555555', '#999': '#5f6368', '#999999': '#5f6368', '#ccd': '#333333', '#ccccdd': '#333333', '#ffb347': '#b26a00', '#ecf0f1': '#333333' },
    bd: { '#2a2a4a': '#c8c8c8', '#1a2a4a': '#dcdcdc', '#2a4a7a': '#b0b0b0', '#3b3b62': '#c8c8c8', '#2f6a2f': '#a5d6a7', '#6a2f3a': '#ef9a9a', '#ffdd44': '#d9a400', '#e94560': '#c62828', '#1a2a2a': '#e0e0e0', '#3a2a3a': '#e0c0c0', '#4caf50': '#66bb6a', '#4472c4': '#7eb4ea', '#0f3460': '#c8c8c8', '#16213e': '#c8c8c8', '#6fc3f7': '#7eb4ea' }
  };
  const PAPER = {
    bg: { '#0f0f1f': '#f8f7f4', '#0f3460': '#dfdcd6', '#16213e': '#e6e3dd', '#1a2a1a': '#e2eadc', '#2a2a4a': '#ebe9e4', '#15152a': '#f8f7f4', '#1a2a4a': '#e6e3dd' },
    bd: { '#2a2a4a': '#d3d0c9', '#1a2a4a': '#e1ded8', '#2a4a7a': '#bdb9b1', '#0f3460': '#d3d0c9' }
  };
  const paperRGB = {};
  const themeRGB = {};
  function toRGB(hex) { let h = hex.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`; }
  for (const k of ['bg', 'fg', 'bd']) { themeRGB[k] = {}; for (const [a, b] of Object.entries(THEME[k])) themeRGB[k][toRGB(a)] = b; }
  for (const k of ['bg', 'bd']) { paperRGB[k] = {}; for (const [a, b] of Object.entries(PAPER[k])) paperRGB[k][toRGB(a)] = b; }
  function recolor(el) {
    if (!el || el.nodeType !== 1 || el.closest('#wb')) return;
    const st = el.style;
    if (st && st.length) {
      const paper = !!el.closest('#tab-iso,#tab-schematic,#tab-qr');
      const bg = st.backgroundColor;
      if (bg && paper && paperRGB.bg[bg]) st.backgroundColor = paperRGB.bg[bg];
      else if (bg && themeRGB.bg[bg]) st.backgroundColor = themeRGB.bg[bg];
      if (st.backgroundImage && /gradient/.test(st.backgroundImage)) { st.backgroundImage = 'none'; if (!st.backgroundColor) st.backgroundColor = '#ffffff'; }
      const fg = st.color;
      if (fg && themeRGB.fg[fg]) st.color = themeRGB.fg[fg];
      for (const side of ['Top', 'Right', 'Bottom', 'Left']) { const c = st['border' + side + 'Color']; if (c && paper && paperRGB.bd[c]) st['border' + side + 'Color'] = paperRGB.bd[c]; else if (c && themeRGB.bd[c]) st['border' + side + 'Color'] = themeRGB.bd[c]; }
      if (st.borderRadius && parseFloat(st.borderRadius) > 3) st.borderRadius = '2px';
      if (st.boxShadow && st.boxShadow !== 'none') st.boxShadow = '0 2px 8px rgba(0,0,0,.18)';
    }
  }
  function recolorTree(root) { if (!root || root.nodeType !== 1) return; recolor(root); root.querySelectorAll('[style]').forEach(recolor); }
  function themeInit() {
    document.body.classList.add('bh-light');
    const roots = ['#tab-view3d', '#tab-iso', '#tab-schematic', '#tab-qr'].map(q => $(q)).filter(Boolean);
    roots.forEach(recolorTree);
    [...document.body.children].forEach(ch => { if (ch.tagName !== 'HEADER' && !ch.classList.contains('tab-content') && ch.tagName !== 'SCRIPT') recolorTree(ch); });
    const obs = new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'childList') m.addedNodes.forEach(n => { if (n.nodeType === 1 && (m.target === document.body ? n.tagName !== 'HEADER' && !n.classList.contains('tab-content') : true)) recolorTree(n); });
        else if (m.type === 'attributes') recolor(m.target);
      }
    });
    roots.forEach(r => obs.observe(r, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] }));
    obs.observe(document.body, { childList: true });
    const bodyObs = new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.tagName !== 'HEADER' && !n.classList.contains('tab-content') && n.tagName !== 'SCRIPT') obs.observe(n, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] }); })));
    bodyObs.observe(document.body, { childList: true });
    [...document.body.children].forEach(n => { if (n.tagName !== 'HEADER' && !n.classList.contains('tab-content') && n.tagName !== 'SCRIPT') obs.observe(n, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] }); });
  }

  const SHEET = { get r2() { return typeof R !== 'undefined' ? R : 50; }, get c2() { return typeof C !== 'undefined' ? C : 40; } };
  function wireAxis(t) { const x = String(t || '').trim(); return x === 'I' ? 'v' : x === '-' ? 'h' : null; }
  function cellType(Dd, r, c) {
    const t = Dd[r + ',' + c];
    if (!t || !String(t).trim()) return 'empty';
    const S = W.S;
    if (S.isWireText(t)) return 'wire';
    if (S.isNodeText(t)) return 'node';
    if (S.isComponentText(t)) return 'comp';
    return 'other';
  }
  function swapD(target) { const saved = Object.assign({}, D); for (const k in D) delete D[k]; Object.assign(D, target); return saved; }
  function analyseState(target) { const saved = swapD(target); try { return W.S.analyse(); } finally { swapD(saved); } }
  function shiftState(Dd, M, axis, at) {
    const nd = {};
    for (const k in Dd) {
      const v = Dd[k];
      if (v == null || v === '') continue;
      let [r, c] = k.split(',').map(Number);
      if (axis === 'r' && r >= at) r++;
      if (axis === 'c' && c >= at) c++;
      nd[r + ',' + c] = v;
    }
    for (const comp of M.comps) for (const e of comp.ends) {
      const a = comp.cell, b = e.node;
      if (axis === 'r' && a.c === b.c && Math.min(a.r, b.r) < at && at <= Math.max(a.r, b.r)) nd[at + ',' + a.c] = 'I';
      if (axis === 'c' && a.r === b.r && Math.min(a.c, b.c) < at && at <= Math.max(a.c, b.c)) nd[a.r + ',' + at] = '-';
    }
    return nd;
  }
  function shiftColors(axis, at) {
    if (typeof customColors === 'undefined') return null;
    const before = Object.assign({}, customColors), nc = {};
    for (const k in customColors) { let [r, c] = k.split(',').map(Number); if (axis === 'r' && r >= at) r++; if (axis === 'c' && c >= at) c++; nc[r + ',' + c] = customColors[k]; }
    for (const k in customColors) delete customColors[k];
    Object.assign(customColors, nc);
    return before;
  }
  function freeName(prefix, Dd, extra) {
    const used = new Set(Object.values(Dd).map(v => String(v).trim().split(/\s+/)[0].toUpperCase()));
    (extra || []).forEach(n => used.add(n.toUpperCase()));
    for (let i = 1; i < 999; i++) { const n = prefix + (i < 10 ? '0' + i : i); if (!used.has(n.toUpperCase())) return n; }
    return prefix + Date.now() % 1000;
  }
  function planLine(Dd, kk, r, c) {
    const axis = wireAxis(Dd[r + ',' + c]);
    const dirs = axis === 'v' ? [[-1, 0], [1, 0]] : [[0, -1], [0, 1]];
    const sides = dirs.map(([dr, dc]) => {
      let k = 1;
      while (k < 60 && wireAxis(Dd[(r + k * dr) + ',' + (c + k * dc)]) === axis) k++;
      const er = r + k * dr, ec = c + k * dc;
      return { dr, dc, k, type: cellType(Dd, er, ec), name: String(Dd[er + ',' + ec] || '').trim().split(/\s+/)[0] };
    });
    return { axis, sides };
  }
  function selQuiet(k) { const s3 = window.BohemeScene3D && window.BohemeScene3D.state; if (s3) s3.focusNext = false; try { W.S.select(k); } finally { if (s3) s3.focusNext = true; } }
  function insertIntoLine(kk, r, c) {
    const S = W.S, info = S.KIND[kk];
    if (!info) return;
    let Dd = Object.assign({}, D);
    const M0 = model() || S.analyse();
    const err0 = new Set(M0.comps.filter(x => x.error).map(x => x.name));
    let { axis, sides } = planLine(Dd, kk, r, c);
    const bad = sides.find(sd => sd.type !== 'node' && sd.type !== 'comp');
    if (bad) { hint('This line does not end in a node or component on both sides – a component cannot be inserted here.'); return; }
    let shifted = null;
    for (let pass = 0; pass < 2; pass++) {
      const tight = sides.find(sd => sd.type === 'comp' && sd.k === 1);
      if (!tight) break;
      const at = axis === 'v' ? (tight.dr < 0 ? r : r + 1) : (tight.dc < 0 ? c : c + 1);
      const maxR = Math.max(...Object.keys(Dd).map(k => +k.split(',')[0])), maxC = Math.max(...Object.keys(Dd).map(k => +k.split(',')[1]));
      if ((axis === 'v' && maxR + 1 > SHEET.r2) || (axis === 'h' && maxC + 1 > SHEET.c2)) { hint('No room: inserting a ' + (axis === 'v' ? 'row' : 'column') + ' would push the schematic beyond the last ' + (axis === 'v' ? 'row' : 'column') + ' of the sheet (' + (axis === 'v' ? SHEET.r2 : SHEET.c2) + ').'); return; }
      Dd = shiftState(Dd, analyseState(Dd), axis === 'v' ? 'r' : 'c', at);
      shifted = shifted || { axis: axis === 'v' ? 'r' : 'c', at };
      if (axis === 'v' && tight.dr < 0) r++;
      if (axis === 'h' && tight.dc < 0) c++;
      ({ axis, sides } = planLine(Dd, kk, r, c));
    }
    const name = (kk === 'UPTa' || kk === 'UPTb') ? null : freeName(info.prefix, Dd);
    if (!name) { hint('A PTU half cannot be inserted into a line – place both halves in free cells.'); return; }
    const target = Object.assign({}, Dd);
    target[r + ',' + c] = S.buildTok(name, info.fields.map(f => f[3]), axis === 'v' ? '^' : '>', []);
    const newNodes = [];
    for (const sd of sides) {
      if (sd.type === 'comp') {
        const nk = (r + sd.dr) + ',' + (c + sd.dc);
        const nn = freeName('N', target, newNodes);
        newNodes.push(nn);
        target[nk] = nn + ' 0';
      }
    }
    const M1 = analyseState(target);
    const nc = M1.comps.find(x => x.cell.key === r + ',' + c);
    const newErr = M1.comps.filter(x => x.error && x.cell.key !== r + ',' + c && !err0.has(x.name));
    if (!nc || nc.error || nc.ends.length !== 2 || newErr.length) {
      hint('Not inserted: ' + (nc && nc.error ? name + ' – ' + nc.error : newErr.length ? 'it would break ' + newErr.map(x => x.name).join(', ') : 'the topology check failed') + '.');
      return;
    }
    const ops = [];
    const keys = new Set([...Object.keys(D), ...Object.keys(target)]);
    keys.forEach(k => { const a = D[k] == null ? null : D[k], b = target[k] == null ? null : target[k]; if (a !== b) ops.push([k, b]); });
    let colorsBefore = null;
    if (shifted) colorsBefore = shiftColors(shifted.axis, shifted.at);
    const snapBefore = JSON.stringify(D);
    S.commit(ops, `Inserted ${info.title} ${name} into the line${newNodes.length ? ' with new node ' + newNodes.join(', ') : ''}${shifted ? ' (' + (shifted.axis === 'r' ? 'row' : 'column') + ' inserted to make room)' : ''}`);
    if (colorsBefore) W.colorUndo.push({ snap: snapBefore, colors: colorsBefore });
    S.setTool('select');
    selQuiet(r + ',' + c);
    hint(`${name} inserted${newNodes.length ? ', new node ' + newNodes.join(', ') : ''}${shifted ? ' – a ' + (shifted.axis === 'r' ? 'row' : 'column') + ' was inserted to make room' : ''}.`);
  }
  function endsByComp(M) { const o = {}; M.comps.forEach(x => { o[x.name] = x.ends.map(e => String(e.node.text).trim().split(/\s+/)[0].toUpperCase()).sort().join('|') + (x.error ? '!' : ''); }); return o; }
  function tapNode(r, c) {
    const S = W.S;
    const Dd = Object.assign({}, D);
    const { sides } = planLine(Dd, null, r, c);
    const nodeSides = sides.filter(sd => sd.type === 'node'), compSides = sides.filter(sd => sd.type === 'comp');
    if (nodeSides.length !== 1 || compSides.length !== 1) { hint('A node can only be tapped into a line that runs from a component to a node.'); return; }
    const ns = nodeSides[0];
    const srcKey = (r + ns.k * ns.dr) + ',' + (c + ns.k * ns.dc);
    const tok = String(Dd[srcKey]).trim();
    const name = tok.split(/\s+/)[0];
    const target = Object.assign({}, Dd);
    target[r + ',' + c] = tok;
    const before = endsByComp(analyseState(Dd)), after = endsByComp(analyseState(target));
    const changed = Object.keys(before).filter(k => before[k] !== after[k]);
    if (changed.length || Object.keys(after).length !== Object.keys(before).length) { hint('Not inserted: the node tap would change the connections of ' + (changed.join(', ') || 'the network') + '.'); return; }
    S.commit([[r + ',' + c, tok]], `Tapped node ${name} into the line (same hydraulic node, branch point)`);
    S.setTool('select');
    selQuiet(r + ',' + c);
    hint(`Branch point ${name} inserted – it is the same hydraulic node as ${name}, results stay identical. Draw a line from here to add a branch.`);
  }
  function planWire(cells) {
    const S = W.S;
    const Dd = Object.assign({}, D);
    const fail = msg => ({ ok: false, msg });
    if (!cells || cells.length < 2) return fail('Drag from a node or component to where the line should go.');
    const tokAt = ([r, c]) => String(Dd[r + ',' + c] || '').trim();
    const kindOf = t => !t ? 'empty' : S.isNodeText(t) ? 'node' : S.isComponentText(t) ? 'comp' : wireAxis(t) ? 'wire' : 'other';
    const nm = t => t.split(/\s+/)[0];
    const kinds = cells.map(cell => kindOf(tokAt(cell)));
    const last = cells.length - 1;
    if (kinds[0] !== 'node' && kinds[0] !== 'comp' && kinds[last] !== 'node' && kinds[last] !== 'comp') return fail('Start or end the line on a node (yellow) or a component – a line on its own connects nothing.');
    if (kinds[0] === 'wire' || kinds[last] === 'wire' || kinds[0] === 'other' || kinds[last] === 'other') return fail('End the line on a node, a component or an empty cell – not on another line.');
    let corner = -1;
    for (let i = 1; i < last; i++) { const p = cells[i - 1], q = cells[i + 1]; if (p[0] !== q[0] && p[1] !== q[1]) corner = i; }
    for (let i = 1; i < last; i++) if (kinds[i] === 'other') return fail('The line crosses a text cell.');
    const axisAt = i => { const q = cells[Math.min(i + 1, last)], p = cells[Math.max(i - 1, 0)]; return (i === corner) ? null : (p[1] === q[1] ? 'v' : 'h'); };
    for (let i = 1; i < last; i++) if (kinds[i] === 'wire' && i !== corner && wireAxis(tokAt(cells[i])) !== axisAt(i)) return fail('The line crosses another line – put a node where lines meet.');
    if (corner > 0 && kinds[corner] === 'wire') return fail('A line cannot bend on an existing line – choose another corner.');
    const role = cells.map((cell, i) => kinds[i]);
    const newNodes = [], target = Object.assign({}, Dd);
    const extra = [];
    const newNode = i => { const n = freeName('N', target, extra); extra.push(n); newNodes.push(n); role[i] = 'node'; target[cells[i][0] + ',' + cells[i][1]] = n + ' 0'; };
    if (role[0] === 'empty') newNode(0);
    if (role[last] === 'empty') newNode(last);
    const segsWithComp = (lo, hi) => { for (let i = lo + 1; i < hi; i++) if (role[i] === 'comp') return true; return false; };
    if (corner > 0 && role[corner] === 'empty') {
      let lo = corner, hi = corner;
      while (lo > 0 && role[lo - 1] !== 'node' && role[lo - 1] !== 'comp') lo--;
      while (hi < last && role[hi + 1] !== 'node' && role[hi + 1] !== 'comp') hi++;
      const leftEnd = lo - 1 >= 0 ? role[lo - 1] : null, rightEnd = hi + 1 <= last ? role[hi + 1] : null;
      const nameAt = i => nm(String(target[cells[i][0] + ',' + cells[i][1]] || '')).toUpperCase();
      if (leftEnd === 'node' && rightEnd === 'node' && nameAt(lo - 1) === nameAt(hi + 1)) return fail(`Both ends are ${nm(String(target[cells[lo - 1][0] + ',' + cells[lo - 1][1]] || ''))} – the same hydraulic node. A pipe between them would carry nothing.`);
      if (leftEnd === 'node' && rightEnd === 'node') role[corner] = 'pipe';
      else newNode(corner);
    }
    const pipes = [];
    const stops = [];
    role.forEach((r, i) => { if (r === 'node' || r === 'comp' || r === 'pipe') stops.push(i); });
    for (let s = 0; s < stops.length - 1; s++) {
      const i = stops[s], j = stops[s + 1];
      const ri = role[i], rj = role[j];
      if (ri === 'pipe' || rj === 'pipe') continue;
      if (ri === 'node' && rj === 'node') {
        const na = nm(target[cells[i][0] + ',' + cells[i][1]]), nb = nm(target[cells[j][0] + ',' + cells[j][1]]);
        if (na.toUpperCase() === nb.toUpperCase()) return fail(`Both ends are ${na} – the same hydraulic node. A pipe between them would carry nothing.`);
        const free = []; for (let x = i + 1; x < j; x++) if (role[x] === 'empty' || role[x] === 'wire') free.push(x);
        if (!free.length) return fail(`${na} and ${nb} would sit directly next to each other – drag at least one cell further so a pipe fits in between.`);
        const mid = (i + j) / 2; free.sort((p, q) => Math.abs(p - mid) - Math.abs(q - mid));
        const x = free[0];
        if (role[x] === 'wire') return fail('A pipe would have to go onto an existing line – draw the line in a free area.');
        role[x] = 'pipe';
      } else if (ri === 'comp' && rj === 'comp') {
        const free = []; for (let x = i + 1; x < j; x++) if (role[x] === 'empty') free.push(x);
        if (!free.length) return fail('Two components need a node between them – leave one free cell.');
        const mid = (i + j) / 2; free.sort((p, q) => Math.abs(p - mid) - Math.abs(q - mid));
        newNode(free[0]);
        s = -1; stops.length = 0; role.forEach((r, k) => { if (r === 'node' || r === 'comp' || r === 'pipe') stops.push(k); });
      }
    }
    const info = S.KIND.R;
    role.forEach((r, i) => {
      const key = cells[i][0] + ',' + cells[i][1];
      if (r === 'pipe') { const n = freeName('R', target, extra); extra.push(n); pipes.push({ name: n, key, i }); const nx = cells[Math.min(i + 1, last)], pv = cells[Math.max(i - 1, 0)], to = i < last ? nx : cells[i], fr = i < last ? cells[i] : pv; const o = to[0] > fr[0] ? 'v' : to[0] < fr[0] ? '^' : to[1] > fr[1] ? '>' : '<'; target[key] = S.buildTok(n, info.fields.map(f => f[3]), o, []); }
      else if (r === 'empty') target[key] = axisAt(i) === 'h' ? '-' : 'I';
    });
    const M0 = analyseState(Dd), M1 = analyseState(target);
    const e0 = endsByComp(M0), e1 = endsByComp(M1);
    const touched = new Set([0, last].filter(i => kinds[i] === 'comp').map(i => nm(tokAt(cells[i])).toUpperCase()));
    for (const n of Object.keys(e0)) {
      if (e1[n] === e0[n]) continue;
      const en = x => String(x || '').replace('!', '').split('|').filter(Boolean);
      if (touched.has(n.toUpperCase()) && en(e0[n]).length < 2 && en(e1[n]).length > en(e0[n]).length && en(e0[n]).every(x => en(e1[n]).includes(x))) continue;
      if (touched.has(n.toUpperCase())) return fail(`${n} is already connected on both sides – start the new line at one of its nodes instead.`);
      return fail(`This line would change how ${n} is connected – draw it somewhere else or put a node in between.`);
    }
    for (const p of pipes) if (!e1[p.name] || e1[p.name].endsWith('!') || e1[p.name].split('|').length !== 2) return fail('The new pipe would not end in two nodes here.');
    for (const n of touched) { const e = Object.keys(e1).find(k => k.toUpperCase() === n); if (e && e1[e].endsWith('!') && !(e0[e] || '').endsWith('!')) return fail(`${n} would lose a connection.`); }
    const newWires = role.map((r, i) => r === 'empty' ? cells[i][0] + ',' + cells[i][1] : null).filter(Boolean);
    const usedAll = new Set(); M1.comps.forEach(x => x.ends.forEach(e => e.path.forEach(w => usedAll.add(w.key))));
    const loose = newWires.filter(k => !usedAll.has(k));
    if (loose.length) return fail('Part of this line would connect nothing – end it on a node or let it end in an empty cell (a node is added there).');
    const ops = [];
    new Set([...Object.keys(Dd), ...Object.keys(target)]).forEach(k => { const x = Dd[k] == null ? null : Dd[k], y = target[k] == null ? null : target[k]; if (x !== y) ops.push([k, y]); });
    if (!ops.length) return fail('Nothing to add – this connection already exists.');
    const endName = i => nm(String(target[cells[i][0] + ',' + cells[i][1]] || ''));
    const parts = [];
    if (pipes.length) parts.push((pipes.length > 1 ? 'pipes ' : 'pipe ') + pipes.map(p => p.name).join(', '));
    if (newNodes.length) parts.push((newNodes.length > 1 ? 'new nodes ' : 'new node ') + newNodes.join(', '));
    const what = parts.join(' and ') || 'connection line';
    const sel = pipes.length ? pipes[0].key : newNodes.length ? cells[role.findIndex((r, i) => target[cells[i][0] + ',' + cells[i][1]] === newNodes[newNodes.length - 1] + ' 0')].join(',') : null;
    let doneMsg = null;
    for (const t of touched) { const e = Object.keys(e1).find(k => k.toUpperCase() === t); if (!e) continue; const en2 = String(e1[e]).replace('!', '').split('|').filter(Boolean); doneMsg = en2.length === 2 ? `${e} now connects ${en2.join(' ↔ ')}.` : `${e} is attached to ${en2.join(', ')} – it still needs a node on its other side.`; }
    if (doneMsg && (pipes.length || newNodes.length)) doneMsg += ` Added ${what}.`;
    return { ok: true, ops, pipes, newNodes, sel, msg: `${endName(0)} → ${endName(last)}: adds ${what}${corner > 0 ? ' (with a bend)' : ''}`, done: doneMsg || `${endName(0)} and ${endName(last)} are now connected – added ${what}.${pipes.length ? ' Set length and diameter of the pipe on the right (default L = ' + info.fields[0][3] + ' m, d = ' + info.fields[1][3] + ' mm).' : ''}` };
  }
  function makeRoom(cells) {
    const S = W.S;
    const minR = Math.min(...cells.map(x => x[0])), minC = Math.min(...cells.map(x => x[1]));
    const maxR0 = Math.max(...cells.map(x => x[0])), maxC0 = Math.max(...cells.map(x => x[1]));
    const dr = Math.max(0, 1 - minR), dc = Math.max(0, 1 - minC);
    if (!dr && !dc) {
      if (maxR0 > SHEET.r2 || maxC0 > SHEET.c2) { hint(`This is beyond the edge of the drawing area (${SHEET.r2} rows × ${SHEET.c2} columns) – stay inside the grid.`); return null; }
      return { dr: 0, dc: 0 };
    }
    const keys = Object.keys(D).filter(k => String(D[k] == null ? '' : D[k]).trim());
    const mr = Math.max(0, ...keys.map(k => +k.split(',')[0])), mc = Math.max(0, ...keys.map(k => +k.split(',')[1]));
    if (mr + dr > SHEET.r2 || mc + dc > SHEET.c2 || maxR0 + dr > SHEET.r2 || maxC0 + dc > SHEET.c2) { hint('No room: the drawing cannot be moved ' + (dr ? dr + ' row(s) down' : '') + (dr && dc ? ' and ' : '') + (dc ? dc + ' column(s) right' : '') + ' without leaving the drawing area. Use a free cell inside the grid.'); return null; }
    const ops = keys.map(k => [k, null]).concat(keys.map(k => { const [r, c] = k.split(',').map(Number); return [(r + dr) + ',' + (c + dc), D[k]]; }));
    let colorsBefore = null;
    if (typeof customColors !== 'undefined') {
      colorsBefore = Object.assign({}, customColors);
      const nc = {};
      for (const k in customColors) { const [r, c] = k.split(',').map(Number); nc[(r + dr) + ',' + (c + dc)] = customColors[k]; }
      for (const k in customColors) delete customColors[k];
      Object.assign(customColors, nc);
    }
    const snapBefore = JSON.stringify(D);
    const s3 = window.BohemeScene3D && window.BohemeScene3D.state;
    if (s3 && s3.camera && s3.controls && typeof THREE !== 'undefined') { const u = s3.U || 2, v = new THREE.Vector3(dc * u, 0, dr * u); s3.camera.position.add(v); s3.controls.target.add(v); s3.controls.update(); }
    const sel = S.state && S.state.sel;
    S.commit(ops, 'Moved the drawing ' + (dr ? dr + ' row(s) down' : '') + (dr && dc ? ' and ' : '') + (dc ? dc + ' column(s) right' : '') + ' to make room');
    if (colorsBefore) W.colorUndo.push({ snap: snapBefore, colors: colorsBefore });
    if (sel && /^\d+,\d+$/.test(sel)) { const [r, c] = sel.split(',').map(Number); selQuiet((r + dr) + ',' + (c + dc)); }
    return { dr, dc, moved: true };
  }
  function roomMsg(m) { return m && m.moved ? ' The drawing was moved ' + (m.dr ? m.dr + ' row(s) down' : '') + (m.dr && m.dc ? ' and ' : '') + (m.dc ? m.dc + ' column(s) right' : '') + ' to make room (Undo moves it back).' : ''; }
  function finishWire(cells, axis) {
    const out = cells.some(x => x[0] < 1 || x[1] < 1 || x[0] > SHEET.r2 || x[1] > SHEET.c2);
    let room = null;
    if (out) { room = makeRoom(cells); if (!room) return; cells = cells.map(x => [x[0] + room.dr, x[1] + room.dc]); }
    const r0 = finishWire0(cells, axis);
    if (room && room.moved) { const h = document.getElementById('wbHint'); const prev = h ? h.textContent.trim() : ''; if (prev.indexOf('to make room') < 0) hint((prev ? prev + ' ' : '') + roomMsg(room).trim()); }
    return r0;
  }
  function finishWire0(cells, axis) {
    const straight = cells.length < 2 || cells.every(c => c[0] === cells[0][0]) || cells.every(c => c[1] === cells[0][1]);
    const tk = cell => String(D[cell[0] + ',' + cell[1]] || '').trim();
    const S0 = W.S;
    if (!(straight && cells.length >= 2 && S0.isNodeText(tk(cells[0])) && S0.isNodeText(tk(cells[cells.length - 1])))) {
      const plan = planWire(cells);
      if (!plan.ok) { hint(plan.msg); return; }
      S0.commit(plan.ops, 'Line: ' + plan.msg);
      if (plan.sel) selQuiet(plan.sel);
      hint(plan.done);
      return;
    }
    cells = cells.slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const S = W.S;
    const Dd = Object.assign({}, D);
    const wch = axis === 'h' ? '-' : 'I';
    const ops = cells.filter(([r, c]) => !Dd[r + ',' + c]).map(([r, c]) => [r + ',' + c, wch]);
    if (cells.length < 2) { if (ops.length) S.commit(ops, 'Drew a connection line (' + ops.length + ' cells)'); return; }
    const tokAt = ([r, c]) => String(Dd[r + ',' + c] || '').trim();
    const kindOf = t => !t ? 'empty' : S.isNodeText(t) ? 'node' : S.isComponentText(t) ? 'comp' : wireAxis(t) ? 'wire' : 'other';
    const nm = t => t.split(/\s+/)[0];
    const a = cells[0], b = cells[cells.length - 1], ta = tokAt(a), tb = tokAt(b), ka = kindOf(ta), kb = kindOf(tb);
    const inner = cells.slice(1, -1);
    const innerComp = inner.some(cell => kindOf(tokAt(cell)) === 'comp');
    const target = Object.assign({}, Dd); ops.forEach(([k, v]) => { target[k] = v; });
    if (ka === 'node' && kb === 'node' && !innerComp) {
      const na = nm(ta), nb = nm(tb);
      if (na.toUpperCase() === nb.toUpperCase()) { if (ops.length) S.commit(ops, 'Drew a connection line'); hint(`Both ends are ${na} – the same hydraulic node. A line between them carries nothing.`); return; }
      const free = inner.map((cell, i) => ({ cell, i })).filter(o => ['empty', 'wire'].includes(kindOf(tokAt(o.cell))));
      if (!free.length) {
        const M0 = analyseState(Dd), used = new Set();
        M0.comps.forEach(x => x.ends.forEach(e => used.add(String(e.node.text).trim().split(/\s+/)[0].toUpperCase())));
        const ua = used.has(na.toUpperCase()), ub = used.has(nb.toUpperCase());
        if (ua !== ub) {
          const loose = ua ? b : a, kept = ua ? a : b, looseTok = ua ? tb : ta, looseName = ua ? nb : na, keepName = ua ? na : nb;
          const dr = loose[0] - kept[0], dc = loose[1] - kept[1], far = [loose[0] + dr, loose[1] + dc];
          const lk = loose[0] + ',' + loose[1], fk = far[0] + ',' + far[1];
          if (far[0] >= 1 && far[1] >= 1 && !String(target[fk] || '').trim()) {
            const info = S.KIND.R, pname = freeName('R', target), o = dr > 0 ? 'v' : dr < 0 ? '^' : dc > 0 ? '>' : '<';
            const t2 = Object.assign({}, target); t2[lk] = S.buildTok(pname, info.fields.map(f => f[3]), o, []); t2[fk] = looseTok;
            const before = endsByComp(analyseState(target)), after = endsByComp(analyseState(t2));
            const okOld = !Object.keys(before).some(k => before[k] !== after[k]);
            const pe = after[pname] || '';
            if (okOld && !pe.endsWith('!') && pe.split('|').length === 2) {
              S.commit(ops.concat([[lk, t2[lk]], [fk, looseTok]]), `Moved ${looseName} one cell and connected it to ${keepName} with ${pname}`);
              selQuiet(lk);
              hint(`${looseName} was directly next to ${keepName}, so it was moved one cell further and the new pipe ${pname} now connects ${keepName} ↔ ${looseName}. Set length and diameter on the right.`);
              return;
            }
          }
          hint(`${looseName} sits directly next to ${keepName} and there is no free cell behind it – nothing was changed. Delete ${looseName} (or press Clean up) and drag Line from ${keepName} at least 2 cells into free space.`);
          return;
        }
        if (ops.length) S.commit(ops, 'Drew a connection line');
        hint(ua && ub ? `${na} and ${nb} are two different nodes directly next to each other – there is no cell for a component. Leave one free cell between them; a pipe is then placed there automatically.` : `${na} and ${nb} sit directly next to each other – leave at least one free cell between them; a pipe is then placed there automatically. Nodes are only connected through components.`);
        return;
      }
      const mid = (inner.length - 1) / 2;
      free.sort((p, q) => Math.abs(p.i - mid) - Math.abs(q.i - mid));
      const info = S.KIND.R, name = freeName('R', target), exp = [na.toUpperCase(), nb.toUpperCase()].sort().join('|');
      const before = endsByComp(analyseState(target));
      for (const { cell } of free) {
        const key = cell[0] + ',' + cell[1], t2 = Object.assign({}, target);
        t2[key] = S.buildTok(name, info.fields.map(f => f[3]), '^', []);
        const after = endsByComp(analyseState(t2));
        const changed = Object.keys(before).filter(k => before[k] !== after[k]);
        if (after[name] === exp && !changed.length) {
          S.commit(ops.filter(o => o[0] !== key).concat([[key, t2[key]]]), `Connected ${na} ↔ ${nb} with new pipe ${name}`);
          selQuiet(key);
          hint(`${na} and ${nb} are now connected by the new pipe ${name} (L = ${info.fields[0][3]} m, d = ${info.fields[1][3]} mm) – set its length and diameter on the right. Two nodes are only connected through a component.`);
          return;
        }
      }
      if (ops.length) S.commit(ops, 'Drew a connection line');
      hint(`Line drawn, but a pipe between ${na} and ${nb} would touch other connections – place a component on the line yourself (Component ▾).`);
      return;
    }
    if (ops.length) S.commit(ops, 'Drew a connection line (' + ops.length + ' cells)');
    const M = analyseState(target), ends = endsByComp(M);
    if ((ka === 'comp') !== (kb === 'comp') && (ka === 'node' || kb === 'node')) {
      const cn = nm(ka === 'comp' ? ta : tb), e = ends[cn];
      if (e && !e.endsWith('!') && e.split('|').length === 2) hint(`${cn} now connects ${e.split('|').join(' ↔ ')}.`);
      else hint(`${cn} is attached on this side – it still needs a node at its other end.`);
    } else if (ka === 'comp' && kb === 'comp') hint('A line between two components needs a node in between – click the line with the Node tool (N).');
    else hint('This line does not join a component to a node yet. Flow runs from a component along the line to the next node.');
  }
  function replacePipe(kk, r, c) {
    const S = W.S, info = S.KIND[kk];
    if (!info || kk === 'UPTa' || kk === 'UPTb') { hint('A PTU half cannot replace a pipe – place both halves in free cells.'); return; }
    const key = r + ',' + c, old = S.parseTok(String(D[key]));
    const Dd = Object.assign({}, D);
    const name = freeName(info.prefix, Dd);
    const target = Object.assign({}, Dd);
    target[key] = S.buildTok(name, info.fields.map(f => f[3]), old.orient || '^', []);
    const e0 = endsByComp(analyseState(Dd)), e1 = endsByComp(analyseState(target));
    const ends0 = e0[old.name], ends1 = e1[name];
    const others = Object.keys(e0).filter(n => n !== old.name && e0[n] !== e1[n]);
    if (!ends1 || ends1 !== ends0 || ends1.endsWith('!') || others.length) { hint(`${info.title} cannot replace ${old.name} here – the connections would change.`); return; }
    S.commit([[key, target[key]]], `Replaced pipe ${old.name} by ${info.title} ${name}`);
    selQuiet(key);
    hint(`${old.name} replaced by ${info.title} ${name} between ${ends1.split('|').join(' and ')} – set its values on the right (Undo brings the pipe back).`);
  }
  function installLineInsert() {
    const S = W.S;
    S.finishWire = finishWire;
    S.planWire = planWire;
    S.wireHint = hint;
    W.colorUndo = [];
    const pc = S.placeComponent, pn = S.placeNode, un = S.undo;
    S.placeComponent = (kk, r, c) => { if (r < 1 || c < 1 || r > SHEET.r2 || c > SHEET.c2) { const m = makeRoom([[r, c]]); if (!m) return; r += m.dr; c += m.dc; if (m.moved) { pc(kk, r, c); hint('Inserted.' + roomMsg(m)); return; } } const t = typeof D !== 'undefined' ? D[r + ',' + c] : null; if (t && wireAxis(t)) return insertIntoLine(kk, r, c); if (t && S.isComponentText(t) && S.kindKey(S.parseTok(t).name) === 'R' && kk !== 'R') return replacePipe(kk, r, c); if (t) { hint('This cell is already used by ' + String(t).split(/\s+/)[0] + ' – choose a free cell or a straight line.'); } return pc(kk, r, c); };
    S.placeNode = (r, c) => { if (r < 1 || c < 1 || r > SHEET.r2 || c > SHEET.c2) { const m = makeRoom([[r, c]]); if (!m) return; r += m.dr; c += m.dc; if (m.moved) { pn(r, c); hint('Node inserted.' + roomMsg(m)); return; } } const t = typeof D !== 'undefined' ? D[r + ',' + c] : null; if (t && wireAxis(t)) return tapNode(r, c); if (t) { hint('This cell is already used by ' + String(t).split(/\s+/)[0] + '.'); return; } return pn(r, c); };
    const valveSync = () => { if (typeof ValveRegistry === 'undefined') return; const before = JSON.stringify(D); ValveRegistry.refresh(); ValveRegistry.applyAll(); if (JSON.stringify(D) !== before && typeof S.redraw === 'function') S.redraw(); };
    const re = S.redo;
    S.redo = () => { re(); valveSync(); };
    S.undo = () => { un(); const top = W.colorUndo[W.colorUndo.length - 1]; if (top && JSON.stringify(D) === top.snap && typeof customColors !== 'undefined') { for (const k in customColors) delete customColors[k]; Object.assign(customColors, top.colors); W.colorUndo.pop(); if (typeof updateUI === 'function') updateUI(); } valveSync(); };
  }

  function rasterBigFor() {
    if (W.tabB !== 'raster') return 0;
    const cur = W.bottomH || 190; if (cur >= 260) return 0;
    const wbH = ($('#wb') && $('#wb').clientHeight) || window.innerHeight;
    const vp = $('#wbViewport'), vpH = vp ? vp.clientHeight + ($('#wbBottom') ? $('#wbBottom').offsetHeight - cur : 0) : wbH * 0.5;
    const h = Math.round(Math.min(wbH * 0.45, 420, cur + vpH - 270));
    return h > cur + 20 ? h : 0;
  }
  function install2DTools() {
    let paint = null, down = null;
    const in2D = e => { const vp = $('#wbViewport'); return vp && vp.classList.contains('wb-is-grid') && e.target.closest && e.target.closest('#wbViewport'); };
    const cellAtPt = (x, y) => { const el = document.elementFromPoint(x, y); const td = el && el.closest && el.closest('#grid td[id^="t"]'); if (!td) return null; const m = td.id.match(/^t(\d+)_(\d+)$/); return m ? [+m[1], +m[2]] : null; };
    const ghost = (cells, bad) => { $$('#grid td.wb-ghost').forEach(td => td.classList.remove('wb-ghost', 'bad')); (cells || []).forEach(([r, c]) => { const td = document.getElementById('t' + r + '_' + c); if (td) { td.classList.add('wb-ghost'); if (bad) td.classList.add('bad'); } }); };
    document.addEventListener('pointerdown', e => {
      const S = W.S; if (!S || !in2D(e) || e.button !== 0) return;
      const t = S.state.tool; if (t === 'select') return;
      const c = cellAtPt(e.clientX, e.clientY); if (!c) return;
      down = { x: e.clientX, y: e.clientY, c };
      if (t === 'wire') { paint = { r: c[0], c: c[1], cells: [c], axis: null }; ghost([c]); e.preventDefault(); }
    }, true);
    document.addEventListener('pointermove', e => {
      if (!paint) return;
      const c = cellAtPt(e.clientX, e.clientY); if (!c) return;
      const w = paint;
      if (c[0] === w.r && c[1] === w.c) w.axis = null;
      else if (!w.axis) w.axis = Math.abs(c[0] - w.r) >= Math.abs(c[1] - w.c) ? 'v' : 'h';
      w.cells = [[w.r, w.c]];
      let r = w.r, cc = w.c;
      const go = (tr, tc) => { while (r !== tr) { r += Math.sign(tr - r); w.cells.push([r, cc]); } while (cc !== tc) { cc += Math.sign(tc - cc); w.cells.push([r, cc]); } };
      if (w.axis === 'h') { go(w.r, c[1]); go(c[0], c[1]); } else { go(c[0], w.c); go(c[0], c[1]); }
      const pl = w.cells.length > 1 ? planWire(w.cells) : null;
      if (pl) hint((pl.ok ? '✓ ' : '✕ ') + pl.msg);
      ghost(w.cells, pl && !pl.ok);
      e.preventDefault();
    }, true);
    document.addEventListener('pointerup', e => {
      const S = W.S; if (!S) return;
      if (paint) { const w = paint; paint = null; down = null; ghost([]); if (w.cells.length > 1) finishWire(w.cells, w.axis || 'v'); return; }
      if (!down) return;
      const d = down; down = null;
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) return;
      const t = S.state.tool, [r, c] = d.c, k = r + ',' + c;
      if (t === 'place' && S.state.place) S.placeComponent(S.state.place, r, c);
      else if (t === 'node') S.placeNode(r, c);
      else if (t === 'erase') { if (typeof D !== 'undefined' && D[k] != null) S.commit([[k, null]], 'Erased ' + String(D[k]).split(/\s+/)[0]); }
    }, true);
    document.addEventListener('pointercancel', () => { paint = null; down = null; ghost([]); }, true);
    document.addEventListener('keydown', e => {
      const S = W.S; if (!S || e.key !== 'Escape' || S.state.tool === 'select') return;
      const el = document.activeElement; if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && el.id !== 'fi') return;
      paint = null; down = null; ghost([]); S.setTool('select'); hint('');
    });
  }
  function init() {
    if (!window.BohemeStudio) return;
    W.S = window.BohemeStudio;
    load();
    if (!build()) return;
    try { themeInit(); } catch (e) { console.warn('BOHEME theme', e); }
    try { installLineInsert(); } catch (e) { console.warn('BOHEME line insert', e); }
    try { install2DTools(); } catch (e) { console.warn('BOHEME 2D tools', e); }
    try { if (W.tabB === 'raster') setTimeout(() => { W.rasterBig = rasterBigFor(); applyLayout(); }, 400); } catch (e) { }
    try { W.S.on('change', () => { const n = document.getElementById('bhNotice'); if (n && n.style.display !== 'none' && n.dataset.kind === 'info' && /^Input fixed/.test(n.textContent) && inputErrors().length && typeof window.bohemeNotice === 'function') { window.bohemeNotice('Not solved yet – there is still invalid input: ' + inputErrors().slice(0, 3).map(x => esc(x.item) + ' (' + esc(x.detail) + ')').join(' · '), 'err'); return; } if (n && n.dataset.kind === 'err' && n.style.display !== 'none' && /invalid input/.test(n.textContent) && !inputErrors().length && typeof window.bohemeNotice === 'function') { window.bohemeNotice('<b>Input fixed</b> – press Solve.', 'info'); const si = document.getElementById('statusInfo'); if (si) { si.textContent = 'Input fixed – press Solve.'; si.style.color = ''; } } }); } catch (e) { }
    try { const vp = $('#wbViewport'); if (vp && window.MutationObserver) new MutationObserver(() => { if (W.S && W.S.state) markTools(); }).observe(vp, { attributes: true, attributeFilter: ['class'] }); } catch (e) { }
    applyLayout();
    tabs();
    W.S.setColorMode(W.mode || 'p');
    renderAll();
    setTimeout(() => { W.S.fit(); renderAll(); }, 120);
  }

  function inputErrors() {
    if (W.S && W.S.state && typeof W.S.analyse === 'function') W.S.state.model = W.S.analyse();
    return validate().filter(x => x.g === 'input' && x.st === 'fail' && x.key);
  }
  window.BohemeWorkbench = { init, state: W, renderAll, circuits, checks, physics, recolorTree, validate, renderValidation, insertIntoLine, inputErrors };
})();

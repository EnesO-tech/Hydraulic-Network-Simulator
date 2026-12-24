const { test, expect } = require('@playwright/test');

test.describe.configure({ mode: 'serial' });

let page;
const errors = [];

test.beforeAll(async ({ browser }, info) => {
  const ctx = await browser.newContext(info.project.use);
  page = await ctx.newPage();
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource|favicon|Context Lost|Context Restored|Error creating WebGL context/i.test(m.text())) errors.push('console: ' + m.text()); });
  if (process.env.BOHEME_ROUTES) await require(process.env.BOHEME_ROUTES)(page);
  await page.goto('index3D.html', { waitUntil: 'load' });
  await page.waitForFunction(() => window.BohemeWorkbench && !document.getElementById('bhSplash'), null, { timeout: 120000 });
});

test.afterAll(async () => { if (page) await page.context().close(); });

const comp3d = () => page.evaluate(() => !!document.querySelector('#wbModes [data-dim]'));
const tab3d = () => page.evaluate(() => !document.getElementById('gl3dNote').classList.contains('on') && typeof renderer !== 'undefined' && !!renderer);
async function view(d) { if (await comp3d()) await page.click(`#wbModes button[data-dim="${d}"]`); }

async function solve() {
  await page.evaluate(() => { window.__done = false; window.__err = null; Promise.resolve(compute()).then(() => { window.__done = true; }).catch(e => { window.__err = String(e); window.__done = true; }); });
  await page.waitForFunction(() => window.__done, null, { timeout: 240000 });
  expect(await page.evaluate(() => window.__err)).toBeNull();
}

const res = () => page.evaluate(() => {
  const r = (typeof loadedResults !== 'undefined' && loadedResults) || {};
  const q = n => { const c = (r.components || []).find(c => String(c.name).trim() === n); return c ? Number(c.q) : NaN; };
  const p = n => { const c = (r.nodes || []).find(c => String(c.id).trim() === n); return c ? Number(c.ptot) : NaN; };
  return { it: r.iterations, upm1: q('Upm1'), upta: q('Upt1a'), uptb: q('Upt1b'), n02: p('N02'), mode: r.ptu && r.ptu.mode };
});

test('page loads, version and no horizontal scrolling', async () => {
  expect(Number(await page.evaluate(() => window.BOHEME_V))).toBeGreaterThanOrEqual(58);
  const w = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  expect(w[0]).toBeLessThanOrEqual(w[1] + 1);
});

test('solve A320 baseline (PTU AUTO)', async () => {
  await page.evaluate(() => setPtuMode('AUTO'));
  await solve();
  const r = await res();
  expect(r.mode).toBe('AUTO');
  expect(r.n02).toBeGreaterThan(205.9);
  expect(r.n02).toBeLessThan(206.1);
  expect(r.upm1).toBeGreaterThan(6.9);
  expect(r.upm1).toBeLessThan(7.1);
  expect(Math.abs(r.upta)).toBeGreaterThan(1.9);
});

test('PTU OFF switch stops the PTU flow', async () => {
  await page.click('[data-tl="toggles"]');
  await page.click('.wb-seg [data-ptu="OFF"]');
  await page.waitForFunction(() => typeof loadedResults !== 'undefined' && loadedResults && loadedResults.ptu && loadedResults.ptu.mode === 'OFF' && !window.BohemeStudio.state.stale, null, { timeout: 240000 });
  const r = await res();
  expect(Math.abs(r.upta)).toBeLessThan(1e-3);
  expect(Math.abs(r.uptb)).toBeLessThan(1e-3);
  expect(r.upm1).toBeGreaterThan(4.8);
  expect(r.upm1).toBeLessThan(5.0);
  await page.evaluate(() => setPtuMode('AUTO'));
  await solve();
});

test('solver stays robust at other temperatures', async () => {
  for (const T of ['18', '51.5', '-51.5', '107', '-54']) {
    await page.evaluate(t => { const e = document.getElementById('fluidT'); e.value = t; e.dispatchEvent(new Event('change', { bubbles: true })); }, T);
    await solve();
    const st = await page.evaluate(() => document.getElementById('statusInfo').textContent);
    expect(st, `T = ${T} °C: ${st}`).toContain('Done');
  }
  await page.evaluate(() => { const e = document.getElementById('fluidT'); e.value = '-40'; e.dispatchEvent(new Event('change', { bubbles: true })); });
  await solve();
  const r = await res();
  expect(r.n02).toBeGreaterThan(205.9);
  expect(r.upm1).toBeGreaterThan(6.9);
  expect(r.upm1).toBeLessThan(7.1);
});

test('aircraft 3D view renders (or shows the clear no-WebGL note)', async () => {
  await page.click('.tab-btn[onclick*="view3d"]');
  await page.waitForFunction(() => document.getElementById('gl3dNote').classList.contains('on') || (typeof aircraftGroup !== 'undefined' && aircraftGroup && aircraftGroup.children.length > 0 && typeof pickMeshes !== 'undefined' && pickMeshes.length > 0), null, { timeout: 120000 });
  const noGl = await page.evaluate(() => document.getElementById('gl3dNote').classList.contains('on'));
  test.info().annotations.push({ type: 'WebGL', description: noGl ? 'not available – note shown' : 'available' });
  if (noGl) return;
  await page.waitForTimeout(1500);
  const g = await page.evaluate(() => { const c = document.getElementById('three-container'); return { cw: c.clientWidth, ch: c.clientHeight, vw: renderer.domElement.clientWidth, frames: renderer.info.render.frame, pipes: pickMeshes.length }; });
  expect(g.pipes).toBeGreaterThanOrEqual(57);
  expect(g.cw).toBeGreaterThan(200);
  expect(Math.abs(g.vw - g.cw)).toBeLessThanOrEqual(2);
  expect(g.frames).toBeGreaterThan(0);
});

test('3D side panel buttons', async () => {
  if (await page.evaluate(() => document.getElementById('gl3dNote').classList.contains('on'))) test.skip();
  const cw = () => page.evaluate(() => [document.getElementById('three-container').clientWidth, document.getElementById('right-panel').offsetWidth, renderer.domElement.clientWidth]);
  const before = await cw();
  await page.click('#rpHide');
  await page.waitForTimeout(400);
  const hidden = await cw();
  expect(hidden[1]).toBe(0);
  expect(hidden[0]).toBeGreaterThan(before[0]);
  expect(Math.abs(hidden[2] - hidden[0])).toBeLessThanOrEqual(2);
  await page.click('#rpShow');
  await page.waitForTimeout(400);
  const shown = await cw();
  expect(Math.abs(shown[0] - before[0])).toBeLessThanOrEqual(2);
  for (let i = 0; i < 3; i++) { await page.click('#rpWidth'); await page.waitForTimeout(250); }
  expect(await page.textContent('#rpWidth')).toContain('M');
});

test('Upm compensator info and 3D pipe thickness follow the diameter', async () => {
  await solve();
  const r = await page.evaluate(() => {
    const c = loadedResults.components.find(x => String(x.name).trim() === 'Upm1');
    const rows = window.bohemeTipRows('Upm1', 'UPM', c, loadedResults.nodes, NaN, 19.6).map(x => x[0]);
    const seg = n => (window.pipeSegments || []).find(s => s.line.userData.name.trim() === n);
    const a = seg('R10'), b = seg('R05');
    return { rows, ratio: a && b ? a.radius / b.radius : null };
  });
  expect(r.rows).toContain('Displacement (swashplate)');
  expect(r.rows).toContain('Compensator');
  if (r.ratio !== null) expect(Math.abs(r.ratio - 34.4 / 28.2)).toBeLessThan(1e-6);
});

test('Graph in Tables shows pressure, flow and velocity', async () => {
  await solve();
  await page.evaluate(() => document.querySelector('[data-tb="charts"]').click());
  for (const m of ['p', 'q', 'u']) {
    await page.evaluate(k => document.querySelector(`[data-cm="${k}"]`).click(), m);
    const r = await page.evaluate(() => { const b = document.getElementById('wbCharts'); return { bars: b.querySelectorAll('.wb-chart-1 rect').length, bad: /NaN|Infinity|undefined/.test(b.textContent), txt: b.textContent }; });
    expect(r.bars).toBeGreaterThan(10);
    expect(r.bad).toBe(false);
    if (m === 'u') expect(r.txt).toContain('suction');
  }
  await page.evaluate(() => { document.querySelector('[data-cm="p"]').click(); document.querySelector('[data-tb="results"]').click(); });
});

test('placing above the drawing moves it down instead of failing', async () => {
  const r = await page.evaluate(() => {
    const before = JSON.stringify(D);
    const top = Math.min(...Object.keys(D).filter(k => String(D[k]).trim()).map(k => +k.split(',')[0]));
    BohemeStudio.placeNode(top - 6, 12);
    const neg = Object.keys(D).filter(k => +k.split(',')[0] < 1 || +k.split(',')[1] < 1).length;
    const node = String(D['1,12'] || '');
    BohemeStudio.undo(); BohemeStudio.undo();
    return { neg, node, restored: JSON.stringify(D) === before };
  });
  expect(r.neg).toBe(0);
  expect(r.node).toMatch(/^N\d+ 0$/);
  expect(r.restored).toBe(true);
});

test('Comp panel buttons', async () => {
  await page.click('.tab-btn[onclick*="comp"]');
  await page.waitForTimeout(500);
  const size = () => page.evaluate(() => [document.querySelector('.wb-left').offsetWidth, document.getElementById('wbBottom').offsetHeight]);
  const w = [], h = [];
  for (const a of ['lw-', 'lw-', 'lw+', 'lw+']) { await page.evaluate(a => document.querySelector(`.wb-pctl [data-act="${a}"]`).click(), a); await page.waitForTimeout(200); w.push((await size())[0]); }
  for (const a of ['bh-', 'bh-', 'bh+', 'bh+']) { await page.evaluate(a => document.querySelector(`.wb-pctl [data-act="${a}"]`).click(), a); await page.waitForTimeout(200); h.push((await size())[1]); }
  expect(new Set(w).size).toBe(3);
  expect(new Set(h).size).toBe(3);
  await page.click('.wb-pctl [data-act="toggleL"]');
  await page.click('.wb-pctl [data-act="toggleB"]');
  await expect(page.locator('.wb-restore-l')).toBeVisible();
  await expect(page.locator('.wb-restore-b')).toBeVisible();
  await page.click('.wb-restore-l');
  await page.click('.wb-restore-b');
  const back = await size();
  expect(back[0]).toBeGreaterThan(100);
  expect(back[1]).toBeGreaterThan(100);
  const vw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  expect(vw[0]).toBeLessThanOrEqual(vw[1] + 1);
});

test('Line tool adds pipe and end node, bends, refuses loose lines', async () => {
  await page.click('.tab-btn[onclick*="comp"]');
  const out = await page.evaluate(async () => {
    const S = BohemeStudio, snap = JSON.stringify(D);
    const path = (r0, c0, r1, c1) => { const o = [[r0, c0]]; let r = r0, c = c0; while (r !== r1) { r += Math.sign(r1 - r); o.push([r, c]); } while (c !== c1) { c += Math.sign(c1 - c); o.push([r, c]); } return o; };
    const a = S.planWire(path(11, 3, 14, 3));
    S.finishWire(path(11, 3, 14, 3), 'v');
    const b = S.planWire(path(14, 3, 16, 6));
    S.finishWire(path(14, 3, 16, 6), 'v');
    const c = S.planWire(path(18, 1, 18, 4));
    await compute();
    const ok = /Done/.test(document.getElementById('statusInfo').textContent);
    const loose = BohemeWorkbench.checks().filter(x => /loose|not connected/.test(x.text)).length;
    for (let i = 0; i < 2; i++) S.undo();
    return { a: a.ok && a.pipes.length === 1 && a.newNodes.length === 1, b: b.ok && b.pipes.length === 1, c: c.ok, ok, loose, restored: JSON.stringify(D) === snap };
  });
  expect(out.a).toBe(true);
  expect(out.b).toBe(true);
  expect(out.c).toBe(false);
  expect(out.ok).toBe(true);
  expect(out.loose).toBe(0);
  expect(out.restored).toBe(true);
  await solve();
});

test('model edits while playing: number gaps, loose parts and dead ends are handled', async () => {
  await page.click('.tab-btn[onclick*="comp"]');
  const out = await page.evaluate(async () => {
    const S = BohemeStudio, snap = JSON.stringify(D), o = {};
    S.commit([['12,3', 'R90 1 12.7 v'], ['13,3', 'I'], ['14,3', 'N60 0']], 'gap');
    await compute(); o.gap = document.getElementById('statusInfo').textContent;
    o.n60 = !!loadedResults.nodes.find(n => String(n.id).trim() === 'N60');
    S.commit([['30,30', 'U77 -5 0.01 999 ^']], 'loose');
    await compute(); o.loose = document.getElementById('statusInfo').textContent;
    S.commit([['12,3', 'Ucv77 1 1 12.7 v']], 'dead end');
    await compute(); o.dead = document.getElementById('statusInfo').textContent;
    for (let i = 0; i < 3; i++) S.undo();
    o.back = JSON.stringify(D) === snap;
    return o;
  });
  expect(out.gap).toContain('Done');
  expect(out.n60).toBe(true);
  expect(out.loose).toContain('Done');
  expect(out.loose).toContain('U77');
  expect(out.dead).toContain('N60');
  expect(out.dead).not.toContain('Traceback');
  expect(out.back).toBe(true);
  await solve();
});

test('throttled PTU suction: no false zero, cavitation flagged everywhere', async () => {
  const key = await page.evaluate(() => Object.keys(D).find(k => /^R40\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  await page.evaluate(k => BohemeStudio.commit([[k, 'R40 2 2 >']], 'R40 2 mm'), key);
  await solve();
  const r = await page.evaluate(() => {
    const ph = BohemeWorkbench.physics(loadedResults);
    const q = n => Math.abs(Number(loadedResults.components.find(c => String(c.name).trim() === n).q));
    const al = document.getElementById('wbAlert');
    return { qb: q('Upt1b'), fails: ph.filter(f => f.lvl === 'fail').map(f => f.item), alert: !!al && al.style.display !== 'none' && /not physical/.test(al.textContent), status: document.getElementById('wbStatus').textContent, check: BohemeWorkbench.validate().filter(x => x.st === 'fail').map(x => x.item) };
  });
  expect(r.qb).toBeGreaterThan(0.03);
  expect(r.qb).toBeLessThan(0.045);
  expect(r.fails.some(t => /N40 cavitates/.test(t))).toBe(true);
  expect(r.alert).toBe(true);
  expect(r.status).toContain('not physical');
  expect(r.check.some(t => /N40 cavitates/.test(t))).toBe(true);
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(600);
  const iso = await page.evaluate(() => document.getElementById('isoSummary').textContent);
  expect(iso).toContain('NOT PHYSICAL');
  expect(iso).not.toContain('All checks passed');
  await page.click('.tab-btn[onclick*="comp"]');
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'restore R40'), [key, orig]);
  await solve();
  const b = await page.evaluate(() => ({ f: BohemeWorkbench.physics(loadedResults).filter(x => x.lvl !== 'info').length, al: document.getElementById('wbAlert').style.display }));
  expect(b.f).toBe(0);
  expect(b.al).toBe('none');
});

test('node placed in the Comp 3D view appears in the 2D cell grid and Cell Grid (Expert)', async () => {
  test.skip(!(await comp3d()), 'no WebGL in this browser – Comp 3D not available');
  await page.click('#wbModes button[data-dim="3d"]');
  await page.waitForTimeout(800);
  const free = await page.evaluate(() => { for (let r = 3; r < 45; r++) for (let c = 3; c < 55; c++) { let ok = true; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (D[(r + a) + ',' + (c + b)]) ok = false; if (ok) return [r, c]; } return null; });
  await page.evaluate(() => { BohemeStudio.setTool('node'); BohemeScene3D.fit(); });
  await page.waitForTimeout(1000);
  const pt = await page.evaluate(([r, c]) => { const st = BohemeScene3D.state, U = st.U; const v = new THREE.Vector3((c - 0.5) * U, 0, (r - 0.5) * U); v.project(st.camera); const cv = st.renderer.domElement.getBoundingClientRect(); return { x: cv.left + (v.x + 1) / 2 * cv.width, y: cv.top + (1 - v.y) / 2 * cv.height }; }, free);
  await page.mouse.move(pt.x, pt.y); await page.mouse.down(); await page.mouse.up();
  await page.waitForTimeout(400);
  const v = await page.evaluate(([r, c]) => D[r + ',' + c] || '', free);
  expect(v).toMatch(/^N\d+ 0$/);
  await page.click('.wb-btabs [data-tb="raster"]');
  await page.waitForTimeout(300);
  expect(await page.evaluate(([r, c]) => document.getElementById('t' + r + '_' + c).textContent, free)).toBe(v);
  await page.click('.wb-btabs [data-tb="results"]');
  await page.click('#wbModes button[data-dim="2d"]');
  await page.waitForTimeout(300);
  expect(await page.evaluate(([r, c]) => document.getElementById('t' + r + '_' + c).textContent, free)).toBe(v);
  expect(await page.evaluate(([r, c]) => getComputedStyle(document.getElementById('t' + r + '_' + c)).backgroundColor, free)).toBe('rgb(255, 221, 68)');
  await page.evaluate(() => { BohemeStudio.undo(); BohemeStudio.setTool('select'); });
  await page.waitForTimeout(300);
  expect(await page.evaluate(([r, c]) => document.getElementById('t' + r + '_' + c).textContent, free)).toBe('');
});

test('iPad review: page never scrolls, window buttons follow the panels', async () => {
  await page.evaluate(() => window.scrollTo(0, 80));
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => Math.round(document.querySelector('header').getBoundingClientRect().top))).toBe(0);
  const on = () => page.evaluate(() => [...document.querySelectorAll('.wb-ribbon [data-act="toggleL"], .wb-ribbon [data-act="toggleB"]')].map(b => b.classList.contains('on')));
  await page.evaluate(() => { const b = [...document.querySelectorAll('.wb-ribbon [data-act="toggleL"]')][0]; b.click(); });
  expect(await on()).toEqual([false, true]);
  await page.evaluate(() => document.querySelector('.wb-restore-l').click());
  expect(await on()).toEqual([true, true]);
  await page.evaluate(() => document.querySelector('.wb-ribbon [data-act="focus"]').click());
  expect(await on()).toEqual([false, false]);
  await page.evaluate(() => document.querySelector('.wb-ribbon [data-act="toggleB"]').click());
  expect(await on()).toEqual([false, true]);
  await page.evaluate(() => document.querySelector('.wb-ribbon [data-act="toggleL"]').click());
  expect(await on()).toEqual([true, true]);
  expect(await page.evaluate(() => document.getElementById('wb').classList.contains('wb-focus'))).toBe(false);
});

test('iPad review: Cell Grid scrolls vertically and the name box jumps to a cell', async () => {
  await view('3d');
  await page.waitForTimeout(600);
  await page.click('.wb-btabs [data-tb="raster"]');
  await page.waitForTimeout(300);
  const g = await page.evaluate(() => { const w = document.querySelector('#wbRaster .grid-wrap'); w.scrollTop = 200; const t = w.scrollTop; w.scrollTop = 0; return { c: w.clientHeight, s: w.scrollHeight, t }; });
  expect(g.c).toBeLessThan(g.s);
  expect(g.t).toBeGreaterThan(0);
  await page.click('#cellRef');
  await page.keyboard.type('H17');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => [sr, sc, document.getElementById('cellRef').value])).toEqual([17, 8, 'H17']);
  await page.click('.wb-btabs [data-tb="results"]');
  await view('2d');
});

test('iPad review: ISO shows one size table per tube class and IDs with two decimals', async () => {
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(400);
  const t = await page.evaluate(() => document.getElementById('isoSizeWrap').innerText);
  expect(t).toContain('HP – pressure lines');
  expect(t).toContain('LP – suction and return lines');
  expect(await page.evaluate(() => document.querySelectorAll('#isoSizeWrap table').length)).toBe(2);
  await page.click('.tab-btn[onclick*="comp"]');
});

test('iPad review: a pipe from a node to itself is reported, dash picker sets the ID', async () => {
  await page.evaluate(() => BohemeStudio.commit([['30,5', 'N12'], ['30,6', 'R62 2 28.2'], ['30,7', 'N12']], 'self loop'));
  const e = await page.evaluate(() => BohemeWorkbench.checks().filter(c => c.lvl === 'err').map(c => c.text).join(' | '));
  expect(e).toContain('connects a node to itself');
  await page.evaluate(() => BohemeStudio.undo());
  const key = await page.evaluate(() => Object.keys(D).find(k => /^R05\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  await page.evaluate(k => BohemeStudio.select(k), key);
  await page.waitForTimeout(300);
  const opt = await page.evaluate(() => { const s = document.getElementById('wbDash'); const o = [...s.options].find(o => /dash 4 /.test(o.textContent)); s.value = o.value; s.dispatchEvent(new Event('change')); return o.value; });
  await page.waitForTimeout(300);
  expect((await page.evaluate(k => D[k], key)).split(/\s+/)[2]).toBe(String(Number(opt)));
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'restore'), [key, orig]);
});

test('iPad review: closed valve – leakage reported, arrows below the flow cutoff hidden, pump marker in 3D tab', async () => {
  await page.evaluate(() => { const v = ValveRegistry.valves.get('Rl_F'); if (v && v.open) v.toggle(); });
  await solve();
  const info = await page.evaluate(() => BohemeWorkbench.physics(loadedResults).filter(f => f.cat === 'valve').map(f => f.item).join(' '));
  expect(info).toContain('Rl_F is closed');
  if (await comp3d()) {
    await page.click('#wbModes button[data-dim="3d"]');
    await page.waitForTimeout(800);
    const n1 = await page.evaluate(() => BohemeScene3D.state.adata.length);
    await page.evaluate(() => { const e = document.getElementById('flowCut'); e.value = '0'; setFlowCut(e); });
    const n0 = await page.evaluate(() => BohemeScene3D.state.adata.length);
    expect(n0).toBeGreaterThan(n1);
    await page.click('#wbModes button[data-dim="2d"]');
  }
  await page.evaluate(() => { const e = document.getElementById('flowCut'); e.value = '1'; setFlowCut(e); const v = ValveRegistry.valves.get('Rl_F'); if (v && !v.open) v.toggle(); });
  await solve();
  await page.click('.tab-btn[onclick*="view3d"]');
  await page.waitForTimeout(3000);
  if (await tab3d()) expect(await page.evaluate(() => { let n = 0; pipeGroup.traverse(o => { if (o.userData && o.userData.name === 'Upm1' && o.userData.radius === 0.032) n++; }); return n; })).toBe(1);
  await page.click('.tab-btn[onclick*="comp"]');
});

test('iPad review: ISO size tables show which dashes the model uses, an OD typed as d is explained', async () => {
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(400);
  const used = await page.evaluate(() => [...document.querySelectorAll('#isoSizeWrap tr')].filter(r => /pipes? ·/.test(r.textContent)).length);
  expect(used).toBeGreaterThan(0);
  await page.click('.tab-btn[onclick*="comp"]');
  const key = await page.evaluate(() => Object.keys(D).find(k => /^R05\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  await page.evaluate(k => { const p = String(D[k]).trim().split(/\s+/); p[2] = '6.35'; BohemeStudio.commit([[k, p.join(' ')]], 'od'); }, key);
  await solve();
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(400);
  await expect(page.locator('#isoSummary')).toContainText('6.35 mm is the outside diameter of dash 4');
  await page.click('.tab-btn[onclick*="comp"]');
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'restore'), [key, orig]);
  await solve();
});

test('iPad review: tight shut-off – Rl_off 1e9 converges and gives practically zero flow', async () => {
  await page.evaluate(() => { const e = document.getElementById('tglRlOff'); e.value = '1e9'; applyToggle(e); const v = ValveRegistry.valves.get('Rl_F'); if (v && v.open) v.toggle(); });
  await solve();
  const q = await page.evaluate(() => Math.abs(loadedResults.components.find(c => String(c.name).trim() === 'Rl_F').q) * 1000 / 60);
  expect(q).toBeLessThan(1e-4);
  expect(await page.evaluate(() => BohemeWorkbench.validate().filter(x => x.st === 'fail').length)).toBe(0);
  await page.evaluate(() => { const e = document.getElementById('tglRlOff'); e.value = '9999'; applyToggle(e); const v = ValveRegistry.valves.get('Rl_F'); if (v && !v.open) v.toggle(); });
  await solve();
});

test('iPad review: pipe routes can be edited in the 3D tab (bends, length check, reset)', async () => {
  await page.evaluate(() => localStorage.removeItem('boheme_user_routes'));
  await page.click('.tab-btn[onclick*="view3d"]');
  await page.waitForTimeout(3000);
  if (!(await tab3d())) { await page.click('.tab-btn[onclick*="comp"]'); test.skip(true, 'no WebGL in this browser – 3D tab not available'); }
  await page.evaluate(() => {
    const P = window.pipeSegments.find(s => String(s.pick.userData.comp.name).trim() === 'R05').pick.userData.pts;
    const m = P[0].clone().add(P[1]).multiplyScalar(0.5);
    controls.target.copy(m);
    camera.position.copy(m).add(new THREE.Vector3(0, 0.3, 1.6));
    controls.update();
  });
  await page.waitForTimeout(1200);
  const xy = await page.evaluate(() => {
    const r = renderer.domElement.getBoundingClientRect(), rc = new THREE.Raycaster(), v = new THREE.Vector2();
    camera.updateMatrixWorld();
    const hit = (x, y) => {
      if (document.elementFromPoint(x, y) !== renderer.domElement) return '';
      v.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2);
      rc.setFromCamera(v, camera);
      if (rc.intersectObjects(nodeMeshes, false).length) return '';
      const ph = rc.intersectObjects(pickMeshes, false);
      if (!ph.length) return '';
      const lim = ph[0].distance + 4 * PICK_RADIUS;
      let best = ph[0].object, bd = Infinity;
      for (const h of ph) { if (h.distance > lim) break; const Q = h.object.userData.pts || []; for (let q = 0; q + 1 < Q.length; q++) { const d = rc.ray.distanceSqToSegment(Q[q], Q[q + 1]); if (d < bd) { bd = d; best = h.object; } } }
      return String(best.userData.comp.name).trim();
    };
    for (const seg of window.pipeSegments.filter(s => String(s.pick.userData.comp.name).trim() === 'R05')) {
      const P = seg.pick.userData.pts;
      for (let j = 0; j + 1 < P.length; j++) for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) {
        const m = P[j].clone().lerp(P[j + 1], t).project(camera);
        if (Math.abs(m.x) > 0.95 || Math.abs(m.y) > 0.95 || m.z > 1) continue;
        const x = Math.round(r.left + (m.x + 1) / 2 * r.width), y = Math.round(r.top + (1 - m.y) / 2 * r.height);
        if ([[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, -1], [1, -1], [-1, 1]].every(([a, b]) => hit(x + a, y + b) === 'R05')) return { x, y };
      }
    }
    return null;
  });
  expect(xy, 'no clickable point on R05 in this view').not.toBeNull();
  await page.mouse.click(xy.x, xy.y);
  await expect(page.locator('#selectedPipePanel')).toBeVisible();
  await expect(page.locator('#rtName')).toContainText('R05');
  const n0 = await page.locator('#rtList .rt-row').count();
  const L0 = await page.evaluate(() => routeLength());
  await page.click('#rtAdd');
  await expect(page.locator('#rtList .rt-row')).toHaveCount(n0 + 1);
  const i = await page.evaluate(() => routeActive);
  await page.fill('#rt' + i + '_2', '0.4');
  await page.press('#rt' + i + '_2', 'Enter');
  expect(await page.evaluate(() => routeLength())).toBeGreaterThan(L0);
  await expect(page.locator('#rtLen')).toContainText('outside ±25 %');
  expect(await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('boheme_user_routes') || '{}')).length)).toBe(1);
  await page.click('#rtReset');
  await expect(page.locator('#rtList .rt-row')).toHaveCount(n0);
  expect(Math.abs(await page.evaluate(() => routeLength()) - L0)).toBeLessThan(1e-6);
  await page.click('#resetView');
  await page.click('.tab-btn[onclick*="comp"]');
});

test('traffic lights: pump inlet yellow 0.8–1.0 bar abs, red below; consumers 80–100 % yellow', async () => {
  const key = await page.evaluate(() => Object.keys(D).find(k => /^R40\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  const at = async d => { await page.evaluate(([k, d]) => { const p = String(D[k]).trim().split(/\s+/); p[2] = d; BohemeStudio.commit([[k, p.join(' ')]], 't'); }, [key, d]); await solve(); return page.evaluate(() => BohemeWorkbench.physics(loadedResults).filter(f => f.cat === 'cav').map(f => f.lvl + ' ' + f.item).join(' | ')); };
  expect(await at('13.8')).toContain('warn Upt1b: pump inlet N40 close to the cavitation limit');
  expect(await at('13.6')).toContain('fail Upt1b: pump inlet N40 cavitates');
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'restore'), [key, orig]);
  await solve();
  expect(await page.evaluate(() => BohemeWorkbench.physics(loadedResults).filter(f => f.lvl !== 'info').length)).toBe(0);
  expect(await page.evaluate(() => [BohemeAmpel.vel(0.5), BohemeAmpel.vel(0.9), BohemeAmpel.vel(1.1), BohemeAmpel.press(215, 206), BohemeAmpel.press(320, 206), BohemeAmpel.pow(0.9, 0.8)].join(''))).toBe('gyryry');
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(400);
  await expect(page.locator('#isoAmpel')).toContainText('Traffic lights');
  await expect(page.locator('#isoConsHint')).toContainText('between 80 and 100 %');
  await page.click('.tab-btn[onclick*="comp"]');
});

test('loop 1: invalid input is named before solving, reversed pump is reported', async () => {
  const key = await page.evaluate(() => Object.keys(D).find(k => /^R11\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  for (const v of ['R11 0 28.2', 'R11 -5 28.2', 'R11 18 0', 'R11 x 1']) {
    await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 't'), [key, v]);
    await solve();
    await expect(page.locator('#statusInfo')).toContainText('Not solved – invalid input');
    await expect(page.locator('#statusInfo')).toContainText('R11');
  }
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'r'), [key, orig]);
  const uk = await page.evaluate(() => Object.keys(D).find(k => /^Upm1\s/.test(String(D[k]))));
  const uo = await page.evaluate(k => D[k], uk);
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v.replace('^', 'v')]], 'rev'), [uk, uo]);
  await solve();
  expect(await page.evaluate(() => BohemeWorkbench.physics(loadedResults)[0].item)).toContain('Upm1: orientation reversed');
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'r'), [uk, uo]);
  await solve();
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(400);
  const big = await page.evaluate(() => [...document.querySelectorAll('#isoBody tr')].map(r => r.textContent).filter(t => /can reduce/.test(t)).map(t => Number((t.match(/→ ≈ ([\d.]+) bar/) || [0, 0])[1])));
  expect(big.length).toBeGreaterThan(0);
  expect(Math.max(...big)).toBeLessThanOrEqual(1.0001);
  await page.click('.tab-btn[onclick*="comp"]');
});

test('loop 1: tools work in the 2D view', async () => {
  test.skip(!(await comp3d()), 'no WebGL in this browser – Comp shows the SVG schematic instead of the 2D cell grid');
  await page.click('#wbModes button[data-dim="2d"]');
  await page.waitForTimeout(500);
  const free = await page.evaluate(() => { for (let r = 20; r < 45; r++) for (let c = 30; c < 55; c++) { let ok = true; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (D[(r + a) + ',' + (c + b)]) ok = false; if (ok) return [r, c]; } return null; });
  await page.evaluate(([r, c]) => document.getElementById('t' + r + '_' + c).scrollIntoView({ block: 'center', inline: 'center' }), free);
  await page.click('.wb-ribbon [data-act="node"]');
  const box = await page.locator('#t' + free[0] + '_' + free[1]).boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(300);
  expect(await page.evaluate(([r, c]) => D[r + ',' + c] || '', free)).toMatch(/^N\d+ 0$/);
  await page.click('.wb-ribbon [data-act="erase"]');
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(300);
  expect(await page.evaluate(([r, c]) => D[r + ',' + c] || '', free)).toBe('');
  await page.click('.wb-ribbon [data-act="select"]');
  expect(await page.evaluate(() => document.querySelector('.wb-ribbon [data-act="labels"]').disabled)).toBe(true);
  await page.click('#wbModes button[data-dim="3d"]');
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => document.querySelector('.wb-ribbon [data-act="labels"]').disabled)).toBe(false);
});

test('loop 1: the model, valve state and settings survive a reload, save file holds the settings', async () => {
  const key = await page.evaluate(() => Object.keys(D).find(k => /^R12\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  await page.evaluate(k => { BohemeStudio.commit([[k, 'R12 2 11']], 'p'); const v = ValveRegistry.valves.get('Rl_F'); if (v.open) v.toggle(); }, key);
  const dl = page.waitForEvent('download');
  await page.evaluate(() => saveDataToFile());
  const f = await (await dl).path();
  const j = JSON.parse(require('fs').readFileSync(f, 'utf8'));
  expect(Object.keys(j.settings)).toContain('boheme_valves');
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.BohemeWorkbench && !document.getElementById('bhSplash'), null, { timeout: 120000 });
  expect(await page.evaluate(k => D[k], key)).toBe('R12 2 11');
  expect(await page.evaluate(() => [ValveRegistry.valves.get('Rl_F').open, D[Object.keys(D).find(k => /^Rl_F/.test(D[k]))].split(/\s+/)[1]].join(' '))).toBe('false 9999');
  await page.evaluate(k => { const v = ValveRegistry.valves.get('Rl_F'); if (!v.open) v.toggle(); }, key);
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'restore'), [key, orig]);
  await solve();
});

test('loop 2: messages are visible, bad files and odd numbers are refused, PTU pump orientation, Escape, Cell Grid height', async () => {
  const key = await page.evaluate(() => Object.keys(D).find(k => /^R11\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  await page.evaluate(k => BohemeStudio.commit([[k, 'R11 0x12 28.2']], 't'), key);
  await solve();
  await expect(page.locator('#bhNotice')).toBeVisible();
  await expect(page.locator('#bhNotice')).toContainText('“0x12” is not a plain decimal number');
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'r'), [key, orig]);
  await solve();
  await expect(page.locator('#bhNotice')).toBeHidden();
  const f = require('path').join(require('os').tmpdir(), 'boheme_not_a_project.json');
  require('fs').writeFileSync(f, JSON.stringify({ hello: 1 }));
  const msg = new Promise(r => page.once('dialog', d => { r(d.message()); d.accept(); }));
  await page.setInputFiles('#fileInput', f);
  expect(await msg).toContain('not a BOHEME project');
  expect(await page.evaluate(k => D[k], key)).toBe(orig);
  const pk = await page.evaluate(() => Object.keys(D).find(k => /^Upt1b\s/.test(String(D[k]))));
  const po = await page.evaluate(k => D[k], pk);
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v.replace(/\s[<>^v]$/, m => ' ' + ({ '<': '>', '>': '<', '^': 'v', 'v': '^' })[m.trim()])]], 'rev'), [pk, po]);
  await solve();
  expect(await page.evaluate(() => BohemeWorkbench.physics(loadedResults)[0].item)).toContain('Upt1b: orientation probably reversed');
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'r'), [pk, po]);
  await solve();
  await page.evaluate(() => BohemeStudio.setTool('node'));
  await page.keyboard.press('Escape');
  expect(await page.evaluate(() => BohemeStudio.state.tool)).toBe('select');
  const h0 = await page.evaluate(() => document.getElementById('wbBottom').offsetHeight);
  await page.click('.wb-btabs [data-tb="raster"]');
  await page.waitForTimeout(300);
  const h1 = await page.evaluate(() => document.getElementById('wbBottom').offsetHeight);
  await page.click('.wb-btabs [data-tb="results"]');
  await page.waitForTimeout(300);
  const h2 = await page.evaluate(() => document.getElementById('wbBottom').offsetHeight);
  if (h0 < 260) expect(h1).toBeGreaterThan(h0);
  expect(h2).toBe(h0);
});

test('loop 3: odd inputs are refused and the previous value is kept (T, ISO inputs)', async () => {
  await page.evaluate(() => { const e = document.getElementById('fluidT'); e.value = 'abc'; applyToggle(e); });
  expect(await page.evaluate(() => document.getElementById('fluidT').value)).toBe('-40');
  await expect(page.locator('#bhNotice')).toContainText('not a plain decimal number');
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(300);
  await page.fill('#isoUmaxHP', '0');
  await page.press('#isoUmaxHP', 'Tab');
  await page.waitForTimeout(200);
  expect(await page.inputValue('#isoUmaxHP')).toBe('9');
  expect(await page.evaluate(() => localStorage.getItem('boheme_iso_inputs') || '')).not.toContain('"isoUmaxHP":"0"');
  await page.click('.tab-btn[onclick*="comp"]');
  expect(await page.evaluate(() => bohemeCleanGrid({ '4,2': 123, '5,2': 'N01', '6,2': null, 'x': 'y' }))).toEqual({ '4,2': '123', '5,2': 'N01' });
});

test('loop 4: parked variant names cannot run code, opening a project keeps local parked variants', async () => {
  await page.evaluate(() => { localStorage.setItem('boheme_parking', JSON.stringify([{ name: "V');window.__pwn=1;//", note: '<img src=x onerror="window.__pwn2=1">', ts: Date.now(), D: { '4,2': 'N01', '5,2': 7 } }, { name: 'Mine', note: '', ts: Date.now(), D: { '4,2': 'N01' } }])); spRender(); });
  await page.click('.tab-btn[onclick*="schematic"]');
  await page.waitForTimeout(300);
  page.once('dialog', d => d.dismiss());
  await page.click('#spBody [data-sp-act="load"]');
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => [window.__pwn, window.__pwn2].join(','))).toBe(',');
  expect(await page.evaluate(() => document.querySelectorAll('#spBody [onclick]').length)).toBe(0);
  await page.click('.tab-btn[onclick*="comp"]');
  const raw = await page.evaluate(() => localStorage.getItem('boheme_data'));
  const f = require('path').join(require('os').tmpdir(), 'boheme_v50_like.json');
  require('fs').writeFileSync(f, JSON.stringify(Object.assign(JSON.parse(raw), { settings: { boheme_ptu_mode: 'AUTO', boheme_toggle_fluidT: '0x10' } })));
  page.once('dialog', d => d.accept());
  const nav = page.waitForEvent('load', { timeout: 60000 });
  await page.setInputFiles('#fileInput', f);
  await nav;
  await page.waitForFunction(() => window.BohemeWorkbench && !document.getElementById('bhSplash'), null, { timeout: 120000 });
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('boheme_parking') || '[]').map(v => v.name).join('|'))).toContain('Mine');
  expect(await page.evaluate(() => document.getElementById('fluidT').value)).toBe('-40');
  await page.evaluate(() => localStorage.removeItem('boheme_parking'));
  await solve();
});

test('loop 5: names with markup are refused, settings outside their range are refused', async () => {
  const key = await page.evaluate(() => Object.keys(D).find(k => /^UTS\s/.test(String(D[k]))));
  const orig = await page.evaluate(k => D[k], key);
  await page.evaluate(k => BohemeStudio.commit([[k, 'U<img/src=x/onerror=window.__x=1> -2.5 0.01 999']], 'x'), key);
  await solve();
  await expect(page.locator('#bhNotice')).toContainText('may only contain letters');
  expect(await page.evaluate(() => window.__x)).toBeUndefined();
  expect(await page.evaluate(() => document.querySelectorAll('#resultBody img, #isoConsBody img, #pipeLengthReport img').length)).toBe(0);
  await page.evaluate(([k, v]) => BohemeStudio.commit([[k, v]], 'r'), [key, orig]);
  await page.evaluate(() => { const e = document.getElementById('pamb'); e.value = '500'; applyToggle(e); });
  expect(await page.evaluate(() => document.getElementById('pamb').value)).toBe('1.01325');
  await solve();
  expect(await page.evaluate(() => BohemeWorkbench.validate().filter(x => x.st === 'fail').length)).toBe(0);
});

test('loop 6: settings with markup or bad values from a file are refused', async () => {
  expect(await page.evaluate(() => [
    bohemeSettingOk('boheme_user_routes', JSON.stringify({ 'N05|N04': { name: 'R055', label: '<img src=x onerror=alert(1)>', type: 'R', via: [[0, 0, 0]], base: '[]' } })),
    bohemeSettingOk('boheme_user_routes', JSON.stringify({ 'N05|N04': { name: 'R055', label: 'R05', type: 'R', via: [[0.1, 0.2, 0.3]], base: '[]' } })),
    bohemeSettingOk('boheme_user_node_positions', JSON.stringify({ '<b>N</b>': { x: 0, y: 0, z: 0 } })),
    bohemeSettingOk('boheme_pnom', JSON.stringify({ UTS: 'abc' })),
    bohemeSettingOk('boheme_flowcut', '500'),
    bohemeSettingOk('boheme_toggle_itNiter', '2.5'),
    bohemeSettingOk('boheme_toggle_pamb', '1.01325')
  ].join(','))).toBe('false,true,false,false,false,false,true');
  expect(await page.evaluate(() => bohemePctPair(99.4799, 99.48).join(' < '))).toBe('99.4799 < 99.48');
});

test('loop 7: tooltips, fluid note and QR preview show markup as text', async () => {
  const r = await page.evaluate(() => {
    const out = [];
    const fl = window.BohemeFluid; const keep = fl.state.model.note; fl.state.model.note = '<img src=x onerror="window.__fn=1">';
    try { fl.init && fl.init(); } catch (e) { }
    out.push(document.querySelectorAll('#fluidModel img, .fm-note img').length);
    fl.state.model.note = keep; try { fl.init && fl.init(); } catch (e) { }
    qrSetSyntax(['U<img src=x onerror="window.__q=1">']);
    out.push(document.querySelectorAll('#qr-syntax img').length);
    return out.join(',');
  });
  expect(r).toBe('0,0');
  expect(await page.evaluate(() => [window.__fn, window.__q].join(','))).toBe(',');
});

test('3D: fuselage nodes sit below the cabin floor (N37)', async () => {
  const y = await page.evaluate(() => { try { const p = nodePositions['N37']; return p ? nodePoint3D(p).y : null; } catch (e) { return null; } });
  if (y !== null) expect(y).toBeLessThan(-0.38);
});

test('ISO check passes', async () => {
  await page.click('.tab-btn[onclick*="iso"]');
  await page.waitForTimeout(800);
  await expect(page.locator('body')).toContainText('All checks passed');
});

test('Excel reference v1.4 regression (18 iterations, N02 = 209.2373 bar)', async () => {
  await page.click('.tab-btn[onclick*="schematic"]');
  await page.evaluate(() => { const c = window.confirm; window.confirm = () => true; try { spLoadExcelReference(); } finally { window.confirm = c; } });
  await page.waitForTimeout(500);
  await solve();
  const r = await res();
  expect(r.it).toBeGreaterThanOrEqual(16);
  expect(r.it).toBeLessThanOrEqual(20);
  expect(Math.abs(r.n02 - 209.2373)).toBeLessThan(0.002);
});

test('no JavaScript errors', async () => {
  await page.screenshot({ path: test.info().outputPath('final.png') });
  expect(errors).toEqual([]);
});

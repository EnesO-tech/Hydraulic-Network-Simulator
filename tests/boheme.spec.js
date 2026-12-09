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
  expect(Number(await page.evaluate(() => window.BOHEME_V))).toBeGreaterThanOrEqual(45);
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
  expect(g.pipes).toBeGreaterThanOrEqual(50);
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
  const b = await page.evaluate(() => ({ f: BohemeWorkbench.physics(loadedResults).length, al: document.getElementById('wbAlert').style.display }));
  expect(b.f).toBe(0);
  expect(b.al).toBe('none');
});

test('node placed in the Comp 3D view appears in the 2D cell grid and Cell Grid (Expert)', async () => {
  await page.click('#wbModes button[data-dim="3d"]');
  await page.waitForTimeout(800);
  const free = await page.evaluate(() => { for (let r = 3; r < 45; r++) for (let c = 3; c < 55; c++) { let ok = true; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (D[(r + a) + ',' + (c + b)]) ok = false; if (ok) return [r, c]; } return null; });
  await page.evaluate(() => BohemeStudio.setTool('node'));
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

test('3D: fuselage nodes sit below the cabin floor (N37)', async () => {
  const y = await page.evaluate(() => { const p = nodePositions['N37']; return p ? nodePoint3D(p).y : null; });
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

/* DFC soil-test-to-rate engine — Sam (Soils), Nov 27, 2026.
 * Uses only Sam's tables (soil-logic-sam.md). S rates Sam adopted from
 * Adam §2 / §5.3 are cited as such. Invents no rates.
 * UNVERIFIED items are flagged, not hard-coded as settled.
 * Year-one manure credit approved by Cole Nov 27, 2026, 10:49 AM CT (N1–N5 final). Year-2 credit is 0 (N5).
 * Pell Lime is Calcium Products 98G (Cole confirmed Nov 27, 2026, 9:21 AM CT), 1,800 lb ENP/ton.
 * Cole D1: ND corn Zn critical 1 ppm DTPA, 10 lb Zn/ac below it (SF722).
 * Cole D2: ND barley Cl critical 30 lb/ac (0-2 ft, SF723), 10-20 lb Cl below it.
 * Cole approved items 1–15 and 18–21 (including SI 3.5 = low) on Nov 27, 2026, 10:11 AM CT, and at 10:25 AM CT approved as final: #16 internal staff-only with NDSU/UMN links, #22 sugarbeet K 160, #23 RRV shows both, and #24 winter wheat SF882.
 * Cole said “Yes to all” on N1–N5 at 10:49 AM CT Nov 27, 2026. Item 17 is year-one manure credit approved Nov 27 (year-2 = 0 per N5). Cole said “add the sulfur fix and publish” at 11:36 AM CT Nov 27, 2026 (Q1–Q7 yes to all; current defaults kept). Logic 2026-11-27.9: in-browser PDF upload plus 0–6" / 6–24" S display. ND S rates still do not use the S test (SF882 Table 1 footnote). Cole, 11:55 AM CT Nov 27, 2026: recs were stuck with no way to enter a corn price. Logic 2026-11-27.10: missing prices never block the rec; university default price ratios are used and labeled. Logic 2026-11-27.11: soil-tab UX cleanup and product picker published (Cole, Nov 27, ~12:56 PM CT). Soil nutrient rates are unchanged from 2026-11-27.10.
 * Sam F1–F6 folded in Nov 27 (barley / winter-wheat no-till, wheat regions, sugarbeet K classes, MN lime groups, county lists).
 * 8-20-5-4S S form confirmed by Cole Nov 27, 2026, 10:14 AM CT: primarily thiosulfate (ATS and/or KTS); a small sulfate fraction only if zinc sulfate is in the blend.
 */
(function (root) {
  const T = (root.DFCSoilNTables &amp;&amp; root.DFCSoilNTables.SOIL_N_TABLES)
    || (typeof require === 'function' ? require('./soil-n-tables.js').SOIL_N_TABLES : null);

  const LINKS = (T &amp;&amp; T.LINKS) || {
    ndsu: 'https://lamp.ndsu.edu/soils/FourCropsNitrogenCalculatorWebApp/',
    umn_corn: 'https://www.cornnratecalc.org/'
  };

  function num(v) {
    if (v === '' || v == null || v === undefined) return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  function isBlank(v) { return v === '' || v == null || v === undefined; }

  /**
   * University default prices when the user leaves crop price and N cost blank.
   * Inputs stay empty — these numbers are used only inside the lookup, never
   * written into the form, and are not DFC list prices.
   *
   * NDSU Four-Crops N calculator
   * (https://lamp.ndsu.edu/soils/FourCropsNitrogenCalculatorWebApp/scripts/main.js,
   * AddOptions selectedIndex, fetched Nov 27, 2026):
   *   corn: start $2/bu step $1, selectedIndex 6 → $8/bu;
   *         N start $0.20/lb step $0.10, selectedIndex 4 → $0.60/lb N;
   *         default ratio 0.60 / 8.00 = 0.075.
   *   wheat/durum: start $3/bu step $1, selectedIndex 8 → $11/bu;
   *         same N default $0.60/lb; ratio 0.60 / 11 ≈ 0.055.
   *   barley: start $3/bu step $1, selectedIndex 4 → $7/bu;
   *         same N default $0.60/lb; ratio 0.60 / 7 ≈ 0.086.
   * ND 2-way tables are looked up with that exact default price pair (the
   * ratio alone does not pick a unique cell).
   *
   * UMN / regional Corn N Rate Calculator (https://www.cornnratecalc.org/)
   * pre-fills corn at $4.00/bu; the first N default is $0.40/lb
   * ($656/ton anhydrous 82% N). UMN, Fertilizing corn in Minnesota, uses the
   * same pair as the worked example ($0.40 / $4.00 = 0.10). UMN Crop News,
   * Oct 2025, says the historical ratio has hovered around 0.10.
   * MN tables are looked up by that ratio (0.10), not by a dollar pair.
   *
   * The NDSU corn K calculator (https://lamp.ndsu.edu/soils/corn_k/) has no
   * published selected default (first dropdown items only). If K₂O price is
   * blank, show the agronomic K range at this soil test without economics.
   */
  function formatPriceRatio(r) {
    if (r == null || !Number.isFinite(r)) return null;
    if (Math.abs(r - 0.10) &lt; 1e-9) return '0.10';
    if (Math.abs(r - 0.075) &lt; 1e-9) return '0.075';
    const t3 = Math.round(r * 1000) / 1000;
    const s = t3.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }
  function resolveNPrices(inp) {
    const cropP = num(inp.soilCropPrice);
    const nCost = num(inp.soilNCost);
    const crop = inp.soilCrop;
    const state = inp.soilState;
    if (cropP != null &amp;&amp; nCost != null &amp;&amp; cropP &gt; 0) {
      const ratio = nCost / cropP;
      return { ok: true, source: 'user', cropPrice: cropP, nCost: nCost, ratio: ratio, label: 'your prices' };
    }
    const partial = (cropP != null) !== (nCost != null);
    const note = partial ? ' Both crop price and N cost are needed for “your prices”; using the university default until both are entered.' : '';
    if (state === 'mn' &amp;&amp; (crop === 'corn' || crop === 'silage')) {
      return { ok: true, source: 'university_default', cropPrice: 4, nCost: 0.40, ratio: 0.10, label: 'university default price ratio (0.10)', note: note };
    }
    if (state === 'nd' &amp;&amp; crop === 'corn') {
      return { ok: true, source: 'university_default', cropPrice: 8, nCost: 0.60, ratio: 0.075, label: 'university default price ratio (0.075)', note: note };
    }
    if (state === 'nd' &amp;&amp; crop === 'hrsw') {
      return { ok: true, source: 'university_default', cropPrice: 11, nCost: 0.60, ratio: 0.60 / 11, label: 'university default price ratio (0.055)', note: note };
    }
    return { ok: false, source: 'none', cropPrice: cropP, nCost: nCost, ratio: null, label: 'No published university default price ratio for this crop. Showing the agronomic rec without economics.' };
  }
  function attachPriceLabel(out, prices) {
    if (!out || !prices) return out;
    out.priceLabel = prices.label;
    out.priceSource = prices.source;
    out.priceRatio = prices.ratio;
    out.flags = (out.flags || []).slice();
    if (prices.ok &amp;&amp; prices.label &amp;&amp; out.flags.indexOf(prices.label) &lt; 0) out.flags.push(prices.label);
    if (prices.note &amp;&amp; out.flags.indexOf(prices.note.trim()) &lt; 0) out.flags.push(prices.note.trim());
    return out;
  }
  function ndCornKRangeNoPrice(kppm, si) {
    const rows = [2, 3, 4, 5, 6, 7, 8, 9, 10];
    const vals = [];
    const flags = ['No published university default K₂O price (the NDSU corn K calculator has no selected default). Showing the agronomic rec without economics at this soil test (SF882 Tables 8-11 to 8-14). Enter corn price and K₂O cost for a single table cell.'];
    rows.forEach(function (row) {
      K_PRICE_COLS.forEach(function (col) {
        const r = ndCornK(kppm, si, row, col);
        if (r.rate != null) vals.push(r.rate);
        if (r.range) { vals.push(r.range[0]); vals.push(r.range[1]); }
        (r.flags || []).forEach(function (f) {
          if (flags.indexOf(f) &lt; 0 &amp;&amp; /Smectite|SI exactly/.test(f)) flags.push(f);
        });
      });
    });
    if (!vals.length) return { ok: true, k: null, range: null, flags: flags };
    const lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    if (lo === hi) return { ok: true, k: lo, range: null, flags: flags };
    return { ok: true, k: null, range: [lo, hi], flags: flags };
  }


  function nearest(values, x) {
    if (!values || !values.length || x == null || !Number.isFinite(x)) {
      return { value: null, tie: false, exact: false, clamped: false, outside: false };
    }
    const vs = values.slice().sort(function(a, b) { return a - b; });
    let clamped = false, outside = false, t = x;
    if (t &lt; vs[0]) { t = vs[0]; clamped = true; outside = true; }
    if (t &gt; vs[vs.length - 1]) { t = vs[vs.length - 1]; clamped = true; outside = true; }
    let best = vs[0], bestD = Math.abs(vs[0] - t), tie = false;
    for (let i = 1; i &lt; vs.length; i++) {
      const d = Math.abs(vs[i] - t);
      if (d &lt; bestD - 1e-12) { best = vs[i]; bestD = d; tie = false; }
      else if (Math.abs(d - bestD) &lt; 1e-12) { tie = true; best = Math.min(best, vs[i]); }
    }
    return { value: best, tie: tie, exact: Math.abs(x - best) &lt; 1e-9, clamped: clamped, outside: outside };
  }

  function lookupNTable(tableId, cropPrice, nCost) {
    const tab = T.tables[tableId];
    if (!tab) return { ok: false, error: 'Unknown table ' + tableId };
    const rowPick = nearest(tab.rowPrices, cropPrice);
    const colPick = nearest(tab.colPrices, nCost);
    if (rowPick.value == null || colPick.value == null) return { ok: false, error: 'Price lookup failed' };
    const rowKey = String(Number.isInteger(rowPick.value) ? rowPick.value : rowPick.value);
    const colIdx = tab.colPrices.findIndex(function(c) { return Math.abs(c - colPick.value) &lt; 1e-9; });
    const cell = tab.rows[rowKey] &amp;&amp; tab.rows[rowKey][colIdx];
    if (!cell) return { ok: false, error: 'Missing cell ' + tableId + ' ' + rowKey + '/' + colPick.value };
    const notes = (cell.notes || []).slice();
    if (rowPick.outside || colPick.outside) notes.push('Price outside NDSU table range — clamped to the edge.');
    if (rowPick.tie || colPick.tie) notes.push('Price fell halfway between table steps; used the lower N-cost / nearer row (flagged; Adam to confirm tie rule).');
    if (tableId === '8-5' &amp;&amp; Math.abs(rowPick.value - 5) &lt; 1e-9 &amp;&amp; Math.abs(colPick.value - 0.6) &lt; 1e-9) {
      notes.push('Approved Nov 27 (item 4): Table 8-5 $5 / $0.60 is printed 120. Note: 8-4 − 40 would be 130.');
    }
    return { ok: true, tableId: tableId, title: tab.title, base: cell.use, pub: cell.pub, calc: cell.calc, row: rowPick.value, col: colPick.value, notes: notes };
  }

  function ppmToLb(ppm, topIn, botIn) {
    if (ppm == null || topIn == null || botIn == null) return { ok: false, lb: null };
    const depth = botIn - topIn;
    if (depth &lt;= 0) return { ok: false, lb: null };
    const lb = ppm * 2 * depth / 6;
    return { ok: true, lb: lb, rounded: Math.round(lb) };
  }

  function nitrateLb(inp) {
    const notes = [];
    const units = inp.soilNUnits || 'lb_a';
    let n06, n624, n2448;
    if (units === 'ppm') {
      if (!isBlank(inp.soilDepth1Top) &amp;&amp; !isBlank(inp.soilDepth1Bot) &amp;&amp; !isBlank(inp.soilN06)) {
        const c = ppmToLb(num(inp.soilN06), num(inp.soilDepth1Top), num(inp.soilDepth1Bot));
        if (c.ok) n06 = c.rounded;
      }
      if (!isBlank(inp.soilDepth2Top) &amp;&amp; !isBlank(inp.soilDepth2Bot) &amp;&amp; !isBlank(inp.soilN624)) {
        const c = ppmToLb(num(inp.soilN624), num(inp.soilDepth2Top), num(inp.soilDepth2Bot));
        if (c.ok) n624 = c.rounded;
      }
      if (n06 != null || n624 != null) {
        notes.push('ppm → lb/acre uses lb = ppm × 2 × (depth in) / 6 (NDSU SF990; assumes 2,000,000 lb per 6 in., about ±10%).');
      }
      if ((num(inp.soilN06) != null || num(inp.soilN624) != null) &amp;&amp; (isBlank(inp.soilDepth1Bot) || isBlank(inp.soilDepth2Bot))) {
        notes.push('Nitrate was entered in ppm but a depth is missing — no conversion and no N rate (Sam §1.3).');
      }
    } else {
      n06 = num(inp.soilN06);
      n624 = num(inp.soilN624);
    }
    n2448 = num(inp.soilN2448);
    return { n06: n06, n624: n624, n024: (n06 != null &amp;&amp; n624 != null) ? n06 + n624 : null, n2448: n2448, notes: notes, missing24: (n06 == null || n624 == null) };
  }

  function clLb(inp) {
    if ((inp.soilClUnits || 'lb_a') === 'ppm') {
      const top = num(inp.soilClDepthTop), bot = num(inp.soilClDepthBot);
      if (num(inp.soilCl) == null || top == null || bot == null) return { lb: null };
      const c = ppmToLb(num(inp.soilCl), top, bot);
      return { lb: c.ok ? c.rounded : null };
    }
    return { lb: num(inp.soilCl) };
  }

  function ndPrevCredit(prev) {
    const map = {
      none: 0, other: 0, corn: 0, small_grain: 0,
      soybean: 40, edible_bean: 40, field_pea: 40, grain_legume: 40,
      alfalfa_gt5: 150, alfalfa_3to4: 100, alfalfa_1to2: 50, alfalfa_lt1: 0,
      alfalfa_2nd_gt5: 75, alfalfa_2nd_3to4: 50, alfalfa_2nd_1to2: 25, alfalfa_2nd_lt1: 0,
      sugarbeet_yellow: 0, sugarbeet_yellowgreen: 30, sugarbeet_darkgreen: 80
    };
    if (prev === 'alfalfa_2nd_year') return { credit: null, range: [0, 75], note: 'Second-year alfalfa credit is half of the first-year stand credit. Stand density not given — showing 0–75 lb N/a (Sam §2.2).' };
    if (prev === 'sugarbeet' || prev === 'sugarbeet_leaf') return { credit: null, range: [0, 80], note: 'Sugarbeet credit needs leaf color (yellow 0, yellow-green 30, dark green 80). Showing the full range (Sam §2.2).' };
    if (prev in map) return { credit: map[prev], range: null };
    return { credit: 0, range: null };
  }

  function mnWheatCredit(prev) {
    const map = { none: 0, other: 0, corn: 0, soybean: 20, edible_bean: 10, field_pea: 10, alfalfa_gt5: 75, alfalfa_3to4: 50, alfalfa_1to2: 25, alfalfa_lt1: 0, sugarbeet_yellow: 0 };
    if (prev === 'sugarbeet_yellowgreen') return { credit: null, range: [15, 30], note: 'UMN wheat sugarbeet credit 15–30 (yellow-green) (Sam §2.2).' };
    if (prev === 'sugarbeet_darkgreen') return { credit: null, range: [60, 80], note: 'UMN wheat sugarbeet credit 60–80 (dark green) (Sam §2.2).' };
    if (prev in map) return { credit: map[prev], range: null };
    return { credit: 0, range: null };
  }
  function isSoybeanPrev(prev) { return prev === 'soybean'; }

  /* Year-one manure N credit (Sam manure-credit-spec-sam.md).
   * Cole approved N1–N5 as final, Nov 27, 2026, 10:49 AM CT (“Yes to all”). Item 17: year-one credit; year-2 = 0 (N5).
   * Sources: NM1629 (Aug 2023), NM1259 (May 2026), NM2007 (Apr 2026), UMN-Calc Table 1 (rev 2019),
   * UMN-Rates-2026, UMN-Char, UMN-Var. Invents no rates.
   */
  const ND_FLAT = 0.50;                                 // NM1629 (Reviewed Aug 2023) p.2
  const ND_COMPOST_BEEF = 0.20;                         // NM2007 (Rev Apr 2026) p.4
  const ND_BEEF_BC = { bc_gt96: 0.25, bc_12_96: 0.45, bc_lt12: 0.60 }; // NM1259 Table 1 p.4
  const UMN_T1 = {                                      // UMN-Calc Table 1 (rev 2019) = UMN-Char / UMN-Methods (rev 2021)
    beef:    { bc_gt96: 0.25, bc_12_96: 0.45, bc_lt12: 0.60, inj_sweep: 0.60, inj_knife: 0.50 },
    dairy:   { bc_gt96: 0.20, bc_12_96: 0.40, bc_lt12: 0.55, inj_sweep: 0.55, inj_knife: 0.50 },
    swine:   { bc_gt96: 0.35, bc_12_96: 0.55, bc_lt12: 0.75, inj_sweep: 0.80, inj_knife: 0.70 },
    poultry: { bc_gt96: 0.45, bc_12_96: 0.55, bc_lt12: 0.70, inj_sweep: null, inj_knife: null }
  };
  const PAP = 0.80, PAK = 0.90;                         // NM1259 Table 2 p.4; UMN-Char; UMN-Rates-2026 p.1
  const SHORT_SEASON = ['hrsw', 'wheat_hrs', 'durum', 'winter_wheat', 'canola', 'barley', 'oat'];
  const BOOK = {
    nd_beef_solid: { N: { lo: 4, typ: 13, hi: 32 }, P: { lo: 4, typ: 12, hi: 19 }, K: { lo: 7, typ: 16, hi: 25 }, unit: 'ton', src: 'NM2007 Table 1 p.2 (N, min–max); P/K are UMN-Var oxide values (NM2007 P/K units UNVERIFIED)' },
    beef_solid:    { N: { lo: 6, typ: 18, hi: 30 }, P: { lo: 4, typ: 12, hi: 19 }, K: { lo: 7, typ: 16, hi: 25 }, unit: 'ton', src: 'UMN-Var (MN labs 2012–2018, ±1 SD)' },
    beef_liquid:   { N: { lo: 0, typ: 39, hi: 96 }, P: { lo: 2, typ: 20, hi: 37 }, K: { lo: 8, typ: 26, hi: 44 }, unit: '1000gal', src: 'UMN-Var' },
    dairy_solid:   { N: { lo: 6, typ: 14, hi: 21 }, P: { lo: 1, typ: 7, hi: 14 }, K: { lo: 4, typ: 16, hi: 28 }, unit: 'ton', src: 'UMN-Var' },
    dairy_liquid:  { N: { lo: 10, typ: 21, hi: 32 }, P: { lo: 3, typ: 10, hi: 16 }, K: { lo: 0, typ: 22, hi: 67 }, unit: '1000gal', src: 'UMN-Var' },
    swine_liquid:  { N: { lo: 21, typ: 45, hi: 69 }, P: { lo: 3, typ: 23, hi: 42 }, K: { lo: 16, typ: 30, hi: 44 }, unit: '1000gal', src: 'UMN-Var' },
    poultry_solid: { N: { lo: 35, typ: 52, hi: 69 }, P: { lo: 27, typ: 47, hi: 67 }, K: { lo: 25, typ: 38, hi: 51 }, unit: 'ton', src: 'UMN-Var' }
  };

  function manureMethodKey(m) {
    if (!m) return m;
    if (m === 'surface') return 'bc_gt96';
    if (m === 'inc_lt12' || m === 'bc_lt12') return 'bc_lt12';
    if (m === 'inc_12_96' || m === 'bc_12_96') return 'bc_12_96';
    return m;
  }

  function bookKey(state, species, form) {
    if (state === 'nd' &amp;&amp; species === 'beef' &amp;&amp; form === 'solid') return 'nd_beef_solid';
    return (species || '') + '_' + (form || '');
  }

  function manureTiming(inp) {
    const md = inp.soilManureDate, sd = inp.soilSampleDate;
    if (md &amp;&amp; sd) return (md &lt;= sd) ? 'before' : 'after';
    if (inp.soilManureTiming === 'before_soil_sample') return 'before';
    if (inp.soilManureTiming === 'after_soil_sample') return 'after';
    return 'unknown';
  }

  function manureAsIs(inp, totNOverride, pOverride, kOverride) {
    let N = totNOverride != null ? totNOverride : num(inp.soilManureTotN);
    let P = pOverride != null ? pOverride : num(inp.soilManureP2O5);
    let K = kOverride != null ? kOverride : num(inp.soilManureK2O);
    const flags = [];
    if (inp.soilManurePctAsIs === true || inp.soilManurePctAsIs === 'yes' || inp.soilManurePctAsIs === 'on') {
      if (inp.soilManureForm === 'liquid') return { error: 'Enter liquid results in lb/1,000 gal (no NDSU/UMN % conversion; UNVERIFIED).' };
      if (N != null) N *= 20;
      if (P != null) P *= 20;
      if (K != null) K *= 20;
      flags.push('Converted % as-is × 20 = lb/ton (NM1259 p.3).');
    }
    if (inp.soilManureBasis === 'dry') {
      const dm = num(inp.soilManureDM);
      if (dm == null) return { error: 'Dry-basis analysis needs % dry matter (NM1259 p.3).' };
      if (N != null) N *= dm / 100;
      if (P != null) P *= dm / 100;
      if (K != null) K *= dm / 100;
      flags.push('Converted dry-basis values × DM% (NM1259 p.3).');
    }
    if (inp.soilManurePKForm === 'elemental') {
      if (P != null) P *= 2.29;
      if (K != null) K *= 1.20;
      flags.push('Converted elemental P × 2.29 and K × 1.20 to oxide (NM1259 p.3).');
    }
    return { N: N, P: P, K: K, flags: flags };
  }

  function factorND(inp) {
    const sp = inp.soilManureSpecies, form = inp.soilManureForm, raw = inp.soilManureMethod;
    const m = manureMethodKey(raw);
    const pending = [];
    const flags = [];
    if (raw === 'surface') {
      flags.push('surface (never incorporated) is mapped to the &gt;96 h column, the lowest factor (UNVERIFIED mapping; conservative).');
    }
    if (form === 'compost') {
      const flag = sp !== 'beef' ? 'NDSU compost figure is for beef (UNVERIFIED for ' + sp + ').' : null;
      return { f: ND_COMPOST_BEEF, src: 'NM2007 p.4 (compost ~20%)', alt: null, flags: flags.concat(flag ? [flag] : []), pending: pending };
    }
    if (sp === 'beef' &amp;&amp; m &amp;&amp; ND_BEEF_BC[m] != null) {
      const nm1259 = ND_BEEF_BC[m];
      const f = Math.min(ND_FLAT, nm1259);
      const alt = nm1259 !== f ? (nm1259 &lt; ND_FLAT ? ND_FLAT : nm1259) : (ND_FLAT !== f ? ND_FLAT : null);
      pending.push('N1');
      flags.push('Cole approved Nov 27 (N1): ND beef broadcast factor is the lower of NM1629’s 50% and NM1259 Table 1 (' + Math.round(nm1259 * 100) + '%). Using ' + Math.round(f * 100) + '%.' + (alt != null ? ' Alternate ' + Math.round(alt * 100) + '%.' : ''));
      return { f: f, src: 'min(NM1629 p.2 50%, NM1259 Table 1 ' + Math.round(nm1259 * 100) + '%) — interim, item N1', alt: alt, flags: flags, pending: pending };
    }
    const umn = (UMN_T1[sp] &amp;&amp; m &amp;&amp; UMN_T1[sp][m] != null) ? UMN_T1[sp][m] : null;
    flags.push('NDSU prints a flat 50% for this species/method (NM1629 p.2).' + (umn != null ? ' UMN Table 1 would use ' + Math.round(umn * 100) + '% (information only).' : ''));
    return { f: ND_FLAT, src: 'NM1629 p.2', alt: null, flags: flags, pending: pending, umn: umn };
  }

  function factorMN(inp) {
    const sp = inp.soilManureSpecies, raw = inp.soilManureMethod, m = manureMethodKey(raw);
    const flags = [];
    if (raw === 'surface') flags.push('surface (never incorporated) is mapped to the &gt;96 h column, the lowest factor (UNVERIFIED mapping; conservative).');
    if (sp === 'poultry' &amp;&amp; m &amp;&amp; String(m).indexOf('inj') === 0) return { error: 'UMN Table 1: injection is n/a for poultry.' };
    if (!UMN_T1[sp]) return { f: null, usePAN: true, flags: flags, src: null };
    if (!m || UMN_T1[sp][m] == null) return { error: 'Pick a UMN Table 1 application method to compute first-year PAN.' };
    return { f: UMN_T1[sp][m], src: 'UMN Calculating manure application rates Table 1 (rev 2019)', flags: flags };
  }

  function isAlfalfa1yr(prev) {
    return prev === 'alfalfa_gt5' || prev === 'alfalfa_3to4' || prev === 'alfalfa_1to2' || prev === 'alfalfa_lt1';
  }
  function isAlfalfa2plus(prev) {
    return String(prev || '').indexOf('alfalfa_2nd') === 0;
  }
  function isAlfalfaPrev(prev) { return isAlfalfa1yr(prev) || isAlfalfa2plus(prev) || String(prev || '').indexOf('alfalfa') === 0; }

  function legumeCreditMN(inp) {
    const prev = inp.soilPrev;
    if (prev === 'soybean' || isAlfalfaPrev(prev)) return { n: 0, note: 'Soybean and alfalfa credits are not stacked inside the cap (#13).' };
    if (prev === 'edible_bean') return { n: 20, note: 'Edible bean 20 lb inside the cap.' };
    if (prev === 'field_pea') return { n: 20, note: 'Field pea 20 lb inside the cap.' };
    if (prev === 'red_clover_2yr') return { n: 35, note: 'Red clover (2-yr) 35 lb inside the cap.' };
    if (prev === 'mn_group1_forage') return { n: 75, note: 'MN Group 1 forage 75 lb inside the cap.' };
    return { n: 0, note: null };
  }

  function mnCap(inp) {
    const crop = inp.soilCrop, prev = inp.soilPrev, prev2 = inp.soilPrev2, y = num(inp.soilYieldHist);
    const flags = [], pending = [];
    if (crop === 'soybean' || crop === 'alfalfa' || crop === 'legume_forage') {
      return { type: 'legume', cap: null, flags: ['UMN: no N cap on legume crops; apply manure on a P basis (UMN-Rates-2026 PDF p.5).'], pending: pending };
    }
    if (crop !== 'corn' &amp;&amp; crop !== 'silage') {
      return { type: 'guideline', cap: null, flags: ['For this non-legume crop, the UMN N guideline is the maximum PAN (UMN-Rates-2026 PDF p.5).'], pending: pending };
    }
    if (isAlfalfa1yr(prev)) return { type: 'fixed', cap: 80, cor7: 80, flags: ['UMN-Rates-2026 p.4: crop before = alfalfa, 1-yr stand — max PAN 80.'], pending: pending };
    if (isAlfalfa2plus(prev)) return { type: 'fixed', cap: 40, cor7: 40, flags: ['UMN-Rates-2026 p.4: crop before = alfalfa, 2+ yr stand — max PAN 40.'], pending: pending };
    if (prev === 'corn' &amp;&amp; isAlfalfa1yr(prev2)) return { type: 'fixed', cap: 120, cor7: 120, flags: ['UMN-Rates-2026 p.4: corn, alfalfa 1-yr stand 2 yr before — max PAN 120.'], pending: pending };
    if (prev === 'corn' &amp;&amp; isAlfalfa2plus(prev2)) return { type: 'fixed', cap: 80, cor7: 80, flags: ['UMN-Rates-2026 p.4: corn, alfalfa 2+ yr stand 2 yr before — max PAN 80.'], pending: pending };
    const irrigatedSandy = (inp.soilIrrigated === 'yes' || inp.soilIrrigated === true) &amp;&amp; ['sand', 'loamy_sand'].includes(inp.soilTexture);
    if (irrigatedSandy) {
      const cap = prev === 'soybean' ? 205 : 235;
      flags.push('UMN-Rates-2026 p.4: irrigated corn on sandy soils — max PAN ' + cap + '.' + (prev === 'soybean' ? '' : ' (other previous crops).'));
      flags.push('Note: UMN suggests a lower manure rate (80% of the listed N, or a P rate) and the rest as fertilizer; the cap math is unchanged.');
      return { type: 'fixed', cap: cap, cor7: null, flags: flags, pending: pending };
    }
    if (y == null) return { error: 'Enter 5-yr historical corn yield (or the county 5-yr average) for the UMN PAN cap (UMN-Rates-2026 PDF p.2).' };
    const bu = crop === 'silage' ? y * 7.5 : y;
    if (crop === 'silage') flags.push('Silage historical yield converted at 7.5 bu per ton at 65% moisture (UMN-Rates-2026 PDF p.2).');
    if (prev === 'soybean') return { type: 'yield', cap: 0.7 * bu, cor7: 150, flags: flags.concat(['UMN-Rates-2026: non-irrigated grain corn after soybean — 0.7 × 5-yr yield. Soybean credit is not stacked (#13).']), pending: pending };
    if (prev === 'corn') return { type: 'yield', cap: 0.9 * bu, cor7: 195, flags: flags.concat(['UMN-Rates-2026: non-irrigated grain corn after corn — 0.9 × 5-yr yield.']), pending: pending };
    pending.push('N4');
    flags.push('Cole approved Nov 27 (N4): previous crop is not corn, soybean, or alfalfa — UMN factor UNVERIFIED. Headline cap is 0.9 × yield; also showing the 0.7–0.9 range.');
    return { type: 'yield', cap: 0.9 * bu, capAlt: 0.7 * bu, cor7: null, flags: flags, pending: pending };
  }

  function manureCredit(inp, state) {
    const reviewFlag = 'Item 17: manure credit approved Nov 27 (year-one credit; year-2 = 0 per N5).';
    if (inp.soilManureApplied !== 'yes') {
      return { n: 0, p: 0, k: 0, flags: [reviewFlag, 'No manure applied — no manure credit.'], applied: false, reviewBuild: true };
    }
    const on = inp.soilManureOn === true || inp.soilManureOn === 'yes' || inp.soilManureOn === 'on';
    if (!on) {
      return { n: 0, p: 0, k: 0, flags: [reviewFlag, 'Manure applied — credit excluded by user.'], applied: false, reviewBuild: true, excluded: true };
    }
    const flags = [reviewFlag];
    const pending = [];
    flags.push('N from irrigation water is not counted (no input in this build) — UNVERIFIED / not implemented.');
    if (num(inp.soilManureNH4) != null) {
      flags.push('Ammonium-N (NH4) is collected but not used in the credit (no NDSU/UMN organic-N-only factor when manure went on before sampling — UNVERIFIED).');
    } else {
      flags.push('Ammonium-N (NH4), if entered, is not used in the credit (no NDSU/UMN organic-N-only factor — UNVERIFIED).');
    }
    const yrs = num(inp.soilManureYearsAgo);
    if (yrs != null &amp;&amp; yrs &gt;= 1) {
      pending.push('N5');
      flags.push('Cole approved Nov 27 (N5): second-year manure credit is not included in this update (credit 0). MN has sourced year-2 factors (0.15–0.25); ND has only NM1259’s beef-broadcast 25%. Leaving year-2 at 0 gives a higher fertilizer N than UMN would on a field manured last year.');
      return { n: 0, p: 0, k: 0, flags: flags, applied: true, reviewBuild: true, pending: pending, year2: true };
    }
    const form = inp.soilManureForm, unit = inp.soilManureUnit;
    if (form === 'liquid' &amp;&amp; unit &amp;&amp; unit !== '1000gal') flags.push('Liquid manure should be in lb per 1,000 gal (rate in thousand gal/a).');
    if ((form === 'solid' || form === 'compost') &amp;&amp; unit &amp;&amp; unit !== 'ton') flags.push('Solid and compost manure should be in lb per ton (rate in ton/a).');
    if ((inp.soilManureMethod === 'inj_knife' || inp.soilManureMethod === 'inj_sweep') &amp;&amp; form &amp;&amp; form !== 'liquid') {
      return { n: 0, p: 0, k: 0, flags: flags.concat(['Injection requires liquid manure.']), applied: false, reviewBuild: true, error: true };
    }
    const rate = num(inp.soilManureRate);
    if (rate == null) return { n: 0, p: 0, k: 0, flags: flags.concat(['Enter a manure rate.']), applied: false, reviewBuild: true, error: true };

    const timing = manureTiming(inp);
    const isMNcorn = state === 'mn' &amp;&amp; (inp.soilCrop === 'corn' || inp.soilCrop === 'silage');
    const source = inp.soilManureSource || 'lab';
    let book = null;
    if (source === 'book') {
      const bk = bookKey(state, inp.soilManureSpecies, form);
      book = BOOK[bk];
      if (!book) {
        return { n: 0, p: 0, k: 0, flags: flags.concat(['No book value for this species/form (compost, other, solid swine, and liquid poultry require an analysis). No credit.']), applied: false, reviewBuild: true, error: true };
      }
      flags.push('Conditional on manure analysis — book-value estimate, not a recommendation. Test the manure (NM1259; UMN Manure characteristics). Source: ' + book.src + (state === 'nd' &amp;&amp; bk !== 'nd_beef_solid' ? ' (MN lab data).' : ''));
    }

    function oneRun(Nasis, Pasis, Kasis, label) {
      const asisFlags = [];
      let fx, creditN = 0, crossPAN = null;
      if (state === 'nd') {
        fx = factorND(inp);
        fx.flags.forEach(function (f) { asisFlags.push(f); });
        if (Nasis == null) return { error: 'ND manure N needs total manure N (lb/unit).' };
        creditN = fx.f * rate * Nasis; creditN = Math.round(creditN);
      } else {
        fx = factorMN(inp);
        if (fx.error) return { error: fx.error };
        (fx.flags || []).forEach(function (f) { asisFlags.push(f); });
        if (fx.usePAN) {
          const pan = num(inp.soilManurePAN);
          if (pan != null) {
            creditN = Math.round(rate * pan);
            asisFlags.push('Lab PAN used (UMN gives no availability factor for this species).');
          } else {
            creditN = 0;
            asisFlags.push('UMN gives no availability factor for this species and no lab PAN — no credit.');
          }
        } else {
          if (Nasis == null) return { error: 'MN manure PAN needs total manure N (lb/unit).' };
          creditN = Math.round(fx.f * rate * Nasis);
          if (num(inp.soilManurePAN) != null) crossPAN = Math.round(rate * num(inp.soilManurePAN));
        }
      }
      const pAvail = (Pasis != null) ? Math.round(PAP * rate * Pasis) : null;
      const kAvail = (Kasis != null) ? Math.round(PAK * rate * Kasis) : null;
      return { label: label, credit: creditN, fx: fx, pAvail: pAvail, kAvail: kAvail, flags: asisFlags, crossPAN: crossPAN, Nasis: Nasis };
    }

    let runs;
    if (book) {
      const lo = manureAsIs(inp, book.N.lo, book.P.lo, book.K.lo);
      const typ = manureAsIs(inp, book.N.typ, book.P.typ, book.K.typ);
      const hi = manureAsIs(inp, book.N.hi, book.P.hi, book.K.hi);
      if (lo.error) return { n: 0, p: 0, k: 0, flags: flags.concat([lo.error]), applied: false, reviewBuild: true, error: true };
      runs = [oneRun(lo.N, lo.P, lo.K, 'lo'), oneRun(typ.N, typ.P, typ.K, 'typ'), oneRun(hi.N, hi.P, hi.K, 'hi')];
    } else {
      const asis = manureAsIs(inp);
      if (asis.error) return { n: 0, p: 0, k: 0, flags: flags.concat([asis.error]), applied: false, reviewBuild: true, error: true };
      flags.push.apply(flags, asis.flags || []);
      runs = [oneRun(asis.N, asis.P, asis.K, 'lab')];
    }
    if (runs.some(function (r) { return r.error; })) {
      return { n: 0, p: 0, k: 0, flags: flags.concat(runs.filter(function (r) { return r.error; }).map(function (r) { return r.error; })), applied: false, reviewBuild: true, error: true };
    }
    runs.forEach(function (r) { flags.push.apply(flags, r.flags); if (r.fx &amp;&amp; r.fx.pending) pending.push.apply(pending, r.fx.pending); });

    // Primary credit before #12 / cap
    const typRun = runs.filter(function (r) { return r.label === 'typ' || r.label === 'lab'; })[0] || runs[0];

    // #12 timing
    let creditPrimary = typRun.credit, altCredit = null;
    const keepCreditOnMNCorn = isMNcorn;
    if (isMNcorn) {
      pending.push('N2');
      flags.push('Cole approved Nov 27 (N2): UMN says drop the PPNT after manure, not the manure credit, and the manure cap path never uses soil nitrate. MN corn keeps the manure PAN credit regardless of timing.');
      if (timing === 'before') flags.push('PPNT not valid after manure (UMN-Corn-2025 p. COR-5). Any PPNT entry is ignored. The cap path has no soil-nitrate term, so the manure credit stays (Cole #12 is satisfied by construction).');
    } else if (timing === 'before') {
      altCredit = typRun.credit;
      creditPrimary = 0;
      flags.push('Manure went on before the soil sample — the nitrate test already reflects part of it; no manure N credit on top of the soil test (Cole #12). Alternate: credit would have been ' + Math.round(altCredit) + ' lb N/a.');
    } else if (timing === 'unknown') {
      altCredit = typRun.credit;
      creditPrimary = 0;
      flags.push('Timing vs soil sample unknown — showing both (Cole #12). Primary N uses no manure N credit. Alternate credit would be ' + Math.round(altCredit) + ' lb N/a.');
    }

    const typP = typRun.pAvail, typK = typRun.kAvail;
    const out = {
      n: creditPrimary,
      fullCredit: typRun.credit,
      alt: altCredit,
      p: typP == null ? 0 : typP,
      k: typK == null ? 0 : typK,
      pAvail: typP,
      kAvail: typK,
      flags: flags,
      applied: true,
      reviewBuild: true,
      pending: pending.filter(function (v, i, a) { return a.indexOf(v) === i; }),
      timing: timing,
      factor: typRun.fx,
      source: typRun.fx &amp;&amp; typRun.fx.src,
      runs: runs,
      book: !!book,
      isMNcorn: isMNcorn,
      useMnCap: isMNcorn,
      rate: rate,
      unit: unit || (form === 'liquid' ? '1000gal' : 'ton'),
      acres: num(inp.soilManureAcres),
      crossPAN: typRun.crossPAN
    };
    if (book) {
      out.creditRange = [runs[0].credit, runs[2].credit];
      out.pRange = [runs[0].pAvail, runs[2].pAvail];
      out.kRange = [runs[0].kAvail, runs[2].kAvail];
    }
    return out;
  }

  function applyManureN(inp, n0, manure, nit) {
    if (!manure || !manure.applied) return n0;
    const state = inp.soilState;
    const flags = [];
    const links = n0.links;
    const rate = manure.rate || 0;

    function springFloor(fert) {
      if (state === 'nd' &amp;&amp; inp.soilManureSeason === 'spring' &amp;&amp; SHORT_SEASON.indexOf(inp.soilCrop) &gt;= 0) {
        const floored = Math.max(fert, 20);
        const msg = 'ND spring manure on a short-season high-N crop (NM1629 p.2): display 20–40 lb N/a at planting; fertilizer N is floored at 20 lb (barley and oat included as “other short-season” — UNVERIFIED list).';
        if (flags.indexOf(msg) &lt; 0) flags.push(msg);
        return floored;
      }
      return fert;
    }

    // MN corn / silage: PAN cap path replaces MRTN
    if (manure.useMnCap) {
      const c = mnCap(inp);
      const flags = [];
      flags.push('Manure is applied, so the MRTN method is not applicable; the UMN PAN cap is used (UMN-Rates-2026 PDF p.4).');
      flags.push('N from irrigation water is not counted (no input in this build).');
      if (c.flags) flags.push.apply(flags, c.flags);
      if (c.error) return { ok: false, flags: flags.concat([c.error]), links: links, manureApplied: true };
      if (c.type === 'legume') {
        return Object.assign({}, n0, { flags: flags, manureApplied: true });
      }
      const pending = (manure.pending || []).concat(c.pending || []);
      const typCredit = (manure.timing === 'before' || manure.timing === 'unknown') &amp;&amp; !manure.isMNcorn ? 0 : manure.fullCredit;
      // MN corn always keeps credit (N2)
      const credit = manure.fullCredit;
      const leg = legumeCreditMN(inp);
      if (leg.note) flags.push(leg.note);
      const starter = num(inp.soilNInBlend) || 0;
      if (num(inp.soilNInBlend) == null) flags.push('Starter / planned fertilizer N inside the cap is blank — treated as 0.');
      const inside = credit + (leg.n || 0) + starter;
      if (c.type === 'guideline') {
        // use existing UMN guideline as the max, subtract manure PAN
        const base = n0.n;
        if (base == null &amp;&amp; n0.range) {
          return Object.assign({}, n0, { flags: flags, manureApplied: true });
        }
        const fert = springFloor(Math.max(0, Math.round((base || 0) - credit)));
        const excess = Math.max(0, credit - (base || 0));
        if (excess &gt; 0) flags.push('Manure PAN exceeds the UMN guideline by ' + Math.round(excess) + ' lb/a.');
        return Object.assign({}, n0, { n: fert, flags: flags, manureApplied: true, manureCredit: credit, excess: excess });
      }
      const cap = c.cap;
      let fert = Math.max(0, cap - inside);
      const excess = Math.max(0, inside - cap);
      if (c.cor7 != null) flags.push('2025 circular (COR-7) cross-check: ' + c.cor7 + ' lb PAN.');
      if (excess &gt; 0) {
        flags.push('Manure PAN exceeds the UMN maximum by ' + Math.round(excess) + ' lb/a.');
        const totN = manure.runs &amp;&amp; manure.runs[0] &amp;&amp; manure.runs[0].Nasis;
        const f = manure.factor &amp;&amp; manure.factor.f;
        if (f &amp;&amp; totN) flags.push('A rate that would just meet the cap is ' + (cap / (f * totN)).toFixed(1) + ' thousand gal or tons per acre (same units as entered).');
      }
      // N3: west fall PPNT + manure after sample
      const after = manure.timing === 'after';
      const westPPNT = inp.soilAreaMN === 'ppnt_fall_west' || (mnCountyInfo(inp.soilCountyMN) &amp;&amp; mnCountyInfo(inp.soilCountyMN).ppntFall);
      if (after &amp;&amp; westPPNT &amp;&amp; nit &amp;&amp; nit.n024 != null) {
        pending.push('N3');
        const alt = Math.max(0, cap - 0.60 * nit.n024 - (leg.n || 0) - starter);
        flags.push('Cole approved Nov 27 (N3): west MN fall-PPNT field with manure applied after the sample — the cap path has no soil-nitrate term (no 0.60 × STN subtraction). Alternate: cap − 0.60 × STN would be ' + Math.round(alt) + ' lb N/a.');
      }
      if (inp.soilManureSeason === 'fall' &amp;&amp; ['sand', 'loamy_sand'].includes(inp.soilTexture)) {
        flags.push('UMN: we do not recommend fall manure application on sandy soils (UMN-Rates-2026 PDF p.4).');
      }
      const out = {
        ok: true,
        n: Math.round(fert),
        flags: flags,
        links: links,
        manureApplied: true,
        manureCredit: credit,
        cap: cap,
        capAlt: c.capAlt,
        cor7: c.cor7,
        excess: excess,
        inside: inside,
        table: 'UMN PAN cap (item 13 / Rates-2026)'
      };
      if (c.capAlt != null) {
        const insideAlt = credit + (leg.n || 0) + starter;
        const fertLo = Math.max(0, Math.round(c.capAlt - insideAlt));
        const fertHi = Math.max(0, Math.round(c.cap - insideAlt));
        if (fertLo !== fertHi) out.range = [Math.min(fertLo, fertHi), Math.max(fertLo, fertHi)];
        out.n = fertHi;
        out.typical = fertHi;
      }
      manure.pending = pending.filter(function (v, i, a) { return a.indexOf(v) === i; });
      return out;
    }

    // Standard path: subtract credit from existing N result (ND, MN non-corn, etc.)
    const credits = manure.book ? manure.runs.map(function (r) {
      const used = (manure.timing === 'after') ? r.credit : 0;
      return used;
    }) : [(manure.timing === 'after') ? manure.fullCredit : 0];
    // when timing after, use full credits; when before/unknown primary is 0 (already in manure.n)
    const primaryCredit = manure.n; // already 0 if before/unknown (non-MN-corn)

    if (manure.book &amp;&amp; n0.n != null &amp;&amp; manure.timing === 'after') {
      const ferts = manure.runs.map(function (r) { return springFloor(Math.max(0, (n0.n + (/* n0 already has no manure */ 0)) - r.credit)); });
      // runs are lo, typ, hi of book N → fertilizer is hi, typ, lo
      const lo = Math.min.apply(null, ferts), hi = Math.max.apply(null, ferts);
      const typ = ferts[1];
      const excessHi = Math.max(0, manure.runs[2].credit - n0.n);
      if (n0.n - manure.runs[2].credit &lt; 0) flags.push('Manure N exceeds the NDSU N need by ' + Math.round(manure.runs[2].credit - n0.n) + ' lb N/a at the high book value (information).');
      flags.push('Book-value fertilizer N is a range (high book N gives the low fertilizer N). Typical is shown beside the range.');
      const typR = Math.round(typ), loR = Math.round(lo), hiR = Math.round(hi);
      return Object.assign({}, n0, { n: typR, range: [loR, hiR], typical: typR, flags: (n0.flags || []).concat(flags), manureApplied: true, manureCredit: Math.round(manure.runs[1].credit) });
    }

    if (n0.n == null) {
      // keep existing range result; note the credit
      flags.push('Manure year-one credit would be ' + Math.round(manure.fullCredit) + ' lb N/a' + (primaryCredit === 0 &amp;&amp; manure.fullCredit ? ' (not subtracted on the primary result because of timing).' : '.'));
      return Object.assign({}, n0, { flags: (n0.flags || []).concat(flags), manureApplied: true });
    }
    const need = n0.n;
    const raw = need - primaryCredit;
    if (raw &lt; 0) flags.push('Manure N exceeds the NDSU N need by ' + Math.round(-raw) + ' lb N/a (information).');
    const fert = springFloor(Math.max(0, raw));
    return Object.assign({}, n0, { n: Math.round(fert), flags: (n0.flags || []).concat(flags), manureApplied: true, manureCredit: Math.round(primaryCredit), nBeforeManure: need });
  }

  function manurePKNotes(inp, manure, p, k) {
    if (!manure || !manure.applied) return manure;
    const flags = manure.flags || [];
    const recP = p &amp;&amp; p.ok ? (p.p != null ? p.p : null) : null;
    const recK = k &amp;&amp; k.ok ? (k.k != null ? k.k : null) : null;
    manure.recP = recP;
    manure.recK = recK;
    if (manure.pAvail != null &amp;&amp; recP != null) {
      manure.pRemain = Math.max(0, recP - manure.pAvail);
      manure.pSurplus = Math.max(0, manure.pAvail - recP);
    }
    if (manure.kAvail != null &amp;&amp; recK != null) {
      manure.kRemain = Math.max(0, recK - manure.kAvail);
      manure.kSurplus = Math.max(0, manure.kAvail - recK);
    }
    if (inp.soilState === 'mn') {
      const bray = num(inp.soilBrayP), olsen = num(inp.soilOlsenP);
      if ((bray != null &amp;&amp; bray &gt; 21) || (olsen != null &amp;&amp; olsen &gt; 16)) flags.push('UMN: soil P above 21 ppm Bray-P or 16 ppm Olsen-P — not likely to see a yield benefit from manure P (UMN-Rates-2026 PDF p.5).');
      if ((bray != null &amp;&amp; bray &gt; 50) || (olsen != null &amp;&amp; olsen &gt; 30)) flags.push('UMN: soil P above 50 ppm Bray-P or 30 ppm Olsen-P — UMN does not recommend applying manure (UMN-Rates-2026 PDF p.5).');
    }
    const cap = num(inp.soilPermitPCap);
    if (inp.soilState === 'nd' &amp;&amp; cap != null) {
      const ppm = num(inp.soilOlsenP) != null ? num(inp.soilOlsenP) : num(inp.soilBrayP);
      if (ppm != null &amp;&amp; ppm &gt; cap) flags.push('Entered permit soil-P cap is ' + cap + ' ppm; the soil test is ' + ppm + ' ppm.');
    }
    if (manure.acres) {
      const fertN = null; // filled by caller if needed
      manure.fieldTotals = {
        acres: manure.acres,
        creditN: manure.n * manure.acres,
        manureAmount: manure.rate * manure.acres,
        unit: manure.unit
      };
    }
    manure.flags = flags;
    return manure;
  }


  function tillageInfo(inp) {
    const y = num(inp.soilNoTillYears);
    if (y == null &amp;&amp; inp.soilTillage) {
      const till = inp.soilTillage;
      return {
        years: null,
        cornLT: till === 'lt_notill_6plus',
        cornST: till === 'min_notill_lt6',
        wheatST: till === 'min_notill_lt6',
        wheatLT: till === 'lt_notill_6plus',
        fromLegacy: true
      };
    }
    const years = y == null ? 0 : y;
    return {
      years: years,
      cornLT: years &gt;= 6,
      cornST: years &gt;= 1 &amp;&amp; years &lt;= 5,
      wheatST: years &gt;= 1 &amp;&amp; years &lt;= 4,
      wheatLT: years &gt;= 5,
      fromLegacy: false
    };
  }

  function normCounty(s) {
    return String(s || '').toLowerCase().replace(/[^a-z]/g, '');
  }
  const WHEAT_WEST = 'williams,mckenzie,mountrail,dunn,mercer,oliver,goldenvalley,billings,stark,morton,slope,hettinger,grant,sioux,bowman,adams'.split(',');
  const WHEAT_EAST = 'renville,bottineau,rolette,mchenry,pierce,benson,sheridan,wells,eddy,foster,kidder,stutsman,logan,mcintosh,lamoure,dickey,nelson,grandforks,griggs,steele,traill,barnes,cass,ransom,richland,sargent'.split(',');
  const WHEAT_LANGDON = ['cavalier'];
  const WHEAT_SPLIT = {
    divide: ['west', 'east'], burke: ['west', 'east'], ward: ['west', 'east'],
    mclean: ['west', 'east'], burleigh: ['west', 'east'], emmons: ['west', 'east'],
    towner: ['langdon', 'east'], ramsey: ['langdon', 'east'], walsh: ['langdon', 'east'], pembina: ['langdon', 'east']
  };
  const MN_PPNT_FALL = 'becker,beltrami,bigstone,chippewa,clay,clearwater,cottonwood,douglas,grant,jackson,kandiyohi,kittson,lacquiparle,lakeofthewoods,lincoln,lyon,mahnomen,marshall,murray,nobles,norman,ottertail,pennington,pipestone,polk,pope,redlake,redwood,renville,rock,roseau,stevens,swift,traverse,wilkin,yellowmedicine'.split(',');
  const MN_LIME_AREA2 = 'bigstone,brown,chippewa,clay,cottonwood,douglas,grant,jackson,kandiyohi,kittson,lacquiparle,lincoln,lyon,mahnomen,marshall,martin,murray,nobles,norman,pennington,pipestone,polk,pope,redlake,redwood,renville,rock,roseau,stevens,swift,traverse,watonwan,wilkin,yellowmedicine'.split(',');
  const MN_LIME_SPLIT = ['becker', 'ottertail'];
  const MN_RRV_CORE = 'kittson,marshall,polk,norman,clay,wilkin'.split(',');
  const MN_RRV_UNCERTAIN = 'roseau,pennington,redlake,mahnomen,becker,ottertail,traverse'.split(',');
  const MN_NORTH_I94 = 'beltrami,clearwater,lakeofthewoods,koochiching,itasca,stlouis,cook,lake'.split(',');
  const MN_KNOWN = (function () {
    const o = {};
    MN_PPNT_FALL.concat(MN_LIME_AREA2, MN_LIME_SPLIT, MN_RRV_CORE, MN_RRV_UNCERTAIN, MN_NORTH_I94).forEach(function (c) { o[c] = true; });
    return o;
  })();

  function mnCountyInfo(name) {
    const c = normCounty(name);
    if (!c || !MN_KNOWN[c]) return null;
    return {
      key: c,
      ppntFall: MN_PPNT_FALL.indexOf(c) &gt;= 0,
      lime: MN_LIME_SPLIT.indexOf(c) &gt;= 0 ? 'split' : (MN_LIME_AREA2.indexOf(c) &gt;= 0 ? 'area2' : 'area1'),
      rrv: MN_RRV_CORE.indexOf(c) &gt;= 0 ? 'core' : (MN_RRV_UNCERTAIN.indexOf(c) &gt;= 0 ? 'uncertain' : null),
      northI94: MN_NORTH_I94.indexOf(c) &gt;= 0
    };
  }

  function resolveWheatRegion(inp) {
    const flags = [];
    const explicit = inp.soilRegionND;
    const county = normCounty(inp.soilCountyND);
    const line = inp.soilWheatLine;
    const irrigated = inp.soilIrrigated === 'yes' || inp.soilIrrigated === true || explicit === 'irrigated';
    let regions = [];
    if (explicit === 'west' || explicit === 'east' || explicit === 'langdon') {
      regions = [explicit];
    } else if (explicit === 'central') {
      flags.push('There is no central ND wheat region (SF712 Fig. 1 / F3). Map the field to Western, Eastern or Langdon, or pick a county. The previous auto-map to Eastern is removed.');
    } else if (explicit === 'irrigated') {
      flags.push('“Irrigated” is not a wheat N region. NDSU publishes no irrigated wheat N table (F3). Use the field’s Western, Eastern or Langdon region, or a county.');
    }
    if (!regions.length &amp;&amp; county) {
      if (WHEAT_WEST.indexOf(county) &gt;= 0) regions = ['west'];
      else if (WHEAT_EAST.indexOf(county) &gt;= 0) regions = ['east'];
      else if (WHEAT_LANGDON.indexOf(county) &gt;= 0) regions = ['langdon'];
      else if (WHEAT_SPLIT[county]) {
        const sides = WHEAT_SPLIT[county];
        if (line &amp;&amp; sides.indexOf(line) &gt;= 0) regions = [line];
        else {
          regions = sides.slice();
          flags.push(county + ' is split by the SF712 Fig. 1 line — showing both regions until you pick which side of the line (F3).');
        }
      }
    }
    if (irrigated) {
      flags.push('NDSU publishes no irrigated wheat N table; the dryland regional table is used. Set productivity from the field’s irrigated yield history (often high).');
    }
    if (!regions.length) {
      return { ok: false, regions: [], flags: flags.concat(['Pick Western, Eastern or Langdon (or an ND county) for wheat N. There is no central wheat region, and irrigated fields use their geographic region table (F3).']) };
    }
    return { ok: true, regions: regions, flags: flags };
  }

  function isLangdonSide(inp) {
    const wr = resolveWheatRegion(inp);
    if (!wr.ok) return { all: false, some: false, both: false, flags: wr.flags, regions: [] };
    const some = wr.regions.indexOf('langdon') &gt;= 0;
    const all = some &amp;&amp; wr.regions.length === 1;
    return { all: all, some: some, both: some &amp;&amp; wr.regions.length &gt; 1, flags: wr.flags, regions: wr.regions };
  }


  function ndCornTables(inp) {
    const region = inp.soilRegionND;
    const till = tillageInfo(inp);
    const tex = inp.soilTexture;
    const risk = inp.soilLossRisk;
    const flags = [];
    if (!region) return { tables: [], flags: ['Pick an NDSU N region (SF722 Fig. 1). A county lookup is UNVERIFIED (Sam §12).'], partner: null };
    if (region === 'west') return { tables: ['8-1'], flags: flags, partner: null };
    if (region === 'irrigated') return { tables: ['8-10'], flags: flags, partner: null };
    if (region === 'langdon') {
      if (till.cornLT) {
        flags.push('Approved Nov 27 (item 4, Adam’s pick): printed SF882 Table 8-5. Note: the NDSU calculator subtracts 50 from 8-4.');
        return { tables: ['8-5'], flags: flags, partner: null };
      }
      return { tables: ['8-4'], flags: flags, partner: null };
    }
    if (region === 'central' &amp;&amp; till.cornLT) {
      flags.push('Approved Nov 27 (item 5, Adam’s pick): SF882 Table 8-2 for central long-term no-till. Note: the calculator uses 8-3 minus 50.');
      return { tables: ['8-2'], flags: flags, partner: null };
    }
    if (region === 'east' &amp;&amp; till.cornLT) return { tables: ['8-2'], flags: flags, partner: null };
    if (region === 'central') return { tables: ['8-3'], flags: flags, partner: null };
    if (region === 'east') {
      const highClay = tex === 'high_clay_35';
      if (isBlank(risk)) {
        flags.push('Early N-loss risk is blank — showing both the low-risk and high-risk (150 cap) tables as a range (Sam §0.4).');
        return { tables: highClay ? ['8-6', '8-7'] : ['8-8', '8-9'], flags: flags, partner: highClay ? { '8-7': '8-6' } : { '8-9': '8-8' } };
      }
      if (highClay &amp;&amp; risk === 'low') return { tables: ['8-6'], flags: flags, partner: null };
      if (highClay &amp;&amp; risk === 'high') return { tables: ['8-7'], flags: flags, partner: { '8-7': '8-6' } };
      if (risk === 'low') return { tables: ['8-8'], flags: flags, partner: null };
      return { tables: ['8-9'], flags: flags, partner: { '8-9': '8-8' } };
    }
    return { tables: [], flags: ['Could not select an N table for this region/tillage combination.'], partner: null };
  }

  function ndWheatTable(region, prod) {
    if (region !== 'west' &amp;&amp; region !== 'langdon' &amp;&amp; region !== 'east') {
      return { ok: false, error: 'Wheat N tables are Western, Eastern, or Langdon only (SF712 Fig. 1).' };
    }
    const p = prod === 'low' ? 0 : prod === 'high' ? 2 : 1;
    const map = { langdon: ['25-1', '25-2', '25-3'], east: ['25-4', '25-5', '25-6'], west: ['25-7', '25-8', '25-9'] };
    return { ok: true, tableId: map[region][p], regionUsed: region };
  }

  function olsenPClass(ppm) {
    if (ppm == null) return null;
    if (ppm &lt;= 3) return 'VL'; if (ppm &lt;= 7) return 'L'; if (ppm &lt;= 11) return 'M'; if (ppm &lt;= 15) return 'H'; return 'VH';
  }
  function brayPClass(ppm) {
    if (ppm == null) return null;
    if (ppm &lt;= 5) return 'VL'; if (ppm &lt;= 10) return 'L'; if (ppm &lt;= 15) return 'M'; if (ppm &lt;= 20) return 'H'; return 'VH';
  }
  const ND_P = {
    corn_west:    { VL: 78, L: 52, M: 39, H: 26, VH: 10 },
    corn_east:    { VL: 104, L: 78, M: 52, H: 39, VH: 10 },
    corn_irr:     { VL: 156, L: 104, M: 78, H: 52, VH: 26 },
    silage:       { VL: 90, L: 70, M: 40, H: 20, VH: 0 },
    hrsw:         { VL: 90, L: 60, M: 35, H: 15, VH: 15 },
    winter_wheat: { VL: 75, L: 50, M: 30, H: 15, VH: 15 },
    soybean:      { VL: 52, L: 26, M: 0, H: 0, VH: 0 },
    sugarbeet:    { VL: 80, L: 55, M: 35, H: 10, VH: 0 },
    barley:       { VL: 78, L: 60, M: 52, H: 26, VH: 0 },
    sunflower:    { VL: 0, L: 0, M: 0, H: 0, VH: 0 }
  };
  const COR1 = {
    0.075: { corn: { mrtn: 200, lo: 180, hi: 220 }, soy: { mrtn: 155, lo: 145, hi: 170 } },
    0.100: { corn: { mrtn: 185, lo: 170, hi: 200 }, soy: { mrtn: 150, lo: 135, hi: 160 } },
    0.125: { corn: { mrtn: 175, lo: 160, hi: 190 }, soy: { mrtn: 140, lo: 130, hi: 155 } },
    0.150: { corn: { mrtn: 165, lo: 150, hi: 175 }, soy: { mrtn: 135, lo: 125, hi: 145 } }
  };
  const COR2_CORN = {
    0.05: { mrtn: 235, lo: 210, hi: 255 }, 0.10: { mrtn: 210, lo: 190, hi: 225 },
    0.15: { mrtn: 190, lo: 175, hi: 210 }, 0.20: { mrtn: 180, lo: 165, hi: 190 }
  };
  const COR3 = {
    0.05: { corn: 100, soy: 70 }, 0.10: { corn: 90, soy: 60 },
    0.15: { corn: 80, soy: 50 }, 0.20: { corn: 70, soy: 40 }
  };
  function cor8Credit(ppm024) {
    if (ppm024 == null) return null;
    if (ppm024 &lt;= 6.0) return 0; if (ppm024 &lt;= 9.0) return 35; if (ppm024 &lt;= 12.0) return 65;
    if (ppm024 &lt;= 15.0) return 95; if (ppm024 &lt;= 18.0) return 125; return 155;
  }
  const COR10_P = {
    '151-175': [90, 60, 35, 10, 0], '176-200': [110, 75, 45, 15, 0],
    '201-225': [130, 90, 55, 20, 0], '226-250': [145, 100, 60, 20, 0], '250+': [160, 115, 70, 25, 0]
  };
  const COR11_K = {
    '151-175': [160, 115, 70, 20, 0], '176-200': [185, 135, 80, 25, 0],
    '201-225': [210, 155, 90, 30, 0], '226-250': [235, 165, 100, 35, 0], '250+': [255, 180, 110, 40, 0]
  };
  function mnYieldBand(y) {
    if (y == null) return null;
    if (y &lt;= 175) return '151-175'; if (y &lt;= 200) return '176-200';
    if (y &lt;= 225) return '201-225'; if (y &lt;= 250) return '226-250'; return '250+';
  }
  function classIndex(cls) { return { VL: 0, L: 1, M: 2, H: 3, VH: 4 }[cls]; }

  const K_LOW = {
    2: [90,90,90,90,60,60,0,0,0,0], 3: [90,90,90,90,60,60,60,60,60,0],
    4: [90,90,90,90,90,90,90,90,90,60], 5: [90,90,90,90,90,90,90,90,90,90],
    6: [120,120,120,120,90,90,90,90,90,90], 7: [120,120,120,120,120,120,120,120,120,90],
    8: [120,120,120,120,120,120,120,120,120,120], 9: [120,120,120,120,120,120,120,120,120,120],
    10:[120,120,120,120,120,120,120,120,120,120]
  };
  const K_MID = {
    2: [90,90,60,60,60,0,0,0,0,0], 3: [90,90,90,90,60,60,60,0,0,0],
    4: [90,90,90,90,90,90,90,60,60,0], 5: [90,90,90,90,90,90,90,90,90,60],
    6: [120,120,120,120,90,90,90,90,90,90], 7: [120,120,120,120,120,120,120,120,120,90],
    8: [120,120,120,120,120,120,120,120,120,120], 9: [120,120,120,120,120,120,120,120,120,120],
    10:[120,120,120,120,120,120,120,120,120,120]
  };
  const K_PRICE_COLS = [0.125, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.90, 1.00];

  function siClass(si) {
    if (si === 'unknown' || isBlank(si)) return 'unknown';
    if (si === 'high' || si === 'gt3.5') return 'high';
    if (si === 'low' || si === 'lt3.5' || si === 'lte3.5' || si === '3.5') return 'low';
    const n = num(si);
    if (n != null) return n &gt; 3.5 ? 'high' : 'low';
    return 'unknown';
  }

  function ndCornK(kppm, si, cornPrice, kCost) {
    const flags = [];
    const rowP = nearest([2,3,4,5,6,7,8,9,10], cornPrice);
    const colP = nearest(K_PRICE_COLS, kCost);
    const row = rowP.value, col = colP.value;
    if (row == null || col == null) return { rate: null, range: null, flags: flags.concat(['Need corn price and K₂O cost.']) };
    const ci = K_PRICE_COLS.findIndex(function(c) { return Math.abs(c - col) &lt; 1e-9; });
    const lowVal = K_LOW[row][ci], midVal = K_MID[row][ci];
    function band(high) {
      if (high) {
        if (kppm &lt;= 150) return { band: 'low', rate: lowVal };
        if (kppm &lt;= 199) return { band: 'mid', rate: midVal };
        return { band: 'zero', rate: 0 };
      }
      if (kppm &lt;= 100) return { band: 'low', rate: lowVal };
      if (kppm &lt;= 149) return { band: 'mid', rate: midVal };
      return { band: 'zero', rate: 0 };
    }
    const cls = siClass(si);
    if (cls === 'unknown') {
      const a = band(true), b = band(false);
      const lo = Math.min(a.rate, b.rate), hi = Math.max(a.rate, b.rate);
      flags.push('Smectite:illite class not selected — showing both the 200 ppm (high SI, &gt; 3.5) and 150 ppm (low SI, ≤ 3.5) outcomes. Select a class from SF722 Fig. 2 or field history. A county default is UNVERIFIED (§12).');
      return { rate: null, range: [lo, hi], flags: flags, low: b.rate, high: a.rate };
    }
    if (si === '3.5' || num(si) === 3.5) {
      flags.push('Approved Nov 27 (item 1, Adam’s pick): SI exactly 3.5 counts as low (SF882 “3.5 or less”).');
    }
    const high = cls === 'high';
    const r = band(high);
    return { rate: r.rate, range: null, flags: flags, band: r.band, si: cls };
  }

  function pickP(inp) {
    const state = inp.soilState, ph = num(inp.soilPH);
    const olsen = num(inp.soilOlsenP), bray = num(inp.soilBrayP), method = inp.soilPMethod;
    const flags = [];
    if (state === 'nd') {
      if (olsen == null) return { ok: false, flags: ['NDSU P tables are Olsen; enter Olsen P (Sam §4.1).'] };
      if (method &amp;&amp; method !== 'olsen' &amp;&amp; method !== '') flags.push('ND recommendation uses Olsen P even if the ticket also has another method.');
      return { ok: true, method: 'olsen', ppm: olsen, cls: olsenPClass(olsen), flags: flags };
    }
    if (ph != null &amp;&amp; ph &gt;= 7.4) {
      if (olsen == null) return { ok: false, flags: ['pH ≥ 7.4: Bray is unreliable; enter Olsen P (UMN corn print p.8).'] };
      flags.push('pH ≥ 7.4 — using Olsen (UMN).');
      return { ok: true, method: 'olsen', ppm: olsen, cls: olsenPClass(olsen), flags: flags };
    }
    if (bray != null) return { ok: true, method: 'bray', ppm: bray, cls: brayPClass(bray), flags: flags };
    if (method === 'm3_color' &amp;&amp; num(inp.soilM3P) != null) {
      flags.push('Colorimetric Mehlich-3 is read as Bray (UMN), and only when pH is not &gt; 7.4.');
      return { ok: true, method: 'bray', ppm: num(inp.soilM3P), cls: brayPClass(num(inp.soilM3P)), flags: flags };
    }
    if (method === 'm3_icp' || method === 'h3a') {
      return { ok: false, flags: ['No NDSU/UMN calibration for ' + (method === 'h3a' ? 'H3A' : 'Mehlich-3 ICP') + ' P. The value is shown but no rate is computed (Sam §4.1).'] };
    }
    if (olsen != null) return { ok: true, method: 'olsen', ppm: olsen, cls: olsenPClass(olsen), flags: flags };
    return { ok: false, flags: ['Enter Olsen or Bray P (and the method on the ticket).'] };
  }

  function kMethodGate(inp) {
    const method = inp.soilKMethod || 'nh4oac';
    if (method === 'm3' || method === 'h3a') {
      return { ok: false, flags: ['Only ammonium-acetate K maps to NDSU/UMN tables. M3-K / H3A-K is shown but not used for a rate. UNVERIFIED whether UMN accepts M3-K as equivalent (Sam §12).'] };
    }
    if (num(inp.soilK) == null) return { ok: false, flags: ['Enter ammonium-acetate K (ppm).'] };
    return { ok: true, ppm: num(inp.soilK), flags: [] };
  }

  const LIME_T1 = {
    6.8: [2000, 0, 3000, 2000], 6.7: [2000, 0, 3500, 2000], 6.6: [2000, 0, 4000, 2000],
    6.5: [2500, 0, 4500, 2000], 6.4: [3000, 2000, 5000, 2500], 6.3: [3500, 2000, 5500, 2500],
    6.2: [4000, 2000, 6000, 3000], 6.1: [4500, 2000, 6500, 3000], 6.0: [5000, 2500, 7000, 3500],
    5.9: [5500, 2500, 7500, 3500], 5.8: [6000, 3000, 8000, 4000], 5.7: [6500, 3000, 8500, 4000],
    5.6: [7000, 3500, 9000, 4500]
  };
  const LIME_T2 = { 6.5: [0, 0], 6.4: [2000, 0], 6.3: [2000, 0], 6.2: [3000, 0], 6.1: [3000, 0], 6.0: [3000, 2000] };

  function resolveLimeArea(inp) {
    const flags = [];
    const explicit = inp.soilLimeAreaMN;
    const c = mnCountyInfo(inp.soilCountyMN);
    if (explicit === 'area1' || explicit === 'area2') {
      if (c &amp;&amp; c.lime === 'split' &amp;&amp; !explicit) { /* kept for structure */ }
      if (c &amp;&amp; c.lime === 'split') flags.push(c.key + ' is split by the UMN lime Area 1/2 line (F6). Using the area you selected.');
      return { area: explicit, both: false, flags: flags };
    }
    if (c &amp;&amp; c.lime === 'area2') {
      flags.push(c.key + ' is in UMN lime Area 2 (entire county, Sam F6).');
      return { area: 'area2', both: false, flags: flags };
    }
    if (c &amp;&amp; c.lime === 'split') {
      flags.push(c.key + ' is split by the UMN lime Area 1/2 line (Sam F6). Showing both until you pick Area 1 or Area 2.');
      return { area: null, both: true, flags: flags };
    }
    if (c &amp;&amp; c.lime === 'area1') {
      flags.push(c.key + ' is treated as lime Area 1 (not on the Area 2 entire-county list; F6).');
      return { area: 'area1', both: false, flags: flags };
    }
    flags.push('UMN lime area not selected — showing Area 1 and Area 2 as a range. Pick a county or an area (F6 county lists are now encoded).');
    return { area: null, both: true, flags: flags };
  }

  function limeENPNeeded(inp, cropGroup) {
    const flags = [];
    const ph = num(inp.soilPH), buf = num(inp.soilBufPH);
    const method = inp.soilBufMethod;
    const crop = inp.soilCrop;
    if (ph == null) return { ok: false, flags: ['Enter water pH for lime.'] };
    if (cropGroup === 3) {
      if ((crop === 'potato' || crop === 'grass_sod') &amp;&amp; ph &lt; 4.9) {
        return { ok: true, enp: 2000, flags: ['Group 3 (F5): potato or grass sod below pH 4.9 — 2,000 lb ENP/a.'] };
      }
      return { ok: true, enp: 0, flags: ['Group 3 (F5): no lime, except potato or grass sod below pH 4.9 (2,000 lb ENP/a).'] };
    }
    if (cropGroup === 2 &amp;&amp; ph &gt;= 6.0) {
      return { ok: true, enp: 0, flags: ['Group 2 (F5): target pH 6.0 using Table 1 6.0 columns. Water pH ≥ 6.0 — no lime.'] };
    }
    if (ph &gt;= 6.5) return { ok: true, enp: 0, flags: ['Water pH ≥ 6.5 (Group 1 target) — no lime.'] };
    if (method &amp;&amp; method !== 'sikora' &amp;&amp; method !== '') {
      return { ok: false, flags: ['UMN lime table is for the Sikora buffer only. Buffer method is not Sikora — no rate (Sam §6.2). AGVISE buffer method is UNVERIFIED (§12).'] };
    }
    const la = resolveLimeArea(inp);
    flags.push.apply(flags, la.flags);
    const area = la.area;
    if (ph &lt; 6.0) {
      if (buf == null) return { ok: false, flags: ['Water pH &lt; 6.0 — enter the Sikora buffer index.'] };
      const key = Math.round(buf * 10) / 10;
      if (!LIME_T1[key]) return { ok: false, flags: ['Sikora buffer ' + buf + ' is outside the UMN table (5.6–6.8). Link out; no row (Sam §6.2).'] };
      const row = LIME_T1[key];
      const target65 = cropGroup === 1;
      const i1 = target65 ? 2 : 0, i2 = target65 ? 3 : 1;
      if (la.both || isBlank(area)) {
        const lo = Math.min(row[i1], row[i2]), hi = Math.max(row[i1], row[i2]);
        return { ok: true, enp: null, range: [lo, hi], area1: row[i1], area2: row[i2], flags: flags };
      }
      return { ok: true, enp: area === 'area2' ? row[i2] : row[i1], range: null, flags: flags };
    }
    if (cropGroup !== 1) {
      return { ok: true, enp: 0, flags: flags.concat(['Group 2 (F5): water pH is 6.0–6.5 and the target is 6.0, so Table 2 is not applied — no lime.']) };
    }
    const pKey = Math.round(ph * 10) / 10;
    if (!LIME_T2[pKey]) return { ok: true, enp: 0, flags: flags.concat(['No Table 2 row for this pH.']) };
    const r = LIME_T2[pKey];
    if (la.both || isBlank(area)) {
      return { ok: true, enp: null, range: [Math.min(r[0], r[1]), Math.max(r[0], r[1])], area1: r[0], area2: r[1], flags: flags };
    }
    return { ok: true, enp: area === 'area2' ? r[1] : r[0], flags: flags };
  }

  function genericLimeTons(enpNeeded, cce, fiCoarse, fiMid, fiFine, dm) {
    const FI = 0.2 * (fiCoarse || 0) + 0.6 * (fiMid || 0) + 1.0 * (fiFine || 0);
    const pctENP = (cce || 0) * FI / 100;
    const enpPerTon = 2000 * (pctENP / 100) * ((dm == null ? 100 : dm) / 100);
    if (enpPerTon &lt;= 0) return null;
    return { enpPerTon: enpPerTon, tons: enpNeeded / enpPerTon, FI: FI, pctENP: pctENP };
  }

  // AGVISE interpretation bars as relayed for this build. 57–60 lb/acre on the
  // 0–24" bar is a gap: labeled "between low and medium" and left as an open item.
  // Do not invent a class. These classes never change the fertilizer S rate.
  function agviseSClass06(lb) {
    if (lb == null || isNaN(lb)) return null;
    if (lb &lt;= 6) return { label: 'very low', band: '≤6', open: false };
    if (lb &lt; 7) return { label: 'between very low and low', band: '6–7', open: true };
    if (lb &lt;= 14) return { label: 'low', band: '7–14', open: false };
    if (lb &lt; 15) return { label: 'between low and medium', band: '14–15', open: true };
    if (lb &lt;= 30) return { label: 'medium', band: '15–30', open: false };
    return { label: 'not classified (no class was given above 30)', band: '&gt;30', open: true };
  }
  function agviseSClass024(lb) {
    if (lb == null || isNaN(lb)) return null;
    if (lb &lt;= 25) return { label: 'very low', band: '≤25', open: false };
    if (lb &lt; 26) return { label: 'between very low and low', band: '25–26', open: true };
    if (lb &lt;= 56) return { label: 'low', band: '26–56', open: false };
    if (lb &lt;= 60) return { label: 'between low and medium', band: '57–60', open: true };
    if (lb &lt;= 120) return { label: 'medium', band: '61–120', open: false };
    return { label: 'not classified (no class was given above 120)', band: '&gt;120', open: true };
  }
  function sulfurTestInterp(inp) {
    let s06 = num(inp.soilSO406);
    if (s06 == null) s06 = num(inp.soilSO4);
    const s624 = num(inp.soilSO4624);
    const s024 = (s06 != null &amp;&amp; s624 != null) ? (s06 + s624) : (s06 != null &amp;&amp; s624 == null ? null : null);
    const RATE_NOTE = 'S rate comes from the university crop rules, not this number.';
    return {
      s06: s06,
      s624: s624,
      s024: s024,
      class06: agviseSClass06(s06),
      class024: agviseSClass024(s024),
      note: RATE_NOTE
    };
  }

  function sulfurRate(inp) {

    const flags = [];
    const state = inp.soilState, crop = inp.soilCrop, om = num(inp.soilOM);
    const tex = inp.soilTexture, wet = !!inp.soilWetYear, drain = inp.soilDrainage || 'well';
    const mediumOrCoarser = ['sand', 'loamy_sand', 'sandy_loam', 'loam'].includes(tex);
    const sandy = ['sand', 'loamy_sand', 'sandy_loam'].includes(tex);
    const fine = tex === 'finer' || tex === 'high_clay_35';
    flags.push('S rates come from Adam §2 / §5.3, checked and adopted by Sam §5. The sulfate-S soil test is ignored in ND.');
    if (state === 'nd') {
      flags.push('NDSU: the S soil test is not diagnostic and is not used (SF882 Table 1 note).');
      if (crop === 'corn' || crop === 'silage') {
        if (wet) return { rate: null, range: [10, 20], flags: flags.concat(['Wet-year rule: SF882 10–20 lb S for corn regardless of landscape, texture, or OM.']) };
        if (mediumOrCoarser &amp;&amp; om != null &amp;&amp; om &lt;= 3) return { rate: 10, range: null, flags: flags.concat(['SF722: at least 10 lb S as sulfate or thiosulfate on medium or coarser soils with OM ≤ 3%.']), source: 'SF722 p.11' };
        return { rate: 0, range: null, flags: flags.concat(['Adam’s corn S risk rule is not met (OM &gt; 3 and no wet-year flag). Rate 0, or 10–20 if a wet year is flagged.']) };
      }
      if (crop === 'hrsw' || crop === 'winter_wheat') return { rate: 10, range: null, flags: flags.concat(['SF712 / SF1448: about 10 lb S as AMS, or 20 as gypsum. Not with the seed if ATS.']), alt: '20 as gypsum' };
      if (crop === 'barley') return wet ? { rate: 10, flags: flags.concat(['SF723: 10 lb S when the prior season was wet.']) } : { rate: 0, flags: flags.concat(['Barley S is tied to a wet prior season (SF723). No wet-year flag — 0, or 10 if flagged.']) };
      if (crop === 'soybean') {
        if (om != null &amp;&amp; om &lt; 2 &amp;&amp; sandy &amp;&amp; wet) return { rate: 10, flags: flags };
        return { rate: 0, flags: flags.concat(['SF1164: soybean S only under extreme conditions (OM &lt; 2%, coarse texture, and excess precip).']) };
      }
      if (crop === 'sunflower') return (wet &amp;&amp; mediumOrCoarser) ? { rate: 10, flags: flags } : { rate: 0, flags: flags };
      if (crop === 'sugarbeet') return { rate: null, range: [10, 20], flags: flags.concat(['SF714: 10–20 lb sulfate-S if S is confirmed by tissue. Not auto-applied as a hard value without that confirmation.']) };
      return { rate: null, flags: flags.concat(['No official ND S rate encoded for this crop (Sam/Adam: do not invent one).']) };
    }
    flags.push('UMN: use SO₄-S only on sandy, low-OM soils; otherwise ignore the test (Sam §5 / Adam §2.3).');
    if (crop === 'corn' || crop === 'silage') {
      if (crop === 'silage') flags.push('UNVERIFIED: no separate UMN silage S table; using corn COR-14 and labeling it.');
      if (sandy) {
        const row = (om != null &amp;&amp; om &gt; 4) ? [15, 25] : [25, 25];
        return { rate: row[0] === row[1] ? 25 : null, range: row[0] === row[1] ? null : row, flags: flags.concat(['COR-14 sandy-soil row.']), source: 'UMN COR-14' };
      }
      const omBand = (om == null) ? null : (om &lt;= 2 ? '0-2' : om &lt;= 4 ? '2-4' : '4+');
      if (omBand == null) return { rate: null, range: [0, 25], flags: flags.concat(['OM blank — showing the COR-14 range across OM classes.']), source: 'UMN COR-14' };
      const soy = isSoybeanPrev(inp.soilPrev) || inp.soilPrev === 'small_grain' || inp.soilPrev === 'hrsw' || inp.soilPrev === 'winter_wheat';
      let range;
      if (soy &amp;&amp; drain !== 'poor') range = { '0-2': [10, 25], '2-4': [10, 15], '4+': [0, 0] }[omBand];
      else if (soy &amp;&amp; drain === 'poor') range = { '0-2': [15, 25], '2-4': [10, 15], '4+': [5, 15] }[omBand];
      else range = { '0-2': [15, 25], '2-4': [10, 15], '4+': [5, 15] }[omBand];
      if (range[0] === range[1]) return { rate: range[0], flags: flags, source: 'UMN COR-14' };
      return { rate: null, range: range, flags: flags, source: 'UMN COR-14' };
    }
    if (crop === 'hrsw' || crop === 'winter_wheat') {
      if (sandy) return { rate: null, range: [10, 25], flags: flags.concat(['UMN wheat: 25 broadcast or 10–15 with the drill on sandy soils.']), source: 'UMN wheat 2024' };
      if (fine) return { rate: 0, flags: flags.concat(['UMN: no S needed on fine-textured soils for wheat yield or protein.']) };
      if (om != null &amp;&amp; om &lt; 3) return { rate: null, range: [10, 15], flags: flags.concat(['Medium texture, OM &lt; 3%: 10–15 lb S on a trial basis.']) };
      return { rate: 0, flags: flags };
    }
    if (crop === 'soybean') return { rate: 0, flags: flags.concat(['UMN soybean: S only under narrow conditions. Default 0.']) };
    if (crop === 'sugarbeet') {
      if (sandy &amp;&amp; om != null &amp;&amp; om &lt;= 3) return { rate: null, range: [10, 25], flags: flags.concat(['UMN: 10–25 lb sulfate-S on a trial basis if a deficiency is suspected.']) };
      return { rate: 0, flags: flags };
    }
    if (crop === 'barley') return sandy ? { rate: null, range: [10, 25], flags: flags } : { rate: 0, flags: flags };
    return { rate: null, flags: flags.concat(['No UMN S row encoded for this crop, or link out.']) };
  }

  const EC_ROWS = {
    barley: [2, 3, 4.5, 6, 12], corn: [1, 2, 3, 4, 5.5], silage: [1, 2, 3, 4, 5.5],
    soybean: [0.6, 1, 1.75, 2.3, 4], sugarbeet: [3, 4, 6, 8, 12], sunflower: [0.75, 1, 2.2, 5, 10],
    hrsw: [1, 2, 3.5, 5.5, 11], winter_wheat: [1, 2, 3.5, 5.5, 11],
    edible_bean: [0.5, 0.8, 1.3, 1.7, 3], field_pea: [0.3, 1, 1.8, 3.75, 7]
  };
  function ecFlag(inp) {
    let ec = num(inp.soilEC);
    if (ec == null) return { flag: null, notes: [] };
    if (inp.soilECMethod === 'sat_paste') ec = 0.45 * ec;
    const row = EC_ROWS[inp.soilCrop] || EC_ROWS.hrsw;
    const thr = row[0], l10 = row[1], l25 = row[2], l50 = row[3], l100 = row[4];
    let msg = null;
    if (ec &lt; thr) msg = null;
    else if (ec &lt; l10) msg = 'above salt threshold — yield loss beginning (&lt; 10%)';
    else if (ec &lt; l25) msg = '10–25% yield loss expected';
    else if (ec &lt; l50) msg = '25–50% yield loss';
    else if (ec &lt; l100) msg = '50–100% yield loss — consider a more tolerant crop';
    else msg = 'crop failure expected';
    return { flag: msg, ec11: ec, threshold: thr, notes: ['EC flags from NDSU SF1087 Table 1 (1:1, dS/m).'] };
  }
  function cropGroupMN(crop) {
    if (crop === 'alfalfa' || crop === 'legume_forage' || crop === 'alsike_clover' || crop === 'apple' || crop === 'asparagus') return 1;
    if (crop === 'potato' || crop === 'grass_sod' || crop === 'blueberry' || crop === 'wild_rice') return 3;
    return 2; /* includes red clover and birdsfoot trefoil (F5) */
  }
  function deepAdj(n2448) { return n2448 == null ? 0 : 0.8 * Math.max(0, n2448 - 30); }

  function yearLabels(inp) {
    const notes = [];
    if (inp.soilCropYear) notes.push('Recommendations are for crop year ' + inp.soilCropYear + ' (harvest year of the crop being fertilized).');
    if (inp.soilAppDate) {
      const m = String(inp.soilAppDate).match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        const y = +m[1], mo = +m[2];
        const fy = (mo &gt;= 2) ? y + 1 : y;
        notes.push('A ' + inp.soilAppDate + ' application falls in DFC FY' + fy + ' (FY ends Jan 31 and is named by its end year) (Sam §0.8).');
      }
    }
    return notes;
  }

  function ndCornN(inp, nit, manure) {
    const flags = [];
    const links = [{ label: 'NDSU N calculator', href: LINKS.ndsu }];
    if (nit.missing24) return { ok: false, flags: flags.concat(nit.notes, ['2-ft nitrate missing — no N rate (SF990 p.2; Sam §1.3).']), links: links };
    const prices = resolveNPrices(inp);
    if (!prices.ok) return attachPriceLabel({ ok: true, n: null, flags: flags.concat([prices.label]), links: links }, prices);
    const sel = ndCornTables(inp);
    flags.push.apply(flags, sel.flags);
    if (!sel.tables.length) return { ok: false, flags: flags, links: links };
    const prev = ndPrevCredit(inp.soilPrev);
    if (prev.note) flags.push(prev.note);
    const results = [];
    const cellNotes = [];
    for (let i = 0; i &lt; sel.tables.length; i++) {
      const tid = sel.tables[i];
      let useTid = tid;
      if (sel.partner &amp;&amp; sel.partner[tid] &amp;&amp; inp.soilSidedress) useTid = sel.partner[tid];
      const lu = lookupNTable(useTid, prices.cropPrice, prices.nCost);
      if (!lu.ok) { flags.push(lu.error); continue; }
      cellNotes.push.apply(cellNotes, lu.notes);
      let base = lu.base;
      if ((tid === '8-7' || tid === '8-9' || useTid === '8-7' || useTid === '8-9') &amp;&amp; !inp.soilSidedress) base = Math.min(base, 150);
      const credit = prev.credit != null ? prev.credit : 0;
      const n = Math.max(0, Math.round(base - nit.n024 - credit - deepAdj(nit.n2448) - (manure.n || 0)));
      results.push({ table: useTid, title: lu.title, base: base, n: n, lookup: lu });
    }
    const tillC = tillageInfo(inp);
    const om = num(inp.soilOM);
    let calcAdj = 0;
    const calcBits = [];
    if (tillC.cornST) { calcAdj += 20; calcBits.push('+20 short-term no-till'); }
    if (om != null &amp;&amp; om &gt;= 6.0) {
      const cred = om &gt;= 7.0 ? 100 : 50;
      calcAdj -= cred;
      calcBits.push('−' + cred + ' lb OM credit');
    }
    const ns = results.map(function(r) { return r.n; });
    const lo = Math.min.apply(null, ns), hi = Math.max.apply(null, ns);
    const out = { ok: true, n: lo === hi ? lo : null, range: lo === hi ? null : [lo, hi], details: results, flags: flags.concat(cellNotes, nit.notes), links: links, prev: prev };
    if (calcBits.length) {
      const mid = out.n != null ? out.n : Math.round((lo + hi) / 2);
      out.calcAlt = { n: Math.max(0, mid + calcAdj), adj: calcAdj, label: 'NDSU online calculator, not in SF722', detail: calcBits.join(', ') };
      flags.push('Approved Nov 27 (item 2, Adam’s pick): primary N is the SF722/SF882 publication number (no corn OM credit, no short-term no-till +20). Note: NDSU online calculator, not in SF722, would be ' + out.calcAlt.n + ' lb N (' + out.calcAlt.detail + ').');
      out.flags = flags.concat(cellNotes, nit.notes);
    }
    if (prev.range &amp;&amp; results[0]) {
      const extra = prev.range.map(function(c) { return Math.max(0, Math.round(results[0].base - nit.n024 - c - deepAdj(nit.n2448) - (manure.n || 0))); });
      out.n = null;
      out.range = [Math.min(lo, extra[0], extra[1]), Math.max(hi, extra[0], extra[1])];
    }
    return attachPriceLabel(out, prices);
  }

  function ndSilageN(inp, nit, manure) {
    const links = [{ label: 'NDSU N calculator', href: LINKS.ndsu }];
    if (nit.missing24) return { ok: false, flags: ['2-ft nitrate missing — no N rate.'], links: links };
    const prev = ndPrevCredit(inp.soilPrev);
    const nt = tillageInfo(inp).cornLT ? 50 : 0;
    const credit = prev.credit != null ? prev.credit : 0;
    const n = Math.max(0, Math.round(180 - nit.n024 - credit - nt - (manure.n || 0)));
    return { ok: true, n: n, flags: ['Approved Nov 27 (item 10, Adam’s pick): SF882 Table 7 — 180 lb total available N for silage.'].concat(prev.note ? [prev.note] : []), links: links, prev: prev };
  }

  function resolveMnNArea(inp) {
    const flags = [];
    const explicit = inp.soilAreaMN;
    const c = mnCountyInfo(inp.soilCountyMN);
    if (c &amp;&amp; c.northI94 &amp;&amp; !(c.rrv)) {
      flags.push(c.key + ' is north of I-94 and outside the RRV core list. UMN MRTN trials are south of I-94 — treat the rate as off-trial (F6).');
    }
    const rrvHit = (explicit === 'rrv_use_ndsu') || (c &amp;&amp; c.rrv &amp;&amp; (explicit === '' || explicit == null || explicit === 'rrv_use_ndsu'));
    if (!inp._skipRrvBoth &amp;&amp; (explicit === 'rrv_use_ndsu' || (c &amp;&amp; c.rrv &amp;&amp; (isBlank(explicit) || explicit === 'rrv_use_ndsu')))) {
      const kind = (c &amp;&amp; c.rrv) ? c.rrv : 'selected';
      flags.push('Approved Nov 27 (item 23): UMN Crop News (Sept 26, 2025) points Red River Valley growers to NDSU but gives no county list. Showing both UMN COR-1 and NDSU; no auto-route. This county is flagged as RRV ' + kind + '.');
      return { showBoth: true, flags: flags };
    }
    let area = explicit;
    if ((isBlank(area) || area === 'other_mn') &amp;&amp; c &amp;&amp; c.ppntFall &amp;&amp; area !== 'ppnt_spring_sc_se_ec') {
      if (isBlank(explicit)) {
        area = 'ppnt_fall_west';
        flags.push(c.key + ' is on the UMN 36-county fall-PPNT list (Fig. COR-1 maroon; F6). Applying the west fall PPNT subtraction.');
      } else {
        flags.push(c.key + ' is on the UMN 36-county fall-PPNT list, but the area you picked is being kept.');
      }
    }
    return { showBoth: false, area: area, flags: flags };
  }

  function mnCornN(inp, nit, manure) {
    const links = [{ label: 'UMN corn N rate calculator', href: LINKS.umn_corn }];
    const flags = [];
    const areaInfo = resolveMnNArea(inp);
    flags.push.apply(flags, areaInfo.flags);
    if (areaInfo.showBoth) {
      const umnInp = Object.assign({}, inp, { _skipRrvBoth: true, soilAreaMN: (inp.soilAreaMN === 'rrv_use_ndsu' || isBlank(inp.soilAreaMN)) ? (mnCountyInfo(inp.soilCountyMN) &amp;&amp; mnCountyInfo(inp.soilCountyMN).ppntFall ? 'ppnt_fall_west' : 'other_mn') : inp.soilAreaMN });
      const umn = mnCornN(umnInp, nit, manure);
      const ndInp = Object.assign({}, inp, { soilState: 'nd', soilRegionND: inp.soilRegionND || 'east' });
      const nd = ndCornN(ndInp, nit, manure);
      const ns = [];
      if (umn &amp;&amp; umn.ok &amp;&amp; umn.n != null) ns.push(umn.n);
      if (umn &amp;&amp; umn.ok &amp;&amp; umn.range) { ns.push(umn.range[0]); ns.push(umn.range[1]); }
      if (nd &amp;&amp; nd.ok &amp;&amp; nd.n != null) ns.push(nd.n);
      if (nd &amp;&amp; nd.ok &amp;&amp; nd.range) { ns.push(nd.range[0]); ns.push(nd.range[1]); }
      const outFlags = flags.concat(umn &amp;&amp; umn.flags ? umn.flags : [], nd &amp;&amp; nd.flags ? nd.flags : []);
      const outLinks = links.concat((umn &amp;&amp; umn.links) || [], (nd &amp;&amp; nd.links) || []);
      if (!ns.length) {
        return { ok: false, flags: outFlags.concat(['Could not compute both the UMN and NDSU RRV results. Check nitrate and other required inputs.']), links: outLinks, umn: umn, ndsu: nd };
      }
      const lo = Math.min.apply(null, ns), hi = Math.max.apply(null, ns);
      return { ok: true, n: (lo === hi ? lo : null), range: (lo === hi ? null : [lo, hi]), flags: outFlags, links: outLinks, umn: umn, ndsu: nd, table: 'UMN + NDSU (item 23)' };
    }
    if (areaInfo.area &amp;&amp; areaInfo.area !== inp.soilAreaMN) inp = Object.assign({}, inp, { soilAreaMN: areaInfo.area });

    const prices = resolveNPrices(inp);
    if (!prices.ok) return attachPriceLabel({ ok: true, n: null, flags: flags.concat([prices.label]), links: links }, prices);
    const ratio = prices.ratio;
    const tex = inp.soilTexture, om = num(inp.soilOM);
    let table = 'COR-1';
    const sandy = ['sand', 'loamy_sand'].includes(tex);
    if (inp.soilIrrigated &amp;&amp; sandy) table = 'COR-2';
    else if (tex === 'loamy_sand' &amp;&amp; om != null &amp;&amp; om &lt; 3 &amp;&amp; !inp.soilIrrigated) table = 'COR-3';
    let mrtn, lo, hi, rowUsed, soyCross = null;
    if (table === 'COR-1') {
      const pick = nearest([0.075, 0.100, 0.125, 0.150], ratio);
      rowUsed = pick.value;
      const rot = isSoybeanPrev(inp.soilPrev) ? 'soy' : 'corn';
      if (pick.tie) {
        const steps = [0.075, 0.100, 0.125, 0.150];
        const i = steps.indexOf(pick.value);
        const other = steps[i + 1];
        const recA = COR1[rowUsed][rot], recB = other != null ? COR1[other][rot] : null;
        flags.push('Approved Nov 27 (item 14, Adam’s pick): ratio fell halfway between COR-1 rows. Headline is the higher N rate (ratio ' + rowUsed + ': ' + recA.mrtn + ' lb).' + (recB ? ' The other row (ratio ' + other + ') is ' + recB.mrtn + ' lb.' : ''));
      }
      const rec = COR1[rowUsed][rot];
      mrtn = rec.mrtn; lo = rec.lo; hi = rec.hi;
      if (isSoybeanPrev(inp.soilPrev)) soyCross = COR1[rowUsed].soy;
    } else if (table === 'COR-2') {
      const pick = nearest([0.05, 0.10, 0.15, 0.20], ratio);
      rowUsed = pick.value;
      const rec = COR2_CORN[rowUsed];
      mrtn = rec.mrtn; lo = rec.lo; hi = rec.hi;
      if (isSoybeanPrev(inp.soilPrev)) { mrtn -= 30; lo -= 30; hi -= 30; }
    } else {
      const pick = nearest([0.05, 0.10, 0.15, 0.20], ratio);
      rowUsed = pick.value;
      const rot = isSoybeanPrev(inp.soilPrev) ? 'soy' : 'corn';
      mrtn = COR3[rowUsed][rot]; lo = mrtn; hi = mrtn;
    }
    let g = mrtn, accLo = lo, accHi = hi;
    if (inp.soilAreaMN === 'ppnt_fall_west') {
      if (nit.missing24) return { ok: false, flags: flags.concat(['West fall PPNT needs 0–24" nitrate.']), links: links };
      const cacRec = table === 'COR-1' ? COR1[rowUsed].corn : { mrtn: mrtn, lo: lo, hi: hi };
      g = cacRec.mrtn - 0.60 * nit.n024;
      accLo = cacRec.lo - 0.60 * nit.n024;
      accHi = cacRec.hi - 0.60 * nit.n024;
      flags.push('West fall PPNT uses the printed corn-after-corn MRTN minus 0.60 × STN (UMN corn print p.5). The 36-county maroon list is encoded (F6); Becker and Otter Tail remain on that list.');
      if (soyCross) flags.push('Note: soybean–corn MRTN cross-check is ' + soyCross.mrtn + ' lb N/a (acceptable ' + soyCross.lo + '–' + soyCross.hi + '). West PPNT after soybean is not a numbered sheet row.');
    } else if (inp.soilAreaMN === 'ppnt_spring_sc_se_ec') {
      if (String(inp.soilPrev || '').indexOf('alfalfa') === 0) flags.push('Do not use the spring PPNT after alfalfa (UMN). Using MRTN only.');
      else {
        const ppm = num(inp.soilPPNTppm);
        if (ppm == null) {
          flags.push('Approved Nov 27 (item 15, Adam’s pick): spring PPNT credit needs a 0–24" ppm entry (COR-8). A lb/acre estimate is not a UMN method.');
        } else {
          const c = cor8Credit(ppm);
          if (c == null) flags.push('Spring PPNT credit not applied — need a 0–24" ppm entry.');
          else g = mrtn - c;
        }
      }
    } else if (!inp.soilAreaMN) {
      flags.push('MN area not selected — no soil-nitrate subtraction (UMN default outside the PPNT zones). If this field is in the west PPNT or RRV area, pick that area.');
    }
    if (inp.soilPrev === 'edible_bean') { g -= 20; accLo -= 20; accHi -= 20; }
    if (inp.soilPrev === 'field_pea') { g -= 20; accLo -= 20; accHi -= 20; }
    if (inp.soilPrev === 'mn_group1_forage') { g -= 75; accLo -= 75; accHi -= 75; }
    if (inp.soilPrev === 'red_clover_2yr') { g -= 35; accLo -= 35; accHi -= 35; }
    const manN = manure.n || 0;
    g = g - manN; accLo -= manN; accHi -= manN;
    const n = Math.max(0, Math.round(g));
    const acceptable = [Math.max(0, Math.round(accLo)), Math.max(0, Math.round(accHi))];
    return attachPriceLabel({ ok: true, n: n, range: null, acceptable: acceptable, mrtn: mrtn, table: table, ratio: ratio, rowUsed: rowUsed, soyCross: soyCross, flags: flags, links: links }, prices);
  }

  function ndWheatNOneRegion(inp, nit, manure, region, extraFlags) {
    const links = [{ label: 'NDSU N calculator', href: LINKS.ndsu }];
    const flags = (extraFlags || []).slice();
    const tw = ndWheatTable(region, inp.soilWheatProd);
    if (!tw.ok) return { ok: false, flags: flags.concat([tw.error]), links: links };
    const prices = resolveNPrices(Object.assign({}, inp, { soilCrop: inp.soilCrop || 'hrsw' }));
    const lu = lookupNTable(tw.tableId, prices.cropPrice, prices.nCost);
    if (!lu.ok) return { ok: false, flags: flags.concat([lu.error]), links: links };
    flags.push.apply(flags, lu.notes);
    let base = lu.base;
    const tillW = tillageInfo(inp);
    if (tillW.wheatST) { base += 20; flags.push('No-till 1–4 years: +20 lb N (SF882 p.19). HRSW uses a 5-year break; corn and winter wheat use 6, from the same soilNoTillYears input.'); }
    if (tillW.wheatLT) {
      base -= 50;
      flags.push('Approved Nov 27 (item 7, Adam’s pick): HRSW no-till 5+ years, −50 lb N (SF882 p.19).' + (region === 'langdon' ? ' Note: the NDSU calculator uses −30 for Langdon.' : ''));
    }
    const om = num(inp.soilOM);
    if (om != null &amp;&amp; om &gt; 5.9) {
      const steps = Math.floor(om - 5);
      base -= 50 * steps;
      flags.push('Approved Nov 27 (item 6, Adam’s pick): OM credit −' + (50 * steps) + ' lb (SF882 p.19, each full percent above 5%; publication is uncapped).');
    }
    const prev = ndPrevCredit(inp.soilPrev);
    const credit = prev.credit != null ? prev.credit : 0;
    if (prev.note) flags.push(prev.note);
    const n = Math.max(0, Math.round(base - nit.n024 - credit - deepAdj(nit.n2448) - (manure.n || 0)));
    const out = {
      ok: true, n: n, range: [Math.max(0, n - 30), n + 30], base: base, table: tw.tableId, lookup: lu,
      flags: flags.concat(nit.notes, ['±30 lb adjustment range (SF712 p.3): subtract for a high-protein variety or lodging history; add for a low-protein variety, expected denitrification or poor application, or +30 per extra 2,000 lb/a straw.']),
      links: links, prev: prev,
      adjReasons: ['high-protein variety / lodging: −30', 'low-protein variety / denitrification / heavy straw: +30']
    };
    if (prev.range) {
      const a = Math.max(0, Math.round(base - nit.n024 - prev.range[0] - deepAdj(nit.n2448) - (manure.n || 0)));
      const b = Math.max(0, Math.round(base - nit.n024 - prev.range[1] - deepAdj(nit.n2448) - (manure.n || 0)));
      out.n = null;
      out.range = [Math.max(0, Math.min(a, b) - 30), Math.max(a, b) + 30];
    }
    return attachPriceLabel(out, prices);
  }

  function ndWheatN(inp, nit, manure) {
    const links = [{ label: 'NDSU N calculator', href: LINKS.ndsu }];
    if (nit.missing24) return { ok: false, flags: ['2-ft nitrate missing — no N rate.'], links: links };
    const prices = resolveNPrices(inp);
    if (!prices.ok) return attachPriceLabel({ ok: true, n: null, flags: [prices.label], links: links }, prices);
    if (!inp.soilWheatProd) return { ok: false, flags: ['Pick a wheat productivity class (not a yield goal).'], links: links };
    const wr = resolveWheatRegion(inp);
    if (!wr.ok) return { ok: false, flags: wr.flags, links: links };
    const parts = wr.regions.map(function (r) { return ndWheatNOneRegion(inp, nit, manure, r, wr.flags); });
    const bad = parts.filter(function (r) { return !r.ok; });
    if (bad.length) return bad[0];
    if (parts.length === 1) return parts[0];
    let lo = Infinity, hi = -Infinity;
    parts.forEach(function (r) {
      const a = (r.range ? r.range[0] : r.n);
      const b = (r.range ? r.range[1] : r.n);
      if (a != null &amp;&amp; a &lt; lo) lo = a;
      if (b != null &amp;&amp; b &gt; hi) hi = b;
    });
    return attachPriceLabel({
      ok: true, n: (lo === hi ? lo : null), range: [lo, hi],
      flags: wr.flags.concat(['Split wheat region — showing both N results (F3).']),
      links: links, parts: parts
    }, prices);
  }

  function simpleNDN(inp, nit, manure, total, flagsExtra) {
    const links = [{ label: 'NDSU N calculator', href: LINKS.ndsu }];
    if (nit.missing24) return { ok: false, flags: ['2-ft nitrate missing — no N rate.'], links: links };
    const prev = ndPrevCredit(inp.soilPrev);
    const credit = prev.credit != null ? prev.credit : 0;
    const n = Math.max(0, Math.round(total - nit.n024 - credit - deepAdj(nit.n2448) - (manure.n || 0)));
    return { ok: true, n: n, flags: (flagsExtra || []).concat(prev.note ? [prev.note] : [], nit.notes), links: links, prev: prev };
  }

  function computeN(inp, nit, manure) {
    const crop = inp.soilCrop, state = inp.soilState;
    if (crop === 'soybean' &amp;&amp; state === 'nd') return { ok: true, n: 0, flags: ['ND soybean fertilizer N is 0 (SF882 Table 22).'], links: [{ label: 'NDSU N calculator', href: LINKS.ndsu }] };
    if (crop === 'soybean' &amp;&amp; state === 'mn') {
      const flags = ['UMN soybean fertilizer N is 0 by default.'];
      if (nit.n024 != null &amp;&amp; nit.n024 &lt; 75) flags.push('RRV exception (not auto-applied): 50–75 lb N may help where nodulation is poor and 0–24" NO₃-N &lt; 75 lb/a, and the field is not IDC-prone.');
      return { ok: true, n: 0, flags: flags, links: [{ label: 'UMN corn N calculator (for rotations)', href: LINKS.umn_corn }] };
    }
    if (crop === 'sunflower') return { ok: false, flags: ['Sunflower N is not encoded in v1. Use the NDSU calculator.'], links: [{ label: 'NDSU N calculator', href: LINKS.ndsu }] };
    if (state === 'nd' &amp;&amp; crop === 'corn') return ndCornN(inp, nit, manure);
    if (state === 'nd' &amp;&amp; crop === 'silage') return ndSilageN(inp, nit, manure);
    if (state === 'mn' &amp;&amp; (crop === 'corn' || crop === 'silage')) {
      const r = mnCornN(inp, nit, manure);
      if (crop === 'silage') r.flags = ['Approved Nov 27 (item 11, Adam’s pick): no UMN silage N table — using the grain MRTN, labeled “no UMN silage table.” P/K are removal-based when a silage yield is entered.'].concat(r.flags || []);
      return r;
    }
    if (state === 'nd' &amp;&amp; crop === 'hrsw') return ndWheatN(inp, nit, manure);
    if (state === 'nd' &amp;&amp; crop === 'winter_wheat') {
      const prod = inp.soilWheatProd;
      const total = prod === 'low' ? 100 : prod === 'high' ? 200 : prod === 'medium' ? 150 : null;
      if (total == null) return { ok: false, flags: ['Pick a winter wheat productivity class (&lt;40 / 40–60 / &gt;60 bu).'], links: [{ label: 'NDSU N calculator', href: LINKS.ndsu }] };
      const flags = ['SF882 p.23: winter wheat total N 100 / 150 / 200 by productivity (&lt;40 / 40–60 / &gt;60 bu). Approved Nov 27 (item 24): winter wheat uses SF882. SF1448 uses 40–70 / &gt;70 where they differ; that difference is noted only.'];
      const tillWW = tillageInfo(inp);
      const years = tillWW.years == null ? (tillWW.cornLT ? 6 : 0) : tillWW.years;
      let tillAdj = 0;
      if (years &gt;= 6) { tillAdj = -50; flags.push('Winter wheat long-term no-till is 6+ years, −50 lb N (F2 / SF1448). No +20 for 1–5 years.'); }
      else if (years &gt;= 1 &amp;&amp; years &lt;= 5) flags.push('Winter wheat has no short-term no-till +20 (F2). 1–5 years stays at the conventional total.');
      const lg = isLangdonSide(inp);
      flags.push.apply(flags, lg.flags);
      const totals = [];
      const regions = lg.regions.length ? lg.regions : [null];
      regions.forEach(function (r) {
        let tt = total + tillAdj;
        if (r === 'langdon') tt -= 40;
        totals.push(tt);
      });
      if (lg.all) flags.push('Langdon −40.');
      else if (lg.both) flags.push('Split county includes Langdon — showing both totals (Langdon −40 on one side).');
      const uniq = totals.filter(function (v, i, a) { return a.indexOf(v) === i; });
      if (uniq.length === 1) return simpleNDN(inp, nit, manure, uniq[0], flags);
      const a = simpleNDN(inp, nit, manure, uniq[0], flags);
      const b = simpleNDN(inp, nit, manure, uniq[1], flags);
      if (!a.ok) return a;
      if (!b.ok) return b;
      const lo = Math.min(a.n, b.n), hi = Math.max(a.n, b.n);
      return { ok: true, n: null, range: [lo, hi], flags: a.flags, links: a.links, prev: a.prev };
    }
    if (state === 'nd' &amp;&amp; crop === 'sugarbeet') {
      const four = num(inp.soilN2448) != null;
      const r = simpleNDN(inp, nit, manure, four ? 130 : 100, [four ? 'Sugarbeet 4-ft total N 130 (SF882 Table 23).' : 'Sugarbeet 2-ft total N 100 (SF882 Table 23). Enter 24–48" nitrate to use the 4-ft column.']);
      if (nit.n06 != null &amp;&amp; nit.n06 &lt; 65) {
        const bump = 65 - nit.n06;
        r.flags.push('0–6" N is below 65 lb/a: apply enough to reach 65 in the 0–6" layer regardless of deeper N (SF990 p.3). That surface need is ' + bump + ' lb/a.');
        r.surfaceFloor = bump;
      }
      return r;
    }
    if (state === 'nd' &amp;&amp; crop === 'barley') {
      const tillB = tillageInfo(inp);
      const years = tillB.years == null ? (tillB.cornLT ? 6 : (tillB.cornST ? 3 : 0)) : tillB.years;
      const flags = ['Malting barley: use the NDSU calculator (SF723). Barley Cl stays 30 lb / 10–20 (SF723; Cole D2).'];
      let conv = 150;
      if (years &gt;= 6) { conv = 120; flags.push('Feed barley long-term no-till (6+ years): 120 lb total N (SF723 p.3; F1).'); }
      else if (years &gt;= 1 &amp;&amp; years &lt;= 5) { conv = 170; flags.push('Feed barley 1–5 years no-till (transitioning): 150 + 20 = 170 lb total N (SF723 p.3; F1).'); }
      else flags.push('Feed barley conventional: 150 lb total N (SF723 p.3; F1).');
      const lg = isLangdonSide(inp);
      flags.push.apply(flags, lg.flags);
      const totals = [];
      const regions = lg.regions.length ? lg.regions : [null];
      regions.forEach(function (r) {
        let tt = conv;
        if (r === 'langdon') tt -= 30;
        totals.push(tt);
      });
      if (lg.all) flags.push('Langdon −30, including under no-till (F1). Langdon 6+ total N is 90; Langdon 1–5 years is 140 (150+20−30).');
      else if (lg.both) flags.push('Split county includes Langdon — showing both totals (Langdon −30 on one side).');
      const uniq = totals.filter(function (v, i, a) { return a.indexOf(v) === i; });
      if (uniq.length === 1) return simpleNDN(inp, nit, manure, uniq[0], flags);
      const a = simpleNDN(inp, nit, manure, uniq[0], flags);
      const b = simpleNDN(inp, nit, manure, uniq[1], flags);
      if (!a.ok) return a;
      if (!b.ok) return b;
      const lo = Math.min(a.n, b.n), hi = Math.max(a.n, b.n);
      return { ok: true, n: null, range: [lo, hi], flags: a.flags, links: a.links, prev: a.prev };
    }
    if (state === 'mn' &amp;&amp; crop === 'hrsw') {
      const yg = num(inp.soilYieldExp);
      const href = 'https://extension.umn.edu/agriculture/crop-production/nutrient-management-for-minnesota-crops/fertilizing-wheat-in-minnesota';
      if (yg == null) return { ok: false, flags: ['UMN western-MN wheat N uses N = 2.5 × expected yield − STN(0–24") − previous-crop credit. Enter expected yield. Elsewhere, link out; not encoded in v1.'], links: [{ label: 'UMN wheat page', href: href }] };
      if (nit.missing24) return { ok: false, flags: ['Western MN wheat N needs 0–24" nitrate.'], links: [{ label: 'UMN wheat page', href: href }] };
      const prev = mnWheatCredit(inp.soilPrev);
      const n = Math.max(0, Math.round(2.5 * yg - nit.n024 - (prev.credit != null ? prev.credit : 0)));
      return { ok: true, n: n, flags: ['UMN western MN with a nitrate test (printed yield-goal formula).'].concat(prev.note ? [prev.note] : []), links: [{ label: 'UMN wheat page', href: href }] };
    }
    if (state === 'mn' &amp;&amp; crop === 'sugarbeet') {
      return { ok: true, n: null, range: [100, 130], flags: ['Follow the processor guideline. American Crystal / Minn-Dak: 130 lb (4-ft) or 100 lb (2-ft) total. SMBSC: 110–150 (4-ft) or 80–120 (2-ft). Don’t use the soil N test after alfalfa or manure. Showing the ACSC/Minn-Dak 100–130 total-N window, not a single invented rate.'], links: [{ label: 'UMN sugarbeet page', href: 'https://extension.umn.edu/agriculture/crop-production/nutrient-management-for-minnesota-crops/sugarbeet-fertilizer-guidelines' }] };
    }
    return { ok: false, flags: ['No N engine for this state/crop combination in v1.'] };
  }

  function computeP(inp, pPick) {
    const flags = (pPick.flags || []).slice();
    const crop = inp.soilCrop, state = inp.soilState;
    if (!pPick.ok) return { ok: false, flags: flags };
    if (state === 'nd') {
      if (crop === 'sunflower') return { ok: true, p: 0, flags: flags.concat(['SF882 p.19: no P for sunflower.']) };
      let key = 'corn_east';
      if (crop === 'corn') {
        if (inp.soilRegionND === 'west') key = 'corn_west';
        else if (inp.soilRegionND === 'irrigated' || inp.soilIrrigated) key = 'corn_irr';
        else key = 'corn_east';
        if (inp.soilRegionND === 'central') flags.push('Central ND uses the East River P table (east of the Missouri; Sam case 1 / SF882).');
      } else if (crop === 'silage') key = 'silage';
      else if (crop === 'hrsw') key = 'hrsw';
      else if (crop === 'winter_wheat') key = 'winter_wheat';
      else if (crop === 'soybean') key = 'soybean';
      else if (crop === 'sugarbeet') key = 'sugarbeet';
      else if (crop === 'barley') key = 'barley';
      else return { ok: false, flags: flags.concat(['No ND P table for this crop.']) };
      const p = ND_P[key][pPick.cls];
      if ((crop === 'hrsw' || crop === 'winter_wheat') &amp;&amp; (pPick.cls === 'H' || pPick.cls === 'VH')) {
        flags.push('Wheat H/VH 15 lb is a starter band; if no starter is banded the rate is 0 (SF882 p.23). Primary value assumes a starter band is used.');
      }
      if (crop === 'winter_wheat' &amp;&amp; pPick.cls === 'H') {
        flags.push('Approved Nov 27 (item 24): SF882 H-class P is 15 lb (the approved rate). SF1448 prints 25 lb; that difference is noted only.');
      }
      return { ok: true, p: p, cls: pPick.cls, method: pPick.method, ppm: pPick.ppm, flags: flags, source: 'SF882' };
    }
    const y = num(inp.soilYieldExp);
    if (crop === 'sugarbeet') return { ok: false, flags: flags.concat(['MN sugarbeet P/K: link out to the UMN sugarbeet page. Not encoded in v1.']) };
    if (crop === 'silage') {
      const tons = num(inp.soilYieldExp);
      if (tons == null) return { ok: false, flags: flags.concat(['Approved Nov 27 (item 11): MN silage P/K is removal-based. Enter expected silage yield (tons/a, as-fed).']) };
      return { ok: true, p: Math.max(0, Math.round(3.1 * tons)), flags: flags.concat(['Approved Nov 27 (item 11, Adam’s pick): no UMN silage P table. Removal-based P is 3.1 lb P₂O₅/ton as-fed (UMN manure page).']), source: 'removal' };
    }

    if (y == null) {
      flags.push('Expected yield is blank — showing the UMN table row range for 151–250+ bu, not a single equation result (Sam §4.3).');
      if (crop === 'corn') {
        const idx = classIndex(pPick.cls);
        const vals = Object.keys(COR10_P).map(function(b) { return COR10_P[b][idx]; });
        return { ok: true, p: null, range: [Math.min.apply(null, vals), Math.max.apply(null, vals)], tableRange: vals, cls: pPick.cls, method: pPick.method, flags: flags };
      }
      return { ok: false, flags: flags.concat(['Enter expected yield for the UMN P equation.']) };
    }
    let p;
    if (crop === 'corn') {
      p = (pPick.method === 'bray') ? (0.700 - 0.035 * pPick.ppm) * y : (0.700 - 0.044 * pPick.ppm) * y;
      if (pPick.method === 'bray' &amp;&amp; pPick.ppm &gt; 25) p = 0;
      if (pPick.method === 'olsen' &amp;&amp; pPick.ppm &gt; 20) p = 0;
      p = Math.max(0, p);
      const band = mnYieldBand(y);
      const tbl = band ? COR10_P[band][classIndex(pPick.cls)] : null;
      flags.push('UMN equation' + (pPick.method === 'bray' ? ' (0.700 − 0.035 × Bray) × yield' : ' (0.700 − 0.044 × Olsen) × yield') + (tbl != null ? '. Table row ' + band + ' = ' + tbl + ' lb (shown for comparison).' : '.'));
      return { ok: true, p: Math.round(p), table: tbl, cls: pPick.cls, method: pPick.method, ppm: pPick.ppm, flags: flags, source: 'UMN corn print p.9' };
    }
    if (crop === 'hrsw' || crop === 'winter_wheat') {
      p = (pPick.method === 'bray') ? (1.071 - 0.054 * pPick.ppm) * y : (1.071 - 0.067 * pPick.ppm) * y;
      if ((pPick.method === 'bray' &amp;&amp; pPick.ppm &gt;= 21) || (pPick.method === 'olsen' &amp;&amp; pPick.ppm &gt;= 16)) p = 0;
      p = Math.max(0, p);
      if (num(inp.soilPH) != null &amp;&amp; num(inp.soilPH) &gt; 7.5) flags.push('On pH &gt; 7.5, UMN suggests about 10 lb P₂O₅ banded even at H/VH.');
      return { ok: true, p: Math.round(p), flags: flags, source: 'UMN wheat page 2024' };
    }
    if (crop === 'soybean') {
      p = (pPick.method === 'bray') ? (1.752 - 0.0991 * pPick.ppm) * y : (1.752 - 0.1321 * pPick.ppm) * y;
      if ((pPick.method === 'bray' &amp;&amp; pPick.ppm &gt; 15) || (pPick.method === 'olsen' &amp;&amp; pPick.ppm &gt; 11)) p = 0;
      return { ok: true, p: Math.max(0, Math.round(p)), flags: flags, source: 'UMN soybean page 2026' };
    }
    return { ok: false, flags: flags.concat(['No MN P equation for this crop in v1.']) };
  }

  function computeK(inp, kGate) {
    const flags = (kGate.flags || []).slice();
    if (!kGate.ok) return { ok: false, flags: flags };
    const crop = inp.soilCrop, state = inp.soilState, ppm = kGate.ppm;
    if (state === 'nd') {
      if (crop === 'corn') {
        if (num(inp.soilCropPrice) == null || num(inp.soilK2OCost) == null) {
          const r0 = ndCornKRangeNoPrice(ppm, inp.soilSmectite);
          flags.push.apply(flags, r0.flags);
          return { ok: true, k: r0.k, range: r0.range, flags: flags, source: 'SF882 Tables 8-11 to 8-14', priceLabel: 'agronomic rec without economics' };
        }
        const r = ndCornK(ppm, inp.soilSmectite, num(inp.soilCropPrice), num(inp.soilK2OCost));
        flags.push.apply(flags, r.flags);
        return { ok: true, k: r.rate, range: r.range, flags: flags, source: 'SF882 Tables 8-11 to 8-14', priceLabel: 'your prices' };
      }
      if (crop === 'hrsw' || crop === 'winter_wheat') {
        const rateHigh = (ppm &lt;= 150) ? 30 : 0, rateLow = (ppm &lt;= 100) ? 30 : 0;
        if (siClass(inp.soilSmectite) === 'unknown') {
          const lo = Math.min(rateLow, rateHigh), hi = Math.max(rateLow, rateHigh);
          if (lo === hi) return { ok: true, k: lo, flags: flags.concat(['SI class not selected, but both SI outcomes are ' + lo + ' lb K₂O at this test (SF882 Table 25-10).']) };
          return { ok: true, k: null, range: [lo, hi], flags: flags.concat(['SI class blank — wheat K is 30 lb if (SI &gt; 3.5 and K ≤ 150) or (SI ≤ 3.5 and K ≤ 100), else 0 (SF882 Table 25-10).']) };
        }
        return { ok: true, k: siClass(inp.soilSmectite) === 'high' ? rateHigh : rateLow, flags: flags, source: 'SF882 Table 25-10' };
      }
      if (crop === 'soybean') {
        const cuts = [40, 80, 120, 150, 200, 9999];
        const ratesLow = [90, 60, 60, 30, 0, 0], ratesHigh = [90, 90, 60, 60, 60, 0];
        function rate(arr) { for (let i = 0; i &lt; cuts.length; i++) if (ppm &lt;= cuts[i]) return arr[i]; return 0; }
        if (siClass(inp.soilSmectite) === 'unknown') {
          return { ok: true, k: null, range: [Math.min(rate(ratesLow), rate(ratesHigh)), Math.max(rate(ratesLow), rate(ratesHigh))], flags: flags.concat(['SI class blank — showing both soybean K tables (SF882 Table 22).']) };
        }
        return { ok: true, k: rate(siClass(inp.soilSmectite) === 'high' ? ratesHigh : ratesLow), flags: flags, source: 'SF882 Table 22' };
      }
      if (crop === 'silage') {
        const cls = ppm &lt;= 40 ? 'VL' : ppm &lt;= 80 ? 'L' : ppm &lt;= 120 ? 'M' : ppm &lt;= 150 ? 'H' : 'VH';
        return { ok: true, k: { VL: 120, L: 120, M: 90, H: 60, VH: 0 }[cls], flags: flags.concat(['Silage K uses SF882 Table 7 (VH = 151+ → 0).']) };
      }
      if (crop === 'barley') {
        const cls = ppm &lt;= 40 ? 'VL' : ppm &lt;= 80 ? 'L' : ppm &lt;= 120 ? 'M' : ppm &lt;= 150 ? 'H' : 'VH';
        return { ok: true, k: { VL: 90, L: 60, M: 45, H: 30, VH: 0 }[cls], flags: flags, source: 'SF882 Tables 3-1 to 3-3' };
      }
      if (crop === 'sunflower') return { ok: true, k: ppm &lt; 150 ? 60 : 0, flags: flags.concat(['SF882 p.19: if K &lt; 150 ppm, 100 lb 0-0-60 (= 60 lb K₂O).']) };
      if (crop === 'sugarbeet') {
        const low = [120, 90, 50, 0, 0], high = [120, 120, 90, 60, 0];
        const cls = ppm &lt;= 40 ? 0 : ppm &lt;= 80 ? 1 : ppm &lt;= 120 ? 2 : ppm &lt;= 160 ? 3 : 4;
        const bandNote = 'Sugarbeet K classes (F4): VL 0–40, L 41–80, M 81–120, H 121–160, VH 161+. SI ≤ 3.5 uses critical 120 (rates 120/90/50/0/0); SI &gt; 3.5 uses critical 160 (120/120/90/60/0).';
        if (siClass(inp.soilSmectite) === 'high' &amp;&amp; ppm &gt; 150 &amp;&amp; ppm &lt;= 160) {
          flags.push('Approved Nov 27 (item 22): SF882 high-SI critical K is 160 ppm (60 lb in the 121–160 class). SF714 prints 150 ppm (0 lb at 151–160); that difference is noted only.');
        }
        if (siClass(inp.soilSmectite) === 'unknown') {
          return { ok: true, k: null, range: [Math.min(low[cls], high[cls]), Math.max(low[cls], high[cls])], flags: flags.concat([bandNote, 'SI blank — showing both (SF882 Table 23).']) };
        }
        return { ok: true, k: (siClass(inp.soilSmectite) === 'high' ? high : low)[cls], flags: flags.concat([bandNote]), source: 'SF882 Table 23' };
      }
      return { ok: false, flags: flags.concat(['No ND K table for this crop.']) };
    }
    const y = num(inp.soilYieldExp);
    const sandyLowCEC = inp.soilLowCEC &amp;&amp; ['sand', 'loamy_sand', 'sandy_loam'].includes(inp.soilTexture);
    if (crop === 'corn') {
      const idx = ppm &lt;= 50 ? 0 : ppm &lt;= 100 ? 1 : ppm &lt;= 150 ? 2 : ppm &lt; 200 ? 3 : 4;
      if (y == null) {
        flags.push('Expected yield is blank — showing the COR-11 broadcast range for 151–250+ bu.');
        const vals = Object.keys(COR11_K).map(function(b) { return COR11_K[b][idx]; });
        return { ok: true, k: null, range: [Math.min.apply(null, vals), Math.max.apply(null, vals)], flags: flags };
      }
      let k;
      if (sandyLowCEC) { k = (1.08 - 0.0084 * ppm) * y; flags.push('Low-CEC sandy K equation (trial basis). Do not build K above 120 ppm (UMN print p.11).'); }
      else { k = (1.12 - 0.0056 * ppm) * y; if (ppm &gt;= 200) k = 0; }
      k = Math.max(0, k);
      const band = mnYieldBand(y);
      const tbl = band ? COR11_K[band][idx] : null;
      flags.push('UMN equation (1.12 − 0.0056 × K) × yield' + (tbl != null ? '. Table row ' + band + ' = ' + tbl + ' lb (comparison).' : '.'));
      return { ok: true, k: Math.round(k), table: tbl, flags: flags, source: 'UMN corn print p.9' };
    }
    if (crop === 'hrsw' || crop === 'winter_wheat') {
      if (y == null) return { ok: false, flags: flags.concat(['Enter expected yield for the UMN wheat K equation.']) };
      let k = (2.710 - 0.017 * ppm) * y;
      if (ppm &gt;= 161) k = 0;
      flags.push('No broadcast K at K ≥ 121 (UMN wheat). Drill rates can be about half.');
      return { ok: true, k: Math.max(0, Math.round(k)), flags: flags };
    }
    if (crop === 'soybean') {
      if (y == null) return { ok: false, flags: flags.concat(['Enter expected yield for the UMN soybean K equation.']) };
      const k = sandyLowCEC ? (2.0 - 0.0146 * ppm) * y : (2.0 - 0.0088 * ppm) * y;
      return { ok: true, k: Math.max(0, Math.round(k)), flags: flags };
    }
    if (crop === 'silage') {
      const tons = num(inp.soilYieldExp);
      if (tons == null) return { ok: false, flags: flags.concat(['Approved Nov 27 (item 11): MN silage P/K is removal-based. Enter expected silage yield (tons/a, as-fed).']) };
      return { ok: true, k: Math.max(0, Math.round(7.3 * tons)), flags: flags.concat(['Approved Nov 27 (item 11, Adam’s pick): no UMN silage K table. Removal-based K is 7.3 lb K₂O/ton as-fed (MDA / IPNI figure cited by Sam).']), source: 'removal' };
    }
    if (crop === 'sugarbeet') return { ok: false, flags: flags.concat(['MN sugarbeet K is not encoded as a hard value (link out, Sam §12).']) };

    return { ok: false, flags: flags };
  }

  function computeLime(inp) {
    const flags = [];
    const ec = ecFlag(inp);
    const ph = num(inp.soilPH), cce = num(inp.soilCCE), state = inp.soilState;
    if (state === 'nd') {
      const out = { ok: true, flags: flags, ec: ec, state: 'nd' };
      if (ph == null) return { ok: false, flags: ['Enter pH for the ND lime flag.'], ec: ec };
      if ((cce != null &amp;&amp; cce &gt; 0) || ph &gt; 7.3 || (ec.ec11 != null &amp;&amp; ec.flag)) {
        out.flags.push('Calcareous / saline — no lime (EC at or above threshold, CCE &gt; 0, or pH &gt; 7.3). Do not lime to change base saturation or a Ca:Mg ratio (SF722 p.10).');
        out.needed = false; return out;
      }
      if (ph &gt;= 6.5) { out.needed = false; out.flags.push('Lime not needed. Much of ND is above pH 7.0; above 6.5, lime is not necessary for most practices (NDSU Ag Hub, Soil pH).'); return out; }
      if (ph &gt;= 5.6) { out.needed = false; out.flags.push('No NDSU rate. Monitor. Lime may benefit pH-sensitive crops such as alfalfa. SF1164: no soybean yield gain from lime at pH as low as 5.7.'); return out; }
      out.needed = true;
      out.rangeTons = [1, 2];
      out.flags.push('Lime recommended: keep surface pH above 5.6. Published range: 1–2 tons/a of sugarbeet-factory lime or good limestone (SF1164 p.9). There is no ND lime-rate or buffer-pH table (Sam §6.1 / §12).');
      if (ph &lt; 5.5 &amp;&amp; (inp.soilCrop === 'hrsw' || inp.soilCrop === 'winter_wheat')) out.flags.push('Wheat on pH &lt; 5.5: tolerant varieties plus about 60 lb P₂O₅ in-furrow have helped yields (Buetow 2023).');
      return out;
    }
    if ((cce != null &amp;&amp; cce &gt; 0) || (ph != null &amp;&amp; ph &gt; 7.3) || (ec.ec11 != null &amp;&amp; ec.flag)) {
      return { ok: true, needed: false, flags: ['Calcareous / saline — no lime.'], ec: ec };
    }
    const grp = cropGroupMN(inp.soilCrop);
    const need = limeENPNeeded(inp, grp);
    const out = { ok: need.ok, flags: (need.flags || []).concat(flags), ec: ec, state: 'mn', group: grp };
    if (!need.ok) return out;
    out.enp = need.enp; out.range = need.range; out.area1 = need.area1; out.area2 = need.area2;
    out.needed = (need.enp == null ? (need.range &amp;&amp; need.range[1] &gt; 0) : need.enp &gt; 0);
    const manual = num(inp.soilLimeENP);
    const catalogENP = 1800;
    out.products = [];
    const enps = (need.enp != null) ? [need.enp] : (need.range || []);
    for (let i = 0; i &lt; enps.length; i++) {
      const enp = enps[i];
      const entry = { enpNeeded: enp, pellLimeTons: enp / catalogENP, pellLimeUnconfirmed: false, umnAverageTons: enp / 1000 };
      if (manual != null &amp;&amp; manual &gt; 0) { entry.manualTons = enp / manual; entry.manualENP = manual; }
      out.products.push(entry);
    }
    out.flags.push('Pell Lime is Calcium Products 98G, confirmed by Cole on Nov 27, 2026 (9:21 AM CT): 1,800 lb ENP/ton (36% Ca, 94% CCE, 91% ECCE). A manual ENP entry still overrides the conversion if a different material is used.');
    if (manual != null) out.flags.push('Using the manual ENP entry of ' + manual + ' lb ENP/ton for the product conversion.');
    if (num(inp.soilLimeCCE) != null &amp;&amp; num(inp.soilLimeFine) != null) {
      const gEnp = need.enp != null ? need.enp : (need.range ? need.range[0] : 0);
      const g = genericLimeTons(gEnp, num(inp.soilLimeCCE), num(inp.soilLimeCoarse), num(inp.soilLimeMid), num(inp.soilLimeFine), num(inp.soilLimeDM));
      if (g) {
        out.generic = g;
        if (need.range &amp;&amp; need.range[1] !== need.range[0]) {
          const g2 = genericLimeTons(need.range[1], num(inp.soilLimeCCE), num(inp.soilLimeCoarse), num(inp.soilLimeMid), num(inp.soilLimeFine), num(inp.soilLimeDM));
          if (g2) out.genericHi = g2;
        }
      }
    }
    return out;
  }

  function computeChloride(inp) {
    if (inp.soilState === 'mn') {
      const flags = ['No MN chloride fertilizer recommendation from a soil test (Adam §4.1). Rate 0.'];
      if (inp.soilCrop === 'soybean') flags.push('UMN soybean: do not apply more than 100 lb KCl/acre directly ahead of soybean (toxicity risk).');
      return { ok: true, cl: 0, flags: flags };
    }
    const crop = inp.soilCrop;
    if (crop !== 'hrsw' &amp;&amp; crop !== 'winter_wheat' &amp;&amp; crop !== 'barley') {
      return { ok: true, cl: null, flags: ['NDSU Cl is calibrated only for small grains (SF882 p.3). No Cl rate.'] };
    }
    const c = clLb(inp);
    if (c.lb == null) return { ok: false, cl: null, flags: ['Enter 0–24" chloride (lb/a, or ppm + depth).'] };
    if (crop === 'barley') {
      if (c.lb &lt; 30) {
        return { ok: true, cl: null, range: [10, 20], test: c.lb, flags: ['Cole-approved (Nov 27, 2026, D2): SF723 critical level is 30 lb Cl/acre in 0–2 ft. Below 30, apply 10–20 lb Cl/acre. SF882’s generic small-grain critical value is 40 lb — not used for barley.'] };
      }
      return { ok: true, cl: 0, test: c.lb, flags: ['2-ft Cl is at or above the SF723 30 lb critical level — no Cl (Cole D2).'] };
    }
    const arith = Math.max(0, Math.round(40 - c.lb));
    function kclCredit(clLb) {
      const kcl = clLb / 0.47;
      const k2o = kcl * 0.60;
      return { kcl: Math.round(kcl * 10) / 10, k2o: Math.round(k2o * 10) / 10 };
    }
    if (c.lb &lt; 40) {
      const lo = kclCredit(5), hi = kclCredit(10);
      const circ = crop === 'winter_wheat' ? 'SF1448' : 'SF712';
      return {
        ok: true, cl: null, range: [5, 10], arithmetic: arith, test: c.lb, approved: 'Nov 27',
        placement: 'with or near the seed',
        kcl: { factor: 0.47, at5: lo, at10: hi },
        k2oCredit: { lo: lo.k2o, hi: hi.k2o },
        flags: [
          'Approved Nov 27 (item 18, Adam’s pick): if 2-ft Cl is under 40 lb/acre, apply 5–10 lb Cl/acre with or near the seed (' + circ + '). Same rate for durum as for HRSW. Stay inside SF1751 seed-placed N+K₂O limits (caps not hard-coded here).',
          'KCl conversion is lb KCl = Cl ÷ 0.47. Credit K₂O at 0.60 × lb KCl: 5 lb Cl → ' + lo.kcl + ' lb KCl and ' + lo.k2o + ' lb K₂O; 10 lb Cl → ' + hi.kcl + ' lb KCl and ' + hi.k2o + ' lb K₂O.',
          'Note (SF882 p.3, generic small grains): 40 minus the test (' + c.lb + ') = ' + arith + ' lb Cl/acre. Most of the response is from the first 10–15 lb.'
        ]
      };
    }
    return { ok: true, cl: 0, test: c.lb, arithmetic: 0, flags: ['2-ft Cl is at or above the 40 lb critical value — no wheat/durum Cl (SF712 / SF882).'] };
  }

  function isBandPlacement(inp) {
    return inp.soilPlacement === 'band' || inp.soilPlacement === 'band_2x2';
  }

  function computeZinc(inp) {
    const zn = num(inp.soilZn);
    const crop = inp.soilCrop === 'edible_bean' ? 'dry_bean' : inp.soilCrop;
    const state = inp.soilState;
    const band = isBandPlacement(inp);
    const seed = inp.soilPlacement === 'seed_placed';

    if (state === 'nd' &amp;&amp; (crop === 'corn' || crop === 'silage')) {
      if (zn == null) return { ok: false, zn: null, flags: ['Enter DTPA Zn (ppm) for the ND corn zinc rate (SF722 p.11; Cole D1).'] };
      if (zn &lt; 1.0) {
        return { ok: true, zn: 10, flags: ['Cole-approved (Nov 27, 2026, D1): SF722 critical level is 1 ppm DTPA. Below 1 ppm, apply 10 lb Zn/acre broadcast (about 30 lb zinc sulfate 36% as source math only — zinc sulfate is not on the DFC price list or catalog) or a starter chelate. SF882 tables list a fertilizer rate only at 0.50 ppm or below.'] };
      }
      return { ok: true, zn: 0, flags: ['DTPA Zn is at or above the SF722 1 ppm critical level — no Zn (Cole D1).'] };
    }

    if (state === 'mn' &amp;&amp; (crop === 'corn' || crop === 'silage' || crop === 'sweet_corn' || crop === 'dry_bean')) {
      if (zn == null) return { ok: false, zn: null, flags: ['Enter DTPA Zn (ppm) for the UMN zinc table (COR-16 / DEB-5).'] };
      if (crop === 'dry_bean' &amp;&amp; seed) {
        return { ok: true, zn: 0, rejected: 'seed_placed', flags: ['UMN dry edible bean: do not apply any fertilizer in contact with the seed (DEB-5 / BU-06240-8). No seed-placed Zn.'] };
      }
      let rate, cls;
      if (zn &lt;= 0.50) { rate = band ? 2 : 10; cls = 'Low (0–0.50 ppm; 0.50 counts as Low)'; }
      else if (zn &lt;= 0.75) { rate = band ? 1 : 5; cls = 'Medium (0.51–0.75)'; }
      else { rate = 0; cls = 'High / VH (0.76+)'; }
      return { ok: true, zn: rate, placement: band ? 'band' : 'broadcast', flags: [
        'UMN COR-16 / Zinc for crop production / DEB-5, encoded as published (2025 corn print). ' + cls + ': ' + (band ? 'band ' : 'broadcast ') + rate + ' lb Zn/acre. The 2024 zinc-page HTML “0.5–0.75” medium row is a typo; 0.50 stays Low.'
      ] };
    }

    if (state === 'mn' &amp;&amp; crop === 'potato') {
      if (zn == null) return { ok: false, zn: null, flags: ['Enter DTPA Zn (ppm) for the UMN irrigated-potato zinc table.'] };
      let rate, cls;
      if (zn &lt;= 0.50) { rate = band ? 2 : 10; cls = 'Low (0–0.50)'; }
      else if (zn &lt;= 1.0) { rate = band ? 1 : 5; cls = 'Medium (0.51–1.0; printed 0.6–1.0 gap at 0.51–0.59 closed as medium)'; }
      else { rate = 0; cls = 'High (above 1.0; printed 1.1+ gap at 1.01–1.09 closed as high)'; }
      return { ok: true, zn: rate, placement: band ? 'band' : 'broadcast', flags: [
        'UMN irrigated potato (Rosen, 2024), encoded as published. ' + cls + ': ' + (band ? 'row/band ' : 'broadcast ') + rate + ' lb Zn/acre. This table is for irrigated potato, not COR-16.'
      ] };
    }

    if (state === 'nd' &amp;&amp; crop === 'potato') {
      if (zn == null) return { ok: false, zn: null, flags: ['Enter DTPA Zn (ppm) for the ND potato zinc rate (SF715 p.5).'] };
      if (zn &gt; 1.0) {
        return { ok: true, zn: 0, approved: 'Nov 27', flags: ['Approved Nov 27 (item 19, Adam’s pick, SF715 p.5): DTPA Zn over 1 ppm — no Zn. SF882 would also be no Zn at this test (it only lists a rate at ≤0.50 ppm).'] };
      }
      const mid = zn &gt;= 0.6;
      const options = mid
        ? { chelateBand: 0.25, sulfate36: 15, znFromSulfate: 5.4 }
        : { chelateBand: 0.50, sulfate36: 30, znFromSulfate: 10.8 };
      const band = mid ? '0.6–1 ppm (1.0 uses the mid rate)' : 'under 0.6 ppm';
      const sf882 = mid
        ? 'SF882 would apply no Zn at this test (rate only at ≤0.50 ppm, 10 lb broadcast or about one-third in a band).'
        : (zn &lt;= 0.50
          ? 'SF882 at this test would be 10 lb Zn broadcast or about 3.3 lb in a band (VL/L, ≤0.50 ppm) — not the SF715 chelate / 30 lb sulfate options.'
          : 'At 0.51–0.59 ppm SF715 applies the high rate; SF882 would apply no Zn (rate only at ≤0.50 ppm).');
      return { ok: true, zn: null, approved: 'Nov 27', options: options, flags: [
        'Approved Nov 27 (item 19, Adam’s pick, SF715 p.5): ' + band + ' — ' + options.chelateBand + ' lb Zn a.i./acre as banded chelate, or ' + options.sulfate36 + ' lb/acre zinc sulfate 36% (' + options.znFromSulfate + ' lb Zn). Chelate rates are a.i., not sulfate equivalents. Zinc sulfate is source math only — not added to the DFC catalog.',
        sf882
      ] };
    }

    if (state === 'nd' &amp;&amp; crop === 'dry_bean') {
      if (zn == null) return { ok: false, zn: null, flags: ['Enter DTPA Zn (ppm) for the ND dry-bean zinc rate (SF720 p.4).'] };
      if (zn &lt; 1.0) {
        const flags = [
          'Approved Nov 27 (item 20, Adam’s pick, SF720 p.4): DTPA Zn under 1.0 ppm — apply 3–5 lb actual Zn/acre broadcast as a soluble dry product, or 1 pint/acre zinc chelate / ammoniated Zn in a 2×2 starter. At exactly 1.0 ppm, no Zn.',
          'SF882 would apply Zn only at ≤0.50 ppm and at 10 lb Zn broadcast. At 0.51–0.99 ppm this SF720 default differs from SF882.'
        ];
        if (seed) flags.push('Do not use a seed-placed dry-bean rate as a hard value; SF720’s liquid starter rate is 2×2, not in contact with the seed.');
        const bandish = band || inp.soilPlacement === 'band_2x2';
        return { ok: true, zn: null, range: bandish ? null : [3, 5], starter: bandish ? '1 pt/ac chelate 2×2' : null, approved: 'Nov 27', options: { broadcast: [3, 5], starterChelate: '1 pt/ac in 2×2' }, flags: flags };
      }
      return { ok: true, zn: 0, approved: 'Nov 27', flags: ['Approved Nov 27 (item 20, Adam’s pick, SF720 p.4): DTPA Zn is 1.0 ppm or higher — no Zn. SF882 would also be no Zn at this test.'] };
    }

    if (state === 'nd' &amp;&amp; crop === 'flax') {
      if (zn == null) return { ok: false, zn: null, flags: ['Enter DTPA Zn (ppm) for the ND flax zinc rate (SF717 p.3).'] };
      if (zn &lt; 1.0) {
        return { ok: true, zn: null, range: band ? null : [5, 10], approved: 'Nov 27',
          options: { sulfateBroadcast: [5, 10], chelateSideBand: '1 qt/ac', fineGranular: [3, 5] },
          flags: [
            'Approved Nov 27 (item 21, Adam’s pick, SF717 p.3): DTPA Zn under 1.0 ppm — apply 5–10 lb Zn/acre as zinc sulfate (fall preferred), or 1 quart/acre chelate / ammoniated Zn side-banded. At exactly 1.0 ppm, no Zn. Fine granular sulfate is printed as 3–5 lb Zn/acre prior to seeding.',
            'SF882 would apply Zn only at ≤0.50 ppm and at 10 lb Zn. At 0.51–0.99 ppm this SF717 default differs from SF882. Zinc sulfate is source math only — not added to the DFC catalog.'
          ] };
      }
      return { ok: true, zn: 0, approved: 'Nov 27', flags: ['Approved Nov 27 (item 21, Adam’s pick, SF717 p.3): DTPA Zn is 1.0 ppm or higher — no Zn. SF882 would also be no Zn at this test.'] };
    }

    if (state === 'nd') {
      return { ok: true, zn: 0, flags: ['NDSU: Zn is not calibrated for this crop (SF882 p.3). No Zn.'] };
    }
    return { ok: true, zn: 0, flags: ['UMN: no zinc fertilizer recommendation for this crop (wheat, soybean, barley, alfalfa, canola, sunflower stay at 0).'] };
  }

  function computeBoron(inp) {
    const flags = ['ND boron defaults to 0 and is never placed with the seed (Adam §3 / §5.4). MN alfalfa / potato B and other cutoffs stay flagged, not computed.'];
    if (inp.soilPlacement === 'seed_placed') flags.push('Do not place boron with the seed (NDSU and UMN).');
    return { ok: true, b: 0, flags: flags };
  }

  function applyBand(nut, inp, unit) {
    if (!nut || !nut.ok) return nut;
    if (inp.soilPlacement !== 'band' &amp;&amp; inp.soilPlacement !== 'band_2x2' &amp;&amp; inp.soilPlacement !== 'seed_placed') return nut;
    const val = nut.p != null ? nut.p : nut.k;
    if (val == null &amp;&amp; !nut.range) return nut;
    const hi = val != null ? val : nut.range[1];
    const twoThirds = Math.round(hi * 2 / 3);
    const half = Math.round(hi / 2);
    nut.band = { default: twoThirds, range: [half, twoThirds], unit: unit };
    nut.flags = (nut.flags || []).concat(['Approved Nov 27 (item 8, Adam’s pick): banded P/K is the ½–⅔-of-broadcast range, with ⅔ (the smaller cut) as the number.']);
    return nut;
  }

  function compute(inp) {
    const notes = yearLabels(inp);
    notes.push('Internal DFC staff use only. Based on NDSU/UMN guidance; see linked official calculators. Year-one manure credit approved by Cole Nov 27, 2026, 10:49 AM CT (N1–N5 final). PDF lab-report upload approved Nov 27, 11:36 AM CT. Missing crop/N prices no longer block the rec (logic 2026-11-27.10). AGVISE layout was checked against one real ticket — confirm every value. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method. Second-year manure credit is 0 (N5).');
    const nit = nitrateLb(inp);
    const manure = manureCredit(inp, inp.soilState);
    const n0 = computeN(inp, nit, { n: 0, applied: false, flags: [] });
    const n = applyManureN(inp, n0, manure, nit);
    const pPick = pickP(inp);
    const p = computeP(inp, pPick);
    const kGate = kMethodGate(inp);
    const k = computeK(inp, kGate);
    const s = sulfurRate(inp);
    s.interp = sulfurTestInterp(inp);
    s.flags = (s.flags || []).slice();
    if (s.flags.indexOf(s.interp.note) &lt; 0) s.flags.push(s.interp.note);
    const texS = inp.soilTexture;
    const sandyS = ['sand', 'loamy_sand', 'sandy_loam'].includes(texS);
    const omS = num(inp.soilOM);
    if (inp.soilState === 'mn' &amp;&amp; sandyS &amp;&amp; (omS == null || omS &lt;= 4)) {
      s.flags.push('UMN: SO₄-S is only considered on sandy, low-OM soils. This build shows a flag only — the 0–6" and 0–24" lb/acre totals are not converted into UMN ppm classes and do not change the S rate.');
    }
    const lime = computeLime(inp);
    applyBand(p, inp, 'lb P₂O₅/acre');
    applyBand(k, inp, 'lb K₂O/acre');
    const cl = computeChloride(inp);
    if (cl &amp;&amp; cl.k2oCredit &amp;&amp; k &amp;&amp; k.ok) {
      k.flags = (k.flags || []).concat(['If the wheat/durum Cl rate is supplied as KCl (Cl ÷ 0.47), credit ' + cl.k2oCredit.lo + '–' + cl.k2oCredit.hi + ' lb K₂O against this K recommendation (approved Nov 27, item 18). The primary K number is not auto-reduced.']);
    }
    manurePKNotes(inp, manure, p, k);
    if (manure &amp;&amp; manure.fieldTotals &amp;&amp; n &amp;&amp; n.n != null) manure.fieldTotals.fertN = n.n * manure.acres;
    const zn = computeZinc(inp);
    const b = computeBoron(inp);
    const ec = lime.ec || ecFlag(inp);
    const micros = { zn: zn, b: b, flags: ['Cu, Mn, and Fe stay out of the default engine (Adam §4 / §5.5).'] };
    return { ok: true, version: (T &amp;&amp; T.version) || '2026-11-27.11', sourceEdition: T &amp;&amp; T.SOURCE_EDITION, calculatorEdition: T &amp;&amp; T.CALCULATOR_EDITION, notes: notes, nit: nit, manure: manure, n: n, p: p, k: k, s: s, lime: lime, cl: cl, zn: zn, b: b, ec: ec, micros: micros, pPick: pPick };
  }

  const api = {
    compute: compute, lookupNTable: lookupNTable, resolveNPrices: resolveNPrices, formatPriceRatio: formatPriceRatio, ppmToLb: ppmToLb, nitrateLb: nitrateLb,
    ndPrevCredit: ndPrevCredit, ndCornTables: ndCornTables, pickP: pickP, ndCornK: ndCornK,
    sulfurRate: sulfurRate, computeLime: computeLime, computeN: computeN, computeP: computeP,
    computeK: computeK, computeZinc: computeZinc, computeChloride: computeChloride, tillageInfo: tillageInfo, resolveWheatRegion: resolveWheatRegion, mnCountyInfo: mnCountyInfo, cropGroupMN: cropGroupMN, manureCredit: manureCredit, manureTiming: manureTiming, LINKS: LINKS, T: T
  };
  if (typeof module !== 'undefined' &amp;&amp; module.exports) module.exports = api;
  root.DFCSoilRates = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

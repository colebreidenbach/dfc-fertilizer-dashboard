/* DFC product-rate logic — REVIEW COPY only. Do not publish.
   Converts a nutrient recommendation (lb/ac) into product rates from
   selected DFC catalog products and placements.

   Products and analyses come from PRODUCT_CATALOG (dfc-catalog.js).
   This module never invents grades and never uses or displays prices.

   Review-copy extra (Cole, 27 Nov 2026, 12:08 PM CT): zinc sulfate is a
   Zn source in this review copy only. Standard granular monohydrate grade,
   35.5% Zn and 17.5% S (0-0-0-17.5S-35.5Zn). Grade label: "standard grade,
   not on DFC price list; confirm with Cole." No price anywhere. Flag:
   "needs Cole's price and grade confirmation before publish." DAP stays
   off the list. Do not add this product to dfc-catalog.js or the price list.

   When Zn is in the rec and zinc sulfate is selected, fill Zn from it and
   credit its S toward the S rec. Broadcast and banded (starter / 2x2) only.
   In-furrow is marked "pending agronomy review" and is not applied.

   Fill order (Cole / Master Chief, 27 Nov 2026):
     1. Lime (Pell Lime 98G) is independent, from lb ENP/ac.
     2. Fill Zn from zinc sulfate when selected (review-copy Zn source),
        and credit its S toward the S rec. Broadcast / banded only.
     3. P2O5 from selected P sources, in selection order.
     4. Credit N, S, K2O, Cl, Zn supplied by those products.
     5. Fill remaining S from selected sulfate or thiosulfate sources
        (AMS, ATS, then other current-year S forms).
     6. Fill remaining K2O from selected K sources (potash first).
     7. Fill remaining Cl from Am-Chlor, or from potash if it is selected
        and Cl is still short.
     8. Fill remaining N from selected N sources.

   Elemental S (Tiger 90, Arctic S) is not used to fill a same-year S
   deficiency (NDSU SF882). Croplex mixed S is credited at half the
   listed S (UNVERIFIED; see RULES.md).

   In-furrow seed-safety:
     - Corn: 10 lb/ac N+K2O on loam, 4 lb/ac on sandy soils.
       Sources: UMN Extension, Kaiser, Lamb & Vetsch, "Banding fertilizer
       with corn seed" (reviewed 2023); NDSU Carrington REC 2007 report
       citing "Current NDSU recommendations… about 8 gal/ac (10 lb N+K2O)".
       SF722 itself has no numeric seed-row salt table.
     - Small grains: NDSU SF1751 / SF1448 N+K2O ranges by row spacing
       and opener. Default cap is the low end of the double-disc range.
     - Banned in-furrow: urea (and urea-based SuperU, ESN, Arctic S),
       AMS, ATS, KTS, UAN 28/32, NH3. Sources in BANNED_IN_FURROW comments.
     - 8-20-5-4S is ALLOWED in-furrow (Cole, 7 Dec 2026, after Correction C1
       of 27 Nov 2026 in Adam's review: "allowed in-furrow at the label rate,
       inside the crop N+K2O cap"). No separate product cap: it counts N+K2O
       (8 + 5 = 13% of product weight) against the same crop cap as 10-34-0
       and MAP. The 11.4 lb/gal density and the thio vs sulfate S split stay VERIFY.
     - 2x2 / starter (corn): N in the band capped at 50 lb/ac (NDSU SF722).

   Oversupply flag: excess > 10% of the rec OR excess > 10 lb/ac.
*/
(function (root) {
  'use strict';

  const NUTRIENTS = ['n', 'p2o5', 'k2o', 's', 'zn', 'cl'];
  const LIME_ENP_PER_TON = 1800; // Pell Lime (Calcium Products 98G), MN ENP
  const OVERSUPPLY_PCT = 0.10;
  const OVERSUPPLY_LB = 10;
  const UNMET_TOLERANCE_LB = 0.5;
  const VERSION = '2026-11-27.11';

  const ADAM_NOTE = ''; // Cole accepted Adam's seed-placed limits Nov 27, 12:56 PM CT; labels removed.

  // Zinc sulfate is a normal picker product (Cole, Nov 27, 12:56 PM CT).
  // Grade 35.5% Zn / 17.5% S. Price shows "Call" (no number). Not added to the
  // Nov 16 DFC price-list catalog, so existing list prices stay unchanged.
  const PICKER_EXTRA_PRODUCTS = [
    {
      id: 'zincsulfate',
      name: 'Zinc sulfate',
      category: 'other',
      analysis: '0-0-0-17.5S-35.5Zn',
      n: 0, p: 0, k: 0, s: 17.5, zn: 35.5, b: 0, cl: 0,
      sForm: 'sulfate',
      liquid: false,
      price: null,
      priceDisplay: 'Call',
      gradeNote: 'standard granular monohydrate grade, 35.5% Zn and 17.5% S',
      allowedPlacements: ['broadcast', 'starter'],
      notes: 'Standard granular monohydrate grade, 35.5% Zn and 17.5% S. Price: Call. Broadcast and starter / 2×2 only; not used in-furrow.'
    }
  ];
  // Back-compat alias used by older tests / UI.
  const REVIEW_EXTRA_PRODUCTS = PICKER_EXTRA_PRODUCTS;
  const COLE_ZN_CONFIRM = '';

  function mergeReviewCatalog(catalog) {
    const list = Array.isArray(catalog) ? catalog.slice() : [];
    PICKER_EXTRA_PRODUCTS.forEach(function (extra) {
      if (!list.some(function (p) { return p.id === extra.id; })) {
        // Shallow copy so callers cannot later attach a price onto the constant.
        const copy = {};
        Object.keys(extra).forEach(function (k) { copy[k] = extra[k]; });
        list.push(copy);
      }
    });
    return list;
  }

  const SMALL_GRAINS = {
    wheat: true, durum: true, barley: true, oats: true, rye: true,
    'winter wheat': true, 'spring wheat': true
  };

  // Products never placed in the seed furrow. Citations in RULES.md.
  const BANNED_IN_FURROW = {
    urea: {
      reason: 'Do not use dry urea as an in-furrow fertilizer source.',
      source: 'UMN Extension, Banding fertilizer with corn seed (Kaiser, Lamb & Vetsch, reviewed 2023).'
    },
    superu: {
      reason: 'SuperU is urea (46-0-0) with NBPT & DCD; treated as dry urea for seed safety.',
      source: 'UMN Fertilizing Corn in Minnesota, Rev. 2025, COR-12; UMN “Fertilizer urea,” reviewed 2021; SF1751 urea caution. ESN coating and SuperU inhibitors are not exceptions.'
    },
    esn: {
      reason: 'ESN is polymer-coated urea; treated as urea for seed safety ',
      source: 'UMN Fertilizing Corn in Minnesota, Rev. 2025, COR-12; UMN “Fertilizer urea,” reviewed 2021. ESN coating is not an in-furrow exception.'
    },
    arctics: {
      reason: 'Arctic S is urea-based with micronized elemental S; treated as urea for seed safety.',
      source: 'UMN Fertilizing Corn in Minnesota, Rev. 2025, COR-12; UMN “Fertilizer urea,” reviewed 2021; treated as urea-based.'
    },
    ams: {
      reason: 'Keep AMS out of the corn seed furrow. AMS may be placed with small-grain seed only inside the seed-placed cap.',
      source: 'Kaiser, UMN, 2009–2011 (2013 summary); UMN banding, reviewed 2023, Table 6; SF723, Rev. July 2023, p. 7.',
      allowInFurrowCrops: 'small-grain'
    },
    ats: {
      reason: 'Do not place ammonium thiosulfate in contact with the seed.',
      source: 'UMN Extension, Banding fertilizer with corn seed: thiosulfate ion is highly damaging; ATS can liberate free ammonia. SDSU Fertilizer Recommendations Guide (EC750): urea, UAN and ATS should NOT be in contact with the seed.'
    },
    uan28: {
      reason: 'UAN should not be placed in contact with the seed.',
      source: 'SDSU EC750 (urea, UAN and ATS not with the seed). UMN: use UAN on the surface or banded at least one inch from the seed.'
    },
    uan32: {
      reason: 'UAN should not be placed in contact with the seed.',
      source: 'SDSU EC750; UMN Banding fertilizer with corn seed.'
    },
    nh3: {
      reason: 'Anhydrous ammonia is never placed in the seed furrow.',
      source: 'Standard agronomic practice; NH3 is an injected product (catalog inBlend=false).'
    },
    kts: {
      reason: 'Do not place potassium thiosulfate in contact with the seed. KTS is allowed in 2×2 or a band with at least 1 inch of soil between fertilizer and seed.',
      source: 'UMN Fertilizing Corn in Minnesota, Rev. 2025, COR-12; UMN banding, reviewed 2023 (thiosulfate section); SF723, p. 7; SF713, p. 10.'
    },
    tiger90: {
      reason: 'Elemental S is not placed in contact with the seed and is not used to correct a same-year S deficiency.',
      source: 'NDSU SF882: do not use elemental S to correct a same-year S deficiency.'
    }
  };

  // Preferred current-year S sources, in fill order, when several are selected.
  const S_FILL_PRIORITY = ['ams', 'ats', 'kts', 'sul4r', 'supercal', 'poly4', 'pkplus'];

  const K_FILL_PRIORITY = ['potash', 'kts', 'poly4', 'pkplus'];

  function getCatalog(input) {
    let base = null;
    if (input && Array.isArray(input.catalog) && input.catalog.length) base = input.catalog;
    else if (root.DFCCatalog && Array.isArray(root.DFCCatalog.PRODUCT_CATALOG)) {
      base = root.DFCCatalog.PRODUCT_CATALOG;
    } else {
      try {
        if (typeof require === 'function') {
          const mod = require('../dfc-catalog.js');
          if (mod && Array.isArray(mod.PRODUCT_CATALOG)) base = mod.PRODUCT_CATALOG;
        }
      } catch (e) { /* browser, or catalog not beside this file */ }
    }
    if (!base) throw new Error('PRODUCT_CATALOG is not available. Load dfc-catalog.js first.');
    return mergeReviewCatalog(base);
  }

  function findInCatalog(catalog, idOrName) {
    if (!idOrName) return null;
    const key = String(idOrName);
    return catalog.find(function (p) { return p.id === key || p.name === key; }) || null;
  }

  function num(v) {
    if (v == null || v === '') return 0;
    const n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function round1(v) {
    return Math.round(v * 10) / 10;
  }

  function round2(v) {
    return Math.round(v * 100) / 100;
  }

  function cloneNut(src) {
    const o = { n: 0, p2o5: 0, k2o: 0, s: 0, zn: 0, cl: 0, limeEnp: 0 };
    if (!src) return o;
    o.n = num(src.n);
    o.p2o5 = num(src.p2o5 != null ? src.p2o5 : src.p);
    o.k2o = num(src.k2o != null ? src.k2o : src.k);
    o.s = num(src.s != null ? src.s : src.rate);
    o.zn = num(src.zn);
    o.cl = num(src.cl);
    o.limeEnp = num(src.limeEnp != null ? src.limeEnp : src.enp);
    return o;
  }

  function addNut(a, b) {
    NUTRIENTS.forEach(function (k) { a[k] = (a[k] || 0) + (b[k] || 0); });
    a.limeEnp = (a.limeEnp || 0) + (b.limeEnp || 0);
    return a;
  }

  function pct(product, key) {
    if (key === 'p2o5') return num(product.p);
    if (key === 'k2o') return num(product.k);
    return num(product[key]);
  }

  // Current-year plant-available S fraction of the listed S analysis.
  function availableSPct(product) {
    const listed = num(product.s);
    if (listed <= 0) return 0;
    if (product.sForm === 'elemental') return 0;
    if (product.sForm === 'mixed') return listed * 0.5; // Croplex default, UNVERIFIED
    return listed; // sulfate, thiosulfate, or unspecified (treat as available)
  }

  function nutrientsFromLb(product, rateLb) {
    const out = { n: 0, p2o5: 0, k2o: 0, s: 0, zn: 0, cl: 0, limeEnp: 0 };
    if (!product || !(rateLb > 0)) return out;
    out.n = rateLb * pct(product, 'n') / 100;
    out.p2o5 = rateLb * pct(product, 'p2o5') / 100;
    out.k2o = rateLb * pct(product, 'k2o') / 100;
    out.s = rateLb * availableSPct(product) / 100;
    out.zn = rateLb * pct(product, 'zn') / 100;
    out.cl = rateLb * pct(product, 'cl') / 100;
    if (product.id === 'pelllime') {
      out.limeEnp = (rateLb / 2000) * (product.enpPct ? (product.enpPct / 100) * 2000 : LIME_ENP_PER_TON);
    }
    return out;
  }

  function isLiquid(product) {
    return !!(product && product.liquid && num(product.lbPerGal) > 0);
  }

  function unitOf(product) {
    return isLiquid(product) ? 'gal/ac' : 'lb/ac';
  }

  function displayRate(product, rateLb) {
    if (!(rateLb > 0)) return 0;
    if (isLiquid(product)) return rateLb / num(product.lbPerGal);
    return rateLb;
  }

  function normalizePlacement(p) {
    const s = String(p || 'broadcast').toLowerCase().replace(/\s+/g, ' ').trim();
    // Drill seed-placed fertilizer counts as in-furrow.
    if (s === 'in-furrow' || s === 'infurrow' || s === 'in furrow' || s === 'pop-up' || s === 'popup' || s === 'seed'
        || s === 'drill' || s === 'seed-placed' || s === 'seed placed' || s === 'with the seed' || s === 'with-seed'
        || s === 'in-furrow / with the seed' || s === 'in-furrow/with the seed' || s === 'with seed') {
      return 'in-furrow';
    }
    if (s === 'starter' || s === '2x2' || s === '2-by-2' || s === '2 by 2' || s === 'sideband' || s === 'side-band' || s === 'starter/2x2' || s === 'starter / 2x2' || s === 'starter / 2×2') {
      return 'starter';
    }
    return 'broadcast';
  }

  function stateKey(options) {
    const s = String((options && (options.state || options.soilState)) || 'nd').toLowerCase().replace(/^soil/, '');
    if (s === 'mn' || s === 'minnesota') return 'mn';
    return 'nd';
  }

  function isDrillCrop(crop) {
    return isSmallGrain(crop) || crop === 'canola' || crop === 'flax' || crop === 'mustard';
  }

  function textureClass(t) {
    const s = String(t || '').toLowerCase().replace(/[_-]+/g, ' ').trim();
    if (/loamy sand/.test(s)) return 'loamy-sand';
    if (/sandy loam/.test(s)) return 'sandy-loam';
    if (/sandy clay loam/.test(s)) return 'sandy-clay-loam';
    if (/silty clay loam/.test(s)) return 'silty-clay-loam';
    if (/silt loam/.test(s)) return 'silt-loam';
    if (/clay loam/.test(s)) return 'clay-loam';
    if (s === 'sand' || s === 'sandy' || s === 'coarse' || s === 'light') return 'loamy-sand';
    if (/\bclay\b/.test(s) && !/loam/.test(s)) return 'clay';
    if (s === 'heavy') return 'clay';
    if (/silt/.test(s)) return 'silt-loam';
    if (s === 'medium' || /loam/.test(s) || !s) return 'loam';
    return 'loam';
  }

  function canolaTexture(t) {
    const c = textureClass(t);
    if (c === 'loamy-sand' || c === 'sandy-loam') return 'light';
    if (c === 'clay' || c === 'clay-loam' || c === 'silty-clay-loam') return 'heavy';
    return 'medium';
  }

  function canolaOpener(opener) {
    const s = String(opener || 'double-disc').toLowerCase();
    if (/sweep/.test(s)) return 'sweep';
    if (/hoe|spoon/.test(s)) return 'hoe';
    return 'disc';
  }

  function nearestListedSpacing(spacings, spacing) {
    const keys = spacings.slice().sort(function (a, b) { return a - b; });
    let best = keys[0], bestD = Math.abs(spacing - best);
    keys.forEach(function (k) {
      const d = Math.abs(spacing - k);
      if (d < bestD) { best = k; bestD = d; }
    });
    return best;
  }

  // SF1751 Table 2, double-disc (~10–20% SU), lb N / N+K2O (SF1448 Table 4).
  //
  const SF1751_T2_DOUBLE_DISC = {
    'loamy-sand': 5,
    'sandy-loam': 10,
    'sandy-clay-loam': 15,
    'loam': 20,
    'silt-loam': 25,
    'silty-clay-loam': 30,
    'clay-loam': 35,
    'clay': 40
  };

  // SF1122 Table 3, maximum seed-placed N+K2O, lb/ac.
  const SF1122_T3 = {
    light:  { disc: { 6: 5,  9: 0,  12: 0  }, hoe: { 6: 20, 9: 15, 12: 10 }, sweep: { 6: 30, 9: 20, 12: 15 } },
    medium: { disc: { 6: 10, 9: 5,  12: 5  }, hoe: { 6: 25, 9: 20, 12: 15 }, sweep: { 6: 35, 9: 25, 12: 20 } },
    heavy:  { disc: { 6: 15, 9: 10, 12: 5  }, hoe: { 6: 35, 9: 25, 12: 20 }, sweep: { 6: 45, 9: 30, 12: 25 } }
  };

  // SF717 Table 2 (Alberta Ag 2002, adopted in NDSU Nov 2022), disc/knife, lb N (not N+K2O).
  const SF717_T2_DISC = {
    'loamy-sand': { 6: 10, 9: 5,  12: 0 },
    'sandy-loam': { 6: 10, 9: 5,  12: 0 },
    'loam':       { 6: 15, 9: 10, 12: 5 },
    'silt-loam':  { 6: 15, 9: 10, 12: 5 },
    'sandy-clay-loam': { 6: 15, 9: 10, 12: 5 },
    'silty-clay-loam': { 6: 15, 9: 10, 12: 5 },
    'clay-loam':  { 6: 15, 9: 10, 12: 5 },
    'clay':       { 6: 20, 9: 15, 12: 10 }
  };

  // UMN Table 6 advisory (loam, high vs low moisture) — advisory only, does not replace the cap.
  const UMN_TABLE6_ADVISORY = {
    app: 'UMN Table 6 advisory for 10-34-0 (loam): up to about 8.4 gal/ac at high moisture (~9.8 lb N), lower if moisture is limiting. The encoded limit remains the 10/4 lb N+K₂O cap.',
    map: 'UMN Table 6 advisory for MAP (loam): up to about 73.7 lb/ac at high moisture (~8.1 lb N). The encoded limit remains the 10/4 lb N+K₂O cap.',
    potash: 'UMN Table 6 advisory for KCl (loam): up to about 16.6 lb/ac at high moisture (10 lb K₂O). The encoded limit remains the 10/4 lb N+K₂O cap.'
  };

  function cropKey(options) {
    return String((options && options.crop) || 'corn').toLowerCase().trim();
  }

  function isSmallGrain(crop) {
    return !!SMALL_GRAINS[crop];
  }

  // NDSU SF1751 / SF1448 low-end N+K2O caps for a double-disc (1" spread)
  // opener, which is the conservative default when the opener is unknown.
  // SF1751's HTML table is titled "lb N/Ac"; SF1448 and later NDSU crop
  // circulars present the same numbers as N+K2O. This copy uses N+K2O
  // (more conservative when K is in the furrow). Confirmed,
  const SF1751_DOUBLE_DISC = {
    6: [20, 30],
    7.5: [19, 28],
    10: [17, 23],
    12: [15, 20]
  };

  const SF1751_HOE = { // 2–3" seed spread, low end of published ranges
    6: [32, 58],
    7.5: [27, 48],
    10: [23, 40],
    12: [20, 34]
  };

  function nearestTableKey(table, spacing) {
    const keys = Object.keys(table).map(Number).sort(function (a, b) { return a - b; });
    if (!keys.length) return null;
    let best = keys[0];
    let bestD = Math.abs(spacing - best);
    keys.forEach(function (k) {
      const d = Math.abs(spacing - k);
      if (d < bestD) { best = k; bestD = d; }
    });
    return best;
  }

  /**
   * In-furrow / with-the-seed cap, plus the citation used.
   * Crop-specific NDSU/UMN numbers.
   * The corn 10/4 default is not used for other crops.
   */
  function inFurrowSaltLimit(options) {
    const opt = options || {};
    const crop = cropKey(opt);
    const state = stateKey(opt);
    const tex = textureClass(opt.soilTexture);
    const textureKnown = !!(opt.soilTexture && String(opt.soilTexture).trim());
    const sandy = tex === 'loamy-sand' || tex === 'sandy-loam' || /sand|coarse/.test(String(opt.soilTexture || '').toLowerCase());
    const opener = String(opt.opener || 'double-disc').toLowerCase();
    const hoe = /hoe/.test(opener);
    const noteAdam = ' ';

    if (crop === 'corn' || crop === 'maize') {
      // Confirm: 10 loam / 4 sand, not scaled by row width.
      // Numeric source is UMN banding (2023) and UMN corn 2025; SF722 has no numeric table (item 11.8).
      const spacing = num(opt.rowSpacingIn) || 30;
      const limit = (tex === 'loamy-sand' || tex === 'sandy-loam' || (sandy && tex !== 'sandy-clay-loam' && tex !== 'loam')) ? 4 : 10;
      // "sandy" generic and loamy sand / sandy loam → 4. Loam and finer → 10.
      const isSandyCap = limit === 4;
      return {
        limit: isSandyCap ? 4 : 10,
        unit: 'lb N+K2O/ac',
        cropGroup: 'corn',
        rowSpacingIn: spacing,
        soilTexture: isSandyCap ? 'sandy' : 'loam',
        source: (isSandyCap
          ? 'UMN Extension, Banding fertilizer with corn seed (reviewed 2023) and UMN Fertilizing Corn in Minnesota, Rev. 2025, COR-12: “For sandy soils, do not apply more than 4 pounds of N+K2O.” Not scaled by row width (UMN Table 6 has no row-width columns; SDSU scaling is not the ND/MN default). SF722 does not itself set this number.'
          : 'UMN Extension, Banding fertilizer with corn seed (reviewed 2023) and UMN Fertilizing Corn in Minnesota, Rev. 2025, COR-12: no more than 10 lb/ac N+K2O in the furrow for corn on loam. Not scaled by row width. SF722 has no numeric seed-row salt table.') + noteAdam,
        unverified: false
      };
    }

    if (isSmallGrain(crop)) {
      // Table 1 low end vs Table 2 texture; use the more restrictive.
      // 7" is not a Table 1 column — use the 7.5" published column.
      const spacingIn = num(opt.rowSpacingIn) || 6;
      const usedSeven = spacingIn === 7;
      const spacing = usedSeven ? 7.5 : spacingIn;
      const table = hoe ? SF1751_HOE : SF1751_DOUBLE_DISC;
      const key = nearestTableKey(table, spacing);
      const range = table[key];
      const table1 = range[0];
      let table2 = null;
      let table2Note = '';
      if (!hoe) {
        if (textureKnown) {
          table2 = SF1751_T2_DOUBLE_DISC[tex];
          if (table2 == null) table2 = SF1751_T2_DOUBLE_DISC.loam;
        } else {
          table2Note = 'Texture was not given; Table 1 low end was used. SF1751 Table 2 would be 5 lb on loamy sand and 10 lb on sandy loam (double-disc).';
        }
      } else {
        table2Note = 'SF1751 Table 2 hoe columns were not encoded; Table 1 hoe low end was used (conservative if the soil is finer, but Table 2 may be lower on sand).';
      }
      const limit = (table2 != null) ? Math.min(table1, table2) : table1;
      const notes = [
        'SF1751 (Aug 2023) and SF712 (Sept 2022) title these numbers as lb N/ac; this tool uses the same numbers as N+K₂O per SF1448 Tables 3–4 and SF723 Table 7, which is more conservative when K is seed-placed.',
        'Cap is the more restrictive of Table 1 (spacing/opener, low end) and Table 2 (texture, double-disc).' + noteAdam
      ];
      if (usedSeven) notes.push('7-inch is not a Table 1 column; the 7.5-inch published column was used.');
      if (table2Note) notes.push(table2Note);
      return {
        limit: limit,
        range: range,
        table1: table1,
        table2: table2,
        unit: 'lb N+K2O/ac',
        cropGroup: 'small-grain',
        rowSpacingIn: spacingIn,
        opener: hoe ? 'hoe' : 'double-disc',
        tableKeyIn: key,
        soilTexture: tex,
        source: 'NDSU SF1751, reviewed Aug 2023, Tables 1–2; SF1448, reviewed Feb 2023, Tables 3–4; SF723, Rev. July 2023, Table 7.' + noteAdam,
        unverified: false,
        note: notes.join(' ')
      };
    }

    if (crop === 'soybean') {
      return {
        limit: 0,
        unit: 'lb N+K2O/ac',
        cropGroup: 'soybean',
        rowSpacingIn: num(opt.rowSpacingIn) || 30,
        source: 'NDSU SF1164, Rev. Nov 2019, p. 4: no fertilizer P with the seed. UMN Soybean fertilizer guidelines, reviewed 2026, “Air seeding and fertilizing”: any fertilizer in contact with soybean seed in a narrow band reduces stand. 0 NPK in-furrow at all row spacings in ND and MN. Seed-placed ortho-ortho-FeEDDHA for IDC is an iron chelate, not an NPK starter, and is not blocked by this cap.' + noteAdam,
        unverified: false
      };
    }

    if (crop === 'sunflower') {
      return {
        limit: 0,
        unit: 'lb N+K2O/ac',
        cropGroup: 'sunflower',
        rowSpacingIn: num(opt.rowSpacingIn) || 30,
        source: 'NDSU SF713, Rev. Sept 2022, p. 10: P recommendation for sunflower in this region is zero; do not apply thiosulfate with the seed. Default 0 NPK in-furrow. Do not use the corn 10/4 default.' + noteAdam,
        unverified: false
      };
    }

    if (crop === 'canola' || crop === 'mustard') {
      if (state === 'mn') {
        return {
          limit: 0,
          unit: 'lb N+K2O/ac',
          cropGroup: 'canola',
          state: 'mn',
          source: 'UMN Canola fertilizer recommendations, reviewed 2024: “Do not apply fertilizer in contact with the seed at planting.” MN in-furrow cap = 0. SF1122 Table 3 is the ND rule, not applied in MN.' + noteAdam,
          unverified: false
        };
      }
      const spacingIn = num(opt.rowSpacingIn) || 12;
      const spacings = [6, 9, 12];
      const col = nearestListedSpacing(spacings, spacingIn);
      const texKey = canolaTexture(opt.soilTexture);
      const opKey = canolaOpener(opener);
      const limit = SF1122_T3[texKey][opKey][col];
      return {
        limit: limit,
        unit: 'lb N+K2O/ac',
        cropGroup: 'canola',
        state: 'nd',
        rowSpacingIn: spacingIn,
        tableKeyIn: col,
        soilTexture: texKey,
        opener: opKey,
        source: 'NDSU SF1122, reviewed Feb 2023, Table 3 (use the table, not the 10 lb prose). Default when opener is not given: disc/knife, 1" spread. Default 12" medium = 5 lb N+K₂O/ac.' + noteAdam,
        unverified: false
      };
    }

    if (crop === 'dry_bean' || crop === 'dry bean' || crop === 'drybean' || crop === 'edible bean' || crop === 'edible_bean') {
      if (state === 'mn') {
        return {
          limit: 0,
          unit: 'lb N/ac',
          cropGroup: 'dry-bean',
          state: 'mn',
          source: 'UMN dry edible bean fertilizer recommendations, BU-06240-8, 2023, p. DEB-4: “Do not apply any fertilizer in contact with the seed.” MN cap = 0.' + noteAdam,
          unverified: false
        };
      }
      // 2.5 gal 10-34-0 × 11.65 × 0.10 = 2.9 lb N, moist seedbed only (SF720).
      return {
        limit: 2.9,
        unit: 'lb N/ac',
        cropGroup: 'dry-bean',
        state: 'nd',
        source: 'NDSU SF720, reviewed Feb 2023, p. 3: up to 2.5 gal/ac of 10-34-0 or low-salt liquid starter with the seed if the seedbed is moist (2.5 × 11.65 × 0.10 = 2.9 lb N/ac). Not a 10 lb N+K₂O license. Prefer 2×2 in a dry seedbed. Do not use the corn 10/4 default.' + noteAdam,
        unverified: false,
        note: 'Use only if the seedbed is moist. '
      };
    }

    if (crop === 'flax') {
      const spacingIn = num(opt.rowSpacingIn) || 12;
      const col = nearestListedSpacing([6, 9, 12], spacingIn);
      const row = SF717_T2_DISC[tex] || SF717_T2_DISC.loam;
      const limit = row[col];
      const hoeNote = hoe ? ' Hoe/sweep columns of SF717 Table 2 were not encoded; the disc/knife cap was used (conservative).' : '';
      return {
        limit: limit,
        unit: 'lb N/ac',
        cropGroup: 'flax',
        rowSpacingIn: spacingIn,
        tableKeyIn: col,
        soilTexture: tex,
        source: 'NDSU SF717, reviewed Nov 2022, Table 2 (Alberta Ag 2002 figures adopted as the ND rule). Disc/knife, lb N (not N+K₂O). Default 12" loam disc = 5 lb N. Do not use the corn 10/4 default.' + hoeNote + noteAdam,
        unverified: !!hoe
      };
    }

    if (crop === 'potato') {
      return {
        limit: null,
        unit: 'lb N+K2O/ac',
        cropGroup: 'potato',
        source: 'NDSU SF715, Rev. March 2026, p. 5: thiosulfate should never contact the seed piece. No numeric on-the-seed-piece N+K₂O table was found. No corn 10/4 default is applied. Numeric in-furrow cap is UNVERIFIED.' + noteAdam,
        unverified: true,
        note: 'Keep thiosulfate off the seed piece. '
      };
    }

    if (crop === 'sugarbeet' || crop === 'sugar beet') {
      // 3 gal 10-34-0 = 3.5 lb N, stated practice/recommendation, not a published max.
      return {
        limit: 3.5,
        unit: 'lb N/ac',
        cropGroup: 'sugarbeet',
        source: 'NDSU SF714, reviewed Feb 2023, p. 3: most acres are treated with 3 gal/ac 10-34-0 in furrow (3 × 11.65 × 0.10 = 3.5 lb N). That is a stated practice, not a published maximum. Anything higher is flagged as above the circular’s stated starter rate (UNVERIFIED as a safety cap). Do not use the corn 10/4 default.' + noteAdam,
        unverified: true,
        note: '3.5 lb N is the circular’s stated starter rate, UNVERIFIED as a safety cap. '
      };
    }

    // Any other crop: do not invent a 10/4 corn default.
    return {
      limit: null,
      unit: 'lb N+K2O/ac',
      cropGroup: 'other',
      source: 'No NDSU/UMN numeric in-furrow cap was sourced for this crop. The corn 10/4 default is not applied. Numeric cap UNVERIFIED.' + noteAdam,
      unverified: true
    };
  }

  function starterNCap(options) {
    const crop = cropKey(options);
    const state = stateKey(options);
    if (crop === 'corn' || crop === 'maize') {
      const mnLabel = state === 'mn'
        ? ' If used for Minnesota corn, this 50 lb figure is NDSU SF722, not a UMN numeric cap (UMN publishes no 2×2 N number).'
        : '';
      return {
        limit: 50,
        unit: 'lb N/ac',
        source: 'NDSU SF722 (Soil Fertility Recommendations for Corn, revised Dec 2022, p. 7): in a 2-by-2 starter band, the N rate should be limited to 50 pounds per acre.' + mnLabel + '',
        unverified: false,
        label: state === 'mn' ? 'NDSU SF722, not a UMN numeric cap' : 'NDSU SF722'
      };
    }
    return {
      limit: null,
      unit: 'lb N/ac',
      source: 'No NDSU/UMN numeric 2x2 N cap was sourced for this crop. 2 inches of soil is the seed-safety principle.',
      unverified: true
    };
  }

  function bannedInFurrow(product, options) {
    if (!product) return null;
    const ban = BANNED_IN_FURROW[product.id] || null;
    if (!ban) return null;
    if (ban.allowInFurrowCrops === 'small-grain' && isSmallGrain(cropKey(options))) {
      return null; // AMS allowed with small-grain seed inside the cap
    }
    return ban;
  }

  function isSeedSafeInFurrow(product, options) {
    if (!product) return false;
    if (product.allowedPlacements && product.allowedPlacements.indexOf('in-furrow') < 0) return false;
    if (bannedInFurrow(product, options)) return false;
    if (product.sForm === 'elemental' || product.id === 'tiger90' || product.id === 'nh3') return false;
    const salt = inFurrowSaltLimit(options || {});
    if (salt && salt.limit === 0) {
      const unit = salt.unit || 'lb N+K2O/ac';
      if (saltFraction(product, unit) > 0) return false;
    }
    return true;
  }

  function isThiosulfate(product) {
    return !!(product && product.sForm === 'thiosulfate');
  }

  function saltFraction(product, unit) {
    // lb of the cap unit per lb of product
    if (unit === 'lb N/ac') return pct(product, 'n') / 100;
    return (pct(product, 'n') + pct(product, 'k2o')) / 100;
  }

  function emptyResult(flags) {
    return {
      ok: false,
      products: [],
      totals: cloneNut(),
      rec: cloneNut(),
      vsRec: {},
      flags: flags || [],
      unverified: [],
      summary: '',
      salt: null,
      starterCap: null,
      version: VERSION
    };
  }

  function makeLine(product, placement) {
    return {
      id: product.id,
      name: product.name,
      analysis: product.analysis,
      placement: placement,
      liquid: isLiquid(product),
      densityLbPerGal: isLiquid(product) ? num(product.lbPerGal) : null,
      sForm: product.sForm || null,
      rate: 0,
      unit: unitOf(product),
      rateLb: 0,
      supplied: cloneNut(),
      used: false,
      capped: false,
      flags: []
    };
  }

  function setLineRate(line, product, rateLb) {
    const lb = Math.max(0, rateLb);
    line.rateLb = lb;
    line.rate = displayRate(product, lb);
    line.supplied = nutrientsFromLb(product, lb);
    line.used = lb > 0.0001;
  }

  function remainingOf(rec, totals, key) {
    return Math.max(0, num(rec[key]) - num(totals[key]));
  }

  // Maximum additional lb of this product allowed by the current placement
  // budget (in-furrow N+K2O, or starter N for corn).
  function placementMaxLb(product, placement, ctx) {
    if (placement === 'in-furrow') {
      const ban = bannedInFurrow(product, ctx.options);
      if (ban) return { maxLb: 0, reason: 'banned', detail: ban };
      if (ctx.saltLimit == null) return { maxLb: Infinity, reason: null };
      const frac = saltFraction(product, ctx.saltUnit);
      const budget = Math.max(0, ctx.saltLimit - ctx.saltUsed);
      if (frac <= 0) return { maxLb: Infinity, reason: null };
      return { maxLb: budget / frac, reason: budget <= 0 ? 'salt-cap' : null };
    }
    if (placement === 'starter' && ctx.starterNLimit != null) {
      const nFrac = pct(product, 'n') / 100;
      const budget = Math.max(0, ctx.starterNLimit - ctx.starterNUsed);
      if (nFrac <= 0) return { maxLb: Infinity, reason: null };
      return { maxLb: budget / nFrac, reason: budget <= 0 ? 'starter-n-cap' : null };
    }
    return { maxLb: Infinity, reason: null };
  }

  function applyRate(line, product, wantLb, ctx) {
    const cap = placementMaxLb(product, line.placement, ctx);
    let lb = wantLb;
    if (lb > cap.maxLb + 1e-9) {
      lb = Math.max(0, cap.maxLb);
      line.capped = true;
      if (cap.reason === 'banned') {
        line.flags.push('Not used in-furrow: ' + cap.detail.reason + ' (' + cap.detail.source + ')');
      } else if (cap.reason === 'salt-cap' || (line.placement === 'in-furrow' && lb < wantLb)) {
        line.flags.push('In-furrow rate capped at the seed-safety limit of ' +
          ctx.saltLimit + ' lb N+K₂O/ac (' + (ctx.saltSource || 'see RULES.md') + ').');
      } else if (cap.reason === 'starter-n-cap' || (line.placement === 'starter' && lb < wantLb)) {
        line.flags.push('2×2 / starter N capped at ' + ctx.starterNLimit +
          ' lb N/ac (NDSU SF722, corn).');
      }
    }
    if (line.placement === 'in-furrow' && isThiosulfate(product) && !bannedInFurrow(product, ctx.options) && lb > 0) {
      line.flags.push('This product’s S is partly thiosulfate. ATS and KTS are banned in-furrow; 8-20-5-4S is allowed in-furrow only inside the N+K₂O seed-safety cap. Confirm the tag. ');
    }
    setLineRate(line, product, lb);
    const supplied = line.supplied;
    if (line.placement === 'in-furrow') {
      if (ctx.saltUnit === 'lb N/ac') ctx.saltUsed += supplied.n;
      else ctx.saltUsed += supplied.n + supplied.k2o;
    }
    if (line.placement === 'starter') {
      ctx.starterNUsed += supplied.n;
    }
    addNut(ctx.totals, supplied);
    return line;
  }

  function rateToFill(product, nutrientKey, remaining) {
    if (!(remaining > 0)) return 0;
    let p = 0;
    if (nutrientKey === 's') p = availableSPct(product);
    else p = pct(product, nutrientKey);
    if (!(p > 0)) return 0;
    return remaining / (p / 100);
  }

  function sortByPriority(lines, priorityIds) {
    return lines.slice().sort(function (a, b) {
      const ia = priorityIds.indexOf(a.id);
      const ib = priorityIds.indexOf(b.id);
      const pa = ia === -1 ? 1000 : ia;
      const pb = ib === -1 ? 1000 : ib;
      if (pa !== pb) return pa - pb;
      return a._order - b._order;
    });
  }

  function vsEntry(recVal, suppliedVal) {
    const rec = num(recVal);
    const supplied = num(suppliedVal);
    const delta = supplied - rec;
    const unmet = rec > 0 && (rec - supplied) > UNMET_TOLERANCE_LB;
    const oversupply = rec > 0 && ((delta > OVERSUPPLY_LB) || (delta > rec * OVERSUPPLY_PCT + 1e-9));
    return { rec: rec, supplied: supplied, delta: delta, unmet: unmet, oversupply: oversupply };
  }

  function recommendProducts(input) {
    input = input || {};
    let catalog;
    try {
      catalog = getCatalog(input);
    } catch (e) {
      return emptyResult([String(e.message || e)]);
    }

    const rec = cloneNut(input.rec || input);
    const options = input.options || {};
    const selectedIn = input.selected || input.products || [];
    const flags = [];
    const unverified = [];

    if (!selectedIn.length) {
      return emptyResult(['No products selected. Choose the DFC products to use, then the rates will be calculated from the nutrient rec.']);
    }

    const salt = inFurrowSaltLimit(options);
    const starter = starterNCap(options);
    if (salt.unverified) unverified.push(salt.note || salt.source);
    if (salt.note && salt.cropGroup === 'small-grain') unverified.push(salt.note);
    if (starter.unverified && (selectedIn.some(function (s) {
      return normalizePlacement(s.placement) === 'starter';
    }))) {
      unverified.push(starter.source);
    }

    const lines = [];
    const usedIds = {};
    const unknown = [];
    selectedIn.forEach(function (sel, i) {
      const id = typeof sel === 'string' ? sel : (sel.id || sel.name);
      const product = findInCatalog(catalog, id);
      if (!product) {
        unknown.push(id);
        return;
      }
      if (usedIds[product.id]) {
        flags.push(product.name + ' was listed more than once; the first placement was kept.');
        return;
      }
      usedIds[product.id] = true;
      const line = makeLine(product, normalizePlacement(sel.placement));
      line._order = i;
      line._product = product;
      lines.push(line);
    });
    if (unknown.length) {
      flags.push('Not in the DFC catalog (not added): ' + unknown.join(', ') +
        '. Grades come only from the price-list catalog. DAP stays off the list (Cole). Zinc sulfate is a review-copy Zn source only and is not on the DFC price list.');
    }
    if (!lines.length) {
      const r = emptyResult(flags);
      r.rec = rec;
      return r;
    }

    const ctx = {
      totals: cloneNut(),
      saltLimit: salt.limit, // may be null when no numeric cap is published
      saltUsed: 0,
      saltSource: salt.source,
      saltUnit: salt.unit || 'lb N+K2O/ac',
      starterNLimit: starter.limit,
      starterNUsed: 0,
      options: options
    };

    // Item 6b: do not cut banded P/K in the picker.
    flags.push('Incoming nutrient rec is used as given. The picker does not cut banded P or K (leave any band adjustment to the soil rec). ');

    // Item 11.1: starter / 2x2 on a drill crop is a separated band, not seed-placed.
    const drillCrop = isDrillCrop(cropKey(options));
    selectedIn.forEach(function (sel) {
      const place = normalizePlacement(typeof sel === 'string' ? 'broadcast' : sel.placement);
      if (drillCrop && place === 'starter') {
        flags.push('Starter / 2×2 on ' + cropKey(options) + ' means a band separated from the seed, not seed-placed fertilizer. Seed-placed / drill fertilizer must be the in-furrow / with-the-seed placement and uses the seed-placed cap. ');
      }
    });

    function unusedLines() {
      return lines.filter(function (l) { return !l.used; });
    }

    function fillNutrient(key, candidates) {
      candidates.forEach(function (line) {
        const remain = remainingOf(rec, ctx.totals, key);
        if (!(remain > UNMET_TOLERANCE_LB / 4)) return;
        const product = line._product;
        const want = rateToFill(product, key, remain);
        if (!(want > 0)) return;
        if (line.placement === 'in-furrow' && bannedInFurrow(product, options)) {
          applyRate(line, product, want, ctx); // records the ban, rate 0
          return;
        }
        applyRate(line, product, want, ctx);
      });
    }

    // 1. Lime (independent of NPK). Only Pell Lime is in the catalog.
    const limeRec = rec.limeEnp;
    if (limeRec > 0) {
      const limeLine = lines.find(function (l) { return l.id === 'pelllime'; });
      if (limeLine) {
        const tons = limeRec / LIME_ENP_PER_TON;
        applyRate(limeLine, limeLine._product, tons * 2000, ctx);
      }
    }

    // 2. Fill Zn from zinc sulfate when selected.
    // Credits S toward the S rec. Broadcast and banded (starter / 2x2) only.
    const znSources = unusedLines().filter(function (l) {
      return l.id === 'zincsulfate';
    }).sort(function (a, b) { return a._order - b._order; });
    znSources.forEach(function (line) {
      const product = line._product;
      if (product.gradeNote) line.flags.push(product.gradeNote + '. Price: Call.');
      if (line.placement === 'in-furrow') {
        line.flags.push('Zinc sulfate is not used in-furrow. Use broadcast or starter / 2×2 only.');
        flags.push('Zinc sulfate is not used in-furrow. Rate not applied.');
        return;
      }
      if (!(rec.zn > UNMET_TOLERANCE_LB / 4)) return;
      const remain = remainingOf(rec, ctx.totals, 'zn');
      if (!(remain > UNMET_TOLERANCE_LB / 4)) return;
      const want = rateToFill(product, 'zn', remain);
      if (want > 0) applyRate(line, product, want, ctx);
    });

    // 3. Fill P2O5 from selected P sources, in the user's selection order.
    // When Zn is in the rec, rank 40 Rock first among *selected* P sources so
    // incidental Zn is credited. Do not raise the P rate to chase Zn (D1).
    //
    const pSources = unusedLines().filter(function (l) { return pct(l._product, 'p2o5') > 0; });
    pSources.sort(function (a, b) {
      function placeGroup(l) { return normalizePlacement(l.placement) === 'in-furrow' ? 0 : 1; }
      const ga = placeGroup(a), gb = placeGroup(b);
      if (ga !== gb) return ga - gb;
      function rank(l) {
        const place = normalizePlacement(l.placement);
        if (place === 'in-furrow') {
          if (l.id === 'app') return 0;       // 10-34-0 default in-furrow P
          if (l.id === 'optigold') return 1;  // sulfate-S in-furrow alternative
          return 10 + (l._order || 0);
        }
        if (rec.zn > 0 && l.id === 'rock40') return 0;
        if (l.id === 'map') return 1;         // MAP default broadcast P
        if (l.id === 'rock40') return 2;
        return 10 + (l._order || 0);
      }
      const ra = rank(a), rb = rank(b);
      if (ra !== rb) return ra - rb;
      return a._order - b._order;
    });
    if (rec.zn > 0 && pSources.some(function (l) { return l.id === 'rock40'; })) {
      flags.push('40 Rock was ranked first among selected broadcast P sources because Zn is in the rec. The P rate is not raised to meet the Zn rec, and 40 Rock is not treated as filling a 10 lb Zn rec (D1). In-furrow Zn, if needed, is a starter chelate, not 40 Rock at a fertilizer rate.');
    }
    fillNutrient('p2o5', pSources);

    // 3. Fill remaining S from current-year S sources (not elemental).
    const sSources = unusedLines().filter(function (l) { return availableSPct(l._product) > 0; });
    fillNutrient('s', sortByPriority(sSources, S_FILL_PRIORITY));

    // 4. Fill remaining K2O.
    const kSources = unusedLines().filter(function (l) { return pct(l._product, 'k2o') > 0; });
    fillNutrient('k2o', sortByPriority(kSources, K_FILL_PRIORITY));

    // 5. Fill remaining Cl from Am-Chlor only. Do not auto-raise potash
    // past the K rec to chase Cl.
    // Incidental Cl already credited when potash filled K is kept.
    const clSources = unusedLines().filter(function (l) { return l.id === 'amchlor'; });
    fillNutrient('cl', clSources);
    if (rec.cl > UNMET_TOLERANCE_LB && remainingOf(rec, ctx.totals, 'cl') > UNMET_TOLERANCE_LB) {
      const potashLine = lines.find(function (l) { return l.id === 'potash'; });
      if (!lines.some(function (l) { return l.id === 'amchlor'; })) {
        flags.push('Cl rec is not filled: Am-Chlor was not selected. Potash is not auto-raised past the K rec to chase Cl (that would oversupply K and, if seed-placed, would count against the N+K₂O cap). ');
      } else if (potashLine) {
        flags.push('Remaining Cl after Am-Chlor is still short. Potash is not auto-raised past the K rec to chase Cl. ');
      }
    }

    // 6. Fill remaining N from unused N sources. Already-used products
    //    (MAP, AMS, …) have already credited their N; we do not bump them.
    const nSources = unusedLines().filter(function (l) {
      if (pct(l._product, 'n') <= 0) return false;
      if (l.id === 'pelllime') return false;
      return true;
    }).sort(function (a, b) { return a._order - b._order; });
    fillNutrient('n', nSources);

    // Flags for mixed / elemental S on selected products
    lines.forEach(function (line) {
      const p = line._product;
      if (p.sForm === 'elemental' && rec.s > 0 && !line.used) {
        line.flags.push('Elemental S is not used to fill a same-year S deficiency (NDSU SF882). A sulfate or thiosulfate source is needed for this year’s S rec.');
      }
      if (p.sForm === 'mixed' && line.used) {
        line.flags.push('UNVERIFIED: only half of listed S was credited as current-year sulfate (MES10-type split). Confirm the tag before treating all listed S as available. The 50% credit stays UNVERIFIED until the current Croplex tag is in hand. ');
        unverified.push(p.name + ': mixed S form, 50% current-year credit is an interim default and stays UNVERIFIED. ');
      }
      if (p.id === 'potash' && line.used) {
        line.flags.push('Cl from potash is credited at the catalog 50% (NDSU SF882 planning figure: muriate of potash contains approximately 50% Cl), not the 0.47 pure-KCl factor. Neither is a DFC guaranteed analysis. ');
      }
      if (p.id === 's6246' && line.placement === 'in-furrow' && line.used) {
        line.flags.push('DFC 6-24-6’s K source is UNCONFIRMED; do not assume the Table 3 salt index of 11.5 for a potassium-phosphate 6-24-6. ');
        unverified.push('6-24-6 K source UNCONFIRMED. ');
      }
      if (p.id === 's82054' && line.placement === 'in-furrow' && line.used) {
        const frac = saltFraction(p, salt.unit || 'lb N+K2O/ac');
        const dens = num(p.lbPerGal);
        let capTxt = 'In-furrow 8-20-5-4S counts its N and K₂O (' + round1(frac * 100) + '% of product weight) against the seed-safety cap of ' +
          (salt.limit == null ? 'an unpublished' : salt.limit + ' lb ' + (salt.unit === 'lb N/ac' ? 'N' : 'N+K₂O')) + '/ac.';
        if (salt.limit != null && frac > 0 && dens > 0) {
          capTxt += ' On its own that is at most ' + round2(salt.limit / frac / dens) + ' gal/ac.';
        }
        line.flags.push(capTxt + ' The DFC tag’s label rate and thiosulfate vs sulfate S split are not confirmed. ');
      }
      if (line.placement === 'in-furrow' && line.used && UMN_TABLE6_ADVISORY[p.id] && (cropKey(options) === 'corn' || cropKey(options) === 'maize')) {
        line.flags.push(UMN_TABLE6_ADVISORY[p.id] + ' ');
      }
      if (!line.used) {
        line.flags.push('Selected but not used in the blend.');
        flags.push(p.name + ' was selected but not used.');
      }
    });

    // Nutrient vs rec
    const vsRec = {
      n: vsEntry(rec.n, ctx.totals.n),
      p2o5: vsEntry(rec.p2o5, ctx.totals.p2o5),
      k2o: vsEntry(rec.k2o, ctx.totals.k2o),
      s: vsEntry(rec.s, ctx.totals.s),
      zn: vsEntry(rec.zn, ctx.totals.zn),
      cl: vsEntry(rec.cl, ctx.totals.cl),
      limeEnp: vsEntry(rec.limeEnp, ctx.totals.limeEnp)
    };

    const labels = {
      n: 'N', p2o5: 'P₂O₅', k2o: 'K₂O', s: 'S', zn: 'Zn', cl: 'Cl', limeEnp: 'lime ENP'
    };
    Object.keys(vsRec).forEach(function (k) {
      const v = vsRec[k];
      const asked = num(rec[k]) > 0;
      // Unmet and oversupply flags apply only to nutrients that were requested.
      // Incidental credits (Cl from potash, N from MAP) are not flagged when that rec is 0.
      if (v.unmet && asked) {
        flags.push(labels[k] + ' rec of ' + round1(v.rec) + ' lb/ac is not met (supplied ' +
          round1(v.supplied) + ' lb/ac). No selected product can fill the rest, or a placement limit stopped the rate.');
      }
      if (v.oversupply && asked) {
        flags.push(labels[k] + ' is oversupplied: ' + round1(v.supplied) + ' lb/ac vs rec ' +
          round1(v.rec) + ' (excess ' + round1(v.delta) + ' lb/ac).');
      }
    });

    if (ctx.saltUsed > 0 || lines.some(function (l) { return l.placement === 'in-furrow'; })) {
      if (salt.unverified) {
        flags.push('In-furrow salt limit for this crop is UNVERIFIED: ' + (salt.note || salt.source));
      }
    }

    const usedLines = lines.filter(function (l) { return l.used; });
    const parts = usedLines.map(function (l) {
      const r = isLiquid(l._product) ? round2(l.rate) : round1(l.rate);
      return r + ' ' + l.unit.replace('/ac', '') + ' ' + l.name;
    });
    const summary = parts.length
      ? parts.join(' + ') + ' per acre'
      : 'No product rates were calculated.';

    // Strip internal refs before returning
    const publicLines = lines.map(function (l) {
      return {
        id: l.id,
        name: l.name,
        analysis: l.analysis,
        placement: l.placement,
        liquid: l.liquid,
        densityLbPerGal: l.densityLbPerGal,
        sForm: l.sForm,
        rate: l.rate,
        unit: l.unit,
        rateLb: l.rateLb,
        supplied: l.supplied,
        used: l.used,
        capped: l.capped,
        flags: l.flags
      };
    });

    return {
      ok: flags.every(function (f) { return !/is not met/.test(f); }),
      products: publicLines,
      totals: ctx.totals,
      rec: rec,
      vsRec: vsRec,
      flags: flags,
      unverified: unverified,
      summary: summary,
      salt: {
        limit: salt.limit,
        applied: ctx.saltUsed,
        unit: salt.unit,
        source: salt.source,
        range: salt.range || null,
        unverified: !!salt.unverified,
        note: salt.note || null
      },
      starterCap: {
        limit: starter.limit,
        applied: ctx.starterNUsed,
        unit: starter.unit,
        source: starter.source,
        unverified: !!starter.unverified
      },
      version: VERSION
    };
  }

  /**
   * Pull a flat nutrient rec from a DFCSoilRates.compute() result so this
   * picker can be slotted under the soil tab later without editing soil-ui.js
   * in this review copy. Midpoint is used when the soil tool returned a range.
   */
  function resolveNutrient(obj, primary, alt) {
    const out = { value: 0, basis: 'none', range: null };
    if (!obj) return out;
    if (Array.isArray(obj.range) && obj.range.length >= 2) {
      out.range = [num(obj.range[0]), num(obj.range[1])];
    }
    if (obj[primary] != null && obj[primary] !== '') {
      out.value = num(obj[primary]);
      out.basis = 'rate';
      return out;
    }
    if (alt && obj[alt] != null && obj[alt] !== '') {
      out.value = num(obj[alt]);
      out.basis = 'typical';
      return out;
    }
    if (out.range) {
      out.value = (out.range[0] + out.range[1]) / 2;
      out.basis = 'midpoint';
      return out;
    }
    return out;
  }

  function recResolutionFromSoilOutput(out) {
    const zn = (out && (out.zn || (out.micros && out.micros.zn))) || {};
    return {
      n: resolveNutrient(out && out.n, 'n', 'typical'),
      p2o5: resolveNutrient(out && out.p, 'p'),
      k2o: resolveNutrient(out && out.k, 'k'),
      s: resolveNutrient(out && out.s, 'rate'),
      zn: resolveNutrient(zn, 'zn'),
      cl: resolveNutrient(out && out.cl, 'cl'),
      limeEnp: resolveNutrient(out && out.lime, 'enp')
    };
  }

  function formatRecResolution(info, label) {
    if (!info || !info.range) return '';
    const why = info.basis === 'typical' ? 'typical'
      : info.basis === 'midpoint' ? 'midpoint'
      : info.basis === 'rate' ? 'recommended rate'
      : String(info.basis || '');
    return label + ' rec ' + info.range[0] + '–' + info.range[1] + ' lb; products sized to ' + round1(info.value) + ' lb (' + why + ')';
  }

  function describeRecResolution(out) {
    const labels = { n: 'N', p2o5: 'P₂O₅', k2o: 'K₂O', s: 'S', zn: 'Zn', cl: 'Cl', limeEnp: 'Lime (ENP)' };
    const res = recResolutionFromSoilOutput(out);
    const notes = [];
    Object.keys(labels).forEach(function (k) {
      const text = formatRecResolution(res[k], labels[k]);
      if (text) notes.push({ key: k, text: text, value: res[k].value, basis: res[k].basis, range: res[k].range });
    });
    return notes;
  }

  function recFromSoilOutput(out) {
    const res = recResolutionFromSoilOutput(out);
    return {
      n: res.n.value,
      p2o5: res.p2o5.value,
      k2o: res.k2o.value,
      s: res.s.value,
      zn: res.zn.value,
      cl: res.cl.value,
      limeEnp: res.limeEnp.value
    };
  }

  const api = {
    VERSION: VERSION,
    LIME_ENP_PER_TON: LIME_ENP_PER_TON,
    BANNED_IN_FURROW: BANNED_IN_FURROW,
    recommendProducts: recommendProducts,
    recFromSoilOutput: recFromSoilOutput,
    isSeedSafeInFurrow: isSeedSafeInFurrow,
    recResolutionFromSoilOutput: recResolutionFromSoilOutput,
    describeRecResolution: describeRecResolution,
    formatRecResolution: formatRecResolution,
    inFurrowSaltLimit: inFurrowSaltLimit,
    starterNCap: starterNCap,
    nutrientsFromLb: nutrientsFromLb,
    availableSPct: availableSPct,
    normalizePlacement: normalizePlacement,
    displayRate: displayRate,
    unitOf: unitOf,
    isLiquid: isLiquid,
    mergeReviewCatalog: mergeReviewCatalog,
    PICKER_EXTRA_PRODUCTS: PICKER_EXTRA_PRODUCTS,
    REVIEW_EXTRA_PRODUCTS: REVIEW_EXTRA_PRODUCTS,
    COLE_ZN_CONFIRM: COLE_ZN_CONFIRM,
    ADAM_NOTE: ADAM_NOTE
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DFCProductRates = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

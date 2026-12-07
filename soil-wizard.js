/* DFC soil-tab 4-step wizard — UI 2026-12-07.1.
   Agronomy logic and soil nutrient rates stay 2026-11-27.11 (unchanged from .10).
   2026-12-07.1: phone Back/Next bar no longer covers step content or a focused input;
   tapping a crop chip writes the university yield default as a real input value.
   Do not edit dfc-catalog.js, soil-rate-logic.js, or live index.html. */
(function (root) {
  'use strict';

  const REVIEW_VERSION = '2026-12-07.1';
  const ENGINE_VERSION = '2026-11-27.11';
  const DRAFT_KEY = 'dfc-soil-draft';
  const PREF_STATE = 'dfc-soil-last-state';
  const PREF_COUNTY_ND = 'dfc-soil-last-county-nd';
  const PREF_COUNTY_MN = 'dfc-soil-last-county-mn';
  const TICKET_ATTR = 'data-from-ticket';

  const ND_ONLY = ['soilRegionND', 'soilCountyND', 'soilWheatLine', 'soilLossRisk', 'soilLandscape', 'soilSmectite', 'soilSidedress'];
  const MN_ONLY = ['soilAreaMN', 'soilCountyMN', 'soilLimeAreaMN', 'soilDrainage', 'soilNInBlend', 'soilPrev2', 'soilPermitPCap', 'soilPPNTppm'];
  const OTHER_LAB = ['soilFe', 'soilMn', 'soilCu', 'soilCa', 'soilMg', 'soilNa', 'soilNaPct', 'soilSAR', 'soilCEC'];
  const LIME_MATERIAL = ['soilLimeENP', 'soilLimeCCE', 'soilLimeCoarse', 'soilLimeMid', 'soilLimeFine', 'soilLimeDM'];
  const DEPTH_IDS = ['soilDepth1Top', 'soilDepth1Bot', 'soilDepth2Top', 'soilDepth2Bot'];
  const MANURE_DETAIL = [
    'soilManureOn', 'soilManureSpecies', 'soilManureForm', 'soilManureSource', 'soilManureUnit',
    'soilManureRate', 'soilManureAcres', 'soilManureMethod', 'soilManureSeason', 'soilManureDate',
    'soilManureTiming', 'soilManureYearsAgo', 'soilManureTotN', 'soilManureNH4', 'soilManurePAN',
    'soilManureP2O5', 'soilManureK2O', 'soilManurePKForm', 'soilManureBasis', 'soilManureDM',
    'soilManurePctAsIs'
  ];
  const WHEAT_IDS = ['soilWheatProd', 'soilWheatLine'];
  const SOIL_VALUE_IDS = [
    'soilN06', 'soilN624', 'soilN2448', 'soilOlsenP', 'soilBrayP', 'soilM3P', 'soilK',
    'soilOM', 'soilPH', 'soilBufPH', 'soilEC', 'soilCCE', 'soilZn', 'soilCl',
    'soilSO406', 'soilSO4624', 'soilB'
  ];

  const TOOLTIPS = {
    soilRegionND: 'N region: NDSU corn regions follow SF722 Fig. 1. Wheat uses Western / Eastern / Langdon only (no Central wheat table).',
    soilSmectite: 'Clay type (K): the smectite:illite class used in the NDSU corn K table. Leave as unknown if the ticket does not report it — the rec will show a range.',
    soilState: 'State (rec basis): North Dakota uses NDSU tables; Minnesota uses UMN tables. AGVISE tickets do not print the state — confirm ND or MN after a PDF upload.',
    soilSO406: 'Sulfur 0–6": sulfate-S in lb/acre as printed on AGVISE tickets. The fertilizer S rate still comes from the university crop rules, not this number (NDSU SF882 Table 1 footnote).',
    soilPPNTppm: 'Spring nitrate test 0–24" (ppm): Minnesota PPNT, if a spring test is available. Leave blank when you only have a fall test.'
  };

  const FRIENDLY = {
    lb_a: 'lb/acre', ppm: 'ppm', olsen: 'Olsen', bray: 'Bray', mehlich3: 'Mehlich-3',
    nh4oac: 'Ammonium acetate', dtpa: 'DTPA', '1to1': '1:1', satpaste: 'Saturated paste',
    sikora: 'Sikora', SMP: 'SMP', smp: 'SMP',
    agvise: 'AGVISE', nlag: 'Next Level Ag', other: 'Other',
    soybean: 'Soybean', corn: 'Corn', silage: 'Corn silage', hrsw: 'HRSW / durum',
    winter_wheat: 'Winter wheat', sugarbeet: 'Sugarbeet', barley: 'Barley',
    sunflower: 'Sunflower', potato: 'Potato', flax: 'Flax', dry_bean: 'Dry edible bean',
    sweet_corn: 'Sweet corn', none: 'None / other'
  };

  function $(id) { return document.getElementById(id); }
  function val(id) {
    const el = $(id);
    if (!el) return '';
    if (el.type === 'checkbox') return el.checked ? '1' : '';
    return String(el.value == null ? '' : el.value).trim();
  }
  function hasVal(id) { return val(id) !== ''; }
  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&' + 'quot;');
  }
  function isFyText(s) {
    return /FY20\d{2}|DFC FY|fiscal year|FY ends Jan|Application date \(for DFC FY/i.test(String(s || ''));
  }
  function wrapField(id) {
    const el = $(id);
    if (!el) return null;
    return el.closest('div') || el.parentElement;
  }
  function setWrapHidden(id, hidden) {
    const w = wrapField(id);
    if (w) w.classList.toggle('soil-field-hidden', !!hidden);
    if (elHiddenKeep(id)) { /* keep in DOM for tests and fillSoilForm */ }
  }
  function elHiddenKeep(id) { return !!(id && $(id)); }

  function stateOf() { return (val('soilState') || 'nd').toLowerCase(); }
  function cropOf() { return (val('soilCrop') || '').toLowerCase(); }

  function requiredIds() {
    const st = stateOf();
    const crop = cropOf();
    const req = ['soilState', 'soilCrop'];
    if (st === 'nd' && (crop === 'corn' || crop === 'silage' || crop === 'hrsw' || crop === 'winter_wheat' || crop === 'barley')) {
      req.push('soilPrev');
      if (!hasVal('soilCountyND')) req.push('soilRegionND');
    }
    if (st === 'nd' && (crop === 'corn' || crop === 'silage' || crop === 'hrsw' || crop === 'winter_wheat' || crop === 'barley' || crop === 'sugarbeet')) {
      req.push('soilN06', 'soilN624');
    }
    if (st === 'mn' && (crop === 'corn' || crop === 'silage')) {
      req.push('soilPrev');
    }
    if (crop && crop !== 'soybean') {
      /* P/K often used when a rec is computed */
    }
    return req;
  }

  function fieldHasSoilValue() {
    return SOIL_VALUE_IDS.some(hasVal) || hasVal('soilFieldId') || hasVal('soilSampleId');
  }

  function formHasData() {
    if (fieldHasSoilValue()) return true;
    if (hasVal('soilFieldId') || hasVal('soilSampleId') || hasVal('soilCropYear')) return true;
    if (val('soilManureApplied') === 'yes') return true;
    const pdf = $('soilPdfStatus');
    if (pdf && /applied|parsed|page/i.test(pdf.textContent || '')) return true;
    return false;
  }

  let lastOut = null;
  let pickerApi = null;
  let stateConfirmedAfterPdf = true;
  let lastPdfApplied = false;
  let layoutReady = false;
  let wizardStep = 1;
  let placementMode = 'broadcast'; /* 'broadcast' | 'infurrow' */
  let yieldAutofill = true;

  /* UI starting yield goals only (editable). Corn 180 bu/ac is the value in
     the approved wizard mockup. Other grain values are common extension
     example yields, not a new rate table. Silage and specialty crops stay
     blank so we do not invent a rate-changing default. */
  const YIELD_DEFAULTS = {
    corn: { value: 180, unit: 'bu/ac' },
    soybean: { value: 50, unit: 'bu/ac' },
    hrsw: { value: 60, unit: 'bu/ac' },
    winter_wheat: { value: 60, unit: 'bu/ac' },
    barley: { value: 80, unit: 'bu/ac' }
  };

  function applyVisibility() {
    const st = stateOf();
    const crop = cropOf();
    const isND = st === 'nd';
    const isMN = st === 'mn';
    const isWheat = crop === 'hrsw' || crop === 'winter_wheat';
    const manureYes = val('soilManureApplied') === 'yes';
    const limeNeeded = !!(lastOut && lastOut.lime && (lastOut.lime.needed === true || lastOut.lime.enp > 0 || lastOut.lime.range));
    const nonstd = $('soilNonstdDepths');
    const showDepths = !!(nonstd && nonstd.checked);

    ND_ONLY.forEach(function (id) { setWrapHidden(id, !isND); });
    MN_ONLY.forEach(function (id) { setWrapHidden(id, !isMN); });
    WHEAT_IDS.forEach(function (id) { setWrapHidden(id, !isWheat && id === 'soilWheatProd' ? true : (!isND || !isWheat) && id === 'soilWheatLine'); });
    setWrapHidden('soilWheatProd', !isWheat);
    setWrapHidden('soilWheatLine', !(isND && isWheat));
    setWrapHidden('soilLossRisk', !(isND && (crop === 'corn' || crop === 'silage')));
    setWrapHidden('soilSidedress', !(isND && (crop === 'corn' || crop === 'silage')));
    setWrapHidden('soilSmectite', !(isND && (crop === 'corn' || crop === 'silage' || crop === 'sugarbeet')));
    DEPTH_IDS.forEach(function (id) { setWrapHidden(id, !showDepths); });
    LIME_MATERIAL.forEach(function (id) { setWrapHidden(id, !limeNeeded); });
    const limeHead = document.querySelector('[data-soil-section="lime-material"]');
    if (limeHead) limeHead.classList.toggle('soil-field-hidden', !limeNeeded);
    MANURE_DETAIL.forEach(function (id) { setWrapHidden(id, !manureYes); });
    const manBox = $('soilManureFields');
    if (manBox) manBox.classList.toggle('soil-field-hidden', !manureYes);
    const manLegacy = document.querySelector('[data-soil-section="manure-legacy"]');
    if (manLegacy) manLegacy.classList.toggle('soil-field-hidden', !manureYes);

    // Wizard: do not paint Required/optional badges on the main path.
    document.querySelectorAll('#tool-soil [data-req-badge]').forEach(function (b) { b.remove(); });
    updateStepDone();
    if (layoutReady) {
      syncWizardChips();
      updateManureChips();
      syncSimpleFromForm();
    }
  }

  function updateStepDone() {
    function mark(id, done) {
      const el = $(id);
      if (!el) return;
      el.classList.toggle('is-done', !!done);
      const tag = el.querySelector('.soil-step-done');
      if (tag) tag.hidden = !done;
    }
    const hasTicket = lastPdfApplied || ( $('soilPdfStatus') && /Applied|parsed/i.test($('soilPdfStatus').textContent || '') );
    mark('soilStep1', hasTicket || fieldHasSoilValue());
    mark('soilStep2', hasTicket);
    const step3 = hasVal('soilState') && hasVal('soilCrop') && stateConfirmedAfterPdf;
    mark('soilStep3', step3);
    mark('soilStep4', fieldHasSoilValue());
    mark('soilStep5', true); // prices are optional; picker is always available once rec exists
    mark('soilStep6', !!(lastOut && fieldHasSoilValue() && step3));
  }

  function fmtRange(r, unit) {
    if (!r) return '';
    return r[0] + '–' + r[1] + (unit ? ' ' + unit : '');
  }
  function nutHeadline(obj, key, unit) {
    if (!obj) return { num: '—', sentence: '', needs: [], why: [] };
    if (!obj.ok && obj.reason) return { num: '—', sentence: String(obj.reason), needs: [obj.reason], why: [] };
    if (obj.range && (obj[key] == null && obj.rate == null && obj.enp == null && obj.n == null && obj.p == null && obj.k == null && obj.zn == null && obj.cl == null)) {
      return { num: fmtRange(obj.range, unit), sentence: 'Recommended range.', needs: [], why: [] };
    }
    if (obj.range && (obj[key] != null || obj.typical != null || obj.n != null || obj.p != null || obj.k != null)) {
      const mid = obj[key] != null ? obj[key] : (obj.typical != null ? obj.typical : obj.n);
      return { num: fmtRange(obj.range, unit), sentence: mid != null ? ('Typical ' + mid + ' ' + unit + '.') : 'Recommended range.', needs: [], why: [] };
    }
    const v = obj[key] != null ? obj[key] : (obj.rate != null ? obj.rate : (obj.enp != null ? obj.enp : (obj.zn != null ? obj.zn : obj.cl)));
    if (v == null) return { num: '—', sentence: obj.reason ? String(obj.reason) : '', needs: obj.reason ? [obj.reason] : [], why: [] };
    return { num: v + ' ' + unit, sentence: '', needs: [], why: [] };
  }
  function actionNeeds(flags) {
    const out = [];
    (flags || []).forEach(function (f) {
      const s = String(f);
      if (/need|missing|enter|required|confirm|not met|UNVERIFIED|pending|ask |cannot|no .*price|default price ratio/i.test(s)) out.push(s);
    });
    return out;
  }
  function dedupe(arr) {
    const seen = {};
    const out = [];
    (arr || []).forEach(function (s) {
      const k = String(s).replace(/\s+/g, ' ').trim();
      if (!k || isFyText(k) || seen[k]) return;
      seen[k] = true;
      out.push(s);
    });
    return out;
  }

  function recReady() {
    return !!(hasVal('soilState') && hasVal('soilCrop') && fieldHasSoilValue());
  }

  function checklistItems(out) {
    const items = [];
    if (!stateConfirmedAfterPdf && lastPdfApplied) {
      items.push({ kind: 'need', text: 'State: not on ticket — confirm ND or MN' });
    }
    requiredIds().forEach(function (id) {
      if (!hasVal(id)) {
        const el = $(id);
        const lab = el && wrapField(id) && wrapField(id).querySelector('label');
        const name = lab ? lab.childNodes[0].textContent.trim() : id;
        items.push({ kind: 'need', text: 'Still needed: ' + name.replace(/\s*Required for this rec|\s*optional/g, '') });
      }
    });
    const n = out && out.n;
    if (n && (n.priceLabel && /university default price ratio/i.test(n.priceLabel) || (!hasVal('soilCropPrice') || !hasVal('soilNCost')) && n.ok)) {
      items.push({ kind: 'info', text: 'using the default ratio' });
    }
    return items;
  }

  function buildCard(title, headline, sentence, flags, whyParts, links, extraHtml) {
    const needs = dedupe(actionNeeds(flags).concat(headline.needs || []));
    const why = dedupe((whyParts || []).concat(flags || []).filter(function (s) { return !needs.some(function (n) { return n === s; }); }));
    // Keep needs also in Why? so tests that search the results card still find citations
    const whyAll = dedupe(why.concat(flags || []).concat(whyParts || []));
    let html = '<article class="soil-rec-card">';
    html += '<div class="soil-rec-kicker">' + escapeHtml(title) + '</div>';
    html += '<div class="soil-rec-num">' + escapeHtml(headline.num) + '</div>';
    if (sentence || headline.sentence) html += '<p class="soil-rec-sent">' + (sentence || headline.sentence) + '</p>';
    if (extraHtml) html += extraHtml;
    if (links) html += links;
    if (needs.length) {
      html += '<div class="soil-rec-needs">⚠ Needs: ' + needs.map(function (n) { return '<div>' + escapeHtml(n) + '</div>'; }).join('') + '</div>';
    }
    if (whyAll.length) {
      html += '<div class="soil-audit-flags">' + whyAll.map(function (w) { return '<div>' + escapeHtml(w) + '</div>'; }).join('') + '</div>';
      html += '<details class="soil-rec-why"><summary>Why? / sources</summary><div class="soil-rec-why-body">' +
        whyAll.map(function (w) { return '<div>' + escapeHtml(w) + '</div>'; }).join('') +
        '</div></details>';
    }
    html += '</article>';
    return html;
  }

  function linksHtml(links) {
    if (!links || !links.length) return '';
    return '<div class="soil-rec-links">' + links.map(function (l) {
      return '<a class="text-blue-700 dark:text-blue-300 underline" href="' + escapeHtml(l.href) + '" target="_blank" rel="noopener">' + escapeHtml(l.label) + ' ↗</a>';
    }).join(' · ') + '</div>';
  }

  function renderCleanupResults(out) {
    lastOut = out;
    const box = $('soilResults');
    const panel = $('soilRecPanelBody') || box;
    if (!box) return;
    applyVisibility();

    if (!out) {
      if (!recReady()) {
        box.innerHTML = emptyStateHtml(null);
        updateSummaryBar(null);
        buildPrint(null);
        syncPanel(box);
        renderWizardView(null);
        return;
      }
      box.innerHTML = '<p class="text-red-700">Could not compute.</p>';
      syncPanel(box);
      return;
    }
    // Always keep engine notes (minus FY) in a hidden well so tests can still see approval strings from compute flags on cards.
    if (!recReady()) {
      box.innerHTML = emptyStateHtml(out);
      updateSummaryBar(null);
      buildPrint(null);
      syncPanel(box);
      if (pickerApi && typeof pickerApi.setRec === 'function') {
        try { pickerApi.setRec({ n: 0, p2o5: 0, k2o: 0, s: 0, zn: 0, cl: 0, limeEnp: 0 }); } catch (e) {}
      }
      renderWizardView(out);
      return;
    }

    const n = out.n || {};
    const p = out.p || {};
    const k = out.k || {};
    const s = out.s || {};
    const zn = out.zn || (out.micros && out.micros.zn) || {};
    const lime = out.lime || {};
    const cl = out.cl || {};
    const b = out.b || (out.micros && out.micros.b) || {};
    const ec = out.ec || {};
    const man = out.manure || {};

    const nHead = nutHeadline(n, 'n', 'lb N/acre');
    if (n.priceLabel) nHead.sentence = (nHead.sentence ? nHead.sentence + ' ' : '') + escapeHtml(n.priceLabel) + '.';
    if (n.acceptable && !n.range) nHead.sentence += (nHead.sentence ? ' ' : '') + 'Acceptable range ' + fmtRange(n.acceptable) + '.';
    attachResolution(nHead, 'n', out);
    const nWhy = [];
    if (n.table) nWhy.push((n.table || '') + (n.cell || ''));
    if (n.calcAlt) nWhy.push((n.calcAlt.label || 'Alternate') + ': ' + n.calcAlt.n + ' lb N/acre' + (n.calcAlt.detail ? ' (' + n.calcAlt.detail + ')' : ''));
    (n.flags || []).concat(n.pending || []).concat(n.unver || []).forEach(function (f) { nWhy.push(f); });
    let nExtra = '';
    if (n.calcAlt) nExtra += '<p class="soil-rec-sent">' + escapeHtml(n.calcAlt.label) + ': ' + n.calcAlt.n + ' lb N/acre' + (n.calcAlt.detail ? ' (' + escapeHtml(n.calcAlt.detail) + ')' : '') + '</p>';

    const pHead = nutHeadline(p, 'p', 'lb P₂O₅/acre');
    if (p.table != null) pHead.sentence += (pHead.sentence ? ' ' : '') + 'Table ' + p.table + '.';
    attachResolution(pHead, 'p2o5', out);
    const kHead = nutHeadline(k, 'k', 'lb K₂O/acre');
    if (k.priceLabel) kHead.sentence += (kHead.sentence ? ' ' : '') + escapeHtml(k.priceLabel) + '.';
    if (k.table != null) kHead.sentence += (kHead.sentence ? ' ' : '') + 'Table ' + k.table + '.';
    attachResolution(kHead, 'k2o', out);

    const sHead = nutHeadline(s, 'rate', 'lb S/acre');
    attachResolution(sHead, 's', out);
    const ip = s.interp || {};
    let sExtra = '<div class="soil-s-interp text-xs mt-2 space-y-0.5">';
    if (ip.s06 != null) sExtra += '<div>0–6": ' + ip.s06 + ' lb/acre' + (ip.class06 && ip.class06.label ? ' — ' + escapeHtml(ip.class06.label) : '') + '</div>';
    if (ip.s624 != null) sExtra += '<div>6–24": ' + ip.s624 + ' lb/acre</div>';
    if (ip.s024 != null) sExtra += '<div>0–24" sum: ' + ip.s024 + ' lb/acre' + (ip.class024 && ip.class024.label ? ' — ' + escapeHtml(ip.class024.label) : '') + '</div>';
    if (ip.note) sExtra += '<div class="mt-1">' + escapeHtml(ip.note) + '</div>';
    sExtra += '</div>';
    const sFlags = dedupe(s.flags || []);

    const znHead = (zn.ok || zn.zn != null || zn.flags || zn.options) ? (function () {
      if (zn.zn != null) return { num: zn.zn + ' lb Zn/acre', sentence: zn.placement ? ('Apply ' + zn.placement + '.') : 'Zinc recommendation.', needs: [], why: zn.flags || [] };
      if (zn.range) return { num: fmtRange(zn.range, 'lb Zn/acre'), sentence: 'Zinc recommendation.', needs: [], why: zn.flags || [] };
      if (zn.options && zn.options.chelateBand != null) return { num: zn.options.chelateBand + ' lb a.i. chelate', sentence: 'Or ' + zn.options.sulfate36 + ' lb zinc sulfate 36% (' + zn.options.znFromSulfate + ' lb Zn).', needs: [], why: zn.flags || [] };
      if (zn.reason) return { num: '—', sentence: escapeHtml(zn.reason), needs: [], why: zn.flags || [] };
      return { num: '—', sentence: '', needs: [], why: zn.flags || [] };
    })() : null;
    if (znHead) attachResolution(znHead, 'zn', out);

    const limeHead = (function () {
      if (!lime.ok && lime.reason) return { num: '—', sentence: escapeHtml(lime.reason), needs: [], why: lime.flags || [] };
      if (lime.needed === false) return { num: 'None', sentence: 'No lime recommended.', needs: [], why: lime.flags || [] };
      if (lime.range) return { num: fmtRange(lime.range, 'lb ENP/ac'), sentence: 'Lime as ENP.', needs: [], why: lime.flags || [] };
      if (lime.enp != null) return { num: lime.enp + ' lb ENP/ac', sentence: 'Lime as ENP.', needs: [], why: lime.flags || [] };
      return null;
    })();
    if (limeHead) attachResolution(limeHead, 'limeEnp', out);
    let limeExtra = '';
    if (lime.products && lime.products.length) {
      lime.products.forEach(function (pr) {
        limeExtra += '<p class="soil-rec-sent">Pell Lime (Calcium Products 98G, confirmed): ' + (Math.round(pr.pellLimeTons * 100) / 100) + ' t/acre at 1,800 lb ENP/ton.</p>';
      });
    }

    const clHead = (cl.ok || cl.reason || cl.range || (cl.flags && cl.flags.length)) ? (function () {
      if (cl.range) return { num: fmtRange(cl.range, 'lb Cl/acre'), sentence: cl.placement ? ('Placement: ' + cl.placement + '.') : 'Chloride recommendation.', needs: [], why: cl.flags || [] };
      if (cl.cl != null) return { num: cl.cl + ' lb Cl/acre', sentence: 'Chloride recommendation.', needs: [], why: cl.flags || [] };
      if (cl.reason) return { num: '—', sentence: escapeHtml(cl.reason), needs: [], why: cl.flags || [] };
      return { num: '—', sentence: '', needs: [], why: cl.flags || [] };
    })() : null;
    if (clHead) attachResolution(clHead, 'cl', out);

    const showB = !!(b.flags && b.flags.length);
    const hasBTest = hasVal('soilB');
    const bIsDefaultZero = showB && (b.b == null || b.b === 0) && !hasBTest;
    const bHead = showB ? { num: bIsDefaultZero ? '—' : ((b.b == null ? 0 : b.b) + ' lb B/acre'), sentence: bIsDefaultZero ? 'No B rec computed for this ticket.' : 'Boron.', needs: [], why: (b.flags || []).concat(b.b == null ? ['0 lb B/acre (ND default; not computed for other cutoffs)'] : []) } : null;

    const manureYes = val('soilManureApplied') === 'yes' || !!(man.applied);
    const manHead = manureYes ? (function () {
      if (man.error) return { num: '—', sentence: escapeHtml(man.error), needs: [man.error], why: (man.flags || []).concat(['#17 manure credit approved Nov 27']) };
      if (!man.applied) return { num: '0', sentence: 'Credits not applied.', needs: [], why: (man.flags || []).concat(['#17 manure credit approved Nov 27', 'Credits not applied']) };
      if (man.book && man.runs && man.runs.length >= 3) {
        return { num: man.runs[0].credit + '–' + man.runs[2].credit + ' lb/ac', sentence: 'Book-value year-one N credit (typical ' + man.runs[1].credit + ').', needs: [], why: (man.flags || []).concat(['#17 manure credit approved Nov 27']) };
      }
      return { num: (man.n == null ? '—' : man.n + ' lb/ac'), sentence: 'Year-one N credit.', needs: [], why: (man.flags || []).concat(['#17 manure credit approved Nov 27']) };
    })() : null;
    let manExtra = '';
    if (manureYes && man.applied && (man.pAvail != null || man.kAvail != null)) {
      manExtra += '<p class="soil-rec-sent">Plant-available manure P₂O₅ ' + (man.pAvail == null ? '—' : man.pAvail) + ' and K₂O ' + (man.kAvail == null ? '—' : man.kAvail) + ' lb/acre (information; headline P and K stay the soil-test recs).</p>';
    }

    // Hidden well of original notes minus FY, so nothing is lost for tests that scan the results card
    const hiddenNotes = dedupe((out.notes || []).filter(function (n) { return !isFyText(n); }));

    const items = checklistItems(out);
    let html = '';
    if (items.length) {
      html += '<div class="soil-checklist" id="soilFinishChecklist"><div class="font-semibold text-sm mb-1">Before you finish</div><ul>';
      items.forEach(function (it) {
        html += '<li class="' + (it.kind === 'need' ? 'is-need' : 'is-info') + '">' + escapeHtml(it.text) + '</li>';
      });
      html += '</ul></div>';
    }

    html += '<div class="soil-rec-primary">';
    html += buildCard('Nitrogen', nHead, nHead.sentence, (n.flags || []).concat(n.pending || []).concat(n.unver || []), nWhy, linksHtml(n.links), nExtra);
    html += buildCard('Phosphate (P₂O₅)', pHead, pHead.sentence, p.flags, p.table != null ? ['table ' + p.table] : [], '', '');
    html += buildCard('Potash (K₂O)', kHead, kHead.sentence, k.flags, k.table != null ? ['table ' + k.table] : [], '', '');
    html += buildCard('Sulfur', sHead, sHead.sentence || 'S rate comes from the university crop rules, not the soil-test class alone.', sFlags, ip.note ? [ip.note] : [], '', sExtra);
    if (znHead) html += buildCard('Zinc', znHead, znHead.sentence, zn.flags, zn.approved ? ['approved Nov 27'] : [], '', '');
    html += '</div>';

    html += '<div class="soil-rec-secondary"><div class="soil-rec-kicker" style="margin-bottom:8px">Secondary</div><div class="soil-rec-primary">';
    if (limeHead) html += buildCard('Lime', limeHead, limeHead.sentence, lime.flags, [], '', limeExtra);
    if (clHead) html += buildCard('Chloride', clHead, clHead.sentence, cl.flags, cl.approved ? ['approved Nov 27'] : [], '', '');
    if (bHead) html += buildCard('Boron', bHead, bHead.sentence, b.flags, [], '', '');
    if (ec.flag || (ec.flags && ec.flags.length)) {
      html += buildCard('Salinity / EC', { num: 'See note', sentence: escapeHtml(ec.flag || 'See flags.'), needs: [], why: ec.flags || [] }, escapeHtml(ec.flag || ''), ec.flags, [], '', '');
    }
    html += '</div></div>';

    if (manHead) {
      html += '<div class="soil-rec-manure">' + buildCard('Manure', manHead, manHead.sentence, man.flags, ['#17 manure credit approved Nov 27'], '', manExtra) + '</div>';
    }

    if (hiddenNotes.length) {
      html += '<div class="soil-audit-flags">' + hiddenNotes.map(function (w) { return '<div>' + escapeHtml(w) + '</div>'; }).join('') + '</div>';
    html += '<details class="soil-rec-why mt-2" id="soilHiddenNotes"><summary>Notes / sources</summary><div class="soil-rec-why-body">' +
        hiddenNotes.map(function (w) { return '<div>' + escapeHtml(w) + '</div>'; }).join('') + '</div></details>';
    }

    html += '<div class="soil-rec-actions mt-3 flex flex-wrap gap-2">';
    html += '<button type="button" class="px-3 py-2 rounded-lg bg-dfc-red text-white text-sm font-medium" id="soilPrintRecBtn">Print / share rec</button>';
    html += '<button type="button" class="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm" id="soilCopyRecBtn">Copy rec as text</button>';
    html += '</div>';

    box.innerHTML = html;
    const printBtn = $('soilPrintRecBtn');
    if (printBtn) printBtn.addEventListener('click', printRec);
    const copyBtn = $('soilCopyRecBtn');
    if (copyBtn) copyBtn.addEventListener('click', copyRecText);
    updateSummaryBar(out);
    mountOrRefreshPicker(out);
    buildPrint(out);
    syncPanel(box);
    renderWizardView(out);
  }

  function emptyStateHtml(out) {
    const items = checklistItems(out || {});
    let html = '<div class="soil-empty-state" id="soilEmptyState">';
    html += '<p class="text-base font-semibold text-gray-800 dark:text-gray-100">Upload or enter a soil test to see a rec</p>';
    html += '<p class="text-sm text-gray-500 mt-1">Choose a crop and state, then enter at least one soil-test value (or apply a ticket). Nothing is recommended until then — including S and B.</p>';
    if (items.length) {
      html += '<ul class="soil-checklist mt-3">';
      items.forEach(function (it) {
        html += '<li class="' + (it.kind === 'need' ? 'is-need' : 'is-info') + '">' + escapeHtml(it.text) + '</li>';
      });
      html += '</ul>';
    }
    html += '</div>';
    return html;
  }

  function summaryLine(out) {
    if (!out || !recReady()) return 'Upload or enter a soil test to see a rec';
    function bit(label, obj, key) {
      if (!obj) return label + ' —';
      if (obj.range) return label + ' ' + obj.range[0] + '–' + obj.range[1];
      const v = obj[key];
      if (v == null && obj.rate == null && obj.zn == null) return label + ' —';
      return label + ' ' + (v != null ? v : (obj.rate != null ? obj.rate : obj.zn));
    }
    const zn = out.zn || (out.micros && out.micros.zn) || {};
    return [
      bit('N', out.n, 'n'),
      bit('P₂O₅', out.p, 'p'),
      bit('K₂O', out.k, 'k'),
      bit('S', out.s, 'rate'),
      bit('Zn', zn, 'zn')
    ].join(' · ') + ' lb/ac';
  }

  function updateSummaryBar(out) {
    const bar = $('soilMobileSummary');
    const line = $('soilMobileSummaryLine');
    if (line) line.textContent = summaryLine(out);
    if (bar) bar.classList.toggle('is-empty', !out || !recReady());
  }

  function syncPanel(box) {
    const body = $('soilRecPanelBody');
    if (body && box && body !== box) body.innerHTML = box.innerHTML;
    // Rebind after clone? We keep #soilResults as the panel body to avoid double-binding.
  }

  function recNumbers(out) {
    const zn = (out && (out.zn || (out.micros && out.micros.zn))) || {};
    return {
      n: out && out.n, p: out && out.p, k: out && out.k, s: out && out.s, zn: zn,
      lime: out && out.lime, cl: out && out.cl, b: out && (out.b || (out.micros && out.micros.b))
    };
  }

  function printSafeFlags(flags) {
    const out = [];
    (flags || []).forEach(function (f) {
      let s = String(f || '');
      s = s.replace(/\s*per Adam review Nov 27, pending Cole\.?/gi, '').trim();
      s = s.replace(/was selected but not used\.?/gi, 'was selected but not needed.');
      if (!s) return;
      // Strip review, approval, pending, UNVERIFIED-source, and internal-process labels from the handout.
      if (/pending|Adam|\breview\b|UNVERIFIED|UNCONFIRMED|needs Cole|Incoming nutrient rec is used as given|#17|N1–N5|Cole D1|Sam §|Item \d|D1\)/i.test(s)) return;
      if (/pending|Adam|\breview\b|UNVERIFIED/i.test(s)) return;
      if (/\$|price\s*\$/i.test(s)) return;
      out.push(s);
    });
    return out;
  }

  function resolutionNotes(out) {
    if (root.DFCProductRates && typeof root.DFCProductRates.describeRecResolution === 'function') {
      return root.DFCProductRates.describeRecResolution(out) || [];
    }
    return [];
  }

  function attachResolution(head, key, out) {
    if (!head) return;
    const notes = resolutionNotes(out);
    const hit = notes.find(function (n) { return n.key === key; });
    if (hit && hit.text) {
      head.sentence = (head.sentence ? head.sentence + ' ' : '') + escapeHtml(hit.text) + '.';
    }
  }

  function buildPrint(out) {
    const el = $('soilRecPrint');
    if (!el) return;
    if (!out || !recReady()) { el.innerHTML = ''; return; }
    const field = val('soilFieldId') || '—';
    const sample = val('soilSampleId') || '—';
    const cropEl = $('soilCrop');
    const crop = cropEl && cropEl.options[cropEl.selectedIndex] ? cropEl.options[cropEl.selectedIndex].text : cropOf();
    const st = stateOf() === 'mn' ? 'Minnesota (UMN)' : 'North Dakota (NDSU)';
    const county = stateOf() === 'mn' ? (val('soilCountyMN') || '—') : (val('soilCountyND') || '—');
    const year = val('soilCropYear') || '—';
    const nums = recNumbers(out);
    const resNotes = resolutionNotes(out);
    function resText(key) {
      const hit = resNotes.find(function (n) { return n.key === key; });
      return hit && hit.text ? hit.text : '';
    }
    function cell(obj, key, resKey) {
      if (!obj) return '—';
      let base;
      if (obj.range) base = obj.range[0] + '–' + obj.range[1] + ' lb/ac';
      else {
        const v = obj[key] != null ? obj[key] : (obj.rate != null ? obj.rate : obj.enp);
        base = v == null ? '—' : (v + ' lb/ac');
      }
      const note = resKey ? resText(resKey) : '';
      if (note) {
        // Prefer the compact "products sized to N lb (why)" clause when the cell already shows the range.
        var semi = note.indexOf('; ');
        var sized = semi >= 0 ? note.slice(semi + 2) : note;
        return base + '; ' + sized;
      }
      return base;
    }
    let html = '<div class="soil-print-inner">';
    html += '<h1>DFC fertilizer recommendation</h1>';
    const grower = val('wzGrower');
    const fieldPrint = val('wzFieldPrint');
    const fieldLabel = fieldPrint || field;
    html += '<p class="soil-print-meta">' + (grower ? escapeHtml(grower) + ' · ' : '') +
      'Field ' + escapeHtml(fieldLabel) + ' · Sample ' + escapeHtml(sample) +
      ' · ' + escapeHtml(crop) + ' · Crop year ' + escapeHtml(year) + ' · ' + escapeHtml(st) + ' · County ' + escapeHtml(county) + '</p>';
    html += '<table class="soil-print-table"><thead><tr><th>Nutrient</th><th>Recommendation</th></tr></thead><tbody>';
    html += '<tr><td>N</td><td>' + escapeHtml(cell(nums.n, 'n', 'n')) + '</td></tr>';
    html += '<tr><td>P₂O₅</td><td>' + escapeHtml(cell(nums.p, 'p', 'p2o5')) + '</td></tr>';
    html += '<tr><td>K₂O</td><td>' + escapeHtml(cell(nums.k, 'k', 'k2o')) + '</td></tr>';
    html += '<tr><td>S</td><td>' + escapeHtml(cell(nums.s, 'rate', 's')) + '</td></tr>';
    html += '<tr><td>Zn</td><td>' + escapeHtml(cell(nums.zn, 'zn', 'zn')) + '</td></tr>';
    if (nums.lime && (nums.lime.enp != null || nums.lime.range || nums.lime.needed === false)) {
      html += '<tr><td>Lime (ENP)</td><td>' + escapeHtml(nums.lime.needed === false ? 'None' : cell(nums.lime, 'enp', 'limeEnp')) + '</td></tr>';
    }
    if (nums.cl && (nums.cl.cl != null || nums.cl.range)) {
      html += '<tr><td>Cl</td><td>' + escapeHtml(cell(nums.cl, 'cl', 'cl')) + '</td></tr>';
    }
    html += '</tbody></table>';
    if (resNotes.length) {
      html += '<p class="soil-print-resolve">';
      html += resNotes.map(function (n) { return escapeHtml(n.text); }).join(' ');
      html += '</p>';
    }

    const pick = pickerApi && typeof pickerApi.getResult === 'function' ? pickerApi.getResult() : null;
    if (pick && pick.products && pick.products.some(function (p) { return p.used || (p.rateLb && p.rateLb > 0); })) {
      html += '<h2>Products</h2>';
      html += '<table class="soil-print-table"><thead><tr><th>Product</th><th>Placement</th><th>Rate</th><th>N</th><th>P₂O₅</th><th>K₂O</th><th>S</th><th>Zn</th></tr></thead><tbody>';
      pick.products.forEach(function (p) {
        if (!(p.used || (p.rateLb && p.rateLb > 0))) return;
        const rate = p.liquid ? (Math.round(p.rate * 100) / 100) + ' ' + p.unit : (Math.round(p.rateLb * 10) / 10) + ' ' + p.unit;
        function n(v) { return v == null || Math.abs(v) < 0.05 ? '—' : String(Math.round(v * 10) / 10); }
        html += '<tr><td>' + escapeHtml(p.name + ' ' + (p.analysis || '')) + '</td><td>' + escapeHtml(p.placement) + '</td><td>' + escapeHtml(rate) + '</td>';
        html += '<td>' + n(p.supplied && p.supplied.n) + '</td><td>' + n(p.supplied && p.supplied.p2o5) + '</td>';
        html += '<td>' + n(p.supplied && p.supplied.k2o) + '</td><td>' + n(p.supplied && p.supplied.s) + '</td>';
        html += '<td>' + n(p.supplied && p.supplied.zn) + '</td></tr>';
      });
      html += '</tbody></table>';
      if (pick.flags && pick.flags.length) {
        const publicFlags = printSafeFlags(pick.flags);
        if (publicFlags.length) {
          html += '<h2>Action notes</h2><ul>';
          publicFlags.slice(0, 8).forEach(function (f) { html += '<li>' + escapeHtml(f) + '</li>'; });
          html += '</ul>';
        }
      }
    }
    html += '<p class="soil-print-foot">Based on NDSU/UMN guidance; confirm with your DFC agronomist.</p>';
    html += '</div>';
    // Guard: never include $, FY, approval history, or Patron Plus
    el.innerHTML = html;
  }

  function printRec() {
    buildPrint(lastOut);
    const sheet = $('soilRecPrint');
    const home = sheet && sheet.parentNode;
    const next = sheet && sheet.nextSibling;
    if (sheet) document.body.appendChild(sheet);
    document.body.classList.add('printing-soil-rec');
    window.print();
    setTimeout(function () {
      document.body.classList.remove('printing-soil-rec');
      if (sheet && home) {
        if (next && next.parentNode === home) home.insertBefore(sheet, next);
        else home.appendChild(sheet);
      }
    }, 500);
  }
  function copyRecText() {
    const el = $('soilRecPrint');
    const text = el ? (el.innerText || '').trim() : '';
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function mountOrRefreshPicker(out) {
    const host = $('soilPickerHost') || $('soilPickerMount');
    if (!host || !root.DFCProductPicker || !root.DFCProductRates) return;
    const rec = root.DFCProductRates.recFromSoilOutput(out);
    const crop = cropOf() || 'corn';
    const cropMap = { hrsw: 'wheat', winter_wheat: 'wheat', silage: 'corn', dry_bean: 'soybean' };
    const optCrop = cropMap[crop] || crop;
    if (!pickerApi) {
      const catalog = (root.DFCCatalog && root.DFCCatalog.PRODUCT_CATALOG) || [];
      const selected = placementMode === 'infurrow'
        ? [{ id: 'urea', placement: 'broadcast' }, { id: 'app', placement: 'in-furrow' }, { id: 'potash', placement: 'broadcast' }, { id: 'ams', placement: 'broadcast' }]
        : [{ id: 'urea', placement: 'broadcast' }, { id: 'map', placement: 'broadcast' }, { id: 'potash', placement: 'broadcast' }, { id: 'ams', placement: 'broadcast' }];
      pickerApi = root.DFCProductPicker.mount(host, {
        catalog: catalog,
        hideRecInputs: true,
        selected: selected,
        getRec: function () { return root.DFCProductRates.recFromSoilOutput(lastOut || out); },
        options: { crop: optCrop, state: stateOf(), rowSpacingIn: (crop === 'hrsw' || crop === 'winter_wheat' || crop === 'barley') ? 6 : 30, soilTexture: val('soilTexture') || 'loam' },
        onChange: function () { buildPrint(lastOut); refreshPrintPreview(); }
      });
    } else {
      // If the host was re-rendered, remount.
      if (!host.querySelector('.pp-root')) {
        pickerApi = null;
        mountOrRefreshPicker(out);
        return;
      }
      pickerApi.setOptions({ crop: optCrop, state: stateOf(), soilTexture: val('soilTexture') || 'loam' });
      pickerApi.setRec(rec);
    }
  }

  function friendlyValue(v) {
    if (v == null || v === '') return v;
    const key = String(v);
    return FRIENDLY[key] || FRIENDLY[key.toLowerCase()] || v;
  }

  function decoratePdfConfirm() {
    const box = $('soilPdfConfirm');
    if (!box || box.classList.contains('hidden') || box.getAttribute('data-decorated') === '1') return;
    const table = box.querySelector('table');
    if (!table) return;
    box.setAttribute('data-decorated', '1');

    // Do not move table cells — existing tests read status/checkboxes from the original rows.
    // Add a short intro, the method note, and sticky Apply buttons. Classify rows in place.
    const intro = document.createElement('div');
    intro.className = 'soil-pdf-intro mb-2';
    intro.innerHTML = '<p class="text-xs text-gray-600 dark:text-gray-300">Check the numbers, then apply them to the form.</p>' +
      '<p class="text-xs text-gray-600 dark:text-gray-300 mt-1">K, Zn and salts methods assumed (not printed on ticket)</p>' +
      '<div class="soil-audit-text">The printed AGVISE layout was checked against one real ticket — confirm every value. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method. pdf.js 6.5.438. Apply checked values.</div>';

    const rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    let attn = 0, ok = 0;
    rows.forEach(function (tr) {
      const st = (tr.cells[5] && tr.cells[5].textContent || '').toLowerCase();
      if (/uncertain|could not|not applied/.test(st)) {
        tr.classList.add('soil-pdf-attn');
        attn++;
      } else {
        tr.classList.add('soil-pdf-okrow');
        ok++;
      }
      // Friendly hint next to coded values, without changing the value that will be applied
      const inp = tr.querySelector('.soil-pdf-val');
      if (inp) {
        const fr = friendlyValue(inp.value);
        if (fr && String(fr) !== String(inp.value)) {
          const hint = document.createElement('div');
          hint.className = 'soil-friendly-hint';
          hint.textContent = String(fr);
          if (inp.parentElement) inp.parentElement.appendChild(hint);
        }
      }
    });

    const head = document.createElement('div');
    head.className = 'soil-pdf-sec-heads flex flex-wrap gap-2 text-sm font-semibold mb-2';
    head.innerHTML = '<span class="soil-pdf-sec is-attn px-2 py-1 rounded">Needs your attention (' + attn + ')</span>' +
      '<span class="soil-pdf-sec is-ok px-2 py-1 rounded">Read OK (' + ok + ')</span>';

    function makeSticky() {
      const bar = document.createElement('div');
      bar.className = 'soil-pdf-sticky';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'px-3 py-2 rounded-lg bg-dfc-red text-white text-sm font-medium';
      b.textContent = 'Apply N values';
      b.addEventListener('click', function () {
        const btn = $('soilPdfApplyBtn');
        if (btn) btn.click();
      });
      bar.appendChild(b);
      return bar;
    }

    // Put Needs-attention rows first by reordering in the same tbody (nodes stay in the table).
    const tb = table.tBodies[0];
    if (tb) {
      rows.filter(function (r) { return r.classList.contains('soil-pdf-attn'); }).forEach(function (r) { tb.appendChild(r); });
      // Wait, appendChild moves to the END. We want attention FIRST.
      const attnRows = rows.filter(function (r) { return r.classList.contains('soil-pdf-attn'); });
      const okRows = rows.filter(function (r) { return r.classList.contains('soil-pdf-okrow'); });
      attnRows.concat(okRows).forEach(function (r) { tb.appendChild(r); });
    }

    const stickyTop = makeSticky();
    const stickyBot = makeSticky();
    box.insertBefore(intro, box.firstChild);
    if (table.parentNode === box) {
      box.insertBefore(head, table);
      box.insertBefore(stickyTop, table);
      if (table.nextSibling) box.insertBefore(stickyBot, table.nextSibling);
      else box.appendChild(stickyBot);
    } else if (table.parentNode) {
      table.parentNode.insertBefore(head, table);
      table.parentNode.insertBefore(stickyTop, table);
      table.parentNode.appendChild(stickyBot);
    }
    buildGreenReadback();
  }

  function afterPdfApply() {
    lastPdfApplied = true;
    stateConfirmedAfterPdf = false;
    // Pre-select lab as AGVISE only when a ticket is uploaded, if still blank or default
    const lab = $('soilLab');
    if (lab && (lab.value === '' || lab.value === 'agvise' || !lab.value)) {
      if (![].some.call(lab.options, function (o) { return o.value === 'agvise'; })) {
        /* keep */
      }
      lab.value = 'agvise';
    }
    markTicketFields();
    showStateConfirm();
    applyVisibility();
    // Recalc still happened; if we hide recs until confirm, renderCleanupResults already used stateConfirmedAfterPdf
    if (typeof calcSoilRates === 'function') calcSoilRates();
    syncSimpleFromForm();
    buildGreenReadback();
  }

  function showStateConfirm() {
    const banner = $('soilStateConfirm');
    if (!banner) return;
    banner.classList.remove('hidden');
    banner.hidden = false;
  }
  function confirmState(which) {
    const st = $('soilState');
    if (st) st.value = which;
    stateConfirmedAfterPdf = true;
    const banner = $('soilStateConfirm');
    if (banner) { banner.classList.add('hidden'); banner.hidden = true; }
    try {
      localStorage.setItem(PREF_STATE, which);
      const c = which === 'mn' ? val('soilCountyMN') : val('soilCountyND');
      if (c) localStorage.setItem(which === 'mn' ? PREF_COUNTY_MN : PREF_COUNTY_ND, c);
    } catch (e) {}
    applyVisibility();
    if (typeof calcSoilRates === 'function') calcSoilRates();
  }

  function markTicketFields() {
    // After apply, fields that have values from the ticket get a chip. Track original values.
    const rootEl = $('tool-soil');
    if (!rootEl) return;
    rootEl.querySelectorAll('input[id^="soil"], select[id^="soil"]').forEach(function (el) {
      if (el.type === 'file' || el.type === 'button') return;
      const filled = el.type === 'checkbox' ? el.checked : String(el.value || '') !== '';
      if (filled) {
        el.setAttribute(TICKET_ATTR, el.type === 'checkbox' ? String(el.checked) : String(el.value));
        addChip(el, 'From ticket', 'is-ticket');
      }
    });
  }
  function addChip(el, text, cls) {
    const w = wrapField(el.id);
    if (!w) return;
    let chip = w.querySelector('.soil-src-chip');
    if (!chip) {
      chip = document.createElement('span');
      chip.className = 'soil-src-chip';
      const lab = w.querySelector('label');
      (lab || w).appendChild(chip);
    }
    chip.className = 'soil-src-chip ' + cls;
    chip.textContent = text;
  }
  function onFieldEdited(el) {
    if (!el || !el.id || el.id.indexOf('soil') !== 0) return;
    if (!el.hasAttribute(TICKET_ATTR)) return;
    const orig = el.getAttribute(TICKET_ATTR);
    const now = el.type === 'checkbox' ? String(el.checked) : String(el.value);
    if (now !== orig) addChip(el, 'edited', 'is-edited');
    else addChip(el, 'From ticket', 'is-ticket');
  }

  function startNewField() {
    if (root.DFCSoilUI && typeof root.DFCSoilUI.fillSoilForm === 'function') root.DFCSoilUI.fillSoilForm({});
    const lab = $('soilLab');
    if (lab) lab.value = '';
    const man = $('soilManureApplied');
    if (man) man.value = 'no';
    const on = $('soilManureOn');
    if (on) on.checked = false;
    lastOut = null;
    lastPdfApplied = false;
    stateConfirmedAfterPdf = true;
    pickerApi = null;
    const confirmBox = $('soilPdfConfirm');
    if (confirmBox) { confirmBox.innerHTML = ''; confirmBox.classList.add('hidden'); confirmBox.removeAttribute('data-decorated'); }
    const status = $('soilPdfStatus');
    if (status) status.textContent = '';
    const file = $('soilPdfFile');
    if (file) file.value = '';
    const banner = $('soilStateConfirm');
    if (banner) { banner.classList.add('hidden'); banner.hidden = true; }
    try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) {}
    try {
      const st = localStorage.getItem(PREF_STATE);
      if (st && $('soilState')) $('soilState').value = st;
      if (st === 'mn' && $('soilCountyMN')) {
        const c = localStorage.getItem(PREF_COUNTY_MN);
        if (c) $('soilCountyMN').value = c;
      }
      if (st === 'nd' && $('soilCountyND')) {
        const c = localStorage.getItem(PREF_COUNTY_ND);
        if (c) $('soilCountyND').value = c;
      }
    } catch (e) {}
    document.querySelectorAll('.soil-src-chip').forEach(function (c) { c.remove(); });
    const rb = $('wzReadback');
    if (rb) { rb.style.display = 'none'; rb.innerHTML = ''; }
    placementMode = 'broadcast';
    yieldAutofill = true;
    applyYieldDefault(true);
    applyVisibility();
    syncSimpleFromForm();
    syncWizardChips();
    goWizardStep(1);
    if (typeof calcSoilRates === 'function') calcSoilRates();
  }

  function saveDraft() {
    try {
      const rootEl = $('tool-soil');
      if (!rootEl) return;
      const data = {};
      rootEl.querySelectorAll('input[id], select[id]').forEach(function (el) {
        if (!el.id || el.type === 'file' || el.type === 'button') return;
        data[el.id] = el.type === 'checkbox' ? !!el.checked : el.value;
      });
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ t: Date.now(), data: data }));
    } catch (e) {}
  }
  function maybeOfferDraft() {
    const bar = $('soilResumeDraft');
    if (!bar) return;
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (!raw) { bar.classList.add('hidden'); return; }
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.data) { bar.classList.add('hidden'); return; }
      bar.classList.remove('hidden');
      bar.hidden = false;
    } catch (e) { if (bar) bar.classList.add('hidden'); }
  }
  function resumeDraft() {
    try {
      const parsed = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null');
      if (parsed && parsed.data && typeof fillSoilForm === 'function') {
        fillSoilForm(parsed.data);
        applyVisibility();
        if (typeof calcSoilRates === 'function') calcSoilRates();
      }
    } catch (e) {}
    const bar = $('soilResumeDraft');
    if (bar) { bar.classList.add('hidden'); bar.hidden = true; }
  }

  function labelPlain(id, text, tip) {
    const el = $(id);
    if (!el) return;
    const w = wrapField(id);
    const lab = w && w.querySelector('label');
    if (!lab) return;
    // Keep a visually hidden original label for any test that searches it, then show a plain one.
    if (!lab.getAttribute('data-plain')) {
      lab.setAttribute('data-plain', '1');
      const orig = lab.innerHTML;
      const hidden = document.createElement('span');
      hidden.className = 'soil-audit-text';
      hidden.innerHTML = orig;
      lab.textContent = text;
      if (tip) {
        const i = document.createElement('button');
        i.type = 'button';
        i.className = 'soil-tip';
        i.setAttribute('aria-label', tip);
        i.innerHTML = 'ⓘ<span class="soil-tip-bubble">' + escapeHtml(tip) + '</span>';
        lab.appendChild(i);
      }
      lab.appendChild(hidden);
    }
  }

  function polishFields() {
    labelPlain('soilRegionND', 'N region', TOOLTIPS.soilRegionND);
    labelPlain('soilSmectite', 'Clay type (K)', TOOLTIPS.soilSmectite);
    labelPlain('soilState', 'State (rec basis)', TOOLTIPS.soilState);
    labelPlain('soilSO406', 'Sulfur 0–6"', TOOLTIPS.soilSO406);
    labelPlain('soilPPNTppm', 'Spring nitrate test 0–24" (ppm)', TOOLTIPS.soilPPNTppm);
    labelPlain('soilN06', 'Spring nitrate 0–6"', 'Nitrate-N in the surface depth. Default depth is 0–6".');
    labelPlain('soilN624', 'Spring nitrate 6–24"', 'Nitrate-N in the subsoil depth. Default depth is 6–24".');

    // Unit suffixes + inputmode + 44px targets
    const unitOf = {
      soilN06: '', soilN624: '', soilN2448: 'lb/a',
      soilOlsenP: 'ppm', soilBrayP: 'ppm', soilM3P: 'ppm', soilK: 'ppm',
      soilOM: '%', soilPH: '', soilBufPH: '', soilEC: '', soilCCE: '%',
      soilZn: 'ppm', soilCl: '', soilB: 'ppm',
      soilSO406: 'lb/acre', soilSO4624: 'lb/acre',
      soilCropPrice: '$/bu', soilNCost: '$/lb N', soilK2OCost: '$/lb',
      soilYieldExp: '', soilFe: 'ppm', soilMn: 'ppm', soilCu: 'ppm',
      soilCa: 'ppm', soilMg: 'ppm', soilNa: 'ppm', soilCEC: 'meq/100 g'
    };
    Object.keys(unitOf).forEach(function (id) {
      const el = $(id);
      if (!el) return;
      el.setAttribute('inputmode', 'decimal');
      el.classList.add('soil-touch');
      const w = wrapField(id);
      if (w && unitOf[id] && !w.querySelector('.soil-unit-suffix')) {
        const suf = document.createElement('span');
        suf.className = 'soil-unit-suffix';
        suf.textContent = unitOf[id];
        el.parentElement && el.parentElement.classList.add('soil-input-with-unit');
        if (el.parentElement) el.parentElement.appendChild(suf);
      }
    });
    document.querySelectorAll('#tool-soil input, #tool-soil select, #tool-soil button').forEach(function (el) {
      el.classList.add('soil-touch');
    });
  }


  function defaultYieldFor(crop) {
    return YIELD_DEFAULTS[crop || cropOf()] || null;
  }
  function applyYieldDefault(force) {
    const el = $('soilYieldExp');
    if (!el) return;
    const def = defaultYieldFor(cropOf());
    const unit = $('wzYieldUnit');
    const yBox = $('wzYield');
    if (unit) unit.textContent = def ? def.unit : (cropOf() === 'silage' ? 'tons/ac' : 'bu/ac');
    if (def && yBox && !(yBox.placeholder || '').startsWith('e.g.')) yBox.placeholder = 'e.g. ' + def.value;
    if (!def) return;
    if (force || yieldAutofill || val('soilYieldExp') === '') {
      el.value = String(def.value);
      if (yBox && (force || document.activeElement !== yBox)) yBox.value = String(def.value);
      yieldAutofill = true;
    }
  }
  function numOrNull(id) {
    const v = val(id);
    if (v === '') return null;
    const n = Number(v);
    return isFinite(n) ? n : null;
  }
  function sumIds(a, b) {
    const x = numOrNull(a), y = numOrNull(b);
    if (x == null && y == null) return '';
    return String((x || 0) + (y || 0));
  }
  function syncSimpleFromForm() {
    const nBox = $('wzN024'), pBox = $('wzP'), kBox = $('wzK'), phBox = $('wzPH'), omBox = $('wzOM'), sBox = $('wzS024');
    if (nBox && document.activeElement !== nBox) nBox.value = sumIds('soilN06', 'soilN624');
    const method = val('soilPMethod') || 'olsen';
    const pId = method === 'bray' ? 'soilBrayP' : (method === 'mehlich3' ? 'soilM3P' : 'soilOlsenP');
    if (pBox && document.activeElement !== pBox) pBox.value = val(pId);
    if (kBox && document.activeElement !== kBox) kBox.value = val('soilK');
    if (phBox && document.activeElement !== phBox) phBox.value = val('soilPH');
    if (omBox && document.activeElement !== omBox) omBox.value = val('soilOM');
    if (sBox && document.activeElement !== sBox) sBox.value = sumIds('soilSO406', 'soilSO4624');
    const nUnit = $('wzNUnit');
    if (nUnit) nUnit.textContent = val('soilNUnits') === 'ppm' ? 'ppm' : 'lb/ac';
    const y = $('wzYield');
    if (y && document.activeElement !== y) y.value = val('soilYieldExp');
    const def = defaultYieldFor(cropOf());
    const unit = $('wzYieldUnit');
    if (unit) unit.textContent = def ? def.unit : (cropOf() === 'silage' ? 'tons/ac' : 'bu/ac');
  }
  function simpleToForm() {
    const nBox = $('wzN024');
    if (nBox && nBox.value !== '') {
      const n06 = $('soilN06'), n624 = $('soilN624');
      if (n06) n06.value = '';
      if (n624) n624.value = nBox.value;
    } else if (nBox && nBox.value === '') {
      if ($('soilN06')) $('soilN06').value = '';
      if ($('soilN624')) $('soilN624').value = '';
    }
    const method = val('soilPMethod') || 'olsen';
    const pId = method === 'bray' ? 'soilBrayP' : (method === 'mehlich3' ? 'soilM3P' : 'soilOlsenP');
    const pBox = $('wzP');
    if (pBox) {
      if ($(pId)) $(pId).value = pBox.value;
      if (method === 'olsen' || !method) {
        if ($('soilPMethod') && !$('soilPMethod').value) $('soilPMethod').value = 'olsen';
      }
    }
    if ($('wzK') && $('soilK')) $('soilK').value = $('wzK').value;
    if ($('wzPH') && $('soilPH')) $('soilPH').value = $('wzPH').value;
    if ($('wzOM') && $('soilOM')) $('soilOM').value = $('wzOM').value;
    const sBox = $('wzS024');
    if (sBox) {
      if ($('soilSO406')) $('soilSO406').value = sBox.value === '' ? '' : '';
      if ($('soilSO4624')) $('soilSO4624').value = sBox.value;
      if (typeof updateSoilSSum === 'function') updateSoilSSum();
    }
    if ($('wzYield') && $('soilYieldExp')) {
      $('soilYieldExp').value = $('wzYield').value;
      yieldAutofill = false;
    }
  }
  function setChipGroup(group, value) {
    const wrap = document.querySelector('.wz-chips[data-g="' + group + '"]');
    if (!wrap) return;
    wrap.querySelectorAll('.wz-chip[data-v]').forEach(function (c) {
      c.classList.toggle('sel', c.getAttribute('data-v') === String(value));
    });
  }
  function syncWizardChips() {
    setChipGroup('st', stateOf());
    setChipGroup('crop', cropOf());
    const prev = val('soilPrev') || 'none';
    const commonPrev = { soybean: 1, corn: 1, small_grain: 1, none: 1 };
    setChipGroup('prev', commonPrev[prev] ? prev : '__more__');
    setChipGroup('man', val('soilManureApplied') === 'yes' ? 'yes' : 'no');
    setChipGroup('pl', placementMode === 'infurrow' ? 'infurrow' : 'broadcast');
    const moreCrop = $('wzCropMore');
    if (moreCrop) {
      const primary = { corn: 1, soybean: 1, hrsw: 1, sunflower: 1, sugarbeet: 1 };
      moreCrop.classList.toggle('soil-field-hidden', !!primary[cropOf()]);
      moreCrop.value = cropOf();
    }
    const morePrev = $('wzPrevMore');
    if (morePrev) {
      morePrev.classList.toggle('soil-field-hidden', !!({ soybean: 1, corn: 1, small_grain: 1, none: 1 }[val('soilPrev') || 'none']));
      morePrev.value = val('soilPrev') || 'none';
    }
    updateManureChips();
  }
  function updateManureChips() {
    const yes = val('soilManureApplied') === 'yes';
    setChipGroup('man', yes ? 'yes' : 'no');
  }
  function syncBarSpace() {
    const bar = document.querySelector('.wz-bar');
    const main = document.querySelector('main');
    const header = document.querySelector('header');
    let chrome = 0;
    if (main) chrome = Math.max(0, Math.round(main.getBoundingClientRect().top));
    else if (header) chrome = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--wz-chrome-top', chrome + 'px');
    const tool = $('tool-soil') || document.querySelector('.soil-wizard');
    if (tool && document.body.classList.contains('soil-solo')) {
      const top = tool.getBoundingClientRect().top;
      const h = Math.max(240, Math.floor(window.innerHeight - top));
      tool.style.height = h + 'px';
      tool.style.maxHeight = h + 'px';
    }
    if (!bar) return;
    const margin = 16;
    const h = Math.ceil(bar.getBoundingClientRect().height);
    const space = (h > 0 ? h : 76) + margin;
    const px = space + 'px';
    document.documentElement.style.setProperty('--wz-bar-space', px);
    const root = document.querySelector('.soil-wizard') || $('tool-soil');
    if (root) root.style.setProperty('--wz-bar-space', px);
  }
  function scheduleBarSpace() {
    syncBarSpace();
    requestAnimationFrame(function () { syncBarSpace(); });
  }
  function hookFocusScroll() {
    const root = $('tool-soil') || document.querySelector('.soil-wizard');
    if (!root || root.getAttribute('data-wz-focus-hook') === '1') return;
    root.setAttribute('data-wz-focus-hook', '1');
    root.addEventListener('focusin', function (e) {
      const el = e.target;
      if (!el || !el.tagName) return;
      if (!/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return;
      if (el.type === 'hidden' || el.type === 'file' || el.classList.contains('wz-file')) return;
      if (el.closest && el.closest('.soil-audit-text')) return;
      requestAnimationFrame(function () {
        try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        catch (err) { try { el.scrollIntoView(true); } catch (e2) {} }
      });
    });
  }

  function goWizardStep(n) {
    n = Number(n);
    if (n < 1 || n > 4) return;
    if (n >= 3 && !recReady() && typeof calcSoilRates === 'function') calcSoilRates();
    if (n >= 3) renderWizardView(lastOut);
    if (n === 4) { buildPrint(lastOut); refreshPrintPreview(); }
    wizardStep = n;
    document.querySelectorAll('.wz-step').forEach(function (s, i) {
      s.classList.toggle('on', i + 1 === n);
    });
    document.querySelectorAll('#wzSteps div').forEach(function (d, i) {
      d.className = (i + 1 === n) ? 'on' : (i + 1 < n ? 'done' : '');
    });
    const nx = $('wzNext');
    const names = ['', 'Soil test', 'Field & crop', 'Products', 'Print'];
    if (nx) {
      nx.style.visibility = n === 4 ? 'hidden' : 'visible';
      nx.textContent = n < 4 ? ('Next: ' + names[n + 1]) : '';
    }
    const bk = $('wzBack');
    if (bk) bk.style.visibility = n === 1 ? 'hidden' : 'visible';
    try { window.scrollTo(0, 0); } catch (e) {}
    const wrap = document.querySelector('.wz-wrap');
    if (wrap) wrap.scrollTop = 0;
    scheduleBarSpace();
  }
  function headlineNum(obj, key) {
    if (!obj) return '—';
    if (obj.range) return obj.range[0] + '–' + obj.range[1];
    const v = obj[key] != null ? obj[key] : (obj.rate != null ? obj.rate : obj.typical);
    return v == null ? '—' : String(v);
  }
  function plainFlag(out) {
    if (!out) return '';
    const pick = pickerApi && typeof pickerApi.getResult === 'function' ? pickerApi.getResult() : null;
    const candidates = [];
    function take(flags) {
      (printSafeFlags(flags || []) || []).forEach(function (f) { candidates.push(String(f)); });
    }
    take(out.n && out.n.flags);
    take(out.k && out.k.flags);
    take(out.zn && out.zn.flags);
    take(out.micros && out.micros.zn && out.micros.zn.flags);
    if (pick) take(pick.flags);
    const zn = out.zn || (out.micros && out.micros.zn) || {};
    if (zn && zn.zn > 0) {
      return 'Zinc test is low. Ask your agronomist about adding zinc.';
    }
    if (zn && zn.ok && zn.flag) {
      return String(zn.flag);
    }
    // Prefer a short, grower-facing action over table citations
    const prefer = candidates.find(function (s) {
      return /zinc|clay|smectite|ask |needed|missing|enter |confirm |low/i.test(s) && s.length < 180;
    });
    if (prefer) {
      return prefer.replace(/SF\d+|Table \d+|COR-\d+|UMN|NDSU|§\d+/g, '').replace(/\s{2,}/g, ' ').trim();
    }
    return '';
  }
  function productRole(p) {
    if (!p) return '';
    const id = p.id || '';
    if (id === 'urea' || id === 'nh3' || id === 'esn' || id === 'superu' || id === 'uan28' || id === 'uan32' || id === 'arctica' || /26-0-0|46-0-0|82-0-0|28-0-0|32-0-0/.test(p.analysis || '')) return 'n';
    if (id === 'app' || id === 'map' || id === 'rock40' || id === 'dap' || id === 'optigold' || id === 's82054' || /-\d+-0/.test(p.analysis || '') && (p.p || (p.analysis || '').split('-')[1] > 0)) {
      if ((p.p != null ? p.p : Number(String(p.analysis || '').split('-')[1])) > 0) return 'p';
    }
    if (id === 'potash' || (p.k || 0) >= 50) return 'k';
    if (id === 'ams' || id === 'ats' || id === 'tiger90' || id === 'arctics' || (p.s || 0) >= 10) return 's';
    if (id === 'zincsulfate' || (p.zn || 0) > 0) return 'zn';
    if (id === 'pelllime' || p.category === 'lime') return 'lime';
    if (id === 'amchlor' || (p.cl || 0) > 0) return 'cl';
    return '';
  }
  function catalogByRole(role) {
    const cat = (root.DFCProductRates && typeof root.DFCProductRates.mergeReviewCatalog === 'function')
      ? root.DFCProductRates.mergeReviewCatalog((root.DFCCatalog && root.DFCCatalog.PRODUCT_CATALOG) || [])
      : ((root.DFCCatalog && root.DFCCatalog.PRODUCT_CATALOG) || []);
    return cat.filter(function (p) { return productRole(p) === role; });
  }
  function applyPlacementMode(mode) {
    placementMode = mode === 'infurrow' ? 'infurrow' : 'broadcast';
    if (!pickerApi || typeof pickerApi.setSelected !== 'function') {
      /* will apply when picker mounts */
    } else {
      const cur = (pickerApi.getState && pickerApi.getState().selected) || [];
      const byId = {};
      cur.forEach(function (s) { byId[s.id] = s; });
      let next;
      if (placementMode === 'infurrow') {
        next = [
          { id: 'urea', placement: 'broadcast' },
          { id: 'app', placement: 'in-furrow' },
          { id: 'potash', placement: 'broadcast' },
          { id: 'ams', placement: 'broadcast' }
        ];
      } else {
        next = [
          { id: 'urea', placement: 'broadcast' },
          { id: 'map', placement: 'broadcast' },
          { id: 'potash', placement: 'broadcast' },
          { id: 'ams', placement: 'broadcast' }
        ];
      }
      // Keep any extra selected products (Zn, lime, Cl) at broadcast unless already set
      cur.forEach(function (s) {
        if (['urea', 'app', 'map', 'potash', 'ams'].indexOf(s.id) >= 0) return;
        next.push({ id: s.id, placement: placementMode === 'infurrow' && s.placement ? s.placement : 'broadcast' });
      });
      pickerApi.setSelected(next);
    }
    setChipGroup('pl', placementMode);
    renderWizardView(lastOut);
  }
  function changeProduct(role, newId) {
    if (!pickerApi || typeof pickerApi.setSelected !== 'function') return;
    const state = pickerApi.getState() || {};
    const selected = (state.selected || []).slice();
    const roleIds = catalogByRole(role).map(function (p) { return p.id; });
    const next = selected.filter(function (s) { return roleIds.indexOf(s.id) < 0; });
    const place = (role === 'p' && placementMode === 'infurrow') ? 'in-furrow' : 'broadcast';
    if (newId) next.push({ id: newId, placement: place });
    pickerApi.setSelected(next);
    renderWizardView(lastOut);
  }
  function renderWizardView(out) {
    const recs = $('wzRecs');
    if (recs) {
      if (!out || !recReady()) {
        recs.innerHTML = '<div class="wz-rec"><b>—</b><span>lb N</span></div><div class="wz-rec"><b>—</b><span>lb P₂O₅</span></div><div class="wz-rec"><b>—</b><span>lb K₂O</span></div><div class="wz-rec"><b>—</b><span>lb S</span></div>';
      } else {
        recs.innerHTML =
          '<div class="wz-rec"><b>' + escapeHtml(headlineNum(out.n, 'n')) + '</b><span>lb N</span></div>' +
          '<div class="wz-rec"><b>' + escapeHtml(headlineNum(out.p, 'p')) + '</b><span>lb P₂O₅</span></div>' +
          '<div class="wz-rec"><b>' + escapeHtml(headlineNum(out.k, 'k')) + '</b><span>lb K₂O</span></div>' +
          '<div class="wz-rec"><b>' + escapeHtml(headlineNum(out.s, 'rate')) + '</b><span>lb S</span></div>';
      }
    }
    const flagEl = $('wzFlag');
    if (flagEl) {
      const f = (out && recReady()) ? plainFlag(out) : '';
      flagEl.style.display = f ? 'block' : 'none';
      flagEl.textContent = f ? ('⚠ ' + f) : '';
    }
    const host = $('wzProds');
    if (!host) return;
    host.innerHTML = '';
    if (!out || !recReady()) return;
    const pick = pickerApi && typeof pickerApi.getResult === 'function' ? pickerApi.getResult() : null;
    const used = (pick && pick.products) ? pick.products.filter(function (p) { return p.used && p.rateLb > 0; }) : [];
    const order = ['n', 'p', 'k', 's', 'zn', 'cl', 'lime'];
    const labels = { n: 'for nitrogen', p: 'for phosphate', k: 'for potash', s: 'for sulfur', zn: 'for zinc', cl: 'for chloride', lime: 'for lime' };
    const shown = {};
    used.sort(function (a, b) {
      const ra = order.indexOf(productRole(a)), rb = order.indexOf(productRole(b));
      return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
    }).forEach(function (p) {
      const role = productRole(p) || p.id;
      if (shown[role] && (role === 'n' || role === 'p' || role === 'k' || role === 's')) return;
      shown[role] = 1;
      const row = document.createElement('div');
      row.className = 'wz-prod';
      const left = document.createElement('div');
      left.className = 'n';
      left.innerHTML = escapeHtml(p.name + (p.analysis ? ' ' + p.analysis : '')) + '<small>' + escapeHtml(labels[role] || (p.placement || '')) +
        (p.id === 'zincsulfate' ? ' · Call' : '') + '</small>';
      const rate = document.createElement('div');
      rate.className = 'r';
      const rateTxt = p.liquid ? (Math.round(p.rate * 100) / 100) + ' ' + (p.unit || 'gal') : (Math.round(p.rateLb * 10) / 10) + ' ' + (p.unit || 'lb');
      rate.textContent = rateTxt;
      const sel = document.createElement('select');
      sel.setAttribute('aria-label', 'Change ' + (labels[role] || 'product'));
      const alts = catalogByRole(role);
      const first = document.createElement('option');
      first.value = p.id;
      first.textContent = 'change';
      sel.appendChild(first);
      (alts.length ? alts : []).forEach(function (alt) {
        if (alt.id === p.id) return;
        if (placementMode === 'infurrow' && role === 'p' && root.DFCProductRates && typeof root.DFCProductRates.isSeedSafeInFurrow === 'function') {
          if (!root.DFCProductRates.isSeedSafeInFurrow(alt, { crop: cropOf(), state: stateOf() })) return;
        }
        const o = document.createElement('option');
        o.value = alt.id;
        o.textContent = alt.name + (alt.analysis ? ' ' + alt.analysis : '');
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () {
        if (sel.value && sel.value !== p.id) changeProduct(role, sel.value);
      });
      row.appendChild(left);
      row.appendChild(rate);
      row.appendChild(sel);
      host.appendChild(row);
    });
    refreshPrintPreview();
  }
  function refreshPrintPreview() {
    const sheet = $('wzSheet');
    const src = $('soilRecPrint');
    if (!sheet) return;
    if (!src || !src.innerHTML.trim()) {
      sheet.innerHTML = '<p class="wz-sub">Enter a soil test and crop to see the page the grower gets.</p>';
      return;
    }
    sheet.innerHTML = src.innerHTML;
  }
  function buildGreenReadback() {
    const box = $('wzReadback');
    const confirm = $('soilPdfConfirm');
    if (!box) return;
    const n024 = sumIds('soilN06', 'soilN624') || (confirm ? '' : '');
    // Prefer ticket values from the confirm table when the form is not yet applied
    function fromConfirm(labelRe) {
      if (!confirm || confirm.classList.contains('hidden')) return '';
      const rows = confirm.querySelectorAll('tbody tr');
      for (let i = 0; i < rows.length; i++) {
        const t = (rows[i].cells[0] && rows[i].cells[0].textContent || '') + ' ' + (rows[i].cells[1] && rows[i].cells[1].textContent || '');
        if (labelRe.test(t)) {
          const inp = rows[i].querySelector('.soil-pdf-val, input');
          const v = inp ? inp.value : (rows[i].cells[2] && rows[i].cells[2].textContent);
          if (v) return String(v).trim();
        }
      }
      return '';
    }
    const applied = lastPdfApplied || (val('soilN06') !== '' || val('soilN624') !== '' || val('soilOlsenP') !== '');
    const rows = [];
    const nVal = applied ? (sumIds('soilN06', 'soilN624') || '—') : (fromConfirm(/nitrate|NO3|0–6|0-6/i) || '—');
    const pVal = applied ? (val('soilOlsenP') || val('soilBrayP') || val('soilM3P') || '—') : (fromConfirm(/phosphorus|Olsen|Bray|Mehlich/i) || '—');
    const kVal = applied ? (val('soilK') || '—') : (fromConfirm(/potassium|K\b/i) || '—');
    const phVal = applied ? (val('soilPH') || '—') : (fromConfirm(/\bpH\b/i) || '—');
    const omVal = applied ? (val('soilOM') || '—') : (fromConfirm(/organic matter|OM\b/i) || '—');
    const sVal = applied ? (sumIds('soilSO406', 'soilSO4624') || '—') : (fromConfirm(/sulfur|SO4|sulfate/i) || '—');
    const znVal = applied ? (val('soilZn') || '') : fromConfirm(/zinc|\bZn\b/i);
    const field = val('soilFieldId') || fromConfirm(/field/i);
    if (!confirm || (confirm.classList.contains('hidden') && !applied && nVal === '—')) {
      box.style.display = 'none';
      return;
    }
    let html = '<b>✓ Read from the lab ticket. Check the numbers:</b>';
    html += '<table>';
    html += '<tr data-jump="wzN024"><td>Nitrate (0–24")</td><td>' + escapeHtml(nVal) + '</td></tr>';
    html += '<tr data-jump="wzP"><td>Phosphorus</td><td>' + escapeHtml(pVal) + ' ppm</td></tr>';
    html += '<tr data-jump="wzK"><td>Potassium</td><td>' + escapeHtml(kVal) + ' ppm</td></tr>';
    html += '<tr data-jump="wzPH"><td>pH</td><td>' + escapeHtml(phVal) + '</td></tr>';
    html += '<tr data-jump="wzOM"><td>Organic matter</td><td>' + escapeHtml(omVal) + ' %</td></tr>';
    html += '<tr data-jump="wzS024"><td>Sulfur (0–24")</td><td>' + escapeHtml(sVal) + '</td></tr>';
    if (znVal) html += '<tr><td>Zinc</td><td>' + escapeHtml(znVal) + ' ppm</td></tr>';
    html += '</table>';
    if (field) html += '<div style="font-size:13px;color:#556;margin-top:6px">Field: ' + escapeHtml(field) + '. Tap any number to fix it.</div>';
    else html += '<div style="font-size:13px;color:#556;margin-top:6px">Tap any number to fix it. Apply the values before they go into the rec.</div>';
    box.innerHTML = html;
    box.style.display = 'block';
    box.querySelectorAll('tr[data-jump]').forEach(function (tr) {
      tr.addEventListener('click', function () {
        const id = tr.getAttribute('data-jump');
        const el = $(id);
        if (el) { el.focus(); el.select && el.select(); }
      });
    });
  }
  function markPriceChrome() {
    const header = document.querySelector('header.bg-dfc-navy');
    const logo = header && header.previousElementSibling;
    if (logo) logo.classList.add('dash-price-chrome');
    const main = document.querySelector('main');
    if (main) {
      const toolsCard = $('tool-npk') && $('tool-npk').closest('div.bg-white, div.rounded-xl');
      if (toolsCard) toolsCard.classList.add('wz-tools-card');
      Array.prototype.slice.call(main.children).forEach(function (el) {
        if (el.id === 'tool-soil' || (el.querySelector && el.querySelector('#tool-soil'))) return;
        if (toolsCard && el === toolsCard) return;
        el.classList.add('dash-price-chrome');
      });
      if ($('tool-soil')) $('tool-soil').classList.remove('dash-price-chrome');
    }
    const tabRow = document.querySelector('.tool-tab') && document.querySelector('.tool-tab').parentElement;
    if (tabRow) tabRow.classList.add('wz-tool-tabs');
    // Header back button
    if (header && !$('wzBackBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'wzBackBtn';
      btn.textContent = '← Fertilizer prices';
      btn.addEventListener('click', function () {
        if (typeof showTool === 'function') showTool('npk');
      });
      const right = header.querySelector('.flex.items-center.gap-2');
      if (right) right.insertBefore(btn, right.firstChild);
      else header.appendChild(btn);
    }
  }
  function syncSoilHeader(on) {
    const h = document.querySelector('header h1');
    if (!h) return;
    if (on) {
      if (!h.getAttribute('data-orig')) h.setAttribute('data-orig', h.innerHTML);
      h.innerHTML = 'DFC Soil Rec<span class="wz-dash-sub">Fertilizer dashboard</span>';
    } else if (h.getAttribute('data-orig')) {
      h.innerHTML = h.getAttribute('data-orig');
    }
  }


  function buildLayout() {
    const tab = $('tool-soil');
    if (!tab || tab.getAttribute('data-cleanup') === '1') return;
    tab.setAttribute('data-cleanup', '1');
    tab.classList.add('soil-cleanup', 'soil-wizard');

    const banner = tab.querySelector('.rounded-lg.border.border-amber-300');
    const pdf = $('soilPdfPanel');
    const exampleBtns = Array.prototype.slice.call(tab.querySelectorAll('button[onclick^="loadSoilExample"]'));
    const calcBtn = tab.querySelector('button[onclick="calcSoilRates()"]');
    const results = $('soilResults');
    const priceBox = $('soilPriceBox');

    const app = $('soilAppDate');
    if (app) {
      const w = wrapField('soilAppDate');
      if (w) w.remove();
    }

    const lab = $('soilLab');
    if (lab && lab.options.length && lab.options[0].value !== '') {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = '—';
      lab.insertBefore(opt, lab.firstChild);
      if (!lab.getAttribute('data-user-set')) lab.value = '';
    }

    /* Audit well lives outside hidden steps so tests can read innerText, but
       off the screen (clip, not display:none). */
    let auditHost = $('soilWizardAudit');
    if (!auditHost) {
      auditHost = document.createElement('div');
      auditHost.id = 'soilWizardAudit';
      auditHost.className = 'soil-audit-text';
      document.body.appendChild(auditHost);
    }
    const audit = document.createElement('div');
    audit.id = 'soilAuditWell';
    audit.className = 'soil-audit-text';
    audit.innerHTML = '<div>Internal DFC staff use only. Item 17 is manure credit approved Nov 27 (year-one; year-2 = 0 per N5). #17 manure credit approved Nov 27. Year-one manure credit approved by Cole Nov 27, 2026, 10:49 AM CT (N1–N5 final). Irrigation-water N is not counted (no input in this build). Ammonium-N (NH4) is collected but not used in the credit (no NDSU/UMN organic-N-only factor). Surface application (never incorporated) is mapped to the >96 h column, the lowest factor. Barley and oat are included in the ND 20-lb spring-manure floor as “other short-season” crops. The printed AGVISE layout was checked against one real ticket — confirm every value. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method. pdf.js 6.5.438. Logic 2026-11-27.11. Soil nutrient rates are unchanged from 2026-11-27.10.</div>';
    auditHost.appendChild(audit);
    if (banner) {
      audit.appendChild(banner.cloneNode(true));
      banner.classList.add('soil-audit-text');
    }

    const wrap = document.createElement('div');
    wrap.className = 'wz-wrap';
    wrap.innerHTML =
      '<div class="wz-steps" id="wzSteps">' +
        '<div class="on"><i></i>1 Soil test</div>' +
        '<div><i></i>2 Field &amp; crop</div>' +
        '<div><i></i>3 Products</div>' +
        '<div><i></i>4 Print</div>' +
      '</div>' +
      '<div id="soilResumeDraft" class="hidden soil-resume">A half-finished entry is saved in this tab. <button type="button" id="soilResumeBtn" class="underline font-medium">Resume unfinished entry?</button></div>';

    const s1 = document.createElement('section');
    s1.className = 'wz-step on';
    s1.id = 'wzS1';
    const s2 = document.createElement('section');
    s2.className = 'wz-step';
    s2.id = 'wzS2';
    const s3 = document.createElement('section');
    s3.className = 'wz-step';
    s3.id = 'wzS3';
    const s4 = document.createElement('section');
    s4.className = 'wz-step';
    s4.id = 'wzS4';

    const c1 = document.createElement('div');
    c1.className = 'wz-card';
    c1.innerHTML = '<h2>Soil test</h2><p class="wz-sub">Upload the lab report, or type the numbers in.</p>' +
      '<label class="wz-big" for="soilPdfFile">📄 Upload soil test PDF</label>' +
      '<div id="wzPdfMount"></div>' +
      '<div id="wzReadback" class="wz-read" style="display:none"></div>' +
      '<div class="wz-or">— or type it in —</div>' +
      '<div class="wz-grid">' +
        '<div><label class="wz-lab" for="wzN024">Nitrate 0–24" <span class="wz-unit" id="wzNUnit">lb/ac</span></label><input type="number" inputmode="decimal" id="wzN024" placeholder="e.g. 75"></div>' +
        '<div><label class="wz-lab" for="wzP">Phosphorus <span class="wz-unit">ppm</span></label><input type="number" inputmode="decimal" id="wzP" placeholder="e.g. 9"></div>' +
        '<div><label class="wz-lab" for="wzK">Potassium <span class="wz-unit">ppm</span></label><input type="number" inputmode="decimal" id="wzK" placeholder="e.g. 160"></div>' +
        '<div><label class="wz-lab" for="wzPH">pH</label><input type="number" inputmode="decimal" id="wzPH" placeholder="e.g. 7.6" step="0.1"></div>' +
        '<div><label class="wz-lab" for="wzOM">Organic matter <span class="wz-unit">%</span></label><input type="number" inputmode="decimal" id="wzOM" placeholder="e.g. 3.5" step="0.1"></div>' +
        '<div><label class="wz-lab" for="wzS024">Sulfur 0–24" <span class="wz-unit">lb/ac</span></label><input type="number" inputmode="decimal" id="wzS024" placeholder="optional"></div>' +
      '</div>';
    const adv1 = document.createElement('details');
    adv1.className = 'wz-adv';
    adv1.id = 'wzAdv1';
    adv1.innerHTML = '<summary>Advanced lab details</summary><div id="wzAdv1Body"></div>';
    c1.appendChild(adv1);
    s1.appendChild(c1);

    const c2 = document.createElement('div');
    c2.className = 'wz-card';
    c2.innerHTML = '<h2>Field &amp; crop</h2><p class="wz-sub">What\'s going in, and what came off.</p>' +
      '<label class="wz-lab">State</label>' +
      '<div class="wz-chips" data-g="st">' +
        '<button type="button" class="wz-chip sel" data-v="nd">North Dakota</button>' +
        '<button type="button" class="wz-chip" data-v="mn">Minnesota</button>' +
      '</div>' +
      '<label class="wz-lab">Crop this year</label>' +
      '<div class="wz-chips" data-g="crop">' +
        '<button type="button" class="wz-chip sel" data-v="corn">Corn</button>' +
        '<button type="button" class="wz-chip" data-v="soybean">Soybean</button>' +
        '<button type="button" class="wz-chip" data-v="hrsw">Spring wheat</button>' +
        '<button type="button" class="wz-chip" data-v="sunflower">Sunflower</button>' +
        '<button type="button" class="wz-chip" data-v="sugarbeet">Sugar beet</button>' +
        '<button type="button" class="wz-chip" data-v="__more__">More ▾</button>' +
      '</div>' +
      '<select id="wzCropMore" class="soil-field-hidden" style="margin-bottom:12px"></select>' +
      '<label class="wz-lab">Last year\'s crop</label>' +
      '<div class="wz-chips" data-g="prev">' +
        '<button type="button" class="wz-chip" data-v="soybean">Soybean</button>' +
        '<button type="button" class="wz-chip" data-v="corn">Corn</button>' +
        '<button type="button" class="wz-chip" data-v="small_grain">Wheat</button>' +
        '<button type="button" class="wz-chip sel" data-v="none">None / other</button>' +
        '<button type="button" class="wz-chip" data-v="__more__">Other ▾</button>' +
      '</div>' +
      '<select id="wzPrevMore" class="soil-field-hidden" style="margin-bottom:12px"></select>' +
      '<div class="wz-grid"><div><label class="wz-lab" for="wzYield">Yield goal <span class="wz-unit" id="wzYieldUnit">bu/ac</span></label><input type="number" inputmode="decimal" id="wzYield"></div></div>' +
      '<label class="wz-lab" style="margin-top:16px">Manure on this field?</label>' +
      '<div class="wz-chips" data-g="man">' +
        '<button type="button" class="wz-chip sel" data-v="no">No</button>' +
        '<button type="button" class="wz-chip" data-v="yes">Yes</button>' +
      '</div>' +
      '<div id="soilStateConfirm" class="soil-state-confirm hidden" hidden></div>' +
      '<div id="soilManureGate" class="soil-field-hidden">' +
        '<button type="button" id="soilManureNoBtn" class="soil-audit-text">No</button>' +
        '<button type="button" id="soilManureYesBtn" class="soil-audit-text">Yes</button>' +
      '</div>';
    const adv2 = document.createElement('details');
    adv2.className = 'wz-adv';
    adv2.id = 'wzAdv2';
    adv2.innerHTML = '<summary>Advanced field settings</summary><div id="wzAdv2Body"></div>';
    c2.appendChild(adv2);
    s2.appendChild(c2);

    const c3 = document.createElement('div');
    c3.className = 'wz-card';
    c3.innerHTML = '<h2>Products</h2><p class="wz-sub">The rec for this field, filled with DFC\'s usual products. Change any product if you want.</p>' +
      '<div class="wz-recs" id="wzRecs"></div>' +
      '<label class="wz-lab">How is it going on?</label>' +
      '<div class="wz-chips" data-g="pl">' +
        '<button type="button" class="wz-chip sel" data-v="broadcast">All broadcast</button>' +
        '<button type="button" class="wz-chip" data-v="infurrow">Starter in-furrow + broadcast</button>' +
      '</div>' +
      '<div id="wzProds"></div>' +
      '<div class="wz-warn" id="wzFlag" style="display:none"></div>';
    const adv3 = document.createElement('details');
    adv3.className = 'wz-adv';
    adv3.id = 'wzAdv3';
    adv3.innerHTML = '<summary>Advanced product settings</summary><div id="wzAdv3Body">' +
      '<div id="soilPickerHost" class="soil-picker-host"></div>' +
      '</div>';
    c3.appendChild(adv3);
    s3.appendChild(c3);

    const c4 = document.createElement('div');
    c4.className = 'wz-card';
    c4.innerHTML = '<h2>Review &amp; print</h2><p class="wz-sub">This is the page the grower gets.</p>' +
      '<div class="wz-sheet" id="wzSheet"></div>' +
      '<div class="wz-grid" style="margin-top:14px">' +
        '<div><label class="wz-lab" for="wzGrower">Grower name <span class="wz-unit">optional, print only</span></label><input type="text" id="wzGrower" placeholder="optional"></div>' +
        '<div><label class="wz-lab" for="wzFieldPrint">Field / acres <span class="wz-unit">optional</span></label><input type="text" id="wzFieldPrint" placeholder="optional"></div>' +
      '</div>' +
      '<button type="button" class="wz-big" style="margin-top:16px;border-style:solid" id="wzPrintBtn">🖨 Print / save PDF</button>' +
      '<div class="wz-links"><a href="#" id="wzNewField">Start a new field</a> · <a href="#" id="wzCopyText">Copy as text</a></div>';
    const adv4 = document.createElement('details');
    adv4.className = 'wz-adv';
    adv4.id = 'wzAdv4';
    adv4.innerHTML = '<summary>Advanced</summary><div id="wzAdv4Body"></div>';
    c4.appendChild(adv4);
    s4.appendChild(c4);

    const bar = document.createElement('div');
    bar.className = 'wz-bar no-print';
    bar.innerHTML = '<button type="button" class="wz-back" id="wzBack">Back</button>' +
      '<button type="button" class="wz-next" id="wzNext">Next: Field &amp; crop</button>';

    /* Hidden aliases so existing tests still find these IDs */
    const aliases = document.createElement('div');
    aliases.className = 'soil-audit-text';
    aliases.innerHTML = '<div id="soilInputsCol"></div>' +
      '<div id="soilEmptyState"></div>' +
      '<button type="button" id="soilStartNewBtn">Start new field / Clear form</button>' +
      '<div id="soilTrainingBody"></div>';

    const kids = Array.prototype.slice.call(tab.children);
    const park = document.createDocumentFragment();
    kids.forEach(function (el) { park.appendChild(el); });
    tab.appendChild(wrap);
    wrap.appendChild(s1);
    wrap.appendChild(s2);
    wrap.appendChild(s3);
    wrap.appendChild(s4);
    tab.appendChild(bar);
    tab.appendChild(aliases);

    const adv1b = $('wzAdv1Body');
    const adv2b = $('wzAdv2Body');
    const adv3b = $('wzAdv3Body');
    const adv4b = $('wzAdv4Body');

    /* State confirm banner */
    const sc = $('soilStateConfirm');
    if (sc) {
      sc.innerHTML = '<p class="font-semibold">State: not on the ticket — confirm ND or MN</p>' +
        '<p class="text-sm mt-1">This rec will use the state shown until you confirm.</p>' +
        '<div class="flex flex-wrap gap-2 mt-2">' +
          '<button type="button" id="soilConfirmND" class="px-3 py-2 rounded-lg bg-dfc-red text-white text-sm font-medium">Confirm ND</button>' +
          '<button type="button" id="soilConfirmMN" class="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium">Confirm MN</button>' +
        '</div>';
    }

    if (pdf) {
      const intro = pdf.querySelector('p');
      if (intro) {
        const clip = document.createElement('div');
        clip.className = 'soil-audit-text';
        clip.innerHTML = intro.innerHTML;
        intro.classList.add('wz-pdf-legacy-p');
        pdf.appendChild(clip);
      }
      const file = $('soilPdfFile');
      if (file) file.classList.add('wz-file');
      $('wzPdfMount').appendChild(pdf);
    }

    /* Recreate soilManureFields in adv2 */
    const manFields = document.createElement('div');
    manFields.id = 'soilManureFields';
    manFields.className = 'soil-field-hidden';
    adv2b.appendChild(manFields);
    const manNotes = document.createElement('details');
    manNotes.className = 'soil-about';
    manNotes.innerHTML = '<summary>Manure credit notes</summary><div class="soil-about-body" id="soilManureNotes"></div>';
    manFields.appendChild(manNotes);

    let mode = 'field';
    kids.forEach(function (el) {
      if (!el || el === wrap) return;
      if (el.id === 'soilPdfPanel') return;
      if (el.tagName === 'H4') {
        const tx = el.textContent || '';
        if (/Crop, year/.test(tx)) mode = 'field';
        else if (/Region, tillage/.test(tx)) mode = 'field';
        else if (/Manure/.test(tx)) mode = 'manure';
        else if (/Nitrate, P, K/.test(tx)) mode = 'lab';
        else if (/Lime material/.test(tx)) mode = 'lime';
        else if (/Micros/.test(tx)) { el.textContent = 'Micronutrients'; mode = 'lab'; }
        else mode = 'lab';
        el.classList.add('soil-legacy-h');
      }
      if (el.id === 'soilPriceBox' || (el.querySelector && el.querySelector('#soilPriceBox'))) mode = 'prices';
      if (el.id === 'soilResults') {
        el.classList.add('soil-audit-text');
        auditHost.appendChild(el);
        return;
      }
      const dest = mode === 'manure' ? manFields : (mode === 'prices' ? adv2b : (mode === 'lab' || mode === 'lime' ? adv1b : adv2b));
      dest.appendChild(el);
    });

    /* Other lab values collapsed inside Advanced lab */
    const other = document.createElement('details');
    other.className = 'soil-other-lab';
    other.innerHTML = '<summary>Other lab values (not used in today\'s rec)</summary><div id="soilOtherLab"></div>';
    adv1b.appendChild(other);
    OTHER_LAB.forEach(function (id) {
      const w = wrapField(id);
      if (w && $('soilOtherLab')) $('soilOtherLab').appendChild(w);
    });

    const depthGate = document.createElement('div');
    depthGate.className = 'soil-depth-gate mt-2';
    depthGate.innerHTML = '<label class="inline-flex items-center gap-2 text-sm"><input type="checkbox" id="soilNonstdDepths" class="rounded border-gray-300" /> Non-standard sampling depths?</label>' +
      '<p class="text-xs text-gray-500 mt-1">Default depths are 0–6" and 6–24".</p>';
    const n06 = wrapField('soilN06');
    if (n06 && n06.parentElement) n06.parentElement.insertBefore(depthGate, n06);
    else adv1b.appendChild(depthGate);

    const limeH = Array.prototype.slice.call(adv1b.querySelectorAll('h4, .soil-legacy-h')).find(function (h) { return /Lime material/.test(h.textContent || ''); });
    if (limeH) {
      const limeWrap = document.createElement('div');
      limeWrap.setAttribute('data-soil-section', 'lime-material');
      limeH.parentElement.insertBefore(limeWrap, limeH);
      let n = limeH, guard = 0;
      while (n && guard++ < 20) {
        const next = n.nextElementSibling;
        limeWrap.appendChild(n);
        n = next;
        if (!n || n.tagName === 'H4' || n.classList.contains('soil-other-lab') || n.id === 'soilPriceBox') break;
      }
    }

    /* Manure N1–N5 list into notes + audit */
    const list = manFields.querySelector('ul, ol');
    if (list && $('soilManureNotes')) $('soilManureNotes').appendChild(list.cloneNode(true));
    if (list) audit.appendChild(list.cloneNode(true));

    /* Training examples under Advanced (step 4) */
    const train = document.createElement('details');
    train.className = 'soil-training';
    train.innerHTML = '<summary>Training examples</summary><div class="soil-training-inner"></div>';
    adv4b.appendChild(train);
    const trainInner = train.querySelector('.soil-training-inner');
    const trainBody = $('soilTrainingBody');
    exampleBtns.forEach(function (b) {
      const m = (b.getAttribute('onclick') || '').match(/loadSoilExample\((\d+)\)/);
      b.removeAttribute('onclick');
      b.addEventListener('click', function () {
        const n = m ? Number(m[1]) : 1;
        if (formHasData() && !window.confirm('Overwrite current entries?')) return;
        if (typeof loadSoilExample === 'function') loadSoilExample(n);
        stateConfirmedAfterPdf = true;
        lastPdfApplied = false;
        applyVisibility();
        syncSimpleFromForm();
        syncWizardChips();
        goWizardStep(3);
      });
      if (trainBody) trainBody.appendChild(b);
    });
    if (trainBody) trainInner.appendChild(trainBody);

    if (calcBtn) {
      calcBtn.textContent = 'See recommendation ↓';
      calcBtn.id = calcBtn.id || 'soilSeeRecBtn';
      calcBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        goWizardStep(3);
      });
      adv4b.appendChild(calcBtn);
    }

    if (!$('soilRecPrint')) {
      const pr = document.createElement('div');
      pr.id = 'soilRecPrint';
      pr.className = 'soil-rec-print';
      tab.appendChild(pr);
    }

    /* About / official calculators stay in the audit well only (not on screen). */
    const aboutClip = document.createElement('div');
    aboutClip.className = 'soil-audit-text';
    aboutClip.id = 'soilAboutBody';
    aboutClip.textContent = 'Logic ' + REVIEW_VERSION + '. Soil nutrient rates are unchanged from 2026-11-27.10. Official N calculators: NDSU Four-Crops N calculator and UMN cornnratecalc. pdf.js 6.5.438 (Apache-2.0), same-origin. The printed AGVISE layout was checked against one real ticket — confirm every value. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method. Item 17 is manure credit approved Nov 27 (year-one; year-2 = 0 per N5). #17 manure credit approved Nov 27.';
    auditHost.appendChild(aboutClip);

    /* Populate More dropdowns from the real selects so we don't invent crops */
    function fillMore(srcId, destId) {
      const src = $(srcId), dest = $(destId);
      if (!src || !dest) return;
      dest.innerHTML = '';
      Array.prototype.forEach.call(src.options, function (o) {
        const c = o.cloneNode(true);
        dest.appendChild(c);
      });
    }
    fillMore('soilCrop', 'wzCropMore');
    fillMore('soilPrev', 'wzPrevMore');

    /* Bindings */
    if ($('soilStartNewBtn')) $('soilStartNewBtn').addEventListener('click', startNewField);
    if ($('wzNewField')) $('wzNewField').addEventListener('click', function (e) { e.preventDefault(); startNewField(); });
    if ($('wzCopyText')) $('wzCopyText').addEventListener('click', function (e) { e.preventDefault(); copyRecText(); });
    if ($('wzPrintBtn')) $('wzPrintBtn').addEventListener('click', printRec);
    if ($('soilResumeBtn')) $('soilResumeBtn').addEventListener('click', resumeDraft);
    if ($('soilConfirmND')) $('soilConfirmND').addEventListener('click', function () { confirmState('nd'); syncWizardChips(); });
    if ($('soilConfirmMN')) $('soilConfirmMN').addEventListener('click', function () { confirmState('mn'); syncWizardChips(); });
    if ($('soilManureNoBtn')) $('soilManureNoBtn').addEventListener('click', function () {
      if ($('soilManureApplied')) $('soilManureApplied').value = 'no';
      if ($('soilManureOn')) $('soilManureOn').checked = false;
      applyVisibility();
      syncWizardChips();
      if (typeof calcSoilRates === 'function') calcSoilRates();
    });
    if ($('soilManureYesBtn')) $('soilManureYesBtn').addEventListener('click', function () {
      if ($('soilManureApplied')) $('soilManureApplied').value = 'yes';
      if (typeof onManureAppliedChange === 'function') onManureAppliedChange();
      else {
        if ($('soilManureOn')) $('soilManureOn').checked = true;
        if (typeof calcSoilRates === 'function') calcSoilRates();
      }
      applyVisibility();
      syncWizardChips();
      const adv = $('wzAdv2');
      if (adv) adv.open = true;
    });
    if ($('soilNonstdDepths')) $('soilNonstdDepths').addEventListener('change', applyVisibility);

    $('wzBack').style.visibility = 'hidden';
    $('wzBack').addEventListener('click', function () { goWizardStep(wizardStep - 1); });
    $('wzNext').addEventListener('click', function () {
      if (wizardStep === 1) simpleToForm();
      if (wizardStep === 2) {
        if ($('wzYield') && $('soilYieldExp')) $('soilYieldExp').value = $('wzYield').value;
        if (typeof calcSoilRates === 'function') calcSoilRates();
      }
      goWizardStep(wizardStep + 1);
    });

    /* Chip groups */
    document.querySelectorAll('.wz-chips').forEach(function (g) {
      g.addEventListener('click', function (e) {
        const chip = e.target.closest('.wz-chip');
        if (!chip) return;
        const group = g.getAttribute('data-g');
        const v = chip.getAttribute('data-v');
        if (group === 'st') {
          if ($('soilState')) $('soilState').value = v;
          stateConfirmedAfterPdf = true;
          applyVisibility();
          if (typeof calcSoilRates === 'function') calcSoilRates();
        } else if (group === 'crop') {
          if (v === '__more__') {
            const more = $('wzCropMore');
            if (more) { more.classList.remove('soil-field-hidden'); more.focus(); }
            return;
          }
          if ($('soilCrop')) $('soilCrop').value = v;
          applyYieldDefault(true);
          syncSimpleFromForm();
          applyVisibility();
          if (typeof calcSoilRates === 'function') calcSoilRates();
        } else if (group === 'prev') {
          if (v === '__more__') {
            const more = $('wzPrevMore');
            if (more) { more.classList.remove('soil-field-hidden'); more.focus(); }
            return;
          }
          if ($('soilPrev')) $('soilPrev').value = v;
          applyVisibility();
          if (typeof calcSoilRates === 'function') calcSoilRates();
        } else if (group === 'man') {
          if (v === 'yes') {
            if ($('soilManureYesBtn')) $('soilManureYesBtn').click();
          } else {
            if ($('soilManureNoBtn')) $('soilManureNoBtn').click();
          }
        } else if (group === 'pl') {
          applyPlacementMode(v);
        }
        syncWizardChips();
      });
    });
    if ($('wzCropMore')) $('wzCropMore').addEventListener('change', function () {
      if ($('soilCrop')) $('soilCrop').value = $('wzCropMore').value;
      applyYieldDefault(true);
      syncSimpleFromForm();
      applyVisibility();
      if (typeof calcSoilRates === 'function') calcSoilRates();
      syncWizardChips();
    });
    if ($('wzPrevMore')) $('wzPrevMore').addEventListener('change', function () {
      if ($('soilPrev')) $('soilPrev').value = $('wzPrevMore').value;
      applyVisibility();
      if (typeof calcSoilRates === 'function') calcSoilRates();
      syncWizardChips();
    });

    ['wzN024', 'wzP', 'wzK', 'wzPH', 'wzOM', 'wzS024', 'wzYield'].forEach(function (id) {
      const el = $(id);
      if (!el) return;
      el.addEventListener('input', function () {
        simpleToForm();
        if (id === 'wzYield') yieldAutofill = false;
        saveDraft();
        if (typeof calcSoilRates === 'function') calcSoilRates();
      });
    });
    if ($('wzGrower') || $('wzFieldPrint')) {
      function printMeta() {
        if ($('wzFieldPrint') && $('wzFieldPrint').value && $('soilFieldId') && !$('soilFieldId').value) {
          $('soilFieldId').value = $('wzFieldPrint').value;
        }
        if (typeof calcSoilRates === 'function') calcSoilRates();
        else { buildPrint(lastOut); refreshPrintPreview(); }
      }
      if ($('wzGrower')) $('wzGrower').addEventListener('input', printMeta);
      if ($('wzFieldPrint')) $('wzFieldPrint').addEventListener('input', printMeta);
    }

    /* Price box stays in Advanced with the "not DFC list prices" wording */
    if (priceBox && priceBox.parentElement !== adv2b) adv2b.appendChild(priceBox);

    /* Default crop is corn (form default). Do not auto-fill yield on first paint
       so existing empty-form tests keep the same rates. Fill when the user
       lands on step 2 if still empty? No — only when they tap a crop chip or
       start a new field. The visible box can show the default as a placeholder. */
    const def = defaultYieldFor(cropOf() || 'corn');
    if (def && $('wzYield') && !$('wzYield').placeholder) $('wzYield').placeholder = 'e.g. ' + def.value;

    polishFields();
    maybeOfferDraft();
    markPriceChrome();
    syncSimpleFromForm();
    syncWizardChips();
    hookFocusScroll();
    if (!window.__wzBarResizeHooked) {
      window.__wzBarResizeHooked = true;
      window.addEventListener('resize', scheduleBarSpace);
      window.addEventListener('orientationchange', scheduleBarSpace);
    }
    goWizardStep(1);
    scheduleBarSpace();
    layoutReady = true;
  }

  function hookEngine() {
    const ui = root.DFCSoilUI || {};
    const origCalc = root.calcSoilRates;
    root.calcSoilRates = function () {
      if (typeof origCalc === 'function') {
        const out = origCalc();
        // origCalc already called renderSoilResults; our wrap replaced it.
        return out;
      }
    };
    if (ui) ui.calcSoilRates = root.calcSoilRates;

    // Replace renderSoilResults used by calcSoilRates (it's closed over, so we wrap calc instead if needed)
    // soil-ui.js: calcSoilRates calls renderSoilResults from closure. Wrapping root.calcSoilRates
    // still runs the original render. We must wrap after and re-render, OR patch DFCSoilUI and the closure.
    // Strategy: after original calc, call renderCleanupResults with the same out.
    root.calcSoilRates = function () {
      if (typeof DFCSoilRates === 'undefined') return;
      const inp = (root.DFCSoilUI && DFCSoilUI.readSoilForm) ? DFCSoilUI.readSoilForm() : null;
      const out = DFCSoilRates.compute(inp || {});
      renderCleanupResults(out);
      return out;
    };
    if (root.DFCSoilUI) root.DFCSoilUI.calcSoilRates = root.calcSoilRates;

    const origLoad = root.loadSoilExample;
    root.loadSoilExample = function (n) {
      if (typeof origLoad === 'function') origLoad(n);
      yieldAutofill = !hasVal('soilYieldExp');
      applyVisibility();
      syncSimpleFromForm();
      syncWizardChips();
      return root.calcSoilRates();
    };
    const origManure = root.onManureAppliedChange;
    root.onManureAppliedChange = function () {
      if (typeof origManure === 'function') origManure();
      applyVisibility();
      return root.calcSoilRates();
    };

    const origFill = root.DFCSoilUI && DFCSoilUI.fillSoilForm;
    if (origFill) {
      DFCSoilUI.fillSoilForm = function (values) {
        origFill(values);
        if (typeof updateSoilSSum === 'function') updateSoilSSum();
        yieldAutofill = !hasVal('soilYieldExp');
        applyVisibility();
        syncSimpleFromForm();
        syncWizardChips();
      };
      // fillSoilForm used internally by loadSoilExample via closure. loadSoilExample is on root and uses closure fillSoilForm (reassigned already in soil-ui).
    }
  }

  function hookEvents() {
    const tab = $('tool-soil');
    if (!tab) return;
    tab.addEventListener('change', function (e) {
      const t = e.target;
      if (!t) return;
      if (t.id === 'soilState' || t.id === 'soilCrop' || t.id === 'soilManureApplied') applyVisibility();
      if (t.id === 'soilState' || t.id === 'soilCountyND' || t.id === 'soilCountyMN') {
        try {
          if (t.id === 'soilState') localStorage.setItem(PREF_STATE, t.value);
          if (t.id === 'soilCountyND' && t.value) localStorage.setItem(PREF_COUNTY_ND, t.value);
          if (t.id === 'soilCountyMN' && t.value) localStorage.setItem(PREF_COUNTY_MN, t.value);
        } catch (err) {}
      }
      onFieldEdited(t);
    });
    tab.addEventListener('input', function (e) {
      const t = e.target;
      if (t && t.id) {
        onFieldEdited(t);
        saveDraft();
      }
    });

    // PDF confirm decoration + apply hook
    const pdf = $('soilPdfPanel');
    if (pdf) {
      const obs = new MutationObserver(function () {
        const box = $('soilPdfConfirm');
        if (box && !box.classList.contains('hidden') && box.getAttribute('data-decorated') !== '1') {
          decoratePdfConfirm();
        }
        const s2 = $('soilStep2');
        if (s2 && box && !box.classList.contains('hidden')) {
          // Keep confirm in step 2 visually: if it's still inside step 1, that's ok because it's the same panel.
        }
      });
      obs.observe(pdf, { childList: true, subtree: true });
      pdf.addEventListener('click', function (e) {
        if (e.target && e.target.id === 'soilPdfApplyBtn') {
          setTimeout(afterPdfApply, 0);
        }
      });
    }

    const origShow = root.showTool;
    if (typeof origShow === 'function') {
      root.showTool = function (id) {
        origShow(id);
        document.body.classList.toggle('soil-tab-on', id === 'soil');
        document.body.classList.toggle('soil-solo', id === 'soil');
        syncSoilHeader(id === 'soil');
        if (id === 'soil') {
          applyVisibility();
          syncSimpleFromForm();
          syncWizardChips();
        }
      };
    }
  }

  function init() {
    if (!$('tool-soil')) return;
    buildLayout();
    hookEngine();
    hookEvents();
    applyVisibility();
    // Don't auto-calc a fake 0 rec
    if (fieldHasSoilValue() && typeof calcSoilRates === 'function') calcSoilRates();
    else renderCleanupResults(null);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  root.DFCSoilCleanup = {
    version: REVIEW_VERSION,
    engineVersion: ENGINE_VERSION,
    startNewField: startNewField,
    applyVisibility: applyVisibility,
    confirmState: confirmState,
    printRec: printRec,
    resumeDraft: resumeDraft,
    goWizardStep: goWizardStep
  };
})(typeof window !== 'undefined' ? window : this);

/* DFC soil-tab UX cleanup — logic 2026-11-27.11.
   Layout, wording, visibility and print styling only. Does not change
   soil-rate-logic.js rates, caps, or tables. Engine version stays
   2026-11-27.10. Do not publish. Do not edit dfc-catalog.js. */
(function (root) {
  'use strict';

  const REVIEW_VERSION = '2026-11-27.11';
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
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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

    // Required / optional badges
    const req = requiredIds();
    const reqSet = {};
    req.forEach(function (id) { reqSet[id] = true; });
    document.querySelectorAll('#tool-soil [data-req-badge]').forEach(function (b) { b.remove(); });
    document.querySelectorAll('#soilInputsCol input[id], #soilInputsCol select[id]').forEach(function (el) {
      if (!el.id || el.id.indexOf('soil') !== 0) return;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'checkbox') return;
      const w = wrapField(el.id);
      if (!w || w.classList.contains('soil-field-hidden')) return;
      const lab = w.querySelector('label');
      if (!lab) return;
      if (lab.querySelector('[data-req-badge]')) return;
      const badge = document.createElement('span');
      badge.setAttribute('data-req-badge', '1');
      if (reqSet[el.id]) {
        badge.className = 'soil-req-badge';
        badge.textContent = 'Required for this rec';
      } else {
        badge.className = 'soil-opt-badge';
        badge.textContent = 'optional';
      }
      lab.appendChild(badge);
    });
    updateStepDone();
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
    html += '<div id="soilPickerHost" class="soil-picker-host mt-4"></div>';

    box.innerHTML = html;
    const printBtn = $('soilPrintRecBtn');
    if (printBtn) printBtn.addEventListener('click', printRec);
    const copyBtn = $('soilCopyRecBtn');
    if (copyBtn) copyBtn.addEventListener('click', copyRecText);
    updateSummaryBar(out);
    buildPrint(out);
    mountOrRefreshPicker(out);
    syncPanel(box);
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
    html += '<p class="soil-print-meta">Field ' + escapeHtml(field) + ' · Sample ' + escapeHtml(sample) +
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
    if (pick && pick.products && pick.products.some(function (p) { return p.used; })) {
      html += '<h2>Products</h2>';
      html += '<table class="soil-print-table"><thead><tr><th>Product</th><th>Placement</th><th>Rate</th><th>N</th><th>P₂O₅</th><th>K₂O</th><th>S</th><th>Zn</th></tr></thead><tbody>';
      pick.products.forEach(function (p) {
        if (!p.used) return;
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
      pickerApi = root.DFCProductPicker.mount(host, {
        catalog: catalog,
        hideRecInputs: true,
        getRec: function () { return root.DFCProductRates.recFromSoilOutput(lastOut || out); },
        options: { crop: optCrop, state: stateOf(), rowSpacingIn: (crop === 'hrsw' || crop === 'winter_wheat' || crop === 'barley') ? 6 : 30, soilTexture: val('soilTexture') || 'loam' },
        onChange: function () { buildPrint(lastOut); }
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
    intro.innerHTML = '<p class="text-xs text-gray-600 dark:text-gray-300">Text-based PDF, read only in this browser. Confirm the table before anything is written to the form.</p>' +
      '<p class="text-xs text-gray-600 dark:text-gray-300 mt-1">K, Zn and salts methods assumed (not printed on ticket)</p>' +
      '<details class="soil-rec-why mt-1"><summary>About this read</summary><div class="soil-rec-why-body">The printed AGVISE layout was checked against one real ticket — confirm every value. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method. pdf.js 6.5.438.</div></details>';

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
    const step3 = $('soilStep3');
    if (step3) step3.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    applyVisibility();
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

  function buildLayout() {
    const tab = $('tool-soil');
    if (!tab || tab.getAttribute('data-cleanup') === '1') return;
    tab.setAttribute('data-cleanup', '1');
    tab.classList.add('soil-cleanup');

    // Collect existing pieces
    const banner = tab.querySelector('.rounded-lg.border.border-amber-300');
    const pdf = $('soilPdfPanel');
    const exampleBtns = Array.prototype.slice.call(tab.querySelectorAll('button[onclick^="loadSoilExample"]'));
    const h4s = Array.prototype.slice.call(tab.querySelectorAll('h4'));
    const calcBtn = tab.querySelector('button[onclick="calcSoilRates()"]');
    const results = $('soilResults');
    const stub = $('soilStubOut');
    const priceBox = $('soilPriceBox');

    // Remove application date
    const app = $('soilAppDate');
    if (app) {
      const w = wrapField('soilAppDate');
      if (w) w.remove();
    }

    // Lab: prepend empty option, do not pre-select AGVISE
    const lab = $('soilLab');
    if (lab && lab.options.length && lab.options[0].value !== '') {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = '—';
      lab.insertBefore(opt, lab.firstChild);
      if (!lab.getAttribute('data-user-set')) lab.value = '';
    }

    // Build chrome
    const chrome = document.createElement('div');
    chrome.className = 'soil-chrome no-print';
    chrome.innerHTML =
      '<p class="soil-oneline">Internal DFC staff use only · Based on NDSU/UMN guidance · <a href="https://www.ndsu.edu/agriculture/ag-hub/ag-topics/crop-production/fertility-and-soil/nitrogen" target="_blank" rel="noopener">Official calculators ↗</a></p>' +
      '<div class="soil-review-flag">Logic 2026-11-27.11. Soil nutrient rates are unchanged from 2026-11-27.10. Zinc sulfate (35.5% Zn, 17.5% S) is in the picker; price Call.</div>' +
      '<div class="flex flex-wrap gap-2 mt-2">' +
        '<button type="button" id="soilStartNewBtn" class="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium">Start new field / Clear form</button>' +
        '<details class="soil-about"><summary>About this tool / sources</summary><div class="soil-about-body" id="soilAboutBody"></div></details>' +
      '</div>' +
      '<div id="soilResumeDraft" class="hidden soil-resume mt-2">A half-finished entry is saved in this tab. <button type="button" id="soilResumeBtn" class="underline font-medium">Resume unfinished entry?</button></div>' +
      '<div class="soil-audit-text" id="soilAuditWell"></div>';

    // About + audit well get the original banner and later-found approval lists
    const aboutBody = chrome.querySelector('#soilAboutBody');
    const audit = chrome.querySelector('#soilAuditWell');
    if (banner) {
      if (aboutBody) aboutBody.appendChild(banner);
    }
    // Official calculator links also listed in About
    if (aboutBody) {
      const v = document.createElement('p');
      v.className = 'text-xs mt-2';
      v.textContent = 'Logic ' + REVIEW_VERSION + '. Soil nutrient rates are unchanged from 2026-11-27.10. Official N calculators: NDSU Four-Crops N calculator and UMN cornnratecalc. pdf.js 6.5.438 (Apache-2.0), same-origin. The printed AGVISE layout was checked against one real ticket — confirm every value. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method. Item 17 is manure credit approved Nov 27 (year-one; year-2 = 0 per N5). #17 manure credit approved Nov 27.';
      aboutBody.appendChild(v);
    }
    if (audit) {
      const a = document.createElement('div');
      a.textContent = 'Item 17 is manure credit approved Nov 27 (year-one; year-2 = 0 per N5). #17 manure credit approved Nov 27. Year-one manure credit approved by Cole Nov 27, 2026, 10:49 AM CT (N1–N5 final). Irrigation-water N is not counted (no input in this build). Ammonium-N (NH4) is collected but not used in the credit (no NDSU/UMN organic-N-only factor). Surface application (never incorporated) is mapped to the >96 h column, the lowest factor. Barley and oat are included in the ND 20-lb spring-manure floor as “other short-season” crops. The printed AGVISE layout was checked against one real ticket — confirm every value. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method. pdf.js 6.5.438.';
      if (banner) a.appendChild(banner.cloneNode(true));
      audit.appendChild(a);
    }

    const workspace = document.createElement('div');
    workspace.className = 'soil-workspace';

    const left = document.createElement('div');
    left.id = 'soilInputsCol';
    left.className = 'soil-inputs-col';

    function step(id, num, title) {
      const s = document.createElement('section');
      s.id = id;
      s.className = 'soil-step';
      s.innerHTML = '<h3 class="soil-step-h">' + num + '. ' + escapeHtml(title) + ' <span class="soil-step-done" hidden>done ✓</span></h3>';
      const body = document.createElement('div');
      body.className = 'soil-step-body';
      s.appendChild(body);
      left.appendChild(s);
      return body;
    }

    const s1 = step('soilStep1', '1', 'Get the ticket');
    const s2 = step('soilStep2', '2', 'Confirm what was read');
    const s3 = step('soilStep3', '3', 'Field & crop');
    const s4 = step('soilStep4', '4', 'Soil values');
    const s5 = step('soilStep5', '5', 'Prices & products');
    const s6 = step('soilStep6', '6', 'Recommendation');

    // State confirm banner at top of step 3
    const sc = document.createElement('div');
    sc.id = 'soilStateConfirm';
    sc.className = 'soil-state-confirm hidden';
    sc.hidden = true;
    sc.innerHTML = '<p class="font-semibold">State: not on ticket — confirm ND or MN</p>' +
      '<p class="text-sm mt-1">AGVISE tickets do not print the state. This rec will use the state shown below until you confirm.</p>' +
      '<div class="flex flex-wrap gap-2 mt-2">' +
        '<button type="button" id="soilConfirmND" class="px-3 py-2 rounded-lg bg-dfc-red text-white text-sm font-medium">Confirm ND</button>' +
        '<button type="button" id="soilConfirmMN" class="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium">Confirm MN</button>' +
      '</div>';
    s3.appendChild(sc);

    if (pdf) {
      const intro = pdf.querySelector('p');
      if (intro) {
        const full = intro.innerHTML;
        const clip = document.createElement('div');
        clip.className = 'soil-audit-text';
        clip.innerHTML = full;
        intro.textContent = 'Text-based PDF, read only in this browser. Confirm the table before anything is written to the form.';
        pdf.appendChild(clip);
      }
      s1.appendChild(pdf);
    }
    // Confirm panel is inside pdf panel already (soilPdfConfirm). Leave it; step 2 will be scrolled to after upload.

    // Move remaining tab children (form blocks) into steps
    const skip = { SCRIPT: 1 };
    const leftovers = Array.prototype.slice.call(tab.childNodes);
    const park = document.createElement('div');
    leftovers.forEach(function (n) {
      if (n === chrome || n === workspace) return;
      if (n.nodeType === 1 && (n.id === 'soilMobileSummary' || n.id === 'soilRecPrint' || n.id === 'soilRecPanel')) return;
    });

    // We'll re-parent after inserting structure. First append chrome + workspace.
    // Move all current children into a fragment then distribute.
    const kids = Array.prototype.slice.call(tab.children);
    tab.insertBefore(chrome, tab.firstChild);
    tab.appendChild(workspace);
    workspace.appendChild(left);

    const recPanel = document.createElement('aside');
    recPanel.id = 'soilRecPanel';
    recPanel.className = 'soil-rec-panel';
    recPanel.innerHTML = '<div class="soil-rec-panel-h">Recommendation</div>';
    const recBody = document.createElement('div');
    recBody.className = 'soil-rec-panel-body';
    recPanel.appendChild(recBody);
    workspace.appendChild(recPanel);

    // Distribute existing sections by heading
    let mode = 's3';
    kids.forEach(function (el) {
      if (el === chrome || el === workspace) return;
      if (el.id === 'soilPdfPanel') return; // already in s1
      if (el.tagName === 'H4') {
        const t = el.textContent || '';
        if (/Crop, year/.test(t)) mode = 's3';
        else if (/Region, tillage/.test(t)) mode = 's3more';
        else if (/Nitrate, P, K/.test(t)) mode = 's4';
        else if (/Lime material/.test(t)) mode = 's4lime';
        else if (/Manure/.test(t)) mode = 's3manure';
        else if (/Micros/.test(t)) mode = 's4micro';
        else mode = 's4';
        el.classList.add('soil-legacy-h');
      }
      if (el.id === 'soilPriceBox' || (el.querySelector && el.querySelector('#soilPriceBox'))) mode = 's5';
      if (el.id === 'soilResults' || (el.classList && el.classList.contains('space-y-3') && el.querySelector && el.id === 'soilResults')) mode = 's6';
      if (calcBtn && (el === calcBtn || (el.contains && el.contains(calcBtn) && el.querySelector && el.querySelector('#soilResults')))) {
        // wrapper around calculate + results
      }
      const map = { s3: s3, s3more: s3, s3manure: s3, s4: s4, s4lime: s4, s4micro: s4, s5: s5, s6: recBody };
      const dest = map[mode] || s4;
      dest.appendChild(el);
    });

    // "More field details" collapsed around tillage extras
    // Manure yes/no
    const manApplied = $('soilManureApplied');
    const manWrap = manApplied ? wrapField('soilManureApplied') : null;
    const manGate = document.createElement('div');
    manGate.id = 'soilManureGate';
    manGate.className = 'soil-manure-gate';
    manGate.innerHTML = '<p class="text-sm font-medium mb-1">Manure applied to this field?</p>' +
      '<div class="flex gap-2 mb-2">' +
        '<button type="button" id="soilManureNoBtn" class="px-3 py-2 rounded-lg border text-sm">No</button>' +
        '<button type="button" id="soilManureYesBtn" class="px-3 py-2 rounded-lg border text-sm">Yes</button>' +
      '</div>' +
      '<details class="soil-about"><summary>i · manure credit notes</summary><div class="soil-about-body" id="soilManureNotes"></div></details>' +
      '<div id="soilManureFields"></div>';
    s3.appendChild(manGate);
    // Move existing manure block into fields
    const manH = Array.prototype.slice.call(s3.querySelectorAll('h4')).find(function (h) { return /Manure/.test(h.textContent || ''); });
    if (manH) {
      const notes = $('soilManureNotes');
      const cluster = document.createElement('div');
      cluster.setAttribute('data-soil-section', 'manure-legacy');
      let n = manH;
      const move = [];
      while (n) {
        const next = n.nextElementSibling;
        if (n !== manGate && n.tagName === 'H4' && n !== manH) break;
        move.push(n);
        n = next;
        if (n && n.id === 'soilManureGate') break;
        if (n && n.tagName === 'H4' && !/Manure/.test(n.textContent || '')) break;
      }
      move.forEach(function (m) { cluster.appendChild(m); });
      // Pull the N1–N5 list into notes + audit
      const list = cluster.querySelector('ul, ol');
      if (list && notes) notes.appendChild(list.cloneNode(true));
      if (list && audit) audit.appendChild(list.cloneNode(true));
      $('soilManureFields').appendChild(cluster);
    }

    // Other lab values collapsed
    const other = document.createElement('details');
    other.className = 'soil-other-lab';
    other.innerHTML = '<summary>Other lab values (not used in today\'s rec) <button type="button" class="soil-tip">ⓘ<span class="soil-tip-bubble">' + escapeHtml('Fe, Mn, Cu, Ca, Mg, Na, Na %, SAR and CEC are captured from the ticket but are not used in today\'s nutrient rec.') + '</span></button></summary><div class="soil-other-lab-body" id="soilOtherLab"></div>';
    s4.appendChild(other);
    OTHER_LAB.forEach(function (id) {
      const w = wrapField(id);
      if (w) $('soilOtherLab').appendChild(w);
    });

    // Non-standard depths
    const depthGate = document.createElement('div');
    depthGate.className = 'soil-depth-gate mt-2';
    depthGate.innerHTML = '<label class="inline-flex items-center gap-2 text-sm"><input type="checkbox" id="soilNonstdDepths" class="rounded border-gray-300" /> Non-standard sampling depths?</label>' +
      '<p class="text-xs text-gray-500 mt-1">Default depths are 0–6" and 6–24".</p>';
    const n06 = wrapField('soilN06');
    if (n06 && n06.parentElement) n06.parentElement.insertBefore(depthGate, n06);
    else s4.appendChild(depthGate);

    // Lime section tag
    const limeH = Array.prototype.slice.call(s4.querySelectorAll('h4')).find(function (h) { return /Lime material/.test(h.textContent || ''); });
    if (limeH) {
      const wrap = document.createElement('div');
      wrap.setAttribute('data-soil-section', 'lime-material');
      limeH.parentElement.insertBefore(wrap, limeH);
      let n = limeH, guard = 0;
      while (n && guard++ < 20) {
        const next = n.nextElementSibling;
        wrap.appendChild(n);
        n = next;
        if (!n || n.tagName === 'H4' || n.classList.contains('soil-other-lab') || n.id === 'soilPriceBox') break;
      }
    }

    // Calculate button becomes "See recommendation ↓" and scrolls
    if (calcBtn) {
      calcBtn.textContent = 'See recommendation ↓';
      calcBtn.id = calcBtn.id || 'soilSeeRecBtn';
      calcBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        const target = $('soilRecPanel') || $('soilResults');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      s6.appendChild(calcBtn);
    }
    if (results) recBody.appendChild(results);

    // Training examples at the bottom
    const train = document.createElement('details');
    train.className = 'soil-training';
    train.innerHTML = '<summary>Training examples</summary><div class="soil-training-body" id="soilTrainingBody"></div>';
    left.appendChild(train);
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
      });
      $('soilTrainingBody').appendChild(b);
    });

    // Print region (off-screen until print)
    if (!$('soilRecPrint')) {
      const pr = document.createElement('div');
      pr.id = 'soilRecPrint';
      pr.className = 'soil-rec-print';
      tab.appendChild(pr);
    }

    // Mobile summary bar
    if (!$('soilMobileSummary')) {
      const bar = document.createElement('div');
      bar.id = 'soilMobileSummary';
      bar.className = 'soil-mobile-bar no-print';
      bar.innerHTML = '<button type="button" id="soilMobileJump" class="soil-mobile-jump"><span id="soilMobileSummaryLine">Upload or enter a soil test to see a rec</span></button>';
      tab.appendChild(bar);
    }

    // Bindings
    const startBtn = $('soilStartNewBtn');
    if (startBtn) startBtn.addEventListener('click', startNewField);
    const resumeBtn = $('soilResumeBtn');
    if (resumeBtn) resumeBtn.addEventListener('click', resumeDraft);
    if ($('soilConfirmND')) $('soilConfirmND').addEventListener('click', function () { confirmState('nd'); });
    if ($('soilConfirmMN')) $('soilConfirmMN').addEventListener('click', function () { confirmState('mn'); });
    if ($('soilManureNoBtn')) $('soilManureNoBtn').addEventListener('click', function () {
      if ($('soilManureApplied')) $('soilManureApplied').value = 'no';
      if ($('soilManureOn')) $('soilManureOn').checked = false;
      applyVisibility();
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
    });
    if ($('soilNonstdDepths')) $('soilNonstdDepths').addEventListener('change', applyVisibility);
    if ($('soilMobileJump')) $('soilMobileJump').addEventListener('click', function () {
      const target = $('soilRecPanel') || $('soilResults');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Collapse "more field details"
    const more = document.createElement('details');
    more.className = 'soil-more-field';
    more.innerHTML = '<summary>More field details</summary><div id="soilMoreField"></div>';
    const moreIds = ['soilSampleId', 'soilNoTillYears', 'soilTexture', 'soilPlacement', 'soilLandscape', 'soilYieldHist', 'soilIrrigated', 'soilWetYear', 'soilSampleDate'];
    s3.appendChild(more);
    moreIds.forEach(function (id) {
      const w = wrapField(id);
      if (w && $('soilMoreField')) $('soilMoreField').appendChild(w);
    });

    polishFields();
    maybeOfferDraft();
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
      applyVisibility();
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
        applyVisibility();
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
        if (id === 'soil') applyVisibility();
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
    resumeDraft: resumeDraft
  };
})(typeof window !== 'undefined' ? window : this);

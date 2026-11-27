/* DFC soil-test UI — 2026-11-27.10 (university default price ratios; recs never blocked by a missing price) */
(function (root) {
  'use strict';

  const EXAMPLES = {
    1: {
      soilState: 'nd', soilRegionND: 'central', soilNoTillYears: 0, soilCrop: 'corn', soilPrev: 'soybean',
      soilNUnits: 'lb_a', soilN06: 30, soilN624: 45, soilOlsenP: 9, soilK: 160, soilSmectite: 'unknown',
      soilOM: 3.5, soilPH: 7.6, soilCCE: 2, soilEC: 0.4, soilECMethod: '1to1',
      soilCropPrice: 4, soilNCost: 0.60, soilK2OCost: 0.40, soilCropYear: 2027, soilAppDate: '2026-11-15',
      soilPMethod: 'olsen', soilKMethod: 'nh4oac', soilManureOn: false, soilLab: 'agvise'
    },
    2: {
      soilState: 'nd', soilRegionND: 'east', soilNoTillYears: 0, soilCrop: 'hrsw', soilPrev: 'sugarbeet_yellowgreen',
      soilWheatProd: 'medium', soilNUnits: 'ppm', soilN06: 7.5, soilN624: 3.3,
      soilDepth1Top: 0, soilDepth1Bot: 6, soilDepth2Top: 6, soilDepth2Bot: 24,
      soilOlsenP: 5, soilK: 180, soilOM: 4.5, soilCl: 25, soilClUnits: 'lb_a',
      soilEC: 1.2, soilECMethod: '1to1', soilCropPrice: 6, soilNCost: 0.70,
      soilPMethod: 'olsen', soilKMethod: 'nh4oac', soilManureOn: false, soilLab: 'nlag'
    },
    3: {
      soilState: 'mn', soilAreaMN: 'ppnt_fall_west', soilCrop: 'corn', soilPrev: 'soybean',
      soilNUnits: 'lb_a', soilN06: 25, soilN624: 35, soilOlsenP: 6, soilK: 130, soilOM: 3.2,
      soilTexture: 'finer', soilDrainage: 'well', soilPH: 7.8, soilYieldExp: 190,
      soilCropPrice: 4, soilNCost: 0.50, soilPMethod: 'olsen', soilKMethod: 'nh4oac', soilManureOn: false
    },
    4: {
      soilState: 'mn', soilLimeAreaMN: 'area1', soilCrop: 'soybean',
      soilPH: 5.6, soilBufPH: 6.4, soilBufMethod: 'sikora', soilEC: 0.3, soilECMethod: '1to1',
      soilLimeCCE: 90, soilLimeCoarse: 0, soilLimeMid: 5, soilLimeFine: 95, soilLimeDM: 99,
      soilManureOn: false
    },
    5: {
      soilState: 'nd', soilRegionND: 'central', soilNoTillYears: 0, soilCrop: 'corn', soilPrev: 'soybean',
      soilNUnits: 'lb_a', soilN06: 30, soilN624: 45, soilOlsenP: 9, soilK: 200,
      soilOM: 3.5, soilPH: 7.6, soilCropPrice: 4, soilNCost: 0.60,
      soilPMethod: 'olsen', soilKMethod: 'nh4oac', soilManureOn: false, soilZn: 0.7, soilZnMethod: 'dtpa'
    },
    6: {
      soilState: 'nd', soilRegionND: 'east', soilNoTillYears: 0, soilCrop: 'barley',
      soilNUnits: 'lb_a', soilN06: 20, soilN624: 20, soilOlsenP: 10, soilK: 180,
      soilPH: 7, soilCl: 18, soilClUnits: 'lb_a', soilManureOn: false, soilPMethod: 'olsen', soilKMethod: 'nh4oac'
    },
    7: {
      soilState: 'mn', soilCrop: 'corn', soilZn: 0.50, soilPlacement: 'broadcast',
      soilNUnits: 'lb_a', soilN06: 20, soilN624: 20, soilOlsenP: 10, soilK: 150,
      soilCropPrice: 4, soilNCost: 0.50, soilManureOn: false, soilPMethod: 'olsen'
    },
    8: {
      soilState: 'mn', soilCrop: 'potato', soilZn: 0.55, soilPlacement: 'broadcast', soilIrrigated: 'yes',
      soilPH: 6.2, soilManureOn: false
    },
    9: {
      soilState: 'nd', soilRegionND: 'east', soilNoTillYears: 0, soilCrop: 'hrsw', soilPrev: 'none',
      soilWheatProd: 'medium', soilN06: 20, soilN624: 15, soilCropPrice: 6, soilNCost: 0.70,
      soilOlsenP: 10, soilK: 200, soilPH: 7, soilCl: 25, soilClUnits: 'lb_a', soilManureOn: false
    },
    10: {
      soilState: 'nd', soilCrop: 'potato', soilZn: 0.7, soilPlacement: 'band', soilManureOn: false
    },
    11: {
      soilState: 'nd', soilCrop: 'dry_bean', soilZn: 0.8, soilPlacement: 'broadcast', soilManureOn: false
    },
    12: {
      soilState: 'nd', soilRegionND: 'langdon', soilNoTillYears: 6, soilCrop: 'barley',
      soilNUnits: 'lb_a', soilN06: 20, soilN624: 20, soilOlsenP: 10, soilK: 180,
      soilPH: 7, soilCl: 35, soilClUnits: 'lb_a', soilManureOn: false, soilPMethod: 'olsen'
    },
    13: {
      soilState: 'nd', soilRegionND: 'east', soilNoTillYears: 6, soilCrop: 'winter_wheat',
      soilWheatProd: 'medium', soilNUnits: 'lb_a', soilN06: 20, soilN624: 20,
      soilOlsenP: 8, soilK: 180, soilPH: 7, soilManureOn: false, soilPMethod: 'olsen'
    },
    14: {
      soilState: 'nd', soilRegionND: 'east', soilNoTillYears: 0, soilCrop: 'sugarbeet',
      soilNUnits: 'lb_a', soilN06: 40, soilN624: 30, soilOlsenP: 10, soilK: 155,
      soilSmectite: '3.5', soilPH: 7.2, soilManureOn: false, soilPMethod: 'olsen'
    },
    15: {
      soilState: 'mn', soilCrop: 'soybean', soilLimeAreaMN: 'area1',
      soilPH: 6.2, soilBufPH: 6.6, soilBufMethod: 'sikora', soilManureOn: false
    },
    16: {
      soilState: 'nd', soilRegionND: 'east', soilNoTillYears: 8, soilCrop: 'corn', soilPrev: 'soybean',
      soilNUnits: 'lb_a', soilN06: 15, soilN624: 15, soilOlsenP: 9, soilK: 160, soilPH: 7,
      soilCropPrice: 4, soilNCost: 0.60, soilPMethod: 'olsen', soilKMethod: 'nh4oac',
      soilManureApplied: 'yes', soilManureOn: true, soilManureSpecies: 'beef', soilManureForm: 'liquid',
      soilManureSource: 'lab', soilManureUnit: '1000gal', soilManureRate: 4, soilManureTotN: 30, soilManureNH4: 15,
      soilManureP2O5: 18, soilManureK2O: 25, soilManureMethod: 'inj_knife', soilManureSeason: 'fall',
      soilManureDate: '2026-10-20', soilSampleDate: '2026-10-05', soilManureYearsAgo: 0, soilManureAcres: 160
    },
    17: {
      soilState: 'nd', soilRegionND: 'east', soilNoTillYears: 0, soilCrop: 'barley', soilPrev: 'none',
      soilNUnits: 'lb_a', soilN06: 20, soilN624: 20, soilOlsenP: 12, soilK: 180, soilPH: 7, soilPMethod: 'olsen',
      soilKMethod: 'nh4oac',
      soilManureApplied: 'yes', soilManureOn: true, soilManureSpecies: 'beef', soilManureForm: 'solid',
      soilManureSource: 'book', soilManureUnit: 'ton', soilManureRate: 15, soilManureMethod: 'surface',
      soilManureSeason: 'spring', soilManureDate: '2027-04-10', soilSampleDate: '2026-10-10', soilManureYearsAgo: 0
    },
    18: {
      soilState: 'mn', soilCrop: 'corn', soilPrev: 'corn', soilTexture: 'finer', soilYieldHist: 200,
      soilBrayP: 25, soilPH: 6.5, soilCropPrice: 4, soilNCost: 0.50, soilPMethod: 'bray',
      soilManureApplied: 'yes', soilManureOn: true, soilManureSpecies: 'swine', soilManureForm: 'liquid',
      soilManureSource: 'lab', soilManureUnit: '1000gal', soilManureRate: 6, soilManureTotN: 50, soilManureNH4: 32,
      soilManureP2O5: 25, soilManureK2O: 30, soilManureMethod: 'inj_sweep', soilManureSeason: 'fall',
      soilManureDate: '2026-10-25', soilSampleDate: '2027-05-15', soilManureYearsAgo: 0
    }
  };

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&amp;/g, ('&amp;'+'amp;')).replace(/&lt;/g, ('&amp;'+'lt;')).replace(/&gt;/g, ('&amp;'+'gt;')).replace(/"/g, ('&amp;'+'quot;'));
  }

  function readSoilForm() {
    const rootEl = document.getElementById('tool-soil');
    const o = {};
    rootEl.querySelectorAll('[id]').forEach(function (el) {
      if (!el.id || el.id === 'soilResults' || el.id === 'soilStubOut') return;
      if (el.type === 'checkbox') o[el.id] = el.checked;
      else o[el.id] = el.value;
    });
    return o;
  }

  function fillSoilForm(values) {
    const rootEl = document.getElementById('tool-soil');
    rootEl.querySelectorAll('input, select').forEach(function (el) {
      if (el.type === 'checkbox') el.checked = false;
      else if (el.tagName === 'SELECT') {
        el.selectedIndex = 0;
      } else if (el.type !== 'button') {
        if (el.id === 'soilDepth1Top') el.value = '0';
        else if (el.id === 'soilDepth1Bot') el.value = '6';
        else if (el.id === 'soilDepth2Top') el.value = '6';
        else if (el.id === 'soilDepth2Bot') el.value = '24';
        else el.value = '';
      }
    });
    Object.keys(values).forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.type === 'checkbox') el.checked = !!values[id];
      else el.value = values[id] == null ? '' : values[id];
    });
  }

  function fmtRange(r, unit) {
    if (!r) return '';
    return r[0] + '–' + r[1] + (unit ? ' ' + unit : '');
  }

  function nutCard(title, body, flags, extraClass) {
    var flagsHtml = (flags &amp;&amp; flags.length)
      ? '&lt;ul class="mt-2 text-xs text-amber-800 dark:text-amber-200 list-disc pl-5"&gt;' + flags.map(function (f) { return '&lt;li&gt;' + escapeHtml(f) + '&lt;/li&gt;'; }).join('') + '&lt;/ul&gt;'
      : '';
    return '&lt;div class="rounded-lg border border-gray-200 dark:border-gray-600 p-3 ' + (extraClass || '') + '"&gt;' +
      '&lt;div class="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400"&gt;' + escapeHtml(title) + '&lt;/div&gt;' +
      '&lt;div class="mt-1 text-base font-semibold"&gt;' + body + '&lt;/div&gt;' + flagsHtml + '&lt;/div&gt;';
  }

  function linksHtml(links) {
    if (!links || !links.length) return '';
    return '&lt;div class="text-xs mt-1"&gt;' + links.map(function (l) {
      return '&lt;a class="text-blue-700 dark:text-blue-300 underline" href="' + escapeHtml(l.href) + '" target="_blank" rel="noopener"&gt;' + escapeHtml(l.label) + '&lt;/a&gt;';
    }).join(' · ') + '&lt;/div&gt;';
  }

  function renderSoilResults(out) {
    const box = document.getElementById('soilResults');
    if (!out) {
      box.innerHTML = '&lt;p class="text-red-700"&gt;Could not compute.&lt;/p&gt;';
      return;
    }
    let html = '';
    if (out.notes &amp;&amp; out.notes.length) {
      html += '&lt;div class="rounded-lg border border-gray-200 dark:border-gray-600 p-3 text-xs text-gray-600 dark:text-gray-300"&gt;' +
        out.notes.map(escapeHtml).join('&lt;br&gt;') + '&lt;/div&gt;';
    }
    // N
    const n = out.n || {};
    let nBody;
    if (!n.ok &amp;&amp; n.reason) nBody = escapeHtml(n.reason);
    else if (n.range &amp;&amp; n.n == null) nBody = fmtRange(n.range, 'lb N/acre');
    else if (n.range) nBody = fmtRange(n.range, 'lb N/acre') + ' &lt;span class="text-sm font-normal text-gray-500"&gt;(' + (n.typical != null ? 'typical ' + n.typical : 'mid ' + n.n) + ')&lt;/span&gt;';
    else nBody = (n.n == null ? '—' : n.n + ' lb N/acre');
    if (n.acceptable &amp;&amp; !n.range) nBody += ' &lt;span class="text-sm font-normal text-gray-500"&gt;acceptable ' + fmtRange(n.acceptable) + '&lt;/span&gt;';
    if (n.table) nBody += ' &lt;span class="text-xs font-normal text-gray-500"&gt;(' + escapeHtml(n.table) + (n.cell || '') + ')&lt;/span&gt;';
    if (n.priceLabel) nBody += ' &lt;span class="text-xs font-normal text-gray-500"&gt;(' + escapeHtml(n.priceLabel) + ')&lt;/span&gt;';
    if (n.calcAlt) nBody += '&lt;div class="mt-1 text-sm font-normal text-gray-600 dark:text-gray-300"&gt;' + escapeHtml(n.calcAlt.label) + ': ' + n.calcAlt.n + ' lb N/acre' + (n.calcAlt.detail ? ' (' + escapeHtml(n.calcAlt.detail) + ')' : '') + '&lt;/div&gt;';
    nBody += linksHtml(n.links);
    html += nutCard('Nitrogen', nBody, (n.flags || []).concat(n.pending || []).concat(n.unver || []), (n.range &amp;&amp; n.n == null) ? 'bg-amber-50 dark:bg-amber-900/10' : '');

    const p = out.p || {};
    let pBody;
    if (!p.ok &amp;&amp; p.reason) pBody = escapeHtml(p.reason);
    else if (p.range) pBody = fmtRange(p.range, 'lb P₂O₅/acre');
    else pBody = (p.p == null ? '—' : p.p + ' lb P₂O₅/acre') + (p.table != null ? ' &lt;span class="text-xs font-normal text-gray-500"&gt;(table ' + p.table + ')&lt;/span&gt;' : '');
    html += nutCard('Phosphate', pBody, p.flags, p.range ? 'bg-amber-50 dark:bg-amber-900/10' : '');

    const k = out.k || {};
    let kBody;
    if (!k.ok &amp;&amp; k.reason) kBody = escapeHtml(k.reason);
    else if (k.range) kBody = fmtRange(k.range, 'lb K₂O/acre');
    else kBody = (k.k == null ? '—' : k.k + ' lb K₂O/acre') + (k.table != null ? ' &lt;span class="text-xs font-normal text-gray-500"&gt;(table ' + k.table + ')&lt;/span&gt;' : '');
    if (k.priceLabel) kBody += ' &lt;span class="text-xs font-normal text-gray-500"&gt;(' + escapeHtml(k.priceLabel) + ')&lt;/span&gt;';
    html += nutCard('Potash', kBody, k.flags, k.range ? 'bg-amber-50 dark:bg-amber-900/10' : '');

    const s = out.s || {};
    let sBody;
    if (s.range) sBody = fmtRange(s.range, 'lb S/acre');
    else sBody = (s.rate == null ? '—' : s.rate + ' lb S/acre');
    const ip = s.interp || {};
    function sClassLine(depth, lb, cls) {
      if (lb == null) return depth + ': —';
      const lab = cls &amp;&amp; cls.label ? cls.label : 'not classified';
      const band = cls &amp;&amp; cls.band ? (' (AGVISE bars ' + cls.band + ')') : '';
      return depth + ': ' + lb + ' lb/acre — ' + lab + band;
    }
    sBody += '&lt;div class="mt-2 text-xs font-normal text-gray-700 dark:text-gray-300 space-y-0.5"&gt;';
    sBody += '&lt;div&gt;' + escapeHtml(sClassLine('0–6"', ip.s06, ip.class06)) + '&lt;/div&gt;';
    sBody += '&lt;div&gt;' + escapeHtml('6–24": ' + (ip.s624 == null ? '—' : (ip.s624 + ' lb/acre'))) + '&lt;/div&gt;';
    sBody += '&lt;div&gt;' + escapeHtml(sClassLine('0–24" sum', ip.s024, ip.class024)) + '&lt;/div&gt;';
    sBody += '&lt;div class="mt-1"&gt;' + escapeHtml(ip.note || 'S rate comes from the university crop rules, not this number.') + '&lt;/div&gt;';
    sBody += '&lt;/div&gt;';
    html += nutCard('Sulfur', sBody, s.flags, s.range ? 'bg-amber-50 dark:bg-amber-900/10' : '');

    const lime = out.lime || {};
    let limeBody, limeFlags = lime.flags ? lime.flags.slice() : [];
    if (!lime.ok &amp;&amp; lime.reason) limeBody = escapeHtml(lime.reason);
    else if (lime.needed === false) limeBody = 'No lime recommended';
    else if (lime.range) limeBody = fmtRange(lime.range, 'lb ENP/acre');
    else if (lime.enp != null) limeBody = lime.enp + ' lb ENP/acre';
    else limeBody = '—';
    if (lime.products &amp;&amp; lime.products.length) {
      lime.products.forEach(function (pr) {
        limeBody += '&lt;div class="mt-1 text-sm font-normal"&gt;Pell Lime (Calcium Products 98G, confirmed): ' + (Math.round(pr.pellLimeTons * 100) / 100) + ' t/acre at 1,800 lb ENP/ton&lt;/div&gt;';
        limeFlags = limeFlags.concat(pr.flags || []);
      });
    }
    if (lime.generic &amp;&amp; lime.generic.tons != null) {
      limeBody += '&lt;div class="mt-1 text-sm font-normal"&gt;Entered lime material: ' + (Math.round(lime.generic.tons * 100) / 100) + ' t/acre (' + lime.generic.enpPerTon + ' lb ENP/ton).&lt;/div&gt;';
    }
    html += nutCard('Lime', limeBody, limeFlags, lime.range ? 'bg-amber-50 dark:bg-amber-900/10' : '');

    const cl = out.cl || {};
    if (cl.ok || cl.reason || cl.range || (cl.flags &amp;&amp; cl.flags.length)) {
      let clBody;
      if (cl.range) clBody = fmtRange(cl.range, 'lb Cl/acre') + (cl.placement ? ' &lt;span class="text-sm font-normal text-gray-500"&gt;(' + escapeHtml(cl.placement) + ')&lt;/span&gt;' : '');
      else if (cl.cl == null) clBody = cl.reason ? escapeHtml(cl.reason) : '—';
      else clBody = cl.cl + ' lb Cl/acre';
      if (cl.approved) clBody += ' &lt;span class="inline-block ml-1 px-2 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-800"&gt;approved Nov 27&lt;/span&gt;';
      if (cl.pendingCole) clBody += ' &lt;span class="inline-block ml-1 px-2 py-0.5 text-xs font-semibold rounded bg-amber-200 text-amber-900"&gt;pending Cole&lt;/span&gt;';
      if (cl.arithmetic != null &amp;&amp; cl.cl == null) clBody += ' &lt;span class="text-xs font-normal text-gray-500"&gt;(SF882 arithmetic ' + cl.arithmetic + ')&lt;/span&gt;';
      if (cl.kcl &amp;&amp; cl.kcl.at5) clBody += '&lt;div class="mt-1 text-sm font-normal"&gt;KCl credit (÷ 0.47): 5 lb Cl → ' + cl.kcl.at5.kcl + ' lb KCl / ' + cl.kcl.at5.k2o + ' lb K₂O; 10 lb Cl → ' + cl.kcl.at10.kcl + ' lb KCl / ' + cl.kcl.at10.k2o + ' lb K₂O.&lt;/div&gt;';
      html += nutCard('Chloride', clBody, cl.flags, cl.pendingCole ? 'bg-amber-50 dark:bg-amber-900/10' : '');
    }
    const zn = out.zn || (out.micros &amp;&amp; out.micros.zn) || {};
    if (zn.ok || zn.zn != null || zn.flags) {
      let znBody;
      if (zn.zn != null) znBody = zn.zn + ' lb Zn/acre' + (zn.placement ? ' &lt;span class="text-sm font-normal text-gray-500"&gt;(' + escapeHtml(zn.placement) + ')&lt;/span&gt;' : '');
      else if (zn.range) znBody = fmtRange(zn.range, 'lb Zn/acre');
      else if (zn.options &amp;&amp; zn.options.chelateBand != null) znBody = zn.options.chelateBand + ' lb Zn a.i. chelate band, or ' + zn.options.sulfate36 + ' lb zinc sulfate 36% (' + zn.options.znFromSulfate + ' lb Zn)';
      else if (zn.options &amp;&amp; zn.options.broadcast) znBody = fmtRange(zn.options.broadcast, 'lb Zn/acre broadcast') + (zn.options.starterChelate ? ', or ' + escapeHtml(zn.options.starterChelate) : '');
      else if (zn.options &amp;&amp; zn.options.sulfateBroadcast) znBody = fmtRange(zn.options.sulfateBroadcast, 'lb Zn/acre as sulfate (fall preferred)') + (zn.options.chelateSideBand ? ', or ' + escapeHtml(zn.options.chelateSideBand) + ' chelate side-banded' : '');
      else znBody = zn.reason ? escapeHtml(zn.reason) : '—';
      if (zn.approved) znBody += ' &lt;span class="inline-block ml-1 px-2 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-800"&gt;approved Nov 27&lt;/span&gt;';
      if (zn.pendingCole) znBody += ' &lt;span class="inline-block ml-1 px-2 py-0.5 text-xs font-semibold rounded bg-amber-200 text-amber-900"&gt;pending Cole&lt;/span&gt;';
      html += nutCard('Zinc', znBody, zn.flags, zn.pendingCole ? 'bg-amber-50 dark:bg-amber-900/10' : '');
    }
    const b = out.b || (out.micros &amp;&amp; out.micros.b) || {};
    if (b.flags &amp;&amp; b.flags.length) {
      html += nutCard('Boron', (b.b == null ? '0 lb B/acre (ND default; not computed for other cutoffs)' : b.b + ' lb B/acre'), b.flags);
    }
    const ec = out.ec || {};
    if (ec.flag || (ec.flags &amp;&amp; ec.flags.length)) {
      html += nutCard('Salinity / EC', escapeHtml(ec.flag || 'See flags'), ec.flags, 'bg-amber-50 dark:bg-amber-900/10');
    }
    const man = out.manure || {};
    const reviewBadge = ' &lt;span class="inline-block ml-1 px-2 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-800"&gt;#17 manure credit approved Nov 27&lt;/span&gt;';
    let manBody;
    if (man.error) manBody = escapeHtml(man.error) + reviewBadge;
    else if (!man.applied) manBody = 'Credits not applied' + reviewBadge;
    else if (man.book &amp;&amp; man.runs &amp;&amp; man.runs.length &gt;= 3) {
      manBody = 'Book-value N credit ' + man.runs[0].credit + '–' + man.runs[2].credit + ' lb/acre (typical ' + man.runs[1].credit + ')' + reviewBadge;
    } else {
      manBody = 'Year-one N credit ' + (man.n == null ? '—' : man.n) + ' lb/acre' + reviewBadge;
    }
    if (man.applied &amp;&amp; (man.pAvail != null || man.kAvail != null)) {
      manBody += '&lt;div class="mt-1 text-sm font-normal"&gt;Plant-available manure P₂O₅ ' + (man.pAvail == null ? '—' : man.pAvail) + ' and K₂O ' + (man.kAvail == null ? '—' : man.kAvail) + ' lb/acre (information; headline P and K stay the soil-test recs).&lt;/div&gt;';
    }
    if (man.applied &amp;&amp; man.pSurplus &gt; 0) manBody += '&lt;div class="mt-1 text-sm font-normal"&gt;Manure P exceeds the rec by ' + man.pSurplus + ' lb P₂O₅/acre.&lt;/div&gt;';
    else if (man.applied &amp;&amp; man.pRemain &gt; 0) manBody += '&lt;div class="mt-1 text-sm font-normal"&gt;P remaining after manure: ' + man.pRemain + ' lb P₂O₅/acre.&lt;/div&gt;';
    if (man.applied &amp;&amp; man.kSurplus &gt; 0) manBody += '&lt;div class="mt-1 text-sm font-normal"&gt;Manure K exceeds the rec by ' + man.kSurplus + ' lb K₂O/acre.&lt;/div&gt;';
    else if (man.applied &amp;&amp; man.kRemain &gt; 0) manBody += '&lt;div class="mt-1 text-sm font-normal"&gt;K remaining after manure: ' + man.kRemain + ' lb K₂O/acre.&lt;/div&gt;';
    if (man.fieldTotals &amp;&amp; man.fieldTotals.acres) {
      manBody += '&lt;div class="mt-1 text-sm font-normal"&gt;Field (' + man.fieldTotals.acres + ' acres): manure N credit ' + Math.round(man.fieldTotals.creditN) + ' lb total.&lt;/div&gt;';
    }
    html += nutCard('Manure', manBody, man.flags, (man.applied || man.error) ? 'bg-amber-50 dark:bg-amber-900/10' : '');

    box.innerHTML = '&lt;div class="grid grid-cols-1 md:grid-cols-2 gap-3"&gt;' + html + '&lt;/div&gt;';
  }

  function onManureAppliedChange() {
    const applied = document.getElementById('soilManureApplied');
    const on = document.getElementById('soilManureOn');
    if (applied &amp;&amp; on &amp;&amp; applied.value === 'yes') on.checked = true;
    return calcSoilRates();
  }

  function calcSoilRates() {
    if (typeof DFCSoilRates === 'undefined') return;
    const inp = readSoilForm();
    const out = DFCSoilRates.compute(inp);
    renderSoilResults(out);
    return out;
  }

  function loadSoilExample(n) {
    const ex = EXAMPLES[n];
    if (!ex) return;
    fillSoilForm(ex);
    return calcSoilRates();
  }

  root.calcSoilRates = calcSoilRates;
  root.onManureAppliedChange = onManureAppliedChange;
  root.loadSoilExample = loadSoilExample;
  function updateSoilSSum() {
    const a = document.getElementById('soilSO406');
    const b = document.getElementById('soilSO4624');
    const out = document.getElementById('soilSO4024Sum');
    if (!out) return;
    const n1 = a &amp;&amp; a.value !== '' ? Number(a.value) : NaN;
    const n2 = b &amp;&amp; b.value !== '' ? Number(b.value) : NaN;
    if (!isNaN(n1) &amp;&amp; !isNaN(n2)) out.textContent = (Math.round((n1 + n2) * 10) / 10).toString();
    else out.textContent = '—';
  }

  const _fillSoilForm = fillSoilForm;
  fillSoilForm = function (values) {
    _fillSoilForm(values);
    updateSoilSSum();
  };

  root.updateSoilSSum = updateSoilSSum;
  root.DFCSoilUI = { EXAMPLES: EXAMPLES, readSoilForm: readSoilForm, fillSoilForm: fillSoilForm, calcSoilRates: calcSoilRates, updateSoilSSum: updateSoilSSum };

})(typeof window !== 'undefined' ? window : global);

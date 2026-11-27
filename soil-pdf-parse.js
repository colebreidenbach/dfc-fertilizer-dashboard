/* DFC soil-test PDF parser — logic 2026-11-27.10.
 * Pluggable lab modules (AGVISE first). Text-based PDFs only. No network.
 * AGVISE layout is UNVERIFIED until Cole’s sample PDFs are checked.
 */
(function (root) {
  'use strict';

  const VERSION = '2026-11-27.10';
  const LABS = [];

  function registerLab(mod) {
    if (!mod || !mod.id) throw new Error('lab module needs an id');
    LABS.push(mod);
  }

  function norm(s) {
    return String(s == null ? '' : s).replace(/\r/g, '');
  }

  function isImageOnly(text, pageCount) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    const letters = (t.match(/[A-Za-z]/g) || []).length;
    if ((pageCount == null || pageCount &gt; 0) &amp;&amp; letters &lt; 30) return true;
    if (t.length &lt; 40) return true;
    return false;
  }

  function detectLab(text) {
    const t = norm(text);
    for (let i = 0; i &lt; LABS.length; i++) {
      if (LABS[i].detect &amp;&amp; LABS[i].detect(t)) return LABS[i];
    }
    return null;
  }

  // lb = ppm × 2 × (depth in) / 6  (NDSU SF990; same as the soil engine)
  function ppmToLb(ppm, depthIn) {
    if (ppm == null || depthIn == null) return null;
    return Math.round(ppm * 2 * depthIn / 6 * 100) / 100;
  }
  function lbToPpm(lb, depthIn) {
    if (lb == null || depthIn == null || depthIn === 0) return null;
    return Math.round(lb * 6 / (2 * depthIn) * 100) / 100;
  }

  function parseDate(s) {
    if (!s) return null;
    const m = String(s).trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);
    if (!m) return null;
    let y = parseInt(m[3], 10);
    if (y &lt; 100) y += 2000;
    const mo = String(m[1]).padStart(2, '0');
    const d = String(m[2]).padStart(2, '0');
    // AGVISE prints M/D/YYYY
    return y + '-' + mo + '-' + d;
  }

  function field(opts) {
    return Object.assign({
      key: null,
      label: '',
      raw: null,
      value: null,
      unit: null,
      conversion: null,
      confidence: 'missing',
      note: '',
      apply: false
    }, opts);
  }

  function high(key, label, value, raw, unit, extra) {
    const f = field(Object.assign({ key: key, label: label, value: value, raw: raw, unit: unit, confidence: 'high', apply: value != null &amp;&amp; value !== '' }, extra));
    return f;
  }

  function uncertain(key, label, value, raw, unit, note, extra) {
    return field(Object.assign({ key: key, label: label, value: value, raw: raw, unit: unit, confidence: 'uncertain', apply: false, note: note || 'Not sure — confirm before applying.' }, extra));
  }

  function missing(key, label, note) {
    return field({ key: key, label: label, confidence: 'missing', apply: false, note: note || 'Not found on this ticket. Leave blank and enter by hand if you have it.' });
  }

  function splitByReport(text) {
    const t = norm(text);
    const re = /SOIL TEST REPORT/g;
    const idxs = [];
    let m;
    while ((m = re.exec(t))) idxs.push(m.index);
    if (!idxs.length) return t.trim() ? [t] : [];
    const chunks = [];
    for (let i = 0; i &lt; idxs.length; i++) {
      const chunk = t.slice(idxs[i], idxs[i + 1] || t.length).trim();
      if (chunk.length &gt; 40) chunks.push(chunk);
    }
    return chunks;
  }

    const NEXT_LABEL = /\s+(?:Field ID|Field Name|Sample ID|County|Township|Range|Quarter|Acres|Box\s*#|Previous Crop|Date Sampled|Date Received|Date Reported|Ref\s*#|Lab\s*#|SUBMITTED FOR|SUBMITTED BY|Nutrient In The Soil|Nitrate|Phosphorus|Potassium|Chloride|Sulfur|SOIL TEST REPORT|PO BOX)\s*:?\s*/i;

  function lineVal(text, re) {
    const m = text.match(re);
    if (!m) return null;
    let v = String(m[1]).trim();
    const nl = v.search(/\n/);
    if (nl &gt;= 0) v = v.slice(0, nl).trim();
    const cut = v.search(NEXT_LABEL);
    if (cut &gt;= 0) v = v.slice(0, cut).trim();
    if (/\b(?:Township|Range|Quarter|Acres|Section|Legal)\b/i.test(v) &amp;&amp; /:/.test(v)) {
      // Captured the next column label; not a real value.
      const before = v.split(/\b(?:Township|Range|Quarter|Acres|Section)\b/i)[0].trim();
      v = before.replace(/[:\-]+$/,'').trim();
    }
    return v || null;
  }

  function allMatches(text, re) {
    const out = [];
    const r = new RegExp(re.source, re.flags.indexOf('g') &gt;= 0 ? re.flags : re.flags + 'g');
    let m;
    while ((m = r.exec(text))) out.push(m);
    return out;
  }

  function depthInches(a, b) {
    const lo = parseInt(a, 10), hi = parseInt(b, 10);
    if (isNaN(lo) || isNaN(hi) || hi &lt;= lo) return null;
    return { top: lo, bot: hi, inches: hi - lo, key: lo + '-' + hi };
  }

  function contextKeyword(text, index) {
    // Prefer the preceding nutrient header (name, then values). If none, use the
    // following header (some AGVISE printouts put the values first, then the name).
    // That way the last 6-24" nitrate row is not stolen by the Phosphorus header below it.
    const headerRe = /(?:^|\n)\s*(Nitrate|Phosphorus|Potassium|Chloride|Sulfur|Sol\.?\s*Salts|Soil pH|Org(?:anic)?\.?\s*Matter|Carbonate|Zinc|Boron)\b/gi;
    const map = {
      nitrate: 'nitrate', phosphorus: 'phosphorus', potassium: 'potassium',
      chloride: 'chloride', sulfur: 'sulfur', 'sol. salts': 'salts', 'sol salts': 'salts',
      'soil ph': 'ph', 'org. matter': 'om', 'organic matter': 'om', carbonate: 'cce',
      zinc: 'zinc', boron: 'boron'
    };
    const headers = [];
    let m;
    while ((m = headerRe.exec(text))) {
      const name = map[m[1].toLowerCase().replace(/\s+/g, ' ')];
      if (name) headers.push({ name: name, index: m.index });
    }
    let prev = null, next = null;
    for (let i = 0; i &lt; headers.length; i++) {
      if (headers[i].index &lt;= index) prev = headers[i];
      if (headers[i].index &gt; index &amp;&amp; !next) next = headers[i];
    }
    if (prev) return prev.name;
    if (next) return next.name;
    return null;
  }

  const PREV_MAP = {
    soybean: 'soybean', soybeans: 'soybean', soya: 'soybean',
    corn: 'corn', maize: 'corn',
    barley: 'none', oat: 'none', oats: 'none', wheat: 'none', 'small grain': 'none', 'small-grain': 'none',
    'edible bean': 'edible_bean', 'dry bean': 'edible_bean', 'dry beans': 'edible_bean',
    'field pea': 'field_pea', pea: 'field_pea', peas: 'field_pea',
    alfalfa: 'alfalfa_gt5', 'sweet clover': 'alfalfa_gt5'
  };

  function mapPrev(raw) {
    if (!raw) return { value: null, confidence: 'missing' };
    const k = raw.toLowerCase().replace(/[^a-z0-9 +]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (PREV_MAP[k] != null) {
      const uncertain = (k === 'barley' || k === 'oat' || k === 'oats' || k === 'wheat' || k.indexOf('small') === 0 || k === 'alfalfa' || k === 'sweet clover');
      return { value: PREV_MAP[k], confidence: uncertain ? 'uncertain' : 'high', note: uncertain ? ('Mapped “' + raw + '” to the closest form option — confirm.') : null };
    }
    return { value: null, confidence: 'uncertain', note: 'Previous crop “' + raw + '” has no exact form option — pick it by hand.' };
  }

  function parseAgviseSample(chunk, idx) {
    const fields = [];
    const notes = [];
    notes.push('AGVISE print layout was checked against one real ticket (values-then-name columns, guideline sidebar). Confirm every value against the PDF before calculating. K, Zn, and EC method defaults remain UNVERIFIED when the ticket does not name a method.');

    const fieldId = lineVal(chunk, /Field ID:[ \t]*([^\n]+)/i);
    const fieldName = lineVal(chunk, /Field Name:[ \t]*([^\n]+)/i);
    const sampleId = lineVal(chunk, /Sample ID:[ \t]*([^\n]*)/i);
    const county = lineVal(chunk, /County:[ \t]*([^\n]+)/i);
    const prevRaw = lineVal(chunk, /Previous Crop:[ \t]*([^\n]+)/i);
    const dateSampRaw = lineVal(chunk, /Date Sampled:\s*([0-9]{1,2}[\/\-.][0-9]{1,2}[\/\-.][0-9]{2,4})/i);
    const dateRecvRaw = lineVal(chunk, /Date Received:\s*([0-9]{1,2}[\/\-.][0-9]{1,2}[\/\-.][0-9]{2,4})/i);
    const refNo = lineVal(chunk, /Ref\s*#:\s*([A-Za-z0-9\-]+)/i);
    const labNo = lineVal(chunk, /Lab\s*#:\s*([A-Za-z0-9\-]+)/i);

    // Don't treat fertilizer guideline blocks as soil-test numbers
    let work = chunk;
    const commentsAt = work.search(/General Comments:/i);
    if (commentsAt &gt;= 0) work = work.slice(0, commentsAt);
    // Do not swallow the following 800 characters — on printed AGVISE pages the
    // "SUGGESTED GUIDELINES" heading sits in the right column beside the nitrate
    // values and the "Nitrate" label. Only remove the heading words themselves.
    work = work.replace(/SUGGESTED GUIDELINES/gi, '\n')
      .replace(/YIELD GOAL/gi, '\n');

    const meta = {
      fieldId: fieldId ? fieldId.replace(/\s+/g, ' ').trim() : null,
      fieldName: fieldName ? fieldName.replace(/\s+/g, ' ').trim() : null,
      sampleId: sampleId ? sampleId.replace(/\s+/g, ' ').trim() : null,
      county: county ? county.replace(/\s+/g, ' ').trim() : null,
      prevCropRaw: prevRaw ? prevRaw.replace(/\s+/g, ' ').trim() : null,
      dateSampledRaw: dateSampRaw || null,
      dateReceivedRaw: dateRecvRaw || null,
      refNo: refNo || null,
      labNo: labNo || null,
      label: null
    };
    if (meta.county &amp;&amp; /^(section|township|range|acres)/i.test(meta.county)) meta.county = null;
    if (meta.sampleId &amp;&amp; /\b(?:Township|Range|Quarter|Section|Acres|Legal)\b/i.test(meta.sampleId)) meta.sampleId = null;
    if (meta.fieldName &amp;&amp; /\b(?:Township|Range|Quarter|Section|Acres|Legal)\b/i.test(meta.fieldName)) meta.fieldName = null;
    meta.label = [meta.fieldId, meta.fieldName, meta.sampleId].filter(Boolean).join(' · ') || ('Sample ' + (idx + 1));

    fields.push(meta.fieldId
      ? high('soilFieldId', 'Field ID', meta.fieldId, meta.fieldId, null)
      : missing('soilFieldId', 'Field ID'));
    fields.push(meta.sampleId
      ? high('soilSampleId', 'Sample ID', meta.sampleId, meta.sampleId, null)
      : missing('soilSampleId', 'Sample ID'));
    fields.push(high('soilLab', 'Lab', 'agvise', 'AGVISE Laboratories', null, { note: 'Detected from the AGVISE header.' }));

    const iso = parseDate(dateSampRaw);
    if (iso) fields.push(high('soilSampleDate', 'Date sampled', iso, dateSampRaw, null, { note: 'Parsed from Date Sampled (M/D/YYYY → ISO).' }));
    else if (dateRecvRaw) fields.push(uncertain('soilSampleDate', 'Date sampled', parseDate(dateRecvRaw), dateRecvRaw, null, 'Date Sampled was blank. Date Received is ' + dateRecvRaw + ' — not applied unless you confirm it as the sample date.'));
    else fields.push(missing('soilSampleDate', 'Date sampled'));

    const prev = mapPrev(meta.prevCropRaw);
    if (prev.value) {
      const f = (prev.confidence === 'high' ? high : uncertain)('soilPrev', 'Previous crop', prev.value, meta.prevCropRaw, null, prev.note);
      if (prev.confidence !== 'high') f.apply = false;
      fields.push(f);
    } else if (meta.prevCropRaw) {
      fields.push(uncertain('soilPrev', 'Previous crop', null, meta.prevCropRaw, null, prev.note));
    } else {
      fields.push(missing('soilPrev', 'Previous crop'));
    }
    fields.push(missing('soilState', 'State', 'State is not always printed on an AGVISE ticket. Leave this for the user — not filled silently.'));

    // Depth-tagged measurements
    const depthRe = /([0-9]+)\s*[-–]\s*([0-9]+)\s*["''′]{1,2}\s+([0-9]+(?:\.[0-9]+)?)\s*(\+)?\s*(lb\/acre|lb\/ac|ppm|mmho\/cm|mmhos\/cm|dS\/m)/gi;
    const depths = { nitrate: {}, chloride: {}, sulfur: {}, salts: {}, ph: {} };
    const depthHits = allMatches(work, depthRe);
    const headerRe2 = /(?:^|[\n\s])(Nitrate|Phosphorus|Potassium|Chloride|Sulfur|Sol\.?\s*Salts|Soil pH|Org(?:anic)?\.?\s*Matter|Carbonate|Zinc|Boron)\b/g;
    const headerMap = {
      nitrate: 'nitrate', phosphorus: 'phosphorus', potassium: 'potassium',
      chloride: 'chloride', sulfur: 'sulfur', 'sol. salts': 'salts', 'sol salts': 'salts',
      'soil ph': 'ph', 'org. matter': 'om', 'organic matter': 'om', carbonate: 'cce',
      zinc: 'zinc', boron: 'boron'
    };
    const headers = [];
    let hm;
    while ((hm = headerRe2.exec(work))) {
      const name = headerMap[hm[1].toLowerCase().replace(/\s+/g, ' ')];
      if (name) headers.push({ name: name, index: hm.index });
    }
    function packHit(m) {
      const d = depthInches(m[1], m[2]);
      if (!d) return null;
      return { m: m, d: d, plus: !!m[4], num: parseFloat(m[3]), unit: m[5].toLowerCase(), index: m.index, raw: m[0].replace(/\s+/g, ' '), kind: null };
    }
    const packed = depthHits.map(packHit).filter(Boolean);
    // Decide whether this ticket prints the nutrient name first (after-block)
    // or the values first (before-block). AGVISE public printouts often use values-then-name;
    // our clearer synthetic tickets use name-then-values.
    let afterVotes = 0, beforeVotes = 0;
    headers.forEach(function (H, i) {
      const prev = i ? headers[i - 1].index : 0;
      const next = headers[i + 1] ? headers[i + 1].index : work.length;
      const afterHits = packed.filter(function (h) { return h.index &gt;= H.index &amp;&amp; h.index &lt; next; });
      const beforeHits = packed.filter(function (h) { return h.index &gt;= prev &amp;&amp; h.index &lt; H.index; });
      if (afterHits.length) afterVotes++;
      else if (beforeHits.length) beforeVotes++;
    });
    const useAfter = afterVotes &gt; beforeVotes;
    packed.forEach(function (hit) {
      if (useAfter) {
        for (let i = 0; i &lt; headers.length; i++) {
          const lo = headers[i].index;
          const hi = headers[i + 1] ? headers[i + 1].index : work.length;
          if (hit.index &gt;= lo &amp;&amp; hit.index &lt; hi) { hit.kind = headers[i].name; break; }
        }
      } else {
        for (let i = 0; i &lt; headers.length; i++) {
          if (headers[i].index &gt; hit.index) { hit.kind = headers[i].name; break; }
        }
      }
    });
    packed.forEach(function (hit) {
      if (!hit.kind || !depths[hit.kind]) return;
      depths[hit.kind][hit.d.key] = { top: hit.d.top, bot: hit.d.bot, inches: hit.d.inches, value: hit.num, plus: hit.plus, unit: hit.unit, raw: hit.raw };
    });

    function nitrateField(depthKey, formKey, label, fallbackNote) {
      const hit = depths.nitrate[depthKey];
      if (!hit) return missing(formKey, label, fallbackNote);
      const unit = hit.unit;
      if (hit.plus) return uncertain(formKey, label, hit.value, hit.raw, unit, 'Ticket prints a “+” (at or above a reporting limit). Not applied until you confirm a number.');
      if (unit.indexOf('lb') === 0) {
        const f = high(formKey, label, hit.value, hit.raw, 'lb/acre');
        f.conversion = hit.value + ' lb/acre as printed (no conversion). Equivalent ' + lbToPpm(hit.value, hit.inches) + ' ppm at ' + hit.inches + ' in. using lb = ppm × 2 × depth / 6.';
        return f;
      }
      if (unit === 'ppm') {
        const lb = ppmToLb(hit.value, hit.inches);
        const f = high(formKey, label, hit.value, hit.raw, 'ppm');
        f.conversion = hit.value + ' ppm × 2 × ' + hit.inches + ' / 6 = ' + lb + ' lb/acre. The form is set to ppm to match the ticket.';
        return f;
      }
      return uncertain(formKey, label, hit.value, hit.raw, unit, 'Unexpected nitrate unit “' + unit + '”.');
    }

    // 0-24 nitrate is a 2-ft SUM on AGVISE tickets, not a 24-48" depth — never put it in soilN2448
    if (depths.nitrate['0-24'] &amp;&amp; !depths.nitrate['0-6'] &amp;&amp; !depths.nitrate['6-24']) {
      notes.push('Only a 0–24" nitrate total was found. That is not split into 0–6 and 6–24, and it is not a 24–48" depth.');
    }

    const n06 = nitrateField('0-6', 'soilN06', '0–6" nitrate-N');
    const n624 = nitrateField('6-24', 'soilN624', '6–24" nitrate-N');
    const n2448 = depths.nitrate['24-48']
      ? nitrateField('24-48', 'soilN2448', '24–48" nitrate-N')
      : missing('soilN2448', '24–48" nitrate-N', 'No 24–48" (or 2–4 ft) nitrate row. A 0–24" total, if present, is a sum of the first two feet, not this box.');
    fields.push(n06, n624, n2448);

    const nUnits = [];
    [n06, n624, n2448].forEach(function (f) { if (f.unit) nUnits.push(f.unit); });
    const nUnitSet = Array.from(new Set(nUnits.map(function (u) { return u.indexOf('lb') === 0 ? 'lb_a' : (u === 'ppm' ? 'ppm' : u); })));
    if (nUnitSet.length === 1) {
      fields.push(high('soilNUnits', 'Nitrate units as printed', nUnitSet[0], nUnits[0], null, { conversion: nUnitSet[0] === 'lb_a' ? 'AGVISE typically prints nitrate as lb/acre (UNVERIFIED default for this layout).' : 'Ticket printed nitrate as ppm; the form will match that and the confirm table shows the lb/acre equivalent.' }));
    } else if (nUnitSet.length &gt; 1) {
      fields.push(uncertain('soilNUnits', 'Nitrate units as printed', null, nUnits.join(', '), null, 'Mixed nitrate units on one ticket. Confirm before applying.'));
    } else {
      fields.push(missing('soilNUnits', 'Nitrate units as printed'));
    }

    // P method + value
    let pMethod = null, pRaw = null, pVal = null;
    let pm = work.match(/Phosphorus[^\n]{0,80}(Olsen|Bray-?P?1?|Bray)/i) || work.match(/(Olsen|Bray-?P?1?|Bray)\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i) || work.match(/(Olsen|Bray-?P?1?|Bray)[^\n]{0,40}?([0-9]+(?:\.[0-9]+)?)\s*ppm/i);
    if (pm) {
      const name = (pm[1] || '').toLowerCase();
      pVal = pm[2] != null ? parseFloat(pm[2]) : null;
      if (pVal == null) {
        const vm = work.match(new RegExp(pm[1] + '[\\s\\S]{0,40}?([0-9]+(?:\\.[0-9]+)?)\\s*ppm', 'i'));
        if (vm) pVal = parseFloat(vm[1]);
      }
      pRaw = pm[0].replace(/\s+/g, ' ');
      if (name.indexOf('bray') === 0) pMethod = 'bray1';
      else if (name.indexOf('olsen') === 0) pMethod = 'olsen';
    }
    const bothP = /Olsen/i.test(work) &amp;&amp; /Bray/i.test(work);
    if (bothP) {
      const o = work.match(/Olsen\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i);
      const b = work.match(/Bray-?P?1?\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i);
      if (o) fields.push(high('soilOlsenP', 'Olsen P (0–6")', parseFloat(o[1]), o[0], 'ppm'));
      else fields.push(missing('soilOlsenP', 'Olsen P (0–6")'));
      if (b) fields.push(high('soilBrayP', 'Bray P (0–6")', parseFloat(b[1]), b[0], 'ppm'));
      else fields.push(missing('soilBrayP', 'Bray P (0–6")'));
      fields.push(uncertain('soilPMethod', 'P method on ticket', null, 'Olsen and Bray both appear', null, 'Both P methods are on the ticket. Pick which one to use; neither is applied as the headline method until you choose.'));
    } else if (pMethod &amp;&amp; pVal != null) {
      fields.push(high('soilPMethod', 'P method on ticket', pMethod, pRaw, null));
      if (pMethod === 'olsen') {
        fields.push(high('soilOlsenP', 'Olsen P (0–6")', pVal, pRaw, 'ppm'));
        fields.push(missing('soilBrayP', 'Bray P (0–6")', 'Olsen was the method on this ticket.'));
      } else {
        fields.push(high('soilBrayP', 'Bray P (0–6")', pVal, pRaw, 'ppm'));
        fields.push(missing('soilOlsenP', 'Olsen P (0–6")', 'Bray was the method on this ticket.'));
      }
    } else {
      fields.push(missing('soilPMethod', 'P method on ticket', 'Could not tell Olsen from Bray (or neither was printed).'));
      fields.push(missing('soilOlsenP', 'Olsen P (0–6")'));
      fields.push(missing('soilBrayP', 'Bray P (0–6")'));
    }

    const kM = work.match(/Potassium\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i);
    fields.push(kM ? high('soilK', 'Potassium', parseFloat(kM[1]), kM[0].replace(/\s+/g, ' '), 'ppm', { note: 'Assumed ammonium-acetate K, the usual AGVISE method (UNVERIFIED). Form method left as NH4OAc unless you change it.' }) : missing('soilK', 'Potassium'));
    if (kM) fields.push(high('soilKMethod', 'K method', 'nh4oac', 'not printed', null, { note: 'UNVERIFIED default: AGVISE K is typically ammonium acetate. Confirm if the ticket names another method.', apply: true }));

    // Chloride: prefer 0-24" (2-ft, what the form asks for)
    const cl = depths.chloride['0-24'] || depths.chloride['0-12'] || null;
    if (cl) {
      if (cl.plus) fields.push(uncertain('soilCl', '2-ft chloride', cl.value, cl.raw, cl.unit, 'Ticket prints a “+” (at or above a reporting limit). Not applied until you confirm a number.'));
      else if (cl.unit.indexOf('lb') === 0) {
        const f = high('soilCl', '2-ft chloride', cl.value, cl.raw, 'lb/acre');
        f.conversion = cl.value + ' lb/acre as printed.';
        fields.push(f);
        fields.push(high('soilClUnits', 'Chloride units', 'lb_a', 'lb/acre', null));
      } else if (cl.unit === 'ppm') {
        const f = high('soilCl', '2-ft chloride', cl.value, cl.raw, 'ppm');
        f.conversion = cl.value + ' ppm at 24 in. = ' + ppmToLb(cl.value, 24) + ' lb/acre (lb = ppm × 2 × 24 / 6). Form units set to ppm.';
        fields.push(f);
        fields.push(high('soilClUnits', 'Chloride units', 'ppm', 'ppm', null));
      } else fields.push(uncertain('soilCl', '2-ft chloride', cl.value, cl.raw, cl.unit, 'Unexpected chloride unit.'));
    } else {
      fields.push(missing('soilCl', '2-ft chloride', 'No 0–24" (2-ft) chloride row. 0–6" only is not filled into the 2-ft box.'));
    }

    // Sulfur: two form boxes, both stored as lb/acre. A 0–24" sum is shown in the UI.
    function sulfurAsLb(hit, inches) {
      if (!hit) return null;
      if (hit.plus) return { plus: true, raw: hit.raw, unit: hit.unit, value: hit.value, inches: inches };
      if (hit.unit &amp;&amp; hit.unit.indexOf('lb') === 0) {
        return { plus: false, raw: hit.raw, unit: 'lb/acre', value: hit.value, inches: inches, conversion: hit.value + ' lb/acre as printed (no conversion).' };
      }
      if (hit.unit === 'ppm') {
        const lb = ppmToLb(hit.value, inches);
        return { plus: false, raw: hit.raw, unit: 'lb/acre', value: lb, inches: inches, conversion: hit.value + ' ppm at ' + inches + ' in. = ' + lb + ' lb/acre (lb = ppm × 2 × ' + inches + ' / 6). Stored as lb/acre.' };
      }
      return { plus: false, raw: hit.raw, unit: hit.unit, value: hit.value, inches: inches };
    }
    const s06 = sulfurAsLb(depths.sulfur['0-6'], 6);
    const s624 = sulfurAsLb(depths.sulfur['6-24'], 18);
    if (s06 &amp;&amp; s06.plus) {
      fields.push(uncertain('soilSO406', 'Sulfate-S 0–6" (lb/acre)', s06.value, s06.raw, s06.unit, 'Ticket prints a “+”. Not applied until you confirm.'));
    } else if (s06) {
      fields.push(high('soilSO406', 'Sulfate-S 0–6" (lb/acre)', s06.value, s06.raw, s06.unit, { conversion: s06.conversion, note: 'The S fertilizer rate comes from the university crop rules, not this number. ND does not use the S test for the rate (SF882 Table 1 footnote).' }));
    } else {
      fields.push(missing('soilSO406', 'Sulfate-S 0–6" (lb/acre)', 'No 0–6" sulfate-S row (or it could not be tied to the Sulfur label).'));
    }
    if (s624 &amp;&amp; s624.plus) {
      fields.push(uncertain('soilSO4624', 'Sulfate-S 6–24" (lb/acre)', s624.value, s624.raw, s624.unit, 'Ticket prints a “+”. Not applied until you confirm.'));
    } else if (s624) {
      fields.push(high('soilSO4624', 'Sulfate-S 6–24" (lb/acre)', s624.value, s624.raw, s624.unit, { conversion: s624.conversion, note: 'The form also shows a 0–24" sum = 0–6" + 6–24".' }));
    } else {
      fields.push(missing('soilSO4624', 'Sulfate-S 6–24" (lb/acre)', 'No 6–24" sulfate-S row (or it could not be tied to the Sulfur label).'));
    }

    const zn = work.match(/Zinc\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i);
    fields.push(zn ? high('soilZn', 'Zinc', parseFloat(zn[1]), zn[0].replace(/\s+/g, ' '), 'ppm') : missing('soilZn', 'Zinc'));
    if (zn) fields.push(high('soilZnMethod', 'Zn method', 'dtpa', 'not printed', null, { note: 'UNVERIFIED default: AGVISE Zn is typically DTPA. Confirm if the ticket names another method.', apply: true }));

    const b = work.match(/Boron\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i);
    fields.push(b ? high('soilB', 'Boron', parseFloat(b[1]), b[0].replace(/\s+/g, ' '), 'ppm') : missing('soilB', 'Boron'));
    const om = work.match(/Org(?:anic)?\.?\s*Matter\s+([0-9]+(?:\.[0-9]+)?)\s*%/i);
    fields.push(om ? high('soilOM', 'Organic matter', parseFloat(om[1]), om[0].replace(/\s+/g, ' '), '%') : missing('soilOM', 'Organic matter'));
    const cce = work.match(/Carbonate\s*\(CCE\)\s+([0-9]+(?:\.[0-9]+)?)\s*%/i);
    fields.push(cce ? high('soilCCE', 'Carbonate CCE', parseFloat(cce[1]), cce[0].replace(/\s+/g, ' '), '%') : missing('soilCCE', 'Carbonate CCE'));

    const ph06 = (depths.ph['0-6'] &amp;&amp; (depths.ph['0-6'].unit !== 'lb/acre')) ? depths.ph['0-6'] : null;
    let phVal = null, phRaw = null, phNote = '0–6" pH is applied. A 6–24" pH, if printed, is shown only as a note and is not a form box.';
    const notUnit = '(?!\\s*(?:lb\\/acre|lb\\/ac|ppm|mmho))';
    const phM = work.match(new RegExp('Soil pH[\\s\\S]{0,800}?0\\s*[-–]\\s*6\\s*["\'′]{1,2}\\s+([0-9]+(?:\\.[0-9]+)?)' + notUnit, 'i'))
      || work.match(/Soil pH\s+0\s*[-–]\s*6["''′]{1,2}\s+([0-9]+(?:\.[0-9]+)?)/i);
    if (ph06 &amp;&amp; ph06.value &gt; 3 &amp;&amp; ph06.value &lt; 12 &amp;&amp; ph06.unit !== 'mmho/cm') {
      phVal = ph06.value; phRaw = ph06.raw;
    } else if (phM) {
      const v = parseFloat(phM[1]);
      if (v &gt; 3 &amp;&amp; v &lt; 12) { phVal = v; phRaw = ('Soil pH 0-6" ' + v).replace(/\s+/g, ' '); }
    }
    const ph624m = work.match(new RegExp('Soil pH[\\s\\S]{0,900}?6\\s*[-–]\\s*24\\s*["\'′]{1,2}\\s+([0-9]+(?:\\.[0-9]+)?)' + notUnit, 'i'));
    if (ph624m) {
      const v624 = parseFloat(ph624m[1]);
      if (v624 &gt; 3 &amp;&amp; v624 &lt; 12) phNote = '0–6" pH is applied. 6–24" pH was ' + ph624m[1] + ' (not a form box).';
    }
    fields.push(phVal != null ? high('soilPH', 'Water pH (0–6")', phVal, phRaw, null, { note: phNote }) : missing('soilPH', 'Water pH (0–6")'));

    const buf = work.match(/Buffer pH[:\s]+([0-9]+(?:\.[0-9]+)?)/i) || work.match(/Buf(?:fer)?\.?\s*pH[:\s]+([0-9]+(?:\.[0-9]+)?)/i);
    if (buf) {
      const v = parseFloat(buf[1]);
      if (v &gt;= 4 &amp;&amp; v &lt;= 8) fields.push(high('soilBufPH', 'Buffer pH', v, buf[0].replace(/\s+/g, ' '), null, { note: 'Buffer pH method (Sikora vs SMP) is not read from this layout and is left for you to set.' }));
      else fields.push(uncertain('soilBufPH', 'Buffer pH', v, buf[0], null, 'Value is outside the usual buffer-pH range — confirm.'));
    } else {
      fields.push(missing('soilBufPH', 'Buffer pH', 'No buffer pH number was found (common on high-pH soils). Not filled silently.'));
    }

    const cec = work.match(/([0-9]+(?:\.[0-9]+)?)\s*meq(?:\/?100\s*g)?/i);
    fields.push(cec ? high('soilCEC', 'CEC', parseFloat(cec[1]), cec[0].replace(/\s+/g, ' '), 'meq') : missing('soilCEC', 'CEC'));

    const salts = depths.salts['0-6'] || null;
    if (salts) {
      const f = high('soilEC', 'Soluble salts / EC (0–6")', salts.value, salts.raw, salts.unit, { note: '6–24" salts, if printed, are not a form box. mmho/cm is numerically equal to dS/m.' });
      f.conversion = salts.value + ' ' + salts.unit + ' (1 mmho/cm = 1 dS/m).';
      fields.push(f);
      fields.push(high('soilECMethod', 'EC method', '1to1', 'not printed', null, { note: 'UNVERIFIED default: AGVISE soluble salts are typically a 1:1 EC. Confirm if the ticket says otherwise.', apply: true }));
    } else {
      fields.push(missing('soilEC', 'Soluble salts / EC'));
    }

    const micros = [
      ['soilCu', 'Copper', /Copper\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i],
      ['soilFe', 'Iron', /Iron\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i],
      ['soilMn', 'Manganese', /Manganese\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i],
      ['soilMg', 'Magnesium', /Magnesium\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i],
      ['soilCa', 'Calcium', /Calcium\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i],
      ['soilNa', 'Sodium', /Sodium\s+([0-9]+(?:\.[0-9]+)?)\s*ppm/i]
    ];
    micros.forEach(function (row) {
      const mm = work.match(row[2]);
      fields.push(mm ? high(row[0], row[1], parseFloat(mm[1]), mm[0].replace(/\s+/g, ' '), 'ppm') : missing(row[0], row[1]));
    });

    return { meta: meta, fields: fields, notes: notes };
  }

  const AGVISE = {
    id: 'agvise',
    name: 'AGVISE Laboratories',
    unverified: true,
    detect: function (text) {
      return /AGVISE Laboratories/i.test(text) || /www\.agvise\.com/i.test(text);
    },
    parse: function (text) {
      const chunks = splitByReport(text);
      const use = chunks.length ? chunks : [text];
      const samples = [];
      use.forEach(function (c, i) {
        if (!/AGVISE|Field ID:|Nitrate|SOIL TEST REPORT/i.test(c)) return;
        samples.push(parseAgviseSample(c, i));
      });
      if (!samples.length &amp;&amp; /AGVISE/i.test(text)) samples.push(parseAgviseSample(text, 0));
      return {
        ok: samples.length &gt; 0,
        lab: 'agvise',
        labName: 'AGVISE Laboratories',
        unverifiedLayout: true,
        samples: samples,
        warning: 'AGVISE print layout checked against one real ticket — confirm every number against the PDF. K, Zn, and EC method defaults (EC 1:1, Zn DTPA, K ammonium acetate) remain UNVERIFIED when the ticket does not name a method. Grower files are not stored in the app.'
      };
    }
  };

  const MIDWEST = {
    id: 'midwest',
    name: 'Midwest Laboratories',
    unverified: true,
    detect: function (text) { return /Midwest Laboratories/i.test(text) || /midwestlabs\.com/i.test(text); },
    parse: function () {
      return {
        ok: false,
        lab: 'midwest',
        labName: 'Midwest Laboratories',
        error: 'A Midwest Laboratories header was recognized, but that parser is not built yet. Enter the ticket by hand. (Pluggable slot is ready.)',
        samples: []
      };
    }
  };

  const WARD = {
    id: 'ward',
    name: 'Ward Laboratories',
    unverified: true,
    detect: function (text) { return /Ward Laboratories/i.test(text) || /wardlab\.com/i.test(text) || /\bWard Labs\b/i.test(text); },
    parse: function () {
      return {
        ok: false,
        lab: 'ward',
        labName: 'Ward Laboratories',
        error: 'A Ward Laboratories header was recognized, but that parser is not built yet. Enter the ticket by hand. (Pluggable slot is ready.)',
        samples: []
      };
    }
  };

  registerLab(AGVISE);
  registerLab(MIDWEST);
  registerLab(WARD);

  function parseText(text, opts) {
    opts = opts || {};
    const t = norm(text);
    if (isImageOnly(t, opts.pageCount)) {
      return {
        ok: false,
        error: 'This PDF looks scanned or image-only (almost no extractable text). Text-based PDFs only for now — enter the ticket by hand. OCR is not included in this build.',
        imageOnly: true,
        samples: []
      };
    }
    const lab = detectLab(t);
    if (!lab) {
      return {
        ok: false,
        error: 'No matching lab parser. This build reads AGVISE tickets first. Midwest Labs and Ward are recognized but not parsed yet. Enter the ticket by hand.',
        samples: []
      };
    }
    const out = lab.parse(t, opts);
    out.parserVersion = VERSION;
    out.labModule = lab.id;
    return out;
  }

  const api = {
    VERSION: VERSION,
    registerLab: registerLab,
    labs: LABS,
    detectLab: detectLab,
    isImageOnly: isImageOnly,
    parseText: parseText,
    ppmToLb: ppmToLb,
    lbToPpm: lbToPpm,
    parseDate: parseDate
  };

  if (typeof module !== 'undefined' &amp;&amp; module.exports) module.exports = api;
  root.DFCSoilPdf = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

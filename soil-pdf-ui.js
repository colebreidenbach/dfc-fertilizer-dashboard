/* DFC soil-test PDF upload UI — 2026-11-27.10. No network. */
(function (root) {
  'use strict';

  let lastResult = null;
  let lastFileName = null;
  let selectedSample = 0;
  let sessionPdf = null; // in-memory only; cleared on reload or user clear. Never uploaded.

  function $(id) { return document.getElementById(id); }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, ('&'+'amp;'))
      .replace(/</g, ('&'+'lt;'))
      .replace(/>/g, ('&'+'gt;'))
      .replace(/"/g, ('&'+'quot;'));
  }

  async function extractPdfText(file) {
    const libUrl = new URL('vendor/pdfjs/pdf.min.mjs', window.location.href);
    const workerUrl = new URL('vendor/pdfjs/pdf.worker.min.mjs', window.location.href);
    const pdfjsLib = await import(libUrl.href);
    pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl.href;
    const buf = await file.arrayBuffer();
    sessionPdf = { name: file.name, size: file.size, type: file.type, buffer: buf };
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buf), verbosity: 0 });
    const pdf = await loadingTask.promise;
    function itemsToLayoutText(items) {
      const rows = items.map(function (it) {
        const tr = it.transform || [1, 0, 0, 1, 0, 0];
        return { str: it.str || '', x: tr[4], y: tr[5], w: it.width || 0 };
      }).filter(function (it) { return it.str; });
      rows.sort(function (a, b) {
        if (Math.abs(a.y - b.y) > 2) return b.y - a.y;
        return a.x - b.x;
      });
      const lines = [];
      let curY = null, parts = [], lastX = 0;
      rows.forEach(function (it) {
        if (curY != null && Math.abs(it.y - curY) > 2) {
          lines.push(parts.join(''));
          parts = [];
          lastX = 0;
        }
        if (parts.length && it.x - lastX > 1.2) parts.push(' ');
        parts.push(it.str);
        lastX = it.x + (it.w || 0);
        curY = it.y;
      });
      if (parts.length) lines.push(parts.join(''));
      return lines.join('\n');
    }
    const parts = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      parts.push(itemsToLayoutText(content.items));
    }
    return { text: parts.join('\n\n'), pageCount: pdf.numPages };
  }

  function setStatus(msg, kind) {
    const el = $('soilPdfStatus');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'text-sm mt-2 ' + (kind === 'error' ? 'text-red-700 dark:text-red-300' : kind === 'ok' ? 'text-green-800 dark:text-green-300' : 'text-gray-600 dark:text-gray-300');
  }

  function currentSample() {
    if (!lastResult || !lastResult.samples || !lastResult.samples.length) return null;
    return lastResult.samples[selectedSample] || lastResult.samples[0];
  }

  function renderConfirm() {
    const box = $('soilPdfConfirm');
    if (!box) return;
    if (!lastResult) { box.innerHTML = ''; box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    if (!lastResult.ok) {
      box.innerHTML = '<div class="rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-900/20 p-3 text-sm">' +
        escapeHtml(lastResult.error || 'Could not parse this PDF.') +
        '<p class="mt-2">Fall back to manual entry. Nothing was written to the form.</p></div>';
      return;
    }
    const samples = lastResult.samples;
    let html = '';
    if (lastResult.unverifiedLayout || lastResult.warning) {
      html += '<div class="mb-2 rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-900/20 p-2 text-xs font-semibold text-amber-950 dark:text-amber-100">AGVISE layout checked against one real printed ticket. Confirm every value against the PDF before applying. Identifiers from that ticket were not stored in the app. K, Zn, and EC method defaults (EC 1:1, Zn DTPA, K ammonium acetate) remain UNVERIFIED when the ticket does not name a method.</div>';
    }
    if (samples.length > 1) {
      html += '<label class="block text-xs font-medium mb-1">This PDF has ' + samples.length + ' samples / fields. Pick one:</label>';
      html += '<select id="soilPdfSamplePick" class="mb-3 w-full max-w-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 rounded-lg px-3 py-2 text-sm">';
      samples.forEach(function (s, i) {
        const lab = (s.meta && s.meta.label) || ('Sample ' + (i + 1));
        html += '<option value="' + i + '"' + (i === selectedSample ? ' selected' : '') + '>' + escapeHtml(lab) + '</option>';
      });
      html += '</select>';
    }
    const sample = currentSample();
    const fields = (sample && sample.fields) || [];
    html += '<div class="overflow-x-auto"><table class="min-w-full text-xs border border-gray-200 dark:border-gray-600">';
    html += '<thead><tr class="bg-gray-50 dark:bg-gray-800">';
    html += '<th class="p-2 text-left">Apply</th><th class="p-2 text-left">Field</th><th class="p-2 text-left">On the PDF</th><th class="p-2 text-left">Interpreted value</th><th class="p-2 text-left">Conversion / note</th><th class="p-2 text-left">Status</th>';
    html += '</tr></thead><tbody>';
    fields.forEach(function (f, i) {
      const st = f.confidence === 'high' ? 'Read' : (f.confidence === 'uncertain' ? 'Uncertain — not applied unless you check it' : 'Could not read');
      const rowClass = f.confidence === 'high' ? '' : 'bg-amber-50 dark:bg-amber-900/20';
      const checked = f.apply ? ' checked' : '';
      const disabled = f.confidence === 'missing' && (f.value == null || f.value === '') ? '' : '';
      html += '<tr class="' + rowClass + '" data-i="' + i + '">';
      html += '<td class="p-2"><input type="checkbox" class="soil-pdf-apply rounded" data-i="' + i + '"' + checked + ' /></td>';
      html += '<td class="p-2 font-medium">' + escapeHtml(f.label || f.key) + '</td>';
      html += '<td class="p-2 text-gray-600 dark:text-gray-300">' + escapeHtml(f.raw == null ? '—' : f.raw) + '</td>';
      html += '<td class="p-2"><input type="text" class="soil-pdf-val w-full border border-gray-200 dark:border-gray-600 dark:bg-gray-700 rounded px-2 py-1" data-i="' + i + '" value="' + escapeHtml(f.value == null ? '' : f.value) + '" /></td>';
      html += '<td class="p-2 text-gray-600 dark:text-gray-300">' + escapeHtml([f.conversion, f.note].filter(Boolean).join(' ')) + '</td>';
      html += '<td class="p-2">' + escapeHtml(st) + '</td>';
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    html += '<div class="mt-3 flex flex-wrap gap-2">';
    html += '<button type="button" id="soilPdfApplyBtn" class="px-3 py-1.5 rounded-lg bg-dfc-red text-white hover:opacity-90">Apply checked values to the form</button>';
    html += '<button type="button" id="soilPdfClearBtn" class="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700">Clear parsed ticket</button>';
    html += '</div>';
    html += '<p class="mt-2 text-xs text-gray-500">The PDF stays in this browser tab only (not uploaded, not saved). Reload or Clear drops it. Calculation runs after you apply, using the form values you confirmed.</p>';
    box.innerHTML = html;

    const pick = $('soilPdfSamplePick');
    if (pick) pick.addEventListener('change', function () {
      selectedSample = parseInt(pick.value, 10) || 0;
      renderConfirm();
    });
    box.querySelectorAll('.soil-pdf-val').forEach(function (inp) {
      inp.addEventListener('input', function () {
        const i = parseInt(inp.getAttribute('data-i'), 10);
        const f = currentSample().fields[i];
        const raw = inp.value.trim();
        if (raw === '') { f.value = null; return; }
        if (f.key && /Units|Method|Lab|Date|Prev|Field|Sample|State/.test(f.key) || f.key === 'soilLab' || f.key === 'soilPMethod' || f.key === 'soilKMethod' || f.key === 'soilZnMethod' || f.key === 'soilECMethod' || f.key === 'soilNUnits' || f.key === 'soilClUnits' || f.key === 'soilSUnits' || f.key === 'soilPrev' || f.key === 'soilFieldId' || f.key === 'soilSampleId' || f.key === 'soilSampleDate') {
          f.value = raw;
        } else {
          const n = Number(raw);
          f.value = isNaN(n) ? raw : n;
        }
      });
    });
    box.querySelectorAll('.soil-pdf-apply').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const i = parseInt(cb.getAttribute('data-i'), 10);
        currentSample().fields[i].apply = cb.checked;
      });
    });
    $('soilPdfApplyBtn').addEventListener('click', applyToForm);
    $('soilPdfClearBtn').addEventListener('click', clearParsed);
  }

  function applyToForm() {
    const sample = currentSample();
    if (!sample) return;
    let n = 0, skipped = 0;
    sample.fields.forEach(function (f) {
      if (!f.apply) { skipped++; return; }
      const el = document.getElementById(f.key);
      if (!el) { skipped++; return; }
      if (el.type === 'checkbox') el.checked = !!f.value;
      else el.value = f.value == null ? '' : f.value;
      n++;
    });
    setStatus('Applied ' + n + ' confirmed value(s) to the form. ' + skipped + ' left blank or unchecked. Recalculating.', 'ok');
    if (typeof root.updateSoilSSum === 'function') root.updateSoilSSum();
    if (typeof root.calcSoilRates === 'function') root.calcSoilRates();
    const results = $('soilResults');
    if (results) results.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearParsed() {
    lastResult = null;
    lastFileName = null;
    sessionPdf = null;
    selectedSample = 0;
    const input = $('soilPdfFile');
    if (input) input.value = '';
    renderConfirm();
    setStatus('Parsed ticket cleared. The form was not wiped; edit it by hand as needed.');
  }

  async function onFile(ev) {
    const file = ev.target && ev.target.files && ev.target.files[0];
    if (!file) return;
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') {
      setStatus('Please choose a PDF file.', 'error');
      return;
    }
    lastResult = null;
    lastFileName = file.name;
    selectedSample = 0;
    renderConfirm();
    setStatus('Reading “' + file.name + '” in this browser (nothing is sent to a server)…');
    try {
      const extracted = await extractPdfText(file);
      lastFileName = file.name;
      lastResult = (root.DFCSoilPdf ? root.DFCSoilPdf.parseText(extracted.text, { pageCount: extracted.pageCount }) : { ok: false, error: 'Parser script did not load.' });
      selectedSample = 0;
      if (!lastResult.ok) setStatus(lastResult.error || 'Could not parse this PDF.', 'error');
      else setStatus('Parsed ' + lastResult.samples.length + ' sample(s) from “' + file.name + '”. Confirm the table, then apply. Layout is UNVERIFIED.', 'ok');
      renderConfirm();
    } catch (err) {
      setStatus('Could not read this PDF in the browser: ' + (err && err.message ? err.message : String(err)) + '. Enter the ticket by hand.', 'error');
      lastResult = { ok: false, error: String(err && err.message || err) };
      renderConfirm();
    }
  }

  function init() {
    const input = $('soilPdfFile');
    if (input) input.addEventListener('change', onFile);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  root.DFCSoilPdfUI = {
    extractPdfText: extractPdfText,
    applyToForm: applyToForm,
    clearParsed: clearParsed,
    getResult: function () { return lastResult; },
    getSessionPdf: function () { return sessionPdf ? { name: sessionPdf.name, size: sessionPdf.size } : null; }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

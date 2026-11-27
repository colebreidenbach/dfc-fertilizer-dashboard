/* DFC product-picker UI — logic 2026-11-27.11.
   Renders a catalog checklist, a placement picker per product, and a
   rates table + blend summary. Numeric DFC list prices are not shown.
   Zinc sulfate shows price "Call" (no number). Print still has no prices.
*/
(function (root) {
  'use strict';

  const GROUPS = [
    { key: 'dry', label: 'Dry fertilizer' },
    { key: 'liquid', label: 'Liquid fertilizer' },
    { key: 'ammonia', label: 'Ammonia' },
    { key: 'other', label: 'Other (coated N, S products, lime, chloride)' }
  ];

  const PLACEMENTS = [
    { value: 'broadcast', label: 'Broadcast' },
    { value: 'starter', label: 'Starter / 2×2' },
    { value: 'in-furrow', label: 'In-furrow / with the seed' }
  ];

  function el(tag, attrs, children) {
    const n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'className') n.className = attrs[k];
        else if (k === 'text') n.textContent = attrs[k];
        else if (k.indexOf('on') === 0 && typeof attrs[k] === 'function') n.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        else if (attrs[k] === false || attrs[k] == null) return;
        else if (attrs[k] === true) n.setAttribute(k, '');
        else n.setAttribute(k, String(attrs[k]));
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function fmtRate(line) {
    if (!line.used) return '—';
    if (line.liquid) return (Math.round(line.rate * 100) / 100).toFixed(2);
    return (Math.round(line.rateLb * 10) / 10).toFixed(1);
  }

  function fmtNut(v) {
    if (v == null || Math.abs(v) < 0.05) return '—';
    const r = Math.round(v * 10) / 10;
    return String(r);
  }

  function numLime(rec) {
    if (!rec) return 0;
    const v = rec.limeEnp != null ? rec.limeEnp : rec.enp;
    const n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function defaultState(opts) {
    return {
      rec: Object.assign({ n: 150, p2o5: 60, k2o: 40, s: 15, zn: 0, cl: 0, limeEnp: 0 }, (opts && opts.rec) || {}),
      options: Object.assign({
        crop: 'corn',
        state: 'nd',
        rowSpacingIn: 30,
        soilTexture: 'loam',
        opener: 'double-disc'
      }, (opts && opts.options) || {}),
      selected: (opts && opts.selected) || [
        { id: 'urea', placement: 'broadcast' },
        { id: 'app', placement: 'in-furrow' },   // 10-34-0 default in-furrow P
        { id: 'map', placement: 'broadcast' },   // MAP default broadcast P
        { id: 'potash', placement: 'broadcast' },
        { id: 'ams', placement: 'broadcast' }
      ]
    };
  }

  function selectedMap(selected) {
    const m = {};
    (selected || []).forEach(function (s) { m[s.id] = s.placement || 'broadcast'; });
    return m;
  }

  function mount(container, opts) {
    if (!container) throw new Error('DFCProductPicker.mount needs a container element.');
    const logic = (opts && opts.logic) || root.DFCProductRates;
    const rawCatalog = (opts && opts.catalog) ||
      (root.DFCCatalog && root.DFCCatalog.PRODUCT_CATALOG) || [];
    const catalog = (logic && typeof logic.mergeReviewCatalog === 'function')
      ? logic.mergeReviewCatalog(rawCatalog)
      : rawCatalog;
    if (!logic || typeof logic.recommendProducts !== 'function') {
      container.textContent = 'Product-rate logic is not loaded.';
      return null;
    }

    const state = defaultState(opts);
    const showRecInputs = !(opts && opts.hideRecInputs);
    let lastResult = null;

    function currentSelected() {
      return state.selected.slice();
    }

    function currentRec() {
      if (opts && typeof opts.getRec === 'function') {
        return Object.assign(state.rec, opts.getRec() || {});
      }
      return state.rec;
    }

    function run() {
      lastResult = logic.recommendProducts({
        catalog: catalog,
        rec: currentRec(),
        selected: currentSelected(),
        options: state.options
      });
      renderResults();
      if (typeof opts.onChange === 'function') opts.onChange(lastResult, state);
      return lastResult;
    }

    function setSelected(id, on, placement) {
      const i = state.selected.findIndex(function (s) { return s.id === id; });
      if (on) {
        if (i === -1) state.selected.push({ id: id, placement: placement || 'broadcast' });
        else if (placement) state.selected[i].placement = placement;
      } else if (i !== -1) {
        state.selected.splice(i, 1);
      }
    }

    function renderChecklist(host) {
      host.innerHTML = '';
      const sel = selectedMap(state.selected);
      GROUPS.forEach(function (g) {
        const items = catalog.filter(function (p) { return p.category === g.key; });
        if (!items.length) return;
        host.appendChild(el('h3', { className: 'pp-group-title', text: g.label }));
        const list = el('div', { className: 'pp-list' });
        items.forEach(function (p) {
          const recNow = currentRec();
          if (p.id === 'pelllime' && !(numLime(recNow) > 0)) return;
          const checked = Object.prototype.hasOwnProperty.call(sel, p.id);
          const row = el('label', { className: 'pp-item' + (checked ? ' is-on' : ''), 'data-id': p.id });
          const box = el('input', { type: 'checkbox', checked: checked ? true : false });
          const place = el('select', { className: 'pp-place', disabled: checked ? false : true });
          const seedSafe = !(logic && typeof logic.isSeedSafeInFurrow === 'function')
            || logic.isSeedSafeInFurrow(p, state.options);
          PLACEMENTS.forEach(function (pl) {
            if (pl.value === 'in-furrow' && !seedSafe) return;
            const o = el('option', { value: pl.value, text: pl.label });
            const cur = sel[p.id] || 'broadcast';
            if (cur === pl.value || (cur === 'in-furrow' && !seedSafe && pl.value === 'broadcast')) o.selected = true;
            place.appendChild(o);
          });
          box.addEventListener('change', function () {
            setSelected(p.id, box.checked, place.value);
            renderChecklist(host);
            run();
          });
          place.addEventListener('change', function () {
            setSelected(p.id, true, place.value);
            run();
          });
          const meta = el('span', { className: 'pp-meta' });
          meta.appendChild(el('span', { className: 'pp-name', text: p.name }));
          meta.appendChild(el('span', { className: 'pp-anal', text: p.analysis }));
          if (p.liquid && p.lbPerGal) {
            meta.appendChild(el('span', { className: 'pp-dens', text: p.lbPerGal + ' lb/gal' }));
          }
          if (p.priceDisplay === 'Call' || (p.id === 'zincsulfate' && (p.price == null || p.price === ''))) {
            meta.appendChild(el('span', { className: 'pp-price-call', text: 'Call' }));
          }
          row.appendChild(box);
          row.appendChild(meta);
          row.appendChild(place);
          list.appendChild(row);
        });
        host.appendChild(list);
      });
    }

    function renderResults() {
      const box = container.querySelector('.pp-results');
      if (!box || !lastResult) return;
      box.innerHTML = '';
      const out = lastResult;

      const summary = el('div', { className: 'pp-summary' });
      summary.appendChild(el('div', { className: 'pp-summary-label', text: 'Blend summary' }));
      summary.appendChild(el('p', { className: 'pp-summary-line', text: out.summary || 'Select products to build a recommendation.' }));
      box.appendChild(summary);

      const tableWrap = el('div', { className: 'pp-table-wrap' });
      const table = el('table', { className: 'pp-table' });
      const thead = el('thead');
      const hr = el('tr');
      ['Product', 'Placement', 'Rate', 'Unit', 'N', 'P₂O₅', 'K₂O', 'S', 'Zn', 'Cl', 'Flags'].forEach(function (h) {
        hr.appendChild(el('th', { text: h }));
      });
      thead.appendChild(hr);
      table.appendChild(thead);
      const tb = el('tbody');
      (out.products || []).forEach(function (p) {
        const tr = el('tr', { className: p.used ? (p.capped ? 'is-capped' : '') : 'is-unused' });
        tr.appendChild(el('td', { className: 'pp-prod' }, [
          el('div', { className: 'pp-prod-name', text: p.name }),
          el('div', { className: 'pp-prod-anal', text: p.analysis })
        ]));
        tr.appendChild(el('td', { text: p.placement === 'starter' ? 'Starter / 2×2' : (p.placement === 'in-furrow' ? 'In-furrow / with the seed' : 'Broadcast') }));
        tr.appendChild(el('td', { className: 'num', text: fmtRate(p) }));
        tr.appendChild(el('td', { text: p.used ? p.unit : '—' }));
        tr.appendChild(el('td', { className: 'num', text: p.used ? fmtNut(p.supplied.n) : '—' }));
        tr.appendChild(el('td', { className: 'num', text: p.used ? fmtNut(p.supplied.p2o5) : '—' }));
        tr.appendChild(el('td', { className: 'num', text: p.used ? fmtNut(p.supplied.k2o) : '—' }));
        tr.appendChild(el('td', { className: 'num', text: p.used ? fmtNut(p.supplied.s) : '—' }));
        tr.appendChild(el('td', { className: 'num', text: p.used ? fmtNut(p.supplied.zn) : '—' }));
        tr.appendChild(el('td', { className: 'num', text: p.used ? fmtNut(p.supplied.cl) : '—' }));
        tr.appendChild(el('td', { className: 'pp-flags-cell', text: (p.flags || []).join(' ') || '—' }));
        tb.appendChild(tr);
      });
      // Totals vs rec
      const tot = el('tr', { className: 'is-total' });
      tot.appendChild(el('td', { text: 'Total supplied', attrs: null }));
      tot.cells[0].colSpan = 4;
      ['n', 'p2o5', 'k2o', 's', 'zn', 'cl'].forEach(function (k) {
        tot.appendChild(el('td', { className: 'num', text: fmtNut(out.totals[k]) }));
      });
      tot.appendChild(el('td', { text: '' }));
      tb.appendChild(tot);

      const recRow = el('tr', { className: 'is-rec' });
      recRow.appendChild(el('td', { text: 'Nutrient rec' }));
      recRow.cells[0].colSpan = 4;
      ['n', 'p2o5', 'k2o', 's', 'zn', 'cl'].forEach(function (k) {
        recRow.appendChild(el('td', { className: 'num', text: fmtNut(out.rec[k]) }));
      });
      recRow.appendChild(el('td', { text: '' }));
      tb.appendChild(recRow);

      const vs = el('tr', { className: 'is-vs' });
      vs.appendChild(el('td', { text: 'vs rec' }));
      vs.cells[0].colSpan = 4;
      ['n', 'p2o5', 'k2o', 's', 'zn', 'cl'].forEach(function (k) {
        const v = out.vsRec[k];
        const delta = v ? v.delta : 0;
        const txt = (delta > 0.05 ? '+' : '') + (Math.round(delta * 10) / 10).toFixed(1);
        const cls = 'num' + (v && v.unmet ? ' is-unmet' : '') + (v && v.oversupply ? ' is-over' : '');
        vs.appendChild(el('td', { className: cls, text: txt }));
      });
      vs.appendChild(el('td', { text: '' }));
      tb.appendChild(vs);

      table.appendChild(tb);
      tableWrap.appendChild(table);
      box.appendChild(tableWrap);

      if (out.flags && out.flags.length) {
        const fl = el('div', { className: 'pp-flag-box' });
        fl.appendChild(el('h3', { text: 'Flags' }));
        const ul = el('ul');
        out.flags.forEach(function (f) { ul.appendChild(el('li', { text: f })); });
        fl.appendChild(ul);
        box.appendChild(fl);
      }

      if (out.unverified && out.unverified.length) {
        const uv = el('div', { className: 'pp-unver' });
        uv.appendChild(el('h3', { text: 'Unverified — for Adam' }));
        const ul = el('ul');
        out.unverified.forEach(function (f) { ul.appendChild(el('li', { text: f })); });
        uv.appendChild(ul);
        box.appendChild(uv);
      }

      const usedInFurrow = (out.products || []).some(function (p) { return p.placement === 'in-furrow'; });
      if (out.salt && usedInFurrow) {
        const salt = el('p', { className: 'pp-cite' });
        salt.textContent = 'In-furrow N+K₂O cap: ' + (out.salt.limit == null ? '—' : out.salt.limit) +
          ' lb/ac (applied ' + (Math.round((out.salt.applied || 0) * 10) / 10) + '). ' +
          (out.salt.source || '');
        box.appendChild(salt);
      }
    }

    function recField(key, label, step) {
      const wrap = el('label', { className: 'pp-field' });
      wrap.appendChild(el('span', { text: label }));
      const input = el('input', { type: 'number', min: '0', step: step || '1', value: String(state.rec[key] || 0), 'data-rec': key });
      input.addEventListener('input', function () {
        state.rec[key] = Number(input.value) || 0;
        run();
      });
      wrap.appendChild(input);
      return wrap;
    }

    // Build chrome
    container.innerHTML = '';
    container.classList.add('pp-root');

    const grid = el('div', { className: 'pp-grid' });

    const left = el('section', { className: 'pp-card', id: 'pp-inputs' });
    if (showRecInputs) {
      left.appendChild(el('h2', { text: 'Nutrient recommendation (lb/ac)' }));
      const recGrid = el('div', { className: 'pp-rec-grid' });
      recGrid.appendChild(recField('n', 'N'));
      recGrid.appendChild(recField('p2o5', 'P₂O₅'));
      recGrid.appendChild(recField('k2o', 'K₂O'));
      recGrid.appendChild(recField('s', 'S'));
      recGrid.appendChild(recField('zn', 'Zn'));
      recGrid.appendChild(recField('cl', 'Cl'));
      recGrid.appendChild(recField('limeEnp', 'Lime ENP'));
      left.appendChild(recGrid);
    } else {
      left.appendChild(el('h2', { text: 'Nutrient recommendation' }));
      left.appendChild(el('p', { className: 'pp-note', text: 'Rates come from the soil tab rec above. Nothing in this picker is priced.' }));
    }

    const optGrid = el('div', { className: 'pp-rec-grid pp-opts' });
    function addSelect(key, label, options, numeric) {
      const wrap = el('label', { className: 'pp-field' });
      wrap.appendChild(el('span', { text: label }));
      const sel = el('select');
      options.forEach(function (o) {
        const opt = el('option', { value: String(o.value), text: o.label });
        if (String(state.options[key]) === String(o.value)) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener('change', function () {
        state.options[key] = numeric ? Number(sel.value) : sel.value;
        run();
      });
      wrap.appendChild(sel);
      optGrid.appendChild(wrap);
    }
    addSelect('crop', 'Crop', [
      { value: 'corn', label: 'Corn' },
      { value: 'wheat', label: 'Wheat' },
      { value: 'durum', label: 'Durum' },
      { value: 'barley', label: 'Barley' },
      { value: 'oats', label: 'Oats' },
      { value: 'soybean', label: 'Soybean' },
      { value: 'sunflower', label: 'Sunflower' },
      { value: 'canola', label: 'Canola' },
      { value: 'flax', label: 'Flax' },
      { value: 'dry_bean', label: 'Dry bean' },
      { value: 'potato', label: 'Potato (numeric cap UNVERIFIED)' },
      { value: 'sugarbeet', label: 'Sugarbeet' }
    ]);
    addSelect('state', 'State (rec basis)', [
      { value: 'nd', label: 'North Dakota (NDSU)' },
      { value: 'mn', label: 'Minnesota (UMN)' }
    ]);
    addSelect('rowSpacingIn', 'Row spacing (in)', [
      { value: 6, label: '6"' }, { value: 7.5, label: '7.5"' }, { value: 10, label: '10"' },
      { value: 12, label: '12"' }, { value: 22, label: '22"' }, { value: 30, label: '30"' }
    ], true);
    addSelect('soilTexture', 'Soil texture', [
      { value: 'loam', label: 'Loam / medium-fine' },
      { value: 'sandy', label: 'Sandy / coarse' }
    ]);
    addSelect('opener', 'Opener (small grains)', [
      { value: 'double-disc', label: 'Double-disc (1" spread)' },
      { value: 'hoe', label: 'Hoe (2–3" spread)' }
    ]);
    left.appendChild(el('h2', { text: 'Placement settings' }));
    left.appendChild(optGrid);
    left.appendChild(el('p', { className: 'pp-note', text: 'No DFC prices are used. The table shows product rates and nutrients only.' }));
    left.appendChild(el('p', { className: 'pp-note', text: 'Starter / 2×2 on wheat, barley, canola or flax means a band separated from the seed — seed-placed / drill fertilizer must be “in-furrow / with the seed.” The picker does not cut banded P or K. When in-furrow is chosen, products that are not seed-safe are hidden from that placement. Pell Lime is listed only when lime is recommended. Default P sources: 10-34-0 in-furrow, MAP broadcast.' }));

    const mid = el('section', { className: 'pp-card', id: 'pp-products' });
    mid.appendChild(el('h2', { text: 'Products to use' }));
    mid.appendChild(el('p', { className: 'pp-note', text: 'Checklist is the DFC catalog plus zinc sulfate (35.5% Zn, 17.5% S; price Call). DAP stays off the list. Numeric list prices are not shown in this table. Pell Lime appears only when a lime rec is present.' }));
    const listHost = el('div', { className: 'pp-checklist' });
    mid.appendChild(listHost);

    const right = el('section', { className: 'pp-card pp-results-card', id: 'pp-output' });
    right.appendChild(el('h2', { text: 'Product recommendation' }));
    const results = el('div', { className: 'pp-results' });
    right.appendChild(results);

    grid.appendChild(left);
    grid.appendChild(mid);
    container.appendChild(grid);
    container.appendChild(right);

    renderChecklist(listHost);
    run();

    return {
      run: run,
      getState: function () { return state; },
      getResult: function () { return lastResult; },
      setRec: function (rec) {
        Object.assign(state.rec, rec || {});
        if (showRecInputs) {
          container.querySelectorAll('[data-rec]').forEach(function (inp) {
            if (state.rec[inp.getAttribute('data-rec')] != null) {
              inp.value = String(state.rec[inp.getAttribute('data-rec')]);
            }
          });
        }
        renderChecklist(listHost);
        return run();
      },
      setSelected: function (arr) {
        state.selected = (arr || []).map(function (s) {
          return { id: s.id, placement: s.placement || 'broadcast' };
        });
        renderChecklist(listHost);
        return run();
      },
      setOptions: function (o) {
        Object.assign(state.options, o || {});
        renderChecklist(listHost);
        return run();
      }
    };
  }

  const DEFAULT_SELECTED = [
    { id: 'urea', placement: 'broadcast' },
    { id: 'app', placement: 'in-furrow' },
    { id: 'map', placement: 'broadcast' },
    { id: 'potash', placement: 'broadcast' },
    { id: 'ams', placement: 'broadcast' }
  ];
  const api = { mount: mount, DEFAULT_SELECTED: DEFAULT_SELECTED, recFromSoilOutput: function (out) {
    return (root.DFCProductRates && root.DFCProductRates.recFromSoilOutput)
      ? root.DFCProductRates.recFromSoilOutput(out)
      : null;
  } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DFCProductPicker = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

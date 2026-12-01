/* Physik-Labor – reusable simulation controls.
   Every label is a function so it can be re-read after a language switch (call relabel()). */
(function () {
  'use strict';
  const { el } = window.CC;

  /** Segmented choice. options: [{value, label: () => string}] */
  function segmented({ label, options, value, onChange }) {
    const wrap = el('div', { class: 'ctl ctl-seg' });
    const cap = label ? el('span', { class: 'ctl-label' }) : null;
    const group = el('div', { class: 'seg', role: 'group' });
    let current = value, disabled = false;
    const buttons = options.map(o => {
      const b = el('button', { type: 'button', onclick: () => {
        if (disabled || current === o.value) return;
        api.set(o.value); onChange(o.value);
      } });
      group.append(b);
      return b;
    });
    if (cap) wrap.append(cap);
    wrap.append(group);
    const api = {
      el: wrap,
      set(v) { current = v; buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i].value === v))); },
      disable(d) { disabled = d; wrap.classList.toggle('is-locked', d); buttons.forEach(b => { b.disabled = d; }); },
      relabel() {
        if (cap) cap.textContent = label();
        buttons.forEach((b, i) => { b.textContent = options[i].label(); });
        if (cap) group.setAttribute('aria-label', label());
      }
    };
    api.set(value); api.relabel();
    return api;
  }

  /** Integer stepper with − / + buttons. */
  function stepper({ label, min, max, value, onChange }) {
    const wrap = el('div', { class: 'ctl ctl-step' });
    const cap = el('span', { class: 'ctl-label' });
    const minus = el('button', { type: 'button', class: 'step-btn', 'aria-label': '−', text: '−' });
    const out = el('output', { class: 'step-val' });
    const plus = el('button', { type: 'button', class: 'step-btn', 'aria-label': '+', text: '+' });
    let v = value, disabled = false;
    const sync = () => { out.textContent = v; minus.disabled = disabled || v <= min; plus.disabled = disabled || v >= max; };
    minus.addEventListener('click', () => { if (v > min) { v--; sync(); onChange(v); } });
    plus.addEventListener('click', () => { if (v < max) { v++; sync(); onChange(v); } });
    wrap.append(cap, el('div', { class: 'step' }, minus, out, plus));
    const api = {
      el: wrap,
      set(n) { v = n; sync(); },
      disable(d) { disabled = d; wrap.classList.toggle('is-locked', d); sync(); },
      relabel() { cap.textContent = label(); }
    };
    sync(); api.relabel();
    return api;
  }

  /** On/off switch. */
  function toggle({ label, value, onChange }) {
    const input = el('input', { type: 'checkbox', role: 'switch' });
    const text = el('span');
    const wrap = el('label', { class: 'ctl ctl-toggle' }, input, el('span', { class: 'toggle-track', 'aria-hidden': 'true' }), text);
    input.checked = !!value;
    input.addEventListener('change', () => onChange(input.checked));
    const api = {
      el: wrap,
      set(b) { input.checked = !!b; },
      disable(d) { input.disabled = d; wrap.classList.toggle('is-locked', d); },
      relabel() { text.textContent = label(); }
    };
    api.relabel();
    return api;
  }

  /** Continuous slider with live value text. format(v) → string. */
  function slider({ label, min, max, step, value, format, onChange }) {
    const cap = el('span', { class: 'ctl-label' });
    const out = el('output', { class: 'slider-val' });
    const input = el('input', { type: 'range', min, max, step });
    input.value = value;
    const wrap = el('label', { class: 'ctl ctl-slider' }, el('span', { class: 'slider-head' }, cap, out), input);
    const sync = () => {
      out.textContent = format ? format(Number(input.value)) : input.value;
      const lo = Number(input.min), hi = Number(input.max);
      input.style.setProperty('--p', (hi > lo ? (Number(input.value) - lo) / (hi - lo) * 100 : 0) + '%');
    };
    input.addEventListener('input', () => { sync(); onChange(Number(input.value)); });
    const api = {
      el: wrap,
      set(v) { input.value = v; sync(); },
      setMax(m) { input.max = m; sync(); },
      disable(d) { input.disabled = d; wrap.classList.toggle('is-locked', d); },
      relabel() { cap.textContent = label(); sync(); }
    };
    sync(); api.relabel();
    return api;
  }

  window.Controls = { segmented, stepper, toggle, slider };
})();

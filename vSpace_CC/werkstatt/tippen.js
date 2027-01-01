/* Werkstatt – taps inside the 2D view (shared by sims.js and sims5.js). H.sim = the running sim, set by verbinde(). */
export const H = { sim: null, fertig: false, neu() {} };
/** change the design from inside the 2D view; keeps the keyboard focus on the same spot */
export function setze(patch, k) { H.sim.apply(Object.assign({ lauf: 0 }, patch)); H.neu(); if (k) { const e = H.sim.flat.svg.querySelector(`[data-k="${k}"]`); if (e) e.focus({ preventScroll: true }); } }
/** make an svg element a button (mouse and keyboard); k = key of the spot, name = text for screen readers */
export const taste = (e, k, name, fn) => { e.setAttribute('data-k', k); e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); e.setAttribute('aria-label', name); e.classList.add('sim-hit'); e.addEventListener('click', fn); e.addEventListener('keydown', x => { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); fn(); } }); return e; };

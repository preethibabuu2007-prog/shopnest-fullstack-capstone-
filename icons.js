// Hand-drawn line icons, one per product archetype.
// Vector + inline = zero extra network requests and infinitely scalable,
// which is the biggest single asset-optimization win available for a catalog like this.

const ICONS = {
  tlr: `<rect x="14" y="24" width="52" height="42" rx="3"/><circle cx="30" cy="45" r="11"/><circle cx="50" cy="45" r="11"/><rect x="24" y="14" width="12" height="10" rx="1"/><rect x="20" y="66" width="40" height="4"/>`,
  rangefinder: `<rect x="12" y="28" width="56" height="32" rx="4"/><circle cx="30" cy="44" r="9"/><rect x="46" y="36" width="16" height="12" rx="2"/><rect x="24" y="20" width="8" height="8"/><rect x="46" y="20" width="8" height="8"/>`,
  box: `<rect x="18" y="22" width="44" height="40" rx="2"/><circle cx="40" cy="42" r="8"/><rect x="30" y="14" width="10" height="8"/>`,
  roll: `<circle cx="40" cy="40" r="24"/><circle cx="40" cy="40" r="8"/><path d="M40 16v8M40 56v8M16 40h8M56 40h8" stroke-linecap="round"/>`,
  tank: `<rect x="26" y="16" width="28" height="12" rx="2"/><rect x="20" y="28" width="40" height="38" rx="4"/><circle cx="40" cy="47" r="10"/>`,
  frame: `<rect x="14" y="20" width="52" height="40" rx="2"/><line x1="14" y1="30" x2="66" y2="30"/><line x1="14" y1="50" x2="66" y2="50"/><line x1="26" y1="20" x2="26" y2="60"/><line x1="54" y1="20" x2="54" y2="60"/>`,
  lamp: `<path d="M40 14a16 16 0 0 1 16 16c0 8-6 12-6 20h-20c0-8-6-12-6-20a16 16 0 0 1 16-16z"/><rect x="32" y="58" width="16" height="8" rx="1"/><line x1="34" y1="66" x2="34" y2="70"/><line x1="46" y1="66" x2="46" y2="70"/>`,
  meter: `<rect x="18" y="24" width="44" height="34" rx="4"/><circle cx="40" cy="41" r="12"/><line x1="40" y1="41" x2="46" y2="33" stroke-linecap="round"/><rect x="34" y="16" width="12" height="8" rx="1"/>`,
  strap: `<path d="M20 16c10 8 10 40 0 48M60 16c-10 8-10 40 0 48" fill="none"/><rect x="16" y="12" width="10" height="10" rx="2"/><rect x="54" y="12" width="10" height="10" rx="2"/><rect x="16" y="58" width="10" height="10" rx="2"/><rect x="54" y="58" width="10" height="10" rx="2"/>`,
  tripod: `<path d="M40 12v30M40 42l-18 26M40 42l18 26M22 60h-8M58 60h8" fill="none"/><circle cx="40" cy="10" r="4"/>`,
  cart: `<circle cx="30" cy="66" r="4"/><circle cx="54" cy="66" r="4"/><path d="M12 14h8l7 36h32l6-24H24" fill="none"/>`,
  menu: `<line x1="12" y1="20" x2="52" y2="20"/><line x1="12" y1="32" x2="52" y2="32"/><line x1="12" y1="44" x2="52" y2="44"/>`,
  arrow: `<line x1="10" y1="32" x2="54" y2="32"/><path d="M40 18l14 14-14 14" fill="none"/>`,
  close: `<line x1="16" y1="16" x2="48" y2="48"/><line x1="48" y1="16" x2="16" y2="48"/>`,
  minus: `<line x1="10" y1="24" x2="38" y2="24"/>`,
  plus: `<line x1="10" y1="24" x2="38" y2="24"/><line x1="24" y1="10" x2="24" y2="38"/>`,
  trash: `<path d="M10 16h28M18 16v-4h12v4M14 16l2 26h16l2-26" fill="none"/>`,
};

export function icon(name, { size = 48, className = "" } = {}) {
  const body = ICONS[name] || ICONS.box;
  const box = size === 24 ? "0 0 60 60" : "0 0 80 80";
  return `<svg class="icon ${className}" viewBox="${box}" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round">${body}</svg>`;
}

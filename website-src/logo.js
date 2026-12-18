// Swiss Fassaden logo, redrawn from the Figma brand identity (SF mark with Swiss cross)
const S = '31,252 572,0 719,68 719,179 572,145 147,319 365,397 365,522 0,643 0,542 255,454 31,378';
const BAR = '230,315 587,165 694,192 341,353';
const F = '391,344 719,213 719,299 483,393 483,438 719,347 719,434 483,528 483,615 391,650';
const CROSS = 'M586 84h25V60h22v24h25v22h-25v25h-22v-25h-25z';
// primary: red S, dark F, grey bar, white cross
exports.mark = (cls = '') => `<svg class="${cls}" viewBox="0 0 719 650" aria-hidden="true" focusable="false"><polygon points="${S}" fill="#d40000"/><polygon points="${BAR}" fill="#878b8e"/><polygon points="${F}" fill="#26292c"/><path d="${CROSS}" fill="#fff"/></svg>`;
// reverse: white mark for dark backgrounds, bar outlined, cross cut out
exports.markWhite = (cls = '') => `<svg class="${cls}" viewBox="0 0 719 650" aria-hidden="true" focusable="false"><polygon points="${S}" fill="#fff"/><polygon points="${BAR}" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round"/><polygon points="${F}" fill="#fff"/><path d="${CROSS}" fill="#121416"/></svg>`;
exports.file = (white) => `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 719 650">${(white ? exports.markWhite() : exports.mark()).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>\n`;

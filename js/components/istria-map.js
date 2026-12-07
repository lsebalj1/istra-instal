import { raw } from '../lib/mini.js';
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PINS = [
  ['Umag', 91, 61],
  ['Buje', 103, 62],
  ['Novigrad', 94, 79],
  ['Tar-Vabriga', 97, 94],
  ['Poreč', 98, 112],
  ['Vrsar', 101, 130],
  ['Višnjan', 111, 108],
  ['Motovun', 129, 101],
];
export const istriaMap = (T, areaHref = 'podrucje-rada/') => {
  const M = T.map, href = esc(areaHref);
  const pins = PINS.map(([name, x, y]) =>
    `<a class="map-pin" href="${href}" data-city="${esc(name)}" data-x="${x}" data-y="${y}" aria-label="${esc(name)}"><circle class="pin-hit" cx="${x}" cy="${y}" r="8"></circle><circle class="pin-dot" cx="${x}" cy="${y}" r="3.1"></circle></a>`
  ).join('');
  return raw(`<figure class="istria-location" aria-label="${esc(M.aria)}">
      <svg viewBox="65 28 215 205" role="img" aria-labelledby="map-title map-desc">
        <title id="map-title">${esc(M.title)}</title>
        <desc id="map-desc">${esc(M.desc)}</desc>
        <path d="M119 44 Q117 49 106 49 L102 48 L104 57 Q102 61 88 56 L92 75 L94 83 L90 89 L95 93 L106 95 L107 99 L100 101 L98 112 L99 127 Q101 131 113 129 Q120 128 121 131 Q119 135 104 136 L100 140 L110 146 L115 155 L122 165 L124 175 L128 180 L136 183 L137 186 L132 189 L133 195 L141 198 L146 208 L150 209 L151 203 L147 198 L159 201 L162 198 L160 191 L160 184 L166 180 L168 174 L174 169 L172 153 Q172 147 177 149 L179 160 L184 170" fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"></path>
        <line class="map-route" x1="116" y1="98" x2="116" y2="98" hidden></line>
        ${pins}
        <circle class="hub-pulse" cx="116" cy="98" r="12" fill="#96b91a" opacity=".17"></circle>
        <circle cx="116" cy="98" r="5" fill="#728e0e" stroke="#fff" stroke-width="2"></circle>
        <path d="M124 98 H144 L155 88 H170" fill="none" stroke="#849f1d" stroke-width="1.3"></path>
        <text class="location-label" x="155" y="78">${esc(M.label)}</text>
      </svg>
      <div class="map-tooltip" aria-live="polite" hidden></div>
    </figure>`);
};

import { html } from '../lib/mini.js';
import { footer } from '../components/footer.js';
import { makeCtx } from '../i18n/index.js';
export default () => html`
  <div class="legal"><main><h1>Stranica nije pronađena</h1><p><a href="#/">Povratak na početnu</a></p></main></div>
  ${footer(makeCtx('hr', 'home'))}`;

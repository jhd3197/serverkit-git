// Runtime-ESM entry for ServerKit's no-rebuild loader (same pattern as
// serverkit-wordpress). The SCSS compiles at extension build time (sass) and
// is injected once at module load; shared libs (react, react-router-dom,
// i18next, serverkit-sdk) are externalized by vite.config and resolved to
// the panel's singletons via its import map.
import css from './styles/git.scss?inline';

if (typeof document !== 'undefined' && !document.getElementById('serverkit-git-styles')) {
    const style = document.createElement('style');
    style.id = 'serverkit-git-styles';
    style.textContent = css;
    document.head.appendChild(style);
}

import i18next from 'i18next';
import en from './locales/en.json';
import es from './locales/es.json';

for (const [language, bundle] of Object.entries({ en, es })) {
    i18next.addResourceBundle(language, 'translation', bundle, true, false);
}

export { GitExtensionPage, GitExtPage } from './index.jsx';

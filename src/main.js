import './styles.css';

const panels = Object.fromEntries(
    [...document.querySelectorAll('[data-state]')].map((panel) => [panel.dataset.state, panel]),
);

/** @param {'loading' | 'empty' | 'error' | 'stale' | 'data'} state */
function showState(state) {
    for (const [name, panel] of Object.entries(panels)) {
        panel.classList.toggle('is-visible', name === state);
        panel.setAttribute('aria-hidden', name === state ? 'false' : 'true');
    }
}

function initFdc3() {
    if (typeof window.fdc3 === 'undefined') return;

    try {
        window.fdc3.addContextListener('fdc3.instrument', (context) => {
            try {
                // This title-only widget has no instrument-specific view to update.
                void context;
            } catch {
                // Preserve the standalone title if incoming context is malformed.
            }
        });
    } catch {
        // FDC3 is optional in previews and standalone contexts.
    }
}

function initThemeWatchers() {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener?.('change', () => {
        // Colors are CSS-token driven; the stylesheet responds directly to OS theme changes.
    });

    const observer = new MutationObserver(() => {
        // The platform theme is expressed through the root data-theme attribute.
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

document.querySelector('[data-action="show-title"]')?.addEventListener('click', () => showState('data'));
document.querySelector('[data-action="retry"]')?.addEventListener('click', () => showState('data'));

showState('data');
initFdc3();
initThemeWatchers();

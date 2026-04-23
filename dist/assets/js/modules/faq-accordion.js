/**
 * Exclusive FAQ accordion inside `.faq[data-accordion]`.
 * Relies on native <details>/<summary> for keyboard and toggle behavior.
 */
export function initFaqAccordion() {
    const root = document.querySelector('.faq[data-accordion]');
    if (!root) return;

    const items = root.querySelectorAll('details.faq-item');
    if (!items.length) return;

    const syncItem = (details) => {
        const summary = details.querySelector('[data-accordion-button]');
        const panel = details.querySelector('[data-accordion-panel]');
        const isOpen = details.open;

        if (summary) {
            summary.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        if (panel) {
            panel.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
        }
    };

    items.forEach((details) => {
        details.addEventListener('toggle', () => {
            if (details.open) {
                items.forEach((other) => {
                    if (other !== details && other.open) {
                        other.open = false;
                    }
                });
            }
            syncItem(details);
        });

        syncItem(details);
    });
}

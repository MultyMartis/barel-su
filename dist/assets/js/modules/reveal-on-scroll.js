const REVEAL_ATTR = 'data-reveal';
const REVEAL_CLASS = 'is-revealed';

const EXTRA_REVEAL_SELECTORS = ['.catalog-card', '.gallery-preview__cell', '.pricing-card'];

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function reveal(el) {
    el.classList.add(REVEAL_CLASS);
}

function isRoughlyInViewport(el) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    return rect.top < vh * 0.94 && rect.bottom > -8;
}

function decorateRevealTargets() {
    EXTRA_REVEAL_SELECTORS.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => {
            if (!el.hasAttribute(REVEAL_ATTR)) {
                el.setAttribute(REVEAL_ATTR, '');
            }
        });
    });
}

export function initRevealOnScroll() {
    decorateRevealTargets();

    const nodes = Array.from(document.querySelectorAll(`[${REVEAL_ATTR}]`));
    if (!nodes.length) {
        return;
    }

    if (prefersReducedMotion()) {
        nodes.forEach(reveal);
        return;
    }

    nodes.forEach((el) => {
        if (isRoughlyInViewport(el)) {
            reveal(el);
        }
    });

    const pending = nodes.filter((el) => !el.classList.contains(REVEAL_CLASS));
    if (!pending.length) {
        return;
    }

    if (!('IntersectionObserver' in window)) {
        pending.forEach(reveal);
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }
                reveal(entry.target);
                obs.unobserve(entry.target);
            });
        },
        {
            root: null,
            rootMargin: '0px 0px -5% 0px',
            threshold: 0.06,
        }
    );

    pending.forEach((el) => observer.observe(el));
}

import { initModal } from './modules/modal.js';

import { initRevealOnScroll } from './modules/reveal-on-scroll.js';

import { initVideoGalleryThumbs } from './modules/video-gallery-thumbs.js';

import { initFaqAccordion } from './modules/faq-accordion.js';

function runInit(label, fn) {
    try {
        fn();
    } catch (err) {
        console.error(`[barel] ${label}`, err);
    }
}

function boot() {
    document.documentElement.classList.add('js');

    runInit('initModal', initModal);
    runInit('initVideoGalleryThumbs', initVideoGalleryThumbs);
    runInit('initRevealOnScroll', initRevealOnScroll);
    runInit('initFaqAccordion', initFaqAccordion);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
} else {
    boot();
}

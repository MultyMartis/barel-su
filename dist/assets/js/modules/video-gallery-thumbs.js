const MOBILE_MQ = '(max-width: 1024px)';
const SWIPER_URL = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs';

export function initVideoGalleryThumbs() {
    const el = document.querySelector('[data-slider="video-gallery-thumbs"]');
    if (!el) return;

    const mq = window.matchMedia(MOBILE_MQ);
    let swiper = null;

    const destroySwiper = () => {
        if (!swiper) return;
        swiper.destroy(true, true);
        swiper = null;
        el.classList.remove('swiper', 'swiper-initialized', 'swiper-horizontal');
    };

    const sync = async () => {
        if (!mq.matches) {
            destroySwiper();
            return;
        }

        if (swiper) return;

        let SwiperCtor;
        try {
            ({ default: SwiperCtor } = await import(SWIPER_URL));
        } catch {
            return;
        }

        if (!mq.matches) return;

        swiper = new SwiperCtor(el, {
            wrapperClass: 'video-gallery__thumbs-wrapper',
            slideClass: 'video-gallery__thumb',
            slidesPerView: 'auto',
            spaceBetween: 12,
            speed: 360,
            watchOverflow: true,
            threshold: 18,
            touchStartPreventDefault: false,
        });
    };

    mq.addEventListener('change', () => {
        void sync();
    });

    void sync();
}

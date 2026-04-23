document.addEventListener('DOMContentLoaded', function () {
    const root = document.querySelector('[data-portfolio-examples]');
    if (!root) return;

    const swiperEl = root.querySelector('.portfolio-examples__swiper.swiper');
    const prevBtn = root.querySelector('.portfolio-examples__button--prev');
    const nextBtn = root.querySelector('.portfolio-examples__button--next');

    if (!swiperEl || !prevBtn || !nextBtn || !window.Swiper) return;

    if (root.dataset.portfolioExamplesSwiperInit === '1') return;

    new window.Swiper(swiperEl, {
        slidesPerView: 'auto',
        spaceBetween: 22,
        loop: false,
        watchOverflow: true,
        navigation: {
            prevEl: prevBtn,
            nextEl: nextBtn,
        },
        breakpoints: {
            0: {
                spaceBetween: 14,
            },
            1025: {
                spaceBetween: 22,
            },
        },
    });

    root.dataset.portfolioExamplesSwiperInit = '1';
});

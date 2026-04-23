document.addEventListener('DOMContentLoaded', function () {
    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind('[data-fancybox]', {});
    } else {
        document.addEventListener(
            'click',
            function (e) {
                const link = e.target.closest('[data-fancybox]');
                if (link) {
                    e.preventDefault();
                }
            },
            true
        );
    }
});

document.addEventListener('DOMContentLoaded', () => {

    const cards = document.querySelectorAll('.news-block__card');

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = '0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);

        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-6px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    const ads = [
        '/static/img/ads/ad1.jpg',
        '/static/img/ads/ad2.jpg',
        '/static/img/ads/ad3.jpg',
        '/static/img/ads/ad4.jpg'
    ];

    const advContainer = document.querySelector('.adv-block__info');

    if (advContainer) {
        advContainer.innerHTML = '';

        ads.sort(() => 0.5 - Math.random());

        ads.slice(0, 2).forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Реклама';
            img.style.width = '100%';
            img.style.borderRadius = '10px';
            img.style.marginBottom = '12px';
            img.style.transition = '0.3s';

            img.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.05)';
            });

            img.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1)';
            });

            advContainer.appendChild(img);
        });
    }

});
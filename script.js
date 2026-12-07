document.addEventListener('DOMContentLoaded', () => {

    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.carousel-btn-circle.prev');
    const nextBtn = document.querySelector('.carousel-btn-circle.next');
    const carouselContainer = document.querySelector('.carousel-container');

    let currentSlide = 0;
    let autoPlayTimer = null;
    const autoPlayDelay = 5000;

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    function prevSlide() {
        let prev = (currentSlide - 1 + slides.length) % slides.length;
        goToSlide(prev);
    }

    function resetAutoPlay() {
        if (autoPlayTimer) {
            clearTimeout(autoPlayTimer);
        }
        autoPlayTimer = setTimeout(() => {
            nextSlide();
            resetAutoPlay();
        }, autoPlayDelay);
    }

    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearTimeout(autoPlayTimer);
            autoPlayTimer = null;
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopAutoPlay();
            nextSlide();
            resetAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoPlay();
            prevSlide();
            resetAutoPlay();
        });
    }

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoPlay();
            goToSlide(index);
            resetAutoPlay();
        });
    });

    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoPlay);
        carouselContainer.addEventListener('mouseleave', resetAutoPlay);
    }

    resetAutoPlay();

    const socialToggle = document.getElementById('socialToggle');
    const socialMenu = document.getElementById('socialMenu');

    if (socialToggle && socialMenu) {
        socialToggle.addEventListener('click', () => {
            const isActive = socialMenu.classList.toggle('active');
            socialToggle.classList.toggle('active');
            socialToggle.setAttribute('aria-expanded', isActive);
        });

        document.addEventListener('click', (e) => {
            if (!socialToggle.contains(e.target) && !socialMenu.contains(e.target)) {
                socialMenu.classList.remove('active');
                socialToggle.classList.remove('active');
                socialToggle.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && socialMenu.classList.contains('active')) {
                socialMenu.classList.remove('active');
                socialToggle.classList.remove('active');
                socialToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});
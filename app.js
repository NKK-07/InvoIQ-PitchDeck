document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const counter = document.getElementById('slide-counter');
    const progressBar = document.getElementById('progress-bar');
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    function updateDeck() {
        // Update Slides
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });

        // Update UI
        counter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
        progressBar.style.width = `${((currentSlide + 1) / totalSlides) * 100}%`;

        // Button States
        prevBtn.disabled = currentSlide === 0;
        nextBtn.textContent = currentSlide === totalSlides - 1 ? 'Finish' : '→';
        prevBtn.style.opacity = currentSlide === 0 ? '0.3' : '1';
    }

    function goToNext() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateDeck();
        } else {
            // "Finish" effect
            const btn = document.getElementById('next-btn');
            btn.style.background = 'var(--success)';
            btn.textContent = '🎉';
        }
    }

    function goToPrev() {
        if (currentSlide > 0) {
            currentSlide--;
            updateDeck();
        }
    }

    // Event Listeners
    nextBtn.addEventListener('click', goToNext);
    prevBtn.addEventListener('click', goToPrev);

    // Keyboard Nav
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
            goToNext();
        } else if (e.key === 'ArrowLeft') {
            goToPrev();
        }
    });

    // Touch support (simple swipe)
    let touchStartX = 0;
    document.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX);
    document.addEventListener('touchend', e => {
        const touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) goToNext();
        if (touchEndX - touchStartX > 50) goToPrev();
    });

    // Initialize
    updateDeck();
});

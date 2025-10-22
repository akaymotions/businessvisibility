// 1. SINGLE VIDEO PLAYBACK - FIXED
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('play', function() {
        // PAUSE ALL OTHER VIDEOS
        document.querySelectorAll('video').forEach(otherVideo => {
            if (otherVideo !== this) {
                otherVideo.pause();
                otherVideo.currentTime = 0; // RESET TO START
            }
        });
    });
    
    // PAUSE WHEN CLICKED (BUT NOT PLAYING)
    video.addEventListener('click', function() {
        if (!this.paused) {
            this.pause();
        }
    });
});

// 2. AUTO-PAUSE WHEN OUT OF VIEW - FIXED
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;
        
        if (!entry.isIntersecting) {
            // OUT OF VIEW - FORCE PAUSE
            video.pause();
            video.currentTime = 0;
        }
    });
}, {
    threshold: 0.3,
    rootMargin: '-50px 0px -50px 0px'
});

// OBSERVE ALL VIDEOS
document.querySelectorAll('video').forEach(video => {
    videoObserver.observe(video);
});

// 3. HOVER ANIMATIONS
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});
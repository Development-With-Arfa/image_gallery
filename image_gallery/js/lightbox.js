// Lightbox functionality
let currentIndex = 0;
let filteredImages = [];

function openLightbox(src, alt, filterType = 'original') {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    // Get all visible images for navigation
    const visibleCards = Array.from(document.querySelectorAll('.image-card'))
        .filter(card => card.style.display !== 'none');

    filteredImages = visibleCards.map(card => ({
        src: card.querySelector('img').getAttribute('data-full'),
        alt: card.querySelector('img').getAttribute('alt'),
        category: card.getAttribute('data-category')
    }));

    // Find current index
    currentIndex = filteredImages.findIndex(img => img.src === src);

    // Update lightbox
    lightboxImg.src = src;
    lightboxImg.alt = alt;

    // Set to requested filter or default to original
    lightboxImg.className = '';
    if (filterType !== 'original') {
        lightboxImg.classList.add(filterType);
    }

    // Remove all active filter button states for silent operation
    const filterButtons = document.querySelectorAll('.lightbox-filters .filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    updateImageInfo();

    // Show lightbox with fade-in effect
    lightbox.classList.remove('hidden');
    setTimeout(() => {
        lightbox.classList.add('visible');
    }, 10);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('visible');

    setTimeout(() => {
        lightbox.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 300);
}

function navigateImage(direction) {
    if (direction === 'next') {
        currentIndex = (currentIndex + 1) % filteredImages.length;
    } else if (direction === 'prev') {
        currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    }

    const currentImage = filteredImages[currentIndex];
    const lightboxImg = document.getElementById('lightbox-img');

    // Preserve current filter when navigating
    const currentFilters = [...lightboxImg.classList];

    lightboxImg.src = currentImage.src;
    lightboxImg.alt = currentImage.alt;

    // Reapply the same filters after changing the source
    lightboxImg.className = '';
    currentFilters.forEach(filterClass => {
        if (filterClass !== 'fade-in' && filterClass !== '') { // Don't reapply transition classes
            lightboxImg.classList.add(filterClass);
        }
    });

    updateImageInfo();
}

function updateImageInfo() {
    const currentIndexSpan = document.getElementById('current-index');
    const totalCountSpan = document.getElementById('total-count');

    currentIndexSpan.textContent = `${currentIndex + 1}`;
    totalCountSpan.textContent = `of ${filteredImages.length}`;
}


// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Close lightbox when clicking outside the image
    document.getElementById('lightbox').addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });

    // Close button
    document.querySelector('.close-btn').addEventListener('click', closeLightbox);

    // Navigation buttons
    document.querySelector('.prev-btn').addEventListener('click', () => navigateImage('prev'));
    document.querySelector('.next-btn').addEventListener('click', () => navigateImage('next'));

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('lightbox').classList.contains('visible')) {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    navigateImage('prev');
                    break;
                case 'ArrowRight':
                    navigateImage('next');
                    break;
            }
        }
    });


    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    document.getElementById('lightbox-img').addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    document.getElementById('lightbox-img').addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);

    // Apply filters to the lightbox image silently
    function applyFilter(filterType) {
        const lightboxImg = document.getElementById('lightbox-img');

        // Remove all filter classes
        lightboxImg.classList.remove('original', 'blur', 'warm-tone');

        // Apply selected filter
        if (filterType !== 'original') {
            lightboxImg.classList.add(filterType);
        }

        // Update active filter button (this is the visual indicator that was mentioned)
        // Since we want silent application, we'll remove this visual feedback
        const filterButtons = document.querySelectorAll('.lightbox-filters .filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // Optionally add active class to the selected button if needed
        // Currently commented out for completely silent operation
        // const activeBtn = document.querySelector(`.lightbox-filters .filter-btn[data-filter="${filterType}"]`);
        // if (activeBtn) {
        //     activeBtn.classList.add('active');
        // }
    }

    // Filter buttons in lightbox
    document.querySelector('.lightbox-filters').addEventListener('click', function(e) {
        if (e.target.classList.contains('filter-btn')) {
            const filterType = e.target.getAttribute('data-filter');
            applyFilter(filterType);
        }
    });

    function handleSwipe() {
        const swipeThreshold = 50;

        if (touchStartX - touchEndX > swipeThreshold) {
            // Swipe left - next image
            navigateImage('next');
        } else if (touchEndX - touchStartX > swipeThreshold) {
            // Swipe right - previous image
            navigateImage('prev');
        }
    }
});
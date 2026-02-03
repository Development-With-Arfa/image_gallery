// Gallery functionality for image filtering and basic interactions
document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const imageCards = document.querySelectorAll('.image-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter images with smooth animation
            imageCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                        card.classList.add('fade-in');
                    }, 10);
                } else {
                    card.classList.remove('fade-in');
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Image click functionality to open lightbox
    const imageElements = document.querySelectorAll('.image-card img');
    imageElements.forEach(img => {
        img.addEventListener('click', function() {
            const fullSrc = this.getAttribute('data-full');
            const altText = this.getAttribute('alt');
            window.openLightbox(fullSrc, altText, 'original'); // Pass original as default filter
        });
    });


    // Initialize the first few images with animation
    const initialCards = Array.from(imageCards).slice(0, 6);
    initialCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.classList.add('slide-in');
        }, index * 100);
    });

    // Add enhanced hover effects
    imageCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 12px 30px rgba(0,0,0,0.2)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        });
    });

    // Add filter functionality to each image - applies filter to the thumbnail silently
    const filterIcons = document.querySelectorAll('.filter-icon');
    filterIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation();

            const filterType = this.getAttribute('data-filter');
            const card = this.closest('.image-card');
            const img = card.querySelector('img');

            // Apply filter to the thumbnail image silently
            img.className = ''; // Clear previous filter classes
            if (filterType !== 'original') {
                img.classList.add(filterType);
            }

            // Remove active class from all icons in this card
            const allIcons = card.querySelectorAll('.filter-icon');
            allIcons.forEach(i => i.classList.remove('active'));

            // Add active class to clicked icon (optional visual feedback)
            this.classList.add('active');
        });
    });

});
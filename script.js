document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.slider-container');
    const cards = Array.from(sliderContainer.querySelectorAll('.card'));
    const prevButton = document.querySelector('.prev-btn');
    const nextButton = document.querySelector('.next-btn');
    
    // Find the initial active index (Frosmoth is index 2 in your HTML)
    let activeIndex = cards.findIndex(card => card.classList.contains('active-item'));
    if (activeIndex === -1) {
        activeIndex = 0; // Default to first card if none is marked active
    }

    // Function to update the classes and visual state of the cards
    const updateSlider = () => {
        cards.forEach((card, index) => {
            card.classList.remove('active-item', 'faded');
            
            // Calculate the distance from the active item, handling wrap-around
            let distance = index - activeIndex;

            // Handle wrap-around for visual positioning
            if (distance > cards.length / 2) {
                distance -= cards.length;
            } else if (distance < -cards.length / 2) {
                distance += cards.length;
            }

            // Set the visual state based on distance from the center
            if (index === activeIndex) {
                card.classList.add('active-item');
                // The 'details' div is only present in the active-item's HTML, 
                // but we add the class dynamically for others just to ensure state is clean
            } else if (Math.abs(distance) === 1) {
                // Neighbors of the active item are visible but faded
                card.classList.add('faded');
                card.style.flex = '0 0 180px'; // Side card width
                card.style.transform = 'scale(1)';
            } else {
                // Cards further away are faded out
                card.classList.add('faded');
                card.style.flex = '0 0 80px'; // Shrunk/narrower width for more hidden look
                card.style.transform = 'scale(0.9)';
            }
            
            // Positioning the cards using CSS 'order' property to simulate a carousel
            card.style.order = distance;

            // Manage the details content for active card
            const details = card.querySelector('.details');
            if (details) {
                 details.style.display = index === activeIndex ? 'block' : 'none';
            }
        });

        // Ensure the active item has the correct width
        cards[activeIndex].style.flex = '0 0 300px'; 
        cards[activeIndex].style.transform = 'scale(1.05)';
    };

    // Function to move the slider left (previous card)
    const moveLeft = () => {
        // Decrement activeIndex and wrap around to the end if necessary
        activeIndex = (activeIndex - 1 + cards.length) % cards.length;
        updateSlider();
    };

    // Function to move the slider right (next card)
    const moveRight = () => {
        // Increment activeIndex and wrap around to the start if necessary
        activeIndex = (activeIndex + 1) % cards.length;
        updateSlider();
    };

    // Add event listeners to the navigation buttons
    prevButton.addEventListener('click', moveLeft);
    nextButton.addEventListener('click', moveRight);

    // Initial call to set up the slider state
    updateSlider();
});
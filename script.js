/**
 * Location Coffee Bar - Core Application Script
 * Features: Native SPA Routing, Dynamic Menu Processing, Performance Initialization
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Dynamic Copyright Year
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 2. Initialize Menu Database Processing
    initMenuGeneration();
});

/**
 * Single Page Application (SPA) Router Engine
 * Manages view states, CSS classes, and hardware-accelerated scroll snapping
 * @param {string} pageId - Target section ID ('home' | 'menu')
 */
function navigate(pageId) {
    const targetPage = document.getElementById(pageId);
    if (!targetPage) return;

    // Batch updates to minimize browser layouts and repaints
    window.requestAnimationFrame(() => {
        // Toggle visibility across all registered page view modules
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Activate target layout frame
        targetPage.classList.add('active');
        
        // Execute premium hardware-snapped view scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Automated Menu Generation Matrix
 * Builds and maps the optimized mock database for the three asset tracks
 */
function initMenuGeneration() {
    // Strict asset uniform mappings matching structural guidelines
    const images = {
        coffee: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=500&q=80",
        cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80",
        juice: "https://images.unsplash.com/photo-1622597467836-f38b4ff4bdab?auto=format&fit=crop&w=500&q=80"
    };

    // Semantic lexical arrays to assemble realistic product names
    const coffeePrefixes = ["House", "Dark Roast", "Signature", "Iced", "Premium", "Classic", "Artisan", "Reserve"];
    const coffeeTypes = ["Macchiato", "Americano", "Flat White", "Cortado", "Affogato", "Pour Over", "Cold Brew", "Mocha"];
    
    const cakeFlavors = ["Chocolate", "Vanilla Bean", "Red Velvet", "Salted Caramel", "Zesty Lemon", "Wild Strawberry", "Spiced", "Glazed"];
    const cakeTypes = ["Cheesecake", "Sponge Cake", "Pound Cake", "Fruit Tart", "Mousse", "Fudge Brownie", "Gateau", "Eclair"];
    
    const juiceFruits = ["Mango", "Papaya", "Avocado", "Orange", "Pineapple", "Mixed Berry", "Passionfruit", "Guava"];
    const juiceStyles = ["Fresh Squeezed", "Smoothie", "Crush", "Puree Blend", "Nectar Extract", "Cold Pressed Elixir", "Infusion"];

    /**
     * Generation Engine
     * Combines data arrays using a Document Fragment template to prevent structural UI shifts
     */
    function renderCategoryGrid(containerId, count, categoryLabel, prefixes, types, sourceImage) {
        const gridContainer = document.getElementById(containerId);
        if (!gridContainer) return;

        let trackingHTML = "";

        for (let i = 0; i < count; i++) {
            // Pick variation patterns programmatically
            const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const randomType = types[Math.floor(Math.random() * types.length)];
            const uniqueItemName = `${randomPrefix} ${randomType}`;
            
            // Scaled price ranges between 50 ETB and 150 ETB matching financial guidelines
            const algorithmicPrice = Math.floor(Math.random() * (150 - 50 + 1) + 50);

            // Append layout blocks seamlessly
            trackingHTML += `
                <div class="card">
                    <div class="card-img-container">
                        <img src="${sourceImage}" alt="${uniqueItemName}" loading="lazy">
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">${uniqueItemName}</h3>
                        <p class="card-desc">A premium crafted ${categoryLabel.toLowerCase()} engineered with selected ingredients for an outstanding taste.</p>
                        <p class="card-price">${algorithmicPrice} ETB</p>
                    </div>
                </div>
            `;
        }

        // Apply completed string to the DOM node in a single process
        gridContainer.innerHTML = trackingHTML;
    }

    // Execute generation pipelines (20 unique elements per block totaling 60 cards)
    renderCategoryGrid('grid-coffee', 20, 'Coffee Selection', coffeePrefixes, coffeeTypes, images.coffee);
    renderCategoryGrid('grid-cakes', 20, 'Pastry Craft', cakeFlavors, cakeTypes, images.cake);
    renderCategoryGrid('grid-juices', 20, 'Beverage Blend', juiceFruits, juiceStyles, images.juice);
}
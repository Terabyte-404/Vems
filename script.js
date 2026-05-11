// VEMS House Renting Company - Interactive JavaScript

// Sample property data for Nakuru area
const properties = [
    {
        id: 'VEMS-001',
        title: 'Modern 3-Bedroom House in Milimani',
        type: 'house',
        location: 'milimani',
        price: 35000,
        bedrooms: 3,
        bathrooms: 2,
        size: 1200,
        furnished: 'semi-furnished',
        description: 'Beautiful modern house in the prestigious Milimani area with spacious rooms and modern amenities.',
        images: [
            'https://i.pinimg.com/1200x/eb/0a/2e/eb0a2ee716ddc7c10a5d3bf935db275a.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Spacious Living Room', 'Modern Kitchen', 'Master Bedroom Ensuite', 'Garden', 'Parking Space', '24/7 Security', 'Water Tank', 'Backup Generator'],
        featured: true,
        available: true,
        listedDate: '2024-01-15'
    },
    {
        id: 'VEMS-002',
        title: 'Cozy 2-Bedroom Apartment in Free Area',
        type: 'apartment',
        location: 'freearea',
        price: 22000,
        bedrooms: 2,
        bathrooms: 1,
        size: 800,
        furnished: 'unfurnished',
        description: 'Well-maintained apartment in a convenient location with easy access to town center.',
        images: [
            'https://i.pinimg.com/736x/c3/59/97/c359971f54abc30eace91a3780bc9b2d.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Open Plan Living', 'Kitchen Cabinets', 'Balcony', 'Parking', 'Security', 'Water Supply'],
        featured: true,
        available: true,
        listedDate: '2024-01-20'
    },
    {
        id: 'VEMS-003',
        title: 'Luxury 4-Bedroom Bungalow in London',
        type: 'bungalow',
        location: 'london',
        price: 55000,
        bedrooms: 4,
        bathrooms: 3,
        size: 2000,
        furnished: 'furnished',
        description: 'Elegant bungalow in the upscale London area with premium finishes and ample space.',
        images: [
            'https://i.pinimg.com/1200x/e5/89/37/e58937ac54eaea97a9b9e3ac3931d74b.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Luxury Finishes', 'Gourmet Kitchen', 'Master Suite', 'Swimming Pool', 'Garden', 'Double Garage', 'Servant Quarters', 'Solar Heating'],
        featured: true,
        available: true,
        listedDate: '2024-01-10'
    },
    {
        id: 'VEMS-004',
        title: 'Compact 1-Bedroom Studio in Kabarak',
        type: 'studio',
        location: 'kabarak',
        price: 15000,
        bedrooms: 1,
        bathrooms: 1,
        size: 400,
        furnished: 'semi-furnished',
        description: 'Perfect studio for students or young professionals in the quiet Kabarak area.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Open Plan', 'Kitchenette', 'Study Area', 'Parking', 'Security', 'Water Supply'],
        featured: false,
        available: true,
        listedDate: '2024-01-25'
    },
    {
        id: 'VEMS-005',
        title: 'Family 3-Bedroom House in Section 58',
        type: 'house',
        location: 'section58',
        price: 32000,
        bedrooms: 3,
        bathrooms: 2,
        size: 1100,
        furnished: 'unfurnished',
        description: 'Family-friendly house in a well-established neighborhood with good schools nearby.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Family Living Room', 'Kitchen', 'Backyard', 'Parking', 'Security', 'Water Tank', 'Proximity to Schools'],
        featured: false,
        available: true,
        listedDate: '2024-01-18'
    },
    {
        id: 'VEMS-006',
        title: 'Modern 2-Bedroom Apartment in Rhoda',
        type: 'apartment',
        location: 'rhoda',
        price: 25000,
        bedrooms: 2,
        bathrooms: 1,
        size: 750,
        furnished: 'semi-furnished',
        description: 'Modern apartment with great views and close to shopping centers.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Modern Design', 'Balcony', 'Kitchen Cabinets', 'Parking', 'Security', 'Elevator', 'Gym Access'],
        featured: false,
        available: true,
        listedDate: '2024-01-22'
    },
    {
        id: 'VEMS-007',
        title: 'Spacious 4-Bedroom House in Flamingo',
        type: 'house',
        location: 'flamingo',
        price: 45000,
        bedrooms: 4,
        bathrooms: 3,
        size: 1800,
        furnished: 'semi-furnished',
        description: 'Large family home with plenty of space and modern amenities in the desirable Flamingo area.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Spacious Living', 'Large Kitchen', 'Master Ensuite', 'Garden', 'Double Garage', 'Security', 'Water Tank', 'Patio'],
        featured: false,
        available: true,
        listedDate: '2024-01-12'
    },
    {
        id: 'VEMS-008',
        title: 'Elegant 3-Bedroom House in Milimani',
        type: 'house',
        location: 'milimani',
        price: 38000,
        bedrooms: 3,
        bathrooms: 2,
        size: 1300,
        furnished: 'furnished',
        description: 'Elegant house in prime Milimani location with high-quality finishes.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Elegant Design', 'Fully Furnished', 'Modern Kitchen', 'Dining Area', 'Parking', 'Security', 'Water Supply', 'Garden'],
        featured: false,
        available: true,
        listedDate: '2024-01-08'
    },
    {
        id: 'VEMS-009',
        title: 'Affordable 1-Bedroom Apartment in Free Area',
        type: 'apartment',
        location: 'freearea',
        price: 18000,
        bedrooms: 1,
        bathrooms: 1,
        size: 500,
        furnished: 'unfurnished',
        description: 'Affordable and well-located apartment perfect for individuals or couples.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Cozy Living', 'Kitchen', 'Parking', 'Security', 'Water Supply'],
        featured: false,
        available: true,
        listedDate: '2024-01-28'
    },
    {
        id: 'VEMS-010',
        title: 'Executive 5-Bedroom House in London',
        type: 'house',
        location: 'london',
        price: 65000,
        bedrooms: 5,
        bathrooms: 4,
        size: 2500,
        furnished: 'furnished',
        description: 'Executive family home with luxury amenities in the prestigious London area.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Executive Design', 'Chef Kitchen', 'Master Suite', 'Home Office', 'Swimming Pool', 'Triple Garage', 'Servant Quarters', 'Home Theater'],
        featured: false,
        available: true,
        listedDate: '2024-01-05'
    },
    {
        id: 'VEMS-011',
        title: 'Student 1-Bedroom Studio in Kabarak',
        type: 'studio',
        location: 'kabarak',
        price: 12000,
        bedrooms: 1,
        bathrooms: 1,
        size: 350,
        furnished: 'unfurnished',
        description: 'Budget-friendly studio perfect for students near Kabarak University.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Study Area', 'Kitchenette', 'Shared Laundry', 'Security', 'Water Supply', 'Near University'],
        featured: false,
        available: true,
        listedDate: '2024-01-30'
    },
    {
        id: 'VEMS-012',
        title: 'Modern 2-Bedroom House in Section 58',
        type: 'house',
        location: 'section58',
        price: 28000,
        bedrooms: 2,
        bathrooms: 1,
        size: 900,
        furnished: 'semi-furnished',
        description: 'Modern house in a developing area with great potential for appreciation.',
        images: [
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg',
            'https://i.pinimg.com/1200x/b8/45/b2/b845b21dc230d29db43ccc2284deda14.jpg'
        ],
        amenities: ['Modern Design', 'Kitchen', 'Patio', 'Parking', 'Security', 'Water Tank', 'Garden Area'],
        featured: false,
        available: true,
        listedDate: '2024-01-26'
    }
];

// Location names mapping
const locationNames = {
    'milimani': 'Milimani',
    'freearea': 'Free Area',
    'london': 'London',
    'kabarak': 'Kabarak',
    'section58': 'Section 58',
    'rhoda': 'Rhoda',
    'flamingo': 'Flamingo'
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeApp();
    } catch (error) {
        console.error('Error initializing application:', error);
        showNotification('There was an error loading the website. Please refresh the page.', 'error');
    }
});

function initializeApp() {
    setupNavigation();
    setupPropertySearch();
    setupPropertyGallery();
    setupContactForms();
    setupFAQ();
    setupStats();
    setupTabs();
    loadProperties();
    setupModals();
    setupNewsletter();
    setupViewingScheduler();
}

// Navigation functionality
function setupNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navToggle && navMenu && navMenu.classList.contains('active')) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Property search functionality
function setupPropertySearch() {
    const quickSearchForm = document.getElementById('quickSearchForm');
    const advancedSearchForm = document.getElementById('advancedSearchForm');
    const resetSearchBtn = document.getElementById('resetSearch');
    const sortBySelect = document.getElementById('sortBy');
    
    if (quickSearchForm) {
        quickSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(quickSearchForm);
            const searchCriteria = Object.fromEntries(formData);
            filterAndDisplayProperties(searchCriteria);
            
            // Redirect to properties page if not already there
            if (!window.location.pathname.includes('properties.html')) {
                window.location.href = 'properties.html?' + new URLSearchParams(searchCriteria).toString();
            }
        });
    }
    
    if (advancedSearchForm) {
        advancedSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(advancedSearchForm);
            const searchCriteria = Object.fromEntries(formData);
            filterAndDisplayProperties(searchCriteria);
        });
    }
    
    if (resetSearchBtn) {
        resetSearchBtn.addEventListener('click', function() {
            if (advancedSearchForm) {
                advancedSearchForm.reset();
            }
            displayAllProperties();
        });
    }
    
    if (sortBySelect) {
        sortBySelect.addEventListener('change', function() {
            sortProperties(this.value);
        });
    }
}

// Load and display properties
function loadProperties() {
    const featuredContainer = document.getElementById('featuredProperties');
    const allPropertiesContainer = document.getElementById('allProperties');
    const similarContainer = document.getElementById('similarProperties');
    
    if (featuredContainer) {
        displayFeaturedProperties(featuredContainer);
    }
    
    if (allPropertiesContainer) {
        displayAllProperties();
    }
    
    if (similarContainer) {
        displaySimilarProperties(similarContainer);
    }
}

// Display featured properties
function displayFeaturedProperties(container) {
    const featuredProperties = properties.filter(p => p.featured).slice(0, 3);
    container.innerHTML = featuredProperties.map(property => createPropertyCard(property)).join('');
}

// Display all properties
function displayAllProperties(filteredProperties = null) {
    const container = document.getElementById('allProperties');
    if (!container) return;
    
    const propertiesToDisplay = filteredProperties || properties;
    container.innerHTML = propertiesToDisplay.map(property => createPropertyCard(property)).join('');
    
    // Update result count
    const resultCount = document.getElementById('resultCount');
    if (resultCount) {
        resultCount.textContent = propertiesToDisplay.length;
    }
    
    // Add click handlers to property cards
    container.querySelectorAll('.property-card').forEach(card => {
        card.addEventListener('click', function() {
            const propertyId = this.dataset.propertyId;
            viewPropertyDetails(propertyId);
        });
    });
}

// Create property card HTML
function createPropertyCard(property) {
    return `
        <div class="property-card" data-property-id="${property.id}">
            <div class="property-image">
                <img src="${property.images[0]}" alt="${property.title}">
                ${property.available ? '<span class="property-badge">Available</span>' : '<span class="property-badge" style="background-color: var(--error-color)">Rented</span>'}
                <div class="property-price">KES ${property.price.toLocaleString()}/mo</div>
            </div>
            <div class="property-content">
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${locationNames[property.location] || property.location}
                </div>
                <div class="property-features">
                    <div class="feature">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                            <polyline points="9 22 9 12 15 12 15 22"></polyline>
                        </svg>
                        ${property.bedrooms} Bed${property.bedrooms > 1 ? 's' : ''}
                    </div>
                    <div class="feature">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M7 2h10a2 2 0 0 1 2 2v16l-5-2-5 2V4a2 2 0 0 1 2-2z"></path>
                        </svg>
                        ${property.bathrooms} Bath${property.bathrooms > 1 ? 's' : ''}
                    </div>
                    <div class="feature">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="9" y1="9" x2="15" y2="9"></line>
                            <line x1="9" y1="15" x2="15" y2="15"></line>
                        </svg>
                        ${property.size} sq ft
                    </div>
                </div>
            </div>
        </div>
    `;
}

// View property details
function viewPropertyDetails(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    // Store property data for detail page
    localStorage.setItem('selectedProperty', JSON.stringify(property));
    
    // Navigate to property detail page
    window.location.href = `property-detail.html?id=${propertyId}`;
}

// Filter and display properties
function filterAndDisplayProperties(criteria) {
    let filtered = [...properties];
    
    if (criteria.propertyType && criteria.propertyType !== '') {
        filtered = filtered.filter(p => p.type === criteria.propertyType);
    }
    
    if (criteria.bedrooms && criteria.bedrooms !== '') {
        filtered = filtered.filter(p => p.bedrooms === parseInt(criteria.bedrooms));
    }
    
    if (criteria.location && criteria.location !== '') {
        filtered = filtered.filter(p => p.location === criteria.location);
    }
    
    if (criteria.priceRange && criteria.priceRange !== '') {
        const [min, max] = criteria.priceRange.split('-').map(p => p === '' ? Infinity : parseInt(p));
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }
    
    if (criteria.priceMin && criteria.priceMin !== '') {
        filtered = filtered.filter(p => p.price >= parseInt(criteria.priceMin));
    }
    
    if (criteria.priceMax && criteria.priceMax !== '') {
        filtered = filtered.filter(p => p.price <= parseInt(criteria.priceMax));
    }
    
    if (criteria.furnished && criteria.furnished !== '') {
        filtered = filtered.filter(p => p.furnished === criteria.furnished);
    }
    
    displayAllProperties(filtered);
    
    // Show notification if no results
    if (filtered.length === 0) {
        showNotification('No properties found matching your criteria. Try adjusting your filters.', 'info');
    } else {
        showNotification(`Found ${filtered.length} propert${filtered.length === 1 ? 'y' : 'ies'} matching your criteria.`, 'success');
    }
}

// Sort properties
function sortProperties(sortBy) {
    let sorted = [...properties];
    
    switch (sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'bedrooms':
            sorted.sort((a, b) => b.bedrooms - a.bedrooms);
            break;
        case 'newest':
            sorted.sort((a, b) => new Date(b.listedDate) - new Date(a.listedDate));
            break;
        case 'featured':
        default:
            sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
            break;
    }
    
    displayAllProperties(sorted);
}

// Display similar properties
function displaySimilarProperties(container) {
    const similarProperties = properties.slice(0, 3);
    container.innerHTML = similarProperties.map(property => createPropertyCard(property)).join('');
    
    // Add click handlers
    container.querySelectorAll('.property-card').forEach(card => {
        card.addEventListener('click', function() {
            const propertyId = this.dataset.propertyId;
            viewPropertyDetails(propertyId);
        });
    });
}

// Property gallery functionality
function setupPropertyGallery() {
    const mainImage = document.getElementById('mainPropertyImage');
    const thumbnailGrid = document.getElementById('thumbnailGrid');
    const prevBtn = document.getElementById('prevImage');
    const nextBtn = document.getElementById('nextImage');
    
    if (!mainImage || !thumbnailGrid) return;
    
    // Load selected property from localStorage
    const selectedProperty = JSON.parse(localStorage.getItem('selectedProperty') || '{}');
    if (selectedProperty.images && selectedProperty.images.length > 0) {
        let currentImageIndex = 0;
        
        // Set main image
        mainImage.src = selectedProperty.images[0];
        mainImage.alt = selectedProperty.title;
        
        // Display thumbnails
        thumbnailGrid.innerHTML = selectedProperty.images.map((image, index) => `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
                <img src="${image}" alt="Property Image ${index + 1}">
            </div>
        `).join('');
        
        // Thumbnail click handlers
        thumbnailGrid.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', function() {
                currentImageIndex = parseInt(this.dataset.index);
                updateGalleryImage(currentImageIndex, selectedProperty.images, mainImage, thumbnailGrid);
            });
        });
        
        // Navigation buttons
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                currentImageIndex = (currentImageIndex - 1 + selectedProperty.images.length) % selectedProperty.images.length;
                updateGalleryImage(currentImageIndex, selectedProperty.images, mainImage, thumbnailGrid);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                currentImageIndex = (currentImageIndex + 1) % selectedProperty.images.length;
                updateGalleryImage(currentImageIndex, selectedProperty.images, mainImage, thumbnailGrid);
            });
        }
    }
}

// Update gallery image
function updateGalleryImage(index, images, mainImage, thumbnailGrid) {
    mainImage.src = images[index];
    
    // Update thumbnail active states
    thumbnailGrid.querySelectorAll('.thumbnail').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

// Contact forms functionality
function setupContactForms() {
    const mainContactForm = document.getElementById('mainContactForm');
    const propertyContactForm = document.getElementById('propertyContactForm');
    
    if (mainContactForm) {
        mainContactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm(this);
        });
    }
    
    if (propertyContactForm) {
        propertyContactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm(this);
        });
    }
}

// Handle contact form submission
function handleContactForm(form) {
    // Validate form
    if (!form.checkValidity()) {
        // Show validation errors
        const invalidFields = form.querySelectorAll(':invalid');
        invalidFields.forEach(field => {
            field.classList.add('error');
            
            // Remove error class on input
            field.addEventListener('input', function() {
                this.classList.remove('error');
            });
        });
        
        showNotification('Please fill in all required fields correctly.', 'error');
        return;
    }
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
    
    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showNotification('Thank you for your message! We will get back to you within 24 hours.', 'success');
        
        // Reset form
        form.reset();
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        // Close modal if it's in a modal
        const modal = form.closest('.modal');
        if (modal) {
            modal.classList.remove('active');
        }
        
        // In a real application, you would send this data to a server
        console.log('Form submitted:', data);
    }, 1500);
}

// FAQ functionality
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length === 0) return;
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const toggle = item.querySelector('.faq-toggle');
        
        if (question && answer) {
            // Set initial height
            answer.style.maxHeight = '0px';
            
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all items
                faqItems.forEach(otherItem => {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherToggle = otherItem.querySelector('.faq-toggle');
                    otherItem.classList.remove('active');
                    otherAnswer.style.maxHeight = '0px';
                    if (otherToggle) {
                        otherToggle.style.transform = 'rotate(0deg)';
                    }
                });
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    if (toggle) {
                        toggle.style.transform = 'rotate(180deg)';
                    }
                }
            });
        }
    });
}

// Animated statistics
function setupStats() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    if (statNumbers.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStat(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Animate statistic number
function animateStat(element) {
    const target = parseInt(element.dataset.count);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    // Reset text content
    element.textContent = '0';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Tab functionality
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Update button states
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update pane visibility
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === targetTab) {
                    pane.classList.add('active');
                }
            });
        });
    });
}

// Modal functionality
function setupModals() {
    const modal = document.getElementById('contactModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelContact');
    const scheduleBtn = document.getElementById('scheduleViewing');
    const contactBtn = document.getElementById('contactAgent');
    
    if (modal && closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    if (modal && cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    if (modal && scheduleBtn) {
        scheduleBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }
    
    if (modal && contactBtn) {
        contactBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }
    
    // Close modal on outside click
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
}

// Newsletter functionality
function setupNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('newsletterEmail').value;
            
            // Show success message
            showNotification('Thank you for subscribing! You will receive property updates and newsletters.', 'success');
            
            // Reset form
            this.reset();
            
            // In a real application, you would send this to a server
            console.log('Newsletter subscription:', email);
        });
    }
}

// Viewing scheduler functionality
function setupViewingScheduler() {
    const viewingForm = document.getElementById('viewingForm');
    
    if (viewingForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('preferredDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
        
        viewingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(viewingForm);
            const data = Object.fromEntries(formData);
            
            // Show success message
            showNotification('Your viewing has been scheduled! We will confirm your appointment shortly.', 'success');
            
            // Reset form
            this.reset();
            
            // In a real application, you would send this to a server
            console.log('Viewing scheduled:', data);
        });
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Property detail page initialization
function initializePropertyDetailPage() {
    // Check for property ID in URL or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');
    
    let selectedProperty = {};
    
    if (propertyId) {
        // Find property by ID
        selectedProperty = properties.find(p => p.id === propertyId) || {};
        // Store in localStorage for gallery functionality
        localStorage.setItem('selectedProperty', JSON.stringify(selectedProperty));
    } else {
        // Load from localStorage
        selectedProperty = JSON.parse(localStorage.getItem('selectedProperty') || '{}');
    }
    
    if (selectedProperty.id) {
        // Update page title
        document.title = `${selectedProperty.title} - VEMS House Renting Company`;
        
        // Update property information
        updatePropertyDetails(selectedProperty);
        
        // Initialize gallery after updating details
        setTimeout(() => setupPropertyGallery(), 100);
    }
}

// Update property details on detail page
function updatePropertyDetails(property) {
    const elements = {
        propertyName: property.title,
        propertyTitle: property.title,
        propertyLocation: locationNames[property.location] || property.location,
        propertyPrice: `KES ${property.price.toLocaleString()}`,
        propertyBedrooms: `${property.bedrooms} Bedroom${property.bedrooms > 1 ? 's' : ''}`,
        propertyBathrooms: `${property.bathrooms} Bathroom${property.bathrooms > 1 ? 's' : ''}`,
        propertySize: `${property.size} sq ft`,
        propertyType: property.type.charAt(0).toUpperCase() + property.type.slice(1),
        propertyDescription: property.description,
        propertyId: property.id,
        listedDate: new Date(property.listedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        furnishing: property.furnished.charAt(0).toUpperCase() + property.furnished.slice(1),
        parking: property.type === 'house' ? '2 Spaces' : '1 Space'
    };
    
    // Update DOM elements
    Object.keys(elements).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.textContent = elements[key];
        }
    });
    
    // Update amenities
    const amenitiesGrid = document.getElementById('amenitiesGrid');
    if (amenitiesGrid && property.amenities) {
        amenitiesGrid.innerHTML = property.amenities.map(amenity => `
            <div class="amenity">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                ${amenity}
            </div>
        `).join('');
    }
}

// Check if we're on the property detail page
if (window.location.pathname.includes('property-detail.html')) {
    document.addEventListener('DOMContentLoaded', initializePropertyDetailPage);
}

// Save property functionality
function setupSaveProperty() {
    const saveBtn = document.getElementById('saveProperty');
    
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const selectedProperty = JSON.parse(localStorage.getItem('selectedProperty') || '{}');
            
            // Get saved properties from localStorage
            let savedProperties = JSON.parse(localStorage.getItem('savedProperties') || '[]');
            
            // Check if already saved
            if (savedProperties.includes(selectedProperty.id)) {
                showNotification('Property already saved!', 'info');
                return;
            }
            
            // Save property
            savedProperties.push(selectedProperty.id);
            localStorage.setItem('savedProperties', JSON.stringify(savedProperties));
            
            // Update button text
            this.textContent = 'Saved';
            this.classList.add('btn-success');
            
            showNotification('Property saved successfully!', 'success');
        });
    }
}

// Initialize save property button
document.addEventListener('DOMContentLoaded', setupSaveProperty);

// Search URL parameters handling
function handleSearchURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchCriteria = Object.fromEntries(urlParams);
    
    if (Object.keys(searchCriteria).length > 0) {
        // Apply search criteria
        filterAndDisplayProperties(searchCriteria);
        
        // Update form fields
        const advancedSearchForm = document.getElementById('advancedSearchForm');
        if (advancedSearchForm) {
            Object.keys(searchCriteria).forEach(key => {
                const field = advancedSearchForm.elements[key];
                if (field) {
                    field.value = searchCriteria[key];
                }
            });
        }
    }
}

// Handle search URL on page load
if (window.location.pathname.includes('properties.html')) {
    document.addEventListener('DOMContentLoaded', handleSearchURL);
}

// Print functionality
function setupPrint() {
    const printBtn = document.querySelector('[data-action="print"]');
    
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }
}

// Initialize print functionality
document.addEventListener('DOMContentLoaded', setupPrint);

// Smooth scroll for anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize smooth scroll
document.addEventListener('DOMContentLoaded', setupSmoothScroll);

// Loading states
function setupLoadingStates() {
    const buttons = document.querySelectorAll('.btn[type="submit"]');
    
    buttons.forEach(button => {
        const form = button.closest('form');
        
        if (form) {
            form.addEventListener('submit', function() {
                button.disabled = true;
                button.innerHTML = '<span class="spinner"></span> Processing...';
                
                // Reset after 3 seconds (in case of errors)
                setTimeout(() => {
                    button.disabled = false;
                    button.innerHTML = button.getAttribute('data-original-text') || 'Submit';
                }, 3000);
            });
            
            // Store original text
            button.setAttribute('data-original-text', button.innerHTML);
        }
    });
}

// Initialize loading states
document.addEventListener('DOMContentLoaded', setupLoadingStates);

// Form validation
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                
                // Show validation errors
                const invalidFields = form.querySelectorAll(':invalid');
                invalidFields.forEach(field => {
                    field.classList.add('error');
                    
                    // Remove error class on input
                    field.addEventListener('input', function() {
                        this.classList.remove('error');
                    });
                });
                
                // Show notification
                showNotification('Please fill in all required fields correctly.', 'error');
            }
        });
    });
}

// Initialize form validation
document.addEventListener('DOMContentLoaded', setupFormValidation);

// Mobile menu active state
function setupMobileMenuActiveState() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

// Initialize mobile menu active state
document.addEventListener('DOMContentLoaded', setupMobileMenuActiveState);

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In production, you might want to send this to an error tracking service
});

// Performance monitoring
function measurePerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        });
    }
}

// Initialize performance monitoring
measurePerformance();

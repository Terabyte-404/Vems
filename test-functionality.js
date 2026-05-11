// Simple functionality test for VEMS website
(function() {
    console.log('=== VEMS Website Functionality Test ===');
    
    // Test 1: Check if properties data is loaded
    console.log('Test 1: Properties Data');
    if (typeof properties !== 'undefined' && properties.length > 0) {
        console.log('✅ Properties loaded:', properties.length, 'properties');
        console.log('✅ Sample property:', properties[0].title);
    } else {
        console.error('❌ Properties data not loaded');
    }
    
    // Test 2: Check if key functions exist
    console.log('\nTest 2: Key Functions');
    const functions = [
        'showNotification', 'createPropertyCard', 'displayAllProperties', 
        'filterAndDisplayProperties', 'setupNavigation', 'setupPropertySearch'
    ];
    
    functions.forEach(func => {
        if (typeof window[func] !== 'undefined') {
            console.log('✅ Function exists:', func);
        } else {
            console.error('❌ Function missing:', func);
        }
    });
    
    // Test 3: Check DOM elements
    console.log('\nTest 3: DOM Elements');
    const elements = [
        { name: 'Navigation', selector: '.nav' },
        { name: 'Featured Properties', selector: '#featuredProperties' },
        { name: 'Search Form', selector: '#quickSearchForm' }
    ];
    
    elements.forEach(elem => {
        const el = document.querySelector(elem.selector);
        if (el) {
            console.log('✅ Element found:', elem.name);
        } else {
            console.log('⚠️ Element not found:', elem.name, '(may not be on this page)');
        }
    });
    
    // Test 4: Test property card creation
    console.log('\nTest 4: Property Card Creation');
    if (typeof properties !== 'undefined' && properties.length > 0) {
        try {
            const card = createPropertyCard(properties[0]);
            if (card && card.includes('property-card')) {
                console.log('✅ Property card created successfully');
            } else {
                console.error('❌ Property card creation failed');
            }
        } catch (error) {
            console.error('❌ Property card creation error:', error);
        }
    }
    
    // Test 5: Test notification system
    console.log('\nTest 5: Notification System');
    try {
        showNotification('Test notification - functionality working!', 'success');
        console.log('✅ Notification system working');
    } catch (error) {
        console.error('❌ Notification system error:', error);
    }
    
    console.log('\n=== Test Complete ===');
    
    // Auto-remove test results after 10 seconds
    setTimeout(() => {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notif => {
            if (notif.textContent.includes('Test notification')) {
                notif.remove();
            }
        });
    }, 10000);
})();

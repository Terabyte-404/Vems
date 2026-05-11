// Quick debug test for VEMS website
console.log('=== QUICK DEBUG TEST ===');

// Test 1: Check if we're on the right page
console.log('Current page:', window.location.pathname);

// Test 2: Check if CSS is loaded
const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
console.log('Stylesheets found:', stylesheets.length);

// Test 3: Check if JavaScript is loaded
console.log('JavaScript loaded: ✓');

// Test 4: Check key elements
const nav = document.querySelector('.nav');
const hero = document.querySelector('.hero');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

console.log('Navigation found:', !!nav);
console.log('Hero section found:', !!hero);
console.log('Nav toggle found:', !!navToggle);
console.log('Nav menu found:', !!navMenu);

// Test 5: Check if properties data exists
if (typeof properties !== 'undefined') {
    console.log('Properties loaded:', properties.length);
} else {
    console.error('Properties not loaded');
}

// Test 6: Test mobile menu
if (navToggle && navMenu) {
    console.log('Testing mobile menu...');
    navToggle.click();
    setTimeout(() => {
        const isActive = navMenu.classList.contains('active');
        console.log('Mobile menu works:', isActive);
        if (isActive) {
            navToggle.click(); // Close it
        }
    }, 500);
}

// Test 7: Test notification system
if (typeof showNotification !== 'undefined') {
    console.log('Testing notification system...');
    showNotification('Debug test - Website is working!', 'success');
} else {
    console.error('Notification system not working');
}

console.log('=== DEBUG TEST COMPLETE ===');

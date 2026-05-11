# VEMS House Renting Company Website

A modern, professional website for VEMS house renting company in Nakuru, Kenya.

## Features

### 🏠 Property Management
- **Property Listings**: Browse available rental properties in Nakuru
- **Advanced Search**: Filter by location, price, bedrooms, property type
- **Property Details**: View detailed information with image galleries
- **Featured Properties**: Highlighted premium listings

### 👥 User Services
- **For Tenants**: Search, view, and inquire about properties
- **For Property Owners**: List properties and management services
- **Contact Forms**: Multiple contact options and inquiry forms
- **Viewing Scheduler**: Schedule property viewings online

### 🎨 Design Features
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Clean, professional interface
- **Smooth Animations**: Interactive elements and transitions
- **Accessibility**: Semantic HTML and ARIA labels

### 📱 Pages Included
1. **Homepage** (`index.html`) - Hero section, featured properties, company overview
2. **Properties** (`properties.html`) - All listings with search and filters
3. **Property Details** (`property-detail.html`) - Individual property information
4. **Services** (`services.html`) - Services for tenants and property owners
5. **About** (`about.html`) - Company story, team, testimonials
6. **Contact** (`contact.html`) - Contact forms, office information, FAQ

## 🚀 Getting Started

### Opening the Website
Simply open `index.html` in your web browser to view the website.

### Using a Local Server (Recommended)
For the best experience, use a local web server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server -p 8000

# Then visit http://localhost:8000
```

## 📊 Sample Data

The website includes **12 sample properties** for the Nakuru area:

### Locations
- Milimani
- Free Area  
- London
- Kabarak
- Section 58
- Rhoda
- Flamingo

### Property Types
- Houses (1-5 bedrooms)
- Apartments
- Studios
- Bungalows

### Price Range
- KES 12,000 - 65,000 per month

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Interactive functionality
- **Google Fonts** - Inter font family
- **No external dependencies** - Pure vanilla implementation

## ✨ Interactive Features

### Search & Filtering
- Quick search from homepage
- Advanced search with multiple filters
- Sort by price, bedrooms, newest
- Real-time result updates

### Property Gallery
- Image carousel on detail pages
- Thumbnail navigation
- Previous/next buttons
- Smooth transitions

### Forms & Interaction
- Contact form validation
- Newsletter subscription
- Property viewing scheduler
- FAQ accordion
- Mobile-responsive navigation

### User Experience
- Loading states and spinners
- Success/error notifications
- Smooth scrolling
- Hover effects and animations
- Mobile menu toggle

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop computers
- Tablets (iPad, etc.)
- Mobile phones
- Various screen sizes

## 🎯 Business Features

### For Tenants
- Easy property search
- Detailed property information
- Contact agents
- Schedule viewings
- Save favorite properties

### For Property Owners
- Property listing showcase
- Management services information
- Contact forms
- Professional presentation

### Company Features
- Professional branding
- Team showcase
- Client testimonials
- Company statistics
- Multiple contact methods

## 🔧 Customization

### Adding New Properties
Edit `script.js` and add to the `properties` array:

```javascript
{
    id: 'VEMS-013',
    title: 'Your Property Title',
    type: 'house',
    location: 'milimani',
    price: 30000,
    bedrooms: 3,
    bathrooms: 2,
    size: 1200,
    furnished: 'semi-furnished',
    description: 'Property description...',
    images: ['image1.jpg', 'image2.jpg'],
    amenities: ['Amenity 1', 'Amenity 2'],
    featured: false,
    available: true,
    listedDate: '2024-01-30'
}
```

### Changing Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --accent-color: #f59e0b;
    /* etc */
}
```

### Adding New Pages
1. Create new HTML file following the existing structure
2. Add navigation link to all pages
3. Include the same CSS and JavaScript files
4. Follow the semantic HTML patterns

## 📞 Contact Information

The website includes placeholder contact information:
- **Phone**: +254 712 345 678
- **Email**: info@vems.co.ke
- **Address**: VEMS House, Moi Avenue, Nakuru Town

Update these in the HTML files to use real contact information.

## 🌐 Deployment

The website is ready for deployment on:
- Static hosting services (Netlify, Vercel, GitHub Pages)
- Shared hosting
- VPS hosting
- CDN services

Simply upload all files to your web server and the site will work immediately.

## 📈 SEO Features

- Semantic HTML structure
- Meta tags and descriptions
- Proper heading hierarchy
- Image alt attributes
- SEO-friendly URLs
- Fast loading performance

## 🔒 Security

- Form validation
- XSS protection
- Secure form handling
- No external dependencies
- Clean code structure

## 📊 Analytics

Ready for Google Analytics or other tracking services. Add tracking scripts to the HTML head section.

---

**VEMS House Renting Company** - Your trusted partner for quality rental properties in Nakuru, Kenya.

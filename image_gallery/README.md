# Modern Image Gallery

A responsive image gallery with advanced features built using HTML, CSS, and JavaScript.

## Features

### 🖼️ Gallery Layout
- Responsive grid layout that adapts to different screen sizes
- Hover effects with smooth transitions
- Animated entrance for gallery items

### 🎨 Visual Effects
- Hover animations (scale, shadow, transform)
- Smooth transitions and animations
- Gradient backgrounds and modern styling

### 🔍 Navigation & Interaction
- Next/previous navigation buttons in lightbox
- Keyboard navigation (arrow keys, ESC)
- Touch swipe support for mobile devices
- Image counter in lightbox

### 🏷️ Category Filtering
- Filter images by category (Nature, City, Portrait, Abstract)
- Smooth filtering animations

### 📱 Responsive Design
- Mobile-first approach
- Tablet and desktop optimized layouts
- Touch-friendly controls

### ✨ Bonus Features
- Image filters (grayscale, sepia, blur, brightness, contrast)
- Lightbox modal with navigation
- Accessible design with keyboard support
- Print-friendly styles

## File Structure

```
image_gallery/
├── index.html          # Main HTML structure
├── css/
│   ├── styles.css      # Main styles and gallery layout
│   └── responsive.css  # Responsive design and media queries
├── js/
│   ├── gallery.js      # Gallery filtering and interaction
│   └── lightbox.js     # Lightbox functionality
└── images/
    ├── thumbnails/     # Small thumbnail images
    └── originals/      # Full-size images
```

## Usage

1. Place your thumbnail images in the `images/thumbnails/` folder
2. Place your original-sized images in the `images/originals/` folder
3. Update the image paths in `index.html` to match your images
4. Open `index.html` in a web browser

## Customization

### Adding New Categories
1. Add a new filter button in `index.html` with `data-category="your-category"`
2. Add `data-category="your-category"` attribute to image cards
3. Update the JavaScript if needed to handle the new category

### Adding New Filters
1. Add a new filter button in the lightbox section of `index.html`
2. Add the corresponding CSS filter class in `css/styles.css`
3. The JavaScript will automatically handle the new filter

## Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers with touch support

## Dependencies

No external dependencies - pure vanilla HTML, CSS, and JavaScript.
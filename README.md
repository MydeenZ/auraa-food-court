# AURAA FOOD COURT - Premium Landing Page

A modern, high-performance React landing page for AURAA Food Court with stunning animations and lead generation capabilities.

## 🚀 Features

- **Premium Animations**: GSAP + Framer Motion for smooth, professional animations
- **Mobile-First Design**: Fully responsive across all devices
- **Lead Generation**: WhatsApp integration for instant inquiries
- **Performance Optimized**: Lazy loading, optimized animations
- **TypeScript**: Type-safe code for better development experience
- **Tailwind CSS**: Utility-first styling with custom theme

## 🎨 Design Highlights

- Hero section with parallax background and text reveal animations
- Scroll-triggered animations for each section
- Animated facility cards with hover effects
- Image gallery with zoom effects
- Interactive lead form with WhatsApp redirect
- Sticky CTA button with pulse animation
- Premium color scheme (Deep Black, Warm Orange, Gold)

## 📦 Installation

1. Navigate to the project directory:
```bash
cd auraa-food-court
```

2. Install dependencies:
```bash
npm install
```

## 🛠️ Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
auraa-food-court/
├── src/
│   ├── components/
│   │   ├── Hero.tsx           # Hero section with GSAP animations
│   │   ├── Opportunity.tsx    # Why choose AURAA section
│   │   ├── ShopDetails.tsx    # Shop specifications
│   │   ├── Facilities.tsx     # Animated facility cards
│   │   ├── Gallery.tsx        # Image gallery with hover effects
│   │   ├── LeadForm.tsx       # Lead form with WhatsApp integration
│   │   └── StickyCTA.tsx      # Sticky call-to-action button
│   ├── assets/
│   │   └── food-court.jpg     # Main image
│   ├── styles/
│   │   └── index.css          # Global styles and Tailwind imports
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   └── vite-env.d.ts          # TypeScript declarations
├── public/                     # Static assets
├── index.html                  # HTML template
├── tailwind.config.js          # Tailwind configuration
├── vite.config.ts              # Vite configuration
└── package.json                # Dependencies and scripts
```

## 🎯 Key Sections

1. **Hero**: Eye-catching hero with animated text and stats
2. **Opportunity**: Highlights location benefits and foot traffic
3. **Shop Details**: Specifications and ideal business types
4. **Facilities**: Premium amenities with animated cards
5. **Gallery**: Visual tour of the food court
6. **Lead Form**: Contact form with WhatsApp integration

## 📱 WhatsApp Integration

The lead form automatically redirects to WhatsApp with pre-filled message containing:
- Customer name
- Phone number
- Email
- Business type
- Additional message

Phone: +91 86809 76982

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: '#0F0F0F',    // Deep Black
  accent: '#FF7A00',     // Warm Orange
  gold: '#D4AF37',       // Gold
  background: '#F8F8F8', // Off White
}
```

### Images
Replace images in `src/assets/` folder with your own images.

### Content
Update text content directly in component files.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Other Platforms
Build the project and deploy the `dist` folder to any static hosting service.

## 📊 Performance

- Lazy loading for images
- Optimized animations (GPU-accelerated)
- Code splitting
- Minified production build
- Mobile-optimized animations

## 🔧 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Scroll animations
- **GSAP** - Advanced animations

## 📝 License

© 2026 AURAA FOOD COURT. All rights reserved.

## 🤝 Support

For support, contact:
- Phone: +91 86809 76982
- WhatsApp: https://wa.me/918680976982

---

Built with ❤️ for AURAA FOOD COURT

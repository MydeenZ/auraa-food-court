# 🚀 Quick Start Guide - AURAA FOOD COURT

## Get Started in 3 Steps!

### Step 1: Navigate to Project
```bash
cd auraa-food-court
```

### Step 2: Install Dependencies (Already Done!)
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

**That's it!** Open your browser to `http://localhost:5173` 🎉

---

## 📝 What You Get

✅ **Premium Landing Page** with Apple/Tesla-level design
✅ **High-Quality Animations** (GSAP + Framer Motion)
✅ **Mobile-First Responsive** design
✅ **WhatsApp Integration** for instant leads
✅ **7 Sections:**
   1. Hero with animated stats
   2. Opportunity highlights
   3. Shop details
   4. Facilities showcase
   5. Image gallery
   6. Lead form
   7. Sticky CTA button

---

## 🎨 Customization

### Change Colors
Edit [`tailwind.config.js`](tailwind.config.js):
```javascript
colors: {
  primary: '#0F0F0F',    // Your primary color
  accent: '#FF7A00',     // Your accent color
  gold: '#D4AF37',       // Your highlight color
  background: '#F8F8F8', // Background color
}
```

### Replace Images
1. Add your images to `src/assets/`
2. Update imports in components
3. Current main image: `src/assets/food-court.jpg`

### Update Content
Edit component files in `src/components/`:
- [`Hero.tsx`](src/components/Hero.tsx) - Hero section
- [`Opportunity.tsx`](src/components/Opportunity.tsx) - Benefits
- [`ShopDetails.tsx`](src/components/ShopDetails.tsx) - Shop info
- [`Facilities.tsx`](src/components/Facilities.tsx) - Amenities
- [`Gallery.tsx`](src/components/Gallery.tsx) - Images
- [`LeadForm.tsx`](src/components/LeadForm.tsx) - Contact form

### Change WhatsApp Number
In [`LeadForm.tsx`](src/components/LeadForm.tsx), line 42:
```typescript
const whatsappUrl = `https://wa.me/918680976982?text=${encodeURIComponent(message)}`;
```
Replace `918680976982` with your number.

---

## 🚀 Deploy to Production

### Fastest Way (Vercel):
```bash
npm install -g vercel
vercel
```

### Build for Any Platform:
```bash
npm run build
```
Upload the `dist/` folder to your hosting.

See [`DEPLOYMENT.md`](DEPLOYMENT.md) for detailed deployment options.

---

## 📱 Test on Mobile

1. Start dev server: `npm run dev`
2. Find your local IP: `ifconfig` (Mac/Linux) or `ipconfig` (Windows)
3. Open on mobile: `http://YOUR_IP:5173`

---

## 🎯 Key Features

### Animations
- **Hero**: GSAP parallax background + text reveal
- **Scroll**: Framer Motion fade-up animations
- **Cards**: Hover scale + shadow effects
- **Gallery**: Image zoom on hover
- **Form**: Input focus animations
- **CTA**: Pulse animation every 2 seconds

### Mobile Optimized
- Touch-friendly buttons
- Optimized animations for mobile
- Responsive images
- Mobile-first design

### Performance
- Lazy loading images
- Code splitting
- Minified production build
- GPU-accelerated animations

---

## 📞 Need Help?

**Contact:**
- Phone: +91 86809 76982
- WhatsApp: https://wa.me/918680976982

**Documentation:**
- [`README.md`](README.md) - Full documentation
- [`DEPLOYMENT.md`](DEPLOYMENT.md) - Deployment guide

---

## ✅ Pre-Launch Checklist

Before going live:

- [ ] Replace placeholder images with actual photos
- [ ] Update all text content
- [ ] Test WhatsApp integration
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Check page load speed
- [ ] Verify all links work
- [ ] Test form submission

---

## 🎉 You're Ready!

Your premium landing page is ready to convert visitors into leads!

**Next Steps:**
1. Customize content and images
2. Test thoroughly
3. Deploy to production
4. Share your URL
5. Start getting leads! 🚀

---

**Built with ❤️ for AURAA FOOD COURT**

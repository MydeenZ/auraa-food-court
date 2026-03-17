# Deployment Guide - AURAA FOOD COURT Landing Page

## 🚀 Quick Start

### Local Development

1. **Navigate to project directory:**
```bash
cd auraa-food-court
```

2. **Install dependencies (if not already done):**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Open in browser:**
Visit `http://localhost:5173`

---

## 📦 Production Build

### Build the project:
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview production build locally:
```bash
npm run preview
```

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Free tier available
- Perfect for React/Vite projects

**Steps:**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
cd auraa-food-court
vercel
```

3. **Follow prompts:**
- Login to Vercel
- Confirm project settings
- Deploy!

4. **For production deployment:**
```bash
vercel --prod
```

**Or use Vercel Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Vercel auto-detects Vite
4. Click "Deploy"

---

### Option 2: Netlify

**Steps:**

1. **Build the project:**
```bash
npm run build
```

2. **Deploy via Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy
```

3. **Or use Netlify Dashboard:**
- Go to [netlify.com](https://netlify.com)
- Drag and drop the `dist` folder
- Done!

**Build Settings (if using Git):**
- Build command: `npm run build`
- Publish directory: `dist`

---

### Option 3: GitHub Pages

1. **Install gh-pages:**
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json:**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/auraa-food-court"
}
```

3. **Deploy:**
```bash
npm run deploy
```

---

### Option 4: Firebase Hosting

1. **Install Firebase CLI:**
```bash
npm install -g firebase-tools
```

2. **Login:**
```bash
firebase login
```

3. **Initialize:**
```bash
firebase init hosting
```

4. **Configure:**
- Public directory: `dist`
- Single-page app: Yes
- Automatic builds: No

5. **Build and deploy:**
```bash
npm run build
firebase deploy
```

---

### Option 5: AWS S3 + CloudFront

1. **Build the project:**
```bash
npm run build
```

2. **Create S3 bucket:**
- Enable static website hosting
- Upload `dist` folder contents

3. **Configure CloudFront:**
- Create distribution
- Point to S3 bucket
- Enable HTTPS

---

## 🔧 Environment Variables

If you need to add environment variables:

1. **Create `.env` file:**
```env
VITE_WHATSAPP_NUMBER=918680976982
VITE_API_URL=your-api-url
```

2. **Access in code:**
```typescript
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
```

3. **Add to deployment platform:**
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Build & Deploy → Environment

---

## 📱 Custom Domain Setup

### Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS

---

## ✅ Pre-Deployment Checklist

- [ ] Test all animations on mobile devices
- [ ] Verify WhatsApp integration works
- [ ] Check all images load correctly
- [ ] Test form submission
- [ ] Verify responsive design on different screen sizes
- [ ] Check page load speed (use Lighthouse)
- [ ] Test on different browsers (Chrome, Safari, Firefox)
- [ ] Verify all links work
- [ ] Check SEO meta tags
- [ ] Test sticky CTA button behavior

---

## 🎯 Performance Optimization

Already implemented:
- ✅ Lazy loading for images
- ✅ Code splitting
- ✅ Minified production build
- ✅ Optimized animations
- ✅ Mobile-first responsive design

Additional optimizations:
- Consider using WebP format for images
- Enable Gzip/Brotli compression on server
- Use CDN for static assets
- Implement service worker for offline support

---

## 📊 Analytics Setup (Optional)

### Google Analytics:

1. **Add to `index.html`:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🐛 Troubleshooting

### Build fails:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Images not loading:
- Check image paths are correct
- Ensure images are in `src/assets/` folder
- Verify image imports in components

### Animations not working:
- Check browser compatibility
- Verify GSAP and Framer Motion are installed
- Test on different devices

---

## 📞 Support

For deployment issues:
- Phone: +91 86809 76982
- WhatsApp: https://wa.me/918680976982

---

## 🎉 Post-Deployment

After successful deployment:

1. **Test the live site:**
   - Check all functionality
   - Test on mobile devices
   - Verify WhatsApp integration

2. **Share the URL:**
   - Add to business cards
   - Share on social media
   - Update Google My Business

3. **Monitor performance:**
   - Use Google Analytics
   - Check page speed regularly
   - Monitor conversion rates

---

**Recommended: Vercel for fastest deployment!**

```bash
cd auraa-food-court
npm install -g vercel
vercel
```

Done! 🚀

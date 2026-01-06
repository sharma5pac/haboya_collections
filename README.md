# Haboya Collections

Modern e-commerce and editorial website for Haboya Collections - showcasing handcrafted crochet fashion for Black women and men.

## 🎨 Brand Overview

**Haboya Collections** celebrates contemporary crochet fashion with a warm, inclusive, and fashion-forward aesthetic. The site blends editorial storytelling with full e-commerce functionality, featuring motion-rich hero experiences, responsive design, and accessibility best practices.

### Brand Voice
- Contemporary, confident, inclusive
- Editorial meets streetwear
- Warm color palette with tactile textures

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **E-commerce API**: WooCommerce REST API
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── Cart.tsx
│   ├── MobileMenu.tsx
│   └── ProductCard.tsx
├── pages/              # Page components
│   ├── HomePage.tsx
│   ├── ShopPage.tsx
│   ├── ProductPage.tsx
│   ├── LookbookPage.tsx
│   ├── AboutPage.tsx
│   ├── HowItsMatePage.tsx
│   ├── BlogPage.tsx
│   ├── CartPage.tsx
│   ├── CheckoutPage.tsx
│   └── NotFoundPage.tsx
├── services/           # API services
│   └── woocommerce.ts  # WooCommerce API integration
├── store/              # State management
│   └── index.ts        # Zustand stores (cart, UI)
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   └── helpers.ts
├── styles/             # Global styles
│   └── index.css       # Tailwind + custom CSS
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm installed

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "c:\Users\pc\haboya collections"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure WooCommerce API**
   
   Create a `.env.local` file in the project root:
   ```
   REACT_APP_WC_API_URL=https://your-woocommerce-site.com/wp-json/wc/v3
   REACT_APP_WC_CONSUMER_KEY=your_consumer_key
   REACT_APP_WC_CONSUMER_SECRET=your_consumer_secret
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
npm run preview
```

## 📄 Core Pages

### Homepage
- Full-bleed motion wallpaper hero section
- Brand headline and tagline
- Primary CTA (Shop Now) and secondary CTA (Lookbook)
- Featured collections section
- Email subscription form

### Shop
- Product grid with responsive layout
- Filters: category, price range, sort options
- Product cards with images, prices, ratings, and quick add
- Lazy-loaded images for performance

### Product Page
- High-res product images gallery
- Product variants and size options
- Stock status indicator
- Customer reviews section
- Related products
- Social sharing buttons
- Add to cart functionality

### Lookbook
- Curated collection gallery
- Filterable by collection, season, or style
- High-res photos and short video clips
- Direct link to shop items

### About
- Brand story and mission
- Maker profiles
- Sustainability practices
- Model credits

### How It's Made
- Materials and sourcing information
- Production process overview
- Care instructions
- Ethical sourcing statement

### Blog
- Editorial content (styling tips, interviews, behind-the-scenes)
- Filter by category
- Featured blog posts

### Cart & Checkout
- Persistent cart (saved in localStorage)
- One-page checkout flow with progress indicator
- Shipping and billing information forms
- Payment method selection
- Order summary

## 🎨 Design System

### Colors
```css
Primary: #ff7a3d (main brand color)
Warm: #faf5f0 (cream), #e8d9c8 (sand), #a63818 (rust), #d4a574 (gold)
Neutral: Various shades from #fafaf9 (50) to #1c1917 (900)
```

### Typography
- **Display**: Playfair Display (headings, bold)
- **Body**: Inter (readable, accessible)
- Line height: 1.5x for body, 1.25x+ for headings

### Spacing Scale
- xs: 0.5rem, sm: 1rem, md: 1.5rem, lg: 2rem, xl: 2.5rem, 2xl: 3rem, 3xl: 4rem, 4xl: 5rem, 5xl: 6rem

## ⚙️ WooCommerce Integration

The site integrates with WooCommerce via REST API. Key services:

- **Products**: Get all products, filter by category, search
- **Categories**: Get product categories
- **Orders**: Create orders, retrieve order details
- **Reviews**: Get product reviews, create new reviews
- **Customers**: Create customer accounts, retrieve customer data
- **Coupons**: Validate coupon codes

See `src/services/woocommerce.ts` for all API endpoints.

## 🔒 Security & Performance

### Implemented
- ✅ HTTPS ready (SSL certificate required in production)
- ✅ Lazy loading for images
- ✅ Code splitting with Vite
- ✅ Responsive image formats (WebP with fallbacks)
- ✅ Preconnect to critical CDNs
- ✅ Environment variables for API credentials

### To Implement
- PCI compliance for payment processing (use Stripe/PayPal)
- Content Security Policy headers
- Rate limiting on API endpoints
- Input validation and sanitization

## ♿ Accessibility

- ✅ Semantic HTML throughout
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Alt text templates for all images
- ✅ High contrast color palette
- ✅ Readable font sizes (minimum 16px on mobile)
- ✅ Focus states on buttons and links

## 📊 SEO

- ✅ Meta tags in HTML head
- ✅ Open Graph support for social sharing
- ✅ Product structured data (JSON-LD ready)
- ✅ Responsive mobile-first design
- ✅ Fast page load times
- ✅ Accessible URLs with semantic naming

### To Add
- Sitemap.xml generation
- robots.txt
- Canonical tags per page
- Structured product data JSON-LD

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl)

All components use mobile-first design approach.

## 📦 Environment Variables

Create a `.env.local` file:

```
REACT_APP_WC_API_URL=https://your-site.com/wp-json/wc/v3
REACT_APP_WC_CONSUMER_KEY=your_key_here
REACT_APP_WC_CONSUMER_SECRET=your_secret_here
REACT_APP_GA_ID=your_google_analytics_id
```

## 🧪 Component Testing

Run linter:
```bash
npm run lint
npm run type-check
```

## 📋 Content Checklist for Launch

- [ ] All product images optimized and uploaded
- [ ] Product descriptions complete with materials and care info
- [ ] Model release forms signed and archived
- [ ] About page content finalized
- [ ] Blog posts drafted (first 12 posts)
- [ ] FAQs and support content created
- [ ] Privacy policy written and linked
- [ ] Terms of service finalized
- [ ] Email subscription flow tested
- [ ] Analytics tracking implemented
- [ ] Social media links configured
- [ ] Live chat integration (optional)

## 🎯 Performance Targets

- **Lighthouse Performance**: > 90
- **Lighthouse Accessibility**: 100
- **Page Load Time**: < 3s (on 4G)
- **Core Web Vitals**: All green
- **Mobile Usability**: Pass all checks

## 📈 Analytics & Tracking

- Google Analytics (add to HTML head)
- Meta Pixel for retargeting
- Email capture and automation (e.g., Klaviyo)
- Product view tracking
- Cart abandonment tracking

## 🚢 Deployment

### Recommended Platforms
- **Vercel** (optimized for Vite/React)
- **Netlify**
- **AWS Amplify**
- **Cloudflare Pages**

### Pre-deployment Checklist
- [ ] Build passes without errors: `npm run build`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Linting passes: `npm run lint`
- [ ] Environment variables set in deployment platform
- [ ] WooCommerce API credentials configured
- [ ] SSL certificate installed
- [ ] CDN configured for image delivery

## 📞 Support & Help

For WooCommerce integration questions, see:
- [WooCommerce REST API Docs](https://woocommerce.com/document/woocommerce-rest-api/)
- [React Router Docs](https://reactrouter.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/)

## 📄 License

This project is proprietary to Haboya Collections.

---

**Last Updated**: December 26, 2025
**Status**: Ready for development and customization

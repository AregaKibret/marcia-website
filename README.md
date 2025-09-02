# Marcia Surgical Center Website

A modern, responsive website for Marcia Surgical Center - Ethiopia's premier destination for plastic, reconstructive, orthopedic, and neurosurgical procedures.

## 🏥 About

Marcia Surgical Center specializes in:
- Plastic & Reconstructive Surgery
- Orthopedic Surgery  
- Neurosurgery
- Hair Transplant Procedures
- Cosmetic Surgery

## 🚀 Features

- **Responsive Design**: Optimized for all devices and screen sizes
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Service Showcase**: Comprehensive overview of medical services
- **Team Profiles**: Meet our expert surgeons and medical staff
- **Patient Gallery**: Before/after case studies and results
- **Patient Testimonials**: Real reviews from satisfied patients
- **Contact Forms**: Web3Forms integration for consultation bookings
- **Multi-language Support**: English and Amharic content
- **SEO Optimized**: Comprehensive meta tags, structured data, and sitemap
- **Google Maps Integration**: Interactive map showing clinic location
- **Social Media Ready**: Open Graph and Twitter Card meta tags

## 🛠 Technologies

This project is built with modern web technologies:

- **React 18** - Frontend framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern component library
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **Web3Forms** - Contact form backend

## 🏁 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd marcia-surgical-center
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   # Update Web3Forms API key in:
   # - src/components/ConsultationForm.tsx
   # - src/components/ContactNew.tsx
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Navigation.tsx  # Main navigation
│   ├── HeroSection.tsx # Homepage hero
│   ├── AboutSection.tsx
│   ├── ServicesSection.tsx
│   ├── GallerySection.tsx
│   ├── TeamSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── ConsultationForm.tsx
│   ├── ContactNew.tsx
│   └── Footer.tsx
├── pages/              # Page components
│   ├── Index.tsx       # Homepage
│   ├── Services.tsx    # Services page
│   ├── Gallery.tsx     # Gallery page
│   ├── Team.tsx        # Team page
│   ├── Testimonials.tsx
│   ├── ContactNew.tsx  # Contact page
│   └── NotFound.tsx
├── assets/             # Images and media
│   ├── gallery/        # Before/after images
│   └── team/          # Team member photos
├── hooks/              # Custom React hooks
├── lib/               # Utility functions
└── styles/            # Global styles
```

## 🎨 Customization

### Colors & Branding
Update the theme colors in `tailwind.config.ts`:

```typescript
colors: {
  primary: "hsl(var(--primary))",
  luxury: "hsl(var(--luxury))",
  // ... other colors
}
```

### Contact Forms
Update the Web3Forms API key in:
- `src/components/ConsultationForm.tsx`
- `src/components/ContactNew.tsx`

Replace `'1d7193c6-2da6-454b-a94c-c01f0fe83b1d'` with your actual API key.

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

### Deploy Options

1. **Netlify**
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`

2. **Vercel**
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings

3. **Traditional Hosting**
   - Upload `dist/` folder contents to your web server
   - Configure server for SPA routing

### Environment Variables

For production deployment, set up:
- Web3Forms API key
- Any analytics tracking IDs
- Domain-specific configurations

## 📞 Contact Form Setup

The website uses Web3Forms for contact form submissions:

1. Get a free API key from [Web3Forms](https://web3forms.com)
2. Replace the placeholder key in the form components
3. Test form submissions
4. Check email delivery and spam folders

## 🔧 Maintenance

### Adding New Services
1. Update `src/components/ServicesSection.tsx`
2. Add service details to `src/pages/Services.tsx`
3. Update navigation if needed

### Adding Team Members
1. Add photos to `src/assets/team/`
2. Update team data in `src/components/TeamSection.tsx`
3. Create individual team member pages if needed

### Updating Gallery
1. Add images to `src/assets/gallery/`
2. Update gallery data in `src/components/GallerySection.tsx`
3. Optimize images for web performance

### SEO Maintenance
1. Update `public/sitemap.xml` when adding new pages
2. Monitor page loading speeds and Core Web Vitals
3. Update meta descriptions for seasonal content
4. Keep structured data (JSON-LD) current with business changes
5. Monitor Google Search Console for indexing issues

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary software for Marcia Surgical Center.

---

**Marcia Surgical Center** - Excellence in Surgery, Compassion in Care
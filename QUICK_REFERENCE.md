# Quick Reference Guide

Fast lookup for common tasks and locations.

## 🎯 Where to Find Things

| What | File | Line (approx) |
|------|------|---------------|
| **Your Name** | `components/Hero.tsx` | 23 |
| **Tagline** | `components/Hero.tsx` | 36-40 |
| **Portrait Image** | `components/Hero.tsx` | 61-75 |
| **Company 1 Info** | `components/Ventures.tsx` | 15-21 |
| **Company 2 Info** | `components/Ventures.tsx` | 22-28 |
| **Company 3 Info** | `components/Ventures.tsx` | 29-35 |
| **Social Links** | `components/Footer.tsx` | 8-11 |
| **Page Title (SEO)** | `app/layout.tsx` | 18-19 |
| **Accent Color** | `app/globals.css` | 5 |

## 🎨 Colors (Quick Copy)

```css
/* Current Colors */
--background: #FAFAF9;  /* Off-white */
--foreground: #1A1A1A;  /* Charcoal */
--accent: #8B2635;      /* Burgundy */

/* Alternative: Modern Blue */
--background: #FFFFFF;
--foreground: #0A0A0A;
--accent: #0066FF;

/* Alternative: Earthy Green */
--background: #F8F6F0;
--foreground: #2D2D2D;
--accent: #1B4332;

/* Alternative: Gold Luxury */
--background: #FAFAF9;
--foreground: #1A1A1A;
--accent: #D4AF37;
```

## 📝 Common Updates

### Change Your Name
```tsx
// components/Hero.tsx line ~23
<h1>
  Your<br />Name
</h1>
```

### Change Tagline
```tsx
// components/Hero.tsx line ~36
<p>Your Professional Tagline</p>
<p>
  Your longer description goes here. 2-3 sentences about what you do.
</p>
```

### Add Portrait
```tsx
// components/Hero.tsx line ~61
// 1. Add image to public/ folder: public/portrait.jpg
// 2. Replace placeholder <div> with:
<Image
  src="/portrait.jpg"
  alt="Your Name"
  fill
  className="object-cover"
  priority
/>
```

### Update Company Info
```typescript
// components/Ventures.tsx line ~13
const ventures: Venture[] = [
  {
    id: 1,
    name: "Company Name",
    tagline: "One-liner",
    description: "2-3 sentences about the company...",
    link: "https://company.com"
  },
  // Add 2 more
];
```

### Update Social Links
```typescript
// components/Footer.tsx line ~6
const socialLinks = [
  { name: 'Email', href: 'mailto:your@email.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/you' },
  // Add more or remove
];
```

## 🚀 Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)

# Production
npm run build            # Build for production
npm run start            # Start production server

# Troubleshooting
rm -rf node_modules .next
npm install              # Reinstall everything
```

## 🎨 Font Sizes Reference

```
Name (h1):       72-96px   (text-6xl to text-8xl)
Section (h2):    48-60px   (text-5xl to text-6xl)
Company (h3):    36-48px   (text-3xl to text-4xl)
Body:            18-20px   (text-lg to text-xl)
Small:           14-16px   (text-sm to text-base)
```

## 📱 Responsive Classes

```css
/* Mobile First */
text-base          /* Default (mobile) */
md:text-lg         /* Tablet and up (768px+) */
lg:text-xl         /* Desktop (1024px+) */

/* Common Patterns */
px-6 md:px-12      /* Padding: 24px mobile, 48px desktop */
grid md:grid-cols-2 /* Single column mobile, 2 cols desktop */
```

## 🎯 Tailwind Common Classes

```css
/* Spacing */
p-4    padding: 1rem (16px)
py-8   padding: 2rem vertical (32px)
mb-6   margin-bottom: 1.5rem (24px)
gap-4  gap: 1rem (16px)

/* Layout */
flex             display: flex
items-center     align-items: center
justify-between  justify-content: space-between
w-full          width: 100%
max-w-6xl       max-width: 72rem (1152px)

/* Text */
text-lg         font-size: 1.125rem (18px)
font-bold       font-weight: 700
text-center     text-align: center
leading-relaxed line-height: 1.625

/* Colors */
bg-white        background: white
text-neutral-600 color: neutral-600
hover:text-red-600 color on hover

/* Transitions */
transition-colors  transition: color, bg, border
duration-300       transition-duration: 300ms
ease-in-out       transition-timing: ease-in-out
```

## 🔗 External Links Format

```tsx
<a
  href="https://example.com"
  target="_blank"           // Open in new tab
  rel="noopener noreferrer" // Security best practice
>
  Link Text
</a>
```

## 🖼 Image Best Practices

```tsx
<Image
  src="/image.jpg"      // Must be in public/ folder
  alt="Description"     // Required for accessibility
  width={1200}          // Provide dimensions
  height={1600}
  priority              // For above-fold images
  className="..."
/>
```

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Changes not showing | Hard refresh: Ctrl+F5 or Cmd+Shift+R |
| "Module not found" | Delete node_modules, run npm install |
| Port 3000 in use | Kill process or use different port |
| Build fails | Check console, run npm run build locally |
| Image not loading | Check path, should start with / |
| Fonts not loading | Google Fonts auto-load, check network tab |

## 📊 Performance Checklist

- [ ] Images under 500KB each
- [ ] Portrait in WebP or optimized JPEG
- [ ] No unused dependencies in package.json
- [ ] Tested with Lighthouse (90+ scores)
- [ ] Tested on mobile device

## 🌐 Browser Testing

Test in:
- [ ] Chrome (desktop & mobile)
- [ ] Safari (desktop & mobile)
- [ ] Firefox
- [ ] Edge

## ✅ Launch Checklist

Before going live:
- [ ] All content updated (name, companies, links)
- [ ] Portrait image added
- [ ] All links tested and working
- [ ] Tested on mobile
- [ ] No console errors
- [ ] Production build successful
- [ ] SEO metadata updated
- [ ] Custom domain configured (if applicable)

## 📞 Need Help?

1. Check full docs: `README.md`, `CONTENT_GUIDE.md`
2. Next.js docs: https://nextjs.org/docs
3. Tailwind reference: https://tailwindcss.com/docs

---

**Pro Tip**: Keep this file open while working. It has everything you need at a glance. 🚀

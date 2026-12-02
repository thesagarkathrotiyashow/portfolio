# Content Customization Guide (Updated Layout)

Quick guide for the new compact layout with integrated contact links and equal company cards.

## ✏️ Quick Checklist

- [ ] Update name in Hero
- [ ] Update tagline and description  
- [ ] Update contact links (Email, LinkedIn, Twitter, Podcast)
- [ ] Add portrait image
- [ ] Fill in 3 company details (all shown equally)
- [ ] (Optional) Adjust colors

---

## 1️⃣ Hero Section

**File**: `components/Hero.tsx`

### Update Contact Links (Line ~7)
```tsx
const socialLinks = [
  { name: 'Email', href: 'mailto:your@email.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/yourprofile' },
  { name: 'Twitter', href: 'https://twitter.com/yourhandle' },
  { name: 'Podcast', href: 'https://your-podcast-url.com' },
];
```
These now appear directly below your description in the hero section.

### Update Your Name (Line ~29)
```tsx
<h1>
  Sagar Kathrotiya
</h1>
```
Change to your name (no line break - shows on one line).

### Update Tagline & Description (Line ~40)
```tsx
<p>Builder of Businesses</p>
<p>
  Creating value across multiple ventures...
</p>
```
Update with your positioning and description.

### Add Portrait Image (Line ~74)
1. Add your image to `public/` folder: `public/portrait.jpg`
2. Find the placeholder `<div>` around line 74
3. Replace with:
```tsx
<Image
  src="/portrait.jpg"
  alt="Your Name"
  fill
  className="object-cover"
  priority
/>
```

---

## 2️⃣ Companies Section

**File**: `components/Ventures.tsx`

### Update All 3 Companies (Line ~13)

**New layout shows all 3 companies in an equal grid** - no hierarchy!

```typescript
const ventures: Venture[] = [
  {
    id: 1,
    name: "First Company",
    tagline: "One-line description",
    description: "2-3 sentences about the company, what it does, and its impact.",
    link: "https://company-one.com"
  },
  {
    id: 2,
    name: "Second Company",
    tagline: "One-line description",
    description: "2-3 sentences about the company, what it does, and its impact.",
    link: "https://company-two.com"
  },
  {
    id: 3,
    name: "Third Company",
    tagline: "One-line description",
    description: "2-3 sentences about the company, what it does, and its impact.",
    link: "https://company-three.com"
  }
];
```

**Key Points**:
- All companies are shown at once (no expand/collapse)
- 3-column grid on desktop, stacks on mobile
- Equal visual weight for all companies
- Keep descriptions concise (2-3 sentences)

---

## 3️⃣ Footer

**File**: `components/Footer.tsx`

The footer is now **minimal** - just a copyright line. No changes needed unless you want to modify the name:

```tsx
© {year} Sagar Kathrotiya. All rights reserved.
```

---

## 🎨 Color Customization

**File**: `app/globals.css`

```css
:root {
  --background: #FAFAF9;  /* Off-white */
  --foreground: #1A1A1A;  /* Charcoal text */
  --accent: #8B2635;      /* Burgundy - hover color */
}
```

**Alternative Color Schemes**:

### Modern Blue
```css
--accent: #0066FF;
```

### Forest Green  
```css
--accent: #1B4332;
```

### Gold
```css
--accent: #D4AF37;
```

---

## 📝 SEO Metadata

**File**: `app/layout.tsx` (Line ~18)

```tsx
export const metadata: Metadata = {
  title: "Your Name — Your Title",
  description: "Brief description for search engines (155 characters max)",
};
```

---

## 🎯 Layout Overview

The new layout is **compact and balanced**:

```
[ Hero - Name, tagline, description, contact links, portrait ]
              ↓ (small spacing)
[ Ventures - 3 equal company cards in grid ]
              ↓ (small spacing)  
[ Footer - Minimal copyright ]
```

### Key Changes from Original:
1. ✅ **Less spacing** - Everything tighter, less scrolling
2. ✅ **Contact on hero** - No need for large footer
3. ✅ **Equal company display** - Grid layout, no hierarchy
4. ✅ **Always visible** - Descriptions shown by default
5. ✅ **Minimal footer** - Just copyright

---

## 🖱️ Hover Effects

### Company Cards
- Border changes to burgundy
- Company name changes to burgundy  
- Shadow appears
- Decorative corner animates in
- "Visit" arrow slides right

### Contact Links
- Text changes to burgundy
- Underline changes to burgundy

---

## ✅ Testing Checklist

After updating content:
- [ ] All text updated correctly
- [ ] Portrait image showing (or placeholder visible)
- [ ] All 3 company cards visible side-by-side (desktop)
- [ ] All 3 company cards stack vertically (mobile)
- [ ] Hover effects working on company cards
- [ ] All contact links work and open correctly
- [ ] All company "Visit" links work
- [ ] No console errors in browser

---

## 🚀 Quick Commands

```bash
# Development
npm run dev

# Production test
npm run build
npm run start
```

View at: `http://localhost:3000`

---

**Result**: A compact, modern layout where everything is visible and accessible immediately. No hidden content, no excessive scrolling, all companies presented equally. 🎯

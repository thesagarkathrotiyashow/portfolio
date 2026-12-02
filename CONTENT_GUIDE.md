# Content Customization Guide

This guide will help you update all the content in your portfolio quickly and easily.

## ✏️ Quick Start Checklist

- [ ] Update name and tagline in Hero
- [ ] Add portrait image
- [ ] Fill in company information (3 ventures)
- [ ] Update social links
- [ ] Customize email address
- [ ] (Optional) Adjust color scheme

## 1️⃣ Hero Section

**File**: `components/Hero.tsx`

### Update Your Name

Find this section (around line 29):

```tsx
<h1>Sagar Kathrotiya</h1>
```

Replace with your name.

### Update Your Tagline

Find (around line 36):

```tsx
<p>Builder of Businesses</p>
<p>
  Creating value across multiple ventures. Entrepreneur focused on
  building sustainable, impactful companies that shape industries.
</p>
```

Replace with your own positioning statement.

### Add Your Portrait

1. Add your image to the `public/` folder (name it `portrait.jpg` or similar)
2. Find the placeholder section (around line 61)
3. Replace the placeholder `<div>` with:

```tsx
<Image
	src="/portrait.jpg"
	alt="Your Name"
	fill
	className="object-cover"
	priority
/>
```

**Image recommendations**:

- Dimensions: 1200x1600px (3:4 aspect ratio)
- Format: JPG or PNG
- Professional headshot or portrait
- Good lighting and high resolution

## 2️⃣ Companies/Ventures

**File**: `components/Ventures.tsx`

Find the `ventures` array (around line 13) and update with your companies:

```typescript
const ventures: Venture[] = [
	{
		id: 1,
		name: "First Company Name",
		tagline: "One line describing what this company does",
		description:
			"A more detailed description (2-3 sentences) explaining the company's mission, what problems it solves, and its impact. This shows when users click to expand.",
		link: "https://first-company.com",
	},
	{
		id: 2,
		name: "Second Company Name",
		tagline: "One line describing what this company does",
		description: "Detailed information about your second venture...",
		link: "https://second-company.com",
	},
	{
		id: 3,
		name: "Third Company Name",
		tagline: "One line describing what this company does",
		description: "Detailed information about your third venture...",
		link: "https://third-company.com",
	},
];
```

**Tips**:

- Keep taglines under 60 characters
- Descriptions should be 2-4 sentences
- Use https:// for all links
- Order them by importance/preference (most important first)

## 3️⃣ Social Links & Footer

**File**: `components/Footer.tsx`

Find the `socialLinks` array (around line 6):

```typescript
const socialLinks = [
	{ name: "Email", href: "mailto:hello@yourdomain.com" },
	{ name: "LinkedIn", href: "https://linkedin.com/in/yourprofile" },
	{ name: "Twitter", href: "https://twitter.com/yourhandle" },
	{ name: "Podcast", href: "https://your-podcast-platform.com/show" },
];
```

**Available platforms** (add or remove as needed):

- Email: `mailto:your@email.com`
- LinkedIn: Full LinkedIn profile URL
- Twitter/X: Full Twitter profile URL
- Instagram: `https://instagram.com/yourhandle`
- Podcast: Link to your podcast on any platform
- Calendar: `https://calendly.com/yourlink` or other booking tool
- Medium: `https://medium.com/@yourhandle`
- YouTube: `https://youtube.com/@yourhandle`

**To add more links**:

```typescript
{ name: 'Instagram', href: 'https://instagram.com/yourhandle' },
```

**To remove a link**: Just delete the entire line

## 4️⃣ Website Metadata (SEO)

**File**: `app/layout.tsx`

Update around line 18:

```typescript
export const metadata: Metadata = {
	title: "Your Name — Your Title",
	description:
		"Brief description for search engines and social media shares (155 characters max)",
};
```

This affects:

- Browser tab title
- Google search results
- Social media previews when shared

## 5️⃣ Color Customization (Optional)

**File**: `app/globals.css`

Current colors:

```css
:root {
	--background: #fafaf9; /* Off-white background */
	--foreground: #1a1a1a; /* Almost black text */
	--accent: #8b2635; /* Burgundy red for highlights */
}
```

**Alternative color schemes**:

### Tech/Modern Blue

```css
--background: #ffffff;
--foreground: #0a0a0a;
--accent: #0066ff;
```

### Earthy/Green

```css
--background: #f8f6f0;
--foreground: #2d2d2d;
--accent: #1b4332;
```

### Luxury Gold

```css
--background: #fafaf9;
--foreground: #1a1a1a;
--accent: #d4af37;
```

### Monochrome

```css
--background: #ffffff;
--foreground: #000000;
--accent: #404040;
```

## 🎨 Font Customization (Advanced)

**File**: `app/layout.tsx`

Current fonts:

- **Headings**: Playfair Display (elegant serif)
- **Body**: Inter (clean sans-serif)

To change fonts:

1. Browse [Google Fonts](https://fonts.google.com)
2. Find a serif for headings and sans-serif for body
3. Update the imports in `app/layout.tsx`:

```tsx
import { Your_Serif_Font, Your_Sans_Font } from "next/font/google";

const serifFont = Your_Serif_Font({
	variable: "--font-serif",
	subsets: ["latin"],
	weight: ["400", "700"],
});

const sansFont = Your_Sans_Font({
	variable: "--font-sans",
	subsets: ["latin"],
	weight: ["300", "400", "600"],
});
```

## ✅ Testing Your Changes

After making changes:

1. Save all files
2. The dev server will auto-reload
3. Check in browser at `http://localhost:3000`
4. Test on mobile view (resize browser or use DevTools)
5. Click all links to verify they work
6. Test company expand/collapse functionality

## 🚨 Common Issues

**Portrait not showing?**

- Check the file is in the `public/` folder
- Verify the filename matches exactly (case-sensitive)
- Try refreshing the browser with Ctrl+F5

**Link not working?**

- Make sure it starts with `https://`
- For email, use `mailto:your@email.com`

**Text overflowing or looking weird?**

- Keep descriptions reasonable length
- Very long company names might need adjustment
- Check on mobile view too

**Changes not appearing?**

- Save the file
- Wait a few seconds for auto-reload
- Hard refresh browser (Ctrl+F5)

## 📧 Need Help?

If something isn't working as expected:

1. Check the browser console (F12) for errors
2. Make sure all files are saved
3. Restart the dev server: `npm run dev`

---

Good luck! This portfolio is designed to make you look professional and credible. 🚀

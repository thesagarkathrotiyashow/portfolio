# Sagar Kathrotiya — Portfolio

A premium, minimalist portfolio website built with Next.js 16, showcasing entrepreneurial ventures: typography-led, still, and fast.

## 🎨 Design Philosophy

This portfolio follows a **"premium simplicity"** approach:

- **Typography-first**: Elegant serif (Playfair Display) paired with clean sans-serif (Inter)
- **Generous spacing**: Every element has room to breathe
- **Stillness**: no entrance animations; motion is reserved for hover and focus
- **Quality over quantity**: Every detail is intentional

## 🚀 Features

- **Hero Section**: Large, bold name with professional introduction and portrait placeholder
- **Ventures Showcase**: Expandable list of three companies with descriptions and external links
- **Connection Footer**: Clean social links and contact information
- **Responsive Design**: Looks great on all screen sizes
- **No animation library**: CSS-only hover and focus states, so the page paints immediately
- **SEO Ready**: Proper meta tags and semantic HTML

## 🛠 Tech Stack

- **Next.js 16.4.6** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Google Fonts** - Playfair Display & Inter

## 📦 Getting Started

### Prerequisites

- Node.js 20.9.0 or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Update Personal Information

#### 1. Hero Section (`components/Hero.tsx`)

- Update the name and introduction text
- Replace the portrait placeholder with actual image:

```tsx
<Image
	src="/your-portrait.jpg"
	alt="Sagar Kathrotiya"
	fill
	className="object-cover"
	priority
/>
```

#### 2. Ventures (`components/Ventures.tsx`)

Update the `ventures` array with actual company information:

```typescript
const ventures: Venture[] = [
	{
		id: 1,
		name: "Your Company Name",
		tagline: "One-line description",
		description: "Full description of what the company does...",
		link: "https://your-company-website.com",
	},
	// Add your 3 companies
];
```

#### 3. Footer (`components/Footer.tsx`)

Update the `socialLinks` array with your actual links:

```typescript
const socialLinks = [
	{ name: "Email", href: "mailto:your@email.com" },
	{ name: "LinkedIn", href: "https://linkedin.com/in/yourprofile" },
	{ name: "Twitter", href: "https://twitter.com/yourhandle" },
	{ name: "Podcast", href: "https://your-podcast-link.com" },
];
```

### Color Scheme

The current palette uses:

- **Background**: Off-white (#FAFAF9)
- **Text**: Deep charcoal (#1A1A1A)
- **Accent**: Burgundy (#8B2635)

To change colors, edit `app/globals.css`:

```css
:root {
	--background: #fafaf9;
	--foreground: #1a1a1a;
	--accent: #8b2635; /* Change this to your brand color */
}
```

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page composition
│   └── globals.css         # Global styles & variables
├── components/
│   ├── Hero.tsx            # Hero section with name & portrait
│   ├── Ventures.tsx        # Company showcase section
│   └── Footer.tsx          # Footer with social links
└── public/                 # Static assets (add images here)
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy automatically

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm run start
```

## 📸 Adding Your Portrait

1. Add your portrait image to the `public/` folder (e.g., `public/portrait.jpg`)
2. Update `components/Hero.tsx` to use the image:

```tsx
<Image
	src="/portrait.jpg"
	alt="Sagar Kathrotiya"
	fill
	className="object-cover"
	priority
/>
```

3. For best results, use a high-quality image with 3:4 aspect ratio (e.g., 1200x1600px)

## 🎯 Performance

- Optimized fonts with `display: swap`
- Zero client-side JavaScript components: every section is a Server Component
- Next.js automatic image optimization
- Minimal JavaScript bundle

## 📝 License

This is a custom portfolio project. Feel free to use it as inspiration or a starting point for your own portfolio.

## 🤝 Support

For issues or questions about customization, refer to:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

Built with attention to detail for entrepreneurs who value quality. 🚀

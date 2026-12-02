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

### Everything the site says lives in one file

All copy, links and venture details are in [`lib/content.ts`](lib/content.ts).
Edit there; the components read from it, so you never touch JSX to change text.

```typescript
export const profile = {
	name: "Sagar Kathrotiya",
	role: "Entrepreneur",
	intro: "The one line that has to do the work.",
	summary: "Secondary line.",
	email: "hello@sagarkathrotiya.com",
};
```

**Social links.** Add a URL and the link appears in the hero automatically.
An entry with an empty `href` is filtered out at render time, so a placeholder
link can never ship:

```typescript
export const socials = [
	{ label: "YouTube", href: "https://www.youtube.com/@sagarkathrotiyashow" },
	{ label: "LinkedIn", href: "" }, // fill in to publish
].filter((social) => social.href !== "");
```

**Ventures.** Each entry renders as one row in the Ventures section. `action`
is the link text, `accent` is the dot colour:

```typescript
export const ventures: Venture[] = [
	{
		name: "Your Company",
		tagline: "One-line description",
		description: "What the company does...",
		href: "https://your-company.com",
		action: "Work with us",
		accent: "#8B2635",
	},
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
│   ├── layout.tsx          # Root layout, fonts and metadata
│   ├── page.tsx            # Page composition + Person JSON-LD
│   ├── opengraph-image.tsx # Generated 1200x630 share image
│   └── globals.css         # Global styles & variables
├── components/
│   ├── Hero.tsx            # Name, positioning, calls to action
│   ├── Ventures.tsx        # All three ventures as rows
│   └── Footer.tsx          # Contact and copyright
├── lib/
│   └── content.ts          # Every piece of copy and every link
└── public/
    └── portrait.png        # Cut-out portrait (transparent background)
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

## 📸 Replacing the Portrait

1. Export a cut-out portrait with a transparent background as `public/portrait.png`
2. Nothing else to change: `components/Hero.tsx` imports it directly, and Next.js
   reads its dimensions at build time

For a crisp result on retina screens, export at roughly **900x1200px**. The
component displays it at 240-300px wide and never upscales beyond the source,
so a small source file simply renders soft.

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

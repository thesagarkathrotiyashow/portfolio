# Deployment Guide

This guide covers deploying your portfolio to production.

## 🚀 Recommended: Vercel (Easiest)

Vercel is built by the creators of Next.js and offers the best experience.

### Option 1: Deploy via GitHub (Recommended)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Sagar Kathrotiya Portfolio"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js — no configuration needed
   - Click "Deploy"

3. **Done!** Your site will be live at `your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow the prompts** — Vercel handles everything automatically

### Custom Domain on Vercel

1. Go to your project dashboard on Vercel
2. Click "Settings" → "Domains"
3. Add your domain (e.g., `sagarkathrotiya.com`)
4. Follow DNS instructions from Vercel
5. SSL certificate is automatic and free

---

## 🌐 Alternative: Netlify

### Deploy to Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `.next`
3. **Deploy**:
   - Connect GitHub repo on [netlify.com](https://netlify.com)
   - Or drag & drop your `.next` folder after running `npm run build`

---

## ☁️ Alternative: AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click "New app" → "Host web app"
3. Connect your GitHub/GitLab repository
4. Build settings (auto-detected):
   - Build command: `npm run build`
   - Base directory: (leave empty)
   - Output directory: `.next`
5. Deploy

---

## 🐳 Alternative: Self-Hosted (Docker)

### Create Dockerfile

```dockerfile
FROM node:20-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

### Update next.config.ts

Add this to enable standalone output:

```typescript
const nextConfig = {
  output: 'standalone',
};

export default nextConfig;
```

### Build and Run

```bash
# Build image
docker build -t portfolio .

# Run container
docker run -p 3000:3000 portfolio
```

---

## 🔧 Build Locally (Test Production)

Before deploying, test the production build:

```bash
# Build for production
npm run build

# Start production server
npm run start
```

Visit `http://localhost:3000` to see the production version.

---

## ✅ Pre-Deployment Checklist

Before going live, make sure you've:

- [ ] Updated all personal information (name, tagline, description)
- [ ] Added your portrait image to `/public` folder
- [ ] Filled in all 3 company details with real information
- [ ] Updated all social links with actual URLs
- [ ] Changed the email address to yours
- [ ] Tested all external links (they should open and work)
- [ ] Tested on mobile devices or browser DevTools
- [ ] Run production build locally (`npm run build && npm start`)
- [ ] Checked for any console errors in browser DevTools
- [ ] Verified SEO metadata in `app/layout.tsx`
- [ ] (Optional) Updated the accent color to match your brand

---

## 🌍 Environment Variables

This portfolio doesn't require any environment variables by default.

If you add analytics or external services later, create a `.env.local` file:

```bash
# Example for analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

**Important**: Never commit `.env.local` to Git. It's already in `.gitignore`.

---

## 📊 Adding Analytics (Optional)

### Google Analytics 4

1. **Get your GA4 Measurement ID** from Google Analytics

2. **Create `app/analytics.tsx`**:
```tsx
import Script from 'next/script';

export function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');
        `}
      </Script>
    </>
  );
}
```

3. **Add to `app/layout.tsx`**:
```tsx
import { Analytics } from './analytics';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="...">
      <body className="...">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Vercel Analytics (Easiest)

1. Install:
```bash
npm install @vercel/analytics
```

2. Add to `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="...">
      <body className="...">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## 🔒 Security Headers (Recommended)

Add to `next.config.ts`:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
```

---

## 🎯 Performance Tips

### After Deployment

1. **Test with Lighthouse** (in Chrome DevTools):
   - Aim for 90+ scores on all metrics

2. **Optimize images**:
   - Use WebP format when possible
   - Portrait image should be under 500KB

3. **Monitor with Vercel Analytics**:
   - Track real user metrics
   - Identify slow pages

### Troubleshooting Slow Builds

If builds are slow:
- Remove any unused dependencies
- Check for large files in `public/`
- Ensure images are optimized

---

## 🆘 Common Issues

### "Module not found" Error
```bash
# Delete and reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Build Fails on Deployment
- Check the build logs in your hosting dashboard
- Try building locally first: `npm run build`
- Ensure all files are committed to Git

### Images Not Loading
- Verify images are in `public/` folder
- Check the path starts with `/` (e.g., `/portrait.jpg`)
- Clear browser cache

### Fonts Not Loading
- Google Fonts load automatically
- If offline, fonts fall back to system fonts

---

## 📞 Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Support**: https://vercel.com/support
- **Next.js Discord**: https://nextjs.org/discord

---

## 🎉 You're Ready!

Your portfolio is production-ready. Deploy with confidence!

**Recommended first deployment**:
1. Push to GitHub
2. Connect to Vercel
3. Deploy in seconds
4. Add custom domain (optional)

That's it. Your professional portfolio will be live for the world to see. 🚀

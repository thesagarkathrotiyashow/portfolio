# New Layout Overview

## Desktop View

```
╔══════════════════════════════════════════════════════════════════╗
║  HERO SECTION                                                    ║
║  ─────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  SAGAR KATHROTIYA                             [            ]    ║
║                                               [  PORTRAIT  ]    ║
║  Builder of Businesses                        [   (Sticky  ]    ║
║                                               [    on      ]    ║
║  Creating value across multiple...            [   scroll)  ]    ║
║                                               [            ]    ║
║  Email  LinkedIn  Twitter  Podcast            [____________]    ║
║  ︎︎︎︎  ̲   ̲ ̲ ̲ ̲ ̲ ̲ ̲ ̲    ̲ ̲ ̲ ̲ ̲ ̲ ̲ ̲    ̲ ̲ ̲ ̲ ̲ ̲ ̲ ̲    ̲ ̲ ̲ ̲ ̲ ̲ ̲ ̲                              ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝


╔══════════════════════════════════════════════════════════════════╗
║  VENTURES SECTION (3 Equal Cards)                                ║
║  ─────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          ║
║  │              │  │              │  │              │          ║
║  │ COMPANY ONE  │  │ COMPANY TWO  │  │ COMPANY THREE│          ║
║  │              │  │              │  │              │          ║
║  │ Tagline...   │  │ Tagline...   │  │ Tagline...   │          ║
║  │              │  │              │  │              │          ║
║  │ Description  │  │ Description  │  │ Description  │          ║
║  │ of company   │  │ of company   │  │ of company   │          ║
║  │ here...      │  │ here...      │  │ here...      │          ║
║  │              │  │              │  │              │          ║
║  │ Visit →      │  │ Visit →      │  │ Visit →      │          ║
║  │              │  │              │  │              │          ║
║  └──────────────┘  └──────────────┘  └──────────────┘          ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝


╔══════════════════════════════════════════════════════════════════╗
║  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■  ║
║  ■■   © 2024 Sagar Kathrotiya. All rights reserved.         ■■  ║
║  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■  ║
╚══════════════════════════════════════════════════════════════════╝
```

## Mobile View (< 768px)

```
╔════════════════════════════╗
║                            ║
║  SAGAR KATHROTIYA          ║
║                            ║
║  Builder of Businesses     ║
║                            ║
║  Creating value...         ║
║                            ║
║  Email  LinkedIn           ║
║   ︎̲ ̲ ̲ ̲    ̲ ̲ ̲ ̲ ̲ ̲ ̲ ̲          ║
║  Twitter  Podcast          ║
║   ︎̲ ̲ ̲ ̲ ̲ ̲    ̲ ̲ ̲ ̲ ̲ ̲ ̲ ̲          ║
║                            ║
║      [            ]        ║
║      [  PORTRAIT  ]        ║
║      [____________]        ║
║                            ║
╚════════════════════════════╝


╔════════════════════════════╗
║  ┌──────────────────────┐  ║
║  │                      │  ║
║  │  COMPANY ONE         │  ║
║  │                      │  ║
║  │  Tagline...          │  ║
║  │                      │  ║
║  │  Description here    │  ║
║  │                      │  ║
║  │  Visit →             │  ║
║  │                      │  ║
║  └──────────────────────┘  ║
║                            ║
║  ┌──────────────────────┐  ║
║  │                      │  ║
║  │  COMPANY TWO         │  ║
║  │                      │  ║
║  │  Tagline...          │  ║
║  │                      │  ║
║  │  Description here    │  ║
║  │                      │  ║
║  │  Visit →             │  ║
║  │                      │  ║
║  └──────────────────────┘  ║
║                            ║
║  ┌──────────────────────┐  ║
║  │                      │  ║
║  │  COMPANY THREE       │  ║
║  │                      │  ║
║  │  Tagline...          │  ║
║  │                      │  ║
║  │  Description here    │  ║
║  │                      │  ║
║  │  Visit →             │  ║
║  │                      │  ║
║  └──────────────────────┘  ║
╚════════════════════════════╝


╔════════════════════════════╗
║  ■■■■■■■■■■■■■■■■■■■■■■■  ║
║  ■■   © 2024 Sagar...  ■■  ║
║  ■■■■■■■■■■■■■■■■■■■■■■■  ║
╚════════════════════════════╝
```

## Key Differences from Original

### Hero Section
✅ **Contact links integrated** - No need to scroll to footer
✅ **Removed scroll hint** - Companies visible immediately
✅ **Smaller spacing** - Less vertical padding
✅ **Sticky portrait** (desktop) - Stays visible while scrolling

### Ventures Section
✅ **Grid layout** - All companies side-by-side (desktop)
✅ **Equal visual weight** - No numbered hierarchy
✅ **Always expanded** - Description always visible
✅ **Hover effects** - Border color, shadow, decorative corner

### Footer
✅ **Minimal** - Just copyright line
✅ **Compressed** - py-8 instead of py-20

## Hover States

### Company Card Hover
```
Normal:
┌──────────────┐
│ COMPANY NAME │  ← Black text
│ Description  │
│ Visit →      │
└──────────────┘  ← Gray border

Hover:
┌══════════════┐  ← Corner decoration appears
│ COMPANY NAME │  ← Burgundy text
│ Description  │
│ Visit  →     │  ← Arrow slides right
└══════════════┘  ← Burgundy border + shadow
```

### Contact Link Hover
```
Normal: Email
         ︎̲ ̲ ̲ ̲   (gray underline)

Hover:  Email
        ︎ ̲ ̲ ̲ ̲   (burgundy underline + text)
```

## Spacing Breakdown

```
Section Gaps:

Hero
  ↓ (py-16 = 64px)
Ventures
  ↓ (py-8 = 32px)
Footer
```

Compare to old version which had massive gaps between sections.

## Color Usage

```
Background:    #FAFAF9  (Warm off-white)
Text:          #1A1A1A  (Charcoal)
Accent/Hover:  #8B2635  (Burgundy)
Borders:       #E5E5E5  (Neutral-200)
Footer BG:     #1A1A1A  (Dark)
```

## Typography Hierarchy

```
1. Name               → 56-72px (text-5xl to text-7xl)
2. "Builder of..."    → 20-24px (text-xl to text-2xl)
3. Description        → 16-18px (text-base to text-lg)
4. Company Names      → 24-30px (text-2xl to text-3xl)
5. Company Tagline    → 14-16px (text-sm to text-base)
6. Company Desc       → 14px (text-sm)
7. Contact Links      → 14px (text-sm)
8. Footer             → 14px (text-sm)
```

## Animation Timing

```
Page Load:
├─ 0.0s  → Name fades in (1.2s duration)
├─ 0.2s  → Portrait scales up
├─ 0.3s  → Description fades in
├─ 0.5s  → Contact links container
├─ 0.6s  → Email appears
├─ 0.7s  → LinkedIn appears
├─ 0.8s  → Twitter appears
└─ 0.9s  → Podcast appears

Scroll to Ventures:
├─ Card 1 appears (0.0s)
├─ Card 2 appears (0.15s delay)
└─ Card 3 appears (0.30s delay)
```

## Responsive Breakpoints

```
Mobile:   < 768px   → Stacked layout
Tablet:   768-1024px → 2-column grid (optional)
Desktop:  > 1024px  → 3-column grid
```

---

**Current Status**: Dev server running at `http://localhost:3000`

View the changes live and test hover interactions!

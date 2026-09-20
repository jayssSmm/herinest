# HeriNest — Landing Page Design & Engineering Specification

> **Purpose of this document:** This is the single source of truth for rebuilding the HeriNest landing page pixel-for-pixel. It merges the visual analysis of the reference screenshot with implementation-ready details: design tokens, component architecture, exact Tailwind classes, mock data (JSON), icon mapping, and a build checklist. Any AI coding agent (Bolt, Kilo Code, Cursor, v0, Claude Code, etc.) should be able to read **only this file** and produce a working, visually accurate landing page with zero follow-up questions.

---

## 0. Reference Summary

- **Product:** HeriNest — a directory website where students find verified hostels, PGs, and mess/tiffin food services near a college campus ("Heritage Institute of Technology").
- **Page type:** Single marketing landing page, light theme (with a dark-mode toggle icon present but not required to be functional), desktop-first design, fully responsive.
- **Visual tone:** Clean, modern, trustworthy, "student-friendly SaaS" — rounded cards, soft shadows, pill buttons, two-tone navy/orange branding, plenty of white space.

---

## 1. Tech Stack & Project Setup

```
Framework: React 18 + Vite (or Next.js — either is fine)
Styling: Tailwind CSS v3
Icons: lucide-react
Fonts: Google Fonts — "Inter" (weights 400,500,600,700,800)
State: Local component state only (no backend/API needed — use static mock data)
```

### 1.1 Suggested File Structure

```
src/
├── App.jsx
├── index.css                # Tailwind directives + font import + CSS vars
├── data/
│   └── mockData.js          # All mock content (hostels, mess, reviews, footer links)
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── LookingForSection.jsx
│   ├── PopularHostels.jsx
│   ├── HostelCard.jsx
│   ├── ExploreMapSection.jsx
│   ├── MessListItem.jsx
│   ├── WhyHeriNest.jsx
│   ├── StudentReviews.jsx
│   ├── ReviewCard.jsx
│   ├── NewsletterBanner.jsx
│   └── Footer.jsx
└── assets/                  # placeholder images (see Section 8)
```

---

## 2. Design Tokens

### 2.1 `tailwind.config.js` — Custom Theme Extension

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        navy: {
          DEFAULT: "#1E2A5B",
          dark: "#16204A",
          text: "#111827",
        },
        orange: {
          DEFAULT: "#F5821F",
          light: "#FFEDD5",
        },
        brand: {
          blue: "#2563EB",
          "blue-hover": "#1D4ED8",
        },
        success: {
          DEFAULT: "#16A34A",
          light: "#DCFCE7",
        },
        star: "#F59E0B",
        muted: "#9CA3AF",
        body: "#4B5563",
        surface: {
          hero: "#EFF3FB",
          light: "#F8FAFC",
          banner: "#0F1D42",
        },
        border: {
          light: "#E5E7EB",
        },
        purple: {
          DEFAULT: "#7C3AED",
          light: "#EDE9FE",
        },
        pink: {
          DEFAULT: "#EC4899",
          light: "#FCE7F3",
        },
        skyfill: {
          DEFAULT: "#DBEAFE",
        },
      },
      borderRadius: {
        xl2: "16px",
        card: "20px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.06)",
        "card-hover": "0 6px 16px rgba(0,0,0,0.10)",
      },
    },
  },
  plugins: [],
};
```

### 2.2 `index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Inter', sans-serif;
  color: #111827;
  background-color: #ffffff;
}
```

### 2.3 Color Reference Table (for non-Tailwind implementations)

| Token | Hex | Usage |
|---|---|---|
| Navy (primary text/brand) | `#1E2A5B` | Logo "Heri", headings, primary nav text |
| Navy dark (hover) | `#16204A` | Hover state on navy elements |
| Orange (accent) | `#F5821F` | Logo "Nest", "Best Food" icon |
| Brand blue (CTA) | `#2563EB` | Buttons, links, active states |
| Brand blue hover | `#1D4ED8` | Button hover |
| Success green | `#16A34A` | Verified/veg/checkmarks |
| Success green light | `#DCFCE7` | Green pill backgrounds |
| Star yellow | `#F59E0B` | Rating stars |
| Heading text | `#111827` | Section H2/H3 |
| Body text | `#4B5563` | Paragraphs |
| Muted text | `#9CA3AF` | Secondary metadata |
| White | `#FFFFFF` | Base surface |
| Light gray surface | `#F8FAFC` | Alternate section bg |
| Hero surface | `#EFF3FB` | Hero bg |
| Navy banner | `#0F1D42` | Newsletter/App banner bg |
| Border light | `#E5E7EB` | Card/input borders |
| Purple accent | `#7C3AED` / light `#EDE9FE` | "Best Rated" icon |
| Pink accent | `#EC4899` / light `#FCE7F3` | "Best Facilities" icon |
| Sky fill | `#DBEAFE` | "Closest to College" icon bg, tag pills |

### 2.4 Type Scale

| Class name (custom) | px | Tailwind equivalent | Weight |
|---|---|---|---|
| `text-display` | 42px | `text-4xl md:text-[42px]` | 800 |
| `text-h2` | 28px | `text-3xl` | 700 |
| `text-h3` | 22px | `text-2xl` | 700 |
| `text-card-title` | 17px | `text-lg` | 600 |
| `text-body` | 16px | `text-base` | 400 |
| `text-small` | 14px | `text-sm` | 400/500 |
| `text-xs` | 12px | `text-xs` | 500 |

### 2.5 Spacing / Radius / Shadow Rules

- Page container: `max-w-7xl mx-auto px-6 lg:px-8`
- Section vertical rhythm: `py-16` (64px) default, `py-20` (80px) for hero
- Card gutter: `gap-6` (24px)
- Card radius: `rounded-2xl` (16px) for content cards, `rounded-3xl` (20–24px) for hero image
- Pills/buttons: `rounded-full`
- Default card shadow: `shadow-card`; hover: `hover:shadow-card-hover hover:-translate-y-1 transition`

---

## 3. Icon Mapping (lucide-react)

| UI Element | lucide-react icon |
|---|---|
| Logo mark | Custom SVG (house + "H") — see Section 8.1 |
| Home nav | `Home` |
| Hostels nav | `Building2` |
| Food & Mess nav | `Utensils` |
| Map nav | `MapPin` |
| Reviews nav | `Star` |
| Compare nav | `Repeat` |
| Dark mode toggle | `Moon` |
| Search icon | `Search` |
| Verified badge | `BadgeCheck` |
| "Best Hostels" chip | `Home` |
| "Affordable Food" chip | `Utensils` |
| "Near Campus" chip | `MapPin` |
| Cheapest | `Tag` |
| Closest to College | `MapPin` |
| Best Food | `UtensilsCrossed` |
| Best Rated | `Star` |
| Best Facilities | `Sofa` |
| Card favorite/heart | `Heart` |
| Card rating star | `Star` (filled, `text-star`) |
| Card location pin | `MapPin` |
| Legend dots | plain `<span>` colored circle divs |
| "Open Full Map" button | `Map` |
| Why: Verified Listings | `ShieldCheck` |
| Why: Real Reviews | `Users` |
| Why: Best Prices | `BadgePercent` |
| Why: Save Time | `Clock` |
| Social: Instagram | `Instagram` |
| Social: Facebook | `Facebook` |
| Social: YouTube | `Youtube` |
| Social: LinkedIn | `Linkedin` |
| Chevron / carousel arrow | `ChevronRight` |

---

## 4. Component Architecture & Exact Specs

### 4.1 `<Header />`

**Wrapper:** `sticky top-0 z-50 bg-white border-b border-border-light`
**Inner:** `max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between`

```
[Logo Block]  [Nav Menu]  [Moon Icon] [Login Btn] [Sign Up Btn]
```

- **Logo block:** flex row, gap-2.
  - Icon: 36×36px rounded-lg box, navy background (`bg-navy`), a simplified white house/roof glyph with an orange accent stroke.
  - Text stack: "HeriNest" (`text-[22px] font-bold` — "Heri" in `text-navy`, "Nest" in `text-orange`), tagline below in `text-[11px] text-muted`: "Find Your Perfect Stay Near Heritage".
- **Nav menu:** `hidden md:flex items-center gap-8`, each item = icon (16px) + label (`text-[15px] font-medium text-navy`). "Home" is active: add `text-brand-blue` + a `2px` bottom border/underline span of ~24px width centered under the label.
- **Right actions:** `flex items-center gap-3`
  - Moon toggle: `w-10 h-10 rounded-full border border-border-light flex items-center justify-center text-navy`
  - Login: `px-5 py-2.5 rounded-full border-[1.5px] border-brand-blue text-brand-blue font-medium text-sm`
  - Sign Up: `px-5 py-2.5 rounded-full bg-brand-blue text-white font-semibold text-sm hover:bg-brand-blue-hover`

---

### 4.2 `<Hero />`

**Wrapper:** `bg-surface-hero py-20`
**Inner grid:** `max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`

**Left col (`flex flex-col gap-5`):**
1. Small pill label above headline (optional, matches "Best Hostels" home-icon pill seen top-left of hero graphic area) — *skip if not replicating exactly; primary content starts at H1.*
2. H1: `text-[40px] leading-[1.15] font-extrabold text-navy`
   ```html
   <h1>New to HeriNest?<br/>Find your hostel.<br/>Find your mess.</h1>
   ```
3. Subtext: `text-base text-body`: "Know the price before you move in."
4. Search bar: `bg-white rounded-2xl shadow-card flex items-center p-2 gap-2 max-w-xl`
   - `<Search>` icon `text-muted ml-3`
   - `<input placeholder="Search hostel, mess, area..." className="flex-1 outline-none text-sm text-navy placeholder:text-muted" />`
   - Button: `bg-brand-blue text-white rounded-xl px-5 py-3 flex items-center gap-2 text-sm font-semibold` → `<Search size={16}/> Search`
5. Popular tags row: `flex flex-wrap items-center gap-2 text-sm`
   - Label: `text-muted`: "Popular:"
   - 5 pills: `bg-skyfill text-navy text-[13px] font-medium px-4 py-1.5 rounded-full` → Boys Hostel, Girls Hostel, Mess Near Campus, PG, Tiffin Service
6. Verified badge: `inline-flex items-center gap-2 bg-success-light text-success text-[13px] font-medium px-4 py-2 rounded-full w-fit`
   - `<BadgeCheck size={16}/>` + "Verified by Heritage Students"

**Right col:**
- `relative` wrapper
- `<img className="rounded-card w-full object-cover shadow-card" />` (aspect ~4:3), alt="Modern hostel building exterior"
- Floating chips, `absolute` positioned, `bg-white rounded-full shadow-card px-4 py-2 flex items-center gap-2 text-sm font-medium text-navy`:
  - `top-4 left-4` → `<Home size={16}/> Best Hostels`
  - `top-1/3 -right-4` → `<Utensils size={16}/> Affordable Food`
  - `bottom-6 right-6` → `<MapPin size={16}/> Near Campus`

---

### 4.3 `<LookingForSection />`

**Wrapper:** `bg-white py-16`
**Header:** centered, `max-w-2xl mx-auto text-center mb-10`
- H2: `text-h2 font-bold text-navy`: "What are you looking for?"
- Sub: `text-muted mt-2`: "Find the best option for your needs"

**Grid:** `grid grid-cols-2 md:grid-cols-5 gap-5 max-w-7xl mx-auto px-6`

**Card (`FeatureIconCard`):** `border border-border-light rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:shadow-card-hover transition`
- Icon circle: `w-14 h-14 rounded-full flex items-center justify-center` with variant bg color
- Title: `font-semibold text-navy text-[16px]`
- Subtitle: `text-muted text-[13px]`

**Data (see JSON in Section 6.1)**

---

### 4.4 `<PopularHostels />`

**Wrapper:** `bg-surface-light py-16`
**Header row:** `flex items-center justify-between max-w-7xl mx-auto px-6 mb-8`
- H2 left: "Popular Hostels Near Heritage"
- Link right: `text-brand-blue text-sm font-semibold flex items-center gap-1`: "View all" + `<ChevronRight size={14}/>`

**Grid:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-6`

**`<HostelCard />`:** `bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition`
- Image wrapper: `relative h-[180px]`
  - `<img className="w-full h-full object-cover" />`
  - Verified badge: `absolute top-3 left-3 bg-success text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1` → "Student Verified"
  - Favorite button: `absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow` → `<Heart size={16} className="text-gray-500"/>`
- Body: `p-4 flex flex-col gap-2`
  - Name: `font-semibold text-[17px] text-navy`
  - Rating row: `flex items-center gap-1 text-sm` → `<Star size={14} className="text-star fill-star"/>` + `font-semibold` rating + `text-muted`: "(N reviews)"
  - Distance row: `flex items-center gap-1 text-[13px] text-muted` → `<MapPin size={13}/>` + "X.X km from Heritage"
  - Price row: `flex items-baseline gap-1` → `text-[18px] font-bold text-navy`"₹X,XXX" + `text-[13px] text-muted` "/month"
  - Tag row: `flex gap-2 mt-1`
    - Sharing tag: `bg-skyfill text-navy text-[11px] font-medium px-2.5 py-1 rounded-full`
    - Food tag: `bg-success-light text-success text-[11px] font-medium px-2.5 py-1 rounded-full` → "Food Available"

---

### 4.5 `<ExploreMapSection />` (contains map + mess list side by side)

**Wrapper:** `bg-white py-16`
**Grid:** `max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8`

**Left — Map card:**
- H3: "Explore Around You"
- Legend: `flex flex-wrap gap-5 my-4 text-sm text-body`
  - each: `flex items-center gap-2` → `<span className="w-2.5 h-2.5 rounded-full bg-{color}"/>` + label (Hostels=blue, Mess & Food=green, PG=orange, Tiffin Service=purple)
- Map box: `relative h-[320px] rounded-2xl bg-gray-100 border border-border-light overflow-hidden`
  - Center pin + label callout: `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center`
    - large `<MapPin size={32} className="text-navy fill-navy"/>`
    - callout box: `bg-white rounded-lg shadow-card px-3 py-1.5 text-xs font-semibold text-navy mt-1` → "Heritage Institute of Technology"
  - 6 scattered smaller pins at varied `absolute` positions with colors matching legend
  - `<button className="absolute bottom-4 left-4 bg-brand-blue text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2"><Map size={14}/> Open Full Map</button>`

**Right — Mess list:**
- Header row: H3 "Nearby Mess & Food" + "View all" link (same style as 4.4 header)
- List: `flex flex-col gap-3 mt-4`
- **`<MessListItem />`:** `flex items-center gap-3 bg-white border border-border-light rounded-xl p-3 shadow-card`
  - `<img className="w-16 h-16 rounded-lg object-cover"/>`
  - Middle (`flex-1`): name `font-semibold text-[15px] text-navy`; `text-[13px] text-muted`: "Lunch ₹XX | Dinner ₹XX"; `text-[13px] text-muted`: "Monthly ₹X,XXX"
  - Right (`text-right flex flex-col items-end gap-1`): rating row (`<Star/>` + bold value + `(N)` muted); distance `text-[13px] text-muted`; tag pill (`Veg` → `bg-success-light text-success`, `Veg & Non-Veg` → `bg-orange-light text-orange`), `text-[11px] px-2 py-0.5 rounded-full font-medium`

---

### 4.6 `<WhyHeriNest />` + `<StudentReviews />` (combined section)

**Wrapper:** `bg-surface-light py-16`
**Grid:** `max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10`

**Left — Why HeriNest:**
- H3: "Why HeriNest?"
- Grid: `grid grid-cols-2 gap-6 mt-6`
- Each feature item: `flex flex-col gap-2`
  - Icon circle `w-12 h-12 rounded-full flex items-center justify-center` + color variant
  - Title `font-semibold text-navy text-[15px]`
  - Subtitle `text-muted text-[13px]`

**Right — What Students Say:**
- Header row: H3 "What Students Say" + "View all reviews" link
- Grid: `grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4`
- **`<ReviewCard />`:** `bg-white rounded-2xl border border-border-light p-5 shadow-card`
  - Top row: `flex items-center gap-3 mb-2` → `<img className="w-12 h-12 rounded-full object-cover"/>` + name block (`font-semibold text-navy text-[15px]`, course `text-muted text-[13px]`)
  - Rating: `flex items-center gap-1 text-sm mb-2` → stars + numeric value
  - Text: `text-[14px] text-body leading-relaxed`

---

### 4.7 `<NewsletterBanner />`

**Wrapper:** `bg-surface-banner py-12 relative overflow-hidden`
**Inner:** `max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10`

**Left:**
- H3 white: "Stay Updated" (`text-white font-bold text-xl`)
- Sub `text-blue-100/70 text-sm mb-4`: "Subscribe to get updates on new hostels, mess and best deals."
- Form: `flex gap-3` → `<input className="flex-1 rounded-full px-4 py-3 text-sm text-navy outline-none"/>` + `<button className="bg-brand-blue text-white rounded-full px-6 py-3 text-sm font-semibold">Subscribe</button>`

**Right:**
- H3 white `text-lg font-bold`: "Download Our App"
- `text-blue-100/70 text-sm mb-3`: "Coming Soon on"
- Badges row: `flex gap-3` → two `bg-black rounded-lg px-4 py-2 flex items-center gap-2 text-white text-xs` (Google Play / App Store)
- Phone mockup image: `absolute right-6 -bottom-4 w-40` (or place inline in right column on mobile)

---

### 4.8 `<Footer />`

**Wrapper:** `bg-white pt-12 pb-6 border-t border-border-light`
**Top grid:** `max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 pb-8`

- Col 1 (span 2 on mobile, normal on desktop — brand): logo lockup, tagline, description line, all `text-muted text-sm`
- Col 2 "Quick Links": heading `font-semibold text-navy mb-3`, links `flex flex-col gap-2 text-sm text-body`
- Col 3 "For Students": same pattern
- Col 4 "Legal": same pattern
- Col 5 "Follow Us": heading + `flex gap-3 mt-2` of 4 circular social icon buttons `w-9 h-9 rounded-full flex items-center justify-center text-white` (Instagram `bg-gradient-to-tr from-pink-500 to-orange-400`, Facebook `bg-blue-600`, YouTube `bg-red-600`, LinkedIn `bg-blue-700`)

**Bottom bar:** `border-t border-border-light pt-4 text-center text-xs text-muted`: "© 2025 HeriNest. All rights reserved."

---

## 5. Full Page Composition (`App.jsx` order)

```jsx
<Header />
<Hero />
<LookingForSection />
<PopularHostels />
<ExploreMapSection />       {/* Map + Mess list combined */}
<WhyAndReviewsSection />    {/* Why HeriNest + Student Reviews combined */}
<NewsletterBanner />
<Footer />
```

---

## 6. Mock Data (drop into `src/data/mockData.js`)

### 6.1 Feature cards ("What are you looking for?")
```js
export const lookingForItems = [
  { title: "Cheapest", subtitle: "Low on budget", icon: "Tag", bg: "bg-success-light", color: "text-success" },
  { title: "Closest to College", subtitle: "Save time & travel", icon: "MapPin", bg: "bg-skyfill", color: "text-brand-blue" },
  { title: "Best Food", subtitle: "Tasty & healthy", icon: "UtensilsCrossed", bg: "bg-orange-light", color: "text-orange" },
  { title: "Best Rated", subtitle: "Top rated by students", icon: "Star", bg: "bg-purple-light", color: "text-purple" },
  { title: "Best Facilities", subtitle: "Comfort & more", icon: "Sofa", bg: "bg-pink-light", color: "text-pink" },
];
```

### 6.2 Hostels
```js
export const hostels = [
  { name: "Green Valley Hostel", rating: 4.4, reviews: 128, distance: "0.6 km", price: 7500, sharing: "2/3 Sharing", food: true, verified: true, image: "/assets/hostel-1.jpg" },
  { name: "Shree Ram Boys Hostel", rating: 4.2, reviews: 96, distance: "0.9 km", price: 6500, sharing: "3/4 Sharing", food: true, verified: true, image: "/assets/hostel-2.jpg" },
  { name: "Heritage Girls PG", rating: 4.6, reviews: 112, distance: "0.4 km", price: 8000, sharing: "2/3 Sharing", food: true, verified: true, image: "/assets/hostel-3.jpg" },
  { name: "Campus Stay", rating: 4.1, reviews: 78, distance: "1.1 km", price: 7000, sharing: "2/3 Sharing", food: true, verified: true, image: "/assets/hostel-4.jpg" },
];
```

### 6.3 Mess / Food
```js
export const messes = [
  { name: "Maa Annapurna Mess", lunch: 60, dinner: 60, monthly: 3000, rating: 4.3, reviews: 89, distance: "600m", type: "Veg", image: "/assets/food-1.jpg" },
  { name: "Student Choice Mess", lunch: 50, dinner: 50, monthly: 2800, rating: 4.1, reviews: 64, distance: "750m", type: "Veg", image: "/assets/food-2.jpg" },
  { name: "Food Villa", lunch: 70, dinner: 70, monthly: 3200, rating: 4.0, reviews: 48, distance: "1.0 km", type: "Veg & Non-Veg", image: "/assets/food-3.jpg" },
];
```

### 6.4 Why HeriNest
```js
export const whyItems = [
  { title: "Verified Listings", subtitle: "Only verified by Heritage students", icon: "ShieldCheck", bg: "bg-success-light", color: "text-success" },
  { title: "Real Reviews", subtitle: "Honest reviews from real students", icon: "Users", bg: "bg-skyfill", color: "text-brand-blue" },
  { title: "Best Prices", subtitle: "Compare and find the best deals", icon: "BadgePercent", bg: "bg-success-light", color: "text-success" },
  { title: "Save Time", subtitle: "All information in one place", icon: "Clock", bg: "bg-gray-100", color: "text-gray-500" },
];
```

### 6.5 Reviews
```js
export const reviews = [
  { name: "Rohit Kumar", course: "B.Tech CSE, 3rd Year", rating: 4.5, text: "Very helpful platform! Found a great hostel near college with good food at reasonable price.", avatar: "/assets/avatar-1.jpg" },
  { name: "Anjali Singh", course: "B.Tech ECE, 2nd Year", rating: 4.2, text: "Mess prices and reviews are very detailed. Saved me a lot of time.", avatar: "/assets/avatar-2.jpg" },
];
```

### 6.6 Footer links
```js
export const footerLinks = {
  quickLinks: ["Home", "Hostels", "Food & Mess", "Map", "Reviews", "Compare"],
  forStudents: ["Add Review", "Suggest Hostel/Mess", "Report Issue", "FAQs", "Contact Us"],
  legal: ["Terms & Conditions", "Privacy Policy", "Disclaimer"],
};
```

### 6.7 Popular search tags
```js
export const popularTags = ["Boys Hostel", "Girls Hostel", "Mess Near Campus", "PG", "Tiffin Service"];
```

### 6.8 Nav items
```js
export const navItems = [
  { label: "Home", icon: "Home", active: true },
  { label: "Hostels", icon: "Building2" },
  { label: "Food & Mess", icon: "Utensils" },
  { label: "Map", icon: "MapPin" },
  { label: "Reviews", icon: "Star" },
  { label: "Compare", icon: "Repeat" },
];
```

---

## 7. Interaction & State Behavior

| Element | Behavior |
|---|---|
| Search input + button | Controlled input; `onSubmit` logs `{query}` to console (stub) |
| Popular tag pill | onClick sets search input value to tag text |
| Hostel/Mess card | `hover:-translate-y-1 hover:shadow-card-hover transition-all duration-200`, cursor-pointer |
| Favorite heart icon | Local `useState` toggle between outline (`text-gray-400`) and filled (`text-red-500 fill-red-500`) |
| "View all" links | `<a href="#">` placeholders, or React Router `<Link to="/hostels">` etc. |
| Newsletter form | Controlled input, basic regex email check, `onSubmit` shows a success toast/inline message (stub) |
| Dark mode toggle | Optional: toggle a `dark` class on `<html>`; not required to fully re-theme, can be non-functional decoration |
| Mobile nav | `<Header>` collapses nav + auth buttons into a hamburger-triggered slide-down/drawer menu below `md` breakpoint |

---

## 8. Assets Needed (with fallback strategy)

If real brand assets aren't provided, use these fallbacks so the agent never blocks on missing files:

| Asset | Fallback |
|---|---|
| Logo glyph | Inline SVG: a rounded-square navy background with a simple white house-outline path, small orange triangle "roof" accent |
| Hero image | `https://source.unsplash.com/800x600/?apartment,building` or any modern-building stock photo |
| 4 hostel images | `https://source.unsplash.com/400x300/?hostel,building` (vary seed) |
| 3 food images | `https://source.unsplash.com/200x200/?indian,thali,food` |
| Map background | Solid `bg-gray-100` with faint grid/road-line SVG pattern overlay (no real map API required) |
| 2 avatars | `https://i.pravatar.cc/100?img=12` / `?img=47` |
| Phone mockup | A simple `<div>` styled as a rounded phone frame (border-radius 24px, dark border) containing a miniature screenshot of the hero section, OR omit if time-constrained |
| Store badges | Simple styled `<div>` badges with Play/Apple icon + text (no need for exact official SVGs) |

### 8.1 Logo SVG (reference implementation)

```svg
<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="36" height="36" rx="8" fill="#1E2A5B"/>
  <path d="M9 20 L18 12 L27 20" stroke="#F5821F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="12" y="19" width="12" height="8" rx="1.5" fill="white"/>
</svg>
```

---

## 9. QA Checklist (verify against the reference screenshot before calling this "done")

- [ ] Header is sticky, white, with logo left / nav center / actions right
- [ ] "Home" nav item shows active underline in blue
- [ ] Hero headline is 3 lines, extra-bold, navy
- [ ] Search bar is a single white rounded container with icon + input + blue button
- [ ] 5 light-blue "Popular" tag pills render in one row (wrap on mobile)
- [ ] Green "Verified by Heritage Students" pill sits below the tags
- [ ] Hero image has 3 floating white badge chips at top-left, mid-right, bottom-right
- [ ] "What are you looking for?" shows 5 icon cards in one row on desktop, each a different accent color
- [ ] "Popular Hostels Near Heritage" shows 4 cards with green "Student Verified" badge + white heart icon on each image
- [ ] Each hostel card shows: name, star+review count, distance, price/month, 2 tag pills
- [ ] Map + legend + colored pins + center "Heritage Institute of Technology" callout render on the left
- [ ] "Open Full Map" blue button sits bottom-left of the map box
- [ ] 3 mess/food list rows render on the right with thumbnail, name, lunch/dinner/monthly price, rating, distance, veg tag
- [ ] "Why HeriNest?" shows 4 icon+title+subtitle items
- [ ] "What Students Say" shows 2 review cards with avatar, name, course, star rating, review text
- [ ] Dark navy banner shows newsletter form (left) and app download badges + phone mockup (right)
- [ ] Footer has 5 columns (brand, quick links, for students, legal, follow us) + centered copyright bar
- [ ] All section backgrounds alternate white → light-gray as specified in Section 2.5
- [ ] Page is responsive: hero stacks, hostel grid drops to 2-then-1 columns, footer stacks on mobile

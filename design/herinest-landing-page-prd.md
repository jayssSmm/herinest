# HeriNest Landing Page — Product Requirements Document (PRD)

## 1. Project Overview

**Product Name:** HeriNest
**Tagline:** "Find Your Perfect Stay Near Heritage"
**Purpose:** A student-focused platform to discover, compare, and review hostels, PGs, and mess/food services near "Heritage" institutions (colleges/universities). This PRD describes a single-page marketing/landing page.

**Goal:** Recreate this landing page pixel-approximate using HTML/CSS/JS (or React + Tailwind CSS). The page is fully responsive but this PRD primarily documents the **desktop layout** (as shown in the reference image), with responsive guidance included.

**Recommended Stack:** React + Tailwind CSS (or plain HTML + Tailwind CDN). Use `lucide-react` or `Font Awesome` for icons. Use placeholder images (Unsplash-style hostel/food images) where real assets aren't supplied.

---

## 2. Design System

### 2.1 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `primary-navy` | `#1E2A5B` | Logo text "Heri", main headings, primary text, icon "H" in logo |
| `primary-navy-dark` | `#16204A` | Hover states on navy elements |
| `accent-orange` | `#F5821F` | Logo text "Nest", logo house icon accents, "Best Food" icon bg |
| `button-blue` | `#2563EB` | Primary buttons (Search, Sign Up, Subscribe), links, active nav underline, price/rating accents |
| `button-blue-hover` | `#1D4ED8` | Button hover state |
| `success-green` | `#16A34A` | "Verified" badges, "Food Available" tags, "Veg" tags, checkmarks |
| `success-green-light` | `#DCFCE7` | Background of green pill tags |
| `star-yellow` | `#F59E0B` | Star rating icons |
| `text-heading` | `#111827` | Section headings (near-black navy) |
| `text-body` | `#4B5563` | Paragraph / description text |
| `text-muted` | `#9CA3AF` | Small metadata text (e.g., "/month", tagline) |
| `bg-white` | `#FFFFFF` | Primary section background |
| `bg-light-gray` | `#F8FAFC` | Alternating section background (Hostels, Explore, Why sections) |
| `bg-hero` | `#EFF3FB` | Hero section background (very light blue-gray) |
| `border-light` | `#E5E7EB` | Card borders, dividers |
| `bg-navy-banner` | `#0F1D42` | "Stay Updated / Download App" dark banner section |
| `purple-accent` | `#7C3AED` | "Best Rated" icon circle |
| `pink-accent` | `#EC4899` | "Best Facilities" icon circle |
| `orange-accent-light` | `#FDBA74` / bg `#FFEDD5` | "Best Food" icon circle bg |
| `blue-icon-bg` | `#DBEAFE` | "Closest to College" icon circle bg |
| `green-icon-bg` | `#DCFCE7` | "Cheapest" icon circle bg |

### 2.2 Typography

- **Font Family:** `Inter` or `Poppins` (Google Fonts) for all text. Headings can use `600–700` weight, body `400–500` weight.
- **Base font-size:** 16px

| Element | Size | Weight | Color |
|---|---|---|---|
| Logo "HeriNest" | 22px | 700 (Bold) | Two-tone: "Heri" navy / "Nest" orange |
| Logo tagline | 11px | 400 | `text-muted` |
| Nav links | 15px | 500 | navy / active = `button-blue` with underline |
| Hero H1 ("New to HeriNest? Find your hostel. Find your mess.") | 40–44px | 800 (Extra Bold) | `text-heading`, line-height 1.2 |
| Hero subtext | 16px | 400 | `text-body` |
| Section H2 (e.g. "What are you looking for?", "Popular Hostels Near Heritage") | 26–28px | 700 | `text-heading` |
| Section subtext | 15px | 400 | `text-muted` |
| Card titles (hostel/mess names) | 17–18px | 600 | `text-heading` |
| Card meta text (distance, reviews) | 13–14px | 400 | `text-body` / `text-muted` |
| Price text | 18px | 700 | `text-heading`, "/month" suffix 13px `text-muted` |
| Pill/tag text | 12–13px | 500 | varies by tag color |
| "View all" links | 14px | 600 | `button-blue` |
| Footer body | 14px | 400 | `text-body` |
| Footer column headings | 15px | 600 | `text-heading` |

### 2.3 Spacing & Layout

- **Max content width:** 1280px, centered, with 24–32px horizontal page padding.
- **Section vertical padding:** 64–80px top/bottom.
- **Grid gutter between cards:** 24px.
- **Border radius:**
  - Buttons/pills: fully rounded (`border-radius: 9999px`)
  - Cards / images / search bar / inputs: `12–16px`
  - Icon circles: `50%`
- **Shadows:** Subtle card shadow `0 2px 8px rgba(0,0,0,0.06)`, slightly elevated on hover `0 6px 16px rgba(0,0,0,0.10)`.
- **Section background alternation (top → bottom):**
  1. Header — white
  2. Hero — `bg-hero` (light blue-gray)
  3. "What are you looking for?" — white
  4. "Popular Hostels Near Heritage" — `bg-light-gray`
  5. "Explore Around You" / "Nearby Mess & Food" — white
  6. "Why HeriNest?" / "What Students Say" — `bg-light-gray`
  7. "Stay Updated" banner — `bg-navy-banner`
  8. Footer — white

---

## 3. Global Components

### 3.1 Header / Navbar (sticky, white background, bottom border, height ~72px)

**Left:** Logo lockup
- Small square icon (rounded corners) containing a stylized "H" / house-roof glyph, navy background with orange roof accent.
- Text "HeriNest" next to icon — "Heri" in `primary-navy`, "Nest" in `accent-orange`, bold, 22px.
- Below logo text (small, 11px, gray): "Find Your Perfect Stay Near Heritage"

**Center:** Nav menu (horizontal, evenly spaced, icon + label each)
1. 🏠 Home *(active — navy text + blue underline indicator)*
2. 📄 Hostels
3. 🍽️ Food & Mess
4. 📍 Map
5. ⭐ Reviews
6. 🔁 Compare

**Right:** Action group
- Circular icon button: moon icon (dark-mode toggle), light gray circle background, subtle border
- "Login" button: white background, `button-blue` border (1.5px), `button-blue` text, rounded-full, padding `10px 20px`
- "Sign Up" button: `button-blue` background, white text, rounded-full, padding `10px 20px`, bold

---

## 4. Section-by-Section Breakdown

### SECTION 1 — Hero

**Background:** `bg-hero` light blue-gray, full width, padding 64px top/bottom.
**Layout:** 2-column grid (Left: text/search ~50%, Right: image ~50%), vertically centered, gap 48px.

**Left Column:**
- H1 heading (3 lines, extra bold, `text-heading`, ~42px):
  - Line 1: "New to HeriNest?"
  - Line 2: "Find your hostel."
  - Line 3: "Find your mess."
- Subtext (gray, 16px): "Know the price before you move in."
- **Search bar** (white rounded pill/rectangle container, height ~56px, shadow):
  - Search icon (magnifying glass) + placeholder text input "Search hostel, mess, area..." (flex-grow)
  - Blue "Search" button (rounded-full or rounded-lg, `button-blue` bg, white text, search icon + "Search" label) docked to the right inside the bar
- **Popular tags row:**
  - Label: "Popular:" (gray, 13px)
  - 5 pill buttons, light blue background (`#DBEAFE`), navy text, small font (13px), rounded-full, spaced 8px apart:
    `Boys Hostel` · `Girls Hostel` · `Mess Near Campus` · `PG` · `Tiffin Service`
- **Verified badge:** green checkmark circle icon + text "Verified by Heritage Students" (green text `success-green`, 13px, medium weight), inside a light green rounded pill background, positioned below tags with top margin.

**Right Column:**
- Large hero photo of a modern hostel/apartment building with landscaped garden, rounded corners (20px), full column width, aspect ratio ~4:3.
- **Floating badge chips** overlaid on top of the image (white rounded-full pill, small shadow, icon + label, positioned absolutely):
  - Top-left: 🏠 "Best Hostels"
  - Middle-right (slightly upper): 🍴 "Affordable Food"
  - Bottom-right: 📍 "Near Campus"

---

### SECTION 2 — "What are you looking for?"

**Background:** white. Padding 64px top/bottom. Center-aligned section header.

**Header:**
- H2: "What are you looking for?" (bold, `text-heading`)
- Subtext: "Find the best option for your needs" (gray, centered below H2)

**Content:** 5-column grid of cards (equal width, gap 20px), each card: white bg, border `border-light`, rounded-2xl, padding 24px, center-aligned content, hover shadow lift.

Each card = circular icon (56px diameter, colored background) + bold title (16px) + gray subtitle (13px):

| Icon Circle Color | Icon | Title | Subtitle |
|---|---|---|---|
| Green bg (`green-icon-bg`), green icon | 🏷️ tag | Cheapest | Low on budget |
| Blue bg (`blue-icon-bg`), blue icon | 📍 pin | Closest to College | Save time & travel |
| Orange bg (`orange-accent-light` bg), orange icon | 🍽️ plate | Best Food | Tasty & healthy |
| Purple bg (`#EDE9FE`), purple icon | ⭐ star | Best Rated | Top rated by students |
| Pink bg (`#FCE7F3`), pink icon | 🛋️ sofa/chair | Best Facilities | Comfort & more |

---

### SECTION 3 — "Popular Hostels Near Heritage"

**Background:** `bg-light-gray`. Padding 64px top/bottom.

**Header row:** H2 "Popular Hostels Near Heritage" (left-aligned) + "View all" link (right-aligned, blue, bold, with chevron).

**Content:** Horizontal row of 4 hostel cards (grid on desktop, gap 20px; carousel with right-arrow nav control visible at far right edge for overflow on smaller screens).

**Each Hostel Card** (white bg, rounded-2xl, shadow-sm, overflow-hidden):
- **Image** (top, ~180px height, full card width, rounded top corners):
  - Green "Student Verified" badge — top-left overlay, small rounded-full pill, white text on green bg, tiny shield/check icon
  - White circular favorite/heart icon button — top-right overlay
- **Card body** (padding 16px):
  - Hostel name (bold, 17px)
  - Star rating row: ⭐ yellow star icon + rating number (bold) + "(N reviews)" in gray, small text
  - Distance row: 📍 pin icon (gray) + "X.X km from Heritage" (gray, 13px)
  - Price row: bold large price "₹X,XXX" + gray "/month" suffix
  - Tag row: two small pills — sharing type (e.g. "2/3 Sharing", light blue bg, navy text) and "Food Available" (light green bg, green text)

**Card data (sample content — 4 cards):**
1. **Green Valley Hostel** — ⭐4.4 (128 reviews) — 0.6 km from Heritage — ₹7,500/month — `2/3 Sharing` `Food Available`
2. **Shree Ram Boys Hostel** — ⭐4.2 (96 reviews) — 0.9 km from Heritage — ₹6,500/month — `3/4 Sharing` `Food Available`
3. **Heritage Girls PG** — ⭐4.6 (112 reviews) — 0.4 km from Heritage — ₹8,000/month — `2/3 Sharing` `Food Available`
4. **Campus Stay** — ⭐4.1 (78 reviews) — 1.1 km from Heritage — ₹7,000/month — `2/3 Sharing` `Food Available`

---

### SECTION 4 — "Explore Around You" (Map) + "Nearby Mess & Food"

**Background:** white. Padding 64px top/bottom. 2-column grid, ~55%/45% split, gap 32px.

#### Left Column — "Explore Around You"
- H3 heading (bold, 20px)
- **Legend row** (horizontal, small colored dot + label, gap 16px):
  - 🔵 Hostels
  - 🟢 Mess & Food
  - 🟠 PG
  - 🟣 Tiffin Service
- **Map container** (light gray map placeholder image/background, rounded-2xl, height ~320px, border):
  - Center: large navy map-pin marker with label callout box "Heritage Institute of Technology" (white rounded box, bold navy text, small shadow, positioned near center pin)
  - Scattered smaller colored pins around the map matching legend colors (blue, green, orange, purple) at various positions representing nearby hostels/mess/PG/tiffin locations
  - Bottom-left overlay button: "Open Full Map" (blue bg, white text, rounded-lg, small, with map icon)

#### Right Column — "Nearby Mess & Food"
- Header row: H3 "Nearby Mess & Food" (left) + "View all" link (right, blue)
- **List of 3 mess/food items**, each row: white card, rounded-xl, padding 12px, flex row, border/shadow-sm, gap 12px:
  - Small square thumbnail image (rounded-lg, ~64x64px) of food
  - Middle content block:
    - Name (bold, 15px)
    - "Lunch ₹XX | Dinner ₹XX" (gray, 13px)
    - "Monthly ₹X,XXX" (gray, 13px)
  - Right-aligned block:
    - ⭐ rating (bold) + "(N)" review count, small
    - Distance (gray, 13px, e.g. "600m")
    - Small tag pill below: "Veg" (green bg/text) or "Veg & Non-Veg" (orange/mixed bg)

**Data (3 rows):**
1. **Maa Annapurna Mess** — Lunch ₹60 | Dinner ₹60 — Monthly ₹3,000 — ⭐4.3 (89) — 600m — `Veg`
2. **Student Choice Mess** — Lunch ₹50 | Dinner ₹50 — Monthly ₹2,800 — ⭐4.1 (64) — 750m — `Veg`
3. **Food Villa** — Lunch ₹70 | Dinner ₹70 — Monthly ₹3,200 — ⭐4.0 (48) — 1.0 km — `Veg & Non-Veg`

---

### SECTION 5 — "Why HeriNest?" + "What Students Say"

**Background:** `bg-light-gray`. Padding 64px top/bottom. 2-column grid, ~45%/55% split, gap 32px.

#### Left Column — "Why HeriNest?"
- H3 heading (bold, 22px)
- 2x2 (or 1x4 row) grid of feature items, each: circular icon (48px, colored bg) + bold title (15px) + gray subtitle (13px), stacked vertically per item, left-aligned or centered:

| Icon | Title | Subtitle |
|---|---|---|
| ✅ green check circle | Verified Listings | Only verified by Heritage students |
| 👤 blue person circle | Real Reviews | Honest reviews from real students |
| 🛡️ teal/green badge circle | Best Prices | Compare and find the best deals |
| 🕐 gray clock circle | Save Time | All information in one place |

#### Right Column — "What Students Say"
- Header row: H3 "What Students Say" (left) + "View all reviews" link (right, blue)
- **2 review cards side-by-side** (grid gap 16px), each: white bg, rounded-2xl, padding 20px, border/shadow-sm:
  - Top row: circular avatar photo (48px) + name (bold, 15px) + course/year subtext (gray, 13px), stacked next to avatar
  - Star rating row (yellow stars + numeric rating, e.g. "4.5")
  - Review text paragraph (gray, 14px, 2–3 lines)

**Data:**
1. **Rohit Kumar** — B.Tech CSE, 3rd Year — ⭐4.5 — "Very helpful platform! Found a great hostel near college with good food at reasonable price."
2. **Anjali Singh** — B.Tech ECE, 2nd Year — ⭐4.2 — "Mess prices and reviews are very detailed. Saved me a lot of time."

---

### SECTION 6 — "Stay Updated" / "Download Our App" Banner

**Background:** `bg-navy-banner` (dark navy `#0F1D42`), full width, padding 40px vertical. 3-column layout: Newsletter (left, ~40%) | Divider | App download (right, ~40%), with a phone mockup image on the far right.

**Left block:**
- "Stay Updated" (white, bold, 20px)
- "Subscribe to get updates on new hostels, mess and best deals." (light gray/blue-gray, 14px)
- Inline form: white rounded input "Enter your email" + blue rounded "Subscribe" button next to it

**Right block:**
- "Download Our App" (white, bold, 18px)
- "Coming Soon on" (gray, 13px)
- Row of two store badges: "Google Play" badge (black rounded rectangle, Play icon) and "App Store" badge (black rounded rectangle, Apple icon)
- Phone mockup image (illustration of a smartphone displaying the HeriNest app home screen) anchored to the far right, slightly overflowing the banner bottom edge

---

### SECTION 7 — Footer

**Background:** white. Padding 48px top, 24px bottom. Top border divider above copyright bar.

**Layout:** 5-column grid: Brand block (wider) | Quick Links | For Students | Legal | Follow Us

**Brand block (left):**
- Logo icon + "HeriNest" wordmark (same two-tone styling as header)
- Tagline: "Find Your Perfect Stay Near Heritage" (gray, small)
- Description line: "A platform by Heritage students, for Heritage students." (gray, small)

**Quick Links column** (heading bold + list, gray link text, 14px):
Home · Hostels · Food & Mess · Map · Reviews · Compare

**For Students column:**
Add Review · Suggest Hostel/Mess · Report Issue · FAQs · Contact Us

**Legal column:**
Terms & Conditions · Privacy Policy · Disclaimer

**Follow Us column:**
Row of 4 circular colored social icon buttons: Instagram (gradient pink/orange), Facebook (blue), YouTube (red), LinkedIn (blue) — each ~36px circle, white icon glyph.

**Bottom copyright bar:** centered, thin top border, gray small text (13px): "© 2025 HeriNest. All rights reserved."

---

## 5. Responsive Behavior

- **Desktop (≥1024px):** Layout exactly as described above (multi-column grids).
- **Tablet (640px–1023px):**
  - Hero becomes stacked (text on top, image below).
  - "What are you looking for?" grid: 3 columns, wrap to 2nd row.
  - Hostel cards: 2 per row.
  - "Explore Around You" + "Nearby Mess & Food": stack vertically.
  - "Why HeriNest?" + "What Students Say": stack vertically.
  - Nav links may collapse into a hamburger menu.
- **Mobile (<640px):**
  - Header: logo + hamburger menu icon (nav links, Login/Sign Up move into a slide-out drawer).
  - Hero H1 font size reduces to ~28px; search bar and tags stack; hero image full width below text.
  - Feature/icon cards ("What are you looking for", "Why HeriNest") become 1–2 column grid.
  - Hostel cards and mess list items become single column, full width, stacked.
  - Map section: full width, list stacks below map.
  - Newsletter banner: stacks vertically (Stay Updated block, then Download App block, then phone image centered below).
  - Footer columns stack vertically, centered text.

---

## 6. Interactive States & Behavior Notes

- Nav "Home" link shows active state with a short blue underline bar beneath it; other links are plain navy text that turns `button-blue` on hover.
- All buttons have hover states: `button-blue` buttons darken slightly (`button-blue-hover`); outline buttons fill with light blue background on hover.
- Hostel/Mess cards lift slightly (`translateY(-4px)`) and increase shadow on hover, cursor pointer (clickable → detail page, out of scope for this PRD).
- Heart/favorite icon on hostel card toggles fill color (outline gray → filled red/pink) on click.
- Dark-mode toggle icon (moon) — icon can swap to sun; actual dark theme implementation is optional/stretch goal.
- Search input is a controlled text field; "Search" button triggers a search action (route/filter — logic out of scope, stub with placeholder function).
- Popular tag pills act as quick-filter buttons — on click, populate the search input with that tag's value.
- "View all" links are simple anchor/router links to their respective listing pages (e.g., `/hostels`, `/reviews`).
- Newsletter email input + Subscribe button: basic client-side email validation, stub submit handler.

---

## 7. Asset List (Placeholders Needed)

| Asset | Description | Suggested Source |
|---|---|---|
| Hero building photo | Modern multi-story hostel building exterior with garden | Unsplash "modern apartment building" |
| 4x Hostel thumbnail photos | Exterior building shots | Unsplash "hostel/apartment building" |
| 3x Food thumbnail photos | Indian thali/mess food images | Unsplash "indian thali food" |
| Map background | Light stylized map graphic/screenshot | Static map image or map illustration |
| 2x Avatar photos | Student headshots (male, female) | Unsplash portrait / avatar placeholder generator |
| Phone mockup with app screen | Smartphone frame graphic showing app UI | Design mockup / device frame generator |
| Google Play & App Store badges | Official badge assets | Official Google/Apple badge SVGs |
| Social icons | Instagram, Facebook, YouTube, LinkedIn glyphs | Icon library (lucide/font-awesome/simple-icons) |
| Logo icon | Stylized "H"/house-roof glyph mark | Custom SVG (navy + orange) |

---

## 8. Implementation Notes for AI Coding Agent

1. Build as a single scrollable page (`index.html` / `App.jsx`) composed of the 7 sections above as separate components: `Header`, `Hero`, `LookingForSection`, `PopularHostels`, `ExploreMap`, `WhyHeriNest`, `NewsletterBanner`, `Footer`.
2. Use Tailwind CSS utility classes matching the tokens in Section 2 (define custom colors in `tailwind.config.js` using the hex values from the palette table).
3. Use CSS Grid/Flexbox for all layouts — no absolute positioning except for floating badge chips on the hero image and map pins.
4. All card components should be reusable (`HostelCard`, `MessCard`, `ReviewCard`, `FeatureIconCard`) accepting props for the data fields listed in each section's sample data.
5. Populate all sample text/numbers exactly as given in the tables above — this is placeholder content mimicking a real student housing directory near a "Heritage" institute.
6. Keep the whole page content static/functional with mock data (no backend required) unless otherwise instructed — all "View all", "Search", "Subscribe", "Login/Sign Up" actions can be stubbed as no-op handlers or console logs.
7. Ensure accessibility: semantic HTML tags (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`), alt text on all images, sufficient color contrast for text.

# Dialogika — Design System & Website Remake Brief

## 1. Brand Overview

**Dialogika** is an Indonesian public speaking and communication training academy ("rumah perubahan" for communication skills). It offers intensive classes for adults, kids, private coaching, and corporate training — online and offline in Yogyakarta, Jakarta, Tangerang Selatan, and Surabaya.

- **Primary audience:** Indonesian adults (18–40) who want to build confidence for careers, presentations, and daily communication; parents looking for kids' public speaking classes; companies/universities needing corporate training.
- **Proof points:** 1000+ alumni, 5.0 Google Review rating, 100+ partner institutions (UGM, UI, UII, UAD, UIN Sunan Kalijaga, Amikom, Mercu Buana, MNC, Pertamina Drilling, UNM, Polita), classes run for one full month, repeat guarantee ("Garansi Mengulang"), certificate included.
- **Language:** All UI copy in natural, friendly Indonesian. English only for established brand slogans (e.g., "Unleash Your Full Potential").
- **Personality:** Warm, confident, mentor-like, grounded, aspirational without being flashy. Feels like a trusted mentor who makes you brave enough to speak.

## 2. Brand Identity

- Use the existing **DIALOGIKA** wordmark logo: "DI" and "A" in a blue gradient with a profile silhouette inside the "A", "LOGIKA" in dark charcoal. Do not redraw or restyle the logo. Place it on white or deep navy backgrounds (use white logo version on navy).
- The current site is a generic, dated Bootstrap template with mixed fonts and 4 icon libraries. The remake must feel like a modern, premium Indonesian education brand: clean, editorial, spacious, conversion-focused.

## 3. Color Palette

Use these tokens consistently (light mode only for now):

- **Navy (primary / headings, dark sections):** `#0B2B6A`
- **Brand Blue (primary actions, links, accents):** `#0F61A8`
- **Bright Blue (hover, gradients, highlights):** `#1C84E3`
- **Sun Yellow (main CTA accent, badges, highlights):** `#F9C72E`
- **Soft Yellow tint (badge backgrounds):** `#FEF3C7`
- **Sky tint (section background):** `#F1F7FD`
- **White (cards, surfaces):** `#FFFFFF`
- **Ink (body text):** `#1A2233`
- **Muted text:** `#5B6475`
- **Border / divider:** `#E2E8F0`
- **Success / guarantee green:** `#0E9F6E`

Color usage rules:
- Deep navy for dark bands (stats, final CTA, footer) and headings; brand blue for primary buttons, links, icons; yellow for high-priority CTAs and small highlights only (never large yellow backgrounds).
- Backgrounds alternate between white and `#F1F7FD`. Maximum 2 accent colors visible in one section.
- Text contrast must meet WCAG AA (white text only on navy/blue; ink text on yellow/white).

## 4. Typography

- **Headline font:** Plus Jakarta Sans (Bold/ExtraBold, tight letter-spacing, large editorial scale).
- **Body font:** Inter (Regular/Medium, 16–18px, line-height 1.6).
- **Labels/eyebrows:** Inter or Plus Jakarta Sans, 12–13px, uppercase, letter-spacing 0.08em, semibold.
- Scale: Display 56–64px (desktop) / 36–40px (mobile); H2 36–40px / 28px; H3 22–24px; body 16–18px; caption 13–14px.
- Headlines should be short and punchy, max 2 lines on desktop.

## 5. Layout & Shape

- Max content width: 1200px, 12-column grid, 24px gutters.
- Vertical section rhythm: 96px desktop / 64px mobile padding.
- Corner radius: 16px for cards, 12px for buttons and inputs, full pill for badges/chips.
- Buttons: primary = brand blue `#0F61A8` with white text; CTA emphasis = sun yellow `#F9C72E` with navy text; secondary = white with navy border.
- Cards: white surface, 1px `#E2E8F0` border, soft shadow (`0 8px 24px rgba(11,43,106,0.08)`), image top with 16:10 ratio.
- Icons: one consistent line-icon set (Lucide style), 20–24px, brand blue.
- Imagery: real class photos of diverse Indonesian participants and mentors — energetic, warm, smiling, speaking on stage or in a bright classroom. Avoid generic Western stock photos.

## 6. Key Components

1. **Navbar:** white, sticky, subtle shadow on scroll. Left: Dialogika logo. Center: Program, Kota, Testimoni, Artikel, Tentang. Right: "Konsultasi Gratis" primary button (WhatsApp icon).
2. **Hero:** two-column. Left: eyebrow pill "Pelatihan Public Speaking #1 di Indonesia", H1 "Bangun Rasa Percaya Diri, Mulai dari Nol.", supporting paragraph, primary CTA "Konsultasi Gratis via WhatsApp" + secondary CTA "Lihat Program", trust row (Google 5.0 rating, 1000+ Alumni, 4 Kota, Garansi Mengulang). Right: real class photo collage with two small floating cards (Google rating card; "Batch Baru Dibuka" schedule card).
3. **Partner marquee:** "Dipercaya oleh 100+ institusi & kampus" with grayscale logos in a single scrolling row.
4. **Program cards:** image, badge (Best Selling / Best Choice / New Program / Hot Program in a pill), title, short one-line description, city or mode pills (e.g., Yogyakarta, Online, Garansi), arrow link. Hover lifts card slightly.
5. **Value prop cards:** 4 icon cards — Membuka Mindsets Baru, Berjalan Sebulan, Garansi Mengulang, Sertifikat Public Speaking.
6. **Testimonial cards:** quote, 5-star row in yellow, reviewer name, subtle "Google Review" tag, "Lihat semua ulasan" link.
7. **Stats band:** deep navy background, big white numbers (100+ Total Kelas, 98% Kepuasan Klien, 1000+ Total Member, 20+ Mentor), yellow accent line.
8. **Gallery strip:** 4–5 rounded photo tiles with short labels (Online Class, Offline Class, Kelas Anak, Corporate Class).
9. **Article cards:** image, category tag, title, "Baca artikel" link.
10. **FAQ accordion:** clean rows with plus/minus icon, one item open by default.
11. **City cards:** 4 cards with city name, short venue note, "Lihat jadwal" link.
12. **Final CTA band:** blue-to-navy gradient, heading "Siap tampil lebih percaya diri?", subcopy, yellow WhatsApp CTA button.
13. **Footer:** navy background, logo (white), short description, columns (Program, Kota, Perusahaan, Kontak), contact info (WhatsApp 0851-6299-2597), social icons, copyright line.
14. **Floating WhatsApp button:** bottom-right on desktop; on mobile use a slim sticky bottom CTA bar ("Konsultasi Gratis via WhatsApp").

## 7. Homepage Information Architecture (top to bottom)

1. Navbar
2. Hero (headline: "Bangun Rasa Percaya Diri, Mulai dari Nol." / sub: "Unleash Your Full Potential by Mastering the Art of Public Speaking. Pelatihan intensif bersama mentor berpengalaman — online & offline di Yogyakarta, Jakarta, Tangerang Selatan, dan Surabaya.")
3. Partner logo marquee
4. Programs grid ("Pilih Kelas yang Cocok untukmu") with filter chips (Semua, Offline, Online, Anak, Privat, Korporasi) and 8 cards:
   - First Class — Best Selling — Offline — Yogyakarta · Tangerang · Surabaya
   - First Kids — Offline — Yogyakarta · Tangerang · Surabaya
   - Basic Class — Best Choice — Online · Discount · Garansi
   - Kids Plus — New Program — Online · Promo · Garansi
   - First Private — New Program — Yogyakarta · Tangerang · Surabaya
   - Corporate — Hot Program — In House · Certified · Garansi
   - Kids Play — Hot Program — Online · Discount
   - Kids Plus Private — Hot Program — Online · Discount
5. "Alasan Memilih Dialogika" value props (4 cards)
6. About strip ("Rumah perubahan untuk meningkatkan skill komunikasi") with photo + mini stats + "Selengkapnya" link
7. Testimonials ("Positive Feedback") — 6 cards using real reviews: Fahdina Haqqi (First Class), Fahmi Rosdiana (struktur latihan berbicara), Yanie Virgo (kelas anak), Nadya Nayla Putri (percaya diri), Kaori Azzahra (transformasi komunikasi), Almaas Tifani (teknik vokal & intonasi)
8. Stats band (100+ Total Kelas, 98% Kepuasan Klien, 1000+ Total Member, 20+ Mentor)
9. Gallery "Suasana Belajar" (4–5 tiles)
10. Articles ("Just Read" / Artikel & Tips) — 3 cards
11. FAQ (5 questions: cocok untuk pemula? berapa lama program? online atau offline? bagaimana garansinya? bagaimana cara mendaftar?)
12. Venue / kota (Yogyakarta, Jakarta, Tangerang Selatan, Surabaya)
13. Final CTA band
14. Footer + floating WhatsApp CTA

## 8. Tone & Copy Rules

- Friendly, direct, confident Indonesian ("kamu" address for adults, "anak Anda" for parents).
- Lead with outcomes: percaya diri, berani tampil, komunikasi jelas, karir naik.
- Keep paragraphs short (max 2–3 lines). Use concrete numbers and proof.
- Never use lorem ipsum or placeholder text — write real, natural Indonesian copy.
- Avoid template clichés, emoji spam, and walls of text.

## 9. Responsive & Accessibility

- Mobile-first: single column, 20px side padding, 44px minimum tap targets, sticky WhatsApp CTA bar at bottom.
- All interactive elements need visible focus states; images need meaningful alt text.
- Keep the page fast: avoid heavy carousels; use marquee only for partner logos; testimonials displayed as a responsive grid or simple horizontal scroll.

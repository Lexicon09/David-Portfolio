# Build plan — Ogunsomi Mayowa Personal Brand Website

Based on [PRD.md](file:///c:/Users/HP/OneDrive/Desktop/Machala/docs/PRD.md). Tick phases off as they're done.

## How we work
- One phase at a time. Don't start the next phase until you say so.
- At the end of each phase: run the app, tell you what to check, and stop.
- Commit after each phase passes.

---

## User flows

### Flow 1: Visitor lands & checks credibility
1. Visitor opens the website from a referral, Twitter, WhatsApp, or social profile.
2. Sees the styled **OM** logo, Ogunsomi Mayowa's sales & investment headline, the subtle *"Founder of SALIN"* line, and **Book a Call** / **Send an Inquiry** buttons.
3. Scrolls through the Proof Bar (key metrics & client logos), About section (sales & investment narrative + optional one-line trading note), and 2–4 Selected Work case studies (Challenge → Approach → Result).
- If the visitor is on a cheap Android phone or slow data: text, logos, and layout still load quickly and fit cleanly with no sideways scrolling.

### Flow 2: Visitor watches a curated video
1. Visitor scrolls to the Curated Media section showing 10 video cards with lightweight thumbnail images.
2. Visitor taps/clicks a video thumbnail.
3. The direct video file loads and plays in place.
4. Optionally, visitor clicks the link to his full 50+ video channel.
- If the visitor does not click play: no video files are downloaded in the background.
- If a video file fails to load: show a simple "Video couldn't load — try again" message *(suggested)*.

### Flow 3: Visitor books a call
1. Visitor clicks any **Book a Call** button (in the Hero or elsewhere on the page).
2. Opens Ogunsomi Mayowa's Calendly booking page.
- If Calendly fails to open or the link isn't set yet: show a fallback note pointing to the inquiry form below *(suggested)*.

### Flow 4: Visitor sends an inquiry
1. Visitor scrolls to the Inquiry Form before the footer.
2. Fills in **Name**, **Company Name**, **Email**, and **Message**.
3. Clicks **Send**.
4. The server sends the inquiry privately to Ogunsomi Mayowa's email and shows a confirmation message *(suggested)*.
- If a required field is empty or the email is invalid: highlight the missing/invalid field and don't send.
- If sending fails on the server: show a clear error message so the visitor can retry without losing what they typed *(suggested)*.

### Flow 5: Visitor checks social profiles
1. Visitor scrolls to the Contact & Socials area.
2. Clicks a social profile link to open Ogunsomi Mayowa's profile.

---

## Pages
- `/` — Ogunsomi Mayowa's personal brand home page (Hero with styled OM logo & dual CTAs, Proof Bar, About, Selected Work / Case Studies, Curated Media, Pre-Footer Inquiry Form, Contact & Socials).

*(No other pages, logins, or dashboards are in version one.)*

---

## Data plan

No database or user accounts are needed in version one. Content on `/` is static, and inquiry submissions are emailed directly to Ogunsomi Mayowa.

### Inquiry submission (emailed, not stored in a database)
- `name` (required)
- `company_name` (required)
- `email` (required, valid email format)
- `message` (required)

### Curated site content (static in v1, no CMS)
- **Proof Bar:** key metrics and client/partner logos (demo data until client assets are provided).
- **Case Studies:** 2–4 cards with Challenge, Approach, Result (demo data until client assets are provided).
- **Curated Media:** 10 items, each with title, lightweight thumbnail image, and direct video file URL.

### Who can see what
- Any visitor can view the public page and play the 10 curated videos.
- Inquiry submissions go privately to Ogunsomi Mayowa's email; no visitor can see another visitor's inquiry.
- Email-sending API keys/credentials stay strictly on the server and never appear in frontend code.

---

## Phases

### Phase 1 — Skeleton
**Goal:** The project runs locally and has a live preview address.
**Build:**
- [x] Project created (stack: Next.js + Tailwind CSS for fast static pages and a server route for the inquiry email).
- [x] Minimal placeholder home page live locally at `http://localhost:3000`.
**Check:** Open the live preview URL on your phone and laptop and confirm the placeholder page loads cleanly.

### Phase 2 — Styled "OM" Logo, Hero, Proof Bar, About & Case Studies
**Goal:** The full credibility narrative and layout work on mobile and desktop using demo data.
**Build:**
- [ ] Design and add the professional styled **OM** monogram/logo for Ogunsomi Mayowa.
- [ ] Build the Hero section (sales & investment positioning, subtle *"Founder of SALIN"* line, **Book a Call** and **Send an Inquiry** buttons).
- [ ] Build the Proof Bar (demo metrics and client/partner logos).
- [ ] Build the About section (sales & investment narrative + optional one-line trading note).
- [ ] Build Selected Work (2–4 Challenge → Approach → Result case studies with demo data).
**Check:** Open the page on a phone and desktop; verify the styled OM logo looks professional, there is no sideways scrolling, and you can scan who he is and his track record in under a minute.

### Phase 3 — Curated Media (10 Direct Videos)
**Goal:** Visitors can browse 10 video thumbnails and play direct video files on click without slowing down initial page load.
**Build:**
- [ ] Build the 10-video Curated Media section using lightweight thumbnail facades (video files only load when clicked).
- [ ] Add the link to his full 50+ video channel (placeholder URL until provided).
**Check:** Open the page on mobile data; verify initial load is fast (no videos pre-downloading) and clicking a thumbnail plays the video smoothly.

### Phase 4 — Book a Call, Inquiry Form & Socials
**Goal:** Dual conversion paths and social links work end-to-end with server-side email delivery.
**Build:**
- [ ] Wire all **Book a Call** buttons to Ogunsomi Mayowa's Calendly page (placeholder URL until provided).
- [ ] Build the pre-footer Inquiry Form (**Name**, **Company Name**, **Email**, **Message**) with validation, confirmation/error states *(suggested)*, and basic spam protection *(suggested)*.
- [ ] Add the server-side email handler (keeping secret keys off the frontend).
- [ ] Add Contact & Socials profile links.
**Check:** Click **Book a Call** to verify it opens Calendly; submit a test inquiry and verify the confirmation message appears and the email arrives; submit with a blank field to verify validation works.

### Phase 5 — Final Content Swap & Mobile/Slow-Data Check
**Goal:** Replace all demo/placeholder items with real client assets and verify launch readiness.
**Build:**
- [ ] Swap in real metrics, client logos, and 2–4 case studies.
- [ ] Swap in the 10 exported direct video files + thumbnails and the 50+ video channel URL.
- [ ] Set the final Calendly URL, receiving email address, and social profile URLs.
- [ ] Test on a cheap Android phone / throttled slow connection and verify all links, videos, and form delivery.
**Check:** Open the live site on your phone, play a video, click **Book a Call**, and send a real test inquiry—confirm everything looks right and arrives in the inbox.

---

## Later (not in this plan)
- Dedicated website or web app for **SALIN** (Sales + Investment).
- CMS or self-serve video management dashboard.
- Embedding all 50+ videos directly on the site.
- Regulatory/compliance disclaimers.

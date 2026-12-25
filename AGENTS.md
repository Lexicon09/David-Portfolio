# Ogunsomi Mayowa — Personal Brand Website

A personal brand credibility hub for Ogunsomi Mayowa (sales and investment expert, Founder of SALIN), built for startup founders and early-stage investors/VCs to verify his track record in under a minute and book a call or send an inquiry.
Full details: `docs/PRD.md`. Build order: `docs/BUILD-PLAN.md`.
Read both before starting any work.

## Rules
- Plan before coding. Tell me the plan and wait for my approval before changing files.
- One phase of `docs/BUILD-PLAN.md` at a time. Stop at the end of a phase and tell me what to check.
- Don't add features that aren't in `docs/PRD.md`. Ask me instead.
- Don't invent real client metrics, logos, case studies, or contact links—use clearly labeled demo data until provided, or ask me.
- Never put secret keys (such as email-sending credentials) in frontend code.
- Must work cleanly on a cheap Android phone on slow data (no sideways scrolling; video files must only load when clicked).

## Current decisions
- **SALIN separation:** Keep SALIN strictly as a subtle credibility mention (*"Founder of SALIN"*). Do not build a SALIN website or web app in v1.
- **Trading:** Keep trading strictly as an optional, minor one-line off-the-clock note in the About section (with **Trader** & **Author** included in the Hero role strip: Sales, Investor, Trader, Author).
- **Media:** Display 10 curated direct-hosted video files with click-to-play thumbnail facades (no YouTube embed, no CMS, no embedding all 50+ videos). *(Hero background ambient video is separate from the 10 curated click-to-play videos.)*
- **Conversion:** **Book a Call** buttons link to Calendly; the pre-footer inquiry form collects Name, Company Name, Email, and Message and sends submissions to his email.
- **Logo:** Design a professional styled **OM** initials logo for Ogunsomi Mayowa in Phase 2.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# CLAUDE.md

Website for **Aqmer – Maths & Physics Tutor**. Astro 7 + Tailwind 4, one static page plus two legal pages.

## The one goal

Get a Dubai parent, who opened the link on their phone from a WhatsApp group, to **send a WhatsApp message**. Everything on the page either builds the trust to do that or removes a reason not to. UK and Superprof visitors are secondary.

Before adding anything, ask: does this make a parent more likely to message? If not, leave it out.

## Where things live

- `src/data/site.ts`: all content you'll change (WhatsApp number, prices, results, subjects, testimonials, photo, permit number, legal details). Start here.
- `src/pages/index.astro`: the page, section by section, with a comment on why each section exists.
- `src/components/`: `WaButton` (every WhatsApp link), `ExamCard` (the red-pen marked answer), `Avatar` (photo, or nothing), `LegalPage`.
- `src/styles/global.css`: fonts, colour tokens, ruled-paper lines.
- `docs/research.md`: the evidence. Rule numbers below cite its findings (F1–F18) and patterns (P1–P7).

## Design rules and why

1. **Mobile first, and the first phone screen does the job.** Headline, the A-level and GCSE grade lines, one line of method and the WhatsApp button must all show on a 390 px wide screen without scrolling. *Why:* about 70% of UAE traffic is mobile and all WhatsApp-group traffic is (F1, F3); most attention stays in the first screen (F5).
2. **One action: WhatsApp click-to-chat with a pre-filled message.** No contact form. Email is a small fallback at the bottom. *Why:* about 90% of the UAE uses WhatsApp (F2) and the visitor is already in it. Agencies use forms to match tutors (P3); a solo tutor doesn't need to. The template ("Year __, studying __, board __") gets you what you need to reply fast.
3. **All WhatsApp links go through `WaButton`** (or carry `data-wa` + `data-msg`). *Why:* it keeps the link format, message and source tracking consistent.
4. **Sticky WhatsApp bar at the bottom on mobile**, hidden while another WhatsApp button is visible. *Why:* half of phone use is one-thumbed and the bottom is easiest to reach (F4); a sticky mobile CTA lifted sales 25% in one test (F13). Hiding it avoids two identical buttons on screen.
5. **No navigation menu.** *Why:* fewer exits from a single-goal page (F14). The page is short enough to scroll.
6. **Show prices, with block totals worked out.** *Why:* hidden prices lose visitors and trust (F11); 15 of 17 competitor sites show prices (P1); our rates sit between offshore tutors and Dubai agencies, which helps (see research §6).
7. **Lead with grades, laid out as a results statement.** Specific and checkable: subject, board, grade. Keep "Certificates available to see on request" only if true. *Why:* student tutors win on grades and recency (F8, P6); checkable proof builds credibility (F18) and contrasts with inflated agency claims (P7).
8. **Show the method, don't describe it.** The red-pen marked answer (M1/A1/A0), the 60-minute lesson ruler and the example WhatsApp update stay. *Why:* "I teach the mark scheme" and parent updates are the differentiators, and updates are standard in Dubai (P5), so they have to be shown to stand out.
9. **A real photo or none.** Set `site.photo` to a real, recent photo. Never a stock photo, illustration, AI image or placeholder face. *Why:* real faces lift trust (F15); stock and placeholders read as fake.
10. **Never invent proof.** No made-up testimonials, stats, review counts, results or "families helped". The testimonials section stays hidden until `testimonials` has real entries (first name + role only, with written permission). Ask after lesson 4 and after mocks: the first five reviews matter most (F16).
11. **Honest limits are part of the pitch.** Keep "Can you guarantee a grade? No", "not affiliated with the school", the Germany time-zone note, and the NEA rules note. *Why:* upfront disclosure is a core trust factor (F11, F18).
12. **Short, plain British English.** Short sentences, everyday words, UK exam terms (Year 11, A-level, mark scheme). No em dashes, no buzzwords ("unlock", "tailored", "journey", "seamless"), no emoji. (The one ":)" in the example WhatsApp update is Aqmer's choice and stays: it is how a real message reads.) *Why:* simpler copy converts better on education pages (F12) and avoids the AI-written feel (research §5).
13. **Keep the look human, not template.** Exam-paper palette (paper, ink, red pen); green only on WhatsApp actions; Source Serif headings; Caveat handwriting only for examiner marks; rules and tables instead of card grids; no gradients, glows, purple, icon grids or tick-bullet lists. *Why:* research §5.
14. **Fast.** No JS framework, no images above the fold, two subset fonts (~28 KB), one small inline script. Budget: under 60 KB total, Lighthouse mobile 95+ on all four scores. Current: 43 KB, 100/100/100/100. *Why:* F6.
15. **The link preview is the ad.** `previewTitle`, `previewDescription` and `public/og.jpg` are what parents see in the group chat before they tap. Keep the image 1200×630, under 300 KB, with the grades readable at thumbnail size. *Why:* F7.
16. **Accessible.** WCAG AA contrast (tokens in `global.css` are checked), tap targets ≥ 48 px, real headings in order, `<details>` for the FAQ, visible focus ring, respects reduced motion.
17. **No cookies, analytics or trackers.** Lead source comes from `?src=` links (see README). *Why:* no cookie banner needed under GDPR (Aqmer runs the business from Germany), and nothing slows the page.
18. **Legal pages stay.** Impressum (§ 5 DDG) and privacy notice are required because the business is run from Germany.

## Copy facts (don't drift from these)

- A-levels: A* Maths (Edexcel), A* Further Maths (Edexcel), A* Physics (AQA), A* Computer Science (AQA, full-marks NEA), A* EPQ. GCSEs all 9s except an 8 in English Literature. SAT 1510 (Math 800).
- King's School Al Barsha graduate, certified peer tutor/mentor there. Not affiliated with the school: never imply otherwise.
- Electrical Engineering student, Hochschule Karlsruhe, Germany.
- Subjects: Maths, Further Maths and Physics (GCSE, IGCSE, A-level, IAL), Computer Science (GCSE, IGCSE, A-level incl. NEA), Chemistry and Biology (GCSE, IGCSE). Other subjects on request. Maths and Physics stay the headline.
- Audience: GCSE and A-level weighted equally (Aqmer sees GCSE parents as a big market). Include students who find Maths or Physics hard, not just high achievers. Describe how he explains (small steps, worked examples, checking understanding) rather than claiming to be "really good" at it.
- Boards: AQA, Edexcel, OCR and Cambridge (CAIE), other boards on request. Don't say on the site that Aqmer reads up on a board before lessons; just list the boards.
- Prices: AED 150/hour GCSE/IGCSE, AED 180/hour A-level/IAL, blocks of 4 or 8; pay-as-you-go +AED 20. Free 20-min consultation + written plan within 24h; half-price first lesson as the alternative. 24h cancellation; block lessons roll over one month.
- Never promise grades. Never claim a permit or qualification not yet held.

## Commands

- `npm install` then `npm run dev` (http://localhost:4321)
- `npm run build` then `npm run preview` to check the production build

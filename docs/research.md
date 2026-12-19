# Research behind the site design

Researched 19–20 December 2026. Single goal: **the most WhatsApp enquiries from Dubai parents who open the link on a phone, usually from a WhatsApp community group.** UK and Superprof visitors are secondary.

Every design rule in `CLAUDE.md` points back to a numbered finding here.

## 1. Who arrives, and on what

| # | Finding | Source |
|---|---|---|
| F1 | 69.8% of UAE web traffic is from phones (Nov 2026). Visitors tapping a link inside WhatsApp are on a phone by definition. | [StatCounter, UAE platform share](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/united-arab-emirates) |
| F2 | WhatsApp reaches about 90% of the UAE population. | [Infobip WhatsApp statistics 2026](https://www.infobip.com/blog/whatsapp-statistics) |
| F3 | About 85% of traffic to education landing pages is mobile; tutoring pages convert at a median 4.9%. | [Unbounce Conversion Benchmark Report, education](https://unbounce.com/conversion-benchmark-report/education-conversion-rate/) |
| F4 | 49% of people use their phone one-handed with the thumb, so the bottom of the screen is the easiest place to tap. | [Hoober, UXmatters, Feb 2013 (1,333 observations)](https://uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php) |
| F5 | 57% of viewing time is above the fold and 74% in the first two screens. | [Nielsen Norman Group, 2018](https://www.nngroup.com/articles/scrolling-and-attention/) |
| F6 | 53% of mobile visits are abandoned if a page takes over 3 seconds to load. | [Google, Sept 2016](https://blog.google/products/admanager/the-need-for-mobile-speed/) |
| F7 | WhatsApp builds the link preview from `og:title`, `og:description` (about 80 characters shown) and `og:image` (under 600 KB, at least 300 px wide). The `<head>` must sit in the first 300 KB of HTML. | [Meta, WhatsApp link previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/) |

## 2. How parents choose a tutor

| # | Finding | Source |
|---|---|---|
| F8 | Parents value tutors who know the marking criteria. Some choose young or student tutors as role models, judged on subject ability rather than teaching qualifications. Attention to their own child matters most. (60 parent interviews, England.) | [Holloway et al., British Educational Research Journal, 2025](https://discovery.ucl.ac.uk/id/eprint/10216416/) |
| F9 | UAE parents mostly find tutors through friends' recommendations, and cheap offshore online tutors (from about AED 30–40 an hour) are a real alternative. | [Khaleej Times, 6 Feb 2024](https://khaleejtimes.com/uae/education/online-tutorials-from-dh30-uae-parents-embrace-cost-effective-options-from-home-countries) |
| F10 | Red flags parents are told to watch for: no stated exam board, vague "maths expert" profiles, no trial, pressure to prepay a long package. | [Tutopiya, parent guide (marketing article)](https://www.tutopiya.com/blog/parent-online-tuition/uae/how-parents-choose-online-tutor-uae/) |

## 3. What successful tutoring sites and profiles do

Sites and profiles reviewed (Dec 2026):

| Site | Type | Prices shown? | Main action | Notable pattern |
|---|---|---|---|---|
| [Unitors](https://unitors.com/math-tutor-dubai/) | Dubai agency | Yes: AED 799/month for 8 online sessions (Grade 10–12: AED 999) | Request form; WhatsApp secondary with prefilled text | "MOHRE Licensed" in header; 4.9 Google rating; free consultation |
| [TutorChase Dubai](https://www.tutorchase.com/maths/dubai-1) | UK agency, Dubai page | Yes: from AED 230/hour; says Dubai maths runs AED 187–375 | Two-step form + WhatsApp | 925 reviews; Oxford testimonial |
| [The Profs, Dubai](https://www.theprofs.co.uk/tutors-in-dubai/) | UK agency | Yes: £60/hour school level | 8-step form | Heavy stats, some inconsistent (94% vs 92%) |
| [Tutopiya Dubai](https://www.tutopiya.com/tutors/dubai/) | Online agency | Yes: from AED 90/hour | Free trial | Names Dubai schools; no WhatsApp |
| [++Tutors UAE](https://www.plusplustutors.com/a-level/subjects/a-level-mathematics/uae) | Agency | Yes, but inconsistent ($ and AED) | Form | Claims "240+ teachers" and "2 tutors available" on one page |
| [Math Wizard](https://mathwizard.ae/) | Dubai independent | Yes: AED 250–300/hour | Trial form + WhatsApp + phone | 50% off trial; generic stock photo |
| [Mr Ahmad, Maths & Science Tutor](https://mathandsciencetutor.com/) | Dubai independent | Yes: $50/hour online | WhatsApp throughout | 50% off trial; parent testimonials with school names |
| [Dubizzle tutor ad](https://dubai.dubizzle.com/community/tutors-classes/subject-tutors/2026/6/2/igcsegcsea-level-private-tutor-dubai-perso-2-503---f7da175a6d2b4052ad9616687b363e7c/) | Dubai classified | No | Platform message | "Session Reports" in headline; MOHRE permit badge |
| [Tutor Doctor / Mathnasium / Elite (via Tutopiya roundup)](https://www.tutopiya.com/blog/top-6-physics-and-maths-tutors-in-dubai-uae/) | Agencies | AED 200–450/hour | – | Progress reports for parents are standard |
| [MyTutor](https://www.mytutor.co.uk/view-tutors/any-level/Maths) | UK marketplace (student tutors) | Yes: from £26/hour | Free meeting | Cards lead with the tutor's university; parent quotes with first name + area |
| [Superprof: Oj, London](https://www.superprof.com/level-maths-physics-tutor-with-grades-helping-gcse-level-students-boost-confidence-master-tricky-topics-and-smash.html) | Student tutor | Yes: $26/hour | Free 30-min first lesson | Leads with A/A* grades; "Replies in 1h" |
| [Superprof: Sarah, Dubai](https://www.superprof.co.uk/computer-engineering-student-with-gpa-teaching-math-physics-and-programming-dubai.html) | Student tutor | Yes: £15/hour | Free first lesson | Title leads with GPA |
| [Superprof: Javeria, Dubai](https://www.superprof.com/students-call-mathemagician-turn-don-understand-this-into-now-get-expert-tutor-with-years.html) | Experienced tutor | Yes: $22/hour | Free 45-min first lesson | 24h cancellation, same as ours |
| [A Level Maths Revision (UK)](https://alevelmathsrevision.com/a-level-maths-tutor/about-me/) | UK independent | Yes: £150/hour | Enquiry form | Explains why the price is high |
| [Maths with Nick (UK)](https://sites.google.com/view/mathswithnick/online-maths-tutor-uk-key-stage-3-gcse-maths-tuition-maths-with-nick) | UK independent | Yes: £55/session | Free 5-min call | Names a niche ("sporty learners") |
| [Poole Physics Tutor (UK)](https://sites.google.com/view/poolephysicstutor) | UK independent | Yes: £45/hour | Form | Examiner credential; free first session |
| [1st Class Maths (UK)](https://1stclassmaths.com/tuition) | UK independent | No | Email | Leads with school results data |

Patterns:

- **P1. Prices are public almost everywhere.** 15 of the 17 sites and profiles above show a price. The two that don't are a classified ad and one UK tutor's page.
- **P2. The first step is free or cheap.** Free consultation (agencies), free first lesson (Superprof, MyTutor), or 50% off a trial (both Dubai independents).
- **P3. WhatsApp is everywhere in Dubai**, but agencies push forms because they need to match a tutor. A one-person tutor doesn't.
- **P4. Exam boards are named explicitly**, often per subject.
- **P5. Parent progress updates are standard in Dubai** (Tutor Doctor, the Dubizzle ad's headline, Math Wizard, Unitors). Saying it isn't enough; showing it stands out.
- **P6. Student tutors lead with grades and university** (MyTutor, Superprof).
- **P7. Many agencies make inflated or inconsistent claims.** Honest, checkable proof is a way to stand out.

## 4. Conversion evidence

| # | Finding | Source |
|---|---|---|
| F11 | Users rule out sites that hide prices and make them send a message to find out. Hidden prices create distrust that spreads to the rest of the site. | [NN/g, Show price, 2013](https://www.nngroup.com/articles/show-price/); [NN/g, Trustworthiness: 4 credibility factors, 2016](https://nngroup.com/articles/trustworthy-design/) |
| F12 | Education pages convert better with short, simple copy: 12th-grade reading level or lower converts 54% to 2x better than college level. | [Unbounce, education](https://unbounce.com/conversion-benchmark-report/education-conversion-rate/) |
| F13 | A sticky bottom call-to-action on mobile lifted sales 25% (single vendor case study, no sample size given). | [Conversion Rate Experts](https://conversion-rate-experts.com/sticky-cta-win-report/) |
| F14 | Removing the navigation menu from a landing page doubled sign-ups, 3% to 6% (vendor case study, 2011). | [VWO / Yuppiechef](https://wingify.com/blog/a-b-testing-case-study-navigation-menu/) |
| F15 | A real person's photo beat a generic icon by 48% in one test; a page built around a person's photo beat the long version by 47% in another (confounded). | [VWO](https://wingify.com/blog/human-landing-page-increase-conversion-rate/); [37signals/Highrise](https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final) |
| F16 | The first five reviews raise purchase likelihood by 270%; gains flatten after that. The effect is bigger for pricier products. | [Spiegel Research Center, Northwestern](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales) |
| F17 | Testimonials with photos are remembered better than those without; logos and follower counts aren't. | [Speero/CXL, 2016](https://speero.com/post/which-types-of-social-proof-work-best-original-research) |
| F18 | Credibility guidelines: make information verifiable, show a real person, make contact easy, avoid errors of any size. | [Stanford Web Credibility Project](https://credibility.stanford.edu/guidelines) |

## 5. Looking human, not AI-made

Visitors judge credibility in about 50 ms, mostly on visual appeal, and AI-built sites now share recognisable defaults. Sources: [Utsubo, 12 signals, June 2026](https://www.utsubo.com/blog/built-with-ai-trust-signals-2026), [Fountain Institute](https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui), [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells), [DEV: indigo-500](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p).

| Tell | What this site does instead |
|---|---|
| Indigo/purple accent, gradients | Exam-paper palette: warm paper, ink, examiner's red pen. Green only for WhatsApp. No gradients. |
| Inter / unchosen system font everywhere | Source Serif headings (textbook feel), Caveat handwriting only for red-pen marks |
| Rows of equal rounded cards with soft shadows | Rules, tables and lists like printed paper; boxes only for the two price options |
| Emoji or tick bullets, icon grids | None. One real icon (WhatsApp) |
| Generic hero copy | Names the customer, subject, boards and grades |
| Stock or AI imagery | A marked worked answer drawn in HTML; a real photo slot (no placeholder face) |
| Em dashes, buzzwords, hedging | Plain sentences; none of those |
| Default OG image | Custom 1200×630 preview card |

## 6. Price decision

**Show prices.** Reasons:

1. Hiding them loses visitors and trust (F11).
2. Every Dubai tutoring website reviewed shows them (P1), so a parent comparing will expect them.
3. AED 150/180 sits below Dubai agencies and in-person tutors (AED 187–450) and above offshore tutors and marketplaces (AED 30–90). On a page that leads with four A*s, the price is a reason to message, not a barrier.
4. It filters out parents looking for AED 40 lessons (F9) before they use up a consultation slot.

Shown as per-hour rates with the block totals worked out, so a parent never has to do sums.

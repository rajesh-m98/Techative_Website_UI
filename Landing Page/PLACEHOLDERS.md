# Draft 3: open questions

`index.html` is draft 3. Earlier versions are kept as `draft1.html` and `draft2.html`.
Draft 3 uses the brochure (`Techative Brochure_Final_1.pdf`) as a source alongside the live site.

## Settled by the brochure

- **30+ clients** and **15+ years**: both `[XX]` placeholders are gone
- **30+ employees and consultants**, **2× SAP Top Selling Partner, South Region (2017 and 2021)**, **Open Ecosystem Partner of SAP, India**: used in Why Techative
- **How we work**: now the brochure's 5 steps (Consultation and Demo are free, then Blueprint, Implementation, Support and optimisation). It replaces the site's 4 stages
- **Case study results**: Naidu Hall (15–20%, 30%, 10%), Sathya Agencies (20%, 20%) and Pai (20%), shown on each client's testimonial card

## Need from you

| # | Where | What | Why |
|---|---|---|---|
| 1 | Platform guide: Retail, Apparel, Manufacturing, WMS tabs | 4 product videos (MP4, 16:9) | None exist yet |
| 2 | Platform guide: SAP Chatbot tab | Final nexativ video | It still plays the "SAP Chat Bot" draft 13 reel |
| 3 | Testimonials: "Read the case study" links (Naidu Hall, Pai, Sathya) | The URL of each case study | All 3 point to `/insights/case-studies`, which lists 0 items on the live site |
| 4 | Testimonials: Sathya Agencies | A client quote, if one exists | The brochure has its results but there's no quote, so the card says so |
| 5 | 6 new logos (Naachiyars, Bondwell, Patel Retail, Megatrade, Kalinga, KCP) | Original logo files | I cut them out of the brochure PDF, so they are lower quality than the others |
| 6 | Kwality Coil logo | Keep or remove? | It's on the live site but not in the brochure's client list |
| 7 | Pai naming | "Pai International" or "Pai Electronics"? | The site and its logo say International; the brochure says Electronics. The draft uses International |
| 8 | Email | `karthick@techative.in` or `info@techative.in`? | The site uses karthick@, the brochure uses info@. The draft uses karthick@ |
| 9 | Address | "Ramapuram" or "Thiruvalluvar Nagar"? | The site says 11/6 MKN Rd, Ramapuram, Alandur. The brochure says 11/6 MKN Rd, Thiruvalluvar Nagar, Alandur |
| 10 | OG image | `/og/home-1200x630.jpg` | Needs to be designed |

## Still left out (conflicting or unverified)

- "9/10 on-time rollouts", the Retail page stats, "100% implementation", "Avg. reply < 2 hrs" and "NDA protected"
- Testimonial videos: none exist, so testimonials are text only

## Illustrative content (labelled on the page)

- AI chatbot demo: all numbers, item codes, customers, PR numbers and charts are sample data. Every button now gives a response. "See by store" and "Ask a question" run a follow-up question with its own reasoning and chart
- Forecasting in the chatbot is our framing of the site's "HANA … real-time forecasting" line. Confirm you're happy to show it
- "Why it matters" lists systems from the brochure's Common integrations page (POS, warehouse, GST and e-invoicing, vendor portal, payroll, WhatsApp and email, dashboards, gate access)

## Issues in the live repo (rajesh-m98/Techative_Website_UI @ 91569c5), not fixed

1. `app/robot.ts` should be `app/robots.ts`, which is why `/robots.txt` returns 404
2. The sitemap is missing the `/services/*` pages
3. The support portal is `http://support.techative.in:1762`: **not HTTPS, and it has a port number**. The draft links to `https://support.techative.in/`
4. The `EnterpriseChatbot` floating button sits next to WhatsApp, which breaks the one-floating-button rule

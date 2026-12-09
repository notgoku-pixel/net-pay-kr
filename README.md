# Net Pay Kenya

Net Pay Kenya is a web-based gross-to-take-home pay calculator for Kenyan employees, featuring PAYE, NSSF, SHIF, housing levy, pension, insurance relief, and post-tax deductions. Includes an ads section for monetization.

## Features

- Calculate net pay from gross pay (or reverse: find gross from desired take-home)
- PAYE tax bands, personal relief, insurance relief
- NSSF, SHIF (health), housing levy deductions
- Optional pension, insurance premiums, home loan interest, post-tax deductions
- Employer contributions (NSSF, housing levy) shown separately
- Dark mode support (follows system preference)
- Responsive single-column layout
- **Ads section** - 300x250 ad slot for monetization

## Rates Used

Last checked: 9 December 2026

- PAYE: 10% on first KSh 24,000, 25% on next 8,333, 30% to 500,000, 32.5% to 800,000, 35% above
- Personal relief: KSh 2,400/month
- Insurance relief: 15% of premiums, up to KSh 5,000
- NSSF: 6% of pay up to KSh 108,000
- SHIF: 2.75% of gross, minimum KSh 300
- Housing levy: 1.5% of gross

## Hosting

Deployed on Cloudflare Pages. Source: `public/index.html` (static site, no build step required).

## Ads

An advertisement slot is included at the bottom of the page. Replace the placeholder content in `public/index.html` (the `.ad-slot` div) with your actual ad code (e.g., Google AdSense, Media.net, or direct ad placements).
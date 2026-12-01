# Organic Diet Website Plan

## Direction

Organic Diet will be a minimal four-page website with the feel of a refined international wellness publication. Nutrition and education lead the experience; blockchain supports the product without defining its visual identity.

Core message: **Better food choices. Healthier lives.**

## Design Principles

- Simple, calm, and editorial.
- Generous whitespace and short sections.
- Warm ivory backgrounds, forest green, muted clay, and restrained saffron accents.
- Large documentary-style images of natural food, farming, and communal living.
- Elegant display typography paired with a neutral sans-serif body face.
- Thin borders and minimal shadows.
- Limited card use; rely on typography, spacing, and composition.
- Quiet transitions only.
- No neon gradients, glowing tokens, rotating coins, or dense crypto styling.
- Use Tailwind utility classes and the semantic tokens in `app/globals.css`.

## Public Navigation

1. Home — `/`
2. Learn — `/learn`
3. Roadmap — `/roadmap`
4. ORGDIET Token — `/orgdiet-token`

The same four links should appear in the header and footer. The header must be responsive, compact, and available on every page.

## 1. Home

The homepage should explain Organic Diet in one concise scroll.

1. **Hero**
   - Headline: “Better food choices. Healthier lives.”
   - Short introduction to nutrition education and community participation.
   - Primary action: Explore Learning.
   - Secondary action: Discover ORGDIET.
   - One strong editorial photograph.

2. **Mission Statement**
   - A two- or three-line statement about accessible, evidence-informed nutrition education.

3. **Three Pillars**
   - Health.
   - Community.
   - Technology.
   - Use a sparse three-column layout with short descriptions.

4. **Featured Learning**
   - Three featured articles or videos.
   - Show topic, content type, and reading time.
   - Link to the Learn page.

5. **Membership and Rewards Overview**
   - Briefly explain the $3-equivalent 30-day premium subscription.
   - Summarize premium resources, subscriber reward sharing, and optional referrals.
   - Keep education as the primary value.
   - Link to the relevant explanation on the token page.

6. **ORGDIET Introduction**
   - A short explanation of ORGDIET as the ecosystem token on Solana.
   - Mention subscription payment and eligible ecosystem rewards.
   - Link to the ORGDIET Token page.

7. **Closing Call to Action**
   - Headline: “Learn better. Live healthier.”
   - Action: Start Learning.

8. **Footer and Disclaimer**
   - Repeat the four primary navigation links.
   - Add social and contact links when available.
   - Include the compact global disclaimer defined below.

## 2. Learn

Build this as a minimal editorial resource library.

1. Page introduction.
2. Featured resource.
3. Topic filters: Natural Foods, Balanced Nutrition, Meal Planning, Food Composition, Healthy Habits, and General Wellness.
4. Article and video grid.
5. Free and premium labels where applicable.
6. Compact newsletter or learning-update signup.

Individual learning resources can use dynamic routes under `/learn/[slug]`; they do not need to appear as separate primary navigation pages.

Each article should include reading time, publication and update dates, sources, author information, reviewer credentials, related resources, and a short medical disclaimer.

## 3. Roadmap

Use a restrained vertical timeline divided into three states:

1. **Available Now**
   - Initial nutrition education resources.
   - Organic Diet project and token information.

2. **In Development**
   - Expanded nutrition library.
   - Expert-led educational videos.
   - Premium learning experience.
   - Community features.

3. **Proposed**
   - Healthy product discovery.
   - Meal-planning tools.
   - Professional partnerships.
   - Additional ecosystem utilities.

Clearly distinguish current features from proposals. Do not publish dates unless they are committed and supportable.

## 4. ORGDIET Token

This page combines token, membership, reward, and transparency information.

1. **Token Overview**
   - Token name and symbol.
   - Solana network.
   - Fair launch through Pump.fun.
   - Total and initial circulating supply.

2. **Token Utility**
   - Premium subscription payments.
   - Eligible subscriber incentives.
   - Affiliate commissions.
   - Community participation.

3. **Membership**
   - Current price: $3 equivalent in ORGDIET every 30 days.
   - Premium content benefits.
   - Renewal and eligibility summary.

4. **Rewards**
   - 20% subscriber reward-sharing pool.
   - 30% optional affiliate commission.
   - 50% platform operations, research, content, and growth.
   - Show the allocation as one restrained segmented bar.
   - Explain that rewards depend on actual activity and are not guaranteed income.

5. **Transparency**
   - Verified contract address.
   - On-chain links.
   - White paper link or download.
   - Payment and distribution rules.

6. **Risk Notice**
   - Compact but clearly readable token and market-risk disclaimer.
   - Keep price charts and speculative information visually secondary to utility.

## Global Disclaimer

Place a small-text disclaimer in the footer on every page:

> Organic Diet provides general educational information and does not replace professional medical, nutritional, legal, or financial advice. Digital assets involve risk, and ecosystem rewards are subject to eligibility, actual activity, and availability; they are not fixed or guaranteed income.

On article pages, show the medical portion near the article content. On the ORGDIET Token page, show the digital-asset and reward portions again near the relevant sections. Small text must remain legible and accessible; use `text-xs` or `text-sm`, not unusually tiny text.

## Layout System

- Center content in a generous maximum-width container with fluid horizontal padding.
- Alternate full-width statements, 60/40 image-and-copy sections, and sparse three-column grids.
- Keep long-form reading content narrower than general page sections.
- Use a single narrative column on mobile.
- Use one dominant action per section.
- Prefer spacing and borders to decorative cards and shadows.
- Use one filled primary button and one quiet text or outline action.

## Tailwind Color Tokens

Semantic utilities are declared in `app/globals.css`:

- `primary`, `primary-light`, `primary-dark`.
- `secondary` and `accent`.
- `background` and `foreground`.
- `surface` and `surface-muted`.
- `muted` and `border`.
- `success`, `warning`, and `danger`.

Example:

```tsx
<section className="bg-background text-foreground">
  <p className="text-primary">Organic Diet</p>
  <button className="bg-primary text-white hover:bg-primary-light">
    Start learning
  </button>
</section>
```

## Build Order

1. Shared navbar and global page shell.
2. Shared footer with global disclaimer.
3. Home page.
4. Learn library and article template.
5. Roadmap.
6. ORGDIET Token page.
7. Accessibility, responsive review, performance, metadata, and final content review.

## Trust Requirements

- Separate current features from future proposals.
- Never describe subscriber or affiliate rewards as guaranteed income.
- Display authorship, reviewer credentials, sources, and updated dates on health content.
- Keep medical and market-risk notices visible and written in plain language.
- Verify the contract address and external token links before publishing.
- Complete professional medical, privacy, and jurisdiction-specific legal review before launch.

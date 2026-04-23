# Design Brief

## Direction
Modern Luxe Editorial — Premium sofa e-commerce for India with photography-first discovery and editorial storytelling.

## Tone
Contemporary, refined, editorial — positioning furniture as aspirational lifestyle investment rather than commodity.

## Differentiation
Deep indigo primary (tech-forward, unexpected for furniture) paired with warm cream background and Indian terracotta accent creates premium brand differentiation in crowded furniture category.

## Color Palette

| Token       | OKLCH              | Role                          |
|-------------|-------------------|-------------------------------|
| background  | 0.97 0.012 70     | Warm cream, inviting          |
| foreground  | 0.18 0.02 50      | Deep brown, readable          |
| card        | 1.0 0.004 70      | Pure white, elevated          |
| primary     | 0.42 0.14 265     | Deep indigo, premium CTA      |
| accent      | 0.52 0.16 40      | Terracotta, Indian warmth     |
| muted       | 0.92 0.01 70      | Light neutral, secondary      |

## Typography

- Display: Space Grotesk — geometric, contemporary, bold headings
- Body: Figtree — warm, approachable, long-form readable
- Scale: hero `text-6xl md:text-7xl font-bold`, h2 `text-4xl md:text-5xl`, labels `text-sm font-semibold uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Card-based surface hierarchy: product cards on elevated white (shadow-card), section backgrounds with subtle depth, hero with no shadow for maximum prominence.

## Structural Zones

| Zone    | Background      | Border                    | Notes                                    |
|---------|-----------------|---------------------------|------------------------------------------|
| Header  | bg-card         | border-b border-border    | Navigation + cart, minimal depth         |
| Hero    | bg-background   | —                         | Full-width imagery, category pills       |
| Content | bg-background   | —                         | Alternating bg-card for product grids   |
| Footer  | bg-muted/10     | border-t border-border    | Payment methods, links, currency symbol |

## Spacing & Rhythm

Mobile-first `gap-4 md:gap-6 lg:gap-8` for sections, `p-4 md:p-6` for cards, tight tracking on display type (tracking-tight) for premium feel.

## Component Patterns

- Buttons: indigo primary with smooth transition, terracotta accent for secondary actions
- Cards: rounded-lg, shadow-card, white background with image overlay
- Badges: text-xs font-semibold, rounded-full, muted background with primary text
- Product badges: "In Stock", "New", "Sale" using accent color

## Motion

- Entrance: fade-in + slight up translation (opacity 0 → 1, translateY 8px → 0) over 300ms
- Hover: shadow-card → shadow-elevated, smooth transition
- Decorative: subtle floating animation on hero imagery

## Constraints

- Mobile-first responsive: sm (640px), md (768px), lg (1024px), 2xl (1400px)
- Light mode primary, optional dark mode for future
- No gradients or neon effects — maintain editorial minimalism
- Typography hierarchy through size/weight, not color

## Signature Detail

Warm cream background + deep indigo primary creates unexpected, luxe aesthetic — signals premium, tech-forward furniture brand confidence in Indian digital-first market.

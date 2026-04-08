# Design Brief

## Direction

**Delivery Logistics Dashboard** — Practical, high-legibility UI optimized for field drivers marking deliveries and uploading proof in real time.

## Tone

Utilitarian + confident. No decoration. Material Design–adjacent simplicity with warm orange energy to signal delivery action readiness.

## Differentiation

Warm orange/amber accent paired with minimalist white surfaces and tight spacing — designed for mobile field use with high contrast and dense information layout.

## Color Palette

| Token         | OKLCH         | Role                          |
| ------------- | ------------- | ----------------------------- |
| background    | 0.97 0.015 75 | Light warm cream              |
| foreground    | 0.18 0.02 50  | Near-black text               |
| card          | 1.0 0.01 75   | White surface                 |
| primary       | 0.55 0.2 65   | Warm orange—delivery CTA      |
| accent        | 0.62 0.18 65  | Highlight for active states   |
| destructive   | 0.52 0.22 25  | Red for failed deliveries     |
| success       | 0.65 0.16 145 | Green for completed items     |

## Typography

- Display: Plus Jakarta Sans — rounded, modern, delivery-friendly
- Body: DM Sans — clean, high legibility for mobile
- Mono: JetBrains Mono — for order/tracking numbers
- Scale: hero `text-3xl font-bold`, h2 `text-2xl font-bold`, label `text-sm font-semibold uppercase`, body `text-base`

## Elevation & Depth

Minimal shadow hierarchy: subtle base `shadow-sm`, elevated cards `shadow-md`, interactive hover states elevate to `shadow-md`. No blur effects; surfaces defined by color, border, and positive space.

## Structural Zones

| Zone    | Background  | Border         | Notes                                           |
| ------- | ----------- | -------------- | ----------------------------------------------- |
| Header  | white       | border-b       | Shaant branding + driver name display           |
| Content | cream       | —              | Alternating card backgrounds for visual rhythm  |
| Tab Bar | white       | border-t       | Bottom navigation: Pending, Completed, Profile  |
| Cards   | white       | border-border  | Rounded 12px, orange accent for active delivery |

## Spacing & Rhythm

Compact vertical rhythm (gap-4 default) for mobile density. Cards use p-4 internal padding. Section groups separated by gap-6. Micro-spacing (p-2, gap-2) on form inputs for tight field UI.

## Component Patterns

- Buttons: rounded-lg, orange primary, white text, no shadow baseline
- Cards: white `bg-card`, `border-border`, `rounded-lg`, hover elevates to `shadow-md`
- Badges: orange for pending, green for completed, red for failed—no background, text-only or light tinted

## Motion

- Entrance: subtle fade-in (0.2s) on card mount
- Hover: shadow elevation + soft outline shift on interactive elements
- Tap feedback: 0.15s scale micro-animation on button press

## Constraints

- No gradients
- No full-page backgrounds
- Text must pass AA+ contrast in light and dark modes
- Mobile-first breakpoints: sm (640px), md (768px), lg (1024px)

## Signature Detail

Orange accent on white surfaces—a warm, friendly signal that immediately communicates "action ready" for field delivery workflows without resorting to generic blue tech aesthetics.

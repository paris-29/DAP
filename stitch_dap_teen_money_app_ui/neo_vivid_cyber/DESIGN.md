---
name: Neo-Vivid Cyber
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#bacbb9'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#849584'
  outline-variant: '#3b4b3d'
  surface-tint: '#00e473'
  primary: '#b3ffc0'
  on-primary: '#003918'
  primary-container: '#00f07a'
  on-primary-container: '#006831'
  inverse-primary: '#006d34'
  secondary: '#d7baff'
  on-secondary: '#440088'
  secondary-container: '#6101bd'
  on-secondary-container: '#c9a4ff'
  tertiary: '#edebff'
  on-tertiary: '#000aa6'
  tertiary-container: '#cacdff'
  on-tertiary-container: '#3642df'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#62ff95'
  primary-fixed-dim: '#00e473'
  on-primary-fixed: '#00210b'
  on-primary-fixed-variant: '#005226'
  secondary-fixed: '#eddcff'
  secondary-fixed-dim: '#d7baff'
  on-secondary-fixed: '#290056'
  on-secondary-fixed-variant: '#6101bd'
  tertiary-fixed: '#e0e0ff'
  tertiary-fixed-dim: '#bec2ff'
  on-tertiary-fixed: '#00046a'
  on-tertiary-fixed-variant: '#1c29cd'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  title-md:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  body-md:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-sm:
    fontFamily: Sora
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-margin: 20px
  gutter: 12px
  section-gap: 32px
  stack-sm: 8px
  stack-md: 16px
  bottom-nav-height: 80px
---

## Brand & Style

This design system targets the digitally native Gen-Z audience in India, delivering a premium financial experience that feels more like a high-end lifestyle app than a traditional bank. The aesthetic merges **Dark Glassmorphism** with **Futuristic Minimalism**, utilizing deep blacks to create infinite depth, punctuated by high-energy neon accents.

The tone is energetic and bold yet deeply trusted. By using a "void" background strategy, we allow the vibrant brand assets—like the Adam mascot and the DAP lockup—to pop with maximum visual impact. The interface should feel connected, responsive, and status-driven, evoking an emotional response of empowerment and financial "cool."

**Key Visual Principles:**
- **The Void:** Use `#0A0A0A` as the primary canvas to ensure secondary neon glows feel luminous.
- **Luminescence:** Use color not just for fills, but as light sources (glows/auras) around key interactive elements.
- **Cultural Fusion:** Blend global tech aesthetics with the energetic local context of young India through bold, rounded typography and expressive character guides.

## Colors

The palette is anchored in a true-black dark mode to save battery on OLED screens and provide a cinematic backdrop. 

- **Neon Green (#00F07A):** Reserved for primary calls-to-action (CTAs), positive financial trends, and successful transaction states. It represents growth and "go" energy.
- **Vivid Purple & Electric Blue:** Used for secondary accents, card gradients, and decorative glows. These colors differentiate account tiers or financial categories.
- **Glass Surfaces:** Charcoal (#1A1A1A) is used for container backgrounds with 60% opacity and a 20px-32px background blur to create the signature glassmorphic effect.

## Typography

**Sora** is the exclusive typeface for this design system. Its geometric, rounded terminals mirror the "compact rounded" shape language of the UI.

- **Headings:** Always use **Bold (700)** weight. For large balance displays or "hero" numbers, use the Display-LG style with tight letter spacing.
- **Body Text:** Use **Medium (500)** as the base weight instead of Regular to maintain high legibility against pure black backgrounds.
- **Labels:** Use **SemiBold (600)** in all-caps for small metadata or button labels to ensure they don't get lost in the dark UI.

## Layout & Spacing

The layout is optimized for the **393 x 852** Android frame, prioritizing a "thumb-zone" architecture. 

- **Grid:** A 4-column fluid grid with 20px side margins.
- **Rhythm:** An 8px linear scale drives all spacing. 
- **Bottom Navigation:** A persistent, high-contrast glassmorphic bar at the bottom (80px height) ensures primary navigation is always within reach.
- **Safe Areas:** Elements should have generous vertical breathing room (32px between major sections) to avoid the "cramped banking" feel, maintaining an "action-oriented" spaciousness.

## Elevation & Depth

Hierarchy is established through **Luminance and Blur** rather than traditional drop shadows.

- **Level 0 (Base):** Pure `#0A0A0A` background.
- **Level 1 (Cards):** `#1A1A1A` with a subtle 1px border (`rgba(255,255,255,0.1)`) to define edges.
- **Level 2 (Active/Floating):** Glassmorphic containers with 20px backdrop blur.
- **Glows:** High-priority elements (like the primary "Send" button) utilize an "Ambient Neon Glow." This is a soft, 24px-48px Gaussian blur of the primary color (#00F07A) placed behind the component at 20-30% opacity.
- **Background Elements:** Use the hollow DAP logo at 5% opacity, scaled large and partially cropped, to add texture to the depth without distracting from content.

## Shapes

The design system uses a **Rounded (2)** logic to feel friendly and modern.

- **Primary Containers:** 16px (rounded-lg) for main cards and dashboard modules.
- **Buttons & Inputs:** 12px for a compact, technical feel that isn't quite a full pill but avoids the severity of sharp corners.
- **Small Elements:** 8px for chips and tags.
- **Icons:** Use clean, 2px stroke-weight line icons with rounded caps to match the Sora typeface.

## Components

### Buttons
- **Primary:** Solid Neon Green (#00F07A) with black text. Apply a subtle outer glow of the same color.
- **Secondary:** Transparent with a 1.5px Neon Green border.
- **Ghost:** White text with no background, used for low-priority actions.

### Input Fields
- **Style:** Dark charcoal (#1A1A1A) fill with a subtle 1px border. 
- **Focus State:** Border transitions to Electric Blue (#5865FF) with a soft outer glow.
- **Typography:** Placeholder text in 50% white; active text in 100% white.

### Cards (The "Financial Slate")
- **Visuals:** Dark glass backgrounds.
- **Accents:** Use the DAP logo mark (Asset 7) as a small watermark in the top right of credit/debit card UI components.
- **Mascot Integration:** Use the Adam character (Asset 3) for empty states or "nudge" banners, appearing to sit on top of the card containers.

### Bottom Navigation
- **Blur:** 40px backdrop blur.
- **Icons:** Active state uses the Electric Blue color with a small 4px dot underneath.

### Chips & Lists
- **Lists:** No dividers; use 8px spacing between items and a very subtle tonal difference on hover/tap.
- **Chips:** Pill-shaped, using Vivid Purple for category tagging.
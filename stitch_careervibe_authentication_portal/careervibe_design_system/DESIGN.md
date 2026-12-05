---
name: CareerVibe Design System
colors:
  surface: '#10141a'
  surface-dim: '#10141a'
  surface-bright: '#353940'
  surface-container-lowest: '#0a0e14'
  surface-container-low: '#181c22'
  surface-container: '#1c2026'
  surface-container-high: '#262a31'
  surface-container-highest: '#31353c'
  on-surface: '#dfe2eb'
  on-surface-variant: '#bbcac6'
  inverse-surface: '#dfe2eb'
  inverse-on-surface: '#2d3137'
  outline: '#859490'
  outline-variant: '#3c4947'
  surface-tint: '#4fdbc8'
  primary: '#4fdbc8'
  on-primary: '#003731'
  primary-container: '#14b8a6'
  on-primary-container: '#00423b'
  inverse-primary: '#006b5f'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#c0c1ff'
  on-tertiary: '#1000a9'
  tertiary-container: '#989bff'
  on-tertiary-container: '#1f1ab3'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#71f8e4'
  primary-fixed-dim: '#4fdbc8'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005048'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#10141a'
  on-background: '#dfe2eb'
  surface-variant: '#31353c'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
---

## Brand & Style

This design system is built to bridge the gap between institutional reliability and cutting-edge artificial intelligence. The brand personality is that of a "Sophisticated Co-pilot"—an expert mentor that is calm, precise, and technologically advanced. 

The aesthetic leverages a **Corporate Modern** foundation, characterized by high-legibility typography and structured layouts, but elevates it with **Glassmorphic** accents and subtle **light-leak gradients**. These "glows" represent the AI's presence, appearing as soft pulses or ethereal borders behind key data points. The goal is to evoke a sense of clarity and optimism about one's professional future, using a high-tech finish to distinguish the platform from traditional, legacy job boards.

## Colors

The palette is anchored by "Teal-600" as the primary driver of action, supported by "Emerald-500" for success states and growth-related metrics. A deep Indigo-600 is introduced as a tertiary color specifically for AI-driven insights to distinguish machine-generated content from user data.

In **Dark Mode**, the system uses a tiered surface strategy: the base layer is a deep charcoal-navy (#0d1117), while cards and interactive surfaces sit on a slightly lighter value (#161b22). Borders should be subtle; use the "accent_glow" for active states rather than heavy strokes.

In **Light Mode**, the interface emphasizes cleanliness. Surfaces use a very soft gray (#f8fafc) to provide enough contrast against the white background to define structure without adding visual noise.

## Typography

Typography in this design system prioritizes a rhythmic balance between character and utility. 
- **Headlines:** Use **Manrope** for its modern, balanced geometry. Tighten the letter spacing on larger displays to create a "locked-in" professional look.
- **Body:** Use **Hanken Grotesk**. It offers a sharper, more contemporary feel than standard sans-serifs, ensuring long-form career advice or resume text remains highly legible.
- **Data & Labels:** Use **JetBrains Mono** for AI status indicators, timestamps, or technical data points. This monospaced choice reinforces the "high-tech/data-driven" aspect of the platform.

Always ensure a minimum contrast ratio of 4.5:1 for body text against its respective surface background.

## Layout & Spacing

This design system employs a **12-column fluid grid** for desktop and tablet, and a **4-column grid** for mobile. The spacing philosophy is rooted in an 8px base unit, ensuring all components share a mathematical rhythm.

For "high-tech" layouts, prioritize "Negative Space as a Feature." Use the `xl` and `xxl` spacing tokens to separate major sections, allowing the UI to breathe and reducing cognitive load during intensive tasks like job searching or resume building. Gutters are fixed at 24px to provide clear gutters between cards. Content should be centered with a maximum width of 1440px to prevent excessive line lengths on ultra-wide monitors.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Subtle Glows** rather than aggressive shadows. 

1.  **Base Layer:** The darkest (dark mode) or lightest (light mode) surface.
2.  **Surface Layer:** Cards and containers. In dark mode, these should have a subtle 1px inner border (#ffffff10) to define their edges.
3.  **Active/Elevated State:** When an element is focused or contains "AI Insights," apply a soft, diffused teal glow (`box-shadow: 0 0 20px rgba(20, 184, 166, 0.1)`). 

Avoid heavy, black shadows. Use "Ambient Shadows"—multi-layered, low-opacity blurs that take on a slight tint of the primary teal color to feel more integrated with the background.

## Shapes

The shape language is **Rounded**, signifying approachability and modern software trends. 
- Standard components (Inputs, Buttons, Small Cards) use a **0.5rem (8px)** radius.
- Feature containers and large Dashboard sections use a **1rem (16px)** radius.
- Search bars and Tags/Chips utilize **Pill-shaped** (full round) corners to differentiate them as interactive or metadata elements.

Buttons should always have a consistent height/radius ratio to maintain a professional appearance. For AI-generated "Spark" buttons, a slightly more generous radius can be used to signal their unique nature.

## Components

### Buttons
Primary buttons use a horizontal gradient from Teal (#14b8a6) to Emerald (#10b981). On hover, they should emit a subtle teal glow. Secondary buttons use a transparent background with a 1px border.

### Input Fields
Inputs are minimal. In dark mode, they use a darker background than the surface card to create an "inset" feel. The focus state must use a 2px primary teal border and a soft glow.

### Cards
Cards are the primary container. They should have a subtle 1px border (#30363d in dark, #e2e8f0 in light). For "AI Recommended" jobs, the card border should feature a slow-moving gradient stroke.

### AI Chips
Specialized chips for AI skills or matched keywords should use a subtle Indigo background with the monospaced label font to signal "machine verification."

### Progress Indicators
Steppers and progress bars use the Emerald accent to represent "Growth." Use smooth CSS transitions (300ms cubic-bezier) for all state changes to maintain a high-end, high-tech feel.
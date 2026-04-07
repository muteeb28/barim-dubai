/**
 * Design Token System — Baraem Al Ain School
 * Inspired by: https://elements.envato.com/university-landing-page-4UNENX2
 * (Univaze — clean modern university landing page)
 *
 * Color palette: deep navy hero, white content sections,
 * gold/amber accent, teal CTA — matching the reference design.
 */

export const tokens = {
  colors: {
    // Primary — deep navy (hero bg, footer, headings)
    primary: "#0B1F3A",
    primaryDark: "#071529",
    // Secondary — teal/green CTA (buttons, highlights)
    secondary: "#1A9E8F",
    secondaryLight: "#22C5B3",
    // Accent — gold/amber (decorative lines, badges, tags)
    accent: "#F5A623",
    accentLight: "#FFC85A",
    // Backgrounds
    background: "#FFFFFF",
    backgroundAlt: "#F4F7FB",   // light blue-grey — alternating sections
    backgroundDark: "#0B1F3A",  // same as primary — dark sections
    // Text
    foreground: "#0B1F3A",
    muted: "#6B7A99",
    mutedLight: "#A0AABF",
    // Surface
    card: "#FFFFFF",
    cardBorder: "#E4EAF4",
    // Utility
    white: "#FFFFFF",
    error: "#E53E3E",
  },

  spacing: {
    xs: "0.25rem",    // 4px
    sm: "0.5rem",     // 8px
    md: "1rem",       // 16px
    lg: "1.5rem",     // 24px
    xl: "2rem",       // 32px
    "2xl": "3rem",    // 48px
    "3xl": "4rem",    // 64px
    "4xl": "5rem",    // 80px
    section: "6rem",  // 96px — standard section vertical padding
  },

  radius: {
    sm: "0.375rem",   // 6px
    md: "0.75rem",    // 12px
    lg: "1.25rem",    // 20px
    xl: "2rem",       // 32px
    full: "9999px",
  },

  fonts: {
    heading: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    mono: "'JetBrains Mono', monospace",
  },

  shadows: {
    sm: "0 1px 3px rgba(11,31,58,0.08)",
    card: "0 4px 20px rgba(11,31,58,0.08)",
    cardHover: "0 12px 40px rgba(11,31,58,0.14)",
    nav: "0 2px 20px rgba(11,31,58,0.10)",
    hero: "0 20px 60px rgba(11,31,58,0.30)",
  },
} as const;

export type Tokens = typeof tokens;

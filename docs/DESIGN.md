---
version: alpha
name: hdbadge
description: >-
  Design system for the Help Desk Badge Generator (badge.helpdesk.band), a
  corporate-ID parody for a comedy office-punk band. Two surfaces share one
  joke: a fixed-size printable ID badge (white card, navy keycap header,
  binary security strip, song waveform, colour-coded access sticker) and the
  dark app chrome around it (badge editor, employee directory, HR dashboard).
  Barlow 800 carries the institutional voice, JetBrains Mono the bureaucratic
  fine print, Inter the plain UI text. Electric blue is the action colour,
  amber/gold the one warm accent, and red is kept for destructive actions and
  failures.

colors:
  # App chrome: brand and actions
  primary: "#2E7DFF"
  primary-hover: "#5BA3FF"
  accent-blue: "#5B8DEF"
  accent-blue-hover: "#93B4F5"
  accent-blue-fill: "#2563EB"
  accent-blue-fill-hover: "#1D4ED8"
  accent-blue-tint: "rgba(91,141,239,0.15)"
  accent-gold: "#D4A843"
  accent-gold-hover: "#E0B84F"
  accent-green: "#22C55E"
  accent-green-dark: "#1B6B2A"
  accent-green-dark-hover: "#22883A"
  terminal-green: "#4ADE80"
  warning: "#CA8A04"
  danger: "#DC2626"
  danger-hover: "#EF4444"
  error-fill: "#991B1B"
  danger-text: "#F87171"
  # App chrome: surfaces and text
  surface-base: "#1C1C22"
  surface-glow: "#1F2030"
  surface-card: "#2A2A32"
  surface-raised: "#36363F"
  border: "#3A3A44"
  terminal-black: "#0A0A0A"
  ticker-black: "#12121A"
  on-dark: "#FFFFFF"
  text-primary: "#ECF0F4"
  text-secondary: "#D0D7DE"
  text-muted: "#A8B2BC"
  text-disabled: "#788490"
  # Badge
  badge-paper: "#FFFFFF"
  badge-navy: "#133567"
  badge-navy-deep: "#0A1F3F"
  badge-logo-text: "#C0D0E0"
  badge-ink: "#111111"
  badge-ink-2: "#222222"
  badge-ink-3: "#333333"
  badge-ink-4: "#444444"
  badge-photo-empty: "#F0F4F8"
  badge-photo-matte: "#D4E1ED"
  badge-sticker-fill: "#FAFAFA"
  badge-sticker-edge: "#CCD5DE"
  badge-status-live: "#16A34A"
  badge-keycap-fill: "rgba(255,255,255,0.18)"
  badge-keycap-edge: "rgba(255,255,255,0.30)"
  badge-keycap-text: "rgba(255,255,255,0.95)"
  badge-binary-shadow: "rgba(26,32,44,0.35)"
  badge-caption-plate: "rgba(255,255,255,0.92)"
  # Badge access levels (sticker fill; text is always white)
  access-all-access: "#1B6B2A"
  access-paper-jam: "#CA8A04"
  access-reset: "#0891B2"
  access-bsod: "#2563EB"
  access-gossip: "#0D9488"
  access-overtime: "#16A34A"
  access-on-mute: "#475569"
  access-fun: "#C026D3"
  access-morale: "#991B1B"
  access-trust-fall: "#EA580C"
  access-pit: "#DC2626"
  access-shred: "#7C3AED"
  access-dive: "#0EA5E9"
  access-fast-track: "#D97706"
  access-corner-office: "#1E40AF"
  access-thought-leader: "#14532D"
  access-peter-principle: "#7E22CE"
  access-above-pay: "#92400E"
  access-pending: "#64748B"
  access-custom: "#1E3A5F"

typography:
  # App chrome
  display:
    fontFamily: "Barlow, sans-serif"
    fontSize: 28px
    fontWeight: 800
    letterSpacing: 3px
  headline-lg:
    fontFamily: "Barlow, sans-serif"
    fontSize: 24px
    fontWeight: 800
    letterSpacing: 3px
  headline-md:
    fontFamily: "Barlow, sans-serif"
    fontSize: 22px
    fontWeight: 800
    letterSpacing: 3px
  headline-sm:
    fontFamily: "Barlow, sans-serif"
    fontSize: 18px
    fontWeight: 800
    letterSpacing: 2.5px
  stat-value:
    fontFamily: "Barlow, sans-serif"
    fontSize: 28px
    fontWeight: 800
  input-display:
    fontFamily: "Barlow, sans-serif"
    fontSize: 18px
    fontWeight: 800
    letterSpacing: 2px
  popover-title:
    fontFamily: "Barlow, sans-serif"
    fontSize: 16px
    fontWeight: 700
    letterSpacing: 1px
  button-lg:
    fontFamily: "Barlow, sans-serif"
    fontSize: 16px
    fontWeight: 700
    letterSpacing: 2px
  button-md:
    fontFamily: "Barlow, sans-serif"
    fontSize: 14px
    fontWeight: 700
    letterSpacing: 1.5px
  button-sm:
    fontFamily: "Barlow, sans-serif"
    fontSize: 13px
    fontWeight: 700
  grid-name:
    fontFamily: "Barlow, sans-serif"
    fontSize: 12px
    fontWeight: 800
    letterSpacing: 0.5px
  grid-title:
    fontFamily: "Inter, sans-serif"
    fontSize: 11px
    fontWeight: 500
  nav:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 600
    letterSpacing: 0.5px
  body-lg:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 600
  label-ui:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.5px
  label-mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 11px
    fontWeight: 400
    letterSpacing: 1.5px
  data-mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 13px
    fontWeight: 600
    letterSpacing: 1px
  terminal:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.8
  # Badge (px at the 1276 x 2026 print canvas)
  badge-keycap:
    fontFamily: "Barlow, sans-serif"
    fontSize: 92px
    fontWeight: 800
  badge-name:
    fontFamily: "Barlow, sans-serif"
    fontSize: 82px
    fontWeight: 800
    letterSpacing: 5px
  badge-logo:
    fontFamily: "Barlow, sans-serif"
    fontSize: 80px
    fontWeight: 800
  badge-department:
    fontFamily: "Inter, sans-serif"
    fontSize: 62px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 2px
  badge-title:
    fontFamily: "Inter, sans-serif"
    fontSize: 62px
    fontWeight: 500
    lineHeight: 1.2
  badge-access:
    fontFamily: "Barlow, sans-serif"
    fontSize: 44px
    fontWeight: 800
    letterSpacing: 4px
  badge-employee-id:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 52px
    fontWeight: 700
    letterSpacing: 4px
  badge-issued:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 34px
    fontWeight: 800
    letterSpacing: 2px
  badge-song:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 46px
    fontWeight: 700
    letterSpacing: 2px
  badge-duration:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 50px
    fontWeight: 700
    letterSpacing: 1px
  badge-caption:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 42px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 2px
  badge-fine-print:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 36px
    fontWeight: 600
    letterSpacing: 1px
  badge-binary:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 2px

rounded:
  form: 2px
  sm: 6px
  md: 12px
  pill: 50px
  badge-caption: 4px
  badge-sticker: 8px
  badge-keycap: 16px
  badge-logo: 20px
  badge-photo: 24px
  badge-access: 32px
  badge-card: 75px

spacing:
  xxs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 24px
  xxxl: 32px
  section: 40px
  touch-target: 44px
  popover-width: 380px
  container-max: 1400px
  badge-width: 1276px
  badge-height: 2026px
  badge-stripe-height: 240px
  badge-content-side: 160px
  preview-scale: 0.42
  preview-scale-mobile: 0.26
  preview-scale-landscape: 0.18

components:
  # ---- Badge ----
  badge-card:
    backgroundColor: "{colors.badge-paper}"
    rounded: "{rounded.badge-card}"
    width: 1276px
    height: 2026px
  badge-navy-stripe:
    backgroundColor: "{colors.badge-navy}"
    height: 240px
  badge-keycap:
    backgroundColor: "{colors.badge-keycap-fill}"
    textColor: "{colors.badge-keycap-text}"
    typography: "{typography.badge-keycap}"
    rounded: "{rounded.badge-keycap}"
    size: 140px
  badge-keycap-edge:
    backgroundColor: "{colors.badge-keycap-edge}"
    size: 3px
  badge-logo-tile:
    backgroundColor: "{colors.badge-navy-deep}"
    textColor: "{colors.badge-logo-text}"
    typography: "{typography.badge-logo}"
    rounded: "{rounded.badge-logo}"
    size: 200px
  badge-photo-frame:
    backgroundColor: "{colors.badge-photo-empty}"
    rounded: "{rounded.badge-photo}"
    width: 740px
    height: 720px
  badge-photo-frame-filled:
    backgroundColor: "{colors.badge-photo-matte}"
    rounded: "{rounded.badge-photo}"
    width: 740px
    height: 720px
  badge-name:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink}"
    typography: "{typography.badge-name}"
  badge-department:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink}"
    typography: "{typography.badge-department}"
  badge-title:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink-3}"
    typography: "{typography.badge-title}"
  badge-employee-id:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink-2}"
    typography: "{typography.badge-employee-id}"
  badge-status-dot:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-status-live}"
  badge-issued-date:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink-4}"
    typography: "{typography.badge-issued}"
  badge-waveform-barcode:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink}"
    typography: "{typography.badge-song}"
    height: 230px
  badge-waveform-sticker:
    backgroundColor: "{colors.badge-sticker-fill}"
    textColor: "{colors.badge-ink}"
    typography: "{typography.badge-song}"
    rounded: "{rounded.badge-sticker}"
    padding: 16px 28px 8px
  badge-waveform-sticker-edge:
    backgroundColor: "{colors.badge-sticker-edge}"
    size: 2px
  badge-caption:
    backgroundColor: "{colors.badge-caption-plate}"
    textColor: "{colors.badge-ink-3}"
    typography: "{typography.badge-caption}"
    rounded: "{rounded.badge-caption}"
    padding: 16px 36px
    width: 800px
  badge-fine-print:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink-4}"
    typography: "{typography.badge-fine-print}"
  badge-binary-strip:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-ink-3}"
    typography: "{typography.badge-binary}"
    width: 116px
  badge-binary-strip-shadow:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.badge-binary-shadow}"
    typography: "{typography.badge-binary}"
  access-sticker-all-access:
    backgroundColor: "{colors.access-all-access}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-paper-jam:
    backgroundColor: "{colors.access-paper-jam}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-reset:
    backgroundColor: "{colors.access-reset}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-bsod:
    backgroundColor: "{colors.access-bsod}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-gossip:
    backgroundColor: "{colors.access-gossip}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-overtime:
    backgroundColor: "{colors.access-overtime}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-on-mute:
    backgroundColor: "{colors.access-on-mute}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-fun:
    backgroundColor: "{colors.access-fun}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-morale:
    backgroundColor: "{colors.access-morale}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-trust-fall:
    backgroundColor: "{colors.access-trust-fall}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-pit:
    backgroundColor: "{colors.access-pit}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-shred:
    backgroundColor: "{colors.access-shred}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-dive:
    backgroundColor: "{colors.access-dive}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-fast-track:
    backgroundColor: "{colors.access-fast-track}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-corner-office:
    backgroundColor: "{colors.access-corner-office}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-thought-leader:
    backgroundColor: "{colors.access-thought-leader}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-peter-principle:
    backgroundColor: "{colors.access-peter-principle}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-above-pay:
    backgroundColor: "{colors.access-above-pay}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-pending:
    backgroundColor: "{colors.access-pending}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px
  access-sticker-custom:
    backgroundColor: "{colors.access-custom}"
    textColor: "{colors.badge-paper}"
    typography: "{typography.badge-access}"
    rounded: "{rounded.badge-access}"
    padding: 18px 52px

  # ---- App chrome: page and header ----
  app-page:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
  app-page-glow:
    backgroundColor: "{colors.surface-glow}"
    textColor: "{colors.text-primary}"
  app-header-title:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display}"
    padding: 16px 24px
  app-header-accent:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.accent-gold}"
    typography: "{typography.display}"
  nav-link:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-disabled}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 8px 20px
  nav-link-hover:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-muted}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 8px 20px
  nav-link-active:
    backgroundColor: "{colors.accent-blue-tint}"
    textColor: "{colors.accent-blue-hover}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 8px 20px
  skip-link:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    padding: 12px 24px

  # ---- App chrome: buttons ----
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  button-secondary:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-muted}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  button-danger-hover:
    backgroundColor: "{colors.danger-hover}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  button-ghost:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-muted}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  button-small:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
  button-small-hover:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
  fab-submit:
    backgroundColor: "{colors.accent-green-dark}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.pill}"
    padding: 16px 28px
  fab-submit-hover:
    backgroundColor: "{colors.accent-green-dark-hover}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.pill}"
    padding: 16px 28px
  fab-randomize:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.accent-green}"
    typography: "{typography.data-mono}"
    rounded: "{rounded.pill}"
    padding: 14px 22px
  fab-submit-saved:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-muted}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.pill}"
    padding: 16px 28px
  badge-remove-button:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.danger-text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 4px 10px

  # ---- App chrome: editor popover ----
  popover:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-primary}"
    typography: "{typography.popover-title}"
    rounded: "{rounded.md}"
    width: 380px
    padding: 14px 18px 18px
  popover-border:
    backgroundColor: "{colors.accent-blue}"
    size: 4px
  popover-label:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label-mono}"
  popover-input:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.on-dark}"
    typography: "{typography.input-display}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
  popover-input-edge:
    backgroundColor: "{colors.border}"
    size: 2px
  popover-input-focused:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.on-dark}"
    typography: "{typography.input-display}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
  popover-done:
    backgroundColor: "{colors.accent-blue-fill}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 10px 0px
  popover-done-hover:
    backgroundColor: "{colors.accent-blue-fill-hover}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 10px 0px
  choice-card:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    padding: 8px 10px
  choice-card-selected:
    backgroundColor: "{colors.accent-blue-tint}"
    textColor: "{colors.accent-blue-hover}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    padding: 8px 10px
  char-count-warn:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.warning}"
    typography: "{typography.label-mono}"
  char-count-full:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.danger-text}"
    typography: "{typography.label-mono}"
  field-problem:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.danger-text}"
    typography: "{typography.body-sm}"

  # ---- App chrome: directory ----
  directory-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.grid-name}"
    rounded: "{rounded.md}"
  department-pill:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.pill}"
    padding: 6px 14px
  department-pill-active:
    backgroundColor: "{colors.accent-blue-tint}"
    textColor: "{colors.accent-blue-hover}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.pill}"
    padding: 6px 14px
  stats-card:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 14px 18px
  stock-ticker:
    backgroundColor: "{colors.ticker-black}"
    textColor: "{colors.text-primary}"
    typography: "{typography.data-mono}"
    height: 36px
  find-own-button:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.accent-blue-hover}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: 8px 18px
  own-badge-tag:
    backgroundColor: "{colors.terminal-black}"
    textColor: "{colors.accent-blue-hover}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
  view-back-link:
    backgroundColor: "{colors.terminal-black}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 6px 14px

  # ---- App chrome: feedback ----
  toast-success:
    backgroundColor: "{colors.accent-green-dark}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  toast-error:
    backgroundColor: "{colors.error-fill}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  toast-info:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 14px 24px
  toast-action:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.accent-blue-hover}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 0px 16px
  modal-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 20px
  terminal-box:
    backgroundColor: "{colors.terminal-black}"
    textColor: "{colors.terminal-green}"
    typography: "{typography.terminal}"
    rounded: "{rounded.sm}"
    padding: 24px 32px
  incident-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.form}"
    padding: 40px 48px
  incident-button:
    backgroundColor: "{colors.accent-gold}"
    textColor: "{colors.terminal-black}"
    typography: "{typography.button-md}"
    rounded: "{rounded.form}"
    padding: 12px 32px
  incident-button-hover:
    backgroundColor: "{colors.accent-gold-hover}"
    textColor: "{colors.terminal-black}"
    typography: "{typography.button-md}"
    rounded: "{rounded.form}"
    padding: 12px 32px

  # ---- Admin (HR dashboard) ----
  admin-stat-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.stat-value}"
    padding: 16px 20px
  admin-table-header:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label-mono}"
    padding: 8px 10px
  admin-filter-input:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 14px
  admin-confirm-button:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 20px
  admin-delete-button:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.danger-text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  admin-status-visible:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.accent-green}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: 1px 6px
  admin-status-hidden:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: 1px 6px
  admin-status-printed:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.accent-blue-hover}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: 1px 6px
  admin-status-flagged:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.warning}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: 1px 6px
  admin-status-band:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.accent-gold}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: 1px 6px
---

# hdbadge Design System

## Overview

hdbadge is a fake corporate ID system for a comedy office-punk band. A fan fills in a badge, joins "the org", and shows up in an employee directory. Everything should read like internal IT software that takes itself too seriously: an HR dashboard marked "Authorized Personnel Only", a randomize button labelled `sudo randomize`, a 404 page filed as an incident report, fine print that says "NOT VALID FOR PARKING". The joke lands only if the design is played straight. It must look like a real, slightly dated corporate tool, never like a cartoon of one.

The parody comes from four things working together:

- **Barlow 800 in uppercase** for anything official: names, headings, buttons. Wide, heavy, institutional, like a lanyard printer.
- **JetBrains Mono** for anything bureaucratic: employee IDs, labels, counts, terminal output, fine print.
- **Inter** for plain UI text that should not draw attention.
- **A narrow palette**: navy on the badge, near-black charcoal in the app, electric blue for actions, one warm amber/gold accent for "Generator" and "LLC." in the titles and for live counters, and red held back for destructive actions and failures.

There are two surfaces, and they follow different rules.

1. **The badge** is a print artifact. It renders at 1276 x 2026 px (a portrait CR80 ID card at 600 DPI), is captured server-side by a headless browser from the hidden `#badgeCapture` element in `public/index.html`, and is printed on a two-pass card printer. Its styles live in `public/css/badge.css`, which is print-locked: a change there is a change to the physical card and needs a test print.
2. **The app chrome** is everything around the badge: the editor (`/`), the employee directory (`/orgchart`), the HR dashboard (`/admin`), badge recovery (`/recover`), the 404 incident report, the presentation screen (`/presentation`). Its styles live in `public/css/app.css` (tokens in `:root`) and `public/css/admin.css`.

### In scope and out of scope

- **In scope:** `badge.css`, `app.css`, `admin.css`, and the HTML pages that load them. The directory has four views picked from the view menu: Grid, Rack, AI Review and Arcade. Grid uses this system directly. Rack (`rack.css`), AI Review (`reviewboard.css` with `flap-base.css`) and Arcade (`arcade.css`) are themed views with their own palettes and fonts (a network rack, a split-flap board, a fighting-game select screen), scoped under `body.view-<mode>`. They are in scope as views, but their internal palettes are deliberately off-system and are not tokens here. A new view follows the same pattern: hide the chrome it does not need under its own body class, and keep its palette inside its own file. The view menu and its Back to badge link stay visible in every themed view, so a fan who lands in one (the choice is remembered) can always get back to the editor.
- **Out of scope (legacy):** `public/game.html`, `public/css/game.css` and `public/js/game-engine.js`. The `/game` route redirects to a separate game site, and no page links to `game.html`. The file is still served as a static file at `/game.html`, and it is the only page that loads a font from an outside host. Do not extend it, and do not copy its tokens (`--bg-dark`, `--gold` and so on duplicate this system under other names).
- **Print helpers:** `badge-back.html` (card back: QR code, scan label, mirrored binary strip) and `k-calibration.html` (registration grid) are rendered by the server for admin print downloads. They follow the badge rules.

## Colors

### App chrome

The app sits on a near-black charcoal with a faint blue lift at the top of the page (`radial-gradient(ellipse at 50% 0%, #1F2030 0%, #1C1C22 50%)`). Cards and popovers are one step lighter. Text uses four grey tiers, never pure white for body copy; headings and button labels are white.

| Token | Value | CSS var | Role |
|---|---|---|---|
| `surface-base` | #1C1C22 | `--surface-base` | Page background, inputs, choice cards |
| `surface-glow` | #1F2030 | | Top of the page gradient |
| `surface-card` | #2A2A32 | `--surface-card` | Popovers, modals, directory cards, header rule |
| `surface-raised` | #36363F | | Small-button hover |
| `border` | #3A3A44 | `--border` | All 1-2px borders, dividers, scrollbar thumb |
| `text-primary` | #ECF0F4 | `--text-primary` | Body text |
| `text-secondary` | #D0D7DE | `--text-secondary` | Secondary text, table headers |
| `text-muted` | #A8B2BC | `--text-muted` | Labels, captions, idle controls |
| `text-disabled` | #788490 | `--text-disabled` | Placeholders, idle nav links, disabled |
| `on-dark` | #FFFFFF | `white` | Headings, button labels, hover text |
| `terminal-black` | #0A0A0A | | Boot sequence and terminal boxes |
| `ticker-black` | #12121A | | Stock ticker bar |

**Blue has two jobs.** `primary` (#2E7DFF, Electric Blue) is the brand blue from the logo and the fill for primary buttons (`.btn-primary`, the admin sign-in button, the skip link, print-queue buttons, the spinner). Its hover is `primary-hover` (#5BA3FF). `accent-blue` (#5B8DEF, Signal Blue) is the interaction colour on dark surfaces: the popover border, hover and selected borders, active nav, input focus. `accent-blue-hover` (#93B4F5) is the light blue for focus outlines and selected text. White text on a filled blue at button size goes on `accent-blue-fill` (#2563EB, CSS `--accent-blue-fill`, 5.17:1) with `accent-blue-fill-hover` (#1D4ED8, `--accent-blue-fill-hover`, 6.70:1) on hover; the popover Done button uses them. Selected and active fills are `accent-blue-tint`, `rgba(91,141,239,0.15)`, with 0.08 for hover and 0.25 for an active count chip.

**Amber/gold** (`accent-gold`, #D4A843, CSS `--accent-gold`) is the single warm accent: "Generator" in the header, "LLC." in the directory title, the odometer headcount, the incident report, the vote banner, spotlight glow, terminal box glow. Use it for one highlight per view, never for an action button inside the main flow.

**Green** means "approved" or "live": `accent-green` (#22C55E) for success text, headcount pulse and band-member cards; `accent-green-dark` (#1B6B2A) for the Join the Org button and success toasts, hover #22883A; `terminal-green` (#4ADE80) for terminal output, the ticker's up arrows and the newest-hire glow.

**Red** is `danger` (#DC2626), hover `danger-hover` (#EF4444), with `error-fill` (#991B1B) behind white text on error toasts. Red marks destructive actions (delete, shred, remove badge, the confirm button in the admin dialog) and failures (error toast, refused sign-in, a field at its character limit, a field problem in a popover). `danger` is a fill and border colour: as text on the dark surfaces it reads at only 2.95:1, so red text uses `danger-text` (#F87171, CSS `--danger-text`, 4.9:1 on `surface-card`). `warning` (#CA8A04, CSS `--warning`) marks a field close to its limit and a flagged badge in the dashboard.

### Badge

The badge is a white card with a navy header band. Its colours are print colours, chosen for how they come off a resin and CMYK card printer.

| Token | Value | Where |
|---|---|---|
| `badge-paper` | #FFFFFF | Card body |
| `badge-navy` | #133567 | Header stripe behind the keycaps |
| `badge-navy-deep` | #0A1F3F | HD logo tile, photo frame border (6px) |
| `badge-logo-text` | #C0D0E0 | "HD" on the logo tile |
| `badge-ink` | #111111 | Name, department, waveform bars |
| `badge-ink-2` | #222222 | Employee ID, song name, duration |
| `badge-ink-3` | #333333 | Title, caption, divider rule, binary strip |
| `badge-ink-4` | #444444 | Fine print, issue date |
| `badge-photo-empty` | #F0F4F8 | Photo frame with no photo |
| `badge-photo-matte` | #D4E1ED | Photo frame behind a photo |
| `badge-sticker-fill` | #FAFAFA | Sticker-style waveform panel |
| `badge-sticker-edge` | #CCD5DE | Sticker panel border (2px) |
| `badge-status-live` | #16A34A | The green dot before the employee ID |
| `badge-keycap-fill` | rgba(255,255,255,0.18) | Keycap face over the navy stripe |
| `badge-keycap-edge` | rgba(255,255,255,0.30) | Keycap border (3px) |
| `badge-keycap-text` | rgba(255,255,255,0.95) | Keycap letters |
| `badge-binary-shadow` | rgba(26,32,44,0.35) | Offset shadow copy of the binary strip |
| `badge-caption-plate` | rgba(255,255,255,0.92) | Plate behind the caption line |

The editor placeholder text "404 Photo Not Found" (Inter 28px, #5A6A7A, 5.0:1 on `badge-photo-empty`) appears only in the live editor; the server render swaps in `placeholder-photo.png`.

### Access levels

The access sticker is the only strongly coloured element on the badge. Each level has its own fill with white Barlow 800 text. The same colour appears as a 5px left border on that level's card in the editor's access picker (`.card-access-*`).

| Level | Class | Fill |
|---|---|---|
| ALL ACCESS (band members only) | `all-access` | #1B6B2A |
| PAPER JAM CLEARANCE | `paper-jam` | #CA8A04 |
| RESET AUTHORIZED | `reset` | #0891B2 |
| BSOD CERTIFIED | `bsod` | #2563EB |
| GOSSIP CHANNEL OPEN | `gossip` | #0D9488 |
| OVERTIME EXEMPT | `overtime` | #16A34A |
| STILL ON MUTE | `on-mute` | #475569 |
| FUN IS MANDATORY | `fun` | #C026D3 |
| SOUL EXTRACTION AUTHORIZED | `morale` | #991B1B |
| TRUST FALL EXEMPT | `trust-fall` | #EA580C |
| PIT APPROVED | `pit` | #DC2626 |
| SHRED CERTIFIED | `shred` | #7C3AED |
| STAGE DIVE AUTHORIZED | `dive` | #0EA5E9 |
| FAST TRACK PROMOTED | `fast-track` | #D97706 |
| CORNER OFFICE APPROVED | `corner-office` | #1E40AF |
| THOUGHT LEADER CERTIFIED | `thought-leader` | #14532D |
| PROMOTED BEYOND CAPABILITY | `peter-principle` | #7E22CE |
| ABOVE YOUR PAY GRADE | `above-pay` | #92400E |
| PENDING REVIEW (default) | `pending` | #64748B |
| Custom text | `custom` | #1E3A5F |

At sticker size the text is large text, so the WCAG AA target is 3:1. Every fill except `paper-jam` (2.94:1) and `dive` (2.77:1) meets it. Those two stay as they are because the sticker colours are badge art, so their two axe findings are kept in `tests/e2e/a11y-baseline.json` on purpose.

The list of levels lives in `ACCESS_LEVELS` in `public/js/badge-render.js`; a new level needs an entry there, a `.access-badge.<class>` rule in `badge.css`, and a `.card-access-<class>` rule in `app.css`.

### Print pass colours

The badge prints in two passes. `body.k-layer` prints the black resin pass: binary strip and fine print in pure #000 at weight 800, and the photo frame's top, left and right edges. `body.color-layer` prints everything else on a white ground with square corners: all variable text in #000, the photo frame's bottom edge in #000, and four greens moved lighter so they survive the CMYK conversion (all-access and overtime to #22C55E, thought-leader to #166534, gossip to #14B8A6, the status dot to #4ADE80). The on-screen badge keeps the darker values.

### Directory division headers

Each division in the directory has a dark diagonal gradient header (`linear-gradient(135deg, start 0%, end 100%)`) with #F1F5F9 text: Executive #1B6B2A to #145220, IT #1E3A5F to #1A2F4E, Office #2D4A3E to #1F3630, Corporate #3D2D5C to #2D1F46, Punk #5C2D2D to #461F1F, Independent Contractors #5C4B1F to #463A16.

## Typography

### Families and faces

All fonts are self-hosted woff2 files in `public/fonts/`, registered with `font-display: swap` in `badge.css` (Barlow, Inter, JetBrains Mono 600) and `app.css` (JetBrains Mono 400 and 700). The editor, dashboard, 404 and recovery pages load `badge.css` as well as `app.css`, so Barlow and Inter are registered there; the table tent registers its own faces. No page in scope loads fonts from another host.

| Family | Faces shipped | Role |
|---|---|---|
| Barlow | 400, 800 (and 800 italic) | Official voice: badge name, keycaps, logo, access sticker; app headings, buttons, display inputs |
| Inter | 500, 700 | Badge department (700) and title (500); app body, nav, labels |
| JetBrains Mono | 400, 600, 700 | Badge employee ID, song, caption, fine print, binary strip; app labels, counts, IDs, terminal text |

Only the faces above exist, so the browser maps other weights to the nearest face. Barlow 700, which the chrome declares for buttons and popover titles, renders with the 800 face. Inter 400 (the body default) renders with the 500 face, and Inter 600 with the 700 face. JetBrains Mono 800 renders with the 700 face. When adding styles, declare a weight that has a face.

### App chrome scale

| Token | Font | Size | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `display` | Barlow | 28px (`clamp(22px, 5vw, 28px)`) | 800 | 3px | App header title, uppercase |
| `headline-lg` | Barlow | 24px | 800 | 3px | Directory title "Help Desk LLC." |
| `headline-md` | Barlow | 22px | 800 | 3px | Active department heading |
| `headline-sm` | Barlow | 18px | 800 | 2.5px | Division header name |
| `stat-value` | Barlow | 28px | 800 | 0 | Admin stat numbers |
| `input-display` | Barlow | 18px | 800 | 2px | Popover text inputs, uppercase (the title field keeps mixed case) |
| `popover-title` | Barlow | 16px | 700 | 1px | Popover header, uppercase |
| `button-lg` | Barlow | 16px | 700 | 2px | `.btn`, Join the Org, uppercase |
| `button-md` | Barlow | 14px | 700 | 1.5px | Popover Done, incident button, uppercase |
| `button-sm` | Barlow | 13px | 700 | 0 | `.btn-sm` |
| `grid-name` | Barlow | 12px | 800 | 0.5px | Name on a directory card, uppercase; 11px on phones |
| `grid-title` | Inter | 11px / 1.3 | 500 | 0 | Title on a directory card |
| `nav` | Inter | 14px (`clamp(12px, 2.5vw, 14px)`) | 600 | 0.5px | Header nav links, view menu trigger, uppercase |
| `body-lg` | Inter | 15px / 1.6 | 400 | 0 | Incident report description |
| `body-md` | Inter | 14px / 1.6 | 400 | 0 | Modal text, toasts, success banner |
| `body-sm` | Inter | 13px | 600 | 0 | Option buttons, menu items, load-more |
| `label-ui` | Inter | 12px / 1.25 | 600 | 0.5px | Choice cards in popovers, uppercase |
| `label-mono` | JetBrains Mono | 11px | 400 | 1.5px | Popover section labels, char counts, uppercase |
| `data-mono` | JetBrains Mono | 13px | 600 | 1px | Badge ID chip, ticker, randomize button |
| `terminal` | JetBrains Mono | 15px / 1.8 | 400 | 0 | Onboarding terminal; the boot screen uses line-height 2 |

### Badge scale

Badge sizes are pixels on the 1276 x 2026 canvas. On screen the editor shows it at 0.42 scale, so 82px reads as about 34px.

| Token | Font | Size | Weight | Tracking | Element |
|---|---|---|---|---|---|
| `badge-keycap` | Barlow | 92px | 800 | 0 | H-E-L-P-D-E-S-K keycaps, uppercase |
| `badge-name` | Barlow | 82px | 800 | 5px | Name, uppercase, one line |
| `badge-logo` | Barlow | 80px | 800 | 0 | "HD" logo tile |
| `badge-department` | Inter | 62px / 1.2 | 700 | 2px | Department, uppercase, one line |
| `badge-title` | Inter | 62px / 1.2 | 500 | 0 | Job title, mixed case, one line |
| `badge-access` | Barlow | 44px | 800 | 4px | Access sticker, uppercase |
| `badge-employee-id` | JetBrains Mono | 52px | 700 | 4px | HD-XXXXX, rotated 90 degrees beside the photo |
| `badge-issued` | JetBrains Mono | 34px | 800 | 2px | "ISSUED MM.DD.YY" after the ID |
| `badge-song` | JetBrains Mono | 46px | 700 | 2px (14px in barcode style) | Song title under the waveform, uppercase |
| `badge-duration` | JetBrains Mono | 50px | 700 | 1px | Song length |
| `badge-caption` | JetBrains Mono | 42px / 1.3 | 700 | 2px | Caption line ("SCAN TO FILE COMPLAINT"), uppercase |
| `badge-fine-print` | JetBrains Mono | 36px | 600 | 1px | Vertical fine print on the right edge, uppercase |
| `badge-binary` | JetBrains Mono | 38px / 1.4 | 600 | 2px | Vertical binary strip on the left edge |

Name, department, title and song are single-line (`white-space: nowrap`); `public/js/badge-render.js` shrinks the font size of a long value until it fits, rather than wrapping or cutting it.

## Layout

### Badge geometry

Fixed positions on the 1276 x 2026 card:

- **Navy stripe**: full width, 240px tall, at the top. Eight keycaps (140px square, 10px apart) spell H-E-L-P, a 28px space, then D-E-S-K, centred in the stripe.
- **Content column**: padding 260px top, 160px each side, 40px bottom, centred.
- **Photo frame**: 740 x 720px, with a 30px top margin and a 48px bottom margin. The access sticker overlaps its bottom edge by 33px, centred.
- **Employee ID**: rotated 90 degrees, 85px to the right of the photo frame, green status dot then ID then issue date.
- **Info block**: name, a 60%-wide 4px rule (#333333), department, title.
- **Waveform**: 230px tall, 60 bars from the real RMS data of each song, pushed to the bottom of the info block (`margin-top: auto`, 190px bottom margin) and extending 60px past it on each side.
- **Caption**: an 800px plate at top 1830px.
- **Logo tile**: 200px square, 36px from the bottom-left corner.
- **Fine print**: vertical text on the right edge, 32px in, from 380px down to 200px above the bottom.
- **Binary strip**: vertical, left edge, 20px in, 116px wide, from 250px down. It spells HELP DESK in binary and is mirrored (`scale(-1, -1)`).

### Editor

The editor is one centred column. The badge preview is the interface: every field on it is clickable and opens a popover anchored beside it (arrow pointing at the badge) on desktop, or a bottom sheet on phones.

- Preview: on laptop and desktop screens `fitPreviewToScreen()` in `app.js` sets the scale (CSS `--preview-scale`, at most 0.42 in an 860px wrapper, at least 0.26) so the header, hint, badge and action row fit the window height and Join the Org is on screen without scrolling. `scale(0.26)` in 540px at 640px wide and below; `scale(0.18)` in 280px on landscape screens under 500px tall.
- Below the preview, a centred row of pill buttons: `sudo randomize` and Join the Org. Once the badge is saved the main button reads Save Changes, and a muted, disabled "Saved" while nothing has changed.
- Popover: 380px wide, 14px 18px 18px body padding, list area scrolls (max 400px) while the input, Prev/Next row and Done button stay pinned.
- Bottom sheet (640px and below): full width, max 60dvh, rounded top corners only, a 36 x 4px grab handle, the close button floating top-right level with the field tag (no header row of its own), and the Done button full width along the bottom edge, fully inside the sheet and at least 44px tall, with the safe-area inset added.

### Directory

- Container: max 1400px, 32px side padding (12px on phones), 48px bottom padding so the fixed 36px ticker never covers the last row.
- Grid: `repeat(auto-fill, minmax(150px, 1fr))` with a 12px gap. Fixed columns by width: 3 at 640px and below (6px gap), 4 from 641 to 900px, 5 from 901 to 1100px, 8 at 1400px and up. The five executive cards centre at 150-180px each.
- Division sections sit 32px apart, each with a gradient header and a 2 x 12px connector line down to its grid.
- Stats panel (donut, newest hire, most requested) sits above the grid with 58px gaps; on phones it collapses behind a toggle.

### Admin

Full-width bars capped at 1400px and centred: header (16px 24px), stat cards (16px gaps), filters, table. The table header uses mono uppercase labels; rows are 6px 10px.

### Spacing

The chrome uses a loose 4px-based scale. Most gaps are 8px or 12px; most paddings are 8, 12, 16, 20 or 24px.

| Token | Value | Typical use |
|---|---|---|
| `xxs` | 4px | Icon gaps, tight chips |
| `xs` | 6px | Choice grid gap, pill padding |
| `sm` | 8px | Default gap, small button padding |
| `md` | 12px | Directory grid gap, modal button gap |
| `lg` | 16px | Header gap, section gap |
| `xl` | 20px | Modal padding, editor side padding |
| `xxl` | 24px | Header and toast side padding |
| `xxxl` | 32px | Directory side padding, division spacing |
| `section` | 40px | Login card, empty-state padding |
| `touch-target` | 44px | Minimum tap size on phones |

## Elevation & Depth

The chrome is mostly flat: depth comes from the step between `surface-base` and `surface-card` and from 1-2px `border` lines. Shadows are used for things that float.

| Level | Value | Use |
|---|---|---|
| Focus ring (inputs) | `0 0 0 3px rgba(91,141,239,0.15)` | Text inputs and selects on focus |
| Resting float | `0 4px 12px rgba(0,0,0,0.3)` | Secondary pill buttons |
| Lifted float | `0 6px 16px rgba(0,0,0,0.4)` | Secondary pill buttons on hover |
| Menu | `0 8px 24px rgba(0,0,0,0.4)` | View dropdown menu |
| Popover | `0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3), 0 0 30px rgba(91,141,239,0.25)` | Editor popover (blue glow) |
| Modal image | `0 8px 32px rgba(0,0,0,0.5)` | Badge detail image |
| Coloured float | `0 4px 16px` in the element's own colour at 0.4 | Toasts (green or red); Join the Org adds `0 2px 4px rgba(0,0,0,0.3)` under its green layer |
| Card hover | `0 4px 16px rgba(46,125,255,0.15), 0 2px 8px rgba(0,0,0,0.3)` | Directory card hover; band members use green `rgba(34,197,94,0.2)` |

Glows mark live or special things: the gold spotlight on a featured card (`0 0 24px rgba(212,168,67,0.5), 0 0 48px rgba(212,168,67,0.2)` with other cards dimmed to `brightness(0.3)`), the newest-hire card's pulsing green glow, and the faint gold glow around the terminal box and incident card.

On the badge, depth is physical: keycaps have a hard 5px drop (`0 5px 0 rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.15)`) so they read as real keys, and the access sticker sits on the photo with `0 4px 16px rgba(0,0,0,0.25)`. Print passes drop all shadows.

## Shapes

The chrome has three radii, plus a square-cornered form style.

| Token | Value | CSS var | Use |
|---|---|---|---|
| `form` | 2px | | Incident report card and button (a paper form) |
| `sm` | 6px | `--radius-sm` | Inputs, small buttons, choice cards, nav links, menu items |
| `md` | 12px | `--radius-md` | Large buttons, popovers, modals, cards, toasts, division headers |
| `pill` | 50px | `--radius-pill` | Join the Org and the other pill buttons, chips, filter pills |

The badge has its own radii at print scale: card 75px (the server masks the PNG corners at 5.88% of its width; the colour pass prints square), access sticker 32px, photo frame 24px, logo tile 20px, keycaps 16px, sticker waveform panel 8px, caption plate 4px. Waveform bars are square (barcode style) or fully round (sticker style, `999px`).

## Components

### Badge parts

- **Keycap header** (`.navy-stripe`, `.key`): the signature. Translucent white keys on navy with a hard bottom shadow, spelling the band name. Never replace with a flat wordmark.
- **Photo frame** (`.photo-frame`): 6px `badge-navy-deep` border, 24px radius, cover-cropped photo. Empty state is light grey-blue.
- **Access sticker** (`.access-badge.<level>`): white uppercase Barlow 800 on the level colour, pill-shaped, overlapping the photo's bottom edge like a clearance sticker. Every preset label fits at 44px; a typed-in label (up to 28 characters) too wide for the badge's 956px content column shrinks in 2px steps until the pill fits, never below 24px (`fitAccessSticker()` in `badge-render.js`).
- **Employee ID strip** (`.employee-id`): rotated mono text beside the photo with the green status dot and issue date.
- **Waveform** (`.waveform-sticker`): two styles. Barcode (default): square bars, 2px gap, no panel, song name spaced 14px like barcode text. Sticker: mirrored round-capped bars centred on a #FAFAFA panel with a #CCD5DE 2px border.
- **Caption** (`.badge-caption`): one mono line on a near-opaque white plate near the bottom, a fan-editable deadpan instruction.
- **Fine print and binary strip**: the "security printing" on the two long edges. They print in the black resin pass.
- **Logo tile** (`.logo-icon`): "HD" in a deep navy rounded square, bottom-left.

### Editor

- **Badge hover**: editable fields get an 8px `rgba(91,141,239,0.5)` outline offset 14px on hover (at badge scale). A one-time `discoverPulse` flashes the same outline over each field on first load.
- **Edit hint**: mono uppercase line that pulses from `accent-blue` up to `accent-blue-hover` and back at full opacity, so its dimmest frame still reads at 5.25:1; hidden while a popover is open.
- **Field problem** (`.popover-problem`): one line of Inter 13px in `danger-text` under the field's input, saying what is wrong and what to do ("That title belongs to the band. Pick another one."). The input gets `aria-invalid`. Join opens the popover of the first field with a problem (no name, or a band value the editor or the server refused) instead of showing a toast.
- **Popover** (`.popover`): `surface-card` with a 4px `accent-blue` border, `md` radius, blue-glow shadow, header with uppercase Barlow title and a 44px close button. Inside: a two-column grid of choice cards, a disclosure for custom text where presets are the expected path, a display-style input with a live character count, Prev/Next with an "X of 7" position (`label-mono`, 11px), and a full-width Done button. Back and Next carry accessible names that start with their visible words ("Back to the previous field", "Next field"). The arrow on the badge side stays level with the field's centre, also when the popover is moved up or down to stay on screen (`--arrow-y`, set by `positionPopover()`), and keeps 22px clear of the rounded corners.
- **Choice card** (`.card`): `surface-base`, 2px `border`, uppercase Inter 600 12px. Hover: `accent-blue` border on a 0.08 tint. Selected: `accent-blue` border, 0.15 tint, `accent-blue-hover` text and a check mark in the corner, so selection never relies on colour alone.
- **Buttons**: `.btn` (large, `md` radius, uppercase Barlow 16px, 2px tracking) in `-primary`, `-secondary`, `-danger` and `-ghost`; `.btn-sm` for compact actions. Pill buttons (`.fab-*`) are reserved for the main editor actions.

### Directory

- **Header**: "Help Desk **LLC.**" with "LLC." in gold, a mono subline, and a gold odometer headcount that rolls digit by digit.
- **Department filter**: pill buttons with a mono count chip; on phones a native select replaces them.
- **Directory card** (`.badge-grid-card`): square photo (object-position 30% from the top) over a name and title, `surface-card`, `md` radius, 1px `border`. Name (`grid-name`) and title (`grid-title`) keep their size and wrap to two lines, then end in an ellipsis; they never shrink. Hover lifts 2px with a blue border; band members get a green-tinted card and a green hover. The visitor's own card has an `accent-blue` frame and a "You" tag (`own-badge-tag`) on the photo.
- **Find my badge** (`.find-own-btn`): an outline pill under the department filter, shown only to a visitor with a badge saved in this browser. It scrolls their card to the middle of the screen and flashes its frame three times; when the card is not on the loaded page it opens the badge instead.
- **Skeleton loading**: placeholder cards with a shimmer from #2A2A32 to #3A3A44, shown while the directory loads.
- **Stock ticker**: fixed 36px bar at the bottom, mono 13px, scrolling company "news" with green up arrows, blue labels and gold "new" items; pauses on hover.
- **Header nav**: link labels never wrap (`white-space: nowrap`); when the header is too narrow, whole links and the saved-badge pill move to a new row.
- **Arcade roster** (`.arcade-slot`, sized by `_autoSizeGrid()` in `view-arcade.js`): above 767px the slots fill two rows; at 767px and below there are five per row (about 64px wide at 390px), as many rows as the roster needs, scrolling when the screen is too short. Names (`.arcade-slot-name`) are 11px at every width, the chrome floor, ending in an ellipsis when wider than the slot; at 390px a cut name keeps at least eight letters.
- **View menu**: a dropdown with each view's icon, label, short description and keyboard key. Beside it, in every view but Grid, a **Back to badge** link (`view-back-link`) leads to the editor, because the themed views hide the header nav.

### Feedback and system screens

- **Toast** (`showToast(message, type, duration, action)`): top-centre, `md` radius, success on `accent-green-dark`, error on `error-fill`, or info on `surface-card` with a 1px `border`, white Inter 14px. A toast can carry one action button (`toast-action`, at least 44px tall), such as Undo after `sudo randomize`. The admin dashboard uses `.admin-toast` (top-right, success / error / info). Toasts replace browser `alert()` everywhere.
- **Modals**: dark overlay (`rgba(0,0,0,0.85)` to `0.9`), `surface-card` panel with 2px `border` and `md` radius, mono uppercase header strip.
- **Boot sequence and onboarding terminal**: first-visit "corporate intranet" boot on `terminal-black` with green mono text, grey labels, gold warnings and blue values, plus a skip hint. The onboarding terminal adds a scan-line sweep over the new badge.
- **Table tent** (`table-tent.html`): a printable 5x7 orientation card with its own styles. Its grey text is #767676 on white (4.54:1, the lightest grey that meets AA there) and #5F5F5F for the page labels on the #E8E4DF backdrop; on the `badge-navy-deep` back, text is white at 0.5 opacity or more.
- **404 incident report**: a form-style card with a gold mono header, label/value rows, a severity field in green and a status field in amber, and a gold "return" button with 2px corners.
- **Loading overlay**: `rgba(28,28,34,0.95)` with a 40px spinner (`border` ring, `primary` top edge).

### Admin (HR dashboard)

Same tokens and fonts as the app, presented as an internal HR tool: a "Restricted Access" sign-in card (mono label in `accent-blue`, Barlow heading, `primary` button), a header with a 2px `accent-blue` underline, stat cards with Barlow 800 numbers over mono labels, filter inputs, a dense table with mono uppercase headers and mono IDs, small outline action buttons with text labels (Delete set apart by a gap and `danger-text`), and a print queue. Status is a row of mono uppercase text tags, never a colour alone: Visible (green outline), Hidden (`text-muted`), Paid (green, tinted), Printed (`accent-blue-hover`), Flagged (`warning`), Band (`accent-gold`, tinted). Destructive confirmations use a red heading and a red confirm button.

## Motion

Motion is short and functional; the app is used at a merch table and on a projector, so nothing should slow a person down.

- **Default transition**: 150ms (`0.15s`) on colour, border and background. Larger state changes (toasts, overlays, the edit hint) use 300ms.
- **Hover in, hover out**: directory cards and pill buttons lift 2px in 125ms ease-out; directory cards settle back in 300ms ease-out, pill buttons in 200ms.
- **Press**: `transform: scale(0.97)` on buttons, `0.96` on pill buttons, `0.98` on directory cards, each at 50ms.
- **Entrances**: directory cards fade up 12px over 300ms with a 40ms stagger (capped at the 20th card); Find my badge flashes the visitor's card frame three times over 2.4s; a card arriving live from the server scales in over 3s; popovers rise 8px over 150ms; the view menu drops 4px over 120ms.
- **Ambient loops**: the edit hint pulse (2.5s), ticker scroll (60s, 10s on phones), terminal cursor blink (0.8s), newest-hire glow (2s), skeleton shimmer (1.5s).
- **Page changes**: `@view-transition { navigation: auto; }` cross-fades between the editor and the directory.
- **Reduced motion**: a global `prefers-reduced-motion: reduce` rule in `app.css` cuts every animation and transition to 0.01ms; the scan line and live-card entrance have their own off switches.

## Do's and Don'ts

### Do

- Play the corporate joke straight: uppercase Barlow 800 for official things, mono for IDs and bureaucratic labels, deadpan copy ("Join the Org", "Authorized Personnel Only", themed error messages instead of technical ones).
- Use the `app.css` custom properties (`--surface-*`, `--text-*`, `--accent-*`, `--radius-*`) for every new chrome style instead of a literal value.
- Use `primary` for the one filled primary button in a view, and `accent-blue` for borders, selection, focus and active states.
- Give every interactive control a hover state, a `:focus-visible` state (2px `accent-blue-hover` outline, 2px offset) and a press state (`scale(0.97)` at 50ms).
- Keep tap targets at least 44px tall on phones.
- Pair colour with a second signal for state: the check mark on selected cards, the text label on status values.
- Report results and errors with `showToast()` (or `.admin-toast` in the dashboard).
- Keep animations under the global reduced-motion rule, and give any new ambient or long animation its own `prefers-reduced-motion` off switch.
- Scope editor-only badge tweaks to `#badgePreviewArea` (as the name placeholder does) so the server render and the print stay untouched.
- Treat a change to `badge.css` as a print change: check the screen preview, the K-layer pass and the colour pass, and make a test print.
- Keep one line of text per badge field; fit long values by shrinking, never by wrapping.

### Don't

- Don't set any chrome text below 11px. Mono labels sit at 11px; body text at 13-15px.
- Don't track text wider than 3px on Barlow display caps or 2px on mono labels. Wide tracking on small text reads as generated, not designed.
- Don't use red for anything other than destructive actions and failures: not for decoration, not for a neutral state such as "hidden", not for a primary button.
- Don't add a second warm accent: gold/amber is the only one in the chrome.
- Don't use `alert()`, `confirm()` or `prompt()`; use toasts and the styled confirm dialog.
- Don't remove an outline on focus without drawing a visible replacement.
- Don't load fonts or styles from another host; add the woff2 to `public/fonts/` and register it with `font-display: swap`.
- Don't declare a font weight that has no face (Barlow 700, Inter 600, JetBrains Mono 800); the browser silently substitutes another face.
- Don't add inline `style=""` attributes for anything reusable; put it in the stylesheet.
- Don't add new radii; pick `sm`, `md`, `pill` or, for form-style screens, `form`.
- Don't add access-level colours without checking them against white text at sticker size, and against the colour-pass print.
- Don't touch the keycap header, binary strip, fine print or the navy/white structure of the badge for styling reasons; they are the identity of the card and are tied to the print passes.
- Don't build on `game.html` or `game.css`.

## Consistency Checks

### Colour ratchet

`bun run lint:style` runs stylelint (config `.stylelintrc.json`) over `public/css/*.css` and the `<style>` blocks of `public/*.html`, counts its warnings per file, and compares them with `tests/style-baseline.json`. CI runs it after Lint. It counts two kinds:

- **`colour`**: a colour written as a literal (hex, `rgb()`/`rgba()`, `hsl()`/`hsla()` and the other colour functions, or a CSS named colour such as `white`) instead of a `var(--...)` token. The rule is `hdbadge/no-raw-colour` in `scripts/stylelint/no-raw-colour.js`. Literals are allowed in custom properties declared directly in `:root` (the token block in `app.css`), and `transparent` and `currentColor` are allowed everywhere. Badge artwork is content, not chrome, so it is exempt: by file `badge.css`, `badge-back.html` and `k-calibration.html` (the badge and its print templates), `arcade.css`, `rack.css`, `reviewboard.css` and `flap-base.css` (the themed views' own palettes) and the legacy `game.css`; by selector the access picker's sticker colours (`.card.card-access-*`) and editor-only badge tweaks (`#badgePreviewArea ...`).
- **`font-px`**: a `font-size` or `font` shorthand in px, in every file, the exempt ones included.

`style=""` attributes are not checked.

The baseline only moves down:

- A file whose count grows fails the check. Run `bunx stylelint <file>` to see every line, find the one you added, and use a token instead.
- A file whose count falls fails too, with a message to lower the baseline. Run `STYLE_UPDATE=1 bun run lint:style` and commit `tests/style-baseline.json` with the fix.
- A new colour token goes into the `:root` block in `app.css` and into the Colors section above in the same commit.

### Component gallery

`/gallery.html` (`public/gallery.html`) shows every shared chrome piece in each state it has: default, hover, focus, pressed or selected, disabled and error. It loads `app.css`, `admin.css` and `badge.css` and uses the class names the app's scripts build, so it shows what the real CSS draws. Its own `<style>` only lays the page out and takes floating pieces (popover, toasts, modal, open menu) out of fixed positioning. It is marked `noindex` and no page links to it.

Hover and focus cannot be shown at rest, so those cells carry `data-force="hover"` (or `focus`, `focus-visible`, `active`). `tests/e2e/gallery.pw.ts` forces them through the browser's DevTools protocol and saves one full-page screenshot per theme to `test-results/gallery/gallery-<theme>.png` (`bunx playwright test gallery`). The app has one theme, Dark; a new theme is one more entry in the spec's `THEMES` list. A new shared component, or a new state of one, gets a cell in the gallery in the same commit.

## Known Drift

Places where the shipped code uses a value other than the token above. Nothing here has been changed; each row names the suggested token for the next cleanup pass. Line numbers are for `public/css/app.css` unless another file is named.

### Colour

| Value in code | Where | Suggested token |
|---|---|---|
| `#5B8DEF` as a filled button | `.wave-btn.active` (791), `.submit-success-share` (1215) | `accent-blue-fill` for filled buttons with white text; keep `accent-blue` for borders and selection |
| `#36363F` | `.btn-sm:hover` (824) | `surface-raised` as a custom property |
| `#e5e7eb` | ticker, terminal, boot values, incident values, donut total (2302, 2340, 2390, 2521, 2623, 2753) | `text-primary` |
| `#F1F5F9` | division header text, donut count, newest hire, most-requested song (1062, 2784, 2825, 2877) | `text-primary` |
| `#CBD5E1` | donut legend (2764) | `text-secondary` |
| `#93C5FD` | stats card label (2802) | `accent-blue-hover` |
| `#6b7280` | terminal prompt, `kbd` (2384, 3061) | `text-disabled` |
| `#FFC134`, `#F59E0B` | ticker and terminal "new"/warn (2347, 2393); the incident status (2629) | `warning` for warnings, `accent-gold` for highlights |
| `#22C55E` vs `#16A34A` | badge status dot: set from JS (`public/js/badge-render.js` 124) and in `badge.css` (295) | `badge-status-live` in one place |

### Typography

| Value in code | Where | Suggested token |
|---|---|---|
| 10px text | `.card-meta` (562), `.privacy-label` (1302), `.dept-count` (1549), phone `.dept-filter-btn` (1967), phone `.donut-legend-name` (2078), phone `.stats-card-label` (2098), `.most-requested-sub` (2850), menu `kbd` (3059); `admin.css` table header (253), `.pq-count-badge` (798), phone `.stat-label` (887) | `label-mono` (11px) or `label-ui` (12px) |
| 4px tracking | admin sign-in label (`admin.css` 31, 11px mono), admin header title (`admin.css` 110), directory section heading (1499) | 2px on mono, 3px on Barlow display |
| 3px tracking on 11px mono | `.privacy-modal-header` (1284) | `label-mono` (1.5px) |
| Barlow 700 (renders as 800) | popover title and field tag, Done, `.btn`, `.btn-sm`, Join the Org, print FAB, loading text, incident button, custom department subheader, most-requested song, admin sign-in button | declare 800, or ship a 700 face |
| Inter 600 (renders as 700); Inter 400 body (renders as 500) | nav, cards, option buttons and others; `body` default | declare 500 or 700 |
| JetBrains Mono 800 (renders as 700) | `.issued-date` (`badge.css` 302), K-layer binary and fine print (`badge.css` 647, 678) | 700 |
| Orbitron 900 registered, never used | `badge.css` 45-51 | remove the `@font-face` |
| 56 inline `style=""` attributes | `admin.html` | `admin.css` classes |

### Shape

| Value in code | Where | Suggested token |
|---|---|---|
| 10px radius | admin stat card, analytics panel, print-queue card (`admin.css` 157, 502, 722) | `md` |
| 20px radius | `.dept-filter-btn` (1528) | `pill` |
| 8px radius | skip link bottom corners (2229), print-queue count chip (`admin.css` 800) | `sm` or `pill` |
| 4px and 3px radius | admin action buttons (`admin.css` 378), print-queue thumbnail (`admin.css` 731), `kbd` (3059) | `sm` |

### States and contrast

| Issue | Where | Suggested fix |
|---|---|---|
| No styled `:focus-visible` (browser default ring shows) | `.card`, `.wave-btn`, `.privacy-opt-btn`, `.popover-close`, `.app-nav-link`, `.dept-filter-btn`, `.load-more-btn`, `.view-dropdown-trigger`, `.view-dropdown-item`, `.badge-grid-card`, `.fab-print`, `.submit-success-share`, `.submit-success-download`, `.stats-toggle-btn` | 2px `accent-blue-hover` outline, 2px offset |
| Focus outline removed with only a faint background | `.popover-nav-arrow` (714), `.vote-banner-cta` (3187), `.vote-banner-close` (3207) | add the outline back |
| No press state | the same controls as the first row | `scale(0.97)` at 50ms |
| `transition: all` | 23 rules across `app.css` and `admin.css` | list the properties that change |
| Native `confirm()` and `prompt()` dialogs | remove-badge confirm (`public/js/app.js` 1685); re-render, render and recovery-link dialogs (`admin.html` 608, 824, 1217) | the styled confirm dialog (`.confirm-overlay`) and a toast or modal with a copy button |
| White on `danger-hover` is 3.76:1 | `.btn-danger:hover`, admin confirm hover | keep `danger` on hover and change the border or shadow instead |
| White on `primary` is 3.82:1; on `primary-hover` 2.58:1 | `.btn-primary` at 16px and the skip link at 14px, both below the 18.66px bold large-text size | darker fill or larger label |
| `text-disabled` on `surface-base` is 4.44:1 | idle nav links | `text-muted` |
| White on access fill under 3:1 (kept) | `paper-jam` 2.94:1, `dive` 2.77:1 | none: the sticker colours are badge art; both stay in the axe baseline |
| No disabled style on `.btn` | a disabled `.btn-primary` looks enabled (seen in the component gallery) | `opacity` and `cursor: not-allowed`, as `.fab-submit:disabled` does |
| Selected check mark overlaps the duration | `.card.card-song.selected` (`::after` over `.card-meta`) | right padding on selected song cards |

### Lint notes

`bunx @google/design.md lint docs/DESIGN.md` reports no errors. Its warnings are all `contrast-ratio` checks against WCAG AA 4.5:1:

- Four are false positives from translucent colours, which the linter compares without blending them onto the surface below: the keycap letters on the keycap face, and `accent-blue-hover` text on `accent-blue-tint` in `nav-link-active`, `choice-card-selected` and `department-pill-active`. Blended onto the navy stripe and `surface-base`, both pairs pass.
- `badge-status-dot` (3.30:1) is a coloured dot, not text; it passes the 3:1 rule for graphics.
- Seven access stickers (`paper-jam`, `reset`, `gossip`, `overtime`, `trust-fall`, `dive`, `fast-track`) sit below 4.5:1. At 44px Barlow 800 the sticker is large text, where AA asks for 3:1; five of them meet that, and `paper-jam` and `dive` do not (kept as badge art, see Access levels).
- The rest (`nav-link`, `button-primary`, `button-primary-hover`, `skip-link`, `button-danger-hover`) are real shortfalls in the shipped colours and are listed in the table above. The tokens record what the code does; fix the code, then the token.

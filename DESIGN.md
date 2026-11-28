---
name: Tallyfin
description: Self-hosted subscription manager for a Jellyfin server, dressed in the Protocol homelab design system.
colors:
  background: "oklch(0.17 0.01 255)"
  sidebar: "oklch(0.19 0.01 255)"
  card: "oklch(0.215 0.012 255)"
  popover: "oklch(0.24 0.013 255)"
  muted: "oklch(0.245 0.012 255)"
  secondary: "oklch(0.26 0.012 255)"
  accent: "oklch(0.28 0.013 255)"
  border: "oklch(0.3 0.014 255)"
  input: "oklch(0.5 0.015 255)"
  muted-foreground: "oklch(0.69 0.018 255)"
  foreground: "oklch(0.94 0.006 255)"
  primary: "oklch(0.94 0.006 255)"
  primary-foreground: "oklch(0.19 0.012 255)"
  signal: "oklch(0.8 0.15 160)"
  signal-soft: "oklch(0.3 0.06 160)"
  success: "oklch(0.78 0.14 160)"
  warning: "oklch(0.82 0.14 80)"
  destructive: "oklch(0.68 0.19 22)"
  destructive-foreground: "oklch(0.2 0.03 25)"
  chart-2: "oklch(0.7 0.14 255)"
  tag-amber: "oklch(0.32 0.05 70)"
  tag-amber-foreground: "oklch(0.87 0.09 80)"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, Instrument Sans Variable, ui-sans-serif, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: "48px"
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, Instrument Sans Variable, ui-sans-serif, sans-serif"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: "42px"
    letterSpacing: "-0.03em"
  kpi:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, Instrument Sans Variable, ui-sans-serif, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: "36px"
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  wordmark:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, Instrument Sans Variable, ui-sans-serif, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "24px"
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, Instrument Sans Variable, ui-sans-serif, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Instrument Sans Variable, Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "Instrument Sans Variable, Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "18px"
  mono:
    fontFamily: "JetBrains Mono Variable, JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  button-default:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 16px"
  button-default-hover:
    backgroundColor: "{colors.accent}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 16px"
  button-ghost:
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 16px"
  button-ghost-hover:
    backgroundColor: "{colors.accent}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.destructive-foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 16px"
  button-sm:
    rounded: "{rounded.md}"
    height: "32px"
    padding: "0 12px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 12px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
  badge:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "22px"
    padding: "0 8px"
  nav-link:
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "0 8px"
  nav-link-active:
    backgroundColor: "{colors.accent}"
  pill-tabs:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    padding: "3px"
  pill-tab-active:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "28px"
    padding: "0 12px"
  chip:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.full}"
    height: "28px"
    padding: "0 10px"
  chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
  icon-button:
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.sm}"
    size: "28px"
  icon-button-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.foreground}"
  hold-panel:
    backgroundColor: "{colors.signal-soft}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  filters-panel:
    backgroundColor: "{colors.popover}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
    width: "280px"
  filters-count:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.full}"
    height: "18px"
    padding: "0 5px"
  toast:
    backgroundColor: "{colors.popover}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "10px 6px 10px 14px"
    width: "360px"
  modal:
    backgroundColor: "{colors.popover}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    width: "560px"
---

# Design System: Tallyfin

Upstream source of truth: **Protocol**, the homelab's shadcn/ui-based design system (https://claude.ai/artifact/WqZA2Gv7mMRCyK2QDQ1Hpf). Tallyfin carries Protocol's token names and values verbatim in `frontend/src/tokens.css`; when Protocol changes, that file changes first and this document follows. The values below are the dark (home) theme; the light theme redefines the same token names under `[data-theme="light"]` (see the sidecar for each light value).

## Overview

**Creative North Star: "One Unit on the Rack"**

Tallyfin is one app on the Protocol homelab rack. The chrome is rack ink and chassis grey, quiet enough that the people and the amounts they owe are the loudest thing on screen. Colour is spent the way a rack unit spends it: one green status LED, lit only on what is live, current, or waiting on you, and never larger than a light. Everything else is ink, grey, and a hairline border.

Density is operational, not editorial: 14px body on 20px lines, 32px nav rows, 36px controls, tables with tabular figures. The one moment of size is the page title in Bricolage Grotesque; below it, Bricolage at 18px names each card and section, and past that hierarchy comes from weight and grey steps, not scale. Nothing is set in small capitals; every label is sentence case. Each page says a thing once: no tile restating a list beside it, no nag repeated per card, no empty card standing in for absent data. Dark is home: the app opens dark unless the person has pinned light, and the light theme is a faithful mirror, not the reference.

This world replaced Tallyfin's earlier warm-paper, serif-titled, violet-ribbon look. None of that vocabulary (paper tones, Newsreader or Geist, the violet ribbon) belongs here.

**Key Characteristics:**
- Rack-ink background stepping up in small cool-grey increments (hue 255) for sidebar, card, popover, muted and accent surfaces.
- Ink primary: the primary button is the foreground colour, not a hue.
- One signal green, used like an LED: focus ring, the dot in the mark, the current-page marker, the phone's active tab icon, a clean sync, the caret. Its dimmed partner, Signal Soft, tints only the all-clear disc and the one panel that is waiting on you. It never fills a chart.
- Status shown as a neutral chip with a coloured LED dot and the word.
- Instrument Sans for UI, Bricolage Grotesque for display, JetBrains Mono for machine data.
- Hairline borders on every surface; shadows sit underneath, never instead.
- Sentence case throughout; no uppercase labels anywhere.
- Say it once: setup nags live in one page banner, explainers fold away, empty sections disappear.

## Colors

Cool, near-neutral greys on hue 255 carry the whole interface; saturated colour appears only as small lights that report state.

### Primary
- **Ink** (`primary` / `foreground`): the primary button fill, selected chips (quick picks and reminder-day toggles), the count pill on the Filters button, checkbox accent, all body text, and the one revenue bar that is the month in progress. In the dark theme it is the pale foreground; in light it is near-black. The primary action is always ink, never green.

### Secondary
- **Signal Green** (`signal`): the status LED. It lights the 2px focus ring (via `ring`), the dot inside the Protocol p mark, the 3px marker beside the current nav item, the active tab icon in the phone tab bar and More sheet, the Sync button LED after a clean sync, the text caret, and the check inside the "Everyone's paid up" disc. Mixed 45% into the hairline, it edges the Settings save bar while changes are unsaved. It never fills a surface, a chart bar or a progress bar, and never sets text.
- **Signal Soft** (`signal-soft`): the dimmed signal. It is text selection, the fill of the 44px "Everyone's paid up" disc that holds the signal check, and the fill of the hold panel on Reminders ("Automatic enforcement is waiting for you." with its Start button), the one surface that exists only because it is waiting on the person.

### Tertiary
- **Status Green** (`success`): paid-up and connected LEDs, positive KPI hints, success toasts and banners. Same hue as signal, a step dimmer; it reports a state rather than marking the current thing.
- **Amber** (`warning`): the due-soon LED, due-soon dates on phone cards, and warning text. The warning banner (missing notification channel, mixed plan currencies) uses the paired `tag-amber` / `tag-amber-foreground` fill and icon.
- **Alarm Red** (`destructive`): overdue and unreachable LEDs, the overdue badge's word and border, error banners, issues, failed sync LED, destructive buttons, negative margins, and a profitability bar only when that subscriber's margin is below zero.
- **Sync Blue** (`chart-2`): the exempt status LED and the loading spinner's moving arc.

### Neutral
- **Rack Ink** (`background`): page ground and the fill of default buttons and inputs.
- **Sidebar Ink** (`sidebar`): the desktop sidebar, one step above the ground.
- **Chassis Grey** (`card`): cards, tables, people and plan lists, banners.
- **Popover Grey** (`popover`): modals, sheets, toasts, chart tooltips.
- **Muted Grey** (`muted`): table header rows, segmented-control track, inline code, info banners, progress-bar tracks.
- **Secondary Grey** (`secondary`): badge fill.
- **Accent Grey** (`accent`): hover fill for buttons, nav rows, sheet links, and the active nav row.
- **Hairline** (`border`): every surface edge, row divider and section rule.
- **Control Edge** (`input`): button and input strokes, link underlines at rest, the unlit sync LED ring.
- **Quiet Text** (`muted-foreground`): secondary text, labels, axis ticks, nav icons, and every data mark that is not the current one: past-month revenue bars (at 0.55 opacity), progress-bar fills, profitability bars.

### Named Rules
**The LED Rule.** Signal green lights only what is live, current, or awaiting the person, and only at LED size: focus ring, the mark's dot, the current-page marker, the active tab icon, a clean sync, the caret, the all-clear check, the unsaved save bar's edge. It is never a fill, a chart or progress bar, a background, a button colour, or text. If a green thing on screen is not one of those, it should be `success` or grey.

**The Waiting Glow Rule.** Signal Soft is the only signal that may cover an area, and only on a surface that is waiting on the person: the all-clear disc and the enforcement hold panel. At most one such panel per page, carrying its one action as a default button (never green, never ink-on-green). Any other tinted panel is a banner in its status hue.

**The Ink Primary Rule.** The primary action is ink on ground (`primary` on `primary-foreground`). No hue ever stands in for "this is the main button".

**The Ink Is Now Rule.** In a chart, "current" is told by ink, not colour: the month in progress is a full-ink bar labelled "So far", every other mark is Quiet Text. Data never borrows the signal.

**The Hue Plus Shape Rule.** Status is told apart by hue and by a second cue (the word in a badge, the icon in a banner), never by tint strength alone.

## Typography

**Display Font:** Bricolage Grotesque Variable (falls back to Instrument Sans)
**Body Font:** Instrument Sans Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, SFMono-Regular, Menlo)

**Character:** A compact, slightly technical grotesque for working text paired with a characterful variable-optical-size grotesque that appears only where the screen names something: the page, a section, the person, the number, the brand.

### Hierarchy
- **Display** (600, 40px/48px, -0.03em; 30px/36px under 900px): the page title on every route. One per page.
- **Headline** (600, 36px/42px, -0.03em; 28px/34px under 720px): the subscriber's name on the detail page.
- **KPI** (600, 30px/36px, -0.03em, tabular figures; 22px/28px on phones; a 20px/28px small step): dashboard and profitability stat values. Also Bricolage at 22px/28px (-0.02em) for the "Everyone's paid up." line.
- **Wordmark** (600, 22px/24px beside the mark, -0.04em, lowercased by CSS): "tallyfin" in the sidebar and phone top bar.
- **Title** (Bricolage 600, 18px/28px, -0.01em, sentence case): card headings, modal titles, and the section headings that divide a long page (Settings: Connections, Billing, Running cost and so on), which sit 16px below the previous block and flush on the first. Plain h1/h2/h3 outside those step 18/15/14px in Instrument Sans at 600.
- **Body** (400, 14px/20px): everything else. Secondary lines drop to 12-13px in Quiet Text. Help text, card subtitles and prose cap at 60ch with `text-wrap: pretty`. A rule the product enforces (the Settings cut-off sentence: "Access turns off **3 days** after a missed payment…") is body in full foreground, capped at 70ch, with its variable in 600.
- **Label** (500, 13px/18px, sentence case, Quiet Text): stat labels, table headers, and the group label over a set inside a card ("Due to be turned off", "Recent changes"; 4px above its list). The only text below 12px is the 11px chart ticks, the 11px/500 tab-bar labels and the 11px/600 count in the Filters pill.
- **Mono** (13px): URLs, hostnames, API keys, inline code and technical error detail. URL inputs are set in mono.

### Named Rules
**The Display Is A Name Rule.** Bricolage appears only on things that name or count: page title, card and section headings, modal title, person, KPI, wordmark, the all-clear line. Controls, labels, tables and body copy are always Instrument Sans.

**The No Small Caps Rule.** No label is uppercase or letterspaced. A label is 13px/500 Quiet Text in sentence case; a heading is Bricolage 18px. There is no third tier between them.

**The Machine Data Rule.** Anything a person would copy into a config (URL, key, hostname, ID) is set in JetBrains Mono, never in prose type.

**The Tabular Money Rule.** Amounts and counts use tabular figures (`font-variant-numeric: tabular-nums`) and right-align in tables.

## Layout

A fixed 260px sidebar (sticky, full height) beside a main column. The main column has a 56px sticky top bar (ground at 88% with an 8px backdrop blur; the Sync button right; a "Subscribers / name" breadcrumb left on the subscriber page only, since every other page's title already names it and the bar keeps the section name for screen readers alone) and content padded 32px 32px 64px, capped at 1280px. Every page except the subscriber page opens with a page head: the display title left and a page-actions slot right (24px below, 16px under 900px; it wraps, and collapses when empty). A page puts its one creating action there through a portal ("New plan" beside the Plans title) rather than in a card header. Spacing moves on a 4px base, mostly 8 / 12 / 16 / 24 / 32; cards gap 16px.

Grids are auto-fit: KPI tiles at a 180px minimum, two-up at 380px, three-up at 280px, all clamped with `min(..., 100%)` so nothing overflows a phone.

Responsive behaviour:
Dashboard card rows align to the top (`align-items: start`): a short card beside a long one keeps its own height rather than growing an empty bottom.

- **Under 1079px** the dashboard collapses to one column and reorders so "Needs attention" comes first, then the three KPI tiles ("Owed now" across the full width, then "Monthly revenue" and "Without a plan" side by side), revenue, recent payments, now playing, and a failed-sync footer only when the last sync had problems.
- **Under 720px** the Filters popover anchors left and widens to at most 320px.
- **Under 900px** the sidebar disappears. The top bar shrinks to 52px and carries the mark (with or without the wordmark) instead of the breadcrumb; the Sync button becomes a 40px icon with its LED pinned to the corner. A fixed five-slot bottom tab bar (60px plus safe area, blurred ground) takes over navigation, with a More bottom sheet for the rest. Content padding becomes 20px 16px and clears the tab bar.
- **Under 720px** toolbars stack, filter strips scroll sideways with faded edges, table cells stop wrapping and scroll, and the subscriber page's Record payment button moves to a sticky bar above the tab bar.
- **Under 640px** modals become bottom sheets with a sticky header.
- **Coarse pointers** grow small buttons and icon buttons to 40px, inputs to 44px at 16px type (no iOS zoom), segmented tabs to 36px.

Lists adapt by container, not only viewport: attention rows and plan rows re-grid when their card is narrow. On phones the subscriber list becomes cards: name, status chip, the next payment date tinted by status, and the per-month amount as small Quiet Text.

Forms sit in auto-fit field rows (160px minimum, 12px gap); a field that stands alone in its row is capped at 320px so a number input never stretches across a card.

### Named Rules
**The Say It Once Rule.** A page states each fact in one place. No metric tile repeats a count the page already lists (the dashboard's tiles are "Owed now", "Monthly revenue" and "Without a plan"; "Owed now" gives the sum owed, never a second count of the people "Needs attention" lists; the payments ledger sums in one line, not tiles). A card carries no footer that restates its subtitle. A missing setup is one banner at the top of the page, never also a nag inside each card. A page title is never repeated by a breadcrumb.

**The Absent Is Hidden Rule.** A card or log section with nothing to show is not rendered: no "none yet" placeholder, no "not set up" card (Now playing disappears when Jellyfin is not connected; empty enforcement groups and an empty change log are left out). An empty state appears only where the person expects a list and can act on it, and that is where an explainer may live.

**The Folded Explainer Rule.** How-it-works prose sits behind a closed disclosure ("How these numbers work") or inside an empty state, never open above the data.

**The Progressive Disclosure Rule.** Optional configuration opens one at a time: channels in use show their form; the rest wait behind one small "Add a channel" button each, not a stack of empty forms.

## Elevation & Depth

Depth is tonal first: each surface is a small lightness step above the one beneath it (ground 0.17, sidebar 0.19, card 0.215, popover 0.24), always with a hairline border. Shadows exist but are subordinate; in the dark theme they are heavy and nearly invisible, and they only make floating things (modal, sheet, toast, dirty save bar) read as lifted.

### Shadow Vocabulary
- **xs** (`0 1px 2px 0 rgb(0 0 0 / 0.3)`): default buttons, inputs, the active segmented tab.
- **sm** (`0 1px 3px 0 rgb(0 0 0 / 0.4)`): cards, table wraps, people and plan lists, the save bar at rest.
- **md** (`0 6px 16px -4px rgb(0 0 0 / 0.5)`): toasts, the Filters popover, chart tooltips, auth card, the save bar with unsaved changes.
- **lg** (`0 20px 40px -12px rgb(0 0 0 / 0.6)`): modals and bottom sheets.

### Named Rules
**The Borders Before Shadows Rule.** Every surface is defined by its 1px border and its tone. A shadow is added beneath, never used in place of the border. Ink and destructive buttons drop the shadow entirely.

**The Nested Surface Rule.** A table inside a card is part of the card: it loses its own border, radius and shadow and runs edge to edge under a top rule.

## Shapes

Small, consistent radii from a fixed ladder: 6px for nav rows, badges, tags, icon buttons, toast actions and inline code; 8px for buttons, inputs, segmented tabs, tooltips and quotes; 10px for cards, tables, banners, the hold panel, issues, toasts, the Filters popover and the save bar; 14px for modals and sheets (top corners only on a sheet); full for LEDs, avatars, chips, the Filters count pill and the all-clear disc. Chart bars round only their outer end (4px). Lines are 1px hairlines everywhere; the only thicker strokes are the 2px focus ring and the 3px current-page marker.

Icons are inline, lucide-style line icons: 24px grid, 2px stroke, round caps and joins, drawn at 16px in controls and 20-22px in the tab bar and sheet. The disclosure chevron is the same lucide line drawn as a 14px CSS mask so it takes the text colour.

The mark is Protocol's lowercase p (15° spur, flat-cut descender) with a signal LED in its counter. The letter is always the ground's foreground; the LED is always signal. At 32px and below the small cut is used: a larger counter and LED so the light still reads (this is the cut in the favicon).

## Components

### Buttons
Quiet and precise; the ink button is the only loud one.
- **Shape:** gently rounded (8px), 36px tall, 16px sides, 14px at 500, 16px icons with an 8px gap.
- **Default:** ground fill, Control Edge stroke, xs shadow; hovers to Accent Grey.
- **Primary:** ink fill, no border, no shadow; hover mixes 12% ground into the ink.
- **Ghost:** no fill or stroke; hovers to Accent Grey.
- **Danger / Destructive:** a default or ghost button with red text (red 10% tint on hover) for reversible risk; a solid red button with dark text for the final confirm.
- **Small:** 32px, 12px sides, 13px type. 40px on touch.
- **Icon button:** 28px square, 6px radius, no fill, Quiet Text icon brightening to foreground on an Accent Grey hover; 40px on touch. Always carries an aria-label naming its target ("Archive Family") and a one-word title. The danger variant (delete) hovers its icon to Alarm Red; disabled is 50% opacity with no pointer, used while its request is in flight.
- **Row actions:** a row shows only the actions that apply to it. The one primary row action is a small default button (Payment, shown only when the subscriber has a plan); secondary actions are quiet icon buttons beside it: edit and delete on subscribers, and edit, archive or restore (whichever applies) and delete on plans.
- **Page action:** a page's creating action (New plan) is an ink button in the page head, beside the title.
- **Focus:** the global 2px signal ring at 2px offset. Disabled is 50% opacity. Transitions are 120ms on colour only.

### Status badges
A light on the panel.
- **Style:** Secondary Grey chip, 1px hairline, 6px radius, 22px tall, 12px/500 word, with a 7px round LED before it.
- **States:** paid up / connected = Status Green LED; due soon = Amber LED; overdue / expired = Alarm Red LED plus red word and a red-tinted border; exempt = Sync Blue LED; paused = hollow LED (1.5px Quiet Text ring); no plan / cancelled = grey LED and Quiet Text word.

### Chips (quick picks and toggles)
- **Style:** fully rounded pill, 28px (36px on touch, at 13px), ground fill, hairline stroke, Quiet Text 12px/500, 6px apart.
- **State:** hover brightens text and stroke to Control Edge; active is ink fill and ink stroke with ground text.
- **Toggle set:** the reminder-day picker in Settings is a labelled group of chips, each an `aria-pressed` toggle, with a help line beneath that restates what the current choice means.

### Segmented tabs
A Muted Grey track (10px radius, 3px inset) holding 28px tabs in Quiet Text; the active tab lifts to ground with a hairline and xs shadow.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** Chassis Grey.
- **Shadow Strategy:** sm beneath a 1px hairline (see Elevation).
- **Internal Padding:** 20px 24px (14px 16px for KPI tiles on phones).
- **Header:** Bricolage title at 18px/28px with an optional 13px Quiet Text subtitle and right-aligned actions; 16px below.
- **Presence:** a card exists only when it has content (see The Absent Is Hidden Rule).

### Inputs / Fields
- **Style:** ground fill, Control Edge stroke, 8px radius, 36px tall (44px on touch), 12px sides, xs shadow, signal caret. Selects use a custom 16px chevron.
- **Label:** 14px/500 above, 6px gap; help text 12px Quiet Text below. The same field stack wraps a group that is not a single input (the reminder-day chips, the disable message), labelled by a span.
- **Textarea:** same stroke and fill, 80px minimum, 8px 12px padding, resizes vertically. A limited text shows its count at the end of the help line ("…they're people you know. 42/300").
- **Focus:** the 2px signal ring at 2px offset; the stroke does not change colour.

### Filters popover
The less-used filters on Subscribers fold into one default "Filters" button (a `details` summary). While any are set, the button carries an 18px ink count pill (11px/600). The panel is Popover Grey, 280px, 10px radius, md shadow, 6px below the button and right-aligned, holding its fields 14px apart. It closes on a click outside or on Escape, returning focus to the button.

### Tables
Header row on Muted Grey, 40px, 13px/500 Quiet Text in sentence case; sortable headers are full-cell buttons. Rows are 10px 16px with hairline dividers and a 60% Accent Grey hover. Numbers right-align in tabular figures. Wrapped tables show scroll shadows only on the edge that hides columns.

### Navigation
- **Sidebar:** brand row (36px mark, lowercase wordmark, and a 12px Quiet Text "Subscriptions for Jellyfin" line beneath), then the nav rows directly with no group label: 32px rows (6px radius, 16px Quiet Text icon, 14px label). Hover and active fill with the sidebar accent; active is weight 500 plus a 3px signal bar in the gutter. The account row is pinned to the bottom above a hairline: avatar, username, then theme and sign-out icon buttons.
- **Phone:** five-slot bottom tab bar, 22px icons over 11px/500 labels; the active tab's text goes to foreground and its icon to signal. "More" opens a bottom sheet with 48px rows and the same signal-icon active state.

### Banners and issues
One calm row with a 16px icon: info on Muted Grey, warning on the amber tag fill, error and success as a 7-8% hue mix into the card with a 22-30% hue-mixed border. Banners sit at the top of the page, above its content. The currency notice is the standing example: a warning banner on Dashboard, Payments and Profitability, shown only when some plan is priced in a currency other than the default, saying totals are added unconverted and linking to the fix. Service failures use the issue block: message at 500, hint in Quiet Text, actions, and a collapsible technical detail in mono. Neutral notices ("not set up yet") collapse to one grey line with their link beside them.

### Hold panel
The one surface waiting on the person (see The Waiting Glow Rule): a Signal Soft panel, 8px radius, 12px 16px padding, with a sentence (bold lead, then what happens until they act, capped at 60ch) and its single action as a small default button at the right, wrapping under on narrow widths. On Reminders it reads "Automatic enforcement is waiting for you." with "Start automatic enforcement".

### Stated rule
Where a setting changes what the product will do on its own, the consequence is written once, under the control, as one foreground sentence with its number in 600 (the cut-off sentence in Settings' Access enforcement card). It rewrites itself as the setting changes.

### Disclosure
A `summary` in Quiet Text at 500 with a 14px drawn lucide chevron before it (no browser triangle); the chevron turns 90 degrees over 120ms when open, and hover brings the text to foreground. Used for the folded explainer (under a hairline, 12px above), the subscriber page's advanced details, and an issue's technical detail.

### Modals, sheets and toasts
Popover Grey with a hairline, 14px radius and lg shadow; modals open with a 150ms pop (4px rise, 0.98 scale) and become bottom sheets under 640px with a 220ms `cubic-bezier(0.16, 1, 0.3, 1)` rise. Modal titles are plain sentences ("Record a payment from Sam", "Edit Family", "Sam's subscription"), never split with a dash.

Toasts are 10px-radius popover rows (max 360px; full width above the tab bar on phones) with md shadow, a 16px icon for every kind (info: Quiet Text info icon; ok: Status Green check; error: Alarm Red alert, plus a red-mixed border and `role="alert"`), the text, an optional action and a close button. The action is a 28px Accent Grey button at 13px/600. They last 4s, errors 7s, and an Undo window 8s (deleting a payment, recording a payment); the countdown pauses while the pointer is over the toast or focus is inside it. All motion stops under `prefers-reduced-motion`.

### Sync button (signature)
A small default button in the top bar carrying a 7px LED after its label: unlit (a 1.5px Control Edge ring) before the first sync, signal after a sync reached every service, Alarm Red when one failed. The button's title says the same in words. Under 900px the label hides and the LED pins to the top-right corner.

### Revenue chart (signature)
Monthly bars (28px max, 4px top corners) over hairline horizontal gridlines. Past months are Quiet Text at 0.55 opacity; the month in progress is full ink and its tick reads "So far" instead of the month name. The chart starts at the first month with a payment (at least four months shown). Axis ticks 11px Quiet Text; hover cursor is Accent Grey at 0.6; tooltip on Popover Grey with an 8px radius and md shadow. The Profitability bar chart follows the same grammar horizontally: Quiet Text bars, Alarm Red only for a negative margin.

### All-clear (signature)
When nobody needs attention the card shows a 44px Signal Soft disc holding a 22px signal check, the Bricolage 22px line "Everyone's paid up.", and one Quiet Text line naming who is next.

## Do's and Don'ts

### Do:
- **Do** take every colour, radius and shadow from the Protocol tokens in `tokens.css`; add a token there before using a new value.
- **Do** keep dark as the default theme and give every new token a light-theme value under `[data-theme="light"]`.
- **Do** make primary actions ink buttons; in a row, show only the actions that apply, with secondary ones as quiet icon buttons.
- **Do** show status as a neutral chip with an LED dot and the word (success, warning, destructive, chart-2, hollow for paused).
- **Do** give every focusable element the 2px signal ring at 2px offset; never remove it.
- **Do** put a 1px hairline on every surface before reaching for a shadow.
- **Do** set URLs, keys and hostnames in JetBrains Mono, and money in tabular figures.
- **Do** write labels, buttons, headings and toasts in sentence case.
- **Do** use the 6 / 8 / 10 / 14 / full radius ladder and nothing between.
- **Do** mark "current" in a chart with full ink and a word ("So far"); keep every other data mark in Quiet Text.
- **Do** put a missing-setup message once, as the page banner, and hide the cards and sections that would only be empty because of it.
- **Do** fold explainers behind a closed disclosure with the drawn chevron, and reveal optional configuration with an "Add" button per item.
- **Do** put a page's creating action in the page head beside the title, as an ink button.
- **Do** fold secondary filters into one Filters popover with an ink count pill, closing on outside click or Escape.
- **Do** give every toast its kind's icon, keep Undo windows at 8s, and pause the countdown while the toast is hovered or focused.
- **Do** say "turned off" and "turned back on" for Jellyfin access in the UI, never "disabled" or "restored", and write modal titles as plain sentences with no dash.
- **Do** show the currency warning banner wherever totals add amounts from plans priced in different currencies.

### Don't:
- **Don't** use signal green as a fill, a chart or progress bar, a background, a button colour or text; it lights only live, current or awaiting things, at LED size.
- **Don't** tint a panel with Signal Soft unless that panel is waiting on the person; one per page, its action a default button.
- **Don't** colour a primary action with a hue; the main button is ink.
- **Don't** set controls, labels, tables or body copy in Bricolage Grotesque; it is for page titles, card and section headings, modal titles, names, KPI values and the wordmark.
- **Don't** write uppercase or letterspaced labels; labels are 13px/500 sentence case.
- **Don't** add a metric tile that repeats a list on the same page, a breadcrumb that repeats the page title, or a "none yet" card.
- **Don't** distinguish states by tint strength alone; pair hue with a word or an icon.
- **Don't** bring back the paper-and-ink world: no warm paper tones, no Newsreader or Geist, no violet ribbon accent.
- **Don't** write the wordmark in title case or uppercase; it is lowercase Bricolage 600 at -0.04em, lowercased by CSS so assistive tech still reads "Tallyfin".
- **Don't** use the large-cut mark at 32px or below; use the small cut so the LED still reads.

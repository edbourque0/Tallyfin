---
version: 1
slug: "frontend-src"
primary_target: "frontend/src"
related_targets: []
---

# Tallyfin app shell (all routes)

Scope: the whole authenticated app (sidebar shell, dashboard, subscribers, subscriber detail, plans, payments, profitability, reminders & access, settings) plus the auth pages. Mode: Operate. One admin (the server owner) checks who owes money, records payments, and watches service health, on desktop and on a phone.

Constraints: keep every route, control, copy and behaviour; only the visual world changes. Protocol (the homelab's shadcn-based design system) is the binding source: its tokens, type, mark and component rules.

## Direction contract

THESIS: Tallyfin is one app on the Protocol homelab rack. Ink-and-grey chrome so the people and amounts are the loudest thing; refuses the warm-paper, serif-titled, violet-ribbon look it had.
OWN-WORLD: Protocol tokens verbatim: rack-ink background family (oklch 0.17 0.01 255) stepping up to chassis-grey cards; signal green (oklch 0.8 0.15 160 dark / 0.52 0.12 160 light) used like an LED only on live or current things; ink primary buttons; Instrument Sans UI, Bricolage Grotesque display titles and wordmark, JetBrains Mono for hostnames, keys and IDs; 6/8/10/14 radii; hairline borders before shadows; lucide-style 2px icons.
STORY: open the app, see who is overdue or due soon and what came in; record a payment in one tap; check sync health from the top bar.
FIRST VIEWPORT: sidebar with the Protocol p mark + lowercase "tallyfin" wordmark and a 3px signal marker on the current page; top bar carrying the Sync button with its status LED (signal when the last sync was clean, destructive when it had problems), plus a "Subscribers / name" breadcrumb on subscriber pages only (on top-level pages it is screen-reader-only, cut by the user's /impeccable distill because it repeated the page title); page title in Bricolage 40/48 at -0.03em; three dashboard KPIs (owed now, monthly revenue, without a plan), then Needs attention with Payment buttons as the primary actions.
FORM: seed: none (pinned) — "apply the protocol design language (https://claude.ai/artifact/WqZA2Gv7mMRCyK2QDQ1Hpf)"; user chose "Protocol p mark" and "Dark by default".
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

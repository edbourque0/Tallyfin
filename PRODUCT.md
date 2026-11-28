# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One person: the owner of a self-hosted Jellyfin server, who is Tallyfin's only admin account. Tallyfin is a personal tool for that one homelab server. Other people may find the public repository and images, but they are not a design target.

The owner uses Tallyfin to check who owes money, record a payment when someone pays (often by Interac, cash or PayPal, outside the app), and decide what happens when someone stops paying. They use it on a desktop and on a phone, where the bottom tab bar and the sticky "Record payment" button exist for that reason.

The people who pay are friends and family chipping in for access. They never sign in to Tallyfin. They only see what Tallyfin sends them (reminder digests through the owner's channels) or shows on their Jellyfin screens (the message shown before access is turned off).

## Product Purpose

Keep a tally of who pays for the Jellyfin server: plans, payment dates, reminders, access, and whether each person's contribution covers what they use. Success means the owner knows at a glance who is overdue or due soon, records a payment in one step, and rarely has to chase anyone or switch access off by hand.

## Positioning

Built around the Jellyfin user list itself. Every Jellyfin account is imported, and billing state is layered on top of it: exempt, paused, cancelled, or on a plan. Usage comes from Tracearr (watch time, plays, transcodes) and Seerr (requests), matched to each Jellyfin user automatically. Access enforcement acts on the real Jellyfin account: it disables the account, stops active streams and signs out devices. Profitability weighs what each person pays against the server's real running cost (electricity and other costs), split by share of watch time.

## Operating Context

- Self-hosted with Docker Compose: Postgres, a Django REST backend, a scheduler (periodic sync and a daily reminder digest), and an nginx frontend. It usually sits behind the owner's reverse proxy or Cloudflare Tunnel.
- Integrations: Jellyfin (required: users, avatars, now playing, access control), plus the optional Tracearr, Seerr/Jellyseerr, and notification channels (Discord, Telegram, ntfy, Gotify, SMTP email, a generic webhook).
- Recording a payment extends the next payment date by one plan period. Paying early extends from the current due date, not from today.
- Reminders go out as one daily digest, N days before a due date, on the due date, and while a payment is overdue.

## Capabilities and Constraints

- One admin account only: no roles, no multi-tenant use, no subscriber-facing portal.
- Multiple currencies per plan, with a default currency for new plans and totals.
- Subscriber statuses: active, due soon, overdue, no plan, exempt (optionally until a date), paused, cancelled, exemption expired.
- Automatic access cut-offs never happen before at least one reminder has actually been delivered on a configured channel. With no channel set up, access can only be turned off by hand, from the Reminders page or a subscriber's page. (Decided 2026-11-28. Enforced in the scheduler: automatic enforcement also stays on hold until the owner starts it from the Reminders page.)
- Turning off access never targets Jellyfin administrators. Accounts the owner turned off by hand are never turned back on automatically. Recording a payment can restore access automatically.
- Deleting a payment is undoable for a short window, and undoes exactly what that payment did to the due date.
- Language: English only for now. Write copy so it survives a later French translation (roughly 20% longer); no translations are planned yet.

## Brand Commitments

- The name is Tallyfin. The wordmark is lowercase "tallyfin".
- The visual identity comes from the owner's Protocol design system (https://claude.ai/artifact/WqZA2Gv7mMRCyK2QDQ1Hpf), the homelab's shared system, including its p mark. Tallyfin is one app on that system and follows it, not its own brand. DESIGN.md records how Tallyfin applies it.
- Voice toward the owner: plain and specific, speaking to "you", never "we". Name the problem and the next step.
- Voice toward subscribers (reminders, the disable message): friendly and low-pressure, because they are friends and family. Never accusatory or legalistic. Turning off access is a last resort, framed as something easy to undo.

## Evidence on Hand

- README.md (setup, statuses, how reminders and profitability work) and the running app.
- Logo assets: frontend/public/favicon.svg, logo.svg and logo.png, drawn from the Protocol mark.
- No real subscriber data, screenshots, testimonials or usage figures are in the repository. Any demo data must be labelled synthetic and never presented as real.

## Product Principles

1. **Who owes what, at a glance.** The overdue and due-soon people come first everywhere. Recording a payment takes one step from wherever the person appears.
2. **Gentle by default.** Reminders come before enforcement. Every access cut is previewed, names the people affected, and can be undone from the subscriber's page.
3. **Never pretend.** Sync failures, unreachable services and missing setup are shown plainly, once, with the fix. A clean state is never claimed when a service didn't answer.
4. **One owner, no ceremony.** No roles, approvals or multi-user scaffolding. Settings cover only what this one server needs.
5. **Stays at home.** Self-hosted, no outside calls beyond the services the owner configured, fonts and assets bundled.

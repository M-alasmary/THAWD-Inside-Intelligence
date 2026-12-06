# ACDS architecture and decisions

This record replaces explanatory source comments. Source files changed or added in the enterprise platform work are
comment-free (`tools/check_comments.sh check`); the reasoning lives here.

## Workspaces and routing

| Role | Home | Frontend prefix | Shell guard |
|---|---|---|---|
| `ADMIN` | `/admin/dashboard` | `/admin` | `AppShell role="ADMIN"` |
| `SOC_ANALYST` | `/soc/dashboard` | `/soc` | `AppShell role="SOC_ANALYST"` |
| `CYBERSECURITY_ANALYST` | `/research/dashboard` | `/research` | `AppShell role="CYBERSECURITY_ANALYST"` |

* One sign-in page. The backend decides the home (`rbac.HOME`) and returns it from `/api/auth/login`, `/api/auth/mfa/verify`
  and `/api/auth/me`. The frontend never chooses a role.
* `frontend/proxy.ts` redirects unauthenticated workspace requests to `/login` and maps the former `/analyst/*`
  researcher URLs to `/research/*` with the same sub-path, so bookmarks keep working.
* The shell sends a user whose role differs from the workspace back to their own home. That is convenience only:
  every API endpoint checks permissions (`deps.require_permission`) and environment scope (`authz.has_scope`,
  `authz.scope_where`) itself, and out-of-scope records answer 404 so they cannot be enumerated.

## Personal workspace

Tables (migration `0005_personal_workspace`, additive and reversible):

* `user_preferences(user_id PK, layout JSON, notifications_seen_at, updated_at)`: widget order, hidden widgets and up to
  ten recently opened resources.
* `saved_views(id, user_id, page, name, filters JSON, created_at)`, unique per `(user_id, page, name)`.

Endpoints (`app/routers/workspace.py`, all under `/api/me`, identity always from the session cookie):

| Endpoint | Purpose |
|---|---|
| `GET /workspace` | Greeting data, effective layout and data for each visible widget |
| `GET/PUT /preferences` | Read or save the layout; widgets outside the role's catalogue are rejected with 422 |
| `POST /recent` | Record an opened incident, alert, model, run or experiment, only if the caller can read it now |
| `GET /notifications`, `POST /notifications/seen` | Personal, scope-filtered notifications and unread state |
| `GET/POST /saved-views`, `DELETE /saved-views/{id}` | Private saved filters; another user's view answers 404 |

The widget catalogue is derived from permissions (`WIDGETS[...]["any"]`). Saving a layout can only reorder or hide
widgets the role already has; it never changes what data the API returns. Recent resources are re-checked on every
read, so revoking a scope also removes the entry from the dashboard.

## SOC investigation

* `GET /api/soc/incidents/{id}/decisions` (AI Decision Intelligence) assembles, per playbook recommendation: the linked
  detections and their stored explanations (basis, model version, calibrated probability or fixed rule confidence,
  top feature contributions, rules, intel hits), the model registry entry, the approval policy, approval and execution
  records, and an audit trail. States: `recommended`, `awaiting_approval`, `approved`, `executing`, `executed`,
  `recorded`, `failed`, `denied`, `halted`. With no enforcement connector configured nothing reaches `executed`;
  recorded actions are labelled "Recorded (not enforced)". Rule-only detections are labelled as fixed rule
  confidence, never as a model estimate.
* `GET /api/soc/incidents/{id}/graph` returns entities (incident, alerts, endpoints, accounts, addresses, domains,
  indicators, /24 segments) and typed relationships taken from up to 400 events linked to the incident's alerts.
  The frontend lays it out with a deterministic force layout (`InvestigationGraph.tsx`, loaded with `next/dynamic`).
* Attack replay re-plays the stored incident timeline in chronological order; nothing is generated.
* The alert queue adds `assigned=me|unassigned`, `since_hours` and `sort=recent|severity|risk` to `GET /api/alerts`.

## Research and simulation

* `GET /api/simulation/runs/{id}/replay` returns the stored events of one scenario run with offsets, plus its alerts,
  incidents and recorded responses.
* `GET /api/simulation/evaluation` (Red vs. Blue) computes, per finished run in the caller's scope: events injected,
  events detected, detection rate, time to first detection, alerts, false-positive alerts, incidents, response actions
  and time to containment, and aggregates per scenario. Every row carries its `run_id`.
* Reinforcement-learning agents: the experiment registry (`/api/research/experiments`) authorizes and records jobs, but
  no RL trainer is connected, so no episode rewards exist. The API says so (`rl_agents.available = false`) and the UI
  shows that notice instead of charts.

## Administration

* `GET /api/admin/integrations` (`infra.configure`) reports the sensor ingest API, telemetry generator (labelled
  simulated), in-process model, local intel store, email and SMS providers, and lists EDR, XDR, NDR, SIEM, SOAR,
  threat-intel feeds and an external AI engine as `not_configured` / `implemented: false`.
* `GET /api/admin/users/{id}/effective-access` (`roles.assign`) shows granted permissions with step-up and approval
  requirements, environment scopes and denied operations.
* `GET /api/admin/audit-logs` adds `actor`, `target_type` and `since_hours` filters and returns actor usernames and
  details; the Audit Center exports the visible rows as CSV and supports saved views.

## Data provenance

Generated and scenario records keep `simulated = true` and `source = generator:*`. Every new view shows a
"simulated" marker for such records. Preservation tests (`tests/test_preservation.py`, `e2e/labels-static.mjs`) are
unchanged except for the researcher home route.

## Local SQLite

`StaticPool` (one shared connection) is now used only for in-memory SQLite, as in the test suite. File-based SQLite uses
a normal pool with WAL and a 30-second busy timeout. Sharing one connection across the request threads and the telemetry
thread had interleaved their transactions (stale-row errors and sessions read with empty expiry). PostgreSQL was not
affected.

## Known decisions left to the owner

* Administrators hold `scopes.global` and therefore read every environment. The specification asks that administrators
  not gain restricted environment data automatically; removing `scopes.global` from `ADMIN` is a one-line policy change
  in `rbac.py`, but it changes existing administrator behaviour, so it was not made silently.
* WebSocket alerts remain available for same-site deployments; the UI keeps polling through the same-origin proxy.

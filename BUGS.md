# REminder defect tracking

## PUSH-2026-12-18 — provider accepted, user reported no phone popup
- Defect: scheduled push marked sent but physical phone delivery unconfirmed; generic notification body and overdue homepage rows fail owner requirements.
- Fix: actual title and HK time, longer bounded delivery TTL, current-day expiry filtering, exact task deep link, authenticated subscription refresh; provider acceptance and device display receipt are recorded separately. No old expired reminders resent or deleted.
- Acceptance: synthetic regression, mobile WebKit CI, live commit and service worker, production server dispatch, then device acknowledgement. Acknowledgement of the display API is not human viewing. Continue investigating if absent. Neither private records nor identifiers are recorded here.

### Materially different repair: native declarative Web Push
- Earlier provider acceptance without device display evidence was not enough. The new backend emits immutable standards-based declarative notification JSON; compatible iOS can display directly even when a service worker is stale or absent. Legacy fields are retained, with no change to approved project scope.
- Record provider response status and request ID; differentiate native notification click acknowledgment from legacy SW callback. An absent callback on immutable push is expected, not proof that the native system refused delivery.
- Validate payload, mobile regression, production commit, and a single distinct diagnostic; if the physical device still does not show it, inspect iOS permission, installed app subscription and Focus/local settings. No duplicate expired reminders and no user data in test fixtures.

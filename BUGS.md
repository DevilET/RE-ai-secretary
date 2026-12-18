# REminder defect tracking

## PUSH-2026-12-18 — provider accepted, user reported no phone popup
- Defect: scheduled push marked sent but physical phone delivery unconfirmed; generic notification body and overdue homepage rows fail owner requirements.
- Fix: actual title and HK time, longer bounded delivery TTL, current-day expiry filtering, exact task deep link, authenticated subscription refresh; provider acceptance and device display receipt are recorded separately. No old expired reminders resent or deleted.
- Acceptance: synthetic regression, mobile WebKit CI, live commit and service worker, production server dispatch, then device acknowledgement. Acknowledgement of the display API is not human viewing. Continue investigating if absent. Neither private records nor identifiers are recorded here.

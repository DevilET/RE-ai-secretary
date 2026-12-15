# Mandatory project instructions — RE AI Secretary

Read this file before any change. These are owner-approved acceptance requirements, not a list of completed features.

## Architecture and privacy
- Preserve the existing GitHub Pages production URL and approved navy-sidebar dashboard design.
- Use GitHub, a dedicated Supabase project, and ChatGPT for development. No Cloudflare, Lovable, AppDeploy, paid AI API, additional paid subscription, or automatic billing.
- This application must have its own Supabase project, Auth, data, private storage, and notification infrastructure. Never share another application's project, credentials, Auth settings, redirects, or storage. Never pause, delete, overwrite, or migrate other applications to make room.
- A prior shared-backend implementation is a known unresolved migration issue. Inventory it safely, verify migration and independence, then obtain authorization before destructive cleanup. Do not claim independence while the app still points to the previous backend.
- Only two approved members. Direct password login; no public registration, visible login-name examples, cross-application email redirects, demo access, or client-side security bypass. Keep accounts distinct and enforce private/shared access on the server. Never publish account identifiers, passwords, activation tokens, private records, or service keys in this public repository.
- Do not ask the owner to repeat already supplied account information; obtain it securely from the existing authorized conversation or account records. Do not store passwords in this file.

## User-facing functionality
- In-app secretary chat never redirects to ChatGPT. Persist conversations and automatically save clear natural-language instructions to the appropriate category; preserve input on failure, report success only after readback.
- Cantonese and mixed English dates, multi-day trips, shared participants, meal/travel/medical calendar icons; own calendar, availability checks, private/shared records, tasks and due dates.
- Timed mobile notifications, including installed iPhone web app background notification support; test actual delivery, distinguish queued from received.
- Categorize and retrieve uploaded documents/photos and relevant details. Optional per-file Google Drive backup only; ordinary calendar/travel records are not backed up by default.
- Category specialists, secretary oversight, and engineering oversight. Do not present rule-based parsing, statistics, or simulated agents as working generative AI. If official no-extra-cost AI integration is unavailable, accurately label the limitation.

## Release gate
- Check prior requirements, exact target repository and backend, existing functions, and privacy before changing anything.
- Validate code, authorization, valid and invalid login, isolation, shared access, persistence, calendar and chat, uploads, notifications and backup where applicable. Test on production and mobile where possible.
- Verify the exact production URL and deployed commit. A successful build, database change, or deployment alone is not acceptance.
- Distinguish implemented, deployed, independently verified, blocked and not implemented. Do not ask the owner to repeatedly test incomplete work. Never claim completion without evidence.
- Do not charge, publish secrets, weaken security, or modify other projects to bypass a blocker. Report any genuine permissions or free-quota blocker explicitly.

## Verified backend routing (2026-12-15)
- Dedicated organization: RE Secretary (Free). Project: RE-AI-Secretary, ref `xejeocbxqbpppzgzcxvt`, Singapore, ACTIVE_HEALTHY. Use the RE Secretary connection, never Primary, for this project.
- Independent member/item tables and private attachment bucket exist; anonymous SELECT/INSERT denied. No Auth users or activated members yet. The supported connector lacks Auth user administration; login function deployment was blocked. Do not bypass this restriction or claim login is finished.
- Production remains on the previous configuration pending secure account setup and verified login. Do not cut over until new login and access tests pass; do not modify other apps or copy credentials.

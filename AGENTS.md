# Mandatory project instructions — RE AI Secretary

Read this file before any change. These are owner-approved acceptance requirements, not a list of completed features.

## Architecture and privacy
- Preserve the existing GitHub Pages production URL and approved navy-sidebar dashboard design.
- Use GitHub, a dedicated Supabase project, and ChatGPT for development. No Cloudflare, Lovable, AppDeploy, paid AI API, additional paid subscription, or automatic billing.
- This application must have its own Supabase project, Auth, data, private storage, and notification infrastructure. Never share another application's project, credentials, Auth settings, redirects, or storage. Never pause, delete, overwrite, or migrate other applications to make room.
- A prior shared-backend implementation is a known unresolved migration issue. Inventory it safely, verify migration and independence, then obtain authorization before destructive cleanup. Do not claim independence while the app still points to the previous backend.
- Owner's revised requirement (2026-12-15): one explicitly authorized family login using the account owner's designated email; Emily and Ray are selectable data profiles after authentication, plus a shared space. Both people sharing this credential can access both profiles; do not claim interpersonal confidentiality. Use standard verified Supabase Auth, not a fabricated ChatGPT session or a client-side password. No public registration, visible account identifiers, cross-application redirects, demo access, or security bypass. Never publish account identifiers, passwords, activation tokens, private records, or service keys in this public repository.
- Do not ask the owner to repeat already supplied account information; obtain it securely from the existing authorized conversation or account records. Do not store passwords in this file.

## User-facing functionality
- In-app secretary chat never redirects to ChatGPT. Persist conversations and automatically save clear natural-language instructions to the appropriate category; preserve input on failure, report success only after readback.
- Cantonese and mixed English dates, multi-day trips, shared participants, meal/travel/medical calendar icons; own calendar, availability checks, private/shared records, tasks and due dates.
- Timed mobile notifications, including installed iPhone web app background notification support; test actual delivery, distinguish queued from received.
- Categorize and retrieve uploaded documents/photos and relevant details. Optional per-file Google Drive backup only; ordinary calendar/travel records are not backed up by default.
- Category specialists, secretary oversight, and engineering oversight. Do not present rule-based parsing, statistics, or simulated agents as working generative AI. If official no-extra-cost AI integration is unavailable, accurately label the limitation.

## Release gate
- Check prior requirements, exact target repository and backend, existing functions, and privacy before changing anything.
- Validate code, authorization, valid and invalid login, unauthorized-account rejection, profile categorization, shared access, persistence, calendar and chat, uploads, notifications and backup where applicable. Test on production and mobile where possible.
- Verify the exact production URL and deployed commit. A successful build, database change, or deployment alone is not acceptance.
- Distinguish implemented, deployed, independently verified, blocked and not implemented. Do not ask the owner to repeatedly test incomplete work. Never claim completion without evidence.
- Do not charge, publish secrets, weaken security, or modify other projects to bypass a blocker. Report any genuine permissions or free-quota blocker explicitly.

## Verified backend routing (2026-12-15)
- Dedicated organization: RE Secretary (Free). Project: RE-AI-Secretary, ref `xejeocbxqbpppzgzcxvt`, Singapore, ACTIVE_HEALTHY. Use the RE Secretary connection, never Primary, for this project.
- Independent member/item tables and private attachment bucket exist; anonymous SELECT/INSERT denied. No Auth users or activated members yet. The original two-account plan has been superseded by one authorized account with two profiles. The supported connector lacks Auth user administration; login function deployment was blocked. Do not bypass this restriction or claim login is finished.
- Production remains on the previous configuration pending secure account setup and verified login. Do not cut over until new login and access tests pass; do not modify other apps or copy credentials.

## Explicit notes rule
- For secretary-created events, tasks and records, never copy the command or conversation into the notes field. Default to blank notes; only store the explicit note/body requested by the user. Preserve original conversation separately, preserve manually edited notes, and preserve structured schedule/reminder fields and actual uploaded files. Test this behavior before release.

## Secretary completion and calendar visibility
- Never label an action complete on insert response alone. Re-read the persisted records and verify expected fields, profile/shared scope and destination display logic. Report failure or uncertain status rather than success if verification fails; preserve records and avoid duplicate retries.
- Calendar has one independent filter: All includes both people and shared events, individual filters include that person's private and applicable shared events, Shared includes shared events. A global private filter must never silently override calendar All. Multi-day events must appear on every included date. Keep chat notes blank by default.

## Conversational secretary behavior
- Before responding, refresh authorized records and use prior conversation references to resolve follow-up questions and corrections. A report that an existing action is missing must trigger a lookup and verification, not create a duplicate or search only documents. Return a direct link to the relevant calendar record where available.
- Execute unambiguous follow-up date/time edits of an identified event; verify persisted fields and calendar display before saying done. If multiple candidates or destructive requests are ambiguous, ask which item. Preserve explicit notes and unrelated records.
- Distinguish contextual deterministic behavior from a real generative model. Do not enable billing, expose credentials or send private data to an unapproved provider. Official ChatGPT plan use for remotely hosted apps requires confirmed eligibility and user authorization.

## Structured action and reminder rules
- Extract human-readable titles from the intent rather than copying command wrappers, dates, times, and participant names. Use a short explicit descriptive note as the title only if the supplied title is empty or generic; never copy follow-up instructions into notes. Preserve unrelated explicit notes.
- Interpret start/end time ranges and compound instructions as separate verified calendar events and reminder tasks. Report incomplete clauses explicitly. Default unspecified evening notifications to 19:00 and other unspecified notification times to 09:00 in Asia/Hong_Kong, labeling each default so users can change it. Annual lead-time reminders use the explicitly referenced Gregorian date, not a claim about future event dates. Maintain annual rollover in the dedicated backend and allow the active annual reminder to be disabled.

## Annual calendar and director audit
- A single message may contain both a factual question and an instruction; answer the question AND execute the unambiguous instruction, including annual calendar recurrence. Annual anniversary events store one recurrence definition with the original year and actual month/day, display the calculated anniversary number for each calendar year, prevent duplicate records, and preserve explicit notes only. Do not confuse annual calendar display with annual push reminders.
- Dedicated twice-daily RE Secretary director audits actual dialogue against persisted records, identifies missed or inaccurate actions, safely repairs clear errors, and verifies release regressions. Never copy private dialogue or personal dates into public source or test fixtures. Use anonymized synthetic examples. Preserve original data and disclose unverified status.

## Document filing and verification
- Selecting attachments in Chatbox stages them only; upload on explicit Send, allowing the user to add context. Automatically read supported text-layer PDF and TXT/CSV locally, derive a concise title and evidence-based category, preserve original filename/file, and keep notes blank except explicitly requested content. Do not guess category from an opaque filename. Unknown or unreadable documents go to 待整理 with a clear analysis status; scanned PDFs, images and Office content require separate supported recognition. Do not send private files to an unapproved external provider.
- Bundle the pinned PDF.js reader in the public site, with no private documents or content in GitHub. Verify stored file and metadata after upload, link to the filed record, and automatically recheck legacy unclassified PDFs within an authenticated session without overwriting manually edited records. Director verifies extraction/category and object existence, not only metadata. Never claim semantic AI understanding or OCR if only text extraction and rules ran.

## Event details and report filing
- Distinguish command wrappers from meaningful event content. Keep substantive purpose in the body, dates/times in date fields, and supplied venue or district in a separate location field with optional user-clicked map link. Do not copy the full instruction; do not invent an exact address. Handle English AM/PM and contextual supplements; verify title, body, location and time together. This supersedes blank-note rules only for meaningful event details, not generic command text.
- For reports, classify by actual extracted content, including sleep studies, endoscopy, lab and imaging reports, not a generic filename. Extract evidence-backed issuer, document date, report type and useful factual fields into a separate summary; never invent clinical findings. Show categorized records and summary in library and home counts. Preserve manual titles and categories when rechecking legacy uploads. Track unreadable documents as unresolved, never as verified filing. Director checks actual storage object, title, category and extracted content, including previous uploads; do not publish private data in code or logs.

## Attachment instructions are executable work
- Treat an attachment plus accompanying text as a compound request, not only a file description. Track each requested action separately (e.g. update the identified event location, record an actual paid expense, and file the original), retain the source link, and verify each write by readback. Do not claim overall completion if any action is unresolved.
- Use pinned same-site OCR assets for supported images; do not send private file bytes to an external recognition provider. Only apply clear source-backed fields with an unambiguous target and compatible existing data; do not infer payment totals, currency, address, or medical findings from a filename or user hint. Preserve manual edits. Retain unresolved action candidates for director review and recheck earlier unsupported image uploads using their linked chat instructions. Avoid duplicate source-linked expenses. Distinguish OCR confidence from actual semantic correctness, and do not claim an attachment was read if extraction failed.

## Acceptance gate: real conversational AI, source-grounded retrieval and browser tests
- User requires a genuine generative AI assistant, not keyword rules; do not call deterministic enhancements a completed AI assistant. Keep free-only, no unapproved third-party transmission, no exposed credentials, and existing family login/database. Official plan usage needs verified client registration/eligibility and authorization; do not fabricate an integration.
- Historical questions must search authorized record titles, summaries, extracted text and context across relevant categories, respond to multiple fields, link source records, distinguish receipt date from service date and OCR candidates from verified facts, and never infer missing currencies or amounts. Do not treat a lookup as a write action. Keep personal data out of public tests.
- Release only after actual mobile WebKit UI tests, real synthetic OCR, storage readback and retry deduplication pass, CI publishes and live commit matches. Mock backend tests are not authenticated production end-to-end tests; do not misrepresent them. Use a supported pinned runner; diagnose failed logs, preserve records and do not bypass gates. Director tracks unresolved real actions until verified, without making the user a tester.

## Official ChatGPT plan usage integration decision (2026-12-15)
- The hosted website must use the official Sign in with ChatGPT partner path: https://openai.com/form/sign-in-with-chatgpt-interest/ and https://developers.openai.com/siwc/request-client-id. Request both identity and ChatGPT plan usage eligibility; identity alone does not enable model inference. Hosted eligibility and app credentials are not yet verified. Do not use the local/open-source loopback flow as a workaround for a remotely hosted service.
- Preserve the existing Supabase authentication, data and deployment. Once approved, implement a separate optional ChatGPT authorization, protected server-side credential storage, explicit usage caps with no paid-credit fallback, validated allowlisted read/write tools and persisted readback checks. Never put provider access/refresh tokens in GitHub or browser localStorage; never scrape ChatGPT sessions or reuse cookies. The integration must not access unrelated projects or send private documents without explicit permission.
- Until approval and real inference/tool-call/production UI tests pass, label the ChatGPT integration unavailable, not completed. A separately authorized local open-weight model is a possible fallback, subject to private networking and device availability. Keep existing website data intact.

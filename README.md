# Centsible

A personal finance manager in Philippine pesos (₱), adapted from the existing Peso Ledger project.

## What changed in this edition

- No login, user account, Firebase, Firestore, or cloud sync.
- Records are stored locally in this browser on this device.
- Works offline after the app has been installed/loaded once from its HTTPS website.
- Removed the dedicated Miami 2028 travel fund and its travel-budget screens/actions.
- Kept the existing finance modules, calculations, transaction ledger, debt logic, budgets, reports, exports, backup/restore, and responsive navigation.
- Added optional browser notifications for bill and debt reminders at 7, 3 and 1 day before, on the due date, and while overdue.
- Added a phone-calendar (.ics) reminder export as a dependable alternative for alerts while the app is closed.
- Updated the appearance to a pastel, cutesy, anime/meme-inspired style while retaining the original page layout and navigation structure.

## Run and publish

The app is a static PWA. It does not need a server-side database or build step.

1. Upload all files in this folder to the root of a GitHub repository.
2. In **Settings → Pages**, publish the `main` branch from `/ (root)`.
3. Open the resulting `https://YOUR-USERNAME.github.io/REPOSITORY/` address in Chrome on Android.
4. Let it load once while online. Choose **⋮ → Add to Home screen** or **Install app**.
5. Open Centsible from the home screen. It can then load offline using its cached app shell.

For local testing, serve the folder from `localhost` (for example, with VS Code Live Server). Service workers do not work from an ordinary `file://` URL.

## Notifications — important limitation

Choose **Settings → Enable notifications** and allow browser notifications. Centsible checks upcoming bills and debt due dates when it is open, when it returns to the foreground, and periodically while it remains open. It can show alerts for 7, 3 and 1 day before, on the due date, and for overdue items.

A fully offline website cannot reliably wake itself up and send scheduled notifications after Android has force-closed or suspended the app. For reliable alerts when Centsible is closed, use **Bills and reminders → Add reminders to phone calendar**. The generated calendar file includes the reminder schedule and can be imported into Google Calendar or the Android calendar app. Android battery optimization may also delay background activity.

## Data, privacy, and backups

- All finance data stays in the browser's local storage. It is not uploaded anywhere.
- Data does not automatically sync to another browser, phone, or computer.
- Do not clear this site's browser storage unless you have a backup.
- Use **Backup and settings → Download backup** regularly. Keep the JSON file somewhere safe.
- Use **Restore from backup** to restore a previous Centsible backup. A backup exported from the earlier Firebase edition may also be compatible; test with a copy first.
- Export reports as Excel, PDF, or CSV from the Reports page.
- Only the last four digits of account numbers should be entered. Never store banking passwords or PINs.

## Financial logic retained

- Money is represented internally as integer centavos.
- Transfers between the user's own accounts are not income or expenses.
- Savings goals are allocations of existing assets, not additional assets.
- Debt payments separate principal, interest, and fees; principal is not treated as an operating expense.
- Transaction edits/deletions replay the ledger so the previous financial effect is reversed before the corrected result is applied.

## Storage note

This edition uses browser `localStorage`, not IndexedDB. It is simple and fully local, but browser storage quotas are limited and large receipt images can fill the available space. Download backups regularly. If you need multi-device sync or reliable closed-app push notifications, those require an online service and are intentionally not included in this no-login/no-Firebase edition.

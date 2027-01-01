# Yezzo Desktop v2

## Why the desktop layout changed

A fixed left menu keeps jobs, applications, saved roles, Resume and Gmail accessible while the main workspace changes. All changes live under yezzo-desktop. Mobile web and iOS remain separate.

## Run locally

From this folder run `python3 -m http.server 8759 --bind 127.0.0.1` and visit `http://localhost:8759/` in a regular browser.

## Resume

Choose Resume, then import a text-based PDF (first ten pages), DOCX or TXT up to 5 MB. Review the detected title and skills or enter them manually. The saved fields stay in browser storage under yezzo.desktop.v2. No resume file is uploaded. The desktop uses its own copies of the existing PDF.js library and worker. Matching uses title word overlap (40%) and listed skills (60%), or title only when no skills are given. Job listings and the application tracker are samples.

## Gmail

1. In Google Cloud, use a Web application OAuth client with the authorized JavaScript origin `http://localhost:8759`. The iOS client stays separate.
2. Enable Gmail API and include your Google account in the test audience if required.
3. Under Gmail, save the public web client ID locally, choose Connect with Google and review the read-only permission. Never enter a secret.
4. Up to 15 job-related sender, subject and date records from the last 90 days appear in Gmail, separate from example applications. No mail is sent. Tokens and messages are held in tab memory. Disconnect to end the session and request revocation.

## Checks and limitations

The local server responded successfully. Script checks exercised all six routes with a simulated DOM, title and skill extraction, score updates and restoration, and the client ID form. Live Google authorization requires a configured web client and user consent.

---

# Yezzo Desktop v1

Open `index.html` in a desktop browser. No build or account is required.

## Why this version exists

A desktop user can compare matches, upcoming tasks and application progress side by side. The dedicated desktop folder keeps those changes independent of the mobile web experience and the iOS releases.

The dashboard reuses a local snapshot of the version 57 wordmark, Hanken Grotesk fonts, score colors, company logos, sample roles and animated office scene. It adds a wider landscape around the office, desktop navigation, search, filters, bookmarks and an editable application tracker.

This is a sample workspace. Marking a job as applied or completing a task only updates this browser. No applications are submitted. No device permissions, email connection, mobile storage keys or shared service worker are used. Preferences and sample activity use the separate key `yezzo.desktop.v1`.

## Checks

Reviewed the two-column desktop layout at 1366 pixels. Checked remote results, saving and removing a job, the match details, and the two offers shown in both the tracker and progress chart.

## Version history

Keep this branch as the v1 snapshot. Start the next iteration on a new numbered desktop branch and record the reason for changes here. Keep the diff within `yezzo-desktop/`.

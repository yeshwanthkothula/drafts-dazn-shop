# Yezzo Desktop v8

## Why this changed

Thin outline icons, a small active-page dot and keyboard focus rings keep navigation clear without a left stripe or divider. The icon-only sidebar gives the tracker more width. The top button restores labels and remembers the preference. The dashboard expands up to 1580 pixels and shows setup actions until there is an application to track.

The previous example dataset made counts look like personal results. This version starts empty. Add jobs with their URLs and skills, bookmark them, mark them applied, or enter applications directly. Edit stages, dates and tasks in the application dialog.

Personal data uses browser local storage under yezzo.desktop.v8. Clearing site data removes these records. There is no account sync or external job feed. Gmail uses a separate temporary view and requires a configured Google web client in config.js. Switch views from the dashboard while connected.

Checks cover keyboard toggling, persisted state, job and application entry, task completion, deletion, metric filters, simulated Gmail, light and dark themes and narrow viewports.

## Earlier versions

# Yezzo Desktop v7

## Why this changed

The earlier overview mixed counts into the greeting. Moving them into five keyboard-accessible links gives each number a destination and leaves the heading free to identify the data source. The sidebar, illustration, typography, colors and shared icon artwork stay consistent with v6.

- Applications covers all stages. Interviews and Offers show the current stage.
- Awaiting reply means Applied with no open task recorded. It does not imply a deadline.
- Needs attention opens sample tasks across stages. With Gmail connected, Needs review opens unconfirmed emails. They stay outside the application count until confirmed.
- Applied announces the filtered count. Each card has a visible text label, a focus indicator and an accessible name with the count and filter description.

## Checks

Test each link with Enter and compare its count with the resulting rows. Check zoom, keyboard order and both themes. Test Gmail with synthetic responses, including empty results and refresh failures. Automated accessibility checks supplement manual review.

---

# Yezzo Desktop v6

## Why this changed

Shared actions should be recognizable across Yezzo platforms. Desktop uses the same vector artwork for Jobs, Applied, Saved, Profile, Resume, Gmail, the moon and directional chevrons as the original Yezzo design. Static resting and selected states keep the desktop independent of native gestures, permissions and animations. Desktop-only commands keep familiar symbols. A common cross closes dialogs and clears search. Dropdowns keep their inset arrows.

The two cross controls have descriptive names and 44 by 44 CSS pixel targets. Enter clears the search and returns focus to the input or closes the dialog and restores focus to its trigger. Escape still dismisses dialogs.

Checked keyboard activation and focus return, desktop reflow, light and dark themes, and simulated Gmail states. Automated axe-core checks are a partial accessibility assessment.

---

# Yezzo Desktop v5

## Why this changed

Browser dropdown arrows were too close to the field edge. Desktop sorting, sample application stages, and Gmail review now share an inset chevron and reserved text space. The Gmail privacy disclosure uses the same alignment. The arrow ignores pointer events so the native field remains clickable.

Checked light and dark themes, sorting and keyboard type-ahead, widths of 1366, 1024 and 320 CSS pixels, and the connected application form with synthetic data. Desktop files only.

---

# Yezzo Desktop v4

## Why this changed

Connecting Gmail previously left sample applications on the dashboard. During a Gmail session, Dashboard and Applied now show only results inferred from job emails. Jobs and Saved still use the sample catalog. Demo actions are isolated from imported applications.

## Using the tracker

Connect Gmail in this tab. Open Applied to search, filter, inspect the original messages and correct a company, role or stage. Use Review to accept or dismiss uncertain results. Dashboard shows the eight most recent matching records, counts and progress. Use Gmail → Refresh for updates. Disconnecting or losing the session clears mail and corrections and returns to the sample workspace.

## Limits and privacy

Read-only Gmail search considers up to 200 matching messages in the last 90 days. It requests message IDs, thread IDs, dates, senders and subjects. No bodies or attachments are requested. Processing is local to this tab. No tracker changes are sent to Gmail. Matching relies on English subject patterns. Multiple submissions for the same role and employer can merge, and vague or differently titled messages can be missed. Verify inferred stages against the linked emails.

## Checks

Synthetic Google responses exercised pagination, duplicate confirmations, thread updates, uncertain results, corrections, refresh errors, empty results, disconnect and storage separation. Tested keyboard-accessible dialogs and ran axe-core checks on the connected dashboard, Applied and Review dialog. Live inbox contents were not used.

The Web client ID belongs in deployment config.js only. The desktop branch is independent of mobile web and native iOS.

---

# Yezzo Desktop v3

## Why this changed

The desktop Gmail screen exposed developer setup to end users. The owner now configures a Web application client once per deployment. Users choose Connect Gmail and review Google's consent prompt. No user-facing client IDs, API instructions, password fields or setup links are needed.

This branch changes only yezzo-desktop. Desktop v2, the iPhone project and mobile web are independent. The v3 workspace uses its own browser storage key.

## Owner setup

Serve this directory over HTTPS or run `python3 -m http.server 8759 --bind 127.0.0.1` here. Authorize the exact JavaScript origin, for example `http://localhost:8759`, for a Web application OAuth client. Enable Gmail API and configure the consent audience and test accounts as needed. Set window.YEZZO_WEB_CLIENT_ID in config.js at deployment. Use only the public web client ID. Do not embed secrets. Without configuration the button reports that Gmail is unavailable.

Google Identity Services handles read-only consent. Only matching message headers are requested after the user connects. Results and tokens stay in memory. Disconnect clears local results and requests Google revocation. Sample applications are separate.

## Accessibility checks

Target WCAG 2.2 AA. Added a skip link, accessible dialog titles, visible keyboard focus, focus restoration, non-color navigation indicators, higher-contrast controls, reduced motion and narrow reflow. Removed the single-key shortcut so typing cannot unexpectedly change views.

Checked six pages in both themes and the job dialog with axe-core 4.10.3 in Chromium. No violations were reported by the selected WCAG A and AA rules. Checked horizontal overflow at 320, 768, 1024 and 1200 CSS pixels, skip navigation, filter focus, Escape and dialog focus return, and text resume import. Tested keyboard connection, refresh and disconnect with mocked Google responses, with no live inbox access. These checks do not certify conformance. Live Google consent, further screen reader testing and cross-browser review remain.

---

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

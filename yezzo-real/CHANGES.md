# YEZZO: every version, and why it changed

## Version 108: Less on the job page and card
3 Jan 2027, 03:14

**Why:** He asked for company and city, and years only

**What changed**
- Removed work type and pay from page and card. City sits beside the company. Years stay

## Version 107: Read any opened job, shorter missing skills
3 Jan 2027, 03:09

**Why:** His Eurofins screen had a long skill list and no About the role or work

**What changed**
- Opening a job asks yezzo-read /read to read that post with AI; skills, score, summary and work update
- Missing skills are one line that opens, not dashed chips

## Version 106: AI reads the job posts
3 Jan 2027, 02:59

**Why:** He asked for accurate skills and said to switch the AI reading on

**What changed**
- New Worker yezzo-read (server/read.js) reads Workday posts: skills, summary, work. Only skills written in the post are kept
- App uses them for skills, score and the job page (About the role)

## Version 105: Quick facts on the job page
3 Jan 2027, 02:44

**Why:** He shared JobRight screens and asked for something like them, without score parts on the page

**What changed**
- Job page shows place, experience, work type and pay as short lines, only what the company wrote. Score parts stay behind the info button

## Version 104: No jobs above his level, no people words as tech skills
3 Jan 2027, 02:39

**Why:** A junior was shown lead jobs, and Customer service was asked of a tester

**What changed**
- Under 3 years: no Senior, Lead, Principal, Staff or Architect jobs. Under 5: no Lead, Principal, Staff or Architect
- A job asking for more than one year above his is not shown
- Customer service and Negotiation are not counted as skills of a technical job

## Version 103: Newest jobs first, for every resume
3 Jan 2027, 02:34

**Why:** He saw jobs weeks old above newer ones

**What changed**
- The list is newest first for any role. Jobs of the same day go by score

## Version 102: Employer and logo by themselves, no buttons
3 Jan 2027, 02:23

**Why:** He wants the employer and logo fetched from the resume with nothing to tap

**What changed**
- Get company from resume and Type it instead are removed
- The words of the resume stay on the phone, so a company is read again by itself. Delete resume removes them

## Version 101: Company logos, initials, and Use my Gmail photo
3 Jan 2027, 01:38

**Why:** The Cred logo showed only C, the initials showed Y, and the Gmail photo did not come

**What changed**
- A company name is matched with any capitals, with or without Technologies or Pvt Ltd. One not in our list is also looked up on Wikidata. An old failure is tried again
- Initials come from the name on Profile, two for a two word name
- Use my Gmail photo: one tap, for a Gmail connected before the app asked for the profile

## Version 100: Get company from resume, one button
3 Jan 2027, 01:29

**Why:** He wants the company fetched from the resume, not typed

**What changed**
- When no company is known, Profile has Get company from resume, which picks the file and reads it. Type it instead stays as the second choice
- A company with a word such as Labs or Technologies, first under Experience, is read even when the dates are written in an unusual way

## Version 99: Logos for STG Labs and Formpipe
3 Jan 2027, 01:24

**Why:** He works at STG Labs, on Formpipe

**What changed**
- STG Labs and Formpipe show their own logo

## Version 98: Gmail photo on Profile, and add where you work
3 Jan 2027, 01:23

**Why:** He wants his Gmail photo, else initials, and his company shown

**What changed**
- Profile shows the Gmail photo when there is one, else the first letters. The app asks Google for the basic profile for this
- When no company is read from the resume, Add where you work opens the resume page, which now has Company

## Version 97: Company: spaced headings read, a skill is never a company
3 Jan 2027, 01:08

**Why:** He could not see his company on Profile

**What changed**
- An EXPERIENCE heading with spaced letters is read
- A skill such as Prototyping is never taken as the company, which happened with a two column screenshot

## Version 96: All fitting jobs, and no score on LinkedIn-only jobs
3 Jan 2027, 01:05

**Why:** He wants every job that fits his resume, LinkedIn in its own section, and nothing made up

**What changed**
- No limit of twenty jobs or three per company. Full text is read for up to 600 jobs
- A job known only from a LinkedIn email has no score. It sits under From your LinkedIn emails. Not scored

## Version 95: Current company: a start date with no end date counts
3 Jan 2027, 01:00

**Why:** He said a job with a start date and no end date is his current one, and the order on a resume differs

**What changed**
- A job with a start and no end date is read as the current one
- A job with both dates is treated as left. Every job under Experience is checked, so latest first or latest last both work

## Version 94: Profile: photo, name, work and company
3 Jan 2027, 00:53

**Why:** He wants the profile to show the person first: photo, name, what they do, years and where they work, without the white box

**What changed**
- The photo is on top and round, the name and role under it, no white box
- The company he works at now is read from the resume, shown with its logo. Nothing is shown when the resume does not say it clearly

## Version 93: Adzuna jobs removed
3 Jan 2027, 00:49

**Why:** He said trust matters more than the count: Adzuna gives only part of a job, so skills, score and work cannot be true

**What changed**
- The app no longer asks for or shows Adzuna jobs
- Only jobs with the company's full text, and the remote job sites and LinkedIn emails as before

## Version 92: No score on Adzuna jobs
3 Jan 2027, 00:47

**Why:** Adzuna gives only part of a job, so a score would be a guess

**What changed**
- Adzuna jobs show no score, on the card and on the job page
- They come after the fully checked jobs, under one line that says why

## Version 91: What the company asks for, in its own lines
3 Jan 2027, 00:44

**Why:** He wants it like LinkedIn and exact about what is asked

**What changed**
- A job page lists what the company asks for and what is good to have, word for word, with a tick where a skill of his is named
- One or two skills now read We could pick out only

## Version 90: Honest skills and more responsibilities
3 Jan 2027, 00:41

**Why:** Adzuna gives only the start of a job, so 1 or 2 words looked like the full list. Communication counted against him. Responsibilities were found under too few headings

**What changed**
- Adzuna jobs make no skill claim
- Communication is not counted
- One or two named skills are not shown as a share and do not pull the score down much
- Responsibilities are found under more headings and in lists written on one line

## Version 88: Jobs from the server's second source now show
3 Jan 2027, 00:29

**Why:** The server held fresh jobs from Adzuna and the app never asked for them, so the list looked old

**What changed**
- The app now asks the server for jobs of the resume's kind of work
- These jobs say Apply on Adzuna and open Adzuna
- The company's own page still wins when both have the same job

## Version 87: 11 more companies
3 Jan 2027, 00:19

**Why:** The search found them on public job pages and he asked to add them now

**What changed**
- Added Dozee, Acceldata, Bureau, Gainsight, TrueFoundry, InterviewBit, Lendingkart, NoBroker, Loop Health, Unschool and Kodo, with their logos

## Version 86: Job opens as a bottom sheet, score in the bookmark's place
2 Jan 2027, 23:55

**Why:** He wants a job to open like the LinkedIn app, quick to look at and easy to close, and a score people can understand.

**What changed**
- A tap on a job opens a bottom sheet. Scroll up for the full page, scroll down for the sheet, and again to close. Jobs goes back.
- The bookmark is gone from the card and the score is in its place. Save is a swipe to the right.
- On the open job, Save is next to Apply and Not interested is in the three dots.
- A three or four word title breaks after two words, and the score is top right.
- A small i shows how the score was made, with the real points for that job.
- Fixed: a second number showed on the score for a moment when he came back from Applied to Jobs.

## Version 85: Save on top, score beside the skills, swipe shown once
2 Jan 2027, 23:41

**Why:** The score under the logo looked like a second logo, nobody could know that a card swipes, and a profile photo always had Edit on it.

**What changed**
- Card: Save is at the top right and the score is below it, next to the skills
- Job page: the score is at the top right, across from the logo
- The first time he sees his jobs, the first card slides right to show Save and left to show Not interested, once. A touch stops it, and Reduce Motion turns it off
- A card can be swiped from anywhere on it, not only from the title
- A profile photo has no Edit on it. A tap opens Choose a photo. Initials still show Edit

## Version 84: Fresh jobs first, pay on the card, calmer Profile
2 Jan 2027, 23:26

**Why:** With a QA resume he still saw design jobs and few new jobs. The card did not say years, work type or pay, and the skill tags on Profile were too loud.

**What changed**
- Jobs from the last two days come first. Jobs older than 30 days show only when there is nothing newer
- After a new resume, job titles from old applications no longer bring old kinds of jobs
- One line on the card and the job page with years, work type and pay, only when the company wrote it in the job description
- Bigger logo, as tall as the title and the line under it
- Save on the job page is inside the three dots, above Share. The Saved message no longer covers Apply
- Profile: skill tags under the name are gone. Skills is a row with a number that opens the list

## Version 83: A calmer job card, and the old score ring
2 Jan 2027, 22:55

**Why:** He asked: on the card only Save, green tags like the page and less empty space; the score ring and colours as before; no Companies row; two titles are two cards; what waits for him stays on Jobs

**What changed**
- Job card: Apply and Not interested moved to the job page, Save stays
- Card tags are the same green tags as on the page, and the card and the gap between cards are smaller
- Score: one number again for title, skills, years and place, so the colours are as before version 57. The page uses the same ring as the card
- Companies row and the new jobs line are gone. Waiting for you stays at the top of Jobs
- Product Designer and Senior Product Designer at one company are two cards
- UiPath, packaging and product design engineer jobs no longer count as design work

## Version 82: Share moves into a three-dot menu
2 Jan 2027, 22:35

**Why:** He asked for it

**What changed**
- Job page: three dots at the top right hold Share this job

## Version 81: Responsibilities and a floating Apply
2 Jan 2027, 22:34

**Why:** He asked for both on the job page

**What changed**
- What you will do is read from descriptions sent as web code too
- Sample jobs show it marked Example
- Apply floats over the page

## Version 80: Only the best matches, for any resume
2 Jan 2027, 22:32

**Why:** He asked: show only jobs that match the resume by score, for everyone, and keep all the jobs on the server

**What changed**
- Only the resume's kind of work, ordered by score
- 60 and up, three a company, twenty in all
- Server keeps up to 500 India jobs per Workday company and writes only on change

## Version 78: Friend referral off for now
2 Jan 2027, 22:26

**Why:** He asked to remove it for now

**What changed**
- The job page no longer shows Someone you know or Ask a friend, on iPhone or web

## Version 77: Every waiting company by name; ready for Claude Code
2 Jan 2027, 22:25

**Why:** He asked: do not show a count, list each company with its logo; and move the work to Claude Code

**What changed**
- Waiting for you lists each company with its logo
- No company count under Companies
- Handoff notes updated for Claude Code

## Version 75: Job cards are open by default
2 Jan 2027, 22:22

**Why:** He asked: show the expanded card by default, and a tap opens the full page, using the design we already have

**What changed**
- Every open job card shows score, skills, Apply and Not interested without a tap
- A tap on the card opens the job page
- Card and page now count skills the same way, and tags no longer overlap the words

## Version 74: Add Lokal; Workday accepted its first company
2 Jan 2027, 22:19

**Why:** Lokal answered with India jobs; IG Group was accepted by Workday

**What changed**
- Lokal added to the app
- Server tries other Workday data centres first, to see if they accept
- Companies page added to Figma iterations, row 31

## Version 73: Companies page
2 Jan 2027, 22:18

**Why:** The owner wants to see the companies the app reads

**What changed**
- A Companies row on Jobs opens a page with every company and search
- Companies with a job for you come first; others open their own job page
- iPhone and mobile web each have their own style

## Version 72: Server: try the smaller Workday companies first
2 Jan 2027, 22:13

**Why:** The owner's idea is that Workday may only refuse for the large companies

**What changed**
- Synechron, Finastra, IG Group and PTC are tried first

## Version 71: Connect the app to the job server
2 Jan 2027, 22:13

**Why:** So Workday companies that answer the server show up on the site

**What changed**
- The app and web link now read the server's job list
- Logos added for those companies
- Nothing about the person is sent to the server

## Version 70: Server: check every company on the owner's list
2 Jan 2027, 22:12

**Why:** The owner asked to try all of them and keep what answers

**What changed**
- All names on the list, and more Indian companies, are checked for a readable job board
- 43 Workday companies get one try each; one that refuses is left alone

## Version 69: Add 16 startup and product companies
2 Jan 2027, 22:10

**Why:** The owner wants more companies on the site; each of these answered with India jobs

**What changed**
- Added Revefi, Netomi, One Impression, 100ms, Sprinto, Zimperium, Glean, AiDASH, AiPrise, Ema, Altimate.ai, Supa, Plotline, CertifyOS, Cardboard, Apollo.io
- Left out for now: a second Paytm board with 1168 jobs, to be checked first

## Version 68: Server: stop asking Workday
2 Jan 2027, 22:06

**Why:** The owner asked to stop; Workday answered 429 to Adobe, NVIDIA, Mastercard and Cisco

**What changed**
- All 41 Workday companies are removed from the server
- The check of startup and product companies carries on

## Version 67: Server: try 38 more Workday companies
2 Jan 2027, 22:01

**Why:** Only Adobe and NVIDIA have refused; other Workday companies had not been tried

**What changed**
- 41 Workday companies in all, new ones tried one every two minutes
- Nothing changed in the app screens

## Version 66: Server: note how far the company check has got
2 Jan 2027, 22:00

**Why:** A silent failure of the check could not be seen before

**What changed**
- Each run records how many names are checked and any errors
- Nothing changed in the app screens

## Version 65: Server: check which listed companies have a readable job board
2 Jan 2027, 21:50

**Why:** The owner gave a list of 710 companies; find which can be read for free

**What changed**
- Server checks 334 startup and product companies once, five every two minutes
- Finds are stored for a check by hand; nothing is added to the app by itself
- The one-time Adzuna test is removed

## Version 64: Server: one test of Adzuna for India
2 Jan 2027, 21:47

**Why:** See how many India jobs Adzuna has before deciding to use or pay for it

**What changed**
- Server makes one Adzuna call, once, and keeps the result private
- Result: 216668 India jobs, descriptions cut at 500 characters, some ads years old
- Nothing changed in the app screens

## Version 63: Nineteen more companies on the server
2 Jan 2027, 21:24

**Why:** To find India jobs at startups

**What changed**
- Added 19 companies with public job pages found by web search; they are read first
- Workday answered 429 (too many requests) for Adobe and NVIDIA; we will not work around it
- The app does not list the new companies until the server shows they work

## Version 62: The job server is live on Cloudflare
2 Jan 2027, 21:09

**Why:** To test it with real companies on the free plan

**What changed**
- Deployed as the Worker yezzo-jobs with its own storage and a 2-minute timer
- The app is not connected to it yet

## Version 61: The server reads a company every 2 minutes
2 Jan 2027, 21:04

**Why:** All companies get read in about 5 hours and it stays inside the free plan

**What changed**
- server/worker.js timer is now every 2 minutes; README says the same
- Not deployed yet: the Cloudflare connection needs Workers and KV write permission

## Version 60: The server counts every company we have
2 Jan 2027, 21:03

**Why:** To see the real number of India jobs on the free plan

**What changed**
- server/worker.js reads one company every 5 minutes; /status shows India jobs counted, by company
- Workday jobs are also kept for the app; other companies are only counted
- Not deployed, and not tried against the real sites

## Version 59: Workday companies, through our own free server
2 Jan 2027, 20:59

**Why:** The phone cannot read Workday by itself, so a small Cloudflare server will

**What changed**
- New server/worker.js: reads one Workday company on each timer run and keeps its India jobs; steps in server/README.md
- The app asks the server only once its address is set; today nothing changes
- Not deployed, not tried against the real Workday; NVIDIA and Salesforce addresses are unchecked
- Naukri: ask for a partnership after release, do not copy from it

## Version 58: This morning, above Jobs
2 Jan 2027, 20:51

**Why:** The research says one open in the morning should show what needs you and what is new

**What changed**
- Above Jobs: interview today, companies waiting for you, new jobs since the last visit
- Nothing new is said plainly; no row when there is nothing real to say
- iPhone shows arrows, web shows Open; tapping goes to the job or to Applied

## Version 57: A page for each job
2 Jan 2027, 20:43

**Why:** The owner wanted tapping a job to open its own page that says what it asks for, what he has, and who he can ask. Approved on 2 January 2027.

**What changed**
- Tapping a job opens its page. Back is an arrow on iPhone and a worded link on web.
- The skills it asks for are listed: a green tick for yours, a dashed outline for the rest.
- The score is the share of listed skills you have. A job with fewer than 3 listed skills keeps the old overall score. The order of the list is unchanged.
- What you will do: up to five lines from the company's own posting, only when the posting has them.
- Share a job.
- Ask a friend on both. On iPhone, Find people I know looks in your contacts for the company, then Say hello in Messages or WhatsApp.
- Needs a build from Xcode with the cable (Screens.level 2, contacts permission). The Swift code has not been compiled or tried on an iPhone.

## Version 56: An office, a picture that moves, and no more blink
1 Jan 2027, 15:16

**Why:** Yeshwanth saw the picture for a blink while more jobs were loading, said it looked static, and said the building looked like flats, not an office.

**What changed**
- The picture and the Updated line show only after the very last job, never between two loads
- The next jobs load earlier, before he reaches the end
- When the list updates itself, he stays where he was
- The building is an office now: long glass bands and a glass lobby. Only two people
- The person walks in, stops and looks up. Then the light comes on and she appears. It plays every time

## Version 55: A minimal picture at the end of Jobs
1 Jan 2027, 15:10

**Why:** Yeshwanth said the first picture looked too heavy and asked for a minimal one.

**What changed**
- One quiet building, one lit window with someone looking out, one person walking up
- Removed: the other people, tree, water tank, dish, street lamp, door and lights. Version 54 keeps the full picture
- Shorter, so the line and the jobs stay first

## Version 54: The picture at the end of Jobs
1 Jan 2027, 15:08

**Why:** Yeshwanth asked for an illustration with the line "Someone is looking for you too.", and sent another app as a reference for the kind of thing. This is our own scene.

**What changed**
- An office building in the evening: one desk is empty, someone at the window looks out, and a person with a bag is walking up
- The lights come on one by one and the person walks in when you scroll to it
- Light and dark mode. Hidden when there are no jobs
- Profile icons stay as in version 53

## Version 53: Profile icons move
1 Jan 2027, 15:05

**Why:** Yeshwanth said the icons should stay 2D and turn thick only when selected or on, and each one should have its own small interaction.

**What changed**
- Icons are flat and gray until the switch is on or the row is tapped
- Face lock: the top comes down and locks, and opens when off
- Names on the lock screen: the name is written when on, wiped when off
- Gmail: the envelope opens. Resume: the lines are written. Reminders: the clock goes round. Dark mode: a star comes out. Notifications: the bell rings. Saved and Not interested: a small push

## Version 52: 3D icons in Profile
1 Jan 2027, 15:02

**Why:** Yeshwanth asked for icons in Profile too, in the same 3D kind as the ones in the navigation.

**What changed**
- Every row has an icon, drawn by the same engine as the bar
- New drawings: clock, resume, mail, moon, phone, lock
- When a switch is off its icon is flat and gray. Turn it on and the icon turns solid and green

## Version 51: The YEZZO name at the end of Jobs
1 Jan 2027, 14:58

**Why:** Yeshwanth asked for the logo under the line "Someone is looking for you too.", in the same gray shade.

**What changed**
- A small YEZZO under the line, in exactly the same gray, light and dark
- Like the line, it is hidden when there are no jobs

## Version 50: a last line for Jobs
1 Jan 2027, 14:50

**Why:** Yeshwanth saw that other apps end their page with a line of their own. He chose: Someone is looking for you too. No plane, no description, a serif font, and not too big.

**What changed**
- Jobs ends with one quiet line in a serif font, as big as the page title.
- It is not there while jobs are loading or when the list is empty.

## Version 49: company jobs first, LinkedIn after
1 Jan 2027, 14:03

**Why:** Yeshwanth saw mostly LinkedIn jobs, without skills. He wants jobs straight from the company's own site first, and LinkedIn after them.

**What changed**
- Strong jobs from the company's own site come first, then the remote job sites, then weaker matches, then LinkedIn.
- The same job in both places shows once, from the company.
- LinkedIn jobs have their own heading: From your LinkedIn emails.
- When a LinkedIn email names a company that is not on the list, the phone looks for that company's own job page and uses it only when the same job is there, in India. Then the card has real skills.

## Version 48: same number as the iPhone app
1 Jan 2027

**Why:** The iPhone app moved to version 48, so the web link and the app carry the same number.

**What changed**
- The version number. The screens on the web are the same.

## Version 47: same number as the iPhone app
1 Jan 2027, 04:06

**Why:** The iPhone app moved to version 47, so the web link and the app carry the same number. This work was only for the iPhone app.

**What changed**
- The version number. The screens on the web are the same as version 45.

## Version 45: new screens without the cable
1 Jan 2027, 03:55

**Why:** Every small change needed the cable, and a friend who is far away could never get the newest version.

**What changed**
- The app downloads newer screens by itself and offers to open them.
- It accepts only sets signed by us, and goes back to the built-in screens if a set does not start.
- Profile shows the version number.

## Version 44: the plane looks for jobs, the resume brings them
01 Jan 2027, 03:44

**Why:** The empty Jobs page did not match the empty Applied page, and the loading bar did not match our design. A heavy bag drawing was tried and dropped.

**What changed**
- Empty Jobs page is centred, with no description and its own animation.
- The paper plane circles company logos while looking for jobs.
- No jobs in a place now has one clear button.

## Version 43: only real signals, no duplicates
01 Jan 2027, 03:36

**Why:** Opening a job without applying made the app say the job was closed. That was not true, and it breaks trust.

**What changed**
- Removed the button that guessed.
- A job moves to Applied only with a confirmation from that company for that job.
- The same job or application shows once.
- Smaller bell, turned to the text.

## Version 42: several Gmails, the exact email, replies
01 Jan 2027, 03:19

**Why:** People apply with two emails. Open the email opened only the inbox. A new application was seen late. Days left were not shown.

**What changed**
- More than one Gmail.
- Opens the exact email in the Gmail app.
- Replies are sent from the app, only after tapping Send.
- New emails are seen within seconds.
- Days left and Expired on assignments.
- One resume page with one Save.
- Applied cards are as tall as in Jobs.

## Version 41: reminders page, steady cards, log out
01 Jan 2027, 03:00

**Why:** Tapping one card opened another card's email. Gmail said it was busy. Another person's resume showed old saved jobs. Profile was packed.

**What changed**
- Cards open where the finger is.
- Gmail is asked for fewer emails at a time and waits by itself.
- Saved jobs belong to the person on the resume.
- Reminders page, log out, and more space in Profile.

## Version 40: faster Gmail and a receipt after applying
01 Jan 2027, 02:46

**Why:** Emails were read one by one, so 69 jobs took over a minute. The leaving animation showed the wrong name.

**What changed**
- Many emails are read together and kept on the phone.
- Applied card flies into Applied, then a receipt shows.
- The plane circles the logo of the place you go to.

## Version 39: filters and reminders in Applied
01 Jan 2027, 02:36

**Why:** An assignment had a last day, but nothing reminded about it. Many companies had no logo.

**What changed**
- Reminders on the card, open or closed.
- Filters in Applied.
- Company logos from the emails.

## Version 38: Gmail connected, applied jobs leave Jobs
01 Jan 2027, 02:28

**Why:** A job stayed in the list after applying.

**What changed**
- Applications are read from Gmail.
- A job you applied to moves to Applied.
- A short animation when leaving the app.

## Version 20: real jobs and a real resume
01 Jan 2027, 00:55

**Why:** The app should show real jobs for any person, not sample ones.

**What changed**
- Jobs come from the companies' own public job lists.
- The resume is read on the phone.
- Jobs show how old they are.

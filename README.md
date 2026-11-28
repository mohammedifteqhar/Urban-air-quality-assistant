# Urban Air Quality Assistant — PromptWars Challenge 06

Live air quality for 8 Indian cities, a health assistant, and a clean-air day planner.
Built for the PromptWars (Hack2Skill) Main Challenge 06 — **Urban Air Quality Assistant**.

**Deadline: Sunday 29 November 2026, 11:59 PM IST.**
⚠️ 29 November is also your Infosys SP/DSE assessment day (report 12:45 PM). **Submit tonight, 28 November, if you can.**

## What is inside

- `index.html` — the whole page
- `styles.css` — all the styling
- `app.js` — all the logic (live AQI, chat assistant, day planner, countdown)
- No build step, no dependencies, no paid service. It works by just opening `index.html`.

## Features

1. **Live AQI panel** — Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad.
   Real data from the free Open-Meteo Air Quality API (no API key). If you are offline,
   it shows clearly-labelled demo snapshot values instead.
2. **AI assistant chat** — works offline with a built-in rule-based engine. You can
   optionally paste your own free Google Gemini API key (stored only in your browser)
   to get real Gemini answers.
3. **Build My Clean-Air Day** — pick a city, wake-up time and whether you exercise
   outdoors; it builds a day plan around the cleanest outdoor hours.
4. **12 indoor air hacks.**
5. **Countdown** to the 29 November deadline.
6. Built with Muse (Gen AI) — stated in the page footer, as Gen AI use is mandatory
   for this challenge.

## Step 1 — Open it in VS Code

1. Unzip `promptwars-challenge.zip` (or copy the `promptwars-challenge` folder).
2. Open VS Code → **File → Open Folder** → select the `promptwars-challenge` folder.

## Step 2 — Test it locally

Option A (simplest): double-click `index.html` — it opens in your browser and works.
Option B (better): install the **Live Server** extension in VS Code, right-click
`index.html` → **Open with Live Server**.

Check these before you go further:

- [ ] The 8 city cards load (live numbers, or "DEMO SNAPSHOT" if you are offline)
- [ ] Ask the chat "Which city has the cleanest air?" — it answers
- [ ] "Build My Clean-Air Day" generates a plan
- [ ] The countdown shows time left until 29 Nov, 11:59 PM

## Step 3 — Push it to GitHub

Open a terminal in VS Code (**Terminal → New Terminal**) and run these, one by one,
from inside the `promptwars-challenge` folder:

```bash
git init
git add .
git commit -m "Urban Air Quality Assistant - PromptWars Challenge 06"
```

Then create the repo on GitHub (in your browser, github.com → **+ → New repository**,
name it `urban-air-quality-assistant`, leave it Public, do NOT tick "Add a README").
Then connect and push — replace `YOUR-USERNAME` with your GitHub username:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/urban-air-quality-assistant.git
git push -u origin main
```

## Step 4 — Deploy free with GitHub Pages (this gives you the live link)

1. On GitHub, open your repo → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. Wait 1–2 minutes. Your live link will be:
   `https://YOUR-USERNAME.github.io/urban-air-quality-assistant/`
5. Open that link in a fresh tab and check the page loads and the AQI cards work.
   This live link is what you submit.

## Step 5 — Submit on Hack2Skill

1. Go to https://hack2skill.com/event/pwvirtual1/dashboard/submissions
2. Log in with the same account you registered with.
3. Open the **Challenge 06** submission and fill in **every field** — leave nothing blank.
4. Paste your live GitHub Pages link and your GitHub repo link. Open both links in a
   fresh tab first to make sure they work.
5. Mention that it was built with Muse (Gen AI) — this is mandatory and already
   stated in the page footer.
6. Submit, then check the dashboard shows it as submitted. Take a screenshot of the
   confirmation for your own record.

## Step 6 — Record and submit the mandatory video (AFTER submitting)

1. Record a video **after** you submit — submit first, video second.
2. Walk through the **live deployed project** (the GitHub Pages link), not just slides
   or code: show the AQI panel, ask the assistant a question, generate a clean-air day.
3. Watch the full video back before submitting — check the sound is clear and nothing
   is cut off.
4. Submit the video and confirm it is linked to your Challenge 06 submission.
5. If you change the project and resubmit, record and submit a new video for that
   submission too.

## Notes

- The AQI numbers come from Open-Meteo (free, no key). They are indicative — the page
  says so in the footer.
- Your Gemini API key, if you add one, is stored only in your own browser
  (localStorage). It is never sent anywhere except to Google's Gemini API.
- Do not leave the submission or the video to 29 November — that day is for Infosys.

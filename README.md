# Awaaz Khata (आवाज़ खाता)

A voice-first **udhaar (credit) ledger** built for Indian kirana shopkeepers. Speak in **Hindi (`hi-IN`)**, **English (`en-IN`)**, **Marathi (`mr-IN`)**, or **Kannada (`kn-IN`)**—or any mix of them—to record itemized credit purchases, log payments received, check balances or sold items, and manage weekly WhatsApp payment reminders with zero backend and zero API keys.

## Supported Languages

1. **Hindi (`hi-IN` · हिन्दी)** — Devanagari and Hinglish (`"शर्मा जी ने 2 किलो चावल 100 और 1 पैकेट नमक 20 का उधार लिया"`)
2. **English (`en-IN`)** — Indian English (`"Vikram took 2 kg rice 120 and 1 litre oil 160 credit"`)
3. **Marathi (`mr-IN` · मराठी)** — Devanagari Marathi (`"शर्मा यांनी ३५० रुपयांची उधारी घेतली"`, `"आज किती उधारी बाकी आहे?"`)
4. **Kannada (`kn-IN` · ಕನ್ನಡ)** — Kannada script (`"ಶರ್ಮಾ ಅವರು 350 ರೂಪಾಯಿ ಸಾಲ ತೆಗೆದುಕೊಂಡರು"`, `"ಇಂದು ಎಷ್ಟು ಬಾಕಿ ಇದೆ?"`)

All UI labels, Web Speech API locale, `speechSynthesis` voice selection, and WhatsApp reminder templates are centralized in one `I18N` object in `app.js` (with message formatting helpers in `reminders-provider.js`). If your browser lacks a TTS voice for a selected language, a short notice appears while typing and visual confirmations continue working.

## Item-Level Features

- **Itemized Voice Parsing**: Splits on `aur`, `and`, `और`, `आणि`, `ಮತ್ತು`, and commas; extracts quantity (digits or number words), unit (`kg`, `g`, `L`, `packet`, `dozen`, `piece`), normalized item name, and price; merges duplicate items in the same sentence; and flags missing prices (`null`) or total mismatches.
- **Editable Confirmation Bottom Sheet**: Tap any item quantity or price to fix it, remove items, fill missing prices (Save stays disabled until filled), and hear a spoken summary.
- **Top Items Today & Customer Items Tab**: View top items sold on credit today on the home screen, expand credit entries in customer history to inspect items, and browse a customer's **Items** tab for frequency and total spent.
- **Voice Queries**:
  - Total due: `"Aaj kitna udhaar baaki hai?"` / `"आज किती उधारी बाकी आहे?"` / `"ಇಂದು ಎಷ್ಟು ಬಾಕಿ ಇದೆ?"`
  - Customer balance: `"Sharma ji ka kitna baaki hai?"`
  - Customer recent items: `"Sharma ji ne kya kya liya?"` / `"शर्मा यांनी काय काय घेतले?"` / `"ಶರ್ಮಾ ಅವರು ಏನೇನು ತೆಗೆದುಕೊಂಡರು?"`
  - Today's sold items: `"Aaj kya kya bika?"` / `"आज काय काय विकले?"` / `"ಇಂದು ಏನೇನು ಮಾರಾಟವಾಯಿತು?"`

## Weekly Automatic Due-Balance Reminders

- **Customer Phone Numbers (`+91`)**: Add or edit each customer's 10-digit Indian mobile number on their customer detail page (validated against `^[6-9]\d{9}$`), or set it by voice: `"Sharma ji ka number 9876543210"` (including spoken digit words in Hindi, English, Marathi, and Kannada).
- **Due-This-Week Queue & Home Banner**: Automatically computed on app open and every hour while open. Shows `"N customers have dues to remind (₹X)"` plus `"Recovered this week"` (payments received within 7 days after a reminder).
- **Guided Sequential Sending**: Select customers in the Reminder Queue sheet (or snooze 3 days / opt out per customer) and step through them one-by-one with `"Open WhatsApp"` (`wa.me` links, never blocked by popup blockers), `"Sent? Yes / No"` tracking (`lastRemindedAt`, `remindCount`, and per-customer reminder history), and `"Next customer →"`.
- **Escalation & Auto-Clear**: Polite messages include customer name, balance due, and recent credit items in the preferred language, gently escalating tone on the 3rd+ reminder. When a customer's balance reaches `₹0`, they auto-clear from the queue with a one-tap `"Send thank-you message"` option.
- **Reminder Settings**: Configure auto reminders on/off, repeat interval (days, default `7`), minimum due amount (default `₹50`), preferred message language (default follows app language), and quiet hours (`9:00 AM – 8:00 PM`, blocking automated reminders outside those hours).
- **Reminder Voice Commands**:
  - `"Sabko reminder bhejo"` / `"Send reminder to all"` / `"सगळ्यांना रिमाइंडर पाठवा"` / `"ಎಲ್ಲರಿಗೂ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಿ"`
  - `"Sharma ji ko reminder bhejo"` / `"Send reminder to Sharma"`
  - `"Aaj kitno ko reminder bhejna hai?"` / `"How many reminders today?"` / `"आज किती जणांना रिमाइंडर पाठवायचा आहे?"` / `"ಇಂದು ಎಷ್ಟು ಜನರಿಗೆ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಬೇಕು?"`
- **Optional Provider Hook (`reminders-provider.js`)**: Exposes `sendReminder({ phone, message })`, defaulting to `{ mode: 'manual' }` with `"Auto-send key not set. Using one-tap sending."` and a commented WhatsApp Business Cloud API example if you later plug in a server/API key.

## Daily Summary CSV Offline Backup

- **One-Tap Export (`Daily CSV` / `दैनिक CSV`)**: Tap the **Daily CSV** button in the Customer Ledger header (or say `"CSV download karo"` / `"Download daily summary"`) to generate and download `awaaz-khata-daily-summary-YYYY-MM-DD.csv` completely offline.
- **Spreadsheet-Ready UTF-8 BOM**: Exports three structured sections — **Daily Summary** (date-wise transaction counts, credit given, payments received, net change, and current total udhaar due), **All Transactions** (timestamps, customer, phone, type, amount, itemized breakdown, notes), and **Customer Balances** — with UTF-8 BOM encoding so Hindi, Marathi, and Kannada text renders cleanly in Excel and Google Sheets.
- **Last Backup Timestamp**: Displays the last downloaded backup time in the ledger footer.

## Monthly Financial Overview (Last 30 Days)

- **30-Day Financial KPIs (`monthly-overview.js`)**: Aggregates all customer credit entries and payments received across the last 30 calendar days into three summary cards — **Credit Given**, **Payments Received**, and **Net Profit / Cash Flow Trend** (`Payments − Credit`).
- **Offline D3 Bar Charts (`d3.min.js`)**: Renders two responsive D3 v7 SVG bar charts right on the main dashboard without requiring an internet connection:
  1. **Credit Given vs Payments Received**: Daily grouped bars comparing credit extended (saffron) against payments collected (green).
  2. **Net Profit / Cash Flow Trend**: Diverging daily bar chart centered on the zero baseline so positive collection days appear above zero in green and net credit days appear below zero in saffron.
- **Interactive Day Inspection & Voice Query**: Hover, tap, or focus any day bar to inspect that date's exact credit, payments, net flow, and transaction count, or ask by voice: `"Monthly overview"` / `"Mahine ka hisab batao"` / `"मासिक हिसाब बताओ"` / `"ತಿಂಗಳ ಲೆಕ್ಕ ಎಷ್ಟು?"`.

## Customer Profile Photos (Camera Integration)

- **Live Camera Capture (`camera-photo.js`)**: Open any customer's detail page and tap **Take Photo** (or the customer avatar badge) to launch the live camera viewfinder with front/rear camera switching (`Flip`), centered face framing guide, and one-tap capture.
- **Offline `localStorage` Persistence**: Captured photos are center-cropped and compressed to `240×240` JPEG data URLs before saving directly in `localStorage`, plus a **Upload Photo** fallback if camera hardware or permission is unavailable.
- **Visual Recognition Everywhere**: Saved customer photos appear in the main Customer Ledger rows, on transaction confirmation sheets, and in the guided WhatsApp Reminder view.

## Daily Collection Target & Progress Ring

- **Home Screen Progress Ring (`daily-target.js`)**: Tracks today's cash/payment recoveries against your daily collection goal with an animated SVG progress ring directly on the Home screen (`₹Collected / ₹Target`, percentage, and remaining or goal-reached surplus).
- **Quick Presets & Custom Goal**: Tap **Set Target** on the Daily Goal card to pick quick presets (`₹500`, `₹1,000`, `₹2,000`, `₹5,000`) or enter any custom daily target persisted in `localStorage`.
- **Voice Control**: Set or check your goal hands-free in any supported language (`"Set daily target 2000"`, `"Aaj ka target 1500 rakho"`, `"Daily target kitna hai?"`).

## Quick Start (Docker)

1. Start the app with Docker Compose:

```bash
docker compose up
```

2. Open **http://localhost:3000** in Google Chrome.

> **No `.env` file or API keys are required.** `.env.example` contains placeholders only.

## Run Tests & Checks

```bash
node tests.js
node --check parser.js
node --check reminders-provider.js
node --check backup-csv.js
node --check monthly-overview.js
node --check camera-photo.js
node --check daily-target.js
node --check app.js
node --check tests.js
```

## Native-Speaker Review Note (Word Lists)

The rule-based parser in `parser.js` and `I18N` strings in `app.js` include multilingual word lists that a native speaker should review for regional dialect variations and speech-to-text phrasing:

- **Marathi (`mr`)**: Number words (`शंभर`, `पन्नास`, `दोनशे`–`नऊशे`, `दीड`, `अडीच`, `सव्वा`), credit/payment/query verbs (`घेतले`/`घेतली`, `परत दिले`, `जमा केले`, `शिल्लक`, `काय काय विकले`), particles/honorifics (`यांनी`, `चे`/`ची`/`च्या`), and item synonyms (`तांदूळ`, `साखर`, `मीठ`, `तूप`).
- **Kannada (`kn`)**: Number words (`ನೂರು`, `ಇನ್ನೂರು`–`ಒಂಬೈನೂರು`, `ಸಾವಿರ`, `ಒಂದೂವರೆ`, `ಎರಡೂವರೆ`), credit/payment/query verbs (`ಸಾಲ ತೆಗೆದುಕೊಂಡರು`/`ತಗೊಂಡರು`, `ಹಿಂದಿರುಗಿಸಿದರು`, `ಕೊಟ್ಟರು`, `ಬಾಕಿ`, `ಏನೇನು ಮಾರಾಟವಾಯಿತು`), particles/honorifics (`ಅವರು`, `ಅವರ`), and item synonyms (`ಅಕ್ಕಿ`, `ಸಕ್ಕರೆ`, `ಉಪ್ಪು`, `ಎಣ್ಣೆ`, `ತುಪ್ಪ`).
- **Hindi (`hi`) & Hinglish**: Regional number variants (`dedh`, `dhai`, `saadhe`, `paune`), phonetic spelling variants, and kirana item aliases.
## Environment variables
No API keys or secrets are needed. The app runs fully in the browser.
Optional settings (see .env.example):
- APP_PORT (default 3000)
- APP_NAME (default "Awaaz Khata")
The app starts without a .env file.


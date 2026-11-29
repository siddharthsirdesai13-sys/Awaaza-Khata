import assert from 'assert';
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const parserCode = fs.readFileSync(path.join(__dirname, 'parser.js'), 'utf8');
const sandbox = { module: { exports: {} }, exports: {}, globalThis: {} };
sandbox.globalThis = sandbox;
vm.runInNewContext(parserCode, sandbox);
const AwaazParser = sandbox.AwaazParser || sandbox.module.exports;

const existingCustomers = [
  { name: 'Sharma' },
  { name: 'Meena' },
  { name: 'Ramesh' },
  { name: 'Vikram' },
  { name: 'Sunita' }
];

const testCases = [
  // ===== HINDI / HINGLISH (11 cases) =====
  {
    name: '[HI 01] Hinglish multi-item credit with units and rupaye',
    input: 'Sharma ji ne 2 kilo chawal 100 rupaye aur 1 packet namak 20 rupaye ka udhaar liya',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.amount, 120);
      assert.deepStrictEqual(res.items, [
        { name: 'Chawal', qty: 2, unit: 'kg', price: 100 },
        { name: 'Namak', qty: 1, unit: 'packet', price: 20 }
      ]);
    }
  },
  {
    name: '[HI 02] Hinglish total-only credit',
    input: 'Sharma ji ne 350 ka udhaar liya',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.amount, 350);
      assert.deepStrictEqual(res.items, []);
    }
  },
  {
    name: '[HI 03] Hinglish payment received',
    input: 'Meena ne 200 wapas diye',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Meena');
      assert.strictEqual(res.amount, 200);
    }
  },
  {
    name: '[HI 04] Hindi number words (do sau pachas, 2 hazaar)',
    input: 'Ramesh ne do sau pachas ka udhaar liya',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Ramesh');
      assert.strictEqual(res.amount, 250);
    }
  },
  {
    name: '[HI 05] Hindi fraction dedh sau payment',
    input: 'Vikram ne dedh sau jama kiye',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Vikram');
      assert.strictEqual(res.amount, 150);
    }
  },
  {
    name: '[HI 06] Devanagari multi-item credit with native words',
    input: 'शर्मा जी ने दो किलो चावल सौ रुपये और एक पैकेट नमक बीस रुपये का उधार लिया',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.amount, 120);
      assert.strictEqual(res.items.length, 2);
    }
  },
  {
    name: '[HI 07] Devanagari native digits total-only credit',
    input: 'शर्मा जी ने ३५० का उधार लिया',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.amount, 350);
    }
  },
  {
    name: '[HI 08] Hindi total query',
    input: 'Aaj kitna udhaar baaki hai?',
    check(res) {
      assert.strictEqual(res.type, 'query_total');
    }
  },
  {
    name: '[HI 09] Hindi customer balance query',
    input: 'Sharma ji ka kitna baaki hai?',
    check(res) {
      assert.strictEqual(res.type, 'query_customer');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[HI 10] Hindi customer items query',
    input: 'Sharma ji ne kya kya liya?',
    check(res) {
      assert.strictEqual(res.type, 'query_items');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[HI 11] Hindi today items query',
    input: 'Aaj kya kya bika?',
    check(res) {
      assert.strictEqual(res.type, 'query_today_items');
    }
  },

  // ===== ENGLISH (10 cases) =====
  {
    name: '[EN 01] English multi-item credit',
    input: 'Vikram took 2 kg rice 120 and 1 litre oil 160 credit',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Vikram');
      assert.strictEqual(res.amount, 280);
      assert.deepStrictEqual(res.items, [
        { name: 'Chawal', qty: 2, unit: 'kg', price: 120 },
        { name: 'Tel', qty: 1, unit: 'L', price: 160 }
      ]);
    }
  },
  {
    name: '[EN 02] English total-only credit',
    input: 'Ramesh took 500 credit',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Ramesh');
      assert.strictEqual(res.amount, 500);
      assert.deepStrictEqual(res.items, []);
    }
  },
  {
    name: '[EN 03] English payment received',
    input: 'Received 450 from Meena',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Meena');
      assert.strictEqual(res.amount, 450);
    }
  },
  {
    name: '[EN 04] English number words (two thousand five hundred)',
    input: 'Sunita paid two thousand five hundred',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Sunita');
      assert.strictEqual(res.amount, 2500);
    }
  },
  {
    name: '[EN 05] English duplicate items merge quantities',
    input: 'Meena took 1 kg sugar 45 and 2 kg sugar 90 credit',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Meena');
      assert.strictEqual(res.amount, 135);
      assert.deepStrictEqual(res.items, [
        { name: 'Cheeni', qty: 3, unit: 'kg', price: 135 }
      ]);
    }
  },
  {
    name: '[EN 06] English partial missing price marks null',
    input: 'Sharma took 2 kg rice 100 and 1 packet salt credit',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.items.length, 2);
      assert.strictEqual(res.items[1].name, 'Namak');
      assert.strictEqual(res.items[1].price, null);
    }
  },
  {
    name: '[EN 07] English total query',
    input: 'How much total due?',
    check(res) {
      assert.strictEqual(res.type, 'query_total');
    }
  },
  {
    name: '[EN 08] English customer balance query',
    input: 'Sharma balance due',
    check(res) {
      assert.strictEqual(res.type, 'query_customer');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[EN 09] English customer items query',
    input: 'What did Sharma buy?',
    check(res) {
      assert.strictEqual(res.type, 'query_items');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[EN 10] English today items query',
    input: 'What items sold today?',
    check(res) {
      assert.strictEqual(res.type, 'query_today_items');
    }
  },

  // ===== MARATHI (10 cases) =====
  {
    name: '[MR 01] Marathi total-only credit with Devanagari digits',
    input: 'शर्मा यांनी ३५० रुपयांची उधारी घेतली',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.amount, 350);
      assert.deepStrictEqual(res.items, []);
    }
  },
  {
    name: '[MR 02] Marathi multi-item credit with आणि',
    input: 'मीना यांनी 2 किलो तांदूळ 100 आणि 1 लिटर तेल 150 उधारी घेतली',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Meena');
      assert.strictEqual(res.amount, 250);
      assert.deepStrictEqual(res.items, [
        { name: 'Chawal', qty: 2, unit: 'kg', price: 100 },
        { name: 'Tel', qty: 1, unit: 'L', price: 150 }
      ]);
    }
  },
  {
    name: '[MR 03] Marathi payment परत दिले',
    input: 'रमेश यांनी २०० रुपये परत दिले',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Ramesh');
      assert.strictEqual(res.amount, 200);
    }
  },
  {
    name: '[MR 04] Marathi payment जमा केले',
    input: 'सुनीता यांनी ५०० जमा केले',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Sunita');
      assert.strictEqual(res.amount, 500);
    }
  },
  {
    name: '[MR 05] Marathi number words शंभर पन्नास (150)',
    input: 'विक्रम यांनी शंभर पन्नास रुपयांची उधारी घेतली',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Vikram');
      assert.strictEqual(res.amount, 150);
    }
  },
  {
    name: '[MR 06] Marathi thousands & hundreds दोन हजार पाचशे (2500)',
    input: 'पाटील यांनी दोन हजार पाचशे रुपये जमा केले',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'पाटील');
      assert.strictEqual(res.amount, 2500);
    }
  },
  {
    name: '[MR 07] Marathi total query',
    input: 'आज किती उधारी बाकी आहे?',
    check(res) {
      assert.strictEqual(res.type, 'query_total');
    }
  },
  {
    name: '[MR 08] Marathi customer balance query',
    input: 'शर्मा यांची किती बाकी शिल्लक आहे?',
    check(res) {
      assert.strictEqual(res.type, 'query_customer');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[MR 09] Marathi customer items query',
    input: 'शर्मा यांनी काय काय घेतले?',
    check(res) {
      assert.strictEqual(res.type, 'query_items');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[MR 10] Marathi today items query',
    input: 'आज काय काय विकले?',
    check(res) {
      assert.strictEqual(res.type, 'query_today_items');
    }
  },

  // ===== KANNADA (10 cases) =====
  {
    name: '[KN 01] Kannada total-only credit',
    input: 'ಶರ್ಮಾ ಅವರು 350 ರೂಪಾಯಿ ಸಾಲ ತೆಗೆದುಕೊಂಡರು',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.amount, 350);
      assert.deepStrictEqual(res.items, []);
    }
  },
  {
    name: '[KN 02] Kannada native digits credit (೨೫೦)',
    input: 'ರಮೇಶ್ ಅವರು ೨೫೦ ರೂಪಾಯಿ ಸಾಲ ತೆಗೆದುಕೊಂಡರು',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Ramesh');
      assert.strictEqual(res.amount, 250);
    }
  },
  {
    name: '[KN 03] Kannada multi-item credit with ಮತ್ತು',
    input: 'ಮೀನಾ ಅವರು 2 ಕೆಜಿ ಅಕ್ಕಿ 100 ಮತ್ತು 1 ಪ್ಯಾಕೆಟ್ ಉಪ್ಪು 20 ಸಾಲ ತೆಗೆದುಕೊಂಡರು',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Meena');
      assert.strictEqual(res.amount, 120);
      assert.deepStrictEqual(res.items, [
        { name: 'Chawal', qty: 2, unit: 'kg', price: 100 },
        { name: 'Namak', qty: 1, unit: 'packet', price: 20 }
      ]);
    }
  },
  {
    name: '[KN 04] Kannada payment ಹಿಂದಿರುಗಿಸಿದರು',
    input: 'ಮೀನಾ ಅವರು 200 ರೂಪಾಯಿ ಹಿಂದಿರುಗಿಸಿದರು',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Meena');
      assert.strictEqual(res.amount, 200);
    }
  },
  {
    name: '[KN 05] Kannada payment ಕೊಟ್ಟರು / ಜಮಾ',
    input: 'ವಿಕ್ರಮ್ ಅವರು 300 ರೂಪಾಯಿ ಜಮಾ ಕೊಟ್ಟರು',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'Vikram');
      assert.strictEqual(res.amount, 300);
    }
  },
  {
    name: '[KN 06] Kannada number words ನೂರು ಐವತ್ತು (150)',
    input: 'ಸುನೀತಾ ಅವರು ನೂರು ಐವತ್ತು ರೂಪಾಯಿ ಸಾಲ ತೆಗೆದುಕೊಂಡರು',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Sunita');
      assert.strictEqual(res.amount, 150);
    }
  },
  {
    name: '[KN 07] Kannada thousands ಎರಡು ಸಾವಿರ (2000)',
    input: 'ಗಣೇಶ್ ಅವರು ಎರಡು ಸಾವಿರ ರೂಪಾಯಿ ಕೊಟ್ಟರು',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.name, 'ಗಣೇಶ್');
      assert.strictEqual(res.amount, 2000);
    }
  },
  {
    name: '[KN 08] Kannada total query',
    input: 'ಇಂದು ಎಷ್ಟು ಬಾಕಿ ಇದೆ?',
    check(res) {
      assert.strictEqual(res.type, 'query_total');
    }
  },
  {
    name: '[KN 09] Kannada customer balance query',
    input: 'ಶರ್ಮಾ ಅವರ ಬಾಕಿ ಎಷ್ಟು ಇದೆ?',
    check(res) {
      assert.strictEqual(res.type, 'query_customer');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[KN 10] Kannada customer items & today items queries',
    input: 'ಶರ್ಮಾ ಅವರು ಏನೇನು ತೆಗೆದುಕೊಂಡರು?',
    check(res) {
      assert.strictEqual(res.type, 'query_items');
      assert.strictEqual(res.name, 'Sharma');
    }
  },

  // ===== EDGE CASES & MIXED LANGUAGE (5 cases) =====
  {
    name: '[EDGE 01] Mixed Hinglish + English + Kannada query',
    input: 'ಇಂದು ಏನೇನು ಮಾರಾಟವಾಯಿತು?',
    check(res) {
      assert.strictEqual(res.type, 'query_today_items');
    }
  },
  {
    name: '[EDGE 02] Mixed-language credit (English customer + Marathi/Hindi items)',
    input: 'Ramesh ne 2 kg तांदूळ 100 and 1 litre tel 150 liya',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.name, 'Ramesh');
      assert.strictEqual(res.amount, 250);
      assert.deepStrictEqual(res.items, [
        { name: 'Chawal', qty: 2, unit: 'kg', price: 100 },
        { name: 'Tel', qty: 1, unit: 'L', price: 150 }
      ]);
    }
  },
  {
    name: '[EDGE 03] Payment wins when credit and payment both appear',
    input: 'udhaar ke 200 wapas diye',
    check(res) {
      assert.strictEqual(res.type, 'payment');
      assert.strictEqual(res.amount, 200);
    }
  },
  {
    name: '[EDGE 04] Duplicate items merge in Hindi',
    input: 'Sunita ne 2 kilo chawal 100 aur 1 kilo chawal 50 ka udhaar liya',
    check(res) {
      assert.strictEqual(res.type, 'credit');
      assert.strictEqual(res.amount, 150);
      assert.deepStrictEqual(res.items, [
        { name: 'Chawal', qty: 3, unit: 'kg', price: 150 }
      ]);
    }
  },
  {
    name: '[EDGE 05] Nonsense input returns unknown without crashing',
    input: 'hello nice weather today in bengaluru',
    check(res) {
      assert.strictEqual(res.type, 'unknown');
      assert.strictEqual(res.amount, null);
    }
  }
];

const providerCode = fs.readFileSync(path.join(__dirname, 'reminders-provider.js'), 'utf8');
const providerSandbox = { module: { exports: {} }, exports: {}, globalThis: {} };
providerSandbox.globalThis = providerSandbox;
vm.runInNewContext(providerCode, providerSandbox);
const RemindersProvider = providerSandbox.RemindersProvider || providerSandbox.module.exports;

const csvCode = fs.readFileSync(path.join(__dirname, 'backup-csv.js'), 'utf8');
const csvSandbox = { module: { exports: {} }, exports: {}, globalThis: {} };
csvSandbox.globalThis = csvSandbox;
vm.runInNewContext(csvCode, csvSandbox);
const AwaazBackupCSV = csvSandbox.AwaazBackupCSV || csvSandbox.module.exports;

const monthlyCode = fs.readFileSync(path.join(__dirname, 'monthly-overview.js'), 'utf8');
const monthlySandbox = { module: { exports: {} }, exports: {}, globalThis: {} };
monthlySandbox.globalThis = monthlySandbox;
vm.runInNewContext(monthlyCode, monthlySandbox);
const AwaazMonthlyOverview = monthlySandbox.AwaazMonthlyOverview || monthlySandbox.module.exports;

const cameraCode = fs.readFileSync(path.join(__dirname, 'camera-photo.js'), 'utf8');
const cameraSandbox = { module: { exports: {} }, exports: {}, globalThis: {} };
cameraSandbox.globalThis = cameraSandbox;
vm.runInNewContext(cameraCode, cameraSandbox);
const AwaazCameraPhoto = cameraSandbox.AwaazCameraPhoto || cameraSandbox.module.exports;

const targetCode = fs.readFileSync(path.join(__dirname, 'daily-target.js'), 'utf8');
const targetSandbox = { module: { exports: {} }, exports: {}, globalThis: {} };
targetSandbox.globalThis = targetSandbox;
vm.runInNewContext(targetCode, targetSandbox);
const AwaazDailyTarget = targetSandbox.AwaazDailyTarget || targetSandbox.module.exports;

const extraParserTestCases = [
  // ===== PHONE & REMINDER VOICE COMMANDS =====
  {
    name: '[PHONE 01] Hinglish set_phone with 10 digits',
    input: 'Sharma ji ka number 9876543210',
    check(res) {
      assert.strictEqual(res.type, 'set_phone');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.phone, '9876543210');
    }
  },
  {
    name: '[PHONE 02] Hindi Devanagari spoken digit words',
    input: 'शर्मा जी का नंबर नौ आठ सात छह पाँच चार तीन दो एक शून्य',
    check(res) {
      assert.strictEqual(res.type, 'set_phone');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.phone, '9876543210');
    }
  },
  {
    name: '[PHONE 03] English spoken digits with double',
    input: "Sharma's phone number nine eight double seven six five four three two one",
    check(res) {
      assert.strictEqual(res.type, 'set_phone');
      assert.strictEqual(res.name, 'Sharma');
      assert.strictEqual(res.phone, '9877654321');
    }
  },
  {
    name: '[PHONE 04] Marathi spoken digit words',
    input: 'मीना यांचा नंबर नऊ आठ सात सहा पाच चार तीन दोन एक शून्य',
    check(res) {
      assert.strictEqual(res.type, 'set_phone');
      assert.strictEqual(res.name, 'Meena');
      assert.strictEqual(res.phone, '9876543210');
    }
  },
  {
    name: '[PHONE 05] Kannada spoken digit words',
    input: 'ರಮೇಶ್ ಅವರ ನಂಬರ್ ಒಂಬತ್ತು ಎಂಟು ಏಳು ಆರು ಐದು ನಾಲ್ಕು ಮೂರು ಎರಡು ಒಂದು ಸೊನ್ನೆ',
    check(res) {
      assert.strictEqual(res.type, 'set_phone');
      assert.strictEqual(res.name, 'Ramesh');
      assert.strictEqual(res.phone, '9876543210');
    }
  },
  {
    name: '[REM 01] Hindi reminder_all command',
    input: 'Sabko reminder bhejo',
    check(res) {
      assert.strictEqual(res.type, 'reminder_all');
    }
  },
  {
    name: '[REM 02] English reminder_all command',
    input: 'Send reminder to all',
    check(res) {
      assert.strictEqual(res.type, 'reminder_all');
    }
  },
  {
    name: '[REM 03] Marathi reminder_all command',
    input: 'सगळ्यांना रिमाइंडर पाठवा',
    check(res) {
      assert.strictEqual(res.type, 'reminder_all');
    }
  },
  {
    name: '[REM 04] Kannada reminder_all command',
    input: 'ಎಲ್ಲರಿಗೂ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಿ',
    check(res) {
      assert.strictEqual(res.type, 'reminder_all');
    }
  },
  {
    name: '[REM 05] Hinglish reminder_customer command',
    input: 'Sharma ji ko reminder bhejo',
    check(res) {
      assert.strictEqual(res.type, 'reminder_customer');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[REM 06] English reminder_customer command',
    input: 'Send reminder to Sharma',
    check(res) {
      assert.strictEqual(res.type, 'reminder_customer');
      assert.strictEqual(res.name, 'Sharma');
    }
  },
  {
    name: '[REM 07] Hindi reminder_count query',
    input: 'Aaj kitno ko reminder bhejna hai?',
    check(res) {
      assert.strictEqual(res.type, 'reminder_count');
    }
  },
  {
    name: '[REM 08] English reminder_count query',
    input: 'How many reminders today?',
    check(res) {
      assert.strictEqual(res.type, 'reminder_count');
    }
  },
  {
    name: '[REM 09] Marathi reminder_count query',
    input: 'आज किती जणांना रिमाइंडर पाठवायचा आहे?',
    check(res) {
      assert.strictEqual(res.type, 'reminder_count');
    }
  },
  {
    name: '[REM 10] Kannada reminder_count query',
    input: 'ಇಂದು ಎಷ್ಟು ಜನರಿಗೆ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಬೇಕು?',
    check(res) {
      assert.strictEqual(res.type, 'reminder_count');
    }
  },
  {
    name: '[CSV 01] Hinglish export_csv voice command',
    input: 'CSV download karo',
    check(res) {
      assert.strictEqual(res.type, 'export_csv');
    }
  },
  {
    name: '[CSV 02] English download daily summary command',
    input: 'Download daily summary',
    check(res) {
      assert.strictEqual(res.type, 'export_csv');
    }
  },
  {
    name: '[CSV 03] Marathi backup command',
    input: 'बॅकअप डाउनलोड करा',
    check(res) {
      assert.strictEqual(res.type, 'export_csv');
    }
  },
  {
    name: '[CSV 04] Kannada daily summary download command',
    input: 'ದೈನಂದಿನ ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    check(res) {
      assert.strictEqual(res.type, 'export_csv');
    }
  },
  {
    name: '[MONTH-Q 01] English monthly overview query',
    input: 'Show monthly overview',
    check(res) {
      assert.strictEqual(res.type, 'query_monthly');
    }
  },
  {
    name: '[MONTH-Q 02] Hinglish mahine ka hisab query',
    input: 'Mahine ka hisab batao',
    check(res) {
      assert.strictEqual(res.type, 'query_monthly');
    }
  },
  {
    name: '[MONTH-Q 03] Hindi/Marathi Devanagari monthly query',
    input: 'मासिक हिसाब बताओ',
    check(res) {
      assert.strictEqual(res.type, 'query_monthly');
    }
  },
  {
    name: '[MONTH-Q 04] Kannada monthly overview query',
    input: 'ತಿಂಗಳ ಲೆಕ್ಕ ಎಷ್ಟು?',
    check(res) {
      assert.strictEqual(res.type, 'query_monthly');
    }
  },
  {
    name: '[TARGET-Q 01] English set_daily_target command',
    input: 'Set daily target 2000',
    check(res) {
      assert.strictEqual(res.type, 'set_daily_target');
      assert.strictEqual(res.amount, 2000);
    }
  },
  {
    name: '[TARGET-Q 02] Hinglish set_daily_target command',
    input: 'Aaj ka target 1500 rakho',
    check(res) {
      assert.strictEqual(res.type, 'set_daily_target');
      assert.strictEqual(res.amount, 1500);
    }
  },
  {
    name: '[TARGET-Q 03] Hinglish query_daily_target command',
    input: 'Daily target kitna hai?',
    check(res) {
      assert.strictEqual(res.type, 'query_daily_target');
    }
  }
];

const providerTests = [
  {
    name: '[PROV 01] validateIndianPhone handles 10-digit, +91, 91, 0 prefix and invalid inputs',
    run() {
      const p1 = JSON.parse(JSON.stringify(RemindersProvider.validateIndianPhone('9876543210')));
      assert.strictEqual(p1.valid, true);
      assert.strictEqual(p1.normalized, '9876543210');
      assert.strictEqual(p1.e164, '+919876543210');
      assert.strictEqual(p1.waPhone, '919876543210');

      const p2 = JSON.parse(JSON.stringify(RemindersProvider.validateIndianPhone('+91 98765-43210')));
      assert.strictEqual(p2.valid, true);
      assert.strictEqual(p2.normalized, '9876543210');

      const p3 = JSON.parse(JSON.stringify(RemindersProvider.validateIndianPhone('919876543210')));
      assert.strictEqual(p3.valid, true);
      assert.strictEqual(p3.normalized, '9876543210');

      const p4 = JSON.parse(JSON.stringify(RemindersProvider.validateIndianPhone('09876543210')));
      assert.strictEqual(p4.valid, true);
      assert.strictEqual(p4.normalized, '9876543210');

      const badPrefix = JSON.parse(JSON.stringify(RemindersProvider.validateIndianPhone('5876543210')));
      assert.strictEqual(badPrefix.valid, false);

      const badLen = JSON.parse(JSON.stringify(RemindersProvider.validateIndianPhone('98765')));
      assert.strictEqual(badLen.valid, false);
    }
  },
  {
    name: '[PROV 02] isQuietHours checks 9am-8pm and quietHoursEnabled flag',
    run() {
      const early = new Date(2026, 0, 1, 8, 30, 0);
      const midday = new Date(2026, 0, 1, 10, 0, 0);
      const late = new Date(2026, 0, 1, 20, 0, 0);

      assert.strictEqual(RemindersProvider.isQuietHours(early, { quietHoursEnabled: true }), true);
      assert.strictEqual(RemindersProvider.isQuietHours(midday, { quietHoursEnabled: true }), false);
      assert.strictEqual(RemindersProvider.isQuietHours(late, { quietHoursEnabled: true }), true);
      assert.strictEqual(RemindersProvider.isQuietHours(early, { quietHoursEnabled: false }), false);
    }
  },
  {
    name: '[PROV 03] computeReminderQueue filters minDue, optOut, snooze, repeatDays, zero balance, autoEnabled',
    run() {
      const now = 1_700_000_000_000;
      const DAY = RemindersProvider.DAY_MS;
      const customers = [
        { name: 'DueNever', phone: '9876543210', entries: [{ t: 'c', a: 400, d: now - 10 * DAY }] },
        { name: 'DueOld', phone: '9876543211', lastRemindedAt: now - 8 * DAY, entries: [{ t: 'c', a: 250, d: now - 12 * DAY }] },
        { name: 'BelowMin', phone: '9876543212', entries: [{ t: 'c', a: 40, d: now - 10 * DAY }] },
        { name: 'OptedOut', phone: '9876543213', optOut: true, entries: [{ t: 'c', a: 500, d: now - 10 * DAY }] },
        { name: 'Snoozed', phone: '9876543214', snoozeUntil: now + 2 * DAY, entries: [{ t: 'c', a: 500, d: now - 10 * DAY }] },
        { name: 'RecentRem', phone: '9876543215', lastRemindedAt: now - 2 * DAY, entries: [{ t: 'c', a: 500, d: now - 10 * DAY }] },
        { name: 'Cleared', phone: '9876543216', entries: [{ t: 'c', a: 300, d: now - 10 * DAY }, { t: 'p', a: 300, d: now - 1 * DAY }] }
      ];

      const res = JSON.parse(JSON.stringify(
        RemindersProvider.computeReminderQueue(customers, { autoEnabled: true, repeatDays: 7, minDue: 50 }, now)
      ));
      assert.strictEqual(res.count, 2);
      assert.strictEqual(res.totalDue, 650);
      assert.deepStrictEqual(res.items.map(i => i.customer.name), ['DueNever', 'DueOld']);

      const offRes = JSON.parse(JSON.stringify(
        RemindersProvider.computeReminderQueue(customers, { autoEnabled: false, repeatDays: 7, minDue: 50 }, now)
      ));
      assert.strictEqual(offRes.count, 0);
      assert.strictEqual(offRes.totalDue, 0);
    }
  },
  {
    name: '[PROV 04] computeRecoveredThisWeek counts payments in last 7 days after earliest reminder',
    run() {
      const now = 1_700_000_000_000;
      const DAY = RemindersProvider.DAY_MS;
      const customers = [
        {
          name: 'Meena',
          lastRemindedAt: now - 5 * DAY,
          reminders: [{ id: 'r1', d: now - 5 * DAY, amountDue: 800 }],
          entries: [
            { t: 'c', a: 800, d: now - 12 * DAY },
            { t: 'p', a: 300, d: now - 2 * DAY }, // counts
            { t: 'p', a: 100, d: now - 6 * DAY }  // before earliest reminder, ignored
          ]
        },
        {
          name: 'OldPay',
          lastRemindedAt: now - 15 * DAY,
          reminders: [{ id: 'r2', d: now - 15 * DAY, amountDue: 500 }],
          entries: [
            { t: 'p', a: 500, d: now - 9 * DAY } // older than 7 days, ignored
          ]
        },
        {
          name: 'NoReminder',
          entries: [
            { t: 'p', a: 200, d: now - 1 * DAY } // never reminded, ignored
          ]
        }
      ];

      const recovered = RemindersProvider.computeRecoveredThisWeek(customers, now);
      assert.strictEqual(recovered, 300);
    }
  },
  {
    name: '[PROV 05] buildReminderMessage includes items and escalates on 3rd+ reminder',
    run() {
      const custFirst = {
        name: 'Sharma',
        remindCount: 0,
        entries: [{ t: 'c', a: 120, d: 1000, items: [{ name: 'Chawal', qty: 2, unit: 'kg', price: 100 }] }]
      };
      const custThird = {
        name: 'Sharma',
        remindCount: 2,
        entries: [{ t: 'c', a: 120, d: 1000, items: [{ name: 'Chawal', qty: 2, unit: 'kg', price: 100 }] }]
      };

      const msg1 = RemindersProvider.buildReminderMessage(custFirst, 120, 'en');
      assert.ok(msg1.includes('Sharma'));
      assert.ok(msg1.includes('120'));
      assert.ok(msg1.includes('2 kg Chawal'));
      assert.ok(!msg1.includes('3rd reminder'));

      const msg3 = RemindersProvider.buildReminderMessage(custThird, 120, 'en');
      assert.ok(msg3.includes('3rd reminder'));
      assert.ok(msg3.includes('2 kg Chawal'));
    }
  },
  {
    name: '[PROV 06] sendReminder defaults to manual mode with notice',
    run() {
      const out = JSON.parse(JSON.stringify(RemindersProvider.sendReminder({ phone: '9876543210', message: 'Hi' })));
      assert.strictEqual(out.mode, 'manual');
      assert.strictEqual(out.notice, 'Auto-send key not set. Using one-tap sending.');
    }
  },
  {
    name: '[CSV-MOD 01] csvEscape quotes commas, quotes, newlines and guards formula prefixes',
    run() {
      assert.strictEqual(AwaazBackupCSV.csvEscape('Sharma, Ji'), '"Sharma, Ji"');
      assert.strictEqual(AwaazBackupCSV.csvEscape('Say "Namaste"'), '"Say ""Namaste"""');
      assert.strictEqual(AwaazBackupCSV.csvEscape('=SUM(A1:A2)'), "'=SUM(A1:A2)");
      assert.strictEqual(AwaazBackupCSV.csvEscape(-120), '-120');
      assert.strictEqual(AwaazBackupCSV.csvEscape(null), '');
    }
  },
  {
    name: '[CSV-MOD 02] flattenTransactions & buildDailySummaries aggregate daily credit, payments, and net',
    run() {
      const day1Morning = new Date(2026, 10, 28, 10, 30, 0).getTime();
      const day1Evening = new Date(2026, 10, 28, 18, 15, 0).getTime();
      const day0 = new Date(2026, 10, 27, 14, 0, 0).getTime();
      const customers = [
        {
          id: 'c1',
          name: 'Sharma',
          phone: '9876543210',
          lastRemindedAt: day0,
          optOut: false,
          entries: [
            { id: 't1', t: 'credit', a: 120, d: day1Morning, items: [{ name: 'Chawal', qty: 2, unit: 'kg', price: 100 }, { name: 'Namak', qty: 1, unit: 'packet', price: 20 }], note: 'rice and salt' },
            { id: 't2', t: 'payment', a: 50, d: day1Evening, items: [], note: 'partial pay' }
          ]
        },
        {
          id: 'c2',
          name: 'Meena',
          phone: '',
          entries: [
            { id: 't3', t: 'credit', a: 300, d: day0, items: [], note: 'old credit' }
          ]
        }
      ];

      const txs = JSON.parse(JSON.stringify(AwaazBackupCSV.flattenTransactions(customers)));
      assert.strictEqual(txs.length, 3);
      assert.strictEqual(txs[0].entryId, 't2');
      assert.strictEqual(txs[1].itemsText, '2 kg Chawal (Rs 100); 1 packet Namak (Rs 20)');
      assert.strictEqual(txs[1].phone, '91 9876543210');

      const summary = JSON.parse(JSON.stringify(AwaazBackupCSV.buildDailySummaries(txs, customers)));
      assert.strictEqual(summary.days.length, 2);
      assert.strictEqual(summary.days[0].date, '2026-11-28');
      assert.strictEqual(summary.days[0].creditTotal, 120);
      assert.strictEqual(summary.days[0].paymentTotal, 50);
      assert.strictEqual(summary.days[0].netChange, 70);
      assert.strictEqual(summary.days[0].txCount, 2);
      assert.strictEqual(summary.totalCredit, 420);
      assert.strictEqual(summary.totalPayment, 50);
      assert.strictEqual(summary.currentTotalDue, 370);
    }
  },
  {
    name: '[CSV-MOD 03] buildDailySummaryCsv emits UTF-8 BOM, sections, filename, and Hindi text safely',
    run() {
      const now = new Date(2026, 10, 28, 21, 5, 0).getTime();
      const customers = [
        {
          id: 'c1',
          name: 'शर्मा',
          phone: '9876543210',
          entries: [
            { id: 'tx1', t: 'credit', a: 250, d: now, items: [{ name: 'Chawal', qty: 5, unit: 'kg', price: 250 }], note: 'शर्मा जी ने 5 किलो चावल लिया' }
          ]
        }
      ];

      const out = JSON.parse(JSON.stringify(AwaazBackupCSV.buildDailySummaryCsv(customers, now)));
      assert.strictEqual(out.filename, 'awaaz-khata-daily-summary-2026-11-28.csv');
      assert.ok(out.csv.startsWith('\uFEFF'));
      assert.ok(out.csv.includes('DAILY SUMMARY'));
      assert.ok(out.csv.includes('ALL TRANSACTIONS'));
      assert.ok(out.csv.includes('CUSTOMER BALANCES'));
      assert.ok(out.csv.includes('2026-11-28,1,1,250,0,250'));
      assert.ok(out.csv.includes('शर्मा'));
      assert.strictEqual(out.stats.txCount, 1);
      assert.strictEqual(out.stats.currentTotalDue, 250);
    }
  },
  {
    name: '[MONTH-MOD 01] aggregateLast30Days computes 30 buckets, excludes older entries, and calculates netProfitTrend',
    run() {
      const now = new Date(2026, 10, 28, 15, 0, 0).getTime();
      const DAY = AwaazMonthlyOverview.DAY_MS;
      const customers = [
        {
          id: 'c1',
          name: 'Sharma',
          entries: [
            { id: 'e1', t: 'c', a: 500, d: now }, // today
            { id: 'e2', t: 'p', a: 200, d: now }, // today: netFlow = -300
            { id: 'e3', t: 'p', a: 900, d: now - 10 * DAY }, // 10 days ago: netFlow = +900
            { id: 'e4', t: 'credit', a: 1000, d: now - 31 * DAY } // outside 30-day window
          ]
        },
        {
          id: 'c2',
          name: 'Meena',
          entries: [
            { id: 'e5', t: 'c', a: 300, d: now - 29 * DAY } // oldest included day (index 0)
          ]
        }
      ];

      const agg = JSON.parse(JSON.stringify(
        AwaazMonthlyOverview.aggregateLast30Days(customers, now, 'en-IN')
      ));
      assert.strictEqual(agg.days.length, 30);
      assert.strictEqual(agg.endDate, '2026-11-28');
      assert.strictEqual(agg.startDate, '2026-10-30');
      assert.strictEqual(agg.totalCredit, 800);
      assert.strictEqual(agg.totalPayment, 1100);
      assert.strictEqual(agg.netProfitTrend, 300);
      assert.strictEqual(agg.totalTxCount, 4);
      assert.strictEqual(agg.activeDays, 3);
      assert.strictEqual(agg.days[0].creditTotal, 300);
      assert.strictEqual(agg.days[0].netFlow, -300);
      assert.strictEqual(agg.days[19].paymentTotal, 900);
      assert.strictEqual(agg.days[19].netFlow, 900);
      assert.strictEqual(agg.days[29].creditTotal, 500);
      assert.strictEqual(agg.days[29].paymentTotal, 200);
      assert.strictEqual(agg.days[29].netFlow, -300);
    }
  },
  {
    name: '[MONTH-MOD 02] formatRupeeShort formats zero, thousands, negatives, and lakhs',
    run() {
      assert.strictEqual(AwaazMonthlyOverview.formatRupeeShort(0), '₹0');
      assert.strictEqual(AwaazMonthlyOverview.formatRupeeShort(500), '₹500');
      assert.strictEqual(AwaazMonthlyOverview.formatRupeeShort(1500), '₹1.5k');
      assert.strictEqual(AwaazMonthlyOverview.formatRupeeShort(-2000), '-₹2k');
      assert.strictEqual(AwaazMonthlyOverview.formatRupeeShort(100000), '₹1L');
    }
  },
  {
    name: '[MONTH-MOD 03] offline d3.min.js bundle loads D3 v7 bar-chart scales and axes',
    run() {
      const d3Code = fs.readFileSync(path.join(__dirname, 'd3.min.js'), 'utf8');
      const d3Sandbox = { globalThis: {}, self: {} };
      d3Sandbox.globalThis = d3Sandbox;
      d3Sandbox.self = d3Sandbox;
      vm.runInNewContext(d3Code, d3Sandbox);
      const d3Lib = d3Sandbox.d3;
      assert.ok(d3Lib && typeof d3Lib.scaleBand === 'function');
      assert.strictEqual(typeof d3Lib.scaleLinear, 'function');
      assert.strictEqual(typeof d3Lib.axisLeft, 'function');
      assert.strictEqual(typeof d3Lib.axisBottom, 'function');
    }
  },
  {
    name: '[CAM-MOD 01] isValidPhotoDataUrl accepts compressed JPEG/PNG/WebP data URLs and rejects unsafe or oversized strings',
    run() {
      assert.strictEqual(AwaazCameraPhoto.isValidPhotoDataUrl('data:image/jpeg;base64,/9j/4AAQSkZJRg=='), true);
      assert.strictEqual(AwaazCameraPhoto.isValidPhotoDataUrl('data:image/png;base64,iVBORw0KGgo='), true);
      assert.strictEqual(AwaazCameraPhoto.isValidPhotoDataUrl('data:image/webp;base64,UklGRh4='), true);
      assert.strictEqual(AwaazCameraPhoto.isValidPhotoDataUrl('data:image/svg+xml;base64,PHN2Zz4='), false);
      assert.strictEqual(AwaazCameraPhoto.isValidPhotoDataUrl('javascript:alert(1)'), false);
      assert.strictEqual(AwaazCameraPhoto.isValidPhotoDataUrl('https://example.com/a.jpg'), false);
      const huge = 'data:image/jpeg;base64,' + 'A'.repeat(300000);
      assert.strictEqual(AwaazCameraPhoto.isValidPhotoDataUrl(huge), false);
    }
  },
  {
    name: '[CAM-MOD 02] computeSquareCrop centers landscape, portrait, and invalid dimensions cleanly',
    run() {
      assert.deepStrictEqual(
        JSON.parse(JSON.stringify(AwaazCameraPhoto.computeSquareCrop(640, 480))),
        { sx: 80, sy: 0, sSize: 480 }
      );
      assert.deepStrictEqual(
        JSON.parse(JSON.stringify(AwaazCameraPhoto.computeSquareCrop(480, 640))),
        { sx: 0, sy: 80, sSize: 480 }
      );
      assert.deepStrictEqual(
        JSON.parse(JSON.stringify(AwaazCameraPhoto.computeSquareCrop(0, 480))),
        { sx: 0, sy: 0, sSize: 0 }
      );
    }
  },
  {
    name: '[CAM-MOD 03] stopStream stops all media tracks safely',
    run() {
      let stopped = 0;
      const fakeStream = {
        getTracks() {
          return [{ stop() { stopped += 1; } }, { stop() { stopped += 1; } }];
        }
      };
      AwaazCameraPhoto.stopStream(fakeStream);
      assert.strictEqual(stopped, 2);
      AwaazCameraPhoto.stopStream(null);
    }
  },
  {
    name: '[TARGET-MOD 01] normalizeDailyTarget validates positive, zero, decimal, and invalid targets',
    run() {
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget(0), 0);
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget(1500), 1500);
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget('1250.556'), 1250.56);
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget(-50), null);
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget(NaN), null);
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget(''), null);
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget(null), null);
      assert.strictEqual(AwaazDailyTarget.normalizeDailyTarget(AwaazDailyTarget.MAX_DAILY_TARGET + 1), null);
    }
  },
  {
    name: '[TARGET-MOD 02] computeTodayCollectionProgress sums only today payments and tracks remaining and surplus',
    run() {
      const now = new Date(2026, 10, 28, 16, 0, 0).getTime();
      const todayMorning = new Date(2026, 10, 28, 9, 30, 0).getTime();
      const yesterday = new Date(2026, 10, 27, 19, 0, 0).getTime();
      const customers = [
        {
          name: 'Sharma',
          entries: [
            { t: 'p', a: 400, d: todayMorning },
            { t: 'c', a: 900, d: now },        // credit ignored
            { t: 'p', a: 1200, d: yesterday }  // yesterday payment ignored
          ]
        },
        {
          name: 'Meena',
          entries: [
            { t: 'payment', a: 350, d: now }
          ]
        }
      ];

      const below = JSON.parse(JSON.stringify(
        AwaazDailyTarget.computeTodayCollectionProgress(customers, 1000, now)
      ));
      assert.strictEqual(below.target, 1000);
      assert.strictEqual(below.todayCollected, 750);
      assert.strictEqual(below.todayPaymentCount, 2);
      assert.strictEqual(below.percent, 75);
      assert.strictEqual(below.remaining, 250);
      assert.strictEqual(below.surplus, 0);
      assert.strictEqual(below.goalReached, false);

      const above = JSON.parse(JSON.stringify(
        AwaazDailyTarget.computeTodayCollectionProgress(customers, 500, now)
      ));
      assert.strictEqual(above.percent, 150);
      assert.strictEqual(above.clampedRatio, 1);
      assert.strictEqual(above.remaining, 0);
      assert.strictEqual(above.surplus, 250);
      assert.strictEqual(above.goalReached, true);
    }
  },
  {
    name: '[TARGET-MOD 03] computeRingGeometry calculates circumference and clamped dashOffset',
    run() {
      const zero = JSON.parse(JSON.stringify(AwaazDailyTarget.computeRingGeometry(38, 0)));
      assert.strictEqual(zero.radius, 38);
      assert.strictEqual(zero.circumference, 238.76);
      assert.strictEqual(zero.dashOffset, 238.76);

      const half = JSON.parse(JSON.stringify(AwaazDailyTarget.computeRingGeometry(38, 0.5)));
      assert.strictEqual(half.dashOffset, 119.38);

      const full = JSON.parse(JSON.stringify(AwaazDailyTarget.computeRingGeometry(38, 1)));
      assert.strictEqual(full.dashOffset, 0);

      const over = JSON.parse(JSON.stringify(AwaazDailyTarget.computeRingGeometry(38, 1.45)));
      assert.strictEqual(over.dashOffset, 0);
    }
  }
];

const allParserTests = testCases.concat(extraParserTestCases);
const totalCount = allParserTests.length + providerTests.length;
let passed = 0;

for (const tc of allParserTests) {
  const actual = JSON.parse(JSON.stringify(AwaazParser.parse(tc.input, existingCustomers)));
  try {
    tc.check(actual);
    passed += 1;
    console.log(`PASS: ${tc.name}`);
  } catch (err) {
    console.error(`FAIL: ${tc.name}`);
    console.error('  Input: ', tc.input);
    console.error('  Actual:', JSON.stringify(actual));
    console.error('  Error: ', err.message);
    process.exitCode = 1;
  }
}

for (const pt of providerTests) {
  try {
    pt.run();
    passed += 1;
    console.log(`PASS: ${pt.name}`);
  } catch (err) {
    console.error(`FAIL: ${pt.name}`);
    console.error('  Error: ', err.message);
    process.exitCode = 1;
  }
}

console.log(`\n${passed}/${totalCount} tests passed.`);
if (passed !== totalCount) {
  process.exit(1);
}

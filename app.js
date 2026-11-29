(function () {
  'use strict';

  var STORAGE_KEY = 'awaaz_khata_ledger_v1';
  var LANG_KEY = 'awaaz_khata_lang_v1';
  var SETTINGS_KEY = 'awaaz_khata_settings_v1';
  var LAST_BACKUP_KEY = 'awaaz_khata_last_backup_v1';
  var DAILY_TARGET_KEY = 'awaaz_khata_daily_target_v1';

  // Single I18N object containing all UI labels, speech locales, voice readback, and WhatsApp copy
  var I18N = {
    hi: {
      locale: 'hi-IN',
      langPrefix: 'hi',
      nativeName: 'हिन्दी',
      brandTitle: 'आवाज़ खाता',
      totalDueLabel: 'कुल उधार बाकी',
      askTotalText: 'सुनें',
      topItemsTitle: 'आज के टॉप सामान',
      askTodayItemsText: 'बिक्री सुनें',
      noTopItemsToday: 'आज अभी कोई सामान उधार नहीं बिका',
      noVoiceNote: 'इस ब्राउज़र में हिन्दी आवाज़ उपलब्ध नहीं है — लिखकर और स्क्रीन पर सभी सुविधाएँ काम करेंगी।',
      customersDueMeta: function (dueCount, clearedCount) {
        return dueCount + ' ग्राहकों पर बाकी · ' + clearedCount + ' साफ़';
      },
      micIdleTitle: 'दबाकर बोलें',
      micIdleHint: 'उदाहरण: "शर्मा जी ने 2 किलो चावल 100 और 1 पैकेट नमक 20 का उधार लिया"',
      micListeningTitle: 'सुन रहा है… बोलिए',
      micListeningHint: 'रोकने के लिए फिर से दबाएं',
      micErrorTitle: 'माइक उपलब्ध नहीं है',
      micUnsupported: 'इस ब्राउज़र में वॉइस इनपुट सपोर्ट नहीं है। नीचे लिखकर दर्ज करें।',
      micDenied: 'माइक की अनुमति नहीं मिली। ब्राउज़र सेटिंग जांचें या नीचे लिखें।',
      micNoSpeech: 'कोई आवाज़ नहीं सुनाई दी। दोबारा बोलें या नीचे लिखें।',
      micFailed: 'माइक में समस्या आई। कृपया नीचे लिखकर दर्ज करें।',
      typingPlaceholder: 'बोल नहीं सकते? यहाँ लिखें…',
      typingSubmit: 'दर्ज करें',
      sampleCreditItems: 'शर्मा जी ने 2 किलो चावल 100 और 1 पैकेट नमक 20 का उधार लिया',
      samplePayment: 'मीना ने 200 वापस दिए',
      sampleQueryItems: 'आज क्या क्या बिका?',
      sampleCreditBtn: '+ चावल 100, नमक 20',
      samplePaymentBtn: '− मीना 200',
      sampleQueryBtn: '? आज क्या बिका',
      quickAddCreditTemplate: function (name) {
        return name + ' ने 1 किलो चावल 60 का उधार लिया';
      },
      quickAddPaymentTemplate: function (name) {
        return name + ' ने 100 वापस दिए';
      },
      todayWord: 'आज',
      ledgerHeading: 'ग्राहक खाता',
      searchPlaceholder: 'ग्राहक खोजें…',
      filterAll: 'सभी',
      filterDue: 'बाकी',
      filterCleared: 'साफ़',
      resetDemo: 'डेमो डेटा रीसेट करें',
      noCustomers: 'कोई ग्राहक नहीं मिला',
      entriesWord: 'एंट्री',
      entryWord: 'एंट्री',
      itemsCountLabel: function (n) {
        return n + ' सामान';
      },
      dueWord: 'बाकी',
      clearedWord: 'हिसाब साफ़',
      advanceWord: 'जमा शेष',
      whatsappShort: 'रिमाइंडर',
      whatsappDetail: 'WhatsApp रिमाइंडर',
      creditLabel: 'उधार दिया',
      paymentLabel: 'पैसे मिले',
      creditTypeShort: 'उधार',
      paymentTypeShort: 'जमा',
      newCustomerNote: 'नया ग्राहक खाते में जुड़ेगा',
      balancePreview: function (curr, next) {
        return 'अभी बाकी: ₹' + curr + ' → नया बाकी: ₹' + next;
      },
      confirmItemsHeading: 'सामान की सूची (बदलने के लिए टैप करें)',
      qtyFieldLabel: 'मात्रा',
      priceFieldLabel: '₹ कीमत',
      enterPriceHint: 'कीमत लिखें',
      mismatchNote: function (spoken, sum) {
        return 'बोला गया कुल ₹' + formatNum(spoken) + ', सामान के जोड़ ₹' + formatNum(sum) + ' से अलग है — ₹' + formatNum(sum) + ' लिया गया।';
      },
      missingNameLabel: 'ग्राहक का नाम लिखें या चुनें',
      needCustomerName: 'कृपया ग्राहक का नाम दर्ज करें',
      cancelBtn: 'रद्द करें',
      saveBtn: 'सेव करें',
      addCreditBtn: '+ उधार',
      addPaymentBtn: '− जमा',
      tabHistory: 'लेन-देन इतिहास',
      tabItems: 'सामान',
      noHistory: 'अभी कोई लेन-देन नहीं है',
      noCustomerItems: 'अभी कोई सामान रिकॉर्ड नहीं है',
      timesTaken: function (times, totalQty, unit) {
        return times + ' बार लिया · कुल ' + totalQty + (unit ? ' ' + unit : '');
      },
      deleteEntryLabel: 'एंट्री हटाएं',
      deleteItemLabel: 'सामान हटाएं',
      savedToast: function (name, amt) {
        return 'सेव हो गया: ' + name + ' · ₹' + amt;
      },
      deletedToast: 'एंट्री हटाई गई',
      resetToast: 'डेमो डेटा रीसेट हो गया',
      unknownTitle: 'दोबारा बोलिए',
      unknownSub: 'उदाहरण: "शर्मा जी ने 2 किलो चावल 100 का उधार लिया" या "मीना ने 200 वापस दिए"',
      answerTotalKicker: 'कुल हिसाब',
      answerTotalMain: function (amt) {
        return 'कुल उधार बाकी: ₹' + formatNum(amt);
      },
      answerTotalSub: function (count) {
        return count + ' ग्राहकों पर उधार बाकी है';
      },
      answerCustomerKicker: 'ग्राहक हिसाब',
      answerCustomerDue: function (name, amt) {
        return name + ' पर ₹' + formatNum(amt) + ' बाकी हैं';
      },
      answerCustomerCleared: function (name) {
        return name + ' का हिसाब साफ़ है (₹0 बाकी)';
      },
      answerNotFound: function (name) {
        return '"' + name + '" नाम का कोई ग्राहक नहीं मिला';
      },
      answerCustomerItemsKicker: 'ग्राहक के सामान',
      answerCustomerItemsMain: function (name) {
        return name + ' द्वारा लिए गए हाल के सामान';
      },
      answerCustomerNoItems: function (name) {
        return name + ' के खाते में कोई सामान दर्ज नहीं है।';
      },
      answerTodayItemsKicker: 'आज की बिक्री',
      answerTodayItemsMain: 'आज उधार में बिके सामान',
      answerTodayNoItems: 'आज अभी तक कोई सामान उधार नहीं बिका है।',
      viewHistoryBtn: 'इतिहास देखें',
      speakTotalAnswer: function (amt, count) {
        return 'आज कुल ' + amt + ' रुपये उधार बाकी है, ' + count + ' ग्राहकों पर।';
      },
      speakCustomerDue: function (name, amt) {
        return name + ' के ' + amt + ' रुपये बाकी हैं।';
      },
      speakCustomerCleared: function (name) {
        return name + ' का पूरा हिसाब साफ़ है।';
      },
      speakNotFound: function (name) {
        return name + ' नाम का ग्राहक नहीं मिला।';
      },
      speakConfirmCredit: function (name, amt) {
        return (name ? name + ' जी, ' : '') + amt + ' रुपये उधार। सेव करें?';
      },
      speakConfirmItemsCredit: function (name, items, amt) {
        var prefix = name ? name + ' जी, ' : '';
        var parts = items.map(function (it) {
          return it.qty + (it.unit ? ' ' + it.unit : '') + ' ' + it.name;
        });
        if (amt === null) return prefix + parts.join(', ') + '। कृपया कीमत लिखें।';
        return prefix + parts.join(', ') + ', कुल ' + amt + ' रुपये।';
      },
      speakConfirmPayment: function (name, amt) {
        return (name ? name + ' जी, ' : '') + amt + ' रुपये जमा। सेव करें?';
      },
      speakCustomerItems: function (name, itemsText) {
        return name + ' ने हाल ही में लिया: ' + itemsText + '।';
      },
      speakTodayItems: function (itemsText) {
        return 'आज उधार में बिका: ' + itemsText + '।';
      },
      currencySpeakWord: 'रुपये',
      whatsappMessageWithItems: function (name, itemSummaryList, amt) {
        return 'नमस्ते ' + name + ' जी, आपका उधार बाकी है: ' + itemSummaryList.join(', ') + '. कुल ₹' + formatNum(amt) + '। कृपया सुविधा अनुसार भुगतान करें। धन्यवाद!';
      },
      whatsappMessage: function (name, amt) {
        return 'नमस्ते ' + name + ' जी, आवाज़ खाता से रिमाइंडर: आपके खाते में ₹' + formatNum(amt) + ' उधार बाकी हैं। कृपया सुविधा अनुसार भुगतान करें। धन्यवाद!';
      },
      reminderBannerDue: function (count, amt) {
        return count + ' ग्राहकों को रिमाइंडर भेजना है (₹' + formatNum(amt) + ')';
      },
      reminderBannerEmpty: 'इस हफ्ते कोई रिमाइंडर बाकी नहीं',
      reminderBannerPaused: 'ऑटो रिमाइंडर बंद हैं',
      quietHoursNote: 'शांत समय (रिमाइंडर सुबह 9 से रात 8 बजे तक)',
      recoveredThisWeekLabel: 'इस हफ्ते वसूली',
      phoneLabel: 'WhatsApp / मोबाइल नंबर',
      phoneSaveBtn: 'सेव',
      phoneInvalidError: 'कृपया 10 अंकों का सही नंबर लिखें (6–9 से शुरू)',
      phoneSavedToast: function (name, display) {
        return name + ' का नंबर सेव हुआ: ' + display;
      },
      optOutText: 'इस ग्राहक को रिमाइंडर न भेजें',
      snooze3DaysBtn: '3 दिन टालें',
      clearSnoozeBtn: 'स्नूज़ हटाएं',
      snoozedUntilText: function (dateStr) {
        return dateStr + ' तक टाला गया';
      },
      tabReminders: 'रिमाइंडर',
      noPastReminders: 'अभी तक कोई रिमाइंडर नहीं भेजा गया',
      reminderSentLabel: function (num) {
        return 'रिमाइंडर #' + num;
      },
      dueThenLabel: function (amt) {
        return 'तब बाकी: ₹' + formatNum(amt);
      },
      queueTitle: 'साप्ताहिक रिमाइंडर कतार',
      settingsTitle: 'रिमाइंडर सेटिंग्स',
      settingsBtn: 'सेटिंग्स',
      backToQueueBtn: '← कतार पर वापस',
      queueSubtitle: function (count, amt) {
        return count + ' ग्राहक · कुल ₹' + formatNum(amt);
      },
      queueEmpty: 'कोई भी ग्राहक रिमाइंडर की कतार में नहीं है।',
      neverReminded: 'पहले कभी नहीं भेजा',
      daysAgoLabel: function (days) {
        return days === 0 ? 'आज भेजा' : days + ' दिन पहले भेजा';
      },
      sendOneBtn: 'भेजें',
      snoozeShortBtn: '3 दिन टालें',
      addNumberBtn: 'नंबर जोड़ें',
      sendAllBtn: 'सभी को रिमाइंडर भेजें',
      selectAtLeastOne: 'कृपया कम से कम एक ग्राहक चुनें',
      quietHoursBlockNote: 'अभी शांत समय (रात 8 से सुबह 9) है। सुबह 9 बजे भेजें या सेटिंग्स बदलें।',
      openWhatsAppBtn: 'WhatsApp खोलें',
      sendConfirmPrompt: 'क्या संदेश भेज दिया?',
      sendYesBtn: 'हाँ, भेज दिया',
      sendNoBtn: 'नहीं भेजा',
      nextCustomerBtn: 'अगला ग्राहक →',
      doneQueueBtn: 'पूरा हुआ ✓',
      escalationNotice: function (count) {
        return 'तीसरा+ रिमाइंडर (#' + count + ') — विनम्र पर स्पष्ट संदेश';
      },
      missingPhoneHint: 'नंबर सेव नहीं है — नंबर जोड़ें या WhatsApp में संपर्क चुनें',
      settingAutoLabel: 'साप्ताहिक ऑटो रिमाइंडर',
      settingRepeatLabel: 'हर कितने दिन में रिमाइंडर',
      settingMinLabel: 'न्यूनतम बाकी राशि (₹)',
      settingLangLabel: 'संदेश की भाषा',
      settingLangAutoOpt: 'ऐप की भाषा',
      settingQuietLabel: 'शांत समय (सुबह 9 से रात 8 बजे तक)',
      settingsBackBtn: 'वापस',
      settingsSaveBtn: 'सेटिंग्स सेव करें',
      settingsSavedToast: 'रिमाइंडर सेटिंग्स सेव हो गईं',
      thankYouKicker: 'हिसाब पूरा हुआ',
      thankYouTitle: function (name) {
        return name + ' का पूरा उधार चुकता हो गया!';
      },
      thankYouSub: 'ग्राहक को धन्यवाद संदेश भेजना चाहेंगे?',
      sendThankYouBtn: 'धन्यवाद संदेश भेजें',
      answerPhoneKicker: 'ग्राहक नंबर',
      answerPhoneSaved: function (name, display) {
        return name + ' का नंबर सेव: ' + display;
      },
      speakPhoneSaved: function (name) {
        return name + ' का नंबर सेव हो गया।';
      },
      speakPhoneInvalid: 'कृपया 10 अंकों का सही मोबाइल नंबर बोलें।',
      answerReminderCountKicker: 'रिमाइंडर कतार',
      answerReminderCountMain: function (count, amt) {
        return count > 0
          ? 'आज ' + count + ' ग्राहकों को रिमाइंडर भेजना है (₹' + formatNum(amt) + ')'
          : 'आज किसी को रिमाइंडर नहीं भेजना है';
      },
      openQueueBtn: 'कतार खोलें',
      speakReminderCount: function (count, amt) {
        return count > 0
          ? 'आज ' + count + ' ग्राहकों को रिमाइंडर भेजना है, कुल ' + amt + ' रुपये बाकी हैं।'
          : 'आज कोई रिमाइंडर बाकी नहीं है।';
      },
      speakOpeningQueue: function (count) {
        return count > 0
          ? count + ' ग्राहकों की रिमाइंडर कतार खुल रही है।'
          : 'रिमाइंडर कतार खाली है।';
      },
      exportCsvBtn: 'दैनिक CSV',
      exportCsvToast: function (txCount) {
        return 'दैनिक CSV बैकअप डाउनलोड हुआ (' + txCount + ' लेन-देन)';
      },
      exportCsvEmptyToast: 'डाउनलोड करने के लिए अभी कोई लेन-देन नहीं है',
      lastBackupLabel: function (timeStr) {
        return 'आखिरी बैकअप: ' + timeStr;
      },
      speakExportCsv: function (txCount) {
        return 'दैनिक हिसाब की सी एस वी फाइल डाउनलोड हो गई है, कुल ' + txCount + ' लेन-देन।';
      },
      monthlyHeading: 'मासिक वित्तीय सारांश (पिछले 30 दिन)',
      monthlySub: 'कुल उधार, जमा वसूली और नेट लाभ ट्रेंड (जमा − उधार)',
      monthlyRangeLabel: function (startStr, endStr, activeDays) {
        return startStr + ' – ' + endStr + ' · ' + activeDays + ' सक्रिय दिन';
      },
      monthlyCreditLabel: '30 दिन में उधार दिया',
      monthlyPaymentLabel: '30 दिन में पैसे मिले',
      monthlyNetLabel: 'नेट लाभ ट्रेंड (जमा − उधार)',
      monthlyChartCreditPaymentTitle: 'दैनिक उधार बनाम जमा (30 दिन)',
      monthlyChartNetTrendTitle: 'नेट लाभ / कैश फ्लो ट्रेंड (30 दिन)',
      monthlyLegendCredit: 'उधार',
      monthlyLegendPayment: 'जमा',
      monthlyLegendNetPos: '+ लाभ',
      monthlyLegendNetNeg: '− बकाया',
      monthlyReadoutHint: 'किसी दिन का विवरण देखने के लिए बार पर टैप या होवर करें',
      monthlyReadoutDay: function (day) {
        var sign = day.netFlow > 0 ? '+' : day.netFlow < 0 ? '−' : '';
        return day.shortLabel + ' · उधार: ₹' + formatNum(day.creditTotal) + ' · जमा: ₹' + formatNum(day.paymentTotal) + ' · नेट: ' + sign + '₹' + formatNum(Math.abs(day.netFlow));
      },
      speakMonthlySummary: function (ov) {
        return 'पिछले 30 दिनों में कुल ' + ov.totalCredit + ' रुपये उधार दिया गया और ' + ov.totalPayment + ' रुपये जमा मिले।';
      },
      takePhotoBtn: 'फोटो लें',
      changePhotoBtn: 'फोटो बदलें',
      removePhotoBtn: 'हटाएं',
      uploadPhotoBtn: 'गैलरी से चुनें',
      uploadFallbackBtn: 'फोटो अपलोड',
      capturePhotoBtn: 'फोटो खींचें',
      flipCameraBtn: 'कैमरा बदलें',
      cameraHint: 'ग्राहक का चेहरा गोले में रखें',
      cameraDeniedError: 'कैमरा अनुमति नहीं मिली। नीचे से फोटो अपलोड करें।',
      cameraUnavailableError: 'इस डिवाइस पर कैमरा उपलब्ध नहीं है। फोटो अपलोड करें।',
      photoSavedToast: function (name) {
        return name + ' की फोटो सेव हो गई';
      },
      photoRemovedToast: function (name) {
        return name + ' की फोटो हटाई गई';
      },
      photoStorageFullToast: 'स्टोरेज भर गया है — कृपया पुरानी फोटो या एंट्री हटाएं',
      photoInvalidFileToast: 'कृपया सही फोटो चुनें (JPG/PNG)',
      dailyTargetTitle: 'आज की वसूली लक्ष्य',
      dailyTargetEditBtn: 'लक्ष्य बदलें',
      dailyTargetSaveBtn: 'सेव',
      dailyTargetCancelBtn: 'रद्द',
      dailyTargetNoGoal: 'दैनिक लक्ष्य सेट करने के लिए "लक्ष्य बदलें" दबाएं',
      dailyTargetRemaining: function (rem, count) {
        return '₹' + formatNum(rem) + ' बाकी · आज ' + count + ' भुगतान';
      },
      dailyTargetReached: function (surplus, count) {
        return surplus > 0
          ? 'आज का लक्ष्य पूरा! (+₹' + formatNum(surplus) + ' अतिरिक्त · ' + count + ' भुगतान)'
          : 'आज का लक्ष्य पूरा! (' + count + ' भुगतान)';
      },
      dailyTargetSavedToast: function (amt) {
        return 'दैनिक वसूली लक्ष्य सेव: ₹' + formatNum(amt);
      },
      dailyTargetInvalidError: 'कृपया सही राशि लिखें (0 या अधिक)',
      dailyTargetAnswerKicker: 'दैनिक वसूली लक्ष्य',
      speakDailyTarget: function (collected, target, percent) {
        if (!target) return 'आज कुल ' + collected + ' रुपये वसूली हुई है। अभी कोई दैनिक लक्ष्य सेट नहीं है।';
        return 'आज के ' + target + ' रुपये के लक्ष्य में से ' + collected + ' रुपये वसूली हो गई है, यानी ' + percent + ' प्रतिशत पूरा।';
      }
    },

    en: {
      locale: 'en-IN',
      langPrefix: 'en',
      nativeName: 'English',
      brandTitle: 'Awaaz Khata',
      totalDueLabel: 'Total Udhaar Due',
      askTotalText: 'Speak',
      topItemsTitle: 'Top items today',
      askTodayItemsText: 'Hear sales',
      noTopItemsToday: 'No items sold on credit yet today',
      noVoiceNote: 'No English voice found in this browser — typing and visual confirmations still work.',
      customersDueMeta: function (dueCount, clearedCount) {
        return dueCount + ' with due · ' + clearedCount + ' cleared';
      },
      micIdleTitle: 'Tap to Speak',
      micIdleHint: 'Try: "Sharma ji ne 2 kilo chawal 100 aur 1 packet namak 20 ka udhaar liya"',
      micListeningTitle: 'Listening… Speak now',
      micListeningHint: 'Tap again to stop',
      micErrorTitle: 'Mic Unavailable',
      micUnsupported: 'Voice input is not supported in this browser. Type your entry below.',
      micDenied: 'Microphone permission denied. Allow mic access or type your entry below.',
      micNoSpeech: 'No speech detected. Try speaking again or type below.',
      micFailed: 'Could not capture audio. Please use the typing box below.',
      typingPlaceholder: 'Type instead (e.g. 2 kg rice 100 and soap 35)…',
      typingSubmit: 'Add',
      sampleCreditItems: 'Sharma ji ne 2 kilo chawal 100 rupaye aur 1 packet namak 20 rupaye ka udhaar liya',
      samplePayment: 'Meena ne 200 wapas diye',
      sampleQueryItems: 'Aaj kya kya bika?',
      sampleCreditBtn: '+ Chawal 100, Namak 20',
      samplePaymentBtn: '− Meena 200',
      sampleQueryBtn: '? Sold Today',
      quickAddCreditTemplate: function (name) {
        return name + ' took 1 kg rice 60 credit';
      },
      quickAddPaymentTemplate: function (name) {
        return name + ' paid 100';
      },
      todayWord: 'Today',
      ledgerHeading: 'Customer Ledger',
      searchPlaceholder: 'Search customer…',
      filterAll: 'All',
      filterDue: 'Due',
      filterCleared: 'Cleared',
      resetDemo: 'Reset Demo Data',
      noCustomers: 'No matching customers',
      entriesWord: 'entries',
      entryWord: 'entry',
      itemsCountLabel: function (n) {
        return n + (n === 1 ? ' item' : ' items');
      },
      dueWord: 'due',
      clearedWord: 'Cleared',
      advanceWord: 'Advance',
      whatsappShort: 'Remind',
      whatsappDetail: 'WhatsApp Reminder',
      creditLabel: 'Credit Given',
      paymentLabel: 'Payment Received',
      creditTypeShort: 'Credit',
      paymentTypeShort: 'Payment',
      newCustomerNote: 'New customer will be added',
      balancePreview: function (curr, next) {
        return 'Current due: ₹' + curr + ' → New due: ₹' + next;
      },
      confirmItemsHeading: 'Items (tap qty or price to edit)',
      qtyFieldLabel: 'Qty',
      priceFieldLabel: '₹ Price',
      enterPriceHint: 'Enter price',
      mismatchNote: function (spoken, sum) {
        return 'Spoken total ₹' + formatNum(spoken) + ' differs from items sum ₹' + formatNum(sum) + ' — using ₹' + formatNum(sum) + '.';
      },
      missingNameLabel: 'Enter or pick customer name',
      needCustomerName: 'Please enter a customer name',
      cancelBtn: 'Cancel',
      saveBtn: 'Save',
      addCreditBtn: '+ Credit',
      addPaymentBtn: '− Payment',
      tabHistory: 'History',
      tabItems: 'Items',
      noHistory: 'No transactions yet',
      noCustomerItems: 'No item-level purchases recorded yet',
      timesTaken: function (times, totalQty, unit) {
        return times + (times === 1 ? ' time' : ' times') + ' · Total ' + totalQty + (unit ? ' ' + unit : '');
      },
      deleteEntryLabel: 'Delete entry',
      deleteItemLabel: 'Remove item',
      savedToast: function (name, amt) {
        return 'Saved! ' + name + ' · ₹' + amt;
      },
      deletedToast: 'Entry removed',
      resetToast: 'Demo data restored',
      unknownTitle: 'Please say that again',
      unknownSub: 'Try: "Sharma ji ne 2 kilo chawal 100 ka udhaar liya" or "Meena ne 200 wapas diye"',
      answerTotalKicker: 'Total Balance',
      answerTotalMain: function (amt) {
        return 'Total Udhaar Due: ₹' + formatNum(amt);
      },
      answerTotalSub: function (count) {
        return count + ' customers currently have pending dues';
      },
      answerCustomerKicker: 'Customer Balance',
      answerCustomerDue: function (name, amt) {
        return name + ' owes ₹' + formatNum(amt);
      },
      answerCustomerCleared: function (name) {
        return name + ' is settled (₹0 due)';
      },
      answerNotFound: function (name) {
        return 'No customer named "' + name + '" found';
      },
      answerCustomerItemsKicker: 'Customer Items',
      answerCustomerItemsMain: function (name) {
        return 'Recent items taken by ' + name;
      },
      answerCustomerNoItems: function (name) {
        return name + ' has no itemized entries yet.';
      },
      answerTodayItemsKicker: 'Sold Today',
      answerTodayItemsMain: 'Items sold on credit today',
      answerTodayNoItems: 'No items have been sold on credit today yet.',
      viewHistoryBtn: 'View History',
      speakTotalAnswer: function (amt, count) {
        return 'Total credit due today is ' + amt + ' rupees across ' + count + ' customers.';
      },
      speakCustomerDue: function (name, amt) {
        return name + ' owes ' + amt + ' rupees.';
      },
      speakCustomerCleared: function (name) {
        return name + ' has no pending balance. Account is cleared.';
      },
      speakNotFound: function (name) {
        return 'No customer named ' + name + ' was found.';
      },
      speakConfirmCredit: function (name, amt) {
        return (name ? name + ' ji, ' : '') + amt + ' rupees credit. Save?';
      },
      speakConfirmItemsCredit: function (name, items, amt) {
        var prefix = name ? name + ' ji, ' : '';
        var parts = items.map(function (it) {
          return it.qty + (it.unit ? ' ' + it.unit : '') + ' ' + it.name;
        });
        if (amt === null) return prefix + parts.join(', ') + '. Please enter the missing price.';
        return prefix + parts.join(', ') + ', total ' + amt + ' rupees.';
      },
      speakConfirmPayment: function (name, amt) {
        return (name ? name + ' ji, ' : '') + amt + ' rupees payment. Save?';
      },
      speakCustomerItems: function (name, itemsText) {
        return name + ' recently took: ' + itemsText + '.';
      },
      speakTodayItems: function (itemsText) {
        return 'Sold on credit today: ' + itemsText + '.';
      },
      currencySpeakWord: 'rupees',
      whatsappMessageWithItems: function (name, itemSummaryList, amt) {
        return 'Namaste ' + name + ' ji, your pending udhaar is: ' + itemSummaryList.join(', ') + '. Total ₹' + formatNum(amt) + '. Please settle at your convenience. Thank you!';
      },
      whatsappMessage: function (name, amt) {
        return 'Namaste ' + name + ' ji, gentle reminder from Awaaz Khata: your pending udhaar balance is ₹' + formatNum(amt) + '. Please pay at your convenience. Thank you!';
      },
      reminderBannerDue: function (count, amt) {
        return count + (count === 1 ? ' customer has' : ' customers have') + ' dues to remind (₹' + formatNum(amt) + ')';
      },
      reminderBannerEmpty: 'No dues queued to remind',
      reminderBannerPaused: 'Auto reminders are paused',
      quietHoursNote: 'Quiet hours active (reminders run 9 AM – 8 PM)',
      recoveredThisWeekLabel: 'Recovered this week',
      phoneLabel: 'WhatsApp / Mobile Number',
      phoneSaveBtn: 'Save',
      phoneInvalidError: 'Enter a valid 10-digit Indian mobile number (starts with 6–9)',
      phoneSavedToast: function (name, display) {
        return 'Saved ' + name + ' number: ' + display;
      },
      optOutText: "Don't remind this customer",
      snooze3DaysBtn: 'Snooze 3 days',
      clearSnoozeBtn: 'Clear snooze',
      snoozedUntilText: function (dateStr) {
        return 'Snoozed until ' + dateStr;
      },
      tabReminders: 'Reminders',
      noPastReminders: 'No reminders sent yet',
      reminderSentLabel: function (num) {
        return 'Reminder #' + num;
      },
      dueThenLabel: function (amt) {
        return 'Due then: ₹' + formatNum(amt);
      },
      queueTitle: 'Weekly Reminder Queue',
      settingsTitle: 'Reminder Settings',
      settingsBtn: 'Settings',
      backToQueueBtn: '← Back to queue',
      queueSubtitle: function (count, amt) {
        return count + (count === 1 ? ' customer' : ' customers') + ' · Total ₹' + formatNum(amt);
      },
      queueEmpty: 'Queue is clear — no customers due for a reminder right now.',
      neverReminded: 'Never reminded',
      daysAgoLabel: function (days) {
        return days === 0 ? 'Reminded today' : days + (days === 1 ? ' day ago' : ' days ago');
      },
      sendOneBtn: 'Send',
      snoozeShortBtn: 'Snooze 3 days',
      addNumberBtn: 'Add number',
      sendAllBtn: 'Send all reminders',
      selectAtLeastOne: 'Please select at least one customer',
      quietHoursBlockNote: 'Quiet hours active (outside 9 AM – 8 PM). Send after 9 AM or adjust in Settings.',
      openWhatsAppBtn: 'Open WhatsApp',
      sendConfirmPrompt: 'Sent?',
      sendYesBtn: 'Yes, sent',
      sendNoBtn: 'No',
      nextCustomerBtn: 'Next customer →',
      doneQueueBtn: 'Done ✓',
      escalationNotice: function (count) {
        return '3rd+ reminder (#' + count + ') — firmer polite message';
      },
      missingPhoneHint: 'No number saved — add number below or pick contact in WhatsApp',
      settingAutoLabel: 'Auto reminders',
      settingRepeatLabel: 'Repeat every N days',
      settingMinLabel: 'Minimum due amount (₹)',
      settingLangLabel: 'Preferred message language',
      settingLangAutoOpt: 'Follow app language',
      settingQuietLabel: 'Quiet hours (9 AM – 8 PM only)',
      settingsBackBtn: 'Back',
      settingsSaveBtn: 'Save Settings',
      settingsSavedToast: 'Reminder settings saved',
      thankYouKicker: 'Balance Cleared',
      thankYouTitle: function (name) {
        return name + ' has cleared their udhaar!';
      },
      thankYouSub: 'Send a polite thank-you message on WhatsApp?',
      sendThankYouBtn: 'Send thank-you message',
      answerPhoneKicker: 'Customer Phone',
      answerPhoneSaved: function (name, display) {
        return 'Saved ' + name + ' phone: ' + display;
      },
      speakPhoneSaved: function (name) {
        return 'Phone number saved for ' + name + '.';
      },
      speakPhoneInvalid: 'Please say a valid 10-digit Indian mobile number.',
      answerReminderCountKicker: 'Reminder Queue',
      answerReminderCountMain: function (count, amt) {
        return count > 0
          ? count + (count === 1 ? ' customer' : ' customers') + ' due to remind (₹' + formatNum(amt) + ')'
          : 'No customers need a reminder today';
      },
      openQueueBtn: 'Open Queue',
      speakReminderCount: function (count, amt) {
        return count > 0
          ? count + ' customers are due for a reminder today, totaling ' + amt + ' rupees.'
          : 'No customers need a reminder today.';
      },
      speakOpeningQueue: function (count) {
        return count > 0
          ? 'Opening reminder queue for ' + count + ' customers.'
          : 'The reminder queue is empty.';
      },
      exportCsvBtn: 'Daily CSV',
      exportCsvToast: function (txCount) {
        return 'Downloaded daily CSV backup (' + txCount + ' transactions)';
      },
      exportCsvEmptyToast: 'No transactions to export yet',
      lastBackupLabel: function (timeStr) {
        return 'Last backup: ' + timeStr;
      },
      speakExportCsv: function (txCount) {
        return 'Downloaded daily summary CSV with ' + txCount + ' transactions.';
      },
      monthlyHeading: 'Monthly Financial Overview (Last 30 Days)',
      monthlySub: 'Total credit given, payments received & net profit trend (Payments − Credit)',
      monthlyRangeLabel: function (startStr, endStr, activeDays) {
        return startStr + ' – ' + endStr + ' · ' + activeDays + ' active days';
      },
      monthlyCreditLabel: 'Total Credit Given (30d)',
      monthlyPaymentLabel: 'Total Payments Received (30d)',
      monthlyNetLabel: 'Net Profit Trend (Payments − Credit)',
      monthlyChartCreditPaymentTitle: 'Daily Credit vs Payments (30d)',
      monthlyChartNetTrendTitle: 'Net Profit / Cash Flow Trend (30d)',
      monthlyLegendCredit: 'Credit',
      monthlyLegendPayment: 'Payments',
      monthlyLegendNetPos: '+ Surplus',
      monthlyLegendNetNeg: '− Outflow',
      monthlyReadoutHint: 'Hover or tap any day bar to inspect exact credit, payments, and net flow',
      monthlyReadoutDay: function (day) {
        var sign = day.netFlow > 0 ? '+' : day.netFlow < 0 ? '−' : '';
        return day.shortLabel + ' · Credit: ₹' + formatNum(day.creditTotal) + ' · Payments: ₹' + formatNum(day.paymentTotal) + ' · Net: ' + sign + '₹' + formatNum(Math.abs(day.netFlow));
      },
      speakMonthlySummary: function (ov) {
        return 'In the last 30 days, total credit given was ' + ov.totalCredit + ' rupees and payments received were ' + ov.totalPayment + ' rupees.';
      },
      takePhotoBtn: 'Take Photo',
      changePhotoBtn: 'Change Photo',
      removePhotoBtn: 'Remove',
      uploadPhotoBtn: 'Upload Photo',
      uploadFallbackBtn: 'Upload Photo',
      capturePhotoBtn: 'Capture',
      flipCameraBtn: 'Flip',
      cameraHint: 'Center customer face inside the frame',
      cameraDeniedError: 'Camera permission denied. Please upload a photo instead.',
      cameraUnavailableError: 'Camera is unavailable on this device. Please upload a photo instead.',
      photoSavedToast: function (name) {
        return 'Saved photo for ' + name;
      },
      photoRemovedToast: function (name) {
        return 'Removed photo for ' + name;
      },
      photoStorageFullToast: 'Storage is full — please remove old photos or entries',
      photoInvalidFileToast: 'Please choose a valid image file (JPG/PNG)',
      dailyTargetTitle: 'Daily Collection Target',
      dailyTargetEditBtn: 'Set Target',
      dailyTargetSaveBtn: 'Save',
      dailyTargetCancelBtn: 'Cancel',
      dailyTargetNoGoal: 'Tap "Set Target" to choose a daily collection goal',
      dailyTargetRemaining: function (rem, count) {
        return '₹' + formatNum(rem) + ' to go · ' + count + (count === 1 ? ' payment' : ' payments') + ' today';
      },
      dailyTargetReached: function (surplus, count) {
        return surplus > 0
          ? 'Goal reached! (+₹' + formatNum(surplus) + ' extra · ' + count + (count === 1 ? ' payment' : ' payments') + ')'
          : 'Daily goal reached! (' + count + (count === 1 ? ' payment' : ' payments') + ')';
      },
      dailyTargetSavedToast: function (amt) {
        return 'Daily collection target set to ₹' + formatNum(amt);
      },
      dailyTargetInvalidError: 'Enter a valid non-negative rupee amount',
      dailyTargetAnswerKicker: 'Daily Collection Target',
      speakDailyTarget: function (collected, target, percent) {
        if (!target) return 'Collected ' + collected + ' rupees today. No daily target is set yet.';
        return 'Collected ' + collected + ' out of your ' + target + ' rupee daily target, which is ' + percent + ' percent.';
      }
    },

    mr: {
      locale: 'mr-IN',
      langPrefix: 'mr',
      nativeName: 'मराठी',
      brandTitle: 'आवाज खाता',
      totalDueLabel: 'एकूण उधारी बाकी',
      askTotalText: 'ऐका',
      topItemsTitle: 'आजच्या मुख्य वस्तू',
      askTodayItemsText: 'विक्री ऐका',
      noTopItemsToday: 'आज अद्याप कोणतीही वस्तू उधारीवर विकली नाही',
      noVoiceNote: 'या ब्राउझरमध्ये मराठी आवाज उपलब्ध नाही — टाइप करून आणि स्क्रीनवर सर्व कामे करता येतील.',
      customersDueMeta: function (dueCount, clearedCount) {
        return dueCount + ' ग्राहकांकडे बाकी · ' + clearedCount + ' पूर्ण';
      },
      micIdleTitle: 'दाबून बोला',
      micIdleHint: 'उदाहरण: "शर्मा यांनी ३५० रुपयांची उधारी घेतली"',
      micListeningTitle: 'ऐकत आहे… बोला',
      micListeningHint: 'थांबवण्यासाठी पुन्हा दाबा',
      micErrorTitle: 'माइक उपलब्ध नाही',
      micUnsupported: 'या ब्राउझरमध्ये व्हॉइस इनपुट सपोर्ट नाही. खाली टाइप करा.',
      micDenied: 'माइकची परवानगी नाकारली आहे. खाली टाइप करून नोंद करा.',
      micNoSpeech: 'आवाज ऐकू आला नाही. पुन्हा बोला किंवा खाली टाइप करा.',
      micFailed: 'माइकमध्ये अडचण आली. कृपया खाली टाइप करा.',
      typingPlaceholder: 'बोलू शकत नाही? येथे टाइप करा…',
      typingSubmit: 'नोंदवा',
      sampleCreditItems: 'शर्मा यांनी 2 किलो तांदूळ 100 आणि 1 पॅकेट मीठ 20 ची उधारी घेतली',
      samplePayment: 'मीना यांनी 200 परत दिले',
      sampleQueryItems: 'आज काय काय विकले?',
      sampleCreditBtn: '+ तांदूळ 100, मीठ 20',
      samplePaymentBtn: '− मीना 200',
      sampleQueryBtn: '? आजची विक्री',
      quickAddCreditTemplate: function (name) {
        return name + ' यांनी 1 किलो तांदूळ 60 ची उधारी घेतली';
      },
      quickAddPaymentTemplate: function (name) {
        return name + ' यांनी 100 परत दिले';
      },
      todayWord: 'आज',
      ledgerHeading: 'ग्राहक खाते',
      searchPlaceholder: 'ग्राहक शोधा…',
      filterAll: 'सर्व',
      filterDue: 'बाकी',
      filterCleared: 'पूर्ण',
      resetDemo: 'डेमो डेटा रीसेट करा',
      noCustomers: 'ग्राहक सापडला नाही',
      entriesWord: 'नोंदी',
      entryWord: 'नोंद',
      itemsCountLabel: function (n) {
        return n + ' वस्तू';
      },
      dueWord: 'बाकी',
      clearedWord: 'हिशोब पूर्ण',
      advanceWord: 'जमा शिल्लक',
      whatsappShort: 'रिमाइंडर',
      whatsappDetail: 'WhatsApp रिमाइंडर',
      creditLabel: 'उधारी दिली',
      paymentLabel: 'पैसे मिळाले',
      creditTypeShort: 'उधारी',
      paymentTypeShort: 'जमा',
      newCustomerNote: 'नवीन ग्राहक खात्यात जोडला जाईल',
      balancePreview: function (curr, next) {
        return 'सध्याची बाकी: ₹' + curr + ' → नवीन बाकी: ₹' + next;
      },
      confirmItemsHeading: 'वस्तूंची यादी (बदलण्यासाठी टॅप करा)',
      qtyFieldLabel: 'प्रमाण',
      priceFieldLabel: '₹ किंमत',
      enterPriceHint: 'किंमत लिहा',
      mismatchNote: function (spoken, sum) {
        return 'बोललेली एकूण ₹' + formatNum(spoken) + ' वस्तूंच्या बेरजेपेक्षा ₹' + formatNum(sum) + ' वेगळी आहे — ₹' + formatNum(sum) + ' धरले आहेत.';
      },
      missingNameLabel: 'ग्राहकाचे नाव लिहा किंवा निवडा',
      needCustomerName: 'कृपया ग्राहकाचे नाव टाका',
      cancelBtn: 'रद्द करा',
      saveBtn: 'सेव्ह करा',
      addCreditBtn: '+ उधारी',
      addPaymentBtn: '− जमा',
      tabHistory: 'व्यवहार इतिहास',
      tabItems: 'वस्तू',
      noHistory: 'अद्याप कोणताही व्यवहार नाही',
      noCustomerItems: 'अद्याप कोणत्याही वस्तूची नोंद नाही',
      timesTaken: function (times, totalQty, unit) {
        return times + ' वेळा घेतले · एकूण ' + totalQty + (unit ? ' ' + unit : '');
      },
      deleteEntryLabel: 'नोंद काढा',
      deleteItemLabel: 'वस्तू काढा',
      savedToast: function (name, amt) {
        return 'सेव्ह झाले: ' + name + ' · ₹' + amt;
      },
      deletedToast: 'नोंद काढली',
      resetToast: 'डेमो डेटा रीसेट झाला',
      unknownTitle: 'कृपया पुन्हा बोला',
      unknownSub: 'उदाहरण: "शर्मा यांनी ३५० रुपयांची उधारी घेतली" किंवा "मीना यांनी २०० परत दिले"',
      answerTotalKicker: 'एकूण हिशोब',
      answerTotalMain: function (amt) {
        return 'एकूण उधारी बाकी: ₹' + formatNum(amt);
      },
      answerTotalSub: function (count) {
        return count + ' ग्राहकांकडे उधारी बाकी आहे';
      },
      answerCustomerKicker: 'ग्राहक हिशोब',
      answerCustomerDue: function (name, amt) {
        return name + ' यांच्याकडे ₹' + formatNum(amt) + ' बाकी आहेत';
      },
      answerCustomerCleared: function (name) {
        return name + ' यांचा हिशोब पूर्ण आहे (₹0 बाकी)';
      },
      answerNotFound: function (name) {
        return '"' + name + '" नावाचा ग्राहक सापडला नाही';
      },
      answerCustomerItemsKicker: 'ग्राहकाच्या वस्तू',
      answerCustomerItemsMain: function (name) {
        return name + ' यांनी घेतलेल्या अलीकडील वस्तू';
      },
      answerCustomerNoItems: function (name) {
        return name + ' यांच्या खात्यात वस्तूंची नोंद नाही.';
      },
      answerTodayItemsKicker: 'आजची विक्री',
      answerTodayItemsMain: 'आज उधारीवर विकलेल्या वस्तू',
      answerTodayNoItems: 'आज अद्याप कोणतीही वस्तू उधारीवर विकली नाही.',
      viewHistoryBtn: 'इतिहास पहा',
      speakTotalAnswer: function (amt, count) {
        return 'आज एकूण ' + amt + ' रुपये उधारी बाकी आहे, ' + count + ' ग्राहकांकडे.';
      },
      speakCustomerDue: function (name, amt) {
        return name + ' यांचे ' + amt + ' रुपये बाकी आहेत.';
      },
      speakCustomerCleared: function (name) {
        return name + ' यांचा पूर्ण हिशोब बाकी शून्य आहे.';
      },
      speakNotFound: function (name) {
        return name + ' नावाचा ग्राहक सापडला नाही.';
      },
      speakConfirmCredit: function (name, amt) {
        return (name ? name + ', ' : '') + amt + ' रुपये उधारी. सेव्ह करू का?';
      },
      speakConfirmItemsCredit: function (name, items, amt) {
        var prefix = name ? name + ', ' : '';
        var parts = items.map(function (it) {
          return it.qty + (it.unit ? ' ' + it.unit : '') + ' ' + it.name;
        });
        if (amt === null) return prefix + parts.join(', ') + '. कृपया किंमत लिहा.';
        return prefix + parts.join(', ') + ', एकूण ' + amt + ' रुपये.';
      },
      speakConfirmPayment: function (name, amt) {
        return (name ? name + ', ' : '') + amt + ' रुपये जमा. सेव्ह करू का?';
      },
      speakCustomerItems: function (name, itemsText) {
        return name + ' यांनी घेतले: ' + itemsText + '.';
      },
      speakTodayItems: function (itemsText) {
        return 'आज उधारीवर विकले: ' + itemsText + '.';
      },
      currencySpeakWord: 'रुपये',
      whatsappMessageWithItems: function (name, itemSummaryList, amt) {
        return 'नमस्कार ' + name + ' जी, तुमची उधारी बाकी आहे: ' + itemSummaryList.join(', ') + '. एकूण ₹' + formatNum(amt) + '. कृपया सोयीनुसार जमा करा. धन्यवाद!';
      },
      whatsappMessage: function (name, amt) {
        return 'नमस्कार ' + name + ' जी, आवाज खाता रिमाइंडर: तुमच्या खात्यात ₹' + formatNum(amt) + ' उधारी बाकी आहे. कृपया सोयीनुसार जमा करा. धन्यवाद!';
      },
      reminderBannerDue: function (count, amt) {
        return count + ' ग्राहकांना रिमाइंडर पाठवायचा आहे (₹' + formatNum(amt) + ')';
      },
      reminderBannerEmpty: 'सध्या कोणताही रिमाइंडर बाकी नाही',
      reminderBannerPaused: 'ऑटो रिमाइंडर बंद आहेत',
      quietHoursNote: 'शांत वेळ (सकाळी 9 ते रात्री 8 पर्यंतच रिमाइंडर)',
      recoveredThisWeekLabel: 'या आठवड्यात वसुली',
      phoneLabel: 'WhatsApp / मोबाईल नंबर',
      phoneSaveBtn: 'सेव्ह',
      phoneInvalidError: 'कृपया 10 अंकी योग्य भारतीय नंबर टाका (6–9 ने सुरू)',
      phoneSavedToast: function (name, display) {
        return name + ' चा नंबर सेव्ह झाला: ' + display;
      },
      optOutText: 'या ग्राहकाला रिमाइंडर पाठवू नका',
      snooze3DaysBtn: '3 दिवस पुढे ढकला',
      clearSnoozeBtn: 'स्नूझ काढा',
      snoozedUntilText: function (dateStr) {
        return dateStr + ' पर्यंत पुढे ढकलले';
      },
      tabReminders: 'रिमाइंडर',
      noPastReminders: 'अद्याप कोणताही रिमाइंडर पाठवलेला नाही',
      reminderSentLabel: function (num) {
        return 'रिमाइंडर #' + num;
      },
      dueThenLabel: function (amt) {
        return 'तेव्हा बाकी: ₹' + formatNum(amt);
      },
      queueTitle: 'साप्ताहिक रिमाइंडर यादी',
      settingsTitle: 'रिमाइंडर सेटिंग्ज',
      settingsBtn: 'सेटिंग्ज',
      backToQueueBtn: '← यादीकडे परत',
      queueSubtitle: function (count, amt) {
        return count + ' ग्राहक · एकूण ₹' + formatNum(amt);
      },
      queueEmpty: 'यादी रिकामी आहे — सध्या कोणालाही रिमाइंडर पाठवायचा नाही.',
      neverReminded: 'कधीही पाठवले नाही',
      daysAgoLabel: function (days) {
        return days === 0 ? 'आज पाठवले' : days + ' दिवसांपूर्वी पाठवले';
      },
      sendOneBtn: 'पाठवा',
      snoozeShortBtn: '3 दिवस पुढे',
      addNumberBtn: 'नंबर जोडा',
      sendAllBtn: 'सगळ्यांना रिमाइंडर पाठवा',
      selectAtLeastOne: 'कृपया किमान एक ग्राहक निवडा',
      quietHoursBlockNote: 'सध्या शांत वेळ (रात्री 8 ते सकाळी 9) आहे. सकाळी 9 नंतर पाठवा किंवा सेटिंग्ज बदला.',
      openWhatsAppBtn: 'WhatsApp उघडा',
      sendConfirmPrompt: 'संदेश पाठवला का?',
      sendYesBtn: 'हो, पाठवला',
      sendNoBtn: 'नाही',
      nextCustomerBtn: 'पुढील ग्राहक →',
      doneQueueBtn: 'पूर्ण झाले ✓',
      escalationNotice: function (count) {
        return 'तिसरा+ रिमाइंडर (#' + count + ') — नम्र पण स्पष्ट संदेश';
      },
      missingPhoneHint: 'नंबर सेव्ह नाही — नंबर जोडा किंवा WhatsApp मध्ये निवडा',
      settingAutoLabel: 'साप्ताहिक ऑटो रिमाइंडर',
      settingRepeatLabel: 'दर किती दिवसांनी रिमाइंडर',
      settingMinLabel: 'किमान बाकी रक्कम (₹)',
      settingLangLabel: 'संदेशाची भाषा',
      settingLangAutoOpt: 'अॅपची भाषा',
      settingQuietLabel: 'शांत वेळ (सकाळी 9 ते रात्री 8)',
      settingsBackBtn: 'मागे',
      settingsSaveBtn: 'सेटिंग्ज सेव्ह करा',
      settingsSavedToast: 'रिमाइंडर सेटिंग्ज सेव्ह झाल्या',
      thankYouKicker: 'हिशोब पूर्ण झाला',
      thankYouTitle: function (name) {
        return name + ' यांची संपूर्ण उधारी पूर्ण झाली!';
      },
      thankYouSub: 'ग्राहकाला धन्यवाद संदेश पाठवायचा का?',
      sendThankYouBtn: 'धन्यवाद संदेश पाठवा',
      answerPhoneKicker: 'ग्राहक नंबर',
      answerPhoneSaved: function (name, display) {
        return name + ' चा नंबर सेव्ह: ' + display;
      },
      speakPhoneSaved: function (name) {
        return name + ' यांचा नंबर सेव्ह झाला आहे.';
      },
      speakPhoneInvalid: 'कृपया 10 अंकी योग्य मोबाईल नंबर बोला.',
      answerReminderCountKicker: 'रिमाइंडर यादी',
      answerReminderCountMain: function (count, amt) {
        return count > 0
          ? 'आज ' + count + ' ग्राहकांना रिमाइंडर पाठवायचा आहे (₹' + formatNum(amt) + ')'
          : 'आज कोणालाही रिमाइंडर पाठवायचा नाही';
      },
      openQueueBtn: 'यादी उघडा',
      speakReminderCount: function (count, amt) {
        return count > 0
          ? 'आज ' + count + ' ग्राहकांना रिमाइंडर पाठवायचा आहे, एकूण ' + amt + ' रुपये बाकी आहेत.'
          : 'आज कोणताही रिमाइंडर बाकी नाही.';
      },
      speakOpeningQueue: function (count) {
        return count > 0
          ? count + ' ग्राहकांची रिमाइंडर यादी उघडत आहे.'
          : 'रिमाइंडर यादी रिकामी आहे.';
      },
      exportCsvBtn: 'दैनिक CSV',
      exportCsvToast: function (txCount) {
        return 'दैनिक CSV बॅकअप डाउनलोड झाले (' + txCount + ' व्यवहार)';
      },
      exportCsvEmptyToast: 'डाउनलोड करण्यासाठी कोणतेही व्यवहार नाहीत',
      lastBackupLabel: function (timeStr) {
        return 'शेवटचा बॅकअप: ' + timeStr;
      },
      speakExportCsv: function (txCount) {
        return 'दैनिक हिशोबाची सी एस व्ही फाइल डाउनलोड झाली आहे, एकूण ' + txCount + ' व्यवहार.';
      },
      monthlyHeading: 'मासिक आर्थिक आढावा (मागील 30 दिवस)',
      monthlySub: 'एकूण उधारी, जमा वसुली आणि निव्वळ नफा कल (जमा − उधारी)',
      monthlyRangeLabel: function (startStr, endStr, activeDays) {
        return startStr + ' – ' + endStr + ' · ' + activeDays + ' सक्रिय दिवस';
      },
      monthlyCreditLabel: '30 दिवसांत दिलेली उधारी',
      monthlyPaymentLabel: '30 दिवसांत मिळालेले पैसे',
      monthlyNetLabel: 'निव्वळ नफा कल (जमा − उधारी)',
      monthlyChartCreditPaymentTitle: 'दैनिक उधारी आणि जमा (30 दिवस)',
      monthlyChartNetTrendTitle: 'निव्वळ नफा / रोख प्रवाह कल (30 दिवस)',
      monthlyLegendCredit: 'उधारी',
      monthlyLegendPayment: 'जमा',
      monthlyLegendNetPos: '+ नफा',
      monthlyLegendNetNeg: '− थकबाकी',
      monthlyReadoutHint: 'कोणत्याही दिवसाचा तपशील पाहण्यासाठी बारवर टॅप किंवा होवर करा',
      monthlyReadoutDay: function (day) {
        var sign = day.netFlow > 0 ? '+' : day.netFlow < 0 ? '−' : '';
        return day.shortLabel + ' · उधारी: ₹' + formatNum(day.creditTotal) + ' · जमा: ₹' + formatNum(day.paymentTotal) + ' · निव्वळ: ' + sign + '₹' + formatNum(Math.abs(day.netFlow));
      },
      speakMonthlySummary: function (ov) {
        return 'मागील 30 दिवसांत एकूण ' + ov.totalCredit + ' रुपये उधारी दिली आणि ' + ov.totalPayment + ' रुपये जमा झाले.';
      },
      takePhotoBtn: 'फोटो काढा',
      changePhotoBtn: 'फोटो बदला',
      removePhotoBtn: 'काढा',
      uploadPhotoBtn: 'गॅलरीतून निवडा',
      uploadFallbackBtn: 'फोटो अपलोड',
      capturePhotoBtn: 'फोटो टिपा',
      flipCameraBtn: 'कॅमेरा बदला',
      cameraHint: 'ग्राहकाचा चेहरा वर्तुळात ठेवा',
      cameraDeniedError: 'कॅमेरा परवानगी नाकारली. खालील पर्यायातून फोटो अपलोड करा.',
      cameraUnavailableError: 'या डिव्हाइसवर कॅमेरा उपलब्ध नाही. फोटो अपलोड करा.',
      photoSavedToast: function (name) {
        return name + ' यांचा फोटो सेव्ह झाला';
      },
      photoRemovedToast: function (name) {
        return name + ' यांचा फोटो काढला';
      },
      photoStorageFullToast: 'स्टोरेज भरले आहे — कृपया जुने फोटो किंवा नोंदी काढून टाका',
      photoInvalidFileToast: 'कृपया योग्य फोटो निवडा (JPG/PNG)',
      dailyTargetTitle: 'आजचे वसुली उद्दिष्ट',
      dailyTargetEditBtn: 'उद्दिष्ट बदला',
      dailyTargetSaveBtn: 'सेव्ह',
      dailyTargetCancelBtn: 'रद्द',
      dailyTargetNoGoal: 'दैनिक उद्दिष्ट ठरवण्यासाठी "उद्दिष्ट बदला" दाबा',
      dailyTargetRemaining: function (rem, count) {
        return '₹' + formatNum(rem) + ' बाकी · आज ' + count + ' जमा';
      },
      dailyTargetReached: function (surplus, count) {
        return surplus > 0
          ? 'आजचे उद्दिष्ट पूर्ण! (+₹' + formatNum(surplus) + ' जास्त · ' + count + ' जमा)'
          : 'आजचे उद्दिष्ट पूर्ण! (' + count + ' जमा)';
      },
      dailyTargetSavedToast: function (amt) {
        return 'दैनिक वसुली उद्दिष्ट सेव्ह झाले: ₹' + formatNum(amt);
      },
      dailyTargetInvalidError: 'कृपया योग्य रक्कम टाका (0 किंवा अधिक)',
      dailyTargetAnswerKicker: 'दैनिक वसुली उद्दिष्ट',
      speakDailyTarget: function (collected, target, percent) {
        if (!target) return 'आज एकूण ' + collected + ' रुपये वसुली झाली आहे. सध्या कोणतेही उद्दिष्ट ठरवलेले नाही.';
        return 'आजच्या ' + target + ' रुपयांच्या उद्दिष्टापैकी ' + collected + ' रुपये वसुली झाली आहे, म्हणजे ' + percent + ' टक्के पूर्ण.';
      }
    },

    kn: {
      locale: 'kn-IN',
      langPrefix: 'kn',
      nativeName: 'ಕನ್ನಡ',
      brandTitle: 'ಅವಾಜ್ ಖಾತಾ',
      totalDueLabel: 'ಒಟ್ಟು ಬಾಕಿ ಮೊತ್ತ',
      askTotalText: 'ಕೇಳಿ',
      topItemsTitle: 'ಇಂದಿನ ಪ್ರಮುಖ ಸಾಮಾನುಗಳು',
      askTodayItemsText: 'ಮಾರಾಟ ಕೇಳಿ',
      noTopItemsToday: 'ಇಂದು ಇನ್ನೂ ಯಾವುದೇ ಸಾಮಾನು ಸಾಲವಾಗಿ ಮಾರಾಟವಾಗಿಲ್ಲ',
      noVoiceNote: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ — ಟೈಪ್ ಮಾಡಿ ಮತ್ತು ಪರದೆಯ ಮೇಲೆ ಎಲ್ಲವೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
      customersDueMeta: function (dueCount, clearedCount) {
        return dueCount + ' ಗ್ರಾಹಕರ ಬಾಕಿ · ' + clearedCount + ' ಚುಕ್ತಾ';
      },
      micIdleTitle: 'ಒತ್ತಿ ಮಾತನಾಡಿ',
      micIdleHint: 'ಉದಾ: "ಶರ್ಮಾ ಅವರು 350 ರೂಪಾಯಿ ಸಾಲ ತೆಗೆದುಕೊಂಡರು"',
      micListeningTitle: 'ಕೇಳುತ್ತಿದೆ… ಮಾತನಾಡಿ',
      micListeningHint: 'ನಿಲ್ಲಿಸಲು ಮತ್ತೆ ಒತ್ತಿ',
      micErrorTitle: 'ಮೈಕ್ ಲಭ್ಯವಿಲ್ಲ',
      micUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲವಿಲ್ಲ. ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micDenied: 'ಮೈಕ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ದಾಖಲಿಸಿ.',
      micNoSpeech: 'ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಮಾತನಾಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micFailed: 'ಮೈಕ್ ದೋಷವಾಗಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      typingPlaceholder: 'ಮಾತನಾಡಲು ಸಾಧ್ಯವಿಲ್ಲವೇ? ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ…',
      typingSubmit: 'ಸೇರಿಸಿ',
      sampleCreditItems: 'ಶರ್ಮಾ ಅವರು 2 ಕೆಜಿ ಅಕ್ಕಿ 100 ಮತ್ತು 1 ಪ್ಯಾಕೆಟ್ ಉಪ್ಪು 20 ಸಾಲ ತೆಗೆದುಕೊಂಡರು',
      samplePayment: 'ಮೀನಾ ಅವರು 200 ಹಿಂದಿರುಗಿಸಿದರು',
      sampleQueryItems: 'ಇಂದು ಏನೇನು ಮಾರಾಟವಾಯಿತು?',
      sampleCreditBtn: '+ ಅಕ್ಕಿ 100, ಉಪ್ಪು 20',
      samplePaymentBtn: '− ಮೀನಾ 200',
      sampleQueryBtn: '? ಇಂದಿನ ಮಾರಾಟ',
      quickAddCreditTemplate: function (name) {
        return name + ' ಅವರು 1 ಕೆಜಿ ಅಕ್ಕಿ 60 ಸಾಲ ತೆಗೆದುಕೊಂಡರು';
      },
      quickAddPaymentTemplate: function (name) {
        return name + ' ಅವರು 100 ಹಿಂದಿರುಗಿಸಿದರು';
      },
      todayWord: 'ಇಂದು',
      ledgerHeading: 'ಗ್ರಾಹಕರ ಖಾತೆ',
      searchPlaceholder: 'ಗ್ರಾಹಕರನ್ನು ಹುಡುಕಿ…',
      filterAll: 'ಎಲ್ಲಾ',
      filterDue: 'ಬಾಕಿ',
      filterCleared: 'ಚುಕ್ತಾ',
      resetDemo: 'ಡೆಮೊ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
      noCustomers: 'ಯಾವುದೇ ಗ್ರಾಹಕರು ಸಿಗಲಿಲ್ಲ',
      entriesWord: 'ದಾಖಲೆಗಳು',
      entryWord: 'ದಾಖಲೆ',
      itemsCountLabel: function (n) {
        return n + ' ವಸ್ತುಗಳು';
      },
      dueWord: 'ಬಾಕಿ',
      clearedWord: 'ಚುಕ್ತಾ',
      advanceWord: 'ಮುಂಗಡ',
      whatsappShort: 'ರಿಮೈಂಡರ್',
      whatsappDetail: 'WhatsApp ರಿಮೈಂಡರ್',
      creditLabel: 'ಸಾಲ ನೀಡಲಾಗಿದೆ',
      paymentLabel: 'ಹಣ ಪಾವತಿ',
      creditTypeShort: 'ಸಾಲ',
      paymentTypeShort: 'ಪಾವತಿ',
      newCustomerNote: 'ಹೊಸ ಗ್ರಾಹಕರನ್ನು ಖಾತೆಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ',
      balancePreview: function (curr, next) {
        return 'ಪ್ರಸ್ತುತ ಬಾಕಿ: ₹' + curr + ' → ಹೊಸ ಬಾಕಿ: ₹' + next;
      },
      confirmItemsHeading: 'ವಸ್ತುಗಳ ಪಟ್ಟಿ (ಬದಲಾಯಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ)',
      qtyFieldLabel: 'ಪ್ರಮಾಣ',
      priceFieldLabel: '₹ ಬೆಲೆ',
      enterPriceHint: 'ಬೆಲೆ ನಮೂದಿಸಿ',
      mismatchNote: function (spoken, sum) {
        return 'ಹೇಳಿದ ಒಟ್ಟು ₹' + formatNum(spoken) + ' ವಸ್ತುಗಳ ಮೊತ್ತ ₹' + formatNum(sum) + ' ಗಿಂತ ಭಿನ್ನವಾಗಿದೆ — ₹' + formatNum(sum) + ' ಬಳಸಲಾಗಿದೆ.';
      },
      missingNameLabel: 'ಗ್ರಾಹಕರ ಹೆಸರನ್ನು ಬರೆಯಿರಿ ಅಥವಾ ಆಯ್ಕೆ ಮಾಡಿ',
      needCustomerName: 'ದಯವಿಟ್ಟು ಗ್ರಾಹಕರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
      cancelBtn: 'ರದ್ದುಮಾಡಿ',
      saveBtn: 'ಉಳಿಸಿ',
      addCreditBtn: '+ ಸಾಲ',
      addPaymentBtn: '− ಪಾವತಿ',
      tabHistory: 'ವಹಿವಾಟು ಇತಿಹಾಸ',
      tabItems: 'ವಸ್ತುಗಳು',
      noHistory: 'ಇನ್ನೂ ಯಾವುದೇ ವಹಿವಾಟುಗಳಿಲ್ಲ',
      noCustomerItems: 'ಇನ್ನೂ ಯಾವುದೇ ವಸ್ತುಗಳ ದಾಖಲೆ ಇಲ್ಲ',
      timesTaken: function (times, totalQty, unit) {
        return times + ' ಬಾರಿ · ಒಟ್ಟು ' + totalQty + (unit ? ' ' + unit : '');
      },
      deleteEntryLabel: 'ದಾಖಲೆ ಅಳಿಸಿ',
      deleteItemLabel: 'ವಸ್ತು ತೆಗೆಯಿರಿ',
      savedToast: function (name, amt) {
        return 'ಉಳಿಸಲಾಗಿದೆ: ' + name + ' · ₹' + amt;
      },
      deletedToast: 'ದಾಖಲೆ ಅಳಿಸಲಾಗಿದೆ',
      resetToast: 'ಡೆಮೊ ಡೇಟಾ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      unknownTitle: 'ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ',
      unknownSub: 'ಉದಾ: "ಶರ್ಮಾ ಅವರು 350 ರೂಪಾಯಿ ಸಾಲ ತೆಗೆದುಕೊಂಡರು" ಅಥವಾ "ಮೀನಾ ಅವರು 200 ಹಿಂದಿರುಗಿಸಿದರು"',
      answerTotalKicker: 'ಒಟ್ಟು ಲೆಕ್ಕ',
      answerTotalMain: function (amt) {
        return 'ಒಟ್ಟು ಸಾಲ ಬಾಕಿ: ₹' + formatNum(amt);
      },
      answerTotalSub: function (count) {
        return count + ' ಗ್ರಾಹಕರ ಬಾಕಿ ಉಳಿದಿದೆ';
      },
      answerCustomerKicker: 'ಗ್ರಾಹಕರ ಲೆಕ್ಕ',
      answerCustomerDue: function (name, amt) {
        return name + ' ಅವರ ಬಾಕಿ ₹' + formatNum(amt) + ' ಇದೆ';
      },
      answerCustomerCleared: function (name) {
        return name + ' ಅವರ ಲೆಕ್ಕ ಚುಕ್ತಾ ಆಗಿದೆ (₹0 ಬಾಕಿ)';
      },
      answerNotFound: function (name) {
        return '"' + name + '" ಹೆಸರಿನ ಗ್ರಾಹಕರು ಸಿಗಲಿಲ್ಲ';
      },
      answerCustomerItemsKicker: 'ಗ್ರಾಹಕರ ವಸ್ತುಗಳು',
      answerCustomerItemsMain: function (name) {
        return name + ' ತೆಗೆದುಕೊಂಡ ಇತ್ತೀಚಿನ ವಸ್ತುಗಳು';
      },
      answerCustomerNoItems: function (name) {
        return name + ' ಅವರ ಖಾತೆಯಲ್ಲಿ ವಸ್ತುಗಳ ವಿವರ ಇಲ್ಲ.';
      },
      answerTodayItemsKicker: 'ಇಂದಿನ ಮಾರಾಟ',
      answerTodayItemsMain: 'ಇಂದು ಸಾಲವಾಗಿ ಮಾರಾಟವಾದ ವಸ್ತುಗಳು',
      answerTodayNoItems: 'ಇಂದು ಇನ್ನೂ ಯಾವುದೇ ವಸ್ತು ಸಾಲವಾಗಿ ಮಾರಾಟವಾಗಿಲ್ಲ.',
      viewHistoryBtn: 'ಇತಿಹಾಸ ನೋಡಿ',
      speakTotalAnswer: function (amt, count) {
        return 'ಇಂದು ಒಟ್ಟು ' + amt + ' ರೂಪಾಯಿ ಬಾಕಿ ಇದೆ, ' + count + ' ಗ್ರಾಹಕರಿಂದ.';
      },
      speakCustomerDue: function (name, amt) {
        return name + ' ಅವರ ' + amt + ' ರೂಪಾಯಿ ಬಾಕಿ ಇದೆ.';
      },
      speakCustomerCleared: function (name) {
        return name + ' ಅವರ ಸಂಪೂರ್ಣ ಲೆಕ್ಕ ಚುಕ್ತಾ ಆಗಿದೆ.';
      },
      speakNotFound: function (name) {
        return name + ' ಹೆಸರಿನ ಗ್ರಾಹಕರು ಸಿಗಲಿಲ್ಲ.';
      },
      speakConfirmCredit: function (name, amt) {
        return (name ? name + ' ಅವರ, ' : '') + amt + ' ರೂಪಾಯಿ ಸಾಲ. ಉಳಿಸಬೇಕೇ?';
      },
      speakConfirmItemsCredit: function (name, items, amt) {
        var prefix = name ? name + ' ಅವರ, ' : '';
        var parts = items.map(function (it) {
          return it.qty + (it.unit ? ' ' + it.unit : '') + ' ' + it.name;
        });
        if (amt === null) return prefix + parts.join(', ') + '. ದಯವಿಟ್ಟು ಬೆಲೆ ನಮೂದಿಸಿ.';
        return prefix + parts.join(', ') + ', ಒಟ್ಟು ' + amt + ' ರೂಪಾಯಿ.';
      },
      speakConfirmPayment: function (name, amt) {
        return (name ? name + ' ಅವರ, ' : '') + amt + ' ರೂಪಾಯಿ ಪಾವತಿ. ಉಳಿಸಬೇಕೇ?';
      },
      speakCustomerItems: function (name, itemsText) {
        return name + ' ತೆಗೆದುಕೊಂಡಿದ್ದು: ' + itemsText + '.';
      },
      speakTodayItems: function (itemsText) {
        return 'ಇಂದು ಸಾಲವಾಗಿ ಮಾರಾಟವಾದದ್ದು: ' + itemsText + '.';
      },
      currencySpeakWord: 'ರೂಪಾಯಿ',
      whatsappMessageWithItems: function (name, itemSummaryList, amt) {
        return 'ನಮಸ್ಕಾರ ' + name + ' ಅವರೇ, ನಿಮ್ಮ ಸಾಲ ಬಾಕಿ ಇದೆ: ' + itemSummaryList.join(', ') + '. ಒಟ್ಟು ₹' + formatNum(amt) + '. ದಯವಿಟ್ಟು ಅನುಕೂಲವಾದಾಗ ಪಾವತಿಸಿ. ಧನ್ಯವಾದಗಳು!';
      },
      whatsappMessage: function (name, amt) {
        return 'ನಮಸ್ಕಾರ ' + name + ' ಅವರೇ, ಅವಾಜ್ ಖಾತಾ ರಿಮೈಂಡರ್: ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ₹' + formatNum(amt) + ' ಬಾಕಿ ಇದೆ. ದಯವಿಟ್ಟು ಅನುಕೂಲವಾದಾಗ ಪಾವತಿಸಿ. ಧನ್ಯವಾದಗಳು!';
      },
      reminderBannerDue: function (count, amt) {
        return count + ' ಗ್ರಾಹಕರಿಗೆ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಬೇಕು (₹' + formatNum(amt) + ')';
      },
      reminderBannerEmpty: 'ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ರಿಮೈಂಡರ್ ಬಾಕಿ ಇಲ್ಲ',
      reminderBannerPaused: 'ಆಟೋ ರಿಮೈಂಡರ್‌ಗಳು ಆಫ್ ಆಗಿವೆ',
      quietHoursNote: 'ನಿಶ್ಯಬ್ದ ಸಮಯ (ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8 ರವರೆಗೆ ಮಾತ್ರ)',
      recoveredThisWeekLabel: 'ಈ ವಾರದ ವಸೂಲಾತಿ',
      phoneLabel: 'WhatsApp / ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      phoneSaveBtn: 'ಉಳಿಸಿ',
      phoneInvalidError: 'ದಯವಿಟ್ಟು 10 ಅಂಕಿಯ ಸರಿಯಾದ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (6–9 ರಿಂದ ಆರಂಭ)',
      phoneSavedToast: function (name, display) {
        return name + ' ಸಂಖ್ಯೆ ಉಳಿಸಲಾಗಿದೆ: ' + display;
      },
      optOutText: 'ಈ ಗ್ರಾಹಕರಿಗೆ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಬೇಡಿ',
      snooze3DaysBtn: '3 ದಿನ ಮುಂದೂಡಿ',
      clearSnoozeBtn: 'ಸ್ನೂಜ್ ತೆಗೆಯಿರಿ',
      snoozedUntilText: function (dateStr) {
        return dateStr + ' ವರೆಗೆ ಮುಂದೂಡಲಾಗಿದೆ';
      },
      tabReminders: 'ರಿಮೈಂಡರ್‌ಗಳು',
      noPastReminders: 'ಇನ್ನೂ ಯಾವುದೇ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಿಲ್ಲ',
      reminderSentLabel: function (num) {
        return 'ರಿಮೈಂಡರ್ #' + num;
      },
      dueThenLabel: function (amt) {
        return 'ಆಗ ಬಾಕಿ: ₹' + formatNum(amt);
      },
      queueTitle: 'ವಾರದ ರಿಮೈಂಡರ್ ಪಟ್ಟಿ',
      settingsTitle: 'ರಿಮೈಂಡರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      settingsBtn: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      backToQueueBtn: '← ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ',
      queueSubtitle: function (count, amt) {
        return count + ' ಗ್ರಾಹಕರು · ಒಟ್ಟು ₹' + formatNum(amt);
      },
      queueEmpty: 'ಪಟ್ಟಿ ಖಾಲಿಯಾಗಿದೆ — ಸದ್ಯಕ್ಕೆ ಯಾರಿಗೂ ರಿಮೈಂಡರ್ ಬಾಕಿ ಇಲ್ಲ.',
      neverReminded: 'ಹಿಂದೆ ಕಳುಹಿಸಿಲ್ಲ',
      daysAgoLabel: function (days) {
        return days === 0 ? 'ಇಂದು ಕಳುಹಿಸಲಾಗಿದೆ' : days + ' ದಿನಗಳ ಹಿಂದೆ';
      },
      sendOneBtn: 'ಕಳುಹಿಸಿ',
      snoozeShortBtn: '3 ದಿನ ಮುಂದೂಡಿ',
      addNumberBtn: 'ಸಂಖ್ಯೆ ಸೇರಿಸಿ',
      sendAllBtn: 'ಎಲ್ಲರಿಗೂ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಿ',
      selectAtLeastOne: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಬ್ಬ ಗ್ರಾಹಕರನ್ನು ಆಯ್ಕೆ ಮಾಡಿ',
      quietHoursBlockNote: 'ಈಗ ನಿಶ್ಯಬ್ದ ಸಮಯ (ರಾತ್ರಿ 8 – ಬೆಳಿಗ್ಗೆ 9). ಬೆಳಿಗ್ಗೆ 9 ರ ನಂತರ ಕಳುಹಿಸಿ ಅಥವಾ ಸೆಟ್ಟಿಂಗ್ ಬದಲಾಯಿಸಿ.',
      openWhatsAppBtn: 'WhatsApp ತೆರೆಯಿರಿ',
      sendConfirmPrompt: 'ಸಂದೇಶ ಕಳುಹಿಸಿದಿರಾ?',
      sendYesBtn: 'ಹೌದು, ಕಳುಹಿಸಿದೆ',
      sendNoBtn: 'ಇಲ್ಲ',
      nextCustomerBtn: 'ಮುಂದಿನ ಗ್ರಾಹಕ →',
      doneQueueBtn: 'ಪೂರ್ಣಗೊಂಡಿದೆ ✓',
      escalationNotice: function (count) {
        return '3ನೇ+ ರಿಮೈಂಡರ್ (#' + count + ') — ವಿನಮ್ರ ಆದರೆ ಸ್ಪಷ್ಟ ಸಂದೇಶ';
      },
      missingPhoneHint: 'ಸಂಖ್ಯೆ ಇಲ್ಲ — ಕೆಳಗೆ ಸೇರಿಸಿ ಅಥವಾ WhatsApp ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿ',
      settingAutoLabel: 'ವಾರದ ಆಟೋ ರಿಮೈಂಡರ್',
      settingRepeatLabel: 'ಪ್ರತಿ ಎಷ್ಟು ದಿನಕ್ಕೊಮ್ಮೆ ರಿಮೈಂಡರ್',
      settingMinLabel: 'ಕನಿಷ್ಠ ಬಾಕಿ ಮೊತ್ತ (₹)',
      settingLangLabel: 'ಸಂದೇಶದ ಭಾಷೆ',
      settingLangAutoOpt: 'ಆ್ಯಪ್ ಭಾಷೆ',
      settingQuietLabel: 'ನಿಶ್ಯಬ್ದ ಸಮಯ (ಬೆಳಿಗ್ಗೆ 9 – ರಾತ್ರಿ 8)',
      settingsBackBtn: 'ಹಿಂದೆ',
      settingsSaveBtn: 'ಸೆಟ್ಟಿಂಗ್ ಉಳಿಸಿ',
      settingsSavedToast: 'ರಿಮೈಂಡರ್ ಸೆಟ್ಟಿಂಗ್ ಉಳಿಸಲಾಗಿದೆ',
      thankYouKicker: 'ಬಾಕಿ ಚುಕ್ತಾ',
      thankYouTitle: function (name) {
        return name + ' ಅವರ ಪೂರ್ಣ ಬಾಕಿ ತೀರಿದೆ!';
      },
      thankYouSub: 'WhatsApp ನಲ್ಲಿ ಧನ್ಯವಾದ ಸಂದೇಶ ಕಳುಹಿಸಬೇಕೇ?',
      sendThankYouBtn: 'ಧನ್ಯವಾದ ಸಂದೇಶ ಕಳುಹಿಸಿ',
      answerPhoneKicker: 'ಗ್ರಾಹಕರ ಸಂಖ್ಯೆ',
      answerPhoneSaved: function (name, display) {
        return name + ' ಸಂಖ್ಯೆ ಉಳಿಸಲಾಗಿದೆ: ' + display;
      },
      speakPhoneSaved: function (name) {
        return name + ' ಅವರ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಲಾಗಿದೆ.';
      },
      speakPhoneInvalid: 'ದಯವಿಟ್ಟು 10 ಅಂಕಿಯ ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಹೇಳಿ.',
      answerReminderCountKicker: 'ರಿಮೈಂಡರ್ ಪಟ್ಟಿ',
      answerReminderCountMain: function (count, amt) {
        return count > 0
          ? 'ಇಂದು ' + count + ' ಜನರಿಗೆ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಬೇಕು (₹' + formatNum(amt) + ')'
          : 'ಇಂದು ಯಾರಿಗೂ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಬೇಕಾಗಿಲ್ಲ';
      },
      openQueueBtn: 'ಪಟ್ಟಿ ತೆರೆಯಿರಿ',
      speakReminderCount: function (count, amt) {
        return count > 0
          ? 'ಇಂದು ' + count + ' ಗ್ರಾಹಕರಿಗೆ ರಿಮೈಂಡರ್ ಕಳುಹಿಸಬೇಕು, ಒಟ್ಟು ' + amt + ' ರೂಪಾಯಿ ಬಾಕಿ ಇದೆ.'
          : 'ಇಂದು ಯಾವುದೇ ರಿಮೈಂಡರ್ ಬಾಕಿ ಇಲ್ಲ.';
      },
      speakOpeningQueue: function (count) {
        return count > 0
          ? count + ' ಗ್ರಾಹಕರ ರಿಮೈಂಡರ್ ಪಟ್ಟಿಯನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ.'
          : 'ರಿಮೈಂಡರ್ ಪಟ್ಟಿ ಖಾಲಿಯಾಗಿದೆ.';
      },
      exportCsvBtn: 'ದೈನಂದಿನ CSV',
      exportCsvToast: function (txCount) {
        return 'ದೈನಂದಿನ CSV ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ (' + txCount + ' ವಹಿವಾಟುಗಳು)';
      },
      exportCsvEmptyToast: 'ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಯಾವುದೇ ವಹಿವಾಟುಗಳಿಲ್ಲ',
      lastBackupLabel: function (timeStr) {
        return 'ಕೊನೆಯ ಬ್ಯಾಕಪ್: ' + timeStr;
      },
      speakExportCsv: function (txCount) {
        return 'ದೈನಂದಿನ ಸಾರಾಂಶದ ಸಿ ಎಸ್ ವಿ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ, ಒಟ್ಟು ' + txCount + ' ವಹಿವಾಟುಗಳು.';
      },
      monthlyHeading: 'ಮಾಸಿಕ ಆರ್ಥಿಕ ಸಾರಾಂಶ (ಕಳೆದ 30 ದಿನಗಳು)',
      monthlySub: 'ಒಟ್ಟು ಸಾಲ, ಪಾವತಿ ಸ್ವೀಕೃತಿ ಮತ್ತು ನಿವ್ವಳ ಲಾಭ ಪ್ರವೃತ್ತಿ (ಪಾವತಿ − ಸಾಲ)',
      monthlyRangeLabel: function (startStr, endStr, activeDays) {
        return startStr + ' – ' + endStr + ' · ' + activeDays + ' ಸಕ್ರಿಯ ದಿನಗಳು';
      },
      monthlyCreditLabel: '30 ದಿನಗಳಲ್ಲಿ ನೀಡಿದ ಸಾಲ',
      monthlyPaymentLabel: '30 ದಿನಗಳಲ್ಲಿ ಬಂದ ಪಾವತಿ',
      monthlyNetLabel: 'ನಿವ್ವಳ ಲಾಭ ಪ್ರವೃತ್ತಿ (ಪಾವತಿ − ಸಾಲ)',
      monthlyChartCreditPaymentTitle: 'ದೈನಂದಿನ ಸಾಲ ಮತ್ತು ಪಾವತಿ (30 ದಿನ)',
      monthlyChartNetTrendTitle: 'ನಿವ್ವಳ ಲಾಭ / ನಗದು ಹರಿವು ಪ್ರವೃತ್ತಿ (30 ದಿನ)',
      monthlyLegendCredit: 'ಸಾಲ',
      monthlyLegendPayment: 'ಪಾವತಿ',
      monthlyLegendNetPos: '+ ಲಾಭ',
      monthlyLegendNetNeg: '− ಬಾಕಿ',
      monthlyReadoutHint: 'ವಿವರ ನೋಡಲು ಯಾವುದೇ ದಿನದ ಬಾರ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಅಥವಾ ಹೋವರ್ ಮಾಡಿ',
      monthlyReadoutDay: function (day) {
        var sign = day.netFlow > 0 ? '+' : day.netFlow < 0 ? '−' : '';
        return day.shortLabel + ' · ಸಾಲ: ₹' + formatNum(day.creditTotal) + ' · ಪಾವತಿ: ₹' + formatNum(day.paymentTotal) + ' · ನಿವ್ವಳ: ' + sign + '₹' + formatNum(Math.abs(day.netFlow));
      },
      speakMonthlySummary: function (ov) {
        return 'ಕಳೆದ 30 ದಿನಗಳಲ್ಲಿ ಒಟ್ಟು ' + ov.totalCredit + ' ರೂಪಾಯಿ ಸಾಲ ನೀಡಲಾಗಿದೆ ಮತ್ತು ' + ov.totalPayment + ' ರೂಪಾಯಿ ಪಾವತಿ ಬಂದಿದೆ.';
      },
      takePhotoBtn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
      changePhotoBtn: 'ಫೋಟೋ ಬದಲಿಸಿ',
      removePhotoBtn: 'ತೆಗೆಯಿರಿ',
      uploadPhotoBtn: 'ಗ್ಯಾಲರಿಯಿಂದ ಆರಿಸಿ',
      uploadFallbackBtn: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್',
      capturePhotoBtn: 'ಫೋಟೋ ಕ್ಲಿಕ್ ಮಾಡಿ',
      flipCameraBtn: 'ಕ್ಯಾಮೆರಾ ಬದಲಿಸಿ',
      cameraHint: 'ಗ್ರಾಹಕರ ಮುಖವನ್ನು ವೃತ್ತದಲ್ಲಿ ಇರಿಸಿ',
      cameraDeniedError: 'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಕೆಳಗೆ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
      cameraUnavailableError: 'ಈ ಸಾಧನದಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ. ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
      photoSavedToast: function (name) {
        return name + ' ಅವರ ಫೋಟೋ ಉಳಿಸಲಾಗಿದೆ';
      },
      photoRemovedToast: function (name) {
        return name + ' ಅವರ ಫೋಟೋ ತೆಗೆಯಲಾಗಿದೆ';
      },
      photoStorageFullToast: 'ಸ್ಟೋರೇಜ್ ತುಂಬಿದೆ — ಹಳೆಯ ಫೋಟೋ ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ',
      photoInvalidFileToast: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ (JPG/PNG)',
      dailyTargetTitle: 'ಇಂದಿನ ವಸೂಲಾತಿ ಗುರಿ',
      dailyTargetEditBtn: 'ಗುರಿ ಬದಲಿಸಿ',
      dailyTargetSaveBtn: 'ಉಳಿಸಿ',
      dailyTargetCancelBtn: 'ರದ್ದು',
      dailyTargetNoGoal: 'ದೈನಂದಿನ ಗುರಿ ಹೊಂದಿಸಲು "ಗುರಿ ಬದಲಿಸಿ" ಒತ್ತಿ',
      dailyTargetRemaining: function (rem, count) {
        return '₹' + formatNum(rem) + ' ಬಾಕಿ · ಇಂದು ' + count + ' ಪಾವತಿ';
      },
      dailyTargetReached: function (surplus, count) {
        return surplus > 0
          ? 'ಇಂದಿನ ಗುರಿ ತಲುಪಿದೆ! (+₹' + formatNum(surplus) + ' ಹೆಚ್ಚು · ' + count + ' ಪಾವತಿ)'
          : 'ಇಂದಿನ ಗುರಿ ತಲುಪಿದೆ! (' + count + ' ಪಾವತಿ)';
      },
      dailyTargetSavedToast: function (amt) {
        return 'ದೈನಂದಿನ ವಸೂಲಾತಿ ಗುರಿ ಉಳಿಸಲಾಗಿದೆ: ₹' + formatNum(amt);
      },
      dailyTargetInvalidError: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ (0 ಅಥವಾ ಹೆಚ್ಚು)',
      dailyTargetAnswerKicker: 'ದೈನಂದಿನ ವಸೂಲಾತಿ ಗುರಿ',
      speakDailyTarget: function (collected, target, percent) {
        if (!target) return 'ಇಂದು ಒಟ್ಟು ' + collected + ' ರೂಪಾಯಿ ವಸೂಲಾಗಿದೆ. ಯಾವುದೇ ಗುರಿ ಹೊಂದಿಸಿಲ್ಲ.';
        return 'ಇಂದಿನ ' + target + ' ರೂಪಾಯಿ ಗುರಿಯಲ್ಲಿ ' + collected + ' ರೂಪಾಯಿ ವಸೂಲಾಗಿದೆ, ಅಂದರೆ ಶೇಕಡಾ ' + percent + ' ಪೂರ್ಣ.';
      }
    }
  };

  function hoursAgoTodaySafe(h) {
    var now = new Date();
    var startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 0, 0).getTime();
    var candidate = Date.now() - h * 3600 * 1000;
    return Math.max(startOfDay + 60000, candidate);
  }

  function hoursAgo(h) {
    return Date.now() - h * 3600 * 1000;
  }

  function daysAgo(d) {
    return Date.now() - d * 24 * 3600 * 1000;
  }

  function itemsTotal(items) {
    if (!Array.isArray(items) || items.length === 0) return 0;
    var sum = 0;
    for (var i = 0; i < items.length; i++) {
      var p = items[i] && items[i].price !== null && items[i].price !== undefined
        ? Number(items[i].price)
        : 0;
      if (isFinite(p) && p > 0) sum += p;
    }
    return Math.round(sum * 100) / 100;
  }

  function formatItem(item) {
    if (!item) return '';
    var prefixParts = [];
    if (item.qty !== null && item.qty !== undefined) prefixParts.push(String(item.qty));
    if (item.unit) prefixParts.push(String(item.unit));
    if (item.name) prefixParts.push(String(item.name));
    var label = prefixParts.join(' ');
    if (item.price !== null && item.price !== undefined && isFinite(Number(item.price))) {
      return label + ' · ₹' + formatNum(item.price);
    }
    return label;
  }

  function formatItemCompact(item) {
    if (!item) return '';
    var prefixParts = [];
    if (item.qty !== null && item.qty !== undefined) prefixParts.push(String(item.qty));
    if (item.unit) prefixParts.push(String(item.unit));
    if (item.name) prefixParts.push(String(item.name));
    var label = prefixParts.join(' ');
    if (item.price !== null && item.price !== undefined && isFinite(Number(item.price))) {
      return label + ' ₹' + formatNum(item.price);
    }
    return label;
  }

  function createDemoData() {
    return [
      {
        id: 'cust_sharma',
        name: 'Sharma',
        phone: '9876543210',
        lastRemindedAt: daysAgo(9),
        remindCount: 2,
        snoozeUntil: null,
        optOut: false,
        reminders: [
          { id: 'rem_101', d: daysAgo(17), amountDue: 850 },
          { id: 'rem_102', d: daysAgo(9), amountDue: 850 }
        ],
        entries: [
          {
            id: 'tx_100a',
            t: 'credit',
            a: 700,
            d: daysAgo(25),
            items: [
              { name: 'Atta', qty: 10, unit: 'kg', price: 420 },
              { name: 'Dal', qty: 2, unit: 'kg', price: 280 }
            ],
            note: '10 kg atta, 2 kg dal'
          },
          {
            id: 'tx_100b',
            t: 'payment',
            a: 700,
            d: daysAgo(20),
            items: [],
            note: 'Sharma ji ne 700 wapas diye'
          },
          {
            id: 'tx_101',
            t: 'credit',
            a: 850,
            d: hoursAgo(30),
            items: [
              { name: 'Atta', qty: 10, unit: 'kg', price: 420 },
              { name: 'Dal', qty: 2, unit: 'kg', price: 280 },
              { name: 'Tel', qty: 1, unit: 'L', price: 150 }
            ],
            note: '10 kg atta, 2 kg dal, 1 L tel'
          },
          {
            id: 'tx_102',
            t: 'credit',
            a: 400,
            d: hoursAgoTodaySafe(2),
            items: [
              { name: 'Chawal', qty: 4, unit: 'kg', price: 320 },
              { name: 'Cheeni', qty: 2, unit: 'kg', price: 80 }
            ],
            note: 'Sharma ji ne 4 kilo chawal 320 aur 2 kilo cheeni 80 ka udhaar liya'
          }
        ]
      },
      {
        id: 'cust_meena',
        name: 'Meena',
        phone: '9820112233',
        lastRemindedAt: daysAgo(8),
        remindCount: 1,
        snoozeUntil: null,
        optOut: false,
        reminders: [
          { id: 'rem_201', d: daysAgo(8), amountDue: 980 }
        ],
        entries: [
          {
            id: 'tx_200a',
            t: 'credit',
            a: 550,
            d: daysAgo(27),
            items: [{ name: 'Chawal', qty: 5, unit: 'kg', price: 350 }, { name: 'Cheeni', qty: 4, unit: 'kg', price: 200 }],
            note: '5 kg chawal, 4 kg cheeni'
          },
          {
            id: 'tx_200b',
            t: 'payment',
            a: 550,
            d: daysAgo(23),
            items: [],
            note: 'Meena ne 550 wapas diye'
          },
          {
            id: 'tx_201',
            t: 'credit',
            a: 980,
            d: hoursAgoTodaySafe(3),
            items: [
              { name: 'Tel', qty: 2, unit: 'L', price: 320 },
              { name: 'Chawal', qty: 5, unit: 'kg', price: 350 },
              { name: 'Chai Patti', qty: 1, unit: 'packet', price: 160 },
              { name: 'Sabun', qty: 4, unit: '', price: 150 }
            ],
            note: '2 L tel, 5 kg chawal, 1 packet chai patti, 4 sabun'
          },
          {
            id: 'tx_202',
            t: 'payment',
            a: 300,
            d: hoursAgoTodaySafe(1),
            items: [],
            note: 'Meena ne 300 wapas diye'
          }
        ]
      },
      {
        id: 'cust_ramesh',
        name: 'Ramesh',
        phone: '9741234567',
        lastRemindedAt: null,
        remindCount: 0,
        snoozeUntil: null,
        optOut: false,
        reminders: [],
        entries: [
          {
            id: 'tx_300a',
            t: 'credit',
            a: 320,
            d: daysAgo(12),
            items: [{ name: 'Tel', qty: 2, unit: 'L', price: 320 }],
            note: '2 L tel'
          },
          {
            id: 'tx_300b',
            t: 'payment',
            a: 320,
            d: daysAgo(10),
            items: [],
            note: 'Ramesh ne 320 jama kiye'
          },
          {
            id: 'tx_301',
            t: 'credit',
            a: 540,
            d: hoursAgoTodaySafe(1.5),
            items: [
              { name: 'Ghee', qty: 1, unit: 'kg', price: 450 },
              { name: 'Namak', qty: 2, unit: 'packet', price: 40 },
              { name: 'Biscuit', qty: 5, unit: '', price: 50 }
            ],
            note: '1 kg ghee 450, 2 packet namak 40, 5 biscuit 50'
          }
        ]
      },
      {
        id: 'cust_vikram',
        name: 'Vikram',
        phone: '',
        lastRemindedAt: null,
        remindCount: 0,
        snoozeUntil: null,
        optOut: false,
        reminders: [],
        entries: [
          {
            id: 'tx_400a',
            t: 'credit',
            a: 450,
            d: daysAgo(22),
            items: [],
            note: 'Kirana supplies'
          },
          {
            id: 'tx_400b',
            t: 'payment',
            a: 450,
            d: daysAgo(18),
            items: [],
            note: 'Vikram paid 450'
          },
          {
            id: 'tx_401',
            t: 'credit',
            a: 500,
            d: hoursAgo(26),
            items: [],
            note: 'Monthly kirana balance'
          },
          {
            id: 'tx_402',
            t: 'payment',
            a: 150,
            d: hoursAgo(4),
            items: [],
            note: 'Vikram ne dedh sau jama kiye'
          }
        ]
      },
      {
        id: 'cust_sunita',
        name: 'Sunita',
        phone: '9911223344',
        lastRemindedAt: daysAgo(10),
        remindCount: 1,
        snoozeUntil: null,
        optOut: false,
        reminders: [
          { id: 'rem_501', d: daysAgo(10), amountDue: 400 }
        ],
        entries: [
          {
            id: 'tx_500a',
            t: 'credit',
            a: 600,
            d: daysAgo(16),
            items: [],
            note: 'Weekly ration'
          },
          {
            id: 'tx_500b',
            t: 'payment',
            a: 600,
            d: daysAgo(13),
            items: [],
            note: 'Sunita paid 600'
          },
          {
            id: 'tx_501',
            t: 'credit',
            a: 400,
            d: hoursAgo(48),
            items: [],
            note: 'Old balance'
          },
          {
            id: 'tx_502',
            t: 'payment',
            a: 400,
            d: hoursAgo(2),
            items: [],
            note: 'Sunita ne 400 wapas diye'
          }
        ]
      }
    ];
  }

  function migrateItem(it) {
    if (!it || typeof it.name !== 'string') return null;
    var qty = Number(it.qty);
    var price = Number(it.price);
    if (!isFinite(qty) || qty <= 0) qty = 1;
    if (!isFinite(price) || price <= 0) return null;
    return {
      name: it.name,
      qty: Math.round(qty * 100) / 100,
      unit: typeof it.unit === 'string' ? it.unit : '',
      price: Math.round(price * 100) / 100
    };
  }

  function migrateEntry(rawEntry, idx) {
    if (!rawEntry || typeof rawEntry !== 'object') return null;
    var rawType = rawEntry.t || rawEntry.type;
    var normalizedType = null;
    if (rawType === 'credit' || rawType === 'c') normalizedType = 'credit';
    else if (rawType === 'payment' || rawType === 'p') normalizedType = 'payment';
    if (!normalizedType) return null;

    var rawAmt = rawEntry.a !== undefined ? rawEntry.a : rawEntry.amount;
    var amt = Number(rawAmt);
    if (!isFinite(amt) || amt <= 0) return null;

    var rawDate = rawEntry.d !== undefined ? rawEntry.d : rawEntry.createdAt;
    var dateMs = Number(rawDate);
    if (!isFinite(dateMs) || dateMs <= 0) dateMs = Date.now();

    var items = [];
    if (Array.isArray(rawEntry.items)) {
      for (var i = 0; i < rawEntry.items.length; i++) {
        var migratedItem = migrateItem(rawEntry.items[i]);
        if (migratedItem) items.push(migratedItem);
      }
    }

    return {
      id: typeof rawEntry.id === 'string' ? rawEntry.id : 'tx_m_' + Date.now() + '_' + idx,
      t: normalizedType,
      a: Math.round(amt * 100) / 100,
      d: dateMs,
      items: items,
      note: typeof rawEntry.note === 'string' ? rawEntry.note : ''
    };
  }

  function migrateReminders(rawReminders) {
    if (!Array.isArray(rawReminders)) return [];
    var out = [];
    for (var i = 0; i < rawReminders.length; i++) {
      var r = rawReminders[i];
      if (!r || typeof r !== 'object') continue;
      var d = Number(r.d);
      var amountDue = Number(r.amountDue);
      if (!isFinite(d) || d <= 0) continue;
      out.push({
        id: typeof r.id === 'string' ? r.id : 'rem_m_' + i,
        d: d,
        amountDue: isFinite(amountDue) && amountDue >= 0 ? Math.round(amountDue * 100) / 100 : 0
      });
    }
    return out;
  }

  function migrateCustomers(data) {
    if (!Array.isArray(data)) return null;
    var out = [];
    for (var i = 0; i < data.length; i++) {
      var c = data[i];
      if (!c || typeof c.name !== 'string' || !c.name.trim() || !Array.isArray(c.entries)) {
        return null;
      }
      var entries = [];
      for (var j = 0; j < c.entries.length; j++) {
        var m = migrateEntry(c.entries[j], j);
        if (!m) return null;
        entries.push(m);
      }
      var phoneStr = typeof c.phone === 'string' ? c.phone : '';
      var phoneCheck = window.RemindersProvider && phoneStr
        ? window.RemindersProvider.validateIndianPhone(phoneStr)
        : null;
      var rawPhoto = typeof c.photo === 'string' ? c.photo.trim() : '';
      var safePhoto = isSafePhotoDataUrl(rawPhoto) ? rawPhoto : '';
      out.push({
        id: typeof c.id === 'string' ? c.id : 'cust_' + Date.now() + '_' + i,
        name: c.name.trim(),
        phone: phoneCheck && phoneCheck.valid ? phoneCheck.normalized : '',
        photo: safePhoto,
        lastRemindedAt: isFinite(Number(c.lastRemindedAt)) && Number(c.lastRemindedAt) > 0
          ? Number(c.lastRemindedAt)
          : null,
        remindCount: isFinite(Number(c.remindCount)) && Number(c.remindCount) >= 0
          ? Math.floor(Number(c.remindCount))
          : 0,
        snoozeUntil: isFinite(Number(c.snoozeUntil)) && Number(c.snoozeUntil) > 0
          ? Number(c.snoozeUntil)
          : null,
        optOut: Boolean(c.optOut),
        reminders: migrateReminders(c.reminders),
        entries: entries
      });
    }
    return out;
  }

  function isSafePhotoDataUrl(val) {
    if (typeof val !== 'string') return false;
    if (window.AwaazCameraPhoto && window.AwaazCameraPhoto.isValidPhotoDataUrl) {
      return window.AwaazCameraPhoto.isValidPhotoDataUrl(val);
    }
    return /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(val.trim()) && val.length <= 260000;
  }

  function getDefaultSettings() {
    if (window.RemindersProvider && window.RemindersProvider.DEFAULT_SETTINGS) {
      return Object.assign({}, window.RemindersProvider.DEFAULT_SETTINGS);
    }
    return {
      autoEnabled: true,
      repeatDays: 7,
      minDue: 50,
      messageLang: 'auto',
      quietHoursEnabled: true
    };
  }

  function loadSettings() {
    var defaults = getDefaultSettings();
    try {
      var raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) {
        saveSettings(defaults);
        return defaults;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') throw new Error('Corrupt settings');
      var merged = {
        autoEnabled: parsed.autoEnabled !== undefined ? Boolean(parsed.autoEnabled) : defaults.autoEnabled,
        repeatDays: isFinite(Number(parsed.repeatDays)) && Number(parsed.repeatDays) >= 1
          ? Math.min(90, Math.floor(Number(parsed.repeatDays)))
          : defaults.repeatDays,
        minDue: isFinite(Number(parsed.minDue)) && Number(parsed.minDue) >= 0
          ? Math.round(Number(parsed.minDue) * 100) / 100
          : defaults.minDue,
        messageLang: ['auto', 'hi', 'en', 'mr', 'kn'].indexOf(parsed.messageLang) !== -1
          ? parsed.messageLang
          : defaults.messageLang,
        quietHoursEnabled: parsed.quietHoursEnabled !== undefined
          ? Boolean(parsed.quietHoursEnabled)
          : defaults.quietHoursEnabled
      };
      return merged;
    } catch (err) {
      saveSettings(defaults);
      return defaults;
    }
  }

  function saveSettings(settingsObj) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settingsObj));
    } catch (err) {
      // Ignore quota errors
    }
  }

  function loadCustomers() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var fresh = createDemoData();
        saveCustomers(fresh);
        return fresh;
      }
      var parsed = JSON.parse(raw);
      var migrated = migrateCustomers(parsed);
      if (!migrated) throw new Error('Corrupt ledger schema');
      saveCustomers(migrated);
      return migrated;
    } catch (err) {
      var fallback = createDemoData();
      saveCustomers(fallback);
      return fallback;
    }
  }

  function saveCustomers(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (err) {
      return false;
    }
  }

  function loadLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      return Object.prototype.hasOwnProperty.call(I18N, saved) ? saved : 'hi';
    } catch (err) {
      return 'hi';
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (err) {
      // Ignore
    }
  }

  function loadLastBackupAt() {
    try {
      var raw = localStorage.getItem(LAST_BACKUP_KEY);
      var num = Number(raw);
      return isFinite(num) && num > 0 ? num : null;
    } catch (err) {
      return null;
    }
  }

  function saveLastBackupAt(ts) {
    try {
      localStorage.setItem(LAST_BACKUP_KEY, String(ts));
    } catch (err) {
      // Ignore
    }
  }

  function loadDailyTarget() {
    var fallback = window.AwaazDailyTarget ? window.AwaazDailyTarget.DEFAULT_DAILY_TARGET : 1000;
    try {
      var raw = localStorage.getItem(DAILY_TARGET_KEY);
      if (raw === null || raw === '') return fallback;
      var norm = window.AwaazDailyTarget
        ? window.AwaazDailyTarget.normalizeDailyTarget(raw)
        : Number(raw);
      return norm !== null && isFinite(norm) && norm >= 0 ? norm : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveDailyTarget(val) {
    try {
      localStorage.setItem(DAILY_TARGET_KEY, String(val));
    } catch (err) {
      // Ignore
    }
  }

  function formatNum(n) {
    var num = Math.round((Number(n) || 0) * 100) / 100;
    return num.toLocaleString('en-IN');
  }

  function computeRawBalance(customer) {
    var total = 0;
    for (var i = 0; i < customer.entries.length; i++) {
      var entry = customer.entries[i];
      if (entry.t === 'credit') total += entry.a;
      else if (entry.t === 'payment') total -= entry.a;
    }
    return Math.round(total * 100) / 100;
  }

  function computeDueBalance(customer) {
    return Math.max(0, computeRawBalance(customer));
  }

  function isSameLocalDay(tsA, tsB) {
    var a = new Date(tsA);
    var b = new Date(tsB);
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  function formatRelativeTime(ts, lang) {
    if (!ts) return '';
    var d = new Date(ts);
    var now = Date.now();
    var locale = I18N[lang].locale;
    var timePart = d.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });

    if (isSameLocalDay(ts, now)) {
      return I18N[lang].todayWord + ' ' + timePart;
    }

    var datePart = d.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
    return datePart + ' · ' + timePart;
  }

  function getTodayTopItems() {
    var now = Date.now();
    var map = {};
    for (var i = 0; i < state.customers.length; i++) {
      var entries = state.customers[i].entries;
      for (var j = 0; j < entries.length; j++) {
        var entry = entries[j];
        if (entry.t === 'credit' && isSameLocalDay(entry.d, now) && Array.isArray(entry.items)) {
          for (var k = 0; k < entry.items.length; k++) {
            var it = entry.items[k];
            var key = it.name.toLowerCase();
            if (!map[key]) {
              map[key] = { name: it.name, totalAmount: 0, totalQty: 0, unit: it.unit || '', count: 0 };
            }
            map[key].totalAmount = Math.round((map[key].totalAmount + (Number(it.price) || 0)) * 100) / 100;
            map[key].totalQty = Math.round((map[key].totalQty + (Number(it.qty) || 1)) * 100) / 100;
            map[key].count += 1;
          }
        }
      }
    }
    return Object.keys(map)
      .map(function (k) { return map[k]; })
      .sort(function (a, b) { return b.totalAmount - a.totalAmount; });
  }

  function getCustomerRecentItems(customer) {
    var sorted = customer.entries
      .filter(function (e) { return e.t === 'credit' && Array.isArray(e.items) && e.items.length > 0; })
      .sort(function (a, b) { return b.d - a.d; });

    var list = [];
    for (var i = 0; i < sorted.length; i++) {
      for (var j = 0; j < sorted[i].items.length; j++) {
        list.push(sorted[i].items[j]);
        if (list.length >= 6) return list;
      }
    }
    return list;
  }

  function getCustomerAggregatedItems(customer) {
    var map = {};
    for (var i = 0; i < customer.entries.length; i++) {
      var entry = customer.entries[i];
      if (entry.t === 'credit' && Array.isArray(entry.items)) {
        for (var j = 0; j < entry.items.length; j++) {
          var it = entry.items[j];
          var key = it.name.toLowerCase() + '|' + (it.unit || '').toLowerCase();
          if (!map[key]) {
            map[key] = {
              name: it.name,
              unit: it.unit || '',
              times: 0,
              totalQty: 0,
              totalSpent: 0
            };
          }
          map[key].times += 1;
          map[key].totalQty = Math.round((map[key].totalQty + (Number(it.qty) || 1)) * 100) / 100;
          map[key].totalSpent = Math.round((map[key].totalSpent + (Number(it.price) || 0)) * 100) / 100;
        }
      }
    }
    return Object.keys(map)
      .map(function (k) { return map[k]; })
      .sort(function (a, b) {
        if (b.times !== a.times) return b.times - a.times;
        return b.totalSpent - a.totalSpent;
      });
  }

  var state = {
    lang: loadLang(),
    customers: loadCustomers(),
    settings: loadSettings(),
    filter: 'all',
    search: '',
    micState: 'idle',
    pendingConfirm: null,
    selectedCustomerId: null,
    detailTab: 'history',
    expandedEntries: {},
    queueMode: 'list', // 'list' | 'send' | 'settings'
    queueSelectedIds: {},
    sendSession: null, // { ids: [], index: 0, answered: false }
    recognition: null,
    toastTimer: null,
    voicesLoaded: false,
    lastBackupAt: loadLastBackupAt(),
    dailyTarget: loadDailyTarget(),
    editingTarget: false,
    selectedMonthlyDayKey: null,
    camera: {
      open: false,
      stream: null,
      facingMode: 'environment',
      error: '',
      ready: false
    }
  };

  var els = {
    brandTitle: document.getElementById('brand-title'),
    headerLangLabel: document.getElementById('header-lang-label'),
    langHi: document.getElementById('lang-hi'),
    langEn: document.getElementById('lang-en'),
    langMr: document.getElementById('lang-mr'),
    langKn: document.getElementById('lang-kn'),
    ttsVoiceNote: document.getElementById('tts-voice-note'),
    totalDueLabel: document.getElementById('total-due-label'),
    totalDueAmount: document.getElementById('total-due-amount'),
    totalDueMeta: document.getElementById('total-due-meta'),
    askTotalBtn: document.getElementById('ask-total-btn'),
    askTotalText: document.getElementById('ask-total-text'),
    dailyTargetCard: document.getElementById('daily-target-card'),
    targetRingFill: document.getElementById('target-ring-fill'),
    targetRingPercent: document.getElementById('target-ring-percent'),
    dailyTargetTitle: document.getElementById('daily-target-title'),
    dailyTargetProgress: document.getElementById('daily-target-progress'),
    dailyTargetStatus: document.getElementById('daily-target-status'),
    editTargetBtn: document.getElementById('edit-target-btn'),
    targetEditForm: document.getElementById('target-edit-form'),
    targetAmountInput: document.getElementById('target-amount-input'),
    targetSaveBtn: document.getElementById('target-save-btn'),
    targetCancelBtn: document.getElementById('target-cancel-btn'),
    targetEditError: document.getElementById('target-edit-error'),
    reminderBannerBtn: document.getElementById('reminder-banner-btn'),
    reminderBannerTitle: document.getElementById('reminder-banner-title'),
    reminderQuietNote: document.getElementById('reminder-quiet-note'),
    openSettingsBtn: document.getElementById('open-settings-btn'),
    recoveredWeekLabel: document.getElementById('recovered-week-label'),
    recoveredWeekAmount: document.getElementById('recovered-week-amount'),
    topItemsTitle: document.getElementById('top-items-title'),
    askTodayItemsBtn: document.getElementById('ask-today-items-btn'),
    askTodayItemsText: document.getElementById('ask-today-items-text'),
    topItemsStrip: document.getElementById('top-items-strip'),
    voiceCard: document.getElementById('voice-card'),
    micBtn: document.getElementById('mic-btn'),
    micStatusTitle: document.getElementById('mic-status-title'),
    micStatusHint: document.getElementById('mic-status-hint'),
    liveTranscript: document.getElementById('live-transcript'),
    voiceErrorNote: document.getElementById('voice-error-note'),
    typingForm: document.getElementById('typing-form'),
    voiceInput: document.getElementById('voice-input'),
    typingSubmit: document.getElementById('typing-submit'),
    answerCard: document.getElementById('answer-card'),
    answerKicker: document.getElementById('answer-kicker'),
    answerMain: document.getElementById('answer-main'),
    answerSub: document.getElementById('answer-sub'),
    answerActions: document.getElementById('answer-actions'),
    answerCloseBtn: document.getElementById('answer-close-btn'),
    ledgerHeading: document.getElementById('ledger-heading'),
    ledgerCount: document.getElementById('ledger-count'),
    exportCsvBtn: document.getElementById('export-csv-btn'),
    exportCsvText: document.getElementById('export-csv-text'),
    lastBackupNote: document.getElementById('last-backup-note'),
    customerSearch: document.getElementById('customer-search'),
    filterAll: document.getElementById('filter-all'),
    filterDue: document.getElementById('filter-due'),
    filterCleared: document.getElementById('filter-cleared'),
    customerList: document.getElementById('customer-list'),
    resetDemoBtn: document.getElementById('reset-demo-btn'),
    monthlyOverviewSection: document.getElementById('monthly-overview-section'),
    monthlyOverviewHeading: document.getElementById('monthly-overview-heading'),
    monthlyOverviewSub: document.getElementById('monthly-overview-sub'),
    monthlyOverviewRange: document.getElementById('monthly-overview-range'),
    monthlyKpiCreditLabel: document.getElementById('monthly-kpi-credit-label'),
    monthlyKpiCreditValue: document.getElementById('monthly-kpi-credit-value'),
    monthlyKpiPaymentLabel: document.getElementById('monthly-kpi-payment-label'),
    monthlyKpiPaymentValue: document.getElementById('monthly-kpi-payment-value'),
    monthlyKpiNetCard: document.getElementById('monthly-kpi-net-card'),
    monthlyKpiNetLabel: document.getElementById('monthly-kpi-net-label'),
    monthlyKpiNetValue: document.getElementById('monthly-kpi-net-value'),
    monthlyDayReadout: document.getElementById('monthly-day-readout'),
    chartCreditPaymentTitle: document.getElementById('chart-credit-payment-title'),
    chartNetTrendTitle: document.getElementById('chart-net-trend-title'),
    legendCreditText: document.getElementById('legend-credit-text'),
    legendPaymentText: document.getElementById('legend-payment-text'),
    legendNetPosText: document.getElementById('legend-net-pos-text'),
    legendNetNegText: document.getElementById('legend-net-neg-text'),
    chartCreditPayment: document.getElementById('chart-credit-payment'),
    chartNetTrend: document.getElementById('chart-net-trend'),
    confirmBackdrop: document.getElementById('confirm-backdrop'),
    confirmTypeLabel: document.getElementById('confirm-type-label'),
    confirmHeadline: document.getElementById('confirm-headline'),
    confirmSub: document.getElementById('confirm-sub'),
    confirmMismatchNote: document.getElementById('confirm-mismatch-note'),
    confirmItemsWrap: document.getElementById('confirm-items-wrap'),
    confirmItemsHeading: document.getElementById('confirm-items-heading'),
    confirmItemsList: document.getElementById('confirm-items-list'),
    confirmRaw: document.getElementById('confirm-raw'),
    missingNameBox: document.getElementById('missing-name-box'),
    missingNameLabel: document.getElementById('missing-name-label'),
    confirmNameInput: document.getElementById('confirm-name-input'),
    quickCustomerPicks: document.getElementById('quick-customer-picks'),
    confirmCancelBtn: document.getElementById('confirm-cancel-btn'),
    confirmSaveBtn: document.getElementById('confirm-save-btn'),
    confirmAvatar: document.getElementById('confirm-avatar'),
    detailBackdrop: document.getElementById('detail-backdrop'),
    detailAvatarBtn: document.getElementById('detail-avatar-btn'),
    detailAvatar: document.getElementById('detail-avatar'),
    detailName: document.getElementById('detail-name'),
    detailBalance: document.getElementById('detail-balance'),
    detailStatus: document.getElementById('detail-status'),
    detailCloseBtn: document.getElementById('detail-close-btn'),
    detailCameraBtn: document.getElementById('detail-camera-btn'),
    detailCameraBtnText: document.getElementById('detail-camera-btn-text'),
    detailPhotoUploadBtn: document.getElementById('detail-photo-upload-btn'),
    detailPhotoUploadText: document.getElementById('detail-photo-upload-text'),
    detailPhotoRemoveBtn: document.getElementById('detail-photo-remove-btn'),
    detailPhotoRemoveText: document.getElementById('detail-photo-remove-text'),
    detailPhotoFileInput: document.getElementById('detail-photo-file-input'),
    detailCameraPanel: document.getElementById('detail-camera-panel'),
    detailCameraVideo: document.getElementById('detail-camera-video'),
    detailCameraHint: document.getElementById('detail-camera-hint'),
    detailCameraError: document.getElementById('detail-camera-error'),
    cameraCaptureBtn: document.getElementById('camera-capture-btn'),
    cameraFlipBtn: document.getElementById('camera-flip-btn'),
    cameraUploadFallbackBtn: document.getElementById('camera-upload-fallback-btn'),
    cameraCancelBtn: document.getElementById('camera-cancel-btn'),
    detailWhatsappBtn: document.getElementById('detail-whatsapp-btn'),
    detailWhatsappText: document.getElementById('detail-whatsapp-text'),
    detailAddCreditBtn: document.getElementById('detail-add-credit-btn'),
    detailAddPaymentBtn: document.getElementById('detail-add-payment-btn'),
    detailPhoneForm: document.getElementById('detail-phone-form'),
    detailPhoneLabel: document.getElementById('detail-phone-label'),
    detailPhoneInput: document.getElementById('detail-phone-input'),
    detailPhoneSaveBtn: document.getElementById('detail-phone-save-btn'),
    detailPhoneError: document.getElementById('detail-phone-error'),
    detailOptoutToggle: document.getElementById('detail-optout-toggle'),
    detailOptoutText: document.getElementById('detail-optout-text'),
    detailSnoozeBtn: document.getElementById('detail-snooze-btn'),
    detailSnoozeMeta: document.getElementById('detail-snooze-meta'),
    detailTabHistory: document.getElementById('detail-tab-history'),
    detailTabItems: document.getElementById('detail-tab-items'),
    detailTabReminders: document.getElementById('detail-tab-reminders'),
    detailHistoryList: document.getElementById('detail-history-list'),
    detailItemsList: document.getElementById('detail-items-list'),
    detailRemindersList: document.getElementById('detail-reminders-list'),
    sendCustomerAvatar: document.getElementById('send-customer-avatar'),
    queueBackdrop: document.getElementById('queue-backdrop'),
    queueTitle: document.getElementById('queue-title'),
    queueSubtitle: document.getElementById('queue-subtitle'),
    queueSettingsToggleBtn: document.getElementById('queue-settings-toggle-btn'),
    queueCloseBtn: document.getElementById('queue-close-btn'),
    queueListView: document.getElementById('queue-list-view'),
    queueProviderNotice: document.getElementById('queue-provider-notice'),
    queueQuietBanner: document.getElementById('queue-quiet-banner'),
    queueItemsList: document.getElementById('queue-items-list'),
    queueSendAllBtn: document.getElementById('queue-send-all-btn'),
    queueSendView: document.getElementById('queue-send-view'),
    sendStepCounter: document.getElementById('send-step-counter'),
    sendBackBtn: document.getElementById('send-back-btn'),
    sendCustomerName: document.getElementById('send-customer-name'),
    sendCustomerMeta: document.getElementById('send-customer-meta'),
    sendEscalationNote: document.getElementById('send-escalation-note'),
    sendMessagePreview: document.getElementById('send-message-preview'),
    sendInlinePhone: document.getElementById('send-inline-phone'),
    sendPhoneLabel: document.getElementById('send-phone-label'),
    sendPhoneInput: document.getElementById('send-phone-input'),
    sendPhoneSaveBtn: document.getElementById('send-phone-save-btn'),
    sendWaLink: document.getElementById('send-wa-link'),
    sendConfirmBox: document.getElementById('send-confirm-box'),
    sendConfirmPrompt: document.getElementById('send-confirm-prompt'),
    sendYesBtn: document.getElementById('send-yes-btn'),
    sendNoBtn: document.getElementById('send-no-btn'),
    sendNextBtn: document.getElementById('send-next-btn'),
    queueSettingsView: document.getElementById('queue-settings-view'),
    settingAutoLabel: document.getElementById('setting-auto-label'),
    settingAutoEnabled: document.getElementById('setting-auto-enabled'),
    settingRepeatLabel: document.getElementById('setting-repeat-label'),
    settingRepeatDays: document.getElementById('setting-repeat-days'),
    settingMinLabel: document.getElementById('setting-min-label'),
    settingMinDue: document.getElementById('setting-min-due'),
    settingLangLabel: document.getElementById('setting-lang-label'),
    settingMsgLang: document.getElementById('setting-msg-lang'),
    settingLangOptAuto: document.getElementById('setting-lang-opt-auto'),
    settingQuietLabel: document.getElementById('setting-quiet-label'),
    settingQuietHours: document.getElementById('setting-quiet-hours'),
    settingsBackBtn: document.getElementById('settings-back-btn'),
    settingsSaveBtn: document.getElementById('settings-save-btn'),
    toast: document.getElementById('toast')
  };

  function t() {
    return I18N[state.lang];
  }

  function getEffectiveMessageLang() {
    if (state.settings && state.settings.messageLang && state.settings.messageLang !== 'auto') {
      return state.settings.messageLang;
    }
    return state.lang;
  }

  function findVoiceForLocale(locale, prefix) {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    try {
      var voices = window.speechSynthesis.getVoices() || [];
      if (voices.length === 0) return null;
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase() === locale.toLowerCase()) {
          return voices[i];
        }
      }
      for (var j = 0; j < voices.length; j++) {
        if (voices[j].lang && voices[j].lang.toLowerCase().indexOf(prefix.toLowerCase()) === 0) {
          return voices[j];
        }
      }
      return false; // voices loaded, none matched
    } catch (err) {
      return null;
    }
  }

  function updateVoiceAvailabilityNote() {
    var copy = t();
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      els.ttsVoiceNote.textContent = copy.noVoiceNote;
      els.ttsVoiceNote.classList.remove('hidden');
      return;
    }
    var voices = [];
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch (err) {
      voices = [];
    }
    if (voices.length === 0 && !state.voicesLoaded) {
      els.ttsVoiceNote.classList.add('hidden');
      return;
    }
    var match = findVoiceForLocale(copy.locale, copy.langPrefix);
    if (match === false) {
      els.ttsVoiceNote.textContent = copy.noVoiceNote;
      els.ttsVoiceNote.classList.remove('hidden');
    } else {
      els.ttsVoiceNote.classList.add('hidden');
    }
  }

  function speakText(text) {
    if (typeof window === 'undefined' || !window.speechSynthesis || !text) return;
    try {
      var copy = t();
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = copy.locale;
      var voice = findVoiceForLocale(copy.locale, copy.langPrefix);
      if (voice) {
        utter.voice = voice;
      }
      utter.rate = 0.98;
      window.speechSynthesis.speak(utter);
    } catch (err) {
      // Ignore synthesis failures gracefully
    }
  }

  function showToast(msg) {
    if (!msg) return;
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      els.toast.classList.add('hidden');
    }, 2800);
  }

  function buildReminderText(customer, dueAmount) {
    var msgLang = getEffectiveMessageLang();
    if (window.RemindersProvider && window.RemindersProvider.buildReminderMessage) {
      return window.RemindersProvider.buildReminderMessage(customer, dueAmount, msgLang);
    }
    var copy = I18N[msgLang] || t();
    var recentItems = customer && dueAmount > 0 ? getCustomerRecentItems(customer) : [];
    if (recentItems.length > 0) {
      return copy.whatsappMessageWithItems(customer.name, recentItems.map(formatItemCompact), dueAmount);
    }
    return copy.whatsappMessage(customer ? customer.name : '', dueAmount);
  }

  function buildWhatsAppLinkWithText(customer, text) {
    var phoneCheck =
      customer && customer.phone && window.RemindersProvider
        ? window.RemindersProvider.validateIndianPhone(customer.phone)
        : null;
    if (phoneCheck && phoneCheck.valid) {
      return 'https://wa.me/' + phoneCheck.waPhone + '?text=' + encodeURIComponent(text);
    }
    return 'https://wa.me/?text=' + encodeURIComponent(text);
  }

  function buildWhatsAppUrl(customer, dueAmount) {
    return buildWhatsAppLinkWithText(customer, buildReminderText(customer, dueAmount));
  }

  function buildThankYouUrl(customer) {
    var msgLang = getEffectiveMessageLang();
    var text =
      window.RemindersProvider && window.RemindersProvider.buildThankYouMessage
        ? window.RemindersProvider.buildThankYouMessage(customer, msgLang)
        : 'Thank you ' + customer.name + ' ji!';
    return buildWhatsAppLinkWithText(customer, text);
  }

  function findCustomerByName(name) {
    if (!name) return null;
    var resolved = window.AwaazParser.resolveCustomerName(name, state.customers);
    if (!resolved) return null;
    var low = resolved.toLowerCase();
    for (var i = 0; i < state.customers.length; i++) {
      if (state.customers[i].name.toLowerCase() === low) return state.customers[i];
    }
    return null;
  }

  function findCustomerById(id) {
    for (var i = 0; i < state.customers.length; i++) {
      if (state.customers[i].id === id) return state.customers[i];
    }
    return null;
  }

  function setMicState(nextState, errorMessage) {
    state.micState = nextState;
    els.voiceCard.setAttribute('data-state', nextState);
    var copy = t();

    if (nextState === 'idle') {
      els.micStatusTitle.textContent = copy.micIdleTitle;
      els.micStatusHint.textContent = copy.micIdleHint;
      els.voiceErrorNote.classList.add('hidden');
      els.liveTranscript.classList.add('hidden');
      els.liveTranscript.textContent = '';
    } else if (nextState === 'listening') {
      els.micStatusTitle.textContent = copy.micListeningTitle;
      els.micStatusHint.textContent = copy.micListeningHint;
      els.voiceErrorNote.classList.add('hidden');
    } else if (nextState === 'error') {
      els.micStatusTitle.textContent = copy.micErrorTitle;
      els.micStatusHint.textContent = copy.micIdleHint;
      els.liveTranscript.classList.add('hidden');
      els.voiceErrorNote.textContent = errorMessage || copy.micFailed;
      els.voiceErrorNote.classList.remove('hidden');
    }
  }

  function showAnswerCard(options) {
    els.answerKicker.textContent = options.kicker;
    els.answerMain.textContent = options.main;
    els.answerSub.textContent = options.sub || '';
    els.answerCard.classList.toggle('is-warning', Boolean(options.isWarning));
    els.answerActions.innerHTML = '';

    if (options.actions && options.actions.length > 0) {
      els.answerActions.classList.remove('hidden');
      for (var i = 0; i < options.actions.length; i++) {
        els.answerActions.appendChild(options.actions[i]);
      }
    } else {
      els.answerActions.classList.add('hidden');
    }

    els.answerCard.classList.remove('hidden');
  }

  function hideAnswerCard() {
    els.answerCard.classList.add('hidden');
  }

  function handleVoiceCommand(rawText) {
    var trimmed = (rawText || '').trim();
    if (!trimmed) return;

    var copy = t();
    var parsed = window.AwaazParser.parse(trimmed, state.customers);

    if (parsed.type === 'credit' || parsed.type === 'payment') {
      openConfirmSheet(parsed);
      return;
    }

    if (parsed.type === 'set_phone') {
      handleSetPhoneCommand(parsed);
      return;
    }

    if (parsed.type === 'reminder_count') {
      runReminderCountQuery();
      return;
    }

    if (parsed.type === 'reminder_all') {
      runReminderAllCommand();
      return;
    }

    if (parsed.type === 'reminder_customer') {
      runReminderCustomerCommand(parsed.name || trimmed);
      return;
    }

    if (parsed.type === 'export_csv') {
      exportDailySummaryCsv(true);
      return;
    }

    if (parsed.type === 'query_monthly') {
      runMonthlyOverviewQuery();
      return;
    }

    if (parsed.type === 'set_daily_target') {
      handleSetDailyTargetVoice(parsed.amount);
      return;
    }

    if (parsed.type === 'query_daily_target') {
      runDailyTargetQuery();
      return;
    }

    if (parsed.type === 'query_total') {
      runTotalQuery();
      return;
    }

    if (parsed.type === 'query_today_items') {
      runTodayItemsQuery();
      return;
    }

    if (parsed.type === 'query_items') {
      runCustomerItemsQuery(parsed.name || trimmed);
      return;
    }

    if (parsed.type === 'query_customer') {
      var customer = findCustomerByName(parsed.name);
      if (!customer) {
        var displayName = parsed.name || trimmed;
        showAnswerCard({
          kicker: copy.answerCustomerKicker,
          main: copy.answerNotFound(displayName),
          sub: '',
          isWarning: true
        });
        speakText(copy.speakNotFound(displayName));
        return;
      }

      var due = computeDueBalance(customer);
      var actions = [];

      var viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'sample-btn';
      viewBtn.textContent = copy.viewHistoryBtn;
      viewBtn.addEventListener('click', function () {
        state.detailTab = 'history';
        openDetailSheet(customer.id);
      });
      actions.push(viewBtn);

      if (due > 0) {
        var waLink = document.createElement('a');
        waLink.href = buildWhatsAppUrl(customer, due);
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.className = 'whatsapp-row-btn';
        waLink.textContent = copy.whatsappDetail;
        actions.push(waLink);
      }

      showAnswerCard({
        kicker: copy.answerCustomerKicker,
        main: due > 0 ? copy.answerCustomerDue(customer.name, due) : copy.answerCustomerCleared(customer.name),
        sub:
          customer.entries.length +
          ' ' +
          (customer.entries.length === 1 ? copy.entryWord : copy.entriesWord),
        actions: actions
      });

      speakText(
        due > 0
          ? copy.speakCustomerDue(customer.name, due)
          : copy.speakCustomerCleared(customer.name)
      );
      return;
    }

    showAnswerCard({
      kicker: copy.brandTitle,
      main: copy.unknownTitle,
      sub: copy.unknownSub,
      isWarning: true
    });
    showToast(copy.unknownTitle);
    speakText(copy.unknownTitle);
  }

  function runTotalQuery() {
    var copy = t();
    var totalDue = 0;
    var dueCount = 0;
    for (var i = 0; i < state.customers.length; i++) {
      var bal = computeDueBalance(state.customers[i]);
      if (bal > 0) {
        totalDue += bal;
        dueCount += 1;
      }
    }

    showAnswerCard({
      kicker: copy.answerTotalKicker,
      main: copy.answerTotalMain(totalDue),
      sub: copy.answerTotalSub(dueCount)
    });
    speakText(copy.speakTotalAnswer(totalDue, dueCount));
  }

  function runTodayItemsQuery() {
    var copy = t();
    var top = getTodayTopItems();
    if (top.length === 0) {
      showAnswerCard({
        kicker: copy.answerTodayItemsKicker,
        main: copy.answerTodayItemsMain,
        sub: copy.answerTodayNoItems,
        isWarning: true
      });
      speakText(copy.answerTodayNoItems);
      return;
    }

    var textList = top.slice(0, 6).map(function (it) {
      return it.name + ' (' + it.totalQty + (it.unit ? ' ' + it.unit : '') + ' · ₹' + formatNum(it.totalAmount) + ')';
    });
    var speakList = top.slice(0, 5).map(function (it) {
      return it.totalQty + (it.unit ? ' ' + it.unit : '') + ' ' + it.name + ' ' + it.totalAmount + ' ' + copy.currencySpeakWord;
    });

    showAnswerCard({
      kicker: copy.answerTodayItemsKicker,
      main: copy.answerTodayItemsMain,
      sub: textList.join(', ')
    });
    speakText(copy.speakTodayItems(speakList.join(', ')));
  }

  function runCustomerItemsQuery(nameQuery) {
    var copy = t();
    var customer = findCustomerByName(nameQuery);
    if (!customer) {
      showAnswerCard({
        kicker: copy.answerCustomerItemsKicker,
        main: copy.answerNotFound(nameQuery),
        sub: '',
        isWarning: true
      });
      speakText(copy.speakNotFound(nameQuery));
      return;
    }

    var recent = getCustomerRecentItems(customer);
    if (recent.length === 0) {
      showAnswerCard({
        kicker: copy.answerCustomerItemsKicker,
        main: copy.answerCustomerItemsMain(customer.name),
        sub: copy.answerCustomerNoItems(customer.name),
        isWarning: true
      });
      speakText(copy.answerCustomerNoItems(customer.name));
      return;
    }

    var viewBtn = document.createElement('button');
    viewBtn.type = 'button';
    viewBtn.className = 'sample-btn';
    viewBtn.textContent = copy.viewHistoryBtn;
    viewBtn.addEventListener('click', function () {
      state.detailTab = 'items';
      openDetailSheet(customer.id);
    });

    var formatted = recent.map(formatItem);
    var spoken = recent.map(function (it) {
      return it.qty + (it.unit ? ' ' + it.unit : '') + ' ' + it.name + ' ' + it.price + ' ' + copy.currencySpeakWord;
    });

    showAnswerCard({
      kicker: copy.answerCustomerItemsKicker,
      main: copy.answerCustomerItemsMain(customer.name),
      sub: formatted.join(' · '),
      actions: [viewBtn]
    });
    speakText(copy.speakCustomerItems(customer.name, spoken.join(', ')));
  }

  function hasMissingItemPrice(items) {
    for (var i = 0; i < items.length; i++) {
      var p = items[i].price;
      if (p === null || p === undefined || !isFinite(Number(p)) || Number(p) <= 0) {
        return true;
      }
    }
    return false;
  }

  function updateConfirmSummaryAndSaveState() {
    if (!state.pendingConfirm) return;
    var copy = t();
    var pending = state.pendingConfirm;
    var isPayment = pending.type === 'payment';
    var hasItems = Array.isArray(pending.items) && pending.items.length > 0;

    var displayTotal = hasItems ? itemsTotal(pending.items) : pending.amount;
    pending.amount = displayTotal;

    var typeWord = isPayment ? copy.paymentTypeShort : copy.creditTypeShort;
    var typedOrParsedName = pending.name || (els.confirmNameInput.value || '').trim() || '—';
    els.confirmHeadline.textContent =
      typedOrParsedName + ' · ₹' + formatNum(displayTotal) + ' · ' + typeWord;

    var lookupName = pending.name || (els.confirmNameInput.value || '').trim();
    var existing = lookupName ? findCustomerByName(lookupName) : null;

    if (els.confirmAvatar) {
      if (existing && isSafePhotoDataUrl(existing.photo)) {
        renderAvatarContent(els.confirmAvatar, existing, computeDueBalance(existing) <= 0);
        els.confirmAvatar.classList.remove('hidden');
      } else {
        els.confirmAvatar.classList.add('hidden');
      }
    }

    if (lookupName) {
      if (existing) {
        var curr = computeDueBalance(existing);
        var nextRaw = computeRawBalance(existing) + (isPayment ? -displayTotal : displayTotal);
        var nextDue = Math.max(0, Math.round(nextRaw * 100) / 100);
        els.confirmSub.textContent = copy.balancePreview(formatNum(curr), formatNum(nextDue));
      } else {
        els.confirmSub.textContent = copy.newCustomerNote;
      }
    } else {
      els.confirmSub.textContent = '';
    }

    var missingPrice = hasItems && hasMissingItemPrice(pending.items);
    var zeroTotal = !displayTotal || displayTotal <= 0;
    els.confirmSaveBtn.disabled = missingPrice || zeroTotal;
  }

  function renderConfirmItems() {
    var pending = state.pendingConfirm;
    var copy = t();
    if (!pending || !Array.isArray(pending.items) || pending.items.length === 0) {
      els.confirmItemsWrap.classList.add('hidden');
      els.confirmItemsList.innerHTML = '';
      return;
    }

    els.confirmItemsWrap.classList.remove('hidden');
    els.confirmItemsHeading.textContent = copy.confirmItemsHeading;
    els.confirmItemsList.innerHTML = '';

    for (var i = 0; i < pending.items.length; i++) {
      (function (idx, item) {
        var isMissing = item.price === null || item.price === undefined || Number(item.price) <= 0;

        var row = document.createElement('div');
        row.className = 'confirm-item-row' + (isMissing ? ' is-missing-price' : '');

        var info = document.createElement('div');
        info.className = 'confirm-item-info';

        var nameEl = document.createElement('p');
        nameEl.className = 'confirm-item-name';
        nameEl.textContent = item.name;
        if (item.unit) {
          var unitSpan = document.createElement('span');
          unitSpan.className = 'confirm-item-unit';
          unitSpan.textContent = ' (' + item.unit + ')';
          nameEl.appendChild(unitSpan);
        }
        info.appendChild(nameEl);

        if (isMissing) {
          var hintEl = document.createElement('p');
          hintEl.className = 'confirm-item-missing-hint';
          hintEl.textContent = copy.enterPriceHint;
          info.appendChild(hintEl);
        }

        var qtyWrap = document.createElement('label');
        qtyWrap.className = 'confirm-field-wrap';
        var qtyLbl = document.createElement('span');
        qtyLbl.className = 'confirm-field-label';
        qtyLbl.textContent = copy.qtyFieldLabel;
        var qtyInput = document.createElement('input');
        qtyInput.type = 'number';
        qtyInput.min = '0.25';
        qtyInput.step = 'any';
        qtyInput.className = 'confirm-num-input qty-input';
        qtyInput.value = String(item.qty);
        qtyInput.setAttribute('aria-label', item.name + ' ' + copy.qtyFieldLabel);
        qtyInput.addEventListener('input', function () {
          var v = parseFloat(qtyInput.value);
          pending.items[idx].qty = isFinite(v) && v > 0 ? v : 1;
          updateConfirmSummaryAndSaveState();
        });
        qtyWrap.appendChild(qtyLbl);
        qtyWrap.appendChild(qtyInput);

        var priceWrap = document.createElement('label');
        priceWrap.className = 'confirm-field-wrap';
        var priceLbl = document.createElement('span');
        priceLbl.className = 'confirm-field-label';
        priceLbl.textContent = copy.priceFieldLabel;
        var priceInput = document.createElement('input');
        priceInput.type = 'number';
        priceInput.min = '1';
        priceInput.step = 'any';
        priceInput.placeholder = '₹?';
        priceInput.className = 'confirm-num-input price-input';
        priceInput.value = item.price !== null && item.price !== undefined ? String(item.price) : '';
        priceInput.setAttribute('aria-label', item.name + ' ' + copy.priceFieldLabel);
        priceInput.addEventListener('input', function () {
          var rawVal = priceInput.value.trim();
          var v = parseFloat(rawVal);
          if (!rawVal || !isFinite(v) || v <= 0) {
            pending.items[idx].price = null;
            row.classList.add('is-missing-price');
          } else {
            pending.items[idx].price = Math.round(v * 100) / 100;
            row.classList.remove('is-missing-price');
            var h = row.querySelector('.confirm-item-missing-hint');
            if (h) h.classList.add('hidden');
          }
          updateConfirmSummaryAndSaveState();
        });
        priceWrap.appendChild(priceLbl);
        priceWrap.appendChild(priceInput);

        var delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'confirm-item-del';
        delBtn.setAttribute('aria-label', copy.deleteItemLabel);
        delBtn.title = copy.deleteItemLabel;
        delBtn.innerHTML =
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
        delBtn.addEventListener('click', function () {
          pending.items.splice(idx, 1);
          renderConfirmItems();
          updateConfirmSummaryAndSaveState();
        });

        row.appendChild(info);
        row.appendChild(qtyWrap);
        row.appendChild(priceWrap);
        row.appendChild(delBtn);
        els.confirmItemsList.appendChild(row);
      })(i, pending.items[i]);
    }
  }

  function openConfirmSheet(parsed) {
    var clonedItems = Array.isArray(parsed.items)
      ? parsed.items.map(function (it) {
          return { name: it.name, qty: it.qty, unit: it.unit || '', price: it.price };
        })
      : [];

    state.pendingConfirm = {
      type: parsed.type,
      name: parsed.name,
      amount: parsed.amount,
      items: clonedItems,
      mismatch: parsed.mismatch || null,
      raw: parsed.raw
    };

    var copy = t();
    var isPayment = parsed.type === 'payment';

    els.confirmTypeLabel.textContent = isPayment ? copy.paymentLabel : copy.creditLabel;
    els.confirmTypeLabel.classList.toggle('is-payment', isPayment);
    els.confirmRaw.textContent = '"' + parsed.raw + '"';

    if (parsed.mismatch && parsed.mismatch.spokenTotal !== parsed.mismatch.itemsTotal) {
      els.confirmMismatchNote.textContent = copy.mismatchNote(
        parsed.mismatch.spokenTotal,
        parsed.mismatch.itemsTotal
      );
      els.confirmMismatchNote.classList.remove('hidden');
    } else {
      els.confirmMismatchNote.classList.add('hidden');
    }

    if (parsed.name) {
      els.missingNameBox.classList.add('hidden');
      els.confirmNameInput.value = parsed.name;
    } else {
      els.missingNameBox.classList.remove('hidden');
      els.confirmNameInput.value = '';
      renderQuickCustomerPicks();
    }

    renderConfirmItems();
    updateConfirmSummaryAndSaveState();

    els.confirmBackdrop.classList.remove('hidden');
    els.confirmBackdrop.setAttribute('aria-hidden', 'false');

    if (isPayment) {
      speakText(copy.speakConfirmPayment(parsed.name, parsed.amount));
    } else if (clonedItems.length > 0) {
      var hasMissing = hasMissingItemPrice(clonedItems);
      speakText(
        copy.speakConfirmItemsCredit(
          parsed.name,
          clonedItems,
          hasMissing ? null : itemsTotal(clonedItems)
        )
      );
    } else {
      speakText(copy.speakConfirmCredit(parsed.name, parsed.amount));
    }
  }

  function renderQuickCustomerPicks() {
    els.quickCustomerPicks.innerHTML = '';
    var sorted = getSortedCustomers().slice(0, 5);
    for (var i = 0; i < sorted.length; i++) {
      (function (custName) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pick-btn';
        btn.textContent = custName;
        btn.addEventListener('click', function () {
          els.confirmNameInput.value = custName;
          updateConfirmSummaryAndSaveState();
        });
        els.quickCustomerPicks.appendChild(btn);
      })(sorted[i].name);
    }
  }

  function closeConfirmSheet() {
    state.pendingConfirm = null;
    els.confirmBackdrop.classList.add('hidden');
    els.confirmBackdrop.setAttribute('aria-hidden', 'true');
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (err) {
        // Ignore
      }
    }
  }

  function savePendingTransaction() {
    if (!state.pendingConfirm) return;
    var copy = t();
    var pending = state.pendingConfirm;

    if (pending.items.length > 0 && hasMissingItemPrice(pending.items)) {
      showToast(copy.enterPriceHint);
      return;
    }

    var finalAmount = pending.items.length > 0 ? itemsTotal(pending.items) : pending.amount;
    if (!finalAmount || finalAmount <= 0) {
      showToast(copy.enterPriceHint);
      return;
    }

    var targetName = pending.name;
    if (!targetName) {
      var typedName = (els.confirmNameInput.value || '').trim();
      if (!typedName) {
        showToast(copy.needCustomerName);
        els.confirmNameInput.focus();
        return;
      }
      targetName = window.AwaazParser.resolveCustomerName(typedName, state.customers) || typedName;
    }

    var customer = findCustomerByName(targetName);
    if (!customer) {
      customer = {
        id: 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name: targetName,
        phone: '',
        photo: '',
        lastRemindedAt: null,
        remindCount: 0,
        snoozeUntil: null,
        optOut: false,
        reminders: [],
        entries: []
      };
      state.customers.push(customer);
    }

    var prevDue = computeDueBalance(customer);

    customer.entries.push({
      id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      t: pending.type,
      a: finalAmount,
      d: Date.now(),
      items: pending.items,
      note: pending.raw
    });

    var nextDue = computeDueBalance(customer);
    var clearedJustNow = pending.type === 'payment' && prevDue > 0 && nextDue <= 0;
    if (clearedJustNow) {
      // Auto-clear from reminder queue when balance hits 0
      customer.snoozeUntil = null;
    }

    saveCustomers(state.customers);
    var savedName = customer.name;
    closeConfirmSheet();
    hideAnswerCard();
    renderAll();

    if (state.selectedCustomerId === customer.id) {
      renderDetailSheet(customer);
    }

    if (clearedJustNow) {
      var tyLink = document.createElement('a');
      tyLink.href = buildThankYouUrl(customer);
      tyLink.target = '_blank';
      tyLink.rel = 'noopener noreferrer';
      tyLink.className = 'whatsapp-row-btn';
      tyLink.textContent = copy.sendThankYouBtn;
      showAnswerCard({
        kicker: copy.thankYouKicker,
        main: copy.thankYouTitle(savedName),
        sub: copy.thankYouSub,
        actions: [tyLink]
      });
    }

    showToast(copy.savedToast(savedName, formatNum(finalAmount)));
  }

  function handleSetPhoneCommand(parsed) {
    var copy = t();
    var targetName = parsed.name;
    var customer = targetName ? findCustomerByName(targetName) : null;

    if (!customer) {
      var missingDisplay = targetName || parsed.raw;
      showAnswerCard({
        kicker: copy.answerPhoneKicker,
        main: copy.answerNotFound(missingDisplay),
        sub: '',
        isWarning: true
      });
      speakText(copy.speakNotFound(missingDisplay));
      return;
    }

    var check = window.RemindersProvider.validateIndianPhone(parsed.phone || '');
    if (!check.valid) {
      showAnswerCard({
        kicker: copy.answerPhoneKicker,
        main: copy.phoneInvalidError,
        sub: customer.name,
        isWarning: true
      });
      speakText(copy.speakPhoneInvalid);
      openDetailSheet(customer.id);
      return;
    }

    customer.phone = check.normalized;
    saveCustomers(state.customers);
    renderAll();
    var displayPhone = window.RemindersProvider.formatIndianPhoneDisplay(check.normalized);
    showAnswerCard({
      kicker: copy.answerPhoneKicker,
      main: copy.answerPhoneSaved(customer.name, displayPhone),
      sub: ''
    });
    showToast(copy.phoneSavedToast(customer.name, displayPhone));
    speakText(copy.speakPhoneSaved(customer.name));
  }

  function runReminderCountQuery() {
    var copy = t();
    var q = window.RemindersProvider.computeReminderQueue(state.customers, state.settings, Date.now());
    var openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'sample-btn';
    openBtn.textContent = copy.openQueueBtn;
    openBtn.addEventListener('click', function () {
      openQueueSheet('list');
    });

    showAnswerCard({
      kicker: copy.answerReminderCountKicker,
      main: copy.answerReminderCountMain(q.count, q.totalDue),
      sub: isQuietHoursNow() ? copy.quietHoursNote : '',
      actions: [openBtn]
    });
    speakText(copy.speakReminderCount(q.count, q.totalDue));
  }

  function runReminderAllCommand() {
    var copy = t();
    var q = window.RemindersProvider.computeReminderQueue(state.customers, state.settings, Date.now());
    openQueueSheet('list');
    speakText(copy.speakOpeningQueue(q.count));
  }

  function runReminderCustomerCommand(nameQuery) {
    var copy = t();
    var customer = findCustomerByName(nameQuery);
    if (!customer) {
      showAnswerCard({
        kicker: copy.answerCustomerKicker,
        main: copy.answerNotFound(nameQuery),
        sub: '',
        isWarning: true
      });
      speakText(copy.speakNotFound(nameQuery));
      return;
    }
    var due = computeDueBalance(customer);
    if (due <= 0) {
      showAnswerCard({
        kicker: copy.answerCustomerKicker,
        main: copy.answerCustomerCleared(customer.name),
        sub: ''
      });
      speakText(copy.speakCustomerCleared(customer.name));
      return;
    }
    openQueueSheet('send', [customer.id]);
  }

  function isQuietHoursNow() {
    return window.RemindersProvider && window.RemindersProvider.isQuietHours
      ? window.RemindersProvider.isQuietHours(new Date(), state.settings)
      : false;
  }

  function exportDailySummaryCsv(fromVoice) {
    var copy = t();
    if (!window.AwaazBackupCSV || !window.AwaazBackupCSV.buildDailySummaryCsv) {
      return;
    }
    var result = window.AwaazBackupCSV.buildDailySummaryCsv(state.customers, Date.now());
    if (result.stats.txCount === 0 && result.stats.customerCount === 0) {
      showToast(copy.exportCsvEmptyToast);
      if (fromVoice) speakText(copy.exportCsvEmptyToast);
      return;
    }

    try {
      var blob = new Blob([result.csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', result.filename);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
    } catch (err) {
      // Fallback data URI download if Blob/ObjectURL unavailable
      var fallbackLink = document.createElement('a');
      fallbackLink.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(result.csv);
      fallbackLink.setAttribute('download', result.filename);
      fallbackLink.style.display = 'none';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    }

    var now = Date.now();
    state.lastBackupAt = now;
    saveLastBackupAt(now);
    renderLastBackupNote();

    showToast(copy.exportCsvToast(result.stats.txCount));
    if (fromVoice) {
      speakText(copy.speakExportCsv(result.stats.txCount));
    }
  }

  function renderLastBackupNote() {
    var copy = t();
    if (!els.lastBackupNote) return;
    if (!state.lastBackupAt) {
      els.lastBackupNote.classList.add('hidden');
      els.lastBackupNote.textContent = '';
      return;
    }
    els.lastBackupNote.textContent = copy.lastBackupLabel(
      formatRelativeTime(state.lastBackupAt, state.lang)
    );
    els.lastBackupNote.classList.remove('hidden');
  }

  function runMonthlyOverviewQuery() {
    if (!window.AwaazMonthlyOverview || !window.AwaazMonthlyOverview.aggregateLast30Days) return;
    var copy = t();
    var ov = window.AwaazMonthlyOverview.aggregateLast30Days(state.customers, Date.now(), copy.locale);
    var sign = ov.netProfitTrend > 0 ? '+' : ov.netProfitTrend < 0 ? '−' : '';
    showAnswerCard({
      kicker: copy.monthlyHeading,
      main:
        copy.monthlyLegendCredit + ': ₹' + formatNum(ov.totalCredit) +
        ' · ' +
        copy.monthlyLegendPayment + ': ₹' + formatNum(ov.totalPayment),
      sub: copy.monthlyNetLabel + ': ' + sign + '₹' + formatNum(Math.abs(ov.netProfitTrend))
    });
    if (els.monthlyOverviewSection && typeof els.monthlyOverviewSection.scrollIntoView === 'function') {
      els.monthlyOverviewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    speakText(copy.speakMonthlySummary(ov));
  }

  function renderMonthlyOverview() {
    if (!window.AwaazMonthlyOverview || !els.monthlyOverviewSection) return;
    var copy = t();
    var ov = window.AwaazMonthlyOverview.aggregateLast30Days(state.customers, Date.now(), copy.locale);

    els.monthlyOverviewHeading.textContent = copy.monthlyHeading;
    els.monthlyOverviewSub.textContent = copy.monthlySub;
    els.monthlyOverviewRange.textContent = copy.monthlyRangeLabel(
      ov.days[0].shortLabel,
      ov.days[ov.days.length - 1].shortLabel,
      ov.activeDays
    );

    els.monthlyKpiCreditLabel.textContent = copy.monthlyCreditLabel;
    els.monthlyKpiCreditValue.textContent = '₹' + formatNum(ov.totalCredit);

    els.monthlyKpiPaymentLabel.textContent = copy.monthlyPaymentLabel;
    els.monthlyKpiPaymentValue.textContent = '₹' + formatNum(ov.totalPayment);

    els.monthlyKpiNetLabel.textContent = copy.monthlyNetLabel;
    var netSign = ov.netProfitTrend > 0 ? '+' : ov.netProfitTrend < 0 ? '−' : '';
    els.monthlyKpiNetValue.textContent = netSign + '₹' + formatNum(Math.abs(ov.netProfitTrend));
    els.monthlyKpiNetCard.classList.toggle('is-positive', ov.netProfitTrend >= 0);
    els.monthlyKpiNetCard.classList.toggle('is-negative', ov.netProfitTrend < 0);

    els.chartCreditPaymentTitle.textContent = copy.monthlyChartCreditPaymentTitle;
    els.chartNetTrendTitle.textContent = copy.monthlyChartNetTrendTitle;
    els.legendCreditText.textContent = copy.monthlyLegendCredit;
    els.legendPaymentText.textContent = copy.monthlyLegendPayment;
    els.legendNetPosText.textContent = copy.monthlyLegendNetPos;
    els.legendNetNegText.textContent = copy.monthlyLegendNetNeg;

    var selectedDay = null;
    if (state.selectedMonthlyDayKey) {
      for (var i = 0; i < ov.days.length; i++) {
        if (ov.days[i].dateKey === state.selectedMonthlyDayKey) {
          selectedDay = ov.days[i];
          break;
        }
      }
    }
    els.monthlyDayReadout.textContent = selectedDay
      ? copy.monthlyReadoutDay(selectedDay)
      : copy.monthlyReadoutHint;

    window.AwaazMonthlyOverview.renderMonthlyCharts({
      overview: ov,
      creditContainer: els.chartCreditPayment,
      netContainer: els.chartNetTrend,
      labels: {
        todayLabel: copy.todayWord,
        creditVsPaymentTitle: copy.monthlyChartCreditPaymentTitle,
        netTrendTitle: copy.monthlyChartNetTrendTitle
      },
      onSelectDay: function (dayObj) {
        if (!dayObj) return;
        state.selectedMonthlyDayKey = dayObj.dateKey;
        els.monthlyDayReadout.textContent = t().monthlyReadoutDay(dayObj);
      }
    });
  }

  function renderAvatarContent(avatarEl, customer, isCleared) {
    if (!avatarEl || !customer) return;
    avatarEl.innerHTML = '';
    avatarEl.classList.toggle('is-cleared', Boolean(isCleared));
    var hasPhoto = isSafePhotoDataUrl(customer.photo);
    avatarEl.classList.toggle('has-photo', hasPhoto);
    if (hasPhoto) {
      var img = document.createElement('img');
      img.className = 'customer-avatar-img';
      img.src = customer.photo;
      img.alt = customer.name;
      avatarEl.appendChild(img);
    } else {
      avatarEl.textContent = customer.name.charAt(0).toUpperCase();
    }
  }

  function stopCameraStream() {
    if (state.camera.stream) {
      if (window.AwaazCameraPhoto && window.AwaazCameraPhoto.stopStream) {
        window.AwaazCameraPhoto.stopStream(state.camera.stream);
      } else {
        var tracks = state.camera.stream.getTracks ? state.camera.stream.getTracks() : [];
        for (var i = 0; i < tracks.length; i++) {
          try { tracks[i].stop(); } catch (e) {}
        }
      }
      state.camera.stream = null;
    }
    state.camera.ready = false;
    if (els.detailCameraVideo) {
      els.detailCameraVideo.srcObject = null;
    }
  }

  function renderCameraPanel() {
    if (!els.detailCameraPanel) return;
    var copy = t();
    els.detailCameraPanel.classList.toggle('hidden', !state.camera.open);
    if (!state.camera.open) return;

    els.detailCameraHint.textContent = copy.cameraHint;
    els.cameraCaptureBtn.textContent = copy.capturePhotoBtn;
    els.cameraFlipBtn.textContent = copy.flipCameraBtn;
    els.cameraUploadFallbackBtn.textContent = copy.uploadFallbackBtn;
    els.cameraCancelBtn.textContent = copy.cancelBtn;
    els.detailCameraVideo.classList.toggle('is-mirrored', state.camera.facingMode === 'user');

    if (state.camera.error) {
      els.detailCameraError.textContent = state.camera.error;
      els.detailCameraError.classList.remove('hidden');
      els.cameraCaptureBtn.disabled = true;
    } else {
      els.detailCameraError.classList.add('hidden');
      els.detailCameraError.textContent = '';
      els.cameraCaptureBtn.disabled = !state.camera.ready;
    }
  }

  function closeCustomerCamera() {
    stopCameraStream();
    state.camera.open = false;
    state.camera.error = '';
    renderCameraPanel();
  }

  function startCustomerCameraStream() {
    var copy = t();
    stopCameraStream();
    state.camera.open = true;
    state.camera.error = '';
    state.camera.ready = false;
    renderCameraPanel();

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      state.camera.error = copy.cameraUnavailableError;
      renderCameraPanel();
      return;
    }

    var primaryConstraints = {
      video: {
        facingMode: { ideal: state.camera.facingMode },
        width: { ideal: 640 },
        height: { ideal: 640 }
      },
      audio: false
    };

    navigator.mediaDevices
      .getUserMedia(primaryConstraints)
      .catch(function (err) {
        if (err && (err.name === 'OverconstrainedError' || err.name === 'ConstraintNotSatisfiedError')) {
          return navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        }
        throw err;
      })
      .then(function (stream) {
        if (!state.camera.open || !state.selectedCustomerId) {
          if (window.AwaazCameraPhoto && window.AwaazCameraPhoto.stopStream) {
            window.AwaazCameraPhoto.stopStream(stream);
          }
          return;
        }
        state.camera.stream = stream;
        els.detailCameraVideo.srcObject = stream;
        els.detailCameraVideo.onloadedmetadata = function () {
          state.camera.ready = true;
          renderCameraPanel();
        };
        var playPromise = els.detailCameraVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {});
        }
        if (els.detailCameraVideo.readyState >= 2) {
          state.camera.ready = true;
          renderCameraPanel();
        }
      })
      .catch(function (err) {
        if (!state.camera.open) return;
        if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
          state.camera.error = copy.cameraDeniedError;
        } else {
          state.camera.error = copy.cameraUnavailableError;
        }
        renderCameraPanel();
      });
  }

  function saveCustomerPhotoDataUrl(customer, dataUrl) {
    var copy = t();
    if (!customer || !isSafePhotoDataUrl(dataUrl)) {
      showToast(copy.photoInvalidFileToast);
      return false;
    }
    var previous = customer.photo || '';
    customer.photo = dataUrl;
    var ok = saveCustomers(state.customers);
    if (!ok) {
      customer.photo = previous;
      showToast(copy.photoStorageFullToast);
      return false;
    }
    closeCustomerCamera();
    renderAll();
    showToast(copy.photoSavedToast(customer.name));
    return true;
  }

  function captureCustomerPhoto() {
    var customer = findCustomerById(state.selectedCustomerId);
    var copy = t();
    if (!customer || !els.detailCameraVideo || !window.AwaazCameraPhoto) return;

    var vw = els.detailCameraVideo.videoWidth;
    var vh = els.detailCameraVideo.videoHeight;
    if (!vw || !vh) {
      showToast(copy.cameraUnavailableError);
      return;
    }

    var dataUrl = window.AwaazCameraPhoto.captureSquareJpegFromSource(
      els.detailCameraVideo,
      vw,
      vh,
      {
        size: 240,
        quality: 0.78,
        mirror: state.camera.facingMode === 'user'
      }
    );
    saveCustomerPhotoDataUrl(customer, dataUrl);
  }

  function handlePhotoFileSelected(file) {
    var customer = findCustomerById(state.selectedCustomerId);
    var copy = t();
    if (!customer || !file || !window.AwaazCameraPhoto) return;

    window.AwaazCameraPhoto
      .compressImageFile(file, { size: 240, quality: 0.78 })
      .then(function (dataUrl) {
        saveCustomerPhotoDataUrl(customer, dataUrl);
      })
      .catch(function () {
        showToast(copy.photoInvalidFileToast);
      });
  }

  function removeCustomerPhoto() {
    var customer = findCustomerById(state.selectedCustomerId);
    if (!customer || !customer.photo) return;
    customer.photo = '';
    saveCustomers(state.customers);
    closeCustomerCamera();
    renderAll();
    showToast(t().photoRemovedToast(customer.name));
  }

  function openDetailSheet(customerId) {
    var customer = findCustomerById(customerId);
    if (!customer) return;
    if (state.selectedCustomerId !== customerId) {
      closeCustomerCamera();
    }
    state.selectedCustomerId = customerId;
    renderDetailSheet(customer);
    els.detailBackdrop.classList.remove('hidden');
    els.detailBackdrop.setAttribute('aria-hidden', 'false');
  }

  function renderDetailSheet(customer) {
    var copy = t();
    var rawBal = computeRawBalance(customer);
    var dueBal = Math.max(0, rawBal);
    var isCleared = dueBal <= 0;
    var hasPhoto = isSafePhotoDataUrl(customer.photo);

    renderAvatarContent(els.detailAvatar, customer, isCleared);
    if (els.detailAvatarBtn) {
      els.detailAvatarBtn.setAttribute('aria-label', hasPhoto ? copy.changePhotoBtn : copy.takePhotoBtn);
      els.detailAvatarBtn.title = hasPhoto ? copy.changePhotoBtn : copy.takePhotoBtn;
    }
    if (els.detailCameraBtnText) {
      els.detailCameraBtnText.textContent = hasPhoto ? copy.changePhotoBtn : copy.takePhotoBtn;
    }
    if (els.detailPhotoUploadText) {
      els.detailPhotoUploadText.textContent = copy.uploadPhotoBtn;
    }
    if (els.detailPhotoRemoveText) {
      els.detailPhotoRemoveText.textContent = copy.removePhotoBtn;
    }
    if (els.detailPhotoRemoveBtn) {
      els.detailPhotoRemoveBtn.classList.toggle('hidden', !hasPhoto);
    }
    renderCameraPanel();

    els.detailName.textContent = customer.name;
    els.detailBalance.textContent = '₹' + formatNum(dueBal);
    els.detailBalance.classList.toggle('is-cleared', isCleared);

    if (rawBal < 0) {
      els.detailStatus.textContent =
        copy.clearedWord + ' (' + copy.advanceWord + ': ₹' + formatNum(Math.abs(rawBal)) + ')';
    } else if (isCleared) {
      els.detailStatus.textContent = copy.clearedWord;
    } else {
      els.detailStatus.textContent = copy.dueWord;
    }

    if (dueBal > 0) {
      els.detailWhatsappBtn.href = buildWhatsAppUrl(customer, dueBal);
      els.detailWhatsappBtn.classList.remove('is-disabled');
      els.detailWhatsappBtn.setAttribute('aria-disabled', 'false');
    } else {
      els.detailWhatsappBtn.href = buildThankYouUrl(customer);
      els.detailWhatsappBtn.classList.add('is-disabled');
      els.detailWhatsappBtn.setAttribute('aria-disabled', 'true');
    }

    // Phone & reminder controls
    els.detailPhoneLabel.textContent = copy.phoneLabel;
    els.detailPhoneSaveBtn.textContent = copy.phoneSaveBtn;
    els.detailPhoneInput.value = customer.phone || '';
    els.detailPhoneError.classList.add('hidden');
    els.detailPhoneError.textContent = '';

    els.detailOptoutToggle.checked = Boolean(customer.optOut);
    els.detailOptoutText.textContent = copy.optOutText;

    var now = Date.now();
    var isSnoozed = Boolean(customer.snoozeUntil && customer.snoozeUntil > now);
    els.detailSnoozeBtn.textContent = isSnoozed ? copy.clearSnoozeBtn : copy.snooze3DaysBtn;
    if (isSnoozed) {
      var dateStr = new Date(customer.snoozeUntil).toLocaleDateString(copy.locale, {
        day: 'numeric',
        month: 'short'
      });
      els.detailSnoozeMeta.textContent = copy.snoozedUntilText(dateStr);
      els.detailSnoozeMeta.classList.remove('hidden');
    } else {
      els.detailSnoozeMeta.classList.add('hidden');
      els.detailSnoozeMeta.textContent = '';
    }

    els.detailTabHistory.classList.toggle('active', state.detailTab === 'history');
    els.detailTabItems.classList.toggle('active', state.detailTab === 'items');
    els.detailTabReminders.classList.toggle('active', state.detailTab === 'reminders');
    els.detailTabHistory.setAttribute('aria-selected', state.detailTab === 'history' ? 'true' : 'false');
    els.detailTabItems.setAttribute('aria-selected', state.detailTab === 'items' ? 'true' : 'false');
    els.detailTabReminders.setAttribute('aria-selected', state.detailTab === 'reminders' ? 'true' : 'false');

    els.detailHistoryList.classList.toggle('hidden', state.detailTab !== 'history');
    els.detailItemsList.classList.toggle('hidden', state.detailTab !== 'items');
    els.detailRemindersList.classList.toggle('hidden', state.detailTab !== 'reminders');

    renderDetailHistory(customer);
    renderDetailItems(customer);
    renderDetailReminders(customer);
  }

  function renderDetailHistory(customer) {
    var copy = t();
    els.detailHistoryList.innerHTML = '';

    if (customer.entries.length === 0) {
      var emptyMsg = document.createElement('p');
      emptyMsg.className = 'empty-ledger';
      emptyMsg.textContent = copy.noHistory;
      els.detailHistoryList.appendChild(emptyMsg);
      return;
    }

    var sortedEntries = customer.entries.slice().sort(function (a, b) {
      return (b.d || 0) - (a.d || 0);
    });

    for (var i = 0; i < sortedEntries.length; i++) {
      (function (entry) {
        var row = document.createElement('div');
        row.className = 'history-item';

        var top = document.createElement('div');
        top.className = 'history-item-top';

        var main = document.createElement('div');
        main.className = 'history-item-main';

        var typeEl = document.createElement('p');
        typeEl.className = 'history-item-type' + (entry.t === 'payment' ? ' is-payment' : '');
        typeEl.textContent = entry.t === 'payment' ? copy.paymentLabel : copy.creditLabel;

        var metaEl = document.createElement('p');
        metaEl.className = 'history-item-meta';
        var timeStr = formatRelativeTime(entry.d, state.lang);
        metaEl.textContent = entry.note ? timeStr + ' · ' + entry.note : timeStr;

        main.appendChild(typeEl);
        main.appendChild(metaEl);

        var right = document.createElement('div');
        right.className = 'history-item-right';

        var amtEl = document.createElement('span');
        amtEl.className =
          'history-item-amount tabular-nums' + (entry.t === 'payment' ? ' is-payment' : '');
        amtEl.textContent =
          (entry.t === 'payment' ? '−₹' : '+₹') + formatNum(entry.a);

        var delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'delete-entry-btn';
        delBtn.setAttribute('aria-label', copy.deleteEntryLabel);
        delBtn.title = copy.deleteEntryLabel;
        delBtn.innerHTML =
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
        delBtn.addEventListener('click', function () {
          deleteCustomerEntry(customer.id, entry.id);
        });

        right.appendChild(amtEl);
        right.appendChild(delBtn);

        top.appendChild(main);
        top.appendChild(right);
        row.appendChild(top);

        if (entry.t === 'credit' && Array.isArray(entry.items) && entry.items.length > 0) {
          var isExpanded = Boolean(state.expandedEntries[entry.id]);

          var expandBtn = document.createElement('button');
          expandBtn.type = 'button';
          expandBtn.className = 'expand-items-btn';
          expandBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
          expandBtn.textContent =
            (isExpanded ? '▾ ' : '▸ ') + copy.itemsCountLabel(entry.items.length);

          var drawer = document.createElement('div');
          drawer.className = 'entry-items-drawer' + (isExpanded ? '' : ' hidden');

          for (var j = 0; j < entry.items.length; j++) {
            var it = entry.items[j];
            var line = document.createElement('div');
            line.className = 'entry-item-line';

            var lbl = document.createElement('span');
            lbl.textContent = [it.qty, it.unit, it.name].filter(Boolean).join(' ');

            var prc = document.createElement('span');
            prc.className = 'entry-item-line-price tabular-nums';
            prc.textContent = '₹' + formatNum(it.price);

            line.appendChild(lbl);
            line.appendChild(prc);
            drawer.appendChild(line);
          }

          expandBtn.addEventListener('click', function () {
            state.expandedEntries[entry.id] = !state.expandedEntries[entry.id];
            var nowOpen = Boolean(state.expandedEntries[entry.id]);
            drawer.classList.toggle('hidden', !nowOpen);
            expandBtn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
            expandBtn.textContent =
              (nowOpen ? '▾ ' : '▸ ') + copy.itemsCountLabel(entry.items.length);
          });

          row.appendChild(expandBtn);
          row.appendChild(drawer);
        }

        els.detailHistoryList.appendChild(row);
      })(sortedEntries[i]);
    }
  }

  function renderDetailItems(customer) {
    var copy = t();
    els.detailItemsList.innerHTML = '';
    var agg = getCustomerAggregatedItems(customer);

    if (agg.length === 0) {
      var emptyMsg = document.createElement('p');
      emptyMsg.className = 'empty-ledger';
      emptyMsg.textContent = copy.noCustomerItems;
      els.detailItemsList.appendChild(emptyMsg);
      return;
    }

    for (var i = 0; i < agg.length; i++) {
      var item = agg[i];
      var row = document.createElement('div');
      row.className = 'customer-item-agg-row';

      var left = document.createElement('div');
      var nameEl = document.createElement('p');
      nameEl.className = 'customer-item-agg-name';
      nameEl.textContent = item.name;
      var subEl = document.createElement('p');
      subEl.className = 'customer-item-agg-sub';
      subEl.textContent = copy.timesTaken(item.times, item.totalQty, item.unit);
      left.appendChild(nameEl);
      left.appendChild(subEl);

      var totalEl = document.createElement('span');
      totalEl.className = 'customer-item-agg-total tabular-nums';
      totalEl.textContent = '₹' + formatNum(item.totalSpent);

      row.appendChild(left);
      row.appendChild(totalEl);
      els.detailItemsList.appendChild(row);
    }
  }

  function renderDetailReminders(customer) {
    var copy = t();
    els.detailRemindersList.innerHTML = '';
    var list = Array.isArray(customer.reminders) ? customer.reminders.slice() : [];
    list.sort(function (a, b) { return b.d - a.d; });

    if (list.length === 0) {
      var emptyMsg = document.createElement('p');
      emptyMsg.className = 'empty-ledger';
      emptyMsg.textContent = copy.noPastReminders;
      els.detailRemindersList.appendChild(emptyMsg);
      return;
    }

    for (var i = 0; i < list.length; i++) {
      var rem = list[i];
      var row = document.createElement('div');
      row.className = 'reminder-history-row';

      var left = document.createElement('div');
      var dateEl = document.createElement('p');
      dateEl.className = 'reminder-history-date';
      dateEl.textContent = formatRelativeTime(rem.d, state.lang);

      var subEl = document.createElement('p');
      subEl.className = 'reminder-history-sub';
      subEl.textContent = copy.reminderSentLabel(list.length - i);

      left.appendChild(dateEl);
      left.appendChild(subEl);

      var amtEl = document.createElement('span');
      amtEl.className = 'reminder-history-amount tabular-nums';
      amtEl.textContent = copy.dueThenLabel(rem.amountDue);

      row.appendChild(left);
      row.appendChild(amtEl);
      els.detailRemindersList.appendChild(row);
    }
  }

  function closeDetailSheet() {
    closeCustomerCamera();
    state.selectedCustomerId = null;
    els.detailBackdrop.classList.add('hidden');
    els.detailBackdrop.setAttribute('aria-hidden', 'true');
  }

  function deleteCustomerEntry(customerId, entryId) {
    var customer = findCustomerById(customerId);
    if (!customer) return;
    customer.entries = customer.entries.filter(function (e) {
      return e.id !== entryId;
    });
    saveCustomers(state.customers);
    renderAll();
    renderDetailSheet(customer);
    showToast(t().deletedToast);
  }

  function getSortedCustomers() {
    return state.customers.slice().sort(function (a, b) {
      var diff = computeDueBalance(b) - computeDueBalance(a);
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name);
    });
  }

  function renderSummary() {
    var copy = t();
    var totalDue = 0;
    var dueCount = 0;
    var clearedCount = 0;

    for (var i = 0; i < state.customers.length; i++) {
      var bal = computeDueBalance(state.customers[i]);
      if (bal > 0) {
        totalDue += bal;
        dueCount += 1;
      } else {
        clearedCount += 1;
      }
    }

    els.totalDueAmount.textContent = '₹' + formatNum(totalDue);
    els.totalDueMeta.textContent = copy.customersDueMeta(dueCount, clearedCount);
  }

  function renderDailyTarget() {
    if (!els.dailyTargetCard || !window.AwaazDailyTarget) return;
    var copy = t();
    var progress = window.AwaazDailyTarget.computeTodayCollectionProgress(
      state.customers,
      state.dailyTarget,
      Date.now()
    );
    var ring = window.AwaazDailyTarget.computeRingGeometry(38, progress.clampedRatio);

    els.dailyTargetTitle.textContent = copy.dailyTargetTitle;
    els.editTargetBtn.textContent = copy.dailyTargetEditBtn;
    els.targetSaveBtn.textContent = copy.dailyTargetSaveBtn;
    els.targetCancelBtn.textContent = copy.dailyTargetCancelBtn;

    els.dailyTargetCard.classList.toggle('is-goal-reached', progress.goalReached);
    els.targetRingFill.setAttribute('stroke-dasharray', String(ring.circumference));
    els.targetRingFill.setAttribute('stroke-dashoffset', String(ring.dashOffset));
    els.targetRingPercent.textContent = progress.target > 0 ? progress.percent + '%' : '—';

    if (progress.target > 0) {
      els.dailyTargetProgress.textContent =
        '₹' + formatNum(progress.todayCollected) + ' / ₹' + formatNum(progress.target);
      els.dailyTargetStatus.textContent = progress.goalReached
        ? copy.dailyTargetReached(progress.surplus, progress.todayPaymentCount)
        : copy.dailyTargetRemaining(progress.remaining, progress.todayPaymentCount);
    } else {
      els.dailyTargetProgress.textContent = '₹' + formatNum(progress.todayCollected);
      els.dailyTargetStatus.textContent = copy.dailyTargetNoGoal;
    }

    els.targetEditForm.classList.toggle('hidden', !state.editingTarget);
  }

  function openTargetEditor() {
    state.editingTarget = true;
    els.targetAmountInput.value = String(state.dailyTarget || 0);
    els.targetEditError.classList.add('hidden');
    els.targetEditError.textContent = '';
    renderDailyTarget();
    setTimeout(function () {
      els.targetAmountInput.focus();
      els.targetAmountInput.select();
    }, 30);
  }

  function closeTargetEditor() {
    state.editingTarget = false;
    els.targetEditError.classList.add('hidden');
    els.targetEditError.textContent = '';
    renderDailyTarget();
  }

  function applyDailyTargetValue(rawVal) {
    var copy = t();
    var normalized = window.AwaazDailyTarget
      ? window.AwaazDailyTarget.normalizeDailyTarget(rawVal)
      : Number(rawVal);
    if (normalized === null || !isFinite(normalized) || normalized < 0) {
      els.targetEditError.textContent = copy.dailyTargetInvalidError;
      els.targetEditError.classList.remove('hidden');
      return false;
    }
    state.dailyTarget = normalized;
    saveDailyTarget(normalized);
    state.editingTarget = false;
    els.targetEditError.classList.add('hidden');
    renderDailyTarget();
    showToast(copy.dailyTargetSavedToast(normalized));
    return true;
  }

  function handleSetDailyTargetVoice(amount) {
    var copy = t();
    if (!applyDailyTargetValue(amount)) {
      speakText(copy.dailyTargetInvalidError);
      return;
    }
    var progress = window.AwaazDailyTarget.computeTodayCollectionProgress(
      state.customers,
      state.dailyTarget,
      Date.now()
    );
    showAnswerCard({
      kicker: copy.dailyTargetAnswerKicker,
      main: '₹' + formatNum(progress.todayCollected) + ' / ₹' + formatNum(progress.target),
      sub: progress.goalReached
        ? copy.dailyTargetReached(progress.surplus, progress.todayPaymentCount)
        : copy.dailyTargetRemaining(progress.remaining, progress.todayPaymentCount)
    });
    speakText(copy.dailyTargetSavedToast(progress.target));
  }

  function runDailyTargetQuery() {
    if (!window.AwaazDailyTarget) return;
    var copy = t();
    var progress = window.AwaazDailyTarget.computeTodayCollectionProgress(
      state.customers,
      state.dailyTarget,
      Date.now()
    );
    showAnswerCard({
      kicker: copy.dailyTargetAnswerKicker,
      main: progress.target > 0
        ? '₹' + formatNum(progress.todayCollected) + ' / ₹' + formatNum(progress.target) + ' (' + progress.percent + '%)'
        : '₹' + formatNum(progress.todayCollected),
      sub: progress.target > 0
        ? (progress.goalReached
            ? copy.dailyTargetReached(progress.surplus, progress.todayPaymentCount)
            : copy.dailyTargetRemaining(progress.remaining, progress.todayPaymentCount))
        : copy.dailyTargetNoGoal
    });
    speakText(copy.speakDailyTarget(progress.todayCollected, progress.target, progress.percent));
  }

  function renderReminderBanner() {
    var copy = t();
    var now = Date.now();
    var q = window.RemindersProvider
      ? window.RemindersProvider.computeReminderQueue(state.customers, state.settings, now)
      : { items: [], count: 0, totalDue: 0 };
    var recovered = window.RemindersProvider
      ? window.RemindersProvider.computeRecoveredThisWeek(state.customers, now)
      : 0;

    if (!state.settings.autoEnabled) {
      els.reminderBannerTitle.textContent = copy.reminderBannerPaused;
      els.reminderBannerBtn.classList.add('is-empty');
    } else if (q.count > 0) {
      els.reminderBannerTitle.textContent = copy.reminderBannerDue(q.count, q.totalDue);
      els.reminderBannerBtn.classList.remove('is-empty');
    } else {
      els.reminderBannerTitle.textContent = copy.reminderBannerEmpty;
      els.reminderBannerBtn.classList.add('is-empty');
    }

    if (isQuietHoursNow()) {
      els.reminderQuietNote.textContent = copy.quietHoursNote;
      els.reminderQuietNote.classList.remove('hidden');
    } else {
      els.reminderQuietNote.classList.add('hidden');
      els.reminderQuietNote.textContent = '';
    }

    els.recoveredWeekLabel.textContent = copy.recoveredThisWeekLabel;
    els.recoveredWeekAmount.textContent = '₹' + formatNum(recovered);
  }

  function openQueueSheet(mode, customSendIds) {
    state.queueMode = mode || 'list';
    if (state.queueMode === 'list') {
      var q = window.RemindersProvider.computeReminderQueue(state.customers, state.settings, Date.now());
      state.queueSelectedIds = {};
      for (var i = 0; i < q.items.length; i++) {
        state.queueSelectedIds[q.items[i].customer.id] = true;
      }
    } else if (state.queueMode === 'send' && Array.isArray(customSendIds) && customSendIds.length > 0) {
      state.sendSession = {
        ids: customSendIds.slice(),
        index: 0,
        answered: false
      };
    }

    renderQueueSheet();
    els.queueBackdrop.classList.remove('hidden');
    els.queueBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeQueueSheet() {
    state.sendSession = null;
    els.queueBackdrop.classList.add('hidden');
    els.queueBackdrop.setAttribute('aria-hidden', 'true');
  }

  function renderQueueSheet() {
    var copy = t();
    var now = Date.now();
    var q = window.RemindersProvider.computeReminderQueue(state.customers, state.settings, now);

    els.queueListView.classList.toggle('hidden', state.queueMode !== 'list');
    els.queueSendView.classList.toggle('hidden', state.queueMode !== 'send');
    els.queueSettingsView.classList.toggle('hidden', state.queueMode !== 'settings');

    if (state.queueMode === 'settings') {
      els.queueTitle.textContent = copy.settingsTitle;
      els.queueSubtitle.textContent = '';
      els.queueSettingsToggleBtn.textContent = copy.backToQueueBtn;
      populateSettingsForm();
      return;
    }

    els.queueTitle.textContent = copy.queueTitle;
    els.queueSettingsToggleBtn.textContent = copy.settingsBtn;

    if (state.queueMode === 'send') {
      els.queueSubtitle.textContent = '';
      renderSequentialSendStep();
      return;
    }

    // List mode
    els.queueSubtitle.textContent = q.count > 0 ? copy.queueSubtitle(q.count, q.totalDue) : '';

    var providerProbe = window.RemindersProvider.sendReminder({ phone: '', message: '' });
    els.queueProviderNotice.textContent =
      (providerProbe && providerProbe.notice) || 'Auto-send key not set. Using one-tap sending.';

    var quiet = isQuietHoursNow();
    if (quiet) {
      els.queueQuietBanner.textContent = copy.quietHoursBlockNote;
      els.queueQuietBanner.classList.remove('hidden');
    } else {
      els.queueQuietBanner.classList.add('hidden');
      els.queueQuietBanner.textContent = '';
    }

    els.queueItemsList.innerHTML = '';

    if (q.items.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-ledger';
      empty.textContent = copy.queueEmpty;
      els.queueItemsList.appendChild(empty);
      els.queueSendAllBtn.disabled = true;
      els.queueSendAllBtn.textContent = copy.sendAllBtn;
      return;
    }

    els.queueSendAllBtn.disabled = quiet;
    els.queueSendAllBtn.textContent = copy.sendAllBtn;

    for (var i = 0; i < q.items.length; i++) {
      (function (entry) {
        var c = entry.customer;
        var row = document.createElement('div');
        row.className = 'queue-item-row';

        var top = document.createElement('div');
        top.className = 'queue-item-top';

        var chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.className = 'queue-checkbox';
        chk.checked = Boolean(state.queueSelectedIds[c.id]);
        chk.setAttribute('aria-label', c.name);
        chk.addEventListener('change', function () {
          state.queueSelectedIds[c.id] = chk.checked;
        });

        var info = document.createElement('div');
        info.className = 'queue-item-info';

        var nameEl = document.createElement('p');
        nameEl.className = 'queue-item-name';
        nameEl.textContent = c.name;

        var metaParts = [];
        metaParts.push(
          entry.daysSince === null ? copy.neverReminded : copy.daysAgoLabel(entry.daysSince)
        );
        if (entry.hasPhone) {
          metaParts.push(window.RemindersProvider.formatIndianPhoneDisplay(c.phone));
        }

        var metaEl = document.createElement('p');
        metaEl.className = 'queue-item-meta tabular-nums';
        metaEl.textContent = metaParts.join(' · ');

        info.appendChild(nameEl);
        info.appendChild(metaEl);

        var dueEl = document.createElement('span');
        dueEl.className = 'queue-item-due tabular-nums';
        dueEl.textContent = '₹' + formatNum(entry.balance);

        top.appendChild(chk);
        top.appendChild(info);
        top.appendChild(dueEl);
        row.appendChild(top);

        var actions = document.createElement('div');
        actions.className = 'queue-item-actions';

        if (!entry.hasPhone) {
          var addNumBtn = document.createElement('button');
          addNumBtn.type = 'button';
          addNumBtn.className = 'queue-action-btn is-add-phone';
          addNumBtn.textContent = copy.addNumberBtn;
          addNumBtn.addEventListener('click', function () {
            closeQueueSheet();
            openDetailSheet(c.id);
            setTimeout(function () {
              els.detailPhoneInput.focus();
            }, 60);
          });
          actions.appendChild(addNumBtn);
        }

        var sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.className = 'queue-action-btn is-send';
        sendBtn.textContent = copy.sendOneBtn;
        sendBtn.disabled = quiet;
        sendBtn.addEventListener('click', function () {
          startGuidedSend([c.id]);
        });
        actions.appendChild(sendBtn);

        var snoozeBtn = document.createElement('button');
        snoozeBtn.type = 'button';
        snoozeBtn.className = 'queue-action-btn';
        snoozeBtn.textContent = copy.snoozeShortBtn;
        snoozeBtn.addEventListener('click', function () {
          c.snoozeUntil = Date.now() + 3 * 24 * 3600 * 1000;
          saveCustomers(state.customers);
          renderAll();
          renderQueueSheet();
        });
        actions.appendChild(snoozeBtn);

        row.appendChild(actions);
        els.queueItemsList.appendChild(row);
      })(q.items[i]);
    }
  }

  function startGuidedSend(ids) {
    if (!ids || ids.length === 0) return;
    state.sendSession = {
      ids: ids.slice(),
      index: 0,
      answered: false
    };
    state.queueMode = 'send';
    renderQueueSheet();
  }

  function renderSequentialSendStep() {
    var copy = t();
    var sess = state.sendSession;
    if (!sess || sess.index >= sess.ids.length) {
      state.queueMode = 'list';
      state.sendSession = null;
      renderQueueSheet();
      return;
    }

    var customer = findCustomerById(sess.ids[sess.index]);
    if (!customer) {
      sess.index += 1;
      renderSequentialSendStep();
      return;
    }

    var due = computeDueBalance(customer);
    var msgText = buildReminderText(customer, due);
    var providerRes = window.RemindersProvider.sendReminder({
      phone: customer.phone || '',
      message: msgText
    });

    els.sendStepCounter.textContent = (sess.index + 1) + ' / ' + sess.ids.length;
    els.sendBackBtn.textContent = copy.backToQueueBtn;
    els.sendCustomerName.textContent = customer.name;
    if (els.sendCustomerAvatar) {
      if (isSafePhotoDataUrl(customer.photo)) {
        renderAvatarContent(els.sendCustomerAvatar, customer, due <= 0);
        els.sendCustomerAvatar.classList.remove('hidden');
      } else {
        els.sendCustomerAvatar.classList.add('hidden');
      }
    }

    var phoneCheck = window.RemindersProvider.validateIndianPhone(customer.phone || '');
    var metaPhone = phoneCheck.valid
      ? window.RemindersProvider.formatIndianPhoneDisplay(phoneCheck.normalized)
      : copy.missingPhoneHint;
    els.sendCustomerMeta.textContent = '₹' + formatNum(due) + ' · ' + metaPhone;

    if ((customer.remindCount || 0) >= 2) {
      els.sendEscalationNote.textContent = copy.escalationNotice((customer.remindCount || 0) + 1);
      els.sendEscalationNote.classList.remove('hidden');
    } else {
      els.sendEscalationNote.classList.add('hidden');
    }

    els.sendMessagePreview.textContent = msgText;

    if (!phoneCheck.valid) {
      els.sendInlinePhone.classList.remove('hidden');
      els.sendPhoneLabel.textContent = copy.addNumberBtn + ' (+91)';
      els.sendPhoneSaveBtn.textContent = copy.phoneSaveBtn;
      els.sendPhoneInput.value = '';
    } else {
      els.sendInlinePhone.classList.add('hidden');
    }

    els.sendWaLink.href = buildWhatsAppLinkWithText(customer, providerRes.message || msgText);
    els.sendWaLink.textContent = copy.openWhatsAppBtn;

    els.sendConfirmPrompt.textContent = copy.sendConfirmPrompt;
    els.sendYesBtn.textContent = copy.sendYesBtn;
    els.sendNoBtn.textContent = copy.sendNoBtn;

    els.sendConfirmBox.classList.toggle('hidden', sess.answered);
    els.sendNextBtn.classList.toggle('hidden', !sess.answered);
    var isLast = sess.index >= sess.ids.length - 1;
    els.sendNextBtn.textContent = isLast ? copy.doneQueueBtn : copy.nextCustomerBtn;
  }

  function recordReminderSent(customer) {
    if (!customer) return;
    var now = Date.now();
    var due = computeDueBalance(customer);
    customer.lastRemindedAt = now;
    customer.remindCount = (Number(customer.remindCount) || 0) + 1;
    customer.snoozeUntil = null;
    if (!Array.isArray(customer.reminders)) customer.reminders = [];
    customer.reminders.push({
      id: 'rem_' + now + '_' + Math.random().toString(36).slice(2, 6),
      d: now,
      amountDue: due
    });
    saveCustomers(state.customers);
    renderAll();
  }

  function populateSettingsForm() {
    var copy = t();
    els.settingAutoLabel.textContent = copy.settingAutoLabel;
    els.settingRepeatLabel.textContent = copy.settingRepeatLabel;
    els.settingMinLabel.textContent = copy.settingMinLabel;
    els.settingLangLabel.textContent = copy.settingLangLabel;
    els.settingLangOptAuto.textContent = copy.settingLangAutoOpt;
    els.settingQuietLabel.textContent = copy.settingQuietLabel;
    els.settingsBackBtn.textContent = copy.settingsBackBtn;
    els.settingsSaveBtn.textContent = copy.settingsSaveBtn;

    els.settingAutoEnabled.checked = Boolean(state.settings.autoEnabled);
    els.settingRepeatDays.value = String(state.settings.repeatDays);
    els.settingMinDue.value = String(state.settings.minDue);
    els.settingMsgLang.value = state.settings.messageLang || 'auto';
    els.settingQuietHours.checked = Boolean(state.settings.quietHoursEnabled);
  }

  function renderTopItemsStrip() {
    var copy = t();
    var top = getTodayTopItems();
    els.topItemsStrip.innerHTML = '';

    if (top.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'top-items-empty';
      empty.textContent = copy.noTopItemsToday;
      els.topItemsStrip.appendChild(empty);
      return;
    }

    for (var i = 0; i < top.length && i < 8; i++) {
      var it = top[i];
      var cell = document.createElement('div');
      cell.className = 'top-item-cell';

      var nameEl = document.createElement('p');
      nameEl.className = 'top-item-name';
      nameEl.textContent = it.name;

      var statsEl = document.createElement('p');
      statsEl.className = 'top-item-stats tabular-nums';
      statsEl.textContent =
        it.totalQty + (it.unit ? ' ' + it.unit : '') + ' · ₹' + formatNum(it.totalAmount);

      cell.appendChild(nameEl);
      cell.appendChild(statsEl);
      els.topItemsStrip.appendChild(cell);
    }
  }

  function renderCustomerList() {
    var copy = t();
    var sorted = getSortedCustomers();
    var searchLow = state.search.trim().toLowerCase();

    var filtered = sorted.filter(function (cust) {
      var bal = computeDueBalance(cust);
      if (state.filter === 'due' && bal <= 0) return false;
      if (state.filter === 'cleared' && bal > 0) return false;
      if (searchLow && cust.name.toLowerCase().indexOf(searchLow) === -1) return false;
      return true;
    });

    els.ledgerCount.textContent = String(filtered.length);
    els.customerList.innerHTML = '';

    if (filtered.length === 0) {
      var emptyEl = document.createElement('div');
      emptyEl.className = 'empty-ledger';
      emptyEl.textContent = copy.noCustomers;
      els.customerList.appendChild(emptyEl);
      return;
    }

    for (var i = 0; i < filtered.length; i++) {
      (function (customer) {
        var bal = computeDueBalance(customer);
        var isCleared = bal <= 0;
        var entryCount = customer.entries.length;
        var lastEntry = customer.entries[entryCount - 1];
        var recentItems = getCustomerRecentItems(customer);

        var row = document.createElement('div');
        row.className = 'customer-row';
        row.setAttribute('role', 'listitem');

        var trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'customer-row-trigger';
        trigger.addEventListener('click', function () {
          openDetailSheet(customer.id);
        });

        var avatar = document.createElement('span');
        avatar.className = 'customer-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        renderAvatarContent(avatar, customer, isCleared);

        var info = document.createElement('span');
        info.className = 'customer-info';

        var nameEl = document.createElement('span');
        nameEl.className = 'customer-name';
        nameEl.style.display = 'block';
        nameEl.textContent = customer.name;

        var metaEl = document.createElement('span');
        metaEl.className = 'customer-meta';
        metaEl.style.display = 'block';
        var entryLabel = entryCount + ' ' + (entryCount === 1 ? copy.entryWord : copy.entriesWord);
        if (recentItems.length > 0) {
          var itemNames = recentItems.slice(0, 2).map(function (it) { return it.name; }).join(', ');
          metaEl.textContent = entryLabel + ' · ' + itemNames;
        } else if (lastEntry) {
          metaEl.textContent = entryLabel + ' · ' + formatRelativeTime(lastEntry.d, state.lang);
        } else {
          metaEl.textContent = entryLabel;
        }

        info.appendChild(nameEl);
        info.appendChild(metaEl);

        var balWrap = document.createElement('span');
        balWrap.className = 'customer-balance-wrap';

        var balEl = document.createElement('span');
        balEl.className = 'customer-balance tabular-nums' + (isCleared ? ' is-cleared' : '');
        balEl.textContent = '₹' + formatNum(bal);

        var statusEl = document.createElement('span');
        statusEl.className = 'customer-balance-label' + (isCleared ? ' is-cleared' : '');
        statusEl.textContent = isCleared ? copy.clearedWord : copy.dueWord;

        balWrap.appendChild(balEl);
        balWrap.appendChild(statusEl);

        trigger.appendChild(avatar);
        trigger.appendChild(info);
        trigger.appendChild(balWrap);

        row.appendChild(trigger);

        if (!isCleared) {
          var waBtn = document.createElement('a');
          waBtn.href = buildWhatsAppUrl(customer, bal);
          waBtn.target = '_blank';
          waBtn.rel = 'noopener noreferrer';
          waBtn.className = 'whatsapp-row-btn';
          waBtn.setAttribute('aria-label', copy.whatsappDetail + ' — ' + customer.name);
          waBtn.innerHTML =
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>' +
            '<span class="whatsapp-row-label">' +
            copy.whatsappShort +
            '</span>';
          row.appendChild(waBtn);
        }

        els.customerList.appendChild(row);
      })(filtered[i]);
    }
  }

  function applyLanguageCopy() {
    var copy = t();
    document.documentElement.lang = copy.langPrefix;
    els.brandTitle.textContent = copy.brandTitle;
    els.headerLangLabel.textContent = copy.nativeName;
    els.totalDueLabel.textContent = copy.totalDueLabel;
    els.askTotalText.textContent = copy.askTotalText;
    els.topItemsTitle.textContent = copy.topItemsTitle;
    els.askTodayItemsText.textContent = copy.askTodayItemsText;
    els.voiceInput.placeholder = copy.typingPlaceholder;
    els.typingSubmit.textContent = copy.typingSubmit;
    els.ledgerHeading.textContent = copy.ledgerHeading;
    if (els.exportCsvText) els.exportCsvText.textContent = copy.exportCsvBtn;
    els.customerSearch.placeholder = copy.searchPlaceholder;
    els.filterAll.textContent = copy.filterAll;
    els.filterDue.textContent = copy.filterDue;
    els.filterCleared.textContent = copy.filterCleared;
    els.resetDemoBtn.textContent = copy.resetDemo;
    els.missingNameLabel.textContent = copy.missingNameLabel;
    els.confirmCancelBtn.textContent = copy.cancelBtn;
    els.confirmSaveBtn.textContent = copy.saveBtn;
    els.detailWhatsappText.textContent = copy.whatsappDetail;
    els.detailAddCreditBtn.textContent = copy.addCreditBtn;
    els.detailAddPaymentBtn.textContent = copy.addPaymentBtn;
    els.detailTabHistory.textContent = copy.tabHistory;
    els.detailTabItems.textContent = copy.tabItems;
    els.detailTabReminders.textContent = copy.tabReminders;

    var sampleBtns = document.querySelectorAll('.sample-btn');
    for (var i = 0; i < sampleBtns.length; i++) {
      var key = sampleBtns[i].getAttribute('data-sample-key');
      if (key === 'creditItems') sampleBtns[i].textContent = copy.sampleCreditBtn;
      if (key === 'payment') sampleBtns[i].textContent = copy.samplePaymentBtn;
      if (key === 'queryItems') sampleBtns[i].textContent = copy.sampleQueryBtn;
    }

    var langButtons = [els.langHi, els.langEn, els.langMr, els.langKn];
    for (var l = 0; l < langButtons.length; l++) {
      var btnLang = langButtons[l].getAttribute('data-lang');
      var isActive = btnLang === state.lang;
      langButtons[l].classList.toggle('active', isActive);
      langButtons[l].setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    setMicState(state.micState === 'listening' ? 'listening' : 'idle');
    updateVoiceAvailabilityNote();
  }

  function renderAll() {
    applyLanguageCopy();
    renderSummary();
    renderDailyTarget();
    renderReminderBanner();
    renderTopItemsStrip();
    renderCustomerList();
    renderLastBackupNote();
    renderMonthlyOverview();
    if (state.selectedCustomerId) {
      var selected = findCustomerById(state.selectedCustomerId);
      if (selected) renderDetailSheet(selected);
    }
    if (!els.queueBackdrop.classList.contains('hidden')) {
      renderQueueSheet();
    }
    if (state.pendingConfirm) {
      renderConfirmItems();
      updateConfirmSummaryAndSaveState();
    }
  }

  function toggleSpeechRecognition() {
    var copy = t();
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicState('error', copy.micUnsupported);
      els.voiceInput.focus();
      return;
    }

    if (state.micState === 'listening' && state.recognition) {
      try {
        state.recognition.stop();
      } catch (err) {
        setMicState('idle');
      }
      return;
    }

    try {
      var recognition = new SpeechRecognition();
      state.recognition = recognition;
      recognition.lang = copy.locale;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      var finalTranscript = '';

      recognition.onstart = function () {
        setMicState('listening');
      };

      recognition.onresult = function (event) {
        var interim = '';
        for (var i = event.resultIndex; i < event.results.length; i++) {
          var chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalTranscript += chunk + ' ';
          else interim += chunk;
        }
        var display = (finalTranscript + interim).trim();
        if (display) {
          els.liveTranscript.textContent = display;
          els.liveTranscript.classList.remove('hidden');
        }
      };

      recognition.onerror = function (event) {
        state.recognition = null;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicState('error', copy.micDenied);
        } else if (event.error === 'no-speech') {
          setMicState('error', copy.micNoSpeech);
        } else if (event.error === 'aborted') {
          setMicState('idle');
        } else {
          setMicState('error', copy.micFailed);
        }
      };

      recognition.onend = function () {
        state.recognition = null;
        var spoken = finalTranscript.trim() || els.liveTranscript.textContent.trim();
        if (state.micState === 'listening') {
          setMicState('idle');
          if (spoken) handleVoiceCommand(spoken);
        }
      };

      recognition.start();
    } catch (err) {
      state.recognition = null;
      setMicState('error', copy.micFailed);
    }
  }

  function setLanguage(langCode) {
    if (!Object.prototype.hasOwnProperty.call(I18N, langCode)) return;
    state.lang = langCode;
    saveLang(langCode);
    renderAll();
  }

  function initEvents() {
    els.langHi.addEventListener('click', function () { setLanguage('hi'); });
    els.langEn.addEventListener('click', function () { setLanguage('en'); });
    els.langMr.addEventListener('click', function () { setLanguage('mr'); });
    els.langKn.addEventListener('click', function () { setLanguage('kn'); });

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = function () {
        state.voicesLoaded = true;
        updateVoiceAvailabilityNote();
      };
      try {
        var initialVoices = window.speechSynthesis.getVoices();
        if (initialVoices && initialVoices.length > 0) {
          state.voicesLoaded = true;
        }
      } catch (err) {
        // Ignore
      }
    }

    els.micBtn.addEventListener('click', toggleSpeechRecognition);
    els.askTotalBtn.addEventListener('click', runTotalQuery);
    els.askTodayItemsBtn.addEventListener('click', runTodayItemsQuery);

    if (els.editTargetBtn) {
      els.editTargetBtn.addEventListener('click', function () {
        if (state.editingTarget) closeTargetEditor();
        else openTargetEditor();
      });
    }
    if (els.targetCancelBtn) {
      els.targetCancelBtn.addEventListener('click', closeTargetEditor);
    }
    if (els.targetEditForm) {
      els.targetEditForm.addEventListener('submit', function (e) {
        e.preventDefault();
        applyDailyTargetValue((els.targetAmountInput.value || '').trim());
      });
    }
    var targetPresetBtns = document.querySelectorAll('.target-preset-btn');
    for (var tp = 0; tp < targetPresetBtns.length; tp++) {
      targetPresetBtns[tp].addEventListener('click', function () {
        var val = this.getAttribute('data-target-preset');
        applyDailyTargetValue(val);
      });
    }

    els.reminderBannerBtn.addEventListener('click', function () {
      openQueueSheet('list');
    });
    els.openSettingsBtn.addEventListener('click', function () {
      openQueueSheet('settings');
    });
    if (els.exportCsvBtn) {
      els.exportCsvBtn.addEventListener('click', function () {
        exportDailySummaryCsv(false);
      });
    }

    els.typingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (els.voiceInput.value || '').trim();
      if (!text) return;
      els.voiceInput.value = '';
      handleVoiceCommand(text);
    });

    var sampleBtns = document.querySelectorAll('.sample-btn');
    for (var i = 0; i < sampleBtns.length; i++) {
      sampleBtns[i].addEventListener('click', function () {
        var key = this.getAttribute('data-sample-key');
        var copy = t();
        var phrase =
          key === 'creditItems'
            ? copy.sampleCreditItems
            : key === 'payment'
            ? copy.samplePayment
            : copy.sampleQueryItems;
        handleVoiceCommand(phrase);
      });
    }

    els.answerCloseBtn.addEventListener('click', hideAnswerCard);

    els.customerSearch.addEventListener('input', function () {
      state.search = els.customerSearch.value;
      renderCustomerList();
    });

    var filterBtns = document.querySelectorAll('.filter-btn');
    for (var j = 0; j < filterBtns.length; j++) {
      filterBtns[j].addEventListener('click', function () {
        state.filter = this.getAttribute('data-filter');
        for (var k = 0; k < filterBtns.length; k++) {
          filterBtns[k].classList.toggle('active', filterBtns[k] === this);
        }
        renderCustomerList();
      });
    }

    els.resetDemoBtn.addEventListener('click', function () {
      state.customers = createDemoData();
      saveCustomers(state.customers);
      hideAnswerCard();
      closeDetailSheet();
      closeQueueSheet();
      renderAll();
      showToast(t().resetToast);
    });

    els.confirmNameInput.addEventListener('input', updateConfirmSummaryAndSaveState);
    els.confirmCancelBtn.addEventListener('click', closeConfirmSheet);
    els.confirmSaveBtn.addEventListener('click', savePendingTransaction);
    els.confirmBackdrop.addEventListener('click', function (e) {
      if (e.target === els.confirmBackdrop) closeConfirmSheet();
    });

    els.detailCloseBtn.addEventListener('click', closeDetailSheet);
    els.detailBackdrop.addEventListener('click', function (e) {
      if (e.target === els.detailBackdrop) closeDetailSheet();
    });

    if (els.detailAvatarBtn) {
      els.detailAvatarBtn.addEventListener('click', function () {
        if (state.camera.open) closeCustomerCamera();
        else startCustomerCameraStream();
      });
    }
    if (els.detailCameraBtn) {
      els.detailCameraBtn.addEventListener('click', function () {
        if (state.camera.open) closeCustomerCamera();
        else startCustomerCameraStream();
      });
    }
    if (els.detailPhotoUploadBtn && els.detailPhotoFileInput) {
      els.detailPhotoUploadBtn.addEventListener('click', function () {
        els.detailPhotoFileInput.click();
      });
    }
    if (els.cameraUploadFallbackBtn && els.detailPhotoFileInput) {
      els.cameraUploadFallbackBtn.addEventListener('click', function () {
        els.detailPhotoFileInput.click();
      });
    }
    if (els.detailPhotoFileInput) {
      els.detailPhotoFileInput.addEventListener('change', function () {
        var file = els.detailPhotoFileInput.files && els.detailPhotoFileInput.files[0];
        els.detailPhotoFileInput.value = '';
        if (file) handlePhotoFileSelected(file);
      });
    }
    if (els.detailPhotoRemoveBtn) {
      els.detailPhotoRemoveBtn.addEventListener('click', removeCustomerPhoto);
    }
    if (els.cameraCaptureBtn) {
      els.cameraCaptureBtn.addEventListener('click', captureCustomerPhoto);
    }
    if (els.cameraFlipBtn) {
      els.cameraFlipBtn.addEventListener('click', function () {
        state.camera.facingMode = state.camera.facingMode === 'environment' ? 'user' : 'environment';
        startCustomerCameraStream();
      });
    }
    if (els.cameraCancelBtn) {
      els.cameraCancelBtn.addEventListener('click', closeCustomerCamera);
    }
    window.addEventListener('pagehide', stopCameraStream);

    els.detailTabHistory.addEventListener('click', function () {
      state.detailTab = 'history';
      var cust = findCustomerById(state.selectedCustomerId);
      if (cust) renderDetailSheet(cust);
    });

    els.detailTabItems.addEventListener('click', function () {
      state.detailTab = 'items';
      var cust = findCustomerById(state.selectedCustomerId);
      if (cust) renderDetailSheet(cust);
    });

    els.detailTabReminders.addEventListener('click', function () {
      state.detailTab = 'reminders';
      var cust = findCustomerById(state.selectedCustomerId);
      if (cust) renderDetailSheet(cust);
    });

    els.detailPhoneForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var customer = findCustomerById(state.selectedCustomerId);
      if (!customer) return;
      var raw = (els.detailPhoneInput.value || '').trim();
      if (!raw) {
        customer.phone = '';
        saveCustomers(state.customers);
        els.detailPhoneError.classList.add('hidden');
        renderAll();
        return;
      }
      var check = window.RemindersProvider.validateIndianPhone(raw);
      if (!check.valid) {
        els.detailPhoneError.textContent = t().phoneInvalidError;
        els.detailPhoneError.classList.remove('hidden');
        return;
      }
      customer.phone = check.normalized;
      saveCustomers(state.customers);
      els.detailPhoneError.classList.add('hidden');
      renderAll();
      showToast(t().phoneSavedToast(customer.name, window.RemindersProvider.formatIndianPhoneDisplay(check.normalized)));
    });

    els.detailOptoutToggle.addEventListener('change', function () {
      var customer = findCustomerById(state.selectedCustomerId);
      if (!customer) return;
      customer.optOut = els.detailOptoutToggle.checked;
      saveCustomers(state.customers);
      renderAll();
    });

    els.detailSnoozeBtn.addEventListener('click', function () {
      var customer = findCustomerById(state.selectedCustomerId);
      if (!customer) return;
      var now = Date.now();
      if (customer.snoozeUntil && customer.snoozeUntil > now) {
        customer.snoozeUntil = null;
      } else {
        customer.snoozeUntil = now + 3 * 24 * 3600 * 1000;
      }
      saveCustomers(state.customers);
      renderAll();
    });

    els.detailWhatsappBtn.addEventListener('click', function (e) {
      if (els.detailWhatsappBtn.classList.contains('is-disabled')) {
        e.preventDefault();
      }
    });

    els.detailAddCreditBtn.addEventListener('click', function () {
      var customer = findCustomerById(state.selectedCustomerId);
      if (!customer) return;
      closeDetailSheet();
      els.voiceInput.value = t().quickAddCreditTemplate(customer.name);
      els.voiceInput.focus();
    });

    els.detailAddPaymentBtn.addEventListener('click', function () {
      var customer = findCustomerById(state.selectedCustomerId);
      if (!customer) return;
      closeDetailSheet();
      els.voiceInput.value = t().quickAddPaymentTemplate(customer.name);
      els.voiceInput.focus();
    });

    // Queue & Settings events
    els.queueCloseBtn.addEventListener('click', closeQueueSheet);
    els.queueBackdrop.addEventListener('click', function (e) {
      if (e.target === els.queueBackdrop) closeQueueSheet();
    });

    els.queueSettingsToggleBtn.addEventListener('click', function () {
      state.queueMode = state.queueMode === 'settings' ? 'list' : 'settings';
      renderQueueSheet();
    });

    els.queueSendAllBtn.addEventListener('click', function () {
      var copy = t();
      if (isQuietHoursNow()) {
        showToast(copy.quietHoursBlockNote);
        return;
      }
      var q = window.RemindersProvider.computeReminderQueue(state.customers, state.settings, Date.now());
      var ids = [];
      for (var i = 0; i < q.items.length; i++) {
        if (state.queueSelectedIds[q.items[i].customer.id]) {
          ids.push(q.items[i].customer.id);
        }
      }
      if (ids.length === 0) {
        showToast(copy.selectAtLeastOne);
        return;
      }
      startGuidedSend(ids);
    });

    els.sendBackBtn.addEventListener('click', function () {
      state.queueMode = 'list';
      state.sendSession = null;
      renderQueueSheet();
    });

    els.sendPhoneSaveBtn.addEventListener('click', function () {
      var sess = state.sendSession;
      if (!sess) return;
      var customer = findCustomerById(sess.ids[sess.index]);
      if (!customer) return;
      var check = window.RemindersProvider.validateIndianPhone(els.sendPhoneInput.value || '');
      if (!check.valid) {
        showToast(t().phoneInvalidError);
        return;
      }
      customer.phone = check.normalized;
      saveCustomers(state.customers);
      renderAll();
      showToast(t().phoneSavedToast(customer.name, window.RemindersProvider.formatIndianPhoneDisplay(check.normalized)));
    });

    els.sendYesBtn.addEventListener('click', function () {
      var sess = state.sendSession;
      if (!sess) return;
      var customer = findCustomerById(sess.ids[sess.index]);
      if (customer) recordReminderSent(customer);
      sess.answered = true;
      renderSequentialSendStep();
    });

    els.sendNoBtn.addEventListener('click', function () {
      var sess = state.sendSession;
      if (!sess) return;
      sess.answered = true;
      renderSequentialSendStep();
    });

    els.sendNextBtn.addEventListener('click', function () {
      var sess = state.sendSession;
      if (!sess) return;
      if (sess.index >= sess.ids.length - 1) {
        state.queueMode = 'list';
        state.sendSession = null;
        renderQueueSheet();
      } else {
        sess.index += 1;
        sess.answered = false;
        renderSequentialSendStep();
      }
    });

    els.settingsBackBtn.addEventListener('click', function () {
      state.queueMode = 'list';
      renderQueueSheet();
    });

    els.queueSettingsView.addEventListener('submit', function (e) {
      e.preventDefault();
      var repeatDays = parseInt(els.settingRepeatDays.value, 10);
      var minDue = parseFloat(els.settingMinDue.value);
      state.settings = {
        autoEnabled: els.settingAutoEnabled.checked,
        repeatDays: isFinite(repeatDays) && repeatDays >= 1 ? Math.min(90, repeatDays) : 7,
        minDue: isFinite(minDue) && minDue >= 0 ? Math.round(minDue * 100) / 100 : 50,
        messageLang: els.settingMsgLang.value || 'auto',
        quietHoursEnabled: els.settingQuietHours.checked
      };
      saveSettings(state.settings);
      state.queueMode = 'list';
      renderAll();
      showToast(t().settingsSavedToast);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!els.confirmBackdrop.classList.contains('hidden')) closeConfirmSheet();
        else if (!els.queueBackdrop.classList.contains('hidden')) closeQueueSheet();
        else if (!els.detailBackdrop.classList.contains('hidden')) closeDetailSheet();
      }
    });

    // Recompute weekly reminder queue every hour while open
    setInterval(function () {
      renderReminderBanner();
      if (!els.queueBackdrop.classList.contains('hidden') && state.queueMode === 'list') {
        renderQueueSheet();
      }
    }, 60 * 60 * 1000);
  }

  window.AwaazKhataHelpers = {
    I18N: I18N,
    itemsTotal: itemsTotal,
    formatItem: formatItem,
    migrateEntry: migrateEntry,
    migrateCustomers: migrateCustomers
  };

  initEvents();
  renderAll();
})();

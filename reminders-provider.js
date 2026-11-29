(function (root) {
  'use strict';

  var DAY_MS = 24 * 60 * 60 * 1000;

  var DEFAULT_SETTINGS = {
    autoEnabled: true,
    repeatDays: 7,
    minDue: 50,
    messageLang: 'auto', // 'auto' follows UI language, or 'hi' | 'en' | 'mr' | 'kn'
    quietHoursEnabled: true
  };

  /**
   * Optional automated messaging provider hook (OFF by default).
   * To enable automated sending via WhatsApp Business Cloud API or an SMS gateway:
   *
   *   const apiKey = typeof process !== 'undefined' ? process.env.WHATSAPP_API_KEY : '';
   *   if (apiKey) {
   *     const res = await fetch('https://graph.facebook.com/v19.0/<PHONE_NUMBER_ID>/messages', {
   *       method: 'POST',
   *       headers: {
   *         'Authorization': `Bearer ${apiKey}`,
   *         'Content-Type': 'application/json'
   *       },
   *       body: JSON.stringify({
   *         messaging_product: 'whatsapp',
   *         to: `91${phone}`,
   *         type: 'text',
   *         text: { body: message }
   *       })
   *     });
   *     return { mode: 'auto', ok: res.ok };
   *   }
   *
   * Without a configured key, Awaaz Khata always uses one-tap manual wa.me links.
   */
  function sendReminder(payload) {
    var phone = payload && payload.phone ? String(payload.phone) : '';
    var message = payload && payload.message ? String(payload.message) : '';

    // Check if an optional runtime provider key was injected (never required)
    var configuredKey =
      (typeof root !== 'undefined' && root.AWAAZ_PROVIDER_KEY) || '';

    if (!configuredKey) {
      return {
        mode: 'manual',
        phone: phone,
        message: message,
        notice: 'Auto-send key not set. Using one-tap sending.'
      };
    }

    return {
      mode: 'manual',
      phone: phone,
      message: message,
      notice: 'Auto-send key not set. Using one-tap sending.'
    };
  }

  function validateIndianPhone(rawInput) {
    if (typeof rawInput !== 'string' && typeof rawInput !== 'number') {
      return { valid: false, normalized: '', e164: '', waPhone: '', error: 'invalid_phone' };
    }

    // Strip spaces, dashes, parentheses, dots
    var digits = String(rawInput).replace(/[^\d+]/g, '');
    if (digits.indexOf('+91') === 0) {
      digits = digits.slice(3);
    } else if (digits.indexOf('+') === 0) {
      return { valid: false, normalized: '', e164: '', waPhone: '', error: 'invalid_phone' };
    } else if (digits.length === 12 && digits.indexOf('91') === 0) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.indexOf('0') === 0) {
      digits = digits.slice(1);
    }

    if (!/^[6-9]\d{9}$/.test(digits)) {
      return { valid: false, normalized: '', e164: '', waPhone: '', error: 'invalid_phone' };
    }

    return {
      valid: true,
      normalized: digits,
      e164: '+91' + digits,
      waPhone: '91' + digits,
      error: null
    };
  }

  function formatIndianPhoneDisplay(phone) {
    var check = validateIndianPhone(phone);
    if (!check.valid) return '';
    return '+91 ' + check.normalized.slice(0, 5) + ' ' + check.normalized.slice(5);
  }

  function isQuietHours(dateObj, settings) {
    var cfg = settings || DEFAULT_SETTINGS;
    if (!cfg.quietHoursEnabled) return false;
    var d = dateObj instanceof Date ? dateObj : new Date(dateObj || Date.now());
    var hour = d.getHours();
    // Quiet hours: before 9am (hour < 9) or after 8pm (hour >= 20)
    return hour < 9 || hour >= 20;
  }

  function getCustomerBalance(customer) {
    if (!customer || !Array.isArray(customer.entries)) return 0;
    var total = 0;
    for (var i = 0; i < customer.entries.length; i++) {
      var e = customer.entries[i];
      var t = e.t || e.type;
      var a = Number(e.a !== undefined ? e.a : e.amount) || 0;
      if (t === 'credit' || t === 'c') total += a;
      else if (t === 'payment' || t === 'p') total -= a;
    }
    return Math.max(0, Math.round(total * 100) / 100);
  }

  function isCustomerDueForReminder(customer, settings, nowMs) {
    if (!customer) return false;
    var cfg = Object.assign({}, DEFAULT_SETTINGS, settings || {});
    if (!cfg.autoEnabled) return false;

    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var balance = getCustomerBalance(customer);

    if (balance <= 0) return false;
    if (balance < Number(cfg.minDue || 0)) return false;
    if (customer.optOut) return false;
    if (customer.snoozeUntil && now < customer.snoozeUntil) return false;

    if (customer.lastRemindedAt) {
      var repeatMs = Math.max(1, Number(cfg.repeatDays || 7)) * DAY_MS;
      if (now - customer.lastRemindedAt < repeatMs) {
        return false;
      }
    }

    return true;
  }

  function computeReminderQueue(customers, settings, nowMs) {
    var list = Array.isArray(customers) ? customers : [];
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var queue = [];

    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (isCustomerDueForReminder(c, settings, now)) {
        var bal = getCustomerBalance(c);
        var daysSince = c.lastRemindedAt
          ? Math.floor((now - c.lastRemindedAt) / DAY_MS)
          : null;
        queue.push({
          customer: c,
          balance: bal,
          daysSince: daysSince,
          hasPhone: validateIndianPhone(c.phone).valid
        });
      }
    }

    queue.sort(function (a, b) {
      return b.balance - a.balance;
    });

    var totalDue = 0;
    for (var j = 0; j < queue.length; j++) {
      totalDue += queue[j].balance;
    }

    return {
      items: queue,
      count: queue.length,
      totalDue: Math.round(totalDue * 100) / 100
    };
  }

  function computeRecoveredThisWeek(customers, nowMs) {
    var list = Array.isArray(customers) ? customers : [];
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var weekAgo = now - 7 * DAY_MS;
    var totalRecovered = 0;

    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (!c || !Array.isArray(c.entries)) continue;

      // Determine earliest reminder timestamp for this customer
      var earliestReminder = null;
      if (Array.isArray(c.reminders) && c.reminders.length > 0) {
        for (var r = 0; r < c.reminders.length; r++) {
          var rd = Number(c.reminders[r].d);
          if (isFinite(rd) && (earliestReminder === null || rd < earliestReminder)) {
            earliestReminder = rd;
          }
        }
      } else if (c.lastRemindedAt) {
        earliestReminder = Number(c.lastRemindedAt);
      }

      if (earliestReminder === null) continue;

      for (var j = 0; j < c.entries.length; j++) {
        var e = c.entries[j];
        var t = e.t || e.type;
        var a = Number(e.a !== undefined ? e.a : e.amount) || 0;
        var d = Number(e.d !== undefined ? e.d : e.createdAt) || 0;
        if ((t === 'payment' || t === 'p') && d >= weekAgo && d <= now && d >= earliestReminder) {
          totalRecovered += a;
        }
      }
    }

    return Math.round(totalRecovered * 100) / 100;
  }

  function getRecentItemsText(customer) {
    if (!customer || !Array.isArray(customer.entries)) return '';
    var creditEntries = customer.entries
      .filter(function (e) {
        var t = e.t || e.type;
        return (t === 'credit' || t === 'c') && Array.isArray(e.items) && e.items.length > 0;
      })
      .sort(function (a, b) {
        return (b.d || b.createdAt || 0) - (a.d || a.createdAt || 0);
      });

    var parts = [];
    for (var i = 0; i < creditEntries.length; i++) {
      for (var j = 0; j < creditEntries[i].items.length; j++) {
        var it = creditEntries[i].items[j];
        var label = [it.qty, it.unit, it.name].filter(Boolean).join(' ');
        parts.push(label);
        if (parts.length >= 4) break;
      }
      if (parts.length >= 4) break;
    }
    return parts.join(', ');
  }

  function buildReminderMessage(customer, balance, lang) {
    var name = customer && customer.name ? customer.name : '';
    var amt = Math.round((Number(balance) || 0) * 100) / 100;
    var amtStr = amt.toLocaleString('en-IN');
    var itemsText = getRecentItemsText(customer);
    var itemsClause = itemsText ? ' (' + itemsText + ')' : '';
    var remindCount = customer && Number(customer.remindCount) ? Number(customer.remindCount) : 0;
    var isEscalated = remindCount >= 2; // 3rd reminder or higher

    if (lang === 'en') {
      if (isEscalated) {
        return 'Namaste ' + name + ' ji, gentle 3rd reminder: ₹' + amtStr + ' has been pending for a while' + itemsClause + '. Please clear it soon. Thank you.';
      }
      return 'Namaste ' + name + ' ji, your ₹' + amtStr + ' udhaar is due' + itemsClause + '. Please pay at your convenience. Thank you.';
    }

    if (lang === 'mr') {
      if (isEscalated) {
        return 'नमस्कार ' + name + ' जी, तिसऱ्यांदा विनंती: तुमची ₹' + amtStr + ' उधारी बरेच दिवस बाकी आहे' + itemsClause + '. कृपया लवकर जमा करा. धन्यवाद.';
      }
      return 'नमस्कार ' + name + ' जी, तुमची ₹' + amtStr + ' उधारी बाकी आहे' + itemsClause + '. कृपया सोयीनुसार जमा करा. धन्यवाद.';
    }

    if (lang === 'kn') {
      if (isEscalated) {
        return 'ನಮಸ್ಕಾರ ' + name + ' ಅವರೇ, ಇದು ಮೂರನೇ ವಿನಂತಿ: ನಿಮ್ಮ ₹' + amtStr + ' ಬಾಕಿ ಬಹಳ ದಿನಗಳಿಂದ ಉಳಿದಿದೆ' + itemsClause + '. ದಯವಿಟ್ಟು ಶೀಘ್ರ ಪಾವತಿಸಿ. ಧನ್ಯವಾದಗಳು.';
      }
      return 'ನಮಸ್ಕಾರ ' + name + ' ಅವರೇ, ನಿಮ್ಮ ₹' + amtStr + ' ಸಾಲ ಬಾಕಿ ಇದೆ' + itemsClause + '. ದಯವಿಟ್ಟು ಅನುಕೂಲವಾದಾಗ ಪಾವತಿಸಿ. ಧನ್ಯವಾದಗಳು.';
    }

    // Default Hindi / Hinglish-friendly Devanagari
    if (isEscalated) {
      return 'नमस्ते ' + name + ' जी, यह तीसरा विनम्र निवेदन है — आपका ₹' + amtStr + ' उधार काफी समय से बाकी है' + itemsClause + '। कृपया जल्द भुगतान करें। धन्यवाद।';
    }
    return 'नमस्ते ' + name + ' जी, आपका ₹' + amtStr + ' उधार बाकी है' + itemsClause + '। कृपया सुविधा से चुका दें। धन्यवाद।';
  }

  function buildThankYouMessage(customer, lang) {
    var name = customer && customer.name ? customer.name : '';
    if (lang === 'en') {
      return 'Namaste ' + name + ' ji, thank you for clearing your udhaar balance. Always happy to serve you!';
    }
    if (lang === 'mr') {
      return 'नमस्कार ' + name + ' जी, तुमचा संपूर्ण हिशोब पूर्ण केल्याबद्दल धन्यवाद!';
    }
    if (lang === 'kn') {
      return 'ನಮಸ್ಕಾರ ' + name + ' ಅವರೇ, ನಿಮ್ಮ ಬಾಕಿ ಸಂಪೂರ್ಣ ಪಾವತಿಸಿದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು!';
    }
    return 'नमस्ते ' + name + ' जी, पूरा हिसाब चुकाने के लिए बहुत-बहुत धन्यवाद!';
  }

  var RemindersProvider = {
    DAY_MS: DAY_MS,
    DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    sendReminder: sendReminder,
    validateIndianPhone: validateIndianPhone,
    formatIndianPhoneDisplay: formatIndianPhoneDisplay,
    isQuietHours: isQuietHours,
    getCustomerBalance: getCustomerBalance,
    isCustomerDueForReminder: isCustomerDueForReminder,
    computeReminderQueue: computeReminderQueue,
    computeRecoveredThisWeek: computeRecoveredThisWeek,
    buildReminderMessage: buildReminderMessage,
    buildThankYouMessage: buildThankYouMessage
  };

  root.RemindersProvider = RemindersProvider;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = RemindersProvider;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

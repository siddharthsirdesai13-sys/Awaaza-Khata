(function (root) {
  'use strict';

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatLocalDateISO(tsMs) {
    var d = tsMs instanceof Date ? tsMs : new Date(tsMs || Date.now());
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function formatLocalTime(tsMs) {
    var d = tsMs instanceof Date ? tsMs : new Date(tsMs || Date.now());
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function csvEscape(val) {
    if (val === null || val === undefined) return '';
    var s = String(val);
    if (typeof val === 'string' && /^[=+\-@\t\r]/.test(s)) {
      s = "'" + s;
    }
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function csvRow(cells) {
    var out = [];
    for (var i = 0; i < cells.length; i++) {
      out.push(csvEscape(cells[i]));
    }
    return out.join(',');
  }

  function formatItemsForCsv(items) {
    if (!Array.isArray(items) || items.length === 0) return '';
    var parts = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it || !it.name) continue;
      var labelParts = [];
      if (it.qty !== null && it.qty !== undefined) labelParts.push(String(it.qty));
      if (it.unit) labelParts.push(String(it.unit));
      labelParts.push(String(it.name));
      var label = labelParts.join(' ');
      if (it.price !== null && it.price !== undefined && isFinite(Number(it.price))) {
        label += ' (Rs ' + round2(it.price) + ')';
      }
      parts.push(label);
    }
    return parts.join('; ');
  }

  function formatPhoneForCsv(phone) {
    var clean = String(phone || '').replace(/\D/g, '');
    if (clean.length === 12 && clean.indexOf('91') === 0) {
      clean = clean.slice(2);
    } else if (clean.length === 11 && clean.indexOf('0') === 0) {
      clean = clean.slice(1);
    }
    if (/^[6-9]\d{9}$/.test(clean)) {
      return '91 ' + clean;
    }
    return '';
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
    return Math.max(0, round2(total));
  }

  function flattenTransactions(customers) {
    var list = Array.isArray(customers) ? customers : [];
    var rows = [];

    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (!c || !Array.isArray(c.entries)) continue;
      var phoneStr = formatPhoneForCsv(c.phone);

      for (var j = 0; j < c.entries.length; j++) {
        var e = c.entries[j];
        if (!e) continue;
        var rawType = e.t || e.type;
        var type = rawType === 'payment' || rawType === 'p' ? 'Payment' : 'Credit';
        var amount = round2(e.a !== undefined ? e.a : e.amount);
        var ts = Number(e.d !== undefined ? e.d : e.createdAt) || 0;
        if (!ts || amount <= 0) continue;

        rows.push({
          entryId: e.id || '',
          customerId: c.id || '',
          customerName: c.name || '',
          phone: phoneStr,
          type: type,
          amount: amount,
          timestamp: ts,
          date: formatLocalDateISO(ts),
          time: formatLocalTime(ts),
          itemsText: formatItemsForCsv(e.items),
          note: e.note || ''
        });
      }
    }

    rows.sort(function (a, b) {
      if (b.timestamp !== a.timestamp) return b.timestamp - a.timestamp;
      return a.customerName.localeCompare(b.customerName);
    });

    return rows;
  }

  function buildDailySummaries(transactions, customers) {
    var byDate = {};
    var totalCredit = 0;
    var totalPayment = 0;

    for (var i = 0; i < transactions.length; i++) {
      var tx = transactions[i];
      if (!byDate[tx.date]) {
        byDate[tx.date] = {
          date: tx.date,
          txCount: 0,
          customersMap: {},
          creditTotal: 0,
          paymentTotal: 0
        };
      }
      var bucket = byDate[tx.date];
      bucket.txCount += 1;
      bucket.customersMap[tx.customerId || tx.customerName] = true;
      if (tx.type === 'Credit') {
        bucket.creditTotal = round2(bucket.creditTotal + tx.amount);
        totalCredit = round2(totalCredit + tx.amount);
      } else {
        bucket.paymentTotal = round2(bucket.paymentTotal + tx.amount);
        totalPayment = round2(totalPayment + tx.amount);
      }
    }

    var days = Object.keys(byDate)
      .sort(function (a, b) {
        return b.localeCompare(a);
      })
      .map(function (dateKey) {
        var b = byDate[dateKey];
        return {
          date: b.date,
          txCount: b.txCount,
          customerCount: Object.keys(b.customersMap).length,
          creditTotal: b.creditTotal,
          paymentTotal: b.paymentTotal,
          netChange: round2(b.creditTotal - b.paymentTotal)
        };
      });

    var custList = Array.isArray(customers) ? customers : [];
    var currentTotalDue = 0;
    for (var j = 0; j < custList.length; j++) {
      currentTotalDue = round2(currentTotalDue + getCustomerBalance(custList[j]));
    }

    return {
      days: days,
      totalTxCount: transactions.length,
      totalCredit: totalCredit,
      totalPayment: totalPayment,
      totalNet: round2(totalCredit - totalPayment),
      currentTotalDue: currentTotalDue
    };
  }

  function buildDailySummaryCsv(customers, nowMs, options) {
    var opts = options || {};
    var includeBom = opts.includeBom !== false;
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var todayISO = formatLocalDateISO(now);
    var todayTime = formatLocalTime(now);

    var custList = Array.isArray(customers) ? customers : [];
    var transactions = flattenTransactions(custList);
    var summary = buildDailySummaries(transactions, custList);

    var lines = [];
    lines.push(csvRow(['Awaaz Khata - Daily Summary & Offline Ledger Backup', 'Exported Date', todayISO, 'Exported Time', todayTime]));
    lines.push('');

    // Section 1: Daily Summary across all transaction dates
    lines.push(csvRow(['DAILY SUMMARY']));
    lines.push(csvRow(['Date', 'Transactions', 'Customers Active', 'Credit Given (INR)', 'Payments Received (INR)', 'Net Change (INR)']));

    for (var d = 0; d < summary.days.length; d++) {
      var day = summary.days[d];
      lines.push(csvRow([
        day.date,
        day.txCount,
        day.customerCount,
        day.creditTotal,
        day.paymentTotal,
        day.netChange
      ]));
    }

    lines.push(csvRow([
      'ALL TIME TOTAL',
      summary.totalTxCount,
      custList.length,
      summary.totalCredit,
      summary.totalPayment,
      summary.totalNet
    ]));
    lines.push(csvRow(['CURRENT TOTAL UDHAAR DUE', '', '', '', '', summary.currentTotalDue]));
    lines.push('');

    // Section 2: All Transactions
    lines.push(csvRow(['ALL TRANSACTIONS']));
    lines.push(csvRow(['Date', 'Time', 'Customer', 'Phone', 'Type', 'Amount (INR)', 'Items', 'Note', 'Transaction ID']));

    for (var t = 0; t < transactions.length; t++) {
      var tx = transactions[t];
      lines.push(csvRow([
        tx.date,
        tx.time,
        tx.customerName,
        tx.phone,
        tx.type,
        tx.amount,
        tx.itemsText,
        tx.note,
        tx.entryId
      ]));
    }
    lines.push('');

    // Section 3: Customer Balances Snapshot
    lines.push(csvRow(['CUSTOMER BALANCES']));
    lines.push(csvRow(['Customer', 'Phone', 'Current Balance Due (INR)', 'Transactions', 'Last Reminded', 'Opt Out']));

    var sortedCustomers = custList.slice().sort(function (a, b) {
      var diff = getCustomerBalance(b) - getCustomerBalance(a);
      if (diff !== 0) return diff;
      return String(a.name || '').localeCompare(String(b.name || ''));
    });

    for (var c = 0; c < sortedCustomers.length; c++) {
      var cust = sortedCustomers[c];
      var lastRem = cust.lastRemindedAt ? formatLocalDateISO(cust.lastRemindedAt) : '';
      lines.push(csvRow([
        cust.name || '',
        formatPhoneForCsv(cust.phone),
        getCustomerBalance(cust),
        Array.isArray(cust.entries) ? cust.entries.length : 0,
        lastRem,
        cust.optOut ? 'Yes' : 'No'
      ]));
    }

    var body = lines.join('\r\n') + '\r\n';
    var csv = (includeBom ? '\uFEFF' : '') + body;

    return {
      csv: csv,
      filename: 'awaaz-khata-daily-summary-' + todayISO + '.csv',
      stats: {
        date: todayISO,
        txCount: transactions.length,
        dayCount: summary.days.length,
        customerCount: custList.length,
        totalCredit: summary.totalCredit,
        totalPayment: summary.totalPayment,
        currentTotalDue: summary.currentTotalDue
      }
    };
  }

  var AwaazBackupCSV = {
    formatLocalDateISO: formatLocalDateISO,
    formatLocalTime: formatLocalTime,
    csvEscape: csvEscape,
    formatItemsForCsv: formatItemsForCsv,
    flattenTransactions: flattenTransactions,
    buildDailySummaries: buildDailySummaries,
    buildDailySummaryCsv: buildDailySummaryCsv
  };

  root.AwaazBackupCSV = AwaazBackupCSV;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AwaazBackupCSV;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

(function (root) {
  'use strict';

  var DAY_MS = 24 * 60 * 60 * 1000;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatLocalDateISO(tsMs) {
    var d = tsMs instanceof Date ? tsMs : new Date(tsMs || Date.now());
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function formatRupeeShort(val) {
    var num = Number(val) || 0;
    var abs = Math.abs(num);
    var sign = num < 0 ? '-' : '';
    if (abs >= 100000) {
      return sign + '₹' + (abs / 100000).toFixed(abs % 100000 === 0 ? 0 : 1) + 'L';
    }
    if (abs >= 1000) {
      return sign + '₹' + (abs / 1000).toFixed(abs % 1000 === 0 ? 0 : 1) + 'k';
    }
    return sign + '₹' + Math.round(abs);
  }

  function aggregateLast30Days(customers, nowMs, locale) {
    var nowDate = new Date(typeof nowMs === 'number' ? nowMs : Date.now());
    var endOfToday = new Date(
      nowDate.getFullYear(),
      nowDate.getMonth(),
      nowDate.getDate(),
      23,
      59,
      59,
      999
    ).getTime();

    var startDate = new Date(
      nowDate.getFullYear(),
      nowDate.getMonth(),
      nowDate.getDate() - 29,
      0,
      0,
      0,
      0
    );
    var startMs = startDate.getTime();
    var loc = locale || 'en-IN';

    var days = [];
    var bucketByDate = {};

    for (var i = 0; i < 30; i++) {
      var d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i, 12, 0, 0, 0);
      var dateKey = formatLocalDateISO(d);
      var shortLabel = d.toLocaleDateString(loc, { day: 'numeric', month: 'short' });
      var bucket = {
        index: i,
        dateKey: dateKey,
        shortLabel: shortLabel,
        dayNum: d.getDate(),
        creditTotal: 0,
        paymentTotal: 0,
        netFlow: 0,
        txCount: 0
      };
      days.push(bucket);
      bucketByDate[dateKey] = bucket;
    }

    var totalCredit = 0;
    var totalPayment = 0;
    var totalTxCount = 0;
    var list = Array.isArray(customers) ? customers : [];

    for (var c = 0; c < list.length; c++) {
      var cust = list[c];
      if (!cust || !Array.isArray(cust.entries)) continue;
      for (var e = 0; e < cust.entries.length; e++) {
        var entry = cust.entries[e];
        if (!entry) continue;
        var ts = Number(entry.d !== undefined ? entry.d : entry.createdAt);
        if (!isFinite(ts) || ts < startMs || ts > endOfToday) continue;

        var rawType = entry.t || entry.type;
        var amt = round2(entry.a !== undefined ? entry.a : entry.amount);
        if (amt <= 0) continue;

        var key = formatLocalDateISO(ts);
        var target = bucketByDate[key];
        if (!target) continue;

        if (rawType === 'payment' || rawType === 'p') {
          target.paymentTotal = round2(target.paymentTotal + amt);
          totalPayment = round2(totalPayment + amt);
        } else if (rawType === 'credit' || rawType === 'c') {
          target.creditTotal = round2(target.creditTotal + amt);
          totalCredit = round2(totalCredit + amt);
        } else {
          continue;
        }
        target.txCount += 1;
        totalTxCount += 1;
      }
    }

    var activeDays = 0;
    for (var k = 0; k < days.length; k++) {
      days[k].netFlow = round2(days[k].paymentTotal - days[k].creditTotal);
      if (days[k].txCount > 0) activeDays += 1;
    }

    return {
      startDate: days[0].dateKey,
      endDate: days[days.length - 1].dateKey,
      days: days,
      totalCredit: totalCredit,
      totalPayment: totalPayment,
      netProfitTrend: round2(totalPayment - totalCredit),
      totalTxCount: totalTxCount,
      activeDays: activeDays
    };
  }

  function renderMonthlyCharts(options) {
    var d3 = root.d3;
    if (!d3 || !options) return;

    var overview = options.overview;
    var creditContainer = options.creditContainer;
    var netContainer = options.netContainer;
    var labels = options.labels || {};
    var onSelectDay = typeof options.onSelectDay === 'function' ? options.onSelectDay : function () {};

    if (!overview || !Array.isArray(overview.days) || overview.days.length === 0) return;

    var days = overview.days;
    var width = 620;
    var height = 220;
    var margin = { top: 14, right: 12, bottom: 28, left: 52 };
    var innerW = width - margin.left - margin.right;
    var innerH = height - margin.top - margin.bottom;

    var tickIndices = [0, 5, 10, 15, 20, 25, 29];
    var tickKeys = tickIndices.map(function (idx) { return days[idx].dateKey; });
    var labelByKey = {};
    for (var i = 0; i < days.length; i++) {
      labelByKey[days[i].dateKey] = i === days.length - 1
        ? (labels.todayLabel || days[i].shortLabel)
        : days[i].shortLabel;
    }

    var x0 = d3.scaleBand()
      .domain(days.map(function (d) { return d.dateKey; }))
      .range([0, innerW])
      .paddingInner(0.24)
      .paddingOuter(0.1);

    // 1. Grouped Bar Chart: Credit Given vs Payments Received
    if (creditContainer) {
      d3.select(creditContainer).selectAll('*').remove();

      var svg1 = d3.select(creditContainer)
        .append('svg')
        .attr('viewBox', '0 0 ' + width + ' ' + height)
        .attr('class', 'd3-bar-svg')
        .attr('role', 'img')
        .attr('aria-label', labels.creditVsPaymentTitle || 'Credit vs Payments 30-day bar chart');

      var g1 = svg1.append('g')
        .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

      var maxVal = d3.max(days, function (d) {
        return Math.max(d.creditTotal, d.paymentTotal);
      }) || 0;
      var yMax1 = maxVal > 0 ? maxVal * 1.12 : 100;

      var y1 = d3.scaleLinear()
        .domain([0, yMax1])
        .nice(4)
        .range([innerH, 0]);

      // Horizontal gridlines
      g1.append('g')
        .attr('class', 'd3-grid')
        .call(
          d3.axisLeft(y1)
            .ticks(4)
            .tickSize(-innerW)
            .tickFormat('')
        )
        .call(function (sel) { sel.select('.domain').remove(); });

      // Y axis
      g1.append('g')
        .attr('class', 'd3-axis d3-axis-y')
        .call(
          d3.axisLeft(y1)
            .ticks(4)
            .tickFormat(formatRupeeShort)
        )
        .call(function (sel) { sel.select('.domain').remove(); });

      // X axis
      g1.append('g')
        .attr('class', 'd3-axis d3-axis-x')
        .attr('transform', 'translate(0,' + innerH + ')')
        .call(
          d3.axisBottom(x0)
            .tickValues(tickKeys)
            .tickFormat(function (k) { return labelByKey[k] || k; })
        );

      var x1 = d3.scaleBand()
        .domain(['credit', 'payment'])
        .range([0, x0.bandwidth()])
        .padding(0.12);

      var dayGroups1 = g1.selectAll('.day-group-1')
        .data(days)
        .enter()
        .append('g')
        .attr('class', 'day-group-1')
        .attr('transform', function (d) { return 'translate(' + x0(d.dateKey) + ',0)'; });

      // Credit bar (saffron)
      dayGroups1.append('rect')
        .attr('class', 'd3-bar d3-bar-credit')
        .attr('x', x1('credit'))
        .attr('width', Math.max(2, x1.bandwidth()))
        .attr('y', function (d) { return y1(d.creditTotal); })
        .attr('height', function (d) { return Math.max(0, innerH - y1(d.creditTotal)); })
        .attr('rx', 2);

      // Payment bar (green)
      dayGroups1.append('rect')
        .attr('class', 'd3-bar d3-bar-payment')
        .attr('x', x1('payment'))
        .attr('width', Math.max(2, x1.bandwidth()))
        .attr('y', function (d) { return y1(d.paymentTotal); })
        .attr('height', function (d) { return Math.max(0, innerH - y1(d.paymentTotal)); })
        .attr('rx', 2);

      // Invisible hit target per day for easy hover/tap
      dayGroups1.append('rect')
        .attr('class', 'd3-day-hit')
        .attr('x', 0)
        .attr('y', 0)
        .attr('width', x0.bandwidth())
        .attr('height', innerH)
        .attr('tabindex', 0)
        .attr('aria-label', function (d) {
          return d.shortLabel + ': ' + d.creditTotal + ' / ' + d.paymentTotal;
        })
        .on('mouseenter', function (_event, d) { onSelectDay(d); })
        .on('focus', function (_event, d) { onSelectDay(d); })
        .on('click', function (_event, d) { onSelectDay(d); });
    }

    // 2. Diverging Bar Chart: Net Profit / Cash Flow Trend (Payments - Credit)
    if (netContainer) {
      d3.select(netContainer).selectAll('*').remove();

      var svg2 = d3.select(netContainer)
        .append('svg')
        .attr('viewBox', '0 0 ' + width + ' ' + height)
        .attr('class', 'd3-bar-svg')
        .attr('role', 'img')
        .attr('aria-label', labels.netTrendTitle || 'Net profit trend 30-day bar chart');

      var g2 = svg2.append('g')
        .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

      var minNet = d3.min(days, function (d) { return d.netFlow; }) || 0;
      var maxNet = d3.max(days, function (d) { return d.netFlow; }) || 0;
      var yLow = minNet < 0 ? minNet * 1.15 : 0;
      var yHigh = maxNet > 0 ? maxNet * 1.15 : 0;
      if (yLow === 0 && yHigh === 0) {
        yLow = -100;
        yHigh = 100;
      }

      var y2 = d3.scaleLinear()
        .domain([yLow, yHigh])
        .nice(4)
        .range([innerH, 0]);

      g2.append('g')
        .attr('class', 'd3-grid')
        .call(
          d3.axisLeft(y2)
            .ticks(4)
            .tickSize(-innerW)
            .tickFormat('')
        )
        .call(function (sel) { sel.select('.domain').remove(); });

      g2.append('g')
        .attr('class', 'd3-axis d3-axis-y')
        .call(
          d3.axisLeft(y2)
            .ticks(4)
            .tickFormat(formatRupeeShort)
        )
        .call(function (sel) { sel.select('.domain').remove(); });

      g2.append('g')
        .attr('class', 'd3-axis d3-axis-x')
        .attr('transform', 'translate(0,' + innerH + ')')
        .call(
          d3.axisBottom(x0)
            .tickValues(tickKeys)
            .tickFormat(function (k) { return labelByKey[k] || k; })
        );

      var zeroY = y2(0);

      // Zero baseline
      g2.append('line')
        .attr('class', 'd3-zero-line')
        .attr('x1', 0)
        .attr('x2', innerW)
        .attr('y1', zeroY)
        .attr('y2', zeroY);

      var dayGroups2 = g2.selectAll('.day-group-2')
        .data(days)
        .enter()
        .append('g')
        .attr('class', 'day-group-2')
        .attr('transform', function (d) { return 'translate(' + x0(d.dateKey) + ',0)'; });

      dayGroups2.append('rect')
        .attr('class', function (d) {
          return 'd3-bar ' + (d.netFlow >= 0 ? 'd3-bar-net-pos' : 'd3-bar-net-neg');
        })
        .attr('x', 0)
        .attr('width', Math.max(3, x0.bandwidth()))
        .attr('y', function (d) {
          return d.netFlow >= 0 ? y2(d.netFlow) : zeroY;
        })
        .attr('height', function (d) {
          return Math.abs(y2(d.netFlow) - zeroY);
        })
        .attr('rx', 2);

      dayGroups2.append('rect')
        .attr('class', 'd3-day-hit')
        .attr('x', 0)
        .attr('y', 0)
        .attr('width', x0.bandwidth())
        .attr('height', innerH)
        .attr('tabindex', 0)
        .attr('aria-label', function (d) {
          return d.shortLabel + ': ' + d.netFlow;
        })
        .on('mouseenter', function (_event, d) { onSelectDay(d); })
        .on('focus', function (_event, d) { onSelectDay(d); })
        .on('click', function (_event, d) { onSelectDay(d); });
    }
  }

  var AwaazMonthlyOverview = {
    DAY_MS: DAY_MS,
    formatLocalDateISO: formatLocalDateISO,
    formatRupeeShort: formatRupeeShort,
    aggregateLast30Days: aggregateLast30Days,
    renderMonthlyCharts: renderMonthlyCharts
  };

  root.AwaazMonthlyOverview = AwaazMonthlyOverview;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AwaazMonthlyOverview;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

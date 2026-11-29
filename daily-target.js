(function (root) {
  'use strict';

  var DEFAULT_DAILY_TARGET = 1000;
  var MAX_DAILY_TARGET = 10000000;

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function normalizeDailyTarget(value) {
    if (value === null || value === undefined || value === '') return null;
    var num = Number(value);
    if (!isFinite(num) || num < 0 || num > MAX_DAILY_TARGET) return null;
    return round2(num);
  }

  function isSameLocalCalendarDay(tsA, tsB) {
    var a = new Date(tsA);
    var b = new Date(tsB);
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  function computeTodayCollectionProgress(customers, targetAmount, nowMs) {
    var now = typeof nowMs === 'number' && isFinite(nowMs) ? nowMs : Date.now();
    var target = normalizeDailyTarget(targetAmount);
    if (target === null) target = 0;

    var list = Array.isArray(customers) ? customers : [];
    var todayCollected = 0;
    var todayPaymentCount = 0;

    for (var i = 0; i < list.length; i++) {
      var cust = list[i];
      if (!cust || !Array.isArray(cust.entries)) continue;
      for (var j = 0; j < cust.entries.length; j++) {
        var entry = cust.entries[j];
        if (!entry) continue;
        var rawType = entry.t || entry.type;
        if (rawType !== 'payment' && rawType !== 'p') continue;
        var ts = Number(entry.d !== undefined ? entry.d : entry.createdAt);
        if (!isFinite(ts) || !isSameLocalCalendarDay(ts, now)) continue;
        var amt = round2(entry.a !== undefined ? entry.a : entry.amount);
        if (amt <= 0) continue;
        todayCollected = round2(todayCollected + amt);
        todayPaymentCount += 1;
      }
    }

    var ratio = target > 0 ? todayCollected / target : 0;
    var clampedRatio = Math.min(1, Math.max(0, ratio));
    var percent = target > 0 ? Math.round(ratio * 100) : 0;
    var remaining = target > 0 ? Math.max(0, round2(target - todayCollected)) : 0;
    var surplus = target > 0 ? Math.max(0, round2(todayCollected - target)) : 0;
    var goalReached = target > 0 && todayCollected >= target;

    return {
      target: target,
      todayCollected: todayCollected,
      todayPaymentCount: todayPaymentCount,
      ratio: ratio,
      clampedRatio: clampedRatio,
      percent: percent,
      remaining: remaining,
      surplus: surplus,
      goalReached: goalReached
    };
  }

  function computeRingGeometry(radius, ratio) {
    var r = Number(radius) > 0 ? Number(radius) : 38;
    var circumference = round2(2 * Math.PI * r);
    var clamped = Math.min(1, Math.max(0, Number(ratio) || 0));
    var dashOffset = round2(circumference * (1 - clamped));
    return {
      radius: r,
      circumference: circumference,
      dashOffset: dashOffset
    };
  }

  var AwaazDailyTarget = {
    DEFAULT_DAILY_TARGET: DEFAULT_DAILY_TARGET,
    MAX_DAILY_TARGET: MAX_DAILY_TARGET,
    normalizeDailyTarget: normalizeDailyTarget,
    isSameLocalCalendarDay: isSameLocalCalendarDay,
    computeTodayCollectionProgress: computeTodayCollectionProgress,
    computeRingGeometry: computeRingGeometry
  };

  root.AwaazDailyTarget = AwaazDailyTarget;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AwaazDailyTarget;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

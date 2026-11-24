(function () {
  'use strict';

  var container = document.querySelector('.rosaea-delivery-estimator');
  if (!container) return;

  var pMin = parseInt(container.getAttribute('data-processing-min'), 10);
  var pMax = parseInt(container.getAttribute('data-processing-max'), 10);
  var tMin = parseInt(container.getAttribute('data-transit-min'), 10);
  var tMax = parseInt(container.getAttribute('data-transit-max'), 10);

  if (isNaN(pMin) || isNaN(pMax) || isNaN(tMin) || isNaN(tMax)) return;

  var holidays = [];
  var holidaysAttr = container.getAttribute('data-holidays');
  if (holidaysAttr) {
    try {
      var parsed = JSON.parse(holidaysAttr);
      if (Array.isArray(parsed)) {
        holidays = parsed.map(function (d) { return d.toString(); });
      }
    } catch (e) {
      /* ignore malformed JSON */
    }
  }

  function formatDate(str) {
    return str.getFullYear() + '-' +
      String(str.getMonth() + 1).padStart(2, '0') + '-' +
      String(str.getDate()).padStart(2, '0');
  }

  function isHoliday(date) {
    return holidays.indexOf(formatDate(date)) !== -1;
  }

  function isBusinessDay(date) {
    var day = date.getDay();
    return day !== 0 && day !== 6 && !isHoliday(date);
  }

  function addBusinessDays(start, count) {
    var d = new Date(start);
    var added = 0;
    while (added < count) {
      d.setDate(d.getDate() + 1);
      if (isBusinessDay(d)) added++;
    }
    return d;
  }

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  var earliestShip = addBusinessDays(today, pMin);
  var latestShip = addBusinessDays(today, pMax);
  var earliestDeliver = addBusinessDays(earliestShip, tMin);
  var latestDeliver = addBusinessDays(latestShip, tMax);

  var options = { month: 'short', day: 'numeric' };
  var rangeEl = container.querySelector('[data-delivery-range]');
  if (!rangeEl) return;

  var early = earliestDeliver.toLocaleDateString(undefined, options);
  var late = latestDeliver.toLocaleDateString(undefined, options);

  if (early === late) {
    rangeEl.textContent = 'Estimated delivery: ' + early;
  } else {
    rangeEl.textContent = 'Estimated delivery: ' + early + ' – ' + late;
  }
})();

(function () {
  'use strict';

  var EVENTS = [
    { date: '2026-06-05', title: 'Community Health Camp', desc: 'Free health checkups and medicines for 200+ families in rural Maharashtra.', location: 'Pune District' },
    { date: '2026-06-12', title: 'Digital Literacy Workshop', desc: 'Teaching basic computer skills and online safety to youth.', location: 'NayePankh Learning Center' },
    { date: '2026-06-18', title: 'Women Empowerment Meet', desc: 'Skill development session on tailoring and micro-entrepreneurship.', location: 'Community Hall, Nagpur' },
    { date: '2026-06-22', title: 'Green Village Plantation Drive', desc: 'Planting 500 saplings with local school children.', location: 'Village Khandala' },
    { date: '2026-06-28', title: 'Annual Fundraiser Gala', desc: 'An evening of stories, music, and giving back to support our programs.', location: 'Mumbai Convention Center' },
    { date: '2026-07-04', title: 'Education Kit Distribution', desc: 'Distributing school supplies to 300 underprivileged students.', location: 'Delhi NCR' },
    { date: '2026-07-10', title: 'Volunteer Orientation Day', desc: 'Welcome session for new volunteers joining NayePankh Foundation.', location: 'Online + HQ' },
    { date: '2026-07-15', title: 'Nutrition Awareness Camp', desc: 'Workshops on balanced diet and hygiene for mothers and children.', location: 'Jaipur' }
  ];

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  document.addEventListener('DOMContentLoaded', function () {
    var calendarDays = document.getElementById('calendar-days');
    var calendarTitle = document.getElementById('calendar-month');
    var prevBtn = document.getElementById('cal-prev');
    var nextBtn = document.getElementById('cal-next');
    var detailPanel = document.getElementById('event-detail');
    var upcomingList = document.getElementById('upcoming-list');

    if (!calendarDays) return;

    var current = new Date();
    var viewYear = current.getFullYear();
    var viewMonth = current.getMonth();

    function getEventsForDate(y, m, d) {
      var key = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      return EVENTS.filter(function (ev) { return ev.date === key; });
    }

    function renderCalendar() {
      calendarTitle.textContent = MONTH_NAMES[viewMonth] + ' ' + viewYear;
      calendarDays.innerHTML = '';

      var firstDay = new Date(viewYear, viewMonth, 1).getDay();
      var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      var today = new Date();

      for (var i = 0; i < firstDay; i++) {
        var empty = document.createElement('div');
        empty.className = 'calendar-day empty';
        calendarDays.appendChild(empty);
      }

      for (var d = 1; d <= daysInMonth; d++) {
        var btn = document.createElement('button');
        btn.className = 'calendar-day';
        btn.textContent = d;

        var events = getEventsForDate(viewYear, viewMonth, d);
        if (events.length) {
          btn.classList.add('has-event');
          btn.setAttribute('aria-label', events[0].title);
        }

        if (today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === d) {
          btn.classList.add('today');
        }

        (function (day, evts) {
          btn.addEventListener('click', function () {
            document.querySelectorAll('.calendar-day.selected').forEach(function (el) {
              el.classList.remove('selected');
            });
            btn.classList.add('selected');

            if (evts.length && detailPanel) {
              detailPanel.innerHTML = '<h4>' + evts[0].title + '</h4><p>' + evts[0].desc + '</p><p><strong>Location:</strong> ' + evts[0].location + '</p>';
              detailPanel.classList.add('active');
            } else if (detailPanel) {
              detailPanel.classList.remove('active');
            }
          });
        })(d, events);

        calendarDays.appendChild(btn);
      }
    }

    function renderUpcoming() {
      if (!upcomingList) return;
      var sorted = EVENTS.slice().sort(function (a, b) {
        return new Date(a.date) - new Date(b.date);
      });

      upcomingList.innerHTML = sorted.map(function (ev) {
        var parts = ev.date.split('-');
        var displayDate = MONTH_NAMES[parseInt(parts[1], 10) - 1].slice(0, 3) + ' ' + parseInt(parts[2], 10) + ', ' + parts[0];
        return '<div class="event-list-item">' +
          '<span class="event-date-badge">' + displayDate + '</span>' +
          '<h4>' + ev.title + '</h4>' +
          '<p>' + ev.location + '</p></div>';
      }).join('');
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        viewMonth--;
        if (viewMonth < 0) { viewMonth = 11; viewYear--; }
        renderCalendar();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        viewMonth++;
        if (viewMonth > 11) { viewMonth = 0; viewYear++; }
        renderCalendar();
      });
    }

    var weekdaysEl = document.getElementById('calendar-weekdays');
    if (weekdaysEl) {
      weekdaysEl.innerHTML = DAY_NAMES.map(function (d) {
        return '<div>' + d + '</div>';
      }).join('');
    }

    renderCalendar();
    renderUpcoming();
  });
})();

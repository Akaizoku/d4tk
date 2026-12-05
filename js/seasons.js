// Seasons page — Season Rank chapters per season. A row of bordered, numbered
// season buttons sits on top; the active season (data.activeSeason, currently
// 16) is marked with Diablo's green seasonal leaf and shown by default, the
// last viewed season is remembered in the UI prefs. The selected season shows
// a non-collapsible info line (number, name, start/end dates); its chapters
// are the top-level collapsible sections, each with one checkbox per objective.
// Data: js/data/seasons-data.js. Progress: localStorage 'd4tk-seasons'.
(function () {
  'use strict';

  var STORE_KEY = 'd4tk-seasons';
  var data = (window.D4TK_DATA && window.D4TK_DATA.seasons) || { activeSeason: 16, seasons: [] };
  var active = data.activeSeason || 16;

  // One-time migration: season objective ids used to live in the achievements
  // store ('d4tk-achievements', ids 'season-<n>-…'); move them over without
  // overwriting progress already saved under the new key.
  (function migrateFromAchievements() {
    var ach = D4TK.loadStore('d4tk-achievements');
    var seasons = D4TK.loadStore(STORE_KEY);
    var moved = false;
    Object.keys(ach).forEach(function (id) {
      if (/^season-\d+-/.test(id) && !seasons[id]) {
        seasons[id] = true;
        delete ach[id];
        moved = true;
      }
    });
    if (moved) {
      D4TK.saveStore(STORE_KEY, seasons);
      D4TK.saveStore('d4tk-achievements', ach);
    }
  })();

  var collected = D4TK.loadStore(STORE_KEY);
  function save() { D4TK.saveStore(STORE_KEY, collected); }

  var uiPrefs = D4TK.loadUiPrefs(STORE_KEY);
  uiPrefs.collapsed = uiPrefs.collapsed || {};
  var state = {
    hide: !!uiPrefs.hide,
    selected: uiPrefs.selected || active
  };
  function savePrefs() { uiPrefs.hide = state.hide; uiPrefs.selected = state.selected; D4TK.saveUiPrefs(STORE_KEY, uiPrefs); }

  var LEAF = '<svg class="leaf" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M20 3C9 3 3 10 3 21c11 0 17-7 17-18z" fill="#58b368"/><path d="M5.5 18.5C9 13 13 9 18.5 5.5" stroke="#2e7d32" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>';

  var container = document.getElementById('categories');
  var nav = document.getElementById('season-nav');
  if (!container || !nav || !data.seasons.length) return;

  function seasonNumber(cat) {
    var m = /^Season (\d+)$/.exec(cat.name);
    return m ? parseInt(m[1], 10) : 0;
  }
  function seasonByNumber(n) {
    for (var i = 0; i < data.seasons.length; i++) {
      if (seasonNumber(data.seasons[i]) === n) return data.seasons[i];
    }
    return null;
  }

  // ---------- season buttons ----------
  var buttons = [];
  data.seasons.forEach(function (cat) {
    var n = seasonNumber(cat);
    var btn = document.createElement('button');
    btn.className = 'season-btn';
    btn.type = 'button';
    btn.dataset.season = String(n);
    btn.setAttribute('role', 'tab');
    btn.title = cat.name + (cat.title ? ' — ' + cat.title : '') + (n === active ? ' (active season)' : '');
    btn.innerHTML = '<span class="season-num">' + n + '</span><span class="leaf-wrap">' + LEAF + '</span>';
    if (n === active) btn.classList.add('seasonal');
    btn.addEventListener('click', function () { select(n); });
    nav.appendChild(btn);
    buttons.push({ n: n, el: btn });
  });

  function select(n, skipPrefs) {
    var cat = seasonByNumber(n);
    if (!cat) { n = active; cat = seasonByNumber(n); }
    if (!cat) return;
    state.selected = n;
    if (!skipPrefs) savePrefs();
    buttons.forEach(function (b) {
      var on = b.n === n;
      b.el.classList.toggle('active', on);
      b.el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    render(cat);
  }

  // ---------- season content ----------
  var sectionEls = [];   // one collapsible tier-one section per chapter

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function escAttr(x) { return String(x).replace(/"/g, '&quot;'); }

  function buildItem(item, catSlug, usedIds, isCapstone) {
    var base = catSlug + '-' + D4TK.slug(item[0]);
    var id = base;
    var n = 2;
    while (usedIds[id]) { id = base + '-' + n; n++; }
    usedIds[id] = true;
    var label = document.createElement('label');
    label.className = 'item' + (isCapstone ? ' capstone' : '');
    label.dataset.id = id;
    label.dataset.name = item[0].toLowerCase();
    var infoTitle = item[1] ? ' title="' + escAttr(item[1]) + '"' : '';
    label.innerHTML =
      '<input type="checkbox"' + (collected[id] ? ' checked' : '') + '>' +
      '<span class="box"></span>' +
      '<span class="name" title="' + escAttr(item[0]) + '">' + item[0] + '</span>' +
      (isCapstone ? '<span class="item-flag capstone-hit">Capstone</span>' : '') +
      '<span class="info"' + infoTitle + '>' + (item[1] || '') + '</span>';
    var box = label.querySelector('input');
    box.addEventListener('change', function () {
      if (box.checked) collected[id] = true; else delete collected[id];
      save();
      refresh();
    });
    return label;
  }

  function isCapstoneItem(item) { return /^Rank [IVX]+$/.test(item[0]); }

  function render(cat) {
    container.innerHTML = '';
    sectionEls = [];
    var catSlug = D4TK.slug(cat.name);
    var catNum = seasonNumber(cat);
    var usedIds = {};

    // Non-collapsible season info line: number, name, start/end dates.
    var info = document.createElement('div');
    info.className = 'season-info';
    info.innerHTML =
      '<span class="season-info-name">Season ' + catNum +
        (cat.title ? ' — <span class="season-title">' + cat.title + '</span>' : '') +
        (catNum === active ? ' <span class="leaf-wrap">' + LEAF + '</span>' : '') +
      '</span>' +
      '<span class="season-info-dates">' + (cat.start || '') + ' – ' + (cat.end || '') + '</span>';
    container.appendChild(info);

    // Chapters are the top-level collapsible sections.
    (cat.subcategories || []).forEach(function (sub) {
      var secKey = catSlug + ':' + D4TK.slug(sub.name);
      var total = sub.items.length;

      var sec = document.createElement('section');
      sec.dataset.category = secKey;

      var head = document.createElement('div');
      head.className = 'head';
      head.innerHTML =
        '<span class="chevron">▼</span>' +
        '<label class="gcheck"><input type="checkbox"><span class="box"></span></label>' +
        '<span class="category-name">' + sub.name + '</span>' +
        '<span class="mini-bar"><div></div></span>' +
        '<span class="category-count"><b>0</b> / ' + total + '</span>';
      var headBox = head.querySelector('.gcheck input');
      headBox.addEventListener('change', function () {
        sec.querySelectorAll('.item').forEach(function (el) {
          var id = el.dataset.id;
          if (headBox.checked) collected[id] = true; else delete collected[id];
        });
        save();
        refresh();
      });
      head.addEventListener('click', function (e) {
        if (head.querySelector('.gcheck').contains(e.target)) return;
        sec.classList.toggle('collapsed');
        uiPrefs.collapsed[secKey] = sec.classList.contains('collapsed');
        savePrefs();
      });
      sec.appendChild(head);

      var list = document.createElement('div');
      list.className = 'item-list';
      // The capstone (the rank gate that unlocks the next chapter) is listed
      // last in its chapter and highlighted.
      sub.items.filter(function (it) { return !isCapstoneItem(it); }).forEach(function (item) {
        list.appendChild(buildItem(item, catSlug, usedIds, false));
      });
      sub.items.filter(isCapstoneItem).forEach(function (item) {
        list.appendChild(buildItem(item, catSlug, usedIds, true));
      });
      sec.appendChild(list);

      container.appendChild(sec);
      sectionEls.push(sec);
      if (uiPrefs.collapsed[secKey]) sec.classList.add('collapsed');
    });

    refresh();
  }

  function refresh() {
    var q = document.getElementById('search').value.trim().toLowerCase();
    var total = 0, done = 0, chaptersDone = 0, chaptersTotal = 0;

    sectionEls.forEach(function (sec) {
      var catTotal = 0, n = 0;
      var anyVisible = false;
      sec.querySelectorAll('.item').forEach(function (el) {
        var inp = el.querySelector('input');
        inp.checked = !!collected[el.dataset.id];
        var isCollected = inp.checked;
        el.classList.toggle('collected', isCollected);
        var match = !q || el.dataset.name.indexOf(q) !== -1 || el.textContent.toLowerCase().indexOf(q) !== -1;
        var hidden = state.hide && isCollected;
        el.style.display = (match && !hidden) ? '' : 'none';
        if (match && !hidden) anyVisible = true;
        catTotal++;
        if (isCollected) n++;
      });
      // A chapter counts as completed when its capstone (the rank gate that
      // unlocks the next chapter) is done, even if other objectives are open.
      var capstoneEl = sec.querySelector('.item.capstone');
      var capstoneDone = !!(capstoneEl && collected[capstoneEl.dataset.id]);
      var chapterDone = capstoneDone || (n === catTotal && catTotal > 0);
      var headBox = sec.querySelector('.head .gcheck input');
      headBox.checked = chapterDone;
      sec.querySelector('.category-count b').textContent = n;
      sec.querySelector('.mini-bar div').style.width = (catTotal ? n / catTotal * 100 : 0) + '%';
      sec.querySelector('.category-count').style.color = chapterDone ? 'var(--gold)' : '';
      sec.style.display = (!q || anyVisible) ? '' : 'none';
      total += catTotal;
      done += n;
      chaptersTotal++;
      if (chapterDone) chaptersDone++;
    });

    setText('stat-primary', done);
    setText('stat-total', total);
    setText('stat-secondary', chaptersDone);
    setText('stat-secondary-total', chaptersTotal);
    var fill = document.getElementById('global-fill');
    if (fill) fill.style.width = (total ? done / total * 100 : 0) + '%';
  }

  // ---------- controls ----------
  document.getElementById('search').addEventListener('input', refresh);

  var hideBtn = document.getElementById('btn-hide-collected');
  hideBtn.addEventListener('click', function () {
    state.hide = !state.hide;
    savePrefs();
    this.textContent = state.hide ? 'Show Completed' : 'Hide Completed';
    refresh();
  });
  hideBtn.textContent = state.hide ? 'Show Completed' : 'Hide Completed';

  var expandBtn = document.getElementById('btn-expand');
  expandBtn.addEventListener('click', function () {
    var anyOpen = sectionEls.some(function (el) { return !el.classList.contains('collapsed'); });
    sectionEls.forEach(function (el) {
      el.classList.toggle('collapsed', anyOpen);
      uiPrefs.collapsed[el.dataset.category] = anyOpen;
    });
    savePrefs();
    this.textContent = anyOpen ? 'Expand All' : 'Collapse All';
  });

  document.getElementById('btn-reset').addEventListener('click', function () {
    if (!confirm('Reset all progress for this season?')) return;
    var prefix = null;
    if (sectionEls.length) {
      var key = sectionEls[0].dataset.category;
      prefix = key.slice(0, key.indexOf(':')) + '-';
    }
    Object.keys(collected).forEach(function (id) {
      if (prefix && id.indexOf(prefix) === 0) delete collected[id];
    });
    save();
    refresh();
  });

  document.getElementById('btn-export').addEventListener('click', function () {
    D4TK.exportBackup('d4tk-seasons', 'seasons-tracker', collected);
  });
  document.getElementById('btn-import').addEventListener('click', function () {
    document.getElementById('import-file').click();
  });
  document.getElementById('import-file').addEventListener('change', function () {
    D4TK.importBackup(this, 'collected', function (ids) {
      collected = ids;
      save();
      location.reload();
    });
  });

  // Open on the active season by default; a previously selected season
  // (stored in the prefs) wins once the user has picked one.
  select(state.selected);
})();

// Homepage overview — per-tracker progress read from localStorage.
// Totals are computed from the JS data files in js/data/.
(async function () {
  'use strict';

  D4TK.renameStoreKey('d4-achievements-ledger-v1', 'd4tk-achievements');
  D4TK.renameStoreKey('d4-cosmetics-ledger-v1', 'd4tk-cosmetics');
  D4TK.renameStoreKey('d4-titles-ledger-v1', 'd4tk-titles');
  D4TK.renameStoreKey('d4-angler-ledger-v1', 'd4tk-fishing');
  D4TK.migrateStoreKeys('d4tk-achievements', {
    'class-': 'classes-',
    'monster-': 'monsters-',
    'quest-': 'quests-'
  });

  var FISHING_DATA = D4TK_DATA.fishing;
  var COSMETICS_DATA = D4TK_DATA.cosmetics;
  var TITLES_DATA = D4TK_DATA.titles;
  var ACHIEVEMENTS_DATA = D4TK_DATA.achievements;

  // Feats of Strength are tracked on the Achievements page but excluded from
  // the overview totals/percentages. Seasonal objectives live on seasons.html.
  var ACHIEVEMENTS_COUNTED = ACHIEVEMENTS_DATA.filter(function (c) {
    return c.name !== 'Feats of Strength';
  });

  // The overview surfaces the base-game cosmetics collection only: seasonal
  // and shop categories (premium/rotating) and the aggregated Mounts, Pets
  // and Shop sections are excluded, matching the main stats on the
  // Cosmetics page.
  var COSMETICS_COUNTED = COSMETICS_DATA.filter(function (c) {
    return c.group !== 'Season' && c.group !== 'Shop' && c.name !== 'Mounts' && c.name !== 'Pets';
  });

  // Titles moved from per-half checkboxes to one checkbox per title.
  D4TK.migrateTitleHalves('d4tk-titles', TITLES_DATA.game.concat(TITLES_DATA.season, TITLES_DATA.feats));

  function fishingGroups() {
    return FISHING_DATA.regions.map(function (r) {
      var rid = D4TK.slug(r.name);
      return { ids: r.fish.map(function (f) { return rid + ':' + D4TK.slug(f[0]); }) };
    });
  }

  function flatGroups(data) {
    return data.map(function (c) {
      var cs = D4TK.slug(c.name);
      var items = c.subcategories
        ? c.subcategories.reduce(function (acc, s) { return acc.concat(s.items); }, [])
        : c.items;
      return { ids: items.map(function (it) { return cs + '-' + D4TK.slug(it[0]); }) };
    });
  }

  // Feats of Strength and promotional titles are not always obtainable, so
  // they are excluded from the overview percentage (same as titles.js).
  var TITLES_COUNTED = TITLES_DATA.game.filter(function (c) {
    return !/feats of strength|promotional/i.test(c.name);
  });

  function titleGroups(data) {
    return TITLES_COUNTED.map(function (c) {
      var cs = D4TK.slug(c.name);
      return { ids: c.titles.map(function (t, idx) { return cs + '-t-' + idx; }) };
    });
  }

  function subGroups(data) {
    return data.map(function (c) {
      var cs = D4TK.slug(c.name);
      var ids = [];
      if (c.subcategories) {
        c.subcategories.forEach(function (s) {
          s.items.forEach(function (it) { ids.push(cs + '-' + D4TK.slug(it[0])); });
        });
      } else if (c.items) {
        c.items.forEach(function (it) { ids.push(cs + '-' + D4TK.slug(it[0])); });
      }
      return { ids: ids };
    });
  }

  var TRACKERS = [
    { id: 'fishing', storeKey: 'd4tk-fishing', groups: fishingGroups(), itemLabel: 'caught', groupLabel: 'regions complete' },
    { id: 'cosmetics', storeKey: 'd4tk-cosmetics', groups: flatGroups(COSMETICS_COUNTED), itemLabel: 'collected', groupLabel: 'categories complete' },
    { id: 'titles', storeKey: 'd4tk-titles', groups: titleGroups(TITLES_DATA), itemLabel: 'earned', groupLabel: 'categories complete' },
    { id: 'achievements', storeKey: 'd4tk-achievements', groups: subGroups(ACHIEVEMENTS_COUNTED), itemLabel: 'unlocked', groupLabel: 'categories complete' }
  ];

  TRACKERS.forEach(function (tr) {
    var store = D4TK.loadStore(tr.storeKey);
    var total = 0, done = 0, groupsDone = 0;
    tr.groups.forEach(function (g) {
      var n = 0;
      g.ids.forEach(function (id) { if (store[id]) n++; });
      total += g.ids.length;
      done += n;
      if (g.ids.length > 0 && n === g.ids.length) groupsDone++;
    });
    var pct = total ? Math.round(done / total * 100) : 0;
    document.getElementById('pct-' + tr.id).textContent = pct + '%';
    document.getElementById('bar-' + tr.id).style.width = pct + '%';
    document.getElementById('meta-' + tr.id).textContent =
      done + ' / ' + total + ' ' + tr.itemLabel + ' · ' + groupsDone + ' / ' + tr.groups.length + ' ' + tr.groupLabel;
  });

  // --- Season widget (spans both grid columns) -----------------------------
  // Shows the completion percentage of the active season plus the current
  // stage (first unfinished chapter) and overall completion. Collapsible;
  // the preference is kept in the shared UI prefs under 'd4tk-overview'.
  (function seasonWidget() {
    var pctEl = document.getElementById('pct-season');
    var barEl = document.getElementById('bar-season');
    var metaEl = document.getElementById('meta-season');
    var card = document.getElementById('season-card');
    var toggle = document.getElementById('season-collapse');
    function fail(msg) {
      if (pctEl) pctEl.textContent = '–';
      if (metaEl) metaEl.textContent = msg;
      if (barEl) barEl.style.width = '0%';
    }
    var seasonsData = (window.D4TK_DATA && window.D4TK_DATA.seasons) || null;
    if (!seasonsData || !seasonsData.seasons || !seasonsData.seasons.length) {
      fail('Season data unavailable — reload the page.');
      return;
    }
    var activeNum = seasonsData.activeSeason || 16;

    // Season objective ids used to live in the achievements store; move them
    // to 'd4tk-seasons' (same idempotent migration as on seasons.html).
    var ach = D4TK.loadStore('d4tk-achievements');
    var store = D4TK.loadStore('d4tk-seasons');
    var moved = false;
    Object.keys(ach).forEach(function (id) {
      if (/^season-\d+-/.test(id) && !store[id]) { store[id] = true; delete ach[id]; moved = true; }
    });
    if (moved) {
      D4TK.saveStore('d4tk-seasons', store);
      D4TK.saveStore('d4tk-achievements', ach);
    }

    var cat = null;
    seasonsData.seasons.forEach(function (c) {
      var m = /^Season (\d+)$/.exec(c.name);
      if (m && parseInt(m[1], 10) === activeNum) cat = c;
    });
    if (!cat) {
      fail('Season ' + activeNum + ' data not found.');
      return;
    }
    var cs = D4TK.slug(cat.name);

    if (!pctEl || !barEl || !metaEl) return;

    try {
    var total = 0, done = 0, stage = null, stageDone = 0, stageTotal = 0;
    var chaptersTotal = 0, chaptersDone = 0;
    var lastName = null, lastN = 0, lastT = 0;
    (cat.subcategories || []).forEach(function (s) {
      var n = 0, t = 0, capId = null;
      s.items.forEach(function (it) {
        var id = cs + '-' + D4TK.slug(it[0]);
        t++;
        if (store[id]) { n++; }
        if (/^Rank [IVX]+$/.test(it[0])) capId = id;
      });
      // A chapter counts as completed when its capstone (rank gate) is done,
      // even if other objectives are still open — same rule as seasons.html.
      var chapterDone = (capId && store[capId]) || (t > 0 && n === t);
      total += t;
      done += n;
      chaptersTotal++;
      if (chapterDone) chaptersDone++;
      if (!stage && !chapterDone) { stage = s.name; stageDone = n; stageTotal = t; }
      lastName = s.name; lastN = n; lastT = t;
    });
    // All chapters passed via capstones but some objectives still open: point
    // at the last chapter as the current stage.
    if (!stage && done < total && lastName) { stage = lastName; stageDone = lastN; stageTotal = lastT; }

    var pct = total ? Math.round(done / total * 100) : 0;
    pctEl.textContent = pct + '%';
    barEl.style.width = pct + '%';
    if (total === 0) {
      metaEl.textContent = 'Season ' + activeNum + ' · no objectives';
    } else if (done === total) {
      metaEl.textContent = 'Season ' + activeNum + ' · all ' + chaptersTotal + ' chapters complete · ' + done + ' / ' + total + ' objectives';
    } else {
      metaEl.textContent = 'Season ' + activeNum + ' · chapters ' + chaptersDone + ' / ' + chaptersTotal +
        ' complete · current: ' + (stage || '—') + ' (' + stageDone + ' / ' + stageTotal + ')' +
        ' · objectives ' + done + ' / ' + total;
    }
    } catch (err) {
      fail('Season data could not be processed.');
      if (window.console && window.console.error) window.console.error(err);
      return;
    }

    if (!card || !toggle) return;
    var prefs = D4TK.loadUiPrefs('d4tk-overview');
    function applyCollapsed(collapsed) {
      card.classList.toggle('collapsed', collapsed);
      toggle.textContent = collapsed ? '▶' : '▼';
      toggle.title = collapsed ? 'Expand season widget' : 'Collapse season widget';
    }
    applyCollapsed(!!prefs.seasonCollapsed);
    function onToggle(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      var collapsed = !card.classList.contains('collapsed');
      applyCollapsed(collapsed);
      prefs.seasonCollapsed = collapsed;
      D4TK.saveUiPrefs('d4tk-overview', prefs);
    }
    toggle.addEventListener('click', onToggle);
    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') onToggle(e);
    });
    // When the widget is collapsed, clicking the card expands it instead of
    // navigating to the seasons page (the chevron keeps its own toggle).
    card.addEventListener('click', function (e) {
      if (card.classList.contains('collapsed')) {
        e.preventDefault();
        onToggle();
      }
    });
  })();
})();

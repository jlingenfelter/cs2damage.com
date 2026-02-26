// CS2 Damage Calculator — Interactive Tool
(function() {
  'use strict';

  // Parse weapon data embedded in page
  function getWeapons() {
    const el = document.getElementById('weapon-data');
    return el ? JSON.parse(el.textContent) : [];
  }

  const HITBOXES = [
    { slug: 'head', name: 'Head', multiplier: 4, armorProtected: true },
    { slug: 'chest', name: 'Chest', multiplier: 1, armorProtected: true },
    { slug: 'stomach', name: 'Stomach', multiplier: 1.25, armorProtected: true },
    { slug: 'legs', name: 'Legs', multiplier: 0.75, armorProtected: false }
  ];

  function calcDamage(weapon, distanceUnits, hitbox, hasArmor) {
    const hb = HITBOXES.find(h => h.slug === hitbox);
    if (!hb) return 0;
    let dmg = weapon.damage * hb.multiplier;
    const rangeMult = Math.pow(weapon.rangeModifier / 100, distanceUnits / 500);
    dmg *= rangeMult;
    if (hasArmor && hb.armorProtected) {
      dmg *= weapon.armorPen / 100;
    }
    return Math.floor(dmg);
  }

  function shotsToKill(dmg, hp) {
    if (dmg <= 0) return '∞';
    return Math.ceil(hp / dmg);
  }

  function timeToKill(weapon, stk) {
    if (stk === '∞' || stk <= 1) return stk <= 1 ? '0ms' : '∞';
    const secPerShot = 60 / weapon.rpm;
    return Math.round((stk - 1) * secPerShot * 1000) + 'ms';
  }

  // ====== DAMAGE CALCULATOR PAGE ======
  function initDamageCalc() {
    const container = document.getElementById('damage-calc');
    if (!container) return;

    const weapons = getWeapons();
    const weaponSelect = container.querySelector('#calc-weapon');
    const distSlider = container.querySelector('#calc-distance');
    const distLabel = container.querySelector('#dist-label');
    const armorBtns = container.querySelectorAll('.armor-toggle');
    const hpSlider = container.querySelector('#calc-hp');
    const hpLabel = container.querySelector('#hp-label');
    const resultsDiv = container.querySelector('#calc-results');
    const detailsDiv = container.querySelector('#calc-details');

    if (!weaponSelect || !resultsDiv) return;

    let currentArmor = true;

    // Populate weapon select
    const categories = {};
    weapons.forEach(w => {
      if (!categories[w.category]) categories[w.category] = [];
      categories[w.category].push(w);
    });

    weaponSelect.innerHTML = '';
    Object.keys(categories).forEach(cat => {
      const group = document.createElement('optgroup');
      group.label = cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ');
      categories[cat].forEach(w => {
        const opt = document.createElement('option');
        opt.value = w.slug;
        opt.textContent = w.name + ' ($' + w.price + ')';
        group.appendChild(opt);
      });
      weaponSelect.appendChild(group);
    });

    // Set default to AK-47
    const akOpt = weaponSelect.querySelector('option[value="ak-47"]');
    if (akOpt) akOpt.selected = true;

    // Armor toggle
    armorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        armorBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentArmor = btn.dataset.armor === 'true';
        update();
      });
    });

    // Distance slider
    distSlider.addEventListener('input', () => {
      const units = parseInt(distSlider.value);
      const meters = (units * 0.025).toFixed(1);
      distLabel.textContent = units + ' units (' + meters + 'm)';
      update();
    });

    // HP slider
    hpSlider.addEventListener('input', () => {
      hpLabel.textContent = hpSlider.value + ' HP';
      update();
    });

    weaponSelect.addEventListener('change', update);

    function update() {
      const slug = weaponSelect.value;
      const weapon = weapons.find(w => w.slug === slug);
      if (!weapon) return;

      const dist = parseInt(distSlider.value);
      const hp = parseInt(hpSlider.value);

      // Calculate for all hitboxes
      let html = '<div class="damage-grid">';
      HITBOXES.forEach(hb => {
        const dmg = calcDamage(weapon, dist, hb.slug, currentArmor);
        const stk = shotsToKill(dmg, hp);
        const ttk = timeToKill(weapon, stk);
        const isLethal = dmg >= hp;
        html += '<div class="damage-card">';
        html += '<div class="value ' + (isLethal ? 'lethal' : '') + '">' + dmg + '</div>';
        html += '<div class="label">' + hb.name + '</div>';
        html += '<div class="shots">' + stk + ' shot' + (stk !== 1 ? 's' : '') + ' to kill • ' + ttk + '</div>';
        html += '</div>';
      });
      html += '</div>';

      // Damage at all distances
      html += '<h3 style="margin-top:1.5rem">Damage at All Distances</h3>';
      html += '<table class="stat-table"><thead><tr><th>Distance</th><th>Head</th><th>Chest</th><th>Stomach</th><th>Legs</th><th>Shots (Chest)</th></tr></thead><tbody>';
      const distances = [0, 500, 1000, 1500, 2000, 3000];
      const distNames = ['Point Blank', 'Close (500u)', 'Medium (1000u)', 'Med-Long (1500u)', 'Long (2000u)', 'Very Long (3000u)'];
      distances.forEach((d, i) => {
        const hd = calcDamage(weapon, d, 'head', currentArmor);
        const cd = calcDamage(weapon, d, 'chest', currentArmor);
        const sd = calcDamage(weapon, d, 'stomach', currentArmor);
        const ld = calcDamage(weapon, d, 'legs', currentArmor);
        const cStk = shotsToKill(cd, hp);
        html += '<tr>';
        html += '<td>' + distNames[i] + '</td>';
        html += '<td style="color:' + (hd >= hp ? 'var(--green)' : 'var(--text2)') + '">' + hd + '</td>';
        html += '<td>' + cd + '</td>';
        html += '<td>' + sd + '</td>';
        html += '<td>' + ld + '</td>';
        html += '<td>' + cStk + '</td>';
        html += '</tr>';
      });
      html += '</tbody></table>';

      resultsDiv.innerHTML = html;

      // Weapon quick stats
      detailsDiv.innerHTML = '<div class="stat-row"><span class="label">Weapon</span><span class="val">' + weapon.name + '</span></div>' +
        '<div class="stat-row"><span class="label">Base Damage</span><span class="val">' + weapon.damage + '</span></div>' +
        '<div class="stat-row"><span class="label">Armor Pen</span><span class="val">' + weapon.armorPen + '%</span></div>' +
        '<div class="stat-row"><span class="label">Range Modifier</span><span class="val">' + weapon.rangeModifier + '%</span></div>' +
        '<div class="stat-row"><span class="label">Fire Rate</span><span class="val">' + weapon.rpm + ' RPM</span></div>' +
        '<div class="stat-row"><span class="label">Move Speed</span><span class="val">' + weapon.moveSpeed + ' u/s</span></div>';
    }

    update();
  }

  // ====== COMPARE PAGE ======
  function initCompare() {
    const container = document.getElementById('compare-tool');
    if (!container) return;

    const weapons = getWeapons();
    const select1 = container.querySelector('#compare-w1');
    const select2 = container.querySelector('#compare-w2');
    const resultsDiv = container.querySelector('#compare-results');
    const armorBtns = container.querySelectorAll('.armor-toggle');

    if (!select1 || !select2) return;

    let currentArmor = true;

    function populateSelect(sel, defaultSlug) {
      sel.innerHTML = '';
      const categories = {};
      weapons.forEach(w => {
        if (!categories[w.category]) categories[w.category] = [];
        categories[w.category].push(w);
      });
      Object.keys(categories).forEach(cat => {
        const group = document.createElement('optgroup');
        group.label = cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ');
        categories[cat].forEach(w => {
          const opt = document.createElement('option');
          opt.value = w.slug;
          opt.textContent = w.name;
          if (w.slug === defaultSlug) opt.selected = true;
          group.appendChild(opt);
        });
        sel.appendChild(group);
      });
    }

    populateSelect(select1, 'ak-47');
    populateSelect(select2, 'm4a1-s');

    armorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        armorBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentArmor = btn.dataset.armor === 'true';
        updateCompare();
      });
    });

    select1.addEventListener('change', updateCompare);
    select2.addEventListener('change', updateCompare);

    function updateCompare() {
      const w1 = weapons.find(w => w.slug === select1.value);
      const w2 = weapons.find(w => w.slug === select2.value);
      if (!w1 || !w2) return;

      const stats = [
        { label: 'Price', key: 'price', prefix: '$', lower: true },
        { label: 'Base Damage', key: 'damage', higher: true },
        { label: 'Armor Pen', key: 'armorPen', suffix: '%', higher: true },
        { label: 'Fire Rate', key: 'rpm', suffix: ' RPM', higher: true },
        { label: 'Range Modifier', key: 'rangeModifier', suffix: '%', higher: true },
        { label: 'Magazine', key: 'magSize', higher: true },
        { label: 'Reload Time', key: 'reloadTime', suffix: 's', lower: true },
        { label: 'Move Speed', key: 'moveSpeed', suffix: ' u/s', higher: true },
        { label: 'Kill Reward', key: 'killReward', prefix: '$', higher: true }
      ];

      let html = '<table class="compare-table"><thead><tr><th>Stat</th><th>' + w1.name + '</th><th>' + w2.name + '</th></tr></thead><tbody>';
      stats.forEach(s => {
        const v1 = w1[s.key];
        const v2 = w2[s.key];
        let c1 = '', c2 = '';
        if (s.higher) {
          if (v1 > v2) { c1 = ' class="best"'; c2 = ' class="worst"'; }
          else if (v2 > v1) { c2 = ' class="best"'; c1 = ' class="worst"'; }
        } else if (s.lower) {
          if (v1 < v2) { c1 = ' class="best"'; c2 = ' class="worst"'; }
          else if (v2 < v1) { c2 = ' class="best"'; c1 = ' class="worst"'; }
        }
        html += '<tr><td>' + s.label + '</td><td' + c1 + '>' + (s.prefix || '') + v1 + (s.suffix || '') + '</td><td' + c2 + '>' + (s.prefix || '') + v2 + (s.suffix || '') + '</td></tr>';
      });

      // Damage comparison at distances
      html += '</tbody></table>';
      html += '<h3>Damage Comparison by Distance (Chest)</h3>';
      html += '<table class="compare-table"><thead><tr><th>Distance</th><th>' + w1.name + '</th><th>STK</th><th>' + w2.name + '</th><th>STK</th></tr></thead><tbody>';
      const distances = [0, 500, 1000, 1500, 2000, 3000];
      const distNames = ['Point Blank', 'Close', 'Medium', 'Med-Long', 'Long', 'Very Long'];
      distances.forEach((d, i) => {
        const d1 = calcDamage(w1, d, 'chest', currentArmor);
        const d2 = calcDamage(w2, d, 'chest', currentArmor);
        const s1 = shotsToKill(d1, 100);
        const s2 = shotsToKill(d2, 100);
        let cd1 = '', cd2 = '';
        if (d1 > d2) { cd1 = ' class="best"'; cd2 = ' class="worst"'; }
        else if (d2 > d1) { cd2 = ' class="best"'; cd1 = ' class="worst"'; }
        html += '<tr><td>' + distNames[i] + '</td><td' + cd1 + '>' + d1 + '</td><td>' + s1 + '</td><td' + cd2 + '>' + d2 + '</td><td>' + s2 + '</td></tr>';
      });
      html += '</tbody></table>';

      // Headshot comparison
      html += '<h3>Headshot Damage by Distance</h3>';
      html += '<table class="compare-table"><thead><tr><th>Distance</th><th>' + w1.name + '</th><th>Kill?</th><th>' + w2.name + '</th><th>Kill?</th></tr></thead><tbody>';
      distances.forEach((d, i) => {
        const h1 = calcDamage(w1, d, 'head', currentArmor);
        const h2 = calcDamage(w2, d, 'head', currentArmor);
        html += '<tr><td>' + distNames[i] + '</td><td>' + h1 + '</td><td style="color:' + (h1 >= 100 ? 'var(--green)' : 'var(--red)') + '">' + (h1 >= 100 ? 'Yes' : 'No') + '</td><td>' + h2 + '</td><td style="color:' + (h2 >= 100 ? 'var(--green)' : 'var(--red)') + '">' + (h2 >= 100 ? 'Yes' : 'No') + '</td></tr>';
      });
      html += '</tbody></table>';

      resultsDiv.innerHTML = html;
    }

    updateCompare();
  }

  // ====== TTK PAGE ======
  function initTTK() {
    const container = document.getElementById('ttk-tool');
    if (!container) return;

    const weapons = getWeapons();
    const distSlider = container.querySelector('#ttk-distance');
    const distLabel = container.querySelector('#ttk-dist-label');
    const armorBtns = container.querySelectorAll('.armor-toggle');
    const resultsDiv = container.querySelector('#ttk-results');
    const hitboxSelect = container.querySelector('#ttk-hitbox');

    if (!resultsDiv) return;

    let currentArmor = true;
    let currentHitbox = 'chest';

    if (armorBtns) {
      armorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          armorBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentArmor = btn.dataset.armor === 'true';
          updateTTK();
        });
      });
    }

    if (distSlider) {
      distSlider.addEventListener('input', () => {
        const u = parseInt(distSlider.value);
        distLabel.textContent = u + ' units (' + (u * 0.025).toFixed(1) + 'm)';
        updateTTK();
      });
    }

    if (hitboxSelect) {
      hitboxSelect.addEventListener('change', () => {
        currentHitbox = hitboxSelect.value;
        updateTTK();
      });
    }

    function updateTTK() {
      const dist = parseInt(distSlider.value);
      const results = weapons
        .filter(w => w.rpm > 0 && w.slug !== 'knife' && w.slug !== 'zeus-x27')
        .map(w => {
          const dmg = calcDamage(w, dist, currentHitbox, currentArmor);
          const stk = dmg <= 0 ? Infinity : Math.ceil(100 / dmg);
          const secPerShot = 60 / w.rpm;
          const ttk = stk <= 1 ? 0 : (stk - 1) * secPerShot * 1000;
          return { weapon: w, dmg, stk, ttk: Math.round(ttk) };
        })
        .sort((a, b) => a.ttk - b.ttk);

      const maxTTK = Math.max(...results.filter(r => r.ttk < Infinity).map(r => r.ttk), 1);

      let html = '<table class="stat-table"><thead><tr><th>#</th><th>Weapon</th><th>Damage</th><th>Shots</th><th>TTK</th><th style="width:30%">Visual</th></tr></thead><tbody>';
      results.forEach((r, i) => {
        const pct = r.ttk === Infinity ? 0 : Math.max(5, (r.ttk / maxTTK) * 100);
        const color = r.ttk <= 150 ? 'var(--green)' : r.ttk <= 400 ? 'var(--accent2)' : 'var(--red)';
        html += '<tr>';
        html += '<td>' + (i + 1) + '</td>';
        html += '<td><a href="/weapon/' + r.weapon.slug + '/">' + r.weapon.name + '</a></td>';
        html += '<td>' + r.dmg + '</td>';
        html += '<td>' + (r.stk === Infinity ? '∞' : r.stk) + '</td>';
        html += '<td>' + (r.ttk === Infinity ? '∞' : r.ttk + 'ms') + '</td>';
        html += '<td><div class="bar"><div class="bar-fill" style="width:' + pct + '%;background:' + color + '"></div></div></td>';
        html += '</tr>';
      });
      html += '</tbody></table>';

      resultsDiv.innerHTML = html;
    }

    updateTTK();
  }

  // Init all tools on page load
  document.addEventListener('DOMContentLoaded', function() {
    initDamageCalc();
    initCompare();
    initTTK();
  });
})();

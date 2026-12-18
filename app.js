/* ============================================================
   Alberto Watch Company — SPA
   ============================================================ */
(function () {
  'use strict';

  /* ---------- data ---------- */
  var LINES = {
    luxury: { name: 'Luxury', tag: 'Swiss & prestige', blurb: 'Prestige references from the houses collectors ask for by name — Rolex, Omega, TAG Heuer, Cartier and Longines. Each piece is authenticated, serviced and sold with our two-year warranty.' },
    vintage: { name: 'Vintage', tag: 'Restored classics', blurb: 'Mid-century and earlier pieces restored on our own bench with period-correct parts. Every vintage watch is sold with a photographic record of the restoration.' },
    smart: { name: 'Smart Watches', tag: 'Connected', blurb: 'Connected timepieces that pair modern health and notification features with genuine watchmaking build quality. Serviced and supported in-house.' },
    everyday: { name: 'Everyday', tag: 'Daily wear', blurb: 'Reliable, well-made watches for daily wear — from solar-powered Citizen Eco-Drive to the everyday icons of Michael Kors, Bulova and Seiko.' }
  };

  var PRODUCTS = [
    {
      id: 'rolex-sub', brand: 'Rolex', name: 'Submariner Date', line: 'luxury', price: 14500, was: null, img: 'images/rolex.jpg',
      meta: '41mm · Oystersteel · Automatic', badge: 'Icon',
      desc: 'The reference that defined the modern dive watch. A 41mm Oystersteel case, unidirectional Cerachrom bezel and Rolex calibre 3235 with 70-hour power reserve. Water resistant to 300 metres.',
      specs: { 'Case': '41mm Oystersteel', 'Movement': 'Cal. 3235 automatic', 'Reserve': '70 hours', 'Water': '300 m', 'Crystal': 'Sapphire', 'Bracelet': 'Oyster, steel' }
    },
    {
      id: 'omega-seamaster', brand: 'Omega', name: 'Seamaster Aqua Terra', line: 'luxury', price: 6300, was: null, img: 'images/omega.jpg',
      meta: '38mm · Steel · Co-Axial Master', badge: null,
      desc: 'A refined everyday sports watch with Omega\u2019s Co-Axial Master Chronometer movement, certified by METAS. Teak-pattern dial, 150m water resistance and a comfortable integrated bracelet.',
      specs: { 'Case': '38mm steel', 'Movement': 'Co-Axial Master Chronometer', 'Reserve': '55 hours', 'Water': '150 m', 'Crystal': 'Sapphire', 'Bracelet': 'Steel' }
    },
    {
      id: 'tag-carrera', brand: 'TAG Heuer', name: 'Carrera Chronograph', line: 'luxury', price: 5450, was: null, img: 'images/tagheuer.jpg',
      meta: '42mm · Steel · Automatic chrono', badge: null,
      desc: 'A racing-inspired chronograph with a clean tri-register dial and TAG Heuer\u2019s in-house automatic calibre. The Carrera has been the brand\u2019s signature since 1963.',
      specs: { 'Case': '42mm steel', 'Movement': 'Automatic chronograph', 'Reserve': '80 hours', 'Water': '100 m', 'Crystal': 'Sapphire', 'Bracelet': 'Steel' }
    },
    {
      id: 'cartier-santos', brand: 'Cartier', name: 'Santos de Cartier', line: 'luxury', price: 7050, was: null, img: 'images/cartier.jpg',
      meta: '39.8mm · Steel · Automatic', badge: 'Heritage',
      desc: 'One of the first purpose-built wristwatches, designed in 1904 for the aviator Alberto Santos-Dumont. The modern Santos pairs a square steel case with Cartier\u2019s quick-release bracelet system.',
      specs: { 'Case': '39.8mm steel', 'Movement': 'Cal. 1847 MC automatic', 'Reserve': '42 hours', 'Water': '100 m', 'Crystal': 'Sapphire', 'Bracelet': 'Steel, quick-release' }
    },
    {
      id: 'longines-master', brand: 'Longines', name: 'Master Collection', line: 'luxury', price: 2450, was: null, img: 'images/longines.jpg',
      meta: '40mm · Steel · Automatic', badge: null,
      desc: 'A dress watch in the classical tradition — silver barleycorn dial, blued hands and an automatic movement with a 64-hour reserve. Understated, and quietly excellent value.',
      specs: { 'Case': '40mm steel', 'Movement': 'L888 automatic', 'Reserve': '64 hours', 'Water': '30 m', 'Crystal': 'Sapphire', 'Strap': 'Leather' }
    },
    {
      id: 'tudor-blackbay', brand: 'Tudor', name: 'Black Bay 58', line: 'luxury', price: 3950, was: null, img: 'images/tudor.jpg',
      meta: '39mm · Steel · Automatic', badge: null,
      desc: 'A vintage-proportioned dive watch with a 39mm case, gilt dial accents and Tudor\u2019s manufacture calibre. The 58 refers to 1958, the year the original reference was introduced.',
      specs: { 'Case': '39mm steel', 'Movement': 'MT5402 automatic', 'Reserve': '70 hours', 'Water': '200 m', 'Crystal': 'Sapphire', 'Bracelet': 'Steel rivet' }
    },
    {
      id: 'vintage-omega', brand: 'Omega', name: 'Vintage 1960s Gold', line: 'vintage', price: 3200, was: null, img: 'images/vintage.jpg',
      meta: '34mm · 18k gold · Hand-wound', badge: 'Restored',
      desc: 'A hallmarked 1960s gold dress watch, fully restored on our bench. Movement overhauled, dial cleaned and hands re-lumed to period specification. Supplied with a photographic restoration record.',
      specs: { 'Case': '34mm 18k gold', 'Movement': 'Hand-wound calibre', 'Era': 'circa 1960', 'Water': 'Not rated', 'Crystal': 'Acrylic', 'Strap': 'Leather' }
    },
    {
      id: 'vintage-pocket', brand: 'Mozeris', name: 'Gold Pocket Watch', line: 'vintage', price: 4800, was: null, img: 'images/pocketwatch.jpg',
      meta: 'Full hunter · Gold · Hand-wound', badge: 'Antique',
      desc: 'A full-hunter pocket watch in a gold case, restored to running condition with a sympathetic clean of the original dial. A genuine piece of horological history, ready to be carried.',
      specs: { 'Case': 'Gold full hunter', 'Movement': 'Hand-wound', 'Era': 'Early 20th c.', 'Water': 'Not rated', 'Crystal': 'Mineral', 'Chain': 'Included' }
    },
    {
      id: 'vintage-clock', brand: 'Alberto Atelier', name: 'Tall Case Clock', line: 'vintage', price: 6900, was: null, img: 'images/clock.jpg',
      meta: 'Mahogany · 8-day · Strikes', badge: 'Restored',
      desc: 'A restored tall-case clock with an eight-day striking movement, serviced and regulated in our workshop. The mahogany case has been sympathetically refinished to retain its patina.',
      specs: { 'Case': 'Solid mahogany', 'Movement': '8-day striking', 'Height': '2.1 m', 'Era': '19th c. style', 'Dial': 'Brass', 'Delivery': 'White-glove' }
    },
    {
      id: 'apple-ultra', brand: 'Apple', name: 'Watch Ultra', line: 'smart', price: 799, was: null, img: 'images/applewatch.jpg',
      meta: '49mm · Titanium · GPS + Cellular', badge: 'New',
      desc: 'A rugged titanium smartwatch built for endurance sport, with a bright always-on display, precision dual-frequency GPS and multi-day battery life. Pairs with iPhone.',
      specs: { 'Case': '49mm titanium', 'Display': 'Always-on Retina', 'Battery': 'Up to 36 hrs', 'Water': '100 m', 'GPS': 'Dual-frequency', 'Connectivity': 'GPS + Cellular' }
    },
    {
      id: 'garmin-fenix', brand: 'Garmin', name: 'f\u0113nix 7', line: 'smart', price: 699, was: null, img: 'images/garmin.jpg',
      meta: '47mm · Steel · Multisport GPS', badge: null,
      desc: 'A multisport GPS watch with solar charging, topographic maps and weeks of battery life in smartwatch mode. Built for trail, mountain and open water.',
      specs: { 'Case': '47mm steel', 'Display': 'MIP touchscreen', 'Battery': 'Up to 18 days', 'Water': '10 ATM', 'GPS': 'Multi-band', 'Charging': 'Solar' }
    },
    {
      id: 'galaxy-watch', brand: 'Samsung', name: 'Galaxy Watch8', line: 'smart', price: 379, was: null, img: 'images/galaxywatch.jpg',
      meta: '44mm · Aluminium · Wear OS', badge: null,
      desc: 'A slim Wear OS smartwatch with advanced sleep and body-composition tracking, a bright AMOLED display and full app support. Pairs with Android.',
      specs: { 'Case': '44mm aluminium', 'Display': 'AMOLED', 'Battery': 'Up to 40 hrs', 'Water': '5 ATM', 'OS': 'Wear OS', 'Connectivity': 'Bluetooth' }
    },
    {
      id: 'citizen-eco', brand: 'Citizen', name: 'Eco-Drive Corso', line: 'everyday', price: 395, was: 450, img: 'images/citizen.jpg',
      meta: '44mm · Steel · Solar quartz', badge: 'Solar',
      desc: 'Citizen\u2019s light-powered Eco-Drive movement never needs a battery — any light source keeps it charged. A blue dial, brown leather strap and 44mm steel case.',
      specs: { 'Case': '44mm steel', 'Movement': 'Eco-Drive solar quartz', 'Reserve': '6 months dark', 'Water': '100 m', 'Crystal': 'Sapphire', 'Strap': 'Leather' }
    },
    {
      id: 'michael-kors', brand: 'Michael Kors', name: 'Parker Pave', line: 'everyday', price: 295, was: null, img: 'images/michaelkors.jpg',
      meta: '39mm · Steel · Quartz', badge: null,
      desc: 'A glamorous everyday watch with a pav\u00e9 crystal dial, rose-gold tone case and a matching bracelet. Quartz precision with a fashion-forward finish.',
      specs: { 'Case': '39mm steel', 'Movement': 'Quartz', 'Dial': 'Pav\u00e9 crystal', 'Water': '50 m', 'Crystal': 'Mineral', 'Bracelet': 'Rose-gold tone' }
    },
    {
      id: 'bulova-classic', brand: 'Bulova', name: 'Classic Automatic', line: 'everyday', price: 425, was: null, img: 'images/bulova.jpg',
      meta: '42mm · Steel · Automatic', badge: null,
      desc: 'An open-heart automatic with a visible balance wheel, exhibition caseback and a clean, legible dial. Mechanical watchmaking at an accessible price.',
      specs: { 'Case': '42mm steel', 'Movement': 'Automatic', 'Reserve': '40 hours', 'Water': '30 m', 'Crystal': 'Mineral', 'Strap': 'Leather' }
    }
  ];

  var GALLERY = [
    { img: 'images/store1.jpg', cap: 'Flagship showroom — Mercer Street', cls: 'wide' },
    { img: 'images/workshop.jpg', cap: 'At the bench — movement service', cls: 'tall' },
    { img: 'images/store2.jpg', cap: 'Brand wall — authorised retail', cls: '' },
    { img: 'images/rolex.jpg', cap: 'Rolex Submariner Date', cls: '' },
    { img: 'images/store3.jpg', cap: 'Consultation lounge', cls: '' },
    { img: 'images/pocketwatch.jpg', cap: 'Restored gold pocket watch', cls: '' },
    { img: 'images/omega.jpg', cap: 'Omega Seamaster Aqua Terra', cls: '' },
    { img: 'images/clock.jpg', cap: 'Tall case clock — restored', cls: 'tall' },
    { img: 'images/cartier.jpg', cap: 'Cartier Santos de Cartier', cls: '' },
    { img: 'images/vintage.jpg', cap: '1960s gold dress watch', cls: '' },
    { img: 'images/tagheuer.jpg', cap: 'TAG Heuer Carrera chronograph', cls: '' },
    { img: 'images/tudor.jpg', cap: 'Tudor Black Bay 58', cls: '' }
  ];

  var STORES = [
    { id: 'nyc', name: 'Flagship — New York', type: 'Showroom & Workshop', addr: '128 Mercer Street, New York, NY 10012', phone: '+1 (212) 555-0142', hours: 'Mon–Sat 10:00–18:00', x: 300, y: 250 },
    { id: 'chi', name: 'Chicago Atelier', type: 'Service Centre', addr: '410 N Michigan Avenue, Chicago, IL 60611', phone: '+1 (312) 555-0188', hours: 'Mon–Fri 09:00–17:30', x: 230, y: 200 },
    { id: 'mia', name: 'Miami Boutique', type: 'Retail Showroom', addr: '9700 Collins Avenue, Miami Beach, FL 33154', phone: '+1 (305) 555-0173', hours: 'Mon–Sun 11:00–19:00', x: 360, y: 400 }
  ];

  var TECH = [
    { tag: 'Automatic', title: 'Self-winding mechanical', body: 'A weighted rotor spins with the motion of your wrist, winding the mainspring. No battery, no winding — just movement. The most traditional architecture, and the one most collectors prize.' },
    { tag: 'Hand-wound', title: 'Manual mechanical', body: 'Wound by hand every day or two. Fewer parts than an automatic and a thinner movement, which is why the finest dress watches still use it. Requires a daily ritual.' },
    { tag: 'Quartz', title: 'Battery quartz', body: 'A quartz crystal oscillates at a precise frequency when energised, driving the hands through a stepping motor. Extremely accurate and low-maintenance — the workhorse of everyday watches.' },
    { tag: 'Solar', title: 'Eco-Drive / solar', body: 'A solar cell beneath the dial converts any light — sunlight or indoor — into energy stored in a capacitor. Citizen\u2019s Eco-Drive runs for months in total darkness and never needs a battery change.' },
    { tag: 'Connected', title: 'Smart / connected', body: 'A computer on the wrist: sensors, display and radio in a watch case. We service the hardware and battery, and advise on pairing, updates and water resistance.' },
    { tag: 'Chronometer', title: 'Certified precision', body: 'A chronometer is a movement independently tested for accuracy across positions and temperatures. METAS and COSC certification are the two standards you will see most often.' }
  ];

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]; }); }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }

  /* ---------- state ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('awc-cart') || '[]'); } catch (e) { cart = []; }
  if (!Array.isArray(cart)) cart = [];
  function saveCart() { try { localStorage.setItem('awc-cart', JSON.stringify(cart)); } catch (e) { } }

  /* ---------- visitor count ---------- */
  (function visitor() {
    var n = 0;
    try { n = parseInt(localStorage.getItem('awc-visits') || '0', 10) || 0; } catch (e) { n = 0; }
    n += 1;
    try { localStorage.setItem('awc-visits', String(n)); } catch (e) { }
    var base = 18420;
    var el = $('#visitorCount');
    if (el) el.textContent = (base + n).toLocaleString('en-US');
  })();

  /* ---------- year ---------- */
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- 3D watch: markers + live hands ---------- */
  (function buildWatch() {
    var mk = $('#markers');
    if (mk) {
      var html = '';
      for (var i = 0; i < 60; i++) {
        var major = i % 5 === 0;
        html += '<b class="' + (major ? 'major' : '') + '" style="transform:rotate(' + (i * 6) + 'deg) translateY(-46%)"></b>';
      }
      mk.innerHTML = html;
    }
    var hh = $('#handHour'), mm = $('#handMinute'), ss = $('#handSecond');
    function tick() {
      var d = new Date();
      var s = d.getSeconds(), m = d.getMinutes(), h = d.getHours() % 12;
      if (ss) ss.style.transform = 'rotate(' + (s * 6) + 'deg)';
      if (mm) mm.style.transform = 'rotate(' + (m * 6 + s * 0.1) + 'deg)';
      if (hh) hh.style.transform = 'rotate(' + (h * 30 + m * 0.5) + 'deg)';
    }
    tick(); setInterval(tick, 1000);

    // pointer parallax on the 3D scene
    var scene = $('#heroScene'), watch = $('#watch3d');
    if (scene && watch && window.matchMedia && window.matchMedia('(hover:hover)').matches) {
      scene.addEventListener('mousemove', function (e) {
        var r = scene.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        watch.style.animation = 'none';
        watch.style.transform = 'rotateX(' + (10 - py * 22) + 'deg) rotateY(' + (-px * 26) + 'deg)';
      });
      scene.addEventListener('mouseleave', function () {
        watch.style.animation = '';
        watch.style.transform = '';
      });
    }
  })();

  /* ---------- ticker ---------- */
  (function ticker() {
    var move = $('#tickerMove');
    if (!move) return;
    var loc = 'Locating…';
    function build() {
      var d = new Date();
      var dateStr = d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      var timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { }
      var items = [
        '<b>' + esc(dateStr) + '</b>',
        'Local time <b>' + esc(timeStr) + '</b>',
        'Location <b>' + esc(loc) + '</b>',
        tz ? 'Zone <b>' + esc(tz) + '</b>' : '',
        'Alberto Watch Company — repair · appraisal · retail',
        'Complimentary insured shipping over $2,500'
      ].filter(Boolean);
      var one = items.map(function (t) { return '<span>' + t + '</span>'; }).join('');
      move.innerHTML = one + one; // duplicate for seamless loop
    }
    build();
    setInterval(build, 1000);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function (pos) {
        var la = pos.coords.latitude.toFixed(3), lo = pos.coords.longitude.toFixed(3);
        loc = la + '°, ' + lo + '°';
        build();
        // reverse-geocode label via a lightweight lookup is optional; coordinates are shown regardless
      }, function () {
        loc = 'Location unavailable';
        build();
      }, { timeout: 8000, maximumAge: 600000 });
    } else {
      loc = 'Geolocation unsupported';
      build();
    }
  })();

  /* ---------- product card ---------- */
  function cardHTML(p, i) {
    var badge = p.badge ? '<span class="p-badge">' + esc(p.badge) + '</span>' : '';
    var was = p.was ? '<s>' + money(p.was) + '</s>' : '';
    return '<article class="p-card" style="animation-delay:' + (i * 40) + 'ms" data-id="' + p.id + '">' +
      '<div class="p-media">' + badge +
      '<img src="' + p.img + '" alt="' + esc(p.brand + ' ' + p.name) + '" loading="lazy">' +
      '<div class="p-quick"><button data-act="view" data-id="' + p.id + '">View details</button>' +
      '<button data-act="add" data-id="' + p.id + '">Add to bag</button></div>' +
      '</div>' +
      '<div class="p-body">' +
      '<span class="p-brand">' + esc(p.brand) + '</span>' +
      '<h3 class="p-name">' + esc(p.name) + '</h3>' +
      '<span class="p-meta">' + esc(p.meta) + '</span>' +
      '<div class="p-foot"><span class="p-price">' + was + money(p.price) + '</span>' +
      '<button class="add-mini" data-act="add" data-id="' + p.id + '" aria-label="Add ' + esc(p.name) + ' to bag">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg></button></div>' +
      '</div></article>';
  }

  /* ---------- home renders ---------- */
  (function home() {
    var hp = $('#homeProducts');
    if (hp) hp.innerHTML = PRODUCTS.slice(0, 8).map(cardHTML).join('');
    var ht = $('#homeTech');
    if (ht) ht.innerHTML = TECH.slice(0, 4).map(function (t) {
      return '<article class="tech-card reveal"><span class="tech-tag">' + esc(t.tag) + '</span><h3>' + esc(t.title) + '</h3><p>' + esc(t.body) + '</p></article>';
    }).join('');
    var hg = $('#homeGallery');
    if (hg) hg.innerHTML = GALLERY.slice(0, 6).map(function (g, i) {
      return '<div class="g-item ' + g.cls + '" data-gi="' + i + '"><img src="' + g.img + '" alt="' + esc(g.cap) + '" loading="lazy"><span class="g-cap">' + esc(g.cap) + '</span></div>';
    }).join('');
  })();

  /* ---------- products page ---------- */
  var currentLine = 'all';
  function renderTabs() {
    var tabs = $('#productTabs');
    if (!tabs) return;
    var counts = { all: PRODUCTS.length };
    Object.keys(LINES).forEach(function (k) { counts[k] = PRODUCTS.filter(function (p) { return p.line === k; }).length; });
    var html = '<button class="tab' + (currentLine === 'all' ? ' is-active' : '') + '" data-line="all">All<small>' + counts.all + ' references</small></button>';
    Object.keys(LINES).forEach(function (k) {
      html += '<button class="tab' + (currentLine === k ? ' is-active' : '') + '" data-line="' + k + '">' + LINES[k].name + '<small>' + counts[k] + ' pieces</small></button>';
    });
    tabs.innerHTML = html;
  }
  function renderProducts() {
    var grid = $('#productGrid'), intro = $('#lineIntro');
    if (!grid) return;
    var list = currentLine === 'all' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.line === currentLine; });
    grid.innerHTML = list.map(cardHTML).join('');
    if (intro) {
      if (currentLine === 'all') {
        intro.innerHTML = '<div><h3>The full collection</h3><p>Fifteen references across four line-ups. Select a line-up above to narrow the list, or open any piece for full specifications.</p></div><a href="#/pricelist" class="btn btn-line btn-sm">Price list</a>';
      } else {
        intro.innerHTML = '<div><h3>' + LINES[currentLine].name + ' — ' + LINES[currentLine].tag + '</h3><p>' + LINES[currentLine].blurb + '</p></div><a href="#/pricelist" class="btn btn-line btn-sm">Price list</a>';
      }
    }
  }
  renderTabs(); renderProducts();

  /* ---------- price list ---------- */
  (function priceList() {
    var body = $('#priceBody');
    if (!body) return;
    body.innerHTML = PRODUCTS.map(function (p) {
      return '<tr><td class="model">' + esc(p.name) + '</td><td>' + esc(p.brand) + '</td>' +
        '<td><span class="pill">' + esc(LINES[p.line].name) + '</span></td><td>' + esc(p.meta.split('·').pop().trim()) + '</td>' +
        '<td class="num">' + money(p.price) + '</td>' +
        '<td><a href="#" class="mini-link" data-act="view" data-id="' + p.id + '">Details</a></td></tr>';
    }).join('');
  })();

  /* ---------- technology page ---------- */
  (function techPage() {
    var g = $('#techGrid');
    if (g) g.innerHTML = TECH.map(function (t) {
      return '<article class="tech-card"><span class="tech-tag">' + esc(t.tag) + '</span><h3>' + esc(t.title) + '</h3><p>' + esc(t.body) + '</p></article>';
    }).join('');
  })();

  /* ---------- gallery page ---------- */
  (function galleryPage() {
    var g = $('#galleryGrid');
    if (g) g.innerHTML = GALLERY.map(function (x, i) {
      return '<div class="g-item ' + x.cls + '" data-gi="' + i + '"><img src="' + x.img + '" alt="' + esc(x.cap) + '" loading="lazy"><span class="g-cap">' + esc(x.cap) + '</span></div>';
    }).join('');
  })();

  /* ---------- stores ---------- */
  (function stores() {
    var list = $('#storeList'), pins = $('#mapPins');
    if (list) {
      list.innerHTML = STORES.map(function (s, i) {
        return '<div class="store-card' + (i === 0 ? ' is-active' : '') + '" data-store="' + s.id + '">' +
          '<span class="store-type">' + esc(s.type) + '</span><h4>' + esc(s.name) + '</h4>' +
          '<p>' + esc(s.addr) + '</p><p class="phone">' + esc(s.phone) + '</p>' +
          '<p style="font-size:12px;color:var(--muted);margin-top:4px">' + esc(s.hours) + '</p></div>';
      }).join('');
    }
    if (pins) {
      pins.innerHTML = STORES.map(function (s, i) {
        return '<g class="map-pin' + (i === 0 ? ' is-active' : '') + '" data-store="' + s.id + '" transform="translate(' + s.x + ',' + s.y + ')">' +
          '<circle r="22" fill="rgba(201,162,39,.12)"/><circle class="pin-dot" r="6" fill="#C9A227" stroke="#0A0D10" stroke-width="2"/>' +
          '<text y="-16" text-anchor="middle" fill="#E6C878" font-size="11" font-family="Jost,sans-serif" letter-spacing="1">' + esc(s.name.split('—')[0].trim()) + '</text></g>';
      }).join('');
    }
  })();

  /* ---------- accordion ---------- */
  $$('.acc-head').forEach(function (h) {
    h.addEventListener('click', function () {
      var item = h.parentNode, body = h.nextElementSibling;
      var open = item.classList.contains('open');
      $$('.acc-item').forEach(function (it) { it.classList.remove('open'); var b = it.querySelector('.acc-body'); if (b) b.style.maxHeight = null; });
      if (!open) { item.classList.add('open'); body.style.maxHeight = body.scrollHeight + 'px'; }
    });
  });

  /* ---------- contact form ---------- */
  (function contact() {
    var f = $('#contactForm');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function chk(id, test) {
        var el = $('#' + id), field = el.closest('.field');
        if (!test(el.value.trim())) { field.classList.add('has-err'); ok = false; }
        else field.classList.remove('has-err');
      }
      chk('cfName', function (v) { return v.length > 1; });
      chk('cfEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
      chk('cfMsg', function (v) { return v.length > 3; });
      if (!ok) return;
      var btn = f.querySelector('button[type=submit]');
      btn.textContent = 'Message ready — please email us';
      btn.disabled = true;
      setTimeout(function () { btn.textContent = 'Send message'; btn.disabled = false; f.reset(); }, 3200);
    });
  })();

  /* ---------- routing ---------- */
  var PAGES = ['home', 'products', 'pricelist', 'technology', 'gallery', 'stores', 'about', 'contact', 'support', 'sitemap', 'checkout'];
  function showPage(name) {
    if (PAGES.indexOf(name) === -1) name = 'home';
    PAGES.forEach(function (p) {
      var el = document.getElementById('page-' + p);
      if (el) el.hidden = (p !== name);
    });
    // nav active state
    $$('.nav-link').forEach(function (a) {
      var key = a.getAttribute('data-nav');
      a.classList.toggle('is-active', key === name || (name === 'pricelist' && key === 'products'));
    });
    // close mobile nav
    var nav = $('#mainNav'), tog = $('#navToggle');
    if (nav) nav.classList.remove('is-open');
    if (tog) { tog.classList.remove('is-open'); tog.setAttribute('aria-expanded', 'false'); }
    window.scrollTo({ top: 0, behavior: 'auto' });
    revealInit();
  }
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    var parts = h.split('/');
    var page = parts[0] || 'home';
    if (page === 'products') {
      var line = parts[1];
      if (line && LINES[line]) { currentLine = line; } else { currentLine = 'all'; }
      renderTabs(); renderProducts();
    }
    showPage(page);
  }
  window.addEventListener('hashchange', route);

  /* ---------- reveal on scroll ---------- */
  var io = null;
  function revealInit() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
    }
    els.forEach(function (e) { if (!e.classList.contains('in')) io.observe(e); });
  }

  /* ---------- nav toggle ---------- */
  (function nav() {
    var tog = $('#navToggle'), navEl = $('#mainNav');
    if (tog) tog.addEventListener('click', function () {
      var open = navEl.classList.toggle('is-open');
      tog.classList.toggle('is-open', open);
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // mobile dropdown toggles
    $$('.nav-item').forEach(function (item) {
      var link = item.querySelector('.nav-link');
      var dd = item.querySelector('.dropdown');
      if (dd && link) link.addEventListener('click', function (e) {
        if (window.innerWidth <= 1020) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    });
  })();

  /* ---------- cart ---------- */
  function cartQty() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function cartSubtotal() { return cart.reduce(function (s, i) { var p = byId(i.id); return s + (p ? p.price * i.qty : 0); }, 0); }
  function shipFor(sub) { return sub === 0 ? 0 : (sub >= 2500 ? 0 : 45); }

  function updateCount() {
    var c = $('#cartCount');
    if (c) { c.textContent = cartQty(); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }

  function renderCart() {
    var body = $('#cartBody'), foot = $('#cartFoot');
    if (!body) return;
    if (!cart.length) {
      body.innerHTML = '<div class="cd-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 7h12l1.5 13H4.5L6 7Z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg><p>Your bag is empty</p><span>Add a timepiece to begin.</span></div>';
      if (foot) foot.hidden = true;
      return;
    }
    body.innerHTML = cart.map(function (i) {
      var p = byId(i.id); if (!p) return '';
      return '<div class="ci-row"><div class="ci-img"><img src="' + p.img + '" alt="' + esc(p.name) + '"></div>' +
        '<div class="ci-main"><span class="ci-brand">' + esc(p.brand) + '</span><h5>' + esc(p.name) + '</h5>' +
        '<div class="qty"><button data-q="dec" data-id="' + p.id + '" aria-label="Decrease">−</button><span>' + i.qty + '</span><button data-q="inc" data-id="' + p.id + '" aria-label="Increase">+</button></div></div>' +
        '<div class="ci-right"><span class="ci-price">' + money(p.price * i.qty) + '</span><button class="ci-del" data-q="del" data-id="' + p.id + '">Remove</button></div></div>';
    }).join('');
    var sub = cartSubtotal(), ship = shipFor(sub);
    if (foot) {
      foot.hidden = false;
      $('#cartSub').textContent = money(sub);
      $('#cartShip').textContent = ship === 0 ? 'Free' : money(ship);
      $('#cartTotal').textContent = money(sub + ship);
    }
  }

  function addToCart(id) {
    var p = byId(id); if (!p) return;
    var found = null;
    for (var i = 0; i < cart.length; i++) if (cart[i].id === id) found = cart[i];
    if (found) found.qty += 1; else cart.push({ id: id, qty: 1 });
    saveCart(); updateCount(); renderCart(); renderSummary();
    openCart();
  }

  function changeQty(id, delta) {
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id) {
        cart[i].qty += delta;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        break;
      }
    }
    saveCart(); updateCount(); renderCart(); renderSummary();
  }
  function removeItem(id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    saveCart(); updateCount(); renderCart(); renderSummary();
  }

  function openCart() {
    $('#cartDrawer').classList.add('is-open');
    $('#cartDrawer').setAttribute('aria-hidden', 'false');
    $('#overlay').classList.add('is-open');
  }
  function closeCart() {
    $('#cartDrawer').classList.remove('is-open');
    $('#cartDrawer').setAttribute('aria-hidden', 'true');
    $('#overlay').classList.remove('is-open');
  }

  /* ---------- modal ---------- */
  var modalProduct = null;
  function openModal(id) {
    var p = byId(id); if (!p) return;
    modalProduct = p;
    $('#modalImg').src = p.img;
    $('#modalImg').alt = p.brand + ' ' + p.name;
    $('#modalBadge').textContent = LINES[p.line].name;
    $('#modalBrand').textContent = p.brand;
    $('#modalTitle').textContent = p.name;
    $('#modalDesc').textContent = p.desc;
    var specs = '';
    Object.keys(p.specs).forEach(function (k) {
      specs += '<div class="spec"><dt>' + esc(k) + '</dt><dd>' + esc(p.specs[k]) + '</dd></div>';
    });
    $('#modalSpecs').innerHTML = specs;
    $('#modalPrice').innerHTML = (p.was ? '<s style="font-size:16px;color:var(--muted);font-family:var(--sans);margin-right:8px">' + money(p.was) + '</s>' : '') + money(p.price) + '<small>Includes 2-year service warranty</small>';
    $('#productModal').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    $('#productModal').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* ---------- lightbox ---------- */
  var lbIndex = 0;
  function openLightbox(i) {
    lbIndex = i;
    var g = GALLERY[i];
    $('#lbImg').src = g.img; $('#lbImg').alt = g.cap; $('#lbCap').textContent = g.cap;
    $('#lightbox').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() { $('#lightbox').classList.remove('is-open'); document.body.style.overflow = ''; }
  function lbStep(d) { lbIndex = (lbIndex + d + GALLERY.length) % GALLERY.length; openLightbox(lbIndex); }

  /* ---------- checkout ---------- */
  function renderSummary() {
    var items = $('#sumItems');
    if (!items) return;
    if (!cart.length) {
      items.innerHTML = '<p style="font-size:13px;color:var(--muted);padding:8px 0">Your bag is empty. <a href="#/products" style="color:var(--gold-d)">Browse the collection</a>.</p>';
    } else {
      items.innerHTML = cart.map(function (i) {
        var p = byId(i.id); if (!p) return '';
        return '<div class="sum-item"><img src="' + p.img + '" alt=""><div><strong>' + esc(p.name) + '</strong><span>' + esc(p.brand) + ' · Qty ' + i.qty + '</span></div><span style="font-family:var(--serif);font-size:14px">' + money(p.price * i.qty) + '</span></div>';
      }).join('');
    }
    var sub = cartSubtotal(), ship = shipFor(sub), tax = Math.round(sub * 0.08875);
    $('#sumSub').textContent = money(sub);
    $('#sumShip').textContent = sub === 0 ? '—' : (ship === 0 ? 'Free' : money(ship));
    $('#sumTax').textContent = money(tax);
    $('#sumTotal').textContent = money(sub + ship + tax);
    var pa = $('#payAmount'); if (pa) pa.textContent = money(sub + ship + tax);
  }

  function setStep(n) {
    $$('#stepsBar div').forEach(function (d) {
      var s = parseInt(d.getAttribute('data-step'), 10);
      d.classList.toggle('on', s === n);
      d.classList.toggle('done', s < n);
    });
    $('#stepDetails').hidden = n !== 1;
    $('#stepPayment').hidden = n !== 2;
    $('#stepDone').hidden = n !== 3;
  }

  function validateDetails() {
    var ok = true;
    [['coFirst', function (v) { return v.length > 0; }],
    ['coLast', function (v) { return v.length > 0; }],
    ['coEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }],
    ['coAddr', function (v) { return v.length > 3; }],
    ['coCity', function (v) { return v.length > 1; }],
    ['coZip', function (v) { return v.length > 2; }]].forEach(function (pair) {
      var el = $('#' + pair[0]);
      if (!pair[1](el.value.trim())) { el.classList.add('is-err'); ok = false; }
      else el.classList.remove('is-err');
    });
    return ok;
  }

  function validateCard() {
    var ok = true;
    var num = $('#ccNum').value.replace(/\s/g, '');
    var exp = $('#ccExp').value.trim();
    var cvc = $('#ccCvc').value.trim();
    var nm = $('#ccName').value.trim();
    function mark(el, good) { el.classList.toggle('is-err', !good); if (!good) ok = false; }
    mark($('#ccName'), nm.length > 1);
    mark($('#ccNum'), /^\d{15,16}$/.test(num));
    mark($('#ccExp'), /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp));
    mark($('#ccCvc'), /^\d{3,4}$/.test(cvc));
    return ok;
  }

  /* ---------- global click delegation ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (t) {
      var act = t.getAttribute('data-act'), id = t.getAttribute('data-id');
      if (act === 'view') { e.preventDefault(); openModal(id); return; }
      if (act === 'add') { e.preventDefault(); addToCart(id); return; }
    }
    var tab = e.target.closest('.tab');
    if (tab) {
      currentLine = tab.getAttribute('data-line');
      renderTabs(); renderProducts();
      return;
    }
    var q = e.target.closest('[data-q]');
    if (q) {
      var qa = q.getAttribute('data-q'), qid = q.getAttribute('data-id');
      if (qa === 'inc') changeQty(qid, 1);
      else if (qa === 'dec') changeQty(qid, -1);
      else if (qa === 'del') removeItem(qid);
      return;
    }
    var gi = e.target.closest('[data-gi]');
    if (gi) { openLightbox(parseInt(gi.getAttribute('data-gi'), 10)); return; }
    var st = e.target.closest('[data-store]');
    if (st) {
      var sid = st.getAttribute('data-store');
      $$('.store-card').forEach(function (c) { c.classList.toggle('is-active', c.getAttribute('data-store') === sid); });
      $$('.map-pin').forEach(function (c) { c.classList.toggle('is-active', c.getAttribute('data-store') === sid); });
      return;
    }
  });

  /* ---------- wire controls ---------- */
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#overlay').addEventListener('click', closeCart);
  $('#modalClose').addEventListener('click', closeModal);
  $('#productModal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
  $('#modalAdd').addEventListener('click', function () { if (modalProduct) { addToCart(modalProduct.id); closeModal(); } });
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', function () { lbStep(-1); });
  $('#lbNext').addEventListener('click', function () { lbStep(1); });
  $('#lightbox').addEventListener('click', function (e) { if (e.target === this) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); closeLightbox(); closeCart(); }
    if ($('#lightbox').classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') lbStep(-1);
      if (e.key === 'ArrowRight') lbStep(1);
    }
  });

  // checkout buttons
  var toPay = $('#toPayment');
  if (toPay) toPay.addEventListener('click', function () {
    if (!cart.length) { location.hash = '#/products'; return; }
    if (validateDetails()) setStep(2);
  });
  var backD = $('#backToDetails');
  if (backD) backD.addEventListener('click', function () { setStep(1); });
  var payNow = $('#payNow');
  if (payNow) payNow.addEventListener('click', function () {
    if (!validateCard()) return;
    var ref = 'AWC-' + String(Math.floor(100000 + Math.random() * 900000));
    $('#orderRef').textContent = ref;
    setStep(3);
    cart = []; saveCart(); updateCount(); renderCart(); renderSummary();
  });
  $$('.pay-method').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.pay-method').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
  });

  // card input formatting + live preview
  var ccNum = $('#ccNum');
  if (ccNum) ccNum.addEventListener('input', function () {
    var v = this.value.replace(/\D/g, '').slice(0, 16);
    this.value = v.replace(/(.{4})/g, '$1 ').trim();
    var disp = v ? v.replace(/(.{4})/g, '$1 ').trim() : '•••• •••• •••• ••••';
    $('#cpNum').textContent = disp;
  });
  var ccExp = $('#ccExp');
  if (ccExp) ccExp.addEventListener('input', function () {
    var v = this.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
    this.value = v;
    $('#cpExp').textContent = v || 'MM/YY';
  });
  var ccName = $('#ccName');
  if (ccName) ccName.addEventListener('input', function () {
    $('#cpName').textContent = this.value.toUpperCase() || 'YOUR NAME';
  });

  // go to checkout from drawer
  var goCo = $('#goCheckout');
  if (goCo) goCo.addEventListener('click', function () { closeCart(); });

  /* ---------- init ---------- */
  updateCount();
  renderCart();
  renderSummary();
  route();
  revealInit();

  // IE detection
  if (window.navigator.userAgent.indexOf('MSIE ') > -1 || !!document.documentMode) {
    document.documentElement.className += ' is-ie';
  }
})();

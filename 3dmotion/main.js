(function () {
  'use strict';

  var state = {
    current: 0,
    target: 0,
    velocity: 0,
    focused: false,
    focusProgress: 0
  };

  var ACCENTS = ['#D7FF49', '#FF5F3D', '#84D7FF'];

  var CARDS = [
    { id: 'ARC-001', title: 'NEXUS',    subtitle: 'Quantum Relay',    desc: 'Entangled signal node bridging parallel data streams.', img: 1011, cls: 'OMEGA-7',  ver: 'v2.4' },
    { id: 'ARC-002', title: 'CIPHER',   subtitle: 'Encryption Core',  desc: 'Zero-knowledge proof matrix with rotating key layers.', img: 1015, cls: 'SIGMA-3',  ver: 'v1.8' },
    { id: 'ARC-003', title: 'PHANTOM',  subtitle: 'Ghost Protocol',   desc: 'Stealth execution unit operating off-chain.', img: 1016, cls: 'DELTA-9',  ver: 'v3.1' },
    { id: 'ARC-004', title: 'VERTEX',   subtitle: 'Spatial Anchor',   desc: 'Geodesic coordinate lock for persistent world state.', img: 1018, cls: 'ALPHA-2',  ver: 'v4.0' },
    { id: 'ARC-005', title: 'ECHO',     subtitle: 'Signal Trace',     desc: 'Recursive ping module mapping latent network paths.', img: 1020, cls: 'BETA-5',   ver: 'v1.2' },
    { id: 'ARC-006', title: 'FLUX',     subtitle: 'Energy Conduit',   desc: 'High-throughput power relay with thermal damping.', img: 1022, cls: 'GAMMA-1',  ver: 'v2.9' },
    { id: 'ARC-007', title: 'VOID',     subtitle: 'Null Chamber',     desc: 'Isolated vacuum state for quantum decoherence tests.', img: 1024, cls: 'OMEGA-12', ver: 'v0.7' },
    { id: 'ARC-008', title: 'PRISM',    subtitle: 'Refraction Array', desc: 'Spectral splitter decomposing raw input into bands.', img: 1025, cls: 'THETA-4',  ver: 'v2.1' },
    { id: 'ARC-009', title: 'HELIX',    subtitle: 'Bio-Sequence',     desc: 'Self-replicating strand with mutation checkpoints.', img: 1029, cls: 'ZETA-8',   ver: 'v5.3' },
    { id: 'ARC-010', title: 'RUNE',     subtitle: 'Ancient Cipher',   desc: 'Decoded glyph block from pre-network archives.', img: 1035, cls: 'KAPPA-6',  ver: 'v1.0' },
    { id: 'ARC-011', title: 'SURGE',    subtitle: 'Power Spike',      desc: 'Transient overload recorder with fail-safe clamps.', img: 1036, cls: 'LAMBDA-1', ver: 'v3.7' },
    { id: 'ARC-012', title: 'DRIFT',    subtitle: 'Temporal Shift',   desc: 'Clock-skew logger across asynchronous domains.', img: 1039, cls: 'MU-11',    ver: 'v2.2' },
    { id: 'ARC-013', title: 'SHARD',    subtitle: 'Fragment Unit',    desc: 'Recovery shard reassembling partial state snapshots.', img: 1043, cls: 'NU-3',     ver: 'v1.5' }
  ];

  var N = CARDS.length;
  var VISIBLE_RANGE = 7;
  var COPIES = 3;
  var POOL_SIZE = N * COPIES;

  var carousel = document.getElementById('carousel');
  var readoutIndex = document.getElementById('readoutIndex');
  var readoutTitle = document.getElementById('readoutTitle');
  var readoutSub = document.getElementById('readoutSub');
  var noiseOverlay = document.getElementById('noiseOverlay');
  var focusBackdrop = document.getElementById('focusBackdrop');
  var siteHeader = document.querySelector('.site-header');
  var readoutEl = document.querySelector('.readout');

  function init() {
    var i;
    for (i = 0; i < POOL_SIZE; i++) {
      var el = document.createElement('div');
      el.className = 'card';
      el.style.display = 'none';
      carousel.appendChild(el);
    }

    generateNoise();
    render();
    requestAnimationFrame(tick);
  }

  function generateNoise() {
    var c = document.createElement('canvas');
    var s = 150;
    c.width = s;
    c.height = s;
    var ctx = c.getContext('2d');
    var img = ctx.createImageData(s, s);
    var d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      var v = Math.random() * 255 | 0;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    noiseOverlay.style.backgroundImage = 'url(' + c.toDataURL() + ')';
    noiseOverlay.style.backgroundRepeat = 'repeat';
  }

  document.addEventListener('wheel', function (e) {
    e.preventDefault();
    if (state.focused) return;
    state.target += e.deltaY * 0.004;
  }, { passive: false });

  var touchStartX = 0;
  var lastTouchX = 0;

  document.addEventListener('touchstart', function (e) {
    if (state.focused) return;
    touchStartX = e.touches[0].clientX;
    lastTouchX = touchStartX;
    state.velocity = 0;
  }, { passive: true });

  document.addEventListener('touchmove', function (e) {
    e.preventDefault();
    if (state.focused) return;
    var x = e.touches[0].clientX;
    var delta = lastTouchX - x;
    state.target += delta * 0.008;
    state.velocity = delta * 0.008;
    lastTouchX = x;
  }, { passive: false });

  document.addEventListener('touchend', function () {
    if (state.focused) return;
    state.target += state.velocity * 8;
    state.velocity = 0;
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      toggleFocus();
      return;
    }
    if (e.key === 'Escape' && state.focused) {
      e.preventDefault();
      toggleFocus();
      return;
    }
    if (state.focused) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      state.target += 1;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      state.target -= 1;
    }
  });

  function toggleFocus() {
    state.focused = !state.focused;
    if (state.focused) {
      focusBackdrop.classList.add('is-active');
      siteHeader.classList.add('is-hidden');
      readoutEl.classList.add('is-hidden');
    } else {
      focusBackdrop.classList.remove('is-active');
      siteHeader.classList.remove('is-hidden');
      readoutEl.classList.remove('is-hidden');
    }
  }

  carousel.addEventListener('click', function (e) {
    var card = e.target.closest('.card');
    if (!card) return;
    var cardIdx = parseInt(card.dataset.cid, 10);
    var currentIdx = ((Math.round(state.current) % N) + N) % N;
    if (cardIdx === currentIdx) {
      toggleFocus();
    }
  });

  focusBackdrop.addEventListener('click', function () {
    if (state.focused) toggleFocus();
  });

  function tick() {
    var diff = state.target - state.current;
    state.current += diff * 0.08;

    if (Math.abs(diff) < 0.0005) {
      state.current = state.target;
    }

    var focusTarget = state.focused ? 1 : 0;
    var focusDiff = focusTarget - state.focusProgress;
    state.focusProgress += focusDiff * 0.1;
    if (Math.abs(focusDiff) < 0.001) {
      state.focusProgress = focusTarget;
    }

    render();
    requestAnimationFrame(tick);
  }

  function getCardWidth() {
    var w = window.innerWidth;
    if (w <= 480) return 160;
    if (w <= 768) return 200;
    if (w <= 1024) return 240;
    return 280;
  }

  function render() {
    var cur = state.current;
    var base = Math.floor(cur);
    var frac = cur - base;
    var cards = carousel.children;
    var spacing = getCardWidth() * 0.72;
    var fp = state.focusProgress;
    var i, offset, poolIdx, cardIdx;
    var pos, distance, t;
    var x, z, scale, opacity, bright, sat, zIdx;
    var el, d, accent;
    var isCenter, focusScale, focusZ, focusOpacity;

    for (i = 0; i < POOL_SIZE; i++) {
      cards[i].style.display = 'none';
    }

    for (offset = -VISIBLE_RANGE - 1; offset <= VISIBLE_RANGE + 1; offset++) {
      pos = offset - frac;
      distance = Math.abs(pos);

      if (distance > VISIBLE_RANGE + 1) continue;

      poolIdx = ((base + offset) % POOL_SIZE + POOL_SIZE) % POOL_SIZE;
      cardIdx = ((base + offset) % N + N) % N;
      d = CARDS[cardIdx];
      accent = ACCENTS[cardIdx % 3];

      t = Math.min(distance / VISIBLE_RANGE, 1);

      x = pos * spacing;
      z = -distance * 90;
      scale = 1 - t * 0.42;
      opacity = 1 - t * t * 0.75;
      bright = 1 - t * 0.4;
      sat = 1 - t * 0.5;
      zIdx = Math.max(0, ((VISIBLE_RANGE + 1 - distance) * 10) | 0);

      isCenter = distance < 0.5;

      if (fp > 0.001) {
        if (isCenter) {
          focusScale = 1.75;
          focusZ = 200;
          focusOpacity = 1;
          scale = scale + (focusScale - scale) * fp;
          z = z + (focusZ - z) * fp;
          opacity = opacity + (focusOpacity - opacity) * fp;
          bright = bright + (1 - bright) * fp;
          sat = sat + (1 - sat) * fp;
          zIdx = 1000;
        } else {
          opacity = opacity * (1 - fp * 0.9);
          bright = bright * (1 - fp * 0.3);
        }
      }

      el = cards[poolIdx];

      if (el.dataset.cid !== '' + cardIdx) {
        el.dataset.cid = '' + cardIdx;
        el.style.setProperty('--card-accent', accent);
        el.innerHTML =
          '<div class="card-image-wrap">' +
            '<img class="card-image" src="https://picsum.photos/id/' + d.img + '/560/480" alt="' + d.title + '" loading="lazy">' +
            '<div class="card-image-overlay"></div>' +
            '<div class="card-badge">' + d.cls + '</div>' +
            '<div class="card-ver">' + d.ver + '</div>' +
          '</div>' +
          '<div class="card-info">' +
            '<div class="card-title">' + d.title + '</div>' +
            '<div class="card-subtitle">' + d.subtitle + '</div>' +
            '<div class="card-desc">' + d.desc + '</div>' +
            '<div class="card-bottom">' +
              '<span class="card-bottom-label">ID</span>' +
              '<span class="card-bottom-val">' + d.id + '</span>' +
            '</div>' +
          '</div>';
      }

      el.style.display = '';
      el.style.transform = 'translate3d(' + x + 'px, 0px, ' + z + 'px) scale(' + scale + ')';
      el.style.opacity = opacity;
      el.style.filter = 'brightness(' + bright + ') saturate(' + sat + ')';
      el.style.zIndex = zIdx;

      if (isCenter && fp > 0.5) {
        el.classList.add('is-focused');
      } else {
        el.classList.remove('is-focused');
      }
    }

    updateReadout(cur);
  }

  function updateReadout(cur) {
    var idx = ((Math.round(cur) % N) + N) % N;
    var card = CARDS[idx];
    var num = idx + 1;

    readoutIndex.textContent = (num < 10 ? '0' : '') + num;
    readoutTitle.textContent = card.title;
    readoutSub.textContent = card.subtitle;
  }

  init();
})();

/* 吞星者 · 行星页背景模式桥接
 * 用法：行星页 URL 加 ?mode=game
 * 作用：隐藏页面自身的全部 UI，只保留 3D 画布，作为游戏背景层。
 * 通信：
 *   iframe.contentWindow.postMessage({cmd:'reveal'}, '*')  显示知识卡片等全部 UI
 *   iframe.contentWindow.postMessage({cmd:'hide'}, '*')    重新隐藏，回到背景模式
 *   iframe.contentWindow.postMessage({cmd:'pause'}, '*')   (可选) 暂停自转
 */
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.get('mode');

  /* 首页背景模式：保留 3D 画面，只把说明文字收起来 */
  if (mode === 'hub') {
    var hideText = function () {
      var ids = ['sy-intro', 'hint', 'sy-nav', 'brand'];
      for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (el) el.style.display = 'none';
      }
    };
    hideText();
    setInterval(hideText, 700);

    /* 底部控制条：中文模式翻成中文，英文模式保持页面自带英文 */
    var LANG = params.get('lang') || 'zh';
    var DICT = { 'Pause': '暂停', 'Play': '播放', 'Speed': '速度',
      'Orbits': '轨道', 'Labels': '标签', 'Overview': '总览' };
    var relabel = function () {
      if (LANG !== 'zh' && LANG !== 'zht') return;
      var dock = document.getElementById('dock');
      if (!dock) return;
      var els = dock.querySelectorAll('button, span, label, b, i, div');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.children.length) continue;
        var t = (el.textContent || '').trim();
        if (DICT[t]) el.textContent = DICT[t];
      }
    };
    relabel();
    setInterval(relabel, 700);

    /* 默认把速度放到最慢（0.05×），星系慢慢转，方便点星球 */
    var rng = document.getElementById('rng');
    var userSpd = false;
    if (rng) rng.addEventListener('pointerdown', function () { userSpd = true; }, true);
    var setSlow = function () {
      if (userSpd || !rng) return;
      rng.value = '0';
      rng.dispatchEvent(new Event('input'));
    };
    setTimeout(setSlow, 700); setTimeout(setSlow, 1800); setTimeout(setSlow, 3600);

    /* 速度压好之后再放底栏出来，否则会先闪一下 1.0× */
    var bootOff = function () {
      try { document.documentElement.classList.remove('txz-boot'); } catch (e) {}
    };
    setTimeout(bootOff, 900);
    setTimeout(bootOff, 2200);
    setTimeout(bootOff, 4000);

    /* 父页面告诉我们进度：还没通关过任何一关时，月球标牌亮着 */
    window.addEventListener('message', function (e) {
      var d = e.data || {};
      if (d.cmd === 'hubstate') window.__moonTagOn = (d.unlocked === 0);
    });
    setTimeout(function () { try { parent.postMessage({ cmd: 'hub-ready' }, '*'); } catch (e) {} }, 1200);
    setTimeout(function () { try { parent.postMessage({ cmd: 'hub-ready' }, '*'); } catch (e) {} }, 2800);

    /* 点行星 / 点顶部导航 → 交给父页面直接进关 */
    window.__txzPick = function (n) {
      if (!n) return false;
      try { parent.postMessage({ cmd: 'pick', name: n }, '*'); } catch (e) {}
      return true;
    };
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var a = t.closest('.sy-chip');
      if (!a) return;
      var nm = a.getAttribute('data-name');
      if (!nm) {
        var href = a.getAttribute('href') || '';
        var FILE_NAME = { 'sun':'太阳','mercury':'水星','venus':'金星','earth':'地球','moon':'月球',
          'mars':'火星','asteroid-belt':'小行星带','jupiter':'木星','saturn':'土星',
          'uranus':'天王星','neptune':'海王星','pluto':'冥王星','solar-system':'太阳系' };
        var slug = href.split('/').pop().split('?')[0].replace('.html', '');
        nm = FILE_NAME[slug] || slug;
      }
      e.preventDefault();
      e.stopPropagation();
      window.__txzPick(nm);
    }, true);

    try { parent.postMessage({ cmd: 'planet-ready', title: document.title }, '*'); } catch (e) {}
    return;
  }

  if (mode !== 'game') return;

  var revealed = false;
  var hidden = new Map(); // el -> 原始 display
  var timer = null;

  // 背景模式统一深色底：万一本页 3D 没能起来，也不会闪成一整片白
  try {
    document.documentElement.style.background = '#04050b';
    document.body.style.background = '#04050b';
    var fill = document.createElement('div');
    fill.setAttribute('data-bg-fill', '1');
    fill.style.cssText = 'position:fixed;inset:0;background:#04050b;z-index:0;pointer-events:none';
    if (document.body) document.body.insertBefore(fill, document.body.firstChild);
    else document.addEventListener('DOMContentLoaded', function () {
      document.body.insertBefore(fill, document.body.firstChild);
    });
    // 画布压到底色之上，保证 3D 起来时不被遮住
    var raise = function () {
      var c = document.querySelector('canvas');
      if (c) { c.style.position = 'relative'; c.style.zIndex = '1'; }
    };
    var rt = setInterval(raise, 300);
    setTimeout(function () { clearInterval(rt); }, 20000);
  } catch (e) {}

  function hideUI() {
    if (revealed) return;
    var cv = document.querySelector('canvas');
    if (!cv) return;
    var el = cv;
    var guard = 0;
    while (el && el.parentElement && el.parentElement !== document.documentElement && guard++ < 12) {
      var p = el.parentElement;
      var kids = p.children;
      for (var i = 0; i < kids.length; i++) {
        var c = kids[i];
        if (c === el) continue;
        var tag = c.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE' || tag === 'META') continue;
        if (c.hasAttribute && c.hasAttribute('data-bg-fill')) continue;
        if (!hidden.has(c)) hidden.set(c, c.style.display);
        c.style.display = 'none';
      }
      if (el.style.display === 'none') el.style.display = '';
      el = p;
    }
  }

  function revealUI() {
    revealed = true;
    hidden.forEach(function (v, el) { el.style.display = v || ''; });
    hidden.clear();
  }

  hideUI();
  timer = setInterval(function () {
    if (revealed) { clearInterval(timer); timer = null; return; }
    hideUI();
  }, 250);

  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.cmd === 'reveal') revealUI();
    else if (d.cmd === 'hide') { revealed = false; hideUI(); }
  });

  // 通知父窗口背景已就绪（可选）
  try { parent.postMessage({ cmd: 'planet-ready', title: document.title }, '*'); } catch (err) {}

  // 3D 是否真的跑起来了：起来/丢了都报一声，父窗口据此决定要不要提示
  (function watch3D() {
    var ticks = 0;
    var iv = setInterval(function () {
      var cv = document.querySelector('canvas');
      if (!cv) { if (++ticks > 40) { clearInterval(iv); say('planet-3d-missing'); } return; }
      var gl = cv.getContext('webgl2') || cv.getContext('webgl');
      if (!gl) { clearInterval(iv); say('planet-3d-missing'); return; }
      if (gl.isContextLost()) { say('planet-3d-lost'); }
      else { say('planet-3d-ok', cv.width + 'x' + cv.height); }
      if (++ticks > 12) clearInterval(iv);
    }, 600);
    function say(cmd, info) { try { parent.postMessage({ cmd: cmd, info: info }, '*'); } catch (e) {} }
  })();
})();
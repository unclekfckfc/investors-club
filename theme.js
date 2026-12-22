// 主题切换（深/浅）：默认跟随系统 prefers-color-scheme，可手动切换并记住（localStorage: ioc-theme）
(function () {
  var KEY = 'ioc-theme';
  function pref() {
    try { var s = localStorage.getItem(KEY); if (s === 'light' || s === 'dark') return s; } catch (e) {}
    try { if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'; } catch (e) {}
    return 'dark';
  }
  function apply(t) {
    t = t === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'light' ? '#f7f2e7' : (m.getAttribute('data-orig') || '#141009'));
    var b = document.getElementById('themeToggle');
    if (b) { b.textContent = t === 'light' ? '🌙' : '☀️'; b.title = t === 'light' ? '切到深色' : '切到浅色'; }
  }
  function toggle() {
    var t = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(KEY, t); } catch (e) {}
    apply(t);
  }
  window.__iocToggleTheme = toggle;

  // 浅色主题变量 + 关键覆盖（各页面 var 名不同，这里一并给）
  var CSS = [
    'html[data-theme="light"]{',
    '  --bg:#f7f2e7; --bg2:#efe7d6;',
    '  --panel:#fffdf8; --panel2:#f7f1e3; --panel3:#ede4ce;',
    '  --card:#fffdf8; --line:#d8cbb0;',
    '  --cream:#2b2418; --text:#2b2418; --muted:#6f6452;',
    '  --gold:#9a6f12; --brass:#8a682c; --brass2:#9b7a3c; --brass3:#5d4213;',
    '  --wood:#b08a5f; --wood2:#8f7245; --wood3:#dccdb0;',
    '  --up:#2f7d52; --dn:#b3452e; --green:#2f7d52; --red:#b3452e; --blue:#3b6fa0;',
    '  --ink:#241d15; --ink2:#3a3020;',
    '  --shadow:0 10px 26px rgba(90,70,40,.16);',
    '  color-scheme: light;',
    '}',
    'html[data-theme="light"] body::before{opacity:.35}',
    'html[data-theme="light"] #topbar{background:linear-gradient(180deg,#f6efdd,#ece3cb)}',
    'html[data-theme="light"] #tickerbar{background:#efe6d0;border-bottom-color:#cdbb9a}',
    'html[data-theme="light"] #tagline-strip{background:rgba(138,104,44,.10)!important;color:#5b4a2a!important;border-bottom-color:rgba(138,104,44,.30)!important}',
    'html[data-theme="light"] #fiction-bar{background:#f4e2d8;color:#8a3a2a;border-bottom-color:#d8bfae}',
    'html[data-theme="light"] #health-bar{background:#e2efd9!important;color:#256b3e!important}',
    'html[data-theme="light"] div[style*="#3a1212"]{background:#f4e2d8!important;color:#8a3a2a!important}',
    'html[data-theme="light"] .chip.warn{border-color:#a07a1c;color:#7a5a12}',
    'html[data-theme="light"] .chip.bad{border-color:#a33b30;color:#8f2a20}',
    'html[data-theme="light"] .titem, html[data-theme="light"] #threadDetail{border-color:#d8cbb0}',
    'html[data-theme="light"] .post{border-bottom-color:#e2d6bf}',
    'html[data-theme="light"] .pnote{border-color:#d8cbb0}',
    'html[data-theme="light"] #guideBar{background:#f7f1e2;border-bottom-color:#d8cbb0}',
    'html[data-theme="light"] #guideBar .gstep{background:#fffdf8;border-color:#d8cbb0;color:#5d4213}',
    'html[data-theme="light"] #guideBar .gstep:hover{background:#f2e8d0;border-color:#8a682c}',
    'html[data-theme="light"] #guideBar .gchip{background:#fffdf8;border-color:#d8cbb0;color:#4a3e2c}',
    'html[data-theme="light"] #guideBar .glabel{color:#6f6452}',
    'html[data-theme="light"] .tk .up{color:#2f7d52}',
    'html[data-theme="light"] .tk .dn{color:#b3452e}',
    'html[data-theme="light"] .post .pt, html[data-theme="light"] .post.mine .pt{color:#2f2719}',
    'html[data-theme="light"] .pnote li{color:#4a3e2c}',
    'html[data-theme="light"] .chip.due{color:#a33b2e}',
    'html[data-theme="light"] .chip.hit{color:#2f7d52}',
    'html[data-theme="light"] .chip.miss{color:#b3452e}',
    'html[data-theme="light"] .chg.up{color:#2f7d52}',
    'html[data-theme="light"] .chg.dn{color:#b3452e}',
    'html[data-theme="light"] .livechip{color:#2f7d52}',
    'html[data-theme="light"] .realbadge{color:#2f7d52;border-color:#7aa88b}',
    'html[data-theme="light"] .rm-state.ok, html[data-theme="light"] .rm-node.on{color:#256b3e;border-color:#8ab79b}',
    'html[data-theme="light"] .rm-now{color:#fff}',
    'html[data-theme="light"] .risk{color:#a33b2e}',
    'html[data-theme="light"] .warn{color:#7a5a12;border-color:#a07a1c}',
    'html[data-theme="light"] .bad{color:#8f2a20;border-color:#a33b30}',
    '#themeToggle{position:fixed;right:14px;bottom:14px;z-index:3000;width:40px;height:40px;border-radius:50%;',
    '  border:1px solid var(--brass2,#a88a4f);background:var(--panel2,#2a2117);color:var(--brass3,#e8d5a8);',
    '  font-size:18px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35);opacity:.85}',
    '#themeToggle:hover{opacity:1}'
  ].join('\n');

  function boot() {
    if (!document.getElementById('ioc-theme-light')) {
      var st = document.createElement('style');
      st.id = 'ioc-theme-light';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (!document.getElementById('themeToggle')) {
      var b = document.createElement('button');
      b.id = 'themeToggle';
      b.type = 'button';
      b.setAttribute('aria-label', '切换深/浅色主题');
      b.addEventListener('click', toggle);
      document.body.appendChild(b);
    }
    apply(pref());
  }

  apply(pref());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

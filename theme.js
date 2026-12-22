// 主题切换：默认跟随系统 prefers-color-scheme；可手动循环切换并记住（localStorage: ioc-theme）
// 主题：dark（木/黄铜深色，默认）/ light（纸感浅色）/ terminal（终端绿）/ blueprint（蓝图）
(function () {
  var KEY = 'ioc-theme';
  var THEMES = ['dark', 'light', 'terminal', 'blueprint'];
  var ICON = { dark: '🌙', light: '☀️', terminal: '💻', blueprint: '📐' };
  var NAME = { dark: '深色', light: '浅色', terminal: '终端', blueprint: '蓝图' };
  var META = { dark: '#141009', light: '#f7f2e7', terminal: '#050d08', blueprint: '#0b2545' };

  function pref() {
    try { var s = localStorage.getItem(KEY); if (THEMES.indexOf(s) >= 0) return s; } catch (e) {}
    try { if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'; } catch (e) {}
    return 'dark';
  }
  function nextOf(t) { var i = THEMES.indexOf(t); return THEMES[(i < 0 ? 0 : i + 1) % THEMES.length]; }
  function apply(t) {
    if (THEMES.indexOf(t) < 0) t = 'dark';
    document.documentElement.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', META[t] || '#141009');
    var b = document.getElementById('themeToggle');
    if (b) {
      b.textContent = ICON[t];
      b.title = '主题：' + NAME[t] + '（点击切到' + NAME[nextOf(t)] + '）';
      b.setAttribute('aria-label', '当前主题：' + NAME[t] + '，点击切换');
    }
  }
  function toggle() {
    var cur = document.documentElement.getAttribute('data-theme') || 'dark';
    var t = nextOf(cur);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    apply(t);
  }
  window.__iocToggleTheme = toggle;
  window.__iocSetTheme = function (t) { try { localStorage.setItem(KEY, t); } catch (e) {} apply(t); };

  // 各主题变量 + 关键硬编码覆盖（各页面 var 名不同，一并给）
  var CSS = [
    // ---------- 浅色（纸感） ----------
    'html[data-theme="light"]{',
    '  --bg:#f7f2e7; --bg2:#efe7d6;',
    '  --panel:#fffdf8; --panel2:#f7f1e3; --panel3:#ede4ce;',
    '  --card:#fffdf8; --line:#d8cbb0;',
    '  --cream:#2b2418; --cream-dim:#4a3e2c; --text:#2b2418; --muted:#5d5242;',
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

    // ---------- 终端（黑底绿字） ----------
    'html[data-theme="terminal"]{',
    '  --bg:#050d08; --bg2:#08120b;',
    '  --panel:#0a1a0f; --panel2:#0f2415; --panel3:#14301c;',
    '  --card:#0a1a0f; --line:#1d4a2c;',
    '  --cream:#8ef0a6; --cream-dim:#6fd68c; --text:#8ef0a6; --muted:#4f8a63;',
    '  --gold:#7dff9b; --brass:#3fd06a; --brass2:#2f9e51; --brass3:#9dffb8;',
    '  --wood:#1c3d2a; --wood2:#16301f; --wood3:#1d4a2c;',
    '  --up:#5eff9a; --dn:#ff7b7b; --green:#5eff9a; --red:#ff7b7b; --blue:#5ad1ff;',
    '  --ink:#04140a; --ink2:#08210f;',
    '  --shadow:0 10px 26px rgba(0,0,0,.6);',
    '}',
    'html[data-theme="terminal"] body::before{opacity:.2}',
    'html[data-theme="terminal"] #topbar{background:linear-gradient(180deg,#0b1a10,#071009)}',
    'html[data-theme="terminal"] #tickerbar{background:#050d08;border-bottom-color:#1d4a2c}',
    'html[data-theme="terminal"] #tagline-strip{background:rgba(60,220,120,.08)!important;color:#7de89a!important;border-bottom-color:rgba(60,220,120,.25)!important}',
    'html[data-theme="terminal"] #fiction-bar{background:#1a0b0b;color:#ff9d9d;border-bottom-color:#3a1c1c}',
    'html[data-theme="terminal"] #health-bar{background:#06210f!important;color:#7dff9b!important}',
    'html[data-theme="terminal"] div[style*="#3a1212"]{background:#1a0b0b!important;color:#ff9d9d!important}',
    'html[data-theme="terminal"] #guideBar{background:#08130b;border-bottom-color:#1d4a2c}',
    'html[data-theme="terminal"] #guideBar .gstep{background:#0c1e12;border-color:#1d4a2c;color:#8ef0a6}',
    'html[data-theme="terminal"] #guideBar .gstep:hover{background:#10281a;border-color:#3fd06a}',
    'html[data-theme="terminal"] #guideBar .gchip{background:#0c1e12;border-color:#1d4a2c;color:#8ef0a6}',
    'html[data-theme="terminal"] #guideBar .glabel{color:#4f8a63}',
    'html[data-theme="terminal"] .titem, html[data-theme="terminal"] #threadDetail{border-color:#1d4a2c}',
    'html[data-theme="terminal"] .post{border-bottom-color:#143020}',
    'html[data-theme="terminal"] .pnote{border-color:#1d4a2c}',
    'html[data-theme="terminal"] .post .pt, html[data-theme="terminal"] .post.mine .pt{color:#8ef0a6}',
    'html[data-theme="terminal"] .pnote li{color:#79c48d}',
    'html[data-theme="terminal"] .tk .up{color:#5eff9a}',
    'html[data-theme="terminal"] .tk .dn{color:#ff7b7b}',
    'html[data-theme="terminal"] .chip.warn{border-color:#7a5a1e;color:#e8c97a}',
    'html[data-theme="terminal"] .chip.bad{border-color:#7a2b23;color:#ff9d9d}',
    'html[data-theme="terminal"] .chip.due{color:#ff9d9d}',
    'html[data-theme="terminal"] .chip.hit{color:#5eff9a}',
    'html[data-theme="terminal"] .chip.miss{color:#ff7b7b}',
    'html[data-theme="terminal"] .chg.up{color:#5eff9a}',
    'html[data-theme="terminal"] .chg.dn{color:#ff7b7b}',
    'html[data-theme="terminal"] .livechip{color:#5eff9a}',
    'html[data-theme="terminal"] .realbadge{color:#5eff9a;border-color:#2f9e51}',
    'html[data-theme="terminal"] .rm-state.ok, html[data-theme="terminal"] .rm-node.on{color:#5eff9a;border-color:#2f9e51}',
    'html[data-theme="terminal"] .risk{color:#ff9d9d}',
    'html[data-theme="terminal"] .warn{color:#e8c97a;border-color:#7a5a1e}',
    'html[data-theme="terminal"] .bad{color:#ff9d9d;border-color:#7a2b23}',

    // ---------- 蓝图（深蓝底 + 浅蓝线） ----------
    'html[data-theme="blueprint"]{',
    '  --bg:#0b2545; --bg2:#0f3057;',
    '  --panel:#123a63; --panel2:#164470; --panel3:#1b4f80;',
    '  --card:#123a63; --line:#3a6da3;',
    '  --cream:#e8f2ff; --cream-dim:#c4dbef; --text:#e8f2ff; --muted:#9dbbd8;',
    '  --gold:#ffd479; --brass:#9fc7ea; --brass2:#6f9cc4; --brass3:#d7e9fb;',
    '  --wood:#1b4f80; --wood2:#164470; --wood3:#3a6da3;',
    '  --up:#7ff0a8; --dn:#ff9d9d; --green:#7ff0a8; --red:#ff9d9d; --blue:#9fc7ea;',
    '  --ink:#0b2545; --ink2:#123a63;',
    '  --shadow:0 10px 26px rgba(0,0,0,.4);',
    '}',
    'html[data-theme="blueprint"] body::before{opacity:.25}',
    'html[data-theme="blueprint"] #topbar{background:linear-gradient(180deg,#123a63,#0b2545)}',
    'html[data-theme="blueprint"] #tickerbar{background:#0a1f3a;border-bottom-color:#3a6da3}',
    'html[data-theme="blueprint"] #tagline-strip{background:rgba(159,199,234,.12)!important;color:#cfe3f7!important;border-bottom-color:rgba(159,199,234,.3)!important}',
    'html[data-theme="blueprint"] #fiction-bar{background:#0d2a4a;color:#9fc7ea;border-bottom-color:#3a6da3}',
    'html[data-theme="blueprint"] #health-bar{background:#0d3a2c!important;color:#9ff0c0!important}',
    'html[data-theme="blueprint"] div[style*="#3a1212"]{background:#0d2a4a!important;color:#9fc7ea!important}',
    'html[data-theme="blueprint"] #guideBar{background:#0d2a4a;border-bottom-color:#3a6da3}',
    'html[data-theme="blueprint"] #guideBar .gstep{background:#123a63;border-color:#3a6da3;color:#d7e9fb}',
    'html[data-theme="blueprint"] #guideBar .gchip{background:#123a63;border-color:#3a6da3;color:#cfe3f7}',
    'html[data-theme="blueprint"] #guideBar .glabel{color:#9dbbd8}',
    'html[data-theme="blueprint"] .titem, html[data-theme="blueprint"] #threadDetail{border-color:#3a6da3}',
    'html[data-theme="blueprint"] .post{border-bottom-color:#2a5480}',
    'html[data-theme="blueprint"] .pnote{border-color:#3a6da3}',
    'html[data-theme="blueprint"] .post .pt, html[data-theme="blueprint"] .post.mine .pt{color:#e8f2ff}',
    'html[data-theme="blueprint"] .pnote li{color:#cfe3f7}',
    'html[data-theme="blueprint"] .tk .up{color:#7ff0a8}',
    'html[data-theme="blueprint"] .tk .dn{color:#ff9d9d}',
    'html[data-theme="blueprint"] .chip.due{color:#ffb3a7}',
    'html[data-theme="blueprint"] .chip.hit{color:#7ff0a8}',
    'html[data-theme="blueprint"] .chip.miss{color:#ff9d9d}',
    'html[data-theme="blueprint"] .chg.up{color:#7ff0a8}',
    'html[data-theme="blueprint"] .chg.dn{color:#ff9d9d}',
    'html[data-theme="blueprint"] .livechip{color:#7ff0a8}',
    'html[data-theme="blueprint"] .realbadge{color:#7ff0a8;border-color:#2f7a52}',
    'html[data-theme="blueprint"] .rm-state.ok, html[data-theme="blueprint"] .rm-node.on{color:#7ff0a8;border-color:#2f7a52}',
    'html[data-theme="blueprint"] .risk{color:#ffb3a7}',
    'html[data-theme="blueprint"] .warn{color:#ffd479;border-color:#8a6a1e}',
    'html[data-theme="blueprint"] .bad{color:#ffb3a7;border-color:#7a2b23}',

    // ---------- ledger / archive / cooperation 页（硬编码深色覆盖） ----------
    'html[data-theme="light"] body{background:radial-gradient(1100px 520px at 50% -12%,#ffffff,#f7f2e7 62%)}',
    'html[data-theme="light"] h2{color:#2b2418}',
    'html[data-theme="light"] .dl a{background:linear-gradient(180deg,#fffdf8,#f1ead9);border-color:#d8cbb0;color:#2b2418}',
    'html[data-theme="light"] td.c{color:#2b2418}',
    'html[data-theme="light"] pre{background:#f1ead9;color:#3a3020;border-color:#d8cbb0}',
    'html[data-theme="light"] .note{background:#f1ead9}',
    'html[data-theme="light"] .cta{background:linear-gradient(180deg,#fffdf8,#f1ead9);color:#2b2418}',
    'html[data-theme="light"] .card p{color:#4a3e2c}',
    'html[data-theme="light"] .say{color:#4a3e2c}',
    'html[data-theme="light"] footer{color:#6f6452}',
    'html[data-theme="terminal"] body{background:radial-gradient(1100px 520px at 50% -12%,#0b1a10,#050d08 62%)}',
    'html[data-theme="terminal"] h2{color:#8ef0a6}',
    'html[data-theme="terminal"] .dl a{background:linear-gradient(180deg,#0f2415,#0a1a0f);border-color:#2f9e51;color:#8ef0a6}',
    'html[data-theme="terminal"] td.c{color:#8ef0a6}',
    'html[data-theme="terminal"] pre{background:#08130b;color:#8ef0a6;border-color:#1d4a2c}',
    'html[data-theme="terminal"] .note{background:#08130b}',
    'html[data-theme="terminal"] .cta{background:linear-gradient(180deg,#0f2415,#0a1a0f);color:#8ef0a6}',
    'html[data-theme="terminal"] .card p{color:#8ef0a6}',
    'html[data-theme="terminal"] .say{color:#8ef0a6}',
    'html[data-theme="terminal"] footer{color:#4f8a63}',
    'html[data-theme="blueprint"] body{background:radial-gradient(1100px 520px at 50% -12%,#123a63,#0b2545 62%)}',
    'html[data-theme="blueprint"] h2{color:#e8f2ff}',
    'html[data-theme="blueprint"] .dl a{background:linear-gradient(180deg,#164470,#123a63);border-color:#3a6da3;color:#e8f2ff}',
    'html[data-theme="blueprint"] td.c{color:#e8f2ff}',
    'html[data-theme="blueprint"] pre{background:#0d2a4a;color:#cfe3f7;border-color:#3a6da3}',
    'html[data-theme="blueprint"] .note{background:#0d2a4a}',
    'html[data-theme="blueprint"] .cta{background:linear-gradient(180deg,#164470,#123a63);color:#e8f2ff}',
    'html[data-theme="blueprint"] .card p{color:#cfe3f7}',
    'html[data-theme="blueprint"] .say{color:#cfe3f7}',
    'html[data-theme="blueprint"] footer{color:#9dbbd8}',

    // ---------- 切换按钮 ----------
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
      b.setAttribute('aria-label', '切换主题');
      b.addEventListener('click', toggle);
      document.body.appendChild(b);
    }
    apply(pref());
  }

  apply(pref());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

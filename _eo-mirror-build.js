// EdgeOne Pages 构建脚本：把页面里写死的 github.io 链接改为相对路径，og:image 指到 dashidui.cn。
// 由 EdgeOne 构建命令 `node _eo-mirror-build.js` 调用；不影响 GitHub Pages 主站文件。
const fs = require('fs');
const BASE = 'https://dashidui.cn/';
const GH = 'https://unclekfckfc.github.io/investors-club/';
for (const f of fs.readdirSync('.')) {
  if (!/\.html$/.test(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/(<meta[^>]+(?:property="og:image"|name="twitter:image")[^>]+content=")https:\/\/unclekfckfc\.github\.io\/investors-club\//g, '$1' + BASE);
  h = h.split(GH).join('./');
  fs.writeFileSync(f, h);
}
console.log('eo-mirror-build: html relativized');

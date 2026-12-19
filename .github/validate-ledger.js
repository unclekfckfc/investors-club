// 数据集校验：GitHub Actions 上跑，零依赖。
// 校验 ledger.json / ledger-qc.json / ledger-by-author.json / ledger.csv / schema 之间的一致性。
const fs = require('fs');
let fail = 0;
const bad = m => { console.error('✗ ' + m); fail++ };

const L = JSON.parse(fs.readFileSync('ledger.json', 'utf8'));
if (!Array.isArray(L.entries) || !L.entries.length) bad('entries 为空');
if (!L.stats || L.stats.total !== L.entries.length) bad('stats.total 与 entries 不符');
const ids = new Set();
L.entries.forEach(e => {
  if (ids.has(e.id)) bad('重复 id ' + e.id);
  ids.add(e.id);
  if (['hit', 'miss', 'pending', 'due'].indexOf(e.status) < 0) bad('非法状态 ' + e.id);
  if ((e.status === 'hit' || e.status === 'miss') && !e.verdict) bad('已结算缺 verdict ' + e.id);
});

const Q = JSON.parse(fs.readFileSync('ledger-qc.json', 'utf8'));
if (!Q.passed || Q.failed) bad('ledger-qc 未通过：' + Q.failed + ' 处');
(Q.warnings || []).forEach(w => { const id = String(w).split('（')[0]; if (!ids.has(id)) bad('qc warnings 引用未知 id: ' + w) });

const A = JSON.parse(fs.readFileSync('ledger-by-author.json', 'utf8'));
const sum = (A.authors || []).reduce((n, a) => n + a.total, 0);
if (sum !== L.entries.length) bad('by-author 汇总 ' + sum + ' ≠ 台账 ' + L.entries.length);

const csvLines = fs.readFileSync('ledger.csv', 'utf8').trim().split('\n').length;
if (csvLines !== L.entries.length + 1) bad('csv 行数 ' + csvLines + ' ≠ ' + (L.entries.length + 1));

const S = JSON.parse(fs.readFileSync('ledger.schema.json', 'utf8'));
if (!S.$schema) bad('schema 缺 $schema');

if (fail) { console.error('✗✗ 数据集校验失败 ' + fail + ' 项'); process.exit(1) }
console.log('✓ 数据集校验通过：' + L.entries.length + ' 条 · 已结算 ' + L.stats.decided + ' · QC ' + Q.checks.length + ' 项全过 · by-author 覆盖 ' + sum + ' 条');

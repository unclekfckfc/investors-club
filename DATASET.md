# 数据集说明 · 公开判断台账（Datasheet）

> 版本 1.0 · 2026-12-20 · 数据许可 CC BY 4.0 · 在线：<https://unclekfckfc.github.io/investors-club/ledger.html>

## 概要

| 项 | 内容 |
| --- | --- |
| 名称 | 传奇投资大师俱乐部 · 公开判断台账（Open Forecast Ledger） |
| 形态 | 结构化数据集：`ledger.json` / `ledger.csv` / `ledger-by-author.json`，附 `ledger.schema.json` |
| 粒度 | 一条 = 一条带到期日、可判定的投资判断 |
| 更新 | 交易日 08:10（Asia/Shanghai）由构建自动重建 |
| 结算 | 到期次日按公开行情日线自动判定，结果写回台账，不事后改写 |
| 许可 | CC BY 4.0 |

## 动机

研究「专家公开判断」的校准与偏差，通常拿不到三条东西：**原文**（常被转述改写）、**可机器复核的判定口径**、**没有事后改写的结算记录**。
这份台账把三条放在一起：每条判断有原文、到期日、口径（标的 / 算子 / 阈值 / 窗口）、结算结果与依据。

## 构成

每条记录的核心字段（完整字典见 `ledger.json` 的 `fields`）：

1. `id` 条目编号；`author` / `authorName` 作者；`date` 判断发布日；`due` 到期日。
2. `claim` 判断原文（可判定的那一句）。
3. `status`：`hit` 命中 / `miss` 落空 / `pending` 待验证 / `due` 到期未判。
4. `criteria`：`type=rule` 时含 `symbol`（如 usNVDA）、`op`（`<` `<=` `>` `>=`）、`threshold`、`from` / `until`（窗口）、`agg`（min/max/close）；`type=manual` 为人工口径文本；`type=none` 为早期未留口径。
5. `verdict` 结算时的判定说明与数据依据（未结算为 `null`）。
6. 可选：`conf` 作者自评置信度、`valuation` 估值快照、`unverifiable` 不可验证标记。

汇总文件 `ledger-by-author.json`：按作者的 total / decided / hit / miss / hitRate，以及按到期年份的分组。

## 采集与结算过程

1. 每日公开内容（读者版 + 完整版）里出现带到期日的判断时，录入 `book.js`（原文、到期日、判定口径）。
2. 到期次日，`check-verdict.js` 拉取公开行情日线（东方财富 / 腾讯 / 新浪），按 `criteria` 计算并写回 `status` / `verdict`。
3. 2026-12 起，每次写回同时追加 `settlements.jsonl` 台账（内部审计用）。
4. 构建（`make-public.js` → `build-ledger.js`）把 `book.js` 导出成四份数据文件并发布。

## 已知限制

1. **样本小**：截至 2026-12-20 为 24 条、已结算 12 条，命中率 58%（这个数字会随每日结算变，**以 `ledger.json` 的 `stats` 为准**），置信区间很宽，不宜单独用来做结论。
2. **摘录而非逐字**：`claim` 是从公开内容里摘出的「可判定那一句」，可能与原段落的语气有出入。
3. **行情口径**：判定用日线收盘价（或窗口内最高/最低），不同数据源的复权与停牌处理可能带来边界误差。
4. **早期条目无口径**：v0.5 之前（2026-10 下旬）的 2 条只留结论，`criteria.type = none`，已标注 `criteriaMissing`。
5. **选择偏差**：只有「带到期日、可判定」的判断进台账，不含没有到期日的观点。
6. **角色扮演属性**：判断出自虚构角色扮演式评论（以公开投资哲学为蓝本），不是这些真实人物的原话。

## 用途

1. 研究：专家判断的校准、置信度与实际命中率的关系、按赛道/周期的偏差。
2. 产品：提醒、看板、回测对照（读 `ledger.json` 或 `ledger.csv`）。
3. 教学：什么算「可判定的判断」（有标的、有阈值、有窗口、有到期日）。

## 分发与维护

1. 静态直链（GitHub Pages），每次构建重建，带 `generatedAt`；字段结构变更走 `version` 升版。
2. 判定结果只追加、不改写；如发现错误，在 GitHub Issues 提 `[数据纠错]`，附条目 `id` 与依据。
3. 校验：`ledger.schema.json`（JSON Schema draft-07）。
4. 历史版本：仓库 git 历史里每次发布都留着当时的 `ledger.json`（`git log -- ledger.json` 可回到任意一天的提交）；每日总量时间线另见 `ledger-history.json` 的 `days`。

## 快速开始

Python（无需登录，直接读线上）：

```python
import json, urllib.request
url = "https://unclekfckfc.github.io/investors-club/ledger.json"
data = json.load(urllib.request.urlopen(url))
entries = data["entries"]                 # list[dict]
decided = [e for e in entries if e["status"] in ("hit", "miss")]
print(len(entries), "条在账，", len(decided), "条已结算，", data["stats"]["hitRate"])
```

JavaScript（Node 18+）：

```js
const data = await (await fetch("https://unclekfckfc.github.io/investors-club/ledger.json")).json();
const decided = data.entries.filter(e => e.status === "hit" || e.status === "miss");
console.log(data.entries.length, "条在账，已结算", decided.length, "命中率", data.stats.hitRate);
```

只想看某个作者的汇总：读 `ledger-by-author.json` 的 `authors` 数组；想画时间线：读 `ledger-history.json` 的 `days` 数组。

## 引用

```bibtex
@misc{investors_club_ledger_2026,
  author = {{传奇投资大师俱乐部}},
  title  = {公开判断台账 (Open Forecast Ledger)},
  year   = {2026},
  note   = {Dataset, CC BY 4.0},
  url    = {https://unclekfckfc.github.io/investors-club/ledger.html}
}
```

## 联系

GitHub Issues：<https://github.com/unclekfckfc/investors-club/issues>（`[合作]` / `[数据纠错]` / `[引用登记]`）

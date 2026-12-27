# 传奇投资大师俱乐部 · 公开判断台账

[![license: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/) [![dataset: Open Forecast Ledger](https://img.shields.io/badge/dataset-Open%20Forecast%20Ledger%20v1.0-blue.svg)](https://unclekfckfc.github.io/investors-club/ledger.html)

一个每日自动更新、可机器复核的投资判断公开数据集：每条判断带原文、到期日、判定口径（标的 / 算子 / 阈值 / 窗口）、结算结果与数据依据；到期次日按公开行情自动结算，**不事后改写**。

在线浏览：<https://unclekfckfc.github.io/investors-club/ledger.html> ｜ 微信内可直接打开：<https://dashidui.cn/>

版本：**v1.0**（2026-12-22）· [Release notes](https://github.com/unclekfckfc/investors-club/releases/tag/v1.0)

机器 / LLM 入口：[llms.txt](https://unclekfckfc.github.io/investors-club/llms.txt)

> **English**: Open Forecast Ledger is a daily-updated, CC BY 4.0 dataset of dated investment claims, each with machine-checkable criteria (symbol / operator / threshold / window). Claims are auto-settled the day after the due date against public market data; verdicts and evidence are kept on record and never rewritten. Browse `ledger.html` · Datasheet `DATASET.md` · Download `ledger.json` / `ledger.csv`.

## 数据文件

| 文件 | 说明 |
| --- | --- |
| `ledger.json` | 全量结构化数据（含统计 `stats`、字段字典 `fields`、每条 `criteria`） |
| `ledger.csv` | 表格直用（UTF-8 BOM，Excel 可直接打开） |
| `ledger.schema.json` | JSON Schema（draft-07），可校验你的解析脚本 |
| `ledger-by-author.json` | 按作者 / 按到期年份的汇总与命中率 |
| `ledger-history.json` | 每日统计时间线（total / decided / hit / miss / hitRate） |
| `paper-history.json` | 纸面组合逐日净值（days / stats / trades）：账本判断按规则折算模拟仓位，含成本与汇率，仅模拟非投资建议 |
| `ledger-qc.json` | 数据质量报告（5 项检查 + `warnings` 逾期未结算告警，以文件实时内容为准） |
| `ledger-feed.xml` | 结算动态 RSS（到期判断的命中/落空与依据） |
| `ledger-chain.json` | 信任清单：逐条预注册锁定哈希（口径首次进门禁即冻结，append-only 哈希链）+ 结算存证摘要（观测值/口径/结果/来源） |
| `due.ics` | 到期日历（iCalendar）：待验证判断的到期日，可订阅进手机/桌面日历 |

## 站点其它页面

| 页面 | 说明 |
| --- | --- |
| `index.html` | 读者版首页（三分钟读完当日一期） |
| `club.html` | 完整版（全部视图） |
| `archive.html` | 往期全部，自带搜索 |
| `feed.xml` | RSS 订阅 |
| `ledger.html` | 公开判断台账（数据集落地页） |
| `cooperation.html` | 合作与数据使用 |
| `wrong.html` | 我们错了什么（2026 Q4 错题本） |
| `en.html` | English one-pager（英文摘要页） |
| `pro.html` | 会员订阅（¥19/月：周报 + 数据包 + 定制导出） |
| `member/weekly-latest.md` | 会员周报（本周结算 / 下周到期 / 累计） |
| `annual.html` | 2026 年度对账榜（大师战绩 + 年度错题） |
| `accuracy.html` | 搜索着陆页：投资大师预测准不准？（口径 + 总账 + 样本边界） |
| `case-gold-4000.html` | 搜索着陆页：黄金 4000 美元，同一天一中对一错 |
| `how-to-ledger.html` | 方法页：怎样做一份判断台账（5 要素 + 模板） |
| `pending.html` | 待验证判断到期日历（按到期日排序） |
| `stock-nvda.html` | 标的页：英伟达（usNVDA）的 5 条判断 |
| `member/2026-12/` | 会员月度快照包（ledger 全量快照 + 复算说明） |
| `author-<id>.html` | 作者页：每位作者的判断、战绩与命中率（如 `author-dalio.html`） |

## 数据说明与引用

- 数据说明（Datasheet）：`DATASET.md`
- 引用元数据（GitHub「Cite this repository」可读）：`CITATION.cff`

## 更新节奏

每个交易日 08:10（Asia/Shanghai）由构建脚本重新生成并发布；到期未判的判断在到期次日结算。

## 许可与引用

数据许可 **CC BY 4.0**（全文见 `LICENSE`）。BibTeX 引用格式在 `ledger.html` 的「引用」一节。

## 纠错 / 合作

- 合作与数据使用说明页：`cooperation.html`
- 数据纠错、判定口径异议、研究合作：<https://github.com/unclekfckfc/investors-club/issues>
- 边界说明：这些判断是公开内容里的观点摘录，不构成投资建议；判定只用公开行情（东方财富 / 腾讯 / 新浪日线）。

## 支持

如果这份数据对你的研究或产品有用，可以通过 [GitHub Sponsors](https://github.com/sponsors/unclekfckfc) 或 [爱发电](https://afdian.com/a/ai-model-prices) 支持维护成本。赞助不影响选题、判定与口径，也不附带任何未公开信息。

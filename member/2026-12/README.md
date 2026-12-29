# 公开判断台账 · 月度快照包（2026-12）

生成于 2026-12-30 · 数据 CC BY 4.0

## 这是什么

当月公开判断台账的全量快照：每条判断的原文、到期日、机器口径、到期结果与依据；以及按作者汇总、历史曲线与质检报告。

## 文件

| 文件 | 说明 |
| --- | --- |
| `ledger.json` | 全量数据（stats / fields / entries） |
| `ledger.csv` | UTF-8 BOM 表格 |
| `ledger.schema.json` | JSON Schema (draft-07) |
| `ledger-by-author.json` | 按作者 / 按到期年份汇总 |
| `ledger-history.json` | 每日统计时间线 |
| `ledger-qc.json` | 数据质检报告 |
| `ledger-chain.json` | 预注册哈希链 + 结算存证摘要（防篡改证据） |
| `DATASET.md` | 数据说明（datasheet） |

## 当期数字

- 在账 45 条 · 已结算 21 条 · 命中 15 · 落空 6 · 命中率 71%
- 待验证 24 条

## 怎么复算

1. 取 `ledger.json` 里的 `entries`，找 `criteria.type = "rule"` 的条目：`symbol` / `op` / `threshold` / `until`。
2. 到东财 / 腾讯 / 新浪取同名标的的日线，看 `until` 当天（或窗口内）的收盘 / 最高 / 最低是否满足 `op` 与 `threshold`。
3. 与条目的 `status`（hit / miss）和 `verdict` 对照。判定口径与依据都写在条目里，不需要信任何一方。
4. 防篡改核验：`ledger-chain.json` 里每条的注册哈希对应判断进门禁时的口径快照；重算口径哈希与链上比对，即可确认口径未被事后改动（链为 append-only，prevHash 相连）。

## 边界

内容是虚构角色扮演式演绎，不构成投资建议。样本小，只适合看口径，不适合下结论。

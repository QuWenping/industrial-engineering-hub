# BATCH 1 BASELINE

- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：正式工作区只读检查、线上 HTML 快照、GSC 30 天网页版导出。
- 审核状态：`READ-ONLY BASELINE COMPLETE`
- 代码修改状态：`NOT AUTHORIZED / NOT EXECUTED`
- 适用工作区：`E:\Projects\industrial-engineering-hub-seo`

## 1. 范围与结论

本基线覆盖 Batch 1 的两个页面：

| 页面 | URL | 当前策略 | 执行状态 |
|---|---|---|---|
| Diesel | `https://www.industrialengineeringstudio.com/materials/diesel` | 搜索意图与内容表达优化 | 仅审计；实施待审批 |
| Tank Weight | `https://www.industrialengineeringstudio.com/tools/tank-weight-calculator` | 体验、说明与转化路径优化 | Protected；仅审计；实施待审批 |

最终状态：

```text
BATCH_1_BASELINE = COMPLETE
DIESEL_AUDIT = COMPLETE
TANK_WEIGHT_AUDIT = COMPLETE
PROPOSALS = READY FOR OWNER REVIEW
DIESEL_IMPLEMENTATION = PENDING APPROVAL
TANK_WEIGHT_IMPLEMENTATION = PENDING APPROVAL
```

## 2. 线上 HTML 快照

| 页面 | HTTP | Bytes | SHA-256 | 证据文件 |
|---|---:|---:|---|---|
| Diesel | 200 | 159,734 | `1448ac3984db0f888516dcd5de2b374f944ca0ca9114aaaf4a2b03fe48a23acc` | `docs/seo/batch-1/evidence/LIVE_DIESEL_BASELINE.html` |
| Tank Weight | 200 | 214,937 | `80d3ed820c4bd07fb9a7b2eb82efb5beee35f77427444549716e41d110fd31f1` | `docs/seo/batch-1/evidence/LIVE_TANK_WEIGHT_BASELINE.html` |

抓取日期为 2026-11-30。保存内容为线上实际 HTML；未以源码值替代线上值。精确响应时间未保存在快照中，记为 `UNKNOWN`。

## 3. Metadata 基线

| 字段 | Diesel | Tank Weight |
|---|---|---|
| HTML Title | `Density of Diesel: 840 kg/m³ at 20°C — Unit Conversion Table \| Industrial Engineering Studio` | `Tank Weight Calculator - Steel Vessel Weight (Empty & Filled) \| Industrial Engineering Studio` |
| Title 本体字符数 | 60 | 61 |
| 含品牌字符数 | 92 | 93 |
| Meta Description 字符数 | 157 | 305 |
| H1 | `Density of Diesel: 840 kg/m³ at 20°C — Unit Conversion Table` | `Tank Weight Calculator` |
| Canonical | `https://www.industrialengineeringstudio.com/materials/diesel` | `https://www.industrialengineeringstudio.com/tools/tank-weight-calculator` |
| OG Title | 与 HTML Title 相同 | 与 HTML Title 相同（HTML 实体 `&amp;` 解码后为 `&`） |
| Twitter Title | 与 HTML Title 相同 | 与 HTML Title 相同 |
| JSON-LD 类型 | `Article`, `Dataset`, `BreadcrumbList` | `SoftwareApplication`, `BreadcrumbList`, `FAQPage` |

### Meta 原文

Diesel：

> Density of diesel is 840 kg/m³ at 20°C (0.84 g/cm³, 52.4 lb/ft³). EN590 allows 820-845 kg/m³ at 15°C. The table covers 0-50°C in g/cm³, lb/ft³ and lb/US gal.

Tank Weight：

> Calculate tank weight for steel vessels and pressure tanks. Empty weight + liquid-filled weight, with vertical, horizontal, cone-bottom and dished-head structures plus carbon steel, stainless and aluminum density. Formula explanation, steel density table and sizing examples for fabrication and transport.

Tank Weight 的 Meta Description 明显超过常见展示长度，但本任务不自动截断或改写。

## 4. 页面内容结构基线

### Diesel

- 内容文件：`content/materials/diesel.mdx`
- 212 行；13 个 H2；6 个 H3。
- 主要结构：Overview、Grades & Classifications、Physical Properties、Cold Weather Behavior、Engineering Applications、Density vs Temperature、Diesel vs Gasoline、Diesel Weight Calculation、Related Engineering Tools、Diesel Storage Engineering、FAQ。
- 正文内链 5 条，全部指向计算器。
- 前置字段 `related` 8 条：5 个计算器和 `/materials/gasoline`、`/materials/oil-crude`、`/materials/water`。
- 正文 FAQ 7 条。
- 线上 JSON-LD 有 `Article`、`Dataset`、`BreadcrumbList`，没有 `FAQPage`。
- 标准名称在正文中出现，但没有统一的来源、版本、发布时间和测量条件字段。

### Tank Weight

- 内容文件：`content/calculators/tank-weight-calculator.json`
- 6 个输入：Tank Diameter、Tank Height (shell)、Wall Thickness、Material、Liquid Density、Tank Structure。
- 主结果配置：`Total Weight (shell + water)`，单位 `kg`，0 位小数。
- 8 个内容 section；12 个 FAQ；10 个 Related calculator 目标。
- 线上 JSON-LD 有 `SoftwareApplication`、`BreadcrumbList`、`FAQPage`。
- 计算结果与公式属于冻结范围，详见 `TANK_WEIGHT_PROTECTED_SCOPE.md`。

## 5. GSC 30 天基线

数据周期：2026-10-26 至 2026-11-24。来源为 GSC 网页版人工导出的 Pages、Queries、Dates 数据。

| 范围 | Clicks | Impressions | CTR | Average Position | 数据状态 |
|---|---:|---:|---:|---:|---|
| Site — Pages | 208 | 27,045 | 0.769% | UNKNOWN | 完整页面聚合导出 |
| Site — Dates | 208 | 26,824 | 0.775% | UNKNOWN | 完整日期聚合导出 |
| Site — Queries | 22 | 9,791 | 0.225% | UNKNOWN | 1,000 行上限样本，不是全站总量 |
| Diesel | 27 | 8,478 | 0.320% | 8.12 | 页面级导出 |
| Tank Weight | 67 | 3,416 | 1.960% | 5.60 | 页面级导出 |

Pages 与 Dates 的 Impressions 差异为 221，登记为 `GSC-AGG-30D-221`，状态保持 `Pending`。没有足够证据将其标记为已解释。

此前基线：

| 窗口 | Clicks | Impressions | CTR |
|---|---:|---:|---:|
| 14D | 124 | 17,725 | 0.6996% |
| 7D | 76 | 9,040 | 0.8407% |

这些是历史窗口数据，不代表 2026-11-30 当日实时数据。

## 6. 页面级查询基线

### Diesel 主要查询

| Query | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| density of diesel | 3 | 1,463 | 0.21% | 8.13 |
| diesel density | 0 | 1,217 | 0.00% | 8.10 |
| density of diesel fuel | 1 | 164 | 0.61% | 8.90 |
| what is the density of diesel | 0 | 152 | 0.00% | 9.05 |
| density diesel | 1 | 113 | 0.88% | 8.65 |
| diesel fuel density | 1 | 87 | 1.15% | 8.77 |
| sg of diesel | 0 | 58 | 0.00% | 9.52 |
| densidad del diesel | 0 | 73 | 0.00% | 5.64 |
| diesel ka density kitna hota hai | 0 | 56 | 0.00% | 7.95 |
| diesel specific gravity | 1 | 16 | 6.25% | 10.38 |

### Tank Weight 主要查询

| Query | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| tank weight | 0 | 177 | 0.00% | 9.27 |
| tank weight calculator | 1 | 62 | 1.61% | 6.53 |
| vessel weight calculator | 4 | 23 | 17.39% | 7.09 |
| tank weight calculation formula | 2 | 11 | 18.18% | 3.00 |
| steel tank weight calculator | 1 | 34 | 2.94% | 9.06 |
| water tank weight calculator | 1 | 5 | 20.00% | 9.20 |

## 7. 技术 SEO 检查

| 检查项 | Diesel | Tank Weight |
|---|---|---|
| HTTP 200 | PASS | PASS |
| Canonical | PASS | PASS |
| 单一 H1 | PASS | PASS |
| Title / OG / Twitter 同步 | PASS | PASS |
| JSON-LD 可解析 | PASS | PASS |
| FAQ schema | 未输出；是否应输出待审批 | 已输出 |
| Dataset schema | 已输出；PATCH C 仍 Deferred | 不适用 |
| 线上 HTML 快照 | 已保存 | 已保存 |
| Page × Query 数据 | UNKNOWN | UNKNOWN |
| 国家 / 设备分布 | UNKNOWN | UNKNOWN |
| 移动端交互与视觉 | UNKNOWN | UNKNOWN |

## 8. 数据限制

1. 当前 GSC 导出不含 Page × Query 组合维度，无法证明某个查询实际由目标页面获得。
2. Queries 导出受 1,000 行上限影响，页面查询表是样本，不是完整查询全集。
3. Country 和 Device 维度未提供，不能解释为 0。
4. 没有最新 SERP 截图、竞品排名、移动端录屏或交互测试结果。
5. 线上 HTML 快照不等于浏览器渲染后的完整视觉或交互基线。

## 9. 基线结论

Diesel 与 Tank Weight 均具备可复核的线上 HTML、Metadata、内容结构和 GSC 页面级基线。Batch 1 可以进入负责人提案审批，但不得据此直接修改生产代码或内容。
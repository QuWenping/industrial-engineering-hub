# DIESEL INTERNAL LINK PROPOSAL

- Source Page：`https://www.industrialengineeringstudio.com/materials/diesel`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：`content/materials/diesel.mdx`、目标 Guide 源文件、线上 HTML 基线。
- 审核状态：`DRAFT - PENDING OWNER REVIEW`
- 应用状态：`NOT APPLIED`
- 建议状态：`CANDIDATE LINKS ONLY - NOT A LINK-COUNT TARGET`

## 1. 当前内容

Diesel 页面正文已有 5 个计算器链接：

| Anchor | Target |
|---|---|
| Fluid Density Calculator | `/tools/fluid-density-calculator` |
| Pump Power Calculator | `/tools/pump-power-calculator` |
| Motor Power Calculator | `/tools/motor-power-calculator` |
| Flow Rate Calculator | `/tools/flow-rate-calculator` |
| Heat Transfer Calculator | `/tools/heat-transfer-calculator` |

前置 `related` 字段包含 5 个计算器和 Gasoline、Crude Oil、Water 三个材料页。现有内链已能覆盖“密度计算”和“泵功率”等直接任务，因此本提案不以增加链接数量为目标。

## 2. 建议内容

### 2.1 Candidate 1 — 柴油储存设计

| Field | Proposed value |
|---|---|
| Source Page | `/materials/diesel` |
| Target Page | `/guides/tank-design-basics` |
| Proposed Anchor Text | `tank and vessel design basics` |
| User Intent | 用户由柴油物性继续进入储存罐选型、容积、壁厚与材料设计 |
| Engineering Relevance | High：目标页覆盖 storage tank / pressure vessel 基础、容积、壁厚和材料 |
| Placement | `Diesel Storage Engineering` 的小节内，用自然句承接 tank sizing |
| Reason | 将“Diesel Storage Engineering”从泛化陈述连接到实际设计指南，形成物性 → 储存设计的连续路径 |
| Evidence | `content/guides/tank-design-basics.mdx` 存在，Title 为 `Tank and Vessel Design Basics` |
| Recommendation | Accept only after owner approves the exact sentence and anchor |

### 2.2 Candidate 2 — 泵选型

| Field | Proposed value |
|---|---|
| Source Page | `/materials/diesel` |
| Target Page | `/guides/pump-selection-guide` |
| Proposed Anchor Text | `pump selection guide` |
| User Intent | 用户由柴油输送与黏度信息继续进入工业泵选型 |
| Engineering Relevance | High：目标页覆盖离心泵/容积泵、系统曲线、BEP 与 NPSH |
| Placement | `Engineering Applications → Pumping & Pipeline`，接在泵功率、黏度修正说明之后 |
| Reason | 现有 Pump Power Calculator 解决功率估算，但缺少从系统条件到泵型选择的下一步 |
| Evidence | `content/guides/pump-selection-guide.mdx` 存在，Title 为 `Pump Selection Guide for Industrial Systems` |
| Recommendation | Accept only as one contextual link, not as a generic related-tools list addition |

### 2.3 Candidate 3 — 管线压降

| Field | Proposed value |
|---|---|
| Source Page | `/materials/diesel` |
| Target Page | `/guides/pressure-drop-pipes` |
| Proposed Anchor Text | `pipe pressure drop calculation guide` |
| User Intent | 用户由 diesel pipeline / batching 描述继续进入管线压降计算 |
| Engineering Relevance | Medium-High：目标页覆盖 Darcy-Weisbach、Hazen-Williams 和摩擦损失 |
| Placement | `Engineering Applications → Pumping & Pipeline`，与 flow rate 或 pipeline batching 的说明相邻 |
| Reason | 补足从流量/泵功率到管线阻力计算的工程路径 |
| Evidence | `content/guides/pressure-drop-pipes.mdx` 存在，Title 为 `Pipe Pressure Drop Calculation Guide — Darcy-Weisbach & Hazen-Williams` |
| Recommendation | Conditional Accept; no link if the final sentence would be forced or duplicative |

## 3. 修改理由

1. Guide 目标页确实存在，且主题与柴油储存、输送和管线工程有明确上下文关系。
2. 现有正文拥有 8,478 次展示，但链接主要集中在计算器；补充 1–3 个工程 Guide 可改善继续阅读路径。
3. 只建议能嵌入现有段落的链接，不新增“Related Guides”堆叠区块，不改变原有 8 个 related 顺序。
4. 每个链接都必须由实际句子承载；如果最终文案不自然，应放弃该链接。

## 4. 搜索意图依据

Diesel 查询样本以密度、比重和燃料属性为主，属于信息型意图。相关 Guide 的作用是承接“柴油用于储存/输送之后怎么做”的后续工程任务，不是为了把主查询改成交易型意图。

本文不声称这些 Guide 已有流量、排名或转化数据；相关表现均为 `UNKNOWN`。任何内链效果需要在修改后通过后续 GSC 数据观察，不能提前标记为已验证。

## 5. 工程准确性依据

- 三个目标文件均在正式仓库中真实存在，未创建伪造路径。
- 建议锚文本使用目标主题，不使用“click here”“learn more”等空泛锚文本。
- 不在链接附近新增未经核验的柴油物性、标准或适用范围。
- Tank 设计、泵选型和压降属于相邻工程任务，不改变 Diesel 页面主意图。
- 是否保留现有计算器链接与 related 顺序：保留，不删除、不去重、不重排。

## 6. 涉及文件

未来获批后预计只涉及：

```text
content/materials/diesel.mdx
```

不涉及：

```text
src/lib/seo/related-links.ts
src/app/materials/[slug]/page.tsx
src/components/seo/SEO.tsx
任何 Guide、Calculator 或 Material 目标页
```

## 7. 风险等级

```text
RISK = LOW TO MEDIUM
```

主要风险：

- 过度内链会稀释正文并造成关键词堆砌观感。
- 锚文本与目标页面意图不匹配会降低用户体验。
- 如果目标页内容未来被删除或改路由，可能形成失效链接。
- 当前没有点击路径或 Page × Query 证据证明某一链接必然提升表现。

## 8. 测试要求

未来若批准具体链接，至少验证：

```text
npm run build
npm run test:safe-markdown
npm run test:related-resolver
git diff --check
```

并检查：

- 三个目标 URL 返回 200，canonical 指向正确页面。
- 新链接数量不超过批准数量，现有 5 个计算器链接和 8 个 related 条目保持不变。
- Markdown 渲染后 anchor 文本、href 和可见文本完全一致。
- 不出现 raw HTML、外部链接或伪造站内路径。
- Diesel 页面的 Title、Meta、H1、Schema 没有非预期变化。
- 构建后检查页面内链抓取结果与源文件一致。

## 9. 回滚方案

- 每个链接保持独立、最小 hunk，便于逐条回滚。
- 回滚时只移除本提案新增的链接句子，不触碰 Batch 0 related resolver、原有 href 或顺序。
- 保留修改前后 HTML 快照、链接检查和构建日志。
- 不执行 commit、push、PR、merge 或部署，除非另行获得授权。

## 10. 审批建议

```text
CANDIDATE_LINK_COUNT = 3
RECOMMENDED_FOR_DETAILED_DIFF = 3
RECOMMENDED_FOR_APPLICATION = 0 UNTIL OWNER APPROVES EXACT ANCHORS
DIESEL_INTERNAL_LINK_IMPLEMENTATION = PENDING APPROVAL
```

# DIESEL CONTENT PROPOSAL

- 页面：`/materials/diesel`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：线上 HTML 快照、`content/materials/diesel.mdx`、GSC 30 天网页版导出。
- 审核状态：`DRAFT - PENDING OWNER REVIEW`
- 应用状态：`NOT APPLIED`
- 数据状态：`SOURCE_NOT_VERIFIED`
- 建议总优先级：`P1 - engineering data governance before SEO copy changes`

## 1. 当前内容

当前正文包含柴油密度、温度修正、单位换算、柴油与汽油比较、重量计算、储存工程和 7 个可见 FAQ。主要问题不是缺少关键词或章节，而是工程数据缺少统一的可核验来源链。

当前关键表述：

> Standard #2 diesel density is 820-845 kg/m³ at 15°C (EN590 specification). At 20°C, typical diesel density is approximately 840 kg/m³.

> Specific gravity (SG) of diesel at 15°C is typically 0.82-0.845 ... API gravity is approximately 36-38 degrees.

正文提及 EN 590、ASTM D975、EN 14214 等标准，但没有同时给出完整标准版本、适用范围、测量温度、试验方法、来源链接、发布日期、核验日期和审核人。

## 2. 建议内容

### 2.1 先建立来源核验表，不直接写新数据

建议在负责人提供来源后再新增一个简短的 “Diesel data basis and verification” 区块。区块至少包含以下字段：

| Field | Required evidence |
|---|---|
| Property / range | 页面当前或待发布的物性名称与数值范围 |
| Fuel grade / region | #2-D、EN 590、ASTM D975、地区或其他明确适用范围 |
| Reference condition | 温度、压力及其他必要测试条件 |
| Test method | 适用的标准试验方法；没有证据时不得填写 |
| Standard / source | 完整标准编号、版本年份或可核验的权威来源 |
| Source location | 链接、章节、表号或文献页码 |
| Last verified | 核验日期 |
| Reviewer | 工程审核人 |

在没有上述证据前，不得新增标准版本、试验方法、地区范围或“已核验”声明。

### 2.2 建议的通用数据范围说明

来源治理完成后，可考虑增加以下通用说明；该段不替代具体来源表：

> Diesel density depends on fuel grade, regional specification, temperature, and test method. The values shown are typical reference ranges for the stated conditions. For custody transfer, purchasing, or compliance decisions, verify the applicable grade against the governing specification and measured temperature.

此段只说明适用范围与限制，不引入新的数值或标准结论。是否增加需负责人批准。

### 2.3 SG 与 API 数值必须由工程负责人先行核验

当前 FAQ 写 `SG 0.82-0.845` 与 `API approximately 36-38`。按：

```text
API = 141.5 / SG - 131.5
```

- SG 0.820 → 约 41.06°API
- SG 0.845 → 约 35.95°API
- SG 0.840 → 约 36.95°API

因此两个范围不能直接视为同一组一致数据。不得由 Codex 自行选择某个 SG 或 API 值修复。

建议负责人从已批准来源确认以下任一方案后再给生产文案：

1. 使用来源直接给出的 SG 与 API 范围，并分别注明来源与条件。
2. 只给出 SG，并由页面按公式示例计算 API，不宣称一个未核验的独立范围。
3. 删除具体 API 范围，只保留公式与适用条件。

### 2.4 FAQ / Schema

- 可见 FAQ 当前存在，但线上没有 `FAQPage` JSON-LD。
- 本次不建议仅因 SEO 目的新增 `FAQPage` Schema。
- 如未来决定启用，必须同时满足：FAQ 内容通过工程核验、答案在页面可见、结构化数据与页面完全一致、Schema 变更获得单独批准。
- 当前 `Dataset` 输出仍属于 Batch 0 PATCH C Deferred 范围，不得在 Batch 1 顺带修改。

## 3. 修改理由

1. Diesel 已有 8,478 次展示但 CTR 仅 0.320%；然而当前 Title、H1 与主查询高度一致，低 CTR 不能直接归因于标题。
2. 页面最大的可信度风险是标准名称和物性数值缺少来源链，以及 SG/API 疑似不一致。
3. 先做数据治理再改文案，可避免为了 SEO 抄写未经核实的数据而损害工程可信度。
4. 当前内容是信息型参考页，不应为了关键词密度机械增加章节或堆砌 FAQ。

## 4. 搜索意图依据

GSC 30 天查询样本显示：

| Query | Impressions | Position | Intent |
|---|---:|---:|---|
| density of diesel | 1,463 | 8.13 | 柴油密度参考 |
| diesel density | 1,217 | 8.10 | 同义主查询 |
| density of diesel fuel | 164 | 8.90 | 燃料密度 |
| what is the density of diesel | 152 | 9.05 | 问答型信息意图 |
| sg of diesel | 58 | 9.52 | 比重 |
| diesel specific gravity | 16 | 10.38 | 工程属性 |

这些数据支持继续强化“密度、温度、单位、比重”的可信解释，而不是把页面改写成商业落地页。Queries 导出受 1,000 行上限影响，Page × Query 数据不可用，不能把这些查询全部归属于 Diesel 页面。

## 5. 工程准确性依据

- 本次没有新增或修改任何柴油物性数值。
- SG/API 不一致性由页面当前公式直接复算得到，但修复值必须由工程负责人确认。
- 正文中的 EN 590、ASTM D975、EN 14214 只能作为待核验线索，不能由 Codex 自动补全版本或适用范围。
- 任何标准、来源或数值变更都必须保留修改前后证据和审核人。

## 6. 涉及文件

未来获批后预计只涉及：

```text
content/materials/diesel.mdx
```

明确不涉及：

```text
src/components/seo/SEO.tsx
src/app/materials/[slug]/page.tsx
src/lib/seo/approved-title-overrides.ts
data/materials.json
任何计算器 JSON 或公式文件
```

如后续需要修改共享材料模板或 Schema 生成逻辑，必须作为新增审批项，不能包含在本提案中。

## 7. 风险等级

```text
RISK = MEDIUM
```

原因：

- 柴油数据具有工程与合规属性，错误来源或错误范围会直接影响页面可信度。
- SG/API 范围不足以仅凭字符数或常规换算自动修复。
- 修改可见 FAQ 可能影响 `FAQPage` 策略、搜索结果展示和现有内容结构。
- 在不具备来源证据时“补充说明”可能制造新的未经验证结论。

## 8. 测试要求

未来若获批内容 Diff，至少执行：

```text
npm run build
npm run test:safe-markdown
npx eslint content/materials/diesel.mdx
git diff --check
```

并额外验证：

- Diesel 页面可正常渲染，表格、公式、链接和 FAQ 不丢内容。
- Title、Meta、H1、Canonical、OG、Twitter 未发生非预期变化。
- 新增来源链接可访问且不是伪造链接。
- 所有新增数值与来源表逐项对应。
- 页面 JSON-LD 仍可解析；未获批准的 Schema 类型没有新增。
- 受影响页面 HTML 快照与修改前基线完成差异检查。

`npx eslint` 仅用于本次修改文件的质量核对，不使用 `--fix`，也不把历史全项目 Lint 基线表述为 PASS。

## 9. 回滚方案

- 内容修改应保持在 `content/materials/diesel.mdx` 的独立 hunk。
- 回滚时只恢复本提案涉及的 hunk，不回滚 Batch 0 已验收字符或共享组件。
- 保留修改前后 HTML、来源表、Diff、构建和测试日志。
- 不执行 commit、push、PR、merge 或部署，除非另行获得书面授权。

## 10. 审批建议

```text
RECOMMENDATION = HOLD CONTENT APPLICATION
PRECONDITION = OWNER-SUPPLIED SOURCE EVIDENCE AND SG/API DECISION
DIESEL_CONTENT_IMPLEMENTATION = PENDING APPROVAL
DIESEL_DATA_STATUS = SOURCE_NOT_VERIFIED
```

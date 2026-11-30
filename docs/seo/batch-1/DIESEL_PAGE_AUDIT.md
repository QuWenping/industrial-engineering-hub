# DIESEL PAGE AUDIT

- 页面：`/materials/diesel`
- URL：`https://www.industrialengineeringstudio.com/materials/diesel`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：线上 HTML 快照、`content/materials/diesel.mdx`、GSC 30 天网页版导出。
- 审核状态：`READ-ONLY AUDIT COMPLETE`
- 实施状态：`PENDING APPROVAL / NOT APPLIED`

## 1. 页面基线

| 字段 | 当前值 |
|---|---|
| HTML Title | `Density of Diesel: 840 kg/m³ at 20°C — Unit Conversion Table \| Industrial Engineering Studio` |
| Title 本体 / 含品牌 | 60 / 92 字符 |
| Meta Description | 157 字符 |
| H1 | `Density of Diesel: 840 kg/m³ at 20°C — Unit Conversion Table` |
| Canonical | `https://www.industrialengineeringstudio.com/materials/diesel` |
| OG / Twitter Title | 与 HTML Title 相同 |
| JSON-LD | `Article`, `Dataset`, `BreadcrumbList` |
| 页面来源文件 | `content/materials/diesel.mdx`，212 行 |
| 线上快照 | `docs/seo/batch-1/evidence/LIVE_DIESEL_BASELINE.html` |

## 2. GSC 基线

30 天窗口：2026-10-26 至 2026-11-24。

```text
Clicks            = 27
Impressions       = 8,478
CTR               = 0.3200%
Average Position  = 8.12
Top Countries     = UNKNOWN
Device Split      = UNKNOWN
Page x Query Data = UNKNOWN
```

主要查询：

| Query | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| density of diesel | 3 | 1,463 | 0.21% | 8.13 |
| diesel density | 0 | 1,217 | 0.00% | 8.10 |
| density of diesel fuel | 1 | 164 | 0.61% | 8.90 |
| what is the density of diesel | 0 | 152 | 0.00% | 9.05 |
| density diesel | 1 | 113 | 0.88% | 8.65 |
| diesel fuel density | 1 | 87 | 1.15% | 8.77 |
| densidad del diesel | 0 | 73 | 0.00% | 5.64 |
| sg of diesel | 0 | 58 | 0.00% | 9.52 |
| diesel ka density kitna hota hai | 0 | 56 | 0.00% | 7.95 |
| diesel specific gravity | 1 | 16 | 6.25% | 10.38 |

Queries 表受 1,000 行导出上限影响，不能视为全站或页面完整查询全集。Page × Query 组合数据未提供，因此不能证明上表中的查询全部由 Diesel 页面产生。

## 3. 搜索意图判断

### 已明确满足的主意图

1. **Informational — 柴油密度是多少**：`density of diesel`、`diesel density`、`what is the density of diesel`。
2. **Unit/reference intent — kg/m³、g/cm³、lb/ft³、lb/US gal**：当前表格和换算说明覆盖较完整。
3. **Temperature/grade intent — 15°C、20°C、EN 590、ASTM D975、柴油等级差异**：页面已有专题章节。
4. **Adjacent engineering intent — specific gravity、API gravity、重量与体积换算**：页面已有 FAQ 和公式。

### 搜索意图结论

当前 H1、Title、首屏和正文与主查询意图一致。Title 虽含品牌后超过 60 字符，但核心词 `Density of Diesel`、`840 kg/m³ at 20°C`、`Unit Conversion Table` 均完整保留。默认建议是 **Maintain**，不是因为字符数自动改写。

## 4. 内容结构审计

| 结构 | 当前情况 | 评价 |
|---|---|---|
| Overview | 说明柴油类别、沸程、用途 | 完整 |
| Grades & Classifications | 对比 #1/#2、取暖油、船用柴油、生物柴油 | 信息密度高 |
| Physical Properties | 密度、黏度、十六烷值、闪点、倾点等 | 覆盖主要工程属性 |
| Cold Weather Behavior | CP、CFPP、PP 与冬季措施 | 有明确工程上下文 |
| Engineering Applications | 发动机、储存和输送相关说明 | 可继续保留 |
| Density vs Temperature | 温度修正与单位换算 | 与主要搜索意图高度相关 |
| Diesel vs Gasoline | 密度、能量、黏度、闪点对比 | 有利于意图延伸 |
| Diesel Weight Calculation | `W = V × ρ` 和算例 | 与体积/重量查询匹配 |
| Storage Engineering | 储罐选型、材质兼容性 | 具备后续内链机会 |
| FAQ | 7 个可见问题 | 覆盖常见查询 |
| Related Tools | 5 个正文计算器链接 + 8 个 related 条目 | 结构清晰 |

页面没有明显空泛段落。暂未发现需要删除的高价值内容。

## 5. 工程数据与来源审计

```text
DATA_STATUS = SOURCE_NOT_VERIFIED
```

正文引用或提及 EN 590、ASTM D975、EN 14214 等标准，但目前没有一个统一的可核验来源表，至少缺少：

- 标准完整编号与版本/年份。
- 数据适用的燃料等级与地区。
- 密度测量温度与试验方法。
- 每个范围的来源链接或文献记录。
- 数据最后核验日期与审核人。

不得自行补写标准版本、表值或授权信息。优化提案应先建立来源核验表，再允许生产内容修改。

### 疑似数值一致性问题

FAQ 当前写：

> Specific gravity (SG) of diesel at 15°C is typically 0.82-0.845 ... API gravity is approximately 36-38 degrees.

按 `API = 141.5 / SG - 131.5`：

- SG 0.820 约为 41.06°API。
- SG 0.845 约为 35.95°API。
- SG 0.840 约为 36.95°API。

因此当前 `SG 0.82-0.845` 与 `API 36-38` 的组合存在疑似范围不一致。该项必须由工程负责人核验，不得在本次任务中自行修数。

## 6. Title 与 Meta 审计

### Title

- 当前 Title 与 H1 完全一致，搜索意图明确。
- 核心关键词、参考温度、单位和价值表达均保留。
- 含品牌后长度 92 字符，但这只是人工复核提示，不是自动截断依据。
- 不建议改变共享 `SEO.tsx` 规则。

**建议：Maintain。** 候选 Title 仅见 `proposals/DIESEL_TITLE_PROPOSAL.md`，未应用。

### Meta Description

- 当前 157 字符，内容准确，覆盖密度值、三种单位、EN590 和温度表。
- 没有明显夸大或关键词堆砌。
- 可在来源核验完成后微调，但当前没有证据证明必须修改。

**建议：Maintain，来源核验后再决定是否提交 Meta Diff。**

## 7. 内链审计

### 正文已有链接

| Anchor | Target | 相关性 |
|---|---|---|
| Fluid Density Calculator | `/tools/fluid-density-calculator` | 高：密度主意图 |
| Pump Power Calculator | `/tools/pump-power-calculator` | 高：柴油输送 |
| Motor Power Calculator | `/tools/motor-power-calculator` | 中高：发动机/驱动功率 |
| Flow Rate Calculator | `/tools/flow-rate-calculator` | 中高：管线流量 |
| Heat Transfer Calculator | `/tools/heat-transfer-calculator` | 中：加热/冷却系统 |

### Related 条目

计算器：`density-calculator`、`pump-power-calculator`、`motor-power-calculator`、`flow-rate-calculator`、`heat-transfer-calculator`。

材料：`/materials/gasoline`、`/materials/oil-crude`、`/materials/water`。

内链已较完整，不建议为了数量指标批量添加。候选 Guide 链接必须逐条审批，详见内链提案。

## 8. 技术 SEO 与体验问题

| 项目 | 状态 | 说明 |
|---|---|---|
| Canonical | PASS | 指向正式 HTTPS URL |
| H1 | PASS | 单一且与主意图一致 |
| JSON-LD 可解析 | PASS | Article / Dataset / Breadcrumb |
| FAQPage | 未输出 | 可见 FAQ 存在，但 Schema 是否启用需单独审批 |
| Dataset | 已输出 | PATCH C 仍 Deferred，不得改动 |
| OG / Twitter | PASS | 当前与 Title 同步 |
| 移动端视觉 | UNKNOWN | 未执行真实设备/浏览器回归 |
| 页面截图 | NOT CAPTURED | HTML 快照已保存，截图未采集 |
| Page × Query | UNKNOWN | GSC 不支持当前组合导出 |
| 国家 / 设备 | UNKNOWN | 当前导出不含该维度 |

`Dataset` 输出和可见 FAQ 的 Schema 策略涉及共享路由和 License 治理，本任务不修改。

## 9. 优化优先级

| 优先级 | 提案 | 当前状态 |
|---|---|---|
| 1 | 建立标准与物性数据来源核验表 | 待审批 |
| 2 | 核验 SG 0.82-0.845 与 API 36-38 的一致性 | 待工程确认 |
| 3 | 在来源核验后再决定是否增强 FAQ / FAQPage | 暂缓 |
| 4 | 逐条评估 3 个 Guide 内链机会 | 待审批 |
| 5 | Title / Meta 仅在证据充分时提交独立 Diff | 默认 Maintain |

## 10. 审计结论

```text
DIESEL_PAGE_AUDIT = COMPLETE
DIESEL_DATA_STATUS = SOURCE_NOT_VERIFIED
DIESEL_TITLE_DEFAULT = MAINTAIN
DIESEL_CONTENT_IMPLEMENTATION = PENDING APPROVAL
DIESEL_CODE_MODIFICATION = NOT EXECUTED
```

页面基础质量较好，当前最需要解决的不是再次重写 Title，而是数据来源可核验性、FAQ 数值一致性，以及有上下文依据的少量内链补充。
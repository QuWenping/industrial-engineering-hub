# TANK WEIGHT PAGE AUDIT

- 页面：`/tools/tank-weight-calculator`
- URL：`https://www.industrialengineeringstudio.com/tools/tank-weight-calculator`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：线上 HTML 快照、`content/calculators/tank-weight-calculator.json`、计算器测试与 GSC 30 天网页版导出。
- 审核状态：`READ-ONLY AUDIT COMPLETE`
- 执行状态：`PROTECTED / PENDING APPROVAL / NOT APPLIED`

## 1. 页面与保护状态

| 字段 | 当前值 |
|---|---|
| HTML Title | `Tank Weight Calculator - Steel Vessel Weight (Empty & Filled) \| Industrial Engineering Studio` |
| Title 本体 / 含品牌 | 61 / 93 字符 |
| Meta Description | 305 字符 |
| H1 | `Tank Weight Calculator` |
| Canonical | `https://www.industrialengineeringstudio.com/tools/tank-weight-calculator` |
| OG / Twitter Title | 与 HTML Title 相同 |
| JSON-LD | `SoftwareApplication`, `BreadcrumbList`, `FAQPage` |
| 内容文件 | `content/calculators/tank-weight-calculator.json`，305 行 |
| 线上快照 | `docs/seo/batch-1/evidence/LIVE_TANK_WEIGHT_BASELINE.html` |

Tank Weight 为 Protected 页面。冻结边界见 `TANK_WEIGHT_PROTECTED_SCOPE.md`。本审计没有修改公式、输入、输出、材料、单位换算或测试。

## 2. GSC 基线

30 天窗口：2026-10-26 至 2026-11-24。

```text
Clicks            = 67
Impressions       = 3,416
CTR               = 1.9600%
Average Position  = 5.60
Top Countries     = UNKNOWN
Device Split      = UNKNOWN
Page x Query Data = UNKNOWN
```

主要查询：

| Query | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| tank weight | 0 | 177 | 0.00% | 9.27 |
| tank weight calculator | 1 | 62 | 1.61% | 6.53 |
| vessel weight calculator | 4 | 23 | 17.39% | 7.09 |
| tank weight calculation formula | 2 | 11 | 18.18% | 3.00 |
| steel tank weight calculator | 1 | 34 | 2.94% | 9.06 |
| water tank weight calculator | 1 | 5 | 20.00% | 9.20 |

Queries 表受 1,000 行上限影响。Page × Query 组合数据不可用，不能证明这些查询全部由 Tank Weight 页面产生。

## 3. 当前页面结构与计算器定义

### 输入参数

| ID | Label | 类型 / 单位 | 默认值 | 说明 |
|---|---|---|---|---|
| `diameter` | Tank Diameter | m | 3 | 圆柱直径 |
| `height` | Tank Height (shell) | m | 6 | 筒体高度 |
| `thickness` | Wall Thickness | mm | 8 | 壁厚 |
| `density` | Material | material | carbon-steel | 材料密度选项 |
| `liquid_density` | Liquid Density | kg/m³ | 1000 | hint：Water 1000；oil 850-900 |
| `structure` | Tank Structure | select | 1 | 四种结构选项 |

### 结构选项

1. Vertical cylinder, flat ends (shell only)
2. Vertical cylinder + 2:1 elliptical top head
3. Vertical cylinder + 60 degree conical bottom
4. Horizontal cylinder + two 2:1 elliptical heads

### 主结果

```text
Label  = Total Weight (shell + water)
Unit   = kg
Decimals = 0
```

JSON 仅声明一个主结果。是否在浏览器中存在未由该字段表达的辅助展示，未做视觉回归，记为 `UNKNOWN`；当前源码审计以单一主结果配置为准。

### 内容结构

8 个 section：

1. Tank Weight Formula Explained
2. Worked Example: 3 m x 6 m Carbon Steel Water Tank
3. Unit Conversion Reference
4. Tank Weight vs. Capacity
5. Vessel Structure Options
6. Material Selection
7. Worked Examples: How Structure and Material Change the Weight
8. How to Check the Result Before Fabrication

另有 12 个 FAQ、10 个 Related calculator 条目，并链接 Tank Design Basics 与 Pressure Vessel Design Guide。

## 4. 搜索意图判断

主要意图：

1. **Calculator intent**：`tank weight calculator`、`steel tank weight calculator`、`water tank weight calculator`。
2. **Definition/formula intent**：`tank weight calculation formula`。
3. **Engineering selection intent**：`vessel weight calculator`、vertical/horizontal/cone-bottom/dished-head structures。
4. **Downstream engineering intent**：重量用于吊装、运输、基础、支撑和材料预估。

页面对 calculator 与 formula 意图匹配度较高。`tank weight` 查询的 Position 9.27 和 0 CTR 可作为后续观察项，但不能仅凭一天或一个查询证明 Title 必须修改。

## 5. 页面体验审计

| 检查项 | 结论 | 证据/说明 |
|---|---|---|
| 快速理解用途 | PARTIAL | H1、Intro、Title 清楚，但 Title 承诺 Empty & Filled，主结果只有 Total |
| 理解输入参数 | PARTIAL | Label 清楚，但对 liquid volume 边界缺少显式提示 |
| 材料选择与密度关系 | PASS | Material 选择、材料 section 与密度的说明较完整 |
| 单位理解 | PASS | m、mm、kg/m³、kg 都有明确 label/unit |
| 正确理解结果 | PARTIAL | `Total Weight (shell + water)` 与可输入任意 Liquid Density 的事实不完全一致 |
| 找到使用说明 | PASS | Formula、Example、Result Check sections 明确 |
| 相关工具入口 | PASS | 10 个 Related + 2 个 Guide 链接 |
| 移动端操作 | UNKNOWN | 未执行真实移动端、触控和响应式回归 |
| 信任表达 | PARTIAL | 标准/材料来源和示例一致性尚需工程负责人核验 |

## 6. 发现的问题

### 6.1 结果标签固定写 water

`result.label` 为 `Total Weight (shell + water)`，但 `liquid_density` 允许输入油、柴油、盐水等。标签可能造成用户误以为只能按水计算。

这是结果可读性问题；若只调整说明性文案可进入 UX 提案，若改变输出定义或拆分结果，必须单独获批。

### 6.2 Title/Meta 承诺与主结果不一致

Title 与 Meta 都承诺 `Empty & Filled`，但当前 JSON 只有一个主结果 `Total Weight`。这不一定代表实际 UI 没有辅助信息，但至少需要浏览器视觉验收后才能决定最小修正范围。

### 6.3 公式说明存在矛盾

`formula.explanation` 明确说明：

- Option 2 自动加入一个 2:1 elliptical head。
- Option 3 自动加入 conical bottom。
- Option 4 自动加入两个 elliptical heads。
- Contents weight 只按圆柱壳体积计算。

但 `content.sections[0]` 写：

> This engine reports shell + liquid weight; add head weight separately for total empty vessel weight.

这与实际 expression 语义矛盾。若 structure 采用 2/3/4，引擎表达式已经加入对应板重。该文本需作为内容提案修正，但不得修改公式。

### 6.4 液体体积边界不突出

公式只按圆柱壳体积计算液体重量，不含封头/锥底内部液体。当前输入 hint 没有显式说明这一点，用户可能高估液体侧的计算完整性。

### 6.5 Horizontal 结果解释不足

Section 7 已说明 horizontal 示例是 `full-shell basis` 且比真实液位保守，但输入说明和结果区未突出。建议只增加解释性文案，不改变计算。

### 6.6 示例数值需工程核验

Section 2 写两个 8 mm 椭圆封头约 890 kg；Section 7 对同类几何写两个封头约 963 kg。两组示例可能因几何定义、封头类型或描述差异而不同，也可能是文本错误。

本次不自行改数。必须由工程负责人确认哪个示例对应哪个结构，并在内容提案中记录核验结论。

### 6.7 附件与结构件未计入

公式和 FAQ 均明确说明 nozzles、manways、saddles、skirts、internal supports 等不计入。该边界应继续保留，并在结果说明中避免让用户误以为是完整 Bill of Materials。

## 7. 回归与保护证据

- Calculator 总测试：72/72 passed。
- Tank Weight 场景：7 个测试场景均通过。
- 本轮未修改任何公式、计算逻辑、材料或单位换算。
- 受保护资产当前 SHA-256 与 Batch 0 验收基线 MATCH。
- Build：210/210 static pages PASS（Batch 0 最终验收证据）。
- PDF 实际生成、下载与计算结果：`UNKNOWN`，本任务未做 PDF 交互回归。

## 8. 可提出的优化范围

### 可进入审批的低风险提案

1. 澄清结果包含 `shell/plate + selected structure + liquid`。
2. 澄清 Liquid Density 是用户输入，结果并非固定按水计算。
3. 澄清液体重量只按圆柱壳体积计算，不含 head/cone 内液体。
4. 澄清 horizontal 选项为 full-shell conservative estimate。
5. 修正 Section 1 与实际 expression 冲突的说明文字。
6. 将 Section 2 / Section 7 的封头示例差异交工程负责人核验。

### 必须单独审批或暂缓

1. 拆分 Empty Weight 和 Filled Weight 两个输出。
2. 新增输入参数、改变默认值或改变输出定义。
3. 修改 expression、计算逻辑、材料密度、单位换算或验证规则。
4. 修改 Title/Meta 或共享 SEO 策略。
5. 改变 PDF 中的工程计算结果。

## 9. 审计结论

```text
TANK_WEIGHT_PAGE_AUDIT = COMPLETE
TANK_WEIGHT_FORMULAS = FROZEN
TANK_WEIGHT_CALCULATION_LOGIC = FROZEN
TANK_WEIGHT_MATERIAL_DATA = FROZEN
TANK_WEIGHT_IMPLEMENTATION = PENDING APPROVAL
TANK_WEIGHT_CODE_MODIFICATION = NOT EXECUTED
```

当前问题主要是说明性文字与结果表达，不应通过重写计算器功能解决。任何实际修改都必须先由负责人批准具体文件和文案，并重新执行 Calculator 回归、Build 和受保护资产哈希核验。
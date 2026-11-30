# TANK WEIGHT UX PROPOSAL

- 页面：`/tools/tank-weight-calculator`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：线上 HTML 快照、`content/calculators/tank-weight-calculator.json`、Calculator 测试证据。
- 审核状态：`DRAFT - PROTECTED PAGE - PENDING OWNER REVIEW`
- 应用状态：`NOT APPLIED`
- 保护状态：`FORMULAS / INPUTS / OUTPUTS / UNITS / MATERIALS = FROZEN`

## 1. 当前内容

### 1.1 首屏与结果

当前 introduction 同时承诺：

> both empty weight and filled weight with liquid

但 JSON 只声明一个主结果：

```text
Total Weight (shell + water)
```

结果标签使用 `water`，而输入 `Liquid Density` 可接受任意液体密度，默认值为 1000 kg/m³。用户可能因此误以为结果只适用于水，或误以为页面会分别给出 Empty 和 Filled 两个数字。

### 1.2 输入说明

当前关键输入：

| Input | Current label / hint |
|---|---|
| Liquid Density | `Liquid Density`；hint: `Water = 1000, oil ≈ 850-900` |
| Tank Height | `Tank Height (shell)` |
| Tank Structure | 四种 vertical/horizontal/cone/head 选项 |

结构选项可触发封头/锥底板重计算，但页面没有在结果区域附近突出说明：液体重量只按圆柱壳体积计算，horizontal 选项是 full-shell conservative estimate。

## 2. 建议内容

以下均为说明性文案候选，不改变任何公式、输入、输出、默认值、材料、单位或测试。

### 2.1 Introduction 候选

建议将 introduction 的核心说明改为：

> Estimate total tank weight from the cylindrical shell or selected head/cone structure plus the liquid contents. Liquid weight is calculated from the cylindrical shell volume using the density you enter, so water is only one example. The result excludes nozzles, manways, saddles, skirts, ladders, platforms and internal supports.

说明：该文案只描述现有 expression 的实际语义。不得同时宣称页面会分别输出 Empty 与 Filled 两个结果。

### 2.2 Liquid Density hint 候选

建议：

> Enter the density of the liquid being stored. Water = 1000 kg/m³; diesel typically 830-850 kg/m³; many fuel oils 850-900 kg/m³. The calculated liquid weight uses this value.

说明：`830-850` 与页面现有 Section 6 一致，不新增外部数据。若工程负责人要求统一柴油范围，应先完成数据核验，再修改此 hint。

### 2.3 Result-area explanation 候选

建议在主结果附近增加一段只读说明：

> Total weight includes the selected shell/head/cone plate weight and liquid contents based on the cylindrical shell volume. It does not include nozzles, manways, saddles, skirts, ladders, platforms, insulation supports or internal trays.

如果共享结果组件不允许安全插入说明，则优先在 introduction 与 FAQ 中解释，不修改 `ResultDisplay.tsx`。

### 2.4 Horizontal structure 提示候选

在 Structure 说明或邻近正文中明确：

> The horizontal option uses the full cylindrical shell volume for liquid weight. This is a conservative estimate because a horizontal vessel is normally not filled to the top of the shell.

不得改变 Horizontal 选项的 value、默认值或结果公式。

### 2.5 Empty / Filled 表达

当前主结果不能拆分为两个输出。建议不要提出拆分 Empty / Filled 结果的代码变更，因为这会改变 `result` 定义并超出本文案审批范围。

如负责人确实要求两个结果，应另立计算器输出设计任务，并重新执行完整保护范围审批。

## 3. 修改理由

1. 减少用户把 `Total Weight (shell + water)` 理解为“仅水”或“必然包含两个结果”的误解。
2. 明确 Liquid Density 是用户输入，不是固定水密度。
3. 明确封头/锥底板重按 structure 自动计入，避免用户重复加算。
4. 明确液体重量只按圆柱壳体积计算，避免把 head/cone volume 误认为已包含。
5. 明确附件与支撑件不含在结果内，支持 fabrication、lifting 和 foundation 的正确使用。
6. 所有改动只解释现有行为，不修公式、不改变结果。

## 4. 搜索意图依据

GSC 30 天查询样本：

| Query | Impressions | Position | UX implication |
|---|---:|---:|---|
| tank weight | 177 | 9.27 | 用户需要快速确认“算的是什么重量” |
| tank weight calculator | 62 | 6.53 | Calculator intent |
| vessel weight calculator | 23 | 7.09 | Vessel/empty weight 语义可能不同 |
| tank weight calculation formula | 11 | 3.00 | 需要公式解释与边界说明 |
| steel tank weight calculator | 34 | 9.06 | 材料与结构选择需清楚 |
| water tank weight calculator | 5 | 9.20 | 水是常见输入，但不能让结果只表现为水 |

Page × Query 数据不可用，不能证明这些查询全部来自该页面。上述数据只用于形成待验证假设，不用于承诺 Title 或 CTR 改善。

## 5. 工程准确性依据

- 当前 expression 已自动加入 structure 2/3/4 对应的封头或锥底板重。
- 当前液体重量使用 `pi × (D/2)^2 × H × liquid_density`，即只使用圆柱壳体积。
- 当前 expression 不含 nozzles、manways、saddles、skirts、internal supports。
- Horizontal full-shell 为现有实现的保守液体体积假设。
- 本提案不改变上述计算事实，只让页面说明与实现一致。
- `Total Weight (shell + water)` 标签仍按保护状态保留，不在本提案中修改。

## 6. 涉及文件

首选未来获批时的最小文件：

```text
content/calculators/tank-weight-calculator.json
```

只允许触及 `content.introduction`、`inputs[*].hint` 和 `content.sections[*].body` 等说明性字段。实际 JSON 修改必须提供字段级 Diff，且不得触碰：

```text
formula.expression
formula.unit
formula.explanation
inputs[*].id / type / default / min / options[*].value
result
tests
visualization
```

明确不修改：

```text
src/components/calculator/ResultDisplay.tsx
src/components/calculator/InputField.tsx
src/app/tools/[slug]/page.tsx
src/components/seo/SEO.tsx
src/lib/calculator/**
data/materials.json
```

## 7. 风险等级

```text
RISK = LOW FOR PURE COPY; MEDIUM IF SHARED COMPONENTS CHANGE
```

主要风险：

- 文案若错误描述 `formula.expression`，会形成新的工程误导。
- 修改 `formula.explanation` 或 `result` 会进入冻结范围，需要单独批准。
- 在共享 ResultDisplay/InputField 插入提示会扩大全站影响，不推荐。
- 字符串长度变化可能影响页面布局；必须进行桌面与移动端视觉检查。

## 8. 测试要求

未来若获批文案 Diff，至少执行：

```text
npm run test:calculators
npm run build
git diff --check
```

并额外检查：

- 7 个 Tank Weight 测试场景结果完全不变。
- 6 个输入的 ID、类型、默认值、范围与选项不变。
- Material/密度选项与审批门禁不变。
- 单位换算与输入验证行为不变。
- 桌面与移动端页面无溢出、遮挡或按钮错位。
- PDF 下载/结果保持不变；若没有可重复的浏览器 PDF 回归，继续标记 `PDF_CALCULATION_RESULTS = UNKNOWN`，不得宣称 PASS。
- 修改前后页面显示同一组输入的 total 值一致。
- Lint 使用既有基线口径，仅检查新增问题；不执行 `eslint --fix`。

## 9. 回滚方案

- 将每段文案作为独立 JSON 字段 hunk，避免整文件覆盖。
- 如任一文案引起布局或语义问题，只回滚对应 introduction/hint/body 字段。
- 不触碰 Batch 0 已验收组件或 related resolver。
- 保留修改前后 JSON、页面 HTML、截图、测试日志和保护资产 SHA-256。
- 不执行 commit、push、PR、merge 或部署，除非另行获得授权。

## 10. 审批建议

```text
RECOMMENDATION = APPROVE COPY-ONLY DIFF PREPARATION
RESULT_SPLIT = NOT RECOMMENDED IN THIS BATCH
SHARED_COMPONENTS = DO NOT MODIFY
TANK_WEIGHT_UX_IMPLEMENTATION = PENDING APPROVAL
```

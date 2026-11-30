# TANK WEIGHT CONTENT PROPOSAL

- 页面：`/tools/tank-weight-calculator`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：`content/calculators/tank-weight-calculator.json`、线上 HTML 快照、calculator suite 结果。
- 审核状态：`DRAFT - PROTECTED PAGE - PENDING OWNER REVIEW`
- 应用状态：`NOT APPLIED`
- 建议优先级：`P1 - text consistency; no formula change`

## 1. 当前内容

### 1.1 公式说明与页面文字冲突

`formula.explanation` 和实际 expression 表明：

- Structure 2 自动加入一个 2:1 elliptical top head。
- Structure 3 自动加入 60° conical bottom。
- Structure 4 自动加入两个 2:1 elliptical heads。
- Structure 1 不加入额外 head plate。
- Liquid weight 仅按圆柱壳体积计算。

但 Section 1 当前写：

> This engine reports shell + liquid weight; add head weight separately for total empty vessel weight.

这与 expression、Section 5 的“Choose the structure and the added plate weight is included automatically”以及 calculator tests 不一致。用户可能重复加算 head/cone 板重。

### 1.2 同一封头重量出现两个数字

Section 2 当前写：

> If two 8 mm elliptical heads are added (approx 890 kg), the full empty vessel weight is about 4,440 kg and the filled total is about 46,850 kg.

Section 7 与 FAQ 10 使用：

> two elliptical heads ... 2 x 481 = 963 kg

按页面自身给出的 expression 和同一组输入复算，两个 8 mm 2:1 elliptical heads 约为 963 kg，不是 890 kg。该差异必须由工程负责人核验，Codex 不得自行选择数字。

### 1.3 附件边界

Section 5、FAQ 5 与 Section 8 已说明 nozzles、manways、saddles、skirts、ladders、platforms、internal trays 等不包含在计算器中。但部分段落（如 FAQ 10）先说 horizontal tank 包含 saddles，随后又用不包含 saddles 的 calculator result，容易产生边界混淆。

## 2. 建议内容

### 2.1 Section 1：与真实 expression 对齐

建议将当前 Section 1 的三段内容按以下语义重写：

> **Empty shell weight:** `W_shell = π × D × t × H × ρ`, where `D` is diameter, `t` is wall thickness converted from mm to m, `H` is cylindrical shell height, and `ρ` is material density. This is the plate weight of the cylindrical wall only.
>
> **End structures:** The selected structure determines whether extra plate is added. Option 1 excludes end plates. Option 2 adds one 2:1 elliptical top head. Option 3 adds a 60° conical bottom. Option 4 adds two 2:1 elliptical heads. Do not add the same head or cone plate a second time.
>
> **Liquid contents:** `W_liquid = π × (D/2)^2 × H × ρ_liquid`. Liquid weight uses the cylindrical shell volume only. Add fittings and supports separately according to the stated exclusions.

说明：本候选只把文字改为当前表达式的事实，不改任何公式、数值或测试。

### 2.2 Section 2：先核验，后统一

在工程负责人确认前，本提案不建议直接应用下面任一数字：

- 方案 A：如 `963 kg` 正确，统一 Section 2、Section 7、FAQ 10 的口径，并重算示例 total。
- 方案 B：如 `890 kg` 有特定几何或制造假设，必须补充该假设并在所有位置一致表达。
- 方案 C：暂不展示 head-only 数字，只引用 Calculator 的当前输出并标记为工程复核中。

当前建议是 **方案 C**：在未完成核验前不新增生产数字，不同时保留 890 与 963 两个冲突值。

### 2.3 FAQ 10：区分 calculator 结果与完整安装重量

建议将 FAQ 10 的边界改成：

> The calculator estimates the cylindrical shell plus the two selected 2:1 elliptical heads. Its liquid weight is based on the full cylindrical shell volume as a conservative estimate. Saddles, nozzles, manways and other accessories must be added separately to obtain the installed empty weight. For the 3 m × 6 m × 8 mm carbon steel example, the calculator result is approximately 4,514 kg empty and 46,925 kg with water on a full-shell basis.

前提：`4,514 kg` 与 `46,925 kg` 必须由工程负责人在核验 963 kg 后确认；未确认时不得应用该候选。

### 2.4 明确附件与支撑件不包含

建议在所有 total-weight 说明附近保持以下边界：

> The calculated total excludes nozzles, manways, reinforcing pads, saddles, skirts, ladders, platforms, insulation supports and internal trays.

不新增附件重量百分比作为“标准”；当前 2–5% 只能是页面已有经验提示，不得改写成保证值。

### 2.5 不修改的字段

以下字段继续冻结，不提交文案 Diff：

```text
formula.expression
formula.unit
formula.explanation
inputs
result
tests
visualization
```

其中 `formula.explanation` 当前表达与实际 expression 一致；即使 `content.sections` 文案有冲突，也不能借机修改冻结字段。

## 3. 修改理由

1. Section 1 的 “add head weight separately” 会直接导致用户重复加算，属于高优先级内容一致性缺陷。
2. 890 kg 与 963 kg 的冲突会降低工程可信度，必须由负责人基于同一几何假设判定。
3. FAQ 10 将 saddles 与 calculator result 混在一起，可能让 fabrication、lifting 与 foundation 用户误读结果边界。
4. 本提案只修文字一致性，不改变公式、输入、输出、材料或单位。

## 4. 搜索意图依据

- `tank weight calculator`、`steel tank weight calculator` 与 `water tank weight calculator` 属于 calculator intent，用户需要明确结果包含哪些构件。
- `tank weight calculation formula` 已有位置 3.00 的表现，说明页面应强化公式与计算边界的一致解释。
- `vessel weight calculator` 可能包含 complete vessel / installed weight 意图，页面必须说明 accessories 是否包含。
- 上述查询样本不是 Page × Query 数据，不能证明全部来自该页面，也不能用于承诺修改后的排名或 CTR。

## 5. 工程准确性依据

- expression 明确自动加入 structure 2/3/4 的 head/cone plate。
- expression 明确 liquid 使用 cylindrical shell volume。
- expression 明确不含 nozzles、manways、saddles、skirts、internal supports。
- 两个 8 mm 2:1 heads 的页面公式复算约为 963 kg；890 kg 与 963 kg 的差异尚未有可追溯来源。
- 因此只批准“文字与已知 expression 对齐”的候选；所有数字修订等待工程负责人核验。

## 6. 涉及文件

未来获批后仅可修改：

```text
content/calculators/tank-weight-calculator.json
```

且仅限：

```text
content.sections[*].heading/body
content.faq[*].q/a
content.introduction
inputs[*].hint
```

不得修改：

```text
src/components/calculator/**
src/app/tools/[slug]/page.tsx
src/lib/calculator/**
data/materials.json
任何 Schema 或 License 输出
```

## 7. 风险等级

```text
RISK = MEDIUM
```

原因：

- 页面虽然是 Protected，但目标文字直接解释计算结果。
- 890 vs 963 的差异涉及工程事实，不能用 SEO 文案判断。
- 公式冻结不代表现有 FAQ 数字自动正确；必须逐项核验。
- 任何 result label、输出数量或 input definition 变化都会超出本提案范围。

## 8. 测试要求

未来若获批文案 Diff，至少执行：

```text
npm run test:calculators
npm run build
git diff --check
```

并检查：

- 7 个测试场景全部通过，数值与修改前一致。
- Structure 1–4 的显示结果不变。
- 输入、默认值、最小值、选项 value 不变。
- material density 与审批门禁不变。
- units/validation/result display 行为不变。
- 页面 HTML 中 FAQ、section 文字和计算结果一致。
- PDF 计算结果保持不变；无法验证时继续标记 `UNKNOWN`。
- 修改前后保护文件 SHA-256 对照 MATCH；`content/calculators/tank-weight-calculator.json` 将因获批文案变化产生新的 Hash，必须建立新的审批基线，其他计算引擎/材料 Hash 必须 MATCH。
- Lint 只做新增问题检查，不执行 `eslint --fix`。

## 9. 回滚方案

- 每个 section/FAQ 使用独立字段级 hunk，禁止整文件替换。
- 若 890/963 未获工程确认，只回滚对应数字或暂缓整个 Section 2 修改。
- 保留修改前后 JSON、页面 HTML、截图、测试日志和 SHA-256 快照。
- 不执行 commit、push、PR、merge 或部署，除非另行获得授权。

## 10. 审批建议

```text
RECOMMENDATION = APPROVE TEXT-CONSISTENCY DIFF PREPARATION ONLY
BLOCKER = ENGINEERING DECISION REQUIRED FOR 890 KG VS 963 KG
FORMULA_CHANGE = NOT PROPOSED
OUTPUT_CHANGE = NOT PROPOSED
TANK_WEIGHT_CONTENT_IMPLEMENTATION = PENDING APPROVAL
```

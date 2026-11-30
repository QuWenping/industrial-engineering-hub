# TANK WEIGHT PROTECTED SCOPE

- 页面：`/tools/tank-weight-calculator`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：正式工作区源码、Tank Weight JSON、计算器引擎与 Batch 0 验收哈希。
- 审核状态：`READ-ONLY PROTECTED SCOPE VERIFIED`
- 代码修改：`NOT AUTHORIZED / NOT EXECUTED`

## 1. 冻结声明

```text
FORMULAS = FROZEN
CALCULATION_LOGIC = FROZEN
INPUT_DEFINITIONS = FROZEN
OUTPUT_DEFINITIONS = FROZEN
MATERIAL_DATA = FROZEN
UNIT_CONVERSION = FROZEN
INPUT_VALIDATION = FROZEN
OUTPUT_CALCULATION = FROZEN
DEFAULT_MATERIALS = FROZEN
PDF_CALCULATION_RESULTS = FROZEN
```

本任务没有修改以上任何内容。任何涉及这些范围的改动必须单独提交负责人审批，不能借 SEO 文案修改自动带入。

## 2. 计算器 JSON 冻结区域

文件：`content/calculators/tank-weight-calculator.json`

| 区域 | 当前行范围（复核时） | 处理状态 |
|---|---:|---|
| `formula.expression` / `unit` / `explanation` | 12-16 | FROZEN；说明文字如需修订必须单独审批 |
| `inputs` | 17-88 | FROZEN |
| `result` | 89-93 | FROZEN |
| `tests` | 214-305 | FROZEN；不得为通过测试改产品逻辑 |

当前 expression 的实际语义：

- 计算圆柱壳板重。
- Structure 2 自动加入一个 2:1 elliptical top head。
- Structure 3 自动加入 60° conical bottom。
- Structure 4 自动加入两个 2:1 elliptical heads。
- Liquid weight 按 `pi × (D/2)^2 × H × liquid_density` 计算，仅使用圆柱壳体积。
- 不包含 nozzles、manways、saddles、skirts、internal supports 等。

上述语义不得在 Batch 1 中改变。

## 3. 允许提案但不自动实施的内容

仅在负责人另行批准后，以下内容可以进入独立 Diff：

- `content.introduction` 的说明文字。
- `content.faq` 中非计算结果的解释性文案。
- `content.sections[*].body` 中与实际公式一致的文字修订。
- 输入字段的 hint 文案，但不得改变字段 ID、类型、默认值或验证规则。
- 页面 Title / Meta 的审计提案，但不得应用。
- Related 内链提案，不得改变 link 数量、href 语义或顺序。

若文案修改需要改变 `result.label`、输出数量、输入类型、默认值或计算表达式，必须升级为新的保护范围审批，不属于普通内容修订。

## 4. 受保护文件与 SHA-256

| 文件 | SHA-256 | 保护理由 |
|---|---|---|
| `content/calculators/tank-weight-calculator.json` | `83859e4bc93ae450d5cbee0d5743206892c800ae1cf40c51577913d5b53934c6` | 公式、输入、输出、材料、测试 |
| `src/lib/calculator/engine.ts` | `71ea64d4416a63b7d2336fb29d027dd12b5001b2740d74d39698e31ea118ab53` | 计算引擎 |
| `src/lib/calculator/units.ts` | `d968d0a5d98b364ad50327052dffc35b4e4c14495eb8f069a17ae573c47c939e` | 单位换算 |
| `src/lib/calculator/validation.ts` | `b8c03375b8441f7b37ca2fdc8d41b48ff4b90f7b85dac5068b64af5c7e414b77` | 输入验证 |
| `src/lib/calculator/materials.ts` | `6b4917202596b41bc02d9006a3f798bfcf3c511d4c92c6bfe6682a3ae7b6e516` | 材料读取与默认值 |
| `data/materials.json` | `efad10e4e47b0e25acbbf0968611954e98cd533e106c8a67dcae5f535e8af054` | 材料物性数据 |
| `src/components/calculator/ResultDisplay.tsx` | `3d3d0244beddc74a1fde7d11296e6e5c0facd5ad4e56f2b2ffa61f0a9417c9a0` | 结果展示 |
| `src/components/calculator/InputField.tsx` | `13ddaa722e3e2f63c843de24c90e334e7a98d7e5fd01413decb2b5be7cc8294f` | 输入展示 |
| `src/app/tools/[slug]/page.tsx` | `02257c4ae85a1a1915408eb12241397808d6d676523109a7b9488940905d6e6f` | 共享计算器路由；含 Batch 0 已验收改动 |
| `src/components/seo/SEO.tsx` | `1364ae154df4ea9cc81f65d38b26ee732ca64285d2704380e70a0eada4010c17` | 全站 Title/Meta 策略 |

以上哈希为当前实测值，并与 Batch 0 验收基线 MATCH。最终实施前后必须再次对照。

## 5. 当前测试基线

| 项目 | 当前证据 | 结论 |
|---|---|---|
| `npm run test:calculators` | 72 passed / 0 failed / 0 errors | PASS |
| Tank Weight test scenarios | JSON 内 7 个场景，全部包含在 calculator suite | PASS |
| `npm run build` | 210/210 static pages | PASS |
| `git diff --check` | 无输出，退出码 0 | PASS |
| Lint | 112 errors / 89 warnings，历史基线 | 未新增；不得表述为全项目 PASS |
| PDF result regression | 未执行实际浏览器 PDF 下载/对比 | UNKNOWN |

任何获批修改后，至少重新运行：

```text
npm run test:calculators
npm run build
git diff --check
```

并重新核验本文件中的保护资产 SHA-256。若测试无法证明 PDF 计算结果不变，必须继续标记 `UNKNOWN`，不得宣称通过。

## 6. 禁止事项

- 修改公式或计算表达式。
- 修改输入参数定义、默认值或验证规则。
- 修改结果数量、结果标签语义或单位。
- 修改材料密度或材料审批状态。
- 修改单位换算。
- 为通过测试修改测试场景或产品逻辑。
- 修改共享 `src/app/tools/[slug]/page.tsx` 或 `SEO.tsx`。
- 自动拆分 Empty / Filled 结果。
- 执行 commit、push、PR、merge 或生产部署。

## 7. 保护结论

```text
TANK_WEIGHT_PROTECTED_SCOPE = VERIFIED
PROTECTED_HASHES = MATCH
FORMULAS = FROZEN
CALCULATION_LOGIC = FROZEN
MATERIAL_DATA = FROZEN
UNIT_CONVERSION = FROZEN
INPUT_VALIDATION = FROZEN
OUTPUT_CALCULATION = FROZEN
PDF_CALCULATION_RESULTS = FROZEN
```
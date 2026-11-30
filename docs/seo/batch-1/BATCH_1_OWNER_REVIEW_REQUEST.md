# BATCH 1 OWNER REVIEW REQUEST

# READY FOR OWNER REVIEW

- 生成日期：2026-11-30（Asia/Shanghai）
- 任务书：`Batch0最终验收与Batch1气动任务书V1.0.txt`
- 正式工作区：`E:\Projects\industrial-engineering-hub-seo`
- Branch：`main`
- HEAD：`e14d8a7ca31c843097f0cdcd6622cb8695b059e3`
- 当前性质：只读验收、基线审计、优化提案
- 代码修改：`NOT AUTHORIZED / NOT EXECUTED`
- Git 写操作：`NOT AUTHORIZED / NOT EXECUTED`
- 生产部署：`NOT AUTHORIZED / NOT EXECUTED`

## 1. 执行结论

Batch 0 的 PATCH A、PATCH B、PATCH D 已完成实施并通过验收；PATCH C 继续 Deferred。Batch 1 两个页面的基线、GSC、关键词观察组、保护范围与优化提案已完成，等待负责人决定是否进入精确 Diff 阶段。

```text
BATCH_0_IMPLEMENTATION = COMPLETE
BATCH_0_VERIFICATION = PASS
BATCH_0_PATCH_C = DEFERRED
BATCH_0_COMMIT = NOT AUTHORIZED
BATCH_0_DEPLOY = NOT AUTHORIZED

BATCH_1_BASELINE = COMPLETE
DIESEL_AUDIT = COMPLETE
TANK_WEIGHT_AUDIT = COMPLETE
PROPOSALS = READY FOR OWNER REVIEW
DIESEL_IMPLEMENTATION = PENDING APPROVAL
TANK_WEIGHT_IMPLEMENTATION = PENDING APPROVAL
BATCH_1_COMMIT = NOT AUTHORIZED
BATCH_1_DEPLOY = NOT AUTHORIZED
```

## 2. Batch 0 最终验收

| 项目 | 结果 | 说明 |
|---|---|---|
| PATCH A Safe Markdown | PASS | 16/16 测试通过 |
| PATCH D Related Resolver | PASS | 19/19 测试通过；525 anchors 保留 |
| PATCH B 56-page Title | PASS | 56/56 白名单变化；126/126 排除页保持 |
| Calculator suite | PASS | 72/72 |
| Build | PASS | 210/210 static pages |
| `git diff --check` | PASS | 无空白错误 |
| Lint delta | PASS | 历史基线 112 errors / 89 warnings；本轮新增 0/0 |
| PATCH B report SHA-256 | MATCH | `68ed6159a9d737ac692ef00d37746e00d4ea7aecefb89d6c46db057c1ba34f5c` |
| PATCH C Dataset / License | DEFERRED | 未修改 Dataset、License 或授权声明 |

注意：Lint 结论只能表述为“相对历史基线无新增错误/警告”，不能表述为全项目 Lint PASS。

详细报告：

```text
docs/seo/batch-0/BATCH_0_FINAL_ACCEPTANCE.md
```

## 3. Git 与风险状态

当前 `git status --short --untracked-files=all` 为 17 项：

- 14 项 Batch 0 已验收实现变更。
- 1 项 Batch 0 测试结果证据。
- 2 项 Batch 1 线上 HTML 证据。

核验结果：

```text
Staged files = 0
git diff --check = PASS
git diff --cached --check = PASS
SEO.tsx = UNCHANGED
Unexpected product-code changes = 0 observed in the reviewed status
```

本任务没有执行 reset、clean、checkout、restore、stash、commit、push、PR、merge 或 deploy。正式工作区未切换分支、未重建、未覆盖其他 Agent 工作。

## 4. Batch 1 交付物

```text
docs/seo/batch-1/
├── BATCH_1_BASELINE.md
├── BATCH_1_GIT_BASELINE.md
├── BATCH_1_GSC_BASELINE.csv
├── BATCH_1_KEYWORD_TRACKING.csv
├── DIESEL_PAGE_AUDIT.md
├── TANK_WEIGHT_PAGE_AUDIT.md
├── TANK_WEIGHT_PROTECTED_SCOPE.md
├── BATCH_1_OWNER_REVIEW_REQUEST.md
├── evidence/
│   ├── LIVE_DIESEL_BASELINE.html
│   └── LIVE_TANK_WEIGHT_BASELINE.html
└── proposals/
    ├── DIESEL_TITLE_PROPOSAL.md
    ├── DIESEL_CONTENT_PROPOSAL.md
    ├── DIESEL_INTERNAL_LINK_PROPOSAL.md
    ├── TANK_WEIGHT_UX_PROPOSAL.md
    └── TANK_WEIGHT_CONTENT_PROPOSAL.md
```

## 5. GSC 基线

30 天窗口：2026-10-26 至 2026-11-24。

| Scope | Clicks | Impressions | CTR | Position | Status |
|---|---:|---:|---:|---:|---|
| Site — Pages | 208 | 27,045 | 0.769% | UNKNOWN | Complete aggregate |
| Site — Dates | 208 | 26,824 | 0.775% | UNKNOWN | Complete aggregate |
| Site — Queries | 22 | 9,791 | 0.225% | UNKNOWN | 1,000-row sample |
| Diesel | 27 | 8,478 | 0.320% | 8.12 | Page row |
| Tank Weight | 67 | 3,416 | 1.960% | 5.60 | Page row |

```text
GSC-AGG-30D-221 = PENDING
```

Pages 与 Dates 的展示差异为 221。现有证据不足以解释该差异，本次没有将其标记为已解释。国家、设备、Page × Query 数据仍为 `UNKNOWN`，不得视为 0。

关键词观察组包含 17 个候选词，全部保持：

```text
Mapping Status = Candidate mapping
Audit Status = DRAFT - READ-ONLY
```

未观测词使用 `UNOBSERVED`，没有写成零需求，也没有升级为 L3 verified。

## 6. Diesel 结论

### 6.1 默认 Title

```text
DIESEL_TITLE_DEFAULT = MAINTAIN
```

当前 Title、H1 与主查询高度一致。含品牌长度 92 字符只作为人工复核提示，不构成自动改写或截断理由。3 个候选 Title 已记录，但没有批准、没有应用。

### 6.2 内容问题

- 数据状态：`SOURCE_NOT_VERIFIED`。
- 正文提及 EN 590、ASTM D975、EN 14214，但缺少统一版本、范围、测试温度、试验方法、来源和核验日期。
- FAQ 的 `SG 0.82–0.845` 与 `API 36–38` 组合按页面公式复算不一致：SG 0.82 约 41.06°API，SG 0.845 约 35.95°API。
- 不得由 Codex 自行修改物性数值；必须由工程负责人提供来源与最终口径。

### 6.3 内链候选

| Candidate | Target | Proposed anchor | Status |
|---|---|---|---|
| D-L1 | `/guides/tank-design-basics` | `tank and vessel design basics` | Pending individual approval |
| D-L2 | `/guides/pump-selection-guide` | `pump selection guide` | Pending individual approval |
| D-L3 | `/guides/pressure-drop-pipes` | `pipe pressure drop calculation guide` | Conditional / pending |

三个目标文件均真实存在。没有为数量目标添加链接，没有修改现有 href、related 顺序或链接数量。

### 6.4 Diesel 实施建议

```text
RECOMMENDATION = HOLD CONTENT APPLICATION PENDING SOURCE EVIDENCE
TITLE = MAINTAIN
META = MAINTAIN FOR NOW
FAQ_SCHEMA = DO NOT ADD IN THIS PASS
DATASET = DEFERRED
```

## 7. Tank Weight 结论

Tank Weight 继续为 Protected：

```text
FORMULAS = FROZEN
CALCULATION_LOGIC = FROZEN
INPUT_DEFINITIONS = FROZEN
OUTPUT_DEFINITIONS = FROZEN
MATERIAL_DATA = FROZEN
UNIT_CONVERSION = FROZEN
INPUT_VALIDATION = FROZEN
OUTPUT_CALCULATION = FROZEN
PDF_CALCULATION_RESULTS = FROZEN
```

### 7.1 主要发现

- Result label 为 `Total Weight (shell + water)`，但 Liquid Density 可由用户输入任意液体密度。
- Introduction/Title 表达的 “Empty & Filled” 与 JSON 单一 total result 存在表达差异；不批准直接拆分结果。
- Section 1 写“head weight 需另加”，与 expression 自动加入 head/cone plate 的事实冲突。
- Liquid weight 只按圆柱壳体积计算，不含 head/cone 内部液体。
- Horizontal 选项使用 full-shell 保守液体体积，但提示不够突出。
- Section 2 的 two-head 约 `890 kg` 与 Section 7/FAQ 10 的 `963 kg` 不一致，必须由工程负责人核验。
- 所有保护文件 SHA-256 在审计时均 MATCH。

### 7.2 Tank Weight 实施建议

```text
RECOMMENDATION = APPROVE COPY-ONLY DIFF PREPARATION ONLY
RESULT_SPLIT = NOT RECOMMENDED
FORMULA_CHANGE = NOT PROPOSED
OUTPUT_CHANGE = NOT PROPOSED
MATERIAL_CHANGE = NOT PROPOSED
SCHEMA_CHANGE = NOT PROPOSED
```

## 8. 需要负责人作出的决定

请在进入下一阶段前逐项决定：

1. **Diesel 数据来源**：是否指定工程负责人提供可核验的标准版本、范围、测试条件、来源与核验日期？
2. **SG/API 冲突**：选择“采用来源给出的两套范围”“仅保留 SG + 公式”或“删除具体 API 范围”中的哪一项？
3. **Diesel 通用范围说明**：是否批准不含新数值的通用说明文案？
4. **Diesel 内链**：D-L1、D-L2、D-L3 是否分别批准生成精确 Diff？如批准，是否接受建议锚文本？
5. **Diesel Meta**：是否继续 Maintain，待来源治理完成后再审？
6. **FAQ Schema**：是否明确继续不新增 `FAQPage`，避免与 Dataset/License 治理交叉？
7. **Tank Weight 文案**：是否批准只修改 introduction、hint、section、FAQ 等说明字段，并继续冻结 formula/result/inputs/tests？
8. **Tank 数字冲突**：890 kg 与 963 kg 由谁给出最终工程裁定？在裁定前是否保持现状？
9. **Tank Title/Meta**：是否继续 Maintain 并单独审核，不纳入本轮内容 Diff？
10. **下一阶段授权**：是否批准为 Diesel 和/或 Tank Weight 生成精确 Diff 与测试方案；当前不批准实际应用补丁。

## 9. 推荐审批路径

### 推荐方案：先关工程数据，再做内容 Diff

1. 负责人先关闭 Diesel 来源与 SG/API 决策，以及 Tank 890/963 决策。
2. Codex 仅生成获批字段的精确 Diff、文件清单、保护资产 Hash 对照和测试方案。
3. 负责人第二次审批后才应用补丁。
4. 应用后重新执行 calculator、build、diff check 和页面 HTML 检查。
5. 观察期内保持 `GSC-AGG-30D-221 = Pending`，不因短期波动自动回滚或宣称成功。

### 不推荐

- 为了 60 字符阈值自动改 Diesel 或 Tank Title。
- 为了增加内链数量批量插入 Guide 链接。
- 直接拆分 Tank Empty/Filled 结果。
- 用 SEO 理由补写柴油标准、来源或物性数值。
- 将历史 Lint 基线写成全项目 PASS。
- 将 17 个关键词升级为 verified。
- 将 221 展示差异写成 explained。

## 10. 审批请求

请负责人在以下选项中选择：

```text
[ ] APPROVE exact Diff preparation only for Diesel content
[ ] APPROVE exact Diff preparation only for Diesel internal links D-L1 / D-L2 / D-L3
[ ] APPROVE exact Diff preparation only for Tank Weight copy fields
[ ] HOLD all implementation pending engineering evidence
[ ] REQUEST additional data or analysis
```

无论选择哪一项，本次授权的默认上限仍是：

```text
CODE_MODIFICATION = NOT AUTHORIZED
GIT_COMMIT = NOT AUTHORIZED
GIT_PUSH = NOT AUTHORIZED
PR = NOT AUTHORIZED
MERGE = NOT AUTHORIZED
PRODUCTION_DEPLOY = NOT AUTHORIZED
```

---

**最终状态：READY FOR OWNER REVIEW**

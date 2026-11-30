# DIESEL TITLE PROPOSAL

- 页面：`/materials/diesel`
- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：线上 HTML、`content/materials/diesel.mdx`、GSC 30 天查询样本。
- 审核状态：`DRAFT - PENDING OWNER REVIEW`
- 应用状态：`NOT APPLIED`
- 默认建议：`Maintain current title`

## 1. 当前内容

```text
Source title: Density of Diesel: 840 kg/m³ at 20°C — Unit Conversion Table
Rendered title: Density of Diesel: 840 kg/m³ at 20°C — Unit Conversion Table | Industrial Engineering Studio
Source-title length: 60 characters
Rendered length: 92 characters
H1: same as source title
```

Meta Description：

```text
Density of diesel is 840 kg/m³ at 20°C (0.84 g/cm³, 52.4 lb/ft³). EN590 allows 820-845 kg/m³ at 15°C. The table covers 0-50°C in g/cm³, lb/ft³ and lb/US gal.
```

长度为 157 字符。

## 2. 修改后内容

**推荐方案：不修改。**

如果负责人未来要求测试候选标题，以下 3 项仅作为候选，不构成批准的 Diff，也不得自动截断：

| ID | Candidate Title（不含品牌） | 字符数 | 核心关键词 | 搜索意图 | 与原标题的差异 | 工程术语 | 预期改善 | 风险 |
|---|---|---:|---|---|---|---|---|---|
| D-T1 | `Diesel Density: 840 kg/m³ at 20°C - Unit Conversion Table` | 57 | Diesel Density、kg/m³、20°C、Unit Conversion | 密度参考 | 将 `Density of Diesel` 改为 `Diesel Density` | 保留 840 kg/m³、20°C | 更短、更前置常用词 | 可能轻微削弱原有长尾表达，收益没有证据 |
| D-T2 | `Density of Diesel Fuel: 840 kg/m³ at 20°C \| Unit Conversion Table` | 65 | Density of Diesel Fuel、kg/m³、20°C | 密度参考 | 新增 `Fuel` | 保留数值与温度 | 覆盖 `diesel fuel density` 变体 | 超过 60 字符阈值；与当前主查询不完全一致 |
| D-T3 | `Diesel Fuel Density at 20°C: 840 kg/m³ \| Units & Temperature Table` | 66 | Diesel Fuel Density、20°C、kg/m³ | 密度与单位参考 | 重排关键词并突出单位/温度 | 保留 20°C、kg/m³ | 可覆盖燃料与单位变体 | 最长；可能降低与原 H1 的完全一致性 |

所有候选都必须在负责人明确批准后才能生成页面级 Diff。不得修改共享 `SEO.tsx`，不得为了 60 字符硬性截断。

## 3. 修改理由

当前 Title：

- 与 H1 完全一致。
- 主关键词 `Density of Diesel` 明确。
- 保留参考值 `840 kg/m³`、温度 `20°C` 和 `Unit Conversion Table`。
- 与 GSC 主查询意图高度匹配。

当前没有 Page × Query 数据、SERP 竞品证据或 CTR 实验证明必须更换 Title。因此默认结论是 Maintain，而不是为了字符数改变。

## 4. 搜索意图依据

GSC 30 天查询样本中：

- `density of diesel`：1,463 impressions，Position 8.13。
- `diesel density`：1,217 impressions，Position 8.10。
- `density of diesel fuel`：164 impressions，Position 8.90。
- `what is the density of diesel`：152 impressions，Position 9.05。

当前标题直接覆盖前两个主查询，并覆盖 840 kg/m³、20°C、单位转换等辅助意图。候选 T2/T3 只增加 `Fuel` 变体覆盖，但没有证据表明替换主标题会提高 CTR。

## 5. 工程准确性依据

- 当前 Title 中的 `840 kg/m³ at 20°C` 与页面现有参考值一致。
- `Unit Conversion Table` 与页面的 kg/m³、g/cm³、lb/ft³、lb/US gal 转换内容一致。
- 候选不得新增标准版本、温度范围或未核实数值。
- Title 不负责表达全部标准范围；范围与来源问题应在内容提案中处理。

## 6. 涉及文件

预期文件（仅在未来获批时）：

```text
src/lib/seo/approved-title-overrides.ts
```

不得修改：

```text
src/components/seo/SEO.tsx
content/materials/diesel.mdx
```

`approved-title-overrides.ts` 是 Batch 0 已建立的页面级白名单机制；Diesel 是否加入该白名单必须由负责人单独决定。

## 7. 风险等级

```text
RISK = LOW TO MEDIUM
```

主要风险：

- 改变已匹配主查询的标题反而降低搜索意图一致性。
- 60 字符不是硬性规则，机械缩短可能损失关键词。
- 共享 SEO 组件若被改变会扩大为全站风险，因此明确禁止。

## 8. 测试要求

如果未来批准某个候选，至少执行：

```text
npm run test:seo-title
npm run build
npm run test:calculators
git diff --check
```

并验证：

- Diesel 的 HTML Title、OG Title、Twitter Title 全部按批准候选输出。
- H1 不被意外修改。
- 其他 181 个页面 Title 不变。
- 60 字符仅作提示，不触发自动截断。
- 受保护资产 SHA-256 仍 MATCH。

## 9. 回滚方案

- 仅回滚 Diesel 的单页 override，不改共享 `SEO.tsx`。
- 回滚后重新构建并确认 Title 恢复为当前源 Title。
- 保留修改前后 HTML 快照和测试日志。
- 不执行 commit、push 或部署。

## 10. 审批结论

```text
RECOMMENDATION = MAINTAIN
CANDIDATE_COUNT = 3
AUTO_TRUNCATION = NOT ALLOWED
TITLE_IMPLEMENTATION = PENDING APPROVAL
```
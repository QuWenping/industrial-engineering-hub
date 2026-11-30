# BATCH 1 GIT BASELINE

- 生成日期：2026-11-30（Asia/Shanghai）
- 数据来源：正式工作区只读 Git 命令、文件 SHA-256 实测、Batch 0 已验收基线。
- 审核状态：`READ-ONLY GIT BASELINE COMPLETE`
- 本次 Git 操作：`NONE`

## 1. 正式工作区

```text
Path   = E:\Projects\industrial-engineering-hub-seo
Branch = main
HEAD   = e14d8a7ca31c843097f0cdcd6622cb8695b059e3
Remote = QuWenping/industrial-engineering-hub
```

读取 Git 时仅使用一次性命令参数：

```powershell
$p='E:\Projects\industrial-engineering-hub-seo'
$safe=($p -replace '\\','/')
git -c "safe.directory=$safe" -C $p status --short --untracked-files=all
```

未修改全局 `safe.directory`，未执行 reset、clean、checkout、restore 或 stash。

## 2. 审计开始时 Git 状态

```text
Staged files = 0
Status entries = 17
Tracked diff = 7 files, 124 insertions, 51 deletions
git diff --check = PASS
git diff --cached --check = PASS
SEO.tsx status = unchanged
```

`git diff --stat`：

```text
 package.json                      |  3 ++
 src/app/disclaimer/page.tsx       | 14 +++++++-----
 src/app/guides/[slug]/page.tsx    | 32 +++++++++++++---------
 src/app/materials/[slug]/page.tsx | 32 +++++++++++++---------
 src/app/projects/[slug]/page.tsx  | 18 +++++++-------
 src/app/services/[slug]/page.tsx  | 18 +++++++-------
 src/app/tools/[slug]/page.tsx     | 58 +++++++++++++++++++++++++++++-------
 7 files changed, 124 insertions(+), 51 deletions(-)
```

## 3. 14 项 Batch 0 预期实现变更

以下 7 项已跟踪修改和 7 项未跟踪新增文件，属于已验收的 PATCH A/B/D 实施结果：

```text
 M package.json
 M src/app/disclaimer/page.tsx
 M src/app/guides/[slug]/page.tsx
 M src/app/materials/[slug]/page.tsx
 M src/app/projects/[slug]/page.tsx
 M src/app/services/[slug]/page.tsx
 M src/app/tools/[slug]/page.tsx
?? scripts/test-approved-title-overrides.ts
?? scripts/test-related-resolver.ts
?? scripts/test-safe-markdown.tsx
?? src/components/content/SafeCalculatorMarkdown.tsx
?? src/components/content/safe-markdown-core.tsx
?? src/lib/seo/approved-title-overrides.ts
?? src/lib/seo/related-links.ts
```

## 4. 额外证据输出

审计开始时另有 3 项只读证据，不属于产品代码变更：

```text
?? docs/seo/batch-0/evidence/BATCH0_TEST_COMMAND_RESULTS.json
?? docs/seo/batch-1/evidence/LIVE_DIESEL_BASELINE.html
?? docs/seo/batch-1/evidence/LIVE_TANK_WEIGHT_BASELINE.html
```

本任务随后新增的审计 Markdown/CSV 同样是文档证据，不应与 Batch 0 的 14 项实现变更混合。

## 5. 受保护资产 SHA-256 复核

| 文件 | 当前 SHA-256 | 状态 |
|---|---|---|
| `src/components/seo/SEO.tsx` | `1364ae154df4ea9cc81f65d38b26ee732ca64285d2704380e70a0eada4010c17` | MATCH |
| `content/materials/diesel.mdx` | `81a87ad7cf805733fc3a3eeb66e1ba7aa29f2bcd20a196f7e63452532db3abee` | MATCH |
| `content/calculators/tank-weight-calculator.json` | `83859e4bc93ae450d5cbee0d5743206892c800ae1cf40c51577913d5b53934c6` | MATCH |
| `src/app/materials/[slug]/page.tsx` | `7569133c5394dee04f0c7cf2e7ae4f4a1a7b4c65810fc30f6d2e51564e6d7c3d` | MATCH |
| `src/app/tools/[slug]/page.tsx` | `02257c4ae85a1a1915408eb12241397808d6d676523109a7b9488940905d6e6f` | MATCH |
| `src/lib/calculator/engine.ts` | `71ea64d4416a63b7d2336fb29d027dd12b5001b2740d74d39698e31ea118ab53` | MATCH |
| `src/lib/calculator/units.ts` | `d968d0a5d98b364ad50327052dffc35b4e4c14495eb8f069a17ae573c47c939e` | MATCH |
| `src/lib/calculator/validation.ts` | `b8c03375b8441f7b37ca2fdc8d41b48ff4b90f7b85dac5068b64af5c7e414b77` | MATCH |
| `src/lib/calculator/materials.ts` | `6b4917202596b41bc02d9006a3f798bfcf3c511d4c92c6bfe6682a3ae7b6e516` | MATCH |
| `data/materials.json` | `efad10e4e47b0e25acbbf0968611954e98cd533e106c8a67dcae5f535e8af054` | MATCH |
| `src/components/calculator/ResultDisplay.tsx` | `3d3d0244beddc74a1fde7d11296e6e5c0facd5ad4e56f2b2ffa61f0a9417c9a0` | MATCH |
| `src/components/calculator/InputField.tsx` | `13ddaa722e3e2f63c843de24c90e334e7a98d7e5fd01413decb2b5be7cc8294f` | MATCH |

以上哈希与 Batch 0 验收时记录的对应保护基线一致。`SEO.tsx` 未出现在 Git 状态中，共享 Title 策略未改变。

## 6. 保护边界

本次不得：

- 修改任何产品代码、Metadata、正文或配置。
- 修改 Tank Weight 公式、计算逻辑、输入/输出定义、单位换算或材料密度。
- 修改 Diesel 材料数值或未核实来源。
- 修改 Dataset、License、Schema 或 Sitemap。
- 执行 commit、push、PR、merge 或生产部署。
- 清理或重新格式化工作区。

## 7. Git 结论

```text
GIT_WORKTREE_REVIEW = PASS
PATCH_A_B_D_CHANGES = PRESERVED
PROTECTED_ASSET_HASHES = MATCH
UNEXPECTED_PRODUCT_CODE_CHANGE = NONE DETECTED
GIT_COMMIT = NOT EXECUTED
GIT_PUSH = NOT EXECUTED
PRODUCTION_DEPLOY = NOT EXECUTED
```
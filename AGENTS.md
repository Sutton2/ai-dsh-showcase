# AGENTS.md — ai-dsh-showcase

仓库维护规则（面向 agent）。仓库根：`/Users/yang/workspace/teaching/ai_intro/ai-dsh-showcase`（2026-12-03 用户确认移入 ai_intro 工作区内，作为嵌套独立 git 仓库；工作区根仍不做 git 管理）。公开 GitHub Pages 静态画廊：AI Introduction 课程作业展（`creative` = AI 创意项目，`dsh` = 我的 DeepSeek Harness）。

## 契约与设计依据（先读）

- 接口契约：`docs/CONTRACT.md` —— 写 scope 表、`works/<id>/meta.json` 字段、构建流程、模板槽、卡片 HTML 与设计 token 都在契约里定义；实现前必读。
- 设计依据：`.taste-skill/notes.md`（文案 deck 全文）与 `.taste-skill/direction.json`（方向单）。该目录为本地参考，**不入库**。
- 设计规则：`design-taste-frontend` skill（house rules）。
- 提交指南：`docs/SUBMISSION.md`（学生-facing 详细版：DSH/网页/gh CLI 三路线、meta 示例、CI 对照、撤下）；README 放摘要与链接。
- 学习通作业正文**不在本仓库**：由 xxt-classroom 插件按课程班级对象管理草稿与作业库写入（~/.dsh-classroom/）； interim 源文暂存课程工作区 `ai_intro/courses/ai-introduction/作业/`（本地不发布）。写入与发放须教师确认。
- 课程名对外统一为 `AI Introduction（人工智能概论）`（2026-12-03 用户确认）；本科/硕士是同一门课的两个层次，不再并列两个课程名。

## 写 scope（互不重叠）

| 路径 | 负责人 |
| --- | --- |
| `site/index.html`、`site/assets/styles.css`、`site/assets/main.js` | strong-worker |
| `scripts/build.py`、`.github/workflows/pages.yml`、`works/**` | standard-worker |
| `README.md`、`AGENTS.md`、`.gitignore`、teaching 根 AGENTS.md 登记 | light-worker |
| `site.config.json`、`assets/**`、`.taste-skill/**`、`docs/**`、集成与部署 | lead |

集成阶段 lead 可修改任何文件；worker 完成后不要越界改他人文件。

## 构建

```sh
python3 scripts/build.py
```

仅 Python 标准库，3.9+ 兼容；产物输出 `_site/`（可选 `--out DIR`、`--template PATH`）。

## 发布门禁

- `consent != true` 或 `draft == true` 的作品**不发布**：build 跳过并打印提示。
- 校验失败（缺必填字段、非法枚举值、entry 缺失、id 重复）→ build 非零退出并报错，**不发布**。修好数据再合并。

## 提交与审核（GitHub PR）

- 分支（2026-12-17 用户选定）：`template` 是空白模板（站点、脚本、指南，`works/` 为空），也是仓库默认分支；学生 fork 后从 `template` 起步建 `submit/<id>` 分支，这样提交分支里没有其他同学的作品。`main` = `template` + 已合并作品，是 PR 的目标分支，也是 Pages 的发布源。站点、脚本、指南的修改先提交到 `template`，再合并到 `main`。
- 学生提交走 PR：网页上传（fork → `template` 分支 → works/ 拖拽上传 → 新分支 → PR）或交给学生自己的 DSH 按 `docs/SUBMISSION.md` §2 指令流程执行（gh fork/clone/分支/push/PR）；仓库不提供提交脚本（2026-12-03 用户确认）；PR 模板同意声明必勾。
- 学生提交合并两样内容：`meta.json` 的 `repo`（GitHub 仓库地址）+ 作品目录里的网页静态文件（`entry` 默认 `index.html`）。工程源码与打包脚本留在学生自己的仓库，不进 PR。
- CI（`.github/workflows/validate.yml`）：以 `origin/template` 与 PR 头的 merge-base 为基线，只允许新增同一个 `works/<id>/` 目录内的文件（无删除/修改，不能散落在 `works/` 根下，一个 PR 一个作品目录）；`build.py --strict` 校验 consent、`assignment`、`repo` 格式、entry 存在性及网页文件白名单与体积上限（禁 exe/压缩包/脚本/隐藏文件/软链接/12 位学号文件名，单文件 ≤15MB、总量 ≤60MB）。
- 教师审核清单：同意声明与 meta consent 一致、authors 仅姓名、repo 为公开仓库且可访问、网页与文件名无学号等隐私信息、网页能打开；通过后合并 → 自动发布。
- 撤下：删作品目录并 push（站点与当前版本）；历史版本清理由教师另行处理，不向学生承诺「历史立即消失」。

## 隐私规则

- 不提交学号、班级名单、成绩、凭据（Cookie、token）等个人信息与敏感数据。
- `ai_intro` 工作区的课程材料（讲义、课件、点名册、教材资料等）**不得进入本仓库**；仓库只放展示站点与作品本身。
- `meta.json` 的 `authors` 只写姓名。

## 不提交的路径

`_site/`（构建产物）、`.taste-skill/`（本地设计参考）、`.tmp/`（临时文件）；另有 `.DS_Store`、`__pycache__/`、`*.pyc`。见 `.gitignore`。

## 图片来源登记

- 所有图片的许可与出处记录在 `assets/credits.json`。
- 新增任何图片前必须先在 `assets/credits.json` 登记来源与许可；许可不明或不可再分发的图片不入库。

## 部署

只走 GitHub Actions（`.github/workflows/pages.yml`）：push 到 `main` 自动构建发布。不要手动部署，不要提交 `_site/` 到仓库。

- **push 须逐批确认**（2026-12-03 用户规则）：本地修改与本地 commit 后，先向用户展示预览/diff；用户明确确认该批后才 `git push`。「用户提出修改」不等于授权发布；提问/诊断类请求只做评估与本地草案。

## 改契约

修改 `docs/CONTRACT.md` 时，必须同步 `scripts/build.py` 与模板（`site/index.html`）中受影响的实现，保证契约与实现一致。

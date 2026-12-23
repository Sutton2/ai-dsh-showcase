<p align="center">
  <img src="assets/banner.png" alt="AI Introduction 课程作业展：把仓库地址与网页内容通过 PR 合并进课程作品墙" width="100%">
</p>

# AI Introduction 课程作品展 · ai-dsh-showcase

AI Introduction（人工智能概论）课作业展，展出两类动手作业：**「AI 创意项目：从想法到作品」**（小组）与**「我的 DeepSeek Harness」**（个人定制 DSH、自制插件并做介绍页）。学生通过 **GitHub Pull Request** 把作业的 **GitHub 仓库地址**与**网页内容**一起合并进本仓库；经作者同意后仅署名姓名，在 GitHub Pages 静态画廊中公开展出。任课教师：洪洋。

## 作业与设计目标

两类作业覆盖本科与硕士（硕士作业名为「打造并介绍属于你的 DeepSeek Harness」，另含课堂介绍）：

1. **AI 创意项目（`assignment: creative`）**：围绕 AI Agent 完成可演示、可验收的工程，提供项目仓库与可直接打开的作品网页/演示介绍页
2. **我的 DeepSeek Harness（`assignment: dsh`）**：按需求定制插件/技能/MCP，用创造模式自制至少一个插件并测试，提供插件/定制仓库与配置介绍网页
3. **公开表达与审核交付物**：网页可直接浏览、不依赖本地绝对路径；仓库只放真实源码文件，不提交 exe、分卷压缩包
4. **诚实与隐私**：不含凭据、私人对话或学号；公开展出仅姓名，需作者同意（小组作品需全组同意）

**站点地址**：<https://yhong91.github.io/ai-dsh-showcase/>
**GitHub 仓库**：<https://github.com/yhong91/ai-dsh-showcase>

仓库有两个分支：`template` 是空白模板（站点、脚本、指南，`works/` 为空），也是仓库默认分支，学生 fork 后从它起步；`main` 是 `template` 加上已合并的全部作品，是 PR 的目标分支，合并后自动发布到站点。

## 作品形式

| 类型 | `type` 值 | 说明 |
| --- | --- | --- |
| 网页作品 | `html` | 网页目录（默认入口 `index.html`，可带相对路径的 CSS/JS/图片等网页静态资源）；随 PR 合并后直接托管在站点 |

**作业仓库**（项目源码、自制插件、打包脚本等）不放进作品目录，在 `meta.json` 的 **`repo`** 字段填写 GitHub 仓库地址，卡片上固定显示为「项目仓库」链接；之后仓库内容更新会直接体现在该仓库中。

## 如何提交（GitHub PR）

1. 把作业网页整理进一个作品文件夹，在文件夹内写一份 `meta.json`（原文件名若含学号须改为 `index.html` 并去除页内学号），必填字段如下：

| 字段 | 说明 |
| --- | --- |
| `assignment` | `creative`（AI 创意项目）或 `dsh`（我的 DeepSeek Harness） |
| `title` | 作品标题 |
| `authors` | 字符串数组，**仅姓名**（小组写全部组员，不写学号） |
| `level` | `undergrad`（本科）或 `grad`（硕士） |
| `type` | 固定 `html`（网页作品目录） |
| `repo` | **GitHub 仓库地址**（`https://github.com/...`，公开可访问） |
| `date` | 完成日期，`YYYY-MM-DD` |
| `summary` | 一句话简介，不超过 60 字 |
| `consent` | `true` 表示本人同意公开署名展出；**必须为 `true` 才会发布** |

2. 可选字段：`tags`、`entry`（入口 `.html` 文件相对路径，默认 `index.html`）、`thumbnail`（封面图：1:1、800×800、≤300KB）、`links`（额外链接，≤3 项，如演示视频）、`draft`、`demo`。`summary` 显示在作品卡片介绍行。
3. **只放网页文件**：作品目录只放网页静态资源（html/css/js/图片/字体/媒体等），不放 exe、zip 等压缩包或分卷、py/sh 等脚本或隐藏文件；单文件 ≤15MB、总大小 ≤60MB。这些门禁由本地校验与 CI 自动执行。
4. 从 `template` 分支新建一个 `submit/<id>` 分支，放入 `works/<id>/`，再向 `main` 分支提交 PR，以下方式任选（手动 gh CLI 命令见指南 §4）：
   - **网页上传（不需要 git）**：Fork 本仓库 → 切到 `template` 分支 → 进入 `works/` 目录 → Add file → Upload files，把整个作品文件夹拖进去（保留目录名）→ 提交到一个新分支 → 向本仓库 `main` 分支发起 Pull Request，按模板逐条勾选同意声明。
   - **交给 DSH（推荐）**：把 [docs/SUBMISSION.md](docs/SUBMISSION.md) §2 的「DSH 提交指令」复制给你的 DSH，它按流程校验、单卡预览、fork、推送并建 PR（需一次性 gh 登录）。
5. CI 自动检查（以上游 `template` 为基线）：PR 只新增一个 `works/<id>/` 目录，`meta.json` 的 `assignment`、`repo`、`consent` 与网页文件白名单校验全部通过。
6. **提交前预览**：`python3 scripts/preview.py <作品目录>` 生成自包含单卡预览（无需 fork、无需 build 整站）；确认后再 push。
7. 教师核对同意、`repo` 公开可访问、无学号隐私与网页可打开后合并，站点自动构建发布。

**详细分步指南**（DSH 代劳 / 网页上传 / gh CLI 三条路线、meta.json 示例、CI 失败对照、修改与撤下）：[docs/SUBMISSION.md](docs/SUBMISSION.md)。

## 隐私与同意

- 展出信息只有姓名，不出现学号、班级名单、成绩、凭据等个人信息；原作业文件名含学号须改名 `index.html` 并清除页内学号。
- 展出以作者本人同意为前提（`consent: true`；小组作品须全组同意）。
- 学生可以随时联系任课教师要求撤下：作品会从站点与仓库当前版本移除；历史版本的清理由教师另行处理。

## 版权

作品的著作权归学生作者本人。本站点仅作课程展示；转载作品请联系作者。

## 本地构建与部署

```sh
python3 scripts/build.py
```

构建产物输出到 `_site/`。推送（push）到 `main` 分支后，GitHub Actions 会自动构建并通过 GitHub Pages 发布。

## 关于示例条目

画廊当前不含示例条目，只展出真实学生作业。`demo` 字段保留供教师做格式演示（卡片标「示例」），启用前须教师确认。

## 图片 credit

照片：Arthur Burks viewing a display on the ENIAC computer（University of Michigan, CC BY 4.0）
照片：Mark I Perceptron（US Navy, public domain）
照片：Memory Drum, Powers-Samas（Museums Victoria, CC BY 4.0）
均 via Wikimedia Commons / Openverse。

## 目录结构

| 路径 | 内容 |
| --- | --- |
| `site/` | 站点模板与静态资源（`index.html`、`assets/`） |
| `scripts/build.py` | 静态构建与严格校验脚本（仅 Python 标准库） |
| `scripts/preview.py` | 单卡本地预览（自包含 HTML，不 build 整站、不发布） |
| `works/<id>/` | 每件作品一个目录，含 `meta.json` 与网页文件 |
| `assets/` | 站点图片与来源登记（`credits.json`） |
| `site.config.json` | 站点配置（标题、课程、作业分类、层次等） |
| `docs/CONTRACT.md` | 接口契约：目录、meta 格式、文件门禁与构建规则 |
| `docs/SUBMISSION.md` | 学生提交详细指南（三条路线、示例、CI 对照、撤下） |
| `.github/workflows/` | PR 校验与 GitHub Pages 自动部署 |
| `.taste-skill/` | 设计方向与文案笔记（本地参考，不入库） |

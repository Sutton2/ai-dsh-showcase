# 提交指南 · AI Introduction 作业展

课程：**AI Introduction（人工智能概论）**，本科与硕士两个层次。
仓库：https://github.com/yhong91/ai-dsh-showcase
站点：https://yhong91.github.io/ai-dsh-showcase/

本指南说明如何通过 **Pull Request（PR）** 把你的作业**仓库地址**和**网页内容**一起提交到课程作业展。教师审核合并后，网页直接托管在作业展站点，卡片上同时挂上你的「项目仓库」链接。

本展收集两类动手作业（在 `meta.json` 的 `assignment` 字段中二选一）：

| 作业 | `assignment` 值 | 形式与内容 |
| --- | --- | --- |
| **AI 创意项目：从想法到作品** | `creative` | 小组作业：围绕 AI Agent 完成可演示、可验收的工程，提交项目仓库地址与作品网页/演示介绍页 |
| **我的 DeepSeek Harness**（本科：打造属于你的 DeepSeek Harness；硕士：打造并介绍属于你的 DeepSeek Harness） | `dsh` | 个人作业：定制 DSH（插件/技能/MCP，创造模式自制至少一个插件并测试），做一份展示整体配置、自制插件与使用体验的介绍网页 |

提交统一走 **Pull Request（PR）**，三条路线任选其一：**A. 让 DSH 代劳（推荐）**、**B. GitHub 网页上传（零安装）**、**C. gh CLI 手动**。

仓库有两个分支，作用不同：

| 分支 | 内容 | 用途 |
| --- | --- | --- |
| `template` | 站点、脚本、指南，`works/` 为空 | **你从这里起步**：fork 后在 `template` 上建提交分支 |
| `main` | 模板 + 已合并的全部作品 | PR 的目标分支；合并后自动发布到站点 |

你的提交分支里没有其他同学的作品；不要把 `main` 当作起点。

---

## 0. 开始前：同意与隐私（必读）

作业展是**公开**的：任何人可以看到站点、网页与仓库。提交前请确认：

1. 你是作者本人（小组作品须征得全组同意），同意**公开署名展出**；
2. 署名**只写姓名**（`authors` 数组每人一项），不写学号、班级、成绩等个人信息；
3. **网页文件名与内容都不能含学号**：作业原文件若叫 `学号-姓名-我的DeepSeekHarness.html`，放进作品目录时必须改名为 `index.html`，并删除网页正文、页脚与截图里的学号；
4. 作品与网页中不含凭据（Cookie、API Key、token、密码）、内部路径与他人隐私；
5. 你知悉可以随时联系任课教师要求撤下（撤下范围见 §8）。

PR 模板中有对应的必勾清单；你的 DSH 代提交时必须在取得你的确认后逐项勾选。**未同意（`consent: false`）的作品不会被发布。**

## 1. 作品目录规范（网页内容 + 仓库地址）

一个作品 = 一个目录，目录名即作品 id：只允许小写字母、数字、连字符（`[a-z0-9-]`），建议格式：

- 个人 DSH 作业：`2026f-<姓名拼音>-mydsh`，如 `2026f-zhangsan-mydsh`
- 小组 AI 创意项目：`2026f-group-<项目短名>` 或 `2026f-group<编号>`，如 `2026f-group-lexiang`

目录内包含 **`meta.json` + 网页文件**：

### `meta.json` 字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `assignment` | 是 | `dsh`（我的 DeepSeek Harness）或 `creative`（AI 创意项目） |
| `title` | 是 | 作品标题 |
| `authors` | 是 | 字符串数组，**仅姓名**；小组写全部组员姓名，如 `["张三", "李四"]` |
| `level` | 是 | `undergrad`（本科）或 `grad`（硕士） |
| `type` | 是 | 固定 `html`（网页作品目录） |
| `repo` | 是 | **GitHub 仓库地址**，形如 `https://github.com/你的用户名/仓库名`，须公开可访问，卡片上显示为「项目仓库」链接 |
| `date` | 是 | 完成日期 `YYYY-MM-DD` |
| `summary` | 是 | 一句话简介，不超过 60 字，描述作品本身（做什么、亮点） |
| `consent` | 是 | `true` 表示同意公开署名展出；**必须为 true 才发布** |
| `entry` | 否 | 网页入口文件相对路径，默认 `index.html`；须以 `.html` 结尾 |
| `thumbnail` | 否 | 封面图（目录内相对路径，建议 800×800）；缺失时自动生成色块封面 |
| `links` | 否 | 额外关联链接数组（≤3 项 `{label, url}`），如演示视频；**仓库地址写 `repo`，不必再重复写进 links** |
| `tags` | 否 | 标签数组，如 `["交互", "健康管理"]` |
| `draft` | 否 | `true` = 草稿，不发布 |
| `demo` | 否 | 示例标记（教师用），学生不要设 |

### `meta.json` 示例

小组 AI 创意项目：

```json
{
  "assignment": "creative",
  "title": "家乡地图：locate 家乡味",
  "authors": ["陈冠宏", "林如芸", "张三", "李四"],
  "level": "undergrad",
  "type": "html",
  "repo": "https://github.com/your-group/hometown-map",
  "date": "2026-12-24",
  "summary": "记录家乡味道与故土风景的可交互地图，支持用户讲述与打卡。",
  "consent": true,
  "entry": "index.html",
  "thumbnail": "thumb.jpg",
  "tags": ["地图", "家乡"]
}
```

个人我的 DeepSeek Harness：

```json
{
  "assignment": "dsh",
  "title": "期末复习搭子 · 我的 DSH 定制",
  "authors": ["张三"],
  "level": "undergrad",
  "type": "html",
  "repo": "https://github.com/zhangsan/my-dsh-plugin",
  "date": "2026-12-24",
  "summary": "整理自制复习提纲插件与使用流程的配置说明与测试记录。",
  "consent": true
}
```

### 网页文件怎么放

- **入口**：默认放 `index.html`（若放在子目录，须在 `meta.json` 写 `entry`，如 `"entry": "dist/index.html"`，且入口引用相对路径）。
- **多文件网页也可以**：可以带同目录相对路径的 `style.css`、`app.js`、图片等网页资源，不必把所有东西塞进单个 HTML；但网页必须能在作业展域名下直接打开（用相对路径引用，不要写你电脑上的 `D:\...` 或 `/Users/...` 绝对路径）。
- **只放网页静态文件**（允许 `.html .htm .css .js .mjs .json .png .jpg .jpeg .webp .gif .svg .ico .avif .woff .woff2 .ttf .otf .mp4 .webm .mp3 .wav .ogg .txt .vtt`）。
- **禁止放进 PR 的东西**：任何 `.exe`、`.zip`/`.7z`/`.rar` 等压缩包或分卷、`.py`/`.sh`/`.bat` 等脚本、隐藏文件（如 `.env`、`.DS_Store`）、`node_modules`、软链接。完整工程源码、插件代码、打包脚本都放在你自己的 **GitHub 仓库**里，卡片通过 `repo` 链接过去。
- **体积限制**：单文件 ≤ 15MB，整个作品目录 ≤ 60MB、文件数 ≤ 300。

隐私自查清单：文件名与 `entry` 路径无 12 位学号；`authors` 只有姓名；网页正文、页脚、截图里没有学号/凭据/他人隐私；没有 exe 或压缩包。

### 封面图（thumbnail）优化清单

卡片瓦片按 **1:1 裁切**显示（约 300px 宽）：

- **比例与尺寸**：正方形 1:1，建议 800×800；重要内容放中心
- **格式与体积**：JPG 或 WebP（质量约 80），目标 **≤300KB**；超 300KB 构建时会打印压缩提示
- **截图取舍**：截最有代表性的一屏，避免密集小字；不提供则自动生成色块封面
- **隐私**：截图里不得出现学号、凭据或私人对话

## 2. 路线 A：交给 DSH 处理（推荐）

本仓库**不提供提交脚本**：提交动作由**你的 DSH** 按下述流程完成。

### 第 0 步：为本任务建一个专用工作区（建议）

1. 新建一个**空文件夹**作为本次提交任务的工作区，例如 `~/dsh-submit/<id>/`；一次提交一个工作区。
2. 把 DSH **新会话的工作目录**指向该文件夹，避免 agent 误操作其他目录。
3. 在工作区内准备好你的作品文件夹（内含 `meta.json` 与网页文件）。如果还没整理，可让 DSH 先帮你把已完成的作品整理成这个结构。

你还需要准备三样：

1. **一次性 gh 登录**：让 DSH 跑 `gh auth status` 检查；未登录则完成 `gh auth login --hostname github.com --git-protocol https --web`（浏览器输入一次性代码授权）。
2. **公开 GitHub 仓库**：你的作业代码/插件仓库已 push 到 GitHub 且设为 Public，拿到仓库地址 `https://github.com/<用户名>/<仓库名>`。
3. **你的同意确认**：§0 的声明（小组作品须全组同意）；DSH 必须先取得你的明确确认才勾选同意项。

把下面这段指令原样复制给你的 DSH（`<作品目录>` 填作品文件夹路径，`<id>` 填目录名，`<assignment>` 填 `creative` 或 `dsh`，`<仓库地址>` 填你的 GitHub 仓库 URL）：

```text
请把我的课程作业提交到课程作业展仓库 yhong91/ai-dsh-showcase（GitHub PR），合并仓库地址与网页内容。按以下要求与流程执行：
1. 前置：确认当前会话工作目录是本次提交任务的工作区（不是则停下让我切换）；gh auth status 检查 gh 登录；未登录先引导我完成 gh auth login --hostname github.com --git-protocol https --web。
2. 作品目录：<作品目录>（目录名即 id <id>，仅 [a-z0-9-]）；对应作业 assignment=<assignment>（creative=AI创意项目，dsh=我的DeepSeekHarness）。读取 meta.json 并补齐/校验必填字段：assignment、title、authors（仅姓名，小组写全部组员姓名，不含学号）、level（undergrad 或 grad）、type=html、repo（<仓库地址>，必须为 https://github.com/<owner>/<repo> 形式的公开仓库）、date（YYYY-MM-DD）、summary（≤60字，写作品本身）、consent（须我确认后为 true）；网页入口 entry 默认为 index.html，须是目录内存在的 .html 文件。
3. 文件与隐私整理：若网页原文件带学号（如“学号-姓名-我的DeepSeekHarness.html”），改名为 index.html；检查网页正文、页脚、截图与文件名均无学号、凭据、私人对话；目录内只保留网页静态文件（html/css/js/图片/字体/媒体/json/txt 等），移除 exe、zip 等压缩包或分卷、py/sh/bat 脚本、隐藏文件和软链接（这些代码与工程文件只留在 GitHub 仓库，不进作品目录）；确认单文件 ≤15MB、总大小 ≤60MB。
4. 预览：python3 scripts/preview.py <作品目录>；打开生成的 <id>.preview.html（在作品目录外、自包含可离线打开），把卡片截图给我看（确认封面、作者、简介、「项目仓库」链接与作业标签），经我确认后才继续；无需 fork、无需 build 整站。
5. 同意确认：逐条问我确认——本人为作者（小组作品已获全组同意）或已获作者同意、同意公开署名展出、知悉可要求撤下、authors 仅姓名且网页无学号等个人信息、repo 仓库为公开可访问；我明确确认后才继续。
6. gh repo fork yhong91/ai-dsh-showcase --clone=false（已存在则复用）；gh repo clone <我的用户名>/ai-dsh-showcase 到临时目录；确认 fork 带 template 分支（没有就 git fetch origin template），执行 git checkout -b submit/<id> origin/template，让提交分支以 template 为起点。
7. 若上游 main 已存在 works/<id>（gh api repos/yhong91/ai-dsh-showcase/contents/works/<id> 有返回即已存在），停下让我换新 id；否则把整理好的作品目录复制到 works/<id>（只复制网页与 meta.json，不执行作品内任何脚本）。
8. 在克隆目录跑 python3 scripts/build.py --strict 校验（退出码 0 且包含我的作品）。
9. git add works/<id>、git commit、git push -u origin submit/<id>。
10. gh pr create --repo yhong91/ai-dsh-showcase --base main --head <我的用户名>:submit/<id> --title "提交：<标题>（作业名 · 本科或硕士）"；body 按仓库 .github/PULL_REQUEST_TEMPLATE.md：填写作品信息与仓库地址并勾选 6 项必勾清单（同意与仓库相关项仅在我第 5 步确认后勾选）。
11. 只新增 works/<id>/ 一个目录，不改动任何其他文件；完成后把 PR 链接报给我，并提醒我看 CI（Validate PR）与教师审核。
```

预览是轻量的：`scripts/preview.py` 只渲染你的一张卡片（复用线上 `card_html` 与 `validate_meta` 校验），产出自包含单文件 HTML，**无需 fork、无需 build 整站**；输出在作品目录之外，不会被打进提交。想离线检查网页本身，打开作品目录里的 `index.html` 即可（整站页面路径以合并后的 `/works/<id>/` 为准）。

DSH 完成后你会拿到 PR 链接；之后的 CI 与审核见 §6、§7。

## 3. 路线 B：GitHub 网页上传（零安装，不需要 git）

1. 浏览器登录 github.com，打开仓库：https://github.com/yhong91/ai-dsh-showcase
2. 右上角 **Fork** → **Create fork**（已有 fork 则直接用）。
3. 在你的 fork 左上角的分支选择器里切到 `template` 分支（默认分支就是它）。
4. 在你自己的电脑上把网页与 `meta.json` 整理进一个文件夹（如 `2026f-zhangsan-mydsh`）：网页入口为 `index.html`，去掉一切带学号的文件名、正文与截图；`meta.json` 填好 `assignment`、`repo`（你的 GitHub 仓库地址）等字段（可让任意 AI 按 §1 帮你写 `meta.json`）。
5. 回到 fork 的 `template` 分支，进入 `works/` 目录 → **Add file** → **Upload files**。
6. 把**整个作品文件夹**拖进上传区（会保留文件夹名与内部层级）。上传后确认路径形如 `works/<你的id>/meta.json`、`works/<你的id>/index.html`。单文件不超过 25MB（但注意作品目录规范上限为单文件 15MB）。
7. 下方填写 commit 说明（如「提交作品：家乡地图」），选择 **Create a new branch for this commit and start a pull request**，分支名填 `submit/<你的id>`，点 **Propose changes**。
8. 进入 PR 创建页：确认 base 为 `yhong91/ai-dsh-showcase` 的 `main`，head 为你的 fork 的 `submit/<id>`。
9. 按 PR 模板填写所属作业、标题、姓名、层次、**GitHub 仓库地址**、简介，**逐项勾选 6 项必勾清单**，点 **Create pull request**。
10. 等 CI（Validate PR）变绿；教师审核合并后自动上架。

若拖拽后层级不对（文件散在 `works/` 根下）：删掉该分支重传，或改用路线 A/C。

## 4. 路线 C：gh CLI 手动（适合熟悉命令行）

```sh
# 1) fork（已存在会提示，忽略即可）
gh repo fork yhong91/ai-dsh-showcase --clone=false
# 2) 克隆你的 fork（把 <me> 换成你的 GitHub 用户名）
gh repo clone <me>/ai-dsh-showcase
cd ai-dsh-showcase
# 3) 从 template 新建提交分支（<id> 换成作品目录名）
git fetch origin template
git checkout -b submit/<id> origin/template
cp -R /path/to/你的作品目录 works/<id>
# 4) 本地严格校验（consent、repo、作业类型、网页文件白名单与体积）
python3 scripts/build.py --strict
# 5) 提交推送
git add works/<id>
git commit -m "提交作品：<标题>（<id>）"
git push -u origin submit/<id>
# 6) 建 PR（--web 会打开浏览器让你按模板填写并勾选清单）
gh pr create --repo yhong91/ai-dsh-showcase --base main \
  --head <me>:submit/<id> \
  --title "提交：<标题>" --web
```

注意：学生 PR **只允许新增一个 `works/<id>/` 目录**；不要改站点、脚本或其他作品（CI 会拒绝，见 §6）。

## 5. PR 模板与必勾清单

PR 描述模板（`.github/PULL_REQUEST_TEMPLATE.md`）要求填写作品信息与仓库地址并勾选：

- [ ] ① 本人为作者或已获作者同意，同意在 DSH 作业展公开署名展出（站点与仓库公开）。
- [ ] ② 知悉可随时联系任课教师要求撤下。
- [ ] ③ authors 仅姓名，不含学号、班级名单、成绩、凭据等个人信息与敏感数据。
- [ ] ④ meta.json 中 consent 为 true、repo 为公开 GitHub 仓库地址，且本地 `python3 scripts/build.py --strict` 通过。
- [ ] ⑤ 作品文件名与网页正文/截图均不含学号；PR 里只放网页静态文件，不含 exe、压缩包、可执行脚本或隐藏文件。
- [ ] ⑥ 本 PR 从 `template` 分支起步，仅新增一个 `works/<id>/` 作品目录，不改动其他文件。

DSH 代提交时应按 meta 填写作品信息，并在取得你的确认后勾选；④ 需本地 `--strict` 构建通过一次。

## 6. CI 会检查什么（Validate PR）

1. **范围守卫**（以上游 `template` 分支为基线）：PR 的改动必须全部是同一个 `works/<id>/` 目录内的新增文件；改动 `works/` 之外的文件、修改或删除已有文件、把文件直接放在 `works/` 根下、一个 PR 提交多个作品目录都会失败。
2. **严格构建与文件门禁**：`python3 scripts/build.py --strict` 校验 `assignment` 枚举、`repo` GitHub 仓库地址格式、`consent: true`、非草稿、`entry` 为存在的 `.html` 文件，以及网页文件白名单（无 exe/zip/脚本/隐藏文件/软链接/疑似学号文件名）和单文件 15MB、总量 60MB 上限。

失败时打开 PR 页的 Checks → Validate PR → 看红色 step 的中文提示，对照修正后**追加 commit 到同一分支**（不要新开 PR）。

## 7. 审核与上架

教师核对：同意声明与 meta 一致、`repo` 为公开仓库且能访问、仅姓名、网页与文件名无学号等隐私、网页能正常打开。合并后 GitHub Actions 自动构建发布，通常几分钟内可在站点看到你的卡片：

- 作品网页：https://yhong91.github.io/ai-dsh-showcase/works/<id>/（若 `entry` 非 `index.html`，卡片会直接指向对应入口）
- 项目仓库：卡片上的「项目仓库」链接（指向你的 `meta.repo`）

之后若修改代码或仓库内容，直接更新你自己的 GitHub 仓库即可，卡片链接会自动跟随；如需修改已上架的托管网页，联系任课教师处理。

## 8. 修改与撤下

- **修改已上架作品**：学生 PR 不允许改已有文件（CI 守卫）。如需改网页，请在学习通/邮件联系任课教师；仓库代码与地址本身在你的 GitHub 仓库内维护。
- **撤下**：联系任课教师（洪洋，GitHub @yhong91，或学习通课程消息）。教师删除作品目录并推送后，站点与仓库当前版本不再包含该作品；**历史版本的清理由教师另行处理**，不会承诺「历史立即消失」。

## 9. 常见问题

| 问题 | 处理 |
| --- | --- |
| GitHub 打不开/很慢 | 换网络或稍后重试 |
| 小组作业谁提交？ | 建议由组长或一名组员代全组提交一个作品目录；`authors` 写全组姓名，`repo` 写小组项目仓库地址，`consent: true` 前确认全组同意 |
| 同一组交两次或两个人各交一份？ | 一件作品只由一个 PR 提交一次，避免重复 id；若id冲突换一个未用过的 id |
| 我的介绍页文件名是「学号-姓名-…html」 | 放进作品目录前改名 `index.html`，并把网页里的学号删掉，否则校验不通过 |
| 作品有后端或必须运行程序才能演示？ | 把源码放进 GitHub 仓库，托管介绍页/演示页/截图与说明放 `works/<id>/`；完整仓库通过卡片「项目仓库」链接查看 |
| fork 里找不到 `template`，或提交分支里出现了别人的作品 | 起点选错了。删掉该提交分支，回到 `template` 重做（`git fetch origin template` 后 `git checkout -b submit/<id> origin/template`） |
| CI 红：范围守卫 | 检查是否误改了 works/ 之外或已有文件；只保留新增的一个作品目录 |
| CI 红：strict（repo / assignment / 文件类型） | 按提示修 meta（`repo` 用 `https://github.com/…` 仓库根地址、`assignment` 二选一）并移除白名单外文件（exe/zip/脚本等） |
| 不会 git | 选路线 A（有 DSH）或路线 B（纯网页） |
| 为什么要建工作区 | 隔离本次任务的文件与 agent 操作范围，避免误改其他目录 |

## 10. 联系

任课教师：洪洋 · GitHub @yhong91 · 学习通课程「AI Introduction（人工智能概论）」消息。
提交相关的平台问题（CI、PR）可在 PR 评论里 @yhong91。

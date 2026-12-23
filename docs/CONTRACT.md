# 接口契约 · ai-dsh-showcase

所有路径均相对展示仓库根目录。
设计依据：`.taste-skill/notes.md`（文案 deck 全文）、`.taste-skill/direction.json`（方向单）。
设计规则见 `design-taste-frontend` 技能。

## 目录与写_scope（互不重叠）

| 路径 | 负责人 |
| --- | --- |
| `site/index.html`、`site/assets/styles.css`、`site/assets/main.js` | strong-worker |
| `scripts/build.py`、`.github/workflows/pages.yml`、`works/**` | standard-worker |
| `README.md`、`AGENTS.md`、`.gitignore`、teaching 根 AGENTS.md 登记 | light-worker |
| `site.config.json`、`assets/**`、`.taste-skill/**`、`docs/**`、集成与部署 | lead |

集成阶段 lead 可修改任何文件；worker 完成后不要越界改他人文件。

## site.config.json（lead 已写，只读）

字段：siteTitle、tagline、term、teacher、teacherUrl、repoUrl、levels{undergrad,grad:{label,course}}、types{html}、assignments{dsh,creative:{label,full}}。见仓库根文件。course 统一为「AI Introduction（人工智能概论）」（2026-12-03 用户确认）；undergrad/grad 为层次而非两门课。assignments 区分两类动手作业：`dsh` = 我的 DeepSeek Harness（个人动手实践），`creative` = AI 创意项目：从想法到作品（小组作业）。学生提交详细指南见 `docs/SUBMISSION.md`（lead 维护）。

## works/<id>/meta.json

- 共同必填字段为 `assignment`（dsh|creative）、`title`、`level`（undergrad|grad）、`type`（固定 html）、`date`（YYYY-MM-DD）、`summary`（≤60 字）、`consent`（bool）、`repo`（`https://github.com/<owner>/<repo>` 形式的 GitHub 仓库地址，不带 query/fragment）。
- [个人插件作业](assignments/dsh.md)使用 `dsh`，接受 `undergrad` 和 `grad`。必填 `authors`，仅含本人姓名的单元素字符串数组。
- [本科生小组作业](assignments/creative.md)使用 `creative`，仅接受 `undergrad`。必填非空数组 `members`，每人一个对象，只含非空字符串 `name`（姓名）与 `role`（具体分工）。按数组顺序署名，允许同名。
- 两种署名字段互斥。姓名和分工均不得含学号。`consent: true` 表示本人或全组同意公开作品和所填信息。
- 可选：`tags`（数组）、`entry`（目录内相对路径，须以 `.html`/`.htm` 结尾，默认 `index.html`）、`thumbnail`（目录内相对路径）、`links`（≤3 项额外 {label, url(http(s))}，如演示视频/在线预览；仓库地址统一写 `repo`）、`draft`（默认 false）、`demo`（默认 false）
- `id` = 目录名，限 `[a-z0-9-]`
- `consent != true` 或 `draft == true` → 不发布，build 跳过并打印提示
- 网页内容：`entry` 默认 `index.html`，须为目录内存在的 `.html` 文件；整目录复制到 `_site/works/<id>/`，合并后由 Pages 直接托管（单文件 HTML 或带相对路径 CSS/JS/图片的网页目录均可）。仓库代码本体不进作品目录，由 `repo` 关联。
- 文件白名单与门禁（`validate_meta` 统一执行，本地 `preview.py`/`build.py` 与 CI `--strict` 一致）：目录内仅允许网页静态扩展名（`.html .htm .css .js .mjs .json .png .jpg .jpeg .webp .gif .svg .ico .avif .woff .woff2 .ttf .otf .mp4 .webm .mp3 .wav .ogg .txt .vtt`）；禁止 exe/压缩包/可执行脚本等任何白名单外文件、隐藏文件（含 `.DS_Store`/`.env`）、软链接、文件名含 12 位连续数字（疑似学号）；单文件 ≤15MB、单作品总大小 ≤60MB、文件数 ≤300。
- thumbnail 存在则随目录复制；缺失时 build 生成 `_site/works/<id>/cover.svg`：flat 色块 + 标题 + 作者·层次身份行（**不含 summary**；summary 只出现在卡片介绍行），色板轮换，800×800

## scripts/build.py

- 仅 Python 标准库，3.9+ 兼容；命令 `python3 scripts/build.py`（可选 `--out DIR`，默认 `_site`；可选 `--template PATH` 覆盖默认 `site/index.html`，供模板未就绪时用 `.tmp/` 最小模板自测）
- 流程：读 config → 扫描校验 works（缺必填/非法枚举/entry 缺失/id 重复 → 非零退出并报错）→ 清空重建 out → 复制 `site/assets/**`→`out/assets/`、`assets/*.jpg`→`out/assets/img/` → 按类型处理作品 → 写 `out/works.json` → 渲染 `site/index.html`→`out/index.html` → 打印统计（发布 N：本科 X / 硕士 Y；跳过 M）
- 排序：`demo` 升序、`date` 降序、`id` 升序
- `works.json`：`[{id,title,authors,level,assignment,repo,type,tags,summary,date,demo,url}]`；`entry` 为 `index.html` 时 `url=works/<id>/`，否则 `url=works/<id>/<entry>`
- 模板槽为字面 `{{NAME}}` 替换（str.replace，不用模板引擎）

## index.html 槽（strong-worker 留槽，build 填）

`{{SITE_TITLE}}` `{{TERM}}` `{{TEACHER}}` `{{TEACHER_URL}}` `{{REPO_URL}}` `{{CONFIG_JSON}}` `{{WORKS_JSON}}` `{{TILES_HTML}}` `{{COUNT_ALL}}` `{{COUNT_UG}}` `{{COUNT_GR}}` `{{YEAR}}`（作业筛选项为固定三项 `all/creative/dsh`，计数由 main.js 从 `works-data` 计算）

- `{{CONFIG_JSON}}`/`{{WORKS_JSON}}` 放入 `<script type="application/json" id="site-config">` / `id="works-data"`（main.js 读取；JSON 内 `</script` 须转义为 `<\/`）
- 计数不含征集卡

## 卡片 HTML（build 生成；styles.css 按此实现）

```html
<article class="tile" data-level="undergrad" data-type="html" data-assignment="dsh" data-demo="true"
         data-search="标题 作者 标签 摘要 的小写拼接">
  <a class="tile__media" href="works/<id>/" target="_blank" rel="noopener">
    <img class="tile__img" src="works/<id>/thumb.png" alt="《标题》作品预览" width="800" height="800" loading="lazy">
  </a>
  <div class="tile__strip" data-pair="0">
    <p class="tile__row tile__row--meta"><span>本科</span><span>我的 DSH</span><span>2026-12</span></p>
    <p class="tile__row tile__row--author">示例作品</p>
    <p class="tile__row tile__row--summary">一句话简介（line-clamp 2）</p>
    <p class="tile__row tile__row--links"><a href="repo">项目仓库</a>…</p>  <!-- meta.repo 必有；其后追加未重复的 links -->
  </div>
</article>
```

- media 新标签打开托管网页（`entry` 对应地址）
- meta 行 space-between：层次 / 作业短标签（我的 DSH 或 AI 创意项目）/ 示例（仅 demo）/ YYYY-MM
- 卡片、封面、搜索与 `works.json` 使用同一份姓名数组，小组取 `members[].name`，个人取 `authors`。卡片用「、」连接。分工保留在公开的作品 `meta.json` 中，不重复写入画廊索引。
- links 行：首项固定为「项目仓库」（`meta.repo`），其后为 `meta.links` 中未与 repo 重复的项
- `data-pair` 0–3 按发布序号轮换；四组配色（strip 背景/文字）：
  0: `#333231`/`#eeecea` 1: `#cdc3b6`/`#333231` 2: `#5c6b54`/`#ffffff` 3: `#e4e1dd`/`#333231`
- 征集卡（build 追加末尾）：

```html
<article class="tile tile--call" data-level="all" data-type="call">
  <div class="tile__call">
    <div class="tile__call-text">
      <p class="tile__call-title">下一件作品是你的</p>
      <p>用 DSH 完成作业后，按提交指南向本仓库提 PR。教师核对同意与内容并合并后，它会署名挂在这里。</p>
      <a class="tile__call-link" href="#how">看提交指南</a>
    </div>
    <img class="tile__call-img" src="assets/img/electronic-module-….jpg" alt="…" width="1936" height="1283" loading="lazy">
  </div>
</article>
```

- `.tile--call` 跨 2 列（grid-column: span 2），实色面板（field-1），无图

## 筛选交互（main.js）

- 两组 `.filter__btn` 可同时生效：按作业 `data-afilter="all|creative|dsh"`、按层次 `data-filter="all|undergrad|grad"`；各组内独立切换 aria-pressed；搜索框 `#work-search`；计数 `#filter-count`（文案 `N 件在展`）
- 两个维度与搜索同时匹配才显示；征集卡仅两组均为 `all` 且搜索为空时显示
- 无 JS：全部瓦片可见（fallback）；按钮为真 `<button type="button">`
- 搜索对 `data-search` 做子串匹配（输入 trim 小写）

## 设计 token（页面共用值）

```css
--bg:#eeecea; --surface:#e4e1dd; --ink:#333231; --muted:#6b6763;
--accent:#5c6b54; --accent-ink:#ffffff; --field-1:#cdc3b6; --field-1-ink:#333231;
--step-small:clamp(0.8125rem,0.79rem + 0.1vw,0.875rem);
--step-body:clamp(1.125rem,1.05rem + 0.3vw,1.3125rem);
--step-lead:clamp(1.25rem,1.1rem + 0.7vw,1.625rem);
--step-head:clamp(2rem,1.3rem + 3.2vw,4rem);
--step-display:clamp(1.75rem,1.2rem + 1.4vw,2.375rem);
```

字体栈：`'Zilla Slab','Noto Serif SC','Songti SC','SimSun',serif`；Google Fonts：Zilla Slab 400;500;600 + Noto Serif SC 400;500;600;700。
圆角一律 0；按钮 flat accent 填充方形；无渐变、无静置阴影、无 1px 细线、无 monospace（代码块除外）、无 emoji、无 eyebrow、无 01/02/03 编号。
外边距一对：桌面 28px、手机 16px；section 间距桌面 120–240px。

## 图片引用（index）

- `assets/img/arthur-burks-viewing-a-display-on-the.jpg`（英雄，1920×1266，fetchpriority=high，不加 lazy）
- `assets/img/330-psa-80-60-usn-710739-20897323365.jpg`（intro，1920×1503）
- `assets/img/memory-drum-powers-samas-punch-card-computer.jpg`（邮票，1261×1504）
- alt 与 credit 文案见 notes.md §5/§6

## .github/workflows/pages.yml

on: push(main) + workflow_dispatch；permissions: contents read / pages write / id-token write；concurrency group pages cancel-in-progress；
jobs: build（ubuntu-latest，actions/checkout@v4，actions/setup-python@v5 python-version 3.11，run `python scripts/build.py`，actions/upload-pages-artifact@v3 path `_site`）→ deploy（needs build，environment github-pages，actions/deploy-pages@v4）。

## 提交链（GitHub PR，2026-12-03 用户选定）

- `build.py --strict`：consent/draft 的「跳过」变为校验错误（非零退出），供 PR CI 使用；默认行为不变。
- 分支（2026-12-17 用户选定）：`template`（空白模板，默认分支）为学生的起点；`main` = `template` + 已合并作品，是 PR 目标与 Pages 发布源。
- `.github/workflows/validate.yml`：on pull_request(main)；范围守卫以 `origin/template` 与 PR 头的 merge-base 为基线——新增文件须全部在同一个 `works/<id>/` 目录内（不能散落在 `works/` 根下），无 D/M，其余路径无改动；再跑 `build.py --strict`（校验 `assignment`、`repo`、consent、entry、网页文件白名单与体积）。
- 学生提交与合并规则见 [PR 提交与合并须知](SUBMISSION.md)，代提交时分别使用[个人指令](prompts/dsh.md)和[小组指令](prompts/creative.md)。仓库不提供提交脚本。
- `scripts/preview.py`：单卡本地预览（复用 card_html；封面/缩略图内嵌 data URL；自包含单文件 HTML，输出在作品目录外）；不 build 整站、不发布。
- `.github/PULL_REQUEST_TEMPLATE.md`：填写区 + 同意/隐私/范围必勾清单。

## 验收

- `python3 scripts/build.py` 零依赖跑通，`_site/index.html` 可直接 file:// 打开（字体网络失败除外）无 console 错误
- 全部文字 ≥13px、正文 ≥16px；任何标题任意宽度 ≤2 行
- lint/inspect 由 lead 统一跑；worker 交付前自查 house rules

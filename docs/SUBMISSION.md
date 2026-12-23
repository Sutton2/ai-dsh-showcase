# PR 提交与合并须知

[课程作品展](https://yhong91.github.io/ai-dsh-showcase/) · [展示仓库](https://github.com/yhong91/ai-dsh-showcase) · [复制给 DSH 的提交指令](DSH.md)

每件作品提交一个 Pull Request（PR）。小组推选一名成员代表全组提交。教师审核并合并后，访客可以打开作品网页，也可以通过「项目仓库」查看源码。

**上传前先确认公开范围。** 公开的 fork 和 PR 在合并前就能被看到。个人作品须本人同意，小组须全员核对并同意公开作品、姓名和各自的分工。未取得同意时请保留在本地，联系教师。不要在文件名、网页、截图、仓库或 PR 里放学号、班级名单、成绩、联系方式、私人对话、密钥或其他凭据。

## 1. 准备作品目录

把完整源码、插件和打包脚本放在自己的公开 GitHub 仓库里。用未登录的浏览器检查仓库能否打开。向展示仓库提交以下目录，`<id>` 只用小写字母、数字和连字符。先在上游 `main` 的 `works/` 里确认目录名还没被使用。

```text
works/<id>/
  meta.json       作品信息，含项目仓库地址
  index.html      网页入口
  assets/         可选，网页用到的样式、脚本、图片等
```

### 小组作业 · AI 创意项目：从想法到作品

在 `members` 中按署名顺序列出全组成员。每人一项，`name` 只填姓名，`role` 写清实际完成的工作。多人协作时写明各自负责的部分。同名成员也分别填写。卡片从这里提取姓名，无需再填 `authors`。分工保存在公开的 `meta.json` 中。

```json
{
  "assignment": "creative",
  "title": "家乡地图",
  "members": [
    {"name": "张三", "role": "实现地图定位和地点筛选"},
    {"name": "李四", "role": "整理家乡美食资料，测试地点推荐结果"}
  ],
  "level": "undergrad",
  "type": "html",
  "repo": "https://github.com/example-team/hometown-map",
  "date": "2026-12-24",
  "summary": "在地图上选择地点，查看当地美食和背后的故事。",
  "consent": false
}
```

### 个人作业 · 我的 DeepSeek Harness

用 `authors` 填本人姓名，省略 `members`。介绍页展示个人配置、自制插件和使用体验。

```json
{
  "assignment": "dsh",
  "title": "期末复习搭子",
  "authors": ["张三"],
  "level": "undergrad",
  "type": "html",
  "repo": "https://github.com/example-user/my-dsh-plugin",
  "date": "2026-12-24",
  "summary": "用自制插件从课堂笔记中整理复习提纲。",
  "consent": false
}
```

两份示例均为本地预览状态。请替换示例信息，确认本人或全组同意公开后再把 `consent` 改为 `true`。

| 字段 | 填写要求 |
| --- | --- |
| `assignment` | 小组填 `creative`，个人填 `dsh`，按上方示例填写对应的署名字段 |
| `title`、`summary` | 作品标题和一句话简介，简介不超过 60 字 |
| `level`、`type` | 本科填 `undergrad`，硕士填 `grad`。网页类型固定为 `html` |
| `repo`、`date` | 公开仓库主页 `https://github.com/用户名/仓库名` 和完成日期 `YYYY-MM-DD` |
| `consent` | 提交时须为 `true`，草稿 `draft: true` 无法通过检查 |
| 可选字段 | `entry` 为网页入口的相对路径，默认 `index.html`。`tags` 为标签数组。`links` 最多 3 项，每项含 `label` 和 `url` |
| 可选封面 `thumbnail` | 填目录内图片的相对路径。建议 800 × 800 的 JPG 或 WebP，主体居中，尽量不超过 300 KB。省略时自动生成封面 |

网页使用相对路径引用资源。需要后端的项目可提交介绍页或录屏，并在自己的仓库说明运行方法。单文件最多 15 MB，每件作品合计最多 60 MB、300 个文件。只收[允许的网页静态文件](CONTRACT.md)，请排除安装包、压缩包及分卷、可执行程序、Python 或 Shell 脚本、隐藏文件、软链接和 `node_modules`。

## 2. 路线 A · 交给 DSH

建一个专用工作区，放入作品目录。打开 [DSH 提交指令](DSH.md)，按说明复制给 DSH。先看单卡预览，小组还要逐人核对姓名和分工。确认后再允许 DSH 推送并创建 PR。

## 3. 路线 B · GitHub 网页上传

1. 打开展示仓库，点击 **Fork**。在自己的 fork 里选 `template` 分支，已有 fork 请先同步模板。
2. 进入 `works/`，选择 **Add file → Upload files**，拖入整个作品文件夹。确认文件路径形如 `works/<id>/meta.json` 和 `works/<id>/index.html`。
3. 选择新建分支 `submit/<id>` 并提交。创建 PR 时，来源选自己 fork 的 `submit/<id>`，目标选 `yhong91/ai-dsh-showcase` 的 `main`。
4. 核对 **Files changed** 只新增自己的一个作品目录。按 [PR 模板](../.github/PULL_REQUEST_TEMPLATE.md) 填写并逐项确认，点击 **Create pull request**。

## 4. 路线 C · 命令行提交

先登录 GitHub CLI。把下面的示例目录名与路径换成自己的，已有 fork 可以跳过第一行。

```sh
gh repo fork yhong91/ai-dsh-showcase --clone=false
me=$(gh api user --jq .login)
gh repo clone "$me/ai-dsh-showcase"
cd ai-dsh-showcase
git fetch https://github.com/yhong91/ai-dsh-showcase.git template
id=hometown-map
git checkout -b "submit/$id" FETCH_HEAD
cp -R "../$id" "works/$id"
python3 scripts/build.py --strict
```

确认构建成功且包含自己的作品后，再推送到自己的 fork。浏览器打开后按模板完成 PR。

```sh
git add "works/$id"
git commit -m "提交作品 $id"
git push -u origin "submit/$id"
gh pr create --repo yhong91/ai-dsh-showcase --base main --head "$me:submit/$id" --web
```

## 5. 合并前检查

| 检查人 | 检查内容 |
| --- | --- |
| 提交人 | 对照 [PR 模板](../.github/PULL_REQUEST_TEMPLATE.md) 勾选六项。小组逐人核对实际分工和公开意愿 |
| GitHub 自动检查（Validate PR） | 变更范围、必填字段、逐人姓名与分工是否非空、仓库地址格式、公开同意标记、入口文件、文件类型与大小 |
| 教师 | 核对全组是否齐全、分工是否具体、公开同意声明是否一致、仓库是否公开可访问、网页是否可用、有无敏感信息 |

检查失败时，在 PR 的 **Checks → Validate PR** 查看提示，修正后继续提交到原分支，原 PR 会自动更新。只填了小组名单时，请改用上面的 `members` 示例，并请组员提供真实分工。

## 6. 合并、修改与撤下

教师审核通过并合并到 `main` 后，GitHub Pages 自动发布。更新自己仓库的源码不会改变已托管的网页。要修改已上架的网页、署名或分工，或希望撤下作品，请通过学习通联系教师。撤下会移除站点和仓库当前版本中的作品，历史提交和已有副本可能仍然可见。

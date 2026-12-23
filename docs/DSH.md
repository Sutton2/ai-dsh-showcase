# 用 DSH 提交作品

阅读 [PR 提交与合并须知](SUBMISSION.md)，在专用工作区内准备作品目录。复制下面整段，把前四行换成自己的信息。小组另附全体成员核对过的姓名和具体分工。个人作业把 `creative` 换成 `dsh`。

```text
作品目录 = ./hometown-map
作品 id = hometown-map
assignment = creative
repo = https://github.com/example-team/hometown-map

请帮我向 yhong91/ai-dsh-showcase 提交一件作品。按以下顺序操作。

1. 确认当前目录是本次提交的专用工作区。检查 gh 登录状态，未登录时引导我用 gh auth login --web 登录，不要输出凭据。只读获取上游最新 template 分支到单独目录，先读 docs/SUBMISSION.md 和 .github/PULL_REQUEST_TEMPLATE.md。确认 repo 对未登录访客可见。检查上游 main 的 works/<id>/ 是否已存在，若冲突先让我换 id，查询失败时不要猜测。
2. 在工作区副本中整理网页和 meta.json，保留我的原件。按须知核对 assignment、title、level、type、repo、date、summary 和入口文件。先用 consent=false 预览。creative 用 members 数组，每人一项，name 只写姓名，role 写具体完成的工作，按全组署名顺序排列。dsh 用 authors 数组只填本人姓名。缺少任何人的姓名或分工都要问我，禁止猜测或根据提交记录代填。
3. 只收录网页静态文件和 meta.json。检查文件名、网页、截图、成员信息及仓库中有无学号、凭据和私人信息。排除压缩包及分卷、可执行程序、非网页脚本、隐藏文件和软链接。不要运行作品中的程序。无法检查的项目明确列出让我核实。
4. 在上游模板目录运行 python3 scripts/preview.py <作品目录的绝对路径>。把单卡预览截图、项目仓库链接和拟提交文件清单给我看。小组同时逐行列出姓名和分工，提醒我这些信息在公开的 fork 和 PR 中也能被看到。
5. 等我核对并明确确认本人或全组同意公开作品、署名和小组分工，知悉撤下范围，已核查隐私，并同意推送和创建 PR。未确认就停在本地。确认后才把副本中的 consent 设为 true。
6. 创建或复用我的 fork，从上游最新 template 新建 submit/<id> 分支，只新增 works/<id>/。运行 python3 scripts/build.py --strict，确认通过且产物包含我的作品。检查变更范围，若内容与我确认的版本不同，重新让我确认。
7. 只提交该目录，推送到我自己的 fork。按模板填写 PR 正文，按实际核验结果勾选六项。使用 gh pr create --repo yhong91/ai-dsh-showcase --base main --head <我的用户名>:submit/<id> 创建 PR。返回 PR 链接和检查状态，等待教师审核，不要自行合并。
```

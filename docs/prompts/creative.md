# 小组作业 AI 提交指令

仅限本科生的[AI 创意项目](../assignments/creative.md)。由一位组员在专用工作区准备好作品网页和全组确认的分工，复制下面整段给 DSH。每组只提交一次。

```text
请帮我代表小组把「AI 创意项目：从想法到作品」提交到 yhong91/ai-dsh-showcase。固定 assignment = creative，level = undergrad。

1. 请向我确认网页目录、作品 id、小组项目的公开 GitHub 仓库地址、标题、完成日期和一句话简介。请我按署名顺序逐人提供姓名和实际完成的工作，并确认这是全体成员名单。已有信息列给我核对即可，遗漏任何人的姓名或分工都要先问我，禁止猜测或依据提交记录代填。
2. 检查专用工作区和 gh 登录状态，必要时引导我用 gh auth login --web 登录，勿输出凭据。只读获取上游最新 template 分支到单独目录，阅读 docs/assignments/creative.md、docs/SUBMISSION.md 和 .github/PULL_REQUEST_TEMPLATE.md。核对未登录访客能打开项目仓库。检查上游 main 的 works/<id>/ 和已有 PR，若本组已提交请返回已有记录，不重复创建。若 id 被其他作品占用请让我换 id，查询失败时停止并说明原因。
3. 保留原件，在副本整理演示页或介绍页、静态资源和 meta.json。members 数组每人一项，只含 name 和 role，分别记录姓名和具体分工。同名成员分别保留。type 为 html，repo 填项目仓库主页，先设 consent=false。按公共须知检查文件、成员信息、截图及仓库中的学号、凭据和私人信息。不要运行作品程序，无法核查的内容列给我确认。
4. 在模板目录运行 python3 scripts/preview.py <作品副本绝对路径>。展示卡片截图、项目仓库地址、拟提交文件清单，另用表格逐行列出姓名和分工。提醒我公开的 fork 和 PR 在合并前已可见，分工会保留在公开的 meta.json 中，说明撤下范围。等我明确确认全员已核对并同意公开作品、姓名和分工，隐私已核实，且我同意你推送并创建 PR。未确认就停在本地。
5. 确认后才把副本的 consent 设为 true。创建或复用我的 fork，从上游最新 template 新建 submit/<id> 分支，仅新增 works/<id>/。运行 python3 scripts/build.py --strict，确认通过且产物包含本组作品。若提交内容有其他变化，先让我重新核对。
6. 只提交该目录并推送到我的 fork。按 PR 模板填写作品信息，署名注明见 meta.json 的 members，按实际核验结果勾选六项。用 gh pr create --repo yhong91/ai-dsh-showcase --base main --head <我的用户名>:submit/<id> 创建 PR，返回链接和检查状态，等待教师审核，不自行合并。
```

[PR 提交与合并须知](../SUBMISSION.md)

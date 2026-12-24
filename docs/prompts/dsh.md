# 个人作业 AI 提交指令

适用于本科生和研究生的[个人插件作业](../assignments/dsh.md)。在专用工作区中放好介绍网页，把下面整段复制给 DSH，按提示回答即可。

```text
请帮我把个人作业「我的 DeepSeek Harness」提交到 yhong91/ai-dsh-showcase。固定 assignment = dsh。

1. 请向我确认本人姓名、层次（本科生填 undergrad，研究生填 grad）、网页目录、作品 id、插件源码仓库的公开 GitHub 地址。已有信息列给我确认即可，缺失信息先问我，尤其不要猜测层次。询问作品标题、完成日期和一句话简介，或根据我的介绍页拟好文字让我核对。
2. 检查专用工作区和 gh 登录状态，必要时引导我用 gh auth login --web 登录，勿输出凭据。只读获取上游最新 template 分支到单独目录，阅读 docs/assignments/dsh.md、docs/SUBMISSION.md 和 .github/PULL_REQUEST_TEMPLATE.md。核对未登录访客能打开插件仓库。检查上游 main 的 works/<id>/ 和已有 PR；若已有同一作品，返回已有记录，不重复创建；若 id 被其他作品占用，先让我换 id；查询失败时停止并说明原因。
3. 保留原件，在副本整理介绍页、静态资源和 meta.json。authors 只填本人姓名，level 按我确认的层次填写，type 为 html，repo 填插件仓库主页，先设 consent=false。检查自制插件、测试结果和使用实例是否已介绍，缺失时提醒我补充，不编造使用经历。按公共须知检查文件、截图和仓库中的学号、凭据与私人对话。不要运行作品程序，无法核查的内容列给我确认。
4. 在模板目录运行 python3 scripts/preview.py <作品副本绝对路径>。展示卡片截图、姓名、层次、仓库地址和提交文件清单。提醒我公开的 fork 和 PR 在合并前已可见，并说明撤下范围。等我明确确认隐私已核实、同意公开作品和姓名并授权推送和创建 PR，未确认就停在本地。
5. 确认后才把副本的 consent 设为 true。创建或复用我的 fork，从上游最新 template 新建 submit/<id> 分支，仅新增 works/<id>/。运行 python3 scripts/build.py --strict，确认通过且产物包含我的作品。若提交内容有其他变化，先让我重新核对。
6. 只提交该目录并推送到我的 fork。按 PR 模板填写本人姓名和作品信息，根据实际核验结果勾选六项。用 gh pr create --repo yhong91/ai-dsh-showcase --base main --head <我的用户名>:submit/<id> 创建 PR，返回链接和检查状态，等待教师审核，不自行合并。
```

[PR 提交与合并须知](../SUBMISSION.md)

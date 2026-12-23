# 我的 DeepSeek Harness

本科生和研究生共同完成的个人作业。每人提交一份作品。

| 层次 | 作业名称 | `level` |
| --- | --- | --- |
| 本科生 | 打造属于你的 DeepSeek Harness | `undergrad` |
| 研究生 | 打造并介绍属于你的 DeepSeek Harness，另需在课堂上介绍成果 | `grad` |

## 准备作品

结合自己的实际需求定制 DeepSeek Harness（DSH），用创造模式自制并测试至少一个插件。把插件源码、使用说明和可公开的定制成果放在自己的 GitHub 仓库中。

制作一份可直接浏览的介绍网页，建议按以下五部分组织。

1. **我的 DSH**　介绍你平时用它解决什么问题。
2. **配置清单**　列出实际采用的个人指令、技能、MCP 服务或插件，说明选择理由。
3. **自制插件**　说明插件的功能、使用方法和测试结果。
4. **一次实际使用**　用一个例子展示输入、操作过程和结果，截图前遮去私人信息。
5. **使用体会**　比较定制前后的效果，说明还有哪些局限。

## 填写作品信息

在网页入口 `index.html` 旁放一份 `meta.json`。`assignment` 固定为 `dsh`，`authors` 只填本人姓名。下例为本科生，研究生将 `level` 改为 `grad`。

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

把示例换成自己的真实信息。请先在本地预览，确认网页、截图和仓库不含学号、凭据或私人对话。公开的 fork 和 PR 在合并前就能被看到，本人同意公开作品和姓名后才可将 `consent` 改为 `true` 并上传。

[复制个人作业 AI 提交指令](../prompts/dsh.md) · [PR 提交与合并须知及手动提交步骤](../SUBMISSION.md)

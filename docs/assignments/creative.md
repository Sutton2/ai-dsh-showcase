# AI 创意项目：从想法到作品

仅限本科生的小组作业。全组共同完成一个可演示、可验收的 AI Agent 项目，在课堂上汇报并答疑。每组指定一位成员提交一次 PR。

## 准备作品

- **项目仓库**　放入完整源码和运行说明，确保其他人能了解如何运行项目。
- **演示或介绍网页**　说明项目为谁解决什么问题，展示一次具体操作及结果。需要后端或专用环境时，可用介绍页配合截图或录屏展示。
- **成员分工**　按署名顺序逐人记录姓名和实际完成的工作。多人协作时说明各自负责的部分，例如一人实现地图筛选，另一人整理地点数据并测试筛选结果。

## 填写作品信息

在网页入口 `index.html` 旁放一份 `meta.json`。`assignment` 固定为 `creative`，`level` 固定为 `undergrad`。在 `members` 中每人填一项，`name` 只写姓名，`role` 写具体分工。同名成员也要分别填写。卡片从这里提取姓名，不再填写 `authors`。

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

把示例换成真实的项目和全组信息。分工保存在公开的 `meta.json` 中，公开的 fork 和 PR 在合并前就能被看到。先让每位组员核对自己的姓名与分工，全员同意公开作品、姓名和分工后，才能把 `consent` 改为 `true` 并上传。

[复制小组作业 AI 提交指令](../prompts/creative.md) · [PR 提交与合并须知及手动提交步骤](../SUBMISSION.md)

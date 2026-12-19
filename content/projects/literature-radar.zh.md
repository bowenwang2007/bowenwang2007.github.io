---
title: "Literature Radar"
weight: 1
period: "2026 年"
role: "项目创建者"
group: "software"
layoutKind: "radar"
status: "开源研究工具"
overview: "隔几天再打开，能看到上次阅读后新收了哪些论文，哪些旧文补齐了摘要。换一个研究问题，还能找回相关的旧文，看到匹配线索来自题名还是摘要。"
screens:
  - key: overview
    label: "今日雷达"
    alt: "关注班级规模后，今日雷达将涉及该问题的 STAR 项目论文排在首位。"
  - key: reader
    label: "文献工作台"
    alt: "文献工作台左侧展示论文摘要与译文，右侧是阅读线索、个人备注和人工判断。"
summary: "我开发 Literature Radar 来追踪不同期刊的新论文，也用现在关心的问题，找回过去读过或收藏过的文献。"
visitor: "在线应用还可以写备注、保存判断。访客数据临时保存在独立会话中。实时检索和可选的 AI 功能在本机运行。"
---

## 从一个跨期刊的问题开始

研究「教师流动」，既要看教育类期刊，也要读劳动经济学的论文。关注范围扩大后，我希望先读和问题联系最紧密的文章，同时也能看到没有命中关键词的研究。

Literature Radar 先按期刊和日期收录论文，再根据研究问题安排阅读顺序。它会标出中英文题名或摘要里匹配到的词句，也可以直接按发表日期浏览。教育经济学、劳动经济学、行为经济学和政治经济学四个方向共用一份涵盖 88 种期刊的目录。

## v1.1.0 更新了什么

早期版本只展示最近七天收录的论文。如果隔十天才回来，前三天的记录就很容易漏掉。新版本分别记录检索成功的日期和上次阅读的时间。

- **从上次阅读接续。** 新收录的论文、较早发表但刚刚收录的旧文，以及后来补齐摘要的论文会分别提示。
- **用新问题回看旧文。** 更换关注问题后，可以从已读或收藏记录里找回相关研究，也能按作者、题名、DOI 和自己的备注检索。
- **按方向保留判断。** 同一篇论文可以服务不同问题。每个研究方向都单独保存判断、备注、书架和阅读进度。

## 从检索到阅读清单

本地应用采用 Python、Streamlit 和 SQLite 开发。系统通过 Crossref 获取期刊题录，再从 OpenAlex 和 Crossref 补查公开摘要。研究者可以按需启用 DeepSeek 翻译和初筛，自己保存的判断独立记录。阅读清单支持导出为 RIS、CSV 和 Markdown。

项目最初名为 EduEcon Radar，我曾用它为导师整理教育经济学文献简报。2026 年 12 月的一次实测中，系统在 *Labour Economics* 近 30 天的范围内找到了 32 篇论文，输入「教师流动」后，英文题名中含有 “teacher turnover” 的论文排到了前面。另一次中断恢复测试中，重查前后保留了相同的 133 个 DOI 和此前保存的人工判断。

[查看验证记录](https://github.com/bowenwang2007/literature-radar/blob/main/docs/design.md) · [本机运行说明](https://github.com/bowenwang2007/literature-radar/blob/main/docs/local.md) · [版本发布说明](https://github.com/bowenwang2007/literature-radar/blob/main/docs/releases.md)

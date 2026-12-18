# HTML 看板

- 页面：dashboard/index.html
- 样式/脚本：assets/style.css、assets/app.js
- 数据：data.json；口令：config.js（默认 kaoyan2028）
- 结构：倒计时、今日各科时长、本周完成率、未来 7 天计划。
- 前端口令只防随手打开，源码可读；不是强加密。
- 更新流程：改 data.json → 运行 scripts/publish-dashboard.ps1 → GitHub Pages 自动更新。
- 初始数据没有收工日志，因此“今日各科时长/本周完成率”为空是正常的。
- 部署目标：GitHub Pages（公开静态仓库，页面仅含看板数据，不包含访谈/日志原件）。

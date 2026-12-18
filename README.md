# HTML 看板

- 页面：dashboard/index.html
- 样式/脚本：assets/style.css、assets/app.js
- 数据：data.json；口令：config.js（默认 kaoyan2028）
- 结构：倒计时、今日各科时长、本周完成率、未来 7 天计划。
- 前端口令只防随手打开，源码可读；不是强加密。
- 更新流程：改 data.json → 运行 scripts/publish-dashboard.ps1 → GitHub Pages 自动更新。
- 初始数据没有收工日志，因此“今日各科时长/本周完成率”为空是正常的。
- 已部署：GitHub Pages，https://hezicheng-student.github.io/kaoyan-dashboard/
- 仓库：https://github.com/HeZicheng-student/kaoyan-dashboard（public；只含看板文件，不含访谈/日志原件）。
- 初始口令：kaoyan2028（明文在 config.js；改后重新运行 scripts/publish-dashboard.ps1）。
- 页面仅含 4 张卡；平板与电脑均可打开；电脑关闭时显示最后一次同步。

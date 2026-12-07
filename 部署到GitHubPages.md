# GitHub Pages 部署说明

课程要求：「网页项目需部署到 GitHub Pages，确保链接可正常访问，仅上传代码不视为完成部署；将源文件与制作说明上传至 GitHub，并提交可正常访问的仓库链接。」

本目录（`02-作品源代码`）已按 GitHub Pages 仓库根目录组织：`index.html` 位于根目录，静态资源为相对路径，无需构建、无需 npm、无需 GitHub Actions 工作流。

## 部署步骤

1. 登录 GitHub，点右上角 `+` → `New repository`，仓库名建议 `xinshi-garden`，选择 **Public**，不要勾选初始化 README（避免冲突）。
2. 上传本目录**全部文件与 `audio/` 文件夹**：
   - 网页方式：仓库页 `Add file` → `Upload files`，把本目录内所有文件拖入（注意 `audio/` 文件夹需完整上传，内含 4 首曲目共约 26 MB）；
   - 或命令行方式：
     ```
     cd 02-作品源代码
     git init
     git add .
     git commit -m "心事花园：课程作品源码与制作说明"
     git branch -M main
     git remote add origin https://github.com/<用户名>/xinshi-garden.git
     git push -u origin main
     ```
3. 仓库 → `Settings` → 左侧 `Pages` → `Build and deployment`：
   - Source 选 `Deploy from a branch`；
   - Branch 选 `main`，目录选 `/ (root)` → `Save`。
4. 等待 1–2 分钟，页面顶部出现 `Your site is live at https://<用户名>.github.io/xinshi-garden/` 即部署成功。
5. 用浏览器打开该链接核对：页面能正常显示、切换四种心情会换色、背景音乐能播放、写一句记录能长出花。
6. **提交作业时把该链接填入课程主页** https://edu.aliyun.com/trainingcamp/3516819（本压缩包内 `提交内容清单.md` 也留了回填位置）。

## 线上版与本地版的差异

| 能力 | 本地入口（`启动心事花园.bat`） | GitHub Pages 线上版 |
| --- | --- | --- |
| 全部静态功能（心情主题、花朵、内容带、漂流瓶、温室、BGM） | 支持 | 支持 |
| 记录存储 | D 盘 JSON/TXT + localStorage + 每日快照 | 浏览器 localStorage |
| 断线警告条 | 服务未启动时显示 | 不显示（自动识别线上环境） |
| 记录迁移 | 下次打开自动读回 | 页脚「导出备份 / 导入备份」 |

前端通过 `LOCAL_MODE` 判断当前是否为 `file:` / `localhost` / `127.0.0.1`：线上环境不会探测 `http://127.0.0.1:8787`（否则 https 页面会被浏览器拦成混合内容），也不会弹出黄色离线警告，保证部署页面观感与功能一致。

## 部署排查

- 打开是 404：确认 `index.html` 在仓库根目录、Pages 的 Branch / 目录设置正确。
- 页面无样式或音乐不响：确认 `styles.css`、`app.js`、`audio/` 一同上传，且大小写与 `index.html` 中的引用一致。
- 上传后未更新：GitHub Pages 有约 1 分钟缓存，可 `Ctrl+F5` 强制刷新。
- 若课程主页无法提交：可按作业说明发送邮件至 `2640871704@qq.com` 或 `1721131971@qq.com`，主题为「学号+姓名+学院+人工智能基础与应用」。

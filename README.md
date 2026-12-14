# xiaocliuAI.github.io

Personal homepage for Chunyan Liu: <https://xiaocliuai.github.io>

## 如何添加产品截图、短视频与项目链接

所有项目素材和链接都集中在 **`projects.config.js`** 中管理，无需改 HTML：

1. **放产品截图**：把截图放到 `assets/images/`（建议 16:10 或 16:9，PNG / WebP / JPG），例如：
   - `assets/images/errorbook.png`
   - `assets/images/anchor.png`
   - `assets/images/adt-crm.png`
2. **放产品短视频**：把 15–45 秒演示视频放到 `assets/videos/`（建议 H.264 `.mp4`，单文件控制在 10MB 以内以确保秒开），例如：
   - `assets/videos/errorbook-demo.mp4`
   - `assets/videos/anchor-demo.mp4`
3. **填路径与外链**：打开 `projects.config.js`，在对应项目里填上 `screenshot`、`video`、`videoDuration`、`primaryUrl` 和 `links`。
4. **发布**：`git add . && git commit -m "chore: update media" && git push`，约 30 秒自动生效。

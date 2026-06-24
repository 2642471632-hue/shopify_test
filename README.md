# Shopify新手建站手册

这是一个纯静态教程网站项目，技术栈为 `HTML + CSS + JavaScript`，适合直接部署到 GitHub Pages、Netlify、Vercel 或 Cloudflare Pages。

## 当前目录

- `index.html`：主页面
- `styles.css`：样式文件
- `script.js`：页面交互
- `assets/`：图标与分享封面
- `site.webmanifest`：站点清单文件
- `robots.txt`：搜索引擎抓取规则
- `.github/workflows/deploy-pages.yml`：GitHub Pages 自动部署工作流

## 最快分享方式

### 方案 1：GitHub Pages

1. 把当前项目推送到 GitHub 仓库。
2. 仓库默认分支使用 `main`。
3. 在 GitHub 仓库设置里打开 `Settings -> Pages`。
4. `Source` 选择 `GitHub Actions`。
5. 推送代码后，工作流会自动发布站点。

发布后的地址通常类似：

`https://你的GitHub用户名.github.io/仓库名/`

### 方案 2：Netlify 拖拽发布

1. 打开 Netlify。
2. 新建站点，选择手动上传。
3. 直接把整个项目文件夹拖进去。
4. 平台会立刻生成一个公网链接。

## 发布前检查

- 确认 `index.html`、`styles.css`、`script.js` 在同一目录。
- 确认 `assets/` 文件夹一并上传。
- 用手机和电脑都打开检查一次。
- 检查中文是否正常显示。
- 检查按钮、导航锚点、FAQ 折叠是否正常。

## 如果你要长期对外展示

建议再补这几项：

- 自定义域名
- 更正式的品牌 Logo
- PNG 格式的社交分享封面图
- 页脚联系方式或版权信息
- 数据统计工具，例如 GA4

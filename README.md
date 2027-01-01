# my dev

Muzi Studio 的中文开发工具工作台。静态网页和 Windows x64 便携版共用同一套界面和处理逻辑。免费使用，不依赖付费 API、第三方 CDN 或数据库。

## Windows 桌面版 v0.2.0

Tauri 2 + React，八个工具内嵌在一个独立应用程序中。Windows x64 需要 WebView2 Runtime。可运行便携程序 my-dev.exe 或使用 my-dev-setup.exe 安装。两个文件均未签名。不要将旧版的 my dev.exe 与新版混用。

- Ctrl+N 新建工作区，Ctrl+Tab 切换标签，Ctrl+W 关闭标签。每个标签独立保存各工具在当前会话中的输入。
- Ctrl+O 打开本地 UTF-8 文本，新文件会进入独立标签。Ctrl+S 保存处理结果，Ctrl+Shift+S 保存输入。
- 标签中的圆点表示本次会话有编辑操作。关闭整个应用会清空所有工作区，请先保存需要的内容。
- 应用使用系统窗口和文件对话框，所有转换均可在离线环境运行。安装时如果缺少 WebView2，安装程序可能要联网获取运行时。

### 在 Windows 上构建

使用 Node.js 22、Rust stable MSVC 和 Visual Studio C++ 构建工具。在仓库根目录执行以下命令。

```powershell
npm install
npm test
npm run desktop
```

便携程序位于 target/release/my-dev.exe，安装包位于 target/release/bundle/nsis/。使用 --check-ui 启动会在标签页和 JSON 渲染检查后退出，返回码 0 表示通过。网页入口继续保留，桌面构建只生成 desktop-ui 下的副本。

## 网页版及旧版 v0.1.0 使用

- 网页版可直接用新版 Edge、Chrome 或 Firefox 打开 `index.html`。也可以把网页文件放在任意静态站点的同一目录。
- 旧版 v0.1.0 启动器请先完整解压，再双击 `my dev.exe`。启动器在常见安装目录查找 Edge，用独立应用窗口打开同目录的本地网页。找不到 Edge 时转用默认浏览器。启动器未签名，无需管理员权限。也可以直接打开同目录的 `index.html`。
- 输入区可粘贴文本或导入 UTF-8 文件（最多 256 KiB）。选择模式后自动运行，单击“示例”会替换当前输入。按 Ctrl+K 搜索，Ctrl+Enter 运行，Esc 还原面板。macOS 可用 Command。
- 切换工具会在内存中暂存输入。刷新前请下载结果。仅主题和收藏写入本地偏好。应用没有统计上报、账号或上传接口。

## 能力与边界

| 工具 | 行为 |
| --- | --- |
| JSON | 格式化、压缩、语法检查。按原始词法单元排版，保留长数字、重复键和键顺序。错误位置取决于浏览器。 |
| CSV / JSON | 逗号分隔，第一行必须是唯一非空列名。CSV 字段按字符串读取。JSON 数组按 JS 数值处理，大整数请用字符串。嵌套值转为文本，null 输出为空。导入电子表格前请检查不可信的公式。 |
| SQL | 常用 MySQL 语句关键字大小写和换行，保留常见引号与注释。仅做启发式排版，无法保证复杂 SQL 等价，请复核。 |
| MySQL 错误助手 | 解释 11 个 MySQL 8.0 常见错误码和一种隐式别名情形。不会执行查询。 |
| Base64 / URL | 支持 UTF-8 文本和 URL 组件双向转换。切换转换方向会复用上次成功输出。 |
| 正则 | 使用浏览器 JavaScript 语义，独立 Worker 限时 1.2 秒，最多 1000 处。输出为带高亮的原文。 |
| 文本对比 | 按行比较，用 + 和 - 标记变更。两侧行数乘积最多 400 万，总和最多 1 万。 |

## 开发与验证

网页运行无构建步骤。`engine.js` 提供处理逻辑，`app.js` 管理界面与交互，`style.css` 定义主题及响应式布局。两份 SVG 是项目图标与像素插画。

在 Node.js 20 或更新版本执行下列测试。

```sh
node --test test.cjs
```

在 x86-64 Linux 上使用 GCC、Bash 和支持 i386pep 的 GNU binutils 构建旧版 Windows 启动器目录。构建脚本只生成临时导入库和本地发行文件。分发时请保留整个 release 目录。

```sh
bash build.sh
```

Windows 人工验收应覆盖中文路径、空格路径、无网启动、窗口模式、文件导入、复制和结果下载。欢迎通过 Issues 报告可复现的问题，请先移除真实密钥和个人数据。

<div align="center">
  <img src="./app/assets/branding/app-icon.png" width="112" alt="Ask Many AI 图标">
  <h1>Ask Many AI</h1>
  <p><strong>把一个问题同时交给多个 AI，在一张可自由整理的画布上比较、追问与综合答案。</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
    <img src="https://img.shields.io/badge/架构-x64-59636f" alt="x64">
    <img src="https://img.shields.io/badge/Electron-31-47848f?logo=electron&logoColor=white" alt="Electron 31">
    <img src="https://img.shields.io/badge/版本-0.1.0-7167e8" alt="版本 0.1.0">
  </p>

  <p>
    <a href="../../releases/latest"><strong>下载 Windows 安装包</strong></a>
    ·
    <a href="#快速开始">快速开始</a>
    ·
    <a href="#开发与打包">开发与打包</a>
  </p>
</div>

![Ask Many AI 多模型工作台](./docs/images/workspace.png)

## Ask Many AI 是什么

Ask Many AI 是一款面向 Windows 的多模型并行问答桌面应用。你只需要在中心输入一次问题，应用就会把请求同时发送给已启用的模型，并以流式方式展示各自的回答。不同模型的答案以独立窗口呈现在同一张画布上，适合做观点对照、方案评审、代码思路比较、资料归纳和多轮追问。

应用不绑定单一 AI 服务商。API 地址、API Key 和模型均由用户自行配置；模型列表可以从服务商接口实时获取，也可以手动添加 OpenAI 兼容模型。

## 核心功能

### 多模型并行回答

- 一个问题同时发送给多个已启用模型。
- 每个模型独立流式输出，互不阻塞。
- 每个回答都可以单独停止、复制、隐藏和继续追问。
- 支持 `@AI` 选择本轮需要回答的模型。
- 支持为单个模型或整轮会话启用深度思考与联网搜索。
- 可指定“答案模型”，让某个模型汇总其他模型的观点。
- 显示读取、思考、正文输出与总用量；服务商未返回精确数据时使用本地估算。

### 无限画布工作台

- 对话窗口可拖动、缩放并从四周调整大小。
- 点击窗口会自动提升到最上层，方便处理重叠内容。
- 在空白处拖动画布，按住 `Ctrl` 滚动鼠标滚轮可缩放。
- “整理窗口”会自动排列当前会话中的所有窗口。
- 模型数量不设 9 个上限；9 个窗口时可自然形成九宫格。
- 可统一隐藏或显示顶栏、操作栏和思考过程。
- 暂时隐藏的窗口可在“已隐藏”面板中恢复、复制或删除。

### 模型提供商管理

- 服务商按启用状态排序，并支持搜索、开启、关闭和删除。
- API Key、API Base URL 和模型名均由用户自行填写。
- 同一服务商可以保存多个 API Key，并在发送时使用当前配置。
- 点击“获取模型列表”后实时请求服务商模型接口，不预置一长串失效模型。
- 支持手动添加模型、收藏常用模型、逐模型开启深度思考。
- 提供模型健康检测，并显示响应耗时。
- 支持新增自定义 OpenAI 兼容服务商。

![模型提供商管理](./docs/images/model-providers.png)

### 对话与内容展示

- 使用 Markdown 渲染标题、列表、表格、引用、链接和代码块。
- 使用 KaTeX 渲染行内公式与块级公式。
- 使用 DOMPurify 清理模型返回的 HTML，降低恶意内容风险。
- 自动识别并单独展示模型的思考过程。
- 支持针对单个模型继续对话，也支持让所有模型共同进入下一轮。
- 支持将文件拖入窗口或通过文件选择器上传，文件文本会作为问题上下文发送。

### 联网搜索

- 支持百度、必应或双搜索源。
- 搜索过程使用电脑现有网络，不会弹出可见浏览器窗口。
- 应用会抓取搜索结果摘要，并尝试读取可访问的结果页面后交给模型整理。
- 支持全局联网，也支持只让某一个模型联网。

> 搜索依赖公开页面结构与网络环境，并非百度或必应的付费官方搜索 API。网页改版、验证码、地区限制或反爬策略可能造成部分结果不可用。

### 历史对话

- 会话保存在本机，可重命名或删除。
- 支持创建、重命名和删除文件夹。
- 支持把对话拖入文件夹归档。
- 可清空当前会话或指定文件夹，执行前会再次确认。
- 新会话会自动进入当前选中的历史文件夹。

### 外观与个性化

- 浅色、深色、跟随系统三种主题。
- 预设主题色与自定义调色盘，默认主题色为 `#7167E8`。
- Mac 与 Windows 两套窗口控制样式。
- 柔和、平衡、清透三种界面质感。
- 可调窗口不透明度、字体大小和动画等级。
- 高性能模式提供更完整的毛玻璃、移动发光与过渡效果。
- 可调整模型温度、上下文长度、思考强度和用量显示方式。

![设置页面](./docs/images/settings.png)

## 快速开始

### 使用安装包

1. 前往 [Releases](../../releases/latest) 下载 `Ask-Many-AI-Setup-0.1.0-x64.exe`。
2. 运行安装程序，阅读并接受许可协议。
3. 有 `D:` 盘时默认安装到 `D:\Program Files\Ask Many AI`；否则默认安装到 `C:\Program Files\Ask Many AI`。安装页可以自行更改路径。
4. 安装完成后从桌面快捷方式或开始菜单打开 Ask Many AI。

### 首次使用

1. 阅读欢迎页并点击“下一步”。
2. 在引导页选择服务商，填写 API 地址与 API Key；暂时没有密钥时可以跳过。
3. 打开“模型提供商”，选择服务商后点击“获取模型列表”，或手动填写模型名。
4. 把需要使用的模型添加到列表并启用。
5. 返回工作台，在中心问题窗口输入内容并发送。

## 接口兼容性

Ask Many AI 会根据服务商使用不同请求格式：

| 接口类型 | 说明 |
| --- | --- |
| OpenAI Responses | OpenAI 官方接口 |
| Anthropic Messages | Anthropic 官方接口 |
| Gemini `streamGenerateContent` | Google Gemini 官方接口 |
| Ollama Chat | 本机或局域网 Ollama |
| OpenAI Chat Completions 兼容接口 | DeepSeek、OpenRouter、Groq 及大量第三方平台 |

应用内提供多个常见服务商模板，包括 DeepSeek、阿里云百炼、豆包、智谱开放平台、月之暗面、ModelScope、硅基流动、百度千帆、火山引擎、MiniMax、OpenAI、Anthropic、Gemini、OpenRouter、Groq、GitHub Models、Ollama 等。服务商可能随时调整接口、模型名称和权限，请以其官方文档与账号控制台为准。

## 数据与隐私

- API 请求由桌面应用直接发送到你配置的服务商。
- API Key、服务商配置、设置和历史记录保存在本机 Electron 用户数据目录。
- Windows 默认用户数据位置为 `%APPDATA%\ask-many-ai`。
- 项目本身不包含你的 API Key，也不需要把用户数据目录复制到项目中。
- 当前版本没有云同步，也没有遥测上报。
- API Key 属于敏感信息。请勿截图公开、提交到 GitHub，或把 `%APPDATA%\ask-many-ai` 分享给他人。

> 当前版本的密钥以本地应用数据形式保存，并未提供系统凭据保险库级别的加密保护。请只在可信电脑上使用，并为服务商密钥设置合理额度与权限。

## 开发与打包

### 环境要求

- Windows 10 或 Windows 11
- Node.js 18 或更高版本
- npm
- 构建安装程序时需要 Inno Setup 6

### 本地运行

```powershell
npm install
npm run dev
```

### 打包便携应用

```powershell
npm run dist
```

输出位置：

```text
release\Ask Many AI\Ask Many AI.exe
```

### 构建安装程序

```powershell
powershell -ExecutionPolicy Bypass -File scripts\package-installer.ps1
```

输出位置：

```text
release\installer\Ask-Many-AI-Setup-0.1.0-x64.exe
release\installer\Ask-Many-AI-Setup-0.1.0-x64.exe.sha256
```

## 项目结构

```text
Ask Many AI/
├─ app/                 前端界面、样式、字体、图标与第三方前端库
├─ electron/            Electron 主进程与安全桥接层
├─ installer/           Inno Setup 安装脚本、许可协议与安装页素材
├─ scripts/             Windows 打包与安装程序生成脚本
├─ docs/images/         README 截图
├─ package.json         项目元数据与运行脚本
└─ README.md            项目说明
```

## 常见问题

**为什么获取不到模型列表？**  
先检查 API 地址与 API Key。部分平台不提供标准模型列表接口，此时可以手动填写控制台中显示的模型 ID。

**为什么模型一直没有回答？**  
检查服务商是否启用、模型是否已添加、账户余额、模型权限和网络连接。也可以在模型提供商页面执行健康检测。

**联网搜索为什么不是当天信息？**  
公开搜索页可能返回缓存、聚合页或受地区影响的排序结果。应用会尽量识别日期，但不能保证所有页面都能被抓取或验证。

**可以同时运行两个 Ask Many AI 吗？**  
不可以。应用使用单实例锁，重复启动时会唤醒已经打开的窗口。

## 第三方组件

本项目使用 Electron、marked、DOMPurify 与 KaTeX。第三方组件和随附资源遵循各自许可证。项目当前未单独授予开源许可证。


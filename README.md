# 同济校园助手（Tongji Online Sidebar）

DSH 左侧栏的一个面板插件：把同济的课程作业、通知公告和常用校园入口收在一处。

<img src="docs/screenshots/panel-light.png" width="380" alt="待办与公告">
<img src="docs/screenshots/panel-dark.png" width="380" alt="深色模式">

## 它做什么

面板上有三类东西：

### 查询卡

点一下，把一句写好的指令填进当前会话的输入框，回车执行。实际查询由同仓库里的 [`skills/tongji-campus`](skills/tongji-campus) 技能完成，登录在你本机的浏览器里进行，凭据不经过这个插件。

### 入口卡

用系统浏览器打开对应网站。目前 37 个，按教务与校内课、考试与语言、在线课程平台、校园服务、缴费与生活、学术资源、升学与就业、选课与规划 8 组，顶部搜索框按标题、说明和关键词别名过滤（比如搜 `agi` 能找到「人工智能服务平台」）。

### 待办与公告

五路数据汇总，每张卡一个刷新按钮，不轮询：

| 来源 | 内容 |
|---|---|
| Canvas | 全部作业与提交状态（含没有截止时间的） |
| 1系统 | 通知公告（按发布时间倒序） |
| 学习通 | 收件箱通知 |
| 中国大学 MOOC | SPOC 课程进度 |
| 智慧树 | 待完成任务 |

结果缓存在本地，打开面板先显示上次的，点刷新才重新抓。抓取需要登录态，第一次会弹一个 Chrome 窗口让你登录，之后静默复用。

Canvas 那一栏特意没走技能自带的 `canvas upcoming`：它会丢掉 `due_at` 为 null 的作业，还会按 14 天窗口过滤，实测 25 项作业里 7 项没截止时间的全被吞掉（其中一项还没交）。面板改成直接读 `/api/v1/courses/:id/assignments`，规则是：

- 未提交的 → 一律列出，没有截止时间的也列（显示「无截止时间」）
- 已提交的 → 只留截止时间在前后 30 / 90 天内的，免得一堆陈年旧作业
- 排序 → 待提交（有截止的按时间从近到远）→ 待提交（无截止）→ 已提交

卡片默认露 5 项，超过的给一个「展开全部 N 项」。1系统公告一律按 `publishTime` 降序，不吃 API 的置顶顺序 —— 那三条置顶是 2022/2024/2025 年的老通知。

<img src="docs/screenshots/panel-links-light.png" width="380" alt="查询与入口">
<img src="docs/screenshots/panel-search.png" width="380" alt="搜索">

上面的截图用的是编造的演示数据 —— 真实面板里是你的课程名和通知标题。截图也来自早期版本：入口数量以文字为准，右上角的自动总结开关已经移除，定时摘要改为读本机 `settings.json`。

## 安装

需要 DSH Desktop 和 Node.js 22 或更高版本。仓库里有两部分：

- `lib/` `scripts/` —— 面板插件本体
- `skills/tongji-campus/` —— 查询卡依赖的技能，负责登录和各站点查询

### macOS / Linux

```bash
git clone https://github.com/Asaake-233/tongji-campus-assistant.git /tmp/tjca

# 1. 技能装到全局（所有工作区都能用）
cp -R /tmp/tjca/skills/tongji-campus ~/.dsh/skills/
cd ~/.dsh/skills/tongji-campus && npm ci --ignore-scripts   # 装 playwright-core

# 2. 插件本体放到插件目录（技能不用重复拷）
mkdir -p ~/.dsh/plugins/tongji-online-sidebar
cp -R /tmp/tjca/lib /tmp/tjca/scripts /tmp/tjca/docs \
      /tmp/tjca/package.json /tmp/tjca/README.md /tmp/tjca/LICENSE \
      ~/.dsh/plugins/tongji-online-sidebar/

# 3. 让 DSH 加载它
dsh plugin --profile desktop add ~/.dsh/plugins/tongji-online-sidebar
```

### Windows（PowerShell）

```powershell
git clone https://github.com/Asaake-233/tongji-campus-assistant.git "$env:TEMP\tjca"

# 1. 技能装到全局
Copy-Item -Recurse "$env:TEMP\tjca\skills\tongji-campus" "$HOME\.dsh\skills\"
Set-Location "$HOME\.dsh\skills\tongji-campus"
npm ci --ignore-scripts

# 2. 插件本体放到插件目录
$dest = "$HOME\.dsh\plugins\tongji-online-sidebar"
New-Item -ItemType Directory -Force $dest | Out-Null
foreach ($item in "lib", "scripts", "docs", "package.json", "README.md", "LICENSE") {
    Copy-Item -Recurse -Force "$env:TEMP\tjca\$item" $dest
}

# 3. 让 DSH 加载它
dsh plugin --profile desktop add $dest
```

技能的 `node_modules/` 没有提交（13M，`playwright-core` 而已），所以第 1 步要跑一次 `npm ci`（仓库里带了 `package-lock.json`）。浏览器默认自动探测 Chrome / Chromium / Edge，装在非默认位置时用 `TONGJI_ONLINE_CHROME` 指向可执行文件。

插件没有构建步骤，`lib/` 里就是最终代码。装完**完全退出并重开** DSH（macOS 是 ⌘Q 而不是 ⌘R；Windows 从托盘或任务管理器彻底退出）—— 宿主那一半不会热重载。

先跑一次自检，比直接开面板更容易看出哪里没配对：

```bash
cd ~/.dsh/plugins/tongji-online-sidebar
node scripts/smoke.mjs
```

它会打印解析到的路径、技能和 Chrome 在不在、缓存里各来源有多少条。

## 配置

路径都能用环境变量覆盖，默认值假设插件装在 `~/.dsh/plugins/`、技能装在 `~/.dsh/skills/` 下：

| 变量 | 默认 | 用途 |
|---|---|---|
| `DSH_WORKSPACE` | 用户主目录 | 工作区根 |
| `TONGJI_ONLINE_SKILL` | `~/.dsh/skills/tongji-campus/scripts/run.mjs` | 技能入口 |
| `TONGJI_ONLINE_HOME` | `~/.dsh/state/tongji-online` | 登录态、缓存、摘要设置 |
| `TONGJI_ONLINE_PLAYWRIGHT` | 技能里的 `playwright-core` | Playwright |
| `TONGJI_ONLINE_CHROME` | 自动探测 Chrome / Chromium / Edge | 浏览器可执行文件 |
| `TONGJI_ONLINE_CDP_PORT` | `9333` | 登录窗口的调试端口 |
| `TONGJI_ONLINE_SEAT_CAMPUS` | `嘉定` | 「图书馆空位」查询卡的默认校区 |
| `TONGJI_ONLINE_SEAT_FLOOR` | `六楼` | 默认楼层；空字符串表示查全部楼层 |

状态目录里的东西都别提交：`session.json` 是统一认证 cookie，`panel-cookies/*.json` 是各站的 storageState，都是明文凭据，权限 0600。

## 定时摘要

`scripts/digest.mjs` 会把数据源刷一遍，输出一份按紧急程度分好类的纯文本，可以直接贴进聊天。配合 DSH 的「自动化任务」就能每天定点收到：

```bash
node scripts/digest.mjs --scheduled
```

`--scheduled` 先读 `~/.dsh/state/tongji-online/settings.json`：`scheduledDigest` 为 `false` 时只输出一句跳过，`scheduledSources` 决定抓哪些来源，默认 Canvas + 1系统。这个文件只存在本机，不入库。

```
三天内
  · 第三章 实验｜Canvas 作业｜大学物理实验 · 待提交 · 还剩 2 天
一周以后
  · 第二十章测试 ×20｜智慧树 · 12-26 截止
课程进度
  · 线性代数（示例）｜MOOC 课程 · 已学 14/37 小节
```

## 它是怎么工作的

- `lib/index.js` —— 宿主侧，注册 `/tongji/data`（读缓存）、`/tongji/refresh`（抓取）、`/tongji/settings`（定时摘要设置）三个路由。
- `lib/client.js` —— 面板本体，一个自包含的客户端 bundle（`window.__ModuleLoader__` 协议）。
- `lib/panel.mjs` —— 缓存、刷新、五路数据源。
- `lib/scrape.mjs` —— 学习通 / MOOC / 智慧树的抓取，spawn 成独立进程跑 Playwright，不把浏览器塞进 Electron 主进程。
- `lib/login-cdp.mjs` —— 登录窗口。直接 spawn Chrome 可执行文件并开 CDP 端口，因为 `open -na --args` 会把参数丢掉、端口起不来。
- `lib/config.mjs` —— 所有路径解析都在这，别处不再拼路径。
- `skills/tongji-campus/` —— 独立的命令行技能，插件通过 `spawn` 调它（目前只用来做重新登录）。查询卡点下去只是把提示词填进会话，由 AI 去读技能文档再执行。

**关于那几个网页版没有待办页的**：MOOC 和智慧树的网页端没有跨课程的待办列表，所以这两张卡显示的是能拿到的东西 —— MOOC 显示 SPOC 课程进度，智慧树显示 `studyTask` 里的未完成任务。学习通的「待办」实际是收件箱通知流。

## 已知限制

- 主要在 macOS 上验证。Windows / Linux 已做 Chrome 路径探测和进程清理兼容，但还没有实机跑过完整流程；`login-cdp.mjs` 里的 `osascript` 抬窗仍是 macOS 专用，其他平台会跳过。
- 面板宽度是按侧栏（约 380px）排的三列，窗口拉很宽时卡片会显得空。
- 学习通 / MOOC / 智慧树的抓取依赖页面结构，对方改版就可能失效。
- 1系统公告的 `sessionId` 只有几小时有效期，过期后刷新会自动重登一次（可能弹窗）。
- Canvas 无截止时间的作业按「未提交就列出来」处理，所以一门课如果长期挂着一堆没截止的练习，它们会一直在列表里。
- 面板不轮询。想要新数据就点刷新。

## 许可

MIT

# Twilight Echo · 莱茵生命 R20.3 通用版（审计修复版）

Windows x64 本地音乐播放器社区修改版，包含 **Twilight Echo 1.3.1**（含两处渲染层增量修改，见 [location-host.cjs](location-host.cjs)）与 **莱茵生命 0.2.9** 插件的 R20.3 改动。

**[下载单插件包 `.tep`（约 30.6 MiB）](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/download/R20.3/com.twilightecho.experience.rhine-lab-0.2.9-R20.3.tep)** · **[下载 Windows 完整安装包（约 211 MiB）](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/download/R20.3/TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R20.3-Universal-x64-Audit.exe)** · [全部发布文件](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R20.3) · [R20.3 说明与测试记录](docs/R20.3-Audit.md) · [校验值](SHA256SUMS.txt)

## 两种安装方式（二选一）

### 方式 A：已有 Twilight Echo 1.3.1+ 的用户 — 单插件安装（推荐，约 30.6 MiB）

1. 前往 [R20.3 发布页](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R20.3) 下载 `com.twilightecho.experience.rhine-lab-0.2.9-R20.3.tep`（无需重装播放器，不改动宿主程序）。
2. 打开 Twilight Echo → **扩展 / 插件管理** → 选择 **安装本地插件包（`.tep`）**，选中刚下载的 `.tep` 文件并确认启用。
3. 在外观 / 完整界面中选择「莱茵生命」即可使用全部 R20.3 插件功能（256 条播放历史、研究室精简、通用离线分类、手柄优化与渲染修复等）。
4. 说明：歌词页顶部 `AUDIO RECORD` 本地目录点击定位需要宿主配合，在未打补丁的官方宿主上会自动隐藏，不影响其他任何功能。

### 方式 B：首次安装或需要完整功能 — Windows 完整安装包（约 211 MiB）

1. 前往 [R20.3 发布页](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R20.3) 下载约 211 MiB 的 `TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R20.3-Universal-x64-Audit.exe`。**升级 R20.3 请使用完整 EXE。**
2. 彻底退出正在运行的 Twilight Echo（包括托盘图标）。若此前安装过其他修改版，请先做好备份。
3. 双击 EXE 按中文向导安装。安装包已自带播放器、音频引擎、嵌入式 Python 3.13 运行时与补丁后的插件，无需额外安装 Node.js 或 Python。安装包未做数字签名，可用 [SHA256SUMS.txt](SHA256SUMS.txt) 核对哈希。
4. 首次启动后，在音乐库设置中添加本地音乐文件夹，扫描完成后打开「莱茵生命」。按 `F9` 开关研究室，`F10` 进入沉浸展示。

安装程序不附带任何个人曲库或商业唱片资源。通用分类在本地离线读取标签；可选「一键加歌」工具默认不开启自动扫描与音量守卫。

## 本次更新（R20.3）

详情与验证边界见 [docs/R20.3-Audit.md](docs/R20.3-Audit.md)：

- **歌词页文件定位**：顶部 `AUDIO RECORD` 后显示当前本地音频所在目录，点击调用资源管理器定位文件（线上曲目、无匹配记录及旧宿主不显示入口；长路径可悬停查看；切歌后丢弃过期返回结果）。通过对 Windows x64 宿主 `app.asar` 的两处渲染层增量修改增加 `player.currentFolder`（仅支持莱茵生命插件，校验读曲库与观察播放权限，定位还需播放控制权限，未修改主进程路径授权逻辑）。
- **完整播放历史（最多 256 条）**：保留最多 256 条已播放记录及当前位置；上一首按真实历史后退，下一首优先沿历史前进，到最早一条不再回跳；主动播放其他曲目从当前位置建立新的后续记录。顶部控件、预告卡与接入同一队列的控制键共用该逻辑。
- **研究室精简**：移除研究室标题旁的「沉浸展示」按钮和设置中的「立即展示」按钮；保留 `F9` 开关、`F10` 快捷键和自动待机设置。
- **其他修复与测试**：修复 ID3v1 代码 127 与活跃手柄切换/歌词缺失偏移问题；`test-history.cjs`、`location-queue.cjs`、`test-space.cjs` 与 `test.cjs` 全部通过。

## 源码与脚本说明

- 根目录 `patch.cjs`、`install.cmd`、`restore.cmd` 仅适用于原始插件增量补丁，**不能单独部署 R20.3 的完整功能**，请直接安装完整 EXE。
- `location-host.cjs`：宿主 `app.asar` 两处渲染层增量构建脚本（仅接受已知原版 1.3.1 文件）。
- `classify.cjs`：零依赖的通用离线流派分类模块，可在 Node.js 中单独引入。
- 完整 R20.3 插件与工具源码快照见 Release 附件 `R20.3-Audit-Source.zip`；文档目录：[R20.3 说明](docs/R20.3-Audit.md) · [R19 审计记录](docs/R19-Audit.md) · [离线说明书](docs/Guide.html) · [手柄操作说明](docs/操作.txt) · [独立补丁说明](docs/说明.txt)。

## 开源协议与声明

- 本仓库原创与衍生修改的补丁脚本及工具代码采用 [MIT License](LICENSE)（Copyright (c) 2026 LBEILC / RonaldDeng / aarondanielsnelson-ship-it）。
- GitHub Releases 中分发的完整 Windows 安装包包含上游 **Twilight Echo 1.3.1**（Apache-2.0，R20.3 含两处渲染层增量修改，见 [location-host.cjs](location-host.cjs)）、音频引擎内置 **FFmpeg / dstdec**（LGPL-2.1-or-later，未开启 GPL/nonfree）、**7-Zip 26.04**（LGPL/BSD）、**Electron / Chromium**、**Python 3.13.12**（PSF-2.0）、**MiSans 字体**（小米字体协议，非 MIT）等第三方组件；完整归属、修改声明与许可原文见 [NOTICE.md](NOTICE.md) 与 [licenses/](licenses/)。
- 本项目为社区衍生版本，视觉参考《明日方舟》特别映像「莱茵生命：访问」，相关商标、名称与美术元素权利归原权利人所有，不在 MIT 授权范围内。

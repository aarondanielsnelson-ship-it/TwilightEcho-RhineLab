# Twilight Echo · 莱茵生命 R19 通用版（审计修复版）

Windows x64 本地音乐播放器社区修改版，包含 **Twilight Echo 1.3.1**（未修改官方主程序）与 **莱茵生命 0.2.9** 插件的 R19 通用版及审计修复改动。

**[下载 Windows 完整安装包（R19 Audit）](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/download/R19/TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R19-Universal-x64-Audit.exe)** · [全部发布文件](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R19) · [审计修复记录](docs/R19-Audit.md) · [校验值](SHA256SUMS.txt)

## 第一次安装

1. 前往 [R19 发布页](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R19) 下载约 211 MiB 的 `TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R19-Universal-x64-Audit.exe`。**使用 R19 只需完整 EXE。**
2. 彻底退出正在运行的 Twilight Echo（包括托盘图标）。若此前安装过其他修改版，请先做好备份。
3. 双击 EXE 按中文向导安装。完整安装包已自带播放器、音频引擎、嵌入式 Python 3.13 运行时与补丁后的插件，无需额外安装 Node.js 或 Python。安装包未做数字签名，可用 [SHA256SUMS.txt](SHA256SUMS.txt) 核对哈希。
4. 首次启动后，在音乐库设置中添加自己的本地音乐文件夹，等待扫描完成后打开「莱茵生命」。按 `F9` 打开研究室，`F10` 进入沉浸展示；整理旧曲库请先退出播放器，再从开始菜单打开「曲库整理与恢复」。

安装程序不附带任何个人曲库或商业唱片资源。通用分类在本地离线读取标签；可选的「一键加歌」工具会扫描本地音频并可按需联网补充资料与歌词，自动扫描与音量守卫默认关闭。详细说明安装后可在开始菜单查看，或阅读离线说明书 [docs/Guide.html](docs/Guide.html)。

## 本次更新亮点（R19 Audit）

完整 18 项审计修复范围与验证边界见 [docs/R19-Audit.md](docs/R19-Audit.md)：

- **分类与标签增强（F-01～04, F-16）**：`classify.cjs` 读取宿主流派表与曲目标签，补齐 ID3 数字代码、斜杠、括号与常用中/英/日/韩别名映射，仅在缺乏直接证据时回退到专辑 ID 并跳过 `fallback:`；音频扫描工具增强 FLAC 多值、`YEAR`/`DATE`/`ORIGINALDATE`、ID3v1 流派与旧编码兼容及 `--force`。
- **渲染、封面与帧率节拍（F-05～09）**：高刷屏下按相邻帧间隔合计判断持续负载（避免把刷新量化误判为慢帧）；总览绕过景深并同步 `maxblur`；动态/静止/总览静止贴图上传限额 `2/4/8`；修复材质/着色器绑定与预览缓存交接；移除多余的 `350ms` 低倍率延长并去重悬停通知。
- **手柄与生命周期（F-10～14, F-15）**：兼容通用手柄、POV 帽、负轴静止校正、多设备独立状态及震动回退；用 `AbortController` 统一管理新增事件监听、观察器、定时器与手柄；正式构建移除 `F8` 测试入口；播放结束判定增加有限时长与进度保护。
- **交互与安装安全（F-17～18）**：保留 R19 通用版 `WASD`、双击播放、暂停续播、空格/`Esc` 及预告栏焦点保护；补丁脚本支持文件锁定重试、临时文件清理、快速进程检查与相对路径/PATH 查找。

## 仓库补丁脚本说明（重要）

> [!NOTE]
> 根目录的 `patch.cjs`、`classify.cjs`、`install.cmd`、`restore.cmd` 与 `test.cjs` **仅面向原版莱茵生命 0.2.9 插件的 R17 审计修复基线**，**请勿在 R19 或个人版上直接执行**。使用 R19 请直接下载 Release 中的完整 EXE。

- `classify.cjs`：零依赖的通用离线流派分类模块，可单独在 Node.js 中引入。
- `node patch.cjs test [原始插件文件路径]`：验证原始哈希、锚点与模块语法，并执行 `test.cjs`（不会执行安装）。
- `docs/`：[审计修复记录](docs/R19-Audit.md) · [离线使用说明书](docs/Guide.html) · [手柄操作说明](docs/操作.txt) · [R17 独立补丁说明](docs/说明.txt)

## 开源协议与声明

- 本仓库原创与衍生修改的补丁脚本及工具代码采用 [MIT License](LICENSE)（Copyright (c) 2026 LBEILC / RonaldDeng / aarondanielsnelson-ship-it）。
- GitHub Releases 中分发的完整 Windows 安装包包含上游 **Twilight Echo 1.3.1**（Apache-2.0）、音频引擎内置 **FFmpeg / dstdec**（LGPL-2.1-or-later，未开启 GPL/nonfree）、**7-Zip 26.04**（LGPL/BSD）、**Electron / Chromium**、**Python 3.13.12**（PSF-2.0）、**MiSans 字体**（小米字体协议，非 MIT）等第三方组件；所有组件均保留其原始许可，完整清单、源码出处与许可原文见 [NOTICE.md](NOTICE.md) 与 [licenses/](licenses/)。
- 本项目为社区衍生版本，视觉参考《明日方舟》特别映像「莱茵生命：访问」，相关商标、名称与美术元素权利归原权利人所有，不在 MIT 授权范围内。

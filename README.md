# Twilight Echo · 莱茵生命 R17 通用版

Windows x64 本地音乐播放器社区修改版，包含 **Twilight Echo 1.3.1**（未修改官方主程序）与 **莱茵生命 0.2.9** 插件的 R17 补丁改动。

**[下载 Windows 完整安装包](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/download/R17/TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R17-Universal-x64.exe)** · [全部发布文件](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R17) · [校验值](SHA256SUMS.txt)

## 第一次安装

1. 前往 [R17 发布页](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R17) 下载约 210 MiB 的 `TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R17-Universal-x64.exe`（GitHub 自动生成的 Source code 仅包含补丁源码与声明文件）。
2. 彻底退出正在运行的 Twilight Echo（包括托盘图标）。若此前安装过其他修改版，请先做好备份。
3. 双击 EXE 按中文向导安装。完整安装包已自带播放器、音频引擎、嵌入式 Python 3.13 运行时与补丁后的插件，无需额外安装 Node.js 或 Python。安装包未做数字签名，可用 [SHA256SUMS.txt](SHA256SUMS.txt) 核对哈希。
4. 首次启动后，在音乐库设置中添加自己的本地音乐文件夹，等待扫描完成后打开「莱茵生命」。专辑架使用 `↑` `↓` 浏览，`Enter` 打开，`Esc` 定位当前播放歌曲的歌词。

安装程序不附带任何个人曲库或商业唱片资源。通用分类在本地离线读取标签；可选的「一键加歌」工具会扫描本地音频并可按需联网补充资料与歌词，自动扫描与音量守卫默认关闭。详细说明安装后可在开始菜单查看，或阅读离线说明书 [docs/Guide.html](docs/Guide.html)。

## R17 手柄与操作

| 操作 | 手柄 |
| --- | --- |
| 翻专辑、选曲目、左右切换区域/栏目 | 左摇杆或十字键（歌单第 1 首再上推可切到顶部「歌单 / 专辑介绍」栏目） |
| 切换分类（专辑架）/ 切换上一张·下一张专辑（详情页） | LB / RB |
| 切歌、快退或快进 | 轻按 LT / RT 切歌，按住约 0.4 秒调进度 |
| 确认、返回 | A / B |
| 播放高亮专辑或暂停（详情页无曲目时直播选中曲）、定位歌词 | X / Y |
| 变速选曲（歌单）、快翻专辑、滚动简介与歌词、居中定位 | 右摇杆上下，按下 RS 在详情页定位当前播放曲目 / 歌词页居中 |
| 按键说明、快捷菜单、性能浏览测试 | View / Menu（键盘 `F8` 或底部「连切测试」） |

手柄需支持标准映射；切到播放器窗口前台后，按任意键并松开以激活。

## 补丁工程与开发

本仓库提供 R17 通用版补丁脚本、离线分类模块、单元测试与文档。仅对已有兼容 **莱茵生命 0.2.9** 插件打补丁时，请先确认本机已安装 Node.js 并彻底退出播放器后运行 `install.cmd`（仅接受匹配基线哈希的文件，支持从官方原版、R16、R16 通用版及 R17 升级，`restore.cmd` 可还原备份）。

- `patch.cjs`：应用界面增强、播放历史、动态分辨率（DRS）、详情页多曲目/栏目/记忆位置导航与手柄支持改动。
- `classify.cjs`：零依赖的通用离线流派分类模块，可在 Node.js 中单独引入；运行 `node test.cjs` 验证多语言流派合并及一万张模拟专辑性能测试。
- 文档说明：[插件安装说明](docs/说明.txt) · [手柄操作说明](docs/操作.txt) · [离线使用说明书](docs/Guide.html)

## 开源协议与声明

- 本仓库原创与衍生修改的补丁脚本及工具代码采用 [MIT License](LICENSE)（Copyright (c) 2026 LBEILC / RonaldDeng / aarondanielsnelson-ship-it）。
- GitHub Releases 中分发的完整 Windows 安装包包含上游 **Twilight Echo 1.3.1**（Apache-2.0）、音频引擎内置 **FFmpeg / dstdec**（LGPL-2.1-or-later，未开启 GPL/nonfree）、**7-Zip 26.04**（LGPL/BSD）、**Electron / Chromium**、**Python 3.13.12**（PSF-2.0）、**MiSans 字体**（小米字体协议，非 MIT）等第三方组件；所有组件均保留其原始许可，完整清单、源码出处与许可原文见 [NOTICE.md](NOTICE.md) 与 [licenses/](licenses/)。
- 本项目为社区衍生版本，视觉参考《明日方舟》特别映像「莱茵生命：访问」，相关商标、名称与美术元素权利归原权利人所有，不在 MIT 授权范围内。

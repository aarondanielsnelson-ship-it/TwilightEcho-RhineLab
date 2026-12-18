# Twilight Echo · 莱茵生命 R16 通用版

Windows x64 本地音乐播放器，包含 Twilight Echo 1.3.1 和莱茵生命 0.2.9 的 R16 改动。

**[下载 Windows 完整安装包](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/download/R16/TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R16-Universal-x64.exe)**　·　[全部发布文件](https://github.com/aarondanielsnelson-ship-it/TwilightEcho-RhineLab/releases/tag/R16)　·　[校验值](SHA256SUMS.txt)

## 第一次安装

1. 下载发布页中约 210 MiB 的 EXE。GitHub 自动生成的源码包只包含补丁工程。
2. 退出正在运行的 Twilight Echo。如果装过其他修改版，请先备份。安装程序会更新同路径下的播放器和同版本插件。
3. 双击 EXE，跟随中文向导安装。运行完整版无需另外安装 Node.js 或 Python。安装包未进行数字签名，可用上面的 SHA-256 校验值核对文件。
4. 在音乐库设置中添加自己的音乐文件夹，等待扫描完成后打开「莱茵生命」。专辑架用 ↑ ↓ 浏览，Enter 打开，Esc 定位当前歌词。

安装程序不附带个人曲库。通用分类在本地读取音乐标签。可选的一键加歌工具会扫描音频并可联网查询歌曲资料和歌词；自动扫描与音量守卫默认关闭。完整说明在安装后的开始菜单中，也可以从发布页下载 HTML 离线阅读。

## R16 操作

| 操作 | 手柄 |
| --- | --- |
| 翻专辑、选曲目、左右切换焦点 | 左摇杆或十字键 |
| 上一分类、下一分类 | LB / RB |
| 切歌、快退或快进 | 轻按 LT / RT 切歌，按住约 0.4 秒调进度 |
| 确认、返回 | A / B |
| 播放高亮专辑或暂停、定位当前歌词 | X / Y |
| 快翻专辑、滚动歌词、居中 | 右摇杆上下，按下居中 |
| 按键说明、快捷菜单 | View / Menu |

手柄需支持标准映射。将播放器置于前台，按键并松开以激活。按键逻辑已用模拟输入测试，实体设备的震动与兼容性尚未全面验证。

## 补丁与开发

仓库包含通用版补丁源码、分类模块、示例测试与说明。完整播放器以编译好的安装包发布。仅更新插件时，请确认已有兼容的莱茵生命 0.2.9 构建和 Node.js，彻底退出播放器后运行 `install.cmd`。版本校验未通过时请勿强制覆盖。`restore.cmd` 可恢复打补丁前的初始插件备份。

- `patch.cjs` 应用播放器界面、播放历史、动态分辨率和手柄改动。
- `classify.cjs` 可单独用于 Node.js 项目。运行 `node test.cjs` 验证多语言分类和一万张模拟专辑。
- [插件安装说明](说明.txt) · [操作说明](操作.txt)

## 署名

感谢 Twilight Echo、RonaldDeng 和 [LBEILC / RhineLabUI](https://github.com/LBEILC/RhineLabUI)。这是社区修改版。上游插件的代码许可与资源来源见 [LICENSE](LICENSE) 和 [NOTICE.md](NOTICE.md)。字体、模型、音频和其他第三方资源保留各自的权利说明。

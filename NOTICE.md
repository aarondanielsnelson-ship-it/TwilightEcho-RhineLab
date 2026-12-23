# 版权、许可与第三方声明 (NOTICE)

本文件说明本仓库（社区补丁工程及 R20.3 完整安装包）及 GitHub Releases 中分发的 Windows 完整安装包与补丁包的版权归属、第三方组件许可及非代码资产边界。

## 1. 本仓库代码范围（MIT License）

- 本仓库中的补丁与工具脚本（`patch.cjs`、`classify.cjs`、`test.cjs`、`install.cmd`、`restore.cmd`）以及配套文档（`README.md`、`docs/`）由本仓库维护者编写或维护，沿用根目录 [LICENSE](./LICENSE)（MIT License）。
- 完整 Windows 安装包内附带的辅助工具脚本（`tools/add-songs.ps1`、`tools/fastscan.py`、`tools/fetch-lyrics.py`、`tools/flacmeta.py`、`tools/id3lite.py`、`tools/pipeline.py` 及 `extras/volume-guard.ps1` 等）同样按本项目 MIT 协议提供，不主张对上游代码或第三方素材享有原创权利。
- 本项目为独立社区衍生版本，与上游项目作者（Px-asen / Twilight Echo contributors、RonaldDeng、LBEILC）及《明日方舟》官方制作方无任何隶属、赞助或授权关系。

## 2. 上游项目署名

| 项目 / 模块 | 版权与作者 | 许可证 | 上游地址 |
| --- | --- | --- | --- |
| **RhineLabUI**（三维档案界面与开场动效基础） | Copyright (c) 2026 LBEILC | MIT | https://github.com/LBEILC/RhineLabUI |
| **莱茵生命音乐适配版**（Rhine-Music-Demo / `com.twilightecho.experience.rhine-lab` 0.2.9） | Copyright (c) 2026 RonaldDeng | MIT | https://github.com/RonaldDeng/Rhine-Music-Demo |
| **Twilight Echo**（1.3.1 播放器本体与内置插件生态） | Copyright (c) Twilight Echo contributors / Pxasen.com | Apache-2.0 | https://github.com/Px-asen/Twilight_Echo |

## 3. Release 完整安装包（EXE）第三方组件说明

GitHub Releases 中发布的完整安装包（`TwilightEcho-Setup-1.3.1-RhineLab-0.2.9-R20.3-Universal-x64-Audit.exe`）打包了 Twilight Echo 1.3.1 官方构建（仅对 `resources/app.asar` 渲染层做了两处增加 `player.currentFolder` 的增量修改，脚本见 [location-host.cjs](./location-host.cjs)，保留原 Apache-2.0 协议并未修改主进程路径授权逻辑）、打好 R20.3 补丁的莱茵生命 0.2.9 插件、嵌入式 Python 运行时及辅助脚本。各组件保留其原许可证，不被本仓库统一改授 MIT：

### 3.1 核心播放器与桌面运行时
- **Twilight Echo 1.3.1 本体**（`resources/app.asar` 等，含 [location-host.cjs](./location-host.cjs) 所述两处渲染层增量修改）：**Apache License 2.0**。原文见 [licenses/APACHE-2.0.txt](./licenses/APACHE-2.0.txt)，上游完整第三方归属声明见 [licenses/TWILIGHT-ECHO-THIRD-PARTY-NOTICES.txt](./licenses/TWILIGHT-ECHO-THIRD-PARTY-NOTICES.txt)（对应上游 tag `v1.3.1`）。
- **Electron**：**MIT License**，原文见 [licenses/ELECTRON-LICENSE.txt](./licenses/ELECTRON-LICENSE.txt)。
- **Chromium 与内嵌 `ffmpeg.dll`**：遵循 Chromium 及各内置开源组件许可，随安装包附带于安装目录 `LICENSES.chromium.html`。

### 3.2 原生音频引擎（`resources/audio-engine/`）与压缩工具（`resources/automix-stems/`）
- **FFmpeg（解码与处理）及 vendored `dstdec`（SACD DST 解码核心）**：经核查上游 `v1.3.1/audio-engine/vcpkg.json` 与构建脚本，音频引擎采用 `vcpkg` `x64-mingw-static` 构建，依赖 `ffmpeg` 与 `libebur128`，**未启用 `--enable-gpl` 或 `--enable-nonfree`**，属于 **LGPL-2.1-or-later** 构建（静态链接入未修改的官方 `twilight-audio-engine.dll`）。完整许可原文见 [licenses/LGPL-2.1.txt](./licenses/LGPL-2.1.txt)，对应源码与构建脚本公开于上游仓库 `Px-asen/Twilight_Echo`（`v1.3.1`）。
- **miniaudio 0.11.25**：**MIT No Attribution (MIT-0)**，原文见 [licenses/audio-engine/miniaudio-LICENSE.txt](./licenses/audio-engine/miniaudio-LICENSE.txt)。
- **libebur128**：**MIT License**，原文见 [licenses/audio-engine/ebur128-COPYING.txt](./licenses/audio-engine/ebur128-COPYING.txt)。
- **Steinberg VST3 SDK v3.8.0_build_66**（`twilight-vst3-host.exe` / `twilight-vst3-scanner.exe`）：**MIT License**，详见 [licenses/TWILIGHT-ECHO-THIRD-PARTY-NOTICES.txt](./licenses/TWILIGHT-ECHO-THIRD-PARTY-NOTICES.txt)。
- **Twilight AutoMix 模型与 DSP**（`resources/audio-engine/automix-native/`）：
  - `Beat This small0`（CPJKU）：**MIT License**，见 [licenses/audio-engine/Beat-This-LICENSE.txt](./licenses/audio-engine/Beat-This-LICENSE.txt)
  - `Signalsmith Stretch 1.3.2` / `Signalsmith Linear`：**MIT License**，见 [licenses/audio-engine/Signalsmith-Stretch-LICENSE.txt](./licenses/audio-engine/Signalsmith-Stretch-LICENSE.txt) 与 [licenses/audio-engine/Signalsmith-Linear-LICENSE.txt](./licenses/audio-engine/Signalsmith-Linear-LICENSE.txt)
  - `YAMNet`（TensorFlow Models）：**Apache License 2.0**，见 [licenses/audio-engine/YAMNet-LICENSE.txt](./licenses/audio-engine/YAMNet-LICENSE.txt)
- **7-Zip Extra 26.04（`resources/automix-stems/7za.exe`）**：Copyright (C) 1999-2026 Igor Pavlov，主体为 **GNU LGPL-2.1-or-later**，部分代码适用 **BSD-3-Clause**（ZSTD 解压）及 **BSD-2-Clause**（XXH64），详见 [licenses/7ZIP-LICENSE.txt](./licenses/7ZIP-LICENSE.txt) 与 [licenses/7ZIP-NOTICE.txt](./licenses/7ZIP-NOTICE.txt)。

### 3.3 嵌入式 Python 运行时（`tools/runtime/`）
- **Python 3.13.12 Windows Embeddable Package**：遵循 **Python Software Foundation License Version 2**（并附随内嵌 OpenSSL 3.0.18、SQLite 3.50.4、libffi 等声明），原文见 [licenses/PYTHON-PSF-LICENSE.txt](./licenses/PYTHON-PSF-LICENSE.txt)。
- 说明：R20.3 安装包**未捆绑** `ncmdump.exe`（`tools/pipeline.py` 仅在用户本机存在该工具时按需调用）。

### 3.4 莱茵生命 0.2.9 插件字体与前端依赖
- **MiSans 字体**（`MiSans-Light.woff2` / `MiSans-Regular.woff2` / `MiSans-Demibold.woff2` / `MiSans-Bold.woff2`）：Copyright © 2020-2025 Beijing Xiaomi Mobile Software Co.,Ltd.，按 MiSans 字体协议随应用原样嵌入；**不是 MIT**，不得将字体文件作为独立字体包或商品再分发。详见 [licenses/MISANS-NOTICE.txt](./licenses/MISANS-NOTICE.txt) 与 [licenses/MISANS-LICENSE.pdf](./licenses/MISANS-LICENSE.pdf)。
- **Twilight Echo 歌词解析模块**（上游插件 `src/lyrics/vendor/` 编译产物）：保留 Twilight Echo contributors 权利，采用 **Apache License 2.0**，见 [licenses/APACHE-2.0.txt](./licenses/APACHE-2.0.txt)。
- **前端与工具依赖**：
  - `Three.js`（MIT）：[licenses/plugin/three.txt](./licenses/plugin/three.txt)
  - `Rolling Number`（MIT）：[licenses/plugin/rolling-number.txt](./licenses/plugin/rolling-number.txt)
  - `music-metadata`（MIT）：[licenses/plugin/music-metadata.txt](./licenses/plugin/music-metadata.txt)
  - `OpenCC-JS`（MIT，所用 OpenCC 字典数据另受 Apache-2.0 约束）：[licenses/plugin/opencc-js.txt](./licenses/plugin/opencc-js.txt) 与 [licenses/plugin/opencc-js-third-party.md](./licenses/plugin/opencc-js-third-party.md)
  - `@xmldom/xmldom`（MIT）：[licenses/plugin/xmldom.txt](./licenses/plugin/xmldom.txt)

## 4. 非代码素材与原作 IP 免责

- 本项目视觉灵感参考《明日方舟》特别映像「莱茵生命：访问」，相关作品名称、商标、标志、设定与美术元素的知识产权归原权利人所有，**不在 MIT 授权范围内**。插件内置 `.glb` 三维模型、界面图标、程序编配音频（`.ogg`）及演示封面保留原作者与来源权利，代码复用者不得将其视为已获商业再授权。
- 真实歌曲音频、商业专辑封面、个人曲库索引及用户在本地通过工具或播放器联网查询的歌词/元数据缓存，**均不随本仓库或任何发布安装包分发**，相关权利归各自权利人所有。
- 如发现署名遗漏或版权/许可合规问题，请在本仓库提交 Issue 说明具体文件与来源以便及时核对修正。

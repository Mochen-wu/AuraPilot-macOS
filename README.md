# AuraPilot · 极光领航

面向 macOS 的 ASUS ROG 灯光与设备状态工具，以 ROG Strix G16 G614JVR 为主要实测机型。

[项目网站](https://mochen-wu.github.io/AuraPilot-macOS/) · [使用指南](https://mochen-wu.github.io/AuraPilot-macOS/guide.html) · [实机截图](https://mochen-wu.github.io/AuraPilot-macOS/gallery.html) · [来源与致谢](ACKNOWLEDGEMENTS.md)

[![AuraPilot 实机界面](docs/images/screen-5.png)](https://mochen-wu.github.io/AuraPilot-macOS/gallery.html)

图集也收录了软件的石墨灰、冰蓝和粉紫渐变主题实拍。

## 能做什么

| 功能 | 使用说明 |
| --- | --- |
| 键盘背光 | G614JVR 的适配配置可用 macOS 原生键盘亮度调节。 |
| 氛围灯、灯效与电源锁 | AuraPilot 管理颜色、预设、灯效与 LED 电源状态。灯区与行为取决于设备协议。 |
| 状态栏与监测 | 快速查看设备和可用的传感器读数。部分功能依赖驱动与固件。 |
| 兼容性诊断 | 检查输出设备、协议与连接状态。其他机型需单独验证。 |

## 下载与开发

- [仓库打包文件](Releases/) · [GitHub Releases](https://github.com/Mochen-wu/AuraPilot-macOS/releases)
- [架构](docs/02-架构.md) · [硬件协议](docs/03-硬件协议笔记.md) · [可行性](docs/01-可行性报告.md)
- [原版 README（归档）](README.archived.md)保留原有构建、权限和排错细节。当前公开下载与本地开发版本可能不同，请以包内版本号为准。

## 致谢

本项目的协议调研、报文核对与界面实现，站在了多个开源项目的肩膀上。完整清单（含许可证与证据文件）见 [`ACKNOWLEDGEMENTS.md`](ACKNOWLEDGEMENTS.md)。核心来源：

- **[G-Helper](https://github.com/seerge/g-helper)**（MIT）：ACPI-WMI 端点、Aura 模式码、Falchion / 电源锁位、逐键映射的核心参考。
- **[macRogAuraCore](https://github.com/black-dragon74/macRogAuraCore)**（BSD-3）：内置键盘 17 字节 Feature 协议、握手帧与速度查表。
- **[asus-numberpad-driver](https://github.com/asus-linux-drivers/asus-numberpad-driver)**：G533 触控板小键盘的 HID 命令与 5×4 坐标分区。
- **[ROG Gaming Center](https://www.asus.com/)**：状态栏功能、内置预设与图标资源来源。
- **OpenRGB / Linux asus-wmi / SMCNvidiaGPUStatus / ASUSFanSMC / VirtualSMC / VoodooI2C / SCIMKiller / NKeyBlocker** 等：协议交叉验证、传感器与驱动适配参考。
- **感谢workdubby Ai 协助写、整合代码。
- **感谢 [asus‑linux‑drivers/asus‑numberpad‑driver](https://github.com/asus-linux-drivers/asus-numberpad-driver) 启用触控版内置小键盘的适配项目以及该项目的所有作者。
---

### AI 协作

AuraPilot 在整个开发过程中使用 AI 辅助，主要包括 ChatGPT / Codex、WorkBuddy 和豆包。ChatGPT / Codex 也协助了本网站与项目文档的设计、编写和整理。启动台图标由 WorkBuddy 生成。项目由 Mochen-wu 维护。软件全程使用 AI 辅助制作，可能仍有错误或疏漏，敬请谅解，欢迎通过 GitHub Issues 反馈。

## 许可证

[GNU GPL v3.0](LICENSE)。项目名称中的第三方品牌仅用于识别兼容设备与参考来源。

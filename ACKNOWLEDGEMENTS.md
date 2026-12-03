# 致谢 · Acknowledgements

AuraPilot 能做成，站在了很多开源项目与工具的肩膀上。下面按「协议 / 灯效」「触控板小键盘」「系统遥测与驱动」「界面与功能」「构建工具」分类列出来源、许可证与在本项目中的用途。

> **立场说明**：本项目主要**引用协议常量、字节布局与行为描述**，而非拷贝上游源代码。注释里出现「照搬 / 逐字节核对 / 移植」的地方，指的是协议数据（报文结构、位图、模式码），不是把上游的 .cs / .py 源码原样搬进来。若某处确实复刻了实现逻辑，均在此文件标明出处。

---

## 一、协议 / 灯效（核心）

### G-Helper · seerge/g-helper
- 链接：https://github.com/seerge/g-helper
- 许可证：**MIT**（`scripts/fetch-upstream.sh` 中明确标注）
- 用途：最核心的协议参考。ACPI-WMI 端点与 `DeviceSet`、`AuraMode` 模式码、Falchion 外设协议（`AsusKeyboard.cs` / `Aura.cs` / `AsusHid.cs`）、`AuraPowerMessage` 电源锁位图、`DetectBacklightType` / `HasLightbar` 探针解码、`packetMap` / `packet4Zone` 逐键映射、primers、远程桥 agent 侧实现。
- 证据：`docs/03-hardware-protocol.md`、`Core/Sources/AuraCore/Protocol/ProtocolLibrary.swift`、`StrixDirectReport.swift`、`Model/AuraModels.swift`、`Model/PowerLock.swift`、`G614JVR-真机事实.md`。

### macRogAuraCore · black-dragon74/macRogAuraCore
- 链接：https://github.com/black-dragon74/macRogAuraCore
- 许可证：**BSD-3-Clause**（源码中明确标注）
- 用途：内置键盘灯主力协议。17 字节 Feature Report、`single_static` 字节布局、速度查表 `{0xE1,0xEB,0xF5}`、`initialize_keyboard` 握手帧（"ASUS Tech.Inc."）、SET/APPLY 流程，以及「不调用 `IOHIDDeviceOpen`、直接对枚举到的接口发报告」的做法。
- 证据：`docs/03-hardware-protocol.md`、`ProtocolLibrary.swift`、`Transport/HIDTransport.swift`、`Core/Sources/AuraProbe/main.swift`。

### rogauracore · Will Roberts（Linux 原始项目）
- 许可证：源码中未标明
- 用途：上述 macOS 实现的上游源头，协议算法的最初来源，经 macRogAuraCore 间接引用。

### nnrohu fork（macRogAuraCore 的 2025 分支）
- 许可证：源码中未标明
- 用途：内置键盘字节布局的对照来源之一。

### OpenRGB
- 许可证：源码中未标明
- 用途：ASUS Aura USB 控制器公开协议资料（`RGBController_AsusAuraUSB`），用于论证灯控「走同一条路」的可行性。
- 证据：`docs/03-hardware-protocol.md`、`docs/01-feasibility.md`。

### Linux 内核 · `drivers/platform/x86/asus-wmi.c`
- 许可证：源码中未标明（Linux 内核实际为 GPL-2.0）
- 用途：ACPI-WMI 端点定义的交叉验证来源。
- 证据：`docs/03-hardware-protocol.md`、`docs/01-feasibility.md`。

### HidSharp（G-Helper 使用的 .NET HID 库）
- 许可证：源码中未标明
- 用途：报文布局参考——缓冲区首字节为 report ID、长度含 ID。
- 证据：`Core/Sources/AuraCore/Transport/HIDTransport.swift`。

---

## 二、触控板小键盘

### asus-numberpad-driver · asus-linux-drivers
- 链接：https://github.com/asus-linux-drivers/asus-numberpad-driver
- 许可证：源码中未标明
- 用途：G533 触控板小键盘。HID Feature Report `0x0D = [0x14,0x03,cmd,0xAD]`（cmd `0x60` 解锁 / `0x01` 激活亮灯 / `0x00` 关闭灭灯）、`layouts/g533.py` 的分区、5×4 坐标映射。
- 证据：`App/G533/G533NumberPad.swift`、`VERSION`、`App/StatusBar/StatusBarController.swift`。

### VoodooI2CHID（VoodooI2C 项目）
- 许可证：源码中未标明
- 用途：G533 触控板的上游驱动。它已持有设备，本项目因此刻意不调用 `IOHIDDeviceOpen`（否则 `0xE00002E2` 独占冲突），改为直接对已枚举接口发 Feature Report。

---

## 三、系统遥测与驱动

### ROG Gaming Center（华硕官方 Windows 软件，专有）
- 用途：v0.50 合并的功能与图标来源——系统遥测（CPU / 内存 / 电池健康 / 运行时长）、GameVisual gamma 显示配置、开机自启（`SMAppService`）、关窗保持运行、状态栏图标资源、内置预设（Dragon Breath / Ocean Breathing 等）。
- 证据：`App/System/SystemTelemetry.swift`、`App/System/DisplayController.swift`、`Core/Sources/AuraCore/System/DisplayProfile.swift`、`App/UI/ROGBrandImage.swift`、`VERSION`。

### SMCNvidiaGPUStatus（macOS 显卡状态栏工具）
- 许可证：源码中未标明
- 用途：`GPUIdentity`（IORegistry 遍历 `IOPCIDevice`，vendor `0x10de` 回退）、`kern.nvgpu*` 完整字段集、`kern.nvgutil` 占用进程。
- 证据：`Core/Sources/AuraCore/Sensors/NvidiaGPUReader.swift`、`App/UI/GPUDetailCard.swift`。

### SMCNvidiaGPU 2.1 kext / nullmoth NVRM 3.1
- 许可证：源码中未标明
- 用途：`kern.nvgpu*` sysctl 数据来源；诊断页会提示 kext 与驱动版本不匹配（读数全 0）的情况。

### ASUSFanSMC.kext（黑苹果风扇 kext）
- 许可证：源码中未标明
- 用途：从 IORegistry 的 `Sensors` 字典直读 EC 风扇（CPU Fan / VGA Fan / 3rd Fan）。真机验证它是本机风扇读数的可信来源，优先于 AppleSMC 回退。
- 证据：`Core/Sources/AuraCore/Sensors/ASUSFanSensorReader.swift`。

### VirtualSMC（黑苹果 SMC 插件）
- 许可证：源码中未标明
- 用途：提供 `F0Ac` / `F1Ac` 等风扇键，作为 kext 缺席时的回退来源。

### SCIMKiller
- 许可证：源码中未标明
- 用途：右键菜单「重启中文输入法（修复卡键）」复刻其做法（`pkill -9 -x SCIM` + `pkill -9 -f SCIM_Extension`）。
- 证据：`App/StatusBar/StatusBarController.swift`。

### NKeyBlocker（北讯，`com.beixun.NKeyBlocker.if13`）
- 许可证：源码中未标明
- 用途：右键菜单「重载 NKeyBlocker 驱动…」用 `kmutil unload/load` 免重启重载。
- 证据：`App/StatusBar/StatusBarController.swift`。

---

## 四、构建与工具

### XcodeGen · yonaskolb/XcodeGen
- 链接：https://github.com/yonaskolb/XcodeGen
- 许可证：源码中未标明
- 用途：从 `project.yml` 生成 `AuraPilot.xcodeproj`（构建工具，非代码借鉴）。
- 证据：`Makefile`、`README.md`。

### hidcmd / numpad-port（本地工具）
- 用途：G533 唤醒链路调试时的备用通道，非内置代码。

### Apple 平台技术
- 用途：IOHIDDevice / AppleSMC / ColorSync / MultitouchSupport 等系统 API 为平台能力，非开源代码借鉴。

---

## 五、边界说明

以下项目**只作为对照，明确不抄**：

- **FX707ZM**（参考工程）：不抄其 EC MMIO 地址与偏移（`G614JVR-真机事实.md`）。
- **Asus System Control Interface / Armoury Crate**（华硕专有）：不复刻其 `127.0.0.1` 私有回环协议。

---

## 六、许可证关系

- G-Helper 为 **MIT**，macRogAuraCore 为 **BSD-3-Clause**——两者都允许在保留署名的前提下引用与再分发。本项目只引用协议常量与行为描述，未拷贝其源码。
- 其余上游项目多数未在源码中标明许可证；本项目同样只使用其公开的协议信息与行为描述。
- AuraPilot 自身以 **GPL-3.0** 发布。

如果你发现某处来源被遗漏或归属有误，欢迎提 issue 指正——开源协作贵在把账算清楚。

## 公开仓库原版 README 致谢

本项目的协议调研、报文核对与界面实现，站在了多个开源项目的肩膀上。完整清单（含许可证与证据文件）见 [`ACKNOWLEDGEMENTS.md`](ACKNOWLEDGEMENTS.md)。核心来源：

- **[G-Helper](https://github.com/seerge/g-helper)**（MIT）：ACPI-WMI 端点、Aura 模式码、Falchion / 电源锁位、逐键映射的核心参考。
- **[macRogAuraCore](https://github.com/black-dragon74/macRogAuraCore)**（BSD-3）：内置键盘 17 字节 Feature 协议、握手帧与速度查表。
- **[asus-numberpad-driver](https://github.com/asus-linux-drivers/asus-numberpad-driver)**：G533 触控板小键盘的 HID 命令与 5×4 坐标分区。
- **[ROG Gaming Center](https://www.asus.com/)**：状态栏功能、内置预设与图标资源来源。
- **OpenRGB / Linux asus-wmi / SMCNvidiaGPUStatus / ASUSFanSMC / VirtualSMC / VoodooI2C / SCIMKiller / NKeyBlocker** 等：协议交叉验证、传感器与驱动适配参考。
- **感谢workdubby Ai 协助写、整合代码。
- **感谢 [asus‑linux‑drivers/asus‑numberpad‑driver](https://github.com/asus-linux-drivers/asus-numberpad-driver) 启用触控版内置小键盘的适配项目以及该项目的所有作者。
---

## AI 协作

AuraPilot 在整个开发过程中使用 AI 辅助，主要包括 ChatGPT / Codex、WorkBuddy 和豆包。ChatGPT / Codex 也协助了本网站与项目文档的设计、编写和整理。启动台图标由 WorkBuddy 生成。项目由 Mochen-wu 维护。软件全程使用 AI 辅助制作，可能仍有错误或疏漏，敬请谅解，欢迎通过 GitHub Issues 反馈。

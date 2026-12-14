# [模组更新] 听歌档案 v1.4.0（Folium 2 兼容 / 倾斜密铺封面墙与点阵热力图海报）

### 模组 id / Mod id

listening-archive

### 版本 / Version (tag or commit)

v1.4.0

### 发布渠道 / Channel

保持不变 / Keep current

### 更新说明 / What changed

本次更新至 **v1.4.0**：升级至 Folium 2 清单契约（`folium: 2`、`contexts: ["main"]`、`repository`、`bugs`、`folia: ">=0.8.0"`，不设版本上界），客户端运行时版本检查同时兼容 Folium 2.x 与 Folium 1.7+，适配最新 Folia（0.8.x）及 `folium-compound` 规范；全新重构界面为 Folia 原生 Bravais 风格的 `-4°` 竖向倾斜密铺封面墙（支持 12×8 块内精确换挡 `6×6` 展开与最小揭示镜头移动）与 Tempera 风格点阵热力图海报信息缝（全年 365 日双半年度点阵一览、月／周／日／7×24 时段切换、内嵌 `folium.ui.back()` 圆形返回按钮与可折叠书脊），并修复当期为空时的误导提示。权限、网络端点与本机统计口径不变。

关联原提交 #61（已正式收录 v1.2.4）。本次沿用同一模组 ID、登记的源码仓库及目录，不另起网易云模组。

源码仓库：https://github.com/imicola/folia-listening-archive
模组目录：`dist/listening-archive`

**1. 使用 Folium 1.7 官方接口恢复网易云档案**

按 #61 及 chthollyphile/folia-major#788 的建议迁移：登录状态使用 `folium.account.getState('netease')`，监听 `account.changed`；平台数据通过实验性 `folium.experimental['platform.raw']` 读取。

新增网易云最近一周／所有时间听歌榜单，以及累计／本周／本月听歌报告。云端平台快照与 Folia 本机统计分别保存，不将云端次数混入本机记录，也不生成虚构的逐次播放轨迹。

只调用以下三个只读接口，均由用户主动点击同步触发：

| 接口 | 参数 | 用途 |
| --- | --- | --- |
| `user_record` | `type: 1` / `type: 0` | 最近一周／所有时间榜单，读取歌曲元数据与平台播放次数 |
| `listen_data_total` | 无 | 累计听歌报告 |
| `listen_data_realtime_report` | `type: 'week'` / `type: 'month'` | 本周／本月听歌报告 |

不传 `uid`、Cookie、Token、URL 或代理参数，会话与当前用户身份由宿主管理。不调用账号写入、登录或听歌记录上报接口。

**2. 权限变化与数据边界**

相对已收录的 v1.2.4，仅新增 `platform.netease.read`；`experimental` 仅新增 `platform.raw`。

- `platform.netease.read`：仅用于上述榜单和报告读取，不申请 `platform.netease.write` 或 `net.fetch`。
- `filesystem.data`：原用途不变，并在模组专属数据目录保存处理后的云端快照与报告字段映射。
- `stageLayers`：原用途不变，通过公开播放页接口取得封面。
- `playback.control`：原用途不变，用于用户主动播放／追加队列；通过公开 `playSong` / `enqueue` 操作，不清空原队列。

账号接口仅使用昵称和不透明的 `accountKey`，不读取宿主登录凭据、本机服务端口、IndexedDB 曲库或宿主打包模块，不模拟快捷键。无开发者遥测，不下载或执行远程代码。用户主动导出本机备份仍通过 `api.paths.documents` 写入「文档/Folia 听歌档案备份」。

换号／退出时取消旧请求并清除旧账号云端快照、报告与单位映射；核对响应的账号键，避免晚到响应串号。本机听歌记录不受清理影响。请求可取消、20 秒超时，模组处理的响应限制为 4 MiB；错误不回显原始平台文本。报告持久化前过滤凭据类字段和任意文本，仅保留必要的数字数据。

原始报告字段不属于稳定语义契约。对已与网易云原生显示核对的主字段提供默认映射：累计 `data.totalDuration` 按秒；本周／本月 `data.listenTimeDistributionBlock.playDuration` 按分钟。已有手动设置优先，未知字段不猜单位。时间戳、天数、次数和睡眠分项不作为主收听时长；切换手动字段须重新确认单位，保存端也验证候选字段。旧缓存误选时间戳时显示未知，不用曲长乘播放次数估算。

**3. 兼容声明与升级**

需要 Folia >=0.8.0（Folium 2）。清单声明 `folium: 2`、`contexts: ["main"]`、`repository`、`bugs` 与 `folia: ">=0.8.0"`（不设上界，避免后续版本触发过期拦截），客户端同时兼容 Folium 2.x 与 Folium 1.7+。Folia 0.7.x 用户可继续使用 v1.3.3。权限、端点与本机存储目录（`mods-data/listening-archive/files/`）保持不变。

升级前可导出本机记录，完整替换模组程序目录并保留 `mods-data/listening-archive`；不要同时启用相同 ID 的副本。旧私有接口版本的云端缓存会重置，需重新同步并确认报告单位，本机记录保留。

**4. 验证范围**

本地类型检查、78 项自动测试（含全部 192 种 12×8 块内展开让位穷举与全墙零碰撞校验）、构建及打包 main／worker 集成检查通过，并已通过 `folium-compound` 官方 `validateManifest` 清单与 16:9 预览图校验。深浅主题、窄窗和低性能模式的界面检查使用合成数据。

2026-10-25 使用本人真实网易云账号在 Folia v0.7.22 / 模组 v1.3.2 中取得周榜及累计／周／月报告，三项时长的字段与单位已与网易云原生页面对照一致。此证据确认报告读取和这三条映射；本轮未补充新版总榜、云端播放及换号等流程的独立真机验收证据，不将自动测试或单账号结果外推为所有线上流程均已验证。v1.3.3 新增自动映射与防误选逻辑由自动测试验证。

本次渠道字段继续保留原正式发布申请，等待维护者决定实验接口的渠道规则；若 `platform.raw` 只能进入先行测试，我们接受按先行测试收录。新提交仍请重新审查，不沿用旧版本的签名结论。

### 确认 / Confirmations

- [x] 新版本同样不收集或上传用户数据，也不下载并执行远程代码（除非这是它明确声明的功能） / The new version does not collect user data or run remote code unless that is its declared purpose

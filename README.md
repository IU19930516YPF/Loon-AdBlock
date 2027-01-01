# Loon-AdBlock

自用 Loon 综合去广告 + 分流：规则 + 插件，基于开源项目整理。

## 一键订阅（推荐）

Loon → 配置 → 插件 → 右上角 + → 从链接导入：

```
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/Loon-AdBlock.plugin
```

一个链接包含：去广告规则（REJECT）+ 按策略组分流 + 开屏去广告脚本。
策略组名须与你 Loon 内一致（Google / Spark / Instagram / X / Telegram / TikTok /
YouTube / Netflix / Streaming / Threads / AI / GitHub / Microsoft / Muse /
PUBG / HSBC专用 / wise专用 / PayPal_美国专用），未命中的流量走你原来的兜底规则。

## 分开用

| 文件 | 说明 | Loon 导入位置 |
|------|------|---------------|
| `rule/AdBlock.list` | 综合去广告规则（约 780 条）：广告/追踪域名拦截 | 规则 → 右上角 + → 从链接导入 |
| `plugin/AdBlock.plugin` | 综合去广告插件：开屏广告去除（B站/京东/爱奇艺/美团等）+ 知乎去广告 | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/AdBlockPlus.plugin` | **去广告强力版**：740 条开屏/广告 URL 拦截（含美团 openscreen 新接口）+ 52 条广告清理脚本 + 知乎去广告，拦截开屏广告以及所有广告 | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/VirtualLocation.plugin` | **虚拟定位**（独立自研）：修改 Apple 网络定位返回坐标实现虚拟定位，在插件设置里填经纬度 | 配置 → 插件 → 右上角 + → 从链接导入 |
| `rule/Routing.snippet` | 分流规则片段（[Rule] 整段）：按个人策略组定制，App → 策略组映射 + 国内直连 + 兜底 | 配置 → 编辑配置 → [Rule] 区粘贴（见文件头使用方法） |
| `rule/AWAvenue-Ads.list` | 秋风 AWAvenue 纯广告档增量（135 条精确域名，去重补缺，已并入一键订阅） | 规则 → 右上角 + → 从链接导入 |
| `rule/Ximalaya.list` | 喜马拉雅去广告规则（38 条，已并入一键订阅） | 规则 → 右上角 + → 从链接导入 |
| `rule/JD.list` | 京东去广告规则（配合 JD 插件脚本使用，已并入一键订阅） | 规则 → 右上角 + → 从链接导入 |
| `rule/NeteaseMusic.list` | 网易云音乐去广告规则（7 条，已并入一键订阅） | 规则 → 右上角 + → 从链接导入 |
| `plugin/XimalayaAdBlock.plugin` | 喜马拉雅去广告完整版（含 3 条接口复写，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/JDAdBlock.lpx` | 京东去广告 v2（适配 15.9.50+，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/NeteaseMusicAdBlock.lpx` | 网易云音乐去广告 v2（适配 9.5.x，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/12306.lpx` | 铁路 12306 去广告（开屏，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Amap.lpx` | 高德地图去广告（开屏/打车/搜索推广，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/BOC.lpx` | 中国银行去广告 | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/CMBChina.lpx` | 招商银行去广告（开屏/首页横幅） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/CMCC.lpx` | 中国移动去广告（开屏） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/CheLaiLe.lpx` | 车来了去广告（广告接口/流量位，需 MITM；含全设备 UDP 443 拦截） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Didi.lpx` | 滴滴出行去广告（开屏/弹窗/推广） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/GitHub.lpx` | GitHub 优化（改 Accept-Language 缓解拉取限制） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Goofish.lpx` | 闲鱼去广告（开屏/信息流推广，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Huazhu.lpx` | 华住会去广告（开屏/弹窗） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Hupu.lpx` | 虎扑去广告（开屏/信息流/评论区推广） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/JDPure.lpx` | 京东去广告 JDPure（与 JDAdBlock.lpx 二选一，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Keep.lpx` | Keep 去广告（开屏/弹窗，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Leisu.lpx` | 雷速体育去广告（开屏/评论区广告） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Meituan.lpx` | 美团去广告（开屏/搜索热词/购物车推荐，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/PDDPure.lpx` | 拼多多去广告（底栏/首页精简/信息流广告，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Pupu.lpx` | 朴朴去广告（开屏/首页横幅，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Qunar.lpx` | 去哪儿去广告（需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Taobao.lpx` | 淘宝去广告（开屏/埋点；已删上游全拦行） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/TaobaoFlashPure.lpx` | 淘宝闪购去广告（饿了么，需 MITM；脚本为 v19） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/Umetrip.lpx` | 航旅纵横去广告（开屏/运营位/信息流，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/WeiboPure.lpx` | 微博去广告（信息流/评论区/我的页精简，需 MITM） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/YouTube.lpx` | YouTube 去广告（信息流/搜索/播放广告，需 MITM；不含后台播放） | 配置 → 插件 → 右上角 + → 从链接导入 |
| `plugin/PingMe.plugin` | **PingMe 自动签到**（自有优化版 v1.2.1）：多账号签到+视频奖励，30 秒超时+失败重试 3 次，抓参一体；脚本 `script/PingMeSignin.js`（基于 fmz200/奶思 版优化） | 配置 → 插件 → 右上角 + → 从链接导入 |

> 会员本地改写类插件（喜马拉雅 / 不背单词 / 4K影视 / HelloTalk）已于 2026-10-22 迁至独立仓库 [Loon-VIP](https://github.com/IU19930516YPF/Loon-VIP)，本仓库只放去广告与签到类。

分开导入链接（raw）：

```
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/rule/AdBlock.list
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/rule/Ximalaya.list
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/rule/JD.list
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/rule/NeteaseMusic.list
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/AdBlock.plugin
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/AdBlockPlus.plugin
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/VirtualLocation.plugin
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/XimalayaAdBlock.plugin
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/JDAdBlock.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/NeteaseMusicAdBlock.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/12306.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Amap.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/BOC.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/CMBChina.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/CMCC.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/CheLaiLe.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Didi.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/GitHub.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Goofish.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Huazhu.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Hupu.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/JDPure.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Keep.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Leisu.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Meituan.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/PDDPure.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Pupu.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Qunar.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Taobao.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/TaobaoFlashPure.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/Umetrip.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/WeiboPure.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/YouTube.lpx
https://raw.githubusercontent.com/IU19930516YPF/Loon-AdBlock/main/plugin/PingMe.plugin
```

## 新增来源（2026-10-16）

- **喜马拉雅去广告**：[XM040523/ximalaya-adblock](https://github.com/XM040523/ximalaya-adblock)（上游更新 2026-10-14）—— 38 条广告/埋点域名拦截 + 3 条接口复写；规则已并入 `rule/Ximalaya.list`（一键订阅自动生效），完整版（含 MITM 复写）见 `plugin/XimalayaAdBlock.plugin`
- **京东去广告 v2**：[zbsdsb/loon-adblock-plugins](https://github.com/zbsdsb/loon-adblock-plugins)（上游更新 2026-08-12）—— 适配京东 App 15.9.50+ 新协议；规则见 `rule/JD.list`，插件见 `plugin/JDAdBlock.lpx`，脚本已 vendoring 到 `script/JD_remove_ads_v2.js`
- **网易云音乐去广告 v2**：同上仓库（上游更新 2026-08-14）—— 适配网易云 9.5.x 开屏/推荐位广告；规则见 `rule/NeteaseMusic.list`，插件见 `plugin/NeteaseMusicAdBlock.lpx`，脚本已 vendoring 到 `script/NeteaseCloudMusic_ads_v2.js`
- **Loon 模块索引**：[hahapkpk/loon-index](https://github.com/hahapkpk/loon-index)（Web 工具，非规则）—— 在线索引 30+ 作者的 Loon 去广告模块，可按更新时间搜索、一键复制导入：<https://hahapkpk.github.io/loon-index/>

## 新增来源（2026-12-08）

- **分 App 去广告插件集**：[aoomee/Loon-Adblock](https://github.com/aoomee/Loon-Adblock)（上游更新 2026-12-07，28 个 `.lpx` 分 App 插件 + 7 个自有脚本）—— 本次只选择性并入 23 个主流 App 插件（京东 JDPure / 拼多多 / 淘宝 / 淘宝闪购 / 闲鱼 / 美团 / 朴朴 / 高德 / 滴滴 / 车来了 / 12306 / 航旅纵横 / 去哪儿 / 华住会 / 中行 / 招行 / 移动 / 微博 / 虎扑 / Keep / 雷速 / YouTube / GitHub），见上表；脚本全部 vendoring 到 `script/`，生产订阅不再依赖第三方远程脚本。
- **未并入的 5 个**：51CG / 91Porn / HeiLiao（成人站插件）；Soul（含“解锁私聊”付费功能解锁，超出广告范畴）；YouTubeEnhance（含后台播放、日志抓包导出等增强功能）。
- **远程脚本 vendoring**：kokoryh 12306.js、ishowshu 高德/闲鱼/Keep/朴朴 4 个、Hey-sayiwanna 淘宝闪购 v19、Maasea YouTube response.js、aoomee 自有 7 个（京东/拼多多/美团/去哪儿/航旅/微博/车来了），均已逐个核对内容（无外发请求、无凭据窃取、无 `eval` 动态执行），与拉取时原版逐字节一致。
- **本地修正**：淘宝删除上游 `USER-AGENT,"淘宝*",REJECT` 一行（无作用域，会拦截淘宝全部请求导致 App 不可用）；淘宝闪购上游引用的 v14.js 已 404，改用当前最新 v19.js；WeiboPure `[Argument]` 按 Loon 原生格式整理；全部 `[Script]` 行统一为 Loon 原生无空格 `key=value` 形式。
- **安全扫描**：28 份 `.lpx` 与 14 份脚本直读，无 zijieapi / novelapp / bytegoofy / 字节系整域拦截；仅雷速单条 `tnc3-alisc1.zijieapi.com` 广告子域与车来了 `ctobsnssdk.com` 穿山甲 SDK 后缀等定向拦截。
- **注意**：JDPure 与仓库现有 `plugin/JDAdBlock.lpx` 功能重叠，二选一，不要同时启用；车来了含一条全设备 UDP 443（QUIC）拦截，App 会回落 TCP，一般无感；雷速体育为比分类 App，相对小众。

以上新增内容均已做安全扫描（无 zijieapi/novelapp/bytegoofy 等危险关键字，无字节系整域拦截）。

## 上游来源

- 规则基于 [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) 的 `rule/Loon/Advertising/Advertising.list`（上游更新 2026-10-28）
- 插件基于同仓库的 `rewrite/Loon/AdvertisingScript/AdvertisingScript.plugin`（上游更新 2025-06-06）
- 强力版插件另含同仓库的 `rewrite/Loon/Advertising/Advertising.plugin`（上游更新 2025-08-26，740 条 rewrite 拦截）
- 除下述番茄/红果处理外，其余内容与上游原版一致

## 番茄小说 / 红果短剧去广告：已禁用

原因：市面常见的番茄小说去广告片段（如 `FanQieNovel.snippet`）含有
`host-suffix, zijieapi.com` 等过度拦截规则，会把字节系 App 的通用内容接口
一起拦截，导致番茄小说、红果短剧打不开。

本仓库已逐行核查：规则文件中不含此类整域拦截；插件中不添加两 App 的去广告
条目。如需两 App 的去广告，请使用单独维护的修复版片段（见文件头注释），
不要直接套用网上流传的原版。

## 使用注意

- 插件中的开屏去广告脚本需要开启 MITM 并在 iPhone 上信任 Loon 证书才生效
- 纯规则拦截（REJECT）不需要 MITM，导入即生效
- 如某 App 出现异常，先在 Loon 里停用本插件/规则排查

## 更新

上游有重要更新时手动同步。同步日期见各文件头注释。

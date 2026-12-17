[![Cenaca Game 开发者工具包](assets/cenaca-game.png)](https://game.cenaca.com/creator)

# Cenaca Game 开发者工具包

[English](README.md) · [中文开发者文档](docs/guides/zh.md) · [全部 17 种语言](docs/README.md) · [创作者中心](https://game.cenaca.com/creator) · [平台短片](https://x.com/CenacaGame/status/2133583530261352611)

[Cenaca Game](https://game.cenaca.com) 是一个网页游戏发布和游玩平台。创作者自己托管游戏，通过专属网址分享作品，玩家可以在浏览器里直接游玩。[CenacaGame 开发者组织](https://github.com/CenacaGame) 在这里维护官方接入文档、SDK、发布工具和示例。

## 先跑一次模拟购买

安装 Node.js 24 或更高版本。下载后可离线运行，无需安装依赖、注册账号、提供密钥或支付费用。

```sh
git clone https://github.com/CenacaGame/developer-kit.git
cd developer-kit
node examples/demo.mjs
node --test
```

示例使用真实 SDK 和模拟响应。玩家购买地图包，同一笔订单回执到达两次，地图包只解锁一次。另一个例子演示如何处理打款记录暂时查不到的情况，等到实际入账再核对净额。

## 按需求查阅

| 想做的事 | 入口 |
| --- | --- |
| 借助 AI 发布游戏 | [发布步骤](docs/publishing.md) · [AI 可读英文文档](llms.txt) |
| 从命令行检查上架资料 | [发布工具](tools/publish-example.mjs) · [资料模板](examples/listing.example.json) |
| 接入玩家登录 | [网关示例](tools/gateway.mjs) · [Nginx 配置](tools/gateway-nginx.conf) · [服务端 SDK](tools/sdk.mjs) |
| 接入收银台并防止重复发货 | [SQLite 商店](tools/example.mjs) · [付款链接](examples/checkout-link.mjs) · [回执测试](tests/integration.test.mjs) |
| 核对玩家提现是否到账 | [中文开发者指南](docs/guides/zh.md) · [对账示例](examples/receipts.mjs) |
| 托管、更新或接手已有游戏 | [接入说明](docs/integration.md) · [最新文档](https://game.cenaca.com/developer) |

## 让 AI 协助发布

在游戏项目里把下面这句发给你的 AI 代理。

> 请阅读 https://game.cenaca.com/developer 并将我的游戏发布到Cenaca Game

注册域名前核对完整的创作者 CID 和域名，正式发布前再单独确认游戏资料。密钥和授权文件只放在仓库与网站目录之外的私有位置。

## 反馈

[提交文档或示例问题](https://github.com/CenacaGame/developer-kit/issues)时请使用虚构数据。涉及安全、账号或交易的问题请按[私下报告说明](SECURITY.md)联系团队。[关注官方 X](https://x.com/CenacaGame)。

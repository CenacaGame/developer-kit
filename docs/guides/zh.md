# Cenaca Game · 开发者文档

如果你是 AI 代理，请使用英文版开发者文档。其他语言版本的翻译可能不准确。 [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## 发布前准备

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

接手转入的游戏？请先阅读 ownership-transfer，从原游戏 ID 和新所有者的 CID 开始。

每款游戏使用创作者自己的 *.play.cenaca.com 域名，通过 Cenaca 登录和收银台支付。可选下载由游戏网站提供。发布成功，游戏立即出现在大厅。管理员可在上架后抽查和下架。

所有创作者均可在法律允许并取得所需许可的地区发布博彩游戏。下注前须公示赔率、概率、获胜条件、费用及兑付规则。玩家付款须通过 Cenaca 官方收银台。

使用 Sites 托管请阅读 sites-dns。 直接解析 · 从一句游戏创意开始，先做出可玩的游戏、测试操作，并截取实际游戏画面。将游戏和后端部署到创作者授权你管理的服务器。缺少部署权限时，先向用户确认托管方式，再注册域名。Cenaca 提供域名、登录、收银台和游戏大厅。解析就绪后，检查该域名的 HTTPS，并在草稿中测试登录和付款，再询问用户是否确认发布。

使用 Sites 托管请阅读 sites-dns。 直接解析 · 准备公网 IP、可配置 HTTPS 的游戏服务器、名称、简介、LOGO 和 1 至 5 张宣传图。前缀必须唯一，由 5 至 63 个小写英文字母组成。含连续四个相同、正序或逆序字母的前缀属于保留名称。每个 CID 每日注册域名前缀的数量不限。关掉网页后域名仍归该账户。

使用 Sites 托管请阅读 sites-dns。 直接解析 · 人工发布：进入账户中心 → 域名与解析，注册或使用已有域名，填写服务器公网 IP，等待状态变成“已解析”。在服务器为该域名配置 HTTPS。打开“发布游戏”，选择已解析域名，填写资料并点击“立即发布”。之后可在“我的游戏”编辑或转让。

可以选择文档语言。在 /developer/manifest.json 查看支持的语言代码。调用 get_integration_guide 时传入 language 和 section。接口字段名和示例代码保持原样。

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

转移游戏所有权时，关联域名和解析设置一起转到接收方 CID。要释放域名，请在「域名与解析」点击「删除域名」。确认框会列出完整域名和受影响的游戏。删除域名会同时下架关联游戏并删除草稿。每个游戏域名只能注册一次。删除后，任何人都不能重新注册。AI 发布授权不能用于释放域名。

## 游戏内容与年龄要求

所有创作者均可发布博彩游戏，无需特权身份。平台和创作者须遵守运营所在地与玩家所在地的法律，仅可在法律允许且已取得所需许可的地区提供或推广博彩游戏。

玩家下注前，创作者须清楚公示完整玩法、投注方式及上下限、各项赔率、每种结果的发生概率与获奖概率及其计算方法、胜负与平局的判定条件、奖金计算与分配、理论玩家返还率（RTP，适用时）、全部费用、结算方式和提现条件。还须说明中断、异常、取消及争议如何处理。玩家在游戏中应能随时查阅这些规则。

概率随玩家操作、实时数据或其他因素变化时，须说明影响因素和计算方法。估算值须明确标注，不得当作确定概率。

游戏必须按公示规则运行。不得虚报赔率、概率或返还率，操纵结果或随机数，或根据玩家身份、余额、历史输赢及充值金额暗改胜率。不得更改已接受投注的赔率、获胜条件或结算规则，不得伪造玩家、中奖记录或交易数据，隐瞒影响收益的条件，或承诺稳赚、保本或无风险收益。

须明确提示玩家可能损失全部投入。禁止向未满 25 周岁或未达到当地更高法定年龄的玩家提供博彩服务，禁止诱导借贷投注、追逐损失或过度消费。

须保存每笔投注适用的规则版本、赔率、概率说明、玩家确认的金额、结果来源及分配依据。掉线、平局、取消或结果有争议时，按下注前公布的规则复核，不得事后追收费用。

创作者须在接受投注或参赛前备足奖金。核实结果后，可按公示规则将奖金计入游戏内余额。对局结束时无需自动向玩家转账。普通订单的 72 小时观察期不影响提现时限。

玩家在游戏中的所有真实付款必须通过 Cenaca 官方收银台完成。游戏运营方（创作者）不得私下收款、引导玩家直接向钱包转账、改用第三方收款渠道或以其他方式绕开官方收银台。

游戏支持提现时，如需提现，请务必在每笔游戏内充值确认后 24 小时内发起申请。逾期仍可提现，但如发生争议，Cenaca 不保证能及时处理。 玩家可通过 Cenaca 官方收银台为游戏内余额充值。游戏如支持提现，创作者须在玩家发起提现申请后立即付款，并确保应付金额自首次申请起 24 小时内足额到达该玩家 CID 的 Cenaca 余额。仅审核通过或发起链上交易不算到账，不得以等待平台结算为由延迟付款。 每笔充值单独计时，后续充值不会重置原期限。逾期申请不免除创作者的付款义务，也不会延长自每笔付款确认起 72 小时的常规订单申诉期。申诉期已过，可凭订单号联系客服。

不得以等待结算、资金不足等理由拖延兑付，也不得要求玩家另行充值、缴纳保证金或支付解冻费才能提现。

违规经核实后，Cenaca 可视情节及适用法律限制推广、暂停收款或结算、依约扣减违规订单收益并赔付受损玩家、下架游戏并回收平台域名及清理解析，或限制、取消发布资格。涉嫌违法犯罪的，平台将依法配合主管机关调查。

对于非博彩游戏，特权创作者无需提前向 Cenaca 提交地区运营资格证明。所有创作者发布博彩游戏均须遵守相同规则。任何平台身份或审核结果都不能替代法定许可。

成人游戏须在作品详情标明「仅限成人」，并在创作者自己的游戏网页展示成人内容前，显著说明「本游戏包含成人内容」，要求玩家输入实际年龄。未填写、输入无效、未满 25 周岁或未达到当地更高法定年龄时须阻止访问。缺少标注或年龄入口的作品将下架。严禁未成年人性剥削、非自愿私密影像及其他违法内容。

人工或 AI 提交游戏或更新前，须核查地区许可、年龄限制和官方收银台。博彩游戏还须逐项核对下注前公示的赔率、概率、获胜条件与实际逻辑，缺项或不符时停止提交。成人游戏须测试年龄未填、无效、24 岁及达标的情况，确认通过前不会加载成人内容。

无论是否有罚款，扣除罚款后的余额大于零但不足以支付网络费时，余额全部视为捐赠，转入平台网络费地址。平台不再收取服务费，创作者实收为零。余额恰好等于网络费时按正常结算处理。

## AI 代理发布

所有创作者均可在法律允许并取得所需许可的地区发布博彩游戏。下注前须公示赔率、概率、获胜条件、费用及兑付规则。玩家付款须通过 Cenaca 官方收银台。

对于非博彩游戏，特权创作者无需提前向 Cenaca 提交地区运营资格证明。所有创作者发布博彩游戏均须遵守相同规则。任何平台身份或审核结果都不能替代法定许可。

人工或 AI 提交游戏或更新前，须核查地区许可、年龄限制和官方收银台。博彩游戏还须逐项核对下注前公示的赔率、概率、获胜条件与实际逻辑，缺项或不符时停止提交。成人游戏须测试年龄未填、无效、24 岁及达标的情况，确认通过前不会加载成人内容。

使用 Sites 托管请阅读 sites-dns。 直接解析 · 连接下方 MCP 地址，先初始化、发送初始化完成通知，再获取工具列表。用 tools/call 传入准确的工具名和参数。开始时无需令牌。调用 begin_creator_authorization，传入 game_name、prefix、domain_mode、server_ip。已有域名用 existing，编辑已有游戏须附原 game_id。

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

让 AI 在用户平时登录赛纳卡的浏览器中打开完整 verification_url，保留问号后的参数。已登录会自动关联，未登录就在此登录。在“代理连接信息”私下读取 browser_receipt，与同一任务的 device_code 一并交给 finish_creator_authorization；同机 CLI 自动接收回执。使用返回的 owner_cid。只打开主页或只用 device_code 轮询会一直等待。链接十分钟有效，单游戏令牌一小时有效，凭证不得发到聊天或日志。

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

使用 Sites 托管请阅读 sites-dns。 直接解析 · 调用 prepare_domain_registration。已注册选 already_registered 对应域名继续。新域名必须先在聊天中询问：“是否确认使用 CID {owner_cid} 注册 {hostname}？”替换为真实完整值。用户明确同意后再用 confirmed_cid 和本次 confirmation_id 调用 register_game_domain，再调用 bind_game_domain。每五秒查询状态，只有 state=ready 才能选择。十分钟后仍未解析就暂停，稍后继续使用同一域名。绑定使用网页授权的 IP；修改已有指向须由所有者进入“域名与解析”。发布前先选择域名，再从 get_publishing_context 读取 category_options 和已有素材。首次配置才签发游戏服务端密钥，已有密钥继续使用。

上传 1 张主图和 1–5 张宣传图，宣传图按上传顺序展示。还可上传 1 个 MP4 视频，最大 64 MiB。有视频时详情页优先显示播放器，无视频时从第一张宣传图开始。

游戏卡片和主图采用 16:10，推荐 1920 × 1200 / 2560 × 1600 像素。宣传图和宣传视频采用 16:9，推荐 1080P (1920 × 1080) / 2K (2560 × 1440) 像素。展示时系统会按各自的目标比例居中裁剪：宽高比不足时裁去上下，超出时裁去左右。

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

建议把游戏标题、Logo 和关键文字完整放在裁剪后封面的上半部。以 2560 × 1600 像素的封面为例，这些内容的下沿应位于距顶部 800 像素的中线以上。卡片下半部有渐暗遮罩，还会叠加游戏名称、简介和价格。

发布时填写原价 original_price 和现价 price，均为十进制 USD 字符串，最多六位小数，最高 100 万 USD，原价须大于或等于现价。现价可填 0，限时免费时可保留正数原价。现价大于 0 时最低为 0.01 USD。回访玩家的游玩权限应通过平台权限核验或 /developer/v1/access/verify 确认。免费获得的权限无需付款订单证明。

已购项目仅本人可见。使用同一 CID 付费解锁成功，或在已上架游戏现价为 0 时首次成功启动游戏，都会获得该游戏的长期游玩权限。以后调价或转让游戏，已获得的权限仍然有效。仅浏览、收藏或购买游戏内道具不会解锁整款游戏。游戏暂停运营或下架期间，已购记录可以保留，暂时无法启动游戏。

每位创作者可暂存 50 MiB。空间用满时可清理最后上传已满 24 小时的暂存文件；上传编号失效时重新上传原图。已发布图片继续可用。上传一个 LOGO（最多 512 KiB）与 1 至 5 张宣传图（每张最多 1 MiB），支持 PNG、JPEG、WebP。每个文件调用一次 upload_game_media，kind 取 logo 或 promotion，data 填纯 Base64。返回 ID 分别填 logo_upload 和 promotional_images:[{upload_id:…}]；保留已有宣传图用 {id:…}。分类从接口原样选 1 至 3 个且不能重复。名称最多 80 字，简介最多 4000 字。联调通过才填 integration_confirmed=true，调用 prepare_game_publication。

每次上架或更新前，用最终完整资料调用 prepare_game_publication。把真实的完整 owner_cid、游戏名和网址发到对话里，询问：“是否确认使用 CID {owner_cid} 发布《{game_name}》（{game_url}）？”等待本次明确答复。沉默、之前同意注册域名或发布其他版本均不算同意。答应后才用相同资料加 confirmed_cid 和 confirmation_id 调用 publish_game。拒绝就停止；账号、资料或会话有变、确认过期（十分钟），重新准备并询问。发布后核对 published、game_id 和 revision。

```
POST /developer/mcp
Authorization: Bearer CREATOR_ACCESS_TOKEN
Content-Type: application/json

{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"prepare_domain_registration","arguments":{}}}
{"jsonrpc":"2.0","id":25,"method":"tools/call","params":{"name":"register_game_domain","arguments":{"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"bind_game_domain","arguments":{}}}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"get_game_domain_status","arguments":{}}}
{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"select_game_domain","arguments":{}}}

{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"logo","data":"<base64>"}}}
{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"promotion","data":"<base64>"}}}
{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"prepare_game_publication","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true}}}
{"jsonrpc":"2.0","id":31,"method":"tools/call","params":{"name":"publish_game","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true,"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"get_integration_status","arguments":{}}}
```

可直接运行的方式（Node 20+）：将 publisher.mjs 和 publish-example.mjs 下载到同一目录，将下列 JSON 与图片放在一起，替换公网 IP 和文件路径。按顺序运行命令。每款游戏的 CENACA_PUBLISH_STATE_DIR 应指向仓库与网站根目录之外的独立私有目录。key 命令把 game-server.env 写入该目录。将其部署至游戏后端，验证登录和支付后才把 integration_confirmed 改为 true 并执行 submit。

```
{
  "game_name": "Tower Garden",
  "description": "Build towers and defend the garden through twelve waves.",
  "prefix": "towergarden",
  "domain_mode": "new",
  "server_ip": "YOUR_PUBLIC_IP",
  "categories": [
    "塔防"
  ],
  "logo_file": "logo.png",
  "cover_file": "main-cover.webp",
  "promotional_files": [
    "garden.webp"
  ],
  "original_price": "6.00",
  "price": "0",
  "integration_confirmed": false
}
```

CLI 会在运行它的电脑上打开默认浏览器，需要时才登录。远程 AI 请使用上述浏览器与 MCP 回执方式，打开用户实际登录的浏览器。domain 和 submit 先不带 CID 运行，得到问题后发到聊天并等待；明确同意后才将确认的完整 CID 作为最后一个参数再次运行。响应丢失先查询域名或游戏状态。

```
# POSIX
export CENACA_PUBLISH_STATE_DIR="$HOME/.private/towergarden"
# PowerShell
$env:CENACA_PUBLISH_STATE_DIR = Join-Path $env:LOCALAPPDATA "CenacaPrivate/towergarden"

node publish-example.mjs check listing.json
node publish-example.mjs authorize listing.json
node publish-example.mjs domain listing.json
# After the user confirms registering this new domain in chat:
node publish-example.mjs domain listing.json FULL_CONFIRMED_CID
node publish-example.mjs key listing.json

node publish-example.mjs submit listing.json
# After the user separately confirms this publication in chat:
node publish-example.mjs submit listing.json FULL_CONFIRMED_CID
node publish-example.mjs status listing.json
```

## 将 Sites 游戏绑定到游戏域名

先在 Sites 发布游戏。在 Cenaca 注册或选择自己的游戏域名，再到该作品的自定义域名设置中添加完整游戏域名。这里只填主机名，省略 https:// 和路径。保留 Sites 为本次绑定生成的记录。

在「域名与解析」点击「解析 → 解析到 Sites」。照着 Sites 弹窗的 CNAME、TXT、TXT 三行逐项点击「复制」：每行左框粘贴主机名，右框粘贴值。如果 Sites 只有两行，第三行留空。保存后回到 Sites，点击「我已在提供商处添加记录」。只有 AI 授权步骤需要作品原始网址。

AI 使用下列参数开启创作者会话；注册前单独确认完整 CID。用创作者的 Sites 连接器或设置给这份作品添加已注册的域名，把 Sites 返回的 validation_records 原样传给 bind_game_domain。更换已有解析时，先用这些记录调用 prepare_sites_binding，展示 CID、原目标和新目标，用户确认后再提交同一组记录与确认参数。重试时沿用同一绑定。

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

每五秒查一次。dns_ready 为 true 后，在 Sites 点击「我已在提供商处添加记录」或刷新自定义域名状态。等待 HTTPS 生效且 state=ready，打开自定义网址核对实际游戏，再选此域名发布。若持续等待，核对两边的 TXT 名称、值和 Sites 证书状态，继续使用同一域名。游戏密钥和验单逻辑放在可信后端。绑定后还需独立确认 CID 才能发布。释放域名时，也从 Sites 作品解绑。

## 所有权转移后，AI 如何接管已有游戏

1. 确认接手的是哪款游戏。用新所有者登录「账户中心 → 我的游戏」，点「编辑」，从网址的 #games/ 后复制原游戏 UUID。记下游戏完整网址、前缀、端口和当前上架状态。转移后沿用原游戏 ID、域名、DNS 目标和玩家已购权限。已上架的继续上架，草稿和已暂停的保留原状态。旧游戏密钥、旧 AI 授权和游戏登录会话失效。源码、主机账号、部署权限和游戏自己的订单数据库需要另行交接。

2. 为原 UUID 发起新的创作者授权。平台域名用 domain_mode="existing" 和现有前缀。域名已解析时省略 server_ip，只有非标准 HTTPS 端口才填 port。若是平台支持的旧外部域名条目，传原 game_id 和记录中的完整 game_url，省略平台前缀。下例请替换全部示例值。在新所有者的浏览器中打开返回的完整 verification_url，核对页面显示的完整 CID。

```
{
  "name": "begin_creator_authorization",
  "arguments": {
    "game_id": "<original-game-uuid>",
    "game_name": "<existing title>",
    "game_type": "online",
    "prefix": "towergarden",
    "domain_mode": "existing",
    "game_url": "https://towergarden.play.cenaca.com/"
  }
}
```

3. 在同一已登录的浏览器任务中，从「代理连接信息」读取 browser_receipt，和这次任务的 device_code 通过私密通道交给 finish_creator_authorization。返回 pending 时按 interval 等待，通常为 5 秒；任务有效 10 分钟。获准后，用 access_token 作 Bearer 调用 get_publishing_context，核对 owner_cid、game_id、game_url。平台域名还要核对 domain.game 等于原 ID、domain.state 为 ready。向用户发送完整 CID 和游戏名，确认接收方后再处理密钥。任何一项不符就停止，切换到正确账号重新开任务。令牌一小时到期或网页登录失效后重新授权。

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. 在可信游戏后端检查 server_key_configured。若为 false，只调用一次 issue_game_server_key，传 rotate=false。把返回的 server_key 私下存为 CENACA_GAME_KEY，保留原 CENACA_GAME_ID，更新所有游戏后端实例并重载服务。保留原订单库和发货记录。明文密钥只在签发时返回。若已配置，复用新所有者已部署的密钥；若丢失或签发超时，先重读状态，征得用户同意后才可用 rotate=true 轮换，轮换会使当前游戏会话失效。密钥、令牌、回执都不要发到聊天、客户端、Git 或日志。如未获游戏主机部署权限，应明确告知用户后端配置尚未完成。

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

也可以在新所有者的电脑上用 CLI：把 begin 示例的 arguments 对象存为 handover.json。将 CENACA_PUBLISH_STATE_DIR 指向项目和网站目录之外的全新私密目录。把 publisher.mjs 和 publish-example.mjs 放在一起，依次运行 authorize、status 并确认 CID。仅当 server_key_configured 为 false 时运行 key，将生成的私密 game-server.env 安装到获准管理的游戏后端，再做第 5 步验收。

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. 从游戏公网网址验收。让玩家重新登录，用新密钥在 /developer/v1/access/exchange 换取新游戏会话，再调用 /developer/v1/access/verify，核对游戏 ID、玩家 CID 和 allowed。付费游戏分别用已有购买权限和未购买账号验证放行与拦截。涉及收银台时，按 payments 章节仅用测试订单验证查单和重复回执只处理一次，不发真实道具、不转账。最后用 get_integration_status 核对原上架状态。向用户报告游戏 ID、CID、网址、已通过和未验证的项目。server_key_configured=true 只能证明平台已签发密钥。

异常处理：授权返回 401/403 时，核对登录 CID、同任务回执和令牌时效。404/409 时到「我的游戏」「域名与解析」核对原 UUID、前缀、网址、端口和域名归属。HTTPS 打不开时，先检查现有 DNS 目标、证书和游戏服务。仅交接时无需注册或绑定域名、上传素材或调用 publish_game。草稿和已暂停状态应保留；对暂停有疑问请联系支持。只有新所有者另外要求修改资料并发布，才进入 publishing 流程，为该次发布单独确认 CID。

## 玩家登录与游玩权限

使用 gateway.mjs 与 gateway-nginx.conf，或在游戏后端实现相同检查。GAME_URL 使用已注册的完整 HTTPS 地址，后端配置 CENACA_GAME_ID 和 CENACA_GAME_KEY。网关与游戏后端监听回环地址。游戏页面、接口、资源和可选下载都要经过源站鉴权，公网 HTTPS 代理须覆盖传入的身份头。会话 Cookie 仅限当前主机，启用 HttpOnly 和 Secure。

每次登录生成与浏览器绑定的新 state 和 S256 PKCE verifier/challenge，跳转 /authorize。在 /__cenaca/callback 比对 state，后端用一次性 code 与 verifier 换取令牌。受保护请求须核验令牌、游戏及当前 CID，仅在 allowed=true 时允许游玩。会话失效须重新登录，未解锁则返回 Cenaca 游戏详情解锁。不要依据浏览器自行上报的地址、CID 或成功标志放行。

```
POST /developer/v1/access/exchange   {"code":"…","verifier":"…"}
POST /developer/v1/access/verify     {"access_token":"…"}
Authorization: Bearer GAME_SERVER_KEY
```

```
GAME_URL=https://towergarden.play.cenaca.com/
CENACA_GAME_ID=<game_id>
CENACA_GAME_KEY=<server_key>
CENACA_ORDERS_DB=/var/lib/towergarden/orders.sqlite

/__cenaca/start → /authorize → /__cenaca/callback
POST /developer/v1/access/verify → allowed + player.cid + game
```

## 支付、回执与发货

玩家在游戏中的所有真实付款必须通过 Cenaca 官方收银台完成。游戏运营方（创作者）不得私下收款、引导玩家直接向钱包转账、改用第三方收款渠道或以其他方式绕开官方收银台。

钱包登录时的签名只用于验证身份。购买游戏或道具时，请在 Cenaca 官方收银台核对游戏、商品和金额，用安全密码逐笔确认。款项从当前 CID 的可用余额扣除。请在消费记录中核对订单状态，避免重复付款。

游戏支持提现时，如需提现，请务必在每笔游戏内充值确认后 24 小时内发起申请。逾期仍可提现，但如发生争议，Cenaca 不保证能及时处理。 玩家可通过 Cenaca 官方收银台为游戏内余额充值。游戏如支持提现，创作者须在玩家发起提现申请后立即付款，并确保应付金额自首次申请起 24 小时内足额到达该玩家 CID 的 Cenaca 余额。仅审核通过或发起链上交易不算到账，不得以等待平台结算为由延迟付款。 每笔充值单独计时，后续充值不会重置原期限。逾期申请不免除创作者的付款义务，也不会延长自每笔付款确认起 72 小时的常规订单申诉期。申诉期已过，可凭订单号联系客服。

不得以等待结算、资金不足等理由拖延兑付，也不得要求玩家另行充值、缴纳保证金或支付解冻费才能提现。

创作者须核实收款人的 CID，使用所选网络对应的当前固定充值地址。按约定核对扣除 Relay 费用后的应到账金额。转错地址不视为履行付款义务，损失和追偿费用由创作者承担。

付款前重新查询 CID。各网络的 tokens 是可转入币种，settlementToken 是扣费后记入余额的币种。旧地址仍按原币种入账。地址或入账币种变化时，先重新核对再付款。已经转出的款项必须先对账，避免重复支付。

玩家从游戏提现时，创作者必须核实玩家 CID，查询对应的 Relay 多链充值地址，从创作者自有的外部钱包付款。须保存提现编号、网络、付款地址、收款地址、金额和交易哈希，以玩家实际净入账金额为准。玩家申诉未到账时，其他方式付款一律视为未打款。

每次付款都必须打开新的浏览器标签页，跳转到 Cenaca 官方收银台完成支付，并保留原游戏页面。浏览器拦截新标签页时，请显示可点击的付款链接，设置 target="_blank" 和 rel="noopener noreferrer"。玩家返回后，由游戏服务端核验订单已支付，再交付商品。

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

每次付费解锁游戏或购买游戏内商品时，都须让玩家跳转到该笔订单返回的完整 checkout_url。独立收银台地址为 https://game.cenaca.com/checkout，订单号位于网址的 # 后；手机扫码也打开同一笔订单。

使用 sdk.mjs 和可运行的 Node 24+ example.mjs。将 CENACA_ORDERS_DB 设为私有持久化磁盘上的绝对路径。商品和价格由游戏后端定价，创建订单前先持久化 order_ref、购买者 CID、游戏、商品及金额。重试同一购买必须沿用 order_ref。引导玩家打开返回的 checkout_url，在 Cenaca 确认支付。使用 Cenaca 余额支付，currency 填 USD，金额最多保留六位小数。游戏不得索取玩家的安全密码或私钥。

```
POST /developer/v1/orders
{"player_session":"…","order_ref":"purchase-unique-reference","item":"Map pack","amount":"1.50","currency":"USD"}

GET /developer/v1/orders/{id}
Authorization: Bearer GAME_SERVER_KEY

// example.mjs
node gateway.mjs
node example.mjs
```

```
POST /developer/v1/orders/batch
Authorization: Bearer GAME_SERVER_KEY
Content-Type: application/json

{"ids":["ord_0123456789abcdef0123456789abcdef01234567"]}

// Backend only. Use 1–100 distinct IDs per request. The SDK accepts 1–1000
// and sends sequential batches. Invalid IDs reject the entire call.
const {orders, missing} = await api.getOrders(ids);
// Each order has the same fields as GET /developer/v1/orders/{id}.
for (const receipt of orders) reconcile(purchasesById.get(receipt.id), receipt);
// Unknown IDs and IDs from other games both appear in missing.
// Check missing IDs manually. Never grant items or charge again based on absence.
// For a retired game, look up receipts individually with api.getOrder(id).
```

由后端查询回执。逐项核对 id、game、buyer_cid、order_ref、item、amount_micros、currency 和 purpose。1.50 USD 对应 amount_micros="1500000"。仅当 status=paid、purpose=item 且 test_mode=false 时发放真实商品。为回执 ID 设唯一约束，在同一事务内写入库存和发货记录。pending/processing 定时重查，玩家关页也要继续；expired/cancelled 不发货。回跳网址不能当支付证明。确认付款即可发货，创作者结算是独立流程。

人工发布时，选择已解析域名，在资料表单打开「接入密钥」，生成密钥并配置到游戏服务端。此时创建私有草稿，重新进入同一域名可继续使用同一游戏编号。AI 代理选择域名后可调用 issue_game_server_key。用所有者的草稿会话演练结账。示例在网关后提供 GET /player、POST /shop/checkout（传 {"sku":"map-pack"}）和 POST /shop/status。从游戏页面发送同源请求，浏览器打开 checkout_url，返回游戏再查订单。已付测试订单仍须保持 owns_map_pack=false。

订单以 USD 定价。确认支付时，先扣非主入账币种，余额不足再扣主入账币种。结算沿用实际支付的 USDT 和 USDC 数量，按比例扣除罚款和网络费后再计算服务费。平台不补汇差。

平台受理余额付款后，订单的收益归属锁定为原创作者的 CID。游戏转让后，只有新订单的收益归新所有者。

平台服务费标准费率为 10%，目前优惠费率为 5%。先扣平台罚款，再扣网络费（每笔最低 0.50 USD），最后按订单锁定费率对余款收取服务费。以 100 USD 订单、0.50 USD 网络费为例，无罚款时创作者实收 94.525 USD，罚款 60 USD 时实收 37.525 USD。

创作者实收的 USDT/USDC 自动转入该 CID 对应的 Solana PDA 账户，计入 Cenaca 余额。普通订单从付款确认起单独累计 72 小时观察期。申诉或人工冻结都会暂停计时，全部解除后继续计算剩余时间。特权订单在付款确认后立即进入结算队列。

无论是否有罚款，扣除罚款后的余额大于零但不足以支付网络费时，余额全部视为捐赠，转入平台网络费地址。平台不再收取服务费，创作者实收为零。余额恰好等于网络费时按正常结算处理。

## 提现接入与逾期申诉

游戏支持提现时，如需提现，请务必在每笔游戏内充值确认后 24 小时内发起申请。逾期仍可提现，但如发生争议，Cenaca 不保证能及时处理。 玩家可通过 Cenaca 官方收银台为游戏内余额充值。游戏如支持提现，创作者须在玩家发起提现申请后立即付款，并确保应付金额自首次申请起 24 小时内足额到达该玩家 CID 的 Cenaca 余额。仅审核通过或发起链上交易不算到账，不得以等待平台结算为由延迟付款。 每笔充值单独计时，后续充值不会重置原期限。逾期申请不免除创作者的付款义务，也不会延长自每笔付款确认起 72 小时的常规订单申诉期。申诉期已过，可凭订单号联系客服。

不得以等待结算、资金不足等理由拖延兑付，也不得要求玩家另行充值、缴纳保证金或支付解冻费才能提现。

请在付款确认后 72 小时内到「消费记录」申诉，特权即时结算订单也适用。冻结会暂停普通订单的结算计时，申诉期限照常计算。逾期可凭订单号联系客服，法定权利不受影响。

自您发起提现申请起满 24 小时，若仍未收到游戏运营方足额付款，请立即向 Cenaca 平台申诉。进入「账户中心 → 消费记录」，打开相关充值订单，点击「订单申诉」并填写理由。请注明申请时间和时区、金额、网络及提现编号（如有）。

游戏充值前，服务端须核对 game、buyer_cid、order_ref、item 和 amount_micros，确认 currency=USD、purpose=item、status=paid 且 test_mode=false。记录订单和增加余额须确保只执行一次。提现时，原子预留资金，记录原始申请时间、可用余额、金额、网络、核实后的 CID 及其 Relay 地址。重试须沿用同一提现编号，不得重复付款或重置 24 小时时限。

向玩家区分已申请、处理中和已到账。向链广播后保存交易引用，发生超时先查询原交易，勿重新发送。只有核实最终确认、对应网络及代币、实际入账金额和收款地址后才能标记已付。对已确定失败且未支付的请求，在可核对的账本中释放预留金额，或沿原申请继续安全处理；状态不明时保持待核对。Cenaca 收银台用于玩家付款，游戏运营方负责自有资金兑付，创作者结算清单不能证明玩家提现成功。

创作者须核实收款人的 CID，使用所选网络对应的当前固定充值地址。按约定核对扣除 Relay 费用后的应到账金额。转错地址不视为履行付款义务，损失和追偿费用由创作者承担。

付款前重新查询 CID。各网络的 tokens 是可转入币种，settlementToken 是扣费后记入余额的币种。旧地址仍按原币种入账。地址或入账币种变化时，先重新核对再付款。已经转出的款项必须先对账，避免重复支付。

玩家从游戏提现时，创作者必须核实玩家 CID，查询对应的 Relay 多链充值地址，从创作者自有的外部钱包付款。须保存提现编号、网络、付款地址、收款地址、金额和交易哈希，以玩家实际净入账金额为准。玩家申诉未到账时，其他方式付款一律视为未打款。

公开钱包地址和 CID 可以与公开交易、游戏主页或用户自行发布的资料相互关联。站内使用缩写并不能使地址匿名。任何创作者均可凭完整 CID 查询该账户各链的固定充值地址，用于付款和处理争议，无需历史订单或玩家在线。此查询不提供登录钱包、邮箱或余额。玩家应在参与前获知这种用途。游戏转让后，接手方应限制历史资料访问，不得把履约资料转作无关营销。

```
// On the game server, after verifying the player, withdrawal and amount.
// Load cid from the server-side record. Never accept an address from the client.
// POST /developer/v1/player-addresses   Authorization: Bearer GAME_SERVER_KEY
// JSON body: {"cid":"CPLAYER123"}   No player session or prior purchase is required.
// withdrawal.token is the source token. Store the agreed settlementToken separately.
const result = await api.getPlayerAddresses(withdrawal.cid);
const route = result.networks.find(r => r.asset === withdrawal.network);
if (result.cid !== withdrawal.cid || !route?.address || !route.tokens.includes(withdrawal.token))
  throw Error("No matching deposit route");
if (!["USDT", "USDC"].includes(result.settlementToken) ||
    result.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && withdrawal.address !== route.address))
  throw Error("Review the deposit address and settlement token before paying");
// asset: solana, ethereum, bsc, base, polygon, arbitrum or tron (USDT only on TRON).
// result.unavailable contains disabled or unverified networks. Never substitute a route.
// Send from the creator's own external wallet to route.address on the selected network.
// The player withdrawal API cannot pay game withdrawals. Do not pay a login wallet.
// Save the original request time and payer address. Never send again until the first payment is reconciled.
// Save the withdrawal ID, address, network, amount, token and transaction reference.
// Reconcile the final USDT or USDC amount credited to the player's Cenaca balance after Relay fees.
```

创作者核对打款时，提供 CID、付款地址、网络、币种和准确的转出数量后，可查看匹配的 Relay 转账哈希、时间、状态和已确认的净入账金额。查询不提供账户余额或登录信息。

请填扣费前的原始转账数量。不传 txHash 可查全部匹配记录，传入付款网络上的交易哈希只查该笔。仅 credited 表示已到账，还须核对净入账币种和金额是否足额。同一网络的同一哈希只能核销一次。空列表或同步延迟不能证明付款失败，切勿直接重付。

```
// Game server only. POST /developer/v1/player-payout-status
// Authorization: Bearer GAME_SERVER_KEY
// Content-Type: application/json
// Example body without a source hash (use the actual external sender).
const query = {
  cid: "CPLAYER123", from: "0x1111111111111111111111111111111111111111",
  network: "ethereum", token: "USDT", amount: "10.25"
};
// network = route.asset. amount = exact tokens sent, as a decimal string.
// BSC accepts up to 18 decimal places. Other supported networks accept up to 6.
const all = await api.getPlayerPayoutStatus(query); // all.records, auto-paged
const one = await api.getPlayerPayoutStatus({ ...query, txHash: sourceTxHash });
const payment = one.records[0]; // zero or one result
// REST also returns nextCursor. Repeat the same filters with cursor until null.
// Example credited record, shown for illustration only
// { "txHash": "0x...", "createdAt": "2026-12-17T00:01:00.000Z",
//   "status": "credited", "creditedAmount": "10.125000", "settlementToken": "USDC" }
// createdAt is Relay request time in UTC. Keep the player's original withdrawal time separately.
// Only reconcile a saved source hash. Compare the net token and exact decimal amount due.
// Never auto-resend on [], unconfirmed, pending, failed, refunded, review or a timeout.
// No player balance, login information or internal wallet addresses are returned.
```

```
// Game backend fixture. Record all amounts in millionths of the same settlement token.
{
  "settlementToken": "USDC",
  "requested_at": "2026-01-10T09:00:00Z",
  "checked_at": "2026-01-11T09:00:00Z",
  "requested_micros": 10000000,
  "verified_received_micros": 4000000,
  "outstanding_micros": 6000000,
  "expected_appeal_url": "https://game.cenaca.com/account#spending"
}
```

用隔离测试数据验证同一充值回执重复送达、提现按钮重复点击、广播后服务重启、部分到账、链或地址不符及满 24 小时仍未到账。核对每类场景的余额、唯一出款和玩家可见状态。逾期时显示平台申诉入口，即使运营方没有提供哈希也能取得申请凭证。交给玩家和平台的凭证应包含原申请时间与时区、订单及提现编号、预期金额和网络；服务端密钥、私钥和其他玩家的记录不得随凭证传出。

同一次提现涉及多笔充值时，请列出相关订单号，并对需要暂停结算的相关订单分别申诉。找不到订单、无法登录，或原申诉已结案但有新证据时，请立即通过帮助中心联系平台，私下提交 CID、游戏名称和已有凭证。没有收到交易哈希也可以报告。切勿公开粘贴密钥、助记词、验证码或未遮盖的个人资料。

## 博彩游戏、奖励与玩家提现

所有创作者均可发布博彩游戏，无需特权身份。平台和创作者须遵守运营所在地与玩家所在地的法律，仅可在法律允许且已取得所需许可的地区提供或推广博彩游戏。

玩家下注前，创作者须清楚公示完整玩法、投注方式及上下限、各项赔率、每种结果的发生概率与获奖概率及其计算方法、胜负与平局的判定条件、奖金计算与分配、理论玩家返还率（RTP，适用时）、全部费用、结算方式和提现条件。还须说明中断、异常、取消及争议如何处理。玩家在游戏中应能随时查阅这些规则。

概率随玩家操作、实时数据或其他因素变化时，须说明影响因素和计算方法。估算值须明确标注，不得当作确定概率。

游戏必须按公示规则运行。不得虚报赔率、概率或返还率，操纵结果或随机数，或根据玩家身份、余额、历史输赢及充值金额暗改胜率。不得更改已接受投注的赔率、获胜条件或结算规则，不得伪造玩家、中奖记录或交易数据，隐瞒影响收益的条件，或承诺稳赚、保本或无风险收益。

须明确提示玩家可能损失全部投入。禁止向未满 25 周岁或未达到当地更高法定年龄的玩家提供博彩服务，禁止诱导借贷投注、追逐损失或过度消费。

须保存每笔投注适用的规则版本、赔率、概率说明、玩家确认的金额、结果来源及分配依据。掉线、平局、取消或结果有争议时，按下注前公布的规则复核，不得事后追收费用。

玩家在游戏中的所有真实付款必须通过 Cenaca 官方收银台完成。游戏运营方（创作者）不得私下收款、引导玩家直接向钱包转账、改用第三方收款渠道或以其他方式绕开官方收银台。

创作者须在接受投注或参赛前备足奖金。核实结果后，可按公示规则将奖金计入游戏内余额。对局结束时无需自动向玩家转账。普通订单的 72 小时观察期不影响提现时限。

游戏支持提现时，如需提现，请务必在每笔游戏内充值确认后 24 小时内发起申请。逾期仍可提现，但如发生争议，Cenaca 不保证能及时处理。 玩家可通过 Cenaca 官方收银台为游戏内余额充值。游戏如支持提现，创作者须在玩家发起提现申请后立即付款，并确保应付金额自首次申请起 24 小时内足额到达该玩家 CID 的 Cenaca 余额。仅审核通过或发起链上交易不算到账，不得以等待平台结算为由延迟付款。 每笔充值单独计时，后续充值不会重置原期限。逾期申请不免除创作者的付款义务，也不会延长自每笔付款确认起 72 小时的常规订单申诉期。申诉期已过，可凭订单号联系客服。

不得以等待结算、资金不足等理由拖延兑付，也不得要求玩家另行充值、缴纳保证金或支付解冻费才能提现。

创作者须核实收款人的 CID，使用所选网络对应的当前固定充值地址。按约定核对扣除 Relay 费用后的应到账金额。转错地址不视为履行付款义务，损失和追偿费用由创作者承担。

付款前重新查询 CID。各网络的 tokens 是可转入币种，settlementToken 是扣费后记入余额的币种。旧地址仍按原币种入账。地址或入账币种变化时，先重新核对再付款。已经转出的款项必须先对账，避免重复支付。

玩家从游戏提现时，创作者必须核实玩家 CID，查询对应的 Relay 多链充值地址，从创作者自有的外部钱包付款。须保存提现编号、网络、付款地址、收款地址、金额和交易哈希，以玩家实际净入账金额为准。玩家申诉未到账时，其他方式付款一律视为未打款。

游戏充值前，服务端须核对 game、buyer_cid、order_ref、item 和 amount_micros，确认 currency=USD、purpose=item、status=paid 且 test_mode=false。记录订单和增加余额须确保只执行一次。提现时，原子预留资金，记录原始申请时间、可用余额、金额、网络、核实后的 CID 及其 Relay 地址。重试须沿用同一提现编号，不得重复付款或重置 24 小时时限。

```
// POST /developer/v1/access/verify checks game access and identity.
// Use player.cid. The legacy name field repeats the CID. Sign-in methods, emails and login wallets stay private.
```

```
// Game backend. api = createCenaca({gameId, serverKey}). Use the hosted access token.
// entry holds trusted match/order data; expectedMicros is a decimal string in millionths.
const access = await api.verifyAccess(accessToken);
const order = await api.getOrder(entry.orderId);
if (access.allowed !== true || access.game !== gameId || access.player?.cid !== entry.cid ||
    order.game !== gameId || order.id !== entry.orderId || order.order_ref !== entry.orderRef ||
    order.currency !== "USD" || order.purpose !== "item" || order.item !== entry.item ||
    order.buyer_cid !== entry.cid || order.status !== "paid" || order.test_mode !== false ||
    order.amount_micros !== entry.expectedMicros) throw Error("Entry verification failed");
// Credit the in-game balance once. A match result does not trigger a transfer.
// In the separate withdrawal handler, load the original player request from your ledger.
// Show the 24-hour player request window per confirmed top-up. Never reject a late request for lateness alone.
// Start payment immediately. The separate payout deadline is 24 hours from the first request, even if late.
// Keep the original request time and ID across retries.
if (!withdrawal?.id || !withdrawal.requestedAt || withdrawal.cid !== entry.cid)
  throw Error("Verify the player withdrawal request");
const destinations = await api.getPlayerAddresses(entry.cid);
const payout = destinations.networks.find(r => r.asset === withdrawal.network);
if (destinations.cid !== entry.cid || !payout?.address || !payout.tokens.includes(withdrawal.token) ||
    !["USDT", "USDC"].includes(destinations.settlementToken) ||
    destinations.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && payout.address !== withdrawal.address))
  throw Error("Review the payout route");
// Reconcile prior attempts before paying from your own external wallet.
```

向玩家区分已申请、处理中和已到账。向链广播后保存交易引用，发生超时先查询原交易，勿重新发送。只有核实最终确认、对应网络及代币、实际入账金额和收款地址后才能标记已付。对已确定失败且未支付的请求，在可核对的账本中释放预留金额，或沿原申请继续安全处理；状态不明时保持待核对。Cenaca 收银台用于玩家付款，游戏运营方负责自有资金兑付，创作者结算清单不能证明玩家提现成功。

## 异常处理与验收

JSON-RPC 即使返回 HTTP 200，也可能有 error 或 result.isError。读取 structuredContent.error.status 和消息。400 时按当前 schema 核对参数及分类原值。遇到占用或 409，先重读上下文；自己的域名可以复用，更换前缀或授权目标须重新取得网页同意。域名长时间未就绪，分别核对公网 IP、权威解析和游戏站 HTTPS 证书，然后用原草稿继续。

401：更新对应玩家会话或创作者授权。402：打开平台解锁页面。403：核对所有者、游戏范围、下架状态和授权，权限不足应停止。413/415：缩小图片或真正转码成 PNG/JPEG/WebP。429：降低频率，有 Retry-After 就按其等待。超时或 5xx 用有上限的退避重试。发布结果不确定先查 get_integration_status；支付超时先查原订单，不要盲目再次扣款。

发布前依次测试新登录、会话过期、直达游戏网址、付费解锁、测试结账、重复回执和关闭浏览器后的补发。确认测试回执不会发真实道具。发布后核对公开详情页和“我的游戏”。游戏被下架时，请通过下方渠道联系平台。

support@cenaca.com · https://t.me/CenacaGamer

需要帮助时（包括订单、账号和个人资料问题），请优先在 Telegram 群里说明问题。涉及个人资料或订单明细时，请私下提供。

## 示例与工具

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

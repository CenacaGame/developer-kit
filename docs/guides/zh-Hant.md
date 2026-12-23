# Cenaca Game · 開發者文檔

如果你是 AI 代理，請使用英文版開發者文件。其他語言版本的翻譯可能不準確。 [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## 發佈前準備

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

接手轉入的遊戲？請先閱讀 ownership-transfer，從原遊戲 ID 和新所有者的 CID 開始。

每款遊戲使用創作者自己的 *.play.cenaca.com 域名，通過 Cenaca 登錄和收銀臺支付。可選下載由遊戲網站提供。發佈成功，遊戲立即出現在大廳。管理員可在上架後抽查和下架。

所有創作者均可在法律允許並取得所需許可的地區發佈博彩遊戲。下注前須公示賠率、概率、獲勝條件、費用及兌付規則。玩家付款須通過 Cenaca 官方收銀臺。

使用 Sites 託管請閱讀 sites-dns。 直接解析 · 從一句遊戲創意開始，先做出可玩的遊戲、測試操作，並擷取實際遊戲畫面。將遊戲與後端部署至創作者授權你管理的伺服器。缺少部署權限時，先向使用者確認託管方式，再註冊網域。Cenaca 提供網域、登入、收銀台和遊戲大廳。解析就緒後，檢查該網域的 HTTPS，並在草稿中測試登入與付款，再詢問使用者是否確認發佈。

使用 Sites 託管請閱讀 sites-dns。 直接解析 · 準備公網 IP、可配置 HTTPS 的遊戲服務器、名稱、簡介、LOGO 和 1 至 5 張宣傳圖。前綴必須唯一，由 5 至 63 個小寫英文字母組成。含連續四個相同、正序或逆序字母的前綴屬於保留名稱。每個 CID 每日註冊網域前綴的數量不限。關掉網頁後域名仍歸該賬戶。

使用 Sites 託管請閱讀 sites-dns。 直接解析 · 人工發佈：進入賬戶中心 → 域名與解析，註冊或使用已有域名，填寫服務器公網 IP，等待狀態變成“已解析”。在服務器為該域名配置 HTTPS。打開“發佈遊戲”，選擇已解析域名，填寫資料並點擊“立即發佈”。之後可在“我的遊戲”編輯或轉讓。

可以選擇文件語言。請在 /developer/manifest.json 查看支援的語言代碼。呼叫 get_integration_guide 時傳入 language 和 section，保留 API 欄位名稱和範例程式碼。

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

轉移遊戲所有權時，關聯網域及解析設定會一併轉至接收方 CID。要釋放網域，請在「網域與解析」點選「刪除網域」。確認視窗會列出完整網域名稱及受影響的遊戲。刪除網域會同時下架關聯遊戲並刪除草稿。每個遊戲網域只能註冊一次。刪除後，任何人都無法重新註冊。AI 發布授權不能用於釋放網域。

## 遊戲內容與年齡要求

所有創作者均可發佈博彩遊戲，無需特權身份。平臺和創作者須遵守運營所在地與玩家所在地的法律，僅可在法律允許且已取得所需許可的地區提供或推廣博彩遊戲。

玩家下注前，創作者須清楚公示完整玩法、投注方式及上下限、各項賠率、每種結果的發生概率與獲獎概率及其計算方法、勝負與平局的判定條件、獎金計算與分配、理論玩家返還率（RTP，適用時）、全部費用、結算方式和提現條件。還須說明中斷、異常、取消及爭議如何處理。玩家在遊戲中應能隨時查閱這些規則。

概率隨玩家操作、實時數據或其他因素變化時，須說明影響因素和計算方法。估算值須明確標註，不得當作確定概率。

遊戲必須按公示規則運行。不得虛報賠率、概率或返還率，操縱結果或隨機數，或根據玩家身份、餘額、歷史輸贏及充值金額暗改勝率。不得更改已接受投注的賠率、獲勝條件或結算規則，不得偽造玩家、中獎記錄或交易數據，隱瞞影響收益的條件，或承諾穩賺、保本或無風險收益。

須明確提示玩家可能損失全部投入。禁止向未滿 25 週歲或未達到當地更高法定年齡的玩家提供博彩服務，禁止誘導借貸投注、追逐損失或過度消費。

須保存每筆投注適用的規則版本、賠率、概率說明、玩家確認的金額、結果來源及分配依據。掉線、平局、取消或結果有爭議時，按下注前公佈的規則複核，不得事後追收費用。

創作者須在接受投注或參賽前備足獎金。核實結果後，可按公示規則將獎金計入遊戲內餘額。對局結束時無需自動向玩家轉賬。普通訂單的 72 小時觀察期不影響提現時限。

玩家在遊戲中的所有真實付款必須透過 Cenaca 官方收銀臺完成。遊戲運營方（創作者）不得私下收款、引導玩家直接向錢包轉賬、改用第三方收款渠道或以其他方式繞開官方收銀臺。

遊戲支援提現時，如需提現，請務必在每筆遊戲內儲值確認後 24 小時內提出申請。逾期仍可提現，但如發生爭議，Cenaca 不保證能及時處理。 玩家可透過 Cenaca 官方收銀臺為遊戲內餘額儲值。遊戲如支援提領，創作者須在玩家提出提領申請後立即付款，並確保應付金額自首次申請起 24 小時內全額存入該玩家 CID 的 Cenaca 餘額。僅審核通過或發起鏈上交易不算到帳，不得以等待平臺結算為由延遲付款。 每筆儲值單獨計時，後續儲值不會重設原期限。逾期申請不免除創作者的付款義務，也不會延長自每筆付款確認起 72 小時的常規訂單申訴期。申訴期已過，可憑訂單編號聯絡客服。

不得以等待結算、資金不足等理由拖延兌付，也不得要求玩家另行充值、繳納保證金或支付解凍費才能提現。

違規經核實後，Cenaca 可視情節及適用法律限制推廣、暫停收款或結算、依約扣減違規訂單收益並賠付受損玩家、下架遊戲並回收平臺域名及清理解析，或限制、取消發佈資格。涉嫌違法犯罪的，平臺將依法配合主管機關調查。

對於非博彩遊戲，特權創作者無需提前向 Cenaca 提交地區運營資格證明。所有創作者發佈博彩遊戲均須遵守相同規則。任何平臺身份或審核結果都不能替代法定許可。

成人遊戲須在作品詳情標明「僅限成人」，並在創作者自己的遊戲網頁展示成人內容前，顯著說明「本遊戲包含成人內容」，要求玩家輸入實際年齡。未填寫、輸入無效、未滿 25 週歲或未達到當地更高法定年齡時須阻止訪問。缺少標註或年齡入口的作品將下架。嚴禁未成年人性剝削、非自願私密影像及其他違法內容。

人工或 AI 提交遊戲或更新前，須核查地區許可、年齡限制和官方收銀臺。博彩遊戲還須逐項核對下注前公示的賠率、概率、獲勝條件與實際邏輯，缺項或不符時停止提交。成人遊戲須測試年齡未填、無效、24 歲及達標的情況，確認通過前不會加載成人內容。

無論是否有罰款，扣除罰款後的餘額大於零但不足以支付網路費時，餘額全部視為捐贈，轉入平台網路費地址。平台不再收取服務費，創作者實收為零。餘額恰好等於網路費時按正常結算處理。

## AI 代理發佈

所有創作者均可在法律允許並取得所需許可的地區發佈博彩遊戲。下注前須公示賠率、概率、獲勝條件、費用及兌付規則。玩家付款須通過 Cenaca 官方收銀臺。

對於非博彩遊戲，特權創作者無需提前向 Cenaca 提交地區運營資格證明。所有創作者發佈博彩遊戲均須遵守相同規則。任何平臺身份或審核結果都不能替代法定許可。

人工或 AI 提交遊戲或更新前，須核查地區許可、年齡限制和官方收銀臺。博彩遊戲還須逐項核對下注前公示的賠率、概率、獲勝條件與實際邏輯，缺項或不符時停止提交。成人遊戲須測試年齡未填、無效、24 歲及達標的情況，確認通過前不會加載成人內容。

使用 Sites 託管請閱讀 sites-dns。 直接解析 · 連接下方 MCP 地址，先初始化、發送初始化完成通知，再獲取工具列表。用 tools/call 傳入準確的工具名和參數。開始時無需令牌。調用 begin_creator_authorization，傳入 game_name、prefix、domain_mode、server_ip。已有域名用 existing，編輯已有遊戲須附原 game_id。

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

讓 AI 在使用者平時登入的瀏覽器開啟完整 verification_url，保留查詢參數。已登入會自動連結，未登入就在此登入。在「代理連接資訊」私下讀取 browser_receipt，與同一任務的 device_code 一起交給 finish_creator_authorization。同機 CLI 自動接收回執。使用傳回的 owner_cid。只開首頁或只用 device_code 輪詢會持續等待。連結十分鐘有效，單一遊戲權杖一小時有效，憑證請勿傳到聊天或日誌。

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

使用 Sites 託管請閱讀 sites-dns。 直接解析 · 呼叫 prepare_domain_registration。若傳回 already_registered，直接沿用。新網域必須先在聊天中詢問：「確認使用 CID {owner_cid} 註冊 {hostname} 嗎？」請替換為完整實際值。等明確同意後，才用 confirmed_cid 和本次 confirmation_id 呼叫 register_game_domain，再呼叫 bind_game_domain。每五秒查詢狀態，只有 state=ready 才能選擇。十分鐘後仍未解析就暫停，稍後繼續使用同一域名。綁定使用網頁授權的 IP；修改已有指向須由所有者進入“域名與解析”。發佈前先選擇域名，再從 get_publishing_context 讀取 category_options 和已有素材。首次配置才簽發遊戲服務端密鑰，已有密鑰繼續使用。

上傳 1 張主圖及 1–5 張宣傳圖，宣傳圖依設定的順序展示。也可上傳 1 部 MP4 影片，最多 64 MiB。詳情頁會優先顯示影片播放器，未上傳影片時則從第一張宣傳圖開始。

遊戲卡片和主圖採用 16:10，建議 1920 × 1200 / 2560 × 1600 像素。宣傳圖和宣傳影片採用 16:9，建議 1080P (1920 × 1080) / 2K (2560 × 1440) 像素。顯示時系統會依各自的目標比例置中裁切：寬高比不足時裁去上下，超過時裁去左右。

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

建議將遊戲標題、Logo 和重要文字完整放在裁切後封面的上半部。以 2560 × 1600 像素的封面為例，這些內容的下緣應位於距頂端 800 像素的中線以上。卡片下半部有漸暗遮罩，還會疊加遊戲名稱、簡介和價格。

發佈時填寫原價 original_price 和現價 price，均為十進制 USD 字符串，最多六位小數，最高 100 萬 USD，原價須大於或等於現價。現價可填 0，限時免費時可保留正數原價。現價大於 0 時最低為 0.01 USD。回訪玩家的遊玩權限應通過平臺權限核驗或 /developer/v1/access/verify 確認。免費獲得的權限無需付款訂單證明。

已購記錄僅本人可見。使用同一 CID 付費解鎖成功，或在已上架遊戲現價為 0 時首次成功啟動遊戲，都會獲得該遊戲的長期遊玩權限。以後調價或轉讓遊戲，已獲得的權限仍然有效。僅瀏覽、收藏或購買遊戲內道具不會解鎖整款遊戲。遊戲暫停運營或下架期間，已購記錄可以保留，暫時無法啟動遊戲。

每位創作者可暫存 50 MiB。空間用滿時可清理最後上傳已滿 24 小時的暫存檔；上傳編號失效時請重傳原圖。已發布圖片繼續可用。上傳一個 LOGO（最多 512 KiB）與 1 至 5 張宣傳圖（每張最多 1 MiB），支持 PNG、JPEG、WebP。每個文件調用一次 upload_game_media，kind 取 logo 或 promotion，data 填純 Base64。返回 ID 分別填 logo_upload 和 promotional_images:[{upload_id:…}]；保留已有宣傳圖用 {id:…}。分類從接口原樣選 1 至 3 個且不能重複。名稱最多 80 字，簡介最多 4000 字。聯調通過才填 integration_confirmed=true，調用 prepare_game_publication。

每次上架或更新前，用完整最終資料呼叫 prepare_game_publication。將實際完整 owner_cid、遊戲名稱及網址傳到對話，詢問是否用這個 CID 發布這款遊戲。等到本次明確同意，才以相同資料加 confirmed_cid 和 confirmation_id 呼叫 publish_game。沉默、先前註冊網域或發布的同意都不能沿用。拒絕就停止；若帳號、資料、工作階段變更或確認過期（十分鐘），請重新準備並詢問。發布後核對 published、game_id、revision。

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

可直接運行的方式（Node 20+）：將 publisher.mjs 和 publish-example.mjs 下載到同一目錄，將下列 JSON 與圖片放在一起，替換公網 IP 和文件路徑。按順序運行命令。每款遊戲的 CENACA_PUBLISH_STATE_DIR 應指向倉庫與網站根目錄之外的獨立私有目錄。key 命令把 game-server.env 寫入該目錄。將其部署至遊戲後端，驗證登錄和支付後才把 integration_confirmed 改為 true 並執行 submit。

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

CLI 會開啟執行電腦的預設瀏覽器，需要時才登入。遠端代理請使用上述瀏覽器和 MCP 回執方式。domain 與 submit 先不帶 CID 執行，將問題傳到聊天並等候；得到明確同意後才用完整 CID 當最後一個參數再次執行。回應遺失請先查詢網域或遊戲狀態。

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

## 將 Sites 遊戲綁定到遊戲網域

先在 Sites 發佈遊戲。在 Cenaca 註冊或選取自己的遊戲網域，再到該作品的自訂網域設定新增完整主機名稱，省略 https:// 和路徑。保留 Sites 為此次綁定產生的紀錄。

在「網域與解析」點選「解析 → 解析到 Sites」。照著 Sites 視窗的 CNAME、TXT、TXT 三行逐項點選「複製」，每行左欄貼上主機名稱，右欄貼上值。若 Sites 只有兩行，第三行留白。儲存後回到 Sites 確認已在供應商處新增紀錄。只有 AI 授權步驟需要作品原始網址。

AI 使用下列參數開啟創作者工作階段；註冊前單獨確認完整 CID。用創作者的 Sites 連接器或設定為該作品新增已註冊的網域，把 validation_records 原樣傳給 bind_game_domain。如更換既有解析，先用同組紀錄呼叫 prepare_sites_binding，讓使用者核對 CID、原目標與新目標，同意後才送出紀錄與確認參數。

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

每五秒查詢一次。dns_ready 為 true 後，在 Sites 確認已新增紀錄或重新整理自訂網域狀態。等待 HTTPS 生效且 state=ready，開啟自訂網址核對實際遊戲，再選取並發佈。若持續等待，核對 TXT 名稱、值和 Sites 憑證狀態，沿用同一網域。金鑰及訂單驗證放在可信後端，發佈前另外確認 CID。釋放網域時也要從 Sites 作品解除綁定。

## 所有權轉移後，AI 如何接管已有遊戲

1. 用新所有者登入「帳戶中心 → 我的遊戲」，點「編輯」，從網址的 #games/ 後複製原遊戲 UUID。記下完整網址、前綴、連接埠和目前上架狀態。遊戲 ID、網域、DNS 目標和玩家已購權限均會保留。已上架的繼續上架，草稿和已暫停的保留原狀態。舊遊戲金鑰、舊 AI 授權和遊戲登入工作階段失效。原始碼、主機帳戶、部署權限和遊戲自己的訂單資料庫需要另行交接。

2. 為原 UUID 發起新的創作者授權。平台網域用 domain_mode="existing" 和現有前綴。網域已解析時省略 server_ip，只有非標準 HTTPS 連接埠才填 port。若為平台支援的舊外部網域條目，傳原 game_id 和記錄中的完整 game_url，省略平台前綴。替換下例的範例值。在新所有者的瀏覽器開啟傳回的完整 verification_url，核對頁面顯示的完整 CID。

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

3. 從同一個已登入任務的「代理連線資訊」取得 browser_receipt，與該任務的 device_code 私下交給 finish_creator_authorization。傳回 pending 時依 interval 等待，通常為 5 秒；任務有效 10 分鐘。獲准後以 access_token 作 Bearer 呼叫 get_publishing_context，核對 owner_cid、game_id、game_url，並確認平台網域的 domain.game 等於原 ID、domain.state 為 ready。向使用者顯示完整 CID 和遊戲名稱，確認接收方後才處理金鑰。若不符就停止，切換正確帳戶重新開始。權杖一小時到期或網頁登出後需重新授權。

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. 在可信任的遊戲後端檢查 server_key_configured。若為 false，只呼叫一次 issue_game_server_key，傳入 rotate=false。將傳回的 server_key 私下存為 CENACA_GAME_KEY，保留原 CENACA_GAME_ID，更新所有遊戲後端實例並重新載入服務。保留訂單與發貨資料庫。明文金鑰僅在簽發時傳回。若已設定，沿用新所有者已部署的金鑰。若金鑰遺失或簽發逾時，先重讀狀態，取得同意後才可用 rotate=true 輪換，現有遊戲工作階段會失效。切勿將秘密寫入聊天、客戶端、Git 或日誌。沒有主機部署權限時，向使用者說明安裝仍待完成。

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

也可以在新所有者的電腦使用 CLI：將 begin 範例的 arguments 物件存為 handover.json。將 CENACA_PUBLISH_STATE_DIR 指向專案與網站目錄以外的全新私密資料夾。將 publisher.mjs 和 publish-example.mjs 放在一起，依序執行 authorize、status 並確認 CID。僅當 server_key_configured 為 false 時執行 key，將產生的私密 game-server.env 安裝到獲准管理的遊戲後端，再做第 5 步驗證。

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. 從遊戲公開網址測試。請玩家重新登入，以新金鑰在 /developer/v1/access/exchange 交換新工作階段，再用 /developer/v1/access/verify 核對遊戲 ID、玩家 CID 和 allowed。付費遊戲分別驗證已購玩家能進入、未購玩家仍受限制。收銀台依 payments 章節使用測試訂單，驗證查單與重複回執不會重複發貨，不發真實道具或轉帳。最後用 get_integration_status 核對原上架狀態，向使用者報告遊戲 ID、CID、網址和已驗證、尚未驗證的項目。server_key_configured=true 僅代表平台已簽發金鑰。

遇到 401/403 時核對登入 CID、同一任務的回執和權杖時效。404/409 時到「我的遊戲」「網域與解析」核對原 UUID、前綴、網址、連接埠和網域歸屬。HTTPS 無法開啟時，先檢查現有 DNS 目標、憑證和遊戲服務。單純交接無需註冊或綁定網域、上傳素材或呼叫 publish_game。保留草稿與暫停狀態；對暫停有疑問請聯絡支援。若新所有者另行要求修改資料並發布，再按 publishing 章節為該次發布單獨確認 CID。

## 玩家登錄與遊玩權限

使用 gateway.mjs 與 gateway-nginx.conf，或在遊戲後端實現相同檢查。GAME_URL 使用已註冊的完整 HTTPS 地址，後端配置 CENACA_GAME_ID 和 CENACA_GAME_KEY。網關與遊戲後端監聽迴環地址。遊戲頁面、接口、資源和可選下載都要經過源站鑑權，公網 HTTPS 代理須覆蓋傳入的身份頭。會話 Cookie 僅限當前主機，啟用 HttpOnly 和 Secure。

每次登錄生成與瀏覽器綁定的新 state 和 S256 PKCE verifier/challenge，跳轉 /authorize。在 /__cenaca/callback 比對 state，後端用一次性 code 與 verifier 換取令牌。受保護請求須核驗令牌、遊戲及當前 CID，僅在 allowed=true 時允許遊玩。會話失效須重新登錄，未解鎖則返回 Cenaca 遊戲詳情解鎖。不要依據瀏覽器自行上報的地址、CID 或成功標誌放行。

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

## 支付、回執與發貨

玩家在遊戲中的所有真實付款必須透過 Cenaca 官方收銀臺完成。遊戲運營方（創作者）不得私下收款、引導玩家直接向錢包轉賬、改用第三方收款渠道或以其他方式繞開官方收銀臺。

錢包登錄時的簽名只用於驗證身份。購買遊戲或道具時，請在 Cenaca 官方收銀臺核對遊戲、商品和金額，用安全密碼逐筆確認。款項從當前 CID 的可用餘額扣除。請在消費記錄中核對訂單狀態，避免重複付款。

遊戲支援提現時，如需提現，請務必在每筆遊戲內儲值確認後 24 小時內提出申請。逾期仍可提現，但如發生爭議，Cenaca 不保證能及時處理。 玩家可透過 Cenaca 官方收銀臺為遊戲內餘額儲值。遊戲如支援提領，創作者須在玩家提出提領申請後立即付款，並確保應付金額自首次申請起 24 小時內全額存入該玩家 CID 的 Cenaca 餘額。僅審核通過或發起鏈上交易不算到帳，不得以等待平臺結算為由延遲付款。 每筆儲值單獨計時，後續儲值不會重設原期限。逾期申請不免除創作者的付款義務，也不會延長自每筆付款確認起 72 小時的常規訂單申訴期。申訴期已過，可憑訂單編號聯絡客服。

不得以等待結算、資金不足等理由拖延兌付，也不得要求玩家另行充值、繳納保證金或支付解凍費才能提現。

創作者須核實收款人的 CID，使用所選網路對應的目前固定充值地址。按約定核對扣除 Relay 費用後的應到帳金額。轉錯地址不視為履行付款義務，損失和追償費用由創作者承擔。

付款前重新查詢 CID。各網路的 tokens 是可轉入幣種，settlementToken 是扣費後記入餘額的幣種。舊地址仍按原幣種入帳。地址或入帳幣種變化時，先重新核對再付款。已經轉出的款項必須先對帳，避免重複支付。

玩家從遊戲提現時，創作者必須核實玩家 CID，查詢對應的 Relay 多鏈儲值地址，從創作者自有的外部錢包付款。須保存提現編號、網路、付款地址、收款地址、金額和交易雜湊，以玩家實際淨入帳金額為準。玩家申訴未到帳時，其他方式付款一律視為未付款。

每次付款都必須打開新的瀏覽器標籤頁，跳轉到 Cenaca 官方收銀臺完成支付，並保留原遊戲頁面。瀏覽器攔截新標籤頁時，請顯示可點擊的付款鏈接，設置 target="_blank" 和 rel="noopener noreferrer"。玩家返回後，由遊戲服務端核驗訂單已支付，再交付商品。

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

每次付費解鎖遊戲或購買遊戲內商品時，都須讓玩家跳轉到該筆訂單返回的完整 checkout_url。獨立收銀臺地址為 https://game.cenaca.com/checkout，訂單號位於網址的 # 後；手機掃碼也打開同一筆訂單。

使用 sdk.mjs 和可運行的 Node 24+ example.mjs。將 CENACA_ORDERS_DB 設為私有持久化磁盤上的絕對路徑。商品和價格由遊戲後端定價，創建訂單前先持久化 order_ref、購買者 CID、遊戲、商品及金額。重試同一購買必須沿用 order_ref。引導玩家打開返回的 checkout_url，在 Cenaca 確認支付。使用 Cenaca 餘額支付，currency 填 USD，金額最多保留六位小數。遊戲不得索取玩家的安全密碼或私鑰。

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

由後端查詢回執。逐項核對 id、game、buyer_cid、order_ref、item、amount_micros、currency 和 purpose。1.50 USD 對應 amount_micros="1500000"。僅當 status=paid、purpose=item 且 test_mode=false 時發放真實商品。為回執 ID 設唯一約束，在同一事務內寫入庫存和發貨記錄。pending/processing 定時重查，玩家關頁也要繼續；expired/cancelled 不發貨。回跳網址不能當支付證明。確認付款即可發貨，創作者結算是獨立流程。

人工發布時，選擇已解析的網域，在資料表單開啟「接入金鑰」，產生金鑰並配置到遊戲伺服器。此時建立私人草稿，重新進入同一網域即可沿用原遊戲編號。AI 代理選擇網域後可呼叫 issue_game_server_key。用所有者的草稿會話演練結賬。示例在網關後提供 GET /player、POST /shop/checkout（傳 {"sku":"map-pack"}）和 POST /shop/status。從遊戲頁面發送同源請求，瀏覽器打開 checkout_url，返回遊戲再查訂單。已付測試訂單仍須保持 owns_map_pack=false。

訂單以 USD 定價。確認支付時，先扣非主要入帳幣種，餘額不足再扣主要入帳幣種。結算沿用實際支付的 USDT 和 USDC 數量，按比例扣除罰款和網路費後再計算服務費。平臺不補匯差。

平台受理餘額付款後，訂單的收益歸屬鎖定為原創作者的 CID。遊戲轉讓後，只有新訂單的收益歸新所有者。

平台服務費標準費率為 10%，目前優惠費率為 5%。先扣平台罰款，再扣網路費（每筆最低 0.50 USD），最後按訂單鎖定費率對餘款收取服務費。以 100 USD 訂單、0.50 USD 網路費為例，無罰款時創作者實收 94.525 USD，罰款 60 USD 時實收 37.525 USD。

創作者實收的 USDT/USDC 自動轉入該 CID 對應的 Solana PDA 帳戶，計入 Cenaca 餘額。一般訂單從付款確認起單獨累計 72 小時觀察期。申訴或人工凍結都會暫停計時，全部解除後繼續計算剩餘時間。特權訂單在付款確認後立即進入結算佇列。

無論是否有罰款，扣除罰款後的餘額大於零但不足以支付網路費時，餘額全部視為捐贈，轉入平台網路費地址。平台不再收取服務費，創作者實收為零。餘額恰好等於網路費時按正常結算處理。

## 提現接入與逾期申訴

遊戲支援提現時，如需提現，請務必在每筆遊戲內儲值確認後 24 小時內提出申請。逾期仍可提現，但如發生爭議，Cenaca 不保證能及時處理。 玩家可透過 Cenaca 官方收銀臺為遊戲內餘額儲值。遊戲如支援提領，創作者須在玩家提出提領申請後立即付款，並確保應付金額自首次申請起 24 小時內全額存入該玩家 CID 的 Cenaca 餘額。僅審核通過或發起鏈上交易不算到帳，不得以等待平臺結算為由延遲付款。 每筆儲值單獨計時，後續儲值不會重設原期限。逾期申請不免除創作者的付款義務，也不會延長自每筆付款確認起 72 小時的常規訂單申訴期。申訴期已過，可憑訂單編號聯絡客服。

不得以等待結算、資金不足等理由拖延兌付，也不得要求玩家另行充值、繳納保證金或支付解凍費才能提現。

請在付款確認後 72 小時內到「消費記錄」申訴，特權即時結算訂單也適用。凍結會暫停普通訂單的結算計時，申訴期限照常計算。逾期可憑訂單號聯絡客服，法定權利不受影響。

自您發起提現申請起滿 24 小時，若仍未收到遊戲運營方足額付款，請立即向 Cenaca 平臺申訴。進入「賬戶中心 → 消費記錄」，打開相關充值訂單，點擊「訂單申訴」並填寫理由。請註明申請時間和時區、金額、網絡及提現編號（如有）。

遊戲儲值前，伺服器須核對 game、buyer_cid、order_ref、item 和 amount_micros，確認 currency=USD、purpose=item、status=paid 且 test_mode=false。記錄訂單和增加餘額須確保只執行一次。提領時，原子預留資金，記錄原始申請時間、可用餘額、金額、網路、核實後的 CID 及其 Relay 地址。重試須沿用同一提領編號，不得重複付款或重設 24 小時時限。

向玩家區分已申請、處理中和已到賬。向鏈廣播後保存交易引用，發生超時先查詢原交易，勿重新發送。只有核實最終確認、對應網絡及代幣、實際入賬金額和收款地址後才能標記已付。對已確定失敗且未支付的請求，在可核對的賬本中釋放預留金額，或沿原申請繼續安全處理；狀態不明時保持待核對。Cenaca 收銀臺用於玩家付款，遊戲運營方負責自有資金兌付，創作者結算清單不能證明玩家提現成功。

創作者須核實收款人的 CID，使用所選網路對應的目前固定充值地址。按約定核對扣除 Relay 費用後的應到帳金額。轉錯地址不視為履行付款義務，損失和追償費用由創作者承擔。

付款前重新查詢 CID。各網路的 tokens 是可轉入幣種，settlementToken 是扣費後記入餘額的幣種。舊地址仍按原幣種入帳。地址或入帳幣種變化時，先重新核對再付款。已經轉出的款項必須先對帳，避免重複支付。

玩家從遊戲提現時，創作者必須核實玩家 CID，查詢對應的 Relay 多鏈儲值地址，從創作者自有的外部錢包付款。須保存提現編號、網路、付款地址、收款地址、金額和交易雜湊，以玩家實際淨入帳金額為準。玩家申訴未到帳時，其他方式付款一律視為未付款。

公開錢包地址和 CID 可以與公開交易、遊戲主頁或用戶自行發佈的資料相互關聯。站內使用縮寫並不能使地址匿名。任何創作者均可憑完整 CID 查詢該帳戶各鏈的固定充值地址，用於付款和處理爭議，無需歷史訂單或玩家在線。此查詢不提供登入錢包、電子郵件或餘額。玩家應在參與前獲知這種用途。遊戲轉讓後，接手方應限制歷史資料訪問，不得把履約資料轉作無關營銷。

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

創作者核對付款時，提供 CID、付款地址、網路、幣種和準確的轉出數量後，可查看符合條件的 Relay 交易雜湊、時間、狀態和已確認的淨入帳金額。查詢不提供帳戶餘額或登入資訊。

請填扣費前的原始轉帳數量。不傳 txHash 可查全部相符紀錄，傳入付款網路的交易雜湊只查該筆。僅 credited 表示已入帳，仍須核對淨入帳幣種和金額是否足額。同一網路的同一雜湊只能核銷一次。空清單或同步延遲不能證明付款失敗，切勿直接重付。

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

用隔離測試數據驗證同一充值回執重複送達、提現按鈕重複點擊、廣播後服務重啟、部分到賬、鏈或地址不符及滿 24 小時仍未到賬。核對每類場景的餘額、唯一齣款和玩家可見狀態。逾期時顯示平臺申訴入口，即使運營方沒有提供哈希也能取得申請憑證。交給玩家和平臺的憑證應包含原申請時間與時區、訂單及提現編號、預期金額和網絡；服務端密鑰、私鑰和其他玩家的記錄不得隨憑證傳出。

同一次提現涉及多筆充值時，請列出相關訂單號，並對需要暫停結算的相關訂單分別申訴。找不到訂單、無法登錄，或原申訴已結案但有新證據時，請立即通過幫助中心聯繫平臺，私下提交 CID、遊戲名稱和已有憑證。沒有收到交易哈希也可以報告。切勿公開粘貼密鑰、助記詞、驗證碼或未遮蓋的個人資料。

## 博彩遊戲、獎勵與玩家提現

所有創作者均可發佈博彩遊戲，無需特權身份。平臺和創作者須遵守運營所在地與玩家所在地的法律，僅可在法律允許且已取得所需許可的地區提供或推廣博彩遊戲。

玩家下注前，創作者須清楚公示完整玩法、投注方式及上下限、各項賠率、每種結果的發生概率與獲獎概率及其計算方法、勝負與平局的判定條件、獎金計算與分配、理論玩家返還率（RTP，適用時）、全部費用、結算方式和提現條件。還須說明中斷、異常、取消及爭議如何處理。玩家在遊戲中應能隨時查閱這些規則。

概率隨玩家操作、實時數據或其他因素變化時，須說明影響因素和計算方法。估算值須明確標註，不得當作確定概率。

遊戲必須按公示規則運行。不得虛報賠率、概率或返還率，操縱結果或隨機數，或根據玩家身份、餘額、歷史輸贏及充值金額暗改勝率。不得更改已接受投注的賠率、獲勝條件或結算規則，不得偽造玩家、中獎記錄或交易數據，隱瞞影響收益的條件，或承諾穩賺、保本或無風險收益。

須明確提示玩家可能損失全部投入。禁止向未滿 25 週歲或未達到當地更高法定年齡的玩家提供博彩服務，禁止誘導借貸投注、追逐損失或過度消費。

須保存每筆投注適用的規則版本、賠率、概率說明、玩家確認的金額、結果來源及分配依據。掉線、平局、取消或結果有爭議時，按下注前公佈的規則複核，不得事後追收費用。

玩家在遊戲中的所有真實付款必須透過 Cenaca 官方收銀臺完成。遊戲運營方（創作者）不得私下收款、引導玩家直接向錢包轉賬、改用第三方收款渠道或以其他方式繞開官方收銀臺。

創作者須在接受投注或參賽前備足獎金。核實結果後，可按公示規則將獎金計入遊戲內餘額。對局結束時無需自動向玩家轉賬。普通訂單的 72 小時觀察期不影響提現時限。

遊戲支援提現時，如需提現，請務必在每筆遊戲內儲值確認後 24 小時內提出申請。逾期仍可提現，但如發生爭議，Cenaca 不保證能及時處理。 玩家可透過 Cenaca 官方收銀臺為遊戲內餘額儲值。遊戲如支援提領，創作者須在玩家提出提領申請後立即付款，並確保應付金額自首次申請起 24 小時內全額存入該玩家 CID 的 Cenaca 餘額。僅審核通過或發起鏈上交易不算到帳，不得以等待平臺結算為由延遲付款。 每筆儲值單獨計時，後續儲值不會重設原期限。逾期申請不免除創作者的付款義務，也不會延長自每筆付款確認起 72 小時的常規訂單申訴期。申訴期已過，可憑訂單編號聯絡客服。

不得以等待結算、資金不足等理由拖延兌付，也不得要求玩家另行充值、繳納保證金或支付解凍費才能提現。

創作者須核實收款人的 CID，使用所選網路對應的目前固定充值地址。按約定核對扣除 Relay 費用後的應到帳金額。轉錯地址不視為履行付款義務，損失和追償費用由創作者承擔。

付款前重新查詢 CID。各網路的 tokens 是可轉入幣種，settlementToken 是扣費後記入餘額的幣種。舊地址仍按原幣種入帳。地址或入帳幣種變化時，先重新核對再付款。已經轉出的款項必須先對帳，避免重複支付。

玩家從遊戲提現時，創作者必須核實玩家 CID，查詢對應的 Relay 多鏈儲值地址，從創作者自有的外部錢包付款。須保存提現編號、網路、付款地址、收款地址、金額和交易雜湊，以玩家實際淨入帳金額為準。玩家申訴未到帳時，其他方式付款一律視為未付款。

遊戲儲值前，伺服器須核對 game、buyer_cid、order_ref、item 和 amount_micros，確認 currency=USD、purpose=item、status=paid 且 test_mode=false。記錄訂單和增加餘額須確保只執行一次。提領時，原子預留資金，記錄原始申請時間、可用餘額、金額、網路、核實後的 CID 及其 Relay 地址。重試須沿用同一提領編號，不得重複付款或重設 24 小時時限。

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

向玩家區分已申請、處理中和已到賬。向鏈廣播後保存交易引用，發生超時先查詢原交易，勿重新發送。只有核實最終確認、對應網絡及代幣、實際入賬金額和收款地址後才能標記已付。對已確定失敗且未支付的請求，在可核對的賬本中釋放預留金額，或沿原申請繼續安全處理；狀態不明時保持待核對。Cenaca 收銀臺用於玩家付款，遊戲運營方負責自有資金兌付，創作者結算清單不能證明玩家提現成功。

## 異常處理與驗收

JSON-RPC 即使返回 HTTP 200，也可能有 error 或 result.isError。讀取 structuredContent.error.status 和消息。400 時按當前 schema 核對參數及分類原值。遇到佔用或 409，先重讀上下文；自己的域名可以複用，更換前綴或授權目標須重新取得網頁同意。域名長時間未就緒，分別核對公網 IP、權威解析和遊戲站 HTTPS 證書，然後用原草稿繼續。

401：更新對應玩家會話或創作者授權。402：打開平臺解鎖頁面。403：核對所有者、遊戲範圍、下架狀態和授權，權限不足應停止。413/415：縮小圖片或真正轉碼成 PNG/JPEG/WebP。429：降低頻率，有 Retry-After 就按其等待。超時或 5xx 用有上限的退避重試。發佈結果不確定先查 get_integration_status；支付超時先查原訂單，不要盲目再次扣款。

發佈前依次測試新登錄、會話過期、直達遊戲網址、付費解鎖、測試結賬、重複回執和關閉瀏覽器後的補發。確認測試回執不會發真實道具。發佈後核對公開詳情頁和“我的遊戲”。遊戲被下架時，請透過下方管道聯絡平臺。

support@cenaca.com · https://t.me/CenacaGamer

如需協助（包括訂單、帳戶及個人資料問題），請優先在 Telegram 群組說明問題。個人資料及訂單明細請私下提供。

## 示例與工具

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

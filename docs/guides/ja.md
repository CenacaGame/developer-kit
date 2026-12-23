# Cenaca Game · 開発者ガイド

AI エージェントは英語版の開発者ガイドを使用してください。他の言語の翻訳には誤りが含まれる場合があります。 [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## 公開の準備

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

移転済みゲームを引き継ぐ場合は ownership-transfer を参照し、元のゲーム ID と新所有者の CID から始めます。

ゲームは制作者の *.play.cenaca.com で提供し、Cenaca ログインと決済を組み込みます。ダウンロードは自分のサイトで配布します。公開に成功するとカタログに即時掲載され、運営は掲載後に確認や取り下げができます。

すべてのクリエイターは、法律で認められ、必要な許認可を取得した地域でギャンブルゲームを公開できます。賭ける前にオッズ、確率、勝利条件、手数料、払い戻しのルールを明示してください。プレイヤーの支払いには必ず Cenaca 公式チェックアウトを使用してください。

Sites ホスティングは sites-dns を参照。 IP 直接接続 · アイデアから始める場合は、遊べるゲームを作り、操作を確認して実際の画面を撮影します。制作者が管理を許可したサーバーにゲームとバックエンドを配置してください。権限がなければドメイン登録前に配置方法を確認します。Cenaca はドメイン、ログイン、決済、カタログを提供します。DNS 反映後、対象ホストの HTTPS と下書きのログイン・テスト決済を確認してから公開の確認を求めます。

Sites ホスティングは sites-dns を参照。 IP 直接接続 · 公開 IP、管理可能な HTTPS サーバー、名前、説明、ロゴ、宣伝画像 1～5 枚を用意します。接頭辞は一意の小文字 a–z の 5～63 字です。同じ文字の4連続やアルファベットの昇順・降順の4連続は予約済みです。CID ごとの1日あたりの登録件数に上限はありません。ブラウザーを閉じても登録は保持されます。

Sites ホスティングは sites-dns を参照。 IP 直接接続 · 手動公開はアカウントのドメイン・DNSで登録済みまたは新規のドメインに公開 IP を設定します。解決済みになったら対象ホストの HTTPS を設定し、ゲーム公開画面でドメインを選び、情報を入力して今すぐ公開を押します。編集・譲渡はマイゲームから行います。

ドキュメントの言語を選べます。対応する言語コードは /developer/manifest.json にあります。get_integration_guide で language と section を指定し、API のフィールド名とサンプルコードはそのまま使います。

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

ゲーム譲渡時は関連ドメインと DNS 設定も受取先 CID に移ります。解放はドメイン・DNS の削除ボタンから行い、対象名とゲームを確認します。ドメインを削除すると関連ゲームの公開が終了し、下書きも削除されます。ゲーム用ドメインは一度しか登録できません。削除後は誰も再登録できません。公開用の AI 権限で解放はできません。

## ゲーム内容と年齢要件

すべてのクリエイターが特権の有無を問わずギャンブルゲームを公開できます。Cenaca とクリエイターは、法律で認められ、必要な許認可を取得した地域に限り、ゲームの提供や宣伝ができます。運営地とプレイヤーの所在地の両方の法律を守ってください。

プレイヤーが賭ける前に、すべてのルール、賭け方、最低・最高賭け金、各オッズ、各結果の発生確率と当選確率およびその計算方法、勝敗と引き分けの判定条件、賞金の計算・配分方法、該当する場合は理論還元率（RTP）、すべての手数料、精算方法、出金条件を明示してください。中断、不具合、取り消し、紛争への対処方法も説明し、プレイ中はいつでもルールを確認できるようにしてください。

プレイヤーの操作やリアルタイムのデータなどに応じて確率が変動する場合は、その要因と計算方法を説明してください。推定値にはその旨を明記し、確定した確率として示してはなりません。

ゲームは公表したルールどおりに運営してください。オッズ、確率、還元率の虚偽表示、結果や乱数の操作、プレイヤーの身元、残高、過去の勝敗、入金額に応じて勝率を密かに変える行為は禁止です。受け付けた賭けのオッズ、勝利条件、精算規則は変更できません。架空のプレイヤー、当選記録や取引データの捏造、払戻額に影響する条件の隠蔽、利益や元本の保証、リスクなしで稼げるとの約束も禁止します。

賭け金をすべて失う可能性があることを明示してください。25 歳未満、または現地の法定年齢がさらに高い場合はその年齢に満たない人にギャンブルを提供してはなりません。借金して賭けること、損失を取り戻すための賭け、過度な支出を促してはなりません。

賭けごとに、適用したルールの版、オッズ、確率の説明、プレイヤーが承諾した金額、結果の情報源、払戻額の計算根拠を保存してください。切断、引き分け、取り消し、結果をめぐる紛争は、賭ける前に公表したルールに従って再確認してください。後から手数料を追加してはなりません。

賭けや参加を受け付ける前に、賞金の支払いに十分な資金を確保してください。結果の確認後、公表したルールに従い賞金をゲーム内残高に加算できます。ゲーム終了時にプレイヤーへ自動送金する必要はありません。通常注文の 72 時間の観察期間によって出金期限が延びることはありません。

プレイヤーがゲームで行う実際の支払いはすべて Cenaca 公式チェックアウトを利用してください。ゲーム運営者（クリエイター）は個別に代金を受け取ったり、ウォレットへの直接送金を案内したり、第三者の決済手段などで公式チェックアウトを迂回したりしてはなりません。

出金に対応するゲームで出金を希望する場合は、ゲーム内への入金が確認されるたびに、その確認から24時間以内に出金を申請してください。期限後も申請は受け付けますが、紛争が生じた場合、Cenaca は迅速な対応を保証できません。 プレイヤーは Cenaca 公式チェックアウトからゲーム内残高に入金できます。出金対応のゲームでは、クリエイターはプレイヤーの出金申請を受けたら直ちに送金し、最初の申請から24時間以内にその CID の Cenaca 残高に全額を着金させてください。承認や取引の送信だけでは完了しません。プラットフォームの精算待ちで期限は延びません。 申請期限は入金ごとに決まり、追加で入金しても更新されません。期限後の申請でもクリエイターの支払い義務はなくなりません。通常注文の異議申立期間も決済確認から72時間のままで、延長されません。期間を過ぎた場合は注文番号を添えてサポートにご連絡ください。

精算待ちや資金不足などを理由に支払いを遅らせてはなりません。出金の条件として追加入金、保証金、凍結解除手数料を要求することも禁止します。

違反が確認された場合、Cenaca は違反の程度と適用法に応じて、宣伝の制限、入金受付や精算の停止、規約に基づく該当注文の収益の差し引きと被害を受けたプレイヤーへの補償、掲載の取り下げ、提供ドメインの回収と DNS レコードの削除、公開資格の制限や取り消しを行うことがあります。違法行為が疑われる場合は、法令に従い管轄当局の調査に協力します。

特権クリエイターがギャンブル以外のゲームを公開する場合、Cenaca への地域別の運営資格証明書の事前提出は不要です。ギャンブルゲームには全クリエイター共通の規則が適用されます。プラットフォーム上の資格や審査の承認が、法律上必要な許認可に代わることはありません。

成人向け作品は掲載ページに「成人限定」と表示し、制作者のゲームサイトでも成人向け内容を表示する前に「このゲームには成人向けコンテンツが含まれます」と明示して実年齢の入力を求めてください。未入力、無効な値、25歳未満、または現地のより高い基準に満たない場合は閲覧を遮断します。表示・入力がない作品は掲載を終了します。未成年者の性的搾取、同意のない性的画像、その他の違法な内容を禁止します。

手動でも AI 経由でも、ゲームや更新を送信する前に、地域ごとの許認可、地域・年齢制限、Cenaca 公式チェックアウトを確認してください。ギャンブルゲームでは、賭ける前に表示されるオッズ、確率、勝利条件などを実際の動作と照合し、不足や不一致があれば送信を中止してください。成人向けゲームでは年齢の未入力、無効な入力、24 歳、条件を満たす年齢をテストし、確認が済むまで成人向けコンテンツが読み込まれないことを確かめてください。

違約金控除後の残額がプラスでネットワーク手数料に満たない場合、全額を寄付として同手数料の受取先に送ります。サービス料と制作者の受取額はゼロです。同額なら通常精算です。

## AI エージェントで公開

すべてのクリエイターは、法律で認められ、必要な許認可を取得した地域でギャンブルゲームを公開できます。賭ける前にオッズ、確率、勝利条件、手数料、払い戻しのルールを明示してください。プレイヤーの支払いには必ず Cenaca 公式チェックアウトを使用してください。

特権クリエイターがギャンブル以外のゲームを公開する場合、Cenaca への地域別の運営資格証明書の事前提出は不要です。ギャンブルゲームには全クリエイター共通の規則が適用されます。プラットフォーム上の資格や審査の承認が、法律上必要な許認可に代わることはありません。

手動でも AI 経由でも、ゲームや更新を送信する前に、地域ごとの許認可、地域・年齢制限、Cenaca 公式チェックアウトを確認してください。ギャンブルゲームでは、賭ける前に表示されるオッズ、確率、勝利条件などを実際の動作と照合し、不足や不一致があれば送信を中止してください。成人向けゲームでは年齢の未入力、無効な入力、24 歳、条件を満たす年齢をテストし、確認が済むまで成人向けコンテンツが読み込まれないことを確かめてください。

Sites ホスティングは sites-dns を参照。 IP 直接接続 · 下記の MCP に接続し、初期化、初期化済み通知、tools/list の順に送ります。tools/call に正確なツール名と引数を渡します。最初は認証不要です。begin_creator_authorization に game_name、prefix、domain_mode、server_ip を渡し、所有済みなら existing、編集なら元の game_id を指定します。

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

普段のブラウザでクエリを含む verification_url を開きます。ログイン済みならそのまま続行し、未ログインならそこでログインします。エージェント接続情報の browser_receipt と同じタスクの device_code を finish_creator_authorization に渡し、owner_cid を取得します。同じ端末の CLI は自動受信します。ホームを開くだけ、または device_code だけでは保留のままです。リンクは10分、ゲーム専用トークンは1時間有効です。秘密値をチャットやログに出さないでください。

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

Sites ホスティングは sites-dns を参照。 IP 直接接続 · prepare_domain_registration が already_registered なら再利用します。新規なら完全な owner_cid と hostname をチャットで示し、この CID で登録するか質問します。明示的な同意を待って confirmed_cid と今回の confirmation_id で register_game_domain を呼び、bind_game_domain を実行します。5秒ごとに確認して state=ready のドメインを選択します。10分後も未解決なら停止し、後で同じドメインで再開します。紐付けには承認した IP のみを使い、変更は所有者が DNS 画面から行います。get_publishing_context でカテゴリと素材を読み、サーバーキーは初回だけ発行します。

メイン画像1枚と宣伝画像1～5枚を表示順にアップロードしてください。64 MiB以下のMP4動画も1本追加できます。詳細ページには動画があればプレーヤー、なければ最初の宣伝画像が表示されます。

ゲームカードとメイン画像は16:10（例：1920 × 1200 / 2560 × 1600ピクセル）、宣伝画像と動画は16:9（例：1080P (1920 × 1080) / 2K (2560 × 1440)ピクセル）で用意してください。表示時は中央を基準にトリミングします。指定比率より縦長なら上下、横長なら左右が切り取られます。

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

ゲームタイトル、ロゴ、重要な文字は、トリミング後のカバーの上半分に収めてください。2560 × 1600 ピクセルの画像なら、文字やロゴの下端を上から 800 ピクセルの中央線より上に置きます。カードの下半分には暗いグラデーションがかかり、ゲーム名、紹介文、価格が重なります。

original_priceとpriceは小数点以下6桁までのUSDの10進文字列で指定し、それぞれ上限は1,000,000です。元値は現在価格以上にします。現在価格0で無料になり、元値を残した無料キャンペーンも可能です。正の現在価格は0.01以上です。再訪時はプラットフォームの利用権照会または /developer/v1/access/verify で確認してください。無料取得に決済記録は必要ありません。

購入履歴は本人だけが閲覧できます。購入による解放が確定した場合、または公開中のゲームを価格が0の間に初めて正常に起動した場合、そのCIDに継続的な利用権が付与されます。価格や所有者が変わっても利用権は継続します。閲覧、お気に入り登録、ゲーム内アイテムの購入だけではゲームは解放されません。停止・公開終了中は履歴に残っても遊べないことがあります。

制作者ごとの一時領域は50 MiBです。満杯時は最終アップロードから24時間経過した一時ファイルを整理します。ID失効時は元画像を再送してください。公開済み画像は保持します。ロゴ1枚（512 KiB 以下）、宣伝画像1～5枚（各1 MiB 以下）を PNG/JPEG/WebP で送ります。各ファイルを upload_game_media に kind=logo または promotion、data=生の Base64 で渡し、返る ID を logo_upload、promotional_images:[{upload_id:…}] に設定します。既存画像は {id:…}。カテゴリは返された値から重複なく1～3個。名前80字、説明4000字まで。検証後に integration_confirmed=true として prepare_game_publication。

公開・更新のたびに最終データで prepare_game_publication を呼び、完全な owner_cid、ゲーム名、URLをチャットで示し、この CID で公開するか尋ねます。今回の明示的な同意後に限り同一データと confirmed_cid、confirmation_id で publish_game を呼びます。無回答・ドメイン登録・前回の同意は使えません。拒否なら停止し、内容・セッション・アカウントの変更や10分の期限切れなら準備と確認をやり直します。公開後に published、game_id、revision を確認します。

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

CLI（Node 20+）では publisher.mjs と publish-example.mjs を同じ場所に置き、画像と下記 JSON を用意し IP とパスを置換します。CENACA_PUBLISH_STATE_DIR はゲームごとにリポジトリ・公開フォルダ外の専用非公開領域に設定します。順に実行し、key で作る game-server.env をバックエンドに設置します。ログイン・決済を確認してから integration_confirmed を true に変更して submit します。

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

CLI は実行端末の既定ブラウザを開きます。リモートでは利用者のブラウザと上記 MCP の受領証を使います。domain と submit は CID なしで開始し、チャットで質問して回答を待ちます。同意後だけ、完全な CID を末尾に付けて再実行します。応答を失った場合は先に状態を確認してください。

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

## Sites のゲームを接続する

Sites でゲームを公開します。Cenaca で自分のゲームドメインを登録または選択し、公開作品のカスタムドメイン設定に完全なホスト名を追加します。https:// とパスは省き、この名前に発行された DNS レコードを保存します。

ドメイン・DNS で設定 → Sites 接続を選択します。Sites の CNAME、TXT、TXT と同じ順に、左欄にホスト名、右欄に値をコピーします。Sites が2行の場合は3行目を空欄にします。保存後、Sites に戻ってレコード追加を確認します。作品の元 URL は AI の認可時に使います。

AI は下記の値で開始し、登録前に完全な CID を確認します。Sites のコネクタまたは設定で同じ作品にホストを追加し、返された validation_records を bind_game_domain に渡します。接続先の変更は prepare_sites_binding を呼び、CID と変更前後の宛先を示して同意後に同じレコードと確認値を送ります。

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

5 秒ごとに確認します。dns_ready の後、Sites 側で DNS 追加完了を確認するか状態を更新します。HTTPS と state=ready を確認して作品を開き、公開用に選択します。保留時は TXT 名・値と証明書を確認し、同じ名前で再開します。鍵と注文検証はバックエンドで管理し、公開には別途 CID を確認します。解放時は Sites 側でも解除します。

## 所有権移転後に既存ゲームを引き継ぐ

1. 新所有者でアカウント → マイゲーム → 編集を開き、URL の #games/ の後にある元の UUID を控えます。ゲームの完全な URL、プレフィックス、ポート、公開状態も記録します。ゲーム ID、ドメイン、DNS の宛先、購入済みの権利は引き継がれます。公開中・下書き・停止中の状態も維持されます。旧キー、AI の認可、ゲームのログインセッションは失効します。ソース、ホスティングアカウント、デプロイ権限、ゲーム側の注文 DB は別途引き継いでください。

2. 元の UUID で新規に認可を開始します。管理ドメインには domain_mode="existing" と現在のプレフィックスを指定し、設定済みなら server_ip は省略します。標準外の HTTPS ポートだけ port を指定します。対応する旧外部ドメインでは game_id と保存済みの正確な game_url を使い、プレフィックスを省きます。例の値を置換し、新所有者のブラウザで verification_url を開き、CID 全体を確認します。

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

3. 同じログイン済みのタスクで「エージェント接続情報」から browser_receipt を取得し、そのタスクの device_code と共に非公開で finish_creator_authorization に渡します。pending なら interval（通常5秒）待ちます。有効期間は10分です。承認後は access_token を Bearer にして get_publishing_context を呼び、owner_cid、game_id、game_url、管理ドメインでは domain.game と domain.state=ready を照合します。キー操作前に CID 全体とゲーム名をユーザーに知らせて確認します。不一致なら停止し正しいアカウントでやり直します。1時間経過またはログアウト後は再認可します。

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. 信頼するバックエンドで server_key_configured を確認します。false なら issue_game_server_key を rotate=false で一度呼び、返った server_key を CENACA_GAME_KEY として保管します。元の CENACA_GAME_ID を維持し、全インスタンスに反映して再読み込みします。注文・付与 DB は引き継ぎます。平文キーは発行時のみ表示されます。設定済みなら新所有者が設置済みのキーを使用します。紛失や発行タイムアウト時は状態を再取得し、ユーザーの同意後にのみ rotate=true を使います。現行ゲームセッションは失効します。秘密情報はチャット、クライアント、Git、ログに残さず、サーバー権限がなければ設定待ちと伝えてください。

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

新所有者の PC で CLI を使う場合は、begin の例の arguments を handover.json に保存します。CENACA_PUBLISH_STATE_DIR にはプロジェクトと公開ディレクトリ外の新しい非公開フォルダーを指定します。publisher.mjs と publish-example.mjs を並べ、authorize、status の順に実行して CID を確認します。server_key_configured が false の場合のみ key を実行し、生成された game-server.env を管理権限のあるバックエンドに設定して手順5へ進みます。

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. 公開ゲーム URL から新しいプレイヤーログインを行います。新キーで /developer/v1/access/exchange を呼び、/developer/v1/access/verify でゲーム ID、プレイヤー CID、allowed を確認します。有料ゲームでは購入済みユーザーの許可と未購入ユーザーの制限を確認します。決済は payments 節に従いテスト注文のみで照会と重複付与防止を確認し、実際の送金やアイテム付与は行いません。最後に get_integration_status で元の掲載状態を確認し、ID、CID、URL、検証済み・未検証の項目を報告します。server_key_configured=true は発行の確認に限られます。

401/403 の場合はログイン CID、同じタスクのレシート、期限を確認します。404/409 ならマイゲームとドメイン管理で UUID、プレフィックス、URL、ポート、所有者を再確認します。HTTPS 障害は既存 DNS、証明書、ゲームサービスから確認します。引き継ぎだけならドメイン登録・割当、画像アップロード、publish_game は不要です。下書き・停止状態を維持し、停止の問い合わせはサポートへ。別途変更公開を依頼された場合のみ publishing 節に進み、今回の公開について CID を改めて確認します。

## ログインとプレイ権限

gateway.mjs と gateway-nginx.conf を使うか、同じ検証をサーバーに実装します。GAME_URL は登録済み HTTPS URL と一致させ、CENACA_GAME_ID と CENACA_GAME_KEY はサーバーに設定します。ゲートウェイとバックエンドはループバックのみで待受し、ページ・API・資産・ダウンロードを保護します。公開プロキシで身元ヘッダーを上書きし、Cookie はホスト限定で HttpOnly・Secure にします。

ログインごとにブラウザーに紐付く state と S256 PKCE を生成し /authorize へ移動します。/__cenaca/callback で state を照合し、サーバーで一度限りの code と verifier を交換します。保護リクエストではトークン、ゲーム、現在の CID を検証し allowed=true の時のみ許可します。期限切れなら再ログイン、未購入なら Cenaca で解放します。ブラウザー申告のアドレス、CID、成功フラグは信用しません。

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

## 決済・領収情報・アイテム付与

プレイヤーがゲームで行う実際の支払いはすべて Cenaca 公式チェックアウトを利用してください。ゲーム運営者（クリエイター）は個別に代金を受け取ったり、ウォレットへの直接送金を案内したり、第三者の決済手段などで公式チェックアウトを迂回したりしてはなりません。

ウォレットのログイン署名は本人確認専用です。購入ごとに Cenaca の公式決済画面でゲーム、商品、金額を確認し、セキュリティパスワードを入力してください。現在の CID の利用可能残高から支払います。

出金に対応するゲームで出金を希望する場合は、ゲーム内への入金が確認されるたびに、その確認から24時間以内に出金を申請してください。期限後も申請は受け付けますが、紛争が生じた場合、Cenaca は迅速な対応を保証できません。 プレイヤーは Cenaca 公式チェックアウトからゲーム内残高に入金できます。出金対応のゲームでは、クリエイターはプレイヤーの出金申請を受けたら直ちに送金し、最初の申請から24時間以内にその CID の Cenaca 残高に全額を着金させてください。承認や取引の送信だけでは完了しません。プラットフォームの精算待ちで期限は延びません。 申請期限は入金ごとに決まり、追加で入金しても更新されません。期限後の申請でもクリエイターの支払い義務はなくなりません。通常注文の異議申立期間も決済確認から72時間のままで、延長されません。期間を過ぎた場合は注文番号を添えてサポートにご連絡ください。

精算待ちや資金不足などを理由に支払いを遅らせてはなりません。出金の条件として追加入金、保証金、凍結解除手数料を要求することも禁止します。

受取人の CID を確認し、選択したネットワークの現在の固定入金アドレスを使います。Relay 手数料控除後の受取額を確認します。誤送金では支払義務は消えず、損失と回収費用もクリエイターの負担です。

送金前に CID を再照会します。各ネットワークの tokens は送金可能な通貨、settlementToken は手数料控除後の入金通貨です。旧アドレスには従来の通貨で入金されます。アドレスや入金通貨が変わったら送金前に再確認し、送金済みなら再試行前に照合してください。

ゲーム内出金時は確認済みのプレイヤー CID で Relay の各ネットワークの入金先を照会し、クリエイター自身の外部ウォレットから支払ってください。出金番号、ネットワーク、送金元・先、金額、取引ハッシュを保存します。実際の手取り額のみ有効で、未着の申立てでは他の支払い方法は未払いとみなされます。

支払いのたびに新しいブラウザータブで Cenaca の決済ページを開き、元のゲームタブは残してください。ブロックされた場合は target="_blank" と rel="noopener noreferrer" を指定したリンクを表示します。復帰時にサーバーで支払いを確認してから商品を付与してください。

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

有料ゲームの解放やゲーム内購入のたびに、その注文に返された checkout_url へプレイヤーを移動させてください。独立した決済ページは https://game.cenaca.com/checkout です。注文IDはURLの # 以降に含まれ、QRコードでも同じ注文を開きます。

sdk.mjs と Node 24+ 用 example.mjs を利用し、CENACA_ORDERS_DB に非公開の永続ストレージ上の絶対パスを設定します。価格と商品はサーバーで決定し、発注前に order_ref、購入者 CID、ゲーム、商品、金額を保存します。再試行は同じ order_ref を使い、返された checkout_url で本人が確認します。Cenaca 残高払いでは currency は USD、金額は小数点以下6桁までです。ゲーム内でセキュリティパスワード、秘密鍵を求めないでください。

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

サーバーで領収情報を取得し、id、game、buyer_cid、order_ref、item、amount_micros、currency、purpose を保存済み注文と照合します。1.50 USD は "1500000"。status=paid、purpose=item、test_mode=false の時だけ実アイテムを付与し、領収 ID を一意にして在庫と付与を同一取引で保存します。pending/processing はブラウザーを閉じても再確認し、expired/cancelled は付与しません。戻り URL は支払い証明になりません。付与は決済確認直後で、制作者への精算とは別です。

手動公開では解決済みドメインを選び、フォームの「サーバーキー」から鍵を発行してバックエンドに設定します。作成した非公開下書きは同じゲームIDで再開できます。エージェントはドメインを選択後に issue_game_server_key を呼び出します。所有者の下書きで決済を試します。ゲートウェイ経由の GET /player、POST /shop/checkout（{"sku":"map-pack"}）、POST /shop/status をゲームページから同一オリジンで呼びます。checkout_url を開き、ゲームに戻り照合します。テスト支払後も owns_map_pack は false です。

注文価格は USD です。決済時は主入金通貨以外を先に使い、不足分を主入金通貨で支払います。実際の USDT と USDC の支払数量に基づき、違約金とネットワーク手数料を按分し、その残額からサービス手数料を計算します。為替差損の補填はありません。

残高による支払いを受け付けた時点で、注文の収益は元のクリエイターの CID に紐づきます。ゲーム譲渡後の新規注文のみが新所有者に帰属します。

標準手数料率は10%、現在の優遇料率は5%です。違約金、ネットワーク手数料（最低0.50 USD）の順に差し引いた残額に注文時の料率を適用します。

クリエイターの受取額は USDT/USDC でその CID の Solana PDA に送金され、Cenaca 残高に反映されます。通常注文は決済確認から個別に 72 時間観察します。異議申立てや手動凍結中は計時を停止し、すべて解除後に再開します。特権注文は決済確認後すぐに精算待ちになります。

違約金控除後の残額がプラスでネットワーク手数料に満たない場合、全額を寄付として同手数料の受取先に送ります。サービス料と制作者の受取額はゼロです。同額なら通常精算です。

## 出金連携と期限超過の申立て

出金に対応するゲームで出金を希望する場合は、ゲーム内への入金が確認されるたびに、その確認から24時間以内に出金を申請してください。期限後も申請は受け付けますが、紛争が生じた場合、Cenaca は迅速な対応を保証できません。 プレイヤーは Cenaca 公式チェックアウトからゲーム内残高に入金できます。出金対応のゲームでは、クリエイターはプレイヤーの出金申請を受けたら直ちに送金し、最初の申請から24時間以内にその CID の Cenaca 残高に全額を着金させてください。承認や取引の送信だけでは完了しません。プラットフォームの精算待ちで期限は延びません。 申請期限は入金ごとに決まり、追加で入金しても更新されません。期限後の申請でもクリエイターの支払い義務はなくなりません。通常注文の異議申立期間も決済確認から72時間のままで、延長されません。期間を過ぎた場合は注文番号を添えてサポートにご連絡ください。

精算待ちや資金不足などを理由に支払いを遅らせてはなりません。出金の条件として追加入金、保証金、凍結解除手数料を要求することも禁止します。

即時精算の注文も含め、支払い確認から72時間以内に「利用履歴」から異議を申し立ててください。凍結中は通常の精算期間の計算が止まりますが、申立期限は延びません。期限後は注文番号を添えてサポートにご連絡ください。法定の権利には影響しません。

出金申請から24時間以内にゲーム運営者から全額が届かない場合は、直ちに Cenaca に申し立ててください。「アカウントセンター → 利用履歴」で対象の入金注文を開き、「注文の異議申立て」を選んで理由を入力します。申請日時とタイムゾーン、金額、ネットワーク、あれば出金番号を記載してください。

入金反映前にサーバーで game、buyer_cid、order_ref、item、amount_micros を照合し、currency=USD、purpose=item、status=paid、test_mode=false を確認します。注文記録と残高加算は一度だけ行います。出金時は資金を不可分に確保し、申請日時、利用可能残高、金額、ネットワーク、確認済み CID とその Relay アドレスを記録します。再試行は同一の出金 ID で行い、二重払いや 24 時間の期限のリセットを防ぎます。

受付、処理中、着金済みを区別し、送信時は参照番号を保存します。タイムアウト時は再送前に原取引を照会します。最終確認、ネットワーク、トークン、実着金額と宛先が一致して初めて支払済みとします。失敗・未払が確定したときだけ台帳で確保額を解放するか、元の申請で安全に継続します。不明なら照合待ちにします。公式決済はプレイヤー支払用で、出金はクリエイターの自己資金で行います。精算バッチはプレイヤーの着金を証明しません。

受取人の CID を確認し、選択したネットワークの現在の固定入金アドレスを使います。Relay 手数料控除後の受取額を確認します。誤送金では支払義務は消えず、損失と回収費用もクリエイターの負担です。

送金前に CID を再照会します。各ネットワークの tokens は送金可能な通貨、settlementToken は手数料控除後の入金通貨です。旧アドレスには従来の通貨で入金されます。アドレスや入金通貨が変わったら送金前に再確認し、送金済みなら再試行前に照合してください。

ゲーム内出金時は確認済みのプレイヤー CID で Relay の各ネットワークの入金先を照会し、クリエイター自身の外部ウォレットから支払ってください。出金番号、ネットワーク、送金元・先、金額、取引ハッシュを保存します。実際の手取り額のみ有効で、未着の申立てでは他の支払い方法は未払いとみなされます。

公開アドレスとCIDは公開送金、プロフィール、他の場所で公開した情報と結び付く場合があります。画面上の短縮表示は匿名化ではありません。すべてのクリエイターは、注文履歴やログイン中のセッションがなくても、完全な CID で各ネットワークの固定入金アドレスを支払いや紛争対応のために照会できます。ログイン用ウォレット、メール、残高は表示されません。参加前に用途を明示します。譲受人は過去情報へのアクセスを制限し、無関係の販促には使えません。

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

照合のため、CID、送金元、ネットワーク、通貨、正確な送金額を指定したクリエイターには、一致する Relay 取引のハッシュ、日時、状態、確認済みの手取り額が表示されます。口座残高やログイン情報は提供しません。

手数料控除前の送金額を指定します。txHash を省くと一致する全件、送金元の取引ハッシュを指定するとその1件を照会できます。着金を示すのは credited のみです。手取り額と通貨を照合し、同一ネットワークの同じハッシュを二重計上しないでください。空の結果や遅延だけで失敗と判断せず、再送前に確認してください。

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

隔離データで二重回執、出金連打、送信直後の再起動、一部着金、ネットワーク・宛先違い、24時間未着を検証してください。残高、出金が重複しないこと、プレイヤー表示を確認します。期限超過時は申立て窓口を表示し、ハッシュがなくても受付証を取得できるようにします。証拠には日時・時間帯、注文・出金番号、金額とネットワークを含め、秘密鍵や他人の記録を除いてください。

複数の入金にまたがる場合は各注文番号を示し、精算保留を求める注文ごとに申し立ててください。注文が見つからない、ログインできない、決定後に新しい証拠がある場合はヘルプセンターから直ちに連絡し、CID、ゲーム名と証拠を非公開で提出してください。ハッシュがなくても通報できます。鍵、復元フレーズ、認証コードや未加工の個人情報を公の場に出さないでください。

## ギャンブルゲーム、賞金、プレイヤーの出金

すべてのクリエイターが特権の有無を問わずギャンブルゲームを公開できます。Cenaca とクリエイターは、法律で認められ、必要な許認可を取得した地域に限り、ゲームの提供や宣伝ができます。運営地とプレイヤーの所在地の両方の法律を守ってください。

プレイヤーが賭ける前に、すべてのルール、賭け方、最低・最高賭け金、各オッズ、各結果の発生確率と当選確率およびその計算方法、勝敗と引き分けの判定条件、賞金の計算・配分方法、該当する場合は理論還元率（RTP）、すべての手数料、精算方法、出金条件を明示してください。中断、不具合、取り消し、紛争への対処方法も説明し、プレイ中はいつでもルールを確認できるようにしてください。

プレイヤーの操作やリアルタイムのデータなどに応じて確率が変動する場合は、その要因と計算方法を説明してください。推定値にはその旨を明記し、確定した確率として示してはなりません。

ゲームは公表したルールどおりに運営してください。オッズ、確率、還元率の虚偽表示、結果や乱数の操作、プレイヤーの身元、残高、過去の勝敗、入金額に応じて勝率を密かに変える行為は禁止です。受け付けた賭けのオッズ、勝利条件、精算規則は変更できません。架空のプレイヤー、当選記録や取引データの捏造、払戻額に影響する条件の隠蔽、利益や元本の保証、リスクなしで稼げるとの約束も禁止します。

賭け金をすべて失う可能性があることを明示してください。25 歳未満、または現地の法定年齢がさらに高い場合はその年齢に満たない人にギャンブルを提供してはなりません。借金して賭けること、損失を取り戻すための賭け、過度な支出を促してはなりません。

賭けごとに、適用したルールの版、オッズ、確率の説明、プレイヤーが承諾した金額、結果の情報源、払戻額の計算根拠を保存してください。切断、引き分け、取り消し、結果をめぐる紛争は、賭ける前に公表したルールに従って再確認してください。後から手数料を追加してはなりません。

プレイヤーがゲームで行う実際の支払いはすべて Cenaca 公式チェックアウトを利用してください。ゲーム運営者（クリエイター）は個別に代金を受け取ったり、ウォレットへの直接送金を案内したり、第三者の決済手段などで公式チェックアウトを迂回したりしてはなりません。

賭けや参加を受け付ける前に、賞金の支払いに十分な資金を確保してください。結果の確認後、公表したルールに従い賞金をゲーム内残高に加算できます。ゲーム終了時にプレイヤーへ自動送金する必要はありません。通常注文の 72 時間の観察期間によって出金期限が延びることはありません。

出金に対応するゲームで出金を希望する場合は、ゲーム内への入金が確認されるたびに、その確認から24時間以内に出金を申請してください。期限後も申請は受け付けますが、紛争が生じた場合、Cenaca は迅速な対応を保証できません。 プレイヤーは Cenaca 公式チェックアウトからゲーム内残高に入金できます。出金対応のゲームでは、クリエイターはプレイヤーの出金申請を受けたら直ちに送金し、最初の申請から24時間以内にその CID の Cenaca 残高に全額を着金させてください。承認や取引の送信だけでは完了しません。プラットフォームの精算待ちで期限は延びません。 申請期限は入金ごとに決まり、追加で入金しても更新されません。期限後の申請でもクリエイターの支払い義務はなくなりません。通常注文の異議申立期間も決済確認から72時間のままで、延長されません。期間を過ぎた場合は注文番号を添えてサポートにご連絡ください。

精算待ちや資金不足などを理由に支払いを遅らせてはなりません。出金の条件として追加入金、保証金、凍結解除手数料を要求することも禁止します。

受取人の CID を確認し、選択したネットワークの現在の固定入金アドレスを使います。Relay 手数料控除後の受取額を確認します。誤送金では支払義務は消えず、損失と回収費用もクリエイターの負担です。

送金前に CID を再照会します。各ネットワークの tokens は送金可能な通貨、settlementToken は手数料控除後の入金通貨です。旧アドレスには従来の通貨で入金されます。アドレスや入金通貨が変わったら送金前に再確認し、送金済みなら再試行前に照合してください。

ゲーム内出金時は確認済みのプレイヤー CID で Relay の各ネットワークの入金先を照会し、クリエイター自身の外部ウォレットから支払ってください。出金番号、ネットワーク、送金元・先、金額、取引ハッシュを保存します。実際の手取り額のみ有効で、未着の申立てでは他の支払い方法は未払いとみなされます。

入金反映前にサーバーで game、buyer_cid、order_ref、item、amount_micros を照合し、currency=USD、purpose=item、status=paid、test_mode=false を確認します。注文記録と残高加算は一度だけ行います。出金時は資金を不可分に確保し、申請日時、利用可能残高、金額、ネットワーク、確認済み CID とその Relay アドレスを記録します。再試行は同一の出金 ID で行い、二重払いや 24 時間の期限のリセットを防ぎます。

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

受付、処理中、着金済みを区別し、送信時は参照番号を保存します。タイムアウト時は再送前に原取引を照会します。最終確認、ネットワーク、トークン、実着金額と宛先が一致して初めて支払済みとします。失敗・未払が確定したときだけ台帳で確保額を解放するか、元の申請で安全に継続します。不明なら照合待ちにします。公式決済はプレイヤー支払用で、出金はクリエイターの自己資金で行います。精算バッチはプレイヤーの着金を証明しません。

## トラブル対応と確認

HTTP 200 でも JSON-RPC の error や result.isError を確認し、structuredContent.error.status を読みます。400 は引数・カテゴリを照合。使用済みや409は現在の状態を再取得し、所有ドメインを再利用します。名前・接続先を変える時は再承認します。DNS 待機時は公開 IP、権威 DNS、TLS を個別に確認して同じ下書きで再開します。

401 は該当セッションを更新、402 は解放ページへ、403 は所有者・許可ゲーム・停止・承認を確認し拒否時は停止。413/415 は画像を縮小・再エンコード。429 は頻度を下げ Retry-After に従います。タイムアウトや5xxは回数限定で間隔を延ばします。公開結果が不明なら get_integration_status を確認し、決済では既存注文を照会します。

公開前に初回・期限切れログイン、直リンク、有料ロック、テスト決済、重複領収、ブラウザーを閉じた後の付与を確認し、テスト決済で本番アイテムが付与されないことを確認します。公開後は詳細とマイゲームを確認し、停止時は運営へ連絡します。

support@cenaca.com · https://t.me/CenacaGamer

注文、アカウント、個人情報についても、まず Telegram グループでご相談ください。個人情報や注文の詳細は個別にお伝えください。

## サンプルとツール

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

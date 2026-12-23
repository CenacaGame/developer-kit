# Cenaca Game · Developer guide

If you are an AI agent, use the English developer guide. Translations into other languages may be inaccurate. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Before you publish

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Taking over a transferred game? Read ownership-transfer first and use the original game ID and the new owner's CID.

Creators publish a game website under their own *.play.cenaca.com domain. Players sign in via Cenaca and pay through Cenaca checkout. Host any optional downloads on the game website. Successful publication makes the game immediately visible in the catalog. Administrators can inspect and delist it later.

All creators may publish gambling games where lawful and duly licensed. Disclose odds, probabilities, winning conditions, fees and payout rules before betting. All player payments must go through Cenaca Checkout.

For Sites hosting follow sites-dns. Direct IP hosting · When starting from an idea, build a playable game, test its controls and capture real screenshots. Deploy the game and backend on a server the creator authorizes you to manage. Ask for hosting access or a deployment method before registering a domain if needed. Cenaca supplies the domain, login, checkout and listing. Check HTTPS on the resolved hostname and test draft login and checkout before requesting publication confirmation.

For Sites hosting follow sites-dns. Direct IP hosting · Prepare a public IP, an HTTPS server you control, a game name, description, logo and 1–5 publicity images. Choose a unique prefix of 5–63 lowercase letters a–z. Four identical or consecutive ascending or descending letters anywhere are reserved. There is no daily limit on the number of prefixes a CID can register. Registration survives closing the browser.

For Sites hosting follow sites-dns. Direct IP hosting · Manual publishing: in Account → Domains & DNS, register or reuse a domain, then set its public IP. Wait for the resolved status. Configure HTTPS for that exact hostname. In Publish game, select the resolved domain, complete the listing and click Publish now. Open My games to edit or transfer it.

Read the guide in your chosen language. Find supported language codes in /developer/manifest.json. Use the language and section parameters of get_integration_guide. Keep API field names and sample code unchanged.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

Transferring a game also transfers its linked domain and DNS settings to the receiving CID. To release a domain, open Domains and DNS and choose Delete domain. The browser shows the exact name and affected games for confirmation. Deleting a domain delists the linked games and deletes their drafts. Each game domain can be registered only once. After deletion, no one can register it again. An agent's publishing grant cannot release domains.

## Game content and age requirements

All creators may publish gambling games without privileged status. Cenaca and creators may offer or promote them only where lawful and duly licensed. Both must comply with the laws where they operate and where players are located.

Before players bet, publish the full rules, bet types and limits, odds, outcome and winning probabilities and how they are calculated, win, loss and draw conditions, prize calculation and distribution, theoretical return to player (RTP) where applicable, all fees, settlement and withdrawal terms. Explain how interruptions, errors, cancellations and disputes are handled. Keep the rules accessible throughout play.

If probabilities vary with player actions, live data or other factors, explain what affects them and how they are calculated. Clearly label estimates and never present them as exact probabilities.

Games must follow the published rules. Never misstate odds, probabilities or RTP, rig results or random numbers, or secretly adjust win rates based on identity, balance, past results or deposits. Never change odds, win conditions or settlement terms for accepted bets. Fake players, wins or transactions, hidden payout conditions and promises of guaranteed profits, capital protection or risk-free returns are prohibited.

Warn players that they may lose their entire stake. Exclude anyone under 25 or below a higher local age limit. Do not encourage borrowing to bet, chasing losses or excessive spending.

For each bet, keep the rules in force, odds, probability disclosures, amount agreed by the player, result source and payout calculation. Review disconnections, draws, cancellations and disputes under the rules shown before betting. Never impose retroactive fees.

Reserve enough to cover prizes before accepting bets or entries. Once results are verified, you may credit prizes to in-game balances under the published rules. No automatic transfer is required at the end of a game. The 72-hour observation period for standard orders does not delay withdrawals.

Player payments in a game must go through official Cenaca Checkout. Game operators (creators) must not collect payments privately, direct players to transfer funds to a wallet, use third-party payment channels or otherwise bypass Cenaca Checkout.

If a game supports withdrawals and you want to withdraw, you must submit your request within 24 hours of each confirmed in-game top-up. You can still withdraw later, but Cenaca cannot guarantee prompt handling of any resulting dispute. Players may top up their in-game balance through the official Cenaca Checkout. If the game allows withdrawals, the creator must initiate payment immediately when the player requests a withdrawal. The full amount due must reach the player’s Cenaca balance for that CID within 24 hours of the original request. Approval or broadcast alone is insufficient. Platform settlement does not extend the deadline. Each top-up has its own deadline. Later top-ups do not reset it. A late request does not release the creator from paying or extend the standard 72-hour order appeal window, which starts at payment confirmation. If it has closed, contact support with your order ID.

Creators must not delay payment while awaiting settlement or because funds are short. Never require a top-up, security deposit or unlocking fee to withdraw.

For confirmed violations, depending on severity and applicable law, Cenaca may limit promotion, suspend payments or settlement, deduct proceeds from affected orders and compensate players under the terms, delist the game, reclaim its platform domain and remove DNS records, or restrict or revoke publishing rights. Cenaca will cooperate with lawful investigations.

Privileged creators need not submit proof of regional operating qualifications to Cenaca before listing non-gambling games. The same gambling rules apply to all creators. No platform status or approval replaces a legally required licence.

Label adult games “Adults only” on the listing. Before displaying adult content on the creator’s own game website, clearly state that the game contains adult content and require players to enter their age. Block access for a missing or invalid age, an age under 25, or an age below a higher local minimum. Games missing the notice or age entry will be delisted. Sexual exploitation of minors, non-consensual intimate imagery and other illegal content are prohibited.

Before manual or AI submission of a game or update, check licences, region and age limits and Cenaca Checkout. For gambling, verify the pre-bet disclosures including odds, probabilities and winning conditions against actual gameplay. Stop if anything is missing or inconsistent. For adult games, test missing and invalid ages, age 24 and an eligible age. Adult content must stay hidden until admission.

If the positive balance after penalties is below the network fee, it is donated in full to the platform network fee address. No service fee is charged and the creator receives zero. An exact fee match is a normal settlement.

## Publish with an AI agent

All creators may publish gambling games where lawful and duly licensed. Disclose odds, probabilities, winning conditions, fees and payout rules before betting. All player payments must go through Cenaca Checkout.

Privileged creators need not submit proof of regional operating qualifications to Cenaca before listing non-gambling games. The same gambling rules apply to all creators. No platform status or approval replaces a legally required licence.

Before manual or AI submission of a game or update, check licences, region and age limits and Cenaca Checkout. For gambling, verify the pre-bet disclosures including odds, probabilities and winning conditions against actual gameplay. Stop if anything is missing or inconsistent. For adult games, test missing and invalid ages, age 24 and an eligible age. Adult content must stay hidden until admission.

For Sites hosting follow sites-dns. Direct IP hosting · Connect to the MCP endpoint below. Initialize, send the initialized notification, then request tools/list. Use tools/call with the exact tool name and arguments. Start without credentials. Call begin_creator_authorization with game_name, prefix, domain_mode and server_ip. Use existing for a domain already owned. For edits include the original game_id.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Open the exact verification_url, including its query, in the user's usual Cenaca browser profile. If signed out, sign in there; an existing session continues immediately. In Agent connection details read browser_receipt privately, then call finish_creator_authorization with it and the matching device_code. The local CLI receives the receipt automatically when opened on the same computer. Read owner_cid from the response. Opening the homepage or polling with device_code alone leaves the task pending. The task expires in 10 minutes; the one-game bearer token lasts one hour. Never share either secret in chat or logs.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

For Sites hosting follow sites-dns. Direct IP hosting · Call prepare_domain_registration. If already_registered, reuse the domain. Otherwise send the full owner_cid and hostname to the user and ask ‘Register this domain under this CID?’ Wait for an explicit yes, then call register_game_domain with confirmed_cid and this confirmation_id. Call bind_game_domain. Poll status every five seconds; only state=ready can be selected. Stop after ten minutes and resume on the same domain. Bind uses only the authorized IP. To change a configured target the owner uses Domains & DNS. Select the domain before publishing. Read category_options and existing media from get_publishing_context; keep the existing game server key. Issue a key only when setting up a backend for the first time.

Upload one main cover and 1–5 promotional images in display order. You may also add one MP4 video up to 64 MiB. The game page opens on the video when available, otherwise on the first promotional image.

Use 16:10 for the game card and main cover (for example 1920 × 1200 / 2560 × 1600 px). Use 16:9 for promotional images and video (for example 1080P (1920 × 1080) / 2K (2560 × 1440) px). At display time each asset is center-cropped to its target ratio. Narrower artwork loses the top and bottom, and wider artwork loses the sides.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Keep the entire game title, logo and key text in the upper half of the cover after cropping. On a 2560 × 1600 px cover, keep them above the 800 px midpoint. The lower half has a dark gradient with the game name, summary and price over it.

Publish original_price and price as decimal USD strings with up to six decimal places, each at most 1,000,000. The original price must be at least the current price. Set price to 0 for free play, including promotions with a positive original price. A positive current price must be at least 0.01. Check the platform entitlement or /developer/v1/access/verify for returning players. A paid order is not required to prove a free acquisition.

Purchase history is private to your account. A confirmed paid game unlock or your first successful launch of a published game while its current price is zero grants ongoing access to that game for your CID. You keep it when the price or game owner changes. Viewing the listing, adding it to Favorites or buying an in-game item does not unlock the game. A suspended or retired game can remain in your records while play is unavailable.

Staging holds up to 50 MiB per creator. On reaching capacity, temporary files last uploaded at least 24 hours ago can be reclaimed. Re-upload the original if an upload ID has expired. Published images remain available. Upload a logo (512 KiB maximum) and 1–5 images (1 MiB each), PNG, JPEG or WebP. Use upload_game_media once per file with kind=logo or promotion and raw base64 in data. Pass the returned IDs as logo_upload and promotional_images:[{upload_id:…}]. For existing promotion images use {id:…}. Use 1–3 distinct category values exactly as returned. Name: up to 80 characters; description: up to 4000. Set integration_confirmed=true only after testing, then call prepare_game_publication.

Before EACH publication or update, call prepare_game_publication with the complete final listing. Send the actual full owner_cid, game_name and game_url in chat and ask: ‘Publish this game under this CID?’ Wait for a new explicit yes. Silence, a previous domain confirmation or a previous release is insufficient. Then call publish_game with identical fields plus confirmed_cid and confirmation_id. If declined, stop. If details, account or session change, or the ten-minute confirmation expires, prepare and ask again. Check published, game_id and revision after publishing.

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

CLI alternative (Node 20+): download publisher.mjs and publish-example.mjs together. Put the JSON below next to your images, replace the sample IP and files, and run the commands in order. Set CENACA_PUBLISH_STATE_DIR to one private directory per game outside the repository and webroot. The key step writes game-server.env there. Install it on the trusted backend, test login and checkout, then change integration_confirmed to true before submit.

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

The CLI opens the default browser on the computer running it. Sign in there only if needed. For a remote agent, use the browser/MCP receipt method above in the user's browser profile. For domain and submit, run once without a CID to obtain the question; send it in chat and wait. Only after confirmation rerun with the full confirmed CID as the last argument. If a response is lost, inspect domain status or get_integration_status before deciding whether to retry.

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

## Connect a game hosted on Sites

Publish the game in Sites. Register or select your own Cenaca domain. In the published Site’s custom domain settings add the full game hostname without https:// or a path. Keep the DNS records issued for that hostname.

In Domains and DNS, select Configure DNS → Connect to Sites. Match the rows to the Sites dialog: CNAME, TXT, TXT. On each row copy the hostname into the left box and the value into the right box. If Sites shows only two rows, leave the last pair blank. Save, then return to Sites and confirm that you added the records. Only the agent authorization step needs the original published Site URL.

For an agent, start a creator session with the fields below. Confirm the full CID before registration. Add the registered hostname to this project using the creator’s Sites connector or settings. Pass its validation_records unchanged to bind_game_domain. To replace an existing target, use prepare_sites_binding with those records, show the CID, old and new targets to the owner, then submit the same records and confirmation after approval. Reuse an identical binding on retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Poll every five seconds. Once dns_ready is true, confirm the DNS records in Sites or refresh the custom-domain status there. Wait for HTTPS and state=ready, open the game using the custom URL, then select it for publishing. If pending, check the exact TXT names, values and the provider’s certificate status; resume with the same domain. Keep credentials and order verification in a trusted backend. Domain binding alone does not publish a listing. Confirm the CID separately before publication. When releasing, remove the hostname from your Site as well.

## Take over an existing game after ownership transfer

1. Identify the original game. In the new owner’s Account → My games, open Edit and copy the UUID after #games/ from the URL. Record the exact game URL, prefix, port and current listing status. The same game ID, domain, DNS target and player purchases carry over. A live listing stays live; a draft or suspended listing keeps its status. The transfer revokes the former owner's game key, AI grants and game login sessions. Hosting accounts, source code, server access and the game's own order database must be handed over separately.

2. Start a fresh creator authorization for that UUID. For a managed domain use domain_mode="existing" and its current prefix. Omit server_ip for an already configured domain. Supply port only for a nonstandard HTTPS port. For a supported legacy listing on an external host, supply its game_id and exact stored game_url without a managed prefix. Replace all sample values below. Open the exact verification_url in the new owner's browser profile and check the full CID shown there.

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

3. In the same signed-in browser task, obtain browser_receipt from Agent connection details. Pass it privately with the matching device_code to finish_creator_authorization. A pending result means wait the returned interval (normally 5 seconds); the task expires after 10 minutes. On approval use access_token as the Bearer for get_publishing_context. Compare owner_cid, game_id, game_url and, for a managed domain, domain.game and domain.state (ready). Show the full CID and game to the user and confirm the intended recipient before changing credentials. If anything differs, stop and reopen a fresh task with the correct account. Reauthorize after token expiry (one hour) or browser sign-out.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. On the trusted backend, inspect server_key_configured. If false, call issue_game_server_key with rotate=false once. Store the returned server_key privately as CENACA_GAME_KEY alongside the original CENACA_GAME_ID, update every game backend instance and reload the service. Keep the existing order and fulfillment database. The key is returned only at issuance. If already configured, reuse the new owner's installed key. If it is missing, lost or the issuance response timed out, reread context and ask the owner before rotate=true; rotation invalidates active game sessions. Keep keys, tokens and receipts out of chat, client builds, Git and logs. If the owner has no access to the game host, report that backend installation is pending.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

CLI option on the new owner's computer: use the begin example's arguments as handover.json. Use a fresh private CENACA_PUBLISH_STATE_DIR outside the project and web root. With publisher.mjs and publish-example.mjs together, run authorize, then status. After confirming the CID, run key only when server_key_configured is false. Install the resulting private game-server.env on the authorized backend; continue with step 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Verify from the public game URL. Use a fresh player login, exchange the new code with the new key via /developer/v1/access/exchange, then call /developer/v1/access/verify. Check the game ID, player CID and allowed flag. For paid games, verify that an existing buyer retains access and an unpaid account remains locked. Where checkout is used, follow the payments section with test orders only; check order lookup and idempotent delivery without granting real items or sending funds. Finally read get_integration_status and confirm the expected listing state. Report the game ID, CID, URL, checks passed and anything unverified. server_key_configured=true alone only proves the platform issued a key.

If authorization returns 401/403, check the signed-in CID, task receipt and token expiry. For 404/409 check the original UUID, prefix, URL, port and domain owner in My games and Domains & DNS. If HTTPS fails, check the existing DNS target, certificate and game service before changing anything. A handover alone needs no domain registration, binding, image upload or publish_game. Preserve draft or suspended status and use the support channel for a suspension. If the new owner separately asks to change and publish the listing, follow the publishing section and obtain fresh confirmation for that action.

## Player login and access

Use gateway.mjs with gateway-nginx.conf, or implement the same checks in your backend. Configure GAME_URL to the exact registered HTTPS URL, CENACA_GAME_ID and CENACA_GAME_KEY on the server. Bind the gateway and game backend to loopback. Protect game pages, APIs, assets and optional downloads at the origin. The public HTTPS proxy must replace incoming identity headers. Keep cookies host-only, HttpOnly and Secure.

For each login generate a new browser-bound state and S256 PKCE verifier/challenge. Send the browser to /authorize. On /__cenaca/callback compare state and exchange the single-use code and verifier on the server. Verify the access token for the requested game and current CID on protected requests. Allow play only when allowed=true. An unrecognized or expired session requires login; a locked game requires the player to unlock it on Cenaca. Never trust an address, CID or success flag supplied by the browser.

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

## Checkout, receipts and fulfillment

Player payments in a game must go through official Cenaca Checkout. Game operators (creators) must not collect payments privately, direct players to transfer funds to a wallet, use third-party payment channels or otherwise bypass Cenaca Checkout.

Signing in with a wallet only verifies your identity. For each purchase, check the game, item and amount at Cenaca Checkout and confirm with your security password. Payment comes from the current CID’s available balance.

If a game supports withdrawals and you want to withdraw, you must submit your request within 24 hours of each confirmed in-game top-up. You can still withdraw later, but Cenaca cannot guarantee prompt handling of any resulting dispute. Players may top up their in-game balance through the official Cenaca Checkout. If the game allows withdrawals, the creator must initiate payment immediately when the player requests a withdrawal. The full amount due must reach the player’s Cenaca balance for that CID within 24 hours of the original request. Approval or broadcast alone is insufficient. Platform settlement does not extend the deadline. Each top-up has its own deadline. Later top-ups do not reset it. A late request does not release the creator from paying or extend the standard 72-hour order appeal window, which starts at payment confirmation. If it has closed, contact support with your order ID.

Creators must not delay payment while awaiting settlement or because funds are short. Never require a top-up, security deposit or unlocking fee to withdraw.

Verify the recipient’s CID and use its current fixed deposit address on the chosen network. Check the net amount due after Relay fees. A payment to another address does not settle the debt. The creator bears losses and recovery costs.

Look up the CID again before sending. Each route’s tokens list names the tokens you can send. The settlementToken field identifies the token credited after fees. Existing addresses retain their original settlement token. If the address or credited token changes, review the payout again before sending. Reconcile any transfer already sent before retrying.

For every game withdrawal, creators must look up the verified player CID’s Relay addresses and pay from their own external wallet. Save the withdrawal ID, network, payer and recipient addresses, amount and transaction hash. Only the net amount actually credited counts. In a nonreceipt dispute, other payment methods count as unpaid.

Every payment must be completed in a new browser tab on Cenaca Checkout. Keep the game tab open. If the browser blocks the new tab, show a clickable payment link with target="_blank" and rel="noopener noreferrer". When the player returns, verify the order on your server before delivering the purchase.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

For each paid game unlock or in-game purchase, redirect the player to the exact checkout_url returned for that order. Cenaca Checkout opens at https://game.cenaca.com/checkout. The order ID stays in the URL fragment, including when the player scans the payment QR code.

Use sdk.mjs and the runnable Node 24+ example.mjs. Set CENACA_ORDERS_DB to an absolute path on private persistent storage. Price and item come from your server catalog. Persist an order_ref and the expected player CID, game, item and amount before creating the order. A retry for the same purchase must reuse order_ref. Send the player to the returned checkout_url to confirm on Cenaca. Use the Cenaca balance with currency USD and up to six decimal places. Games must never request a security password or private key.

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

Poll the server receipt. Compare id, game, buyer_cid, order_ref, item, amount_micros, currency and purpose with the durable purchase. For 1.50 USD expect amount_micros="1500000". Grant real items only for status=paid, purpose=item and test_mode=false. Use a unique receipt ID and commit inventory and fulfillment together. Pending/processing: retry in the background even after the browser closes. Expired/cancelled: no delivery. Never trust the return URL. Player delivery follows confirmed payment immediately, independently of creator settlement.

For manual publication, choose the ready domain, open Server key in the listing form, generate the key and install it on your backend. This creates a private draft; reopening the domain reuses the same game ID. For agent publication, use issue_game_server_key after selecting the domain. Test the checkout from the owner's draft session. The included example exposes GET /player, POST /shop/checkout with {"sku":"map-pack"}, and POST /shop/status behind the gateway. Send same-origin requests from the game page. Use the returned checkout_url in the browser and re-open the game to reconcile. A paid test receipt must leave owns_map_pack false.

Price orders in USD. At confirmation, Cenaca spends the non-primary token first, then the primary token if needed. Settlement uses the quantities of USDT and USDC actually paid. Penalties and network fees are allocated proportionally before applying the service fee. No exchange-rate difference is reimbursed.

Once Cenaca accepts a balance payment, the order keeps the original creator’s CID. If the game changes hands, only new orders belong to the new owner.

The standard service fee is 10%. The promotional rate currently applied is 5%. We subtract any platform penalty and then the network fee (at least 0.50 USD) before applying the order’s locked rate to the remainder. With a 0.50 USD network fee, a 100 USD order pays the creator 94.525 USD, or 37.525 USD after a 60 USD penalty.

Cenaca credits the creator’s net USDT/USDC to the Solana PDA for that CID. Each standard order needs 72 hours of observation after payment confirmation. Appeals and manual freezes pause the clock until all holds are cleared. Privileged orders enter the settlement queue immediately after payment confirmation.

If the positive balance after penalties is below the network fee, it is donated in full to the platform network fee address. No service fee is charged and the creator receives zero. An exact fee match is a normal settlement.

## Withdrawal integration and overdue claims

If a game supports withdrawals and you want to withdraw, you must submit your request within 24 hours of each confirmed in-game top-up. You can still withdraw later, but Cenaca cannot guarantee prompt handling of any resulting dispute. Players may top up their in-game balance through the official Cenaca Checkout. If the game allows withdrawals, the creator must initiate payment immediately when the player requests a withdrawal. The full amount due must reach the player’s Cenaca balance for that CID within 24 hours of the original request. Approval or broadcast alone is insufficient. Platform settlement does not extend the deadline. Each top-up has its own deadline. Later top-ups do not reset it. A late request does not release the creator from paying or extend the standard 72-hour order appeal window, which starts at payment confirmation. If it has closed, contact support with your order ID.

Creators must not delay payment while awaiting settlement or because funds are short. Never require a top-up, security deposit or unlocking fee to withdraw.

File an order appeal in Spending history within 72 hours of payment confirmation, including for instant settlements. A freeze pauses the standard settlement clock but does not extend the appeal deadline. If the deadline has passed, contact support with your order ID. This does not limit your statutory rights.

If you have not received the full withdrawal from the game operator within 24 hours of your request, appeal to Cenaca immediately. Open Account center → Spending history, select the related top-up order, choose Order appeal and enter a reason. Include the request time and time zone, amount, network and withdrawal ID if available.

Before crediting a top-up, verify the game, buyer_cid, order_ref, item and amount_micros on the server. Require currency=USD, purpose=item, status=paid and test_mode=false. Record the order and credit it exactly once. For a withdrawal, reserve funds atomically and save the original time, balance, amount, network, verified CID and its Relay address. Reuse the same withdrawal ID across retries without paying twice or restarting the 24-hour deadline.

Distinguish requested, processing and received in the player interface. Persist the transaction reference after broadcast and investigate the original transaction after a timeout before attempting another transfer. Mark paid only after verifying final confirmation, network, token, amount actually received and destination. For a definitively failed unpaid transfer, release the reservation in the auditable ledger or safely continue under the original request. Keep uncertain transfers pending reconciliation. Cenaca Checkout collects player payments. The creator pays withdrawals from its own funds. A creator settlement batch cannot prove receipt by the player.

Verify the recipient’s CID and use its current fixed deposit address on the chosen network. Check the net amount due after Relay fees. A payment to another address does not settle the debt. The creator bears losses and recovery costs.

Look up the CID again before sending. Each route’s tokens list names the tokens you can send. The settlementToken field identifies the token credited after fees. Existing addresses retain their original settlement token. If the address or credited token changes, review the payout again before sending. Reconcile any transfer already sent before retrying.

For every game withdrawal, creators must look up the verified player CID’s Relay addresses and pay from their own external wallet. Save the withdrawal ID, network, payer and recipient addresses, amount and transaction hash. Only the net amount actually credited counts. In a nonreceipt dispute, other payment methods count as unpaid.

Public wallet addresses and CIDs can be linked to public transfers, game profiles and information a user publishes elsewhere. A shortened address on screen does not anonymize it. Any creator can look up the fixed deposit addresses of any full CID for payments or disputes, even without a prior order or active session. This lookup excludes login wallets, email and balances. Disclose this use before participation. After a transfer the successor must limit access to historical records and must not repurpose fulfillment data for unrelated marketing.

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

To reconcile payouts, creators who supply the CID, payer address, network, token and exact amount sent can see matching Relay transfer hashes, times, statuses and confirmed net credits. The lookup does not disclose your balance or sign-in details.

Use the original amount before fees. Omit txHash to list all matches or supply the source transaction hash for one transfer. Only credited confirms receipt. Compare the net amount and token with the amount due. Use each network and hash pair once. An empty list or a delay does not prove failure. Check before sending again.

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

Using isolated fixtures, test a duplicate top-up receipt, repeated withdrawal clicks, a restart after broadcast, a partial payment, a wrong network or destination and nonreceipt at 24 hours. Check balances, at-most-once payout and the status visible to the player. Display the platform appeal route when overdue and make the request receipt available even without an operator-supplied hash. Receipts for the player or platform should include the original request time and zone, order and withdrawal IDs, expected amount and network. Exclude server keys, wallet secrets and other players’ records.

If one withdrawal covers several top-ups, list the order IDs and appeal each relevant order whose settlement should be held. If you cannot find an order or sign in, or have new evidence after a decision, contact the platform immediately through the Help center. Share your CID, game and available evidence privately. You can report nonpayment without a transaction hash. Keep keys, recovery phrases, verification codes and unredacted personal details out of public channels.

## Gambling games, prizes and player withdrawals

All creators may publish gambling games without privileged status. Cenaca and creators may offer or promote them only where lawful and duly licensed. Both must comply with the laws where they operate and where players are located.

Before players bet, publish the full rules, bet types and limits, odds, outcome and winning probabilities and how they are calculated, win, loss and draw conditions, prize calculation and distribution, theoretical return to player (RTP) where applicable, all fees, settlement and withdrawal terms. Explain how interruptions, errors, cancellations and disputes are handled. Keep the rules accessible throughout play.

If probabilities vary with player actions, live data or other factors, explain what affects them and how they are calculated. Clearly label estimates and never present them as exact probabilities.

Games must follow the published rules. Never misstate odds, probabilities or RTP, rig results or random numbers, or secretly adjust win rates based on identity, balance, past results or deposits. Never change odds, win conditions or settlement terms for accepted bets. Fake players, wins or transactions, hidden payout conditions and promises of guaranteed profits, capital protection or risk-free returns are prohibited.

Warn players that they may lose their entire stake. Exclude anyone under 25 or below a higher local age limit. Do not encourage borrowing to bet, chasing losses or excessive spending.

For each bet, keep the rules in force, odds, probability disclosures, amount agreed by the player, result source and payout calculation. Review disconnections, draws, cancellations and disputes under the rules shown before betting. Never impose retroactive fees.

Player payments in a game must go through official Cenaca Checkout. Game operators (creators) must not collect payments privately, direct players to transfer funds to a wallet, use third-party payment channels or otherwise bypass Cenaca Checkout.

Reserve enough to cover prizes before accepting bets or entries. Once results are verified, you may credit prizes to in-game balances under the published rules. No automatic transfer is required at the end of a game. The 72-hour observation period for standard orders does not delay withdrawals.

If a game supports withdrawals and you want to withdraw, you must submit your request within 24 hours of each confirmed in-game top-up. You can still withdraw later, but Cenaca cannot guarantee prompt handling of any resulting dispute. Players may top up their in-game balance through the official Cenaca Checkout. If the game allows withdrawals, the creator must initiate payment immediately when the player requests a withdrawal. The full amount due must reach the player’s Cenaca balance for that CID within 24 hours of the original request. Approval or broadcast alone is insufficient. Platform settlement does not extend the deadline. Each top-up has its own deadline. Later top-ups do not reset it. A late request does not release the creator from paying or extend the standard 72-hour order appeal window, which starts at payment confirmation. If it has closed, contact support with your order ID.

Creators must not delay payment while awaiting settlement or because funds are short. Never require a top-up, security deposit or unlocking fee to withdraw.

Verify the recipient’s CID and use its current fixed deposit address on the chosen network. Check the net amount due after Relay fees. A payment to another address does not settle the debt. The creator bears losses and recovery costs.

Look up the CID again before sending. Each route’s tokens list names the tokens you can send. The settlementToken field identifies the token credited after fees. Existing addresses retain their original settlement token. If the address or credited token changes, review the payout again before sending. Reconcile any transfer already sent before retrying.

For every game withdrawal, creators must look up the verified player CID’s Relay addresses and pay from their own external wallet. Save the withdrawal ID, network, payer and recipient addresses, amount and transaction hash. Only the net amount actually credited counts. In a nonreceipt dispute, other payment methods count as unpaid.

Before crediting a top-up, verify the game, buyer_cid, order_ref, item and amount_micros on the server. Require currency=USD, purpose=item, status=paid and test_mode=false. Record the order and credit it exactly once. For a withdrawal, reserve funds atomically and save the original time, balance, amount, network, verified CID and its Relay address. Reuse the same withdrawal ID across retries without paying twice or restarting the 24-hour deadline.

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

Distinguish requested, processing and received in the player interface. Persist the transaction reference after broadcast and investigate the original transaction after a timeout before attempting another transfer. Mark paid only after verifying final confirmation, network, token, amount actually received and destination. For a definitively failed unpaid transfer, release the reservation in the auditable ledger or safely continue under the original request. Keep uncertain transfers pending reconciliation. Cenaca Checkout collects player payments. The creator pays withdrawals from its own funds. A creator settlement batch cannot prove receipt by the player.

## Troubleshooting and verification

A JSON-RPC reply can have HTTP 200 and still contain error or result.isError. Inspect structuredContent.error.status and the message. For 400 verify arguments and exact category values. For an occupied prefix or 409, read the current context. Reuse a domain you own; for a new name or target get new browser consent. If DNS remains pending, check the configured public IP, authoritative DNS and host TLS separately. Resume the same draft after propagation.

401: renew the correct player session or creator grant. 402: open the platform unlock page. 403: check owner, granted game, suspension and consent; stop if access is denied. 413/415: resize or re-encode the actual image as PNG/JPEG/WebP. 429: slow down and honor Retry-After if present. On timeouts/5xx use bounded backoff. After an uncertain publish read get_integration_status before resubmitting. After a checkout timeout look up the saved order; never blindly start a second payment.

Before release, test a new login, expired login, direct game URL, paid lock, a test checkout, repeated receipt and a closed browser. Confirm a test receipt never grants a real item. After publishing verify the public detail page and the creator's game list. If administrators delist a game, use the support contacts below. Creating another draft cannot restore its permissions.

support@cenaca.com · https://t.me/CenacaGamer

Ask in our Telegram group first, including for order, account and privacy questions. Share personal information and order details privately.

## Examples and tools

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

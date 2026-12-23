# Cenaca Game · 개발자 문서

AI 에이전트는 영어 개발자 문서를 사용하세요. 다른 언어의 번역에는 오류가 있을 수 있습니다. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## 게시 준비

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

이전된 게임을 인수한다면 ownership-transfer 절에서 기존 게임 ID와 새 소유자의 CID로 시작하세요.

게임은 창작자의 *.play.cenaca.com에서 운영하며 Cenaca 로그인과 결제를 연동합니다. 다운로드는 게임 사이트에서 제공합니다. 게시가 성공하면 목록에 즉시 표시되며 운영자가 사후 점검하거나 내릴 수 있습니다.

모든 창작자는 법으로 허용되고 필요한 인허가를 취득한 지역에서 도박 게임을 게시할 수 있습니다. 베팅 전에 배당률, 확률, 승리 조건, 수수료와 지급 규칙을 공개하세요. 모든 플레이어 결제는 Cenaca 공식 결제창을 거쳐야 합니다.

Sites 호스팅은 sites-dns를 참고하세요. 직접 IP 연결 · 아이디어로 시작한다면 플레이 가능한 게임을 만들고 조작을 테스트한 뒤 실제 화면을 캡처하세요. 제작자가 관리를 허용한 서버에 게임과 백엔드를 배포하세요. 권한이 없다면 도메인 등록 전에 호스팅 방법을 물어보세요. Cenaca는 도메인, 로그인, 결제와 게임 목록을 제공합니다. DNS가 준비되면 해당 호스트의 HTTPS를 확인하고 초안에서 로그인과 테스트 결제를 검증한 뒤 게시 확인을 요청하세요.

Sites 호스팅은 sites-dns를 참고하세요. 직접 IP 연결 · 공인 IP, HTTPS 서버, 게임 이름과 소개, 로고, 홍보 이미지 1~5장을 준비하세요. 접두사는 중복 없는 영문 소문자 5~63자입니다. 같은 글자 또는 알파벳 정순·역순 네 글자 연속은 예약됩니다. CID별 일일 등록 개수에는 제한이 없습니다. 브라우저를 닫아도 등록은 유지됩니다.

Sites 호스팅은 sites-dns를 참고하세요. 직접 IP 연결 · 수동 게시 시 계정 센터의 도메인 및 DNS에서 도메인을 등록하거나 기존 도메인을 골라 공인 IP를 연결합니다. 확인 완료 후 해당 호스트에 HTTPS를 설정하세요. 게임 게시에서 도메인을 선택하고 정보를 입력한 다음 즉시 게시를 누릅니다. 내 게임에서 수정하거나 양도할 수 있습니다.

원하는 언어로 문서를 읽으세요. 지원 언어 코드는 /developer/manifest.json에서 확인하고 get_integration_guide에 language와 section을 전달하세요. API 필드 이름과 예제 코드는 그대로 사용하세요.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

게임을 양도하면 연결된 도메인과 DNS 설정도 새 CID로 이전됩니다. 도메인 및 DNS에서 삭제를 선택하고 전체 이름과 대상 게임을 확인하세요. 도메인을 삭제하면 연결된 게임의 게시가 중단되고 초안도 삭제됩니다. 게임 도메인은 한 번만 등록할 수 있습니다. 삭제 후에는 누구도 다시 등록할 수 없습니다. AI 게시 권한으로는 도메인을 반환할 수 없습니다.

## 게임 콘텐츠 및 연령 요건

모든 창작자는 특권 자격 없이도 도박 게임을 게시할 수 있습니다. Cenaca와 창작자는 법으로 허용되고 필요한 인허가를 취득한 지역에서만 도박 게임을 제공하거나 홍보할 수 있습니다. 양측 모두 운영 지역과 플레이어가 있는 지역의 법률을 준수해야 합니다.

플레이어가 베팅하기 전에 전체 게임 규칙, 베팅 방식과 최소·최대 금액, 각 배당률, 각 결과의 발생 확률과 당첨 확률 및 계산법, 승리·패배·무승부 판정 조건, 상금 계산 및 배분 방식, 이론적 플레이어 환급률(RTP, 해당하는 경우), 모든 수수료, 정산 방식과 출금 조건을 명확하게 공개하세요. 중단, 오류, 취소 및 분쟁 처리 방법도 설명하고 게임 중 언제든지 규칙을 확인할 수 있도록 하세요.

플레이어의 행동이나 실시간 데이터 등에 따라 확률이 달라질 경우 변동 요인과 계산 방법을 설명해야 합니다. 추정치는 명확히 표시하고 확정된 확률처럼 제시해서는 안 됩니다.

공개된 규칙에 따라 게임을 운영해야 합니다. 배당률, 확률, 환급률을 거짓으로 표시하거나 결과와 난수를 조작하거나 플레이어의 신원, 잔액, 과거 승패, 충전 금액에 따라 몰래 승률을 바꿔서는 안 됩니다. 이미 접수한 베팅의 배당률, 승리 조건, 정산 규칙은 변경할 수 없습니다. 가짜 플레이어 동원, 당첨 기록이나 거래 데이터 조작, 지급액에 영향을 미치는 조건 은폐, 확정 수익·원금 보장·무위험 수익 약속도 금지합니다.

플레이어가 베팅 금액을 전부 잃을 수 있음을 분명히 알려야 합니다. 만 25세 미만이거나 현지 법정 연령이 더 높을 때 그 기준을 충족하지 못한 사람에게는 도박 서비스를 제공할 수 없습니다. 돈을 빌려 베팅하거나 손실을 만회하기 위해 계속 베팅하도록 부추기거나 과도한 지출을 유도해서는 안 됩니다.

베팅별로 적용된 규칙 버전, 배당률, 공개된 확률 설명, 플레이어가 동의한 금액, 결과 출처, 지급액 계산 근거를 보관하세요. 연결 끊김, 무승부, 취소 또는 결과 분쟁은 베팅 전에 공개한 규칙에 따라 재검토하세요. 사후에 수수료를 추가로 부과해서는 안 됩니다.

베팅이나 참가 신청을 받기 전에 상금을 지급할 자금을 충분히 확보하세요. 결과를 확인한 뒤 공개된 규칙에 따라 상금을 게임 내 잔액에 반영할 수 있습니다. 게임 종료 시 플레이어에게 자동으로 송금할 필요는 없습니다. 일반 주문의 72시간 관찰 기간으로 인해 출금 기한이 연장되지는 않습니다.

게임에서 플레이어가 실제로 결제할 때는 반드시 Cenaca 공식 결제창을 사용해야 합니다. 게임 운영자(창작자)는 개인적으로 대금을 받거나 지갑으로 직접 송금하도록 유도하거나 외부 결제 수단 등으로 공식 결제를 우회할 수 없습니다.

출금을 지원하는 게임에서 출금하려면 게임 내 잔액 충전 건별로 충전이 확인된 시점부터 24시간 이내에 출금을 신청해야 합니다. 기한이 지난 신청도 접수하지만, 이로 인해 분쟁이 발생하면 Cenaca는 신속한 처리를 보장할 수 없습니다. 플레이어는 Cenaca 공식 결제창에서 게임 내 잔액을 충전할 수 있습니다. 출금을 지원하는 게임의 창작자는 플레이어가 출금을 신청하면 즉시 송금하고 최초 신청 후 24시간 안에 해당 CID의 Cenaca 잔액으로 지급액 전액이 입금되도록 해야 합니다. 승인이나 거래 전송만으로는 지급이 완료되지 않습니다. 플랫폼 정산을 이유로 지급을 늦출 수 없습니다. 충전 건마다 신청 기한이 따로 있으며 추가로 충전해도 기존 기한은 바뀌지 않습니다. 신청이 늦어도 창작자의 지급 의무는 그대로이며, 결제 확인 시점부터 72시간인 일반 주문의 이의 신청 기간도 연장되지 않습니다. 기간이 지났다면 주문 번호와 함께 고객 지원팀에 문의하세요.

창작자는 정산 대기나 자금 부족 등을 이유로 지급을 미뤄서는 안 됩니다. 출금 조건으로 추가 충전, 보증금 또는 동결 해제 수수료를 요구하는 행위도 금지합니다.

위반이 확인되면 Cenaca는 위반 정도와 관련 법률에 따라 홍보 제한, 결제 접수 또는 정산 중단, 약관에 따른 해당 주문 수익 차감 및 피해 플레이어 보상, 게임 게시 중단, 플랫폼 도메인 회수 및 DNS 레코드 삭제, 게시 자격 제한 또는 취소 등의 조치를 취할 수 있습니다. 위법 행위가 의심되면 법에 따라 관계 기관의 조사에 협조합니다.

특권 창작자는 도박 게임 이외의 게임을 게시할 때 지역별 운영 자격 증명서를 Cenaca에 미리 제출할 필요가 없습니다. 도박 게임에는 모든 창작자에게 같은 규칙이 적용됩니다. 플랫폼 내 자격이나 심사 승인은 법적으로 필요한 인허가를 대신할 수 없습니다.

성인 게임은 작품 상세에 ‘성인 전용’으로 표시하세요. 제작자의 게임 웹페이지에서도 성인 콘텐츠를 보여 주기 전에 ‘이 게임에는 성인 콘텐츠가 포함되어 있습니다’라고 명시하고 실제 나이를 입력받아야 합니다. 미입력, 유효하지 않은 값, 만 25세 미만 또는 더 높은 현지 기준 미달이면 접근을 차단하세요. 표시나 연령 입력이 없으면 게임을 내립니다. 미성년자 성착취, 동의 없는 사적 이미지 및 기타 불법 콘텐츠는 금지합니다.

직접 또는 AI로 게임이나 업데이트를 제출하기 전에 지역별 인허가, 지역·연령 제한 및 Cenaca 공식 결제창을 확인하세요. 도박 게임은 베팅 전에 공개하는 배당률, 확률, 승리 조건 등을 실제 게임 동작과 하나씩 대조하세요. 누락되거나 일치하지 않는 항목이 있으면 제출을 중단하세요. 성인 게임은 나이를 입력하지 않은 경우, 잘못 입력한 경우, 만 24세인 경우와 기준을 충족한 경우를 테스트하고 확인을 통과하기 전에는 성인 콘텐츠가 로드되지 않는지 확인하세요.

위약금 차감 후 잔액이 0보다 크고 네트워크 수수료보다 적으면 전액을 네트워크 수수료 주소로 기부합니다. 서비스 수수료와 제작자 수령액은 0입니다. 금액이 같으면 정상 정산합니다.

## AI 에이전트로 게시

모든 창작자는 법으로 허용되고 필요한 인허가를 취득한 지역에서 도박 게임을 게시할 수 있습니다. 베팅 전에 배당률, 확률, 승리 조건, 수수료와 지급 규칙을 공개하세요. 모든 플레이어 결제는 Cenaca 공식 결제창을 거쳐야 합니다.

특권 창작자는 도박 게임 이외의 게임을 게시할 때 지역별 운영 자격 증명서를 Cenaca에 미리 제출할 필요가 없습니다. 도박 게임에는 모든 창작자에게 같은 규칙이 적용됩니다. 플랫폼 내 자격이나 심사 승인은 법적으로 필요한 인허가를 대신할 수 없습니다.

직접 또는 AI로 게임이나 업데이트를 제출하기 전에 지역별 인허가, 지역·연령 제한 및 Cenaca 공식 결제창을 확인하세요. 도박 게임은 베팅 전에 공개하는 배당률, 확률, 승리 조건 등을 실제 게임 동작과 하나씩 대조하세요. 누락되거나 일치하지 않는 항목이 있으면 제출을 중단하세요. 성인 게임은 나이를 입력하지 않은 경우, 잘못 입력한 경우, 만 24세인 경우와 기준을 충족한 경우를 테스트하고 확인을 통과하기 전에는 성인 콘텐츠가 로드되지 않는지 확인하세요.

Sites 호스팅은 sites-dns를 참고하세요. 직접 IP 연결 · 아래 MCP에 연결해 초기화하고 완료 알림을 보낸 뒤 tools/list로 도구를 확인합니다. tools/call에 정확한 이름과 인수를 전달하세요. 처음에는 토큰이 필요 없습니다. begin_creator_authorization에 game_name, prefix, domain_mode, server_ip를 보냅니다. 이미 소유한 도메인은 existing, 수정은 기존 game_id를 사용합니다.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

사용자의 기존 브라우저에서 쿼리를 포함한 verification_url 전체를 엽니다. 로그인되어 있으면 그대로 진행하고 아니면 그 자리에서 로그인합니다. 에이전트 연결 정보의 browser_receipt와 같은 작업의 device_code를 finish_creator_authorization에 보내 owner_cid를 받습니다. 같은 기기의 CLI는 자동 수신합니다. 홈만 열거나 device_code만 보내면 대기 상태입니다. 링크는 10분, 게임 전용 토큰은 1시간 유효합니다. 비밀 값은 대화나 로그에 남기지 마세요.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

Sites 호스팅은 sites-dns를 참고하세요. 직접 IP 연결 · prepare_domain_registration이 already_registered이면 재사용합니다. 새 도메인은 전체 owner_cid와 hostname을 대화로 보여 주고 이 CID로 등록할지 묻습니다. 명시적 동의 후 confirmed_cid와 이번 confirmation_id로 register_game_domain을 호출하고 bind_game_domain을 실행합니다. 5초 간격으로 확인해 state=ready일 때 선택합니다. 10분이 지나도 확인 중이면 같은 도메인으로 나중에 재개하세요. 승인된 IP로만 연결하며 변경은 소유자가 DNS 화면에서 진행합니다. get_publishing_context에서 분류와 기존 이미지를 조회하고 서버 키는 최초 설정 시에만 발급합니다.

대표 이미지 1장과 홍보 이미지 1~5장을 표시할 순서대로 올리세요. 최대 64 MiB의 MP4 동영상 1개를 추가할 수 있습니다. 동영상이 있으면 상세 페이지에 플레이어가 먼저 표시되며, 없으면 첫 홍보 이미지부터 표시됩니다.

게임 카드와 대표 이미지는 16:10(예: 1920 × 1200 / 2560 × 1600픽셀), 홍보 이미지와 영상은 16:9(예: 1080P (1920 × 1080) / 2K (2560 × 1440)픽셀)로 준비하세요. 표시할 때 가운데를 기준으로 자릅니다. 목표 비율보다 좁으면 위아래를, 넓으면 양옆을 자릅니다.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

게임 제목, 로고, 주요 문구는 자른 뒤의 표지 위쪽 절반 안에 모두 배치하세요. 2560 × 1600픽셀 표지에서는 글자와 로고의 아래쪽 끝이 위에서 800픽셀 지점보다 위에 오도록 하세요. 카드의 아래쪽 절반에는 어두운 그라데이션 위에 게임 이름, 소개, 가격이 표시됩니다.

original_price와 price는 소수점 이하 여섯 자리까지 USD 십진 문자열로 입력하며 각각 최대 1,000,000입니다. 정가는 현재 가격 이상이어야 합니다. 현재 가격을 0으로 설정하면 정가를 유지한 무료 행사도 가능합니다. 양수인 현재 가격은 0.01 이상입니다. 재방문자의 이용 권한은 플랫폼 권한 조회 또는 /developer/v1/access/verify 로 확인하세요. 무료 획득에는 결제 주문이 필요하지 않습니다.

구매 기록은 본인만 볼 수 있습니다. 유료 게임 결제가 확정되거나 공개 게임의 현재 가격이 0일 때 처음으로 정상 실행하면 해당 CID에 지속적인 이용 권한이 생깁니다. 가격이나 게임 소유자가 바뀌어도 권한은 유지됩니다. 상세 페이지 조회, 즐겨찾기 또는 게임 내 아이템 구매만으로는 게임이 해제되지 않습니다. 중단되거나 내려간 게임은 기록에 남아도 실행할 수 없습니다.

임시 공간은 제작자당 50 MiB입니다. 가득 차면 마지막 업로드 후 24시간이 지난 임시 파일을 정리할 수 있습니다. ID가 만료되면 원본을 다시 올리세요. 게시된 이미지는 유지됩니다. PNG/JPEG/WebP 로고 1장(512 KiB 이하), 홍보 이미지 1~5장(각 1 MiB 이하)을 보냅니다. 파일마다 upload_game_media에 kind=logo 또는 promotion, data에 순수 Base64를 전달합니다. 반환 ID를 logo_upload와 promotional_images:[{upload_id:…}]에 넣고 기존 이미지는 {id:…}로 유지합니다. 분류는 반환된 값 중 서로 다른 1~3개, 이름은 80자, 소개는 4000자까지입니다. 연동 검증 후 integration_confirmed=true로 prepare_game_publication.

게시하거나 업데이트할 때마다 최종 자료로 prepare_game_publication을 호출하고 전체 owner_cid, 게임 이름, URL을 대화로 보내 이 CID로 게시할지 묻습니다. 이번 요청에 명시적으로 동의해야만 동일한 자료에 confirmed_cid와 confirmation_id를 추가하여 publish_game을 호출합니다. 무응답이나 도메인 등록·이전 게시 동의는 인정하지 않습니다. 거절 시 중지하고 계정·세션·자료가 바뀌거나 10분이 지나면 다시 준비하고 묻습니다. 게시 후 published, game_id, revision을 확인합니다.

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

CLI(Node 20+)에서는 publisher.mjs와 publish-example.mjs를 함께 내려받고 아래 JSON을 이미지 옆에 둔 뒤 IP와 경로를 바꿉니다. CENACA_PUBLISH_STATE_DIR을 저장소·웹 루트 외부의 게임별 비공개 디렉터리로 설정합니다. 순서대로 실행하고 key가 만든 game-server.env를 서버에 배치하세요. 로그인과 결제를 확인한 후 integration_confirmed를 true로 바꾸고 submit을 실행합니다.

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

CLI는 실행 기기의 기본 브라우저를 엽니다. 원격 에이전트는 사용자 브라우저와 위 MCP 영수증 방식을 사용합니다. domain과 submit은 CID 없이 한 번 실행하고 채팅에서 물은 뒤 기다립니다. 확인 후에만 전체 CID를 마지막 인수로 다시 실행합니다. 응답이 끊기면 먼저 상태를 확인하세요.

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

## Sites 게임에 도메인 연결

Sites에서 게임을 게시하세요. Cenaca에서 본인 도메인을 등록하거나 선택한 뒤 Sites의 사용자 지정 도메인에 전체 호스트명을 입력하세요. https://와 경로는 제외하고 발급된 DNS 레코드를 보관하세요.

도메인 및 DNS에서 설정 → Sites 연결을 선택하세요. Sites 창의 CNAME, TXT, TXT 순서대로 왼쪽 칸에 호스트 이름을, 오른쪽에 값을 복사하세요. 두 줄만 표시되면 마지막 줄은 비워 두세요. 저장 후 Sites로 돌아가 레코드 추가를 확인하세요. 원본 URL은 AI 인증 단계에서 사용합니다.

AI는 아래 필드로 시작하고 등록 전 전체 CID를 확인합니다. Sites 커넥터나 설정에서 등록한 호스트를 같은 작품에 추가하고 validation_records를 그대로 bind_game_domain에 전달하세요. 기존 설정을 변경하려면 prepare_sites_binding으로 CID와 이전·새 대상을 보여주고 승인 후 같은 레코드와 확인값을 보내세요.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

5초마다 확인하세요. dns_ready가 참이면 Sites에서 레코드 추가를 확인하거나 상태를 새로 고칩니다. HTTPS와 state=ready를 확인한 뒤 실제 게임을 열어보고 게시할 도메인을 선택하세요. 지연 시 TXT 이름·값과 인증서를 확인하세요. 키와 주문 검증은 신뢰할 수 있는 백엔드에 두고 게시 전 CID를 별도로 확인합니다. 반환 시 Sites에서도 연결을 해제하세요.

## 소유권 이전 후 기존 게임 인수

1. 새 소유자의 계정 → 내 게임 → 편집에서 주소의 #games/ 뒤에 있는 기존 게임 UUID를 복사합니다. 전체 게임 URL, 접두사, 포트, 게시 상태를 기록합니다. 게임 ID, 도메인, DNS 대상과 플레이어 구매 권한은 유지됩니다. 게시 중·초안·중지 상태도 그대로입니다. 이전 게임 키, AI 권한, 게임 로그인 세션은 만료됩니다. 소스 코드, 호스팅 계정, 배포 권한, 게임 자체 주문 DB는 별도로 인계받아야 합니다.

2. 원래 UUID로 새 제작자 인증을 시작합니다. 관리 도메인은 domain_mode="existing"과 기존 접두사를 쓰고 이미 연결된 경우 server_ip는 생략합니다. HTTPS 포트가 표준과 다를 때만 port를 지정합니다. 지원되는 기존 외부 도메인은 접두사 없이 game_id와 저장된 game_url을 정확히 입력합니다. 예시 값을 모두 바꾸고 새 소유자의 브라우저에서 정확한 verification_url을 열어 전체 CID를 확인합니다.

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

3. 같은 로그인 작업의 에이전트 연결 정보에서 browser_receipt를 받아 해당 device_code와 함께 비공개로 finish_creator_authorization에 전달합니다. pending이면 interval(보통 5초)만큼 기다립니다. 작업 유효 시간은 10분입니다. 승인 후 access_token을 Bearer로 사용해 get_publishing_context를 호출하고 owner_cid, game_id, game_url, 관리 도메인의 domain.game과 domain.state=ready를 확인합니다. 키 작업 전 전체 CID와 게임명을 사용자에게 보여 주고 확인받으세요. 불일치하면 멈추고 올바른 계정으로 다시 시작합니다. 1시간 만료 또는 로그아웃 후에는 재인증합니다.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. 신뢰하는 백엔드에서 server_key_configured를 확인합니다. false이면 issue_game_server_key를 rotate=false로 한 번 호출합니다. 반환된 server_key를 CENACA_GAME_KEY로 보관하고 원래 CENACA_GAME_ID와 함께 모든 게임 서버에 설치한 뒤 서비스를 다시 로드합니다. 주문·지급 기록 DB는 유지합니다. 평문 키는 발급 시에만 제공됩니다. 이미 설정됐다면 새 소유자가 설치한 키를 사용합니다. 키 분실 또는 발급 시간 초과 시 상태를 다시 읽고 사용자 동의를 받은 경우에만 rotate=true로 교체합니다. 기존 게임 세션은 만료됩니다. 키·토큰·영수증을 채팅, 클라이언트, Git, 로그에 남기지 마세요. 호스트 접근 권한이 없으면 설치 대기 상태를 알립니다.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

새 소유자의 PC에서 CLI를 쓸 경우 begin 예시의 arguments 객체를 handover.json에 저장합니다. 프로젝트와 웹 루트 밖의 새 비공개 폴더를 CENACA_PUBLISH_STATE_DIR로 지정합니다. publisher.mjs와 publish-example.mjs를 함께 두고 authorize, status 순서로 실행해 CID를 확인합니다. server_key_configured가 false일 때만 key를 실행하고 생성된 game-server.env를 승인된 백엔드에 설치한 뒤 5단계를 확인합니다.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. 공개 게임 URL에서 플레이어로 새로 로그인합니다. 새 키로 /developer/v1/access/exchange를 호출하고 /developer/v1/access/verify로 게임 ID, 플레이어 CID와 allowed를 확인합니다. 유료 게임은 구매자 접근 허용과 미구매자 차단을 각각 확인합니다. 결제는 payments 절에 따라 테스트 주문만 사용해 조회와 중복 지급 방지를 확인합니다. 실제 아이템 지급이나 송금은 하지 않습니다. 끝으로 get_integration_status로 게시 상태를 확인하고 게임 ID, CID, URL, 검증 결과와 미검증 항목을 보고합니다. server_key_configured=true는 키 발급만 확인합니다.

401/403이면 로그인 CID, 같은 작업의 영수증과 만료 시간을 확인합니다. 404/409이면 내 게임과 도메인 관리에서 원 UUID, 접두사, URL, 포트와 소유자를 확인합니다. HTTPS 오류는 기존 DNS 대상, 인증서, 게임 서비스부터 확인합니다. 인수만 할 때 도메인 등록·연결, 이미지 업로드, publish_game은 필요 없습니다. 초안·중지 상태를 유지하고 중지 관련 문의는 지원 채널을 이용합니다. 새 소유자가 별도로 변경·게시를 요청한 경우에만 publishing 절에 따라 해당 게시에 대해 CID를 다시 확인받습니다.

## 로그인 및 플레이 권한

gateway.mjs와 gateway-nginx.conf를 사용하거나 백엔드에 같은 검사를 구현하세요. GAME_URL에 등록한 HTTPS URL을 넣고 CENACA_GAME_ID와 CENACA_GAME_KEY는 서버에 설정합니다. 게이트웨이와 백엔드는 루프백에서만 수신합니다. 페이지, API, 리소스, 다운로드 요청을 검사하고 공개 프록시가 신원 헤더를 덮어쓰게 하세요. 호스트 전용 Secure·HttpOnly 쿠키를 사용합니다.

로그인마다 브라우저에 연결된 새 state와 S256 PKCE를 만든 후 /authorize로 이동합니다. /__cenaca/callback에서 state를 확인하고 서버에서 일회용 code와 verifier를 교환합니다. 보호 요청마다 토큰·게임·현재 CID를 검증해 allowed=true인 경우에만 허용합니다. 세션 만료 시 다시 로그인하고 이용권이 없으면 Cenaca에서 해제하세요. 브라우저가 보낸 주소, CID, 성공 표시는 신뢰하지 마세요.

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

## 결제·영수증·아이템 지급

게임에서 플레이어가 실제로 결제할 때는 반드시 Cenaca 공식 결제창을 사용해야 합니다. 게임 운영자(창작자)는 개인적으로 대금을 받거나 지갑으로 직접 송금하도록 유도하거나 외부 결제 수단 등으로 공식 결제를 우회할 수 없습니다.

지갑 로그인 서명은 본인 확인에만 사용됩니다. 매번 Cenaca 공식 결제 화면에서 게임, 상품, 금액을 확인하고 보안 비밀번호로 결제하세요. 현재 CID의 사용 가능 잔액에서 차감됩니다.

출금을 지원하는 게임에서 출금하려면 게임 내 잔액 충전 건별로 충전이 확인된 시점부터 24시간 이내에 출금을 신청해야 합니다. 기한이 지난 신청도 접수하지만, 이로 인해 분쟁이 발생하면 Cenaca는 신속한 처리를 보장할 수 없습니다. 플레이어는 Cenaca 공식 결제창에서 게임 내 잔액을 충전할 수 있습니다. 출금을 지원하는 게임의 창작자는 플레이어가 출금을 신청하면 즉시 송금하고 최초 신청 후 24시간 안에 해당 CID의 Cenaca 잔액으로 지급액 전액이 입금되도록 해야 합니다. 승인이나 거래 전송만으로는 지급이 완료되지 않습니다. 플랫폼 정산을 이유로 지급을 늦출 수 없습니다. 충전 건마다 신청 기한이 따로 있으며 추가로 충전해도 기존 기한은 바뀌지 않습니다. 신청이 늦어도 창작자의 지급 의무는 그대로이며, 결제 확인 시점부터 72시간인 일반 주문의 이의 신청 기간도 연장되지 않습니다. 기간이 지났다면 주문 번호와 함께 고객 지원팀에 문의하세요.

창작자는 정산 대기나 자금 부족 등을 이유로 지급을 미뤄서는 안 됩니다. 출금 조건으로 추가 충전, 보증금 또는 동결 해제 수수료를 요구하는 행위도 금지합니다.

수취인의 CID를 확인하고 선택한 네트워크의 현재 고정 입금 주소를 사용하세요. Relay 수수료를 뺀 실수령액을 확인하세요. 오송금으로 지급 의무가 사라지지 않으며 손실과 회수 비용은 창작자가 부담합니다.

송금 전에 CID를 다시 조회하세요. 각 네트워크의 tokens는 보낼 수 있는 통화이고 settlementToken은 수수료 차감 후 입금되는 통화입니다. 기존 주소에는 원래 통화로 입금됩니다. 주소나 입금 통화가 바뀌면 재확인하세요. 이미 송금했다면 재시도 전에 대조하세요.

게임 출금 시 창작자는 확인한 플레이어 CID의 Relay 입금 주소를 조회하고 본인의 외부 지갑에서 지급해야 합니다. 출금 번호, 네트워크, 송수신 주소, 금액과 거래 해시를 보관하세요. 실제 순입금액만 인정하며 미수령 신고 시 다른 방식은 미지급 처리됩니다.

결제할 때마다 새 브라우저 탭에서 Cenaca 결제 페이지를 열고 게임 탭은 유지하세요. 차단된 경우 target="_blank" 및 rel="noopener noreferrer"가 적용된 결제 링크를 표시하세요. 복귀 시 서버에서 결제를 확인한 뒤 상품을 지급하세요.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

유료 게임 해제나 게임 내 구매마다 해당 주문에 반환된 checkout_url로 플레이어를 이동시키세요. 전용 결제 페이지는 https://game.cenaca.com/checkout 이며 주문 ID는 URL의 # 뒤에 있습니다. QR 코드도 같은 주문을 엽니다.

sdk.mjs와 Node 24+ example.mjs를 사용하고 CENACA_ORDERS_DB에 비공개 영구 저장소의 절대 경로를 지정하세요. 상품과 가격은 서버에서 정하고 주문 전 order_ref, 구매자 CID, 게임, 상품, 금액을 저장합니다. 같은 구매 재시도는 동일한 order_ref를 사용하며 플레이어가 checkout_url에서 확인합니다. Cenaca 잔액 결제는 currency에 USD를 쓰고 소수점 6자리까지 지원합니다. 게임은 보안 비밀번호나 개인 키를 요구하면 안 됩니다.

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

서버에서 영수증을 조회하고 id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose를 저장된 주문과 대조합니다. 1.50 USD는 "1500000"입니다. status=paid, purpose=item, test_mode=false일 때만 실제 상품을 지급합니다. 영수증 ID에 고유 제약을 걸고 재고와 지급 기록을 한 트랜잭션으로 저장하세요. pending/processing이면 브라우저 종료 후에도 재조회하며 expired/cancelled는 지급하지 않습니다. 복귀 URL은 결제 증빙이 아닙니다. 지급은 결제 확인 즉시 이루어지고 창작자 정산과 별개입니다.

수동 게시 시 DNS가 준비된 도메인을 선택하고 양식의 서버 키에서 키를 발급해 백엔드에 설정하세요. 비공개 초안은 같은 게임 ID로 재개됩니다. 에이전트는 도메인 선택 후 issue_game_server_key를 호출합니다. 소유자의 초안 세션에서 결제를 연습합니다. 게임 페이지에서 같은 출처의 GET /player, POST /shop/checkout({"sku":"map-pack"}), POST /shop/status를 호출하세요. checkout_url을 열고 게임으로 돌아와 조회합니다. 테스트 결제 후에도 owns_map_pack은 false여야 합니다.

주문은 USD로 표시합니다. 결제 시 기본 입금 토큰이 아닌 토큰부터 사용하고 부족분은 기본 토큰으로 결제합니다. 실제 지불된 USDT와 USDC 수량에 비례해 벌금과 네트워크 수수료를 뺀 후 서비스 수수료를 계산합니다. 환율 차이는 보전하지 않습니다.

잔액 결제가 접수되면 해당 주문의 수익은 기존 창작자의 CID에 귀속됩니다. 게임 양도 후 새 주문부터 새 소유자에게 귀속됩니다.

기본 서비스 수수료율은 10%, 현재 할인율 적용 후 요율은 5%입니다. 위약금과 네트워크 수수료(최소 0.50 USD)를 차례로 빼고 남은 금액에 주문 시 확정한 요율을 적용합니다.

창작자의 순수익은 해당 CID의 Solana PDA로 USDT/USDC로 지급되어 Cenaca 잔액에 반영됩니다. 일반 주문은 결제 확인 후 각각 72시간 동안 관찰합니다. 이의 신청 또는 수동 동결 시 시간이 멈추고 모두 해제되면 남은 시간을 계산합니다. 특권 주문은 결제 확인 즉시 정산 대기열에 들어갑니다.

위약금 차감 후 잔액이 0보다 크고 네트워크 수수료보다 적으면 전액을 네트워크 수수료 주소로 기부합니다. 서비스 수수료와 제작자 수령액은 0입니다. 금액이 같으면 정상 정산합니다.

## 출금 연동과 기한 초과 이의 처리

출금을 지원하는 게임에서 출금하려면 게임 내 잔액 충전 건별로 충전이 확인된 시점부터 24시간 이내에 출금을 신청해야 합니다. 기한이 지난 신청도 접수하지만, 이로 인해 분쟁이 발생하면 Cenaca는 신속한 처리를 보장할 수 없습니다. 플레이어는 Cenaca 공식 결제창에서 게임 내 잔액을 충전할 수 있습니다. 출금을 지원하는 게임의 창작자는 플레이어가 출금을 신청하면 즉시 송금하고 최초 신청 후 24시간 안에 해당 CID의 Cenaca 잔액으로 지급액 전액이 입금되도록 해야 합니다. 승인이나 거래 전송만으로는 지급이 완료되지 않습니다. 플랫폼 정산을 이유로 지급을 늦출 수 없습니다. 충전 건마다 신청 기한이 따로 있으며 추가로 충전해도 기존 기한은 바뀌지 않습니다. 신청이 늦어도 창작자의 지급 의무는 그대로이며, 결제 확인 시점부터 72시간인 일반 주문의 이의 신청 기간도 연장되지 않습니다. 기간이 지났다면 주문 번호와 함께 고객 지원팀에 문의하세요.

창작자는 정산 대기나 자금 부족 등을 이유로 지급을 미뤄서는 안 됩니다. 출금 조건으로 추가 충전, 보증금 또는 동결 해제 수수료를 요구하는 행위도 금지합니다.

즉시 정산 주문도 결제 확인 후 72시간 이내에 소비 내역에서 이의를 제기하세요. 동결 시 일반 정산 시간은 멈추지만 이의 제기 기한은 연장되지 않습니다. 기한이 지나면 주문 번호로 고객 지원에 문의하세요. 법적 권리에는 영향이 없습니다.

출금 신청 후 24시간 이내에 게임 운영자로부터 전액을 받지 못하면 즉시 Cenaca에 이의를 신청하세요. 계정 센터 → 소비 기록에서 관련 충전 주문을 열고 주문 이의 신청을 선택해 사유를 작성하세요. 신청 시각과 시간대, 금액, 네트워크, 출금 번호(있는 경우)를 적으세요.

충전 반영 전 서버에서 game, buyer_cid, order_ref, item, amount_micros를 대조하고 currency=USD, purpose=item, status=paid, test_mode=false를 확인하세요. 주문 기록과 잔액 반영은 한 번만 처리하세요. 출금 시 자금을 원자적으로 예약하고 최초 신청 시간, 가용 잔액, 금액, 네트워크, 검증된 CID와 해당 Relay 주소를 기록하세요. 재시도 시 동일한 출금 ID를 사용해 중복 송금과 24시간 기한 재설정을 방지하세요.

신청·처리 중·입금 완료를 구분합니다. 전송 후 참조 번호를 보존하고 시간 초과 시 원거래부터 조회하세요. 최종 확인, 네트워크, 토큰, 실제 수령액과 목적지 검증 후에만 지급 완료로 표시합니다. 미지급 실패가 확인되면 대조 가능한 원장에서 예약을 해제하거나 기존 신청으로 안전하게 계속합니다. 불확실하면 대조 대기 상태를 유지합니다. 공식 결제창은 플레이어 결제용이며 출금은 창작자 자체 자금으로 지급합니다. 창작자 정산 배치만으로 플레이어 입금은 증명되지 않습니다.

수취인의 CID를 확인하고 선택한 네트워크의 현재 고정 입금 주소를 사용하세요. Relay 수수료를 뺀 실수령액을 확인하세요. 오송금으로 지급 의무가 사라지지 않으며 손실과 회수 비용은 창작자가 부담합니다.

송금 전에 CID를 다시 조회하세요. 각 네트워크의 tokens는 보낼 수 있는 통화이고 settlementToken은 수수료 차감 후 입금되는 통화입니다. 기존 주소에는 원래 통화로 입금됩니다. 주소나 입금 통화가 바뀌면 재확인하세요. 이미 송금했다면 재시도 전에 대조하세요.

게임 출금 시 창작자는 확인한 플레이어 CID의 Relay 입금 주소를 조회하고 본인의 외부 지갑에서 지급해야 합니다. 출금 번호, 네트워크, 송수신 주소, 금액과 거래 해시를 보관하세요. 실제 순입금액만 인정하며 미수령 신고 시 다른 방식은 미지급 처리됩니다.

공개 지갑 주소와 CID는 공개 거래, 프로필이나 다른 곳의 게시물과 연결될 수 있습니다. 축약 표시는 익명화가 아닙니다. 모든 창작자는 결제와 분쟁 처리를 위해 주문이나 활성 세션 없이도 전체 CID로 각 네트워크의 고정 입금 주소를 조회할 수 있습니다. 로그인 지갑, 이메일, 잔액은 표시되지 않습니다. 참가 전에 용도를 알려야 합니다. 인수자는 과거 기록 접근을 제한하고 이행 자료를 무관한 마케팅에 사용하면 안 됩니다.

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

정산 확인을 위해 CID, 송금 주소, 네트워크, 토큰 및 정확한 송금액을 입력한 창작자는 일치하는 Relay 거래 해시, 시각, 상태 및 확인된 실수령액을 볼 수 있습니다. 잔액이나 로그인 정보는 제공하지 않습니다.

수수료 차감 전 금액을 입력하세요. txHash를 생략하면 일치하는 전체 내역을, 출발 네트워크 거래 해시를 지정하면 해당 건만 조회합니다. credited만 입금 완료를 뜻합니다. 실수령 토큰과 금액을 확인하고 같은 네트워크의 동일 해시는 한 번만 처리하세요. 빈 결과나 지연만으로 실패를 판단하지 말고 재송금 전 확인하세요.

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

격리된 데이터로 충전 영수증 중복, 출금 연타, 전송 뒤 재시작, 부분 입금, 잘못된 네트워크·주소 및 24시간 미입금을 테스트하세요. 잔액, 단 한 번의 지급, 표시 상태를 대조합니다. 기한 초과 시 이의 창구를 표시하고 해시가 없어도 신청 증빙을 제공하세요. 증빙에 원시각·시간대, 주문·출금 번호, 예상 금액·네트워크를 포함하고 비밀 키와 다른 플레이어 기록은 제외하세요.

여러 충전 건이 관련되면 주문 번호를 모두 적고 정산 보류가 필요한 주문마다 신청하세요. 주문을 찾지 못하거나 로그인할 수 없거나 종결 후 새 증거가 생기면 도움말 센터로 즉시 연락해 CID, 게임명과 증빙을 비공개로 보내세요. 거래 해시가 없어도 신고할 수 있습니다. 키, 복구 문구, 인증 코드와 가리지 않은 개인정보를 공개하지 마세요.

## 도박 게임, 상금 및 플레이어 출금

모든 창작자는 특권 자격 없이도 도박 게임을 게시할 수 있습니다. Cenaca와 창작자는 법으로 허용되고 필요한 인허가를 취득한 지역에서만 도박 게임을 제공하거나 홍보할 수 있습니다. 양측 모두 운영 지역과 플레이어가 있는 지역의 법률을 준수해야 합니다.

플레이어가 베팅하기 전에 전체 게임 규칙, 베팅 방식과 최소·최대 금액, 각 배당률, 각 결과의 발생 확률과 당첨 확률 및 계산법, 승리·패배·무승부 판정 조건, 상금 계산 및 배분 방식, 이론적 플레이어 환급률(RTP, 해당하는 경우), 모든 수수료, 정산 방식과 출금 조건을 명확하게 공개하세요. 중단, 오류, 취소 및 분쟁 처리 방법도 설명하고 게임 중 언제든지 규칙을 확인할 수 있도록 하세요.

플레이어의 행동이나 실시간 데이터 등에 따라 확률이 달라질 경우 변동 요인과 계산 방법을 설명해야 합니다. 추정치는 명확히 표시하고 확정된 확률처럼 제시해서는 안 됩니다.

공개된 규칙에 따라 게임을 운영해야 합니다. 배당률, 확률, 환급률을 거짓으로 표시하거나 결과와 난수를 조작하거나 플레이어의 신원, 잔액, 과거 승패, 충전 금액에 따라 몰래 승률을 바꿔서는 안 됩니다. 이미 접수한 베팅의 배당률, 승리 조건, 정산 규칙은 변경할 수 없습니다. 가짜 플레이어 동원, 당첨 기록이나 거래 데이터 조작, 지급액에 영향을 미치는 조건 은폐, 확정 수익·원금 보장·무위험 수익 약속도 금지합니다.

플레이어가 베팅 금액을 전부 잃을 수 있음을 분명히 알려야 합니다. 만 25세 미만이거나 현지 법정 연령이 더 높을 때 그 기준을 충족하지 못한 사람에게는 도박 서비스를 제공할 수 없습니다. 돈을 빌려 베팅하거나 손실을 만회하기 위해 계속 베팅하도록 부추기거나 과도한 지출을 유도해서는 안 됩니다.

베팅별로 적용된 규칙 버전, 배당률, 공개된 확률 설명, 플레이어가 동의한 금액, 결과 출처, 지급액 계산 근거를 보관하세요. 연결 끊김, 무승부, 취소 또는 결과 분쟁은 베팅 전에 공개한 규칙에 따라 재검토하세요. 사후에 수수료를 추가로 부과해서는 안 됩니다.

게임에서 플레이어가 실제로 결제할 때는 반드시 Cenaca 공식 결제창을 사용해야 합니다. 게임 운영자(창작자)는 개인적으로 대금을 받거나 지갑으로 직접 송금하도록 유도하거나 외부 결제 수단 등으로 공식 결제를 우회할 수 없습니다.

베팅이나 참가 신청을 받기 전에 상금을 지급할 자금을 충분히 확보하세요. 결과를 확인한 뒤 공개된 규칙에 따라 상금을 게임 내 잔액에 반영할 수 있습니다. 게임 종료 시 플레이어에게 자동으로 송금할 필요는 없습니다. 일반 주문의 72시간 관찰 기간으로 인해 출금 기한이 연장되지는 않습니다.

출금을 지원하는 게임에서 출금하려면 게임 내 잔액 충전 건별로 충전이 확인된 시점부터 24시간 이내에 출금을 신청해야 합니다. 기한이 지난 신청도 접수하지만, 이로 인해 분쟁이 발생하면 Cenaca는 신속한 처리를 보장할 수 없습니다. 플레이어는 Cenaca 공식 결제창에서 게임 내 잔액을 충전할 수 있습니다. 출금을 지원하는 게임의 창작자는 플레이어가 출금을 신청하면 즉시 송금하고 최초 신청 후 24시간 안에 해당 CID의 Cenaca 잔액으로 지급액 전액이 입금되도록 해야 합니다. 승인이나 거래 전송만으로는 지급이 완료되지 않습니다. 플랫폼 정산을 이유로 지급을 늦출 수 없습니다. 충전 건마다 신청 기한이 따로 있으며 추가로 충전해도 기존 기한은 바뀌지 않습니다. 신청이 늦어도 창작자의 지급 의무는 그대로이며, 결제 확인 시점부터 72시간인 일반 주문의 이의 신청 기간도 연장되지 않습니다. 기간이 지났다면 주문 번호와 함께 고객 지원팀에 문의하세요.

창작자는 정산 대기나 자금 부족 등을 이유로 지급을 미뤄서는 안 됩니다. 출금 조건으로 추가 충전, 보증금 또는 동결 해제 수수료를 요구하는 행위도 금지합니다.

수취인의 CID를 확인하고 선택한 네트워크의 현재 고정 입금 주소를 사용하세요. Relay 수수료를 뺀 실수령액을 확인하세요. 오송금으로 지급 의무가 사라지지 않으며 손실과 회수 비용은 창작자가 부담합니다.

송금 전에 CID를 다시 조회하세요. 각 네트워크의 tokens는 보낼 수 있는 통화이고 settlementToken은 수수료 차감 후 입금되는 통화입니다. 기존 주소에는 원래 통화로 입금됩니다. 주소나 입금 통화가 바뀌면 재확인하세요. 이미 송금했다면 재시도 전에 대조하세요.

게임 출금 시 창작자는 확인한 플레이어 CID의 Relay 입금 주소를 조회하고 본인의 외부 지갑에서 지급해야 합니다. 출금 번호, 네트워크, 송수신 주소, 금액과 거래 해시를 보관하세요. 실제 순입금액만 인정하며 미수령 신고 시 다른 방식은 미지급 처리됩니다.

충전 반영 전 서버에서 game, buyer_cid, order_ref, item, amount_micros를 대조하고 currency=USD, purpose=item, status=paid, test_mode=false를 확인하세요. 주문 기록과 잔액 반영은 한 번만 처리하세요. 출금 시 자금을 원자적으로 예약하고 최초 신청 시간, 가용 잔액, 금액, 네트워크, 검증된 CID와 해당 Relay 주소를 기록하세요. 재시도 시 동일한 출금 ID를 사용해 중복 송금과 24시간 기한 재설정을 방지하세요.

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

신청·처리 중·입금 완료를 구분합니다. 전송 후 참조 번호를 보존하고 시간 초과 시 원거래부터 조회하세요. 최종 확인, 네트워크, 토큰, 실제 수령액과 목적지 검증 후에만 지급 완료로 표시합니다. 미지급 실패가 확인되면 대조 가능한 원장에서 예약을 해제하거나 기존 신청으로 안전하게 계속합니다. 불확실하면 대조 대기 상태를 유지합니다. 공식 결제창은 플레이어 결제용이며 출금은 창작자 자체 자금으로 지급합니다. 창작자 정산 배치만으로 플레이어 입금은 증명되지 않습니다.

## 오류 복구 및 검증

HTTP 200이라도 JSON-RPC의 error 또는 result.isError와 structuredContent.error.status를 확인하세요. 400이면 인수와 분류를 확인합니다. 점유 또는 409이면 현재 상태를 조회해 소유한 도메인을 재사용하고 이름이나 대상을 바꾸려면 다시 승인받으세요. DNS 대기 중에는 공인 IP, 권한 DNS와 TLS를 각각 확인한 뒤 같은 초안으로 재개합니다.

401은 세션·권한 갱신, 402는 잠금 해제, 403은 소유자·게임 범위·중지 여부·승인을 확인하고 거부 시 중단합니다. 413/415는 크기 조정 또는 재인코딩, 429는 감속 및 Retry-After 대기입니다. 시간 초과나 5xx면 제한된 횟수로 간격을 늘려 재시도합니다. 게시 결과는 get_integration_status로, 결제 결과는 기존 주문으로 먼저 조회하세요.

공개 전 신규·만료 로그인, 직접 접속, 유료 잠금, 테스트 결제, 중복 영수증, 브라우저 종료 후 지급을 확인하세요. 테스트 결제로 실제 아이템이 지급되지 않아야 합니다. 게시 후 공개 상세와 내 게임에서 확인하고 게시 중단 시 운영팀에 문의하세요.

support@cenaca.com · https://t.me/CenacaGamer

주문, 계정, 개인정보 관련 질문도 먼저 Telegram 그룹에 문의하세요. 개인정보와 주문 상세 내역은 비공개로 전달해 주세요.

## 예제와 도구

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

# Cenaca Game · डेवलपर गाइड

यदि आप एक एआई एजेंट हैं, तो अंग्रेज़ी डेवलपर गाइड का उपयोग करें। अन्य भाषाओं के अनुवाद में गलतियाँ हो सकती हैं। [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## प्रकाशित करने से पहले

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

एक स्थानांतरित गेम पर ले जाने के लिए? पहले स्वामित्व हस्तांतरण पढ़ें और मूल गेम का उपयोग करें ID नए मालिक के लिए CID.

निर्माता अपने स्वयं के *.play.cenaca.com डोमेन के तहत एक गेम वेबसाइट प्रकाशित करते हैं। खिलाड़ियों को Cenaca के माध्यम से साइन इन करें और Cenaca चेकअप के माध्यम से भुगतान करें। खेल की वेबसाइट पर किसी भी वैकल्पिक डाउनलोड होस्ट। सफलतापूर्वक प्रकाशन से खेल तुरंत कैटलॉग में दिखाई देता है। प्रबंधक इसे बाद में जांच और हटा सकते हैं।

जहाँ कानून अनुमति देता हो और आवश्यक अनुमतियाँ प्राप्त हों, वहाँ एक ही मुकाबले में आमने-सामने खेलने वाले दो खिलाड़ी अपनी जीत पर स्वेच्छा से 100 USD प्रति खिलाड़ी लगा सकते हैं। विजेता घोषित सेवा शुल्क घटाकर दोनों का योगदान पा सकता है और हारने वाला अपने 100 USD खोता है। कई खिलाड़ी या टीमें स्थान के अनुसार वितरण तय कर सकती हैं। खिलाड़ियों के वास्तविक धन के भुगतान आधिकारिक Cenaca Checkout से ही होने चाहिए।

के लिए Sites होस्टिंग साइट्स-डीएनएस का पालन करता है। सीधे IP जब एक विचार से शुरू होता है, तो एक खेलने योग्य गेम बनाएं, इसके नियंत्रणों का परीक्षण करें और वास्तविक स्क्रीनशॉट कैप्चर करें। खेल को डिप्लो करें और एक सर्वर पर बैकेंड करें जिसे निर्माता आपको प्रबंधित करने के लिए अधिकृत करता है। यदि आवश्यक हो, तो डोमेन पंजीकरण करने से पहले होस्टिंग पहुंच या तैनाती विधि का अनुरोध करें। Cenaca डोमेन, लॉगिन, चेकअप और लिस्टिंग प्रदान करता है। हल होस्ट नाम पर HTTPS की जाँच करें और प्रकाशन पुष्टि अनुरोध करने से पहले लॉगिन और चेकआउट का परीक्षण करें।

के लिए Sites होस्टिंग साइट्स-डीएनएस का पालन करता है। सीधे IP होस्टिंग · एक जनता को तैयार करें IPएक HTTPS सर्वर जिसे आप नियंत्रित करते हैं, एक गेम का नाम, विवरण, लोगो और 1–5 विज्ञापन की तस्वीरें। एक अद्वितीय पूर्वावलोकन का चयन करें 5-63 नीचे दिए गए अक्षर a-z। चार समान या लगातार बढ़ते या गिरते पत्र कहीं भी आरक्षित हैं। प्रत्येक CID के लिए प्रतिदिन पंजीकृत किए जा सकने वाले प्रीफ़िक्स की कोई सीमा नहीं है। पंजीकरण ब्राउज़र को बंद करके जीवित रहता है।

के लिए Sites होस्टिंग साइट्स-डीएनएस का पालन करता है। सीधे IP होस्टिंग · मैनुअल प्रकाशन: in Account → Domains & DNS, एक डोमेन का पंजीकरण या पुनः उपयोग करें, फिर इसे सार्वजनिक सेट करें IP. तय स्थिति के लिए प्रतीक्षा करें। उस सटीक होस्ट नाम के लिए HTTPS सेट करें। प्रकाशित खेल में, हल डोमेन का चयन करें, सूची को पूरा करें और अब प्रकाशित करें पर क्लिक करें। इसे संपादित करने या स्थानांतरित करने के लिए मेरे गेम खोलें।

भाषा कोड /developer/manifest.json में दिए गए हैं। MCP में get_integration_guide के language और section पैरामीटर इस्तेमाल करें। API फ़ील्ड के नाम और उदाहरण का कोड मूल रूप में रखें।

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → competitive-predictions → recovery
```

गेम के साथ उसका डोमेन और DNS सेटिंग भी नए CID को मिलती हैं। डोमेन हटाने के लिए ‘डोमेन और DNS’ में ‘डोमेन हटाएँ’ चुनें। पूरा नाम और प्रभावित गेम जाँचें। डोमेन हटाने पर उससे जुड़े गेम कैटलॉग से हट जाते हैं और उनके ड्राफ़्ट मिट जाते हैं। प्रकाशन की अनुमति मिलने पर भी एजेंट डोमेन नहीं हटा सकता। हर गेम डोमेन का पंजीकरण सिर्फ़ एक बार हो सकता है। हटाने के बाद कोई भी इसे दोबारा पंजीकृत नहीं कर सकता।

## खेल सामग्री और उम्र आवश्यकताओं

विशेषाधिकार प्राप्त क्रिएटर्स से Cenaca गेम प्रकाशित करने से पहले संबंधित क्षेत्र में संचालन की पात्रता प्राप्त करने या उसका प्रमाण देने की मांग नहीं करता। यह छूट केवल Cenaca की प्रकाशन शर्तों पर लागू होती है। गेम प्रकाशित करने, उसका प्रचार करने या उसे चलाने के लिए स्थानीय कानून के तहत ज़रूरी अनुमतियाँ लेना क्रिएटर की ज़िम्मेदारी है।

जहाँ लागू कानून इसकी अनुमति देता है और संबंधित संचालकों ने आवश्यक अनुमतियाँ प्राप्त कर ली हैं, वहाँ खेल संचालक (निर्माता) मुकाबला शुरू होने से पहले ऐसे अनुबंध जारी कर सकता है जिनका निपटान उसी एक प्रतिस्पर्धी मुकाबले के परिणाम पर होता है। इनमें घटना-आधारित अनुबंध, डिलीवरी अनुबंध और विकल्प अनुबंध शामिल हैं। केवल उसी मुकाबले में वास्तव में भाग लेने वाले व्यक्ति या टीमें स्वेच्छा से इन्हें कर सकते हैं और इनका व्यापार कर सकते हैं। प्रतियोगी समझौते के अनुसार धन, टोकन या भुनाई जा सकने वाली वस्तुएँ लगा सकते हैं। वे केवल ऐसे अधिकार रख सकते हैं जिनका भुगतान स्वयं उनके या उनकी अपनी टीम के तय शर्त पूरी करने पर निर्भर हो। मुकाबला समाप्त होते ही अनुबंध की अवधि और व्यापार दोनों समाप्त हो जाते हैं। आधिकारिक परिणाम सत्यापित होने पर संचालक पहले घोषित राशि या दर के अनुसार सेवा शुल्क काटकर तय वितरण नियमों के अनुसार शेष राशि में हर पात्र प्रतियोगी का हिस्सा तय कर सकता है। भुगतान की शर्त पूरी न करने वाले अपने योगदान की हानि अनुबंध के अनुसार वहन करते हैं। कोई भी योगदान स्वीकार करने से पहले जीत की शर्तें, वितरण, शुल्क और समान स्थान, ड्रॉ, रद्द मुकाबले या अमान्य परिणाम की व्यवस्था प्रकाशित करना अनिवार्य है। मुकाबले में हेरफेर, परिणाम में जालसाजी और बाद में निपटान की शर्तें बदलना निषिद्ध है। दर्शकों का व्यापार, कई मुकाबलों पर दाँव और स्वतंत्र सट्टा बाज़ार निषिद्ध हैं। ऐसे खेल प्रकाशित नहीं किए जा सकते जिनमें संपत्ति की जीत या हानि पूरी तरह संयोग पर निर्भर हो और प्रतियोगियों की चाल, रणनीति या कौशल से उसका कोई संबंध न हो।

प्रतिभागियों को स्वीकार करने से पहले सभी पुरस्कारों की राशि सुरक्षित रखें। परिणाम सत्यापित होने पर घोषित नियमों के अनुसार पुरस्कार गेम के बैलेंस में जोड़े जा सकते हैं। मैच खत्म होने पर अपने आप पैसे भेजना ज़रूरी नहीं है। सामान्य ऑर्डर की 72 घंटे की निगरानी अवधि निकासी की समयसीमा को प्रभावित नहीं करती।

खिलाड़ी आधिकारिक Cenaca Checkout से गेम का बैलेंस बढ़ा सकते हैं। अगर गेम में निकासी की सुविधा है, तो खिलाड़ी के अनुरोध करते ही क्रिएटर को भुगतान शुरू करना होगा। मूल अनुरोध के 24 घंटे के भीतर पूरी देय राशि खिलाड़ी के CID से जुड़े Cenaca बैलेंस में पहुँचनी चाहिए। केवल मंज़ूरी देना या लेनदेन प्रसारित करना पर्याप्त नहीं है। प्लेटफ़ॉर्म के निपटान की प्रतीक्षा से समयसीमा नहीं बढ़ती।

खिलाड़ियों के वास्तविक धन के भुगतान आधिकारिक Cenaca Checkout से ही होने चाहिए। खेल संचालक (निर्माता) निजी तौर पर धन नहीं ले सकता, खिलाड़ियों से सीधे किसी वॉलेट में धन भेजने को नहीं कह सकता, किसी तीसरे पक्ष से भुगतान नहीं वसूल सकता और किसी अन्य तरीके से आधिकारिक चेकआउट को दरकिनार नहीं कर सकता।

यदि जाँच या शिकायत से इस नियम के तहत निषिद्ध लेनदेन या खेल की पुष्टि होती है, तो Cenaca खेल को तुरंत हटाता है, प्लेटफ़ॉर्म पर उसका गेम डोमेन वापस लेता है और संबंधित DNS रिकॉर्ड हटाता है।

लेबल वयस्क खेल "केवल वयस्कों" सूची में। निर्माता के स्वयं के गेम वेबसाइट पर वयस्क सामग्री को प्रदर्शित करने से पहले, स्पष्ट रूप से बताएं कि गेम में वयस्कों की सामग्री होती है और खिलाड़ियों को उनकी उम्र दर्ज करने की आवश्यकता होती है। एक गायब या अयोग्य उम्र, 25 वर्ष से कम आयु या स्थानीय न्यूनतम स्तर के नीचे की उम्र के लिए अवरुद्ध पहुंच। नोटिस या उम्र दर्ज करने से बचने वाले खेलों को हटा दिया जाएगा। कम उम्र के बच्चों का यौन शोषण, गैर-सामान्य अंतरंग छवियां और अन्य अवैध सामग्री निषिद्ध हैं।

व्यक्ति या AI खेल या अपडेट भेजने से पहले वास्तविक प्रतियोगी, अधिकार रखने और भुगतान की शर्तें, परिणाम का स्रोत, क्षेत्रीय अनुमतियाँ और भुगतान का रास्ता जाँचें। सत्यापन का स्रोत और समर्थित नेटवर्क पहले प्रकाशित करें। निषिद्ध खेल या बाहरी वसूली मिलने पर प्रस्तुत करना रोक दें। वयस्क खेल की साइट पर खाली उम्र, अमान्य उम्र, 24 वर्ष और पात्र उम्र के मामले जाँचें। प्रवेश की अनुमति से पहले वयस्क सामग्री लोड नहीं होनी चाहिए।

जुर्माने के बाद बची राशि शून्य से अधिक लेकिन नेटवर्क शुल्क से कम हो तो पूरी राशि नेटवर्क शुल्क के पते पर दान होती है। सेवा शुल्क और निर्माता का भुगतान शून्य हैं। बराबर होने पर सामान्य निपटान होता है।

## एक के साथ प्रकाशित करें AI एजेंट

विशेषाधिकार प्राप्त क्रिएटर्स से Cenaca गेम प्रकाशित करने से पहले संबंधित क्षेत्र में संचालन की पात्रता प्राप्त करने या उसका प्रमाण देने की मांग नहीं करता। यह छूट केवल Cenaca की प्रकाशन शर्तों पर लागू होती है। गेम प्रकाशित करने, उसका प्रचार करने या उसे चलाने के लिए स्थानीय कानून के तहत ज़रूरी अनुमतियाँ लेना क्रिएटर की ज़िम्मेदारी है।

के लिए Sites होस्टिंग साइट्स-डीएनएस का पालन करता है। सीधे IP होस्टिंग · Connect to the MCP नीचे अंतिम बिंदु। प्रारंभ करें, प्रारंभिक सूचना भेजें, फिर उपकरणों का अनुरोध करें/list. उपकरणों का उपयोग/call सटीक उपकरण नाम और तर्क के साथ। बिना क्रेडिट के शुरू करें। कॉल begin_creator_authorization के साथ game_nameप्रीमियम के लिए, domain_mode और server_ip. पहले से ही स्वामित्व वाले डोमेन के लिए मौजूदा का उपयोग करें। संपादन के लिए, मूल game_id शामिल है।

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

सटीक खोलें verification_url, अपने पूछताछ सहित, उपयोगकर्ता के सामान्य Cenaca ब्राउज़र प्रोफ़ाइल यदि आप बाहर निकल गए हैं, तो वहां साइन इन करें; एक मौजूदा सत्र तुरंत जारी है। एजेंट कनेक्शन विवरण में, browser_receipt को निजी रूप से पढ़ें, फिर इसके साथ finish_creator_authorization और उपयुक्त device_code को कॉल करें। स्थानीय CLI एक ही कंप्यूटर पर खोलते समय स्वचालित रूप से क्रेडिट प्राप्त करता है। Read owner_cid from the reply. जवाब में से एक को पढ़ें। केवल device_code के साथ होमपेज या सर्वेक्षण खोलने से कार्य प्रतीक्षा में रहता है। कार्य 10 मिनट में समाप्त हो जाता है; एक गेम ब्रोकर टोकन एक घंटे तक रहता है। कभी भी चैट या लॉग में कोई रहस्य साझा न करें।

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

के लिए Sites होस्टिंग साइट्स-डीएनएस का पालन करता है। सीधे IP होस्टिंग कॉल prepare_domain_registration. अगर already_registeredडोमेन का पुनः उपयोग करें अन्यथा पूर्ण पाठ भेजें owner_cid और उपयोगकर्ता के लिए होस्टनाम और पूछें 'इस डोमेन को इस CID?’ स्पष्ट हाँ के लिए प्रतीक्षा करें, फिर कॉल करें register_game_domain के साथ confirmed_cid और यह confirmation_id. कॉल करें bind_game_domain। हर पांच सेकंड में सर्वेक्षण की स्थिति; केवल state=ready का चयन किया जा सकता है। दस मिनट के बाद रुकें और एक ही डोमेन पर फिर से शुरू करें। Bind केवल अधिकृत उपयोगकर्ताओं का उपयोग करता है IP. एक कॉन्फ़िगर किए गए लक्ष्य को बदलने के लिए, मालिक डोमेन और DNS. प्रकाशन करने से पहले डोमेन का चयन करें। get_publishing_context से category_options और मौजूदा मीडिया पढ़ें; मौजूदा गेम सर्वर कुंजी को रखें। एक कुंजी केवल पहली बार बैकेंड सेट करते समय जारी करें।

एक मुख्य कवर और दिखाने के क्रम में 1–5 प्रचार चित्र अपलोड करें। आप अधिकतम 64 MiB का एक MP4 वीडियो भी जोड़ सकते हैं। वीडियो उपलब्ध होने पर गेम पेज पहले प्लेयर दिखाता है, वरना पहला प्रचार चित्र दिखता है।

गेम कार्ड और मुख्य कवर के लिए 16:10 (जैसे 1920 × 1200 / 2560 × 1600 पिक्सेल), और प्रचार चित्रों व वीडियो के लिए 16:9 (जैसे 1080P (1920 × 1080) / 2K (2560 × 1440) पिक्सेल) रखें। दिखाते समय बीच का हिस्सा सुरक्षित रहता है। लक्ष्य अनुपात से संकरी सामग्री ऊपर और नीचे से, और चौड़ी सामग्री दोनों किनारों से कटती है।

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

गेम का शीर्षक, लोगो और ज़रूरी टेक्स्ट इस तरह रखें कि क्रॉप करने के बाद वे पूरी तरह कवर के ऊपरी आधे हिस्से में रहें। 2560 × 1600 पिक्सेल के कवर पर इनका निचला किनारा ऊपर से 800 पिक्सेल की मध्य रेखा से ऊपर होना चाहिए। निचले आधे हिस्से पर गहरे रंग का ग्रेडिएंट होता है, जिस पर गेम का नाम, संक्षिप्त विवरण और कीमत दिखाई जाती है।

original_price और price को USD की दशमलव स्ट्रिंग के रूप में भेजें। प्रत्येक में अधिकतम छह दशमलव स्थान और अधिकतम मूल्य 1,000,000 है। मूल कीमत मौजूदा कीमत से कम नहीं हो सकती। मुफ़्त खेलने के लिए price को 0 रखें, भले ही प्रचार के लिए मूल कीमत धनात्मक हो। धनात्मक मौजूदा कीमत कम से कम 0.01 होनी चाहिए। लौटने वाले खिलाड़ी का अधिकार प्लेटफ़ॉर्म या /developer/v1/access/verify से जाँचें। मुफ़्त प्राप्ति के लिए भुगतान किया हुआ ऑर्डर आवश्यक नहीं है।

आपका खरीद इतिहास केवल आपको दिखाई देता है। भुगतान की पुष्टि होने पर या प्रकाशित खेल की मौजूदा कीमत शून्य रहते उसे पहली बार सफलतापूर्वक शुरू करने पर आपके CID को खेल का स्थायी अधिकार मिलता है। कीमत या मालिक बदलने पर यह अधिकार बना रहता है। केवल पेज देखना, पसंदीदा में जोड़ना या खेल के भीतर कोई वस्तु खरीदना पूरे खेल को अनलॉक नहीं करता। निलंबित या हटाया गया खेल इतिहास में रह सकता है, भले ही उसे खेलना संभव न हो।

स्टैगिंग प्रति निर्माता 50 एमबी तक रखती है। क्षमता तक पहुंचने पर, अंतिम बार कम से कम 24 घंटे पहले अपलोड किए गए अस्थायी फ़ाइलों को पुनर्प्राप्त किया जा सकता है। मूल को फिर से अपलोड करें यदि एक अपलोड ID खत्म हो चुका है। प्रकाशित चित्र अभी भी उपलब्ध हैं। एक लोगो (512 KiB अधिकतम) और 1-5 छवियों (1 MiB प्रत्येक), PNG, JPEG या WebP अपलोड करें। प्रत्येक फ़ाइल में एक बार upload_game_media का उपयोग करें, जिसमें kind=logo या promotion और raw base64 है। वापस दिए गए आईडी को logo_upload और promotional_images के रूप में भेजें:[{upload_id:...}। मौजूदा प्रमोशन छवियों के लिए {id:...} का उपयोग करें। 1 से 3 अलग-अलग श्रेणियों के मूल्य का उपयोग करें, जो ठीक उसी तरह लौटाया गया है। नाम: 80 अक्षर तक; विवरण: 4000 तक। केवल परीक्षण के बाद integration_confirmed=true सेट करें, फिर prepare_game_publication को कॉल करें।

इससे पहले EACH पोस्ट या अपडेट, कॉल prepare_game_publication पूर्ण अंतिम सूची के साथ। चैट में वास्तविक पूर्ण owner_cid, game_name और game_url भेजें और पूछें: 'इस CID के तहत इस खेल को प्रकाशित करें? चुप्पी, पहले डोमेन पुष्टि या पिछले रिलीज पर्याप्त नहीं है। फिर समान क्षेत्रों के साथ publish_game को कॉल करें plus confirmed_cid और confirmation_id। अगर कम हो जाए तो रुकें। यदि विवरण, खाता या सत्र में बदलाव होता है, या दस मिनट की पुष्टि समाप्त होती है, तो तैयारी करें और फिर से पूछें। प्रकाशित, game_id और प्रकाशन के बाद समीक्षा की जाँच करें।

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

CLI विकल्प (नोड 20+): publisher.mjs और publish-example.mjs को एक साथ डाउनलोड करें। इसे रखें JSON नीचे अपनी छवियों के बगल में, नमूना को प्रतिस्थापित करें IP फ़ाइलों का उपयोग करें, और आदेशों को चलाएं। CENACA_PUBLISH_STATE_DIR को रजिस्टर और वेबरूट के बाहर प्रति गेम एक निजी निर्देशिका में सेट करें। कुंजी चरण में Game-server.env लिखता है। इसे विश्वसनीय बैकेंड पर स्थापित करें, परीक्षण लॉगिन और चेकअप करें, फिर भेजने से पहले integration_confirmed को true में बदल दें।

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

CLI इसे चलाने वाले कंप्यूटर पर डिफ़ॉल्ट ब्राउज़र खोलता है। केवल जरूरत के तौर पर वहां पंजीकरण करें। एक रिमोट एजेंट के लिए, ब्राउज़र का उपयोग करें/MCP उपयोगकर्ता के ब्राउज़र प्रोफ़ाइल में उपरोक्त प्राप्त विधि। डोमेन और जमा के लिए, प्रश्न प्राप्त करने के लिए एक बार CID के बिना चलाएं; इसे चैट में भेजें और प्रतीक्षा करें। केवल पुष्टि के बाद, अंतिम तर्क के रूप में पूर्ण पुष्टि CID के साथ फिर से शुरू करें। यदि एक जवाब खो जाता है, तो पुनर्जीवित करने का निर्णय लेने से पहले डोमेन की स्थिति या get_integration_status की जाँच करें।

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

## एक गेम को कनेक्ट करें जो पर होस्ट किया गया है Sites

खेल को प्रकाशित करें Sites. पंजीकरण करें या अपने स्वयं के Cenaca डोमेन का चयन करें। प्रकाशित साइट के अनुकूलित डोमेन सेटिंग्स में, https:// या एक पथ के बिना पूरे गेम होस्टनाम जोड़ें। उस होस्ट नाम के लिए जारी किए गए DNS रिकॉर्ड रखें।

डोमेन और DNSचुनें Configure DNS कनेक्ट करें Sites. रिश्तों के लिए रेखाओं को मिलाएं Sites बातचीत : CNAME, TXT, TXT. प्रत्येक पंक्ति पर, बाएं बॉक्स में होस्ट नाम को कॉपी करें और सही बॉक्स में मूल्य। अगर Sites केवल दो पंक्तियों को दिखाता है, आखिरी जोड़ी खाली छोड़ दें। बचाओ, फिर लौटें Sites और पुष्टि करें कि आपने रिकॉर्ड जोड़े हैं। केवल एजेंट प्राधिकरण चरण को मूल प्रकाशित साइट URL की आवश्यकता होती है।

एक एजेंट के लिए, नीचे दिए गए क्षेत्रों के साथ एक निर्माता सत्र शुरू करें। पंजीकरण से पहले पूरी CID की पुष्टि करें। इस प्रोजेक्ट को निर्माता के नाम का उपयोग करके पंजीकृत होस्टनाम जोड़ें Sites कनेक्टर या सेटिंग्स अपने validation_records बदलने के बिना bind_game_domain पर भेजें। मौजूदा लक्ष्य को प्रतिस्थापित करने के लिए, उन रिकॉर्डों के साथ prepare_sites_binding का उपयोग करें, CID, पुराने और नए लक्ष्यों को मालिक को दिखाएं, फिर अनुमोदन के बाद एक ही रिकॉर्डिंग और पुष्टि भेजें। रिट्री पर एक समान बंधन दोहराएं।

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

हर पांच सेकंड में सर्वेक्षण करें। एक बार dns_ready यह सच है, पुष्टि करें DNS रिकॉर्ड में Sites या उसमें कस्टम-डॉमेन स्थिति को अपडेट करें। HTTPS और state=ready के लिए प्रतीक्षा करें, कस्टम URL का उपयोग करके गेम खोलें, फिर इसे प्रकाशित करने के लिए चुनें। यदि अप्रत्याशित है, तो सटीक TXT नामों, मूल्यों और प्रदाता के प्रमाणपत्र की स्थिति की जांच करें; एक ही डोमेन के साथ फिर से शुरू करें। मान्यताओं और आदेश सत्यापन को एक विश्वसनीय बैकेंड में रखें। डोमेन बंधन केवल एक सूची प्रकाशित नहीं करता है। प्रकाशन से पहले CID को अलग-अलग पुष्टि करें। रिलीज करते समय, अपने साइट से होस्ट नाम को भी हटा दें।

## स्वामित्व हस्तांतरण के बाद एक मौजूदा गेम पर लेना

1. मूल खेल की पहचान करें। नए मालिक के खाते में → मेरे गेम, Edit खोलें और URL से #games/ के बाद UUID को कॉपी करें। सटीक गेम URL, प्रीफेक्स, पोर्ट और वर्तमान सूची की स्थिति को रिकॉर्ड करें। एक ही खेल IDऔर डोमेन, DNS लक्ष्य और खिलाड़ी खरीद लेते हैं। एक लाइव लिस्टिंग लाइव रहती है; एक ड्राफ्ट या निलंबित लिस्टिंग अपनी स्थिति बनाए रखती है। स्थानांतरण पूर्व मालिक के गेम कुंजी को रद्द करता है, AI ग्रेड और गेम लॉगिन सत्र। होस्टिंग खातों, स्रोत कोड, सर्वर पहुंच और गेम के स्वयं के आदेश डेटाबेस को अलग-अलग देना चाहिए।

2. इस UUID के लिए एक ताजा निर्माता प्राधिकरण शुरू करें। एक प्रबंधित डोमेन के लिए domain_mode="existing" और इसके वर्तमान पूर्वावलोकन का उपयोग करें। पहले से ही कॉन्फ़िगर किए गए डोमेन के लिए server_ip को छोड़ दें। केवल एक गैर-मानक HTTPS पोर्ट के लिए आपूर्ति पोर्ट। एक बाहरी होस्ट पर एक समर्थित विरासत सूची के लिए, प्रबंधित पूर्वावलोकन के बिना इसके game_id और सटीक संग्रहीत game_url प्रदान करें। नीचे सभी नमूना मूल्यों को प्रतिस्थापित करें। नए मालिक के ब्राउज़र प्रोफ़ाइल में सटीक verification_url खोलें और वहां दिखाई देने वाले पूर्ण CID की जांच करें।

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

3. उसी साइन-इन ब्राउज़र कार्य में, एजेंट कनेक्शन विवरण से browser_receipt प्राप्त करें। इसे समायोज्य device_code के साथ निजी रूप से finish_creator_authorization करने के लिए भेजें। एक अप्रत्याशित परिणाम का मतलब है कि वापस दिए गए अंतराल (आमतौर पर 5 सेकंड) की प्रतीक्षा करें; कार्य 10 मिनट के बाद समाप्त हो जाता है। अनुमोदन पर access_token का उपयोग get_publishing_context के लिए Bearer के रूप में करें। तुलना करें owner_cid, game_id, game_url और, एक प्रबंधित डोमेन के लिए, domain.game और domain.state (जैसा कि तैयार है)। पूर्ण CID और गेम को उपयोगकर्ता को दिखाएं और मान्यताओं को बदलने से पहले इच्छित प्राप्तकर्ता की पुष्टि करें। यदि कुछ अलग है, तो रुकें और सही खाते के साथ एक नए कार्य को फिर से खोलें। टोकन समाप्त होने (एक घंटे) या ब्राउज़र से बाहर निकलने के बाद फिर से अधिकृत करें।

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. विश्वसनीय बैकेंड पर, server_key_configured की जाँच करें। यदि false है, तो rotate=false के साथ issue_game_server_key को एक बार कॉल करें। वापस लौट आए लोग server_key निजी रूप से CENACA_GAME_KEY मूल के बगल में CENACA_GAME_ID, प्रत्येक गेम बैकेंड इंस्टीट्यूशन को अपडेट करें और सेवा को फिर से लोड करें। मौजूदा आदेश और पूर्णता डेटाबेस बनाए रखें। कुंजी केवल जारी करने पर वापस की जाती है। यदि पहले से ही कॉन्फ़िगर किया गया है, तो नए मालिक के स्थापित कुंजी का पुनः उपयोग करें। यदि यह गायब है, खो दिया गया है या जारी प्रतिक्रिया समय से बाहर हो गई है, तो संदर्भ को फिर से पढ़ें और मालिक से पहले पूछें rotate=true; rotation invalidates active game sessions. चैट, क्लाइंट बिल्डिंग, Git और लॉग से कुंजी, टोकन और किराए रखें। यदि मालिक के पास गेम होस्ट तक पहुंच नहीं है, तो रिपोर्ट करें कि बैकेंड स्थापना प्रतीक्षित है।

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

नए मालिक के कंप्यूटर पर CLI विकल्प: प्रारंभ उदाहरण के तर्कों का उपयोग handover.json के रूप में करें। परियोजना और वेब रूट के बाहर एक ताजा निजी CENACA_PUBLISH_STATE_DIR का उपयोग करें। publisher.mjs और publish-example.mjs के साथ एक साथ, चलाएं अधिकृत करें, फिर स्थिति। CID की पुष्टि करने के बाद, केवल तब कुंजी चलाएं जब server_key_configured false है। अधिकृत बैकअंड पर परिणामस्वरूप निजी game-server.env स्थापित करें; चरण 5 के साथ जारी रखें।

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. सार्वजनिक खेल URL से जाँच करें। एक ताजा खिलाड़ी लॉगिन का उपयोग करें, नए कोड को नए कुंजी के साथ बदलें /developer/v1/access/exchangeफिर कॉल करें /developer/v1/access/verify. खेल की जांच करें IDखिलाड़ी CID ध्वज की अनुमति भुगतान गेम के लिए, यह सुनिश्चित करें कि एक मौजूदा खरीदार पहुंच बनाए रखता है और एक अपात्र खाता लॉक किया जाता है। जहां चेकअप का उपयोग किया जाता है, तो केवल परीक्षण आदेशों के साथ भुगतान अनुभाग का पालन करें; वास्तविक वस्तुओं को प्रदान करने या धन भेजने के बिना ऑर्डर की खोज और idempotent वितरण की जाँच करें। अंत में get_integration_status पढ़ें और उम्मीद की गई सूची की स्थिति की पुष्टि करें। खेल की रिपोर्ट ID, CID, URLचेक पारित किए गए हैं और कुछ भी जांच नहीं की गई है। server_key_configured=true केवल एक कुंजी जारी करने वाली प्लेटफार्म को साबित करता है।

यदि अनुमति वापस आती है 401/403हस्ताक्षर करने वाले की जांच करें CIDट्यूशन रिसेप्शन और टोकन एक्सप्रेस के लिए 404/409 मूल की जांच करें UUIDप्रीमियम के लिए, URL, पोर्ट और डोमेन मालिक में मेरे गेम और डोमेन्स & DNS. यदि HTTPS विफल हो जाता है, तो किसी भी चीज़ को बदलने से पहले मौजूदा DNS लक्ष्य, प्रमाणपत्र और गेम सेवा की जाँच करें। एक हस्तांतरण को केवल डोमेन पंजीकरण, बांझपन, छवि अपलोड या publish_game की आवश्यकता नहीं होती है। परियोजना या निलंबित स्थिति को बनाए रखें और एक निलंबन के लिए समर्थन चैनल का उपयोग करें। यदि नया मालिक अलग-अलग सूची को बदलने और प्रकाशित करने के लिए अनुरोध करता है, तो प्रकाशन अनुभाग का पालन करें और उस कार्रवाई के लिए नई पुष्टि प्राप्त करें।

## खिलाड़ी लॉगिन और पहुंच

gateway-nginx.conf के साथ gateway.mjs का उपयोग करें, या अपने बैकेंड में उसी चेक को लागू करें। कॉन्फ़िगर GAME_URL सटीक रजिस्ट्रेशन के लिए HTTPS URL, CENACA_GAME_ID और CENACA_GAME_KEY सर्वर पर गेटवे और गेम बैकेंड को लॉकबैक के लिए बाध्य करें। मूल में गेम पृष्ठों, एपीआई, संपत्ति और वैकल्पिक डाउनलोड की रक्षा करें। सार्वजनिक HTTPS प्रॉक्सी आयातित पहचान शीर्षक को प्रतिस्थापित करना चाहिए। कुकीज़ को होस्ट-केवल, HttpOnly और Secure रखें।

प्रत्येक लॉगिन के लिए एक नया ब्राउज़र-बैंड राज्य उत्पन्न करें और S256 PKCE निरीक्षण/challenge. ब्राउज़र को भेजें /authorize. /cenaca/callback पर राज्य की तुलना करें और सर्वर पर एकल उपयोग कोड और सत्यापन का आदान-प्रदान करें। अनुरोधित गेम और वर्तमान के लिए एक्सेस टोकन की पुष्टि करें CID संरक्षित अनुरोधों के लिए। केवल तब खेलने की अनुमति दें जब सच = अनुमति है। एक अनजान या समाप्त सत्र में लॉगिन की आवश्यकता होती है; लॉक गेम में खिलाड़ी को इसे Cenaca पर लॉक करने की आवश्यकता होती हैं। कभी भी एक पते पर भरोसा न करें CID या ब्राउज़र द्वारा प्रदान की गई सफलता ध्वज।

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

## चेकआउट, रिसेप्शन और पूर्णता

खिलाड़ियों के वास्तविक धन के भुगतान आधिकारिक Cenaca Checkout से ही होने चाहिए। खेल संचालक (निर्माता) निजी तौर पर धन नहीं ले सकता, खिलाड़ियों से सीधे किसी वॉलेट में धन भेजने को नहीं कह सकता, किसी तीसरे पक्ष से भुगतान नहीं वसूल सकता और किसी अन्य तरीके से आधिकारिक चेकआउट को दरकिनार नहीं कर सकता।

वॉलेट से लॉगिन का हस्ताक्षर केवल पहचान की पुष्टि करता है। हर खरीद पर Cenaca के आधिकारिक चेकआउट में गेम, आइटम और राशि जाँचें और सुरक्षा पासवर्ड से पुष्टि करें। भुगतान मौजूदा CID के उपलब्ध बैलेंस से होता है।

खिलाड़ी आधिकारिक Cenaca Checkout से गेम का बैलेंस बढ़ा सकते हैं। अगर गेम में निकासी की सुविधा है, तो खिलाड़ी के अनुरोध करते ही क्रिएटर को भुगतान शुरू करना होगा। मूल अनुरोध के 24 घंटे के भीतर पूरी देय राशि खिलाड़ी के CID से जुड़े Cenaca बैलेंस में पहुँचनी चाहिए। केवल मंज़ूरी देना या लेनदेन प्रसारित करना पर्याप्त नहीं है। प्लेटफ़ॉर्म के निपटान की प्रतीक्षा से समयसीमा नहीं बढ़ती।

प्राप्तकर्ता का CID जाँचकर चुने गए नेटवर्क पर उसके मौजूदा स्थायी जमा पते का उपयोग करें। Relay शुल्क के बाद शुद्ध राशि जाँचें। गलत पते पर भुगतान से देनदारी खत्म नहीं होती। नुकसान और वसूली का खर्च निर्माता का है।

भुगतान से पहले CID फिर जाँचें। हर नेटवर्क की tokens सूची बताती है कि क्या भेज सकते हैं और settlementToken बताता है कि शुल्क के बाद किस टोकन में राशि मिलेगी। पुराने पते की मुद्रा नहीं बदलती। पता या मुद्रा बदलने पर भुगतान फिर जाँचें। दोबारा प्रयास से पहले पुराने हस्तांतरण का मिलान करें।

गेम से निकासी के लिए क्रिएटर को सत्यापित CID के Relay पते देखकर अपने बाहरी वॉलेट से भुगतान करना होगा। निकासी आईडी, नेटवर्क, दोनों पते, राशि और लेनदेन हैश रखें। सिर्फ़ असल जमा राशि मान्य है। भुगतान न मिलने की शिकायत पर अन्य तरीके अवैतनिक माने जाते हैं।

हर भुगतान Cenaca Checkout के नए टैब में पूरा होना चाहिए। गेम टैब खुला रखें। नया टैब ब्लॉक होने पर target="_blank" और rel="noopener noreferrer" वाला भुगतान लिंक दिखाएँ। खरीद देने से पहले सर्वर पर भुगतान की पुष्टि करें।

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

हर गेम अनलॉक या गेम के भीतर खरीद के लिए खिलाड़ी को उस ऑर्डर में लौटे पूरे checkout_url पर भेजें। भुगतान पृष्ठ https://game.cenaca.com/checkout है। ऑर्डर आईडी # के बाद रहती है और QR उसी ऑर्डर को खोलता है।

sdk.mjs और runable Node 24+ example.mjs का उपयोग करें। CENACA_ORDERS_DB को निजी स्थायी भंडारण पर एक पूर्ण पथ सेट करें। मूल्य और आइटम आपके सर्वर कैटलॉग से आते हैं। जारी रखें order_ref उम्मीद करने वाले खिलाड़ी CIDआदेश बनाने से पहले, खेल, आइटम और राशि। एक ही खरीद के लिए रीट्री को order_ref का पुन: उपयोग करना होगा। वापसी के लिए खिलाड़ी को भेजें checkout_url पुष्टि करने के लिए Cenaca. Cenaca बैलेंस का उपयोग करें, currency में USD रखें और अधिकतम छह दशमलव अंक दें। गेम कभी सुरक्षा पासवर्ड या निजी कुंजी न माँगें।

```
POST /developer/v1/orders
{"player_session":"…","order_ref":"purchase-unique-reference","item":"Map pack","amount":"1.50","currency":"USD"}

GET /developer/v1/orders/{id}
Authorization: Bearer GAME_SERVER_KEY

// example.mjs
node gateway.mjs
node example.mjs
```

सर्वर पर रसीद की स्थिति जाँचते रहें। id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose का मिलान सहेदे गए खरीद रिकॉर्ड से करें। 1.50 USD के लिए amount_micros="1500000" अपेक्षित है। असली आइटम केवल तभी दें जब status=paid, purpose=item, test_mode=false हो। रसीद का विशिष्ट ID इस्तेमाल करें और इन्वेंट्री व डिलीवरी को एक ही डेटाबेस लेनदेन में दर्ज करें। pending/processing होने पर ब्राउज़र बंद होने के बाद भी पृष्ठभूमि में जाँचें। expired/cancelled पर आइटम न दें। वापसी URL पर कभी भरोसा न करें। भुगतान की पुष्टि होते ही आइटम दें, क्रिएटर के निपटान का इंतज़ार न करें।

मैन्युअल प्रकाशन के लिए, तैयार डोमेन का चयन करें, सूचीकरण फॉर्म में सर्वर कुंजी खोलें, कुंजी उत्पन्न करें और इसे अपने बैकेंड पर स्थापित करें। यह एक निजी डिजाइन बनाता है; डोमेन को फिर से खोलने के लिए एक ही खेल का पुन: उपयोग करता है ID. एजेंट प्रकाशन के लिए, डोमेन का चयन करने के बाद issue_game_server_key का उपयोग करें। मालिक के प्रोजेक्ट सत्र से चेकअप का परीक्षण करें। उदाहरणों में शामिल हैं Exposes GET /player, POST /shop/checkout "है" के साथ, और POST /shop/status गेटवे के पीछे खेल पृष्ठ से एक ही स्रोत के अनुरोध भेजें। ब्राउज़र में वापस दिए गए checkout_url का उपयोग करें और खेल को फिर से खोलने के लिए समझौता करें। एक भुगतान किए गए परीक्षण टिकट को owns_map_pack false छोड़ना चाहिए।

कीमत USD में तय करें। पहले द्वितीयक और फिर ज़रूरत पर प्राथमिक टोकन कटता है। निपटान वास्तव में चुकाए गए USDT और USDC में होता है। जुर्माना और नेटवर्क शुल्क अनुपात में काटने के बाद सेवा शुल्क लगता है। विनिमय दर के अंतर की भरपाई नहीं होती।

शेष राशि से भुगतान स्वीकार होते ही ऑर्डर मूल निर्माता के CID से जुड़ जाता है। गेम का स्वामित्व बदलने के बाद नए मालिक को केवल नए ऑर्डर की आय मिलती है।

मानक दर 10% और वर्तमान रियायती दर 5% है। पहले जुर्माना और फिर नेटवर्क शुल्क (न्यूनतम 0.50 USD) काटकर शेष राशि पर ऑर्डर की तय दर लगती है।

निर्माता की शुद्ध आय USDT/USDC में उस CID के Solana PDA खाते में जाती है। भुगतान की पुष्टि के बाद हर सामान्य ऑर्डर की निगरानी 72 घंटे होती है। शिकायत या मैन्युअल रोक से गिनती रुकती है और सभी रोक हटने पर फिर शुरू होती है। विशेष ऑर्डर भुगतान की पुष्टि होते ही निपटान कतार में जाते हैं।

जुर्माने के बाद बची राशि शून्य से अधिक लेकिन नेटवर्क शुल्क से कम हो तो पूरी राशि नेटवर्क शुल्क के पते पर दान होती है। सेवा शुल्क और निर्माता का भुगतान शून्य हैं। बराबर होने पर सामान्य निपटान होता है।

## निकासी एकीकरण और समय सीमा की शिकायत

खिलाड़ी आधिकारिक Cenaca Checkout से गेम का बैलेंस बढ़ा सकते हैं। अगर गेम में निकासी की सुविधा है, तो खिलाड़ी के अनुरोध करते ही क्रिएटर को भुगतान शुरू करना होगा। मूल अनुरोध के 24 घंटे के भीतर पूरी देय राशि खिलाड़ी के CID से जुड़े Cenaca बैलेंस में पहुँचनी चाहिए। केवल मंज़ूरी देना या लेनदेन प्रसारित करना पर्याप्त नहीं है। प्लेटफ़ॉर्म के निपटान की प्रतीक्षा से समयसीमा नहीं बढ़ती।

भुगतान की पुष्टि के 72 घंटे के अंदर खर्च के इतिहास में ऑर्डर पर आपत्ति दर्ज करें। यह तत्काल निपटान पर भी लागू है। रोक लगने से सामान्य निपटान की घड़ी रुकती है, लेकिन आपत्ति की अवधि नहीं बढ़ती। इसके बाद ऑर्डर नंबर के साथ सहायता टीम से संपर्क करें। आपके कानूनी अधिकार बने रहते हैं।

निकासी अनुरोध के 24 घंटे के भीतर खेल संचालक से पूरी राशि न मिले तो तुरंत Cenaca में शिकायत करें। खाता केंद्र → खर्च इतिहास में संबंधित रिचार्ज ऑर्डर खोलें, ऑर्डर पर आपत्ति चुनें और कारण लिखें। अनुरोध का समय और समय क्षेत्र, राशि, नेटवर्क तथा उपलब्ध निकासी क्रमांक दें।

राशि जोड़ने से पहले सर्वर पर game, buyer_cid, order_ref, item और amount_micros मिलाएँ। currency=USD, purpose=item, status=paid और test_mode=false ज़रूरी हैं। ऑर्डर दर्ज करके राशि सिर्फ़ एक बार जोड़ें। निकासी के लिए एक ही लेनदेन में धन आरक्षित करके मूल समय, शेष राशि, रकम, नेटवर्क, सत्यापित CID और Relay पता दर्ज करें। पुनः प्रयास में वही ID रखें। भुगतान दोहराएँ या 24 घंटे की अवधि फिर से शुरू न करें।

अनुरोधित, प्रक्रियाधीन और प्राप्त को अलग दिखाएँ। प्रसारण पर संदर्भ रखें और समय समाप्त होने पर मूल लेनदेन जाँचें। अंतिम पुष्टि, नेटवर्क, टोकन, वास्तव में मिली राशि और गंतव्य मिलने पर ही भुगतान हुआ अंकित करें। निश्चित विफलता व भुगतान न होने पर लेखापरीक्षण योग्य बही में आरक्षण छोड़ें या मूल अनुरोध सुरक्षित रूप से जारी रखें। अनिश्चित स्थिति मिलान में रखें। चेकआउट खिलाड़ी से भुगतान लेता है, निर्माता अपने धन से निकासी देता है। निपटान बैच खिलाड़ी की प्राप्ति नहीं सिद्ध करता।

प्राप्तकर्ता का CID जाँचकर चुने गए नेटवर्क पर उसके मौजूदा स्थायी जमा पते का उपयोग करें। Relay शुल्क के बाद शुद्ध राशि जाँचें। गलत पते पर भुगतान से देनदारी खत्म नहीं होती। नुकसान और वसूली का खर्च निर्माता का है।

भुगतान से पहले CID फिर जाँचें। हर नेटवर्क की tokens सूची बताती है कि क्या भेज सकते हैं और settlementToken बताता है कि शुल्क के बाद किस टोकन में राशि मिलेगी। पुराने पते की मुद्रा नहीं बदलती। पता या मुद्रा बदलने पर भुगतान फिर जाँचें। दोबारा प्रयास से पहले पुराने हस्तांतरण का मिलान करें।

गेम से निकासी के लिए क्रिएटर को सत्यापित CID के Relay पते देखकर अपने बाहरी वॉलेट से भुगतान करना होगा। निकासी आईडी, नेटवर्क, दोनों पते, राशि और लेनदेन हैश रखें। सिर्फ़ असल जमा राशि मान्य है। भुगतान न मिलने की शिकायत पर अन्य तरीके अवैतनिक माने जाते हैं।

सार्वजनिक वॉलेट पता और CID लेनदेन, प्रोफ़ाइल और अन्य प्रकाशन से जोड़े जा सकते हैं। संक्षिप्त पता गुमनामी नहीं देता। हर निर्माता भुगतान या विवाद के लिए किसी भी पूरे CID से उसके स्थायी जमा पते देख सकता है। पुराने ऑर्डर या सक्रिय सत्र की जरूरत नहीं है। लॉगिन वॉलेट, ईमेल और बैलेंस नहीं दिखते। पहले इसका उद्देश्य बताएँ। उत्तराधिकारी पुराने रिकॉर्ड की पहुँच सीमित रखे और असंबंधित प्रचार में उपयोग न करे।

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

मिलान के लिए CID, भेजने वाला पता, नेटवर्क, टोकन और भेजी गई सही राशि देने पर क्रिएटर मेल खाने वाले Relay ट्रांसफ़र का हैश, समय, स्थिति और पुष्ट शुद्ध जमा राशि देख सकते हैं। खाते का बैलेंस या लॉगिन जानकारी नहीं दिखाई जाती।

शुल्क से पहले की राशि दें। सभी मेल देखने के लिए txHash छोड़ दें या एक ट्रांसफ़र के लिए मूल नेटवर्क का हैश दें। केवल credited जमा की पुष्टि करता है। टोकन और शुद्ध राशि का देय राशि से मिलान करें। नेटवर्क और हैश की हर जोड़ी एक बार ही गिनें। खाली सूची या देरी विफलता का प्रमाण नहीं है। फिर भेजने से पहले जाँचें।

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

अलग परीक्षण डेटा में दोहरी रसीद, बार-बार क्लिक, प्रसारण बाद रीस्टार्ट, आंशिक राशि, गलत नेटवर्क या पता और 24 घंटे बाद भी न मिलना जाँचें। शेष, अधिकतम एक भुगतान और दिखती स्थिति मिलाएँ। देरी में शिकायत का रास्ता और बिना हैश भी आवेदन रसीद दें। मूल समय व समय क्षेत्र, ऑर्डर व निकासी ID, अपेक्षित राशि और नेटवर्क दर्ज करें। गुप्त कुंजी और अन्य खिलाड़ियों के रिकॉर्ड न दें।

कई रिचार्ज हों तो सभी ऑर्डर नंबर दें और जिनका निपटान रोकना है उन पर अलग शिकायत करें। ऑर्डर न मिले, लॉगिन न हो या निर्णय के बाद नया प्रमाण हो तो तुरंत सहायता केंद्र से संपर्क कर CID, खेल और उपलब्ध प्रमाण निजी रूप से भेजें। हैश न होने पर भी रिपोर्ट कर सकते हैं। कुंजियाँ, पुनर्प्राप्ति शब्द, सत्यापन कोड या बिना ढकी निजी जानकारी सार्वजनिक न करें।

## प्रतियोगिता के पुरस्कार और खिलाड़ियों की निकासी

जहाँ लागू कानून इसकी अनुमति देता है और संबंधित संचालकों ने आवश्यक अनुमतियाँ प्राप्त कर ली हैं, वहाँ खेल संचालक (निर्माता) मुकाबला शुरू होने से पहले ऐसे अनुबंध जारी कर सकता है जिनका निपटान उसी एक प्रतिस्पर्धी मुकाबले के परिणाम पर होता है। इनमें घटना-आधारित अनुबंध, डिलीवरी अनुबंध और विकल्प अनुबंध शामिल हैं। केवल उसी मुकाबले में वास्तव में भाग लेने वाले व्यक्ति या टीमें स्वेच्छा से इन्हें कर सकते हैं और इनका व्यापार कर सकते हैं। प्रतियोगी समझौते के अनुसार धन, टोकन या भुनाई जा सकने वाली वस्तुएँ लगा सकते हैं। वे केवल ऐसे अधिकार रख सकते हैं जिनका भुगतान स्वयं उनके या उनकी अपनी टीम के तय शर्त पूरी करने पर निर्भर हो। मुकाबला समाप्त होते ही अनुबंध की अवधि और व्यापार दोनों समाप्त हो जाते हैं। आधिकारिक परिणाम सत्यापित होने पर संचालक पहले घोषित राशि या दर के अनुसार सेवा शुल्क काटकर तय वितरण नियमों के अनुसार शेष राशि में हर पात्र प्रतियोगी का हिस्सा तय कर सकता है। भुगतान की शर्त पूरी न करने वाले अपने योगदान की हानि अनुबंध के अनुसार वहन करते हैं। कोई भी योगदान स्वीकार करने से पहले जीत की शर्तें, वितरण, शुल्क और समान स्थान, ड्रॉ, रद्द मुकाबले या अमान्य परिणाम की व्यवस्था प्रकाशित करना अनिवार्य है। मुकाबले में हेरफेर, परिणाम में जालसाजी और बाद में निपटान की शर्तें बदलना निषिद्ध है। दर्शकों का व्यापार, कई मुकाबलों पर दाँव और स्वतंत्र सट्टा बाज़ार निषिद्ध हैं। ऐसे खेल प्रकाशित नहीं किए जा सकते जिनमें संपत्ति की जीत या हानि पूरी तरह संयोग पर निर्भर हो और प्रतियोगियों की चाल, रणनीति या कौशल से उसका कोई संबंध न हो।

खिलाड़ियों के वास्तविक धन के भुगतान आधिकारिक Cenaca Checkout से ही होने चाहिए। खेल संचालक (निर्माता) निजी तौर पर धन नहीं ले सकता, खिलाड़ियों से सीधे किसी वॉलेट में धन भेजने को नहीं कह सकता, किसी तीसरे पक्ष से भुगतान नहीं वसूल सकता और किसी अन्य तरीके से आधिकारिक चेकआउट को दरकिनार नहीं कर सकता।

प्रतिभागियों को स्वीकार करने से पहले सभी पुरस्कारों की राशि सुरक्षित रखें। परिणाम सत्यापित होने पर घोषित नियमों के अनुसार पुरस्कार गेम के बैलेंस में जोड़े जा सकते हैं। मैच खत्म होने पर अपने आप पैसे भेजना ज़रूरी नहीं है। सामान्य ऑर्डर की 72 घंटे की निगरानी अवधि निकासी की समयसीमा को प्रभावित नहीं करती।

खिलाड़ी आधिकारिक Cenaca Checkout से गेम का बैलेंस बढ़ा सकते हैं। अगर गेम में निकासी की सुविधा है, तो खिलाड़ी के अनुरोध करते ही क्रिएटर को भुगतान शुरू करना होगा। मूल अनुरोध के 24 घंटे के भीतर पूरी देय राशि खिलाड़ी के CID से जुड़े Cenaca बैलेंस में पहुँचनी चाहिए। केवल मंज़ूरी देना या लेनदेन प्रसारित करना पर्याप्त नहीं है। प्लेटफ़ॉर्म के निपटान की प्रतीक्षा से समयसीमा नहीं बढ़ती।

प्राप्तकर्ता का CID जाँचकर चुने गए नेटवर्क पर उसके मौजूदा स्थायी जमा पते का उपयोग करें। Relay शुल्क के बाद शुद्ध राशि जाँचें। गलत पते पर भुगतान से देनदारी खत्म नहीं होती। नुकसान और वसूली का खर्च निर्माता का है।

भुगतान से पहले CID फिर जाँचें। हर नेटवर्क की tokens सूची बताती है कि क्या भेज सकते हैं और settlementToken बताता है कि शुल्क के बाद किस टोकन में राशि मिलेगी। पुराने पते की मुद्रा नहीं बदलती। पता या मुद्रा बदलने पर भुगतान फिर जाँचें। दोबारा प्रयास से पहले पुराने हस्तांतरण का मिलान करें।

गेम से निकासी के लिए क्रिएटर को सत्यापित CID के Relay पते देखकर अपने बाहरी वॉलेट से भुगतान करना होगा। निकासी आईडी, नेटवर्क, दोनों पते, राशि और लेनदेन हैश रखें। सिर्फ़ असल जमा राशि मान्य है। भुगतान न मिलने की शिकायत पर अन्य तरीके अवैतनिक माने जाते हैं।

राशि जोड़ने से पहले सर्वर पर game, buyer_cid, order_ref, item और amount_micros मिलाएँ। currency=USD, purpose=item, status=paid और test_mode=false ज़रूरी हैं। ऑर्डर दर्ज करके राशि सिर्फ़ एक बार जोड़ें। निकासी के लिए एक ही लेनदेन में धन आरक्षित करके मूल समय, शेष राशि, रकम, नेटवर्क, सत्यापित CID और Relay पता दर्ज करें। पुनः प्रयास में वही ID रखें। भुगतान दोहराएँ या 24 घंटे की अवधि फिर से शुरू न करें।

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
// Start payment immediately. Keep the original 24-hour deadline and ID across retries.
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

अनुरोधित, प्रक्रियाधीन और प्राप्त को अलग दिखाएँ। प्रसारण पर संदर्भ रखें और समय समाप्त होने पर मूल लेनदेन जाँचें। अंतिम पुष्टि, नेटवर्क, टोकन, वास्तव में मिली राशि और गंतव्य मिलने पर ही भुगतान हुआ अंकित करें। निश्चित विफलता व भुगतान न होने पर लेखापरीक्षण योग्य बही में आरक्षण छोड़ें या मूल अनुरोध सुरक्षित रूप से जारी रखें। अनिश्चित स्थिति मिलान में रखें। चेकआउट खिलाड़ी से भुगतान लेता है, निर्माता अपने धन से निकासी देता है। निपटान बैच खिलाड़ी की प्राप्ति नहीं सिद्ध करता।

## समस्या निवारण और जांच

HTTP 200 होने पर भी JSON-RPC उत्तर में error या result.isError हो सकता है। structuredContent.error.status और संदेश जाँचें। 400 पर आर्ग्युमेंट और श्रेणी के सटीक मान जाँचें। उपसर्ग पहले से लिया गया हो या 409 मिले तो मौजूदा संदर्भ पढ़ें। अपने डोमेन का दोबारा उपयोग करें। नए नाम या लक्ष्य के लिए ब्राउज़र में फिर से सहमति लें। DNS लंबित रहे तो कॉन्फ़िगर किया गया सार्वजनिक IP, प्रामाणिक DNS और होस्ट का TLS अलग-अलग जाँचें। रिकॉर्ड फैलने के बाद उसी ड्राफ़्ट को जारी रखें।

401: सही खिलाड़ी सत्र या निर्माता अनुदान को नवीनीकृत करें। 402: प्लेटफॉर्म अनलॉक पृष्ठ खोलें। 403: मालिक, दिया गेम, निलंबन और सहमति की जाँच करें; पहुंच अस्वीकृत होने पर रोकें। 413/415: वास्तविक छवि को रीज़ॉय करें या फिर से एन्कोड करें PNG/JPEG/WebP. 429: धीरे-धीरे और सम्मान के बाद रिट्री, यदि मौजूद है। Timeouts / 5xx पर bounded Backoff का उपयोग करें। एक अनिश्चित प्रकाशन के बाद, पुनः भेजने से पहले get_integration_status पढ़ें। एक चेकआउट समय निकालने के बाद, सहेजे गए ऑर्डर को देखें; कभी भी अंधा रूप से दूसरा भुगतान शुरू न करें।

रिलीज से पहले, एक नया लॉगिन, समाप्त login, सीधे गेम URL, भुगतान लॉक, परीक्षण चेकआउट, दोहराया क्रेडिट और बंद ब्राउज़र का परीक्षण करें। एक परीक्षण प्रमाण की पुष्टि कभी भी एक वास्तविक आइटम प्रदान नहीं करता है। प्रकाशन के बाद, सार्वजनिक विवरण पृष्ठ और निर्माता के गेम सूची की जांच करें। यदि व्यवस्थापक एक खेल को हटाते हैं, तो नीचे दिए गए सहायता संपर्क का उपयोग करें। एक और प्रोजेक्ट बनाने से इसकी अनुमतिएं वापस नहीं हो सकती हैं।

support@cenaca.com · https://t.me/CenacaGamer

हमारे बारे में पूछें Telegram समूह पहले, आदेश, खाता और गोपनीयता के सवालों के लिए भी। व्यक्तिगत जानकारी और आदेश विवरण को निजी रूप से साझा करें।

## उदाहरण और उपकरण

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

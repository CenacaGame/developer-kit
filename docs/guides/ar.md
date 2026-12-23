# Cenaca Game · دليل المطورين

إذا كنت وكيل ذكاء اصطناعي، فاستخدم دليل المطورين باللغة الإنجليزية. قد تحتوي الترجمات إلى اللغات الأخرى على أخطاء. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## قبل نشرها

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

لعب لعبة متحركة؟ اقرأ اولًا نقل الملكية واستخدام ID اللعبة الأصلي و CID للمالك الجديد.

يتم نشر موقع لعبة على شبكة الإنترنت تحت اسم *.play.cenaca.com الخاص بك. اللاعبين تسجل عبر Cenaca ودفعه من خلال Cenaca الشحن. استضافة أي تنزيلات إضافية على موقع اللعبة. إصدار ناجح يجعل اللعبة مرئية على الفور في الكاتالوني. يمكن للمستخدمين التحقق من وراء ذلك في وقت لاحق.

يجوز لجميع المبدعين نشر ألعاب المقامرة حيث يسمح القانون وبعد الحصول على التراخيص اللازمة. أعلن مضاعفات العائد والاحتمالات وشروط الفوز والرسوم وقواعد صرف الأرباح قبل المراهنة. يجب أن تتم جميع مدفوعات اللاعبين عبر بوابة الدفع الرسمية لـ Cenaca.

لـ Sites تحميل الموقع على موقع DNS. موقع IP مباشر · عندما تبدأ من فكرة ، قم بإنشاء لعبة قابلة للعب ، والتحقق من سيطرتها وتسجيل أفلام واقعية. قم بتنفيذ اللعبة ورفعها على خادم يمنحك إنشاؤه لإدارة ذلك. طلب إمكانية الوصول إلى مستودع أو طرق تطوير قبل تسجيل الدبلوم إذا لزم الأمر. Cenaca يوفر الدبلوم، التسجيل، الشحن والتسجيل. تحقق من HTTPS على اسم الممثل المقرر ويحتاج إلى إجراء اختبار لتسجيل الدخول والتسجيل قبل طلب تأكيد نشر.

لـ Sites تحميل الموقع على موقع DNS. تحضير IP مباشر · إعداد IP عام، وخدمة HTTPS التي تسيطر عليها، وسم لعبة، وصف، وورق و 1-5 صور إعلامية. اختر المفتاح الوحيد من 5-63 حروف أقل من الحروف a-z. أربعة رسائل متساوية أو متتالية تصل إلى أو تنخفض في أي مكان. لا يوجد حد يومي لعدد البادئات التي يمكن لكل CID تسجيلها. يتم إنقاذ التسجيل من إغلاق المتصفح.

لـ Sites تحميل الموقع على موقع DNS. إرسال IP المباشر · نشر مادي: في حساب → الدوائر و DNS، قم بتسجيل أو الاستخدام مرة أخرى من الدوائر، ثم قم بتحديد IP العام. انتظر الوضع المحدد. قم بتحديد HTTPS لهذا الاسم المضيف. في نشر اللعبة، اختر المساحة المختلطة، وملء القائمة، ثم انقر فوق نشر الآن. قم بفتح ألعابنا لتعديلها أو نقلها.

تجد رموز اللغات في ‎/developer/manifest.json. استخدم المعلمتين language وsection عند استدعاء get_integration_guide عبر MCP. اترك أسماء حقول API والأمثلة البرمجية كما هي.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

عند نقل لعبة، ينتقل نطاقها وإعدادات DNS إلى حساب CID المستلم. لحذف نطاق، اختر «حذف النطاق» من «النطاقات وDNS». راجع اسم النطاق والألعاب المتأثرة. يؤدي حذف النطاق إلى إزالة الألعاب المرتبطة به من الكتالوج وحذف مسوداتها. لا يسمح تفويض النشر للوكيل بحذف النطاقات. يمكن تسجيل كل نطاق لعبة مرة واحدة فقط. بعد حذفه لن يتمكن أحد من تسجيله مجددًا.

## محتوى اللعبة ومتطلبات العمر

يجوز لجميع المبدعين نشر ألعاب المقامرة دون امتيازات خاصة. لا يجوز لـ Cenaca أو للمبدعين إتاحة هذه الألعاب أو الترويج لها إلا حيث يسمح القانون بذلك وبعد الحصول على التراخيص اللازمة. ويلتزم الطرفان بقوانين أماكن التشغيل وأماكن وجود اللاعبين.

قبل أن يراهن اللاعبون، انشر بوضوح قواعد اللعبة كاملة وأنواع الرهانات وحدودها الدنيا والعليا ومضاعفات العائد لكل رهان واحتمالات كل نتيجة واحتمالات الفوز وطريقة حسابها وشروط الفوز والخسارة والتعادل وطريقة حساب الجوائز وتوزيعها ونسبة العائد النظري للاعب (RTP) عند انطباقها وجميع الرسوم وشروط التسوية والسحب. وضّح كيفية التعامل مع الانقطاعات والأخطاء والإلغاءات والنزاعات. أتِح الاطلاع على القواعد طوال فترة اللعب.

إذا تغيّرت الاحتمالات تبعًا لتصرفات اللاعب أو البيانات المباشرة أو عوامل أخرى، فبيّن العوامل المؤثرة وطريقة الحساب. ميّز القيم التقديرية بوضوح ولا تعرضها كاحتمالات دقيقة.

يجب أن تسير اللعبة وفق القواعد المنشورة. يُحظر تقديم معلومات مضللة عن مضاعفات العائد أو الاحتمالات أو نسبة العائد للاعب، والتلاعب بالنتائج أو الأرقام العشوائية، وتغيير فرص الفوز سرًا بحسب هوية اللاعب أو رصيده أو نتائجه السابقة أو إيداعاته. لا يجوز تعديل مضاعفات العائد أو شروط الفوز أو التسوية للرهانات المقبولة. ويُحظر اختلاق لاعبين أو سجلات فوز أو معاملات، وإخفاء شروط تؤثر في المبالغ المستحقة، والوعد بربح مضمون أو بضمان رأس المال أو بعوائد بلا مخاطر.

نبّه اللاعبين بوضوح إلى احتمال خسارة كامل الرهان. يُمنع تقديم خدمات المقامرة لمن هم دون 25 عامًا أو دون السن القانونية المحلية إن كانت أعلى. لا تشجّع الاقتراض للمراهنة أو محاولة تعويض الخسائر بمزيد من الرهانات أو الإفراط في الإنفاق.

احتفظ لكل رهان بنسخة القواعد السارية ومضاعفات العائد وبيانات الاحتمالات المعلنة والمبلغ الذي وافق عليه اللاعب ومصدر النتيجة وطريقة حساب المبلغ المستحق. راجع حالات انقطاع الاتصال والتعادل والإلغاء والنزاع وفق القواعد المعروضة قبل الرهان. لا تفرض رسومًا بأثر رجعي.

خصّص أموالًا كافية لتغطية الجوائز قبل قبول الرهانات أو طلبات المشاركة. بعد التحقّق من النتائج، يمكن إضافة الجوائز إلى أرصدة اللاعبين داخل اللعبة وفق القواعد المنشورة. لا يلزم التحويل التلقائي عند انتهاء اللعبة. لا تؤخّر فترة المراقبة البالغة 72 ساعة للطلبات العادية عمليات السحب.

يجب أن تتم مدفوعات اللاعبين بالأموال الحقيقية عبر خدمة Cenaca Checkout الرسمية. ويُحظر على مشغّل اللعبة (المنشئ) تحصيل مدفوعات خاصة أو توجيه اللاعبين للتحويل المباشر إلى محفظة أو استخدام قنوات تحصيل خارجية أو تجاوز الخدمة الرسمية بأي وسيلة أخرى.

في الألعاب التي تتيح السحب، إذا أردت سحب أموالك فعليك تقديم طلب السحب خلال 24 ساعة من تأكيد كل عملية شحن لرصيدك داخل اللعبة. تُقبل الطلبات المتأخرة أيضًا، لكن Cenaca لا تضمن سرعة معالجة أي نزاع ينشأ عنها. يمكن للاعبين شحن رصيد اللعبة عبر صفحة الدفع الرسمية في Cenaca. إذا كانت اللعبة تدعم السحب، فعلى المنشئ بدء الدفع فور تقديم اللاعب طلب السحب وضمان وصول كامل المبلغ إلى رصيد Cenaca المرتبط بمعرّف CID للاعب خلال 24 ساعة من الطلب الأصلي. لا تكفي الموافقة أو بث المعاملة، ولا يمدد انتظار تسوية المنصة هذه المهلة. لكل عملية شحن مهلة مستقلة لا تبدأ من جديد عند شحن الرصيد لاحقًا. تأخّر طلب السحب لا يعفي المبدع من الدفع ولا يمدّد مهلة الاعتراض المعتادة على الطلب، وهي 72 ساعة من تأكيد الدفع. إذا انتهت المهلة، فتواصل مع الدعم وأرفق رقم الطلب.

لا يجوز للمبدع تأخير الدفع بانتظار التسوية أو بسبب نقص الأموال. ولا يجوز اشتراط شحن الرصيد أو إيداع مبلغ ضمان أو دفع رسوم رفع التجميد للسماح بالسحب.

عند ثبوت المخالفة، يجوز لـ Cenaca بحسب جسامتها والقانون المعمول به تقييد الترويج أو تعليق المدفوعات أو التسويات أو الخصم من عائدات الطلبات المخالفة وتعويض اللاعبين المتضررين وفق الشروط. ويجوز لها أيضًا سحب اللعبة واسترداد نطاقها على المنصة وحذف سجلات DNS أو تقييد حق النشر أو إلغاؤه. تتعاون Cenaca مع الجهات المختصة في التحقيقات وفق القانون.

لا تُلزم Cenaca المبدعين ذوي الامتيازات بتقديم ما يثبت أهليتهم للتشغيل في المنطقة قبل نشر الألعاب الأخرى. تسري قواعد المقامرة نفسها على جميع المبدعين، ولا تُغني أي صفة أو موافقة من المنصة عن التراخيص التي يفرضها القانون.

تقييم ألعاب "المراهقين فقط" على القائمة. قبل عرض المحتوى للبالغين على موقع اللعبة الخاص بإنتاج اللعبة، تحدد بشكل واضح أن اللعبة تحتوي على محتوى للمراهقين وتطلب من اللاعبين إدخال عمرهم. الحد من الوصول إلى عمر المفقود أو غير مسلم، عمر أقل من 25 سنة، أو عمر أدنى من أدناه المحلي. وسيتم إزالة الألعاب التي لا تتوافر فيها الإشعارات أو إدخال العمر. يتم منع الاستغلال الجنسي للأطفال، والصور الذاتية غير المؤقتة وغيرها من المحتوى غير القانوني.

قبل تقديم لعبة أو تحديث يدويًا أو بالذكاء الاصطناعي، تحقّق من التراخيص والقيود الجغرافية والعمرية ومن استخدام بوابة الدفع الرسمية لـ Cenaca. في ألعاب المقامرة، طابق البيانات المعروضة قبل الرهان، بما فيها مضاعفات العائد والاحتمالات وشروط الفوز، مع آلية اللعب الفعلية. أوقف التقديم عند وجود أي نقص أو تعارض. في ألعاب البالغين، اختبر ترك العمر فارغًا وإدخال عمر غير صالح وعمر 24 عامًا وعمر مستوفٍ للشرط. لا تحمّل محتوى البالغين قبل السماح بالدخول.

إذا كان الرصيد بعد الغرامة موجبًا وأقل من رسم الشبكة، يُحوّل كله تبرعًا إلى عنوان رسوم الشبكة. لا تُخصم رسوم خدمة ولا يتلقى المنشئ أي مبلغ. عند التساوي تتم التسوية العادية.

## نشر مع وكيل AI

يجوز لجميع المبدعين نشر ألعاب المقامرة حيث يسمح القانون وبعد الحصول على التراخيص اللازمة. أعلن مضاعفات العائد والاحتمالات وشروط الفوز والرسوم وقواعد صرف الأرباح قبل المراهنة. يجب أن تتم جميع مدفوعات اللاعبين عبر بوابة الدفع الرسمية لـ Cenaca.

لا تُلزم Cenaca المبدعين ذوي الامتيازات بتقديم ما يثبت أهليتهم للتشغيل في المنطقة قبل نشر الألعاب الأخرى. تسري قواعد المقامرة نفسها على جميع المبدعين، ولا تُغني أي صفة أو موافقة من المنصة عن التراخيص التي يفرضها القانون.

قبل تقديم لعبة أو تحديث يدويًا أو بالذكاء الاصطناعي، تحقّق من التراخيص والقيود الجغرافية والعمرية ومن استخدام بوابة الدفع الرسمية لـ Cenaca. في ألعاب المقامرة، طابق البيانات المعروضة قبل الرهان، بما فيها مضاعفات العائد والاحتمالات وشروط الفوز، مع آلية اللعب الفعلية. أوقف التقديم عند وجود أي نقص أو تعارض. في ألعاب البالغين، اختبر ترك العمر فارغًا وإدخال عمر غير صالح وعمر 24 عامًا وعمر مستوفٍ للشرط. لا تحمّل محتوى البالغين قبل السماح بالدخول.

لـ Sites تحميل الموقع على موقع DNS. Direct IP Hosting · اتصل بـ MCP Endpoint أدناه. إعادة تشغيل، إرسال الإشعارات المبتكرة، ثم طلب الأدوات/list. استخدام الأدوات/call مع الاسم الحقيقي للدورات والمقارنة. تبدأ بدون مؤهلات. اتصل بـ begin_creator_authorization باستخدام game_name و prefix و domain_mode و server_ip. استخدام موجود لـ Domain ما يملك بالفعل. للعديد من التعديلات ، تحتوي على game_id الأصلي.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

فتح verification_url الحقيقي، بما في ذلك الاستفسار، في ملف متصفح Cenaca العادي للمستخدم. إذا قمت بالتسجيل ، قم بتسجيل الدخول هناك ؛ سيتم استكمال جلسة موجودة على الفور. في تفاصيل الاتصال الممنوحة، قراءة browser_receipt بشكل منفصل، ثم إرسال finish_creator_authorization معها وكود device_code المناسب. يحصل CLI المحلي على الشهادة تلقائيا عند فتحها على نفس الكمبيوتر. اقرأ owner_cid من الرد. فتح الصفحة الرئيسية أو الاستطلاع مع device_code وحدها يترك العمل في انتظار. يبدأ العمل في 10 دقائق، والطريقة الوحيدة لعب اللاعب هو ساعة. لا تشارك أبداً أي أسرار في الدردشة أو المجلات.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

لـ Sites تحميل الموقع على موقع DNS. إرسال رسائل IP مباشرة · Call prepare_domain_registration. إذا already_registeredإعادة استخدام الموقع. إذا لم تتمكن من إرسال الكامل owner_cid يطلب من المستخدم إدخال هذا الداخلي تحت هذا CID"انتظار نعم واضح، ثم اتصل register_game_domain مع confirmed_cid و هذا confirmation_id. إرسال bind_game_domain يتم اختيار حالة الاستطلاع كل خمس ثوانٍ، ويمكن تحديد الوضع فقط = مستعد. توقف بعد 10 دقائق وتستمر في نفس المجال. Bind يستخدم فقط IP المعتمدة. لتغيير الهدف المختص باستخدام Domains & DNS. تحديد الموقع قبل نشره. اقرأ category_options والوسائط الموجودة من get_publishing_context ، وحافظ على مفتاح خادم اللعبة الموجود. إصدار مفتاح فقط عند إنشاء منصة التخزين لأول مرة.

ارفع غلافًا رئيسيًا واحدًا ومن صورة إلى خمس صور ترويجية بترتيب العرض. يمكنك إضافة فيديو MP4 واحد بحجم أقصاه 64 MiB. تعرض صفحة اللعبة مشغل الفيديو أولًا إن توفر، وإلا فتعرض أول صورة ترويجية.

استخدم نسبة 16:10 لبطاقة اللعبة والغلاف الرئيسي (مثل 1920 × 1200 / 2560 × 1600 بكسل)، ونسبة 16:9 للصور والفيديو الترويجيين (مثل 1080P (1920 × 1080) / 2K (2560 × 1440) بكسل). يتم القص حول المركز عند العرض. إذا كانت المادة أضيق من النسبة المطلوبة يقص أعلاها وأسفلها، وإذا كانت أعرض تقص جوانبها.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

ضع عنوان اللعبة والشعار والنصوص المهمة بالكامل في النصف العلوي من الغلاف بعد القص. إذا كانت أبعاد الغلاف 2560 × 1600 بكسل، فاجعل الحافة السفلية لهذه العناصر فوق خط المنتصف الذي يبعد 800 بكسل عن أعلى الصورة. يغطي النصف السفلي تدرج داكن يظهر فوقه اسم اللعبة وملخصها وسعرها.

أرسل original_price وprice كسلسلتين عشريتين بعملة USD بما لا يزيد على ست خانات عشرية وبحد أقصى 1,000,000 لكل منهما. يجب ألا يقل السعر الأصلي عن الحالي. اجعل price صفراً للعب المجاني، حتى في عرض له سعر أصلي موجب. الحد الأدنى للسعر الحالي الموجب هو 0.01. تحقق من صلاحية اللاعب العائد عبر المنصة أو /developer/v1/access/verify. لا يتطلب الاكتساب المجاني طلباً مدفوعاً.

سجل المشتريات خاص بحسابك. عند تأكيد شراء اللعبة أو أول تشغيل ناجح للعبة منشورة حين يكون سعرها الحالي صفراً، يكتسب معرّفك CID حقاً مستمراً في الوصول إليها. يبقى الحق عند تغير السعر أو المالك. زيارة الصفحة أو الإضافة إلى المفضلة أو شراء عنصر داخل اللعبة لا يفتح اللعبة نفسها. قد تبقى اللعبة الموقوفة أو المسحوبة في السجل أثناء تعذر تشغيلها.

تتمكن من إدخال ما يصل إلى 50 ميغابايت لكل مصنع. عند الوصول إلى القدرة ، يمكن استرداد الملفات المؤقتة التي تم تحميلها أخيرا قبل 24 ساعة على الأقل. قم بإعادة نشر الأصل إذا تم إلغاء ID التلفزيوني. لا تزال الصور المرسلة متاحة. قم بإرسال الروبوت (512 كوباً أقصى) و1-5 صور (1 ميغابايت لكل واحد)، PNG، JPEG أو WebP. استخدم upload_game_media مرة واحدة لكل ملف مع kind=logo أو الترويج و base64 خام في البيانات. إرسال الوثائق المترجمة إلى logo_upload و promotional_images:[{upload_id:...}]. بالنسبة إلى الصور الإعلانية الموجودة استخدام {id:...}. استخدم 1 - 3 قيمة الفئة المختلفة تماما كما هو موجه. اسم: ما يصل إلى 80 شخصاً؛ وصف: ما يزيد عن 4000. إعداد integration_confirmed=true فقط بعد اختبار، ثم إرسال prepare_game_publication.

قبل EACH نشر أو تحديث، الاتصال prepare_game_publication مع القائمة النهائية الكاملة. إرسال الـ owner_cid الحقيقي الكامل، game_name و game_url في الدردشة وتسأل: "تعليق هذه اللعبة تحت هذا CID؟". لا يكفي الصمت، أو تأكيد الموقع السابق أو إصدار سابق. ثم إرسال publish_game مع المجالات ذات الشكل المنطقي بالإضافة إلى confirmed_cid و confirmation_id. إذا انخفضت ، توقف. إذا تغيرت التفاصيل أو حسابك أو جلسة العمل، أو قد تنتهي تأكيد الدخول لمدة عشر دقائق، فاستعد وتطلب مرة أخرى. التحقق من المقرر ، game_id و مراجعة بعد نشرها.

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

CLI بديل (Node 20+): تحميل publisher.mjs و publish-example.mjs معا. وضع JSON أدناه بجانب الصور الخاصة بك، بدء IP العين والملفات، وإجراء الأوامر في الترتيب. إعداد CENACA_PUBLISH_STATE_DIR إلى مكتبة خاصة واحدة لكل لعبة خارج المخزون و webroot. يكتب الخطوة الرئيسية game-server.env هناك. تثبيتها على الوجهة الخلفية الموثوقة، واستكشاف التسجيل والتسجيل، ثم تغيير integration_confirmed إلى True قبل إرسال.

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

يفتح CLI المتصفح المفتوح على جهاز الكمبيوتر الذي يعمل به. انقر هنا فقط عند الحاجة. بالنسبة لشرك بعيد، استخدم المتصفح/MCP طريقة الحصول أعلاه في ملف متصفح المستخدم. بالنسبة إلى الدبلوم والرسالة، قم بإجراء مرة واحدة دون CID للحصول على السؤال؛ إرسالها في الشبكة وتنتظر. فقط بعد تأكيد التجديد مع CID المقبول بالكامل كأداة آخر. إذا فقدت الإجابة، فحص حالة الدبلوم أو get_integration_status قبل اتخاذ قرار بشأن ما إذا كان من الممكن إعادة تشغيلها.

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

## اتصال لعبة مستعمرة على Sites

نشر اللعبة في Sites. تسجيل أو اختيار نفسك Cenaca الديموقراطية في إعدادات الدبلوم المتخصّص من الموقع المُقرّر، أضف اسم محرك اللعبة الكامل دون https:// أو مسار. الحفاظ على تسجيلات DNS التي تم إصدارها لـ هذا الاسم المضيف.

في المناطق و DNSاختيار Configure DNS اتصل بنا Sites. تقييم اللوحات إلى The Sites المفاوضات : CNAME, TXT, TXT. في كل صفحة نسخ اسم المضيف إلى الصندوق اليمين والقدرة إلى الصنديد اليمين. إذا أظهر Sites فقط اثنين من الشوارع، يترك الخريطة الأخيرة. خذ ، ثم عاد إلى Sites وأكد أنك قد تم إضافة الملفات. فقط خطة إمكانية المساعدة تحتاج إلى URL الموقع المنشورة الأصلية.

بالنسبة لشركة، بدء جلسة إنشاء مع المجالات أدناه. تأكد من CID الكامل قبل التسجيل. إضافة اسم المضيف المسجل إلى هذا المشروع باستخدام اسم المؤلف Sites رابط أو إعدادات. إرسال validation_records دون تغيير إلى bind_game_domain. لاستبدال الهدف الحالي، استخدم prepare_sites_binding مع تلك الملفات، ويظهر CID، والخطط القديمة والجديدة للمالك، ثم إرسال الوثائق نفسها والتأكيد بعد التوافق. إعادة استخدام الشبكة ذات الصلة على retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

استطلاع كل 5 ثوان. مرة واحدة dns_ready هذا صحيح، ويؤكد DNS أرقام في Sites أو إعادة تشغيل حالة الهوية المخصصة هناك. انتظر HTTPS و state=ready، فتح اللعبة باستخدام URL الخاص، ثم اختر من أجل نشره. إذا كان مستمراً، قم بتحقق أسماء TXT الحقيقية، والأعلى والأعلى من مستوى شهادة المورد؛ استمر مع نفس المساحة. الحفاظ على الوثائق والتحقق من الطلب في backend موثوق به. لا يتم نشر القائمة عن طريق الحد من الهوية فقط. تحقق من CID بشكل منفصل قبل نشرها. عند إصدارها ، قم بإزالة اسم المضيف من موقعك أيضًا.

## الحصول على لعبة موجودة بعد انتقال الملكية

1. تحديد اللعبة الأصلية. في حساب المالك الجديد → ألعابي ، فتح Edit و نسخ UUID بعد #games/ من URL. تسجيل URL لعبة دقيقة ، ومفتاح ، ومركز ، ومستوى القائمة الحالية. نفس ID لعبة، والمنطقة، والهدف DNS وجمعات اللاعب تنتقل. يظل التسجيل المباشر على قيد الحياة، ويظل التسريع أو التسريع المتكرر في حالة وجوده. يتم إلغاء مفتاح اللعب للمالك السابق. AI بطاقات الدعم والمشاركة في جلسات اللعب. تحتاج إلى إرسال حسابات المزود، والرقم المصرفي، والمواصفات الخاصة باللعبة، وإمكانية الوصول إليها بشكل منفصل.

2. بدء إمكانية إنشاء إمكانيات جديدة لـ UUID. لـ Domain_Mode_Existing ، استخدم domain_mode="existing" وملفها الحالي. إلغاء server_ip لـ domain الذي يتم تصنيفه بالفعل. توفير البوابة فقط لموقع HTTPS غير القياسي. بالنسبة إلى قائمة التراث المعمول بها على مستودع خارجي ، أضف game_id و game_url المتوفرة بالطبع دون مسمى ممارس. استبدال جميع قيمة العينين أدناه. فتح verification_url الحقيقي في ملف متصفح المتصفح الجديد والبحث عن CID الكامل الذي يظهر هناك.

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

3. في نفس المهمة التي تم تسجيلها في المتصفح ، احصل على browser_receipt من تفاصيل اتصال العميل. إرسالها بشكل خاص باستخدام المجموع device_code إلى finish_creator_authorization. إن النتيجة المتوقعة تعني الانتظار على المسافة المرسلة (عادةً 5 ثانية) ، والعمل ينتهي بعد 10 دقائق. على التوافق استخدام access_token كملف get_publishing_context. المقارنة owner_cid, game_id, game_url وأيضًا، بالنسبة لـ Domain Managed، Domain.game و Domain.state (معدل). عرض الكامل CID و لعبة للمستخدم وتأكيد المودع المطلوب قبل التغيير من الوثائق. إذا كان أي شيء مختلف، توقف وتفتح مهمة جديدة مع الحساب الصحيح. إعادة التأشيرة بعد انتهاء تقييم التقييم (ساعة واحدة) أو إلغاء التسجيل في المتصفح.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. في الوجهة الخلفية الموثوقة ، قم بتحقق server_key_configured. إذا كان فاسدًا ، ادعى issue_game_server_key مع rotate=false مرة واحدة. إعطاء العودة server_key شخصياً مثل CENACA_GAME_KEY إلى جانب الأصل CENACA_GAME_ID، تحديث كل استطلاع لعبة ورفع خدمة جديدة. الحفاظ على قاعدة بيانات الأوامر والمتطلبات الموجودة. يتم العودة المفتاح فقط عند إرسالها. إذا كنت قد تم تصميمها بالفعل ، فيمكنك استخدام مفتاح المستخدم الجديد الذي يتم تثبيته. إذا لم يكن هناك، أو فقدت، أو إلغاء رد الإرسال في الوقت المناسب، اقرأ على وجه التحديد وتطلب من المالك قبل تحويل = الحقيقة؛ تحول يمنع جلسات اللعب النشطة. الحفاظ على المفاتيح والطباعة والمستندات من الدردشة، وشركات المستخدم، وGit ورسائل. إذا لم يكن لديك مالك الوصول إلى مستودع اللعبة، فإن تقارير أن تثبيت backend هو في انتظار.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

خيار CLI على جهاز الكمبيوتر الشخصي الجديد: استخدم الأرقام في مثال Start ك handover.json. استخدم CENACA_PUBLISH_STATE_DIR الخاص الجديد خارج المشروع والخلفية على شبكة الإنترنت. مع publisher.mjs و publish-example.mjs معا ، قم بتأمين إجراء ، ثم حالة. بعد تأكيد CID ، قم بتشغيل مفتاح فقط عندما يكون server_key_configured فاسدًا. تثبيت game-server.env الخاص الذي ينتج عنه في الخلفية المسموح بها؛ استمر مع الخطوة 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. تحقق من URL لعبة عامة. استخدم تسجيل مستخدم جديد، تبادل الكود الجديد مع المفتاح الجديد من خلال /developer/v1/access/exchangeثم اتصل بنا /developer/v1/access/verify. تحقق من ID لعبة، CID اللاعب و الموجة المسموح بها. بالنسبة للعبة المدفوعة ، تأكد من أن شراء موجود يحافظ على الوصول ويظل الحساب غير المدفوع مغلقًا. حيث يتم استخدام الشحن ، اتبع جزء الدفع مع أوامر الاختبار فقط ؛ تحقق من البحث عن أوامر وإرسال المساعدة دون توفير العناصر الحقيقية أو إرسال الأموال. اقرأ في النهاية get_integration_status وتأكد من حالة التسجيل المتوقع. إرسال ID لعبة ، CID ، URL ، التحقيقات المقررة و أي شيء غير مؤهل. server_key_configured=true فقط يثبت منصة إصدار مفتاح.

إذا أردت إعطاء التأشيرة 401/403 ، فحصل على CID المقبول، ووصف وظيفة ومدتها الزمنية. للحصول على 404/409 تحقق من رقم UUID الأصلي، والقبعة، والـ URL، والبوابة، والملكية في ألعابي وبلدات و DNS. إذا فشل HTTPS، قم بتحقق من الهدف DNS الحالي والشهادة وخدمة اللعبة قبل تغيير أي شيء. لا تحتاج إلى تسجيل الدبلوم أو إدراج الصور أو publish_game. الحفاظ على حالة التخطيط أو الموقف المتكرر واستخدام قناة الدعم لتخطيط. إذا سأل المالك الجديد بشكل منفصل عن التغيير و نشر القائمة، اتبع جزء الإصدار واحصل على تأكيد جديد لهذا العمل.

## لعبة Login و Access

استخدم gateway.mjs مع gateway-nginx.conf، أو تنفيذ نفس التحقق في خزانتك الخلفية. التكوين GAME_URL إلى المجلد الحقيقي HTTPS URL, CENACA_GAME_ID و CENACA_GAME_KEY على المورد . اتصل بـ Gateway و Game Backend إلى loopback. حماية صفحات الألعاب، وتكنولوجيا API، والموارد، والتنزيلات الخيارات الثنائية في المصدر. يجب أن يتم استبدال HTTPS Public Proxy إلى عنوانات الهوية المستديرة. الحفاظ على الكوكيز Host-only، HttpOnly و Secure.

لكل تسجيل الدخول إنشاء حالة جديدة متصلة بالبرنامج و S256 PKCE verifier/challenge. إرسال المتصفح إلى /authorize. على /cenaca/callback مقارنة المستوى وتبادل الكود الوحيد والمؤشر على المورد. تحقق من توقيع الوصول للعبة المطلوبة و CID الحالي على الطلبات المحمية. تسمح للعب فقط عندما يسمح = الحقيقة. يتطلب جلسة غير معتمدة أو قد تنتهي إدخالها؛ لعبة محمولة تتطلب من اللاعب فتحها على Cenaca. لا تثق أبدًا بموضوع، CID أو علامة النجاح التي توفرها المتصفح.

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

## الشحنات، الملفات والامتثال

يجب أن تتم مدفوعات اللاعبين بالأموال الحقيقية عبر خدمة Cenaca Checkout الرسمية. ويُحظر على مشغّل اللعبة (المنشئ) تحصيل مدفوعات خاصة أو توجيه اللاعبين للتحويل المباشر إلى محفظة أو استخدام قنوات تحصيل خارجية أو تجاوز الخدمة الرسمية بأي وسيلة أخرى.

توقيع تسجيل الدخول بالمحفظة يثبت هويتك فقط. راجع اللعبة والمنتج والمبلغ في صفحة دفع Cenaca الرسمية وأكّد كل عملية بكلمة مرور الأمان. يُخصم المبلغ من رصيد CID الحالي المتاح.

في الألعاب التي تتيح السحب، إذا أردت سحب أموالك فعليك تقديم طلب السحب خلال 24 ساعة من تأكيد كل عملية شحن لرصيدك داخل اللعبة. تُقبل الطلبات المتأخرة أيضًا، لكن Cenaca لا تضمن سرعة معالجة أي نزاع ينشأ عنها. يمكن للاعبين شحن رصيد اللعبة عبر صفحة الدفع الرسمية في Cenaca. إذا كانت اللعبة تدعم السحب، فعلى المنشئ بدء الدفع فور تقديم اللاعب طلب السحب وضمان وصول كامل المبلغ إلى رصيد Cenaca المرتبط بمعرّف CID للاعب خلال 24 ساعة من الطلب الأصلي. لا تكفي الموافقة أو بث المعاملة، ولا يمدد انتظار تسوية المنصة هذه المهلة. لكل عملية شحن مهلة مستقلة لا تبدأ من جديد عند شحن الرصيد لاحقًا. تأخّر طلب السحب لا يعفي المبدع من الدفع ولا يمدّد مهلة الاعتراض المعتادة على الطلب، وهي 72 ساعة من تأكيد الدفع. إذا انتهت المهلة، فتواصل مع الدعم وأرفق رقم الطلب.

لا يجوز للمبدع تأخير الدفع بانتظار التسوية أو بسبب نقص الأموال. ولا يجوز اشتراط شحن الرصيد أو إيداع مبلغ ضمان أو دفع رسوم رفع التجميد للسماح بالسحب.

تحقق من معرّف CID للمستلم واستخدم عنوان إيداعه الثابت الحالي على الشبكة المختارة. تحقق من صافي المبلغ بعد رسوم Relay. لا يُسقط التحويل لعنوان خاطئ الالتزام بالدفع، ويتحمل المنشئ الخسائر وتكاليف الاسترداد.

استعلم عن CID مجددًا قبل الدفع. تحدد tokens في كل شبكة الرموز المقبولة وتحدد settlementToken الرمز المضاف بعد الرسوم. تحتفظ العناوين القديمة برمزها الأصلي. راجع الدفع عند تغير العنوان أو الرمز، وطابق التحويلات المرسلة قبل إعادة المحاولة.

عند سحب اللاعب، يجب على المنشئ طلب عناوين Relay برمز CID الموثق والدفع من محفظته الخارجية الخاصة. احتفظ برقم السحب والشبكة والعنوانين والمبلغ وبصمة المعاملة. يُحتسب الصافي المستلم فقط. عند شكوى عدم الاستلام تُعتبر الطرق الأخرى عدم دفع.

يجب إتمام كل دفعة في علامة تبويب جديدة لصفحة Cenaca Checkout، مع إبقاء اللعبة مفتوحة. إذا حظر المتصفح الفتح، اعرض رابطاً مع target="_blank" وrel="noopener noreferrer". تحقق من الدفع على الخادم قبل التسليم.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

عند كل شراء لعبة أو عنصر داخلها، وجّه اللاعب إلى checkout_url الكامل الذي أُعيد لهذا الطلب. صفحة الدفع المستقلة هي https://game.cenaca.com/checkout. يأتي معرّف الطلب بعد # ويفتح رمز QR الطلب نفسه.

استخدم sdk.mjs و Node 24+ example.mjs المستخدم. قم بتحديد CENACA_ORDERS_DB إلى مسار كامل على المحتوى الخاص بالخزينة المستمرة. السعر والمنتج يأتي من قوائم المورد الخاص بك. يظل order_ref و CID اللاعب المتوقع، والألعاب، والمنتج والمبلغ قبل إنشاء النظام. يجب أن يتم إعادة استخدام order_ref لعملية الشراء نفسها. إرسال اللاعب إلى checkout_url المرسلة للتحقق في Cenaca. استخدم رصيد Cenaca مع currency بقيمة USD وست منازل عشرية كحد أقصى. يُحظر على الألعاب طلب كلمة مرور الأمان أو المفتاح الخاص.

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

استعلم عن الإيصال من الخادم. طابق id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose مع سجل الشراء الدائم. لمبلغ 1.50 USD توقّع amount_micros="1500000". لا تسلّم عناصر فعلية إلا عند تحقق status=paid, purpose=item, test_mode=false. استخدم معرّف إيصال فريدًا وثبّت تعديل المخزون والتسليم في معاملة واحدة. عند pending/processing واصل التحقق في الخلفية حتى بعد إغلاق المتصفح. عند expired/cancelled لا تسلّم شيئًا. لا تثق أبدًا بعنوان URL للعودة. سلّم فور تأكيد الدفع بصرف النظر عن تسوية مستحقات المنشئ.

للحصول على نشر مادي، اختر المساحة المكتوبة، فتح مفتاح سرور في شكل القائمة، إنشاء مفتاح وتثبيتها على خزانتك الخلفية. هذا يخلق مشروعًا خاصًا، ويستخدم إعادة فتح المجال نفس ID لعبة. للرسائل المساعدة، استخدم issue_game_server_key بعد اختيار المساحة. اختبار الشراء من جلسة مشروع المالك. الملاحظة التالية: Exposes GET /player, POST /shop/checkout مع {"sku":"map-pack"} ، و POST /shop/status خلف البوابة إرسال طلبات من نفس المصدر من صفحة اللعبة. استخدم checkout_url المرسلة في المتصفح وفتح اللعبة مرة أخرى للتوافق. يجب أن يترك ملف الاختبار المدفوع owns_map_pack false.

حدّد الأسعار بعملة USD. يُخصم الرمز الثانوي أولًا ثم الأساسي عند الحاجة. تتم التسوية بالكميات المدفوعة فعليًا من USDT وUSDC. توزّع الغرامات ورسوم الشبكة بالتناسب قبل احتساب رسوم الخدمة. لا تُعوّض فروق الصرف.

عند قبول الدفع من الرصيد، يرتبط الطلب بمعرّف CID للمنشئ الأصلي. بعد نقل اللعبة، تعود إيرادات الطلبات الجديدة فقط إلى المالك الجديد.

الرسم القياسي 10% والمخفض حاليًا 5%. تُخصم الغرامة ثم رسوم الشبكة (بحد أدنى 0.50 USD)، وتُطبق نسبة الطلب المثبتة على الباقي.

يُودَع صافي إيرادات المنشئ بعملة USDT/USDC في حساب Solana PDA المرتبط بهذا المعرّف. تبدأ فترة مراقبة مستقلة مدتها 72 ساعة لكل طلب عادي عند تأكيد الدفع. يتوقف العد عند الاعتراض أو التجميد اليدوي حتى رفع جميع القيود. تدخل الطلبات المميزة قائمة التسوية فور تأكيد الدفع.

إذا كان الرصيد بعد الغرامة موجبًا وأقل من رسم الشبكة، يُحوّل كله تبرعًا إلى عنوان رسوم الشبكة. لا تُخصم رسوم خدمة ولا يتلقى المنشئ أي مبلغ. عند التساوي تتم التسوية العادية.

## دمج السحب ومعالجة الشكاوى عند التأخر

في الألعاب التي تتيح السحب، إذا أردت سحب أموالك فعليك تقديم طلب السحب خلال 24 ساعة من تأكيد كل عملية شحن لرصيدك داخل اللعبة. تُقبل الطلبات المتأخرة أيضًا، لكن Cenaca لا تضمن سرعة معالجة أي نزاع ينشأ عنها. يمكن للاعبين شحن رصيد اللعبة عبر صفحة الدفع الرسمية في Cenaca. إذا كانت اللعبة تدعم السحب، فعلى المنشئ بدء الدفع فور تقديم اللاعب طلب السحب وضمان وصول كامل المبلغ إلى رصيد Cenaca المرتبط بمعرّف CID للاعب خلال 24 ساعة من الطلب الأصلي. لا تكفي الموافقة أو بث المعاملة، ولا يمدد انتظار تسوية المنصة هذه المهلة. لكل عملية شحن مهلة مستقلة لا تبدأ من جديد عند شحن الرصيد لاحقًا. تأخّر طلب السحب لا يعفي المبدع من الدفع ولا يمدّد مهلة الاعتراض المعتادة على الطلب، وهي 72 ساعة من تأكيد الدفع. إذا انتهت المهلة، فتواصل مع الدعم وأرفق رقم الطلب.

لا يجوز للمبدع تأخير الدفع بانتظار التسوية أو بسبب نقص الأموال. ولا يجوز اشتراط شحن الرصيد أو إيداع مبلغ ضمان أو دفع رسوم رفع التجميد للسماح بالسحب.

قدّم اعتراضك من سجل الإنفاق خلال 72 ساعة من تأكيد الدفع، حتى عند التسوية الفورية. يوقف التجميد مؤقتًا عداد التسوية العادية ولا يمدد مهلة الاعتراض. بعد انتهاء المهلة تواصل مع الدعم برقم الطلب. تظل حقوقك القانونية محفوظة.

إذا لم يصلك كامل المبلغ من مشغّل اللعبة خلال 24 ساعة من تقديم طلب السحب، فاعترض فوراً لدى Cenaca. من مركز الحساب افتح سجل الإنفاق واختر طلب الشحن المعني ثم الاعتراض على الطلب. اكتب السبب ووقت الطلب ومنطقته الزمنية والمبلغ والشبكة ورقم السحب إن توفر.

قبل إضافة الرصيد، تحقّق على الخادم من game وbuyer_cid وorder_ref وitem وamount_micros واشترط currency=USD وpurpose=item وstatus=paid وtest_mode=false. سجّل الطلب وأضف الرصيد مرة واحدة. عند السحب احجز المبلغ في عملية ذرية وسجّل وقت الطلب الأصلي والرصيد والمبلغ والشبكة ومعرّف CID المتحقق منه وعنوان Relay. أعد استخدام المعرّف دون تكرار الدفع أو إعادة بدء مهلة 24 ساعة.

ميّز بين الطلب والمعالجة والوصول. احفظ مرجع المعاملة عند البث وافحص الأصل أولاً عند انتهاء الانتظار. لا تسجل الدفع إلا بعد التأكيد النهائي ومطابقة الشبكة والرمز والمبلغ الواصل والوجهة. إذا تأكد الفشل بلا دفع فحرر الحجز في سجل قابل للتدقيق أو تابع الطلب الأصلي بأمان. أبق الحالات المجهولة للمطابقة. الصندوق لتحصيل دفع اللاعب والمنشئ يدفع السحب من ماله. دفعة تسوية المنشئ لا تثبت وصول مبلغ اللاعب.

تحقق من معرّف CID للمستلم واستخدم عنوان إيداعه الثابت الحالي على الشبكة المختارة. تحقق من صافي المبلغ بعد رسوم Relay. لا يُسقط التحويل لعنوان خاطئ الالتزام بالدفع، ويتحمل المنشئ الخسائر وتكاليف الاسترداد.

استعلم عن CID مجددًا قبل الدفع. تحدد tokens في كل شبكة الرموز المقبولة وتحدد settlementToken الرمز المضاف بعد الرسوم. تحتفظ العناوين القديمة برمزها الأصلي. راجع الدفع عند تغير العنوان أو الرمز، وطابق التحويلات المرسلة قبل إعادة المحاولة.

عند سحب اللاعب، يجب على المنشئ طلب عناوين Relay برمز CID الموثق والدفع من محفظته الخارجية الخاصة. احتفظ برقم السحب والشبكة والعنوانين والمبلغ وبصمة المعاملة. يُحتسب الصافي المستلم فقط. عند شكوى عدم الاستلام تُعتبر الطرق الأخرى عدم دفع.

يمكن ربط عنوان المحفظة وCID بالتحويلات العامة والملفات والمنشورات. اختصار العنوان لا يخفي الهوية. يمكن لأي منشئ استخدام أي معرّف CID كامل لعرض عناوين الإيداع الثابتة للدفع وحل النزاعات دون طلب سابق أو جلسة نشطة. لا يعرض الاستعلام محفظة الدخول أو البريد أو الرصيد. يجب توضيح الغرض قبل المشاركة. يحد الخلف من الوصول للسجلات السابقة ولا يستخدمها لتسويق غير مرتبط.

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

لمطابقة المدفوعات يمكن للمبدع الذي يحدد CID وعنوان المرسل والشبكة والعملة والمبلغ المرسل بدقة الاطلاع على معرّفات تحويلات Relay المطابقة وأوقاتها وحالاتها وصافي المبالغ المؤكد إيداعها. لا يكشف البحث الرصيد أو بيانات الدخول.

أدخل المبلغ قبل الرسوم. اترك txHash للحصول على كل النتائج أو أدخل معرّف المعاملة على شبكة الإرسال لعرضها وحدها. لا يؤكد الوصول إلا credited. تحقق من العملة وصافي المبلغ المستحق. احتسب كل معرّف على الشبكة نفسها مرة واحدة فقط. تأخر النتائج أو خلوها لا يثبت فشل الدفع. تحقق قبل إعادة الإرسال.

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

اختبر ببيانات معزولة الإيصال والنقر المكررين وإعادة التشغيل بعد البث والوصول الجزئي والشبكة أو الوجهة الخطأ وعدم الوصول خلال 24 ساعة. تحقق من الأرصدة وعدم الدفع مرتين والحالة المعروضة. أظهر مسار الاعتراض عند التأخر ووفر إيصال الطلب حتى دون تجزئة. اذكر الوقت الأصلي ومنطقته ومعرفي الطلب والسحب والمبلغ المتوقع والشبكة. استبعد أسرار الخادم والمحفظة وسجلات اللاعبين الآخرين.

إذا شمل السحب عدة طلبات شحن فاذكر أرقامها واعترض على كل طلب تريد تعليق تسويته. إذا تعذر الدخول أو العثور على الطلب أو ظهر دليل جديد بعد القرار، فاتصل فوراً بمركز المساعدة وأرسل CID واسم اللعبة والأدلة بشكل خاص. يمكنك الإبلاغ دون تجزئة للمعاملة. لا تنشر المفاتيح أو عبارات الاسترداد أو الرموز أو البيانات الشخصية غير المحجوبة.

## ألعاب المقامرة والجوائز وسحوبات اللاعبين

يجوز لجميع المبدعين نشر ألعاب المقامرة دون امتيازات خاصة. لا يجوز لـ Cenaca أو للمبدعين إتاحة هذه الألعاب أو الترويج لها إلا حيث يسمح القانون بذلك وبعد الحصول على التراخيص اللازمة. ويلتزم الطرفان بقوانين أماكن التشغيل وأماكن وجود اللاعبين.

قبل أن يراهن اللاعبون، انشر بوضوح قواعد اللعبة كاملة وأنواع الرهانات وحدودها الدنيا والعليا ومضاعفات العائد لكل رهان واحتمالات كل نتيجة واحتمالات الفوز وطريقة حسابها وشروط الفوز والخسارة والتعادل وطريقة حساب الجوائز وتوزيعها ونسبة العائد النظري للاعب (RTP) عند انطباقها وجميع الرسوم وشروط التسوية والسحب. وضّح كيفية التعامل مع الانقطاعات والأخطاء والإلغاءات والنزاعات. أتِح الاطلاع على القواعد طوال فترة اللعب.

إذا تغيّرت الاحتمالات تبعًا لتصرفات اللاعب أو البيانات المباشرة أو عوامل أخرى، فبيّن العوامل المؤثرة وطريقة الحساب. ميّز القيم التقديرية بوضوح ولا تعرضها كاحتمالات دقيقة.

يجب أن تسير اللعبة وفق القواعد المنشورة. يُحظر تقديم معلومات مضللة عن مضاعفات العائد أو الاحتمالات أو نسبة العائد للاعب، والتلاعب بالنتائج أو الأرقام العشوائية، وتغيير فرص الفوز سرًا بحسب هوية اللاعب أو رصيده أو نتائجه السابقة أو إيداعاته. لا يجوز تعديل مضاعفات العائد أو شروط الفوز أو التسوية للرهانات المقبولة. ويُحظر اختلاق لاعبين أو سجلات فوز أو معاملات، وإخفاء شروط تؤثر في المبالغ المستحقة، والوعد بربح مضمون أو بضمان رأس المال أو بعوائد بلا مخاطر.

نبّه اللاعبين بوضوح إلى احتمال خسارة كامل الرهان. يُمنع تقديم خدمات المقامرة لمن هم دون 25 عامًا أو دون السن القانونية المحلية إن كانت أعلى. لا تشجّع الاقتراض للمراهنة أو محاولة تعويض الخسائر بمزيد من الرهانات أو الإفراط في الإنفاق.

احتفظ لكل رهان بنسخة القواعد السارية ومضاعفات العائد وبيانات الاحتمالات المعلنة والمبلغ الذي وافق عليه اللاعب ومصدر النتيجة وطريقة حساب المبلغ المستحق. راجع حالات انقطاع الاتصال والتعادل والإلغاء والنزاع وفق القواعد المعروضة قبل الرهان. لا تفرض رسومًا بأثر رجعي.

يجب أن تتم مدفوعات اللاعبين بالأموال الحقيقية عبر خدمة Cenaca Checkout الرسمية. ويُحظر على مشغّل اللعبة (المنشئ) تحصيل مدفوعات خاصة أو توجيه اللاعبين للتحويل المباشر إلى محفظة أو استخدام قنوات تحصيل خارجية أو تجاوز الخدمة الرسمية بأي وسيلة أخرى.

خصّص أموالًا كافية لتغطية الجوائز قبل قبول الرهانات أو طلبات المشاركة. بعد التحقّق من النتائج، يمكن إضافة الجوائز إلى أرصدة اللاعبين داخل اللعبة وفق القواعد المنشورة. لا يلزم التحويل التلقائي عند انتهاء اللعبة. لا تؤخّر فترة المراقبة البالغة 72 ساعة للطلبات العادية عمليات السحب.

في الألعاب التي تتيح السحب، إذا أردت سحب أموالك فعليك تقديم طلب السحب خلال 24 ساعة من تأكيد كل عملية شحن لرصيدك داخل اللعبة. تُقبل الطلبات المتأخرة أيضًا، لكن Cenaca لا تضمن سرعة معالجة أي نزاع ينشأ عنها. يمكن للاعبين شحن رصيد اللعبة عبر صفحة الدفع الرسمية في Cenaca. إذا كانت اللعبة تدعم السحب، فعلى المنشئ بدء الدفع فور تقديم اللاعب طلب السحب وضمان وصول كامل المبلغ إلى رصيد Cenaca المرتبط بمعرّف CID للاعب خلال 24 ساعة من الطلب الأصلي. لا تكفي الموافقة أو بث المعاملة، ولا يمدد انتظار تسوية المنصة هذه المهلة. لكل عملية شحن مهلة مستقلة لا تبدأ من جديد عند شحن الرصيد لاحقًا. تأخّر طلب السحب لا يعفي المبدع من الدفع ولا يمدّد مهلة الاعتراض المعتادة على الطلب، وهي 72 ساعة من تأكيد الدفع. إذا انتهت المهلة، فتواصل مع الدعم وأرفق رقم الطلب.

لا يجوز للمبدع تأخير الدفع بانتظار التسوية أو بسبب نقص الأموال. ولا يجوز اشتراط شحن الرصيد أو إيداع مبلغ ضمان أو دفع رسوم رفع التجميد للسماح بالسحب.

تحقق من معرّف CID للمستلم واستخدم عنوان إيداعه الثابت الحالي على الشبكة المختارة. تحقق من صافي المبلغ بعد رسوم Relay. لا يُسقط التحويل لعنوان خاطئ الالتزام بالدفع، ويتحمل المنشئ الخسائر وتكاليف الاسترداد.

استعلم عن CID مجددًا قبل الدفع. تحدد tokens في كل شبكة الرموز المقبولة وتحدد settlementToken الرمز المضاف بعد الرسوم. تحتفظ العناوين القديمة برمزها الأصلي. راجع الدفع عند تغير العنوان أو الرمز، وطابق التحويلات المرسلة قبل إعادة المحاولة.

عند سحب اللاعب، يجب على المنشئ طلب عناوين Relay برمز CID الموثق والدفع من محفظته الخارجية الخاصة. احتفظ برقم السحب والشبكة والعنوانين والمبلغ وبصمة المعاملة. يُحتسب الصافي المستلم فقط. عند شكوى عدم الاستلام تُعتبر الطرق الأخرى عدم دفع.

قبل إضافة الرصيد، تحقّق على الخادم من game وbuyer_cid وorder_ref وitem وamount_micros واشترط currency=USD وpurpose=item وstatus=paid وtest_mode=false. سجّل الطلب وأضف الرصيد مرة واحدة. عند السحب احجز المبلغ في عملية ذرية وسجّل وقت الطلب الأصلي والرصيد والمبلغ والشبكة ومعرّف CID المتحقق منه وعنوان Relay. أعد استخدام المعرّف دون تكرار الدفع أو إعادة بدء مهلة 24 ساعة.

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

ميّز بين الطلب والمعالجة والوصول. احفظ مرجع المعاملة عند البث وافحص الأصل أولاً عند انتهاء الانتظار. لا تسجل الدفع إلا بعد التأكيد النهائي ومطابقة الشبكة والرمز والمبلغ الواصل والوجهة. إذا تأكد الفشل بلا دفع فحرر الحجز في سجل قابل للتدقيق أو تابع الطلب الأصلي بأمان. أبق الحالات المجهولة للمطابقة. الصندوق لتحصيل دفع اللاعب والمنشئ يدفع السحب من ماله. دفعة تسوية المنشئ لا تثبت وصول مبلغ اللاعب.

## حل المشكلات والتحقق من

قد تتضمن استجابة JSON-RPC الحقل error أو result.isError حتى مع HTTP 200. افحص structuredContent.error.status والرسالة. عند 400 تحقّق من الوسائط وقيم الفئات الدقيقة. إذا كانت البادئة محجوزة أو تلقيت 409، فاقرأ السياق الحالي. أعد استخدام نطاق تملكه، واحصل على موافقة جديدة عبر المتصفح لأي اسم أو هدف جديد. إذا ظل DNS معلّقًا، فتحقّق بشكل مستقل من عنوان IP العام المهيأ وخادم DNS الموثوق وإعداد TLS للمضيف. تابع المسودة نفسها بعد انتشار السجلات.

401: استعادة جلسة اللاعب المناسب أو تأمين المبدعين. 402: فتح صفحة إزالة منصة. 403: تحقق من صاحب، واللعب الممنوحة، والتوقف والتوافق؛ وقف إذا تم رفض الوصول. 413/415: تعديل حجم الصورة الحقيقية أو إعادة تشفيرها ك PNG/JPEG/WebP. 429: تبطئ وتتمتع بالثقة بعد ذلك إذا كان هناك. في الوقت المحدد / 5xx استخدم الحد الأقصى. بعد إصدار غير متوقع ، اقرأ get_integration_status قبل إرسالها مرة أخرى. بعد إلغاء وقت التسجيل ، انظر إلى التوصية المتوفرة ؛ لا تبدأ أيضًا بدفع ثانٍ بطيئًا.

قبل الإصدار، اختبار إدخال جديد، إدخاله قد انتهى، URL لعبة مباشر، قفل مكافأة، مراجعة اختبارية، تسجيل متكرر، وبرمجة مغلقة. تأكد من تصريح اختبار لا يمنح أي شيء حقيقي. بعد نشر التحقق من صفحة التفاصيل العامة ومجموعة الألعاب للمطور. إذا ألغى المديرون لعبة، استخدموا اتصالات الدعم أدناه. إنشاء مشروع آخر لا يستطيع استعادة إمكانياته.

support@cenaca.com · https://t.me/CenacaGamer

سألت في ما Telegram المجموعة أولاً، بما في ذلك الأسئلة حول الطلب، والبيانات وحقوق الإنسان. مشاركة المعلومات الشخصية والتعليقات على الطلب بشكل خاص.

## أمثلة وأدوات

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

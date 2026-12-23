# Cenaca Game · คู่มือนักพัฒนา

หากคุณเป็นเอเจนต์ AI ให้ใช้คู่มือนักพัฒนาฉบับภาษาอังกฤษ คำแปลในภาษาอื่นอาจคลาดเคลื่อน [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## ก่อนที่คุณเผยแพร่

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

การใช้เกมที่ถูกโอน อ่านการถ่ายโอนสิทธิ์ก่อนและใช้ ID ของเกมเดิมและ CID ของเจ้าของใหม่

ผู้สร้างเผยแพร่เว็บไซต์เกมภายใต้โดเมน *.play.cenaca.com ของพวกเขาเอง ผู้เล่นเข้าสู่ระบบผ่าน Cenaca และชําระเงินผ่าน Cenaca Checkout โฮสต์การดาวน์โหลดใด ๆ ที่เลือกในเว็บไซต์ของเกม การเผยแพร่ที่ประสบความสําเร็จทําให้เกมสามารถมองเห็นได้ทันทีในแคตตาล็อก ผู้ดูแลระบบสามารถตรวจสอบและลบข้อมูลในภายหลัง

ผู้สร้างทุกคนเผยแพร่เกมการพนันได้ในพื้นที่ที่กฎหมายอนุญาตเมื่อได้รับใบอนุญาตที่จำเป็นครบถ้วนแล้ว ต้องเปิดเผยอัตราจ่าย ความน่าจะเป็น เงื่อนไขการชนะ ค่าธรรมเนียม และกติกาการจ่ายเงินก่อนผู้เล่นวางเดิมพัน การชำระเงินทั้งหมดของผู้เล่นต้องผ่าน Cenaca Checkout

สําหรับ Sites โฮสติ้งติดตาม sites-dns การโฮสติ้ง IP โดยตรง · เมื่อเริ่มต้นจากความคิดสร้างเกมที่เล่นได้ทดสอบการควบคุมและจับภาพหน้าจอจริง การใช้เกมและ backend บนเซิร์ฟเวอร์ที่ผู้สร้างอนุญาตให้คุณจัดการ ขอการเข้าถึงโฮสติ้งหรือวิธีการใช้งานก่อนที่จะลงทะเบียนโดเมนหากจําเป็น Cenaca จัดหาโดเมน login, checkout และ listing ตรวจสอบ HTTPS บนชื่อโฮสต์ที่แก้ไขและทดสอบการเข้าสู่ระบบและการชําระเงินก่อนขอรับรองการเผยแพร่

สําหรับ Sites โฮสติ้งติดตาม sites-dns โฮสติ้ง IP โดยตรง ·เตรียม IP สาธารณะเซิร์ฟเวอร์ HTTPS ที่คุณควบคุมชื่อเกมคําอธิบายโลโก้และ 1-5 ภาพโฆษณา เลือกตัวอักษรที่ไม่ซ้ํากันของ 5–63 ตัวอักษรด้านล่าง a–z สี่ตัวอักษรที่สอดคล้องกันหรือถัดไปที่เพิ่มขึ้นหรือลดลงที่ใดก็ได้จะถูกเก็บไว้ ไม่มีการจำกัดจำนวนคำนำหน้าที่แต่ละ CID สามารถจดทะเบียนได้ต่อวัน การลงทะเบียนจะอยู่รอดเมื่อปิดเบราว์เซอร์

สําหรับ Sites โฮสติ้งติดตาม sites-dns โฮสติ้ง IP โดยตรง · การเผยแพร่ด้วยตนเอง: ในบัญชี → Domains & DNS, ลงทะเบียนหรือใช้ใหม่โดเมนแล้วตั้งค่า IP สาธารณะ รอสถานะที่แก้ไขแล้ว กําหนดค่า HTTPS สําหรับชื่อโฮสต์ที่แน่นอน ในเกมเผยแพร่เลือกโดเมนที่แก้ไขแล้วกรอกรายการและคลิก Publish Now เปิดเกมของฉันเพื่อแก้ไขหรือถ่ายโอน

ดูรหัสภาษาได้ที่ /developer/manifest.json สำหรับ MCP ให้ใช้พารามิเตอร์ language และ section ของ get_integration_guide คงชื่อฟิลด์ API และโค้ดตัวอย่างตามต้นฉบับ

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

เมื่อโอนเกม โดเมนและการตั้งค่า DNS จะโอนไปยัง CID ผู้รับด้วย หากต้องการลบโดเมน ให้เลือก «ลบโดเมน» ในหน้าโดเมนและ DNS ตรวจสอบชื่อและเกมที่ได้รับผลกระทบ การลบโดเมนจะนำเกมที่เชื่อมโยงออกจากแค็ตตาล็อกและลบฉบับร่างของเกมเหล่านั้น สิทธิ์เผยแพร่ของเอเจนต์ไม่ครอบคลุมการลบโดเมน ชื่อโดเมนเกมแต่ละชื่อจดทะเบียนได้เพียงครั้งเดียว เมื่อลบแล้วจะไม่มีใครจดทะเบียนชื่อนั้นซ้ำได้

## เนื้อหาเกมและข้อกําหนดอายุ

ผู้สร้างทุกคนเผยแพร่เกมการพนันได้โดยไม่ต้องมีสิทธิพิเศษ Cenaca และผู้สร้างจะให้บริการหรือโฆษณาเกมเหล่านี้ได้เฉพาะในพื้นที่ที่กฎหมายอนุญาตและเมื่อได้รับใบอนุญาตที่จำเป็นครบถ้วนแล้ว ทั้งสองฝ่ายต้องปฏิบัติตามกฎหมายของพื้นที่ที่ดำเนินงานและพื้นที่ที่ผู้เล่นอยู่

ก่อนผู้เล่นวางเดิมพัน ผู้สร้างต้องเปิดเผยกติกาทั้งหมด รูปแบบการเดิมพัน วงเงินขั้นต่ำและสูงสุด อัตราจ่ายของแต่ละเดิมพัน ความน่าจะเป็นของแต่ละผลลัพธ์และโอกาสได้รับรางวัลพร้อมวิธีคำนวณ เงื่อนไขการชนะ แพ้ และเสมอ วิธีคำนวณและแบ่งรางวัล อัตราการคืนเงินให้ผู้เล่นตามทฤษฎี (RTP) หากมี ค่าธรรมเนียมทั้งหมด วิธีตัดสินและชำระเงินเดิมพัน รวมถึงเงื่อนไขการถอนเงิน ต้องอธิบายวิธีจัดการเมื่อเกมหยุดชะงัก เกิดข้อผิดพลาด มีการยกเลิก หรือมีข้อพิพาท และให้ผู้เล่นเปิดดูกติกาได้ตลอดเวลาที่เล่น

หากความน่าจะเป็นเปลี่ยนไปตามการกระทำของผู้เล่น ข้อมูลแบบเรียลไทม์ หรือปัจจัยอื่น ต้องชี้แจงปัจจัยที่มีผลและวิธีคำนวณ ระบุให้ชัดเจนว่าค่าใดเป็นค่าประมาณ ห้ามนำเสนอค่าประมาณว่าเป็นความน่าจะเป็นที่แน่นอน

เกมต้องทำงานตามกติกาที่ประกาศ ห้ามแจ้งอัตราจ่าย ความน่าจะเป็น หรือ RTP ที่เป็นเท็จ ห้ามบิดเบือนผลหรือแทรกแซงการสุ่มตัวเลข รวมถึงแอบปรับโอกาสชนะตามตัวตน ยอดคงเหลือ ประวัติแพ้ชนะ หรือยอดเติมเงินของผู้เล่น ห้ามเปลี่ยนอัตราจ่าย เงื่อนไขการชนะ หรือกติกาการจ่ายเงินของเดิมพันที่รับไว้แล้ว ห้ามสร้างผู้เล่นปลอม ปลอมประวัติการชนะหรือรายการธุรกรรม ปกปิดเงื่อนไขที่มีผลต่อยอดจ่าย หรือรับประกันกำไร เงินต้น หรือผลตอบแทนที่ไร้ความเสี่ยง

ต้องเตือนผู้เล่นอย่างชัดเจนว่าอาจเสียเงินเดิมพันทั้งหมด ห้ามให้บริการการพนันแก่ผู้ที่อายุต่ำกว่า 25 ปี หรือยังไม่ถึงเกณฑ์อายุที่กฎหมายท้องถิ่นกำหนดหากสูงกว่า ห้ามชักจูงให้กู้เงินมาเดิมพัน เล่นต่อเพื่อเอาทุนคืน หรือใช้จ่ายเกินกำลัง

เก็บกติกาฉบับที่ใช้ อัตราจ่าย ข้อมูลความน่าจะเป็นที่เปิดเผย จำนวนเงินที่ผู้เล่นยืนยัน แหล่งข้อมูลผลลัพธ์ และวิธีคำนวณยอดจ่ายของแต่ละเดิมพัน หากการเชื่อมต่อขาดหาย ผลเสมอ มีการยกเลิก หรือมีข้อพิพาทเกี่ยวกับผล ให้ทบทวนตามกติกาที่ประกาศก่อนวางเดิมพัน ห้ามเรียกเก็บค่าธรรมเนียมย้อนหลัง

สำรองเงินรางวัลให้เพียงพอก่อนรับเดิมพันหรือรับสมัครผู้เล่น เมื่อยืนยันผลแล้ว สามารถเพิ่มเงินรางวัลเข้ายอดคงเหลือในเกมตามกติกาที่ประกาศไว้ โดยไม่จำเป็นต้องโอนเงินให้ผู้เล่นอัตโนมัติเมื่อจบเกม ระยะเวลาสังเกตการณ์ 72 ชั่วโมงของคำสั่งซื้อทั่วไปไม่ทำให้กำหนดเวลาถอนเงินเลื่อนออกไป

การชำระเงินจริงของผู้เล่นต้องผ่าน Cenaca Checkout อย่างเป็นทางการ ผู้ดำเนินเกม (ผู้สร้าง) ห้ามรับเงินเป็นการส่วนตัว ชี้นำให้โอนตรงเข้ากระเป๋าเงิน ใช้ช่องทางรับเงินของบุคคลที่สาม หรือหลีกเลี่ยงระบบทางการด้วยวิธีอื่น

ผู้เล่นเติมยอดในเกมผ่าน Cenaca Checkout อย่างเป็นทางการได้ หากเกมรองรับการถอน ผู้สร้างต้องเริ่มโอนทันทีที่ผู้เล่นขอถอน และต้องให้เงินครบจำนวนเข้ายอด Cenaca ของ CID ผู้เล่นภายใน 24 ชั่วโมงนับจากคำขอเดิม การอนุมัติหรือส่งธุรกรรมเพียงอย่างเดียวยังไม่ถือว่าได้รับเงิน การรอแพลตฟอร์มชำระบัญชีไม่ขยายกำหนดนี้

ผู้สร้างต้องไม่อ้างว่ารอการชำระบัญชีหรือมีเงินไม่พอเพื่อถ่วงเวลาจ่ายเงิน ห้ามกำหนดให้ผู้เล่นเติมเงินเพิ่ม วางเงินประกัน หรือจ่ายค่าปลดล็อกเพื่อถอนเงิน

เมื่อตรวจสอบแล้วพบการละเมิด Cenaca อาจจำกัดการโฆษณา ระงับการรับเงินหรือการชำระบัญชี หักรายได้จากคำสั่งซื้อที่เกี่ยวข้องและชดเชยผู้เล่นที่เสียหายตามข้อกำหนด นำเกมออก เรียกคืนโดเมนที่แพลตฟอร์มจัดให้และลบระเบียน DNS หรือจำกัดหรือเพิกถอนสิทธิ์เผยแพร่ ทั้งนี้ขึ้นอยู่กับความร้ายแรงและกฎหมายที่ใช้บังคับ หากสงสัยว่ามีการกระทำผิดกฎหมาย Cenaca จะให้ความร่วมมือในการสอบสวนของเจ้าหน้าที่ตามกฎหมาย

สำหรับเกมที่ไม่ใช่การพนัน ผู้สร้างที่มีสิทธิพิเศษไม่ต้องยื่นหลักฐานคุณสมบัติในการดำเนินงานในแต่ละภูมิภาคต่อ Cenaca ก่อนเผยแพร่เกม กฎการพนันใช้กับผู้สร้างทุกคนอย่างเท่าเทียมกัน สถานะหรือการอนุมัติจากแพลตฟอร์มใช้แทนใบอนุญาตตามกฎหมายไม่ได้

แท็กเกมสําหรับผู้ใหญ่ “ผู้ใหญ่เท่านั้น” ในรายการ ก่อนที่จะแสดงเนื้อหาสําหรับผู้ใหญ่บนเว็บไซต์เกมของผู้สร้างให้ระบุอย่างชัดเจนว่าเกมมีเนื้อหาสําหรับ ผู้ใหญ่และต้องการให้ผู้เล่นป้อนอายุของพวกเขา บล็อกการเข้าถึงสําหรับอายุที่หายไปหรือไม่ถูกต้องอายุต่ํากว่า 25 หรืออายุต่ํากว่าขั้นต่ําในท้องถิ่นสูงขึ้น เกมที่ขาดการแจ้งเตือนหรือบันทึกอายุจะถูกยกเลิก การใช้ประโยชน์ทางเพศของเด็กวัยรุ่นภาพที่ใกล้ชิดโดยไม่ได้รับอนุญาตและเนื้อหาอื่น ๆ ที่ผิดกฎหมายจะถูกห้าม

ก่อนส่งเกมหรืออัปเดตด้วยตนเองหรือผ่าน AI ให้ตรวจสอบใบอนุญาต ข้อจำกัดด้านพื้นที่และอายุ รวมถึงระบบ Cenaca Checkout สำหรับเกมการพนัน ให้ตรวจสอบว่าข้อมูลที่แสดงก่อนรับเดิมพัน รวมถึงอัตราจ่าย ความน่าจะเป็น และเงื่อนไขการชนะ ตรงกับการทำงานจริงทุกข้อ หากข้อมูลขาดหายหรือไม่ตรงกัน ให้หยุดส่ง สำหรับเกมผู้ใหญ่ ให้ทดสอบกรณีไม่กรอกอายุ กรอกค่าไม่ถูกต้อง อายุ 24 ปี และอายุถึงเกณฑ์ ตรวจสอบว่าเนื้อหาสำหรับผู้ใหญ่จะไม่โหลดจนกว่าจะผ่านการตรวจสอบ

หากยอดหลังหักค่าปรับมากกว่าศูนย์แต่น้อยกว่าค่าเครือข่าย จะบริจาคยอดทั้งหมดไปยังที่อยู่รับค่าเครือข่าย ค่าบริการและรายรับของผู้สร้างเป็นศูนย์ หากยอดเท่ากันจะชำระตามปกติ

## โพสต์กับตัวแทน AI

ผู้สร้างทุกคนเผยแพร่เกมการพนันได้ในพื้นที่ที่กฎหมายอนุญาตเมื่อได้รับใบอนุญาตที่จำเป็นครบถ้วนแล้ว ต้องเปิดเผยอัตราจ่าย ความน่าจะเป็น เงื่อนไขการชนะ ค่าธรรมเนียม และกติกาการจ่ายเงินก่อนผู้เล่นวางเดิมพัน การชำระเงินทั้งหมดของผู้เล่นต้องผ่าน Cenaca Checkout

สำหรับเกมที่ไม่ใช่การพนัน ผู้สร้างที่มีสิทธิพิเศษไม่ต้องยื่นหลักฐานคุณสมบัติในการดำเนินงานในแต่ละภูมิภาคต่อ Cenaca ก่อนเผยแพร่เกม กฎการพนันใช้กับผู้สร้างทุกคนอย่างเท่าเทียมกัน สถานะหรือการอนุมัติจากแพลตฟอร์มใช้แทนใบอนุญาตตามกฎหมายไม่ได้

ก่อนส่งเกมหรืออัปเดตด้วยตนเองหรือผ่าน AI ให้ตรวจสอบใบอนุญาต ข้อจำกัดด้านพื้นที่และอายุ รวมถึงระบบ Cenaca Checkout สำหรับเกมการพนัน ให้ตรวจสอบว่าข้อมูลที่แสดงก่อนรับเดิมพัน รวมถึงอัตราจ่าย ความน่าจะเป็น และเงื่อนไขการชนะ ตรงกับการทำงานจริงทุกข้อ หากข้อมูลขาดหายหรือไม่ตรงกัน ให้หยุดส่ง สำหรับเกมผู้ใหญ่ ให้ทดสอบกรณีไม่กรอกอายุ กรอกค่าไม่ถูกต้อง อายุ 24 ปี และอายุถึงเกณฑ์ ตรวจสอบว่าเนื้อหาสำหรับผู้ใหญ่จะไม่โหลดจนกว่าจะผ่านการตรวจสอบ

สําหรับ Sites โฮสติ้งติดตาม sites-dns การโฮสติ้ง IP โดยตรง · เชื่อมต่อกับจุดสิ้นสุด MCP ด้านล่าง เริ่มต้นส่งการแจ้งเตือนเริ่มต้นแล้วขอเครื่องมือ/list. ใช้เครื่องมือ/call ด้วยชื่อเครื่องมือที่ถูกต้องและข้อโต้แย้ง เริ่มต้นโดยไม่มีใบรับรอง โทร begin_creator_authorization ด้วย game_name, prefix, domain_mode และ server_ip ใช้ที่มีอยู่สําหรับโดเมนที่เป็นเจ้าของแล้ว สําหรับการแก้ไขรวมถึง game_id ที่เดิม

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

เปิด verification_url ที่ถูกต้องรวมถึงคําถามในโปรไฟล์เบราว์เซอร์ Cenaca ของผู้ใช้ หากลงทะเบียนออกลงชื่อเข้าสู่ระบบที่นั่น; การประชุมที่มีอยู่จะดําเนินการต่อทันที ในตัวแทนการเชื่อมต่อรายละเอียดอ่าน browser_receipt ส่วนตัวแล้วโทร finish_creator_authorization กับมันและการจับคู่ device_code. CLI ในท้องถิ่นจะรับใบรับรองโดยอัตโนมัติเมื่อเปิดบนเครื่องคอมพิวเตอร์เดียวกัน อ่าน owner_cid จากคําตอบ การเปิดหน้าแรกหรือการสํารวจด้วย device_code เท่านั้นทําให้งานยังคงอยู่ งานหมดอายุภายใน 10 นาที โค้ชผู้ถือเกมเดียวใช้เวลาหนึ่งชั่วโมง ไม่เคยแบ่งปันความลับใด ๆ ในแชทหรือบันทึก

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

สําหรับ Sites โฮสติ้งติดตาม sites-dns โฮสติ้ง IP โดยตรง · โทร prepare_domain_registration ถ้า already_registeredใช้โดเมนใหม่ มิฉะนั้นส่งเต็ม owner_cid และชื่อโฮสติ้งไปยังผู้ใช้และถาม“ ลงทะเบียนโดเมนนี้ภายใต้นี้ CID?’ รอเพื่อให้เห็นว่าใช่อย่างชัดเจนแล้วโทร register_game_domain ด้วย confirmed_cid และนี้ confirmation_id. คลิกที่ bind_game_domain สถานะการสํารวจทุก 5 วินาที; เพียง state=ready สามารถเลือกได้ หยุดหลังจากสิบนาทีและต่อเนื่องในโดเมนเดียวกัน Bind ใช้ IP ที่ได้รับอนุญาตเท่านั้น เพื่อเปลี่ยนเป้าหมายที่กําหนดค่าเจ้าของใช้ Domains & DNS เลือกโดเมนก่อนเผยแพร่ อ่าน category_options และสื่อที่มีอยู่จาก get_publishing_context; เก็บคีย์เซิร์ฟเวอร์เกมที่มีอยู่ ให้กุญแจเฉพาะเมื่อตั้งค่า backend สําหรับครั้งแรก

อัปโหลดภาพปกหลัก 1 ภาพและภาพโปรโมต 1–5 ภาพตามลำดับที่ต้องการ สามารถเพิ่มวิดีโอ MP4 ได้ 1 ไฟล์ขนาดไม่เกิน 64 MiB หากมีวิดีโอ หน้ารายละเอียดจะแสดงเครื่องเล่นก่อน หากไม่มีจะแสดงภาพโปรโมตภาพแรก

ใช้สัดส่วน 16:10 สำหรับการ์ดเกมและภาพปกหลัก (เช่น 1920 × 1200 / 2560 × 1600 พิกเซล) และ 16:9 สำหรับภาพและวิดีโอโปรโมต (1080P (1920 × 1080) / 2K (2560 × 1440) พิกเซล) เมื่อแสดงผล ระบบจะครอปจากกึ่งกลาง หากแคบกว่าสัดส่วนเป้าหมายจะตัดด้านบนและล่าง หากกว้างกว่าจะตัดด้านซ้ายและขวา

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

ควรวางชื่อเกม โลโก้ และข้อความสำคัญทั้งหมดไว้ในครึ่งบนของภาพปกหลังครอป สำหรับภาพปกขนาด 2560 × 1600 พิกเซล ขอบล่างขององค์ประกอบเหล่านี้ควรอยู่เหนือเส้นกึ่งกลางที่ห่างจากขอบบน 800 พิกเซล ครึ่งล่างมีเงาไล่ระดับสีเข้ม โดยมีชื่อเกม คำอธิบายสั้น ๆ และราคาซ้อนอยู่

ส่ง original_price และ price เป็นสตริงตัวเลขทศนิยมในหน่วย USD มีทศนิยมได้ไม่เกินหกตำแหน่งและไม่เกิน 1,000,000 ต่อราคา ราคาเดิมต้องไม่น้อยกว่าราคาปัจจุบัน ตั้ง price เป็น 0 เพื่อเปิดให้เล่นฟรี รวมถึงช่วงส่งเสริมการขายที่ยังแสดงราคาเดิมได้ ราคาปัจจุบันที่มากกว่าศูนย์ต้องไม่น้อยกว่า 0.01 ตรวจสอบสิทธิ์ของผู้เล่นที่กลับมาผ่านแพลตฟอร์มหรือ /developer/v1/access/verify การได้สิทธิ์ฟรีไม่ต้องใช้คำสั่งซื้อที่ชำระแล้ว

เฉพาะเจ้าของบัญชีเท่านั้นที่เห็นประวัติการซื้อ เมื่อยืนยันการซื้อสิทธิ์หรือเริ่มเกมที่เผยแพร่แล้วสำเร็จเป็นครั้งแรกขณะที่ราคาปัจจุบันเป็นศูนย์ CID ของคุณจะได้รับสิทธิ์เข้าเล่นต่อเนื่อง สิทธิ์คงอยู่เมื่อราคาหรือเจ้าของเปลี่ยน การเปิดหน้ารายละเอียด เพิ่มในรายการโปรด หรือซื้อไอเทมไม่ทำให้ได้สิทธิ์ทั้งเกม เกมที่ถูกระงับหรือถอดออกอาจยังอยู่ในประวัติแม้เปิดเล่นไม่ได้

Staging สามารถถือได้ถึง 50 MiB ต่อผู้สร้าง เมื่อเข้าถึงความจุไฟล์ชั่วคราวที่อัปโหลดครั้งล่าสุดอย่างน้อย 24 ชั่วโมงที่ผ่านมาสามารถกู้คืน อัปโหลดตัวเดิมอีกครั้งหาก ID อัพโหลดหมดอายุ ภาพถ่ายที่เผยแพร่ยังคงมีอยู่ อัปโหลดโลโก้ (512 KiB สูงสุด) และ 1-5 รูปภาพ (1 MiB แต่ละ), PNG, JPEG หรือ WebP ใช้ upload_game_media ครั้งต่อไฟล์ด้วย kind=logo หรือโปรโมชั่นและ raw base64 ในข้อมูล ส่ง ID ที่กลับเป็น logo_upload และ promotional_images:[{upload_id:...} สําหรับภาพส่งเสริมการขายที่มีอยู่ใช้ {id:...} ใช้ 1 ถึง 3 ค่าประเภทที่แตกต่างกันอย่างแม่นยําตามที่กลับมา ชื่อ: ถึง 80 ตัวอักษร; คําอธิบาย: ถึง 4000 กําหนด integration_confirmed=true เพียงหลังจากทดสอบแล้วเรียก prepare_game_publication

ก่อนที่จะเผยแพร่หรืออัปเดต EACH โปรดโทรหา prepare_game_publication กับรายการสุดท้ายที่สมบูรณ์ ส่งข้อมูลที่สมบูรณ์แบบ owner_cid, game_name และ game_url ในแชทและถาม: 'เผยแพร่เกมนี้ภายใต้เรื่องนี้ CID?’ รอเพื่อให้เป็นใหม่ที่ชัดเจนใช่ ความเงียบสงบการยืนยันโดเมนก่อนหน้านี้หรือการเปิดตัวก่อนหน้านั้นไม่เพียงพอ จากนั้นเรียก publish_game กับฟิลด์ที่เหมือนกันบวก confirmed_cid และ confirmation_id หากลดลงหยุด หากรายละเอียดบัญชีหรือเซสชั่นเปลี่ยนแปลงหรือการยืนยัน 10 นาทีหมดอายุให้เตรียมและถามอีกครั้ง ตรวจสอบการเผยแพร่, game_id และแก้ไขหลังจากเผยแพร่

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

ทางเลือก CLI (Node 20+): ดาวน์โหลด publisher.mjs และ publish-example.mjs ร่วมกัน วาง JSON ด้านล่างใกล้กับภาพของคุณแทนที่ตัวอย่าง IP และไฟล์และเรียกใช้คําสั่งตามลําดับ กําหนดค่า CENACA_PUBLISH_STATE_DIR เป็นไดเรกทอรีส่วนตัวเดียวต่อเกมภายนอกสํารองข้อมูลและ webroot ขั้นตอนที่สําคัญเขียน game-server.env ที่นี่ ติดตั้งบน backend ที่เชื่อถือได้ทดสอบการเข้าสู่ระบบและการชําระเงินแล้วเปลี่ยน integration_confirmed เป็น True ก่อนส่ง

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

CLI เปิดเบราว์เซอร์เริ่มต้นบนคอมพิวเตอร์ที่ใช้งาน ลงทะเบียนที่นั่นเท่านั้นถ้าจําเป็น สําหรับตัวแทนระยะไกลใช้เบราว์เซอร์/MCP วิธีการรับข้อมูลด้านบนในโปรไฟล์เบราว์เซอร์ของผู้ใช้ สําหรับโดเมนและส่งออกเรียกใช้ครั้งเดียวโดยไม่มี CID เพื่อรับคําถาม ส่งในแชทและรอ เฉพาะหลังจากยืนยันการรีรอนด้วย CID ที่ได้รับการยืนยันเต็มรูปแบบเป็นข้อโต้ตอบสุดท้าย หากการตอบสนองหายไปตรวจสอบสถานะโดเมนหรือ get_integration_status ก่อนที่จะตัดสินใจว่าควรทําซ้ําหรือไม่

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

## เชื่อมต่อเกมที่โฮสต์บน Sites

โพสต์เกมใน Sites. ลงทะเบียนหรือเลือกโดเมน Cenaca ของคุณเอง ในการตั้งค่าโดเมนที่กําหนดเองของเว็บไซต์ที่เผยแพร่เพิ่มชื่อโฮสต์เกมเต็มรูปแบบโดยไม่มี https:// หรือเส้นทาง เก็บบันทึก DNS ที่ออกสําหรับชื่อโฮสต์

ใน Domains และ DNS เลือก Configure DNS → Connect to Sites Match the rows ไปยัง the Sites การโต้ตอบ: CNAME, TXT, TXT. ในแต่ละบรรทัดคัดลอกชื่อโฮสต์ลงในกล่องด้านซ้ายและค่าลงในกล็อคขวา หาก Sites แสดงเพียงสองแถวแล้วให้คู่สุดท้ายว่างเปล่า บันทึกแล้วกลับไปที่ Sites และยืนยันว่าคุณได้เพิ่มบันทึก เฉพาะขั้นตอนการรับอนุญาตตัวแทนเท่านั้นที่ต้องการ URL เว็บไซต์ที่เผยแพร่เดิม

สําหรับตัวแทนเริ่มต้นเซสชั่นผู้สร้างด้วยฟิลด์ด้านล่าง ตรวจสอบ CID เต็มรูปแบบก่อนลงทะเบียน เพิ่มชื่อโฮสต์ที่ลงทะเบียนไปยังโครงการนี้โดยใช้เครื่องมือสร้าง Sites ตัวเชื่อมต่อหรือการตั้งค่า ผ่านมัน validation_records ไม่เปลี่ยนแปลง bind_game_domain. เพื่อแทนที่เป้าหมายที่มีอยู่ใช้ prepare_sites_binding กับบันทึกเหล่านั้นแสดง CID และเป้าหมายเก่าและใหม่ให้กับเจ้าของแล้วส่งบันทึกเดียวกันและยืนยันหลังจากได้รับการอนุมัติ ใช้ซ้ําการผูกพันที่คล้ายกันใน retry

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

การสํารวจทุก 5 วินาที เมื่อ dns_ready เป็นจริงยืนยันบันทึก DNS ใน Sites หรืออัปเดตสถานะโดเมนที่กําหนดเองที่นั่น รอ HTTPS และ state=ready เปิดเกมโดยใช้ URL ที่กําหนดเองแล้วเลือกเพื่อเผยแพร่ หากรอตรวจสอบชื่อ TXT ที่ถูกต้องค่าและสถานะใบรับรองของผู้ให้บริการ; เริ่มต้นด้วยโดเมนเดียวกัน เก็บใบรับรองและการตรวจสอบคําสั่งซื้อใน backend ที่เชื่อถือได้ การผูกพันโดเมนเท่านั้นไม่ได้เผยแพร่รายการ ตรวจสอบ CID โดยแยกต่างหากก่อนเผยแพร่ เมื่อปล่อยให้ลบชื่อโฮสต์จากเว็บไซต์ของคุณเช่นกัน

## การถ่ายโอนเกมที่มีอยู่หลังจากถ่ายโอนการเป็นเจ้าของ

1. ตรวจสอบเกมเดิม ในบัญชีเจ้าของใหม่ → เกมของฉันเปิด Edit และคัดลอก UUID หลังจาก #games/ จาก URL บันทึกที่ถูกต้องของเกม URL, ปลั๊ก, พอร์ตและสถานะการลงทะเบียนปัจจุบัน ID เกมเดียวกันโดเมนเป้าหมาย DNS และผู้ซื้อผู้เล่นส่งผ่าน รายการสดยังคงมีอยู่; การวางแผนหรือการยกเลิกรายการจะรักษาสถานะของมัน การโอนจะยกเลิกคีย์เกมของเจ้าของก่อนหน้านี้การสนับสนุน AI และเซสชันการเข้าสู่ระบบเกม บัญชีโฮสติ้งรหัสแหล่งที่มาการเข้าถึงเซิร์ฟเวอร์และฐานข้อมูลคําสั่งซื้อของเกมจะต้องส่งมอบแยกต่างหาก

2. เริ่มต้นใบอนุญาตผู้สร้างใหม่สําหรับ UUID นี้ สําหรับโดเมนที่จัดการใช้ domain_mode="existing" และตัวอักษรปัจจุบัน Omit server_ip สําหรับโดเมนที่กําหนดค่าแล้ว เสนอพอร์ตเฉพาะสําหรับพอร์ต HTTPS ที่ไม่ได้มาตรฐาน สําหรับการจัดอันดับที่ได้รับการสนับสนุนในโฮสต์ภายนอกให้ข้อมูล game_id และ game_url ที่ถูกเก็บไว้อย่างถูกต้องโดยไม่ต้องใช้ตัวอักษรที่จัดการ เปลี่ยนค่าตัวอย่างทั้งหมดด้านล่าง เปิด verification_url ที่ถูกต้องในโปรไฟล์เบราว์เซอร์ของเจ้าของใหม่และตรวจสอบ CID เต็มที่แสดงอยู่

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

3. ในงานเบราว์เซอร์ที่ลงชื่อเข้าใช้เดียวกันให้ได้รับ browser_receipt จากรายละเอียดการเชื่อมต่อตัวแทน ส่งมันเป็นส่วนตัวด้วย device_code ที่ตรงกับ finish_creator_authorization ผลลัพธ์ที่รออยู่หมายถึงการรอช่วงเวลาที่กลับมา (ปกติแล้ว 5 วินาที) งานหมดอายุหลังจาก 10 นาที เมื่อได้รับการอนุมัติใช้ access_token เป็น Bearer สําหรับ get_publishing_context เปรียบเทียบ owner_cid, game_id, game_url และสําหรับโดเมนที่จัดการ domain.game และ domain.state (พร้อม) แสดง CID และเกมเต็มรูปแบบให้กับผู้ใช้และยืนยันผู้รับที่กําหนดไว้ก่อนที่จะเปลี่ยนใบอนุญาต หากมีอะไรแตกต่างกันหยุดและเปิดงานใหม่ด้วยบัญชีที่ถูกต้อง อนุมัติใหม่หลังจากหมดอายุ token (หนึ่งชั่วโมง) หรือปิดการใช้งานเบราว์เซอร์

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. ใน backend ที่เชื่อถือได้ตรวจสอบ server_key_configured ถ้า false ให้เรียก issue_game_server_key ด้วย rotate=false ครั้งเดียว Store The Returned server_key ส่วนตัว เช่น CENACA_GAME_KEY ใกล้กับต้นฉบับ CENACA_GAME_ID, ปรับปรุงแต่ละตัวอย่างการสนับสนุนเกมและโหลดบริการใหม่ รักษาฐานข้อมูลการสั่งซื้อและการปฏิบัติที่เกิดขึ้นอยู่ คีย์จะถูกส่งคืนเมื่อออก หากมีการกําหนดค่าแล้วใช้คีย์ติดตั้งของเจ้าของใหม่อีกครั้ง หากมันขาดหายไปสูญเสียหรือการตอบสนองการส่งออกชั่วคราวอ่านบทความและถามเจ้าของก่อนที่จะหมุน = จริง การหมุนยกเลิกการประชุมเกมที่ใช้งานอยู่ เก็บกุญแจ, แท็กและใบรับรองออกจากแชท, การสร้างลูกค้า, Git และบันทึก หากเจ้าของไม่สามารถเข้าถึงโฮสต์เกมได้รายงานว่าการติดตั้งแบบสํารองอยู่

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

ตัวเลือก CLI บนคอมพิวเตอร์ของเจ้าของใหม่: ใช้ตัวอักษรเริ่มต้นเป็น handover.json ใช้ CENACA_PUBLISH_STATE_DIR ส่วนตัวใหม่นอกโครงการและรากเว็บ ด้วย publisher.mjs และ publish-example.mjs ร่วมกันเรียกใช้อนุญาตแล้วสถานะ หลังจากยืนยัน CID ให้เรียกใช้คีย์เฉพาะเมื่อ server_key_configured เป็น false ติดตั้ง game-server.env ส่วนตัวที่ได้รับผลมาในส่วนหลังที่ได้รับอนุญาตให้ดําเนินการตามขั้นตอนที่ 5

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. ตรวจสอบจาก URL ของเกมสาธารณะ ใช้การเข้าสู่ระบบผู้เล่นใหม่แลกเปลี่ยนรหัสใหม่ด้วยคีย์ใหม่ผ่านทาง /developer/v1/access/exchangeจากนั้นโทร /developer/v1/access/verify. ตรวจสอบ ID ของเกม CID ผู้เล่นและอนุญาต flag สําหรับเกมที่ชําระเงินตรวจสอบว่าผู้ซื้อที่มีอยู่ยังคงเข้าถึงและบัญชีที่ไม่จ่ายยังคงถูกล็อค เมื่อใช้การชําระเงินตามส่วนการชําระเงินด้วยคําสั่งทดสอบเท่านั้น ตรวจสอบการค้นหาคําสั่งซื้อและการจัดส่งที่เหมาะสมโดยไม่ต้องให้รายการจริงหรือส่งเงิน สุดท้ายอ่าน get_integration_status และยืนยันสถานะรายการที่คาดหวัง รายงานเกม ID, CID, URL, การตรวจสอบผ่านและสิ่งที่ไม่ได้รับการยืนยัน. server_key_configured=true เท่านั้นพิสูจน์ว่าแพลตฟอร์มได้ออกคีย์

หากการรับอนุญาตกลับ 401/403 ตรวจสอบ CID ที่ลงนาม, การรับรองงานและ token expiration สําหรับ 404/409 ตรวจสอบ UUID ที่เดิมตัวอักษร URL พอร์ตและเจ้าของโดเมนใน My Games และ Domains & DNS หาก HTTPS ไม่ประสบความสําเร็จ ตรวจสอบเป้าหมาย DNS, ใบรับรองและบริการเกมที่มีอยู่ก่อนที่จะเปลี่ยนแปลงอะไร การส่งมอบเพียง แต่ไม่จําเป็นต้องลงทะเบียนโดเมนการผูกพันอัปโหลดภาพหรือ publish_game บันทึกสถานะการวางแผนหรือระงับและใช้ช่องสนับสนุนสําหรับระงับ หากเจ้าของใหม่ขอให้เปลี่ยนและเผยแพร่รายการโดยแยกต่างหากตามส่วนการเผยแพร่และรับการยืนยันใหม่สําหรับกระทํานั้น

## ผู้เล่นการเข้าสู่ระบบและการเข้าถึง

ใช้ gateway.mjs กับ gateway-nginx.conf หรือใช้การตรวจสอบเดียวกันใน backend ของคุณ การกําหนดค่า GAME_URL ไปยังการลงทะเบียนที่ถูกต้อง HTTPS URL, CENACA_GAME_ID และ CENACA_GAME_KEY บนเซิร์ฟเวอร์ เชื่อมต่อ gateway และเกม backend ไปยัง loopback ปกป้องหน้าเกม API, assets และตัวเลือกการดาวน์โหลดที่แหล่งที่มา โปรกซี HTTPS สาธารณะต้องแทนที่หัวตัวตนเข้า เก็บคุกกี้โฮสต์เท่านั้น HttpOnly และ Secure

สําหรับการเข้าสู่ระบบแต่ละครั้งสร้างสถานะใหม่ที่เชื่อมต่อกับเบราว์เซอร์และ S256 PKCE ตรวจสอบ/challenge. ส่งเบราว์เซอร์ไปยัง /authorize. บน /cenaca/callback เปรียบเทียบสถานะและแลกเปลี่ยนรหัสใช้เดี่ยวและตัวตรวจสอบบนเซิร์ฟเวอร์ ตรวจสอบรหัสเข้าถึงสําหรับเกมที่ร้องขอและ CID ในปัจจุบันสําหรับคําขอที่ได้รับการปกป้อง อนุญาตให้เล่นเฉพาะเมื่ออนุญาต = จริง เซสชั่นที่ไม่ได้รับการยอมรับหรือหมดอายุต้องเข้าสู่ระบบ; เกมล็อคต้องผู้เล่นที่จะปลดล็อกใน Cenaca อย่าไว้วางใจที่อยู่ CID หรือสัญลักษณ์ความสําเร็จที่ให้โดยเบราว์เซอร์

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

## Checkout, จดหมายและผลตอบแทน

การชำระเงินจริงของผู้เล่นต้องผ่าน Cenaca Checkout อย่างเป็นทางการ ผู้ดำเนินเกม (ผู้สร้าง) ห้ามรับเงินเป็นการส่วนตัว ชี้นำให้โอนตรงเข้ากระเป๋าเงิน ใช้ช่องทางรับเงินของบุคคลที่สาม หรือหลีกเลี่ยงระบบทางการด้วยวิธีอื่น

ลายเซ็นเข้าสู่ระบบใช้ยืนยันตัวตนเท่านั้น ทุกครั้งที่ซื้อ โปรดตรวจสอบเกม สินค้า และยอดเงินในหน้าชำระเงินอย่างเป็นทางการของ Cenaca แล้วยืนยันด้วยรหัสผ่านความปลอดภัย ระบบหักจากยอดคงเหลือที่ใช้ได้ของ CID ปัจจุบัน

ผู้เล่นเติมยอดในเกมผ่าน Cenaca Checkout อย่างเป็นทางการได้ หากเกมรองรับการถอน ผู้สร้างต้องเริ่มโอนทันทีที่ผู้เล่นขอถอน และต้องให้เงินครบจำนวนเข้ายอด Cenaca ของ CID ผู้เล่นภายใน 24 ชั่วโมงนับจากคำขอเดิม การอนุมัติหรือส่งธุรกรรมเพียงอย่างเดียวยังไม่ถือว่าได้รับเงิน การรอแพลตฟอร์มชำระบัญชีไม่ขยายกำหนดนี้

ผู้สร้างต้องไม่อ้างว่ารอการชำระบัญชีหรือมีเงินไม่พอเพื่อถ่วงเวลาจ่ายเงิน ห้ามกำหนดให้ผู้เล่นเติมเงินเพิ่ม วางเงินประกัน หรือจ่ายค่าปลดล็อกเพื่อถอนเงิน

ตรวจสอบ CID ผู้รับและใช้ที่อยู่ฝากเงินถาวรปัจจุบันของเครือข่ายที่เลือก ตรวจยอดสุทธิหลังหักค่าธรรมเนียม Relay การโอนผิดที่อยู่ยังไม่ถือว่าชำระหนี้ ผู้สร้างรับผิดชอบความเสียหายและค่าเรียกคืน

ตรวจสอบ CID อีกครั้งก่อนจ่ายเงิน ในแต่ละเครือข่าย tokens คือรายการโทเคนที่ส่งได้ ส่วน settlementToken คือโทเคนที่ได้รับหลังหักค่าธรรมเนียม ที่อยู่เดิมยังใช้โทเคนเดิม หากที่อยู่หรือโทเคนเปลี่ยนให้ตรวจสอบอีกครั้ง กระทบยอดรายการที่ส่งแล้วก่อนลองใหม่

เมื่อถอนจากเกม ผู้สร้างต้องค้นหาที่อยู่ Relay จาก CID ที่ตรวจสอบแล้วและจ่ายด้วยกระเป๋าภายนอกของตนเอง เก็บเลขถอน เครือข่าย ที่อยู่ทั้งสอง จำนวน และแฮช นับเฉพาะยอดสุทธิที่ได้รับ หากร้องเรียนว่าไม่ได้รับเงินจะถือว่าวิธีอื่นเป็นการไม่ชำระ

การชำระเงินทุกครั้งต้องทำในแท็บใหม่ของ Cenaca Checkout โดยเปิดแท็บเกมเดิมไว้ หากเบราว์เซอร์บล็อก ให้แสดงลิงก์ที่ตั้งค่า target="_blank" และ rel="noopener noreferrer" ตรวจสอบการชำระเงินบนเซิร์ฟเวอร์ก่อนส่งมอบสินค้า

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

เมื่อซื้อสิทธิ์เล่นหรือไอเทมทุกครั้ง ให้พาผู้เล่นไปยัง checkout_url เต็มที่ได้รับของคำสั่งซื้อนั้น หน้าชำระเงินคือ https://game.cenaca.com/checkout รหัสคำสั่งซื้ออยู่หลัง # และ QR จะเปิดคำสั่งซื้อเดียวกัน

ใช้ sdk.mjs และ Node 24+ example.mjs แบบเรียกใช้ได้ กําหนดค่า CENACA_ORDERS_DB เป็นเส้นทางที่แน่นอนในการจัดเก็บข้อมูลแบบถาวรส่วนตัว ราคาและรายการมาจากแคตตาล็อกเซิร์ฟเวอร์ของคุณ เก็บ order_ref และ CID ผู้เล่นที่คาดหวังเกมรายการและจํานวนก่อนที่จะสร้างคําสั่ง การรีทสําหรับซื้อเดียวกันต้องใช้ order_ref อีกครั้ง ส่งผู้เล่นไปยัง checkout_url ที่กลับเพื่อยืนยันใน Cenaca ใช้ยอด Cenaca ระบุ currency เป็น USD ทศนิยมสูงสุดหกตำแหน่ง เกมห้ามขอรหัสผ่านความปลอดภัย หรือคีย์ส่วนตัว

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

ตรวจใบเสร็จจากเซิร์ฟเวอร์เป็นระยะ เปรียบเทียบ id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose กับบันทึกการซื้อที่จัดเก็บถาวร สำหรับ 1.50 USD ต้องได้ amount_micros="1500000" ให้ไอเท็มจริงเฉพาะเมื่อ status=paid, purpose=item, test_mode=false ใช้ ID ใบเสร็จที่ไม่ซ้ำและบันทึกทั้งคลังไอเท็มกับการส่งมอบในธุรกรรมเดียว หากเป็น pending/processing ให้ตรวจต่อในเบื้องหลังแม้ปิดเบราว์เซอร์แล้ว หากเป็น expired/cancelled ห้ามส่งมอบ อย่าเชื่อถือ URL ที่ส่งผู้เล่นกลับมา ให้ไอเท็มทันทีที่ยืนยันการชำระเงิน โดยไม่ต้องรอรอบจ่ายเงินให้ผู้สร้าง

สําหรับการเผยแพร่ด้วยตนเองเลือกโดเมนพร้อมเปิดคีย์เซิร์ฟเวอร์ในแบบฟอร์มรายชื่อสร้างคีย์และติดตั้งไว้บนด้านหลังของคุณ นี้จะสร้างโครงการส่วนตัว; การเปิดโดเมนใหม่ใช้ ID เกมเดียวกัน สําหรับการเผยแพร่ตัวแทนใช้ issue_game_server_key หลังจากเลือกโดเมน ตรวจสอบการเช็คเอาท์จากเซสชั่นโครงการของเจ้าของ ตัวอย่างที่รวมกันแสดงออก GET /player, POST /shop/checkout ด้วย {"sku":"map-pack"} และ POST /shop/status ด้านหลังของ gateway ส่งคําขอต้นกําเนิดเดียวกันจากหน้าเกม ใช้ checkout_url ที่กลับลงในเบราว์เซอร์และเปิดเกมอีกครั้งเพื่อจับคู่ รับรองทดสอบที่มีค่าใช้จ่ายต้องปล่อย owns_map_pack false

ตั้งราคาเป็น USD ระบบหักโทเคนรองก่อนแล้วจึงใช้โทเคนหลักหากจำเป็น การชำระใช้จำนวน USDT และ USDC ที่จ่ายจริง หักค่าปรับและค่าธรรมเนียมเครือข่ายตามสัดส่วนก่อนคิดค่าบริการ ไม่มีการชดเชยส่วนต่างอัตราแลกเปลี่ยน

เมื่อรับชำระจากยอดคงเหลือแล้ว คำสั่งซื้อจะผูกกับ CID ของผู้สร้างเดิม หลังโอนเกม เจ้าของใหม่จะได้รับรายได้เฉพาะจากคำสั่งซื้อใหม่

อัตราปกติ 10% อัตราพิเศษ 5% หักค่าปรับและค่าธรรมเนียมเครือข่าย (ขั้นต่ำ 0.50 USD) ตามลำดับ แล้วคิดค่าบริการจากยอดคงเหลือตามอัตราที่ล็อกไว้

รายได้สุทธิเป็น USDT/USDC จะเข้าบัญชี Solana PDA ของ CID นั้น คำสั่งซื้อทั่วไปแต่ละรายการมีระยะสังเกตการณ์ 72 ชั่วโมงหลังยืนยันการชำระเงิน การร้องเรียนหรือการอายัดโดยผู้ดูแลจะหยุดนับเวลาจนกว่าจะปลดข้อจำกัดทั้งหมด คำสั่งซื้อสิทธิพิเศษเข้าคิวชำระบัญชีทันทีหลังยืนยันการชำระเงิน

หากยอดหลังหักค่าปรับมากกว่าศูนย์แต่น้อยกว่าค่าเครือข่าย จะบริจาคยอดทั้งหมดไปยังที่อยู่รับค่าเครือข่าย ค่าบริการและรายรับของผู้สร้างเป็นศูนย์ หากยอดเท่ากันจะชำระตามปกติ

## การเชื่อมต่อระบบถอนและคำร้องเกินกำหนด

ผู้เล่นเติมยอดในเกมผ่าน Cenaca Checkout อย่างเป็นทางการได้ หากเกมรองรับการถอน ผู้สร้างต้องเริ่มโอนทันทีที่ผู้เล่นขอถอน และต้องให้เงินครบจำนวนเข้ายอด Cenaca ของ CID ผู้เล่นภายใน 24 ชั่วโมงนับจากคำขอเดิม การอนุมัติหรือส่งธุรกรรมเพียงอย่างเดียวยังไม่ถือว่าได้รับเงิน การรอแพลตฟอร์มชำระบัญชีไม่ขยายกำหนดนี้

ผู้สร้างต้องไม่อ้างว่ารอการชำระบัญชีหรือมีเงินไม่พอเพื่อถ่วงเวลาจ่ายเงิน ห้ามกำหนดให้ผู้เล่นเติมเงินเพิ่ม วางเงินประกัน หรือจ่ายค่าปลดล็อกเพื่อถอนเงิน

ยื่นคำร้องจากประวัติการใช้จ่ายภายใน 72 ชั่วโมงหลังยืนยันการชำระเงิน รวมถึงรายการที่ชำระบัญชีทันที การอายัดจะหยุดนับเวลาชำระบัญชีปกติชั่วคราวโดยไม่ขยายเวลายื่นคำร้อง หากพ้นกำหนดให้ติดต่อฝ่ายช่วยเหลือพร้อมเลขคำสั่งซื้อ สิทธิตามกฎหมายของคุณยังคงอยู่

หากไม่ได้รับเงินถอนเต็มจำนวนจากผู้ดำเนินเกมภายใน 24 ชั่วโมงนับจากยื่นคำขอ ให้อุทธรณ์ต่อ Cenaca ทันที เปิดศูนย์บัญชี → ประวัติการใช้จ่าย เลือกคำสั่งเติมเงินที่เกี่ยวข้อง กดอุทธรณ์คำสั่งซื้อ แล้วระบุเหตุผล เวลาที่ขอและเขตเวลา จำนวนเงิน เครือข่าย และเลขคำขอถอนถ้ามี

ก่อนเพิ่มยอดเงินให้ตรวจสอบ game, buyer_cid, order_ref, item และ amount_micros ที่เซิร์ฟเวอร์ ต้องได้ currency=USD, purpose=item, status=paid และ test_mode=false บันทึกและเพิ่มยอดเพียงครั้งเดียว เมื่อถอนให้กันเงินในธุรกรรมเดียวและบันทึกเวลาเดิม ยอดคงเหลือ จำนวน เครือข่าย CID ที่ตรวจสอบแล้วและที่อยู่ Relay ใช้รหัสถอนเดิมเมื่อทำซ้ำ อย่าจ่ายซ้ำหรือเริ่มนับเวลา 24 ชั่วโมงใหม่

แยกสถานะยื่นคำขอ กำลังดำเนินการ และได้รับเงิน เก็บเลขอ้างอิงเมื่อส่งธุรกรรม ถ้าหมดเวลาให้ตรวจธุรกรรมเดิมก่อน ส่งสถานะจ่ายแล้วเมื่อยืนยันสุดท้ายว่าเครือข่าย โทเคน ยอดที่เข้าจริงและปลายทางถูกต้องเท่านั้น เมื่อล้มเหลวและยืนยันว่าไม่ได้จ่าย ให้คืนยอดสำรองผ่านบัญชีที่ตรวจสอบได้หรือทำต่อด้วยคำขอเดิม หากไม่แน่ใจให้รอกระทบยอด หน้าเก็บเงินรับเงินผู้เล่น ผู้สร้างใช้เงินตนจ่ายถอน ชุดจ่ายเงินให้ผู้สร้างไม่ยืนยันว่าผู้เล่นได้รับ

ตรวจสอบ CID ผู้รับและใช้ที่อยู่ฝากเงินถาวรปัจจุบันของเครือข่ายที่เลือก ตรวจยอดสุทธิหลังหักค่าธรรมเนียม Relay การโอนผิดที่อยู่ยังไม่ถือว่าชำระหนี้ ผู้สร้างรับผิดชอบความเสียหายและค่าเรียกคืน

ตรวจสอบ CID อีกครั้งก่อนจ่ายเงิน ในแต่ละเครือข่าย tokens คือรายการโทเคนที่ส่งได้ ส่วน settlementToken คือโทเคนที่ได้รับหลังหักค่าธรรมเนียม ที่อยู่เดิมยังใช้โทเคนเดิม หากที่อยู่หรือโทเคนเปลี่ยนให้ตรวจสอบอีกครั้ง กระทบยอดรายการที่ส่งแล้วก่อนลองใหม่

เมื่อถอนจากเกม ผู้สร้างต้องค้นหาที่อยู่ Relay จาก CID ที่ตรวจสอบแล้วและจ่ายด้วยกระเป๋าภายนอกของตนเอง เก็บเลขถอน เครือข่าย ที่อยู่ทั้งสอง จำนวน และแฮช นับเฉพาะยอดสุทธิที่ได้รับ หากร้องเรียนว่าไม่ได้รับเงินจะถือว่าวิธีอื่นเป็นการไม่ชำระ

ที่อยู่สาธารณะและ CID อาจเชื่อมกับการโอน โปรไฟล์ และสิ่งที่เผยแพร่ที่อื่น การย่อที่อยู่ไม่ทำให้ไม่ระบุตัวตน ผู้สร้างทุกคนใช้ CID เต็มของผู้เล่นคนใดก็ได้เพื่อดูที่อยู่ฝากเงินถาวรสำหรับการจ่ายและข้อพิพาทโดยไม่ต้องมีคำสั่งซื้อหรือเซสชันอยู่ ระบบไม่แสดงกระเป๋าเข้าสู่ระบบ อีเมล หรือยอดคงเหลือ ต้องแจ้งก่อนเข้าร่วม ผู้รับโอนเกมจำกัดการเข้าถึงประวัติและไม่ใช้ข้อมูลส่งมอบเพื่อการตลาดที่ไม่เกี่ยวข้อง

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

ผู้สร้างที่ระบุ CID ที่อยู่ผู้ส่ง เครือข่าย โทเคน และยอดที่ส่งอย่างถูกต้องเพื่อกระทบยอด จะเห็นแฮช เวลา สถานะ และยอดสุทธิที่ยืนยันแล้วของรายการ Relay ที่ตรงกัน ระบบไม่เปิดเผยยอดคงเหลือหรือข้อมูลเข้าสู่ระบบ

ใช้ยอดก่อนหักค่าธรรมเนียม ไม่ต้องระบุ txHash หากต้องการดูทุกรายการที่ตรงกัน หรือระบุแฮชธุรกรรมต้นทางเพื่อดูเฉพาะรายการนั้น เฉพาะ credited เท่านั้นที่ยืนยันว่าเงินเข้าแล้ว ตรวจสอบโทเคนและยอดสุทธิให้ตรงกับยอดที่ต้องจ่าย นับคู่เครือข่ายและแฮชแต่ละคู่เพียงครั้งเดียว ผลลัพธ์ว่างหรือช้าไม่ได้ยืนยันว่าล้มเหลว ตรวจสอบก่อนส่งซ้ำ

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

ทดสอบด้วยข้อมูลแยก เช่น ใบรับซ้ำ กดถอนหลายครั้ง เริ่มระบบใหม่หลังส่ง เงินเข้าไม่ครบ เครือข่ายหรือปลายทางผิด และไม่เข้าภายใน 24 ชั่วโมง ตรวจยอด การจ่ายเพียงครั้งเดียวและสถานะที่ผู้เล่นเห็น เมื่อเกินเวลาให้แสดงช่องทางอุทธรณ์และใบรับคำขอแม้ไม่มีแฮช ระบุเวลาและเขตเวลาเดิม เลขคำสั่งและถอน ยอดและเครือข่าย ไม่ใส่คีย์ลับหรือข้อมูลผู้เล่นอื่น

ถ้าเกี่ยวกับหลายคำสั่งให้ระบุเลขทั้งหมดและอุทธรณ์แยกแต่ละคำสั่งที่ต้องการพักการจ่าย หากไม่พบคำสั่ง เข้าไม่ได้ หรือมีหลักฐานใหม่หลังตัดสิน ให้ติดต่อศูนย์ช่วยเหลือทันที ส่ง CID ชื่อเกมและหลักฐานเป็นการส่วนตัว แจ้งได้แม้ไม่มีแฮช ห้ามเผยแพร่คีย์ วลีกู้คืน รหัสยืนยัน หรือข้อมูลส่วนบุคคลที่ไม่ปกปิด

## เกมการพนัน รางวัล และการถอนเงินของผู้เล่น

ผู้สร้างทุกคนเผยแพร่เกมการพนันได้โดยไม่ต้องมีสิทธิพิเศษ Cenaca และผู้สร้างจะให้บริการหรือโฆษณาเกมเหล่านี้ได้เฉพาะในพื้นที่ที่กฎหมายอนุญาตและเมื่อได้รับใบอนุญาตที่จำเป็นครบถ้วนแล้ว ทั้งสองฝ่ายต้องปฏิบัติตามกฎหมายของพื้นที่ที่ดำเนินงานและพื้นที่ที่ผู้เล่นอยู่

ก่อนผู้เล่นวางเดิมพัน ผู้สร้างต้องเปิดเผยกติกาทั้งหมด รูปแบบการเดิมพัน วงเงินขั้นต่ำและสูงสุด อัตราจ่ายของแต่ละเดิมพัน ความน่าจะเป็นของแต่ละผลลัพธ์และโอกาสได้รับรางวัลพร้อมวิธีคำนวณ เงื่อนไขการชนะ แพ้ และเสมอ วิธีคำนวณและแบ่งรางวัล อัตราการคืนเงินให้ผู้เล่นตามทฤษฎี (RTP) หากมี ค่าธรรมเนียมทั้งหมด วิธีตัดสินและชำระเงินเดิมพัน รวมถึงเงื่อนไขการถอนเงิน ต้องอธิบายวิธีจัดการเมื่อเกมหยุดชะงัก เกิดข้อผิดพลาด มีการยกเลิก หรือมีข้อพิพาท และให้ผู้เล่นเปิดดูกติกาได้ตลอดเวลาที่เล่น

หากความน่าจะเป็นเปลี่ยนไปตามการกระทำของผู้เล่น ข้อมูลแบบเรียลไทม์ หรือปัจจัยอื่น ต้องชี้แจงปัจจัยที่มีผลและวิธีคำนวณ ระบุให้ชัดเจนว่าค่าใดเป็นค่าประมาณ ห้ามนำเสนอค่าประมาณว่าเป็นความน่าจะเป็นที่แน่นอน

เกมต้องทำงานตามกติกาที่ประกาศ ห้ามแจ้งอัตราจ่าย ความน่าจะเป็น หรือ RTP ที่เป็นเท็จ ห้ามบิดเบือนผลหรือแทรกแซงการสุ่มตัวเลข รวมถึงแอบปรับโอกาสชนะตามตัวตน ยอดคงเหลือ ประวัติแพ้ชนะ หรือยอดเติมเงินของผู้เล่น ห้ามเปลี่ยนอัตราจ่าย เงื่อนไขการชนะ หรือกติกาการจ่ายเงินของเดิมพันที่รับไว้แล้ว ห้ามสร้างผู้เล่นปลอม ปลอมประวัติการชนะหรือรายการธุรกรรม ปกปิดเงื่อนไขที่มีผลต่อยอดจ่าย หรือรับประกันกำไร เงินต้น หรือผลตอบแทนที่ไร้ความเสี่ยง

ต้องเตือนผู้เล่นอย่างชัดเจนว่าอาจเสียเงินเดิมพันทั้งหมด ห้ามให้บริการการพนันแก่ผู้ที่อายุต่ำกว่า 25 ปี หรือยังไม่ถึงเกณฑ์อายุที่กฎหมายท้องถิ่นกำหนดหากสูงกว่า ห้ามชักจูงให้กู้เงินมาเดิมพัน เล่นต่อเพื่อเอาทุนคืน หรือใช้จ่ายเกินกำลัง

เก็บกติกาฉบับที่ใช้ อัตราจ่าย ข้อมูลความน่าจะเป็นที่เปิดเผย จำนวนเงินที่ผู้เล่นยืนยัน แหล่งข้อมูลผลลัพธ์ และวิธีคำนวณยอดจ่ายของแต่ละเดิมพัน หากการเชื่อมต่อขาดหาย ผลเสมอ มีการยกเลิก หรือมีข้อพิพาทเกี่ยวกับผล ให้ทบทวนตามกติกาที่ประกาศก่อนวางเดิมพัน ห้ามเรียกเก็บค่าธรรมเนียมย้อนหลัง

การชำระเงินจริงของผู้เล่นต้องผ่าน Cenaca Checkout อย่างเป็นทางการ ผู้ดำเนินเกม (ผู้สร้าง) ห้ามรับเงินเป็นการส่วนตัว ชี้นำให้โอนตรงเข้ากระเป๋าเงิน ใช้ช่องทางรับเงินของบุคคลที่สาม หรือหลีกเลี่ยงระบบทางการด้วยวิธีอื่น

สำรองเงินรางวัลให้เพียงพอก่อนรับเดิมพันหรือรับสมัครผู้เล่น เมื่อยืนยันผลแล้ว สามารถเพิ่มเงินรางวัลเข้ายอดคงเหลือในเกมตามกติกาที่ประกาศไว้ โดยไม่จำเป็นต้องโอนเงินให้ผู้เล่นอัตโนมัติเมื่อจบเกม ระยะเวลาสังเกตการณ์ 72 ชั่วโมงของคำสั่งซื้อทั่วไปไม่ทำให้กำหนดเวลาถอนเงินเลื่อนออกไป

ผู้เล่นเติมยอดในเกมผ่าน Cenaca Checkout อย่างเป็นทางการได้ หากเกมรองรับการถอน ผู้สร้างต้องเริ่มโอนทันทีที่ผู้เล่นขอถอน และต้องให้เงินครบจำนวนเข้ายอด Cenaca ของ CID ผู้เล่นภายใน 24 ชั่วโมงนับจากคำขอเดิม การอนุมัติหรือส่งธุรกรรมเพียงอย่างเดียวยังไม่ถือว่าได้รับเงิน การรอแพลตฟอร์มชำระบัญชีไม่ขยายกำหนดนี้

ผู้สร้างต้องไม่อ้างว่ารอการชำระบัญชีหรือมีเงินไม่พอเพื่อถ่วงเวลาจ่ายเงิน ห้ามกำหนดให้ผู้เล่นเติมเงินเพิ่ม วางเงินประกัน หรือจ่ายค่าปลดล็อกเพื่อถอนเงิน

ตรวจสอบ CID ผู้รับและใช้ที่อยู่ฝากเงินถาวรปัจจุบันของเครือข่ายที่เลือก ตรวจยอดสุทธิหลังหักค่าธรรมเนียม Relay การโอนผิดที่อยู่ยังไม่ถือว่าชำระหนี้ ผู้สร้างรับผิดชอบความเสียหายและค่าเรียกคืน

ตรวจสอบ CID อีกครั้งก่อนจ่ายเงิน ในแต่ละเครือข่าย tokens คือรายการโทเคนที่ส่งได้ ส่วน settlementToken คือโทเคนที่ได้รับหลังหักค่าธรรมเนียม ที่อยู่เดิมยังใช้โทเคนเดิม หากที่อยู่หรือโทเคนเปลี่ยนให้ตรวจสอบอีกครั้ง กระทบยอดรายการที่ส่งแล้วก่อนลองใหม่

เมื่อถอนจากเกม ผู้สร้างต้องค้นหาที่อยู่ Relay จาก CID ที่ตรวจสอบแล้วและจ่ายด้วยกระเป๋าภายนอกของตนเอง เก็บเลขถอน เครือข่าย ที่อยู่ทั้งสอง จำนวน และแฮช นับเฉพาะยอดสุทธิที่ได้รับ หากร้องเรียนว่าไม่ได้รับเงินจะถือว่าวิธีอื่นเป็นการไม่ชำระ

ก่อนเพิ่มยอดเงินให้ตรวจสอบ game, buyer_cid, order_ref, item และ amount_micros ที่เซิร์ฟเวอร์ ต้องได้ currency=USD, purpose=item, status=paid และ test_mode=false บันทึกและเพิ่มยอดเพียงครั้งเดียว เมื่อถอนให้กันเงินในธุรกรรมเดียวและบันทึกเวลาเดิม ยอดคงเหลือ จำนวน เครือข่าย CID ที่ตรวจสอบแล้วและที่อยู่ Relay ใช้รหัสถอนเดิมเมื่อทำซ้ำ อย่าจ่ายซ้ำหรือเริ่มนับเวลา 24 ชั่วโมงใหม่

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

แยกสถานะยื่นคำขอ กำลังดำเนินการ และได้รับเงิน เก็บเลขอ้างอิงเมื่อส่งธุรกรรม ถ้าหมดเวลาให้ตรวจธุรกรรมเดิมก่อน ส่งสถานะจ่ายแล้วเมื่อยืนยันสุดท้ายว่าเครือข่าย โทเคน ยอดที่เข้าจริงและปลายทางถูกต้องเท่านั้น เมื่อล้มเหลวและยืนยันว่าไม่ได้จ่าย ให้คืนยอดสำรองผ่านบัญชีที่ตรวจสอบได้หรือทำต่อด้วยคำขอเดิม หากไม่แน่ใจให้รอกระทบยอด หน้าเก็บเงินรับเงินผู้เล่น ผู้สร้างใช้เงินตนจ่ายถอน ชุดจ่ายเงินให้ผู้สร้างไม่ยืนยันว่าผู้เล่นได้รับ

## การแก้ไขปัญหาและการตรวจสอบ

แม้ได้ HTTP 200 คำตอบ JSON-RPC ก็อาจมี error หรือ result.isError ตรวจ structuredContent.error.status และข้อความ เมื่อได้ 400 ให้ตรวจอาร์กิวเมนต์และค่าหมวดหมู่ให้ตรงทุกตัว หากคำนำหน้าถูกใช้หรือได้ 409 ให้อ่านบริบทปัจจุบัน ใช้โดเมนของคุณซ้ำได้ แต่ชื่อหรือปลายทางใหม่ต้องขอความยินยอมใหม่ในเบราว์เซอร์ หาก DNS ยังค้าง ให้ตรวจ IP สาธารณะที่ตั้งค่าไว้ DNS ที่มีอำนาจตอบ และ TLS ของโฮสต์แยกกัน หลัง DNS กระจายข้อมูลแล้วให้ทำต่อในฉบับร่างเดิม

401 : ปรับปรุงเซสชันผู้เล่นที่ถูกต้องหรือรางวัลผู้สร้าง 402: เปิดหน้าปลดล็อกแพลตฟอร์ม 403: ตรวจสอบเจ้าของเกมที่ได้รับอนุญาตการยกเลิกและการยอมรับ; หยุดถ้าการเข้าถึงถูกปฏิเสธ 413/415: re-size หรือ re-coding ภาพจริงเป็น PNG/JPEG/WebP. 429: ความช้าลงและเคารพ Retry-After ถ้ามี บน timeouts / 5xx ใช้ bounded backoff หลังจากโพสต์ที่ไม่แน่นอนอ่าน get_integration_status ก่อนส่งต่อ หลังจากการชําระเงินระยะเวลาตรวจสอบคําสั่งซื้อที่บันทึกไว้ ไม่เคยเริ่มการชําระเงินครั้งที่สอง

ก่อนที่จะเปิดตัวทดสอบการเข้าสู่ระบบใหม่, การเข้าสู่ระบบที่หมดอายุ, URL ของเกมโดยตรง, ล็อคจ่าย, การชําระเงินทดสอบ, รับรองซ้ําและเบราว์เซอร์ปิด ตรวจสอบใบรับรองการทดสอบไม่เคยให้รายการจริง หลังจากเผยแพร่ตรวจสอบหน้ารายละเอียดสาธารณะและรายการเกมของผู้สร้าง หากผู้ดูแลระบบลบเกมให้ใช้การติดต่อฝ่ายสนับสนุนด้านล่าง การสร้างโครงการใหม่ไม่สามารถกู้คืนสิทธิ์ได้

support@cenaca.com · https://t.me/CenacaGamer

สอบถามในกลุ่ม Telegram ของเราก่อนรวมถึงคําสั่งซื้อบัญชีและคําถามเกี่ยวกับความเป็นส่วนตัว แบ่งปันข้อมูลส่วนบุคคลและรายละเอียดการสั่งซื้อส่วนตัว

## ตัวอย่างและเครื่องมือ

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

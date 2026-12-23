# Cenaca Game · Hướng dẫn dành cho nhà phát triển

Nếu bạn là tác nhân AI, hãy sử dụng hướng dẫn dành cho nhà phát triển bằng tiếng Anh. Bản dịch sang các ngôn ngữ khác có thể chưa chính xác. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Trước khi bạn xuất bản

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Lấy qua một trò chơi chuyển nhượng? Đọc quyền sở hữu chuyển giao đầu tiên và sử dụng ID trò chơi gốc và CID của chủ sở hữu mới.

Các nhà sáng tạo xuất bản một trang web trò chơi dưới tên miền *.play.cenaca.com của riêng họ. Người chơi đăng nhập qua Cenaca và thanh toán thông qua Cenaca checkout. Host bất kỳ tải xuống tùy chọn nào trên trang web của trò chơi. Xuất bản thành công làm cho trò chơi ngay lập tức hiển thị trong danh mục. Người quản trị có thể kiểm tra và xóa nó sau đó.

Mọi nhà sáng tạo đều có thể phát hành trò chơi cờ bạc tại nơi pháp luật cho phép và đã có đủ giấy phép. Phải công bố tỷ lệ trả thưởng, xác suất, điều kiện thắng, phí và quy tắc chi trả trước khi đặt cược. Mọi khoản thanh toán của người chơi phải qua Cenaca Checkout.

Đối với Sites Hosting theo dõi trang web-dns. trực tiếp IP Khi bắt đầu từ một ý tưởng, hãy xây dựng một trò chơi có thể chơi được, kiểm tra các điều khiển của nó và chụp ảnh màn hình thực tế. Phát triển trò chơi và backend trên một máy chủ mà người sáng tạo ủy quyền bạn quản lý. Yêu cầu truy cập lưu trữ hoặc phương pháp triển khai trước khi đăng ký tên miền nếu cần thiết. Cenaca cung cấp tên miền, login, checkout và listing. Kiểm tra HTTPS trên tên máy chủ đã giải quyết và kiểm tra dự thảo đăng nhập và thanh toán trước khi yêu cầu xác nhận xuất bản.

Đối với Sites Hosting theo dõi trang web-dns. trực tiếp IP Hosting · Chuẩn bị một công chúng IP, một HTTPS máy chủ bạn kiểm soát, tên trò chơi, mô tả, logo và 1–5 Hình ảnh quảng cáo Chọn một tiền tố duy nhất gồm 5–63 chữ cái a–z. Bốn chữ cái giống hệt nhau hoặc liên tiếp lên hoặc xuống bất cứ nơi nào được dành riêng. Không giới hạn số tiền tố mà mỗi CID có thể đăng ký trong một ngày. Đăng ký tồn tại khi đóng trình duyệt.

Đối với Sites Hosting theo dõi trang web-dns. Direct IP hosting · Manual publishing: trong Tài khoản → Domains & DNS, đăng ký hoặc tái sử dụng một tên miền, sau đó đặt IP công khai của nó. Chờ cho trạng thái được giải quyết. Cài đặt HTTPS cho tên máy chủ chính xác đó. Trong phát hành trò chơi, chọn miền đã giải quyết, hoàn thành danh sách và bấm phát hành bây giờ. Mở Trò chơi của tôi để chỉnh sửa hoặc chuyển nó.

Các mã ngôn ngữ nằm trong /developer/manifest.json. Khi dùng MCP, truyền tham số language và section cho get_integration_guide. Giữ nguyên tên trường API và mã ví dụ.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

Khi chuyển trò chơi, tên miền và cài đặt DNS cũng được chuyển sang CID nhận. Chọn Xóa tên miền trong mục Tên miền và DNS. Kiểm tra tên đầy đủ và các trò chơi bị ảnh hưởng. Khi xóa tên miền, các trò chơi liên kết sẽ bị gỡ khỏi danh mục và bản nháp của chúng sẽ bị xóa. Quyền phát hành không cho phép tác nhân xóa tên miền. Mỗi tên miền trò chơi chỉ được đăng ký một lần. Sau khi xóa, không ai có thể đăng ký lại tên miền đó.

## Nội dung trò chơi và yêu cầu tuổi tác

Mọi nhà sáng tạo đều có thể phát hành trò chơi cờ bạc mà không cần đặc quyền. Cenaca và nhà sáng tạo chỉ được cung cấp hoặc quảng bá các trò chơi này tại nơi pháp luật cho phép và đã có đủ giấy phép cần thiết. Cả hai phải tuân thủ pháp luật tại nơi hoạt động và nơi người chơi đang ở.

Trước khi người chơi đặt cược, hãy công khai đầy đủ luật chơi, cách cược, mức cược tối thiểu và tối đa, từng tỷ lệ trả thưởng, xác suất của từng kết quả và xác suất trúng thưởng cùng cách tính, điều kiện xác định thắng, thua hoặc hòa, cách tính và phân chia tiền thưởng, tỷ lệ hoàn trả lý thuyết cho người chơi (RTP) nếu áp dụng, mọi khoản phí, cách quyết toán và điều kiện rút tiền. Nêu rõ cách xử lý gián đoạn, lỗi, hủy cược và tranh chấp. Người chơi phải có thể xem luật bất cứ lúc nào trong khi chơi.

Nếu xác suất thay đổi theo thao tác của người chơi, dữ liệu thời gian thực hay yếu tố khác, phải giải thích các yếu tố ảnh hưởng và cách tính. Ghi rõ các giá trị ước tính và không trình bày chúng như xác suất chính xác.

Trò chơi phải vận hành đúng luật đã công bố. Cấm khai sai tỷ lệ trả thưởng, xác suất hay RTP, thao túng kết quả hoặc số ngẫu nhiên, hoặc âm thầm điều chỉnh xác suất thắng theo danh tính, số dư, lịch sử thắng thua hay số tiền nạp. Không được thay đổi tỷ lệ trả thưởng, điều kiện thắng hay quy tắc quyết toán của các cược đã nhận. Cấm tạo người chơi giả, làm giả lịch sử trúng thưởng hay dữ liệu giao dịch, che giấu điều kiện ảnh hưởng đến số tiền nhận được hoặc cam kết chắc chắn có lãi, bảo toàn vốn hay sinh lời không rủi ro.

Cảnh báo rõ rằng người chơi có thể mất toàn bộ tiền cược. Không cung cấp dịch vụ cờ bạc cho người dưới 25 tuổi hoặc chưa đạt độ tuổi tối thiểu cao hơn theo luật địa phương. Không khuyến khích vay tiền để cược, cố gỡ lỗ hoặc chi tiêu quá mức.

Với từng cược, lưu phiên bản luật áp dụng, tỷ lệ trả thưởng, thông tin xác suất đã công bố, số tiền người chơi xác nhận, nguồn kết quả và căn cứ tính tiền thưởng. Khi mất kết nối, hòa, hủy cược hoặc có tranh chấp về kết quả, hãy xem xét theo luật công bố trước khi đặt cược. Không được truy thu phí.

Hãy chuẩn bị đủ tiền thưởng trước khi nhận cược hay đăng ký tham gia. Sau khi xác minh kết quả, có thể cộng tiền thưởng vào số dư trong trò chơi theo luật đã công bố. Không bắt buộc tự động chuyển tiền cho người chơi ngay khi ván đấu kết thúc. Thời gian theo dõi 72 giờ của đơn hàng thông thường không làm thay đổi thời hạn rút tiền.

Mọi khoản thanh toán bằng tiền thật của người chơi phải qua Cenaca Checkout chính thức. Đơn vị vận hành trò chơi (nhà sáng tạo) không được thu tiền riêng, yêu cầu chuyển trực tiếp vào ví, dùng kênh thu tiền bên thứ ba hoặc dùng cách khác để né cổng thanh toán chính thức.

Nếu trò chơi hỗ trợ rút tiền và bạn muốn rút, bạn phải gửi yêu cầu trong vòng 24 giờ kể từ khi từng khoản nạp vào trò chơi được xác nhận. Cenaca vẫn tiếp nhận yêu cầu muộn nhưng không thể bảo đảm xử lý nhanh các tranh chấp phát sinh do yêu cầu muộn. Người chơi có thể nạp số dư trong trò chơi qua Cenaca Checkout chính thức. Nếu trò chơi cho phép rút tiền, nhà sáng tạo phải chuyển tiền ngay khi người chơi yêu cầu. Toàn bộ số tiền phải được ghi có vào số dư Cenaca của CID người chơi trong vòng 24 giờ kể từ yêu cầu ban đầu. Chỉ phê duyệt hoặc phát giao dịch là chưa đủ. Việc chờ nền tảng quyết toán không gia hạn thời hạn này. Mỗi khoản nạp có thời hạn riêng. Nạp thêm tiền không làm thay đổi thời hạn của khoản nạp trước. Yêu cầu muộn không miễn nghĩa vụ chi trả của nhà sáng tạo và không kéo dài thời hạn khiếu nại 72 giờ của đơn hàng thông thường, tính từ lúc xác nhận thanh toán. Nếu đã hết hạn, hãy liên hệ bộ phận hỗ trợ và cung cấp mã đơn hàng.

Nhà sáng tạo không được trì hoãn việc chi trả vì đang chờ quyết toán, thiếu tiền hoặc lý do tương tự. Không được yêu cầu người chơi nạp thêm tiền, đặt cọc hay trả phí mở khóa để rút tiền.

Khi xác nhận có vi phạm, tùy mức độ và pháp luật áp dụng, Cenaca có thể hạn chế quảng bá, tạm dừng thu tiền hoặc quyết toán, khấu trừ doanh thu từ đơn hàng vi phạm và bồi thường cho người chơi bị thiệt hại theo điều khoản, gỡ trò chơi, thu hồi tên miền do nền tảng cấp và xóa bản ghi DNS, hoặc hạn chế hay thu hồi quyền phát hành. Nếu nghi ngờ có hành vi trái pháp luật, Cenaca sẽ hợp tác điều tra với cơ quan có thẩm quyền theo luật định.

Với trò chơi không có yếu tố cờ bạc, nhà sáng tạo có đặc quyền không cần nộp trước cho Cenaca giấy tờ chứng minh đủ điều kiện hoạt động tại từng khu vực. Mọi nhà sáng tạo đều phải tuân thủ cùng một bộ quy tắc về cờ bạc. Không đặc quyền hay phê duyệt nào của nền tảng có thể thay thế giấy phép pháp luật yêu cầu.

Nhãn các trò chơi dành cho người lớn “Chỉ dành cho người trưởng thành” trong danh sách. Trước khi hiển thị nội dung dành cho người lớn trên trang web trò chơi của nhà sản xuất, hãy nói rõ rằng trò chơi có chứa nội dung cho người lớn và yêu cầu người chơi nhập tuổi của họ. Chặn truy cập cho một tuổi thiếu hoặc vô hiệu, tuổi dưới 25 hoặc tuổi dưới mức tối thiểu địa phương cao hơn. Các trò chơi thiếu thông báo hoặc nhập tuổi sẽ bị xóa. Việc khai thác tình dục trẻ vị thành niên, hình ảnh thân mật không đồng ý và các nội dung bất hợp pháp khác bị cấm.

Trước khi gửi trò chơi hoặc bản cập nhật theo cách thủ công hay qua AI, hãy kiểm tra giấy phép, giới hạn khu vực và độ tuổi cùng quy trình thanh toán qua Cenaca Checkout. Với trò chơi cờ bạc, đối chiếu từng thông tin công bố trước khi cược, gồm tỷ lệ trả thưởng, xác suất và điều kiện thắng, với cách trò chơi thực sự vận hành. Dừng gửi nếu có mục thiếu hoặc không khớp. Với trò chơi dành cho người lớn, hãy thử bỏ trống tuổi, nhập tuổi không hợp lệ, 24 tuổi và tuổi đủ điều kiện. Không tải nội dung người lớn trước khi xác nhận đủ tuổi.

Nếu số dư sau phạt lớn hơn 0 nhưng thấp hơn phí mạng, toàn bộ số dư được quyên tặng vào địa chỉ phí mạng. Phí dịch vụ và số tiền nhà sáng tạo nhận đều bằng 0. Nếu bằng phí mạng thì quyết toán bình thường.

## Publish với một agent AI

Mọi nhà sáng tạo đều có thể phát hành trò chơi cờ bạc tại nơi pháp luật cho phép và đã có đủ giấy phép. Phải công bố tỷ lệ trả thưởng, xác suất, điều kiện thắng, phí và quy tắc chi trả trước khi đặt cược. Mọi khoản thanh toán của người chơi phải qua Cenaca Checkout.

Với trò chơi không có yếu tố cờ bạc, nhà sáng tạo có đặc quyền không cần nộp trước cho Cenaca giấy tờ chứng minh đủ điều kiện hoạt động tại từng khu vực. Mọi nhà sáng tạo đều phải tuân thủ cùng một bộ quy tắc về cờ bạc. Không đặc quyền hay phê duyệt nào của nền tảng có thể thay thế giấy phép pháp luật yêu cầu.

Trước khi gửi trò chơi hoặc bản cập nhật theo cách thủ công hay qua AI, hãy kiểm tra giấy phép, giới hạn khu vực và độ tuổi cùng quy trình thanh toán qua Cenaca Checkout. Với trò chơi cờ bạc, đối chiếu từng thông tin công bố trước khi cược, gồm tỷ lệ trả thưởng, xác suất và điều kiện thắng, với cách trò chơi thực sự vận hành. Dừng gửi nếu có mục thiếu hoặc không khớp. Với trò chơi dành cho người lớn, hãy thử bỏ trống tuổi, nhập tuổi không hợp lệ, 24 tuổi và tuổi đủ điều kiện. Không tải nội dung người lớn trước khi xác nhận đủ tuổi.

Đối với Sites Hosting theo dõi trang web-dns. Direct IP Hosting · Kết nối với MCP Endpoint bên dưới. Initialize, gửi thông báo bắt đầu, sau đó yêu cầu công cụ/list. Sử dụng công cụ/call với tên công cụ chính xác và các đối số. Bắt đầu mà không có credentials Gọi begin_creator_authorization với game_name, tiền tố, domain_mode và server_ip. Sử dụng hiện có cho một miền đã sở hữu. Đối với các chỉnh sửa bao gồm game_id gốc.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Mở verification_url chính xác, bao gồm cả truy vấn của nó, trong hồ sơ trình duyệt Cenaca thông thường của người dùng. Nếu bạn đã đăng xuất, hãy đăng nhập ở đó; một phiên hiện có sẽ tiếp tục ngay lập tức. Trong chi tiết kết nối Agent, đọc browser_receipt riêng tư, sau đó gọi finish_creator_authorization với nó và mã device_code phù hợp. CLI địa phương nhận được nhận tự động khi mở trên cùng một máy tính. Đọc owner_cid từ câu trả lời. Mở trang chủ hoặc bỏ phiếu chỉ với device_code để lại nhiệm vụ chờ đợi. Nhiệm vụ hết hạn trong 10 phút; token người chơi một trò chơi kéo dài một giờ. Không bao giờ chia sẻ bất kỳ bí mật nào trong chat hoặc nhật ký.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

Đối với Sites Hosting theo dõi trang web-dns. Địa chỉ IP trực tiếp · Call prepare_domain_registration. Nếu already_registeredSử dụng lại domain. Nếu không, hãy gửi toàn bộ owner_cid và tên máy chủ cho người dùng và hỏi “Đăng ký miền này dưới CID này?” Đợi một yes rõ ràng, sau đó gọi register_game_domain với confirmed_cid and this confirmation_id. Gọi bind_game_domain Tình trạng khảo sát cứ sau 5 giây; chỉ có thể chọn state=ready. Dừng lại sau mười phút và tiếp tục trên cùng một miền. Bind chỉ sử dụng IP được ủy quyền. Để thay đổi một mục tiêu được cấu hình, chủ sở hữu sử dụng Domains & DNS. Chọn tên miền trước khi xuất bản. Đọc category_options và phương tiện hiện có từ get_publishing_context; giữ khóa máy chủ trò chơi hiện có. Chỉ phát hành một khóa khi thiết lập backend lần đầu tiên.

Tải lên một ảnh bìa chính và 1–5 ảnh quảng bá theo thứ tự hiển thị. Bạn có thể thêm một video MP4 tối đa 64 MiB. Trang trò chơi hiển thị trình phát trước nếu có video, nếu không sẽ hiển thị ảnh quảng bá đầu tiên.

Dùng tỷ lệ 16:10 cho thẻ trò chơi và ảnh bìa chính (ví dụ 1920 × 1200 / 2560 × 1600 px), và 16:9 cho ảnh và video quảng bá (1080P (1920 × 1080) / 2K (2560 × 1440) px). Khi hiển thị, hệ thống cắt quanh tâm. Nội dung hẹp hơn tỷ lệ đích bị cắt trên và dưới, còn nội dung rộng hơn bị cắt hai bên.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Đặt toàn bộ tên trò chơi, logo và chữ quan trọng trong nửa trên của ảnh bìa sau khi cắt. Với ảnh 2560 × 1600 px, mép dưới của các nội dung này nên nằm phía trên đường giữa, cách mép trên 800 px. Nửa dưới có lớp phủ tối dần, bên trên hiển thị tên trò chơi, mô tả ngắn và giá.

Gửi original_price và price dưới dạng chuỗi số thập phân USD, tối đa sáu chữ số sau dấu thập phân và tối đa 1.000.000 mỗi giá. Giá gốc phải bằng hoặc cao hơn giá hiện tại. Đặt price bằng 0 để chơi miễn phí, kể cả khuyến mãi vẫn giữ giá gốc dương. Giá hiện tại nếu dương phải từ 0,01 trở lên. Kiểm tra quyền của người chơi quay lại qua nền tảng hoặc /developer/v1/access/verify. Nhận trò chơi miễn phí không cần đơn đã thanh toán.

Chỉ bạn mới xem được lịch sử mua của mình. Khi giao dịch mở khóa được xác nhận hoặc bạn khởi chạy thành công trò chơi đã phát hành lần đầu lúc giá hiện tại bằng 0, CID của bạn nhận quyền truy cập lâu dài. Quyền này vẫn còn khi đổi giá hoặc chủ sở hữu. Xem trang, thêm vào mục yêu thích hay mua vật phẩm trong trò chơi không mở khóa trò chơi. Trò chơi bị đình chỉ hoặc gỡ có thể còn trong lịch sử nhưng không chơi được.

Staging giữ lên đến 50 MiB cho mỗi người sáng tạo. Khi đạt được dung lượng, các tệp tạm thời được tải lên lần cuối ít nhất 24 giờ trước có thể được phục hồi. Tải lại bản gốc nếu ID tải lên đã hết hạn. Các hình ảnh được xuất bản vẫn còn có sẵn. Tải lên logo (512 KiB tối đa) và 1-5 hình ảnh (1 MiB mỗi), PNG, JPEG hoặc WebP. Sử dụng upload_game_media một lần cho mỗi tệp với kind=logo hoặc promotion và raw base64 trong dữ liệu. Gửi ID được trả về như logo_upload và promotional_images:[{upload_id:...}. Đối với hình ảnh quảng cáo hiện có sử dụng {id:...}. Sử dụng 1-3 giá trị thể loại khác nhau chính xác như trả về. Tên: lên đến 80 ký tự; Mô tả: lên đến 4000. Đặt integration_confirmed=true chỉ sau khi thử nghiệm, sau đó gọi prepare_game_publication.

Trước khi EACH công bố hoặc cập nhật, gọi prepare_game_publication Với danh sách cuối cùng đầy đủ. Gửi full owner_cid, game_name và game_url thực tế trong trò chuyện và hỏi: ‘Public this game under this CID?’ Sự im lặng, một xác nhận miền trước đó hoặc một bản phát hành trước đó là không đủ. Sau đó gọi publish_game với các trường giống hệt nhau cộng với confirmed_cid và confirmation_id. Nếu giảm thì dừng lại. Nếu chi tiết, tài khoản hoặc phiên thay đổi, hoặc xác nhận mười phút hết hạn, hãy chuẩn bị và yêu cầu lại. Kiểm tra đã xuất bản, game_id và sửa đổi sau khi xuất bản.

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

CLI thay thế (Node 20+): tải publisher.mjs và publish-example.mjs cùng nhau. Đặt JSON bên dưới bên cạnh hình ảnh của bạn, thay thế IP mẫu và tệp, và chạy các lệnh theo thứ tự. Đặt CENACA_PUBLISH_STATE_DIR thành một thư mục riêng cho mỗi trò chơi bên ngoài kho lưu trữ và webroot. Bước chìa khóa viết game-server.env ở đó. Cài đặt nó trên backend đáng tin cậy, kiểm tra đăng nhập và thanh toán, sau đó thay đổi integration_confirmed thành true trước khi gửi.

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

CLI mở trình duyệt mặc định trên máy tính đang chạy nó. Đăng ký ở đó chỉ khi cần thiết. Đối với một đại lý từ xa, hãy sử dụng phương pháp nhận trình duyệt/MCP ở trên trong hồ sơ trình duyệt của người dùng. Đối với miền và gửi, chạy một lần mà không có CID để có được câu hỏi; gửi nó trong chat và chờ đợi. Chỉ sau khi xác nhận rerun với CID được xác nhận đầy đủ như là đối số cuối cùng. Nếu một câu trả lời bị mất, hãy kiểm tra trạng thái tên miền hoặc get_integration_status trước khi quyết định xem có nên làm lại hay không.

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

## Kết nối một trò chơi được lưu trữ trên Sites

Publish game trong Sites. Đăng ký hoặc chọn miền Cenaca của riêng bạn. Trong cài đặt tên miền tùy chỉnh của trang web được công bố, thêm tên máy chủ trò chơi đầy đủ mà không có https:// hoặc một con đường. Giữ các bản ghi DNS được phát hành cho tên máy chủ đó.

Trong Domains and DNS, chọn Configure DNS → Connect to Sites. Phù hợp các hàng với Sites: CNAME, TXT, TXT. Trên mỗi hàng, sao chép tên máy chủ vào hộp bên trái và giá trị vào hộp phải. Nếu Sites chỉ hiển thị hai hàng, hãy để cặp cuối cùng trống. Save, sau đó trở lại Sites và xác nhận rằng bạn đã thêm các bản ghi. Chỉ có bước ủy quyền đại lý cần URL Site được xuất bản ban đầu.

Đối với một đại lý, hãy bắt đầu phiên tạo bằng các trường bên dưới. Xác nhận CID đầy đủ trước khi đăng ký. Thêm tên máy chủ đã đăng ký vào dự án này bằng cách sử dụng kết nối hoặc cài đặt Sites của người sáng tạo. Chuyển validation_records của nó không thay đổi sang bind_game_domain. Để thay thế một mục tiêu hiện có, hãy sử dụng prepare_sites_binding với các bản ghi đó, hiển thị CID, mục tiêu cũ và mới cho chủ sở hữu, sau đó gửi cùng một bản ghi và xác nhận sau khi phê duyệt. Tái sử dụng một liên kết giống hệt nhau trên retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Phân tích mỗi 5 giây. Một khi dns_ready là đúng, hãy xác nhận các bản ghi DNS trong Sites hoặc làm mới trạng thái miền tùy chỉnh ở đó. Chờ cho HTTPS và state=ready, mở trò chơi bằng cách sử dụng URL tùy chỉnh, sau đó chọn nó để xuất bản. Nếu chờ đợi, hãy kiểm tra tên TXT chính xác, giá trị và trạng thái chứng chỉ của nhà cung cấp; tiếp tục với cùng một miền. Giữ thông tin xác thực và xác minh đơn đặt hàng trong một backend đáng tin cậy. Việc ràng buộc miền một mình không xuất bản danh sách. Xác nhận CID riêng biệt trước khi xuất bản. Khi phát hành, hãy xóa tên máy chủ khỏi trang web của bạn cũng vậy.

## Lấy lại một trò chơi hiện có sau khi chuyển quyền sở hữu

1. Xác định trò chơi gốc. Trong Tài khoản chủ sở hữu mới → Trò chơi của tôi, mở Edit và sao chép UUID sau #games/ từ URL. Ghi lại URL chính xác của trò chơi, tiền tố, cổng và trạng thái danh sách hiện tại. Cùng một ID trò chơi, tên miền, DNS target và người chơi mua hàng mang lại. Một danh sách trực tiếp vẫn còn sống; một dự thảo hoặc tạm ngừng danh sách giữ nguyên trạng thái của nó. Việc chuyển nhượng hủy bỏ khóa trò chơi của chủ sở hữu cũ, trợ cấp AI và các phiên đăng nhập trò chơi. Tài khoản lưu trữ, mã nguồn, truy cập máy chủ và cơ sở dữ liệu đơn đặt hàng của trò chơi phải được chuyển giao riêng biệt.

2. Bắt đầu một ủy quyền người sáng tạo mới cho UUID đó. Đối với một miền được quản lý sử dụng domain_mode="existing" và tiền tố hiện tại của nó. Omit server_ip cho một miền đã được cấu hình. Cung cấp cổng chỉ cho một cổng HTTPS không chuẩn. Đối với một danh sách di sản được hỗ trợ trên máy chủ bên ngoài, hãy cung cấp game_id và game_url được lưu trữ chính xác mà không có tiền tố được quản lý. Thay thế tất cả các giá trị mẫu bên dưới. Mở verification_url chính xác trong hồ sơ trình duyệt của chủ sở hữu mới và kiểm tra CID đầy đủ hiển thị ở đó.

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

3. Trong cùng một nhiệm vụ trình duyệt đã đăng nhập, lấy browser_receipt từ chi tiết kết nối Agent. Chuyển nó riêng tư với phù hợp device_code để finish_creator_authorization. Một kết quả đang chờ có nghĩa là đợi khoảng thời gian trả về (thường là 5 giây); nhiệm vụ hết hạn sau 10 phút. Trên sự chấp thuận sử dụng access_token như là người mang cho get_publishing_context. So sánh owner_cid, game_id, game_url và, đối với một miền được quản lý, domain.game và domain.state (đã sẵn sàng). Hiển thị CID và trò chơi đầy đủ cho người dùng và xác nhận người nhận dự định trước khi thay đổi thông tin. Nếu bất cứ điều gì khác nhau, dừng lại và mở lại một nhiệm vụ mới với tài khoản chính xác. Reautorize sau khi token expiry (một giờ) hoặc trình duyệt đăng xuất.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. Trên backend đáng tin cậy, hãy kiểm tra server_key_configured. Nếu false, hãy gọi issue_game_server_key với rotate=false một lần. Lời bài hát: The Returned server_key Cá nhân như CENACA_GAME_KEY Bên cạnh bản gốc CENACA_GAME_ID, cập nhật từng phiên bản backend trò chơi và tải lại dịch vụ. Giữ cơ sở dữ liệu đơn đặt hàng và hoàn thành hiện có. Chìa khóa chỉ được trả về khi phát hành. Nếu đã được cấu hình, hãy sử dụng lại khóa cài đặt của chủ sở hữu mới. Nếu nó bị thiếu, bị mất hoặc phản ứng phát hành đã được thời gian ra, đọc lại ngữ cảnh và hỏi chủ sở hữu trước khi quay=true; rotation vô hiệu hóa các phiên trò chơi đang hoạt động. Giữ các phím, token và hóa đơn ra khỏi chat, client builds, Git và logs. Nếu chủ sở hữu không có quyền truy cập vào máy chủ trò chơi, báo cáo rằng cài đặt backend đang chờ.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

Tùy chọn CLI trên máy tính của chủ sở hữu mới: sử dụng các đối số trong ví dụ bắt đầu như handover.json. Sử dụng một CENACA_PUBLISH_STATE_DIR riêng ngoài dự án và web root. Với publisher.mjs và publish-example.mjs cùng nhau, chạy ủy quyền, sau đó trạng thái. Sau khi xác nhận CID, chỉ chạy khóa khi server_key_configured là false. Cài đặt game-server.env tư nhân kết quả trên backend được ủy quyền; tiếp tục với bước 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Kiểm tra từ URL trò chơi công cộng. Sử dụng đăng nhập người chơi mới, trao đổi mã mới với khóa mới thông qua /developer/v1/access/exchangeSau đó gọi /developer/v1/access/verify. Kiểm tra ID trò chơi, CID người chơi và cờ được phép. Đối với các trò chơi trả tiền, hãy xác minh rằng một người mua hiện có giữ quyền truy cập và tài khoản chưa thanh toán vẫn bị khóa. Khi thanh toán được sử dụng, hãy làm theo phần thanh toán chỉ với đơn đặt hàng thử nghiệm; kiểm tra tìm kiếm đơn đặt hàng và giao hàng idempotent mà không cấp các mặt hàng thực sự hoặc gửi tiền. Cuối cùng đọc get_integration_status và xác nhận trạng thái danh sách dự kiến. Báo cáo ID trò chơi, CID, URL, kiểm tra đã qua và bất cứ điều gì chưa được xác minh. server_key_configured=true chỉ chứng minh nền tảng phát hành một khóa.

Nếu ủy quyền trả về 401/403, hãy kiểm tra CID đã ký, nhận nhiệm vụ và token hết hạn. Đối với 404/409, hãy kiểm tra UUID gốc, tiền tố, URL, cổng và chủ sở hữu tên miền trong My Games và Domains & DNS. Nếu HTTPS thất bại, hãy kiểm tra mục tiêu DNS, chứng chỉ và dịch vụ trò chơi hiện có trước khi thay đổi bất cứ điều gì. Một lần chuyển giao không cần đăng ký tên miền, ràng buộc, tải lên hình ảnh hoặc publish_game. Giữ nguyên bản hoặc trạng thái tạm ngừng và sử dụng kênh hỗ trợ để tạm ngưng. Nếu chủ sở hữu mới yêu cầu riêng để thay đổi và xuất bản danh sách, hãy làm theo phần xuất bản và nhận được xác nhận mới cho hành động đó.

## Người chơi login và truy cập

Sử dụng gateway.mjs với gateway-nginx.conf, hoặc thực hiện các kiểm tra tương tự trong backend của bạn. cấu hình GAME_URL Đến chính xác đăng ký HTTPS URL, CENACA_GAME_ID và CENACA_GAME_KEY trên server. Kết nối gateway và game backend với loopback. Bảo vệ các trang trò chơi, API, tài sản và tải xuống tùy chọn tại nguồn gốc. Proxy HTTPS công khai phải thay thế các tiêu đề nhận dạng đến. Giữ cookie chỉ dành cho máy chủ, HttpOnly và Secure.

Đối với mỗi đăng nhập, tạo ra một trạng thái liên kết trình duyệt mới và S256 PKCE verifier/challenge. Gửi browser đến /authorize. Trên /cenaca/callback so sánh trạng thái và trao đổi mã sử dụng một lần và xác minh trên máy chủ. Xác minh mã thông báo truy cập cho trò chơi được yêu cầu và CID hiện tại trên các yêu cầu được bảo vệ. Cho phép chơi chỉ khi được phép=true. Một phiên không được công nhận hoặc hết hạn đòi hỏi phải đăng nhập; một trò chơi bị khóa đòi hỏi người chơi phải mở khóa nó trên Cenaca. Không bao giờ tin tưởng một địa chỉ, CID hoặc cờ thành công được cung cấp bởi trình duyệt.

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

## Checkout, receipts và fulfillment

Mọi khoản thanh toán bằng tiền thật của người chơi phải qua Cenaca Checkout chính thức. Đơn vị vận hành trò chơi (nhà sáng tạo) không được thu tiền riêng, yêu cầu chuyển trực tiếp vào ví, dùng kênh thu tiền bên thứ ba hoặc dùng cách khác để né cổng thanh toán chính thức.

Chữ ký đăng nhập ví chỉ xác minh danh tính. Với mỗi đơn, hãy kiểm tra trò chơi, vật phẩm và số tiền tại trang thanh toán chính thức của Cenaca rồi xác nhận bằng mật khẩu bảo mật. Tiền được trừ từ số dư khả dụng của CID hiện tại.

Nếu trò chơi hỗ trợ rút tiền và bạn muốn rút, bạn phải gửi yêu cầu trong vòng 24 giờ kể từ khi từng khoản nạp vào trò chơi được xác nhận. Cenaca vẫn tiếp nhận yêu cầu muộn nhưng không thể bảo đảm xử lý nhanh các tranh chấp phát sinh do yêu cầu muộn. Người chơi có thể nạp số dư trong trò chơi qua Cenaca Checkout chính thức. Nếu trò chơi cho phép rút tiền, nhà sáng tạo phải chuyển tiền ngay khi người chơi yêu cầu. Toàn bộ số tiền phải được ghi có vào số dư Cenaca của CID người chơi trong vòng 24 giờ kể từ yêu cầu ban đầu. Chỉ phê duyệt hoặc phát giao dịch là chưa đủ. Việc chờ nền tảng quyết toán không gia hạn thời hạn này. Mỗi khoản nạp có thời hạn riêng. Nạp thêm tiền không làm thay đổi thời hạn của khoản nạp trước. Yêu cầu muộn không miễn nghĩa vụ chi trả của nhà sáng tạo và không kéo dài thời hạn khiếu nại 72 giờ của đơn hàng thông thường, tính từ lúc xác nhận thanh toán. Nếu đã hết hạn, hãy liên hệ bộ phận hỗ trợ và cung cấp mã đơn hàng.

Nhà sáng tạo không được trì hoãn việc chi trả vì đang chờ quyết toán, thiếu tiền hoặc lý do tương tự. Không được yêu cầu người chơi nạp thêm tiền, đặt cọc hay trả phí mở khóa để rút tiền.

Xác minh CID người nhận và dùng địa chỉ nạp cố định hiện tại trên mạng đã chọn. Kiểm tra số tiền thực nhận sau phí Relay. Chuyển sai địa chỉ không xóa nghĩa vụ, nhà sáng tạo chịu tổn thất và phí thu hồi.

Tra lại CID trước khi trả. Trên từng mạng, tokens liệt kê token có thể gửi và settlementToken là token được ghi có sau phí. Địa chỉ cũ vẫn ghi có theo token gốc. Nếu địa chỉ hoặc token thay đổi, hãy kiểm tra lại. Đối soát giao dịch đã gửi trước khi thử lại.

Khi rút khỏi trò chơi, nhà sáng tạo phải tra địa chỉ Relay theo CID đã xác minh và trả từ ví ngoài của chính mình. Lưu mã rút, mạng, hai địa chỉ, số tiền và mã giao dịch. Chỉ tính số thực nhận. Khi khiếu nại chưa nhận được tiền, các phương thức khác được coi là chưa thanh toán.

Mỗi lần thanh toán phải hoàn tất trong tab mới của Cenaca Checkout. Giữ tab trò chơi mở. Nếu trình duyệt chặn, hiển thị liên kết với target="_blank" và rel="noopener noreferrer". Kiểm tra thanh toán trên máy chủ trước khi giao hàng.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

Với mỗi lần mua quyền chơi hoặc vật phẩm, chuyển người chơi đến checkout_url đầy đủ của đơn tương ứng. Trang thanh toán là https://game.cenaca.com/checkout. Mã đơn nằm sau dấu # và mã QR mở đúng đơn đó.

Sử dụng sdk.mjs và Node 24+ example.mjs chạy. Đặt CENACA_ORDERS_DB thành đường dẫn tuyệt đối trên lưu trữ vĩnh viễn tư nhân. Giá cả và mục đến từ danh mục máy chủ của bạn. Tiếp tục một order_ref và người chơi dự kiến CID, trò chơi, mục và số tiền trước khi tạo lệnh. Một retry cho cùng một mua hàng phải tái sử dụng order_ref. Gửi người chơi đến checkout_url trả về để xác nhận trên Cenaca. Dùng số dư Cenaca với currency là USD và tối đa sáu chữ số thập phân. Trò chơi không được yêu cầu mật khẩu bảo mật hay khóa riêng.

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

Thăm dò biên nhận trên máy chủ. Đối chiếu id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose với bản ghi mua hàng đã lưu. Với 1.50 USD, giá trị cần có là amount_micros="1500000". Chỉ cấp vật phẩm thật khi status=paid, purpose=item, test_mode=false. Dùng ID biên nhận duy nhất và ghi nhận thay đổi kho cùng việc giao hàng trong một giao dịch. Với pending/processing, tiếp tục kiểm tra ngầm kể cả khi trình duyệt đã đóng. Với expired/cancelled, không giao vật phẩm. Không tin URL chuyển về. Giao ngay sau khi thanh toán được xác nhận, độc lập với việc chi trả cho nhà sáng tạo.

Để xuất bản thủ công, hãy chọn miền đã sẵn sàng, mở Server key trong biểu mẫu danh sách, tạo khóa và cài đặt nó trên backend của bạn. Điều này tạo ra một bản phác thảo riêng tư; mở lại tên miền sử dụng ID trò chơi tương tự. Để xuất bản đại lý, hãy sử dụng issue_game_server_key sau khi chọn miền. Kiểm tra checkout từ phiên dự thảo của chủ sở hữu. Các ví dụ bao gồm Exposes GET /player, POST /shop/checkout với {"sku":"map-pack"}, và POST /shop/status Đằng sau Gateway Gửi yêu cầu cùng nguồn gốc từ trang trò chơi. Sử dụng checkout_url trả về trong trình duyệt và mở lại trò chơi để hòa giải. Một hóa đơn kiểm tra trả tiền phải để lại owns_map_pack false.

Định giá bằng USD. Trừ token phụ trước, sau đó dùng token chính nếu cần. Quyết toán bằng số USDT và USDC thực trả. Phân bổ tiền phạt và phí mạng theo tỷ lệ trước khi tính phí dịch vụ. Không bù chênh lệch tỷ giá.

Khi thanh toán bằng số dư được tiếp nhận, đơn hàng gắn với CID của nhà sáng tạo ban đầu. Sau khi chuyển giao trò chơi, chủ mới chỉ nhận tiền từ đơn hàng mới.

Phí chuẩn là 10%, mức ưu đãi hiện tại là 5%. Trừ tiền phạt rồi phí mạng (tối thiểu 0,50 USD), sau đó áp dụng tỷ lệ đã chốt cho phần còn lại.

Thu nhập ròng bằng USDT/USDC được chuyển vào PDA Solana của CID đó. Mỗi đơn thông thường được theo dõi 72 giờ từ lúc xác nhận thanh toán. Khiếu nại hoặc đóng băng thủ công tạm dừng đồng hồ cho đến khi mọi hạn chế được gỡ bỏ. Đơn ưu tiên vào hàng đợi quyết toán ngay khi xác nhận thanh toán.

Nếu số dư sau phạt lớn hơn 0 nhưng thấp hơn phí mạng, toàn bộ số dư được quyên tặng vào địa chỉ phí mạng. Phí dịch vụ và số tiền nhà sáng tạo nhận đều bằng 0. Nếu bằng phí mạng thì quyết toán bình thường.

## Tích hợp rút tiền và khiếu nại quá hạn

Nếu trò chơi hỗ trợ rút tiền và bạn muốn rút, bạn phải gửi yêu cầu trong vòng 24 giờ kể từ khi từng khoản nạp vào trò chơi được xác nhận. Cenaca vẫn tiếp nhận yêu cầu muộn nhưng không thể bảo đảm xử lý nhanh các tranh chấp phát sinh do yêu cầu muộn. Người chơi có thể nạp số dư trong trò chơi qua Cenaca Checkout chính thức. Nếu trò chơi cho phép rút tiền, nhà sáng tạo phải chuyển tiền ngay khi người chơi yêu cầu. Toàn bộ số tiền phải được ghi có vào số dư Cenaca của CID người chơi trong vòng 24 giờ kể từ yêu cầu ban đầu. Chỉ phê duyệt hoặc phát giao dịch là chưa đủ. Việc chờ nền tảng quyết toán không gia hạn thời hạn này. Mỗi khoản nạp có thời hạn riêng. Nạp thêm tiền không làm thay đổi thời hạn của khoản nạp trước. Yêu cầu muộn không miễn nghĩa vụ chi trả của nhà sáng tạo và không kéo dài thời hạn khiếu nại 72 giờ của đơn hàng thông thường, tính từ lúc xác nhận thanh toán. Nếu đã hết hạn, hãy liên hệ bộ phận hỗ trợ và cung cấp mã đơn hàng.

Nhà sáng tạo không được trì hoãn việc chi trả vì đang chờ quyết toán, thiếu tiền hoặc lý do tương tự. Không được yêu cầu người chơi nạp thêm tiền, đặt cọc hay trả phí mở khóa để rút tiền.

Hãy khiếu nại trong lịch sử chi tiêu trong vòng 72 giờ từ khi xác nhận thanh toán, kể cả với đơn quyết toán ngay. Đóng băng tạm dừng thời gian quyết toán thông thường nhưng không gia hạn khiếu nại. Sau thời hạn này, hãy cung cấp mã đơn cho bộ phận hỗ trợ. Quyền theo luật của bạn vẫn được bảo đảm.

Nếu sau 24 giờ kể từ khi yêu cầu rút mà bạn chưa nhận đủ tiền từ đơn vị vận hành trò chơi, hãy khiếu nại ngay với Cenaca. Vào Trung tâm tài khoản → Lịch sử chi tiêu, mở đơn nạp liên quan, chọn khiếu nại đơn và ghi lý do, thời điểm cùng múi giờ, số tiền, mạng và mã rút nếu có.

Trước khi cộng tiền, kiểm tra game, buyer_cid, order_ref, item và amount_micros trên máy chủ. Yêu cầu currency=USD, purpose=item, status=paid và test_mode=false. Ghi đơn và cộng tiền đúng một lần. Khi rút, giữ tiền bằng thao tác nguyên tử và lưu thời điểm ban đầu, số dư, số tiền, mạng, CID đã xác minh và địa chỉ Relay. Dùng lại mã rút khi thử lại, không trả hai lần hoặc đặt lại hạn 24 giờ.

Phân biệt đã yêu cầu, đang xử lý và đã nhận. Lưu tham chiếu sau phát giao dịch, khi hết thời gian chờ kiểm tra giao dịch gốc trước. Chỉ đánh dấu đã trả sau xác nhận cuối cùng và đối chiếu mạng, token, tiền thực nhận, địa chỉ. Khi chắc chắn thất bại và chưa trả, giải phóng khoản giữ trên sổ có thể kiểm tra hoặc tiếp tục an toàn theo mã gốc. Giữ trạng thái chờ đối chiếu nếu chưa rõ. Trang thanh toán thu tiền người chơi, nhà sáng tạo trả từ quỹ riêng. Lô quyết toán không chứng minh người chơi đã nhận tiền.

Xác minh CID người nhận và dùng địa chỉ nạp cố định hiện tại trên mạng đã chọn. Kiểm tra số tiền thực nhận sau phí Relay. Chuyển sai địa chỉ không xóa nghĩa vụ, nhà sáng tạo chịu tổn thất và phí thu hồi.

Tra lại CID trước khi trả. Trên từng mạng, tokens liệt kê token có thể gửi và settlementToken là token được ghi có sau phí. Địa chỉ cũ vẫn ghi có theo token gốc. Nếu địa chỉ hoặc token thay đổi, hãy kiểm tra lại. Đối soát giao dịch đã gửi trước khi thử lại.

Khi rút khỏi trò chơi, nhà sáng tạo phải tra địa chỉ Relay theo CID đã xác minh và trả từ ví ngoài của chính mình. Lưu mã rút, mạng, hai địa chỉ, số tiền và mã giao dịch. Chỉ tính số thực nhận. Khi khiếu nại chưa nhận được tiền, các phương thức khác được coi là chưa thanh toán.

Địa chỉ công khai và CID có thể được liên kết với giao dịch, hồ sơ và bài đăng khác. Rút gọn địa chỉ không ẩn danh. Mọi nhà sáng tạo có thể dùng CID đầy đủ bất kỳ để tra địa chỉ nạp cố định cho thanh toán và tranh chấp mà không cần đơn hàng hoặc phiên đăng nhập. Truy vấn không hiển thị ví đăng nhập, email hay số dư. Công bố trước khi tham gia. Bên kế nhiệm phải hạn chế truy cập lịch sử và không dùng dữ liệu thực hiện đơn vào tiếp thị không liên quan.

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

Để đối soát, nhà sáng tạo cung cấp CID, địa chỉ gửi, mạng, token và số tiền gửi chính xác có thể xem mã giao dịch, thời gian, trạng thái và số tiền thực nhận đã xác nhận của các giao dịch Relay khớp. Truy vấn không tiết lộ số dư hoặc thông tin đăng nhập.

Nhập số tiền trước phí. Bỏ txHash để xem tất cả kết quả hoặc cung cấp mã giao dịch trên mạng gửi để xem một giao dịch. Chỉ credited xác nhận đã nhận tiền. Đối chiếu token và số thực nhận với số phải trả. Chỉ tính mỗi cặp mạng và mã giao dịch một lần. Kết quả trống hoặc chậm không chứng minh giao dịch thất bại. Kiểm tra trước khi gửi lại.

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

Dùng dữ liệu cách ly kiểm thử nhận lặp biên lai, nhấn rút nhiều lần, khởi động lại sau phát, nhận thiếu, sai mạng hay địa chỉ, và chưa nhận sau 24 giờ. Đối chiếu số dư, chỉ chi trả một lần và trạng thái người chơi thấy. Khi quá hạn hiển thị đường khiếu nại và cung cấp biên nhận kể cả khi không có mã giao dịch. Ghi thời gian và múi giờ gốc, mã đơn và mã rút, tiền và mạng. Không kèm khóa bí mật hay hồ sơ người khác.

Nếu liên quan nhiều lần nạp, liệt kê các mã và khiếu nại riêng từng đơn cần giữ quyết toán. Nếu không đăng nhập được, không tìm thấy đơn hoặc có chứng cứ mới sau khi có quyết định, liên hệ ngay trung tâm trợ giúp, gửi riêng CID, trò chơi và chứng cứ. Có thể báo khi chưa có mã giao dịch. Đừng công khai khóa, cụm khôi phục, mã xác minh hay thông tin cá nhân chưa che.

## Trò chơi cờ bạc, tiền thưởng và việc rút tiền của người chơi

Mọi nhà sáng tạo đều có thể phát hành trò chơi cờ bạc mà không cần đặc quyền. Cenaca và nhà sáng tạo chỉ được cung cấp hoặc quảng bá các trò chơi này tại nơi pháp luật cho phép và đã có đủ giấy phép cần thiết. Cả hai phải tuân thủ pháp luật tại nơi hoạt động và nơi người chơi đang ở.

Trước khi người chơi đặt cược, hãy công khai đầy đủ luật chơi, cách cược, mức cược tối thiểu và tối đa, từng tỷ lệ trả thưởng, xác suất của từng kết quả và xác suất trúng thưởng cùng cách tính, điều kiện xác định thắng, thua hoặc hòa, cách tính và phân chia tiền thưởng, tỷ lệ hoàn trả lý thuyết cho người chơi (RTP) nếu áp dụng, mọi khoản phí, cách quyết toán và điều kiện rút tiền. Nêu rõ cách xử lý gián đoạn, lỗi, hủy cược và tranh chấp. Người chơi phải có thể xem luật bất cứ lúc nào trong khi chơi.

Nếu xác suất thay đổi theo thao tác của người chơi, dữ liệu thời gian thực hay yếu tố khác, phải giải thích các yếu tố ảnh hưởng và cách tính. Ghi rõ các giá trị ước tính và không trình bày chúng như xác suất chính xác.

Trò chơi phải vận hành đúng luật đã công bố. Cấm khai sai tỷ lệ trả thưởng, xác suất hay RTP, thao túng kết quả hoặc số ngẫu nhiên, hoặc âm thầm điều chỉnh xác suất thắng theo danh tính, số dư, lịch sử thắng thua hay số tiền nạp. Không được thay đổi tỷ lệ trả thưởng, điều kiện thắng hay quy tắc quyết toán của các cược đã nhận. Cấm tạo người chơi giả, làm giả lịch sử trúng thưởng hay dữ liệu giao dịch, che giấu điều kiện ảnh hưởng đến số tiền nhận được hoặc cam kết chắc chắn có lãi, bảo toàn vốn hay sinh lời không rủi ro.

Cảnh báo rõ rằng người chơi có thể mất toàn bộ tiền cược. Không cung cấp dịch vụ cờ bạc cho người dưới 25 tuổi hoặc chưa đạt độ tuổi tối thiểu cao hơn theo luật địa phương. Không khuyến khích vay tiền để cược, cố gỡ lỗ hoặc chi tiêu quá mức.

Với từng cược, lưu phiên bản luật áp dụng, tỷ lệ trả thưởng, thông tin xác suất đã công bố, số tiền người chơi xác nhận, nguồn kết quả và căn cứ tính tiền thưởng. Khi mất kết nối, hòa, hủy cược hoặc có tranh chấp về kết quả, hãy xem xét theo luật công bố trước khi đặt cược. Không được truy thu phí.

Mọi khoản thanh toán bằng tiền thật của người chơi phải qua Cenaca Checkout chính thức. Đơn vị vận hành trò chơi (nhà sáng tạo) không được thu tiền riêng, yêu cầu chuyển trực tiếp vào ví, dùng kênh thu tiền bên thứ ba hoặc dùng cách khác để né cổng thanh toán chính thức.

Hãy chuẩn bị đủ tiền thưởng trước khi nhận cược hay đăng ký tham gia. Sau khi xác minh kết quả, có thể cộng tiền thưởng vào số dư trong trò chơi theo luật đã công bố. Không bắt buộc tự động chuyển tiền cho người chơi ngay khi ván đấu kết thúc. Thời gian theo dõi 72 giờ của đơn hàng thông thường không làm thay đổi thời hạn rút tiền.

Nếu trò chơi hỗ trợ rút tiền và bạn muốn rút, bạn phải gửi yêu cầu trong vòng 24 giờ kể từ khi từng khoản nạp vào trò chơi được xác nhận. Cenaca vẫn tiếp nhận yêu cầu muộn nhưng không thể bảo đảm xử lý nhanh các tranh chấp phát sinh do yêu cầu muộn. Người chơi có thể nạp số dư trong trò chơi qua Cenaca Checkout chính thức. Nếu trò chơi cho phép rút tiền, nhà sáng tạo phải chuyển tiền ngay khi người chơi yêu cầu. Toàn bộ số tiền phải được ghi có vào số dư Cenaca của CID người chơi trong vòng 24 giờ kể từ yêu cầu ban đầu. Chỉ phê duyệt hoặc phát giao dịch là chưa đủ. Việc chờ nền tảng quyết toán không gia hạn thời hạn này. Mỗi khoản nạp có thời hạn riêng. Nạp thêm tiền không làm thay đổi thời hạn của khoản nạp trước. Yêu cầu muộn không miễn nghĩa vụ chi trả của nhà sáng tạo và không kéo dài thời hạn khiếu nại 72 giờ của đơn hàng thông thường, tính từ lúc xác nhận thanh toán. Nếu đã hết hạn, hãy liên hệ bộ phận hỗ trợ và cung cấp mã đơn hàng.

Nhà sáng tạo không được trì hoãn việc chi trả vì đang chờ quyết toán, thiếu tiền hoặc lý do tương tự. Không được yêu cầu người chơi nạp thêm tiền, đặt cọc hay trả phí mở khóa để rút tiền.

Xác minh CID người nhận và dùng địa chỉ nạp cố định hiện tại trên mạng đã chọn. Kiểm tra số tiền thực nhận sau phí Relay. Chuyển sai địa chỉ không xóa nghĩa vụ, nhà sáng tạo chịu tổn thất và phí thu hồi.

Tra lại CID trước khi trả. Trên từng mạng, tokens liệt kê token có thể gửi và settlementToken là token được ghi có sau phí. Địa chỉ cũ vẫn ghi có theo token gốc. Nếu địa chỉ hoặc token thay đổi, hãy kiểm tra lại. Đối soát giao dịch đã gửi trước khi thử lại.

Khi rút khỏi trò chơi, nhà sáng tạo phải tra địa chỉ Relay theo CID đã xác minh và trả từ ví ngoài của chính mình. Lưu mã rút, mạng, hai địa chỉ, số tiền và mã giao dịch. Chỉ tính số thực nhận. Khi khiếu nại chưa nhận được tiền, các phương thức khác được coi là chưa thanh toán.

Trước khi cộng tiền, kiểm tra game, buyer_cid, order_ref, item và amount_micros trên máy chủ. Yêu cầu currency=USD, purpose=item, status=paid và test_mode=false. Ghi đơn và cộng tiền đúng một lần. Khi rút, giữ tiền bằng thao tác nguyên tử và lưu thời điểm ban đầu, số dư, số tiền, mạng, CID đã xác minh và địa chỉ Relay. Dùng lại mã rút khi thử lại, không trả hai lần hoặc đặt lại hạn 24 giờ.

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

Phân biệt đã yêu cầu, đang xử lý và đã nhận. Lưu tham chiếu sau phát giao dịch, khi hết thời gian chờ kiểm tra giao dịch gốc trước. Chỉ đánh dấu đã trả sau xác nhận cuối cùng và đối chiếu mạng, token, tiền thực nhận, địa chỉ. Khi chắc chắn thất bại và chưa trả, giải phóng khoản giữ trên sổ có thể kiểm tra hoặc tiếp tục an toàn theo mã gốc. Giữ trạng thái chờ đối chiếu nếu chưa rõ. Trang thanh toán thu tiền người chơi, nhà sáng tạo trả từ quỹ riêng. Lô quyết toán không chứng minh người chơi đã nhận tiền.

## Xử lý sự cố và xác minh

Ngay cả với HTTP 200, phản hồi JSON-RPC vẫn có thể chứa error hoặc result.isError. Kiểm tra structuredContent.error.status và thông báo. Với 400, kiểm tra tham số và giá trị chính xác của thể loại. Nếu tiền tố bị chiếm hoặc gặp 409, hãy đọc ngữ cảnh hiện tại. Dùng lại tên miền bạn sở hữu. Với tên hoặc đích mới, phải xin lại sự đồng ý qua trình duyệt. Nếu DNS vẫn đang chờ, kiểm tra riêng IP công cộng đã cấu hình, DNS có thẩm quyền và TLS của máy chủ. Tiếp tục bản nháp cũ sau khi bản ghi được cập nhật.

401: gia hạn phiên người chơi chính xác hoặc trợ cấp người sáng tạo. 402: Mở trang mở khóa nền tảng. 403: Kiểm tra chủ sở hữu, được cấp trò chơi, đình chỉ và đồng ý; dừng lại nếu truy cập bị từ chối. 413/415: thay đổi kích thước hoặc mã hóa lại hình ảnh thực tế dưới dạng PNG/JPEG/WebP. 429: chậm lại và tôn vinh Retry-After nếu hiện tại. Trên timeouts/5xx sử dụng bounded backoff. Sau một ấn phẩm không chắc chắn đọc get_integration_status trước khi gửi lại. Sau một thời gian thanh toán xem lại đơn đặt hàng đã lưu; không bao giờ mù quáng bắt đầu một khoản thanh toán thứ hai.

Trước khi phát hành, kiểm tra đăng nhập mới, đăng nhập đã hết hạn, URL trò chơi trực tiếp, khóa trả tiền, thanh toán thử nghiệm, nhận hàng lặp đi lặp lại và trình duyệt đóng. Xác nhận một hóa đơn kiểm tra không bao giờ cấp một mặt hàng thực sự. Sau khi xuất bản kiểm tra trang chi tiết công khai và danh sách trò chơi của người sáng tạo. Nếu người quản trị xóa một trò chơi, hãy sử dụng liên hệ hỗ trợ bên dưới. Tạo một bản phác thảo khác không thể khôi phục quyền của nó.

support@cenaca.com · https://t.me/CenacaGamer

Hãy hỏi trong nhóm Telegram của chúng tôi trước tiên, bao gồm cả các câu hỏi về đơn đặt hàng, tài khoản và quyền riêng tư. Chia sẻ thông tin cá nhân và chi tiết đơn đặt hàng riêng tư.

## Ví dụ và công cụ

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json

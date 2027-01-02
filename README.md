# Mèo Siêu Quậy – Mew08398 | Sài Gòn Đẹp Lắm

Trang web tĩnh, không cần máy chủ, cơ sở dữ liệu hay gói trả phí. Địa chỉ: https://mew08398.github.io/

Từ 31/12/2026 kho này thay cho meo08398/meo08398.github.io. Kho cũ chỉ còn trang chuyển hướng, không sửa ở đó. Phần nhận dấu Hộ chiếu từ địa chỉ cũ nằm ở hàm `nhan` trong `nguon/giu-khop.js`.

- `index.html`: toàn bộ nội dung
- `style.css`: màu sắc, bố cục
- `di-lai/`: trang đi lại
- `cam-nang/`: trang mẹo cho khách
- `ngon-ngu/`: bản tiếng Anh. `en/` là trang tiếng Anh tự tạo, không sửa tay
- `trang.js`: lọc địa điểm, khung chi tiết, băng ảnh, chia sẻ
- `anh/`: logo Mèo Siêu Quậy và ảnh địa điểm (bản `-nho` cho điện thoại)
- `chia-se.jpg`: ảnh hiện ra khi gửi link
- `fonts/`: phông chữ Fraunces và Be Vietnam Pro (giấy phép SIL OFL)
- `nguon/build.js`: nội dung và mã tạo trang. Sửa xong chạy `node nguon/build.js`
- `nguon/anh.json`: mô tả, tác giả, giấy phép và nguồn của từng ảnh
- `nguon/sao.js`: nhãn ngôi sao “Gần trung tâm” và câu giải thích, dùng chung cho cả ba trang
- `nguon/do-luong.js`: mã đo Google Analytics cho mọi trang công khai. Đo gì, để làm gì: xem “Thói quen người xem”. Sửa xong chạy lại cả bảy tệp `build.js`

Ảnh địa điểm lấy từ Wikimedia Commons, đã cắt và nén lại. Mỗi ảnh giữ giấy phép riêng, ghi trên trang và trong `nguon/anh.json`.

## Web tự cập nhật (`tu-dong/`)

Chủ trang yêu cầu (2/1/2027): “Hãy giúp trang web tối ưu tự động hoá mà không phụ thuộc nhiều vào Claude để tiết kiệm tài nguyên tín dụng”. Mọi phần dưới đây chạy trên GitHub, miễn phí, không AI, không tài khoản, không khóa.

**Xem web có tự chạy tốt không:** mở [tu-dong/TINH-TRANG.md](https://github.com/mew08398/mew08398.github.io/blob/main/tu-dong/TINH-TRANG.md). Tệp này ghi giờ chạy gần nhất, nguồn nào trục trặc, link nào hỏng và phần nào cần người xem lại.

| Phần | Mấy lần | Lấy từ đâu |
|---|---|---|
| Sự kiện miễn phí | 5:52 và 17:52 mỗi ngày | Cổng thông tin TP.HCM, Sự kiện 360 |
| 10 bài hát nghe nhiều | 5:52 và 17:52 | Kworb, số của Spotify Việt Nam |
| Tin phim | 5:52 và 17:52 | VnExpress, Tuổi Trẻ |
| Xóa sự kiện đã qua khỏi `su-kien.json` | 5:52 | |
| Dò link hỏng, mỗi lượt 30 link | 5:52 và 17:52 | |
| Tin báo trên 6 trang | 8:17 và 20:17 | Xem `tu-dong/README.md` |
| Thời tiết | Mỗi lần mở trang | Xem phần Thời tiết |

GitHub bận thì có thể trễ vài chục phút. Chạy ngay: mở [trang Actions](https://github.com/mew08398/mew08398.github.io/actions/workflows/tu-lay.yml), bấm **Run workflow**.

**Tắt từng phần:** mở `tu-dong/tu-lay.json` trên GitHub, bấm bút chì, đổi `true` thành `false` rồi bấm **Commit changes**. `su_kien` là sự kiện, `bai_hat` là bảng bài hát, `tin_phim` là tin phim, `don_muc_cu` là dọn mục đã qua, `kiem_link` là dò link. Tắt `su_kien` hay `tin_phim` thì các mục đó biến khỏi trang sau vài phút.

**Bỏ một sự kiện tự lấy:** thêm link nguồn hoặc vài chữ trong tên vào `bo`, như `"bo": ["hội chợ tiêu dùng"]`.

**Máy chọn thế nào.** Không ai xem trước khi đăng, nên quy tắc chặt, thà thiếu còn hơn sai:

- Phải có đủ tên, ngày, nơi tổ chức cụ thể và link `https` đúng tên miền của nguồn. Nguồn phải ghi rõ là miễn phí
- Sự kiện 360 lấy từ nhiều trang vé, nên chỉ nhận sự kiện gần trung tâm theo quy tắc ngôi sao. Cổng thông tin Thành phố thì nhận cả các phường quanh trung tâm
- Bỏ: tuyển dụng, hội thảo, khóa học, buổi đoàn phim gặp khán giả, nơi ghi chung chung như “TP.HCM”, Vũng Tàu, Bình Dương, Cần Giờ, Côn Đảo, sự kiện kéo dài quá 120 ngày
- Trùng với mục làm tay hoặc lễ hội hằng năm thì mục làm tay được giữ. Máy ghi vào `su-kien/tu-dong.json` và `xu-huong/tu-dong.json`, không sửa nội dung mục làm tay. Hai tệp này đừng sửa tay vì lượt sau sẽ ghi lại
- Trên trang, mục tự lấy có nhãn “Web tự lấy”. Trang tiếng Anh ẩn các mục này vì nguồn chưa có bản dịch
- Nguồn hỏng hoặc trả về ít hơn hẳn mọi khi thì giữ mục cũ cho tới khi hết hạn

**Trang Xu hướng khi lâu chưa ai sửa:** bảng bài hát vẫn tự mới. Các phần làm tay tự ẩn khi quá hạn, số ngày nằm ở `HAN` trong `xu-huong/nguon/build.js`: chủ đề và trend 21 ngày, số liệu nền tảng, phim rạp và MV YouTube 10 ngày, nghệ sĩ và fan 30 ngày, bảng tháng 135 ngày. Cập nhật xong và chạy lệnh build thì hiện lại.

**Vẫn cần người hoặc Claude:** sự kiện có bán vé, lịch nghệ sĩ, buổi ra mắt phim, doanh thu phim, chủ đề, trend, quán ăn và mọi bản tiếng Anh.

**Nguồn đã xem và không dùng (2/1/2027), đừng thêm vào máy:** Discover Saigon (điều khoản cấm công cụ tự động), CityGuide (cấm sao chép tự động hàng loạt khi chưa xin phép), MoMo (cấm sao chép, đăng lại), Google Xu hướng (phần lớn là vụ án, bóng đá, chuyện đời tư), Wikidata (chỉ có 2 phim có ngày chiếu ở Việt Nam).

Sửa quy tắc trong `tu-dong/tu-lay.cjs` xong thì chạy `node tu-dong/test-tu-lay.cjs`. Ai sửa `su-kien.json` cũng phải lấy bản mới nhất trước, vì máy dọn tệp này mỗi sáng.

## Đăng bản mới: trang cũ gặp mã mới

GitHub Pages cho máy người xem giữ HTML khoảng 10 phút, còn `?v=` chỉ đổi tên gọi: địa chỉ cũ vẫn trả về tệp mới nhất. Vì vậy sau mỗi lần đăng, có người đang giữ HTML cũ mà nhận `.js` mới. Ngày 30/12/2026 lịch bị trống vì `sk.js` mới cần `thoi-tiet.js` mà HTML cũ chưa gọi.

- Tệp `.js` cần biến của một tệp mới thêm, hoặc cần phần tử HTML mới thêm, thì phải chạy được khi chưa có: `const X=window.X||{...}`, `$('#moi')?.`
- Không xóa hay đổi tên tệp `.js`, `.css`, `.json`, `id` hoặc trường dữ liệu trong cùng lần đăng với phần thay thế. Để bản cũ lại ít nhất một ngày
- `nguon/giu-khop.js` được `ngon-ngu/dich.js` gắn vào đầu mọi trang: mã của trang báo lỗi lúc mới mở thì tải HTML mới, khác bản đang xem thì tự mở lại một lần. Đây là lưới đỡ, vẫn phải giữ hai quy tắc trên
- Thử trước khi đăng: mở HTML của lần đăng trước (`git show HEAD~1:su-kien/index.html`) với các tệp hiện tại, lịch và danh sách phải đủ

## Khung chung (`nguon/khung.js`, phần “Khung chung” cuối `style.css`)

Chủ trang yêu cầu (31/12/2026): các trang phải thật xịn xò và chuyên nghiệp. Mọi trang công khai của phần du lịch dùng chung một khung, không trang nào tự vẽ riêng.

- `khung.thanh('su-kien/')`: thanh chính. Máy tính ở trên cùng, điện thoại ở đáy với đúng bốn mục và nút Menu ở giữa. Các mục nằm ở `MUC`, số 1 ở cuối dòng là mục hiện trên điện thoại (lớp `o5`)
- `khung.mucLuc([...])`: dải mục lục dính trên cùng của trang dài. `menu.js` tự tô mục đang đọc
- `khung.chan('su-kien/',{ghi,anh})`: chân trang bốn cột. `khung.nguon([[tên, link]])`: dòng “Nguồn: …” đặt dưới hàng nút, không trộn với nút
- Thanh tên trang và nút ngôn ngữ trên điện thoại (`.dau-dt`) do `ngon-ngu/dich.js` gắn vào
- Hàng nút `.lk`: Chỉ đường (nền hồng), Gần đó có gì? (viền), rồi con dấu hộ chiếu. Nguồn và Đánh giá Google ở dòng `.src` bên dưới
- Tiêu đề bìa cùng một cỡ ở mọi trang, đặt ở `style.css`, không đặt lại trong css của từng trang
- **Trang dài trên điện thoại (1/1/2027):** không bỏ nội dung, chỉ xếp lại. Các danh sách dạng thẻ (`.trend`, `.fan`, `.bc`, `.mon`, `.sk-ds`, `.nen`, `.dd-bang`, `.to-luoi`, `.gon-ds`, `#hn-xa`) thành hàng vuốt ngang, khai báo một chỗ ở cuối `style.css`. Bảng xếp hạng chỉ hiện 3 tới 5 mục đầu, còn lại trong nút Xem thêm (`xh.js`, hằng `DT` và `HIEN` trong `sk.js`). Thêm danh sách mới thì chọn một trong hai cách này
- Trang chủ có ba ô dẫn sang Sự kiện, Hộ chiếu, Mẹo cho khách (`.loi3`) ngay sau tuyến đi bộ
- `nguon/loi-404.js` tạo `404.html` hai thứ tiếng, chạy cùng `nguon/build.js`
- Ảnh chia sẻ: mỗi trang một `chia-se.jpg` khổ 1200×630, bản tiếng Anh nằm trong `en/…/chia-se.jpg`. Khuôn vẽ là `nguon/anh-chia-se.html`
- `manifest.webmanifest`, `en/manifest.webmanifest`: tên và hình khi khách thêm trang ra màn hình chính
- Ảnh có tệp `ten-vua.webp` (1080 px) thì `nguon/build.js` tự dùng cho điện thoại. Ảnh bìa trang chủ cần tệp này để mở nhanh

## Cài như app và xem khi mất mạng (`sw.js`, `ngoai-tuyen.js`)

Chủ trang yêu cầu (1/1/2027): “lam luôn phần có thể cài như app và có thể chạy khi không có mạng”. Google Play, App Store, tên miền riêng và đăng nhập mạng xã hội để sau.

**Quy tắc gốc:** có mạng thì luôn lấy bản trên mạng trước. Bản lưu trên máy khách chỉ dùng khi mạng hỏng, hoặc chậm quá 4 giây. Không đổi sang “lấy bản lưu trước”, vì trang được sửa nhiều lần mỗi ngày.

- `sw.js`: chạy ngầm trên máy khách, lưu và trả bản lưu. Sau lần xem đầu tự lưu sẵn năm trang chính theo ngôn ngữ (`CHINH`): trang chủ, sự kiện, đi lại, mẹo, hộ chiếu, khoảng 1,1 MB, làm mới nhiều nhất 6 giờ một lần. Tệp đi kèm từng trang được tự đọc từ HTML, CSS, JS, không khai báo ở đâu. Ảnh chỉ lưu khi khách đã xem. Máy tiết kiệm dữ liệu hoặc mạng 2G chỉ lưu trang khách mở
- `ngoai-tuyen.js`, `ngoai-tuyen.css`: thanh báo mất mạng, mạng yếu (kèm giờ lưu và ngày cập nhật sự kiện, xu hướng), báo có bản mới, lời mời cài. Được gọi từ đầu `nguon/mew.js`
- `mat-mang.html`: hiện khi mất mạng mà mở trang chưa lưu. Do `nguon/mat-mang.js` tạo, không sửa tay
- `manifest.webmanifest`, `en/manifest.webmanifest`: tên, hình, trang mở đầu của app. Không đổi `id`, đổi là máy coi thành app khác
- Không bao giờ lưu: `/bao-cao/`, khung đếm `nguon/luot-xem.html`, Google Analytics và mọi trang ngoài. Xem `BO` trong `sw.js`
- App đang mở mà có bản mới: khách quay lại sau 10 phút thì được báo, sau 30 phút mà chưa gõ hay bấm gì thì tự mở bản mới

**TẮT KHẨN CẤP khi phần này gây lỗi:** mở `sw.js`, đổi dòng `const BAT=true;` thành `const BAT=false;` rồi đăng, không cần dựng lại gì. Máy khách mở trang lần kế tiếp thì tự xóa bản lưu và gỡ phần này, dấu hộ chiếu còn nguyên. Bật lại thì đổi về `true`. **Không xóa hay đổi tên `sw.js`**: xóa thì máy đã lưu giữ phần cũ mãi.

**Phiên làm việc nào sửa trang cũng cần nhớ:**

- Trang mới chỉ cần hai thứ trong `<head>`: `<link rel="manifest" href="/manifest.webmanifest">` và `<script src="/nguon/mew.js" defer></script>`. Trang đó tự được lưu khi khách mở, không phải sửa `sw.js`
- Sửa `nguon/mew.js` thì giữ nguyên đoạn đầu tệp (bắt `beforeinstallprompt` và gọi `/ngoai-tuyen.js`), rồi chạy lại các tệp `build.js` và đổi `?v=` ở các trang Mew viết tay
- Dữ liệu mới nên là tệp `.json` có đường dẫn đầy đủ trong mã (`'/su-kien/su-kien.json'`) để tự được lưu sẵn. Ghép tên tệp lúc chạy thì mất mạng sẽ không có
- Không đăng ký thêm service worker nào khác, không đặt tên kho lưu bắt đầu bằng `meo-trang-`, `meo-tep-`, `meo-anh-`. Đổi cách lưu trong `sw.js` thì tăng số ở cuối tên kho trong `KHO`
- Trước khi đăng chạy `node nguon/kiem-tra-app.js`. `kiem-tra.js` của trang sự kiện cũng chạy phần này và nhắc nếu thiếu
- Từ 2/1/2027 lệnh trên nhắc đúng một dòng: `hoi-vien-vip/index.html` còn mã `?v=` cũ của `nguon/mew.js`. Trang VIP do ChatGPT phụ trách nên không sửa từ đây. Trang đó vẫn nhận tệp mới, nên dòng này không chặn việc đăng. Ai sửa trang VIP lần tới thì đổi mã cho khớp (cả `meta-ai.html`). Có thêm dòng nhắc nào khác thì phải sửa xong mới đăng
- Xem trang ở màn hình 360 px sau khi đăng: mở `/nguon/thu-man-hinh.html?ra=1&bam=1` (đo tràn chữ, ảnh hỏng, lỗi mã, hiện `XONG-CA-BAI` là xong). Cách dùng khác nằm ở đầu tệp `nguon/thu-man-hinh.js`. Trang công cụ này không có link nào dẫn tới
- Content-Security-Policy của trang phải cho phép, đều là `'self'`: `worker-src` (hoặc `script-src`), `manifest-src`, `script-src`, `style-src`, `img-src`, `font-src`. Phần này không có mã hay kiểu chèn thẳng trong HTML, không gọi trang ngoài, nên không cần `unsafe-inline`. Trang có `connect-src 'none'` vẫn chạy

**Trên iPhone và Mac (Safari)** app đã cài có chỗ lưu riêng, không chung với Safari: dấu hộ chiếu không tự sang, và phải mở app một lần khi còn mạng. Hướng dẫn cài có nhắc cả hai.

**Ai được mời cài:** Chrome, Edge khi trình duyệt báo cài được (điện thoại và máy tính), iPhone, iPad, trình duyệt khác trên Android, và Safari 17 trở lên trên Mac (Tệp > Thêm vào Dock, cần macOS 14, theo support.apple.com/vi-vn/104996). Firefox trên máy tính không cài được nên không mời. Máy tính hiện chữ “Cài vào máy tính”, điện thoại hiện “Cài ra màn hình chính”.

Số liệu chỉ đếm là có: `select_content` với `content_type` là `cai-app`, `content_id` là `da-cai`, `mo-tu-man-hinh` hoặc `xem-khi-mat-mang` (ghi khi có mạng lại). Không đếm ở các trang Mew.

## Menu (mọi trang công khai)

Chủ trang yêu cầu (30/12/2026): khách ở trung tâm, chủ yếu đi bộ và đi phương tiện công cộng, tra được mọi phần chính từ một nút Menu ở bất cứ đâu trên trang.

- `nguon/menu.js`: nơi duy nhất sửa Menu. `NHOM` là các nhóm theo thứ tự khách cần: tham quan, ăn và chơi, đi lại, sự kiện, lịch trình, phần còn lại. Mỗi mục là `[tên, hình, trang, phần]`, hình vẽ nằm ở `HINH`. Tên dưới 18 ký tự để vừa ô trên điện thoại. Hàng tiêu đề của bảng để dành chỗ cho nút đổi ngôn ngữ
- `menu.js` ở thư mục gốc: mở và đóng bảng. Kiểu dáng: phần `.mn` trong `style.css`
- Sửa xong chạy lại cả bảy tệp `build.js` (`su-kien/nguon/`, `xu-huong/nguon/`, `bi-quyet/nguon/`, `di-lai/nguon/`, `cam-nang/nguon/`, `nguon/`, rồi `ho-chieu/nguon/`). Đổi `id` của một phần trong trang thì sửa cả ở `NHOM`
- Thêm trang công khai mới thì dùng `khung.thanh('ten-trang/')` (đã có sẵn nút Menu) và `menu.bang('ten-trang/')` sau chân trang, xem “Khung chung”. `bao-cao/` có trong Menu từ 2/1/2027 theo yêu cầu của chủ trang, xem “Trang báo cáo”
- Phần dạng `loc-...` mở sẵn bộ lọc địa điểm của trang du lịch, ví dụ `#loc-gan`, `#loc-toi`, `#loc-tre`

## Trang đi lại (`di-lai/`)

Địa chỉ: https://mew08398.github.io/di-lai/. Viết cho khách ở trung tâm, đi bộ và đi phương tiện công cộng.

- `di-lai/di-lai.json`: toàn bộ chữ, giờ, giá, nguồn. Sửa xong chạy `node di-lai/nguon/build.js`. `soat` là ngày soát lại nguồn, chỉ đổi khi đã mở lại nguồn
- `nguon/di-bo.json`: quãng đi bộ từ ga metro tới từng nơi và đường đi của tuyến đi bộ, tính bằng mét, đo bằng OSRM trên dữ liệu OpenStreetMap. Không ước chừng: nơi mới thì đo lại bằng `https://routing.openstreetmap.de/routed-foot/route/v1/foot/KINH,VI;KINH,VI?overview=false`. `xe` là cách đi xe buýt tới nơi xa. Dòng "Tới đó" của từng địa điểm ở trang du lịch cũng lấy từ đây (`nguon/toi-do.js`)
- `nguon/toa-do.json`: tọa độ `[vĩ độ, kinh độ]` của địa điểm, xem trên Google Maps
- Chỉ ghi giờ, giá, tuyến đọc được ở nguồn chính thức hoặc báo. Không tìm được thì bỏ, không đoán
- Mỗi tối chủ nhật soát lại: giờ và giá metro, tuyến buýt được miễn vé (đang tới hết 31/12/2027), tuyến 109 và 152 đón ở nhà ga nào, bảng giờ buýt sông (ảnh trên saigonwaterbus.com/lich-khoi-hanh), giá xe đạp TNGo. Ngày lễ có giờ riêng hoặc miễn vé thì ghi vào `metro.bao`, có `den` để tự ẩn; hết hạn thì thay bằng thông báo mới, không có thì giữ nguyên vì trang đã tự ẩn

## Trang mẹo cho khách (`cam-nang/`)

Địa chỉ: https://mew08398.github.io/cam-nang/ và https://mew08398.github.io/en/guide/. Chủ trang yêu cầu (30/12/2026): hữu ích hơn cả hướng dẫn viên lâu năm.

- `cam-nang/cam-nang.json`: toàn bộ nội dung, mỗi câu là cặp `[tiếng Việt, tiếng Anh]`. Sửa xong chạy `node cam-nang/nguon/build.js`
- Thẻ trong `the`: `[tên, lời khuyên, link, chữ của link, "en" nếu chỉ dành cho khách nước ngoài, ngày hết hạn]`. Qua ngày hết hạn thì trang tự ẩn thẻ đó
- `cau`: thẻ câu nói để khách chìa cho người bán, tài xế xem. `so`: số khẩn cấp, chỉ sửa khi đã mở nguồn nhà nước
- Chỉ ghi điều đọc được ở nguồn còn mới. Không khuyên về y tế hay luật, chỉ nói gọi ai. Danh sách nhà vệ sinh công cộng của thành phố chưa có nguồn mới nên chưa đưa vào
- Mỗi tháng soát lại giá xe từ sân bay, buýt 109 và 152, nhà thuốc 24/7, rồi đổi `soat`. Trước Tết soát thẻ Tết

## Tiếng Anh (`ngon-ngu/`)

Chủ trang yêu cầu (30/12/2026): chuyển qua lại Việt – Anh ở mọi trang, phần nào chưa có tiếng Anh thì ẩn đi cho gọn. Xu hướng và Bí quyết chỉ có tiếng Việt.

**Khi cập nhật hằng ngày, chỉ có hai việc:**

- Sự kiện mới trong `su-kien.json`: thêm `en` ngay lúc viết, dạng `"en":{"ten":"...","mo_ta":"..."}`. Thêm `gio`, `gia`, `dia_diem`, `chuong_trinh` khi trong đó có chữ tiếng Việt cần dịch; xem các sự kiện đang có làm mẫu. Chuyện chỉ hợp người Việt (kịch nói, buổi gặp fan) thì ghi `"en":false`, trang tiếng Anh bỏ qua
- Quán mới trong `mon`: thêm `en` giống các quán đang có

Rồi chạy `node su-kien/nguon/kiem-tra.js`. Dòng CẢNH BÁO cho biết chỗ còn thiếu tiếng Anh; thiếu thì trang tiếng Anh tự ẩn mục đó, trang tiếng Việt vẫn đủ, nên không phải chờ mới đăng được. Dịch ngắn, tự nhiên, giữ tên riêng có dấu, giờ dạng `7 pm`, giá dạng `60,000₫`.

**Khi sửa giao diện hay nội dung khác:**

- Chữ tiếng Việt là khóa. Sửa một câu thì sửa cả câu đó trong `ngon-ngu/en-trang.js`, không thì lệnh build báo CẢNH BÁO và câu đó bị ẩn ở trang tiếng Anh
- `en-trang.js`: chữ trong trang. `en.js`: chữ do mã trong trình duyệt hiện ra, gọi bằng `T('... {n} ...',{n})`. `en-le-hoi.js`: lễ hội hằng năm. `cam-nang.json` tự có cặp Việt – Anh
- `dich.js`: mỗi tệp `build.js` gọi `ghi(tep, html)` để viết trang tiếng Việt và trang tiếng Anh tương ứng. Bọc `<!--vi-->...<!--/vi-->` quanh phần chỉ có ở trang tiếng Việt, `<!--en ... en-->` quanh phần chỉ có ở trang tiếng Anh
- `nn.js`: nút đổi ngôn ngữ, nhớ lựa chọn trong máy người xem, đổi link trong trang. Người dùng trình duyệt không phải tiếng Việt vào lần đầu thì có dòng mời xem tiếng Anh, không tự chuyển
- Hỏi Mèo tiếng Anh: `hoi-meo/tra-loi-en.js`, dữ liệu `du-lieu-en.json` tự tạo khi chạy `node nguon/build.js`
- Thêm ngôn ngữ khác: chép `en.js`, `en-trang.js`, `en-le-hoi.js` sang mã mới rồi khai báo ở đầu `dich.js` và `nn.js`

## Gần bạn lúc này (`gan-ban.js`)

Chủ trang yêu cầu (30/12/2026): định vị người xem và gợi ý chỗ gần nhất hợp với giờ đang xem.

- Nút nằm đầu bảng Menu ở mọi trang và trong khung đầu trang du lịch. Các trang khác chỉ tải `gan-ban.js`, `gan-ban.css` và dữ liệu khi bấm
- **Vị trí:** chỉ hỏi khi người xem bấm nút, chỉ nằm trong bộ nhớ của trang đang mở. Không gửi đi, không lưu, không ghi vào Google Analytics; lượt bấm trong bảng này chỉ đếm là có bấm chỉ đường, không ghi tên chỗ (`nguon/do-luong.js`), vì tên chỗ gần nhất cho biết người xem đang ở đâu. Nút "Gần bạn lúc này" trong Menu và "Gần tôi lúc này" ở trang chủ hỏi vị trí ngay (`data-ngay`); "Gần đó có gì" thì tính từ nơi đó, không hỏi. Không cho phép vị trí hoặc ở xa hơn 25 km thì tính từ Nhà hát Thành phố. Trình duyệt không trả lời gì (hay gặp khi mở trang trong ứng dụng khác) thì sau 15 giây hiện cách làm tiếp và nút "Thử lại"; trả lời muộn vẫn dùng, trừ khi bảng đã đóng hoặc đã xem nơi khác. Hộ chiếu (`hc.js`, `dau.js`) làm giống vậy
- Dữ liệu: địa điểm từ `nguon/build.js` và `nguon/toa-do.json`, chỗ chơi từ `nguon/vui.json` (hai phần này ghi ra `gan-ban.json`), quán ăn đọc thẳng `mon` trong `xu-huong.json`, sự kiện đọc thẳng `su-kien.json`
- **Cập nhật hằng ngày phải làm thêm hai việc**, lệnh kiểm tra báo lỗi nếu thiếu:
  - Sự kiện ở nơi mới: thêm tọa độ vào `su-kien/noi.json`, dạng `"Tên nơi": [vĩ độ, kinh độ]`, tên là một đoạn có trong `dia_diem`. Lấy tọa độ: tìm nơi đó trên Google Maps, bấm chuột phải vào ghim. Tìm không ra thì ghi `null`, sự kiện đó không hiện trong bảng này. Sự kiện khu `xa` không cần
  - Quán mới trong `mon`: thêm `toa_do` như trên, và `gio` dạng `6:00–21:30`
- Giờ được đọc từ chính trường `gio`. Đọc được: `10:00–21:00`, hai khung `8:00–11:30 và 13:30–17:00`, `nghỉ thứ Hai`, qua nửa đêm `19:00–1:00`, `Từ 8:00`, giờ kèm ngày `19:00 ngày 2/2`, `Trưng bày ngoài trời`. Ghi "chưa công bố giờ" thì không hiện, vì trang không đoán giờ
- Xem thử giờ khác: thêm `?luc=2027-01-02T00:40` vào địa chỉ rồi bấm nút

## Đầu trang du lịch: “Giờ này đi đâu?” và tuyến đi bộ

Chủ trang yêu cầu (30/12/2026): trang phải khác biệt và thuận tiện nhất cho khách thích di chuyển trong trung tâm. Màn hình đầu trả lời ngay “giờ này, ở đây, đi đâu”, mọi thứ khác xếp sau.

- Khung `#luc-nay` (vẽ trong `gan-ban.js`, hàm `nhanh`): ba gợi ý hợp giờ quanh Nhà hát Thành phố, bấm một lần là ra đường đi. Tự lấy từ dữ liệu có sẵn, không phải chọn tay. Sự kiện có `noi_bat` được ưu tiên khi còn dưới 6 giờ. Từ 19:00 có thêm dòng nhắc metro, lấy giờ ở `metro.chay` trong `di-lai/di-lai.json`: `rieng` ghi ngày có giờ khác, `dem` là khung chạy thêm sau nửa đêm. Thời tiết ba giờ tới lấy từ `su-kien/thoi-tiet.js` (hàm `baGio`), trời mưa thì ưu tiên chỗ trong nhà, không tải được thì ẩn
- Nút “Gần đó có gì?” (`data-quanh="tên đúng như trên trang"`) ở địa điểm, quán, chỗ chơi, sự kiện gần trung tâm: mở bảng gợi ý quanh nơi đó trong 1,5 km. Sự kiện chưa tới ngày thì gợi ý cho 90 phút trước giờ bắt đầu
- Tuyến đi bộ `#tuyen`: `nguon/tuyen-ngan.json`. `m` là mét từng chặng đo bằng OSRM như `nguon/di-bo.json`, không ước chừng. Khung “Nên bắt đầu” tự tính từ giờ mở cửa của từng điểm, đổi giờ của địa điểm là tuyến tự đổi theo
- Mọi link Chỉ đường mở thẳng đường đi từ chỗ người xem (`maps/dir`), không mở ô tìm kiếm
- Vào trang chủ từ một mục trong Menu (`#an-uong`, `#loc-tre`): `trang.js` giữ đúng mục trên màn hình tối đa 3 giây trong lúc các khung phía trên còn đổi chiều cao. Nút chọn tuyến (`.tn-nut`) không thuộc bộ lọc địa điểm
- Trên máy tính, ảnh đầu trang cao 38,5vw để ba gợi ý hiện ngay màn hình đầu. Đừng tăng lại
- Trước 6:00 và từ 17:00, dòng thời tiết không ghi “trời nắng” mà ghi “khô ráo”

## Ăn uống và buổi tối ở trang du lịch

- Mục Ăn uống lấy thẳng từ `mon` trong `xu-huong/xu-huong.json`: chạy `node xu-huong/nguon/build.js` là trang du lịch dựng lại theo
- Mục Buổi tối: `nguon/vui.json`, mỗi chỗ có `gio`, `gia`, `dc`, `nguon`. Soát lại giờ và giá mỗi tháng, sửa xong chạy `node nguon/build.js`

## Sinh nhật trang và lời chúc năm mới (`mung.js`)

Chủ trang yêu cầu (30/12/2026): ghi ngày trang ra đời và mỗi năm có hiệu ứng mừng sinh nhật kết hợp năm mới.

- `mung.js` tự hiện một dải lời chúc cùng pháo giấy vài giây từ 30/12 tới hết 1/1 theo giờ Việt Nam: 30/12 mừng sinh nhật (từ năm 2027), 31/12 và 1/1 chúc năm mới. Tuổi và năm tự tính, không cần sửa hằng năm
- Ngày sinh chỉ khai báo ở `SINH` đầu tệp; dòng ở chân mọi trang công khai cũng đọc từ đó. Đổi xong chạy lại mọi tệp `build.js`
- Người xem đóng được, đóng rồi thì hết ngày đó không hiện lại. Máy chọn giảm chuyển động thì không có pháo giấy
- Xem thử: thêm `?ngay=2027-12-30` vào địa chỉ

## Hộ chiếu Sài Gòn (`ho-chieu/`, `en/passport/`)

Khách bấm "Đã đến" để đóng dấu nơi, quán, sự kiện, chấm sao, viết cảm nhận, đặt nick, xem bản đồ và nhận huy chương. Mọi thứ nằm trong trình duyệt của khách, trang không nhận được gì.

- `nut.js`: nhẹ, có trên mọi trang có Menu (`nguon/menu.js` chèn vào). Đọc và ghi hộ chiếu (`localStorage`, khóa `ho-chieu`), gắn nút vào thẻ nơi, quán và sự kiện
- `dau.js`, `dau.css`: khung đóng dấu, hiệu ứng, màn huy chương. Chỉ tải khi khách bấm nút. Tám huy chương khai báo ở `HC`, mỗi cái ba sao, mức nằm ở `moc`
- `hc.js`, `hc.css`: riêng cho trang hộ chiếu (bản đồ, danh sách, ảnh khoe, bản sao, xóa hết)
- `nguon/build.js`: tạo `noi.json`, trang tiếng Việt và trang tiếng Anh. Chạy sau `nguon/build.js`. Các file còn lại sửa xong cũng chạy lệnh này
- `nguon/ban-do.json`: nét bản đồ vẽ lại từ OpenStreetMap, giấy phép ODbL, phải giữ dòng "© OpenStreetMap" dưới bản đồ
- Mỗi dấu lưu sẵn tên Việt, tên Anh, nơi, loại và tọa độ của địa điểm, nên sự kiện bị xóa khỏi trang thì dấu cũ vẫn đọc được
- Lớp CSS trong `dau.css` dùng chung trang với `style.css`: đặt tên bắt đầu bằng `hcd-`, vì `.dong`, `.cd` đã có nghĩa khác ở trang khác

Khi cập nhật hằng đêm:

- Không phải làm gì riêng cho hộ chiếu. Quán, sự kiện, lễ hội được đọc thẳng từ `xu-huong.json`, `su-kien.json`, `le-hoi.js`
- Quán mới: thêm trường `google` theo phần Đánh giá Google bên dưới
- Không đổi `id` của sự kiện, địa điểm hay tên quán khi vẫn là một nơi, vì dấu của khách bám theo đó. Đổi thì nút hiện lại như chưa đến, dấu cũ vẫn còn
- Quán và sự kiện mới cần `toa_do` thì mới có chấm trên bản đồ và đổi được dấu vàng, cần `en` thì mới hiện ở bản tiếng Anh
- Địa điểm mới trong `nguon/build.js` hoặc `nguon/vui.json`: thêm tọa độ vào `nguon/toa-do.json`. Lệnh dựng sẽ báo nếu thiếu
- Không đưa nick, tên nơi đã đến, cảm nhận hay vị trí vào `gtag`. Trang chỉ đếm số lượt mở hộ chiếu. Đừng đặt nút hộ chiếu trong các khối mà `nguon/do-luong.js` ghi tên

## Đánh giá Google

Mỗi địa điểm, quán ăn, chỗ chơi tối đã khớp chắc chắn có link mở đúng nơi đó trên Google Maps để đọc và viết đánh giá. Khung chấm sao của hộ chiếu cũng có link này. Trang chỉ dẫn link, không chép số sao hay lời đánh giá của Google.

- Dữ liệu là `[mã địa điểm, tên trên Google Maps]`: địa điểm và chỗ chơi tối ở `nguon/google-maps.json` theo `id`, quán ăn ở trường `google` của từng quán trong `mon` (`xu-huong.json`). `nguon/gg.js` tạo link và câu giải thích
- **Quán hoặc nơi mới, khi cập nhật 21h:** mở nơi đó trên Google Maps bằng trình duyệt, đợi địa chỉ có `!1s0x...`, chép địa chỉ rồi chạy `node nguon/gg.js "<địa chỉ>" <vĩ độ> <kinh độ>` với `toa_do` trên trang. Lệnh in ra dòng dữ liệu để dán và báo lệch bao nhiêu mét. Lệnh không so được tên và số nhà, nên tự so hai thứ đó
- Quán có nhiều chi nhánh thì phải đúng chi nhánh ghi ở `dc`. Không khớp chắc chắn thì bỏ trường `google`, trang tự ẩn link, lệnh dựng chỉ nhắc chứ không báo lỗi. Đừng đoán mã
- Chưa có link: Cần Giờ (Google có hai mục khác nhau ở cùng khu), Vũng Tàu, Côn Đảo (cả vùng rộng). Sự kiện không có link vì Google Maps không có trang riêng cho sự kiện
- Luôn giữ câu nói rõ cạnh link: bài viết trên Google là công khai, cảm nhận trong hộ chiếu chỉ nằm trên máy người xem
- Lượt bấm link ở trang công khai được đếm với tên `danh-gia`. Lượt bấm trong khung hộ chiếu bị chặn lại, không đếm

## Ngôi sao “Gần trung tâm”

Chủ trang yêu cầu (30/12/2026): trang phục vụ chủ yếu người ở trung tâm TP.HCM, nên nơi nào gần trung tâm Quận 1 thì gắn sao, và món ngon phải chọn quán gần trung tâm.

- **Quy tắc duy nhất:** nơi đó ở Quận 1 cũ (nay là phường Sài Gòn, Bến Thành, Cầu Ông Lãnh, Tân Định), hoặc cách Nhà hát Thành phố không quá 2 km đường chim bay. Không biết chắc địa chỉ thì không gắn
- Đo: mở nơi đó trên Google Maps, chép tọa độ hoặc Plus Code rồi chạy `node nguon/sao.js "QMPR+9J"`. Ví dụ không đạt: Landmark 81 (2,9 km), chùa Pháp Hoa (2,6 km), Thảo Điền
- `su-kien.json`, `le-hoi.js`: `khu: trung-tam` tự có sao, chỉ dùng cho nơi thuộc Quận 1 cũ hoặc sát bên và đạt quy tắc trên. Nơi `lan-can` mà đạt 2 km thì ghi `gan: true`
- `xu-huong.json`: ghi `gan: true` cho mục `su_kien` và mọi quán trong `mon`. Lệnh build báo lỗi nếu quán không có `gan: true`: **quán không gần trung tâm thì không đưa vào**, dù đang rất hot
- Trang du lịch: danh sách `gan` trong `nguon/build.js`
- Sửa chữ hay hình của nhãn: `nguon/sao.js` và `.sao` trong `style.css`, rồi chạy lại mọi tệp `build.js`

## Google Tìm kiếm

- `sitemap.xml`: danh sách trang gửi cho Google. Thêm trang mới thì thêm một dòng `<url>` ở đây. Không đưa `bao-cao/` vào
- `robots.txt` cho phép tìm kiếm và trỏ tới `sitemap.xml`. Xem phần Bảo vệ trang trước khi thay đổi quy tắc cho AI.
- `google7f0cabd69f45f01b.html`: tệp xác minh chủ trang của Google Search Console, xóa đi là mất quyền xem số liệu tìm kiếm

## Trang sự kiện (`su-kien/`)

Địa chỉ: https://mew08398.github.io/su-kien/

- **Thứ tự (chủ trang yêu cầu 31/12/2026: “ưu tiên sự kiện miễn phí tại trung tâm cho khách du lịch tiết kiệm chi phí”):** sự kiện `mien_phi` ở trung tâm (`khu: trung-tam` hoặc `gan: true`) luôn đứng trước ở trang Sự kiện, trong lịch, trong bài đăng sẵn và ở khung sự kiện trên trang chủ; sự kiện có bán vé xếp sau. Trang tự xếp, chỉ cần ghi đúng `mien_phi`. Khi tìm sự kiện mới cũng tìm loại này trước
- `su-kien.json`: danh sách sự kiện. Đây là tệp duy nhất cần sửa khi cập nhật hằng ngày
- `sk.js`: mỗi lần mở trang, chỉ hiện sự kiện đang và sắp diễn ra trong 10 ngày tới (giờ Việt Nam)
- `le-hoi.js`: lễ hội và ngày lễ tôn giáo hàng năm. `lich.js` tự đổi âm lịch, lễ Phục sinh và Hồi lịch sang ngày dương cho mọi năm
  - `nhom: 'van-hoa'` là ngày hội văn hóa tổ chức hằng năm (Việt – Nhật, bánh mì, trái cây...). Chỉ thêm khi đã tổ chức ít nhất hai năm gần đây hoặc là ngày lễ theo quy định. Ngày đổi theo năm thì ghi `q:{thang:3}`, thêm `han:10` nếu sau ngày 10 trong tháng là đã xong; ban tổ chức công bố ngày thì thêm vào `su-kien.json`
  - Đêm hoa đăng chùa Pháp Hoa là 12 tháng 4 âm lịch (đúng cả bốn năm 2023–2026), sớm hơn rằm Phật đản ba ngày. Đường sách Tết ghi `thang:2`, năm nào Tết rơi vào tháng 1 thì đổi thành 1
- `thoi-tiet.js`: dự báo cho từng sự kiện và ký hiệu trên lịch, xem phần Thời tiết bên dưới
- `nguon/kiem-tra.js`: chạy `node su-kien/nguon/kiem-tra.js` trước khi đăng
- `nguon/build.js`: chạy `node su-kien/nguon/build.js` khi sửa giao diện, `sk.js`, `sk.css`, `le-hoi.js` hoặc `style.css`
- Lịch tháng: đếm mọi sự kiện đã biết trong `su-kien.json` (kể cả sau 10 ngày) và lễ hội hàng năm. Sự kiện dài hơn 21 ngày chỉ tính vào ngày mở cửa. Bấm vào ngày thì có bài đăng sẵn cho 5 nền tảng, tạo từ `ten`, `gio`, phần `dia_diem` trước dấu phẩy đầu tiên, `gia`. Vì vậy `dia_diem` nên bắt đầu bằng tên nơi tổ chức, và sự kiện diễn ra vào các ngày rời nhau thì tách thành từng mục
- Lịch hiện cả tháng, nên khi rà soát hãy thêm luôn sự kiện lớn đã công bố rõ ngày trong hai tháng tới, không chỉ ba tuần
- Mở thẳng một ngày trong lịch: thêm `#9-1` vào địa chỉ, `#9-1-mp`, `#9-1-tt`, `#9-1-mp-tt` để bật sẵn bộ lọc miễn phí, gần trung tâm (mọi nơi có sao)
- Xem thử một ngày khác: thêm `?ngay=2027-02-01` vào địa chỉ

Mỗi sự kiện có `id`, `ten`, `loai` (le-hoi, am-nhac, san-khau, ra-mat, phim, trien-lam, gia-dinh, the-thao, am-thuc, mua-sam, ton-giao), `khu`, `tu`, `den`, `dia_diem`, `mo_ta`, `nguon` và tùy chọn `gan` (ngôi sao, xem trên), `cho` (`trong-nha` hoặc `ngoai-troi`, xem phần Thời tiết), `gio`, `gia`, `mien_phi`, `ban_do`, `anh`, `noi_bat`, `nhan_hang` (tên nhãn hàng hoặc trung tâm thương mại tổ chức, để lọc riêng), `chua_ro_den` (true khi chưa công bố ngày kết thúc: `den` chỉ là hạn phải kiểm tra lại, trang không hiện ngày đó), `het` (giờ kết thúc, sau đó tự ẩn), `trang_thai` (`doi` hoặc `huy`).
- `gio`: khung giờ đầu và cuối, như `19:00–22:30`. Chỉ biết giờ bắt đầu thì ghi `Từ 19:00`; nguồn ghi dự kiến thì thêm `(dự kiến)`. Không viết "Buổi tối" trơ trọi: chưa có giờ thì ghi mốc đã biết trước rồi thêm `ban tổ chức chưa công bố giờ mở màn` (cụm này tự bỏ khỏi bài đăng). Bỏ trống thì trang tự ghi "ban tổ chức chưa công bố giờ"
- `ra-mat`: premiere, tức buổi ra mắt phim có thảm đỏ và khách mời nổi tiếng ở TP.HCM. Chỉ thêm khi hãng phim hoặc báo đã công bố ngày. `nghe_si` chỉ ghi người được nêu tên là khách mời. Chưa rõ rạp, thảm đỏ hay chỗ cho khán giả thì nói rõ trong `mo_ta`. Bộ lọc này hiện mọi buổi sắp tới, không giới hạn 10 ngày. Không đưa các suất đoàn phim tới rạp gặp khán giả (cinetour): chủ trang đã yêu cầu bỏ
- `phim`: liên hoan phim, tuần phim. Suất chiếu thường không đưa vào sự kiện
- `chua_ro_noi`: true khi chưa công bố địa điểm, trang sẽ bỏ nút Chỉ đường
- Mở trang với bộ lọc có sẵn: thêm `?loai=ra-mat` (hoặc mã `loai` khác) vào địa chỉ
- `nghe_si`: mảng tên người biểu diễn hoặc khách mời, người nổi tiếng nhất đứng đầu vì tên đó thành hashtag. Chỉ ghi người được công bố cho đúng đêm ở đúng thành phố đó. Người xem tìm được theo tên này. Sự kiện `am-nhac` bỏ trống thì trang tự ghi "Nghệ sĩ: chưa công bố"
- `chuong_trinh`: mảng dòng ngắn dưới 90 ký tự, có giờ thì ghi `20:30: bắt đầu biểu diễn`
- Đêm nhạc nằm trong lễ hội nhiều ngày, hoặc các vở kịch khác diễn viên, thì tách thành mục riêng đúng ngày để tên nghệ sĩ không hiện sang ngày khác
`khu` quyết định vị trí: `trung-tam` (Quận 1 cũ, nổi bật nhất), `lan-can` (phần còn lại của thành phố), `xa` (Bình Dương, Vũng Tàu, Cần Giờ, Côn Đảo, xếp phụ). Ba sự kiện `trung-tam` đầu tiên có `noi_bat` và `anh` được hiện ảnh lớn.

### Lịch nghệ sĩ: lấy thêm từ trang fan

Chủ trang yêu cầu (2/1/2027): “phần cập nhật lịch trình hoạt động của nghệ sĩ cập nhật từ các trang của fan nữa cho đầy đủ nhé”. Làm mỗi tối 21h. Trang không có mục lịch nghệ sĩ riêng: buổi diễn ở TP.HCM và vùng quanh ghi vào `su-kien.json` với `nghe_si`; nghệ sĩ có trong bảng `nghe_si` của `xu-huong.json` mà diễn nơi khác thì ghi ở `dien`.

- **Chỉ lấy hoạt động miễn phí (chủ trang yêu cầu 2/1/2027: “Gỡ mục có thu phí”):** lịch nghệ sĩ thêm từ bất kỳ nguồn nào, trang fan hay không, đều phải miễn phí. Bỏ buổi bán vé, buổi có phụ thu chỗ ngồi, và mọi đêm phòng trà, kể cả khi chưa ghi giá. Hôm đó đã gỡ 23 đêm nhạc và buổi gặp fan có thu phí, đừng thêm lại. Các mục có bán vé đã ở trên trang từ trước sáng 2/1/2027 thì để nguyên
- **Chỉ lấy hoạt động công khai:** buổi diễn, lễ hội, gặp fan, ký tặng, ghi hình có khán giả, ra mắt phim, sự kiện nhãn hàng mở cửa. Bỏ chuyến bay, khách sạn, nhà riêng, “private event”, lịch quay, và mọi thứ giúp người ta bám theo nghệ sĩ, dù fan có đăng
- **Kiểm chứng:** tìm thêm nguồn thứ hai (trang nghệ sĩ, ban tổ chức, nơi diễn, trang vé, báo). Có rồi thì ghi cả hai nguồn. Chỉ có trang fan thì vẫn đăng được, nhưng `mo_ta` phải mở đầu bằng “Tin từ trang fan, chưa được xác nhận:” và `en.mo_ta` bằng “From a fan page, not confirmed:”. Hôm sau tìm được nguồn khác thì bỏ câu này. Hai nguồn nói khác nhau về ngày hoặc thành phố thì không đăng
- Tên nguồn ghi thêm “(trang fan)”. Viết lại bằng lời của mình, không chép chữ hay ảnh của fan. Không đoán ngày, giờ, nơi
- Các quy tắc khác giữ nguyên: bỏ cinetour, bỏ chuyện đã qua, trang bán vé chỉ lấy sự kiện miễn phí ở trung tâm

**Đọc được không cần đăng nhập, xem mỗi tối:**

- HIEUTHUHAI: https://fchieuthuhai.com/lich-trinh (FC SUNDAYs, mở bằng trình duyệt)
- Jack - J97: https://fanjackj97.com/schedule
- Đối chiếu nhanh: https://concertcheck.vn/lich-concert/thanh-pho-ho-chi-minh, chỉ để kiểm tra ngày, giờ, nơi và xem có miễn phí không. Không lấy thêm buổi bán vé từ đó, và không cần xem lịch các phòng trà vì đều có thu phí

**Trang Facebook, xem hai lần mỗi tuần và ngày 1 hằng tháng:** chưa đăng nhập thì chỉ thấy bài mới nhất và ảnh thu nhỏ. Mở `/photos`, bấm Esc để đóng lời mời đăng nhập, cuộn xuống rồi phóng to ảnh lịch hay áp phích bằng ảnh chụp vùng. Bấm vào ảnh thì Facebook bắt đăng nhập, dừng ở đó.

- `JunPhamFCHCM/photos` (FC Jun Phạm, hay đăng áp phích), `haanhuy.official/photos` (trang chính thức của Hà An Huy, đầu tháng có bảng lịch), `fctangphucpi/photos` (FC Tăng Phúc), `duongdomicfc` (FC Dương Domic), `fchieuthuhai2222`
- Không còn đăng đều, khỏi xem: FC Mason Nguyễn, FC Captain Boy, FC buitruonglinh

**Không đọc được (2/1/2027), không tìm cách vòng qua:** Threads (trả lỗi 429), gồm @sayhigalaxy là trang chủ trang từng gửi; Instagram; mfan.vn (trang trống). Bài Threads có khi hiện sẵn chữ trong kết quả tìm kiếm, chỉ dùng làm đầu mối để tìm nguồn khác.

## Thời tiết trên trang sự kiện (`su-kien/thoi-tiet.js`)

Chủ trang yêu cầu (30/12/2026): mỗi sự kiện có dự báo nhiệt độ, nắng, mưa, bão để người tham gia chuẩn bị, lịch có ký hiệu ngày nắng to, mưa to.

- Tự cập nhật: trình duyệt của người xem tải thẳng từ Open-Meteo khi mở trang và giữ lại 3 giờ. Lượt cập nhật mỗi tối không phải làm gì. Không có khóa nào trong mã
- Open-Meteo miễn phí cho trang phi thương mại, không quảng cáo, dưới 10.000 lượt gọi mỗi ngày tính theo địa chỉ mạng, và phải ghi nguồn CC BY 4.0 (open-meteo.com/en/terms). Trang đặt quảng cáo hoặc thu phí thì phải mua gói trả tiền hoặc đổi nguồn
- Nguồn dự phòng: MET Norway (api.met.no), chỉ hỏi khi Open-Meteo lỗi, chậm quá 7 giây hoặc báo hết lượt. Lượt của Open-Meteo tính theo địa chỉ mạng, nên người dùng mạng di động chung địa chỉ có thể hết lượt dù trang ít người xem. MET Norway cũng miễn phí, CC BY 4.0, cho trang ít người xem gọi thẳng từ trình duyệt (dưới 20 lượt mỗi giây toàn trang). Nguồn này có khoảng 9 ngày, không có phần trăm khả năng mưa, UV và gió giật chỉ có 60 giờ đầu. Trang ghi đúng tên nguồn đang dùng
- Chỉ gửi tọa độ cố định của khu tổ chức (`NOI`): Sài Gòn dùng một điểm chung, `xa` chọn theo tên trong `dia_diem` (Vũng Tàu, Bình Dương, Cần Giờ, Côn Đảo). Nơi `xa` mới thì thêm vào `NOI` và `XA`, không có thì `kiem-tra.js` báo lỗi
- Khung giờ đọc từ `gio`. Chưa rõ giờ thì xem 8–18 giờ, chỉ ghi "tối" thì 18–23 giờ, chỉ có giờ bắt đầu thì tính 3–4 giờ. Sự kiện nhiều ngày thì xem ngày gần nhất còn mở; bấm từng ngày trên lịch để xem ngày khác
- Trong nhà hay ngoài trời đoán theo tên nơi (`TRONG`, `NGOAI`). Đoán sai thì ghi `cho` cho sự kiện đó
- Có dự báo 10 ngày tới, bằng thời hạn bản tin xu thế của Trung tâm Dự báo Khí tượng Thủy văn Quốc gia. Từ ngày thứ 6 trang ghi "Còn xa, có thể đổi": theo NOAA (scijinks.gov/forecast-reliability), dự báo 5 ngày đúng khoảng 90%, 10 ngày chỉ khoảng một nửa. Xa hơn thì ghi chưa có dự báo, không đoán
- Ngưỡng nằm ở `NGUONG`:
  - Nắng gắt (có ký hiệu trên lịch): từ 35°C, mốc nắng nóng trong Quyết định 18/2021/QĐ-TTg, hoặc chỉ số UV từ 11, mức cực cao của WHO. UV từ 8 thì chỉ nhắc nón, kem chống nắng ở sự kiện, vì ở Sài Gòn mức này rất thường gặp
  - Mưa to (có ký hiệu trên lịch): trên 50 mm trong 24 giờ theo Quyết định 18/2021/QĐ-TTg, hoặc trên 25 mm trong 12 giờ theo cách phân cấp mưa của ngành khí tượng
  - Có thể mưa: khả năng từ 30%. Dễ có mưa: từ 50%, hoặc từ 1 mm. Gió giật mạnh: từ 62 km/h (cấp 8)
- **Bão:** dự báo này không phải tin cảnh báo bão và không được gọi là cảnh báo. Chưa thấy trang nchmf.gov.vn có đường lấy tin tự động công khai (30/12/2026) nên chỉ đặt link tới trang chính thức, hiện nổi bật khi dự báo mưa to, dông hoặc gió giật mạnh. Có bão thật thì lượt cập nhật mỗi tối sửa `trang_thai` của sự kiện bị hoãn, hủy
- Không tải được thì phần thời tiết tự ẩn, trang vẫn chạy bình thường
- Chữ hiện trên trang có đủ tiếng Việt (`VI`) và tiếng Anh (`EN`) ngay trong tệp này, tự chọn theo ngôn ngữ của trang
- Xem thử: thêm `?thoi-tiet=mua`, `?thoi-tiet=nang` hoặc `?thoi-tiet=loi` vào địa chỉ. Trang ghi rõ đó là số liệu mẫu
- Sửa xong chạy `node su-kien/nguon/kiem-tra.js` và `node su-kien/nguon/build.js`

## Trang xu hướng (`xu-huong/`)

Địa chỉ: https://mew08398.github.io/xu-huong/

- `xu-huong.json`: toàn bộ nội dung. Sửa xong chạy `node xu-huong/nguon/build.js`: lệnh này kiểm tra dữ liệu, tạo lại `index.html` và ghi ngày vào `sitemap.xml`. Nội dung nằm sẵn trong HTML để Google đọc được, nên quên chạy thì trang không đổi
- `chu_de`: 5–12 chủ đề, mục đứng trước là hạng cao hơn. Mỗi mục có `ten`, `tu_khoa` (1–3 cụm người ta hay tìm), `vi_sao`, `nguon`, tùy chọn `anh` (mã trong `nguon/anh.json` hoặc `phao-hoa`; chỉ dùng cho hai mục đầu) và `den` (qua ngày này thì tự ẩn)
- `muc` trong mỗi chủ đề (tùy chọn): `["len", căn cứ]` (đang lên) hoặc `["ha", căn cứ]` (sắp hạ nhiệt), chỉ ghi khi nguồn có số liệu hoặc dự báo làm căn cứ
- `bai-dang.json`: bài mẫu cho người xây kênh, khóa là đúng `ten` của chủ đề. Mỗi chủ đề có đủ 5 nền tảng `tt`, `fb`, `ig`, `yt`, `th` (TikTok, Facebook, Instagram, YouTube Shorts, Threads), mỗi nền tảng là `[cách làm, bài mẫu, [hashtag không có dấu #]]`. `yt` là tiêu đề dưới 100 ký tự. Số hashtag: `tt` và `ig` 2–5, `fb` 1–3, `yt` 2–3, `th` đúng 1 chủ đề. Số liệu trong bài mẫu phải khớp `vi_sao` và nguồn; đổi chủ đề thì xóa bài mẫu cũ
- `nghe_si.bang`: tổng lượt nghe 7 ngày trên Spotify Việt Nam của nghệ sĩ Việt đứng tên chính trong 100 bài đầu bảng Kworb. Chép bảng ra tệp rồi chạy `node xu-huong/nguon/tinh-nghe.js tep.txt` để cộng. `den_ngay` là ngày của bảng. `dien` là lịch diễn đã được công bố
- `nguoi`: 10 người được bàn luận nhiều nhất theo bảng BSI Top10 Influencers hằng tháng của Buzzmetrics. `thang` là tháng của bảng, dạng `2026-10`. Bảng ra khoảng cuối tháng sau, xem ở buzzmetrics.com/en/phan-loai-bai-viet-bsi/bang-xep-hang-bsi-top10
  - `diem` là cột BSI trong ảnh bảng số liệu cuối bài, xếp giảm dần. Phần chữ của bài không ghi thứ hạng nên phải mở ảnh bảng. Giữ đủ 10 tên và đúng thứ tự của một bảng, không trộn với bảng của nơi khác
  - `vi_sao` dưới 160 ký tự, nói chuyện của đúng tháng đó và chỉ về công việc, bỏ chuyện gia đình, tình cảm. Mỗi người có `nguon`. Không dùng ảnh người vì chưa có giấy phép
- Sáu mục cố định, mục nào cũng có `nguon` và ngày của số liệu. Lệnh build báo lỗi nếu thiếu hoặc xếp sai thứ tự:
  - `tin` (cập nhật mỗi ngày): 5–7 tin trong hai ngày gần nhất, chọn từ mục Xem nhiều của VnExpress và Google Xu hướng. `nhom`, `ten`, `ngan` (tên rút gọn cho đầu trang, dưới 32 ký tự), `tom`, `ngay`. Tin đầu có `anh` (mã trong `nguon/anh.json`). Quá 10 ngày tự ẩn. Bỏ tin đồn, tai nạn, vụ án, tranh cãi chính trị
  - `trend` (vài ngày một lần): `bang` là trend làm theo được, có `tren` (nền tảng), `tom`, `cach` (cách làm), và cần bài mẫu trong `bai-dang.json` như chủ đề. `cau` là câu nói đang hot. `nen_tang` là số liệu xem được không cần đăng nhập: TikTok Creative Center (chỉ mở 3 hashtag đầu), Google Xu hướng, SocialTrend của YouNet Media (ước tính, lọc theo nhóm phải đăng nhập)
  - `bai_hat` (mỗi ngày hoặc mỗi tuần): 10 bài có cột 7 ngày cao nhất ở kworb.net/spotify/country/vn_daily.html, cả nhạc Việt lẫn quốc tế. `youtube` lấy MV chính thức ở kworb.net/youtube/trending/vn.html, `hang` là hạng trong mọi video
  - `fan`: ca sĩ được fan bầu, không xếp hạng vì các giải khác nhau. `danh` là hạng mục hoặc mốc sắp tới. `dan_dau` là top 3 tạm thời của giải đang bình chọn, đúng thứ tự nguồn. `binh_chon`: giải thưởng đang bình chọn
  - `show` (mỗi tháng): bảng BSI Top10 Shows của Buzzmetrics, cùng bài với `nguoi`, `diem` đọc trong ảnh bảng. `dang_chieu`: phim, show đang phát, có `khi`, tùy chọn `den`
  - `mon` (vài tuần một lần): 4–8 quán đang được báo nhắc và **gần trung tâm** theo quy tắc ngôi sao (`gan: true`), có `dc`, `gio`, `gia`, `hinh` (`ly`, `burger`, `to`, `banh-mi`, `dia`, `cua`). Quán đứng đầu hiện ở đầu trang. Cơm tấm số 1 Nguyễn Trãi thường nghỉ từ cuối tháng 5 tới tháng 10. Kiểm tra quán còn mở trước khi giữ lại
- Ba bảng về người khác nhau: `nghe_si` theo lượt nghe, `fan` theo phiếu bầu, `nguoi` theo lượng bàn luận. Không trộn số liệu
- `su_kien`: xếp theo ngày, có `tu`, `den`, `noi`, `mien_phi`, `gan` (ngôi sao), `nhan` (nhãn ngắn như `Premiere`)
- `phim`: phim chiếu rạp. `ngay` là ngày của số liệu, luôn lấy ngày gần nhất đã trọn, không lấy hôm nay vì số còn đang chạy. Nguồn: momo.vn/cinema/doanh-thu, chọn đúng ngày rồi chép
  - `chieu`: 5–10 phim, xếp theo `ngay_thu` (doanh thu ngày đó, triệu đồng). `tong` là tổng doanh thu (tỷ đồng), không có thì bỏ. Không tính buổi phát concert. `loai` ghi thể loại, độ tuổi, thời lượng; nguồn ghi độ tuổi khác nhau thì bỏ độ tuổi. `tom` dưới 160 ký tự, không lộ kết phim. `viet`: true với phim Việt
  - `sap`: phim sắp ra rạp, `tu` là ngày khởi chiếu, qua ngày đó thì tự ẩn. Phim vừa ra rạp thì chuyển sang `chieu`
  - Premiere chỉ ghi buổi sắp tới, ở `su-kien.json` với `loai: ra-mat`. Buổi đã qua thì bỏ, không lập danh sách nhìn lại
  - Không dùng áp phích hay ảnh cắt từ phim vì chưa có giấy phép
- Trang chỉ có chuyện đang và sắp diễn ra. Mọi mục có ngày (sự kiện, bình chọn, phim sắp ra rạp, premiere, buổi gặp fan) phải có `den` hoặc `tu` để tự ẩn khi qua ngày, và lệnh build báo lỗi nếu còn mục đã qua. Bảng xếp hạng và tin của kỳ mới nhất thì giữ. Quy tắc này áp dụng cho cả trang sự kiện
- Không ghi năm trong tên trang. Không đăng tin đồn đời tư, tai nạn, vụ án

## Trang bí quyết xây kênh (`bi-quyet/`)

Địa chỉ: https://mew08398.github.io/bi-quyet/, mở từ trang xu hướng. Thêm `#tiktok`, `#facebook`, `#instagram`, `#youtube`, `#threads` để mở thẳng một nền tảng.

- `bi-quyet.json`: toàn bộ nội dung. Sửa xong chạy `node bi-quyet/nguon/build.js` để kiểm tra và tạo lại `index.html`, ghi ngày vào `sitemap.xml`
- Mỗi mẹo là `[tên, nội dung, [mã nguồn]]`, mã nguồn khai báo trong `nguon` kèm ngày của nguồn. Chỉ nhận hướng dẫn chính thức của nền tảng hoặc khảo sát nêu rõ cỡ mẫu, và phải mở được trang nguồn để đối chiếu số
- `soat` là ngày soát lại toàn bộ nguồn, chỉ đổi khi đã soát thật
- Sửa `style.css`, `hoi-meo/` hoặc `nguon/do-luong.js` thì chạy lại cả tệp build này

## Kênh mạng xã hội (`nguon/kenh.js`)

Chủ trang yêu cầu (31/12/2026): dẫn từ trang du lịch về TikTok, Threads, Instagram (@mew08398) và Facebook (mew8398, không có số 0), từ 1/1/2027 thêm YouTube (Mèo Siêu Quậy, @mew08398), lời mời viết sao cho người xem muốn bấm và theo dõi. Khung `#kenh` nằm sau mục Buổi tối, hàng biểu tượng ở chân trang. Lời mời chỉ nói điều kênh thật sự có. Giữ liên kết YouTube theo mã kênh cố định. Khi đổi tên hoặc tài khoản, cập nhật cả menu trong `nguon/mew.js`. Sửa xong chạy lại các lệnh build của mọi trang (chân trang dùng chung), đổi chữ thì sửa cả `ngon-ngu/en-trang.js`.

## Chân trang

Chân trang do `nguon/khung.js` vẽ: tên, kênh mạng xã hội, bốn cột link, "Nguồn ảnh" và "Quyền riêng tư" (hai phần này thu gọn). Ghi chú về cách làm nội dung nằm ở mục "Ghi chú về nội dung các trang" trong `bao-cao/nguon/build.js`, không đặt lại ở trang công khai. Dưới tiêu đề mỗi mục chỉ viết một câu ngắn khi người xem thật sự cần. "Quyền riêng tư" phải ở trang công khai theo điều khoản Google Analytics, "Nguồn ảnh" theo giấy phép ảnh.

## Bảo vệ trang (`bao-ve.js`, `nguon/bao-ve.js`, `BAN-QUYEN.md`)

Chủ trang yêu cầu (1/1/2027): người khác khó chép trang, web khó bị tấn công. GitHub Pages không cho đặt tiêu đề phản hồi, nên mọi thứ nằm trong chính trang.

**Quy tắc thu thập nội dung trên toàn tên miền**

`robots.txt` ở thư mục gốc yêu cầu các bot AI được liệt kê ngừng thu thập dữ liệu hoặc truy xuất trang theo yêu cầu. `Google-Extended` và `Applebot-Extended` là chỉ dẫn về việc sử dụng dữ liệu. Vẫn cho phép Googlebot, Bingbot và các bot tìm kiếm riêng như OAI-SearchBot, Claude-SearchBot lập chỉ mục để dẫn người đọc về Mew. `Content-Signal` thể hiện lựa chọn cho phép tìm kiếm, từ chối huấn luyện và đưa nội dung vào mô hình khi trả lời. Một số công cụ có thể bỏ qua dòng này.

Khi thêm bot, kiểm tra tên trong tài liệu của nhà cung cấp và đặt dòng `User-agent` trước `Disallow: /` của nhóm phù hợp. Giữ nhóm `*` và địa chỉ sitemap. Sau khi đăng, kiểm tra [robots.txt](https://mew08398.github.io/robots.txt). Các bot có thể lưu bản cũ. Quy tắc này không bảo vệ kho GitHub công khai hay thay thế xác thực trên máy chủ. Không ghi đường dẫn riêng tư vào đây.

**Mỗi trang công khai có bốn phần:**

- **Quy tắc an toàn** (`Content-Security-Policy`, ngay sau `<meta charset>`): trình duyệt chỉ chạy mã của chính trang và Google Analytics, chỉ gửi dữ liệu tới các địa chỉ trong `NGOAI`. Mã viết thẳng trong trang chỉ chạy khi đúng dấu vân tay `sha256`, tính lúc dựng. Ba trang mew-gia-dinh, mew-huyen-hoc, mew-ky-nang có quy tắc riêng chặt hơn, giữ nguyên. Trang báo cáo chỉ được gọi Apps Script
- **Chống nhúng** (`/bao-ve.js`, đứng ngay sau quy tắc an toàn, không `defer`): web khác đặt trang vào khung thì chỉ hiện link về trang thật. Khung của chính mình (`nguon/luot-xem.html`) không bị ảnh hưởng. Bản chép nguyên trang ở tên miền khác có thêm một dòng chỉ về bản gốc; bản dịch, bản lưu trữ và máy thử thì không
- **Dòng bản quyền** ở chân trang, chữ chung ở `cau` trong `nguon/bao-ve.js`. Không ghi tên thật hay email. Không nhận ảnh, phông chữ, dữ liệu của người khác
- **Nguồn gốc**: `canonical` và dữ liệu cấu trúc trỏ về mew08398.github.io

**Việc phải làm khi sửa:**

- Trang dựng bằng `build.js`: không phải làm gì, `ngon-ngu/dich.js` và `nguon/loi-404.js` tự gắn. Không sửa tay HTML đã dựng, vì sai dấu vân tay thì mã không chạy
- Trang viết tay (`mew-...`, hoặc trang mới không qua `build.js`): thêm dòng `© 2026–2027 Mèo Siêu Quậy` vào chân trang và `canonical`, rồi chạy `node nguon/bao-ve.js`. Lệnh này tự gắn phần còn lại và báo lỗi trang nào còn thiếu. Chạy lại mỗi khi sửa mã viết thẳng trong các trang đó
- Gọi thêm dịch vụ ngoài (dữ liệu, ảnh, bản đồ nhúng): thêm đúng địa chỉ đó vào `NGOAI`, không thì trình duyệt chặn. Link để khách bấm sang trang khác thì không cần
- Không dùng `onclick="..."` hay `href="javascript:..."`, dùng `addEventListener`. Chữ từ ô nhập, địa chỉ trang, `localStorage` hay tệp JSON thì đưa vào bằng `textContent`, không bằng `innerHTML`
- Chuyển sang tên miền riêng: thêm tên miền vào đầu `NHA` trong `bao-ve.js` và sửa `U` trong `nguon/bao-ve.js`, không thì trang thật bị coi là bản chép
- Trước khi đăng: `node nguon/bao-ve.js` phải báo OK (`su-kien/nguon/kiem-tra.js` cũng kiểm tra phần này). Sau khi đăng: mở trang với `?soi=1`, đầu trang liệt kê thứ bị chặn và nơi trang gọi ra ngoài

**Không chặn được:** người ta vẫn xem và chép tay được nội dung, vì mở trang là máy họ đã tải về. Không khóa chuột phải hay bôi chữ, vì chỉ làm phiền khách thật. Ai chép rồi xóa `bao-ve.js` thì dòng chỉ về bản gốc mất theo. Khung tắt hẳn JavaScript vẫn hiện được nội dung, nhưng không bấm được gì cần mã.

## Trang báo cáo (`bao-cao/`)

Địa chỉ: https://mew08398.github.io/bao-cao/, mở từ ba chỗ: link "Báo cáo lượt xem" ở chân trang, mục "Báo cáo phân tích" trong Menu (`nguon/menu.js`) và nút "Báo cáo phân tích web" trong bảng Chuyển trang ở mọi trang (`movePages` trong `nguon/mew.js`).

Chủ trang yêu cầu (2/1/2027): “chỗ menu chuyển trang nên có nút xem báo cáo phân tích trang web”. Khách cũng thấy nút nhưng phải có mật khẩu. Bản tiếng Anh không có nút vì trang chỉ có tiếng Việt. Vẫn giữ `noindex`, không đưa vào `sitemap.xml`, ô tìm kiếm hay bản lưu khi mất mạng.

- Trang chỉ hiển thị. Mật khẩu được kiểm tra trên Google Apps Script của chủ trang (dự án "Bao cao luot xem - Meo Sieu Quay" ở script.google.com), đúng mới trả số liệu Google Analytics về
- Kho này công khai: không ghi mật khẩu vào mã, README hay ghi chú commit
- Đổi mật khẩu: mở dự án đó, vào Cài đặt dự án > Thuộc tính của tập lệnh > `MAT_KHAU`. Có hiệu lực ngay, không cần sửa trang
- Nhập sai 5 lần thì khóa 15 phút, sai 20 lần trong ngày thì khóa tới hôm sau
- `nguon/may-chu.gs`, `nguon/appsscript.json`: bản sao mã chạy trên Apps Script. Sửa ở đây thì phải chép sang dự án rồi triển khai phiên bản mới. `nguon/mail-thang.gs` là tệp riêng trong cùng dự án, chép sang là chạy, không cần triển khai
- Lượt bấm do `nguon/do-luong.js` ghi, xem “Thói quen người xem”
- Link riêng cho bài đăng: thêm `?b=fb-ten-bai` (fb, zl, tt, yt, ig, th). Trang ghi nguồn rồi tự bỏ phần này khỏi địa chỉ
- `bc.js`, `bc.css`: phần hiển thị. Sửa xong chạy `node bao-cao/nguon/build.js`

## Thói quen người xem

Chủ trang yêu cầu (1/1/2027): “Hãy tự động thống kê và phân tích thói quen người truy cập để định kỳ 3 tháng thiết kế lại giao diện cho tối ưu phục vụ người dùng dc nhanh chóng, hiệu quả hơn”.

**Đang đo gì.** Mọi thứ đi vào Google Analytics bằng hai trường có sẵn là `content_type` và `content_id`, nên không phải khai báo gì thêm ở đó. Các loại có dấu * bắt đầu đo từ 1/1/2027, số liệu trước ngày này không có. Trang tiếng Anh ghi tên nút bằng tiếng Anh.

| Sự kiện | `content_type` | `content_id` | Để quyết định điều gì |
|---|---|---|---|
| `xem_phan`* | `phan` | `id` của phần, hoặc `luc-nay` | Phần nào ít ai xem tới thì thu gọn hay đưa xuống. Tính khi phần đó nằm giữa màn hình đủ một giây, mỗi lần mở trang một lượt |
| `toc_do`* | `toc-do` | `lcp-nhanh`, `lcp-vua`, `lcp-cham`, máy không đo được lcp thì `fcp-…` | Trang nào mở chậm trên điện thoại cần làm nhẹ |
| `select_content` | `mo`* | `menu`, `hoi-meo` | Bao nhiêu lần mở mà không chọn gì, nút có dễ thấy không |
| | `menu` | tên mục | Thứ tự và số mục trong Menu |
| | `thanh-chinh`*, `muc-luc`*, `loi-vao`*, `chan-trang`* | tên mục | Khách đi bằng lối nào, mục nào đáng có mặt ở thanh chính |
| | `goi-y`* | `an`, `choi`, `tham-quan` | Ba gợi ý “Giờ này đi đâu?” có ích không |
| | `gan-ban` | `mo` (từ Menu), `mo-trang-chu`*, `quanh`, `chi-duong`* | Khách có dùng “Gần bạn lúc này” không |
| | `lich`* | `chon-ngay` | Khách xem lịch hay xem danh sách |
| | `bo-loc`, `hoi-meo`, `ngon-ngu`, `dia-diem`, `chi-duong`, `su-kien`, `xu-huong`, `danh-gia` | tên bộ lọc, loại câu hỏi, tên nội dung | Nội dung và bộ lọc được dùng nhiều |
| | `cai-app`* | `da-cai`, `mo-tu-man-hinh`, `xem-khi-mat-mang` | Có đáng làm app riêng không |
| `share` | | | Cách chia sẻ |

- **Không bao giờ ghi:** vị trí, tên chỗ trong bảng “Gần bạn lúc này” và ba gợi ý, nick, dấu, cảm nhận trong hộ chiếu, chữ người xem gõ. Không bật tín hiệu quảng cáo. Thêm thứ gì mới để đo thì phải trả lời được nó đổi quyết định bố cục nào, và sửa câu ở “Quyền riêng tư” cho khớp (cả bản tiếng Anh)
- Mỗi lần bấm chỉ tính một lượt. Đổi tên lớp hoặc `id` sau đây thì sửa cả `nguon/do-luong.js`: `.lk`, `.src`, `.gui`, `.loc`, `.chon`, `.go`, `.chep`, `.gm`, `.mn-mo`, `.mn-hoi`, `.hm-mo`, `#o-lich`, `.nay-ds`, `#gan-ban`, `.gb-di`, `.tc`, `.ml`, `.loi3`. Đổi `id` của một phần thì số liệu cũ của phần đó nằm ở tên cũ
- Trình duyệt tự động không được đếm. Chủ trang mở `?dem=0` một lần trên mỗi máy của mình để máy đó không bị đếm, `?dem=1` để đếm lại. Phiên làm việc nào mở trang thật bằng trình duyệt thì cũng nên mở `?dem=0` trước
- `mew-ai/` có cách đo riêng, không nằm trong phần này

**Mail hằng tháng.** `bao-cao/nguon/mail-thang.gs` chạy trong dự án Apps Script “Bao cao luot xem - Meo Sieu Quay” của chủ trang. Chủ trang chạy `batMailThang` một lần là bật. Ngày 3 hằng tháng, khoảng 6 tới 7 giờ sáng, mail tới Gmail của chính tài khoản đó, tiêu đề `Số liệu web Mèo Siêu Quậy 2027-03`. Lỗi thì sáng hôm sau tự gửi lại. Tắt: chạy `tatMailThang`. Không ghi địa chỉ mail vào kho này.

- Đầu mail là vài dòng cho người đọc. Từ dòng `SO-LIEU-WEB v1` tới `HET-SO-LIEU` là phần để phân tích: mỗi bảng mở đầu bằng `[TÊN]`, mỗi dòng là `tên | tháng này | tháng trước | 3 tháng | 3 tháng trước đó | cột thêm`. Tên có hai hoặc ba phần thì cũng cách nhau bằng ` | `
- Các bảng: `TONG`, `MAY`, `TRANG`, `VAO-DAU`, `NGUON`, `GIO`, `THU`, `NGON-NGU-MAY`, `PHAN`, `BAM-LOAI`, `NUT`, `NOI-DUNG`, `CHIA-SE`, `RA-NGOAI`, `TOC-DO`. Dòng `luu-y` ghi bảng nào không lấy được
- Đổi cách xếp cột hay tên bảng thì tăng số sau `SO-LIEU-WEB v`

**Phân tích 3 tháng một lần** (ngày 3 của tháng 1, 4, 7, 10; lần đầu 3/4/2027):

1. Tìm trong Gmail tiêu đề `Số liệu web Mèo Siêu Quậy`, lấy mail mới nhất. Một mail đã đủ ba tháng này và ba tháng trước. Không có mail thì không thiết kế lại, báo chủ trang còn thiếu gì
2. Đọc số chung trước. Dưới khoảng 100 người trong 3 tháng thì chỉ nêu điều rất rõ, không đổi lớn
3. Tính tỷ lệ xem tới: lượt ở `PHAN` chia cho lượt xem của cùng trang ở `TRANG`. Xem riêng trang `/en/…`. Quý có ngày trước 1/1/2027 thì mẫu số gồm cả lượt chưa được đo
4. So `NUT` với danh sách mục đang có trong `nguon/menu.js` và `nguon/khung.js`: mục vắng mặt là chưa ai bấm. Cộng tên tiếng Việt và tiếng Anh của cùng một mục
5. Cái dùng nhiều thì để dễ tới nhất, cái ít dùng thì nhỏ lại hoặc xuống dưới, không bỏ nội dung. Ít số liệu thì để yên
6. Ghi vào “Nhật ký thiết kế lại” dưới đây: ngày, số liệu gộp làm căn cứ, đã đổi gì, mong số nào thay đổi, để kỳ sau biết có ích không

### Nhật ký thiết kế lại

- 1/1/2027: bắt đầu đo đủ. Chưa đổi bố cục theo số liệu

## Robot Hỏi Mèo (`hoi-meo/`)

Khung chat ở góc dưới bên phải của trang du lịch, trang sự kiện và trang xu hướng. Nút mở không được che chữ hay link: điện thoại nằm ở thanh tên trang và trong Menu, máy dưới 1400 px nằm trên thanh chính, máy rộng hơn nằm ở lề trống bên phải (`hoi.js`, “Chỗ đặt nút”). Robot trả lời theo quy tắc, chỉ dùng dữ liệu của trang và chạy trong máy người xem: không có khóa API, không tốn phí, không gửi câu hỏi đi đâu.

- `tra-loi.js`: hiểu câu hỏi và chọn câu trả lời (từ khóa, ngày tháng, gõ không dấu)
- `hoi.js`, `hoi.css`: khung chat. Google Analytics chỉ nhận loại câu hỏi (`hoi-meo`), không nhận nội dung người xem gõ
- `du-lieu.json`: tự tạo khi chạy `node nguon/build.js`, không sửa tay. Sự kiện và xu hướng đọc thẳng từ `su-kien/su-kien.json`, `xu-huong/xu-huong.json` nên luôn theo bản mới nhất
- `nguon/du-lieu.js`: tên gọi khác của từng địa điểm. Thêm địa điểm mới vào `nguon/build.js` thì phải thêm tên gọi ở đây
- Sửa bất kỳ tệp nào trong `hoi-meo/` thì chạy lại cả bảy tệp `build.js`. Đổi cách trả lời thì xem cả `tra-loi-en.js`

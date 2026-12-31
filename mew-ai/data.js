// Mỗi mục gồm một tình huống, các bước, ví dụ tự kiểm tra và câu lệnh để thực hành.
const trends = [
{
 "id": "gemini-live",
 "art": "shop",
 "tag": "Du lịch",
 "title": "So sánh vé máy bay ngay trên điện thoại với Gemini Live",
 "date": "29/12/2026",
 "intro": "Trong bản tin tháng 12, Google giới thiệu Gemini Live có thể vừa trò chuyện vừa xử lý việc trên màn hình được chia sẻ. Khi xem vé, bạn có thể nhờ trợ lý ghi lại từng phương án để so tổng tiền sau khi cộng hành lý. Tính năng được triển khai dần trên Android và iOS.",
 "steps": [
  "Mở hai kết quả cùng ngày bay, cùng chặng và cùng số khách. Dùng ảnh đã che họ tên, mã đặt chỗ, thông báo cá nhân và thông tin thanh toán.",
  "Nói rõ số kiện ký gửi bạn cần. Nhờ trợ lý tách giá vé, thuế phí, hành lý đi kèm và phí mua thêm. Có thể dán các dòng giá vào cuộc trò chuyện nếu chưa có chia sẻ màn hình.",
  "Mở lại trang hãng để kiểm tra tổng giá, giờ cất cánh và điều kiện đổi vé ngay trước khi chọn. Dừng ở bảng so sánh."
 ],
 "example": "Vé A giá 1.150.000 đ cộng 280.000 đ hành lý thành 1.430.000 đ. Vé B giá 1.350.000 đ đã gồm hành lý tương đương. Cùng điều kiện thuế, phí và giờ bay, vé B rẻ hơn 80.000 đ.",
 "prompt": "So sánh hai vé một chiều cho 1 người cần 20 kg ký gửi. A giá 1.150.000 đ đã có thuế, chưa gồm 280.000 đ mua 20 kg. B giá 1.350.000 đ đã có thuế và 20 kg. Lập bảng tổng tiền và chênh lệch, đánh dấu điều kiện đổi vé chưa rõ. Không đặt vé hay gửi thông tin cá nhân.",
 "source": [
  "Google",
  "https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-december-2026/"
 ],
 "source2": [
  "Gemini Live",
  "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/"
 ]
},
{
 "id": "doc-bieu-do",
 "art": "excel",
 "tag": "Văn phòng",
 "title": "Đọc biểu đồ cùng Claude và phát hiện số liệu dễ gây nhầm",
 "date": "21/12/2026",
 "intro": "Anthropic công bố Claude Opus 5.6 có cải tiến về đọc biểu đồ và tài liệu dày đặc. Một cách tận dụng là đề nghị AI chép lại các mốc trước khi viết nhận xét. Nhờ vậy bạn có thể nhìn ra lỗi đọc nhầm trục hay nhầm đơn vị ngay từ đầu.",
 "steps": [
  "Dùng một biểu đồ đã ẩn dữ liệu riêng tư. Giữ tiêu đề, chú giải, nhãn đơn vị, mốc thời gian và cả hai trục nếu có.",
  "Nhờ AI chép lại bảng gốc. Mỗi con số phải đi kèm tên chuỗi dữ liệu và mốc thời gian. Đánh dấu phần chữ không đọc rõ.",
  "Dùng bảng tính đối chiếu điểm đầu, điểm cuối và biến động lớn nhất. Khi so hai tỷ lệ, ghi cả chênh lệch theo điểm phần trăm và mức tăng tương đối."
 ],
 "example": "Tỷ lệ đúng hẹn từ 80% lên 88% là tăng 8 điểm phần trăm. Mức tăng tương đối bằng (88 − 80) ÷ 80 = 10%. Câu “tăng 8%” dễ khiến người đọc hiểu sai.",
 "prompt": "Dữ liệu để thử gồm tháng 10 có 80% đơn đúng hẹn, tháng 11 có 88%. Lập bảng kiểm tra, tính chênh lệch theo điểm phần trăm và mức tăng tương đối. Viết một nhận xét cho báo cáo, giải thích công thức. Khi tôi gửi biểu đồ mới, hãy chép số trước và chờ tôi xác nhận. Không đoán số thiếu hay nguyên nhân.",
 "source": [
  "Anthropic",
  "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
 ]
},
{
 "id": "thu-nghiem-ai",
 "art": "agent",
 "tag": "Quản lý",
 "title": "Đưa AI vào nhóm làm việc có tiết kiệm thời gian thật không?",
 "date": "15/12/2026",
 "intro": "Báo cáo cuối năm của OpenAI ghi nhận mức dùng sản phẩm AI chênh lệch đáng kể giữa các doanh nghiệp trong mẫu khảo sát. Mức sử dụng chưa cho biết đội của bạn tiết kiệm được bao nhiêu giờ. Để quyết định, hãy thử trên một việc lặp lại và tính cả thời gian sửa lỗi.",
 "steps": [
  "Chọn một đầu việc như tóm tắt phản hồi khách hàng. Chuẩn bị hai nhóm yêu cầu đã ẩn danh có độ dài và độ khó tương đương.",
  "Thử cách cũ và cách có AI. Đổi thứ tự giữa các lượt để giảm ảnh hưởng của việc đã quen dữ liệu. Bấm giờ từ lúc nhận yêu cầu đến khi bản cuối được duyệt.",
  "Ghi riêng số lỗi, số phút sửa và kết quả duyệt. Chỉ mở rộng khi nhiều lượt cho thấy vừa giảm thời gian vừa đạt cùng tiêu chuẩn chất lượng."
 ],
 "example": "Một bản tổng hợp thường mất 45 phút. AI soạn mất 8 phút, chuẩn bị dữ liệu mất 10 phút, soát và sửa mất 17 phút. Tổng 35 phút, tiết kiệm 10 phút. Một lần thử chưa đủ để suy ra hiệu quả cả tháng.",
 "prompt": "Thiết kế bảng theo dõi 5 lượt thử tóm tắt phản hồi có và không có AI. Các cột gồm thời gian chuẩn bị, soạn, kiểm tra, sửa, tổng phút, lỗi nghiêm trọng và đạt duyệt. Điền dòng thử với cách cũ 45 phút, cách mới 10 phút chuẩn bị, 8 phút soạn, 17 phút kiểm tra và sửa. Không tự điền số cho 4 lượt còn lại. Nêu tiêu chí tiếp tục hoặc dừng.",
 "source": [
  "OpenAI",
  "https://openai.com/index/enterprise-ai-in-2027/"
 ]
},
{
 id:'tro-ly-ai',art:'agent',tag:'Tự động hóa',title:'AI Agent có thể làm gì thay bạn?',date:'14/12/2026',
 intro:'Từ ngày 14/12, OpenAI bắt đầu đưa các công cụ tác nhân vào cuộc trò chuyện chính của ChatGPT. AI Agent (tác nhân AI) là trợ lý có thể dùng công cụ để thực hiện nhiều bước theo mục tiêu bạn giao. Ví dụ, khi cần tìm chỗ tổ chức hội thảo, bạn có thể yêu cầu trợ lý đọc trang của ba địa điểm, đối chiếu sức chứa và lập bảng để mình chọn.',
 steps:['Viết yêu cầu có điểm dừng. Ví dụ, tìm và so sánh ba địa điểm tổ chức hội thảo, dừng trước khi liên hệ hoặc đặt chỗ.','Giới hạn nguồn ở website của từng địa điểm. Yêu cầu trích đường dẫn cho sức chứa, giá phòng và điều kiện hủy.','Kiểm tra một dòng bất kỳ bằng cách mở nguồn. Nếu bảng dùng giá cũ hoặc suy ra sức chứa từ ảnh, yêu cầu bỏ con số đó và sửa các dòng tương tự.'],
 example:'Một địa điểm chỉ ghi “phù hợp nhóm nhỏ”. Cột sức chứa cần ghi “chưa công bố”. Không tự điền 20 khách.',
 prompt:'So sánh [3 địa điểm] để tổ chức hội thảo cho [40 người] tại [TP.HCM]. Chỉ dùng trang chính thức. Lập bảng địa điểm, sức chứa, giá, ngày kiểm tra và link cho từng dữ kiện. Để “chưa công bố” khi thiếu dữ liệu. Nếu không truy cập web được, hãy yêu cầu tôi gửi tài liệu. Dừng ở bản so sánh, không gửi thư hay đặt chỗ.',
 source:['OpenAI','https://openai.com/index/chatgpt-for-your-most-ambitious-work/']
},
{
 id:'copilot-excel',art:'excel',tag:'Văn phòng',title:'Phân tích bảng doanh thu với Copilot trong Excel',date:'22/04/2026',
 intro:'Copilot có thể làm việc trực tiếp với công thức, bảng và biểu đồ trong Excel. Khi phân tích doanh thu, câu hỏi quan trọng nhất là tỷ lệ hoàn thành của cả nhóm được tính như thế nào.',
 steps:['Mở bản sao của tệp. Chuẩn hóa mỗi dòng thành một đơn vị, một kỳ và một đơn vị tiền tệ. Bỏ dòng tổng trước khi tính.','Đề nghị AI thêm tỷ lệ hoàn thành, giữ nguyên số gốc và tạo biểu đồ so sánh doanh thu với kế hoạch.','Mở công thức của dòng tổng. Chia tổng doanh thu cho tổng kế hoạch, tránh lấy trung bình cộng tỷ lệ của từng đơn vị.'],
 example:'A đạt 90/100 triệu, B đạt 100/200 triệu. Cả nhóm đạt 190/300 = 63,33%. Nếu ra 70%, bảng đã lấy trung bình hai tỷ lệ.',
 prompt:'Dữ liệu mẫu (triệu đồng) gồm A kế hoạch 100 thực hiện 90, B kế hoạch 200 thực hiện 100. Hãy lập bảng có công thức Excel tính tỷ lệ từng dòng và tỷ lệ chung. Nếu kế hoạch bằng 0, đánh dấu cần kiểm tra. Nêu rõ phạm vi ô, giữ dữ liệu gốc và đề xuất biểu đồ cột phù hợp.',
 source:['Microsoft','https://www.microsoft.com/en-us/copilot/blog/2026/04/22/copilots-agentic-capabilities-in-word-excel-and-powerpoint-are-generally-available/']
},
{
 id:'flow-video',art:'video',tag:'Sáng tạo',title:'Làm video nhiều cảnh từ một ý tưởng với Google Flow',date:'15/12/2026',
 intro:'Trợ lý mới trong Google Flow có thể lập danh sách cảnh, tạo và chỉnh từng đoạn trong video dài tới 60 giây. Đợt thử sớm dành cho người dùng Google AI Ultra đủ điều kiện trên máy tính. Nếu chưa có quyền truy cập, hãy dùng mẫu dưới đây để lên kịch bản rồi quay bằng điện thoại.',
 steps:['Chọn một điểm nhấn xuyên suốt, chẳng hạn chiếc tách gốm vàng trong video giới thiệu quán cà phê. Chuẩn bị ảnh tham chiếu được phép dùng.','Chia 15 giây thành ba cảnh. Mỗi cảnh mô tả một chuyển động, một góc máy và một khoảng thời gian.','Xem từng đoạn cạnh nhau. Đối chiếu màu tách, tay cầm, logo, ánh sáng và chữ trên bảng hiệu. Chỉ dựng bản cuối sau khi các chi tiết đã khớp.'],
 example:'0–4 giây mở cửa quán, 4–10 giây rót cà phê vào tách vàng, 10–15 giây đặt tách bên cửa sổ. Không cần chuyển cảnh phức tạp.',
 prompt:'Viết kịch bản dọc 9:16 dài đúng 15 giây cho [quán cà phê]. Chia 3 cảnh, ghi mốc thời gian, góc máy, hành động, lời thoại và âm thanh hiện trường. Giữ cùng một chiếc tách vàng, không tự thêm địa chỉ, giá hay ưu đãi. Tạo câu mô tả riêng cho mỗi cảnh.',
 source:['Google Labs','https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/']
},
{
 id:'anh-san-pham',art:'shop',tag:'Bán hàng',title:'Đổi nền ảnh sản phẩm với Nano Banana 3 mà vẫn giữ đúng mẫu',date:'08/12/2026',
 intro:'Nano Banana 3 cho phép chọn riêng vật thể và tách lớp để chỉnh ảnh. Khi làm ảnh bán hàng, hãy khóa yêu cầu về màu, hình dáng và nhãn sản phẩm trước khi thử ba bối cảnh. Người bán cần duyệt độ chính xác của hàng thật trước khi chọn bối cảnh đẹp.',
 steps:['Chọn ảnh nét mà bạn có quyền sử dụng. Nêu rõ màu thật, số lượng và phụ kiện đi kèm.','Tạo ba phiên bản nền sáng, quầy hàng và bàn làm việc. Chỉ cho phép thay nền, ánh sáng và bóng đổ.','So ảnh với bản gốc ở kích thước lớn. Bỏ phương án đổi nhãn, sai màu, đổi chất liệu hoặc khiến khách hiểu nhầm về phụ kiện.'],
 example:'Nếu chỉ bán bình nước, đừng để hình gợi ý rằng khách được tặng cả túi đựng. Ảnh đầu tiên nên cho thấy đúng món hàng.',
 prompt:'Dựa trên ảnh [sản phẩm] tôi có quyền sử dụng, đề xuất 3 bối cảnh chụp. Giữ nguyên kiểu dáng, số lượng, màu và nhãn. Với từng bối cảnh, liệt kê ánh sáng, mặt bàn, vị trí máy và chi tiết phải kiểm tra lại sau khi tạo ảnh.',
 source:['Google','https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/']
},
{
 id:'notebooklm',art:'learn',tag:'Học tập',title:'Ôn tập với Gemini Notebook và kiểm tra từng đáp án theo nguồn',date:'29/12/2026',
 intro:'Google tổng kết các cải tiến về trích dẫn và xử lý nhiều tài liệu trong Gemini Notebook. Khi muốn ôn đúng một giáo trình, hãy tắt tìm kiếm web nếu tùy chọn có trên tài khoản. Cách học hiệu quả là tự trả lời trước rồi kiểm tra đoạn gốc, nhất là khi hai tài liệu có quy định khác nhau.',
 steps:['Chọn một chương ngắn và loại bỏ tài liệu cũ khỏi nhóm nguồn.','Tạo năm câu hỏi, gồm ba câu nhớ kiến thức và hai câu áp dụng vào tình huống mới. Tự làm khi chưa xem lời giải.','Đánh dấu câu sai và dò từng đáp án về đúng đoạn gốc. Ngày hôm sau chỉ ôn các câu còn nhầm.'],
 example:'Nếu hướng dẫn nói “phản hồi trong hai ngày làm việc”, thẻ ghi nhớ cần giữ cụm “làm việc”. Đổi thành “48 giờ” sẽ làm thay đổi nghĩa.',
 prompt:'Chỉ dựa vào [đoạn bài đọc], tạo 5 thẻ hỏi đáp. Hãy hỏi trước, chờ tôi trả lời rồi mới giải thích. Mỗi lời giải nêu tên mục và một cụm từ trong tài liệu để kiểm tra. Nêu rõ nếu tài liệu không đủ thông tin.',
 source:['Google','https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-december-2026/'],source2:['Gemini Notebook','https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/']
},
{
 id:'thuong-hieu',art:'marketing',tag:'Marketing',title:'Dùng Gemini trong Chrome để soát bài theo giọng thương hiệu',date:'10/12/2026',
 intro:'Google cho phép gắn tài liệu tham chiếu vào kỹ năng đã lưu trong Gemini trên Chrome. Nếu có tính năng này, bạn có thể đính kèm quy tắc viết của cửa hàng để soát bản nháp trước mỗi lần đăng. Bạn cũng có thể dán quy tắc vào đầu cuộc trò chuyện.',
 steps:['Chọn ba bài đã đăng có đúng cách xưng hô và từ vựng của thương hiệu. Loại bỏ tên khách hàng và thông tin nội bộ.','Nhờ AI lập danh sách cụm từ hay dùng, từ cần tránh và cách kết thúc mỗi bài. Chọn những đặc điểm có ví dụ minh chứng.','Thử viết một chủ đề mới. Đọc thành tiếng, đối chiếu thông tin và nhờ chủ thương hiệu duyệt trước khi đăng.'],
 example:'Nếu thương hiệu thường xưng “nhà mình” và đưa một mẹo nhỏ, hãy tự hỏi khách có nhận ra nhà mình sau khi bỏ logo khỏi bài mới hay không.',
 prompt:'Đọc ba bài mẫu [dán nội dung]. Tìm điểm chung về đại từ, độ dài câu, cách mở bài và từ cần tránh. Sau đó viết 2 phiên bản cho [chủ đề] theo phong cách này. Giữ nguyên dữ kiện đã xác nhận. Liệt kê riêng các thông tin cần chủ cửa hàng duyệt.',
 source:['Google','https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/']
}
];
const lessons=[
['bien-ban','Văn phòng','agent',5,'Từ ghi chú họp đến bảng phân công','Tách việc, người phụ trách và hạn chót trong một lần đọc.',
 'Thay thông tin riêng bằng ký hiệu, giữ lại các câu thể hiện quyết định.|Yêu cầu tách việc đã thống nhất khỏi ý tưởng còn thảo luận.|So từng dòng với ghi chú. Để trống người nhận việc nếu chưa phân công.',
 '“An gửi báo giá thứ Sáu. Có thể nhờ Bình xem thiết kế.” Chỉ việc của An được chốt, phần của Bình cần hỏi lại.',
 'Đọc ghi chú [An gửi báo giá thứ Sáu. Có thể nhờ Bình xem thiết kế]. Lập bảng việc đã chốt, người làm, hạn và trích đoạn làm căn cứ. Tách đề xuất chưa duyệt. Không suy đoán ngày cụ thể nếu thiếu mốc thời gian.'],
['bao-cao','Văn phòng','excel',10,'Đối chiếu doanh thu hai ngày trong Excel','Tìm chênh lệch, kiểm tra số âm và xác nhận tổng.',
 'Chuẩn bị mã đơn vị và hai cột lũy kế cùng kỳ, cùng cách tính thuế.|Nhờ AI chỉ ra dòng trùng mã và viết công thức lấy hôm nay trừ hôm qua.|Đối chiếu tổng chênh lệch với hiệu hai tổng. Hỏi lại nơi phát sinh số âm trước khi kết luận.',
 'Đơn vị A tăng từ 40 lên 52, B giảm từ 30 còn 27 triệu. Tổng tăng 9 triệu. Cần xác minh riêng khoản giảm 3 triệu.',
 'Bảng Excel có A là mã, B là lũy kế hôm qua, C là lũy kế hôm nay, đơn vị triệu đồng. Dữ liệu A01,40,52 và B02,30,27. Viết công thức cột D tính thay đổi, cảnh báo mã trùng hoặc ô thiếu và kiểm tra bằng chênh lệch tổng. Soạn báo cáo chỉ 3 dòng. Không đoán nguyên nhân số âm.'],
['lich-trinh','Du lịch','shop',10,'Lên lịch đi bộ hai giờ ở Sài Gòn','Sắp các điểm dừng quanh Nhà hát Thành phố và tính giờ dự phòng.',
 'Mở mục Du lịch, chọn hai hoặc ba điểm gần nhau rồi kiểm tra giờ mở cửa.|Ghi rõ điểm đầu, điểm cuối, thời gian nghỉ và nhờ AI tính tổng.|Tra lại đường đi, mưa và các đoạn hạn chế xe trước khi khởi hành.',
 'Dành 35 phút di chuyển, 50 phút tham quan, 20 phút cà phê và 15 phút dự phòng. Tổng là 120 phút.',
 'Lập lịch đi bộ khứ hồi từ ga Nhà hát Thành phố, ghé Bưu điện Trung tâm và Đường sách. Tôi có 120 phút gồm 15 phút dự phòng, bắt đầu lúc [8 giờ]. Ghi số phút từng chặng, tính tổng, đề xuất phương án khi mưa và đánh dấu giờ mở cửa cần kiểm tra.'],
['tin-nhan','Bán hàng','marketing',5,'Trả lời khách hỏi giá mà chưa đủ thông tin','Viết tin nhắn ngắn để hỏi đúng phần còn thiếu.',
 'Ghi riêng điều đã biết và thông tin còn thiếu.|Chọn một câu hỏi quan trọng nhất, ví dụ số lượng cần mua.|Đọc lại như người nhận. Xóa hứa hẹn về giá và thời gian chưa được duyệt.',
 '“Dạ, chị cần bao nhiêu hộp để em kiểm tra giá theo số lượng cho mình ạ?”',
 'Khách nhắn [mua nhiều có được giảm không?]. Tôi chưa biết số lượng và chưa có chính sách giảm giá. Viết 3 câu trả lời dưới 35 từ, xưng em, mỗi câu chỉ hỏi một thông tin. Không hứa ưu đãi.'],
['video-ngan','Sáng tạo','video',15,'Viết kịch bản video 30 giây cho quán nhỏ','Chuyển một món đặc trưng thành danh sách cảnh có thể quay bằng điện thoại.',
 'Chọn một món và một chi tiết tạo tò mò, ví dụ tiếng lớp vỏ bánh vỡ.|Nhờ AI viết các cảnh có thời lượng và lời thoại. Ưu tiên quay thật với ánh sáng tại quán.|Bấm giờ khi đọc lời, kiểm tra thông tin món và chỉ dùng hình ảnh đã được đồng ý.',
 'Mở đầu 3 giây bẻ bánh, 12 giây làm nhân, 10 giây lên đĩa, 5 giây chỉ nơi đặt món.',
 'Viết video dọc 30 giây về [bánh mì vừa nướng]. Trả bảng mốc giây, khung hình, âm thanh thực tế và lời thoại. Có thể quay bằng điện thoại, không quay mặt khách, không thêm thông tin giá hoặc địa chỉ. Kết thúc bằng một câu mời nhẹ nhàng.'],
['on-thi','Học tập','learn',10,'Biến một trang tài liệu thành bài tự kiểm tra','Tự trả lời rồi mới đọc đáp án và giải thích.',
 'Chọn một đoạn tài liệu được phép chia sẻ, đánh số đoạn từ một.|Nhờ AI hỏi lần lượt, yêu cầu dẫn lại đúng đoạn cho từng đáp án.|Tự viết lại những câu sai theo cách hiểu của bạn và kiểm tra lần hai.',
 'Với câu “Hạn gửi bài là thứ Hai, riêng nhóm B là thứ Ba”, hãy thử xem AI có nhớ ngoại lệ của nhóm B hay không.',
 'Tạo 4 câu hỏi từ nội dung [Hạn gửi bài là thứ Hai, riêng nhóm B là thứ Ba]. Hỏi từng câu và chờ câu trả lời của tôi. Sau mỗi câu, dẫn lại đúng cụm từ làm căn cứ. Kết thúc bằng một câu kiểm tra ngoại lệ.'],
['thu','Văn phòng','agent',5,'Soạn email nhắc tiến độ lịch sự','Viết rõ phần đã có, phần còn thiếu và lúc cần phản hồi.',
 'Chuẩn bị người nhận, mục đích và một mốc cụ thể.|Xin hai bản, một cho đồng nghiệp và một cho đối tác.|Chọn bản phù hợp rồi kiểm tra tiêu đề, ngày và tệp trước khi tự gửi.',
 'Thay “gửi gấp giúp em” bằng “Nhờ anh gửi phần số liệu còn thiếu trước 15 giờ thứ Năm để nhóm kịp tổng hợp”.',
 'Viết email tối đa 90 từ nhắc [bộ phận A] gửi [số liệu tuần] trước [15 giờ thứ Năm]. Có lời cảm ơn, tiêu đề gọn và cách phản hồi nếu cần thêm thời gian. Tạo hai giọng điệu nội bộ và đối tác. Chỉ soạn nháp.'],
['poster','Sáng tạo','marketing',15,'Làm bản mô tả thiết kế poster bằng AI','Tách dữ kiện bắt buộc khỏi ý tưởng hình ảnh để hạn chế sai chữ.',
 'Chốt tên sự kiện, ngày, địa điểm và người xem.|Hãy để AI đề xuất bố cục nền trống rồi đặt chữ thật bằng trình thiết kế.|Xuất thử trên điện thoại, kiểm tra dấu tiếng Việt, logo và độ tương phản.',
 'Với poster lớp học 3:4, dành nửa trên cho tên lớp, nửa dưới cho lịch và nút đăng ký. Giữ ngày giờ ở dạng chữ chỉnh sửa được.',
 'Tạo bản mô tả thiết kế poster 3:4 cho [lớp làm bánh ngày 5/1]. Đề xuất nền không chữ, vùng đặt tiêu đề, lịch, địa chỉ và lời mời. Giữ nguyên mọi chữ tôi đưa. Ghi “cần bổ sung” nếu thiếu thông tin.'],
['phan-hoi','Bán hàng','shop',15,'Tìm vấn đề lặp lại trong phản hồi khách hàng','Phân loại ý kiến và giữ dẫn chứng cho từng nhận xét.',
 'Xóa họ tên, mã đơn và số liên lạc. Mỗi ý kiến có một mã nội bộ.|Chọn các nhãn giao hàng, đóng gói và chất lượng. Cho phép một ý kiến có nhiều nhãn.|Đối chiếu số mã duy nhất. Không cộng số lượt nhãn thành số người.',
 'A ghi “hộp móp, đến muộn”, B ghi “đến đúng giờ”. Có hai phản hồi, chỉ một phản hồi nói giao muộn.',
 'Phân nhóm [A: hộp móp, đến muộn. B: đến đúng giờ]. Lập bảng mã, chủ đề, thái độ, dẫn chứng. Một mã có thể thuộc nhiều nhóm. Đếm số phản hồi duy nhất và gợi ý một cải tiến có thể kiểm thử.']
].map(([id,tag,art,min,title,intro,steps,example,prompt])=>({id,tag,art,min,title,intro,steps:steps.split('|'),example,prompt}));

const services=[
{id:'goi-noi-dung',art:'marketing',icon:'megaphone',tag:'Nội dung',title:'Viết bài cho cửa hàng địa phương',intro:'Bàn giao lịch đăng một tuần, ba bài hoàn chỉnh và gợi ý hình ảnh cho từng bài.',
steps:['Chọn một nhóm khách như tiệm bánh gần nhà. Tạo một bài mẫu bằng tên cửa hàng giả định và ghi rõ đây là bản minh họa.','Trao đổi với chủ tiệm về món chủ lực, giọng văn, hình ảnh được phép dùng và phần phải duyệt. Chốt số bài, số vòng sửa và hạn giao.','Dùng AI phác thảo chủ đề, tự viết lại chi tiết tại tiệm rồi giao bản chỉnh sửa được. Đề nghị khách duyệt từng thông tin trước khi đăng.'],
example:'Bài 1 giới thiệu quy trình nướng bánh, bài 2 trả lời câu hỏi bảo quản, bài 3 kể chuyện người làm bánh. Gói chỉ gồm nội dung, chưa gồm chụp ảnh hay đăng bài.',
prompt:'Tôi đang làm mẫu dịch vụ viết bài cho [tiệm bánh]. Soạn lịch một tuần gồm 3 bài, mỗi bài có mục tiêu, mở đầu, ảnh cần xin và dữ kiện cần kiểm tra. Viết thử một bài dưới 100 từ. Đánh dấu phần giả định, không tạo đánh giá khách hàng hoặc giá bán.'},
{id:'goi-bao-cao',art:'excel',icon:'bars',tag:'Dữ liệu',title:'Thiết kế mẫu báo cáo Excel',intro:'Tạo bảng theo dõi doanh số có công thức, biểu đồ và hướng dẫn nhập liệu cho shop nhỏ.',
steps:['Tạo tệp trình diễn từ dữ liệu giả, chỉ gồm ngày, mã sản phẩm, số lượng và đơn giá. Không đưa dữ liệu khách thật vào bản giới thiệu.','Nhờ AI gợi ý cấu trúc bảng và công thức. Kiểm thử khi phát sinh đơn hủy, thiếu đơn giá và hai dòng cùng mã.','Gửi video ngắn thao tác thay dữ liệu mẫu. Chốt rõ số trang tính, phiên bản Excel, hỗ trợ sau bàn giao và phần nào cần báo giá thêm.'],
example:'Hai đơn 3 × 80.000 đồng và 2 × 50.000 đồng cho tổng 340.000 đồng. Khi hủy đơn thứ hai, báo cáo phải còn 240.000 đồng.',
prompt:'Lập đặc tả mẫu Excel theo dõi đơn hàng có ngày, mã, số lượng, đơn giá và trạng thái. Có trang nhập, tổng hợp tuần và hướng dẫn. Đề xuất công thức tương thích Excel 2016, kèm dữ liệu giả và 3 ca thử bao gồm hủy đơn. Không dùng macro.'},
{id:'goi-video',art:'video',icon:'film',tag:'Video',title:'Dựng video ngắn từ tư liệu có sẵn',intro:'Biến cảnh quay khách cung cấp thành một video dọc có phụ đề, ảnh bìa và lời giới thiệu.',
steps:['Xin xác nhận quyền dùng hình ảnh và âm thanh. Chọn một đoạn quay do bạn sở hữu để trình diễn trước khi nhận việc.','Đề nghị AI tạo hai cách mở đầu dựa trên đúng cảnh quay. Soạn phụ đề, tự kiểm tra chính tả và dựng bản nháp để khách duyệt.','Chốt thời lượng, khổ hình, số lần sửa, có giao tệp dự án hay không. Bàn giao bản MP4 kèm ảnh bìa và lời giới thiệu đã duyệt.'],
example:'Gói cho quán cà phê gồm một clip dọc 20 giây, một ảnh bìa, một lần chỉnh sửa. Việc quay mới và mua nhạc phải thỏa thuận riêng.',
prompt:'Từ danh sách cảnh đã được phép sử dụng [xay cà phê, rót sữa, khách cầm cốc], lập hai kịch bản video dọc 20 giây. Ghi thứ tự, số giây, chữ trên màn hình và cảnh còn thiếu. Không tự thêm người, giá, công dụng hoặc nhạc có bản quyền.'}
];
const topics = [
 ['doc-bieu-do','Đọc biểu đồ và soát số'],['gemini-live','So sánh giá vé máy bay'],['thu-nghiem-ai','Đo hiệu quả dùng AI'],
 ['bien-ban','Tóm tắt cuộc họp'],['bao-cao','Báo cáo Excel'],['thu','Email nhắc tiến độ'],['lich-trinh','Lịch trình Sài Gòn'],['tin-nhan','Chăm sóc khách hàng'],['video-ngan','Kịch bản video'],['poster','Thiết kế poster'],['on-thi','Tự kiểm tra kiến thức'],['phan-hoi','Phân tích phản hồi'],['goi-noi-dung','Lịch đăng bán hàng'],['goi-bao-cao','Dịch vụ làm báo cáo'],['goi-video','Đơn dựng video'],['tro-ly-ai','Giao việc cho AI Agent'],['copilot-excel','Phân tích kế hoạch'],['flow-video','Kịch bản nhiều cảnh'],['anh-san-pham','Ảnh sản phẩm'],['notebooklm','Thẻ ghi nhớ'],['thuong-hieu','Giọng thương hiệu']
];
const destinations=[['Địa điểm và lịch trình Sài Gòn','#dia-diem','tham quan đi đâu đi chơi bảo tàng chợ nhà thờ'],['Ăn uống gần trung tâm','#an-uong','ăn gì quán phở bánh mì cà phê'],['Đi lại và phương tiện','di-lai/','xe buýt metro sân bay'],['Sự kiện sắp diễn ra','su-kien/','âm nhạc lễ hội biểu diễn'],['Cẩm nang du lịch','cam-nang/','mẹo đổi tiền'],['Xu hướng Sài Gòn','xu-huong/','phim mới tin tức'],['Hộ chiếu Sài Gòn','ho-chieu/','đã đến']];



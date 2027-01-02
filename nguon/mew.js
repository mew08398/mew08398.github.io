'use strict';
// Cài như app và xem khi mất mạng: mọi trang gọi mew.js đều có. Giữ nguyên đoạn này khi sửa tệp (README, "Cài như app và xem khi mất mạng").
if(!document.currentScript?.hasAttribute('data-mw-lite')){
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.MoiCai=e;document.dispatchEvent(new Event('moi-cai'))});
document.head.append(Object.assign(document.createElement('script'),{src:'/ngoai-tuyen.js'}));
}
// Mục lục công khai. Không lưu câu hỏi, biểu mẫu, tham số URL hoặc kết quả do khách tạo.
(()=>{
const vi=[
 ['/','Khám phá Sài Gòn','du lịch tham quan địa điểm Sài Gòn'],
 ['/su-kien/','Sự kiện & lễ hội','hôm nay có gì vui cuối tuần lịch sự kiện âm nhạc'],
 ['/di-lai/','Đi lại','đường đi sân bay xe buýt sông xe đạp metro'],
 ['/cam-nang/','Cẩm nang du lịch','mẹo an toàn cần gấp cấp cứu số điện thoại'],
 ['/ho-chieu/','Hộ chiếu Sài Gòn','huy chương đóng dấu check in'],
 ['/xu-huong/','Xu hướng','tin mới phim nhạc giải trí chủ đề hot'],
 ['/bi-quyet/','Bí quyết xây kênh','tiktok facebook threads youtube instagram'],
 ['/mew-ai/','Mew AI','học AI trí tuệ nhân tạo'],
 ['/mew-ai/oppo-find-x9/','AI trên OPPO Find X9','điện thoại find x9 coloros snap key mind space'],
 ['/mew-gia-dinh/','Mew Gia Đình','hạnh phúc gia đình tổ ấm'],
 ['/mew-huyen-hoc/','Mew Huyền Học','tâm linh phong thủy'],
 ['/#luc-nay','Giờ này đi đâu?','gần đây đang mở cửa'],
 ['/#loc-tre','Đi chơi cùng trẻ nhỏ','đi đâu với bé đi chơi gia đình'],
 ['/#loc-mien-phi','Điểm đến miễn phí','không tốn tiền'],
 ['/#an-uong','Ăn gì ở trung tâm?','quán ăn uống ẩm thực'],
 ['/#buoi-toi','Sài Gòn buổi tối','đi chơi đêm'],
 ['/#tuyen','Đi bộ theo giờ','tuyến đi bộ một giờ nửa ngày'],
 ['/#lich-trinh','Lịch trình gợi ý','lịch trình du lịch'],
 ['/su-kien/#hang-nam','Lễ hội hằng năm','ngày lễ tết hội chùa'],
 ['/di-lai/#metro','Metro số 1','tàu điện giá vé'],
 ['/di-lai/#san-bay','Từ sân bay vào thành phố','tân sơn nhất xe bus'],
 ['/cam-nang/#khan-cap','Số cần lưu ngay','khẩn cấp'],
 ['/xu-huong/#phim','Phim chiếu rạp','xem phim'],
 ['/xu-huong/#chu-de','Chủ đề đang được chú ý','xu hướng mới trend'],
 ['/bi-quyet/#mot-tuan','Lịch đăng bài một tuần','làm nội dung mạng xã hội'],
 ['/mew-ai/#hoc-nhanh','Học nhanh với AI','sơ đồ tư duy thẻ ghi nhớ'],
 ['/mew-ai/#ung-dung','Thực hành AI','văn phòng kinh doanh bài học'],
 ['/mew-ai/#kiem-tien','Kiếm tiền với AI','dịch vụ báo giá tính giá'],
 ['/mew-ai/#kho-prompt','Kho prompt','câu lệnh AI mẫu'],
 ['/mew-gia-dinh/#gan-nhau','Trò chuyện cùng nhau','vợ chồng cãi nhau giao tiếp hôn nhân'],
 ['/mew-gia-dinh/#cung-con','Nuôi dạy con','dạy trẻ con tuổi dậy thì bố mẹ'],
 ['/mew-gia-dinh/#bua-com','Bữa cơm nhà','bé không chịu ăn thực đơn gia đình dinh dưỡng ăn uống'],
 ['/mew-gia-dinh/#van-dong','Cả nhà cùng tập','vận động thể dục sức khỏe'],
 ['/mew-gia-dinh/#tai-chinh','Tài chính & hướng nghiệp','xu hướng nghề nghiệp việc làm kiếm thêm ngoài giờ thu nhập'],
 ['/mew-gia-dinh/#thu','So hai việc kiếm thêm','thu nhập giờ công sau chi phí'],
 ['/mew-gia-dinh/#chi','Lập ngân sách gia đình','chi tiêu tiền bạc chi phí sinh hoạt'],
 ['/mew-gia-dinh/#tietkiem','Mục tiêu tiết kiệm','tiết kiệm tiền quỹ dự phòng'],
 ['/mew-gia-dinh/#dautu','Mô phỏng đầu tư','lãi kép rủi ro lợi nhuận'],
 ['/mew-gia-dinh/#bay-ngay','7 ngày bên nhau','thử thách gia đình'],
 ['/mew-huyen-hoc/#lich','Lịch âm & giờ tốt','hôm nay lịch vạn niên xem ngày âm dương hoàng đạo'],
 ['/mew-huyen-hoc/#phong-tuc','Phong tục & văn khấn','ngày rằm mùng một tảo mộ tết nguyên đán cúng ông táo giao thừa'],
 ['/mew-huyen-hoc/#nhanh','Xem tuổi gia đình','tuổi vợ chồng hợp tuổi sinh con'],
 ['/mew-huyen-hoc/#goi-y','Tìm tuổi & chọn năm','xây nhà cưới hỏi sinh con'],
 ['/mew-huyen-hoc/#xem','Khám phá bản thân','tử vi lá số chỉ tay khuôn mặt thần số học ngày sinh']
];
const skills=vi.length;
vi.push(
 ['/mew-ky-nang/','Mew Kỹ Năng','kỹ năng giao tiếp các mối quan hệ tâm lý tình cảm'],
 ['/mew-ky-nang/#hen-ho','Chọn người yêu & hẹn hò','nắm bắt tâm lý làm quen tán tỉnh thả thính tỏ tình trêu đùa người yêu'],
 ['/mew-ky-nang/#qua-tang','Ngày lễ & quà tặng','valentine 14 2 8 3 20 10 sinh nhật kỷ niệm quà tặng'],
 ['/mew-ky-nang/#ket-hon','Trước khi kết hôn','chọn bạn đời phù hợp tiến tới hôn nhân đám cưới'],
 ['/mew-ky-nang/#ban-be','Chọn bạn & giữ tình bạn','chọn bạn bè bạn thân tình bạn'],
 ['/mew-ky-nang/#doi-tac','Chọn đối tác','đối tác hợp tác làm ăn uy tín'],
 ['/mew-ky-nang/#vo-chong','Đồng hành cùng bạn đời','kỹ năng vợ chồng duy trì hôn nhân'],
 ['/mew-ky-nang/#ranh-gioi','Đặt giới hạn & rời đi','mối quan hệ tiêu cực độc hại ranh giới chia tay từ chối'],
 ['/mew-ky-nang/#vun-dap','Duy trì quan hệ tích cực','gắn kết chăm sóc mối quan hệ']
);
const en=[
 ['/en/','Explore Saigon','sightseeing places'],
 ['/en/events/','Events & festivals','today weekend calendar'],
 ['/en/getting-around/','Getting around','transport metro bus airport'],
 ['/en/guide/','Visitor guide','safety tips money scams'],
 ['/en/passport/','Saigon Passport','stamps medals'],
 ['/en/#luc-nay','Open now','nearby'],['/en/#an-uong','Where to eat','food restaurants'],
 ['/en/#loc-tre','Family outings','kids children'],['/en/#loc-mien-phi','Free sights','budget'],
 ['/en/#tuyen','Walking routes','walks'],['/en/#lich-trinh','Itineraries','day trips'],
 ['/en/guide/#khan-cap','Emergency numbers','help'],['/en/getting-around/#san-bay','Airport transfers','airport taxi'],
 ['/en/events/#hang-nam','Annual festivals','holidays']
];
const lessons=[["gemini-live","So sánh vé máy bay ngay trên điện thoại với Gemini Live"],["doc-bieu-do","Đọc biểu đồ cùng Claude và phát hiện số liệu dễ gây nhầm"],["thu-nghiem-ai","Đưa AI vào nhóm làm việc có tiết kiệm thời gian thật không?"],["tro-ly-ai","AI Agent có thể làm gì thay bạn?"],["copilot-excel","Phân tích bảng doanh thu với Copilot trong Excel"],["flow-video","Làm video nhiều cảnh từ một ý tưởng với Google Flow"],["anh-san-pham","Đổi nền ảnh sản phẩm với Nano Banana 3 mà vẫn giữ đúng mẫu"],["notebooklm","Ôn tập với Gemini Notebook và kiểm tra từng đáp án theo nguồn"],["thuong-hieu","Dùng Gemini trong Chrome để soát bài theo giọng thương hiệu"],["bien-ban","Từ ghi chú họp đến bảng phân công"],["bao-cao","Đối chiếu doanh thu hai ngày trong Excel"],["lich-trinh","Lên lịch đi bộ hai giờ ở Sài Gòn"],["tin-nhan","Trả lời khách hỏi giá mà chưa đủ thông tin"],["video-ngan","Viết kịch bản video 30 giây cho quán nhỏ"],["on-thi","Biến một trang tài liệu thành bài tự kiểm tra"],["thu","Soạn email nhắc tiến độ lịch sự"],["poster","Làm bản mô tả thiết kế poster bằng AI"],["phan-hoi","Tìm vấn đề lặp lại trong phản hồi khách hàng"],["goi-noi-dung","Viết bài cho cửa hàng địa phương"],["goi-bao-cao","Thiết kế mẫu báo cáo Excel"],["goi-video","Dựng video ngắn từ tư liệu có sẵn"],["x9-snap","Lưu lịch hẹn chỉ với một lần nhấn"],["x9-gemini","Hỏi Gemini về lịch vừa lưu"],["x9-voice","Nhớ chỗ đỗ xe bằng giọng nói"],["x9-recorder","Rút hai đầu việc từ cuộc họp"],["x9-table","Biến ghi chú thành bảng công việc"],["x9-map","Vẽ sơ đồ chuyến đi từ ghi chú"],["x9-live","Nhờ Gemini góp ý góc chụp"],["x9-erase","Xóa vật thừa khỏi ảnh cà phê"],["x9-glow","Cân sáng chân dung ngược sáng"]];
const sights=[["dinh-doc-lap", "Dinh Độc Lập", "Independence Palace (Dinh Độc Lập)"], ["chung-tich", "Bảo tàng Chứng tích Chiến tranh", "War Remnants Museum"], ["duc-ba", "Nhà thờ Đức Bà", "Notre-Dame Cathedral"], ["buu-dien", "Bưu điện Trung tâm", "Central Post Office"], ["ben-thanh", "Chợ Bến Thành", "Bến Thành Market"], ["nha-hat", "Nhà hát Thành phố và phố Nguyễn Huệ", "Opera House and Nguyễn Huệ Street"], ["my-thuat", "Bảo tàng Mỹ thuật", "Fine Arts Museum"], ["thao-cam-vien", "Thảo Cầm Viên và Bảo tàng Lịch sử", "Saigon Zoo and Museum of History"], ["ngoc-hoang", "Chùa Ngọc Hoàng", "Jade Emperor Pagoda (Chùa Ngọc Hoàng)"], ["tan-dinh", "Nhà thờ Tân Định", "Tân Định Church, the pink church"], ["bach-dang", "Bến Bạch Đằng và buýt sông", "Bạch Đằng Wharf and the water bus"], ["landmark-81", "Landmark 81", "Landmark 81"], ["thien-hau", "Chùa Bà Thiên Hậu", "Bà Thiên Hậu Pagoda"], ["binh-tay", "Chợ Bình Tây", "Bình Tây Market"], ["cu-chi", "Địa đạo Củ Chi", "Củ Chi Tunnels"], ["can-gio", "Rừng ngập mặn Cần Giờ", "Cần Giờ mangrove forest"], ["thu-dau-mot", "Chùa Bà Thiên Hậu Thủ Dầu Một", "Bà Thiên Hậu Pagoda, Thủ Dầu Một"], ["vung-tau", "Vũng Tàu", "Vũng Tàu beach town"], ["con-dao", "Côn Đảo", "Côn Đảo islands"]];
const ai=lessons.map(([id,title])=>[(id.startsWith('x9-')?vi[8]:vi[7])[0]+'#bai/'+id,title,id.startsWith('x9-')?'OPPO Find X9':'AI']);
sights.forEach(([id,title,name])=>{vi.push(['/#'+id,title,'Sài Gòn']);en.push(['/en/#'+id,name,'Saigon'])});
const vip=vi.length;
vi.push(['/hoi-vien-vip/','Hội viên VIP','sự kiện vip lịch riêng sáng tạo nội dung'],
 ['/di-lai/#suoi-tien','Suối Tiên · Ga Đại học Quốc gia','khu du lịch công viên văn hóa metro suối tiên'],
 ['/di-lai/#saigon-centre','Saigon Centre · Takashimaya','trung tâm thương mại ăn uống Bến Thành'],
 ['/di-lai/#dong-khoi','Vincom Center Đồng Khởi','ăn uống nhà hát thành phố'],
 ['/di-lai/#vincom-thao-dien','Vincom Mega Mall Thảo Điền','trung tâm thương mại An Phú'],
 ['/di-lai/#thao-dien-pearl','Thảo Điền Pearl','siêu thị Thảo Điền'],
 ['/di-lai/#estella','Estella Place','trẻ em An Phú ăn uống']);
vi.push(['/mew-ky-nang/#goc-cuoi','Góc cười','chuyện vui hài hước facebook threads'],
 ['/mew-huyen-hoc/#van-menh','Vận mệnh nhanh','tuổi mụ năm tháng'],
 ['/mew-huyen-hoc/#goi-y-ngay','Tử vi mỗi ngày','gợi ý hôm nay tăng cát hóa giải'],
 ['/mew-huyen-hoc/#chi-tay','Xem chỉ tay','mẫu bàn tay'],
 ['/mew-huyen-hoc/#tu-sach','Tủ sách huyền học','sách tử vi phong thủy']);
const lookup=new Map([...vi,...en,...ai].map(row=>[row[0],row]));
const norm=v=>String(v).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const tips=[
 ['tieu cuc|doc hai|ranh gioi|chia tay|cat dut|kiem soat|de doa|bao luc','/mew-ky-nang/#ranh-gioi','Tìm cách đặt giới hạn và chọn bước tiếp theo an toàn.'],
 ['qua tang|tang qua|valentine|qua sinh nhat|qua cho|ky niem ngay','/mew-ky-nang/#qua-tang','Chọn dịp, sở thích và ngân sách để tìm một món quà có ý nghĩa.'],
 ['truoc khi cuoi|ket hon|chon ban doi|tien den hon nhan|tien toi hon nhan','/mew-ky-nang/#ket-hon','Cùng trả lời các câu hỏi về tiền bạc, con cái và cuộc sống sau cưới.'],
 ['hen ho|to tinh|tan tinh|treu dua|tha thinh|nguoi yeu|tam ly|lam quen','/mew-ky-nang/#hen-ho','Chọn tình huống để thử một cách mở lời và xem nên phản hồi thế nào.'],
 ['ban be|tinh ban|chon ban|ban than','/mew-ky-nang/#ban-be','Xem cách chọn bạn, làm lành và giữ giới hạn.'],
 ['doi tac|hop tac lam an','/mew-ky-nang/#doi-tac','Xem cách kiểm tra cam kết và thử hợp tác ở quy mô nhỏ.'],
 ['ky nang vo chong|duy tri hon nhan','/mew-ky-nang/#vo-chong','Thử cách phân việc và giải quyết bất đồng.'],
 ['moi quan he|ky nang giao tiep|ky nang song','/mew-ky-nang/','Thực hành ứng xử với người yêu, bạn bè, đối tác và bạn đời.'],
 ['oppo|find x ?9|snap key|mind space|coloros','/mew-ai/oppo-find-x9/','Thử lưu lịch hẹn, ghi chú và chỉnh ảnh trong 9 bài trên điện thoại.'],
 ['lich am|am lich|van nien|gio tot|hoang dao|ngay tot','/mew-huyen-hoc/#lich','Tra ngày âm và khung giờ theo quan niệm dân gian, giờ Việt Nam.'],
 ['van khan|ngay ram|mung mot|tao mo|cung|phong tuc','/mew-huyen-hoc/#phong-tuc','Chọn dịp để xem cách chuẩn bị, thứ tự thực hiện và lời khấn tham khảo.'],
 ['xay nha|chon nam|tim tuoi|nam cuoi','/mew-huyen-hoc/#goi-y','Chọn chủ đề và khoảng năm để tra theo phong tục.'],
 ['xem tuoi|hop tuoi|tuoi vo chong','/mew-huyen-hoc/#nhanh','Tra tuổi theo quan niệm dân gian để tham khảo.'],
 ['tu vi|la so|than so hoc|chi tay|xem tuong|phong thuy','/mew-huyen-hoc/#xem','Các nội dung luận giải chỉ mang tính tham khảo và giải trí.'],
 ['tiet kiem (tien|hang thang)|quy du phong|muc tieu tiet kiem|^tiet kiem$','/mew-gia-dinh/#tietkiem','Nhập số tiền muốn dành, khoản đã có và thời hạn để tính mức góp mỗi tháng.'],
 ['ngan sach gia dinh|chi tieu|quan ly tien|lap ngan sach|tien bac','/mew-gia-dinh/#chi','Nhập thu nhập, các khoản chi và trả nợ. Bấm Thử số mẫu để tính số dư.'],
 ['dau tu|lai kep','/mew-gia-dinh/#dautu','So hai kịch bản góp tiền, kể cả khi lợi suất âm.'],
 ['kiem tien (voi |bang )?ai|bao gia','/mew-ai/#kiem-tien','Thử tính giá một dịch vụ từ số giờ, đơn giá và chi phí.'],
 ['kiem tien|kiem them|huong nghiep|cong viec|viec lam|tai chinh|xu huong nghe','/mew-gia-dinh/#tai-chinh','Chọn kỹ năng, thời gian và ngân sách để thử một hướng nghề trong 30 ngày.'],
 ['excel|bao cao doanh thu|doi soat','/mew-ai/#bai/bao-cao','Thử đối chiếu doanh thu hai ngày và tìm chênh lệch trên dữ liệu mẫu.'],
 ['prompt|cau lenh','/mew-ai/#kho-prompt','Chọn một công việc để lấy câu lệnh mẫu rồi tự chỉnh.'],
 ['hoc ai|mew ai|tri tue nhan tao|ung dung ai','/mew-ai/#ung-dung','Chọn lĩnh vực và thời gian rảnh để bắt đầu bài thực hành.'],
 ['xay kenh|lam kenh|dang bai','/bi-quyet/','So sánh các nền tảng rồi thử lịch đăng trong một tuần.'],
 ['bieng an|khong chiu an|thuc don|nau gi|bua com|dinh duong','/mew-gia-dinh/#bua-com','Xem thực đơn gợi ý và danh sách đi chợ. Đây là gợi ý bữa cơm chung cho gia đình.'],
 ['day con|nuoi con|day tre|day thi','/mew-gia-dinh/#cung-con','Chọn nhóm tuổi để xem tình huống và lời gợi ý.'],
 ['vo chong|hon nhan|hanh phuc gia dinh|cai nhau','/mew-gia-dinh/#gan-nhau','Chọn chuyện đang bận lòng để thử một câu mở đầu.'],
 ['the duc|tap luyen|van dong','/mew-gia-dinh/#van-dong','Chọn nhóm tuổi để xem buổi tập gợi ý.']
].map(([s,u,h])=>[new RegExp('(?:^| )('+s+')(?: |$)'),u,h]);
function suggest(q){
 const key=norm(q),hit=tips.find(([test])=>test.test(key));
 if(!hit)return null;
 const [,url,hint]=hit;
 return {url,title:lookup.get(url)[1],hint};
}
function answer(q){
 const r=suggest(q);
 return r?{y:'chuyen-trang',chu:r.hint,the:[],them:[r.title+' →',r.url.slice(1)],goi:['Lịch âm hôm nay','Học Excel','Chi tiêu gia đình','Đi chơi với bé']}:null;
}
const lang=document.documentElement.lang==='en'||!!document.querySelector('.nt-mat [data-l=vi][hidden]'),t=(a,b)=>lang?b:a;
const path=location.pathname.replace(/index\.html$/,'');
const lite=document.currentScript?.hasAttribute('data-mw-lite');
const current=lite||lookup.get(path);
if(!current||document.getElementById('mw-sheet'))return;
const home=path==='/',catalog=lang?en:[...vi,...ai];
function results(q){
 const key=norm(q),words=[...new Set(key.split(' ').filter(w=>w.length>1))],pick=!lang&&suggest(q);
 if(!key)return [];
 return catalog.map(([u,label,desc])=>{
   const title=' '+norm(label)+' ',tags=' '+norm(desc)+' ';
   const points=words.reduce((a,w)=>a+(title.includes(' '+w+' ')?5:tags.includes(' '+w+' ')?2:0),0);
   return [u,label,(pick&&pick.url===u?200:0)+(title.includes(key)?45:tags.includes(key)?24:0)+points];
 }).filter(r=>r[2]>0).sort((a,b)=>b[2]-a[2]).slice(0,9);
}
const key='mew:star:v1';
const read=(k,def)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}};
function list(){
 let data=read(key,[]);
 return Array.isArray(data)?[...new Set(data.filter(u=>lookup.has(u)))]:[];
}
function allSaved(){
 const rows=list(),a=read('mew-ai:saved',[]),x=read('mew-ai:find-x9:v1',{});
 return [...new Set([...rows,...ai.filter(([url])=>{
   const id=url.split('#bai/')[1];
   return id.startsWith('x9-')?x[id]?.saved===true:Array.isArray(a)&&a.includes(id);
 }).map(r=>r[0]).reverse()])];
}
const $=s=>document.querySelector(s);
const el=(tag,cl='',txt='')=>{const a=document.createElement(tag);if(cl)a.className=cl;if(txt)a.textContent=txt;return a};
const urlOf=u=>new URL(lookup.has(u)?u:path,location.origin).href;
const icon=name=>{
 const d={top:'M5 4h14M6 13l6-6 6 6M12 7v14',end:'M5 20h14M6 11l6 6 6-6M12 17V3',external:'M6 18 18 6M7 6h11v11',social:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.9',vip:'M3 7l4 4 5-8 5 8 4-4-2 10H5zM6 21h12',switch:'M3 7h18m-5-5 5 5-5 5M21 17H3l5-5m-5 5 5 5',list:'M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1',phone:'M6 3h12v18H6zM11 18h2',date:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18',trend:'M3 18l7-7 4 4 7-9M15 6h6v6',edit:'M4 16 17 3l4 4-13 13H4zM14 6l4 4',report:'M4 4v16h16M8 16v-4M12 16V8M16 16V5',route:'M4 20 10 4l4 16 6-16',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',talk:'M3 4h14v10H8l-5 4zM19 9h2v12l-5-4h-5',search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',save:'M6 20V5q0-2 2-2h8q2 0 2 2v15l-6-4z',share:'M12 14V3m-4 4 4-4 4 4M5 11v8q0 2 2 2h10q2 0 2-2v-8',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',close:'M6 6l12 12M18 6 6 18',arrow:'M5 12h14m-6-6 6 6-6 6',heart:'M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6z',moon:'M21 13A9 9 0 0 1 11 3a7 7 0 0 0 10 10Z',spark:'M9 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zm10 11v7m-3-3h6M18 2v4m-2-2h4',wallet:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12q0 2 2 2h15V8M20 12h-5v4h5'}[name];
 return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
};
function button(label,fn,ico,cls=''){
 const b=el('button',cls);b.type='button';if(ico)b.innerHTML=icon(ico);b.append(label);b.addEventListener('click',fn);return b;
}
const sheet=el('dialog','mw');sheet.id='mw-sheet';sheet.setAttribute('aria-labelledby','mw-title');
const bar=el('div','mw-head'),heading=el('h2');heading.id='mw-title';
const content=el('div','mw-content'),status=el('p','mw-status');status.setAttribute('role','status');
const close=button('',()=>sheet.close(),'close');close.setAttribute('aria-label',t('Đóng','Close'));bar.append(heading,close);
sheet.append(bar,content,status);document.body.append(sheet);
sheet.addEventListener('click',e=>{if(e.target===sheet&&e.clientX!==0){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}});
function open(title,...nodes){
 heading.textContent=title;content.replaceChildren(...nodes);status.textContent='';
 if(!sheet.open)sheet.showModal();
 else close.focus({preventScroll:true});
 sheet.scrollTop=0;
}
function link(u,label,cls='mw-row'){
 const a=el('a',cls);a.href=u;a.append(el('span','',label));a.insertAdjacentHTML('beforeend',icon('arrow'));
 a.onclick=()=>{
  if(!lite&&!u.startsWith('/en/')&&!u.startsWith('/mew-'))try{sessionStorage.setItem('xem-vi','1')}catch{}
  if(sheet.open)sheet.close();if($('#menu')?.open)$('#menu').close();
  if(location.pathname===a.pathname&&location.hash===a.hash&&a.hash)document.getElementById(a.hash.slice(1))?.scrollIntoView();
 };return a;
}
const notify=(type)=>{
 const frame=$('iframe[src*="luot-xem.html"]');
 if(frame)frame.contentWindow?.postMessage({mew:type},location.origin);
 else if(typeof window.gtag==='function')window.gtag('event','select_content',{content_type:'mew',content_id:type});
};
const pill=el('span','mw-count');
function sync(){
 const saved=list(),count=allSaved().length;pill.hidden=!count;pill.textContent=count;
 document.querySelectorAll('.mw button[data-star]').forEach(b=>{
   const on=saved.includes(b.dataset.star);
   b.setAttribute('aria-pressed',on);b.lastChild.nodeValue=on?t('Đã lưu','Saved'):t('Lưu','Save');
   b.setAttribute('aria-label',(on?t('Bỏ lưu ','Unsave '):t('Lưu ','Save '))+lookup.get(b.dataset.star)[1]);
 });
}
function star(u){
 const b=button(t('Lưu','Save'),()=>{
  const values=list(),remove=values.includes(u);
  try{localStorage.setItem(key,JSON.stringify(remove?values.filter(x=>x!==u):[u,...values]))}
  catch{open(t('Không lưu được','Unable to save'),t('Trình duyệt đang chặn lưu trữ. Bạn có thể sao chép liên kết.','Storage is unavailable. Copy the link instead.'),button(t('Chia sẻ','Share'),()=>share(u),'share'));return}
  sync();if(!remove)notify('save');if(sheet.open&&content.querySelector('.mw-saved'))savedView();
 },'save');b.dataset.star=u;return b;
}
function savedView(){
 const group=el('div','mw-saved'),rows=allSaved();
 for(const u of rows){
   const row=el('div','mw-line'),a=link(u,lookup.get(u)[1]);row.append(a);
   if(u.includes('#bai/'))a.firstChild.append(el('small','',u.includes('oppo-')?'OPPO Find X9':'Mew AI'));
   else row.append(star(u));group.append(row);
 }
 if(!rows.length)group.append(el('p','mw-empty',t('Chưa có mục nào. Bấm Lưu ở trang, địa điểm hoặc chủ đề yêu thích.','Use Save on a page, place or topic you like.')));
 open(t('Đã lưu trên máy này','Saved on this device'),group,el('p','mw-tip',t('Chỉ lưu trong trình duyệt này. Xóa dữ liệu trang sẽ mất danh sách. Bài AI và OPPO có thể bỏ lưu khi mở bài.','Stored only in this browser. Clearing site data removes this list. Manage AI and OPPO lessons on their pages.')));
 sync();
}
function share(u=path){
 if(!lookup.has(u))u=path;
 const title=lookup.get(u)[1],url=urlOf(u),buttons=el('div','mw-options');
 const addr=el('input');addr.type='text';addr.readOnly=true;addr.value=url;addr.setAttribute('aria-label',t('Liên kết công khai','Public link'));addr.onclick=()=>addr.select();
 async function copy(){
  try{await navigator.clipboard.writeText(url)}
  catch{
    addr.focus();addr.select();
    try{if(!document.execCommand('copy'))throw Error()}catch{status.textContent=t('Nhấn giữ liên kết để sao chép.','Select the link to copy it.');return false}
  }
  notify('copy');status.textContent=t('Đã chép liên kết.','Link copied.');return true;
 }
 const external=(name,href,action)=>{
   const a=el('a','',name+' ↗');a.href=href;a.rel='noopener noreferrer';a.target='_blank';a.onclick=()=>notify(action);return a;
 };
 const zalo=button('Zalo',async()=>{
  if(navigator.share){
   try{await navigator.share({url,title});notify('share-device');return}catch(err){if(err.name==='AbortError')return}
  }
  const ok=await copy();if(!sheet.open||!addr.isConnected)return;
  status.textContent=ok?t('Đã chép. Mở Zalo rồi dán vào cuộc trò chuyện.','Copied. Paste the link into a Zalo chat.'):t('Chép đường dẫn ở trên rồi dán vào Zalo.','Copy the link above and paste into Zalo.');
  status.append(external(t('Mở Zalo Web','Open Zalo Web'),'https://chat.zalo.me/','zalo-web'));
 });
 buttons.append(zalo,external('Facebook','https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url),'facebook'),button(t('Sao chép','Copy link'),copy));
 open(t('Chia sẻ','Share'),el('strong','',title),addr,buttons,el('p','mw-tip',t('Chỉ chia sẻ đường dẫn công khai. Trên điện thoại, chọn Zalo hoặc ứng dụng khác trong bảng chia sẻ của máy.','Only the public URL is shared. Choose Zalo or another app in the share sheet on your phone.')));
}
function browse(search=false){
 const field=el('input');field.type='search';field.autocomplete='off';field.maxLength=120;field.placeholder=t('Thử “lịch âm”, “Excel”, “chi tiêu”…','Try “metro”, “food”, “kids”…');field.setAttribute('aria-label',t('Tìm nội dung','Search the guide'));
 const group=el('div','mw-list');group.setAttribute('aria-live','polite');
 const show=()=>{
  group.replaceChildren();
  const q=field.value.trim(),pick=!lang&&suggest(q);
  if(q){
   if(pick)group.append(el('p','mw-answer',pick.hint));
   const r=results(q);if(!r.length)group.append(el('p','mw-tip',t('Chưa thấy chủ đề phù hợp. Thử từ khóa ngắn hơn hoặc chọn một trang bên dưới.','No results. Try a shorter phrase or choose a page below.')));
   else {for(const [u,label] of r)group.append(link(u,label));return}
  }
  const groups=lang?[['Saigon guide',[0,1,2,3,4]],['Plan your day',[5,6,7,8,9,10,11,12,13]]]:
   [['Khám phá Sài Gòn',[0,1,2,3,4]],['Học & làm việc',[7,8,5,6]],['Đời sống & tình cảm',[skills,9,10]]];
  for(const [title,ids] of groups){
    group.append(el('strong','mw-tag',title));
    for(const i of ids)group.append(link(catalog[i][0],catalog[i][1]));
  }
  if(!lang)group.append(link('/mew-gia-dinh/#tai-chinh','Tài chính & hướng nghiệp'),link('/mew-huyen-hoc/#lich','Lịch âm hôm nay'));
  else group.append(el('strong','mw-tag','In Vietnamese'),...[7,9,10,skills].map(i=>link(vi[i][0],vi[i][1])));
 };
 field.oninput=show;field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();group.querySelector('a')?.click()}};
 show();open(t('Khám phá cùng Mèo','Explore with Mèo'),field,group);if(search)field.focus();
}
function actions(u){
 const box=el('div','mw mw-actions');box.append(star(u),button(t('Chia sẻ','Share'),()=>share(u),'share'));return box;
}
// Lối tắt luôn hiện. Đường dẫn chỉ trỏ đến nội dung công khai.
const switchText=t('Chuyển trang','Switch pages'),quickText=t('Mục lục','Contents');
const pages=[
 ['/','Trang chủ','grid'],['/hoi-vien-vip/','Hội viên VIP','vip'],['/mew-ky-nang/','Mew Kỹ Năng','talk'],
 ['/mew-gia-dinh/','Mew Gia Đình','heart'],['/mew-huyen-hoc/','Mew Huyền Học','moon'],
 ['/mew-ai/','Mew AI','spark'],['/mew-ai/oppo-find-x9/','OPPO Find X9','phone'],
 ['/su-kien/','Sự kiện','date'],['/xu-huong/','Xu hướng','trend'],
 ['/bi-quyet/','Bí quyết xây kênh','edit'],['/di-lai/','Đi lại','route'],
 ['/cam-nang/','Cẩm nang','book'],['/ho-chieu/','Hộ chiếu','save']
];
const englishPages=en.slice(0,5).map(([u,label],i)=>[u,label,['grid','date','route','book','save'][i]]);
const topics=[
 ['/mew-ky-nang/','Mew Kỹ Năng','hen-ho|Hẹn hò;goc-cuoi|Góc cười;qua-tang|Chọn quà;ket-hon|Trước khi cưới;ban-be|Bạn bè;doi-tac|Đối tác;vo-chong|Vợ chồng;vun-dap|Giữ kết nối;ranh-gioi|Đặt giới hạn'],
 ['/mew-gia-dinh/','Mew Gia Đình','gan-nhau|Chuyện vợ chồng;cung-con|Nuôi dạy con;bua-com|Thực đơn 7 ngày;van-dong|Tập luyện;bay-ngay|Thử thách gia đình'],
 ['/mew-gia-dinh/','Tài chính & công việc','tai-chinh|Xu hướng nghề;thu|So việc kiếm thêm;chi|Chi tiêu;tietkiem|Tiết kiệm;dautu|Đầu tư'],
 ['/mew-huyen-hoc/','Mew Huyền Học','lich|Lịch âm & giờ tốt;van-menh|Vận mệnh nhanh;goi-y-ngay|Tử vi mỗi ngày;chi-tay|Xem chỉ tay;phong-tuc|Phong tục, văn khấn;nhanh|Xem tuổi;goi-y|Chọn năm;xem|Lá số & thần số học;tu-sach|Tủ sách'],
 ['/mew-ai/','Mew AI','trang-chu|Bài nổi bật;xu-huong|Xu hướng AI;hoc-nhanh|Học nhanh;ung-dung|Thực hành;kiem-tien|Kiếm tiền với AI;kho-prompt|Kho prompt;bai/bao-cao|Excel'],
 ['/mew-ai/oppo-find-x9/','OPPO Find X9','listTitle|9 bài thực hành;setup|Cài đặt;bai/x9-snap|Mind Space;bai/x9-recorder|Ghi âm AI;bai/x9-erase|Xóa vật thể;bai/x9-glow|Ảnh chân dung'],
 ['/','Khám phá Sài Gòn','luc-nay|Giờ này đi đâu?;tuyen|Đi bộ;an-uong|Ăn uống;buoi-toi|Buổi tối;noi-bat|Nổi bật;dia-diem|Địa điểm;lich-trinh|Lịch trình;di-lai|Cách đi lại;loc-tre|Đi cùng trẻ;loc-mien-phi|Miễn phí'],
 ['/su-kien/','Sự kiện','lich|Lịch sự kiện;sap-toi|Sắp diễn ra;hang-nam|Lễ hội hằng năm'],
 ['/di-lai/','Đi lại','tuyen|Tuyến đi bộ;toi-noi|Đường đến điểm tham quan;metro|Metro;suoi-tien|Suối Tiên;saigon-centre|Saigon Centre;dong-khoi|Vincom Đồng Khởi;thao-dien-pearl|Thảo Điền Pearl;vincom-thao-dien|Vincom Thảo Điền;estella|Estella Place;san-bay|Sân bay;xe-buyt|Xe buýt;buyt-song|Buýt sông;xe-dap|Xe đạp;tra-tien|Vé & thanh toán'],
 ['/cam-nang/','Cẩm nang','tien|Tiền bạc;tranh-mat-tien|Tránh chặt chém;theo-troi|Theo thời tiết;khan-cap|Số khẩn cấp;ngay-nghi|Ngày nghỉ;san-bay|Sân bay;qua-duong|Qua đường;cu-xu|Ứng xử;an-uong|Ăn uống;gio-dep|Giờ tham quan;can-gap|Khi cần gấp'],
 ['/ho-chieu/','Hộ chiếu','ban-do|Bản đồ;nhat-ky|Nhật ký;dong-dau|Đóng dấu;huy-chuong|Huy chương;giu|Sao lưu'],
 ['/xu-huong/','Xu hướng','chu-de|Chủ đề;tin|Tin nổi bật;trend|Mạng xã hội;bai-hat|Âm nhạc;nghe-si|Nghệ sĩ;fan|Ca sĩ được yêu thích;nguoi|Nhân vật;show|Truyền hình;phim|Phim;mon|Quán ăn;su-kien|Sự kiện'],
 ['/bi-quyet/','Bí quyết xây kênh','chung|Nguyên tắc;so-sanh|So sánh kênh;nen-tang|Từng nền tảng;mot-tuan|Lịch đăng bài']
];
const englishTopics=[
 ['/en/','Explore Saigon','luc-nay|Open now;tuyen|Walking routes;an-uong|Food;buoi-toi|Nightlife;noi-bat|Highlights;dia-diem|Sights;lich-trinh|Itineraries;di-lai|Getting around'],
 ['/en/events/','Events','lich|Calendar;sap-toi|Coming up;hang-nam|Festivals'],
 ['/en/getting-around/','Transport','tuyen|Walking routes;toi-noi|Directions;metro|Metro;suoi-tien|Suối Tiên;saigon-centre|Saigon Centre;dong-khoi|Vincom Đồng Khởi;thao-dien-pearl|Thảo Điền Pearl;vincom-thao-dien|Vincom Thảo Điền;estella|Estella Place;san-bay|Airport;xe-buyt|Bus;buyt-song|Water bus;xe-dap|Bikes;tra-tien|Tickets'],
 ['/en/guide/','Visitor guide','tien|Money;tranh-mat-tien|Avoid scams;khan-cap|Emergency numbers;cau-noi|Phrases;theo-troi|Weather;ngay-nghi|Holidays;san-bay|Airport;qua-duong|Crossing streets;cu-xu|Etiquette;an-uong|Food;gio-dep|Visiting hours;can-gap|Get help'],
 ['/en/passport/','Passport','ban-do|Map;nhat-ky|Journal;dong-dau|Stamps;huy-chuong|Medals;giu|Backup']
];
function jump(u,label,cls='mw-target'){
 const a=link(u,label,cls);
 if(u===path||u===path+location.hash)a.setAttribute('aria-current',u===path?'page':'location');
 a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   const [page,fragment]=u.split('#');
   const reader=$('dialog[open]:not(#mw-sheet)');
   if(reader)reader.close();
   if(lite||page!==path)return;
   // Giữ nguyên dữ liệu đã nhập khi đi tới mục khác trên cùng một trang.
   e.preventDefault();
   if(!fragment){
     history.replaceState(history.state,'',location.pathname+location.search);
     window.scrollTo({top:0,behavior:'instant'});return;
   }
   const move=()=>{
     if(location.hash!=='#'+fragment)location.hash=fragment;
     else if(fragment.startsWith('bai/')||fragment.startsWith('loc-')||['chi','thu','tietkiem','dautu','tai-chinh'].includes(fragment))window.dispatchEvent(new HashChangeEvent('hashchange'));
     const node=document.getElementById(fragment);
     if(fragment==='chi-tay'&&node?.getAttribute('aria-pressed')!=='true')node?.click();
     if(node){
       if(node.tagName==='DETAILS')node.open=true;
       node.scrollIntoView({block:'start'});
       if(!node.matches('a,input,button,select,textarea,details'))node.tabIndex=-1;
       node.focus({preventScroll:true});
     }
   };
   if(reader)setTimeout(move,30);else move();
 });
 return a;
}
function movePages(){
 const grid=el('div','mw-picker');
 function add(list){
   for(const [u,label,ico] of list){
     const a=jump(u,label,'mw-page');
     a.insertAdjacentHTML('afterbegin',icon(ico));grid.append(a);
   }
 }
 if(lang){
  add(englishPages);
  grid.append(el('strong','mw-tag','In Vietnamese'));add(pages.filter(([u])=>!['/','/su-kien/','/cam-nang/','/ho-chieu/','/di-lai/'].includes(u)));
 }else{
  add(pages);grid.append(jump('/mew-gia-dinh/#tai-chinh','Tài chính & nghề nghiệp','mw-target'),jump('/en/','English guide','mw-target'));
  // Trang báo cáo của chủ trang, tự hỏi mật khẩu. Chỉ có tiếng Việt, không đưa vào ô tìm kiếm.
  const report=jump('/bao-cao/','Báo cáo phân tích web','mw-page');
  report.insertAdjacentHTML('afterbegin',icon('report'));report.querySelector('span').append(el('small','','Cần mật khẩu'));grid.append(report);
 }
 open(switchText,grid,button(quickText,quickMenu,'list','mw-alternate'));
}
// Giữ đủ năm lối tắt kể cả khi đang đọc một bài dài.
function quickMenu(){
 const field=el('input');field.type='search';field.autocomplete='off';field.maxLength=90;
 field.placeholder=t('Tìm mục trên các trang…','Find a topic on any page…');
 field.setAttribute('aria-label',field.placeholder);
 const holder=el('div','mw-groups');
 const all=lang?[...englishTopics,...topics.filter(g=>!['/','/di-lai/','/su-kien/','/cam-nang/','/ho-chieu/'].includes(g[0]))]:topics;
 const local=lite?[]:all.filter(g=>g[0]===path);
 const ordered=[...local,...all.filter(g=>g[0]!==path)];
 // Chỉ đọc tên các mục, không đưa thông tin riêng, lịch hoặc biểu mẫu vào danh sách.
 function localButtons(){
   const box=el('div','mw-jumps');
   const add=(label,fn)=>box.append(button(label,()=>{sheet.close();fn()},'arrow','mw-local'));
   if(!lite&&path==='/hoi-vien-vip/'){
     if($('#room')?.hidden)add('Mở trang hội viên',()=>$('#password')?.focus());
     else for(const tab of document.querySelectorAll('#tabs button'))add(tab.textContent,()=>tab.click());
     box.append(jump('/hoi-vien-vip/meta-ai.html','Hướng dẫn Meta AI'));
   }
   if(lite){
     const nodes=document.querySelectorAll('main h1,main h2,main summary,main .khan');
     for(const node of new Set(nodes)){
       if(node.closest('[hidden]')||!node.getClientRects().length)continue;
       const title=node.matches('.khan')?t('Số khẩn cấp','Emergency numbers'):node.textContent.trim();
       if(title)add(title,()=>{
         if(node.matches('summary'))node.parentElement.open=true;
         node.scrollIntoView({block:'start'});node.tabIndex=-1;node.focus({preventScroll:true});
       });
     }
     if(!box.children.length)box.append(jump(t('/','/en/'),t('Về trang chủ','Home')));
   }
   return box;
 }
 function refresh(){
   const key=norm(field.value),terms=key.split(' ');holder.replaceChildren();
   const found=[];
   if(!key&&!local.length){
     const extra=localButtons();
     if(extra.children.length){holder.append(extra);found.push(...extra.children)}
   }
   const seen=new Set();
   for(const [base,title,raw] of key?ordered:local){
     const g=el('div','mw-jumps');
     for(const item of raw.split(';')){
       const [id,label]=item.split('|'),u=id?base+'#'+id:base;
       if(seen.has(u))continue;
       const old=lookup.get(u),text=norm(title+' '+label+' '+(old?old.slice(1).join(' '):''));
       if(key&&!terms.every(w=>text.includes(w)))continue;
       const anchor=jump(u,label);g.append(anchor);found.push(anchor);seen.add(u);
     }
     if(g.children.length){
       if(key||local.length>1)holder.append(el('strong','mw-tag',title));
       holder.append(g);
     }
   }
   if(!found.length)holder.append(el('p','mw-empty',t('Chưa tìm thấy. Thử từ khóa ngắn hơn.','Try a shorter search.')));
   field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&found.length){e.preventDefault();found[0].click()}};
   sheet.scrollTop=0;
 }
 field.oninput=refresh;refresh();
 const options=el('div','mw-tools');
 const travel=$('nav.tc .mn-mo');
 if(travel)options.append(button(t('Menu du lịch','Travel menu'),()=>{
   sheet.close();travel.click();
 },'route'));
 options.append(button(switchText,movePages,'switch'));
 open(quickText,field,holder,options);
}
function channels(){
 const group=el('div','mw-socials');
 // Liên kết chuẩn theo nguon/kenh.js. Dùng mã kênh YouTube để tránh phụ thuộc tên người dùng.
 const profiles=[
  ['TikTok','@mew08398','https://www.tiktok.com/@mew08398'],
  ['Facebook','mew8398','https://www.facebook.com/mew8398'],
  ['YouTube','Mèo Siêu Quậy · @mew08398','https://www.youtube.com/channel/UCcKOB5UGSo5JV6tHoF_QE7w'],
  ['Instagram','@mew08398','https://www.instagram.com/mew08398/'],
  ['Threads','@mew08398','https://www.threads.com/@mew08398']
 ];
 for(const [name,account,url] of profiles){
   const row=el('a','mw-row');row.href=url;row.rel='noopener noreferrer me';row.target='_blank';
   const title=el('span','',name);
   title.append(el('small','',account));row.append(title);row.insertAdjacentHTML('beforeend',icon('external'));
   group.append(row);
 }
 open(t('Mạng xã hội của Mèo','Follow Mèo'),group);
}
function shortcutsBar(reader=null){
 const dock=el('div','mw '+(reader?'mw-reader':'mw-dock'));
 dock.setAttribute('role','navigation');dock.setAttribute('aria-label',t('Truy cập nhanh','Quick navigation'));
 function scroll(end){
   const area=reader||document.scrollingElement;
   const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
   (reader||window).scrollTo({top:end?area.scrollHeight:0,behavior});
 }
 const choices=[
  [t('Đầu','Top'),()=>scroll(false),'top',reader?t('Lên đầu bài','Top of article'):t('Lên đầu trang','Top of page')],
  [t('Đổi trang','Pages'),movePages,'switch',switchText],
  [t('Mục lục','Topics'),quickMenu,'list',quickText],
  [t('Kênh Mew','Social'),channels,'social',t('Mạng xã hội của Mèo','Social profiles')],
  [t('Cuối','End'),()=>scroll(true),'end',reader?t('Xuống cuối bài','End of article'):t('Xuống cuối trang','End of page')]
 ];
 for(const [label,fn,ico,desc] of choices){
   const b=button(label,fn,ico,'mw-'+ico);
   b.title=desc;b.setAttribute('aria-label',label+' · '+desc);
   if(ico!=='top'&&ico!=='end'){
     b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls','mw-sheet');
   }
   dock.append(b);
 }
 return dock;
}
function navigation(){
 const body=document.body,travel=$('nav.tc');
 body.append(shortcutsBar());body.classList.add('mw-ready');
 if(travel)body.classList.add('mw-guide');
 for(const reader of document.querySelectorAll('dialog#xem,dialog#panel,dialog[aria-labelledby="lessonTitle"]')){
   reader.classList.add('mw-article');reader.append(shortcutsBar(reader));
 }
 // Gom chân trang du lịch sau khi dựng để dùng chung cả bản tiếng Anh.
 const top=$('footer .ch-tren'),bottom=$('footer .ch-duoi');
 if(top&&bottom){
   const fold=(label,nodes,cls)=>{
     const d=el('details',cls);d.append(el('summary','',label),...nodes);return d;
   };
   const credits=bottom.querySelector('p.bq'),privacy=[...bottom.querySelectorAll('details')].find(d=>/riêng tư|privacy/i.test(d.querySelector('summary')?.textContent));
   const legal=fold(t('Quyền riêng tư & bản quyền','Privacy & copyright'),[],'mw-policy');
   if(privacy){privacy.querySelector('summary').remove();legal.append(...privacy.childNodes);privacy.remove()}
   if(credits)legal.append(credits);
   const links=fold(t('Liên kết nhanh','Site links'),[top],'mw-map');
   const source=bottom.querySelector('details');
   if(source){
     source.querySelector('summary')?.remove();
     source.replaceWith(...source.childNodes);
   }
   const title=source?t('Nguồn & cập nhật','Sources & updates'):t('Cập nhật','Updates');
   const extra=bottom.textContent.trim()?fold(title,[bottom],'mw-origin'):null;
   const compact=el('div','mw-foot');
   $('footer .in').append(compact);
   compact.append(links);if(extra)compact.append(extra);compact.append(legal);
 }
}
function mount(){
 if(path==='/mew-huyen-hoc/'){
   const cal=$('#lich .calendar');
   if(cal)cal.append(actions(path+'#lich'));
 }
 const host=el('div','mw mw-bar'+(home?' mw-home':'')+(path===vi[10][0]?' mw-dark':''));
 const line=el('div','mw-line');
 const saved=button(t('Thư viện','Library'),savedView,'save');saved.append(pill);
 const search=button(t('Tìm kiếm','Search'),()=>browse(true),'search','mw-search');
 line.append(search,saved,star(path),button(t('Chia sẻ','Share'),()=>share(),'share'));
 host.append(line);
 if(home){
  const cards=el('div','mw-cards');
  for(const [id,ico,subtitle] of [[7,'spark','Học & ứng dụng'],[9,'heart','Chăm sóc tổ ấm'],[10,'moon','Lịch âm & phong tục'],[33,'wallet','Nghề & tiền bạc'],[skills,'talk','Tình yêu & quan hệ'],[vip,'vip','Sự kiện & sáng tạo']]){
    const u=vi[id][0],a=link(u,id===33?'Tài chính':vi[id][1],'mw-card');a.lastChild.remove();a.insertAdjacentHTML('afterbegin',icon(ico));a.lastChild.append(el('small','',subtitle));cards.append(a);
  }
  host.append(cards);
 }
 if(path==='/su-kien/'||path==='/en/events/'){
  const area=el('div','mw-event-vip'),a=link(vi[vip][0],t('Hội viên VIP · Thêm sự kiện riêng','VIP members · Vietnamese'),'mw-card');
  a.insertAdjacentHTML('afterbegin',icon('vip'));area.append(a);host.append(area);
 }
 const nav=$('nav.tc')||$('header');
 if(nav)nav.after(host);else document.body.prepend(host);
 navigation();
 if(path===vi[8][0]&&location.hash==='#setup'&&$('#setup'))$('#setup').open=true;
 if($('#xem[open] .ruot .more')&&lookup.has(path+location.hash)){
  const more=$('#xem .ruot .more');more.querySelector('.go button.nut.sang')?.remove();place(more,location.hash.slice(1));
 }
 if(home){$('.mew-center')?.remove();document.querySelectorAll('header .ai-tren,header .sao-tren').forEach(node=>node.remove())}
 const menu=$('#menu .mn-ruot');
 if(menu){
  const extras=el('div','mw mw-extra');
  const entries=lang?[[en[0][0],'Explore Saigon'],[en[4][0],'Passport']]:[[vi[vip][0],'Hội viên VIP'],[vi[skills][0],'Mew Kỹ Năng'],[vi[9][0],'Mew Gia Đình'],[vi[10][0],'Mew Huyền Học'],[vi[33][0],'Tài chính']];
  for(const [u,label] of entries)extras.append(link(u,label,'mw-short'));
  extras.append(button(t('Đã lưu','Saved'),()=>{$('#menu').close();savedView()},'save'));menu.prepend(extras);
 }
 for(const [u] of catalog){
  if(!u.startsWith(path+'#')||u.includes('#bai/'))continue;
  const section=document.getElementById(u.split('#')[1]);
  if(section?.matches('section')&&!section.hidden){
    const h=section.querySelector('h2');
    if(h?.parentElement.matches('.sectionHead'))h.parentElement.after(actions(u));
    else if(h&&!h.closest('button,a,summary')&&!section.matches('#lich.sky')&&!h.parentElement.matches('.line,.title,.head,.headRow,.heading,.sectionHead'))h.after(actions(u));
  }
 }
 if(path===vi[10][0]){
  document.querySelectorAll('#riteTabs,#families,#findModes').forEach(g=>g.addEventListener('click',e=>{if(e.target.closest('button'))notify(g.id==='riteTabs'?'customs':'calendar-tool')}));
  $('#browse')?.addEventListener('click',()=>notify('calendar-month'));
  $('#goi-y')?.append(linkGroup([['/mew-gia-dinh/#gan-nhau','Chuyện vợ chồng'],['/mew-gia-dinh/#chi','Ngân sách gia đình']]));
 }
 function linkGroup(entries){const g=el('div','mw mw-links');for(const [u,l] of entries)g.append(link(u,l,'mw-short'));return g}
 if(path===vi[6][0])$('#mot-tuan')?.querySelector('.in')?.append(linkGroup([['/mew-ai/#bai/video-ngan','Viết kịch bản bằng AI'],['/mew-ai/#bai/goi-noi-dung','Làm nội dung cho cửa hàng']]));
 if(path===vi[9][0])$('#gan-nhau')?.append(linkGroup([['/mew-ky-nang/#ket-hon','Trước khi cưới'],['/mew-ky-nang/#vo-chong','Kỹ năng vợ chồng'],['/mew-ky-nang/#qua-tang','Chọn quà cho nhau']]));
 const mo=$('#moneyNav');
 if(mo){
   const shortcuts=el('div','mw mw-links');
   for(const [u,l] of [['/mew-ai/#bai/bao-cao','Thử đối soát Excel'],['/mew-ai/#bai/goi-bao-cao','Làm báo cáo cho cửa hàng'],['/mew-ai/#kiem-tien','Tính giá dịch vụ'],['/bi-quyet/#mot-tuan','Lập lịch đăng bài']])shortcuts.append(link(u,l,'mw-short'));
   $('#nghe .primary').before(shortcuts);
   document.addEventListener('click',e=>{
    const b=e.target.closest('#moneyNav button,#moneyBox button[data-go]');
    if(!b||!e.isTrusted)return;
    const id=b.dataset.panel||b.dataset.go;
    notify('finance-'+id);
    history.replaceState(history.state,'','#'+(id==='nghe'?'tai-chinh':id));
   });
   const route=()=>{
     const id=location.hash.slice(1);
     const match=[...mo.querySelectorAll('button')].find(b=>b.dataset.panel===id);
     if(match){match.click();requestAnimationFrame(()=>mo.scrollIntoView({block:'start'}))}
     else if(id==='tai-chinh'&&$('#nghe').hidden)mo.querySelector('button').click();
   };
   addEventListener('hashchange',route);route();
   for(const pane of document.querySelectorAll('#moneyBox .pane:not(#nghe)'))pane.querySelector('h3').after(actions(path+'#'+pane.id));
 }
 if(path==='/xu-huong/'){
  for(const id of ['nguoi','show']){
   const sec=document.getElementById(id),p=sec?.querySelector('.lead'),month=p?.textContent.match(/(\d{1,2})\/(20\d\d)/);
   if(month&&Date.now()>Date.UTC(+month[2],+month[1]+1,1))p.before(el('span','mw-archive','Tư liệu tháng '+month[0]));
  }
 }
 addEventListener('storage',sync);addEventListener('pageshow',sync);
 document.addEventListener('click',e=>{if(e.target.closest('[data-save]'))setTimeout(sync,0)});
 sync();
}
function place(box,id){
   const u=path+'#'+id;if(!lookup.has(u))return;
   box.append(actions(u));sync();
 }
 if(lite){navigation();return}
 window.MewTools={suggest,answer,share,actions,sync,place};
mount();
})();

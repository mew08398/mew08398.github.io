// Tử Vi Đẩu Số. Các chỉ số địa chi chạy từ Tý = 0 đến Hợi = 11.
// Các bảng đối chiếu, trường phái và ví dụ kiểm thử ghi tại #tu-sach.
'use strict';
const BanSo=(()=>{
 const {chi}=Lich,{palace,stars,cuc}=TuVi;
 const can='Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' ');
 const mod=i=>(i%12+12)%12;
 const yearName=y=>can[(y-4)%10]+' '+chi[(y-4)%12];
 const order=[5,6,7,8,4,9,3,10,2,1,0,11];
 const light=["BĐMBVMMĐMBVB","ĐĐHMMVĐĐVMMH","HĐVVVMMĐHHHH","VMVĐMHVMVĐMH","VHMĐHĐHHMHHĐ","VĐVHMHVĐVHMH","MBMBVĐMĐMBVĐ","VĐHHHHHĐVMMM","HMĐHMHHMĐHMH","VHVMHHVHĐMHĐ","VĐMHVĐVĐMHVĐ","VĐVVMHMĐVHMH","MĐMHHVMĐMHHV","MVHHĐHMVHHĐH"];
 const grade={M:'Miếu',V:'Vượng',Đ:'Đắc',B:'Bình',H:'Hãm'};
 const transformations=[
  [5,13,3,2],[1,11,0,7],[4,1,16,5],[7,4,1,9],[8,7,15,1],
  [3,8,11,17],[2,3,7,4],[9,11,17,16],[11,0,14,3],[13,9,7,8]
 ];
 const marks=['Lộc','Quyền','Khoa','Kỵ'];
 const helpers=['Tả Phù','Hữu Bật','Văn Xương','Văn Khúc'];
 const starNames=stars.map(x=>x[0]).concat(helpers);
 const tones=['Tìm nguồn lực có thể dùng chung','Chốt quyền quyết định và giới hạn trách nhiệm','Ghi lại điều đã học để người khác kiểm tra','Đọc lại điều khoản hoặc hỏi lại điều còn mơ hồ'];
 const phases='Tràng Sinh|Mộc Dục|Quan Đới|Lâm Quan|Đế Vượng|Suy|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng'.split('|');
 const cycles='Thái Tuế|Thiếu Dương|Tang Môn|Thiếu Âm|Quan Phù|Tử Phù|Tuế Phá|Long Đức|Bạch Hổ|Phúc Đức|Điếu Khách|Trực Phù'.split('|');
 const bac='Bác Sĩ|Lực Sĩ|Thanh Long|Tiểu Hao|Tướng Quân|Tấu Thư|Phi Liêm|Hỷ Thần|Bệnh Phù|Đại Hao|Phục Binh|Quan Phủ'.split('|');
 const themes=[
  ['lựa chọn cá nhân','Ghi lại ba quyết định gần đây và khoanh điều bạn tự chọn thay vì chiều lòng người khác.'],
  ['quan hệ với cha mẹ','Hỏi người thân muốn được lắng nghe hay cần bạn cùng giải quyết một việc cụ thể.'],
  ['nếp nhà','Chọn một sinh hoạt gia đình đáng giữ và một kỳ vọng đã đến lúc điều chỉnh.'],
  ['chỗ ở','Chụp lại một góc đang bất tiện, thử đổi cách bố trí trong bảy ngày rồi so sánh.'],
  ['công việc','Chọn một kỹ năng còn thiếu, làm thử một sản phẩm nhỏ và xin phản hồi từ người từng làm việc đó.'],
  ['cộng sự','Trước lần hợp tác tới, ghi rõ người phụ trách, hạn bàn giao và cách góp ý.'],
  ['môi trường mới','Thử một buổi sinh hoạt ở nhóm mới rồi ghi lại điều khiến bạn thấy thoải mái hoặc dè dặt.'],
  ['nhịp nghỉ ngơi','Đối chiếu lịch làm việc và lúc bạn thực sự được nghỉ. Cung này không dùng để suy đoán bệnh tật.'],
  ['quản lý tiền','So hai tuần chi tiêu, tìm một khoản lặp lại và cân nhắc xem nó còn phục vụ mục tiêu của mình không.'],
  ['nuôi dưỡng và truyền dạy','Chọn một việc để con hoặc người học tự làm, rồi hỏi họ muốn nhận hỗ trợ ở bước nào.'],
  ['gắn bó đôi lứa','Cùng nói về thời gian riêng, tiền chung và cách làm hòa. Mỗi người chọn một điều có thể làm ngay tuần này.'],
  ['anh chị em','Thống nhất một cách chia việc trong nhà để mỗi người có thể nói rõ phần mình nhận.']
 ];
 function build(l,h,sex,year){
  const base=TuVi.chart(l,h),{menh,than,n,boxes}=base;
  const stem=(l.year-4)%10,z=(l.year-4)%12,group=z%4;
  const f=sex==='f',known=f||sex==='m',dir=known?((stem%2===0)!==f?1:-1):0;
  const age=year-l.year+1;
  const start=n+10*Math.floor((age-n)/10);
  const big=dir&&age>=n&&age<n+120?mod(menh+dir*((start-n)/10)):null;
  const small=dir?mod([10,7,4,1][group]+(f?-1:1)*(age-1)):null;
  const annual=mod(year-4),tuan=mod(z-stem-2),triet=8-stem%5*2;
  const loc=[2,3,5,6,5,6,8,9,11,0][stem];
  const startLife=[0,0,8,11,5,8,2][n];
  const cells=boxes.map((box,k)=>{
   const idx=mod(k-menh);
   const m=box.map(id=>({id,name:starNames[id],level:light[id][k]}));
   const cuts=[];
   if(mod(k-tuan)<2)cuts.push('Tuần');
   if(mod(k-triet)<2)cuts.push('Triệt');
   return {k,idx,title:palace[idx][0],branch:chi[k],main:m,sub:[],hoa:[],cuts,
    decade:dir?n+10*mod(dir*idx):null,life:dir?phases[mod(dir*(k-startLife))]:'',
    tags:[k===than?'Thân':'',k===big?'Đại hạn':'',k===small?'Tiểu hạn':'',k===annual?'Lưu Thái Tuế':''].filter(Boolean)};
  });
  const put=(k,name)=>cells[mod(k)].sub.push(name);
  const offsets=[l.month+3,11-l.month,10-h,4+h].map(mod);
  offsets.forEach((k,i)=>put(k,helpers[i]));
  const khoi=[1,0,11,11,1,0,6,6,3,3][stem];
  put(khoi,'Thiên Khôi');put(8-khoi,'Thiên Việt');
  put(loc,'Lộc Tồn');put(loc+1,'Kình Dương');put(loc-1,'Đà La');
  put(11+h,'Địa Kiếp');put(11-h,'Địa Không');
  put(4+z,'Long Trì');put(10-z,'Phượng Các');put(3-z,'Hồng Loan');put(9-z,'Thiên Hỷ');
  put([9,6,3,0][group],'Đào Hoa');put([2,11,8,5][group],'Thiên Mã');
  put([5,2,11,8][group],'Kiếp Sát');put([4,1,10,7][group],'Hoa Cái');
  put(loc+8,'Quốc Ấn');put(loc-7,'Đường Phù');put(7+l.month,'Thiên Giải');put(6+l.month,'Địa Giải');
  put(10-z,'Giải Thần');put(6+h,'Thai Phụ');put(2+h,'Phong Cáo');
  put(menh+z,'Thiên Tài');put(than+z,'Thiên Thọ');put(z+1,'Thiên Không');
  cycles.forEach((s,i)=>put(z+i,s));
  if(dir){
   put([2,3,1,2][group]+dir*h,'Hỏa Tinh');put((group===2?3:10)-dir*h,'Linh Tinh');
   bac.forEach((s,i)=>put(loc+i*dir,s));
  }
  const hoa=transformations[stem].map((id,i)=>{
   const k=id<14?boxes.findIndex(a=>a.includes(id)):offsets[id-14];
   const item={k,i,star:starNames[id],name:'Hóa '+marks[i]};
   cells[k].hoa.push(item);return item;
  });
  return {...base,l,h,sex,year,age,dir,big,small,start,annual,cells,hoa,
    polarity:(stem%2?'Âm':'Dương')+(known?(f?' nữ':' nam'):''),
    loc,stem,tuan,triet};
 }
 const jump=(c,label=c.title)=>'<button type="button" data-go-palace="'+c.k+'">'+label+'</button>';
 const names=c=>c.main.map(s=>s.name+' ('+s.level+')').join(' · ')||'Vô chính diệu';
 const colors=s=>/Kình Dương|Đà La|Hỏa Tinh|Linh Tinh|Địa (Không|Kiếp)|Kiếp Sát|Hóa Kỵ/.test(s)?'rust':/Văn |Thiên (Khôi|Việt|Mã)|Hóa |Hữu Bật|Tả Phù|Lộc Tồn/.test(s)?'jade':'';
 const hints=[
  [/Tả Phù|Hữu Bật/,'Tả Phù và Hữu Bật gợi cách phối hợp. Thử tách việc bạn cần tự quyết khỏi việc có thể nhờ người khác hỗ trợ.'],
  [/Văn Xương|Văn Khúc/,'Nhóm Xương Khúc gợi khả năng diễn đạt. Khi ý kiến khác nhau, hãy thử viết lại điều hai bên đã thống nhất.'],
  [/Thiên Khôi|Thiên Việt/,'Bộ Khôi Việt gợi vai trò của người hướng dẫn. Chọn một câu hỏi cụ thể để xin ý kiến người có kinh nghiệm.'],
  [/Hồng Loan|Thiên Hỷ|Đào Hoa/,'Nhóm sao giao duyên gợi sự cởi mở. Hãy phân biệt ấn tượng ban đầu với sự nhất quán giữa lời nói và hành động.'],
  [/Lộc Tồn/,'Lộc Tồn gợi khả năng giữ gìn. Xem lại thứ đang được tích lũy có thực sự hữu ích hay chỉ chiếm chỗ.'],
  [/Thiên Mã/,'Thiên Mã gợi sự dịch chuyển. Thử thay đổi ở quy mô nhỏ trước khi cam kết dài hạn.'],
  [/Kình Dương|Đà La/,'Kình Đà gợi sự giằng co giữa thúc đẩy và trì hoãn. Tách việc khẩn khỏi việc quan trọng rồi đặt hạn xem lại.'],
  [/Địa Kiếp|Địa Không|Kiếp Sát/,'Nhóm Không Kiếp, Kiếp Sát gợi việc rà soát điều khó lường. Ghi lại một giả định dễ sai và một phương án dự phòng.'],
  [/Hỏa Tinh|Linh Tinh/,'Bộ Hỏa Linh gợi nhịp phản ứng nhanh. Khi cảm xúc đang cao, tạm dừng rồi đọc lại trước khi gửi lời đáp.']
 ];
 function interpret(m,k){
  const c=m.cells[k],main=c.main.length?c:m.cells[mod(k+6)],near=[4,8,6].map(d=>m.cells[mod(k+d)]);
  const label=c.decade?'Đại hạn '+c.decade+'–'+(c.decade+9)+' tuổi · '+c.life:'';
  const active=c.tags.join(' · ');
  const groupNotes=hints.map(([re,tip])=>{
   const subset=c.sub.filter(s=>re.test(s));
   return subset.length?Dao.lines(subset.join(' · '),tip):'';
  }).join('');
  const levels=main.main.map(({name,level,id})=>{
   const qualified=level==='H'?'Hãm gợi tình huống dễ gặp trở ngại. '+stars[id][3][0].toUpperCase()+stars[id][3].slice(1)+' là điều nên tự kiểm tra.':
    level==='B'?'Ở mức Bình, hãy xem hoàn cảnh nào giúp bạn '+stars[id][2]+'.':
    'Mặt thuận dễ thấy khi bạn '+stars[id][2]+'. Mặt trái cần để ý là '+stars[id][3]+'.';
   return Dao.lines(name+' · '+grade[level]+(main!==c?' tại cung đối diện':''),qualified)+Dao.fix('Cân bằng '+name,'Thử '+stars[id][4]+'.');
  }).join('');
  const signals=c.hoa.map(t=>Dao.lines(t.star+' → '+t.name,tones[t.i]+'.')).join('');
  return '<div class="tv-insight"><div class="tv-meta">'+[active,label].filter(Boolean).join(' · ')+'</div>'+
   Dao.lines('Cách đọc độ sáng',main===c?'Mức sáng được tra theo địa chi '+c.branch+'.':'Cung này trống chính tinh. Độ sáng bên dưới tính tại '+main.branch+', nơi sao thực sự tọa thủ.')+
   levels+signals+(c.cuts.length?Dao.fix(c.cuts.join(' và ')+' tại '+c.title,'Trong cách đọc truyền thống, đây là dấu hiệu để cân nhắc yếu tố cản trở hoặc điều tiết. Thử chia một việc lớn thành hai bước và kiểm tra kết quả trước khi sang bước tiếp theo.'):'')+
   '<details><summary>'+c.sub.length+' phụ tinh tại '+c.title+'</summary><p>'+c.sub.join(' · ')+'</p>'+groupNotes+'</details>'+
   '<div class="tv-links">'+near.map((v,i)=>jump(v,(i<2?'Tam hợp':'Đối cung')+' · '+v.title)).join('')+'</div>'+
   Dao.fix('Thực hành về '+themes[c.idx][0],themes[c.idx][1])+'</div>';
 }
 function middle(m,iso){
  const l=m.l;
  return [
   ['Dương lịch',iso.split('-').reverse().join('/')],
   ['Âm lịch',l.day+'/'+l.month+(l.leap?' nhuận':'')+' · '+l.yearName],
   ['Giờ sinh',chi[m.h]+' · '+m.polarity],
   ['Nạp âm',l.nap],['Cục',cuc[m.n]],['Mệnh tại',chi[m.menh]],['Thân cư',m.cells[m.than].title],
   ['Năm xem',yearName(m.year)+' · '+m.year],['Tuổi mụ',m.age],
   ['Đại hạn',m.big!==null?m.cells[m.big].title:m.dir?'Chưa vào hạn':'Chưa chọn'],
   ['Tiểu hạn',m.small!==null?m.cells[m.small].title:'Chưa chọn']
  ];
 }
 function board(m,iso,current){
  return order.map(k=>{
   const c=m.cells[k],big=m.big===k,sm=m.small===k;
   const pins=[m.than===k?'Thân':'',big?'ĐH':'',sm?'TH':'',m.annual===k?'Lưu':''].filter(Boolean);
   const stars=c.main.map(s=>'<span class="tv-star">'+s.name+' <i>'+s.level+'</i></span>').join('')||'<span class="tv-empty">Vô chính diệu</span>';
   const minor=c.hoa.map(v=>v.name).concat(c.sub);
   return '<button type="button" class="tv-cell'+(big?' tv-big':'')+(sm?' tv-small':'')+'" data-box="'+k+'" aria-pressed="'+(current===k)+'" aria-label="'+c.title+' tại '+c.branch+' · '+names(c)+' '+c.tags.join(', ')+'">'+
    '<span class="tv-corner">'+c.branch+' <b>'+(c.decade||'')+'</b></span><strong>'+c.title+'</strong>'+stars+
    (pins.length?'<span class="tv-pin">'+pins.join(' · ')+'</span>':'')+
    (c.cuts.length?'<span class="tv-cuts">'+c.cuts.join(' · ')+'</span>':'')+
    '<span class="tv-minor">'+minor.map(s=>'<span class="'+colors(s)+'">'+s+'</span>').join('')+'</span><span class="tv-life">'+c.life+'</span></button>';
  }).join('')+'<div class="tv-middle"><small>✦ &nbsp; MEW &nbsp; ✦</small><b>'+m.l.yearName+'</b><span>'+m.l.nap+'</span><span>'+cuc[m.n]+'</span><strong>Mệnh tại '+chi[m.menh]+'</strong><strong>Thân cư '+m.cells[m.than].title+'</strong><div>'+yearName(m.year)+' · '+m.year+'</div><dl>'+middle(m,iso).map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl></div>';
 }
 function annual(m){
  const {cells,big,small,annual,age,start,year}=m;
  const one=(label,k,desc)=>'<div><small>'+label+'</small>'+jump(cells[k])+'<p>'+names(cells[k])+'</p><span>'+desc+'</span></div>';
  const a=cells[big],b=cells[small],d=cells[annual];
  const focus=b||d;
  const compare=!a||!b?'':big===small?'Đại hạn và tiểu hạn cùng về '+b.title+'. Hãy chọn một thói quen nhỏ trong năm để hỗ trợ mục tiêu dài hạn.':
    'Đại hạn gợi việc dài hơi về '+themes[a.idx][0]+'. Tiểu hạn đưa trọng tâm năm nay về '+themes[b.idx][0]+'. Hãy kiểm tra hai ưu tiên có đang tranh nhau thời gian hay nguồn lực không.';
  return '<div class="tv-periods">'+(a?one('Đại hạn · '+start+'–'+(start+9)+' tuổi',big,(year-age+start)+'–'+(year-age+start+9)+' âm lịch'):'')+
   (b?one('Tiểu hạn · '+age+' tuổi mụ',small,'Năm '+yearName(year)):'')+one('Lưu Thái Tuế',annual,'Địa chi năm xem')+'</div>'+
   (!m.dir?'<p class="fine">Chọn Nam hoặc Nữ ở mẫu ngày sinh để tính chiều đại hạn, tiểu hạn và vòng Tràng Sinh.</p>':!a?'<p class="fine">'+(age<m.n?'Đại hạn đầu tiên bắt đầu từ '+m.n+' tuổi mụ.':'Tuổi đang xem đã qua 12 đại hạn của sơ đồ.')+'</p>':'')+
   Dao.lines('Điểm đối chiếu năm '+year,compare+' '+(b&&small===annual?'Tiểu hạn trùng Lưu Thái Tuế. ':'')+themes[focus.idx][1])+
   '<details><summary>Tứ Hóa năm sinh · can '+can[m.stem]+'</summary><div class="tv-four">'+m.hoa.map(t=>'<div><b>'+t.name+' · '+t.star+'</b>'+jump(cells[t.k])+'<p>'+tones[t.i]+'.</p></div>').join('')+'</div></details>'+
   (m.dir?'<details><summary>12 đại hạn · chiều '+(m.dir>0?'thuận':'nghịch')+'</summary><div class="tv-links">'+Array.from({length:12},(_,i)=>{const c=cells[mod(m.menh+i*m.dir)];return jump(c,c.decade+'–'+(c.decade+9)+' · '+c.title)}).join('')+'</div></details>':'');
 }
 const compass=[1,8,3,4,9,2,7,6];
 const headings=['','Bắc','Tây Nam','Đông','Đông Nam','','Tây Bắc','Tây','Đông Bắc','Nam'];
 const quads=['','Khảm','Khôn','Chấn','Tốn','','Càn','Đoài','Cấn','Ly'];
 const sectors=['Sinh Khí','Thiên Y','Diên Niên','Phục Vị','Tuyệt Mệnh','Ngũ Quỷ','Lục Sát','Họa Hại'];
 const guidance=[
  'Gợi sự phát triển. Chọn một việc cần tập trung và dành riêng mặt bàn cho việc ấy.',
  'Gợi sự hồi phục. Quan sát ánh sáng và tiếng ồn vào thời điểm thường nghỉ ngơi.',
  'Gợi sự gắn bó. Xem lại chỗ ngồi để người trong nhà có thể trò chuyện thoải mái.',
  'Gợi sự ổn định. Dành một góc cố định để đồ dùng thường ngày.',
  'Tên cổ này không dự báo tuổi thọ. Nếu không đổi được hướng, hãy xem lại lối đi và thử dọn bớt vật cản.',
  'Tên gọi tượng trưng cho xáo trộn. Tách nơi cần yên tĩnh khỏi nơi sinh hoạt ồn ào trước khi tính chuyện đổi phòng.',
  'Tên gọi tượng trưng cho bất hòa. Thống nhất cách dùng không gian chung và tôn trọng góc riêng của từng người.',
  'Gợi những bất tiện nhỏ. Thử sắp lại đồ thường dùng, quan sát trong một tuần rồi quyết định giữ hay đổi.'
 ];
 function compassText(y,f,dir){
  const p=Dao.phi(y,f),idx=Dao.map[p].indexOf(String(dir));
  return '<b>'+headings[dir]+' · '+sectors[idx]+'</b><p>Cung '+quads[p]+' · '+('1349'.includes(p)?'Đông':'Tây')+' tứ mệnh · năm âm '+y+'. '+guidance[idx]+'</p>';
 }
 function home(out,l,sex){
  const wrap=document.createElement('section');wrap.className='tv-home paper';wrap.id='tvHouse';
  wrap.innerHTML='<div class="over">PHONG THỦY NHÀ Ở</div><h3>Đối chiếu tám hướng</h3><p>Nhập hướng nhìn từ trong cửa chính ra ngoài. Nếu biết số độ, nhập từ 0 đến 359,9°. Mỗi hướng chiếm 45°.</p>'+
   '<div class="tv-fields"><label>Cung phi theo<select id="tvPerson"><option value="m">Nam</option><option value="f">Nữ</option></select></label><label>Số độ la bàn<input id="tvDegree" inputmode="decimal" placeholder="Ví dụ 135"></label></div>'+
   '<div class="tv-rose"></div><div aria-live="polite" class="tv-tip"></div>'+
   '<details><summary>Đi một vòng từ cửa vào bếp</summary><p><b>Cửa chính</b> · Đứng ở lối vào và nhìn xem chỗ nào bị che khuất hoặc phải đi vòng.</p><p><b>Phòng chính</b> · Thử đổi vị trí ghế để giảm chói và bớt tiếng ồn. Kiểm tra ở đúng giờ gia đình sử dụng phòng.</p><p><b>Bếp</b> · Sắp chỗ lấy đồ, rửa và chuẩn bị thức ăn theo trình tự hay dùng. Giữ lối đi thông thoáng.</p><p>Ba điểm quan sát gợi từ Môn, Chủ, Táo trong Dương Trạch Tam Yếu. Đây là bài thực hành của Mew. Thử thay đổi nhỏ trước, không cần mua vật phẩm hay sửa nhà theo quẻ.</p></details>';
  out.querySelector('.chart,.lead').before(wrap);
  const select=wrap.querySelector('select'),input=wrap.querySelector('input'),rose=wrap.querySelector('.tv-rose'),tip=wrap.querySelector('.tv-tip');
  if(!sex)select.insertAdjacentHTML('afterbegin','<option value="">Chọn bảng</option>');
  select.value=sex;
  let chosen=null;
  function paint(){
   const f=select.value==='f',p=select.value?Dao.phi(l.year,f):0;
   rose.innerHTML=compass.map(i=>'<button type="button" data-facing="'+i+'" aria-pressed="'+(i===chosen)+'"><b>'+headings[i]+'</b><span>'+(p?sectors[Dao.map[p].indexOf(String(i))]:compass.indexOf(i)*45+'°')+'</span></button>').join('');
   tip.innerHTML=!p?'Chọn bảng cung phi để xem tám hướng theo năm sinh âm lịch.':chosen?compassText(l.year,f,chosen):'Chọn một hướng hoặc nhập số độ để xem gợi ý.';
  }
  select.onchange=paint;
  rose.onclick=e=>{const b=e.target.closest('[data-facing]');if(!b)return;chosen=+b.dataset.facing;input.value='';paint();rose.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  input.oninput=()=>{
   const v=input.value.trim().replace(',','.'),ok=/^\d{1,3}(?:\.\d+)?$/.test(v)&&+v<360;
   chosen=ok?compass[Math.floor((+v+22.5)/45)%8]:null;
   paint();if(!ok&&v)tip.textContent='Số độ phải từ 0 đến dưới 360.';
  };
  paint();return wrap;
 }
 // Draw type at export resolution, independent of screen size and current zoom.
 function png(m,iso){
  const canvas=document.createElement('canvas');canvas.width=2160;canvas.height=2700;
  const g=canvas.getContext('2d'),ink='#25213f',gold='#fae2a0',rust='#a33729',jade='#116250';
  function box(x,y,w,h,color){
   g.fillStyle=color;g.fillRect(x,y,w,h);g.lineWidth=2;g.strokeStyle='#cdbf9c';g.strokeRect(x,y,w,h);
  }
  function print(str,x,y,size,color=ink,max=474,align='center',bold=true){
   g.fillStyle=color;g.font=(bold?'700 ':'400 ')+size+'px "Be Vietnam Pro", "DejaVu Sans", Arial, sans-serif';
   g.textAlign=align;g.textBaseline='middle';g.fillText(String(str),x,y,max);
  }
  box(0,0,2160,2700,ink);
  print('M E W   ✦   H U Y Ề N   H Ọ C',1080,61,30,gold,1800);
  print('LÁ SỐ TỬ VI    ·    '+m.l.yearName.toUpperCase(),1080,136,60,'#fffaf0',1950);
  order.forEach((k,i)=>{
   const c=m.cells[k],x=48+516*[0,1,2,3,0,3,0,3,0,1,2,3][i],y=206+574*[0,0,0,0,1,1,2,2,3,3,3,3][i];
   box(x,y,516,574,k===m.menh?'#ffedc1':k===m.small?'#e2f4ea':'#fffcf5');
   print(c.branch,x+20,y+31,24,ink,100,'left');
   print(c.decade?c.decade+'–'+(c.decade+9):'',x+494,y+31,24,ink,145,'right');
   print(c.title.toUpperCase(),x+258,y+74,36);
   print(names(c),x+258,y+125,27,rust,485);
   const extra=c.hoa.map(t=>t.name).concat(c.sub),rows=Math.max(6,Math.ceil(extra.length/2));
   extra.forEach((s,j)=>print(s,x+131+254*(j%2),y+177+Math.floor(j/2)*285/rows,Math.min(24,235/rows),colors(s)==='rust'?rust:colors(s)==='jade'?jade:ink,241,'center',!!colors(s)));
   print(c.cuts.join(' · '),x+258,y+469,23,rust);
   print(c.tags.join(' · '),x+258,y+506,24,jade);
   print(c.life,x+258,y+545,23,ink);
  });
  box(564,780,1032,1148,'#25213f');
  print('✦   THIÊN BÀN   ✦',1080,866,40,gold,900);
  middle(m,iso).forEach(([label,v],i)=>{
   print(label,645,969+i*78,31,gold,315,'left',false);
   print(v,1515,969+i*78,35,'#fffaf1',558,'right');
  });
  print('Giờ Việt Nam  ·  Năm xem theo âm lịch',1080,1856,26,gold,900);
  print('M  Miếu      V  Vượng      Đ  Đắc      B  Bình      H  Hãm       •       Khoảng tuổi ghi theo tuổi mụ',1080,2575,29,gold,2030);
  print('Mèo Siêu Quậy    ·    mew08398.github.io/mew-huyen-hoc    ·    Tham khảo văn hóa',1080,2640,26,'#f8f1ff',2030);
  return canvas;
 }
 function mount(out,iso,h,sex,viewYear){
  const l=Lich.lunar(...iso.split('-').map(Number)),house=home(out,l,sex);
  if(h==='')return;
  const root=out.querySelector('.chart'),render=root.querySelector('.tv-root');
  root.after(house);
  let current=TuVi.chart(l,+h).menh,m;
  const min=l.year,max=l.year+124;
  const year=Math.min(max,Math.max(min,viewYear??Lich.lunar(...Lich.now().iso.split('-').map(Number)).year));
  render.innerHTML='<div class="tv-head"><div><div class="over">TỬ VI ĐẨU SỐ</div><h3>Lá số 12 cung</h3></div><div class="tv-tools"><button type="button" id="tvZoom" aria-pressed="false">Phóng to</button><button type="button" id="tvSave">Tải ảnh PNG ↓</button></div></div>'+
   '<div class="tv-years"><button type="button" aria-label="Năm trước" id="tvBack">−</button><label>Năm âm lịch<select id="tvYear">'+Array.from({length:max-min+1},(_,i)=>'<option value="'+(min+i)+'">'+(min+i)+' · '+yearName(min+i)+'</option>').join('')+'</select></label><button type="button" aria-label="Năm sau" id="tvNext">+</button></div>'+
   '<div class="tv-short"><a href="#tvAnnual">Vận năm ↓</a><a href="#palaceText">Luận từng cung ↓</a><a href="#tvHouse">Xem hướng nhà ↓</a></div><p class="tv-help">Chạm một cung để đọc. Các ô xanh nhạt là tam hợp và đối cung. Năm xem tính từ Tết âm lịch. Phóng to để xem phụ tinh và kéo ngang. Bản PNG có ngày giờ sinh, chỉ lưu khi bạn muốn.</p><div class="tv-scroll" tabindex="0" aria-label="Sơ đồ 12 cung"><div class="tv-grid"></div></div>'+
   '<p class="tv-help">M · Miếu &nbsp; V · Vượng &nbsp; Đ · Đắc &nbsp; B · Bình &nbsp; H · Hãm<br>ĐH · Đại hạn &nbsp; TH · Tiểu hạn &nbsp; Lưu · Lưu Thái Tuế. Số ở góc là tuổi mụ mở đầu mỗi đại hạn.</p>'+
   '<div id="tvMsg" role="status"></div><div id="tvAnnual" aria-live="polite"></div>';
  const $=id=>render.querySelector('#tv'+id),picker=$('Year'),scroll=render.querySelector('.tv-scroll'),grid=render.querySelector('.tv-grid');
  function select(k){
   current=k;
   for(const b of grid.querySelectorAll('[data-box]')){
    const index=+b.dataset.box;
    b.setAttribute('aria-pressed',String(index===k));
    b.classList.toggle('tv-near',[4,6,8].includes(mod(index-k)));
   }
   out.querySelectorAll('[data-panel]').forEach(el=>{
    el.hidden=+el.dataset.panel!==k;
    if(!el.hidden)el.querySelector('.tv-detail').innerHTML=interpret(m,k);
   });
  }
  function refresh(y){
   picker.value=String(y);m=build(l,+h,sex,y);
   $('Back').disabled=y<=min;$('Next').disabled=y>=max;
   $('Annual').innerHTML=annual(m);
   grid.innerHTML=board(m,iso,current);select(current);
   $('Msg').textContent='';
  }
  function center(){
   const b=grid.querySelector('[aria-pressed="true"]');
   scroll.scrollLeft=b.offsetLeft+(b.offsetWidth-scroll.clientWidth)/2;
  }
  $('Zoom').onclick=()=>{
   const large=grid.classList.toggle('tv-large');
   $('Zoom').setAttribute('aria-pressed',String(large));
   $('Zoom').textContent=large?'Thu nhỏ':'Phóng to';center();
  };
  picker.onchange=()=>refresh(+picker.value);
  $('Back').onclick=()=>refresh(+picker.value-1);
  $('Next').onclick=()=>refresh(+picker.value+1);
  $('Save').onclick=()=>{
   try{
    const a=document.createElement('a');a.href=png(m,iso).toDataURL('image/png');
    if(a.href==='data:,')throw Error('canvas');
    a.download='Mew-La-So-'+m.year+'.png';document.body.append(a);a.click();a.remove();
    $('Msg').textContent='Đã tạo ảnh 2160 × 2700 px. Nếu trình duyệt mở ảnh, nhấn giữ để lưu.';
   }catch{$('Msg').textContent='Trình duyệt chưa xuất được ảnh. Hãy thử lại trong Chrome hoặc Safari.'}
  };
  root.addEventListener('click',e=>{
   const b=e.target.closest('[data-box],[data-go-palace]');
   if(!b)return;
   e.stopPropagation();
   select(+(b.dataset.box??b.dataset.goPalace));
   const panel=out.querySelector('#palaceText');
   panel.focus({preventScroll:true});panel.scrollIntoView({block:'start'});
  });
  root.querySelector('.tv-return').onclick=()=>{center();render.scrollIntoView({block:'start'});grid.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  refresh(year);
 }
 return {mount,build,png,compassText,board,annual,interpret,light};
})();

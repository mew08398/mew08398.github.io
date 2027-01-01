// Trang này chỉ hiển thị. Mật khẩu được kiểm tra ở Google Apps Script (nguon/may-chu.gs), số liệu chỉ gửi về sau khi đúng.
{
const API='https://script.google.com/macros/s/AKfycbyD6GMlzC3DGi2E_wn8LUSu-hbSYeR7CxpNrvgiouoVWJya__Tej-VFzM6NZ9pyD-hg/exec';
const $=s=>document.querySelector(s),tao=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const so=n=>Math.round(n).toLocaleString('vi-VN');
const kho={get:()=>{try{return sessionStorage.getItem('phien')}catch{return bien}},set:v=>{bien=v;try{v?sessionStorage.setItem('phien',v):sessionStorage.removeItem('phien')}catch{}}};let bien=null;
let ngay=28,luot=0,cuoi=null;
const LOI={khoa:'Đã nhập sai quá nhiều lần. Hãy thử lại sau 15 phút.','khoa-ngay':'Hôm nay đã nhập sai quá nhiều lần. Hãy thử lại vào ngày mai.','chua-dat':'Báo cáo chưa được đặt mật khẩu.','het-phien':'Phiên xem đã hết. Hãy nhập lại mật khẩu.'};
const goi=async b=>{const r=await fetch(API,{method:'POST',body:JSON.stringify(b),credentials:'omit'});if(!r.ok)throw 0;return r.json()};
const cong=(loi='')=>{$('#so').hidden=true;$('#cong').hidden=false;$('#bao').textContent=loi};

const lay=async mk=>{
  const toi=++luot,b={ngay};mk==null?b.phien=kho.get():b.mat_khau=mk;
  $('#so').classList.add('dang-tai');$('#mo').disabled=true;$('#mo').textContent='Đang mở…';$('#bao-so').textContent='';
  try{
    const d=await goi(b);if(toi!==luot)return;
    if(d.loi==='sai')cong(`Mật khẩu chưa đúng. ${d.con>0?`Còn ${d.con} lần thử.`:'Hãy thử lại sau 15 phút.'}`);
    else if(LOI[d.loi]){kho.set(null);cong(LOI[d.loi])}
    else if(d.loi)throw 0;
    else{kho.set(d.phien);$('#mk').value='';$('#cong').hidden=true;$('#so').hidden=false;ve(d.so_lieu)}
  }catch{if(toi!==luot)return;const t='Chưa lấy được số liệu. Kiểm tra mạng rồi thử lại.';$('#so').hidden?cong(t):$('#bao-so').textContent=t}
  finally{if(toi===luot){$('#so').classList.remove('dang-tai');$('#mo').disabled=false;$('#mo').textContent='Xem báo cáo'}}
};

const TRANG={'/':'Trang du lịch','/index.html':'Trang du lịch','/su-kien/':'Trang sự kiện','/su-kien/index.html':'Trang sự kiện','/xu-huong/':'Trang xu hướng','/xu-huong/index.html':'Trang xu hướng'};
const NGUON={'(direct)':'Mở thẳng link','(not set)':'Chưa rõ',google:'Google','facebook.com':'Facebook','m.facebook.com':'Facebook (điện thoại)','l.facebook.com':'Facebook','lm.facebook.com':'Facebook (điện thoại)','zalo.me':'Zalo','mew08398.github.io':'Chính trang này','meo08398.github.io':'Link cũ của trang'};
const NOI={'Ho Chi Minh City':'TP Hồ Chí Minh',Hanoi:'Hà Nội','Da Nang':'Đà Nẵng','Can Tho':'Cần Thơ','Hai Phong':'Hải Phòng','(not set)':'Chưa rõ'};
const MAY={mobile:'Điện thoại',desktop:'Máy tính',tablet:'Máy tính bảng','smart tv':'Tivi'};
const MOI={new:'Xem lần đầu',returning:'Quay lại xem tiếp'};
const NGU={Vietnamese:'Tiếng Việt',English:'Tiếng Anh',Chinese:'Tiếng Trung',Korean:'Tiếng Hàn',Japanese:'Tiếng Nhật',French:'Tiếng Pháp',Russian:'Tiếng Nga',German:'Tiếng Đức',Thai:'Tiếng Thái'};
const NUOC={Vietnam:'Việt Nam','United States':'Mỹ',Singapore:'Singapore',Japan:'Nhật Bản','South Korea':'Hàn Quốc',China:'Trung Quốc',Taiwan:'Đài Loan',Thailand:'Thái Lan',Australia:'Úc',Germany:'Đức',France:'Pháp','United Kingdom':'Anh',Canada:'Canada',Russia:'Nga'};
const KENH={Direct:'Mở thẳng link','Organic Search':'Tìm kiếm (Google, Cốc Cốc...)','Organic Social':'Mạng xã hội',Referral:'Link từ trang khác',Unassigned:'Chưa xếp loại',Email:'Email','Organic Video':'Video','Paid Social':'Quảng cáo mạng xã hội','Paid Search':'Quảng cáo tìm kiếm'};
const HD={page_view:'Mở trang',session_start:'Bắt đầu ghé trang',first_visit:'Ghé lần đầu',user_engagement:'Ở lại xem',scroll:'Cuộn tới cuối trang',click:'Bấm link ra ngoài',file_download:'Tải tệp',form_start:'Bắt đầu nhập ô',form_submit:'Gửi ô nhập',view_search_results:'Tìm trong trang',select_content:'Bấm nút, menu hoặc nội dung',share:'Chia sẻ',xem_phan:'Xem tới một phần của trang',toc_do:'Đo tốc độ mở trang'};
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],CHIA={'gui-link':'Chép hoặc gửi link',facebook:'Nút Facebook'},NEN={fb:'Facebook',zl:'Zalo',tt:'TikTok',yt:'YouTube',ig:'Instagram',th:'Threads'};
const chua=(B,x)=>B[x]||(!x||x==='(not set)'?'Chưa rõ':x),lau=g=>{g=Math.round(g);return g>=60?`${Math.floor(g/60)} phút ${g%60} giây`:`${g} giây`};
const ngayChu=d=>`${+d.slice(6)}/${+d.slice(4,6)}`;
const sosanh=(a,b)=>!b?'Chưa có kỳ trước để so':a===b?'Bằng kỳ trước':`${a>b?'▲ Tăng':'▼ Giảm'} ${so(Math.abs(a-b)/b*100)}% so với kỳ trước`;

const xep=(id,ds,ten,donVi,them,rong)=>{
  const o=$(id);o.replaceChildren();
  if(!ds||!ds.length){o.append(tao('p','rong',rong||'Chưa có số liệu trong khoảng này.'));return}
  const max=Math.max(...ds.map(x=>x.s[0]),1),ul=tao('ul','xep');
  for(const x of ds){const li=tao('li'),d=tao('div'),i=tao('i');d.append(tao('span','',ten(x.t)),tao('b','',`${so(x.s[0])} ${donVi}`));i.style.width=x.s[0]/max*100+'%';li.append(d,i);if(them&&them(x))li.append(tao('small','',them(x)));ul.append(li)}
  o.append(ul);
};

const NS='http://www.w3.org/2000/svg',s=(t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e};
const cot=(id,ds,k,donVi,truc=ngayChu,noi=x=>`Ngày ${ngayChu(x)}`,ten='ngày')=>{
  const o=$(id);o.replaceChildren();if(!ds)return;
  const W=Math.max(o.clientWidth,240),H=210,L=38,B=26,T=10,n=ds.length,max=Math.max(...ds.map(d=>d[k]));
  if(!max){o.append(tao('p','rong','Chưa có số liệu trong khoảng này.'));return}
  const p=10**Math.floor(Math.log10(max/3||1)),buoc=Math.max(1,[1,2,5,10].map(x=>x*p).find(x=>x*4>=max)||p*10),tran=Math.ceil(max/buoc)*buoc;
  const y=v=>T+(H-T-B)*(1-v/tran),bw=(W-L)/n,g=s('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':`${donVi} theo ${ten}, cao nhất ${so(max)}. Số từng ${ten} ở bảng bên dưới.`});
  for(let v=0;v<=tran;v+=buoc)g.append(s('line',{class:'luoi-ke',x1:L,x2:W,y1:y(v),y2:y(v)}),s('text',{x:L-8,y:y(v)+4,'text-anchor':'end'},so(v)));
  const cach=Math.ceil(n/Math.max(2,Math.floor((W-L)/62))),cs=ds.map((d,i)=>{
    const w=Math.max(1,Math.min(24,bw-2)),x=L+i*bw+(bw-w)/2,h=y(0)-y(d[k]),r=Math.min(4,w/2,h);
    const c=s('path',{class:'cot',d:h?`M${x} ${y(0)}v${-(h-r)}q0 ${-r} ${r} ${-r}h${w-2*r}q${r} 0 ${r} ${r}v${h-r}z`:''});g.append(c);
    if((n-1-i)%cach===0)g.append(s('text',{x:Math.min(L+i*bw+bw/2,W-16),y:H-6,'text-anchor':'middle'},truc(d[0])));
    return c});
  const m=tao('div','meo');m.hidden=true;o.append(g,m);
  const bo=()=>{m.hidden=true;cs.forEach(c=>c.classList.remove('chon-cot'))};
  const xem=e=>{const b=g.getBoundingClientRect(),i=Math.max(0,Math.min(n-1,Math.floor((e.clientX-b.left-L)/bw)));bo();cs[i].classList.add('chon-cot');
    m.replaceChildren(tao('b','',`${so(ds[i][k])} ${donVi.toLowerCase()}`),document.createTextNode(noi(ds[i][0])));m.hidden=false;m.style.left=Math.max(0,Math.min(W-m.offsetWidth,L+(i+.5)*bw-m.offsetWidth/2))+'px'};
  g.addEventListener('pointermove',xem);g.addEventListener('pointerdown',xem);g.addEventListener('pointerleave',bo);
};

const giu=x=>x.s[1]!=null?`${so(x.s[1]*100)}% ở lại xem, trung bình ${lau(x.s[2])}`:'';
const theoGio=d=>cot('#gio',d.gio,1,'Lượt xem',x=>x+'h',x=>`Từ ${x}h đến ${x+1}h`,'giờ');
const ve=d=>{
  cuoi=d;const t=d.tong,c=d.truoc;
  $('#luc').textContent=`Cập nhật lúc ${new Date(d.luc).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',day:'numeric',month:'numeric',year:'numeric'})}. Số của hôm nay và hôm qua có thể còn tăng vì Google tổng hợp chậm.`;
  const giay=Math.round(t.averageSessionDuration);
  const o=[['Đang xem trong 30 phút qua',so(d.truc_tiep[0]),`${so(d.truc_tiep[1])} lượt xem`,'song'],['Người xem',so(t.activeUsers),sosanh(t.activeUsers,c.activeUsers)],['Lượt xem trang',so(t.screenPageViews),sosanh(t.screenPageViews,c.screenPageViews)],['Người xem mới',so(t.newUsers),sosanh(t.newUsers,c.newUsers)],['Số lần ghé trang',so(t.sessions),sosanh(t.sessions,c.sessions)],['Thời gian mỗi lần ghé',giay>=60?`${Math.floor(giay/60)}p ${giay%60}s`:`${giay}s`,'Trung bình'],['Tỷ lệ ở lại xem',so(t.engagementRate*100)+'%','Xem trên 10 giây hoặc từ 2 trang'],['Trang mỗi lần ghé',t.sessions?(t.screenPageViews/t.sessions).toLocaleString('vi-VN',{maximumFractionDigits:1}):'0','Trung bình']];
  $('#o-so').replaceChildren(...o.map(([a,b,e,k])=>{const x=tao('div','the '+(k||'')),dd=tao('dd','',b);dd.append(tao('small','',e));x.append(tao('dt','',a),dd);return x}));
  cot('#xem-ngay',d.ngay,1,'Lượt xem');cot('#nguoi-ngay',d.ngay,2,'Người xem');
  xep('#trang',d.trang,x=>TRANG[x[0]]||x[0],'lượt',x=>x.s[1]&&x.s[2]!=null?`${so(x.s[1])} người, mỗi người xem khoảng ${lau(x.s[2]/x.s[1])}`:'');xep('#nguon',d.nguon,x=>NGUON[x[0]]||x[0],'lần',giu);
  xep('#noi',d.noi,([a,b])=>(NOI[a]||a)+(b&&b!=='Vietnam'&&b!=='(not set)'&&b!==a?`, ${b}`:''),'người');xep('#may',d.may,x=>MAY[x[0]]||x[0],'người');
  xep('#moi-cu',d.moi_cu,x=>chua(MOI,x[0]),'người');xep('#trinh-duyet',d.trinh_duyet,x=>chua({},x[0]),'người');xep('#he-dh',d.he_dieu_hanh,x=>chua({},x[0]),'người');xep('#ngon-ngu',d.ngon_ngu,x=>chua(NGU,x[0]),'người');
  xep('#nuoc',d.nuoc,x=>chua(NUOC,x[0]),'người');xep('#kenh',d.kenh,x=>chua(KENH,x[0]),'lần',giu);
  const bam=(id,loai)=>xep(id,(d.bam||[]).filter(x=>x.t[0]===loai).slice(0,10),x=>x[1],'lần bấm',0,'Chưa có lượt bấm nào. Bắt đầu đếm từ ngày 30/12/2026.');
  bam('#bam-dd','dia-diem');bam('#bam-sk','su-kien');bam('#bam-xh','xu-huong');bam('#bam-loc','bo-loc');bam('#bam-duong','chi-duong');
  xep('#cach-chia',d.chia_se,x=>chua(CHIA,x[0]),'lần');
  xep('#bai',(d.bai||[]).filter(x=>!/^\(|^$/.test(x.t[0])).slice(0,10),x=>{const[a,...b]=x[0].split('-');return NEN[a]&&b.length?`${b.join(' ')} (${NEN[a]})`:x[0]},'lần ghé',giu,'Chưa có ai vào từ link riêng. Tạo link ở khung bên dưới rồi dán vào bài đăng.');
  xep('#dan',(d.dan||[]).filter(x=>x.t[0]&&x.t[0]!=='(not set)'&&!x.t[0].includes('mew08398.github.io')&&!x.t[0].includes('meo08398.github.io')).slice(0,10),x=>x[0].replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''),'lượt');
  xep('#thu',(d.thu||[]).slice().sort((a,b)=>(+a.t[0]+6)%7-(+b.t[0]+6)%7),x=>THU[x[0]]||x[0],'lượt');xep('#hanh-dong',d.hanh_dong,x=>chua(HD,x[0]),'lần');xep('#truc-tiep',d.truc_tiep_trang,x=>chua({},x[0]),'lượt');theoGio(d);
  $('#hang-gio').replaceChildren(...(d.gio||[]).map(([a,b,e])=>{const r=tao('tr');r.append(tao('td','',`${a}h đến ${a+1}h`),tao('td','',so(b)),tao('td','',so(e)));return r}));
  $('#hang').replaceChildren(...[...d.ngay].reverse().map(([a,b,e])=>{const r=tao('tr');r.append(tao('td','',`${ngayChu(a)}/${a.slice(0,4)}`),tao('td','',so(b)),tao('td','',so(e)));return r}));
};

$('#form').addEventListener('submit',e=>{e.preventDefault();const v=$('#mk').value.trim();if(!v){$('#bao').textContent='Hãy nhập mật khẩu.';return}lay(v)});
$('#ky').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ngay=+b.dataset.n;for(const x of $('#ky').children)x.setAttribute('aria-pressed',x===b);lay()});
// Tạo link riêng cho từng bài đăng, để biết bài nào kéo khách về
const link=()=>{const t=$('#ten-bai').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40).replace(/-$/,'');$('#link').value=t?`https://mew08398.github.io${$('#toi').value}?b=${$('#nen').value}-${t}`:'';$('#chep').disabled=!t};
$('#tao').addEventListener('input',link);$('#tao').addEventListener('submit',e=>e.preventDefault());link();
$('#chep').addEventListener('click',async()=>{const b=$('#chep');$('#link').select();try{await navigator.clipboard.writeText($('#link').value);b.textContent='Đã chép'}catch{b.textContent='Hãy chép tay'}setTimeout(()=>b.textContent='Chép link',2500)});
$('#thoat').addEventListener('click',()=>{luot++;kho.set(null);cong();$('#mo').disabled=false;$('#mo').textContent='Xem báo cáo';$('#mk').focus()});
let cho;addEventListener('resize',()=>{clearTimeout(cho);cho=setTimeout(()=>{if(cuoi&&!$('#so').hidden){cot('#xem-ngay',cuoi.ngay,1,'Lượt xem');cot('#nguoi-ngay',cuoi.ngay,2,'Người xem');theoGio(cuoi)}},150)});
if(kho.get())lay();
}

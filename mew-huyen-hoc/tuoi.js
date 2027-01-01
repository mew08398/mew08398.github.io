'use strict';
(()=>{
 const $=id=>document.getElementById(id),tabs=[...document.querySelectorAll('[data-topic]')];
 const yearNow=()=>+Lich.now().iso.slice(0,4);
 const guides=[
  ['Hai tuổi có gì tương đồng?', ['Chồng','Vợ'],[1990,1991],'Thử cùng trả lời câu hỏi này vào cuối tuần. Điều gì mỗi người đang làm khiến người kia thấy được quan tâm?'],
  ['Đối chiếu từng thành viên',['Bố','Mẹ','Con'],[1990,1991,2018],'Mỗi đứa trẻ có nhịp phát triển và sở thích riêng. Hãy để con chọn một hoạt động gia đình rồi cùng tham gia.'],
  ['Xem tuổi con theo năm dự kiến',['Bố','Mẹ','Năm dự kiến'],[1992,1995,yearNow()],'Đây là phần tham khảo về tên năm và ngũ hành. Hãy dựa vào sự sẵn sàng của gia đình và tư vấn y tế khi lập kế hoạch sinh con.'],
  ['Xem năm cưới hỏi',['Chú rể','Cô dâu','Năm cưới'],[1994,1997,yearNow()],'Khi bàn ngày cưới, hai người có thể cùng so lịch gia đình, thời gian chuẩn bị và ngân sách thực tế.'],
  ['Xem tuổi gia chủ',['Gia chủ','Năm làm nhà'],[1988,yearNow()],'Khi chọn thời điểm xây nhà, hãy kiểm tra giấy tờ, thời tiết, ngân sách và điều kiện thi công.'],
  ['So tuổi hai người hợp tác',['Bạn','Đối tác'],[1989,1993],'Hãy làm rõ phần việc, chi phí, quyền quyết định và cách xử lý bất đồng trước khi cùng bắt tay vào việc.']
 ];
 let topic=0;
 const years=['Kim','Thủy','Mộc','Hỏa','Thổ'];
 function member(label,y){
   const l=Lich.lunar(y,7,1),element=l.nap.split(' ').pop();
   return {label,y,can:(y-4)%10,chi:l.animal,element,name:l.yearName,nap:l.nap};
 }
 function pair(a,b){
   const gap=Math.abs(a.chi-b.chi),canDiff=Math.abs(a.can-b.can),x=years.indexOf(a.element),y=years.indexOf(b.element);
   const zodiac=gap===0?'Cùng con giáp':(a.chi+b.chi)%12===1?'Lục hợp':gap%4===0?'Cùng nhóm tam hợp':gap===6?'Lục xung':'Ngoài các nhóm hợp, xung đang xét';
   const stem=canDiff===5?'Ngũ hợp':canDiff===0?'Cùng thiên can':'Khác can, không thuộc ngũ hợp';
   const diff=(y-x+5)%5;
   const kind=diff===0?'Cùng hành '+a.element:diff===1?a.element+' sinh '+b.element:diff===4?b.element+' sinh '+a.element:diff===2?a.element+' khắc '+b.element:b.element+' khắc '+a.element;
   const names=[a.name.split(' '),b.name.split(' ')];
   return '<article><h3>'+a.label+' &amp; '+b.label+'</h3><p><b>'+names[0][0]+' – '+names[1][0]+'</b> · '+stem+'</p><p><b>'+names[0][1]+' – '+names[1][1]+'</b> · '+zodiac+'</p><p><b>Ngũ hành</b> · '+kind+'</p></article>';
 }
 function annual(person,target,wedding){
   const age=target.y-person.y+1,rem=age%9;
   const kl=[1,3,6,8].includes(rem);
   const start=[2,11,8,5][person.chi%4],years3=[0,1,2].map(d=>Lich.chi[(start+d)%12]);
   const tt=years3.includes(Lich.chi[target.chi]);
   return '<article><h3>'+target.y+' · '+target.name+'</h3><p>'+person.label+' · '+age+' tuổi mụ</p>'+
    (wedding&&person.label==='Chú rể'?'':'<p><b>Kim Lâu</b> · '+(kl?'Có':'Không')+' ('+age+' chia 9 dư '+rem+')</p>')+
    '<p><b>Tam Tai</b> · '+(tt?'Có':'Không')+' · Nhóm năm '+years3.join(', ')+'</p></article>';
 }
 function hide(){ $('qOut').hidden=true;$('qOut').replaceChildren();$('qError').textContent='' }
 function setup(i){
  topic=i;hide();
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  const [title,fields,sample]=guides[i];
  $('qTitle').textContent=title;
  const future=i>=2&&i<=4;
  $('qHint').textContent='Nhập năm sinh âm lịch'+(future?' và năm muốn xem theo âm lịch':'')+'. '+(i===1||i===2?'Có thể chỉ nhập bố hoặc mẹ.':i===3?'Kim Lâu tính theo tuổi cô dâu.':'');
  $('qInputs').innerHTML=fields.map((label,j)=>'<label>'+label+'<input type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="'+sample[j]+'" aria-label="'+label+'"><small></small></label>').join('');
  $('lookup').value='';$('lookupResult').textContent='';$('convertYear').hidden=true;$('toggleCheck').setAttribute('aria-expanded','false');
 }
 function inputs(){return [...$('qInputs').querySelectorAll('input')]}
 function refresh(){
   hide();
   inputs().forEach(input=>{
     const n=input.value.trim();
     const l=/^\d{4}$/.test(n)&&+n>=1899&&+n<=2099?Lich.lunar(+n,7,1):null;
     input.nextElementSibling.textContent=l?l.yearName+' · '+l.nap:'';
   });
 }
 function show(){
   hide();
   const [title,fields,sample,hint]=guides[topic],arr=inputs().map(f=>f.value.trim());
   const family=topic===1||topic===2,plan=topic>=2&&topic<=4;
   const error=s=>{$('qError').textContent=s};
   const people=[];
   for(let j=0;j<arr.length;j++){
     if(family&&j<2&&!arr[j])continue;
     const max=plan&&j===arr.length-1?2099:yearNow();
     if(!/^\d{4}$/.test(arr[j])||+arr[j]<1899||+arr[j]>max)return error(fields[j]+' · Nhập đủ 4 chữ số, từ 1899 đến '+max+'.');
     people.push(member(fields[j],Number(arr[j])));
   }
   if(family&&people.length<2)return error('Hãy nhập năm sinh của bố hoặc mẹ.');
   let target=people.at(-1),parents=people.slice(0,-1);
   if((plan||family)&&parents.some(p=>p.y>=target.y))return error('Năm '+(family?'sinh con':'muốn xem')+' phải sau năm sinh của '+(family?'bố mẹ':'người được xem')+'.');
   if(topic===2)target.label='Con';
   let text='',note='';
   if(topic===3||topic===4){
     text=parents.map(p=>annual(p,target,topic===3)).join('');
     note=topic===3?'Theo tục lệ này, Kim Lâu xét ở cô dâu và Tam Tai xét riêng cho từng người.':'Bảng xem hai tục lệ Kim Lâu và Tam Tai theo năm của gia chủ.';
   }else{
     if(family)text=parents.map(p=>pair(p,target)).join('');
     if(!family||topic===1&&people.length===3)text+=pair(people[0],people[1]);
     note='Mỗi dòng xét một tiêu chí riêng. Các chữ “xung”, “khắc” chỉ mô tả quan hệ trong bảng tra dân gian, không đánh giá con người.';
   }
   const out=$('qOut');
   out.innerHTML='<h3>'+tabs[topic].textContent.trim()+'</h3><div class="who">'+people.map(p=>'<div><small>'+p.label+' · '+p.y+'</small><b>'+p.name+'</b><span>'+p.nap+'</span></div>').join('')+'</div><div class="pairs">'+text+'</div><p class="fine">'+note+'</p><p class="suggest">'+hint+'</p>'+
    (plan?'<div class="compare"><button type="button" data-step="-1" '+(target.y<=Math.max(...parents.map(p=>p.y))+1?'disabled':'')+'>← Năm trước</button><button type="button" data-step="1" '+(target.y>=2099?'disabled':'')+'>Năm sau →</button></div>':'');
   out.hidden=false;out.focus({preventScroll:true});out.scrollIntoView({block:'nearest'});
 }
 tabs.forEach((b,i)=>b.onclick=()=>{if(i!==topic)setup(i);$('families').scrollIntoView({block:'nearest'})});
 $('qOut').onclick=e=>{const b=e.target.closest('button[data-step]');if(!b)return;const f=inputs().at(-1);f.value=+f.value+Number(b.dataset.step);refresh();show()};
 $('families').onsubmit=e=>{e.preventDefault();show()};
 $('qInputs').oninput=refresh;
 $('quickDemo').onclick=()=>{inputs().forEach((f,i)=>f.value=guides[topic][2][i]);refresh();show()};
 $('quickClear').onclick=()=>{setup(topic);inputs()[0].focus()};
 $('toggleCheck').onclick=()=>{const v=$('convertYear');v.hidden=!v.hidden;$('toggleCheck').setAttribute('aria-expanded',!v.hidden)};
 $('lookup').max=Lich.now().iso;
 $('lookup').oninput=()=>{
   const iso=$('lookup').value;
   if(!iso||iso<'1900-01-01'||iso>Lich.now().iso){$('lookupResult').textContent='Chọn ngày từ 01/01/1900 đến hôm nay.';return}
   const l=Lich.lunar(...iso.split('-').map(Number));
   $('lookupResult').textContent='Âm lịch '+l.day+'/'+l.month+(l.leap?' nhuận':'')+' · '+l.yearName+'. Hãy nhập năm '+l.year+' ở ô phía trên.';
 };
 addEventListener('pagehide',()=>setup(0));setup(0);
})();

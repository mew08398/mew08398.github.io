'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const nav=[...$('moneyNav').querySelectorAll('button')];
 function choose(id){
  for(const b of nav){
   const active=b.dataset.panel===id;
   b.setAttribute('aria-pressed',active);
   $(b.dataset.panel).hidden=!active;
  }
 }
 for(const b of nav)b.onclick=()=>choose(b.dataset.panel);
 for(const b of $('moneyBox').querySelectorAll('[data-go]'))b.onclick=()=>{
  const id=b.dataset.go;choose(id);nav.find(btn=>btn.dataset.panel===id).focus({preventScroll:true});
  $('moneyNav').scrollIntoView({block:'start'});
 };
 const fields=[
 ['Phân tích và báo cáo kinh doanh','Làm bảng theo dõi doanh thu cho cửa hàng','nhân viên báo cáo, phân tích kinh doanh, sales admin','làm một bảng theo dõi doanh thu, chi phí và đơn hoàn bằng dữ liệu giả','Excel, Power Query và cách đối chiếu tổng trước khi gửi','đo thời gian lập báo cáo và số chênh lệch phát hiện được','chủ tiệm đang cộng đơn từ nhiều bảng','bảng một trang có bộ lọc theo tuần','tự làm mới báo cáo khi thêm một tệp mới'],
 ['Chăm sóc khách hàng đa kênh','Soạn bộ trả lời và theo dõi khách cho cửa hàng','chăm sóc khách hàng, tư vấn bán hàng, vận hành CRM','viết câu trả lời cho 5 tình huống đổi trả, giao trễ và hỏi giá','lắng nghe, phân loại yêu cầu và ghi nhận lịch hẹn','đo số câu hỏi được xử lý đúng mà không phải hỏi lại','cửa hàng thường xuyên bỏ lỡ tin nhắn','bảng câu hỏi thường gặp và lịch phản hồi','phân nhóm yêu cầu và báo cáo nguyên nhân khách chưa mua'],
 ['Sản xuất nội dung thương mại điện tử','Quay video giới thiệu sản phẩm bằng điện thoại','biên tập video ngắn, sáng tạo nội dung, vận hành livestream','quay một đoạn hướng dẫn dùng món đồ có sẵn, với hai cách mở đầu','quay đủ sáng, dựng phụ đề, viết đúng công dụng và kiểm tra bản quyền','theo dõi số người hỏi thông tin thật, ngoài lượt xem','hộ kinh doanh chưa có video hướng dẫn','một video ngắn có phụ đề và ảnh bìa','lập kịch bản quay cả loạt và thử hai cách giới thiệu'],
 ['Đào tạo kỹ năng số','Kèm thực hành Excel hoặc công cụ AI cơ bản','đào tạo nội bộ, hướng dẫn phần mềm, hỗ trợ triển khai','ghi lại cách giải một việc hay gặp, như lọc tên trùng trong bảng tính','chia thao tác thành bước nhỏ và kiểm chứng kết quả AI','xem người học tự làm được mấy bước mà không cần nhắc','người mới đi làm cần xử lý bảng tính','một bài thực hành có tệp mẫu và đáp án','tổ chức buổi học thử rồi sửa bài theo lỗi thường gặp'],
 ['Điều phối đơn hàng và tồn kho','Đối soát đơn theo tuần cho người bán online','điều phối giao hàng, quản lý tồn kho, vận hành sàn','dựng bảng 20 đơn giả, có giao thiếu, hoàn hàng và chậm thanh toán','mã đơn, đối chiếu tồn và cách ghi nhận ngoại lệ','đếm đơn lệch đã phát hiện và thời gian xử lý','người bán qua nhiều kênh','một bảng gồm đơn giao, đơn hoàn và tiền thực về','lập quy trình đối chiếu tồn và ba tình huống bất thường'],
 ['Trợ lý vận hành','Chuẩn hóa thông tin sản phẩm cho cửa hàng nhỏ','trợ lý kinh doanh, hỗ trợ vận hành, nhập liệu sản phẩm','chọn 5 đồ dùng tại nhà, ghi tên, thông số và chụp ảnh bằng điện thoại','nhập liệu nhất quán, kiểm tra thông tin và diễn đạt ngắn gọn','nhờ một người tìm đúng món chỉ dựa vào thông tin bạn chuẩn bị','cửa hàng có nội dung sản phẩm chưa đồng nhất','một danh mục nhỏ có ảnh và bảng thông số','thử thêm một video và một bảng đối soát rồi so xem việc nào hợp mình hơn']
 ];
 const demand=[
 'Tìm các tin có yêu cầu gộp dữ liệu, đối soát hoặc tự động hóa báo cáo. Hỏi cửa hàng đang mất mấy giờ mỗi tuần để chốt số.',
 'Xem các cửa hàng bán trên nhiều kênh có cần người trực theo ca hay xử lý đổi trả. Hỏi họ hay bỏ lỡ tin nhắn vào giờ nào.',
 'Phân biệt nhu cầu quay một lần với nhu cầu ra video đều mỗi tuần. Hỏi khách muốn có thêm đơn, thêm người hỏi hay chỉ cần giới thiệu cách dùng.',
 'Tìm những thao tác nhiều người đang hỏi lại trong nhóm nghề. Cho một người học thử rồi xem họ có tự làm được trên ví dụ khác không.',
 'Tìm các tin nhắc đến đối soát tiền thu hộ, đơn hoàn hoặc tồn kho lệch. Hỏi người bán khâu nào thường phải dò từng đơn bằng tay.',
 'Đọc vài tin trợ lý và vận hành sàn, ghi lại việc lặp lại nhiều nhất. Thử làm trong một giờ rồi so độ chính xác và mức hứng thú.'
 ];
 const adjacent=[4,2,1,0,0,1];
 function career(){
  const i=+$('skill').value,side=$('aim').value==='side',hours=+$('hours').value,cap=+$('capital').value;
  const [role,gig,keywords,trial,learn,check,client,small,large]=fields[i];
  const scope=hours===2?'Chỉ làm một bản mẫu gọn. Chia hai buổi, mỗi buổi một giờ.':hours===5?'Dành 2 giờ học, 2 giờ thực hành và 1 giờ xin phản hồi mỗi tuần.':'Dành 3 giờ học, 5 giờ thực hành và 2 giờ tìm cơ hội. Có thể '+large+'.';
  const fund=cap===0?'Dùng thiết bị đang có và bài học miễn phí. Nếu thiếu công cụ, mượn hoặc thử bản miễn phí trước.':(cap===500?'Giữ chi phí thử dưới 500.000 đồng. Chỉ trả cho hạng mục đã biết rõ như đi lại hoặc in mẫu.':'Giới hạn 2 triệu đồng. Thử với khoản nhỏ trước, giữ phần còn lại cho tới khi có khách hoặc yêu cầu nghề nghiệp cụ thể.');
  $('paths').innerHTML='<div class="moneyFocus"><small>HƯỚNG THỬ SỨC · '+hours+' GIỜ/TUẦN</small><h3>'+(side?gig:role)+'</h3><p>'+(side?'Khách có thể hỏi thử là '+client+'. Bắt đầu bằng '+small+'.':'Từ khóa tìm việc trên trang tuyển dụng của doanh nghiệp gồm '+keywords+'.')+'</p><p><b>Dấu hiệu cần tìm</b> · '+demand[i]+'</p><p><b>Kỹ năng cần rèn</b> · '+learn+'.</p><p><b>Phương án khác</b> · '+fields[adjacent[i]][side?1:0]+'.</p></div><p>'+scope+' '+fund+'</p>';
  const weeks=[
    side?'Trao đổi với 3 khách hàng tiềm năng. Hỏi lần gần nhất họ gặp vướng mắc, cách họ đang giải quyết và khoản họ sẵn sàng trả.':'Đọc 10 tin tuyển gần đây theo từ khóa trên. Đánh dấu kỹ năng xuất hiện nhiều lần, yêu cầu kinh nghiệm và lịch làm việc phù hợp gia đình.',
    'Dùng dữ liệu tự tạo để '+trial+'. Đầu ra là '+small+'.',
    side?'Gửi mẫu cho một người có nhu cầu. Thống nhất giá, hạn bàn giao, số lần sửa và cách thanh toán trước khi nhận việc.':'Đưa bản mẫu vào hồ sơ kèm cách bạn kiểm tra chất lượng. Thử ứng tuyển 2 vị trí phù hợp hoặc đề xuất một cải tiến tại nơi làm việc.',
    'Tự đánh giá bằng cách '+check+'. '+(side?'Đối chiếu tiền thực thu, chi phí và giờ đã bỏ ra trước khi nhận thêm đơn.':'So phản hồi thực tế với yêu cầu công việc. Chọn một kỹ năng còn thiếu để học tiếp, tránh nghỉ việc chỉ vì thấy một ngành đang được chú ý.')
  ];
  weeks.push(side?'Quyết định có nhận tiếp hay đổi hướng. So tiền còn lại mỗi giờ với mức tối thiểu bạn đặt ra và xem lịch làm có ảnh hưởng gia đình không. Nếu chưa có khách trả tiền, thử hỏi nhóm khách khác trước khi chi thêm.':'Chốt một hướng cho tháng tới dựa trên phản hồi và số vị trí thực sự phù hợp. Nếu ít nơi tuyển, kiểm tra phương án khác ở trên bằng cùng cách làm.');
  $('road').innerHTML=weeks.map((step,j)=>'<li><b>'+(j===4?'Ngày 29–30':'Tuần '+(j+1))+'</b> · '+step+'</li>').join('');
 }
 const filters=['skill','aim','hours','capital'];
 for(const id of filters)$(id).onchange=career;
 career();

 const fmt=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:0});
 const vnd=n=>fmt.format(Math.round(n))+' đ';
 const number=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:2});
 const box=(title,val,info,alert=false)=>'<div class="cash'+(alert?' short':'')+'"><span>'+title+'</span><strong>'+val+'</strong><p>'+info+'</p></div>';
 const info=p=>'<p class="findings">'+p+'</p>';
 const comparison=(revenue,cost,hours)=>({net:revenue-cost,hour:(revenue-cost)/hours});
 function work([a,b,c,d,e,f]){
  const left=comparison(a,b,c),right=comparison(d,e,f);
  function one(name,x){return box('Việc '+name+' · Sau chi phí',vnd(x.net),vnd(x.hour)+'/giờ'+(x.net<0?' · Đang lỗ':''),x.net<0)}
  const note=(left.net<=0&&right.net<=0)?'Cả hai phương án đều chưa tạo thu nhập dương. Kiểm tra lại giá và chi phí trước khi nhận thêm việc.':
   (Math.round(left.hour)===Math.round(right.hour)?'Hai phương án mang về số tiền tương đương mỗi giờ.':'Việc '+(left.hour>right.hour?'A':'B')+' cao hơn khoảng '+vnd(Math.abs(left.hour-right.hour))+' mỗi giờ.')+
   (left.net===right.net?' Thu nhập tháng bằng nhau.':' Việc '+(left.net>right.net?'A':'B')+' đem về nhiều hơn '+vnd(Math.abs(left.net-right.net))+' mỗi tháng.')+
   (c===f?'':' Việc '+(c<f?'A':'B')+' cần ít hơn '+number(Math.abs(c-f))+' giờ mỗi tháng.');
  return one('A',left)+one('B',right)+info(note);
 }
 const remaining=([income,basic,debt,other,annual])=>income-basic-debt-other-Math.ceil(annual/12);
 function budget(vals){
  const [income,basic,debt,other,annual]=vals,spare=remaining(vals),reserve=Math.ceil(annual/12);
  const note=spare<0?(other>=-spare?'Nếu giảm được '+vnd(-spare)+' trong khoản linh hoạt, ngân sách sẽ vừa đủ cân bằng.':'Dù tạm bỏ toàn bộ chi linh hoạt vẫn thiếu '+vnd(-spare-other)+'. Rà soát chi bắt buộc, lịch đến hạn và nguồn thu. Chủ động trao đổi với bên cho vay nếu có nguy cơ trễ hạn.'):spare===0?'Thu vừa đủ chi. Hãy chọn một khoản nhỏ có thể giảm để bắt đầu quỹ dự phòng.':'Phần còn lại có thể dành cho nợ lãi cao, quỹ dự phòng và các mục tiêu chung. Đừng tính lại phần trích cho khoản chi năm.';
  return box('Tổng chi và trích trước',vnd(income-spare),'Trong đó dành '+vnd(reserve)+'/tháng cho chi phí cả năm.')+
    box(spare<0?'Thiếu mỗi tháng':'Còn lại mỗi tháng',vnd(Math.abs(spare)),income?'Tổng chi chiếm '+number((income-spare)*100/income)+'% thu nhập.':'Chưa có thu nhập tháng này.',spare<0)+info(note);
 }
 function saving([goal,saved,n,capacity]){
  const gap=Math.max(goal-saved,0),per=Math.ceil(gap/n),short=Math.max(0,per-capacity);
  return box('Còn cần tích lũy',vnd(gap),'Đã có '+number(saved/goal*100)+'% mục tiêu.')+
    box('Cần góp mỗi tháng',vnd(per),'Trong '+n+' tháng, làm tròn lên đến đồng.',short>0)+
    info(!gap?'Bạn đã đủ số tiền mục tiêu.':!capacity?'Hiện chưa có khoản góp đều. Hãy kiểm tra ngân sách trước khi chốt thời hạn.':(short?'Thiếu '+vnd(short)+'/tháng so với kế hoạch. ':'Khoản góp dự kiến đủ theo kế hoạch. ')+'Nếu góp đều '+vnd(capacity)+'/tháng, cần khoảng '+fmt.format(Math.ceil(gap/capacity))+' tháng.');
 }
 function project(initial,monthly,months,rate){
  if(!rate)return initial+monthly*months;
  const growth=Math.log1p(rate/100)/12;
  return initial*Math.exp(growth*months)+monthly*Math.expm1(growth*months)/Math.expm1(growth);
 }
 function invest([initial,monthly,years,a,b]){
  const months=years*12,base=initial+monthly*months;
  const one=(title,r)=>{
   const end=project(initial,monthly,months,r);
   if(end>Number.MAX_SAFE_INTEGER)return box(title,'Vượt giới hạn','Hãy giảm số năm hoặc tỷ suất để tính theo đồng.',true);
   const diff=Math.round(end)-base;
   return box(title+' · '+number(r)+'%/năm',vnd(end),diff===0?'Bằng tổng vốn góp.':(diff<0?'Thấp hơn ':'Cao hơn ')+vnd(Math.abs(diff))+' so với vốn góp.',diff<0);
  };
  return one('Kịch bản A',a)+one('Kịch bản B',b)+info('Tổng vốn góp trong '+years+' năm là '+vnd(base)+'. Không có khoản nào đảm bảo đạt các mức sinh lời giả định này.');
 }
 // Số tiền nguyên đồng, chấp nhận dấu chấm phân nhóm. Giờ và tỷ suất có thể nhập số thập phân.
 function parse(raw,kind){
   const s=raw.trim();
   if(kind==='money'){
    if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(s))return null;
    const n=Number(s.replaceAll('.',''));return n<=1e12?n:null;
   }
   if(!/^-?\d+(?:[.,]\d{1,2})?$/.test(s))return null;
   const n=Number(s.replace(',','.'));
   if(kind==='hours')return n>=0.01&&n<=744?n:null;
   if(kind==='rate')return n>=-99&&n<=100?n:null;
   return Number.isInteger(n)&&n>=1&&n<=(kind==='years'?50:600)?n:null;
 }
 const limits={money:'Nhập số đồng nguyên từ 0 đến 1.000 tỷ. Ví dụ 2.500.000.',hours:'Nhập số giờ lớn hơn 0 đến 744.',rate:'Nhập từ −99 đến 100, tối đa 2 chữ số thập phân.',years:'Nhập từ 1 đến 50 năm tròn.',months:'Nhập từ 1 đến 600 tháng tròn.'};
 let copied=false;
 function calc(id,definitions,render){
   const root=$(id),result=id+'Result';
   root.innerHTML='<div class="calcGrid">'+definitions.map(([label,,type='money'],i)=>'<label>'+label+'<input autocomplete="off" type="text" maxlength="20" id="'+id+i+'" spellcheck="false" inputmode="'+(type==='rate'?'text':type==='hours'?'decimal':'numeric')+'" aria-describedby="'+result+'"></label>').join('')+'</div>'+
    '<div class="tools"><button type="button" class="example">Thử số mẫu</button><button type="button" class="erase">Xóa số liệu</button><small>Mẫu minh họa, có thể sửa từng ô.</small></div><div id="'+result+'" class="cashGrid" role="status"></div>';
   const inputs=definitions.map((_,i)=>$(id+i)),output=$(result);
   function read(){
    const data=inputs.map((field,i)=>parse(field.value,definitions[i][2]||'money'));
    return data.includes(null)?null:data;
   }
   function update(){
    if(id==='budgetCalc'&&copied){
     copied=false;
     $('saveCalc3').value='';
     goal.update();
     $('bringMsg').textContent='Ngân sách đã thay đổi. Bấm lại để lấy số dư mới.';
    }
    const vals=read();let error='';
    inputs.forEach((field,i)=>{
      const [label,,type='money']=definitions[i],invalid=!!field.value.trim()&&parse(field.value,type)===null;
      if(invalid&&!error)error=label+' · '+limits[type];
      field.setAttribute('aria-invalid',invalid);
    });
    if(!vals){output.textContent=error||'Điền đủ các ô để xem kết quả. Nếu không có khoản tiền nào, nhập 0.';return}
    if(id==='saveCalc'&&vals[0]===0){output.textContent='Mục tiêu cần lớn hơn 0 đồng.';return}
    output.innerHTML=render(vals);
   }
   const fill=sample=>{
    if(id==='saveCalc'){copied=false;$('bringMsg').textContent=''}
    inputs.forEach((field,i)=>{field.value=sample?fmt.format(definitions[i][1]):''});
    update();
   };
   inputs.forEach((field,i)=>{
     field.oninput=()=>{
       if(id==='saveCalc'&&i===3){copied=false;$('bringMsg').textContent=''}
       update();
     };
     field.onblur=()=>{
      if((definitions[i][2]||'money')!=='money')return;
      const n=parse(field.value,'money');if(n!==null)field.value=fmt.format(n);
     };
     field.onfocus=()=>{if((definitions[i][2]||'money')==='money'&&parse(field.value,'money')!==null)field.value=field.value.replaceAll('.','')};
   });
   root.querySelector('.example').onclick=()=>{fill(true);output.scrollIntoView({block:'nearest'})};
   root.querySelector('.erase').onclick=()=>{fill(false);inputs[0].focus()};
   fill(false);return {inputs,read,update,fill};
 }
 const jobs=calc('workCalc',[['A · Thực thu (đ)',4000000],['A · Tổng chi (đ)',1000000],['A · Số giờ',40,'hours'],['B · Thực thu (đ)',3200000],['B · Tổng chi (đ)',500000],['B · Số giờ',20,'hours']],work);
 const plan=calc('budgetCalc',[['Thu nhập tháng (đ)',30000000],['Chi thiết yếu (đ)',15000000],['Trả nợ tháng (đ)',3000000],['Chi linh hoạt (đ)',4000000],['Khoản chi cả năm chưa tính ở trên (đ)',24000000]],budget);
 const goal=calc('saveCalc',[['Mục tiêu (đ)',60000000],['Đã có (đ)',12000000],['Thời hạn (tháng)',12,'months'],['Có thể góp mỗi tháng (đ)',3000000]],saving);
 const risk=calc('investCalc',[['Vốn ban đầu (đ)',10000000],['Góp hằng tháng (đ)',1000000],['Số năm',5,'years'],['A · Tỷ suất năm (%)',-3,'rate'],['B · Tỷ suất năm (%)',5,'rate']],invest);
 $('bring').onclick=()=>{
  const data=plan.read();
  if(!data){$('bringMsg').textContent='Hãy điền đủ số liệu ở mục Chi tiêu trước.';return}
  const spare=remaining(data);copied=true;goal.inputs[3].value=fmt.format(Math.max(0,spare));goal.update();
  $('bringMsg').textContent=spare>0?'Đã điền toàn bộ số dư để thử. Hãy giảm mức góp nếu bạn còn mục tiêu khác.':'Ngân sách chưa dư. Đã đặt khoản góp bằng 0 đồng.';
 };
 addEventListener('pagehide',()=>{
  for(const tool of [jobs,plan,goal,risk])tool.fill(false);
  $('bringMsg').textContent='';
  filters.forEach(id=>$(id).selectedIndex=0);career();
 });
})();

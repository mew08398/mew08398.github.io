// Tạo dự án gắn với bảng Mew VIP. Tệp độc lập với Apps Script của trang báo cáo.
const MEW_PROPERTY = 'properties/571984901';
function caiDatMew() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book || !book.getSheetByName('Sự kiện') || !book.getSheetByName('Điều phối')) throw Error('Hãy mở Apps Script từ bảng Mew VIP.');
  const props = PropertiesService.getScriptProperties();
  props.setProperty('MEW_BOOK', book.getId());
  if (!props.getProperty('MEW_SECRET')) props.setProperty('MEW_SECRET',Utilities.getUuid()+Utilities.getUuid());
  let state='Đã kết nối GA4';
  try { if (!mewRank_().length) state='GA4 chưa có lượt xem phù hợp'; }
  catch(e) { state='Chưa đọc được GA4. Kiểm tra dịch vụ Analytics Data và quyền xem.'; }
  book.toast(state,'Mew',10);
  onOpen();
}
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Mew').addItem('Lấy mã Google','maGoogle').addToUi();
}
function maGoogle() {
  const props=PropertiesService.getScriptProperties(), book=SpreadsheetApp.getActiveSpreadsheet();
  const owner=book.getOwner();
  if (!owner || owner.getEmail()!==Session.getEffectiveUser().getEmail()) throw Error('Dành cho chủ bảng.');
  const url=ScriptApp.getService().getUrl(), key=props.getProperty('MEW_SECRET');
  if (!key || !url || !url.endsWith('/exec')) throw Error('Chạy caiDatMew và triển khai ứng dụng web trước.');
  const code=Utilities.base64Encode(JSON.stringify({url:url,key:key}));
  const html=HtmlService.createHtmlOutput('<p>Chỉ dán mã này vào GitHub Actions Secret <b>MEW_GOOGLE</b>. Không gửi qua trò chuyện.</p><textarea readonly style="width:98%;height:95px" onclick="this.select()">'+code+'</textarea>');
  SpreadsheetApp.getUi().showModalDialog(html,'Mã riêng cho GitHub');
}
function mewRank_() {
  const paths={'/':'dulich','/su-kien/':'dulich','/cam-nang/':'dulich','/en/':'dulich','/en/events/':'dulich','/en/guide/':'dulich',
    '/di-lai/':'dilai','/en/getting-around/':'dilai','/xu-huong/':'vanhoa','/mew-ai/':'ai'};
  const result=AnalyticsData.Properties.runReport({
    dateRanges:[{startDate:'28daysAgo',endDate:'yesterday'},{startDate:'7daysAgo',endDate:'yesterday'},{startDate:'14daysAgo',endDate:'8daysAgo'}],
    dimensions:[{name:'pagePath'}],metrics:[{name:'screenPageViews'}],
    dimensionFilter:{filter:{fieldName:'hostName',stringFilter:{matchType:'EXACT',value:'mew08398.github.io'}}},
    limit:1000
  },MEW_PROPERTY);
  const groups={ai:[0,0,0],dulich:[0,0,0],vanhoa:[0,0,0],dilai:[0,0,0]};
  (result.rows||[]).forEach(row=>{
    const g=paths[row.dimensionValues[0].value.replace(/index\.html$/,'')];
    const i=Number((row.dimensionValues[1]||{value:'date_range_0'}).value.split('_').pop());
    if (groups[g] && i>=0 && i<3) groups[g][i]+=Number(row.metricValues[0].value);
  });
  const delta=g=>groups[g][1]-groups[g][2];
  return Object.keys(groups).some(g=>groups[g][0]>0)?Object.keys(groups).sort((a,b)=>groups[b][0]-groups[a][0]||delta(b)-delta(a)):[];
}
function doPost(e) {
  const reply=x=>ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);
  try {
    const req=JSON.parse(e.postData.contents), props=PropertiesService.getScriptProperties(),secret=props.getProperty('MEW_SECRET');
    if (!secret || req.key!==secret) return reply({ok:false});
    if (req.action==='rank')return reply({ok:true,order:mewRank_()});
    if (req.action!=='calendar')return reply({ok:false});
    const b=SpreadsheetApp.openById(props.getProperty('MEW_BOOK'));
    const tab=b.getSheetByName('Sự kiện'), control=b.getSheetByName('Điều phối');
    if (control.getRange('B9').getDisplayValue()!=='Sẵn sàng')return reply({ok:true,paused:true});
    const last=tab.getLastRow();
    if(last<2||last>2001) return reply({ok:false});
    const ranges=[tab.getRange(1,1,last,10),control.getRange('A1:B19')];
    const values=ranges.map(r=>r.getDisplayValues());
    if(values[1][8][1]!=='Sẵn sàng')return reply({ok:true,paused:true});
    return reply({ok:true,rows:values[0],control:values[1]});
  } catch (err) {return reply({ok:false});}
}

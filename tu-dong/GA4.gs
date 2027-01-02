// Dự án Apps Script riêng. Không truy cập Drive hoặc bảng tính.
const MEW_PROPERTY = 'properties/571984901';
function caiDatGA4() {
  const props=PropertiesService.getScriptProperties();
  const url=ScriptApp.getService().getUrl();
  const order=mewRank_();
  if(!props.getProperty('MEW_SECRET'))props.setProperty('MEW_SECRET',Utilities.getUuid()+Utilities.getUuid());
  if(!url||!url.endsWith('/exec'))throw Error('Triển khai ứng dụng web rồi chạy lại caiDatGA4.');
  console.log(order.length?'Đã đọc GA4.':'Chưa có lượt xem phù hợp.');
  console.log('Đặt MEW_GA_URL trong GitHub Actions Secrets bằng địa chỉ triển khai ứng dụng web. Lấy MEW_SECRET trong Thuộc tính tập lệnh và lưu riêng dưới tên MEW_GA_TOKEN.');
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
    return reply({ok:false});
  } catch (err) {return reply({ok:false});}
}

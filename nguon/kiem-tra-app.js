// Kiểm tra phần cài như app và xem khi mất mạng: node nguon/kiem-tra-app.js   (thoát mã 1 nếu có lỗi). kiem-tra.js của trang sự kiện cũng gọi tệp này.
const fs=require('fs'),path=require('path'),h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
module.exports=()=>{const loi=[],co=f=>fs.existsSync(f),doc=f=>co(f)?fs.readFileSync(f,'utf8'):'';
 const trang=[];const di=d=>{for(const x of fs.readdirSync(d||'.',{withFileTypes:true})){const p=d?d+'/'+x.name:x.name;if(x.name[0]==='.'||p==='bao-cao'||p==='node_modules')continue;if(x.isDirectory())di(p);else if(x.name==='index.html')trang.push(p)}};di('');
 const sw=doc('sw.js'),mew=doc('nguon/mew.js');
 if(!sw)loi.push('thiếu sw.js. Không được xóa tệp này, kể cả khi muốn tắt: máy đã lưu sẽ giữ phần cũ mãi. Muốn tắt thì đổi BAT thành false');
 else{if(!/^const BAT=(true|false);$/m.test(sw))loi.push('sw.js: mất công tắc BAT');try{new(require('vm').Script)(sw)}catch(e){loi.push('sw.js: '+e.message)}
  if(!/bao-cao/.test((/const BO=.*/.exec(sw)||[''])[0]))loi.push('sw.js: BO phải có /bao-cao/');
  for(const m of((/const CHINH=\{(.*?)\};/.exec(sw)||[])[1]||'').matchAll(/'(\/[^']*)'/g))if(!co('.'+m[1]+'index.html'))loi.push('sw.js: CHINH có trang không tồn tại '+m[1])}
 for(const f of['ngoai-tuyen.js','ngoai-tuyen.css','mat-mang.html'])if(!co(f))loi.push('thiếu '+f);
 if(!/^document\.head\.append\(.*'\/ngoai-tuyen\.js'/m.test(mew)||!/beforeinstallprompt/.test(mew))loi.push('nguon/mew.js: mất đoạn gọi /ngoai-tuyen.js ở đầu tệp, lấy lại từ lịch sử git');
 if(co('mat-mang.html')&&doc('mat-mang.html')!==require('./mat-mang.js').html())loi.push('mat-mang.html cũ hơn cam-nang.json: chạy node nguon/build.js');
 for(const f of['manifest.webmanifest','en/manifest.webmanifest'])try{const m=JSON.parse(doc(f));if(m.display!=='standalone'||!m.start_url||!m.icons.every(i=>co('.'+i.src)))loi.push(f+': cần display standalone, start_url và hình có thật')}catch(e){loi.push(f+': '+e.message)}
 for(const t of trang){const s=doc(t),goc=path.dirname(t);if(/http-equiv="refresh"/i.test(s))continue;
  if(!/src="[^"]*(nguon\/mew|\/ngoai-tuyen)\.js/.test(s))loi.push(t+': thiếu <script src="/nguon/mew.js" defer></script>, nên trang không báo mất mạng và không có lời mời cài');
  if(!/rel="manifest"/.test(s))loi.push(t+': thiếu <link rel="manifest" href="/manifest.webmanifest">');
  const c=/http-equiv="Content-Security-Policy"\s+content="([^"]*)"/i.exec(s);
  if(c)for(const[k,...thay]of[['manifest-src'],['worker-src','child-src','script-src'],['script-src'],['style-src'],['img-src'],['font-src']]){const g=x=>(new RegExp('(?:^|;)\\s*'+x+'\\s+([^;]*)').exec(c[1])||[])[1],v=[k,...thay,'default-src'].map(g).find(Boolean);if(v&&!/'self'/.test(v))loi.push(t+": Content-Security-Policy cần "+k+" 'self'")}
  // Mã phiên bản lệch thì người mất mạng dùng phải tệp cũ, người có mạng phải tải lại
  for(const m of s.matchAll(/(?:src|href)="([^"?:]+\.(?:js|css))\?v=([0-9a-f]{8})"/g)){const f=m[1][0]==='/'?m[1].slice(1):path.join(goc,m[1]);if(!co(f))loi.push(t+': không có tệp '+f);else if(h(f)!==m[2])loi.push(t+': mã phiên bản của '+f+' đã cũ, chạy lại build.js (trang viết tay: đổi thành '+h(f)+')')}}
 return loi};
if(require.main===module){const l=module.exports();if(l.length){console.error(l.join('\n'));process.exit(1)}console.log('OK, phần cài như app và xem khi mất mạng')}

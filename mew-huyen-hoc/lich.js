'use strict';
// Lịch Việt Nam theo ngày dân sự UTC+7. Sóc và kinh độ Mặt Trời xấp xỉ theo Meeus.
// Quy tắc tháng 11 và tháng nhuận: https://www.xemamlich.uhm.vn/calrules.html
const Lich=(()=>{
 const chi='Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
 const can='Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' ');
 const than='Thanh Long|Minh Đường|Thiên Hình|Chu Tước|Kim Quỹ|Kim Đường|Bạch Hổ|Ngọc Đường|Thiên Lao|Huyền Vũ|Tư Mệnh|Câu Trần'.split('|');
 const nap='Hải Trung Kim|Lư Trung Hỏa|Đại Lâm Mộc|Lộ Bàng Thổ|Kiếm Phong Kim|Sơn Đầu Hỏa|Giản Hạ Thủy|Thành Đầu Thổ|Bạch Lạp Kim|Dương Liễu Mộc|Tuyền Trung Thủy|Ốc Thượng Thổ|Tích Lịch Hỏa|Tùng Bách Mộc|Trường Lưu Thủy|Sa Trung Kim|Sơn Hạ Hỏa|Bình Địa Mộc|Bích Thượng Thổ|Kim Bạch Kim|Phú Đăng Hỏa|Thiên Hà Thủy|Đại Trạch Thổ|Thoa Xuyến Kim|Tang Đố Mộc|Đại Khê Thủy|Sa Trung Thổ|Thiên Thượng Hỏa|Thạch Lựu Mộc|Đại Hải Thủy'.split('|');
 const mod=(n,b)=>(n%b+b)%b, sin=x=>Math.sin(x*Math.PI/180);
 const jd=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/86400000)+2440588;
 const start=2451550.09765, period=29.530588853;
 const moons=new Map();
 function moon(k){
   if(moons.has(k))return moons.get(k);
   const t=k/1236.85,q=t*t,c=q*t,e=1-.002516*t-.0000074*q;
   const m=2.5534+29.1053567*k-.0000014*q-.00000011*c;
   const p=201.5643+385.81693528*k+.0107582*q+.00001238*c-.000000058*q*q;
   const f=160.7108+390.67050284*k-.0016118*q-.00000227*c+.000000011*q*q;
   const o=124.7746-1.5637558*k+.0020672*q+.00000215*c;
   const terms=[
   [-.40720,p],[.17241*e,m],[.01608,2*p],[.01039,2*f],[.00739*e,p-m],[-.00514*e,p+m],
   [.00208*e*e,2*m],[-.00111,p-2*f],[-.00057,p+2*f],[.00056*e,2*p+m],[-.00042,3*p],
   [.00042*e,m+2*f],[.00038*e,m-2*f],[-.00024*e,2*p-m],[-.00017,o],[-.00007,p+2*m],
   [.00004,2*p-2*f],[.00004,3*m],[.00003,p+m-2*f],[.00003,2*p+2*f],[-.00003,p+m+2*f],
   [.00003,p-m+2*f],[-.00002,p-m-2*f],[-.00002,3*p+m],[.00002,4*p],
   [.000325,299.77+.107408*k-.009173*q],[.000165,251.88+.016321*k],[.000164,251.83+26.651886*k],
   [.000126,349.42+36.412478*k],[.000110,84.66+18.206239*k],[.000062,141.74+53.303771*k],
   [.000060,207.14+2.453732*k],[.000056,154.84+7.306860*k],[.000047,34.52+27.261239*k],
   [.000042,207.19+.121824*k],[.000040,291.34+1.844379*k],[.000037,161.72+24.198154*k],
   [.000035,239.56+25.513099*k],[.000023,331.55+3.592518*k]];
   const tt=start+period*k+.0001337*q-.00000015*c+.00000000073*q*q+terms.reduce((v,[a,b])=>v+a*sin(b),0);
   const year=2000+100*t;
   const dt=year<1920?-3+(year-1900)*1.2:year<1950?21+.25*(year-1920):year<2000?27+.75*(year-1950):year<2030?64+.22*(year-2000):69+.92*(year-2030);
   const day=Math.floor(tt+.5+7/24-dt/86400);
   moons.set(k,day);return day;
 }
 function sector(day){
   const t=(day-2451545-.5-7/24)/36525;
   const g=357.52911+t*(35999.05029-.0001537*t);
   const longitude=280.46646+t*(36000.76983+.0003032*t)+(1.914602-.004817*t-.000014*t*t)*sin(g)+(.019993-.000101*t)*sin(2*g)+.000289*sin(3*g)-.00569-.00478*sin(125.04-1934.136*t);
   return Math.floor(mod(longitude,360)/30);
 }
 function lunation(day){
   let k=Math.floor((day-start)/period);
   while(moon(k)>day)k--;
   while(moon(k+1)<=day)k++;
   return k;
 }
 function winter(y){
   const k=lunation(jd(y,12,31));
   return sector(moon(k))>=9?k-1:k;
 }
 function lunar(y,m,d){
   const j=jd(y,m,d),k=lunation(j);
   const winterYear=k>=winter(y)?y:y-1;
   const first=winter(winterYear),last=winter(winterYear+1);
   let repeat=Infinity;
   if(last-first===13){
     for(let a=first+1;a<last;a++){
       if(sector(moon(a))===sector(moon(a+1))){repeat=a;break}
     }
   }
   const seq=k-first+11-(k>=repeat?1:0);
   const month=mod(seq-1,12)+1,year=winterYear+Number(seq>12);
   const order=mod(j+49,60),branch=order%12,cycle=mod(year-4,60);
   const luck=mod(branch-2*(month-1),12);
   const hours=chi.map((name,i)=>({name,good:[0,1,3,6,8,9].includes(mod(i-2*branch,12)),from:mod(i*2-1,24),to:i*2+1}));
   return {year,month,day:j-moon(k)+1,leap:k===repeat,yearName:can[cycle%10]+' '+chi[cycle%12],monthName:can[(year*12+month+3)%10]+' '+chi[(month+1)%12],
   dayName:can[order%10]+' '+chi[branch],good:[0,1,4,5,7,10].includes(luck),spirit:than[luck],nap:nap[Math.floor(cycle/2)],animal:cycle%12,hours};
 }
 const pad=n=>String(n).padStart(2,'0');
 const dateString=d=>d.toISOString().slice(0,10);
 function now(){const d=new Date(Date.now()+7*3600000);return {iso:dateString(d),hour:d.getUTCHours(),time:pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())}}
 function reduce(n,master=false){
   while(n>=10&&!(master&&[11,22,33].includes(n)))n=Array.from(String(n),Number).reduce((a,b)=>a+b,0);
   return n;
 }
 const sum=s=>[...s.replace(/\D/g,'')].reduce((a,b)=>a+Number(b),0);
 return {lunar,now,pad,chi,dateString,reduce,sum};
})();
if(typeof module!=='undefined')module.exports=Lich;

// Mail số liệu hằng tháng, chạy trên Google Apps Script của chủ trang, cùng dự án với may-chu.gs (README, phần "Thói quen người xem").
// Chạy hàm batMailThang một lần: gửi ngay số liệu tháng trước và bật lịch tự gửi vào ngày 3 hằng tháng, khoảng 6 tới 7 giờ sáng.
// Chỉ gửi cho chính chủ tài khoản đang chạy mã. Chỉ có số gộp của cả nhóm, không có số của từng người.
const MAIL_TAI_SAN = 'properties/571984901';
const MAIL_MUI_GIO = 'Asia/Ho_Chi_Minh';
const MAIL_TIEU_DE = 'Số liệu web Mèo Siêu Quậy'; // phần cố định của tiêu đề, theo sau là tháng, ví dụ 2026-12
const MAIL_NGAY = 3; // Google cần tới hai ngày để tính xong ngày cuối tháng

function batMailThang() {
  tatMailThang();
  ScriptApp.newTrigger('guiMailThang').timeBased().everyDays(1).atHour(6).inTimezone(MAIL_MUI_GIO).create();
  mailGui_(mailThang_(-1));
  console.log('Xong. Đã gửi số liệu tháng trước vào Gmail của bạn và bật lịch gửi hằng tháng.');
}

function tatMailThang() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'guiMailThang').forEach(t => ScriptApp.deleteTrigger(t));
}

// Lịch gọi hàm này mỗi sáng. Mỗi tháng chỉ gửi một lần; hôm nào lỗi thì sáng hôm sau tự gửi lại.
function guiMailThang() {
  const ngay = Number(Utilities.formatDate(new Date(), MAIL_MUI_GIO, 'd')), thang = mailThang_(-1);
  if (ngay < MAIL_NGAY || PropertiesService.getScriptProperties().getProperty('MAIL_DA_GUI') === thang) return;
  mailGui_(thang);
}

function mailGui_(thang) {
  const noiDung = mailNoiDung_(thang);
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: MAIL_TIEU_DE + ' ' + thang, body: noiDung, name: 'Mèo Siêu Quậy' });
  PropertiesService.getScriptProperties().setProperty('MAIL_DA_GUI', thang);
}

// Tháng dạng 2026-12, lệch k tháng so với tháng này hoặc so với tháng goc
function mailThang_(k, goc) {
  const [y, m] = (goc || Utilities.formatDate(new Date(), MAIL_MUI_GIO, 'yyyy-MM')).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + k, 1)).toISOString().slice(0, 7);
}

function mailCuoiThang_(t) {
  const [y, m] = t.split('-').map(Number);
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
}

// Bốn kỳ: tháng này, tháng trước, 3 tháng tới hết tháng này, 3 tháng trước đó
function mailKy_(t) {
  const ky = (ten, tu, den) => ({ name: ten, startDate: mailThang_(tu, t) + '-01', endDate: mailCuoiThang_(mailThang_(den, t)) });
  return [ky('thang', 0, 0), ky('truoc', -1, -1), ky('ba', -2, 0), ky('ba_truoc', -5, -3)];
}

// Hỏi Google Analytics một bảng. Trả về [{ten: [...], so: {thang: [...], truoc: [...], ba: [...], ba_truoc: [...]}}]
function mailBang_(ky, chieu, so, suKien) {
  const loc = [{ notExpression: { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'BEGINS_WITH', value: '/mew-ai/' } } } }];
  if (suKien) loc.push({ filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: suKien } } });
  const yc = { dateRanges: ky, dimensions: chieu.map(x => ({ name: x })), metrics: so.map(x => ({ name: x })), dimensionFilter: { andGroup: { expressions: loc } }, limit: 20000 };
  let r;
  try { r = AnalyticsData.Properties.runReport(yc, MAIL_TAI_SAN); }
  catch (e) { Utilities.sleep(5000); r = AnalyticsData.Properties.runReport(yc, MAIL_TAI_SAN); }
  const dau = (r.dimensionHeaders || []).map(x => x.name), vk = dau.indexOf('dateRange'), gom = {};
  (r.rows || []).forEach(x => {
    const d = x.dimensionValues.map(v => v.value), k = d[vk], ten = d.filter((_, i) => i !== vk), id = JSON.stringify(ten);
    gom[id] = gom[id] || { ten: ten, so: {} };
    gom[id].so[k] = x.metricValues.map(v => Number(v.value));
  });
  const ds = Object.values(gom);
  ds.forEach(x => ky.forEach(k => { x.so[k.name] = x.so[k.name] || so.map(() => 0); }));
  ds.sort((a, b) => b.so.ba[0] - a.so.ba[0] || b.so.ba_truoc[0] - a.so.ba_truoc[0]);
  ds.thieu = !!(r.metadata && (r.metadata.dataLossFromOtherRow || r.metadata.subjectToThresholding));
  return ds;
}

const MAIL_KY = ['thang', 'truoc', 'ba', 'ba_truoc'];
// Các loại bấm là nút của trang: cần đủ danh sách. Loại còn lại là tên nội dung, chỉ lấy 10 mục đầu
const MAIL_NUT = ['menu', 'mo', 'thanh-chinh', 'muc-luc', 'loi-vao', 'chan-trang', 'goi-y', 'gan-ban', 'lich', 'bo-loc', 'hoi-meo', 'ngon-ngu'];

function mailNoiDung_(thang) {
  const ky = mailKy_(thang), loi = [], chu = [];
  let duoc = 0;
  const sach = x => String(x).replace(/\s*[|\n\r]+\s*/g, ' ').trim() || '(trống)';
  // Một bảng hỏng thì ghi lại rồi đi tiếp, để mail vẫn có các bảng kia
  const lay = (ten, chieu, so, suKien) => {
    try { const d = mailBang_(ky, chieu, so, suKien); duoc++; if (d.thieu) loi.push(ten + ': Google gộp hoặc ẩn bớt dòng nhỏ'); return d; }
    catch (e) { console.error(ten, e); loi.push(ten + ': không lấy được (' + sach(e.message).slice(0, 200) + ')'); return null; }
  };
  const tron = x => Math.round(x * 10) / 10;
  // Mỗi dòng: tên | tháng này | tháng trước | 3 tháng | 3 tháng trước đó | (cột thêm)
  const bang = (ten, mota, ds, gioiHan, i, them, cachDoi) => {
    if (!ds) return;
    chu.push('', '[' + ten + '] ' + mota);
    if (!ds.length) chu.push('(chưa có số liệu)');
    ds.slice(0, gioiHan).forEach(x => chu.push(x.ten.map(sach).concat(MAIL_KY.map(k => tron((cachDoi || (v => v[i]))(x.so[k]))), them ? them.map(f => tron(f(x.so))) : []).join(' | ')));
    if (ds.length > gioiHan) chu.push('(còn ' + (ds.length - gioiHan) + ' dòng nhỏ hơn)');
  };
  const nguoi3 = s => s.ba[1];

  const TONG = [['activeUsers', 'nguoi-xem'], ['newUsers', 'nguoi-moi'], ['sessions', 'lan-ghe'], ['screenPageViews', 'luot-xem-trang'], ['engagementRate', 'phan-tram-o-lai'], ['averageSessionDuration', 'giay-moi-lan-ghe']];
  const tong = lay('TONG', [], TONG.map(x => x[0]));
  const t0 = tong && (tong[0] || { so: { thang: [0, 0, 0, 0, 0, 0], truoc: [0, 0, 0, 0, 0, 0], ba: [0, 0, 0, 0, 0, 0], ba_truoc: [0, 0, 0, 0, 0, 0] } });
  if (t0) bang('TONG', 'số chung', TONG.map((x, i) => ({ ten: [x[1]], so: Object.fromEntries(MAIL_KY.map(k => [k, [t0.so[k][i] * (x[0] === 'engagementRate' ? 100 : 1)]])) })), 9, 0);

  const may = lay('MAY', ['deviceCategory'], ['sessions', 'activeUsers']);
  bang('MAY', 'lần ghé theo loại máy, cột cuối: người trong 3 tháng', may, 5, 0, [nguoi3]);
  const trang = lay('TRANG', ['pagePath'], ['screenPageViews', 'activeUsers', 'userEngagementDuration']);
  bang('TRANG', 'lượt xem từng trang, hai cột cuối: người trong 3 tháng, số giây mỗi người xem', trang, 30, 0, [nguoi3, s => s.ba[1] ? s.ba[2] / s.ba[1] : 0]);
  bang('VAO-DAU', 'trang mở đầu tiên khi ghé, tính bằng lần ghé, cột cuối: phần trăm rời đi ngay trong 3 tháng', lay('VAO-DAU', ['landingPage'], ['sessions', 'bounceRate']), 20, 0, [s => s.ba[1] * 100]);
  bang('NGUON', 'khách tới từ đâu, tính bằng lần ghé, cột cuối: phần trăm ở lại xem trong 3 tháng', lay('NGUON', ['sessionDefaultChannelGroup', 'sessionSource'], ['sessions', 'engagementRate']), 20, 0, [s => s.ba[1] * 100]);
  const theoSo = ds => ds && ds.sort((a, b) => a.ten[0] - b.ten[0]);
  bang('GIO', 'lần ghé theo giờ Việt Nam', theoSo(lay('GIO', ['hour'], ['sessions'])), 24, 0);
  bang('THU', 'lần ghé theo thứ, 0 là Chủ nhật', theoSo(lay('THU', ['dayOfWeek'], ['sessions'])), 7, 0);
  bang('NGON-NGU-MAY', 'người xem theo ngôn ngữ của máy', lay('NGON-NGU-MAY', ['language'], ['activeUsers']), 10, 0);

  const phan = lay('PHAN', ['pagePath', 'contentId'], ['eventCount', 'activeUsers'], 'xem_phan');
  bang('PHAN', 'trang và phần được xem tới, mỗi lần mở trang tính một lượt, cột cuối: người trong 3 tháng. So với lượt xem ở [TRANG]', phan, 150, 0, [nguoi3]);
  const bam = lay('BAM', ['contentType', 'contentId'], ['eventCount', 'activeUsers'], 'select_content');
  if (bam) {
    bang('BAM-LOAI', 'tổng lượt bấm theo loại', Object.values(bam.reduce((o, x) => {
      const y = o[x.ten[0]] = o[x.ten[0]] || { ten: [x.ten[0]], so: { thang: [0], truoc: [0], ba: [0], ba_truoc: [0] } };
      MAIL_KY.forEach(k => { y.so[k][0] += x.so[k][0]; });
      return o;
    }, {})).sort((a, b) => b.so.ba[0] - a.so.ba[0]), 40, 0);
    bang('NUT', 'loại và tên nút được bấm, cột cuối: người trong 3 tháng. Nút không có trong bảng là chưa ai bấm', bam.filter(x => MAIL_NUT.indexOf(x.ten[0]) >= 0), 250, 0, [nguoi3]);
    const loai = bam.map(x => x.ten[0]).filter((x, i, a) => MAIL_NUT.indexOf(x) < 0 && a.indexOf(x) === i);
    bang('NOI-DUNG', '10 nội dung được bấm nhiều nhất mỗi loại, cột cuối: người trong 3 tháng', [].concat.apply([], loai.map(l => bam.filter(x => x.ten[0] === l).slice(0, 10))), 100, 0, [nguoi3]);
  }
  bang('CHIA-SE', 'lượt chia sẻ', lay('CHIA-SE', ['method'], ['eventCount'], 'share'), 10, 0);
  bang('RA-NGOAI', 'link ra trang khác, gồm cả Google Maps và kênh mạng xã hội', lay('RA-NGOAI', ['linkDomain'], ['eventCount'], 'click'), 20, 0);
  bang('TOC-DO', 'loại máy, trang, mức: nhanh, vừa, chậm. lcp và fcp là hai cách đo khác nhau, đừng cộng chung', lay('TOC-DO', ['deviceCategory', 'pagePath', 'contentId'], ['eventCount'], 'toc_do'), 100, 0);

  if (!duoc) throw new Error('Chưa lấy được số liệu nào từ Google Analytics: ' + loi.join('; '));
  const [y, m] = thang.split('-').map(Number), dong = [];
  if (t0) dong.push('Người xem: ' + t0.so.thang[0] + ' (tháng trước ' + t0.so.truoc[0] + ')', 'Lượt xem trang: ' + t0.so.thang[3] + ' (tháng trước ' + t0.so.truoc[3] + ')');
  if (may && may.length) { const s = may.reduce((a, x) => a + x.so.thang[0], 0), d = may.filter(x => x.ten[0] === 'mobile')[0]; if (s) dong.push('Xem bằng điện thoại: ' + Math.round((d ? d.so.thang[0] : 0) / s * 100) + '% số lần ghé'); }
  if (trang && trang.length) dong.push('Trang xem nhiều nhất: ' + trang.slice().sort((a, b) => b.so.thang[0] - a.so.thang[0]).slice(0, 3).map(x => x.ten[0] + ' (' + x.so.thang[0] + ')').join(', '));
  return ['Mèo Siêu Quậy, số liệu người xem tháng ' + m + '/' + y, ''].concat(dong,
    ['', 'Bạn không cần làm gì với mail này. Phần dưới để dành cho lần phân tích 3 tháng một lần, nên đừng xóa mail.', '',
      'SO-LIEU-WEB v1', 'thang = ' + thang, 'ky = ' + ky.map(k => k.name + ' ' + k.startDate + ' đến ' + k.endDate).join('; '),
      'cot = tên | ' + MAIL_KY.join(' | ') + ' | cột thêm nếu có', 'khong-tinh = trang Mew AI', 'luu-y = ' + (loi.join('; ') || 'không')],
    chu, ['', 'HET-SO-LIEU']).join('\n');
}

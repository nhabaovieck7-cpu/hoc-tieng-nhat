// Service worker: cho phép dùng offline. Nội dung bài học vẫn là file mã hoá enc/*.bin.
const APP='hn-app-v151',DATA='hn-data',FONTS='hn-fonts',MEDIA='hn-media';
const SHELL=['./','index.html','en.html','zh.html','lang-courses.js','lang-courses.css','phong.css?v=1','phong-room.js?v=1','phong.js?v=2','game/phong-hub.css?v=1','data/en/index.json','data/en/a1.json','data/zh/index.json','data/zh/hsk1.json','kaiwa.html','danh-sach.html','cap-nhat.html','game/index.html','hoc-thu.html','hoc-thu.js','chao-cau.js','don-khach.js','khen-cau.js','thanh-ngu.html','nganh-nghe.html','doi-song.html','cam-nang.html','lesson.html','tin-tuc.html','cong-dong.html','tin-nhan.html','ban-be.html','xep-hang.html','luyen-nghe.html','on-tap.html','thi-thu.html','kiem-tra-trinh-do.html','hoi-ai.html','ung-dung.html','dang-nhap.html','quen-mat-khau.html','dat-lai-mat-khau.html','dang-cho.html','chinh-sach.html','admin.html','study.js','backbtn.js','thanh-ngu-data.js','manifest.json','icons/icon-192.png','enc/meta.json','sua-doc.json?v=405dbd2b','hero.webp','theme.js','themes.css','learn.css','skin/mascot-manga.png','skin/onigiri.png','trang-cu.html','game/pho-hub.css?v=e7c0930d','pho/app.css?v=a98abb11','pho/app.js?v=8cce47db','pho/bai.js?v=41278ada','pho/khung.js?v=b341330f','pho/street.js?v=ba09096a','pho/vo.css?v=01e34c80','pho/vo.js?v=10efd3d4','pho/am-nhat.json','pho/cat-n5.json','pho/cat-n4.json','pho/cat-n3.json','pho/cat-n2.json','pho/cat-n1.json','pho/fonts/ar-latin.woff2','pho/fonts/ar-latin-ext.woff2','pho/fonts/ar-vietnamese.woff2','pho/fonts/biz7a.woff2','pho/fonts/biz4a.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>![APP,DATA,FONTS,MEDIA].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function netFirst(req,cacheName,opt){const c=await caches.open(cacheName);try{const r=await fetch(req,{cache:'no-cache'});/* luôn hỏi lại máy chủ (ETag → 304 nhẹ), không dùng bản HTTP cache 10 phút của GitHub Pages */if(r.ok)c.put(req,r.clone());return r}catch(e){const m=await c.match(req,opt);if(m)return m;throw e}}
async function cacheFirst(req,cacheName){const c=await caches.open(cacheName);const m=await c.match(req);if(m)return m;const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!='GET')return;const u=new URL(req.url);
 if(u.origin==location.origin){
  if(/\/enc\/[\w-]+\.bin$/.test(u.pathname))return e.respondWith(cacheFirst(req,DATA));   // có ?v=hash nên an toàn
  // asset tĩnh đã đóng tem ?v=md5 (js/css/json): tem đổi là URL đổi -> cacheFirst, khỏi hỏi lại máy chủ (cache:'no-cache') mỗi lần chuyển trang cho nhanh
  if(u.searchParams.has('v'))return e.respondWith(cacheFirst(req,APP));
  // trang, js, css, meta.json: ưu tiên mạng (bản mới), mất mạng thì dùng bản đã lưu
  return e.respondWith(netFirst(req,APP,{ignoreSearch:req.mode=='navigate'||/\.(js|css|json)$/.test(u.pathname)}))}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(cacheFirst(req,FONTS));
 // Thumbnail YouTube (click-to-load facade trên luyen-nghe)
 if(u.hostname==='i.ytimg.com')e.respondWith(cacheFirst(req,MEDIA));
 // youtube-nocookie.com / www.youtube.com: để trình duyệt tải thẳng (iframe embed) — không cache SW
});

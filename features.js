// Tính năng dùng chung: đọc to (TTS), tiến độ, trắc nghiệm, AI, bình luận, offline.
// File này KHÔNG chứa nội dung bài học (nội dung vẫn được mã hoá trong enc/).
const F=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const R=s=>typeof ruby=='function'?ruby(String(s||'')):String(s||'');
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

// ===== 1. Đọc to: CHỈ phát bản thu sẵn VOICEVOX (không dùng giọng máy) =====
// Cơ chế: tts.speak(text) -> chuẩn hoá -> tra audio-index.json -> trúng id thì
// phát audio/<id>.mp3; không trúng / lỗi phát / index tải hỏng -> KHÔNG phát gì.
// (Yêu cầu user 29/10/2026: thà không có tiếng còn hơn giọng máy — API giọng máy
//  của trình duyệt đã gỡ hẳn, không còn đường nào rơi về giọng máy.)
// Cờ tắt khẩn cấp: AUDIO_ON=false -> tắt toàn bộ âm thanh đọc.
const AUDIO_ON=true;
const AUDIO_BASE='audio/';
const AUDIO_INDEX_URL='audio-index.json';
// Chuẩn hoá khoá tra: PHẢI giống hệt norm() trong gen-audio-index.py
function aNorm(s){return String(s==null?'':s).normalize('NFKC').replace(/[（(][^）)]*[ぁ-んァ-ン][^）)]*[）)]/g,'').replace(/\s+/g,'')}
let _aidx=null,_aidxP=null;
function loadAudioIndex(){if(_aidx)return Promise.resolve(_aidx);if(_aidxP)return _aidxP;_aidxP=fetch(AUDIO_INDEX_URL,{cache:'force-cache'}).then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>{_aidx=j||{};return _aidx});return _aidxP}
const _au=new Audio();_au.preload='auto';let _auRes=null,_auSeq=0;
function _auFinish(){if(_auRes){const r=_auRes;_auRes=null;r()}}
function _auStop(){_auSeq++;try{_au.pause()}catch(e){}_auFinish()}
function _auPlay(id,rate){const seq=++_auSeq;return new Promise(res=>{_auFinish();_auRes=res;_au.onended=()=>_auFinish();_au.onerror=()=>{if(seq===_auSeq){_auFinish();res('err')}};try{_au.playbackRate=rate||1}catch(e){}_au.src=AUDIO_BASE+id+'.mp3';try{_au.playbackRate=rate||1}catch(e){}let tried=false;const go=()=>{if(seq!==_auSeq)return;const p=_au.play();if(p&&p.catch)p.catch(()=>{if(seq!==_auSeq)return;if(!tried){tried=true;setTimeout(go,400)}else{_auFinish();res('err')}})};go()})}
const tts={rate:ls.get('hn_tts_rate',0.9),ok:true,
 // chữ cần đọc: bỏ furigana (rt), bỏ nút, bỏ tên người nói "Nam："
 text(el){if(typeof el=='string'){const d=document.createElement('div');d.innerHTML=R(el);el=d}const c=el.cloneNode(true);$$('rt,rp,button,.ix,.vi',c).forEach(x=>x.remove());return c.textContent.replace(/^\s*[^：:\s]{1,12}[：:]/,'').replace(/[（(][^）)]*[ぁ-んァ-ン][^）)]*[）)]/g,'').replace(/\s+/g,' ').trim()},
 async speak(t,o={}){if(!o.queue)_auStop();if(!AUDIO_ON||!t)return;try{const idx=await loadAudioIndex();const id=idx[aNorm(t)];if(id)await _auPlay(id,o.rate||this.rate)}catch(e){}},
 stop(){_auStop()},
 setRate(r){this.rate=r;ls.set('hn_tts_rate',r)}};
// Nạp sẵn mục lục bản thu ngay khi mở trang: lần bấm nghe đầu tiên không phải chờ tải index.
// Mở khoá phần tử audio ở cử chỉ chạm đầu tiên: iOS Safari chặn play() phát sau một await
// nếu phần tử audio chưa từng được phát trong cử chỉ người dùng (lỗi hay gặp ở trang thẻ ôn tập).
try{loadAudioIndex()}catch(e){}
try{const _SILENT='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YSADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==';
const _unlock=()=>{window.removeEventListener('pointerdown',_unlock);try{_au.src=_SILENT;const p=_au.play();if(p&&p.then)p.then(()=>{try{if(_au.src===_SILENT){_au.pause();_au.removeAttribute('src');_au.load()}}catch(e){}}).catch(()=>{})}catch(e){}};window.addEventListener('pointerdown',_unlock)}catch(e){}
function spkBtn(getText,sm){const b=document.createElement('button');b.type='button';b.className='spk'+(sm?' sm':'');b.textContent='🔊';b.title='Nghe bản thu';b.setAttribute('aria-label','Nghe câu tiếng Nhật');
 b.onclick=e=>{e.preventDefault();e.stopPropagation();$$('.spk.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');tts.speak(typeof getText=='function'?getText():getText).then(()=>b.classList.remove('on'))};return b}
// gắn nút 🔊 vào các câu tiếng Nhật trong một vùng
function addSpeakers(root){if(!tts.ok||!root)return;
 // Khử trùng tổng quát: trong cùng một hàng bảng / một khối mục (.ex, .mq, .qa), hai nút đọc trùng khít
 // một câu (sau tts.text) thì chỉ giữ nút đầu tiên — nút sau là nút thừa. Phạm vi hẹp theo hàng/khối nên
 // các mục khác nhau lặp lại cùng một câu vẫn giữ nguyên nút của mình.
 const seen=new WeakMap();
 const scopeOf=el=>el.closest('tr')||el.closest('.ex,.mq,.qa')||el;
 const dup=(el,t)=>{if(!t)return false;const sc=scopeOf(el);let s=seen.get(sc);if(!s){s=new Set();seen.set(sc,s)}if(s.has(t))return true;s.add(t);return false};
 $$('.ex .jp, div.jp, td.jp, .kwl, .op.jp, .q.jp',root).forEach(el=>{if(el.querySelector(':scope > .spk')||el.closest('.mq'))return;if(!/[ぁ-んァ-ン一-龯]/.test(el.textContent))return;if(dup(el,tts.text(el)))return;el.append(' ',spkBtn(()=>tts.text(el),true))});
 // bảng "Sách giáo khoa / Người Nhật nói thật": đọc từng ô tiếng Nhật
 // bảng từ vựng (vt): bỏ qua ô cột "Cách đọc" – nút ở đó đọc lại đúng từ mà nút cạnh từ (cột "Từ") đã đọc, thừa một nút
 // (giữ riêng quy tắc cột này: hai nút khác dạng chữ — kanji vs kana — nên khử trùng theo text không bắt được)
 $$('table',root).forEach(t=>{const vt=t.classList.contains('vt'),kjt=t.classList.contains('kjt');$$('tr',t).forEach(r=>{[...r.children].forEach(c=>{if(c.tagName!='TD'||c.querySelector('.spk')||c.classList.contains('jp'))return;if(vt&&c.getAttribute('data-l')=='Cách đọc')return;const tx=c.cloneNode(true);$$('rt,.ix',tx).forEach(x=>x.remove());const s=tx.textContent.trim();if(!s||!/[ぁ-んァ-ン]/.test(s)||/[a-zA-Zà-ỹ]{3}/.test(s))return;
  // Âm On / Âm Kun của bảng kanji là hai thông tin riêng: không khử trùng lẫn nhau,
  // nhưng vẫn đăng ký text vào phạm vi hàng để ô khác trùng với chúng vẫn bị khử
  const onkun=kjt&&(c.getAttribute('data-l')=='Âm On'||c.getAttribute('data-l')=='Âm Kun');
  if(onkun)dup(c,tts.text(c));else if(dup(c,tts.text(c)))return;
  c.append(' ',spkBtn(()=>tts.text(c),true))})})})}
// đoạn hội thoại "A：…<br>B：…" -> mỗi dòng một nút + nút đọc cả đoạn
function dialogs(root){if(!root)return;$$('p',root).forEach(p=>{const parts=p.innerHTML.split(/<br\s*\/?>/i);if(parts.length<3||parts.filter(x=>/^[\s\S]{0,40}?[：]/.test(x.replace(/<[^>]+>/g,'').trim())).length<3)return;
 p.innerHTML=parts.map(x=>'<span class="kwl">'+x.trim()+'</span>').join('');p.classList.add('kwp');if(!tts.ok)return;
 const all=document.createElement('button');all.type='button';all.className='spkall';all.textContent='🔊 Đọc cả đoạn hội thoại';let playing=false;
 all.onclick=async()=>{if(playing){playing=false;tts.stop();all.textContent='🔊 Đọc cả đoạn hội thoại';return}playing=true;all.textContent='⏹ Dừng đọc';for(const l of $$('.kwl',p)){if(!playing)break;l.classList.add('reading');await tts.speak(tts.text(l));l.classList.remove('reading')}playing=false;all.textContent='🔊 Đọc cả đoạn hội thoại'};
 p.after(all)})}
function rateBar(){if(!tts.ok)return '';return '<div class="ttsbar"><span>🔊 Tốc độ đọc:</span>'+[0.7,0.9,1,1.2].map(r=>'<button type="button" data-r="'+r+'" class="'+(r==tts.rate?'on':'')+'">'+r+'×</button>').join('')+'<small>Giọng thu sẵn (VOICEVOX), chỉ đọc chữ, không đọc furigana.</small></div>'}
function bindRate(root){$$('.ttsbar button',root).forEach(b=>b.onclick=()=>{tts.setRate(+b.dataset.r);$$('.ttsbar button').forEach(x=>x.classList.toggle('on',x.dataset.r==b.dataset.r));tts.speak('こんにちは')})}

// ===== 2. Tiến độ (lưu trên máy) =====
const P={K:'hn_prog_v1',key(){try{var L=(window.HNLang&&HNLang.pageLang)?HNLang.pageLang():(function(){var q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='zh')return q;var p=location.pathname||'';if(/en\.html$/.test(p))return 'en';if(/zh\.html$/.test(p))return 'zh';return 'jp'})();return L==='jp'?'hn_prog_v1':'hn_prog_v1_'+L}catch(e){return 'hn_prog_v1'}},get(){return ls.get(this.key(),{days:{},seen:{},best:{},last:null})},save(p){ls.set(this.key(),p)},
 touch(){const p=this.get();p.days[today()]=1;this.save(p);return p},
 seen(id,title){const p=this.touch();p.seen[id]=Date.now();p.last={id,title};this.save(p)},
 score(id,title,ok,n){const p=this.touch();const b=p.best[id];if(!b||ok/n>=b.ok/b.n)p.best[id]={ok,n,title,t:Date.now()};p.last={id,title};this.save(p)},
 streak(){const p=this.get();let n=0;const d=new Date();if(!p.days[today()])d.setDate(d.getDate()-1);for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!p.days[k])break;n++;d.setDate(d.getDate()-1)}return n}};
function dashboard(el){if(!el)return;const p=P.get(),seen=Object.keys(p.seen),bs=Object.values(p.best);
 const avg=bs.length?Math.round(100*bs.reduce((a,b)=>a+b.ok/b.n,0)/bs.length):null;
 const rows=[];if(typeof COURSE!='undefined')Object.keys(COURSE).forEach(lv=>Object.keys(COURSE[lv]).forEach(t=>{const us=COURSE[lv][t];rows.push(['Khóa '+lv+' · '+t,us.filter(u=>p.seen[u.id]).length,us.length])}));
 if(typeof LESSONS!='undefined'){const th=LESSONS.filter(l=>/^Tổng hợp/.test(l.type)),dk=LESSONS.filter(l=>l.type=='Đọc hiểu'),kw=LESSONS.filter(l=>l.type=='Hội thoại/kaigo');
  rows.push(['Tổng hợp mỗi ngày',th.filter(l=>p.seen[l.id]).length,th.length],['Đọc hiểu',dk.filter(l=>p.seen[l.id]).length,dk.length],['Kaiwa',kw.filter(l=>p.seen[l.id]).length,kw.length])}
 const top=Object.entries(p.best).sort((a,b)=>b[1].t-a[1].t).slice(0,4);
 el.innerHTML='<div class="box pg"><h3>📈 Tiến độ của bạn</h3><div class="pgn"><div><b>🔥 '+P.streak()+'</b><span>ngày liên tục</span></div><div><b>'+seen.length+'</b><span>bài đã học</span></div><div><b>'+(avg==null?'–':avg+'%')+'</b><span>điểm TB trắc nghiệm</span></div></div>'+
 '<div class="pgb">'+rows.filter(r=>r[2]).map(r=>'<div class="pgr"><span>'+r[0]+'</span><small>'+r[1]+'/'+r[2]+' bài</small><div class="bar"><i style="width:'+Math.round(100*r[1]/r[2])+'%"></i></div></div>').join('')+'</div>'+
 (top.length||p.last?'<h4>Điểm cao nhất gần đây</h4><ul class="pgl">'+top.map(([id,b])=>'<li><a href="lesson.html?id='+encodeURIComponent(id)+'">'+(b.ok/b.n>=.8?'✅':'🟡')+' '+esc(b.title||id)+' · <b>'+b.ok+'/'+b.n+'</b></a></li>').join('')+(p.last?'<li><a href="lesson.html?id='+encodeURIComponent(p.last.id)+'">📘 Đang học dở: '+esc(p.last.title||p.last.id)+'</a></li>':'')+'</ul>':'<p class="mut">Chưa có dữ liệu – mở một bài học hoặc làm trắc nghiệm để bắt đầu.</p>')+
 '<p class="mut">Lưu trên máy này (không gửi đi đâu). <a href="#" id="pgreset">Xoá tiến độ</a></p></div>';
 $('#pgreset',el).onclick=e=>{e.preventDefault();if(confirm('Xoá toàn bộ tiến độ trên máy này?')){localStorage.removeItem(P.K);dashboard(el)}}}

// ===== 3. Trắc nghiệm 4 lựa chọn (giống trong bài học) =====
function mcqHTML(qs,o={}){return '<div class="mcq"'+(o.id?' data-id="'+esc(o.id)+'" data-title="'+esc(o.title||'')+'"':'')+'>'+(o.hint===false?'':'<p class="mqh">Chạm vào một phương án cho mỗi câu, rồi bấm <b>Chấm điểm</b>.</p>')+qs.map((x,i)=>'<div class="mq" data-c="'+x.c+'"><div class="mqq">'+(o.num?'<b>Câu '+(i+1)+':</b> ':'')+(typeof prepMcqQ=='function'?R(prepMcqQ(x.q,x.o)):R(x.q))+'</div><div class="mo">'+x.o.map((t,j)=>'<button type="button" class="opt" data-i="'+j+'"><span class="on">'+(j+1)+'</span><span class="ot">'+R(t)+'</span></button>').join('')+'</div><div class="mx" hidden><div class="mxr"></div>'+R(x.a||'')+'</div></div>').join('')+'<div class="mbar"><button type="button" class="grade">Chấm điểm</button><button type="button" class="redo" hidden>Làm lại</button><span class="score"></span></div></div>'}
function bindMCQ(root,onGrade){$$('.mcq',root).forEach(Q=>{if(Q.dataset.b)return;Q.dataset.b=1;const qs=$$('.mq',Q),sc=$('.score',Q),g=$('.grade',Q),rd=$('.redo',Q);
 Q.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||Q.classList.contains('done'))return;$$('.opt',b.parentNode).forEach(x=>x.classList.toggle('sel',x==b))});
 g.onclick=()=>{let ok=0;qs.forEach(q=>{const c=+q.dataset.c,os=$$('.opt',q),s=os.findIndex(x=>x.classList.contains('sel'));os[c].classList.add('right');if(s==c){ok++;q.classList.add('qok')}else{q.classList.add('qbad');if(s>=0)os[s].classList.add('wrong')}
  const x=$('.mx',q);x.hidden=false;$('.mxr',x).innerHTML=s==c?'✅ Đúng':(s<0?'⚪ Chưa chọn':'❌ Sai')+' – đáp án đúng: <b>'+(c+1)+'</b>'});
  Q.classList.add('done');sc.textContent='Đúng '+ok+'/'+qs.length+' câu';sc.dataset.ok=ok;g.hidden=true;rd.hidden=false;if(Q.dataset.id)P.score(Q.dataset.id,Q.dataset.title,ok,qs.length);onGrade&&onGrade(ok,qs.length,Q)};
 rd.onclick=()=>{Q.classList.remove('done');qs.forEach(q=>{q.classList.remove('qok','qbad');$$('.opt',q).forEach(x=>x.classList.remove('sel','right','wrong'));$('.mx',q).hidden=true});sc.textContent='';g.hidden=false;rd.hidden=true}})}

// ===== 4. Trợ lý AI (qua Cloudflare Worker → Gemini) =====
const AI={on:()=>!!(typeof SITE!='undefined'&&SITE.aiEndpoint),LIM:16,
 used(){const u=ls.get('hn_ai_used',{});return u[today()]||0},
 async token(){const k=localStorage.getItem('hn_key_v1')||'';const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('hn-ai:'+k));return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')},
 async ask(mode,text,ctx){if(!this.on())throw new Error('AI chưa được bật.');if(this.used()>=this.LIM)throw new Error('Hôm nay đã dùng hết '+this.LIM+' câu hỏi AI. Mai quay lại nhé!');
  const hd={'Content-Type':'application/json','X-Access':await this.token()};
  const st=(typeof AUTH!='undefined'&&AUTH.session)?AUTH.session():'';if(st)hd.Authorization='Bearer '+st;
  const r=await fetch(SITE.aiEndpoint,{method:'POST',headers:hd,body:JSON.stringify({mode,text:String(text).slice(0,2000),ctx:String(ctx||'').slice(0,3000)})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||('Lỗi máy chủ AI ('+r.status+')'));
  if(typeof j.aiLeft==='number'){ls.set('hn_ai_used',{[today()]:Math.max(0,this.LIM-j.aiLeft)})}
  else{const u=ls.get('hn_ai_used',{});u[today()]=(u[today()]||0)+1;ls.set('hn_ai_used',{[today()]:u[today()]})}
  return j.reply||''},
 // định dạng trả lời: **đậm**, *nghiêng*, xuống dòng, {漢字|かな}
 fmt(s){const inl=t=>R(esc(t)).replace(/&lt;(\/?)(ruby|rt)&gt;/g,'<$1$2>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<i>$2</i>');
  let out='',list=false;const end=()=>{if(list){out+='</ul>';list=false}};
  String(s||'').split('\n').forEach(ln=>{const h=ln.match(/^\s*#{1,6}\s+(.+?)\s*#*\s*$/),li=ln.match(/^\s*(?:[-•*]|\d{1,2}[.)])\s+(.+)$/);
   if(h){end();out+='<div class="aih">'+inl(h[1])+'</div>'}
   else if(li){if(!list){out+='<ul class="ail">';list=true}out+='<li>'+inl(li[1])+'</li>'}
   else{end();out+=inl(ln)+'<br>'}});
  end();return out.replace(/(<br>)+$/,'')}};

// ===== 5. Bình luận (Giscus – GitHub Discussions) =====
function comments(el,term){if(!el)return;const g=typeof SITE!='undefined'&&SITE.giscus;
 if(!g||!g.repoId||!g.categoryId){el.remove();return}
 el.innerHTML='<h2>💬 Thảo luận bài học</h2><div class="cwarn">⚠️ <b>Bình luận công khai, không được mã khoá.</b> Không ghi tên thật, nơi làm việc hay thông tin cá nhân. Câu hỏi mới được AI (Gemini) tự trả lời trong vài phút – AI có thể sai.</div><div class="giscus"></div>';
 const s=document.createElement('script');s.src='https://giscus.app/client.js';s.async=true;s.crossOrigin='anonymous';
 Object.entries({'data-repo':g.repo,'data-repo-id':g.repoId,'data-category':g.category,'data-category-id':g.categoryId,'data-mapping':'specific','data-term':term,'data-strict':'1','data-reactions-enabled':'1','data-emit-metadata':'0','data-input-position':'bottom','data-theme':'light','data-lang':'vi','data-loading':'lazy'}).forEach(([k,v])=>s.setAttribute(k,v));
 el.append(s)}

// ===== 6. Ứng dụng (PWA) + ngoại tuyến =====
function offlineBar(){let b=$('#offbar');if(!b){b=document.createElement('div');b.id='offbar';b.className='offbar';b.textContent='📶 Đang ngoại tuyến – đang dùng bản đã lưu trên máy.';document.body.appendChild(b)}b.hidden=navigator.onLine}
addEventListener('online',offlineBar);addEventListener('offline',offlineBar);
if('serviceWorker' in navigator&&location.protocol!='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
// sau khi mở khoá: tải sẵn mọi gói nội dung (vẫn mã hoá) để dùng offline
async function precache(){if(!('caches' in window))return;try{const m=await (await fetch('enc/meta.json',{cache:'no-cache'})).json();const c=await caches.open('hn-data');
 for(const [f,v] of Object.entries(m.v)){const u='enc/'+f+'.bin?v='+v;if(!(await c.match(u)))await c.add(u).catch(()=>{})}}catch(e){}}
async function offlineStatus(){if(!('caches' in window))return null;const m=await (await fetch('enc/meta.json',{cache:'no-cache'})).json();const c=await caches.open('hn-data');let n=0,bytes=0;
 for(const [f,v] of Object.entries(m.v)){const r=await c.match('enc/'+f+'.bin?v='+v);if(r){n++;bytes+=(await r.clone().arrayBuffer()).byteLength}}return {n,total:Object.keys(m.v).length,mb:bytes/1048576}}

// ===== 7. Đánh dấu Đã thuộc / Chưa thuộc + Danh sách của tôi (chỉ thành viên) =====
// Khoá hn_mastery_v1 = {m:{itemId:{s,t,f,r,m,g,u,fk,fg}}, fv:{idBàiKaiwa:{t,title,lv,u}},
// uf:[{id,name,created,ut,files:[{name,size,added,ref}]}]}. Chỉ ghi khi đã đăng nhập;
// đồng bộ theo tài khoản qua HNSYNC trong auth.js (khoá đã có trong danh sách cho phép
// cả phía web lẫn Worker /progress). Kaiwa KHÔNG đánh dấu theo câu — cả bài có dấu ♥.
const MK=(()=>{
 const KEY='hn_mastery_v1';
 const META={};
 let curLesson=null;
 const logged=()=>{try{return !!((typeof AUTH!='undefined'&&AUTH.session&&AUTH.session())||localStorage.getItem('hn_admin_sess_v1'))}catch(e){return false}};
 const empty=()=>({m:{},fv:{},uf:[]});
 function load(){if(!logged())return empty();const d=ls.get(KEY,null);if(!d||typeof d!='object'||Array.isArray(d))return empty();if(!d.m||typeof d.m!='object'||Array.isArray(d.m))d.m={};if(!d.fv||typeof d.fv!='object'||Array.isArray(d.fv))d.fv={};if(!Array.isArray(d.uf))d.uf=[];return d}
 function save(d){ls.set(KEY,d);try{document.dispatchEvent(new CustomEvent('mk-changed'))}catch(e){}paintCounts()}
 function toast(msg){let t=document.getElementById('mkToast');if(!t){t=document.createElement('div');t.id='mkToast';t.className='mk-toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2800)}
 function gate(){if(logged())return true;toast('Tính năng này dành cho thành viên — đăng nhập để đánh dấu và dùng Danh sách của tôi.');return false}
 function countNo(d){d=d||load();let n=0;Object.keys(d.m).forEach(k=>{if(d.m[k]&&d.m[k].s===0)n++});return n}
 function folderFor(id){
  const km=/^khoa-n([1-5])-(tv|kj|np)-/.exec(id);
  if(km){const nm={tv:'Từ vựng',kj:'Kanji',np:'Ngữ pháp'}[km[2]];return{fk:km[2]+':N'+km[1],fg:nm+' N'+km[1]}}
  if(id.indexOf('nn-')===0)return id.indexOf(':ph:')>0?{fk:'nnp',fg:'Mẫu câu ngành nghề'}:{fk:'nnv',fg:'Từ vựng ngành nghề'};
  if(id.indexOf('ds-')===0)return id.indexOf(':ph:')>0?{fk:'dsp',fg:'Mẫu câu đời sống'}:{fk:'dsv',fg:'Từ vựng đời sống'};
  return{fk:'other',fg:'Khác'}}
 function setMark(id,meta,s){
  if(!gate())return null;
  meta=meta||META[id]||{};
  const d=load(),cur=d.m[id];
  if(cur&&cur.s===s)delete d.m[id];
  else if(cur){cur.s=s;cur.t=Date.now()}
  else{const fd=folderFor(id);d.m[id]={s:s,t:Date.now(),f:meta.f||'',r:meta.r||'',m:meta.m||'',g:meta.g||'',u:meta.u||'',fk:fd.fk,fg:fd.fg}}
  save(d);refreshUI(id);return d}
 function remove(id){const d=load();if(d.m[id]){delete d.m[id];save(d)}refreshUI(id);return d}
 function plainT(s){return String(s||'').replace(/\{([^|}]+)\|[^}]+\}/g,'$1').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
 function isFav(id){return !!load().fv[id]}
 function toggleFav(l){
  if(!gate())return null;
  const d=load();
  if(d.fv[l.id])delete d.fv[l.id];
  else d.fv[l.id]={t:Date.now(),title:plainT(l.title),lv:l.level||'',u:'lesson.html?id='+encodeURIComponent(l.id)};
  save(d);paintFav();return d}
 function unfav(id){const d=load();if(d.fv[id]){delete d.fv[id];save(d)}paintFav();return d}
 function btnsHTML(id){const rec=load().m[id],s=rec?rec.s:null;
  return '<span class="mk" data-mk="'+esc(id)+'"><button type="button" class="mk-b no'+(s===0?' on':'')+'" data-set="0">Chưa thuộc</button><button type="button" class="mk-b yes'+(s===1?' on':'')+'" data-set="1">Đã thuộc ✓</button></span>'}
 function refreshUI(id){
  const rec=load().m[id],s=rec?rec.s:null;
  $$('[data-mk]').forEach(w=>{if(w.getAttribute('data-mk')!==id)return;
   $$('.mk-b',w).forEach(x=>x.classList.toggle('on',+x.getAttribute('data-set')===s));
   const host=w.closest('[data-mkhost]');if(host){host.classList.toggle('mk-is-no',s===0);host.classList.toggle('mk-is-yes',s===1)}});
  paintCounts()}
 function paintCounts(){
  const f=document.getElementById('mkFootN');if(f)f.textContent=logged()?countNo():0;
  if(window.HNMKBadge)try{window.HNMKBadge()}catch(e){}}
 function footLine(root){
  if(!root||document.getElementById('mkFoot'))return;
  const dv=document.createElement('div');dv.className='mk-foot';dv.id='mkFoot';
  dv.innerHTML='📋 <a href="danh-sach.html">Danh sách của tôi</a>: <b id="mkFootN">'+(logged()?countNo():0)+'</b> mục chưa thuộc — <a href="danh-sach.html">Xem danh sách</a>';
  root.appendChild(dv)}
 function txOf(el){if(!el)return '';const c=el.cloneNode(true);$$('rt,rp,.ix,.spk,.mk',c).forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim()}
 function flash(el){if(!el)return;setTimeout(()=>{try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){try{el.scrollIntoView()}catch(_){}}el.classList.add('mk-flash');setTimeout(()=>el.classList.remove('mk-flash'),1900)},80)}
 function jumpMark(){
  let want='';try{want=new URLSearchParams(location.search).get('mk')||''}catch(e){}
  if(!want)return;
  const w=$$('[data-mk]').find(x=>x.getAttribute('data-mk')===want);
  if(w)flash(w.closest('[data-mkhost]')||w)}
 function paintFav(){
  const b=document.getElementById('mkFavBtn');if(!b||!curLesson)return;
  const on=!!load().fv[curLesson.id];
  b.classList.toggle('on',on);b.innerHTML=on?'♥ Đã thích bài này':'♡ Yêu thích bài này'}
 function favLesson(l,root){
  curLesson=l;
  if(!root.querySelector('.mk-favbar')){
   const bar=document.createElement('div');bar.className='mk-favbar';
   const b=document.createElement('button');b.type='button';b.className='mk-fav';b.id='mkFavBtn';b.setAttribute('data-fav','');
   b.addEventListener('click',()=>toggleFav(l));
   bar.appendChild(b);root.insertBefore(bar,root.firstChild)}
  paintFav();
  let want='';try{want=new URLSearchParams(location.search).get('mk')||''}catch(e){}
  if(want===l.id)flash(document.getElementById('mkFavBtn'));
  footLine(root);paintCounts()}
 function scanLesson(l){
  if(!l||!l.id)return;
  const root=document.getElementById('m')||document.body;
  if(/^kaiwa-/.test(l.id)){favLesson(l,root);return}
  const mm=/^khoa-n([1-5])-(tv|kj|np)-/.exec(l.id);if(!mm)return;
  curLesson=l;
  const lv='N'+mm[1],type=mm[2],num=(l.id.match(/-(\d+)$/)||[])[1]||'';
  const g=lv+' · '+{tv:'Từ vựng',kj:'Kanji',np:'Ngữ pháp'}[type]+(num?' Bài '+num:'');
  const u='lesson.html?id='+encodeURIComponent(l.id);
  if(type==='np'){
   $$('section.sec',root).forEach(sec=>{
    const h2=sec.querySelector('h2');if(!h2)return;
    const f=txOf(h2).replace(/^\d+\.\s*/,'');if(!f)return;
    const id=l.id+':'+f;
    let mean='';$$('p',sec).forEach(p=>{if(mean)return;const c=p.cloneNode(true);$$('rt,rp,.ix,.spk',c).forEach(x=>x.remove());const tx=c.textContent.replace(/\s+/g,' ').trim();if(/^Nghĩa\s*:/.test(tx))mean=tx.replace(/^Nghĩa\s*:\s*/,'')});
    META[id]={f:f,r:'',m:mean,g:g,u:u};
    if(sec.querySelector('[data-mk]'))return;
    sec.setAttribute('data-mkhost','');
    const holder=document.createElement('div');holder.innerHTML=btnsHTML(id);
    h2.after(holder.firstChild);
    const rec=load().m[id];if(rec){sec.classList.toggle('mk-is-no',rec.s===0);sec.classList.toggle('mk-is-yes',rec.s===1)}});
  }else{
   $$('table.mc.'+(type==='kj'?'kjt':'vt'),root).forEach(t=>{
    const hr=t.querySelector('tr');if(hr&&hr.querySelector('th')&&!hr.querySelector('.mk-th')){const th=document.createElement('th');th.className='mk-th';th.textContent='Thuộc?';hr.appendChild(th)}
    $$('tr',t).forEach(tr=>{
     if(tr.querySelector('th'))return;
     const cells={};[...tr.children].forEach(c=>{const k=c.getAttribute('data-l');if(k)cells[k]=c});
     const f=txOf(cells['Từ']||cells['Kanji']);if(!f)return;
     const id=l.id+':'+f;
     const r=type==='kj'?[txOf(cells['Âm On']),txOf(cells['Âm Kun'])].filter(x=>x&&x!=='—').join(' / '):txOf(cells['Cách đọc']);
     META[id]={f:f,r:r,m:txOf(cells['Nghĩa']),g:g,u:u};
     if(tr.querySelector('[data-mk]'))return;
     tr.setAttribute('data-mkhost','');
     const td=document.createElement('td');td.className='mk-cell';td.setAttribute('data-l','Thuộc?');td.innerHTML=btnsHTML(id);
     tr.appendChild(td);
     const rec=load().m[id];if(rec){tr.classList.toggle('mk-is-no',rec.s===0);tr.classList.toggle('mk-is-yes',rec.s===1)}})});
  }
  footLine(root);jumpMark();paintCounts()}
 function scanNN(root,ctx){
  if(!root||!ctx||!ctx.code)return;
  const pre=ctx.kind==='nn'?'nn-':'ds-';
  const g=(ctx.kind==='nn'?'Ngành nghề · ':'Đời sống · ')+(ctx.label||'');
  $$('table.nn-tbl',root).forEach(t=>{
   const hr=t.querySelector('thead tr');if(hr&&!hr.querySelector('.mk-th')){const th=document.createElement('th');th.className='mk-th';th.textContent='Thuộc?';hr.appendChild(th)}
   $$('tbody tr',t).forEach(tr=>{
    const tds=tr.children;if(!tds.length)return;
    const f=txOf(tds[0]);if(!f)return;
    const id=pre+ctx.code+':'+f;
    META[id]={f:f,r:txOf(tds[1]),m:txOf(tds[3]),g:g,u:ctx.url};
    if(tr.querySelector('[data-mk]'))return;
    tr.setAttribute('data-mkhost','');
    const td=document.createElement('td');td.className='mk-cell';td.innerHTML=btnsHTML(id);
    tr.appendChild(td);
    const rec=load().m[id];if(rec){tr.classList.toggle('mk-is-no',rec.s===0);tr.classList.toggle('mk-is-yes',rec.s===1)}})});
  $$('.nn-ph',root).forEach(card=>{
   const ja=txOf(card.querySelector('.p-ja'));if(!ja)return;
   const id=pre+ctx.code+':ph:'+ja;
   META[id]={f:ja,r:'',m:txOf(card.querySelector('.p-vi')),g:g,u:ctx.url};
   if(card.querySelector('[data-mk]'))return;
   card.setAttribute('data-mkhost','');
   const holder=document.createElement('div');holder.innerHTML=btnsHTML(id);
   card.appendChild(holder.firstChild);
   const rec=load().m[id];if(rec){card.classList.toggle('mk-is-no',rec.s===0);card.classList.toggle('mk-is-yes',rec.s===1)}});
  footLine(root);jumpMark();paintCounts()}
 document.addEventListener('click',e=>{
  const b=e.target&&e.target.closest?e.target.closest('.mk-b'):null;if(!b)return;
  const w=b.closest('[data-mk]');if(!w)return;
  setMark(w.getAttribute('data-mk'),null,+b.getAttribute('data-set'))});
 function repaintAll(){
  const ids=new Set();$$('[data-mk]').forEach(w=>ids.add(w.getAttribute('data-mk')));
  ids.forEach(id=>refreshUI(id));paintFav();paintCounts()}
 document.addEventListener('hn-synced',e=>{if(e.detail&&e.detail.keys&&e.detail.keys.indexOf(KEY)>=0)repaintAll()});
 try{addEventListener('unlocked',()=>paintCounts())}catch(e){}
 return {KEY,logged,load,save,gate,toast,countNo,folderFor,setMark,remove,isFav,toggleFav,unfav,btnsHTML,refreshUI,paintCounts,scanLesson,scanNN,repaintAll,META};
})();

// ===== 8. Nghe liên tục từ vựng (chỉ bài khoá học có bảng từ vựng table.mc.vt) =====
// Thanh điều khiển gắn ở đầu phần từ vựng: nghe LẦN LƯỢT MỌI từ trong bài.
// Mỗi từ: phát clip thu sẵn của từ 2 LẦN (đúng cơ chế nút 🔊 từng từ: tra
// audio-index bằng aNorm(tts.text(ô "Từ")) rồi _auPlay) -> đọc NGHĨA tiếng Việt
// thành tiếng bằng speechSynthesis lang 'vi-VN'. Từ nào không có clip thu sẵn
// thì đọc từ (theo ô "Cách đọc") bằng speechSynthesis 'ja-JP' 2 lần rồi đọc nghĩa.
// Có Tạm dừng / Nghe tiếp / Dừng, tô sáng hàng đang phát + tự cuộn tới hàng đó,
// hiện tiến độ "Từ x/N". Khách (chưa đăng nhập) cũng dùng được — đây là nội dung
// bài học, không phải lưu tiến độ. Bấm Nghe sẽ dừng mọi âm thanh khác đang phát
// trên trang (tts.stop() dùng chung phần tử audio + huỷ speechSynthesis).
const VL=(()=>{
 const GAP1=350,GAP2=450,GAP3=250; // nghỉ giữa 2 lần phát / trước khi đọc nghĩa / giữa hai từ
 let run=0,playing=false,paused=false,clipActive=false,items=[],bar=null,curRow=null;
 const synth=()=>{try{return window.speechSynthesis||null}catch(e){return null}};
 function cellText(c){if(!c)return '';const x=c.cloneNode(true);$$('rt,rp,button,.ix,.spk,.mk',x).forEach(n=>n.remove());return x.textContent.replace(/\s+/g,' ').trim()}
 function collect(root){
  const out=[];
  $$('table.mc.vt',root).forEach(t=>$$('tr',t).forEach(tr=>{
   if(tr.querySelector('th'))return;
   const cells={};[...tr.children].forEach(c=>{const k=c.getAttribute('data-l');if(k)cells[k]=c});
   if(!cells['Từ'])return;
   const word=tts.text(cells['Từ']);if(!word)return;
   out.push({tr:tr,word:word,read:cellText(cells['Cách đọc']),mean:cellText(cells['Nghĩa'])})}));
  return out}
 function say(text,lang){return new Promise(res=>{
  const s=synth();if(!s||!text){res();return}
  let done=false;const fin=()=>{if(!done){done=true;res()}};
  try{const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=lang==='vi-VN'?0.95:0.9;
   u.onend=fin;u.onerror=fin;s.speak(u);
   setTimeout(fin,Math.min(15000,2500+text.length*110)); // watchdog: vài trình duyệt không bắn onend
  }catch(e){fin()}})}
 function wait(ms,my){return new Promise(res=>{let left=ms;const iv=setInterval(()=>{if(my!==run){clearInterval(iv);res(false);return}if(!paused){left-=100;if(left<=0){clearInterval(iv);res(true)}}},100)})}
 async function step(my,fn){while(paused&&my===run)await new Promise(r=>setTimeout(r,120));if(my!==run)return false;await fn();return my===run}
 async function playClip(id){clipActive=true;try{await _auPlay(id,tts.rate)}catch(e){}clipActive=false}
 function setCur(tr,i){clearCur();curRow=tr||null;if(tr){tr.classList.add('vl-on');try{tr.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){try{tr.scrollIntoView()}catch(_){}}}
  if(bar)bar.querySelector('.vl-prog').textContent='Từ '+(i+1)+'/'+items.length}
 function clearCur(){if(curRow){curRow.classList.remove('vl-on');curRow=null}}
 function paintBar(done){
  if(!bar)return;
  const pb=bar.querySelector('.vl-play'),sb=bar.querySelector('.vl-stop'),pg=bar.querySelector('.vl-prog');
  pb.textContent=!playing?'▶️ Nghe tất cả từ vựng':(paused?'▶️ Nghe tiếp':'⏸ Tạm dừng');
  sb.hidden=!playing;
  if(!playing&&!done)pg.textContent='';
  if(done)pg.textContent='Đã phát xong '+items.length+' từ ✓'}
 async function playAll(my){
  let idx={};try{idx=await loadAudioIndex()}catch(e){}
  for(let i=0;i<items.length;i++){
   if(my!==run)return;
   const it=items[i];setCur(it.tr,i);
   const id=idx[aNorm(it.word)];
   if(id){if(!await step(my,()=>playClip(id)))return;if(!await wait(GAP1,my))return;if(!await step(my,()=>playClip(id)))return}
   else{const w=it.read||it.word;if(!await step(my,()=>say(w,'ja-JP')))return;if(!await wait(GAP1,my))return;if(!await step(my,()=>say(w,'ja-JP')))return}
   if(!await wait(GAP2,my))return;
   if(it.mean&&!await step(my,()=>say(it.mean,'vi-VN')))return;
   if(!await wait(GAP3,my))return}
  if(my===run){playing=false;paused=false;clearCur();paintBar(true)}}
 function stopAll(){run++;playing=false;paused=false;clipActive=false;_auStop();const s=synth();if(s)try{s.cancel()}catch(e){}clearCur();paintBar()}
 function start(){
  stopAll();tts.stop();const s=synth();if(s)try{s.cancel()}catch(e){}
  // mồi speechSynthesis ngay trong cử chỉ bấm (iOS Safari chặn speak() gọi muộn lần đầu)
  if(s)try{const u=new SpeechSynthesisUtterance('');u.volume=0;s.speak(u)}catch(e){}
  run++;const my=run;playing=true;paused=false;paintBar();playAll(my)}
 function setPaused(p){paused=p;
  try{if(clipActive){if(p)_au.pause();else{const pr=_au.play();if(pr&&pr.catch)pr.catch(()=>{})}}
   const s=synth();if(s){if(p)s.pause();else s.resume()}}catch(e){}
  paintBar()}
 function buildBar(){
  const d=document.createElement('div');d.className='vlbar';
  d.innerHTML='<button type="button" class="vl-play">▶️ Nghe tất cả từ vựng</button><button type="button" class="vl-stop" hidden>⏹ Dừng</button><span class="vl-prog"></span><small>Mỗi từ phát 2 lần bằng bản thu sẵn, rồi đọc nghĩa tiếng Việt. Bấm Tạm dừng để nghỉ giữa chừng.</small>';
  d.querySelector('.vl-play').addEventListener('click',()=>{if(!playing)start();else setPaused(!paused)});
  d.querySelector('.vl-stop').addEventListener('click',()=>stopAll());
  return d}
 function init(l){
  const root=document.getElementById('m');if(!root||root.querySelector('.vlbar'))return;
  const t=root.querySelector('table.mc.vt');if(!t)return;
  items=collect(root);if(!items.length)return;
  bar=buildBar();
  const wrap=t.closest('.tbl')||t;wrap.before(bar);
  paintBar()}
 return {init};
})();

// thêm mục mới vào thanh menu (mọi trang)
const NAV=[['tin-tuc.html','Tin tức'],['luyen-nghe.html','Luyện nghe'],['on-tap.html','Ôn thẻ'],['thi-thu.html','Thi thử'],['hoi-ai.html','Hỏi AI'],['ung-dung.html','Ứng dụng']];
function nav(){const n=$('.topbar .nav');if(!n||n.dataset.f)return;n.dataset.f=1;const here=location.pathname.split('/').pop();
 NAV.forEach(([h,t])=>{if(h=='hoi-ai.html'&&!AI.on())return;const a=document.createElement('a');a.href=h;a.textContent=t;if(here==h)a.className='on';const lk=$('.lockbtn',n);lk?n.insertBefore(a,lk):n.append(a)})}
addEventListener('unlocked',()=>{nav();offlineBar();precache()});
return {$,$$,esc,R,ls,today,tts,spkBtn,addSpeakers,dialogs,rateBar,bindRate,P,dashboard,mcqHTML,bindMCQ,AI,comments,offlineStatus,precache,nav,MK,vocabListen:VL.init}})();

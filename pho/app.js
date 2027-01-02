/* Con phố biết đọc: trang chính của Đại Ca Nihongo.
   khung.js = khung khóa học, bai.js = đọc bài từ kho enc/, street.js = hình con phố.
   Tiến độ ghi vào đúng các khoá đang có (hn_prog_v1, hn_srs_v1, hn_game_v1) nên tài khoản, chuỗi ngày, XP và xếp hạng giữ nguyên. */
(()=>{'use strict';
const K=window.KHO,P=window.PHO,B=window.BAI,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const app=$('#app'),sheet=$('#sheet'),LVS=['N5','N4','N3','N2','N1'];
/* ---------- ghi nhớ ---------- */
const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},lw=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const lsr=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const KEY='pho_v1',M=Object.assign({furi:1,lv:''},ls(KEY,{})),save=()=>lw(KEY,M);
const member=()=>!!(lsr('hn_sess_v1')||lsr('hn_admin_sess_v1'));
const day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const prog=()=>Object.assign({days:{},seen:{},best:{},last:null},ls('hn_prog_v1',{}));
const srs=()=>{const s=ls('hn_srs_v1',{});return{c:s.c||{},n:s.n||{}}};
let D={};const naD=()=>{D=((ls('hn_game_v1',{}).p)||{}).done||{}};naD();
const ghiD=(id,v)=>{const g=ls('hn_game_v1',{});g.w=g.w||{};g.d=g.d||{};g.p=g.p||{};g.p.done=Object.assign(g.p.done||{},{[id]:v});g.p._t=Date.now();lw('hn_game_v1',g);D=g.p.done};
/* thẻ nhớ: cùng kho với trang Ôn tập thẻ; id = bài gốc + ':' + từ */
const dk=id=>{const m=id.match(/^khoa-(n\d)-(tv|kj|np)/);return m?m[1]+'_'+m[2]:''};
const nhac=(id,ok,moi)=>{const s=srs(),c=s.c[id];if(!c){s.c[id]={iv:ok?1:0,ef:ok?2.5:2.3,reps:ok?1:0,due:Date.now()+(ok?1:.5)*864e5};const k=dk(id);if(k){const n=s.n[day()]=s.n[day()]||{};n[k]=(n[k]||0)+1}}
 else if(!moi){const iv=ok?(c.iv?Math.round(Math.max(1,c.iv*c.ef)*10)/10:1):0,ef=ok?c.ef:Math.max(1.3,c.ef-.2);s.c[id]={iv,ef,reps:ok?c.reps+1:0,due:Date.now()+(ok?iv:.5)*864e5}}else return;lw('hn_srs_v1',s)};
const due=()=>{const n=Date.now(),c=srs().c;return Object.keys(c).filter(k=>c[k].due<=n).sort((a,b)=>c[a].due-c[b].due)};
/* giao diện sáng tối dùng chung khoá với các trang khác */
const toi=()=>{const v=lsr('hn_theme');return v?v==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const skin=()=>{document.documentElement.dataset.toi=toi()?1:0;document.documentElement.dataset.theme=toi()?'dark':'light';document.body.classList.toggle('nofuri',!M.furi);$('meta[name=theme-color]')?.setAttribute('content',toi()?'#14181b':'#eef1f2')};skin();
/* ---------- tiện ích ---------- */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ruby=s=>String(s||'').replace(/\{([^{}|]+)\|([^{}|]*)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
const plain=B.plain,mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},uniq=a=>[...new Set(a)];
const up=s=>s.replace(/^(.)/,m=>m.toUpperCase());
const js={};const lay=u=>js[u]||(js[u]=fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{delete js[u];throw e}));
const I={
 loa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
 di:'<svg viewBox="0 0 48 48"><path d="M6 20h22L18 10h9l15 14-15 14h-9l10-10H6z" fill="#000"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 v:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 pho:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21V9h7v12M10 21V4h8v17M2 21h20M18 8h3v7h-3M13 8h2M13 12h2M6 13h1.500"/></svg>',
 hoc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6c-2-1.700-5-2-9-2v14c4 0 7 .3 9 2 2-1.700 5-2 9-2V4c-4 0-7 .3-9 2zM12 6v14"/></svg>',
 on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/></svg>',
 thi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18H5zM8.500 8.500l1.500 1.500 2.500-3M8.500 15.500l1.500 1.500 2.500-3M15 9h1M15 16h1"/></svg>',
 nhat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 16 0zM12 4v16a2 2 0 0 0 3 1.500"/></svg>',
 trang:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg>',
 lui:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>',
 tim:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15.200 15.200L20 20"/></svg>',
 them:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'};
/* ---------- âm thanh: chỉ dùng bản thu, không dùng giọng máy của trình duyệt ---------- */
const nk=s=>String(s).normalize('NFKC').replace(/[（(][^）)]*[ぁ-んァ-ン][^）)]*[）)]/g,'').replace(/\s+/g,'');
let AI=null,AN=null;const mucLuc=()=>AI?Promise.resolve():Promise.all([lay('audio-index.json').catch(()=>null),lay('pho/am-nhat.json').catch(()=>null)]).then(([a,b])=>{if(a)AI=a;AN=b||{}});
const timAm=t=>{t=String(t).trim();const k=nk(t),id=K.am[t]||K.am[k]||(AI&&AI[k])||(AN&&AN[k]&&'p/'+AN[k]);return id||null};
const coAm=t=>!!timAm(plain(t));
const packs={},urls={};
const src=async id=>{if(K.pk&&K.pk[id]){if(urls[id])return urls[id];const[n,o,l]=K.pk[id];packs[n]=packs[n]||fetch('am'+n+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()});return urls[id]=URL.createObjectURL(new Blob([new Uint8Array(await packs[n],o,l)],{type:'audio/mpeg'}))}return id.startsWith('p/')?'pho/am/'+id.slice(2)+'.mp3':'audio/'+id+'.mp3'};
const au=new Audio();let turn=0;
const IM='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
addEventListener('pointerdown',()=>{if(au.src)return;au.src=IM;const p=au.play();p&&p.catch(()=>{})},{once:true,capture:true});
const say=async(t,el,xong)=>{t=plain(t).trim();const my=++turn;try{au.pause()}catch(e){}$$('.spk.on').forEach(x=>x.classList.remove('on'));if(!K.am[t]&&!AI)await mucLuc();if(my!==turn)return;
 let ds=[timAm(t)];if(!ds[0]){const p=(t.match(/[^。！？]+[。！？]*/g)||[]).map(x=>timAm(x));if(p.length>1&&p.every(Boolean))ds=p;else{if(el){el.classList.add('cam');el.disabled=true;toast(AI?'Câu này chưa có giọng đọc.':'Chưa tải được giọng đọc. Kiểm tra mạng rồi bấm lại nhé.');if(!AI){el.classList.remove('cam');el.disabled=false}}xong&&xong();return}}
 el&&el.classList.add('on');for(const id of ds){let u;try{u=await src(id)}catch(e){break}if(my!==turn)return;await new Promise(ok=>{au.onended=au.onerror=ok;au.onpause=()=>my!==turn&&ok();au.src=u;au.playbackRate=M.cham?.75:1;const p=au.play();p&&p.catch(ok)});if(my!==turn)return}
 el&&el.classList.remove('on');xong&&xong()};
const im=()=>{turn++;try{au.pause()}catch(e){}$$('.spk.on,.nghe.on').forEach(x=>x.classList.remove('on'))};
const spk=(t,c='')=>`<button class="spk ${c}" data-say="${esc(plain(t))}" aria-label="Nghe">${I.loa}</button>`;
document.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){e.stopPropagation();e.preventDefault();say(s.dataset.say,s)}});
/* ---------- danh sách bài ---------- */
const COL=['#0072c6','#e5001e','#00853d','#7a2a8f','#d96b00','#1b2f5b'];
const UN=[],KN={b:'bai',w:'tu',k:'kanji',t:'tong'},MIN={bai:8,tu:5,kanji:6,tong:5};
K.kana.h.forEach((u,i)=>UN.push({id:'h'+i,kind:'kana',lv:'N5',u,name:/hàng/.test(u.t)?'Chữ mềm '+u.t:u.t,face:u.c[0][0],min:5,sec:'Hiragana',src:[]}));
K.kana.k.forEach((u,i)=>UN.push({id:'k'+i,kind:'kana',lv:'N5',u,name:'Chữ cứng '+u.t,face:u.c[0][0],min:6,sec:'Katakana',src:[]}));
const CH={};LVS.forEach(lv=>{const L=K.lv[lv];CH[lv]=B.plan(lv,L.s).map((c,i)=>{const x=L.c[i],o={lv,n:c.n,np:c.np,t:x.t,v:x.v,u:[]};
 c.u.forEach((u,j)=>{const y=x.u[j],r={id:u.id,kind:u.k,lv,c:o,g:u.g,w:u.w||[],j:u.j||[],min:MIN[u.k],sub:y.s||'',name:u.k==='tong'?`Ôn cả chặng ${c.n}`:u.k==='kanji'?'Chữ Hán '+y.n:y.n};r.src=uniq([...(u.k==='bai'||u.k==='tong'?[c.np]:[]),...r.w.map(a=>a[0]),...r.j.map(a=>a[0])]);o.u.push(r);UN.push(r)});return o})});
const by=Object.fromEntries(UN.map(u=>[u.id,u])),SRC={};UN.forEach(u=>u.src.forEach(s=>(SRC[s]=SRC[s]||[]).push(u)));
let SE=prog().seen||{};
/* bài đã mở ở giao diện cũ (theo bài gốc) vẫn tính là đã học */
const isDone=id=>{if(D[id])return true;const u=by[id];return !!(u&&u.src.length&&u.src.every(s=>SE[s]))};
const lvNow=()=>{if(M.lv)return M.lv;const l=(prog().last||{}).id||'',m=l.match(/^khoa-(n\d)/);return m?m[1].toUpperCase():'N5'};
const dsHoc=lv=>UN.filter(u=>u.lv===lv&&!(u.kind==='kana'&&lv!=='N5'));
const next=()=>{const lv=lvNow(),i=LVS.indexOf(lv);for(const l of LVS.slice(i)){const u=dsHoc(l).find(u=>!isDone(u.id));if(u)return u}return UN.find(u=>!isDone(u.id))};
/* ---------- biển nào đã đọc được ---------- */
const SG=K.sg||{};
const known=()=>{const ch=new Set;UN.forEach(u=>{if(u.kind==='kana'&&isDone(u.id))u.u.c.forEach(c=>[...c[0]].forEach(x=>ch.add(x)))});
 const hang={'が':'か','ぎ':'き','ぐ':'く','げ':'け','ご':'こ','ざ':'さ','じ':'し','ず':'す','ぜ':'せ','ぞ':'そ','だ':'た','ぢ':'ち','づ':'つ','で':'て','ど':'と','ば':'は','び':'ひ','ぶ':'ふ','べ':'へ','ぼ':'ほ','ぱ':'は','ぴ':'ひ','ぷ':'ふ','ぺ':'へ','ぽ':'ほ'};
 const cao=LVS.indexOf(lvNow())>0;
 return s=>{if(/[一-鿿]/.test(s.w))return cao||(SG[s.w]?isDone(SG[s.w]):false);return cao||[...s.w].every(c=>{if(ch.has(c))return true;const k=c>='ァ'&&c!=='ー',h=k?String.fromCharCode(c.charCodeAt(0)-96):c,b=hang[h];return !!b&&ch.has(k?String.fromCharCode(b.charCodeAt(0)+96):b)&&isDone(k?'k5':'h10')})}};
const lit=()=>{const k=known();return P.S.filter(k)};
const N5=UN.filter(u=>u.lv==='N5');
const unitOf=s=>{if(/[一-鿿]/.test(s.w))return by[SG[s.w]];const keep=D;try{D={...D};for(const u of N5){if(D[u.id])continue;D[u.id]=1;if(known()(s))return u}}finally{D=keep}};
/* ---------- khung trang ---------- */
const TABS=[['','Phố','pho'],['hoc','Học','hoc'],['on','Ôn','on'],['thi','Thi','thi'],['nhat','Ở Nhật','nhat']];
const ten=()=>{if(!member())return '';const g=(ls('hn_dk_ho_so',null)||{}).goi;return String(g||lsr('hn_dk_ten')||'').replace(/^"|"$/g,'').trim().slice(0,24)};
const shell=(cur,h)=>{const t=ten();document.body.classList.remove('dang-hoc');app.innerHTML=`<header class="top${cur===''?' h':''}"><a class="brand" href="#/">Đại Ca Nihongo</a><nav class="nav" aria-label="Các phần">${TABS.map(([r,n,i])=>`<a href="#/${r}" ${r===cur?'aria-current="page"':''}>${I[i]}${n}</a>`).join('')}</nav><button class="ib" data-furi aria-pressed="${!!M.furi}" aria-label="Hiện cách đọc trên chữ Hán"><span class="jp">ふりがな</span></button><a class="ib" href="#/tim" aria-label="Tìm từ, tìm bài">${I.tim}</a><a class="ib" href="#/them" aria-label="Tài khoản và các mục khác">${t?`<span class="av">${esc(t[0].toUpperCase())}</span>`:I.them}</a></header><main>${h}</main>`;scrollTo(0,0);if(M.furi===0)document.body.classList.add('nofuri')};
document.addEventListener('click',e=>{if(e.target.closest('button[data-toi]')){const t=toi();try{localStorage.setItem('hn_theme',t?'light':'dark')}catch(x){}skin()}
 const f=e.target.closest('[data-furi]');if(f){M.furi=M.furi?0:1;save();skin();f.setAttribute('aria-pressed',!!M.furi);toast(M.furi?'Đang hiện cách đọc trên chữ Hán.':'Đã ẩn cách đọc trên chữ Hán.')}});
const toast=t=>{$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2400)};
const cho=(cur,t='Đang mở…')=>shell(cur,`<div class="pg"><p class="cho">${t}</p></div>`);
const loi=(cur,t)=>{shell(cur,`<div class="pg"><h1>Chưa mở được</h1><p>${t}</p><div class="row"><button class="btn go" data-lai>Thử lại</button><a class="btn" href="#/">Về phố</a></div></div>`);$('[data-lai]').onclick=route};
/* ---------- phố ---------- */
let seen=false;
const paint=svg=>{const k=known();$$('.sg',svg).forEach(g=>g.classList.toggle('on',k(P.S.find(s=>s.w===g.dataset.w))));$$('.bd',svg).forEach(b=>{const s=$$('.sg',b);b.classList.toggle('on',s.length?s.some(x=>x.classList.contains('on')):!!b.nextElementSibling?.classList.contains('on'))})};
const chuoi=()=>{const d=prog().days;let n=0,t=Date.now();if(!d[day(t)])t-=864e5;while(d[day(t)]){n++;t-=864e5}return n};
const pho=()=>{const n=next(),L=lit().length,T=P.S.length,d=due().length,lv=lvNow(),da=Object.keys(D).length||Object.keys(SE).length,ch=chuoi(),moi=!da&&!M.lv;
 const ct=n&&n.c?`${lv==='N5'?'':n.lv+', c'}${lv==='N5'?'C':''}hặng ${n.c.n}: ${n.name}`:n?n.name:'';
 const full=L===T,DL=dsHoc(lv),dn=DL.filter(u=>isDone(u.id)).length;
 shell('',`<div class="home" style="--p:${Math.round(30+L/T*70)}%"><div class="hero"><div class="say"><h1>Học tới đâu,<br>phố sáng tới đó</h1><p>${full&&lv!=='N5'?`Bạn đang học ${lv}, xong <b>${dn}</b> trên ${DL.length} bài.`:`Bạn đọc được <b>${L}</b> trên ${T} biển hiệu của con phố này.`}</p></div>
 ${n?`<a class="hang" href="#/bai/${n.id}"><span class="b"><strong>${da||M.lv?'Học tiếp':'Bắt đầu học'}</strong><small>${ct}, ${n.min} phút</small>${I.di}</span></a>`:`<a class="hang" href="#/on"><span class="b"><strong>Ôn lại</strong><small>Bạn đã học hết cả 5 cấp</small>${I.di}</span></a>`}</div>
 <div class="view" tabindex="-1">${P.svg}</div></div>
 <div class="asphalt"><div class="in">${moi?`<p class="bi">Bạn đã biết chữ cái rồi? <a href="#/hoc">Chọn cấp từ N5 tới N1</a></p>`:''}${L<T?`<button class="peek" aria-pressed="false">Xem phố lúc học xong N5</button>`:''}
 <div class="today"><a href="#/on"><b>Ôn hôm nay</b><span>${d?'Những từ sắp quên':'Chưa có từ nào tới hạn'}</span><i>${d>999?'999+':d}</i></a><a href="#/thi"><b>Thử sức</b><span>Đề ngắn mỗi ngày, đề chính thức thứ Bảy</span></a><a href="#/nhat"><b>Ở Nhật</b><span>Nói gì khi đi chợ, đi khám, đi làm</span></a>
 <a href="#/tin"><b>Tin hôm nay</b><span data-tin>Đọc tin Nhật có dịch và câu hỏi</span></a><a href="game/index.html"><b>Trò chơi</b><span>Hành trình đến Edo, đấu trùm ôn từ</span></a><a href="cong-dong.html"><b>Cộng đồng</b><span>${ch?`Bạn đã học ${ch} ngày liền. Khoe với mọi người`:'Hỏi bài, khoe thành tích, kết bạn học'}</span></a></div></div></div>`);
 const v=$('.view'),svg=$('.pho');paint(svg);
 let tgt=null;if(n&&L<T){let best=null;const i0=N5.indexOf(n);const cand=P.S.filter(s=>!$(`.sg[data-w="${s.w}"]`,svg).classList.contains('on')).map(s=>[s,N5.indexOf(unitOf(s))]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]);best=cand.find(x=>x[1]>=i0)||cand[0];if(best)tgt=$(`.sg[data-w="${best[0].w}"]`,svg)}
 const k=()=>svg.getBoundingClientRect().height/P.H;
 if(tgt){const bb=tgt.getBoundingClientRect(),o=svg.getBoundingClientRect(),cx=(bb.x-o.x+bb.width/2)/k(),y=(bb.y-o.y)/k()-12;
  svg.insertAdjacentHTML('beforeend',`<g transform="translate(${cx} ${y})"><g class="pin"><path d="M0 0l-22 -26h12v-30h20v30h12z"/></g></g>`);
  v.scrollLeft=Math.max(0,cx*k()-v.clientWidth*(innerWidth>900?.35:.45))}
 if(!seen&&L<T&&!matchMedia('(prefers-reduced-motion:reduce)').matches){seen=true;svg.classList.add('all');setTimeout(()=>{if($('.peek')?.getAttribute('aria-pressed')!=='true')svg.classList.remove('all')},1500)}
 const pk=$('.peek');if(pk)pk.onclick=()=>{const on=pk.getAttribute('aria-pressed')!=='true';svg.classList.toggle('all',on);pk.setAttribute('aria-pressed',on);pk.textContent=on?'Trở về phố của bạn hôm nay':'Xem phố lúc học xong N5';v.scrollIntoView({block:'end',behavior:'smooth'})};
 const tap=g=>{const s=P.S.find(x=>x.w===g.dataset.w),on=g.classList.contains('on'),u=!on&&unitOf(s);
  open(on?`<div class="big">${s.w}</div><div class="rom">${s.r}${spk(s.w)}</div><p class="mean" style="text-align:center;color:var(--ink)">${s.vi}</p><p style="text-align:center">${s.note}.</p>`
  :`<div class="big" style="color:var(--soft)">${s.w}</div><h3>Biển này bạn chưa đọc được</h3><p>${u?`Học xong bài “${u.name}” là đọc được.`:'Sẽ gặp ở chặng sau.'}</p><div class="row">${u?`<a class="btn go" href="#/bai/${u.id}">Học bài đó</a>`:''}<button class="btn" data-hint>Xem luôn nghĩa</button></div>`);
  const h=$('[data-hint]',sheet);if(h)h.onclick=()=>{h.parentElement.outerHTML=`<div class="rom">${s.r}${spk(s.w)}</div><p class="mean" style="text-align:center;color:var(--ink)">${s.vi}</p>`}};
 svg.addEventListener('click',e=>{const g=e.target.closest('.sg');g&&!keo&&tap(g)});svg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('.sg');if(g){e.preventDefault();tap(g)}}});
 /* máy tính: kéo ngang bằng chuột */
 let sx=null,sl=0,keo=false;v.onpointerdown=e=>{keo=false;if(e.pointerType==='mouse'){sx=e.clientX;sl=v.scrollLeft}};v.onpointermove=e=>{if(sx!==null&&e.buttons){if(Math.abs(e.clientX-sx)>5)keo=true;v.scrollLeft=sl-(e.clientX-sx)}};v.onpointerup=v.onpointerleave=()=>sx=null};
let back=null;
const open=h=>{back=document.activeElement;sheet.innerHTML=`<div role="dialog" aria-modal="true">${h}<div class="row"><button class="btn" data-close style="width:100%">Đóng</button></div></div>`;sheet.hidden=false;$('.btn',sheet)?.focus({preventScroll:true})};
const close=()=>{if(!sheet.hidden){sheet.hidden=true;back?.focus?.({preventScroll:true})}};
sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('[data-close]')||e.target.closest('a'))close()});document.addEventListener('keydown',e=>e.key==='Escape'&&close());
/* ---------- học ---------- */
const LT={N5:['Từ con số 0','Chào hỏi, mua đồ, hỏi đường, kể việc hằng ngày.'],N4:['Nói chuyện thường ngày','Kể lại lời người khác, xin phép, nêu lý do, nói lịch sự.'],N3:['Cầu nối lên trung cấp','Đọc thông báo, nói chuyện ở chỗ làm, hiểu tin ngắn.'],N2:['Làm việc bằng tiếng Nhật','Mẫu câu văn viết, báo chí, trao đổi trong công ty.'],N1:['Trình độ cao nhất','Văn trang trọng và sắc thái tinh tế của người bản xứ.']};
const hoc=q=>{const lv=LVS.includes((q||'').toUpperCase())?q.toUpperCase():lvNow(),n=next(),L=K.lv[lv],tong=a=>a.reduce((x,y)=>x+y[1],0);
 const tile=(u,i)=>`<a href="#/bai/${u.id}" class="${isDone(u.id)?'x':u===n?'n':''}" style="--s:${COL[i%6]}"><span class="jp">${u.face}</span><small>${u.u.t}</small></a>`;
 const cs=CH[lv],cur=n&&n.c&&n.lv===lv?n.c.n:(cs.find(c=>c.u.some(u=>!isDone(u.id)))||{}).n;
 const dong=u=>`<a href="#/bai/${u.id}" class="${isDone(u.id)?'done':''}${u===n?' nay':''}"><span class="ck">${I.v}</span><span><b class="${u.kind==='tong'?'':'jp'}">${u.kind==='tu'?'Từ mới: ':''}${u.name}</b><small>${u.kind==='tong'?'12 câu, đúng 10 câu là qua':u.sub+(u.kind==='tu'||u.kind==='bai'||u.kind==='kanji'?'…':'')}</small></span><small>${u.min} phút</small></a>`;
 const ruot=c=>c.u.map(dong).join('')+`<p class="goc">Xem dạng bảng: ${uniq(c.u.flatMap(u=>u.src)).map(s=>`<a href="lesson.html?id=${s}">${/-np-/.test(s)?'ngữ pháp':/-tv-/.test(s)?'từ vựng '+s.slice(-2):'chữ Hán '+s.slice(-2)}</a>`).join(', ')}</p>`;
 shell('hoc',`<div class="pg"><div class="lvs" role="tablist">${LVS.map(l=>{const a=dsHoc(l),p=Math.round(a.filter(u=>isDone(u.id)).length/a.length*100);return `<a role="tab" aria-selected="${l===lv}" href="#/hoc/${l.toLowerCase()}"><b>${l}</b><small>${p}%</small></a>`}).join('')}</div>
 <h1>${LT[lv][0]}</h1><p>${LT[lv][1]} ${cs.length} chặng, ${tong(L.s.tv).toLocaleString('vi-VN')} từ, ${tong(L.s.np)} mẫu câu, ${tong(L.s.kj).toLocaleString('vi-VN')} chữ Hán.</p>
 ${lv===lvNow()?(n&&n.lv===lv?`<div class="row"><a class="btn go" href="#/bai/${n.id}">Học tiếp:&nbsp;<span class="jp">${n.name}</span></a></div>`:''):`<div class="row"><button class="btn go" data-lv="${lv}">Học cấp ${lv} từ bây giờ</button></div>`}
 ${lv==='N5'?`<h2>Bảng chữ cái</h2><p style="color:var(--soft)">Hiragana là chữ mềm, dùng cho từ gốc Nhật. Katakana là chữ cứng, dùng cho từ mượn nước ngoài.</p>
 <div class="pl">${UN.filter(u=>u.sec==='Hiragana').map(tile).join('')}</div><div class="pl">${UN.filter(u=>u.sec==='Katakana').map(tile).join('')}</div>
 <div class="row"><a class="btn" href="#/bai/kt">Tôi biết chữ cái rồi, kiểm tra 12 câu</a></div><h2>25 chặng N5</h2>`:`<h2>${cs.length} chặng ${lv}</h2>`}
 <p style="color:var(--soft)">Mỗi bài 5 tới 8 phút. Học theo thứ tự là dễ nhất, nhưng bài nào cũng mở được.</p>
 <div class="fl">${cs.map(c=>{const d=c.u.filter(u=>isDone(u.id)).length;return `<details data-c="${c.n}" ${c.n===cur?'open':''}><summary><span class="no">${c.n}</span><span><b>${c.t}</b><small>${c.v}</small></span><span class="pc">${d}/${c.u.length}</span></summary><div class="ls">${c.n===cur?ruot(c):''}</div></details>`}).join('')}</div>
 ${lv==='N1'?'<h2>Bài riêng cho N1</h2><div class="li"><a href="#/thi/n1"><span class="pl2" style="background:#7a2a8f">長文</span><span><b>Đọc hiểu và kaiwa mỗi ngày</b><small>Bài văn dài có dịch từng câu, hội thoại chỗ làm</small></span></a></div>':''}</div>`);
 $$('.fl details').forEach(d=>d.addEventListener('toggle',()=>{const l=$('.ls',d);if(d.open&&!l.children.length)l.innerHTML=ruot(cs[d.dataset.c-1])}));
 const b=$('[data-lv]');if(b)b.onclick=()=>{M.lv=lv;save();toast(`Từ giờ trang chủ sẽ dẫn bạn học ${lv}.`);hoc(lv);scrollTo(0,0)}};
/* ---------- mở kho bài: chỉ tải đúng gói cần dùng ---------- */
const L={},goiP={};
const goi=n=>goiP[n]||(goiP[n]=(async()=>{const r=await LOCK.mo();if(r!==true)throw r;window.LESSONS=window.LESSONS||[];await LOCK.load(n);/* gói 'lessons' khai báo const LESSONS nên phải đọc tên trần */LESSONS.forEach(l=>L[l.id]=l)})().catch(e=>{delete goiP[n];throw e}));
const cua=id=>{const m=id.match(/^khoa-(n\d)-(np|tv|kj)-/);return m?`course_${m[1]}_${m[2]}`:'lessons'};
const baiGoc=async ids=>{await Promise.all(uniq(ids.map(cua)).map(goi));return ids.map(i=>L[i]).filter(Boolean)};
const memo={};const nho=(k,f)=>memo[k]||(memo[k]=f());
const tuCua=id=>nho('w'+id,()=>L[id]?B.words(L[id]):[]),chuCua=id=>nho('k'+id,()=>L[id]?B.kanji(L[id]):[]),mauCua=id=>nho('g'+id,()=>{if(!L[id])return{g:[],more:[]};const g=B.grams(L[id]),c=(js['cat'+id.slice(5,7)]||{})[id];g.g.forEach((x,i)=>{x.key=id+':'+plain(x.t);x.ex.forEach((e,j)=>{const u=c&&c[x.i!=null?x.i:i]&&c[x.i!=null?x.i:i][j];e.t=u?B.tiles(e.j,u):[]})});return g});
const lat=(ds,f)=>ds.flatMap(([id,a,b])=>f(id).slice(a,b));
const catTai=lv=>lay('pho/cat-'+lv.toLowerCase()+'.json').then(d=>js['cat'+lv.toLowerCase()]=d).catch(()=>{});
const netTai=c=>lay(`pho/net/${c.lv.toLowerCase()}-${c.n}.json`).then(d=>Object.assign(K.net,d)).catch(()=>{});
/* nội dung một bài ngắn: từ, mẫu câu, chữ Hán (kèm vốn từ của cả chặng để làm câu nhiễu) */
const noiDung=async u=>{if(u.kind==='kana')return{};const c=u.c,all=u.kind==='tong'?uniq(c.u.flatMap(x=>x.src)):u.src;
 await Promise.all([baiGoc(all),mucLuc(),u.kind==='bai'||u.kind==='tong'?catTai(u.lv):0,u.kind==='kanji'?netTai(c):0]);
 const w=u.kind==='tong'?c.u.flatMap(x=>lat(x.w,tuCua)):lat(u.w,tuCua),k=u.kind==='tong'?c.u.flatMap(x=>lat(x.j,chuCua)):lat(u.j,chuCua),G=mauCua(c.np);
 const pool=uniq(u.src.filter(s=>/-tv-/.test(s))).flatMap(tuCua),kp=uniq(u.src.filter(s=>/-kj-/.test(s))).flatMap(chuCua);
 return{w,k,g:u.kind==='bai'?G.g[u.g]:null,G,pool:pool.length?pool:w,kp:kp.length?kp:k}};
/* ---------- nhãn cấu trúc ngữ pháp cho người mới ---------- */
const NH=[['普通形','thể thường'],['辞書形','thể từ điển'],['受身形','thể bị động'],['受身','thể bị động'],['使役','thể sai khiến'],['命令形','thể mệnh lệnh'],['場所','nơi chốn'],['乗り物','phương tiện'],['疑問詞','từ để hỏi'],['助数詞','từ đếm'],['数詞','số'],['時間','thời gian'],['期間','khoảng thời gian'],['他動詞','tha động từ'],['自動詞','tự động từ'],['助詞','trợ từ']];
const nhan=c=>{let s=esc(c).replace(/&lt;\/?b&gt;/g,'');
 s=s.replace(/^今 \+ số \+ 時 \+ số \+ 分 です$/,'{今|いま} [số] {時|じ} [số] {分|ふん} です').replace(/行きます\/来ます/,'[động từ di chuyển]').replace(/V di chuyển/,'[động từ di chuyển]').replace(/V phủ định/,'[động từ phủ định]').replace(/thời điểm cụ thể/,'[thời điểm cụ thể]').replace(/\+ khẳng định/,'[câu khẳng định]').replace(/(です|ですか) \/ /g,'$1, ')
  .replace(/N[（(](場所|乗り物|人|時|時間)[）)]/g,(_,x)=>'['+({人:'người',時:'giờ'}[x]||NH.find(n=>n[0]===x)[1])+']');
 const dong=s.split(/／(?![^（(]*[）)])/).map(v=>{NH.forEach(([j,t])=>v=v.split(j).join('['+t+']'));
  v=v.replace(/V[（(]([^）)]*)[）)]/g,'[động từ ($1)]').replace(/N[（(]([^）)]*)[）)]/g,'[danh từ ($1)]').replace(/A[（(]([^）)]*)[）)]/g,'[tính từ ($1)]')
   .replace(/V(る|た|て|ない|ます|よう|ば|ている|ていた|た形|て形|ない形|ます形)(?![ぁ-ん])(\s*[（(][^）)]*[）)])?/g,(_,f,x)=>`[động từ ${f}${x?' '+x.trim().replace(/^[（(](.*)[）)]$/,'($1)'):''}]`)
   .replace(/(^|[^A-Za-zÀ-ỹ\[])N(\d?)(?![A-Za-zÀ-ỹ0-9])/g,'$1[danh từ$2]').replace(/(^|[^A-Za-zÀ-ỹ\[])V(\d?)(?![A-Za-zÀ-ỹ0-9])/g,'$1[động từ$2]').replace(/(^|[^A-Za-zÀ-ỹ\[])A(?=[いな])/g,'$1[tính từ]').replace(/(danh từ|động từ)(\d)/g,'$1 $2').replace(/\s*[+＋]\s*/g,' ');
  return `<div class="fo">${ruby(v).replace(/\[([^\[\]]+)\]/g,'<i>$1</i>')}</div>`});return dong.join('')};
const chu=s=>ruby(String(s||'').replace(/<(?!\/?b>)[^>]+>/g,''));
/* ---------- tạo bước học ---------- */
const ROM=Object.fromEntries(K.kana.h.concat(K.kana.k).flatMap(u=>u.c.map(c=>[c[0],c[1]])));
const KW=K.kana.h.concat(K.kana.k).flatMap(u=>u.w.map(([w,v])=>({id:'kana:'+w,w,r:'',vi:v})));
const vi=w=>w.vi;
const head=s=>(plain(s).replace(/^[(（][^)）]*[)）]\s*/,'')||plain(s).replace(/[()（）]/g,'')).split(/[,(;/]/)[0].trim().toLowerCase(),near=(a,b)=>{const x=head(a),y=head(b);return !x||!y||x===y||x.startsWith(y+' ')||y.startsWith(x+' ')||plain(a).toLowerCase().split(/[,;/]\s*/).includes(y)||plain(b).toLowerCase().split(/[,;/]\s*/).includes(x)};
const pick=(ok,pool,n=3)=>mix([ok,...mix(uniq(pool.filter(x=>x&&x!==ok&&!near(x,ok)))).slice(0,n)]);
/* cách đọc sai hay nhầm: âm đục, âm ngắt, trường âm */
const DUC={'か':'が','き':'ぎ','く':'ぐ','け':'げ','こ':'ご','さ':'ざ','し':'じ','す':'ず','せ':'ぜ','そ':'ぞ','た':'だ','て':'で','と':'ど','は':'ば','ひ':'び','ふ':'ぶ','へ':'べ','ほ':'ぼ'},TRONG=Object.fromEntries(Object.entries(DUC).map(([a,b])=>[b,a]));
const nham=r=>{const o=new Set,a=[...r];a.forEach((c,i)=>{if(DUC[c]&&i)o.add(a.slice(0,i).join('')+DUC[c]+a.slice(i+1).join(''));if(TRONG[c])o.add(a.slice(0,i).join('')+TRONG[c]+a.slice(i+1).join(''));if(c==='っ')o.add(a.slice(0,i).join('')+a.slice(i+1).join(''));if(/[うい]/.test(c)&&i&&/[おこごそぞとどのほぼもよょろゅゆくぐすつぬふむるえけせてねへめれ]/.test(a[i-1]))o.add(a.slice(0,i).join('')+a.slice(i+1).join(''))});if(/[ょゅ]$/.test(r))o.add(r+'う');else if(/[おこそとのほもよろ]$/.test(r))o.add(r+'う');o.delete(r);return[...o].filter(Boolean)};
const docSai=(r,pool)=>{const a=mix(nham(r)).slice(0,2),b=mix(uniq(pool.filter(x=>x&&x!==r&&!a.includes(x)))).sort((x,y)=>Math.abs(x.length-r.length)-Math.abs(y.length-r.length));return mix([r,...a,...b.slice(0,3-a.length)])};
const giai=w=>`${plain(w.w)}${w.r?' ('+w.r+')':''}: ${w.vi}`;
const Q={
 jv:(w,pool)=>({t:'opt',q:'Từ này nghĩa là gì?',big:w.w,snd:w.w,o:pick(vi(w),pool.map(vi)),a:vi(w),key:w.id,why:giai(w)}),
 vj:(w,pool)=>({t:'opt',ja:1,q:`“${esc(w.vi)}” tiếng Nhật là gì?`,o:pick(w.w,pool.filter(x=>x===w||!near(x.vi,w.vi)).map(x=>x.w)),a:w.w,key:w.id,after:w.w,why:giai(w)}),
 nv:(w,pool)=>coAm(w.w)?({t:'opt',q:'Nghe và chọn nghĩa',ear:w.w,o:pick(vi(w),pool.map(vi)),a:vi(w),key:w.id,why:giai(w)}):Q.jv(w,pool),
 doc:(w,pool)=>({t:'opt',ja:1,q:'Từ này đọc là gì?',big:plain(w.w),snd2:w.w,o:docSai(w.r,pool.map(x=>x.r)),a:w.r,key:w.id,why:giai(w)}),
 fill:(q,key)=>{const a=q.o[q.c],f=B.lap(q.q,a);return{t:'opt',ja:1,q:`Điền vào chỗ trống${q.v?`: “${q.v}”`:''}`,big:q.q.replace(/＿+/g,'＿＿'),sm:1,o:mix(q.o),a,after:f,key,why:plain(f)}},
 ord:(e,key)=>({t:'ord',q:`Xếp thành câu: “${e.v}”`,a:e.t,j:e.j,key,why:plain(e.j)}),
 chu:(x,pool)=>{const w=x.w[0];if(w)return{t:'opt',q:'Từ này đọc là gì?',ja:1,big:w[0],snd2:w[0],o:docSai(w[1],pool.flatMap(y=>y.w.map(z=>z[1]))),a:w[1],key:x.id,why:`${w[0]} (${w[1]}): ${w[2]}`};
  /* chữ chỉ có câu ví dụ: hỏi cách đọc của từ in đậm trong câu */
  const m=(x.ex||'').match(/<b>([\s\S]*?)<\/b>/),t=m&&m[1],r=t&&B.kana(t),p=t&&plain(t);if(!p||!/[一-鿿々]/.test(p)||r===p)return null;
  return{t:'opt',q:`Từ in đậm đọc là gì? “${x.ev||''}”`,ja:1,big:esc(plain(x.ex.replace(m[0],'§§'))).replace('§§',`<b>${esc(p)}</b>`),sm:1,o:docSai(r,pool.map(y=>{const n=(y.ex||'').match(/<b>([\s\S]*?)<\/b>/);return n?B.kana(n[1]):''})),a:r,key:x.id,after:x.ex,why:`${p} (${r}), chữ ${x.k} là ${x.vi}`}},
 nghiachu:(x,pool)=>({t:'opt',two:1,ja:1,q:`Chữ nào là “${esc(x.vi)}”?`,o:pick(x.k,pool.filter(y=>y===x||!near(y.vi,x.vi)).map(y=>y.k)),a:x.k,key:x.id,why:`${x.k}, Hán Việt ${x.hv}: ${x.vi}`})};
const coHan=w=>w.r&&/[一-鿿々]/.test(plain(w.w));
const kanaSteps=u=>{const s=[],cs=u.u.c,all=cs.map(c=>c[0]),g=[];for(let i=0;i<cs.length;i+=3)g.push(cs.slice(i,i+3));if(g.length>1&&g[g.length-1].length===1)g[g.length-2].push(...g.pop());
 const old=UN.slice(0,UN.indexOf(u)).filter(x=>x.sec===u.sec).flatMap(x=>x.u.c.map(c=>c[0])),so=x=>!/nghỉ|dài/.test(x[1]);
 const px=(ok,pool,n=3)=>mix([ok,...mix(uniq(pool.filter(x=>x&&x!==ok))).slice(0,n)]);
 g.forEach(part=>{part.forEach(c=>s.push({t:'kana',c}));mix(part.filter(so)).forEach((c,i)=>{const pool=[...all.filter(x=>x!==c[0]&&ROM[x]!==c[1]&&!/nghỉ|dài/.test(ROM[x])),...mix(old).slice(0,2)];
   s.push(i%2?{t:'opt',q:`Chữ này đọc là gì?`,big:c[0],snd:c[0],o:px(c[1],pool.map(x=>ROM[x])),a:c[1],why:`${c[0]} đọc là ${c[1]}`}:{t:'opt',two:1,ja:1,q:'Nghe và chọn chữ',ear:c[0],o:px(c[0],pool),a:c[0],why:`${c[0]} đọc là ${c[1]}`})})});
 const ws=u.u.w.map(([w,v])=>({id:'kana:'+w,w,r:'',vi:v}));ws.forEach(w=>s.push({t:'word',w}));mix(ws).slice(0,4).forEach((w,i)=>s.push((i%2?Q.jv:Q.nv)(w,ws)));
 mix(cs.filter(so)).slice(0,3).forEach(c=>s.push({t:'opt',two:1,ja:1,q:`Chữ nào đọc là “${c[1]}”?`,o:px(c[0],all.filter(x=>ROM[x]!==c[1]&&!/nghỉ|dài/.test(ROM[x])).concat(mix(old).filter(x=>ROM[x]!==c[1]).slice(0,2))),a:c[0],snd2:c[0],why:`${c[0]} đọc là ${c[1]}`}));return s};
const hocTu=(s,w,pool)=>{const g=[];for(let i=0;i<w.length;i+=3)g.push(w.slice(i,i+3));if(g.length>1&&g[g.length-1].length===1)g[g.length-2].push(...g.pop());g.forEach(p=>{p.forEach(x=>s.push({t:'tu',w:x}));mix(p).forEach((x,j)=>s.push((j%2?Q.nv:Q.jv)(x,p.concat(mix(pool).slice(0,6)))))})};
const baiSteps=(u,d)=>{const s=[],w=d.w,pool=d.pool,g=d.g;hocTu(s,w,pool);
 if(g){s.push({t:'mau',g});g.q.slice(0,3).forEach(q=>s.push(Q.fill(q,g.key)));g.ex.filter(e=>e.t.length>2&&e.t.length<10).forEach(e=>s.push(Q.ord(e,g.key)))}
 mix(w).slice(0,4).forEach((x,i)=>s.push(u.lv!=='N5'&&i%2&&coHan(x)?Q.doc(x,pool):Q.vj(x,w.concat(mix(pool).slice(0,4)))));return s};
const tuSteps=(u,d)=>{const s=[];hocTu(s,d.w,d.pool);mix(d.w).forEach((x,i)=>s.push(i%2&&coHan(x)?Q.doc(x,d.pool):Q.vj(x,d.w.concat(mix(d.pool).slice(0,4)))));return s};
const kanjiSteps=(u,d)=>{const s=[],k=d.k,ws=k.flatMap(x=>x.w);k.forEach(x=>{s.push({t:'kj',k:x});const q=Q.chu(x,d.kp);if(q)s.push(q)});
 mix(k).forEach(x=>s.push(Q.nghiachu(x,k.length>3?k:k.concat(d.kp))));
 mix(ws).slice(0,4).forEach(w=>s.push({t:'opt',q:'Từ này nghĩa là gì?',big:w[0],snd:w[0],o:pick(w[2],ws.map(y=>y[2]).concat(d.kp.flatMap(x=>x.w.map(y=>y[2])))),a:w[2],why:`${w[0]} (${w[1]}): ${w[2]}`}));return s};
const tongSteps=(u,d)=>{const w=mix(d.w).slice(0,5),k=mix(d.k).map(x=>Q.chu(x,d.kp)).filter(Boolean).slice(0,2),gs=d.G.g,f=mix(gs.flatMap(g=>g.q.map(q=>Q.fill(q,g.key)))).slice(0,3),o=mix(gs.flatMap(g=>g.ex.filter(e=>e.t.length>3&&e.t.length<9).map(e=>Q.ord(e,g.key)))).slice(0,2);
 const r=[...w.map((x,i)=>i%3===2&&coHan(x)?Q.doc(x,d.w):[Q.jv,Q.nv,Q.vj][i%3](x,d.w)),...k,...f,...o],du=mix(d.w.filter(x=>!w.includes(x)));while(r.length<12&&du.length)r.push(Q.vj(du.pop(),d.w));return mix(r)};
const ktSteps=()=>{const a=K.kana.h.slice(0,11).flatMap(u=>u.c),b=K.kana.k.slice(0,5).flatMap(u=>u.c).filter(c=>c[0]!=='ー'),f=(l,n)=>mix(l).slice(0,n).map(c=>({t:'opt',q:'Chữ này đọc là gì?',big:c[0],o:mix([c[1],...mix(uniq(l.map(x=>x[1]).filter(x=>x!==c[1]))).slice(0,3)]),a:c[1],snd2:c[0],why:`${c[0]} đọc là ${c[1]}`}));return[...f(a,7),...f(b,5)]};
/* ôn: lấy thẻ tới hạn, chỉ mở tối đa 3 gói bài một lượt cho nhanh */
const onTai=async tat=>{let d=due();const box=Object.keys(srs().c);if(!d.length||tat)d=d.length?d:mix(box);const s=[],go=[];for(const k of d){if(s.length>=15)break;const g=k.startsWith('kana:')?'':cua(k.split(':')[0]);if(g&&!go.includes(g)){if(go.length>=3)continue;go.push(g)}s.push(k)}
 await Promise.all([mucLuc(),...go.map(goi)]);return s.map((k,i)=>{const id=k.split(':')[0];if(id==='kana'){const w=KW.find(x=>x.id===k);return w&&[Q.jv,Q.nv,Q.vj][i%3](w,KW)}
  if(/-tv-/.test(id)){const p=tuCua(id),w=p.find(x=>x.id===k);return w&&(i%4===3&&coHan(w)?Q.doc(w,p):[Q.jv,Q.nv,Q.vj][i%3](w,p))}
  if(/-kj-/.test(id)){const p=chuCua(id),x=p.find(y=>y.id===k);return x&&(i%2&&Q.chu(x,p)||Q.nghiachu(x,p))}
  if(/-np-/.test(id)){const G=mauCua(id).g,g=G.find(x=>x.key===k);return g&&(g.q.length?Q.fill(mix(g.q)[0],k):{t:'opt',q:'Mẫu này nghĩa là gì?',big:g.t,sm:1,o:pick(plain(g.n),G.map(x=>plain(x.n))),a:plain(g.n),key:k,why:plain(g.t)+': '+plain(g.n)})}}).filter(Boolean)};
/* ---------- vẽ nét chữ ---------- */
const grid='<path class="gr" d="M54.500 3v103M3 54.500h103"/>';
const net=(ch,an)=>{const p=K.net[ch]||[];return `<svg viewBox="0 0 109 109">${grid}${p.map(d=>`<path class="gh" d="${d}"/>`).join('')}${an?p.map((d,i)=>`<path class="sk an" pathLength="1" d="${d}" style="animation-delay:${.25+i*.62}s"/>`).join(''):'<g class="my"></g>'}</svg>`};
const write=(box,ch,done)=>{const p=K.net[ch]||[];let i=0;box.innerHTML=net(ch,0)+'<canvas></canvas>';const svg=$('svg',box),my=$('.my',box),cv=$('canvas',box),cx=cv.getContext('2d'),D=devicePixelRatio||1;cv.width=cv.clientWidth*D;cv.height=cv.clientHeight*D;
 const ends=d=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const l=e.getTotalLength();return[e.getPointAtLength(0),e.getPointAtLength(l/2),e.getPointAtLength(l)]};
 const mark=()=>{$('.hd',svg)?.remove();if(i<p.length){const[a]=ends(p[i]);svg.insertAdjacentHTML('beforeend',`<circle class="hd" cx="${a.x}" cy="${a.y}" r="5"/>`)}};mark();let pts=null;
 const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.x)/r.width*109,y:(e.clientY-r.y)/r.height*109}};
 cv.onpointerdown=e=>{if(i>=p.length)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}pts=[pt(e)]};
 cv.onpointermove=e=>{if(!pts)return;const q=pt(e),o=pts[pts.length-1];pts.push(q);const s=cv.width/109;cx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--info');cx.lineWidth=6*s;cx.lineCap='round';cx.beginPath();cx.moveTo(o.x*s,o.y*s);cx.lineTo(q.x*s,q.y*s);cx.stroke()};
 cv.onpointerup=cv.onpointercancel=()=>{if(!pts)return;const[a,m,b]=ends(p[i]),n=pts.length,h=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y);const ok=h(pts[0],a)<24&&h(pts[n-1],b)<26&&h(pts[n>>1],m)<34;pts=null;cx.clearRect(0,0,cv.width,cv.height);
  if(ok){my.insertAdjacentHTML('beforeend',`<path class="sk" d="${p[i]}"/>`);i++;if(i>=p.length)done(true)}else done(false,i);mark()}};
/* ---------- ghi bài đã xong vào tiến độ chung ---------- */
const ghiXong=(u,ok,n)=>{const moi=!D[u.id];ghiD(u.id,[Date.now(),ok,n]);const p=prog();p.days[day()]=1;
 u.src.forEach(s=>{const a=SRC[s];if(p.seen[s]&&p.best[s])return;if(a.every(x=>D[x.id])){const t=a.reduce((r,x)=>[r[0]+D[x.id][1],r[1]+D[x.id][2]],[0,0]),q=(L[s]&&(L[s].quiz||[]).length)||10,title=L[s]?L[s].title:s;p.seen[s]=Date.now();p.last={id:s,title};const b={ok:Math.round(t[0]/Math.max(1,t[1])*q),n:q,title,t:Date.now()},o=p.best[s];if(!o||b.ok/b.n>=o.ok/o.n)p.best[s]=b}});
 lw('hn_prog_v1',p);SE=p.seen;return moi};
/* đã biết bảng chữ cái: đánh dấu xong cả phần chữ */
const kanaXong=()=>UN.forEach(u=>{if(u.kind==='kana'&&!D[u.id])ghiD(u.id,[Date.now(),1,1])});
/* ---------- chạy bài ---------- */
let ra=null;
const run=async id=>{const u=by[id],kind=u?u.kind:id,test=kind==='tong'||kind==='kt',my=ra={};
 const title=u?u.name:id==='kt'?'Kiểm tra bảng chữ cái':'Ôn từ',quit=()=>{im();location.hash=kind==='on'?'#/on':u?(u.kind==='kana'?'#/hoc/n5':'#/hoc/'+u.lv.toLowerCase()):id==='kt'?'#/hoc/n5':'#/'};
 document.body.classList.add('dang-hoc');
 app.innerHTML=`<section class="les" aria-label="${esc(title)}"><header><button class="ib" data-quit aria-label="Thoát bài">${I.x}</button><div class="bar"><i style="width:0"></i></div><button class="ib" data-cham aria-pressed="${!!M.cham}" aria-label="Đọc chậm">Chậm</button><button class="ib" data-furi aria-pressed="${!!M.furi}" aria-label="Hiện cách đọc trên chữ Hán"><span class="jp">ふり</span></button></header><div class="body"><div><p class="cho">Đang mở bài “<span class="jp">${title}</span>”…</p></div></div><footer hidden><div></div></footer></section>`;
 $('[data-quit]').onclick=quit;$('[data-cham]').onclick=e=>{M.cham=M.cham?0:1;save();e.currentTarget.setAttribute('aria-pressed',!!M.cham);toast(M.cham?'Giọng đọc chậm lại.':'Giọng đọc bình thường.')};
 const body=$('.body>div'),foot=$('footer>div'),bar=$('.bar i');
 const before=lit().map(s=>s.w);let d,S;
 try{if(kind==='on')S=await onTai();else if(kind==='kt')S=ktSteps();else{d=await noiDung(u);S=({kana:kanaSteps,bai:baiSteps,tu:tuSteps,kanji:kanjiSteps,tong:tongSteps})[kind](u,d)}}
 catch(e){if(ra!==my)return;body.innerHTML=e==='khoa'?`<h2>Bài đang khóa</h2><p class="tip" style="text-align:left">Trang đang chỉ mở cho thành viên. Đăng nhập rồi vào lại bài này nhé.</p><div class="row"><a class="btn go" href="dang-nhap.html">Đăng nhập</a></div>`:`<h2>Chưa tải được bài</h2><p class="tip" style="text-align:left">Mạng đang yếu hoặc mất kết nối. Kiểm tra mạng rồi thử lại, tiến độ của bạn vẫn còn nguyên.</p><div class="row"><button class="btn go" data-lai>Thử lại</button></div>`;const b=$('[data-lai]',body);if(b)b.onclick=()=>run(id);return}
 if(ra!==my)return;S=S.filter(x=>x&&(x.t!=='opt'||x.o.length>1));if(!S.length){location.hash=kind==='on'?'#/on':'#/hoc';return}
 $('.les footer').hidden=false;
 const total=S.length,hoi=S.filter(x=>x.t==='opt'||x.t==='ord').length;let at=0,wrong=0,sai1=0;
 const go=(t,f,cls='go')=>{foot.insertAdjacentHTML('beforeend',`<button class="btn ${cls}">${t}</button>`);foot.lastElementChild.onclick=f;return foot.lastElementChild};
 const nextStep=()=>{im();at++;show()};
 const grade=(ok,st,msg)=>{foot.innerHTML=`<div class="fb ${ok?'ok':'no'}" role="status"><b>${ok?'Đúng rồi':'Chưa đúng'}</b><span>${esc(msg)}</span></div>`;if(!ok){wrong++;if(!st.re)sai1++;if(!test)S.push({...st,re:1,o:st.o?mix(st.o):st.o})}
  if(st.key&&!st.re&&(kind==='on'||!ok||!srs().c[st.key]))nhac(st.key,ok);
  go('Tiếp',nextStep).focus({preventScroll:true})};
 const tapViet=(ch,tip)=>{const wr=$('.wr',body),h=tip.textContent;$('[data-r]',body).onclick=()=>{const c=[...ch];$$('.wr',body).forEach((e,i)=>e.innerHTML=net(c[i],1));tip.textContent=h};const w=$('[data-w]',body);if(w)w.onclick=()=>{tip.textContent='Đặt ngón tay vào chấm vàng rồi viết theo nét mờ.';write(wr,ch,(ok,i)=>tip.textContent=ok?'Đúng thứ tự nét rồi.':`Nét ${i+1} bắt đầu từ chấm vàng, thử lại nhé.`)}};
 const loa=(t,c)=>coAm(t)?spk(t,c):'';
 const V={
  kana(st){const[c,r,h]=st.c,one=[...c],cam=/nghỉ|kéo/.test(r);body.innerHTML=`<div class="card">${one.length>1?`<div class="duo">${one.map(x=>`<div class="wr">${net(x,1)}</div>`).join('')}</div>`:`<div class="wr">${net(c,1)}</div>`}<div class="rom">${r}${cam?'':spk(c)}</div><p class="tip">${h}</p></div><div class="acts"><button class="btn" data-r>Xem lại nét</button>${one.length>1?'':'<button class="btn" data-w>Viết thử</button>'}</div>`;
   if(!cam)say(c);tapViet(c,$('.tip',body));go('Tiếp',nextStep)},
  word(st){const w=st.w;body.innerHTML=`<p class="q">Ghép các chữ đã học, thử đọc từ này</p><div class="card"><div class="big">${w.w}</div><div class="rv" hidden><div class="rom">${spk(w.w)}</div><p class="mean">${w.vi}</p></div></div>`;go('Nghe và xem nghĩa',()=>{$('.rv',body).hidden=false;say(w.w);foot.innerHTML='';go('Tiếp',nextStep);nhac(w.id,1,1)})},
  tu(st){const w=st.w,a=coAm(w.w);body.innerHTML=`<div class="card"><p class="hv">Từ mới</p><div class="big ${plain(w.w).length>4?'l':''}">${w.r&&!/\|/.test(w.w)&&coHan(w)?`<ruby>${esc(w.w)}<rt>${esc(w.r)}</rt></ruby>`:ruby(w.w)}</div>${a?`<div style="display:grid;place-items:center;margin:4px 0">${spk(w.w)}</div>`:''}<p class="mean">${esc(w.vi)}</p>${w.hv?`<p class="hv">Hán Việt: ${esc(w.hv)}</p>`:''}${w.ex?`<div class="exa"><div class="jp">${chu(w.ex)}</div><div class="vi">${chu(w.ev)}</div>${loa(w.ex)}</div>`:''}</div>`;if(a)say(w.w);go('Nhớ rồi, tiếp',nextStep);nhac(w.id,1,1)},
  mau(st){const g=st.g;body.innerHTML=`<div class="card"><p class="hv">Mẫu câu mới</p><div class="big mc">${ruby(g.t)}</div><p class="mean">${up(chu(g.n))}</p>${nhan(g.c||g.t)}${g.ex.slice(0,2).map(e=>`<div class="exa"><div class="jp">${chu(e.j)}</div><div class="vi">${chu(e.v)}</div>${loa(e.j)}</div>`).join('')}</div>${g.d?`<div class="info">${chu(g.d)}</div>`:''}${g.k||g.like.length?`<details class="info"><summary>Dễ nhầm với mẫu nào?</summary>${g.k?`<p>${chu(g.k)}</p>`:''}${g.like.map(x=>`<div class="lk"><b class="jp">${chu(x.t)}</b> ${chu(x.n)}<br>${chu(x.d)}${x.e?`<div class="jp">${chu(x.e.j)}</div><small>${chu(x.e.v)}</small>`:''}</div>`).join('')}</details>`:''}`;go('Hiểu rồi, làm thử',nextStep);nhac(g.key,1,1)},
  kj(st){const k=st.k,ve=K.net[k.k];body.innerHTML=`<div class="card">${ve?`<div class="wr">${net(k.k,1)}</div>`:`<div class="big">${k.k}</div>`}<p class="mean">${esc(k.vi)}</p><p class="hv">Hán Việt: ${esc(k.hv)}</p><p class="am2">${k.on&&!/^[—–-]$/.test(k.on)?`<span>Âm On <b class="jp">${esc(k.on)}</b></span>`:''}${k.kun&&!/^[—–-]$/.test(k.kun)?`<span>Âm Kun <b class="jp">${esc(k.kun)}</b></span>`:''}</p>${k.w.length?`<table class="tb">${k.w.map(w=>`<tr><td class="jp">${w[0]}</td><td><span class="jp" style="font-size:16px;font-weight:400">${w[1]}</span><br>${w[2]}</td><td style="width:52px">${loa(w[0])}</td></tr>`).join('')}</table>`:k.ex?`<div class="exa"><div class="jp">${chu(k.ex)}</div><div class="vi">${chu(k.ev)}</div>${loa(k.ex)}</div>`:''}</div><p class="tip"></p>${ve?'<div class="acts"><button class="btn" data-r>Xem lại nét</button><button class="btn" data-w>Viết thử</button></div>':''}`;if(ve)tapViet(k.k,$('.tip',body));go('Tiếp',nextStep);nhac(k.id,1,1)},
  opt(st){const dai=st.o.some(o=>plain(o).length>9);body.innerHTML=`<p class="q">${st.re?'Làm lại: ':''}${ruby(st.q)}</p>${st.ear?spk(st.ear,'xl'):''}${st.big?`<div class="big ${st.sm||plain(st.big).length>5?'l':''} ${plain(st.big).length>16?'xs':''}" style="margin-bottom:18px">${ruby(st.big)}</div>`:''}<div class="opt ${st.two?'two':''} ${st.ja?'ja':''} ${st.ja&&dai?'dai':''}">${st.o.map((o,i)=>`<button data-i="${i}">${ruby(esc(o))}</button>`).join('')}</div>`;if(st.ear)say(st.ear,$('.spk',body));
   $('.opt',body).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=st.o[+b.dataset.i]===st.a;$$('.opt button',body).forEach((x,i)=>{x.disabled=true;if(st.o[i]===st.a)x.classList.add('ok')});if(!ok)b.classList.add('no');const t=st.after||st.snd||st.snd2;if(t&&coAm(t))say(t);grade(ok,st,st.why)}},
  ord(st){const n=st.a.length,o=mix([...Array(n).keys()]);if(n>1&&o.every((x,i)=>x===i))o.reverse();const put=[];body.innerHTML=`<p class="q">${st.re?'Làm lại: ':''}${chu(st.q)}</p><div class="slot"></div><div class="tray">${o.map(i=>`<button class="tl" data-i="${i}">${ruby(st.a[i])}</button>`).join('')}</div>`;const slot=$('.slot',body),tray=$('.tray',body);
   const dr=()=>{slot.innerHTML=put.map(i=>`<button class="tl" data-i="${i}">${ruby(st.a[i])}</button>`).join('');$$('.tl',tray).forEach(b=>b.classList.toggle('u',put.includes(+b.dataset.i)));chk.disabled=put.length<n;chk.style.opacity=put.length<n?.45:1};let fin=0;
   const chk=go('Kiểm tra',()=>{fin=1;const ok=put.map(i=>st.a[i]).join('')===st.a.join('');slot.classList.add(ok?'ok':'no');if(coAm(st.j))say(st.j);grade(ok,st,st.why)});
   tray.onclick=e=>{const b=e.target.closest('.tl');if(b&&!fin){put.push(+b.dataset.i);dr()}};slot.onclick=e=>{const b=e.target.closest('.tl');if(b&&!fin){put.splice(put.indexOf(+b.dataset.i),1);dr()}};dr()}};
 const show=()=>{foot.innerHTML='';bar.style.width=Math.round(at/S.length*100)+'%';if(at>=S.length)return end();V[S[at].t](S[at]);$('.body').scrollTop=0};
 const end=()=>{const pass=!test||wrong<=2;if(pass&&u)ghiXong(u,Math.max(0,hoi-sai1),Math.max(1,hoi));else{const p=prog();p.days[day()]=1;lw('hn_prog_v1',p)}if(id==='kt'&&pass)kanaXong();
  const nw=lit().filter(s=>!before.includes(s.w)),N=lit().length,nx=next(),T=P.S.length,cao=u&&u.lv!=='N5';bar.style.width='100%';
  let pic='';if(nw.length){const tmp=document.createElement('div');tmp.style.cssText='position:absolute;left:0;top:0;visibility:hidden';tmp.innerHTML=P.svg;document.body.append(tmp);const g=$(`.sg[data-w="${nw[0].w}"]`,tmp),r=g.getBoundingClientRect(),s=$('.pho',tmp).getBoundingClientRect(),k=P.H/s.height,cx=(r.x-s.x+r.width/2)*k,cy=(r.y-s.y+r.height/2)*k;paint($('.pho',tmp));const w=430,h=330;const y=Math.min(Math.max(0,cy-h/2),P.H-h);pic=tmp.innerHTML.replace('class="pho"',`class="mini flash"`).replace(/viewBox="[^"]+"/,`viewBox="${cx-w/2} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid slice"`).replace(/ width="\d+" height="\d+" role/,' role');tmp.remove()}
  const got=kind==='bai'||kind==='tu'?d.w.map(w=>[plain(w.w),w.vi]):kind==='kanji'?d.k.map(k=>[k.k,k.vi]):kind==='kana'?u.u.w:[];if(!pic&&got.length&&pass)pic=`<div class="got">${got.slice(0,8).map((g,i)=>`<button data-say="${esc(g[0])}" style="background:${COL[i%6]}"><span class="jp">${g[0]}</span><small>${esc(up(head(g[1])))}</small></button>`).join('')}</div>`;
  const het=u&&u.c&&u.c.u.filter(x=>isDone(x.id)).length;
  body.parentElement.classList.add('fin');body.innerHTML=`<div class="end">${pic}<h2>${!pass?`Đúng ${total-wrong} trên ${total} câu`:nw.length?(nw.length===1?`Bạn đọc được biển ${nw[0].w}`:`Thêm ${nw.length} biển đọc được`):kind==='on'?'Ôn xong':kind==='tong'?`Qua chặng ${u.c.n}`:'Xong bài'}</h2><p class="tip">${!pass?'Xem lại bài rồi thử lần nữa, cần đúng 10 câu.':nw.length?(nw.length===1?`${nw[0].w} (${nw[0].r}) là ${nw[0].vi}.`:nw.map(s=>s.w).join('、')):sai1?`Sai ${sai1} câu, các từ đó sẽ quay lại sớm.`:('Không sai câu nào.'+(got.length?' Bấm vào biển để nghe lại.':''))}</p>${pass?`<p class="tip">${cao?`Chặng ${u.c.n} của ${u.lv}: xong ${het} trên ${u.c.u.length} bài.`:`Cả phố: ${N} trên ${T} biển.`}</p>`:''}${!member()&&pass?'<p class="tip luu">Bạn chưa đăng nhập nên tiến độ chỉ giữ tới khi đóng trang. <a href="dang-nhap.html">Đăng nhập để lưu lại</a></p>':''}</div>`;
  foot.innerHTML='';if(nw.length)say(nw[0].w);if(!pass)go('Làm lại',()=>run(id));else if(kind==='on'&&due().length)go('Ôn tiếp 15 từ',()=>run('on'));else if(nx&&kind!=='on')go(`Học tiếp: ${nx.name}`,()=>{location.hash='#/bai/'+nx.id});const b=go(pass?'Ra phố xem':'Để sau',()=>{location.hash='#/'},'');b.style.cssText='width:100%;margin-top:10px'};
 window.__bai={S,get at(){return at}};show()};
window.__kt={UN,by,mo:async id=>{const u=by[id],d=await noiDung(u);return({kana:kanaSteps,bai:baiSteps,tu:tuSteps,kanji:kanjiSteps,tong:tongSteps})[u.kind](u,d)},nhan,coAm};
/* ---------- ôn ---------- */
const TEN={tv:'từ vựng',kj:'chữ Hán',np:'mẫu câu'};
const on=async()=>{const d=due(),c=srs().c,all=Object.keys(c),n=Date.now(),sau=all.filter(k=>c[k].due>n).sort((a,b)=>c[a].due-c[b].due)[0],mai=all.filter(k=>c[k].due>n&&c[k].due<n+864e5).length,thuoc=all.filter(k=>c[k].iv>=21).length;
 shell('on',`<div class="pg"><h1>${d.length?`${d.length} thẻ sắp quên`:all.length?'Hôm nay ôn xong rồi':'Chưa có gì để ôn'}</h1><p>${d.length?'Ôn đúng lúc sắp quên thì nhớ được lâu. Thẻ nào sai sẽ quay lại sớm hơn.':all.length?(mai?`Trong 24 giờ tới có ${mai} thẻ quay lại.`:`Lượt ôn tới là ${new Date(c[sau].due).toLocaleDateString('vi-VN')}.`):'Học xong bài đầu tiên, từ và mẫu câu trong bài sẽ tự vào đây.'}</p>
 <div class="row">${all.length?`<a class="btn go" href="#/bai/on">${d.length?`Ôn ${Math.min(15,d.length)} thẻ, khoảng ${Math.max(1,Math.round(Math.min(15,d.length)/4))} phút`:'Ôn thêm cho chắc'}</a>`:`<a class="btn go" href="#/bai/${(next()||{id:'h0'}).id}">Học bài đầu tiên</a>`}</div>
 ${all.length?`<dl class="so"><div><dt>Đang học</dt><dd>${all.length-thuoc}</dd></div><div><dt>Nhớ lâu</dt><dd>${thuoc}</dd></div></dl><h2>Gần đây bạn học</h2><div class="li tuon"><p class="cho">Đang mở…</p></div>`:''}
 <h2>Cách ôn khác</h2><div class="li"><a href="on-tap.html"><span class="pl2" style="background:#0072c6">カード</span><span><b>Lật thẻ</b><small>Ôn theo cấp, nhóm từ, chữ Hán hoặc mẫu câu</small></span></a><a href="game/index.html"><span class="pl2" style="background:#e5001e">ゲーム</span><span><b>Chơi mà ôn</b><small>Ghép cặp, sắp câu, đấu trùm</small></span></a><a href="thanh-ngu.html"><span class="pl2" style="background:#00853d">ことわざ</span><span><b>Thành ngữ mỗi ngày</b><small>Câu người Nhật hay dùng, có ví dụ</small></span></a></div></div>`);
 const box=$('.tuon');if(!box)return;const ds=all.sort((a,b)=>c[b].due-c[a].due).slice(0,30),g=uniq(ds.filter(k=>!k.startsWith('kana:')).map(k=>cua(k.split(':')[0]))).slice(0,2);
 try{await Promise.all([mucLuc(),...g.map(goi)])}catch(e){box.innerHTML='<p class="cho">Có mạng thì danh sách sẽ hiện ở đây.</p>';return}if(!box.isConnected)return;
 const r=ds.map(k=>{const id=k.split(':')[0];if(id==='kana')return KW.find(x=>x.id===k);if(!L[id])return;if(/-tv-/.test(id))return tuCua(id).find(x=>x.id===k);if(/-kj-/.test(id)){const x=chuCua(id).find(x=>x.id===k);return x&&{w:x.k,r:x.hv,vi:x.vi}}const m=mauCua(id).g.find(x=>x.key===k);return m&&{w:m.t,r:'',vi:plain(m.n)}}).filter(Boolean);
 box.innerHTML=r.map((w,i)=>`<button ${coAm(w.w)?`data-say="${esc(plain(w.w))}"`:'disabled'}><span class="pl2" style="background:${COL[i%6]}">${esc(plain(w.w))}</span><span><b>${esc(w.vi)}</b><small class="jp">${esc(w.r||'')}</small></span></button>`).join('')};
/* ---------- thi ---------- */
const muc=(h,n,c,b,s,ng)=>`<a href="${h}"${ng?' data-ng':''}><span class="pl2" style="background:${c}">${n}</span><span><b>${b}</b><small>${s}</small></span></a>`;
/* mọi loại đề: [khoá lưu, thư mục, tên] ; kết quả lưu chung chỗ với trang đề cũ (hn_practice_v1) */
const LD={ngan:['daily','data/practice/daily/','Đề ngắn'],full:['full','data/practice/full/','Đề chính thức'],thu:['full','data/practice/mock/','Đề thi thử'],n1:['tutor','data/tutor-n1/','Đề N1']};
const dsDe=async l=>{const j=await lay(LD[l][1]+'index.json');return(j.tests||j.exams||j.items.filter(x=>x.kind!=='kaiwa')).map(x=>({...x,level:x.level||'N1',loai:l,ma:l+'-'+x.file.replace('.json',''),khoa:l==='n1'?(x.id||x.file):`${l==='thu'?x.label:x.date}-${x.level}`}))};
const ngayD=d=>d.split('-').reverse().join('/');
const thi=async q=>{const lv=LVS.includes((q||'').toUpperCase())?q.toUpperCase():lvNow(),p=ls('hn_practice_v1',{});shell('thi',`<div class="pg"><h1>Thử sức</h1><p>Chọn theo thời gian bạn đang có. Đề nào cũng có giải thích từng câu.</p>
 <div class="li">${muc('#/de/do','5 phút',COL[0],'Đo trình độ','25 câu, trang chỉ cho bạn nên học từ đâu')}<a href="#/de/ngay"><span class="pl2" style="background:${COL[1]}">25 phút</span><span><b>Đề ngắn hôm nay</b><small data-ngay>20 câu, mỗi ngày một đề mới</small></span></a>${muc('luyen-nghe.html','聴解',COL[3],'Luyện nghe','107 đề nghe thật các năm, có phiếu trả lời')}${muc('xep-hang.html','ランク',COL[5],'Xếp hạng','Ai đang học chăm nhất tuần này')}</div>
 <h2>Đề theo cấp</h2><div class="lvs" role="tablist">${LVS.map(l=>`<a role="tab" aria-selected="${l===lv}" href="#/thi/${l.toLowerCase()}"><b>${l}</b></a>`).join('')}</div><div class="de"><p class="cho">Đang mở danh sách…</p></div></div>`);
 const my=ra={};let all;try{all=(await Promise.all(['full','thu','ngan',...(lv==='N1'?['n1']:[])].map(dsDe))).flat()}catch(e){const b=$('.de');if(b)b.innerHTML='<p class="cho">Chưa tải được danh sách. Kiểm tra mạng rồi mở lại nhé.</p>';return}if(ra!==my)return;
 const t=all.filter(x=>x.loai==='ngan').sort((a,b)=>a.date<b.date?1:-1),x=t.find(x=>x.date===day())||t[0],e=$('[data-ngay]');if(x)e.textContent=`${x.level}, ${x.questions} câu, ${x.date===day()?'mới hôm nay':'ngày '+ngayV(x.date)}`;
 const dong=x=>{const k=(p[LD[x.loai][0]]||{})[x.khoa],n=x.questions,ph=x.duration_minutes||(x.loai==='ngan'?25:0);return `<a href="#/de/${x.ma}"><span class="pl2 so2" style="background:${k?(k.pct>=60?'#00853d':'#d96b00'):'#1b2f5b'}">${k?k.pct+'%':n+' câu'}</span><span><b>${esc(x.loai==='thu'?x.label:x.loai==='n1'?(x.title||'Đề N1').replace(/\s*[–—]\s*/g,', '):'Ngày '+ngayD(x.date))}</b><small>${k?`Đúng ${k.score} trên ${k.total} câu`:[ph&&ph+' phút',x.loai==='n1'&&ngayD(x.date)].filter(Boolean).join(', ')}</small></span></a>`};
 const khoi=(h,s,a)=>a.length?`<h2>${h}</h2><p>${s}</p><div class="li">${a.slice(0,6).map(dong).join('')}</div>${a.length>6?`<div class="row"><button class="btn" data-con="${a[0].loai}|${a[0].kind||''}">Xem cả ${a.length} đề</button></div>`:''}`:'';
 const L1=l=>all.filter(x=>x.loai===l&&x.level===lv).sort((a,b)=>l==='thu'?0:a.date<b.date?1:-1),N1=k=>all.filter(x=>x.loai==='n1'&&x.kind===k).sort((a,b)=>a.date<b.date?1:-1);
 const ks=[['Đề chính thức thứ Bảy','Dài như thi thật. Cần đúng 60% cả bài và 40% mỗi phần để đỗ.',L1('full')],['Đề thi thử','Đúng khung đề JLPT, làm lúc nào cũng được.',L1('thu')],['Đề ngắn','20 câu, 25 phút.',L1('ngan')],...(lv==='N1'?[['Đọc hiểu N1','Một bài văn dài, 4 câu hỏi, dịch từng câu sau khi nộp.',N1('reading')],['Bộ câu N1 mỗi ngày','Từ vựng, ngữ pháp, đọc ngắn.',[...N1('n1-set'),...N1('sat-set')]]]:[])];
 $('.de').innerHTML=ks.map(k=>khoi(...k)).join('')+(lv==='N1'?`<h2>Kaiwa N1 mỗi ngày</h2><div class="li">${muc('#/n1','会話',COL[3],'Hội thoại chỗ làm','Người Nhật nói thật khác sách chỗ nào')}</div>`:'');
 $$('[data-con]').forEach(b=>{const a=ks.find(k=>k[2][0]&&k[2][0].loai+'|'+(k[2][0].kind||'')===b.dataset.con)[2];b.onclick=()=>{b.parentElement.previousElementSibling.innerHTML=a.map(dong).join('');b.parentElement.remove()}});if(q)$('.de').previousElementSibling.previousElementSibling.scrollIntoView()};
/* làm đề: mỗi màn một câu, nộp rồi mới xem giải */
const de=async ma=>{const my=ra={},d0=ma==='do';cho('thi','Đang mở đề…');let Qs,ten,lv='',file='',dur=0,diem=null,loai='',hoc1=null,dau2=null;
 try{if(d0){const j=await lay('data/placement-test.json');Qs=j.questions;ten='Đo trình độ';diem=j.scoring}else{loai=ma==='ngay'?'ngan':ma.split('-')[0];if(!LD[loai])throw 0;const t=(await dsDe(loai)).sort((a,b)=>a.date<b.date?1:-1),x=ma==='ngay'?t.find(x=>x.date===day())||t[0]:t.find(x=>x.ma===ma);if(!x)throw 0;const j=await lay(LD[loai][1]+x.file);Qs=Array.isArray(j)?j:j.questions;hoc1=j.study;lv=x.level;file=x.khoa;dur=j.duration_minutes||x.duration_minutes||0;dau2=loai==='full'||loai==='thu'?j.pass||{total_pct:60,section_min_pct:40}:null;ten=`${LD[loai][2]} ${lv}`}}catch(e){return ra===my&&loi('thi','Không tải được đề này. Kiểm tra mạng rồi thử lại nhé.')}
 if(ra!==my)return;document.body.classList.add('dang-hoc');const A=Qs.map(()=>null),het=dur?Date.now()+dur*6e4:0;let at=0,tk=0;
 app.innerHTML=`<section class="les" aria-label="${ten}"><header><button class="ib" data-quit aria-label="Thoát đề">${I.x}</button><div class="bar"><i></i></div><span class="gio" aria-live="off">${dur?dur+':00':''}</span></header><div class="body"><div></div></div><footer><div class="hai"></div></footer></section>`;
 const body=$('.body>div'),foot=$('footer>div');$('[data-quit]').onclick=()=>{if(A.some(a=>a!=null)&&!confirm2)return hoiThoat();location.hash='#/thi/'+lv.toLowerCase()};let confirm2=false;
 const hoiThoat=()=>{open('<h3>Thoát giữa chừng?</h3><p>Các câu đã làm sẽ không được lưu.</p><div class="row"><button class="btn go" data-thoat>Thoát đề</button></div>');$('[data-thoat]',sheet).onclick=()=>{confirm2=true;close();location.hash='#/thi'}};
 if(dur)tk=setInterval(()=>{if(ra!==my||!$('.gio'))return clearInterval(tk);const s=Math.max(0,Math.ceil((het-Date.now())/1000));$('.gio').textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`;if(!s)nop()},1000);
 const cau=q=>esc(q).replace(/\n/g,'<br>').replace(/「([^「」]{1,8})」(?=の(?:読み|ひらがな|漢字|意味))/g,'「<b>$1</b>」');
 const show=()=>{const q=Qs[at],l=q.question.length>90;$('.bar i').style.width=Math.round(A.filter(a=>a!=null).length/Qs.length*100)+'%';body.innerHTML=`<p class="hv">Câu ${at+1} trên ${Qs.length}</p><div class="cauhoi jp ${l?'dai':''}">${cau(q.question)}</div><div class="opt ja dai">${q.choices.map((c,i)=>`<button data-i="${i}" aria-pressed="${A[at]===i}">${esc(c)}</button>`).join('')}</div>`;
  foot.innerHTML=`<button class="btn" data-b ${at?'':'disabled'}>Câu trước</button><button class="btn go" data-n>${at===Qs.length-1?'Nộp bài':A[at]==null?'Bỏ qua':'Câu tiếp'}</button>`;$('[data-b]').onclick=()=>{at--;show()};$('[data-n]').onclick=()=>{if(at<Qs.length-1){at++;show()}else{const m=A.filter(a=>a==null).length;if(m){open(`<h3>Còn ${m} câu chưa làm</h3><div class="row"><button class="btn go" data-nop>Nộp luôn</button><button class="btn" data-xem>Làm nốt</button></div>`);$('[data-nop]',sheet).onclick=()=>{close();nop()};$('[data-xem]',sheet).onclick=()=>{close();at=A.indexOf(null);show()}}else nop()}};
  $('.opt',body).onclick=e=>{const b=e.target.closest('button');if(!b)return;A[at]=+b.dataset.i;$$('.opt button',body).forEach((x,i)=>x.setAttribute('aria-pressed',i===A[at]));$('[data-n]').textContent=at===Qs.length-1?'Nộp bài':'Câu tiếp'};$('.body').scrollTop=0};
 const nop=()=>{clearInterval(tk);ra={};const ok=Qs.filter((q,i)=>A[i]===q.answer).length,pc=Math.round(ok/Qs.length*100);const sec={};Qs.forEach((q,i)=>{const s=sec[q.section]=sec[q.section]||[0,0];s[1]++;if(A[i]===q.answer)s[0]++});
  const do2=!!dau2&&pc>=dau2.total_pct&&Object.values(sec).every(v=>v[0]/v[1]*100>=dau2.section_min_pct);const pp=prog();pp.days[day()]=1;lw('hn_prog_v1',pp);
  if(!d0){const p=ls('hn_practice_v1',{}),kk=LD[loai][0];p[kk]=p[kk]||{};const r={score:ok,total:Qs.length,pct:pc,sections:{},at:Date.now()};Object.entries(sec).forEach(([k,v])=>r.sections[k]=Math.round(v[0]/v[1]*100));if(dau2)r.pass=do2?1:0;p[kk][file]=r;lw('hn_practice_v1',p)}
  const S3={'文字・語彙':'Từ và chữ Hán','文法':'Ngữ pháp','読解':'Đọc hiểu'},yeu=Object.entries(sec).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];const nx=d0&&diem.find(x=>ok>=x.min&&ok<=x.max);const cap=nx?(nx.recommend_vi.match(/N[1-5]/)||['N5'])[0]:'';
  shell('thi',`<div class="pg kq"><h1>${dau2?(do2?'Đỗ':'Chưa đỗ')+', đúng':'Đúng'} ${ok} trên ${Qs.length} câu</h1><p>${d0?esc(nx?nx.recommend_vi:''):dau2&&!do2&&pc>=dau2.total_pct?`Tổng điểm đủ, nhưng mỗi phần phải đúng ít nhất ${dau2.section_min_pct}%. Xem phần thấp nhất bên dưới.`:pc>=80?'Rất chắc. Thử đề khó hơn một cấp nhé.':pc>=60?'Đạt mức đỗ. Xem lại mấy câu sai là ổn.':'Chưa tới mức đỗ 60%. Xem lời giải bên dưới, rồi học lại phần yếu nhất.'}</p>
   <div class="phan">${Object.entries(sec).map(([k,v])=>`<div><span>${S3[k]||k}</span><div class="bar"><i style="width:${v[0]/v[1]*100}%"></i></div><b>${v[0]}/${v[1]}</b></div>`).join('')}</div>${!d0&&yeu&&yeu[1][0]<yeu[1][1]?`<p>Phần yếu nhất: <b>${S3[yeu[0]]||yeu[0]}</b>.</p>`:''}
   <div class="row">${d0?`<button class="btn go" data-cap="${cap}">Bắt đầu học ${cap}</button>`:`<a class="btn go" href="#/hoc/${lv.toLowerCase()}">Học tiếp ${lv}</a>`}<button class="btn" data-lam>Làm lại</button></div>
   <h2>Xem lại từng câu</h2><div class="row loc"><button class="btn" aria-pressed="true" data-l="sai">Câu sai</button><button class="btn" aria-pressed="false" data-l="tat">Tất cả</button></div><div class="giai"></div>${hoc1&&hoc1.sentence_pairs?`<h2>Dịch từng câu</h2><p>${esc(hoc1.passage_title||'')}</p>${cauNgay(hoc1.sentence_pairs)}${(hoc1.vocab||[]).length?`<h2>Từ trong bài</h2>${bangTu(hoc1.vocab.map(v=>({w:v.word,read:v.reading,hv:v.hanviet,vi:v.vi})))}`:''}`:''}</div>`);
  const ve=t=>{const r=Qs.map((q,i)=>[q,i]).filter(([q,i])=>t==='tat'||A[i]!==q.answer);$('.giai').innerHTML=r.length?r.map(([q,i])=>`<article><p class="hv">Câu ${i+1}</p><div class="cauhoi jp ${q.question.length>90?'dai':''}">${cau(q.question)}</div><ul>${q.choices.map((c,j)=>`<li class="jp ${j===q.answer?'ok':j===A[i]?'no':''}">${esc(c)}${j===q.answer?'<small>Đáp án</small>':j===A[i]?'<small>Bạn chọn</small>':''}</li>`).join('')}</ul><div class="info">${esc(q.explain_vi||'')}</div></article>`).join(''):'<p>Không sai câu nào.</p>'};ve('sai');
  $$('[data-l]').forEach(b=>b.onclick=()=>{$$('[data-l]').forEach(x=>x.setAttribute('aria-pressed',x===b));ve(b.dataset.l)});$('[data-lam]').onclick=()=>de(ma);const c=$('[data-cap]');if(c)c.onclick=()=>{M.lv=cap;if(cap!=='N5')kanaXong();save();location.hash='#/hoc/'+cap.toLowerCase()}};
 show()};
/* ---------- Ở Nhật ---------- */
const GR=['Mua và ăn','Đi lại','Nhà ở','Giấy tờ, tiền, điện thoại','Sức khỏe, khẩn cấp','Gặp gỡ, vui chơi'];
const NOI=K.noi||[],NGH=K.nghe||[],GIAY=K.giay||[],KAI=K.kaiwa||[];
const NTAB=[['','Đi đâu, nói gì'],['lam','Đi làm'],['giay','Làm giấy tờ'],['kaiwa','Hội thoại dài']];
const dau=(h1,p)=>`<h1>${h1}</h1>${p?`<p>${p}</p>`:''}`,ve=(h,t)=>`<p class="ve"><a href="${h}">${I.lui}${t}</a></p>`;
const ntab=c=>`<nav class="loai" aria-label="Loại">${NTAB.map(([k,t])=>`<a href="#/nhat${k?'/'+k:''}" ${k===c?'aria-current="true"':''}>${t}</a>`).join('')}</nav>`;
const nhat=t=>{t=NTAB.some(x=>x[0]===t)?t:'';let h='';
 if(!t)h=dau('Nói gì khi ở Nhật',`${NOI.length} nơi hay phải tới. Mỗi nơi có hội thoại mẫu và những câu dùng được ngay.`)+ntab(t)+GR.map((g,i)=>`<h2>${g}</h2><div class="li">${NOI.filter(x=>x.g===i).map(x=>muc('#/noi/'+x.c,x.j,COL[i],x.v,x.s)).join('')}</div>`).join('');
 if(t==='lam')h=dau('Tiếng Nhật ở chỗ làm',`Chọn ngành của bạn. Mỗi ngành có từ chuyên môn, câu hay dùng và hội thoại đúng cảnh.`)+ntab(t)+`<div class="li">${NGH.map((x,i)=>muc('#/nghe/'+x.c,x.j,COL[i%6],x.v,x.s)).join('')}</div>`;
 if(t==='giay')h=dau('Làm giấy tờ từng bước',`${GIAY.length} việc hay vướng khi sống ở Nhật: cần mang gì, ra quầy nói gì, điền đơn thế nào.`)+ntab(t)+uniq(GIAY.map(x=>x.g)).map((g,i)=>`<h2>${g}</h2><div class="li">${GIAY.filter(x=>x.g===g).map(x=>muc('#/giay/'+x.c,x.j,COL[i%6],x.v,x.s)).join('')}</div>`).join('');
 if(t==='kaiwa')h=dau('Hội thoại dài',`${KAI.length} đoạn nói chuyện như người Nhật nói thật, kèm giải thích vì sao họ nói vậy.`)+ntab(t)+`<div class="li">${KAI.map((x,i)=>muc('#/kaiwa/'+x.c,x.j,COL[i%6],x.v,x.s)).join('')}</div>`;
 shell('nhat',`<div class="pg">${h}</div>`);$('.loai [aria-current]')?.scrollIntoView({inline:'center',block:'nearest'})};
const loaN=t=>coAm(t)?spk(t):'';
const toiSao=s=>/\(bạn\)|^Bạn|bạn\b|^Nam\b/i.test(s);
/* hội thoại: bong bóng hai bên, nghe cả đoạn, ẩn nghĩa để tự thử */
const hoiThoai=ls=>{const tenB=uniq(ls.map(l=>l.sp)),me=tenB.find(toiSao)||tenB[1];return `<div class="dl">${ls.map(l=>`<div class="${l.sp===me?'me':''}"><small>${ruby(esc(l.sp).replace(/\s*\(bạn\)/,', là bạn'))}</small><div class="jp">${chu(l.ja)}</div><div class="vi">${chu(l.vi)}</div>${loaN(l.ja)}</div>`).join('')}</div>`};
const thanh=`<div class="row tl2"><button class="btn nghe" data-ca>${I.loa} Nghe cả đoạn</button><button class="btn" data-an aria-pressed="false">Ẩn nghĩa</button></div>`;
const noiDoan=()=>{$$('[data-ca]').forEach(b=>b.onclick=()=>{const box=b.closest('.doan'),ds=$$('.dl .spk',box);if(b.classList.contains('on')){im();b.classList.remove('on');b.lastChild.textContent=' Nghe cả đoạn';return}im();b.classList.add('on');b.lastChild.textContent=' Dừng';let i=0;const di=()=>{$$('.dl>div.dang',box).forEach(x=>x.classList.remove('dang'));if(!b.classList.contains('on')||!b.isConnected||i>=ds.length){b.classList.remove('on');b.lastChild.textContent=' Nghe cả đoạn';return}const s=ds[i++],o=s.parentElement;o.classList.add('dang');o.scrollIntoView({block:'nearest',behavior:'smooth'});say(s.dataset.say,s,()=>setTimeout(di,250))};di()});
 $$('[data-an]').forEach(b=>b.onclick=()=>{const o=b.closest('.doan'),t=o.classList.toggle('annghia');b.setAttribute('aria-pressed',t);b.textContent=t?'Hiện nghĩa':'Ẩn nghĩa'});
 $$('.doan').forEach(o=>o.addEventListener('click',e=>{const v=e.target.closest('.dl>div');if(v&&o.classList.contains('annghia')&&!e.target.closest('button'))v.classList.toggle('mo')}))};
const cauNgay=p=>`<div class="dl cau">${p.map(x=>`<div><div class="jp">${chu(x.ja)}</div><div class="vi">${chu(x.vi)}${x.note?`<br><small>${chu(x.note)}</small>`:''}</div>${loaN(x.ja)}</div>`).join('')}</div>`;
const bangTu=v=>`<div class="tus">${v.map(w=>`<div><div class="jp">${ruby(w.w||w.ja)}</div><div><b>${esc(w.vi)}</b><small>${[w.read||w.reading,w.hv&&'Hán Việt: '+w.hv].filter(Boolean).map(esc).join('<br>')}</small>${w.ex?`<p class="jp">${chu(w.ex)}</p><small>${chu(w.exVi||'')}</small>`:''}</div>${loaN(w.w||w.ja)}</div>`).join('')}</div>`;
const trangNoi=(x,lui)=>{const d=x.dialogues||[];shell('nhat',`<div class="pg hep">${ve(...lui)}<h1>${esc(x.vi)}</h1><p class="jp">${esc(x.name)}</p>
 <nav class="loai">${d.length?'<a data-toi2="hoi" href="#">Hội thoại</a>':''}<a data-toi2="cau" href="#">Câu dùng ngay</a><a data-toi2="tu" href="#">Từ cần biết</a></nav>
 ${d.map((h,i)=>`<section class="doan" ${i?'':'id="hoi"'}><h2>${esc(h.title)}</h2>${thanh}${hoiThoai(h.lines)}</section>`).join('')}
 <h2 id="cau">Câu dùng được ngay</h2>${cauNgay(x.phrases||[])}
 ${(x.jobs||[]).length?`<h2>Tên nghề</h2>${bangTu(x.jobs.map(j=>({w:j.ja,read:j.read,vi:j.vi})))}`:''}<h2 id="tu">Từ cần biết</h2>${bangTu(x.vocab||[])}</div>`);noiDoan();
 $$('[data-toi2]').forEach(a=>a.onclick=e=>{e.preventDefault();$('#'+a.dataset.toi2)?.scrollIntoView({behavior:'smooth'})})};
const noi=async c=>{const m=NOI.find(x=>x.c===c);if(!m)return nhat();cho('nhat');const my=ra={};try{const[d]=await Promise.all([lay(`data/doi-song/part${m.p}.json`),mucLuc()]);if(ra===my)trangNoi(d.situations.find(x=>x.code===c),['#/nhat','Nói gì khi ở Nhật'])}catch(e){if(ra===my)loi('nhat','Mạng đang yếu hoặc mất kết nối. Kiểm tra rồi thử lại nhé.')}};
const nghe=async c=>{const m=NGH.find(x=>x.c===c);if(!m)return nhat('lam');cho('nhat');const my=ra={};try{const[d]=await Promise.all([lay(`data/nganh-nghe/part${m.p}.json`),mucLuc()]);if(ra===my)trangNoi(c===(d.common||{}).code?d.common:d.industries.find(x=>x.code===c),['#/nhat/lam','Tiếng Nhật ở chỗ làm'])}catch(e){if(ra===my)loi('nhat','Mạng đang yếu hoặc mất kết nối. Kiểm tra rồi thử lại nhé.')}};
const giay=async c=>{const m=GIAY.find(x=>x.c===c);if(!m)return nhat('giay');cho('nhat');const my=ra={};let g;try{const[d]=await Promise.all([lay(`data/cam-nang/part${m.p}.json`),mucLuc()]);g=d.guides.find(x=>x.id===c)}catch(e){return ra===my&&loi('nhat','Mạng đang yếu hoặc mất kết nối. Kiểm tra rồi thử lại nhé.')}if(ra!==my)return;
 const ck=ls('hn_cn_check',{}),ds=(a,k)=>`<ul class="ck2">${a.map((t,i)=>`<li><label><input type="checkbox" data-k="${c}:${k}${i}" ${ck[c+':'+k+i]?'checked':''}><span>${esc(t)}</span></label></li>`).join('')}</ul>`;
 shell('nhat',`<div class="pg hep">${ve('#/nhat/giay','Làm giấy tờ từng bước')}<h1>${m.v}</h1><p>${esc(g.summary)}</p>
 <dl class="so dai"><div><dt>Mất bao lâu</dt><dd>${esc(g.duration)}</dd></div><div><dt>Tốn bao nhiêu</dt><dd>${esc(g.cost)}</dd></div></dl>
 <details class="info"><summary>Ai cần làm việc này?</summary><p>${esc(g.who)}</p></details>
 <h2>Mang theo</h2>${ds(g.docs,'d')}${g.prep_home.length?`<h2>Chuẩn bị ở nhà</h2>${ds(g.prep_home,'p')}`:''}
 <h2>Làm từng bước</h2><ol class="buoc">${g.steps.map(s=>`<li><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${s.ja?`<div class="exa"><div class="jp">${chu(s.ja)}</div><div class="vi">${esc(s.vi||'')}</div>${loaN(s.ja)}</div>`:''}</li>`).join('')}</ol>
 ${g.warnings.length?`<h2>Coi chừng</h2><ul class="cc">${g.warnings.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
 ${g.phrases.length?`<h2>Câu nói ở quầy</h2>${cauNgay(g.phrases)}`:''}${g.vocab.length?`<h2>Chữ hay gặp trên giấy tờ</h2>${bangTu(g.vocab)}`:''}
 ${g.forms.length?`<h2>Điền đơn</h2>${g.forms.map(f=>`<details class="info don"><summary><span class="jp">${esc(f.name_jp)}</span><br>${esc(f.name_vi)}</summary>${f.sample_note?`<p>${esc(f.sample_note)}</p>`:''}<dl>${(f.fill||[]).map(r=>`<dt class="jp">${esc(r.field)}</dt><dd>${esc(r.how)}${r.example?`<br>Ví dụ: <b class="jp">${esc(r.example)}</b>`:''}${r.mistake?`<br><small>Hay sai: ${esc(r.mistake)}</small>`:''}</dd>`).join('')}</dl>${f.download_url?`<p><a href="${esc(f.download_url)}" target="_blank" rel="noopener">Mở mẫu đơn của ${esc(f.source||'cơ quan')}</a></p>`:''}</details>`).join('')}`:''}
 ${g.final_check.length?`<h2>Trước khi ra về</h2>${ds(g.final_check,'f')}`:''}
 ${g.videos.length||g.links.length?`<h2>Xem thêm</h2><div class="li">${g.links.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="pl2" style="background:${COL[0]}">公式</span><span><b>${esc(l.label)}</b></span></a>`).join('')}${g.videos.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="pl2" style="background:${COL[1]}">動画</span><span><b>${esc(l.title)}</b><small>${esc(l.channel)}</small></span></a>`).join('')}</div>`:''}</div>`);
 $$('.ck2 input').forEach(i=>i.onchange=()=>{const k=ls('hn_cn_check',{});if(i.checked)k[i.dataset.k]=1;else delete k[i.dataset.k];lw('hn_cn_check',k)})};
/* kaiwa: bài từ kho, lời dịch từng câu từ kaiwa-vi.js */
const taiJs=u=>js['js'+u]||(js['js'+u]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{delete js['js'+u];no()};document.head.append(s)}));
const kaiwa=async c=>{const m=KAI.find(x=>x.c===c);if(!m)return nhat('kaiwa');cho('nhat');const my=ra={};let l;try{await Promise.all([goi('lessons'),mucLuc(),taiJs('kaiwa-vi.js').catch(()=>{})]);l=L[c];if(!l)throw 0}catch(e){return ra===my&&loi('nhat',e==='khoa'?'Trang đang chỉ mở cho thành viên. <a href="dang-nhap.html">Đăng nhập</a> rồi vào lại nhé.':'Mạng đang yếu hoặc mất kết nối. Kiểm tra rồi thử lại nhé.')}if(ra!==my)return;
 const VI=((window.KWVI||{})[c]||{}).secs||[],sach=h=>ruby(h.replace(/<\/?strong>/g,m=>m.replace('strong','b')).replace(/<table>/g,'<div class="cuon"><table>').replace(/<\/table>/g,'</table></div>')).replace(/^\s*[🧠⚠️🎤📖]+\s*/u,'');
 const sec=l.sections||[],hs=sec.map((s,i)=>{const t=sach(s.h),v=(VI.find(x=>x.s===i)||{}).blocks||[],ps=s.html.match(/<p>[\s\S]*?<\/p>/g)||[];
  const th=v.map(b=>{const ln=(ps[b.p]||'').replace(/<\/?p>/g,'').split(/<br\s*\/?>/).map(x=>x.trim()).filter(Boolean);return ln.map((x,j)=>{const k=x.match(/^((?:\{[^}]*\}|[^：{]){1,40})：([\s\S]*)$/);return{sp:k?k[1].replace(/<[^>]+>/g,''):'',ja:k?k[2]:x,vi:(b.lines[j]||{}).v||''}})}).flat();
  if(th.length>2)return `<section class="doan"><h2>${t}</h2>${thanh}${hoiThoai(th)}</section>`;
  return `<section class="tho"><h2>${t}</h2>${sach(s.html)}</section>`});
 if(!sec.length)hs.push(`<div class="info">${(l.explain||[]).map(chu).join('<br>')}</div><h2>Câu hay dùng</h2>${cauNgay(l.examples.map(e=>({ja:e.jp,vi:e.vi})))}`);
 shell('nhat',`<div class="pg hep">${ve('#/nhat/kaiwa','Hội thoại dài')}<h1>${m.v}</h1><p>${chu(l.summary)}</p>${hs.join('')}<div class="row"><button class="btn go" data-xong>Học xong bài này</button></div></div>`);noiDoan();
 $('[data-xong]').onclick=()=>{const p=prog();p.days[day()]=1;p.seen[c]=Date.now();p.last={id:c,title:l.title};lw('hn_prog_v1',p);SE=p.seen;const i=KAI.indexOf(m),n=KAI[i+1];toast('Đã ghi vào tiến độ.');location.hash=n?'#/kaiwa/'+n.c:'#/nhat/kaiwa'}};
/* kaiwa N1 mỗi ngày (data/tutor-n1) */
const n1=async f=>{cho('thi');const my=ra={};let I2,k;try{I2=(await lay('data/tutor-n1/index.json')).items.filter(x=>x.kind==='kaiwa').sort((a,b)=>a.date<b.date?1:-1);if(f){k=await lay(`data/tutor-n1/${f}.json`);await mucLuc()}}catch(e){return ra===my&&loi('thi','Mạng đang yếu hoặc mất kết nối. Kiểm tra rồi thử lại nhé.')}if(ra!==my)return;
 if(!k)return shell('thi',`<div class="pg">${ve('#/thi/n1','Đề N1')}${dau('Kaiwa N1 mỗi ngày','Hội thoại ở chỗ làm, so cách nói trong sách với cách người Nhật nói thật.')}<div class="li">${I2.map((x,i)=>muc('#/n1/'+x.file.replace('.json',''),ngayV(x.date),COL[i%6],esc((x.title||'Kaiwa').replace(/^.*?[—–:]\s*/,'').split(/ [—–] /)[0].replace(/（[^）]*）$/,'')),'')).join('')}</div></div>`);
 const so=(k.textbook_vs_real||[]).map(x=>`<tr><td class="jp">${chu(x.textbook)}</td><td class="jp">${chu(x.real)}</td><td>${esc(x.why)}</td></tr>`).join('');
 shell('thi',`<div class="pg hep">${ve('#/n1','Kaiwa N1 mỗi ngày')}<h1 class="nho">${esc(k.topic.split(' — ')[0])}</h1><details class="info"><summary>Bối cảnh</summary><p>${esc(k.summary)}</p></details>${k.scenes.map(s=>`<section class="doan"><h2>${esc(s.title.replace(/^Hội thoại \d+\s*/,'').replace(/^[（(]|[）)]$/g,''))}</h2><p class="canh">${esc((s.stage||'').replace(/^[（(]|[）)]$/g,''))}</p>${s.lines.some(l=>coAm(l.ja))?thanh:'<div class="row tl2"><button class="btn" data-an aria-pressed="false">Ẩn nghĩa</button></div>'}${hoiThoai(s.lines.map(l=>({sp:l.speaker,ja:l.ja,vi:l.vi})))}</section>`).join('')}
 ${so?`<section class="tho"><h2>Sách nói, người Nhật nói</h2><div class="cuon"><table><thead><tr><th>Trong sách</th><th>Nói thật</th><th>Vì sao</th></tr></thead><tbody>${so}</tbody></table></div></section>`:''}
 ${(k.common_phrases||[]).length?`<h2>Câu hay dùng</h2>${cauNgay(k.common_phrases.map(x=>({ja:x.example_ja||x.expr,vi:x.example_vi||x.vi,note:`${plain(x.expr)}: ${x.vi}`})))}`:''}
 ${(k.spoken_dict||[]).length?`<h2>Dạng nói tắt</h2><div class="tus">${k.spoken_dict.map(x=>`<div><div class="jp">${chu(x.form)}</div><div><b>${esc(x.vi)}</b><small>${esc(x.use)}</small></div></div>`).join('')}</div>`:''}
 ${(k.mindset||[]).length?`<h2>Người Nhật nghĩ gì</h2>${k.mindset.map(x=>`<div class="info">${esc(typeof x==='string'?x:x.vi||JSON.stringify(x))}</div>`).join('')}`:''}</div>`);noiDoan()};
/* ---------- tin tức ---------- */
const tinTai=()=>js.tin||(js.tin=(async()=>{const r=await LOCK.mo();if(r!==true)throw r;await LOCK.load('news');return NEWS.filter(n=>n.tab!=='vn').sort((a,b)=>a.date<b.date?1:-1)})().catch(e=>{delete js.tin;throw e}));
const ngayV=d=>d.split('-').reverse().slice(0,2).join('/');
const tin=async id=>{cho('-','Đang mở tin…');const my=ra={};let N;try{N=await tinTai()}catch(e){return ra===my&&loi('-',e==='khoa'?'Trang đang chỉ mở cho thành viên. <a href="dang-nhap.html">Đăng nhập</a> rồi vào lại nhé.':'Chưa tải được tin. Kiểm tra mạng rồi thử lại nhé.')}if(ra!==my)return;
 const n=id&&N.find(x=>x.id===id);if(!n){let so=24,loc='';const ve2=()=>{const r=N.filter(x=>!loc||x.tab===loc);$('.tins').innerHTML=r.slice(0,so).map(x=>`<a href="#/tin/${x.id}"><small>${ngayV(x.date)}${x.src?`, ${esc(x.src.name)}`:''}</small><b class="jp">${ruby(x.h)}</b><span>${esc((x.vi||'').slice(0,110))}…</span></a>`).join('');$('[data-nua]').hidden=so>=r.length};
  shell('-',`<div class="pg">${dau('Tin Nhật hôm nay','Đọc tiêu đề trước, đoán nội dung, rồi mới mở nghĩa. Mỗi tin có từ mới và 3 câu hỏi.')}<div class="loai"><a href="#" data-t="" aria-current="true">Tất cả</a><a href="#" data-t="jp">Tin ở Nhật</a><a href="#" data-t="vj">Việt Nam và Nhật</a></div><div class="tins"></div><div class="row"><button class="btn" data-nua>Xem tin cũ hơn</button></div></div>`);ve2();$('[data-nua]').onclick=()=>{so+=24;ve2()};$$('[data-t]').forEach(a=>a.onclick=e=>{e.preventDefault();loc=a.dataset.t;so=24;$$('[data-t]').forEach(x=>x.toggleAttribute('aria-current',x===a));a.setAttribute('aria-current','true');ve2()});return}
 const i=N.indexOf(n);shell('-',`<div class="pg hep">${ve('#/tin','Tất cả tin')}<p>${n.date.split('-').reverse().join('/')}</p><h1 class="tinh jp">${ruby(n.h)}</h1><div class="tinn jp">${ruby(n.ex||'').replace(/\n/g,'<br>')}</div>${n.tr&&n.tr.jp?`<div class="tinn jp">${ruby(n.tr.jp)}</div>`:''}
 <details class="info"><summary>Xem nghĩa</summary><p>${esc(n.vi)}</p>${n.tr&&n.tr.vi?`<p>${esc(n.tr.vi)}</p>`:''}</details>
 ${(n.vo||[]).length?`<h2>Từ trong bài</h2><div class="tus">${n.vo.map(v=>`<div><div class="jp">${ruby(v[0])}</div><div><b>${esc(v[1])}</b></div></div>`).join('')}</div>`:''}
 ${(n.qs||[]).length?`<h2>Bạn hiểu tới đâu?</h2>${n.qs.map((q,j)=>`<div class="hoi" data-q="${j}"><p class="jp">${ruby(q.q)}</p><div class="opt ja dai">${q.o.map((o,k)=>`<button data-k="${k}">${ruby(o)}</button>`).join('')}</div></div>`).join('')}`:''}
 ${n.src?`<p>Nguồn: <a href="${esc(n.src.url)}" target="_blank" rel="noopener">${esc(n.src.name)}</a></p>`:''}<div class="row">${N[i+1]?`<a class="btn go" href="#/tin/${N[i+1].id}">Tin tiếp theo</a>`:''}</div></div>`);
 $$('.hoi').forEach(h=>h.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const q=n.qs[h.dataset.q];$$('button',h).forEach((x,k)=>{x.disabled=true;if(k===q.c)x.classList.add('ok')});if(+b.dataset.k!==q.c)b.classList.add('no');h.insertAdjacentHTML('beforeend',`<div class="info">${esc(q.a||'')}</div>`)})};
/* ---------- tìm ---------- */
const boDau=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const tim=()=>{shell('-',`<div class="pg hep"><h1>Tìm</h1><form role="search"><input type="search" id="o" placeholder="Từ tiếng Nhật hoặc tiếng Việt" autocomplete="off" enterkeyhint="search" aria-label="Tìm từ, câu, bài học"></form><div class="kqt"><p>Gõ chữ Hán, hiragana hoặc nghĩa tiếng Việt, không dấu cũng được.</p></div></div>`);
 const o=$('#o'),k=$('.kqt');let S=null,hen=0;o.focus({preventScroll:true});$('form').onsubmit=e=>{e.preventDefault();o.blur()};
 const P2=[...NOI.map(x=>['#/noi/'+x.c,x.j,x.v]),...NGH.map(x=>['#/nghe/'+x.c,x.j,x.v]),...GIAY.map(x=>['#/giay/'+x.c,x.j,x.v]),...KAI.map(x=>['#/kaiwa/'+x.c,x.j,x.v])];
 const tai=(async()=>{const r=await LOCK.mo();if(r!==true)throw r;await LOCK.load('search');S=SIDX.E.map(e=>[e[0],e[1],boDau(e[1]),e[2]||''])})().catch(()=>{});
 const chay=async()=>{const q=o.value.trim();if(!q)return;if(!S){k.innerHTML='<p class="cho">Đang mở kho từ…</p>';await Promise.all([tai,mucLuc()]);if(!k.isConnected)return;if(o.value.trim()!==q)return chay()}
  const b=boDau(q),co=/[a-zà-ỹđ]/i.test(q),dung=new RegExp('(^|[^a-z])'+b.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)'),hop=s=>co?dung.test(s):s.includes(b);
  const r=(S||[]).map(e=>{const t=e[1];if(!(hop(e[2])||!co&&e[3].includes(q)))return null;const ja=t.split(/ — |: | · /)[0];let d=t.length/40;if(!co){if(ja===q)d-=9;else if(ja.startsWith(q))d-=4}else if(new RegExp('(— |: |· |^)'+b+'([,;(]|$)').test(e[2]))d-=6;return[d,e]}).filter(Boolean).sort((x,y)=>x[0]-y[0]).slice(0,40).map(x=>x[1]),n=P2.filter(x=>hop(boDau(x[2]))||x[1].includes(q)).slice(0,6);
  k.innerHTML=(n.length?`<div class="li">${n.map((x,i)=>muc(x[0],x[1],COL[i%6],x[2],'')).join('')}</div>`:'')+(r.length?`<div class="kq2">${r.map(e=>{const l=SIDX.L[e[0]],ph=e[1].split(' · '),m=ph.length>2?[ph[0],ph[1]!==ph[0]&&ph[1],ph.slice(ph.length>3?3:2).join(', ')].filter(Boolean):e[1].split(/ — /),u=(SRC[l[0]]||[])[0];return `<a href="lesson.html?id=${l[0]}"><span class="jp">${esc(m[0])}</span>${m[1]?`<span>${esc(m.slice(1).join(', '))}</span>`:''}<small>${esc(l[3]||'')}${u?`, ${u.c?'chặng '+u.c.n:''}`:', '+esc(l[1].slice(0,50))}</small></a>`}).join('')}</div>`:n.length?'':S?`<p>Không thấy “${esc(q)}”. Thử gõ ngắn hơn, hoặc gõ chữ Nhật.</p>`:'<p>Chưa tải được kho từ. Kiểm tra mạng rồi thử lại nhé.</p>')};
 o.oninput=()=>{clearTimeout(hen);hen=setTimeout(chay,220)}};
/* ---------- mục khác ---------- */
const them=()=>{const t=ten(),m=member(),p=prog(),n=Object.keys(D).length;shell('-',`<div class="pg"><h1>${t?`Chào ${esc(t)}`:m?'Tài khoản của bạn':'Học mà không mất công'}</h1>${m?`<p>Chuỗi ${chuoi()} ngày, đã xong ${n} bài ngắn. Tiến độ tự lưu vào tài khoản.</p>`:`<p>Bạn học được hết mà không cần tài khoản. Muốn giữ tiến độ và học tiếp trên máy khác thì đăng nhập.</p><div class="row"><a class="btn go" href="dang-nhap.html">Đăng nhập hoặc đăng ký</a></div>`}
 <h2>Cùng người khác</h2><div class="li">${muc('cong-dong.html','掲示板',COL[0],'Cộng đồng','Hỏi bài, khoe thành tích')}${muc('ban-be.html','友達',COL[1],'Bạn bè','Kết bạn cùng học')}${muc('tin-nhan.html','手紙',COL[2],'Tin nhắn','Nói chuyện với bạn học')}${muc('xep-hang.html','ランク',COL[3],'Xếp hạng','Ai đang học chăm nhất')}</div>
 <h2>Công cụ</h2><div class="li">${muc('hoi-ai.html','質問',COL[4],'Hỏi trợ lý AI','Giải thích ngữ pháp, sửa câu bạn viết')}${muc('#/tim','検索',COL[5],'Tìm từ, tìm bài','Gõ tiếng Nhật hoặc tiếng Việt')}${muc('game/index.html','ゲーム',COL[1],'Trò chơi','Hành trình đến Edo, đấu trùm')}${muc('danh-sach.html','一覧',COL[2],'Tất cả bài học','Dạng danh sách, lọc theo loại')}</div>
 <h2>Cài đặt</h2><div class="cd"><button data-toi><span><b>Giao diện tối</b><small>Dịu mắt khi học buổi tối</small></span><i>${toi()?'Bật':'Tắt'}</i></button><button data-furi><span><b>Cách đọc trên chữ Hán</b><small>Ẩn đi khi muốn tự nhớ</small></span><i>${M.furi?'Hiện':'Ẩn'}</i></button><button data-cham2><span><b>Giọng đọc chậm</b><small>Chậm còn ba phần tư</small></span><i>${M.cham?'Bật':'Tắt'}</i></button><label><span><b>Cấp đang học</b><small>Trang chủ dẫn bạn theo cấp này</small></span><select>${LVS.map(l=>`<option ${l===lvNow()?'selected':''}>${l}</option>`).join('')}</select></label></div>
 <h2>Về trang này</h2><div class="li">${muc('ung-dung.html','アプリ',COL[0],'Cài lên điện thoại','Mở nhanh như ứng dụng')}${muc('cap-nhat.html','新着',COL[3],'Có gì mới','Những thay đổi gần đây')}<a href="trang-cu.html" data-cu><span class="pl2" style="background:${COL[5]}">前の店</span><span><b>Giao diện cũ</b><small>Muốn quay lại đây: bấm Đổi giao diện, chọn Con phố</small></span></a>${muc('chinh-sach.html','規約',COL[2],'Chính sách','Dữ liệu của bạn được giữ thế nào')}</div>
 <p class="goc">Học ngôn ngữ khác: <a href="en.html">Tiếng Anh</a>, <a href="zh.html">Tiếng Trung</a>. Nét chữ: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a>, Ulrich Apel, CC BY-SA 3.0.</p></div>`);
 const ve=()=>{const y=scrollY;them();scrollTo(0,y)};$('.cd [data-toi]').addEventListener('click',()=>setTimeout(ve));$('.cd [data-furi]').addEventListener('click',()=>setTimeout(ve));$('[data-cu]').onclick=()=>lw('hn_skin_v1',{c:'phong',t:Date.now()});$('[data-cham2]').onclick=()=>{M.cham=M.cham?0:1;save();ve()};$('.cd select').onchange=e=>{M.lv=e.target.value;save();toast(`Trang chủ sẽ dẫn bạn học ${M.lv}.`)}};
/* ---------- đường dẫn ---------- */
const CU={khoahoc:'hoc',n5:'hoc/n5',n4:'hoc/n4',n3:'hoc/n3',n2:'hoc/n2',n1:'hoc/n1',c_N5:'hoc/n5',c_N4:'hoc/n4',c_N3:'hoc/n3',c_N2:'hoc/n2',c_N1:'hoc/n1'};
const route=()=>{close();im();ra={};naD();SE=prog().seen||{};const h=location.hash||'#/';const cu=CU[h.slice(1)];if(cu){location.replace('#/'+cu);return}const[,a,b]=h.split('/');if(a==='bai'){if(by[b]||b==='kt'||b==='on')return run(b);return hoc('')}if(a==='de')return de(b||'ngay');({hoc:()=>hoc(b),on,thi:()=>thi(b),n1:()=>n1(b),nhat:()=>nhat(b),noi:()=>noi(b),nghe:()=>nghe(b),giay:()=>giay(b),kaiwa:()=>kaiwa(b),tin:()=>tin(b),tim,them}[a]||pho)()};
addEventListener('hashchange',route);addEventListener('storage',e=>{if(/^hn_(game|prog)_v1$/.test(e.key||''))naD()});
/* tài khoản vừa đồng bộ xong: vẽ lại trang đang xem, không đụng vào bài đang học */
document.addEventListener('hn-synced',()=>{naD();SE=prog().seen||{};skin();if(!document.body.classList.contains('dang-hoc')&&/^#?\/?$|^#\/(hoc|on|them)/.test(location.hash)){const y=scrollY;route();scrollTo(0,y)}});
route();
})();

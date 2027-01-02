/* pho/bai.js: đọc bài khóa học (kho enc/ sau khi mở) thành từ, mẫu câu, chữ Hán; chia cấp học thành chặng.
   Dùng chung cho trang (window.BAI) và cho công cụ tạo khung.js (node). */
(function(g,f){if(typeof module==='object'&&module.exports)module.exports=f();else g.BAI=f()})(this,()=>{'use strict';
const plain=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\{([^{}|]+)\|[^{}|]*\}/g,'$1').trim();
const kana=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\{[^{}|]+\|([^{}|]*)\}/g,'$1').trim();
const cells=r=>{const o=[];r.replace(/<td[^>]*>([\s\S]*?)<\/td>/g,(_,c)=>o.push(c));return o};
const rows=h=>(h.match(/<tr>[\s\S]*?<\/tr>/g)||[]).slice(1);
const exs=h=>{const o=[];h.replace(/<div class="jp">([\s\S]*?)<\/div>\s*<div class="vi">([\s\S]*?)<\/div>/g,(_,j,v)=>o.push({j:j.trim(),v:v.trim()}));return o};
const KJ=/[一-鿿々]/;
function words(l){const o=[];for(const s of l.sections||[])for(const r of rows(s.html)){const c=cells(r);if(c.length<5)continue;const w=c[1].replace(/<[^>]+>/g,'').trim(),p=plain(w),rd=plain(c[2]),hv=plain(c[3]),e=exs(c[4])[0];
  const x={id:l.id+':'+p,w,r:KJ.test(p)?rd:'',vi:plain(c[4].split('<div')[0])};if(hv&&!/^[—–-]$/.test(hv))x.hv=hv;if(e){x.ex=e.j;x.ev=e.v}o.push(x)}return o}
function kanji(l){const o=[];for(const s of l.sections||[])for(const r of rows(s.html)){const c=cells(r);if(c.length<6)continue;const e=exs(c[5])[0],w=[];
  c[5].split('<div')[0].split(/<br\s*\/?>/).forEach(t=>{const m=plain(t).match(/^(.+?)[（(](.+?)[）)]\s*[:：]\s*(.+)$/);if(m)w.push([m[1].trim(),m[2].trim(),m[3].trim()])});
  const x={id:l.id+':'+plain(c[0]),k:plain(c[0]),on:plain(c[1]),kun:plain(c[2]),hv:plain(c[3]),vi:plain(c[4]),w};if(e){x.ex=e.j;x.ev=e.v}o.push(x)}return o}
/* ghép đáp án vào chỗ trống; nhiều chỗ trống thì đáp án có dạng “A、B” */
const lap=(q,a)=>{const n=(q.match(/＿+/g)||[]).length,p=a.split('、');let i=0;return q.replace(/＿+/g,()=>n>1&&p.length===n?p[i++]:a)};
const norm=s=>plain(s).replace(/[\s　。、？！]/g,'');
function grams(l){const r=(l.sections||[]).map((s,i)=>{const h=s.html,top=h.split('<p class="ssh">')[0];
  const f=k=>{const m=top.match(new RegExp('<b>'+k+'[^<]*</b>\\s*([\\s\\S]*?)</p>'));return m?m[1].trim():''};
  const like=[];(h.match(/<div class="ssm">[\s\S]*?(?=<div class="ssc">|$)/g)||[]).forEach(b=>{const q=k=>{const m=b.match(new RegExp('<span class="lb">'+k+'</span>([\\s\\S]*?)</div>'));return m?m[1].trim():''};const e=exs(b)[0];like.push({t:(b.match(/<div class="ssm">([\s\S]*?)<\/div>/)||[])[1]||'',n:q('Nghĩa'),c:q('Cách nối'),d:q('Khác biệt'),e})});
  return {id:l.id,i,t:s.h.replace(/^\d+\.\s*/,''),n:f('Nghĩa'),c:f('Cấu trúc'),d:f('Cách dùng'),k:f('So sánh'),ex:exs(top),like,q:[]}}).filter(g=>g.n||g.ex.length);
 const more=[];for(const q of l.quiz||[]){if(!q.o||q.c==null)continue;const m=q.q.match(/^Điền mẫu ngữ pháp thích hợp:\s*([\s\S]+)$/);
  if(!m){more.push({q:q.q,o:q.o,c:q.c,v:String(q.a||'').split(' — ').slice(1).join(' — ')});continue}
  const full=norm(lap(m[1],q.o[q.c])),x={q:m[1],o:q.o,c:q.c,v:String(q.a||'').split(' — ').slice(1).join(' — ')};
  const b=r.find(g=>g.ex.some(e=>norm(e.j)===full))||r.find(g=>norm(g.t).replace(/[〜～]/g,'')===norm(q.o[q.c]));(b?b.q:more).push(b?x:{...x,fill:1})}
 return {title:l.title.replace(/^.*?(?:Bài \d+: |Ngữ pháp · )/,''),g:r,more}}
/* Cắt câu thành mảnh: cuts là các vị trí cắt trên chữ trơn (pho/cat-*.json) */
function tiles(src,cuts){const s=src.replace(/<[^>]+>/g,'').trim(),mp=[];let m;const re=/\{([^{}|]+)\|[^{}|]*\}|([^{}]+)/g;while(m=re.exec(s)){if(m[1])for(let i=0;i<m[1].length;i++)mp.push(m.index);else for(let i=0;i<m[2].length;i++)mp.push(m.index+i)}
 mp.push(s.length);const c=[0,...cuts,mp.length-1],o=[];for(let i=0;i<c.length-1;i++)o.push(s.slice(mp[c[i]],mp[c[i+1]]).replace(/^[\s。、？！　「」]+|[\s。、？！　「」]+$/g,''));return o.filter(Boolean)}
/* Chia chặng. s = {np:[[id,số mẫu]], tv:[[id,số từ]], kj:[[id,số chữ]]} */
function plan(lv,s){const n=s.np.length,flat=a=>a.flatMap(([id,c])=>Array.from({length:c},(_,i)=>[id,i])),W=flat(s.tv),K=flat(s.kj),one=s.tv.length===n,L=lv.toLowerCase(),out=[];
 const join=a=>{const o=[];for(const [id,i] of a){const l=o[o.length-1];if(l&&l[0]===id&&l[2]===i)l[2]=i+1;else o.push([id,i,i+1])}return o};
 const cut=(a,k)=>{const o=[];let p=0;for(let i=0;i<k;i++){const q=Math.round((i+1)*a.length/k);o.push(a.slice(p,q));p=q}return o.filter(x=>x.length)};
 const wp=one?s.tv.map(([id,c])=>Array.from({length:c},(_,i)=>[id,i])):cut(W,n),kp=[];let p=0;
 const per=K.length/n;for(let i=0;i<n;i++){const q=Math.min(K.length,lv==='N5'?(i+1)*5:Math.round((i+1)*per));kp.push(K.slice(p,q));p=q}
 for(let i=0;i<n;i++){const [np,g]=s.np[i],w=wp[i]||[],k=kp[i];
  const gw=one?0:Math.min(5,Math.floor(w.length/g)),rest=one?0:w.length-gw*g,nb=Math.ceil(rest/8);
  const A=Array.from({length:g},(_,j)=>({id:`${L}-${i+1}-${j+1}`,k:'bai',g:j})),B=Array.from({length:nb},(_,j)=>({id:`${L}-${i+1}-w${j+1}`,k:'tu'}));
  const C=cut(k,Math.ceil(k.length/8)).map((x,j)=>({id:`${L}-${i+1}-k${j+1}`,k:'kanji',j:join(x)}));
  const X=[...A.map((x,j)=>[(j+.5)/A.length,x]),...B.map((x,j)=>[(j+.6)/B.length,x]),...(C.length===1?[[2,C[0]]]:C.map((x,j)=>[(j+.9)/C.length,x]))].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  /* từ chia lần lượt theo thứ tự học để mỗi bài gọn trong một chủ đề */
  const ga=one?cut(w,g):null;let p=0,r=0;for(const x of X){if(x.k==='bai'){if(one){x.w=join(ga[x.g]||[]);continue}x.w=join(w.slice(p,p+=gw))}if(x.k==='tu'){r++;const q=Math.round(r*rest/nb)-Math.round((r-1)*rest/nb);x.w=join(w.slice(p,p+=q))}}
  X.push({id:`${L}-${i+1}-t`,k:'tong'});out.push({n:i+1,np,u:X})}
 return out}
return{plain,kana,lap,tiles,words,kanji,grams,plan,norm}});

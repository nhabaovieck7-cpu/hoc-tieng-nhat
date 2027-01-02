/* Vỏ "Con phố" cho các trang ngoài trang chính: thanh trên, 5 mục, thanh dưới.
   Chuông, ảnh đại diện, menu tài khoản vẫn do common.js / auth.js lo. */
(function(){'use strict';
var R=document.documentElement;if(R.dataset.skin!=='pho')return;
var pg=R.dataset.pg||'',h=location.hash.slice(1),q=new URLSearchParams(location.search);
/* mục đã có bản mới trong trang chính */
var M={'doi-song':h?'noi/'+h:'nhat','nganh-nghe':h?'nghe/'+h.toUpperCase():'nhat/lam','cam-nang':h?'giay/'+h:'nhat/giay','kaiwa':'nhat/kaiwa','kiem-tra-trinh-do':'de/do','thi-thu':'thi','tin-tuc':(q.get('id')||h)?'tin/'+(q.get('id')||h):'tin'}[pg];
if(M){location.replace('index.html#/'+M);return}
var I={pho:'<path d="M3 21V9h7v12M10 21V4h8v17M2 21h20M18 8h3v7h-3M13 8h2M13 12h2M6 13h1.5"/>',hoc:'<path d="M12 6c-2-1.7-5-2-9-2v14c4 0 7 .3 9 2 2-1.7 5-2 9-2V4c-4 0-7 .3-9 2zM12 6v14"/>',on:'<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/>',thi:'<path d="M5 3h14v18H5zM8.500 8.500l1.500 1.500 2.500-3M8.500 15.500l1.500 1.500 2.500-3M15 9h1M15 16h1"/>',nhat:'<path d="M4 12a8 8 0 0 1 16 0zM12 4v16a2 2 0 0 0 3 1.500"/>',tim:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15.200 15.200L20 20"/>'};
var ic=function(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[k]+'</svg>'};
var T=[['','Phố','pho'],['hoc','Học','hoc'],['on','Ôn','on'],['thi','Thi','thi'],['nhat','Ở Nhật','nhat']];
var cur={lesson:'hoc','hoc-thu':'hoc','danh-sach':'hoc','on-tap':'on','thanh-ngu':'on','thi-thu':'thi','luyen-nghe':'thi','xep-hang':'thi'}[pg]||'-';
var goc=/\/game\//.test(location.pathname)?'../':'';
function boot(){var w=document.querySelector('.topbar .wrap');
 var n=document.createElement('nav');n.className='vo-nav';n.setAttribute('aria-label','Các phần');n.innerHTML=T.map(function(t){return '<a href="'+goc+'index.html#/'+t[0]+'"'+(t[0]===cur?' aria-current="page"':'')+'>'+ic(t[2])+t[1]+'</a>'}).join('');document.body.appendChild(n);
 if(w){var b=w.querySelector('.brand');if(b){b.href=goc+'index.html#/'}var s=document.createElement('a');s.className='vo-tim';s.href=goc+'index.html#/tim';s.setAttribute('aria-label','Tìm từ, tìm bài');s.innerHTML=ic('tim');w.appendChild(s)}
 /* tiêu đề và nút bỏ hình cảm xúc đứng đầu cho dễ đọc */
 var don=function(){document.querySelectorAll('main :is(h1,h2,h3,summary,.hn-share,.askai,.btn,.btn2,.pill,.tabs button,.cd-ghost,p>b:first-child)').forEach(function(e){var t=e.firstChild;if(t&&t.nodeType===3){var s=t.nodeValue.replace(/^\s*(?:[\p{Extended_Pictographic}\uFE0F\u200D]+\s*)+(?=\S)/u,'');if(s!==t.nodeValue&&s.trim())t.nodeValue=s}})};
 /* tên bài: cấp và loại đã có ở nhãn bên dưới */
 var ng=function(){var t=document.querySelector('h1 .ttl');if(t)for(var c=t.firstChild;c;c=c.nextSibling)if(c.nodeType===3){c.nodeValue=c.nodeValue.replace(/^\s*Khóa N\d\s*·\s*[^·]+·\s*/,'').replace(/^Kaiwa Bài \d+:\s*/,'');break}};
 /* bỏ ô chỉnh độ rộng, chỉ giữ cỡ chữ */
 document.querySelectorAll('#rwbar .rw-lab').forEach(function(e){if(/Độ rộng/.test(e.textContent)){e.classList.add('vo-an');e.nextElementSibling&&e.nextElementSibling.classList.add('vo-an')}});
 don();ng();addEventListener('unlocked',ng);setTimeout(ng,1500);var ma=document.querySelector('main'),cho=0;if(ma)new MutationObserver(function(){if(!cho)cho=setTimeout(function(){cho=0;don();ng()},60)}).observe(ma,{childList:true,subtree:true});
 var m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.body).backgroundColor}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
document.addEventListener('hn-skin',function(e){if(e.detail&&e.detail.skin!=='pho')location.reload()});
})();

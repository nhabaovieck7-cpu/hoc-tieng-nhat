/* Con phố: vẽ bằng SVG. Mỗi biển là một từ; từ chưa học thì biển xám, học rồi thì biển có màu và đọc được. */
window.PHO=(()=>{
const G=560,H=680;
const grey=c=>{const n=parseInt(c.slice(1),16),l=(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255;const v=Math.round(178+l*58);return `rgb(${v},${v+2},${v+4})`};
const st=c=>`style="--c:${c};--u:${grey(c)}"`;
const R=(x,y,w,h,c,k='w',e='')=>`<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" ${st(c)} ${e}/>`;
const P=(d,c,k='w',e='')=>`<path class="${k}" d="${d}" ${st(c)} ${e}/>`;
const C=(x,y,r,c,k='w')=>`<circle class="${k}" cx="${x}" cy="${y}" r="${r}" ${st(c)}/>`;
const Tx=(s,x,y,z,f,c,e='')=>`<text class="t ${f}" x="${x}" y="${y}" font-size="${z}" ${st(c)} text-anchor="middle" ${e}>${s}</text>`;
const V=(s,x,y,z,f,c,gap=1.06)=>[...s].map((ch,i)=>ch==='ー'?`<g transform="translate(${x} ${y+i*z*gap-z*.36}) rotate(90)">${Tx(ch,0,z*.36,z,f,c)}</g>`:Tx(ch,x,y+i*z*gap,z,f,c)).join('');
const win=(x,y,w,h,nx,ny,gx,gy,c='#8fc4d8')=>{let s='';for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)s+=R(x+i*(w+gx),y+j*(h+gy),w,h,c);return s};
const S=[];
const sign=(w,r,vi,body,note)=>{S.push({w,r,vi,note});return `<g class="sg" data-w="${w}" tabindex="0" role="button" aria-label="Biển hiệu ${w}">${body}</g>`};
let bi=0;const B=(x,body)=>`<g class="bd" style="--i:${bi++}" transform="translate(${x} 0)">${body}</g>`;
const box=(w,h,c)=>R(0,G-h,w,h,c);
const ac=(x,y)=>R(x,y,34,24,'#e9ecee')+C(x+12,y+12,8,'#b9c2c8')+R(x+4,y+24,4,5,'#9aa4ab')+R(x+26,y+24,4,5,'#9aa4ab');
const awn=(x,y,w,a,b,n=8)=>{let s='';const u=w/n;for(let i=0;i<n;i++)s+=P(`M${x+i*u} ${y}h${u}l${(i-n/2+1)*1.6} 34a${u/2} 9 0 0 1 ${-u} 0z`,i%2?b:a);return s};
const door=(x,w,h,c='#6f5138')=>R(x,G-h,w,h,c)+R(x+5,G-h+6,w/2-8,h-14,'#cfe6ec')+R(x+w/2+3,G-h+6,w/2-8,h-14,'#cfe6ec');
let x=0;const b=[];const add=(w,body)=>{b.push(B(x,body));x+=w};
// 1 tiệm tóc あおい
add(230,box(222,250,'#f6d6c9')+R(0,G-262,222,14,'#b5533c')+win(24,G-226,70,62,2,1,34,0)+ac(96,G-150)
 +R(18,G-112,110,86,'#cfe6ec')+door(150,54,100,'#7c3f2e')
 +sign('あおい','aoi','xanh dương; cũng hay làm tên tiệm',R(14,G-160,196,40,'#0072c6','c')+Tx('あおい',112,G-128,30,'f-moc','#ffffff'),'Tiệm cắt tóc')
 +`<g class="pole">${R(206,G-118,13,52,'#ffffff')}${P(`M206 ${G-104}l13 -10v9l-13 10zM206 ${G-84}l13 -10v9l-13 10z`,'#e5001e')}${P(`M206 ${G-94}l13 -10v5l-13 10zM206 ${G-74}l13 -10v5l-13 10z`,'#0072c6')}</g>`);
// 2 quán hải sản
const nob=(X,c,w,r,vi,f,n)=>R(X-4,G-176,4,176,'#8b9298')+sign(w,r,vi,R(X,G-172,46,130,c,'c')+V(w,X+23,G-122,38,f,'#ffffff',1.2),n);
add(250,box(244,196,'#8a5a3c')+P(`M-8 ${G-196}h260l-22 -40h-216z`,'#41525f')+R(20,G-150,204,64,'#3c2a1e')+win(30,G-142,42,48,4,1,6,0,'#f7dfa5')
 +R(14,G-80,216,80,'#5f3c27')+door(150,64,78,'#3c2a1e')
 +nob(34,'#0072c6','かき','kaki','con hàu','f-yus','Cờ quán hải sản')
 +sign('たこ','tako','bạch tuộc',`<path class="c" d="M118 ${G-122}q-30 4-30 36t30 36q30 -4 30 -36t-30 -36z" ${st('#e5001e')}/>`+R(106,G-128,24,7,'#222222','c')+R(106,G-51,24,7,'#222222','c')+V('たこ',118,G-88,26,'f-yuj','#ffffff',1.05),'Đèn lồng quán bánh bạch tuộc'));
// 3 tiệm sushi
add(250,box(240,178,'#d9b382')+P(`M-10 ${G-178}h260l-30 -46h-200z`,'#33414b')+R(0,G-190,240,12,'#6f4a2c')+Array.from({length:12},(_,i)=>R(10+i*19,G-150,6,60,'#8a5f38')).join('')
 +R(36,G-90,168,90,'#6f4a2c')+R(44,G-84,74,84,'#f3e3c2')+R(122,G-84,74,84,'#f3e3c2')
 +sign('すし','sushi','sushi',P(`M28 ${G-104}h184v58h-91v-20h-2v20h-91z`,'#1b2f5b','c')+Tx('す',74,G-58,44,'f-kai','#ffffff')+Tx('し',166,G-58,44,'f-kai','#ffffff'),'Tấm rèm trước cửa là noren'));
// 4 hàng thịt
add(240,box(234,300,'#f3efe6')+R(0,G-310,234,12,'#9aa4ab')+win(22,G-280,54,50,3,2,14,26)+ac(150,G-172)
 +R(0,G-82,234,82,'#d8dee2')+R(14,G-70,140,46,'#f4b8b0')+[30,62,94,126].map(i=>P(`M${i} ${G-40}q-12 -14 2 -20q16 -4 16 10q-2 12 -18 10z`,'#d5483e')).join('')+door(170,50,80,'#8c969c')
 +awn(0,G-122,234,'#e5001e','#ffffff',9)
 +sign('にく','niku','thịt',R(10,G-170,128,46,'#e5001e','c')+Tx('にく',74,G-133,38,'f-del','#ffffff'),'Hàng thịt'));
// 5 hàng hoa
add(210,box(204,214,'#cfe3c4')+P(`M-6 ${G-214}h216l-16 -34h-184z`,'#4d7a4c')+win(28,G-190,58,46,2,1,32,0)
 +R(12,G-96,180,96,'#f5fbf2')+[0,1,2,3,4,5,6].map(i=>C(30+i*24,G-44-(i%3)*14,12,['#f15a8c','#ffd500','#ff8a3c','#ffffff','#c86bd1'][i%5])+R(22+i*24,G-30,16,30,i%2?'#5b8fa8':'#a8b6bd')).join('')
 +sign('はな','hana','bông hoa',R(36,G-140,132,42,'#00a04b','c')+Tx('はな',102,G-107,34,'f-yus','#ffffff'),'Tiệm hoa'));
// 6 nhà tắm
add(330,R(252,G-420,34,420,'#b9a492')+R(248,G-430,42,14,'#8d7562')+box(322,170,'#efe6d3')+P(`M-14 ${G-166}q60 -16 98 -58q76 -62 154 0q38 42 98 58z`,'#2f4a52')+P(`M96 ${G-182}q66 -62 130 0q-66 -26 -130 0z`,'#d9b382')
 +R(20,G-126,62,50,'#cfe6ec')+R(240,G-126,62,50,'#cfe6ec')+R(98,G-126,126,126,'#6f4a2c')+R(106,G-118,110,118,'#fbf3dd')
 +sign('ゆ','yu','nước nóng, nhà tắm công cộng',P(`M92 ${G-132}h138v76h-45v-16h-2v16h-45v-16h-2v16h-44z`,'#0a4fa3','c')+Tx('ゆ',161,G-74,62,'f-yuj','#ffffff'),'Nhà tắm công cộng nào cũng treo chữ này'));
// 7 hiệu thuốc
add(230,box(224,384,'#e6edf1')+R(0,G-394,224,12,'#8f9aa1')+win(26,G-360,44,42,3,4,18,24)+R(0,G-96,224,96,'#ffffff')+R(12,G-82,130,82,'#cfe6ec')+door(154,56,84,'#8c969c')
 +R(0,G-118,224,22,'#00a04b')
 +sign('くすり','kusuri','thuốc',R(190,G-336,48,196,'#ffffff','c')+R(190,G-336,48,44,'#00a04b','c')+P(`M210 ${G-328}h8v10h10v8h-10v10h-8v-10h-10v-8h10z`,'#ffffff','c')+V('くすり',214,G-250,40,'f-del','#e5001e',1.14),'Hiệu thuốc'));
// 8 mì
add(260,box(250,188,'#a9743f')+P(`M-10 ${G-188}h270l-26 -44h-218z`,'#4a3a33')+R(0,G-140,250,14,'#5c3c22')+R(20,G-118,210,118,'#5c3c22')+R(28,G-110,96,110,'#f7dfa5')+R(128,G-110,94,110,'#f7dfa5')
 +sign('うどん','udon','mì udon, sợi to',R(14,G-184,130,42,'#fff3cf','c')+Tx('うどん',79,G-151,34,'f-yuj','#111111'),'Quán mì')
 +sign('そば','soba','mì soba, sợi kiều mạch',R(196,G-214,44,104,'#111111','c')+V('そば',218,G-172,36,'f-yuj','#ffffff',1.2),'Quán mì'));
// 9 quầy thuốc lá
add(170,box(162,150,'#f0d9a8')+P(`M-8 ${G-150}h178l-16 -30h-146z`,'#a33b2b')+R(18,G-100,92,52,'#cfe6ec')+R(18,G-48,92,48,'#c88f4e')+R(118,G-96,38,96,'#7c5a38')
 +sign('たばこ','tabako','thuốc lá',R(16,G-142,130,36,'#e5001e','c')+Tx('たばこ',81,G-114,28,'f-moc','#ffffff'),'Quầy thuốc lá đầu ngõ'));
// 10 toà nhà nhiều tầng
add(270,box(262,470,'#d9ccc0')+R(0,G-482,262,14,'#8d7f73')+win(30,G-446,62,52,2,5,20,30)+ac(174,G-396)+ac(174,G-232)+R(0,G-88,262,88,'#4a4f55')+door(20,62,78,'#2b2f33')+R(98,G-76,146,54,'#f7dfa5')
 +sign('コーヒー','koohii','cà phê',R(214,G-440,58,178,'#6b3f22','c')+V('コーヒー',243,G-400,40,'f-moc','#ffe9b0',1.02),'Quán ở tầng trên, biển treo dọc bên hông')
 +sign('ラーメン','raamen','mì ramen',R(214,G-256,58,166,'#e5001e','c')+V('ラーメン',243,G-218,37,'f-reg','#ffd500',1.02),'Quán mì ramen')
 +sign('ビール','biiru','bia',R(100,G-128,110,38,'#ffd500','c')+Tx('ビール',155,G-98,30,'f-del','#111111'),'Quán nhậu'));
// 11 cửa hàng tiện lợi
add(300,box(292,142,'#f4f6f7')+R(0,G-142,292,46,'#ffffff')+R(0,G-106,292,7,'#00a04b')+R(0,G-99,292,7,'#ff8a00')+R(12,G-86,172,86,'#dff0f5')+R(20,G-60,156,6,'#a8b6bd')+R(20,G-36,156,6,'#a8b6bd')+[28,52,76,100,124,148].map((i,k)=>R(i,G-76,14,16,['#e5001e','#ffd500','#00a04b'][k%3])+R(i,G-52,14,16,['#0072c6','#ff8a3c','#f15a8c'][k%3])).join('')+door(200,74,86,'#8c969c')
 +sign('コンビニ','konbini','cửa hàng tiện lợi',R(24,G-196,188,52,'#0072c6','c')+Tx('コンビニ',118,G-157,38,'f-del','#ffffff'),'Mở suốt ngày đêm')
 +sign('トイレ','toire','nhà vệ sinh',R(232,G-190,56,46,'#111111','c')+Tx('トイレ',260,G-160,17,'f-biz','#ffffff'),'Hỏi nhân viên rồi dùng'));
// 12 khách sạn
add(210,box(202,520,'#e7dfe9')+R(0,G-532,202,14,'#7b6d84')+win(18,G-440,30,40,4,6,14,18)+R(0,G-92,202,92,'#5d4a68')+door(66,72,82,'#3a2c43')
 +sign('ホテル','hoteru','khách sạn',R(14,G-514,174,56,'#7a2a8f','c')+Tx('ホテル',101,G-471,44,'f-moc','#ffffff'),'Khách sạn'));
// 13 tiệm bánh + bến xe
add(260,box(190,206,'#fbe3c3')+awn(0,G-120,190,'#ff8a00','#fff3cf',8)+win(26,G-184,54,44,2,1,30,0)+R(12,G-80,110,62,'#fff8e6')+[26,56,86].map(i=>P(`M${i} ${G-30}q0 -20 14 -20t14 20z`,'#c98239')).join('')+door(132,46,78,'#7c5a38')
 +sign('パン','pan','bánh mì',R(36,G-168,112,44,'#ff8a00','c')+Tx('パン',92,G-132,36,'f-moc','#ffffff'),'Tiệm bánh')
 +R(222,G-150,5,150,'#7d868c')+sign('バス','basu','xe buýt',C(224,G-166,34,'#ffffff','c')+C(224,G-166,28,'#00a04b','c')+Tx('バス',224,G-157,24,'f-biz','#ffffff'),'Trạm xe buýt'));
// 14 trường học
add(380,box(372,262,'#f3ead2')+R(0,G-272,372,12,'#a6967a')+R(150,G-330,72,70,'#f3ead2')+P(`M142 ${G-330}h88l-44 -34z`,'#a33b2b')+C(186,G-298,20,'#ffffff')+P(`M185 ${G-311}h3v13l9 6l-2 2l-10 -6z`,'#111111')+win(20,G-244,46,40,6,2,12,28)+R(140,G-84,92,84,'#8c7a5a')+door(150,72,76,'#5b6f78')
 +sign('学校','がっこう','trường học',R(240,G-92,100,44,'#ffffff','c')+Tx('学校',290,G-60,34,'f-kai','#111111'),'Cổng trường')
 +R(352,G-118,5,118,'#7d868c')+sign('右','みぎ','bên phải',C(354,G-140,28,'#0072c6','c')+Tx('右',354,G-129,30,'f-biz','#ffffff'),'Biển chỉ đường'));
// 15 thư viện + hiệu sách
add(300,box(292,236,'#c9835c')+R(0,G-246,292,12,'#8d5436')+[0,1,2,3,4].map(i=>R(18+i*55,G-180,34,110,'#cfe6ec')).join('')+R(0,G-62,292,62,'#b06e49')+door(110,70,62,'#5c3c22')
 +sign('図書館','としょかん','thư viện',R(52,G-228,188,40,'#fff3cf','c')+Tx('図書館',146,G-196,32,'f-kai','#111111','letter-spacing="8"'),'Mượn sách miễn phí'));
add(200,box(194,300,'#dfe7d6')+R(0,G-310,194,12,'#87957a')+win(24,G-280,60,48,2,2,26,24)+R(10,G-88,174,88,'#6b5136')+[0,1,2,3,4,5,6,7].map(i=>R(20+i*14,G-74,10,54,['#e5001e','#0072c6','#ffd500','#00a04b','#ffffff','#7a2a8f'][i%6])).join('')+door(140,40,80,'#3c2a1e')
 +sign('本屋','ほんや','hiệu sách',R(12,G-132,170,42,'#00a04b','c')+Tx('本屋',97,G-99,34,'f-del','#ffffff','letter-spacing="14"'),'Hiệu sách'));
// 16 bệnh viện
add(310,box(302,400,'#f4f8fa')+R(0,G-410,302,12,'#a8b6bd')+win(22,G-330,50,38,4,5,18,18)+R(0,G-62,302,62,'#dfe7ec')+door(114,76,62,'#7f95a1')+R(140,G-470,24,62,'#e5001e')+R(121,G-451,62,24,'#e5001e')
 +sign('病院','びょういん','bệnh viện',R(66,G-392,170,52,'#0072c6','c')+Tx('病院',151,G-352,42,'f-biz','#ffffff','letter-spacing="14"'),'Bệnh viện'));
// 17 ngân hàng + bưu điện
add(230,box(222,290,'#cfd6dd')+R(0,G-302,222,16,'#77838d')+[0,1,2,3].map(i=>R(20+i*52,G-210,20,210,'#eef2f5')).join('')+door(82,60,90,'#4f5b64')
 +sign('銀行','ぎんこう','ngân hàng',R(24,G-278,174,50,'#00703c','c')+Tx('銀行',111,G-240,38,'f-kai','#ffffff','letter-spacing="14"'),'Ngân hàng'));
add(260,box(216,180,'#fbfbfb')+R(0,G-190,216,12,'#e5001e')+R(14,G-96,120,64,'#cfe6ec')+door(150,52,92,'#8c969c')
 +sign('郵便局','ゆうびんきょく','bưu điện',R(10,G-172,196,50,'#e5001e','c')+Tx('〒郵便局',108,G-135,34,'f-biz','#ffffff'),'Gửi hàng về nhà, rút tiền')
 +P(`M224 ${G}v-62q0 -16 16 -16t16 16v62z`,'#e5001e')+R(230,G-58,20,5,'#7a0010'));
// 18 rạp phim + quán nước
add(270,box(262,330,'#5b4a7d')+R(0,G-342,262,14,'#3b2e57')+[0,1,2].map(i=>R(18+i*78,G-196,68,92,['#ffd500','#f15a8c','#7fd0e0'][i])+C(52+i*78,G-158,17,'#ffffff')).join('')+R(0,G-90,262,90,'#2e2447')+door(90,80,82,'#8c6a2e')
 +sign('映画館','えいがかん','rạp chiếu phim',R(14,G-312,234,90,'#ffffff','c')+R(20,G-306,222,78,'#e5001e','c')+Tx('映画館',131,G-250,56,'f-reg','#ffffff'),'Rạp chiếu phim'));
add(210,box(202,226,'#7d5a44')+R(0,G-236,202,12,'#4f3626')+R(20,G-160,72,100,'#f7dfa5')+door(116,58,104,'#3c2a1e')+awn(8,G-180,96,'#2f6b4f','#ffffff',6)
 +sign('喫茶店','きっさてん','quán cà phê kiểu cũ',R(108,G-212,80,80,'#fff3cf','c')+Tx('喫茶',148,G-178,30,'f-yus','#6b3f22')+Tx('店',148,G-144,30,'f-yus','#6b3f22'),'Quán cà phê kiểu cũ'));
// 19 đồn công an
add(190,box(160,130,'#eef1f3')+R(-6,G-142,172,14,'#55616a')+R(14,G-82,62,50,'#cfe6ec')+door(92,54,86,'#8c969c')+C(80,G-154,11,'#e5001e')
 +sign('交番','こうばん','đồn cảnh sát khu phố',R(20,G-126,122,36,'#1b2f5b','c')+Tx('交番',81,G-97,30,'f-biz','#ffd500','letter-spacing="8"'),'Lạc đường, mất đồ thì vào đây'));
// 20 nhà ga
add(620,R(0,G-290,620,30,'#9aa4ab')+[30,190,350,510].map(i=>R(i,G-262,24,262,'#b9c2c8')).join('')
 +`<g class="train">${R(24,G-366,560,76,'#f4f6f7')}${R(24,G-316,560,12,'#00a04b')}${[0,1,2,3,4,5,6].map(i=>R(44+i*78,G-352,52,28,'#8fc4d8')).join('')}</g>`
 +R(60,G-214,490,214,'#e3dccf')+R(60,G-224,490,14,'#6b7780')+[0,1,2,3].map(i=>R(100+i*108,G-92,74,92,'#5d6a73')+R(108+i*108,G-84,58,84,'#cfe6ec')).join('')
 +sign('駅','えき','nhà ga',R(232,G-206,146,104,'#00a04b','c')+Tx('駅',305,G-119,90,'f-del','#ffffff'),'Nhà ga')
 +sign('電車','でんしゃ','tàu điện',R(84,G-182,124,44,'#111111','c')+Tx('電車',146,G-149,32,'f-dot','#ff9a1f','letter-spacing="8"'),'Bảng giờ tàu')
 +sign('地下鉄','ちかてつ','tàu điện ngầm',R(402,G-182,132,44,'#0072c6','c')+Tx('地下鉄',468,G-149,32,'f-biz','#ffffff'),'Lối xuống tàu điện ngầm')
 +R(588,G-118,5,118,'#7d868c')+sign('自転車','じてんしゃ','xe đạp',R(556,G-166,70,50,'#ffffff','c')+R(560,G-162,62,42,'#0072c6','c')+Tx('自転車',591,G-134,19,'f-biz','#ffffff'),'Chỗ để xe đạp'));
const W=x+20;
// phía sau: dãy nhà mờ, dây điện; phía trước: mặt đường
let back='',seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(let i=-20;i<W;){const w=70+rnd()*120,h=230+rnd()*260;back+=`<rect x="${i|0}" y="${G-h|0}" width="${w|0}" height="${h|0}"/>`;i+=w+rnd()*40}
let pole='';for(let i=238;i<W;i+=760){pole+=`<path class="line" d="M${i} ${G}V${G-430}M${i-34} ${G-400}h68M${i-26} ${G-376}h52"/><path class="wire" d="M${i-30} ${G-400}q380 74 760 0M${i+30} ${G-400}q380 60 760 0M${i} ${G-376}q380 84 760 0"/><rect class="tr" x="${i-15}" y="${G-366}" width="30" height="40" rx="4"/>`}
const road=`<rect class="walk" x="-400" y="${G}" width="${W+800}" height="22"/><rect class="road" x="-400" y="${G+22}" width="${W+800}" height="${H-G-22+400}"/>`
 +Array.from({length:Math.ceil(W/120)},(_,i)=>i*120>2040&&i*120<2420||i*120>1290&&i*120<1620?'':`<rect class="dash" x="${i*120}" y="${H-34}" width="64" height="7"/>`).join('')
 +`<g class="zebra">${[0,1,2,3,4,5,6].map(i=>`<path d="M${2080+i*48} ${G+26}h26l-10 90h-32z"/>`).join('')}</g>`;
const tomare=sign('とまれ','tomare','dừng lại!',`<g transform="translate(1470 ${H-22}) scale(1.5 .78)">${Tx('とまれ',0,0,74,'f-biz road-t','#ffffff','letter-spacing="10"')}</g>`,'Chữ sơn trên mặt đường, gặp là phải dừng');
const taxi=`<g transform="translate(3050 ${G+8})"><g class="bd">${P('M0 44q-4 -26 20 -28l26 -24q6 -6 16 -6h56q12 0 20 10l18 20q28 2 30 18v14h-186z','#ffd500')}${P('M50 -6q4 -4 12 -4h20v24h-52zM90 -10h26q8 0 14 7l16 17h-56z','#dff0f5')}${C(40,48,17,'#333333')}${C(146,48,17,'#333333')}${C(40,48,7,'#dddddd')}${C(146,48,7,'#dddddd')}</g>${sign('タクシー','takushii','taxi',R(58,-40,76,26,'#111111','c','rx="5"')+Tx('タクシー',96,-21,17,'f-biz','#ffd500'),'Cửa sau tự mở, đừng kéo')}</g>`;
const svg=`<svg class="pho" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="group" aria-label="Con phố Nhật với các biển hiệu"><g class="back">${back}</g><g class="wires">${pole}</g>${b.join('')}${road}${tomare}${taxi}</svg>`;
return{svg,S,W,H,G};
})();

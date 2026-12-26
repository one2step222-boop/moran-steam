
/* 지금 사도 되는 게임 — 조건에 맞는 것만 data-n 장씩. 홈은 6장, 역대 최저 페이지는 24장 */
function pickHit(a,f){const p=+a.dataset.p;if(a.classList.contains('fin')&&!a.closest('.hpk').dataset.z)return false;return f==='all'||(f[0]==='p'&&p<=+f.slice(1))||(f==='co'&&a.dataset.co==='1')||(f==='v'&&a.dataset.v==='1')}
function pickShow(box,f,n){box.dataset.f=f;box.dataset.s=n;let c=0,t=0;
 box.querySelectorAll('.hchips button').forEach(x=>{const o=x.dataset.f===f;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)});
 box.querySelectorAll('.hft,.hcd').forEach(a=>{const ok=pickHit(a,f);if(a.classList.contains('hft')){a.hidden=!ok;return}
  if(ok)t++;a.hidden=!(ok&&c<n);if(ok&&c<n)c++});
 box.querySelector('.hempty').hidden=t>0;
 const m=box.querySelector('.hmore');if(m)m.hidden=t<=n;
 const l=box.querySelector('a.more'),e=box.querySelector('.hchips .on em');
 if(l&&e){l.href='/low.html'+(f==='all'?'':'#'+f);l.textContent=(e.hidden?'':e.textContent+'개 ')+'전체 보기'}}
document.addEventListener('click',ev=>{const box=ev.target.closest('.hpk');if(!box)return;const n=+(box.dataset.n||6);
 const b=ev.target.closest('.hchips button');if(b)pickShow(box,b.dataset.f,n);
 else if(ev.target.closest('.hmore'))pickShow(box,box.dataset.f||'all',+(box.dataset.s||n)+n)});
(()=>{const box=document.querySelector('.hpk .hmore')&&document.querySelector('.hpk'),f=location.hash.slice(1);
 if(box&&f&&box.querySelector('.hchips button[data-f="'+f.replace(/[^a-z0-9]/g,'')+'"]'))pickShow(box,f,+box.dataset.n)})();
/* ── 시각에 따라 달라지는 글 ──
   구운 페이지에는 날짜로만 적혀 있다(스크립트가 죽어도 맞는 말). 여기서 보는 순간의 한국 시각으로 고친다.
   방문자 컴퓨터의 시간대는 쓰지 않는다 — 날짜는 전부 +09:00 으로 읽고, '오늘'은 9시간을 더해 센다. */
const kday=t=>Math.floor((t+324e5)/864e5),kat=s=>Date.parse((s.length>10?s:s+'T00:00')+'+09:00');
/* data-d="종류 날짜 [끝]" — s 출시 예정 카드, n 이미 나온 게임, p 신작 소개, c 세일 달력 */
function dayTick(){const now=Date.now(),D=/^\d+월 \d+일/;document.querySelectorAll('[data-d]').forEach(x=>{
 const [k,a,b]=x.dataset.d.split(' '),s=kat(a),n=kday(s)-kday(now);if(isNaN(n))return;
 if(x._t===undefined)x._t=x.textContent;let o=x._t;
 if(k==='c')o=now>=kat(b)?'종료':now>=s?'진행 중':n>0?'D-'+n:'오늘 시작';
 else if(k==='s')o=n<0?'출시일 지남':n===0?'오늘 출시':n===1?'내일':'D-'+n;
 else if(k==='n'){const r=n>=0?'오늘':n===-1?'어제':-n+'일 전';o=D.test(o)?o.replace(D,r):(r+' '+o).trim()}
 else if(k==='p'){const hm=a.length>10;
  if(hm?now<s:n>=0)o=n>1?o+' · D-'+n:o.replace(D,n?'내일':'오늘');
  else{const p=document.querySelector('.nprice.pend');if(p)p.textContent='지금 가격은 스팀에서 확인하세요';
   if(x.className==='vhead')o='출시 예정'+(hm?' 시각이':'일이')+' 지났습니다'}}
 if(x.textContent!==o)x.textContent=o});
 document.querySelectorAll('.steps .ev span').forEach(x=>{const m=/^(\d{4})\.(\d\d)\.(\d\d)/.exec(x.textContent);if(!m)return;
  const n=kday(kat(m.slice(1).join('-')))-kday(now),o=m[0]+(n>0?' (D-'+n+')':'');if(x.textContent!==o)x.textContent=o})}
/* 세일 띠 — 남은 날은 여기서 센다. 끝난 띠는 말만 바꾼다(접으면 화면이 밀린다) */
function saleTick(){document.querySelectorAll('.sale[data-end]').forEach(s=>{const h=(new Date(s.dataset.end)-Date.now())/36e5;
 if(h<=0){const t=s.querySelector('b').nextSibling,z=/까지/.test(t.data);s.removeAttribute('data-end');t.data=z?'이 끝났습니다':'이 시작했습니다';s.querySelector('em').textContent='';
  if(z){document.querySelectorAll('.cal2 .on').forEach(r=>r.classList.remove('on'));
   document.querySelectorAll('.vhead,.say').forEach(p=>{if(p.textContent.includes('아직 할인하지'))p.textContent=p.textContent.replace('아직 할인하지 않았습니다','할인을 확인하지 못했습니다')});
   document.querySelectorAll('.lede').forEach(p=>{const r=/^지금은 (.+?) 기간이고 (.+?)에 끝납니다/;if(r.test(p.textContent))p.textContent=p.textContent.replace(r,'$1은 $2에 끝났습니다')})}return}
 s.querySelector('em').textContent=', '+(h>=24?Math.floor(h/24)+'일':h>=1?Math.floor(h)+'시간':Math.ceil(h*60)+'분')+' 남았습니다'})}
function dealTick(){document.querySelectorAll('.apr[data-end]').forEach(t=>{const x=Date.parse(t.dataset.end);if(!x||Date.now()<x)return;
 const b=t.closest('.vd'),was=t.querySelector('b').textContent,$=(q,f)=>b.querySelectorAll(q).forEach(f);
 t.removeAttribute('data-end');t.innerHTML='<b></b><em>정가</em>';t.querySelector('b').textContent=t.dataset.base;
 $('.vhead',d=>d.textContent='할인이 끝났습니다');$('.dend',d=>d.textContent=d.textContent.replace(/까지$/,'에 끝났습니다'));
 $('.sb8 .now',d=>d.style.visibility='hidden');$('.cbn',d=>d.textContent='묶음 값은 스팀에서 다시 확인하세요.');
 $('.say',d=>{d.style.minHeight=d.offsetHeight+'px';d.textContent='할인할 때 값은 '+was+'이었습니다.'+(document.querySelector('.steps,#price')?' 다음 기회는 아래에 적었습니다.':'')});
 document.querySelectorAll('#dhist em.live').forEach(d=>d.textContent='끝남');
 document.querySelectorAll('.pd-x').forEach(d=>d.hidden=true);document.querySelectorAll('.eds').forEach(d=>d.closest('section').hidden=true);
 document.querySelectorAll('.pd-cat a').forEach(a=>{const s=document.querySelector(a.hash);a.hidden=!s||s.hidden})})}
/* data-e 할인이 끝나는 시각(1970년부터 센 시간), data-b 끝난 뒤의 값, data-x 이 시각까지만 맞는 숫자 */
function cardTick(){const h=Date.now()/36e5;let k=0;
 document.querySelectorAll('[data-e]').forEach(a=>{if(h<+a.dataset.e)return;k++;a.classList.add('fin');a.removeAttribute('data-e');
  if(a.dataset.b){a.textContent=a.dataset.b;a.classList.remove('lo')}});
 document.querySelectorAll('[data-x]').forEach(a=>{if(h>=+a.dataset.x)a.hidden=true});
 if(!k)return;
 document.querySelectorAll('h2,h3').forEach(t=>{const b=t.closest('section,.rec'),m=t.querySelector('small'),f=t.firstChild;      /* 상자 안 할인이 다 끝났으면 제목도 고친다 */
  if(!b||!f||f.nodeType!==3||!b.querySelector('.fin')||b.querySelector('[data-e]'))return;t.style.minHeight=t.offsetHeight+'px';
  f.data=f.data.replace(/^지금 할인 중/,'할인했던 게임').replace(/^평가 좋은 할인작/,'평가 좋은 게임').replace(/^(지금 사기 좋은|지금 사도 되는|기다리지 않아도 되는) 게임/,'평가 좋은 게임');
  if(m&&!m.children.length)m.textContent=m.textContent.replace(/^(지금 할인 중인 것만|평가 좋은 할인작|할인율 높은 순|할인 중이지만.*|.*지금 값이.*)$/,'할인이 끝났습니다').replace('좋은 할인작','좋은 게임').replace('좋고 할인 중인','좋은')});
 const v=document.querySelector('.vhead2 p b');                 /* 영상 페이지 — 아직 할인 중인 카드만 다시 센다 */
 if(v){v.parentNode.style.minHeight=v.parentNode.offsetHeight+'px';const n=document.querySelectorAll('#vg .hcd:not(.fin) .hpr i').length,z=v.nextSibling;v.textContent=n?n+'개가 지금 할인 중':'지금 할인 중인 것은';if(z)z.data=n?'입니다.':' 없습니다.'}
 const l=document.querySelector('.hpk .hmore')&&document.querySelector('.hpk');      /* /low.html — 조건마다 다시 센다 */
 if(l&&!l.querySelector('[data-e]')){l.dataset.z=1;l.querySelector('h1').textContent='최저가였던 게임';l.querySelector('.lede').textContent='적어 둔 할인은 모두 끝났습니다. 그때 값이 기록상 가장 쌌던 게임입니다.';l.querySelector('.hchips').hidden=true;pickShow(l,'all',+(l.dataset.s||l.dataset.n))}
 else if(l)l.querySelectorAll('.hchips button').forEach(c=>{c.querySelector('em').textContent=[...l.querySelectorAll('.hcd')].filter(a=>pickHit(a,c.dataset.f)).length});
 const m=document.querySelector('#pick:has(.fin) a.more');                          /* 홈 — 다 실려 있지 않아 못 센다. 숫자를 뺀다 */
 if(m){m.textContent='전체 보기';document.querySelectorAll('#pick .hchips em').forEach(x=>x.hidden=true)}}
for(const f of [dayTick,saleTick,dealTick,cardTick]){const g=()=>{try{f()}catch(e){}};g();setInterval(g,30000)}
document.addEventListener('keydown',e=>{const r=document.getElementById('sr'),q=document.getElementById('q'),on=r&&r.style.display==='block',d=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
 if(e.key==='Escape'){document.querySelectorAll('.ndrop[open]').forEach(d=>d.open=false);if(on){r.style.display='none';q.focus()}
  const m=document.querySelector('.hd.open .mn');if(m){m.click();m.focus()}}
 else if(d&&on&&e.target.closest('.sb')){const a=[...r.querySelectorAll('a')];e.preventDefault();(a[a.indexOf(document.activeElement)+d]||q).focus()}});
document.querySelectorAll('.sb').forEach(f=>f.addEventListener('focusout',e=>{if(e.relatedTarget&&!f.contains(e.relatedTarget))document.getElementById('sr').style.display='none'}));
document.querySelectorAll('.nv a').forEach(a=>a.addEventListener('click',()=>{const h=a.closest('.hd');h.classList.remove('open');h.querySelector('.mn').setAttribute('aria-expanded','false');h.querySelectorAll('.ndrop[open]').forEach(d=>d.open=false)}));
/* 게임 쪽 넓은 화면의 큰 그림. 스팀에 그 그림이 없을 때만 상점 배경을 부른다 */
{const h=document.querySelector('.ghead[data-bg]');if(h&&matchMedia('(min-width:641px)').matches){const i=new Image();i.onerror=()=>h.style.setProperty('--bg-img','url("'+h.dataset.bg+'")');i.src=h.style.getPropertyValue('--hero').replace(/^\s*url\(|\)\s*$/g,'')}}
document.querySelectorAll('.mn').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-expanded',b.closest('.hd').classList.toggle('open'))}));

let IDX=null,LOADING=false;
const RK='ssj_recent';
async function load(){if(IDX&&IDX.length||LOADING)return;LOADING=true;        /* 빈 목록 = 받지 못했다. 다음 글자를 칠 때 다시 받는다 */
 try{IDX=await (await fetch('/search.json')).json()}catch(e){IDX=[]}LOADING=false;render()}
const CHO="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
function cho(s){let o="";for(const c of s){const k=c.charCodeAt(0);
 if(k>=0xAC00&&k<=0xD7A3)o+=CHO[Math.floor((k-0xAC00)/588)];else if(c.trim())o+=c}return o}
function norm(s){return (s||"").toLowerCase().replace(/[\s:·\-–—'’!?,\.™®©]/g,"")}
/* 음차는 사람마다 다르게 적는다 — Trine 을 우리는 '트리니'로 만들었는데 찾는 사람은
   '트라인'이라 친다. 자모로 풀어 비교하면 이런 차이가 한두 글자로 줄어 잡힌다. */
const JA="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const MO="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const JONG=["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ",
"ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
function jamo(s){let o="";for(const ch of s||""){const k=ch.charCodeAt(0);
 if(k>=0xAC00&&k<=0xD7A3){const i=k-0xAC00;
  o+=JA[Math.floor(i/588)]+MO[Math.floor((i%588)/28)]+JONG[i%28]}
 else o+=ch}
 return o}
function dist(a,b,cap){ /* 편집거리. cap 을 넘으면 일찍 포기한다 */
 if(Math.abs(a.length-b.length)>cap)return cap+1;
 let prev=[...Array(b.length+1).keys()];
 for(let i=1;i<=a.length;i++){const cur=[i];let best=i;
  for(let j=1;j<=b.length;j++){
   const v=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
   cur[j]=v;if(v<best)best=v}
  if(best>cap)return cap+1;prev=cur}
 return prev[b.length]}
let CHOQ=false;      /* 이번 질의가 자음만으로 이뤄졌는가 */
function score(it,q,qc,qj){const e=norm(it.e),y=norm(it.y),c=(it.c||"").replace(/\s/g,"");
 if((it.al||[]).some(a=>norm(a)===q))return 120;
 if((it.al||[]).some(a=>norm(a).startsWith(q)))return 95;
 if(e===q||y===q)return 100;
 if(e.startsWith(q)||y.startsWith(q))return 80;
 if(e.includes(q)||y.includes(q))return 60;
 /* 초성 검색은 '자음만 쳤을 때' 쓰는 기능이다. '림보'처럼 글자를 다 친 질의에까지
    적용하면 초성 ㄹㅂ 으로 시작하는 게임이 전부 위로 올라와 정작 LIMBO 가 묻힌다
    (2026-08-11 실측). 자음만 친 질의일 때만 쓴다. */
 if(CHOQ){
   if(c.startsWith(qc))return 70;
   if(qc.length>=3&&c.includes(qc))return 45;
   return 0;
 }
 // 자모로 풀어 앞부분만 비교. 질의가 짧을수록 허용 오차를 좁힌다.
 if(qj.length>=4&&it.y){
   const yj=jamo(norm(it.y.split(" ").slice(0,3).join(""))).slice(0,qj.length+2);
   const cap=qj.length<=6?1:(qj.length<=10?2:3);
   if(dist(qj,yj.slice(0,qj.length),cap)<=cap)return 45;
 }
 /* 음차가 어긋나는 건 거의 모음 추측 탓이다 — Trine 을 우리는 '트리니'로 냈는데
    찾는 사람은 '트라인'이라 친다. 자음만 남기면 ㅌㄹㄴ vs ㅌㄹㅇㄴ 로 붙는다. */
 if(it.y){
   /* 부제까지 넣으면 골격이 오염된다 — '트리니 5 클라크워크 컨스피러시' 전체를 쓰면
      ㅌㄹㄴㅋㄹ 이 되어 안 붙는다. 앞 두 낱말만 본다. */
   const qk=skel(q), yk=skel(norm(it.y.split(" ").slice(0,2).join("")));
   if(qk.length>=3&&yk&&dist(qk,yk.slice(0,qk.length+1),1)<=1)return 38;
 }
 return 0}
function skel(s){return jamo(s).split("").filter(ch=>JA.indexOf(ch)>=0).join("")}
/* 검색 기록 — 로그인 없이 이 브라우저에만 남는다. 서버로 아무것도 안 보낸다. */
function recent(){try{return JSON.parse(localStorage.getItem(RK)||'[]')}catch(e){return[]}}
function remember(name,a){if(!name)return;
 const r=recent().filter(x=>x.a!==a);r.unshift({n:name,a:a});
 try{localStorage.setItem(RK,JSON.stringify(r.slice(0,8)))}catch(e){}}
function drawRecent(){const box=document.getElementById('recent');if(!box)return;
 const r=recent();if(!r.length){box.innerHTML='';return}
 /* 지우는 버튼이 없으면 이 브라우저에 남은 기록을 본인이 못 치운다 — 남의 PC 로 본 사람도 있다 */
 box.innerHTML='<span class="rl">최근 본 게임</span>'+
  r.map(x=>`<a href="/g/${x.a}.html">${esc(x.n)}</a>`).join('')+
  '<button type="button" class="rclr">기록 지우기</button>'}
function clearRecent(){try{localStorage.removeItem(RK)}catch(e){}drawRecent()}
function render(){const inp=document.getElementById('q');if(!inp)return;
 const q=norm(inp.value),box=document.getElementById('sr');if(!box)return;
 if(!q){box.style.display='none';return}
 if(!IDX||!IDX.length){box.style.display='block';box.innerHTML='<div class="no">'+(IDX?'게임 목록을 받지 못했습니다. 잠시 뒤 다시 찾아 주세요.':'불러오는 중…')+'</div>';return}
 const qc=cho(inp.value).replace(/\s/g,"");
 const qj=jamo(q);
 CHOQ=/^[ㄱ-ㅎ]+$/.test(inp.value.replace(/\s/g,""));
 const hit=IDX.map(it=>[score(it,q,qc,qj),it]).filter(x=>x[0]>0)
  .sort((a,b)=>b[0]-a[0]||b[1].d-a[1].d||(b[1].r||0)-(a[1].r||0)).slice(0,12);
 if(!hit.length){box.style.display='block';
  box.innerHTML='<div class="no">찾는 게임이 없습니다. 한글을 지원하는 게임 위주로 싣고 있습니다.</div>';return}
 box.style.display='block';
 box.innerHTML=(CHOQ||hit[0][0]>=60?'':'<div class="no">똑같은 이름은 없습니다. 비슷한 이름입니다.</div>')+hit.map(([s,it])=>it.d
  ?`<a href="/g/${it.a}.html" data-n="${esc(it.e).replace(/"/g,'')}" data-a="${it.a}">${esc(it.e)}<span class="sm">${it.y&&!it.h&&!/[가-힣]/.test(it.e)?' · '+esc(it.y):''}</span>${it.o&&!(Date.now()/36e5>=it.x)?`<span class="so">-${it.o}%</span>`:''}</a>`
  :`<a href="https://store.steampowered.com/app/${it.a}/" target="_blank" rel="noopener">${esc(it.e)}
    <span class="sm"> 스팀에서 보기</span></a>`).join('');
 box.querySelectorAll('a[data-a]').forEach(a=>a.addEventListener('click',()=>
   remember(a.dataset.n,a.dataset.a)));}
function go(ev){ev.preventDefault();const a=document.querySelector('#sr a');
 if(a&&!a.dataset.a){a.click();return false}            /* 맨 위가 아직 분석 전인 게임이면 그 게임의 스팀 페이지로 */
 if(a){remember(a.dataset.n,a.dataset.a);location.href=a.href}return false}
/* 집계 — 개인정보는 안 보낸다. 어느 페이지가 몇 번 열렸는지, 어떤 상품이 눌렸는지만.
   정적 사이트라 서버 로그가 없어서 이게 유일한 유입 계측이다. */
const TRK=(document.querySelector('meta[name=trk]')||{}).content||'';
var SID='';
function sid(){if(!SID)try{SID=sessionStorage.getItem('ssj_s')||''}catch(e){}
 if(!SID){SID=Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('ssj_s',SID)}catch(e){}}return SID}
function beat(path,params){if(!TRK)return;
 const q=new URLSearchParams({s:sid(),...params}).toString();
 const u=`${TRK}${path}?${q}`;
 if(navigator.sendBeacon)navigator.sendBeacon(u);else new Image().src=u}
/* ── 방문자 수 ─ 실제 집계값. 우리 기기와 봇은 뺀 숫자다 ── */
function drawCnt(){const p=document.querySelector('.fcnt');if(!p)return;
 fetch('/cnt.json').then(r=>r.ok?r.json():null).then(j=>{if(!j||!(j.v>0))return;
  p.querySelector('[data-cnt]').textContent=j.v.toLocaleString('ko-KR');p.hidden=false}).catch(()=>{})}

/* ── 댓글 ──────────────────────────────────────────────────────────────────
   씨앗(우리가 깔아둔 줄)은 HTML 에 이미 박혀 있다. 여기서는 방문자가 쓴 것만 받아
   그 아래에 잇는다. 서버가 죽어도 씨앗은 그대로 보이고 폼만 잠긴다. */
const TALK=(document.querySelector('meta[name=talk]')||{}).content||'';
const NK='ssj_nick';
function esc(s){const d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
function tfmt(t){const d=new Date(t);if(isNaN(d))return '';
 const m=(Date.now()-d.getTime())/60000;
 if(m<1)return '방금';
 if(m<60)return Math.floor(m)+'분 전';
 if(m<1440)return Math.floor(m/60)+'시간 전';
 return (d.getMonth()+1)+'월 '+d.getDate()+'일'}
function tnode(it,k){const el=document.createElement('article');el.className='tc';
 el.innerHTML='<div class="tch"><b>'+esc(it.n)+'</b><span>'+tfmt(it.t)+
  '</span><button class="tdel" type="button">삭제</button></div><p>'+esc(it.b)+'</p>';
 el.querySelector('.tdel').addEventListener('click',()=>tdelUI(k,it.id,el));
 return el}
function tcount(sec){const n=sec.querySelectorAll('.tc').length;
 const b=sec.querySelector('.tnum');if(b)b.textContent=n||'';
 const none=sec.querySelector('.tnone');if(none)none.hidden=n>0}
function tdelUI(k,id,el){
 if(el.querySelector('.tdelbar'))return;
 const bar=document.createElement('div');bar.className='tdelbar';
 bar.innerHTML='<input type="password" maxlength="20" placeholder="쓸 때 넣은 비밀번호">'+
  '<button type="button">삭제</button><span></span>';
 const [inp,btn,msg]=[bar.querySelector('input'),bar.querySelector('button'),bar.querySelector('span')];
 btn.addEventListener('click',async()=>{btn.disabled=true;msg.textContent='';
  try{const r=await fetch(TALK+'/del',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({k:k,id:id,p:inp.value})});
   const d=await r.json();
   if(!r.ok){msg.textContent=d.error||'지우지 못했습니다.';btn.disabled=false;return}
   const sec=el.closest('.talk');el.remove();tcount(sec);
  }catch(e){msg.textContent='서버에 닿지 못했습니다.';btn.disabled=false}});
 el.appendChild(bar);inp.focus()}
async function tload(sec){
 const k=sec.dataset.k,list=sec.querySelector('.tlist');
 if(!TALK||!k)return;
 try{const r=await fetch(TALK+'/list?k='+encodeURIComponent(k),{cache:'no-store'});
  const d=await r.json();
  (d.items||[]).forEach(it=>list.appendChild(tnode(it,k)));
 }catch(e){}
 tcount(sec)}
function tinit(sec){
 const form=sec.querySelector('.tform'),k=sec.dataset.k;
 if(!form)return;
 const nick=form.querySelector('.tn'),pw=form.querySelector('.tp'),
  body=form.querySelector('.tb'),msg=form.querySelector('.tmsg'),
  cnt=form.querySelector('.tcnt'),btn=form.querySelector('button');
 try{const s=localStorage.getItem(NK);if(s)nick.value=s}catch(e){}
 body.addEventListener('input',()=>{cnt.textContent=body.value.length+' / 500'});
 form.addEventListener('submit',async ev=>{ev.preventDefault();
  msg.className='tmsg';msg.textContent='';
  if(body.value.trim().length<2){msg.textContent='내용을 두 글자 이상 적어주세요.';return}
  if(pw.value.length<4){msg.textContent='비밀번호를 네 자리 이상 넣어주세요.';return}
  btn.disabled=true;
  try{const r=await fetch(TALK+'/add',{method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({k:k,n:nick.value.trim(),p:pw.value,b:body.value.trim()})});
   const d=await r.json();
   if(!r.ok){msg.textContent=d.error||'등록하지 못했습니다.';btn.disabled=false;return}
   sec.querySelector('.tlist').appendChild(tnode(d.item,k));
   tcount(sec);body.value='';cnt.textContent='0 / 500';
   msg.className='tmsg ok';msg.textContent='올렸습니다.';
   try{localStorage.setItem(NK,nick.value.trim())}catch(e){}
  }catch(e){msg.textContent='댓글 서버에 닿지 못했습니다. 잠시 뒤에 다시 시도해 주세요.'}
  btn.disabled=false});
 tload(sec)}

document.addEventListener('DOMContentLoaded',()=>{
 /* ★유입 표시(2026-08-14). document.referrer 만 믿으면 유튜브·인스타 앱에서 온 사람이
    전부 'direct' 로 뭉친다 — 실제로 14일 유입 105 중 57 이 direct 였고 유튜브는 0 이었다.
    영상에 문을 달아놓고 그 문이 열렸는지를 못 재는 상태였다. ?s=yt 같은 표시를 링크에
    싣고(cta.py), 여기서 그걸 우선 읽는다. 한 번 읽은 표시는 세션에 남겨 둔다 —
    두 번째 페이지부터는 쿼리가 안 붙기 때문이다. */
 const _q=new URLSearchParams(location.search).get('s');
 let _src=(_q||'').slice(0,16);
 try{if(_src)sessionStorage.setItem('ssj_src',_src);_src=sessionStorage.getItem('ssj_src')||_src}catch(e){}
 /* u = 어느 페이지가 열렸나. 게임 페이지가 3,240 개인데 이걸 안 실어 보내서
    한 달 조회 87 이 어느 게임 것인지 못 봤다(2026-08-19). 경로만 보낸다. */
 const _pg=location.pathname.replace(/index\.html$/,'').slice(0,80)||'/';
 beat('/v',{p:'steam',u:_pg,r:(_src?'src:'+_src:(document.referrer||'direct')).slice(0,60)});
 drawCnt();
 document.querySelectorAll('.talk').forEach(tinit);
 document.querySelectorAll('a[data-sub],a[data-out]').forEach(a=>a.addEventListener('click',()=>
   beat('/c',{i:a.dataset.sub||'out_'+a.dataset.out,p:'steam',u:_pg,
              n:(a.dataset.pn||'').slice(0,50)})));
 drawRecent();
 const rbox=document.getElementById('recent');
 if(rbox)rbox.addEventListener('click',ev=>{
  if(ev.target.classList.contains('rclr')){ev.preventDefault();clearRecent()}});
 const g=document.body.dataset.appid,gn=document.body.dataset.gname;
 if(g&&gn)remember(gn,g);            /* 게임 페이지를 열면 그것도 기록에 남긴다 */
 const i=document.getElementById('q');
 if(!i)return;i.addEventListener('focus',load);
 i.addEventListener('input',()=>{load();render()});
 /* ?q= 로 들어온 검색어를 실제로 처리한다. 홈의 SearchAction 이 이 주소를 검색
    진입점으로 신고하는데, 안 받으면 신고가 거짓이 되고 색인에서 손해만 본다. */
 const qp=new URLSearchParams(location.search).get('q');
 if(qp){i.value=qp;load().then(()=>render());i.focus();}
 document.addEventListener('click',e=>{if(!e.target.closest('.bigsearch')&&!e.target.closest('.sb')){
  const b=document.getElementById('sr');if(b)b.style.display='none'}
  /* 장르 메뉴는 details 라 저절로 안 닫힌다 — 바깥을 누르면 닫는다 */
  if(!e.target.closest('.ndrop'))document.querySelectorAll('.ndrop[open]')
   .forEach(d=>d.removeAttribute('open'))});});

/* 순위 단추와 접는 목록 (홈, /rank.html) */
(()=>{document.querySelectorAll('.hx-tabs').forEach(t=>{const b=[...t.querySelectorAll('button')],ids=b.map(x=>x.getAttribute('aria-controls')),
  m=t.parentNode.querySelector('a.more');
 const on=i=>{b.forEach((x,k)=>{x.setAttribute('aria-selected',k===i);x.tabIndex=k===i?0:-1;document.getElementById(ids[k]).hidden=k!==i});
  if(m)m.href='/rank.html'+(i?'#'+ids[i]:'')};
 t.addEventListener('click',e=>{const i=b.indexOf(e.target.closest('button'));if(i>=0)on(i)});
 t.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;
  const i=(b.indexOf(document.activeElement)+d+b.length)%b.length;on(i);b[i].focus();e.preventDefault()});
 const i=ids.indexOf(location.hash.slice(1));if(i>0){on(i);document.getElementById(ids[i]).scrollIntoView()}});
})();
/* 홈 진열대. 이름표를 누르면 같은 자리에서 표지만 바뀐다. 할인이 끝난 표지는 고르지 않는다 */
(()=>{const D=document,B=D.querySelector('#pick .lb');if(!B)return;const U=D.querySelector('#pick .bx'),L=[...U.children],K=[...B.children],M=D.querySelector('#pick .more'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let run=0,W=innerWidth;const cv=x=>x.querySelector('.cv'),live=x=>!x.querySelector('.fin'),pick=f=>L.filter(x=>live(x)&&(f==='all'||(f[0]==='p'?+x.dataset.p<=+f.slice(1):f in x.dataset))).slice(0,8),put=S=>{L.forEach(x=>x.hidden=!S.includes(x));U.append(...S)},tick=()=>K.forEach(b=>b.hidden=!pick(b.dataset.f).length);tick();setInterval(tick,30000);const A=pick('all');if(A.length&&L.some(x=>!x.hidden&&!live(x)))put(A);addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;U.style.minHeight=''}});B.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const r=++run,f=b.dataset.f,S=pick(f),n=b.querySelector('em');if(!S.length)return;K.forEach(x=>x.setAttribute('aria-pressed',x===b));M.href='/low.html'+(f==='all'?'':'#'+f);M.textContent=(n.hidden?'':n.textContent+'개 ')+'전체 보기';S.forEach(x=>cv(x).loading='eager');await Promise.race([Promise.all(S.map(x=>cv(x).decode().catch(()=>{}))),new Promise(z=>setTimeout(z,1500))]);if(r!==run)return;U.style.minHeight=U.offsetHeight+'px';put(S);if(!calm)S.forEach((x,i)=>x.animate({opacity:[0,1]},{duration:240,delay:i*24,fill:'backwards',easing:'cubic-bezier(.3,.2,.1,1)'}))})})();

/* 게임 페이지 — 스크린샷을 누르면 크게 */
(()=>{const s=[...document.querySelectorAll('.gx-sh img')];if(!s.length||!window.HTMLDialogElement)return;let d,k=0;
const big=i=>{k=(i+s.length)%s.length;const m=d.firstChild;m.src=s[k].src;const f=new Image(),u=s[k].src.replace('.600x338','.1920x1080');f.onload=()=>{if(s[k].src.replace('.600x338','.1920x1080')===u)m.src=u};f.src=u};
const open=i=>{if(!d){d=document.createElement('dialog');d.className='gx-v';d.setAttribute('aria-label','스크린샷 크게 보기');d.innerHTML='<img alt=""><button type="button">닫기</button>';document.body.append(d);
 d.addEventListener('click',()=>d.close());d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')big(k+1);if(e.key==='ArrowLeft')big(k-1)})}d.showModal();big(i)};
s.forEach((m,i)=>{m.tabIndex=0;m.setAttribute('role','button');m.setAttribute('aria-label','스크린샷 '+(i+1)+' 크게 보기');m.addEventListener('click',()=>open(i));m.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();open(i)}})})})();
(()=>{const D=document,q=s=>D.querySelector(s),T=q('.pd-t'),K='ssj_pc',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(T){const B=q('.pd-pc'),C='GTX 960,GTX 970,GTX 1050,GTX 1050 Ti,GTX 1060,GTX 1070,GTX 1080,GTX 1650,GTX 1660,GTX 1660 SUPER,RTX 2060,RTX 2070,RTX 3050,RTX 3060,RTX 3060 Ti,RTX 3070,RTX 3080,RTX 4060,RTX 4060 Ti,RTX 4070,RTX 4080,RTX 5060,RTX 5070|RX 570,RX 580,RX 5500 XT,RX 5600 XT,RX 5700 XT,RX 6600,RX 6700 XT,RX 7600,RX 7800 XT,RX 9060 XT,RX 9070 XT'.split('|'),say={o:['충분합니다','ok'],x:['부족합니다','no'],q:['직접 비교해 보세요',''],i:['내장 그래픽도 적혀 있습니다','']};let s={},k=0;try{s=JSON.parse(localStorage.getItem(K))||{}}catch(e){}const op=(v,t)=>`<option value="${v}">${t}</option>`,gr=(l,a)=>`<optgroup label="${l}">${a.join('')}</optgroup>`,cards=i=>C[i].split(',').map(t=>op(k++,t)),pick=(n,i,h)=>`<label>${n}<select id="${i}">${op('','고르기')}${h}</select></label>`;B.innerHTML=pick('메모리','pcr',[4,6,8,12,16,24,32,64].map(x=>op(x,x+' GB')).join(''))+pick('그래픽','pcg',gr('NVIDIA',cards(0))+gr('AMD',cards(1))+gr('그 밖에',[op(-1,'내장 그래픽'),op(-2,'목록에 없음')]));const R=q('#pcr'),G=q('#pcg'),run=()=>{const n=T.dataset.r.split(','),i=G.value,r=+R.value;T.querySelectorAll('.pd-r').forEach(b=>{const [a,j]=b.dataset.k,c=a==='r'?r&&(+n[j]?r>=+n[j]?'o':'x':'q'):i===''?0:i==-1&&j==='0'&&'i' in T.dataset?'i':i<0?'q':T.dataset.g[i*2+ +j],[t,l]=c?say[c]:['',''];if(b.textContent!==t){b.textContent=t;b.className='pd-r '+l;calm||b.animate&&b.animate({opacity:[0,1]},160)}})};if(s.r)R.value=s.r;if(s.g!=null)G.value=s.g;run();R.onchange=G.onchange=()=>{run();try{localStorage.setItem(K,JSON.stringify({r:+R.value||null,g:G.value===''?null:+G.value}))}catch(e){}}}const N=q('.pd-cat');if(N){const a=[...N.querySelectorAll('a')],i=N.querySelector('i'),S=a.map(x=>q(x.hash));let w=0,o;const mv=()=>{w=0;let k,c;const y=innerWidth>1000?160:72;D.querySelectorAll('.mid>section:not(.gad)').forEach(s=>{const r=s.getBoundingClientRect();if(r.height&&r.top<y)c=s});k=S.indexOf(c);if(k===o)return;o=k;a.forEach((x,j)=>x.classList.toggle('on',j===k));i.style.transform=k<0?'scaleX(0)':`translateX(${a[k].offsetLeft}px) scaleX(${a[k].offsetWidth})`};addEventListener('scroll',()=>{w=w||requestAnimationFrame(mv)},{passive:true});addEventListener('resize',()=>{o=0/0;mv()});mv()}})();

(()=>{
const K='ssj_fav',D=document,$$=q=>[...D.querySelectorAll(q)],E='ssj:fav',day=()=>new Date(Date.now()+324e5).toISOString().slice(0,10),
 int=(x,lo)=>Number.isInteger(x)&&x>=lo&&x<2**31,opt=(x,lo)=>x===undefined||int(x,lo),
 el=(t,c,x)=>{const n=D.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n},
 T_BLK='이 브라우저는 저장을 막아 두었습니다. 사생활 보호 창이면 일반 창에서 열어 주세요',
 T_NEW='이 목록은 새로 바뀐 화면에서 저장한 것이라 여기서는 고칠 수 없습니다. 새로고침한 뒤 다시 눌러 주세요';
let ro=false,T,tm,X;
function all(){ro=false;let t,j=null;try{t=localStorage.getItem(K)}catch(e){}if(!t)return[];
 try{j=JSON.parse(t)}catch(e){}ro=!!j&&j.v>1;
 if(!j||!Array.isArray(j.items)){if(!ro)try{if(localStorage.getItem(K+'_bad')===null)localStorage.setItem(K+'_bad',t)}catch(e){}return[]}
 const s=new Set();return j.items.filter(o=>o&&int(o.a,1)&&typeof o.n==='string'&&typeof o.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.d)&&opt(o.p,0)&&opt(o.w,1)&&!s.has(o.a)&&s.add(o.a)).map(({a,n,d,p,w})=>({a,n:n.slice(0,160),d,p,w}))}
const tell=()=>D.dispatchEvent(new CustomEvent(E)),at=a=>all().find(o=>o.a===+a);
function put(L){all();if(ro){say(T_NEW);return false}
 try{localStorage.setItem(K,JSON.stringify({v:1,items:L}))}catch(e){say(T_BLK);return false}tell();return true}
function add(a,n){a=+a;const L=all();if(!int(a,1))return false;if(L.some(o=>o.a===a))return true;
 if(L.length>199){say('200개까지 담을 수 있습니다. 안 보는 게임을 빼고 다시 눌러 주세요');return false}
 return put([{a,n:String(n||'').trim().slice(0,160),d:day()},...L])}
const del=a=>!!at(a)&&put(all().filter(o=>o.a!==+a));
function want(a,w){const L=all(),o=L.find(x=>x.a===+a);if(!o)return false;o.w=w>0?Math.min(Math.floor(w),99999999):undefined;return put(L)}
function say(t,b,f){if(!T){T=el('div','fv-t');T.setAttribute('role','status');D.body.append(T)}T.replaceChildren(el('span','',t));
 if(b){const x=el(f?'button':'a','',b);if(f)x.onclick=()=>{T.hidden=true;f()};else x.href='/fav.html';T.append(x)}
 T.hidden=false;clearTimeout(tm);tm=setTimeout(()=>T.hidden=true,6e3)}
const ring=i=>{try{beat('/c',{i,p:'steam',u:location.pathname.replace(/^(\/[a-z]\/).*|index\.html$/,'$1'),n:''})}catch(e){}};
function flip(a,n){const L=all(),i=L.findIndex(o=>o.a===a),o=L[i];
 if(!o){if(add(a,n)){ring('out_fav_add');say('즐겨찾기에 담았습니다'+(L.length?'':'. 목록은 이 브라우저에만 저장됩니다'),D.getElementById('fv-p')?'':'목록 보기')}}
 else if(L.splice(i,1),put(L))say('즐겨찾기에서 뺐습니다','되돌리기',()=>{const M=all();if(M.length<200&&!M.some(x=>x.a===a)){M.splice(i,0,o);put(M)}})}
D.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(b)flip(+b.dataset.fav,b.dataset.n);
 else if(e.target.closest('a[href="/fav.html"]')&&location.pathname!=='/fav.html')ring('out_fav_open')});
function star(a,q){const m=/\/g\/(\d+)\.html/.exec(a.getAttribute('href')),b=el('button','fv-s');if(!m)return;b.type='button';b.dataset.fav=m[1];b.dataset.n=(a.querySelector(q)||a).textContent.trim();return b}
function dress(){let c=0,b;$$('a.hcd,a.hft,a.card').forEach(a=>{if(a.parentNode.classList.contains('fw')||!(b=star(a,'.hnm,.nm')))return;const w=el('div','fw fv-'+a.classList[0]);a.replaceWith(w);w.append(a,b);c=1});
 $$('.gst>.gli>a.gla').forEach(a=>{if(!a.parentNode.querySelector('.fv-s')&&(b=star(a,'.glt b'))){a.after(b);c=1}});return c}
function row(o){const l=el('li','gli'),a=el('a','gla'),i=el('img'),t=el('span','glt'),p=el('span','glp');a.href='/g/'+o.a+'.html';i.alt='';i.width=231;i.height=87;
 t.append(el('b','',o.n||'게임 '+o.a),el('small','','\u00a0'));p.append(el('b','','\u00a0'));a.append(i,t,p);l.append(a);return l}
function draw(){const L=all(),S=new Set(L.map(o=>o.a)),H=D.getElementById('myfav'),n=L.length;$$('.fvl').forEach(a=>{a.classList.toggle('on',!!n);a.lastChild.textContent=n||''});
 $$('[data-fav]').forEach(b=>{const on=S.has(+b.dataset.fav);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
  if(b.classList.contains('favb'))b.textContent=on?'담았습니다':'즐겨찾기';else b.setAttribute('aria-label',(b.dataset.n||'이 게임')+' 즐겨찾기에'+(on?'서 빼기':' 담기'))});
 $$('.favt').forEach(t=>t.hidden=!S.has(+t.dataset.favt));
 if(H){H.hidden=!n;if(!n)H.replaceChildren();else{if(!H.firstChild){const h=el('h2','','내 즐겨찾기'),u=el('ul','glist'),g=el('a','more');h.append(el('small','','\u00a0'));g.href='/fav.html';u.append(...L.slice(0,4).map(row));H.append(h,u,g)}H.querySelector('.more').textContent=`즐겨찾기 ${n}개 모두 보기`}}
 if(!X&&n&&!D.getElementById('fv-p')&&(H||D.querySelector('.favt')||L.some(o=>o.p===undefined&&o.d===day()))){X=el('script');X.src='/fv.js?v=3adcd8a2';D.head.append(X)}}
window.ssjFav={all,has:a=>!!at(a),add,del,want,_:{T_BLK,T_NEW,ro:()=>ro,put,flip,say,el,int,day,row}};
D.addEventListener(E,draw);
addEventListener('storage',e=>{if(e.key===K||e.key===null)tell()});
addEventListener('pageshow',e=>{if(e.persisted)tell()});
dress();tell();
const mn=D.querySelector('main');if(mn)new MutationObserver(()=>{if(dress())draw()}).observe(mn,{childList:true,subtree:true});
})();
(()=>{const D=document,R=D.documentElement,one=q=>D.querySelector(q),all=(q,r=D)=>[...r.querySelectorAll(q)],no=()=>{},mq=q=>matchMedia(q).matches,on=(t,f,c)=>D.addEventListener(t,f,c);(window.requestIdleCallback||setTimeout)(()=>{const d=(one('.sale')||R).dataset,b=new Date(d.start),z=new Date(d.end)-b,p=(Date.now()-b)/z;p>=0&&p<1&&one('.sale a').insertAdjacentHTML('afterend',`<i class=mo-d style=--n:${Math.round(z/864e5)};--p:${p}></i>`)},{timeout:900});if(mq('(prefers-reduced-motion)')||!R.animate)return;let V,hit,N=[];const an=(x,k,d,p)=>{V=V||['--e','--d1','--d2','--d3'].map(n=>getComputedStyle(R).getPropertyValue(n));return x.animate(k,{duration:parseFloat(V[d])*1e3,easing:V[0],pseudoElement:p})},rc=x=>x.getBoundingClientRect(),raf=requestAnimationFrame,T=(y,x=0)=>`translate(${x}px,${y}px)`,seen=x=>{const r=rc(x);return r.height&&r.bottom>0&&r.top<innerHeight},fade=x=>an(x,{opacity:[.2,1]},2),move=(x,t,d,p)=>an(x,{transform:[t,'none']},d,p),tap=(q,f)=>on('click',e=>{const x=e.target.closest(q);x&&f(x)},1),flip=(a,b,d,p)=>{if(a&&b){const m=rc(a),n=rc(b);an(b,{transform:[T(m.top-n.top,m.left-n.left)+` scale(${m.width/n.width},${m.height/n.height})`,'none'],opacity:p?[.25,.25,1]:1},d,p)}};on('touchstart',no,{passive:1});       const gid=u=>(/\/g\/\d+\.html/.exec(u)||[])[0],put=(y,n)=>{y.style.viewTransitionName=n;N.push(y)},name=a=>{N.forEach(y=>y.style.viewTransitionName='');N=[];const x=a&&(a.closest('.hft')||a.querySelector('img')),h=one('.ghead>img');h&&(x||!seen(h))&&put(h,'none');x&&put(x,'g')};tap('a',a=>hit=a);const nv=()=>(window.navigation||0).activation||0,P='pagereveal',to=async(e,u,L)=>{const t=e.viewTransition;let i=gid(u);if(t){t.ready.catch(no);if(all('ins').some(seen)){t.skipTransition();i=0}name(i&&L.find(a=>a&&gid(a.href)===i&&seen(a)));return t.finished.catch(no)}},back=e=>to(e,(nv().from||0).url,all('a')).finally(()=>name());addEventListener('pageswap',e=>{addEventListener(P,back);to(e,((e.activation||0).entry||0).url,[hit])});nv().navigationType==='traverse'&&addEventListener(P,back);       const push=(q,f)=>tap(q,b=>{const g=f(b),F=[],X=[],y=rc(rc(g).height?g:b).bottom-1;let x=g,s;const add=s=>{const r=rc(s);r.height&&r.top>=y&&(s.matches('ins')?X.push(s):s.querySelector('ins')?[...s.children].forEach(add):F.push([s,r.top]))};for(;x!==D.body;x=x.parentNode)for(s=x;s=s.nextElementSibling;)add(s);F[0]&&!X.some(seen)&&raf(()=>{const d=rc(F[0][0]).top-F[0][1];if(!d||X.some(seen))return;F.forEach(([s,t])=>Math.min(t,t+d)<innerHeight&&move(s,T(Math.min(-d,200)),2));if(d>0)an(g,{clipPath:[`inset(-4px -4px ${d}px)`,'inset(-4px)']},2)})});push('summary',b=>b.parentNode);push('.mn',b=>b.closest('.hd'));push('.fx-m',b=>b.nextElementSibling);push('.fv-d',b=>b.closest('li'));push('.favb',b=>one('.favt')||b);const mark=(q,s,p,f)=>tap(q,b=>{const o=b.parentNode.querySelector(s);o!==b&&raf(()=>{flip(o,b,2,p);fade(f(b))})});mark('.hchips button','.on','::before',b=>b.closest('.hpk').querySelector('.hgr'));mark('.hx-tabs button','[aria-selected=true]','::after',b=>one('#'+b.getAttribute('aria-controls')));const G=one('#fx .glist');if(G){let S;const k=()=>S=1;tap('#fx [data-k],.fx-c',k);on('change',k,1);new MutationObserver(()=>{S&&fade(G);S=0}).observe(G,{childList:1})}tap('[data-fav]',b=>raf(()=>b.matches('.on')?an(b,{transform:['scale(.2)','scale(1.18)','none']},3,'::after'):move(b,'scale(.7)',2,'::before')));on('ssj:fav',()=>raf(()=>move(one('.fvl b'),T(8),2)));tap('.gx-sh img',m=>raf(()=>flip(m,one('.gx-v[open] img'),3)));if(mq('(hover:hover) and (pointer:fine)')&&!(navigator.connection||0).saveData){let cur,tm,bx;const off=()=>{clearTimeout(tm);cur=0;if(bx){const b=bx;bx=0;an(b,{opacity:0},2).onfinish=()=>b.remove()}},get=h=>fetch(h).then(r=>r.text()).then(t=>/adsbygoogle/.test(t)?[...new Set(t.match(/https:[^"]+\/ss_\w+\.600x338\.jpg[^"]*/g))].slice(0,3):[]),next=(w,u,k)=>{const m=new Image;m.src=u[k];m.decode().then(()=>{if(cur!==w)return;if(!bx){w.querySelector('img').insertAdjacentHTML('afterend',`<div class=pv><span>${'<i></i>'.repeat(u.length)}</span></div>`);bx=w.querySelector('.pv')}const l=bx.lastChild;l.before(m);fade(m);l.children[k].className='on';if(u[++k])tm=setTimeout(next,1400,w,u,k)}).catch(no)};on('mouseover',e=>{const w=e.target.closest('.fv-hcd,.fv-card')||0;if(w===cur)return;off();if(cur=w)tm=setTimeout(()=>get(w.firstChild.href).then(u=>cur===w&&u[1]&&next(w,u,0)).catch(no),180)})}on('scroll',()=>{let k=0,ms=(x,k,v)=>x.style.setProperty(k,v+'ms'),io=(f,o)=>new IntersectionObserver(L=>L.forEach(e=>e.isIntersecting&&f(e.target,e)),o),go=x=>{B.unobserve(x);x.classList.replace('mo-a','mo-p')&&ms(x,'--w',k++%3*40)},B=io((x,e)=>e.intersectionRatio>=.5||x.matches('section,div')?go(x):setTimeout(go,500,x),{threshold:[0,.5]}),A=io((x,e)=>{A.unobserve(x);if(e.boundingClientRect.top>=innerHeight){x.classList.add('mo-a');B.observe(x)}},{rootMargin:'0px 0px 240px'});all('.sb8,.hst,:is(.mid>section,.mid>.hx-2):not(:has(ins,.hst,+.gad))').forEach(x=>A.observe(x))},{once:1})})();

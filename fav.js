/* /fav.html 한 쪽에서만 쓴다. 저장은 s.js, 값은 fv.js 가 맡는다 */
(()=>{
const F=window.ssjFav,D=document,$=i=>D.getElementById(i),box=$('fv-p');if(!F||!box)return;
const {T_BLK,T_NEW,ro,put,flip,px,lines,rank,cost,when,won,say,field,fill,el,day,now}=F._,
 ul=$('fv-list'),sum=$('fv-sum'),act=$('fv-act'),out=$('fv-out'),imp=$('fv-imp'),sug=$('fv-sug'),R=new Map(),X=new Map(),RK=new Map();
let ready=false,first=true;
/* 저장이 막혔는지는 써 봐야 안다 */
const blocked=()=>{try{localStorage.setItem('ssj_t','1');localStorage.removeItem('ssj_t');return false}catch(e){return true}};

/* ── 목록 ── */
function make(o){const li=el('li','fv-r'),pic=el('a','fv-a'),img=el('img'),x=el('div','fv-x'),nm=el('a','fv-n'),pr=el('p','hpr'),ln=el('div','fv-l'),g=el('div','fv-g'),rm=el('button','fv-d','빼기'),
  n=o.n||'게임 '+o.a,url='/g/'+o.a+'.html',w=field(o.a,n);
 pic.href=nm.href=url;pic.tabIndex=-1;pic.setAttribute('aria-hidden','true');img.alt='';img.width=231;img.height=87;pic.append(img);nm.textContent=n;x.append(nm,pr,ln);
 rm.type='button';rm.setAttribute('aria-label',n+' 빼기');rm.onclick=()=>flip(o.a,n);g.append(w,rm);li.append(pic,x,g);return{li,pic,img,nm,pr,ln,w,rm,in:w.querySelector('input')}}
function show(r,o){const x=X.get(o.a),n=o.n||x&&x.n||'게임 '+o.a;r.nm.textContent=n;fill(r.in,o);
 if(x===undefined){r.ln.replaceChildren(el('p','','값을 불러오고 있습니다'));return}
 r.pr.replaceChildren(x&&x.k>1?cost(x):el('b','',cost(x)));if(x&&x.off)r.pr.append(el('i','',`-${x.off}%`),el('s','',won(x.base)));r.pr.className='hpr c-'+(x&&x.c||'n');r.pr.hidden=!x||x.k===9;
 if(x&&x.img&&!r.img.src)r.img.src=x.img;r.w.hidden=!!x&&x.k>0;
 if(x&&x.k===9){r.nm.href='https://store.steampowered.com/app/'+o.a+'/';r.pic.removeAttribute('href')}
 r.ln.replaceChildren(...lines(o,x).map(([c,t])=>el('p',c,t)))}
function draw(){if(!ready)return;const L=F.all(),n=L.length,ids=new Set(L.map(o=>o.a));
 const top=first?0:sug.getBoundingClientRect().top;
 for(const[a,r]of R)if(!ids.has(a)){r.li.remove();R.delete(a)}
 for(const o of L){let r=R.get(o.a);if(!r)R.set(o.a,r=make(o));show(r,o);if(!RK.has(o.a)&&X.has(o.a))RK.set(o.a,rank(o,X.get(o.a)))}
 /* 순서는 한 번 정하면 그대로 둔다. 목표 가격을 적는 순간 줄이 튀면 놓친다 */
 const S=L.map((o,i)=>[RK.has(o.a)?RK.get(o.a):3,i,R.get(o.a).li]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]).map(s=>s[2]);
 S.forEach((li,i)=>{if(ul.children[i]!==li)ul.insertBefore(li,ul.children[i]||null)});
 const V=L.map(o=>X.get(o.a)),k=V.filter(x=>x&&x.off).length,h=L.filter(o=>!rank(o,X.get(o.a))).length,bad=V.some(x=>!x),late=ro();
 sum.textContent=!n?(late?T_NEW:blocked()?T_BLK:'아직 담은 게임이 없습니다. 게임 값 옆의 별이나 게임 페이지의 즐겨찾기 단추를 누르면 여기에 모입니다. 가입은 필요 없습니다.'):
  `${n}개를 담았습니다.`+(bad?'':k&&h?` ${k}개가 할인 중이고, ${h}개는 목표 가격 이하입니다.`:k?` ${k}개가 할인 중입니다.`:h?` ${h}개는 목표 가격 이하입니다.`:' 지금 할인 중인 게임은 없습니다.')+(late?' '+T_NEW+'.':'');
 ul.hidden=act.hidden=!n;$('fv-at').hidden=!n;$('fv-ics').hidden=!V.some(x=>x&&x.off&&x.end);if(!n)out.hidden=true;
 if(first){sug.hidden=n>0||late||!sug.dataset.n;box.classList.add('rdy');first=false;if(location.hash==='#save')$('save').scrollIntoView()}
 else if(!sug.hidden)scrollBy(0,sug.getBoundingClientRect().top-top);      /* 추천 카드의 별을 눌러도 카드가 손가락 밑에 그대로 있게 */
}
async function load(){const L=F.all().filter(o=>!X.has(o.a)),me=Promise.all(L.map(o=>px(o.a).then(x=>X.set(o.a,x))));
 if(!ready){await Promise.race([me,new Promise(r=>setTimeout(r,700))]);ready=true;draw()}await me;draw()}
D.addEventListener('ssj:fav',()=>{draw();load()});
let hr=Math.floor(now());setInterval(()=>{const h=Math.floor(now());if(h!==hr){hr=h;X.clear();load()}},3e4);
/* 빼기를 누르면 단추가 사라진다. 다음 줄의 빼기로 옮겨 준다 */
ul.addEventListener('click',e=>{const b=e.target.closest('.fv-d');if(!b)return;const li=b.closest('li'),t=li.nextElementSibling||li.previousElementSibling;setTimeout(()=>{if(!li.isConnected)(t&&t.isConnected?t.querySelector('.fv-d'):box.querySelector('h1')).focus({preventScroll:true})})},true);

/* ── 목록 링크. 번호와 목표 가격만 # 뒤에 적는다. # 뒤는 서버로 가지 않는다 ── */
const link=()=>location.origin+'/fav.html#g='+F.all().map(o=>o.a+(o.w?'-'+o.w:'')).join('.');
$('fv-cp').addEventListener('click',async()=>{const u=link();let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(e){}
 const p=el('p','',ok?'링크를 복사했습니다. 다른 기기에서 열면 이 목록을 더할 수 있습니다. 링크에는 게임 번호와 목표 가격만 들어 있습니다.':'아래 주소를 복사해 두세요.'),i=el('input');
 out.replaceChildren(p);if(!ok){i.readOnly=true;i.value=u;i.setAttribute('aria-label','목록 링크');out.append(i)}out.hidden=false;if(!ok){i.focus();i.select()}});
function parse(s){const m=/(?:#|&|^)g=([\d.-]+)/.exec(s)||/^\s*(\d[\d.-]*)\s*$/.exec(s),O=new Map();if(m)for(const t of m[1].split('.')){const q=/^(\d{1,10})(?:-(\d{1,8}))?$/.exec(t),a=q?+q[1]:0;if(a>0&&a<2**31&&!O.has(a))O.set(a,+q[2]||0)}return[...O]}
async function ask(s){const G=parse(s),V=await Promise.all(G.slice(0,1000).map(([a])=>px(a))),
  L=G.map(([a,w],i)=>({a,w,x:V[i]})).filter(g=>g.x!==undefined&&!(g.x&&g.x.k===9)),H=new Map(F.all().map(o=>[o.a,o])),N=L.filter(g=>!H.has(g.a)||g.w&&!H.get(g.a).w),
  p=imp.querySelector('p'),[yes,no]=imp.querySelectorAll('button');
 imp.hidden=false;yes.hidden=!N.length;
 p.textContent=!L.length?'링크에서 게임을 찾지 못했습니다. 주소가 잘리지 않았는지 확인해 주세요':!N.length?`이 링크의 게임 ${L.length}개는 모두 이미 담겨 있습니다`:`이 링크에는 게임 ${L.length}개가 들어 있습니다. 이 브라우저의 목록에 더할까요?`;
 const bye=()=>{imp.hidden=true;if(/^#g=/.test(location.hash))history.replaceState(null,'',location.pathname)};
 no.onclick=bye;yes.onclick=()=>{const A=F.all(),M=new Map(A.map(o=>[o.a,o]));let c=0;for(const g of L)if(M.has(g.a)&&g.w&&!M.get(g.a).w){M.get(g.a).w=g.w;c++}
  const Z=L.filter(g=>!M.has(g.a)),Y=Z.slice(0,Math.max(0,200-A.length)).map(g=>({a:g.a,n:(g.x&&g.x.n||'').slice(0,160),d:day(),...(g.w?{w:g.w}:{})}));
  sug.hidden=true;if(!put(Y.concat(A))){sug.hidden=false;return}bye();scrollTo(0,0);
  say((Y.length?`${Y.length}개를 더했습니다`:c?`목표 가격 ${c}개를 옮겼습니다`:'더한 게임이 없습니다')+(Z.length>Y.length?`. 200개까지 담을 수 있어 ${Z.length-Y.length}개는 넣지 못했습니다`:''))};
 imp.scrollIntoView({block:'nearest'})}
const hash=()=>{if(/^#g=/.test(location.hash))ask(location.hash);else if(location.hash==='#save')$('save').open=true};addEventListener('hashchange',hash);
$('fv-paste').addEventListener('submit',e=>{e.preventDefault();const i=e.target.querySelector('input');if(i.value.trim())ask(i.value);else i.focus()});

/* ── 달력 파일. 끝나는 시각이 같은 게임은 한 일정으로 묶고, 끝나기 전 마지막 밤 9시에 알린다 ── */
const Z=t=>new Date(t).toISOString().replace(/[-:]|\.\d+/g,''),esc=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\r?\n/g,'\\n'),
 fold=s=>{const o=[];let l='',b=0;for(const c of s){const n=new TextEncoder().encode(c).length;if(b+n>73){o.push(l);l=' ';b=1}l+=c;b+=n}return o.concat(l).join('\r\n')},
 eve=h=>{const d=864e5,t=(h-3)*36e5+324e5-756e5;return Math.floor(t/d)*d+756e5-324e5};
$('fv-ics').addEventListener('click',()=>{const E=new Map();for(const o of F.all()){const x=X.get(o.a);if(x&&x.off&&x.end&&x.end>now()){if(!E.has(x.end))E.set(x.end,[]);E.get(x.end).push([o.n||x.n,x])}}
 const A=[...E].sort((p,q)=>p[0]-q[0]),T=[],C=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//steam.overtake.ai.kr//KO','CALSCALE:GREGORIAN'];
 for(const[h,G]of A){const s=eve(h),t=G[0][0]+(G.length>1?` 등 게임 ${G.length}개`:'')+' 할인 마지막 날';T.push(`${when(h)}: ${G.map(g=>g[0]).join(', ')}`);if(s<Date.now())continue;
  C.push('BEGIN:VEVENT',`UID:fav-${h}@steam.overtake.ai.kr`,'DTSTAMP:'+Z(Date.now()),'DTSTART:'+Z(s),'DTEND:'+Z(s+18e5),'SUMMARY:'+esc(t),
   'DESCRIPTION:'+esc(`${when(h)}에 할인이 끝납니다.\n`+G.map(([n,x])=>`${n} ${won(x.now)}`).join('\n')),'URL:'+location.origin+'/fav.html','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc(t),'TRIGGER:PT0S','END:VALARM','END:VEVENT')}
 C.push('END:VCALENDAR');const n=C.filter(c=>c==='BEGIN:VEVENT').length;
 if(n){const a=el('a');a.href=URL.createObjectURL(new Blob([C.map(fold).join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));a.download='steam-sale-end.ics';D.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
 out.replaceChildren(el('p','',n?'달력 파일을 만들었습니다. 파일을 열면 할인이 끝나기 전 밤 9시에 알리는 일정이 들어갑니다. 파일이 받아지지 않으면 아래 날짜를 직접 적어 두세요.':'오늘 밤 안에 끝나는 할인이라 달력에 넣을 시간이 지났습니다. 끝나는 때는 아래와 같습니다.'),...T.map(t=>el('p','',t)));out.hidden=false});
load();hash();
})();

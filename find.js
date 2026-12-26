/* 조건으로 찾기 — 조건은 주소의 # 뒤에 적힌다(/find.html#deck,u10,t-coop). 자료는 조건을 처음 누를 때 받는다 */
(()=>{const R=document.getElementById('fx');if(!R)return;
const $=q=>R.querySelector(q),B=[...R.querySelectorAll('.fx-l button')],UL=$('.glist'),SEL=$('select'),ALL=$('.fx-a input'),MORE=$('.fx-x'),N=$('.fx-n'),ON=$('.fx-o'),CLR=$('.fx-c'),J=$('.fx-j'),STEP=30;
const TOP={u5:5000,u10:10000,u30:30000,free:0},num=n=>n.toLocaleString('ko-KR'),IMG='https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/';
const has=k=>B.some(b=>b.dataset.k===k),name=k=>B.find(b=>b.dataset.k===k).firstChild.textContent,E=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const F={coop:'온라인 협동',split:'화면 분할',pvp:'온라인 대전',pad:'컨트롤러',deck:'스팀 덱',voice:'한국어 음성'};        /* build.py 의 FIND_SAY 와 같다 */
let D=null,P=null,PIC=null,S=read(),shown=STEP;
/* 고른 것 — p 값(하나만), c 나머지 조건, all 할인하지 않는 게임도, s 정렬. 모르는 열쇠는 버린다 */
function read(){const o={p:'',c:[],all:false,s:''};let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
 for(let k of h.split(',')){if(k==='t-split')k='split';if(k==='all')o.all=true;else if([...SEL.options].some(x=>x.value&&x.value===k))o.s=k;
  else if(!has(k))continue;else if(k in TOP)o.p=o.p||k;else if(!o.c.includes(k))o.c.push(k)}return o}
function write(){const h=[S.p,...S.c,S.all?'all':'',S.s].filter(Boolean).join(',');history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}
function load(){return P=P||fetch('/find.json?v='+R.dataset.v).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{D=j;gone()}).catch(()=>{P=null;throw 0})}
function gone(){const h=Date.now()/36e5;D.g.forEach(r=>{if(r[9]&&h>=r[9]){r[2]=r[4];r[3]=r[9]=r[10]=0}})}      /* 끝난 할인은 정가로 */
let nx=+R.dataset.z||1e9;
setInterval(()=>{if(Date.now()/36e5<nx)return;nx=1e9;D&&gone();go().then(()=>{D&&D.g.forEach(r=>{if(r[9]&&r[9]<nx)nx=r[9]})})},3e4);
const bit=k=>k.slice(0,2)==='t-'?[8,1<<D.t.indexOf(k.slice(2))]:[7,1<<D.k.indexOf(k)];
/* build.py 의 find_counts() 와 같은 셈이다. 무료 게임은 할인과 상관없이 보여 준다 */
function hit(p,c,all){const m=c.map(bit);return D.g.filter(r=>(p==='free'?!r[2]:(all||r[3])&&(!p||r[2]>0&&r[2]<=TOP[p]))&&m.every(([i,b])=>r[i]&b))}
const BY={'':()=>0,'s-off':(a,b)=>b[3]-a[3],'s-low':(a,b)=>a[2]-b[2],'s-pct':(a,b)=>b[5]-a[5],'s-end':(a,b)=>(a[9]||9e9)-(b[9]||9e9)};
function till(h){const d=new Date((h+9)*36e5),t=d.getUTCHours();if(!t){const y=new Date((h+9)*36e5-1);return y.getUTCMonth()+1+'월 '+y.getUTCDate()+'일 밤 12시'}
 return d.getUTCMonth()+1+'월 '+d.getUTCDate()+'일 '+(t<6?'새벽':t<12?'오전':t<18?'오후':'밤')+' '+(t<=12?t:t-12)+'시'}
function row(r){const v=r[6]>=1e4?num(Math.floor(r[6]/1e4))+'만 개':num(r[6])+'개',w=n=>num(n)+'원',f=D.k.map((k,i)=>r[7]>>i&1&&F[k]).filter(Boolean).map(x=>x.replace(' ','&nbsp;')).join(', ');
 return '<li class="gli"><a class="gla" href="/g/'+r[0]+'.html"><img data-i="'+r[0]+'" alt="" width="231" height="87"><span class="glt"><b>'+E(r[1])+'</b><small>'+(S.s==='s-end'&&r[9]?till(r[9])+'까지, 긍정 '+r[5]+'%':'긍정 '+r[5]+'%, 리뷰 '+v)+'<span class="fx-f">'+f+'</span>'+'</small></span><span class="glp c-'+'nyl'[r[10]||0]+'"'+(!r[2]?'><b>무료</b></span>':!r[3]?'><b>'+w(r[2])+'</b></span>'
 :(r[9]?' data-e="'+r[9]+'"':'')+' data-b="'+w(r[4])+'"><b>'+w(r[2])+'</b><i>-'+r[3]+'%</i></span>')+'</a></li>'}
function pics(){UL.querySelectorAll('img[data-i]').forEach(i=>{i.loading='lazy';i.src=IMG+i.dataset.i+'/'+(PIC[i.dataset.i]||'capsule_231x87.jpg');i.removeAttribute('data-i')})}
function draw(){const L=hit(S.p,S.c,S.all).sort(BY[S.s]),any=S.p||S.c.length;
 N.textContent=(any?'조건에 맞는 게임 ':S.all?'할인하지 않는 게임까지 ':'지금 할인 중인 게임 ')+num(L.length)+'개';
 B.forEach(b=>{const k=b.dataset.k,on=k===S.p||S.c.includes(k),n=on?L.length:hit(k in TOP?k:S.p,k in TOP?S.c:[...S.c,k],S.all).length;
  b.setAttribute('aria-pressed',on);b.lastChild.textContent=num(n);b.disabled=!n&&!on});
 SEL.value=S.s;ALL.checked=S.all;CLR.hidden=!any;J.hidden=!any||!L.length;J.textContent='게임 '+num(L.length)+'개 보기';ON.hidden=!any;ON.textContent='';
 [S.p,...S.c].filter(Boolean).forEach(k=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=name(k);b.setAttribute('aria-label',name(k)+' 조건 빼기');ON.append(b)});
 if(ON.children.length>1){const b=CLR.cloneNode(true);b.hidden=false;b.textContent='모두 지우기';ON.append(b)}
 UL.innerHTML=L.slice(0,shown).map(row).join('');$('.fx-e').hidden=L.length>0;$('.fx-e').textContent=any?'조건에 맞는 게임이 없습니다. 조건을 하나 빼 보세요':'지금 할인 중인 게임이 없습니다. 정가인 게임도 보기를 켜 보세요';MORE.hidden=L.length<=shown;
 if(PIC)pics();else fetch('/fimg.json?v='+R.dataset.v).then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>{PIC=j;pics()})}
function go(){const t=N.textContent;if(!D)N.textContent='찾는 중입니다';
 return load().then(draw).catch(()=>{N.textContent=D?t:'목록을 받지 못했습니다. 잠시 뒤에 다시 눌러 주세요'})}
function flip(k){if(k in TOP)S.p=S.p===k?'':k;else S.c=S.c.includes(k)?S.c.filter(x=>x!==k):[...S.c,k];shown=STEP;write();go()}
R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.k)flip(b.dataset.k);
 else if(b.classList.contains('fx-c')){S={...S,p:'',c:[]};shown=STEP;write();go();N.scrollIntoView({block:'nearest'})}
 else if(b===J)N.scrollIntoView();
 else if(b===MORE){shown+=STEP;go()}
 else if(b.classList.contains('fx-m')){const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.firstChild.data=o?'다른 조건 접기':'다른 조건 보기'}});
SEL.addEventListener('change',()=>{S.s=SEL.value;shown=STEP;write();go()});
ALL.addEventListener('change',()=>{S.all=ALL.checked;shown=STEP;write();go()});
window.addEventListener('hashchange',()=>{S=read();shown=STEP;go()});
/* 게임을 보고 뒤로 오면 보던 자리로 */
UL.addEventListener('click',e=>{if(e.target.closest('a'))history.replaceState({n:shown,y:scrollY},'')});
const Z=history.state;if(Z&&Z.n)shown=Z.n;
if(location.hash.length>1||shown>STEP||+R.dataset.z&&Date.now()/36e5>=+R.dataset.z)go().then(()=>{if(Z&&Z.y)scrollTo(0,Z.y)})})();

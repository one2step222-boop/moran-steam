/* 담은 게임이 있을 때만 s.js 가 부른다. 값을 받아 홈 「내 즐겨찾기」와 게임 페이지 목표 가격을 채운다 */
(()=>{
const F=window.ssjFav,D=document;if(!F)return;const {put,say,el,day,row,ro}=F._,now=()=>Date.now()/36e5,num=n=>n.toLocaleString('ko-KR'),won=n=>num(n)+'원',at=a=>F.all().find(o=>o.a===+a);
let SH={},seq=0,hr=Math.floor(now());
/* 값은 /f/ 아래 256조각 가운데 필요한 조각만 받는다. 할인이 끝나는 시각이 지났으면 정가로 본다 */
const grab=a=>{const k=(Math.floor(a/10)%256).toString(16).padStart(2,'0');return SH[k]||(SH[k]=fetch('/f/'+k+'.json').then(r=>r.ok?r.json():Promise.reject()).catch(()=>{delete SH[k];return null}))},
 px=a=>grab(a).then(j=>{if(!j)return null;const r=j[a];if(!r)return{a,k:9};const[n,p,off,base,end,k,img,c]=r,over=!!end&&now()>=end;
  return{a,n,k,base,end,over,now:over?base:p,off:over?0:off,c:over?'n':'nyl'[c||0],img:'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/'+a+'/'+(img||'capsule_231x87.jpg')}});
/* 담은 날 값. 가격표가 담은 날과 같은 날에 왔을 때만 적는다. 하루라도 지나면 그날 값이 아니다 */
function stamp(){const W=o=>!o.n||o.p===undefined&&o.d===day(),A=F.all().filter(W);if(!A.length||ro())return;
 Promise.all(A.map(o=>px(o.a))).then(X=>{const L=F.all();let c=0;X.forEach(x=>{const o=x&&L.find(y=>y.a===x.a);if(!o)return;
  if(!o.n&&x.n){o.n=x.n.slice(0,160);c=1}if(o.p===undefined&&o.d===day()&&x.k<2){o.p=x.now;c=1}});if(c)put(L)})}
function when(h){const t=new Date(Math.round(h*3600)*1e3+324e5),H=t.getUTCHours(),m=t.getUTCMinutes(),z=!H&&!m;if(z)t.setTime(+t-6e4);
 return`${t.getUTCMonth()+1}월 ${t.getUTCDate()}일 `+(z?'밤 12시':`${H<6?'새벽':H<12?'오전':H<18?'오후':'밤'} ${H>12?H-12:H}시${m?` ${m}분`:''}`)}
const hit=(o,x)=>!!x&&x.k<2&&!!o.w&&x.now<=o.w,rank=(o,x)=>hit(o,x)?0:!x||!x.off?3:x.end&&x.end-now()<=72?1:2,
 cost=x=>!x||x.k===9?'':['','무료','지금은 팔지 않습니다','묶음으로만 팝니다'][x.k]||won(x.now);
/* 한 게임에 적는 말. 위에 있는 것이 먼저다 */
function lines(o,x){const L=[];if(!x)return[['','지금은 값을 불러오지 못했습니다']];if(x.k>1)return x.k>3?[['','이 게임의 값은 더 확인하지 않습니다']]:L;
 if(hit(o,x))L.push(['fv-hit',`목표 가격 ${won(o.w)} 이하입니다`]);
 const d=o.p===undefined?0:o.p-x.now;
 if(d)L.push([d>0?'fv-dn':'',`담은 뒤 ${won(Math.abs(d))} ${d>0?'내렸습니다':'올랐습니다'}`]);else if(o.p&&o.d!==day())L.push(['','담은 날과 같은 값입니다']);
 if(x.over)L.push(['','할인이 끝났습니다']);else if(x.off&&x.end)L.push(['',when(x.end)+'까지 할인합니다']);return L}
/* 목표 가격 칸. 게임 페이지와 /fav.html 이 같이 쓴다 */
function field(a,n){const l=el('label','fv-w'),s=el('span'),i=el('input');i.inputMode='numeric';i.autocomplete='off';i.maxLength=12;i.dataset.w=a;i.setAttribute('aria-label',(n?n+' ':'')+'목표 가격, 원');s.append(i,'원 이하');l.append(el('span','','목표 가격'),s);return l}
const fill=(i,o)=>{if(D.activeElement!==i)i.value=o.w?num(o.w):''};
D.addEventListener('change',e=>{const i=e.target.closest('[data-w]'),a=i&&+i.dataset.w,o=i&&at(a);if(!o)return;const t=i.value.normalize('NFKC').replace(/[\s,원₩]/g,'');
 if(!/^\d{0,8}$/.test(t))say('목표 가격은 숫자로만 적어 주세요');
 else if(+t!==(o.w||0)&&F.want(a,+t))say(+t?'목표 가격을 저장했습니다':'목표 가격을 지웠습니다');
 const p=at(a);i.value=p&&p.w?num(p.w):''});
D.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.matches('[data-w]'))e.target.blur()});
function goal(L){D.querySelectorAll('.favt').forEach(t=>{const a=+t.dataset.favt,o=L.find(x=>x.a===a);if(!o)return;if(!t.firstChild)t.append(field(a,o.n),el('p','','\u00a0'));fill(t.querySelector('input'),o);
 px(a).then(x=>{const q=at(a);if(!q)return;t.hidden=!!x&&x.k>0;t.querySelector('p').textContent=hit(q,x)?`목표 가격 ${won(q.w)} 이하입니다`:q.w&&x?`지금은 ${won(x.now)}입니다. 다시 오시면 바뀐 값을 보여 드립니다`:'값을 적어 두시면 다시 오셨을 때 그 값이 되었는지 보여 드립니다'})})}
function home(L){const s=D.getElementById('myfav'),n=L.length,me=++seq;if(!s||!n)return;
 const P=L.filter(o=>o.w).concat(L.filter(o=>!o.w)).slice(0,60);
 Promise.all(P.map(o=>px(o.a))).then(X=>{if(me!==seq)return;const R=P.map((o,i)=>[o,X[i],rank(o,X[i]),L.indexOf(o)]).sort((p,q)=>p[2]-q[2]||p[3]-q[3]),h=R.filter(r=>!r[2]).length,k=X.filter(x=>x&&x.off).length;
  s.querySelector('ul').replaceChildren(...R.slice(0,4).map(([o,x])=>{const l=row(o),q=c=>l.querySelector(c),[c,t]=lines(o,x)[0]||['','\u00a0'],p=q('.glp');q('small').textContent=t;q('small').className=c;
   if(x){if(x.img)q('img').src=x.img;if(x.k>1&&x.k<9)p.textContent=cost(x);else if(x.k<2){p.firstChild.textContent=cost(x);p.classList.add('c-'+x.c)}if(x.off)p.append(el('i','',`-${x.off}%`))}return l}));
  s.querySelector('small').textContent=X.some(x=>!x)?'지금은 값을 불러오지 못했습니다':h?`목표 가격 이하가 된 게임이 ${h}개 있습니다`:n>60?'담은 뒤 바뀐 값을 보여 드립니다':k?`${n}개 가운데 ${k}개가 할인 중입니다`:'지금 할인 중인 게임은 없습니다'})}
Object.assign(F._,{px,lines,rank,cost,when,won,field,fill,now});
const go=()=>{const L=F.all();stamp();goal(L);home(L)};D.addEventListener('ssj:fav',go);go();
setInterval(()=>{const h=Math.floor(now());if(h!==hr){hr=h;SH={};D.dispatchEvent(new CustomEvent('ssj:fav'))}},3e4);
})();

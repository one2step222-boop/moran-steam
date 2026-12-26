/* 게임 비교. /vs.html 한 쪽에서만 쓴다. 고른 게임은 주소의 # 뒤에 적히고(/vs.html#1623730-892970), 표는 그 게임 페이지를 읽어 채운다.
   게임 페이지의 모양이 바뀌어 못 읽은 칸은 빈칸으로 둔다. 게임 찾기는 s.js 의 검색(load, IDX, score, norm, cho, jamo)을 같이 쓴다 */
(()=>{
const D=document,$=i=>D.getElementById(i),V=$('vv');if(!V)return;
const MAX=4,C=new Map(),H1=V.querySelector('h1'),LEAD=$('vlead'),LEAD0=LEAD.textContent,TITLE0=D.title,TAB=$('vtab'),I=$('vi'),BOX=$('vr'),UL=$('vl'),VN=$('vn'),CP=$('vcp'),DIF=$('vdif'),
 tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'',
 less=(e,q,raw)=>{if(!e)return'';const c=e.cloneNode(true);c.querySelectorAll(q).forEach(x=>x.remove());return raw?c.textContent.trim():tx(c)},
 E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
 num=s=>{const m=/\d[\d,]*/.exec(s||'');return m?+m[0].replace(/,/g,''):NaN},
 still=()=>!H1.animate||matchMedia('(prefers-reduced-motion:reduce)').matches;
let G=[],seq=0,shown=null;

/* ── 게임 페이지 한 장을 읽는다. 없는 칸은 빈 글이다 ── */
function read(a,t){const d=new DOMParser().parseFromString(t,'text/html'),q=s=>d.querySelector(s),n=tx(q('.ghead h1')||q('h1'));if(!n||!q('.ghead'))return 0;
 const K={},info=k=>less(K[k],'small'),vd=q('.vd')||d.body,ap=q('.vd .apr')||q('.apr'),x={a,n,b0:'',te:0};
 d.querySelectorAll('.ginfo dt').forEach(k=>{const v=k.nextElementSibling;if(v&&v.tagName==='DD')K[tx(k)]=K[tx(k)]||v});
 K['게임사']=K['게임사']||K['만든 곳'];if(!K['게임사'])delete K['게임사'];
 x.info=info;x.has=k=>!!K[k];x.img=(q('.ghead img')||{getAttribute(){}}).getAttribute('src')||'';
 /* 값 */
 x.p=tx(ap&&ap.querySelector('b'));x.off=tx(ap&&ap.querySelector('i'));x.base=tx(ap&&ap.querySelector('s'));
 if(ap&&ap.dataset.end){x.te=Date.parse(ap.dataset.end)||0;x.b0=ap.dataset.base||''}
 const em=tx(ap&&ap.querySelector('em')),ends=[...d.querySelectorAll('.vd .dend')].map(tx);
 x.pack=/^(할인 없음|정가)?$/.test(em)?'':em;x.till=(ends.map(s=>/^(.+?까지)(?: |$)/.exec(s)).find(Boolean)||[])[1]||'';
 x.opt=((ends.map(s=>/^(.+) 값입니다$/.exec(s)).find(m=>m&&!/할인 중인$/.test(m[1]))||[])[1])||'';
 x.cheap=(/묶음이 ([\d,]+원)/.exec(tx(q('.vd .cbn')))||[])[1]||'';
 x.gone=vd.classList.contains('v-gone')?tx(q('.vd .vhead')):'';
 const to=x.gone&&q('.vd a[href^="/g/"]');x.to=to?[to.getAttribute('href'),tx(to)]:null;
 /* 평가. 리뷰 수는 비슷한 게임 줄에 천 단위까지 있다(1만 4천 개). 머리글은 만 단위에서 끊는다(1만 개) */
 const m=tx(q('#like .gx-me small'))+' '+tx(q('.ghead .meta')),c=/리뷰 ([\d,]+)(만)?(?: (\d)천)? ?개/.exec(m),lv=/^(.+?시) ([\d,]+명)/.exec(tx(q('.ghead .live')));
 x.pct=num((/긍정 (\d+)%/.exec(m)||[])[1]);x.rc=c?c[0]:'';x.rn=c?num(c[1])*(c[2]?1e4:1)+(c[3]|0)*1e3:0;x.live=lv?[lv[2],lv[1]]:null;
 x.flow=tx(q('.vsub>span:last-child')).split('. ')[0].replace(/\.$/,'');if(!/^최근/.test(x.flow))x.flow='';
 x.tags=[...(K['태그']?K['태그'].querySelectorAll('.gx-tg>*'):[])].slice(0,4).map(tx).join(', ');
 x.like=[...d.querySelectorAll('#like a[href^="/g/"]')].map(y=>[num(y.getAttribute('href')),tx(y.querySelector('.glt b')||y)]).filter(y=>y[0]&&y[1]);
 /* 사양. 게임 페이지에 적힌 글을 그대로 옮긴다. 여기서 다시 고치거나 옮겨 적지 않는다. 「내 PC로 되나」 표가 있으면 표에서, 없으면 게임 정보의 최소 사양 줄에서 읽는다 */
 const S=k=>{const o={};if(K[k])K[k].querySelectorAll('.gx-r').forEach(r=>{const i=tx(r.querySelector('i'));if(i)o[i]=less(r,'i')});return o};
 x.min=S('최소 사양');x.rec=info('권장 사양')==='최소 사양과 같습니다'?x.min:S('권장 사양');
 d.querySelectorAll('#pc table tr').forEach(r=>{const k=tx(r.querySelector('th')),v=[...r.querySelectorAll('td')].map(y=>less(y,'.pd-r,.pd-n',1));if(!k||!v.length)return;x.min[k]=v[0];x.rec[k]=v[1]||''});
 if(/같/.test(tx(q('#pc thead'))))x.rec=x.min;
 const pc=q('#pc[data-r][data-g],#pc [data-r][data-g]');x.pc=pc?{r:pc.dataset.r.split(',').map(Number),g:pc.dataset.g}:null;x.pcs=!!q('#pc');
 return x}
/* 게임이면 그 내용, 페이지가 없으면 0, 받지 못했으면 null */
const get=a=>{if(!C.has(a))C.set(a,fetch('/g/'+a+'.html').then(r=>r.ok?r.text().then(t=>read(a,t)):r.status===404||r.status===410?0:Promise.reject()).catch(()=>{C.delete(a);return null}));return C.get(a)};

/* ── 주소. 맨 앞에 이어 적힌 번호만 읽는다. 뒤에 붙은 꼬리는 버린다 ── */
const all=()=>[...new Set(((/^#(\d+(?:[-.,_]\d+)*)/.exec(location.hash.replace(/%2C/gi,','))||[])[1]||'').split(/\D/).map(Number).filter(a=>a>0&&a<2**31))],ids=()=>all().slice(0,MAX),
 url=L=>L.length?'#'+L.join('-'):location.pathname+location.search;
/* 처음 화면에서 표로 갈 때만 뒤로 갈 자리를 남긴다. 넣고 빼는 것은 남기지 않아, 뒤로를 한 번 누르면 보던 곳으로 간다 */
const go=(L,fx)=>{history[ids().length||!L.length?'replaceState':'pushState'](null,'',url(L));return sync(fx)};

/* ── 표 ── */
const NA='<span class="na">정보 없음</span>',W=(on,t)=>on?`<small class="w">${t}</small>`:'';
function cost(x){if(x.gone)return{h:E(x.gone)+(x.to?`<small><a href="${E(x.to[0])}">${E(x.to[1])}</a></small>`:'')};if(!x.p)return{h:''};
 const over=!!x.te&&Date.now()>=x.te&&!!x.b0,p=over?x.b0:x.p,n=/무료/.test(p)?0:num(p);
 return{over,p,n:x.pack||isNaN(n)?undefined:n,off:over?'':x.off,s:(over||!x.base?'':`<small>정가 ${E(x.base)}</small>`)+(x.pack?`<small>${E(x.pack)}. 묶음으로만 팝니다</small>`:'')+(x.opt?`<small>${E(x.opt)} 가격</small>`:'')+(x.cheap&&!over?`<small>이 게임이 든 묶음은 ${E(x.cheap)}</small>`:'')}}
/* 고른 내 PC(게임 페이지의 「내 PC로 되나」에서 고른 것)와 비교한다. 말은 게임 페이지(pd.js)와 같게 쓴다. 분명하지 않으면 직접 확인이라고 적는다 */
function myPC(){try{const p=JSON.parse(localStorage.getItem('ssj_pc'));return p&&p.r>0&&p.g!=null&&p.g!==''?{r:+p.r,g:+p.g}:null}catch(e){return null}}
function fits(x,p,i){if(!p||!x.pc)return'';const need=x.pc.r[i]||0,c=p.g>=0&&x.pc.g[p.g*2+i]||'q',r=!need?'q':p.r>=need?'o':'x';if(!need&&c==='q')return'';
 const no=[r==='x'&&'메모리',c==='x'&&'그래픽'].filter(Boolean);
 return no.length?`<b class="no">${no.length>1?'메모리와 그래픽이':no[0]+(no[0]==='메모리'?'가':'이')} 부족합니다</b>`:r==='o'&&c==='o'?'<b class="w">충분합니다</b>':`직접 비교해 보세요<small>${r==='o'?'메모리는 충분합니다':c==='o'?'그래픽은 충분합니다':'사양에 적힌 글로는 알 수 없습니다'}</small>`}
const unit=s=>E(s||'').replace(/(\d) ([GMT]B)\b/gi,'$1&nbsp;$2');
/* 폰에서 값 앞에 적는 이름. 아주 길면 부제를 뺀다. 이름 전체는 표 머리에 있고, 여든 자가 넘는 이름만 머리에서도 줄여 적는다(전체 이름은 읽어 주는 말과 게임 페이지에 있다) */
function label(){const L=G.map(x=>{let s=x.n;if(s.length<=24)return s;const h=s.split(/\s*[:：(|]\s*|\s[-–/]\s/)[0].trim();if(h.length>1)s=h;if(s.length>50)s=s.slice(0,50).replace(/\s+\S*$/,'');return s});return L.map((s,i)=>L.indexOf(s)===i&&L.lastIndexOf(s)===i?s:G[i].n.length<=60?G[i].n:`${s}, ${i+1}번째`)}
function table(){const n=G.length,N=label(),P=G.map(cost),pr=P.map(p=>p.n).filter(v=>v!==undefined),lo=Math.min(...pr),cheap=pr.length>1&&pr.some(v=>v!==lo),
  R=G.filter(x=>x.pct>=0),hi=Math.max(...R.map(x=>x.pct)),best=R.length>1&&R.every(x=>x.rn>=300)&&R.some(x=>x.pct!==hi),pc=myPC();
 const row=(k,f,must)=>{const c=G.map((x,i)=>{const v=f(x,i)||'';return v==='정보 없음'?'':v});if(c.every(s=>!s)||must&&!G.some(must))return'';const p=c.map(s=>s||NA),eq=s=>s.replace(/&nbsp;|\s/g,''),same=n>1&&p.every(s=>eq(s)===eq(p[0]));
  return`<tr role="row"${same?' class="same"':''}><th role="rowheader" scope="row">${k}</th>`+(same?`<td role="cell" class="all" colspan="${n}">${n===2?'둘 다 ':'모두 '}${p[0]}</td>`:p.map((s,i)=>`<td role="cell"><em>${E(N[i])}</em><div>${s}</div></td>`).join(''))+'</tr>'},
  has=(k,none,need)=>row(k,x=>E(x.info(k))||(none&&x.has(need)?none:''),x=>x.has(k)),spec=(k,o)=>row((o==='min'?'최소 ':'권장 ')+k,x=>unit(x[o][k])),
  group=(t,...r)=>{const b=r.join('');return b?`<tbody role="rowgroup"${/<tr role="row">/.test(b)?'':' class="same"'}><tr role="row" class="g"><th role="columnheader" scope="rowgroup" colspan="${n+1}">${t}</th></tr>${b}</tbody>`:''};
 const body=n<2?'':group('가격',
   row('지금 가격',(x,i)=>{const p=P[i];return p.h!==undefined?p.h:`<b${cheap&&p.n===lo?' class="w"':''}>${E(p.p)}</b>${p.off?`<i>${E(p.off)}</i>`:''}${p.s}${W(cheap&&p.n===lo,'가장 쌉니다')}`}),
   row('할인 끝나는 때',(x,i)=>x.gone?'해당 없음':P[i].over?'할인이 끝났습니다':x.off?E(x.till):!x.p?'':P[i].n===0?'무료 게임':'할인 없음'))
  +group('평가',
   row('스팀 평가',x=>x.pct>=0?`<b${best&&x.pct===hi?' class="w"':''}>${x.pct}%</b> 긍정<small>${E(x.rc)}</small>${W(best&&x.pct===hi,'가장 높습니다')}`:''),
   row('한국어 리뷰',x=>{const m=/(.+개) 가운데 (\d+%)/.exec(x.info('한국어 리뷰'));return m?`<b>${m[2]}</b> 긍정<small>리뷰 ${E(m[1])}</small>`:''}),
   row('요즘 평가',x=>E(x.flow).replace(/\d+%[가-힣]+/g,'<span class="gx-n">$&</span>')),row('접속한 사람',x=>x.live?`${E(x.live[0])}<small>${E(x.live[1])}</small>`:''))
  +group('게임 정보',row('특징',x=>E(x.tags)),has('같이 하기'),has('한국어'),has('컨트롤러','지원 표시 없음','같이 하기'),has('스팀 덱'),has('기기'),has('체험판','없습니다','스팀 덱'),has('추가 콘텐츠'),has('이용 등급'),has('출시'),has('게임사'))
  +group('사양',row('내 PC, 최소 사양',x=>fits(x,pc,0)),row('내 PC, 권장 사양',x=>fits(x,pc,1)),spec('메모리','min'),spec('그래픽','min'),spec('메모리','rec'),spec('그래픽','rec'),row('저장 공간',x=>unit(x.min['저장 공간']||x.rec['저장 공간'])));
 LEAD.textContent=n<2?'비교할 게임을 하나 더 넣으면 표가 나옵니다.':say(P,N,cheap?lo:null,best?hi:null,pr);
 const ask=G.find(x=>x.pcs&&x.pc);
 return`<table role="table" aria-label="${E(G.map(x=>x.n).join(', '))} 비교" class="vv-t n${n}${N.some(s=>s.length>16)?' wide':''}" style="--n:${n}"><thead role="rowgroup"><tr role="row"><td role="cell"></td>${G.map((x,i)=>`<th role="columnheader" scope="col" data-c="${x.a}" aria-label="${E(x.n)}"><a class="i" href="/g/${x.a}.html" tabindex="-1" aria-hidden="true"><img src="${E(x.img)}" alt="" width="460" height="215"></a><a href="/g/${x.a}.html"><b>${E(x.n.length>80?N[i]:x.n)}</b></a><button type="button" data-x="${x.a}" aria-label="${E(x.n)} 빼기">빼기</button></th>`).join('')}</tr></thead>${body}</table>`
  +(n>1?'<p class="vv-z" hidden>다른 점이 없습니다.</p>':'')+(n>1&&!pc&&ask?`<p class="vv-p">내 컴퓨터에서 되는지도 여기에 함께 보시려면 <a href="/g/${ask.a}.html#pc">메모리와 그래픽을 한 번 골라 주세요</a></p>`:'')}
/* 맨 위 한 줄. 값은 지금 따로 살 수 있는 게임끼리, 평가는 모두 리뷰가 300개 넘을 때만 비교한다 */
function say(P,N,lo,hi,pr){const A=lo===null?[]:P.map((p,i)=>p.n===lo?i:-1).filter(i=>i>=0),B=hi===null?[]:G.map((x,i)=>x.pct===hi?i:-1).filter(i=>i>=0),nm=L=>L.map(i=>N[i]).join(', '),part=pr.length<G.length?'지금 따로 살 수 있는 게임 가운데 ':'지금 ';
 if(A.length===1&&B.length===1&&A[0]===B[0])return`${part}가격이 가장 싸고 스팀 평가도 가장 높은 것은 ${nm(A)}입니다(${P[A[0]].p}, ${hi}%).`;
 const a=A.length?`${part}가장 싼 것은 ${nm(A)}, ${P[A[0]].p}입니다.`:pr.length>1&&pr.length===G.length?`지금 가격은 ${pr.length===2?'둘 다':'모두'} ${P[0].p}입니다.`:'',b=B.length?`스팀 평가가 가장 높은 것은 ${nm(B)}, ${hi}%입니다.`:'';
 const can=P.map((p,i)=>p.p?i:-1).filter(i=>i>=0),c=can.length===1&&G.every((x,i)=>x.gone||i===can[0])?P[can[0]].p==='무료'?`지금 받을 수 있는 것은 ${N[can[0]]}뿐입니다(무료).`:`지금 살 수 있는 것은 ${N[can[0]]}뿐입니다(${P[can[0]].p}).`:G.every(x=>x.gone)?'지금은 모두 스팀에서 살 수 없습니다.':'';
 return[a||c,b].filter(Boolean).join(' ')||`게임 ${G.length}개를 비교합니다.`}

function chips(){const have=new Set(ids()),S=new Set(have),out=[],pick=(t,L,k)=>{const r=L.filter(l=>l[0]&&l[1]&&!S.has(l[0])&&S.add(l[0])).slice(0,k);if(r.length)out.push(`<h2>${t}</h2><div class="vv-a">${r.map(l=>`<button type="button" data-a="${l[0]}" aria-label="${E(l[1])} 넣기">${E(l[1])}</button>`).join('')}</div>`)};
 if(have.size<MAX){const near=[];for(let i=0;i<8;i++)G.forEach(x=>x.like[i]&&near.push(x.like[i]));pick('비슷한 게임에서 넣기',near,5);
  let rc=[];try{rc=recent().map(r=>[+r.a,String(r.n||'')]).filter(r=>r[1].length<40)}catch(e){}pick('최근 본 게임에서 넣기',rc,5)}      /* 40자에서 잘린 이름은 쓰지 않는다 */
 $('vadd').innerHTML=out.join('')}
/* 이름의 낱말 하나가 칸보다 길면 들어갈 때까지 글자를 줄인다(12px 까지). 이름이 석 줄이 넘으면 머리를 따라다니지 않게 한다 */
function flat(){const t=TAB.querySelector('table');if(!t)return;t.classList.add('fit');t.querySelectorAll('thead b').forEach(b=>{b.className=b.textContent.length>40?'s':'';b.style.fontSize='';if(b.scrollWidth>b.clientWidth)b.className='s';if(b.scrollWidth>b.clientWidth)b.style.fontSize=Math.max(12,Math.floor(140*b.clientWidth/b.scrollWidth)/10)+'px'});t.classList.remove('fit');t.classList.toggle('flat',[...t.querySelectorAll('thead b')].some(b=>b.offsetHeight>72))}
function dif(){V.classList.toggle('dif',DIF.checked);const z=TAB.querySelector('.vv-z');if(z)z.hidden=!DIF.checked||!!TAB.querySelector('tbody:not(.same)')}
function paint(fx){const n=G.length,old=new Map(),mv=fx&&!still();if(mv)TAB.querySelectorAll('[data-c]').forEach(c=>old.set(c.dataset.c,c.getBoundingClientRect()));
 V.classList.toggle('on',!!ids().length);V.classList.add('rdy');D.title=n?`${G.map(x=>x.n).join(', ')} 비교`:TITLE0;
 if(n)TAB.innerHTML=table();else{TAB.textContent='';LEAD.textContent=LEAD0}
 $('vq').hidden=ids().length>=MAX;$('vfull').hidden=!$('vq').hidden;$('vact').hidden=$('vnote').hidden=n<2;$('vout').hidden=true;chips();flat();dif();
 if(mv){const cs=getComputedStyle(D.documentElement),o={duration:parseFloat(cs.getPropertyValue('--d2'))*1e3||240,easing:cs.getPropertyValue('--e').trim()||'ease-out'};
  TAB.querySelectorAll('[data-c]').forEach(c=>{const a=old.get(c.dataset.c),b=c.getBoundingClientRect();if(!a)c.animate({opacity:[0,1]},o);else if(a.left!==b.left||a.top!==b.top)c.animate({transform:[`translate(${a.left-b.left}px,${a.top-b.top}px)`,'none']},o)});
  TAB.querySelectorAll('tbody').forEach(b=>b.animate({opacity:[.3,1]},o))}}
function note(t,b,f){const m=$('vmsg');m.textContent=t||'';m.hidden=!t;if(b){const x=D.createElement('button');x.type='button';x.textContent=b;x.onclick=f;m.append(x)}}
const tell=t=>{$('vsay').textContent='';setTimeout(()=>$('vsay').textContent=t,60)};

async function sync(fx){const me=++seq,A=all(),L=A.slice(0,MAX);shown=L.join('-');V.classList.toggle('on',!!L.length);
 if(!L.length){G=[];paint();note('');return}
 const X=await Promise.all(L.map(get));if(me!==seq)return;
 const none=X.filter(x=>x===0).length,fail=X.filter(x=>x===null).length;G=X.filter(Boolean);
 if(none||A.length>MAX){history.replaceState(history.state,'',url(L.filter((a,i)=>X[i]!==0)));shown=ids().join('-')}
 paint(fx);
 if(fail)note('게임 정보를 받지 못했습니다. 인터넷 연결을 확인해 주세요.','다시 불러오기',()=>{note('');sync()});
 else if(none)note(!G.length?'링크에 있던 게임을 찾지 못했습니다. 아래에서 다시 골라 주세요.':'링크에 있던 게임 가운데 지금은 볼 수 없는 것을 뺐습니다.');
 else note(A.length>MAX?'네 개까지 비교할 수 있어 앞의 네 개만 보여 드립니다.':'');
 if(fail&&!G.length)LEAD.textContent='표를 만들지 못했습니다.'}
/* 주소가 바뀌면 다시 그린다. 처음 화면으로 돌아올 때는 곧바로 보여 주어야 브라우저가 보던 자리를 되찾는다 */
function moved(){if(ids().join('-')!==shown)sync()}
addEventListener('popstate',moved);addEventListener('hashchange',moved);

async function add(a,n){const L=ids();if(L.includes(a)){note('이미 넣은 게임입니다.');return false}if(L.length>=MAX){note('네 개까지 비교할 수 있습니다. 하나를 빼고 넣어 주세요.');return false}
 const x=await get(a);if(!x){note(x===0?'아직 정리하지 않은 게임이라 비교할 수 없습니다.':'게임 정보를 받지 못했습니다. 잠시 뒤에 다시 눌러 주세요.');$('vmsg').scrollIntoView({block:'center'});return false}
 const M=ids();if(M.includes(a)||M.length>=MAX)return false;const f=!M.length;await go([...M,a],1);if(f)scrollTo(0,0);tell(`${x.n} 넣음. 지금 ${G.length}개입니다`);return true}
V.addEventListener('click',async e=>{const x=e.target.closest('[data-x]'),a=e.target.closest('[data-a]'),s=e.target.closest('.vv-s');
 if(x){const B=[...TAB.querySelectorAll('[data-x]')],i=B.indexOf(x),nm=(G.find(g=>g.a===+x.dataset.x)||{}).n;note('');await go(ids().filter(b=>b!==+x.dataset.x),1);
  const r=[...TAB.querySelectorAll('[data-x]')];(r[Math.min(i,r.length-1)]||H1).focus({preventScroll:true});tell(`${nm} 뺌. 지금 ${G.length}개입니다`)}
 else if(a&&!a.disabled){a.disabled=true;const y=a.getBoundingClientRect().top,ok=await add(+a.dataset.a);if(!ok)a.disabled=false;else if(e.detail===0){const t=V.querySelector('#vadd button')||H1;t.focus({preventScroll:true})}}
 else if(s&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();history.replaceState({y:scrollY},'');history.pushState(null,'',s.getAttribute('href'));await sync();scrollTo(0,0);H1.focus({preventScroll:true})}
 else if(e.target.closest('a[href^="/g/"]'))history.replaceState({y:scrollY,d:DIF.checked},'')});
DIF.addEventListener('change',dif);

/* ── 링크 보내기. 폰에서는 공유 창, 아니면 복사. 복사가 막힌 브라우저에는 주소를 적어 준다 ── */
const phone=!!navigator.share&&matchMedia('(pointer:coarse)').matches;if(phone)CP.textContent='친구에게 보내기';
CP.addEventListener('click',async()=>{const u=location.origin+'/vs.html'+url(ids()),o=$('vout');
 if(phone)try{await navigator.share({title:D.title,url:u});return}catch(e){if(e&&e.name==='AbortError')return}
 let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(e){}
 o.innerHTML=ok?'<p role="status">링크를 복사했습니다. 친구가 열면 이 표가 그대로 보입니다.</p>':`<p role="status">아래 주소를 복사해 보내 주세요.</p><input readonly aria-label="비교 링크" value="${E(u)}">`;o.hidden=false;if(!ok){const i=o.querySelector('input');i.focus();i.select()}});

/* ── 게임 찾기 ── */
let H=[],cur=-1;
const wait=()=>new Promise((y,n)=>{let k=0;if(typeof IDX==='undefined')return n();if(IDX&&!IDX.length)IDX=null;if(IDX)return y();load();const t=setInterval(()=>{if(IDX||++k>200){clearInterval(t);IDX&&IDX.length?y():n()}},60)}),
 shut=()=>{BOX.hidden=true;H=[];cur=-1;I.setAttribute('aria-expanded',false);I.removeAttribute('aria-activedescendant')},
 mark=i=>{cur=i;[...UL.children].forEach((l,j)=>{l.setAttribute('aria-selected',j===i);if(j===i)l.scrollIntoView({block:'nearest'})});if(i<0)I.removeAttribute('aria-activedescendant');else I.setAttribute('aria-activedescendant','vo'+i)},
 word=t=>{VN.textContent=t;VN.hidden=!t};
function hits(t){const q=norm(t);if(!q)return[];const c=cho(t).replace(/\s/g,''),j=jamo(q);CHOQ=/^[ㄱ-ㅎ]+$/.test(t.replace(/\s/g,''));
 return IDX.map(it=>[score(it,q,c,j),it]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]||b[1].d-a[1].d||(b[1].r||0)-(a[1].r||0))}
async function find(){const t=I.value;if(!norm(t)){shut();return}
 BOX.hidden=false;I.setAttribute('aria-expanded',true);if(!IDX||!IDX.length){UL.textContent='';word('게임 목록을 불러오고 있습니다')}
 try{await wait()}catch(e){if(I.value===t){UL.textContent='';word('게임 목록을 받지 못했습니다. 잠시 뒤에 다시 적어 주세요')}return}
 if(I.value!==t)return;let A=hits(t);const S=new Set(ids());if(!CHOQ&&A[0]&&A[0][0]>50)A=A.filter(x=>x[0]>50);      /* 이름에 그대로 들어 있는 게임이 있으면 짐작으로 찾은 것은 뺀다 */
 H=A.filter(x=>x[1].d).slice(0,8).map(x=>x[1]);cur=-1;I.removeAttribute('aria-activedescendant');
 word(H.length?'':A.length?`${A[0][1].e} 게임은 아직 정리하지 않아 비교할 수 없습니다`:'찾는 게임이 없습니다. 한글을 지원하는 게임 위주로 싣고 있습니다');
 UL.innerHTML=H.map((x,i)=>{const y=x.y&&!x.h&&!/[가-힣]/.test(x.e)?x.y:'';return`<li id="vo${i}" role="option" aria-selected="false" data-i="${i}"><span>${E(x.e)}${y?`<small>${E(y)}</small>`:''}</span>${S.has(x.a)?'<small>넣은 게임</small>':x.o&&!(Date.now()/36e5>=x.x)?`<i>-${x.o}%</i>`:''}</li>`}).join('')}
async function take(i){const x=H[i];if(!x)return;const t=I.value;I.value='';shut();if(!await add(x.a)){I.value=t;return}
 if($('vq').hidden)H1.focus({preventScroll:true});else if(matchMedia('(pointer:coarse)').matches)I.blur();else I.focus({preventScroll:true})}
I.addEventListener('focus',()=>{try{wait().catch(()=>{})}catch(e){}if(I.value)find()});I.addEventListener('input',find);
I.addEventListener('keydown',e=>{if(e.isComposing)return;const k=e.key,n=H.length;
 if((k==='ArrowDown'||k==='ArrowUp')&&n){e.preventDefault();mark(k==='ArrowDown'?(cur+1)%n:(cur<1?n:cur)-1)}
 else if(k==='Escape'&&!BOX.hidden){e.preventDefault();shut()}});
$('vq').addEventListener('submit',async e=>{e.preventDefault();if(!norm(I.value))return;if(BOX.hidden||!H.length)await find();take(cur<0?0:cur)});
UL.addEventListener('mousedown',e=>e.preventDefault());UL.addEventListener('click',e=>{const l=e.target.closest('li');if(l)take(+l.dataset.i)});
D.addEventListener('click',e=>{if(!e.target.closest('#vq'))shut()});$('vq').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('vq').contains(e.relatedTarget))shut()});

/* 할인이 끝나는 시각이 지나거나, 다른 창에서 내 PC 를 고르고 돌아오면 다시 그린다 */
let last=Date.now(),pc0='';const pcs=()=>{try{return localStorage.getItem('ssj_pc')||''}catch(e){return''}};
setInterval(()=>{const t=Date.now();if(G.some(x=>x.te>last&&x.te<=t))paint();last=t},3e4);
const back=()=>{const p=pcs();if(p!==pc0){pc0=p;if(G.length)paint()}};addEventListener('pageshow',e=>{if(e.persisted){back();chips()}});addEventListener('storage',back);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(flat,150)});
pc0=pcs();const Z=history.state,T=(performance.getEntriesByType('navigation')[0]||{}).type;
if(Z&&Z.d)DIF.checked=true;
sync().then(()=>{if(Z&&Z.y&&(T==='back_forward'||T==='reload'))scrollTo(0,Z.y)})
})();

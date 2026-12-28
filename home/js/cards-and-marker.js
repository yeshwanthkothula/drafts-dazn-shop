(function(){var P=[].slice.call(document.querySelectorAll('.pc'));function z(){P.forEach(function(p){p.style.setProperty('--s',p.clientWidth/560)})}z();addEventListener('resize',z)})();(function(){var b=document.getElementById('cp');b.onclick=function(){var E='yeshwanthkothula1@gmail.com';var d=function(t){b.textContent=t;b.style.fontSize=t==E?'min(5.6vw,26px)':'';b.style.textTransform=t==E?'none':'';b.style.letterSpacing=t==E?'0':'';setTimeout(function(){b.textContent='Copy email';b.style.fontSize=b.style.textTransform=b.style.letterSpacing=''},t=='Copied'?1800:8600)};try{navigator.clipboard.writeText(E).then(function(){d('Copied');document.dispatchEvent(new Event('emailcopied'))},function(){d(E)})}catch(e){d(E)}};
if(!('IntersectionObserver' in window))return;document.documentElement.classList.add('an');var o=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.bottom<0){e.target.classList.add('bl');o.unobserve(e.target)}})},{rootMargin:'0px 0px -22% 0px',threshold:.9});document.querySelectorAll('section[class] h2').forEach(function(h){o.observe(h)});
var g=new IntersectionObserver(function(E){E.forEach(function(e){if(!e.isIntersecting&&e.boundingClientRect.bottom>0)return;var t=e.target;g.unobserve(t);if(t.classList.contains('ask')){ask();return}var p=t.closest('.b,.c4,.c5');setTimeout(function(){p.classList.add('go')},p.classList.contains('c5')?0:0)})},{threshold:.6});document.querySelectorAll('.cv,.fo,.fm,.ask').forEach(function(e){g.observe(e)});
var T=document.querySelector('q-t'),Q=['What did I miss last week?','Next PSG match'],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(T&&!calm)T.textContent='';
function ask(){if(calm)return;var n=0;(function next(){var s=Q[n],k=0;(function ty(){T.textContent=s.slice(0,++k);if(k<s.length)return setTimeout(ty,s[k-1]==' '?120:70);if(++n<Q.length)setTimeout(function er(){T.textContent=T.textContent.slice(0,-1);T.textContent?setTimeout(er,24):setTimeout(next,350)},1900)})()})()}})();
;(function(){if(!window.IntersectionObserver)return;document.body.classList.add('pw');var o=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});document.querySelectorAll('.wp').forEach(function(e){o.observe(e)})})();

;(function(){if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var g=document.querySelector('.gr'),T=[].slice.call(g.querySelectorAll('.it'));
T.forEach(function(a){[].forEach.call(a.querySelectorAll('.s4 path,.s5 svg>g'),function(p,i){p.style.setProperty('--i',i);var b=(p.querySelector('path')||p).getBBox(),s=p.ownerSVGElement.viewBox.baseVal,x=b.x+b.width/2-s.width/2,y=b.y+b.height/2-s.height/2,l=Math.hypot(x,y)||1;p.style.setProperty('--x',(x/l*17).toFixed(1));p.style.setProperty('--y',(y/l*17).toFixed(1))})});
var o=new IntersectionObserver(function(E){var n=0;E.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);e.target.style.setProperty('--d',(n++*.14)+'s');void e.target.offsetWidth;e.target.classList.add('go')})},{threshold:.22});T.forEach(function(a){o.observe(a)})})();;/* a blue felt pen held by a real hand: it shakes, runs past the word, misses a bit, comes back over it.
   the pale letters live inside the ink, so a letter the pen missed simply stays dark */
(function(){
var still=true,NS='http://www.w3.org/2000/svg',M=[],U=0,cx=document.createElement('canvas').getContext('2d');
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
/* one pull of the pen from a to b, th thick. slow drift of the wrist, a faster tremor, and pressure that comes and goes */
function pull(R,ax,ay,bx,by,th,fs,sh){var L=Math.abs(bx-ax),n=Math.max(6,Math.round(L/(fs*.28))),p1=R()*6,p2=R()*6,p3=R()*6,p4=R()*6,bow=(R()-.5)*fs*.16,T=[],B=[],dir=bx>ax?1:-1,sl=th*(.1+R()*.14);
 for(var i=0;i<=n;i++){var u=i/n,s=u*L/fs,x=ax+(bx-ax)*u,y=ay+(by-ay)*u+Math.sin(u*Math.PI)*bow+sh*fs*(.035*Math.sin(s*1.1+p1)+.022*Math.sin(s*3.7+p2)+.02*(R()-.5)),t=th/2*(1+.07*Math.sin(s*.9+p3)+.05*Math.sin(s*2.9+p4)+.05*(R()-.5));
  if(i===0)t*=.93;if(i===n)t*=.86;T.push([x+sl,y-t]);B.push([x-sl,y+t])}
 function sm(P){var o='';for(var i=1;i<P.length-1;i++)o+='Q'+P[i][0].toFixed(1)+' '+P[i][1].toFixed(1)+' '+((P[i][0]+P[i+1][0])/2).toFixed(1)+' '+((P[i][1]+P[i+1][1])/2).toFixed(1);var e=P[P.length-1];return o+'L'+e[0].toFixed(1)+' '+e[1].toFixed(1)}
 B.reverse();return 'M'+T[0][0].toFixed(1)+' '+T[0][1].toFixed(1)+sm(T)+'Q'+(bx+dir*th*.09).toFixed(1)+' '+by.toFixed(1)+' '+B[0][0].toFixed(1)+' '+B[0][1].toFixed(1)+sm(B)+'Q'+(ax-dir*th*.07).toFixed(1)+' '+ay.toFixed(1)+' '+T[0][0].toFixed(1)+' '+T[0][1].toFixed(1)+'Z'}
[].forEach.call(document.querySelectorAll('.mk'),function(m,k){
 var t=m.textContent;m.textContent='';var W=[];t.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){m.appendChild(document.createTextNode(p));return}var s=document.createElement('span');s.textContent=p;m.appendChild(s);W.push(s)});
 var host=m.closest('p,a');host.classList.add('mh');M.push({W:W,host:host,k:k,how:m.dataset.m||'over',on:false,done:false,L:[]})});
function lay(o){o.L.forEach(function(l){l.s.remove()});o.L=[];
 var hb=o.host.getBoundingClientRect(),cs=getComputedStyle(o.host),fs=parseFloat(cs.fontSize),rows=[];cx.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;var asc=cx.measureText('Hg').fontBoundingBoxAscent;
 o.W.forEach(function(w){var r=w.getBoundingClientRect(),q=rows[rows.length-1];if(!q||Math.abs(q.y-r.top)>fs*.5)rows.push(q={y:r.top-hb.top,x:r.left-hb.left,w:[],k:r.top});q.y=r.top-hb.top;q.r=r.right-hb.left;q.w.push([w.textContent,r.left-hb.left])});
 rows.forEach(function(q,i){var R=rnd(4021+o.k*7919+i*613);for(var z=0;z<5;z++)R();
  var bl=q.y+asc,mid=bl-fs*.27,x=q.x,r=q.r,w=r-x,P=[],a=function(m,v){return m+(R()-.5)*2*v};
  if(o.how==='under'){var y=bl+fs*.2;P=[[x-fs*a(.12,.05),y+fs*.03,r+fs*a(.2,.06),y-fs*.05,.13,1.7],[r+fs*a(.16,.04),y-fs*.03,x+fs*a(.12,.08),y+fs*.15,.115,1.8],[x+fs*a(.1,.06),y+fs*.19,r-fs*a(.3,.12),y+fs*.27,.1,1.9]]}
  else if(o.how==='scrub'){P=[[x-fs*a(.1,.06),mid-fs*.2,r+fs*a(.17,.05),mid-fs*.33,.5,1.3],[r+fs*a(.2,.05),mid-fs*.16,x-fs*a(.18,.06),mid+fs*.1,.52,1.5],[x-fs*a(.08,.05),mid+fs*.14,r+fs*a(.1,.06),mid+fs*.26,.46,1.5],[r+fs*.1,mid+fs*.2,x+w*.45,mid+fs*.36,.3,1.7]]}
  else if(w>fs*8&&o.how!=='mail'){var c=x+w*a(.62,.06);P=[[x-fs*a(.16,.06),mid-fs*.12,c,mid-fs*.24,.78,1.2],[c-fs*a(.7,.2),mid-fs*.08,r+fs*a(.18,.05),mid-fs*.2,.74,1.4],[r-fs*a(.12,.06),mid+fs*.23,x+fs*a(.05,.05),mid+fs*.2,.6,1.4]]}
  else{var g=o.how==='mail'?1.1:1;P=[[x-fs*a(.2,.06),mid-fs*.2*g,r+fs*a(.12,.05),mid-fs*.27*g,.72*g,1.25],[r+fs*a(.22,.05),mid+fs*.2*g,x-fs*a(.08,.05),mid+fs*.23*g,.68*g,1.45]];if(o.how==='mail')P.push([x+w*.06,mid+fs*.8,r-w*a(.12,.04),mid+fs*.7,.085,1.5],[r-w*a(.2,.04),mid+fs*.8,x+w*a(.3,.06),mid+fs*.9,.07,1.6])}
  P.forEach(function(p,j){var d=pull(R,p[0],p[1],p[2],p[3],p[4]*fs,fs,p[5]),id='mk'+(U++),m=fs*.5,l=Math.floor(Math.min(p[0],p[2])-m),t=Math.floor(Math.min(p[1],p[3])-p[4]*fs/2-m),W=Math.ceil(Math.abs(p[2]-p[0])+m*2+1),H=Math.ceil(Math.abs(p[3]-p[1])+p[4]*fs+m*2+1);
   var s=el('svg',{'class':'ms','aria-hidden':'true',viewBox:[l,t,W,H].join(' '),width:W,height:H});s.style.left=l+'px';s.style.top=t+'px';
   s.appendChild(el('path',{d:d,fill:['#1B18D6','#1815C6','#1D1ADB','#1613BE'][j%4]}));
   if(p[4]>.2){var df=el('clipPath',{id:id});df.appendChild(el('path',{d:d}));s.appendChild(df);var g=el('g',{'clip-path':'url(#'+id+')'});q.w.forEach(function(v){var e=el('text',{x:v[1],y:bl,fill:'#F6F5F0'});e.textContent=v[0];g.appendChild(e)});s.appendChild(g)}
   o.host.appendChild(s);var back=p[2]<p[0];s.style.clipPath=o.done||still?'none':back?'inset(0 0 0 100%)':'inset(0 100% 0 0)';o.L.push({s:s,w:Math.abs(p[2]-p[0]),fs:fs,j:j})})})}
function draw(o){o.on=true;var t=o.host.classList.contains('in')?900+o.k*620:350;o.L.forEach(function(l){var d=Math.min(620,Math.max(170,l.w*(l.j?1.5:2.1)));if(!l.j)t+=110;l.s.style.transition='clip-path '+d+'ms cubic-bezier(.4,.05,.5,1) '+t+'ms';l.s.style.clipPath='inset(0 0 0 0)';t+=d+(l.j?50:20)});setTimeout(function(){o.done=true},t+100)}
function go(){M.forEach(lay);if(!still){var io=new IntersectionObserver(function(E){E.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);M.forEach(function(o){if(o.host===e.target&&!o.on)draw(o)})})},{threshold:.6});M.forEach(function(o){io.observe(o.host)})}
 var w=innerWidth;addEventListener('resize',function(){if(innerWidth===w)return;w=innerWidth;M.forEach(function(o){if(o.on)o.done=true;lay(o)})})}
(document.fonts&&document.fonts.ready||Promise.resolve()).then(go)})();
;(function(){/* no mouse: each card turns over by itself once it has been looked at, and turns back when it leaves */
if(!window.IntersectionObserver||matchMedia('(hover:hover)').matches)return;var o=new IntersectionObserver(function(E){E.forEach(function(e){var a=e.target;clearTimeout(a.tt);if(e.intersectionRatio>.75)a.tt=setTimeout(function(){a.classList.add('tn')},1500+([].indexOf.call(a.parentNode.children,a)%2)*350);else if(!e.isIntersecting)a.classList.remove('tn')})},{threshold:[0,.76]});[].forEach.call(document.querySelectorAll('.it'),function(a){o.observe(a)})})();;(function(){if(!matchMedia('(hover:none)').matches||!window.IntersectionObserver)return;var o=new IntersectionObserver(function(e){e.forEach(function(x){x.target.parentNode.classList.toggle('on',x.isIntersecting)})},{rootMargin:'-42% 0px -42% 0px'});document.querySelectorAll('.tl').forEach(function(t){o.observe(t)})})();;(function(){
/* pages over pages. the work page slides up over the opening. the garden page lies still at the very bottom, under everything,
   and at the end the work page is simply lifted off it.
   the scroll itself is always the browser's own. only the decoration (the covered page, the menu, the flower) follows it,
   a little behind, so it settles softly. everything is measured once, never during a scroll */
var P=[].slice.call(document.querySelectorAll('.pn')),R=document.documentElement,hd=document.querySelector('header'),nav=hd.querySelector('nav');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,A=[].slice.call(document.querySelectorAll('header a[href^="#"],.ft a[href^="#"]'));
var hf=document.querySelector('.op .ro img'),fw=document.querySelector('.fw'),sv=hd.querySelector('.hf svg');
var H=1,Y=[],Z=[],B=[],S=[],fl=null,sy=scrollY,raf=0,last=0,cur=-1,nn=-1,trip=null;
var mix=function(k){return k*k*(3-2*k)},cl=function(k){return k<0?0:k>1?1:k};
var home=A.map(function(a){var t=document.querySelector(a.getAttribute('href'));for(var i=0;i<P.length;i++)if(P[i].contains(t))return i;return 0});
/* the menu: full width at the top, a short floating bar once the work arrives */
function bar(y){var t=Y[1]-y,n=cl((H*.62-t)/(H*.62-60));if(still)n=n<1?0:1;n=mix(n);n=n>.9985?1:n<.0005?0:n;
 if(n!==nn){nn=n;hd.style.setProperty('--n',n.toFixed(4));hd.classList.toggle('on',n==1)}return n}
function where(y){var k=0,i;for(i=0;i<P.length;i++)if(Y[i]-y<=H*.45)k=i;if(k==cur)return;cur=k;A.forEach(function(a,i){if(home[i]==k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
/* one flower: it leaves the line under the heading and lands on its stem in the menu */
var shown=-1;
function fly(y,n,lift){var k=cl(y/(Y[1]-60)),s=n==1?2:k>.002?1:0;if(s!=shown){shown=s;hf.parentNode.style.opacity=s?0:'';hf.parentNode.style.pointerEvents=s?'none':'';fw.style.visibility=s==1?'visible':'hidden'}if(s!=1||!fl)return;
 var e=mix(k),x=fl.x+(fl.tx-fl.x)*e-Math.sin(Math.PI*e)*fl.bend,v=(fl.y-lift)+(fl.ty-(fl.y-lift))*e;
 fw.style.transform='translate3d('+x.toFixed(2)+'px,'+v.toFixed(2)+'px,0) rotate('+(-360*e).toFixed(2)+'deg) scale('+(1+(18/fl.o-1)*e).toFixed(4)+') translate(-50%,-50%)'}
function show(y){var lift=0;for(var i=0;i<1;i++){var k=cl((B[i]-(Y[i+1]-y))/H);if(k===Z[i])continue;Z[i]=k;var e=mix(k),c=P[i].firstElementChild;
  c.style.opacity=k?(1-e*.32).toFixed(3):'';S[i].style.opacity=cl(k*2.4).toFixed(3)}
 lift=mix(Z[0]||0)*H*.075;fly(y,bar(y),lift);deep(y)}
/* depth. things that are close move more than the page, things that are far move less. every number is a share of the screen or
   of the picture, so it stays in proportion. on phones it is a little calmer. positions are measured in size(), not here */
var G=1,HL=[],W=[],SH=null;
function put(o,x,y){var v=(x?x.toFixed(1)+'px ':'0 ')+y.toFixed(2)+'px';if(o.v!==v){o.v=v;o.e.style.translate=v}}
function off(e,to){var y=0;while(e&&e!=to){y+=e.offsetTop;e=e.offsetParent}return y}
function depth(){var $=function(q){return document.querySelector(q)},all=function(q){return[].slice.call(document.querySelectorAll(q))};G=innerWidth<=760?.7:1;
 HL=[['.op .l1',-.19],['.op .l3',-.125],['.op .ro',-.075],['.op .in',-.04]].map(function(a){return{e:$(a[0]),n:a[1]}});SH={e:$('.s-work .sh')};
 W=all('.s-work .it').map(function(it,i){var t=it.querySelector('.tl');return{it:{e:it},right:i%2,y:off(t,P[1]),h:t.offsetHeight,im:[].slice.call(t.querySelectorAll('img')).filter(function(m){return m.classList.contains('ik')||m.parentNode==t&&!m.classList.contains('lo')}).map(function(m){return{e:m}}),up:[].slice.call(t.querySelectorAll('.tg,.lo,.st3')).map(function(m){return{e:m,n:m.classList.contains('tg')?.075:.045}})}});}
function deep(y){var i,k=mix(cl((B[0]-(Y[1]-y))/H));HL.forEach(function(o){put(o,0,o.n*H*k)});
 var a=cl((Y[1]-y)/H);put(SH,0,-a*H*.045*G);
 W.forEach(function(o){var p=(Y[1]+o.y+o.h/2-y-H/2)/H;if(p>1.35||p<-1.35)return;p=p>1?1:p<-1?-1:p;
  o.im.forEach(function(m){put(m,0,-p*o.h*.06)});o.up.forEach(function(m){put(m,0,p*o.h*m.n*G)});put(o.it,0,o.right&&p>0?p*H*.075*G:0)});}
/* follow the scroll, a breath behind */
/* the opening is put away once it is covered, so it never shows behind the garden. the garden starts to grow when it is uncovered:
   1 is enough of the flowers, 2 is the whole page up to the menu */
var EN=P.length-1,cvb=0,ub=-1;
function under(y){var e=Y[EN]-y,u=e<100?2:e<cvb?1:0,v=y>=Y[1]?'hidden':'';if(P[0].style.visibility!=v)P[0].style.visibility=v;if(u!==ub){ub=u;window.UNCOVERED=u;if(window.GATE)GATE()}}
function step(t){raf=0;var d=Math.min(50,t-last)||16;last=t;
 if(trip){var u=Math.min(1,(t-trip.t)/trip.d),e=u<.5?8*u*u*u*u:1-Math.pow(-2*u+2,4)/2;scrollTo(0,trip.a+(trip.b-trip.a)*(e*.6+mix(u)*.4));if(u==1)trip=null}
 var y=scrollY;where(y);under(y);sy+=(y-sy)*(1-Math.exp(-d/95));if(Math.abs(y-sy)<.12)sy=y;show(sy);if(sy!=y||trip)raf=requestAnimationFrame(step);else window.SCROLLING=0}
function ask(){window.SCROLLING=1;if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function size(){H=R.clientHeight;var y=0;P.forEach(function(p,i){var h=p.offsetHeight;p.H=h;Y[i]=y;B[i]=Math.min(H,h);y+=h;if(!still&&!i)p.style.top=Math.min(0,H-h)+'px';if(!still&&i==P.length-1)p.style.bottom=Math.min(0,H-h)+'px'});if(!still){var gc=P[EN].querySelector('.gd canvas');cvb=Math.max(0,H-P[EN].H)+off(gc,P[EN])+gc.offsetHeight*.7;ub=-1;under(scrollY)}Z=[];cur=-1;nn=-1;shown=-1;
 if(!still){depth();var rt=hf.closest('.ro'),q=rt.style.translate;rt.style.translate='none';hd.style.setProperty('--n',1);var a=hf.getBoundingClientRect(),p0=P[0].getBoundingClientRect(),b=sv.getBoundingClientRect();
  fl={x:a.left+a.width/2,y:a.top-p0.top+a.height/2,tx:b.left+15.2,ty:b.top+9,o:hf.offsetWidth,bend:Math.min(60,innerWidth*.06)};rt.style.translate=q;fw.style.width=fw.style.height=fl.o+'px'}
 sy=scrollY;where(sy);if(still)bar(sy);else show(sy)}
function go(y){y=Math.max(0,Math.min(R.scrollHeight-H,y));if(still){scrollTo(0,y);return}var a=scrollY;if(Math.abs(y-a)<2)return;trip={a:a,b:y,t:performance.now(),d:Math.min(1700,850+Math.abs(y-a)*.3)};ask()}
['wheel','touchstart','keydown','pointerdown'].forEach(function(n){addEventListener(n,function(){trip=null},{passive:true})});
A.forEach(function(a,i){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();var t=document.querySelector(a.getAttribute('href'));go(Y[home[i]]+(t.id=='contact'?t.offsetTop:0));t.setAttribute('tabindex','-1');t.focus({preventScroll:true})})});
if(!still){R.classList.add('pg');['sh0','sh0 dn'].forEach(function(c,i){var s=document.createElement('i');s.className=c;s.setAttribute('aria-hidden','true');P[1].appendChild(s);if(!i)S[0]=s});
/* keyboard: never leave the focused link under the next page */
document.addEventListener('focusin',function(e){if(e.target.tabIndex<0)return;var b=e.target.getBoundingClientRect(),d;if(P[0].contains(e.target)){d=P[1].getBoundingClientRect().top-b.bottom-24;if(d<0)scrollBy(0,d)}else if(P[EN].contains(e.target)&&Y[EN]-scrollY>b.top-24)scrollTo(0,R.scrollHeight)})}
addEventListener('scroll',still?function(){where(scrollY);bar(scrollY)}:ask,{passive:true});addEventListener('resize',size);if(document.fonts)document.fonts.ready.then(size);if(window.ResizeObserver){var o=new ResizeObserver(size);P.forEach(function(p){o.observe(p)})}
size();
/* unpack the work pictures before they are needed, not in the middle of a scroll */
addEventListener('load',function(){var L=[].slice.call(document.querySelectorAll('.tl img')),i=0;(function n(){if(i>=L.length)return;var m=L[i++];(m.decode?m.decode():Promise.resolve()).then(n,n)})()});
})();
;(function(){
/* the card writes an email. nothing is sent or stored here: it opens the visitor's own mail app with their words in it */
var f=document.getElementById('ltr');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var n=f.n.value.trim(),t=f.t.value.trim(),E=['yeshwanthkothula1','gmail.com'].join('@');
location.href='mailto:'+E+'?subject='+encodeURIComponent(n?'Hello from '+n:'Hello')+'&body='+encodeURIComponent(t+(n?'\n\n'+n:''))})})();

/* the garden at the end of the letter: a bee draws the ground, flowers come up behind it, then the bees go and drink */
(function(){
var box=document.querySelector('.gd'),cv=box.querySelector('canvas'),cx=cv.getContext('2d'),cap=box.querySelector('.gc'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var Z=288,INK='#1E3AA6',D=Math.min(2,window.devicePixelRatio||1),W=0,H=0,G=0,F=[],B=[],P=[],TR=[],im=new Image(),t=0,last=0,raf=0,see=false,ready=false,grown=0,seed=7;
var LINES=['You made it to the garden.','Stay a while. The bees do.','Good work is a bit like honey.','Many small visits, to many flowers.','Take what is sweet, then come back.','Say hello before you fly off.'],li=0,Q=[],bringN=0,jar={b0:0,n:0,l:0,x:0,s:0,full:0},hold=0,FULL=8,SL=[0,0],rip=0;
/* when the sun is down where the visitor is, the garden sleeps: the sky goes dark, the flowers close, the bees rest and a few fireflies come out. the same real sun as on Moments. ?t=22 shows ten at night */
var rad=Math.PI/180,pick0=/[?&]t=([\d.]+)/.exec(location.search),at=(function(){var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}if(/Kolkata|Calcutta/.test(z))return[18.5,78.5];var y=new Date().getFullYear(),o=Math.max(new Date(y,0,1).getTimezoneOffset(),new Date(y,6,1).getTimezoneOffset());return[/^(Australia|Antarctica)|Auckland|Fiji|Johannesburg|Harare|Maputo|Sao_Paulo|Buenos|Argentina|Santiago|Montevideo|Asuncion|La_Paz|Lima/.test(z)?-33:/^Europe/.test(z)?49:/^Asia|^Africa/.test(z)?25:38,-o/4]})(),NT=0,N=0,FF=[],end=box.closest('.s-end')||box;
function sun(ms){var n=ms/864e5-10957.5,g=(357.529+.98560028*n)*rad,q=280.459+.98564736*n,l=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*rad,e=23.44*rad,ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l)),de=Math.asin(Math.sin(e)*Math.sin(l)),H=(280.46062+360.98564737*n+at[1])*rad-ra;return Math.asin(Math.sin(at[0]*rad)*Math.sin(de)+Math.cos(at[0]*rad)*Math.cos(de)*Math.cos(H))/rad}
var DAYL=LINES,NIGHTL=['The garden is asleep.','Shh. The bees had a long day.','The flowers open again in the morning.','Good night.'];
function sky(){var n=new Date();if(pick0)n.setHours(0,Math.round(+pick0[1]*60)%1440,0,0);var o=sun(+n)<-3?1:0;if(o===NT&&sky.k)return;var first=!sky.k;sky.k=1;NT=o;if(first)N=o;LINES=o?NIGHTL:DAYL;li=0;end.classList.toggle('ng',!!o);var gh=box.querySelector('.gh');if(gh){gh.d=gh.d||gh.textContent;gh.textContent=o?'You can still plant one. It will open in the morning.':gh.d}if(o){stars();moonlit()}if(!first)swap(LINES[0]);else cap.textContent=LINES[0];B.forEach(wake)}
/* the same flowers, painted for a dark sky. fetched only at night */
var im2=null,im1=null;function moonlit(){if(im2)return;im2=new Image();im2.src='v/garden-night.webp'}
function wake(b){if(NT)return;if(b.st=='nap'||b.st=='home'){if(b.f)b.f.busy=0;b.st='wait';b.t=0}}
function stars(){var c=end.querySelector('.ngs');if(!c){c=document.createElement('canvas');c.className='ngs';c.setAttribute('aria-hidden','true');end.insertBefore(c,end.firstChild)}var w=end.clientWidth,h=end.clientHeight;if(!w||c.w==w&&c.h==h)return;c.w=w;c.h=h;c.width=w*D;c.height=h*D;var x=c.getContext('2d'),s=11;x.scale(D,D);function q(){s=(s*16807)%2147483647;return s/2147483647}for(var i=0,n=Math.round(w*h/5200);i<n;i++){var a=q()*w,b=q(),z=Math.pow(q(),4);x.globalAlpha=(.25+.7*z)*(1-b*.55);x.fillStyle=q()<.25?'#FFE7C4':'#E9EDFF';x.beginPath();x.arc(a,b*h,.5+z*1.05,0,7);x.fill()}}
/* a bee's bed for the night: a flower of its own */
function bed(i){var c=F.filter(function(f){return f.g>.9&&f.k<5&&!f.busy});c.sort(function(p,q){return Math.abs(p.x-W*(.24+i*.27))-Math.abs(q.x-W*(.24+i*.27))});return c[0]}
function R(){seed=(seed*16807)%2147483647;return seed/2147483647}
function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function spring(x){return x<=0?0:x>=1?1:1-Math.pow(2,-9*x)*Math.cos(x*9)}
function lay(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||w==W&&h==H)return;W=w;H=h;cv.width=W*D;cv.height=H*D;G=H-26;seed=7;F=[];var small=W<640,gap=small?31:36,jr=small?88:130,n=Math.floor((W-30-jr)/gap),bag=[],last=-1;
for(var i=0;i<n;i++){var k;do{k=[0,2,3,4,5,6,2,1,0,4,5,6,3][Math.floor(R()*13)]}while(k==last);last=k;var hi=(small?64:78)+R()*(small?92:128);if(k==6)hi*=.72;var s=(k==3?64:k==0||k==1?54:k==2?50:k==4?42:k==5?50:62)*(small?.84:1)*(.86+R()*.28);
F.push({x:36+(i+.5)*(W-58-jr)/n+(R()-.5)*gap*.7,h:hi,k:k,s:s,b:(R()-.5)*26,r:(R()-.5)*(k<5?6.2:.3),ph:R()*6.3,d:0,v:0,born:-1,busy:0,lv:[.24+R()*.16,.46+R()*.18],ls:R()<.5?1:-1,z:R()})}
F.sort(function(a,b){return a.z-b.z});jar.s=small?74:96;jar.x=W-jar.s*.5-(small?14:28);SL=[0,0];Q=[];B=[];for(i=0;i<(small?2:3);i++)B.push({x:-40-i*46,y:G-60-i*26,st:'wait',t:0,dir:1,a:0,f:null,s:small?.20:.23,ph:i*2,near:null});P=[];TR=[]}
function top(f,sw){var g=f.g,h=f.h*g;return{x:f.x+f.b*g+sw*h*.075+f.d*.4,y:G-h+Math.abs(f.d)}}
function spr(i,x,y,s,r,ax,ay,fx){cx.save();cx.translate(x,y);cx.rotate(r||0);cx.scale(fx||1,1);cx.drawImage(im,(i%5)*Z,Math.floor(i/5)*Z,Z,Z,-s*(ax==null?.5:ax),-s*(ay==null?.5:ay),s,s);cx.restore()}
function sway(f){return calm?0:Math.sin(t*.9+f.ph+f.x*.006)*.7+Math.sin(t*.43+f.x*.011)*.6}
function stem(f){var p=f.p;if(f.g<=.01)return;var x1=f.x+f.b*.15,y1=G-f.h*f.g*.55;cx.beginPath();cx.moveTo(f.x,G);cx.quadraticCurveTo(x1,y1,p.x,p.y);cx.lineWidth=2;cx.stroke();
f.lv.forEach(function(q,i){var g=ease((f.g-q-.1)*3);if(g<=0||f.k==6&&i)return;var u=1-q,X=u*u*f.x+2*u*q*x1+q*q*p.x,Y=u*u*G+2*u*q*y1+q*q*p.y,sd=i?-f.ls:f.ls;spr(7,X,Y,34*g,sd>0?-.62:-2.52,.06,.5)})}
function head(f){var g=spring((f.g-.55)/.45);if(g<=0)return;var up=f.k==5||f.k==6,lean=Math.atan2(f.p.x-f.x-f.b*.15,f.h*.5);if(N>.01&&!up){var z=ease(N*1.35-f.z*.35),hd=f.ls*.5*z;cx.save();cx.translate(f.p.x,f.p.y);cx.rotate(hd);cx.scale(1-.52*z,1-.12*z);spr(f.k,0,-f.s*.20*z,f.s*Math.min(1.12,g)*(1-.10*z),(f.r+lean*.5)*(1-z),.5,.5);cx.restore();return}
spr(f.k,f.p.x,f.p.y,f.s*Math.min(1.12,g)*(f.k==6?1.25:1),up?lean*.7+(f.k==5?f.ls*.34*N:0):f.r+lean*.5,.5,f.k==5?.66:f.k==6?.86:.5)}
function pick(b){for(var i=0;i<Q.length;i++)if(Q[i].g>.9&&!Q[i].busy)return Q.splice(i,1)[0];var c=F.filter(function(f){return f.g>.99&&!f.busy&&f!=b.last&&f.k!=6});if(!c.length)return null;c.sort(function(p,q){return Math.abs(Math.abs(p.x-b.x)-W*.2)-Math.abs(Math.abs(q.x-b.x)-W*.2)});return c[Math.floor(Math.random()*Math.min(6,c.length))]}
/* two places at the open mouth of the jar, one on each side. a bee takes a free one or goes on drinking */
function mouth(){return G-jar.s*.724}
function claim(){if(jar.full||grown<1)return-1;var k=SL[0]?(SL[1]?-1:1):0;if(k>=0)SL[k]=1;return k}
function place(k,w){var d=k?-1:1;return{x:jar.x-d*(w*.29+jar.s*.05),y:mouth()-w*(k?.36:.30),dir:d}}
function level(){return G-jar.s*.905+jar.s*(.915-.655*jar.l)}
function pour(x,y,v){P.push({x:x+(Math.random()-.5)*2,y:y,vx:0,vy:20,h:1,v:v,l:1})}
function landed(v){if(jar.full)return;jar.n=Math.min(FULL,jar.n+v);rip=1;if(jar.n>=FULL-.01){jar.full=t;tell('A full jar. This one is for you.',9000)}}
function toJar(b){var k=claim();if(k<0)return false;var p=place(k,Z*b.s),d=Math.hypot(p.x-b.x,p.y-b.y);b.slot=k;b.st='carry';b.t=0;b.f=null;b.sx=b.x;b.sy=b.y;b.T=1.3+d/230;b.c1=[b.x+(p.x-b.x)*.25,Math.max(44,b.y-60)];b.c2=[p.x-p.dir*46,Math.max(40,p.y-56)];b.tx=p.x;b.ty=p.y;b.pd=p.dir;return true}
function swap(x){if(window.FLIP)FLIP(cap,x);else cap.textContent=x}
function tell(x,ms){hold=t+ms/1000;swap(x)}
function call(f){var c=B.filter(function(b){return b.st!='wait'&&b.f!=f}).sort(function(p,q){return(p.user?1e4:0)+Math.abs(p.x-f.p.x)-(q.user?1e4:0)-Math.abs(q.x-f.p.x)})[0];if(!c||f.busy){f.v+=40;return}if(c.f)c.f.busy=0;go(c,f);c.user=1}
function plant(x,y){var top=76,h=Math.max(46,Math.min(H-top,G-y)),k=[0,1,2,3,4,5][Math.floor(Math.random()*6)],s={0:54,1:54,2:50,3:62,4:44,5:50}[k]*(W<640?.86:1),f={x:Math.max(18,Math.min(jar.x-jar.s*.6,x)),h:h,k:k,s:s,b:0,r:(Math.random()-.5)*(k<5?6.2:.3),ph:Math.random()*6.3,d:0,v:0,born:t,busy:0,lv:[.28,.52],ls:Math.random()<.5?1:-1,z:1,mine:1,g:0,p:{x:x,y:G}};F.push(f);Q.push(f);var m=F.filter(function(f){return f.mine&&!f.busy});if(m.length>22)F.splice(F.indexOf(m[0]),1);tell(m.length%4==1?'A new one. The bees will find it.':m.length%4==2?'It is yours now.':m.length%4==3?'Look at it grow.':'What a lovely garden.',4200)}
function go(b,f){if(b.slot>=0)SL[b.slot]=0;b.slot=-1;b.user=0;b.st='fly';b.t=0;b.f=f;b.last=f;f.busy=1;b.sx=b.x;b.sy=b.y;b.sa=b.a;b.side=f.p.x>b.x?-1:1;if(f.p.x<70)b.side=1;if(f.p.x>W-70)b.side=-1;var d=Math.hypot(f.p.x-b.x,f.p.y-b.y);b.T=1.5+d/210;b.c1=[b.x+(f.p.x-b.x)*.2,Math.max(54,b.y-50-Math.random()*50)];b.c2=[f.p.x+b.side*70,Math.max(52,f.p.y-64)]}
function seat(b){var f=b.f,r=f.s*(f.k==5?.36:.32);return{x:f.p.x+b.side*(r+9),y:f.p.y-(f.k==5?f.s*.42:r*.95)}}
function say(){if(t<hold)return;li=(li+1)%LINES.length;swap(LINES[li])}
function bee(b,dt,i){b.t+=dt;var fl=1;
if(NT&&(b.st=='wait'||b.st=='sip'||b.st=='fly'&&b.f&&!b.bed)){var q=bed(i);if(q){if(b.f)b.f.busy=0;go(b,q);b.bed=1;if(sky.fast){b.st='nap';b.t=0}}}
if(b.st=='sip'&&b.bed)b.st='nap';
if(!NT)b.bed=0;
if(b.st=='nap'){var s=seat(b);b.x+=(s.x-b.side*6-b.x)*Math.min(1,dt*6);b.y+=(s.y+8+Math.sin(t*1.1+b.ph)*.8-b.y)*Math.min(1,dt*6);b.dir=-b.side;b.a+=(.95-b.a)*Math.min(1,dt*2);return .02}
if(b.st=='wait'){if(grown>=1&&b.t>i*1.1){var n=pick(b);if(n)go(b,n)}}
else if(b.st=='fly'){var u=Math.min(1,b.t/b.T),e=u*u*(3-2*u),q=seat(b),m=1-e,ox=b.x,x=m*m*m*b.sx+3*m*m*e*b.c1[0]+3*m*e*e*b.c2[0]+e*e*e*q.x,y=m*m*m*b.sy+3*m*m*e*b.c1[1]+3*m*e*e*b.c2[1]+e*e*e*q.y,w=Math.sin(Math.PI*u);x+=Math.sin(b.t*5.2+b.ph)*5*w;y+=Math.cos(b.t*6.4+b.ph)*6*w;
b.x=x;b.y=y;if(Math.abs(x-ox)>.25&&u<.86)b.dir=x>ox?1:-1;if(u>=.86)b.dir=-b.side;b.a+=((u>.86?.62:.12)-b.a)*Math.min(1,dt*6);if(i==0&&(b.n=(b.n||0)+dt)>.085){b.n=0;TR.push({x:x-b.dir*16,y:y+4,l:1})}
if(u>=1){b.st='sip';b.t=0;b.T=3+Math.random()*1.6;b.f.v+=46;if(i==0)say()}}
else if(b.st=='sip'){var s=seat(b);b.x=s.x;b.y=s.y+Math.sin(b.t*7)*.6;b.a+=(.72-b.a)*Math.min(1,dt*5);fl=b.t<.35?1:.12;if(Math.random()<dt*2.2)P.push({x:b.f.p.x+(Math.random()-.5)*10,y:b.f.p.y,vx:(Math.random()-.5)*14,l:1});if(b.t>b.T){b.f.v-=60;b.f.busy=0;b.n2=(b.n2||0)+1;if(b.n2>=2&&toJar(b))b.n2=0;else{var nx=pick(b);if(nx)go(b,nx);else b.t=0}}}
else if(b.st=='carry'){var u=Math.min(1,b.t/b.T),e=u*u*(3-2*u),m=1-e,ox=b.x,w=Math.sin(Math.PI*u);b.x=m*m*m*b.sx+3*m*m*e*b.c1[0]+3*m*e*e*b.c2[0]+e*e*e*b.tx+Math.sin(b.t*5.2+b.ph)*5*w;b.y=m*m*m*b.sy+3*m*m*e*b.c1[1]+3*m*e*e*b.c2[1]+e*e*e*b.ty+Math.cos(b.t*6.4+b.ph)*6*w;if(Math.abs(b.x-ox)>.25)b.dir=b.x>ox?1:-1;b.a+=(.12-b.a)*Math.min(1,dt*6);if(u>=1){b.st='pour';b.t=0;b.T=1.9;b.o=0;b.dir=b.pd}}
else if(b.st=='pour'){b.x=b.tx+Math.sin(b.t*3)*.8;b.y=b.ty+Math.sin(b.t*6)*1.4;b.dir=b.pd;b.a+=(.3-b.a)*Math.min(1,dt*6);b.o+=dt;if(b.t>.35&&b.t<1.55&&b.o>.075){b.o=0;pour(b.x+b.dir*Z*b.s*.29,b.y+Z*b.s*.17,1/16)}if(b.t>b.T){SL[b.slot]=0;b.slot=-1;var nx=pick(b);if(nx)go(b,nx);else{b.st='wait';b.t=-1}}}
return fl}
function drawBee(b,fl){var s=Z*b.s,sip=b.st=='sip',pul=sip?1+Math.sin(b.t*7)*.035:1;cx.save();cx.translate(b.x,b.y);cx.scale(b.dir,1);cx.rotate(b.a);
if(sip){var k=ease(b.t/.5)*ease((b.T-b.t)/.4),tx=(b.f.p.x-b.x)*b.dir,ty=b.f.p.y-(b.f.k==5?b.f.s*.12:0)-b.y,ca=Math.cos(-b.a),sa=Math.sin(-b.a),ex=tx*ca-ty*sa,ey=tx*sa+ty*ca,hx=s*.30,hy=s*.05;ex=hx+(ex-hx)*k;ey=hy+(ey-hy)*k;cx.beginPath();cx.moveTo(hx,hy);cx.quadraticCurveTo((hx+ex)/2+s*.05*k,(hy+ey)/2-s*.03*k,ex,ey);cx.lineWidth=1.8;cx.stroke()}
var a=fl>.5?Math.sin(t*62+b.ph)*.55:Math.sin(t*5+b.ph)*.05;[[-.55,.8],[-.12,1]].forEach(function(w,i){cx.save();cx.translate(-s*.03+i*s*.05,-s*.13);cx.rotate(w[0]+a*(i?1:-.8)-(fl>.5?0:.55));cx.globalAlpha=w[1];cx.drawImage(im,4*Z,Z,Z,Z,-s*.34,-s*.63,s*.68,s*.68);cx.restore()});
cx.drawImage(im,3*Z,Z,Z,Z,-s/2*pul,-s/2,s*pul,s);cx.restore()}
var odd=0;function frame(now){raf=0;if(window.SCROLLING&&(odd=(odd+1)%3)){raf=requestAnimationFrame(frame);return}var dt=Math.min(.05,(now-last)/1000||0);last=now;t+=dt;if(see&&grown<1)grown=Math.min(1,grown+dt/3.4);if(calm)grown=1;
cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,W,H);im1=im1||im;if(im2&&im2.naturalWidth)im=N>.5?im2:im1;N+=(NT-N)*(calm?1:1-Math.exp(-dt*1.5));if(Math.abs(NT-N)<.004)N=NT;cx.strokeStyle=N>.5?'#7F93EA':INK;cx.lineCap='round';if(see&&grown<.02)sky.fast=NT;if(grown>=1&&sky.fast&&B.every(function(b){return b.st=='nap'}))sky.fast=0;var e=grown<1?ease(grown)*(W+70)-20:W+50;
cx.beginPath();for(var x=2;x<Math.min(W-2,e);x+=9){var y=G+Math.sin(x*.021)*1.5+Math.sin(x*.057)*.7;x==2?cx.moveTo(x,y):cx.lineTo(x,y)}cx.lineWidth=3.4;cx.stroke();
cx.lineWidth=1.2;cx.globalAlpha=.6;for(x=10;x<Math.min(W-6,e-14);x+=13){var q=Math.sin(x*12.9)*.5+.5,h=6+q*10,l=(Math.sin(x*7.7)*4)+(calm?0:Math.sin(t*1.3+x*.02)*1.4);cx.beginPath();cx.moveTo(x,G);cx.quadraticCurveTo(x+l*.2,G-h*.6,x+l,G-h);cx.stroke()}cx.globalAlpha=1;
F.forEach(function(f){if(f.born<0&&e>f.x+12)f.born=t;f.g=calm?1:f.born<0?0:1-Math.pow(1-Math.min(1,(t-f.born)/1.5),3);f.v+=(-f.d*60-f.v*5.5+(f.busy==2?0:0))*dt;f.d+=f.v*dt;f.p=top(f,sway(f))});
F.forEach(stem);F.forEach(head);
if(calm)jar.l=.6;var ja=calm?1:ease((grown-.86)/.14);if(ja>0){if(jar.full&&t-jar.full>11){jar.full=0;jar.n=0}rip*=Math.exp(-dt*2.2);jar.l+=((calm?.6:jar.n/FULL)-jar.l)*Math.min(1,dt*1.6);var s=jar.s,jx=jar.x-s/2,jy=G-s*.905+(1-ja)*12,lvl=.915-.655*jar.l;cx.globalAlpha=ja;if(jar.l>.01){cx.save();cx.beginPath();cx.moveTo(jx,jy+s);for(var q=0;q<=8;q++)cx.lineTo(jx+s*q/8,jy+s*lvl+(calm?0:Math.sin(t*2+q)*.7+Math.sin(t*13+q*1.7)*1.3*rip));cx.lineTo(jx+s,jy+s);cx.closePath();cx.clip();cx.drawImage(im,0,2*Z,Z,Z,jx+s*.03,jy+s*.012,s*.94,s*.945);cx.restore()}spr(12,jar.x+s*.375,G-s*.17,s*.86,-1.18);cx.drawImage(im,Z,2*Z,Z,Z,jx,jy,s,s);cx.globalAlpha=1}
TR=TR.filter(function(p){p.l-=dt*.38;if(p.l<=0)return 0;cx.globalAlpha=p.l*.55;cx.fillStyle=INK;cx.beginPath();cx.arc(p.x,p.y,1.5,0,7);cx.fill();return 1});P=P.filter(function(p){p.l-=dt*.7;p.x+=p.vx*dt;if(p.h){p.l=1;p.vy+=230*dt;p.y+=p.vy*dt;if(p.y>=Math.min(level(),G-jar.s*.03)){landed(p.v);return 0}cx.globalAlpha=1;cx.fillStyle='#EBA400';cx.beginPath();cx.ellipse(p.x,p.y,1.9,2.7+p.vy*.012,0,0,7);cx.fill();return 1}p.y+=22*dt;if(p.l<=0)return 0;cx.globalAlpha=Math.min(1,p.l*1.5);cx.fillStyle='#E0A200';cx.beginPath();cx.arc(p.x,p.y,1.6,0,7);cx.fill();return 1});cx.globalAlpha=1;
B.forEach(function(b,i){if(calm){var f=F.filter(function(f){return f.k<5&&f.x>W*(.2+i*.28)})[0];b.f=f;b.side=-1;b.dir=1;b.a=.7;b.st='sip';b.t=1;b.T=9;var s=seat(b);b.x=s.x;b.y=s.y;drawBee(b,0);return}
var fl;if(grown<1&&i==0){b.x=e+10;b.y=G-20-Math.abs(Math.sin(t*3.1))*13;b.dir=1;b.a=.06;fl=1;b.t=0}else{if(grown<1){b.t=0;return}fl=bee(b,dt,i)}drawBee(b,fl)});
if(N>.05&&grown>.6)night(dt);if(!calm&&see)raf=requestAnimationFrame(frame)}
/* sleeping bees breathe out a small z. fireflies wander and glow, never more than seven */
function night(dt){if(!calm)B.forEach(function(b,i){if(b.st!='nap'||b.t<1.2)return;for(var k=0;k<2;k++){var u=((t*.22+i*.37+k*.5)%1),o=Math.sin(Math.PI*u)*N;cx.save();cx.globalAlpha=o*.85;cx.fillStyle='#DfE4FF';cx.font='italic 500 '+(11+u*9).toFixed(1)+'px PF,Georgia,serif';cx.fillText('z',b.x+b.side*8+10+Math.sin(u*5+i)*5,b.y-20-u*34);cx.restore()}});
var n=W<640?4:7;while(FF.length<n)FF.push({a:Math.random()*W,b:.2+Math.random()*.6,p:Math.random()*9,q:.5+Math.random()*.6});FF.forEach(function(f){var x=Math.max(18,Math.min(W-18,f.a+Math.sin(t*.21*f.q+f.p)*70+Math.sin(t*.53*f.q+f.p*2)*22)),y=G*f.b+Math.sin(t*.37*f.q+f.p*3)*26,o=calm?.7:Math.pow(Math.max(0,Math.sin(t*1.05*f.q+f.p)),2)*N;if(o<.02)return;var z=cx.createRadialGradient(x,y,0,x,y,15);z.addColorStop(0,'rgba(255,226,130,'+(.85*o).toFixed(3)+')');z.addColorStop(.16,'rgba(255,214,96,'+(.42*o).toFixed(3)+')');z.addColorStop(1,'rgba(255,205,80,0)');cx.fillStyle=z;cx.fillRect(x-15,y-15,30,30)})}
function start(){if(!raf&&ready){last=performance.now();raf=requestAnimationFrame(frame)}}
im.onload=function(){ready=true;lay();start()};
/* the flower picture is fetched and unpacked in the background, once the page is quiet, never during a scroll */
var got=0;function get(){if(got)return;got=1;var old=function(){im.src='v/garden.webp'};if(!window.createImageBitmap||!window.fetch){old();return}
fetch('v/garden.webp').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return createImageBitmap(b)}).then(function(b){im=b;ready=true;if(see){lay();start()}}).catch(old)}
(function(){var q=function(){window.requestIdleCallback?requestIdleCallback(get,{timeout:2500}):setTimeout(get,600)};document.readyState=='complete'?q():addEventListener('load',q)})();
/* the garden lies under the work page, so being on the screen is not enough. it also has to be uncovered */
var isx=false;window.GATE=function(){var v=isx&&window.UNCOVERED!==0;if(v==see)return;see=v;if(see){get();lay();start()}else{cancelAnimationFrame(raf);raf=0}};
var io=new IntersectionObserver(function(E){isx=E[0].isIntersecting;GATE()},{threshold:.3});io.observe(cv);
new IntersectionObserver(function(E,o){if(E[0].isIntersecting){o.disconnect();get()}},{rootMargin:'900px'}).observe(box);
addEventListener('resize',function(){var w=W;lay();if(NT)stars();if(w!=W){grown=1;F.forEach(function(f){f.born=t-9});start()}});cv.addEventListener('click',function(e){if(!ready||grown<1||calm)return;var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,hit=null;if(Math.abs(x-jar.x)<jar.s*.5&&y>G-jar.s*.8){tell(jar.full?'It is all yours.':'Honey takes a while. So does good work.',4200);return}
for(var i=F.length-1;i>=0;i--){var f=F[i],hy=f.p.y-(f.k==5?f.s*.2:f.k==6?f.s*.5:0);if(f.k!=6&&f.g>.8&&Math.hypot(f.p.x-x,hy-y)<Math.max(22,f.s*.5)){hit=f;break}}if(hit){if(NT){hit.v+=26;tell('Shh. This one is sleeping.',3600)}else call(hit)}else{plant(x,y);if(NT)tell('Planted. It will open in the morning.',4200)}});
sky();setInterval(function(){sky();start()},60000);try{fetch('/sky.json').then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&isFinite(j.lat)&&isFinite(j.lon)&&Math.abs(((j.lon-at[1]+540)%360)-180)<45){at=[+j.lat,+j.lon];sky()}}).catch(function(){})}catch(e){}
cv.addEventListener('keydown',function(e){if(e.key!='Enter'&&e.key!=' ')return;e.preventDefault();if(ready&&grown>=1&&!calm)plant(30+Math.random()*(W-160),G-70-Math.random()*(H-150))});
window.GARDEN={claim:claim,place:place,pour:pour,leave:function(k){SL[k]=0},state:function(){return[+grown.toFixed(2),B.map(function(b){return b.st}).join(),cap.textContent,F.length,+jar.n.toFixed(2),SL.join(),P.filter(function(p){return p.h&&Math.abs(p.x-jar.x)>jar.s*.2}).length]},flower:function(i){var f=F[i];return[f.p.x,f.p.y,f.k]}}
})();

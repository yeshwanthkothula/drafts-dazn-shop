/* patches that are sewn thread by thread, in the order the stitches were laid */
(function(){
return;/* the patch is already sewn */
var VS='attribute vec2 a;varying vec2 u;void main(){u=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}';
var FS='precision highp float;uniform sampler2D c,f,o;uniform float t,al;varying vec2 u;void main(){vec4 x=texture2D(c,u,-.5),y=texture2D(f,u);float d=t-texture2D(o,u).r*1.02;float m=smoothstep(0.,.004,d);y*=x.a/max(y.a,.02);'+
'vec3 k=mix(y.rgb,x.rgb,m);k*=1.+.45*m*(1.-smoothstep(.0,.022,d))*step(t,1.05);gl_FragColor=vec4(min(k,vec3(x.a)),x.a)*al;}';
function Sew(box,cv,list,opt){var gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return;var P=gl.createProgram(),bad=0;[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(function(s){var o=gl.createShader(s[0]);gl.shaderSource(o,s[1]);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){bad=1;window.console&&console.warn(gl.getShaderInfoLog(o))}gl.attachShader(P,o)});if(bad)return;gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);var A=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(A);gl.vertexAttribPointer(A,2,gl.FLOAT,false,0,0);['c','f','o'].forEach(function(n,i){gl.uniform1i(gl.getUniformLocation(P,n),i)});var ut=gl.getUniformLocation(P,'t'),ua=gl.getUniformLocation(P,'al'),ax=gl.getExtension('EXT_texture_filter_anisotropic');
var T=[],cur=0,st='wait',t0=0,raf=0,see=0,D=Math.min(2,window.devicePixelRatio||1);
function tex(s,mip,cb){var im=new Image();im.onload=function(){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mip);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)}catch(e){box.classList.remove('sewing');return}
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);cb(t)};im.onerror=function(){box.classList.remove('sewing')};im.src=s}
function load(i,cb){if(T[i]){cb&&cb();return}var q=T[i]={n:3},n=list[i].n,ok=function(k){return function(t){q[k]=t;if(!--q.n&&cb)cb()}};tex('v/'+n+'.webp',true,ok('c'));tex('v/'+n+'f.webp',true,ok('f'));tex('v/'+n+'o.png',false,ok('o'))}
function paint(t,al){var it=list[cur],w=box.clientWidth,h=box.clientHeight,W=Math.min(w,h*it.a),H=W/it.a;cv.style.width=W+'px';cv.style.height=H+'px';var pw=Math.round(W*D),ph=Math.round(H*D);if(cv.width!=pw||cv.height!=ph){cv.width=pw;cv.height=ph}gl.viewport(0,0,pw,ph);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
['c','f','o'].forEach(function(k,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[cur][k])});gl.uniform1f(ut,t);gl.uniform1f(ua,al);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
var SEW=opt.sew,HOLD=opt.hold,OUT=1300,FADE=380;
function to(s,now){st=s;t0=now}
function tick(now){raf=0;if(!see)return;var d=now-t0;
 if(st=='in'){paint(-.01,Math.min(1,d/FADE));if(d>FADE+250)to('sew',now)}
 else if(st=='sew'){paint(d/SEW*1.06,1);if(d>SEW){if(!opt.hold){paint(2,1);return}to('hold',now);load((cur+1)%list.length)}}
 else if(st=='hold'){if(d<60)paint(2,1);if(d>HOLD&&T[(cur+1)%list.length]&&!T[(cur+1)%list.length].n)to('out',now);else{raf=setTimeout(function(){raf=requestAnimationFrame(tick)},120);return}}
 else if(st=='out'){var k=1-d/OUT;paint(k*k*(3-2*k)*1.06,1);if(d>OUT)to('gone',now)}
 else if(st=='gone'){paint(-.01,Math.max(0,1-d/FADE));if(d>FADE){cur=(cur+1)%list.length;box.setAttribute('aria-label',list[cur].t);to('in',now)}}
 raf=requestAnimationFrame(tick)}
function wake(){if(raf||st=='wait')return;var n=performance.now();if(box._p){t0+=n-box._p;box._p=0}raf=requestAnimationFrame(tick)}
load(0,function(){box.classList.add('on');if(st=='wait')to('in',performance.now());wake()});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!see){see=1;wake()}else if(!v&&see){see=0;box._p=performance.now();cancelAnimationFrame(raf);clearTimeout(raf);raf=0}},{threshold:.15}).observe(box);else{see=1;wake()}
addEventListener('resize',function(){if(T[cur]&&!T[cur].n&&(st=='hold'||(st=='sew'&&!opt.hold&&performance.now()-t0>SEW)))paint(2,1)});return{state:function(){return[cur,st]}}}
var h=document.querySelector('.pt'),c=document.createElement('canvas');c.setAttribute('aria-hidden','true');h.appendChild(c);h.classList.add('sewing');0;Sew(h,c,[{n:'patch-logo',a:.7901}],{sew:3000,hold:0})||h.classList.remove('sewing')
})();

(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,70827,e=>{"use strict";var t=e.i(43476),a=e.i(71645),i=e.i(89042),n=e.i(97209),r=e.i(1844),o=e.i(14532);let l=`precision mediump float;
uniform vec2 uRes; uniform vec2 uWin; uniform vec2 uMouse; uniform float uEl,uH,uNight,uCell,uLamp,uStrength,uRot,uScale;
float uW;
float lattice(vec2 q){
  vec2 f=fract(q)-.5; float d=length(f);
  vec2 c=abs(fract(q)-.5)-.5; float dd=abs(c.x)+abs(c.y);
  return max(1.-smoothstep(.36-uW,.36+uW,d), 1.-smoothstep(.13-uW,.13+uW,dd));
}
float archWindow(vec2 w){
  float top=smoothstep(1.02,.9,length(vec2(w.x,max(w.y,0.)*1.1)));
  float body=smoothstep(1.,.86,abs(w.x))*smoothstep(-1.,-.82,w.y);
  return w.y>0.?top*smoothstep(1.,.86,abs(w.x)):body;
}
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){
  vec2 px=gl_FragCoord.xy; vec2 uv=px/uRes;
  float sEl=max(sin(uEl),0.);
  vec2 c=vec2(uWin.x-.24*sin(uH),uWin.y+.16*(1.-sEl))*uRes;
  vec2 p=(px-c)/uCell;
  vec2 dir=normalize(vec2(sin(uH)*1.2,-.55-.6*sEl));
  float stretch=mix(1.9,1.05,sEl);
  vec2 q=p-dir*dot(p,dir)*(1.-1./stretch);
  uW=mix(.11,.025,sEl)+.02;
  float l=lattice(q)*archWindow(q/vec2(3.3,4.6));
  vec3 lightCol=mix(vec3(1.,.86,.66),vec3(1.,.98,.93),smoothstep(.05,.6,sEl));
  float shade=mix(.93,.95,sEl);
  vec3 dayOut=mix(vec3(shade)*vec3(.97,.95,.93),lightCol,l*uStrength);
  dayOut*=mix(1.,.94,smoothstep(.2,1.,length(uv-.5)));
  dayOut+=(hash(px)-.5)*.02;
  vec2 pn=(px-uWin*uRes)/uCell; float cr=cos(uRot),sr=sin(uRot); pn=mat2(cr,-sr,sr,cr)*pn; uW=.06;
  float glow=lattice(pn)*archWindow(pn/vec2(3.3,4.6));
  vec3 nightOut=vec3(1.,.68,.32)*glow*.34+vec3(1.,.6,.25)*.07*smoothstep(.55,0.,length(uv-uWin));
  // The cursor lamp, matched to the site-wide one in Cursor.tsx: 44 px lattice fixed to the wall, a 260 px pool,
  // full strength to 55% of the radius then fading out. Shadow by day, warm light after dark (15 Nov 2026).
  float r=length(px-uMouse)/(260.*uScale); uW=.03;
  float pat=lattice(px/(44.*uScale));
  float wd=uLamp*(r<.55?mix(.11,.05,r/.55):mix(.05,0.,clamp((r-.55)/.45,0.,1.)));
  float wn=uLamp*(r<.55?mix(.32,.12,r/.55):mix(.12,0.,clamp((r-.55)/.45,0.,1.)));
  dayOut=mix(dayOut,vec3(.231,.165,.071),wd*pat);
  nightOut=mix(nightOut,vec3(1.,.70,.35),wn*pat)+vec3(1.,.67,.31)*.10*uLamp*max(0.,1.-r);
  gl_FragColor=vec4(mix(dayOut,nightOut,uNight),1.);
}`;e.s(["default",0,function({mode:e="day",desktopOnly:u=!1}){let s=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=s.current,a=t.parentElement;if(u&&matchMedia("(max-width: 899px), (pointer: coarse)").matches)return;let o=new Date,c=(0,n.C)(o,i.t.lat,i.t.lng,i.t.tz),h=(0,n.B)(o,i.t.lng,i.t.tz),m=c.sunrise+.5,d=c.maghrib-.5,f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=matchMedia("(max-width: 760px)").matches,v=matchMedia("(pointer: fine)").matches,g=t.getContext("webgl",{premultipliedAlpha:!1,antialias:!1,alpha:!0});if(!g)return;let x=(e,t)=>{let a=g.createShader(e);return g.shaderSource(a,t),g.compileShader(a),a},y=g.createProgram();g.attachShader(y,x(g.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}")),g.attachShader(y,x(g.FRAGMENT_SHADER,l)),g.linkProgram(y);let w=()=>{},E=!1,R=0,b=g.getExtension("KHR_parallel_shader_compile"),A=()=>{let o,l,u,s,c,x,R,b,A,M,S,O,W,L,C,H,_,F,T,q,P,B;E||(g.useProgram(y),g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer()),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW),o=g.getAttribLocation(y,"p"),g.enableVertexAttribArray(o),g.vertexAttribPointer(o,2,g.FLOAT,!1,0,0),l=Object.fromEntries(["uRes","uWin","uMouse","uEl","uH","uNight","uCell","uLamp","uStrength","uRot","uScale"].map(e=>[e,g.getUniformLocation(y,e)])),u=1,s=m,c=0,x=!0,R=!1,b={x:-9999,y:-9999,on:!1},A={x:-9999,y:-9999},M=()=>{},S=()=>{u=Math.min(devicePixelRatio,1.5)*(p?.5:.6);let e=Math.round(a.clientWidth*u),i=Math.round(a.clientHeight*u);(e!==t.width||i!==t.height)&&(t.width=e,t.height=i,g.viewport(0,0,t.width,t.height),x=!0,M())},O=0,W=0,L=0,C=!0,H=()=>{let o;c=0;let v=m+(d-m)*(O=Math.min(1,Math.max(0,(innerHeight-(o=a.getBoundingClientRect()).top)/(innerHeight+o.height))));C&&(s=v,W=O,C=!1),s=f?v:s+(v-s)*.2,W=f?O:W+(O-W)*.2;let y=a.clientHeight;L=!L||f?y:L+(y-L)*.12;let w=(0,n.H)(s,i.t.lat,h),E="night"===e||(0,r.d)()?1:0;g.uniform2f(l.uRes,t.width,t.height);let M="night"===e?p?.92:.84:(p?.95:.9)-W*(p?.35:.5),S="night"===e?.62-.12*W:.5+(W-.5)*.2;g.uniform2f(l.uWin,E?M:p?.92:.84,1-(1-S)*L/y),g.uniform1f(l.uRot,E?(W-.5)*.35:0),g.uniform1f(l.uStrength,p?.5:.62),g.uniform1f(l.uEl,w.el),g.uniform1f(l.uH,Math.max(-1.4,Math.min(1.4,w.H))),g.uniform1f(l.uNight,E),A.x<-9e3?(A.x=b.x,A.y=b.y):(A.x+=(b.x-A.x)*.08,A.y+=(b.y-A.y)*.08),g.uniform2f(l.uMouse,A.x*u,(a.clientHeight-A.y)*u),g.uniform1f(l.uScale,u),g.uniform1f(l.uLamp,+!!b.on),g.uniform1f(l.uCell,Math.max(30,Math.min(innerWidth,1500)*(p?.08:.045))*u),g.drawArrays(g.TRIANGLES,0,3),R&&(Math.abs(v-s)>.002||Math.abs(O-W)>5e-4||Math.abs(y-L)>.5||b.on&&Math.abs(b.x-A.x)+Math.abs(b.y-A.y)>.5||x)&&(x=!1,c=requestAnimationFrame(H))},_=()=>{R&&!c&&(c=requestAnimationFrame(H))},M=()=>{R&&(c&&(cancelAnimationFrame(c),c=0),H())},(F=new IntersectionObserver(([e])=>{let t=R;(R=e.isIntersecting)&&(t||(C=!0),x=!0,_())},{rootMargin:"400px 0px"})).observe(a),(T=new ResizeObserver(()=>{S(),_()})).observe(a),q=e=>{let t=a.getBoundingClientRect();b.x=e.clientX-t.left,b.y=e.clientY-t.top,b.on||(A.x=b.x,A.y=b.y),b.on=!0,x=!0,_()},P=()=>{b.on=!1,x=!0,_()},v&&!f&&(a.addEventListener("pointermove",q,{passive:!0}),a.addEventListener("pointerleave",P)),addEventListener("qa:theme",B=()=>{x=!0,_()}),addEventListener("scroll",_,{passive:!0}),S(),w=()=>{F.disconnect(),T.disconnect(),removeEventListener("scroll",_),a.removeEventListener("pointermove",q),a.removeEventListener("pointerleave",P),removeEventListener("qa:theme",B),c&&cancelAnimationFrame(c)})};if(b){let e=()=>{E||(g.getProgramParameter(y,b.COMPLETION_STATUS_KHR)?A():R=requestAnimationFrame(e))};e()}else A();return()=>{E=!0,cancelAnimationFrame(R),w()}},[e]),(0,t.jsx)("canvas",{ref:s,className:`${o.default.light} ${"night"===e?o.default.night:""} ${u?o.default.desktopOnly:""}`,"aria-hidden":"true"})}])},14532,e=>{e.v({desktopOnly:"haYyIG_desktopOnly",light:"haYyIG_light",night:"haYyIG_night"})}]);
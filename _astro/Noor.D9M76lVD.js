import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.DCcXTWyA.js";import{f as n}from"./site.ByRO0KJn.js";import{a as r,o as i,s as a}from"./prayer.htz7iPz-.js";import{n as o}from"./theme.C6zH65wg.js";import{t as s}from"./jsx-runtime.DeJmsdMv.js";var c=e(t()),l={light:`qvojG__light`,night:`q9_w3C_night`,desktopOnly:`qv1cb3_desktopOnly`},u=s(),d=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,f=`precision mediump float;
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
}`;function p({mode:e=`day`,desktopOnly:t=!1}){let s=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let c=s.current,l=c.parentElement;if(t&&matchMedia(`(max-width: 899px), (pointer: coarse)`).matches)return;let u=new Date,p=r(u,n.lat,n.lng,n.tz),m=i(u,n.lng,n.tz),h=p.sunrise+.5,g=p.maghrib-.5,_=matchMedia(`(prefers-reduced-motion: reduce)`).matches,v=matchMedia(`(max-width: 760px)`).matches,y=matchMedia(`(pointer: fine)`).matches,b=c.getContext(`webgl`,{premultipliedAlpha:!1,antialias:!1,alpha:!0});if(!b)return;let x=(e,t)=>{let n=b.createShader(e);return b.shaderSource(n,t),b.compileShader(n),n},S=b.createProgram();b.attachShader(S,x(b.VERTEX_SHADER,d)),b.attachShader(S,x(b.FRAGMENT_SHADER,f)),b.linkProgram(S);let C=()=>{b.useProgram(S),b.bindBuffer(b.ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),b.STATIC_DRAW);let t=b.getAttribLocation(S,`p`);b.enableVertexAttribArray(t),b.vertexAttribPointer(t,2,b.FLOAT,!1,0,0);let r=Object.fromEntries([`uRes`,`uWin`,`uMouse`,`uEl`,`uH`,`uNight`,`uCell`,`uLamp`,`uStrength`,`uRot`,`uScale`].map(e=>[e,b.getUniformLocation(S,e)])),i=1,s=h,u=0,d=!0,f=!1,p={x:-9999,y:-9999,on:!1},x={x:-9999,y:-9999},C=()=>e===`night`||o()?1:0,w=()=>{},T=()=>{i=Math.min(devicePixelRatio,1.5)*(v?.5:.6);let e=Math.round(l.clientWidth*i),t=Math.round(l.clientHeight*i);(e!==c.width||t!==c.height)&&(c.width=e,c.height=t,b.viewport(0,0,c.width,c.height),d=!0,w())},E=0,D=0,O=0,k=()=>{let e=l.getBoundingClientRect();return E=Math.min(1,Math.max(0,(innerHeight-e.top)/(innerHeight+e.height))),h+(g-h)*E},A=!0,j=()=>{u=0;let t=k();A&&=(s=t,D=E,!1),s=_?t:s+(t-s)*.2,D=_?E:D+(E-D)*.2;let o=l.clientHeight;O=!O||_?o:O+(o-O)*.12;let h=a(s,n.lat,m),g=C();b.uniform2f(r.uRes,c.width,c.height);let y=e===`night`?v?.92:.84:(v?.95:.9)-D*(v?.35:.5),S=e===`night`?.62-D*.12:.5+(D-.5)*.2;b.uniform2f(r.uWin,g?y:v?.92:.84,1-(1-S)*O/o),b.uniform1f(r.uRot,g?(D-.5)*.35:0),b.uniform1f(r.uStrength,v?.5:.62),b.uniform1f(r.uEl,h.el),b.uniform1f(r.uH,Math.max(-1.4,Math.min(1.4,h.H))),b.uniform1f(r.uNight,g),x.x<-9e3?(x.x=p.x,x.y=p.y):(x.x+=(p.x-x.x)*.08,x.y+=(p.y-x.y)*.08),b.uniform2f(r.uMouse,x.x*i,(l.clientHeight-x.y)*i),b.uniform1f(r.uScale,i),b.uniform1f(r.uLamp,+!!p.on),b.uniform1f(r.uCell,Math.max(30,Math.min(innerWidth,1500)*(v?.08:.045))*i),b.drawArrays(b.TRIANGLES,0,3),f&&(Math.abs(t-s)>.002||Math.abs(E-D)>5e-4||Math.abs(o-O)>.5||p.on&&Math.abs(p.x-x.x)+Math.abs(p.y-x.y)>.5||d)&&(d=!1,u=requestAnimationFrame(j))},M=()=>{f&&!u&&(u=requestAnimationFrame(j))};w=()=>{f&&(u&&=(cancelAnimationFrame(u),0),j())};let N=new IntersectionObserver(([e])=>{let t=f;f=e.isIntersecting,f&&(t||(A=!0),d=!0,M())},{rootMargin:`400px 0px`});N.observe(l);let P=new ResizeObserver(()=>{T(),M()});P.observe(l);let F=e=>{let t=l.getBoundingClientRect();p.x=e.clientX-t.left,p.y=e.clientY-t.top,p.on||(x.x=p.x,x.y=p.y),p.on=!0,d=!0,M()},I=()=>{p.on=!1,d=!0,M()};y&&!_&&(l.addEventListener(`pointermove`,F,{passive:!0}),l.addEventListener(`pointerleave`,I));let L=()=>{d=!0,M()};return addEventListener(`qa:theme`,L),addEventListener(`scroll`,M,{passive:!0}),T(),()=>{N.disconnect(),P.disconnect(),removeEventListener(`scroll`,M),l.removeEventListener(`pointermove`,F),l.removeEventListener(`pointerleave`,I),removeEventListener(`qa:theme`,L),u&&cancelAnimationFrame(u)}},w=()=>{},T=!1,E=0,D=b.getExtension(`KHR_parallel_shader_compile`),O=()=>{T||(w=C())};if(D){let e=()=>{T||(b.getProgramParameter(S,D.COMPLETION_STATUS_KHR)?O():E=requestAnimationFrame(e))};e()}else O();return()=>{T=!0,cancelAnimationFrame(E),w()}},[e]),(0,u.jsx)(`canvas`,{ref:s,className:`${l.light} ${e===`night`?l.night:``} ${t?l.desktopOnly:``}`,"aria-hidden":`true`})}export{p as default};
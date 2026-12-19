import{A as e,E as t,T as n,_ as r,a as i,i as a,k as o,n as s,u as c,v as l,x as u,y as d}from"./three.module.B1yWyb5m.js";import{t as f}from"./index.astro_astro_type_script_index_0_lang.Cps24PD-.js";function p(e,t,n,r,i){let a=e.querySelector(`[data-stage]`),o=new s({antialias:!0,alpha:!0,powerPreference:`low-power`});o.setPixelRatio(Math.min(devicePixelRatio,1.5)),a.prepend(o.domElement);let c=()=>{let e=a.clientWidth,n=a.clientHeight;o.setSize(e,n,!1),t instanceof l&&(t.aspect=e/n,t.updateProjectionMatrix()),i?.(e,n),u||m(performance.now())},u=!1,d=0,p=!1,m=e=>{r(e/1e3),o.render(n,t)},h=e=>{m(e),d=requestAnimationFrame(h)},g=()=>{let e=p&&!f()&&!document.hidden;e&&!u&&(u=!0,d=requestAnimationFrame(h)),!e&&u&&(u=!1,cancelAnimationFrame(d),m(f()?1e4:performance.now()))};return new ResizeObserver(c).observe(a),new IntersectionObserver(([e])=>{p=e.isIntersecting,g()}).observe(a),addEventListener(`ds-calm`,g),document.addEventListener(`visibilitychange`,g),c(),m(f()?1e4:0),{host:a,renderer:o}}var m=(e,t)=>{e.addEventListener(`pointermove`,n=>{let r=e.getBoundingClientRect();t((n.clientX-r.left)/r.width*2-1,-((n.clientY-r.top)/r.height*2-1))}),e.addEventListener(`pointerleave`,()=>t(0,0))};function h(e){let r=new n,o=new l(60,1,.1,100),s=matchMedia(`(max-width: 700px)`).matches?2500:5e3,c=new Float32Array(s*3),d=new Float32Array(s),f=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.random()*2-1,n=Math.random()*Math.PI*2,r=20+Math.random()*30,i=Math.sqrt(1-t*t);c.set([r*i*Math.cos(n),r*t*.6+6,r*i*Math.sin(n)],e*3),d[e]=Math.random()*100,f[e]=Math.random()<.03?3.2:.6+Math.random()*1.4}let h=new i;h.setAttribute(`position`,new a(c,3)),h.setAttribute(`seed`,new a(d,1)),h.setAttribute(`size`,new a(f,1));let g=new t({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0},px:{value:Math.min(devicePixelRatio,1.5)}},vertexShader:`attribute float seed; attribute float size; uniform float t; uniform float px; varying float a; varying float warm;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv;
        a = .55 + .45*sin(t*1.3 + seed); warm = fract(seed*.37);
        gl_PointSize = size * px * (38. / -mv.z) * (.8 + .2*a); }`,fragmentShader:`varying float a; varying float warm; void main(){ float d = length(gl_PointCoord-.5); float c = smoothstep(.5,0.,d); c*=c;
      vec3 col = mix(vec3(.85,.9,1.), vec3(1.,.82,.55), step(.8,warm)); gl_FragColor = vec4(col, c*a); }`}),_=new u(h,g);r.add(_);let v=0,y=0,b=0,x=0,{host:S}=p(e,o,r,e=>{b+=(v-b)*.04,x+=(y-x)*.04,_.rotation.y=e*.012+b*.15,_.rotation.x=x*.08,g.uniforms.t.value=e});S.classList.add(`sky-bg`),m(S,(e,t)=>{v=e,y=t})}function g(e){let i=new n,a=new r(-1,1,1,-1,0,1),s={t:{value:0},res:{value:new o(1,1)},m:{value:new o(.2,.1)}},l=new t({uniforms:s,vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:`precision highp float; varying vec2 v; uniform float t; uniform vec2 res; uniform vec2 m;
      float box(vec2 p, float b){ vec2 d = abs(p)-b; return length(max(d,0.)) + min(max(d.x,d.y),0.); }
      vec2 rot(vec2 p, float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c)*p; }
      float star(vec2 p, float r){ return min(box(p,r), box(rot(p,.7853982),r)); }
      void main(){
        vec2 q = (v - .5) * vec2(res.x/res.y, 1.);
        float scale = 4.2; vec2 p = q*scale; vec2 cell = fract(p) - .5; vec2 cell2 = fract(p + .5) - .5;
        float w = .022;
        float s1 = abs(star(cell, .24)) - w;          // the star
        float s2 = abs(box(rot(cell2,.7853982), .2)) - w; // the small squares between stars
        float s3 = abs(abs(cell.x)+abs(cell.y)-.5) - w*.8; // the lines that tie them together
        float lat = min(min(s1,s2),s3);
        float solid = smoothstep(.006, -.006, lat);
        // warm light behind the screen, drifting, pulled toward the pointer
        vec2 L = vec2(.35 + sin(t*.17)*.3, .12 + cos(t*.13)*.2) + m*.3;
        float d = length(q - L);
        vec3 sun = vec3(1.,.66,.34)*1.5*exp(-d*d*3.5) + vec3(.9,.42,.25)*.3*exp(-d*2.);
        vec3 sky = mix(vec3(.05,.04,.09), vec3(.16,.09,.16), smoothstep(-.6,.6,q.y));
        vec3 behind = sky + sun;
        // the lattice: stone in shadow, lit on the edge that faces the light
        float rim = smoothstep(.03,0.,abs(lat+.012)) * clamp(1.2 - d, 0., 1.);
        vec3 stone = vec3(.035,.028,.024) + vec3(1.,.62,.3)*rim*.7;
        vec3 col = mix(behind, stone, solid);
        col = col / (1. + .25*col); col *= 1. - .35*length(v-.5); // soft highlights, vignette
        gl_FragColor = vec4(pow(col, vec3(.95)), 1.);
      }`});i.add(new c(new d(2,2),l));let u=.2,f=.1,h=u,g=f,{host:_}=p(e,a,i,e=>{u+=(h-u)*.05,f+=(g-f)*.05,s.t.value=e,s.m.value.set(u,f)},(e,t)=>s.res.value.set(e,t));m(_,(e,t)=>{h=e,g=t})}async function _(r){let s=`فَذَكِّرْ بِالْقُرْآنِ مَن يَخَافُ وَعِيدِ`;await document.fonts.load(`120px "Scheherazade New"`,s).catch(()=>{}),r.querySelector(`[data-stage]`);let c=2e3,d=document.createElement(`canvas`);d.width=c,d.height=380;let h=d.getContext(`2d`);h.fillStyle=`#fff`,h.textAlign=`center`,h.textBaseline=`middle`,h.direction=`rtl`,h.font=`140px "Scheherazade New", serif`,h.fillText(s,c/2,200);let g=h.getImageData(0,0,c,380).data,_=[],v=matchMedia(`(max-width: 700px)`).matches?5:3;for(let e=0;e<380;e+=v)for(let t=0;t<c;t+=v)g[(e*c+t)*4+3]>128&&_.push((t-c/2)/110,-(e-190)/110);let y=_.length/2,b=new Float32Array(y*3),x=new Float32Array(y*3),S=new Float32Array(y);for(let e=0;e<y;e++){b.set([_[e*2],_[e*2+1],0],e*3);let t=Math.random()*Math.PI*2,n=4+Math.random()*8;x.set([Math.cos(t)*n,Math.sin(t)*n*.6,(Math.random()-.5)*6],e*3),S[e]=Math.random()}let C=new i;C.setAttribute(`position`,new a(b,3)),C.setAttribute(`from`,new a(x,3)),C.setAttribute(`seed`,new a(S,1));let w={p:{value:0},t:{value:0},m:{value:new o(99,99)},px:{value:Math.min(devicePixelRatio,1.5)}},T=new t({uniforms:w,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 from; attribute float seed; uniform float p; uniform float t; uniform vec2 m; uniform float px; varying float a;
      void main(){
        float k = clamp((p - seed*.45)/.55, 0., 1.); k = 1. - pow(1.-k, 3.);
        vec3 pos = mix(from, position, k);
        pos.xy += vec2(sin(t*.8+seed*40.), cos(t*.7+seed*30.)) * .012;
        vec2 d = pos.xy - m; float f = exp(-dot(d,d)*3.); pos.xy += normalize(d+1e-4) * f * .6; pos.z += f;
        vec4 mv = modelViewMatrix*vec4(pos,1.); gl_Position = projectionMatrix*mv;
        a = mix(.25, 1., k) * (.75 + .25*sin(t*2.+seed*60.));
        gl_PointSize = px * (2.8 + 2.*f) * (9./-mv.z); }`,fragmentShader:`varying float a; void main(){ float d = length(gl_PointCoord-.5); float c = smoothstep(.5,.0,d);
      gl_FragColor = vec4(vec3(1.,.8,.45)*1.1, c*a); }`});e:{let t=new n,i=new l(40,1,.1,100);i.position.z=9;let a=new u(C,T);t.add(a);let o=-1,s=99,c=99,d=p(r,i,t,e=>{f()?(w.p.value=1.45,w.t.value=0):(o<0&&(o=e),w.p.value=Math.min(1.45,(e-o)/2.6),w.t.value=e,w.m.value.set(s,c))},(e,t)=>{let n=16.5/(2*Math.tan(20*Math.PI/180)*(e/t));i.position.z=Math.max(9,n)});m(d.host,(t,n)=>{if(t===0&&n===0){s=c=99;return}let r=new e(t,n,.5).unproject(i).sub(i.position).normalize(),a=-i.position.z/r.z;s=i.position.x+r.x*a,c=i.position.y+r.y*a}),d.host.classList.add(`sky-bg`);break e}}export{_ as dust,g as jali,h as sky};
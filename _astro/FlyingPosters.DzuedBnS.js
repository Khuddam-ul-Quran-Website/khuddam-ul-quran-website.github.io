import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.DCcXTWyA.js";import{t as n}from"./jsx-runtime.DeJmsdMv.js";var r=e(t(),1),i=n(),a=`#version 300 es
in vec2 aPosition;
in vec4 aPoster;
uniform mat4 uProjection;
uniform float uCamera;
uniform vec2 uPoster;
uniform float uDepth;
uniform float uSpacing;
uniform float uLoop;
uniform float uColumnGap;
uniform float uColumns;
uniform float uScroll;
uniform float uAlternate;
uniform float uViewHeight;
uniform float uRotation;
uniform float uDistortion;
uniform vec3 uAxis;
uniform float uLean;
out vec2 vUv;
out float vItem;
out float vFacing;
out float vScreenY;

mat4 rotationMatrix(vec3 axis, float angle) {
  axis = normalize(axis);
  float s = sin(angle);
  float c = cos(angle);
  float oc = 1.0 - c;
  return mat4(
    oc * axis.x * axis.x + c, oc * axis.x * axis.y - axis.z * s, oc * axis.z * axis.x + axis.y * s, 0.0,
    oc * axis.x * axis.y + axis.z * s, oc * axis.y * axis.y + c, oc * axis.y * axis.z - axis.x * s, 0.0,
    oc * axis.z * axis.x - axis.y * s, oc * axis.y * axis.z + axis.x * s, oc * axis.z * axis.z + c, 0.0,
    0.0, 0.0, 0.0, 1.0
  );
}

vec3 rotate(vec3 v, vec3 axis, float angle) {
  return (rotationMatrix(axis, angle) * vec4(v, 1.0)).xyz;
}

float qinticInOut(float t) {
  return t < 0.5 ? 16.0 * pow(t, 5.0) : -0.5 * abs(pow(2.0 * t - 2.0, 5.0)) + 1.0;
}

void main() {
  float column = aPoster.x;
  float direction = uAlternate > 0.5 && mod(column, 2.0) > 0.5 ? -1.0 : 1.0;
  float base = -uLoop * 0.5 + (aPoster.y + 0.5) * uSpacing + column * 0.41 * uSpacing;
  float y = mod(base - uScroll * direction + uLoop * 0.5, uLoop) - uLoop * 0.5;
  float x = (column - (uColumns - 1.0) * 0.5) * uColumnGap;
  float position = 5.0 + (y + uViewHeight) / (2.0 * uViewHeight) * 10.0;
  float offset = (dot(vec2(1.0, 1.0), aPosition) + 0.25) / 0.5;
  float progress = clamp(
    (clamp(position * 0.05, 0.0, 1.0) - 0.01 * uDistortion * offset) / (1.0 - 0.01 * uDistortion),
    0.0,
    2.0
  );
  float angle = qinticInOut(progress) * uRotation;
  vec3 local = rotate(vec3(aPosition, 0.0), uAxis, angle);
  vec3 normal = rotate(vec3(0.0, 0.0, 1.0), uAxis, angle);
  local = rotate(local * vec3(uPoster, uDepth), vec3(1.0, 0.0, 0.0), uLean * direction);
  normal = rotate(normal, vec3(1.0, 0.0, 0.0), uLean * direction);
  vec3 world = local + vec3(x, y, 0.0);
  gl_Position = uProjection * vec4(world.xy, world.z - uCamera, 1.0);
  vUv = aPosition + 0.5;
  vItem = aPoster.z;
  vFacing = normal.z;
  vScreenY = gl_Position.y / gl_Position.w;
}`,o=`#version 300 es
precision highp float;
uniform sampler2D uAtlas;
uniform float uCells;
uniform float uInset;
uniform vec2 uPoster;
uniform float uRadius;
uniform float uFade;
uniform float uShading;
uniform float uReveal;
in vec2 vUv;
in float vItem;
in float vFacing;
in float vScreenY;
out vec4 outColor;

void main() {
  vec2 p = (vUv - 0.5) * uPoster;
  float r = min(uRadius, 0.5 * min(uPoster.x, uPoster.y));
  vec2 q = abs(p) - (0.5 * uPoster - r);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float aa = max(fwidth(d), 0.0001);
  float mask = r > 0.0 ? 1.0 - smoothstep(-aa, aa, d) : 1.0;
  vec2 cell = vec2(mod(vItem, uCells), floor(vItem / uCells));
  vec2 local = vec2(vUv.x, 1.0 - vUv.y);
  vec4 sampled = texture(uAtlas, (cell + uInset + local * (1.0 - 2.0 * uInset)) / uCells);
  vec3 color = sampled.rgb;
  color *= mix(1.0, 0.4 + 0.6 * abs(vFacing), uShading);
  float t = clamp((1.0 - abs(vScreenY)) / max(uFade, 0.0001), 0.0, 1.0);
  float fade = uFade > 0.0 ? t * t * t * (t * (t * 6.0 - 15.0) + 10.0) : 1.0;
  float alpha = sampled.a * mask * fade * uReveal;
  if (alpha < 0.002) discard;
  outColor = vec4(color * alpha, alpha);
}`,s={vertical:[0,1,0],horizontal:[1,0,0],diagonal:[1,1,0]},c=45*Math.PI/180,l=20,u=100,d=1,f=(e,t,n)=>Math.min(n,Math.max(t,e)),p=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},m=e=>typeof e==`string`?{image:e}:e||{image:``},h=({items:e=[],planeWidth:t=320,planeHeight:n=320,distortion:h=3,scrollEase:g=.01,cameraFov:_=45,cameraZ:v=20,gap:y,columns:b=1,columnGap:x=40,alternate:S=!0,radius:C=0,rotation:w=180,axis:T=`vertical`,speed:E=0,lean:D=0,fade:O=0,shading:k=0,wheel:A=!0,drag:j=!0,pageScroll:M=0,onItemClick:N,className:P=``,style:F})=>{let I=(0,r.useRef)(null),L=(0,r.useRef)(null),R=(0,r.useRef)(null),z={planeWidth:Math.max(10,t),planeHeight:Math.max(10,n),distortion:f(h,0,50),scrollEase:f(g,.001,1),cameraFov:f(_,10,120),cameraZ:Math.max(1,v),gap:y,columns:f(Math.round(b),1,8),columnGap:Math.max(0,x),alternate:S,radius:Math.max(0,C),rotation:w,axis:s[T]?T:`vertical`,speed:E,lean:f(D,0,2),fade:f(O,0,1),shading:f(k,0,1),wheel:A,drag:j,pageScroll:M},B=(0,r.useRef)(z);B.current=z;let V=(0,r.useRef)(e);V.current=e;let H=(0,r.useRef)(N);return H.current=N,(0,r.useEffect)(()=>{let e=I.current,t=L.current,n=t?.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!0});if(!e||!t||!n)return;let r=p(n,n.VERTEX_SHADER,a),i=p(n,n.FRAGMENT_SHADER,o),h=n.createProgram();if(!r||!i||!h||(n.attachShader(h,r),n.attachShader(h,i),n.linkProgram(h),!n.getProgramParameter(h,n.LINK_STATUS)))return;n.useProgram(h);let g={};for(let e of[`uProjection`,`uCamera`,`uPoster`,`uDepth`,`uSpacing`,`uLoop`,`uColumnGap`,`uColumns`,`uScroll`,`uAlternate`,`uViewHeight`,`uRotation`,`uDistortion`,`uAxis`,`uLean`,`uAtlas`,`uCells`,`uInset`,`uRadius`,`uFade`,`uShading`,`uReveal`])g[e]=n.getUniformLocation(h,e);let _=[],v=[];for(let e=0;e<=d;e++)for(let t=0;t<=u;t++)_.push(t/u-.5,e/d-.5);for(let e=0;e<d;e++)for(let t=0;t<u;t++){let n=e*101+t;v.push(n+u+1,n,n+u+2,n,n+1,n+u+2)}let y=n.createVertexArray();n.bindVertexArray(y);let b=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,b),n.bufferData(n.ARRAY_BUFFER,new Float32Array(_),n.STATIC_DRAW);let x=n.getAttribLocation(h,`aPosition`);n.enableVertexAttribArray(x),n.vertexAttribPointer(x,2,n.FLOAT,!1,0,0);let S=n.createBuffer();n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,S),n.bufferData(n.ELEMENT_ARRAY_BUFFER,new Uint16Array(v),n.STATIC_DRAW);let C=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,C);let w=n.getAttribLocation(h,`aPoster`);n.enableVertexAttribArray(w),n.vertexAttribPointer(w,4,n.FLOAT,!1,0,0),n.vertexAttribDivisor(w,1),n.bindVertexArray(null);let T=n.createTexture();n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,T),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),n.uniform1i(g.uAtlas,0);let E=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,D={canvas:document.createElement(`canvas`),cells:1,cell:512,images:[],aspect:0,dirty:!1},O={active:!1,id:-1,origin:0,startY:0,startX:0,start:0},k={width:1,height:1,dpr:1,scroll:0,target:0,velocity:0,lean:0,reveal:0,slots:0,count:0,layoutKey:``,pageY:window.scrollY},A=0,j=0,M=!0,N=!0,P=0,F=()=>{let e=B.current,t=e.cameraFov*Math.PI/180,n=k.height/(2*Math.tan(c/2)*l),r=e.cameraZ*n;return{fov:t,unit:n,spacing:e.planeHeight+(e.gap??5*n),distance:r,scale:2*r*Math.tan(t/2)/k.height}},z=()=>{let e=B.current,t=V.current,{spacing:r,scale:i}=F(),a=Math.max(t.length,Math.ceil((k.height*i+e.planeHeight)/r)+1),o=[a,e.columns,t.length].join(`|`);if(o===k.layoutKey)return;k.layoutKey=o,k.slots=a,k.count=a*e.columns;let s=Math.max(1,t.length),c=new Float32Array(k.count*4);for(let t=0;t<e.columns;t++)for(let e=0;e<a;e++)c.set([t,e,(e+t*2)%s,0],(t*a+e)*4);n.bindBuffer(n.ARRAY_BUFFER,C),n.bufferData(n.ARRAY_BUFFER,c,n.STATIC_DRAW)},U=()=>{let e=B.current,t=e.planeWidth/e.planeHeight,n=D.canvas.getContext(`2d`);n&&(D.aspect=t,n.clearRect(0,0,D.canvas.width,D.canvas.height),D.images.forEach((e,r)=>{if(!e)return;let i=D.cell,a=e.naturalWidth,o=e.naturalHeight;a/o>t?a=o*t:o=a/t;let s=r%D.cells*i,c=Math.floor(r/D.cells)*i;n.drawImage(e,(e.naturalWidth-a)/2,(e.naturalHeight-o)/2,a,o,s,c,i,i)}),D.dirty=!0)},ee=()=>{D.dirty=!1,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,T),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,D.canvas),n.generateMipmap(n.TEXTURE_2D)},te=e=>{let t=++P,n=e.map(m),r=Math.max(1,n.length);D.cells=Math.ceil(Math.sqrt(r)),D.cell=f(Math.floor(4096/D.cells),128,1024),D.canvas.width=D.cells*D.cell,D.canvas.height=D.cells*D.cell,D.images=n.map(()=>null),U(),k.layoutKey=``,n.forEach((e,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.decoding=`async`,r.onload=()=>{N&&t===P&&(D.images[n]=r,U(),K())},r.src=e.image||``}),K()},ne=(e,n)=>{let r=B.current,i=t.getBoundingClientRect(),{spacing:a,scale:o}=F(),s=(e-i.left-i.width/2)*o,c=(i.height/2-(n-i.top))*o,l=k.slots*a;for(let e=0;e<r.columns;e++){let t=r.alternate&&e%2==1?-1:1,n=(e-(r.columns-1)/2)*(r.planeWidth+r.columnGap);if(!(Math.abs(s-n)>r.planeWidth/2))for(let n=0;n<k.slots;n++){let i=((-l/2+(n+.5)*a+e*.41*a-k.scroll*t+l/2)%l+l)%l-l/2;if(Math.abs(c-i)<=r.planeHeight/2)return(n+e*2)%Math.max(1,V.current.length)}}return-1},W=()=>{let e=B.current,{fov:r,unit:i,spacing:a,distance:o}=F(),c=k.width/k.height,l=1/Math.tan(r/2),u=Math.max(.5,o*.02),d=o*4,f=new Float32Array(16);f[0]=l/c,f[5]=l,f[10]=(d+u)/(u-d),f[11]=-1,f[14]=2*d*u/(u-d);let p=s[e.axis];n.viewport(0,0,t.width,t.height),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(h),n.uniformMatrix4fv(g.uProjection,!1,f),n.uniform1f(g.uCamera,o),n.uniform2f(g.uPoster,e.planeWidth,e.planeHeight),n.uniform1f(g.uDepth,i),n.uniform1f(g.uSpacing,a),n.uniform1f(g.uLoop,k.slots*a),n.uniform1f(g.uColumnGap,e.planeWidth+e.columnGap),n.uniform1f(g.uColumns,e.columns),n.uniform1f(g.uScroll,k.scroll),n.uniform1f(g.uAlternate,+!!e.alternate),n.uniform1f(g.uViewHeight,k.height),n.uniform1f(g.uRotation,e.rotation*Math.PI/180),n.uniform1f(g.uDistortion,e.distortion),n.uniform3f(g.uAxis,p[0],p[1],p[2]),n.uniform1f(g.uLean,k.lean),n.uniform1f(g.uCells,D.cells),n.uniform1f(g.uInset,1.5/D.cell),n.uniform1f(g.uRadius,e.radius),n.uniform1f(g.uFade,e.fade),n.uniform1f(g.uShading,e.shading),n.uniform1f(g.uReveal,k.reveal),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,T),n.bindVertexArray(y),n.drawElementsInstanced(n.TRIANGLES,v.length,n.UNSIGNED_SHORT,0,k.count),n.bindVertexArray(null)},G=e=>{if(A=0,!N||!M)return;let t=B.current,n=j?Math.min(.05,(e-j)/1e3):1/60;j=e,z(),D.aspect!==t.planeWidth/t.planeHeight&&U(),D.dirty&&ee(),k.reveal=Math.min(1,k.reveal+n/(E?.01:.6)),!O.active&&!E&&(k.target-=t.speed*n);let r=k.scroll;k.scroll+=(k.target-k.scroll)*(1-(1-t.scrollEase)**(n*60)),k.velocity+=((k.scroll-r)/n-k.velocity)*(1-Math.exp(-n*8));let i=E?0:f(-k.velocity*t.lean*6e-4,-.5,.5);k.lean+=(i-k.lean)*(1-Math.exp(-n*6)),W(),t.speed!==0||Math.abs(k.target-k.scroll)>.05||Math.abs(k.lean)>5e-4||k.reveal<1||D.dirty?A=requestAnimationFrame(G):j=0},K=()=>{!A&&N&&M&&(A=requestAnimationFrame(G))},q=e=>{if(!B.current.wheel)return;e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?k.height:1;k.target+=e.deltaY*t*.01*F().unit,K()},J=e=>{(e.pointerType!==`mouse`||e.button===0)&&(O.startX=e.clientX,O.startY=e.clientY,O.start=performance.now(),B.current.drag&&(t.setPointerCapture?.(e.pointerId),O.active=!0,O.id=e.pointerId,O.origin=k.scroll,K()))},Y=e=>{O.active&&e.pointerId===O.id&&(k.target=O.origin+(O.startY-e.clientY)*.1*F().unit,K())},X=e=>{let n=Math.hypot(e.clientX-O.startX,e.clientY-O.startY)<6&&performance.now()-O.start<450;if(O.active&&e.pointerId===O.id&&(O.active=!1,t.releasePointerCapture?.(e.pointerId)),n&&H.current){let t=ne(e.clientX,e.clientY);t>=0&&H.current(m(V.current[t]),t)}K()},Z=()=>{let e=B.current.pageScroll,t=window.scrollY;e&&(k.target+=(t-k.pageY)*e,K()),k.pageY=t},Q=()=>{k.dpr=Math.min(window.devicePixelRatio||1,2),k.width=Math.max(1,e.clientWidth),k.height=Math.max(1,e.clientHeight),t.width=Math.round(k.width*k.dpr),t.height=Math.round(k.height*k.dpr),k.layoutKey=``,z(),W(),K()};R.current={loadItems:te,wake:K},t.addEventListener(`wheel`,q,{passive:!1}),t.addEventListener(`pointerdown`,J),t.addEventListener(`pointermove`,Y),t.addEventListener(`pointerup`,X),t.addEventListener(`pointercancel`,X),window.addEventListener(`scroll`,Z,{passive:!0});let $=new ResizeObserver(Q);$.observe(e);let re=new IntersectionObserver(e=>{M=e.some(e=>e.isIntersecting),M&&(j=0,K())});return re.observe(e),Q(),()=>{N=!1,cancelAnimationFrame(A),R.current=null,t.removeEventListener(`wheel`,q),t.removeEventListener(`pointerdown`,J),t.removeEventListener(`pointermove`,Y),t.removeEventListener(`pointerup`,X),t.removeEventListener(`pointercancel`,X),window.removeEventListener(`scroll`,Z),$.disconnect(),re.disconnect(),n.deleteTexture(T),n.deleteBuffer(b),n.deleteBuffer(S),n.deleteBuffer(C),n.deleteVertexArray(y),n.deleteProgram(h),n.deleteShader(r),n.deleteShader(i)}},[]),(0,r.useEffect)(()=>{R.current?.loadItems(e)},[e]),(0,r.useEffect)(()=>{R.current?.wake()}),(0,i.jsx)(`div`,{ref:I,className:`flying-posters${P?` ${P}`:``}`,style:F,children:(0,i.jsx)(`canvas`,{ref:L,className:`flying-posters__canvas`,style:{touchAction:j?`none`:`auto`,cursor:j?void 0:`default`}})})};export{h as default};
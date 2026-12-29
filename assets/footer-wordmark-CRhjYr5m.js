import{r as G,c as It}from"./client-CxGu8cdv.js";var lt={exports:{}},q={};var Et;function Ct(){if(Et)return q;Et=1;var e=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function i(d,n,c){var g=null;if(c!==void 0&&(g=""+c),n.key!==void 0&&(g=""+n.key),"key"in n){c={};for(var f in n)f!=="key"&&(c[f]=n[f])}else c=n;return n=c.ref,{$$typeof:e,type:d,key:g,ref:n!==void 0?n:null,props:c}}return q.Fragment=u,q.jsx=i,q.jsxs=i,q}var Rt;function kt(){return Rt||(Rt=1,lt.exports=Ct()),lt.exports}var Z=kt();const Wt=2,Gt=1200,yt=4096,Q=3,Bt=.6,Xt=.08,Nt=.04,Ht=1.3,Vt=1.3*1.3,qt=.5,zt=.28,Ot=.2,$t=20,jt=50,Tt=.6,Yt=4/440,Jt=12/440,I=(e,u,i)=>e<u?u:e>i?i:e,K=e=>e-Math.floor(e);function ut(e,u){if(!e)return u;let i=String(e).trim();if(i.slice(0,4).toLowerCase()==="var("){const s=i.indexOf(","),r=i.lastIndexOf(")");if(s<0||r<s)return u;i=i.slice(s+1,r).trim()}if(i[0]==="#"){let s=i.slice(1);if(s.length===3||s.length===4){let r="";for(const A of s)r+=A+A;s=r}return s.length===6&&(s+="ff"),s.length!==8||/[^0-9a-f]/i.test(s)?u:[parseInt(s.slice(0,2),16)/255,parseInt(s.slice(2,4),16)/255,parseInt(s.slice(4,6),16)/255,parseInt(s.slice(6,8),16)/255]}const d=i.match(/^(rgba?|hsla?)\(([^)]*)\)$/i);if(!d)return u;const n=d[2].split(/[\s,/]+/).filter(s=>s.length>0);if(n.length<3)return u;const c=(s,r)=>{const A=parseFloat(s);return Number.isFinite(A)?s.indexOf("%")>=0?A/100*r:A:0},g=n.length>3?I(c(n[3],1),0,1):1;if(d[1].toLowerCase().slice(0,3)==="rgb")return[I(c(n[0],255)/255,0,1),I(c(n[1],255)/255,0,1),I(c(n[2],255)/255,0,1),g];const f=K(parseFloat(n[0])/360),m=I(c(n[1],1),0,1),p=I(c(n[2],1),0,1),y=p<.5?p*(1+m):p+m-p*m,T=2*p-y,S=s=>{let r=K(s);return r<1/6?T+(y-T)*6*r:r<1/2?y:r<2/3?T+(y-T)*(2/3-r)*6:T};return[S(f+1/3),S(f),S(f-1/3),g]}const Qt=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
}`,Zt=`
precision highp float;

uniform sampler2D uMap;
uniform vec2 uRes;      // host box, css px
uniform vec2 uAtlas;    // drawn wordmark size, css px
uniform vec2 uPtr;      // eased pointer, screen uv
uniform float uReach;   // reveal radius, as a fraction of the host width
uniform vec3 uText;
uniform vec3 uShade;
uniform vec4 uAccent;   // rig colour; its alpha IS the rig intensity
uniform vec2 uV0;
uniform vec2 uV1;
uniform vec2 uV2;
uniform float uHalf;    // handle half-side, in y-normalised units

varying vec2 vUv;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

// The source's blur: taps on a ring at even angles, each pushed out by a
// random amount, so six taps read as a soft disc rather than a hexagon.
vec2 blurRG(vec2 uv, float e) {
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 6; i++) {
        float fi = float(i);
        float th = radians(fi / 6.0 * 360.0);
        vec2 dir = vec2(cos(th), sin(th));
        vec2 off = dir * (hash(vec2(fi, uv.x + uv.y)) + e);
        sum += texture2D(uMap, uv + off * e);
    }
    return (sum / 6.0).rg;
}

// Perpendicular distance to a segment, plus the parameter along it — the
// parameter is what the dash pattern runs on.
vec2 segment(vec2 p, vec2 a, vec2 b) {
    vec2 ab = b - a;
    vec2 ap = p - a;
    float t = clamp(dot(ap, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
    return vec2(length(ap - ab * t), t);
}

// smoothstep with edge0 > edge1 is UNDEFINED in GLSL — the source's node
// graph writes it that way and gets away with it, raw GLSL does not, and the
// whole rig silently renders nothing. Written as 1 - smoothstep(lo, hi, x).
float stroke(float d, float lw, float px) {
    return 1.0 - smoothstep(lw, lw + px, d);
}

float dashedLine(vec2 p, vec2 a, vec2 b, float lw, float px) {
    vec2 s = segment(p, a, b);
    float dash = step(0.5, fract(s.y * length(b - a) * 100.0));
    return stroke(s.x, lw, px) * dash;
}

float boxEdge(vec2 p, vec2 c, float h, float lw, float px) {
    vec2 q = abs(p - c) - vec2(h);
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    return stroke(abs(d), lw, px);
}

void main() {
    float aspect = uRes.x / uRes.y;

    // Centred on both axes.
    vec2 E = (vUv * uRes - (uRes - uAtlas) * 0.5) / uAtlas;
    float inside = step(0.0, E.x) * step(E.x, 1.0) * step(0.0, E.y) * step(E.y, 1.0);
    vec2 safeUv = clamp(E, 0.0, 1.0);

    float b = clamp(1.0 - E.y * 3.5, 0.0, 1.0) * 0.008;
    vec2 soft = blurRG(safeUv, b);
    vec2 sharp = blurRG(safeUv, b * 0.1);

    float d = length((vUv - uPtr) / vec2(1.0, aspect));
    float k = 1.0 - pow(smoothstep(0.0, max(uReach, 1e-4), d), 3.0);

    float mask = mix(soft.r, sharp.g, k) * inside;
    vec3 fill = mix(uShade, uText, smoothstep(0.0, 1.0, E.y));

    // Rig space: x scaled by aspect so a cell and a handle stay square.
    vec2 P = vec2(vUv.x * aspect, vUv.y);
    float px = 1.0 / uRes.y;
    float lw = px * 0.2;
    float lines = max(
        max(dashedLine(P, uV0, uV1, lw, px), dashedLine(P, uV1, uV2, lw, px)),
        dashedLine(P, uV2, uV0, lw, px)
    );
    float boxes = max(
        max(boxEdge(P, uV0, uHalf, lw, px), boxEdge(P, uV1, uHalf, lw, px)),
        boxEdge(P, uV2, uHalf, lw, px)
    );
    float A = max(lines, boxes) * uAccent.a * (1.0 - vUv.y);

    // Everything premultiplied from here, so the canvas composites cleanly
    // over the root background instead of fringing.
    vec4 card = vec4(fill * mask, mask);
    vec4 comp = vec4(uAccent.rgb * A, A) + card * (1.0 - A);

    // The source melts the wordmark's foot into the page by mixing toward an
    // 80%-opaque plate of the background colour. Bottom-anchored that plate
    // sat on the frame edge and was invisible; centred it would be a band of
    // flat colour under the wordmark. Fading the PREMULTIPLIED composite is
    // algebraically the same result over a background-coloured root — check
    // it at any weight — and needs no plate, so the background colour is now
    // only ever the root's CSS background.
    gl_FragColor = comp * pow(clamp(E.y, 0.0, 1.0), 0.7);
}`;function Kt(e,u,i){const d=(c,g)=>{const f=e.createShader(c);return e.shaderSource(f,g),e.compileShader(f),f},n=e.createProgram();return e.attachShader(n,d(e.VERTEX_SHADER,u)),e.attachShader(n,d(e.FRAGMENT_SHADER,i)),e.bindAttribLocation(n,0,"aPos"),e.linkProgram(n),n}function bt(e,u){return`${e.style} ${e.weight} ${u}px ${e.family}`}function te(e,u,i,d){const n=document.createElement("canvas").getContext("2d");if(!n)return null;const c=(U,F)=>{U.font=bt(u,F);try{"letterSpacing"in U&&(U.letterSpacing=u.letterSpacing)}catch{}},g=U=>{c(n,U);const F=n.measureText(e),O=F.actualBoundingBoxAscent||U*.8,v=F.actualBoundingBoxDescent||U*.22;return{w:Math.max(1,F.width),asc:O,desc:v}};let f=Math.max(8,i*d),m=g(f),p=f*.12;const y=Math.max((m.w+p*2)/yt,(m.asc+m.desc+p*2)/yt);y>1&&(f=Math.max(8,f/y),m=g(f),p=f*.12);const T=Math.max(1,Math.ceil(m.w+p*2)),S=Math.max(1,Math.ceil(m.asc+m.desc+p*2)),s=document.createElement("canvas");s.width=T,s.height=S;const r=s.getContext("2d");if(!r)return null;r.fillStyle="#000000",r.fillRect(0,0,T,S),c(r,f),r.textBaseline="alphabetic",r.textAlign="left",r.globalCompositeOperation="lighter",r.fillStyle="#ff0000",r.fillText(e,p,p+m.asc);const A=m.asc+m.desc;r.strokeStyle="#00ff00",r.lineCap="round",r.lineJoin="round",r.lineWidth=Math.max(1,A*Yt),r.setLineDash([0,Math.max(2,A*Jt)]),r.strokeText(e,p,p+m.asc);const z=i/f;return{canvas:s,cssW:T*z,cssH:S*z}}const ee={size:109,spread:27,labels:!0};function ne(e){const{text:u="VECTOR",font:i={fontFamily:"Inter",fontWeight:800,fontSize:"200px",lineHeight:"1em",letterSpacing:"-0.02em",textAlign:"left"},background:d="#000000",textColor:n="#FFFFFF",shade:c="#FFFFFF",accent:g="#FFFFFF",reach:f=290,speed:m=50,damping:p=60,handles:y,style:T}=e,S={...ee,...y??{}},s=G.useRef(null),r=G.useRef(null),A=G.useRef([null,null,null]),z=i?.fontSize,U={family:i?.fontFamily||"Inter, system-ui, sans-serif",weight:String(i?.fontWeight??500),style:i?.fontStyle==="italic"?"italic":"normal",size:Math.max(8,parseFloat(String(z??240))||240),letterSpacing:String(i?.letterSpacing??"0px")},F=ut(g,[1,1,1,.4]),O=`rgb(${Math.round(F[0]*255)}, ${Math.round(F[1]*255)}, ${Math.round(F[2]*255)})`,v=G.useRef({text:u,fontSpec:U,textColor:n,shade:c,background:d,accentRGBA:F,reach:f,speed:m,damping:p,hg:S});return v.current.text=u,v.current.fontSpec=U,v.current.textColor=n,v.current.shade=c,v.current.background=d,v.current.accentRGBA=F,v.current.reach=f,v.current.speed=m,v.current.damping=p,v.current.hg=S,G.useEffect(()=>{const w=s.current,B=r.current;if(!w||!B)return;const ft={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},t=B.getContext("webgl2",ft)||B.getContext("webgl",ft);if(!t)return;const At=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext,b=Kt(t,Qt,Zt),_={map:t.getUniformLocation(b,"uMap"),res:t.getUniformLocation(b,"uRes"),atlas:t.getUniformLocation(b,"uAtlas"),ptr:t.getUniformLocation(b,"uPtr"),reach:t.getUniformLocation(b,"uReach"),text:t.getUniformLocation(b,"uText"),shade:t.getUniformLocation(b,"uShade"),accent:t.getUniformLocation(b,"uAccent"),v0:t.getUniformLocation(b,"uV0"),v1:t.getUniformLocation(b,"uV1"),v2:t.getUniformLocation(b,"uV2"),half:t.getUniformLocation(b,"uHalf")},wt=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,wt),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.disable(t.BLEND);const tt=t.createTexture();t.bindTexture(t.TEXTURE_2D,tt),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let et=!0,C=Math.max(1,w.offsetWidth),k=Math.max(1,w.offsetHeight),nt=!0,N=1,ot=0,at=0,ht=1,rt=1,$="";function j(){return v.current.fontSpec.size*(C/Gt)}function _t(){C=Math.max(1,w.offsetWidth),k=Math.max(1,w.offsetHeight),N=Math.min(Wt,window.devicePixelRatio||1);const o=Math.max(1,Math.round(C*N)),a=Math.max(1,Math.round(k*N));o===ot&&a===at||(ot=o,at=a,B.width=o,B.height=a)}function Mt(){const o=v.current,a=o.fontSpec,x=Math.max(8,j()),h=te(o.text||" ",a,x,N);if(!h)return;if(ht=Math.max(1e-4,h.cssW/x),rt=Math.max(1e-4,h.cssH/x),typeof document<"u"&&document.fonts)try{const l=bt(a,64);if(!document.fonts.check(l)){const R=()=>{et&&($="")};document.fonts.load(l,o.text).then(R,R)}}catch{}t.bindTexture(t.TEXTURE_2D,tt),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,h.canvas),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);const E=h.canvas.width,D=h.canvas.height,L=(E&E-1)===0&&(D&D-1)===0;At||L?(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR)):t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR)}const M={x:-.5,y:.5},X={x:-.5,y:.5},Y=[],P=[];for(let o=0;o<Q;o+=1)Y.push({x:-.5,y:.5}),P.push({x:-.5,y:.5});let dt=!1,st=0,it=0;function mt(o,a,x,h){const E=Math.floor(o/x),D=Math.floor(a/h),L=[];for(let l=-1;l<=1;l+=1)for(let R=-1;R<=1;R+=1){const H=(E+l+.5)*x,V=(D+R+.5)*h;L.push({x:H,y:V,d:Math.hypot(H-o,V-a)})}L.sort((l,R)=>l.d-R.d);for(let l=0;l<Q;l+=1)Y[l].x=L[l+1].x,Y[l].y=L[l+1].y}const pt=o=>{dt=!0;const a=w.getBoundingClientRect();a.width<=0||a.height<=0||(M.x=(o.clientX-a.left)/a.width,M.y=1-(o.clientY-a.top)/a.height)};w.addEventListener("pointermove",pt);let W=0,J=0,xt=!0;function Lt(){const o=v.current;nt&&(nt=!1,_t());const a=o.fontSpec,x=[o.text,a.family,a.weight,a.style,a.letterSpacing,N,Math.ceil(Math.max(8,j())/64)].join("|");x!==$&&($=x,Mt())}function St(o){const a=v.current,x=Math.max(0,a.speed)/jt,h=Math.max(.01,a.hg.spread/100),E=h*Bt,D=C/k;if(dt)mt(M.x*D,M.y,h,E);else{const l=rt*Math.max(8,j())/k;M.x+=o*qt*x,M.y=(1-l)/2+zt*l,M.x>1.5&&(M.x=-.5,X.x=-.5),st+=o,st>=Ot&&(st=0,mt(M.x*D,M.y,h,E))}const L=I(a.damping/100*$t*o,0,1);X.x+=(M.x-X.x)*L,X.y+=(M.y-X.y)*L,it+=o*x;for(let l=0;l<Q;l+=1){const R=Y[l],H=Math.round(R.x/h-.5),V=Math.round(R.y/E-.5),Ut=K(Math.sin(H*127.1+V*311.7)*43758.5453),Dt=K(Math.sin(H*269.5+V*183.3)*43758.5453);P[l].x=R.x+Xt*h*Math.sin(it*Ht+Ut*Math.PI*2),P[l].y=R.y+Nt*E*Math.sin(it*Vt+Dt*Math.PI*2)}}function Ft(){const o=v.current,a=C/k,x=o.hg.size/2;for(let h=0;h<Q;h+=1){const E=A.current[h];if(!E)continue;const D=P[h].x/a,L=P[h].y,l=Math.round(I(D*100,0,100)),R=Math.round(I(L*100,0,100));E.style.transform=`translate(${D*C-x}px, ${(1-L)*k-x}px)`,E.style.opacity=String(Tt),E.textContent=`${l}, ${R}`}}function Pt(){const o=v.current,a=ut(o.textColor,[.859,.918,.992,1]),x=ut(o.shade,[.035,.063,.102,1]),h=o.accentRGBA;t.viewport(0,0,ot,at),t.useProgram(b),t.uniform1i(_.map,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,tt),t.uniform2f(_.res,C,k);const E=Math.max(8,j());t.uniform2f(_.atlas,ht*E,rt*E),t.uniform2f(_.ptr,X.x,X.y),t.uniform1f(_.reach,Math.max(1,o.reach)/C),t.uniform3f(_.text,a[0],a[1],a[2]),t.uniform3f(_.shade,x[0],x[1],x[2]),t.uniform4f(_.accent,h[0],h[1],h[2],h[3]),t.uniform2f(_.v0,P[0].x,P[0].y),t.uniform2f(_.v1,P[1].x,P[1].y),t.uniform2f(_.v2,P[2].x,P[2].y),t.uniform1f(_.half,o.hg.size/2/k),t.drawArrays(t.TRIANGLE_STRIP,0,4)}const vt=o=>{const a=J?Math.min(.1,(o-J)/1e3):0;J=o,Lt(),St(a),Ft(),Pt(),W=requestAnimationFrame(vt)},ct=()=>{xt&&!document.hidden?W||(J=0,W=requestAnimationFrame(vt)):W&&(cancelAnimationFrame(W),W=0)},gt=new ResizeObserver(()=>{nt=!0});return gt.observe(w),document.addEventListener("visibilitychange",ct),typeof document<"u"&&document.fonts&&document.fonts.ready.then(()=>{et&&($="")},()=>{}),ct(),()=>{et=!1,xt=!1,W&&cancelAnimationFrame(W),gt.disconnect(),w.removeEventListener("pointermove",pt),document.removeEventListener("visibilitychange",ct)}},[]),Z.jsxs("div",{ref:s,style:{position:"relative",overflow:"hidden",background:d,minWidth:1200,minHeight:800,width:"100%",height:"100%",...T},children:[Z.jsx("canvas",{ref:r,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),S.labels?[0,1,2].map(w=>Z.jsx("div",{ref:B=>{A.current[w]=B},style:{position:"absolute",left:0,top:0,opacity:Tt,pointerEvents:"none",whiteSpace:"nowrap",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",fontSize:11,letterSpacing:"0.08em",color:O}},w)):null]})}const oe={handles:{size:109,labels:!0,spread:27}};function ae(e){return Z.jsx(ne,{...oe,...e})}function re({host:e,width:u,title:i}){return G.useEffect(()=>{const d=e.querySelector("canvas"),n=requestAnimationFrame(()=>{const c=d?.getContext("webgl2")||d?.getContext("webgl");c&&c.getParameter(c.CURRENT_PROGRAM)&&e.parentElement.classList.add("live")});return()=>cancelAnimationFrame(n)},[e]),G.createElement(ae,{text:i,font:{fontFamily:"Inter",fontWeight:800,fontSize:270,letterSpacing:"-0.02em"},background:getComputedStyle(e.closest("footer")).backgroundColor,reach:290*u/1200,handles:{size:109*u/1200},style:{minWidth:0,minHeight:0}})}function ie(e){const u=e.parentElement,i=u.querySelector("h2").textContent,d=()=>u.classList.remove("live"),n=It.createRoot(e,{onUncaughtError:d});let c=0;function g(){n.render(G.createElement(re,{key:c,host:e,title:i,width:e.clientWidth}))}function f(y){y.preventDefault(),d()}function m(){++c,g()}const p=new ResizeObserver(g);return p.observe(e),e.addEventListener("webglcontextlost",f,!0),e.addEventListener("webglcontextrestored",m,!0),g(),()=>{p.disconnect(),e.removeEventListener("webglcontextlost",f,!0),e.removeEventListener("webglcontextrestored",m,!0);const y=e.querySelector("canvas"),T=y?.getContext("webgl2")||y?.getContext("webgl");n.unmount(),T?.getExtension("WEBGL_lose_context")?.loseContext(),d()}}export{ie as mountWordmark};

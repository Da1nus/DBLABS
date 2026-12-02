import{r as B,c as Ft}from"./client-O8Bm62lq.js";import{j as J}from"./jsx-runtime-u17CrQMm.js";const Pt=2,Ut=1200,gt=4096,K=3,Dt=.6,It=.08,Ct=.04,kt=1.3,Wt=1.3*1.3,Bt=.5,Gt=.28,Xt=.2,Nt=20,Ht=50,vt=.6,Vt=4/440,zt=12/440,I=(e,u,i)=>e<u?u:e>i?i:e,Q=e=>e-Math.floor(e);function it(e,u){if(!e)return u;let i=String(e).trim();if(i.slice(0,4).toLowerCase()==="var("){const r=i.indexOf(","),a=i.lastIndexOf(")");if(r<0||a<r)return u;i=i.slice(r+1,a).trim()}if(i[0]==="#"){let r=i.slice(1);if(r.length===3||r.length===4){let a="";for(const w of r)a+=w+w;r=a}return r.length===6&&(r+="ff"),r.length!==8||/[^0-9a-f]/i.test(r)?u:[parseInt(r.slice(0,2),16)/255,parseInt(r.slice(2,4),16)/255,parseInt(r.slice(4,6),16)/255,parseInt(r.slice(6,8),16)/255]}const p=i.match(/^(rgba?|hsla?)\(([^)]*)\)$/i);if(!p)return u;const s=p[2].split(/[\s,/]+/).filter(r=>r.length>0);if(s.length<3)return u;const h=(r,a)=>{const w=parseFloat(r);return Number.isFinite(w)?r.indexOf("%")>=0?w/100*a:w:0},y=s.length>3?I(h(s[3],1),0,1):1;if(p[1].toLowerCase().slice(0,3)==="rgb")return[I(h(s[0],255)/255,0,1),I(h(s[1],255)/255,0,1),I(h(s[2],255)/255,0,1),y];const f=Q(parseFloat(s[0])/360),m=I(h(s[1],1),0,1),d=I(h(s[2],1),0,1),R=d<.5?d*(1+m):d+m-d*m,b=2*d-R,S=r=>{let a=Q(r);return a<1/6?b+(R-b)*6*a:a<1/2?R:a<2/3?b+(R-b)*(2/3-a)*6:b};return[S(f+1/3),S(f),S(f-1/3),y]}const qt=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ot=`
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
}`;function $t(e,u,i){const p=(h,y)=>{const f=e.createShader(h);return e.shaderSource(f,y),e.compileShader(f),f},s=e.createProgram();return e.attachShader(s,p(e.VERTEX_SHADER,u)),e.attachShader(s,p(e.FRAGMENT_SHADER,i)),e.bindAttribLocation(s,0,"aPos"),e.linkProgram(s),s}function Et(e,u){return`${e.style} ${e.weight} ${u}px ${e.family}`}function Yt(e,u,i,p){const s=document.createElement("canvas").getContext("2d");if(!s)return null;const h=(U,F)=>{U.font=Et(u,F);try{"letterSpacing"in U&&(U.letterSpacing=u.letterSpacing)}catch{}},y=U=>{h(s,U);const F=s.measureText(e),q=F.actualBoundingBoxAscent||U*.8,g=F.actualBoundingBoxDescent||U*.22;return{w:Math.max(1,F.width),asc:q,desc:g}};let f=Math.max(8,i*p),m=y(f),d=f*.12;const R=Math.max((m.w+d*2)/gt,(m.asc+m.desc+d*2)/gt);R>1&&(f=Math.max(8,f/R),m=y(f),d=f*.12);const b=Math.max(1,Math.ceil(m.w+d*2)),S=Math.max(1,Math.ceil(m.asc+m.desc+d*2)),r=document.createElement("canvas");r.width=b,r.height=S;const a=r.getContext("2d");if(!a)return null;a.fillStyle="#000000",a.fillRect(0,0,b,S),h(a,f),a.textBaseline="alphabetic",a.textAlign="left",a.globalCompositeOperation="lighter",a.fillStyle="#ff0000",a.fillText(e,d,d+m.asc);const w=m.asc+m.desc;a.strokeStyle="#00ff00",a.lineCap="round",a.lineJoin="round",a.lineWidth=Math.max(1,w*Vt),a.setLineDash([0,Math.max(2,w*zt)]),a.strokeText(e,d,d+m.asc);const z=i/f;return{canvas:r,cssW:b*z,cssH:S*z}}const jt={size:109,spread:27,labels:!0};function Kt(e){const{text:u="VECTOR",font:i={fontFamily:"Inter",fontWeight:800,fontSize:"200px",lineHeight:"1em",letterSpacing:"-0.02em",textAlign:"left"},background:p="#000000",textColor:s="#FFFFFF",shade:h="#FFFFFF",accent:y="#FFFFFF",reach:f=290,speed:m=50,damping:d=60,handles:R,style:b}=e,S={...jt,...R??{}},r=B.useRef(null),a=B.useRef(null),w=B.useRef([null,null,null]),z=i?.fontSize,U={family:i?.fontFamily||"Inter, system-ui, sans-serif",weight:String(i?.fontWeight??500),style:i?.fontStyle==="italic"?"italic":"normal",size:Math.max(8,parseFloat(String(z??240))||240),letterSpacing:String(i?.letterSpacing??"0px")},F=it(y,[1,1,1,.4]),q=`rgb(${Math.round(F[0]*255)}, ${Math.round(F[1]*255)}, ${Math.round(F[2]*255)})`,g=B.useRef({text:u,fontSpec:U,textColor:s,shade:h,background:p,accentRGBA:F,reach:f,speed:m,damping:d,hg:S});return g.current.text=u,g.current.fontSpec=U,g.current.textColor=s,g.current.shade=h,g.current.background=p,g.current.accentRGBA=F,g.current.reach=f,g.current.speed=m,g.current.damping=d,g.current.hg=S,B.useEffect(()=>{const A=r.current,G=a.current;if(!A||!G)return;const lt={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},t=G.getContext("webgl2",lt)||G.getContext("webgl",lt);if(!t)return;const Rt=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext,T=$t(t,qt,Ot),L={map:t.getUniformLocation(T,"uMap"),res:t.getUniformLocation(T,"uRes"),atlas:t.getUniformLocation(T,"uAtlas"),ptr:t.getUniformLocation(T,"uPtr"),reach:t.getUniformLocation(T,"uReach"),text:t.getUniformLocation(T,"uText"),shade:t.getUniformLocation(T,"uShade"),accent:t.getUniformLocation(T,"uAccent"),v0:t.getUniformLocation(T,"uV0"),v1:t.getUniformLocation(T,"uV1"),v2:t.getUniformLocation(T,"uV2"),half:t.getUniformLocation(T,"uHalf")},yt=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,yt),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.disable(t.BLEND);const Z=t.createTexture();t.bindTexture(t.TEXTURE_2D,Z),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let tt=!0,C=Math.max(1,A.offsetWidth),k=Math.max(1,A.offsetHeight),et=!0,N=1,nt=0,ot=0,ut=1,at=1,O="";function $(){return g.current.fontSpec.size*(C/Ut)}function bt(){C=Math.max(1,A.offsetWidth),k=Math.max(1,A.offsetHeight),N=Math.min(Pt,window.devicePixelRatio||1);const n=Math.max(1,Math.round(C*N)),o=Math.max(1,Math.round(k*N));n===nt&&o===ot||(nt=n,ot=o,G.width=n,G.height=o)}function Tt(){const n=g.current,o=n.fontSpec,x=Math.max(8,$()),l=Yt(n.text||" ",o,x,N);if(!l)return;if(ut=Math.max(1e-4,l.cssW/x),at=Math.max(1e-4,l.cssH/x),typeof document<"u"&&document.fonts)try{const c=Et(o,64);if(!document.fonts.check(c)){const E=()=>{tt&&(O="")};document.fonts.load(c,n.text).then(E,E)}}catch{}t.bindTexture(t.TEXTURE_2D,Z),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,l.canvas),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);const v=l.canvas.width,D=l.canvas.height,_=(v&v-1)===0&&(D&D-1)===0;Rt||_?(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR)):t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR)}const M={x:-.5,y:.5},X={x:-.5,y:.5},Y=[],P=[];for(let n=0;n<K;n+=1)Y.push({x:-.5,y:.5}),P.push({x:-.5,y:.5});let ft=!1,rt=0,st=0;function ht(n,o,x,l){const v=Math.floor(n/x),D=Math.floor(o/l),_=[];for(let c=-1;c<=1;c+=1)for(let E=-1;E<=1;E+=1){const H=(v+c+.5)*x,V=(D+E+.5)*l;_.push({x:H,y:V,d:Math.hypot(H-n,V-o)})}_.sort((c,E)=>c.d-E.d);for(let c=0;c<K;c+=1)Y[c].x=_[c+1].x,Y[c].y=_[c+1].y}const mt=n=>{ft=!0;const o=A.getBoundingClientRect();o.width<=0||o.height<=0||(M.x=(n.clientX-o.left)/o.width,M.y=1-(n.clientY-o.top)/o.height)};A.addEventListener("pointermove",mt);let W=0,j=0,dt=!0;function wt(){const n=g.current;et&&(et=!1,bt());const o=n.fontSpec,x=[n.text,o.family,o.weight,o.style,o.letterSpacing,N,Math.ceil(Math.max(8,$())/64)].join("|");x!==O&&(O=x,Tt())}function At(n){const o=g.current,x=Math.max(0,o.speed)/Ht,l=Math.max(.01,o.hg.spread/100),v=l*Dt,D=C/k;if(ft)ht(M.x*D,M.y,l,v);else{const c=at*Math.max(8,$())/k;M.x+=n*Bt*x,M.y=(1-c)/2+Gt*c,M.x>1.5&&(M.x=-.5,X.x=-.5),rt+=n,rt>=Xt&&(rt=0,ht(M.x*D,M.y,l,v))}const _=I(o.damping/100*Nt*n,0,1);X.x+=(M.x-X.x)*_,X.y+=(M.y-X.y)*_,st+=n*x;for(let c=0;c<K;c+=1){const E=Y[c],H=Math.round(E.x/l-.5),V=Math.round(E.y/v-.5),_t=Q(Math.sin(H*127.1+V*311.7)*43758.5453),St=Q(Math.sin(H*269.5+V*183.3)*43758.5453);P[c].x=E.x+It*l*Math.sin(st*kt+_t*Math.PI*2),P[c].y=E.y+Ct*v*Math.sin(st*Wt+St*Math.PI*2)}}function Lt(){const n=g.current,o=C/k,x=n.hg.size/2;for(let l=0;l<K;l+=1){const v=w.current[l];if(!v)continue;const D=P[l].x/o,_=P[l].y,c=Math.round(I(D*100,0,100)),E=Math.round(I(_*100,0,100));v.style.transform=`translate(${D*C-x}px, ${(1-_)*k-x}px)`,v.style.opacity=String(vt),v.textContent=`${c}, ${E}`}}function Mt(){const n=g.current,o=it(n.textColor,[.859,.918,.992,1]),x=it(n.shade,[.035,.063,.102,1]),l=n.accentRGBA;t.viewport(0,0,nt,ot),t.useProgram(T),t.uniform1i(L.map,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Z),t.uniform2f(L.res,C,k);const v=Math.max(8,$());t.uniform2f(L.atlas,ut*v,at*v),t.uniform2f(L.ptr,X.x,X.y),t.uniform1f(L.reach,Math.max(1,n.reach)/C),t.uniform3f(L.text,o[0],o[1],o[2]),t.uniform3f(L.shade,x[0],x[1],x[2]),t.uniform4f(L.accent,l[0],l[1],l[2],l[3]),t.uniform2f(L.v0,P[0].x,P[0].y),t.uniform2f(L.v1,P[1].x,P[1].y),t.uniform2f(L.v2,P[2].x,P[2].y),t.uniform1f(L.half,n.hg.size/2/k),t.drawArrays(t.TRIANGLE_STRIP,0,4)}const pt=n=>{const o=j?Math.min(.1,(n-j)/1e3):0;j=n,wt(),At(o),Lt(),Mt(),W=requestAnimationFrame(pt)},ct=()=>{dt&&!document.hidden?W||(j=0,W=requestAnimationFrame(pt)):W&&(cancelAnimationFrame(W),W=0)},xt=new ResizeObserver(()=>{et=!0});return xt.observe(A),document.addEventListener("visibilitychange",ct),typeof document<"u"&&document.fonts&&document.fonts.ready.then(()=>{tt&&(O="")},()=>{}),ct(),()=>{tt=!1,dt=!1,W&&cancelAnimationFrame(W),xt.disconnect(),A.removeEventListener("pointermove",mt),document.removeEventListener("visibilitychange",ct)}},[]),J.jsxs("div",{ref:r,style:{position:"relative",overflow:"hidden",background:p,minWidth:1200,minHeight:800,width:"100%",height:"100%",...b},children:[J.jsx("canvas",{ref:a,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),S.labels?[0,1,2].map(A=>J.jsx("div",{ref:G=>{w.current[A]=G},style:{position:"absolute",left:0,top:0,opacity:vt,pointerEvents:"none",whiteSpace:"nowrap",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",fontSize:11,letterSpacing:"0.08em",color:q}},A)):null]})}const Jt={handles:{size:109,labels:!0,spread:27}};function Qt(e){return J.jsx(Kt,{...Jt,...e})}function Zt({host:e,width:u,title:i}){return B.useEffect(()=>{const p=e.querySelector("canvas"),s=requestAnimationFrame(()=>{const h=p?.getContext("webgl2")||p?.getContext("webgl");h&&h.getParameter(h.CURRENT_PROGRAM)&&e.parentElement.classList.add("live")});return()=>cancelAnimationFrame(s)},[e]),B.createElement(Qt,{text:i,font:{fontFamily:"Inter",fontWeight:800,fontSize:270,letterSpacing:"-0.02em"},background:getComputedStyle(e.closest("footer")).backgroundColor,reach:290*u/1200,handles:{size:109*u/1200},style:{minWidth:0,minHeight:0}})}function ne(e){const u=e.parentElement,i=u.querySelector("h2").textContent,p=()=>u.classList.remove("live"),s=Ft.createRoot(e,{onUncaughtError:p});let h=0;function y(){s.render(B.createElement(Zt,{key:h,host:e,title:i,width:e.clientWidth}))}function f(R){R.preventDefault(),p()}function m(){++h,y()}const d=new ResizeObserver(y);return d.observe(e),e.addEventListener("webglcontextlost",f,!0),e.addEventListener("webglcontextrestored",m,!0),y(),()=>{d.disconnect(),e.removeEventListener("webglcontextlost",f,!0),e.removeEventListener("webglcontextrestored",m,!0);const R=e.querySelector("canvas"),b=R?.getContext("webgl2")||R?.getContext("webgl");s.unmount(),b?.getExtension("WEBGL_lose_context")?.loseContext(),p()}}export{ne as mountWordmark};

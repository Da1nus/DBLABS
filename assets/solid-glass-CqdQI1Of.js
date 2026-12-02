import{r as E,c as He}from"./client-O8Bm62lq.js";import{j as Se}from"./jsx-runtime-u17CrQMm.js";const I=1024,Z=512;let Le="",Ce;function Fe(t,o,r){const a=Math.max(0,Math.min(1,(t-o+r)/(2*r)));return 1-a*a*(3-2*a)}function Ve(t,o,r){const a=JSON.stringify([t,o,r]);if(a===Le)return Ce;const{blue:u,amber:i,pink:s,lavender:d,teal:O,mauve:X,white:x}=t,U=[[u,.05,.78,.6,.16],[i,-.82,.12,.13,.42],[s,.84,-.02,.12,.46],[d,.3,-.78,.5,.14],[O,-.4,-.58,.11,.13],[X,1.25,-.55,.16,.12],[x,1.65,.35,.07,.6],[x,-1.7,-.25,.06,.5],[x,2.6,.55,.31,.07,.86],[u,-2.65,-.4,.28,.08],[i,-1.3,.75,.18,.1,.7],[s,2.2,-.6,.15,.1,.8],[d,-.18,1.23,1.05,.23,.32]],b=new Uint8Array(I*Z*4),C=new Float32Array(I);for(const[H,V,A,f,h,e=1]of U){for(let p=0;p<I;p++){const N=((p+.5)/I-.5)*2*Math.PI,M=Math.abs(N-V);C[p]=Fe(Math.min(M,2*Math.PI-M),f*o,r)}for(let p=0;p<Z;p++){const N=((p+.5)/Z-.5)*Math.PI,M=Fe(Math.abs(N-A),h*o,r)*e*127.5;if(M!==0)for(let T=0;T<I;T++){const P=C[T]*M;if(P===0)continue;const m=(p*I+T)*4;for(let S=0;S<3;S++)b[m+S]=Math.min(255,Math.round(b[m+S]+H[S]*P))}}}return Le=a,Ce=b,b}const We={spinRate:100,lean:20,startAngle:0,staticAngle:55,baseRoll:-40,basePitch:12,baseYaw:18,offsetX:0,offsetY:0,cameraDistance:40,ior:150,bounces:3,innerReflection:250,fresnel:100,exposure:100,lightIntensity:100,stripSize:100,stripSoftness:2,smoke:25,pinkColor:"#E0407A",yellowColor:"#E8D870",blueColor:"#1E3CE0",periwinkleColor:"#ABB1DD",tealColor:"#7FE0C8",whiteColor:"#F2F2F2",mauveColor:"#957BA5",glassTint:"#F4F6FF",resolution:100,grain:0,vignette:0};function w(t,o){if(typeof t!="string")return o;let r=t.trim();const a=r.match(/^var\([^,]+,\s*(.+)\)$/);if(a&&(r=a[1].trim()),r[0]==="#"){let i=r.slice(1);if((i.length===3||i.length===4)&&(i=i.split("").map(s=>s+s).join("")),i.length>=6){const s=parseInt(i.slice(0,6),16);if(!isNaN(s))return[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255]}return o}const u=r.match(/rgba?\(([^)]+)\)/i);if(u){const i=u[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);if(i.length>=3&&i.slice(0,3).every(s=>isFinite(s)))return[i[0]/255,i[1]/255,i[2]/255]}return o}function z(t,o){const r=new Array(9).fill(0);for(let a=0;a<3;a++)for(let u=0;u<3;u++)r[a*3+u]=t[a*3]*o[u]+t[a*3+1]*o[3+u]+t[a*3+2]*o[6+u];return r}function Ie(t){const o=Math.cos(t),r=Math.sin(t);return[1,0,0,0,o,-r,0,r,o]}function Ae(t){const o=Math.cos(t),r=Math.sin(t);return[o,0,r,0,1,0,-r,0,o]}function Ye(t){const o=Math.cos(t),r=Math.sin(t);return[o,-r,0,r,o,0,0,0,1]}function je(t,o){const r=Math.cos(o),a=Math.sin(o),u=1-r,[i,s,d]=t;return[u*i*i+r,u*i*s-a*d,u*i*d+a*s,u*i*s+a*d,u*s*s+r,u*s*d-a*i,u*i*d-a*s,u*s*d+a*i,u*d*d+r]}function Ke(t){return new Float32Array([t[0],t[3],t[6],t[1],t[4],t[7],t[2],t[5],t[8]])}const y=Math.PI/180,Ze=`#version 300 es
void main() {
    vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Je=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uRes;
uniform mat3 uRot;
uniform float uScale;
uniform vec2 uOffset;
uniform float uCamDist;
uniform float uFocal;
uniform float uRadius;
uniform float uIor;
uniform float uSpread;
uniform int uBounces;
uniform ivec2 uTraceSteps;
uniform float uInner;
uniform float uFresnel;
uniform float uExposure;
uniform float uLight;
uniform sampler2D uStudio;
uniform float uSmoke;
uniform vec3 uTint;
uniform vec3 uBg;
uniform float uGrain;
uniform float uVignette;
uniform float uTime;

float sdBox(vec3 p) {
    float r = uRadius;
    vec3 q = abs(p) - vec3(0.5 - r);
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

vec3 calcNormal(vec3 p) {
    vec3 q = abs(p) - vec3(0.5 - uRadius);
    vec3 bevel = max(q, 0.0);
    if (dot(bevel, bevel) > 1e-12) return normalize(bevel) * sign(p);
    if (q.x >= q.y && q.x >= q.z) return vec3(sign(p.x), 0.0, 0.0);
    if (q.y >= q.z) return vec3(0.0, sign(p.y), 0.0);
    return vec3(0.0, 0.0, sign(p.z));
}

vec2 slab(vec3 o, vec3 d) {
    vec3 dd = mix(d, vec3(1e-6), step(abs(d), vec3(1e-6)));
    vec3 inv = 1.0 / dd;
    vec3 t1 = (vec3(-0.5) - o) * inv;
    vec3 t2 = (vec3(0.5) - o) * inv;
    vec3 tn = min(t1, t2);
    vec3 tf = max(t1, t2);
    return vec2(max(max(tn.x, tn.y), tn.z), min(min(tf.x, tf.y), tf.z));
}

vec3 env(vec3 d) {
    float az = atan(d.x, -d.z);
    float el = asin(clamp(d.y, -1.0, 1.0));
    vec2 uv = vec2(az * 0.159154943, el * 0.318309886) + 0.5;
    vec3 L = 2.0 * textureLod(uStudio, uv, 0.0).rgb;
    float smoke = smoothstep(0.35, 1.3, abs(az)) * (1.0 - abs(el) * 0.63);
    return uBg + L * uLight + uSmoke * smoke * vec3(0.25, 0.29, 0.35);
}

vec3 W(vec3 d) { return uRot * d; }

float schlick(float c) {
    float f0 = 0.04;
    return f0 + (1.0 - f0) * pow(1.0 - clamp(c, 0.0, 1.0), 5.0);
}

vec3 shade(vec3 p, vec3 d) {
    vec3 n = calcNormal(p);
    float F = clamp(schlick(dot(-d, n)) * uFresnel, 0.0, 1.0);
    vec3 col = env(W(reflect(d, n))) * F;

    vec3 rd = refract(d, n, 1.0 / max(uIor, 1.0001));
    vec3 thr = vec3(1.0 - F) * uTint;
    vec3 pp = p - n * 0.002;

    for (int b = 0; b < uBounces; b++) {
        vec3 q = pp + rd * max(slab(pp, rd).y, 0.0);
        for (int i = 0; i < uTraceSteps.y; i++) {
            float s = sdBox(q);
            if (s < 0.0004) break;
            q -= rd * s;
        }
        vec3 n2 = calcNormal(q);
        vec3 dg = refract(rd, -n2, uIor);
        bool tir = dot(dg, dg) < 0.5;
        if (!tir) {
            vec3 dr = refract(rd, -n2, max(uIor - uSpread, 1.0001));
            vec3 db = refract(rd, -n2, uIor + uSpread);
            float er = dot(dr, dr) > 0.5 ? env(W(dr)).r : 0.0;
            float eg = env(W(dg)).g;
            float eb = dot(db, db) > 0.5 ? env(W(db)).b : 0.0;
            float Fe = schlick(dot(dg, n2));
            col += thr * (1.0 - Fe) * vec3(er, eg, eb);
            thr *= min(Fe * uInner, 1.0) * uTint;
        } else {
            thr *= uTint;
        }
        rd = reflect(rd, -n2);
        pp = q - n2 * 0.002;
    }
    return col;
}

vec3 tone(vec3 c) {
    c *= uExposure;
    vec3 k = vec3(0.8);
    vec3 over = max(c - k, 0.0);
    return min(c, k) + 0.15 * (1.0 - exp(-over / 0.15));
}

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
    vec2 frag = gl_FragCoord.xy;
    float m = max(min(uRes.x, uRes.y), 1.0);
    vec2 uv = (frag - 0.5 * uRes) / m;
    uv -= uOffset;
    uv /= max(uScale, 0.01);

    vec3 ro = vec3(0.0, 0.0, uCamDist);
    vec3 rdw = normalize(vec3(uv, -uFocal));
    mat3 inv = transpose(uRot);
    vec3 o = inv * ro;
    vec3 d = inv * rdw;

    vec3 col = uBg;
    vec2 tb = slab(o, d);
    if (tb.x < tb.y && tb.y > 0.0) {
        float t = max(tb.x, 0.0);
        bool hit = false;
        for (int i = 0; i < uTraceSteps.x; i++) {
            float s = sdBox(o + d * t);
            if (s < 0.0004) { hit = true; break; }
            t += s;
            if (t > tb.y) break;
        }
        if (hit) col = tone(shade(o + d * t, d));
    }

    vec2 vq = frag / uRes - 0.5;
    col *= 1.0 - uVignette * smoothstep(0.2, 0.75, length(vq) * 1.2);
    float g = hash(frag + floor(uTime * 24.0) * 17.31) - 0.5;
    col += g * uGrain * 0.25;
    outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,$e=["uRes","uRot","uScale","uOffset","uCamDist","uFocal","uRadius","uIor","uSpread","uBounces","uInner","uFresnel","uExposure","uLight","uStudio","uSmoke","uTint","uBg","uGrain","uVignette","uTime"];function Pe(t){const{speed:o=50,scale:r=100,rounded:a=14,dispersion:u=50,tilt:i=35,background:s="#000000",style:d}=t,O=E.useRef(null),X=E.useRef(null),x=E.useRef(t);x.current=t;const U=E.useRef(!1),b=E.useRef(!1),C=E.useRef(0),H=E.useRef(0),V=E.useRef(0),A=E.useRef({x:0,y:0});return E.useEffect(()=>{const f=O.current,h=X.current;if(!f||!h)return;const e=h.getContext("webgl2",{antialias:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!e)return;const p=e.getExtension("KHR_parallel_shader_compile"),N=e.getParameter(e.MAX_RENDERBUFFER_SIZE),M=(W,l)=>{const L=e.createShader(W);if(!L)throw new Error("OneSolidGlass: shader alloc failed");return e.shaderSource(L,l),e.compileShader(L),L},T=M(e.VERTEX_SHADER,Ze),P=M(e.FRAGMENT_SHADER,Je),m=e.createProgram();if(!m)throw new Error("OneSolidGlass: program alloc failed");e.attachShader(m,T),e.attachShader(m,P),e.linkProgram(m);let S=!1,J=0,ie;function De(){e.useProgram(m);const W=e.createVertexArray();e.bindVertexArray(W);const l={};for(const n of $e){const c=e.getUniformLocation(m,n);if(!c)throw new Error("OneSolidGlass: missing uniform "+n);l[n]=c}e.uniform2i(e.getUniformLocation(m,"uTraceSteps"),24,12);const L=e.createTexture();if(!L)throw new Error("OneSolidGlass: studio texture allocation failed");e.bindTexture(e.TEXTURE_2D,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.uniform1i(l.uStudio,0);const se=n=>{const c={...We,...n.advanced},g=Ve({pink:w(c.pinkColor,[.88,.25,.48]),amber:w(c.yellowColor,[.91,.85,.44]),blue:w(c.blueColor,[.12,.24,.88]),lavender:w(c.periwinkleColor,[.67,.69,.87]),teal:w(c.tealColor,[.5,.88,.78]),white:w(c.whiteColor,[.95,.95,.95]),mauve:w(c.mauveColor,[.58,.48,.65])},c.stripSize/100,Math.max(1e-4,c.stripSoftness/100));e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,I,Z,0,e.RGBA,e.UNSIGNED_BYTE,g);const R=Math.max(c.cameraDistance/10,1.5);return e.uniform1f(l.uCamDist,R),e.uniform1f(l.uFocal,.45*(R-.5)),e.uniform1f(l.uScale,Math.max(n.scale??100,1)/100),e.uniform1f(l.uRadius,Math.min(Math.max(n.rounded??14,0),100)/100*.5),e.uniform1f(l.uIor,Math.max(c.ior/100,1.0001)),e.uniform1f(l.uSpread,Math.max(n.dispersion??50,0)/100*.06),e.uniform1i(l.uBounces,Math.round(Math.min(Math.max(c.bounces,0),6))),e.uniform1f(l.uInner,c.innerReflection/100),e.uniform1f(l.uExposure,c.exposure/100),e.uniform1f(l.uSmoke,c.smoke/100),e.uniform3fv(l.uTint,w(c.glassTint,[.96,.96,1])),e.uniform3fv(l.uBg,w(n.background,[0,0,0])),e.uniform1f(l.uGrain,c.grain/100),e.uniform1f(l.uVignette,c.vignette/100),c};let $=x.current,v=se($),D=f.offsetWidth,k=f.offsetHeight;const ce=new ResizeObserver(([n])=>{D=n.contentRect.width,k=n.contentRect.height});ce.observe(f);const ue=()=>{U.current=!0};let Q=0,ee=0,te=0,ne=0;const le=()=>{U.current=!1,Q=ee=0},fe=n=>{n.pointerType==="touch"||b.current||!D||!k||(Q=(n.offsetX/D-.5)*16,ee=(.5-n.offsetY/k)*9)};let Y=null;const de=n=>{!n.isPrimary||n.button!==0||x.current.dragToRotate===!1||(Y=n.pointerId,f.setPointerCapture(n.pointerId),b.current=!0,A.current={x:n.clientX,y:n.clientY},h.style.cursor="grabbing")},me=n=>{if(!b.current||n.pointerId!==Y)return;const c=n.clientX-A.current.x,g=n.clientY-A.current.y;A.current={x:n.clientX,y:n.clientY};const R=Math.max(x.current.dragSensitivity??50,0)/100;H.current+=c*R*.5,V.current+=g*R*.5},_=n=>{n.pointerId===Y&&(Y=null,f.hasPointerCapture(n.pointerId)&&f.releasePointerCapture(n.pointerId),b.current=!1,h.style.cursor=x.current.dragToRotate===!1?"default":"grab")};f.addEventListener("pointerenter",ue),f.addEventListener("pointerleave",le),f.addEventListener("pointerdown",de),f.addEventListener("pointermove",fe),window.addEventListener("pointermove",me),f.addEventListener("lostpointercapture",_),window.addEventListener("pointerup",_),window.addEventListener("pointercancel",_),h.style.cursor=x.current.dragToRotate===!1?"default":"grab",h.style.touchAction="pan-y pinch-zoom";const ve=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let F=0,he=!0,j=-1,pe=0,K=!0;const ke=performance.now(),ge=n=>{if(F=0,!K||document.hidden||e.isContextLost())return;F=requestAnimationFrame(ge);const c=j<0?0:n-j,g=x.current,R=Math.min(c/1e3,.1);j=n,g!==$&&($=g,v=se(g));const _e=U.current||b.current?1:0;C.current+=(_e-C.current)*Math.min(R*6,1);const Be=1+C.current*Math.max(g.hoverSpeedBoost??50,0)/100,Ge=Math.max(0,g.speed??50)*Be;pe+=v.spinRate*y*(Ge/50)*R;const qe=Math.min(Math.max(v.resolution,25),100)/100,be=Math.min(Math.max(window.devicePixelRatio||1,2)*qe,N/Math.max(D,k,1)),B=Math.max(1,Math.round(D*be)),G=Math.max(1,Math.round(k*be));if(D<=0||k<=0)return;(h.width!==B||h.height!==G)&&(h.width=B,h.height=G),e.viewport(0,0,B,G);const Re=ve?ve.matches:!1,Ue=(Re?v.staticAngle:v.startAngle)*y+(Re?0:pe),we=(g.tilt??35)*y,q=[Math.sin(we),Math.cos(we),Math.sin(v.lean*y)],oe=Math.hypot(q[0],q[1],q[2])||1,Ne=[q[0]/oe,q[1]/oe,q[2]/oe],ye=1-Math.exp(-R*12);te+=(H.current+Q-te)*ye,ne+=(V.current+ee-ne)*ye;const ze=z(Ie(ne*y),Ae(te*y)),Oe=z(ze,z(Ye(v.baseRoll*y),z(Ie(v.basePitch*y),Ae(v.baseYaw*y)))),Xe=z(je(Ne,Ue),Oe),Me=Math.max(Math.min(B,G),1);e.uniform2f(l.uRes,B,G),e.uniformMatrix3fv(l.uRot,!1,Ke(Xe)),e.uniform2f(l.uOffset,v.offsetX/100*B/Me,-(v.offsetY/100)*G/Me);const Te=1+C.current*Math.max(g.hoverGlow??60,0)/100;e.uniform1f(l.uFresnel,v.fresnel/100*Te),e.uniform1f(l.uLight,v.lightIntensity/100*Te),e.uniform1f(l.uTime,(n-ke)/1e3),e.drawArrays(e.TRIANGLES,0,3),he&&!e.isContextLost()&&(he=!1,g.onFirstFrame?.())};function xe(){!F&&K&&!document.hidden&&!e.isContextLost()&&(j=-1,F=requestAnimationFrame(ge))}function re(){!K||document.hidden?(cancelAnimationFrame(F),F=0):xe()}const Ee=new IntersectionObserver(([n])=>{K=n.isIntersecting,re()});return Ee.observe(f),document.addEventListener("visibilitychange",re),xe(),()=>{cancelAnimationFrame(F),document.removeEventListener("visibilitychange",re),ce.disconnect(),Ee.disconnect(),f.removeEventListener("pointerenter",ue),f.removeEventListener("pointerleave",le),f.removeEventListener("pointerdown",de),f.removeEventListener("pointermove",fe),window.removeEventListener("pointermove",me),f.removeEventListener("lostpointercapture",_),window.removeEventListener("pointerup",_),window.removeEventListener("pointercancel",_),e.deleteVertexArray(W),e.deleteTexture(L)}}function ae(){if(!S&&!e.isContextLost()){if(p&&!e.getProgramParameter(m,p.COMPLETION_STATUS_KHR)){J=window.setTimeout(ae,16);return}if(!e.getProgramParameter(m,e.LINK_STATUS)){console.error("Glass cube shader link failed",e.getProgramInfoLog(m),e.getShaderInfoLog(T),e.getShaderInfoLog(P));return}ie=De()}}return J=window.setTimeout(ae,0),()=>{S=!0,clearTimeout(J),ie?.(),e.deleteProgram(m),e.deleteShader(T),e.deleteShader(P)}},[]),Se.jsx("div",{ref:O,style:{position:"relative",width:"100%",height:"100%",minWidth:1200,minHeight:800,background:s,overflow:"hidden",...d},children:Se.jsx("canvas",{ref:X,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}})})}Pe.displayName="Glass Cube";const Qe={exposure:127,lightIntensity:118,startAngle:24,bounces:3,stripSize:126,stripSoftness:6,smoke:42,blueColor:"#778EEB",periwinkleColor:"#C9D4FA",tealColor:"#A2D5EB",pinkColor:"#BF95BD",yellowColor:"#EAD3AC",whiteColor:"#F4F4FF"};function nt(t){const o=t.parentElement,r=()=>o.classList.remove("live"),a=He.createRoot(t,{onUncaughtError:r});let u=0;function i(){a.render(E.createElement(Pe,{key:++u,background:getComputedStyle(document.body).backgroundColor,onFirstFrame:()=>o.classList.add("live"),speed:12,hoverSpeedBoost:20,hoverGlow:25,advanced:Qe,style:{minWidth:0,minHeight:0}}))}function s(d){d.preventDefault(),r()}return t.addEventListener("webglcontextlost",s,!0),t.addEventListener("webglcontextrestored",i,!0),i(),()=>{t.removeEventListener("webglcontextlost",s,!0),t.removeEventListener("webglcontextrestored",i,!0);const d=t.querySelector("canvas")?.getContext("webgl2");a.unmount(),d&&!d.isContextLost()&&d.getExtension("WEBGL_lose_context")?.loseContext(),r()}}export{nt as mountSolidGlass};

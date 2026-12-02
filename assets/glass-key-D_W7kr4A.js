import{r as F,c as Kt}from"./client-O8Bm62lq.js";import{j as Bt}from"./jsx-runtime-u17CrQMm.js";function Ht(o,s,l){const e=o.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!e)throw new Error("WebGL2 unavailable for glass key");const f=e.getExtension("KHR_parallel_shader_compile"),v=e.getParameter(e.MAX_RENDERBUFFER_SIZE),n=e.createProgram();for(const[c,h]of[[e.VERTEX_SHADER,s],[e.FRAGMENT_SHADER,l]]){const T=e.createShader(c);e.shaderSource(T,h),e.compileShader(T),e.attachShader(n,T),e.deleteShader(T)}e.linkProgram(n);const a=new Map;let g,M,I=!1;function k(c){return a.has(c)||a.set(c,e.getUniformLocation(n,c)),a.get(c)}function _(){if(I)return!0;if(e.isContextLost()||f&&!e.getProgramParameter(n,f.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(n,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(n));e.useProgram(n);for(const[c,h]of Object.entries({uEdgeSamples:5,uSpectralSamples:6,uInterfaces:7,uMarchSteps:40,uGlowSteps:28}))e.uniform1i(k(c),h);return M=e.createVertexArray(),e.bindVertexArray(M),g=e.createTexture(),e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),I=!0,!0}function R({width:c,height:h,uniforms:T,print:W}){o.width!==c&&(o.width=c),o.height!==h&&(o.height=h),e.viewport(0,0,c,h),W&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,W),e.generateMipmap(e.TEXTURE_2D));for(const[P,b]of Object.entries(T)){const A=k(P);switch(b.length){case 1:e.uniform1f(A,b[0]);break;case 2:e.uniform2fv(A,b);break;case 3:e.uniform3fv(A,b);break;case 4:e.uniform4fv(A,b);break;case 9:e.uniformMatrix3fv(A,!1,b);break}}e.drawArrays(e.TRIANGLES,0,3)}function u(c){const h=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush();function T(){if(!h||e.isContextLost())return c();if(e.clientWaitSync(h,0,0)===e.TIMEOUT_EXPIRED){setTimeout(T,3);return}e.deleteSync(h),c()}T()}return{ready:_,draw:R,limit:v,waitForGPU:u,dispose(){e.deleteTexture(g),e.deleteVertexArray(M),e.deleteProgram(n),e.getExtension("WEBGL_lose_context")?.loseContext()}}}function Vt(o,s,l,e){let f,v,n,a=!0,g=!1,M=0,I=4096;function k(){const u=document.createElement("canvas");return u.style.cssText="display:block;width:100%;height:100%;pointer-events:none",o.append(u),f?.remove(),f=u,u}function _(u){I=u,a=!1,e.ready()}function R(){if(n?.terminate(),n=null,g)return;const u=k();u.addEventListener("webglcontextlost",c=>{c.preventDefault(),a=!0,e.lost()}),u.addEventListener("webglcontextrestored",R,{once:!0});try{let c=function(){if(!g)try{v.ready()?_(v.limit):M=setTimeout(c,25)}catch(h){console.error("Glass key",h),e.lost()}};v=Ht(u,s,l),c()}catch(c){console.error("Glass key",c),e.lost()}}if(typeof Worker=="function"&&HTMLCanvasElement.prototype.transferControlToOffscreen)try{const u=k().transferControlToOffscreen();n=new Worker(new URL(""+new URL("key-worker-Dy8hVsY_.js",import.meta.url).href,import.meta.url),{type:"module"}),n.onmessage=({data:c})=>{g||(c.type==="ready"?_(c.limit):c.type==="drawn"?(a=!1,e.drawn()):c.type==="lost"?(a=!0,e.lost()):c.type==="error"&&R())},n.onerror=R,n.postMessage({type:"init",canvas:u,vertex:s,fragment:l},[u])}catch{M=setTimeout(R,0)}else M=setTimeout(R,0);return{get available(){return!a&&!g},get limit(){return I},draw(u){n?(a=!0,n.postMessage({type:"draw",...u},u.print?[u.print.data.buffer]:[])):(v.draw(u),e.drawn())},dispose(){g=!0,clearTimeout(M),n?.terminate(),v?.dispose(),f?.remove()}}}new Proxy({},{get:(o,s)=>String(s)});const Et={into:{},out:{hover:"advanced"}},Xt={};function Yt(o){const s={...o};for(const[l,e]of Object.entries(Et.into))s[l]=o?.[e]?.[l]??Xt[e]?.[l];for(const[l,e]of Object.entries(Et.out))s[l]!==void 0&&(s[e]={...s[e]??{},[l]:s[l]});return s}const $t={turn:41,elevation:47,capHeight:61,topRatio:67,cornerRadius:8,dishDepth:4,wall:10,tiltRange:12,nodRange:5,bobAmount:5,driftPeriod:8e3,lightPeriod:12e3,pressInterval:6,pressDepth:10,pressTilt:2,pressDamping:52,ior:155,lightIntensity:100,rimStrength:100,rimPower:30,glow:8,light1Color:"#FF5A2A",light1Angle:172,light2Color:"#FF3FA8",light2Angle:152,light3Color:"#3A5BFF",light3Angle:186,light4Color:"#D8D6E6",light4Angle:183,keyColor:"#F4F4FF",keyAngle:0,keyHeight:65,hover:50,grain:35,vignette:0},jt={x:0,y:0,angle:0,tilt:0},Qt={x:0,y:0,size:100,angle:0,tint:!0};function Zt(o){return typeof o=="string"?o:o?.src||""}const Jt=13,eo=`#version 300 es
void main() {
    vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,to=`#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2 uCentre;
uniform float uPx;
uniform vec2 uRoll;
uniform mat3 uInv;
uniform vec3 uOff;
uniform vec3 uTarget;
uniform float uElev;
uniform vec4 uShape;
uniform vec3 uDish;
uniform vec2 uWall;
uniform vec2 uIor;
uniform float uEnvRot;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform vec4 uAz;
uniform vec3 uKeyCol;
uniform vec2 uKeyDir;
uniform vec3 uPtr;
uniform float uPtrGain;
uniform vec4 uPL;
uniform float uLight;
uniform float uRim;
uniform float uRimPow;
uniform float uGlow;
uniform sampler2D uLegend;
uniform vec3 uLegendCol;
uniform float uLegendSize;
uniform float uLegLod;
uniform float uTint;
uniform vec3 uBg;
uniform float uGrain;
uniform float uSeed;
uniform float uVig;
uniform vec2 uRes;
uniform int uEdgeSamples;
uniform int uSpectralSamples;
uniform int uInterfaces;
uniform int uMarchSteps;
uniform int uGlowSteps;

const float PI = 3.14159265;
const float TAU = 6.28318531;
// Spectral samples per exit ray: six hues read as a continuous rainbow fringe
// where three RGB taps show hard red/green/blue ghosts.
const int NS = 6;
const float EYE = ${Jt.toFixed(1)};
// Rounding of the bottom edges; the top lip takes uDish.z.
const float BOTTOM_ROUND = 0.03;
// Interfaces followed per ray before giving up on light trapped by total
// internal reflection: in, out to the cavity, in again, out is four.
const int EV = 7;

float smax(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return max(a, b) + h * h * k * 0.25;
}

// Tapered rounded box, bw half-wide at the base, narrowing by s per unit up.
// "open" drops the bottom face, which is how the cavity runs out of the cap.
float sdFrustum(vec3 p, float bw, float s, float h, float r, float eTop, float eBot, bool open) {
    float y = clamp(p.y, 0.0, h);
    float w = bw - s * y;
    float corner = min(r * (1.0 - 0.3 * y / h), w * 0.95);
    vec2 q = abs(p.xz) - vec2(w - corner);
    float dSide = (length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner) / sqrt(1.0 + s * s);
    float dY = open ? p.y - h : abs(p.y - h * 0.5) - h * 0.5;
    float e = p.y > h * 0.5 ? eTop : eBot;
    vec2 m = vec2(dSide + e, dY + e);
    return length(max(m, 0.0)) + min(max(m.x, m.y), 0.0) - e;
}

// The cap is a shell, as a real keycap is: an outer frustum with a dished top,
// hollowed by a cavity open at the bottom. uWall = (side wall, cavity ceiling);
// a zero wall makes it the solid block of the original.
float sdCap(vec3 p) {
    float bw = uShape.x;
    float h = uShape.z;
    float s = (bw - uShape.y) / h;
    float d = sdFrustum(p, bw, s, h, uShape.w, uDish.z, BOTTOM_ROUND, false);
    // Spherical dish, blended into the lip so the rim rolls over instead of creasing.
    d = smax(d, -(length(p - vec3(0.0, h + 3.0 - uDish.y, 0.0)) - 3.0), 0.05);
    if (uWall.x > 0.0) d = max(d, -sdFrustum(p, bw - uWall.x, s, uWall.y, max(uShape.w - uWall.x, 0.02), 0.05, 0.0, true));
    return d;
}

// Exit distance from inside the glass through the outer skin, solved exactly
// against the four tapered walls, the base, the top plane and the dish sphere.
// Rounding is left to calcN at the exit, so a leg costs no march at all.
float exitT(vec3 p, vec3 d) {
    float bw = uShape.x;
    float h = uShape.z;
    float s = (bw - uShape.y) / h;
    float t = 1e4;
    float dn = d.x + s * d.y;
    if (dn > 0.0) t = min(t, (bw - p.x - s * p.y) / dn);
    dn = -d.x + s * d.y;
    if (dn > 0.0) t = min(t, (bw + p.x - s * p.y) / dn);
    dn = d.z + s * d.y;
    if (dn > 0.0) t = min(t, (bw - p.z - s * p.y) / dn);
    dn = -d.z + s * d.y;
    if (dn > 0.0) t = min(t, (bw + p.z - s * p.y) / dn);
    if (d.y < 0.0) t = min(t, -p.y / d.y);
    if (d.y > 0.0) t = min(t, (h - p.y) / d.y);
    vec3 oc = p - vec3(0.0, h + 3.0 - uDish.y, 0.0);
    float b = dot(oc, d);
    float disc = b * b - (dot(oc, oc) - 9.0);
    if (disc > 0.0) {
        float t0 = -b - sqrt(disc);
        if (t0 > 0.0) t = min(t, t0);
    }
    return max(t, 0.0);
}

// One half-space n.x <= o of the convex cavity, folded into the ray's
// (enter, leave) interval; fl marks when that crossing is the open floor.
void halfSpace(vec3 nrm, float o, vec3 p, vec3 d, bool isFloor, inout vec2 tt, inout bvec2 fl) {
    float nd = dot(nrm, d);
    float np = dot(nrm, p);
    if (abs(nd) < 1e-6) {
        if (np > o) tt.x = 1e5;
        return;
    }
    float t = (o - np) / nd;
    if (nd > 0.0) {
        if (t < tt.y) {
            tt.y = t;
            fl.y = isFloor;
        }
    } else if (t > tt.x) {
        tt.x = t;
        fl.x = isFloor;
    }
}

// The cavity: four walls parallel to the skin, a ceiling, and the open floor at y = 0.
vec2 cavity(vec3 p, vec3 d, out bvec2 fl) {
    float s = (uShape.x - uShape.y) / uShape.z;
    float bi = uShape.x - uWall.x;
    vec2 tt = vec2(-1e4, 1e4);
    fl = bvec2(false);
    halfSpace(vec3(1.0, s, 0.0), bi, p, d, false, tt, fl);
    halfSpace(vec3(-1.0, s, 0.0), bi, p, d, false, tt, fl);
    halfSpace(vec3(0.0, s, 1.0), bi, p, d, false, tt, fl);
    halfSpace(vec3(0.0, s, -1.0), bi, p, d, false, tt, fl);
    halfSpace(vec3(0.0, 1.0, 0.0), uWall.y, p, d, false, tt, fl);
    halfSpace(vec3(0.0, -1.0, 0.0), 0.0, p, d, true, tt, fl);
    return tt;
}

// Normal filtered to the pixel's footprint (e): bevels and the cavity's inner
// edges thinner than a pixel blend instead of flickering face to face.
vec3 calcN(vec3 p, float e) {
    const vec2 k = vec2(1.0, -1.0);
    return normalize(
        k.xyy * sdCap(p + k.xyy * e) +
        k.yyx * sdCap(p + k.yyx * e) +
        k.yxy * sdCap(p + k.yxy * e) +
        k.xxx * sdCap(p + k.xxx * e));
}

// One studio strip light, laid in azimuth/elevation: a long bar at angle
// \`ang\`, \`len\` long and \`wid\` wide (radians). Its centre line burns toward
// white and its brightness ramps along its length, so every bar carries its
// own gradient into the glass.
vec3 strip(float az, float el, vec3 c, float a0, float e0, float ang, float len, float wid) {
    vec2 q = vec2((mod(az - a0 + PI, TAU) - PI) * cos(e0), el - e0);
    float ca = cos(ang);
    float sa = sin(ang);
    vec2 r = vec2(ca * q.x + sa * q.y, ca * q.y - sa * q.x);
    float along = 1.0 - smoothstep(len * 0.55, len, abs(r.x));
    float x = abs(r.y) / wid;
    float body = 1.0 - smoothstep(0.45, 1.0, x);
    float core = exp(-x * x * 6.0);
    float ramp = 0.65 + 0.35 * r.x / len;
    return c * along * ramp * (body * 0.3 + core * 2.4);
}

vec3 env(vec3 d) {
    float el = asin(clamp(d.y, -1.0, 1.0));
    float az0 = atan(d.x, d.z);
    float az = az0 - uEnvRot;
    // Dark studio: a faint ceiling, so nothing reads as void.
    vec3 c = vec3(0.003, 0.003, 0.005) + vec3(0.012, 0.011, 0.02) * smoothstep(-0.2, 0.9, d.y);
    // Laid out from the reference. Seen through a hollow cap, every face looks
    // into the same patch of the studio, behind and below the key, so that is
    // where each light's main bar sits; its twin elsewhere is what the faces
    // catch as the key turns and the lights sweep round.
    float r = 0.01745;
    // Upright bars: each wall maps azimuth across its width and elevation up its
    // height, so tall narrow lights are what draw the reference's vertical streaks.
    vec3 s = strip(az, el, uC0, uAz.x, -36.0 * r, 0.2, 0.3, 0.09);
    s += strip(az, el, uC0, uAz.x + 33.0 * r, -42.0 * r, 1.45, 0.3, 0.04);
    s += strip(az, el, uC0, uAz.x, -70.0 * r, 0.0, 0.6, 0.035) * 0.35;
    s += strip(az, el, uC1, uAz.y, -42.0 * r, 1.5707, 0.35, 0.03);
    s += strip(az, el, uC1, uAz.y + 20.0 * r, -49.0 * r, 1.5707, 0.1, 0.03);
    s += strip(az, el, uC1, uAz.y + 130.0 * r, 20.0 * r, 1.3, 0.7, 0.08);
    s += strip(az, el, uC2, uAz.z, -45.0 * r, 1.5707, 0.3, 0.018) * 0.6;
    s += strip(az, el, uC2, uAz.z, 38.0 * r, 0.05, 1.0, 0.1);
    s += strip(az, el, uC3, uAz.w, -30.0 * r, 1.5707, 0.45, 0.1) * 0.04;
    s += strip(az, el, uC3, uAz.w - 123.0 * r, 20.0 * r, 1.5, 0.75, 0.05);
    // Thin white bars beside the colour: they draw the crisp lines in the glass.
    s += strip(az, el, vec3(1.0), uAz.x + 28.0 * r, -55.0 * r, 0.05, 0.3, 0.025) * 1.2;
    s += strip(az, el, vec3(1.0), uAz.x + 43.0 * r, -40.0 * r, 1.5707, 0.3, 0.012);
    s += strip(az, el, vec3(1.0), uAz.z, 47.0 * r, 0.0, 0.6, 0.02) * 0.8;
    s += strip(az, el, vec3(1.0), uAz.x - 8.0 * r, -25.0 * r, 1.45, 0.3, 0.02);
    c += s * uLight;
    // The pointer is a hand-held light: one behind the key that the glass
    // carries through to the viewer, one in front that the faces reflect.
    if (uPL.z > 0.0) {
        c += strip(az0, el, uKeyCol, PI - uPL.x, -40.0 * r + uPL.y, 1.5707, 0.35, 0.05) * uPL.z * 1.4;
        c += strip(az0, el, uKeyCol, uPL.x, 35.0 * r + uPL.y, 0.0, 0.3, 0.08) * uPL.z * 0.9;
    }
    // Key light rides with the camera, not the sweep, so the ridges always catch it.
    c += strip(az0, el, uKeyCol, uKeyDir.x, uKeyDir.y, 0.0, 0.3, 0.12) * 1.2;
    return c;
}

uint hashU(uvec3 v) {
    uint x = v.x * 1597334677u ^ v.y * 3812015801u ^ v.z * 2798796415u;
    x ^= x >> 16;
    x *= 2246822519u;
    x ^= x >> 13;
    return x;
}

// One eye ray through canvas point frag, shaded and composited on the stage.
// sig tells main which light path it took, so main can spot edges.
vec3 sampleAt(vec2 frag, out float sig) {
    sig = 0.0;
    vec2 uv = (frag - uCentre) / uPx;
    uv = mat2(uRoll.x, uRoll.y, -uRoll.y, uRoll.x) * uv;
    float se = sin(uElev);
    float ce = cos(uElev);
    vec3 fwd = -vec3(0.0, se, ce);
    vec3 up = vec3(0.0, ce, -se);
    vec3 rdW = normalize(vec3(uv.x, 0.0, 0.0) + up * uv.y + fwd * EYE);
    vec3 roW = uTarget - fwd * EYE;
    mat3 toW = transpose(uInv);
    vec3 ro = uInv * (roW - uOff);
    vec3 rd = uInv * rdW;

    float bw = uShape.x;
    float h = uShape.z;
    float pxW = 1.0 / uPx;
    vec3 col = vec3(0.0);
    float glass = 0.0;
    float legA = 0.0;
    vec3 legC = vec3(0.0);

    // Slab test against the cap's box (plus a glow margin): pixels that miss it
    // never march, and those that hit start at the box.
    float mg = 0.2;
    vec3 inv = 1.0 / rd;
    vec3 t0 = (vec3(-bw - mg, -mg, -bw - mg) - ro) * inv;
    vec3 t1 = (vec3(bw + mg, h + mg, bw + mg) - ro) * inv;
    vec3 tmn = min(t0, t1);
    vec3 tmx = max(t0, t1);
    float tN = max(max(tmn.x, tmn.y), max(tmn.z, 0.0));
    float tF = min(min(tmx.x, tmx.y), tmx.z);

    if (tN < tF) {
        float t = 0.0;
        float minD = 1e9;
        bool hit = false;
        float eps = max(0.0004, pxW * 0.3);
        // The rounded cap sits inside its sharp hull, which is convex: intersect
        // the hull exactly, then march only the last stretch to the rounded skin.
        float s = (bw - uShape.y) / h;
        vec2 hc = vec2(-1e4, 1e4);
        bvec2 fl = bvec2(false);
        halfSpace(vec3(1.0, s, 0.0), bw, ro, rd, false, hc, fl);
        halfSpace(vec3(-1.0, s, 0.0), bw, ro, rd, false, hc, fl);
        halfSpace(vec3(0.0, s, 1.0), bw, ro, rd, false, hc, fl);
        halfSpace(vec3(0.0, s, -1.0), bw, ro, rd, false, hc, fl);
        halfSpace(vec3(0.0, 1.0, 0.0), h, ro, rd, false, hc, fl);
        halfSpace(vec3(0.0, -1.0, 0.0), 0.0, ro, rd, false, hc, fl);
        if (hc.x < hc.y && hc.y > 0.0) {
            t = max(hc.x, 0.0);
            for (int i = 0; i < uMarchSteps; i++) {
                float d = sdCap(ro + rd * t);
                minD = min(minD, d);
                if (d < eps) { hit = true; break; }
                t += d;
                if (t > hc.y) break;
            }
        }
        // Rays that miss the hull only need their closest approach, for the glow.
        if (!hit && uGlow > 0.0 && minD > pxW * 3.0) {
            float tg = tN;
            for (int i = 0; i < uGlowSteps; i++) {
                float d = sdCap(ro + rd * tg);
                minD = min(minD, d);
                tg += max(d * 0.8, pxW * 0.5);
                if (tg > tF) break;
            }
        }
        if (hit) {
            vec3 p = ro + rd * t;
            float ne = max(0.0015, pxW * 0.8);
            vec3 n = calcN(p, ne);
            float cosi = clamp(dot(n, -rd), 0.0, 1.0);
            float ior = uIor.x;

            // Shared path, traced once at the middle wavelength: glass, the air
            // cavity, glass again, with total internal reflection wherever the
            // angle forbids leaving. Those bounces are where real glass gets its
            // sparkle, and the hollow is what doubles every edge.
            vec3 d = refract(rd, n, 1.0 / ior);
            vec3 q = p - n * 0.002;
            bool inGlass = true;
            vec3 evN[EV];
            int evK[EV];
            int nev = 0;
            // 0 trapped, 1 out through the skin, 2 out through the open bottom
            int fate = 0;
            float path = 0.0;
            for (int i = 0; i < uInterfaces; i++) {
                bvec2 fl;
                if (inGlass) {
                    float tO = exitT(q, d);
                    float tC = 1e4;
                    if (uWall.x > 0.0) {
                        vec2 c = cavity(q, d, fl);
                        if (c.x <= c.y && c.x > 0.0 && !fl.x) tC = c.x;
                    }
                    float tt = min(tO, tC);
                    q += d * tt;
                    path += tt;
                    vec3 nn = calcN(q, ne);
                    evN[i] = nn;
                    nev = i + 1;
                    vec3 ex = refract(d, -nn, ior);
                    if (dot(ex, ex) < 1e-4) {
                        evK[i] = 0;
                        d = reflect(d, nn);
                        q -= nn * 0.002;
                        continue;
                    }
                    evK[i] = 1;
                    d = ex;
                    if (tC < tO) {
                        inGlass = false;
                        q += nn * 0.002;
                    } else {
                        fate = 1;
                        break;
                    }
                } else {
                    vec2 c = cavity(q, d, fl);
                    if (fl.y) {
                        fate = 2;
                        break;
                    }
                    q += d * c.y;
                    vec3 nn = calcN(q, ne);
                    evN[i] = nn;
                    evK[i] = 2;
                    nev = i + 1;
                    d = refract(d, nn, 1.0 / ior);
                    q -= nn * 0.002;
                    inGlass = true;
                }
            }

            sig = 1.0 + float(nev) + 10.0 * float(fate);

            // Each wavelength replays the same interfaces at its own index.
            vec3 tr = vec3(0.0);
            vec3 wsum = vec3(0.0);
            for (int k = 0; k < uSpectralSamples; k++) {
                float f = float(k) / float(NS - 1);
                vec3 w = clamp(abs(fract(f * 0.72 + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
                float ik = ior + uIor.y * (f * 2.0 - 1.0);
                vec3 dk = refract(rd, n, 1.0 / ik);
                for (int i = 0; i < uInterfaces; i++) {
                    if (i >= nev) break;
                    vec3 nn = evN[i];
                    if (evK[i] == 0) {
                        dk = reflect(dk, nn);
                    } else if (evK[i] == 1) {
                        vec3 ex = refract(dk, -nn, ik);
                        dk = dot(ex, ex) < 1e-4 ? reflect(dk, nn) : ex;
                    } else {
                        dk = refract(dk, nn, 1.0 / ik);
                    }
                }
                tr += w * env(toW * dk) * (fate == 0 ? 0.3 : 1.0);
                wsum += w;
            }
            tr /= wsum;
            tr *= mix(1.0, 0.75, clamp(path / 2.0, 0.0, 1.0));

            vec3 refl = env(toW * reflect(rd, n));
            float F = 0.04 + 0.96 * pow(1.0 - cosi, 5.0);
            col = tr * (1.0 - F) + refl * F;

            float g = 1.0 - cosi;
            col += vec3(pow(g, uRimPow * 1.08), pow(g, uRimPow), pow(g, uRimPow * 0.92)) * uRim;

            // Bevels: a rounded edge faces a whole arc of the studio at once and
            // pipes light along the wall, so on a real cap it is the brightest
            // thing in frame. Picked out by normals lying between two faces.
            vec2 nh = abs(n.xz);
            float vert = smoothstep(0.45, 0.8, min(nh.x, nh.y) / max(max(nh.x, nh.y), 1e-3)) * (1.0 - smoothstep(0.45, 0.7, n.y));
            float lip = smoothstep(0.32, 0.5, n.y) * (1.0 - smoothstep(0.86, 0.95, n.y)) * step(h * 0.75, p.y);
            float base = smoothstep(0.1, 0.4, -n.y) * step(p.y, 0.1);
            float edge = max(max(vert, lip), base * 0.5);
            col += edge * (vec3(0.85, 0.88, 1.0) * 0.9 + tr) * uRim;

            // Pointer torch: a pool of the key light under the cursor, measured in
            // screen pixels so it sits exactly there at any zoom or Placement. The
            // bevels and the grazing gloss catch it hardest, as real glass does.
            vec2 dp = (frag - uPtr.xy) / uPtr.z;
            float pool = exp(-dot(dp, dp));
            col += uKeyCol * uPtrGain * pool * (0.2 + edge * 1.4 + F * 2.5 + exp(-dot(dp, dp) * 12.0) * 0.35);

            // The print (legend text or the uploaded mark) covers the top face's
            // square. Its mip level comes from the CPU, so sampling it inside this
            // branch never leans on screen-space derivatives.
            if (n.y > 0.6 && p.y > h * 0.85) {
                vec2 tuv = p.xz / uLegendSize + 0.5;
                if (tuv.x > 0.0 && tuv.x < 1.0 && tuv.y > 0.0 && tuv.y < 1.0) {
                    float fade = smoothstep(0.6, 0.8, n.y);
                    vec4 pr = textureLod(uLegend, tuv, uLegLod);
                    legA = pr.a * fade;
                    legC = mix(pr.rgb, uLegendCol, uTint);
                    // Print sits under a glossy surface: a faint bloom around it.
                    float halo = textureLod(uLegend, tuv, uLegLod + 3.0).a * fade;
                    col += legC * halo * 0.18;
                }
            }
            glass = 1.0;
        } else {
            // Soft halo sized in key units, so it reads the same at any zoom and never
            // shows the march's steps; the silhouette itself is smoothed in main.
            col = vec3(0.85, 0.85, 0.95) * uGlow * exp(-max(minD, 0.0) / (0.035 + pxW));
            glass = 1.0;
        }
    }

    // Filmic roll-off: hot orange burns through yellow to white, as on film.
    col = 1.0 - exp(-col * 1.35);
    // The print sits on the surface, so it is laid on after the roll-off and stays pure.
    col = mix(col, legC, legA);
    return uBg + col * glass * (1.0 - uBg);
}

// Rotated-grid offsets for the edge resample; the first is the pixel centre.
const vec2 RG[5] = vec2[5](vec2(0.0), vec2(0.125, 0.375), vec2(-0.375, 0.125), vec2(0.375, -0.125), vec2(-0.125, -0.375));

void main() {
    vec2 frag = gl_FragCoord.xy;
    // Edge-adaptive anti-aliasing: where a 2x2 quad straddles the silhouette, a
    // bevel, a change of light path or a hard colour step, four more rays on a
    // rotated grid average the pixel. Flat glass and the stage pay for one.
    // One call site, so the big body is compiled once.
    vec3 outC = vec3(0.0);
    float n = 0.0;
    bool edge = false;
    for (int i = 0; i < uEdgeSamples; i++) {
        float sg;
        vec3 c = sampleAt(frag + RG[i], sg);
        if (i == 0) {
            vec3 fc = fwidth(c);
            edge = fwidth(sg) > 0.5 || max(fc.r, max(fc.g, fc.b)) > 0.12;
        }
        outC += c;
        n += 1.0;
        if (!edge) break;
    }
    outC /= n;

    vec2 nd = (frag - 0.5 * uRes) / (0.5 * uRes);
    outC *= 1.0 - uVig * smoothstep(0.2, 1.4, length(nd));
    // Grain per device pixel, so it reads as fine film rather than blocks;
    // strongest in the mid-tones, faint on the black stage.
    uvec2 cell = uvec2(frag);
    float r = float(hashU(uvec3(cell, uint(uSeed))) >> 8) / 16777216.0;
    float lum = dot(outC, vec3(0.299, 0.587, 0.114));
    outC += (r - 0.5) * uGrain * (0.25 + 0.75 * smoothstep(0.0, 0.35, lum) * (1.0 - 0.6 * lum));
    outColor = vec4(clamp(outC, 0.0, 1.0), 1.0);
}`,S=Math.PI/180;function r(o,s){return typeof o=="number"&&isFinite(o)?o:s}function x(o,s,l){return Math.min(l,Math.max(s,o))}const Se=new Map;function oo(o,s){if(typeof o!="string")return s;const l=Se.get(o);if(l)return l;let e=null;const f=o.match(/rgba?\(([^)]+)\)/i);if(f){const n=f[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);n.length>=3&&(e=[n[0]/255,n[1]/255,n[2]/255])}else{const n=o.match(/#([0-9a-f]{3,8})/i);if(n){let a=n[1];(a.length===3||a.length===4)&&(a=a.split("").map(g=>g+g).join("")),e=[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}}const v=e&&e.every(n=>isFinite(n))?e:s;return Se.size>200&&Se.clear(),Se.set(o,v),v}function no(o,s,l,e,f){let v=0,n=1,a=f;for(let g=0;g<20;g++)3*(1-a)*(1-a)*a*o+3*(1-a)*a*a*l+a*a*a<f?v=a:n=a,a=(v+n)/2;return 3*(1-a)*(1-a)*a*s+3*(1-a)*a*a*e+a*a*a}function ao(o){const s=o?.fontSize,l=typeof s=="number"?s:parseFloat(String(s));return isFinite(l)&&l>0?l:15}const O=1024,ro=.42,so=22*S,io=.07;function St(o,s,l,e,f,v){const n=O;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,n,n),o.translate(n/2+r(f.x,0)/100*n,n/2+r(f.y,0)/100*n),o.rotate(r(f.angle,0)*S);const a=Math.max(.05,r(f.size,100)/100);if(e){const u=e.naturalWidth||1,c=e.naturalWidth&&e.naturalHeight||1,h=n*ro*a/Math.max(u,c);o.drawImage(e,-u*h/2,-c*h/2,u*h,c*h),f.tint&&(o.globalCompositeOperation="source-in",o.fillStyle="#ffffff",o.fillRect(-n,-n,2*n,2*n),o.globalCompositeOperation="source-over");return}if(!s)return;const g=l?.fontFamily||'"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',M=l?.fontWeight??600,I=l?.fontStyle||"normal";let k=Math.max(4,v*a);const _=()=>{o.font=`${I} ${M} ${k}px ${g}`};_();try{o.letterSpacing=typeof l?.letterSpacing=="string"?l.letterSpacing:"0px"}catch{}const R=o.measureText(s).width;R>n*.94&&(k=Math.max(4,k*n*.94/R),_()),o.fillStyle="#ffffff",o.textAlign="center",o.textBaseline="middle",o.fillText(s,0,k*.04)}function lo(o){o=Yt(o);const{legend:s="ctrl",mark:l,background:e="#000000",font:f={variant:"Semibold",fontSize:"25px",textAlign:"left",fontFamily:"Inter",fontWeight:400,lineHeight:"1em",letterSpacing:"0em"},legendColor:v="#FFFFFF",print:n,size:a=443,dispersion:g=50,placement:M,speed:I=50,advanced:k,style:_}=o,R=F.useRef(null),u={...$t,...k??{}},c={...jt,...M??{}},h={...Qt,...n??{}},T={legend:s,font:f,legendColor:v,size:a,dispersion:g,speed:I,background:e,adv:u,pl:c,pr:h,onFirstFrame:o.onFirstFrame},W=F.useRef(T);W.current=T;const P=F.useRef(!0),b=F.useRef(()=>{});F.useEffect(()=>b.current());const A=Zt(l),ne=F.useRef({src:"",img:null,ok:!1});F.useEffect(()=>{if(!A){ne.current={src:"",img:null,ok:!1},P.current=!0,b.current();return}const L=new window.Image;L.crossOrigin="anonymous";const p={src:A,img:L,ok:!1};ne.current=p,L.onload=()=>{ne.current===p&&(p.ok=!0,P.current=!0,b.current())},L.onerror=()=>console.warn("BerylCap: could not load mark",A),L.src=A},[A]);const Mt=`${f?.fontFamily}|${f?.fontWeight}|${f?.fontStyle}|${f?.letterSpacing}`;return F.useEffect(()=>{P.current=!0,b.current()},[h.x,h.y,h.size,h.angle,h.tint]),F.useEffect(()=>{P.current=!0,b.current();const L=f?.fontFamily;if(L&&document.fonts?.load){const p=`${f?.fontStyle||"normal"} ${f?.fontWeight??600} 64px ${L}`;document.fonts.load(p,s||"esc.").then(()=>{P.current=!0,b.current()}).catch(()=>{})}},[s,Mt]),F.useEffect(()=>{const L=R.current;if(!L)return;const p=L;let Me=!1,Be=0,Re=!0,He=!0;const ae={},re=document.createElement("canvas");re.width=re.height=O;const Z=re.getContext("2d",{willReadFrequently:!0});let se=null;const J=Vt(p,eo,to,{ready(){P.current=!0,Re=!0,ce(),C()},drawn(){Re&&(Re=!1,W.current.onFirstFrame?.()),He&&C()},lost(){p.closest(".glass-key")?.setAttribute("data-static","")}});function ie(m,...w){ae[m]=w}const E=ie,q=ie,le=ie,ke=ie;function G(m,w,y){ae[m]=oo(w,y)}let K=Math.max(1,p.offsetWidth),B=Math.max(1,p.offsetHeight),Te=1,H=1,V=1,ee=1;const ce=()=>{Te=window.devicePixelRatio||1,ee=Math.min(Te,J.limit/K,J.limit/B),H=Math.max(1,Math.round(K*ee)),V=Math.max(1,Math.round(B*ee))};ce();const Ve=new ResizeObserver(m=>{const w=m[0].contentRect;K=Math.max(1,w.width),B=Math.max(1,w.height),ce(),C()});Ve.observe(p);const d={cx:0,cy:0,x:0,y:0,over:!1,down:!1,moved:!1},te=m=>{d.cx=m.clientX,d.cy=m.clientY,d.over=!0,d.moved=!0,C()},fe=()=>{d.over=!1,d.down=!1,C()},Xe=m=>{d.down=!0,te(m)},Ye=m=>{d.down=!1,m.pointerType!=="mouse"&&(d.over=!1),C()},$e=()=>{d.over&&(d.moved=!0)};p.addEventListener("pointerenter",te),p.addEventListener("pointermove",te),p.addEventListener("pointerleave",fe),p.addEventListener("pointerdown",Xe),window.addEventListener("pointerup",Ye),window.addEventListener("pointercancel",fe),window.addEventListener("scroll",$e,{passive:!0,capture:!0});const ue=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let U=!!ue?.matches;const je=()=>{U=!!ue?.matches,C()};ue?.addEventListener?.("change",je);let Qe=!0;const Ze=new IntersectionObserver(m=>{Qe=m[m.length-1].isIntersecting,C()});Ze.observe(p);const Je=()=>C();document.addEventListener("visibilitychange",Je);const D=new Float32Array(9),t={t:0,press:0,pv:0,over:0,rest:0,lx:0,ly:0,lvx:0,lvy:0,gx:0,gy:0};let N=-1,he=0,Ce=!1,ze=0,et=-1,de=null;function C(){Me||Ce||(Ce=!0,Be=requestAnimationFrame(Rt))}b.current=C;function Rt(m){if(Ce=!1,Me||document.hidden){N=-1;return}if(!J.available)return;if(!Qe){N=-1;return}if(N>=0&&m<he-3){C();return}he=N<0||m-he>50?m+1e3/60:he+1e3/60;const w=N<0?0:Math.min((m-N)/1e3,1/20);N=m,Te!==(window.devicePixelRatio||1)&&ce();const y=W.current,i=y.adv,X=y.pl;if(d.moved){d.moved=!1;const oe=p.getBoundingClientRect();d.x=x((d.cx-oe.left)/Math.max(1,oe.width)*2-1,-1,1),d.y=x(1-(d.cy-oe.top)/Math.max(1,oe.height)*2,-1,1)}const pe=U?0:Math.max(0,r(y.speed,50))/50,tt=w*pe;U?t.t=0:t.t+=tt;const z=Math.max(0,r(i.hover,50))/50,Y=d.over&&z>0,Pe=x(r(i.elevation,47),5,85)*S,Ae=Math.cos(Pe),ot=Math.sin(Pe),$=1,me=x(r(i.topRatio,67),30,100)/100,ve=2*x(r(i.capHeight,61),10,150)/100,j=ve*Ae+(me+$)*Math.SQRT2*ot,kt=2*$*Math.SQRT2,Tt=(ve*Ae+(me-$)*Math.SQRT2*ot)/(2*Ae),ge=Math.max(20,Math.min(r(y.size,230),B*.9,K*.9*j/kt)),nt=ge*ee/j,at=Math.max(10,ge*.5),rt=((d.x*.5+.5)*K-K*(.5+r(X.x,0)/100))/at,st=((d.y*.5+.5)*B-B*(.5-r(X.y,0)/100))/at,it=Math.hypot(rt,st),xe=Y?Math.exp(-Math.pow(Math.max(0,it-1)/1.6,2)):0,lt=Y&&it<1.05?1:0,ct=Y?x(rt/1.3,-1,1)*xe:0,ft=Y?x(st/1.3,-1,1)*xe:0,Ct=1-Math.exp(-w*6);t.over+=(xe-t.over)*Ct,t.rest+=(lt-t.rest)*(1-Math.exp(-w*9));const Q=7;t.lvx+=(Q*Q*(ct-t.lx)-2*Q*t.lvx)*w,t.lvy+=(Q*Q*(ft-t.ly)-2*Q*t.lvy)*w,t.lx+=t.lvx*w,t.ly+=t.lvy*w;const ut=Y?d.x:0,ht=Y?d.y:0,dt=1-Math.exp(-w*14);t.gx+=(ut-t.gx)*dt,t.gy+=(ht-t.gy)*dt;const zt=Math.max(2,r(i.pressInterval,6)),Le=t.t%zt;let ye=-1;!U&&pe>0&&Le<.2&&(ye=Le<.12?no(.55,0,1,.45,Le/.12):1);const Fe=U||z<=0?0:d.down?1:t.rest*.32*Math.min(z,1.5);if(U)t.press=0,t.pv=0;else if(ye>=0&&ye>=t.press)t.press=ye,t.pv=0;else{const Nt=x(r(i.pressDamping,52),5,200)/100,Wt=Fe>0||pe===0?w:tt,yt=4,wt=Wt/yt;for(let bt=0;bt<yt;bt++){const qt=-196*(t.press-Fe)-2*Nt*14*t.pv;t.pv+=qt*wt,t.press+=t.pv*wt}}const pt=pe===0&&Math.abs(ct-t.lx)+Math.abs(ft-t.ly)+Math.abs(t.lvx)+Math.abs(t.lvy)<1e-4&&Math.abs(ut-t.gx)+Math.abs(ht-t.gy)<1e-4&&Math.abs(xe-t.over)+Math.abs(lt-t.rest)<.001&&Math.abs(t.press-Fe)+Math.abs(t.pv)<1e-4,De=Math.max(.5,r(i.driftPeriod,8e3)/1e3),we=t.t,be=t.over*z,Ie=1-.65*x(t.over*Math.min(z,1),0,1),mt=r(i.turn,41)+r(i.tiltRange,12)*Ie*Math.sin(2*Math.PI*we/De)+be*30*t.lx,vt=r(i.nodRange,5)*Ie*Math.sin(2*Math.PI*we/(De*.75))-be*18*t.ly+r(i.pressTilt,2)*t.press-x(r(X.tilt,0),-60,60),Pt=j*(r(i.bobAmount,5)/100)*Math.sin(2*Math.PI*we/(De*.5))*Ie,At=j*.05*Math.max(0,t.over-t.rest)*z,Lt=.1*$*t.lx*be,Ft=j*(r(i.pressDepth,10)/100)*t.press,_e=Math.cos(mt*S),Oe=Math.sin(mt*S),Ue=Math.cos(vt*S),Ge=Math.sin(vt*S);D[0]=_e,D[1]=0,D[2]=Oe,D[3]=Ge*Oe,D[4]=Ue,D[5]=-Ge*_e,D[6]=-Ue*Oe,D[7]=Ge,D[8]=Ue*_e;const Ne=2*me,Ee=Math.round(ao(y.font)/ge*j/Ne*O*4)/4,We=ne.current,qe=We.ok?We.img:null;if(Z&&(P.current||Ee!==et||qe!==de)){P.current=!1,et=Ee,de=qe,St(Z,String(y.legend??""),y.font,qe,y.pr,Ee);try{se=Z.getImageData(0,0,O,O)}catch{re.width=O,We.ok=!1,de=null,St(Z,String(y.legend??""),y.font,null,y.pr,Ee),se=Z.getImageData(0,0,O,O)}}const Dt=x(r(i.ior,155),100,250)/100,It=Math.max(0,r(y.dispersion,50))/50*.09*(1+.4*x(t.press,0,1))*(1+.7*t.over*z),_t=r(X.x,0)/100*H,Ot=-(r(X.y,0)/100)*V,gt=r(X.angle,0)*S,Ut=Math.cos(gt),Gt=Math.sin(gt);le("uPtr",(t.gx*.5+.5)*H,(t.gy*.5+.5)*V,Math.max(8,ge*ee*.32)),E("uPtrGain",U?0:t.over*z),ke("uPL",t.lx*.7,t.ly*.35,U?0:t.over*z,0),q("uRes",H,V),q("uCentre",H*.5+_t,V*.5+Ot),E("uPx",nt),q("uRoll",Ut,Gt),ae.uInv=D,le("uOff",Lt,Pt+At-Ft,0),le("uTarget",0,Tt,0),E("uElev",Pe),ke("uShape",$,me,ve,x(r(i.cornerRadius,8),0,40)/100*2);const xt=x(r(i.dishDepth,4),0,20)/100*2;le("uDish",3,xt,io);const Ke=x(r(i.wall,10),0,40)/100*$;q("uWall",Ke,Ke>0?ve-xt-Ke:0),q("uIor",Dt,It),E("uEnvRot",so*Math.sin(2*Math.PI*we/Math.max(1,r(i.lightPeriod,12e3)/1e3))+be*.4*t.lx),G("uC0",i.light1Color,[1,.35,.16]),G("uC1",i.light2Color,[1,.25,.66]),G("uC2",i.light3Color,[.23,.36,1]),G("uC3",i.light4Color,[.85,.84,.9]),ke("uAz",r(i.light1Angle,172)*S,r(i.light2Angle,152)*S,r(i.light3Angle,186)*S,r(i.light4Angle,183)*S),G("uKeyCol",i.keyColor,[.96,.96,1]),q("uKeyDir",r(i.keyAngle,0)*S,r(i.keyHeight,65)*S),E("uLight",Math.max(0,r(i.lightIntensity,100))/100*2.7*(1+.3*t.over*z)),E("uRim",Math.max(0,r(i.rimStrength,100))/100*.8*(1+.3*x(t.press,0,1))*(1+.35*t.over*z)),E("uRimPow",Math.max(.5,r(i.rimPower,30)/10)),E("uGlow",Math.max(0,r(i.glow,8))/100*.6*(1+.5*t.over*z)),G("uLegendCol",y.legendColor,[1,1,1]),E("uLegendSize",Ne),E("uLegLod",Math.max(0,Math.log2(O/Ne*.75/Math.max(.001,nt)))),E("uTint",de&&!y.pr.tint?0:1),G("uBg",y.background,[0,0,0]),E("uGrain",x(r(i.grain,35),0,100)/100*.25),pt||(ze=(ze+1)%4096),E("uSeed",ze),E("uVig",x(r(i.vignette,0),0,100)/100*.85),He=!pt,J.draw({width:H,height:V,uniforms:ae,print:se}),se=null}return C(),()=>{Me=!0,b.current=()=>{},cancelAnimationFrame(Be),Ve.disconnect(),Ze.disconnect(),p.removeEventListener("pointerenter",te),p.removeEventListener("pointermove",te),p.removeEventListener("pointerleave",fe),p.removeEventListener("pointerdown",Xe),window.removeEventListener("pointerup",Ye),window.removeEventListener("pointercancel",fe),window.removeEventListener("scroll",$e,{capture:!0}),ue?.removeEventListener?.("change",je),document.removeEventListener("visibilitychange",Je),P.current=!0,J.dispose()}},[]),Bt.jsx("div",{ref:R,style:{position:"relative",width:"100%",height:"100%",..._,overflow:"hidden",background:e,touchAction:"pan-y"}})}function uo(o){const s=o.parentElement,l=new AbortController,e={capture:!0,signal:l.signal},f=()=>s.setAttribute("data-static","");o.addEventListener("webglcontextcreationerror",f,e),o.addEventListener("webglcontextlost",f,e),o.addEventListener("webglcontextrestored",f,e),f();const v=Kt.createRoot(o,{onUncaughtError:f});return v.render(F.createElement(lo,{size:443,onFirstFrame:()=>s.removeAttribute("data-static"),background:getComputedStyle(s).backgroundColor})),()=>{l.abort(),v.unmount(),s.removeAttribute("data-static")}}export{uo as mountGlassKey};

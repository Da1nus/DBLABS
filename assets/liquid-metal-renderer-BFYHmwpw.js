const Se=`#version 300 es
in vec2 position; void main(){ gl_Position = vec4(position,0.,1.); }`,ce=`#version 300 es
precision highp float;
out vec4 o;

uniform vec2  uC;        // pill centre, device px
uniform vec2  uHalf;     // pill half-extent, device px
uniform float uT;        // seconds
uniform float uHover;    // 0..1
uniform float uPress;    // 0..1, eased
uniform vec4  uRip[3];   // xy centre (button heights, +y down), z start, w live
uniform vec4  uRipK;     // speed, ring width, decay, amplitude
uniform vec4  uRipK2;    // facet depth, facet count, crest sharpness, emission
uniform vec4  uPtr;      // xy trailing cursor, z strength, w normalised speed
uniform vec4  uPtrK;     // radius, base amplitude, speed amplitude, rim lift

#define PI 3.14159265

float sdPill(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x,q.y),0.) + length(max(q,0.)) - r;
}

/* Expanding ring from each press, in button-height units.  Three slots so a
   quick double-tap overlaps instead of cutting the first one off.

   Two things keep it from reading as a water ripple: the wavefront is
   faceted rather than circular — its radius is modulated by angle, and the
   facets rotate as it travels — and the crest profile is a cusp rather than
   a gaussian, so it lands as a crease in sheet metal instead of a soft swell. */
float ripple(vec2 p, float t){
  float sum = 0.;
  for(int i = 0; i < 3; i++){
    if(uRip[i].w < 0.5) continue;
    float age = t - uRip[i].z;
    if(age < 0. || age > 4.) continue;
    vec2  rp = p - uRip[i].xy;
    float facet = 1. + uRipK2.x * cos(uRipK2.y * atan(rp.y, rp.x) + age * 2.1 + float(i) * 2.4);
    float x = (length(rp) - age * uRipK.x * facet) / uRipK.y;
    sum += exp(-pow(abs(x) + 1e-4, uRipK2.z)) * exp(-age * uRipK.z);
  }
  return sum;
}

/* A soft well under the cursor.  It lags behind the real pointer and swells
   with speed, so moving across the button drags the metal rather than sliding
   a static blob over it. */
float pointerW(vec2 p){
  if(uPtr.z < 0.001) return 0.;
  float d = length(p - uPtr.xy) / uPtrK.x;
  return exp(-d*d) * uPtr.z;
}
/* Displacing the sample point, not the field value, is what makes this read as
   liquid: the bands bulge and stretch around the cursor like a lens instead of
   just getting brighter under it. */
vec2 pointerWarp(vec2 p){
  float w = pointerW(p);
  if(w <= 0.) return vec2(0.);
  return normalize(p - uPtr.xy + vec2(1e-5)) * w * (uPtrK.y + uPtrK.z * uPtr.w);
}
`,Ue=ce+`
uniform float uBw;       // stroke half-width, device px
uniform float uE[8];     // base, hot, chroma-across, chroma-along, speed,
                         // topBias, press lift, ripple lift

/* Arc-length position around the pill, 0..1, starting at the right-hand
   extreme and running counter-clockwise.  Straight runs and caps are measured
   in real length so a highlight travels at a constant speed all the way
   round instead of stalling on the caps. */
float perim(vec2 d, float a, float r){
  float P = 4.*a + 2.*PI*r;
  float s;
  if(d.x >= a){                                   // right cap
    float th = atan(d.y, d.x - a); if(th < 0.) th += 2.*PI;
    s = (th <= PI*0.5) ? r*th : P - r*(2.*PI - th);
  } else if(d.x <= -a){                           // left cap
    float th = atan(d.y, d.x + a); if(th < 0.) th += 2.*PI;
    s = r*PI*0.5 + 2.*a + r*(th - PI*0.5);
  } else if(d.y >= 0.){                           // top run
    s = r*PI*0.5 + (a - d.x);
  } else {                                        // bottom run
    s = r*PI*1.5 + 2.*a + (d.x + a);
  }
  return s / P;
}
// periodic bump, so a highlight wraps cleanly at s = 0
float pb(float u, float w){ u = fract(u); float x = min(u, 1.-u); return exp(-(x*x)/(w*w)); }

// travelling brightness around the rim — three lobes at different speeds and
// widths, which never quite re-align, so the light keeps re-pooling
float rimHot(float s, float t){
  float v = uE[0];
  v += 0.62 * pb(s - t*uE[4],             0.075);
  v += 0.44 * pb(s + t*uE[4]*0.63 + 0.41, 0.135);
  v += 0.30 * pb(s - t*uE[4]*0.34 + 0.73, 0.200);
  return v;
}
// soft band riding the pill edge, offset per channel to fringe across the stroke
float rimBand(float sd, float off){ return 1. - smoothstep(0., uBw*1.05, abs(sd + uBw*0.55 + off)); }

void main(){
  vec2  d  = gl_FragCoord.xy - uC;
  float sd = sdPill(d, uHalf, uHalf.y);
  if(sd > uBw*2.5 || sd < -uBw*3.5){ o = vec4(0.); return; }

  /* Each channel is offset both *across* the stroke and *along* it, so the rim
     fringes red-outside / cyan-inside and its hue also drifts as a highlight
     slides past — the two together are what read as metal rather than as a
     moving white dot. */
  float a = max(uHalf.x - uHalf.y, 0.);
  float s = perim(d, a, uHalf.y);
  float top = mix(1., 0.5 + 0.5 * (d.y / uHalf.y), uE[5]);

  // pressing lifts the whole outline, and each ripple flares it again as the
  // ring sweeps past — so the rim reports the press twice, once as a step and
  // once as a wave running round the edge
  // …and the stretch of outline nearest the cursor picks up a little too
  vec2  p   = vec2(d.x, -d.y) / (uHalf.y * 2.);
  float lift = 1. + uPress * uE[6] + ripple(p, uT) * uE[7]
             + pointerW(p) * uPtrK.w;

  o = vec4(vec3(
    rimBand(sd,  uE[2]) * rimHot(s + uE[3], uT),
    rimBand(sd,  0.   ) * rimHot(s,         uT),
    rimBand(sd, -uE[2]) * rimHot(s - uE[3], uT)
  ) * uE[1] * top * lift, 1.);
}`,He=ce+`
uniform float uP[21];    // tunables

float h21(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vn(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  float a = h21(i), b = h21(i+vec2(1,0)), c = h21(i+vec2(0,1)), d = h21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y) * 2. - 1.;
}
// normalised to roughly -1..1; low gain keeps the first octave dominant, which
// is what keeps the ribbons big and smooth instead of turbulent
float fbm(vec2 p, float g){
  float s = 0., a = 1., n = 0.;
  for(int i=0;i<4;i++){ s += a*vn(p); n += a; p = p*2.03 + 11.7; a *= g; }
  return s / n;
}
float fbm(vec2 p){ return fbm(p, 0.5); }

/* p is in button-height units, +y down, origin at the pill centre.

   The bands in the reference are a *family of parallel curves*: one swooping
   valley repeated up the button, dense where the light is pinched and pulled
   wide open where it is not.  So the field is built that way explicitly —

       V = (y - valley(x)) * density(x)

   — rather than hoping 2-D noise happens to produce it.  Level sets of V are
   all vertical translates of the same valley curve, which is what makes the
   ribbons laminar and near-parallel; a density that varies along x is what makes
   them crowd into razor fringes at one end and open into a broad wash at the
   other.  A soft plateau over V then paints them, sampled once per
   wavelength at slightly offset heights, so every edge opens into a prism of
   width dispersion / |grad V|.                                             */

// smooth 1-D wiggle that drifts slowly with time
float wig(float x, float t, float seed){
  return vn(vec2(x,          t*0.150 + seed)) * 0.60
       + vn(vec2(x*2.07 + 4., t*0.105 + seed)) * 0.27
       + vn(vec2(x*4.30 - 7., t*0.080 + seed)) * 0.13;
}

float valleyAt(vec2 p, float t){ return wig(p.x*uP[0], t, 0.0) * uP[1]; }
float densAt  (vec2 p, float t){ return uP[2] * exp(uP[3] * wig(p.x*uP[4] + 9.0, t, 2.7)); }

float surface(vec2 p, float t){
  float V = (p.y - valleyAt(p,t)) * densAt(p,t);
  V += uP[5] * fbm(p*vec2(0.8, 1.7)*uP[6] + vec2(t*0.05, -t*0.03), uP[17]);
  return V - uP[7];
}
// One plateau per unit of V — so the density is literally bands per button height.
// A plateau rather than a step is what puts warm on the low edge and cool on
// the high edge of every ribbon.
float tone(float v){
  float u = fract(v);
  float e = uP[9], W = uP[10] * 0.5;
  return smoothstep(0.5-W-e, 0.5-W, u) * (1. - smoothstep(0.5+W, 0.5+W+e, u));
}
vec3 spec(float t){ return clamp(vec3(1.5) - abs(4.*t - vec3(3.,2.,1.)), 0., 1.); }

void main(){
  vec2  d  = gl_FragCoord.xy - uC;
  float sd = sdPill(d, uHalf, uHalf.y);
  float pill = 1. - smoothstep(-1., 1., sd);
  float S = uHalf.y * 2.;                 // button height, device px
  float t = uT;

  // rgb is premultiplied by the mask and alpha carries it, so the blur that
  // follows can normalise and keep a clean edge instead of a dark vignette
  if(uHover <= 0.0015 || pill <= 0.0015){ o = vec4(0., 0., 0., pill); return; }

  vec2  p = vec2(d.x, -d.y) / S;          // gl_FragCoord is y-up
  vec2  q = p + pointerWarp(p);           // the cursor drags the sheet

  // self-refraction: bend the lookup along the field's own slope, which piles
  // iso-lines up into folds instead of leaving them evenly spaced
  float h0 = surface(q, t);
  vec2  gp = vec2(dFdx(h0), -dFdy(h0)) * S;          // grad in p-units
  float V  = surface(q - gp * uP[8] / max(uP[2], .001), t);

  // gradient-aligned filaments: fast variation across the iso-lines, slow
  // along them, so the fine detail reads as drawn-out fibres of light
  vec2  gd = normalize(gp + vec2(1e-5));
  V += uP[13] * fbm(vec2(dot(q,gd)*uP[14], dot(q, vec2(-gd.y,gd.x))*uP[14]*0.04) + vec2(0., t*0.06));

  // press ripple: displacing the field rather than adding light means the
  // bands themselves bow outwards as the ring passes, which is what sells it
  // as a disturbance *in* the metal instead of a decal over it
  float rip  = ripple(p, t);
  float well = pointerW(p);
  V += rip * uRipK.w;

  // Real dispersion is not linear in wavelength — the blue end bends far more
  // than the red (Cauchy).  Skewing the sample offsets the same way is what
  // gives the reference its broad cool wash against a tight warm edge.
  const int N = 21;
  float mid = 1. - pow(0.5, uP[12]);
  vec3 col = vec3(0.), wsum = vec3(0.);
  for(int i=0;i<N;i++){
    float k = float(i)/float(N-1);
    vec3  w = spec(k);
    col  += w * tone(V + ((1. - pow(1. - k, uP[12])) - mid) * uP[11]);
    wsum += w;
  }
  col /= wsum;
  col = pow(col, vec3(uP[15]));

  // light envelope — the ribbons only exist where the sheet is lit, and the
  // dark upper region is bounded by the same valley curve the bands follow
  float lit = smoothstep(uP[18], uP[19], q.y - valleyAt(q, t));
  lit *= mix(1., lit, 0.55);                     // deepen the unlit crescent
  col *= uP[16] * lit;

  // the crest runs hotter, and carries a little light of its own so it stays
  // legible through the softening blur and across the unlit part of the pill
  col = col * (1. + rip * 1.15 + well * 0.60);

  o = vec4(col * pill * uHover, pill);
}`,Le=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uTex, uTex2;
uniform vec2 uDstTexel;   // 1 / destination size  (maps dest fragCoord -> uv)
uniform vec2 uSrcTexel;   // 1 / source size       (tap spacing)
uniform float uAdd;       // 1 to include uTex2
void main(){
  vec2 uv = gl_FragCoord.xy * uDstTexel;
  // Taps sit a quarter of a *destination* texel out, so for a 2x reduction
  // they land exactly on the four source texel centres.  Spacing them by a
  // whole source texel instead — as this did originally — skips every other
  // pixel, and any fine detail in the field folds down into low-frequency
  // moiré that no amount of subsequent blurring can remove.
  vec2 e = uDstTexel * 0.25;
  vec4 s = texture(uTex, uv + vec2(-e.x,-e.y)) + texture(uTex, uv + vec2( e.x,-e.y))
         + texture(uTex, uv + vec2(-e.x, e.y)) + texture(uTex, uv + vec2( e.x, e.y));
  s *= 0.25;
  if(uAdd > 0.5){
    vec4 r = texture(uTex2, uv + vec2(-e.x,-e.y)) + texture(uTex2, uv + vec2( e.x,-e.y))
           + texture(uTex2, uv + vec2(-e.x, e.y)) + texture(uTex2, uv + vec2( e.x, e.y));
    s.rgb += r.rgb * 0.25;
  }
  o = s;
}`,Ie=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uTex; uniform vec2 uTexel; uniform vec2 uDir; uniform float uR;
void main(){
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 st = uTexel * uDir * uR;
  vec4 s = texture(uTex, uv) * 0.1964;
  s += (texture(uTex, uv + st*1.4118) + texture(uTex, uv - st*1.4118)) * 0.2969;
  s += (texture(uTex, uv + st*3.2941) + texture(uTex, uv - st*3.2941)) * 0.0944;
  s += (texture(uTex, uv + st*5.1765) + texture(uTex, uv - st*5.1765)) * 0.0104;
  o = s;
}`,Xe=ce+`
uniform sampler2D uSoft, uRim, uGlow;
uniform vec2  uRes;
uniform float uGlowGain, uGlowIn, uOccl, uDim, uPunch;

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 glow = texture(uGlow, uv).rgb;

  vec2  d    = gl_FragCoord.xy - uC;
  float sd   = sdPill(d, uHalf, uHalf.y);
  float pill = 1. - smoothstep(-1., 1., sd);

  // normalised blur: dividing by the blurred coverage keeps the softened metal
  // full strength right up to the edge instead of fading into the mask
  vec4 m = texture(uSoft, uv);

  // Scrim, applied *after* the blur: knock the metal back through the middle
  // where the label sits, leaving the top and bottom at full brightness.  Doing
  // this before the blur would smear the protection away at high blur values.
  float veil = 1. - smoothstep(0.46, 0.88, abs(d.y) / uHalf.y);

  // Blurring flattens the tonal range into a wash; putting the contrast back
  // with a power curve — after the blur, so it costs no smoothness — is what
  // makes it read as poured metal rather than a soft glow.  Highlights keep
  // their level while the mid-tones drop away.
  vec3 metal = pow(max(m.rgb / max(m.a, 1e-3), 0.), vec3(uPunch));

  vec3 core = metal * pill * mix(1., uDim, veil) + texture(uRim, uv).rgb;

  // The ripple's own light is added here, after the blur, so the crease stays
  // a hard line.  Its displacement of the field still rides inside the
  // softened metal — the sheet bows, and the crest glints along the fold.
  float rip = ripple(vec2(d.x, -d.y) / (uHalf.y * 2.), uT);
  core += vec3(rip * rip) * uRipK2.w * pill * mix(1., 0.42, veil);

  // The button occludes its own bloom over the patch where its shadow falls,
  // so the drop shadow keeps its contrast even when the face is blown out.
  float sdSh = sdPill(d + vec2(0., uHalf.y * 0.62), uHalf * 0.94, uHalf.y * 0.94);
  float occl = uOccl * exp(-max(sdSh, 0.) / (uHalf.y * 0.75));

  // Bloom spills mostly outward; a little of it is allowed back inside so the
  // hot rim bleeds onto the face, as it does on the reference component.
  vec3 rgb = core + glow * uGlowGain * mix(1., uGlowIn, pill) * (1. - occl * (1. - pill));

  // premultiplied — the page's ambient pool and the button's drop shadow are
  // CSS underneath, and this layer adds light on top of them
  float a = clamp(max(rgb.r, max(rgb.g, rgb.b)), 0., 1.);
  o = vec4(min(rgb, vec3(1.)), a);
}`;function Ce(e,he,u,C,v){const le=e.canvas;let O=0,de=!1;const j={valFreq:.5,valAmp:.55,dens:2.4,densVar:2.2,densFreq:.32,wobAmp:.12,wobFreq:1.6,lift:.05,refract:.18,edge:.04,width:.46,disp:.3,skew:1.5,fineAmp:0,fineFreq:9,gamma:1,gain:1.9,octGain:.32,litLo:-.26,litHi:.1,dim:.44},pe=Object.keys(j),me={base:.2,hot:.82,chromA:.42,chromS:.03,speed:.07,top:.35,press:.85,ripple:1.6},ve=Object.keys(me),k={glow:1.95,glowR:1.3,glowIn:.3,occl:.62,soften:.24,punch:1.5},o={speed:1.85,width:.2,decay:1.35,amp:1.35,facet:.18,lobes:6,sharp:1.15,emit:.45,ptrRad:.55,ptrAmp:.32,ptrFast:.4,ptrRim:.8,ptrLag:.0016,ptrVref:4.5};function xe(t,r){const a=e.createShader(t);if(e.shaderSource(a,r),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(a)+`
`+r);return a}function B(t){const r=e.createProgram();if(e.attachShader(r,xe(e.VERTEX_SHADER,Se)),e.attachShader(r,xe(e.FRAGMENT_SHADER,t)),e.bindAttribLocation(r,0,"position"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r));const a={},X=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let A=0;A<X;A++){const M=e.getActiveUniform(r,A);a[M.name.replace("[0]","")]=e.getUniformLocation(r,M.name)}return{p:r,u:a}}const f=B(He),c=B(Ue),x=B(Le),h=B(Ie),s=B(Xe),_e=e.createVertexArray();e.bindVertexArray(_e);const ge=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,ge),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const De=!!e.getExtension("EXT_color_buffer_half_float");function S(){const t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),{tex:t,fbo:r,w:0,h:0}}function U(t,r,a){t.w===r&&t.h===a||(t.w=r,t.h=a,e.bindTexture(e.TEXTURE_2D,t.tex),De?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,r,a,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,r,a,0,e.RGBA,e.UNSIGNED_BYTE,null))}const J=S(),W=S(),l=S(),Q=S(),y=S(),Z=S();let w=0,d=0,_=1,G=0,E=0,N=0,Y=0,$=4;const we=129;let ee=!0;function Fe(){const t=he.getBoundingClientRect(),r=u.getBoundingClientRect();_=Math.min(window.devicePixelRatio||1,2);const a=Math.max(2,Math.round(t.width*_)),X=Math.max(2,Math.round(t.height*_));(a!==w||X!==d)&&(w=a,d=X,le.width=w,le.height=d),G=r.width*_,E=r.height*_,N=(r.left-t.left)*_+G/2,Y=d-((r.top-t.top)*_+E/2),U(J,w,d),U(W,w,d);const A=Math.max(2,Math.ceil(w/2)),M=Math.max(2,Math.ceil(d/2));U(l,A,M),U(Q,A,M),$=Math.max(1,Math.min(4,Math.round(E/we)));const V=Math.max(2,Math.ceil(w/$)),z=Math.max(2,Math.ceil(d/$));U(y,V,z),U(Z,V,z),ee=!1}const Te=new ResizeObserver(()=>{ee=!0});Te.observe(he);function R(t){e.bindFramebuffer(e.FRAMEBUFFER,t?t.fbo:null),e.viewport(0,0,t?t.w:w,t?t.h:d),e.drawArrays(e.TRIANGLES,0,3)}const te=new Float32Array(pe.length),re=new Float32Array(ve.length);let g=0,H=0,L=0,oe=performance.now();const K=[0,1,2].map(()=>({x:0,y:0,t:-99,on:0})),D=new Float32Array(12);let ae=0,P=0,q=0;const p={x:0,y:0},T={x:0,y:0};let F=0,I=0;function be(t,r){const a=K[ae];ae=(ae+1)%K.length,a.x=t,a.y=r,a.t=L,a.on=1}function ie(t){const r=u.getBoundingClientRect(),a=r.height;return[(t.clientX-(r.left+r.width/2))/a,(t.clientY-(r.top+r.height/2))/a]}const ye=matchMedia("(prefers-reduced-motion: reduce)");let Ee=null;function ne(t){const r=(t-oe)/1e3;oe=t;const a=Math.min(r,1/20);ye.matches||(L+=a);const X=H>g?1-Math.pow(.0012,a):1-Math.pow(12e-5,a);g+=(H-g)*X,Math.abs(H-g)<8e-4&&(g=H);const A=q>P?1-Math.pow(1e-9,a):1-Math.pow(.004,a);P+=(q-P)*A,Math.abs(q-P)<.002&&(P=q);for(let i=0;i<K.length;i++){const m=K[i];m.on&&L-m.t>4&&(m.on=0),D[i*4]=m.x,D[i*4+1]=m.y,D[i*4+2]=m.t,D[i*4+3]=m.on}const M=K.some(i=>i.on),V=1-Math.pow(o.ptrLag,a),z=(p.x-T.x)*V,Pe=(p.y-T.y)*V;T.x+=z,T.y+=Pe;const Ae=Math.min(Math.hypot(z,Pe)/Math.max(a,.001)/o.ptrVref,1);I+=(Ae-I)*(1-Math.pow(Ae>I?.001:.02,a));const se=n.over||n.press?1:0;F+=(se-F)*(1-Math.pow(.004,a)),Math.abs(se-F)<.002&&(F=se),ee&&Fe();const ue=ye.matches&&!M&&F<.002?`${g}|${P}|${w}|${d}`:null;if(ue!==null&&ue===Ee){O=requestAnimationFrame(ne);return}Ee=ue;for(let i=0;i<te.length;i++)te[i]=j[pe[i]];for(let i=0;i<re.length;i++)re[i]=me[ve[i]];const Me=Math.max(1.5,3.2*(E/516));e.useProgram(f.p),e.uniform2f(f.u.uC,N,Y),e.uniform2f(f.u.uHalf,G/2,E/2),e.uniform1f(f.u.uT,L),e.uniform1f(f.u.uHover,g),e.uniform1f(f.u.uPress,P),e.uniform4fv(f.u.uRip,D),e.uniform4f(f.u.uRipK,o.speed,o.width,o.decay,o.amp),e.uniform4f(f.u.uRipK2,o.facet,o.lobes,o.sharp,o.emit),e.uniform4f(f.u.uPtr,T.x,T.y,F,I),e.uniform4f(f.u.uPtrK,o.ptrRad,o.ptrAmp,o.ptrFast,o.ptrRim),e.uniform1fv(f.u.uP,te),R(J),e.useProgram(c.p),e.uniform2f(c.u.uC,N,Y),e.uniform2f(c.u.uHalf,G/2,E/2),e.uniform1f(c.u.uT,L),e.uniform1f(c.u.uBw,Me),e.uniform1f(c.u.uPress,P),e.uniform4fv(c.u.uRip,D),e.uniform4f(c.u.uRipK,o.speed,o.width,o.decay,o.amp),e.uniform4f(c.u.uRipK2,o.facet,o.lobes,o.sharp,o.emit),e.uniform4f(c.u.uPtr,T.x,T.y,F,I),e.uniform4f(c.u.uPtrK,o.ptrRad,o.ptrAmp,o.ptrFast,o.ptrRim),e.uniform1fv(c.u.uE,re),R(W),e.useProgram(x.p),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,J.tex),e.uniform1i(x.u.uTex,0),e.uniform1f(x.u.uAdd,0),e.uniform2f(x.u.uDstTexel,1/l.w,1/l.h),e.uniform2f(x.u.uSrcTexel,1/w,1/d),R(l),e.useProgram(h.p),e.uniform1i(h.u.uTex,0),e.uniform2f(h.u.uTexel,1/l.w,1/l.h);const fe=k.soften*(E*.5)*.95;if(fe>.1){const i=Math.min(4,Math.max(1,Math.ceil(fe/3)));e.uniform1f(h.u.uR,fe/Math.sqrt(i)/1.95);for(let m=0;m<i;m++)e.bindTexture(e.TEXTURE_2D,l.tex),e.uniform2f(h.u.uDir,1,0),R(Q),e.bindTexture(e.TEXTURE_2D,Q.tex),e.uniform2f(h.u.uDir,0,1),R(l)}e.useProgram(x.p),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l.tex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,W.tex),e.uniform1i(x.u.uTex,0),e.uniform1i(x.u.uTex2,1),e.uniform1f(x.u.uAdd,1),e.uniform2f(x.u.uDstTexel,1/y.w,1/y.h),e.uniform2f(x.u.uSrcTexel,1/l.w,1/l.h),R(y),e.useProgram(h.p),e.activeTexture(e.TEXTURE0),e.uniform1i(h.u.uTex,0),e.uniform2f(h.u.uTexel,1/y.w,1/y.h);const ke=k.glowR*(E/$)/we;for(const i of[1,2.3,5.2,9].map(m=>m*ke))e.uniform1f(h.u.uR,i),e.bindTexture(e.TEXTURE_2D,y.tex),e.uniform2f(h.u.uDir,1,0),R(Z),e.bindTexture(e.TEXTURE_2D,Z.tex),e.uniform2f(h.u.uDir,0,1),R(y);e.useProgram(s.p),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l.tex),e.uniform1i(s.u.uSoft,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,W.tex),e.uniform1i(s.u.uRim,1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,y.tex),e.uniform1i(s.u.uGlow,2),e.uniform2f(s.u.uRes,w,d),e.uniform2f(s.u.uC,N,Y),e.uniform2f(s.u.uHalf,G/2,E/2),e.uniform1f(s.u.uT,L),e.uniform4fv(s.u.uRip,D),e.uniform4f(s.u.uRipK,o.speed,o.width,o.decay,o.amp),e.uniform4f(s.u.uRipK2,o.facet,o.lobes,o.sharp,o.emit),e.uniform1f(s.u.uGlowGain,k.glow),e.uniform1f(s.u.uGlowIn,k.glowIn),e.uniform1f(s.u.uOccl,k.occl),e.uniform1f(s.u.uDim,j.dim),e.uniform1f(s.u.uPunch,k.punch),R(null),!e.isContextLost()&&C.dataset.ready!=="true"&&(C.dataset.ready="true"),O=requestAnimationFrame(ne)}const n={over:u.matches(":hover"),press:!1,focus:u.matches(":focus-visible")},b=()=>{H=n.over||n.press||n.focus?1:0,q=n.press?1:0,C.classList.toggle("hot",H>.5),C.classList.toggle("press",n.press)};b(),u.addEventListener("pointerenter",t=>{t.pointerType==="mouse"&&([p.x,p.y]=ie(t),T.x=p.x,T.y=p.y,I=0,n.over=!0,b())},{signal:v}),u.addEventListener("pointerleave",t=>{t.pointerType==="mouse"&&(n.over=!1,b())},{signal:v}),window.addEventListener("pointermove",t=>{!n.over&&!n.press||([p.x,p.y]=ie(t))},{passive:!0,signal:v}),u.addEventListener("pointerdown",t=>{[p.x,p.y]=ie(t),n.press=!0,b(),be(p.x,p.y)},{signal:v}),window.addEventListener("pointerup",()=>{n.press=!1,b()},{signal:v}),window.addEventListener("pointercancel",()=>{n.press=!1,b()},{signal:v}),u.addEventListener("focus",()=>{n.focus=u.matches(":focus-visible"),b()},{signal:v}),u.addEventListener("blur",()=>{n.focus=!1,b()},{signal:v}),u.addEventListener("keydown",t=>{t.key!=="Enter"&&t.key!==" "||t.repeat||(n.press=!0,b(),be(0,0))},{signal:v}),u.addEventListener("keyup",t=>{t.key!=="Enter"&&t.key!==" "||(n.press=!1,b())},{signal:v});function Re(t){t!==de&&(de=t,cancelAnimationFrame(O),t&&(oe=performance.now(),O=requestAnimationFrame(ne)))}return v.addEventListener("abort",()=>{Re(!1),Te.disconnect(),C.classList.remove("hot","press")},{once:!0}),Re}export{Ce as mountMetal};

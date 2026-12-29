import{e as D,V as g,a0 as L,u as T,a4 as V,a5 as X,r as Y,q as j,j as A,h as B,O as Z,a3 as _,c as q,a6 as F,Y as H,X as O,M as R}from"./three.module-Dxa7TmHZ.js";function J(){const t=new D({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 viewNormal;
      void main() {
        viewNormal = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec3 viewNormal;
      void main() {
        vec3 n = normalize(viewNormal);
        float rim = pow(1. - abs(n.z), 1.6);
        float glint = pow(max(dot(n, normalize(vec3(-.48,.6,.7))),0.),14.);
        glint += pow(max(dot(n, normalize(vec3(.25,-.86,.42))),0.),6.)*.68;
        gl_FragColor = vec4(vec3(.16,.31,.85) + glint*1.6 + rim*.62, .26 + glint + rim*.6);
      }`}),o=new L(new T(1,12,10),t,92),i=new V;for(let a=0;a<o.count;a++){const m=.004+.023*Math.pow(Math.sin(a*71),6),x=a%2?1:-1;i.makeScale(m,m*1.1,m),i.setPosition(x*(1.025+.35*Math.pow(Math.cos(a*41),4)),2.44*Math.sin(a*2.4),.52*Math.cos(a*29)),o.setMatrixAt(a,i)}return o}function W(t,o,i){return new D({uniforms:{label:{value:t},beads:{value:o},offset:{value:i?.34:0},baseInk:{value:i?new g(1,.893,.054):new g(.97,.138,.039)},typeInk:{value:i?new g(.012,.084,.71):new g(1,.938,.82)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 n;
      varying vec3 tangent;
      void main() {
        n = normalMatrix * normal;
        tangent = normalMatrix * normalize(vec3(position.z, 0., -position.x));
        vUv = vec2((uv.x - .5)*6.283185, position.y);
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vUv;
      varying vec3 n;
      varying vec3 tangent;
      uniform sampler2D label, beads;
      uniform vec3 baseInk, typeInk;
      uniform float offset;
      float stripe(float x, float center, float width) {
        float d = (x-center)/width;
        return exp(-d*d);
      }
      float random(vec2 uv) {
        vec3 p = fract(uv.xyx * vec3(.1031,.1030,.0973));
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y)*p.z);
      }
      void main() {
        vec3 N = normalize(n);
        vec3 T = normalize(tangent);
        vec3 B = cross(N,T);
        vec2 uv = vUv*.198 + .5 + offset;
        vec2 px = vec2(.00068,0.);
        float h = texture2D(beads,uv).r;
        vec2 slope = vec2(texture2D(beads,uv-px).r-texture2D(beads,uv+px).r,
                          texture2D(beads,uv-px.yx).r-texture2D(beads,uv+px.yx).r);
        float wet = smoothstep(.001,.047,h);
        vec2 shift = slope * 6.8;
        vec3 normalWet = normalize(N + (T*shift.x+B*shift.y)*wet);
        float grain=random(floor(vUv*650.))-.5;
        float metal=smoothstep(2.56,2.565,abs(vUv.y));
        vec2 inkUv=(vUv-shift*h*.055)/vec2(1.94,5.13)+.5;
        float printed=texture2D(label,inkUv).r;
        vec3 ink=mix(baseInk,typeInk,printed);
        float facing=clamp(N.z,0.,1.);
        float x=N.x-.16*N.y;
        float light=.66+.34*pow(facing,.55)+.1*x+.052*vUv.y;
        light+=.25*stripe(x,-.78,.16)+.20*stripe(x,.87,.09)-.13*stripe(x,-.55,.15);
        vec3 paint=ink*light;
        paint+=vec3(.96,.99,1.)*(.23*stripe(x,-.77,.12)+.17*stripe(x,.89,.046)+.06*stripe(x,.46,.22)+.22*pow(1.-facing,5.));
        paint+=grain*(.055+.066*abs(x));
        vec3 foil=vec3(.93,.95,1.)*(.54+.28*sin(13.*N.x+N.y)+.13*cos(25.*N.x)+.24*N.y+.26*grain);
        foil+=.51*stripe(N.y,.43,.22)+.22*stripe(x,-.7,.13);
        vec3 col=mix(paint,foil,metal);
        // Curved meniscus, transmitted caustic and two studio softboxes.
        vec3 R=reflect(vec3(0.,0.,-1.),normalWet);
        float spec=pow(max(0.,dot(R,normalize(vec3(-.8,.9,.36)))),26.)
                  +.85*pow(max(0.,dot(R,normalize(vec3(.87,.58,.02)))),38.);
        float edge=pow(1.-clamp(dot(N,normalWet),0.,1.),.66);
        vec3 water=col*(.98-.63*edge+.43*clamp(-shift.y,-.6,1.));
        water+=vec3(.94,.98,1.)*(spec*1.7+.38*pow(max(0.,-R.y),9.)+.23*edge);
        gl_FragColor=vec4(mix(col,water,wet),1.);
      }`})}const K=[[.81,-2.66],[.83,-2.67],[.86,-2.66],[.88,-2.61],[.94,-2.57],[.96,-2.55],[.992,-2.49],[1,-2.44],[1,2.35],[.996,2.39],[.975,2.435],[.935,2.48],[.898,2.535],[.89,2.58],[.9,2.59],[.921,2.6],[.93,2.616],[.93,2.648],[.92,2.665],[.905,2.67],[.883,2.665],[.874,2.655],[.872,2.61],[.858,2.6],[.858,2.59]];async function $(t,o){const i=document.createElement("canvas"),a=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!a)return;const m=new X,x=await Promise.all(["etiqueta","rocio","tapa"].map(e=>m.loadAsync("./media/severa/"+e+".webp"))),[S,w,f]=x;if(w.wrapS=w.wrapT=Y,f.colorSpace=j,o.aborted){x.forEach(e=>e.dispose());return}const s=new A({canvas:i,context:a,alpha:!0,antialias:!0});s.setClearColor(0,0),f.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),8);const N=new B,v=new Z(-.5,.5,.5,-.5,.1,12);v.position.z=5;const k=new _(K.map(([e,n])=>new q(e,n)),192,-Math.PI),I=new F(.872,160);f.repeat.set(.932,.932),f.offset.set(.034,.034);const P=new H({map:f}),M=[W(S,w,!1),W(S,w,!0)],b=J(),U=M.map(e=>{const n=new O,r=new R(I,P),c=b.clone();return e===M[1]&&(c.rotation.y=Math.PI),r.rotation.set(-Math.PI/2,0,.58),r.position.y=2.606,n.add(new R(k,e),r,c),N.add(n),n}),{domElement:h}=s;let u=0,y=0;function E(){u===t.clientWidth&&y===t.clientHeight||(u=t.clientWidth,y=t.clientHeight,s.setPixelRatio(Math.min(devicePixelRatio,2,2600/u)),s.setSize(u,y,!1))}function C({progress:e,left:n,right:r,lift:c,framing:G=1}){E();const l=.625+(y/u-.625)*G,z=Math.min(.19,Math.max(.155,l*.295));v.top=l/2,v.bottom=-v.top,v.updateProjectionMatrix();const[p,d]=U;p.scale.setScalar(z),d.scale.setScalar(z),p.rotation.set(.15+c*n*.1,.23+n*.38-e*.85,-.25-n*.065-e*.4,"ZXY"),d.rotation.set(.39+c*r*.145,-.21-r*.4+e,.42-r*.065+e*.44,"ZXY"),p.position.set(-.44+n*.022-e*.33,l*.085+e*.12+c*n*.032,0),d.position.set(.515-r*.02+e*.37,l*.395-z*2.23+c*r*.034-e*.045,0),l>1.55&&(p.scale.setScalar(.267),d.scale.setScalar(.245),p.rotation.set(-.2,.2,-.84,"ZXY"),d.rotation.set(.44,-.15,-.85,"ZXY"),p.position.set(-.14,-l*.474,0),d.position.set(.24,l*.451,0)),s.render(N,v),t.hasAttribute("data-active")||(t.dataset.active="")}return t.append(h),h.addEventListener("webglcontextlost",()=>{delete t.dataset.active},{signal:o}),h.addEventListener("webglcontextrestored",()=>C({progress:0,left:0,right:0,lift:0}),{signal:o}),o.addEventListener("abort",()=>{delete t.dataset.active,h.remove();for(const e of U)e.children[2].dispose();for(const e of[k,I,P,b.geometry,b.material,...M,...x])e.dispose();s.dispose()},{once:!0}),C}export{$ as buildStudio};

import{B as ut,a as et,M as W,O as le,F as yt,C as be,V as v,b as tt,T as J,Q as wt,S as Kt,c as b,R as Te,P as Se,d as Lt,e as B,U as Me,W as Tt,H as ct,N as he,f as Re,g as U,h as Gt,i as Ae,j as Ee,k as Pe,l as Ce,m as De,D as Mt,n as ue,o as Ut,p as ke,q as Fe,r as Oe,s as Ie,L as lt,t as ze,u as Bt,v as Le,w as Ue,x as Be,y as Ne,z as Zt,A as pt,E as ce,I as Ge,G as q,J as fe,K as pe,X as rt,Y as Rt,Z as At,_ as je,$ as qt,a0 as mt,a1 as He,a2 as Xe,a3 as We,a4 as me}from"./three.module-Dxa7TmHZ.js";function Ve(o,t=!1){const e=o[0].index!==null,s=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),a={},r={},n=o[0].morphTargetsRelative,h=new ut;h.morphTargetsRelative=n;let u=0;for(let l=0;l<o.length;++l){const f=o[l];let c=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.attributes[p]),c++}if(c!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(n!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==o[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(u,p,l),u+=p}}if(e){let l=0;const f=[];for(let c=0;c<o.length;++c){const m=o[c].index;for(let p=0;p<m.count;++p)f.push(m.getX(p)+l);l+=o[c].attributes.position.count}h.setIndex(f)}for(const l in a){const f=Yt(a[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,f)}for(const l in r){const f=r[l][0].length;if(f!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let c=0;c<f;++c){const m=[];for(let y=0;y<r[l].length;++y)m.push(r[l][y][c]);const p=Yt(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(p)}}}return h}function Yt(o){let t,e,s,i=-1,a=0;for(let u=0;u<o.length;++u){const l=o[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=l.normalized),s!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=l.count*e}const r=new t(a),n=new et(r,e,s);let h=0;for(let u=0;u<o.length;++u){const l=o[u];if(l.isInterleavedBufferAttribute){const f=h/e;for(let c=0,m=l.count;c<m;c++)for(let p=0;p<e;p++){const y=l.getComponent(c,p);n.setComponent(c+f,p,y)}}else r.set(l.array,h);h+=l.count*e}return i!==void 0&&(n.gpuType=i),n}class ft{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ke=new le(-1,1,1,-1,0,1);class Ze extends ut{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}}const qe=new Ze;class de{constructor(t){this._mesh=new W(qe,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ke)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const $t={type:"change"},jt={type:"start"},ve={type:"end"},dt=new Te,Qt=new Se,Ye=Math.cos(70*Lt.DEG2RAD),E=new v,I=2*Math.PI,g={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Et=1e-6;class $e extends be{constructor(t,e=null){super(t,e),this.state=g.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tt.ROTATE,MIDDLE:tt.DOLLY,RIGHT:tt.PAN},this.touches={ONE:J.ROTATE,TWO:J.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new wt,this._lastTargetPosition=new v,this._quat=new wt().setFromUnitVectors(t.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kt,this._sphericalDelta=new Kt,this._scale=1,this._panOffset=new v,this._rotateStart=new b,this._rotateEnd=new b,this._rotateDelta=new b,this._panStart=new b,this._panEnd=new b,this._panDelta=new b,this._dollyStart=new b,this._dollyEnd=new b,this._dollyDelta=new b,this._dollyDirection=new v,this._mouse=new b,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Je.bind(this),this._onPointerDown=Qe.bind(this),this._onPointerUp=ts.bind(this),this._onContextMenu=ns.bind(this),this._onMouseWheel=is.bind(this),this._onKeyDown=os.bind(this),this._onTouchStart=as.bind(this),this._onTouchMove=rs.bind(this),this._onMouseDown=es.bind(this),this._onMouseMove=ss.bind(this),this._interceptControlDown=ls.bind(this),this._interceptControlUp=hs.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=g.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($t),this.update(),this.state=g.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;E.copy(e).sub(this.target),E.applyQuaternion(this._quat),this._spherical.setFromVector3(E),this.autoRotate&&this.state===g.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(s)&&isFinite(i)&&(s<-Math.PI?s+=I:s>Math.PI&&(s-=I),i<-Math.PI?i+=I:i>Math.PI&&(i-=I),s<=i?this._spherical.theta=Math.max(s,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+i)/2?Math.max(s,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(E.setFromSpherical(this._spherical),E.applyQuaternion(this._quatInverse),e.copy(this.target).add(E),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const n=E.length();r=this._clampDistance(n*this._scale);const h=n-r;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){const n=new v(this._mouse.x,this._mouse.y,0);n.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;const u=new v(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(n),this.object.updateMatrixWorld(),r=E.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(dt.origin.copy(this.object.position),dt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dt.direction))<Ye?this.object.lookAt(this.target):(Qt.setFromNormalAndCoplanarPoint(this.object.up,this.target),dt.intersectPlane(Qt,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Et||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Et||this._lastTargetPosition.distanceToSquared(this.target)>Et?(this.dispatchEvent($t),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?I/60*this.autoRotateSpeed*t:I/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){E.setFromMatrixColumn(e,0),E.multiplyScalar(-t),this._panOffset.add(E)}_panUp(t,e){this.screenSpacePanning===!0?E.setFromMatrixColumn(e,1):(E.setFromMatrixColumn(e,0),E.crossVectors(this.object.up,E)),E.multiplyScalar(t),this._panOffset.add(E)}_pan(t,e){const s=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;E.copy(i).sub(this.target);let a=E.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/s.clientHeight,this.object.matrix),this._panUp(2*e*a/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),i=t-s.left,a=e-s.top,r=s.width,n=s.height;this._mouse.x=i/r*2-1,this._mouse.y=-(a/n)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(I*this._rotateDelta.x/e.clientHeight),this._rotateUp(I*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(s,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(s,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(s*s+i*i);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),i=.5*(t.pageX+s.x),a=.5*(t.pageY+s.y);this._rotateEnd.set(i,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(I*this._rotateDelta.x/e.clientHeight),this._rotateUp(I*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(s,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(s*s+i*i);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,n=(t.pageY+e.y)*.5;this._updateZoomParameters(r,n)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new b,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Qe(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Je(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function ts(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ve),this.state=g.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function es(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=g.DOLLY;break;case tt.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=g.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=g.ROTATE}break;case tt.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=g.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=g.PAN}break;default:this.state=g.NONE}this.state!==g.NONE&&this.dispatchEvent(jt)}function ss(o){switch(this.state){case g.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case g.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case g.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function is(o){this.enabled===!1||this.enableZoom===!1||this.state!==g.NONE||(o.preventDefault(),this.dispatchEvent(jt),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(ve))}function os(o){this.enabled!==!1&&this._handleKeyDown(o)}function as(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case J.ROTATE:if(this.enableRotate===!1){this.state=g.NONE;break}this._handleTouchStartRotate(o),this.state=g.TOUCH_ROTATE;break;case J.PAN:if(this.enablePan===!1){this.state=g.NONE;break}this._handleTouchStartPan(o),this.state=g.TOUCH_PAN;break;default:this.state=g.NONE}break;case 2:switch(this.touches.TWO){case J.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=g.TOUCH_DOLLY_PAN;break;case J.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=g.TOUCH_DOLLY_ROTATE;break;default:this.state=g.NONE}break;default:this.state=g.NONE}this.state!==g.NONE&&this.dispatchEvent(jt)}function rs(o){switch(this._trackPointer(o),this.state){case g.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case g.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case g.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case g.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=g.NONE}}function ns(o){this.enabled!==!1&&o.preventDefault()}function ls(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hs(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const us={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class cs extends ft{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof B?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Me.clone(t.uniforms),this.material=new B({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new de(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jt extends ft{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class fs extends ft{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ps{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const s=t.getSize(new b);this._width=s.width,this._height=s.height,e=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ct}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cs(us),this.copyPass.material.blending=he,this.timer=new Re}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let s=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),r.needsSwap){if(s){const n=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),h.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Jt!==void 0&&(r instanceof Jt?s=!0:r instanceof fs&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new b);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ms extends ft{constructor(t,e,s=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(t,e,s){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const bt=-15.5,T=-2.6,j=-.55,Z=.75,V=2.05,$=3.15,ge=19,ds=.56,vs=.78,F=1.62,z=.66,gs=.1,Nt=1.16,xe=.29,xs=7.6,Ht=j-.3,_s=o=>Math.min(1,Math.max(0,o));function X(o){if(o<=j){const t=_s((o-T)/(j-T));return z+(F-z)*Math.pow(1-t,1.7)}if(o<=V){const[t,e]=o<=Z?[j,Z]:[Z,V],s=(o-t)/(e-t);return z-gs*Math.sin(Math.PI*s)}return z}const Pt={low:{threads:1200,heroes:210,samples:112,sparks:900,dust:1800,embers:380,stars:1200,maxDpr:1.5,msaa:0},medium:{threads:2300,heroes:330,samples:160,sparks:1600,dust:3200,embers:650,stars:1800,maxDpr:1.75,msaa:2},high:{threads:3800,heroes:440,samples:256,sparks:2400,dust:4800,embers:900,stars:2400,maxDpr:2,msaa:4}},k=o=>`(${Number.isInteger(o)?o.toFixed(1):String(o)})`,st=`
#define X_START ${k(bt)}
#define X_MOUTH ${k(T)}
#define X_NECK ${k(j)}
#define X_B1 ${k(Z)}
#define X_B2 ${k(V)}
#define X_FLANGE ${k($)}
#define X_END ${k(ge)}
#define S_MOUTH ${k(ds)}
#define S_FLANGE ${k(vs)}
#define R_MOUTH ${k(F)}
#define R_NECK ${k(z)}
#define T_R_MOUTH ${k(Nt)}
#define T_R_CORE ${k(xe)}
#define T_R_SPREAD ${k(xs)}
#define CORE_X ${k(Ht)}
#ifndef PI
#define PI 3.141592653589793
#endif
#ifndef TAU
#define TAU 6.283185307179586
#endif
#ifndef sq
#define sq(x) ((x) * (x))
#endif
`,M=Math.PI*2;function it(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vt(o){let t=0;for(;t===0;)t=o();const e=o();return Math.sqrt(-2*Math.log(t))*Math.cos(M*e)}const ht=(o,t,e)=>Math.min(e,Math.max(t,o)),_t=(o,t,e)=>o+(t-o)*e;function Y(o,t,e){const s=ht((e-o)/(t-o),0,1);return s*s*(3-2*s)}const te=o=>{const t=ht(o,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},ee=o=>-(Math.cos(Math.PI*ht(o,0,1))-1)/2,Ct=(o,t)=>1-Math.exp(-o*t);function ys(){return{uTime:{value:0},uFlow:{value:1},uPixelRatio:{value:1},uResolution:{value:new b(1,1)},uFocus:{value:16},uAperture:{value:.0035},uReveal:{value:100},uSurge:{value:100},uIgnite:{value:1},uHueShift:{value:0}}}const ws=[[0,"#4b2bff"],[.08,"#6f35ff"],[.16,"#a43dff"],[.24,"#e03cff"],[.31,"#ff3fae"],[.38,"#ff3f62"],[.45,"#ff5a2a"],[.52,"#ff8a2c"],[.59,"#ffbe45"],[.65,"#ffe27a"],[.69,"#c9ff6e"],[.75,"#3dffc0"],[.82,"#2fe0ff"],[.89,"#3aa2ff"],[.95,"#4363ff"],[1,"#4b2bff"]];function bs(o){const t=parseInt(o.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function Ts(o=256){const t=new Uint8Array(o*4),e=ws.map(([i,a])=>[i,...bs(a)]);for(let i=0;i<o;i++){const a=(i+.5)/o;let r=0;for(;r<e.length-2&&a>e[r+1][0];)r++;const n=e[r],h=e[r+1],u=(a-n[0])/Math.max(1e-6,h[0]-n[0]),l=u*u*(3-2*u);t[i*4+0]=Math.round(n[1]+(h[1]-n[1])*l),t[i*4+1]=Math.round(n[2]+(h[2]-n[2])*l),t[i*4+2]=Math.round(n[3]+(h[3]-n[3])*l),t[i*4+3]=255}const s=new ue(t,o,1,Ut,ke);return s.colorSpace=Fe,s.wrapS=Oe,s.wrapT=Ie,s.magFilter=lt,s.minFilter=lt,s.generateMipmaps=!1,s.needsUpdate=!0,s}const ot=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 snoise3(vec3 p) {
  return vec3(
    snoise(p),
    snoise(p + vec3(31.416, -47.853, 12.793)),
    snoise(p + vec3(-23.721, 19.137, 61.423))
  );
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
`,St=`
float sToX(float s) {
  if (s < S_MOUTH) return mix(X_START, X_MOUTH, s / S_MOUTH);
  if (s < S_FLANGE) return mix(X_MOUTH, X_FLANGE, (s - S_MOUTH) / (S_FLANGE - S_MOUTH));
  return mix(X_FLANGE, X_END, (s - S_FLANGE) / (1.0 - S_FLANGE));
}

// 0 at the mouth, 1 at the far-left origin of the plume
float intakeU(float x) {
  return clamp((X_MOUTH - x) / (X_MOUTH - X_START), 0.0, 1.0);
}

// radius of the bundle of timelines at x (a trumpet bell, then a tight cable)
float envelope(float x) {
  if (x < X_MOUTH) return mix(T_R_MOUTH, T_R_SPREAD, pow(intakeU(x), 1.35));
  float r = mix(T_R_MOUTH, T_R_CORE, smoothstep(X_MOUTH, X_NECK, x));
  float o = max(x - X_FLANGE, 0.0);
  return r + o * 0.010 + o * o * 0.0009;
}

// how "white-hot" a timeline is at x (peaks inside the loom)
float heatAt(float x) {
  return smoothstep(X_MOUTH - 3.2, X_MOUTH + 0.4, x) * (1.0 - smoothstep(X_FLANGE - 0.4, X_FLANGE + 3.5, x));
}

float latticeR(float x) {
  if (x <= X_NECK) {
    float t = clamp((x - X_MOUTH) / (X_NECK - X_MOUTH), 0.0, 1.0);
    return R_NECK + (R_MOUTH - R_NECK) * pow(1.0 - t, 1.7);
  }
  return R_NECK;
}
`,Ss=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ms=`
varying vec3 vDir;
${ot}

float fbm(vec3 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 6; i++) {
    s += a * snoise(p);
    p = p * 2.03 + vec3(1.7, -2.3, 0.9);
    a *= 0.5;
  }
  return s;
}

vec3 starField(vec3 d) {
  vec3 col = vec3(0.0);
  for (int layer = 0; layer < 2; layer++) {
    float scale = layer == 0 ? 170.0 : 380.0;
    vec3 p = d * scale;
    vec3 cell = floor(p);
    vec3 f = fract(p) - 0.5;
    float h = hash13(cell + float(layer) * 17.0);
    if (h > 0.984) {
      vec3 jitter = vec3(hash13(cell + 1.3), hash13(cell + 2.7), hash13(cell + 5.1)) - 0.5;
      float dist = length(f - jitter * 0.6);
      float b = pow(hash13(cell + 9.1), 5.0) * 1.6 + 0.06;
      vec3 tint = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.84, 0.66), hash13(cell + 3.3));
      col += exp(-dist * dist * 70.0) * b * tint;
    }
  }
  return col;
}

void main() {
  vec3 d = normalize(vDir);
  vec3 q = d * 1.9;
  vec3 w = vec3(fbm(q + vec3(1.7, 9.2, 3.1)), fbm(q + vec3(8.3, 2.8, 5.5)), fbm(q + vec3(4.1, 6.3, 1.2)));
  float n = fbm(q + w * 1.5);
  float n2 = fbm(q * 2.1 + w * 2.2 + vec3(7.0));
  float clouds = smoothstep(-0.1, 0.85, n);
  float wisps = smoothstep(0.1, 0.85, n2);

  // regions are defined relative to the default view (camera looks down -Z at the loom)
  float c = max(dot(d, normalize(vec3(-0.06, -0.04, -1.0))), 0.0);
  float warm = pow(c, 70.0);
  float warmWide = pow(c, 14.0);
  float side = d.x / max(-d.z, 0.25);
  float left = smoothstep(0.05, -0.75, side);
  float right = smoothstep(-0.05, 0.75, side);

  vec3 col = vec3(0.0018, 0.0024, 0.0065);
  col += vec3(0.010, 0.010, 0.030) * clouds;
  col += vec3(0.055, 0.016, 0.08) * wisps * clouds * (0.25 + left);
  col += vec3(0.06, 0.008, 0.02) * wisps * left * smoothstep(0.25, -0.35, d.y);
  col += vec3(0.006, 0.022, 0.055) * clouds * (0.2 + right);
  // Tint the nebula before compositing the spectral filaments.
  col += vec3(0.022, 0.115, 0.34) * clouds * warmWide * 0.55;
  col += vec3(0.085, 0.24, 0.52) * warm * (0.35 + clouds);

  float lanes = smoothstep(0.2, 0.7, fbm(q * 3.1 + w * 2.6 + vec3(3.3)));
  col *= 1.0 - lanes * 0.6;
  col += starField(d) * (1.0 - clouds * 0.5) * 0.7;
  gl_FragColor = vec4(col, 1.0);
}
`;function Rs(o,t=1024){const e=new Gt,s=new B({vertexShader:Ss,fragmentShader:Ms,side:ze,depthWrite:!1}),i=new W(new Bt(10,96,48),s);e.add(i);const a=new Le(t,{type:ct,generateMipmaps:!0,minFilter:Ue,magFilter:lt});new Be(.1,100,a).update(o,e);const n=new Ne(o),h=n.fromCubemap(a.texture);return n.dispose(),i.geometry.dispose(),s.dispose(),{background:a.texture,environment:h.texture,dispose:()=>{a.dispose(),h.dispose()}}}const _e=`
float cocPx(float viewZ) {
  return min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 28.0 * uPixelRatio);
}
`,Xt=`
varying vec3 vColor;
varying float vBokeh;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;
  float soft = exp(-r * r * 4.0);
  float disc = smoothstep(1.0, 0.8, r) * (0.7 + 0.3 * smoothstep(0.45, 0.95, r));
  float a = mix(soft, disc * 0.55, vBokeh);
  gl_FragColor = vec4(vColor * a, 1.0);
}
`;function Wt(o,t,e){const s=new ut;s.setAttribute("position",new et(new Float32Array(o*3),3));for(const[a,{array:r,size:n}]of Object.entries(t))s.setAttribute(a,new et(r,n));const i=new pe(s,e);return i.frustumCulled=!1,i}const As=`
attribute vec4 aStar; // dir.xyz (unnormalised), seed
uniform float uTime;
uniform float uPixelRatio;
uniform float uIntensity;
varying vec3 vColor;
varying float vBokeh;
void main() {
  vec3 p = normalize(aStar.xyz) * 150.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = aStar.w;
  float size = mix(1.0, 2.6, pow(fract(s * 13.7), 6.0));
  float tw = 0.6 + 0.4 * sin(uTime * (0.6 + fract(s * 7.1) * 2.4) + s * 40.0);
  gl_PointSize = size * uPixelRatio * 2.2;
  vec3 tint = mix(vec3(0.72, 0.8, 1.0), vec3(1.0, 0.82, 0.64), fract(s * 3.3));
  vColor = tint * tw * uIntensity * (0.25 + pow(fract(s * 29.1), 3.0) * 1.6);
  vBokeh = 0.0;
}
`;class Es{constructor(t,e){this.uniforms={uIntensity:{value:1}};const s=it(3),i=new Float32Array(t*4);for(let r=0;r<t;r++){const n=s()*2-1,h=s()*M,u=Math.sqrt(1-n*n);i.set([Math.cos(h)*u,n,Math.sin(h)*u,s()],r*4)}const a=new B({uniforms:{...this.uniforms,uTime:e.uTime,uPixelRatio:e.uPixelRatio},vertexShader:As,fragmentShader:Xt,transparent:!0,depthWrite:!1,blending:q});this.points=Wt(t,{aStar:{array:i,size:4}},a),this.points.renderOrder=0}}const Ps=`
${st}
attribute vec4 aSeed;
uniform float uTime;
uniform float uFlow;
uniform float uPixelRatio;
uniform vec2 uResolution;
uniform float uFocus;
uniform float uAperture;
uniform float uIgnite;
uniform float uIntensity;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
varying vec3 vColor;
varying float vBokeh;
${ot}
${_e}
void main() {
  vec3 p = uBoxMin + aSeed.xyz * uBoxSize;
  float drift = uTime * uFlow * (0.08 + aSeed.w * 0.12);
  p.x = uBoxMin.x + mod(p.x - uBoxMin.x + drift, uBoxSize.x);
  p += snoise3(p * 0.13 + vec3(0.0, uTime * 0.02, uTime * 0.015)) * 0.7;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float viewZ = max(-mv.z, 0.1);
  float coc = cocPx(viewZ);
  float size = mix(0.8, 2.0, aSeed.w) * uPixelRatio * clamp(uFocus / viewZ, 0.6, 2.5);
  float total = size + coc;
  gl_PointSize = max(total, 1.0) * 2.0;

  float dCore = length(p - vec3(CORE_X, 0.0, 0.0));
  float lit = 0.035 + 3.2 * uIgnite / (1.0 + dCore * dCore * 0.32);
  float edge = smoothstep(0.0, 1.5, p.x - uBoxMin.x) * smoothstep(0.0, 1.5, uBoxMin.x + uBoxSize.x - p.x);
  vec3 warm = vec3(1.0, 0.66, 0.38);
  vec3 cool = vec3(0.55, 0.6, 1.0);
  vec3 col = mix(cool, warm, clamp(2.2 / (1.0 + dCore * 0.35), 0.0, 1.0));
  float energy = (size * size) / max(total * total, 1e-3);
  vColor = col * lit * uIntensity * edge * max(energy, 0.03) * (0.5 + 0.5 * sin(uTime * (0.5 + aSeed.w) + aSeed.x * 50.0) * 0.6 + 0.3);
  vBokeh = smoothstep(4.0, 16.0, coc);
}
`;class Cs{constructor(t,e){this.uniforms={uIntensity:{value:1}};const s=it(11),i=new Float32Array(t*4);for(let r=0;r<t;r++)i.set([s(),s(),s(),s()],r*4);const a=new B({uniforms:{...this.uniforms,uTime:e.uTime,uFlow:e.uFlow,uPixelRatio:e.uPixelRatio,uResolution:e.uResolution,uFocus:e.uFocus,uAperture:e.uAperture,uIgnite:e.uIgnite,uBoxMin:{value:new v(-15,-7.5,-11)},uBoxSize:{value:new v(32,15,20.5)}},vertexShader:Ps,fragmentShader:Xt,transparent:!0,depthWrite:!1,blending:q});this.points=Wt(t,{aSeed:{array:i,size:4}},a),this.points.renderOrder=4}}const Ds=`
${st}
attribute vec4 aSeed;
uniform float uTime;
uniform float uPixelRatio;
uniform vec2 uResolution;
uniform float uFocus;
uniform float uAperture;
uniform float uIgnite;
uniform float uIntensity;
uniform float uBurst;
varying vec3 vColor;
varying float vBokeh;
${ot}
${St}
${_e}
void main() {
  float life = mix(2.6, 6.5, aSeed.x);
  float t = uTime / life + aSeed.y;
  float age = fract(t);
  float cycle = floor(t);
  float h1 = hash11(aSeed.z * 91.7 + cycle * 1.37);
  float h2 = hash11(aSeed.w * 53.1 + cycle * 2.11);
  float h3 = hash11(aSeed.x * 17.9 + cycle * 0.73);

  float sx = mix(X_MOUTH - 0.9, X_NECK + 1.4, h1 * h1);
  float ang = h2 * TAU;
  float rad = latticeR(sx) * mix(0.55, 1.05, h3);
  vec3 p0 = vec3(sx, sin(ang) * rad, cos(ang) * rad);
  vec3 radialDir = normalize(vec3(0.0, p0.y, p0.z) + 1e-4);
  vec3 vel = radialDir * mix(0.2, 1.05, h3) * (1.0 + uBurst * 2.0) + vec3(mix(-0.45, 0.15, h1), 0.3, 0.0);
  vec3 p = p0 + vel * age * life * 0.5;
  p += snoise3(p * 0.6 + vec3(0.0, uTime * 0.25, 0.0)) * 0.45 * age;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float viewZ = max(-mv.z, 0.1);
  float coc = cocPx(viewZ);
  float size = mix(0.9, 2.6, h3) * (1.0 - age * 0.6) * uPixelRatio * clamp(uFocus / viewZ, 0.6, 2.0);
  float total = size + coc;
  gl_PointSize = max(total, 1.0) * 2.0;

  float flicker = 0.65 + 0.35 * sin(uTime * (8.0 + h1 * 18.0) + h2 * 50.0);
  vec3 col = mix(vec3(1.0, 0.88, 0.6), vec3(1.0, 0.32, 0.06), smoothstep(0.0, 0.7, age));
  float fade = smoothstep(0.0, 0.06, age) * pow(1.0 - age, 1.6);
  float energy = (size * size) / max(total * total, 1e-3);
  vColor = col * fade * flicker * uIntensity * uIgnite * energy * 2.4;
  vBokeh = smoothstep(4.0, 16.0, coc);
}
`;class ks{constructor(t,e){this.uniforms={uIntensity:{value:1},uBurst:{value:0}};const s=it(17),i=new Float32Array(t*4);for(let r=0;r<t;r++)i.set([s(),s(),s(),s()],r*4);const a=new B({uniforms:{...this.uniforms,uTime:e.uTime,uPixelRatio:e.uPixelRatio,uResolution:e.uResolution,uFocus:e.uFocus,uAperture:e.uAperture,uIgnite:e.uIgnite},vertexShader:Ds,fragmentShader:Xt,transparent:!0,depthWrite:!1,blending:q});this.points=Wt(t,{aSeed:{array:i,size:4}},a),this.points.renderOrder=4}}const ye=[[.23,0,.15],[.11,.18,.34],[.23,.39,.56],[.12,.57,.64],[.04,.67,.71],[.2,.74,.86],[.08,.87,.97]],Fs=ye.reduce((o,t)=>o+t[0],0);function Os(o){let t=o()*Fs;for(const[e,s,i]of ye){if(t<e)return s+o()*(i-s);t-=e}return o()}function Is(o,t,e){const s=it(e),i=new Float32Array(o*16),a=Math.max(24,Math.round(o/15)),r=Array.from({length:a},()=>({theta:s()*M,rho:Math.sqrt(s())*.97,hue:Os(s),spread:.025+s()*.075}));for(let n=0;n<o;n++){const h=n<t,u=r[Math.floor(s()*a)];let l=Math.cos(u.theta)*u.rho+vt(s)*u.spread,f=Math.sin(u.theta)*u.rho+vt(s)*u.spread;const c=Math.hypot(l,f);c>1&&(l/=c,f/=c);const m=Math.atan2(f,l),p=Math.min(1,Math.hypot(l,f)),y=(u.hue+vt(s)*.022+1)%1,d=h?.1+Math.pow(s(),2)*.32:.016+Math.pow(s(),3)*.09,A=h?1.4+s()*2:.6+s()*.5,C=h?s()<.86?0:s()*.28:s()<.6?0:s()*.42,x=C<.12&&s()<(h?.07:.025),S=-10.5+s()*6,H=.85+s()*.7,P=x?.22+s()*.36:0,L=(s()<.5?0:Math.PI)+vt(s)*.45,O=s()<.14?.45+s()*.85:.03+s()*.1,D=1.5+s()*2.4,N=s(),we=h&&s()<.55||s()<.04?1:0;i.set([m,p,s(),s(),y,d,A,C,S,H,P,L,O,D,N,we],n*16)}return i}const zs=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ls=`
${st}
uniform sampler2D uParams;
uniform float uTime;
uniform float uFlow;
uniform float uChaos;
uniform float uSpin;
uniform float uSamples;
uniform float uSurge;
uniform vec3 uRayOrigin;
uniform vec3 uRayDir;
uniform float uPointer;

${ot}
${St}

void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  int ti = id.y;
  float s = float(id.x) / (uSamples - 1.0);

  vec4 pa = texelFetch(uParams, ivec2(0, ti), 0); // theta, rho, seedA, seedB
  vec4 pl = texelFetch(uParams, ivec2(2, ti), 0); // loop
  vec4 pf = texelFetch(uParams, ivec2(3, ti), 0); // fray, pulse..., cableVis

  float x = sToX(s);
  float u = intakeU(x);
  float tf = uTime * uFlow;

  // ---- lane on the loom axis, wound into a helix as it passes the loom
  float wind = smoothstep(X_MOUTH - 1.6, X_NECK + 0.8, x);
  float outX = max(x - X_FLANGE, 0.0);
  float ang = pa.x + wind * (2.6 + uSpin) + outX * 0.32;
  float r = envelope(x) * pa.y;

  // a surge pushes a pressure wave through the plume
  float front = X_START + uSurge * 9.5;
  float shock = exp(-sq((x - front) / 1.3)) * (1.0 - smoothstep(2.0, 3.2, uSurge)) * u;
  r *= 1.0 + shock * 0.24;

  vec3 pos = vec3(x, sin(ang) * r, cos(ang) * r);

  // ---- coherent turbulence in the intake: bundles drift together, then fray
  if (u > 0.0) {
    vec2 lane = vec2(cos(pa.x), sin(pa.x)) * pa.y;
    float A = uChaos * 2.45 * pow(u, 1.05);
    vec3 q = vec3(x * 0.21 - tf * 0.055, lane * 1.3);
    vec3 w = snoise3(q * 0.55 + vec3(3.1, 7.7, 1.9 + tf * 0.015));
    vec3 n = snoise3(q + w * 0.65);
    pos += vec3(n.x * 0.32, n.y + 0.22 * sin(x * 0.27 + 1.3), n.z) * A;

    float fa = uChaos * 0.7 * pow(u, 1.55);
    vec3 n2 = snoise3(vec3(x * 0.6 - tf * 0.16, pa.z * 17.0, pa.w * 11.0));
    pos += vec3(n2.x * 0.25, n2.y, n2.z) * fa;

    // a few timelines curl back on themselves before being drawn in
    if (pl.z > 0.0) {
      float lt = clamp((x - (pl.x - pl.y)) / (2.0 * pl.y), 0.0, 1.0);
      float e = lt * lt * (3.0 - 2.0 * lt);
      float la = e * TAU;
      float R = pl.z * (0.82 + 0.18 * sin(tf * 0.45 + pa.z * TAU));
      vec2 lo = vec2(-sin(la) * R, (1.0 - cos(la)) * R);
      pos.x += lo.x;
      pos.y += lo.y * cos(pl.w);
      pos.z += lo.y * sin(pl.w);
    }
  }

  // ---- far downstream the braided cable lets a few wisps go
  float o = smoothstep(X_FLANGE + 1.5, X_END - 2.5, x);
  if (o > 0.0) {
    vec3 n3 = snoise3(vec3(x * 0.32 - tf * 0.4, pa.z * 9.1, pa.w * 3.3));
    pos.yz += n3.yz * o * pf.x * 1.6;
  }
  pos.y += sin(x * 0.9 + tf * 0.8 + pa.z * TAU) * 0.01;

  // ---- the pointer combs through the plume
  float infl = 0.0;
  if (uPointer > 0.001) {
    vec3 rel = pos - uRayOrigin;
    vec3 perp = rel - uRayDir * dot(rel, uRayDir);
    float d = length(perp);
    // per-thread reach + a little turbulence so the parting looks combed, not cut
    float R = 1.35 * (0.7 + 0.6 * pa.w) * (0.85 + 0.15 * sin(x * 3.1 + pa.z * TAU + uTime * 1.3));
    float k = uPointer * (1.0 - smoothstep(X_MOUTH - 2.2, X_MOUTH + 0.2, x));
    float f = k * sq(max(1.0 - d / R, 0.0));
    vec3 dir = d > 1e-4 ? perp / d : vec3(0.0, 1.0, 0.0);
    pos += dir * f * R * 0.75;
    infl = f;
  }

  gl_FragColor = vec4(pos, infl);
}
`;class Us{constructor(t,e,s){this.scene=new Gt,this.camera=new le(-1,1,1,-1,0,1),this.count=e.count,this.heroes=Math.min(e.heroes,e.count),this.samples=e.samples;const i=Is(this.count,this.heroes,e.seed??20261126);this.paramsTexture=new ue(i,4,this.count,Ut,Zt),this.paramsTexture.minFilter=pt,this.paramsTexture.magFilter=pt,this.paramsTexture.generateMipmaps=!1,this.paramsTexture.needsUpdate=!0;const a=t.extensions.has("EXT_color_buffer_float");this.target=new Tt(this.samples,this.count,{type:a?Zt:ct,format:Ut,minFilter:pt,magFilter:pt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.uniforms={uParams:{value:this.paramsTexture},uSamples:{value:this.samples},uChaos:{value:1},uSpin:{value:0},uRayOrigin:{value:new v},uRayDir:{value:new v(0,0,-1)},uPointer:{value:0}},this.material=new B({uniforms:{...this.uniforms,uTime:s.uTime,uFlow:s.uFlow,uSurge:s.uSurge},vertexShader:zs,fragmentShader:Ls,depthTest:!1,depthWrite:!1}),this.quad=new W(new ce(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad)}get texture(){return this.target.texture}compute(t){const e=t.getRenderTarget();t.setRenderTarget(this.target),t.render(this.scene,this.camera),t.setRenderTarget(e)}dispose(){this.target.dispose(),this.paramsTexture.dispose(),this.material.dispose(),this.quad.geometry.dispose()}}const Bs=`
${st}
uniform sampler2D uPath;
uniform sampler2D uParams;
uniform sampler2D uPalette;
uniform float uSamples;
uniform vec2 uResolution;
uniform float uPixelRatio;
uniform float uTime;
uniform float uFlow;
uniform float uFocus;
uniform float uAperture;
uniform float uReveal;
uniform float uSurge;
uniform float uIgnite;
uniform float uHueShift;
uniform float uIntensity;
uniform float uWidth;

varying vec3 vColor;
varying float vOffset;
varying float vSigma;

${St}

void main() {
  int ti = gl_InstanceID;
  int last = int(uSamples) - 1;
  int si = int(position.x + 0.5);
  float side = position.y;

  vec4 P = texelFetch(uPath, ivec2(si, ti), 0);
  vec3 pA = texelFetch(uPath, ivec2(max(si - 1, 0), ti), 0).xyz;
  vec3 pB = texelFetch(uPath, ivec2(min(si + 1, last), ti), 0).xyz;

  vec4 mv = modelViewMatrix * vec4(P.xyz, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec4 cA = projectionMatrix * (modelViewMatrix * vec4(pA, 1.0));
  vec4 cB = projectionMatrix * (modelViewMatrix * vec4(pB, 1.0));
  vec2 hres = uResolution * 0.5;
  vec2 dir = (cB.xy / cB.w - cA.xy / cA.w) * hres;
  float dl = length(dir);
  dir = dl > 1e-4 ? dir / dl : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);

  vec4 p0 = texelFetch(uParams, ivec2(0, ti), 0);
  vec4 p1 = texelFetch(uParams, ivec2(1, ti), 0); // hue, intensity, width, sStart
  vec4 p3 = texelFetch(uParams, ivec2(3, ti), 0); // fray, pulseSpeed, pulsePhase, cableVis

  float s = float(si) / float(last);
  float xs = sToX(s);

  // ---- width: perspective + a cheap depth-of-field (circle of confusion)
  float viewZ = max(-mv.z, 0.1);
  float persp = clamp(uFocus / viewZ, 0.55, 1.8);
  float w = p1.z * uWidth * uPixelRatio * persp;
  float coc = min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 16.0 * uPixelRatio);
  float wDraw = max(w + coc, 1.5);
  float sigma = wDraw * 0.5;
  float halfW = sigma * 1.9 + 0.75;
  clip.xy += nrm * side * halfW / hres * clip.w;
  gl_Position = clip;
  vOffset = side * halfW;
  vSigma = sigma;

  // ---- colour: iridescent strand that turns white-hot inside the loom
  float hue = p1.x + uHueShift + 0.06 * sin(xs * 0.42 + p0.z * TAU + uTime * 0.2);
  vec3 base = textureLod(uPalette, vec2(hue, 0.5), 0.0).rgb;
  float heat = heatAt(xs) * clamp(uIgnite, 0.0, 1.0);
  vec3 col = mix(base, vec3(1.0, 0.78, 0.55), heat * 0.62);

  float env = envelope(xs);
  float density = clamp(env / T_R_MOUTH, 0.12, 1.0);
  float I = p1.y * uIntensity * density * (1.0 + heat * 1.8 * uIgnite);

  // only marked strands stay vivid in the braided cable, the rest become its glow
  float cable = smoothstep(X_FLANGE - 0.2, X_FLANGE + 2.2, xs);
  I *= mix(1.0, mix(0.07, 1.25, p3.w), cable);
  col = mix(col, base * 1.1, cable * p3.w * 0.65);

  // data pulses flowing into and out of the loom
  float ph = xs * 0.85 - uTime * uFlow * p3.y + p3.z * TAU;
  float pulse = pow(max(0.5 + 0.5 * sin(ph), 0.0), 28.0);
  I *= 1.0 + pulse * 3.2;

  // pointer glow
  I *= 1.0 + P.w * 2.2;

  // fade the ends + distance haze far upstream
  I *= smoothstep(p1.w, p1.w + 0.05, s) * (1.0 - smoothstep(0.93, 1.0, s));
  I *= mix(0.45, 1.0, smoothstep(X_START, X_START + 6.5, xs));

  // intro: a burning fuse travels from the far past into the loom and out
  float vis = 1.0 - smoothstep(uReveal - 1.4, uReveal, xs);
  float fuse = exp(-sq((xs - uReveal) / 0.55));
  I = I * vis + fuse * p1.y * 2.2 * smoothstep(p1.w, p1.w + 0.05, s);

  // surge
  float front = X_START + uSurge * 9.5;
  float sg = exp(-sq((xs - front) / 0.9)) * (1.0 - smoothstep(3.0, 4.2, uSurge));
  I *= 1.0 + sg * 6.0;
  col = mix(col, vec3(1.0, 0.9, 0.75), sg * 0.5);

  vColor = col * I * (w / wDraw);
}
`,Ns=`
varying vec3 vColor;
varying float vOffset;
varying float vSigma;

void main() {
  float d = vOffset / vSigma;
  float a = exp(-d * d * 1.1);
  gl_FragColor = vec4(vColor * a, 1.0);
}
`;class Gs{constructor(t,e,s){const i=t.samples,a=new Float32Array(i*2*3);for(let u=0;u<i;u++)a.set([u,-1,0,u,1,0],u*6);const r=[];for(let u=0;u<i-1;u++){const l=u*2;r.push(l,l+2,l+1,l+1,l+2,l+3)}const n=new Ge;n.setAttribute("position",new et(a,3)),n.setIndex(r),n.instanceCount=t.count,this.uniforms={uIntensity:{value:1},uWidth:{value:1}};const h=new B({uniforms:{...this.uniforms,uPath:{value:t.texture},uParams:{value:t.paramsTexture},uPalette:{value:s},uSamples:{value:i},uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uTime:e.uTime,uFlow:e.uFlow,uFocus:e.uFocus,uAperture:e.uAperture,uReveal:e.uReveal,uSurge:e.uSurge,uIgnite:e.uIgnite,uHueShift:e.uHueShift},vertexShader:Bs,fragmentShader:Ns,transparent:!0,depthWrite:!1,depthTest:!0,side:fe,blending:q});this.mesh=new W(n,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const js=`
${st}
uniform float uActiveThreads;
attribute vec4 aSpark; // thread, speed, offset, size
uniform sampler2D uPath;
uniform sampler2D uParams;
uniform sampler2D uPalette;
uniform float uSamples;
uniform vec2 uResolution;
uniform float uPixelRatio;
uniform float uTime;
uniform float uFlow;
uniform float uFocus;
uniform float uAperture;
uniform float uReveal;
uniform float uIgnite;
uniform float uHueShift;
uniform float uIntensity;

varying vec3 vColor;

${St}

void main() {
  int ti = int(aSpark.x + 0.5) % int(uActiveThreads);
  float s = fract(aSpark.z + uTime * uFlow * aSpark.y);
  float fs = s * (uSamples - 1.0);
  int i0 = int(floor(fs));
  int i1 = min(i0 + 1, int(uSamples) - 1);
  vec3 p = mix(texelFetch(uPath, ivec2(i0, ti), 0).xyz, texelFetch(uPath, ivec2(i1, ti), 0).xyz, fract(fs));

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float viewZ = max(-mv.z, 0.1);
  float coc = min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 20.0 * uPixelRatio);
  float size = aSpark.w * uPixelRatio * clamp(uFocus / viewZ, 0.5, 2.0);
  float total = max(size + coc, 1.5);
  gl_PointSize = total * 2.5;

  vec4 p1 = texelFetch(uParams, ivec2(1, ti), 0);
  float xs = sToX(s);
  float heat = heatAt(xs) * clamp(uIgnite, 0.0, 1.0);
  vec3 base = textureLod(uPalette, vec2(p1.x + uHueShift, 0.5), 0.0).rgb;
  vec3 col = mix(base, vec3(1.0, 0.86, 0.7), 0.3 + heat * 0.55);

  float fade = smoothstep(p1.w, p1.w + 0.05, s) * (1.0 - smoothstep(0.9, 1.0, s));
  float vis = 1.0 - smoothstep(uReveal - 1.4, uReveal, xs);
  float density = clamp(envelope(xs) / T_R_MOUTH, 0.25, 1.0);
  float energy = (size * size) / (total * total);
  vColor = col * uIntensity * fade * vis * density * energy * (1.0 + heat * 1.5);
}
`,Hs=`
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 5.0;
  float a = exp(-d * d * 2.0) + exp(-d * 1.7) * 0.12;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vColor * a, 1.0);
}
`;class Xs{constructor(t,e,s,i){const a=it(7),r=new Float32Array(e*4);for(let u=0;u<e;u++){const l=a()<.6,f=l?Math.floor(a()*t.heroes):t.heroes+Math.floor(a()*Math.max(1,t.count-t.heroes));r[u*4+0]=Math.min(t.count-1,f),r[u*4+1]=.035+a()*.055,r[u*4+2]=a(),r[u*4+3]=l?1.4+a()*1.8:.9+a()*1}const n=new ut;n.setAttribute("position",new et(new Float32Array(e*3),3)),n.setAttribute("aSpark",new et(r,4)),this.uniforms={uIntensity:{value:1.6}};const h=new B({uniforms:{...this.uniforms,uPath:{value:t.texture},uParams:{value:t.paramsTexture},uPalette:{value:i},uActiveThreads:{value:t.count},uSamples:{value:t.samples},uResolution:s.uResolution,uPixelRatio:s.uPixelRatio,uTime:s.uTime,uFlow:s.uFlow,uFocus:s.uFocus,uAperture:s.uAperture,uReveal:s.uReveal,uIgnite:s.uIgnite,uHueShift:s.uHueShift},vertexShader:js,fragmentShader:Hs,transparent:!0,depthWrite:!1,blending:q});this.points=new pe(n,h),this.points.frustumCulled=!1,this.points.renderOrder=3}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}}const nt=new v(1,0,0),K=o=>new v(0,Math.sin(o),Math.cos(o)),Ws=o=>new v(0,Math.cos(o),-Math.sin(o)),_=(o,t,e)=>new v(o,Math.sin(e)*t,Math.cos(e)*t),Dt=new v,se=new v,ie=new v,oe=new v,kt=new v;function ae(o,t,e){for(let s=0;s<o.length;s+=3)if(Dt.fromArray(t,o[s]*3),se.fromArray(t,o[s+1]*3),ie.fromArray(t,o[s+2]*3),kt.subVectors(se,Dt).cross(ie.sub(Dt)),!(kt.lengthSq()<1e-16)){if(oe.fromArray(e,o[s]*3),kt.dot(oe)<0)for(let i=0;i<o.length;i+=3){const a=o[i+1];o[i+1]=o[i+2],o[i+2]=a}return}}function Vt(o,t,e,s,i=!1){const a=o.length,r=new v,n=[];for(let x=0;x<a;x++){const S=i?o[(x-1+a)%a]:o[Math.max(0,x-1)],H=i?o[(x+1)%a]:o[Math.min(a-1,x+1)];r.subVectors(H,S).normalize();const P=t[Math.min(x,t.length-1)],L=P.clone().addScaledVector(r,-P.dot(r)).normalize(),O=new v().crossVectors(r,L).normalize();n.push({p:o[x],N:L,B:O,T:r.clone()})}i&&n.push(n[0]);const h=e/2,u=s/2,l=[[u,h],[u,-h],[-u,-h],[-u,h]],f=[[1,0],[0,-1],[-1,0],[0,1]],c=[],m=[],p=[],y=new v,d=new v,A=(x,S)=>(c.push(x.x,x.y,x.z),m.push(S.x,S.y,S.z),c.length/3-1);for(let x=0;x<4;x++){const S=l[x],H=l[(x+1)%4],P=f[x],L=c.length/3;for(const D of n){d.copy(D.N).multiplyScalar(P[0]).addScaledVector(D.B,P[1]);for(const N of[S,H])y.copy(D.p).addScaledVector(D.N,N[0]).addScaledVector(D.B,N[1]),A(y,d)}const O=[];for(let D=0;D<n.length-1;D++){const N=L+D*2;O.push(N,N+1,N+2,N+1,N+3,N+2)}ae(O,c,m);for(const D of O)p.push(D)}if(!i)for(const x of[0,n.length-1]){const S=n[x],H=S.T.clone().multiplyScalar(x===0?-1:1),P=l.map(O=>(y.copy(S.p).addScaledVector(S.N,O[0]).addScaledVector(S.B,O[1]),A(y,H))),L=[P[0],P[1],P[2],P[0],P[2],P[3]];ae(L,c,m);for(const O of L)p.push(O)}const C=new ut;return C.setAttribute("position",new yt(c,3)),C.setAttribute("normal",new yt(m,3)),C.setIndex(p),C}function w(o,t,e,s,i=128){const a=[],r=[];for(let n=0;n<i;n++){const h=n/i*Math.PI*2;a.push(_(o,t,h)),r.push(K(h))}return Vt(a,r,e,s,!0)}function G(o,t,e,s,i){return Vt([o,t],[e,e],s,i,!1)}function gt(o,t,e,s,i,a,r){const n=[],h=[];for(let u=0;u<=i;u++){const l=o+(t-o)*u/i;n.push(_(l,s(l),e)),h.push(K(e))}return Vt(n,h,a,r,!1)}function Vs(o,t,e){const s=new v().subVectors(e,t),i=s.length(),a=new wt().setFromUnitVectors(new v(0,1,0),s.normalize()),r=new me().compose(t.clone().add(e).multiplyScalar(.5),a,new v(1,i,1));return o.applyMatrix4(r)}function Ft(o){return o.deleteAttribute("uv"),o}function xt(o,t,e,s){const i=new me().makeBasis(nt,Ws(e),K(e));return i.setPosition(_(o,t,e)),i.scale(s)}const Ot=()=>({dark:[],mid:[],bright:[],glow:[],glowCool:[]}),re=new U(4.2,1.9,.62),ne=new U(.55,1.7,2.6);class Ks{constructor(){this.group=new rt,this.mouthGroup=new rt,this.barrelGroup=new rt,this.flangeGroup=new rt,this.chase=[],this.lights=[],this.tmpColor=new U;const t=new Rt({color:re.clone()}),e=new Rt({color:ne.clone()});this.glowMats=[t,e],this.materials={dark:new At({color:3817032,metalness:.86,roughness:.38}),mid:new At({color:7041406,metalness:.9,roughness:.32}),bright:new At({color:13817308,metalness:1,roughness:.17}),glow:t,glowCool:e,light:new Rt({color:16777215})};const s=Ot(),i=Ot(),a=Ot();this.buildMouth(s),this.buildBarrels(i),this.buildFlange(a),this.addParts(this.mouthGroup,s),this.addParts(this.barrelGroup,i),this.addParts(this.flangeGroup,a),this.addChase(this.mouthGroup,T,F+.092,56,new U(3.2,1.5,.5),.55,4,0);for(const[r,n]of[j,Z,V].entries())this.addChase(this.barrelGroup,n-.075,z+.122,28,new U(3.4,1.7,.6),-.8,2,r*.33),this.addChase(this.barrelGroup,n+.075,z+.122,28,new U(.5,1.6,2.6),.6,3,r*.21);this.addFlangeDetail(),this.group.add(this.mouthGroup,this.barrelGroup,this.flangeGroup),this.addLights()}buildMouth(t){t.dark.push(w(T,F,.16,.17,192)),t.mid.push(w(T-.13,F+.07,.06,.09,192)),t.mid.push(w(T+.15,F-.06,.06,.07,192)),t.bright.push(w(T-.05,F+.095,.022,.02,192)),t.bright.push(w(T+.05,F+.095,.022,.02,192)),t.glow.push(w(T+.09,F-.1,.014,.012,192));for(let r=0;r<84;r++){const n=r/84*M;t.mid.push(G(_(T+.02,F-.08,n),_(T+.08,F-.28,n),nt,.011,.03))}for(let r=0;r<20;r++){const n=(r+.5)/20*M,h=r%2===0?.85:.6,u=_(T-.06,F+.05,n),l=_(T-h,F+h*.55,n);t.mid.push(Vs(Ft(new je(.034,1,6)),u,l)),t.glow.push(Ft(new Bt(.024,10,8)).translate(l.x,l.y,l.z)),t.dark.push(G(_(T-.12,F+.03,n),_(T+.1,F+.03,n),K(n),.07,.05))}const e=T+.08,s=j-.05,i=[0,.3,.58,.82,1].map(r=>e+(s-e)*r),a=18;for(let r=0;r<a;r++){const n=r/a*M;t.dark.push(gt(e,s,n,X,30,.05,.066)),t.bright.push(gt(e,s,n,h=>X(h)+.037,30,.012,.008))}for(const r of i.slice(1,-1))t.mid.push(w(r,X(r),.04,.05,144));for(let r=0;r<i.length-1;r++){const n=i[r],h=i[r+1];for(let u=0;u<a;u++){const l=u/a*M,f=(u+1)/a*M,c=K((l+f)/2),m=X(n)-.006,p=X(h)-.006;t.mid.push(G(_(n,m,l),_(h,p,f),c,.017,.02)),t.mid.push(G(_(n,m,f),_(h,p,l),c,.017,.02))}}}buildBarrels(t){for(const s of[j,Z,V])t.dark.push(w(s,z+.05,.2,.13,144)),t.mid.push(w(s-.13,z+.08,.04,.07,144)),t.mid.push(w(s+.13,z+.08,.04,.07,144)),t.bright.push(w(s,z+.118,.05,.012,144)),t.glow.push(w(s,z-.03,.03,.01,144));const e=12;for(const[s,i]of[[j,Z],[Z,V]]){const a=s+.1,r=i-.1,n=(s+i)/2;for(let h=0;h<e;h++){const u=(h+.5)/e*M,l=h%3===0;t.dark.push(gt(a,r,u,X,18,l?.075:.045,l?.085:.055)),l&&t.bright.push(gt(a,r,u,f=>X(f)+.045,18,.014,.008))}t.mid.push(w(n,X(n),.035,.045,128));for(const[h,u]of[[a,n],[n,r]])for(let l=0;l<e;l++){const f=(l+.5)/e*M,c=(l+1.5)/e*M,m=K((f+c)/2),p=X(h)-.006,y=X(u)-.006;t.mid.push(G(_(h,p,f),_(u,y,c),m,.016,.02)),t.mid.push(G(_(h,p,c),_(u,y,f),m,.016,.02))}}}buildFlange(t){const e=$;t.dark.push(w(e,.56,.34,.24,144)),t.dark.push(w(e,1.12,.075,1,224)),t.dark.push(w(e,1.73,.26,.24,224)),t.mid.push(w(e-.15,1.87,.035,.05,224)),t.mid.push(w(e+.15,1.87,.035,.05,224)),t.bright.push(w(e-.135,1.6,.012,.018,224)),t.bright.push(w(e-.175,.62,.012,.03,144)),t.glow.push(w(e-.05,.45,.02,.012,128)),t.glowCool.push(w(e-.135,1.68,.006,.006,224));for(let s=0;s<28;s++){const i=s/28*M;t.mid.push(G(_(e-.072,.66,i),_(e-.072,1.6,i),nt,.03,.07)),t.mid.push(G(_(e+.072,.66,i),_(e+.072,1.6,i),nt,.03,.07))}for(let s=0;s<8;s++){const i=s/8*M;for(const a of[-1,1])t.mid.push(G(_(V+.12,z+.07,i),_(e-.2,1.3,i+a*.28),K(i),.03,.03))}t.mid.push(w(e-.2,1.3,.05,.06,192)),t.dark.push(w(e+.42,.47,.5,.07,128)),t.mid.push(w(e+.3,.53,.05,.06,128)),t.bright.push(w(e+.62,.52,.04,.04,128));for(let s=0;s<6;s++){const i=s/6*M+.3,a=.7+s%3*.38,r=_(e,1.84+a,i);t.mid.push(G(_(e,1.84,i),r,nt,.022,.022)),t.mid.push(G(_(e-.12,1.84+a*.6,i),_(e+.12,1.84+a*.6,i),K(i),.015,.015)),(s%2===0?t.glow:t.glowCool).push(Ft(new Bt(.028,10,8)).translate(r.x,r.y,r.z))}}addFlangeDetail(){const t=it(99),e=$,s=e-.0375,i=new qt(1,1,1),a=190,r=new mt(i,this.materials.mid,a),n=new v;for(let d=0;d<a;d++){const C=(Math.floor(t()*28)+.5)/28*M+(t()-.5)*(M/28)*.45,x=.72+t()*.84,S=.012+t()*.035;n.set(S,.03+t()*.07,.03+t()*.12),r.setMatrixAt(d,xt(s-S/2,x,C,n))}r.instanceMatrix.needsUpdate=!0,this.flangeGroup.add(r);const h=new He(.5,.5,1,8).rotateZ(Math.PI/2),u=new mt(h,this.materials.bright,64);for(let d=0;d<64;d++){const A=d/64*M;u.setMatrixAt(d,xt(e-.14,1.73,A,n.set(.03,.03,.03)))}u.instanceMatrix.needsUpdate=!0,this.flangeGroup.add(u);const l=132,f=new mt(i,this.materials.light,l),c=new Float32Array(l),m=new Float32Array(l),p=[],y=[.8,.98,1.2,1.44];for(let d=0;d<l;d++){const C=(Math.floor(t()*28)+.5)/28*M+(t()-.5)*.06,x=y[d%y.length]+(t()-.5)*.04;f.setMatrixAt(d,xt(s-.004,x,C,n.set(.01,.035+t()*.05,.016))),c[d]=t()<.18?0:.5+t()*1.5,m[d]=.3+t()*2.5,p.push(t()<.22?new U(.5,1.5,2.4):new U(3,1.55,.55)),f.setColorAt(d,p[d])}f.instanceMatrix.needsUpdate=!0,this.flangeGroup.add(f),this.windows={mesh:f,base:c,rate:m,colors:p}}addChase(t,e,s,i,a,r,n,h){const u=new mt(new qt(1,1,1),this.materials.light,i),l=new v(.03,.045,.012);for(let f=0;f<i;f++)u.setMatrixAt(f,xt(e,s,f/i*M,l)),u.setColorAt(f,a);u.instanceMatrix.needsUpdate=!0,t.add(u),this.chase.push({mesh:u,count:i,color:a,speed:r,waves:n,offset:h})}addParts(t,e){Object.keys(e).forEach(s=>{const i=e[s];if(!i.length)return;const a=Ve(i,!1);if(i.forEach(n=>n.dispose()),!a)return;const r=new W(a,this.materials[s]);t.add(r)})}addLights(){const t=[[T+.35,16754784,30],[Ht,16765608,36],[(j+V)/2,16763032,20],[$-.35,16769732,16]];for(const[e,s,i]of t){const a=new Xe(s,i,0,2);a.position.set(e,0,0),this.group.add(a),this.lights.push({light:a,base:i})}}update(t,e,s,i){this.mouthGroup.rotation.x+=e*.07*i,this.barrelGroup.rotation.x-=e*.11*i,this.flangeGroup.rotation.x+=e*.04*i;const a=1+Math.sin(t*9.1)*.025+Math.sin(t*23.7)*.015;for(const{light:n,base:h}of this.lights)n.intensity=h*s*a;this.glowMats[0].color.copy(re).multiplyScalar(Math.max(.04,s)),this.glowMats[1].color.copy(ne).multiplyScalar(Math.max(.04,s));for(const n of this.chase){for(let h=0;h<n.count;h++){const u=h/n.count*n.waves-t*n.speed+n.offset,l=Math.pow(.5+.5*Math.cos(u*M),14);this.tmpColor.copy(n.color).multiplyScalar((.1+l*1.6)*s),n.mesh.setColorAt(h,this.tmpColor)}n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)}const r=this.windows;for(let n=0;n<r.base.length;n++){const h=.72+.28*Math.sin(t*r.rate[n]+n*1.7);this.tmpColor.copy(r.colors[n]).multiplyScalar(r.base[n]*h*s),r.mesh.setColorAt(n,this.tmpColor)}r.mesh.instanceColor&&(r.mesh.instanceColor.needsUpdate=!0)}dispose(){this.group.traverse(t=>{t instanceof W&&t.geometry.dispose()}),Object.values(this.materials).forEach(t=>t.dispose())}}const Zs=`
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,qs=`
${st}
uniform float uTime;
uniform float uFlow;
uniform float uIntensity;
varying vec3 vWorld;
varying vec3 vNormalW;
${ot}
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = abs(dot(normalize(vNormalW), V));
  float fres = pow(1.0 - ndv, 2.5);
  float x = vWorld.x;
  vec2 around = normalize(vWorld.yz + 1e-5);
  float t = uTime * uFlow;
  float n = snoise(vec3(x * 2.2 - t * 2.8, around * 1.4 + vec2(0.0, t * 0.15)));
  float n2 = snoise(vec3(x * 5.5 - t * 5.2, around * 3.1 - vec2(t * 0.2, 0.0)));
  float streak = smoothstep(0.1, 0.95, n * 0.65 + n2 * 0.35);
  float axial = smoothstep(X_MOUTH - 0.3, X_MOUTH + 0.9, x) * (1.0 - smoothstep(X_FLANGE + 0.1, X_FLANGE + 1.3, x));
  float throat = exp(-sq((x - CORE_X) / 1.3));
  vec3 col = mix(vec3(1.0, 0.42, 0.11), vec3(1.0, 0.86, 0.66), clamp(streak * 0.6 + throat * 0.45, 0.0, 1.0));
  float I = (0.09 + fres * 0.38 + streak * 0.32) * axial * (0.55 + throat * 1.4) * uIntensity;
  gl_FragColor = vec4(col * I, 1.0);
}
`,Ys=`
uniform float uSize;
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mv;
}
`,It=`
uniform vec3 uColor;
uniform float uIntensity;
uniform float uFalloff;
uniform float uStretch;
varying vec2 vUv;
void main() {
  vec2 p = vUv * vec2(1.0, uStretch);
  float r2 = dot(p, p);
  float g = max(exp(-r2 * uFalloff) - exp(-uFalloff), 0.0);
  gl_FragColor = vec4(uColor * g * uIntensity, 1.0);
}
`,$s=`
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
${ot}
void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  vec2 d = vUv / max(r, 1e-4);
  float n = snoise(vec3(d * 2.3, r * 3.2 + uTime * 0.85));
  float n2 = snoise(vec3(d * 5.2 + 3.7, r * 6.5 + uTime * 1.55));
  float flame = smoothstep(-0.05, 0.95, n * 0.68 + n2 * 0.32);
  float fall = exp(-r * 3.4) * smoothstep(1.0, 0.5, r);
  vec3 col = mix(vec3(1.0, 0.3, 0.06), vec3(1.0, 0.74, 0.38), flame);
  gl_FragColor = vec4(col * flame * fall * uIntensity, 1.0);
}
`;class Qs{constructor(t){this.group=new rt,this.corePosition=new v(Ht,0,0),this.sprites=[];const e=[],s=T-.2,i=$+1.4;for(let u=0;u<=140;u++){const l=s+(i-s)*u/140,f=Y(T,j,l),c=(Nt+(xe-Nt)*f)*1.22+.02;e.push(new b(c,l))}const a=new We(e,96).rotateZ(-Math.PI/2);this.plasma=new B({uniforms:{uTime:t.uTime,uFlow:t.uFlow,uIntensity:{value:1}},vertexShader:Zs,fragmentShader:qs,transparent:!0,depthWrite:!1,side:fe,blending:q});const r=new W(a,this.plasma);r.renderOrder=1,this.group.add(r);const n=new ce(1,1),h=(u,l,f,c,m,p=!0)=>{const y={uSize:{value:f},uIntensity:{value:c},...m},d=new B({uniforms:y,vertexShader:Ys,fragmentShader:u,transparent:!0,depthWrite:!1,depthTest:p,blending:q}),A=new W(n,d);A.position.copy(l),A.frustumCulled=!1,A.renderOrder=5,this.group.add(A),this.sprites.push({uniforms:y,base:c})};h(It,this.corePosition,2.4,4.5,{uColor:{value:new U(1,.8,.6)},uFalloff:{value:9},uStretch:{value:1}}),h(It,this.corePosition,11,.35,{uColor:{value:new U(1,.55,.25)},uFalloff:{value:4},uStretch:{value:1.25}},!1),h(It,this.corePosition,9,1.4,{uColor:{value:new U(1,.82,.68)},uFalloff:{value:6},uStretch:{value:26}},!1),h($s,new v(T+.55,0,0),5.2,1.6,{uTime:t.uTime})}update(t,e,s,i,a=1){const r=1+Math.sin(i*1.3)*.05+Math.sin(i*3.7)*.025,n=t*e*r;this.plasma.uniforms.uIntensity.value=n*(1+s*1.5),this.sprites.forEach((h,u)=>{const l=u===0?1+s*2.5:1+s;h.uniforms.uIntensity.value=h.base*n*l*(u===2?a:1)})}dispose(){this.group.traverse(t=>{t instanceof W&&(t.geometry.dispose(),t.material.dispose())})}}const Js=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ti=`
uniform sampler2D tInput;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 tap(vec2 o, inout float wsum) {
  vec3 c = min(texture2D(tInput, vUv + o * uTexel).rgb, vec3(80.0));
  float w = 1.0 / (1.0 + max(max(c.r, c.g), c.b));
  wsum += w;
  return c * w;
}
void main() {
  float wsum = 0.0;
  vec3 c = tap(vec2(-1.0, -1.0), wsum) + tap(vec2(1.0, -1.0), wsum) + tap(vec2(-1.0, 1.0), wsum) + tap(vec2(1.0, 1.0), wsum);
  c /= wsum;
  float l = max(max(c.r, c.g), c.b);
  float soft = clamp(l - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float w = max(soft, l - uThreshold) / max(l, 1e-4);
  gl_FragColor = vec4(c * w, 1.0);
}
`,ei=`
uniform sampler2D tInput;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 s(float x, float y) { return texture2D(tInput, vUv + vec2(x, y) * uTexel).rgb; }
void main() {
  vec3 a = s(-2.0, 2.0), b = s(0.0, 2.0), c = s(2.0, 2.0);
  vec3 d = s(-2.0, 0.0), e = s(0.0, 0.0), f = s(2.0, 0.0);
  vec3 g = s(-2.0, -2.0), h = s(0.0, -2.0), i = s(2.0, -2.0);
  vec3 j = s(-1.0, 1.0), k = s(1.0, 1.0), l = s(-1.0, -1.0), m = s(1.0, -1.0);
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}
`,si=`
uniform sampler2D tInput;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
vec3 s(float x, float y) { return texture2D(tInput, vUv + vec2(x, y) * uTexel).rgb; }
void main() {
  vec3 col = s(-1.0, 1.0) + s(0.0, 1.0) * 2.0 + s(1.0, 1.0)
           + s(-1.0, 0.0) * 2.0 + s(0.0, 0.0) * 4.0 + s(1.0, 0.0) * 2.0
           + s(-1.0, -1.0) + s(0.0, -1.0) * 2.0 + s(1.0, -1.0);
  gl_FragColor = vec4(col / 16.0 * uWeight, 1.0);
}
`,ii=`
uniform sampler2D tInput;
uniform vec2 uLight;
uniform float uAspect;
uniform float uDensity;
uniform float uDecay;
uniform float uWeight;
uniform float uMaskRadius;
varying vec2 vUv;
#define SAMPLES 48
void main() {
  vec2 uv = vUv;
  vec2 delta = (uv - uLight) * uDensity / float(SAMPLES);
  float illum = 1.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < SAMPLES; i++) {
    uv -= delta;
    vec2 d = (uv - uLight) * vec2(uAspect, 1.0);
    float mask = exp(-dot(d, d) / (uMaskRadius * uMaskRadius));
    acc += texture2D(tInput, uv).rgb * mask * illum;
    illum *= uDecay;
  }
  gl_FragColor = vec4(acc * uWeight, 1.0);
}
`,oi=`
uniform sampler2D tInput;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  for (int i = -7; i <= 7; i++) {
    float w = exp(-float(i * i) / 20.0);
    acc += texture2D(tInput, vUv + uStep * float(i)).rgb * w;
    wsum += w;
  }
  gl_FragColor = vec4(acc / wsum, 1.0);
}
`,ai=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tRays;
uniform sampler2D tStreak;
uniform vec2 uLight;
uniform float uLightVis;
uniform float uAspect;
uniform float uTime;
uniform float uExposure;
uniform float uBloom;
uniform float uRays;
uniform float uStreak;
uniform float uGhosts;
uniform float uGrain;
uniform float uAberration;
uniform float uVignette;
uniform float uFade;
varying vec2 vUv;
#define sq(x) ((x) * (x))

const mat3 ACESInputMat = mat3(
  vec3(0.59719, 0.07600, 0.02840),
  vec3(0.35458, 0.90834, 0.13383),
  vec3(0.04823, 0.01566, 0.83777)
);
const mat3 ACESOutputMat = mat3(
  vec3(1.60475, -0.10208, -0.00327),
  vec3(-0.53108, 1.10813, -0.07276),
  vec3(-0.07367, -0.00605, 1.07602)
);
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 acesFitted(vec3 c) {
  c = ACESInputMat * c;
  c = RRTAndODTFit(c);
  c = ACESOutputMat * c;
  return clamp(c, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 ghost(vec2 uv, vec2 center, float radius, vec3 tint) {
  vec2 d = (uv - center) * vec2(uAspect, 1.0);
  float r = length(d) / radius;
  float disc = smoothstep(1.0, 0.7, r);
  float rim = smoothstep(1.0, 0.9, r) - smoothstep(0.9, 0.75, r);
  return tint * (disc * 0.3 + rim * 0.7);
}

void main() {
  vec2 uv = vUv;
  vec2 dc = uv - 0.5;
  float r2 = dot(dc, dc);
  vec2 off = dc * r2 * uAberration;
  vec3 col = vec3(
    texture2D(tScene, uv - off).r,
    texture2D(tScene, uv).g,
    texture2D(tScene, uv + off).b
  );

  vec3 bloom = vec3(
    texture2D(tBloom, uv - off * 2.0).r,
    texture2D(tBloom, uv).g,
    texture2D(tBloom, uv + off * 2.0).b
  );
  col += bloom * uBloom;
  col += texture2D(tRays, uv).rgb * uRays * vec3(1.0, 0.76, 0.52);
  col += texture2D(tStreak, uv).rgb * uStreak * vec3(0.92, 0.94, 1.1);

  // lens ghosts mirrored through the frame centre + a chromatic halo
  vec2 axis = vec2(0.5) - uLight;
  vec3 g = vec3(0.0);
  g += ghost(uv, uLight + axis * 0.42, 0.022, vec3(0.3, 0.55, 1.0));
  g += ghost(uv, uLight + axis * 0.86, 0.05, vec3(1.0, 0.58, 0.28)) * 0.6;
  g += ghost(uv, uLight + axis * 1.34, 0.016, vec3(0.55, 1.0, 0.6));
  g += ghost(uv, uLight + axis * 1.72, 0.095, vec3(0.6, 0.35, 1.0)) * 0.45;
  vec2 hd = (uv - uLight) * vec2(uAspect, 1.0);
  float hr = length(hd);
  vec3 halo = vec3(
    exp(-sq((hr - 0.220) / 0.014)),
    exp(-sq((hr - 0.229) / 0.014)),
    exp(-sq((hr - 0.238) / 0.014))
  );
  g += halo * 0.12 * smoothstep(-0.05, 0.25, hd.x);
  col += g * 0.3 * uGhosts * uLightVis;

  col *= uExposure * uFade;
  col = acesFitted(col);
  col = toSRGB(col);

  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col * vec3(0.93, 0.98, 1.07), col * vec3(1.04, 1.0, 0.95), smoothstep(0.12, 0.7, l));

  float vig = smoothstep(1.25, 0.3, length(dc * vec2(1.0, 0.85)) * 1.55);
  col *= mix(1.0 - uVignette, 1.0, vig);

  float n = hash12(gl_FragCoord.xy + fract(uTime * 13.7) * 431.0) + hash12(gl_FragCoord.xy * 1.31 + fract(uTime * 7.3) * 197.0) - 1.0;
  col += n * uGrain * (1.0 - l * 0.6);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,zt=6,at=()=>new Tt(1,1,{type:ct,depthBuffer:!1,stencilBuffer:!1,minFilter:lt,magFilter:lt}),Q=(o,t,e=he)=>new B({uniforms:t,vertexShader:Js,fragmentShader:o,depthTest:!1,depthWrite:!1,blending:e});class ri extends ft{constructor(t,e){super(),this.divisor=e,this.lightUv=new b(.5,.5),this.lightVisibility=1,this.fade=1,this.time=0,this.streakScale=1,this.mips=Array.from({length:zt},at),this.rtRaysA=at(),this.rtRaysB=at(),this.rtStreakA=at(),this.rtStreakB=at(),this.quad=new de,this.aspect=1,this.size=new b(1,1),this.settings=t,this.prefilterMat=Q(ti,{tInput:{value:null},uTexel:{value:new b},uThreshold:{value:1},uKnee:{value:.5}}),this.downMat=Q(ei,{tInput:{value:null},uTexel:{value:new b}}),this.upMat=Q(si,{tInput:{value:null},uTexel:{value:new b},uWeight:{value:1}},q),this.raysMat=Q(ii,{tInput:{value:null},uLight:{value:this.lightUv},uAspect:{value:1},uDensity:{value:.95},uDecay:{value:.958},uWeight:{value:.05},uMaskRadius:{value:.32}}),this.streakMat=Q(oi,{tInput:{value:null},uStep:{value:new b}}),this.compositeMat=Q(ai,{tScene:{value:null},tBloom:{value:this.mips[0].texture},tRays:{value:this.rtRaysB.texture},tStreak:{value:this.rtStreakA.texture},uLight:{value:this.lightUv},uLightVis:{value:1},uAspect:{value:1},uTime:{value:0},uExposure:{value:1},uBloom:{value:.2},uRays:{value:1},uStreak:{value:1},uGhosts:{value:1},uGrain:{value:.04},uAberration:{value:.02},uVignette:{value:.4},uFade:{value:1}})}setSize(t,e){this.size.set(t,e);let s=t,i=e;for(const n of this.mips)s=Math.max(1,Math.round(s/2)),i=Math.max(1,Math.round(i/2)),n.setSize(s,i);const a=Math.max(1,Math.round(t/this.divisor)),r=Math.max(1,Math.round(e/this.divisor));this.rtRaysA.setSize(a,r),this.rtRaysB.setSize(a,r),this.rtStreakA.setSize(a,Math.max(1,Math.round(e/(this.divisor+2)))),this.rtStreakB.setSize(a,Math.max(1,Math.round(e/(this.divisor+2)))),this.aspect=t/Math.max(1,e)}draw(t,e,s){this.quad.material=e,t.setRenderTarget(s),this.quad.render(t)}render(t,e,s){const i=this.settings,a=t.autoClear;t.autoClear=!1;const r=this.prefilterMat.uniforms;r.tInput.value=s.texture,r.uTexel.value.set(1/this.size.x,1/this.size.y),r.uThreshold.value=i.bloomThreshold,r.uKnee.value=Math.max(.05,i.bloomThreshold*.5),this.draw(t,this.prefilterMat,this.mips[0]);const n=this.downMat.uniforms;for(let m=1;m<zt;m++){const p=this.mips[m-1];n.tInput.value=p.texture,n.uTexel.value.set(1/p.width,1/p.height),this.draw(t,this.downMat,this.mips[m])}const h=this.raysMat.uniforms;h.uAspect.value=this.aspect,h.tInput.value=this.mips[1].texture,h.uDensity.value=.95,h.uDecay.value=.958,h.uWeight.value=.055,h.uMaskRadius.value=.26,this.draw(t,this.raysMat,this.rtRaysA),h.tInput.value=this.rtRaysA.texture,h.uDensity.value=.22,h.uDecay.value=.99,h.uWeight.value=1/36,h.uMaskRadius.value=10,this.draw(t,this.raysMat,this.rtRaysB);const u=this.streakMat.uniforms,l=1/this.rtStreakA.width;u.tInput.value=this.mips[1].texture,u.uStep.value.set(l*1.5,0),this.draw(t,this.streakMat,this.rtStreakA),u.tInput.value=this.rtStreakA.texture,u.uStep.value.set(l*6,0),this.draw(t,this.streakMat,this.rtStreakB),u.tInput.value=this.rtStreakB.texture,u.uStep.value.set(l*20,0),this.draw(t,this.streakMat,this.rtStreakA);const f=this.upMat.uniforms;f.uWeight.value=i.bloomRadius;for(let m=zt-1;m>0;m--){const p=this.mips[m];f.tInput.value=p.texture,f.uTexel.value.set(1/p.width,1/p.height),this.draw(t,this.upMat,this.mips[m-1])}const c=this.compositeMat.uniforms;c.tScene.value=s.texture,c.uLightVis.value=this.lightVisibility,c.uAspect.value=this.aspect,c.uTime.value=this.time,c.uExposure.value=i.exposure,c.uBloom.value=i.bloomStrength,c.uRays.value=i.rays,c.uStreak.value=i.streak*this.streakScale,c.uGhosts.value=i.ghosts,c.uGrain.value=i.grain,c.uAberration.value=i.aberration,c.uVignette.value=i.vignette,c.uFade.value=this.fade,this.draw(t,this.compositeMat,this.renderToScreen?null:e),t.autoClear=a}dispose(){[...this.mips,this.rtRaysA,this.rtRaysB,this.rtStreakA,this.rtStreakB].forEach(t=>t.dispose()),[this.prefilterMat,this.downMat,this.upMat,this.raysMat,this.streakMat,this.compositeMat].forEach(t=>t.dispose()),this.quad.dispose()}}const ni={exposure:1,bloomStrength:.2,bloomRadius:.85,bloomThreshold:1.5,rays:.42,streak:.4,ghosts:.6,grain:.04,aberration:.012,vignette:.42,aperture:.0032,threadIntensity:1,threadWidth:1,sparkIntensity:1.6,chaos:1,flow:1,spin:1,coreIntensity:1,hueShift:0,dust:1,embers:1,autoCamera:!0},R={fadeIn:1.4,revealStart:.25,mouthAt:2.9,flangeAt:3.45,endAt:4.6,settle:6},li=new b;function hi(o){return o<R.revealStart?bt-2:o<R.mouthAt?_t(bt-2,T,ee((o-R.revealStart)/(R.mouthAt-R.revealStart))):o<R.flangeAt?_t(T,$,(o-R.mouthAt)/(R.flangeAt-R.mouthAt)):o<R.endAt?_t($,ge+2,ee((o-R.flangeAt)/(R.endAt-R.flangeAt))):1e3}function ui(o){const t=Y(R.mouthAt-.2,R.flangeAt,o),e=Math.exp(-Math.pow((o-R.flangeAt-.15)/.35,2))*.9;return t+e}class ci{constructor(t,e,s,i){this.scene=new Gt,this.shared=ys(),this.orbit=null,this.raycaster=new Ae,this.projectedLight=new v,this.nativeDpr=1,this.time=0,this.introTime=0,this.last=0,this.dpr=1,this.width=1,this.height=1,this.spinAngle=0,this.surgeAt=-100,this.freeCamera=!1,this.fromOrbit=new wt,this.returnTime=1,this.pointer={ndc:new b(0,0),smooth:new b(0,0),parallax:new b(0,0),inside:!1,lastMove:-10,force:0},this.perf={elapsed:0,frames:0,warmup:5},this.lastDrop=0,this.profile=Pt[s],this.settings={...ni},this.renderer=new Ee({canvas:t,context:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Pe,this.renderer.setClearColor(0,1),this.width=i.width,this.height=i.height,this.nativeDpr=i.ratio,this.dpr=this.pixelRatio(),this.renderer.setSize(Math.floor(this.width*this.dpr),Math.floor(this.height*this.dpr),!1),this.camera=new Ce(33,this.width/this.height,.1,400),this.palette=Ts(),this.nebula=Rs(this.renderer,s==="low"?256:512),this.scene.background=this.nebula.background,this.scene.backgroundIntensity=1,this.scene.environment=this.nebula.environment,this.scene.environmentIntensity=1.1,this.field=new Us(this.renderer,{count:this.profile.threads,heroes:this.profile.heroes,samples:this.profile.samples},this.shared),this.ribbons=new Gs(this.field,this.shared,this.palette),this.sparks=new Xs(this.field,this.profile.sparks,this.shared,this.palette),this.structure=new Ks,this.core=new Qs(this.shared),this.stars=new Es(this.profile.stars,this.shared),this.dust=new Cs(this.profile.dust,this.shared),this.embers=new ks(this.profile.embers,this.shared);const a=new De(5982878,2363914,.55),r=new Mt(9403391,.9);r.position.set(-6,5,-8);const n=new Mt(16747098,.55);n.position.set(-8,1,5);const h=new Mt(7321343,.35);h.position.set(8,-3,4),this.scene.add(a,r,n,h,this.stars.points,this.structure.group,this.core.group,this.ribbons.mesh,this.sparks.points,this.dust.points,this.embers.points);const u=new Tt(t.width,t.height,{type:ct,samples:t.width*t.height>42e5?0:this.dpr>=1.75?Math.min(2,this.profile.msaa):this.profile.msaa});this.composer=new ps(this.renderer,u),this.composer.addPass(new ms(this.scene,this.camera)),this.cinematic=new ri(this.settings,s==="high"?4:6),this.composer.addPass(this.cinematic),this.stats={fps:60,dpr:this.dpr,quality:s,threads:this.field.count},this.shared.uResolution.value.set(t.width,t.height),this.shared.uPixelRatio.value=this.dpr,this.introTime=R.settle,this.updateCamera(0,0)}surge(){this.surgeAt=this.time}replayIntro(){this.introTime=0,this.surgeAt=-100}setOrbit(t){if(this.freeCamera=t,this.orbit=t?new $e(this.camera):null,!this.orbit){this.fromOrbit.copy(this.camera.quaternion),this.returnTime=0;return}this.orbit.enableDamping=!0,this.orbit.dampingFactor=.1,this.orbit.target.set(0,0,0),this.orbit.update()}drag(t,e){const s=2*Math.PI/Math.min(this.width,this.height);this.orbit?.rotateLeft(t*s),this.orbit?.rotateUp(e*s)}point(t,e,s){this.pointer.inside=s,s&&(this.pointer.ndc.set(t*2-1,1-e*2),this.pointer.lastMove=this.time)}dispose(){this.field.dispose(),this.ribbons.dispose(),this.sparks.dispose(),this.structure.dispose(),this.core.dispose(),this.cinematic.dispose(),this.composer.dispose(),this.nebula.dispose(),this.palette.dispose();for(const t of[this.stars.points,this.dust.points,this.embers.points])t.geometry.dispose(),t.material.dispose();this.renderer.dispose()}frame(t){const e=this.settings;this.time+=t,this.introTime+=t;const s=this.time,i=this.introTime,a=s-this.surgeAt,r=bt+a*9.5,n=Math.exp(-Math.pow((r-T-1.5)/2.4,2))*(a<5?1:0)+Math.exp(-Math.pow((i-R.flangeAt-.1)/.45,2))*.6,h=ui(i),u=this.shared;u.uTime.value=s,u.uFlow.value=e.flow,u.uReveal.value=hi(i),u.uSurge.value=Math.min(a,100),u.uIgnite.value=h,u.uHueShift.value=e.hueShift,u.uAperture.value=e.aperture;const l=this.pointer,f=s-l.lastMove,c=l.inside&&!this.freeCamera?f<1.4?1:.45:0;l.force+=(c-l.force)*Ct(c>l.force?6:2.2,t),l.smooth.lerp(l.ndc,Ct(10,t)),l.parallax.lerp(l.inside?l.ndc:li,Ct(1.6,t)),this.updateCamera(s,t),this.raycaster.setFromCamera(l.smooth,this.camera);const m=this.field.uniforms;m.uRayOrigin.value.copy(this.raycaster.ray.origin),m.uRayDir.value.copy(this.raycaster.ray.direction),m.uPointer.value=l.force,m.uChaos.value=e.chaos,this.spinAngle+=t*.16*e.spin*e.flow,m.uSpin.value=this.spinAngle,this.field.compute(this.renderer),this.ribbons.uniforms.uIntensity.value=e.threadIntensity*Math.pow(3800/this.stats.threads,.34);const p=ht(Math.max(this.width,this.height)/1620,.52,1);this.ribbons.uniforms.uWidth.value=e.threadWidth*p,this.sparks.uniforms.uIntensity.value=e.sparkIntensity,this.dust.uniforms.uIntensity.value=e.dust,this.embers.uniforms.uIntensity.value=e.embers*(1+n*1.5),this.embers.uniforms.uBurst.value=n,this.structure.update(s,t,Math.max(.03,h)*(1+n*.6),e.spin);const y=this.width/this.height<=.8;this.core.update(h,e.coreIntensity,n,s,y?.25:1),this.updateLightScreenPosition(),this.cinematic.time=s,this.cinematic.streakScale=y?.18:1,this.cinematic.fade=Y(0,R.fadeIn,i)*.85+.15*Math.min(1,i*4),this.composer.render(t)}updateCamera(t,e){if(this.orbit)this.orbit.update();else if(this.rigCamera(t),this.returnTime<1){this.returnTime=Math.min(1,this.returnTime+e/.65);const s=1-te(this.returnTime),i=this.camera;i.quaternion.slerp(this.fromOrbit,s);const a=i.position.length();i.position.set(0,0,a).applyQuaternion(i.quaternion)}this.shared.uFocus.value=this.camera.position.distanceTo(this.core.corePosition)}rigCamera(t){const e=this.introTime,s=this.width/this.height,i=s<=.8;this.camera.up.set(i?1:0,i?0:1,0);const a=i?1.3:ht(1.65/s,1,1.7),r=te(e/R.settle),n=17*a*_t(1.3,1,r)*(1+Math.sin(t*.031)*.015),h=this.settings.autoCamera?1:0,u=this.pointer.parallax,l=Lt.degToRad(11+Math.sin(t*.05)*3*h+u.x*6),f=Lt.degToRad(5+Math.sin(t*.037+1.2)*1.4*h+u.y*3.5+(1-r)*3),c=i?.1:.15-(a-1)*.6,m=i?0:-.12;this.camera.position.set(c+Math.sin(l)*Math.cos(f)*n,m+Math.sin(f)*n,Math.cos(l)*Math.cos(f)*n),this.camera.lookAt(c+u.x*.25,m+u.y*.15,0)}updateLightScreenPosition(){const t=this.projectedLight.copy(this.core.corePosition).project(this.camera);this.cinematic.lightUv.set(t.x*.5+.5,t.y*.5+.5);const e=t.z<1?1:0,s=Y(-.1,.12,this.cinematic.lightUv.x)*Y(1.1,.88,this.cinematic.lightUv.x)*Y(-.1,.12,this.cinematic.lightUv.y)*Y(1.1,.88,this.cinematic.lightUv.y);this.cinematic.lightVisibility=e*s*Math.min(1.5,this.shared.uIgnite.value)}pixelRatio(){const t=this.profile===Pt.high?8294400:this.profile===Pt.medium?23e5:11e5;return Math.min(this.nativeDpr,this.profile.maxDpr,Math.sqrt(t/(this.width*this.height)))}resize(t){if(t.width===this.width&&t.height===this.height&&t.ratio===this.nativeDpr)return;const e=this.dpr/this.pixelRatio();this.width=t.width,this.height=t.height,this.nativeDpr=t.ratio,this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix(),this.applyPixelRatio(this.pixelRatio()*e)}applyPixelRatio(t){this.dpr=this.stats.dpr=t;const e=Math.max(1,Math.floor(this.width*t)),s=Math.max(1,Math.floor(this.height*t));this.renderer.setSize(e,s,!1),this.composer.setSize(e,s),this.shared.uPixelRatio.value=t,this.shared.uResolution.value.set(e,s),this.resetTiming()}resetTiming(){this.perf.frames=this.perf.elapsed=0,this.perf.warmup=5}setDensity(t){this.stats.threads=t,this.field.target.scissorTest=t!==this.field.count,this.field.target.scissor.set(0,0,this.field.samples,t),this.ribbons.mesh.geometry.instanceCount=t,this.sparks.points.material.uniforms.uActiveThreads.value=t}measure(t){const e=this.perf;if(e.warmup>0){e.warmup--;return}if(e.frames++,e.elapsed+=t,e.elapsed<1.25||e.frames<5)return;const s=this.stats.fps=e.frames/e.elapsed;e.frames=e.elapsed=0;const i=Math.max(640,this.field.heroes*2),a=this.pixelRatio(),r=Math.min(a,Math.max(.8,a*.65));s<47?(this.stats.threads>i?this.setDensity(Math.max(i,Math.floor(this.stats.threads*(s<30?.54:.78)))):this.dpr>r&&this.applyPixelRatio(Math.max(r,this.dpr*.86)),this.lastDrop=this.time):s>57&&this.time-this.lastDrop>10&&(this.dpr<a?this.applyPixelRatio(Math.min(a,this.dpr+.12)):this.stats.threads<this.field.count&&this.setDensity(Math.min(this.field.count,this.stats.threads+160)),this.lastDrop=this.time)}}function pi(o){let t,e,s=null,i=0,a=0,r=0,n=!1,h=0,u=0,l=!0,f=!1;function c(d=0){r=Math.max(r,d),l&&t&&!i&&(!f||r>0||!n)&&(i=requestAnimationFrame(p))}function m(){cancelAnimationFrame(i),a=i=0,t?.resetTiming()}function p(d){if(i=0,!t||!l||e.isContextLost())return;if(s){if(e.clientWaitSync(s,0,0)===e.TIMEOUT_EXPIRED){c();return}e.deleteSync(s),s=null}!n&&a&&(n=!0,o("ready"),a=0);const A=a?(d-a)/1e3:0,C=Math.min(.1,Math.max(A,0));A>0&&t.measure(A),(h||u)&&(t.drag(h,u),h=u=0),t.frame(C),a=d,s=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),r=Math.max(0,r-C),c(),i||(a=0)}function y({canvas:d,size:A,coarse:C,reduced:x}){f=x;const S=d.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!S||!S.getExtension("EXT_color_buffer_float")){o("fallback");return}e=S;const H=/Firefox/.test(navigator.userAgent)?null:e.getExtension("WEBGL_debug_renderer_info"),P=String(H?e.getParameter(H.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER));if(/swiftshader|llvmpipe|software|basic render/i.test(P)){o("fallback");return}const L=!("OffscreenCanvas"in self)||(navigator.hardwareConcurrency||4)<8||/Intel|Mali|Adreno/i.test(P),O=C?L?"low":"medium":L?"medium":"high";d.addEventListener("webglcontextlost",D=>{D.preventDefault(),m(),o("lost")}),d.addEventListener("webglcontextrestored",()=>o("restore")),t=new ci(d,e,O,A),c()}return d=>{if(d.type==="init"){y(d);return}if(t)switch(d.type){case"active":l=d.value,l?c():m();break;case"reduce":f=d.value,r=0,f&&n?m():c();break;case"point":f||t.point(d.x,d.y,d.inside);break;case"drag":h+=d.x,u+=d.y,c(.55);break;case"resize":t.resize(d.size),c(.01);break;case"pulse":t.surge(),c(4.4);break;case"replay":t.replayIntro(),c(6.1);break;case"orbit":t.setOrbit(d.value),c(d.value?.05:.68);break;case"dispose":m(),s&&e.deleteSync(s),t.dispose(),t=void 0;break}}}export{pi as createRenderer};

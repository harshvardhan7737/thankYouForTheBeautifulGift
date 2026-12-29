var gx=0,f0=1,_x=2;var Mo=1,xx=2,Va=3,Us=0,$n=1,vn=2,lr=0,za=1,Zn=2,d0=3,p0=4,yx=5;var So=100,vx=101,Mx=102,Sx=103,bx=104,Tx=200,Ex=201,wx=202,Ax=203,m0=204,g0=205,Rx=206,Cx=207,Px=208,Ix=209,Dx=210,Lx=211,Nx=212,Fx=213,Ox=214,wh=0,Ah=1,Rh=2,ba=3,Ch=4,Ph=5,Ih=6,Dh=7,af=0,Ux=1,Bx=2,Bs=0,Ic=1,Dc=2,Lc=3,bo=4,Nc=5,Fc=6,Oc=7,t0="attached",Hx="detached",_0=300,cr=301,Ur=302,Uc=303,Bc=304,xs=1e3,Ns=1001,Lh=1002,yn=1003,lf=1004;var x0=1005;var Mi=1006,kx=1007;var To=1008;var Ri=1009,y0=1010,v0=1011,Ga=1012,cf=1013,Ts=1014,Ci=1015,zn=1016,uf=1017,hf=1018,Eo=1020,M0=35902,S0=35899,b0=1021,T0=1022,os=1023,Os=1026,Hs=1027,ff=1028,df=1029,Br=1030,pf=1031;var mf=1033,Hc=33776,kc=33777,Vc=33778,zc=33779,gf=35840,_f=35841,xf=35842,yf=35843,vf=36196,Mf=37492,Sf=37496,bf=37488,Tf=37489,Gc=37490,Ef=37491,wf=37808,Af=37809,Rf=37810,Cf=37811,Pf=37812,If=37813,Df=37814,Lf=37815,Nf=37816,Ff=37817,Of=37818,Uf=37819,Bf=37820,Hf=37821,kf=36492,Vf=36494,zf=36495,Gf=36283,Wf=36284,Wc=36285,Xf=36286,Vx=2200,zx=2201,Gx=2202,Zl=2300,Nh=2301,Th=2302,n0=2303,uo=2400,ho=2401,Kl=2402,qf=2500,Wx=2501;var Xx=3200;var Xc=0,qx=1,ur="",an="srgb",$l="srgb-linear",Jl="linear",Gt="srgb";var Eh=7680;var Yx=519,Zx=512,Kx=513,$x=514,E0=515,Jx=516,Qx=517,w0=518,A0=519,R0=35044;var C0="300 es",ts=2e3,Ta=2001;function ub(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var hb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hb.Float16Array=Float16Array);function fb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ql(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jx(){let i=Ql("canvas");return i.style.display="block",i}var M_={},Ea=null;function jl(...i){let e="THREE."+i.shift();Ea?Ea("log",e,...i):console.log(e,...i)}function ey(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function yt(...i){i=ey(i);let e="THREE."+i.shift();if(Ea)Ea("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function vt(...i){i=ey(i);let e="THREE."+i.shift();if(Ea)Ea("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ns(...i){let e=i.join(" ");e in M_||(M_[e]=!0,yt(...i))}function ty(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ny={[wh]:wh,[Rh]:Ih,[Ch]:Ch,[ba]:Ph,[Ah]:Ah,[Ih]:Rh,[Dh]:Dh,[Ph]:ba},ys=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tp=Math.PI/180,Fh=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function db(i,e){return(i%e+e)%e}function Ep(i,e,t){return(1-t)*i+t*e}function Yf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iy(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sy(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var F0=class F0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};F0.prototype.isVector2=!0;var Re=F0,ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||l!==h||c!==d||u!==m){let p=l*h+c*d+u*m+f*x;p<0&&(h=-h,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+h*a,c=c*g+d*a,u=u*g+m*a,f=f*g+x*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+m*a,f=f*g+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-a*d,e[t+2]=c*m+u*d+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O0=class O0{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(S_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(S_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wp.copy(this).projectOnVector(e),this.sub(wp)}reflect(e){return this.sub(wp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};O0.prototype.isVector3=!0;var L=O0,wp=new L,S_=new ln,U0=class U0{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],b=s[4],S=s[7],w=s[2],E=s[5],_=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*p+a*b+l*E,r[6]=o*g+a*S+l*_,r[1]=c*x+u*v+f*w,r[4]=c*p+u*b+f*E,r[7]=c*g+u*S+f*_,r[2]=h*x+d*v+m*w,r[5]=h*p+d*b+m*E,r[8]=h*g+d*S+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ap.makeScale(e,t)),this}rotate(e){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ap.makeRotation(-e)),this}translate(e,t){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ap.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};U0.prototype.isMatrix3=!0;var St=U0,Ap=new St,b_=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T_=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pb(){let i={enabled:!0,workingColorSpace:$l,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Sa(s.r),s.g=Sa(s.g),s.b=Sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ur?Jl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$l]:{primaries:e,whitePoint:n,transfer:Jl,toXYZ:b_,fromXYZ:T_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:b_,fromXYZ:T_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var It=pb();function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ra,Oh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ra===void 0&&(ra=Ql("canvas")),ra.width=e.width,ra.height=e.height;let s=ra.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ra}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ql("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(sr(t[n]/255)*255):t[n]=sr(t[n]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mb=0,wa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rp(s[o].image)):r.push(Rp(s[o]))}else r=Rp(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var gb=0,Cp=new L,Si=class i extends ys{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ns,s=Ns,r=Mi,o=To,a=os,l=Ri,c=i.DEFAULT_ANISOTROPY,u=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=ks(),this.name="",this.source=new wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cp).x}get height(){return this.source.getSize(Cp).y}get depth(){return this.source.getSize(Cp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Ns:e.x=e.x<0?0:1;break;case Lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Ns:e.y=e.y<0?0:1;break;case Lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=_0;Si.DEFAULT_ANISOTROPY=1;var B0=class B0{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(d+1)/2,w=(g+1)/2,E=(u+h)/4,_=(f+x)/4,M=(m+p)/4;return b>S&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=_/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};B0.prototype.isVector4=!0;var Wt=B0,Uh=class extends ys{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Si({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Uh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ec=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bh=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var of=class of{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,m,x,p)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new of().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/oa.setFromMatrixColumn(e,0).length(),r=1/oa.setFromMatrixColumn(e,1).length(),o=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,m=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,x=c*f;t[0]=h+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,m=a*u,x=a*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_b,e,xb)}lookAt(e,t,n){let s=this.elements;return Bi.subVectors(e,t),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),Er.crossVectors(n,Bi),Er.lengthSq()===0&&(Math.abs(n.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),Er.crossVectors(n,Bi)),Er.normalize(),Gu.crossVectors(Bi,Er),s[0]=Er.x,s[4]=Gu.x,s[8]=Bi.x,s[1]=Er.y,s[5]=Gu.y,s[9]=Bi.y,s[2]=Er.z,s[6]=Gu.z,s[10]=Bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],b=n[7],S=n[11],w=n[15],E=s[0],_=s[4],M=s[8],R=s[12],A=s[1],P=s[5],D=s[9],I=s[13],F=s[2],H=s[6],G=s[10],U=s[14],X=s[3],V=s[7],ie=s[11],ve=s[15];return r[0]=o*E+a*A+l*F+c*X,r[4]=o*_+a*P+l*H+c*V,r[8]=o*M+a*D+l*G+c*ie,r[12]=o*R+a*I+l*U+c*ve,r[1]=u*E+f*A+h*F+d*X,r[5]=u*_+f*P+h*H+d*V,r[9]=u*M+f*D+h*G+d*ie,r[13]=u*R+f*I+h*U+d*ve,r[2]=m*E+x*A+p*F+g*X,r[6]=m*_+x*P+p*H+g*V,r[10]=m*M+x*D+p*G+g*ie,r[14]=m*R+x*I+p*U+g*ve,r[3]=v*E+b*A+S*F+w*X,r[7]=v*_+b*P+S*H+w*V,r[11]=v*M+b*D+S*G+w*ie,r[15]=v*R+b*I+S*U+w*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=l*d-c*h,b=a*d-c*f,S=a*h-l*f,w=o*d-c*u,E=o*h-l*u,_=o*f-a*u;return t*(x*v-p*b+g*S)-n*(m*v-p*w+g*E)+s*(m*b-x*w+g*_)-r*(m*S-x*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*a-n*o,b=t*l-s*o,S=t*c-r*o,w=n*l-s*a,E=n*c-r*a,_=s*c-r*l,M=u*x-f*m,R=u*p-h*m,A=u*g-d*m,P=f*p-h*x,D=f*g-d*x,I=h*g-d*p,F=v*I-b*D+S*P+w*A-E*R+_*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return e[0]=(a*I-l*D+c*P)*H,e[1]=(s*D-n*I-r*P)*H,e[2]=(x*_-p*E+g*w)*H,e[3]=(h*E-f*_-d*w)*H,e[4]=(l*A-o*I-c*R)*H,e[5]=(t*I-s*A+r*R)*H,e[6]=(p*S-m*_-g*b)*H,e[7]=(u*_-h*S+d*b)*H,e[8]=(o*D-a*A+c*M)*H,e[9]=(n*A-t*D-r*M)*H,e[10]=(m*E-x*S+g*v)*H,e[11]=(f*S-u*E-d*v)*H,e[12]=(a*R-o*P-l*M)*H,e[13]=(t*P-n*R+s*M)*H,e[14]=(x*b-m*w-p*v)*H,e[15]=(u*w-f*b+h*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,m=r*f,x=o*u,p=o*f,g=a*f,v=l*c,b=l*u,S=l*f,w=n.x,E=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(d+S)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(h+g))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(m+b)*_,s[9]=(p-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=oa.set(s[0],s[1],s[2]).length(),a=oa.set(s[4],s[5],s[6]).length(),l=oa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ps.copy(this);let c=1/o,u=1/a,f=1/l;return ps.elements[0]*=c,ps.elements[1]*=c,ps.elements[2]*=c,ps.elements[4]*=u,ps.elements[5]*=u,ps.elements[6]*=u,ps.elements[8]*=f,ps.elements[9]*=f,ps.elements[10]*=f,t.setFromRotationMatrix(ps),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ts,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ts)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ta)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ts,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ts)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ta)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};of.prototype.isMatrix4=!0;var bt=of,oa=new L,ps=new bt,_b=new L(0,0,0),xb=new L(1,1,1),Er=new L,Gu=new L,Bi=new L,E_=new bt,w_=new ln,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return E_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(E_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w_.setFromEuler(this),this.setFromQuaternion(w_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yb=0,A_=new L,aa=new ln,js=new bt,Wu=new L,Dl=new L,vb=new L,Mb=new ln,R_=new L(1,0,0),C_=new L(0,1,0),P_=new L(0,0,1),I_={type:"added"},Sb={type:"removed"},la={type:"childadded",child:null},Pp={type:"childremoved",child:null},Ip=!0,Dp=!0,Hn=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new wi,n=new ln,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new St}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Ip,this.matrixWorldAutoUpdate=Dp,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(R_,e)}rotateY(e){return this.rotateOnAxis(C_,e)}rotateZ(e){return this.rotateOnAxis(P_,e)}translateOnAxis(e,t){return A_.copy(e).applyQuaternion(this.quaternion),this.position.add(A_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(R_,e)}translateY(e){return this.translateOnAxis(C_,e)}translateZ(e){return this.translateOnAxis(P_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(js.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wu.copy(e):Wu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?js.lookAt(Dl,Wu,this.up):js.lookAt(Wu,Dl,this.up),this.quaternion.setFromRotationMatrix(js),s&&(js.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(js),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(I_),la.child=e,this.dispatchEvent(la),la.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sb),Pp.child=e,this.dispatchEvent(Pp),Pp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),js.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),js.multiply(e.parent.matrixWorld)),e.applyMatrix4(js),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(I_),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,e,vb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,Mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ns('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ip}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ns('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ip=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ns('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ns('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dp=e}};Hn.DEFAULT_UP=new L(0,1,0);var mt=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bb={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Lp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=It.workingColorSpace){if(e=db(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lp(o,r,e+1/3),this.g=Lp(o,r,e),this.b=Lp(o,r,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=ry[e.toLowerCase()];return n!==void 0?this.setHex(n,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return It.workingToColorSpace(li.copy(this),e),Math.round(Ct(li.r*255,0,255))*65536+Math.round(Ct(li.g*255,0,255))*256+Math.round(Ct(li.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(li.copy(this),t);let n=li.r,s=li.g,r=li.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=an){It.workingToColorSpace(li.copy(this),e);let t=li.r,n=li.g,s=li.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(ro),ms.s===0&&(ms.h=ro.h),ro.s===0&&(ro.h=ms.h);let n=Ep(ms.h,ro.h,t),s=Ep(ms.s,ro.s,t),r=Ep(ms.l,ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new nt;nt.NAMES=ry;var fo=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gs=new L,er=new L,Np=new L,tr=new L,ca=new L,ua=new L,D_=new L,Fp=new L,Op=new L,Up=new L,Bp=new Wt,Hp=new Wt,kp=new Wt,Ca=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gs.subVectors(e,t),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gs.subVectors(s,t),er.subVectors(n,t),Np.subVectors(e,t);let o=gs.dot(gs),a=gs.dot(er),l=gs.dot(Np),c=er.dot(er),u=er.dot(Np),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,tr.x),l.addScaledVector(o,tr.y),l.addScaledVector(a,tr.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bp.setScalar(0),Hp.setScalar(0),kp.setScalar(0),Bp.fromBufferAttribute(e,t),Hp.fromBufferAttribute(e,n),kp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bp,r.x),o.addScaledVector(Hp,r.y),o.addScaledVector(kp,r.z),o}static isFrontFacing(e,t,n,s){return gs.subVectors(n,t),er.subVectors(e,t),gs.cross(er).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gs.subVectors(this.c,this.b),er.subVectors(this.a,this.b),gs.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ca.subVectors(s,n),ua.subVectors(r,n),Fp.subVectors(e,n);let l=ca.dot(Fp),c=ua.dot(Fp);if(l<=0&&c<=0)return t.copy(n);Op.subVectors(e,s);let u=ca.dot(Op),f=ua.dot(Op);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ca,o);Up.subVectors(e,r);let d=ca.dot(Up),m=ua.dot(Up);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ua,a);let p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return D_.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(D_,a);let g=1/(p+x+h);return o=x*g,a=h*g,t.copy(n).addScaledVector(ca,o).addScaledVector(ua,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vs=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_s.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_s.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_s.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_s):_s.fromBufferAttribute(r,o),_s.applyMatrix4(e.matrixWorld),this.expandByPoint(_s);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xu.copy(n.boundingBox)),Xu.applyMatrix4(e.matrixWorld),this.union(Xu)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_s),_s.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ll),qu.subVectors(this.max,Ll),ha.subVectors(e.a,Ll),fa.subVectors(e.b,Ll),da.subVectors(e.c,Ll),!Vp(Tb,ha,fa,da,qu)))return!1;wr.subVectors(fa,ha),Ar.subVectors(da,fa),oo.subVectors(ha,da);let t=[0,-wr.z,wr.y,0,-Ar.z,Ar.y,0,-oo.z,oo.y,wr.z,0,-wr.x,Ar.z,0,-Ar.x,oo.z,0,-oo.x,-wr.y,wr.x,0,-Ar.y,Ar.x,0,-oo.y,oo.x,0];return Vp(t,ha,fa,da,qu)?(Yu.crossVectors(wr,Ar),t=[Yu.x,Yu.y,Yu.z],Vp(t,ha,fa,da,qu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_s).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_s).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nr=[new L,new L,new L,new L,new L,new L,new L,new L],_s=new L,Xu=new vs,ha=new L,fa=new L,da=new L,wr=new L,Ar=new L,oo=new L,Ll=new L,qu=new L,Yu=new L,ao=new L,Tb=[1,0,0,0,1,0,0,0,1];function Vp(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ao.fromArray(i,r);let a=s.x*Math.abs(ao.x)+s.y*Math.abs(ao.y)+s.z*Math.abs(ao.z),l=e.dot(ao),c=t.dot(ao),u=n.dot(ao);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bn=new L,Zu=new Re,Eb=0,fn=class extends ys{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=R0,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Zf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zu.fromBufferAttribute(this,t),Zu.applyMatrix3(e),this.setXY(t,Zu.x,Zu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sy(e,this.array)}};var po=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tc=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},wb=new vs,Nl=new L,zp=new L,is=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nl.subVectors(e,this.center);let t=Nl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nl.copy(e.center).add(zp)),this.expandByPoint(Nl.copy(e.center).sub(zp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ab=0,es=new bt,Gp=new Hn,pa=new L,Hi=new vs,Fl=new vs,Ds=new L,Ku=new L,$u=new L,Zt=class i extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ub(e)?tc:po)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return es.makeRotationFromQuaternion(e),this.applyMatrix4(es),this}rotateX(e){return es.makeRotationX(e),this.applyMatrix4(es),this}rotateY(e){return es.makeRotationY(e),this.applyMatrix4(es),this}rotateZ(e){return es.makeRotationZ(e),this.applyMatrix4(es),this}translate(e,t,n){return es.makeTranslation(e,t,n),this.applyMatrix4(es),this}scale(e,t,n){return es.makeScale(e,t,n),this.applyMatrix4(es),this}lookAt(e){return Gp.lookAt(e),Gp.updateMatrix(),this.applyMatrix4(Gp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ku.addVectors(this.boundingBox.min,Hi.min),$u.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(Ku),this.boundingBox.expandByPoint($u)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fl.setFromBufferAttribute(a),this.morphTargetsRelative?(Ku.addVectors(Hi.min,Fl.min),$u.addVectors(Hi.max,Fl.max),Hi.expandByPoint(Ku),Hi.expandByPoint($u)):(Hi.expandByPoint(Fl.min),Hi.expandByPoint(Fl.max))}Hi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ds.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ds));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ds.fromBufferAttribute(a,c),l&&(pa.fromBufferAttribute(e,c),Ds.add(pa)),s=Math.max(s,n.distanceToSquared(Ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let u=new L,f=new L,h=new L,d=new Re,m=new Re,x=new Re,p=new L,g=new L;function v(R,A,P){c[R]=c[A]=c[P]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),f.sub(u),h.sub(u),m.sub(d),x.sub(d);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(D),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(D),a[R].add(p),a[A].add(p),a[P].add(p),l[R].add(g),l[A].add(g),l[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,A=b.length;R<A;++R){let P=b[R],D=P.start,I=P.count;for(let F=D,H=Math.min(e.count,D+I);F<H;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new L,w=new L,E=new L,_=new L;function M(R){E.fromBufferAttribute(s,R),_.copy(E);let A=a[R];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),w.crossVectors(_,A);let D=w.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,D)}for(let R=0,A=n.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,f=new L;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ds.fromBufferAttribute(e,t),Ds.normalize(),e.setXYZ(t,Ds.x,Ds.y,Ds.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new fn(h,u,f)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=R0,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=L_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=L_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function L_(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ks()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vi=new L,nc=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Zf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){jl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iy(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sy(e,this.data.array)}},Wp=new L,Rb=new L,Cb=new St,ki=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wp.subVectors(n,t).cross(Rb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cb.getNormalMatrix(e),s=this.coplanarPoint(Wp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pb=0,ss=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=za,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=m0,this.blendDst=g0,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eh,this.stencilZFail=Eh,this.stencilZPass=Eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ki().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dn=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ma,Ol=new L,ga=new L,_a=new L,xa=new Re,Ul=new Re,oy=new bt,Ju=new L,Bl=new L,Qu=new L,N_=new Re,Xp=new Re,F_=new Re,cn=class extends Hn{constructor(e=new dn){if(super(),this.isSprite=!0,this.type="Sprite",ma===void 0){ma=new Zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hh(t,5);ma.setIndex([0,1,2,0,2,3]),ma.setAttribute("position",new nc(n,3,0,!1)),ma.setAttribute("uv",new nc(n,2,3,!1))}this.geometry=ma,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ga.setFromMatrixScale(this.matrixWorld),oy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ga.multiplyScalar(-_a.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ju(Ju.set(-.5,-.5,0),_a,o,ga,s,r),ju(Bl.set(.5,-.5,0),_a,o,ga,s,r),ju(Qu.set(.5,.5,0),_a,o,ga,s,r),N_.set(0,0),Xp.set(1,0),F_.set(1,1);let a=e.ray.intersectTriangle(Ju,Bl,Qu,!1,Ol);if(a===null&&(ju(Bl.set(-.5,.5,0),_a,o,ga,s,r),Xp.set(0,1),a=e.ray.intersectTriangle(Ju,Qu,Bl,!1,Ol),a===null))return;let l=e.ray.origin.distanceTo(Ol);l<e.near||l>e.far||t.push({distance:l,point:Ol.clone(),uv:Ca.getInterpolation(Ol,Ju,Bl,Qu,N_,Xp,F_,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ju(i,e,t,n,s,r){xa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ul.x=r*xa.x-s*xa.y,Ul.y=s*xa.x+r*xa.y):Ul.copy(xa),i.copy(e),i.x+=Ul.x,i.y+=Ul.y,i.applyMatrix4(oy)}var ir=new L,qp=new L,eh=new L,th=new L,Pr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qp.copy(e).add(t).multiplyScalar(.5),eh.copy(t).sub(e).normalize(),th.copy(this.origin).sub(qp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eh),a=th.dot(this.direction),l=-th.dot(eh),c=th.lengthSq(),u=Math.abs(1-o*o),f,h,d,m;if(u>0)if(f=o*l-a,h=o*a-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qp).addScaledVector(eh,h),d}intersectSphere(e,t){if(e.radius<0)return null;ir.subVectors(e.center,this.origin);let n=ir.dot(this.direction),s=ir.dot(ir)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(u),_,M,R,A,P,D,I,F,H,G,U,X;if(S>=w&&S>=E?(R=l,D=f,H=m,X=g,l>=0?(_=c,M=u,A=h,P=d,I=x,F=p,G=v,U=b):(_=u,M=c,A=d,P=h,I=p,F=x,G=b,U=v)):w>=E?(R=c,D=h,H=x,X=v,c>=0?(_=u,M=l,A=d,P=f,I=p,F=m,G=b,U=g):(_=l,M=u,A=f,P=d,I=m,F=p,G=g,U=b)):(R=u,D=d,H=p,X=b,u>=0?(_=l,M=c,A=f,P=h,I=m,F=x,G=g,U=v):(_=c,M=l,A=h,P=f,I=x,F=m,G=v,U=g)),R===0)return null;let V=_/R,ie=M/R,ve=1/R,Ie=A-V*D,Ke=P-ie*D,j=I-V*H,de=F-ie*H,re=G-V*X,fe=U-ie*X,se=re*de-fe*j,ce=Ie*fe-Ke*re,ze=j*Ke-de*Ie;if(s){if(se<0||ce<0||ze<0)return null}else if((se<0||ce<0||ze<0)&&(se>0||ce>0||ze>0))return null;let _e=se+ce+ze;if(_e===0)return null;let He=ve*(se*D+ce*H+ze*X);return(_e>0?He<0:He>0)?null:this.at(He/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},O_=new bt,lo=new Pr,nh=new is,U_=new L,ih=new L,sh=new L,rh=new L,B_=new L,H_=new L,k_=new L,oh=new Re,ah=new Re,lh=new Re,Yp=new Wt,ch=new Wt,V_=new L,uh=new L,Z=class extends Hn{constructor(e=new Zt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ch.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Yp.fromBufferAttribute(o[c],t),a?ch.addScaledVector(Yp,f):ch.addScaledVector(Yp.sub(n),f))}n.add(ch)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nh.copy(n.boundingSphere),nh.applyMatrix4(r),lo.copy(e.ray).recast(e.near),!(nh.containsPoint(lo.origin)===!1&&(lo.intersectSphere(nh,U_)===null||lo.origin.distanceToSquared(U_)>(e.far-e.near)**2))&&(O_.copy(r).invert(),lo.copy(e.ray).applyMatrix4(O_),!(n.boundingBox!==null&&lo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lo)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,w=b;S<w;S+=3){let E=a.getX(S),_=a.getX(S+1),M=a.getX(S+2);s=hh(this,g,e,n,c,u,f,E,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),S=a.getX(p+2);s=hh(this,o,e,n,c,u,f,v,b,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,w=b;S<w;S+=3){let E=S,_=S+1,M=S+2;s=hh(this,g,e,n,c,u,f,E,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=p,b=p+1,S=p+2;s=hh(this,o,e,n,c,u,f,v,b,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ib(i,e,t,n,s,r,o,a){let l;if(e.side===$n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Us,a),l===null)return null;uh.copy(a),uh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uh);return c<t.near||c>t.far?null:{distance:c,point:uh.clone(),object:i}}function hh(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ih),i.getVertexAttribute("position",l,sh),i.getVertexAttribute("position",c,rh);let u=Ib(i,e,t,n,ih,sh,rh,V_);if(u){let f=new L;Ca.getBarycoord(V_,ih,sh,rh,f),s&&(i.getVertexAttribute("uv",a,oh),i.getVertexAttribute("uv",l,ah),i.getVertexAttribute("uv",c,lh),u.uv=new Re().addScaledVector(oh,f.x).addScaledVector(ah,f.y).addScaledVector(lh,f.z)),r&&(i.getVertexAttribute("uv1",a,oh),i.getVertexAttribute("uv1",l,ah),i.getVertexAttribute("uv1",c,lh),u.uv1=new Re().addScaledVector(oh,f.x).addScaledVector(ah,f.y).addScaledVector(lh,f.z)),o&&(i.getVertexAttribute("normal",a,B_),i.getVertexAttribute("normal",l,H_),i.getVertexAttribute("normal",c,k_),u.normal=new L().addScaledVector(B_,f.x).addScaledVector(H_,f.y).addScaledVector(k_,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new L,materialIndex:0};Ca.getNormal(ih,sh,rh,h.normal),u.face=h,u.barycoord=f}return u}var Hl=new Wt,z_=new Wt,G_=new Wt,W_=new Wt,kl=new Wt,fh=new L,Zp=new is,X_=new bt,Kp=new Pr,Pa=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=t0,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vs),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fh),this.boundingBox.expandByPoint(fh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new is),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fh),this.boundingSphere.expandByPoint(fh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zp.copy(this.boundingSphere),Zp.applyMatrix4(s),e.ray.intersectsSphere(Zp)!==!1&&(X_.copy(s).invert(),Kp.copy(e.ray).applyMatrix4(X_),!(this.boundingBox!==null&&Kp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kp)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(kl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,kl),n.x=kl.x,n.y=kl.y,n.z=kl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===t0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hx?this.bindMatrixInverse.copy(this.bindMatrix).invert():yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;z_.fromBufferAttribute(s.attributes.skinIndex,e),G_.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Hl.copy(t),t.set(0,0,0,0)):(Hl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=G_.getComponent(r);if(o!==0){let a=z_.getComponent(r);W_.copy(Hl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(W_,o)}}return t.isVector4&&(t.w=Hl.w),t.applyMatrix4(this.bindMatrixInverse)}},Ia=class extends Hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Da=class extends Si{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yn,u=yn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},q_=new bt,Db=new bt,ic=class i{constructor(e=[],t=[]){this.uuid=ks(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){yt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Db;q_.multiplyMatrices(a,t[r]),q_.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Da(t,e,e,os,Ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(yt("Skeleton: No bone found with UUID:",r),o=new Ia),this.bones.push(o),this.boneInverses.push(new bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},sc=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new bt,Y_=new bt,dh=[],Z_=new vs,Lb=new bt,Vl=new Z,zl=new is,rc=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Z_.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(Z_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),zl.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(zl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vl.geometry=this.geometry,Vl.material=this.material,Vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(n),e.ray.intersectsSphere(zl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ya),Y_.multiplyMatrices(n,ya),Vl.matrixWorld=Y_,Vl.raycast(e,dh);for(let o=0,a=dh.length;o<a;o++){let l=dh[o];l.instanceId=r,l.object=this,t.push(l)}dh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,ff,Ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},co=new is,Nb=new Re(.5,.5),ph=new L,Ir=class{constructor(e=new ki,t=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ts,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],b=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-m,w-v).normalize(),s[1].setComponents(c+o,d+u,g+m,w+v).normalize(),s[2].setComponents(c+a,d+f,g+x,w+b).normalize(),s[3].setComponents(c-a,d-f,g-x,w-b).normalize(),n)s[4].setComponents(l,h,p,S).normalize(),s[5].setComponents(c-l,d-h,g-p,w-S).normalize();else if(s[4].setComponents(c-l,d-h,g-p,w-S).normalize(),t===ts)s[5].setComponents(c+l,d+h,g+p,w+S).normalize();else if(t===Ta)s[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(e){co.center.set(0,0,0);let t=Nb.distanceTo(e.center);return co.radius=.7071067811865476+t,co.applyMatrix4(e.matrixWorld),this.intersectsSphere(co)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ph.x=s.normal.x>0?e.max.x:e.min.x,ph.y=s.normal.y>0?e.max.y:e.min.y,ph.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ph)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},K_=new bt,kh=class i{constructor(){this.coordinateSystem=ts,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];K_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ir),n[s].setFromProjectionMatrix(K_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ir),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Dr=class extends ss{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vh=new L,zh=new L,$_=new bt,Gl=new Pr,mh=new is,$p=new L,J_=new L,mo=class extends Hn{constructor(e=new Zt,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vh.fromBufferAttribute(t,s-1),zh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vh.distanceTo(zh);e.setAttribute("lineDistance",new Tt(n,1))}else yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mh.copy(n.boundingSphere),mh.applyMatrix4(s),mh.radius+=r,e.ray.intersectsSphere(mh)===!1)return;$_.copy(s).invert(),Gl.copy(e.ray).applyMatrix4($_);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=c){let g=u.getX(x),v=u.getX(x+1),b=gh(this,e,Gl,l,g,v,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(d),g=gh(this,e,Gl,l,x,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=c){let g=gh(this,e,Gl,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=gh(this,e,Gl,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gh(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Vh.fromBufferAttribute(a,s),zh.fromBufferAttribute(a,r),t.distanceSqToSegment(Vh,zh,$p,J_)>n)return;$p.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($p);if(!(c<e.near||c>e.far))return{distance:c,point:J_.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Lr=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Q_=new bt,i0=new Pr,_h=new is,xh=new L,go=class extends Hn{constructor(e=new Zt,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_h.copy(n.boundingSphere),_h.applyMatrix4(s),_h.radius+=r,e.ray.intersectsSphere(_h)===!1)return;Q_.copy(s).invert(),i0.copy(e.ray).applyMatrix4(Q_);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=h,x=d;m<x;m++){let p=c.getX(m);xh.fromBufferAttribute(f,p),j_(xh,p,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=h,x=d;m<x;m++)xh.fromBufferAttribute(f,m),j_(xh,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function j_(i,e,t,n,s,r,o){let a=i0.distanceSqToPoint(i);if(a<t){let l=new L;i0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oc=class extends Si{constructor(e=[],t=cr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends Si{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rr=class extends Si{constructor(e,t,n=Ts,s,r,o,a=yn,l=yn,c,u=Os,f=1){if(u!==Os&&u!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ac=class extends rr{constructor(e,t=Ts,n=cr,s,r,o=yn,a=yn,l,c=Os){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lc=class extends Si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nt=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(f,2));function m(x,p,g,v,b,S,w,E,_,M,R){let A=S/_,P=w/M,D=S/2,I=w/2,F=E/2,H=_+1,G=M+1,U=0,X=0,V=new L;for(let ie=0;ie<G;ie++){let ve=ie*P-I;for(let Ie=0;Ie<H;Ie++){let Ke=Ie*A-D;V[x]=Ke*v,V[p]=ve*b,V[g]=F,c.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[g]=E>0?1:-1,u.push(V.x,V.y,V.z),f.push(Ie/_),f.push(1-ie/M),U+=1}}for(let ie=0;ie<M;ie++)for(let ve=0;ve<_;ve++){let Ie=h+ve+H*ie,Ke=h+ve+H*(ie+1),j=h+(ve+1)+H*(ie+1),de=h+(ve+1)+H*ie;l.push(Ie,Ke,de),l.push(Ke,j,de),X+=6}a.addGroup(d,X,R),d+=X,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ms=class i extends Zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2));function v(){let S=new L,w=new L,E=0,_=(t-e)/n;for(let M=0;M<=r;M++){let R=[],A=M/r,P=A*(t-e)+e;for(let D=0;D<=s;D++){let I=D/s,F=I*l+a,H=Math.sin(F),G=Math.cos(F);w.x=P*H,w.y=-A*n+p,w.z=P*G,f.push(w.x,w.y,w.z),S.set(H,_,G).normalize(),h.push(S.x,S.y,S.z),d.push(I,1-A),R.push(m++)}x.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let A=x[R][M],P=x[R+1][M],D=x[R+1][M+1],I=x[R][M+1];(e>0||R!==0)&&(u.push(A,P,I),E+=3),(t>0||R!==r-1)&&(u.push(P,D,I),E+=3)}c.addGroup(g,E,0),g+=E}function b(S){let w=m,E=new Re,_=new L,M=0,R=S===!0?e:t,A=S===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,p*A,0),h.push(0,A,0),d.push(.5,.5),m++;let P=m;for(let D=0;D<=s;D++){let F=D/s*l+a,H=Math.cos(F),G=Math.sin(F);_.x=R*G,_.y=p*A,_.z=R*H,f.push(_.x,_.y,_.z),h.push(0,A,0),E.x=H*.5+.5,E.y=G*.5*A+.5,d.push(E.x,E.y),m++}for(let D=0;D<s;D++){let I=w+D,F=P+D;S===!0?u.push(F,F+1,I):u.push(F+1,F,I),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ss=class i extends Pt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class i extends Zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new L,S=new L,w=new L;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],S),d(t[E+2],w),l(b,S,w,v)}function l(v,b,S,w){let E=w+1,_=[];for(let M=0;M<=E;M++){_[M]=[];let R=v.clone().lerp(S,M/E),A=b.clone().lerp(S,M/E),P=E-M;for(let D=0;D<=P;D++)D===0&&M===E?_[M][D]=R:_[M][D]=R.clone().lerp(A,D/P)}for(let M=0;M<E;M++)for(let R=0;R<2*(E-M)-1;R++){let A=Math.floor(R/2);R%2===0?(h(_[M][A+1]),h(_[M+1][A]),h(_[M][A])):(h(_[M][A+1]),h(_[M+1][A+1]),h(_[M+1][A]))}}function c(v){let b=new L;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(v),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){let v=new L;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let S=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(S,1-w)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],S=o[v+2],w=o[v+4],E=Math.max(b,S,w),_=Math.min(b,S,w);E>.9&&_<.1&&(b<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,b){let S=v*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function m(){let v=new L,b=new L,S=new L,w=new L,E=new Re,_=new Re,M=new Re;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),E.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),w.copy(v).add(b).add(S).divideScalar(3);let P=p(w);x(E,A+0,v,P),x(_,A+2,b,P),x(M,A+4,S,P)}}function x(v,b,S,w){w<0&&v.x===1&&(o[b]=v.x-1),S.x===0&&S.z===0&&(o[b]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},uc=class i extends cc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){yt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Re:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new bt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},La=class extends zi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gh=class extends La{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function P0(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ex=new L,tx=new L,Jp=new P0,Qp=new P0,jp=new P0,Na=class extends zi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(tx.subVectors(s[0],s[1]).add(s[0]),c=tx);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ex.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ex),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Jp.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,x,p),Qp.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,x,p),jp.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(Jp.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Qp.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),jp.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Jp.calc(l),Qp.calc(l),jp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nx(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Fb(i,e){let t=1-i;return t*t*e}function Ob(i,e){return 2*(1-i)*i*e}function Ub(i,e){return i*i*e}function ql(i,e,t,n){return Fb(i,e)+Ob(i,t)+Ub(i,n)}function Bb(i,e){let t=1-i;return t*t*t*e}function Hb(i,e){let t=1-i;return 3*t*t*i*e}function kb(i,e){return 3*(1-i)*i*i*e}function Vb(i,e){return i*i*i*e}function Yl(i,e,t,n,s){return Bb(i,e)+Hb(i,t)+kb(i,n)+Vb(i,s)}var hc=class extends zi{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yl(e,s.x,r.x,o.x,a.x),Yl(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wh=class extends zi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yl(e,s.x,r.x,o.x,a.x),Yl(e,s.y,r.y,o.y,a.y),Yl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends zi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xh=class extends zi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends zi{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ql(e,s.x,r.x,o.x),ql(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends zi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ql(e,s.x,r.x,o.x),ql(e,s.y,r.y,o.y),ql(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(nx(a,l.x,c.x,u.x,f.x),nx(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Na,CubicBezierCurve:hc,CubicBezierCurve3:Wh,EllipseCurve:La,LineCurve:fc,LineCurve3:Xh,QuadraticBezierCurve:dc,QuadraticBezierCurve3:pc,SplineCurve:mc}),Yh=class extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new qh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gc=class extends Yh{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fc(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new dc(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new hc(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new La(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class extends gc{constructor(e){super(e),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new gc().fromJSON(s))}return this}};function zb(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ay(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Yb(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],m=i[h+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return _c(r,o,t,a,l,c,0),o}function ay(i,e,t,n,s){let r;if(s===sT(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ix(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ix(o/n|0,i[o],i[o+1],r);return r&&Fa(r,r.next)&&(yc(r),r=r.next),r}function _o(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fa(t,t.next)||xn(t.prev,t,t.next)===0)){if(yc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _c(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qb(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wb(i,n,s,r):Gb(i)){e.push(l.i,i.i,c.i),yc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xb(_o(i),e),_c(i,e,t,n,s,r,2)):o===2&&qb(i,e,t,n,s,r):_c(_o(i),e,t,n,s,r,1);break}}}function Gb(i){let e=i.prev,t=i,n=i.next;if(xn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&Wl(s,a,r,l,o,c,m.x,m.y)&&xn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wb(i,e,t,n){let s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),m=Math.min(u,f,h),x=Math.max(a,l,c),p=Math.max(u,f,h),g=s0(d,m,e,t,n),v=s0(x,p,e,t,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=g&&S&&S.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Wl(a,u,l,f,c,h,b.x,b.y)&&xn(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&Wl(a,u,l,f,c,h,S.x,S.y)&&xn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Wl(a,u,l,f,c,h,b.x,b.y)&&xn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&Wl(a,u,l,f,c,h,S.x,S.y)&&xn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Xb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fa(n,s)&&cy(n,t,t.next,s)&&xc(n,s)&&xc(s,n)&&(e.push(n.i,t.i,s.i),yc(t),yc(t.next),t=i=s),t=t.next}while(t!==i);return _o(t)}function qb(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tT(o,a)){let l=uy(o,a);o=_o(o,o.next),l=_o(l,l.next),_c(o,e,t,n,s,r,0),_c(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Yb(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ay(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(eT(c))}s.sort(Zb);for(let r=0;r<s.length;r++)t=Kb(s[r],t);return t}function Zb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kb(i,e){let t=$b(i,e);if(!t)return e;let n=uy(t,i);return _o(n,n.next),_o(t,t.next)}function $b(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Fa(i,t))return t;do{if(Fa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ly(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);xc(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Jb(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Jb(i,e){return xn(i.prev,i,e.prev)<0&&xn(e.next,i,i.next)<0}function Qb(i,e,t,n){let s=i;do s.z===0&&(s.z=s0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jb(s)}function jb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function s0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function eT(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ly(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Wl(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ly(i,e,t,n,s,r,o,a)}function tT(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nT(i,e)&&(xc(i,e)&&xc(e,i)&&iT(i,e)&&(xn(i.prev,i,e.prev)||xn(i,e.prev,e))||Fa(i,e)&&xn(i.prev,i,i.next)>0&&xn(e.prev,e,e.next)>0)}function xn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fa(i,e){return i.x===e.x&&i.y===e.y}function cy(i,e,t,n){let s=vh(xn(i,e,t)),r=vh(xn(i,e,n)),o=vh(xn(t,n,i)),a=vh(xn(t,n,e));return!!(s!==r&&o!==a||s===0&&yh(i,t,e)||r===0&&yh(i,n,e)||o===0&&yh(t,i,n)||a===0&&yh(t,e,n))}function yh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vh(i){return i>0?1:i<0?-1:0}function nT(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cy(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xc(i,e){return xn(i.prev,i,i.next)<0?xn(i,e,i.next)>=0&&xn(i,i.prev,e)>=0:xn(i,e,i.prev)<0||xn(i,i.next,e)<0}function iT(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uy(i,e){let t=r0(i.i,i.x,i.y),n=r0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ix(i,e,t,n){let s=r0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function r0(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sT(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var o0=class{static triangulate(e,t,n=2){return zb(e,t,n)}},Fs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sx(e),rx(n,e);let o=e.length;t.forEach(sx);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,rx(n,t[l]);let a=o0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sx(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rx(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bs=class i extends Zt{constructor(e=new rs([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rT,b,S=!1,w,E,_,M;if(g){b=g.getSpacedPoints(u),S=!0,h=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,Q),E=new L,_=new L,M=new L}h||(p=0,d=0,m=0,x=0);let R=a.extractPoints(c),A=R.shape,P=R.holes;!Fs.isClockWise(A)&&(A=A.reverse());for(let Q=0,ue=P.length;Q<ue;Q++){let he=P[Q];Fs.isClockWise(he)&&(P[Q]=he.reverse())}function I(Q){let he=10000000000000001e-36,we=Q[0];for(let xe=1;xe<=Q.length;xe++){let te=xe%Q.length,Ce=Q[te],Pe=Ce.x-we.x,Ne=Ce.y-we.y,Xe=Pe*Pe+Ne*Ne,B=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(we.x),Math.abs(we.y)),it=he*B*B;if(Xe<=it){Q.splice(te,1),xe--;continue}we=Ce}}I(A),P.forEach(I);let F=P.length,H=A;for(let Q=0;Q<F;Q++){let ue=P[Q];A=A.concat(ue)}function G(Q,ue,he){return ue||vt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ue,he)}let U=A.length;function X(Q,ue,he){let we,xe,te,Ce=Q.x-ue.x,Pe=Q.y-ue.y,Ne=he.x-Q.x,Xe=he.y-Q.y,B=Ce*Ce+Pe*Pe,it=Ce*Xe-Pe*Ne;if(Math.abs(it)>Number.EPSILON){let lt=Math.sqrt(B),Ae=Math.sqrt(Ne*Ne+Xe*Xe),ne=ue.x-Pe/lt,st=ue.y+Ce/lt,Ge=he.x-Xe/Ae,ge=he.y+Ne/Ae,y=((Ge-ne)*Xe-(ge-st)*Ne)/(Ce*Xe-Pe*Ne);we=ne+Ce*y-Q.x,xe=st+Pe*y-Q.y;let T=we*we+xe*xe;if(T<=2)return new Re(we,xe);te=Math.sqrt(T/2)}else{let lt=!1;Ce>Number.EPSILON?Ne>Number.EPSILON&&(lt=!0):Ce<-Number.EPSILON?Ne<-Number.EPSILON&&(lt=!0):Math.sign(Pe)===Math.sign(Xe)&&(lt=!0),lt?(we=-Pe,xe=Ce,te=Math.sqrt(B)):(we=Ce,xe=Pe,te=Math.sqrt(B/2))}return new Re(we/te,xe/te)}let V=[];for(let Q=0,ue=H.length,he=ue-1,we=Q+1;Q<ue;Q++,he++,we++)he===ue&&(he=0),we===ue&&(we=0),V[Q]=X(H[Q],H[he],H[we]);let ie=[],ve,Ie=V.concat();for(let Q=0,ue=F;Q<ue;Q++){let he=P[Q];ve=[];for(let we=0,xe=he.length,te=xe-1,Ce=we+1;we<xe;we++,te++,Ce++)te===xe&&(te=0),Ce===xe&&(Ce=0),ve[we]=X(he[we],he[te],he[Ce]);ie.push(ve),Ie=Ie.concat(ve)}let Ke;if(p===0)Ke=Fs.triangulateShape(H,P);else{let Q=[],ue=[];for(let he=0;he<p;he++){let we=he/p,xe=d*Math.cos(we*Math.PI/2),te=m*Math.sin(we*Math.PI/2)+x;for(let Ce=0,Pe=H.length;Ce<Pe;Ce++){let Ne=G(H[Ce],V[Ce],te);ce(Ne.x,Ne.y,-xe),we===0&&Q.push(Ne)}for(let Ce=0,Pe=F;Ce<Pe;Ce++){let Ne=P[Ce];ve=ie[Ce];let Xe=[];for(let B=0,it=Ne.length;B<it;B++){let lt=G(Ne[B],ve[B],te);ce(lt.x,lt.y,-xe),we===0&&Xe.push(lt)}we===0&&ue.push(Xe)}}Ke=Fs.triangulateShape(Q,ue)}let j=Ke.length,de=m+x;for(let Q=0;Q<U;Q++){let ue=h?G(A[Q],Ie[Q],de):A[Q];S?(_.copy(w.normals[0]).multiplyScalar(ue.x),E.copy(w.binormals[0]).multiplyScalar(ue.y),M.copy(b[0]).add(_).add(E),ce(M.x,M.y,M.z)):ce(ue.x,ue.y,0)}for(let Q=1;Q<=u;Q++)for(let ue=0;ue<U;ue++){let he=h?G(A[ue],Ie[ue],de):A[ue];S?(_.copy(w.normals[Q]).multiplyScalar(he.x),E.copy(w.binormals[Q]).multiplyScalar(he.y),M.copy(b[Q]).add(_).add(E),ce(M.x,M.y,M.z)):ce(he.x,he.y,f/u*Q)}for(let Q=p-1;Q>=0;Q--){let ue=Q/p,he=d*Math.cos(ue*Math.PI/2),we=m*Math.sin(ue*Math.PI/2)+x;for(let xe=0,te=H.length;xe<te;xe++){let Ce=G(H[xe],V[xe],we);ce(Ce.x,Ce.y,f+he)}for(let xe=0,te=P.length;xe<te;xe++){let Ce=P[xe];ve=ie[xe];for(let Pe=0,Ne=Ce.length;Pe<Ne;Pe++){let Xe=G(Ce[Pe],ve[Pe],we);S?ce(Xe.x,Xe.y+b[u-1].y,b[u-1].x+he):ce(Xe.x,Xe.y,f+he)}}}re(),fe();function re(){let Q=s.length/3;if(h){let ue=0,he=U*ue;for(let we=0;we<j;we++){let xe=Ke[we];ze(xe[2]+he,xe[1]+he,xe[0]+he)}ue=u+p*2,he=U*ue;for(let we=0;we<j;we++){let xe=Ke[we];ze(xe[0]+he,xe[1]+he,xe[2]+he)}}else{for(let ue=0;ue<j;ue++){let he=Ke[ue];ze(he[2],he[1],he[0])}for(let ue=0;ue<j;ue++){let he=Ke[ue];ze(he[0]+U*u,he[1]+U*u,he[2]+U*u)}}n.addGroup(Q,s.length/3-Q,0)}function fe(){let Q=s.length/3,ue=0;se(H,ue),ue+=H.length;for(let he=0,we=P.length;he<we;he++){let xe=P[he];se(xe,ue),ue+=xe.length}n.addGroup(Q,s.length/3-Q,1)}function se(Q,ue){let he=Q.length;for(;--he>=0;){let we=he,xe=he-1;xe<0&&(xe=Q.length-1);for(let te=0,Ce=u+p*2;te<Ce;te++){let Pe=U*te,Ne=U*(te+1),Xe=ue+we+Pe,B=ue+xe+Pe,it=ue+xe+Ne,lt=ue+we+Ne;_e(Xe,B,it,lt)}}}function ce(Q,ue,he){l.push(Q),l.push(ue),l.push(he)}function ze(Q,ue,he){He(Q),He(ue),He(he);let we=s.length/3,xe=v.generateTopUV(n,s,we-3,we-2,we-1);Ze(xe[0]),Ze(xe[1]),Ze(xe[2])}function _e(Q,ue,he,we){He(Q),He(ue),He(we),He(ue),He(he),He(we);let xe=s.length/3,te=v.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);Ze(te[0]),Ze(te[1]),Ze(te[3]),Ze(te[1]),Ze(te[2]),Ze(te[3])}function He(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Ze(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return oT(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qh[s.type]().fromJSON(s)),new i(n,e.options)}},rT={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Re(r,o),new Re(a,l),new Re(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Re(o,1-l),new Re(c,1-f),new Re(h,1-m),new Re(x,1-g)]:[new Re(a,1-l),new Re(u,1-f),new Re(d,1-m),new Re(p,1-g)]}};function oT(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vc=class i extends cc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},En=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let v=g*h-o;for(let b=0;b<c;b++){let S=b*f-r;m.push(S,-v,0),x.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,S=v+c*(g+1),w=v+1+c*(g+1),E=v+1+c*g;d.push(b,S,E),d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Oa=class i extends Zt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new L,m=new Re;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let v=g+p,b=v,S=v+n+1,w=v+n+2,E=v+1;a.push(b,S,E),a.push(S,w,E)}}this.setIndex(a),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mc=class i extends Zt{constructor(e=new rs([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(r,3)),this.setAttribute("uv",new Tt(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,m=h.holes;Fs.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];Fs.isClockWise(v)===!0&&(m[p]=v.reverse())}let x=Fs.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];d=d.concat(v)}for(let p=0,g=d.length;p<g;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){let v=x[p],b=v[0]+f,S=v[1]+f,w=v[2]+f;n.push(b,S,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return aT(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function aT(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var kt=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new L,h=new L,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],b=g/n,S=o+b*a,w=e*Math.cos(S),E=Math.sqrt(e*e-w*w),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let R=M/t,A=s+R*r;f.x=-E*Math.cos(A),f.y=w,f.z=E*Math.sin(A),m.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),p.push(R+_,1-b),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let b=u[g][v+1],S=u[g][v],w=u[g+1][v],E=u[g+1][v+1];(g!==0||o>0)&&d.push(b,S,E),(g!==n-1||l<Math.PI)&&d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dn=class i extends Zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new L,d=new L,m=new L;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(d,h).normalize(),u.push(m.x,m.y,m.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,b=(s+1)*(x-1)+p,S=(s+1)*x+p;l.push(g,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Sc=class i extends Zt{constructor(e=new pc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Re,u=new L,f=[],h=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2));function x(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),v(),g()}function p(b){u=e.getPointAt(b/t,u);let S=o.normals[b],w=o.binormals[b];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*S.x+M*w.x,l.y=R*S.y+M*w.y,l.z=R*S.z+M*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){let w=(s+1)*(b-1)+(S-1),E=(s+1)*b+(S-1),_=(s+1)*b+S,M=(s+1)*(b-1)+S;m.push(w,E,M),m.push(E,_,M)}}function v(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)c.x=b/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new qh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function wo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ox(s))s.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ox(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hi(i){let e={};for(let t=0;t<i.length;t++){let n=wo(i[t]);for(let s in n)e[s]=n[s]}return e}function ox(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lT(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function I0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var hr={clone:wo,merge:hi},cT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cT,this.fragmentShader=uT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=lT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ua=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bc=class extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=af,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zh=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kh=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function hT(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ax(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function fT(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Nr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$h=class extends Nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uo,endingEnd:uo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ho:r=e,a=2*t-n;break;case Kl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ho:o=e,l=2*n-t;break;case Kl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-h*p+2*h*x-h*m,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*m+1,b=(-1-d)*p+(1.5+d)*x+.5*m,S=d*p-d*x;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+v*o[c+w]+b*o[l+w]+S*o[f+w];return r}},Tc=class extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Jh=class extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qh=class extends Nr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let h=a*2,d=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=d*h+m*2,v=f[g],b=f[g+1],S=e*h+m*2,w=u[S],E=u[S+1],_=pT(n,t,v,w,s);r[m]=hy(_,x,b,E,p)}return r}};function hy(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dT(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pT(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=hy(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dT(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(t,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xl(e.settings)&&(n.settings={inTangents:Cr(e.settings.inTangents,Array),outTangents:Cr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zl:t=this.InterpolantFactoryMethodDiscrete;break;case Nh:t=this.InterpolantFactoryMethodLinear;break;case Th:t=this.InterpolantFactoryMethodSmooth;break;case n0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return yt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zl;case this.InterpolantFactoryMethodLinear:return Nh;case this.InterpolantFactoryMethodSmooth:return Th;case this.InterpolantFactoryMethodBezier:return n0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xl(this.settings)&&(lx(this.settings.inTangents,e),lx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xl(this.settings)&&(cx(this.settings.inTangents,e),cx(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(vt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){vt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){vt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){vt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Th,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[h+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lx(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cx(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Nh;var or=class extends Ai{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Zl;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Ec.prototype.ValueTypeName="color";var Ba=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="number";var jh=class extends Nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Ai{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Zl;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}};Gi.prototype.ValueTypeName="vector";var ui=class{constructor(e="",t=-1,n=[],s=qf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ks(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gT(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=hT(l);l=ax(l,1,u),c=ax(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ba(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mT(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ba;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Ec;case"quaternion":return Fr;case"bool":case"boolean":return or;case"string":return ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gT(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mT(i.type);if(i.times===void 0){let n=[],s=[];fT(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Xl(i.settings)&&(t.settings={inTangents:Cr(i.settings.inTangents,Float32Array),outTangents:Cr(i.settings.outTangents,Float32Array)}),t}var ef=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fy=new ef,tf=class{constructor(e){this.manager=e!==void 0?e:fy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wc=class extends Ha{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},e0=new bt,ux=new L,hx=new L,Ac=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ux.setFromMatrixPosition(e.matrixWorld),t.position.copy(ux),hx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){e0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(e0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ta||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(e0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mh=new L,Sh=new ln,Ls=new L,Rc=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ts,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mh,Sh,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mh,Sh,Ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mh,Sh,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mh,Sh,Ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rr=new L,fx=new Re,dx=new Re,ci=class extends Rc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fh*2*Math.atan(Math.tan(Tp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,fx,dx),t.subVectors(dx,fx)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tp*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var a0=class extends Ac{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends Ha{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new a0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xo=class extends Rc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},l0=class extends Ac{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new l0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var va=-90,Ma=1,ka=class extends Hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ci(va,Ma,e,t);s.layers=this.layers,this.add(s);let r=new ci(va,Ma,e,t);r.layers=this.layers,this.add(r);let o=new ci(va,Ma,e,t);o.layers=this.layers,this.add(o);let a=new ci(va,Ma,e,t);a.layers=this.layers,this.add(a);let l=new ci(va,Ma,e,t);l.layers=this.layers,this.add(l);let c=new ci(va,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ts)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nf=class extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_T.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _T(){this._document.hidden===!1&&this.reset()}var sf=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){ln.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;ln.multiplyQuaternionsFlat(e,o,e,t,e,n),ln.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},D0="\\[\\]\\.:\\/",xT=new RegExp("["+D0+"]","g"),L0="[^"+D0+"]",yT="[^"+D0.replace("\\.","")+"]",vT=/((?:WC+[\/:])*)/.source.replace("WC",L0),MT=/(WCOD+)?/.source.replace("WCOD",yT),ST=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",L0),bT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",L0),TT=new RegExp("^"+vT+MT+ST+bT+"$"),ET=["material","materials","bones","map"],bh=["__proto__","constructor","prototype"],c0=class{constructor(e,t,n){let s=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xT,"")}static parseTrackName(e){let t=TT.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ET.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(bh.includes(n)||bh.includes(t.objectIndex)||bh.includes(s)||bh.includes(r)){vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=c0;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rf=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:uo,endingEnd:uo};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=zx,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Wx:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case qf:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Gx;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Vx){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=ho,s.endingEnd=ho):(e?s.endingStart=this.zeroSlopeAtStart?ho:uo:s.endingStart=Kl,t?s.endingEnd=this.zeroSlopeAtEnd?ho:uo:s.endingEnd=Kl),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},wT=new Float32Array(1),Cc=class extends ys{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,m=u.get(d);if(m!==void 0)++m.referenceCount,o[f]=m;else{if(m=o[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;m=new sf(sn.create(n,d,x),h.ValueTypeName,h.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[f]=m}a[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Tc(new Float32Array(2),new Float32Array(2),1,wT),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?ui.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=qf),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new rf(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ui.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var px=new bt,Pc=class{constructor(e,t,n=0,s=1/0){this.ray=new Pr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):vt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return px.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(px),this}intersectObject(e,t=!0,n=[]){return u0(e,this,n,t),n.sort(mx),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)u0(e[s],this,n,t);return n.sort(mx),n}};function mx(i,e){return i.distance-e.distance}function u0(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)u0(r[o],e,t,!0)}}var H0=class H0{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};H0.prototype.isMatrix2=!0;var h0=H0;function N0(i,e,t,n){let s=AT(n);switch(t){case b0:return i*e;case ff:return i*e/s.components*s.byteLength;case df:return i*e/s.components*s.byteLength;case Br:return i*e*2/s.components*s.byteLength;case pf:return i*e*2/s.components*s.byteLength;case T0:return i*e*3/s.components*s.byteLength;case os:return i*e*4/s.components*s.byteLength;case mf:return i*e*4/s.components*s.byteLength;case Hc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _f:case yf:return Math.max(i,16)*Math.max(e,8)/4;case gf:case xf:return Math.max(i,8)*Math.max(e,8)/2;case vf:case Mf:case bf:case Tf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sf:case Gc:case Ef:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Af:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case If:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Df:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Of:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kf:case Vf:case zf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gf:case Wf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wc:case Xf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function AT(i){switch(i){case Ri:case y0:return{byteLength:1,components:1};case Ga:case v0:case zn:return{byteLength:2,components:1};case uf:case hf:return{byteLength:2,components:4};case Ts:case cf:case Ci:return{byteLength:4,components:1};case M0:case S0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ny(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function CT(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let x=h[d],p=h[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,h[d]=p)}h.length=d+1;for(let m=0,x=h.length;m<x;m++){let p=h[m];i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var PT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,DT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,UT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,HT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,GT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,WT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,XT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$T=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,JT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,QT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,eE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,tE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rE="gl_FragColor = linearToOutputTexel( gl_FragColor );",oE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_E=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ME=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,SE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,AE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,RE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,CE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,PE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,DE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,UE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,HE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ZE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,KE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ew=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ow=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_w=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ew=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ow=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ww=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$w=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,s2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,At={alphahash_fragment:PT,alphahash_pars_fragment:IT,alphamap_fragment:DT,alphamap_pars_fragment:LT,alphatest_fragment:NT,alphatest_pars_fragment:FT,aomap_fragment:OT,aomap_pars_fragment:UT,batching_pars_vertex:BT,batching_vertex:HT,begin_vertex:kT,beginnormal_vertex:VT,bsdfs:zT,iridescence_fragment:GT,bumpmap_pars_fragment:WT,clipping_planes_fragment:XT,clipping_planes_pars_fragment:qT,clipping_planes_pars_vertex:YT,clipping_planes_vertex:ZT,color_fragment:KT,color_pars_fragment:$T,color_pars_vertex:JT,color_vertex:QT,common:jT,defaultnormal_vertex:eE,displacementmap_pars_vertex:tE,displacementmap_vertex:nE,emissivemap_fragment:iE,emissivemap_pars_fragment:sE,colorspace_fragment:rE,colorspace_pars_fragment:oE,envmap_fragment:aE,envmap_common_pars_fragment:lE,envmap_pars_fragment:cE,envmap_pars_vertex:uE,envmap_physical_pars_fragment:ME,envmap_vertex:hE,fog_vertex:fE,fog_pars_vertex:dE,fog_fragment:pE,fog_pars_fragment:mE,gradientmap_pars_fragment:gE,lightmap_pars_fragment:_E,lights_lambert_fragment:xE,lights_lambert_pars_fragment:yE,lights_pars_begin:vE,lights_toon_fragment:SE,lights_toon_pars_fragment:bE,lights_phong_fragment:TE,lights_phong_pars_fragment:EE,lights_physical_fragment:wE,lights_physical_pars_fragment:AE,lights_fragment_begin:RE,lights_fragment_maps:CE,lights_fragment_end:PE,lightprobes_pars_fragment:IE,logdepthbuf_fragment:DE,logdepthbuf_pars_fragment:LE,logdepthbuf_pars_vertex:NE,logdepthbuf_vertex:FE,map_fragment:OE,map_pars_fragment:UE,map_particle_fragment:BE,map_particle_pars_fragment:HE,metalnessmap_fragment:kE,metalnessmap_pars_fragment:VE,morphinstance_vertex:zE,morphcolor_vertex:GE,morphnormal_vertex:WE,morphtarget_pars_vertex:XE,morphtarget_vertex:qE,normal_fragment_begin:YE,normal_fragment_maps:ZE,normal_pars_fragment:KE,normal_pars_vertex:$E,normal_vertex:JE,normalmap_pars_fragment:QE,clearcoat_normal_fragment_begin:jE,clearcoat_normal_fragment_maps:ew,clearcoat_pars_fragment:tw,iridescence_pars_fragment:nw,opaque_fragment:iw,packing:sw,premultiplied_alpha_fragment:rw,project_vertex:ow,dithering_fragment:aw,dithering_pars_fragment:lw,roughnessmap_fragment:cw,roughnessmap_pars_fragment:uw,shadowmap_pars_fragment:hw,shadowmap_pars_vertex:fw,shadowmap_vertex:dw,shadowmask_pars_fragment:pw,skinbase_vertex:mw,skinning_pars_vertex:gw,skinning_vertex:_w,skinnormal_vertex:xw,specularmap_fragment:yw,specularmap_pars_fragment:vw,tonemapping_fragment:Mw,tonemapping_pars_fragment:Sw,transmission_fragment:bw,transmission_pars_fragment:Tw,uv_pars_fragment:Ew,uv_pars_vertex:ww,uv_vertex:Aw,worldpos_vertex:Rw,background_vert:Cw,background_frag:Pw,backgroundCube_vert:Iw,backgroundCube_frag:Dw,cube_vert:Lw,cube_frag:Nw,depth_vert:Fw,depth_frag:Ow,distance_vert:Uw,distance_frag:Bw,equirect_vert:Hw,equirect_frag:kw,linedashed_vert:Vw,linedashed_frag:zw,meshbasic_vert:Gw,meshbasic_frag:Ww,meshlambert_vert:Xw,meshlambert_frag:qw,meshmatcap_vert:Yw,meshmatcap_frag:Zw,meshnormal_vert:Kw,meshnormal_frag:$w,meshphong_vert:Jw,meshphong_frag:Qw,meshphysical_vert:jw,meshphysical_frag:e2,meshtoon_vert:t2,meshtoon_frag:n2,points_vert:i2,points_frag:s2,shadow_vert:r2,shadow_frag:o2,sprite_vert:a2,sprite_frag:l2},Zc=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Nt(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:lr});r.uniforms.tEquirect.value=t;let o=new Z(s,r),a=t.minFilter;return t.minFilter===To&&(t.minFilter=Mi),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Jf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ka(1,10,null),this._boxMesh=new Z(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===cr||e.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=py(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dy(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=py(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qf(i,e,t){return new Zc(i,{minFilter:To,generateMipmaps:e,type:zn,colorSpace:$l,depthBuffer:t})}function qa(i,e,t){return new Yn({name:i,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:$n,blending:lr,depthTest:!1,depthWrite:!1})}function dy(i){return qa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function py(i){return qa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c2=256,my=256,u2=512,z0=class{constructor(e){this._cubeMapGenerator=new Jf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Yf(6/r),16),c2),a=Math.min(2*o,my),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Qf(o,!1,!1),n.texture.minFilter=Mi);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h2());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===cr||e.mapping===Ur?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yf(s),my),u2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function h2(){return qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Je={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},zs={basic:{uniforms:hi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:hi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:hi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:hi([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:hi([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new nt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:hi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:hi([Je.points,Je.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:hi([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:hi([Je.common,Je.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:hi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:hi([Je.sprite,Je.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:hi([Je.common,Je.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:hi([Je.lights,Je.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};zs.physical={uniforms:hi([zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Kf={r:0,b:0,g:0},f2=new bt,Fy=new St;Fy.set(-1,0,0,0,1,0,0,0,1);function d2(i,e,t,n,s,r){let o=new nt(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,m=null;function x(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let _=E.mapping;(_===cr||_===Ur||_===Uc||_===Bc)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(w):E=e.get(E)}return E}function p(w){let E=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let M=w.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==M){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new z0(i)),_.renderTarget=m.fromTexture(E,M,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(w){let E=!1,_=x(w);_===null?b(o,a):_&&_.isColor&&(b(_,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,E){let _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new Z(new Nt(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:wo(zs.backgroundCube.uniforms),vertexShader:zs.backgroundCube.vertexShader,fragmentShader:zs.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f2.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fy),c.material.toneMapped=It.getTransfer(_.colorSpace)!==Gt,(u!==_||f!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Z(new En(2,2),new Yn({name:"BackgroundMaterial",uniforms:wo(zs.background.uniforms),vertexShader:zs.background.vertexShader,fragmentShader:zs.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=It.getTransfer(_.colorSpace)!==Gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,E){w.getRGB(Kf,I0(i)),t.buffers.color.setClear(Kf.r,Kf.g,Kf.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),a=E,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,b(o,a)},render:g,addToRenderList:v,dispose:S}}function p2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(P,D,I,F,H){let G=!1,U=f(P,F,I,D);r!==U&&(r=U,c(r.object)),G=d(P,F,I,H),G&&m(P,F,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(P,D,I,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,D,I,F){let H=F.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let U=P.isInstancedMesh===!0?P.id:0,X=G[U];X===void 0&&(X={},G[U]=X);let V=X[I.id];V===void 0&&(V={},X[I.id]=V);let ie=V[H];return ie===void 0&&(ie=h(l()),V[H]=ie),ie}function h(P){let D=[],I=[],F=[];for(let H=0;H<t;H++)D[H]=0,I[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:F,object:P,attributes:{},index:null}}function d(P,D,I,F){let H=r.attributes,G=D.attributes,U=0,X=I.getAttributes();for(let V in X)if(X[V].location>=0){let ve=H[V],Ie=G[V];if(Ie===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(Ie=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(Ie=P.instanceColor)),ve===void 0||ve.attribute!==Ie||Ie&&ve.data!==Ie.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function m(P,D,I,F){let H={},G=D.attributes,U=0,X=I.getAttributes();for(let V in X)if(X[V].location>=0){let ve=G[V];ve===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor));let Ie={};Ie.attribute=ve,ve&&ve.data&&(Ie.data=ve.data),H[V]=Ie,U++}r.attributes=H,r.attributesNum=U,r.index=F}function x(){let P=r.newAttributes;for(let D=0,I=P.length;D<I;D++)P[D]=0}function p(P){g(P,0)}function g(P,D){let I=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;I[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),H[P]!==D&&(i.vertexAttribDivisor(P,D),H[P]=D)}function v(){let P=r.newAttributes,D=r.enabledAttributes;for(let I=0,F=D.length;I<F;I++)D[I]!==P[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function b(P,D,I,F,H,G,U){U===!0?i.vertexAttribIPointer(P,D,I,H,G):i.vertexAttribPointer(P,D,I,F,H,G)}function S(P,D,I,F){x();let H=F.attributes,G=I.getAttributes(),U=D.defaultAttributeValues;for(let X in G){let V=G[X];if(V.location>=0){let ie=H[X];if(ie===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor)),ie!==void 0){let ve=ie.normalized,Ie=ie.itemSize,Ke=e.get(ie);if(Ke===void 0)continue;let j=Ke.buffer,de=Ke.type,re=Ke.bytesPerElement,fe=de===i.INT||de===i.UNSIGNED_INT||ie.gpuType===cf;if(ie.isInterleavedBufferAttribute){let se=ie.data,ce=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ze=ie.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)g(V.location+_e,se.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _e=0;_e<V.locationSize;_e++)p(V.location+_e);i.bindBuffer(i.ARRAY_BUFFER,j);for(let _e=0;_e<V.locationSize;_e++)b(V.location+_e,Ie/V.locationSize,de,ve,ce*re,(ze+Ie/V.locationSize*_e)*re,fe)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)g(V.location+se,ie.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<V.locationSize;se++)p(V.location+se);i.bindBuffer(i.ARRAY_BUFFER,j);for(let se=0;se<V.locationSize;se++)b(V.location+se,Ie/V.locationSize,de,ve,Ie*re,Ie/V.locationSize*se*re,fe)}}else if(U!==void 0){let ve=U[X];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(V.location,ve);break;case 3:i.vertexAttrib3fv(V.location,ve);break;case 4:i.vertexAttrib4fv(V.location,ve);break;default:i.vertexAttrib1fv(V.location,ve)}}}}v()}function w(){R();for(let P in n){let D=n[P];for(let I in D){let F=D[I];for(let H in F){let G=F[H];for(let U in G)u(G[U].object),delete G[U];delete F[H]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let I in D){let F=D[I];for(let H in F){let G=F[H];for(let U in G)u(G[U].object),delete G[U];delete F[H]}}delete n[P.id]}function _(P){for(let D in n){let I=n[D];for(let F in I){let H=I[F];if(H[P.id]===void 0)continue;let G=H[P.id];for(let U in G)u(G[U].object),delete G[U];delete H[P.id]}}}function M(P){for(let D in n){let I=n[D],F=P.isInstancedMesh===!0?P.id:0,H=I[F];if(H!==void 0){for(let G in H){let U=H[G];for(let X in U)u(U[X].object),delete U[X];delete H[G]}delete I[F],Object.keys(I).length===0&&delete n[D]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function m2(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function g2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==os&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ri&&_!==Ci&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:w,samples:E}}function _2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ki,a=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,b=v*4,S=g.clippingState||null;l.value=S,S=u(m,h,b,d);for(let w=0;w!==b;++w)S[w]=t[w];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,S=d;b!==x;++b,S+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var gy=256,x2=3,y2=20,Oy=256,Uy=16,v2=3,M2=new L,S2=new nt,Xa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=M2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(S2));let p=new ka(n,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gy,Yf(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===Ur?this._setSize(e.image.length===0?gy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qf(e,!1,!1),n=Math.log2(e)-x2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b2(),this._integrationMaterial=T2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uy);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-v2)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Oy*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function b2(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T2(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E2(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function w2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Uc||d===Bc)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Zc(m.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Uc||d===Bc,x=d===cr||d===Ur;if(m||x){let p=t.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Xa(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Xa(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,d){return d===Uc?h.mapping=cr:d===Bc&&(h.mapping=Ur),h}function l(h){let d=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function A2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ns("WebGLRenderer: "+n+" extension not supported."),s}}}function R2(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,b=p.count>=65535?tc:po,S=new b(Math.ceil(v/3)*6,1),w=S.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,R=0;M<v;M+=3){let A=_[M+0],P=_[M+1],D=_[M+2];w[R++]=A,w[R++]=P,w[R++]=P,w[R++]=D,w[R++]=D,w[R++]=A}}else{g=p.version;for(let _=0,M=0;_<v;_+=3){let R=_+0,A=_+1,P=_+2;w[M++]=R,w[M++]=A,w[M++]=A,w[M++]=P,w[M++]=P,w[M++]=R}}S.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,S)}function h(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function C2(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function P2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I2(i,e,t){let n=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*w*4*f),_=new ec(E,S,w,f);_.type=Ci,_.needsUpdate=!0;let M=b*4;for(let A=0;A<f;A++){let P=p[A],D=g[A],I=v[A],F=S*w*4*A;for(let H=0;H<P.count;H++){let G=H*M;d===!0&&(s.fromBufferAttribute(P,H),E[F+G+0]=s.x,E[F+G+1]=s.y,E[F+G+2]=s.z,E[F+G+3]=0),m===!0&&(s.fromBufferAttribute(D,H),E[F+G+4]=s.x,E[F+G+5]=s.y,E[F+G+6]=s.z,E[F+G+7]=0),x===!0&&(s.fromBufferAttribute(I,H),E[F+G+8]=s.x,E[F+G+9]=s.y,E[F+G+10]=s.z,E[F+G+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new Re(S,w)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function D2(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var L2={[Ic]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[Oc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function N2(i,e,t,n,s,r){let o=new In(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Zt;u.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let f=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Z(u,f),d=new xo(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,b=[],S=!1,w=performance.now();this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let M=0;M<b.length;M++){let R=b[M];R.setSize&&R.setSize(E,_)}},this.setEffects=function(E){b=E,S=b.length>0&&b[0].isRenderPass===!0;let _=o.width,M=o.height;b.length>0&&a===null&&(a=new In(_,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new In(_,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new rr(_,M),r===!0&&(c.format=Hs,c.type=Eo)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<b.length;A++){let P=b[A];P.setSize&&P.setSize(_,M),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,_){if(p||E.toneMapping===Bs&&b.length===0)return!1;if(v=_,_!==null){let M=_.width,R=_.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Bs,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,p=!0;let _=performance.now(),M=(_-w)/1e3;w=_;let R=o,A=a;for(let P=0;P<b.length;P++){let D=b[P];D.enabled!==!1&&(D.render(E,A,R,M),D.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,f.defines={},It.getTransfer(m)===Gt&&(f.defines.SRGB_TRANSFER="");let P=L2[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(v),E.render(h,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var By=new Si,Hy=new rr(1,1),ky=new ac(1),Vy=new ec,zy=new Bh,Gy=new oc,_y=[],xy=[],yy=new Float32Array(16),vy=new Float32Array(9),My=new Float32Array(4);function Ya(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_y[s];if(r===void 0&&(r=new Float32Array(s),_y[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ed(i,e){let t=xy[e];t===void 0&&(t=new Int32Array(e),xy[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2fv(this.addr,e),Wn(t,e)}}function U2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gn(t,e))return;i.uniform3fv(this.addr,e),Wn(t,e)}}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4fv(this.addr,e),Wn(t,e)}}function H2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wn(t,e)}else{if(Gn(t,n))return;My.set(n),i.uniformMatrix2fv(this.addr,!1,My),Wn(t,n)}}function k2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wn(t,e)}else{if(Gn(t,n))return;vy.set(n),i.uniformMatrix3fv(this.addr,!1,vy),Wn(t,n)}}function V2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wn(t,e)}else{if(Gn(t,n))return;yy.set(n),i.uniformMatrix4fv(this.addr,!1,yy),Wn(t,n)}}function z2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2iv(this.addr,e),Wn(t,e)}}function W2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;i.uniform3iv(this.addr,e),Wn(t,e)}}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4iv(this.addr,e),Wn(t,e)}}function q2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2uiv(this.addr,e),Wn(t,e)}}function Z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;i.uniform3uiv(this.addr,e),Wn(t,e)}}function K2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4uiv(this.addr,e),Wn(t,e)}}function td(i){return i.version===0&&(i.compareFunction=A0,i.needsUpdate=!0),i}function $2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=td(Hy):r=By,t.setTexture2D(e||r,s)}function J2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zy,s)}function Q2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=td(ky):r=Gy,t.setTextureCube(e||r,s)}function j2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vy,s)}function eA(i){switch(i){case 5126:return F2;case 35664:return O2;case 35665:return U2;case 35666:return B2;case 35674:return H2;case 35675:return k2;case 35676:return V2;case 5124:case 35670:return z2;case 35667:case 35671:return G2;case 35668:case 35672:return W2;case 35669:case 35673:return X2;case 5125:return q2;case 36294:return Y2;case 36295:return Z2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return j2}}function tA(i,e){i.uniform1fv(this.addr,e)}function nA(i,e){let t=Ya(e,this.size,2);i.uniform2fv(this.addr,t)}function iA(i,e){let t=Ya(e,this.size,3);i.uniform3fv(this.addr,t)}function sA(i,e){let t=Ya(e,this.size,4);i.uniform4fv(this.addr,t)}function rA(i,e){let t=Ya(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function oA(i,e){let t=Ya(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aA(i,e){let t=Ya(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lA(i,e){i.uniform1iv(this.addr,e)}function cA(i,e){i.uniform2iv(this.addr,e)}function uA(i,e){i.uniform3iv(this.addr,e)}function hA(i,e){i.uniform4iv(this.addr,e)}function fA(i,e){i.uniform1uiv(this.addr,e)}function dA(i,e){i.uniform2uiv(this.addr,e)}function pA(i,e){i.uniform3uiv(this.addr,e)}function mA(i,e){i.uniform4uiv(this.addr,e)}function gA(i,e,t){let n=this.cache,s=e.length,r=ed(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=td(Hy):o=By;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function _A(i,e,t){let n=this.cache,s=e.length,r=ed(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zy,r[o])}function xA(i,e,t){let n=this.cache,s=e.length,r=ed(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=td(ky):o=Gy;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function yA(i,e,t){let n=this.cache,s=e.length,r=ed(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vy,r[o])}function vA(i){switch(i){case 5126:return tA;case 35664:return nA;case 35665:return iA;case 35666:return sA;case 35674:return rA;case 35675:return oA;case 35676:return aA;case 5124:case 35670:return lA;case 35667:case 35671:return cA;case 35668:case 35672:return uA;case 35669:case 35673:return hA;case 5125:return fA;case 36294:return dA;case 36295:return pA;case 36296:return mA;case 35678:case 36198:case 36298:case 36306:case 35682:return gA;case 35679:case 36299:case 36307:return _A;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return yA}}var G0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eA(t.type)}},W0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vA(t.type)}},X0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},k0=/(\w+)(\])?(\[|\.)?/g;function Sy(i,e){i.seq.push(e),i.map[e.id]=e}function MA(i,e,t){let n=i.name,s=n.length;for(k0.lastIndex=0;;){let r=k0.exec(n),o=k0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sy(t,c===void 0?new G0(a,i,e):new W0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new X0(a),Sy(t,f)),t=f}}}var Wa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);MA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function by(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var SA=37297,bA=0;function TA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ty=new St;function EA(i){It._getMatrix(Ty,It.workingColorSpace,i);let e=`mat3( ${Ty.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case Jl:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ey(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+TA(i.getShaderSource(e),a)}else return r}function wA(i,e){let t=EA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AA={[Ic]:"Linear",[Dc]:"Reinhard",[Lc]:"Cineon",[bo]:"ACESFilmic",[Fc]:"AgX",[Oc]:"Neutral",[Nc]:"Custom"};function RA(i,e){let t=AA[e];return t===void 0?(yt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $f=new L;function CA(){It.getLuminanceCoefficients($f);let i=$f.x.toFixed(4),e=$f.y.toFixed(4),t=$f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yc).join(`
`)}function IA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function DA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yc(i){return i!==""}function wy(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ay(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LA=/^[ \t]*#include +<([\w\d./]+)>/gm;function q0(i){return i.replace(LA,NA)}function NA(i,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return q0(t)}var FA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ry(i){return i.replace(FA,OA)}function OA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cy(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var UA={[Mo]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function BA(i){return UA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HA={[Ur]:"ENVMAP_MODE_REFRACTION"};function kA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VA={[af]:"ENVMAP_BLENDING_MULTIPLY",[Ux]:"ENVMAP_BLENDING_MIX",[Bx]:"ENVMAP_BLENDING_ADD"};function zA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":VA[i.combine]||"ENVMAP_BLENDING_NONE"}function GA(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=BA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kA(t),f=zA(t),h=PA(t),d=IA(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Yc).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Yc).join(`
`),p.length>0&&(p+=`
`)):(x=[Cy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yc).join(`
`),p=[Cy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bs?"#define TONE_MAPPING":"",t.toneMapping!==Bs?At.tonemapping_pars_fragment:"",t.toneMapping!==Bs?RA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,wA("linearToOutputTexel",t.outputColorSpace),CA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yc).join(`
`)),o=q0(o),o=wy(o,t),o=Ay(o,t),a=q0(a),a=wy(a,t),a=Ay(a,t),o=Ry(o),a=Ry(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===C0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===C0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,b=g+p+a,S=by(s,s.VERTEX_SHADER,v),w=by(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(w)||"",F=P.trim(),H=D.trim(),G=I.trim(),U=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,w);else{let V=Ey(s,S,"vertex"),ie=Ey(s,w,"fragment");vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+V+`
`+ie)}else F!==""?yt("WebGLProgram: Program Info Log:",F):(H===""||G==="")&&(X=!1);X&&(A.diagnostics={runnable:U,programLog:F,vertexShader:{log:H,prefix:x},fragmentShader:{log:G,prefix:p}})}s.deleteShader(S),s.deleteShader(w),_=new Wa(s,m),M=DA(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,SA)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}var WA=0,Y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Z0(e),t.set(e,n)),n}},Z0=class{constructor(e){this.id=WA++,this.code=e,this.usedTimes=0}};function XA(i){return i===Br||i===Gc||i===Wc}function qA(i,e,t,n,s,r){let o=new Aa,a=new Y0,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,R,A,P,D){let I=A.fog,F=P.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||H,G),X=h[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&yt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let ie=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ve=ie!==void 0?ie.length:0,Ie=0;F.morphAttributes.position!==void 0&&(Ie=1),F.morphAttributes.normal!==void 0&&(Ie=2),F.morphAttributes.color!==void 0&&(Ie=3);let Ke,j,de,re;if(X){let ke=zs[X];Ke=ke.vertexShader,j=ke.fragmentShader}else{Ke=_.vertexShader,j=_.fragmentShader;let ke=a.getVertexShaderStage(_),_t=a.getFragmentShaderStage(_);a.update(_,ke,_t),de=ke.id,re=_t.id}let fe=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ce=P.isInstancedMesh===!0,ze=P.isBatchedMesh===!0,_e=!!_.map,He=!!_.matcap,Ze=!!U,Q=Ze&&U.isPMREMTexture===!0,ue=!!_.aoMap,he=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,te=!!_.displacementMap,Ce=!!_.emissiveMap,Pe=!!_.metalnessMap,Ne=!!_.roughnessMap,Xe=_.anisotropy>0,B=_.clearcoat>0,it=_.diffuseRoughness>0,lt=_.dispersion>0,Ae=_.retroreflectivity>0,ne=_.iridescence>0,st=_.sheen>0,Ge=_.transmission>0,ge=Xe&&!!_.anisotropyMap,y=B&&!!_.clearcoatMap,T=B&&!!_.clearcoatNormalMap,N=B&&!!_.clearcoatRoughnessMap,W=it&&!!_.diffuseRoughnessMap,z=ne&&!!_.iridescenceMap,ae=ne&&!!_.iridescenceThicknessMap,oe=st&&!!_.sheenColorMap,q=st&&!!_.sheenRoughnessMap,Y=!!_.specularMap,Se=!!_.specularColorMap,Oe=!!_.specularIntensityMap,O=Ge&&!!_.transmissionMap,le=Ge&&!!_.thicknessMap,ye=!!_.gradientMap,Le=!!_.alphaMap,Me=_.alphaTest>0,De=!!_.alphaHash,ut=!!_.extensions,Te=Bs;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Te=i.toneMapping);let dt=Q?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Qe={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Ke,fragmentShader:j,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:ze,batchingColor:ze&&P._colorsTexture!==null,instancing:ce,instancingColor:ce&&P.instanceColor!==null,instancingMorph:ce&&P.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:He,envMap:Ze,envMapMode:Ze&&U.mapping,envMapPMREM:Q,envMapMaxLod:Q?dt.length-1:null,envMapSize:Q?dt[0].width:null,aoMap:ue,lightMap:he,bumpMap:we,normalMap:xe,displacementMap:te,emissiveMap:Ce,normalMapObjectSpace:xe&&_.normalMapType===qx,normalMapTangentSpace:xe&&_.normalMapType===Xc,packedNormalMap:xe&&_.normalMapType===Xc&&XA(_.normalMap.format),metalnessMap:Pe,roughnessMap:Ne,anisotropy:Xe,anisotropyMap:ge,clearcoat:B,clearcoatMap:y,clearcoatNormalMap:T,clearcoatRoughnessMap:N,diffuseRoughness:it,diffuseRoughnessMap:W,dispersion:lt,retroreflection:Ae,iridescence:ne,iridescenceMap:z,iridescenceThicknessMap:ae,sheen:st,sheenColorMap:oe,sheenRoughnessMap:q,specularMap:Y,specularColorMap:Se,specularIntensityMap:Oe,transmission:Ge,transmissionMap:O,thicknessMap:le,gradientMap:ye,opaque:_.transparent===!1&&_.blending===za&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:Me,alphaHash:De,combine:_.combine,mapUv:_e&&d(_.map.channel),aoMapUv:ue&&d(_.aoMap.channel),lightMapUv:he&&d(_.lightMap.channel),bumpMapUv:we&&d(_.bumpMap.channel),normalMapUv:xe&&d(_.normalMap.channel),displacementMapUv:te&&d(_.displacementMap.channel),emissiveMapUv:Ce&&d(_.emissiveMap.channel),metalnessMapUv:Pe&&d(_.metalnessMap.channel),roughnessMapUv:Ne&&d(_.roughnessMap.channel),anisotropyMapUv:ge&&d(_.anisotropyMap.channel),clearcoatMapUv:y&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:z&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(_.sheenRoughnessMap.channel),specularMapUv:Y&&d(_.specularMap.channel),specularColorMapUv:Se&&d(_.specularColorMap.channel),specularIntensityMapUv:Oe&&d(_.specularIntensityMap.channel),transmissionMapUv:O&&d(_.transmissionMap.channel),thicknessMapUv:le&&d(_.thicknessMap.channel),alphaMapUv:Le&&d(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(xe||Xe),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(_e||Le),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&It.getTransfer(_.map.colorSpace)===Gt,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&It.getTransfer(_.emissiveMap.colorSpace)===Gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vn,flipSided:_.side===$n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ut&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&_.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let M=h[_.type],R;if(M){let A=zs[M];R=hr.clone(A.uniforms)}else R=_.uniforms;return R}function b(_,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new GA(i,M,_,s),c.push(R),u.set(M,R)),R}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function YA(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ZA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Py(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Iy(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,x,p,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=m,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=g),e++,v}function l(h,d,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(h,d,m,x,p,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(h,d,m,x,p,g){let v=a(h,d,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||ZA),n.length>1&&n.sort(d||Py),s.length>1&&s.sort(d||Py)}function f(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function KA(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Iy,i.set(n,[o])):s>=r.length?(o=new Iy,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $A(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new nt};break;case"SpotLight":t={position:new L,direction:new L,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function JA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var QA=0;function jA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eR(i){let e=new $A,t=JA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new bt,o=new bt;function a(c){let u=0,f=0,h=0,d=0,m=0,x=0,p=0,g=0,v=0,b=0,S=0,w=0,E=0,_=0,M=0,R=0;c.sort(jA);for(let P=0,D=c.length;P<D;P++){let I=c[P],F=I.color,H=I.intensity,G=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Br?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*H,f+=F.g*H,h+=F.b*H;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,ie=t.get(I);ie.shadowIntensity=V.intensity,ie.shadowBias=V.bias,ie.shadowNormalBias=V.normalBias,ie.shadowRadius=V.radius,ie.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=U;let ve=V.getViewportCount();for(let Ie=0;Ie<ve;Ie++)n.sunShadowMatrix[x+Ie]=V.getMatrix(Ie),n.sunShadowCascade[x+Ie]=V._cascadeData[Ie];x+=ve,m++}n.sun[d]=X,d++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,ie=t.get(I);ie.shadowIntensity=V.intensity,ie.shadowBias=V.bias,ie.shadowNormalBias=V.normalBias,ie.shadowRadius=V.radius,ie.shadowMapSize=V.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=I.shadow.matrix,w++}n.directional[p]=X,p++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(F).multiplyScalar(H),X.distance=G,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let V=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,V.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=V.matrix,I.castShadow){let ie=t.get(I);ie.shadowIntensity=V.intensity,ie.shadowBias=V.bias,ie.shadowNormalBias=V.normalBias,ie.shadowRadius=V.radius,ie.shadowMapSize=V.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=U,_++}v++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(F).multiplyScalar(H),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=X,b++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let V=I.shadow,ie=t.get(I);ie.shadowIntensity=V.intensity,ie.shadowBias=V.bias,ie.shadowNormalBias=V.normalBias,ie.shadowRadius=V.radius,ie.shadowMapSize=V.mapSize,ie.shadowCameraNear=V.camera.near,ie.shadowCameraFar=V.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(H),X.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[S]=X,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==S||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==_||A.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=S,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=_,A.numSpotMaps=M,n.version=QA++)}function l(c,u){let f=0,h=0,d=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let S=c[v];if(S.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(S.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Dy(i){let e=new eR(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function tR(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dy(i),e.set(s,[a])):r>=o.length?(a=new Dy(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sR=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],rR=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ly=new bt,qc=new L,V0=new L;function oR(i,e,t){let n=new Ir,s=new Re,r=new Re,o=new Wt,a=new Zh,l=new Kh,c={},u=t.maxTextureSize,f={[Us]:$n,[$n]:Us,[vn]:vn},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:nR,fragmentShader:iR}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Z(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let g=this.type;this.render=function(E,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===xx&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mo);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(lr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=E.length;F<H;F++){let G=E[F],U=G.shadow;if(U===void 0){yt("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Va){if(G.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new In(s.x,s.y,{format:Br,type:zn,minFilter:Mi,magFilter:Mi,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new rr(s.x,s.y,Ci),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=Os,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=yn,U.map.depthTexture.magFilter=yn}else G.isPointLight?(U.map=new Zc(s.x),U.map.depthTexture=new ac(s.x,Ts)):(U.map=new In(s.x,s.y),U.map.depthTexture=new rr(s.x,s.y,Ts)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=Os,this.type===Mo?(U.map.depthTexture.compareFunction=V?w0:E0,U.map.depthTexture.minFilter=Mi,U.map.depthTexture.magFilter=Mi):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=yn,U.map.depthTexture.magFilter=yn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let ie=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,M);let ve=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let Ie=0;Ie<ie;Ie++){let Ke=U.getCamera(Ie);if(G.isPointLight){let j=U.camera,de=U.matrix,re=G.distance||j.far;re!==j.far&&(j.far=re,j.updateProjectionMatrix()),qc.setFromMatrixPosition(G.matrixWorld),j.position.copy(qc),V0.copy(j.position),V0.add(sR[Ie]),j.up.copy(rR[Ie]),j.lookAt(V0),j.updateMatrixWorld(),de.makeTranslation(-qc.x,-qc.y,-qc.z),Ly.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ly,j.coordinateSystem,j.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(U.map),i.clear());let j=U.getViewport(Ie);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(o)}n=U.getFrustum(Ie),S(_,M,Ke,G,ve,this.type)}U.isPointLightShadow!==!0&&this.type===Va&&v(U,M),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,A,P)};function v(E,_){let M=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new In(s.x,s.y,{format:Br,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,M,h,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,M,d,x,null)}function b(E,_,M,R){let A=null,P=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=A.uuid,I=_.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let H=F[I];H===void 0&&(H=A.clone(),F[I]=H,_.addEventListener("dispose",w)),A=H}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Va?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=M}return A}function S(E,_,M,R,A,P){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Va)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let F=e.update(E),H=E.material;if(Array.isArray(H)){let G=F.groups;for(let U=0,X=G.length;U<X;U++){let V=G[U],ie=H[V.materialIndex];if(ie&&ie.visible){let ve=b(E,ie,R,P);E.onBeforeShadow(i,E,_,M,F,ve,V),i.renderBufferDirect(M,null,F,ve,E,V),E.onAfterShadow(i,E,_,M,F,ve,V)}}}else if(H.visible){let G=b(E,H,R,P);E.onBeforeShadow(i,E,_,M,F,G,null),i.renderBufferDirect(M,null,F,G,E,null),E.onAfterShadow(i,E,_,M,F,G,null)}}let I=E.children;for(let F=0,H=I.length;F<H;F++)S(I[F],_,M,R,A,P)}function w(E){E.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function aR(i,e){function t(){let O=!1,le=new Wt,ye=null,Le=new Wt(0,0,0,0);return{setMask:function(Me){ye!==Me&&!O&&(i.colorMask(Me,Me,Me,Me),ye=Me)},setLocked:function(Me){O=Me},setClear:function(Me,De,ut,Te,dt){dt===!0&&(Me*=Te,De*=Te,ut*=Te),le.set(Me,De,ut,Te),Le.equals(le)===!1&&(i.clearColor(Me,De,ut,Te),Le.copy(le))},reset:function(){O=!1,ye=null,Le.set(-1,0,0,0)}}}function n(){let O=!1,le=!1,ye=null,Le=null,Me=null;return{setReversed:function(De){if(le!==De){let ut=e.get("EXT_clip_control");De?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),le=De;let Te=Me;Me=null,this.setClear(Te)}},getReversed:function(){return le},setTest:function(De){De?se(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(De){ye!==De&&!O&&(i.depthMask(De),ye=De)},setFunc:function(De){if(le&&(De=ny[De]),Le!==De){switch(De){case wh:i.depthFunc(i.NEVER);break;case Ah:i.depthFunc(i.ALWAYS);break;case Rh:i.depthFunc(i.LESS);break;case ba:i.depthFunc(i.LEQUAL);break;case Ch:i.depthFunc(i.EQUAL);break;case Ph:i.depthFunc(i.GEQUAL);break;case Ih:i.depthFunc(i.GREATER);break;case Dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=De}},setLocked:function(De){O=De},setClear:function(De){Me!==De&&(Me=De,le&&(De=1-De),i.clearDepth(De))},reset:function(){O=!1,ye=null,Le=null,Me=null,le=!1}}}function s(){let O=!1,le=null,ye=null,Le=null,Me=null,De=null,ut=null,Te=null,dt=null;return{setTest:function(Qe){O||(Qe?se(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Qe){le!==Qe&&!O&&(i.stencilMask(Qe),le=Qe)},setFunc:function(Qe,ke,_t){(ye!==Qe||Le!==ke||Me!==_t)&&(i.stencilFunc(Qe,ke,_t),ye=Qe,Le=ke,Me=_t)},setOp:function(Qe,ke,_t){(De!==Qe||ut!==ke||Te!==_t)&&(i.stencilOp(Qe,ke,_t),De=Qe,ut=ke,Te=_t)},setLocked:function(Qe){O=Qe},setClear:function(Qe){dt!==Qe&&(i.clearStencil(Qe),dt=Qe)},reset:function(){O=!1,le=null,ye=null,Le=null,Me=null,De=null,ut=null,Te=null,dt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,b=null,S=null,w=null,E=null,_=null,M=new nt(0,0,0),R=0,A=!1,P=null,D=null,I=null,F=null,H=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=X>=2);let ie=null,ve={},Ie=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),j=new Wt().fromArray(Ie),de=new Wt().fromArray(Ke);function re(O,le,ye,Le){let Me=new Uint8Array(4),De=i.createTexture();i.bindTexture(O,De),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<ye;ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(le+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return De}let fe={};fe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(ba),xe(!1),te(f0),se(i.CULL_FACE),he(lr);function se(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function ce(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ze(O,le){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===le&&h[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),h[i.DRAW_FRAMEBUFFER]=le,h[i.READ_FRAMEBUFFER]=le,!0):h[O]===le?!1:(i.bindFramebuffer(O,le),h[O]=le,!0)}function _e(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function He(O,le){let ye=m,Le=!1;if(O){ye=d.get(le),ye===void 0&&(ye=[],d.set(le,ye));let Me=O.textures;if(ye.length!==Me.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let De=0,ut=Me.length;De<ut;De++)ye[De]=i.COLOR_ATTACHMENT0+De;ye.length=Me.length,Le=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Le=!0);Le&&i.drawBuffers(ye)}function Ze(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let Q={[So]:i.FUNC_ADD,[vx]:i.FUNC_SUBTRACT,[Mx]:i.FUNC_REVERSE_SUBTRACT};Q[Sx]=i.MIN,Q[bx]=i.MAX;let ue={[Tx]:i.ZERO,[Ex]:i.ONE,[wx]:i.SRC_COLOR,[m0]:i.SRC_ALPHA,[Dx]:i.SRC_ALPHA_SATURATE,[Px]:i.DST_COLOR,[Rx]:i.DST_ALPHA,[Ax]:i.ONE_MINUS_SRC_COLOR,[g0]:i.ONE_MINUS_SRC_ALPHA,[Ix]:i.ONE_MINUS_DST_COLOR,[Cx]:i.ONE_MINUS_DST_ALPHA,[Lx]:i.CONSTANT_COLOR,[Nx]:i.ONE_MINUS_CONSTANT_COLOR,[Fx]:i.CONSTANT_ALPHA,[Ox]:i.ONE_MINUS_CONSTANT_ALPHA};function he(O,le,ye,Le,Me,De,ut,Te,dt,Qe){if(O===lr){p===!0&&(ce(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),O!==yx){if(O!==g||Qe!==A){if((v!==So||w!==So)&&(i.blendEquation(i.FUNC_ADD),v=So,w=So),Qe)switch(O){case za:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case d0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case p0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:vt("WebGLState: Invalid blending: ",O);break}else switch(O){case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case d0:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case p0:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",O);break}b=null,S=null,E=null,_=null,M.set(0,0,0),R=0,g=O,A=Qe}return}Me=Me||le,De=De||ye,ut=ut||Le,(le!==v||Me!==w)&&(i.blendEquationSeparate(Q[le],Q[Me]),v=le,w=Me),(ye!==b||Le!==S||De!==E||ut!==_)&&(i.blendFuncSeparate(ue[ye],ue[Le],ue[De],ue[ut]),b=ye,S=Le,E=De,_=ut),(Te.equals(M)===!1||dt!==R)&&(i.blendColor(Te.r,Te.g,Te.b,dt),M.copy(Te),R=dt),g=O,A=!1}function we(O,le){O.side===vn?ce(i.CULL_FACE):se(i.CULL_FACE);let ye=O.side===$n;le&&(ye=!ye),xe(ye),O.blending===za&&O.transparent===!1?he(lr):he(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Le=O.stencilWrite;a.setTest(Le),Le&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Pe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function te(O){O!==gx?(se(i.CULL_FACE),O!==D&&(O===f0?i.cullFace(i.BACK):O===_x?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),D=O}function Ce(O){O!==I&&(U&&i.lineWidth(O),I=O)}function Pe(O,le,ye){O?(se(i.POLYGON_OFFSET_FILL),(F!==le||H!==ye)&&(F=le,H=ye,o.getReversed()&&(le=-le,ye=-ye),i.polygonOffset(le,ye))):ce(i.POLYGON_OFFSET_FILL)}function Ne(O){O?se(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Xe(O){O===void 0&&(O=i.TEXTURE0+G-1),ie!==O&&(i.activeTexture(O),ie=O)}function B(O,le,ye){ye===void 0&&(ie===null?ye=i.TEXTURE0+G-1:ye=ie);let Le=ve[ye];Le===void 0&&(Le={type:void 0,texture:void 0},ve[ye]=Le),(Le.type!==O||Le.texture!==le)&&(ie!==ye&&(i.activeTexture(ye),ie=ye),i.bindTexture(O,le||fe[O]),Le.type=O,Le.texture=le)}function it(){let O=ve[ie];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function ne(){try{i.texSubImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function st(){try{i.texSubImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function y(){try{i.texStorage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function N(){try{i.texImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function W(){try{i.texImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function z(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function ae(O,le){f[O]!==le&&(i.pixelStorei(O,le),f[O]=le)}function oe(O){j.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function q(O){de.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),de.copy(O))}function Y(O,le){let ye=c.get(le);ye===void 0&&(ye=new WeakMap,c.set(le,ye));let Le=ye.get(O);Le===void 0&&(Le=i.getUniformBlockIndex(le,O.name),i.uniformBlockBinding(le,Le,Le),ye.set(O,Le))}function Se(O,le,ye){let Me=c.get(le).get(O);l[Me]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ye),l[Me]=ye)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ie=null,ve={},h={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,b=null,S=null,w=null,E=null,_=null,M=new nt(0,0,0),R=0,A=!1,P=null,D=null,I=null,F=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:ce,bindFramebuffer:ze,getBoundFramebuffer:_e,drawBuffers:He,useProgram:Ze,setBlending:he,setMaterial:we,setFlipSided:xe,setCullFace:te,setLineWidth:Ce,setPolygonOffset:Pe,setScissorTest:Ne,activeTexture:Xe,bindTexture:B,unbindTexture:it,compressedTexImage2D:lt,compressedTexImage3D:Ae,texImage2D:N,texImage3D:W,pixelStorei:ae,getParameter:z,updateUBOMapping:Y,uniformBlockBinding:Se,texStorage2D:y,texStorage3D:T,texSubImage2D:ne,texSubImage3D:st,compressedTexSubImage2D:Ge,compressedTexSubImage3D:ge,scissor:oe,viewport:q,reset:Oe}}function lR(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,x=new FinalizationRegistry(y=>m.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,T){return p?new OffscreenCanvas(y,T):Ql("canvas")}function v(y,T,N){let W=1,z=ge(y);if((z.width>N||z.height>N)&&(W=N/Math.max(z.width,z.height)),W<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ae=Math.floor(W*z.width),oe=Math.floor(W*z.height);h===void 0&&(h=g(ae,oe));let q=T?g(ae,oe):h;return q.width=ae,q.height=oe,q.getContext("2d").drawImage(y,0,0,ae,oe),yt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ae+"x"+oe+")."),q}else return"data"in y&&yt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),y;return y}function b(y){return y.type===Ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function S(y){i.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(y,T,N,W,z,ae=!1){if(y!==null){if(i[y]!==void 0)return i[y];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let oe;W&&(oe=e.get("EXT_texture_norm16"),oe||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===i.RED&&(N===i.FLOAT&&(q=i.R32F),N===i.HALF_FLOAT&&(q=i.R16F),N===i.UNSIGNED_BYTE&&(q=i.R8),N===i.UNSIGNED_SHORT&&oe&&(q=oe.R16_EXT),N===i.SHORT&&oe&&(q=oe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.R8UI),N===i.UNSIGNED_SHORT&&(q=i.R16UI),N===i.UNSIGNED_INT&&(q=i.R32UI),N===i.BYTE&&(q=i.R8I),N===i.SHORT&&(q=i.R16I),N===i.INT&&(q=i.R32I)),T===i.RG&&(N===i.FLOAT&&(q=i.RG32F),N===i.HALF_FLOAT&&(q=i.RG16F),N===i.UNSIGNED_BYTE&&(q=i.RG8),N===i.UNSIGNED_SHORT&&oe&&(q=oe.RG16_EXT),N===i.SHORT&&oe&&(q=oe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RG8UI),N===i.UNSIGNED_SHORT&&(q=i.RG16UI),N===i.UNSIGNED_INT&&(q=i.RG32UI),N===i.BYTE&&(q=i.RG8I),N===i.SHORT&&(q=i.RG16I),N===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGB8UI),N===i.UNSIGNED_SHORT&&(q=i.RGB16UI),N===i.UNSIGNED_INT&&(q=i.RGB32UI),N===i.BYTE&&(q=i.RGB8I),N===i.SHORT&&(q=i.RGB16I),N===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),N===i.UNSIGNED_INT&&(q=i.RGBA32UI),N===i.BYTE&&(q=i.RGBA8I),N===i.SHORT&&(q=i.RGBA16I),N===i.INT&&(q=i.RGBA32I)),T===i.RGB&&(N===i.UNSIGNED_SHORT&&oe&&(q=oe.RGB16_EXT),N===i.SHORT&&oe&&(q=oe.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),T===i.RGBA){let Y=ae?Jl:It.getTransfer(z);N===i.FLOAT&&(q=i.RGBA32F),N===i.HALF_FLOAT&&(q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(q=Y===Gt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&oe&&(q=oe.RGBA16_EXT),N===i.SHORT&&oe&&(q=oe.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(y,T){let N;return y?T===null||T===Ts||T===Eo?N=i.DEPTH24_STENCIL8:T===Ci?N=i.DEPTH32F_STENCIL8:T===Ga&&(N=i.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ts||T===Eo?N=i.DEPTH_COMPONENT24:T===Ci?N=i.DEPTH_COMPONENT32F:T===Ga&&(N=i.DEPTH_COMPONENT16),N}function M(y,T){return b(y)===!0||y.isFramebufferTexture&&y.minFilter!==yn&&y.minFilter!==Mi?Math.log2(Math.max(T.width,T.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?T.mipmaps.length:1}function R(y){let T=new WeakRef(y);n.get(y).__ref=T,m.add(T),x.register(y,T,T)}function A(y){let T=n.get(y).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function P(y){I(y.target)}function D(y){F(y.target)}function I(y){y.removeEventListener("dispose",P),A(y),G(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&f.delete(y)}function F(y){y.removeEventListener("dispose",D),A(y),X(y)}function H(){for(let y of m){let T=y.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):I(T))}m.clear(),f.clear()}function G(y){let T=n.get(y);if(T.__webglInit===void 0)return;let N=y.source,W=d.get(N);if(W){let z=W[T.__cacheKey];z.usedTimes--,z.usedTimes===0&&U(y),Object.keys(W).length===0&&d.delete(N)}n.remove(y)}function U(y){let T=n.get(y);i.deleteTexture(T.__webglTexture);let N=y.source,W=d.get(N);delete W[T.__cacheKey],o.memory.textures--}function X(y){let T=n.get(y);T.__depthDisposeCallback&&T.__depthDisposeCallback();let N=y.depthTexture;if(N&&N.renderTarget===y&&I(N),y.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(T.__webglFramebuffer[z]))for(let ae=0;ae<T.__webglFramebuffer[z].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[z][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[z])}else{if(Array.isArray(T.__webglFramebuffer))for(let z=0;z<T.__webglFramebuffer.length;z++)i.deleteFramebuffer(T.__webglFramebuffer[z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let z=0;z<T.__webglColorRenderbuffer.length;z++)T.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=y.textures;for(let z=0,ae=W.length;z<ae;z++){let oe=n.get(W[z]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(W[z])}n.remove(y)}let V=0;function ie(){V=0}function ve(){return V}function Ie(y){V=y}function Ke(){let y=V;return y>=s.maxTextures&&yt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,y}function j(y){let T=[];return T.push(y.wrapS),T.push(y.wrapT),T.push(y.wrapR||0),T.push(y.magFilter),T.push(y.minFilter),T.push(y.anisotropy),T.push(y.internalFormat),T.push(y.format),T.push(y.type),T.push(y.generateMipmaps),T.push(y.mipmapsAutoUpdate),T.push(y.premultiplyAlpha),T.push(y.flipY),T.push(y.unpackAlignment),T.push(y.colorSpace),T.join()}function de(y,T){let N=n.get(y);if(y.isVideoTexture&&st(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&N.__version!==y.version){let W=y.image;if(W===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(N,y,T);return}}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+T)}function re(y,T){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){he(N,y,T);return}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+T)}function fe(y,T){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){he(N,y,T);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+T)}function se(y,T){let N=n.get(y);if(y.version>0&&N.__version!==y.version){we(N,y,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+T)}let ce={[xs]:i.REPEAT,[Ns]:i.CLAMP_TO_EDGE,[Lh]:i.MIRRORED_REPEAT},ze={[yn]:i.NEAREST,[lf]:i.NEAREST_MIPMAP_NEAREST,[x0]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[kx]:i.LINEAR_MIPMAP_NEAREST,[To]:i.LINEAR_MIPMAP_LINEAR},_e={[Zx]:i.NEVER,[A0]:i.ALWAYS,[Kx]:i.LESS,[E0]:i.LEQUAL,[$x]:i.EQUAL,[w0]:i.GEQUAL,[Jx]:i.GREATER,[Qx]:i.NOTEQUAL};function He(y,T){let N=T.magFilter,W=T.minFilter;if(T.type===Ci&&T.format!==Os&&T.format!==Hs&&e.has("OES_texture_float_linear")===!1&&((N!==yn||W!==yn&&W!==lf)&&ns("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=yn,W=W!==yn&&W!==Mi&&T.mipmaps.length>0?lf:yn),i.texParameteri(y,i.TEXTURE_WRAP_S,ce[T.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,ce[T.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,ce[T.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ze[N]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ze[W]),T.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==x0&&T.minFilter!==To||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ze(y,T){let N=!1;y.__webglInit===void 0&&(y.__webglInit=!0,T.addEventListener("dispose",P),R(T));let W=T.source,z=d.get(W);z===void 0&&(z={},d.set(W,z));let ae=j(T);if(ae!==y.__cacheKey){z[ae]===void 0&&(z[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),z[ae].usedTimes++;let oe=z[y.__cacheKey];oe!==void 0&&(z[y.__cacheKey].usedTimes--,oe.usedTimes===0&&U(T)),y.__cacheKey=ae,y.__webglTexture=z[ae].texture}return N}function Q(y,T,N){return Math.floor(Math.floor(y/N)/T)}function ue(y,T,N,W){let ae=y.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,N,W,T.data);else{ae.sort((Oe,O)=>Oe.start-O.start);let oe=0;for(let Oe=1;Oe<ae.length;Oe++){let O=ae[oe],le=ae[Oe],ye=O.start+O.count,Le=Q(le.start,T.width,4),Me=Q(O.start,T.width,4);le.start<=ye+1&&Le===Me&&Q(le.start+le.count-1,T.width,4)===Le?O.count=Math.max(O.count,le.start+le.count-O.start):(++oe,ae[oe]=le)}ae.length=oe+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,O=ae.length;Oe<O;Oe++){let le=ae[Oe],ye=Math.floor(le.start/4),Le=Math.ceil(le.count/4),Me=ye%T.width,De=Math.floor(ye/T.width),ut=Le,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Me,De,ut,Te,N,W,T.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function he(y,T,N){let W=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(W=i.TEXTURE_3D);let z=Ze(y,T),ae=T.source;t.bindTexture(W,y.__webglTexture,i.TEXTURE0+N);let oe=n.get(ae);if(ae.version!==oe.__version||z===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Te=It.getPrimaries(It.workingColorSpace),dt=T.colorSpace===ur?null:It.getPrimaries(T.colorSpace),Qe=T.colorSpace===ur||Te===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Y=v(T.image,!1,s.maxTextureSize);Y=Ge(T,Y);let Se=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),O=E(T.internalFormat,Se,Oe,T.normalized,T.colorSpace,T.isVideoTexture);He(W,T);let le,ye=T.mipmaps,Le=T.isVideoTexture!==!0,Me=oe.__version===void 0||z===!0,De=ae.dataReady,ut=M(T,Y);if(T.isDepthTexture)O=_(T.format===Hs,T.type),Me&&(Le?t.texStorage2D(i.TEXTURE_2D,1,O,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,O,Y.width,Y.height,0,Se,Oe,null));else if(T.isDataTexture)if(ye.length>0){Le&&Me&&t.texStorage2D(i.TEXTURE_2D,ut,O,ye[0].width,ye[0].height);for(let Te=0,dt=ye.length;Te<dt;Te++)le=ye[Te],Le?De&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Se,Oe,le.data):t.texImage2D(i.TEXTURE_2D,Te,O,le.width,le.height,0,Se,Oe,le.data);T.generateMipmaps=!1}else Le?(Me&&t.texStorage2D(i.TEXTURE_2D,ut,O,Y.width,Y.height),De&&ue(T,Y,Se,Oe)):t.texImage2D(i.TEXTURE_2D,0,O,Y.width,Y.height,0,Se,Oe,Y.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,O,ye[0].width,ye[0].height,Y.depth);for(let Te=0,dt=ye.length;Te<dt;Te++)if(le=ye[Te],T.format!==os)if(Se!==null)if(Le){if(De)if(T.layerUpdates.size>0){let Qe=N0(le.width,le.height,T.format,T.type);for(let ke of T.layerUpdates){let _t=le.data.subarray(ke*Qe/le.data.BYTES_PER_ELEMENT,(ke+1)*Qe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,ke,le.width,le.height,1,Se,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,Y.depth,Se,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,O,le.width,le.height,Y.depth,0,le.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,Y.depth,Se,Oe,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,O,le.width,le.height,Y.depth,0,Se,Oe,le.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Le&&Me&&t.texStorage2D(i.TEXTURE_2D,ut,O,ye[0].width,ye[0].height);for(let Te=0,dt=ye.length;Te<dt;Te++)le=ye[Te],T.format!==os?Se!==null?Le?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Se,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,O,le.width,le.height,0,le.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?De&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Se,Oe,le.data):t.texImage2D(i.TEXTURE_2D,Te,O,le.width,le.height,0,Se,Oe,le.data)}else if(T.isDataArrayTexture)if(Le){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,O,Y.width,Y.height,Y.depth),De)if(T.layerUpdates.size>0){let Te=N0(Y.width,Y.height,T.format,T.type);for(let dt of T.layerUpdates){let Qe=Y.data.subarray(dt*Te/Y.data.BYTES_PER_ELEMENT,(dt+1)*Te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,Y.width,Y.height,1,Se,Oe,Qe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Se,Oe,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,Y.width,Y.height,Y.depth,0,Se,Oe,Y.data);else if(T.isData3DTexture)Le?(Me&&t.texStorage3D(i.TEXTURE_3D,ut,O,Y.width,Y.height,Y.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Se,Oe,Y.data)):t.texImage3D(i.TEXTURE_3D,0,O,Y.width,Y.height,Y.depth,0,Se,Oe,Y.data);else if(T.isFramebufferTexture){if(Me)if(Le)t.texStorage2D(i.TEXTURE_2D,ut,O,Y.width,Y.height);else{let Te=Y.width,dt=Y.height;for(let Qe=0;Qe<ut;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,O,Te,dt,0,Se,Oe,null),Te>>=1,dt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Te=i.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==Te){Te.appendChild(Y),f.add(T),Te.onpaint=_t=>{let Dt=_t.changedElements;for(let mn of f)Dt.includes(mn.image)&&(mn.needsUpdate=!0)},Te.requestPaint();return}let dt;try{dt=Te.getElementImageDefaultSize(Y)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;Te.requestPaint();return}let Qe=Math.ceil(dt.width),ke=Math.ceil(dt.height);if(Qe===0||ke===0)return;(Me||y.__width!==Qe||y.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Qe,y.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Qe,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Le&&Me){let Te=ge(ye[0]);t.texStorage2D(i.TEXTURE_2D,ut,O,Te.width,Te.height)}for(let Te=0,dt=ye.length;Te<dt;Te++)le=ye[Te],Le?De&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Se,Oe,le):t.texImage2D(i.TEXTURE_2D,Te,O,Se,Oe,le);T.generateMipmaps=!1}else if(Le){if(Me){let Te=ge(Y);t.texStorage2D(i.TEXTURE_2D,ut,O,Te.width,Te.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Oe,Y)}else t.texImage2D(i.TEXTURE_2D,0,O,Se,Oe,Y);b(T)&&T.mipmapsAutoUpdate===!0&&S(W),oe.__version=ae.version,T.onUpdate&&T.onUpdate(T)}y.__version=T.version}function we(y,T,N){if(T.image.length!==6)return;let W=Ze(y,T),z=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+N);let ae=n.get(z);if(z.version!==ae.__version||W===!0){t.activeTexture(i.TEXTURE0+N);let oe=It.getPrimaries(It.workingColorSpace),q=T.colorSpace===ur?null:It.getPrimaries(T.colorSpace),Y=T.colorSpace===ur||oe===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let Se=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,O=[];for(let ke=0;ke<6;ke++)!Se&&!Oe?O[ke]=v(T.image[ke],!0,s.maxCubemapSize):O[ke]=Oe?T.image[ke].image:T.image[ke],O[ke]=Ge(T,O[ke]);let le=O[0],ye=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),Me=E(T.internalFormat,ye,Le,T.normalized,T.colorSpace),De=T.isVideoTexture!==!0,ut=ae.__version===void 0||W===!0,Te=z.dataReady,dt=M(T,le);He(i.TEXTURE_CUBE_MAP,T);let Qe;if(T.isDepthTexture){if(Me=_(T.format===Hs,T.type),ut)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,le.width,le.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Me,le.width,le.height,0,ye,Le,null)}else if(Se){De&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Me,le.width,le.height);for(let ke=0;ke<6;ke++){Qe=O[ke].mipmaps;for(let _t=0;_t<Qe.length;_t++){let Dt=Qe[_t];T.format!==os?ye!==null?De?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t,0,0,Dt.width,Dt.height,ye,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t,Me,Dt.width,Dt.height,0,Dt.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t,0,0,Dt.width,Dt.height,ye,Le,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t,Me,Dt.width,Dt.height,0,ye,Le,Dt.data)}}}else{if(Qe=T.mipmaps,De&&ut){Qe.length>0&&dt++;let ke=ge(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Me,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Oe){De?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,O[ke].width,O[ke].height,ye,Le,O[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Me,O[ke].width,O[ke].height,0,ye,Le,O[ke].data);for(let _t=0;_t<Qe.length;_t++){let mn=Qe[_t].image[ke].image;De?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t+1,0,0,mn.width,mn.height,ye,Le,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t+1,Me,mn.width,mn.height,0,ye,Le,mn.data)}}else{De?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ye,Le,O[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Me,ye,Le,O[ke]);for(let _t=0;_t<Qe.length;_t++){let Dt=Qe[_t];De?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t+1,0,0,ye,Le,Dt.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,_t+1,Me,ye,Le,Dt.image[ke])}}}b(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ae.__version=z.version,T.onUpdate&&T.onUpdate(T)}y.__version=T.version}function xe(y,T,N,W,z,ae){let oe=r.convert(N.format,N.colorSpace),q=r.convert(N.type),Y=E(N.internalFormat,oe,q,N.normalized,N.colorSpace),Se=n.get(T),Oe=n.get(N);if(Oe.__renderTarget=T,!Se.__hasExternalTextures){let O=Math.max(1,T.width>>ae),le=Math.max(1,T.height>>ae);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,ae,Y,O,le,T.depth,0,oe,q,null):t.texImage2D(z,ae,Y,O,le,0,oe,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,z,Oe.__webglTexture,0,Ae(T)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,z,Oe.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(y,T,N){if(i.bindRenderbuffer(i.RENDERBUFFER,y),T.depthBuffer){let W=T.depthTexture,z=W&&W.isDepthTexture?W.type:null,ae=_(T.stencilBuffer,z),oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(T),ae,T.width,T.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(T),ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,y)}else{let W=T.textures;for(let z=0;z<W.length;z++){let ae=W[z],oe=r.convert(ae.format,ae.colorSpace),q=r.convert(ae.type),Y=E(ae.internalFormat,oe,q,ae.normalized,ae.colorSpace);ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(T),Y,T.width,T.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(T),Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(y,T,N){let W=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(T.depthTexture);z.__renderTarget=T;let ae=W?T.depthTexture.image[0]:T.depthTexture.image;(!z.__webglTexture||ae.width!==T.width||ae.height!==T.height)&&(ae.width=T.width,ae.height=T.height,T.depthTexture.needsUpdate=!0),W?se(T.depthTexture,0):de(T.depthTexture,0);let oe=z.__webglTexture,q=Ae(T),Y=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,Se=T.depthTexture.format===Hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Os)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Y,oe,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Y,oe,0);else if(T.depthTexture.format===Hs)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Y,oe,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Y,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(y){let T=n.get(y),N=y.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==y.depthTexture){let W=y.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),W){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,W.removeEventListener("dispose",z)};W.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=W}if(y.depthTexture&&!T.__autoAllocateDepthBuffer)if(N)for(let W=0;W<6;W++)Ce(T.__webglFramebuffer[W],y,W);else y.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],y,0):Ce(T.__webglFramebuffer,y,0);else if(N){T.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[W]),T.__webglDepthbuffer[W]===void 0)T.__webglDepthbuffer[W]=i.createRenderbuffer(),te(T.__webglDepthbuffer[W],y,!1);else{let z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,ae)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),te(T.__webglDepthbuffer,y,!1);else{let z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(y,T,N){let W=n.get(y);T!==void 0&&xe(W.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Pe(y)}function Xe(y){let T=y.texture,N=n.get(y),W=n.get(T);y.addEventListener("dispose",D),R(y);let z=y.textures,ae=y.isWebGLCubeRenderTarget===!0,oe=z.length>1;if(oe||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=T.version,o.memory.textures++),ae){N.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){N.__webglFramebuffer[q]=[];for(let Y=0;Y<T.mipmaps.length;Y++)N.__webglFramebuffer[q][Y]=i.createFramebuffer()}else N.__webglFramebuffer[q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){N.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)N.__webglFramebuffer[q]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(oe)for(let q=0,Y=z.length;q<Y;q++){let Se=n.get(z[q]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&ne(y)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let q=0;q<z.length;q++){let Y=z[q];N.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[q]);let Se=r.convert(Y.format,Y.colorSpace),Oe=r.convert(Y.type),O=E(Y.internalFormat,Se,Oe,Y.normalized,Y.colorSpace,y.isXRRenderTarget===!0),le=Ae(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,O,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,N.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),te(N.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),He(i.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)xe(N.__webglFramebuffer[q][Y],y,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else xe(N.__webglFramebuffer[q],y,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);b(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let q=0,Y=z.length;q<Y;q++){let Se=z[q],Oe=n.get(Se),O=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(O=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Oe.__webglTexture),He(O,Se),xe(N.__webglFramebuffer,y,Se,i.COLOR_ATTACHMENT0+q,O,0),b(Se)&&S(O)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,W.__webglTexture),He(q,T),T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)xe(N.__webglFramebuffer[Y],y,T,i.COLOR_ATTACHMENT0,q,Y);else xe(N.__webglFramebuffer,y,T,i.COLOR_ATTACHMENT0,q,0);b(T)?S(q):T.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Pe(y)}function B(y){let T=y.textures;for(let N=0,W=T.length;N<W;N++){let z=T[N];if(b(z)&&z.mipmapsAutoUpdate===!0){let ae=w(y),oe=n.get(z).__webglTexture;t.bindTexture(ae,oe),S(ae),t.unbindTexture()}}}let it=[];function lt(y){if(y.samples>0){if(ne(y)===!1){let T=y.textures,N=y.width,W=y.height,z=i.COLOR_BUFFER_BIT,ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(y),q=T.length>1;if(q)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Se]);let Oe=n.get(T[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,N,W,0,0,N,W,z,i.NEAREST),l===!0&&(it.length=0,it.push(i.COLOR_ATTACHMENT0+Se),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&it.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Se]);let Oe=n.get(T[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let T=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ae(y){return Math.min(s.maxSamples,y.samples)}function ne(y){let T=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function st(y){let T=o.render.frame;u.get(y)!==T&&(u.set(y,T),y.update())}function Ge(y,T){let N=y.colorSpace,W=y.format,z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||N!==$l&&N!==ur&&(It.getTransfer(N)===Gt?(W!==os||z!==Ri)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",N)),T}function ge(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=ie,this.getTextureUnits=ve,this.setTextureUnits=Ie,this.setTexture2D=de,this.setTexture2DArray=re,this.setTexture3D=fe,this.setTextureCube=se,this.rebindTextures=Ne,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ne,this.dispose=H}function cR(i,e){function t(n,s=ur){let r,o=It.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===uf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===M0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===S0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===y0)return i.BYTE;if(n===v0)return i.SHORT;if(n===Ga)return i.UNSIGNED_SHORT;if(n===cf)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===b0)return i.ALPHA;if(n===T0)return i.RGB;if(n===os)return i.RGBA;if(n===Os)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===ff)return i.RED;if(n===df)return i.RED_INTEGER;if(n===Br)return i.RG;if(n===pf)return i.RG_INTEGER;if(n===mf)return i.RGBA_INTEGER;if(n===Hc||n===kc||n===Vc||n===zc)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gf||n===_f||n===xf||n===yf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_f)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vf||n===Mf||n===Sf||n===bf||n===Tf||n===Gc||n===Ef)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vf||n===Mf)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bf)return r.COMPRESSED_R11_EAC;if(n===Tf)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gc)return r.COMPRESSED_RG11_EAC;if(n===Ef)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wf||n===Af||n===Rf||n===Cf||n===Pf||n===If||n===Df||n===Lf||n===Nf||n===Ff||n===Of||n===Uf||n===Bf||n===Hf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Af)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===If)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Df)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ff)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Of)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hf)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kf||n===Vf||n===zf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kf)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gf||n===Wf||n===Wc||n===Xf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,K0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:uR,fragmentShader:hR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$0=class extends ys{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new K0,g={},v=t.getContextAttributes(),b=null,S=null,w=[],E=[],_=new Re,M=null,R=null,A=new ci;A.viewport=new Wt;let P=new ci;P.viewport=new Wt;let D=[A,P],I=new nf,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let de=w[j];return de===void 0&&(de=new Ra,w[j]=de),de.getTargetRaySpace()},this.getControllerGrip=function(j){let de=w[j];return de===void 0&&(de=new Ra,w[j]=de),de.getGripSpace()},this.getHand=function(j){let de=w[j];return de===void 0&&(de=new Ra,w[j]=de),de.getHandSpace()};function G(j){let de=E.indexOf(j.inputSource);if(de===-1)return;let re=w[de];re!==void 0&&(re.update(j.inputSource,j.frame,c||o),re.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let j=0;j<w.length;j++){let de=E[j];de!==null&&(E[j]=null,w[j].disconnect(de))}F=null,H=null,p.reset();for(let j in g)delete g[j];if(e.setRenderTarget(b),d=null,h=null,f=null,s=null,S=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,fe=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?Hs:Os,fe=v.stencil?Eo:Ts);let ce={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new In(h.textureWidth,h.textureHeight,{format:os,type:Ri,depthTexture:new rr(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new In(d.framebufferWidth,d.framebufferHeight,{format:os,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(j){for(let de=0;de<j.removed.length;de++){let re=j.removed[de],fe=E.indexOf(re);fe>=0&&(E[fe]=null,w[fe].disconnect(re))}for(let de=0;de<j.added.length;de++){let re=j.added[de],fe=E.indexOf(re);if(fe===-1){for(let ce=0;ce<w.length;ce++)if(ce>=E.length){E.push(re),fe=ce;break}else if(E[ce]===null){E[ce]=re,fe=ce;break}if(fe===-1)break}let se=w[fe];se&&se.connect(re)}}function V(j,de){de===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(de.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let de=j.near,re=j.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(re=p.depthFar)),I.near=P.near=A.near=de,I.far=P.far=A.far=re,(F!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,H=I.far),I.layers.mask=j.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let fe=j.parent,se=I.cameras;V(I,fe);for(let ce=0;ce<se.length;ce++)V(se[ce],fe);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),ie(j,I,fe)};function ie(j,de,re){re===null?j.matrix.copy(de.matrixWorld):(j.matrix.copy(re.matrixWorld),j.matrix.invert(),j.matrix.multiply(de.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(j){return g[j]};let ve=null;function Ie(j,de){if(u=de.getViewerPose(c||o),m=de,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let fe=!1;re.length!==I.cameras.length&&(I.cameras.length=0,fe=!0);for(let _e=0;_e<re.length;_e++){let He=re[_e],Ze=null;if(d!==null)Ze=d.getViewport(He);else{let ue=f.getViewSubImage(h,He);Ze=ue.viewport,_e===0&&(e.setRenderTargetTextures(S,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(S))}let Q=D[_e];Q===void 0&&(Q=new ci,Q.layers.enable(_e),Q.viewport=new Wt,D[_e]=Q),Q.matrix.fromArray(He.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(He.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),_e===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),fe===!0&&I.cameras.push(Q)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let _e=f.getDepthInformation(re[0]);_e&&_e.isValid&&_e.texture&&p.init(_e,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<re.length;_e++){let He=re[_e].camera;if(He){let Ze=g[He];Ze||(Ze=new lc,g[He]=Ze);let Q=f.getCameraImage(He);Ze.sourceTexture=Q}}}}for(let re=0;re<w.length;re++){let fe=E[re],se=w[re];fe!==null&&se!==void 0&&se.update(fe,de,c||o)}ve&&ve(j,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let Ke=new Ny;Ke.setAnimationLoop(Ie),this.setAnimationLoop=function(j){ve=j},this.dispose=function(){}}},fR=new bt,Wy=new St;Wy.set(-1,0,0,0,1,0,0,0,1);function dR(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,I0(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,b,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===$n&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===$n&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,S=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(fR.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wy),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pR(i,e,t,n){let s={},r={};function o(v,b){let S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,b){let S=s[v.id];S===void 0&&(m(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let w=b.program;n.updateUBOMapping(v,w);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let b=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],S=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,_=S.length;E<_;E++){let M=S[E];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)u(M[R],E,R,w);else u(M,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,S,w){if(h(v,b,S,w)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let A=_[R],P=x(A,!0);f(A,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function f(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function h(v,b,S,w){let E=v.value,_=b+"_"+S;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);let M=w[_],R=!1;for(let A=0;A<E.length;A++)d(E[A],M,A)===!0&&(R=!0);return R}return d(E,w,_)}function d(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let w=b[S];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let b=v.uniforms,S=0,w=16;for(let _=0,M=b.length;_<M;_++){let R=Array.isArray(b[_])?b[_]:[b[_]];for(let A=0,P=R.length;A<P;A++){let D=R[A],I=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(b[_])||Array.isArray(D.value),H=S;for(let U=0,X=I.length;U<X;U++){let V=I[U],ie=x(V,F),ve=S%w,Ie=ve%ie.boundary,Ke=ve+Ie;S+=Ie,Ke!==0&&w-Ke<ie.storage&&(S+=w-Ke),U===0&&(H=S),S+=ie.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((S-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let E=S%w;return E>0&&(S+=w-E),v.__size=S,v.__cache={},this}function x(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var mR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vs=null;function gR(){return Vs===null&&(Vs=new Da(mR,16,16,Br,zn),Vs.name="DFG_LUT",Vs.minFilter=Mi,Vs.magFilter=Mi,Vs.wrapS=Ns,Vs.wrapT=Ns,Vs.generateMipmaps=!1,Vs.needsUpdate=!0),Vs}var jf=class{constructor(e={}){let{canvas:t=jx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ri}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([mf,pf,df]),g=new Set([Ri,Ts,Ga,Eo,uf,hf]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,_=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,D=null,I=null,F=null,H=null;this._outputColorSpace=an;let G=0,U=0,X=null,V=-1,ie=null,ve=new Wt,Ie=new Wt,Ke=null,j=new nt(0),de=0,re=t.width,fe=t.height,se=1,ce=null,ze=null,_e=new Wt(0,0,re,fe),He=new Wt(0,0,re,fe),Ze=!1,Q=new Ir,ue=new kh,he=!1,we=!1,xe=new bt,te=new L,Ce=new Wt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Xe(){return X===null?se:1}let B=n;function it(C,k){return t.getContext(C,k)}let lt,Ae,ne,st,Ge,ge,y,T,N,W,z,ae,oe,q,Y,Se,Oe,O,le,ye,Le,Me,De;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),B===null){let k="webgl2";if(B=it(k,C),B===null)throw it(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(C){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),vt("WebGLRenderer: "+C.message),C}function ut(){lt=new A2(B),lt.init(),Le=new cR(B,lt),Ae=new g2(B,lt,e,Le),ne=new aR(B,lt),Ae.reversedDepthBuffer&&h&&ne.buffers.depth.setReversed(!0),I=B.createFramebuffer(),F=B.createFramebuffer(),H=B.createFramebuffer(),st=new P2(B),Ge=new YA,ge=new lR(B,lt,ne,Ge,Ae,Le,st),y=new w2(A),T=new CT(B),Me=new p2(B,T),N=new R2(B,T,st,Me),W=new D2(B,N,T,Me,st),O=new I2(B,Ae,ge),Y=new _2(Ge),z=new qA(A,y,lt,Ae,Me,Y),ae=new dR(A,Ge),oe=new KA,q=new tR(lt),Oe=new d2(A,y,ne,W,m,l),Se=new oR(A,W,Ae),De=new pR(B,st,Ae,ne),le=new m2(B,lt,st),ye=new C2(B,lt,st),st.programs=z.programs,A.capabilities=Ae,A.extensions=lt,A.properties=Ge,A.renderLists=oe,A.shadowMap=Se,A.state=ne,A.info=st}x!==Ri&&(R=new N2(x,t.width,t.height,a,s,r));let Te=new $0(A,B);this.xr=Te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=lt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=lt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(C){C===void 0||C===se||(se=C,this.setSize(re,fe,!1))},this.getSize=function(C){return C.set(re,fe)},this.setSize=function(C,k,ee=!0){if(Te.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}re=C,fe=k,t.width=Math.floor(C*se),t.height=Math.floor(k*se),ee===!0&&(t.style.width=C+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(re*se,fe*se).floor()},this.setDrawingBufferSize=function(C,k,ee){re=C,fe=k,se=ee,t.width=Math.floor(C*ee),t.height=Math.floor(k*ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(x===Ri){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ve)},this.getViewport=function(C){return C.copy(_e)},this.setViewport=function(C,k,ee,$){C.isVector4?_e.set(C.x,C.y,C.z,C.w):_e.set(C,k,ee,$),ne.viewport(ve.copy(_e).multiplyScalar(Xe()).round())},this.getScissor=function(C){return C.copy(He)},this.setScissor=function(C,k,ee,$){C.isVector4?He.set(C.x,C.y,C.z,C.w):He.set(C,k,ee,$),ne.scissor(Ie.copy(He).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(C){ne.setScissorTest(Ze=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){ze=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,ee=!0){let $=0;if(C){let K=!1;if(X!==null){let Ve=X.texture.format;K=p.has(Ve)}if(K){let Ve=X.texture.type,je=g.has(Ve),Ue=Oe.getClearColor(),We=Oe.getClearAlpha(),ht=Ue.r,pt=Ue.g,ft=Ue.b;je?(v[0]=ht,v[1]=pt,v[2]=ft,v[3]=We,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=ht,b[1]=pt,b[2]=ft,b[3]=We,B.clearBufferiv(B.COLOR,0,b))}else $|=B.COLOR_BUFFER_BIT}k&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),R!==null&&R.dispose(),Oe.dispose(),oe.dispose(),q.dispose(),ge.dispose(),Ge.dispose(),y.dispose(),W.dispose(),N.dispose(),Me.dispose(),De.dispose(),z.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",si),Te.removeEventListener("sessionend",ji),pe.stop()};function dt(C){C.preventDefault(),jl("WebGLRenderer: Context Lost."),P=!0}function Qe(){jl("WebGLRenderer: Context Restored."),P=!1;let C=st.autoReset,k=Se.enabled,ee=Se.autoUpdate,$=Se.needsUpdate,K=Se.type;ut(),st.autoReset=C,Se.enabled=k,Se.autoUpdate=ee,Se.needsUpdate=$,Se.type=K}function ke(C){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function _t(C){let k=C.target;k.removeEventListener("dispose",_t),Dt(k)}function Dt(C){mn(C),Ge.remove(C)}function mn(C){let k=Ge.get(C).programs;k!==void 0&&(k.forEach(function(ee){z.releaseProgram(ee)}),(C.isShaderMaterial||C.isNodeMaterial)&&z.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,ee,$,K,Ve){k===null&&(k=Pe);let je=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ue=qt(C,k,ee,$,K);ne.setMaterial($,je);let We=ee.index,ht=1;if($.wireframe===!0){if(We=N.getWireframeAttribute(ee),We===void 0)return;ht=2}let pt=ee.drawRange,ft=ee.attributes.position,Ye=pt.start*ht,xt=(pt.start+pt.count)*ht;Ve!==null&&(Ye=Math.max(Ye,Ve.start*ht),xt=Math.min(xt,(Ve.start+Ve.count)*ht)),We!==null?(Ye=Math.max(Ye,0),xt=Math.min(xt,We.count)):ft!=null&&(Ye=Math.max(Ye,0),xt=Math.min(xt,ft.count));let Ft=xt-Ye;if(Ft<0||Ft===1/0)return;Me.setup(K,$,Ue,ee,We);let Bt,Yt=le;if(We!==null&&(Bt=T.get(We),Yt=ye,Yt.setIndex(Bt)),K.isMesh)$.wireframe===!0?(ne.setLineWidth($.wireframeLinewidth*Xe()),Yt.setMode(B.LINES)):Yt.setMode(B.TRIANGLES);else if(K.isLine){let On=$.linewidth;On===void 0&&(On=1),ne.setLineWidth(On*Xe()),K.isLineSegments?Yt.setMode(B.LINES):K.isLineLoop?Yt.setMode(B.LINE_LOOP):Yt.setMode(B.LINE_STRIP)}else K.isPoints?Yt.setMode(B.POINTS):K.isSprite&&Yt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let On=K._multiDrawStarts,J=K._multiDrawCounts,et=K._multiDrawCount,me=We?T.get(We).bytesPerElement:1,Ee=Ge.get($).currentProgram.getUniforms();for(let Mt=0;Mt<et;Mt++)Ee.setValue(B,"_gl_DrawID",Mt),Yt.render(On[Mt]/me,J[Mt])}else if(K.isInstancedMesh)Yt.renderInstances(Ye,Ft,K.count);else if(ee.isInstancedBufferGeometry){let On=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,J=Math.min(ee.instanceCount,On);Yt.renderInstances(Ye,Ft,J)}else Yt.render(Ye,Ft)};function Vn(C,k,ee,$){D!==null&&C.isNodeMaterial&&D.setObject($,C),he===!0&&Y.setState(C,ee,!1),C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=$n,C.needsUpdate=!0,Fe(C,k,$),C.side=Us,C.needsUpdate=!0,Fe(C,k,$),C.side=vn):Fe(C,k,$)}this.compile=function(C,k,ee=null){ee===null&&(ee=C),D!==null&&D.renderStart(C,k,ee),E=q.get(ee),E.init(k),M.push(E),ee.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),C!==ee&&C.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),we=this.localClippingEnabled,he=Y.init(this.clippingPlanes,we),he===!0&&Y.setGlobalState(this.clippingPlanes,k),D!==null&&Se.render(E.state.shadowsArray,ee,k);let $=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ve=K.material;if(Ve)if(Array.isArray(Ve))for(let je=0;je<Ve.length;je++){let Ue=Ve[je];Vn(Ue,ee,k,K),$.add(Ue)}else Vn(Ve,ee,k,K),$.add(Ve)}),E=M.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(C,k,ee=null){let $=this.compile(C,k,ee);return new Promise(K=>{function Ve(){if($.forEach(function(je){let We=Ge.get(je).currentProgram;(We===void 0||We.isReady())&&$.delete(je)}),$.size===0){K(C);return}setTimeout(Ve,10)}lt.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let tn=null;function gi(C){tn&&tn(C)}function si(){pe.stop()}function ji(){pe.start()}let pe=new Ny;pe.setAnimationLoop(gi),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(C){tn=C,Te.setAnimationLoop(C),C===null?pe.stop():pe.start()},Te.addEventListener("sessionstart",si),Te.addEventListener("sessionend",ji),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(C,k);let ee=Te.enabled===!0&&Te.isPresenting===!0,$=R!==null&&(X===null||ee)&&R.begin(A,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(k),k=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,k,X),E=q.get(C,M.length),E.init(k),E.state.textureUnits=ge.getTextureUnits(),M.push(E),xe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ue.setFromArrayCamera(k):Q.setFromProjectionMatrix(xe,ts,k.reversedDepth),we=this.localClippingEnabled,he=Y.init(this.clippingPlanes,we),w=oe.get(C,_.length),w.init(),_.push(w),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let je=A.xr.getDepthSensingMesh();je!==null&&zt(je,k,-1/0,A.sortObjects)}zt(C,k,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(ce,ze),Ne=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ne&&Oe.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),he===!0&&Y.beginShadows();let K=E.state.shadowsArray;if(Se.render(K,C,k),he===!0&&Y.endShadows(),($&&R.hasRenderPass())===!1){let je=w.opaque,Ue=w.transmissive;if(E.setupLights(),k.isArrayCamera){let We=k.cameras;if(Ue.length>0)for(let ht=0,pt=We.length;ht<pt;ht++){let ft=We[ht];$t(je,Ue,C,ft)}Ne&&Oe.render(C);for(let ht=0,pt=We.length;ht<pt;ht++){let ft=We[ht];ri(w,C,ft,ft.viewport)}}else Ue.length>0&&$t(je,Ue,C,k),Ne&&Oe.render(C),ri(w,C,k)}X!==null&&U===0&&(ge.updateMultisampleRenderTarget(X),ge.updateRenderTargetMipmap(X)),$&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,k),Me.resetDefaultState(),V=-1,ie=null,M.pop(),M.length>0?(E=M[M.length-1],ge.setTextureUnits(E.state.textureUnits),he===!0&&Y.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,D!==null&&D.renderEnd()};function zt(C,k,ee,$){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let je=k.isArrayCamera?ue:Q;if(!C.frustumCulled||C.intersectsFrustum(je)){$&&Ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xe);let Ue=W.update(C),We=C.material;We.visible&&w.push(C,Ue,We,ee,Ce.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let je=k.isArrayCamera?ue:Q;if(!C.frustumCulled||C.intersectsFrustum(je)){let Ue=W.update(C),We=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ce.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ce.copy(Ue.boundingSphere.center)),Ce.applyMatrix4(C.matrixWorld).applyMatrix4(xe)),Array.isArray(We)){let ht=Ue.groups;for(let pt=0,ft=ht.length;pt<ft;pt++){let Ye=ht[pt],xt=We[Ye.materialIndex];xt&&xt.visible&&w.push(C,Ue,xt,ee,Ce.z,Ye,k)}}else We.visible&&w.push(C,Ue,We,ee,Ce.z,null,k)}}}let Ve=C.children;for(let je=0,Ue=Ve.length;je<Ue;je++)zt(Ve[je],k,ee,$)}function ri(C,k,ee,$){let{opaque:K,transmissive:Ve,transparent:je}=C;E.setupLightsView(ee),he===!0&&Y.setGlobalState(A.clippingPlanes,ee),$&&ne.viewport(ve.copy($)),K.length>0&&Kt(K,k,ee),Ve.length>0&&Kt(Ve,k,ee),je.length>0&&Kt(je,k,ee),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function $t(C,k,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Ye=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new In(1,1,{generateMipmaps:!0,type:Ye?zn:Ri,minFilter:To,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Ve=E.state.transmissionRenderTarget[$.id],je=$.viewport||ve;Ve.setSize(je.z*A.transmissionResolutionScale,je.w*A.transmissionResolutionScale);let Ue=A.getRenderTarget(),We=A.getActiveCubeFace(),ht=A.getActiveMipmapLevel();A.setRenderTarget(Ve),A.getClearColor(j),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),Ne&&Oe.render(ee);let pt=A.toneMapping;A.toneMapping=Bs;let ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),he===!0&&Y.setGlobalState(A.clippingPlanes,$),Kt(C,ee,$),ge.updateMultisampleRenderTarget(Ve),ge.updateRenderTargetMipmap(Ve),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let xt=0,Ft=k.length;xt<Ft;xt++){let Bt=k[xt],{object:Yt,geometry:On,material:J,group:et}=Bt;if(J.side===vn&&Yt.layers.test($.layers)){let me=J.side;J.side=$n,J.needsUpdate=!0,Fn(Yt,ee,$,On,J,et),J.side=me,J.needsUpdate=!0,Ye=!0}}Ye===!0&&(ge.updateMultisampleRenderTarget(Ve),ge.updateRenderTargetMipmap(Ve))}A.setRenderTarget(Ue,We,ht),A.setClearColor(j,de),ft!==void 0&&($.viewport=ft),A.toneMapping=pt}function Kt(C,k,ee){let $=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Ve=C.length;K<Ve;K++){let je=C[K],{object:Ue,geometry:We,group:ht}=je,pt=je.material;pt.allowOverride===!0&&$!==null&&(pt=$),Ue.layers.test(ee.layers)&&Fn(Ue,k,ee,We,pt,ht)}}function Fn(C,k,ee,$,K,Ve){D!==null&&K.isNodeMaterial&&D.setObject(C,K),C.onBeforeRender(A,k,ee,$,K,Ve),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(A,k,ee,$,C,Ve),K.transparent===!0&&K.side===vn&&K.forceSinglePass===!1?(K.side=$n,K.needsUpdate=!0,A.renderBufferDirect(ee,k,$,K,C,Ve),K.side=Us,K.needsUpdate=!0,A.renderBufferDirect(ee,k,$,K,C,Ve),K.side=vn):A.renderBufferDirect(ee,k,$,K,C,Ve),C.onAfterRender(A,k,ee,$,K,Ve)}function Oi(C){let k=0;for(let ee of C)ee.texture!==null&&k++;return k}function Fe(C,k,ee){k.isScene!==!0&&(k=Pe);let $=Ge.get(C),K=E.state.lights,Ve=E.state.shadowsArray,je=K.state.version,Ue=z.getParameters(C,K.state,Ve,k,ee,E.state.lightProbeGridArray),We=z.getProgramCacheKey(Ue),ht=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let pt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=y.get(C.envMap||$.environment,pt),$.envMapRotation=$.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,ht===void 0&&(C.addEventListener("dispose",_t),ht=new Map,$.programs=ht,$.programVariants=new Map);let ft=ht.get(We);if(ft!==void 0){if($.currentProgram===ft&&$.lightsStateVersion===je)return rn(C,Ue),ft}else Ue.uniforms=z.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,ee,Ue),C.onBeforeCompile(Ue,A),ft=z.acquireProgram(Ue,We),ht.set(We,ft),$.uniforms=Ue.uniforms;let Ye=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=Y.uniform),rn(C,Ue),$.needsLights=on(C),$.lightsStateVersion=je,$.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.sunLights.value=K.state.sun,Ye.sunLightShadows.value=K.state.sunShadow,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.sunShadowMatrix.value=K.state.sunShadowMatrix,Ye.sunShadowCascade.value=K.state.sunShadowCascade,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Oi(E.state.lightProbeGridArray),$.currentProgram=ft,$.uniformsList=null,ft}function Et(C,k,ee,$,K){let Ve=Ge.get(C),je=Ve.currentProgram.id+","+$+","+K,Ue=Ve.programVariants.get(je);return Ue===void 0?(Ue=Fe(C,k,ee),Ve.programVariants.set(je,Ue)):(Ve.currentProgram=Ue,Ve.uniformsList=null,Ve.outputColorSpace=$,Ve.toneMapping=K),Ue}function wt(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Wa.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function rn(C,k){let ee=Ge.get(C);ee.outputColorSpace=k.outputColorSpace,ee.batching=k.batching,ee.batchingColor=k.batchingColor,ee.instancing=k.instancing,ee.instancingColor=k.instancingColor,ee.instancingMorph=k.instancingMorph,ee.skinning=k.skinning,ee.morphTargets=k.morphTargets,ee.morphNormals=k.morphNormals,ee.morphColors=k.morphColors,ee.morphTargetsCount=k.morphTargetsCount,ee.numClippingPlanes=k.numClippingPlanes,ee.numIntersection=k.numClipIntersection,ee.vertexAlphas=k.vertexAlphas,ee.vertexTangents=k.vertexTangents,ee.toneMapping=k.toneMapping}function qt(C,k,ee,$,K){k.isScene!==!0&&(k=Pe),ge.resetTextureUnits();let Ve=k.fog,je=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,Ue=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:It.workingColorSpace,We=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ht=y.get($.envMap||je,We),pt=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ft=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ye=!!ee.morphAttributes.position,xt=!!ee.morphAttributes.normal,Ft=!!ee.morphAttributes.color,Bt=Bs;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Bt=A.toneMapping);let Yt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,On=Yt!==void 0?Yt.length:0,J=Ge.get($),et=E.state.lights;if(he===!0&&(we===!0||C!==ie)){let Jt=C===ie&&$.id===V;Y.setState($,C,Jt)}let me=!1,Ee=!1;$.version===J.__version?J.needsLights&&J.lightsStateVersion!==et.state.version||K.isBatchedMesh&&J.batching===!1||!K.isBatchedMesh&&J.batching===!0||K.isBatchedMesh&&J.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&J.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&J.instancing===!1||!K.isInstancedMesh&&J.instancing===!0||K.isSkinnedMesh&&J.skinning===!1||!K.isSkinnedMesh&&J.skinning===!0||K.isInstancedMesh&&J.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&J.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&J.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&J.instancingMorph===!1&&K.morphTexture!==null||J.envMap!==ht||$.fog===!0&&J.fog!==Ve||J.numClippingPlanes!==void 0&&(J.numClippingPlanes!==Y.numPlanes||J.numIntersection!==Y.numIntersection)||J.vertexAlphas!==pt||J.vertexTangents!==ft||J.morphTargets!==Ye||J.morphNormals!==xt||J.morphColors!==Ft||J.morphTargetsCount!==On||J.numLightProbeGrids!==Oi(E.state.lightProbeGridArray)?me=!0:(J.outputColorSpace!==Ue||J.toneMapping!==Bt)&&(Ee=!0):(me=!0,J.__version=$.version);let Mt=J.currentProgram;(me===!0||Ee===!0)&&(Mt=Ee===!0?Et($,k,K,Ue,Bt):Fe($,k,K),D&&$.isNodeMaterial&&D.onUpdateProgram($,Mt,J));let qn=!1,_n=!1,Un=!1,Rt=Mt.getUniforms(),nn=J.uniforms;if(ne.useProgram(Mt.program)&&(qn=!0,_n=!0,Un=!0),$.id!==V&&(V=$.id,_n=!0),qn||ie!==C){ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Rt.setValue(B,"projectionMatrix",C.projectionMatrix),Rt.setValue(B,"viewMatrix",C.matrixWorldInverse);let Pn=Rt.map.cameraPosition;Pn!==void 0&&Pn.setValue(B,te.setFromMatrixPosition(C.matrixWorld)),Ae.logarithmicDepthBuffer&&Rt.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Rt.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),ie!==C&&(ie=C,_n=!0,Un=!0)}if(J.needsLights&&(et.state.sunShadowMap.length>0&&Rt.setValue(B,"sunShadowMap",et.state.sunShadowMap,ge),et.state.directionalShadowMap.length>0&&Rt.setValue(B,"directionalShadowMap",et.state.directionalShadowMap,ge),et.state.spotShadowMap.length>0&&Rt.setValue(B,"spotShadowMap",et.state.spotShadowMap,ge),et.state.pointShadowMap.length>0&&Rt.setValue(B,"pointShadowMap",et.state.pointShadowMap,ge)),K.isSkinnedMesh){Rt.setOptional(B,K,"bindMatrix"),Rt.setOptional(B,K,"bindMatrixInverse");let Jt=K.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Rt.setValue(B,"boneTexture",Jt.boneTexture,ge))}K.isBatchedMesh&&(Rt.setOptional(B,K,"batchingTexture"),Rt.setValue(B,"batchingTexture",K._matricesTexture,ge),Rt.setOptional(B,K,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",K._indirectTexture,ge),Rt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Rt.setValue(B,"batchingColorTexture",K._colorsTexture,ge));let Ui=ee.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&O.update(K,ee,Mt),(_n||J.receiveShadow!==K.receiveShadow)&&(J.receiveShadow=K.receiveShadow,Rt.setValue(B,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(nn.envMapIntensity.value=k.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=gR()),_n){if(Rt.setValue(B,"toneMappingExposure",A.toneMappingExposure),J.needsLights&&Cn(nn,Un),Ve&&$.fog===!0&&ae.refreshFogUniforms(nn,Ve),ae.refreshMaterialUniforms(nn,$,se,fe,E.state.transmissionRenderTarget[C.id]),J.needsLights&&J.numLightProbeGrids>0){let Jt=S,Pn=0;for(let oi of E.state.lightProbeGridArray)oi.texture!==null&&(Jt.textures[Pn]=oi.texture,Jt.min[Pn]=oi.boundingBox.min,Jt.max[Pn]=oi.boundingBox.max,Jt.resolution[Pn]=oi.resolution,Jt.intensity[Pn]=oi.intensity,Pn++);for(let oi in Jt)Jt[oi].length=Pn;nn.probesSH.value=Jt.textures,nn.probesMin.value=Jt.min,nn.probesMax.value=Jt.max,nn.probesResolution.value=Jt.resolution,nn.probesIntensity.value=Jt.intensity}Wa.upload(B,wt(J),nn,ge)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Wa.upload(B,wt(J),nn,ge),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Rt.setValue(B,"center",K.center),Rt.setValue(B,"modelViewMatrix",K.modelViewMatrix),Rt.setValue(B,"normalMatrix",K.normalMatrix),Rt.setValue(B,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let Jt=$.uniformsGroups;for(let Pn=0,oi=Jt.length;Pn<oi;Pn++){let _i=Jt[Pn];De.update(_i,Mt),De.bind(_i,Mt)}}return Mt}function Cn(C,k){C.ambientLightColor.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function on(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,k,ee){let $=Ge.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ge.get(C.texture).__webglTexture=k,Ge.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let ee=Ge.get(C);ee.__webglFramebuffer=k,ee.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,ee=0){X=C,G=k,U=ee;let $=null,K=!1,Ve=!1;if(C){let Ue=Ge.get(C);if(Ue.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(B.FRAMEBUFFER,Ue.__webglFramebuffer),ve.copy(C.viewport),Ie.copy(C.scissor),Ke=C.scissorTest,ne.viewport(ve),ne.scissor(Ie),ne.setScissorTest(Ke),V=-1;return}else if(Ue.__webglFramebuffer===void 0)ge.setupRenderTarget(C);else if(Ue.__hasExternalTextures)ge.rebindTextures(C,Ge.get(C.texture).__webglTexture,Ge.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let pt=C.depthTexture;if(Ue.__boundDepthTexture!==pt){if(pt!==null&&Ge.has(pt)&&(C.width!==pt.image.width||C.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ve=!0);let ht=Ge.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ht[k])?$=ht[k][ee]:$=ht[k],K=!0):C.samples>0&&ge.useMultisampledRTT(C)===!1?$=Ge.get(C).__webglMultisampledFramebuffer:Array.isArray(ht)?$=ht[ee]:$=ht,ve.copy(C.viewport),Ie.copy(C.scissor),Ke=C.scissorTest}else ve.copy(_e).multiplyScalar(se).round(),Ie.copy(He).multiplyScalar(se).round(),Ke=Ze;if(ee!==0&&($=I),ne.bindFramebuffer(B.FRAMEBUFFER,$)&&ne.drawBuffers(C,$),ne.viewport(ve),ne.scissor(Ie),ne.setScissorTest(Ke),K){let Ue=Ge.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ue.__webglTexture,ee)}else if(Ve){let Ue=k;for(let We=0;We<C.textures.length;We++){let ht=Ge.get(C.textures[We]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+We,ht.__webglTexture,ee,Ue)}}else if(C!==null&&ee!==0){let Ue=Ge.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ue.__webglTexture,ee)}V=-1};function gn(C){let k=Ge.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=Ae.textureFormatReadable(C.format),k.__typeReadable=Ae.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,ee,$,K,Ve,je,Ue=0){if(!(C&&C.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We){let ht=ne.getBoundFramebuffer(B.READ_FRAMEBUFFER);ne.bindFramebuffer(B.READ_FRAMEBUFFER,We);try{let pt=C.textures[Ue],ft=pt.format,Ye=pt.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ue);let xt=gn(pt);if(xt.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-$&&ee>=0&&ee<=C.height-K&&B.readPixels(k,ee,$,K,Le.convert(ft),Le.convert(Ye),Ve)}finally{ne.bindFramebuffer(B.READ_FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(C,k,ee,$,K,Ve,je,Ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We)if(k>=0&&k<=C.width-$&&ee>=0&&ee<=C.height-K){let ht=ne.getBoundFramebuffer(B.READ_FRAMEBUFFER);ne.bindFramebuffer(B.READ_FRAMEBUFFER,We);let pt=C.textures[Ue],ft=pt.format,Ye=pt.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ue);let xt=gn(pt);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.bufferData(B.PIXEL_PACK_BUFFER,Ve.byteLength,B.STREAM_READ),B.readPixels(k,ee,$,K,Le.convert(ft),Le.convert(Ye),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(B.READ_FRAMEBUFFER,ht);let Bt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ty(B,Bt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ft),B.deleteSync(Bt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,ee=0){let $=Math.pow(2,-ee),K=Math.floor(C.image.width*$),Ve=Math.floor(C.image.height*$),je=k!==null?k.x:0,Ue=k!==null?k.y:0;ge.setTexture2D(C,0),ne.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,je,Ue,K,Ve),ne.unbindTexture()},this.copyTextureToTexture=function(C,k,ee=null,$=null,K=0,Ve=0){let je,Ue,We,ht,pt,ft,Ye,xt,Ft,Bt=C.isCompressedTexture?C.mipmaps[Ve]:C.image;if(ee!==null)je=ee.max.x-ee.min.x,Ue=ee.max.y-ee.min.y,We=ee.isBox3?ee.max.z-ee.min.z:1,ht=ee.min.x,pt=ee.min.y,ft=ee.isBox3?ee.min.z:0;else{let Rt=Math.pow(2,-K);je=Math.floor(C.width*Rt),Ue=Math.floor(C.height*Rt),C.isDataArrayTexture?We=Bt.depth:C.isData3DTexture?We=Math.floor(Bt.depth*Rt):We=1,ht=0,pt=0,ft=0}$!==null?(Ye=$.x,xt=$.y,Ft=$.z):(Ye=0,xt=0,Ft=0);let Yt=Le.convert(k.format),On=Le.convert(k.type),J;k.isData3DTexture?(ge.setTexture3D(k,0),J=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ge.setTexture2DArray(k,0),J=B.TEXTURE_2D_ARRAY):(ge.setTexture2D(k,0),J=B.TEXTURE_2D),ne.activeTexture(B.TEXTURE0),ne.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),ne.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ne.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let et=ne.getParameter(B.UNPACK_ROW_LENGTH),me=ne.getParameter(B.UNPACK_IMAGE_HEIGHT),Ee=ne.getParameter(B.UNPACK_SKIP_PIXELS),Mt=ne.getParameter(B.UNPACK_SKIP_ROWS),qn=ne.getParameter(B.UNPACK_SKIP_IMAGES);ne.pixelStorei(B.UNPACK_ROW_LENGTH,Bt.width),ne.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Bt.height),ne.pixelStorei(B.UNPACK_SKIP_PIXELS,ht),ne.pixelStorei(B.UNPACK_SKIP_ROWS,pt),ne.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let _n=C.isDataArrayTexture||C.isData3DTexture,Un=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Rt=Ge.get(C),nn=Ge.get(k),Ui=Ge.get(Rt.__renderTarget),Jt=Ge.get(nn.__renderTarget);ne.bindFramebuffer(B.READ_FRAMEBUFFER,Ui.__webglFramebuffer),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Pn=0;Pn<We;Pn++)_n&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(C).__webglTexture,K,ft+Pn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,Ve,Ft+Pn)),B.blitFramebuffer(ht,pt,ht+je,pt+Ue,Ye,xt,Ye+je,xt+Ue,B.DEPTH_BUFFER_BIT,B.NEAREST);ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Ge.has(C)){let Rt=Ge.get(C),nn=Ge.get(k);ne.bindFramebuffer(B.READ_FRAMEBUFFER,F),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Ui=0;Ui<We;Ui++)_n?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,K,ft+Ui):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,K),Un?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,Ve,Ft+Ui):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,Ve),K!==0?B.blitFramebuffer(ht,pt,ht+je,pt+Ue,Ye,xt,Ye+je,xt+Ue,B.COLOR_BUFFER_BIT,B.NEAREST):Un?B.copyTexSubImage3D(J,Ve,Ye,xt,Ft+Ui,ht,pt,je,Ue):B.copyTexSubImage2D(J,Ve,Ye,xt,ht,pt,je,Ue);ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Un?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(J,Ve,Ye,xt,Ft,je,Ue,We,Yt,On,Bt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(J,Ve,Ye,xt,Ft,Bt.width,Bt.height,We,Yt,Bt.data):B.texSubImage3D(J,Ve,Ye,xt,Ft,je,Ue,We,Yt,On,Bt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ve,Ye,xt,je,Ue,Yt,On,Bt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ve,Ye,xt,Bt.width,Bt.height,Yt,Bt.data):B.texSubImage2D(B.TEXTURE_2D,Ve,Ye,xt,je,Ue,Yt,On,Bt);ne.pixelStorei(B.UNPACK_ROW_LENGTH,et),ne.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me),ne.pixelStorei(B.UNPACK_SKIP_PIXELS,Ee),ne.pixelStorei(B.UNPACK_SKIP_ROWS,Mt),ne.pixelStorei(B.UNPACK_SKIP_IMAGES,qn),Ve===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(J),ne.unbindTexture()},this.initRenderTarget=function(C){Ge.get(C).__webglFramebuffer===void 0&&ge.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ge.setTextureCube(C,0):C.isData3DTexture?ge.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ge.setTexture2DArray(C,0):ge.setTexture2D(C,0),ne.unbindTexture()},this.resetState=function(){G=0,U=0,X=null,ne.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var nd=class extends fo{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Nt;e.deleteAttribute("uv");let t=new $e({side:$n}),n=new $e,s=new Or(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Z(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new rc(e,n,6),a=new Hn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Z(e,Ka(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Z(e,Ka(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Z(e,Ka(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Z(e,Ka(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Z(e,Ka(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Z(e,Ka(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ka(i){return new bc({color:0,emissive:16777215,emissiveIntensity:i})}var $a={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_R=new xo(-1,1,1,-1,0,1),J0=class extends Zt{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}},xR=new J0,Hr=class{constructor(e){this._mesh=new Z(xR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_R)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ja=class extends Wi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hr.clone(e.uniforms),this.material=new Yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Kc=class extends Wi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},id=class extends Wi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var sd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Re);this._width=n.width,this._height=n.height,t=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ja($a),this.copyPass.material.blending=lr,this.timer=new vo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Kc!==void 0&&(o instanceof Kc?n=!0:o instanceof id&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rd=class extends Wi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new nt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Xy={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Qa=class i extends Wi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new In(r,o,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new In(r,o,{type:zn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=Xy;this.highPassUniforms=hr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hr.clone($a.uniforms),this.blendMaterial=new Yn({uniforms:this.copyUniforms,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,premultipliedAlpha:!0,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new nt,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new Hr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Re(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Yn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Qa.BlurDirectionX=new Re(1,0);Qa.BlurDirectionY=new Re(0,1);var $c={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var od=class extends Wi{constructor(){super(),this.isOutputPass=!0,this.uniforms=hr.clone($c.uniforms),this.material=new Ua({name:$c.name,uniforms:this.uniforms,vertexShader:$c.vertexShader,fragmentShader:$c.fragmentShader}),this._fsQuad=new Hr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===Gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function fr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function ev(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}var Li={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},nu={duration:.5,overwrite:!1,delay:0},dm,Jn,pn,ls=1e8,Qt=1/ls,rm=Math.PI*2,yR=rm/4,vR=0,tv=Math.sqrt,MR=Math.cos,SR=Math.sin,Xn=function(e){return typeof e=="string"},An=function(e){return typeof e=="function"},pr=function(e){return typeof e=="number"},xd=function(e){return typeof e>"u"},Xs=function(e){return typeof e=="object"},Di=function(e){return e!==!1},pm=function(){return typeof window<"u"},ad=function(e){return An(e)||Xn(e)},nv=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},di=Array.isArray,bR=/random\([^)]+\)/g,TR=/,\s*/g,qy=/(?:-?\.?\d|\.)+/gi,mm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Po=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Q0=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gm=/[+-]=-?[.\d]+/,ER=/[^,'"\[\]\s]+/gi,wR=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Sn,Gs,om,_m,qi={},hd={},iv,sv=function(e){return(hd=el(e,qi))&&pi},yd=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},iu=function(e,t){return!t&&console.warn(e)},rv=function(e,t){return e&&(qi[e]=t)&&hd&&(hd[e]=t)||qi},su=function(){return 0},AR={suppressEvents:!0,isStart:!0,kill:!1},ld={suppressEvents:!0,kill:!1},RR={suppressEvents:!0},xm={},Vr=[],am={},ov,Pi={},j0={},Yy=30,cd=[],ym="",vm=function(e){var t=e[0],n,s;if(Xs(t)||An(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(s=cd.length;s--&&!cd[s].targetTest(t););n=cd[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new Tm(e[s],n)))||e.splice(s,1);return e},zr=function(e){return e._gsap||vm(cs(e))[0]._gsap},Mm=function(e,t,n){return(n=e[t])&&An(n)?e[t]():xd(n)&&e.getAttribute&&e.getAttribute(t)||n},bi=function(e,t){return(e=e.split(",")).forEach(t)||e},Rn=function(e){return Math.round(e*1e5)/1e5||0},Mn=function(e){return Math.round(e*1e7)/1e7||0},Io=function(e,t){var n=t.charAt(0),s=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+s:n==="-"?e-s:n==="*"?e*s:e/s},CR=function(e,t){for(var n=t.length,s=0;e.indexOf(t[s])<0&&++s<n;);return s<n},fd=function(){var e=Vr.length,t=Vr.slice(0),n,s;for(am={},Vr.length=0,n=0;n<e;n++)s=t[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Sm=function(e){return!!(e._initted||e._startAt||e.add)},av=function(e,t,n,s){Vr.length&&!Jn&&fd(),e.render(t,n,s||!!(Jn&&t<0&&Sm(e))),Vr.length&&!Jn&&fd()},lv=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(ER).length<2?t:Xn(e)?e.trim():e},cv=function(e){return e},Yi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},PR=function(e){return function(t,n){for(var s in n)s in t||s==="duration"&&e||s==="ease"||(t[s]=n[s])}},el=function(e,t){for(var n in t)e[n]=t[n];return e},Zy=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Xs(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},dd=function(e,t){var n={},s;for(s in e)s in t||(n[s]=e[s]);return n},jc=function(e){var t=e.parent||Sn,n=e.keyframes?PR(di(e.keyframes)):Yi;if(Di(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},IR=function(e,t){for(var n=e.length,s=n===t.length;s&&n--&&e[n]===t[n];);return n<0},uv=function(e,t,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var o=e[s],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[s]=t,t._prev=o,t.parent=t._dp=e,t},vd=function(e,t,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[s]===t&&(e[s]=r),t._next=t._prev=t.parent=null},Gr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ao=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},DR=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},lm=function(e,t,n,s){return e._startAt&&(Jn?e._startAt.revert(ld):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,s))},LR=function i(e){return!e||e._ts&&i(e.parent)},Ky=function(e){return e._repeat?tl(e._tTime,e=e.duration()+e._rDelay)*e:0},tl=function(e,t){var n=Math.floor(e=Mn(e/t));return e&&n===e?n-1:n},pd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Md=function(e){return e._end=Mn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Qt)||0))},Sd=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Mn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Md(e),n._dirty||Ao(n,e)),e},hv=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=pd(e.rawTime(),t),(!t._dur||lu(0,t.totalDuration(),n)-t._tTime>Qt)&&t.render(n,!0)),Ao(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Qt}},Ws=function(e,t,n,s){return t.parent&&Gr(t),t._start=Mn((pr(n)?n:!n&&md(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Sn?as(e,n,t):e._time)+t._delay),t._end=Mn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),uv(e,t,"_first","_last",e._sort?"_start":0),md(t)||(e._recent=t),s||hv(e,t),e._ts<0&&Sd(e,e._tTime),e},fv=function(e,t){return(qi.ScrollTrigger||yd("scrollTrigger",t))&&qi.ScrollTrigger.create(t,e)},dv=function(e,t,n,s,r){if(Am(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Jn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ov!==Ii.frame)return Vr.push(e),e._lazy=[r,s],1},NR=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},md=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},FR=function(e,t,n,s){var r=e.ratio,o=t<0||!t&&(!e._start&&NR(e)&&!(!e._initted&&md(e))||(e._ts<0||e._dp._ts<0)&&!md(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=lu(0,e._tDur,t),u=tl(l,a),e._yoyo&&u&1&&(o=1-o),u!==tl(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||Jn||s||e._zTime===Qt||!t&&e._zTime){if(!e._initted&&dv(e,t,s,n,l))return;for(f=e._zTime,e._zTime=t||(n?Qt:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&lm(e,t,n,!0),e._onUpdate&&!n&&Xi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Xi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Gr(e,1),!n&&!Jn&&(Xi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},OR=function(e,t,n){var s;if(n>t)for(s=e._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>t)return s;s=s._next}else for(s=e._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<t)return s;s=s._prev}},nl=function(e,t,n,s){var r=e._repeat,o=Mn(t)||0,a=e._tTime/e._tDur;return a&&!s&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:Mn(o*(r+1)+e._rDelay*r):o,a>0&&!s&&Sd(e,e._tTime=e._tDur*a),e.parent&&Md(e),n||Ao(e.parent,e),e},$y=function(e){return e instanceof fi?Ao(e):nl(e,e._dur)},UR={_start:0,endTime:su,totalDuration:su},as=function i(e,t,n){var s=e.labels,r=e._recent||UR,o=e.duration()>=ls?r.endTime(!1):e._dur,a,l,c;return Xn(t)&&(isNaN(t)||t in s)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in s||(s[t]=o),s[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(di(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},eu=function(e,t,n){var s=pr(t[1]),r=(s?2:1)+(e<2?0:1),o=t[r],a,l;if(s&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Di(l.vars.inherit)&&l.parent;o.immediateRender=Di(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Ln(t[0],o,t[r+1])},Wr=function(e,t){return e||e===0?t(e):t},lu=function(e,t,n){return n<e?e:n>t?t:n},Qn=function(e,t){return!Xn(e)||!(t=wR.exec(e))?"":t[1]},BR=function(e,t,n){return Wr(n,function(s){return lu(e,t,s)})},cm=[].slice,pv=function(e,t){return e&&Xs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Xs(e[0]))&&!e.nodeType&&e!==Gs},HR=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(s){var r;return Xn(s)&&!t||pv(s,1)?(r=n).push.apply(r,cs(s)):n.push(s)})||n},cs=function(e,t,n){return pn&&!t&&pn.selector?pn.selector(e):Xn(e)&&!n&&(om||!il())?cm.call((t||_m).querySelectorAll(e),0):di(e)?HR(e,n):pv(e)?cm.call(e,0):e?[e]:[]},um=function(e){return e=cs(e)[0]||iu("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return cs(t,n.querySelectorAll?n:n===e?iu("Invalid scope")||_m.createElement("div"):e)}},mv=function(e){return e.sort(function(){return .5-Math.random()})},gv=function(e){if(An(e))return e;var t=Xs(e)?e:{each:e},n=Ro(t.ease),s=t.from||0,r=parseFloat(t.base)||0,o={},a=s>0&&s<1,l=isNaN(s)||a,c=t.axis,u=s,f=s;return Xn(s)?u=f={center:.5,edges:.5,end:1}[s]||0:!a&&l&&(u=s[0],f=s[1]),function(h,d,m){var x=(m||t).length,p=o[x],g,v,b,S,w,E,_,M,R;if(!p){if(R=t.grid==="auto"?0:(t.grid||[1,ls])[1],!R){for(_=-ls;_<(_=m[R++].getBoundingClientRect().left)&&R<x;);R<x&&R--}for(p=o[x]=[],g=l?Math.min(R,x)*u-.5:s%R,v=R===ls?0:l?x*f/R-.5:s/R|0,_=0,M=ls,E=0;E<x;E++)b=E%R-g,S=v-(E/R|0),p[E]=w=c?Math.abs(c==="y"?S:b):tv(b*b+S*S),w>_&&(_=w),w<M&&(M=w);s==="random"&&mv(p),p.max=_-M,p.min=M,p.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(R>x?x-1:c?c==="y"?x/R:R:Math.max(R,x/R))||0)*(s==="edges"?-1:1),p.b=x<0?r-x:r,p.u=Qn(t.amount||t.each)||0,n=n&&x<0?QR(n):n}return x=(p[h]-p.min)/p.max||0,Mn(p.b+(n?n(x):x)*p.v)+p.u}},hm=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var s=Mn(Math.round(parseFloat(n)/e)*e*t);return(s-s%1)/t+(pr(n)?0:Qn(n))}},_v=function(e,t){var n=di(e),s,r;return!n&&Xs(e)&&(s=n=e.radius||ls,e.values?(e=cs(e.values),(r=!pr(e[0]))&&(s*=s)):e=hm(e.increment)),Wr(t,n?An(e)?function(o){return r=e(o),Math.abs(r-o)<=s?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=ls,u=0,f=e.length,h,d;f--;)r?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!s||c<=s?e[u]:o,r||u===o||pr(o)?u:u+Qn(o)}:hm(e))},xv=function(e,t,n,s){return Wr(di(e)?!t:n===!0?!!(n=0):!s,function(){return di(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*s)/s})},kR=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(s){return t.reduce(function(r,o){return o(r)},s)}},VR=function(e,t){return function(n){return e(parseFloat(n))+(t||Qn(n))}},zR=function(e,t,n){return vv(e,t,0,1,n)},yv=function(e,t,n){return Wr(n,function(s){return e[~~t(s)]})},GR=function i(e,t,n){var s=t-e;return di(e)?yv(e,i(0,e.length),t):Wr(n,function(r){return(s+(r-e)%s)%s+e})},WR=function i(e,t,n){var s=t-e,r=s*2;return di(e)?yv(e,i(0,e.length-1),t):Wr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>s?r-o:o)})},sl=function(e){return e.replace(bR,function(t){var n=t.indexOf("[")+1,s=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(TR);return xv(n?s:+s[0],n?0:+s[1],+s[2]||1e-5)})},vv=function(e,t,n,s,r){var o=t-e,a=s-n;return Wr(r,function(l){return n+((l-e)/o*a||0)})},XR=function i(e,t,n,s){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=Xn(e),a={},l,c,u,f,h;if(n===!0&&(s=1)&&(n=null),o)e={p:e},t={p:t};else if(di(e)&&!di(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,r=function(m){m*=f;var x=Math.min(h,~~m);return u[x](m-x)},n=t}else s||(e=el(di(e)?[]:{},e));if(!u){for(l in t)Em.call(a,e,l,"get",t[l]);r=function(m){return Pm(m,a)||(o?e.p:e)}}}return Wr(n,r)},Jy=function(e,t,n){var s=e.labels,r=ls,o,a,l;for(o in s)a=s[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Xi=function(e,t,n){var s=e.vars,r=s[t],o=pn,a=e._ctx,l,c,u;if(r)return l=s[t+"Params"],c=s.callbackScope||e,n&&Vr.length&&fd(),a&&(pn=a),u=l?r.apply(c,l):r.call(c),pn=o,u},Jc=function(e){return Gr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Jn),e.progress()<1&&Xi(e,"onInterrupt"),e},ja,Mv=[],Sv=function(e){if(e)if(e=!e.name&&e.default||e,pm()||e.headless){var t=e.name,n=An(e),s=t&&!n&&e.init?function(){this._props=[]}:e,r={init:su,render:Pm,add:Em,kill:lC,modifier:aC,rawVars:0},o={targetTest:0,get:0,getSetter:bd,aliases:{},register:0};if(il(),e!==s){if(Pi[t])return;Yi(s,Yi(dd(e,r),o)),el(s.prototype,el(r,dd(e,o))),Pi[s.prop=t]=s,e.targetTest&&(cd.push(s),xm[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}rv(t,s),e.register&&e.register(pi,s,Ti)}else Mv.push(e)},jt=255,Qc={aqua:[0,jt,jt],lime:[0,jt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,jt],navy:[0,0,128],white:[jt,jt,jt],olive:[128,128,0],yellow:[jt,jt,0],orange:[jt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[jt,0,0],pink:[jt,192,203],cyan:[0,jt,jt],transparent:[jt,jt,jt,0]},em=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*jt+.5|0},bv=function(e,t,n){var s=e?pr(e)?[e>>16,e>>8&jt,e&jt]:0:Qc.black,r,o,a,l,c,u,f,h,d,m;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Qc[e])s=Qc[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&jt,s&jt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&jt,e&jt]}else if(e.substr(0,3)==="hsl"){if(s=m=e.match(qy),!t)l=+s[0]%360/360,c=+s[1]/100,u=+s[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,s.length>3&&(s[3]*=1),s[0]=em(l+1/3,r,o),s[1]=em(l,r,o),s[2]=em(l-1/3,r,o);else if(~e.indexOf("="))return s=e.match(mm),n&&s.length<4&&(s[3]=1),s}else s=e.match(qy)||Qc.transparent;s=s.map(Number)}return t&&!m&&(r=s[0]/jt,o=s[1]/jt,a=s[2]/jt,f=Math.max(r,o,a),h=Math.min(r,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===r?(o-a)/d+(o<a?6:0):f===o?(a-r)/d+2:(r-o)/d+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(u*100+.5)),n&&s.length<4&&(s[3]=1),s},Tv=function(e){var t=[],n=[],s=-1;return e.split(dr).forEach(function(r){var o=r.match(Po)||[];t.push.apply(t,o),n.push(s+=o.length+1)}),t.c=n,t},Qy=function(e,t,n){var s="",r=(e+s).match(dr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!r)return e;if(r=r.map(function(h){return(h=bv(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Tv(e),l=n.c,l.join(s)!==u.c.join(s)))for(c=e.replace(dr,"1").split(Po),f=c.length-1;a<f;a++)s+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(dr),f=c.length-1;a<f;a++)s+=c[a]+r[a];return s+c[f]},dr=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Qc)i+="|"+e+"\\b";return new RegExp(i+")","gi")})(),qR=/hsl[a]?\(/,bm=function(e){var t=e.join(" "),n;if(dr.lastIndex=0,dr.test(t))return n=qR.test(t),e[1]=Qy(e[1],n),e[0]=Qy(e[0],n,Tv(e[1])),!0},ru,Ii=(function(){var i=Date.now,e=500,t=33,n=i(),s=n,r=1e3/240,o=r,a=[],l,c,u,f,h,d,m=function x(p){var g=i()-s,v=p===!0,b,S,w,E;if((g>e||g<0)&&(n+=g-t),s+=g,w=s-n,b=w-o,(b>0||v)&&(E=++f.frame,h=w-f.time*1e3,f.time=w=w/1e3,o+=b+(b>=r?0:r-b),S=1),v||(l=c(x)),S)for(d=0;d<a.length;d++)a[d](w,h,E,p)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){iv&&(!om&&pm()&&(Gs=om=window,_m=Gs.document||{},qi.gsap=pi,(Gs.gsapVersions||(Gs.gsapVersions=[])).push(pi.version),sv(hd||Gs.GreenSockGlobals||!Gs.gsap&&Gs||{}),Mv.forEach(Sv)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},ru=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ru=0,c=su},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){r=1e3/(p||240),o=f.time*1e3+r},add:function(p,g,v){var b=g?function(S,w,E,_){p(S,w,E,_),f.remove(b)}:p;return f.remove(p),a[v?"unshift":"push"](b),il(),b},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&d>=g&&d--},_listeners:a},f})(),il=function(){return!ru&&Ii.wake()},Ut={},YR=/^[\d.\-M][\d.\-,\s]/,ZR=/["']/g,KR=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),s=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[s]=isNaN(c)?c.replace(ZR,"").trim():+c,s=l.substr(a+1).trim();return t},$R=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),s=e.indexOf("(",t);return e.substring(t,~s&&s<n?e.indexOf(")",n+1):n)},JR=function(e){var t=(e+"").split("("),n=Ut[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[KR(t[1])]:$R(e).split(",").map(lv)):Ut._CE&&YR.test(e)?Ut._CE("",e):n},QR=function(e){return function(t){return 1-e(1-t)}},Ro=function(e,t){return e&&(An(e)?e:Ut[e]||JR(e))||t},Do=function(e,t,n,s){n===void 0&&(n=function(l){return 1-t(1-l)}),s===void 0&&(s=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:s},o;return bi(e,function(a){Ut[a]=qi[a]=r,Ut[o=a.toLowerCase()]=n;for(var l in r)Ut[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ut[a+"."+l]=r[l]}),r},Ev=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},tm=function i(e,t,n){var s=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/rm*(Math.asin(1/s)||0),a=function(u){return u===1?1:s*Math.pow(2,-10*u)*SR((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Ev(a);return r=rm/r,l.config=function(c,u){return i(e,c,u)},l},nm=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},s=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Ev(n);return s.config=function(r){return i(e,r)},s};bi("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Do(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Ut.Linear.easeNone=Ut.none=Ut.Linear.easeIn;Do("Elastic",tm("in"),tm("out"),tm());(function(i,e){var t=1/e,n=2*t,s=2.5*t,r=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<s?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};Do("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Do("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Do("Circ",function(i){return-(tv(1-i*i)-1)});Do("Sine",function(i){return i===1?1:-MR(i*yR)+1});Do("Back",nm("in"),nm("out"),nm());Ut.SteppedEase=Ut.steps=qi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,s=e+(t?0:1),r=t?1:0,o=1-Qt;return function(a){return((s*lu(0,o,a)|0)+r)*n}}};nu.ease=Ut["quad.out"];bi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return ym+=i+","+i+"Params,"});var Tm=function(e,t){this.id=vR++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Mm,this.set=t?t.getSetter:bd},ou=(function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,nl(this,+t.duration,1,1),this.data=t.data,pn&&(this._ctx=pn,pn.data.push(this)),ru||Ii.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,nl(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,s){if(il(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Sd(this,n),!r._dp||r.parent||hv(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ws(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Qt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),av(this,n,s)),this},e.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ky(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},e.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ky(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?tl(this._tTime,r)+1:1},e.timeScale=function(n,s){if(!arguments.length)return this._rts===-Qt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?pd(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Qt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(lu(-Math.abs(this._delay),a,r),s!==!1),Md(this),DR(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{il(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Qt,o;if(r)for(this._tTime-=Qt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=s+Qt){r=!1;break}o=o._next}this.totalTime(s,r)}return this},e.startTime=function(n){if(arguments.length){this._start=Mn(n);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&Ws(s,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Di(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?pd(s.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=RR);var s=Jn;return Jn=n,Sm(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Jn=s,this},e.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,$y(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,$y(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,s){return this.totalTime(as(this,n),Di(s))},e.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,Di(s)),this._dur||(this._zTime=-Qt),this},e.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},e.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Qt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Qt,this},e.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-Qt)},e.eventCallback=function(n,s,r){var o=this.vars;return arguments.length>1?(s?(o[n]=s,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete o[n],this):o[n]},e.then=function(n){var s=this,r=s._prom;return new Promise(function(o){var a=An(n)?n:cv,l=function(){var u=s.then;s.then=null,r&&r(),An(a)&&(a=a(s))&&(a.then||a===s)&&(s.then=u),o(a),s.then=u};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},e.kill=function(){Jc(this)},i})();Yi(ou.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Qt,_prom:0,_ps:!1,_rts:1});var fi=(function(i){ev(e,i);function e(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Di(n.sortChildren),Sn&&Ws(n.parent||Sn,fr(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&fv(fr(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(s,r,o){return eu(0,arguments,this),this},t.from=function(s,r,o){return eu(1,arguments,this),this},t.fromTo=function(s,r,o,a){return eu(2,arguments,this),this},t.set=function(s,r,o){return r.duration=0,r.parent=this,jc(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ln(s,r,as(this,o),1),this},t.call=function(s,r,o){return Ws(this,Ln.delayedCall(0,s,r),o)},t.staggerTo=function(s,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Ln(s,o,as(this,l)),this},t.staggerFrom=function(s,r,o,a,l,c,u){return o.runBackwards=1,jc(o).immediateRender=Di(o.immediateRender),this.staggerTo(s,r,o,a,l,c,u)},t.staggerFromTo=function(s,r,o,a,l,c,u,f){return a.startAt=o,jc(a).immediateRender=Di(a.immediateRender),this.staggerTo(s,r,a,l,c,u,f)},t.render=function(s,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=s<=0?0:Mn(s),f=this._zTime<0!=s<0&&(this._initted||!c),h,d,m,x,p,g,v,b,S,w,E,_;if(this!==Sn&&u>l&&s>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,s+=this._time-a),h=u,S=this._start,b=this._ts,g=!b,f&&(c||(a=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,r,o);if(h=Mn(u%p),u===l?(x=this._repeat,h=c):(w=Mn(u/p),x=~~w,x&&x===w&&(h=c,x--),h>c&&(h=c)),w=tl(this._tTime,p),!a&&this._tTime&&w!==x&&this._tTime-w*p-this._dur<=0&&(w=x),E&&x&1&&(h=c-h,_=1),x!==w&&!this._lock){var M=E&&w&1,R=M===(E&&x&1);if(x<w&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(_?0:Mn(x*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Xi(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,w=x),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=OR(this,Mn(a),Mn(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,a=0),!a&&u&&c&&!r&&!w&&(Xi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&s>=0)for(d=this._first;d;){if(m=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,r,o),h!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=-Qt);break}}d=m}else{d=this._last;for(var A=s<0?s:h;d;){if(m=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,o);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,r,o||Jn&&Sm(d)),h!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=A?-Qt:Qt);break}}d=m}}if(v&&!r&&(this.pause(),v.render(h>=a?0:-Qt)._zTime=h>=a?1:-1,this._ts))return this._start=S,Md(this),this.render(s,r,o);this._onUpdate&&!r&&Xi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Gr(this,1),!r&&!(s<0&&!a)&&(u||a||!l)&&(Xi(this,u===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(s,r){var o=this;if(pr(r)||(r=as(this,r,s)),!(s instanceof ou)){if(di(s))return s.forEach(function(a){return o.add(a,r)}),this;if(Xn(s))return this.addLabel(s,r);if(An(s))s=Ln.delayedCall(0,s);else return this}return this!==s?Ws(this,s,r):this},t.getChildren=function(s,r,o,a){s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-ls);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ln?r&&l.push(c):(o&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(s){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===s)return r[o]},t.remove=function(s){return Xn(s)?this.removeLabel(s):An(s)?this.killTweensOf(s):(s.parent===this&&vd(this,s),s===this._recent&&(this._recent=this._last),Ao(this))},t.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Mn(Ii.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},t.addLabel=function(s,r){return this.labels[s]=as(this,r),this},t.removeLabel=function(s){return delete this.labels[s],this},t.addPause=function(s,r,o){var a=Ln.delayedCall(0,r||su,o);return a.data="isPause",this._hasPause=1,Ws(this,a,as(this,s))},t.removePause=function(s){var r=this._first;for(s=as(this,s);r;)r._start===s&&r.data==="isPause"&&Gr(r),r=r._next},t.killTweensOf=function(s,r,o){for(var a=this.getTweensOf(s,o),l=a.length;l--;)kr!==a[l]&&a[l].kill(s,r);return this},t.getTweensOf=function(s,r){for(var o=[],a=cs(s),l=this._first,c=pr(r),u;l;)l instanceof Ln?CR(l._targets,a)&&(c?(!kr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(s,r){r=r||{};var o=this,a=as(o,s),l=r,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,m=Ln.to(o,Yi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Qt,onStart:function(){if(o.pause(),!d){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&nl(m,p,0,1).render(m._time,!0,!0),d=1}u&&u.apply(m,f||[])}},r));return h?m.render(0):m},t.tweenFromTo=function(s,r,o){return this.tweenTo(r,Yi({startAt:{time:as(this,s)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(s){return s===void 0&&(s=this._time),Jy(this,as(this,s))},t.previousLabel=function(s){return s===void 0&&(s=this._time),Jy(this,as(this,s),1)},t.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Qt)},t.shiftChildren=function(s,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(s=Mn(s);a;)a._start>=o&&(a._start+=s,a._end+=s),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=s);return Ao(this)},t.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},t.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Ao(this)},t.totalDuration=function(s){var r=0,o=this,a=o._last,l=ls,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ws(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Mn(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;nl(o,o===Sn&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(s){if(Sn._ts&&(av(Sn,pd(s,Sn)),ov=Ii.frame),Ii.frame>=Yy){Yy+=Li.autoSleep||120;var r=Sn._first;if((!r||!r._ts)&&Li.autoSleep&&Ii._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Ii.sleep()}}},e})(ou);Yi(fi.prototype,{_lock:0,_hasPause:0,_forcing:0});var jR=function(e,t,n,s,r,o,a){var l=new Ti(this._pt,e,t,0,1,Cm,null,r),c=0,u=0,f,h,d,m,x,p,g,v;for(l.b=n,l.e=s,n+="",s+="",(g=~s.indexOf("random("))&&(s=sl(s)),o&&(v=[n,s],o(v,e,t),n=v[0],s=v[1]),h=n.match(Q0)||[];f=Q0.exec(s);)m=f[0],x=s.substring(c,f.index),d?d=(d+1)%5:x.substr(-5)==="rgba("&&(d=1),m!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:m.charAt(1)==="="?Io(p,m)-p:parseFloat(m)-p,m:d&&d<4?Math.round:0},c=Q0.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=a,(gm.test(s)||g)&&(l.e=0),this._pt=l,l},Em=function(e,t,n,s,r,o,a,l,c,u){An(s)&&(s=s(r||0,e,o));var f=e[t],h=n!=="get"?n:An(f)?c?e[t.indexOf("set")||!An(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=An(f)?c?sC:Av:Rm,m;if(Xn(s)&&(~s.indexOf("random(")&&(s=sl(s)),s.charAt(1)==="="&&(m=Io(h,s)+(Qn(h)||0),(m||m===0)&&(s=m))),!u||h!==s||fm)return!isNaN(h*s)&&s!==""?(m=new Ti(this._pt,e,t,+h||0,s-(h||0),typeof f=="boolean"?oC:Rv,0,d),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!f&&!(t in e)&&yd(t,s),jR.call(this,e,t,h,s,d,l||Li.stringFilter,c))},eC=function(e,t,n,s,r){if(An(e)&&(e=tu(e,r,t,n,s)),!Xs(e)||e.style&&e.nodeType||di(e)||nv(e))return Xn(e)?tu(e,r,t,n,s):e;var o={},a;for(a in e)o[a]=tu(e[a],r,t,n,s);return o},wm=function(e,t,n,s,r,o){var a,l,c,u;if(Pi[e]&&(a=new Pi[e]).init(r,a.rawVars?t[e]:eC(t[e],s,r,o,n),n,s,o)!==!1&&(n._pt=l=new Ti(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==ja))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},kr,fm,Am=function i(e,t,n){var s=e.vars,r=s.ease,o=s.startAt,a=s.immediateRender,l=s.lazy,c=s.onUpdate,u=s.runBackwards,f=s.yoyoEase,h=s.keyframes,d=s.autoRevert,m=e._dur,x=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,b=e._overwrite==="auto"&&!dm,S=e.timeline,w=s.easeReverse||f,E,_,M,R,A,P,D,I,F,H,G,U,X;if(S&&(!h||!r)&&(r="none"),e._ease=Ro(r,nu.ease),e._rEase=w&&(Ro(w)||e._ease),e._from=!S&&!!s.runBackwards,e._from&&(e.ratio=1),!S||h&&!s.stagger){if(I=p[0]?zr(p[0]).harness:0,U=I&&s[I.prop],E=dd(s,xm),x&&(x._zTime<0&&x.progress(1),t<0&&u&&a&&!d?x.render(-1,!0):x.revert(u&&m?ld:AR),x._lazy=0),o){if(Gr(e._startAt=Ln.set(p,Yi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&Di(l),startAt:null,delay:0,onUpdate:c&&function(){return Xi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Jn||!a&&!d)&&e._startAt.revert(ld),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!x){if(t&&(a=!1),M=Yi({overwrite:!1,data:"isFromStart",lazy:a&&!x&&Di(l),immediateRender:a,stagger:0,parent:g},E),U&&(M[I.prop]=U),Gr(e._startAt=Ln.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Jn?e._startAt.revert(ld):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,Qt,Qt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Di(l)||l&&!m,_=0;_<p.length;_++){if(A=p[_],D=A._gsap||vm(p)[_]._gsap,e._ptLookup[_]=H={},am[D.id]&&Vr.length&&fd(),G=v===p?_:v.indexOf(A),I&&(F=new I).init(A,U||E,e,G,v)!==!1&&(e._pt=R=new Ti(e._pt,A,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(V){H[V]=R}),F.priority&&(P=1)),!I||U)for(M in E)Pi[M]&&(F=wm(M,E,e,G,A,v))?F.priority&&(P=1):H[M]=R=Em.call(e,A,M,"get",E[M],G,v,0,s.stringFilter);e._op&&e._op[_]&&e.kill(A,e._op[_]),b&&e._pt&&(kr=e,Sn.killTweensOf(A,H,e.globalTime(t)),X=!e.parent,kr=0),e._pt&&l&&(am[D.id]=1)}P&&Im(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!X,h&&t<=0&&S.render(ls,!0,!0)},tC=function(e,t,n,s,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return fm=1,e.vars[t]="+=0",Am(e,a),fm=0,l?iu(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(s||s===0)&&!r?s:u.s+(s||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Rn(n)+Qn(f.e)),f.b&&(f.b=u.s+Qn(f.b))},nC=function(e,t){var n=e[0]?zr(e[0]).harness:0,s=n&&n.aliases,r,o,a,l;if(!s)return t;r=el({},t);for(o in s)if(o in r)for(l=s[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},iC=function(e,t,n,s){var r=t.ease||s||"power1.inOut",o,a;if(di(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},tu=function(e,t,n,s,r){return An(e)?e.call(t,n,s,r):Xn(e)&&~e.indexOf("random(")?sl(e):e},gd=ym+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",wv={};bi(gd+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return wv[i]=1});gd=gd.split(",");var Ln=(function(i){ev(e,i);function e(n,s,r,o){var a;typeof s=="number"&&(r.duration=s,s=r,r=null),a=i.call(this,o?s:jc(s))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,m=l.keyframes,x=l.defaults,p=l.scrollTrigger,g=s.parent||Sn,v=(di(n)||nv(n)?pr(n[0]):"length"in s)?[n]:cs(n),b,S,w,E,_,M,R,A;if(a._targets=v.length?vm(v):iu("GSAP target "+n+" not found. https://gsap.com",!Li.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,m||h||ad(c)||ad(u)){s=a.vars;var P=s.easeReverse||s.yoyoEase;if(b=a.timeline=new fi({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),b.kill(),b.parent=b._dp=fr(a),b._start=0,h||ad(c)||ad(u)){if(E=v.length,R=h&&gv(h),Xs(h))for(_ in h)~gd.indexOf(_)&&(A||(A={}),A[_]=h[_]);for(S=0;S<E;S++)w=dd(s,wv),w.stagger=0,P&&(w.easeReverse=P),A&&el(w,A),M=v[S],w.duration=+tu(c,fr(a),S,M,v),w.delay=(+tu(u,fr(a),S,M,v)||0)-a._delay,!h&&E===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),b.to(M,w,R?R(S,M,v):0),b._ease=Ut.none;b.duration()?c=u=0:a.timeline=0}else if(m){jc(Yi(b.vars.defaults,{ease:"none"})),b._ease=Ro(m.ease||s.ease||"none");var D=0,I,F,H;if(di(m))m.forEach(function(G){return b.to(v,G,">")}),b.duration();else{w={};for(_ in m)_==="ease"||_==="easeEach"||iC(_,m[_],w,m.easeEach);for(_ in w)for(I=w[_].sort(function(G,U){return G.t-U.t}),D=0,S=0;S<I.length;S++)F=I[S],H={ease:F.e,duration:(F.t-(S?I[S-1].t:0))/100*c},H[_]=F.v,b.to(v,H,D),D+=H.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||a.duration(c=b.duration())}else a.timeline=0;return d===!0&&!dm&&(kr=fr(a),Sn.killTweensOf(v),kr=0),Ws(g,fr(a),r),s.reversed&&a.reverse(),s.paused&&a.paused(!0),(f||!c&&!m&&a._start===Mn(g._time)&&Di(f)&&LR(fr(a))&&g.data!=="nested")&&(a._tTime=-Qt,a.render(Math.max(0,-u)||0)),p&&fv(fr(a),p),a}var t=e.prototype;return t.render=function(s,r,o){var a=this._time,l=this._tDur,c=this._dur,u=s<0,f=s>l-Qt&&!u?l:s<Qt?0:s,h,d,m,x,p,g,v,b;if(!c)FR(this,s,r,o);else if(f!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,b=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+s,r,o);if(h=Mn(f%x),f===l?(m=this._repeat,h=c):(p=Mn(f/x),m=~~p,m&&m===p?(h=c,m--):h>c&&(h=c)),g=this._yoyo&&m&1,g&&(h=c-h),p=tl(this._tTime,x),h===a&&!o&&this._initted&&m===p)return this._tTime=f,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==x&&this._initted&&(this._lock=o=1,this.render(Mn(x*m),!0).invalidate()._lock=0)}if(!this._initted){if(dv(this,u?s:h,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(s,r,o)}if(this._rEase){var S=h<a;if(S!==this._inv){var w=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(S?-1:1)/w:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!r&&!p&&(Xi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;b&&b.render(s<0?s:b._dur*b._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(u&&lm(this,s,r,o),Xi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&Xi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&lm(this,s,!0,!0),(s||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Gr(this,1),!r&&!(u&&!a)&&(f||a||g)&&(Xi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},t.resetTo=function(s,r,o,a,l){ru||Ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Am(this,c),u=this._ease(c/this._dur),tC(this,s,r,o,a,u,c,l)?this.resetTo(s,r,o,a,1):(Sd(this,0),this.parent||uv(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Jc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Jn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,kr&&kr.vars.overwrite!==!0)._first||Jc(this),this.parent&&o!==this.timeline.totalDuration()&&nl(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=s?cs(s):a,c=this._ptLookup,u=this._pt,f,h,d,m,x,p,g;if((!r||r==="all")&&IR(a,l))return r==="all"&&(this._pt=0),Jc(this);for(f=this._op=this._op||[],r!=="all"&&(Xn(r)&&(x={},bi(r,function(v){return x[v]=1}),r=x),r=nC(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){h=c[g],r==="all"?(f[g]=r,m=h,d={}):(d=f[g]=f[g]||{},m=r);for(x in m)p=h&&h[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&vd(this,p,"_pt"),delete h[x]),d!=="all"&&(d[x]=1)}return this._initted&&!this._pt&&u&&Jc(this),this},e.to=function(s,r){return new e(s,r,arguments[2])},e.from=function(s,r){return eu(1,arguments)},e.delayedCall=function(s,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(s,r,o){return eu(2,arguments)},e.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(s,r)},e.killTweensOf=function(s,r,o){return Sn.killTweensOf(s,r,o)},e})(ou);Yi(Ln.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});bi("staggerTo,staggerFrom,staggerFromTo",function(i){Ln[i]=function(){var e=new fi,t=cm.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var Rm=function(e,t,n){return e[t]=n},Av=function(e,t,n){return e[t](n)},sC=function(e,t,n,s){return e[t](s.fp,n)},rC=function(e,t,n){return e.setAttribute(t,n)},bd=function(e,t){return An(e[t])?Av:xd(e[t])&&e.setAttribute?rC:Rm},Rv=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},oC=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Cm=function(e,t){var n=t._pt,s="";if(!e&&t.b)s=t.b;else if(e===1&&t.e)s=t.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+s,n=n._next;s+=t.c}t.set(t.t,t.p,s,t)},Pm=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},aC=function(e,t,n,s){for(var r=this._pt,o;r;)o=r._next,r.p===s&&r.modifier(e,t,n),r=o},lC=function(e){for(var t=this._pt,n,s;t;)s=t._next,t.p===e&&!t.op||t.op===e?vd(this,t,"_pt"):t.dep||(n=1),t=s;return!n},cC=function(e,t,n,s){s.mSet(e,t,s.m.call(s.tween,n,s.mt),s)},Im=function(e){for(var t=e._pt,n,s,r,o;t;){for(n=t._next,s=r;s&&s.pr>t.pr;)s=s._next;(t._prev=s?s._prev:o)?t._prev._next=t:r=t,(t._next=s)?s._prev=t:o=t,t=n}e._pt=r},Ti=(function(){function i(t,n,s,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=s,this.r=a||Rv,this.d=l||this,this.set=c||Rm,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=cC,this.m=n,this.mt=r,this.tween=s},i})();bi(ym+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return xm[i]=1});qi.TweenMax=qi.TweenLite=Ln;qi.TimelineLite=qi.TimelineMax=fi;Sn=new fi({sortChildren:!1,defaults:nu,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Li.stringFilter=bm;var Co=[],ud={},uC=[],jy=0,hC=0,im=function(e){return(ud[e]||uC).map(function(t){return t()})},au=function(){var e=Date.now(),t=[];e-jy>2&&(im("matchMediaInit"),Co.forEach(function(n){var s=n.queries,r=n.conditions,o,a,l,c;for(a in s)o=Gs.matchMedia(s[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),im("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),jy=e,im("matchMedia"))},Cv=(function(){function i(t,n){this.selector=n&&um(n),this.data=[],this._r=[],this.isReverted=!1,this.id=hC++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,s,r){An(n)&&(r=s,s=n,n=An);var o=this,a=function(){var c=pn,u=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=um(r)),pn=o,f=s.apply(o,arguments),An(f)&&o._r.push(f),pn=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===An?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var s=pn;pn=null,n(this),pn=s},e.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof Ln&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,s){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof fi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ln)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),s){for(var o=Co.length;o--;)Co[o].id===this.id&&Co.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(au):a.removeEventListener("change",au)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i})(),fC=(function(){function i(t){this.contexts=[],this.scope=t,pn&&pn.data.push(this)}var e=i.prototype;return e.add=function(n,s,r){Xs(n)||(n={matches:n});var o=new Cv(0,r||this.scope),a=o.conditions={},l,c,u;pn&&!o.selector&&(o.selector=pn.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=n;for(c in n)c==="all"?u=1:(l=Gs.matchMedia(n[c]),l&&(Co.indexOf(o)<0&&Co.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(au):l.addEventListener("change",au),(o._mqs||(o._mqs=[])).push(l)));return u&&s(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i})(),_d={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(s){return Sv(s)})},timeline:function(e){return new fi(e)},getTweensOf:function(e,t){return Sn.getTweensOf(e,t)},getProperty:function(e,t,n,s){Xn(e)&&(e=cs(e)[0]);var r=zr(e||{}).get,o=n?cv:lv;return n==="native"&&(n=""),e&&(t?o((Pi[t]&&Pi[t].get||r)(e,t,n,s)):function(a,l,c){return o((Pi[a]&&Pi[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=cs(e),e.length>1){var s=e.map(function(u){return pi.quickSetter(u,t,n)}),r=s.length;return function(u){for(var f=r;f--;)s[f](u)}}e=e[0]||{};var o=Pi[t],a=zr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;ja._pt=0,f.init(e,n?u+n:u,ja,0,[e]),f.render(1,f),ja._pt&&Pm(1,ja)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var s,r=pi.to(e,Yi((s={},s[t]="+=0.1",s.paused=!0,s.stagger=0,s),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return Sn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ro(e.ease,nu.ease)),Zy(nu,e||{})},config:function(e){return Zy(Li,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,s=e.plugins,r=e.defaults,o=e.extendTimeline;(s||"").split(",").forEach(function(a){return a&&!Pi[a]&&!qi[a]&&iu(t+" effect requires "+a+" plugin.")}),j0[t]=function(a,l,c){return n(cs(a),Yi(l||{},r),c)},o&&(fi.prototype[t]=function(a,l,c){return this.add(j0[t](a,Xs(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Ut[e]=Ro(t)},parseEase:function(e,t){return arguments.length?Ro(e,t):Ut},getById:function(e){return Sn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new fi(e),s,r;for(n.smoothChildTiming=Di(e.smoothChildTiming),Sn.remove(n),n._dp=0,n._time=n._tTime=Sn._time,s=Sn._first;s;)r=s._next,(t||!(!s._dur&&s instanceof Ln&&s.vars.onComplete===s._targets[0]))&&Ws(n,s,s._start-s._delay),s=r;return Ws(Sn,n,0),n},context:function(e,t){return e?new Cv(e,t):pn},matchMedia:function(e){return new fC(e)},matchMediaRefresh:function(){return Co.forEach(function(e){var t=e.conditions,n,s;for(s in t)t[s]&&(t[s]=!1,n=1);n&&e.revert()})||au()},addEventListener:function(e,t){var n=ud[e]||(ud[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ud[e],s=n&&n.indexOf(t);s>=0&&n.splice(s,1)},utils:{wrap:GR,wrapYoyo:WR,distribute:gv,random:xv,snap:_v,normalize:zR,getUnit:Qn,clamp:BR,splitColor:bv,toArray:cs,selector:um,mapRange:vv,pipe:kR,unitize:VR,interpolate:XR,shuffle:mv},install:sv,effects:j0,ticker:Ii,updateRoot:fi.updateRoot,plugins:Pi,globalTimeline:Sn,core:{PropTween:Ti,globals:rv,Tween:Ln,Timeline:fi,Animation:ou,getCache:zr,_removeLinkedListItem:vd,reverting:function(){return Jn},context:function(e){return e&&pn&&(pn.data.push(e),e._ctx=pn),pn},suppressOverwrites:function(e){return dm=e}}};bi("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return _d[i]=Ln[i]});Ii.add(fi.updateRoot);ja=_d.to({},{duration:0});var dC=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},pC=function(e,t){var n=e._targets,s,r,o;for(s in t)for(r=n.length;r--;)o=e._ptLookup[r][s],o&&(o=o.d)&&(o._pt&&(o=dC(o,s)),o&&o.modifier&&o.modifier(t[s],e,n[r],s))},sm=function(e,t){return{name:e,headless:1,rawVars:1,init:function(s,r,o){o._onInit=function(a){var l,c;if(Xn(r)&&(l={},bi(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}pC(a,r)}}}},pi=_d.registerPlugin({name:"attr",init:function(e,t,n,s,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],s,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Jn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},sm("roundProps",hm),sm("modifiers"),sm("snap",_v))||_d;Ln.version=fi.version=pi.version="3.15.1";iv=1;pm()&&il();var mC=Ut.Power0,gC=Ut.Power1,_C=Ut.Power2,xC=Ut.Power3,yC=Ut.Power4,vC=Ut.Linear,MC=Ut.Quad,SC=Ut.Cubic,bC=Ut.Quart,TC=Ut.Quint,EC=Ut.Strong,wC=Ut.Elastic,AC=Ut.Back,RC=Ut.SteppedEase,CC=Ut.Bounce,PC=Ut.Sine,IC=Ut.Expo,DC=Ut.Circ;var Pv,Xr,ol,Um,Oo,LC,Iv,Bm,NC=function(){return typeof window<"u"},gr={},Fo=180/Math.PI,al=Math.PI/180,rl=Math.atan2,Dv=1e8,Hm=/([A-Z])/g,FC=/(left|right|width|margin|padding|x)/i,OC=/[\s,\(]\S/,qs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Lm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},UC=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},BC=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},HC=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},kC=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},kv=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Vv=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},VC=function(e,t,n){return e.style[t]=n},zC=function(e,t,n){return e.style.setProperty(t,n)},GC=function(e,t,n){return e._gsap[t]=n},WC=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},XC=function(e,t,n,s,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},qC=function(e,t,n,s,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},bn="transform",Ni=bn+"Origin",YC=function i(e,t){var n=this,s=this.target,r=s.style,o=s._gsap;if(e in gr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=qs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=mr(s,a)}):this.tfm[e]=o.x?o[e]:mr(s,e),e===Ni&&(this.tfm.zOrigin=o.zOrigin);else return qs.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(bn)>=0)return;o.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Ni,t,"")),e=bn}(r||t)&&this.props.push(e,t,r[e])},zv=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},ZC=function(){var e=this.props,t=this.target,n=t.style,s=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Hm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];s.svg&&(s.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Bm(),(!r||!r.isStart)&&!n[bn]&&(zv(n),s.zOrigin&&n[Ni]&&(n[Ni]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Gv=function(e,t){var n={target:e,props:[],revert:ZC,save:YC};return e._gsap||pi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(s){return n.save(s)}),n},Wv,Nm=function(e,t){var n=Xr.createElementNS?Xr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Xr.createElement(e);return n&&n.style?n:Xr.createElement(e)},Zi=function i(e,t,n){var s=getComputedStyle(e);return s[t]||s.getPropertyValue(t.replace(Hm,"-$1").toLowerCase())||s.getPropertyValue(t)||!n&&i(e,ll(t)||t,1)||""},Lv="O,Moz,ms,Ms,Webkit".split(","),ll=function(e,t,n){var s=t||Oo,r=s.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Lv[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Lv[o]:"")+e},Fm=function(){NC()&&window.document&&(Pv=window,Xr=Pv.document,ol=Xr.documentElement,Oo=Nm("div")||{style:{}},LC=Nm("div"),bn=ll(bn),Ni=bn+"Origin",Oo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Wv=!!ll("perspective"),Bm=pi.core.reverting,Um=1)},Nv=function(e){var t=e.ownerSVGElement,n=Nm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),r;s.style.display="block",n.appendChild(s),ol.appendChild(n);try{r=s.getBBox()}catch{}return n.removeChild(s),ol.removeChild(n),r},Fv=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Xv=function(e){var t,n;try{t=e.getBBox()}catch{t=Nv(e),n=1}return t&&(t.width||t.height)||n||(t=Nv(e)),t&&!t.width&&!t.x&&!t.y?{x:+Fv(e,["x","cx","x1"])||0,y:+Fv(e,["y","cy","y1"])||0,width:0,height:0}:t},qv=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Xv(e))},Yr=function(e,t){if(t){var n=e.style,s;t in gr&&t!==Ni&&(t=bn),n.removeProperty?(s=t.substr(0,2),(s==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(s==="--"?t:t.replace(Hm,"-$1").toLowerCase())):n.removeAttribute(t)}},qr=function(e,t,n,s,r,o){var a=new Ti(e._pt,t,n,0,1,o?Vv:kv);return e._pt=a,a.b=s,a.e=r,e._props.push(n),a},Ov={deg:1,rad:1,turn:1},KC={grid:1,flex:1},Zr=function i(e,t,n,s){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Oo.style,l=FC.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=s==="px",d=s==="%",m,x,p,g;if(s===o||!r||Ov[s]||Ov[o])return r;if(o!=="px"&&!h&&(r=i(e,t,n,"px")),g=e.getCTM&&qv(e),(d||o==="%")&&(gr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],Rn(d?r/m*f:r/100*m);if(a[l?"width":"height"]=f+(h?o:s),x=s!=="rem"&&~t.indexOf("adius")||s==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Xr||!x.appendChild)&&(x=Xr.body),p=x._gsap,p&&d&&p.width&&l&&p.time===Ii.time&&!p.uncache)return Rn(r/p.width*f);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+s,m=e[u],v?e.style[t]=v:Yr(e,t)}else(d||o==="%")&&!KC[Zi(x,"display")]&&(a.position=Zi(e,"position")),x===e&&(a.position="static"),x.appendChild(Oo),m=Oo[u],x.removeChild(Oo),a.position="absolute";return l&&d&&(p=zr(x),p.time=Ii.time,p.width=x[u]),Rn(h?m*r/f:m&&r?f/m*r:0)},mr=function(e,t,n,s){var r;return Um||Fm(),t in qs&&t!=="transform"&&(t=qs[t],~t.indexOf(",")&&(t=t.split(",")[0])),gr[t]&&t!=="transform"?(r=hu(e,s),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Ed(Zi(e,Ni))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=Td[t]&&Td[t](e,t,n)||Zi(e,t)||Mm(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Zr(e,t,r,n)+n:r},$C=function(e,t,n,s){if(!n||n==="none"){var r=ll(t,e,1),o=r&&Zi(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Zi(e,"borderTopColor"))}var a=new Ti(this._pt,e.style,t,0,1,Cm),l=0,c=0,u,f,h,d,m,x,p,g,v,b,S,w;if(a.b=n,a.e=s,n+="",s+="",s.substring(0,6)==="var(--"&&(s=Zi(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(x=e.style[t],e.style[t]=s,s=Zi(e,t)||s,x?e.style[t]=x:Yr(e,t)),u=[n,s],bm(u),n=u[0],s=u[1],h=n.match(Po)||[],w=s.match(Po)||[],w.length){for(;f=Po.exec(s);)p=f[0],v=s.substring(l,f.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(x=h[c++]||"")&&(d=parseFloat(x)||0,S=x.substr((d+"").length),p.charAt(1)==="="&&(p=Io(d,p)+S),g=parseFloat(p),b=p.substr((g+"").length),l=Po.lastIndex-b.length,b||(b=b||Li.units[t]||S,l===s.length&&(s+=b,a.e+=b)),S!==b&&(d=Zr(e,t,x,b)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:g-d,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<s.length?s.substring(l,s.length):""}else a.r=t==="display"&&s==="none"?Vv:kv;return gm.test(s)&&(a.e=0),this._pt=a,a},Uv={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},JC=function(e){var t=e.split(" "),n=t[0],s=t[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(e=n,n=s,s=e),t[0]=Uv[n]||n,t[1]=Uv[s]||s,t.join(" ")},QC=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,s=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],gr[a]&&(l=1,a=a==="transformOrigin"?Ni:bn),Yr(n,a);l&&(Yr(n,bn),o&&(o.svg&&n.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",hu(n,1),o.uncache=1,zv(s)))}},Td={clearProps:function(e,t,n,s,r){if(r.data!=="isFromStart"){var o=e._pt=new Ti(e._pt,t,n,0,0,QC);return o.u=s,o.pr=-10,o.tween=r,e._props.push(n),1}}},uu=[1,0,0,1,0,0],Yv={},Zv=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Bv=function(e){var t=Zi(e,bn);return Zv(t)?uu:t.substr(7).match(mm).map(Rn)},km=function(e,t){var n=e._gsap||zr(e),s=e.style,r=Bv(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?uu:r):(r===uu&&!e.offsetParent&&e!==ol&&!n.svg&&(l=s.display,s.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ol.appendChild(e)),r=Bv(e),l?s.display=l:Yr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ol.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Om=function(e,t,n,s,r,o){var a=e._gsap,l=r||km(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],m=l[1],x=l[2],p=l[3],g=l[4],v=l[5],b=t.split(" "),S=parseFloat(b[0])||0,w=parseFloat(b[1])||0,E,_,M,R;n?l!==uu&&(_=d*p-m*x)&&(M=S*(p/_)+w*(-x/_)+(x*v-p*g)/_,R=S*(-m/_)+w*(d/_)-(d*v-m*g)/_,S=M,w=R):(E=Xv(e),S=E.x+(~b[0].indexOf("%")?S/100*E.width:S),w=E.y+(~(b[1]||b[0]).indexOf("%")?w/100*E.height:w)),s||s!==!1&&a.smooth?(g=S-c,v=w-u,a.xOffset=f+(g*d+v*x)-g,a.yOffset=h+(g*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=w,a.smooth=!!s,a.origin=t,a.originIsAbsolute=!!n,e.style[Ni]="0px 0px",o&&(qr(o,a,"xOrigin",c,S),qr(o,a,"yOrigin",u,w),qr(o,a,"xOffset",f,a.xOffset),qr(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+w)},hu=function(e,t){var n=e._gsap||new Tm(e);if("x"in n&&!t&&!n.uncache)return n;var s=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Zi(e,Ni)||"0",u,f,h,d,m,x,p,g,v,b,S,w,E,_,M,R,A,P,D,I,F,H,G,U,X,V,ie,ve,Ie,Ke,j,de;return u=f=h=x=p=g=v=b=S=0,d=m=1,n.svg=!!(e.getCTM&&qv(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[bn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[bn]!=="none"?l[bn]:"")),s.scale=s.rotate=s.translate="none"),_=km(e,n.svg),n.svg&&(n.uncache?(X=e.getBBox(),c=n.xOrigin-X.x+"px "+(n.yOrigin-X.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),Om(e,U||c,!!U||n.originIsAbsolute,n.smooth!==!1,_)),w=n.xOrigin||0,E=n.yOrigin||0,_!==uu&&(P=_[0],D=_[1],I=_[2],F=_[3],u=H=_[4],f=G=_[5],_.length===6?(d=Math.sqrt(P*P+D*D),m=Math.sqrt(F*F+I*I),x=P||D?rl(D,P)*Fo:0,v=I||F?rl(I,F)*Fo+x:0,v&&(m*=Math.abs(Math.cos(v*al))),n.svg&&(u-=w-(w*P+E*I),f-=E-(w*D+E*F))):(de=_[6],Ke=_[7],ie=_[8],ve=_[9],Ie=_[10],j=_[11],u=_[12],f=_[13],h=_[14],M=rl(de,Ie),p=M*Fo,M&&(R=Math.cos(-M),A=Math.sin(-M),U=H*R+ie*A,X=G*R+ve*A,V=de*R+Ie*A,ie=H*-A+ie*R,ve=G*-A+ve*R,Ie=de*-A+Ie*R,j=Ke*-A+j*R,H=U,G=X,de=V),M=rl(-I,Ie),g=M*Fo,M&&(R=Math.cos(-M),A=Math.sin(-M),U=P*R-ie*A,X=D*R-ve*A,V=I*R-Ie*A,j=F*A+j*R,P=U,D=X,I=V),M=rl(D,P),x=M*Fo,M&&(R=Math.cos(M),A=Math.sin(M),U=P*R+D*A,X=H*R+G*A,D=D*R-P*A,G=G*R-H*A,P=U,H=X),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,g=180-g),d=Rn(Math.sqrt(P*P+D*D+I*I)),m=Rn(Math.sqrt(G*G+de*de)),M=rl(H,G),v=Math.abs(M)>2e-4?M*Fo:0,S=j?1/(j<0?-j:j):0),n.svg&&(U=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Zv(Zi(e,bn)),U&&e.setAttribute("transform",U))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(d*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Rn(d),n.scaleY=Rn(m),n.rotation=Rn(x)+a,n.rotationX=Rn(p)+a,n.rotationY=Rn(g)+a,n.skewX=v+a,n.skewY=b+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(s[Ni]=Ed(c)),n.xOffset=n.yOffset=0,n.force3D=Li.force3D,n.renderTransform=n.svg?e3:Wv?Kv:jC,n.uncache=0,n},Ed=function(e){return(e=e.split(" "))[0]+" "+e[1]},Dm=function(e,t,n){var s=Qn(t);return Rn(parseFloat(t)+parseFloat(Zr(e,"x",n+"px",s)))+s},jC=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Kv(e,t)},Lo="0deg",cu="0px",No=") ",Kv=function(e,t){var n=t||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,m=n.scaleX,x=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,b=n.zOrigin,S="",w=g==="auto"&&e&&e!==1||g===!0;if(b&&(f!==Lo||u!==Lo)){var E=parseFloat(u)*al,_=Math.sin(E),M=Math.cos(E),R;E=parseFloat(f)*al,R=Math.cos(E),o=Dm(v,o,_*R*-b),a=Dm(v,a,-Math.sin(E)*-b),l=Dm(v,l,M*R*-b+b)}p!==cu&&(S+="perspective("+p+No),(s||r)&&(S+="translate("+s+"%, "+r+"%) "),(w||o!==cu||a!==cu||l!==cu)&&(S+=l!==cu||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+No),c!==Lo&&(S+="rotate("+c+No),u!==Lo&&(S+="rotateY("+u+No),f!==Lo&&(S+="rotateX("+f+No),(h!==Lo||d!==Lo)&&(S+="skew("+h+", "+d+No),(m!==1||x!==1)&&(S+="scale("+m+", "+x+No),v.style[bn]=S||"translate(0, 0)"},e3=function(e,t){var n=t||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,m=n.xOrigin,x=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,b=parseFloat(o),S=parseFloat(a),w,E,_,M,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=al,c*=al,w=Math.cos(l)*f,E=Math.sin(l)*f,_=Math.sin(l-c)*-h,M=Math.cos(l-c)*h,c&&(u*=al,R=Math.tan(c-u),R=Math.sqrt(1+R*R),_*=R,M*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),w*=R,E*=R)),w=Rn(w),E=Rn(E),_=Rn(_),M=Rn(M)):(w=f,M=h,E=_=0),(b&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(b=Zr(d,"x",o,"px"),S=Zr(d,"y",a,"px")),(m||x||p||g)&&(b=Rn(b+m-(m*w+x*_)+p),S=Rn(S+x-(m*E+x*M)+g)),(s||r)&&(R=d.getBBox(),b=Rn(b+s/100*R.width),S=Rn(S+r/100*R.height)),R="matrix("+w+","+E+","+_+","+M+","+b+","+S+")",d.setAttribute("transform",R),v&&(d.style[bn]=R)},t3=function(e,t,n,s,r){var o=360,a=Xn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Fo:1),c=l-s,u=s+c+"deg",f,h;return a&&(f=r.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Dv)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Dv)%o-~~(c/o)*o)),e._pt=h=new Ti(e._pt,t,n,s,c,UC),h.e=u,h.u="deg",e._props.push(n),h},Hv=function(e,t){for(var n in t)e[n]=t[n];return e},n3=function(e,t,n){var s=Hv({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,h,d,m;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[bn]=t,a=hu(n,1),Yr(n,bn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[bn],o[bn]=t,a=hu(n,1),o[bn]=c);for(l in gr)c=s[l],u=a[l],c!==u&&r.indexOf(l)<0&&(d=Qn(c),m=Qn(u),f=d!==m?Zr(n,l,c,m):parseFloat(c),h=parseFloat(u),e._pt=new Ti(e._pt,a,l,f,h-f,Lm),e._pt.u=m||0,e._props.push(l));Hv(a,s)};bi("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",s="Bottom",r="Left",o=(e<3?[t,n,s,r]:[t+r,t+n,s+n,s+r]).map(function(a){return e<2?i+a:"border"+a+i});Td[e>1?"border"+i:i]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(m){return mr(a,m,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(m,x){return d[m]=h[x]=h[x]||h[(x-1)/2|0]}),a.init(l,d,f)}});var Vm={name:"css",register:Fm,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,s,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,h,d,m,x,p,g,v,b,S,w,E,_,M,R;Um||Fm(),this.styles=this.styles||Gv(e),M=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(Pi[x]&&wm(x,t,n,s,e,r)))){if(d=typeof u,m=Td[x],d==="function"&&(u=u.call(n,s,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=sl(u)),m)m(this,e,x,u,n)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",dr.lastIndex=0,dr.test(c)||(p=Qn(c),g=Qn(u),g?p!==g&&(c=Zr(e,x,c,g)+g):p&&(u+=p)),this.add(a,"setProperty",c,u,s,r,0,0,x),o.push(x),M.push(x,0,a[x]);else if(d!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,s,e,r):l[x],Xn(c)&&~c.indexOf("random(")&&(c=sl(c)),Qn(c+"")||c==="auto"||(c+=Li.units[x]||Qn(mr(e,x))||""),(c+"").charAt(1)==="="&&(c=mr(e,x))):c=mr(e,x),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),x in qs&&(x==="autoAlpha"&&(h===1&&mr(e,"visibility")==="hidden"&&f&&(h=0),M.push("visibility",0,a.visibility),qr(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),x!=="scale"&&x!=="transform"&&(x=qs[x],~x.indexOf(",")&&(x=x.split(",")[0]))),b=x in gr,b){if(this.styles.save(x),R=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Zi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=Zi(e,"perspective"),A?e.style.perspective=A:Yr(e,"perspective")}f=parseFloat(u)}if(S||(w=e._gsap,w.renderTransform&&!t.parseTransform||hu(e,t.parseTransform),E=t.smoothOrigin!==!1&&w.smooth,S=this._pt=new Ti(this._pt,a,bn,0,1,w.renderTransform,w,0,-1),S.dep=1),x==="scale")this._pt=new Ti(this._pt,w,"scaleY",w.scaleY,(v?Io(w.scaleY,v+f):f)-w.scaleY||0,Lm),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(Ni,0,a[Ni]),u=JC(u),w.svg?Om(e,u,0,E,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==w.zOrigin&&qr(this,w,"zOrigin",w.zOrigin,g),qr(this,a,x,Ed(c),Ed(u)));continue}else if(x==="svgOrigin"){Om(e,u,1,E,0,this);continue}else if(x in Yv){t3(this,w,x,h,v?Io(h,v+u):u);continue}else if(x==="smoothOrigin"){qr(this,w,"smooth",w.smooth,u);continue}else if(x==="force3D"){w[x]=u;continue}else if(x==="transform"){n3(this,u,e);continue}}else x in a||(x=ll(x)||x);if(b||(f||f===0)&&(h||h===0)&&!OC.test(u)&&x in a)p=(c+"").substr((h+"").length),f||(f=0),g=Qn(u)||(x in Li.units?Li.units[x]:p),p!==g&&(h=Zr(e,x,c,g)),this._pt=new Ti(this._pt,b?w:a,x,h,(v?Io(h,v+f):f)-h,!b&&(g==="px"||x==="zIndex")&&t.autoRound!==!1?kC:Lm),this._pt.u=g||0,b&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=HC):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=BC);else if(x in a)$C.call(this,e,x,c,v?v+u:u);else if(x in e)this.add(e,x,c||e[x],v?v+u:u,s,r);else if(x!=="parseTransform"){yd(x,u);continue}b||(x in a?M.push(x,0,a[x]):typeof e[x]=="function"?M.push(x,2,e[x]()):M.push(x,1,c||e[x])),o.push(x)}}_&&Im(this)},render:function(e,t){if(t.tween._time||!Bm())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:mr,aliases:qs,getSetter:function(e,t,n){var s=qs[t];return s&&s.indexOf(",")<0&&(t=s),t in gr&&t!==Ni&&(e._gsap.x||mr(e,"x"))?n&&Iv===n?t==="scale"?WC:GC:(Iv=n||{})&&(t==="scale"?XC:qC):e.style&&!xd(e.style[t])?VC:~t.indexOf("-")?zC:bd(e,t)},core:{_removeProperty:Yr,_getMatrix:km}};pi.utils.checkPrefix=ll;pi.core.getStyleSaver=Gv;(function(i,e,t,n){var s=bi(i+","+e+","+t,function(r){gr[r]=1});bi(e,function(r){Li.units[r]="deg",Yv[r]=1}),qs[s[13]]=i+","+e,bi(n,function(r){var o=r.split(":");qs[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");bi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Li.units[i]="px"});pi.registerPlugin(Vm);var Vt=pi.registerPlugin(Vm)||pi,iN=Vt.core.Tween;var wd=class{constructor(e){this.stop=()=>{for(let n of this.animations)n.stop()};let t=new Set;for(let n of e)n&&t.add(n.grouped||n);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(n=>n.attachTimeline(e));return()=>{t.forEach((n,s)=>{n&&n(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return $v(this.animations,"duration")}get iterationDuration(){return $v(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function $v(i,e){let t=0;for(let n=0;n<i.length;n++){let s=i[n][e];s!==null&&s>t&&(t=s)}return t}var cl=class extends wd{then(e,t){return this.finished.finally(e).then(()=>{})}};function zm(i,e){i.indexOf(e)===-1&&i.push(e)}function _r(i,e){let t=i.indexOf(e);t>-1&&i.splice(t,1)}var Ki=(i,e,t)=>t>e?e:t<i?i:t;var jn={};var fu=i=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(i);var Uo=i=>typeof i=="object"&&i!==null;var du=i=>/^0[^.\s]+$/u.test(i);function Gm(i){let e;return()=>(e===void 0&&(e=i()),e)}var xr=i=>i;var pu=(...i)=>i.reduce((e,t)=>n=>t(e(n)));var Bo=(i,e,t)=>{let n=e-i;return n?(t-i)/n:1};var ul=class{constructor(){this.subscriptions=[]}add(e){return zm(this.subscriptions,e),()=>this.remove(e)}remove(e){_r(this.subscriptions,e)}notify(e,t,n){let s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](e,t,n);else for(let r=0;r<s;r++){let o=this.subscriptions[r];o&&o(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var ei=i=>i*1e3,$i=i=>i/1e3;var Wm=(i,e)=>e?i*(1e3/e):0;var Jv=(i,e,t)=>{let n=e-i;return((t-i)%n+n)%n+i};var Xm=(i,e,t)=>i*(3*(1-i)*((1-i)*e+i*t)+i*i);function Kr(i,e,t,n){return i===e&&t===n?xr:s=>{let r=0,o=1,a=s;for(let l=0;;l++){a>=r&&a<=o||(a=(r+o)/2);let c=Xm(a,i,t)-s;if(c*c<1e-28||l===40)break;c>0?o=a:r=a,a-=c*1e-7/(Xm(a+1e-7,i,t)-s-c)}return Xm(a,e,n)}}var Ad=i=>e=>e<=.5?i(2*e)/2:(2-i(2*(1-e)))/2;var Ho=i=>e=>1-i(1-e);var qm=Kr(.33,1.53,.69,.99),mu=Ho(qm),Qv=Ad(mu);var jv=i=>i>=1?1:(i*=2)<1?.5*mu(i):.5*(2-Math.pow(2,-10*(i-1)));var Rd=i=>1-Math.sin(Math.acos(i)),e1=Ho(Rd),t1=Ad(Rd);var Ym=Kr(.42,0,1,1),Zm=Kr(0,0,.58,1),hl=Kr(.42,0,.58,1);var yr=i=>Array.isArray(i)&&typeof i[0]!="number";function gu(i,e){return yr(i)?i[Jv(0,i.length,e)]:i}var ko=i=>Array.isArray(i)&&typeof i[0]=="number";var i3={linear:xr,easeIn:Ym,easeInOut:hl,easeOut:Zm,circIn:Rd,circInOut:t1,circOut:e1,backIn:mu,backInOut:Qv,backOut:qm,anticipate:jv},s3=i=>typeof i=="string",vr=i=>{if(ko(i)){typeof process<"u";let[e,t,n,s]=i;return Kr(e,t,n,s)}else if(s3(i))return typeof process<"u",i3[i];return i};var ti={delta:0,timestamp:0,isProcessing:!1};var Cd;function r3(){Cd=void 0}var un={now:()=>(Cd===void 0&&un.set(ti.isProcessing||jn.useManualTiming?ti.timestamp:performance.now()),Cd),set:i=>{Cd=i,queueMicrotask(r3)}};var Vo=i=>i.startsWith("--");function zo(i,e,t){Vo(e)?i.style.setProperty(e,t):i.style[e]=t}var n1=(i,e,t)=>i.animate(e,t),i1=(i,e,t)=>new Animation(new KeyframeEffect(i,e,t));function fl(i,{repeat:e,repeatType:t="loop"},n,s=1){let r,o,a=0;for(let u=0;u<i.length;u++){let f=i[u];f!==null&&(a++||(r=f),o=f)}let c=s<0||e&&t!=="loop"&&e%2===1?0:a-1;return!c||n===void 0?c?o:r:n}var Go=(i,e,t=10)=>{let n="",s=Math.max(Math.round(e/t),2);for(let r=0;r<s;r++)n+=Math.round(i(r/(s-1))*1e4)/1e4+", ";return`linear(${n.substring(0,n.length-2)})`};function dl(i,e=50,t=2e4,n){let s=0,r=i.next(s);for(n?.push(r.value);!r.done&&s<t;)s+=e,r=i.next(s),n?.push(r.value);return s>=t?1/0:s}function Wo(i,e=100,t){let{keyframes:n,velocity:s}=i,r=n&&n[n.length-1]-n[0],o=t({...i,velocity:s&&r?s*e/r:s,keyframes:[0,e]}),a=Math.min(dl(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:$i(a)}}var s1=100,r1=10,o3=1,a3=800,l1=.3,l3=.3,c3=.01,u3=2,h3=.005,f3=.5,d3=.01,p3=10,o1=.05,c1=i=>i<0?1/Math.max(1+i,o1):Math.max(1-i,o1);function u1(i,e){if(!(i>1))return 1;let t=Math.sqrt(i*i-1),n=i-t,s=i+t,r=2*t*Math.exp(-e)*(1+e);return h1(o=>s*Math.exp(-n*o)-n*Math.exp(-s*o)-r,o=>Math.exp(-s*o)-Math.exp(-n*o),e)/e}function Qm(i,e){return i*Math.sqrt(1-e*e)}var m3=12;function h1(i,e,t){let n=t;for(let s=1;s<m3;s++)n=n-i(n)/e(n);return n}var $m=.001;function g3({duration:i=a3,bounce:e=l1}){let t,n,s=c1(e);i=Ki(d3,p3,$i(i)),s<1?(t=c=>{let u=c*s,f=u*i,h=Qm(c,s),d=Math.exp(-f);return $m-u/h*d},n=c=>{let f=c*s*i,h=s*s*c*c*i,d=Math.exp(-f),m=Qm(c*c,s);return(-t(c)+$m>0?-1:1)*-h*d/m}):(t=c=>{let u=Math.exp(-c*i),f=c*i+1;return-$m+u*f},n=c=>{let u=Math.exp(-c*i),f=-c*(i*i);return u*f});let r=5/i,o=h1(t,n,r),a=o*u1(s,o*i),l=a*a;return{stiffness:l,damping:s*2*Math.sqrt(l),duration:ei(i)}}var jm=(i,e)=>(e?i>=0:i>0)&&i<1/0;function Jm(i,e){if(jm(i,e))return i}function f1(i){let e=Jm(i.stiffness),t=Jm(i.damping,!0),n=Jm(i.mass),s={...i,stiffness:e??s1,damping:t??r1,mass:n??o3,isResolvedFromDuration:!1,isTimeDefined:(e??t??n)===void 0&&(i.duration!==void 0||i.bounce!==void 0)};if(s.isTimeDefined){if(i.visualDuration){let r=c1(i.bounce||0),o=2*Math.PI/(i.visualDuration*1.2)*u1(r,2*Math.PI/1.2);s.stiffness=o*o,s.damping=2*r*Math.sqrt(s.stiffness)}else Object.assign(s,g3(s)),s.isResolvedFromDuration=!0;(!jm(s.stiffness)||!jm(s.damping,!0))&&(s.stiffness=s1,s.damping=r1)}return s}function a1(i=l3,e=l1){let t=typeof i!="object"?{visualDuration:i,keyframes:[0,1],bounce:e}:i,n=t.keyframes[0],s=t.keyframes[t.keyframes.length-1],r={done:!1,value:n},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:f}=f1(t),h=_=>u?0:-$i(_),d=a/(2*Math.sqrt(o*l)),m=$i(Math.sqrt(o/l)),x=d*m,p={target:s,delta:s-n,velocity:h(t.velocity)||0,restSpeed:0,restDelta:0},g=()=>{let _=Math.abs(p.delta)<5;p.restSpeed=t.restSpeed||(_?c3:u3),p.restDelta=t.restDelta||(_?h3:f3)};g();let v,b,S;if(d<1){let _=Qm(m,d),M={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{M.A=(p.velocity+x*p.delta)/_,M.sinC=x*M.A+p.delta*_,M.cosC=x*p.delta-M.A*_};let R=A=>{A!==M.t&&(M.t=A,M.env=Math.exp(-x*A),M.sin=Math.sin(_*A),M.cos=Math.cos(_*A))};v=A=>(R(A),p.target-M.env*(M.A*M.sin+p.delta*M.cos)),b=A=>(R(A),M.env*(M.sinC*M.sin+M.cosC*M.cos))}else if(d===1){let _={C:0};S=()=>{_.C=p.velocity+m*p.delta},v=M=>p.target-Math.exp(-m*M)*(p.delta+_.C*M),b=M=>Math.exp(-m*M)*(m*_.C*M-p.velocity)}else{let _=m*Math.sqrt(d*d-1),M=x-_,R=x+_,A=_<1||f?1/0:300/_,P=(I,F)=>Math.exp(F>A?(x-I)*A-x*F:-I*F),D={S:0,F:0};S=()=>{let I=(p.velocity+x*p.delta)/_;D.S=(p.delta+I)/2,D.F=(p.delta-I)/2},v=I=>p.target-D.S*P(M,I)-D.F*P(R,I),b=I=>M*D.S*P(M,I)+R*D.F*P(R,I)}S();let w=u&&c||null,E={calculatedDuration:w,retarget:(_,M)=>{p.target=_[_.length-1],p.delta=p.target-_[0],p.velocity=h(M),t.restSpeed&&t.restDelta||g(),E.calculatedDuration=w,r.done=!1,S()},velocity:_=>ei(b(_)),next:_=>{let M=v(_);if(u)r.done=_>=c;else{let R=ei(b(_));r.done=Math.abs(R)<=p.restSpeed&&Math.abs(p.target-M)<=p.restDelta}return r.value=r.done?p.target:M,r},toString:()=>{let _=Math.min(dl(E),2e4),M=Go(R=>E.next(_*R).value,_,30);return _+"ms "+M}};return E}var Ys=Object.assign(a1,{applyToOptions:i=>{let e=Wo(i,100,a1);return i.ease=e.ease,i.duration=ei(e.duration),i.type="keyframes",i}});function Xo({keyframes:i,velocity:e=0,power:t=.8,timeConstant:n=325,bounceDamping:s=10,bounceStiffness:r=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let f=i[0],h={done:!1,value:f},d=_=>_<a||_>l,m=_=>a===void 0?l:l===void 0||Math.abs(a-_)<Math.abs(l-_)?a:l,x=t*e,p=f+x,g=o?o(p):p;g!==p&&(x=g-f);let v=_=>-x*Math.exp(-_/n),b=_=>{let M=v(_);h.done=Math.abs(M)<=c,h.value=h.done?g:_?g+M:f},S,w,E=_=>{d(h.value)&&(S=_,w=Ys({keyframes:[h.value,m(h.value)],velocity:-v(_)/n*1e3,damping:s,stiffness:r,restDelta:c,restSpeed:u}))};return E(0),{calculatedDuration:null,next:_=>{let M=!1;return!w&&S===void 0&&(M=!0,b(_),E(_)),S!==void 0&&_>=S?w.next(_-S):(!M&&b(_),h)}}}var Pd=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function d1(i){let e=new Set,t=new Set,n=!1,s=!1,r,o=new Set,a;function l(u){o.has(u)&&(t.add(u),i());try{(r=u)(a)}catch(f){queueMicrotask(()=>{throw f})}}let c={schedule:(u,f=!1,h=!1)=>{let d=h&&n,m=d?e:t;return f&&o.add(u),d&&u!==r&&m.delete(u),m.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,n){s=!0;return}n=!0;let f=e;e=t,t=f,e.forEach(l),e.clear(),r=void 0,n=!1,s&&(s=!1,c.process(u))}};return c}var _3=40;function p1(i,e,t={delta:0,timestamp:0,isProcessing:!1}){let n=!1,s=!0,r=()=>n=!0,o={},a={};for(let b of Pd){let S=o[b]=d1(r);a[b]=(w,E=!1,_=!1)=>(n||g(),S.schedule(w,E,_))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:f,update:h,preRender:d,render:m,postRender:x}=o,p=()=>{let b=jn.useManualTiming,S=b?t.timestamp:performance.now();n=!1,b||(t.delta=s?1e3/60:Math.max(Math.min(S-t.timestamp,_3),1)),t.timestamp=S,t.isProcessing=!0,l.process(t),c.process(t),u.process(t),f.process(t),h.process(t),d.process(t),m.process(t),x.process(t),t.isProcessing=!1,n&&e&&(s=!1,i(p))},g=()=>{n=!0,s=!0,t.isProcessing||i(p)};return{schedule:a,cancel:b=>{for(let S=0;S<Pd.length;S++)o[Pd[S]].cancel(b)},state:t,steps:o}}var m1=p1(typeof requestAnimationFrame<"u"?requestAnimationFrame:xr,!0,ti),kn=m1.schedule,g1=m1.cancel;var _1=i=>{let e=({timestamp:t})=>i(t);return{start:(t=!0)=>kn.update(e,t),stop:()=>g1(e),now:()=>ti.isProcessing?ti.timestamp:un.now()}};var Zs=i=>Math.round(i*1e5)/1e5;var x3=i=>e=>typeof e=="string"&&e.startsWith(i);var y3=x3("var(--"),pl=i=>y3(i)?v3.test(i.split("/*")[0].trim()):!1,v3=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Id(i){return typeof i!="string"?!1:i.split("/*")[0].includes("var(--")}var eg=i=>typeof i=="number",Dd={test:eg,parse:parseFloat,transform:i=>i},Mr={test:eg,parse:parseFloat,transform:i=>Ki(0,1,i)},_u={test:eg,parse:parseFloat,transform:i=>i,default:1};var Ld=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var x1=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var ml=(i,e)=>t=>!!(typeof t=="string"&&x1.test(t)&&t.startsWith(i)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Nd=(i,e,t)=>n=>{if(typeof n!="string")return n;let[s,r,o,a]=n.match(Ld);return{[i]:parseFloat(s),[e]:parseFloat(r),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var tg={test:i=>typeof i=="number",parse:parseFloat,transform:i=>Math.round(Ki(0,255,i))},ng=({red:i,green:e,blue:t,alpha:n=1})=>"rgba("+tg.transform(i)+", "+tg.transform(e)+", "+tg.transform(t)+", "+Zs(Mr.transform(n))+")",$r={test:ml("rgb","red"),parse:Nd("red","green","blue"),transform:ng};var Fd=(i,e,t)=>{let n=i.substring(1+e*t,1+(e+1)*t);return t>1?n:n+n};function M3(i){let e=i.length>5?2:1,t=Fd(i,3,e);return{red:parseInt(Fd(i,0,e),16),green:parseInt(Fd(i,1,e),16),blue:parseInt(Fd(i,2,e),16),alpha:t?parseInt(t,16)/255:1}}var xu={test:ml("#"),parse:M3,transform:ng};var yu=i=>({test:e=>typeof e=="string"&&e.endsWith(i)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${i}`}),Es=yu("deg"),Jr=yu("%"),rt=yu("px"),y1=yu("vh"),v1=yu("vw"),ig={...Jr,parse:i=>Jr.parse(i)/100,transform:i=>Jr.transform(i*100)};var Qr={test:ml("hsl","hue"),parse:Nd("hue","saturation","lightness"),transform:({hue:i,saturation:e,lightness:t,alpha:n=1})=>"hsla("+Math.round(i)+", "+Jr.transform(Zs(e))+", "+Jr.transform(Zs(t))+", "+Zs(Mr.transform(n))+")"};var ws={test:i=>$r.test(i)||xu.test(i)||Qr.test(i),parse:i=>$r.test(i)?$r.parse(i):Qr.test(i)?Qr.parse(i):xu.parse(i),transform:i=>typeof i=="string"?i:i.hasOwnProperty("red")?$r.transform(i):Qr.transform(i),getAnimatableNone:i=>{let e=ws.parse(i);return e.alpha=0,ws.transform(e)}};var S3=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,b3=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function T3(i){return isNaN(i)&&typeof i=="string"&&sg(i)}var S1="number",b1="color",E3="var",w3="var(",M1="${}",A3=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function sg(i){let e=i.toString();return S3.test(e)||b3.test(e)}function gl(i){let e=i.toString(),t=[],n={color:[],number:[],var:[]},s=[],r=0,a=e.replace(A3,l=>(ws.test(l)?(n.color.push(r),s.push(b1),t.push(ws.parse(l))):l.startsWith(w3)?(n.var.push(r),s.push(E3),t.push(l)):(n.number.push(r),s.push(S1),t.push(parseFloat(l))),++r,M1)).split(M1);return{values:t,split:a,indexes:n,types:s}}function R3(i){return gl(i).values}function Od({split:i,types:e}){let t=i.length;return n=>{let s="";for(let r=0;r<t;r++)if(s+=i[r],n[r]!==void 0){let o=e[r];o===S1?s+=Zs(n[r]):o===b1?s+=ws.transform(n[r]):s+=n[r]}return s}}function C3(i){return Od(gl(i))}var P3=(i,e)=>typeof i=="number"?e?.trim().endsWith("/")?i:0:ws.test(i)?ws.getAnimatableNone(i):i;function I3(i){let e=gl(i);return Od(e)(e.values.map((n,s)=>P3(n,e.split[s])))}var Ji={test:T3,parse:R3,createTransformer:C3,getAnimatableNone:I3};function rg(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*(2/3-t)*6:i}function T1({hue:i,saturation:e,lightness:t,alpha:n}){i/=360,e/=100,t/=100;let s=0,r=0,o=0;if(!e)s=r=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;s=rg(l,a,i+1/3),r=rg(l,a,i),o=rg(l,a,i-1/3)}return{red:Math.round(s*255),green:Math.round(r*255),blue:Math.round(o*255),alpha:n}}function _l(i,e){return t=>t>0?e:i}var As=(i,e,t)=>i+(e-i)*t,og=(i,e)=>t=>As(i,e,t);var ag=(i,e,t)=>{let n=i*i,s=t*(e*e-n)+n;return s<0?0:Math.sqrt(s)},D3=[xu,$r,Qr],L3=i=>D3.find(e=>e.test(i));function E1(i){let e=L3(i);if(!e)return!1;let t=e.parse(i);return e===Qr&&(t=T1(t)),t}var lg=(i,e)=>{let t=E1(i),n=E1(e);if(!t||!n)return _l(i,e);let s={...t};return r=>(s.red=ag(t.red,n.red,r),s.green=ag(t.green,n.green,r),s.blue=ag(t.blue,n.blue,r),s.alpha=As(t.alpha,n.alpha,r),$r.transform(s))};var Ud=new Set(["none","hidden"]);function w1(i,e){return Ud.has(i)?t=>t<=0?i:e:t=>t>=1?e:i}function Bd(i){return typeof i=="number"?og:typeof i=="string"?pl(i)?_l:ws.test(i)?lg:O3:Array.isArray(i)?A1:typeof i=="object"?ws.test(i)?lg:N3:_l}function A1(i,e){let t=[...i],n=t.length,s=i.map((r,o)=>Bd(r)(r,e[o]));return r=>{for(let o=0;o<n;o++)t[o]=s[o](r);return t}}function N3(i,e){let t={...i,...e},n={};for(let s in t)i[s]!==void 0&&e[s]!==void 0&&(n[s]=Bd(i[s])(i[s],e[s]));return s=>{for(let r in n)t[r]=n[r](s);return t}}function F3(i,e){let t=[],n={color:0,var:0,number:0};for(let s=0;s<e.values.length;s++){let r=e.types[s],o=i.indexes[r][n[r]],a=i.values[o]??0;t[s]=a,n[r]++}return t}var O3=(i,e)=>{let t=gl(i),n=gl(e);return t.indexes.var.length===n.indexes.var.length&&t.indexes.color.length===n.indexes.color.length&&t.indexes.number.length>=n.indexes.number.length?Ud.has(i)&&!n.values.length||Ud.has(e)&&!t.values.length?w1(i,e):pu(A1(F3(t,n),n.values),Od(n)):_l(i,e)};var R1=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function U3(i,e){let t=R1.exec(i);if(!t)return;let n=R1.exec(e);if(!n||t[2]!==n[2])return;let s=t[2],r=parseFloat(t[1]),o=parseFloat(n[1]);return a=>Zs(As(r,o,a))+s}function xl(i,e,t){if(typeof i=="number"&&typeof e=="number"&&typeof t=="number")return As(i,e,t);if(typeof i=="string"&&typeof e=="string"){let s=U3(i,e);if(s)return s}return Bd(i)(i,e)}function B3(i,e,t){let n=[],s=jn.mix||xl,r=i.length-1;for(let o=0;o<r;o++){let a=t?.(i[o],i[o+1])||s(i[o],i[o+1]);if(e){let l=Array.isArray(e)?e[o]||xr:e;a=pu(l,a)}n.push(a)}return n}function C1(i,e,{clamp:t=!0,ease:n,mixer:s}={}){let r=i.length;if(r===1)return()=>e[0];if(r===2&&e[0]===e[1])return()=>e[1];let o=i[0]===i[1];i[0]>i[r-1]&&(i=[...i].reverse(),e=[...e].reverse());let a=B3(e,n,s),l=a.length,c=u=>{if(o&&u<i[0])return e[0];let f=0;if(l>1)for(;f<i.length-2&&!(u<i[f+1]);f++);let h=Bo(i[f],i[f+1],u);return a[f](h)};return t?u=>c(Ki(i[0],i[r-1],u)):c}function qo(i){let e=[0],t=i.length-1;for(let n=1;n<=t;n++)e.push(n/t);return e}function P1(i,e){return i.map(t=>t*e)}function H3(i,e){return i.map(()=>e||hl).splice(0,i.length-1)}function us(i){return k3(i,xl,C1)}function k3({duration:i=300,keyframes:e,times:t,ease:n="easeInOut",mixer:s},r,o){let a=typeof e[0]=="number"?void 0:s,l=yr(n)?n.map(vr):vr(n)||hl,c={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let m=1;m<e.length;m++)if(e[m]!==e[m-1]){if(u>=0){u=-2;break}u=m-1}}let f=t&&t.length===e.length?t:qo(e);if(u>=0||!o){let m=f[u]*i,x=f[u+1]*i,p=e[u],g=e[u+1],v=Array.isArray(l)?l[u]:l,b=(jn.mix||r)(p,g),S=e.length-2;return{calculatedDuration:i,next:w=>(c.value=u&&w<m?b(0):u<S&&(w>=x||!i)?typeof g=="number"?g:b(1):b(v(w>=x||!i?1:w<=m?0:(w-m)/(x-m))),c.done=w>=i,c)}}let h=P1(f,i),d=o(h,e,{ease:Array.isArray(l)?l:H3(e,l),mixer:a});return{calculatedDuration:i,next:m=>(c.value=d(m),c.done=m>=i,c)}}var V3={decay:Xo,inertia:Xo,spring:Ys};function Hd(i,e){let{type:t}=i;typeof t=="string"&&(i.type=t==="tween"||t==="keyframes"?e:V3[t])}function Yo(i,e){let{options:t}=i;Hd(t,us);let{type:n,repeat:s=0,repeatDelay:r=0,repeatType:o,velocity:a=0}=t,{keyframes:l}=t,c=n||us;if(e&&c===us&&o!=="mirror"){I1(i,t.duration??300,s,r),i.generator=void 0,i.mixKeyframes=void 0;return}if(i.mixKeyframes=void 0,c!==us&&typeof l[0]!="number"){let f=t.mixer?.(l[0],l[1])||xl(l[0],l[1]);i.mixKeyframes=h=>f(h/100),l=[0,100]}let u=c(l===t.keyframes?t:{...t,keyframes:l});o==="mirror"&&(i.mirroredGenerator=c({...t,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=dl(u)),I1(i,u.calculatedDuration,s,r),i.generator=u}function I1(i,e,t,n){i.calculatedDuration=e,i.resolvedDuration=e+n,i.totalDuration=i.resolvedDuration*(t+1)-n}function cg(i,e,t){let{generator:n,totalDuration:s,mixKeyframes:r,mirroredGenerator:o,resolvedDuration:a}=i,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f}=i.options;if(t){let x=i.delayState||(i.delayState={done:!1,value:void 0});return x.value=l[0],x}let h=e,d=n;if(c){let x=Math.min(e,s)/a,p=Math.floor(x),g=x%1;!g&&x>=1&&(g=1),g===1&&p--,p=Math.min(p,c+1),p%2&&(u==="reverse"?(g=1-g,f&&(g-=f/a)):u==="mirror"&&(d=o)),h=Ki(0,1,g)*a}let m=d.next(h);return r&&(m.value=r(m.value)),m}var z3=40,D1=(i,e)=>e-i>z3&&!jn.useManualTiming?e:i;function G3(i,e){return{kind:i,animation:e,timestamp:un.now(),frameTimestamp:ti.timestamp,frameIsProcessing:ti.isProcessing}}function L1(i,e,t){let n=globalThis.__MOTION_INSPECT__;if(n)try{n({...G3("animation-start",i),options:t?{...e,...t}:e})}catch{}}var vu=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var yl=new WeakMap,kd={};var Mu=new Set,W3=0,wu=(i,e)=>{e?Mu.add(i):Mu.delete(i),W3=Mu.size},X3=6,Su=new Map,Sr=new Map,N1=i=>i.size>=X3,U1=()=>N1(Sr)||N1(Su);var zd=new Set,Ko=1e3/60,bu=Ko,Gd=0,Wd=0,Zo=0,Tu=0,Vd=0,hg=0,Eu=0,ug,q3=()=>Tu=performance.now(),fg=4,B1=()=>{let i=performance.now();if(!Zo||i-Tu>500)return Eu=0;hg+=Math.max(i-Eu-fg-1,0),Eu=i,setTimeout(B1,fg)},Xd={computer:2e3,touch:100,max:500},F1,H1=()=>typeof matchMedia<"u"&&(F1||(F1=matchMedia("(pointer:coarse)"))).matches,dg=i=>Math.max(Sr.size,Su.size)>i,k1=()=>dg(H1()?Xd.touch:Xd.computer),O1=i=>bu>Ko*i&&Gd>(dg(Xd.max)&&H1()?dg(Xd.max*2)?1/0:Ko:Math.max(Ko,Wd)/4),Yd=!1,qd=0,pg=0,mg=30,Y3=i=>i.schedule(!0),gg=i=>{Yd=i,qd=12,pg=0,i?(zd.forEach(Y3),zd.clear()):Mu.forEach(V1)},Z3=()=>{let{timestamp:i}=ti;if(Zo&&i-Zo<500&&(bu+=(Math.min(i-Zo,100)-bu)*.1,Gd+=(Math.max(hg-Vd,0)-Gd)*.1,Wd+=(Vd-Wd)*.1,Ko=Math.max(4,Math.min(Ko,bu))),Zo=i,hg=0,Vd=(Tu=performance.now())-i,!ug&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;ug=e.port2,e.port1.onmessage=()=>{Vd+=performance.now()-Tu,requestAnimationFrame(q3)}}Eu||(Eu=Tu,setTimeout(B1,fg)),ug?.postMessage(0),!(qd&&--qd)&&(Yd?O1(1.1)?pg=0:++pg>=mg&&(mg*=2,gg(!1)):O1(1.25)?gg(!0):Mu.forEach(V1))},Au=i=>!!(kd.mark=_g)&&U1()&&!Yd&&k1()&&!!zd.add(i),V1=i=>i.isScrolling||Au(i)&&i.demote(!0),vl=i=>zd.delete(i),z1=()=>{Su=Sr,Sr=new Map,Su.forEach((i,e)=>i?.animation?.state==="running"&&Sr.set(e,i)),U1()&&k1()?Z3():(gg(!0),Yd=!1,qd=Zo=Gd=Wd=0,bu=Ko=1e3/60,mg=30),Su.size?kn.postRender(z1):Zo=0},_g=(i,e)=>{if(Sr.has(i)){e&&Sr.set(i,e);return}Sr.size||kn.postRender(z1),Sr.set(i,e)};var Ru=class extends vu{constructor(e,t,n,s,r){super(),this.parent=e,this.options=t,this.value=n,this.plan=s,this.onDone=r,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>K3(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),Yo(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&W1(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??K1(this.parent,this,$3(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,n){this.generator||Yo(this);let{options:s,totalDuration:r}=this;return e-=s.delay||0,!n&&e>=r&&s.type!==Xo?fl(s.keyframes,s,t?void 0:s.finalKeyframe):cg(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(J1(e,this),this.generator||Yo(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let n=q1(this,...t);n.playbackRate=e.playbackSpeed,Cu(e,n)}catch{}}sync(){Y1(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(un.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===Xo?this.sampleAt(un.now()):yg(this)),xg(this))}};function W1(i){vg(i.parent,un.now());let e=i.group=i.composition.join(i);e.isJS||e.schedule(!1)}function xg(i){let{parent:e,group:t}=i;i.isDone||e.numDone++,i.isDone=!0,i.notifyFinished(),i.onDone(),i.pooled&&vl(i),i.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(i),(i.native||t)&&Q1(e)}function yg(i){let{options:e}=i;return fl(e.keyframes,e,e.finalKeyframe,i.parent.playbackSpeed)}function K3(i){i.isStopped||(i.parent.state==="idle"||i.options.onStop?.(),i.isStopped=!0,i.resolver?.cancel(),j1(i),Q3(i.parent,i))}var Kd={},Ml=class extends vu{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,n,s){let r=new Ru(this,e,t,n,s);return this.tracks.push(r),this.numPending++,r}onTrackReady(e,t=e){L1(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:n,totalDuration:s,options:r}=e;n>this.calculatedDuration&&(this.calculatedDuration=n);let o=s+(r.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){Mg(this),this.options.autoplay===!1?Sg(this):bl(this,!1,!0),jr(this,e=>Cu(this,e))}pool(e,t,n){if(e.name==="transform"&&!n[0].pseudoElement&&(e.pooled=[t,n],Au(e)))return e.init();e.resolver=void 0;let s=J3(e,n),r;s&&Rs?.[0]===this&&Rs[1]===t&&Rs[2]===s?(Rs[4][e.name]=e.options.keyframes,r=Rs[3],Zd.set(r,(Zd.get(r)||1)+1),r.effect.setKeyframes(Rs[4]),Ks(e.native=r,e)):(r=q1(e,t,n),s&&r.effect.setKeyframes&&(Rs||queueMicrotask(()=>Rs=void 0),Rs=[this,t,s,r,X1]));let{duration:o,iterations:a}=n[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),Cu(this,r)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;vg(this,e);let{playbackSpeed:t,holdTime:n,totalDuration:s,tracks:r}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-s/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=n===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,f=$1(this),h=this.numPending,d=0,m=!1;for(let x=0;x<r.length;x++){let p=r[x];if(p.isDone||p.isStopped||!p.isReady)continue;let{options:g}=p,v=g.delay||0,b=p.totalDuration,S=K1(this,p,o,f)-(a?v:-v),w=a?S<0:S>b,E=c?b:Math.max(S,0);if(m||(m=!0,this.currentTime=E),p.native||!c&&!this.isCancelling&&p.isAccelerated()){h++,d++;continue}if(w&&!c&&p.value.get?.()===g.keyframes[0]&&!p.plan.transition.onUpdate&&!p.value.passiveEffect){h++;continue}p.generator||Yo(p);let _=cg(p,E,w),{value:M}=_,R=!w&&(a?p.calculatedDuration<1/0?E>=b:_.done:E<=0),A=c||u&&R;A&&g.type!==Xo&&(M=yg(p)),p.update(M),A?xg(p):h++}this.numOut&&(this.tracks=r.filter(x=>!x.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===d,!h&&(u||c)&&this.finish()}finish(){Sl(this,"finished"),Q1(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||eM(this,e);this.isStopped=!0,bg(this),this.state!=="idle"&&(Sl(this),$d(this,"onStop")),Tg(this)}};function $3(i,e){return i.holdTime??Math.round((e-i.startTime)*i.playbackSpeed*1e4)/1e4}function $d(i,e){for(let t of i.tracks)t.isStopped||t.options[e]?.()}var Rs,X1,J3=({name:i,plan:e,options:{delay:t,times:n,keyframes:s}},[r,o])=>i!=="transform"&&i!=="opacity"||r.pseudoElement||o||n?"":[r.duration,r.easing,r.iterations,r.direction,t,s.length,e.base.allowFlatten]+"",Zd=new WeakMap;function q1(i,e,[t,n]){let{name:s,keyframes:r,times:o,delay:a}=i.options,l=X1={[s]:r};o&&(l.offset=o),n&&(l.easing=n);let c=n1(e,l,{...t,delay:a});return Ks(i.native=c,i),c}function Cu(i,e){if(i.isCancelled)return e.cancel();i.startTime!==null&&(i.state==="paused"?(e.pause(),e.currentTime=i.holdTime??0):(e.startTime=vg(i,un.now()),i.holdTime===null||(e.currentTime=i.holdTime)))}function vg(i,e){return i.startTime===i.pendingStartTime&&(i.startTime=D1(i.startTime,e)),i.pendingStartTime=void 0,i.startTime}function jr(i,e,t){for(let n of i.tracks){let{native:s}=n;s&&!n.isStopped&&(t||!n.isScrolling)&&e(s,n)}}function Y1(i,e){let t=un.now(),{state:n,playbackSpeed:s}=i.parent,r=e(t);return i.value.setWithVelocity(n==="running"&&s?e(t-10):r,r,10),r}var Z1=(i,e)=>i.sampleTime(i.at(e),!1,!0);function K1(i,{calculatedDuration:e,options:t},n,s=$1(i)){return s?n*(e+(t.delay||0))/s:n}function $1(i){return i.unfollow&&ei(i.iterationDuration)}function J1(i,e){let t=e.native,n=e.options.pseudoElement;e.native=void 0,Ks(t,e,!1),Rs?.[3]===t&&(Rs=void 0);let s=(Zd.get(t)||1)-1,r=s>0;if(r&&Zd.set(t,s),r&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&i.startTime!==null){let o=Y1(e,a=>Z1(e,a));n||tM(e,o)}n||r||t.cancel()}function Q1(i){i.numDone<i.tracks.length-i.numOut||(i.startTime!==null&&(i.currentTime=i.playbackSpeed<0?0:i.totalDuration,Sl(i,"finished")),i.isInterrupted||i.notifyFinished())}function Mg(i){let{driver:e=_1,startTime:t}=i.options;i.driver||(i.driver=e(s=>{i.tick(s),i.isOffloaded&&i.driver?.stop()})),$d(i,"onPlay");let n=i.driver.now();i.state==="finished"?(i.updateFinished(),i.startTime=n+(i.playbackSpeed<0?i.calculatedDuration:0)):i.holdTime!==null?i.startTime=n-i.holdTime/(i.playbackSpeed||1):i.startTime||(i.startTime=t??(i.pendingStartTime=n)),i.holdTime=null,i.state="running",i.driver.start()}function Sg(i){i.state="paused",i.updateTime(un.now()),i.holdTime=i.currentTime}function bl(i,e,t){for(let n of i.tracks){let{group:s}=n;!n.composition||!n.isReady||n.isStopped||n.isDone||n.scrollTimeline||(t?W1(n):s&&!s.isJS&&s.schedule(!1,e))}}function j1(i){let{value:e}=i;e.animation===i&&(e.animation=void 0)}function bg(i){i.tracks.forEach(j1)}function Tg(i){for(let e of i.tracks)e.group?.release(e)}function Sl(i,e="idle"){i.state=e,i.driver?.stop(),i.driver=void 0,i.startTime=i.holdTime=null}function eM(i,e){if(e.pooled&&vl(e),e.native)J1(i,e);else if(e.isAccelerated())e.sync();else{let t=un.now();e.isReady&&!e.isDone&&i.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(Z1(e,t)))}}function Q3(i,e){eM(i,e),e.group?.release(e),e.isReady||i.numPending--,e.isDone&&(e.isDone=!1,i.numDone--),i.isInterrupted=!0,i.numOut++,i.numOut===i.tracks.length&&Sl(i)}function j3(){let i=this.tracks;if(Ks(this),!i[0].options.pseudoElement){for(let e of i){let t=yg(e);e.update(t),tM(e,t)}this.cancel()}i.forEach(e=>e.isStopped||xg(e))}var tM=(i,e)=>{let t=i.value.owner.current;t&&zo(t,i.name,e)};function Ks(i,e,t=!0){let n=i.tracks||[];for(let s of e?[e]:n)s.pooled&&wu(s,!!e&&t);n=e?n.filter(s=>s!==e).concat(t?e:[]):[],i.tracks=n.length?n:void 0,i.onfinish=n.length?j3:null}var nM={};function Jd(i,e){let t=Gm(i);return()=>nM[e]??t()}var iM=Jd(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var $o=i=>i*180/Math.PI,Eg=i=>{let e=$o(Math.atan2(i[1],i[0]));return wg(e)},eP={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:i=>(Math.abs(i[0])+Math.abs(i[3]))/2,rotate:Eg,rotateZ:Eg,skewX:i=>$o(Math.atan(i[1])),skewY:i=>$o(Math.atan(i[2])),skew:i=>(Math.abs(i[1])+Math.abs(i[2]))/2},wg=i=>(i=i%360,i<0&&(i+=360),i),sM=Eg,rM=i=>Math.hypot(i[0],i[1]),oM=i=>Math.hypot(i[4],i[5]),tP={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:rM,scaleY:oM,scaleZ:i=>Math.hypot(i[8],i[9],i[10]),scale:i=>(rM(i)+oM(i))/2,rotateX:i=>wg($o(Math.atan2(i[6],i[5]))),rotateY:i=>wg($o(Math.atan2(-i[2],i[0]))),rotateZ:sM,rotate:sM,skewX:i=>$o(Math.atan(i[4])),skewY:i=>$o(Math.atan(i[1])),skew:i=>(Math.abs(i[1])+Math.abs(i[4]))/2};function Qd(i){return i.includes("scale")?1:0}function jd(i,e){if(!i||i==="none")return Qd(e);let t=i.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return Qd(e);let n=(t[1]?tP:eP)[e],s=t[2].split(",").map(r=>parseFloat(r));return typeof n=="function"?n(s):s[n]}var Ag=!1,Rg,Cg;function aM(i){Ag=!0;try{i()}finally{Ag=!1,Rg=Cg=void 0}}var lM=(i,e)=>((!Ag||i!==Rg)&&(Rg=i,Cg=getComputedStyle(i).transform||"none"),jd(Cg,e));var nP=new Set(["brightness","contrast","saturate","opacity"]);function iP(i){let[e,t]=i.slice(0,-1).split("(");if(e==="drop-shadow")return i;let[n]=t.match(Ld)||[];if(!n)return i;let s=t.replace(n,""),r=nP.has(e)?1:0;return n!==t&&(r*=100),e+"("+r+s+")"}var sP=/\b([a-z-]*)\(.*?\)/gu,cM=Object.assign({},Ji,{getAnimatableNone:i=>{let e=i.match(sP);return e?e.map(iP).join(" "):i}});var uM=Object.assign({},Ji,{getAnimatableNone:i=>{let e=Ji.parse(i);return Ji.createTransformer(i)(e.map(n=>typeof n=="number"?0:typeof n=="object"?{...n,alpha:1}:n))}});var hM,fM,Pg;function ep(i,e){return i===hM&&e===fM||(Pg=(i==="filter"||i==="WebkitFilter"?cM:i==="mask"||i==="WebkitMask"?uM:Ji).getAnimatableNone(e),hM=i,fM=e),Pg}function tp(i){for(let e=1;e<i.length;e++)i[e]??(i[e]=i[e-1])}var Qi=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ei=new Set([...Qi,"pathRotation"]);var Ig=i=>i===Dd||i===rt,rP=new Set(["x","y","z"]),oP=Qi.filter(i=>!rP.has(i));function gM(i){let e=[];return oP.forEach(t=>{let n=i.getValue(t);if(n!==void 0){let s=n.get(),r=Qd(t);if(s===r)return;e.push([t,s]),n.set(r)}}),e}var _M=new Set(["bottom","right"]);function dM(i,e,t,n,s,r){let o=parseFloat(i);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],c=l-a;return r==="border-box"?c:c-parseFloat(n)-parseFloat(s)}var pM=({transform:i})=>jd(i,"x"),mM=({transform:i})=>jd(i,"y"),np={width:({width:i,paddingLeft:e="0",paddingRight:t="0",boxSizing:n},s)=>dM(i,s,"x",e,t,n),height:({height:i,paddingTop:e="0",paddingBottom:t="0",boxSizing:n},s)=>dM(i,s,"y",e,t,n),top:({top:i})=>parseFloat(i),left:({left:i})=>parseFloat(i),bottom:({top:i},e)=>{let{y:t}=e();return parseFloat(i)+(t.max-t.min)},right:({left:i},e)=>{let{x:t}=e();return parseFloat(i)+(t.max-t.min)},x:pM,y:mM,translateX:pM,translateY:mM};var Jo=new Set,Dg=!1,Lg=!1,Ng=!1;function xM(){if(Lg){let i=[],e=new Set,t=new Set;Jo.forEach(s=>{s.needsMeasurement&&(i.push(s),e.add(s.element),_M.has(s.name)&&t.add(s.element))});let n=new Map;t.forEach(s=>{let r=gM(s);r.length&&(n.set(s,r),s.render())}),i.forEach(s=>s.measureInitialState()),e.forEach(s=>{s.render();let r=n.get(s);r&&r.forEach(([o,a])=>{s.getValue(o)?.set(a)})}),i.forEach(s=>s.measureEndState()),i.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}Lg=!1,Dg=!1,Jo.forEach(i=>i.complete(Ng)),Jo.clear()}function yM(){aM(()=>Jo.forEach(i=>{i.readKeyframes(),i.needsMeasurement&&(Lg=!0)}))}function El(){Ng=!0,yM(),xM(),Ng=!1}function aP(i,e,t){if(typeof i=="string"){if(fu(i)||du(i))return parseFloat(i);if(!Ji.test(i)&&Ji.test(t))return ep(e,t)}return i??void 0}function lP(i,e,t,n){i.setCurrent(e),n&&t?.latestValues&&(t.latestValues[n]=e)}var Tl=class{constructor(e,t,n,s,r,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=s,this.element=r,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(Jo.add(this),Dg||(Dg=!0,kn.read(yM),kn.resolveKeyframes(xM))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:s}=this;if(e[0]===null){let r=s?.get(),o=e[e.length-1];if(r!==void 0)e[0]=r;else if(n&&t){let a=aP(n.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),s&&r===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?lP(s,a,n,t):s.set(a)}}tp(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Jo.delete(this)}cancel(){this.state==="scheduled"&&(Jo.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function cP(i,e){i.numPending&&El();let t=e.timeline&&iM(),n=!1;for(let s of i.tracks){let{options:r}=s;if(s.isStopped)continue;t&&s.schedule();let{native:o}=s;s.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(r.type="keyframes",r.ease="linear",r.duration=s.plan.base.duration,s.isReady&&Yo(s))),o&&t&&(Ks(o),s.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),s.composition&&(t&&s.canAccelerate?s.scrollTimeline=e:s.observe(),s.group?.schedule(!0)),!s.isScrolling&&!s.scrollTimeline&&(n=!0)}return n&&i.follow(e),()=>i.unfollow?.()}var Fg=()=>{Kd.attach=cP};var eo=(i,e)=>e&&typeof i=="number"?e.transform(i):i;var Og={test:i=>typeof i=="number",parse:parseFloat,transform:Math.round};var ip={rotate:Es,pathRotation:Es,rotateX:Es,rotateY:Es,rotateZ:Es,scale:_u,scaleX:_u,scaleY:_u,scaleZ:_u,skew:Es,skewX:Es,skewY:Es,distance:rt,translateX:rt,translateY:rt,translateZ:rt,x:rt,y:rt,z:rt,perspective:rt,transformPerspective:rt,opacity:Mr,originX:ig,originY:ig,originZ:rt};var $s=Object.assign({borderWidth:rt,borderTopWidth:rt,borderRightWidth:rt,borderBottomWidth:rt,borderLeftWidth:rt,borderRadius:rt,borderTopLeftRadius:rt,borderTopRightRadius:rt,borderBottomRightRadius:rt,borderBottomLeftRadius:rt,width:rt,maxWidth:rt,height:rt,maxHeight:rt,top:rt,right:rt,bottom:rt,left:rt,inset:rt,insetBlock:rt,insetBlockStart:rt,insetBlockEnd:rt,insetInline:rt,insetInlineStart:rt,insetInlineEnd:rt,padding:rt,paddingTop:rt,paddingRight:rt,paddingBottom:rt,paddingLeft:rt,paddingBlock:rt,paddingBlockStart:rt,paddingBlockEnd:rt,paddingInline:rt,paddingInlineStart:rt,paddingInlineEnd:rt,margin:rt,marginTop:rt,marginRight:rt,marginBottom:rt,marginLeft:rt,marginBlock:rt,marginBlockStart:rt,marginBlockEnd:rt,marginInline:rt,marginInlineStart:rt,marginInlineEnd:rt,fontSize:rt,backgroundPositionX:rt,backgroundPositionY:rt},ip,{zIndex:Og,fillOpacity:Mr,strokeOpacity:Mr,numOctaves:Og});var uP={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},vM={},sp=(i,e,t=eo(e,ip[i]))=>(vM[i]||(vM[i]=(uP[i]||i)+"("))+t+")",Ug=(i,e)=>(typeof e=="number"?e:parseFloat(e))===(i.startsWith("scale")?1:0);function rp(i,e,t,n=Qi){let s="";for(let o=0;o<n.length;o++){let a=n[o],l=i[a];if(l===void 0)continue;let c=t&&(e[a]=eo(l,$s[a]));Ug(a,l)||(s+=(s&&" ")+sp(a,l,c||void 0))}let r=i.pathRotation;return r&&(s+=(s&&" ")+sp("rotate",r)),t?t(e,s):s||"none"}var br=([i,e,t,n])=>`cubic-bezier(${i}, ${e}, ${t}, ${n})`;var Pu={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:br([0,.65,.55,1]),circOut:br([.55,0,1,.45]),backIn:br([.31,.01,.66,-.59]),backOut:br([.33,1.53,.69,.99])};var to=new Set(["opacity","clipPath","filter","transform"]);var hP=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,MM=i=>i.some(e=>typeof e=="string"&&hP.test(e));var SM=({mixer:i,keyframes:e})=>i&&typeof e[0]!="number"&&e.some((t,n)=>n&&i(e[n-1],t));var fP=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Bg=()=>!jn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function Hg(i,e){let{onUpdate:t,transformTemplate:n}=i.motionValue.owner.getProps();return!t&&!i.hasOnUpdate&&(!e||!n)&&i.type!=="inertia"&&!SM(i)}function bM(i){let{motionValue:e,name:t,repeatDelay:n,repeatType:s,damping:r,keyframes:o}=i,a=!!(t&&to.has(t));if(!a&&!(t&&fP.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:Bg()&&(a||MM(o))&&!n&&s!=="mirror"&&r!==0&&Hg(i,t==="transform")}var wl=Jd(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var qg={},Xg=50,kg=new Map,dP=(i,e,t)=>{i=Math.ceil(i);let n=kg.get(i);if(!n){let s=n=new Set;kg.set(i,n),setTimeout(()=>{kg.delete(i),s.forEach(r=>r())},i-e)}return n.add(t),()=>n.delete(t)},TM=16,pP=100,EM=new WeakMap,mP=(i,e)=>{let t=EM.get(i);return t?.[0]!==e&&EM.set(i,t=[e,Go(i,e+1,1)]),t[1]},gP=(i,e)=>{if(ko(i))return br(i);let t=typeof i=="string"&&Pu[i];return t&&t[0]!=="c"?t:mP(vr(i),e)},wM=(i,e)=>i-e,AM=i=>i.motionValue.owner,RM=i=>yl.get(i),Vg=({state:i})=>i==="idle"||i==="finished",Cs=i=>!i.scrollTimeline&&(i.parent.holdTime!==null||!i.speed),zg=i=>i.startTime+((i.options.delay||0)+i.totalDuration)/i.speed,Qo=(i,e)=>{let t=i.getValue(e);return t?t.get():i.latestValues?.[e]},Gg=i=>{let e="";for(let t in i)e+=sp(t,i[t])+" ";return e||"none"},_P={canAccelerate:xP,join:SP},CM=(i,e,t)=>(i!=="pathRotation"&&Ei.has(i)||t&&i!=="transform"&&to.has(i))&&e.owner?.current instanceof HTMLElement&&Bg()&&wl()?_P:void 0;function xP(i){let e=AM(i);return(Qo(e,"transform")||"none")==="none"&&!Qo(e,"pathRotation")&&!e.projection?.isProjecting()&&Hg(i,!0)}function yP(i,e){let{startTime:t,calculatedDuration:n,resolvedDuration:s,totalDuration:r,options:o}=i,{speed:a}=i,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f,type:h,delay:d}=o,m=Ki(2,Xg,Math.ceil(n/10)),{ease:x,times:p}=o,g=p||qo(l),v;if(!(s<1/0)||!a||u==="mirror"||e&&c||g.length!==l.length||g[0]||g[g.length-1]!==1||g.some((R,A)=>A&&R<=g[A-1]))return;if(h===us)x??(x="easeInOut"),v=g.slice(1).map((R,A)=>gP(yr(x)?x[A]||"linear":x,m));else{let R=parseFloat(l[0]),A=parseFloat(l[1])-R;if(!(Math.abs(A)>0))return;g=[0,1],v=[Go(P=>(parseFloat(i.sampleTime(d+P*n,!0))-R)/A,m+1,1)]}let b=l,S=t+d/a,w=c?s:r,E=c+1,_=u==="reverse",M=()=>{g.unshift(0),b=[b[0],...b],v.unshift("linear")};if(e){if(d){let R=r/(d+r);g=g.map(A=>1-R+A*R),M()}S=w=0,E=a=1}else if(c&&f){let R=n/s,A=_?(1-R)/2:0;g=[...g.map(P=>A+P*R),1],b=[...b,b[b.length-1]],v.push("linear"),_&&(M(),S-=A*s/a),E-=1-R-A}return[S,w,E,c&&_?"alternate":"normal",a,g,b,v]}var Al,vP=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),Iu,Wg=100,MP=i=>{Iu||queueMicrotask(()=>{let e=Iu;Iu=void 0,e.forEach(t=>t())}),(Iu||(Iu=[])).push(i)};function SP(i){let e=AM(i.options),t=RM(e.current)||bP(e);return t.tracks.add(i),t}function bP(i){let e=i.current,t=new Set,n={},s=[],r=[],o=new Set,a=new Map,l,c=()=>Ke(!0),u=re=>{clearTimeout(l),re===void 0||(l=setTimeout(c,re))},f,h,d,m=0,x=0,p=!1,g=!1,v,b=!1,S=!1,w=!1,E=!1,_=!1,M=-1/0,R=re=>{for(let fe of t)if(fe.name===re)return!0},A=()=>{let re={},fe;for(let se of Qi){let ce=Qo(i,se);ce!==void 0&&(fe=re[se]=ce)}o.forEach(se=>{let ce=Qo(i,se);ce!==void 0&&zo(e,se,ce)}),fe!==void 0&&zo(e,"transform",rp(re,{}))},P=(re=!0)=>{re&&A(),clearTimeout(l),v?.(),f=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=d=void 0,de.isScrolling=!1,wu(de,!1))},D=re=>{let fe={};n={},r=[];for(let se of t){let{name:ce}=se;fe[ce]=se,Ei.has(ce)||(r.push(ce),o.add(ce),Cs(se)&&(n[ce]=se.sampleAt(re)))}return s=Qi.filter(se=>{let ce=fe[se];if(ce&&!Cs(ce))return!0;let ze=n[se]=ce?ce.sampleAt(re):Qo(i,se);return ze!==void 0&&!Ug(se,ze)}),fe},I=()=>{let re=s.length?{transform:[]}:{};for(let fe of r)re[fe]=[];return re},F=(re,fe)=>{let se=i1(e,re,fe);return se.oncancel=()=>h===se&&j(),h||wu(de,!0),h=se},H=(re,fe)=>{let se={},ce,ze=!1,_e=[],He=s.concat(r),Ze={};for(let ge of He){let y=re[ge];if(!y||Cs(y))continue;let T=yP(y,fe);if(!T)return;se[ge]=T;let{curve:N}=y.options;N&&!(Ze[N]?.[1]>=T[1])&&(Ze[N]=T)}for(let ge in se){let y=se[ge],T=Ze[re[ge].options.curve];if(T&&(y[1]=T[1],y[7]=T[7]),ce){if(y[2]!==ce[2]||y[3]!==ce[3]||y[4]!==ce[4])return;ze||(ze=Math.abs(y[0]-ce[0])>1||Math.abs(y[1]-ce[1])>1)}ce||(ce=y)}if(!ce)return null;let{0:Q,1:ue,2:he,3:we,4:xe}=ce,te=Object.values(se);if(ze){if(he!==1||!(xe>0))return;Q=Math.min(...te.map(y=>y[0])),ue=Math.max(...te.map(([y,T])=>(y-Q)*xe+T));let ge=Q;for(let[y,T]of[...te].sort((N,W)=>N[0]-W[0])){if(y>ge+1)return;ge=Math.max(ge,y+T/xe)}for(let y of te){let T=(y[0]-Q)*xe;y[5]=y[5].map(N=>(T+N*y[1])/ue)}}for(let ge of te)for(let y of ge[5])_e.includes(y)||_e.push(y);if(_e.sort(wM),te.every(ge=>ge[5].length===_e.length)){let ge=[],y=I(),T=!0;for(let N=0;N<_e.length;N++){let W={},z;for(let ae of He){let oe=se[ae],q=oe?oe[6][N]:n[ae];oe&&q!==oe[6][N+1]&&(z&&z!==oe[7][N]&&(T=!1),z=oe[7][N]),y[ae]?y[ae].push(q):W[ae]=q}y.transform?.push(Gg(W)),N<_e.length-1&&ge.push(z||"linear")}if(T)return[Q,ue,he,we,xe,_e,y,ge]}let Ce=he===1&&!fe,Pe=ge=>Q+ge*ue/xe,Ne=(ge,y)=>{let T=ge.length-1,N=ge.indexOf(y);return N>=0||y>ge[T]?N>=0?N:T:ge.findIndex(W=>W>y)-1},Xe=(ge,y)=>y>=0&&y<ge.length-1&&ge[y]!==ge[y+1],B=_e.slice(1).map((ge,y)=>{let T="linear",N,W=!0;for(let z in se){let{5:ae,6:oe,7:q}=se[z],Y=Ne(ae,_e[y]);if(!Xe(oe,Y))continue;let Se=q[Y];((ae[Y]!==_e[y]||ae[Y+1]!==ge)&&(fe||Se!=="linear")||N&&N!==Se)&&(W=!1),T=N=Se}if(W)return T}),it=0;if(B.forEach((ge,y)=>ge===void 0&&(it+=_e[y+1]-_e[y])),it&&!Ce)return;let lt=Math.max(2*TM*xe/ue,2*it/Xg),Ae=[],ne=[],st=I(),Ge=(ge,y,T)=>{let N={};for(let W of He){let z=n[W];if(se[W]){let{5:ae,6:oe}=se[W],q=Ne(ae,_e[y]);if(z=oe[Math.max(q,0)],Xe(oe,q)&&(T||ae[q]!==ge)){let Y=z;if(z=re[W].sampleAt(Pe(ge)),typeof z!=typeof Y)return!0}}st[W]?st[W].push(z):N[W]=z}st.transform?.push(Gg(N)),Ae.push(ge)};for(let ge=0;ge<_e.length;ge++){if(Ge(_e[ge],ge))return;if(ge<B.length){let y=B[ge];if(y===void 0){for(let T=_e[ge]+lt;T<_e[ge+1]-lt/2;T+=lt)if(ne.push("linear"),Ge(T,ge,!0))return}ne.push(y||"linear")}}return b=ze,[Q,ue,he,we,xe,Ae,st,ne]},G=(re,fe)=>{let se=[fe,s+"",r+""];for(let _e of s.concat(r)){let He=re[_e];if(He&&!Cs(He)){let{delay:Ze,velocity:Q,times:ue,keyframes:he}=He.options;se.push(He.plan,He.startTime,He.speed,Ze,Q,ue+"",he.length,...he)}else se.push(n[_e])}let ce;if(Al&&vP(Al[0],se))[,ce,b]=Al;else{if(ce=H(re),!ce)return ce;Al||kn.postRender(()=>Al=void 0),Al=[se,ce,b]}let ze=[...ce];return ze[6]={...ce[6]},ze},U=(re,fe)=>{let se=1/0,ce=[],ze=[];for(let ue of t){if(ue.speed<0)return;Cs(ue)||(ze.push(ue),se=Math.min(se,zg(ue)))}if(!(se<1/0))return;let _e=se-fe,He=Math.max(TM,_e/Xg);for(let ue=fe;ue<se;ue+=He)ce.push(ue);ce.push(se);for(let ue of ze){let{startTime:he,speed:we,resolvedDuration:xe,options:te}=ue,{delay:Ce,repeat:Pe,repeatType:Ne}=te;if(!Pe||Ne!=="loop")continue;let Xe=he+Ce/we,B=xe/we;for(let it=Xe+B*Math.ceil((fe-Xe)/B);it<se;it+=B)it>fe&&ce.push(it,it+.01)}ce.sort(wM);let Ze=(ue,he)=>{let we=re[ue];return we&&!Cs(we)?we.sampleAt(he):n[ue]},Q=I();for(let ue of ce){let he={};for(let we of s)he[we]=Ze(we,ue);Q.transform?.push(Gg(he));for(let we of r)Q[we].push(Ze(we,ue))}return[fe,_e,1,"normal",1,ce.map(ue=>(ue-fe)/_e),Q]},X=re=>{w=!1,a.clear();for(let Pe of t)a.set(Pe,[Pe.at(re),Pe.speed,Cs(Pe)]);let fe=D(re);b=!1;let se=G(fe,re);if(se===void 0&&(se=U(fe,re)),P(!1),se===null)return A(),!0;if(!se)return;let[ce,ze,_e,He,Ze,Q,ue,he]=se,we=0;if(_e===1&&Ze>0){let Pe=Object.values(ue),Ne=it=>Pe.map(lt=>lt[it])+"",Xe=0,B=Q.length-1;for(;Xe<B&&Ne(Xe+1)===Ne(Xe);)Xe++;for(;B>Xe&&Ne(B-1)===Ne(B);)B--;if(Xe<B){let it=Q[Xe],lt=Q[B]-it;ce+=it*ze/Ze,we=(1-Q[B])*ze,ze*=lt,Q=Q.slice(Xe,B+1).map(ne=>(ne-it)/lt);for(let ne in ue)ue[ne]=ue[ne].slice(Xe,B+1);he&&(he=he.slice(Xe,B));let Ae=Math.floor((ce-Wg)/Wg)*Wg-re;if(Ae>0)return t.forEach(ne=>ne.sync()),u(f=Ae),!0}}let xe=null,te=!1;for(let Pe in ue){let Ne=ue[Pe];Ne.some(Xe=>Xe!==Ne[0])?(xe||(xe={}))[Pe]=Ne:te=!0}te&&A(),xe&&Q.length>2&&(xe.offset=Q,he?.some(Pe=>Pe!=="linear")&&(xe.easing=he)),m=ce-re,x=ze*_e+we;let Ce=F(xe,{duration:ze,iterations:_e,direction:He,endDelay:we,easing:Q.length>2?"linear":he?.[0]||"linear",fill:"both"});return Ze!==1&&(Ce.playbackRate=Ze),Ce.startTime=un.now()+m,_e<1/0&&(Ce.onfinish=c),!0},V=re=>{a.clear();let fe=H(D(un.now()),!0);if(P(!1),!fe)return fe===null?A():j(!0);let se=fe[6];se.offset=fe[5],se.easing=fe[7];let ce=F(se,{duration:1e3,fill:"both"});ce.timeline=re.timeline,re.onAttach?re.onAttach(ce):ce.play(),d=ce,de.isScrolling=!0,vl(de)},ie=()=>t.size?!1:(E=!0,vl(de),RM(e)===de&&yl.delete(e),de.isJS||P(),!0),ve=()=>{let re=un.now();if(de.isJS||(de.isFinishing=!0,t.forEach(_e=>{if(_e.state!=="running"||_e.scrollTimeline)return;let{speed:He}=_e;(He>0?zg(_e)<=re+1:He<0&&_e.at(re)<=1)&&(_e.complete(),n[_e.name]=Qo(i,_e.name),a.has(_e)||(p=!0))}),de.isFinishing=!1),g=!1,E||(t.forEach(_e=>Vg(_e)&&t.delete(_e)),ie()))return;let fe=!1;for(let _e of t){let{scrollTimeline:He}=_e;if(!_e.canAccelerate||fe!==!1&&He!==fe)return j(!0);fe=He}if(!fe&&Au(de))return j(!0);de.isJS&&(de.isJS=!1,p=!0);let se=p,ce=_,ze=S&&h;if(p=_=S=!1,fe)return V(fe);if(w||(w=!!ze),!ze&&(se||w||!qg.retime?.(t,a,h,f,m,x,u,re,ce))){if(ce){if(re-M<pP)return j();M=re}if(!X(re))return j(!0)}else if(f!==void 0&&!ce)return;Ie(re),t.forEach(_e=>Cs(_e)&&_e.sync())},Ie=re=>{if(v?.(),!h||!b)return;let fe=1/0,se=0;for(let ce of t){if(Cs(ce)||ce.speed<=0)continue;let ze=zg(ce);ze>re+1&&(fe=Math.min(fe,ze)),se=Math.max(se,ze)}fe<se-1&&(v=dP(fe,re,()=>{let ce=g;Ke(!1),S=!ce}))},Ke=(re,fe)=>{E||(S=!1,p||(p=re),_||(_=!!fe),g||(g=!0,ti.isProcessing?kn.render(ve,!1,!0):MP(ve)))},j=re=>{if(!(de.isJS||E))return t.forEach(fe=>{fe.isAccelerated()&&fe.sync(),re||(fe.canAccelerate=!1)}),de.isJS=!0,a.clear(),P(),t.forEach(fe=>Vg(fe)||fe.parent.js?.start()),t.forEach(fe=>fe.scrollTimeline&&fe.observe()),!0},de={tracks:t,isJS:!1,isFinishing:!1,schedule:Ke,demote:j,scrollTime(re){let fe=!de.isJS&&d?.effect?.getComputedTiming().progress;return typeof fe=="number"?fe*re.iterationDuration*1e3:void 0},release(re){Vg(re)&&t.delete(re),ie()||Ke(!0)},check(){if(!de.isJS){for(let re in n)if(Qo(i,re)!==n[re]&&!R(re))return Ke(!0,!0)}}};return yl.set(e,de),de}var PM=(i,e,t,n,s,r,o,a,l)=>{let c,u=0,f;for(let d of i){f=d;let m=e.get(d);if(!m)return!1;let[x,p,g]=m,v=d.at(a),b=Cs(d);if(g){if(b&&(v===x||!t))continue;return!1}let S=(v-x)/p,w=b?0:d.speed/p;if(c===void 0)c=S,u=w;else if(Math.abs(S-c)>1||w!==u)return!1}if(n!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(f.at(a)/-f.speed+16);else if(u){let d=(n-c)/u;if(d<1)return!1;o(d)}return!0}if(c===void 0||!t)return!0;let h=c-s;return h<0&&(l||s<=0)||h>=r?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-h)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-h/u):(t.startTime=null,t.currentTime=h),!0)};function NM(i){for(let e of i.tracks)e.isDone&&(e.isDone=!1,i.numDone--,e.updateFinished())}function IM(i,e,t){NM(i),i.state==="finished"&&i.updateFinished(),i.currentTime=e;let{driver:n,playbackSpeed:s}=i;n?(i.startTime===null||i.holdTime!==null||!s?i.holdTime=e:i.startTime=n.now()-e/s,n.start(!1)):(i.startTime=0,i.state="paused",i.holdTime=e,i.tick(e)),jr(i,(r,o)=>{Ks(r,o),r.currentTime=e,i.holdTime===null&&r.play()}),t&&bl(i,!0)}var TP={get duration(){return this.numPending&&El(),$i(this.calculatedDuration)},get iterationDuration(){this.numPending&&El();let i=0;for(let{calculatedDuration:e,options:t}of this.tracks)i=Math.max(i,e+(t.delay||0));return $i(i)},play(){this.isStopped||(this.state==="finished"&&NM(this),this.isCancelled=!1,Mg(this),jr(this,(i,e)=>{Ks(i,e),i.play()}),bl(this,!1,!0))},pause(){Sg(this),jr(this,i=>Cu(this,i)),bl(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),jr(this,i=>i.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),Sl(this),$d(this,"onCancel"),bg(this),this.isCancelling=!1,jr(this,i=>{Ks(i),i.cancel()},!0),Tg(this)},get time(){return this.isOffloaded&&this.tick(un.now()),$i(this.currentTime)},set time(i){IM(this,ei(i),!0)},get speed(){return this.playbackSpeed},set speed(i){let e=this.playbackSpeed!==i&&this.driver;e&&this.updateTime(un.now()),this.playbackSpeed=i,e&&IM(this,this.currentTime),jr(this,t=>t.playbackRate=i),bl(this)},attachTimeline(i){return Kd.attach(this,i)},follow(i){this.unfollow||(this.unfollow=(this.driver?.stop(),i.observe(this)))}},EP={observe(){let i=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,i&&this.parent.follow(i)},get duration(){return this.isReady||El(),$i(this.calculatedDuration)},get iterationDuration(){return this.duration+$i(this.options.delay||0)},get time(){return this.parent.time},set time(i){this.parent.time=i},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(i){return this.parent.attachTimeline(i)}},DM=(i,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let n in t)t[n].enumerable=!1;Object.defineProperties(i,t)},LM,jo=()=>{LM||(LM=!0,DM(Ml.prototype,TP),DM(Ru.prototype,EP),qg.retime=PM)};function Yg(i,e){if(i)return typeof i=="function"?wl()?Go(i,e):"ease-out":ko(i)?br(i):Array.isArray(i)?i.map(t=>Yg(t,e)||Pu.easeOut):Pu[i]}function ea(i){return typeof i=="function"&&"applyToOptions"in i}var FM=30,OM=i=>!isNaN(parseFloat(i)),UM={current:void 0},op=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=un.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=OM(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var n;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((n=this.events||(this.events={}))[e]||(n[e]=new ul)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let s=(t=this.events||(this.events={})).change||(t.change=new ul);this.changeSubscriber&&(s.add(this.changeSubscriber),this.changeSubscriber=void 0),s.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){kn.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=un.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=un.now(),n=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=OM(e)),e!==n&&(this.dirty(),this.dependents))for(let s of this.dependents)s.dirty()}get(){UM.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=un.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>FM)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,FM),{current:n,prevFrameValue:s}=this;return Wm(typeof n=="number"&&typeof s=="number"?n-s:parseFloat(n)-parseFloat(s),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,s;s=e(()=>{n=!0,this.events?.animationComplete?.notify(),this.animation===s&&(this.animation=void 0),t?.()}),n||(this.animation=s),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Tr(i,e){return new op(i,e)}var Zg=(i,e)=>e==="zIndex"?!1:!!(typeof i=="number"||Array.isArray(i)||typeof i=="string"&&(Ji.test(i)||i==="0")&&!i.startsWith("url("));function wP(i){let e=i[0];if(i.length===1)return!0;for(let t=0;t<i.length;t++)if(i[t]!==e)return!0}function BM(i,e,t,n){let s=i[0];if(s===null)return!1;if(e==="display"||e==="visibility")return!0;let r=i[i.length-1],o=Zg(s,e),a=Zg(r,e);return!o||!a?!1:wP(i)||(t==="spring"||ea(t))&&n}var AP={type:"spring",stiffness:500,damping:25,restSpeed:10},RP=i=>({type:"spring",stiffness:550,damping:i===0?2*Math.sqrt(550):30,restSpeed:10}),CP={type:"keyframes",duration:.8},PP={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},HM=(i,{keyframes:e})=>e.length>2?CP:Ei.has(i)?i.startsWith("scale")?RP(e[1]):AP:PP;function kM(i,e){if(i?.inherit&&e){let{inherit:t,...n}=i;return{...e,...n}}return i}function VM(i,e){let t=i?.[e]??i?.default??i;return t!==i?kM(t,i):t}var IP=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function zM(i){for(let e in i)if(!IP.has(e))return!0;return!1}function Kg(i){i.duration=0,i.type="keyframes"}function GM(i){i.autoplay??(i.autoplay=!0),i.delay??(i.delay=0),i.type??(i.type="keyframes"),i.repeat??(i.repeat=0),i.repeatDelay??(i.repeatDelay=0),i.repeatType??(i.repeatType="loop")}function DP(i,e){if(i===e)return!0;let t=0;for(let n in i){if(n!=="delay"&&n!=="times"&&!LP(i[n],e[n]))return!1;t++}for(let n in e)t--;return t===0}var LP=(i,e)=>i===e||Array.isArray(i)&&Array.isArray(e)&&i.length===e.length&&i.every((t,n)=>t===e[n]);function NP(i,e,t,n){let s={ease:"easeOut",...e,name:i,element:n,hasOnUpdate:!!e.onUpdate};s.onUpdate=s.onComplete=s.velocity=void 0,zM(e)||Object.assign(s,HM(i,{keyframes:t})),s.duration&&(s.duration=ei(s.duration)),s.repeatDelay&&(s.repeatDelay=ei(s.repeatDelay));let r=s.type===!1||s.duration===0&&!s.repeatDelay,o=!!(jn.instantAnimations||jn.skipAnimations||n?.shouldSkipAnimations||e.skipAnimations);return(r||o)&&Kg(s),s.allowFlatten=!e.type&&!e.ease,GM(s),{transition:e,base:s,isInstant:r,isSkipped:o,isLong:t.length>2,target:t[1]}}function FP(i){if(!("ease"in i)){let{ease:e}=i.base;i.ease=yr(e)?e:vr(e)}return i.ease}function OP(i,e,t,n,s){let r=i.plans||(i.plans={}),o=r[e];return(!o||!DP(o.transition,t)||o.isLong!==n.length>2||o.target!==n[1]&&(o.target===0||n[1]===0)||o.base.element?.shouldSkipAnimations!==s?.shouldSkipAnimations)&&(o=r[e]=NP(e,t,n,s)),o}function WM(i,e){let{type:t,repeat:n=0,repeatType:s,pseudoElement:r}=i,{duration:o=300}=i;if(ea(t))wl()&&({duration:o,ease:e}=t.applyToOptions({...i}));else if(t!==us)return!1;let a=Yg(e==="anticipate"||e==="backInOut"||e==="circInOut"?vr(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:n+1,direction:s==="reverse"?"alternate":"normal",pseudoElement:r},l?a:void 0]}function UP(i,e){let t=[...i];if(t[0]===null){let n=e.get();t[0]=n??t[t.length-1],n===void 0&&e.set(t[0])}return tp(t),t}function BP(i,e){let{keyframes:t}=i,n=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,s=[i.stiffness,i.damping,i.mass,i.duration,i.bounce,i.visualDuration,i.restDelta,i.restSpeed]+"",r=s+n;if(!e[r]){let o=Wo(i,n,Ys);e[r]={ease:o.ease,duration:ei(o.duration),type:us,curve:s}}Object.assign(i,e[r])}function HP(i,e,t,n,s){let{options:r}=i,o=(l,c)=>{let{name:u,type:f,velocity:h,delay:d}=r,m=BM(l,u,f,h);if(m||((jn.instantAnimations||!d)&&i.update(fl(l,r,c)),l[0]=l[l.length-1],Kg(r),r.repeat=0),r.finalKeyframe=c,r.keyframes=l,s&&m&&BP(r,s),m&&!i.composition&&bM(r)){Hd(r,us);let{plan:x}=i,p=r.type===us?x.waapi??(x.waapi=WM(r,x.base.ease)):WM(r,x.base.ease);if(i.isStopped||e.isStopped)return;if(p)try{return e.pool(i,t.owner.current,p)}catch{}}i.init()},a=n&&(n.KeyframeResolver||Tl);if(a){let l=new a(r.keyframes,o,r.name,t,n);i.resolver=l,l.scheduleResolve()}else o(UP(r.keyframes,t))}var ap=(i,e,t,n,s={},r,o,a,l)=>c=>{let u=i||{},f=VM(s,e)||{},h=Array.isArray(n)?n:[null,n],d=OP(u,e,f,h,o),{base:m}=d,x=d.isSkipped?0:-((s.elapsed||0)-ei(f.delay||s.delay||0));if(m.from!==void 0&&(h[0]=m.from),(d.isSkipped||d.isInstant&&!x)&&!l&&t.get()!==void 0){let R=fl(h,f);if(R!==void 0){kn.update(()=>{t.set(R),f.onUpdate?.(R),c(),f.onComplete?.()});return}}let p="velocity"in f?f.velocity:t.getVelocity(),g=r?.(e,t,a),v=u.animation||(u.animation=new Ml(m.driver)),b=v.options;m.autoplay===!1&&(b.autoplay=!1),b.startTime??(b.startTime=m.startTime);let S=l||m.isSync?void 0:o,w={...m,element:S,ease:g?m.ease:FP(d),keyframes:h,times:f.times,delay:x,velocity:p,motionValue:t},{type:E}=w,_=g&&(E==="spring"||E===Ys)&&!p&&(u.springs||(u.springs={})),M=v.add(w,t,d,c);return M.composition=g,HP(M,v,t,S,_),i||v.start(),M};var kP=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function VP(i){let e=kP.exec(i);if(!e)return[,];let[,t,n,s]=e;return[`--${t??n}`,s]}function $g(i,e,t=1){let[n,s]=VP(i);if(!n)return;let r=window.getComputedStyle(e).getPropertyValue(n);if(r){let o=r.trim();return fu(o)?parseFloat(o):o}return pl(s)?$g(s,e,t+1):s}var lp=new Set(["width","height","top","left","right","bottom",...Qi]);var ta=i=>!!(i&&i.getVelocity);var XM={test:i=>i==="auto",parse:i=>i};var qM=i=>e=>e.test(i);var zP=[Dd,rt,Jr,Es,v1,y1,XM],Jg=i=>zP.find(qM(i));function YM(i){return typeof i=="number"?i===0:i!==null?i==="none"||i==="0"||du(i):!0}var GP=new Set(["auto","none","0"]);function ZM(i,e,t){let n=0,s;for(;n<i.length&&!s;){let r=i[n];typeof r=="string"&&!GP.has(r)&&sg(r)&&(s=i[n]),n++}if(s&&t)for(let r of e)i[r]!==s&&(i[r]=ep(t,s))}var cp=class extends Tl{constructor(e,t,n,s,r){super(e,t,n,s,r,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,s=e[0]??n?.get();if(!t?.current||s===void 0)return!1;for(let r=0;r<e.length;r++)if(Id(r?e[r]:s))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let f=e[u];if(typeof f=="string"&&(f=f.trim(),pl(f))){let h=$g(f,t.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!lp.has(n)||e.length!==2)return;let[s,r]=e;if(typeof s=="number"&&typeof r=="number")return;let o=Jg(s),a=Jg(r),l=Id(s),c=Id(r);if(l!==c&&np[n]){this.needsMeasurement=!0;return}if(o!==a)if(Ig(o)&&Ig(a))for(let u=0;u<e.length;u++){let f=e[u];typeof f=="string"&&(e[u]=parseFloat(f))}else np[n]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let s=0;s<e.length;s++)(e[s]===null||YM(e[s]))&&n.push(s);n.length&&ZM(e,n,t)}measure(){let{element:e,name:t}=this;return np[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let s=t[t.length-1];s!==void 0&&this.motionValue?.jump(s,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,s=t[n];t[n]=this.measure(),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.resolveNoneKeyframes()}};function Qg(i,e){let t=i[i.length-1];for(let n=1;n<=e;n++){let s=Bo(0,e,n);i.push(As(t,1,s))}}var jg=[];function e_(i){up(i),jg.unshift(i)}function up(i){_r(jg,i)}function t_(i){return jg.find(e=>e.test(i))}function hp(i,e,t={},n,s){jo();let r=[],{velocity:o,path:a}=t,l=s||{},c=t.reduceMotion??n?.shouldReduceMotion;a?.animateValues&&n&&(e={...e},a.animateValues(i,e,t,0,r));let u=!1,f=n?.current instanceof HTMLElement;if(f)for(let d in e)u||(u=Ei.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let m=e[d];if(m===void 0)continue;let x=i(d),p=x.get();if(p!==void 0&&!x.isAnimating()&&!Array.isArray(m)&&m===p&&!o){kn.update(()=>x.set(m));continue}x.run(ap(l,d,x,m,c&&lp.has(d)?{type:!1}:t,CM,n,u)),x.animation&&r.push(x.animation),f&&!(Ei.has(d)||to.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&_g(n.current,x)}s||l.animation?.start();let{transitionEnd:h}=e;if(h){let d=()=>kn.update(()=>{for(let m in h)i(m).set(h[m])});r.length?Promise.all(r).then(d):d()}return r}function KM(i,e,t,n,s){return hp(r=>{let o=i.getValue(r);if(!o){let a=e[r],l=WP(a)??i.readValue(r,a);o=i.getValue(r,l)}return o},e,t,n,s)}var n_=(i,e,t,n,s,r)=>KM(i.node(e),t,n,s,r);function WP(i){let e=Array.isArray(i)?i[0]:void 0;return e===null?void 0:e}var Rl=new WeakMap;function $M(i){return Uo(i)&&"offsetHeight"in i&&!("ownerSVGElement"in i)}function Du(i){return Uo(i)&&"ownerSVGElement"in i}var hs={};function i_(i,e,t){if(i==null)return[];if(i instanceof EventTarget)return[i];if(typeof i=="string"){let n=e?e.current:hs.current?.root||document,s=t?.[i]??n.querySelectorAll(i);return s?Array.from(s):[]}return Array.from(i).filter(n=>n!=null)}var JM=()=>({min:0,max:0}),QM=()=>({x:JM(),y:JM()});var XP={},jM=new Map;function qP(i){let e=jM.get(i);if(!e){let t={nodes:[],flush:()=>{let{nodes:n}=t;t.nodes=[];for(let s=0;s<n.length;s++)n[s].flush();t.nodes.length&&i(t.flush)}};jM.set(i,e=t)}return e}var fp=class{constructor(e=kn.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=qP(e)}set(e,t,n){this.unbind(e);let{latestValues:s,isSync:r,onChange:o}=this,a={render:n,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(s[e]=l,n&&!this.isSilent&&this.schedule(n)),t.addChangeSubscriber(a.onChange=c=>{r&&ti.isProcessing?n?.(c):(s[e]=c,o?.call(this,e),n&&this.schedule(n))})}else n&&this.schedule(n);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:n}=t;if(this.stop(t),n)if(n.shared)this.schedule(n);else{let{pending:s}=this;for(let r=0;r<this.numPending;r++)s[r]===n&&(s[r]=s[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:n}){t&&e.removeChangeSubscriber(t),n?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let n=t.get();n!==void 0&&(this.latestValues[e]=n)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let n=this.values.get(e);return!n&&t!==void 0&&(n=Tr(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:n}=this;for(let s=0;s<n;s++)if(t[s]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}queueAll(e){let{bindings:t,latestValues:n}=this;for(let s in t){let r=t[s]?.render;r&&n[s]!==void 0&&(!e||e(s))&&this.queue(r)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return QM()}getProps(){return XP}};function Cl(i,{step:e,sync:t,nodes:n,...s}={}){let r=new WeakMap,o=c=>{let u=n?.get(c);return u?.bind===i?u:r.get(c)},a=c=>{let u=o(c);return u||(u=new fp(e,t),u.current=c,u.bind=i,u.read=s.read,(n&&!n.has(c)?n:r).set(c,u)),u};return Object.assign((c,u)=>{let f=a(c),h=[];for(let d in u)h.push(i(c,f,d,u[d]));return()=>{for(let d of h)d()}},s,{get:(c,u)=>o(c)?.getValue(u),flush:c=>o(c)?.flush(),state:o,node:a})}var pp=(i,e,t)=>{let n=i.shared||(i.shared={});return n[e]||(n[e]=Object.assign(t(),{shared:!0}))},YP=/^(c[xy]|r[xy]?)$/,dp=(i,e)=>eo(i.latestValues[e],$s[e]||(YP.test(e)?rt:void 0)),ZP={},KP=(i,e,t)=>{let n=pp(e,"transform",()=>{let o=[],a=h=>e.values?.get(h)?.isAnimating(),l=e.scheduleRender?void 0:o,{style:c}=i,u=i.ownerSVGElement!==void 0&&i.tagName!=="svg",f=()=>{yl.get(i)?.check();let{latestValues:h}=e;if(h.transform)return;let{transformTemplate:d}=e.getProps(),m=rp(h,d?{}:ZP,d,l),x=m==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=x?"translateX(0px)":m,x&&e.schedule?.(f),u&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=h.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(f,{keys:o})}),{keys:s}=n,r=t?Qi.indexOf(t):-1;if(r>=0&&!s.includes(t)){let o=s.length;for(;o&&Qi.indexOf(s[o-1])>r;)o--;s.splice(o,0,t)}return n},s_=(i,e,t)=>Ei.has(t)?KP(i,e,t):t.startsWith("origin")?pp(e,"origin",()=>()=>{i.style.transformOrigin=`${dp(e,"originX")??"50%"} ${dp(e,"originY")??"50%"} ${dp(e,"originZ")??0}`}):$P(i,e,t),$P=(i,e,t)=>{let n=to.has(t);return()=>{if(!n){let s=e.values?.get(t);s?.isAnimating()&&kd.mark?.(i,s)}zo(i,t,dp(e,t))}},JP=(i,e,t,n)=>e.set(t,n,s_(i,e,t)),eS=i=>$M(i)||Du(i),mp=(i,e)=>{if(Ei.has(e))return lM(i,e);let t=getComputedStyle(i),n=Vo(e)?t.getPropertyValue(e):t[e];return typeof n=="string"&&n.trim()||0},r_=Cl(JP,{nodes:Rl});function Lu(i){return i.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var tS=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function QP(i,e){if(!(e in i))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i),e)||Object.getOwnPropertyDescriptor(i,e);return t&&typeof t.set=="function"}var o_=(i,{latestValues:e},t,n=t)=>{let s=QP(i,n);!s&&(n.startsWith("data")||n.startsWith("aria"))&&(n=Lu(n));let r=$s[t]||$s[n];return s?()=>{i[n]=eo(e[t],$s[t])}:()=>{let o=eo(e[t],r);o==null?i.removeAttribute(n):i.setAttribute(n,String(o))}};var jP=i=>Ei.has(i)||i.startsWith("origin")||Vo(i),eI=(i,e,t)=>{let{latestValues:n}=e;return t.startsWith("path")&&!Ei.has(t)?t==="pathOffset"?()=>{i.setAttribute("pathLength","1"),i.setAttribute("stroke-dashoffset",`${-n.pathOffset}`)}:pp(e,"dash",()=>()=>{let{pathLength:s=1,pathSpacing:r}=n;i.setAttribute("pathLength","1"),i.setAttribute("stroke-dasharray",`${s} ${r??1-Number(s)}`)}):t.startsWith("attr")?o_(i,e,t,iS(t)):t==="d"?()=>{let s=n.d?.replace(/path\(|["')]/g,"");s===void 0?i.removeAttribute(t):i.setAttribute(t,s)}:(jP(t)||t in i.style&&!(t==="offset"&&i.tagName==="stop")?s_:o_)(i,e,t)},tI=(i,e,t,n)=>e.set(t,n,eI(i,e,t)),nS=(i,e)=>Ei.has(e)?$s[e]?.default||0:Vo(e)||tS.includes(e)?mp(i,e)||i.getAttribute(Lu(e))||0:(e=iS(e),i.getAttribute(Lu(e))??i.getAttribute(e)??void 0),a_=Cl(tI,{nodes:Rl});function iS(i){return i.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function sS({top:i,left:e,right:t,bottom:n}){return{x:{min:e,max:t},y:{min:i,max:n}}}function rS(i,e){if(!e)return i;let t=e({x:i.left,y:i.top}),n=e({x:i.right,y:i.bottom});return{top:t.y,left:t.x,bottom:n.y,right:n.x}}function oS(i,e){return sS(rS(i.getBoundingClientRect(),e))}var nI=()=>(Object.assign(r_,{test:eS,read:mp}),Object.assign(a_,{test:Du,read:nS}),[r_,a_]),iI=nI();function sI(){return oS(this.current)}function aS(i){let e=iI[Du(i)?1:0],t=Rl.get(i)||e.node(i);return t.KeyframeResolver||(t.KeyframeResolver=cp,t.measureViewportBox=sI,t.read||(t.read=e.read)),t}function l_(i,e,t,n=aS(i),s){return hs.current?.track(i),hp(r=>n.getValue(r,null),e,t,n,s)}var c_=Cl((i,e,t,n)=>e.set(t,n,(s=n.get())=>{i[t]=s}),{test:i=>Uo(i),read:(i,e)=>{let t=i[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});function Nu(i,e,t){jo();let n=ta(i)?i:Tr(i);return n.run(ap(void 0,"",n,e,t)),n.animation}function Fu(i){return typeof i=="object"&&!Array.isArray(i)}function gp(i,e,t,n){return i==null?[]:typeof i=="string"&&Fu(e)?i_(i,t,n):i instanceof NodeList?Array.from(i):Array.isArray(i)?i.filter(s=>s!=null):[i]}function lS(i,e,t){return i*(e+1)+t*e}function u_(i,e){if(e.has(i))return e.get(i);let[,t,n]=i.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(n)):void 0}function cS(i,e,t,n){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,i+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):u_(e,n)??i}function rI(i,e,t){for(let n=0;n<i.length;n++){let s=i[n];s.at>e&&s.at<t&&(_r(i,s),n--)}}function hS(i,e,t,n,s,r){let o=uS.get(i);if(o===void 0){o=-1/0;for(let{at:a}of i)a>o&&(o=a)}o>s&&rI(i,s,r);for(let a=0;a<e.length;a++){let l=As(s,r,n[a]);l>o&&(o=l),i.push({value:e[a],at:l,easing:gu(t,a)})}uS.set(i,o)}var uS=new WeakMap;function fS(i,e,t=0){let n=e+1+e*t;for(let s=0;s<i.length;s++)i[s]=i[s]/n}function dS(i,e){return i.at===e.at?i.value===null?1:e.value===null?-1:0:i.at-e.at}var oI="easeInOut",aI=20;function gS(i,{defaultTransition:e={},...t}={},n,s,r){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,f=0,h=0,d=0,m=(g,v)=>{let b=v,S=w=>typeof w=="number"?v+w:cS(h,w,f,u);for(let w=0;w<g.length;w++){let E=g[w];if(typeof E=="string"){u.set(E,h);continue}else if(!Array.isArray(E)){let D=E.at===void 0?h:S(E.at);"sequence"in E?(f=h=D,h=m(E.sequence,D),f=D,b=Math.max(b,h)):u.set(E.name,D);continue}let[_,M,R={}]=E;R.at!==void 0&&(h=S(R.at));let A=0,P=(D,I,F,H=0,G=0)=>{let U=lI(D),{delay:X=0,times:V=qo(U),type:ie=e.type||"keyframes",repeat:ve,repeatType:Ie,repeatDelay:Ke=0,...j}=I,{ease:de=e.ease||"easeOut",duration:re}=I;F.mixer||(F.mixer=I.mixer);let fe=typeof X=="function"?X(H,G):X,se=U.length,ce=ea(ie)?ie:s?.[ie||"keyframes"];if(se<=2&&ce){let Ze=100;if(se===2&&hI(U)){let he=U[1]-U[0];Ze=Math.abs(he)}let Q={...e,...j};re!==void 0&&(Q.duration=ei(re));let ue=Wo(Q,Ze,ce);de=ue.ease,re=ue.duration}re??(re=o);let ze=h+fe;V.length===1&&V[0]===0&&(V[1]=1);let _e=V.length-U.length;if(_e>0&&Qg(V,_e),U.length===1&&U.unshift(null),ve&&typeof process<"u",ve&&ve<aI){let Ze=re>0?Ke/re:0;re=lS(re,ve,Ke);let Q=[...U],ue=[...V];de=Array.isArray(de)?[...de]:[de];let he=[...de],we=Ie==="reverse"||Ie==="mirror",xe=Q,te=he;we&&(xe=[...Q].reverse(),Ie==="reverse"&&(te=[...he].reverse().map(Ce=>typeof Ce=="function"?Ho(Ce):Ce)));for(let Ce=0;Ce<ve;Ce++){let Pe=we&&Ce%2===0,Ne=Pe?xe:Q,Xe=Pe?te:he,B=(Ce+1)*(1+Ze);Ze>0&&(U.push(U[U.length-1]),V.push(B),de.push("linear")),U.push(...Ne);for(let it=0;it<Ne.length;it++)V.push(ue[it]+B),de.push(it===0?"linear":gu(Xe,it-1))}fS(V,ve,Ze)}let He=ze+re;hS(F,U,de,V,ze,He),A=Math.max(fe+re,A),d=Math.max(He,d)};if(ta(_)){let D=pS(_,l);P(M,R,mS("default",D))}else{let D=gp(_,M,n,c),I=D.length;for(let F=0;F<I;F++){M=M,R=R;let H=D[F],G=pS(H,l);for(let U in M)P(M[U],cI(R,U),mS(U,G),F,I)}}f=h,h+=A,b=Math.max(b,h)}return b};m(i,0),r&&(r.duration=d,r.labels=u);let{type:x,...p}=e;return l.forEach((g,v)=>{for(let b in g){let S=g[b];S.sort(dS);let w=[],E=[],_=[];for(let R=0;R<S.length;R++){let{at:A,value:P,easing:D}=S[R];w.push(P),E.push(Bo(0,d,A)),_.push(D||"easeOut")}E[0]!==0&&(E.unshift(0),w.unshift(w[0]),_.unshift(oI)),E[E.length-1]!==1&&(E.push(1),w.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let M=a.get(v);M.keyframes[b]=w,M.transition[b]={...p,duration:d,ease:_,times:E,mixer:S.mixer||e.mixer,...t}}}),a}function pS(i,e){return!e.has(i)&&e.set(i,{}),e.get(i)}function mS(i,e){return e[i]||(e[i]=[]),e[i]}function lI(i){return Array.isArray(i)?i:[i]}function cI(i,e){return i&&i[e]?{...i,...i[e]}:{...i}}var uI=i=>typeof i=="number",hI=i=>i.every(uI);function fI(i,e){return ta(i)||typeof i=="number"||typeof i=="string"&&!Fu(e)}function _p(i,e,t,n,s){let r=[];if(fI(i,e))r.push(Nu(i,Fu(e)&&e.default||e,t&&(t.default||t)));else{if(i==null)return r;let o=gp(i,e,n),a=o.length,l=s||{};for(let c=0;c<a;c++){let u=o[c],f=typeof t?.delay=="function"?{...t,delay:t.delay(c,a)}:t;u instanceof Element?r.push(...l_(u,e,f,void 0,l)):r.push(...n_(t_(u)??c_,u,e,f,void 0,l))}s||l.animation?.start()}return r}function _S(i,e,t,n){let s=[],r=i.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let u=c[0],f=Tr(0);return f.on("change",u),c.length===1?[f,[0,1]]:c.length===2?[f,[0,1],c[1]]:[f,c[1],c[2]]}return c}),o=gS(r,e,t,{spring:Ys},n),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:u},f)=>{s.push(..._p(f,c,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),s}var xS=0;function Pl({repeat:i=0,repeatDelay:e=0,repeatType:t="loop",delay:n=0},s,r,o){let a=s+e,l=o===void 0;if(l){let c=Math.max(0,r-n);o=a&&c>0?Math.min(i,Math.ceil(c/a-1e-9)-1):0,r=Math.min(c-o*a,s)}return t!=="loop"&&o%2&&(r=s-r),[o,l?r:n+o*a+r]}function dI(i,e){let t=[...i],n=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[n]={...t[n],at:e},t}var yS=(i,e)=>e===void 0?i:{name:i,at:e};function vS(i){i.pause(),i.time=0,i.stop()}var Ou=class i{constructor(e=[],t={},n){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=hs.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},jo(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(s=>this.add(s)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new cl(n),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof i&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+xS++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+xS++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(n=>{n.item===e&&(n.at=t)}),this.invalidate()}remove(e){return e instanceof i&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),n=this.iterationDuration,s=this.time,[r]=Pl(this.options,n,s),o=Pl(this.options,n,t,r)[1],a=Math.abs(this.speed);return this.speed=o<s?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return Fg(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(vS(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,n=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(n=t.animations.length?t.time:0,vS(t)),this.isRebuilding=!1);let{defaultTransition:s,onComplete:r,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...f}=this.options,h={};u?.reduceMotion!==void 0&&(h.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,f);let d=new Map,m={},x=hs.current;hs.current=this.motionScope;let p;try{p=_S(this.toSequence(d),{defaultTransition:s,...h},u,m)}finally{hs.current=x}let g=m.labels,v=h.duration??m.duration,b=m.duration?v/m.duration:1;if(g.forEach((A,P)=>g.set(P,A*b)),this.markers=[],d.forEach((A,P)=>{A.time=g.get(P),g.delete(P),v=Math.max(v,A.time),this.markers.push(A)}),this.markers.sort((A,P)=>A.time-P.time),this.labels=g,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let A=this.clock=Tr(0);A.on("change",P=>A===this.clock&&this.onClock(P)),p.unshift(this.clockAnimation=Nu(A,[0,v],{...h,duration:v,ease:"linear"}))}let S=this.group=new cl(p),{delay:w=0,repeat:E=0,repeatDelay:_=0}=this.options,[M,R]=Pl(this.options,e,n);n>w&&(n=Pl(this.options,v,Math.min(R,v),M)[1]),this.isDone&&n<w+(E+1)*(v+_)-_&&this.newFinished(),this.scrollTimeline?this.detachScroll=S.attachTimeline(this.scrollTimeline):(S.speed=this.playbackSpeed,this.isPaused&&S.pause(),n&&(S.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:n,marker:s})=>s?(e.set(s.name,s),yS(s.name,n)):t instanceof i?{sequence:t.toSequence(e),at:n}:typeof t=="string"?yS(t,n):n===void 0?t:Array.isArray(t)?dI(t,n):{...t,at:n})}resolve(e){return this.flush(),typeof e=="number"?e:u_(e,this.labels)??this.time}currentRepeat(){return Pl(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:n,onRepeat:s,repeatType:r="loop"}=this.options;n?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(r==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(t,c))return;this.repeatIndex+=a,s?.(),t=r==="loop"?l?-1:1/0:c}this.cross(t,e)}cross(e,t){if(e===t)return;let n=t>e,s=o=>n?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&s(this.stopAt)&&(t=this.stopAt);let r=n?this.markers:[...this.markers].reverse();for(let o of r)if(s(o.time)&&(o.callback?.(n?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&s(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=Pl(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:n}=this.options,s=this.speed<0&&n||t,r=this.resolveFinished;s?.(),r()})}newFinished(){this.isDone=!1,this.finished=new Promise(n=>{this.resolveFinished=n});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&_r(e.animations,this)})}};function pI(i){return Array.isArray(i)&&i.some(e=>Array.isArray(e)||e?.sequence)}function MS(i={}){let{scope:e,reduceMotion:t,skipAnimations:n}=i;function s(r,o,a){let l=hs.current?.transition,c={};t!==void 0&&(c.reduceMotion=t),n!==void 0&&(c.skipAnimations=n);let u;if(pI(r)){let f={...c,...o,scope:e};l&&(f.defaultTransition={...l,...f.defaultTransition}),f.reduceMotion=o?.reduceMotion??f.defaultTransition?.reduceMotion??t,u=new Ou(r,f)}else{let{onComplete:f,...h}=a||{},d={...c,...l,...h},{onUpdate:m}=h,x=typeof r=="number"||typeof r=="string"&&(typeof o=="string"||Array.isArray(o))?[m||(()=>{}),Array.isArray(o)?o:[r,o],{...d,onUpdate:void 0}]:[r,o,d];u=new Ou([x],{...c,onComplete:f,scope:e},_p(r,o,d,e))}return u}return s}var na=Object.assign(MS(),{addEffect:e_,removeEffect:up});var SS={width:522,height:695,aspect:.75108,scale:1.08594,points:{browL:[.3281,.44332],browR:[.68426,.40441],eyeL:[.30867,.52601],eyeR:[.6454,.4871],nose:[.50942,.61355],mouth:[.51589,.73515],cheekL:[.24392,.66705],cheekR:[.77492,.61842],crown:[.45114,.11259],centre:[.50294,.56005],chin:[.55475,.9832]},moodEyes:{main:{eyeL:[.30867,.52601],eyeR:[.6454,.4871]},asleep:{eyeL:[.311,.52992],eyeR:[.64644,.49238]},shocked:{eyeL:[.32121,.52435],eyeR:[.63656,.48881]},crying:{eyeL:[.31424,.53025],eyeR:[.65136,.48385]},confused:{eyeL:[.32105,.51597],eyeR:[.63093,.48385]},sad:{eyeL:[.31472,.52363],eyeR:[.64262,.48644]}},moods:["asleep","shocked","crying","confused","sad"]};var gt=-.027,Js=.55;function Xt(i,e,t){return i<e?e:i>t?t:i}function ct(i,e,t){return i+(e-i)*t}function mi(i,e,t,n){return ct(i,e,1-Math.exp(-t*n))}function gI(i){return i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)}async function bS(i="./models.bin"){let e=await fetch(i);if(!e.ok)throw new Error(`Failed to load models: ${e.status}`);let t=await e.arrayBuffer(),n=new DataView(t),s=n.getUint32(0,!0),r=new Uint8Array(t,4,s),o=JSON.parse(new TextDecoder().decode(r)),a=4+s,l={};for(let c of o.meshes){let u=c.vertices,f=c.indices,h=new Float32Array(u*3);for(let w=0;w<u*3;w++)h[w]=n.getInt16(a,!0)/2e4,a+=2;let d=new Float32Array(u*3);for(let w=0;w<u*3;w++)d[w]=n.getInt8(a)/127,a+=1;let m=new Float32Array(u*3);for(let w=0;w<u*3;w++)m[w]=gI(n.getUint8(a)/255),a+=1;let x=new Uint32Array(f),p=0,g=null;if(c.hasUV){let w=new Float32Array(u*2);for(let E=0;E<u*2;E++)w[E]=n.getInt16(a,!0)/4096,a+=2;g=new fn(w,2)}let v=null,b=null;if(c.hasSkin){let w=new Uint16Array(u*4);for(let _=0;_<u*4;_++)w[_]=n.getUint8(a),a+=1;let E=new Float32Array(u*4);for(let _=0;_<u*4;_++)E[_]=n.getUint8(a)/255,a+=1;for(let _=0;_<u;_++){let M=_*4,R=E[M]+E[M+1]+E[M+2]+E[M+3];R>1e-5?(E[M]/=R,E[M+1]/=R,E[M+2]/=R,E[M+3]/=R):E[M]=1}v=new po(w,4),b=new Tt(E,4)}for(let w=0;w<f;w++){let E=n.getInt32(a,!0);a+=4,p+=E,x[w]=p}let S=new Zt;S.setAttribute("position",new fn(h,3)),S.setAttribute("normal",new fn(d,3)),S.setAttribute("color",new fn(m,3)),g&&S.setAttribute("uv",g),v&&S.setAttribute("skinIndex",v),b&&S.setAttribute("skinWeight",b),S.setIndex(new fn(x,1)),S.userData.bones=c.bones||null,l[c.name]=S}return l}function Nn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Ps(i,e=1,t=1){let n=new Vi(i);return n.colorSpace=an,(e!==1||t!==1)&&(n.wrapS=xs,n.wrapT=xs,n.repeat.set(e,t)),n}function ni(i="rgba(255,235,190,1)",e="rgba(255,190,120,0)"){let t=Nn(128,128),n=t.getContext("2d"),s=n.createRadialGradient(64,64,2,64,64,64);s.addColorStop(0,i),s.addColorStop(.45,i.replace(/,\s*1\)$/,",0.45)")),s.addColorStop(1,e),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new Vi(t);return r.colorSpace=an,r}function ia(i="#fff4c8"){let e=Nn(128,128),t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,52);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,i),n.addColorStop(1,"rgba(255,240,180,0)"),t.fillStyle=n,t.beginPath();for(let r=0;r<8;r++){let o=r*Math.PI/4,a=r%2===0?58:11,l=64+Math.cos(o)*a,c=64+Math.sin(o)*a;r===0?t.moveTo(l,c):t.lineTo(l,c)}t.closePath(),t.fill();let s=new Vi(e);return s.colorSpace=an,s}function TS(){let i=Nn(512,512),e=i.getContext("2d");e.fillStyle="#442819",e.fillRect(0,0,512,512);let t=8,n=512/t;for(let s=0;s<t;s++){let r=(s%2===0?1:-1)*5+Math.sin(s*2.1)*6,o=Xt(72+r,54,92),a=Xt(44+r*.7,30,60),l=Xt(28+r*.5,18,40);e.fillStyle=`rgb(${o|0},${a|0},${l|0})`,e.fillRect(0,s*n,512,n-2),e.strokeStyle="rgba(20,10,4,0.24)",e.lineWidth=1.5;for(let u=0;u<14;u++){let f=s*n+4+u/14*(n-8);e.beginPath(),e.moveTo(0,f);for(let h=0;h<=512;h+=64)e.lineTo(h,f+Math.sin(h*.02+s+u)*2.5);e.stroke()}e.fillStyle="#221109",e.fillRect(0,(s+1)*n-2,512,2);let c=(s*173+90)%440+36;e.fillRect(c,s*n,2,n)}return Ps(i,2,2)}function ES(){let i=Nn(256,256),e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,174);t.addColorStop(0,"#12102c"),t.addColorStop(1,"#1c1842"),e.fillStyle=t,e.fillRect(0,0,256,174);for(let n=0;n<256;n+=32)e.fillStyle="rgba(72, 66, 138, 0.16)",e.fillRect(n,0,14,174);e.fillStyle="rgba(255, 224, 165, 0.18)";for(let n=20;n<164;n+=34)for(let s=23;s<256;s+=32)e.beginPath(),e.arc(s,n,1.8,0,Math.PI*2),e.fill();e.fillStyle="#361d17",e.fillRect(0,174,256,82),e.fillStyle="#9c866c",e.fillRect(0,170,256,5),e.fillStyle="rgba(18, 8, 6, 0.42)";for(let n=14;n<256;n+=28)e.fillRect(n,175,3,81);return Ps(i,3,1)}function wS(){let i=Nn(512,512),e=i.getContext("2d"),t=64,n=["#5d1725","#1b2852","#174231","#855d28","#4c1320","#233466"];for(let s=0;s<8;s++)for(let r=0;r<8;r++)e.fillStyle=n[(s*3+r)%n.length],e.fillRect(r*t,s*t,t,t),e.fillStyle="rgba(255,244,225,0.06)",e.fillRect(r*t+8,s*t,10,t),e.fillRect(r*t,s*t+8,t,10),e.strokeStyle="rgba(232, 210, 175, 0.18)",e.lineWidth=1.8,e.setLineDash([5,5]),e.strokeRect(r*t+2,s*t+2,t-4,t-4);return e.setLineDash([]),Ps(i,1,1)}function AS(){let i=Nn(512,512),e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0a1230"),t.addColorStop(.55,"#1b2c5c"),t.addColorStop(1,"#314b80"),e.fillStyle=t,e.fillRect(0,0,512,512);for(let s=0;s<65;s++){let r=(s*197+43)%512,o=(s*131+29)%340,a=s%5===0?2.5:1.3;e.fillStyle=`rgba(255,248,225,${.55+s%4*.12})`,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()}let n=e.createRadialGradient(365,130,18,365,130,92);return n.addColorStop(0,"rgba(255,250,226,1)"),n.addColorStop(.42,"rgba(255,242,195,0.45)"),n.addColorStop(1,"rgba(255,242,195,0)"),e.fillStyle=n,e.beginPath(),e.arc(365,130,92,0,Math.PI*2),e.fill(),e.fillStyle="#fff9e6",e.beginPath(),e.arc(365,130,38,0,Math.PI*2),e.fill(),e.fillStyle="#58719c",e.beginPath(),e.moveTo(0,512),e.lineTo(0,415),e.quadraticCurveTo(140,345,290,415),e.quadraticCurveTo(420,360,512,410),e.lineTo(512,512),e.closePath(),e.fill(),e.fillStyle="#859dc4",e.beginPath(),e.moveTo(0,512),e.lineTo(0,445),e.quadraticCurveTo(160,390,315,448),e.quadraticCurveTo(435,412,512,445),e.lineTo(512,512),e.closePath(),e.fill(),Ps(i)}function RS(){let i=Nn(512,512),e=i.getContext("2d"),t=256,n=256,s=[[252,"#b9a58c"],[232,"#78202f"],[194,"#1e3159"],[156,"#966b2e"],[118,"#b9a58c"],[84,"#78202f"],[46,"#1e3159"]];for(let[r,o]of s)e.fillStyle=o,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();return Ps(i)}function CS(i){let e=Nn(256,256),t=e.getContext("2d");if(i==="heart"){let n=t.createLinearGradient(0,0,0,180);n.addColorStop(0,"#9bd0ed"),n.addColorStop(1,"#f4ebd4"),t.fillStyle=n,t.fillRect(0,0,256,256),t.fillStyle="#4c88b8",t.fillRect(0,178,256,78),t.fillStyle="#fbf8ef",t.beginPath(),t.moveTo(128,46),t.lineTo(186,165),t.lineTo(128,165),t.closePath(),t.fill(),t.beginPath(),t.moveTo(122,68),t.lineTo(82,165),t.lineTo(122,165),t.closePath(),t.fill(),t.fillStyle="#c83f4d",t.beginPath(),t.moveTo(74,172),t.lineTo(190,172),t.lineTo(170,198),t.lineTo(94,198),t.closePath(),t.fill()}else{let n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,"#182452"),n.addColorStop(1,"#3b4e86"),t.fillStyle=n,t.fillRect(0,0,256,256),t.fillStyle="#ffe9b2",t.beginPath(),t.arc(178,72,28,0,Math.PI*2),t.fill(),t.fillStyle="#242950",t.beginPath(),t.moveTo(0,256),t.lineTo(0,175),t.lineTo(80,108),t.lineTo(155,185),t.lineTo(205,132),t.lineTo(256,195),t.lineTo(256,256),t.closePath(),t.fill(),t.fillStyle="#f4f7fc",t.beginPath(),t.moveTo(80,108),t.lineTo(54,131),t.lineTo(80,126),t.lineTo(106,134),t.closePath(),t.fill()}return Ps(e)}function PS(i){let e=Nn(256,160),t=e.getContext("2d");t.fillStyle="#f6ecd7",t.fillRect(0,0,256,160),t.strokeStyle="#c59c54",t.lineWidth=5,t.strokeRect(8,8,240,144),t.fillStyle="#8b5e34",t.font="600 22px Manrope, sans-serif",t.textAlign="center",t.fillText("F  R  O  M",128,52);let n=String(i||"You").trim(),s=54;for(;s>22&&(t.font=`italic 600 ${s}px Fraunces, serif`,!(t.measureText(n).width<=212));)s-=3;return t.fillStyle="#3f221f",t.fillText(n,128,114),Ps(e)}function IS(i="",e=""){let t=Nn(320,560),n=t.getContext("2d"),s=n.createLinearGradient(0,0,320,0);if(s.addColorStop(0,"#c89e69"),s.addColorStop(.11,"#f3dfb6"),s.addColorStop(.89,"#f3dfb6"),s.addColorStop(1,"#c89e69"),n.fillStyle=s,n.fillRect(0,0,320,560),e){n.fillStyle="#6b4528",n.font="italic 600 20px Fraunces, Georgia, serif",n.textAlign="center",n.fillText(`From ${i}`,160,56),n.strokeStyle="rgba(130,86,40,0.45)",n.lineWidth=1.5,n.beginPath(),n.moveTo(58,72),n.lineTo(262,72),n.stroke(),n.fillStyle="#3a2415",n.font="19px Georgia, serif",n.textAlign="left";let r=String(e).trim().split(/\s+/),o="",a=110,l=240;for(let c of r){let u=o?`${o} ${c}`:c;if(n.measureText(u).width>l&&o){if(n.fillText(o,40,a),o=c,a+=30,a>430)break}else o=u}o&&a<=430&&n.fillText(o,40,a)}else{n.strokeStyle="rgba(92,56,28,0.45)",n.lineWidth=4,n.lineCap="round";for(let r=52;r<430;r+=30){n.beginPath();let o=180+Math.sin(r*.13)*35;n.moveTo(40,r);for(let a=55;a<=40+o;a+=18)n.lineTo(a,r+Math.sin(a*.2+r)*3.5);n.stroke()}}return n.fillStyle="#b42336",n.beginPath(),n.arc(245,492,26,0,Math.PI*2),n.fill(),n.fillStyle="#8b1626",n.beginPath(),n.arc(245,492,17,0,Math.PI*2),n.fill(),Ps(t)}function DS(){let i=Nn(256,160),e=i.getContext("2d");e.fillStyle="#8fd0d6",e.fillRect(0,0,256,160),e.fillStyle="rgba(255,255,255,0.4)",e.fillRect(0,0,256,18),e.fillRect(0,142,256,18),e.fillStyle="#e56f89";let t=[[48,56],[128,92],[206,58],[76,118],[182,116]];for(let[n,s]of t)e.beginPath(),e.moveTo(n,s+14),e.bezierCurveTo(n-18,s+2,n-16,s-14,n-5,s-12),e.bezierCurveTo(n-1,s-11,n,s-6,n,s-5),e.bezierCurveTo(n,s-6,n+1,s-11,n+5,s-12),e.bezierCurveTo(n+16,s-14,n+18,s+2,n,s+14),e.fill();return Ps(i)}function LS(){let i=Nn(64,256),e=i.getContext("2d");e.fillStyle="rgba(130,205,255,0.88)",e.fillRect(0,0,64,256);for(let n=0;n<256;n+=32)e.fillStyle="rgba(225,245,255,0.75)",e.fillRect(10,n,14,18),e.fillStyle="rgba(72,155,235,0.55)",e.fillRect(36,(n+12)%256,12,16);let t=Ps(i,1,2);return t.wrapT=xs,t}function NS(i="#324d73"){let e=Nn(256,256),t=e.getContext("2d");t.fillStyle=i,t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle="rgba(202, 214, 238, 0.56)",t.fillRect(n,0,8,256),t.fillStyle="rgba(176, 48, 66, 0.42)",t.fillRect(n+8,0,2.2,256);t.fillStyle="rgba(255,255,255,0.04)";for(let n=0;n<256;n+=5)t.fillRect(0,n,256,1.5);return Ps(e,1,1)}function Uu(i,{bg:e=null,fg:t="#fff",stroke:n="#1c1230",size:s=128,font:r="900 84px Manrope, sans-serif",burst:o=null}={}){let a=Nn(s,s),l=a.getContext("2d");if(o){l.fillStyle=o,l.strokeStyle=n,l.lineWidth=5,l.beginPath();let u=10;for(let f=0;f<u*2;f++){let h=f*Math.PI/u-Math.PI/2,d=f%2===0?s*.46:s*.3,m=s/2+Math.cos(h)*d,x=s/2+Math.sin(h)*d;f===0?l.moveTo(m,x):l.lineTo(m,x)}l.closePath(),l.fill(),l.stroke()}else e&&(l.fillStyle=e,l.beginPath(),l.arc(s/2,s/2,s*.42,0,Math.PI*2),l.fill());l.font=r,l.textAlign="center",l.textBaseline="middle",n&&!o&&(l.lineWidth=8,l.strokeStyle=n,l.strokeText(i,s/2,s/2+4)),l.fillStyle=t,l.fillText(i,s/2,s/2+4);let c=new Vi(a);return c.colorSpace=an,new dn({map:c,transparent:!0,depthTest:!1})}function FS(){let i=Nn(128,128),e=i.getContext("2d");e.fillStyle="#73c6ff",e.strokeStyle="#1b5f99",e.lineWidth=5,e.beginPath(),e.moveTo(64,14),e.bezierCurveTo(106,62,102,112,64,112),e.bezierCurveTo(26,112,22,62,64,14),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.85)",e.beginPath(),e.ellipse(48,72,7,16,.25,0,Math.PI*2),e.fill();let t=new Vi(i);return t.colorSpace=an,new dn({map:t,transparent:!0,depthTest:!1})}function OS(i="#ff4b72"){let e=Nn(128,128),t=e.getContext("2d");t.fillStyle=i,t.beginPath(),t.moveTo(64,106),t.bezierCurveTo(16,72,16,28,44,28),t.bezierCurveTo(56,28,64,38,64,46),t.bezierCurveTo(64,38,72,28,84,28),t.bezierCurveTo(112,28,112,72,64,106),t.fill(),t.fillStyle="rgba(255,220,230,0.65)",t.beginPath(),t.ellipse(44,46,8,5,-.5,0,Math.PI*2),t.fill();let n=new Vi(e);return n.colorSpace=an,new dn({map:n,transparent:!0,depthTest:!1})}function h_(i=.16){let e=new rs;e.moveTo(0,-.55),e.bezierCurveTo(-.72,-.05,-.76,.58,-.34,.62),e.bezierCurveTo(-.1,.64,0,.44,0,.34),e.bezierCurveTo(0,.44,.1,.64,.34,.62),e.bezierCurveTo(.76,.58,.72,-.05,0,-.55);let t=new bs(e,{depth:i,bevelEnabled:!0,bevelSegments:12,steps:4,bevelSize:.13,bevelThickness:.14,curveSegments:32});t.center();let n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=Math.hypot(r*1.05,(o-.08)*1.15),c=Math.max(0,1-Math.min(1,l/.68)),u=1+Math.pow(c,1.35)*.55;n.setZ(s,a*u)}return t.computeVertexNormals(),t}var xp={asleep:{photo:"asleep",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},rubbing:{photo:"asleep",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},grumpy:{photo:"asleep",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},shocked:{photo:"shocked",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:"!",hearts:!1,sparkles:!1,sweat:!1},nervous:{photo:"shocked",blink:!1,blush:0,wet:!1,well:0,shiver:.3,burst:null,hearts:!1,sparkles:!1,sweat:!0},amazed:{photo:"shocked",blink:!1,blush:.3,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!0,sweat:!1},hurt:{photo:"crying",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!0},honking:{photo:"crying",blink:!1,blush:.38,wet:!0,well:.35,shiver:.25,burst:null,hearts:!1,sparkles:!1,sweat:!1},bawling:{photo:"sad",blink:!0,blush:.42,wet:!0,well:.9,shiver:.32,burst:null,hearts:!1,sparkles:!1,sweat:!1},curious:{photo:"confused",blink:!0,blush:0,wet:!1,well:0,shiver:0,burst:"?",hearts:!1,sparkles:!1,sweat:!1},reading:{photo:"confused",blink:!0,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},touched:{photo:"sad",blink:!0,blush:.38,wet:!0,well:.5,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},wobbling:{photo:"sad",blink:!0,blush:.6,wet:!0,well:.8,shiver:1,burst:null,hearts:!1,sparkles:!1,sweat:!1},happy:{photo:"main",blink:!0,blush:.32,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},warm:{photo:"main",blink:!0,blush:.42,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!0,sweat:!1},joyful:{photo:"main",blink:!0,blush:.5,wet:!1,well:0,shiver:0,burst:null,hearts:!0,sparkles:!1,sweat:!1}};function US(i){return new Promise((e,t)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=t,n.src=i})}function BS(i,e,t,n=6){let s=Math.max(0,Math.round(e-n)),r=Math.max(0,Math.round(t-n)),o=n*2,a=i.getImageData(s,r,o,o).data,l=0,c=0,u=0,f=0;for(let h=0;h<a.length;h+=4)a[h+3]>200&&(l+=a[h],c+=a[h+1],u+=a[h+2],f++);return f?[Math.round(l/f),Math.round(c/f),Math.round(u/f)]:[196,148,131]}function _I(i){let e=i.width,t=i.height,n=i.getContext("2d",{willReadFrequently:!0}),s=n.getImageData(0,0,e,t),r=s.data,o=new Uint8Array(e*t);for(let a=0;a<e*t;a++)o[a]=r[a*4+3];for(let a=2;a<t-2;a++)for(let l=2;l<e-2;l++){let c=a*e+l,u=o[c];if(u===0||u===255)continue;Math.min(o[c-1],o[c+1],o[c-e],o[c+e])<40&&(r[c*4+3]=Math.round(u*.65))}n.putImageData(s,0,0)}function xI(i,e,t,n){let s=i.naturalWidth||t,r=i.naturalHeight||n,o=r/640,a=Nn(s,r),l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(i,0,0,s,r),_I(a);let c=[e.eyeL[0]*s,e.eyeL[1]*r],u=[e.eyeR[0]*s,e.eyeR[1]*r],f=Math.atan2(u[1]-c[1],u[0]-c[0]),h=Nn(s,r),d=h.getContext("2d");d.drawImage(a,0,0);let m=50*o,x=21*o;for(let[b,S]of[c,u]){let w=BS(l,b,S-28*o,6),E=BS(l,b,S+28*o,6),_=[Math.round((w[0]+E[0])*.5),Math.round((w[1]+E[1])*.5),Math.round((w[2]+E[2])*.5)];d.save(),d.translate(b,S),d.rotate(f);let M=d.createRadialGradient(0,0,x*.35,0,0,m);M.addColorStop(0,`rgba(${_[0]},${_[1]},${_[2]},1)`),M.addColorStop(.75,`rgba(${_[0]},${_[1]},${_[2]},0.96)`),M.addColorStop(1,`rgba(${_[0]},${_[1]},${_[2]},0)`),d.fillStyle=M,d.scale(1,x/m),d.beginPath(),d.arc(0,0,m,0,Math.PI*2),d.fill(),d.restore(),d.save(),d.translate(b,S+3*o),d.rotate(f),d.strokeStyle="rgba(28,18,16,0.92)",d.lineWidth=Math.max(4,10*o),d.lineCap="round",d.beginPath(),d.moveTo(-34*o,-2*o),d.quadraticCurveTo(0,12*o,34*o,-2*o),d.stroke(),d.restore()}let p=Nn(s,r),g=p.getContext("2d");g.drawImage(a,0,0);for(let[b,S]of[c,u])g.save(),g.translate(b,S),g.rotate(f),g.strokeStyle="rgba(165,220,255,0.72)",g.lineWidth=Math.max(3,5.5*o),g.lineCap="round",g.beginPath(),g.moveTo(-26*o,13*o),g.quadraticCurveTo(0,21*o,26*o,13*o),g.stroke(),g.fillStyle="rgba(255,255,255,0.92)",g.beginPath(),g.arc(-9*o,-5*o,4.6*o,0,Math.PI*2),g.arc(8*o,4*o,2.9*o,0,Math.PI*2),g.fill(),g.restore();let v=b=>{let S=new Vi(b);return S.colorSpace=an,S};return{open:v(a),blink:v(h),wet:v(p)}}function yI(i,e,t,n,s,r,o,a){let l=t*.45,c=n*.48,u=(i-o)/l,f=(e-a)/c,d=(1-Xt(u*u+f*f,0,1))*.044+.008,m=Math.hypot((i-s)/.052,(e-r)/.072),x=Math.exp(-m*m)*.026;return d+x}async function HS(i,e=null){let t=new mt,n=.72*i.scale,s=n*i.aspect,r=Ae=>[(Ae[0]-.5)*s,(.5-Ae[1])*n],[o,a]=r(i.points.centre),[l,c]=r(i.points.nose),u=(Ae,ne)=>yI(Ae,ne,s,n,l,c,o,a),f=["main",...i.moods],h={},d=null;try{d=await US("./face.webp")}catch(Ae){console.warn("Could not load face.webp",Ae)}for(let Ae of f){let ne=d;if(Ae!=="main")try{ne=await US(`./face-${Ae}.webp`)}catch{ne=d}if(ne){let st=i.moodEyes[Ae]||i.moodEyes.main;h[Ae]=xI(ne,st,i.width,i.height)}}if(!h.main){let Ae=Nn(512,640),ne=Ae.getContext("2d");ne.fillStyle="#c49483",ne.beginPath(),ne.ellipse(256,320,190,250,0,0,Math.PI*2),ne.fill();let st=new Vi(Ae);st.colorSpace=an,h.main={open:st,blink:st,wet:st}}function m(Ae){if(!Ae)return;let ne=new $e({vertexColors:!0,roughness:.85,metalness:.02}),st=new Z(Ae,ne);st.castShadow=!0,st.receiveShadow=!1,st.position.set(o,a,-.006),t.add(st)}m(e);let x=new En(s,n,24,28),p=x.attributes.position;for(let Ae=0;Ae<p.count;Ae++){let ne=p.getX(Ae),st=p.getY(Ae);p.setZ(Ae,u(ne,st))}x.computeVertexNormals();let g=new Ht({map:h.main.open,color:16051430,transparent:!0,alphaTest:.44,side:Us}),v=new Z(x,g);v.castShadow=!1,v.receiveShadow=!1,t.add(v);let b=ni("rgba(255,105,130,1)","rgba(255,105,130,0)"),S=new Ht({map:b,transparent:!0,opacity:0,depthWrite:!1}),w=new En(.15,.1),[E,_]=r(i.points.cheekL),[M,R]=r(i.points.cheekR),A=new Z(w,S);A.position.set(E*.92,_,u(E*.92,_)+.012),A.rotation.y=-.25;let P=new Z(w,S);P.position.set(M*.92,R,u(M*.92,R)+.012),P.rotation.y=.25,t.add(A,P);let[D,I]=r(i.points.eyeL),[F,H]=r(i.points.eyeR),[,G]=r(i.points.chin),U=ni("rgba(160,222,255,1)","rgba(110,195,255,0)"),X=new dn({map:U,transparent:!0,opacity:0,depthTest:!1}),V=u(D-.032,I-.028)+.02,ie=u(F+.032,H-.028)+.02,ve=new cn(X);ve.position.set(D-.032,I-.028,V);let Ie=new cn(X);Ie.position.set(F+.032,H-.028,ie),t.add(ve,Ie);let Ke=LS(),j=new Ht({map:Ke,transparent:!0,opacity:0,side:vn,depthWrite:!1}),de=(Ae,ne,st)=>{let Ge=ct(ne,G,.72),ge=u(Ae,ne)+.02,y=new Na([new L(Ae,ne-.01,ge),new L(Ae+st*.045,ct(ne,Ge,.35),ge+.01),new L(Ae+st*.07,ct(ne,Ge,.7),ge+.005),new L(Ae+st*.06,Ge,ge-.01)]);return new Z(new Sc(y,16,.015,6,!1),j)},re=de(D,I,-1),fe=de(F,H,1);t.add(re,fe);let se=new cn(Uu("!",{burst:"#ffe36e",fg:"#c81d38",stroke:"#3a101e"}));se.position.set(.34,.4,.08),se.scale.set(.2,.2,1),se.visible=!1;let ce=new cn(Uu("?",{burst:"#c8ecff",fg:"#1e3570",stroke:"#152042"}));ce.position.set(.35,.37,.08),ce.scale.set(.19,.19,1),ce.visible=!1;let ze=new cn(FS());ze.position.set(.31,.16,.08),ze.scale.set(.09,.09,1),ze.visible=!1;let _e=[],He=[[-.36,.24,.13],[.36,.3,.16],[.08,.47,.11]];for(let[Ae,ne,st]of He){let Ge=new cn(OS(Ae<0?"#ff6a8d":"#ff3f6b"));Ge.position.set(Ae,ne,.08),Ge.scale.set(st,st,1),Ge.visible=!1,_e.push({sprite:Ge,base:[Ae,ne,st]}),t.add(Ge)}let Ze=ia("#fff2ba"),Q=[],ue=[[-.34,.26,.12],[.36,.22,.14],[.2,.44,.09]];for(let[Ae,ne,st]of ue){let Ge=new cn(new dn({map:Ze,transparent:!0,depthTest:!1}));Ge.position.set(Ae,ne,.08),Ge.scale.set(st,st,1),Ge.visible=!1,Q.push({sprite:Ge,base:[Ae,ne,st]}),t.add(Ge)}t.add(se,ce,ze);let he="asleep",we=0,xe=0,te=!1,Ce=2.6,Pe=0,Ne=0;function Xe(Ae){xp[Ae]||(Ae="happy"),Ae!==he&&(he=Ae,we=0,xe=1,Ce=Ae==="wobbling"?1.3:2+Math.random()*2,Pe=0)}function B(Ae){te=!!Ae}function it(Ae){let ne=xp[he];return!ne||!ne.shiver?0:Math.sin(Ae*48)*.045*ne.shiver}function lt(Ae){Ne+=Ae,we+=Ae;let ne=xp[he]||xp.happy;xe=Math.max(0,xe-Ae*5.2),t.scale.setScalar(1);let st=!1;ne.blink&&(Ce-=Ae,Ce<=0&&(Pe=.125,Ce=he==="wobbling"?1.3:2+Math.random()*2),Pe>0&&(Pe-=Ae,st=!0));let Ge=h[ne.photo]||h.main,ge=st?Ge.blink:ne.wet?Ge.wet:Ge.open;g.map!==ge&&(g.map=ge,g.needsUpdate=!0),S.opacity=ct(S.opacity,ne.blush*.55,Math.min(1,Ae*7));let y=ne.well;X.opacity=ct(X.opacity,y,Math.min(1,Ae*6));let T=1+Math.sin(Ne*5.2)*.18;if(ve.scale.set(.036*T,.042*T,1),Ie.scale.set(.036*T,.042*T,1),j.opacity=0,te){let W=Ne*.48%1;X.opacity=Math.max(X.opacity,.92);let z=ct(I-.024,G*.65,W);ve.position.set(D-.022,z,u(D-.022,z)+.025),ve.scale.set(.032,.044,1),Ie.position.set(F+.022,H-.026,ie),Ie.scale.set(.03*T,.038*T,1)}else ve.position.set(D-.032,I-.028,V),Ie.position.set(F+.032,H-.028,ie);let N=(W=0)=>{let z=Math.max(0,Math.min(1,(we-W)/.22));return z<1?z*(1.2-.2*z):1};if(se.visible=ne.burst==="!",se.visible){let W=N(0);se.scale.setScalar(.2*W),se.position.y=.4+Math.sin(Ne*6)*.02}if(ce.visible=ne.burst==="?",ce.visible){let W=N(0);ce.scale.setScalar(.19*W),ce.position.y=.37+Math.sin(Ne*4.5)*.02}if(ze.visible=ne.sweat,ze.visible){let W=we*.75%1;ze.position.y=.2-W*.14,ze.material.opacity=1-Math.max(0,W-.75)*4}_e.forEach(({sprite:W,base:z},ae)=>{if(W.visible=ne.hearts,W.visible){let oe=N(ae*.12),q=Math.sin(Ne*3.8+ae*1.7)*.03;W.position.set(z[0],z[1]+q,.08),W.scale.setScalar(z[2]*oe*(.95+Math.sin(Ne*5+ae)*.1))}}),Q.forEach(({sprite:W,base:z},ae)=>{if(W.visible=ne.sparkles,W.visible){let oe=N(ae*.1),q=.7+Math.abs(Math.sin(Ne*4.5+ae*2.1))*.5;W.position.set(z[0],z[1]+Math.sin(Ne*2.6+ae)*.02,.08),W.scale.setScalar(z[2]*oe*q)}})}return{group:t,cardW:s,cardH:n,reliefZ:u,eyeCenterUV:[(i.points.eyeL[0]+i.points.eyeR[0])*.5,(i.points.eyeL[1]+i.points.eyeR[1])*.5],eyeLUV:i.points.eyeL,eyeRUV:i.points.eyeR,noseUV:i.points.nose,mouthUV:i.points.mouth,uvToLocal:r,addHeadShell:m,setMood:Xe,setWaterfalls:B,getShiver:it,update:lt,getMood:()=>he,getShiverTime:()=>Ne}}var OV=[216/255,170/255,151/255];var kS=[{name:"Hips",parent:-1,pos:[0,0,0]},{name:"Spine",parent:0,pos:[0,.14,0]},{name:"Chest",parent:1,pos:[0,.18,0]},{name:"Neck",parent:2,pos:[0,.18,0]},{name:"ShoulderL",parent:2,pos:[.1,.1,0]},{name:"UpperArmL",parent:4,pos:[.1,-.01,0]},{name:"ForeArmL",parent:5,pos:[.21,-.14,.015]},{name:"HandL",parent:6,pos:[.18,-.13,.015]},{name:"ShoulderR",parent:2,pos:[-.1,.1,0]},{name:"UpperArmR",parent:8,pos:[-.1,-.01,0]},{name:"ForeArmR",parent:9,pos:[-.21,-.14,.015]},{name:"HandR",parent:10,pos:[-.18,-.13,.015]},{name:"ThighL",parent:0,pos:[.112,-.02,0]},{name:"ShinL",parent:12,pos:[0,-.25,.006]},{name:"FootL",parent:13,pos:[0,-.24,0]},{name:"ThighR",parent:0,pos:[-.112,-.02,0]},{name:"ShinR",parent:15,pos:[0,-.25,.006]},{name:"FootR",parent:16,pos:[0,-.24,0]}];var VS=[{name:"CapBase",parent:-1,pos:[0,.08,-.01]},{name:"CapMid",parent:0,pos:[-.14,.28,-.05]},{name:"CapTip",parent:1,pos:[-.23,-.1,-.08]}];var zS={sleep:{r:[-.24,.05,.14],l:[.24,.05,.14],rate:9},rest:{r:[-.22,.1,.3],l:[.22,.1,.3],rate:9},stand:{r:[-.36,-.04,.06],l:[.36,-.04,.06],rate:9},startle:{r:[-.48,.66,.22],l:[.48,.66,.22],rate:20},sore:{r:[-.19,1.02,.24],l:[.28,.12,.26],rate:10},eyes:{r:[-.105,.88,.24],l:[.105,.88,.24],rate:13},chin:{r:[-.07,.58,.3],l:[.35,-.02,.08],rate:9},reach:{r:[-.22,.06,.44],l:[.22,.06,.44],rate:10},hold:{r:[-.21,.2,.42],l:[.21,.2,.42],rate:10},listen:{r:[-.15,.34,.39],l:[.42,.42,.32],rate:10},scroll:{r:[-.215,.44,.36],l:[.215,.44,.36],rate:10},offer:{r:[-.14,.28,.44],l:[.14,.28,.44],rate:10},cry:{r:[-.15,.78,.28],l:[.15,.78,.28],rate:12},nose:{r:[-.08,.82,.3],l:[.08,.82,.3],rate:14},chest:{r:[-.08,.3,.28],l:[.35,-.03,.08],rate:9},dig:{r:[-.05,.3,.27],l:[.33,.01,.1],rate:9},present:{r:[-.14,.27,.44],l:[.14,.27,.44],rate:4.5},open:{r:[-.46,.5,.25],l:[.46,.5,.25],rate:7},chaseUp:{r:[-.3,1,.24],l:[.3,1,.24],rate:15},pullBox:{r:[-.46,-.04,.36],l:[.33,.08,.12],rate:11}},GS={zero:[0,0,0],asleep:[.64,-.1,.24],curious:[.24,0,-.18],listen:[.02,.16,-.2],pick:[.1,0,.12],cry:[-.14,0,0],warm:[.06,0,-.12],grumpy:[.12,0,.14]};function WS(i){let e=i.map(n=>{let s=new Ia;return s.name=n.name,s.position.set(n.pos[0],n.pos[1],n.pos[2]),s});i.forEach((n,s)=>{n.parent>=0&&e[n.parent].add(e[s])});let t=Object.fromEntries(e.map(n=>[n.name,n]));return{bones:e,root:e[0],byName:t,skeleton:new ic(e)}}function at(i,e,t){let n=[],s=new ln,r=new wi,o=Math.PI/180;for(let[a,l,c]of t)r.set(a*o,l*o,c*o,"XYZ"),s.setFromEuler(r),n.push(s.x,s.y,s.z,s.w);return new Fr(`${i}.quaternion`,e,n)}function vI(){let i=new ui("sleep",3.8,[at("Spine",[0,1.9,3.8],[[2,0,0],[-4,0,0],[2,0,0]]),at("Chest",[0,1.9,3.8],[[3,0,0],[-6,0,0],[3,0,0]]),at("ShoulderL",[0,1.9,3.8],[[0,0,-4],[0,0,4],[0,0,-4]]),at("ShoulderR",[0,1.9,3.8],[[0,0,4],[0,0,-4],[0,0,4]])]),e=new ui("idle",3.2,[new Gi("Hips.position",[0,.8,1.6,2.4,3.2],[0,0,0,.01,-.006,0,0,0,0,-.01,-.006,0,0,0,0]),at("Spine",[0,.8,1.6,2.4,3.2],[[0,0,0],[1.2,2,-1.4],[0,0,0],[1.2,-2,1.4],[0,0,0]]),at("Chest",[0,1.6,3.2],[[1,0,0],[-2.5,0,0],[1,0,0]]),at("ThighL",[0,.8,1.6,2.4,3.2],[[-2,4,4],[-4,4,4],[-2,4,4],[-3,4,4],[-2,4,4]]),at("ShinL",[0,.8,1.6,2.4,3.2],[[4,0,0],[7,0,0],[4,0,0],[6,0,0],[4,0,0]]),at("ThighR",[0,.8,1.6,2.4,3.2],[[-2,-4,-4],[-3,-4,-4],[-2,-4,-4],[-4,-4,-4],[-2,-4,-4]]),at("ShinR",[0,.8,1.6,2.4,3.2],[[4,0,0],[6,0,0],[4,0,0],[7,0,0],[4,0,0]])]),t=new ui("walk",.72,[new Gi("Hips.position",[0,.18,.36,.54,.72],[0,-.02,0,0,.032,0,0,-.02,0,0,.032,0,0,-.02,0]),at("Hips",[0,.18,.36,.54,.72],[[2,7,3],[0,0,0],[2,-7,-3],[0,0,0],[2,7,3]]),at("Spine",[0,.36,.72],[[4,-8,-3],[4,8,3],[4,-8,-3]]),at("Chest",[0,.18,.36,.54,.72],[[3,-6,0],[0,0,0],[3,6,0],[0,0,0],[3,-6,0]]),at("ThighL",[0,.18,.36,.54,.72],[[-30,0,2],[4,0,2],[24,0,2],[-18,0,2],[-30,0,2]]),at("ShinL",[0,.18,.36,.54,.72],[[16,0,0],[8,0,0],[22,0,0],[52,0,0],[16,0,0]]),at("FootL",[0,.18,.36,.54,.72],[[10,0,0],[-6,0,0],[-14,0,0],[12,0,0],[10,0,0]]),at("ThighR",[0,.18,.36,.54,.72],[[24,0,-2],[-18,0,-2],[-30,0,-2],[4,0,-2],[24,0,-2]]),at("ShinR",[0,.18,.36,.54,.72],[[22,0,0],[52,0,0],[16,0,0],[8,0,0],[22,0,0]]),at("FootR",[0,.18,.36,.54,.72],[[-14,0,0],[12,0,0],[10,0,0],[-6,0,0],[-14,0,0]])]),n=new ui("happy",1.1,[new Gi("Hips.position",[0,.275,.55,.825,1.1],[0,-.025,0,0,.025,0,0,-.025,0,0,.025,0,0,-.025,0]),at("Spine",[0,.275,.55,.825,1.1],[[-2,0,-3],[4,0,0],[-2,0,3],[4,0,0],[-2,0,-3]]),at("Chest",[0,.275,.55,.825,1.1],[[-3,-5,0],[3,0,0],[-3,5,0],[3,0,0],[-3,-5,0]]),at("ThighL",[0,.275,.55,.825,1.1],[[-14,4,4],[-3,4,4],[-14,4,4],[-3,4,4],[-14,4,4]]),at("ShinL",[0,.275,.55,.825,1.1],[[26,0,0],[5,0,0],[26,0,0],[5,0,0],[26,0,0]]),at("ThighR",[0,.275,.55,.825,1.1],[[-14,-4,-4],[-3,-4,-4],[-14,-4,-4],[-3,-4,-4],[-14,-4,-4]]),at("ShinR",[0,.275,.55,.825,1.1],[[26,0,0],[5,0,0],[26,0,0],[5,0,0],[26,0,0]])]),s=new ui("sob",.9,[new Gi("Hips.position",[0,.22,.45,.68,.9],[0,-.015,0,0,.005,0,0,-.018,0,0,.008,0,0,-.015,0]),at("Spine",[0,.22,.45,.68,.9],[[9,0,0],[13,0,1.5],[8,0,-1.5],[12,0,1],[9,0,0]]),at("Chest",[0,.22,.45,.68,.9],[[6,0,0],[10,0,-1.5],[4,0,1.5],[9,0,-1],[6,0,0]]),at("ShoulderL",[0,.22,.45,.68,.9],[[0,0,10],[0,0,16],[0,0,8],[0,0,15],[0,0,10]]),at("ShoulderR",[0,.22,.45,.68,.9],[[0,0,-10],[0,0,-16],[0,0,-8],[0,0,-15],[0,0,-10]]),at("ThighL",[0,.9],[[-7,5,4],[-7,5,4]]),at("ShinL",[0,.9],[[14,0,0],[14,0,0]]),at("ThighR",[0,.9],[[-7,-5,-4],[-7,-5,-4]]),at("ShinR",[0,.9],[[14,0,0],[14,0,0]])]),r=new ui("chase",.48,[new Gi("Hips.position",[0,.12,.24,.36,.48],[0,-.025,0,0,.055,0,0,-.025,0,0,.055,0,0,-.025,0]),at("Spine",[0,.12,.24,.36,.48],[[9,-10,-5],[6,0,0],[9,10,5],[6,0,0],[9,-10,-5]]),at("Chest",[0,.12,.24,.36,.48],[[4,8,0],[0,0,0],[4,-8,0],[0,0,0],[4,8,0]]),at("ThighL",[0,.12,.24,.36,.48],[[-50,0,3],[8,0,3],[36,0,3],[-24,0,3],[-50,0,3]]),at("ShinL",[0,.12,.24,.36,.48],[[35,0,0],[18,0,0],[50,0,0],[78,0,0],[35,0,0]]),at("ThighR",[0,.12,.24,.36,.48],[[36,0,-3],[-24,0,-3],[-50,0,-3],[8,0,-3],[36,0,-3]]),at("ShinR",[0,.12,.24,.36,.48],[[50,0,0],[78,0,0],[35,0,0],[18,0,0],[50,0,0]])]),o=new ui("kneel",1.4,[new Gi("Hips.position",[0,.7,1.4],[0,-.245,0,0,-.238,0,0,-.245,0]),at("Spine",[0,.7,1.4],[[6,0,0],[3,0,0],[6,0,0]]),at("Chest",[0,.7,1.4],[[4,0,0],[1,0,0],[4,0,0]]),at("ThighL",[0,1.4],[[-18,4,4],[-18,4,4]]),at("ShinL",[0,1.4],[[108,0,0],[108,0,0]]),at("FootL",[0,1.4],[[-15,0,0],[-15,0,0]]),at("ThighR",[0,1.4],[[-18,-4,-4],[-18,-4,-4]]),at("ShinR",[0,1.4],[[108,0,0],[108,0,0]]),at("FootR",[0,1.4],[[-15,0,0],[-15,0,0]])]),a=new ui("sit",2,[at("Spine",[0,1,2],[[3,0,0],[0,0,0],[3,0,0]]),at("ThighL",[0,2],[[-76,6,3],[-76,6,3]]),at("ShinL",[0,2],[[80,0,0],[80,0,0]]),at("ThighR",[0,2],[[-76,-6,-3],[-76,-6,-3]]),at("ShinR",[0,2],[[80,0,0],[80,0,0]])]),l=new ui("crouch",1,[new Gi("Hips.position",[0,1],[0,-.17,0,0,-.17,0]),at("Spine",[0,1],[[16,0,0],[16,0,0]]),at("Chest",[0,1],[[12,0,0],[12,0,0]]),at("ThighL",[0,1],[[-48,4,4],[-48,4,4]]),at("ShinL",[0,1],[[82,0,0],[82,0,0]]),at("FootL",[0,1],[[-28,0,0],[-28,0,0]]),at("ThighR",[0,1],[[-48,-4,-4],[-48,-4,-4]]),at("ShinR",[0,1],[[82,0,0],[82,0,0]]),at("FootR",[0,1],[[-28,0,0],[-28,0,0]])]),c=new ui("tuck",.6,[at("Spine",[0,.3,.6],[[-6,0,0],[-10,0,0],[-4,0,0]]),at("Chest",[0,.3,.6],[[-6,0,0],[-8,0,0],[-4,0,0]]),at("ThighL",[0,.3,.6],[[-38,4,3],[-56,5,4],[-28,4,3]]),at("ShinL",[0,.3,.6],[[70,0,0],[92,0,0],[54,0,0]]),at("ThighR",[0,.3,.6],[[-32,-4,-3],[-48,-5,-4],[-22,-4,-3]]),at("ShinR",[0,.3,.6],[[64,0,0],[86,0,0],[48,0,0]])]);return{sleep:i,idle:e,walk:t,happy:n,sob:s,chase:r,kneel:o,sit:a,crouch:l,tuck:c}}var no=new L,sa=new L,MI=new L,XS=new L,SI=new L,bI=new L,kV=new ln,VV=new ln,zV=new bt;function TI(i,e,t,n,s){no.subVectors(e,i);let r=no.length(),o=Math.abs(t-n)+.025,a=t+n-.008,l=Xt(r,o,a);r>1e-6?no.divideScalar(r):no.set(0,-1,0);let c=Xt((t*t+l*l-n*n)/(2*t*l),-1,1),u=t*c,f=Math.sqrt(Math.max(0,t*t-u*u));sa.copy(s);let h=sa.dot(no);sa.addScaledVector(no,-h),sa.lengthSq()<1e-6&&sa.set(0,0,-1),sa.normalize();let d=MI.copy(i).addScaledVector(no,u).addScaledVector(sa,f).clone(),m=XS.copy(i).addScaledVector(no,Math.min(r,a)).clone();return{mid:d,end:m}}function qS(i,e){let t=new mt;t.position.set(0,Js,0);let n=new mt;t.add(n);let s={y:1},r=WS(kS),o=NS("#324d73");o.wrapS=xs,o.wrapT=xs;let a=new nt(8954572),l=new wn({color:16777215,vertexColors:!0,map:o,roughness:.88,metalness:.02,sheen:.78,sheenRoughness:.72,sheenColor:a});l.onBeforeCompile=Fe=>{Fe.vertexShader=Fe.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRestPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRestPos = position;`),Fe.fragmentShader=Fe.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRestPos;`).replace("#include <map_fragment>",`#ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv );
          float neckR = length(vRestPos.xz);
          bool isCollarOrNeck = (neckR < 0.128 && vRestPos.y > 0.436);
          bool isWristCuff = (length(vec2(abs(vRestPos.x) - 0.576, vRestPos.y - 0.148)) < 0.056 && abs(vRestPos.x) > 0.528);
          bool inFabric = (vRestPos.y >= -0.468 && !isCollarOrNeck && !isWristCuff);
          sampledDiffuseColor.rgb = mix( vec3(1.0), sampledDiffuseColor.rgb, inFabric ? 1.0 : 0.0 );
          diffuseColor *= sampledDiffuseColor;
        #endif`)};let c=new Pa(i.body,l);c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,c.add(r.root),c.bind(r.skeleton),n.add(c);let u=new $e({color:15130064,roughness:.74}),f=new $e({color:13187915,roughness:.65}),h=new $e({color:15120476,roughness:.28,metalness:.75}),d=new $e({vertexColors:!0,roughness:.62}),m=new $e({color:3879472,roughness:.42,metalness:.35}),x=new $e({color:14231100,roughness:.58}),p=r.byName.Chest,g=new Z(new Nt(.036,.29,.021),f);g.position.set(0,-.02,.13);let v=new Z(new Nt(.026,.29,.023),u);v.position.set(0,-.02,.132),p.add(g,v);for(let Fe of[.065,-.015,-.095]){let Et=new Z(new kt(.013,10,10),h);Et.position.set(0,Fe,.146),Et.scale.z=.52,p.add(Et)}let b={};for(let[Fe,Et]of[[-1,"HandR"],[1,"HandL"]]){let wt=r.byName[Et],rn=new mt,qt=new Z(i.hand,d);qt.castShadow=!0;let Cn=new L(Fe*.18,-.13,.015).normalize(),on=new ln().setFromUnitVectors(new L(0,1,0),Cn);qt.quaternion.copy(on),Fe<0&&(qt.scale.x=-1),rn.add(qt);let gn=new mt;if(gn.quaternion.copy(on),gn.position.copy(Cn).multiplyScalar(-.012),Fe<0){let C=new Z(new Dn(.036,.005,8,18),x);C.rotation.x=Math.PI/2,gn.add(C)}else{let C=new Z(new Dn(.037,.006,8,18),m);C.rotation.x=Math.PI/2;let k=new Z(new Pt(.014,.015,.008,14),h);k.position.set(0,0,.038),k.rotation.x=Math.PI/2,gn.add(C,k)}rn.add(gn),wt.add(rn),b[Et]=rn}let S=r.byName.Neck,w=new mt;w.position.set(0,.06,.01),S.add(w);let E=new mt;E.position.set(0,.285,.045),E.renderOrder=3,w.add(E),E.add(e.group);let _=WS(VS),M=new $e({vertexColors:!0,roughness:.85,metalness:.02}),R=new Pa(i.cap,M);R.castShadow=!0,R.frustumCulled=!1,R.add(_.root),R.bind(_.skeleton),R.position.set(0,.115,-.045),R.scale.setScalar(.96),E.add(R);let A=new Z(new kt(.082,16,14),new $e({color:15765402,roughness:.45}));A.position.set(0,.34,.03),A.scale.set(1,.72,.9),A.visible=!1,E.add(A);let P=new mt,D=new $e({color:14085375,transparent:!0,opacity:.22,roughness:.08,metalness:.12}),[I,F]=e.uvToLocal(e.eyeLUV),[H,G]=e.uvToLocal(e.eyeRUV),U=e.reliefZ(I,F)+.036,X=e.reliefZ(H,G)+.036,V=.066,ie=new Z(new Dn(V,.0085,10,28),h);ie.position.set(I,F,U);let ve=new Z(new Dn(V,.0085,10,28),h);ve.position.set(H,G,X);let Ie=new Z(new Ms(V-.003,24),D);Ie.position.set(I,F,U-.001);let Ke=new Z(new Ms(V-.003,24),D);Ke.position.set(H,G,X-.001);let j=Math.hypot(H-I,G-F),de=Math.max(.015,j-V*2),re=new Z(new Pt(.006,.006,de,8),h);re.rotation.z=Math.PI/2,re.position.set((I+H)*.5,(F+G)*.5+.006,(U+X)*.5+.004),P.add(ie,ve,Ie,Ke,re),P.visible=!1,E.add(P);let fe=new Cc(r.root),se=vI(),ce={};for(let[Fe,Et]of Object.entries(se))ce[Fe]=fe.clipAction(Et);let ze=ce.sleep;ze.play();function _e(Fe,Et=.32){let wt=ce[Fe];!wt||wt===ze||(wt.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),ze.crossFadeTo(wt,Et,!0),ze=wt)}let He=new L(-.34,-.02,.06),Ze=new L(.34,-.02,.06),Q=He.clone(),ue=Ze.clone(),he=10,we=1,xe=1,te=new L(.21,-.14,.015).normalize(),Ce=new L(.18,-.13,.015).normalize(),Pe=Math.hypot(.21,-.14,.015),Ne=Math.hypot(.18,-.13,.015),Xe=new L(-.21,-.14,.015).normalize(),B=new L(-.18,-.13,.015).normalize(),it=new L,lt=new L,Ae=0,ne=0,st=!1,Ge=!1,ge=0,y=0,T=!1,N=null,W=0,z=0,ae=0,oe=0,q=new L,Y=new L,Se=!0;function Oe(Fe,Et=!1){let wt=zS[Fe]||zS.stand;He.set(...wt.r),Ze.set(...wt.l),he=wt.rate||10,xe=1,Et&&(Q.copy(He),ue.copy(Ze))}function O(Fe,Et,wt,rn){Fe<0?He.set(Et,wt,rn):Ze.set(Et,wt,rn),xe=1}function le(Fe){xe=Fe?.2:1}function ye(Fe,Et=!1){let wt=Array.isArray(Fe)?Fe:GS[Fe]||GS.zero;lt.set(wt[0],wt[1],wt[2]),Et&&it.copy(lt)}function Le(Fe){st=!!Fe}function Me(Fe){Ge=!!Fe}function De(Fe){ge=Xt(Fe,0,1)}function ut(Fe){T=!!Fe,A.visible=T}function Te(Fe){P.visible=!!Fe}function dt(Fe){Fe||_e("sleep",.15)}function Qe(){R.parent!==E&&E.add(R),R.position.set(0,.115,-.045),R.rotation.set(0,0,0),R.scale.setScalar(.96),R.visible=!0}function ke(Fe){s.y=Xt(Fe,.65,1.45)}let _t=new ln,Dt=new ln,mn=new ln,Vn=new ln,tn=new ln,gi=new wi,si=new bt,ji=new bt;function pe(Fe,Et,wt){if(wt<=.01)return;let rn=Fe>0,qt=r.byName[rn?"ShoulderL":"ShoulderR"],Cn=r.byName[rn?"UpperArmL":"UpperArmR"],on=r.byName[rn?"ForeArmL":"ForeArmR"],gn=rn?te:Xe,C=rn?Ce:B;p.updateWorldMatrix(!0,!1),qt.updateWorldMatrix(!0,!1),ji.copy(qt.matrixWorld).invert();let ee=XS.copy(Et).applyMatrix4(n.matrixWorld).clone().applyMatrix4(ji),$=Cn.position.clone(),K=new L(Fe*.72,-.45,-.62),{mid:Ve,end:je}=TI($,ee,Pe,Ne,K),Ue=SI.subVectors(Ve,$).normalize(),We=bI.subVectors(je,Ve).normalize(),ht=new ln().setFromUnitVectors(gn,Ue),pt=new ln().setFromUnitVectors(C,We),ft=ht.clone().invert().multiply(pt);Cn.quaternion.slerp(ht,wt),on.quaternion.slerp(ft,wt)}function zt(Fe,Et){Ae+=Fe,fe.update(Fe);let wt=s.y,rn=1/Math.sqrt(wt);r.root.scale.set(rn,wt,rn);let qt=0,Cn=Math.sin(Ae*2.1)*.008,on=0,gn=Cn;if(st)ne+=Fe,qt=Math.cos(ne*9.5)*.032,Cn=Math.sin(ne*9.5)*.024,on=-Math.cos(ne*9.5+.7)*.032,gn=Math.sin(ne*9.5+.7)*.024,r.byName.Spine.rotation.z+=Math.sin(ne*3.8)*.06;else if(ge>.01){let ft=Ae*36,Ye=Math.sin(ft)*.042*ge,xt=Math.cos(ft*1.15)*.048*ge;qt=Ye,Cn=xt,on=Ye,gn=xt,r.byName.Spine.rotation.z+=Math.sin(ft*.5)*.045*ge,r.byName.Chest.rotation.x+=Math.cos(ft)*.035*ge}else ze===ce.sob&&xe>.5&&He.y>.6&&(qt=Math.sin(Ae*7.5)*.016,Cn=Math.cos(Ae*6)*.014,on=-Math.sin(Ae*7.5+.8)*.016,gn=Math.cos(Ae*6+.8)*.014);Q.x=mi(Q.x,He.x+qt,he,Fe),Q.y=mi(Q.y,He.y+Cn,he,Fe),Q.z=mi(Q.z,He.z,he,Fe),ue.x=mi(ue.x,Ze.x+on,he,Fe),ue.y=mi(ue.y,Ze.y+gn,he,Fe),ue.z=mi(ue.z,Ze.z,he,Fe),N&&N({armRCur:Q,armLCur:ue}),we=mi(we,xe,8,Fe),n.updateWorldMatrix(!0,!0),pe(-1,Q,we),pe(1,ue,we);let C=Math.sin(Ae*.85)*.024,k=Math.sin(Ae*.52)*.016;it.x=mi(it.x,lt.x,7.5,Fe),it.y=mi(it.y,lt.y,7.5,Fe),it.z=mi(it.z,lt.z,7.5,Fe);let ee=e.getShiver(Ae),$=st?Math.sin(ne*9.5)*.04:0,K=Ge?Math.sin(Ae*6.8)*.09:0,Ve=Ge?Math.cos(Ae*6.8)*.11:0,je=ge>.01?Math.sin(Ae*18)*.06*ge:0;w.rotation.set(it.x+k+$+K,it.y,it.z+C+Ve+je),Et&&(w.updateWorldMatrix(!0,!1),w.getWorldQuaternion(Dt).invert(),Et.getWorldQuaternion(_t),gi.set(0,0,it.z+C+ee),tn.setFromEuler(gi),Vn.copy(Dt).multiply(_t).multiply(tn),mn.setFromEuler(new wi(0,0,ee)),E.quaternion.copy(mn).slerp(Vn,.86)),E.getWorldPosition(Y),Se&&(q.copy(Y),Se=!1);let Ue=Xt((Y.x-q.x)/Math.max(Fe,.008),-4,4),We=Xt((Y.y-q.y)/Math.max(Fe,.008),-4,4);q.copy(Y);let ht=-Ue*.085-We*.065+Math.sin(Ae*2.2)*.025,pt=We*.055;if(z+=(ht-W)*85*Fe-z*6.5*Fe,oe+=(pt-ae)*85*Fe-oe*6.5*Fe,W=Xt(W+z*Fe,-.45,.45),ae=Xt(ae+oe*Fe,-.35,.35),_.byName.CapMid.rotation.set(ae,0,W),_.byName.CapTip.rotation.set(ae*1.4,0,W*1.4),T){y+=Fe;let ft=1+Math.sin(y*11)*.12;A.scale.set(ft,.72*ft,.9*ft)}n.updateWorldMatrix(!0,!0),e.update(Fe)}function ri(Fe,Et=new L){return r.byName[Fe<0?"HandR":"HandL"].getWorldPosition(Et)}function $t(Fe=new L){let Et=new L,wt=new L;return r.byName.HandR.getWorldPosition(Et),r.byName.HandL.getWorldPosition(wt),Fe.addVectors(Et,wt).multiplyScalar(.5)}function Kt(Fe=new L){let[Et,wt]=e.uvToLocal(e.noseUV);return Fe.set(Et,wt,e.reliefZ(Et,wt)+.03).applyMatrix4(e.group.matrixWorld)}function Fn(Fe=new L){return Fe.set(0,.03,.16).applyMatrix4(p.matrixWorld)}function Oi(){t.position.set(.4,.72,-1),t.rotation.set(0,0,0),n.position.set(0,0,0),n.rotation.set(-1.15,0,0),s.y=1,r.root.scale.setScalar(1),_e("sleep",.05),Oe("sleep",!0),le(!1),ye("asleep",!0),Le(!1),Me(!1),De(0),ut(!1),Te(!1),Qe(),N=null,Se=!0,e.setMood("asleep"),e.setWaterfalls(!1)}return{root:t,body:n,chestBone:p,headPivot:w,faceHolder:E,capMesh:R,bump:A,glasses:P,stretchState:s,playClip:_e,setArmSwing:le,setArmTarget:O,setSquash:ke,setPose:Oe,setTilt:ye,setRubbing:Le,setDizzy:Me,setShakingBox:De,setBump:ut,setGlasses:Te,setLegsVisible:dt,setFootTargets:()=>{},resetFeet:()=>{},setDeepBreath:Fe=>{_e(Fe?"sleep":"idle",.35)},setHandOverride:Fe=>{N=Fe},attachCapToHead:Qe,getHandWorldPos:ri,getBetweenHandsWorld:$t,getNoseWorldPos:Kt,getHeartWorldPos:Fn,update:zt,reset:Oi,face:e}}var Bu=new L;function fs(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Bu.copy(e),Bu[n]=0,Bu.normalize();let c=.5*o/(o+a),u=1-Bu.angleTo(i)/l;return Math.sign(Bu[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Fi=class i extends Nt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,x=new L,p=.5/o;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),d[v+0]=fs(x,c,"z","y",r,n),d[v+1]=1-fs(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-fs(x,c,"z","y",r,n),d[v+1]=1-fs(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-fs(x,c,"x","z",r,e),d[v+1]=fs(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-fs(x,c,"x","z",r,e),d[v+1]=1-fs(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-fs(x,c,"x","y",r,e),d[v+1]=1-fs(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=fs(x,c,"x","y",r,e),d[v+1]=1-fs(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function YS(i="Friend"){let e=new mt,t=new $e({color:4925722,roughness:.74}),n=new $e({color:7028264,roughness:.72}),s=new $e({color:4662809,roughness:.72}),r=new $e({color:6046002,roughness:.78}),o=new $e({color:12102296,roughness:.8}),a=new $e({color:14264916,roughness:.3,metalness:.74}),l=new wn({color:8002348,roughness:.85,sheen:.72,sheenRoughness:.7,sheenColor:new nt(14708869)}),c=ES(),u=new $e({map:c,roughness:.9}),f=5.4,h=4.6,d=.24,m=new $e({map:TS(),roughness:.72}),x=new $e({color:4926493,roughness:.8}),p=new Z(new Fi(f,d,h,3,.045),[x,x,m,x,x,x]);p.position.set(.1,gt-d*.5,-.1),p.receiveShadow=!0,e.add(p);let g=3.25,v=.14,b=-2.32,S=-2.52,w=new Z(new Nt(f,g,v),u);w.position.set(.1,gt+g*.5,b),w.receiveShadow=!0,e.add(w);let E=new Z(new Nt(v,g,h),u);E.position.set(S,gt+g*.5,-.1),E.receiveShadow=!0,e.add(E);let _=(be,qe,ot,Be,tt,Lt)=>{let Ot=new Z(new Nt(be,qe,ot),r);Ot.position.set(Be,tt,Lt),e.add(Ot)};_(f,.14,.06,.1,gt+.07,b+.08),_(f+.06,.1,.09,.1,gt+g-.04,b+.08),_(.06,.14,h,S+.08,gt+.07,-.1),_(.09,.1,h+.06,S+.08,gt+g-.04,-.1);let M=new mt;M.position.set(.35,gt+1.85,b+.08),e.add(M);let R=1.65,A=1.38,P=new Z(new En(R,A),new Ht({map:AS()}));P.position.z=.01,M.add(P);let D=34,I=new Float32Array(D*3),F=new Float32Array(D);for(let be=0;be<D;be++)I[be*3]=(Math.random()-.5)*(R-.08),I[be*3+1]=(Math.random()-.5)*(A-.08),I[be*3+2]=.03,F[be]=.18+Math.random()*.22;let H=new Zt;H.setAttribute("position",new fn(I,3));let G=new go(H,new Lr({color:16777215,size:.042,transparent:!0,opacity:.85}));M.add(G);let U=new Z(new En(.45,.025),new Ht({color:16774600,transparent:!0,opacity:0,blending:Zn}));U.rotation.z=-.45,U.position.set(-.5,.4,.04),M.add(U);let X=-1,V=.085,ie=(be,qe,ot,Be,tt,Lt)=>{let Ot=new Z(new Nt(be,qe,ot),r);Ot.position.set(Be,tt,Lt),M.add(Ot)};ie(R+V*2,V,.1,0,A*.5+V*.5,.04),ie(R+V*2,V,.12,0,-A*.5-V*.5,.05),ie(V,A,.1,-R*.5-V*.5,0,.04),ie(V,A,.1,R*.5+V*.5,0,.04),ie(.045,A,.05,0,0,.05),ie(R,.045,.05,0,.05,.05),ie(R+.34,.06,.22,0,-A*.5-.09,.09);let ve=new Z(new Pt(.026,.026,R+.72,12),a);ve.rotation.z=Math.PI/2,ve.position.set(0,A*.5+.19,.13),M.add(ve);for(let be of[-1,1]){let qe=new Z(new kt(.045,12,12),a);qe.position.set(be*(R*.5+.38),A*.5+.19,.13),M.add(qe);for(let Be=0;Be<3;Be++){let tt=be*(R*.5+.08+Be*.11),Lt=be*(R*.5+.24+Be*.05),Ot=new Z(new Pt(.065,.085,A+.26,10),l);Ot.position.set((tt+Lt)*.5,.02,.14+Be%2*.02),Ot.rotation.z=be*.09,Ot.scale.z=.6,Ot.castShadow=!0,M.add(Ot)}let ot=new Z(new Dn(.11,.022,8,16),a);ot.rotation.x=Math.PI/2,ot.position.set(be*(R*.5+.22),-.18,.15),M.add(ot)}let Ie=[],Ke=[16764784,16739206,7791784,8177919,16769162],j=[],de=16;for(let be=0;be<de;be++){let qe=be/(de-1),ot=ct(-2.3,2.55,qe),Be=Math.sin(qe*Math.PI*3)*.16,tt=gt+2.95-Math.abs(Be),Lt=b+.14;if(j.push(new L(ot,tt,Lt)),be>0&&be<de-1){let Ot=Ke[be%Ke.length],hn=new Ht({color:Ot}),Kn=new Z(new kt(.042,8,8),hn);Kn.position.set(ot,tt-.04,Lt),e.add(Kn),Ie.push({bulb:Kn,mat:hn,phase:be*1.15,baseCol:new nt(Ot)})}}let re=new Zt().setFromPoints(j);e.add(new mo(re,new Dr({color:2236472})));let fe=new Z(new Nt(.28,.05,1.24),s);fe.position.set(S+.2,gt+1.95,.3),fe.castShadow=!0,e.add(fe),[13193060,7055055,15251803,7186053,14253418].forEach((be,qe)=>{let ot=.22+qe%3*.045,Be=new Z(new Nt(.16,ot,.08),new $e({color:be,roughness:.7}));Be.position.set(S+.2,gt+1.975+ot*.5,-.18+qe*.092),e.add(Be)});let ce=new mt;ce.position.set(S+.2,gt+1.98,.42),ce.rotation.y=Math.PI*.44;let ze=new Z(new Pt(.055,.032,.24,10),l);ze.rotation.z=Math.PI/2,ze.scale.set(.65,1,1.25);let _e=new Z(new Nt(.22,.015,.09),o);_e.position.y=.025;let He=new Z(new Pt(.006,.008,.26,8),n);He.position.set(0,.15,0);let Ze=new Ss(.09,.22,3),Q=new Z(Ze,o);Q.position.set(.015,.15,0),Q.scale.z=.18,ce.add(ze,_e,He,Q),e.add(ce);let ue=new Z(new Pt(.078,.058,.13,12),new $e({color:12742222,roughness:.8}));ue.position.set(S+.2,gt+2.04,.72),e.add(ue);let he=new $e({color:3902553,roughness:.75});for(let be=0;be<5;be++){let qe=be/5*Math.PI*2,ot=new Z(new kt(.055,8,8),he);ot.position.set(S+.2+Math.cos(qe)*.04,gt+2.15,.72+Math.sin(qe)*.05),ot.scale.set(.7,1.3,.8),e.add(ot)}let we=(be,qe,ot)=>{let Be=new mt;Be.position.set(S+.09,qe,ot),Be.rotation.y=Math.PI/2;let tt=new Z(new Nt(.56,.56,.05),a),Lt=new Z(new En(.46,.46),new Ht({map:CS(be)}));Lt.position.z=.028,Be.add(tt,Lt),e.add(Be)};we("heart",gt+1.25,.08),we("moon",gt+1.25,.85);let xe=new mt;xe.position.set(S+.12,gt+2.38,-.55),xe.rotation.y=Math.PI/2;let te=new Z(new Dn(.24,.075,10,22),new $e({color:2517825,roughness:.85}));xe.add(te);for(let be=0;be<8;be++){let qe=be/8*Math.PI*2,ot=new Z(new kt(.032,8,8),l);ot.position.set(Math.cos(qe)*.24,Math.sin(qe)*.24,.07),xe.add(ot)}let Ce=new Z(new Nt(.18,.09,.05),l);Ce.position.set(0,-.25,.08),xe.add(Ce),e.add(xe);let Pe=new mt;Pe.position.set(S+.14,gt+1.35,-.78),Pe.rotation.y=Math.PI/2;let Ne=new Z(new Pt(.075,.07,.34,12),l);Ne.scale.z=.55;let Xe=new Z(new Pt(.092,.092,.1,12),o);Xe.position.y=.18,Xe.scale.z=.58;let B=new Z(new kt(.08,12,10),l);B.position.set(.09,-.15,0),B.scale.set(1.35,.8,.6),Pe.add(Ne,Xe,B),e.add(Pe);let it=new Ht({map:ni("rgba(200,220,255,0.22)","rgba(160,195,255,0)"),transparent:!0,opacity:.45,depthWrite:!1,blending:Zn,side:vn}),lt=new Z(new En(2.1,2.8),it);lt.position.set(.35,gt+1.12,-1.05),lt.rotation.set(-.62,.14,.12),e.add(lt);let Ae=38,ne=new Float32Array(Ae*3),st=new Float32Array(Ae);for(let be=0;be<Ae;be++)ne[be*3]=(Math.random()-.5)*4.4,ne[be*3+1]=gt+.35+Math.random()*2.6,ne[be*3+2]=-2+Math.random()*3.6,st[be]=Math.random()*Math.PI*2;let Ge=new Zt;Ge.setAttribute("position",new fn(ne,3));let ge=new go(Ge,new Lr({color:16771254,map:ni("rgba(255,240,195,1)","rgba(255,215,140,0)"),size:.085,transparent:!0,opacity:.55,depthWrite:!1,blending:Zn}));e.add(ge);let y=50,T=new Float32Array(y*3);for(let be=0;be<y;be++){let qe=Math.random()<.5?-1:1;T[be*3]=qe*(3.2+Math.random()*4.2)+(Math.random()-.5)*1.4,T[be*3+1]=-.5+Math.random()*5.2,T[be*3+2]=-5.5+Math.random()*4}let N=new Zt;N.setAttribute("position",new fn(T,3));let W=new go(N,new Lr({color:14673663,map:ia("#dfe8ff"),size:.14,transparent:!0,opacity:.42,depthWrite:!1,blending:Zn}));e.add(W);let z=ni("rgba(10,8,24,0.48)","rgba(10,8,24,0)"),ae=(be,qe,ot,Be,tt)=>{let Lt=new Z(new En(Be,tt),new Ht({map:z,transparent:!0,depthWrite:!1}));Lt.rotation.x=-Math.PI/2,Lt.position.set(qe,.008,ot),be.add(Lt)},oe=new mt;oe.position.set(.45,gt,-1.08),e.add(oe),ae(oe,0,.05,2.35,2.55);let q=1.92,Y=2.15,Se=new Z(new Fi(q,.32,Y,3,.03),s);Se.position.y=.24,Se.castShadow=!0,Se.receiveShadow=!0,oe.add(Se);for(let be of[-1,1])for(let qe of[-1,1]){let ot=new Z(new Pt(.065,.055,.2,10),s);ot.position.set(be*(q*.5-.12),.1,qe*(Y*.5-.12)),oe.add(ot)}let Oe=new Z(new Fi(q+.14,1.28,.14,3,.035),s);Oe.position.set(0,.72,-Y*.5+.02),Oe.castShadow=!0,oe.add(Oe);for(let be of[-1,1]){let qe=new Z(new kt(.078,12,12),s);qe.position.set(be*(q*.5+.03),1.4,-Y*.5+.02),oe.add(qe)}let O=new Z(new Fi(q-.14,.9,.09,3,.03),new wn({color:6038585,roughness:.88,sheen:.6,sheenColor:new nt(13200264)}));O.position.set(0,.78,-Y*.5+.11),oe.add(O);let le=new Z(new Fi(q-.12,.28,Y-.12,3,.05),new wn({color:2502222,roughness:.92,sheen:.42,sheenColor:new nt(5927078)}));le.position.y=.52,le.receiveShadow=!0,oe.add(le);let ye=new Z(new Fi(1.18,.22,.52,4,.08),new wn({color:3423328,roughness:.92,sheen:.48,sheenColor:new nt(7704002)}));ye.position.set(0,.74,-.68),ye.rotation.x=.18,ye.castShadow=!0,oe.add(ye);let Le=new wn({color:2437204,roughness:.88,sheen:.52,sheenColor:new nt(6455487)});for(let be of[-.48,.48]){let qe=new Z(new Fi(.42,.18,.34,4,.07),Le);qe.position.set(be,.82,-.56),qe.rotation.set(.28,be>0?-.18:.18,0),qe.castShadow=!0,oe.add(qe)}let Me=new wn({map:wS(),roughness:.88,sheen:.55,sheenRoughness:.78,sheenColor:new nt(16768952)}),De=new mt;oe.add(De);let ut=new Nt(q-.02,.22,1.46,24,4,24);{let be=ut.attributes.position,qe=(q-.02)*.5,ot=.11,Be=.73;for(let tt=0;tt<be.count;tt++){let Lt=be.getX(tt),Ot=be.getY(tt),hn=be.getZ(tt),Kn=Math.max(0,Math.abs(Lt)-(qe-.12))/.12,xi=Math.max(0,Math.abs(hn)-(Be-.12))/.12,yi=(Kn*Kn+xi*xi)*.055;Ot>0?Ot-=yi*.75:Ot+=yi*.35,be.setXYZ(tt,Lt,Ot,hn)}ut.computeVertexNormals()}let Te=new Z(ut,Me);Te.castShadow=!0,Te.receiveShadow=!0,De.add(Te);let dt=new Z(new Fi(q+.01,.15,.25,4,.055),new wn({color:5382452,roughness:.88,sheen:.52,sheenColor:new nt(10373994)}));dt.castShadow=!0,De.add(dt);let Qe=Te.geometry.attributes.position,ke=new Float32Array(Qe.array.length);ke.set(Qe.array);let _t="cover",Dt=0;function mn(be,qe=!1){_t=be,qe&&(Dt=be==="cover"?0:be==="lap"?1:2,Vn())}function Vn(){let be=Math.max(0,1-Dt),qe=Math.max(0,1-Math.abs(Dt-1)),ot=Math.max(0,Dt-1);De.position.set(0,ct(ct(.74,.69,qe),.69,ot),ct(ct(.26,.65,qe),.86,ot)),De.scale.set(ct(1,.94,ot),ct(1,1.24,ot),ct(ct(1,.48,qe),.34,ot)),dt.position.set(0,ct(.068,.082,qe),-.68),dt.rotation.x=ct(.04,-.22,qe),dt.visible=ot<.75;for(let Be=0;Be<Qe.count;Be++){let tt=ke[Be*3],Lt=ke[Be*3+1],Ot=ke[Be*3+2],hn=Math.max(0,(Math.abs(tt)-.74)/.22),Kn=hn*hn*.075*(1-ot*.8),xi=Lt-Kn;if(Lt>-.02){let yi=Math.exp(-Math.pow((tt+.04)/.46,2)-Math.pow((Ot+.26)/.44,2))*.23*be,Is=Math.exp(-Math.pow((tt+.04)/.4,2)-Math.pow((Ot-.36)/.3,2))*.14*be,bp=Math.exp(-Math.pow((tt+.04)/.38,2)-Math.pow((Ot+.22)/.36,2))*.11*qe,ab=Math.max(0,(-Ot-.42)/.31)*.075*qe,lb=Math.sin(tt*4.4+Ot*2.2)*.018*qe,cb=(Math.sin(tt*2.8+.5)*.032+Math.cos(Ot*3.1)*.026)*ot;xi+=yi+Is+bp+lb+cb-ab}Qe.setXYZ(Be,tt,xi,Ot)}Qe.needsUpdate=!0,Te.geometry.computeVertexNormals()}Vn();let tn=new mt;tn.position.set(1.88,gt,-1.68),e.add(tn),ae(tn,0,0,.92,.85);let gi=new Z(new Fi(.68,.06,.56,3,.018),t);gi.position.y=.72,gi.castShadow=!0,tn.add(gi);let si=new Z(new Fi(.6,.48,.48,3,.024),s);si.position.y=.45,si.castShadow=!0,tn.add(si);let ji=new Z(new kt(.028,10,10),a);ji.position.set(0,.48,.26),tn.add(ji);for(let be of[-.26,.26])for(let qe of[-.2,.2]){let ot=new Z(new Pt(.032,.024,.22,8),t);ot.position.set(be,.11,qe),tn.add(ot)}let pe=new Z(new Pt(.08,.11,.05,14),a);pe.position.set(-.08,.77,-.04);let zt=new Z(new Pt(.022,.026,.34,10),a);zt.position.set(-.08,.96,-.04);let ri=new $e({color:16770229,emissive:16754253,emissiveIntensity:.4,roughness:.65,side:vn}),$t=new Z(new Pt(.11,.19,.22,18,1,!0),ri);$t.position.set(-.08,1.18,-.04),tn.add(pe,zt,$t);let Kt=new cn(new dn({map:ni("rgba(255,212,135,0.85)","rgba(255,165,80,0)"),transparent:!0,opacity:.35,depthWrite:!1,blending:Zn}));Kt.position.set(-.08,1.18,-.04),Kt.scale.set(.95,.95,1),tn.add(Kt);let Fn=new Or(16758115,.8,5.8,1.75);Fn.position.set(1.8,gt+1.18,-1.68),e.add(Fn);let Oi=new Z(new Pt(.08,.08,.07,16),new $e({color:4891563,roughness:.4}));Oi.rotation.x=Math.PI/2,Oi.position.set(.17,.83,.06);let Fe=new Z(new Ms(.062,16),new Ht({color:16249313}));Fe.position.set(.17,.83,.098),tn.add(Oi,Fe);let Et=new Z(new Pt(.046,.04,.1,14),o);Et.position.set(.08,.8,.18),tn.add(Et);let wt=ni("rgba(255,250,242,0.75)","rgba(255,250,242,0)"),rn=[];for(let be=0;be<3;be++){let qe=new cn(new dn({map:wt,transparent:!0,opacity:0,depthWrite:!1}));qe.scale.setScalar(.08),tn.add(qe),rn.push({sp:qe,ph:be/3})}let qt=new mt;qt.position.set(-1.55,gt,-1.35),e.add(qt);let Cn=new Z(new En(1.85,1.85),new Ht({map:z,transparent:!0,depthWrite:!1}));Cn.rotation.x=-Math.PI/2,Cn.position.y=.008,qt.add(Cn);let on=new Z(new Pt(.26,.2,.34,18),new $e({color:10567989,roughness:.74}));on.position.y=.17,on.castShadow=!0,qt.add(on);let gn=new Z(new Dn(.25,.036,10,22),new $e({color:12078142,roughness:.7}));gn.rotation.x=Math.PI/2,gn.position.y=.33,qt.add(gn);let C=new Z(new Pt(.09,.11,.35,10),t);C.position.y=.42,qt.add(C);let k=new wn({color:2259018,roughness:.78,sheen:.45,sheenColor:new nt(10283190)});function ee(be,qe){let ot=new Ss(be,qe,28,6,!1),Be=ot.attributes.position;for(let tt=0;tt<Be.count;tt++){let Lt=Be.getX(tt),Ot=Be.getY(tt),hn=Be.getZ(tt);if(Math.hypot(Lt,hn)>.02){let xi=Math.atan2(hn,Lt),yi=(qe*.5-Ot)/qe,Is=1+.12*Math.sin(xi*7)*Math.pow(yi,.7),bp=Math.sin(yi*Math.PI)*.04;Be.setXYZ(tt,Lt*Is,Ot-bp*Math.abs(Math.sin(xi*7)),hn*Is)}}return ot.computeVertexNormals(),ot}let $=[],K=0;[[.78,.76,.8],[.65,.7,1.22],[.51,.64,1.6],[.36,.54,1.95]].forEach(([be,qe,ot],Be)=>{let tt=new Z(ee(be,qe),k);tt.position.y=ot,tt.rotation.y=Be*.45,tt.castShadow=!0,tt.receiveShadow=!0,qt.add(tt);let Lt=new Z(new Dn(be*.77,.022,8,26),a);Lt.rotation.x=Math.PI/2+(Be%2===0?.12:-.1),Lt.position.y=ot-qe*.22,qt.add(Lt);let Ot=[16733302,16765801,6476543,13730815,16752474];for(let hn=0;hn<6;hn++){let Kn=hn/6*Math.PI*2+Be*.65,xi=Ot[(hn+Be)%Ot.length];if(hn%2===0){let yi=new Z(new kt(.055,12,10),new $e({color:xi,roughness:.16,metalness:.72}));yi.position.set(Math.cos(Kn)*be*.74,ot-qe*.12+Math.sin(hn*2)*.03,Math.sin(Kn)*be*.74),qt.add(yi)}else{let yi=new Ht({color:xi}),Is=new Z(new kt(.036,8,8),yi);Is.position.set(Math.cos(Kn)*be*.78,ot-qe*.18,Math.sin(Kn)*be*.78),qt.add(Is),$.push({mesh:Is,mat:yi,base:new nt(xi),phase:hn*1.3+Be})}}});let je=new rs;for(let be=0;be<10;be++){let qe=be*Math.PI/5-Math.PI/2,ot=be%2===0?.16:.07,Be=Math.cos(qe)*ot,tt=Math.sin(qe)*ot;be===0?je.moveTo(Be,tt):je.lineTo(Be,tt)}je.closePath();let Ue=new Z(new bs(je,{depth:.045,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012}),new $e({color:16769149,emissive:16758832,emissiveIntensity:.9,roughness:.25,metalness:.7}));Ue.geometry.center(),Ue.position.y=2.28,qt.add(Ue);let We=new cn(new dn({map:ni("rgba(255,228,135,0.9)","rgba(255,190,80,0)"),transparent:!0,opacity:.65,depthWrite:!1,blending:Zn}));We.position.set(0,2.28,.02),We.scale.set(.75,.75,1),qt.add(We);let ht=new Or(16762746,1.1,5.5,1.6);ht.position.set(-1.35,gt+1.55,-1.05),e.add(ht);let pt=(be,qe,ot,Be,tt,Lt,Ot=15985371)=>{let hn=new mt;hn.position.set(be,gt+Be*.5,qe);let Kn=new Z(new Nt(ot,Be,tt),new $e({color:Lt,roughness:.5}));Kn.castShadow=!0;let xi=new $e({color:Ot,roughness:.35,metalness:.4}),yi=new Z(new Nt(ot+.014,Be+.014,.045),xi),Is=new Z(new Nt(.045,Be+.014,tt+.014),xi);hn.add(Kn,yi,Is),e.add(hn)};pt(-2.05,-.78,.34,.26,.32,3897543,16766320),pt(-1.82,-1.85,.28,.34,.28,9393853,15985371),pt(-.92,-1.78,.32,.22,.28,15239994,16770206),pt(-.88,-.95,.26,.24,.26,3842975,16766320);let ft=new mt,Ye=.36,xt=Ye*.72,Ft=new $e({color:12723003,roughness:.38}),Bt=new Z(new Nt(Ye,xt,Ye),Ft);Bt.castShadow=!0,Bt.receiveShadow=!0;let Yt=new Z(new Nt(Ye+.012,xt+.008,.055),a),On=new Z(new Nt(.055,xt+.008,Ye+.012),a);ft.add(Bt,Yt,On);let J=PS(i),et=new Z(new En(Ye*.68,xt*.58),new Ht({map:J}));et.position.set(0,-.01,Ye*.5+.01),ft.add(et);let me=new mt,Ee=new Z(new Nt(Ye+.036,.072,Ye+.036),Ft);Ee.castShadow=!0;let Mt=new Z(new Nt(Ye+.048,.078,.055),a),qn=new Z(new Nt(.055,.078,Ye+.048),a);for(let be of[-1,1]){let qe=new Z(new Dn(.062,.018,8,16),a);qe.position.set(be*.058,.072,0),qe.rotation.set(.3,be*.25,be*.55),me.add(qe)}me.add(Ee,Mt,qn),me.position.y=xt*.5+.02,ft.add(me);let _n=new cn(new dn({map:ni("rgba(255,230,150,1)","rgba(255,200,100,0)"),transparent:!0,opacity:0,depthWrite:!1,blending:Zn}));_n.scale.set(.95,.95,1),ft.add(_n);let Un=new cn(new dn({map:ia(),transparent:!0,opacity:0}));Un.position.set(0,.25,.22),Un.scale.set(.35,.35,1),ft.add(Un),ft.position.set(-1.32,gt+xt*.5,-.45),e.add(ft);let Rt=new Z(new Pt(.86,.88,.02,36),new $e({map:RS(),roughness:.92}));Rt.position.set(-1.12,gt+.01,1.05),Rt.receiveShadow=!0,e.add(Rt);let nn=new mt,Ui=new wn({color:14042458,roughness:.85,sheen:.7,sheenColor:new nt(16758212)});for(let[be,qe]of[[-.14,.15],[.14,-.1]]){let ot=new mt,Be=new Z(new Fi(.115,.068,.21,3,.025),Ui);Be.position.y=.032;let tt=new Z(new kt(.034,10,10),o);tt.position.set(0,.074,.085),ot.add(Be,tt),ot.position.set(be,.01,0),ot.rotation.y=qe,nn.add(ot)}nn.position.set(-1.12,gt+.015,1.05),e.add(nn);let Jt=[],Pn=new $e({color:10181186,roughness:.82});for(let[be,qe]of[[1.48,1.32],[1.74,1.15]]){ae(e,be,qe,.34,.34);let ot=new Z(new Pt(.085,.07,.09,14),Pn);ot.position.set(be,gt+.045,qe);let Be=new Z(new Pt(.055,.055,.12,12),o);Be.position.set(be,gt+.12,qe);let tt=new Z(new Ss(.032,.085,8),new Ht({color:new nt(1.4,1.1,.45)}));tt.position.set(be,gt+.215,qe),e.add(ot,Be,tt),Jt.push({mesh:tt,phase:be*3.1})}let oi=1.2,_i=0;function ob(be){_i+=be;for(let Be=0;Be<D;Be++){let tt=I[Be*3+1]-F[Be]*be,Lt=I[Be*3]+Math.sin(_i*1.4+Be)*.05*be;tt<-A*.5+.05&&(tt=A*.5-.05,Lt=(Math.random()-.5)*(R-.08)),I[Be*3]=Lt,I[Be*3+1]=tt}H.attributes.position.needsUpdate=!0;for(let Be of Ie){let tt=.65+.35*Math.sin(_i*3.2+Be.phase);Be.mat.color.copy(Be.baseCol).multiplyScalar(tt*1.38),Be.bulb.scale.setScalar(.9+tt*.2)}K>0&&(K=Math.max(0,K-be));for(let Be of $){let tt=K>0?14:3.4,Lt=.55+.45*Math.sin(_i*tt+Be.phase);Be.mat.color.copy(Be.base).multiplyScalar((K>0?1.8:1.35)*Lt),Be.mesh.scale.setScalar(.85+Lt*(K>0?.55:.25))}X>=0&&(X+=be*1.35,X>=1?(X=-1,U.material.opacity=0):(U.position.set(ct(-.65,.72,X),ct(.52,-.08,X),.04),U.material.opacity=Math.sin(X*Math.PI)));for(let Be=0;Be<Ae;Be++)ne[Be*3+1]+=Math.sin(_i*.8+st[Be])*.025*be,ne[Be*3]+=Math.cos(_i*.55+st[Be]*1.3)*.022*be;Ge.attributes.position.needsUpdate=!0;for(let Be of rn){let tt=(_i*.45+Be.ph)%1;Be.sp.position.set(.08+Math.sin(tt*5+Be.ph*6)*.025,.87+tt*.22,.18),Be.sp.scale.setScalar(.055+tt*.09),Be.sp.material.opacity=Math.sin(tt*Math.PI)*.48}W.rotation.y=Math.sin(_i*.06)*.08;let qe=K>0?5.5:1.1;Ue.rotation.y=Math.sin(_i*qe)*(K>0?1.4:.35),We.material.opacity=(K>0?.85:.5)+Math.sin(_i*2.4)*.18;for(let Be of Jt){let tt=.85+Math.sin(_i*14+Be.phase)*.14+Math.cos(_i*9+Be.phase)*.08;Be.mesh.scale.set(.9+(tt-.85)*.5,tt,.9+(tt-.85)*.5)}Fn.intensity=ct(Fn.intensity,oi,Math.min(1,be*6)),Kt.material.opacity=ct(Kt.material.opacity,oi>1.3?.44:.24,Math.min(1,be*6)),ri.emissiveIntensity=ct(ri.emissiveIntensity,oi>1.3?.78:.34,Math.min(1,be*6));let ot=_t==="cover"?0:_t==="lap"?1:2;Math.abs(Dt-ot)>.002&&(Dt=ct(Dt,ot,Math.min(1,be*6)),Vn())}function v_(){ft.visible=!0,ft.position.set(-1.32,gt+xt*.5,-.45),ft.rotation.set(0,.32,0),ft.scale.setScalar(1),me.parent!==ft&&ft.add(me),me.position.set(0,xt*.5+.02,0),me.rotation.set(0,0,0),me.visible=!0,_n.material.opacity=0,Un.material.opacity=0}return{group:e,bed:oe,tree:qt,winGroup:M,gift:ft,giftLid:me,giftGlow:_n,giftSp:Un,giftH:xt,giftSize:Ye,rugSlippers:nn,lampLight:Fn,setLampOn:be=>{oi=be?1.65:.8},setDuvet:mn,triggerShootingStar:()=>{X=0},triggerTreeSparkle:()=>{K=2.2},resetGift:v_,update:ob,reset:()=>{mn("cover",!0),v_(),nn.visible=!0,oi=.8,Fn.intensity=.8}}}function ZS(i,e="",t=""){let n=new mt,s=new mt,r=new $e({vertexColors:!0,roughness:.85}),o=new Z(i.catBody,r);o.castShadow=!0,o.receiveShadow=!0,s.add(o);let a=null;i.catTail&&(a=new Z(i.catTail,r),a.position.set(-.14,.055,.04),a.castShadow=!0,s.add(a));let l=0,c=new mt;c.position.set(.17,.17,.01);let u=new Z(i.catHead,r);u.rotation.y=Math.PI/2,u.castShadow=!0,c.add(u);let f=new Z(new kt(.016,8,8),new $e({color:15762837,roughness:.4}));f.position.set(.105,-.022,0),c.add(f);let h=new Dr({color:3877920});for(let J of[-1,1])for(let et of[-.012,0,.012]){let me=new Zt().setFromPoints([new L(.088,-.025+et*.4,J*.03),new L(.095,-.025+et*2.1,J*.115)]);c.add(new mo(me,h))}let d=new mt,m=new mt,x=new Ht({color:2234388}),p=new Ht({color:16765516}),g=new Ht({color:16777215});for(let J of[-1,1]){let et=new Z(new Dn(.018,.004,6,12,Math.PI),x);et.rotation.set(0,Math.PI/2,Math.PI),et.position.set(.095,.015,J*.042),d.add(et);let me=new Z(new kt(.019,10,10),p);me.position.set(.092,.014,J*.042);let Ee=new Z(new kt(.011,8,8),x);Ee.position.set(.105,.014,J*.042);let Mt=new Z(new kt(.005,6,6),g);Mt.position.set(.111,.021,J*.037),m.add(me,Ee,Mt)}m.visible=!1,c.add(d,m),s.add(c);let v=new mt,b=new $e({color:12155966,roughness:.52}),S=new Z(new Pt(.0085,.0085,.44,10),b);S.position.y=.22;let w=new Z(new Dn(.025,.0085,8,14,Math.PI),b);w.position.set(.025,.005,0),w.rotation.z=Math.PI;let _=new Ss(.25,.115,8,1,!0).toNonIndexed(),M=_.attributes.position,R=new Float32Array(M.count*3),A=[.8,.18,.27],P=[.95,.89,.79];for(let J=0;J<M.count;J+=3){let me=Math.floor(J/3)%2===0?A:P;for(let Ee=0;Ee<3;Ee++)R[(J+Ee)*3]=me[0],R[(J+Ee)*3+1]=me[1],R[(J+Ee)*3+2]=me[2]}_.setAttribute("color",new fn(R,3)),_.computeVertexNormals();let D=new Z(_,new wn({vertexColors:!0,roughness:.48,sheen:.35,side:vn}));D.position.y=.41;let I=new Z(new Ss(.014,.055,8),new $e({color:15120476,roughness:.28,metalness:.75}));I.position.y=.485,v.add(S,w,D,I),v.position.set(.04,.08,.13),v.rotation.set(.1,.22,-.26),v.visible=!1,s.add(v);let F=new Z(new Dn(.088,.012,8,20),new $e({color:13118270,roughness:.55}));F.rotation.set(Math.PI*.42,.15,Math.PI*.5),F.position.set(.11,.12,.01);let H=new Z(new kt(.018,10,10),new $e({color:16769141,roughness:.25,metalness:.78}));H.position.set(.19,.095,.01),s.add(F,H),s.position.set(.92,.84,-.45),s.rotation.y=-Math.PI*.62,n.add(s);let G=null;function U(J){G=J?J.clone():null}function X(J){d.visible=!J,m.visible=!!J}let V=new mt,ie=new Z(new kt(.19,24,20),new wn({color:14939903,emissive:7252197,emissiveIntensity:.16,transparent:!0,opacity:.7,roughness:.04,metalness:.05,clearcoat:1,clearcoatRoughness:.04,iridescence:.75,iridescenceIOR:1.32})),ve=new Z(new kt(.052,10,10),new Ht({color:16777215,transparent:!0,opacity:.92}));ve.position.set(.075,.082,.15);let Ie=new Z(new kt(.022,8,8),new Ht({color:16772856,transparent:!0,opacity:.85}));Ie.position.set(-.07,-.05,.16),ie.position.set(0,-.02,.19),ve.position.set(.075,.062,.34),Ie.position.set(-.07,-.07,.34),V.add(ie,ve,Ie),V.renderOrder=6,V.visible=!1,n.add(V);let Ke=[];for(let J=0;J<3;J++){let et=new cn(Uu("z",{fg:"#dce6ff",stroke:"#28326b",font:"italic 700 84px Fraunces, serif"}));et.visible=!1,Ke.push(et),n.add(et)}let j=new mt,de=new vc(.062,0),re=new $e({color:16769131,emissive:16758820,emissiveIntensity:.7,roughness:.25,metalness:.6});for(let J=0;J<4;J++){let et=new Z(de,re),me=J/4*Math.PI*2;et.position.set(Math.cos(me)*.34,0,Math.sin(me)*.22),j.add(et)}j.visible=!1,n.add(j);let fe=new mt,se=new Z(new Pt(.042,.042,.28,16),new $e({color:15520676,roughness:.8}));se.rotation.z=Math.PI/2;let ce=new Z(new Dn(.044,.01,8,16),new $e({color:12723003}));ce.rotation.y=Math.PI/2,fe.add(se,ce),fe.visible=!1,n.add(fe);let ze=new mt,_e=new $e({color:8014386,roughness:.6}),He=new $e({color:14857308,roughness:.3,metalness:.72}),Ze=J=>{let et=new mt,me=new Z(new Pt(.022,.022,.56,12),_e);me.rotation.z=Math.PI/2;let Ee=new Z(new kt(.032,10,10),He);Ee.position.x=-.29;let Mt=Ee.clone();return Mt.position.x=.29,et.add(me,Ee,Mt),et.position.y=J,et},Q=Ze(0),ue=new Z(new En(.48,1,1,12),new $e({map:IS(e,t),roughness:.9,side:vn}));ue.position.y=-.5;let he=Ze(-1);ze.add(Q,ue,he),ze.visible=!1,n.add(ze);let we=new mt,xe=new Z(new Nt(.32,.2,.22),new $e({map:DS(),roughness:.6}));xe.position.y=.1,xe.castShadow=!0;let te=new Z(new Nt(.16,.012,.055),new Ht({color:16777215}));te.position.y=.202;let Ce=new Z(new Ss(.085,.17,7),new $e({color:16777215,roughness:.78}));Ce.position.y=.27,Ce.scale.z=.42,we.add(xe,te,Ce),we.visible=!1,n.add(we);let Pe=new mt,Ne=new $e({color:16777215,emissive:14412031,emissiveIntensity:.22,side:vn,roughness:.72}),Xe=new $e({color:15857151,emissive:13689087,emissiveIntensity:.15,side:vn,roughness:.8}),B=new Z(new kt(.11,14,12),Ne);B.scale.set(1.25,.95,.55);let it=new Z(new En(.24,.22,4,4),Ne);it.position.set(-.08,-.05,.02),it.rotation.set(.15,.28,-.35);let lt=new Z(new En(.24,.22,4,4),Xe);lt.position.set(.08,-.04,.03),lt.rotation.set(-.1,-.3,.32);let Ae=new Z(new En(.22,.18,4,4),Ne);Ae.position.set(0,.08,.025),Ae.rotation.set(-.28,0,.12),Pe.add(B,it,lt,Ae),Pe.renderOrder=8,Pe.visible=!1,n.add(Pe);let ne=[],st=new uc(.052,0),Ge=new $e({color:16316146,roughness:.92});for(let J=0;J<18;J++){let et=new Z(st,Ge);et.visible=!1,ne.push({mesh:et,vx:0,vy:0,vz:0,active:!1}),n.add(et)}let ge=new mt,y=new Z(new Ms(.62,32),new $e({color:7259135,transparent:!0,opacity:.72,roughness:.06,metalness:.18}));y.rotation.x=-Math.PI/2,ge.add(y);let T=[];for(let J=0;J<3;J++){let et=new Z(new Oa(.54,.59,32),new Ht({color:14677247,transparent:!0,opacity:0,side:vn}));et.rotation.x=-Math.PI/2,et.position.y=.004,T.push(et),ge.add(et)}ge.position.set(.15,gt+.008,1.15),ge.scale.setScalar(.01),ge.visible=!1,n.add(ge);let N=new mt,W=.21,z=.25,ae=(J,et)=>{let me=new rs,Ee=J*.5;return me.moveTo(-Ee,0),me.lineTo(-Ee,et-Ee),me.absarc(0,et-Ee,Ee,Math.PI,0,!0),me.lineTo(Ee,0),me.closePath(),me},oe=new $e({color:14857308,roughness:.3,metalness:.72}),q=new Z(new bs(ae(W+.04,z+.02),{depth:.025,bevelEnabled:!1}),oe);q.position.y=-z*.5;let Y=new Z(new Mc(ae(W-.01,z-.01)),new Ht({color:3871286}));Y.position.set(0,-z*.5,.028);let Se=new cn(new dn({map:ni("rgba(255,220,130,1)","rgba(255,150,90,0)"),transparent:!0,opacity:.85,blending:Zn}));Se.position.set(0,0,.05),Se.scale.set(.32,.34,1);let Oe=new mt;Oe.position.set(W*.5,-z*.5,.03);let O=new bs(ae(W,z),{depth:.02,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005});O.translate(-W*.5,0,0);let le=new Z(O,new $e({color:8143911,roughness:.72})),ye=new Z(h_(.14),new $e({color:15088476,roughness:.4}));ye.scale.setScalar(.052),ye.position.set(-W*.5,z*.58,.028);let Le=new Z(new kt(.016,10,10),oe);Le.position.set(-W*.8,z*.42,.032),Oe.add(le,ye,Le),N.add(q,Y,Se,Oe),N.visible=!1;let Me=new cn(new dn({map:ni("rgba(255,110,150,1)","rgba(255,60,110,0)"),transparent:!0,opacity:0,depthWrite:!1,blending:Zn}));Me.scale.set(.45,.45,1),Me.visible=!1;let De=new mt,ut=new wn({color:16248800,roughness:.18,clearcoat:.85,clearcoatRoughness:.1}),Te=new Z(new Pt(.125,.09,.022,20),ut),dt=new Z(new Pt(.072,.058,.115,20),ut);dt.position.y=.068;let Qe=new Z(new Pt(.07,.064,.032,20),new wn({color:14235728,roughness:.25,clearcoat:.6}));Qe.position.y=.078;let ke=new Z(new Ms(.066,20),new $e({color:10246700,roughness:.18}));ke.rotation.x=-Math.PI/2,ke.position.y=.123;let _t=new Z(new Dn(.035,.009,10,16,Math.PI*1.1),ut);_t.rotation.z=-Math.PI*.55,_t.position.set(.068,.072,0),De.add(Te,dt,Qe,ke,_t);let Dt=ni("rgba(255,250,242,0.78)","rgba(255,250,242,0)"),mn=[];for(let J=0;J<3;J++){let et=new cn(new dn({map:Dt,transparent:!0,opacity:0,depthWrite:!1}));et.scale.setScalar(.08),De.add(et),mn.push({sp:et,ph:J/3})}De.visible=!1,n.add(De);let Vn=new mt,tn=new Z(new Pt(.012,.014,.28,8),new $e({color:3906390,roughness:.65}));tn.position.y=.12;let gi=new Z(new kt(.045,8,8),new $e({color:3906390,roughness:.65}));gi.scale.set(1.5,.3,.8),gi.position.set(.045,.11,0),gi.rotation.z=.4;let si=new mt;si.position.set(0,.26,.01);let ji=new Z(new kt(.045,12,10),new $e({color:16765516,roughness:.5}));si.add(ji);let pe=new $e({color:16745129,roughness:.55});for(let J=0;J<8;J++){let et=J/8*Math.PI*2,me=new Z(new kt(.042,10,8),pe);me.scale.set(1.25,.85,.42),me.position.set(Math.cos(et)*.072,Math.sin(et)*.072,0),me.rotation.z=et,si.add(me)}Vn.add(tn,gi,si),Vn.visible=!1,n.add(Vn);let zt=new mt,ri=new wn({color:16248800,roughness:.24,clearcoat:.75}),$t=new Z(new Pt(.055,.072,.13,18),ri);$t.position.y=.065,$t.castShadow=!0;let Kt=new Z(new Dn(.056,.012,10,18),ri);Kt.rotation.x=Math.PI/2,Kt.position.y=.13;let Fn=new Z(new Pt(.063,.065,.025,18),new $e({color:14239838,roughness:.45}));Fn.position.y=.075,zt.add($t,Kt,Fn),zt.visible=!1,n.add(zt);let Oi=new rs;for(let J=0;J<10;J++){let et=J*Math.PI/5-Math.PI/2,me=J%2===0?.14:.062,Ee=Math.cos(et)*me,Mt=Math.sin(et)*me;J===0?Oi.moveTo(Ee,Mt):Oi.lineTo(Ee,Mt)}Oi.closePath();let Fe=new Z(new bs(Oi,{depth:.055,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018}),new $e({color:16768618,emissive:16757540,emissiveIntensity:.85,roughness:.22,metalness:.72}));Fe.geometry.center(),Fe.visible=!1,n.add(Fe);let Et=new mt,wt=new $e({color:6274970,roughness:.85}),rn=new Z(new Pt(.05,.046,.18,12),wt);rn.position.y=.09;let qt=new Z(new Pt(.058,.058,.055,12),new $e({color:15985371,roughness:.9}));qt.position.y=.19;let Cn=new Z(new kt(.052,12,10),wt);Cn.scale.set(1.45,.82,.85),Cn.position.set(.055,.02,0),Et.add(rn,qt,Cn),Et.visible=!1,n.add(Et);let on=new mt,gn=new Z(h_(.16),new wn({color:16196429,emissive:10031150,emissiveIntensity:.44,roughness:.12,metalness:.12,clearcoat:1,clearcoatRoughness:.04,sheen:.42,sheenColor:new nt(16754366)})),C=new cn(new dn({map:ni("rgba(255,110,160,1)","rgba(255,60,120,0)"),transparent:!0,opacity:.65,depthWrite:!1,blending:Zn}));C.scale.set(2.3,2.3,1),on.add(gn,C);let k=new Z(new Oa(.86,.94,40),new Ht({color:16767392,transparent:!0,opacity:0,side:vn,depthWrite:!1}));on.add(k),on.scale.setScalar(.3),on.visible=!1,n.add(on);let ee=[],$=[16730994,16765286,5687551,7136675,13073919],K=new En(.065,.042),Ve=ia("#fff3bd"),je=ni("rgba(235,222,205,0.9)","rgba(235,222,205,0)"),Ue=new kt(.026,8,8),We=new Ht({color:7983103});function ht(J,et=42,me=2.6){for(let Ee=0;Ee<et;Ee++){let Mt=new Z(K,new Ht({color:$[Ee%$.length],side:vn}));Mt.position.copy(J);let qn=Math.random()*Math.PI*2,_n=1.2+Math.random()*me,Un=.5+Math.random()*me*.7;n.add(Mt),ee.push({kind:"confetti",mesh:Mt,vx:Math.cos(qn)*Un,vy:_n,vz:Math.sin(qn)*Un,life:0,maxLife:2.2+Math.random()*1.1,spin:(Math.random()-.5)*12})}}function pt(J,et=14,me=.8,Ee="#fff2ba"){for(let Mt=0;Mt<et;Mt++){let qn=new cn(new dn({map:Ve,color:Ee,transparent:!0,blending:Zn}));qn.position.copy(J),qn.scale.setScalar(.14+Math.random()*.14);let _n=Math.random()*Math.PI*2,Un=(Math.random()-.3)*me;n.add(qn),ee.push({kind:"spark",mesh:qn,vx:Math.cos(_n)*me*(.4+Math.random()*.8),vy:Un+.5,vz:Math.sin(_n)*me*(.4+Math.random()*.8),life:0,maxLife:.65+Math.random()*.45})}}function ft(J,et=14){for(let me=0;me<et;me++){let Ee=new cn(new dn({map:je,transparent:!0,opacity:.75}));Ee.position.copy(J),Ee.scale.setScalar(.24);let Mt=me/et*Math.PI*2;n.add(Ee),ee.push({kind:"dust",mesh:Ee,vx:Math.cos(Mt)*1.05,vy:.18+Math.random()*.18,vz:Math.sin(Mt)*1.05,life:0,maxLife:.58})}}function Ye(J,et){let me=new Z(Ue,We);me.position.copy(J),n.add(me),ee.push({kind:"tear",mesh:me,vx:et*(1.2+Math.random()*.65),vy:.85+Math.random()*.55,vz:.35+(Math.random()-.5)*.4,life:0,maxLife:.9})}let xt=!0,Ft=0,Bt=.01;function Yt(J){Ft+=J,j.visible&&(j.rotation.y+=J*3.8),l>0&&(l=Math.max(0,l-J));let et=1+Math.sin(Ft*2.1)*.024;if(o.scale.set(1,et,1+(et-1)*.5),a){let me=l>0?11.5:2.1,Ee=l>0?.34:.1;a.rotation.y=Math.sin(Ft*me)*Ee,a.rotation.z=Math.cos(Ft*me*.7)*(Ee*.45)}if(l>0?c.rotation.z=Math.sin(Ft*9)*.14:c.rotation.z=ct(c.rotation.z,Math.sin(Ft*1.1)*.04,Math.min(1,J*4)),G){let me=G.x-s.position.x,Ee=G.z-s.position.z,Mt=Math.atan2(-Ee,me)-s.rotation.y,qn=Math.atan2(Math.sin(Mt),Math.cos(Mt)),_n=Math.max(-.75,Math.min(.75,qn)),Un=G.y-(s.position.y+.18),Rt=Math.max(.4,Math.hypot(me,Ee)),nn=Math.max(-.42,Math.min(.35,-Un/Rt));c.rotation.y=ct(c.rotation.y,_n,Math.min(1,J*6)),c.rotation.x=ct(c.rotation.x,nn,Math.min(1,J*6))}if(De.visible)for(let me of mn){let Ee=(Ft*.55+me.ph)%1;me.sp.position.set(Math.sin(Ee*6+me.ph*4)*.022,.14+Ee*.14,0),me.sp.scale.setScalar(.045+Ee*.065),me.sp.material.opacity=Math.sin(Ee*Math.PI)*.42}if(Fe.visible&&(Fe.rotation.y+=J*1.4),on.visible&&xt){let me=1+Math.pow(Math.max(0,Math.sin(Ft*4.4)),6)*.11;gn.scale.setScalar(me)}if(ge.visible){let me=ge.scale.x,Ee=ct(me,Bt,Math.min(1,J*4));ge.scale.setScalar(Ee),T.forEach((Mt,qn)=>{let _n=(Ft*.9+qn*.33)%1;Mt.scale.setScalar(.35+_n*.85),Mt.material.opacity=(1-_n)*.65})}for(let me of ne)me.active&&(me.vy-=5.8*J,me.mesh.position.x+=me.vx*J,me.mesh.position.y+=me.vy*J,me.mesh.position.z+=me.vz*J,me.mesh.rotation.x+=J*4,me.mesh.rotation.z+=J*3,me.mesh.position.y<gt+.048&&(me.mesh.position.y=gt+.048,me.vy=-me.vy*.3,me.vx*=.6,me.vz*=.6,Math.abs(me.vy)<.12&&(me.vy=0,me.vx=0,me.vz=0,me.active=!1)));for(let me=ee.length-1;me>=0;me--){let Ee=ee[me];if(Ee.life+=J,Ee.life>=Ee.maxLife){n.remove(Ee.mesh),Ee.mesh.material&&Ee.kind!=="tear"&&Ee.mesh.material.dispose(),ee.splice(me,1);continue}let Mt=Ee.life/Ee.maxLife;Ee.kind==="confetti"?(Ee.vy-=2.4*J,Ee.vx*=.98,Ee.vz*=.98,Ee.mesh.position.x+=Ee.vx*J,Ee.mesh.position.y+=Ee.vy*J,Ee.mesh.position.z+=Ee.vz*J,Ee.mesh.rotation.x+=Ee.spin*J,Ee.mesh.rotation.y+=Ee.spin*.6*J,Ee.mesh.position.y<gt+.02&&(Ee.mesh.position.y=gt+.02,Ee.vy=0,Ee.vx*=.7,Ee.vz*=.7)):Ee.kind==="spark"?(Ee.mesh.position.x+=Ee.vx*J,Ee.mesh.position.y+=Ee.vy*J,Ee.mesh.position.z+=Ee.vz*J,Ee.mesh.material.opacity=1-Mt,Ee.mesh.scale.multiplyScalar(.98)):Ee.kind==="dust"?(Ee.mesh.position.x+=Ee.vx*J,Ee.mesh.position.y+=Ee.vy*J,Ee.mesh.position.z+=Ee.vz*J,Ee.mesh.scale.setScalar(.24+Mt*.36),Ee.mesh.material.opacity=(1-Mt)*.65):Ee.kind==="tear"&&(Ee.vy-=6.5*J,Ee.mesh.position.x+=Ee.vx*J,Ee.mesh.position.y+=Ee.vy*J,Ee.mesh.position.z+=Ee.vz*J,Ee.mesh.position.y<gt+.02&&(Ee.life=Ee.maxLife))}}function On(){G=null,c.rotation.set(0,0,0),s.position.set(.92,.84,-.45),s.rotation.set(0,-Math.PI*.62,0),X(!1),v.visible=!1,V.visible=!1,Ke.forEach(J=>{J.visible=!1}),j.visible=!1,fe.visible=!1,ze.visible=!1,we.visible=!1,Pe.visible=!1,ne.forEach(J=>{J.mesh.visible=!1,J.active=!1}),ge.visible=!1,ge.scale.setScalar(.01),Bt=.01,N.visible=!1,Oe.rotation.y=0,Me.visible=!1,Me.material.opacity=0,De.visible=!1,Vn.visible=!1,Vn.rotation.set(0,0,0),zt.visible=!1,Fe.visible=!1,Et.visible=!1,on.visible=!1,on.scale.setScalar(.3),k.material.opacity=0;for(let J of ee)n.remove(J.mesh),J.mesh.material&&J.kind!=="tear"&&J.mesh.material.dispose();ee.length=0}return{group:n,cat:s,catHead:c,catTail:a,setCatLookTarget:U,triggerCatHappy:()=>{l=1.8},umbrella:v,setCatAwake:X,snotBubble:V,zLetters:Ke,dizzyStars:j,letterRoll:fe,scroll:ze,scrollSheet:ue,scrollBotRod:he,tissueBox:we,flyingTissue:Pe,tissueBalls:ne,puddle:ge,setPuddleScale:J=>{Bt=J},chestDoor:N,doorHinge:Oe,chestGlow:Me,chai:De,flower:Vn,flowerVase:zt,giftStar:Fe,sock:Et,heart:on,heartMesh:gn,heartTargetRing:k,setHeartBeat:J=>{xt=!!J},spawnConfetti:ht,spawnSparkles:pt,spawnDustRing:ft,spawnTearFountain:Ye,update:Yt,reset:On}}var EI={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880},wI={C:[130.81,164.81,196],G:[196,246.94,293.66],F:[174.61,220,261.63],Am:[220,261.63,329.63],Dm:[146.83,174.61,220],Bb:[233.08,293.66,349.23]};function yp(i){return i.trim().split(/\s+/).map(e=>{let[t,n]=e.split(":");return{freq:EI[t]||440,beats:parseFloat(n)||1}})}var KS={lullaby:{vol:.05,beatSec:.56,notes:yp("G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3"),chords:["C","G"]},playful:{vol:.075,beatSec:.21,notes:yp("E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2"),chords:["C","F"]},tender:{vol:.08,beatSec:.78,notes:yp("G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3"),chords:["C","Am","F","G"]},finale:{vol:.09,beatSec:.46,notes:yp("C4:1 F4:1.5 F4:.5 F4:1 A4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 F4:.5 A4:1 C5:1 D5:3 D5:1 C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 D4:.5 D4:1 C4:1 F4:4"),chords:["F","C","Dm","Bb"]}};function $S(){let i=null,e=null,t=null,n=null,s=null,r=null,o=!1,a=!1,l=null,c=null,u=0,f=0,h=0,d=0;function m(P){let D=P.sampleRate*2,I=P.createBuffer(1,D,P.sampleRate),F=I.getChannelData(0);for(let H=0;H<D;H++)F[H]=Math.random()*2-1;return I}function x(P){let D=Math.floor(P.sampleRate*2),I=P.createBuffer(2,D,P.sampleRate);for(let H=0;H<2;H++){let G=I.getChannelData(H);for(let U=0;U<D;U++)G[U]=(Math.random()*2-1)*Math.pow(1-U/D,2.4)}let F=P.createConvolver();return F.buffer=I,F}function p(){if(a)return i&&i.state==="suspended"&&!document.hidden&&i.resume().catch(()=>{}),!0;try{let P=window.AudioContext||window.webkitAudioContext;if(!P)return!1;i=new P,e=i.createGain(),e.gain.value=o?0:.9;let D=i.createDynamicsCompressor();D.threshold.value=-16,D.ratio.value=3,s=x(i);let I=i.createGain();return I.gain.value=.35,t=i.createGain(),t.gain.value=1,n=i.createGain(),n.gain.value=1,t.connect(e),n.connect(e),t.connect(I),n.connect(I),I.connect(s),s.connect(e),e.connect(D),D.connect(i.destination),r=m(i),a=!0,i.state==="suspended"&&i.resume().catch(()=>{}),!0}catch{return!1}}function g(P){o=!!P,e&&i&&e.gain.setTargetAtTime(o?0:.9,i.currentTime,.04)}function v(){i&&(document.hidden?i.suspend().catch(()=>{}):o||i.resume().catch(()=>{}))}document.addEventListener("visibilitychange",v);function b(P,D,I,F){let H=i.createOscillator(),G=i.createGain();H.type="sine",H.frequency.value=P*2,G.gain.setValueAtTime(1e-4,D),G.gain.linearRampToValueAtTime(F*.9,D+.012),G.gain.exponentialRampToValueAtTime(1e-4,D+1.5),H.connect(G).connect(t),H.start(D),H.stop(D+1.55);let U=i.createOscillator(),X=i.createGain();U.type="sine",U.frequency.value=P*4,X.gain.setValueAtTime(1e-4,D),X.gain.linearRampToValueAtTime(F*.22,D+.008),X.gain.exponentialRampToValueAtTime(1e-4,D+.45),U.connect(X).connect(t),U.start(D),U.stop(D+.5);let V=i.createOscillator(),ie=i.createGain();V.type="triangle",V.frequency.value=P,ie.gain.setValueAtTime(1e-4,D),ie.gain.linearRampToValueAtTime(F*.48,D+.03),ie.gain.exponentialRampToValueAtTime(1e-4,D+Math.max(.25,I)),V.connect(ie).connect(t),V.start(D),V.stop(D+Math.max(.3,I+.08))}function S(P,D,I,F){let H=wI[P];if(H)for(let G of H){let U=i.createOscillator(),X=i.createGain();U.type="triangle",U.frequency.value=G,X.gain.setValueAtTime(1e-4,D),X.gain.linearRampToValueAtTime(F*.22,D+I*.35),X.gain.linearRampToValueAtTime(1e-4,D+I),U.connect(X).connect(t),U.start(D),U.stop(D+I+.05)}}function w(){if(!i||!l)return;let P=KS[l],D=i.currentTime+.55;for(;u<D;){f>=P.notes.length&&(f=0,u+=P.beatSec*2);let I=P.notes[f++],F=I.beats*P.beatSec;b(I.freq,u,F,P.vol),u+=F}for(;d<D;){let I=P.chords[h%P.chords.length];h++;let F=P.beatSec*6;S(I,d,F,P.vol),d+=F}}function E(P,D=.6){!i||!KS[P]||l!==P&&(l=P,f=0,h=0,u=i.currentTime+.08,d=i.currentTime+.08,t.gain.cancelScheduledValues(i.currentTime),t.gain.setValueAtTime(.001,i.currentTime),t.gain.linearRampToValueAtTime(1,i.currentTime+D),c||(c=setInterval(w,120)),w())}function _(){l=null,c&&(clearInterval(c),c=null),t&&i&&(t.gain.cancelScheduledValues(i.currentTime),t.gain.setValueAtTime(1e-4,i.currentTime))}function M(P,D,I,F,H=.2,G=0){if(!i)return;let U=i.currentTime+G,X=i.createOscillator(),V=i.createGain();X.type=P,X.frequency.setValueAtTime(D,U),I!==D&&X.frequency.exponentialRampToValueAtTime(Math.max(20,I),U+F),V.gain.setValueAtTime(1e-4,U),V.gain.linearRampToValueAtTime(H,U+.01),V.gain.exponentialRampToValueAtTime(1e-4,U+F),X.connect(V).connect(n),X.start(U),X.stop(U+F+.03)}function R(P,D,I,F=.16,H=0,G=2,U="bandpass"){if(!i||!r)return;let X=i.currentTime+H,V=i.createBufferSource();V.buffer=r;let ie=i.createBiquadFilter();ie.type=U,ie.frequency.setValueAtTime(P,X),D!==P&&ie.frequency.exponentialRampToValueAtTime(Math.max(40,D),X+I),ie.Q.value=G;let ve=i.createGain();ve.gain.setValueAtTime(1e-4,X),ve.gain.linearRampToValueAtTime(F,X+Math.min(.04,I*.25)),ve.gain.exponentialRampToValueAtTime(1e-4,X+I),V.connect(ie).connect(ve).connect(n),V.start(X),V.stop(X+I+.03)}return{unlock:p,setMuted:g,isMuted:()=>o,playMusic:E,stopMusicDead:_,sfx:{tap(){M("sine",760,980,.09,.11)},snoreIn(){if(i){R(180,430,1.35,.14,0,2.2);for(let P=0;P<8;P++)R(240+P*22,320+P*18,.09,.06,P*.15,4)}},snoreOut(){if(!i)return;let P=i.currentTime,D=i.createOscillator(),I=i.createOscillator(),F=i.createGain(),H=i.createGain();D.type="sine",D.frequency.setValueAtTime(1250,P),D.frequency.exponentialRampToValueAtTime(620,P+1.15),I.frequency.value=6.5,F.gain.value=28,I.connect(F).connect(D.frequency),H.gain.setValueAtTime(1e-4,P),H.gain.linearRampToValueAtTime(.055,P+.12),H.gain.exponentialRampToValueAtTime(1e-4,P+1.2),D.connect(H).connect(n),D.start(P),I.start(P),D.stop(P+1.25),I.stop(P+1.25),R(700,380,1.1,.06,0,1.2)},whistle(){M("sine",1900,420,.85,.14)},bonk(){M("triangle",330,70,.24,.45),M("sine",1180,920,.16,.18),R(2200,600,.06,.28,0,1.5)},birds(){[2250,2650,2400,2850,2150].forEach((D,I)=>{M("sine",D,D*1.22,.09,.08,I*.13)})},meow(){if(!i)return;let P=i.currentTime,D=i.createOscillator(),I=i.createBiquadFilter(),F=i.createGain();D.type="sawtooth",D.frequency.setValueAtTime(480,P),D.frequency.exponentialRampToValueAtTime(790,P+.16),D.frequency.exponentialRampToValueAtTime(420,P+.46),I.type="bandpass",I.frequency.value=1100,I.Q.value=2.5,F.gain.setValueAtTime(1e-4,P),F.gain.linearRampToValueAtTime(.14,P+.05),F.gain.exponentialRampToValueAtTime(1e-4,P+.48),D.connect(I).connect(F).connect(n),D.start(P),D.stop(P+.5)},pop(){M("sine",380,1300,.1,.18)},click(){R(2800,1200,.03,.18,0,2),M("square",680,420,.04,.08)},creak(){if(!i)return;let P=i.currentTime,D=i.createOscillator(),I=i.createOscillator(),F=i.createGain(),H=i.createGain();D.type="sawtooth",D.frequency.setValueAtTime(170,P),D.frequency.linearRampToValueAtTime(330,P+.85),I.frequency.value=22,F.gain.value=25,I.connect(F).connect(D.frequency);let G=i.createBiquadFilter();G.type="bandpass",G.frequency.value=540,H.gain.setValueAtTime(1e-4,P),H.gain.linearRampToValueAtTime(.1,P+.08),H.gain.exponentialRampToValueAtTime(1e-4,P+.9),D.connect(G).connect(H).connect(n),D.start(P),I.start(P),D.stop(P+.92),I.stop(P+.92)},step(){M("sine",130,70,.12,.22),R(900,350,.07,.08,0,2),M("sine",1650,2100,.05,.04,.01)},thud(){M("triangle",110,45,.24,.36),R(280,90,.16,.18,0,1.2,"lowpass")},flip(){R(500,2400,.34,.18,0,1.4)},rustle(){for(let P=0;P<9;P++)R(1400+Math.random()*1400,800,.06,.09,P*.075,2.5)},crinkle(){for(let P=0;P<5;P++)R(2400+Math.random()*1600,1400,.045,.12,P*.05,3)},squeak(){[1400,1750,2100].forEach((P,D)=>M("sine",P,P*1.18,.07,.07,D*.12))},rattle(){for(let P=0;P<6;P++)M("triangle",480+P%2*140,220,.06,.14,P*.09),R(1600,900,.04,.1,P*.09,2)},chime(){[1047,1319,1568,2093,2637].forEach((D,I)=>M("sine",D,D,.9,.11,I*.075))},aww(){[392,494,587].forEach(P=>M("triangle",P,P*.95,.9,.07))},sniff(){R(1100,2600,.14,.12,0,2.2),R(1300,2800,.16,.11,.22,2.2)},wail(){[0,.34,.68].forEach((P,D)=>{if(!i)return;let I=i.currentTime+P,F=i.createOscillator(),H=i.createBiquadFilter(),G=i.createGain();F.type="sawtooth";let U=430-D*18;F.frequency.setValueAtTime(U,I),F.frequency.exponentialRampToValueAtTime(260-D*15,I+.32),H.type="bandpass",H.frequency.value=920,H.Q.value=2,G.gain.setValueAtTime(1e-4,I),G.gain.linearRampToValueAtTime(.14,I+.04),G.gain.exponentialRampToValueAtTime(1e-4,I+.33),F.connect(H).connect(G).connect(n),F.start(I),F.stop(I+.35)})},honk(){M("square",196,190,.22,.14,0),M("square",228,182,.28,.14,.25)},splash(){R(2200,320,.38,.18,0,1.2,"lowpass")},heartbeat(){M("sine",88,42,.14,.35,0),M("sine",78,38,.16,.28,.22)},boing(){if(!i)return;let P=i.currentTime,D=i.createOscillator(),I=i.createOscillator(),F=i.createGain(),H=i.createGain();D.type="sawtooth",D.frequency.setValueAtTime(150,P),D.frequency.exponentialRampToValueAtTime(640,P+.42),I.frequency.value=18,F.gain.value=48,I.connect(F).connect(D.frequency);let G=i.createBiquadFilter();G.type="lowpass",G.frequency.value=1600,H.gain.setValueAtTime(1e-4,P),H.gain.linearRampToValueAtTime(.16,P+.02),H.gain.exponentialRampToValueAtTime(1e-4,P+.46),D.connect(G).connect(H).connect(n),D.start(P),I.start(P),D.stop(P+.48),I.stop(P+.48)},fanfare(){[523.25,659.25,783.99,1046.5].forEach((D,I)=>M("triangle",D,D,.45,.18,I*.11))}}}}var AI={uniforms:{tDiffuse:{value:null},uResolution:{value:new Re(375,812)},uFocusBlur:{value:0},uVignette:{value:.24}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocusBlur;
    uniform float uVignette;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - vec2(0.5, 0.46);
      centered.x *= uResolution.x / max(1.0, uResolution.y);
      float dist = length(centered);
      vec4 base = texture2D(tDiffuse, vUv);

      // Gentle radial lens bokeh on close-ups while keeping central hero face razor crisp
      if (uFocusBlur > 0.01) {
        float blurMask = smoothstep(0.22, 0.68, dist) * uFocusBlur;
        if (blurMask > 0.005) {
          vec2 px = (1.0 / uResolution) * blurMask * 4.5;
          vec4 acc = base * 0.28;
          acc += texture2D(tDiffuse, vUv + vec2( px.x,  px.y)) * 0.18;
          acc += texture2D(tDiffuse, vUv + vec2(-px.x,  px.y)) * 0.18;
          acc += texture2D(tDiffuse, vUv + vec2( px.x, -px.y)) * 0.18;
          acc += texture2D(tDiffuse, vUv + vec2(-px.x, -px.y)) * 0.18;
          base = mix(base, acc, smoothstep(0.0, 1.0, blurMask));
        }
      }

      // Subtle warm center / cool edge cinema vignette
      float vig = 1.0 - smoothstep(0.36, 0.92, dist) * uVignette;
      base.rgb *= vig;
      gl_FragColor = base;
    }
  `},en=i=>document.getElementById(i),JS=en("scene"),f_=en("flash"),eb=en("progress"),RI=Array.from(eb.querySelectorAll(".dash")),d_=en("sound-btn"),Hu=en("caption"),io=en("catch-pill"),ii=en("tap-layer"),vp=en("tap-label"),CI=en("ripples"),QS=en("intro"),PI=en("open-btn"),ds=en("letter"),ku=en("letter-card"),tb=en("letter-from"),nb=en("letter-body"),Il=en("letter-progress"),Sp=en("reply"),p_=en("reply-photo"),II=en("reply-body"),m_=en("reply-ps"),Mp=en("hug-btn"),DI=en("replay-btn"),g_=en("hug-burst"),ib=en("status"),LI=en("status-text"),__=en("flat-view"),NI=en("flat-open"),jS="\u{1F917} Sending you a big hug back. Your thank you made my day.",Qs={intro:{target:[.02,1.12,-.78],w:4.1,az:.28,el:.29,fov:29,blur:.15},sleep:{target:[.38,1.12,-.96],w:2.38,az:.18,el:.26,fov:25,blur:.55},giftShow:{target:[.05,1.36,1.15],w:1.82,az:.02,el:.12,fov:24,blur:.72},giftFlight:{target:[-.08,1.48,-.85],w:3.7,az:.15,el:.22,fov:28,blur:.2},sittingUp:{target:[.34,1.12,-.52],w:2.55,az:.1,el:.2,fov:26,blur:.45},standing:{target:[.15,.88,.9],w:2.25,az:.08,el:.16,fov:26,blur:.3},pickingUp:{target:[.15,.72,1.12],w:2.15,az:.1,el:.18,fov:25,blur:.45},letter:{target:[.15,.24,1.18],w:2.18,az:.04,el:.1,fov:25,blur:.5},crying:{target:[.18,.85,.92],w:2.35,az:.07,el:.16,fov:26,blur:.4},littleDoor:{target:[.15,.96,1.1],w:1.48,az:.02,el:.09,fov:24,blur:.7},chase:{target:[.15,1.24,1.05],w:2.58,az:.03,el:.11,fov:28,blur:.22},giving:{target:[.15,.82,1.22],w:2.02,az:-.04,el:.11,fov:24,blur:.65}};window.addEventListener("hashchange",()=>window.location.reload());function x_(i){let e=i.length%4?"=".repeat(4-i.length%4):"",t=atob(i.replace(/-/g,"+").replace(/_/g,"/")+e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n}async function FI(){let i=(window.location.hash||"").replace(/^#/,""),e=i.indexOf(".");if(!i||e<=0||e>=i.length-1)return null;let t=i.slice(0,e),n=i.slice(e+1);try{let s=await fetch("./data.json",{cache:"no-store"});if(!s.ok)return null;let o=(await s.json())[t];if(!o||!o.iv||!o.ct)return null;let a=x_(n),l=await crypto.subtle.importKey("raw",a,"AES-GCM",!1,["decrypt"]),c=await crypto.subtle.decrypt({name:"AES-GCM",iv:x_(o.iv)},l,x_(o.ct));return JSON.parse(new TextDecoder().decode(c))}catch{return null}}function so(i){try{navigator.vibrate&&navigator.vibrate(i)}catch{}}function Vu(i,e){let t=document.createElement("div");t.className="tap-ring",t.style.left=`${i}px`,t.style.top=`${e}px`,CI.appendChild(t),setTimeout(()=>t.remove(),650)}function zu(i){eb.classList.remove("hidden"),RI.forEach((e,t)=>e.classList.toggle("active",t<i))}function Tn(i){if(Vt.killTweensOf(Hu),!i){Hu.classList.add("hidden");return}Hu.textContent=i,Hu.classList.remove("hidden"),Vt.fromTo(Hu,{opacity:0,y:12,scale:.94},{opacity:1,y:0,scale:1,duration:.42,ease:"back.out(1.6)",overwrite:"auto"})}function y_(i,e,t=0,n=45){i.innerHTML="";let s=String(e||"").split(/(\s+)/),r=0;for(let o of s)if(/^\s+$/.test(o))i.appendChild(document.createTextNode(o));else if(o){let a=document.createElement("span");a.className="word-fade",a.textContent=o,a.style.animationDelay=`${t+r*n}ms`,i.appendChild(a),r++}}function OI(){g_.innerHTML="";let i=["\u2764","\u{1F496}","\u2728","\u{1F495}","\u{1F497}","\u2B50"];for(let e=0;e<18;e++){let t=document.createElement("span");t.className="hug-float",t.textContent=i[e%i.length],t.style.left=`${8+Math.random()*84}%`,t.style.setProperty("--dx",`${(Math.random()-.5)*140}px`),t.style.setProperty("--rot",`${(Math.random()-.5)*50}deg`),t.style.animationDelay=`${e*.06}s`,g_.appendChild(t)}setTimeout(()=>{g_.innerHTML=""},3500)}function sb(i,e,t){Mp.onclick=async()=>{if(so(15),e.unlock(),e.sfx.fanfare(),OI(),navigator.share)try{await navigator.share({text:jS})}catch{}else try{await navigator.clipboard.writeText(jS),Mp.textContent="Copied. Paste it to me"}catch{Mp.textContent="Copied. Paste it to me"}},DI.onclick=()=>{e.sfx.tap(),t()}}function rb(i){i.photo?(p_.src=i.photo,p_.classList.remove("hidden")):p_.classList.add("hidden"),y_(II,i.reply,600,45),i.joke?(m_.textContent=`P.S. ${i.joke}`,m_.classList.remove("hidden")):m_.classList.add("hidden"),Mp.textContent="Send a hug back (our secret) \u2764",Sp.classList.remove("hidden");let e=Sp.querySelector(".reply-card");e&&na(e,{opacity:[0,1],y:[56,0],scale:[.92,1]},{type:"spring",stiffness:260,damping:22})}function UI(i,e){ib.classList.add("hidden"),__.classList.remove("hidden"),sb(i,e,()=>{Sp.classList.add("hidden"),__.classList.remove("hidden")}),NI.onclick=()=>{e.unlock(),e.sfx.tap(),__.classList.add("hidden"),tb.textContent=i.name,y_(nb,i.message,1e3,45),ds.classList.remove("hidden");let t=performance.now();ds.onclick=()=>{performance.now()-t<1500||(e.sfx.tap(),ds.classList.add("hidden"),rb(i))}}}async function BI(){let i=await FI();if(!i){LI.textContent="This link looks incomplete. Please open the full link you were sent.";return}let e=$S(),t,n,s,r,o,a,l,c,u,f,h,d=Math.min(window.devicePixelRatio||1,2),m=0;try{t=new jf({canvas:JS,antialias:!0,alpha:!0,powerPreference:"high-performance"}),t.outputColorSpace=an,t.toneMapping=bo,t.toneMappingExposure=1.06,t.shadowMap.enabled=!0,t.shadowMap.type=Mo,JS.addEventListener("webglcontextlost",()=>window.location.reload()),o=new fo;let y=new Xa(t);o.environment=y.fromScene(new nd,.04).texture,o.environmentIntensity=.14,a=new ci(29,window.innerWidth/window.innerHeight,.4,80);let T=new wc(5004200,2496020,.48);o.add(T);let N=new yo(12768767,.92);N.position.set(2.6,5.4,3.6),N.castShadow=!0,N.shadow.mapSize.set(1024,1024),N.shadow.radius=4,N.shadow.camera.near=1,N.shadow.camera.far=16;let W=3.6;N.shadow.camera.left=-W,N.shadow.camera.right=W,N.shadow.camera.top=W,N.shadow.camera.bottom=-W,N.shadow.normalBias=.018,N.shadow.bias=-2e-4,o.add(N);let z=new yo(14464140,.36);z.position.set(-1.4,1.8,4),o.add(z);let ae=new yo(8037631,.68);ae.position.set(-2.8,3.6,-3.2),o.add(ae),[l,c]=await Promise.all([bS("./models.bin"),HS(SS)]),c.addHeadShell(l.headShell),f=YS(i.name),u=qS(l,c),h=ZS(l,i.name,i.message),h.chestDoor.position.set(0,.015,.142),h.chestGlow.position.set(0,.015,.165),u.chestBone.add(h.chestDoor,h.chestGlow),o.add(f.group,u.root,h.group),u.reset(),f.reset(),h.reset(),t.setPixelRatio(d),t.setSize(window.innerWidth,window.innerHeight,!1);let oe=new In(window.innerWidth,window.innerHeight,{type:zn,samples:4});n=new sd(t,oe),n.setPixelRatio(d),n.setSize(window.innerWidth,window.innerHeight),n.addPass(new rd(o,a)),s=new Qa(new Re(window.innerWidth,window.innerHeight),.2,.45,1.18),n.addPass(s),r=new Ja(AI),n.addPass(r),n.addPass(new od)}catch(y){console.warn("3D init failed, using flat fallback:",y),UI(i,e);return}function x(){let y=window.innerWidth,T=window.innerHeight;t.setPixelRatio(d),t.setSize(y,T,!1),n&&(n.setPixelRatio(d),n.setSize(y,T)),r&&r.uniforms.uResolution.value.set(y*d,T*d),a.aspect=y/T,a.updateProjectionMatrix()}x(),window.addEventListener("resize",x);let p={tx:Qs.intro.target[0],ty:Qs.intro.target[1],tz:Qs.intro.target[2],w:Qs.intro.w,az:Qs.intro.az,el:Qs.intro.el,fov:Qs.intro.fov,blur:Qs.intro.blur},g=0,v=0,b=0,S=0,w=0,E=0;window.addEventListener("pointermove",y=>{let T=y.clientX/Math.max(1,window.innerWidth)-.5,N=y.clientY/Math.max(1,window.innerHeight)-.5;b=Xt(T*.06,-.04,.04),S=Xt(-N*.05,-.03,.03)},{passive:!0}),window.addEventListener("deviceorientation",y=>{y.gamma==null||y.beta==null||(b=Xt(y.gamma/45*.045,-.05,.05),S=Xt((y.beta-45)/45*.035,-.035,.035))},{passive:!0});let _=new Pc,M=new Re;function R(y,T){!y&&!T||(M.set(y/window.innerWidth*2-1,-(T/window.innerHeight)*2+1),_.setFromCamera(M,a),_.intersectObject(h.cat,!0).length>0?(e.sfx.meow(),h.triggerCatHappy(),h.spawnSparkles(h.cat.position.clone().add(new L(0,.35,0)),10,.5,"#ff8eb6")):_.intersectObject(f.tree,!0).length>0?(e.sfx.chime(),f.triggerTreeSparkle(),h.spawnSparkles(new L(-1.55,1.5,-1.35),14,.85,"#ffe07d")):_.intersectObject(f.winGroup,!0).length>0&&(f.triggerShootingStar(),e.sfx.chime()))}function A(y,T=!1){let N=Qs[y]||Qs.standing,W={tx:N.target[0],ty:N.target[1],tz:N.target[2],w:N.w,az:N.az,el:N.el,fov:N.fov??26,blur:N.blur??.25};if(Vt.killTweensOf(p),T===!0)Object.assign(p,W),a.fov=p.fov,a.updateProjectionMatrix(),r&&(r.uniforms.uFocusBlur.value=p.blur);else{let z=typeof T=="number"?T:1.05;Vt.to(p,{...W,duration:z,ease:"power2.inOut",onUpdate:()=>{Math.abs(a.fov-p.fov)>.01&&(a.fov=p.fov,a.updateProjectionMatrix()),r&&(r.uniforms.uFocusBlur.value=p.blur)}})}}function P(y=.06){g=Math.max(g,y)}let D=new L;function I(y){v+=y,w=mi(w,b,4.5,y),E=mi(E,S,4.5,y);let T=Math.tan(p.fov*.5*Math.PI/180),N=Math.max(.4,a.aspect),W=Math.max(p.w/(2*T*N),1.28*p.w/(2*T)),z=p.az+w+Math.sin(v*.38)*.012,ae=p.el+E,oe=(Math.random()-.5)*2*g,q=(Math.random()-.5)*2*g;g=Math.max(0,g-y*.28),D.set(p.tx,p.ty,p.tz),a.position.set(p.tx+W*Math.sin(z)*Math.cos(ae)+oe,p.ty+W*Math.sin(ae)+q,p.tz+W*Math.cos(z)*Math.cos(ae)),a.lookAt(D)}A("intro",!0),I(.016);let F=0,H=[],G=!1,U=0,X=0,V=!1,ie=!1,ve=!1,Ie=0,Ke=0,j=0,de=!1,re=!1,fe=0,se=!1,ce=!1,ze=0,_e=new L(.15,1.85,1.25),He=new L,Ze=new L(.55,1.92,1.25),Q=0,ue=0,he=null,we=0,xe=0;function te(y){return y===F}function Ce(y){return H.push(y),y}function Pe(y,T){return new Promise(N=>{let W=Vt.delayedCall(y/1e3,()=>{te(T)&&N(!0)});Ce(W)})}function Ne(y,T,N,W="none"){return new Promise(z=>{if(!te(N))return;if(y<=0){T(1),z(!0);return}let ae={k:0},oe=Vt.to(ae,{k:1,duration:y,ease:W,onUpdate:()=>{te(N)&&T(ae.k)},onComplete:()=>{te(N)&&z(!0)}});Ce(oe)})}function Xe(y,T,N,W,z,ae,oe,q="power2.inOut"){let Y=T.clone(),Se=N.clone();return Ne(W,Oe=>{y.position.lerpVectors(Y,Se,Oe),y.position.y+=Math.sin(Oe*Math.PI)*z,oe&&oe(Oe,Oe)},ae,q)}function B(y=.8,T=1,N=.14,W=.36){let z=Vt.timeline();return z.to(u.stretchState,{y,duration:N,ease:"power2.out"}).to(u.stretchState,{y:T,duration:W,ease:"elastic.out(1, 0.45)"}),Ce(z),z}function it(y,T,N=350){return new Promise(W=>{if(!te(T))return;vp.textContent=y;let z=ii.querySelector(".tap-prompt");z&&z.classList.toggle("hidden",!y),ii.classList.remove("hidden");let ae=performance.now(),oe=q=>{if(!te(T)){ii.removeEventListener("click",oe);return}if(performance.now()-ae<N)return;let Y=q.clientX||window.innerWidth/2,Se=q.clientY||window.innerHeight*.8;Vu(Y,Se),R(Y,Se),so(10),e.sfx.tap(),ii.removeEventListener("click",oe),ii.classList.add("hidden"),W(!0)};ii.addEventListener("click",oe)})}function lt(y,T){return new Promise(N=>{if(!te(T))return;vp.textContent=y;let W=ii.querySelector(".tap-prompt");W&&W.classList.toggle("hidden",!y),ii.classList.remove("hidden");let z=performance.now(),ae=!1,oe=0,q=0,Y=new ki(new L(0,0,1),-1.45),Se=new L,Oe=Me=>{Le(),ii.classList.add("hidden"),so(12),N(Me)},O=Me=>{!te(T)||performance.now()-z<300||(ae=!0,oe=Me.clientX,q=Me.clientY,h.flyingTissue.visible=!0,h.flyingTissue.scale.setScalar(.9),h.flyingTissue.position.set(-.62,gt+.34,1.45),e.sfx.rustle())},le=Me=>{if(!ae||!te(T))return;let De=u.getNoseWorldPos();Y.constant=-De.z,M.set(Me.clientX/window.innerWidth*2-1,-(Me.clientY/window.innerHeight)*2+1),_.setFromCamera(M,a),_.ray.intersectPlane(Y,Se)&&(h.flyingTissue.position.set(Xt(Se.x,-1,1),Xt(Se.y,gt+.15,2),De.z+.04),h.flyingTissue.scale.setScalar(1.08),h.flyingTissue.rotation.z=(Me.clientX-oe)*-.004,h.flyingTissue.position.distanceTo(De)<.36&&Oe(!0))},ye=Me=>{if(!ae||!te(T))return;ae=!1;let De=Math.hypot(Me.clientX-oe,Me.clientY-q),ut=u.getNoseWorldPos();De<18||Me.clientY<q-45||h.flyingTissue.position.distanceTo(ut)<.65?(Vu(Me.clientX,Me.clientY),Oe(!1)):h.flyingTissue.visible=!1};function Le(){ii.removeEventListener("pointerdown",O),window.removeEventListener("pointermove",le),window.removeEventListener("pointerup",ye)}ii.addEventListener("pointerdown",O),window.addEventListener("pointermove",le),window.addEventListener("pointerup",ye)})}function Ae(y){return new Promise(T=>{if(!te(y))return;tb.textContent=i.name,y_(nb,i.message,600,45);let N=ku?ku.querySelector(".letter-inner"):null;N&&(N.scrollTop=0);let W=String(i.message||"").trim().split(/\s+/),z=Math.max(1200,600+W.length*45+300);Il&&(Il.style.transition="none",Il.style.transform="scaleX(0)",Il.offsetWidth,Il.style.transition=`transform ${z}ms cubic-bezier(0.22, 0.61, 0.36, 1)`,Il.style.transform="scaleX(1)");let ae=!0,oe=()=>{ae=!1};N&&(N.addEventListener("touchstart",oe,{passive:!0}),N.addEventListener("wheel",oe,{passive:!0}));let q=setInterval(()=>{if(!te(y)||!N||!ae)return;N.scrollHeight-N.clientHeight>2&&(N.scrollTop+=.9)},45);if(ds.classList.remove("hidden"),ku){na(ku,{opacity:[0,1],y:[36,0],scale:[.92,1]},{type:"spring",stiffness:280,damping:24});let Me=ku.querySelector(".letter-seal-badge");Me&&na(Me,{scale:[.2,1.18,1],rotate:[-18,6,0]},{type:"spring",stiffness:420,damping:18,delay:.25})}let Y=performance.now(),Se=0,Oe=!1,O=Me=>{Se=Me.clientY||Me.touches&&Me.touches[0]?.clientY||0,Oe=!1},le=Me=>{let De=Me.clientY||Me.touches&&Me.touches[0]?.clientY||0;Math.abs(De-Se)>10&&(Oe=!0)},ye=()=>{clearInterval(q),ds.removeEventListener("pointerdown",O),ds.removeEventListener("pointermove",le),ds.removeEventListener("click",Le)},Le=Me=>{if(!te(y)){ye();return}Oe||performance.now()-Y<1500||(Vu(Me.clientX||window.innerWidth/2,Me.clientY||window.innerHeight*.8),so(10),e.sfx.tap(),ye(),T(!0))};ds.addEventListener("pointerdown",O,{passive:!0}),ds.addEventListener("pointermove",le,{passive:!0}),ds.addEventListener("click",Le)})}function ne(y){if(!ce||performance.now()<xe)return;let T=y.clientX,N=y.clientY;Vu(T,N);let W=h.heart.position.clone().project(a),z=(W.x*.5+.5)*window.innerWidth,ae=(-W.y*.5+.5)*window.innerHeight,oe=Math.hypot(T-z,N-ae),q=io.classList.contains("hidden");if(q||oe<=96){if(xe=performance.now()+340,!q&&we<2){we++;let Y=T<window.innerWidth*.5?1:-1;Ze.set(.15+Y*(.58+Math.random()*.28),1.62+Math.random()*.55,1.28),He.set(Y*3.8,2.2,.4),Q=1.1,e.sfx.boing(),so(14),h.spawnSparkles(h.heart.position,14,.85,"#ff9ec2"),Tn(we===1?"Hey, quit running laps and come back here!":"Too quick! Grab it already!"),na(io,{scale:[1,1.12,1]},{type:"spring",stiffness:480,damping:18})}else if(ce=!1,h.heartTargetRing.material.opacity=0,io.classList.add("hidden"),ii.classList.add("hidden"),h.spawnConfetti(h.heart.position,28,1.9),so([15,30,15]),he){let Y=he;he=null,Y()}}}function st(){F++;for(let y of H)y.kill();H=[],Vt.killTweensOf(p),Vt.killTweensOf(u.root.position),Vt.killTweensOf(u.body.rotation),Vt.killTweensOf(u.stretchState),G=!1,U=0,V=!1,ie=!1,ve=!1,Ie=0,Ke=0,j=0,de=!1,re=!1,se=!1,ce=!1,he=null,we=0,Tn(""),io.classList.add("hidden"),ii.classList.add("hidden"),ds.classList.add("hidden"),Sp.classList.add("hidden"),f_.style.opacity="0",u.reset(),u.root.position.set(.4,.72,-1),u.body.rotation.x=-1.15,f.reset(),h.reset(),h.chestDoor.position.set(0,.015,.142),h.chestGlow.position.set(0,.015,.165),u.chestBone.add(h.chestDoor,h.chestGlow),A("sleep",!0)}async function Ge(){st();let y=F,T=new L(.15,Js,1),N=new L(.15,gt+f.giftH*.5,1.5),W=new L(.4,2.55,-1.42),z=new L(.4,1.78,-1.35);if(zu(1),e.playMusic("lullaby",.8),A("sleep",1.15),ve=!0,h.snotBubble.visible=!0,await Pe(650,y),!te(y)||(Tn("Five more minutes. Zero rent. Still dreaming."),await Pe(2400,y),!te(y)))return;Tn(""),A("giftShow",.85),f.giftGlow.material.opacity=.95,f.giftSp.material.opacity=1,e.sfx.chime(),h.spawnSparkles(f.gift.position,16,.75);let ae=f.gift.position.clone(),oe=new L(.06,1.38,1.48);if(await Xe(f.gift,ae,oe,.95,.55,y,pe=>{f.gift.rotation.set(.06,ct(.32,.02,pe),0),f.gift.scale.setScalar(ct(1,1.32,pe))},"back.out(1.25)"),!te(y)||(Tn("Wait, is that a gift floating in here?!"),h.spawnSparkles(oe,14,.7,"#ffe69a"),await Pe(1200,y),!te(y)))return;Tn(""),A("giftFlight",.9);let q=0;if(await Xe(f.gift,oe,W,1.2,1.1,y,pe=>{f.gift.rotation.y=pe*Math.PI*4,f.gift.scale.setScalar(ct(1.32,1,pe)),q+=1,q%8===0&&h.spawnSparkles(f.gift.position,2,.25)},"power2.inOut"),!te(y)||(f.giftGlow.material.opacity=0,f.giftSp.material.opacity=0,A("sleep",.5),await Pe(480,y),!te(y))||(e.sfx.whistle(),await Ne(.68,pe=>{f.gift.position.lerpVectors(W,z,pe)},y,"power2.in"),!te(y)))return;ve=!1,h.spawnSparkles(h.snotBubble.position.clone(),16,.9,"#c8f0ff"),h.snotBubble.visible=!1,h.zLetters.forEach(pe=>{pe.visible=!1}),e.stopMusicDead(),e.sfx.bonk(),so([18,35,22]),P(.09),h.spawnSparkles(z,22,1.2,"#ffffff"),c.setMood("shocked"),u.setPose("startle"),u.playClip("sit",.2),B(.72,1,.08,.48),f.setLampOn(!0),h.dizzyStars.position.set(.4,1.65,-.78),h.dizzyStars.visible=!0,h.setCatAwake(!0),h.triggerCatHappy(),h.setCatLookTarget(new L(.4,1.3,-.65)),Ce(Vt.to(h.cat.position,{y:.84,duration:.45,keyframes:{y:[.84,1.12,.84]},ease:"power1.out"})),o.add(u.capMesh),u.capMesh.position.set(.4,1.6,-1.05);let Y=u.capMesh.position.clone(),Se=new L(.92,1.09,-.45);if(Xe(u.capMesh,Y,Se,1,1.15,y,pe=>{u.capMesh.rotation.z=pe*Math.PI*4,u.capMesh.scale.setScalar(ct(.94,.48,pe))},"power1.out").then(pe=>{pe&&(e.sfx.meow(),h.catHead.add(u.capMesh),u.capMesh.position.set(0,.08,-.01),u.capMesh.rotation.set(0,Math.PI*.5,0),u.capMesh.scale.setScalar(.38))}),Xe(f.gift,z,N,.95,.9,y,pe=>{f.gift.rotation.x=pe*Math.PI*2,f.gift.rotation.z=pe*Math.PI*1.4},"power1.out").then(pe=>{pe&&(f.gift.rotation.set(0,.1,0),e.sfx.thud(),P(.045),h.spawnDustRing(new L(N.x,gt+.05,N.z)))}),f.setDuvet("lap"),Ce(Vt.to(u.body.rotation,{x:.02,y:.06,duration:.58,ease:"back.out(2.0)"})),Ce(Vt.to(u.root.position,{x:.4,y:.76,z:-.82,duration:.58,ease:"power2.out"})),await Pe(1400,y),!te(y)||(u.setPose("sore"),u.setDizzy(!0),c.setMood("hurt"),u.setBump(!0),e.sfx.birds(),await Pe(2200,y),!te(y))||(u.setDizzy(!1),h.dizzyStars.visible=!1,u.setBump(!1),u.setPose("eyes"),u.setTilt([.1,0,.06]),u.setRubbing(!0),c.setMood("rubbing"),e.sfx.squeak(),await Pe(1750,y),!te(y))||(u.setRubbing(!1),u.setPose("rest"),u.setTilt("grumpy"),c.setMood("grumpy"),Tn("Ow! Okay, who airmailed a brick onto my head?!"),await Pe(1050,y),!te(y))||(zu(2),e.playMusic("playful",.6),A("sittingUp",.9),Ce(Vt.to(u.body.rotation,{x:.14,y:0,duration:.36,ease:"power2.out"})),c.setMood("touched"),u.setTilt("warm"),u.setPose("chin"),await Pe(280,y),!te(y))||(B(.94,1.04,.14,.36),Tn(`Wow, a gift from you, it is amazing! Thanks, ${i.name}, let us open it right now!`),await Pe(1450,y),!te(y))||(c.setMood("happy"),u.setTilt("zero"),u.setPose("open"),f.setDuvet("heap"),e.sfx.flip(),Ce(Vt.to(u.body.rotation,{x:.06,y:.22,duration:.36,ease:"power2.out"})),await Ne(.36,pe=>{u.root.position.set(ct(.4,.28,pe),ct(.76,.76,pe),ct(-.82,-.35,pe))},y,"power2.out"),!te(y))||(u.playClip("crouch",.18),Ce(Vt.to(u.stretchState,{y:.74,duration:.22,ease:"power2.in"})),Ce(Vt.to(u.root.position,{y:.68,duration:.22,ease:"power2.in"})),await Ne(.24,pe=>{u.body.rotation.x=ct(.06,.34,pe),u.body.rotation.y=ct(.22,.04,pe)},y,"power2.in"),!te(y)))return;e.sfx.boing(),A("standing",1),Ce(Vt.to(u.stretchState,{y:1.22,duration:.32,ease:"power2.out"})),u.playClip("tuck",.16);let Oe=u.root.position.clone(),O=new L(.15,Js,.55);if(h.setCatLookTarget(O),Ce(Vt.to(h.cat.position,{y:.84,duration:.45,keyframes:{y:[.84,1.08,.84]}})),await Xe(u.root,Oe,O,.78,.92,y,pe=>{u.body.rotation.x=ct(.34,.06,pe),u.body.rotation.y=ct(.04,0,pe)},"power1.inOut"),!te(y)||(e.sfx.thud(),P(.055),h.spawnDustRing(new L(O.x,gt+.04,O.z)),f.rugSlippers.visible=!1,c.setMood("shocked"),u.setPose("startle"),u.playClip("crouch",.08),B(.72,1,.15,.4),await Ne(.32,pe=>{u.body.rotation.x=.06+Math.sin(pe*Math.PI)*.2},y),!te(y))||(c.setMood("curious"),u.setArmSwing(!0),u.playClip("walk",.16),await Pe(200,y),!te(y)))return;let le=u.root.position.clone();if(e.sfx.step(),Ce(Vt.delayedCall(.38,()=>te(y)&&e.sfx.step())),await Ne(.84,pe=>{u.root.position.lerpVectors(le,T,pe)},y,"power1.inOut"),!te(y)||(u.setArmSwing(!1),u.playClip("idle",.3),u.setPose("stand"),u.setTilt("zero"),Tn(""),A("pickingUp",.8),c.setMood("happy"),u.setTilt("zero"),u.playClip("crouch",.24),u.setPose("reach"),Ce(Vt.to(u.stretchState,{y:.86,duration:.48,ease:"power2.inOut"})),await Ne(.52,pe=>{u.root.position.y=ct(Js,.42,pe),u.body.rotation.x=ct(0,.28,pe)},y,"power2.inOut"),!te(y))||(e.sfx.pop(),G=!0,u.playClip("idle",.32),B(.88,1.05,.16,.38),await Ne(.62,pe=>{u.root.position.y=ct(.42,Js,pe),u.body.rotation.x=ct(.28,0,pe)},y,"back.out(1.25)"),!te(y))||(await Pe(160,y),!te(y))||(u.setPose("listen"),u.setTilt("listen"),Ce(Vt.to(u.body.rotation,{z:-.05,duration:.32,ease:"power2.out"})),c.setMood("curious"),Tn("Sounds expensive \u{1F440}"),await Pe(380,y),!te(y))||(e.sfx.rattle(),await Ne(.8,pe=>{let zt=Math.sin(pe*Math.PI);U=zt,u.setShakingBox(zt)},y),!te(y))||(U=0,u.setShakingBox(0),await Pe(140,y),!te(y))||(e.sfx.rattle(),await Ne(.8,pe=>{let zt=Math.sin(pe*Math.PI);U=zt,u.setShakingBox(zt)},y),!te(y))||(U=0,u.setShakingBox(0),Ce(Vt.to(u.body.rotation,{z:0,duration:.25,ease:"power2.out"})),u.setPose("hold"),u.setTilt("zero"),c.setMood("happy"),Tn(""),await it("Tap to help me unwrap this",y),!te(y)))return;zu(3),e.playMusic("tender",.9),e.sfx.fanfare(),c.setMood("shocked"),B(.86,1,.14,.42),G=!1;let ye=new L;if(f.giftLid.getWorldPosition(ye),o.add(f.giftLid),f.giftLid.position.copy(ye),h.spawnConfetti(ye,48,2.8),h.spawnSparkles(ye,18,1,"#ffe07d"),Xe(f.giftLid,ye,new L(2.3,gt+.05,1.3),1,1.1,y,pe=>{f.giftLid.rotation.z=-pe*Math.PI*3},"power1.out"),h.letterRoll.visible=!0,h.letterRoll.position.copy(f.gift.position),e.sfx.chime(),Xe(h.letterRoll,f.gift.position.clone(),new L(.15,1.48,1.35),1,.35,y,pe=>{h.letterRoll.rotation.y=pe*Math.PI*4},"power2.out"),await Pe(950,y),!te(y)||(c.setMood("amazed"),Xe(f.gift,f.gift.position.clone(),new L(-2.1,gt+.14,1.2),.75,.7,y,pe=>{f.gift.rotation.z=pe*Math.PI*2},"power1.out"),await Pe(620,y),!te(y))||(u.setPose("scroll"),await Xe(h.letterRoll,h.letterRoll.position.clone(),new L(.15,1.02,1.36),.8,.15,y),!te(y))||(A("letter",.9),u.setGlasses(!0),u.glasses.position.y=.25,e.sfx.click(),await Ne(.45,pe=>{u.glasses.position.y=ct(.25,0,pe)},y,"back.out(2.2)"),!te(y))||(c.setMood("reading"),await Pe(320,y),!te(y))||(h.letterRoll.visible=!1,h.scroll.visible=!0,h.scroll.position.set(.15,1.02,1.36),h.scroll.rotation.x=0,e.sfx.rustle(),await Ne(.78,pe=>{let zt=Math.max(.05,pe*1.02);h.scrollSheet.scale.y=zt,h.scrollSheet.position.y=-zt*.5,h.scrollBotRod.position.y=-zt},y,"power2.out"),!te(y))||(e.sfx.thud(),await Ne(.85,pe=>{h.scroll.rotation.x=-pe*.55},y,"power2.inOut"),!te(y))||(de=!0,Ce(Vt.delayedCall(2.4,()=>{!te(y)||!de||(c.setMood("touched"),e.sfx.aww())})),Ce(Vt.delayedCall(5.6,()=>{!te(y)||!de||(c.setMood("wobbling"),e.sfx.sniff())})),Ce(Vt.delayedCall(7.6,()=>{!te(y)||!de||c.setWaterfalls(!0)})),await Ae(y),!te(y))||(de=!1,ds.classList.add("hidden"),u.setTilt("zero"),A("crying",.9),h.scroll.visible=!1,h.spawnSparkles(new L(.15,.9,1.35),14,.6),e.sfx.sniff(),u.setTilt([-.14,0,-.05]),await Ne(.6,pe=>{u.glasses.position.y=-pe*.55},y,"power2.in"),!te(y))||(u.setGlasses(!1),u.glasses.position.y=0,await Pe(850,y),!te(y))||(c.setMood("bawling"),c.setWaterfalls(!0),u.playClip("sob",.4),u.setPose("eyes"),u.setRubbing(!0),se=!0,Tn("Okay wait, who is cutting onions right beside my bed?"),await Pe(1400,y),!te(y))||(u.setRubbing(!1),u.setPose("cry"),u.setTilt([-.1,0,.08]),e.sfx.sniff(),await Pe(680,y),!te(y))||(e.sfx.meow(),h.triggerCatHappy(),await Xe(h.cat,h.cat.position.clone(),new L(.95,gt,1.1),.65,.65,y,pe=>{h.cat.rotation.y=ct(-Math.PI*.62,-Math.PI*.85,pe)},"power1.out"),!te(y))||(h.umbrella.visible=!0,h.umbrella.scale.setScalar(.01),Ce(Vt.to(h.umbrella.scale,{x:1,y:1,z:1,duration:.38,ease:"back.out(2.0)"})),await Pe(750,y),!te(y)))return;h.tissueBox.visible=!0,h.tissueBox.scale.setScalar(1.22);let Le=new L(-.62,2.5,1.4),Me=new L(-.62,gt,1.4);if(await Ne(.55,pe=>{h.tissueBox.position.lerpVectors(Le,Me,pe)},y,"power2.in"),!te(y))return;e.sfx.thud(),P(.035),h.spawnSparkles(new L(-.62,gt+.35,1.45),14,.7,"#b8f3ff"),await Ne(.32,pe=>{let zt=1-Math.sin(pe*Math.PI)*.28;h.tissueBox.scale.set(1.22/Math.sqrt(zt),1.22*zt,1.22/Math.sqrt(zt))},y),h.tissueBox.scale.setScalar(1.22),Tn("Definitely not getting emotional, it is just dusty in here. Pass a tissue up quick."),se=!1,e.sfx.sniff();let De=0,ut=[.85,.85,1.1],Te=["Pass a tissue up here \u2191","Still dusty, pass one more \u2191","Last tissue, strictly for the dust \u2191"];for(let pe=0;pe<3;pe++){let zt=await lt(Te[pe],y);if(!te(y)||(h.tissueBox.scale.setScalar(1),!zt&&(u.setTilt([.16,-.35,-.14]),u.setPose("pullBox"),await Ne(.34,$t=>{u.body.rotation.y=ct(0,-.28,$t),u.root.position.x=ct(.15,-.02,$t)},y,"power2.out"),!te(y)||(e.sfx.rustle(),h.flyingTissue.visible=!0,h.flyingTissue.scale.setScalar(.85),V=!0,await Ne(.38,$t=>{u.body.rotation.y=ct(-.28,0,$t),u.root.position.x=ct(-.02,.15,$t),h.flyingTissue.scale.setScalar(ct(.85,1.15,$t))},y,"power2.out"),!te(y))))||(V=!1,ie=!0,u.setPose("nose"),u.setTilt([-.14,0,0]),c.setMood("honking"),pe===1&&Tn("Ignore how loud that was."),await Pe(160,y),!te(y))||(u.setTilt([.14,0,0]),e.sfx.honk(),so(14),P(.05),B(.84,1,.14,.45),await Ne(ut[pe],$t=>{let Kt=Math.sin($t*Math.PI*6)*.065;u.setArmTarget(-1,-.075+Kt,.85,.3),u.setArmTarget(1,.075+Kt,.85,.3);let Fn=1.12+Math.abs(Math.sin($t*Math.PI*6))*.36;h.flyingTissue.scale.set(Fn,Fn*.92,Fn),h.flyingTissue.rotation.z=Kt*3.2},y),!te(y)))return;ie=!1,e.sfx.crinkle();let ri=h.flyingTissue.position.clone();h.spawnSparkles(ri.clone().add(new L(0,0,.08)),6,.45,"#eef6ff"),h.flyingTissue.visible=!1,h.flyingTissue.scale.setScalar(1),u.setPose("stand");for(let $t=0;$t<6&&De<18;$t++,De++){let Kt=h.tissueBalls[De];Kt.mesh.visible=!0,Kt.mesh.position.copy(ri);let Fn=$t%2===0?-1:1;Kt.vx=Fn*(.85+Math.random()*1.15),Kt.vy=1.45+Math.random()*.95,Kt.vz=(Math.random()-.5)*1.25,Kt.active=!0}if(pe<2&&u.setPose("cry"),await Pe(160,y),!te(y))return}if(Tn("Allergies cleared. Nothing happened, keep it moving."),re=!1,c.setWaterfalls(!1),h.umbrella.visible=!1,h.tissueBox.visible=!1,u.playClip("idle",.38),c.setMood("warm"),await Pe(350,y),!te(y)||(zu(4),c.setMood("warm"),u.setTilt("zero"),u.setPose("chest"),A("littleDoor",.95),Tn("Hold on, I have something for you too. Slide this open."),await Pe(700,y),!te(y))||(h.chestGlow.visible=!0,e.sfx.heartbeat(),await Ne(.48,pe=>{h.chestGlow.material.opacity=Math.sin(pe*Math.PI)*.9},y),await Pe(130,y),!te(y))||(e.sfx.heartbeat(),await Ne(.48,pe=>{h.chestGlow.material.opacity=Math.sin(pe*Math.PI)*.9},y),h.chestGlow.visible=!1,u.setPose("stand"),h.chestDoor.visible=!0,h.chestDoor.scale.setScalar(.01),e.sfx.pop(),Ce(Vt.to(h.chestDoor.scale,{x:1,y:1,z:1,duration:.42,ease:"back.out(2.2)"})),await Pe(420,y),!te(y))||(await it("Slide open the little door",y),!te(y))||(e.sfx.creak(),await Ne(1.05,pe=>{h.doorHinge.rotation.y=pe*1.9},y,"power2.inOut"),!te(y)))return;e.sfx.chime();let dt=new L(.15,.8,1.63);async function Qe(pe,zt,ri=1){if(u.setPose("dig"),u.setTilt("curious"),c.setMood("curious"),e.sfx.rustle(),await Pe(900,y),!te(y))return!1;let $t=u.getHeartWorldPos();return pe.visible=!0,pe.position.copy($t),pe.scale.setScalar(.08),u.playClip("happy",.3),u.setPose("present"),u.setTilt("zero"),c.setMood("warm"),e.sfx.chime(),h.spawnSparkles(dt,16,.75,"#ffe082"),Tn(zt),await Ne(1.25,Kt=>{pe.position.lerpVectors($t,dt,Kt),pe.scale.setScalar(ct(.08,ri,Kt))},y,"back.out(1.35)"),te(y)}if(!await Qe(h.chai,"First up, hot kadak chai. Strong, warm, and genuinely elite, kind of reminded me of you.",1)||(await it("Take it, there is more",y),!te(y))||(u.playClip("idle",.3),Xe(h.chai,dt,new L(.15-.44,gt+.02,1+.42),.7,.35,y),h.flower.rotation.set(.24,0,0),!await Qe(h.flower,"Picked you a flower because you genuinely brighten up every room you walk into.",1))||(await it("Hold on, check what else is inside",y),!te(y)))return;u.playClip("idle",.3);let ke=new L(.15+.44,gt,1+.45);if(h.flowerVase.position.copy(ke),h.flowerVase.visible=!0,h.flowerVase.scale.setScalar(.01),Ce(Vt.to(h.flowerVase.scale,{x:1,y:1,z:1,duration:.38,ease:"back.out(2.0)"})),Xe(h.flower,dt,new L(ke.x,gt+.08,ke.z),.7,.35,y,pe=>{h.flower.rotation.x=ct(.24,0,pe),h.flower.rotation.z=ct(0,-.04,pe)}),u.setPose("dig"),c.setMood("curious"),e.sfx.rustle(),await Pe(900,y),!te(y))return;let _t=u.getHeartWorldPos();if(h.sock.visible=!0,h.sock.position.copy(_t),await Ne(.55,pe=>{h.sock.position.lerpVectors(_t,dt,pe)},y,"back.out(1.4)"),!te(y)||(c.setMood("shocked"),e.sfx.squeak(),P(.03),Tn("Whoa, just not this one! Forget you saw that immediately."),await Pe(1350,y),!te(y))||(e.sfx.whistle(),await Xe(h.sock,dt,new L(.95,gt+.25,1.1),.7,.95,y,pe=>{h.sock.rotation.z=pe*Math.PI*3}),!te(y))||(e.sfx.meow(),h.triggerCatHappy(),h.catHead.rotation.y=.4,u.setPose("dig"),u.setTilt("curious"),c.setMood("curious"),e.sfx.rustle(),await Pe(480,y),!te(y)))return;let Dt=u.getHeartWorldPos();if(h.heart.visible=!0,h.heart.position.copy(Dt),h.heart.scale.setScalar(.14),e.sfx.boing(),h.spawnSparkles(Dt,22,1,"#ff8eb6"),Ne(.2,pe=>{h.doorHinge.rotation.y=ct(1.9,0,pe)},y).then(pe=>{pe&&(e.sfx.thud(),h.chestDoor.visible=!1)}),c.setMood("shocked"),u.playClip("chase",.16),u.setPose("chaseUp"),B(1.16,1,.14,.35),A("chase",.75),h.heart.scale.setScalar(.36),await Xe(h.heart,Dt,new L(.48,2.04,1.28),.62,.45,y,pe=>{h.heart.scale.setScalar(ct(.14,.36,pe))},"power2.out"),!te(y))return;c.setMood("nervous"),Tn("HOLD ON, MY HEART JUST GOT EXCITED AND TOOK OFF!"),io.textContent="Tap to catch it before it runs another lap!",io.classList.remove("hidden"),na(io,{opacity:[0,1],y:[18,0],scale:[.9,1]},{type:"spring",stiffness:360,damping:22}),vp.textContent="";let mn=ii.querySelector(".tap-prompt");mn&&mn.classList.add("hidden"),ii.classList.remove("hidden"),ce=!0,ze=0,_e.copy(h.heart.position),He.set(1.4,.6,0),Ze.set(.68,2.02,1.28),Q=.9,we=0,xe=performance.now()+280;let Vn=Vt.delayedCall(9,()=>{if(!ce||!te(y))return;io.classList.add("hidden"),vp.textContent="Tap anywhere to catch it";let pe=ii.querySelector(".tap-prompt");pe&&pe.classList.remove("hidden")});if(Ce(Vn),await new Promise(pe=>{he=()=>{Vn.kill(),pe(!0)}}),!te(y)||(A("littleDoor",.85),u.playClip("happy",.25),c.setMood("joyful"),u.setTilt("zero"),u.setPose("present"),h.heart.rotation.set(0,0,0),e.sfx.chime(),B(.84,1,.14,.42),Tn("Got it back. Steady now, I promise."),await Xe(h.heart,h.heart.position.clone(),new L(.15,.92,1.61),.55,.25,y,pe=>{h.heart.scale.setScalar(ct(.36,.34,pe)),u.root.position.x=ct(u.root.position.x,.15,pe),u.root.position.y=ct(u.root.position.y,Js,pe),u.body.rotation.y=ct(u.body.rotation.y,0,pe)},"back.out(1.25)"),!te(y))||(h.spawnSparkles(new L(.15,.92,1.61),20,.85,"#ff8eb6"),await Pe(1150,y),!te(y)))return;zu(5),e.playMusic("finale",.9),e.sfx.chime(),A("giving",.9),h.heart.scale.setScalar(.3),u.playClip("kneel",.52),u.setPose("offer"),u.setTilt("warm"),c.setMood("warm"),Tn("");let tn=u.root.position.clone(),gi=h.heart.position.clone(),si=new L(.15,.72,1.56);if(await Ne(.75,pe=>{u.root.position.set(tn.x,ct(tn.y,Js,pe),tn.z),h.heart.position.lerpVectors(gi,si,pe)},y,"power2.inOut"),!te(y)||(e.sfx.thud(),B(.88,1,.12,.35),h.spawnSparkles(si,16,.75,"#ff8eb6"),h.catHead.rotation.y=-.3,await Pe(480,y),!te(y))||(c.setMood("joyful"),Tn("I have something for you."),await Pe(480,y),!te(y))||(await it("Tap to open my heart",y),!te(y)))return;Tn(""),e.sfx.fanfare();let ji=new L(a.position.x,a.position.y-.1,a.position.z-.85);await Xe(h.heart,si,ji,.9,.2,y,pe=>{h.heart.rotation.y=pe*Math.PI*2,h.heart.scale.setScalar(ct(.3,.72,pe)),pe>.45&&(f_.style.opacity=String(Xt((pe-.45)/.5,0,1)))},"power2.in"),te(y)&&(h.heart.visible=!1,u.setPose("open"),h.spawnConfetti(new L(.15,2,1.3),70,3),rb(i),await Ne(1,pe=>{f_.style.opacity=String(1-pe)},y,"power2.out"))}d_.onclick=y=>{y.stopPropagation(),e.unlock();let T=!e.isMuted();e.setMuted(T),d_.classList.toggle("muted",T)},ii.addEventListener("click",ne),sb(i,e,()=>{Ge()}),ib.classList.add("hidden"),QS.classList.remove("hidden"),PI.onclick=y=>{Vu(y.clientX||window.innerWidth/2,y.clientY||window.innerHeight*.8),e.unlock(),e.sfx.tap(),QS.classList.add("hidden"),d_.classList.remove("hidden"),Ge()};let ge=new vo;ge.connect(document),t.setAnimationLoop(()=>{ge.update();let y=Math.max(.001,ge.getDelta());y>.045?(m++,m>45&&d>1&&(d=Math.max(1,d-.5),x(),m=0)):m=Math.max(0,m-1);let T=Math.min(.05,y);if(ve){Ie+=T;let N=Ie%3.8/3.8;N<.08&&Ke===0?(e.sfx.snoreIn(),Ke=1):N>.5&&Ke===1&&(e.sfx.snoreOut(),Ke=0);let W=u.getNoseWorldPos();h.snotBubble.position.copy(W).add(new L(.01,-.01,.01)),h.snotBubble.quaternion.copy(a.quaternion);let z=N<.62?Math.pow(N/.62,1.3)*1.18:(1-(N-.62)/.38)*1.18,ae=N>.45&&N<.72?Math.sin(Ie*28)*.08:0;h.snotBubble.scale.set(Math.max(.06,z+ae),Math.max(.06,z-ae*.6),Math.max(.06,z)),j+=T,h.zLetters.forEach((oe,q)=>{let Y=(j*.38+q/3)%1;oe.visible=!0,oe.position.set(W.x+.2+Y*.35+Math.sin(Y*6+q)*.05,W.y+.25+Y*.65,W.z+.1);let Se=.14+Y*.12;oe.scale.set(Se,Se,1),oe.material.opacity=Y<.2?Y*5:(1-Y)*1.1})}if(ce){if(ze+=T,Q-=T,Q<=0){let Oe=Ze.x>.15?-1:1;Ze.set(.15+Oe*(.55+Math.random()*.32),1.66+Math.random()*.48,1.28),Q=.85+Math.random()*.55}let N=Ze.y+Math.sin(ze*4.4)*.11,W=18,z=4.6;He.x+=((Ze.x-_e.x)*W-He.x*z)*T,He.y+=((N-_e.y)*W-He.y*z)*T,_e.x=Xt(_e.x+He.x*T,-.78,1.08),_e.y=Xt(_e.y+He.y*T,1.48,2.32),h.heart.position.copy(_e);let ae=Math.hypot(He.x,He.y),oe=1+Xt(ae*.055,0,.24);h.heart.scale.set(.36*oe,.36/Math.sqrt(oe),.36),h.heart.rotation.z=Xt(-He.x*.16,-.45,.45),h.heart.rotation.y=Math.sin(ze*3.1)*.32;let q=ze*1.6%1;h.heartTargetRing.scale.setScalar(.88+q*.72),h.heartTargetRing.material.opacity=(1-q)*.75,ue+=T,ue>.11&&(ue=0,h.spawnSparkles(_e,1,.22,"#ff9ec2"));let Y=_e.x-.15;u.root.position.x=mi(u.root.position.x,Xt(.15+Y*.72,-.82,1.04),7.5,T),u.root.position.y=Js+Math.abs(Math.sin(ze*8.2))*.085,u.body.rotation.y=mi(u.body.rotation.y,Xt(Y*.44,-.48,.48),7,T),u.setTilt([-.22,Xt(Y*.42,-.42,.42),Xt(-Y*.24,-.26,.26)]);let Se=Math.sin(ze*9.5)*.09;u.setArmTarget(-1,-.26+Xt(Y*.2,-.1,.18),1.02+Se,.24),u.setArmTarget(1,.26+Xt(Y*.2,-.18,.1),1.02-Se,.24),h.setCatLookTarget(_e)}if(de){let N=performance.now()/1e3;u.setTilt([.14,Math.sin(N*2)*.14,Math.sin(N*.95)*.04])}if(se?u.body.position.x=Math.sin(performance.now()*.024)*.006:u.body.position.x=0,re&&(fe+=T,fe>.055)){fe=0;let N=new L;u.faceHolder.getWorldPosition(N),h.spawnTearFountain(N.clone().add(new L(-.14,.02,.08)),-1),h.spawnTearFountain(N.clone().add(new L(.14,.02,.08)),1)}if(u.update(T,a),f.update(T),h.update(T),G){let N=u.getBetweenHandsWorld();X+=T*42;let W=U*Math.sin(X)*.055,z=U*Math.cos(X*1.3)*.04;f.gift.position.set(N.x+W,N.y+z,N.z),f.gift.rotation.set(U*Math.sin(X*.9)*.16,Math.sin(performance.now()*.002)*.06,U*Math.cos(X*1.1)*.26)}if(V){let N=u.getHandWorldPos(-1);h.flyingTissue.position.copy(N).add(new L(0,.05,.06)),h.flyingTissue.rotation.set(.2,0,Math.sin(performance.now()*.01)*.22)}else if(ie){let N=u.getNoseWorldPos();h.flyingTissue.position.copy(N).add(new L(0,0,.02))}I(T),n?n.render():t.render(o,a)})}BI();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/

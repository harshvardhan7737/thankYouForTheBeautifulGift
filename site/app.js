var Bm=0,Tf=1,Hm=2;var Ys=1,Vm=2,no=3,Ss=0,fn=1,Xt=2,Zs=0,io=1,An=2,wf=3,Af=4,zm=5;var Ks=100,km=101,Gm=102,Wm=103,Xm=104,qm=200,Ym=201,Zm=202,Km=203,Rf=204,Cf=205,$m=206,Jm=207,jm=208,Qm=209,e0=210,t0=211,n0=212,i0=213,s0=214,rc=0,oc=1,ac=2,kr=3,lc=4,cc=5,uc=6,hc=7,kc=0,r0=1,o0=2,Ni=0,Pf=1,If=2,Lf=3,Na=4,Df=5,Nf=6,Ff=7;var Uf=300,es=301,bs=302,Fa=303,Ua=304,Bn=1e3,Ai=1001,fc=1002,Kt=1003,Gc=1004;var Of=1005;var Tn=1006,a0=1007;var $s=1008;var Dn=1009,Bf=1010,Hf=1011,so=1012,Wc=1013,mi=1014,Gn=1015,gi=1016,Xc=1017,qc=1018,Js=1020,Vf=35902,zf=35899,kf=1021,Gf=1022,xi=1023,Ci=1026,Fi=1027,Yc=1028,Zc=1029,Es=1030,Kc=1031;var $c=1033,Oa=33776,Ba=33777,Ha=33778,Va=33779,Jc=35840,jc=35841,Qc=35842,eu=35843,tu=36196,nu=37492,iu=37496,su=37488,ru=37489,za=37490,ou=37491,au=37808,lu=37809,cu=37810,uu=37811,hu=37812,fu=37813,du=37814,pu=37815,mu=37816,gu=37817,xu=37818,yu=37819,_u=37820,vu=37821,Mu=36492,Su=36494,bu=36495,Eu=36283,Tu=36284,ka=36285,wu=36286;var Jo=2300,dc=2301,ic=2302,df=2303,pf=2400,mf=2401,gf=2402;var l0=3200;var Ga=0,c0=1,ts="",Vt="srgb",jo="srgb-linear",Qo="linear",It="srgb";var sc=7680;var u0=519,h0=512,f0=513,d0=514,Wf=515,p0=516,m0=517,Xf=518,qf=519,Yf=35044;var Zf="300 es",$n=2e3,Gr=2001;function m_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var g_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(g_.Float16Array=Float16Array);function x_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function g0(){let n=ea("canvas");return n.style.display="block",n}var Jp={},Wr=null;function ta(...n){let e="THREE."+n.shift();Wr?Wr("log",e,...n):console.log(e,...n)}function x0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=x0(n);let e="THREE."+n.shift();if(Wr)Wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=x0(n);let e="THREE."+n.shift();if(Wr)Wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Jn(...n){let e=n.join(" ");e in Jp||(Jp[e]=!0,ft(...n))}function y0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _0={[rc]:rc,[ac]:uc,[lc]:lc,[kr]:cc,[oc]:oc,[uc]:ac,[hc]:hc,[cc]:kr},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oh=Math.PI/180,pc=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function y_(n,e){return(n%e+e)%e}function Bh(n,e,t){return(1-t)*n+t*e}function Au(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ru(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function M0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ed=class ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ed.prototype.isVector2=!0;var Le=ed,Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],x=r[o+2],y=r[o+3];if(d!==y||c!==h||l!==f||u!==x){let m=c*h+l*f+u*x+d*y;m<0&&(h=-h,f=-f,x=-x,y=-y,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,c=c*g+h*a,l=l*g+f*a,u=u*g+x*a,d=d*g+y*a}else{c=c*g+h*a,l=l*g+f*a,u=u*g+x*a,d=d*g+y*a;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*d+c*f-l*h,e[t+1]=c*x+u*h+l*d-a*f,e[t+2]=l*x+u*f+a*h-c*d,e[t+3]=u*x-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),h=c(i/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*x,this._y=l*f*d-h*u*x,this._z=l*u*x+h*f*d,this._w=l*u*d-h*f*x;break;case"YXZ":this._x=h*u*d+l*f*x,this._y=l*f*d-h*u*x,this._z=l*u*x-h*f*d,this._w=l*u*d+h*f*x;break;case"ZXY":this._x=h*u*d-l*f*x,this._y=l*f*d+h*u*x,this._z=l*u*x+h*f*d,this._w=l*u*d-h*f*x;break;case"ZYX":this._x=h*u*d-l*f*x,this._y=l*f*d+h*u*x,this._z=l*u*x-h*f*d,this._w=l*u*d+h*f*x;break;case"YZX":this._x=h*u*d+l*f*x,this._y=l*f*d+h*u*x,this._z=l*u*x-h*f*d,this._w=l*u*d-h*f*x;break;case"XZY":this._x=h*u*d-l*f*x,this._y=l*f*d-h*u*x,this._z=l*u*x+h*f*d,this._w=l*u*d+h*f*x;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},td=class td{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};td.prototype.isVector3=!0;var N=td,Hh=new N,jp=new Ln,nd=class nd{constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],x=i[8],y=s[0],m=s[3],g=s[6],v=s[1],T=s[4],S=s[7],A=s[2],E=s[5],p=s[8];return r[0]=o*y+a*v+c*A,r[3]=o*m+a*T+c*E,r[6]=o*g+a*S+c*p,r[1]=l*y+u*v+d*A,r[4]=l*m+u*T+d*E,r[7]=l*g+u*S+d*p,r[2]=h*y+f*v+x*A,r[5]=h*m+f*T+x*E,r[8]=h*g+f*S+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,x=t*d+i*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*l-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=h*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nd.prototype.isMatrix3=!0;var pt=nd,Vh=new pt,Qp=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),em=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function __(){let n={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jo]:{primaries:e,whitePoint:i,transfer:Qo,toXYZ:Qp,fromXYZ:em,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:It,toXYZ:Qp,fromXYZ:em,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var Tt=__();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=ea("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v_=0,Xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var M_=0,kh=new N,wn=class n extends Pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=Tn,o=$s,a=xi,c=Dn,l=n.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=Ts(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Uf;wn.DEFAULT_ANISOTROPY=1;var id=class id{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],x=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,S=(f+1)/2,A=(g+1)/2,E=(u+h)/4,p=(d+y)/4,_=(x+m)/4;return T>S&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=p/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=_/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-x)*(m-x)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};id.prototype.isVector4=!0;var Ot=id,gc=class extends Pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends gc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},na=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zc=class zc{constructor(e,t,i,s,r,o,a,c,l,u,d,h,f,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,h,f,x,y,m)}set(e,t,i,s,r,o,a,c,l,u,d,h,f,x,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+x*l,t[5]=h-y*l,t[9]=-a*c,t[2]=y-h*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,x=l*u,y=l*d;t[0]=h+y*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=y+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,x=l*u,y=l*d;t[0]=h-y*a,t[4]=-o*d,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=x*l-f,t[8]=h*l+y,t[1]=c*d,t[5]=y*l+h,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=y-h*d,t[8]=x*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+x,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*c,f=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+y,t[5]=o*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S_,e,b_)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),hs.crossVectors(i,Un),hs.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),hs.crossVectors(i,Un)),hs.normalize(),Sl.crossVectors(Un,hs),s[0]=hs.x,s[4]=Sl.x,s[8]=Un.x,s[1]=hs.y,s[5]=Sl.y,s[9]=Un.y,s[2]=hs.z,s[6]=Sl.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],x=i[2],y=i[6],m=i[10],g=i[14],v=i[3],T=i[7],S=i[11],A=i[15],E=s[0],p=s[4],_=s[8],D=s[12],C=s[1],R=s[5],I=s[9],L=s[13],B=s[2],V=s[6],q=s[10],z=s[14],$=s[3],X=s[7],se=s[11],Se=s[15];return r[0]=o*E+a*C+c*B+l*$,r[4]=o*p+a*R+c*V+l*X,r[8]=o*_+a*I+c*q+l*se,r[12]=o*D+a*L+c*z+l*Se,r[1]=u*E+d*C+h*B+f*$,r[5]=u*p+d*R+h*V+f*X,r[9]=u*_+d*I+h*q+f*se,r[13]=u*D+d*L+h*z+f*Se,r[2]=x*E+y*C+m*B+g*$,r[6]=x*p+y*R+m*V+g*X,r[10]=x*_+y*I+m*q+g*se,r[14]=x*D+y*L+m*z+g*Se,r[3]=v*E+T*C+S*B+A*$,r[7]=v*p+T*R+S*V+A*X,r[11]=v*_+T*I+S*q+A*se,r[15]=v*D+T*L+S*z+A*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],x=e[3],y=e[7],m=e[11],g=e[15],v=c*f-l*h,T=a*f-l*d,S=a*h-c*d,A=o*f-l*u,E=o*h-c*u,p=o*d-a*u;return t*(y*v-m*T+g*S)-i*(x*v-m*A+g*E)+s*(x*T-y*A+g*p)-r*(x*S-y*E+m*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],x=e[12],y=e[13],m=e[14],g=e[15],v=t*a-i*o,T=t*c-s*o,S=t*l-r*o,A=i*c-s*a,E=i*l-r*a,p=s*l-r*c,_=u*y-d*x,D=u*m-h*x,C=u*g-f*x,R=d*m-h*y,I=d*g-f*y,L=h*g-f*m,B=v*L-T*I+S*R+A*C-E*D+p*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(a*L-c*I+l*R)*V,e[1]=(s*I-i*L-r*R)*V,e[2]=(y*p-m*E+g*A)*V,e[3]=(h*E-d*p-f*A)*V,e[4]=(c*C-o*L-l*D)*V,e[5]=(t*L-s*C+r*D)*V,e[6]=(m*S-x*p-g*T)*V,e[7]=(u*p-h*S+f*T)*V,e[8]=(o*I-a*C+l*_)*V,e[9]=(i*C-t*I-r*_)*V,e[10]=(x*E-y*S+g*v)*V,e[11]=(d*S-u*E-f*v)*V,e[12]=(a*D-o*R-c*_)*V,e[13]=(t*R-i*D+s*_)*V,e[14]=(y*T-x*A-m*v)*V,e[15]=(u*A-d*T+h*v)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,x=r*d,y=o*u,m=o*d,g=a*d,v=c*l,T=c*u,S=c*d,A=i.x,E=i.y,p=i.z;return s[0]=(1-(y+g))*A,s[1]=(f+S)*A,s[2]=(x-T)*A,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(h+g))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(x+T)*p,s[9]=(m-v)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Er.set(s[0],s[1],s[2]).length(),a=Er.set(s[4],s[5],s[6]).length(),c=Er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let l=1/o,u=1/a,d=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=$n,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===$n)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Gr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=$n,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===$n)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Gr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};zc.prototype.isMatrix4=!0;var Ct=zc,Er=new N,li=new Ct,S_=new N(0,0,0),b_=new N(1,1,1),hs=new N,Sl=new N,Un=new N,tm=new Ct,nm=new Ln,jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nm.setFromEuler(this),this.setFromQuaternion(nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E_=0,im=new N,Tr=new Ln,qi=new Ct,bl=new N,Bo=new N,T_=new N,w_=new Ln,sm=new N(1,0,0),rm=new N(0,1,0),om=new N(0,0,1),am={type:"added"},A_={type:"removed"},wr={type:"childadded",child:null},Gh={type:"childremoved",child:null},Wh=!0,Xh=!0,ln=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new jn,i=new Ln,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new pt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(sm,e)}rotateY(e){return this.rotateOnAxis(rm,e)}rotateZ(e){return this.rotateOnAxis(om,e)}translateOnAxis(e,t){return im.copy(e).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sm,e)}translateY(e){return this.translateOnAxis(rm,e)}translateZ(e){return this.translateOnAxis(om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bl.copy(e):bl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Bo,bl,this.up):qi.lookAt(bl,Bo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(qi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(am),wr.child=e,this.dispatchEvent(wr),wr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A_),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(am),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,T_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,w_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=e}};ln.DEFAULT_UP=new N(0,1,0);var lt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},R_={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&h>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var dt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=y_(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=qh(o,r,e+1/3),this.g=qh(o,r,e),this.b=qh(o,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=S0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Tt.workingToColorSpace(xn.copy(this),e),Math.round(vt(xn.r*255,0,255))*65536+Math.round(vt(xn.g*255,0,255))*256+Math.round(vt(xn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Vt){Tt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Bs),ci.s===0&&(ci.h=Bs.h),Bs.s===0&&(Bs.h=ci.h);let i=Bh(ci.h,Bs.h,t),s=Bh(ci.s,Bs.s,t),r=Bh(ci.l,Bs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new dt;dt.NAMES=S0;var Gs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new N,Yi=new N,Yh=new N,Zi=new N,Ar=new N,Rr=new N,lm=new N,Zh=new N,Kh=new N,$h=new N,Jh=new Ot,jh=new Ot,Qh=new Ot,Yr=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ui.subVectors(s,t),Yi.subVectors(i,t),Yh.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Yi),c=ui.dot(Yh),l=Yi.dot(Yi),u=Yi.dot(Yh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zi.x),c.addScaledVector(o,Zi.y),c.addScaledVector(a,Zi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Jh.setScalar(0),jh.setScalar(0),Qh.setScalar(0),Jh.fromBufferAttribute(e,t),jh.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(jh,r.y),o.addScaledVector(Qh,r.z),o}static isFrontFacing(e,t,i,s){return ui.subVectors(i,t),Yi.subVectors(e,t),ui.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ui.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Rr.subVectors(r,i),Zh.subVectors(e,i);let c=Ar.dot(Zh),l=Rr.dot(Zh);if(c<=0&&l<=0)return t.copy(i);Kh.subVectors(e,s);let u=Ar.dot(Kh),d=Rr.dot(Kh);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Ar,o);$h.subVectors(e,r);let f=Ar.dot($h),x=Rr.dot($h);if(x>=0&&f<=x)return t.copy(r);let y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(Rr,a);let m=u*x-f*d;if(m<=0&&d-u>=0&&f-x>=0)return lm.subVectors(r,s),a=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(lm,a);let g=1/(m+y+h);return o=y*g,a=h*g,t.copy(i).addScaledVector(Ar,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ho),Tl.subVectors(this.max,Ho),Cr.subVectors(e.a,Ho),Pr.subVectors(e.b,Ho),Ir.subVectors(e.c,Ho),!ef(C_,Cr,Pr,Ir,Tl)))return!1;fs.subVectors(Pr,Cr),ds.subVectors(Ir,Pr),Hs.subVectors(Cr,Ir);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Hs.z,Hs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Hs.z,0,-Hs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Hs.y,Hs.x,0];return ef(t,Cr,Pr,Ir,Tl)?(wl.crossVectors(fs,ds),t=[wl.x,wl.y,wl.z],ef(t,Cr,Pr,Ir,Tl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new N,new N,new N,new N,new N,new N,new N,new N],hi=new N,El=new Ii,Cr=new N,Pr=new N,Ir=new N,fs=new N,ds=new N,Hs=new N,Ho=new N,Tl=new N,wl=new N,Vs=new N,C_=[1,0,0,0,1,0,0,0,1];function ef(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vs.fromArray(n,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=e.dot(Vs),l=t.dot(Vs),u=i.dot(Vs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var tn=new N,Al=new Le,P_=0,Zt=class extends Pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yf,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):v0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):M0(e,this.array)}};var sa=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},I_=new Ii,Vo=new N,tf=new N,Li=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):I_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);let t=Vo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Vo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(tf)),this.expandByPoint(Vo.copy(e.center).sub(tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},L_=0,Kn=new Ct,nf=new ln,Lr=new N,On=new Ii,zo=new Ii,Ti=new N,Rl=new N,Cl=new N,Dt=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m_(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return nf.lookAt(e),nf.updateMatrix(),this.applyMatrix4(nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Rl.addVectors(this.boundingBox.min,On.min),Cl.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Rl),this.boundingBox.expandByPoint(Cl)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rl.addVectors(On.min,zo.min),Cl.addVectors(On.max,zo.max),On.expandByPoint(Rl),On.expandByPoint(Cl)):(On.expandByPoint(zo.min),On.expandByPoint(zo.max))}On.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ti));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ti.fromBufferAttribute(a,l),c&&(Lr.fromBufferAttribute(e,l),Ti.add(Lr)),s=Math.max(s,i.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new N,c[D]=new N;let u=new N,d=new N,h=new N,f=new Le,x=new Le,y=new Le,m=new N,g=new N;function v(D,C,R){l[D]=l[C]=l[R]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,R),f.fromBufferAttribute(r,D),x.fromBufferAttribute(r,C),y.fromBufferAttribute(r,R),d.sub(u),h.sub(u),x.sub(f),y.sub(f);let I=1/(x.x*y.y-y.x*x.y);isFinite(I)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-x.y).multiplyScalar(I),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(I),a[D].add(m),a[C].add(m),a[R].add(m),c[D].add(g),c[C].add(g),c[R].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,C=T.length;D<C;++D){let R=T[D],I=R.start,L=R.count;for(let B=I,V=Math.min(e.count,I+L);B<V;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new N,A=new N,E=new N,p=new N;function _(D){E.fromBufferAttribute(s,D),p.copy(E);let C=a[D];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),A.crossVectors(p,C);let I=A.dot(c[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,C=i.count;D<C;++D)l[D]&&_(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,d=new N;if(e)for(let h=0,f=e.count;h<f;h+=3){let x=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let g=0;g<u;g++)h[x++]=l[f++]}return new Zt(h,u,d)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yf,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function cm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var En=new N,oa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ru(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):v0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):M0(e,this.data.array)}},sf=new N,D_=new N,N_=new pt,fi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sf.subVectors(i,t).cross(D_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(sf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||N_.getNormalMatrix(e),s=this.coplanarPoint(sf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},F_=0,Qn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=io,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=Cf,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends Qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dr,ko=new N,Nr=new N,Fr=new N,Ur=new Le,Go=new Le,b0=new Ct,Pl=new N,Wo=new N,Il=new N,um=new Le,rf=new Le,hm=new Le,zt=class extends ln{constructor(e=new Wt){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yc(t,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new oa(i,3,0,!1)),Dr.setAttribute("uv",new oa(i,2,3,!1))}this.geometry=Dr,this.material=e,this.center=new Le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),b0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Fr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ll(Pl.set(-.5,-.5,0),Fr,o,Nr,s,r),Ll(Wo.set(.5,-.5,0),Fr,o,Nr,s,r),Ll(Il.set(.5,.5,0),Fr,o,Nr,s,r),um.set(0,0),rf.set(1,0),hm.set(1,1);let a=e.ray.intersectTriangle(Pl,Wo,Il,!1,ko);if(a===null&&(Ll(Wo.set(-.5,.5,0),Fr,o,Nr,s,r),rf.set(0,1),a=e.ray.intersectTriangle(Pl,Il,Wo,!1,ko),a===null))return;let c=e.ray.origin.distanceTo(ko);c<e.near||c>e.far||t.push({distance:c,point:ko.clone(),uv:Yr.getInterpolation(ko,Pl,Wo,Il,um,rf,hm,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ll(n,e,t,i,s,r){Ur.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Go.x=r*Ur.x-s*Ur.y,Go.y=s*Ur.x+r*Ur.y):Go.copy(Ur),n.copy(e),n.x+=Go.x,n.y+=Go.y,n.applyMatrix4(b0)}var $i=new N,of=new N,Dl=new N,Nl=new N,Zr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){of.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Nl.copy(this.origin).sub(of);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dl),a=Nl.dot(this.direction),c=-Nl.dot(Dl),l=Nl.lengthSq(),u=Math.abs(1-o*o),d,h,f,x;if(u>0)if(d=o*c-a,h=o*a-c,x=r*u,d>=0)if(h>=-x)if(h<=x){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-x?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=x?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(of).addScaledVector(Dl,h),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,x=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=i.x-o.x,v=i.y-o.y,T=i.z-o.z,S=Math.abs(c),A=Math.abs(l),E=Math.abs(u),p,_,D,C,R,I,L,B,V,q,z,$;if(S>=A&&S>=E?(D=c,I=d,V=x,$=g,c>=0?(p=l,_=u,C=h,R=f,L=y,B=m,q=v,z=T):(p=u,_=l,C=f,R=h,L=m,B=y,q=T,z=v)):A>=E?(D=l,I=h,V=y,$=v,l>=0?(p=u,_=c,C=f,R=d,L=m,B=x,q=T,z=g):(p=c,_=u,C=d,R=f,L=x,B=m,q=g,z=T)):(D=u,I=f,V=m,$=T,u>=0?(p=c,_=l,C=d,R=h,L=x,B=y,q=g,z=v):(p=l,_=c,C=h,R=d,L=y,B=x,q=v,z=g)),D===0)return null;let X=p/D,se=_/D,Se=1/D,Fe=C-X*I,Je=R-se*I,oe=L-X*V,Me=B-se*V,J=q-X*$,he=z-se*$,O=J*Me-he*oe,ne=Fe*he-Je*J,Pe=oe*Je-Me*Fe;if(s){if(O<0||ne<0||Pe<0)return null}else if((O<0||ne<0||Pe<0)&&(O>0||ne>0||Pe>0))return null;let pe=O+ne+Pe;if(pe===0)return null;let De=Se*(O*I+ne*V+Pe*$);return(pe>0?De<0:De>0)?null:this.at(De/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fm=new Ct,zs=new Zr,Fl=new Li,dm=new N,Ul=new N,Ol=new N,Bl=new N,pm=new N,mm=new N,gm=new N,Hl=new Le,Vl=new Le,zl=new Le,af=new Ot,kl=new Ot,xm=new N,Gl=new N,j=class extends ln{constructor(e=new Dt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){kl.setScalar(0);for(let l=0,u=o.length;l<u;l++){let d=c[l];d!==0&&(af.fromBufferAttribute(o[l],t),a?kl.addScaledVector(af,d):kl.addScaledVector(af.sub(i),d))}i.add(kl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Fl.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Fl,dm)===null||zs.origin.distanceToSquared(dm)>(e.far-e.near)**2))&&(fm.copy(r).invert(),zs.copy(e.ray).applyMatrix4(fm),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let m=h[x],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,A=T;S<A;S+=3){let E=a.getX(S),p=a.getX(S+1),_=a.getX(S+2);s=Wl(this,g,e,i,l,u,d,E,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=x,g=y;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Wl(this,o,e,i,l,u,d,v,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let m=h[x],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,A=T;S<A;S+=3){let E=S,p=S+1,_=S+2;s=Wl(this,g,e,i,l,u,d,E,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=x,g=y;m<g;m+=3){let v=m,T=m+1,S=m+2;s=Wl(this,o,e,i,l,u,d,v,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function U_(n,e,t,i,s,r,o,a){let c;if(e.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ss,a),c===null)return null;Gl.copy(a),Gl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Gl);return l<t.near||l>t.far?null:{distance:l,point:Gl.clone(),object:n}}function Wl(n,e,t,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,Ul),n.getVertexAttribute("position",c,Ol),n.getVertexAttribute("position",l,Bl);let u=U_(n,e,t,i,Ul,Ol,Bl,xm);if(u){let d=new N;Yr.getBarycoord(xm,Ul,Ol,Bl,d),s&&(n.getVertexAttribute("uv",a,Hl),n.getVertexAttribute("uv",c,Vl),n.getVertexAttribute("uv",l,zl),u.uv=new Le().addScaledVector(Hl,d.x).addScaledVector(Vl,d.y).addScaledVector(zl,d.z)),r&&(n.getVertexAttribute("uv1",a,Hl),n.getVertexAttribute("uv1",c,Vl),n.getVertexAttribute("uv1",l,zl),u.uv1=new Le().addScaledVector(Hl,d.x).addScaledVector(Vl,d.y).addScaledVector(zl,d.z)),o&&(n.getVertexAttribute("normal",a,pm),n.getVertexAttribute("normal",c,mm),n.getVertexAttribute("normal",l,gm),u.normal=new N().addScaledVector(pm,d.x).addScaledVector(mm,d.y).addScaledVector(gm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new N,materialIndex:0};Yr.getNormal(Ul,Ol,Bl,h.normal),u.face=h,u.barycoord=d}return u}var aa=class extends wn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Kt,u=Kt,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var la=class extends Zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ct,ym=new Ct,Xl=[],_m=new Ii,O_=new Ct,Xo=new j,qo=new Li,ca=class extends j{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,O_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),_m.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(_m)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),qo.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(i),e.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),ym.multiplyMatrices(i,Or),Xo.matrixWorld=ym,Xo.raycast(e,Xl);for(let o=0,a=Xl.length;o<a;o++){let c=Xl[o];c.instanceId=r,c.object=this,t.push(c)}Xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,Yc,Gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new Li,B_=new Le(.5,.5),ql=new N,ms=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],x=r[8],y=r[9],m=r[10],g=r[11],v=r[12],T=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,g-x,A-v).normalize(),s[1].setComponents(l+o,f+u,g+x,A+v).normalize(),s[2].setComponents(l+a,f+d,g+y,A+T).normalize(),s[3].setComponents(l-a,f-d,g-y,A-T).normalize(),i)s[4].setComponents(c,h,m,S).normalize(),s[5].setComponents(l-c,f-h,g-m,A-S).normalize();else if(s[4].setComponents(l-c,f-h,g-m,A-S).normalize(),t===$n)s[5].setComponents(l+c,f+h,g+m,A+S).normalize();else if(t===Gr)s[5].setComponents(c,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=B_.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ql.x=s.normal.x>0?e.max.x:e.min.x,ql.y=s.normal.y>0?e.max.y:e.min.y,ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vm=new Ct,_c=class n{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ms),i[s].setFromProjectionMatrix(vm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var gs=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new N,Mc=new N,Mm=new Ct,Yo=new Zr,Yl=new Li,lf=new N,Sm=new N,Ws=class extends ln{constructor(e=new Dt,t=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vc.fromBufferAttribute(t,s-1),Mc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vc.distanceTo(Mc);e.setAttribute("lineDistance",new Mt(i,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;Mm.copy(s).invert(),Yo.copy(e.ray).applyMatrix4(Mm);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=f,m=x-1;y<m;y+=l){let g=u.getX(y),v=u.getX(y+1),T=Zl(this,e,Yo,c,g,v,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(x-1),m=u.getX(f),g=Zl(this,e,Yo,c,y,m,x-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let y=f,m=x-1;y<m;y+=l){let g=Zl(this,e,Yo,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Zl(this,e,Yo,c,x-1,f,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(vc.fromBufferAttribute(a,s),Mc.fromBufferAttribute(a,r),t.distanceSqToSegment(vc,Mc,lf,Sm)>i)return;lf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(lf);if(!(l<e.near||l>e.far))return{distance:l,point:Sm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var xs=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bm=new Ct,xf=new Zr,Kl=new Li,$l=new N,Xs=class extends ln{constructor(e=new Dt,t=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,e.ray.intersectsSphere(Kl)===!1)return;bm.copy(s).invert(),xf.copy(e.ray).applyMatrix4(bm);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=h,y=f;x<y;x++){let m=l.getX(x);$l.fromBufferAttribute(d,m),Em($l,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=h,y=f;x<y;x++)$l.fromBufferAttribute(d,x),Em($l,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Em(n,e,t,i,s,r,o){let a=xf.distanceSqToPoint(n);if(a<t){let c=new N;xf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends wn{constructor(e=[],t=es,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vn=class extends wn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends wn{constructor(e,t,i=mi,s,r,o,a=Kt,c=Kt,l,u=Ci,d=1){if(u!==Ci&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends ji{constructor(e,t=mi,i=es,s,r,o=Kt,a=Kt,c,l=Ci){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function x(y,m,g,v,T,S,A,E,p,_,D){let C=S/p,R=A/_,I=S/2,L=A/2,B=E/2,V=p+1,q=_+1,z=0,$=0,X=new N;for(let se=0;se<q;se++){let Se=se*R-L;for(let Fe=0;Fe<V;Fe++){let Je=Fe*C-I;X[y]=Je*v,X[m]=Se*T,X[g]=B,l.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[g]=E>0?1:-1,u.push(X.x,X.y,X.z),d.push(Fe/p),d.push(1-se/_),z+=1}}for(let se=0;se<_;se++)for(let Se=0;Se<p;Se++){let Fe=h+Se+V*se,Je=h+Se+V*(se+1),oe=h+(Se+1)+V*(se+1),Me=h+(Se+1)+V*se;c.push(Fe,Je,Me),c.push(Je,oe,Me),$+=6}a.addGroup(f,$,D),f+=$,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var di=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new Le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Et=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],x=0,y=[],m=i/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function v(){let S=new N,A=new N,E=0,p=(t-e)/i;for(let _=0;_<=r;_++){let D=[],C=_/r,R=C*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,B=L*c+a,V=Math.sin(B),q=Math.cos(B);A.x=R*V,A.y=-C*i+m,A.z=R*q,d.push(A.x,A.y,A.z),S.set(V,p,q).normalize(),h.push(S.x,S.y,S.z),f.push(L,1-C),D.push(x++)}y.push(D)}for(let _=0;_<s;_++)for(let D=0;D<r;D++){let C=y[D][_],R=y[D+1][_],I=y[D+1][_+1],L=y[D][_+1];(e>0||D!==0)&&(u.push(C,R,L),E+=3),(t>0||D!==r-1)&&(u.push(R,I,L),E+=3)}l.addGroup(g,E,0),g+=E}function T(S){let A=x,E=new Le,p=new N,_=0,D=S===!0?e:t,C=S===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),x++;let R=x;for(let I=0;I<=s;I++){let B=I/s*c+a,V=Math.cos(B),q=Math.sin(B);p.x=D*q,p.y=m*C,p.z=D*V,d.push(p.x,p.y,p.z),h.push(0,C,0),E.x=V*.5+.5,E.y=q*.5*C+.5,f.push(E.x,E.y),x++}for(let I=0;I<s;I++){let L=A+I,B=R+I;S===!0?u.push(B,B+1,L):u.push(B+1,B,L),_+=3}l.addGroup(g,_,S===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qi=class n extends Et{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},da=class n extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new N,S=new N,A=new N;for(let E=0;E<t.length;E+=3)f(t[E+0],T),f(t[E+1],S),f(t[E+2],A),c(T,S,A,v)}function c(v,T,S,A){let E=A+1,p=[];for(let _=0;_<=E;_++){p[_]=[];let D=v.clone().lerp(S,_/E),C=T.clone().lerp(S,_/E),R=E-_;for(let I=0;I<=R;I++)I===0&&_===E?p[_][I]=D:p[_][I]=D.clone().lerp(C,I/R)}for(let _=0;_<E;_++)for(let D=0;D<2*(E-_)-1;D++){let C=Math.floor(D/2);D%2===0?(h(p[_][C+1]),h(p[_+1][C]),h(p[_][C])):(h(p[_][C+1]),h(p[_+1][C+1]),h(p[_+1][C]))}}function l(v){let T=new N;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(v),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){let v=new N;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let S=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(S,1-A)}x(),d()}function d(){for(let v=0;v<o.length;v+=6){let T=o[v+0],S=o[v+2],A=o[v+4],E=Math.max(T,S,A),p=Math.min(T,S,A);E>.9&&p<.1&&(T<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,T){let S=v*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function x(){let v=new N,T=new N,S=new N,A=new N,E=new Le,p=new Le,_=new Le;for(let D=0,C=0;D<r.length;D+=9,C+=6){v.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),E.set(o[C+0],o[C+1]),p.set(o[C+2],o[C+3]),_.set(o[C+4],o[C+5]),A.copy(v).add(T).add(S).divideScalar(3);let R=m(A);y(E,C+0,v,R),y(p,C+2,T,R),y(_,C+4,S,R)}}function y(v,T,S,A){A<0&&v.x===1&&(o[T]=v.x-1),S.x===0&&S.z===0&&(o[T]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},pa=class n extends da{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Le:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],o=[],a=new N,c=new Ct;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends Kr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Tm=new N,wm=new N,cf=new Kf,uf=new Kf,hf=new Kf,$r=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(wm.subVectors(s[0],s[1]).add(s[0]),l=wm);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Tm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Tm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),cf.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,x,y,m),uf.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,x,y,m),hf.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(cf.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),uf.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),hf.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(cf.calc(c),uf.calc(c),hf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Am(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function H_(n,e){let t=1-n;return t*t*e}function V_(n,e){return 2*(1-n)*n*e}function z_(n,e){return n*n*e}function Ko(n,e,t,i){return H_(n,e)+V_(n,t)+z_(n,i)}function k_(n,e){let t=1-n;return t*t*t*e}function G_(n,e){let t=1-n;return 3*t*t*n*e}function W_(n,e){return 3*(1-n)*n*n*e}function X_(n,e){return n*n*n*e}function $o(n,e,t,i,s){return k_(n,e)+G_(n,t)+W_(n,i)+X_(n,s)}var ma=class extends zn{constructor(e=new Le,t=new Le,i=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($o(e,s.x,r.x,o.x,a.x),$o(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends zn{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($o(e,s.x,r.x,o.x,a.x),$o(e,s.y,r.y,o.y,a.y),$o(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends zn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends zn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends zn{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ko(e,s.x,r.x,o.x),Ko(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends zn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ko(e,s.x,r.x,o.x),Ko(e,s.y,r.y,o.y),Ko(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Am(a,c.x,l.x,u.x,d.x),Am(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:$r,CubicBezierCurve:ma,CubicBezierCurve3:bc,EllipseCurve:Kr,LineCurve:ga,LineCurve3:Ec,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ya,SplineCurve:_a}),wc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},va=class extends wc{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ga(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xa(this.currentPoint.clone(),new Le(e,t),new Le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ma(this.currentPoint.clone(),new Le(e,t),new Le(i,s),new Le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Kr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ei=class extends va{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new va().fromJSON(s))}return this}};function q_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=E0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=J_(n,e,r,t)),n.length>80*t){a=n[0],c=n[1];let u=a,d=c;for(let h=t;h<s;h+=t){let f=n[h],x=n[h+1];f<a&&(a=f),x<c&&(c=x),f>u&&(u=f),x>d&&(d=x)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return Ma(r,o,t,a,c,l,0),o}function E0(n,e,t,i,s){let r;if(s===lv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Rm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Rm(o/i|0,n[o],n[o+1],r);return r&&Jr(r,r.next)&&(ba(r),r=r.next),r}function qs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jr(t,t.next)||Yt(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ma(n,e,t,i,s,r,o){if(!n)return;!o&&r&&nv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Z_(n,i,s,r):Y_(n)){e.push(c.i,n.i,l.i),ba(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=K_(qs(n),e),Ma(n,e,t,i,s,r,2)):o===2&&$_(n,e,t,i,s,r):Ma(qs(n),e,t,i,s,r,1);break}}}function Y_(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),d=Math.min(a,c,l),h=Math.max(s,r,o),f=Math.max(a,c,l),x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=d&&x.y<=f&&Zo(s,a,r,c,o,l,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Z_(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,c,l),x=Math.min(u,d,h),y=Math.max(a,c,l),m=Math.max(u,d,h),g=yf(f,x,e,t,i),v=yf(y,m,e,t,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=g&&S&&S.z<=v;){if(T.x>=f&&T.x<=y&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&Zo(a,u,c,d,l,h,T.x,T.y)&&Yt(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=y&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&Zo(a,u,c,d,l,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=y&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&Zo(a,u,c,d,l,h,T.x,T.y)&&Yt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=y&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&Zo(a,u,c,d,l,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function K_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Jr(i,s)&&w0(i,t,t.next,s)&&Sa(i,s)&&Sa(s,i)&&(e.push(i.i,t.i,s.i),ba(t),ba(t.next),t=n=s),t=t.next}while(t!==n);return qs(t)}function $_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rv(o,a)){let c=A0(o,a);o=qs(o,o.next),c=qs(c,c.next),Ma(o,e,t,i,s,r,0),Ma(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function J_(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=E0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(sv(l))}s.sort(j_);for(let r=0;r<s.length;r++)t=Q_(s[r],t);return t}function j_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Q_(n,e){let t=ev(n,e);if(!t)return e;let i=A0(t,n);return qs(i,i.next),qs(t,t.next)}function ev(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Jr(n,t))return t;do{if(Jr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&T0(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Sa(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&tv(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function tv(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function nv(n,e,t,i){let s=n;do s.z===0&&(s.z=yf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,iv(s)}function iv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function yf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function T0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Zo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&T0(n,e,t,i,s,r,o,a)}function rv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ov(n,e)&&(Sa(n,e)&&Sa(e,n)&&av(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||Jr(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jr(n,e){return n.x===e.x&&n.y===e.y}function w0(n,e,t,i){let s=jl(Yt(n,e,t)),r=jl(Yt(n,e,i)),o=jl(Yt(t,i,n)),a=jl(Yt(t,i,e));return!!(s!==r&&o!==a||s===0&&Jl(n,t,e)||r===0&&Jl(n,i,e)||o===0&&Jl(t,n,i)||a===0&&Jl(t,e,i))}function Jl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jl(n){return n>0?1:n<0?-1:0}function ov(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&w0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Sa(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function av(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function A0(n,e){let t=_f(n.i,n.x,n.y),i=_f(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Rm(n,e,t,i){let s=_f(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _f(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var vf=class{static triangulate(e,t,i=2){return q_(e,t,i)}},Ri=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Cm(e),Pm(i,e);let o=e.length;t.forEach(Cm);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Pm(i,t[c]);let a=vf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Cm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Pm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var pi=class n extends Dt{constructor(e=new ei([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:cv,T,S=!1,A,E,p,_;if(g){T=g.getSpacedPoints(u),S=!0,h=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,ie),E=new N,p=new N,_=new N}h||(m=0,f=0,x=0,y=0);let D=a.extractPoints(l),C=D.shape,R=D.holes;!Ri.isClockWise(C)&&(C=C.reverse());for(let ie=0,me=R.length;ie<me;ie++){let fe=R[ie];Ri.isClockWise(fe)&&(R[ie]=fe.reverse())}function L(ie){let fe=10000000000000001e-36,le=ie[0];for(let ae=1;ae<=ie.length;ae++){let P=ae%ie.length,ue=ie[P],de=ue.x-le.x,Oe=ue.y-le.y,we=de*de+Oe*Oe,F=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(le.x),Math.abs(le.y)),Ve=fe*F*F;if(we<=Ve){ie.splice(P,1),ae--;continue}le=ue}}L(C),R.forEach(L);let B=R.length,V=C;for(let ie=0;ie<B;ie++){let me=R[ie];C=C.concat(me)}function q(ie,me,fe){return me||ut("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(me,fe)}let z=C.length;function $(ie,me,fe){let le,ae,P,ue=ie.x-me.x,de=ie.y-me.y,Oe=fe.x-ie.x,we=fe.y-ie.y,F=ue*ue+de*de,Ve=ue*we-de*Oe;if(Math.abs(Ve)>Number.EPSILON){let Re=Math.sqrt(F),Ye=Math.sqrt(Oe*Oe+we*we),ye=me.x-de/Re,tt=me.y+ue/Re,We=fe.x-we/Ye,Ee=fe.y+Oe/Ye,w=((We-ye)*we-(Ee-tt)*Oe)/(ue*we-de*Oe);le=ye+ue*w-ie.x,ae=tt+de*w-ie.y;let b=le*le+ae*ae;if(b<=2)return new Le(le,ae);P=Math.sqrt(b/2)}else{let Re=!1;ue>Number.EPSILON?Oe>Number.EPSILON&&(Re=!0):ue<-Number.EPSILON?Oe<-Number.EPSILON&&(Re=!0):Math.sign(de)===Math.sign(we)&&(Re=!0),Re?(le=-de,ae=ue,P=Math.sqrt(F)):(le=ue,ae=de,P=Math.sqrt(F/2))}return new Le(le/P,ae/P)}let X=[];for(let ie=0,me=V.length,fe=me-1,le=ie+1;ie<me;ie++,fe++,le++)fe===me&&(fe=0),le===me&&(le=0),X[ie]=$(V[ie],V[fe],V[le]);let se=[],Se,Fe=X.concat();for(let ie=0,me=B;ie<me;ie++){let fe=R[ie];Se=[];for(let le=0,ae=fe.length,P=ae-1,ue=le+1;le<ae;le++,P++,ue++)P===ae&&(P=0),ue===ae&&(ue=0),Se[le]=$(fe[le],fe[P],fe[ue]);se.push(Se),Fe=Fe.concat(Se)}let Je;if(m===0)Je=Ri.triangulateShape(V,R);else{let ie=[],me=[];for(let fe=0;fe<m;fe++){let le=fe/m,ae=f*Math.cos(le*Math.PI/2),P=x*Math.sin(le*Math.PI/2)+y;for(let ue=0,de=V.length;ue<de;ue++){let Oe=q(V[ue],X[ue],P);ne(Oe.x,Oe.y,-ae),le===0&&ie.push(Oe)}for(let ue=0,de=B;ue<de;ue++){let Oe=R[ue];Se=se[ue];let we=[];for(let F=0,Ve=Oe.length;F<Ve;F++){let Re=q(Oe[F],Se[F],P);ne(Re.x,Re.y,-ae),le===0&&we.push(Re)}le===0&&me.push(we)}}Je=Ri.triangulateShape(ie,me)}let oe=Je.length,Me=x+y;for(let ie=0;ie<z;ie++){let me=h?q(C[ie],Fe[ie],Me):C[ie];S?(p.copy(A.normals[0]).multiplyScalar(me.x),E.copy(A.binormals[0]).multiplyScalar(me.y),_.copy(T[0]).add(p).add(E),ne(_.x,_.y,_.z)):ne(me.x,me.y,0)}for(let ie=1;ie<=u;ie++)for(let me=0;me<z;me++){let fe=h?q(C[me],Fe[me],Me):C[me];S?(p.copy(A.normals[ie]).multiplyScalar(fe.x),E.copy(A.binormals[ie]).multiplyScalar(fe.y),_.copy(T[ie]).add(p).add(E),ne(_.x,_.y,_.z)):ne(fe.x,fe.y,d/u*ie)}for(let ie=m-1;ie>=0;ie--){let me=ie/m,fe=f*Math.cos(me*Math.PI/2),le=x*Math.sin(me*Math.PI/2)+y;for(let ae=0,P=V.length;ae<P;ae++){let ue=q(V[ae],X[ae],le);ne(ue.x,ue.y,d+fe)}for(let ae=0,P=R.length;ae<P;ae++){let ue=R[ae];Se=se[ae];for(let de=0,Oe=ue.length;de<Oe;de++){let we=q(ue[de],Se[de],le);S?ne(we.x,we.y+T[u-1].y,T[u-1].x+fe):ne(we.x,we.y,d+fe)}}}J(),he();function J(){let ie=s.length/3;if(h){let me=0,fe=z*me;for(let le=0;le<oe;le++){let ae=Je[le];Pe(ae[2]+fe,ae[1]+fe,ae[0]+fe)}me=u+m*2,fe=z*me;for(let le=0;le<oe;le++){let ae=Je[le];Pe(ae[0]+fe,ae[1]+fe,ae[2]+fe)}}else{for(let me=0;me<oe;me++){let fe=Je[me];Pe(fe[2],fe[1],fe[0])}for(let me=0;me<oe;me++){let fe=Je[me];Pe(fe[0]+z*u,fe[1]+z*u,fe[2]+z*u)}}i.addGroup(ie,s.length/3-ie,0)}function he(){let ie=s.length/3,me=0;O(V,me),me+=V.length;for(let fe=0,le=R.length;fe<le;fe++){let ae=R[fe];O(ae,me),me+=ae.length}i.addGroup(ie,s.length/3-ie,1)}function O(ie,me){let fe=ie.length;for(;--fe>=0;){let le=fe,ae=fe-1;ae<0&&(ae=ie.length-1);for(let P=0,ue=u+m*2;P<ue;P++){let de=z*P,Oe=z*(P+1),we=me+le+de,F=me+ae+de,Ve=me+ae+Oe,Re=me+le+Oe;pe(we,F,Ve,Re)}}}function ne(ie,me,fe){c.push(ie),c.push(me),c.push(fe)}function Pe(ie,me,fe){De(ie),De(me),De(fe);let le=s.length/3,ae=v.generateTopUV(i,s,le-3,le-2,le-1);qe(ae[0]),qe(ae[1]),qe(ae[2])}function pe(ie,me,fe,le){De(ie),De(me),De(le),De(me),De(fe),De(le);let ae=s.length/3,P=v.generateSideWallUV(i,s,ae-6,ae-3,ae-2,ae-1);qe(P[0]),qe(P[1]),qe(P[3]),qe(P[1]),qe(P[2]),qe(P[3])}function De(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function qe(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tc[s.type]().fromJSON(s)),new n(i,e.options)}},cv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new Le(r,o),new Le(a,c),new Le(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],x=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Le(o,1-c),new Le(l,1-d),new Le(h,1-x),new Le(y,1-g)]:[new Le(a,1-c),new Le(u,1-d),new Le(f,1-x),new Le(m,1-g)]}};function uv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ea=class n extends da{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},cn=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],x=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let T=0;T<l;T++){let S=T*d-r;x.push(S,-v,0),y.push(0,0,1),m.push(T/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let T=v+l*g,S=v+l*(g+1),A=v+1+l*(g+1),E=v+1+l*g;f.push(T,S,E),f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},jr=class n extends Dt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/s,f=new N,x=new Le;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}d+=h}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let v=g+m,T=v,S=v+i+1,A=v+i+2,E=v+1;a.push(T,S,E),a.push(S,A,E)}}this.setIndex(a),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ta=class n extends Dt{constructor(e=new ei([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function l(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,x=h.holes;Ri.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=x.length;m<g;m++){let v=x[m];Ri.isClockWise(v)===!0&&(x[m]=v.reverse())}let y=Ri.triangulateShape(f,x);for(let m=0,g=x.length;m<g;m++){let v=x[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=y.length;m<g;m++){let v=y[m],T=v[0]+d,S=v[1]+d,A=v[2]+d;i.push(T,S,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hv(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function hv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var wt=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new N,h=new N,f=[],x=[],y=[],m=[];for(let g=0;g<=i;g++){let v=[],T=g/i,S=o+T*a,A=e*Math.cos(S),E=Math.sqrt(e*e-A*A),p=0;g===0&&o===0?p=.5/t:g===i&&c===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let D=_/t,C=s+D*r;d.x=-E*Math.cos(C),d.y=A,d.z=E*Math.sin(C),x.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(D+p,1-T),v.push(l++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let T=u[g][v+1],S=u[g][v],A=u[g+1][v],E=u[g+1][v+1];(g!==0||o>0)&&f.push(T,S,E),(g!==i-1||c<Math.PI)&&f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nn=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new N,f=new N,x=new N;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),x.subVectors(f,h).normalize(),u.push(x.x,x.y,x.z),d.push(g/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,S=(s+1)*y+m;c.push(g,v,S),c.push(v,T,S)}this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var wa=class n extends Dt{constructor(e=new ya(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Le,u=new N,d=[],h=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function y(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),v(),g()}function m(T){u=e.getPointAt(T/t,u);let S=o.normals[T],A=o.binormals[T];for(let E=0;E<=s;E++){let p=E/s*Math.PI*2,_=Math.sin(p),D=-Math.cos(p);c.x=D*S.x+_*A.x,c.y=D*S.y+_*A.y,c.z=D*S.z+_*A.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let A=(s+1)*(T-1)+(S-1),E=(s+1)*T+(S-1),p=(s+1)*T+S,_=(s+1)*(T-1)+S;x.push(A,E,_),x.push(E,p,_)}}function v(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)l.x=T/t,l.y=S/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Im(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Im(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function Im(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $f(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var R0={clone:js,merge:_n},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new dt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ac=class extends Di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ra=class extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rc=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ql(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mf:r=e,a=2*t-i;break;case gf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mf:o=e,c=2*i-t;break;case gf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),y=x*x,m=y*x,g=-h*m+2*h*y-h*x,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*x+1,T=(-1-f)*m+(1.5+f)*y+.5*x,S=f*m-f*y;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+v*o[l+A]+T*o[c+A]+S*o[d+A];return r}},Ic=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},Lc=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dc=class extends ys{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-t)/(s-t),y=1-x;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*x;return r}let h=a*2,f=e-1;for(let x=0;x!==a;++x){let y=o[l+x],m=o[c+x],g=f*h+x*2,v=d[g],T=d[g+1],S=e*h+x*2,A=u[S],E=u[S+1],p=gv(i,t,v,A,s);r[x]=C0(p,y,T,E,m)}return r}};function C0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function mv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function gv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=C0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=mv(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ql(e.settings)&&(i.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jo:t=this.InterpolantFactoryMethodDiscrete;break;case dc:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break;case df:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return df}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ql(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ql(this.settings)&&(Dm(this.settings.inTangents,e),Dm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ut("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ut("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&x_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ut("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ic,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,h=d-i,f=d+i;for(let x=0;x!==i;++x){let y=t[d+x];if(y!==t[h+x]||y!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Dm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=dc;var _s=class extends kn{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Jo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="color";var Fc=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Fc.prototype.ValueTypeName="number";var Uc=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ca=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends kn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Jo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Oc.prototype.ValueTypeName="vector";var Bc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],x=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P0=new Bc,Hc=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pa=class extends Qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ff=new Ct,Nm=new N,Fm=new N,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nm),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ff,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ec=new N,tc=new Ln,wi=new N,La=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ec,tc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new N,Um=new Le,Om=new Le,yn=class extends La{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Um,Om),t.subVectors(Om,Um)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Mf=class extends Ia{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends Qr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Da=class extends La{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sf=class extends Ia{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hr=-90,Vr=1,to=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Hr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new yn(Hr,Vr,e,t);r.layers=this.layers,this.add(r);let o=new yn(Hr,Vr,e,t);o.layers=this.layers,this.add(o);let a=new yn(Hr,Vr,e,t);a.layers=this.layers,this.add(a);let c=new yn(Hr,Vr,e,t);c.layers=this.layers,this.add(c);let l=new yn(Hr,Vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Vc=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jf="\\[\\]\\.:\\/",xv=new RegExp("["+Jf+"]","g"),jf="[^"+Jf+"]",yv="[^"+Jf.replace("\\.","")+"]",_v=/((?:WC+[\/:])*)/.source.replace("WC",jf),vv=/(WCOD+)?/.source.replace("WCOD",yv),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jf),Sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jf),bv=new RegExp("^"+_v+vv+Mv+Sv+"$"),Ev=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],bf=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(e){let t=bv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ev.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(i)||nc.includes(t.objectIndex)||nc.includes(s)||nc.includes(r)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=bf;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qw=new Float32Array(1);var sd=class sd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};sd.prototype.isMatrix2=!0;var Ef=sd;function Qf(n,e,t,i){let s=Tv(i);switch(t){case kf:return n*e;case Yc:return n*e/s.components*s.byteLength;case Zc:return n*e/s.components*s.byteLength;case Es:return n*e*2/s.components*s.byteLength;case Kc:return n*e*2/s.components*s.byteLength;case Gf:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case $c:return n*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:case eu:return Math.max(n,16)*Math.max(e,8)/4;case Jc:case Qc:return Math.max(n,8)*Math.max(e,8)/2;case tu:case nu:case su:case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case iu:case za:case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mu:case Su:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Eu:case Tu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ka:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tv(n){switch(n){case Dn:case Bf:return{byteLength:1,components:1};case so:case Hf:case gi:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case mi:case Wc:case Gn:return{byteLength:4,components:1};case Vf:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function j0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Av(n){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let d=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let x=1;x<h.length;x++){let y=h[f],m=h[x];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let x=0,y=h.length;x<y;x++){let m=h[x];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var Rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cv=`#ifdef USE_ALPHAHASH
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
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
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
#endif`,Fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uv=`#ifdef USE_BATCHING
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
#endif`,Ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,kv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jv=`#define PI 3.141592653589793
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
} // validated`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iM="gl_FragColor = linearToOutputTexel( gl_FragColor );",sM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rM=`#ifdef USE_ENVMAP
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
#endif`,oM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,aM=`#ifdef USE_ENVMAP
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
#endif`,lM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pM=`#ifdef USE_GRADIENTMAP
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
}`,mM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_M=`#ifdef USE_ANISOTROPY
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
#endif`,vM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,EM=`PhysicalMaterial material;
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
#endif`,TM=`uniform sampler2D dfgLUT;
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
}`,wM=`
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
#endif`,AM=`#if defined( RE_IndirectDiffuse )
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
#endif`,RM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,PM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,OM=`#if defined( USE_POINTS_UV )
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
#endif`,BM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zM=`#if defined( USE_MORPHCOLORS )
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
#endif`,kM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GM=`#ifdef USE_MORPHTARGETS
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
#endif`,WM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$M=`#ifdef USE_NORMALMAP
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
#endif`,JM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fS=`float getShadowMask() {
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
}`,dS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pS=`#ifdef USE_SKINNING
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
#endif`,mS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,xS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_S=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RS=`uniform sampler2D t2D;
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
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform float backgroundBlurriness;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`#include <common>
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
}`,NS=`#if DEPTH_PACKING == 3200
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
}`,FS=`#define DISTANCE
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
}`,US=`#define DISTANCE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HS=`uniform float scale;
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
}`,VS=`uniform vec3 diffuse;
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
}`,zS=`#include <common>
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
}`,kS=`uniform vec3 diffuse;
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
}`,GS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,XS=`#define MATCAP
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
}`,qS=`#define MATCAP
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
}`,YS=`#define NORMAL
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
}`,ZS=`#define NORMAL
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
}`,KS=`#define PHONG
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
}`,$S=`#define PHONG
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
}`,JS=`#define STANDARD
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
}`,jS=`#define STANDARD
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
}`,QS=`#define TOON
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
}`,eb=`#define TOON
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
}`,tb=`uniform float size;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#include <common>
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
}`,sb=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,ob=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:Rv,alphahash_pars_fragment:Cv,alphamap_fragment:Pv,alphamap_pars_fragment:Iv,alphatest_fragment:Lv,alphatest_pars_fragment:Dv,aomap_fragment:Nv,aomap_pars_fragment:Fv,batching_pars_vertex:Uv,batching_vertex:Ov,begin_vertex:Bv,beginnormal_vertex:Hv,bsdfs:Vv,iridescence_fragment:zv,bumpmap_pars_fragment:kv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:Zv,color_pars_vertex:Kv,color_vertex:$v,common:Jv,defaultnormal_vertex:jv,displacementmap_pars_vertex:Qv,displacementmap_vertex:eM,emissivemap_fragment:tM,emissivemap_pars_fragment:nM,colorspace_fragment:iM,colorspace_pars_fragment:sM,envmap_fragment:rM,envmap_common_pars_fragment:oM,envmap_pars_fragment:aM,envmap_pars_vertex:lM,envmap_physical_pars_fragment:_M,envmap_vertex:cM,fog_vertex:uM,fog_pars_vertex:hM,fog_fragment:fM,fog_pars_fragment:dM,gradientmap_pars_fragment:pM,lightmap_pars_fragment:mM,lights_lambert_fragment:gM,lights_lambert_pars_fragment:xM,lights_pars_begin:yM,lights_toon_fragment:vM,lights_toon_pars_fragment:MM,lights_phong_fragment:SM,lights_phong_pars_fragment:bM,lights_physical_fragment:EM,lights_physical_pars_fragment:TM,lights_fragment_begin:wM,lights_fragment_maps:AM,lights_fragment_end:RM,lightprobes_pars_fragment:CM,logdepthbuf_fragment:PM,logdepthbuf_pars_fragment:IM,logdepthbuf_pars_vertex:LM,logdepthbuf_vertex:DM,map_fragment:NM,map_pars_fragment:FM,map_particle_fragment:UM,map_particle_pars_fragment:OM,metalnessmap_fragment:BM,metalnessmap_pars_fragment:HM,morphinstance_vertex:VM,morphcolor_vertex:zM,morphnormal_vertex:kM,morphtarget_pars_vertex:GM,morphtarget_vertex:WM,normal_fragment_begin:XM,normal_fragment_maps:qM,normal_pars_fragment:YM,normal_pars_vertex:ZM,normal_vertex:KM,normalmap_pars_fragment:$M,clearcoat_normal_fragment_begin:JM,clearcoat_normal_fragment_maps:jM,clearcoat_pars_fragment:QM,iridescence_pars_fragment:eS,opaque_fragment:tS,packing:nS,premultiplied_alpha_fragment:iS,project_vertex:sS,dithering_fragment:rS,dithering_pars_fragment:oS,roughnessmap_fragment:aS,roughnessmap_pars_fragment:lS,shadowmap_pars_fragment:cS,shadowmap_pars_vertex:uS,shadowmap_vertex:hS,shadowmask_pars_fragment:fS,skinbase_vertex:dS,skinning_pars_vertex:pS,skinning_vertex:mS,skinnormal_vertex:gS,specularmap_fragment:xS,specularmap_pars_fragment:yS,tonemapping_fragment:_S,tonemapping_pars_fragment:vS,transmission_fragment:MS,transmission_pars_fragment:SS,uv_pars_fragment:bS,uv_pars_vertex:ES,uv_vertex:TS,worldpos_vertex:wS,background_vert:AS,background_frag:RS,backgroundCube_vert:CS,backgroundCube_frag:PS,cube_vert:IS,cube_frag:LS,depth_vert:DS,depth_frag:NS,distance_vert:FS,distance_frag:US,equirect_vert:OS,equirect_frag:BS,linedashed_vert:HS,linedashed_frag:VS,meshbasic_vert:zS,meshbasic_frag:kS,meshlambert_vert:GS,meshlambert_frag:WS,meshmatcap_vert:XS,meshmatcap_frag:qS,meshnormal_vert:YS,meshnormal_frag:ZS,meshphong_vert:KS,meshphong_frag:$S,meshphysical_vert:JS,meshphysical_frag:jS,meshtoon_vert:QS,meshtoon_frag:eb,points_vert:tb,points_frag:nb,shadow_vert:ib,shadow_frag:sb,sprite_vert:rb,sprite_frag:ob},qa=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Zs});r.uniforms.tEquirect.value=t;let o=new j(s,r),a=t.minFilter;return t.minFilter===$s&&(t.minFilter=Tn),new to(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Iu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new to(1,10,null),this._boxMesh=new j(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===es||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lu(n,e,t){return new qa(n,{minFilter:$s,generateMipmaps:e,type:gi,colorSpace:jo,depthBuffer:t})}function ao(n,e,t){return new Di({name:n,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:fn,blending:Zs,depthTest:!1,depthWrite:!1})}function I0(n){return ao(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L0(n){return ao(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ab=256,D0=256,lb=512,ad=class{constructor(e){this._cubeMapGenerator=new Iu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Au(6/r),16),ab),a=Math.min(2*o,D0),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Lu(o,!1,!1),i.texture.minFilter=Tn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cb());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Au(s),D0),lb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cb(){return ao("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Oi={basic:{uniforms:_n([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:_n([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:_n([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:_n([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:_n([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new dt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:_n([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:_n([$e.points,$e.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:_n([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:_n([$e.common,$e.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:_n([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:_n([$e.sprite,$e.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:_n([$e.common,$e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:_n([$e.lights,$e.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Oi.physical={uniforms:_n([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Cu={r:0,b:0,g:0},ub=new Ct,Q0=new pt;Q0.set(-1,0,0,0,1,0,0,0,1);function hb(n,e,t,i,s,r){let o=new dt(0),a=s===!0?0:1,c,l,u=null,d=0,h=null,f=new WeakMap,x=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let p=E.mapping;(p===es||p===bs||p===Fa||p===Ua)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=e.get(E)}return E}function m(A){let E=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let _=A.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==_){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new ad(n)),p.renderTarget=x.fromTexture(E,_,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(A){let E=!1,p=y(A);p===null?T(o,a):p&&p.isColor&&(T(p,1),E=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,E){let p=y(E);p&&p.isCubeTexture?(l===void 0&&(l=new j(new bt(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:js(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Q0),l.material.toneMapped=Tt.getTransfer(p.colorSpace)!==It,(u!==p||d!==p.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new j(new cn(2,2),new Di({name:"BackgroundMaterial",uniforms:js(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(p.colorSpace)!==It,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,E){A.getRGB(Cu,$f(n)),t.buffers.color.setClear(Cu.r,Cu.g,Cu.b,E,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:g,addToRenderList:v,dispose:S}}function fb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(R,I,L,B,V){let q=!1,z=d(R,B,L,I);r!==z&&(r=z,l(r.object)),q=f(R,B,L,V),q&&x(R,B,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(R,I,L,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function d(R,I,L,B){let V=B.wireframe===!0,q=i[I.id];q===void 0&&(q={},i[I.id]=q);let z=R.isInstancedMesh===!0?R.id:0,$=q[z];$===void 0&&($={},q[z]=$);let X=$[L.id];X===void 0&&(X={},$[L.id]=X);let se=X[V];return se===void 0&&(se=h(c()),X[V]=se),se}function h(R){let I=[],L=[],B=[];for(let V=0;V<t;V++)I[V]=0,L[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:B,object:R,attributes:{},index:null}}function f(R,I,L,B){let V=r.attributes,q=I.attributes,z=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let Se=V[X],Fe=q[X];if(Fe===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(Fe=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(Fe=R.instanceColor)),Se===void 0||Se.attribute!==Fe||Fe&&Se.data!==Fe.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function x(R,I,L,B){let V={},q=I.attributes,z=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let Se=q[X];Se===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(Se=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(Se=R.instanceColor));let Fe={};Fe.attribute=Se,Se&&Se.data&&(Fe.data=Se.data),V[X]=Fe,z++}r.attributes=V,r.attributesNum=z,r.index=B}function y(){let R=r.newAttributes;for(let I=0,L=R.length;I<L;I++)R[I]=0}function m(R){g(R,0)}function g(R,I){let L=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;L[R]=1,B[R]===0&&(n.enableVertexAttribArray(R),B[R]=1),V[R]!==I&&(n.vertexAttribDivisor(R,I),V[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let L=0,B=I.length;L<B;L++)I[L]!==R[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function T(R,I,L,B,V,q,z){z===!0?n.vertexAttribIPointer(R,I,L,V,q):n.vertexAttribPointer(R,I,L,B,V,q)}function S(R,I,L,B){y();let V=B.attributes,q=L.getAttributes(),z=I.defaultAttributeValues;for(let $ in q){let X=q[$];if(X.location>=0){let se=V[$];if(se===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(se=R.instanceColor)),se!==void 0){let Se=se.normalized,Fe=se.itemSize,Je=e.get(se);if(Je===void 0)continue;let oe=Je.buffer,Me=Je.type,J=Je.bytesPerElement,he=Me===n.INT||Me===n.UNSIGNED_INT||se.gpuType===Wc;if(se.isInterleavedBufferAttribute){let O=se.data,ne=O.isInterleavedBuffer===!0?O.stride:O.itemSize,Pe=se.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)g(X.location+pe,O.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let pe=0;pe<X.locationSize;pe++)m(X.location+pe);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let pe=0;pe<X.locationSize;pe++)T(X.location+pe,Fe/X.locationSize,Me,Se,ne*J,(Pe+Fe/X.locationSize*pe)*J,he)}else{if(se.isInstancedBufferAttribute){for(let O=0;O<X.locationSize;O++)g(X.location+O,se.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let O=0;O<X.locationSize;O++)m(X.location+O);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let O=0;O<X.locationSize;O++)T(X.location+O,Fe/X.locationSize,Me,Se,Fe*J,Fe/X.locationSize*O*J,he)}}else if(z!==void 0){let Se=z[$];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(X.location,Se);break;case 3:n.vertexAttrib3fv(X.location,Se);break;case 4:n.vertexAttrib4fv(X.location,Se);break;default:n.vertexAttrib1fv(X.location,Se)}}}}v()}function A(){D();for(let R in i){let I=i[R];for(let L in I){let B=I[L];for(let V in B){let q=B[V];for(let z in q)u(q[z].object),delete q[z];delete B[V]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let L in I){let B=I[L];for(let V in B){let q=B[V];for(let z in q)u(q[z].object),delete q[z];delete B[V]}}delete i[R.id]}function p(R){for(let I in i){let L=i[I];for(let B in L){let V=L[B];if(V[R.id]===void 0)continue;let q=V[R.id];for(let z in q)u(q[z].object),delete q[z];delete V[R.id]}}}function _(R){for(let I in i){let L=i[I],B=R.isInstancedMesh===!0?R.id:0,V=L[B];if(V!==void 0){for(let q in V){let z=V[q];for(let $ in z)u(z[$].object),delete z[$];delete V[q]}delete L[B],Object.keys(L).length===0&&delete i[I]}}}function D(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function db(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==xi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let _=p===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Dn&&p!==Gn&&!_&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ft("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:A,samples:E}}function mb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new fi,a=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let x=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,T=v*4,S=g.clippingState||null;c.value=S,S=u(x,h,T,f);for(let A=0;A!==T;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,x){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let g=f+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=f;T!==y;++T,S+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var N0=256,gb=3,xb=20,eg=256,tg=16,yb=3,_b=new N,vb=new dt,oo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Iu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=_b}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(vb));let m=new to(i,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(N0,Au(e))}_fromTexture(e,t){e.mapping===es||e.mapping===bs?this._setSize(e.image.length===0?N0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Lu(e,!1,!1),i=Math.log2(e)-gb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mb(),this._integrationMaterial=Sb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-yb)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(eg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Mb(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eg}u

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
	`)}function Sb(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tg}},`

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
	`)}function bb(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xb}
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
	`)}function Eb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Fa||f===Ua)if(e.has(h)){let x=e.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new qa(x.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,x=f===Fa||f===Ua,y=f===es||f===bs;if(x||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new oo(n)),m=x?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return x&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new oo(n)),m=x?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Fa?h.mapping=es:f===Ua&&(h.mapping=bs),h}function c(h){let f=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&f++;return f===x}function l(h){let f=h.target;f.removeEventListener("dispose",l);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Tb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Jn("WebGLRenderer: "+i+" extension not supported."),s}}}function wb(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(x){let y=x.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function d(x){let y=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,T=m.count>=65535?ra:sa,S=new T(Math.ceil(v/3)*6,1),A=S.array;if(y!==null){let p=y.array;g=y.version;for(let _=0,D=0;_<v;_+=3){let C=p[_+0],R=p[_+1],I=p[_+2];A[D++]=C,A[D++]=R,A[D++]=R,A[D++]=I,A[D++]=I,A[D++]=C}}else{g=m.version;for(let p=0,_=0;p<v;p+=3){let D=p+0,C=p+1,R=p+2;A[_++]=D,A[_++]=C,A[_++]=C,A[_++]=R,A[_++]=R,A[_++]=D}}S.version=g;let E=r.get(x);E&&e.remove(E),r.set(x,S)}function h(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function Ab(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Rb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cb(n,e,t){let i=new WeakMap,s=new Ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let D=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let S=a.attributes.position.count*T,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*A*4*d),p=new na(E,S,A,d);p.type=Gn,p.needsUpdate=!0;let _=T*4;for(let C=0;C<d;C++){let R=m[C],I=g[C],L=v[C],B=S*A*4*C;for(let V=0;V<R.count;V++){let q=V*_;f===!0&&(s.fromBufferAttribute(R,V),E[B+q+0]=s.x,E[B+q+1]=s.y,E[B+q+2]=s.z,E[B+q+3]=0),x===!0&&(s.fromBufferAttribute(I,V),E[B+q+4]=s.x,E[B+q+5]=s.y,E[B+q+6]=s.z,E[B+q+7]=0),y===!0&&(s.fromBufferAttribute(L,V),E[B+q+8]=s.x,E[B+q+9]=s.y,E[B+q+10]=s.z,E[B+q+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new Le(S,A)},i.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Pb(n,e,t,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ib={[Pf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[Ff]:"NEUTRAL_TONE_MAPPING",[Df]:"CUSTOM_TONE_MAPPING"};function Lb(n,e,t,i,s,r){let o=new Hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Dt;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new j(u,d),f=new Da(-1,1,1,-1,0,1),x=null,y=null,m=!1,g,v=null,T=[],S=!1,A=performance.now();this.setSize=function(E,p){o.setSize(E,p),a!==null&&a.setSize(E,p),c!==null&&c.setSize(E,p);for(let _=0;_<T.length;_++){let D=T[_];D.setSize&&D.setSize(E,p)}},this.setEffects=function(E){T=E,S=T.length>0&&T[0].isRenderPass===!0;let p=o.width,_=o.height;T.length>0&&a===null&&(a=new Hn(p,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}),c=new Hn(p,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(C=>C.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new ji(p,_),r===!0&&(l.format=Fi,l.type=Js)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let C=0;C<T.length;C++){let R=T[C];R.setSize&&R.setSize(p,_),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(E,p){if(m||E.toneMapping===Ni&&T.length===0)return!1;if(v=p,p!==null){let _=p.width,D=p.height;(o.width!==_||o.height!==D)&&this.setSize(_,D)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Ni,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,m=!0;let p=performance.now(),_=(p-A)/1e3;A=p;let D=o,C=a;for(let R=0;R<T.length;R++){let I=T[R];I.enabled!==!1&&(I.render(E,C,D,_),I.needsSwap!==!1&&(D=C,C=C===a?c:a))}if(x!==E.outputColorSpace||y!==E.toneMapping){x=E.outputColorSpace,y=E.toneMapping,d.defines={},Tt.getTransfer(x)===It&&(d.defines.SRGB_TRANSFER="");let R=Ib[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(v),E.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ng=new wn,ig=new ji(1,1),sg=new ha(1),rg=new na,og=new xc,ag=new ua,F0=[],U0=[],O0=new Float32Array(16),B0=new Float32Array(9),H0=new Float32Array(4);function lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=F0[s];if(r===void 0&&(r=new Float32Array(s),F0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nu(n,e){let t=U0[e];t===void 0&&(t=new Int32Array(e),U0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function Ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;H0.set(i),n.uniformMatrix2fv(this.addr,!1,H0),hn(t,i)}}function Bb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;B0.set(i),n.uniformMatrix3fv(this.addr,!1,B0),hn(t,i)}}function Hb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;O0.set(i),n.uniformMatrix4fv(this.addr,!1,O0),hn(t,i)}}function Vb(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function Wb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Fu(n){return n.version===0&&(n.compareFunction=qf,n.needsUpdate=!0),n}function Zb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fu(ig):r=ng,t.setTexture2D(e||r,s)}function Kb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||og,s)}function $b(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fu(sg):r=ag,t.setTextureCube(e||r,s)}function Jb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rg,s)}function jb(n){switch(n){case 5126:return Db;case 35664:return Nb;case 35665:return Fb;case 35666:return Ub;case 35674:return Ob;case 35675:return Bb;case 35676:return Hb;case 5124:case 35670:return Vb;case 35667:case 35671:return zb;case 35668:case 35672:return kb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Jb}}function Qb(n,e){n.uniform1fv(this.addr,e)}function eE(n,e){let t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function tE(n,e){let t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function nE(n,e){let t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function iE(n,e){let t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sE(n,e){let t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rE(n,e){let t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oE(n,e){n.uniform1iv(this.addr,e)}function aE(n,e){n.uniform2iv(this.addr,e)}function lE(n,e){n.uniform3iv(this.addr,e)}function cE(n,e){n.uniform4iv(this.addr,e)}function uE(n,e){n.uniform1uiv(this.addr,e)}function hE(n,e){n.uniform2uiv(this.addr,e)}function fE(n,e){n.uniform3uiv(this.addr,e)}function dE(n,e){n.uniform4uiv(this.addr,e)}function pE(n,e,t){let i=this.cache,s=e.length,r=Nu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fu(ig):o=ng;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function mE(n,e,t){let i=this.cache,s=e.length,r=Nu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||og,r[o])}function gE(n,e,t){let i=this.cache,s=e.length,r=Nu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Fu(sg):o=ag;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function xE(n,e,t){let i=this.cache,s=e.length,r=Nu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rg,r[o])}function yE(n){switch(n){case 5126:return Qb;case 35664:return eE;case 35665:return tE;case 35666:return nE;case 35674:return iE;case 35675:return sE;case 35676:return rE;case 5124:case 35670:return oE;case 35667:case 35671:return aE;case 35668:case 35672:return lE;case 35669:case 35673:return cE;case 5125:return uE;case 36294:return hE;case 36295:return fE;case 36296:return dE;case 35678:case 36198:case 36298:case 36306:case 35682:return pE;case 35679:case 36299:case 36307:return mE;case 35680:case 36300:case 36308:case 36293:return gE;case 36289:case 36303:case 36311:case 36292:return xE}}var ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}},cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yE(t.type)}},ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},rd=/(\w+)(\])?(\[|\.)?/g;function V0(n,e){n.seq.push(e),n.map[e.id]=e}function _E(n,e,t){let i=n.name,s=i.length;for(rd.lastIndex=0;;){let r=rd.exec(i),o=rd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){V0(t,l===void 0?new ld(a,n,e):new cd(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new ud(a),V0(t,d)),t=d}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);_E(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function z0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vE=37297,ME=0;function SE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var k0=new pt;function bE(n){Tt._getMatrix(k0,Tt.workingColorSpace,n);let e=`mat3( ${k0.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case Qo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function G0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+SE(n.getShaderSource(e),a)}else return r}function EE(n,e){let t=bE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TE={[Pf]:"Linear",[If]:"Reinhard",[Lf]:"Cineon",[Na]:"ACESFilmic",[Nf]:"AgX",[Ff]:"Neutral",[Df]:"Custom"};function wE(n,e){let t=TE[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pu=new N;function AE(){Tt.getLuminanceCoefficients(Pu);let n=Pu.x.toFixed(4),e=Pu.y.toFixed(4),t=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function CE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Xa(n){return n!==""}function W0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function X0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IE=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(n){return n.replace(IE,LE)}function LE(n,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hd(t)}var DE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(n){return n.replace(DE,NE)}function NE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var FE={[Ys]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function UE(n){return FE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OE={[bs]:"ENVMAP_MODE_REFRACTION"};function BE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":OE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var HE={[kc]:"ENVMAP_BLENDING_MULTIPLY",[r0]:"ENVMAP_BLENDING_MIX",[o0]:"ENVMAP_BLENDING_ADD"};function VE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":HE[n.combine]||"ENVMAP_BLENDING_NONE"}function zE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=UE(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=BE(t),d=VE(t),h=RE(t),f=CE(r),x=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(y=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?yt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?wE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,EE("linearToOutputTexel",t.outputColorSpace),AE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),o=hd(o),o=W0(o,t),o=X0(o,t),a=hd(a),a=W0(a,t),a=X0(a,t),o=q0(o),a=q0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,T=g+m+a,S=z0(s,s.VERTEX_SHADER,v),A=z0(s,s.FRAGMENT_SHADER,T);s.attachShader(x,S),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(A)||"",B=R.trim(),V=I.trim(),q=L.trim(),z=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,A);else{let X=G0(s,S,"vertex"),se=G0(s,A,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+se)}else B!==""?ft("WebGLProgram: Program Info Log:",B):(V===""||q==="")&&($=!1);$&&(C.diagnostics={runnable:z,programLog:B,vertexShader:{log:V,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(S),s.deleteShader(A),p=new ro(s,x),_=PE(s,x)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,vE)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ME++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var kE=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dd(e),t.set(e,i)),i}},dd=class{constructor(e){this.id=kE++,this.code=e,this.usedTimes=0}};function GE(n){return n===Es||n===za||n===ka}function WE(n,e,t,i,s,r){let o=new ia,a=new fd,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,_,D,C,R,I){let L=C.fog,B=R.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||V,q),$=h[p.type],X=i.precision;p.precision!==null&&(X=i.getMaxPrecision(p.precision),X!==p.precision&&ft("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let se=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Se=se!==void 0?se.length:0,Fe=0;B.morphAttributes.position!==void 0&&(Fe=1),B.morphAttributes.normal!==void 0&&(Fe=2),B.morphAttributes.color!==void 0&&(Fe=3);let Je,oe,Me,J;if($){let Be=Oi[$];Je=Be.vertexShader,oe=Be.fragmentShader}else{Je=p.vertexShader,oe=p.fragmentShader;let Be=a.getVertexShaderStage(p),nt=a.getFragmentShaderStage(p);a.update(p,Be,nt),Me=Be.id,J=nt.id}let he=n.getRenderTarget(),O=n.state.buffers.depth.getReversed(),ne=R.isInstancedMesh===!0,Pe=R.isBatchedMesh===!0,pe=!!p.map,De=!!p.matcap,qe=!!z,ie=qe&&z.isPMREMTexture===!0,me=!!p.aoMap,fe=!!p.lightMap,le=!!p.bumpMap&&p.wireframe===!1,ae=!!p.normalMap,P=!!p.displacementMap,ue=!!p.emissiveMap,de=!!p.metalnessMap,Oe=!!p.roughnessMap,we=p.anisotropy>0,F=p.clearcoat>0,Ve=p.diffuseRoughness>0,Re=p.dispersion>0,Ye=p.retroreflectivity>0,ye=p.iridescence>0,tt=p.sheen>0,We=p.transmission>0,Ee=we&&!!p.anisotropyMap,w=F&&!!p.clearcoatMap,b=F&&!!p.clearcoatNormalMap,k=F&&!!p.clearcoatRoughnessMap,ge=Ve&&!!p.diffuseRoughnessMap,ce=ye&&!!p.iridescenceMap,Ae=ye&&!!p.iridescenceThicknessMap,K=tt&&!!p.sheenColorMap,W=tt&&!!p.sheenRoughnessMap,Y=!!p.specularMap,Te=!!p.specularColorMap,Ue=!!p.specularIntensityMap,U=We&&!!p.transmissionMap,re=We&&!!p.thicknessMap,xe=!!p.gradientMap,Ce=!!p.alphaMap,G=p.alphaTest>0,_e=!!p.alphaHash,Ze=!!p.extensions,Q=Ni;p.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Q=n.toneMapping);let st=ie?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,je={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:Je,fragmentShader:oe,defines:p.defines,customVertexShaderID:Me,customFragmentShaderID:J,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&R._colorsTexture!==null,instancing:ne,instancingColor:ne&&R.instanceColor!==null,instancingMorph:ne&&R.morphTexture!==null,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:pe,matcap:De,envMap:qe,envMapMode:qe&&z.mapping,envMapPMREM:ie,envMapMaxLod:ie?st.length-1:null,envMapSize:ie?st[0].width:null,aoMap:me,lightMap:fe,bumpMap:le,normalMap:ae,displacementMap:P,emissiveMap:ue,normalMapObjectSpace:ae&&p.normalMapType===c0,normalMapTangentSpace:ae&&p.normalMapType===Ga,packedNormalMap:ae&&p.normalMapType===Ga&&GE(p.normalMap.format),metalnessMap:de,roughnessMap:Oe,anisotropy:we,anisotropyMap:Ee,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Ve,diffuseRoughnessMap:ge,dispersion:Re,retroreflection:Ye,iridescence:ye,iridescenceMap:ce,iridescenceThicknessMap:Ae,sheen:tt,sheenColorMap:K,sheenRoughnessMap:W,specularMap:Y,specularColorMap:Te,specularIntensityMap:Ue,transmission:We,transmissionMap:U,thicknessMap:re,gradientMap:xe,opaque:p.transparent===!1&&p.blending===io&&p.alphaToCoverage===!1,alphaMap:Ce,alphaTest:G,alphaHash:_e,combine:p.combine,mapUv:pe&&f(p.map.channel),aoMapUv:me&&f(p.aoMap.channel),lightMapUv:fe&&f(p.lightMap.channel),bumpMapUv:le&&f(p.bumpMap.channel),normalMapUv:ae&&f(p.normalMap.channel),displacementMapUv:P&&f(p.displacementMap.channel),emissiveMapUv:ue&&f(p.emissiveMap.channel),metalnessMapUv:de&&f(p.metalnessMap.channel),roughnessMapUv:Oe&&f(p.roughnessMap.channel),anisotropyMapUv:Ee&&f(p.anisotropyMap.channel),clearcoatMapUv:w&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:K&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(p.sheenRoughnessMap.channel),specularMapUv:Y&&f(p.specularMap.channel),specularColorMapUv:Te&&f(p.specularColorMap.channel),specularIntensityMapUv:Ue&&f(p.specularIntensityMap.channel),transmissionMapUv:U&&f(p.transmissionMap.channel),thicknessMapUv:re&&f(p.thicknessMap.channel),alphaMapUv:Ce&&f(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ae||we),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(pe||Ce),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&ae===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:pe&&p.map.isVideoTexture===!0&&Tt.getTransfer(p.map.colorSpace)===It,decodeVideoTextureEmissive:ue&&p.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(p.emissiveMap.colorSpace)===It,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Xt,flipSided:p.side===fn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ze&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&p.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function y(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)_.push(D),_.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(m(_,p),g(_,p)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let _=h[p.type],D;if(_){let C=Oi[_];D=R0.clone(C.uniforms)}else D=p.uniforms;return D}function T(p,_){let D=u.get(_);return D!==void 0?++D.usedTimes:(D=new zE(n,_,p,s),l.push(D),u.set(_,D)),D}function S(p){if(--p.usedTimes===0){let _=l.indexOf(p);l[_]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function A(p){a.remove(p)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:E}}function XE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Z0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function K0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,x,y,m,g){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:x,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},n[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=x,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function c(h,f,x,y,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(h,f,x,y,m,g);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):t.push(T)}function l(h,f,x,y,m,g){let v=a(h,f,x,y,m,g);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||qE),i.length>1&&i.sort(f||Z0),s.length>1&&s.sort(f||Z0)}function d(){for(let h=e,f=n.length;h<f;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function YE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new K0,n.set(i,[o])):s>=r.length?(o=new K0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ZE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new dt};break;case"SpotLight":t={position:new N,direction:new N,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function KE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $E=0;function JE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jE(n){let e=new ZE,t=KE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ct,o=new Ct;function a(l){let u=0,d=0,h=0,f=0,x=0,y=0,m=0,g=0,v=0,T=0,S=0,A=0,E=0,p=0,_=0,D=0;l.sort(JE);for(let R=0,I=l.length;R<I;R++){let L=l[R],B=L.color,V=L.intensity,q=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Es?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*V,d+=B.g*V,h+=B.b*V;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,se=t.get(L);se.shadowIntensity=X.intensity,se.shadowBias=X.bias,se.shadowNormalBias=X.normalBias,se.shadowRadius=X.radius,se.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[x]=se,i.sunShadowMap[x]=z;let Se=X.getViewportCount();for(let Fe=0;Fe<Se;Fe++)i.sunShadowMatrix[y+Fe]=X.getMatrix(Fe),i.sunShadowCascade[y+Fe]=X._cascadeData[Fe];y+=Se,x++}i.sun[f]=$,f++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,se=t.get(L);se.shadowIntensity=X.intensity,se.shadowBias=X.bias,se.shadowNormalBias=X.normalBias,se.shadowRadius=X.radius,se.shadowMapSize=X.mapSize,i.directionalShadow[m]=se,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=$,m++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(B).multiplyScalar(V),$.distance=q,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[v]=$;let X=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,X.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[v]=X.matrix,L.castShadow){let se=t.get(L);se.shadowIntensity=X.intensity,se.shadowBias=X.bias,se.shadowNormalBias=X.normalBias,se.shadowRadius=X.radius,se.shadowMapSize=X.mapSize,i.spotShadow[v]=se,i.spotShadowMap[v]=z,p++}v++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(B).multiplyScalar(V),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=$,T++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let X=L.shadow,se=t.get(L);se.shadowIntensity=X.intensity,se.shadowBias=X.bias,se.shadowNormalBias=X.normalBias,se.shadowRadius=X.radius,se.shadowMapSize=X.mapSize,se.shadowCameraNear=X.camera.near,se.shadowCameraFar=X.camera.far,i.pointShadow[g]=se,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=$,g++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(V),$.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[S]=$,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==S||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==E||C.numSpotShadows!==p||C.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+_-D,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=S,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=E,C.numSpotShadows=p,C.numSpotMaps=_,i.version=$E++)}function c(l,u){let d=0,h=0,f=0,x=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=l.length;v<T;v++){let S=l[v];if(S.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),h++}else if(S.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function $0(n){let e=new jE(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function QE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new $0(n),e.set(s,[a])):r>=o.length?(a=new $0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,n1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],i1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],J0=new Ct,Wa=new N,od=new N;function s1(n,e,t){let i=new ms,s=new Le,r=new Le,o=new Ot,a=new Rc,c=new Cc,l={},u=t.maxTextureSize,d={[Ss]:fn,[fn]:Ss,[Xt]:Xt},h=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new Dt;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new j(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let g=this.type;this.render=function(E,p,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Vm&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Zs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=E.length;B<V;B++){let q=E[B],z=q.shadow;if(z===void 0){ft("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===no){if(q.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Hn(s.x,s.y,{format:Es,type:gi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new ji(s.x,s.y,Gn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt}else q.isPointLight?(z.map=new qa(s.x),z.map.depthTexture=new ha(s.x,mi)):(z.map=new Hn(s.x,s.y),z.map.depthTexture=new ji(s.x,s.y,mi)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Ci,this.type===Ys?(z.map.depthTexture.compareFunction=X?Xf:Wf,z.map.depthTexture.minFilter=Tn,z.map.depthTexture.magFilter=Tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let se=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,_);let Se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let Fe=0;Fe<se;Fe++){let Je=z.getCamera(Fe);if(q.isPointLight){let oe=z.camera,Me=z.matrix,J=q.distance||oe.far;J!==oe.far&&(oe.far=J,oe.updateProjectionMatrix()),Wa.setFromMatrixPosition(q.matrixWorld),oe.position.copy(Wa),od.copy(oe.position),od.add(n1[Fe]),oe.up.copy(i1[Fe]),oe.lookAt(od),oe.updateMatrixWorld(),Me.makeTranslation(-Wa.x,-Wa.y,-Wa.z),J0.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(J0,oe.coordinateSystem,oe.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Fe),n.clear();else{Fe===0&&(n.setRenderTarget(z.map),n.clear());let oe=z.getViewport(Fe);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),I.viewport(o)}i=z.getFrustum(Fe),S(p,_,Je,q,Se,this.type)}z.isPointLightShadow!==!0&&this.type===no&&v(z,_),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(D,C,R)};function v(E,p){let _=e.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Hn(s.x,s.y,{format:Es,type:gi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(p,null,_,h,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(p,null,_,f,y,null)}function T(E,p,_,D){let C=null,R=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)C=R;else if(C=_.isPointLight===!0?c:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=C.uuid,L=p.uuid,B=l[I];B===void 0&&(B={},l[I]=B);let V=B[L];V===void 0&&(V=C.clone(),B[L]=V,p.addEventListener("dispose",A)),C=V}if(C.visible=p.visible,C.wireframe=p.wireframe,D===no?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=n.properties.get(C);I.light=_}return C}function S(E,p,_,D,C,R){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===no)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let B=e.update(E),V=E.material;if(Array.isArray(V)){let q=B.groups;for(let z=0,$=q.length;z<$;z++){let X=q[z],se=V[X.materialIndex];if(se&&se.visible){let Se=T(E,se,D,R);E.onBeforeShadow(n,E,p,_,B,Se,X),n.renderBufferDirect(_,null,B,Se,E,X),E.onAfterShadow(n,E,p,_,B,Se,X)}}}else if(V.visible){let q=T(E,V,D,R);E.onBeforeShadow(n,E,p,_,B,q,null),n.renderBufferDirect(_,null,B,q,E,null),E.onAfterShadow(n,E,p,_,B,q,null)}}let L=E.children;for(let B=0,V=L.length;B<V;B++)S(L[B],p,_,D,C,R)}function A(E){E.target.removeEventListener("dispose",A);for(let _ in l){let D=l[_],C=E.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function r1(n,e){function t(){let U=!1,re=new Ot,xe=null,Ce=new Ot(0,0,0,0);return{setMask:function(G){xe!==G&&!U&&(n.colorMask(G,G,G,G),xe=G)},setLocked:function(G){U=G},setClear:function(G,_e,Ze,Q,st){st===!0&&(G*=Q,_e*=Q,Ze*=Q),re.set(G,_e,Ze,Q),Ce.equals(re)===!1&&(n.clearColor(G,_e,Ze,Q),Ce.copy(re))},reset:function(){U=!1,xe=null,Ce.set(-1,0,0,0)}}}function i(){let U=!1,re=!1,xe=null,Ce=null,G=null;return{setReversed:function(_e){if(re!==_e){let Ze=e.get("EXT_clip_control");_e?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),re=_e;let Q=G;G=null,this.setClear(Q)}},getReversed:function(){return re},setTest:function(_e){_e?O(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(_e){xe!==_e&&!U&&(n.depthMask(_e),xe=_e)},setFunc:function(_e){if(re&&(_e=_0[_e]),Ce!==_e){switch(_e){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=_e}},setLocked:function(_e){U=_e},setClear:function(_e){G!==_e&&(G=_e,re&&(_e=1-_e),n.clearDepth(_e))},reset:function(){U=!1,xe=null,Ce=null,G=null,re=!1}}}function s(){let U=!1,re=null,xe=null,Ce=null,G=null,_e=null,Ze=null,Q=null,st=null;return{setTest:function(je){U||(je?O(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(je){re!==je&&!U&&(n.stencilMask(je),re=je)},setFunc:function(je,Be,nt){(xe!==je||Ce!==Be||G!==nt)&&(n.stencilFunc(je,Be,nt),xe=je,Ce=Be,G=nt)},setOp:function(je,Be,nt){(_e!==je||Ze!==Be||Q!==nt)&&(n.stencilOp(je,Be,nt),_e=je,Ze=Be,Q=nt)},setLocked:function(je){U=je},setClear:function(je){st!==je&&(n.clearStencil(je),st=je)},reset:function(){U=!1,re=null,xe=null,Ce=null,G=null,_e=null,Ze=null,Q=null,st=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,x=[],y=null,m=!1,g=null,v=null,T=null,S=null,A=null,E=null,p=null,_=new dt(0,0,0),D=0,C=!1,R=null,I=null,L=null,B=null,V=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=$>=2);let se=null,Se={},Fe=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),oe=new Ot().fromArray(Fe),Me=new Ot().fromArray(Je);function J(U,re,xe,Ce){let G=new Uint8Array(4),_e=n.createTexture();n.bindTexture(U,_e),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<xe;Ze++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(re+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return _e}let he={};he[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(n.DEPTH_TEST),o.setFunc(kr),ae(!1),P(Tf),O(n.CULL_FACE),fe(Zs);function O(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function ne(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Pe(U,re){return U===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===re&&h[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),h[n.DRAW_FRAMEBUFFER]=re,h[n.READ_FRAMEBUFFER]=re,!0):h[U]===re?!1:(n.bindFramebuffer(U,re),h[U]=re,!0)}function pe(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),h[U]||null}function De(U,re){let xe=x,Ce=!1;if(U){xe=f.get(re),xe===void 0&&(xe=[],f.set(re,xe));let G=U.textures;if(xe.length!==G.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ze=G.length;_e<Ze;_e++)xe[_e]=n.COLOR_ATTACHMENT0+_e;xe.length=G.length,Ce=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(xe)}function qe(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let ie={[Ks]:n.FUNC_ADD,[km]:n.FUNC_SUBTRACT,[Gm]:n.FUNC_REVERSE_SUBTRACT};ie[Wm]=n.MIN,ie[Xm]=n.MAX;let me={[qm]:n.ZERO,[Ym]:n.ONE,[Zm]:n.SRC_COLOR,[Rf]:n.SRC_ALPHA,[e0]:n.SRC_ALPHA_SATURATE,[jm]:n.DST_COLOR,[$m]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[Cf]:n.ONE_MINUS_SRC_ALPHA,[Qm]:n.ONE_MINUS_DST_COLOR,[Jm]:n.ONE_MINUS_DST_ALPHA,[t0]:n.CONSTANT_COLOR,[n0]:n.ONE_MINUS_CONSTANT_COLOR,[i0]:n.CONSTANT_ALPHA,[s0]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(U,re,xe,Ce,G,_e,Ze,Q,st,je){if(U===Zs){m===!0&&(ne(n.BLEND),m=!1);return}if(m===!1&&(O(n.BLEND),m=!0),U!==zm){if(U!==g||je!==C){if((v!==Ks||A!==Ks)&&(n.blendEquation(n.FUNC_ADD),v=Ks,A=Ks),je)switch(U){case io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFunc(n.ONE,n.ONE);break;case wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Af:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",U);break}else switch(U){case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wf:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Af:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",U);break}T=null,S=null,E=null,p=null,_.set(0,0,0),D=0,g=U,C=je}return}G=G||re,_e=_e||xe,Ze=Ze||Ce,(re!==v||G!==A)&&(n.blendEquationSeparate(ie[re],ie[G]),v=re,A=G),(xe!==T||Ce!==S||_e!==E||Ze!==p)&&(n.blendFuncSeparate(me[xe],me[Ce],me[_e],me[Ze]),T=xe,S=Ce,E=_e,p=Ze),(Q.equals(_)===!1||st!==D)&&(n.blendColor(Q.r,Q.g,Q.b,st),_.copy(Q),D=st),g=U,C=!1}function le(U,re){U.side===Xt?ne(n.CULL_FACE):O(n.CULL_FACE);let xe=U.side===fn;re&&(xe=!xe),ae(xe),U.blending===io&&U.transparent===!1?fe(Zs):fe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ce=U.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),de(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(U){R!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),R=U)}function P(U){U!==Bm?(O(n.CULL_FACE),U!==I&&(U===Tf?n.cullFace(n.BACK):U===Hm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),I=U}function ue(U){U!==L&&(z&&n.lineWidth(U),L=U)}function de(U,re,xe){U?(O(n.POLYGON_OFFSET_FILL),(B!==re||V!==xe)&&(B=re,V=xe,o.getReversed()&&(re=-re,xe=-xe),n.polygonOffset(re,xe))):ne(n.POLYGON_OFFSET_FILL)}function Oe(U){U?O(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function we(U){U===void 0&&(U=n.TEXTURE0+q-1),se!==U&&(n.activeTexture(U),se=U)}function F(U,re,xe){xe===void 0&&(se===null?xe=n.TEXTURE0+q-1:xe=se);let Ce=Se[xe];Ce===void 0&&(Ce={type:void 0,texture:void 0},Se[xe]=Ce),(Ce.type!==U||Ce.texture!==re)&&(se!==xe&&(n.activeTexture(xe),se=xe),n.bindTexture(U,re||he[U]),Ce.type=U,Ce.texture=re)}function Ve(){let U=Se[se];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Re(){try{n.compressedTexImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function ye(){try{n.texSubImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function tt(){try{n.texSubImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function w(){try{n.texStorage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function b(){try{n.texStorage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function k(){try{n.texImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function ge(){try{n.texImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function ce(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function Ae(U,re){d[U]!==re&&(n.pixelStorei(U,re),d[U]=re)}function K(U){oe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function W(U){Me.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Me.copy(U))}function Y(U,re){let xe=l.get(re);xe===void 0&&(xe=new WeakMap,l.set(re,xe));let Ce=xe.get(U);Ce===void 0&&(Ce=n.getUniformBlockIndex(re,U.name),n.uniformBlockBinding(re,Ce,Ce),xe.set(U,Ce))}function Te(U,re,xe){let G=l.get(re).get(U);c[G]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,G,xe),c[G]=xe)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},se=null,Se={},h={},c={},f=new WeakMap,x=[],y=null,m=!1,g=null,v=null,T=null,S=null,A=null,E=null,p=null,_=new dt(0,0,0),D=0,C=!1,R=null,I=null,L=null,B=null,V=null,oe.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:ne,bindFramebuffer:Pe,getBoundFramebuffer:pe,drawBuffers:De,useProgram:qe,setBlending:fe,setMaterial:le,setFlipSided:ae,setCullFace:P,setLineWidth:ue,setPolygonOffset:de,setScissorTest:Oe,activeTexture:we,bindTexture:F,unbindTexture:Ve,compressedTexImage2D:Re,compressedTexImage3D:Ye,texImage2D:k,texImage3D:ge,pixelStorei:Ae,getParameter:ce,updateUBOMapping:Y,uniformBlockBinding:Te,texStorage2D:w,texStorage3D:b,texSubImage2D:ye,texSubImage3D:tt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ee,scissor:K,viewport:W,reset:Ue}}function o1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,u=new WeakMap,d=new Set,h,f=new WeakMap,x=new Set,y=new FinalizationRegistry(w=>x.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return m?new OffscreenCanvas(w,b):ea("canvas")}function v(w,b,k){let ge=1,ce=Ee(w);if((ce.width>k||ce.height>k)&&(ge=k/Math.max(ce.width,ce.height)),ge<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Ae=Math.floor(ge*ce.width),K=Math.floor(ge*ce.height);h===void 0&&(h=g(Ae,K));let W=b?g(Ae,K):h;return W.width=Ae,W.height=K,W.getContext("2d").drawImage(w,0,0,Ae,K),ft("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Ae+"x"+K+")."),W}else return"data"in w&&ft("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),w;return w}function T(w){return w.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(w,b,k,ge,ce,Ae=!1){if(w!==null){if(n[w]!==void 0)return n[w];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K;ge&&(K=e.get("EXT_texture_norm16"),K||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=b;if(b===n.RED&&(k===n.FLOAT&&(W=n.R32F),k===n.HALF_FLOAT&&(W=n.R16F),k===n.UNSIGNED_BYTE&&(W=n.R8),k===n.UNSIGNED_SHORT&&K&&(W=K.R16_EXT),k===n.SHORT&&K&&(W=K.R16_SNORM_EXT)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.R8UI),k===n.UNSIGNED_SHORT&&(W=n.R16UI),k===n.UNSIGNED_INT&&(W=n.R32UI),k===n.BYTE&&(W=n.R8I),k===n.SHORT&&(W=n.R16I),k===n.INT&&(W=n.R32I)),b===n.RG&&(k===n.FLOAT&&(W=n.RG32F),k===n.HALF_FLOAT&&(W=n.RG16F),k===n.UNSIGNED_BYTE&&(W=n.RG8),k===n.UNSIGNED_SHORT&&K&&(W=K.RG16_EXT),k===n.SHORT&&K&&(W=K.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RG8UI),k===n.UNSIGNED_SHORT&&(W=n.RG16UI),k===n.UNSIGNED_INT&&(W=n.RG32UI),k===n.BYTE&&(W=n.RG8I),k===n.SHORT&&(W=n.RG16I),k===n.INT&&(W=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RGB8UI),k===n.UNSIGNED_SHORT&&(W=n.RGB16UI),k===n.UNSIGNED_INT&&(W=n.RGB32UI),k===n.BYTE&&(W=n.RGB8I),k===n.SHORT&&(W=n.RGB16I),k===n.INT&&(W=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),k===n.UNSIGNED_INT&&(W=n.RGBA32UI),k===n.BYTE&&(W=n.RGBA8I),k===n.SHORT&&(W=n.RGBA16I),k===n.INT&&(W=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_SHORT&&K&&(W=K.RGB16_EXT),k===n.SHORT&&K&&(W=K.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),b===n.RGBA){let Y=Ae?Qo:Tt.getTransfer(ce);k===n.FLOAT&&(W=n.RGBA32F),k===n.HALF_FLOAT&&(W=n.RGBA16F),k===n.UNSIGNED_BYTE&&(W=Y===It?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&K&&(W=K.RGBA16_EXT),k===n.SHORT&&K&&(W=K.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function p(w,b){let k;return w?b===null||b===mi||b===Js?k=n.DEPTH24_STENCIL8:b===Gn?k=n.DEPTH32F_STENCIL8:b===so&&(k=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===Js?k=n.DEPTH_COMPONENT24:b===Gn?k=n.DEPTH_COMPONENT32F:b===so&&(k=n.DEPTH_COMPONENT16),k}function _(w,b){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Kt&&w.minFilter!==Tn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function D(w){let b=new WeakRef(w);i.get(w).__ref=b,x.add(b),y.register(w,b,b)}function C(w){let b=i.get(w).__ref;b!==void 0&&(x.delete(b),y.unregister(b))}function R(w){L(w.target)}function I(w){B(w.target)}function L(w){w.removeEventListener("dispose",R),C(w),q(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function B(w){w.removeEventListener("dispose",I),C(w),$(w)}function V(){for(let w of x){let b=w.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):L(b))}x.clear(),d.clear()}function q(w){let b=i.get(w);if(b.__webglInit===void 0)return;let k=w.source,ge=f.get(k);if(ge){let ce=ge[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&z(w),Object.keys(ge).length===0&&f.delete(k)}i.remove(w)}function z(w){let b=i.get(w);n.deleteTexture(b.__webglTexture);let k=w.source,ge=f.get(k);delete ge[b.__cacheKey],o.memory.textures--}function $(w){let b=i.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&L(k),w.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let Ae=0;Ae<b.__webglFramebuffer[ce].length;Ae++)n.deleteFramebuffer(b.__webglFramebuffer[ce][Ae]);else n.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)n.deleteFramebuffer(b.__webglFramebuffer[ce]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ge=w.textures;for(let ce=0,Ae=ge.length;ce<Ae;ce++){let K=i.get(ge[ce]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(ge[ce])}i.remove(w)}let X=0;function se(){X=0}function Se(){return X}function Fe(w){X=w}function Je(){let w=X;return w>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function oe(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function Me(w,b){let k=i.get(w);if(w.isVideoTexture&&tt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let ge=w.image;if(ge===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(k,w,b);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function J(w,b){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){fe(k,w,b);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function he(w,b){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){fe(k,w,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function O(w,b){let k=i.get(w);if(w.version>0&&k.__version!==w.version){le(k,w,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let ne={[Bn]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[fc]:n.MIRRORED_REPEAT},Pe={[Kt]:n.NEAREST,[Gc]:n.NEAREST_MIPMAP_NEAREST,[Of]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[a0]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},pe={[h0]:n.NEVER,[qf]:n.ALWAYS,[f0]:n.LESS,[Wf]:n.LEQUAL,[d0]:n.EQUAL,[Xf]:n.GEQUAL,[p0]:n.GREATER,[m0]:n.NOTEQUAL};function De(w,b){let k=b.magFilter,ge=b.minFilter;if(b.type===Gn&&b.format!==Ci&&b.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((k!==Kt||ge!==Kt&&ge!==Gc)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Kt,ge=ge!==Kt&&ge!==Tn&&b.mipmaps.length>0?Gc:Kt),n.texParameteri(w,n.TEXTURE_WRAP_S,ne[b.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ne[b.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ne[b.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Pe[k]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Pe[ge]),b.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kt||b.minFilter!==Of&&b.minFilter!==$s||b.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function qe(w,b){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",R),D(b));let ge=b.source,ce=f.get(ge);ce===void 0&&(ce={},f.set(ge,ce));let Ae=oe(b);if(Ae!==w.__cacheKey){ce[Ae]===void 0&&(ce[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ce[Ae].usedTimes++;let K=ce[w.__cacheKey];K!==void 0&&(ce[w.__cacheKey].usedTimes--,K.usedTimes===0&&z(b)),w.__cacheKey=Ae,w.__webglTexture=ce[Ae].texture}return k}function ie(w,b,k){return Math.floor(Math.floor(w/k)/b)}function me(w,b,k,ge){let Ae=w.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,ge,b.data);else{Ae.sort((Ue,U)=>Ue.start-U.start);let K=0;for(let Ue=1;Ue<Ae.length;Ue++){let U=Ae[K],re=Ae[Ue],xe=U.start+U.count,Ce=ie(re.start,b.width,4),G=ie(U.start,b.width,4);re.start<=xe+1&&Ce===G&&ie(re.start+re.count-1,b.width,4)===Ce?U.count=Math.max(U.count,re.start+re.count-U.start):(++K,Ae[K]=re)}Ae.length=K+1;let W=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ue=0,U=Ae.length;Ue<U;Ue++){let re=Ae[Ue],xe=Math.floor(re.start/4),Ce=Math.ceil(re.count/4),G=xe%b.width,_e=Math.floor(xe/b.width),Ze=Ce,Q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,G),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(n.TEXTURE_2D,0,G,_e,Ze,Q,k,ge,b.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,W),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function fe(w,b,k){let ge=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=n.TEXTURE_3D);let ce=qe(w,b),Ae=b.source;t.bindTexture(ge,w.__webglTexture,n.TEXTURE0+k);let K=i.get(Ae);if(Ae.version!==K.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Q=Tt.getPrimaries(Tt.workingColorSpace),st=b.colorSpace===ts?null:Tt.getPrimaries(b.colorSpace),je=b.colorSpace===ts||Q===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Y=v(b.image,!1,s.maxTextureSize);Y=We(b,Y);let Te=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type),U=E(b.internalFormat,Te,Ue,b.normalized,b.colorSpace,b.isVideoTexture);De(ge,b);let re,xe=b.mipmaps,Ce=b.isVideoTexture!==!0,G=K.__version===void 0||ce===!0,_e=Ae.dataReady,Ze=_(b,Y);if(b.isDepthTexture)U=p(b.format===Fi,b.type),G&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,U,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,U,Y.width,Y.height,0,Te,Ue,null));else if(b.isDataTexture)if(xe.length>0){Ce&&G&&t.texStorage2D(n.TEXTURE_2D,Ze,U,xe[0].width,xe[0].height);for(let Q=0,st=xe.length;Q<st;Q++)re=xe[Q],Ce?_e&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,re.width,re.height,Te,Ue,re.data):t.texImage2D(n.TEXTURE_2D,Q,U,re.width,re.height,0,Te,Ue,re.data);b.generateMipmaps=!1}else Ce?(G&&t.texStorage2D(n.TEXTURE_2D,Ze,U,Y.width,Y.height),_e&&me(b,Y,Te,Ue)):t.texImage2D(n.TEXTURE_2D,0,U,Y.width,Y.height,0,Te,Ue,Y.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ce&&G&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,U,xe[0].width,xe[0].height,Y.depth);for(let Q=0,st=xe.length;Q<st;Q++)if(re=xe[Q],b.format!==xi)if(Te!==null)if(Ce){if(_e)if(b.layerUpdates.size>0){let je=Qf(re.width,re.height,b.format,b.type);for(let Be of b.layerUpdates){let nt=re.data.subarray(Be*je/re.data.BYTES_PER_ELEMENT,(Be+1)*je/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Be,re.width,re.height,1,Te,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,Y.depth,Te,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,U,re.width,re.height,Y.depth,0,re.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,Y.depth,Te,Ue,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,U,re.width,re.height,Y.depth,0,Te,Ue,re.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ce&&G&&t.texStorage2D(n.TEXTURE_2D,Ze,U,xe[0].width,xe[0].height);for(let Q=0,st=xe.length;Q<st;Q++)re=xe[Q],b.format!==xi?Te!==null?Ce?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,re.width,re.height,Te,re.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,U,re.width,re.height,0,re.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?_e&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,re.width,re.height,Te,Ue,re.data):t.texImage2D(n.TEXTURE_2D,Q,U,re.width,re.height,0,Te,Ue,re.data)}else if(b.isDataArrayTexture)if(Ce){if(G&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,U,Y.width,Y.height,Y.depth),_e)if(b.layerUpdates.size>0){let Q=Qf(Y.width,Y.height,b.format,b.type);for(let st of b.layerUpdates){let je=Y.data.subarray(st*Q/Y.data.BYTES_PER_ELEMENT,(st+1)*Q/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,Y.width,Y.height,1,Te,Ue,je)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Te,Ue,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,Y.width,Y.height,Y.depth,0,Te,Ue,Y.data);else if(b.isData3DTexture)Ce?(G&&t.texStorage3D(n.TEXTURE_3D,Ze,U,Y.width,Y.height,Y.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Te,Ue,Y.data)):t.texImage3D(n.TEXTURE_3D,0,U,Y.width,Y.height,Y.depth,0,Te,Ue,Y.data);else if(b.isFramebufferTexture){if(G)if(Ce)t.texStorage2D(n.TEXTURE_2D,Ze,U,Y.width,Y.height);else{let Q=Y.width,st=Y.height;for(let je=0;je<Ze;je++)t.texImage2D(n.TEXTURE_2D,je,U,Q,st,0,Te,Ue,null),Q>>=1,st>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Q=n.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==Q){Q.appendChild(Y),d.add(b),Q.onpaint=nt=>{let At=nt.changedElements;for(let qt of d)At.includes(qt.image)&&(qt.needsUpdate=!0)},Q.requestPaint();return}let st;try{st=Q.getElementImageDefaultSize(Y)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;Q.requestPaint();return}let je=Math.ceil(st.width),Be=Math.ceil(st.height);if(je===0||Be===0)return;(G||w.__width!==je||w.__height!==Be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,Be,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=je,w.__height=Be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:je,height:Be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Ce&&G){let Q=Ee(xe[0]);t.texStorage2D(n.TEXTURE_2D,Ze,U,Q.width,Q.height)}for(let Q=0,st=xe.length;Q<st;Q++)re=xe[Q],Ce?_e&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Te,Ue,re):t.texImage2D(n.TEXTURE_2D,Q,U,Te,Ue,re);b.generateMipmaps=!1}else if(Ce){if(G){let Q=Ee(Y);t.texStorage2D(n.TEXTURE_2D,Ze,U,Q.width,Q.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Ue,Y)}else t.texImage2D(n.TEXTURE_2D,0,U,Te,Ue,Y);T(b)&&b.mipmapsAutoUpdate===!0&&S(ge),K.__version=Ae.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function le(w,b,k){if(b.image.length!==6)return;let ge=qe(w,b),ce=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);let Ae=i.get(ce);if(ce.version!==Ae.__version||ge===!0){t.activeTexture(n.TEXTURE0+k);let K=Tt.getPrimaries(Tt.workingColorSpace),W=b.colorSpace===ts?null:Tt.getPrimaries(b.colorSpace),Y=b.colorSpace===ts||K===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let Te=b.isCompressedTexture||b.image[0].isCompressedTexture,Ue=b.image[0]&&b.image[0].isDataTexture,U=[];for(let Be=0;Be<6;Be++)!Te&&!Ue?U[Be]=v(b.image[Be],!0,s.maxCubemapSize):U[Be]=Ue?b.image[Be].image:b.image[Be],U[Be]=We(b,U[Be]);let re=U[0],xe=r.convert(b.format,b.colorSpace),Ce=r.convert(b.type),G=E(b.internalFormat,xe,Ce,b.normalized,b.colorSpace),_e=b.isVideoTexture!==!0,Ze=Ae.__version===void 0||ge===!0,Q=ce.dataReady,st=_(b,re);De(n.TEXTURE_CUBE_MAP,b);let je;if(b.isDepthTexture){if(G=p(b.format===Fi,b.type),Ze)if(_e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,re.width,re.height);else for(let Be=0;Be<6;Be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,G,re.width,re.height,0,xe,Ce,null)}else if(Te){_e&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,st,G,re.width,re.height);for(let Be=0;Be<6;Be++){je=U[Be].mipmaps;for(let nt=0;nt<je.length;nt++){let At=je[nt];b.format!==xi?xe!==null?_e?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt,0,0,At.width,At.height,xe,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt,G,At.width,At.height,0,At.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt,0,0,At.width,At.height,xe,Ce,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt,G,At.width,At.height,0,xe,Ce,At.data)}}}else{if(je=b.mipmaps,_e&&Ze){je.length>0&&st++;let Be=Ee(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,st,G,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ue){_e?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,U[Be].width,U[Be].height,xe,Ce,U[Be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,G,U[Be].width,U[Be].height,0,xe,Ce,U[Be].data);for(let nt=0;nt<je.length;nt++){let qt=je[nt].image[Be].image;_e?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt+1,0,0,qt.width,qt.height,xe,Ce,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt+1,G,qt.width,qt.height,0,xe,Ce,qt.data)}}else{_e?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,xe,Ce,U[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,G,xe,Ce,U[Be]);for(let nt=0;nt<je.length;nt++){let At=je[nt];_e?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt+1,0,0,xe,Ce,At.image[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,nt+1,G,xe,Ce,At.image[Be])}}}T(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Ae.__version=ce.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ae(w,b,k,ge,ce,Ae){let K=r.convert(k.format,k.colorSpace),W=r.convert(k.type),Y=E(k.internalFormat,K,W,k.normalized,k.colorSpace),Te=i.get(b),Ue=i.get(k);if(Ue.__renderTarget=b,!Te.__hasExternalTextures){let U=Math.max(1,b.width>>Ae),re=Math.max(1,b.height>>Ae);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Ae,Y,U,re,b.depth,0,K,W,null):t.texImage2D(ce,Ae,Y,U,re,0,K,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ce,Ue.__webglTexture,0,Ye(b)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,ce,Ue.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function P(w,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),b.depthBuffer){let ge=b.depthTexture,ce=ge&&ge.isDepthTexture?ge.type:null,Ae=p(b.stencilBuffer,ce),K=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(b),Ae,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(b),Ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,w)}else{let ge=b.textures;for(let ce=0;ce<ge.length;ce++){let Ae=ge[ce],K=r.convert(Ae.format,Ae.colorSpace),W=r.convert(Ae.type),Y=E(Ae.internalFormat,K,W,Ae.normalized,Ae.colorSpace);ye(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(b),Y,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(b),Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(w,b,k){let ge=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(b.depthTexture);ce.__renderTarget=b;let Ae=ge?b.depthTexture.image[0]:b.depthTexture.image;(!ce.__webglTexture||Ae.width!==b.width||Ae.height!==b.height)&&(Ae.width=b.width,Ae.height=b.height,b.depthTexture.needsUpdate=!0),ge?O(b.depthTexture,0):Me(b.depthTexture,0);let K=ce.__webglTexture,W=Ye(b),Y=ge?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,Te=b.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ci)ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,Y,K,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,Te,Y,K,0);else if(b.depthTexture.format===Fi)ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,Y,K,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,Te,Y,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(w){let b=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let ge=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){let ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",ce)};ge.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=ge}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let ge=0;ge<6;ge++)ue(b.__webglFramebuffer[ge],w,ge);else w.texture.mipmaps.length>0?ue(b.__webglFramebuffer[0],w,0):ue(b.__webglFramebuffer,w,0);else if(k){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=n.createRenderbuffer(),P(b.__webglDepthbuffer[ge],w,!1);else{let ce=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Ae)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),P(b.__webglDepthbuffer,w,!1);else{let ce=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(w,b,k){let ge=i.get(w);b!==void 0&&ae(ge.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&de(w)}function we(w){let b=w.texture,k=i.get(w),ge=i.get(b);w.addEventListener("dispose",I),D(w);let ce=w.textures,Ae=w.isWebGLCubeRenderTarget===!0,K=ce.length>1;if(K||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=b.version,o.memory.textures++),Ae){k.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps.length>0){k.__webglFramebuffer[W]=[];for(let Y=0;Y<b.mipmaps.length;Y++)k.__webglFramebuffer[W][Y]=n.createFramebuffer()}else k.__webglFramebuffer[W]=n.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)k.__webglFramebuffer[W]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(K)for(let W=0,Y=ce.length;W<Y;W++){let Te=i.get(ce[W]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ye(w)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let W=0;W<ce.length;W++){let Y=ce[W];k.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[W]);let Te=r.convert(Y.format,Y.colorSpace),Ue=r.convert(Y.type),U=E(Y.internalFormat,Te,Ue,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),re=Ye(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,U,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,k.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),P(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),De(n.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)ae(k.__webglFramebuffer[W][Y],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Y);else ae(k.__webglFramebuffer[W],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);T(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(K){for(let W=0,Y=ce.length;W<Y;W++){let Te=ce[W],Ue=i.get(Te),U=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(U=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Ue.__webglTexture),De(U,Te),ae(k.__webglFramebuffer,w,Te,n.COLOR_ATTACHMENT0+W,U,0),T(Te)&&S(U)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,ge.__webglTexture),De(W,b),b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)ae(k.__webglFramebuffer[Y],w,b,n.COLOR_ATTACHMENT0,W,Y);else ae(k.__webglFramebuffer,w,b,n.COLOR_ATTACHMENT0,W,0);T(b)?S(W):b.mipmaps.length>0&&n.texParameteri(W,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&de(w)}function F(w){let b=w.textures;for(let k=0,ge=b.length;k<ge;k++){let ce=b[k];if(T(ce)&&ce.mipmapsAutoUpdate===!0){let Ae=A(w),K=i.get(ce).__webglTexture;t.bindTexture(Ae,K),S(Ae),t.unbindTexture()}}}let Ve=[];function Re(w){if(w.samples>0){if(ye(w)===!1){let b=w.textures,k=w.width,ge=w.height,ce=n.COLOR_BUFFER_BIT,Ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(w),W=b.length>1;if(W)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[Te]);let Ue=i.get(b[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,k,ge,0,0,k,ge,ce,n.NEAREST),c===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+Te),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ve.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,K.__webglColorRenderbuffer[Te]);let Ue=i.get(b[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let b=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ye(w){return Math.min(s.maxSamples,w.samples)}function ye(w){let b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function tt(w){let b=o.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function We(w,b){let k=w.colorSpace,ge=w.format,ce=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==jo&&k!==ts&&(Tt.getTransfer(k)===It?(ge!==xi||ce!==Dn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",k)),b}function Ee(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Je,this.resetTextureUnits=se,this.getTextureUnits=Se,this.setTextureUnits=Fe,this.setTexture2D=Me,this.setTexture2DArray=J,this.setTexture3D=he,this.setTextureCube=O,this.rebindTextures=Oe,this.setupRenderTarget=we,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ye,this.dispose=V}function a1(n,e){function t(i,s=ts){let r,o=Tt.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===kf)return n.ALPHA;if(i===Gf)return n.RGB;if(i===xi)return n.RGBA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Yc)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===$c)return n.RGBA_INTEGER;if(i===Oa||i===Ba||i===Ha||i===Va)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===jc||i===Qc||i===eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tu||i===nu||i===iu||i===su||i===ru||i===za||i===ou)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tu||i===nu)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===iu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===su)return r.COMPRESSED_R11_EAC;if(i===ru)return r.COMPRESSED_SIGNED_R11_EAC;if(i===za)return r.COMPRESSED_RG11_EAC;if(i===ou)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===au||i===lu||i===cu||i===uu||i===hu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===yu||i===_u||i===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===au)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===du)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_u)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mu||i===Su||i===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mu)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eu||i===Tu||i===ka||i===wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Di({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new j(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends Pi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,x=null,y=typeof XRWebGLBinding<"u",m=new pd,g={},v=t.getContextAttributes(),T=null,S=null,A=[],E=[],p=new Le,_=null,D=null,C=new yn;C.viewport=new Ot;let R=new yn;R.viewport=new Ot;let I=[C,R],L=new Vc,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Me=A[oe];return Me===void 0&&(Me=new qr,A[oe]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(oe){let Me=A[oe];return Me===void 0&&(Me=new qr,A[oe]=Me),Me.getGripSpace()},this.getHand=function(oe){let Me=A[oe];return Me===void 0&&(Me=new qr,A[oe]=Me),Me.getHandSpace()};function q(oe){let Me=E.indexOf(oe.inputSource);if(Me===-1)return;let J=A[Me];J!==void 0&&(J.update(oe.inputSource,oe.frame,l||o),J.dispatchEvent({type:oe.type,data:oe.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let oe=0;oe<A.length;oe++){let Me=E[oe];Me!==null&&(E[oe]=null,A[oe].disconnect(Me))}B=null,V=null,m.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,S=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),D!==null){let oe=D.camera;oe.fov=D.fov,oe.zoom=D.zoom,oe.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,he=null,O=null;v.depth&&(O=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?Fi:Ci,he=v.stencil?Js:mi);let ne={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Hn(h.textureWidth,h.textureHeight,{format:xi,type:Dn,depthTexture:new ji(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Hn(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(oe){for(let Me=0;Me<oe.removed.length;Me++){let J=oe.removed[Me],he=E.indexOf(J);he>=0&&(E[he]=null,A[he].disconnect(J))}for(let Me=0;Me<oe.added.length;Me++){let J=oe.added[Me],he=E.indexOf(J);if(he===-1){for(let ne=0;ne<A.length;ne++)if(ne>=E.length){E.push(J),he=ne;break}else if(E[ne]===null){E[ne]=J,he=ne;break}if(he===-1)break}let O=A[he];O&&O.connect(J)}}function X(oe,Me){Me===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Me.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Me=oe.near,J=oe.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(J=m.depthFar)),L.near=R.near=C.near=Me,L.far=R.far=C.far=J,(B!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,V=L.far),L.layers.mask=oe.layers.mask|6,C.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let he=oe.parent,O=L.cameras;X(L,he);for(let ne=0;ne<O.length;ne++)X(O[ne],he);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&oe.isPerspectiveCamera&&(D={camera:oe,fov:oe.fov,zoom:oe.zoom}),se(oe,L,he)};function se(oe,Me,J){J===null?oe.matrix.copy(Me.matrixWorld):(oe.matrix.copy(J.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Me.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Me.projectionMatrix),oe.projectionMatrixInverse.copy(Me.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=pc*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(oe){c=oe,h!==null&&(h.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(oe){return g[oe]};let Se=null;function Fe(oe,Me){if(u=Me.getViewerPose(l||o),x=Me,u!==null){let J=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let he=!1;J.length!==L.cameras.length&&(L.cameras.length=0,he=!0);for(let pe=0;pe<J.length;pe++){let De=J[pe],qe=null;if(f!==null)qe=f.getViewport(De);else{let me=d.getViewSubImage(h,De);qe=me.viewport,pe===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let ie=I[pe];ie===void 0&&(ie=new yn,ie.layers.enable(pe),ie.viewport=new Ot,I[pe]=ie),ie.matrix.fromArray(De.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(De.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(qe.x,qe.y,qe.width,qe.height),pe===0&&(L.matrix.copy(ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),he===!0&&L.cameras.push(ie)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let pe=d.getDepthInformation(J[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,s.renderState)}if(O&&O.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let pe=0;pe<J.length;pe++){let De=J[pe].camera;if(De){let qe=g[De];qe||(qe=new fa,g[De]=qe);let ie=d.getCameraImage(De);qe.sourceTexture=ie}}}}for(let J=0;J<A.length;J++){let he=E[J],O=A[J];he!==null&&O!==void 0&&O.update(he,Me,l||o)}Se&&Se(oe,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),x=null}let Je=new j0;Je.setAnimationLoop(Fe),this.setAnimationLoop=function(oe){Se=oe},this.dispose=function(){}}},u1=new Ct,lg=new pt;lg.set(-1,0,0,0,1,0,0,0,1);function h1(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,$f(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,S=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f1(n,e,t,i){let s={},r={};function o(v,T){let S=T.program;i.uniformBlockBinding(v,S,s[v.id])}function a(v,T){let S=s[v.id];S===void 0&&(x(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(v,A);let E=e.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let T=n.createBuffer(),S=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(v){let T=s[v.id],S=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,p=S.length;E<p;E++){let _=S[E];if(Array.isArray(_))for(let D=0,C=_.length;D<C;D++)u(_[D],E,D,A);else u(_,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,T,S,A){if(h(v,T,S,A)===!0){let E=v.__offset,p=v.value;if(Array.isArray(p)){let _=0;for(let D=0;D<p.length;D++){let C=p[D],R=y(C,!0);d(C,v.__data,_),_+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function d(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function h(v,T,S,A){let E=v.value,p=T+"_"+S;if(Array.isArray(E)){A[p]===void 0&&(A[p]=[]);let _=A[p],D=!1;for(let C=0;C<E.length;C++)f(E[C],_,C)===!0&&(D=!0);return D}return f(E,A,p)}function f(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{let A=T[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function x(v){let T=v.uniforms,S=0,A=16;for(let p=0,_=T.length;p<_;p++){let D=Array.isArray(T[p])?T[p]:[T[p]];for(let C=0,R=D.length;C<R;C++){let I=D[C],L=Array.isArray(I.value)?I.value:[I.value],B=Array.isArray(T[p])||Array.isArray(I.value),V=S;for(let z=0,$=L.length;z<$;z++){let X=L[z],se=y(X,B),Se=S%A,Fe=Se%se.boundary,Je=Se+Fe;S+=Fe,Je!==0&&A-Je<se.storage&&(S+=A-Je),z===0&&(V=S),S+=se.storage}let q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((S-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}let E=S%A;return E>0&&(S+=A-E),v.__size=S,v.__cache={},this}function y(v,T){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function p1(){return Ui===null&&(Ui=new aa(d1,16,16,Es,gi),Ui.name="DFG_LUT",Ui.minFilter=Tn,Ui.magFilter=Tn,Ui.wrapS=Ai,Ui.wrapT=Ai,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Du=class{constructor(e={}){let{canvas:t=g0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Dn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let y=f,m=new Set([$c,Kc,Zc]),g=new Set([Dn,mi,so,Js,Xc,qc]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,p=[],_=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,I=null,L=null,B=null,V=null;this._outputColorSpace=Vt;let q=0,z=0,$=null,X=-1,se=null,Se=new Ot,Fe=new Ot,Je=null,oe=new dt(0),Me=0,J=t.width,he=t.height,O=1,ne=null,Pe=null,pe=new Ot(0,0,J,he),De=new Ot(0,0,J,he),qe=!1,ie=new ms,me=new _c,fe=!1,le=!1,ae=new Ct,P=new N,ue=new Ot,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function we(){return $===null?O:1}let F=i;function Ve(M,H){return t.getContext(M,H)}let Re,Ye,ye,tt,We,Ee,w,b,k,ge,ce,Ae,K,W,Y,Te,Ue,U,re,xe,Ce,G,_e;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Be,!1),F===null){let H="webgl2";if(F=Ve(H,M),F===null)throw Ve(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ut("WebGLRenderer: "+M.message),M}function Ze(){Re=new Tb(F),Re.init(),Ce=new a1(F,Re),Ye=new pb(F,Re,e,Ce),ye=new r1(F,Re),Ye.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),L=F.createFramebuffer(),B=F.createFramebuffer(),V=F.createFramebuffer(),tt=new Rb(F),We=new XE,Ee=new o1(F,Re,ye,We,Ye,Ce,tt),w=new Eb(C),b=new Av(F),G=new fb(F,b),k=new wb(F,b,tt,G),ge=new Pb(F,k,b,G,tt),U=new Cb(F,Ye,Ee),Y=new mb(We),ce=new WE(C,w,Re,Ye,G,Y),Ae=new h1(C,We),K=new YE,W=new QE(Re),Ue=new hb(C,w,ye,ge,x,c),Te=new s1(C,ge,Ye),_e=new f1(F,tt,Ye,ye),re=new db(F,Re,tt),xe=new Ab(F,Re,tt),tt.programs=ce.programs,C.capabilities=Ye,C.extensions=Re,C.properties=We,C.renderLists=K,C.shadowMap=Te,C.state=ye,C.info=tt}y!==Dn&&(D=new Lb(y,t.width,t.height,a,s,r));let Q=new md(C,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(M){M===void 0||M===O||(O=M,this.setSize(J,he,!1))},this.getSize=function(M){return M.set(J,he)},this.setSize=function(M,H,ee=!0){if(Q.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}J=M,he=H,t.width=Math.floor(M*O),t.height=Math.floor(H*O),ee===!0&&(t.style.width=M+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(J*O,he*O).floor()},this.setDrawingBufferSize=function(M,H,ee){J=M,he=H,O=ee,t.width=Math.floor(M*ee),t.height=Math.floor(H*ee),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,H)},this.setEffects=function(M){if(y===Dn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let H=0;H<M.length;H++)if(M[H].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Se)},this.getViewport=function(M){return M.copy(pe)},this.setViewport=function(M,H,ee,Z){M.isVector4?pe.set(M.x,M.y,M.z,M.w):pe.set(M,H,ee,Z),ye.viewport(Se.copy(pe).multiplyScalar(we()).round())},this.getScissor=function(M){return M.copy(De)},this.setScissor=function(M,H,ee,Z){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,H,ee,Z),ye.scissor(Fe.copy(De).multiplyScalar(we()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(M){ye.setScissorTest(qe=M)},this.setOpaqueSort=function(M){ne=M},this.setTransparentSort=function(M){Pe=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(M=!0,H=!0,ee=!0){let Z=0;if(M){let te=!1;if($!==null){let Ge=$.texture.format;te=m.has(Ge)}if(te){let Ge=$.texture.type,Qe=g.has(Ge),ze=Ue.getClearColor(),Ke=Ue.getClearAlpha(),rt=ze.r,ht=ze.g,_t=ze.b;Qe?(v[0]=rt,v[1]=ht,v[2]=_t,v[3]=Ke,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=rt,T[1]=ht,T[2]=_t,T[3]=Ke,F.clearBufferiv(F.COLOR,0,T))}else Z|=F.COLOR_BUFFER_BIT}H&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),I=M},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),D!==null&&D.dispose(),Ue.dispose(),K.dispose(),W.dispose(),Ee.dispose(),We.dispose(),w.dispose(),ge.dispose(),k.dispose(),G.dispose(),_e.dispose(),ce.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Pn),Q.removeEventListener("sessionend",us),Zn.stop()};function st(M){M.preventDefault(),ta("WebGLRenderer: Context Lost."),R=!0}function je(){ta("WebGLRenderer: Context Restored."),R=!1;let M=tt.autoReset,H=Te.enabled,ee=Te.autoUpdate,Z=Te.needsUpdate,te=Te.type;Ze(),tt.autoReset=M,Te.enabled=H,Te.autoUpdate=ee,Te.needsUpdate=Z,Te.type=te}function Be(M){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function nt(M){let H=M.target;H.removeEventListener("dispose",nt),At(H)}function At(M){qt(M),We.remove(M)}function qt(M){let H=We.get(M).programs;H!==void 0&&(H.forEach(function(ee){ce.releaseProgram(ee)}),(M.isShaderMaterial||M.isNodeMaterial)&&ce.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,ee,Z,te,Ge){H===null&&(H=de);let Qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,ze=Sr(M,H,ee,Z,te);ye.setMaterial(Z,Qe);let Ke=ee.index,rt=1;if(Z.wireframe===!0){if(Ke=k.getWireframeAttribute(ee),Ke===void 0)return;rt=2}let ht=ee.drawRange,_t=ee.attributes.position,it=ht.start*rt,mt=(ht.start+ht.count)*rt;Ge!==null&&(it=Math.max(it,Ge.start*rt),mt=Math.min(mt,(Ge.start+Ge.count)*rt)),Ke!==null?(it=Math.max(it,0),mt=Math.min(mt,Ke.count)):_t!=null&&(it=Math.max(it,0),mt=Math.min(mt,_t.count));let Rt=mt-it;if(Rt<0||Rt===1/0)return;G.setup(te,Z,ze,ee,Ke);let Nt,Pt=re;if(Ke!==null&&(Nt=b.get(Ke),Pt=xe,Pt.setIndex(Nt)),te.isMesh)Z.wireframe===!0?(ye.setLineWidth(Z.wireframeLinewidth*we()),Pt.setMode(F.LINES)):Pt.setMode(F.TRIANGLES);else if(te.isLine){let be=Z.linewidth;be===void 0&&(be=1),ye.setLineWidth(be*we()),te.isLineSegments?Pt.setMode(F.LINES):te.isLineLoop?Pt.setMode(F.LINE_LOOP):Pt.setMode(F.LINE_STRIP)}else te.isPoints?Pt.setMode(F.POINTS):te.isSprite&&Pt.setMode(F.TRIANGLES);if(te.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Pt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let be=te._multiDrawStarts,ve=te._multiDrawCounts,Ie=te._multiDrawCount,He=Ke?b.get(Ke).bytesPerElement:1,gt=We.get(Z).currentProgram.getUniforms();for(let St=0;St<Ie;St++)gt.setValue(F,"_gl_DrawID",St),Pt.render(be[St]/He,ve[St])}else if(te.isInstancedMesh)Pt.renderInstances(it,Rt,te.count);else if(ee.isInstancedBufferGeometry){let be=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ve=Math.min(ee.instanceCount,be);Pt.renderInstances(it,Rt,ve)}else Pt.render(it,Rt)};function Gi(M,H,ee,Z){I!==null&&M.isNodeMaterial&&I.setObject(Z,M),fe===!0&&Y.setState(M,ee,!1),M.transparent===!0&&M.side===Xt&&M.forceSinglePass===!1?(M.side=fn,M.needsUpdate=!0,Nn(M,H,Z),M.side=Ss,M.needsUpdate=!0,Nn(M,H,Z),M.side=Xt):Nn(M,H,Z)}this.compile=function(M,H,ee=null){ee===null&&(ee=M),I!==null&&I.renderStart(M,H,ee),E=W.get(ee),E.init(H),_.push(E),ee.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),M!==ee&&M.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),le=this.localClippingEnabled,fe=Y.init(this.clippingPlanes,le),fe===!0&&Y.setGlobalState(this.clippingPlanes,H),I!==null&&Te.render(E.state.shadowsArray,ee,H);let Z=new Set;return M.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ge=te.material;if(Ge)if(Array.isArray(Ge))for(let Qe=0;Qe<Ge.length;Qe++){let ze=Ge[Qe];Gi(ze,ee,H,te),Z.add(ze)}else Gi(Ge,ee,H,te),Z.add(Ge)}),E=_.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(M,H,ee=null){let Z=this.compile(M,H,ee);return new Promise(te=>{function Ge(){if(Z.forEach(function(Qe){let Ke=We.get(Qe).currentProgram;(Ke===void 0||Ke.isReady())&&Z.delete(Qe)}),Z.size===0){te(M);return}setTimeout(Ge,10)}Re.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let bn=null;function Fs(M){bn&&bn(M)}function Pn(){Zn.stop()}function us(){Zn.start()}let Zn=new j0;Zn.setAnimationLoop(Fs),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(M){bn=M,Q.setAnimationLoop(M),M===null?Zn.stop():Zn.start()},Q.addEventListener("sessionstart",Pn),Q.addEventListener("sessionend",us),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(M,H);let ee=Q.enabled===!0&&Q.isPresenting===!0,Z=D!==null&&($===null||ee)&&D.begin(C,$);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,H,$),E=W.get(M,_.length),E.init(H),E.state.textureUnits=Ee.getTextureUnits(),_.push(E),ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?me.setFromArrayCamera(H):ie.setFromProjectionMatrix(ae,$n,H.reversedDepth),le=this.localClippingEnabled,fe=Y.init(this.clippingPlanes,le),A=K.get(M,p.length),A.init(),p.push(A),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let Qe=C.xr.getDepthSensingMesh();Qe!==null&&Us(Qe,H,-1/0,C.sortObjects)}Us(M,H,0,C.sortObjects),A.finish(),I!==null&&I.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(ne,Pe),Oe=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Oe&&Ue.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Y.beginShadows();let te=E.state.shadowsArray;if(Te.render(te,M,H),fe===!0&&Y.endShadows(),(Z&&D.hasRenderPass())===!1){let Qe=A.opaque,ze=A.transmissive;if(E.setupLights(),H.isArrayCamera){let Ke=H.cameras;if(ze.length>0)for(let rt=0,ht=Ke.length;rt<ht;rt++){let _t=Ke[rt];Wi(Qe,ze,M,_t)}Oe&&Ue.render(M);for(let rt=0,ht=Ke.length;rt<ht;rt++){let _t=Ke[rt];Oo(A,M,_t,_t.viewport)}}else ze.length>0&&Wi(Qe,ze,M,H),Oe&&Ue.render(M),Oo(A,M,H)}$!==null&&z===0&&(Ee.updateMultisampleRenderTarget($),Ee.updateRenderTargetMipmap($)),Z&&D.end(C),M.isScene===!0&&M.onAfterRender(C,M,H),G.resetDefaultState(),X=-1,se=null,_.pop(),_.length>0?(E=_[_.length-1],Ee.setTextureUnits(E.state.textureUnits),fe===!0&&Y.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,I!==null&&I.renderEnd()};function Us(M,H,ee,Z){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)ee=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Qe=H.isArrayCamera?me:ie;if(!M.frustumCulled||M.intersectsFrustum(Qe)){Z&&ue.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ae);let ze=ge.update(M),Ke=M.material;Ke.visible&&A.push(M,ze,Ke,ee,ue.z,null,H)}}else if(M.isMesh||M.isLine||M.isPoints){let Qe=H.isArrayCamera?me:ie;if(!M.frustumCulled||M.intersectsFrustum(Qe)){let ze=ge.update(M),Ke=M.material;if(Z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ue.copy(M.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ue.copy(ze.boundingSphere.center)),ue.applyMatrix4(M.matrixWorld).applyMatrix4(ae)),Array.isArray(Ke)){let rt=ze.groups;for(let ht=0,_t=rt.length;ht<_t;ht++){let it=rt[ht],mt=Ke[it.materialIndex];mt&&mt.visible&&A.push(M,ze,mt,ee,ue.z,it,H)}}else Ke.visible&&A.push(M,ze,Ke,ee,ue.z,null,H)}}}let Ge=M.children;for(let Qe=0,ze=Ge.length;Qe<ze;Qe++)Us(Ge[Qe],H,ee,Z)}function Oo(M,H,ee,Z){let{opaque:te,transmissive:Ge,transparent:Qe}=M;E.setupLightsView(ee),fe===!0&&Y.setGlobalState(C.clippingPlanes,ee),Z&&ye.viewport(Se.copy(Z)),te.length>0&&ai(te,H,ee),Ge.length>0&&ai(Ge,H,ee),Qe.length>0&&ai(Qe,H,ee),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Wi(M,H,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let it=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Hn(1,1,{generateMipmaps:!0,type:it?gi:Dn,minFilter:$s,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Ge=E.state.transmissionRenderTarget[Z.id],Qe=Z.viewport||Se;Ge.setSize(Qe.z*C.transmissionResolutionScale,Qe.w*C.transmissionResolutionScale);let ze=C.getRenderTarget(),Ke=C.getActiveCubeFace(),rt=C.getActiveMipmapLevel();C.setRenderTarget(Ge),C.getClearColor(oe),Me=C.getClearAlpha(),Me<1&&C.setClearColor(16777215,.5),C.clear(),Oe&&Ue.render(ee);let ht=C.toneMapping;C.toneMapping=Ni;let _t=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),fe===!0&&Y.setGlobalState(C.clippingPlanes,Z),ai(M,ee,Z),Ee.updateMultisampleRenderTarget(Ge),Ee.updateRenderTargetMipmap(Ge),Re.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,Rt=H.length;mt<Rt;mt++){let Nt=H[mt],{object:Pt,geometry:be,material:ve,group:Ie}=Nt;if(ve.side===Xt&&Pt.layers.test(Z.layers)){let He=ve.side;ve.side=fn,ve.needsUpdate=!0,Xi(Pt,ee,Z,be,ve,Ie),ve.side=He,ve.needsUpdate=!0,it=!0}}it===!0&&(Ee.updateMultisampleRenderTarget(Ge),Ee.updateRenderTargetMipmap(Ge))}C.setRenderTarget(ze,Ke,rt),C.setClearColor(oe,Me),_t!==void 0&&(Z.viewport=_t),C.toneMapping=ht}function ai(M,H,ee){let Z=H.isScene===!0?H.overrideMaterial:null;for(let te=0,Ge=M.length;te<Ge;te++){let Qe=M[te],{object:ze,geometry:Ke,group:rt}=Qe,ht=Qe.material;ht.allowOverride===!0&&Z!==null&&(ht=Z),ze.layers.test(ee.layers)&&Xi(ze,H,ee,Ke,ht,rt)}}function Xi(M,H,ee,Z,te,Ge){I!==null&&te.isNodeMaterial&&I.setObject(M,te),M.onBeforeRender(C,H,ee,Z,te,Ge),M.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),te.onBeforeRender(C,H,ee,Z,M,Ge),te.transparent===!0&&te.side===Xt&&te.forceSinglePass===!1?(te.side=fn,te.needsUpdate=!0,C.renderBufferDirect(ee,H,Z,te,M,Ge),te.side=Ss,te.needsUpdate=!0,C.renderBufferDirect(ee,H,Z,te,M,Ge),te.side=Xt):C.renderBufferDirect(ee,H,Z,te,M,Ge),M.onAfterRender(C,H,ee,Z,te,Ge)}function Os(M){let H=0;for(let ee of M)ee.texture!==null&&H++;return H}function Nn(M,H,ee){H.isScene!==!0&&(H=de);let Z=We.get(M),te=E.state.lights,Ge=E.state.shadowsArray,Qe=te.state.version,ze=ce.getParameters(M,te.state,Ge,H,ee,E.state.lightProbeGridArray),Ke=ce.getProgramCacheKey(ze),rt=Z.programs;Z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Z.envMap=w.get(M.envMap||Z.environment,ht),Z.envMapRotation=Z.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,rt===void 0&&(M.addEventListener("dispose",nt),rt=new Map,Z.programs=rt,Z.programVariants=new Map);let _t=rt.get(Ke);if(_t!==void 0){if(Z.currentProgram===_t&&Z.lightsStateVersion===Qe)return In(M,ze),_t}else ze.uniforms=ce.getUniforms(M),I!==null&&M.isNodeMaterial&&I.build(M,ee,ze),M.onBeforeCompile(ze,C),_t=ce.acquireProgram(ze,Ke),rt.set(Ke,_t),Z.uniforms=ze.uniforms;let it=Z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(it.clippingPlanes=Y.uniform),In(M,ze),Z.needsLights=at(M),Z.lightsStateVersion=Qe,Z.needsLights&&(it.ambientLightColor.value=te.state.ambient,it.sunLights.value=te.state.sun,it.sunLightShadows.value=te.state.sunShadow,it.directionalLights.value=te.state.directional,it.directionalLightShadows.value=te.state.directionalShadow,it.spotLights.value=te.state.spot,it.spotLightShadows.value=te.state.spotShadow,it.rectAreaLights.value=te.state.rectArea,it.ltc_1.value=te.state.rectAreaLTC1,it.ltc_2.value=te.state.rectAreaLTC2,it.pointLights.value=te.state.point,it.pointLightShadows.value=te.state.pointShadow,it.hemisphereLights.value=te.state.hemi,it.sunShadowMatrix.value=te.state.sunShadowMatrix,it.sunShadowCascade.value=te.state.sunShadowCascade,it.directionalShadowMatrix.value=te.state.directionalShadowMatrix,it.spotLightMatrix.value=te.state.spotLightMatrix,it.spotLightMap.value=te.state.spotLightMap,it.pointShadowMatrix.value=te.state.pointShadowMatrix),Z.numLightProbeGrids=Os(E.state.lightProbeGridArray),Z.currentProgram=_t,Z.uniformsList=null,_t}function $t(M,H,ee,Z,te){let Ge=We.get(M),Qe=Ge.currentProgram.id+","+Z+","+te,ze=Ge.programVariants.get(Qe);return ze===void 0?(ze=Nn(M,H,ee),Ge.programVariants.set(Qe,ze)):(Ge.currentProgram=ze,Ge.uniformsList=null,Ge.outputColorSpace=Z,Ge.toneMapping=te),ze}function rn(M){if(M.uniformsList===null){let H=M.currentProgram.getUniforms();M.uniformsList=ro.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function In(M,H){let ee=We.get(M);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function Sr(M,H,ee,Z,te){H.isScene!==!0&&(H=de),Ee.resetTextureUnits();let Ge=H.fog,Qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,ze=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Tt.workingColorSpace,Ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,rt=w.get(Z.envMap||Qe,Ke),ht=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,_t=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),it=!!ee.morphAttributes.position,mt=!!ee.morphAttributes.normal,Rt=!!ee.morphAttributes.color,Nt=Ni;Z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Nt=C.toneMapping);let Pt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,be=Pt!==void 0?Pt.length:0,ve=We.get(Z),Ie=E.state.lights;if(fe===!0&&(le===!0||M!==se)){let Bt=M===se&&Z.id===X;Y.setState(Z,M,Bt)}let He=!1,gt=!1;Z.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==Ie.state.version||te.isBatchedMesh&&ve.batching===!1||!te.isBatchedMesh&&ve.batching===!0||te.isBatchedMesh&&ve.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&ve.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&ve.instancing===!1||!te.isInstancedMesh&&ve.instancing===!0||te.isSkinnedMesh&&ve.skinning===!1||!te.isSkinnedMesh&&ve.skinning===!0||te.isInstancedMesh&&ve.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ve.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ve.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ve.instancingMorph===!1&&te.morphTexture!==null||ve.envMap!==rt||Z.fog===!0&&ve.fog!==Ge||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Y.numPlanes||ve.numIntersection!==Y.numIntersection)||ve.vertexAlphas!==ht||ve.vertexTangents!==_t||ve.morphTargets!==it||ve.morphNormals!==mt||ve.morphColors!==Rt||ve.morphTargetsCount!==be||ve.numLightProbeGrids!==Os(E.state.lightProbeGridArray)?He=!0:(ve.outputColorSpace!==ze||ve.toneMapping!==Nt)&&(gt=!0):(He=!0,ve.__version=Z.version);let St=ve.currentProgram;(He===!0||gt===!0)&&(St=gt===!0?$t(Z,H,te,ze,Nt):Nn(Z,H,te),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,St,ve));let Lt=!1,Gt=!1,on=!1,xt=St.getUniforms(),Jt=ve.uniforms;if(ye.useProgram(St.program)&&(Lt=!0,Gt=!0,on=!0),Z.id!==X&&(X=Z.id,Gt=!0),Lt||se!==M){ye.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),xt.setValue(F,"projectionMatrix",M.projectionMatrix),xt.setValue(F,"viewMatrix",M.matrixWorldInverse);let an=xt.map.cameraPosition;an!==void 0&&an.setValue(F,P.setFromMatrixPosition(M.matrixWorld)),Ye.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),se!==M&&(se=M,Gt=!0,on=!0)}if(ve.needsLights&&(Ie.state.sunShadowMap.length>0&&xt.setValue(F,"sunShadowMap",Ie.state.sunShadowMap,Ee),Ie.state.directionalShadowMap.length>0&&xt.setValue(F,"directionalShadowMap",Ie.state.directionalShadowMap,Ee),Ie.state.spotShadowMap.length>0&&xt.setValue(F,"spotShadowMap",Ie.state.spotShadowMap,Ee),Ie.state.pointShadowMap.length>0&&xt.setValue(F,"pointShadowMap",Ie.state.pointShadowMap,Ee)),te.isSkinnedMesh){xt.setOptional(F,te,"bindMatrix"),xt.setOptional(F,te,"bindMatrixInverse");let Bt=te.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),xt.setValue(F,"boneTexture",Bt.boneTexture,Ee))}te.isBatchedMesh&&(xt.setOptional(F,te,"batchingTexture"),xt.setValue(F,"batchingTexture",te._matricesTexture,Ee),xt.setOptional(F,te,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",te._indirectTexture,Ee),xt.setOptional(F,te,"batchingColorTexture"),te._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",te._colorsTexture,Ee));let Fn=ee.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&U.update(te,ee,St),(Gt||ve.receiveShadow!==te.receiveShadow)&&(ve.receiveShadow=te.receiveShadow,xt.setValue(F,"receiveShadow",te.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(Jt.envMapIntensity.value=H.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=p1()),Gt){if(xt.setValue(F,"toneMappingExposure",C.toneMappingExposure),ve.needsLights&&Ne(Jt,on),Ge&&Z.fog===!0&&Ae.refreshFogUniforms(Jt,Ge),Ae.refreshMaterialUniforms(Jt,Z,O,he,E.state.transmissionRenderTarget[M.id]),ve.needsLights&&ve.numLightProbeGrids>0){let Bt=S,an=0;for(let Ei of E.state.lightProbeGridArray)Ei.texture!==null&&(Bt.textures[an]=Ei.texture,Bt.min[an]=Ei.boundingBox.min,Bt.max[an]=Ei.boundingBox.max,Bt.resolution[an]=Ei.resolution,Bt.intensity[an]=Ei.intensity,an++);for(let Ei in Bt)Bt[Ei].length=an;Jt.probesSH.value=Bt.textures,Jt.probesMin.value=Bt.min,Jt.probesMax.value=Bt.max,Jt.probesResolution.value=Bt.resolution,Jt.probesIntensity.value=Bt.intensity}ro.upload(F,rn(ve),Jt,Ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ro.upload(F,rn(ve),Jt,Ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(F,"center",te.center),xt.setValue(F,"modelViewMatrix",te.modelViewMatrix),xt.setValue(F,"normalMatrix",te.normalMatrix),xt.setValue(F,"modelMatrix",te.matrixWorld),Z.uniformsGroups!==void 0){let Bt=Z.uniformsGroups;for(let an=0,Ei=Bt.length;an<Ei;an++){let $p=Bt[an];_e.update($p,St),_e.bind($p,St)}}return St}function Ne(M,H){M.ambientLightColor.needsUpdate=H,M.sunLights.needsUpdate=H,M.sunLightShadows.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function at(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(M,H,ee){let Z=We.get(M);Z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),We.get(M.texture).__webglTexture=H,We.get(M.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,H){let ee=We.get(M);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,ee=0){$=M,q=H,z=ee;let Z=null,te=!1,Ge=!1;if(M){let ze=We.get(M);if(ze.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(F.FRAMEBUFFER,ze.__webglFramebuffer),Se.copy(M.viewport),Fe.copy(M.scissor),Je=M.scissorTest,ye.viewport(Se),ye.scissor(Fe),ye.setScissorTest(Je),X=-1;return}else if(ze.__webglFramebuffer===void 0)Ee.setupRenderTarget(M);else if(ze.__hasExternalTextures)Ee.rebindTextures(M,We.get(M.texture).__webglTexture,We.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ht=M.depthTexture;if(ze.__boundDepthTexture!==ht){if(ht!==null&&We.has(ht)&&(M.width!==ht.image.width||M.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(M)}}let Ke=M.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ge=!0);let rt=We.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(rt[H])?Z=rt[H][ee]:Z=rt[H],te=!0):M.samples>0&&Ee.useMultisampledRTT(M)===!1?Z=We.get(M).__webglMultisampledFramebuffer:Array.isArray(rt)?Z=rt[ee]:Z=rt,Se.copy(M.viewport),Fe.copy(M.scissor),Je=M.scissorTest}else Se.copy(pe).multiplyScalar(O).round(),Fe.copy(De).multiplyScalar(O).round(),Je=qe;if(ee!==0&&(Z=L),ye.bindFramebuffer(F.FRAMEBUFFER,Z)&&ye.drawBuffers(M,Z),ye.viewport(Se),ye.scissor(Fe),ye.setScissorTest(Je),te){let ze=We.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,ze.__webglTexture,ee)}else if(Ge){let ze=H;for(let Ke=0;Ke<M.textures.length;Ke++){let rt=We.get(M.textures[Ke]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ke,rt.__webglTexture,ee,ze)}}else if(M!==null&&ee!==0){let ze=We.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,ee)}X=-1};function Xe(M){let H=We.get(M);return(H.__readFormat!==M.format||H.__readType!==M.type)&&(H.__readFormat=M.format,H.__readType=M.type,H.__formatReadable=Ye.textureFormatReadable(M.format),H.__typeReadable=Ye.textureTypeReadable(M.type)),H}this.readRenderTargetPixels=function(M,H,ee,Z,te,Ge,Qe,ze=0){if(!(M&&M.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ke=Ke[Qe]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke){let rt=ye.getBoundFramebuffer(F.READ_FRAMEBUFFER);ye.bindFramebuffer(F.READ_FRAMEBUFFER,Ke);try{let ht=M.textures[ze],_t=ht.format,it=ht.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ze);let mt=Xe(ht);if(mt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-Z&&ee>=0&&ee<=M.height-te&&F.readPixels(H,ee,Z,te,Ce.convert(_t),Ce.convert(it),Ge)}finally{ye.bindFramebuffer(F.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(M,H,ee,Z,te,Ge,Qe,ze=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ke=Ke[Qe]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke)if(H>=0&&H<=M.width-Z&&ee>=0&&ee<=M.height-te){let rt=ye.getBoundFramebuffer(F.READ_FRAMEBUFFER);ye.bindFramebuffer(F.READ_FRAMEBUFFER,Ke);let ht=M.textures[ze],_t=ht.format,it=ht.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ze);let mt=Xe(ht);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,Ge.byteLength,F.STREAM_READ),F.readPixels(H,ee,Z,te,Ce.convert(_t),Ce.convert(it),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(F.READ_FRAMEBUFFER,rt);let Nt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await y0(F,Nt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Rt),F.deleteSync(Nt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,H=null,ee=0){let Z=Math.pow(2,-ee),te=Math.floor(M.image.width*Z),Ge=Math.floor(M.image.height*Z),Qe=H!==null?H.x:0,ze=H!==null?H.y:0;Ee.setTexture2D(M,0),ye.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,ee,0,0,Qe,ze,te,Ge),ye.unbindTexture()},this.copyTextureToTexture=function(M,H,ee=null,Z=null,te=0,Ge=0){let Qe,ze,Ke,rt,ht,_t,it,mt,Rt,Nt=M.isCompressedTexture?M.mipmaps[Ge]:M.image;if(ee!==null)Qe=ee.max.x-ee.min.x,ze=ee.max.y-ee.min.y,Ke=ee.isBox3?ee.max.z-ee.min.z:1,rt=ee.min.x,ht=ee.min.y,_t=ee.isBox3?ee.min.z:0;else{let xt=Math.pow(2,-te);Qe=Math.floor(M.width*xt),ze=Math.floor(M.height*xt),M.isDataArrayTexture?Ke=Nt.depth:M.isData3DTexture?Ke=Math.floor(Nt.depth*xt):Ke=1,rt=0,ht=0,_t=0}Z!==null?(it=Z.x,mt=Z.y,Rt=Z.z):(it=0,mt=0,Rt=0);let Pt=Ce.convert(H.format),be=Ce.convert(H.type),ve;H.isData3DTexture?(Ee.setTexture3D(H,0),ve=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ee.setTexture2DArray(H,0),ve=F.TEXTURE_2D_ARRAY):(Ee.setTexture2D(H,0),ve=F.TEXTURE_2D),ye.activeTexture(F.TEXTURE0),ye.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),ye.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ye.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let Ie=ye.getParameter(F.UNPACK_ROW_LENGTH),He=ye.getParameter(F.UNPACK_IMAGE_HEIGHT),gt=ye.getParameter(F.UNPACK_SKIP_PIXELS),St=ye.getParameter(F.UNPACK_SKIP_ROWS),Lt=ye.getParameter(F.UNPACK_SKIP_IMAGES);ye.pixelStorei(F.UNPACK_ROW_LENGTH,Nt.width),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Nt.height),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,rt),ye.pixelStorei(F.UNPACK_SKIP_ROWS,ht),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,_t);let Gt=M.isDataArrayTexture||M.isData3DTexture,on=H.isDataArrayTexture||H.isData3DTexture;if(M.isDepthTexture){let xt=We.get(M),Jt=We.get(H),Fn=We.get(xt.__renderTarget),Bt=We.get(Jt.__renderTarget);ye.bindFramebuffer(F.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let an=0;an<Ke;an++)Gt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(M).__webglTexture,te,_t+an),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(H).__webglTexture,Ge,Rt+an)),F.blitFramebuffer(rt,ht,rt+Qe,ht+ze,it,mt,it+Qe,mt+ze,F.DEPTH_BUFFER_BIT,F.NEAREST);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(te!==0||M.isRenderTargetTexture||We.has(M)){let xt=We.get(M),Jt=We.get(H);ye.bindFramebuffer(F.READ_FRAMEBUFFER,B),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Fn=0;Fn<Ke;Fn++)Gt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,te,_t+Fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,te),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,Ge,Rt+Fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,Ge),te!==0?F.blitFramebuffer(rt,ht,rt+Qe,ht+ze,it,mt,it+Qe,mt+ze,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(ve,Ge,it,mt,Rt+Fn,rt,ht,Qe,ze):F.copyTexSubImage2D(ve,Ge,it,mt,rt,ht,Qe,ze);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(ve,Ge,it,mt,Rt,Qe,ze,Ke,Pt,be,Nt.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(ve,Ge,it,mt,Rt,Nt.width,Nt.height,Ke,Pt,Nt.data):F.texSubImage3D(ve,Ge,it,mt,Rt,Qe,ze,Ke,Pt,be,Nt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ge,it,mt,Qe,ze,Pt,be,Nt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ge,it,mt,Nt.width,Nt.height,Pt,Nt.data):F.texSubImage2D(F.TEXTURE_2D,Ge,it,mt,Qe,ze,Pt,be,Nt);ye.pixelStorei(F.UNPACK_ROW_LENGTH,Ie),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,He),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,gt),ye.pixelStorei(F.UNPACK_SKIP_ROWS,St),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,Lt),Ge===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&F.generateMipmap(ve),ye.unbindTexture()},this.initRenderTarget=function(M){We.get(M).__webglFramebuffer===void 0&&Ee.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ee.setTextureCube(M,0):M.isData3DTexture?Ee.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ee.setTexture2DArray(M,0):Ee.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){q=0,z=0,$=null,ye.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var Uu=class extends Gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new bt;e.deleteAttribute("uv");let t=new ke({side:fn}),i=new ke,s=new Ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new j(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ca(e,i,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new j(e,uo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new j(e,uo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new j(e,uo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new j(e,uo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new j(e,uo(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new j(e,uo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function uo(n){return new Ra({color:0,emissive:16777215,emissiveIntensity:n})}var Ou=class{constructor(e){this.stop=()=>{for(let i of this.animations)i.stop()};let t=new Set;for(let i of e)i&&t.add(i.grouped||i);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(i=>i.attachTimeline(e));return()=>{t.forEach((i,s)=>{i&&i(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return cg(this.animations,"duration")}get iterationDuration(){return cg(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function cg(n,e){let t=0;for(let i=0;i<n.length;i++){let s=n[i][e];s!==null&&s>t&&(t=s)}return t}var ho=class extends Ou{then(e,t){return this.finished.finally(e).then(()=>{})}};function gd(n,e){n.indexOf(e)===-1&&n.push(e)}function ns(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var Wn=(n,e,t)=>t>e?e:t<n?n:t;var dn={};var Ya=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var Qs=n=>typeof n=="object"&&n!==null;var Za=n=>/^0[^.\s]+$/u.test(n);function xd(n){let e;return()=>(e===void 0&&(e=n()),e)}var is=n=>n;var Ka=(...n)=>n.reduce((e,t)=>i=>t(e(i)));var er=(n,e,t)=>{let i=e-n;return i?(t-n)/i:1};var fo=class{constructor(){this.subscriptions=[]}add(e){return gd(this.subscriptions,e),()=>this.remove(e)}remove(e){ns(this.subscriptions,e)}notify(e,t,i){let s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](e,t,i);else for(let r=0;r<s;r++){let o=this.subscriptions[r];o&&o(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var pn=n=>n*1e3,Xn=n=>n/1e3;var yd=(n,e)=>e?n*(1e3/e):0;var ug=(n,e,t)=>{let i=e-n;return((t-n)%i+i)%i+n};var _d=(n,e,t)=>n*(3*(1-n)*((1-n)*e+n*t)+n*n);function ws(n,e,t,i){return n===e&&t===i?is:s=>{let r=0,o=1,a=s;for(let c=0;;c++){a>=r&&a<=o||(a=(r+o)/2);let l=_d(a,n,t)-s;if(l*l<1e-28||c===40)break;l>0?o=a:r=a,a-=l*1e-7/(_d(a+1e-7,n,t)-s-l)}return _d(a,e,i)}}var Bu=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2;var tr=n=>e=>1-n(1-e);var vd=ws(.33,1.53,.69,.99),$a=tr(vd),hg=Bu($a);var fg=n=>n>=1?1:(n*=2)<1?.5*$a(n):.5*(2-Math.pow(2,-10*(n-1)));var Hu=n=>1-Math.sin(Math.acos(n)),dg=tr(Hu),pg=Bu(Hu);var Md=ws(.42,0,1,1),Sd=ws(0,0,.58,1),po=ws(.42,0,.58,1);var ss=n=>Array.isArray(n)&&typeof n[0]!="number";function Ja(n,e){return ss(n)?n[ug(0,n.length,e)]:n}var nr=n=>Array.isArray(n)&&typeof n[0]=="number";var m1={linear:is,easeIn:Md,easeInOut:po,easeOut:Sd,circIn:Hu,circInOut:pg,circOut:dg,backIn:$a,backInOut:hg,backOut:vd,anticipate:fg},g1=n=>typeof n=="string",rs=n=>{if(nr(n)){typeof process<"u";let[e,t,i,s]=n;return ws(e,t,i,s)}else if(g1(n))return typeof process<"u",m1[n];return n};var mn={delta:0,timestamp:0,isProcessing:!1};var Vu;function x1(){Vu=void 0}var kt={now:()=>(Vu===void 0&&kt.set(mn.isProcessing||dn.useManualTiming?mn.timestamp:performance.now()),Vu),set:n=>{Vu=n,queueMicrotask(x1)}};var ir=n=>n.startsWith("--");function sr(n,e,t){ir(e)?n.style.setProperty(e,t):n.style[e]=t}var mg=(n,e,t)=>n.animate(e,t),gg=(n,e,t)=>new Animation(new KeyframeEffect(n,e,t));function mo(n,{repeat:e,repeatType:t="loop"},i,s=1){let r,o,a=0;for(let u=0;u<n.length;u++){let d=n[u];d!==null&&(a++||(r=d),o=d)}let l=s<0||e&&t!=="loop"&&e%2===1?0:a-1;return!l||i===void 0?l?o:r:i}var rr=(n,e,t=10)=>{let i="",s=Math.max(Math.round(e/t),2);for(let r=0;r<s;r++)i+=Math.round(n(r/(s-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function go(n,e=50,t=2e4,i){let s=0,r=n.next(s);for(i?.push(r.value);!r.done&&s<t;)s+=e,r=n.next(s),i?.push(r.value);return s>=t?1/0:s}function or(n,e=100,t){let{keyframes:i,velocity:s}=n,r=i&&i[i.length-1]-i[0],o=t({...n,velocity:s&&r?s*e/r:s,keyframes:[0,e]}),a=Math.min(go(o),2e4);return{type:"keyframes",ease:c=>o.next(a*c).value/e,duration:Xn(a)}}var xg=100,yg=10,y1=1,_1=800,Mg=.3,v1=.3,M1=.01,S1=2,b1=.005,E1=.5,T1=.01,w1=10,_g=.05,Sg=n=>n<0?1/Math.max(1+n,_g):Math.max(1-n,_g);function bg(n,e){if(!(n>1))return 1;let t=Math.sqrt(n*n-1),i=n-t,s=n+t,r=2*t*Math.exp(-e)*(1+e);return Eg(o=>s*Math.exp(-i*o)-i*Math.exp(-s*o)-r,o=>Math.exp(-s*o)-Math.exp(-i*o),e)/e}function wd(n,e){return n*Math.sqrt(1-e*e)}var A1=12;function Eg(n,e,t){let i=t;for(let s=1;s<A1;s++)i=i-n(i)/e(i);return i}var Ed=.001;function R1({duration:n=_1,bounce:e=Mg}){let t,i,s=Sg(e);n=Wn(T1,w1,Xn(n)),s<1?(t=l=>{let u=l*s,d=u*n,h=wd(l,s),f=Math.exp(-d);return Ed-u/h*f},i=l=>{let d=l*s*n,h=s*s*l*l*n,f=Math.exp(-d),x=wd(l*l,s);return(-t(l)+Ed>0?-1:1)*-h*f/x}):(t=l=>{let u=Math.exp(-l*n),d=l*n+1;return-Ed+u*d},i=l=>{let u=Math.exp(-l*n),d=-l*(n*n);return u*d});let r=5/n,o=Eg(t,i,r),a=o*bg(s,o*n),c=a*a;return{stiffness:c,damping:s*2*Math.sqrt(c),duration:pn(n)}}var Ad=(n,e)=>(e?n>=0:n>0)&&n<1/0;function Td(n,e){if(Ad(n,e))return n}function Tg(n){let e=Td(n.stiffness),t=Td(n.damping,!0),i=Td(n.mass),s={...n,stiffness:e??xg,damping:t??yg,mass:i??y1,isResolvedFromDuration:!1,isTimeDefined:(e??t??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(s.isTimeDefined){if(n.visualDuration){let r=Sg(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*bg(r,2*Math.PI/1.2);s.stiffness=o*o,s.damping=2*r*Math.sqrt(s.stiffness)}else Object.assign(s,R1(s)),s.isResolvedFromDuration=!0;(!Ad(s.stiffness)||!Ad(s.damping,!0))&&(s.stiffness=xg,s.damping=yg)}return s}function vg(n=v1,e=Mg){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,i=t.keyframes[0],s=t.keyframes[t.keyframes.length-1],r={done:!1,value:i},{stiffness:o,damping:a,mass:c,duration:l,isResolvedFromDuration:u,isTimeDefined:d}=Tg(t),h=p=>u?0:-Xn(p),f=a/(2*Math.sqrt(o*c)),x=Xn(Math.sqrt(o/c)),y=f*x,m={target:s,delta:s-i,velocity:h(t.velocity)||0,restSpeed:0,restDelta:0},g=()=>{let p=Math.abs(m.delta)<5;m.restSpeed=t.restSpeed||(p?M1:S1),m.restDelta=t.restDelta||(p?b1:E1)};g();let v,T,S;if(f<1){let p=wd(x,f),_={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{_.A=(m.velocity+y*m.delta)/p,_.sinC=y*_.A+m.delta*p,_.cosC=y*m.delta-_.A*p};let D=C=>{C!==_.t&&(_.t=C,_.env=Math.exp(-y*C),_.sin=Math.sin(p*C),_.cos=Math.cos(p*C))};v=C=>(D(C),m.target-_.env*(_.A*_.sin+m.delta*_.cos)),T=C=>(D(C),_.env*(_.sinC*_.sin+_.cosC*_.cos))}else if(f===1){let p={C:0};S=()=>{p.C=m.velocity+x*m.delta},v=_=>m.target-Math.exp(-x*_)*(m.delta+p.C*_),T=_=>Math.exp(-x*_)*(x*p.C*_-m.velocity)}else{let p=x*Math.sqrt(f*f-1),_=y-p,D=y+p,C=p<1||d?1/0:300/p,R=(L,B)=>Math.exp(B>C?(y-L)*C-y*B:-L*B),I={S:0,F:0};S=()=>{let L=(m.velocity+y*m.delta)/p;I.S=(m.delta+L)/2,I.F=(m.delta-L)/2},v=L=>m.target-I.S*R(_,L)-I.F*R(D,L),T=L=>_*I.S*R(_,L)+D*I.F*R(D,L)}S();let A=u&&l||null,E={calculatedDuration:A,retarget:(p,_)=>{m.target=p[p.length-1],m.delta=m.target-p[0],m.velocity=h(_),t.restSpeed&&t.restDelta||g(),E.calculatedDuration=A,r.done=!1,S()},velocity:p=>pn(T(p)),next:p=>{let _=v(p);if(u)r.done=p>=l;else{let D=pn(T(p));r.done=Math.abs(D)<=m.restSpeed&&Math.abs(m.target-_)<=m.restDelta}return r.value=r.done?m.target:_,r},toString:()=>{let p=Math.min(go(E),2e4),_=rr(D=>E.next(p*D).value,p,30);return p+"ms "+_}};return E}var Bi=Object.assign(vg,{applyToOptions:n=>{let e=or(n,100,vg);return n.ease=e.ease,n.duration=pn(e.duration),n.type="keyframes",n}});function ar({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:s=10,bounceStiffness:r=500,modifyTarget:o,min:a,max:c,restDelta:l=.5,restSpeed:u}){let d=n[0],h={done:!1,value:d},f=p=>p<a||p>c,x=p=>a===void 0?c:c===void 0||Math.abs(a-p)<Math.abs(c-p)?a:c,y=t*e,m=d+y,g=o?o(m):m;g!==m&&(y=g-d);let v=p=>-y*Math.exp(-p/i),T=p=>{let _=v(p);h.done=Math.abs(_)<=l,h.value=h.done?g:p?g+_:d},S,A,E=p=>{f(h.value)&&(S=p,A=Bi({keyframes:[h.value,x(h.value)],velocity:-v(p)/i*1e3,damping:s,stiffness:r,restDelta:l,restSpeed:u}))};return E(0),{calculatedDuration:null,next:p=>{let _=!1;return!A&&S===void 0&&(_=!0,T(p),E(p)),S!==void 0&&p>=S?A.next(p-S):(!_&&T(p),h)}}}var zu=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function wg(n){let e=new Set,t=new Set,i=!1,s=!1,r,o=new Set,a;function c(u){o.has(u)&&(t.add(u),n());try{(r=u)(a)}catch(d){queueMicrotask(()=>{throw d})}}let l={schedule:(u,d=!1,h=!1)=>{let f=h&&i,x=f?e:t;return d&&o.add(u),f&&u!==r&&x.delete(u),x.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,i){s=!0;return}i=!0;let d=e;e=t,t=d,e.forEach(c),e.clear(),r=void 0,i=!1,s&&(s=!1,l.process(u))}};return l}var C1=40;function Ag(n,e,t={delta:0,timestamp:0,isProcessing:!1}){let i=!1,s=!0,r=()=>i=!0,o={},a={};for(let T of zu){let S=o[T]=wg(r);a[T]=(A,E=!1,p=!1)=>(i||g(),S.schedule(A,E,p))}let{setup:c,read:l,resolveKeyframes:u,preUpdate:d,update:h,preRender:f,render:x,postRender:y}=o,m=()=>{let T=dn.useManualTiming,S=T?t.timestamp:performance.now();i=!1,T||(t.delta=s?1e3/60:Math.max(Math.min(S-t.timestamp,C1),1)),t.timestamp=S,t.isProcessing=!0,c.process(t),l.process(t),u.process(t),d.process(t),h.process(t),f.process(t),x.process(t),y.process(t),t.isProcessing=!1,i&&e&&(s=!1,n(m))},g=()=>{i=!0,s=!0,t.isProcessing||n(m)};return{schedule:a,cancel:T=>{for(let S=0;S<zu.length;S++)o[zu[S]].cancel(T)},state:t,steps:o}}var Rg=Ag(typeof requestAnimationFrame<"u"?requestAnimationFrame:is,!0,mn),sn=Rg.schedule,Cg=Rg.cancel;var Pg=n=>{let e=({timestamp:t})=>n(t);return{start:(t=!0)=>sn.update(e,t),stop:()=>Cg(e),now:()=>mn.isProcessing?mn.timestamp:kt.now()}};var Hi=n=>Math.round(n*1e5)/1e5;var P1=n=>e=>typeof e=="string"&&e.startsWith(n);var I1=P1("var(--"),xo=n=>I1(n)?L1.test(n.split("/*")[0].trim()):!1,L1=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function ku(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var Rd=n=>typeof n=="number",Gu={test:Rd,parse:parseFloat,transform:n=>n},os={test:Rd,parse:parseFloat,transform:n=>Wn(0,1,n)},ja={test:Rd,parse:parseFloat,transform:n=>n,default:1};var Wu=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var Ig=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var yo=(n,e)=>t=>!!(typeof t=="string"&&Ig.test(t)&&t.startsWith(n)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Xu=(n,e,t)=>i=>{if(typeof i!="string")return i;let[s,r,o,a]=i.match(Wu);return{[n]:parseFloat(s),[e]:parseFloat(r),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var Cd={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(Wn(0,255,n))},Pd=({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+Cd.transform(n)+", "+Cd.transform(e)+", "+Cd.transform(t)+", "+Hi(os.transform(i))+")",As={test:yo("rgb","red"),parse:Xu("red","green","blue"),transform:Pd};var qu=(n,e,t)=>{let i=n.substring(1+e*t,1+(e+1)*t);return t>1?i:i+i};function D1(n){let e=n.length>5?2:1,t=qu(n,3,e);return{red:parseInt(qu(n,0,e),16),green:parseInt(qu(n,1,e),16),blue:parseInt(qu(n,2,e),16),alpha:t?parseInt(t,16)/255:1}}var Qa={test:yo("#"),parse:D1,transform:Pd};var el=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),yi=el("deg"),Rs=el("%"),et=el("px"),Lg=el("vh"),Dg=el("vw"),Id={...Rs,parse:n=>Rs.parse(n)/100,transform:n=>Rs.transform(n*100)};var Cs={test:yo("hsl","hue"),parse:Xu("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+Rs.transform(Hi(e))+", "+Rs.transform(Hi(t))+", "+Hi(os.transform(i))+")"};var _i={test:n=>As.test(n)||Qa.test(n)||Cs.test(n),parse:n=>As.test(n)?As.parse(n):Cs.test(n)?Cs.parse(n):Qa.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?As.transform(n):Cs.transform(n),getAnimatableNone:n=>{let e=_i.parse(n);return e.alpha=0,_i.transform(e)}};var N1=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,F1=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function U1(n){return isNaN(n)&&typeof n=="string"&&Ld(n)}var Fg="number",Ug="color",O1="var",B1="var(",Ng="${}",H1=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function Ld(n){let e=n.toString();return N1.test(e)||F1.test(e)}function _o(n){let e=n.toString(),t=[],i={color:[],number:[],var:[]},s=[],r=0,a=e.replace(H1,c=>(_i.test(c)?(i.color.push(r),s.push(Ug),t.push(_i.parse(c))):c.startsWith(B1)?(i.var.push(r),s.push(O1),t.push(c)):(i.number.push(r),s.push(Fg),t.push(parseFloat(c))),++r,Ng)).split(Ng);return{values:t,split:a,indexes:i,types:s}}function V1(n){return _o(n).values}function Yu({split:n,types:e}){let t=n.length;return i=>{let s="";for(let r=0;r<t;r++)if(s+=n[r],i[r]!==void 0){let o=e[r];o===Fg?s+=Hi(i[r]):o===Ug?s+=_i.transform(i[r]):s+=i[r]}return s}}function z1(n){return Yu(_o(n))}var k1=(n,e)=>typeof n=="number"?e?.trim().endsWith("/")?n:0:_i.test(n)?_i.getAnimatableNone(n):n;function G1(n){let e=_o(n);return Yu(e)(e.values.map((i,s)=>k1(i,e.split[s])))}var qn={test:U1,parse:V1,createTransformer:z1,getAnimatableNone:G1};function Dd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function Og({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let s=0,r=0,o=0;if(!e)s=r=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,c=2*t-a;s=Dd(c,a,n+1/3),r=Dd(c,a,n),o=Dd(c,a,n-1/3)}return{red:Math.round(s*255),green:Math.round(r*255),blue:Math.round(o*255),alpha:i}}function vo(n,e){return t=>t>0?e:n}var vi=(n,e,t)=>n+(e-n)*t,Nd=(n,e)=>t=>vi(n,e,t);var Fd=(n,e,t)=>{let i=n*n,s=t*(e*e-i)+i;return s<0?0:Math.sqrt(s)},W1=[Qa,As,Cs],X1=n=>W1.find(e=>e.test(n));function Bg(n){let e=X1(n);if(!e)return!1;let t=e.parse(n);return e===Cs&&(t=Og(t)),t}var Ud=(n,e)=>{let t=Bg(n),i=Bg(e);if(!t||!i)return vo(n,e);let s={...t};return r=>(s.red=Fd(t.red,i.red,r),s.green=Fd(t.green,i.green,r),s.blue=Fd(t.blue,i.blue,r),s.alpha=vi(t.alpha,i.alpha,r),As.transform(s))};var Zu=new Set(["none","hidden"]);function Hg(n,e){return Zu.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function Ku(n){return typeof n=="number"?Nd:typeof n=="string"?xo(n)?vo:_i.test(n)?Ud:Z1:Array.isArray(n)?Vg:typeof n=="object"?_i.test(n)?Ud:q1:vo}function Vg(n,e){let t=[...n],i=t.length,s=n.map((r,o)=>Ku(r)(r,e[o]));return r=>{for(let o=0;o<i;o++)t[o]=s[o](r);return t}}function q1(n,e){let t={...n,...e},i={};for(let s in t)n[s]!==void 0&&e[s]!==void 0&&(i[s]=Ku(n[s])(n[s],e[s]));return s=>{for(let r in i)t[r]=i[r](s);return t}}function Y1(n,e){let t=[],i={color:0,var:0,number:0};for(let s=0;s<e.values.length;s++){let r=e.types[s],o=n.indexes[r][i[r]],a=n.values[o]??0;t[s]=a,i[r]++}return t}var Z1=(n,e)=>{let t=_o(n),i=_o(e);return t.indexes.var.length===i.indexes.var.length&&t.indexes.color.length===i.indexes.color.length&&t.indexes.number.length>=i.indexes.number.length?Zu.has(n)&&!i.values.length||Zu.has(e)&&!t.values.length?Hg(n,e):Ka(Vg(Y1(t,i),i.values),Yu(i)):vo(n,e)};var zg=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function K1(n,e){let t=zg.exec(n);if(!t)return;let i=zg.exec(e);if(!i||t[2]!==i[2])return;let s=t[2],r=parseFloat(t[1]),o=parseFloat(i[1]);return a=>Hi(vi(r,o,a))+s}function Mo(n,e,t){if(typeof n=="number"&&typeof e=="number"&&typeof t=="number")return vi(n,e,t);if(typeof n=="string"&&typeof e=="string"){let s=K1(n,e);if(s)return s}return Ku(n)(n,e)}function $1(n,e,t){let i=[],s=dn.mix||Mo,r=n.length-1;for(let o=0;o<r;o++){let a=t?.(n[o],n[o+1])||s(n[o],n[o+1]);if(e){let c=Array.isArray(e)?e[o]||is:e;a=Ka(c,a)}i.push(a)}return i}function kg(n,e,{clamp:t=!0,ease:i,mixer:s}={}){let r=n.length;if(r===1)return()=>e[0];if(r===2&&e[0]===e[1])return()=>e[1];let o=n[0]===n[1];n[0]>n[r-1]&&(n=[...n].reverse(),e=[...e].reverse());let a=$1(e,i,s),c=a.length,l=u=>{if(o&&u<n[0])return e[0];let d=0;if(c>1)for(;d<n.length-2&&!(u<n[d+1]);d++);let h=er(n[d],n[d+1],u);return a[d](h)};return t?u=>l(Wn(n[0],n[r-1],u)):l}function lr(n){let e=[0],t=n.length-1;for(let i=1;i<=t;i++)e.push(i/t);return e}function Gg(n,e){return n.map(t=>t*e)}function J1(n,e){return n.map(()=>e||po).splice(0,n.length-1)}function ti(n){return j1(n,Mo,kg)}function j1({duration:n=300,keyframes:e,times:t,ease:i="easeInOut",mixer:s},r,o){let a=typeof e[0]=="number"?void 0:s,c=ss(i)?i.map(rs):rs(i)||po,l={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let x=1;x<e.length;x++)if(e[x]!==e[x-1]){if(u>=0){u=-2;break}u=x-1}}let d=t&&t.length===e.length?t:lr(e);if(u>=0||!o){let x=d[u]*n,y=d[u+1]*n,m=e[u],g=e[u+1],v=Array.isArray(c)?c[u]:c,T=(dn.mix||r)(m,g),S=e.length-2;return{calculatedDuration:n,next:A=>(l.value=u&&A<x?T(0):u<S&&(A>=y||!n)?typeof g=="number"?g:T(1):T(v(A>=y||!n?1:A<=x?0:(A-x)/(y-x))),l.done=A>=n,l)}}let h=Gg(d,n),f=o(h,e,{ease:Array.isArray(c)?c:J1(e,c),mixer:a});return{calculatedDuration:n,next:x=>(l.value=f(x),l.done=x>=n,l)}}var Q1={decay:ar,inertia:ar,spring:Bi};function $u(n,e){let{type:t}=n;typeof t=="string"&&(n.type=t==="tween"||t==="keyframes"?e:Q1[t])}function cr(n,e){let{options:t}=n;$u(t,ti);let{type:i,repeat:s=0,repeatDelay:r=0,repeatType:o,velocity:a=0}=t,{keyframes:c}=t,l=i||ti;if(e&&l===ti&&o!=="mirror"){Wg(n,t.duration??300,s,r),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,l!==ti&&typeof c[0]!="number"){let d=t.mixer?.(c[0],c[1])||Mo(c[0],c[1]);n.mixKeyframes=h=>d(h/100),c=[0,100]}let u=l(c===t.keyframes?t:{...t,keyframes:c});o==="mirror"&&(n.mirroredGenerator=l({...t,keyframes:[...c].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=go(u)),Wg(n,u.calculatedDuration,s,r),n.generator=u}function Wg(n,e,t,i){n.calculatedDuration=e,n.resolvedDuration=e+i,n.totalDuration=n.resolvedDuration*(t+1)-i}function Od(n,e,t){let{generator:i,totalDuration:s,mixKeyframes:r,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:c,repeat:l,repeatType:u,repeatDelay:d}=n.options;if(t){let y=n.delayState||(n.delayState={done:!1,value:void 0});return y.value=c[0],y}let h=e,f=i;if(l){let y=Math.min(e,s)/a,m=Math.floor(y),g=y%1;!g&&y>=1&&(g=1),g===1&&m--,m=Math.min(m,l+1),m%2&&(u==="reverse"?(g=1-g,d&&(g-=d/a)):u==="mirror"&&(f=o)),h=Wn(0,1,g)*a}let x=f.next(h);return r&&(x.value=r(x.value)),x}var eT=40,Xg=(n,e)=>e-n>eT&&!dn.useManualTiming?e:n;function tT(n,e){return{kind:n,animation:e,timestamp:kt.now(),frameTimestamp:mn.timestamp,frameIsProcessing:mn.isProcessing}}function qg(n,e,t){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...tT("animation-start",n),options:t?{...e,...t}:e})}catch{}}var tl=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var So=new WeakMap,Ju={};var nl=new Set,nT=0,al=(n,e)=>{e?nl.add(n):nl.delete(n),nT=nl.size},iT=6,il=new Map,as=new Map,Yg=n=>n.size>=iT,$g=()=>Yg(as)||Yg(il);var Qu=new Set,hr=1e3/60,sl=hr,eh=0,th=0,ur=0,rl=0,ju=0,Hd=0,ol=0,Bd,sT=()=>rl=performance.now(),Vd=4,Jg=()=>{let n=performance.now();if(!ur||n-rl>500)return ol=0;Hd+=Math.max(n-ol-Vd-1,0),ol=n,setTimeout(Jg,Vd)},nh={computer:2e3,touch:100,max:500},Zg,jg=()=>typeof matchMedia<"u"&&(Zg||(Zg=matchMedia("(pointer:coarse)"))).matches,zd=n=>Math.max(as.size,il.size)>n,Qg=()=>zd(jg()?nh.touch:nh.computer),Kg=n=>sl>hr*n&&eh>(zd(nh.max)&&jg()?zd(nh.max*2)?1/0:hr:Math.max(hr,th)/4),sh=!1,ih=0,kd=0,Gd=30,rT=n=>n.schedule(!0),Wd=n=>{sh=n,ih=12,kd=0,n?(Qu.forEach(rT),Qu.clear()):nl.forEach(ex)},oT=()=>{let{timestamp:n}=mn;if(ur&&n-ur<500&&(sl+=(Math.min(n-ur,100)-sl)*.1,eh+=(Math.max(Hd-ju,0)-eh)*.1,th+=(ju-th)*.1,hr=Math.max(4,Math.min(hr,sl))),ur=n,Hd=0,ju=(rl=performance.now())-n,!Bd&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;Bd=e.port2,e.port1.onmessage=()=>{ju+=performance.now()-rl,requestAnimationFrame(sT)}}ol||(ol=rl,setTimeout(Jg,Vd)),Bd?.postMessage(0),!(ih&&--ih)&&(sh?Kg(1.1)?kd=0:++kd>=Gd&&(Gd*=2,Wd(!1)):Kg(1.25)?Wd(!0):nl.forEach(ex))},ll=n=>!!(Ju.mark=Xd)&&$g()&&!sh&&Qg()&&!!Qu.add(n),ex=n=>n.isScrolling||ll(n)&&n.demote(!0),bo=n=>Qu.delete(n),tx=()=>{il=as,as=new Map,il.forEach((n,e)=>n?.animation?.state==="running"&&as.set(e,n)),$g()&&Qg()?oT():(Wd(!0),sh=!1,ih=ur=eh=th=0,sl=hr=1e3/60,Gd=30),il.size?sn.postRender(tx):ur=0},Xd=(n,e)=>{if(as.has(n)){e&&as.set(n,e);return}as.size||sn.postRender(tx),as.set(n,e)};var cl=class extends tl{constructor(e,t,i,s,r){super(),this.parent=e,this.options=t,this.value=i,this.plan=s,this.onDone=r,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>aT(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),cr(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&ix(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??lx(this.parent,this,lT(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,i){this.generator||cr(this);let{options:s,totalDuration:r}=this;return e-=s.delay||0,!i&&e>=r&&s.type!==ar?mo(s.keyframes,s,t?void 0:s.finalKeyframe):Od(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(ux(e,this),this.generator||cr(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let i=rx(this,...t);i.playbackRate=e.playbackSpeed,ul(e,i)}catch{}}sync(){ox(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(kt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===ar?this.sampleAt(kt.now()):Yd(this)),qd(this))}};function ix(n){Zd(n.parent,kt.now());let e=n.group=n.composition.join(n);e.isJS||e.schedule(!1)}function qd(n){let{parent:e,group:t}=n;n.isDone||e.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&bo(n),n.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(n),(n.native||t)&&hx(e)}function Yd(n){let{options:e}=n;return mo(e.keyframes,e,e.finalKeyframe,n.parent.playbackSpeed)}function aT(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),fx(n),uT(n.parent,n))}var oh={},Eo=class extends tl{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,i,s){let r=new cl(this,e,t,i,s);return this.tracks.push(r),this.numPending++,r}onTrackReady(e,t=e){qg(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:s,options:r}=e;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=s+(r.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){Kd(this),this.options.autoplay===!1?$d(this):wo(this,!1,!0),Ps(this,e=>ul(this,e))}pool(e,t,i){if(e.name==="transform"&&!i[0].pseudoElement&&(e.pooled=[t,i],ll(e)))return e.init();e.resolver=void 0;let s=cT(e,i),r;s&&Mi?.[0]===this&&Mi[1]===t&&Mi[2]===s?(Mi[4][e.name]=e.options.keyframes,r=Mi[3],rh.set(r,(rh.get(r)||1)+1),r.effect.setKeyframes(Mi[4]),Vi(e.native=r,e)):(r=rx(e,t,i),s&&r.effect.setKeyframes&&(Mi||queueMicrotask(()=>Mi=void 0),Mi=[this,t,s,r,sx]));let{duration:o,iterations:a}=i[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),ul(this,r)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;Zd(this,e);let{playbackSpeed:t,holdTime:i,totalDuration:s,tracks:r}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-s/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,c=i===null,l=this.state==="finished"&&c,u=this.state==="running"&&c,d=cx(this),h=this.numPending,f=0,x=!1;for(let y=0;y<r.length;y++){let m=r[y];if(m.isDone||m.isStopped||!m.isReady)continue;let{options:g}=m,v=g.delay||0,T=m.totalDuration,S=lx(this,m,o,d)-(a?v:-v),A=a?S<0:S>T,E=l?T:Math.max(S,0);if(x||(x=!0,this.currentTime=E),m.native||!l&&!this.isCancelling&&m.isAccelerated()){h++,f++;continue}if(A&&!l&&m.value.get?.()===g.keyframes[0]&&!m.plan.transition.onUpdate&&!m.value.passiveEffect){h++;continue}m.generator||cr(m);let p=Od(m,E,A),{value:_}=p,D=!A&&(a?m.calculatedDuration<1/0?E>=T:p.done:E<=0),C=l||u&&D;C&&g.type!==ar&&(_=Yd(m)),m.update(_),C?qd(m):h++}this.numOut&&(this.tracks=r.filter(y=>!y.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===f,!h&&(u||l)&&this.finish()}finish(){To(this,"finished"),hx(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||dx(this,e);this.isStopped=!0,Jd(this),this.state!=="idle"&&(To(this),ah(this,"onStop")),jd(this)}};function lT(n,e){return n.holdTime??Math.round((e-n.startTime)*n.playbackSpeed*1e4)/1e4}function ah(n,e){for(let t of n.tracks)t.isStopped||t.options[e]?.()}var Mi,sx,cT=({name:n,plan:e,options:{delay:t,times:i,keyframes:s}},[r,o])=>n!=="transform"&&n!=="opacity"||r.pseudoElement||o||i?"":[r.duration,r.easing,r.iterations,r.direction,t,s.length,e.base.allowFlatten]+"",rh=new WeakMap;function rx(n,e,[t,i]){let{name:s,keyframes:r,times:o,delay:a}=n.options,c=sx={[s]:r};o&&(c.offset=o),i&&(c.easing=i);let l=mg(e,c,{...t,delay:a});return Vi(n.native=l,n),l}function ul(n,e){if(n.isCancelled)return e.cancel();n.startTime!==null&&(n.state==="paused"?(e.pause(),e.currentTime=n.holdTime??0):(e.startTime=Zd(n,kt.now()),n.holdTime===null||(e.currentTime=n.holdTime)))}function Zd(n,e){return n.startTime===n.pendingStartTime&&(n.startTime=Xg(n.startTime,e)),n.pendingStartTime=void 0,n.startTime}function Ps(n,e,t){for(let i of n.tracks){let{native:s}=i;s&&!i.isStopped&&(t||!i.isScrolling)&&e(s,i)}}function ox(n,e){let t=kt.now(),{state:i,playbackSpeed:s}=n.parent,r=e(t);return n.value.setWithVelocity(i==="running"&&s?e(t-10):r,r,10),r}var ax=(n,e)=>n.sampleTime(n.at(e),!1,!0);function lx(n,{calculatedDuration:e,options:t},i,s=cx(n)){return s?i*(e+(t.delay||0))/s:i}function cx(n){return n.unfollow&&pn(n.iterationDuration)}function ux(n,e){let t=e.native,i=e.options.pseudoElement;e.native=void 0,Vi(t,e,!1),Mi?.[3]===t&&(Mi=void 0);let s=(rh.get(t)||1)-1,r=s>0;if(r&&rh.set(t,s),r&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&n.startTime!==null){let o=ox(e,a=>ax(e,a));i||px(e,o)}i||r||t.cancel()}function hx(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,To(n,"finished")),n.isInterrupted||n.notifyFinished())}function Kd(n){let{driver:e=Pg,startTime:t}=n.options;n.driver||(n.driver=e(s=>{n.tick(s),n.isOffloaded&&n.driver?.stop()})),ah(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=t??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function $d(n){n.state="paused",n.updateTime(kt.now()),n.holdTime=n.currentTime}function wo(n,e,t){for(let i of n.tracks){let{group:s}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(t?ix(i):s&&!s.isJS&&s.schedule(!1,e))}}function fx(n){let{value:e}=n;e.animation===n&&(e.animation=void 0)}function Jd(n){n.tracks.forEach(fx)}function jd(n){for(let e of n.tracks)e.group?.release(e)}function To(n,e="idle"){n.state=e,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function dx(n,e){if(e.pooled&&bo(e),e.native)ux(n,e);else if(e.isAccelerated())e.sync();else{let t=kt.now();e.isReady&&!e.isDone&&n.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(ax(e,t)))}}function uT(n,e){dx(n,e),e.group?.release(e),e.isReady||n.numPending--,e.isDone&&(e.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&To(n)}function hT(){let n=this.tracks;if(Vi(this),!n[0].options.pseudoElement){for(let e of n){let t=Yd(e);e.update(t),px(e,t)}this.cancel()}n.forEach(e=>e.isStopped||qd(e))}var px=(n,e)=>{let t=n.value.owner.current;t&&sr(t,n.name,e)};function Vi(n,e,t=!0){let i=n.tracks||[];for(let s of e?[e]:i)s.pooled&&al(s,!!e&&t);i=e?i.filter(s=>s!==e).concat(t?e:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?hT:null}var mx={};function lh(n,e){let t=xd(n);return()=>mx[e]??t()}var gx=lh(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var fr=n=>n*180/Math.PI,Qd=n=>{let e=fr(Math.atan2(n[1],n[0]));return ep(e)},fT={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Qd,rotateZ:Qd,skewX:n=>fr(Math.atan(n[1])),skewY:n=>fr(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},ep=n=>(n=n%360,n<0&&(n+=360),n),xx=Qd,yx=n=>Math.hypot(n[0],n[1]),_x=n=>Math.hypot(n[4],n[5]),dT={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:yx,scaleY:_x,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(yx(n)+_x(n))/2,rotateX:n=>ep(fr(Math.atan2(n[6],n[5]))),rotateY:n=>ep(fr(Math.atan2(-n[2],n[0]))),rotateZ:xx,rotate:xx,skewX:n=>fr(Math.atan(n[4])),skewY:n=>fr(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function ch(n){return n.includes("scale")?1:0}function uh(n,e){if(!n||n==="none")return ch(e);let t=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return ch(e);let i=(t[1]?dT:fT)[e],s=t[2].split(",").map(r=>parseFloat(r));return typeof i=="function"?i(s):s[i]}var tp=!1,np,ip;function vx(n){tp=!0;try{n()}finally{tp=!1,np=ip=void 0}}var Mx=(n,e)=>((!tp||n!==np)&&(np=n,ip=getComputedStyle(n).transform||"none"),uh(ip,e));var pT=new Set(["brightness","contrast","saturate","opacity"]);function mT(n){let[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;let[i]=t.match(Wu)||[];if(!i)return n;let s=t.replace(i,""),r=pT.has(e)?1:0;return i!==t&&(r*=100),e+"("+r+s+")"}var gT=/\b([a-z-]*)\(.*?\)/gu,Sx=Object.assign({},qn,{getAnimatableNone:n=>{let e=n.match(gT);return e?e.map(mT).join(" "):n}});var bx=Object.assign({},qn,{getAnimatableNone:n=>{let e=qn.parse(n);return qn.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var Ex,Tx,sp;function hh(n,e){return n===Ex&&e===Tx||(sp=(n==="filter"||n==="WebkitFilter"?Sx:n==="mask"||n==="WebkitMask"?bx:qn).getAnimatableNone(e),Ex=n,Tx=e),sp}function fh(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}var Yn=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Rn=new Set([...Yn,"pathRotation"]);var rp=n=>n===Gu||n===et,xT=new Set(["x","y","z"]),yT=Yn.filter(n=>!xT.has(n));function Cx(n){let e=[];return yT.forEach(t=>{let i=n.getValue(t);if(i!==void 0){let s=i.get(),r=ch(t);if(s===r)return;e.push([t,s]),i.set(r)}}),e}var Px=new Set(["bottom","right"]);function wx(n,e,t,i,s,r){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:c}=e()[t],l=c-a;return r==="border-box"?l:l-parseFloat(i)-parseFloat(s)}var Ax=({transform:n})=>uh(n,"x"),Rx=({transform:n})=>uh(n,"y"),dh={width:({width:n,paddingLeft:e="0",paddingRight:t="0",boxSizing:i},s)=>wx(n,s,"x",e,t,i),height:({height:n,paddingTop:e="0",paddingBottom:t="0",boxSizing:i},s)=>wx(n,s,"y",e,t,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},e)=>{let{y:t}=e();return parseFloat(n)+(t.max-t.min)},right:({left:n},e)=>{let{x:t}=e();return parseFloat(n)+(t.max-t.min)},x:Ax,y:Rx,translateX:Ax,translateY:Rx};var dr=new Set,op=!1,ap=!1,lp=!1;function Ix(){if(ap){let n=[],e=new Set,t=new Set;dr.forEach(s=>{s.needsMeasurement&&(n.push(s),e.add(s.element),Px.has(s.name)&&t.add(s.element))});let i=new Map;t.forEach(s=>{let r=Cx(s);r.length&&(i.set(s,r),s.render())}),n.forEach(s=>s.measureInitialState()),e.forEach(s=>{s.render();let r=i.get(s);r&&r.forEach(([o,a])=>{s.getValue(o)?.set(a)})}),n.forEach(s=>s.measureEndState()),n.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}ap=!1,op=!1,dr.forEach(n=>n.complete(lp)),dr.clear()}function Lx(){vx(()=>dr.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(ap=!0)}))}function Ro(){lp=!0,Lx(),Ix(),lp=!1}function _T(n,e,t){if(typeof n=="string"){if(Ya(n)||Za(n))return parseFloat(n);if(!qn.test(n)&&qn.test(t))return hh(e,t)}return n??void 0}function vT(n,e,t,i){n.setCurrent(e),i&&t?.latestValues&&(t.latestValues[i]=e)}var Ao=class{constructor(e,t,i,s,r,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=s,this.element=r,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(dr.add(this),op||(op=!0,sn.read(Lx),sn.resolveKeyframes(Ix))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:s}=this;if(e[0]===null){let r=s?.get(),o=e[e.length-1];if(r!==void 0)e[0]=r;else if(i&&t){let a=_T(i.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),s&&r===void 0){let a=e[0];e.some(c=>c!==null&&c!==a)?vT(s,a,i,t):s.set(a)}}fh(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),dr.delete(this)}cancel(){this.state==="scheduled"&&(dr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function MT(n,e){n.numPending&&Ro();let t=e.timeline&&gx(),i=!1;for(let s of n.tracks){let{options:r}=s;if(s.isStopped)continue;t&&s.schedule();let{native:o}=s;s.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(r.type="keyframes",r.ease="linear",r.duration=s.plan.base.duration,s.isReady&&cr(s))),o&&t&&(Vi(o),s.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),s.composition&&(t&&s.canAccelerate?s.scrollTimeline=e:s.observe(),s.group?.schedule(!0)),!s.isScrolling&&!s.scrollTimeline&&(i=!0)}return i&&n.follow(e),()=>n.unfollow?.()}var cp=()=>{oh.attach=MT};var Is=(n,e)=>e&&typeof n=="number"?e.transform(n):n;var up={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var ph={rotate:yi,pathRotation:yi,rotateX:yi,rotateY:yi,rotateZ:yi,scale:ja,scaleX:ja,scaleY:ja,scaleZ:ja,skew:yi,skewX:yi,skewY:yi,distance:et,translateX:et,translateY:et,translateZ:et,x:et,y:et,z:et,perspective:et,transformPerspective:et,opacity:os,originX:Id,originY:Id,originZ:et};var zi=Object.assign({borderWidth:et,borderTopWidth:et,borderRightWidth:et,borderBottomWidth:et,borderLeftWidth:et,borderRadius:et,borderTopLeftRadius:et,borderTopRightRadius:et,borderBottomRightRadius:et,borderBottomLeftRadius:et,width:et,maxWidth:et,height:et,maxHeight:et,top:et,right:et,bottom:et,left:et,inset:et,insetBlock:et,insetBlockStart:et,insetBlockEnd:et,insetInline:et,insetInlineStart:et,insetInlineEnd:et,padding:et,paddingTop:et,paddingRight:et,paddingBottom:et,paddingLeft:et,paddingBlock:et,paddingBlockStart:et,paddingBlockEnd:et,paddingInline:et,paddingInlineStart:et,paddingInlineEnd:et,margin:et,marginTop:et,marginRight:et,marginBottom:et,marginLeft:et,marginBlock:et,marginBlockStart:et,marginBlockEnd:et,marginInline:et,marginInlineStart:et,marginInlineEnd:et,fontSize:et,backgroundPositionX:et,backgroundPositionY:et},ph,{zIndex:up,fillOpacity:os,strokeOpacity:os,numOctaves:up});var ST={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Dx={},mh=(n,e,t=Is(e,ph[n]))=>(Dx[n]||(Dx[n]=(ST[n]||n)+"("))+t+")",hp=(n,e)=>(typeof e=="number"?e:parseFloat(e))===(n.startsWith("scale")?1:0);function gh(n,e,t,i=Yn){let s="";for(let o=0;o<i.length;o++){let a=i[o],c=n[a];if(c===void 0)continue;let l=t&&(e[a]=Is(c,zi[a]));hp(a,c)||(s+=(s&&" ")+mh(a,c,l||void 0))}let r=n.pathRotation;return r&&(s+=(s&&" ")+mh("rotate",r)),t?t(e,s):s||"none"}var ls=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`;var hl={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ls([0,.65,.55,1]),circOut:ls([.55,0,1,.45]),backIn:ls([.31,.01,.66,-.59]),backOut:ls([.33,1.53,.69,.99])};var Ls=new Set(["opacity","clipPath","filter","transform"]);var bT=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,Nx=n=>n.some(e=>typeof e=="string"&&bT.test(e));var Fx=({mixer:n,keyframes:e})=>n&&typeof e[0]!="number"&&e.some((t,i)=>i&&n(e[i-1],t));var ET=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),fp=()=>!dn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function dp(n,e){let{onUpdate:t,transformTemplate:i}=n.motionValue.owner.getProps();return!t&&!n.hasOnUpdate&&(!e||!i)&&n.type!=="inertia"&&!Fx(n)}function Ux(n){let{motionValue:e,name:t,repeatDelay:i,repeatType:s,damping:r,keyframes:o}=n,a=!!(t&&Ls.has(t));if(!a&&!(t&&ET.has(t)))return!1;let c=e?.owner?.current;return!(c instanceof HTMLElement)&&!(c instanceof SVGElement)?!1:fp()&&(a||Nx(o))&&!i&&s!=="mirror"&&r!==0&&dp(n,t==="transform")}var Co=lh(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var vp={},_p=50,pp=new Map,TT=(n,e,t)=>{n=Math.ceil(n);let i=pp.get(n);if(!i){let s=i=new Set;pp.set(n,i),setTimeout(()=>{pp.delete(n),s.forEach(r=>r())},n-e)}return i.add(t),()=>i.delete(t)},Ox=16,wT=100,Bx=new WeakMap,AT=(n,e)=>{let t=Bx.get(n);return t?.[0]!==e&&Bx.set(n,t=[e,rr(n,e+1,1)]),t[1]},RT=(n,e)=>{if(nr(n))return ls(n);let t=typeof n=="string"&&hl[n];return t&&t[0]!=="c"?t:AT(rs(n),e)},Hx=(n,e)=>n-e,Vx=n=>n.motionValue.owner,zx=n=>So.get(n),mp=({state:n})=>n==="idle"||n==="finished",Si=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),gp=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,pr=(n,e)=>{let t=n.getValue(e);return t?t.get():n.latestValues?.[e]},xp=n=>{let e="";for(let t in n)e+=mh(t,n[t])+" ";return e||"none"},CT={canAccelerate:PT,join:NT},kx=(n,e,t)=>(n!=="pathRotation"&&Rn.has(n)||t&&n!=="transform"&&Ls.has(n))&&e.owner?.current instanceof HTMLElement&&fp()&&Co()?CT:void 0;function PT(n){let e=Vx(n);return(pr(e,"transform")||"none")==="none"&&!pr(e,"pathRotation")&&!e.projection?.isProjecting()&&dp(n,!0)}function IT(n,e){let{startTime:t,calculatedDuration:i,resolvedDuration:s,totalDuration:r,options:o}=n,{speed:a}=n,{keyframes:c,repeat:l,repeatType:u,repeatDelay:d,type:h,delay:f}=o,x=Wn(2,_p,Math.ceil(i/10)),{ease:y,times:m}=o,g=m||lr(c),v;if(!(s<1/0)||!a||u==="mirror"||e&&l||g.length!==c.length||g[0]||g[g.length-1]!==1||g.some((D,C)=>C&&D<=g[C-1]))return;if(h===ti)y??(y="easeInOut"),v=g.slice(1).map((D,C)=>RT(ss(y)?y[C]||"linear":y,x));else{let D=parseFloat(c[0]),C=parseFloat(c[1])-D;if(!(Math.abs(C)>0))return;g=[0,1],v=[rr(R=>(parseFloat(n.sampleTime(f+R*i,!0))-D)/C,x+1,1)]}let T=c,S=t+f/a,A=l?s:r,E=l+1,p=u==="reverse",_=()=>{g.unshift(0),T=[T[0],...T],v.unshift("linear")};if(e){if(f){let D=r/(f+r);g=g.map(C=>1-D+C*D),_()}S=A=0,E=a=1}else if(l&&d){let D=i/s,C=p?(1-D)/2:0;g=[...g.map(R=>C+R*D),1],T=[...T,T[T.length-1]],v.push("linear"),p&&(_(),S-=C*s/a),E-=1-D-C}return[S,A,E,l&&p?"alternate":"normal",a,g,T,v]}var Po,LT=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),fl,yp=100,DT=n=>{fl||queueMicrotask(()=>{let e=fl;fl=void 0,e.forEach(t=>t())}),(fl||(fl=[])).push(n)};function NT(n){let e=Vx(n.options),t=zx(e.current)||FT(e);return t.tracks.add(n),t}function FT(n){let e=n.current,t=new Set,i={},s=[],r=[],o=new Set,a=new Map,c,l=()=>Je(!0),u=J=>{clearTimeout(c),J===void 0||(c=setTimeout(l,J))},d,h,f,x=0,y=0,m=!1,g=!1,v,T=!1,S=!1,A=!1,E=!1,p=!1,_=-1/0,D=J=>{for(let he of t)if(he.name===J)return!0},C=()=>{let J={},he;for(let O of Yn){let ne=pr(n,O);ne!==void 0&&(he=J[O]=ne)}o.forEach(O=>{let ne=pr(n,O);ne!==void 0&&sr(e,O,ne)}),he!==void 0&&sr(e,"transform",gh(J,{}))},R=(J=!0)=>{J&&C(),clearTimeout(c),v?.(),d=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=f=void 0,Me.isScrolling=!1,al(Me,!1))},I=J=>{let he={};i={},r=[];for(let O of t){let{name:ne}=O;he[ne]=O,Rn.has(ne)||(r.push(ne),o.add(ne),Si(O)&&(i[ne]=O.sampleAt(J)))}return s=Yn.filter(O=>{let ne=he[O];if(ne&&!Si(ne))return!0;let Pe=i[O]=ne?ne.sampleAt(J):pr(n,O);return Pe!==void 0&&!hp(O,Pe)}),he},L=()=>{let J=s.length?{transform:[]}:{};for(let he of r)J[he]=[];return J},B=(J,he)=>{let O=gg(e,J,he);return O.oncancel=()=>h===O&&oe(),h||al(Me,!0),h=O},V=(J,he)=>{let O={},ne,Pe=!1,pe=[],De=s.concat(r),qe={};for(let Ee of De){let w=J[Ee];if(!w||Si(w))continue;let b=IT(w,he);if(!b)return;O[Ee]=b;let{curve:k}=w.options;k&&!(qe[k]?.[1]>=b[1])&&(qe[k]=b)}for(let Ee in O){let w=O[Ee],b=qe[J[Ee].options.curve];if(b&&(w[1]=b[1],w[7]=b[7]),ne){if(w[2]!==ne[2]||w[3]!==ne[3]||w[4]!==ne[4])return;Pe||(Pe=Math.abs(w[0]-ne[0])>1||Math.abs(w[1]-ne[1])>1)}ne||(ne=w)}if(!ne)return null;let{0:ie,1:me,2:fe,3:le,4:ae}=ne,P=Object.values(O);if(Pe){if(fe!==1||!(ae>0))return;ie=Math.min(...P.map(w=>w[0])),me=Math.max(...P.map(([w,b])=>(w-ie)*ae+b));let Ee=ie;for(let[w,b]of[...P].sort((k,ge)=>k[0]-ge[0])){if(w>Ee+1)return;Ee=Math.max(Ee,w+b/ae)}for(let w of P){let b=(w[0]-ie)*ae;w[5]=w[5].map(k=>(b+k*w[1])/me)}}for(let Ee of P)for(let w of Ee[5])pe.includes(w)||pe.push(w);if(pe.sort(Hx),P.every(Ee=>Ee[5].length===pe.length)){let Ee=[],w=L(),b=!0;for(let k=0;k<pe.length;k++){let ge={},ce;for(let Ae of De){let K=O[Ae],W=K?K[6][k]:i[Ae];K&&W!==K[6][k+1]&&(ce&&ce!==K[7][k]&&(b=!1),ce=K[7][k]),w[Ae]?w[Ae].push(W):ge[Ae]=W}w.transform?.push(xp(ge)),k<pe.length-1&&Ee.push(ce||"linear")}if(b)return[ie,me,fe,le,ae,pe,w,Ee]}let ue=fe===1&&!he,de=Ee=>ie+Ee*me/ae,Oe=(Ee,w)=>{let b=Ee.length-1,k=Ee.indexOf(w);return k>=0||w>Ee[b]?k>=0?k:b:Ee.findIndex(ge=>ge>w)-1},we=(Ee,w)=>w>=0&&w<Ee.length-1&&Ee[w]!==Ee[w+1],F=pe.slice(1).map((Ee,w)=>{let b="linear",k,ge=!0;for(let ce in O){let{5:Ae,6:K,7:W}=O[ce],Y=Oe(Ae,pe[w]);if(!we(K,Y))continue;let Te=W[Y];((Ae[Y]!==pe[w]||Ae[Y+1]!==Ee)&&(he||Te!=="linear")||k&&k!==Te)&&(ge=!1),b=k=Te}if(ge)return b}),Ve=0;if(F.forEach((Ee,w)=>Ee===void 0&&(Ve+=pe[w+1]-pe[w])),Ve&&!ue)return;let Re=Math.max(2*Ox*ae/me,2*Ve/_p),Ye=[],ye=[],tt=L(),We=(Ee,w,b)=>{let k={};for(let ge of De){let ce=i[ge];if(O[ge]){let{5:Ae,6:K}=O[ge],W=Oe(Ae,pe[w]);if(ce=K[Math.max(W,0)],we(K,W)&&(b||Ae[W]!==Ee)){let Y=ce;if(ce=J[ge].sampleAt(de(Ee)),typeof ce!=typeof Y)return!0}}tt[ge]?tt[ge].push(ce):k[ge]=ce}tt.transform?.push(xp(k)),Ye.push(Ee)};for(let Ee=0;Ee<pe.length;Ee++){if(We(pe[Ee],Ee))return;if(Ee<F.length){let w=F[Ee];if(w===void 0){for(let b=pe[Ee]+Re;b<pe[Ee+1]-Re/2;b+=Re)if(ye.push("linear"),We(b,Ee,!0))return}ye.push(w||"linear")}}return T=Pe,[ie,me,fe,le,ae,Ye,tt,ye]},q=(J,he)=>{let O=[he,s+"",r+""];for(let pe of s.concat(r)){let De=J[pe];if(De&&!Si(De)){let{delay:qe,velocity:ie,times:me,keyframes:fe}=De.options;O.push(De.plan,De.startTime,De.speed,qe,ie,me+"",fe.length,...fe)}else O.push(i[pe])}let ne;if(Po&&LT(Po[0],O))[,ne,T]=Po;else{if(ne=V(J),!ne)return ne;Po||sn.postRender(()=>Po=void 0),Po=[O,ne,T]}let Pe=[...ne];return Pe[6]={...ne[6]},Pe},z=(J,he)=>{let O=1/0,ne=[],Pe=[];for(let me of t){if(me.speed<0)return;Si(me)||(Pe.push(me),O=Math.min(O,gp(me)))}if(!(O<1/0))return;let pe=O-he,De=Math.max(Ox,pe/_p);for(let me=he;me<O;me+=De)ne.push(me);ne.push(O);for(let me of Pe){let{startTime:fe,speed:le,resolvedDuration:ae,options:P}=me,{delay:ue,repeat:de,repeatType:Oe}=P;if(!de||Oe!=="loop")continue;let we=fe+ue/le,F=ae/le;for(let Ve=we+F*Math.ceil((he-we)/F);Ve<O;Ve+=F)Ve>he&&ne.push(Ve,Ve+.01)}ne.sort(Hx);let qe=(me,fe)=>{let le=J[me];return le&&!Si(le)?le.sampleAt(fe):i[me]},ie=L();for(let me of ne){let fe={};for(let le of s)fe[le]=qe(le,me);ie.transform?.push(xp(fe));for(let le of r)ie[le].push(qe(le,me))}return[he,pe,1,"normal",1,ne.map(me=>(me-he)/pe),ie]},$=J=>{A=!1,a.clear();for(let de of t)a.set(de,[de.at(J),de.speed,Si(de)]);let he=I(J);T=!1;let O=q(he,J);if(O===void 0&&(O=z(he,J)),R(!1),O===null)return C(),!0;if(!O)return;let[ne,Pe,pe,De,qe,ie,me,fe]=O,le=0;if(pe===1&&qe>0){let de=Object.values(me),Oe=Ve=>de.map(Re=>Re[Ve])+"",we=0,F=ie.length-1;for(;we<F&&Oe(we+1)===Oe(we);)we++;for(;F>we&&Oe(F-1)===Oe(F);)F--;if(we<F){let Ve=ie[we],Re=ie[F]-Ve;ne+=Ve*Pe/qe,le=(1-ie[F])*Pe,Pe*=Re,ie=ie.slice(we,F+1).map(ye=>(ye-Ve)/Re);for(let ye in me)me[ye]=me[ye].slice(we,F+1);fe&&(fe=fe.slice(we,F));let Ye=Math.floor((ne-yp)/yp)*yp-J;if(Ye>0)return t.forEach(ye=>ye.sync()),u(d=Ye),!0}}let ae=null,P=!1;for(let de in me){let Oe=me[de];Oe.some(we=>we!==Oe[0])?(ae||(ae={}))[de]=Oe:P=!0}P&&C(),ae&&ie.length>2&&(ae.offset=ie,fe?.some(de=>de!=="linear")&&(ae.easing=fe)),x=ne-J,y=Pe*pe+le;let ue=B(ae,{duration:Pe,iterations:pe,direction:De,endDelay:le,easing:ie.length>2?"linear":fe?.[0]||"linear",fill:"both"});return qe!==1&&(ue.playbackRate=qe),ue.startTime=kt.now()+x,pe<1/0&&(ue.onfinish=l),!0},X=J=>{a.clear();let he=V(I(kt.now()),!0);if(R(!1),!he)return he===null?C():oe(!0);let O=he[6];O.offset=he[5],O.easing=he[7];let ne=B(O,{duration:1e3,fill:"both"});ne.timeline=J.timeline,J.onAttach?J.onAttach(ne):ne.play(),f=ne,Me.isScrolling=!0,bo(Me)},se=()=>t.size?!1:(E=!0,bo(Me),zx(e)===Me&&So.delete(e),Me.isJS||R(),!0),Se=()=>{let J=kt.now();if(Me.isJS||(Me.isFinishing=!0,t.forEach(pe=>{if(pe.state!=="running"||pe.scrollTimeline)return;let{speed:De}=pe;(De>0?gp(pe)<=J+1:De<0&&pe.at(J)<=1)&&(pe.complete(),i[pe.name]=pr(n,pe.name),a.has(pe)||(m=!0))}),Me.isFinishing=!1),g=!1,E||(t.forEach(pe=>mp(pe)&&t.delete(pe)),se()))return;let he=!1;for(let pe of t){let{scrollTimeline:De}=pe;if(!pe.canAccelerate||he!==!1&&De!==he)return oe(!0);he=De}if(!he&&ll(Me))return oe(!0);Me.isJS&&(Me.isJS=!1,m=!0);let O=m,ne=p,Pe=S&&h;if(m=p=S=!1,he)return X(he);if(A||(A=!!Pe),!Pe&&(O||A||!vp.retime?.(t,a,h,d,x,y,u,J,ne))){if(ne){if(J-_<wT)return oe();_=J}if(!$(J))return oe(!0)}else if(d!==void 0&&!ne)return;Fe(J),t.forEach(pe=>Si(pe)&&pe.sync())},Fe=J=>{if(v?.(),!h||!T)return;let he=1/0,O=0;for(let ne of t){if(Si(ne)||ne.speed<=0)continue;let Pe=gp(ne);Pe>J+1&&(he=Math.min(he,Pe)),O=Math.max(O,Pe)}he<O-1&&(v=TT(he,J,()=>{let ne=g;Je(!1),S=!ne}))},Je=(J,he)=>{E||(S=!1,m||(m=J),p||(p=!!he),g||(g=!0,mn.isProcessing?sn.render(Se,!1,!0):DT(Se)))},oe=J=>{if(!(Me.isJS||E))return t.forEach(he=>{he.isAccelerated()&&he.sync(),J||(he.canAccelerate=!1)}),Me.isJS=!0,a.clear(),R(),t.forEach(he=>mp(he)||he.parent.js?.start()),t.forEach(he=>he.scrollTimeline&&he.observe()),!0},Me={tracks:t,isJS:!1,isFinishing:!1,schedule:Je,demote:oe,scrollTime(J){let he=!Me.isJS&&f?.effect?.getComputedTiming().progress;return typeof he=="number"?he*J.iterationDuration*1e3:void 0},release(J){mp(J)&&t.delete(J),se()||Je(!0)},check(){if(!Me.isJS){for(let J in i)if(pr(n,J)!==i[J]&&!D(J))return Je(!0,!0)}}};return So.set(e,Me),Me}var Gx=(n,e,t,i,s,r,o,a,c)=>{let l,u=0,d;for(let f of n){d=f;let x=e.get(f);if(!x)return!1;let[y,m,g]=x,v=f.at(a),T=Si(f);if(g){if(T&&(v===y||!t))continue;return!1}let S=(v-y)/m,A=T?0:f.speed/m;if(l===void 0)l=S,u=A;else if(Math.abs(S-l)>1||A!==u)return!1}if(i!==void 0){if(l===void 0||c&&u)return!1;if(o(),u<0)o(d.at(a)/-d.speed+16);else if(u){let f=(i-l)/u;if(f<1)return!1;o(f)}return!0}if(l===void 0||!t)return!0;let h=l-s;return h<0&&(c||s<=0)||h>=r?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-h)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-h/u):(t.startTime=null,t.currentTime=h),!0)};function Yx(n){for(let e of n.tracks)e.isDone&&(e.isDone=!1,n.numDone--,e.updateFinished())}function Wx(n,e,t){Yx(n),n.state==="finished"&&n.updateFinished(),n.currentTime=e;let{driver:i,playbackSpeed:s}=n;i?(n.startTime===null||n.holdTime!==null||!s?n.holdTime=e:n.startTime=i.now()-e/s,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=e,n.tick(e)),Ps(n,(r,o)=>{Vi(r,o),r.currentTime=e,n.holdTime===null&&r.play()}),t&&wo(n,!0)}var UT={get duration(){return this.numPending&&Ro(),Xn(this.calculatedDuration)},get iterationDuration(){this.numPending&&Ro();let n=0;for(let{calculatedDuration:e,options:t}of this.tracks)n=Math.max(n,e+(t.delay||0));return Xn(n)},play(){this.isStopped||(this.state==="finished"&&Yx(this),this.isCancelled=!1,Kd(this),Ps(this,(n,e)=>{Vi(n,e),n.play()}),wo(this,!1,!0))},pause(){$d(this),Ps(this,n=>ul(this,n)),wo(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),Ps(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),To(this),ah(this,"onCancel"),Jd(this),this.isCancelling=!1,Ps(this,n=>{Vi(n),n.cancel()},!0),jd(this)},get time(){return this.isOffloaded&&this.tick(kt.now()),Xn(this.currentTime)},set time(n){Wx(this,pn(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let e=this.playbackSpeed!==n&&this.driver;e&&this.updateTime(kt.now()),this.playbackSpeed=n,e&&Wx(this,this.currentTime),Ps(this,t=>t.playbackRate=n),wo(this)},attachTimeline(n){return oh.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},OT={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||Ro(),Xn(this.calculatedDuration)},get iterationDuration(){return this.duration+Xn(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},Xx=(n,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let i in t)t[i].enumerable=!1;Object.defineProperties(n,t)},qx,mr=()=>{qx||(qx=!0,Xx(Eo.prototype,UT),Xx(cl.prototype,OT),vp.retime=Gx)};function Mp(n,e){if(n)return typeof n=="function"?Co()?rr(n,e):"ease-out":nr(n)?ls(n):Array.isArray(n)?n.map(t=>Mp(t,e)||hl.easeOut):hl[n]}function gr(n){return typeof n=="function"&&"applyToOptions"in n}var Zx=30,Kx=n=>!isNaN(parseFloat(n)),$x={current:void 0},xh=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=kt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Kx(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var i;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((i=this.events||(this.events={}))[e]||(i[e]=new fo)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let s=(t=this.events||(this.events={})).change||(t.change=new fo);this.changeSubscriber&&(s.add(this.changeSubscriber),this.changeSubscriber=void 0),s.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){sn.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){t&&(this.updatedAt=kt.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=kt.now(),i=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Kx(e)),e!==i&&(this.dirty(),this.dependents))for(let s of this.dependents)s.dirty()}get(){$x.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=kt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Zx)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Zx),{current:i,prevFrameValue:s}=this;return yd(typeof i=="number"&&typeof s=="number"?i-s:parseFloat(i)-parseFloat(s),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let i=!1,s;s=e(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===s&&(this.animation=void 0),t?.()}),i||(this.animation=s),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function cs(n,e){return new xh(n,e)}var Sp=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(qn.test(n)||n==="0")&&!n.startsWith("url("));function BT(n){let e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function Jx(n,e,t,i){let s=n[0];if(s===null)return!1;if(e==="display"||e==="visibility")return!0;let r=n[n.length-1],o=Sp(s,e),a=Sp(r,e);return!o||!a?!1:BT(n)||(t==="spring"||gr(t))&&i}var HT={type:"spring",stiffness:500,damping:25,restSpeed:10},VT=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),zT={type:"keyframes",duration:.8},kT={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},jx=(n,{keyframes:e})=>e.length>2?zT:Rn.has(n)?n.startsWith("scale")?VT(e[1]):HT:kT;function Qx(n,e){if(n?.inherit&&e){let{inherit:t,...i}=n;return{...e,...i}}return n}function ey(n,e){let t=n?.[e]??n?.default??n;return t!==n?Qx(t,n):t}var GT=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function ty(n){for(let e in n)if(!GT.has(e))return!0;return!1}function bp(n){n.duration=0,n.type="keyframes"}function ny(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function WT(n,e){if(n===e)return!0;let t=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!XT(n[i],e[i]))return!1;t++}for(let i in e)t--;return t===0}var XT=(n,e)=>n===e||Array.isArray(n)&&Array.isArray(e)&&n.length===e.length&&n.every((t,i)=>t===e[i]);function qT(n,e,t,i){let s={ease:"easeOut",...e,name:n,element:i,hasOnUpdate:!!e.onUpdate};s.onUpdate=s.onComplete=s.velocity=void 0,ty(e)||Object.assign(s,jx(n,{keyframes:t})),s.duration&&(s.duration=pn(s.duration)),s.repeatDelay&&(s.repeatDelay=pn(s.repeatDelay));let r=s.type===!1||s.duration===0&&!s.repeatDelay,o=!!(dn.instantAnimations||dn.skipAnimations||i?.shouldSkipAnimations||e.skipAnimations);return(r||o)&&bp(s),s.allowFlatten=!e.type&&!e.ease,ny(s),{transition:e,base:s,isInstant:r,isSkipped:o,isLong:t.length>2,target:t[1]}}function YT(n){if(!("ease"in n)){let{ease:e}=n.base;n.ease=ss(e)?e:rs(e)}return n.ease}function ZT(n,e,t,i,s){let r=n.plans||(n.plans={}),o=r[e];return(!o||!WT(o.transition,t)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==s?.shouldSkipAnimations)&&(o=r[e]=qT(e,t,i,s)),o}function iy(n,e){let{type:t,repeat:i=0,repeatType:s,pseudoElement:r}=n,{duration:o=300}=n;if(gr(t))Co()&&({duration:o,ease:e}=t.applyToOptions({...n}));else if(t!==ti)return!1;let a=Mp(e==="anticipate"||e==="backInOut"||e==="circInOut"?rs(e):e,o),c=Array.isArray(a);return[{duration:o,easing:c?"linear":a,fill:"both",iterations:i+1,direction:s==="reverse"?"alternate":"normal",pseudoElement:r},c?a:void 0]}function KT(n,e){let t=[...n];if(t[0]===null){let i=e.get();t[0]=i??t[t.length-1],i===void 0&&e.set(t[0])}return fh(t),t}function $T(n,e){let{keyframes:t}=n,i=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,s=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",r=s+i;if(!e[r]){let o=or(n,i,Bi);e[r]={ease:o.ease,duration:pn(o.duration),type:ti,curve:s}}Object.assign(n,e[r])}function JT(n,e,t,i,s){let{options:r}=n,o=(c,l)=>{let{name:u,type:d,velocity:h,delay:f}=r,x=Jx(c,u,d,h);if(x||((dn.instantAnimations||!f)&&n.update(mo(c,r,l)),c[0]=c[c.length-1],bp(r),r.repeat=0),r.finalKeyframe=l,r.keyframes=c,s&&x&&$T(r,s),x&&!n.composition&&Ux(r)){$u(r,ti);let{plan:y}=n,m=r.type===ti?y.waapi??(y.waapi=iy(r,y.base.ease)):iy(r,y.base.ease);if(n.isStopped||e.isStopped)return;if(m)try{return e.pool(n,t.owner.current,m)}catch{}}n.init()},a=i&&(i.KeyframeResolver||Ao);if(a){let c=new a(r.keyframes,o,r.name,t,i);n.resolver=c,c.scheduleResolve()}else o(KT(r.keyframes,t))}var yh=(n,e,t,i,s={},r,o,a,c)=>l=>{let u=n||{},d=ey(s,e)||{},h=Array.isArray(i)?i:[null,i],f=ZT(u,e,d,h,o),{base:x}=f,y=f.isSkipped?0:-((s.elapsed||0)-pn(d.delay||s.delay||0));if(x.from!==void 0&&(h[0]=x.from),(f.isSkipped||f.isInstant&&!y)&&!c&&t.get()!==void 0){let D=mo(h,d);if(D!==void 0){sn.update(()=>{t.set(D),d.onUpdate?.(D),l(),d.onComplete?.()});return}}let m="velocity"in d?d.velocity:t.getVelocity(),g=r?.(e,t,a),v=u.animation||(u.animation=new Eo(x.driver)),T=v.options;x.autoplay===!1&&(T.autoplay=!1),T.startTime??(T.startTime=x.startTime);let S=c||x.isSync?void 0:o,A={...x,element:S,ease:g?x.ease:YT(f),keyframes:h,times:d.times,delay:y,velocity:m,motionValue:t},{type:E}=A,p=g&&(E==="spring"||E===Bi)&&!m&&(u.springs||(u.springs={})),_=v.add(A,t,f,l);return _.composition=g,JT(_,v,t,S,p),n||v.start(),_};var jT=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function QT(n){let e=jT.exec(n);if(!e)return[,];let[,t,i,s]=e;return[`--${t??i}`,s]}function Ep(n,e,t=1){let[i,s]=QT(n);if(!i)return;let r=window.getComputedStyle(e).getPropertyValue(i);if(r){let o=r.trim();return Ya(o)?parseFloat(o):o}return xo(s)?Ep(s,e,t+1):s}var _h=new Set(["width","height","top","left","right","bottom",...Yn]);var xr=n=>!!(n&&n.getVelocity);var sy={test:n=>n==="auto",parse:n=>n};var ry=n=>e=>e.test(n);var ew=[Gu,et,Rs,yi,Dg,Lg,sy],Tp=n=>ew.find(ry(n));function oy(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||Za(n):!0}var tw=new Set(["auto","none","0"]);function ay(n,e,t){let i=0,s;for(;i<n.length&&!s;){let r=n[i];typeof r=="string"&&!tw.has(r)&&Ld(r)&&(s=n[i]),i++}if(s&&t)for(let r of e)n[r]!==s&&(n[r]=hh(t,s))}var vh=class extends Ao{constructor(e,t,i,s,r){super(e,t,i,s,r,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:i}=this,s=e[0]??i?.get();if(!t?.current||s===void 0)return!1;for(let r=0;r<e.length;r++)if(ku(r?e[r]:s))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let d=e[u];if(typeof d=="string"&&(d=d.trim(),xo(d))){let h=Ep(d,t.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=d)}}if(this.resolveNoneKeyframes(),!_h.has(i)||e.length!==2)return;let[s,r]=e;if(typeof s=="number"&&typeof r=="number")return;let o=Tp(s),a=Tp(r),c=ku(s),l=ku(r);if(c!==l&&dh[i]){this.needsMeasurement=!0;return}if(o!==a)if(rp(o)&&rp(a))for(let u=0;u<e.length;u++){let d=e[u];typeof d=="string"&&(e[u]=parseFloat(d))}else dh[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let s=0;s<e.length;s++)(e[s]===null||oy(e[s]))&&i.push(s);i.length&&ay(e,i,t)}measure(){let{element:e,name:t}=this;return dh[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let s=t[t.length-1];s!==void 0&&this.motionValue?.jump(s,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=t.length-1,s=t[i];t[i]=this.measure(),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.resolveNoneKeyframes()}};function wp(n,e){let t=n[n.length-1];for(let i=1;i<=e;i++){let s=er(0,e,i);n.push(vi(t,1,s))}}var Ap=[];function Rp(n){Mh(n),Ap.unshift(n)}function Mh(n){ns(Ap,n)}function Cp(n){return Ap.find(e=>e.test(n))}function Sh(n,e,t={},i,s){mr();let r=[],{velocity:o,path:a}=t,c=s||{},l=t.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(e={...e},a.animateValues(n,e,t,0,r));let u=!1,d=i?.current instanceof HTMLElement;if(d)for(let f in e)u||(u=Rn.has(f));for(let f in e){if(f==="transition"||f==="transitionEnd")continue;let x=e[f];if(x===void 0)continue;let y=n(f),m=y.get();if(m!==void 0&&!y.isAnimating()&&!Array.isArray(x)&&x===m&&!o){sn.update(()=>y.set(x));continue}y.run(yh(c,f,y,x,l&&_h.has(f)?{type:!1}:t,kx,i,u)),y.animation&&r.push(y.animation),d&&!(Rn.has(f)||Ls.has(f)||f.startsWith("origin")||f.startsWith("transition"))&&Xd(i.current,y)}s||c.animation?.start();let{transitionEnd:h}=e;if(h){let f=()=>sn.update(()=>{for(let x in h)n(x).set(h[x])});r.length?Promise.all(r).then(f):f()}return r}function ly(n,e,t,i,s){return Sh(r=>{let o=n.getValue(r);if(!o){let a=e[r],c=nw(a)??n.readValue(r,a);o=n.getValue(r,c)}return o},e,t,i,s)}var Pp=(n,e,t,i,s,r)=>ly(n.node(e),t,i,s,r);function nw(n){let e=Array.isArray(n)?n[0]:void 0;return e===null?void 0:e}var Io=new WeakMap;function cy(n){return Qs(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function dl(n){return Qs(n)&&"ownerSVGElement"in n}var ni={};function Ip(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=e?e.current:ni.current?.root||document,s=t?.[n]??i.querySelectorAll(n);return s?Array.from(s):[]}return Array.from(n).filter(i=>i!=null)}var uy=()=>({min:0,max:0}),hy=()=>({x:uy(),y:uy()});var iw={},fy=new Map;function sw(n){let e=fy.get(n);if(!e){let t={nodes:[],flush:()=>{let{nodes:i}=t;t.nodes=[];for(let s=0;s<i.length;s++)i[s].flush();t.nodes.length&&n(t.flush)}};fy.set(n,e=t)}return e}var bh=class{constructor(e=sn.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=sw(e)}set(e,t,i){this.unbind(e);let{latestValues:s,isSync:r,onChange:o}=this,a={render:i,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let c=t.get();c!==void 0&&(s[e]=c,i&&!this.isSilent&&this.schedule(i)),t.addChangeSubscriber(a.onChange=l=>{r&&mn.isProcessing?i?.(l):(s[e]=l,o?.call(this,e),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:i}=t;if(this.stop(t),i)if(i.shared)this.schedule(i);else{let{pending:s}=this;for(let r=0;r<this.numPending;r++)s[r]===i&&(s[r]=s[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:i}){t&&e.removeChangeSubscriber(t),i?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let i=t.get();i!==void 0&&(this.latestValues[e]=i)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let i=this.values.get(e);return!i&&t!==void 0&&(i=cs(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,i)),i}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:i}=this;for(let s=0;s<i;s++)if(t[s]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let i=0;i<t;i++)e[i]()}queueAll(e){let{bindings:t,latestValues:i}=this;for(let s in t){let r=t[s]?.render;r&&i[s]!==void 0&&(!e||e(s))&&this.queue(r)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return hy()}getProps(){return iw}};function Lo(n,{step:e,sync:t,nodes:i,...s}={}){let r=new WeakMap,o=l=>{let u=i?.get(l);return u?.bind===n?u:r.get(l)},a=l=>{let u=o(l);return u||(u=new bh(e,t),u.current=l,u.bind=n,u.read=s.read,(i&&!i.has(l)?i:r).set(l,u)),u};return Object.assign((l,u)=>{let d=a(l),h=[];for(let f in u)h.push(n(l,d,f,u[f]));return()=>{for(let f of h)f()}},s,{get:(l,u)=>o(l)?.getValue(u),flush:l=>o(l)?.flush(),state:o,node:a})}var Th=(n,e,t)=>{let i=n.shared||(n.shared={});return i[e]||(i[e]=Object.assign(t(),{shared:!0}))},rw=/^(c[xy]|r[xy]?)$/,Eh=(n,e)=>Is(n.latestValues[e],zi[e]||(rw.test(e)?et:void 0)),ow={},aw=(n,e,t)=>{let i=Th(e,"transform",()=>{let o=[],a=h=>e.values?.get(h)?.isAnimating(),c=e.scheduleRender?void 0:o,{style:l}=n,u=n.ownerSVGElement!==void 0&&n.tagName!=="svg",d=()=>{So.get(n)?.check();let{latestValues:h}=e;if(h.transform)return;let{transformTemplate:f}=e.getProps(),x=gh(h,f?{}:ow,f,c),y=x==="none"&&l.transform&&l.transform!=="none"&&o.some(a);l.transform=y?"translateX(0px)":x,y&&e.schedule?.(d),u&&(l.transformOrigin||(l.transformOrigin="50% 50%"),l.transformBox||(l.transformBox=h.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(d,{keys:o})}),{keys:s}=i,r=t?Yn.indexOf(t):-1;if(r>=0&&!s.includes(t)){let o=s.length;for(;o&&Yn.indexOf(s[o-1])>r;)o--;s.splice(o,0,t)}return i},Lp=(n,e,t)=>Rn.has(t)?aw(n,e,t):t.startsWith("origin")?Th(e,"origin",()=>()=>{n.style.transformOrigin=`${Eh(e,"originX")??"50%"} ${Eh(e,"originY")??"50%"} ${Eh(e,"originZ")??0}`}):lw(n,e,t),lw=(n,e,t)=>{let i=Ls.has(t);return()=>{if(!i){let s=e.values?.get(t);s?.isAnimating()&&Ju.mark?.(n,s)}sr(n,t,Eh(e,t))}},cw=(n,e,t,i)=>e.set(t,i,Lp(n,e,t)),dy=n=>cy(n)||dl(n),wh=(n,e)=>{if(Rn.has(e))return Mx(n,e);let t=getComputedStyle(n),i=ir(e)?t.getPropertyValue(e):t[e];return typeof i=="string"&&i.trim()||0},Dp=Lo(cw,{nodes:Io});function pl(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var py=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function uw(n,e){if(!(e in n))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),e)||Object.getOwnPropertyDescriptor(n,e);return t&&typeof t.set=="function"}var Np=(n,{latestValues:e},t,i=t)=>{let s=uw(n,i);!s&&(i.startsWith("data")||i.startsWith("aria"))&&(i=pl(i));let r=zi[t]||zi[i];return s?()=>{n[i]=Is(e[t],zi[t])}:()=>{let o=Is(e[t],r);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var hw=n=>Rn.has(n)||n.startsWith("origin")||ir(n),fw=(n,e,t)=>{let{latestValues:i}=e;return t.startsWith("path")&&!Rn.has(t)?t==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:Th(e,"dash",()=>()=>{let{pathLength:s=1,pathSpacing:r}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${s} ${r??1-Number(s)}`)}):t.startsWith("attr")?Np(n,e,t,gy(t)):t==="d"?()=>{let s=i.d?.replace(/path\(|["')]/g,"");s===void 0?n.removeAttribute(t):n.setAttribute(t,s)}:(hw(t)||t in n.style&&!(t==="offset"&&n.tagName==="stop")?Lp:Np)(n,e,t)},dw=(n,e,t,i)=>e.set(t,i,fw(n,e,t)),my=(n,e)=>Rn.has(e)?zi[e]?.default||0:ir(e)||py.includes(e)?wh(n,e)||n.getAttribute(pl(e))||0:(e=gy(e),n.getAttribute(pl(e))??n.getAttribute(e)??void 0),Fp=Lo(dw,{nodes:Io});function gy(n){return n.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function xy({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function yy(n,e){if(!e)return n;let t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function _y(n,e){return xy(yy(n.getBoundingClientRect(),e))}var pw=()=>(Object.assign(Dp,{test:dy,read:wh}),Object.assign(Fp,{test:dl,read:my}),[Dp,Fp]),mw=pw();function gw(){return _y(this.current)}function vy(n){let e=mw[dl(n)?1:0],t=Io.get(n)||e.node(n);return t.KeyframeResolver||(t.KeyframeResolver=vh,t.measureViewportBox=gw,t.read||(t.read=e.read)),t}function Up(n,e,t,i=vy(n),s){return ni.current?.track(n),Sh(r=>i.getValue(r,null),e,t,i,s)}var Op=Lo((n,e,t,i)=>e.set(t,i,(s=i.get())=>{n[t]=s}),{test:n=>Qs(n),read:(n,e)=>{let t=n[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});function ml(n,e,t){mr();let i=xr(n)?n:cs(n);return i.run(yh(void 0,"",i,e,t)),i.animation}function gl(n){return typeof n=="object"&&!Array.isArray(n)}function Ah(n,e,t,i){return n==null?[]:typeof n=="string"&&gl(e)?Ip(n,t,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(s=>s!=null):[n]}function My(n,e,t){return n*(e+1)+t*e}function Bp(n,e){if(e.has(n))return e.get(n);let[,t,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(i)):void 0}function Sy(n,e,t,i){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):Bp(e,i)??n}function xw(n,e,t){for(let i=0;i<n.length;i++){let s=n[i];s.at>e&&s.at<t&&(ns(n,s),i--)}}function Ey(n,e,t,i,s,r){let o=by.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>s&&xw(n,s,r);for(let a=0;a<e.length;a++){let c=vi(s,r,i[a]);c>o&&(o=c),n.push({value:e[a],at:c,easing:Ja(t,a)})}by.set(n,o)}var by=new WeakMap;function Ty(n,e,t=0){let i=e+1+e*t;for(let s=0;s<n.length;s++)n[s]=n[s]/i}function wy(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}var yw="easeInOut",_w=20;function Cy(n,{defaultTransition:e={},...t}={},i,s,r){let o=e.duration||.3,a=new Map,c=new Map,l={},u=new Map,d=0,h=0,f=0,x=(g,v)=>{let T=v,S=A=>typeof A=="number"?v+A:Sy(h,A,d,u);for(let A=0;A<g.length;A++){let E=g[A];if(typeof E=="string"){u.set(E,h);continue}else if(!Array.isArray(E)){let I=E.at===void 0?h:S(E.at);"sequence"in E?(d=h=I,h=x(E.sequence,I),d=I,T=Math.max(T,h)):u.set(E.name,I);continue}let[p,_,D={}]=E;D.at!==void 0&&(h=S(D.at));let C=0,R=(I,L,B,V=0,q=0)=>{let z=vw(I),{delay:$=0,times:X=lr(z),type:se=e.type||"keyframes",repeat:Se,repeatType:Fe,repeatDelay:Je=0,...oe}=L,{ease:Me=e.ease||"easeOut",duration:J}=L;B.mixer||(B.mixer=L.mixer);let he=typeof $=="function"?$(V,q):$,O=z.length,ne=gr(se)?se:s?.[se||"keyframes"];if(O<=2&&ne){let qe=100;if(O===2&&bw(z)){let fe=z[1]-z[0];qe=Math.abs(fe)}let ie={...e,...oe};J!==void 0&&(ie.duration=pn(J));let me=or(ie,qe,ne);Me=me.ease,J=me.duration}J??(J=o);let Pe=h+he;X.length===1&&X[0]===0&&(X[1]=1);let pe=X.length-z.length;if(pe>0&&wp(X,pe),z.length===1&&z.unshift(null),Se&&typeof process<"u",Se&&Se<_w){let qe=J>0?Je/J:0;J=My(J,Se,Je);let ie=[...z],me=[...X];Me=Array.isArray(Me)?[...Me]:[Me];let fe=[...Me],le=Fe==="reverse"||Fe==="mirror",ae=ie,P=fe;le&&(ae=[...ie].reverse(),Fe==="reverse"&&(P=[...fe].reverse().map(ue=>typeof ue=="function"?tr(ue):ue)));for(let ue=0;ue<Se;ue++){let de=le&&ue%2===0,Oe=de?ae:ie,we=de?P:fe,F=(ue+1)*(1+qe);qe>0&&(z.push(z[z.length-1]),X.push(F),Me.push("linear")),z.push(...Oe);for(let Ve=0;Ve<Oe.length;Ve++)X.push(me[Ve]+F),Me.push(Ve===0?"linear":Ja(we,Ve-1))}Ty(X,Se,qe)}let De=Pe+J;Ey(B,z,Me,X,Pe,De),C=Math.max(he+J,C),f=Math.max(De,f)};if(xr(p)){let I=Ay(p,c);R(_,D,Ry("default",I))}else{let I=Ah(p,_,i,l),L=I.length;for(let B=0;B<L;B++){_=_,D=D;let V=I[B],q=Ay(V,c);for(let z in _)R(_[z],Mw(D,z),Ry(z,q),B,L)}}d=h,h+=C,T=Math.max(T,h)}return T};x(n,0),r&&(r.duration=f,r.labels=u);let{type:y,...m}=e;return c.forEach((g,v)=>{for(let T in g){let S=g[T];S.sort(wy);let A=[],E=[],p=[];for(let D=0;D<S.length;D++){let{at:C,value:R,easing:I}=S[D];A.push(R),E.push(er(0,f,C)),p.push(I||"easeOut")}E[0]!==0&&(E.unshift(0),A.unshift(A[0]),p.unshift(yw)),E[E.length-1]!==1&&(E.push(1),A.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let _=a.get(v);_.keyframes[T]=A,_.transition[T]={...m,duration:f,ease:p,times:E,mixer:S.mixer||e.mixer,...t}}}),a}function Ay(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function Ry(n,e){return e[n]||(e[n]=[]),e[n]}function vw(n){return Array.isArray(n)?n:[n]}function Mw(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}var Sw=n=>typeof n=="number",bw=n=>n.every(Sw);function Ew(n,e){return xr(n)||typeof n=="number"||typeof n=="string"&&!gl(e)}function Rh(n,e,t,i,s){let r=[];if(Ew(n,e))r.push(ml(n,gl(e)&&e.default||e,t&&(t.default||t)));else{if(n==null)return r;let o=Ah(n,e,i),a=o.length,c=s||{};for(let l=0;l<a;l++){let u=o[l],d=typeof t?.delay=="function"?{...t,delay:t.delay(l,a)}:t;u instanceof Element?r.push(...Up(u,e,d,void 0,c)):r.push(...Pp(Cp(u)??Op,u,e,d,void 0,c))}s||c.animation?.start()}return r}function Py(n,e,t,i){let s=[],r=n.map(l=>{if(Array.isArray(l)&&typeof l[0]=="function"){let u=l[0],d=cs(0);return d.on("change",u),l.length===1?[d,[0,1]]:l.length===2?[d,[0,1],l[1]]:[d,l[1],l[2]]}return l}),o=Cy(r,e,t,{spring:Bi},i),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,c={};return o.forEach(({keyframes:l,transition:u},d)=>{s.push(...Rh(d,l,{...u,reduceMotion:a},void 0,c))}),c.animation?.start(),s}var Iy=0;function Do({repeat:n=0,repeatDelay:e=0,repeatType:t="loop",delay:i=0},s,r,o){let a=s+e,c=o===void 0;if(c){let l=Math.max(0,r-i);o=a&&l>0?Math.min(n,Math.ceil(l/a-1e-9)-1):0,r=Math.min(l-o*a,s)}return t!=="loop"&&o%2&&(r=s-r),[o,c?r:i+o*a+r]}function Tw(n,e){let t=[...n],i=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[i]={...t[i],at:e},t}var Ly=(n,e)=>e===void 0?n:{name:n,at:e};function Dy(n){n.pause(),n.time=0,n.stop()}var xl=class n{constructor(e=[],t={},i){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=ni.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},mr(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(s=>this.add(s)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new ho(i),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof n&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+Iy++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+Iy++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(i=>{i.item===e&&(i.at=t)}),this.invalidate()}remove(e){return e instanceof n&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),i=this.iterationDuration,s=this.time,[r]=Do(this.options,i,s),o=Do(this.options,i,t,r)[1],a=Math.abs(this.speed);return this.speed=o<s?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return cp(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(Dy(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,i=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(i=t.animations.length?t.time:0,Dy(t)),this.isRebuilding=!1);let{defaultTransition:s,onComplete:r,onUpdate:o,onRepeat:a,onReverseComplete:c,autoplay:l,scope:u,...d}=this.options,h={};u?.reduceMotion!==void 0&&(h.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,d);let f=new Map,x={},y=ni.current;ni.current=this.motionScope;let m;try{m=Py(this.toSequence(f),{defaultTransition:s,...h},u,x)}finally{ni.current=y}let g=x.labels,v=h.duration??x.duration,T=x.duration?v/x.duration:1;if(g.forEach((C,R)=>g.set(R,C*T)),this.markers=[],f.forEach((C,R)=>{C.time=g.get(R),g.delete(R),v=Math.max(v,C.time),this.markers.push(C)}),this.markers.sort((C,R)=>C.time-R.time),this.labels=g,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let C=this.clock=cs(0);C.on("change",R=>C===this.clock&&this.onClock(R)),m.unshift(this.clockAnimation=ml(C,[0,v],{...h,duration:v,ease:"linear"}))}let S=this.group=new ho(m),{delay:A=0,repeat:E=0,repeatDelay:p=0}=this.options,[_,D]=Do(this.options,e,i);i>A&&(i=Do(this.options,v,Math.min(D,v),_)[1]),this.isDone&&i<A+(E+1)*(v+p)-p&&this.newFinished(),this.scrollTimeline?this.detachScroll=S.attachTimeline(this.scrollTimeline):(S.speed=this.playbackSpeed,this.isPaused&&S.pause(),i&&(S.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:i,marker:s})=>s?(e.set(s.name,s),Ly(s.name,i)):t instanceof n?{sequence:t.toSequence(e),at:i}:typeof t=="string"?Ly(t,i):i===void 0?t:Array.isArray(t)?Tw(t,i):{...t,at:i})}resolve(e){return this.flush(),typeof e=="number"?e:Bp(e,this.labels)??this.time}currentRepeat(){return Do(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:i,onRepeat:s,repeatType:r="loop"}=this.options;i?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let c=this.speed>0==(r==="loop"||!(this.repeatIndex%2)),l=c?this.totalDuration:0;if(this.cross(t,l))return;this.repeatIndex+=a,s?.(),t=r==="loop"?c?-1:1/0:l}this.cross(t,e)}cross(e,t){if(e===t)return;let i=t>e,s=o=>i?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&s(this.stopAt)&&(t=this.stopAt);let r=i?this.markers:[...this.markers].reverse();for(let o of r)if(s(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&s(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=Do(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:i}=this.options,s=this.speed<0&&i||t,r=this.resolveFinished;s?.(),r()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&ns(e.animations,this)})}};function ww(n){return Array.isArray(n)&&n.some(e=>Array.isArray(e)||e?.sequence)}function Ny(n={}){let{scope:e,reduceMotion:t,skipAnimations:i}=n;function s(r,o,a){let c=ni.current?.transition,l={};t!==void 0&&(l.reduceMotion=t),i!==void 0&&(l.skipAnimations=i);let u;if(ww(r)){let d={...l,...o,scope:e};c&&(d.defaultTransition={...c,...d.defaultTransition}),d.reduceMotion=o?.reduceMotion??d.defaultTransition?.reduceMotion??t,u=new xl(r,d)}else{let{onComplete:d,...h}=a||{},f={...l,...c,...h},{onUpdate:x}=h,y=typeof r=="number"||typeof r=="string"&&(typeof o=="string"||Array.isArray(o))?[x||(()=>{}),Array.isArray(o)?o:[r,o],{...f,onUpdate:void 0}]:[r,o,f];u=new xl([y],{...l,onComplete:d,scope:e},Rh(r,o,f,e))}return u}return s}var Ds=Object.assign(Ny(),{addEffect:Rp,removeEffect:Mh});var Fy={width:522,height:695,aspect:.75108,scale:1.08594,points:{browL:[.3281,.44332],browR:[.68426,.40441],eyeL:[.30867,.52601],eyeR:[.6454,.4871],nose:[.50942,.61355],mouth:[.51589,.73515],cheekL:[.24392,.66705],cheekR:[.77492,.61842],crown:[.45114,.11259],centre:[.50294,.56005],chin:[.55475,.9832]},moodEyes:{main:{eyeL:[.30867,.52601],eyeR:[.6454,.4871]},asleep:{eyeL:[.311,.52992],eyeR:[.64644,.49238]},shocked:{eyeL:[.32121,.52435],eyeR:[.63656,.48881]},crying:{eyeL:[.31424,.53025],eyeR:[.65136,.48385]},confused:{eyeL:[.32105,.51597],eyeR:[.63093,.48385]},sad:{eyeL:[.31472,.52363],eyeR:[.64262,.48644]}},moods:["asleep","shocked","crying","confused","sad"]};var ct=-.027,vn=.55;function jt(n,e,t){return n<e?e:n>t?t:n}function ot(n,e,t){return n+(e-n)*t}function Cn(n,e,t,i){return ot(n,e,1-Math.exp(-t*i))}function Mn(n){return n=jt(n,0,1),n*n*(3-2*n)}function No(n){return n=jt(n,0,1),1-Math.pow(1-n,3)}function Ch(n){return n=jt(n,0,1),n*n}function Fo(n,e=1.70158){return n=jt(n,0,1),1+(e+1)*Math.pow(n-1,3)+e*Math.pow(n-1,2)}function Rw(n){return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)}async function Uy(n="./models.bin"){let e=await fetch(n);if(!e.ok)throw new Error(`Failed to load models: ${e.status}`);let t=await e.arrayBuffer(),i=new DataView(t),s=i.getUint32(0,!0),r=new Uint8Array(t,4,s),o=JSON.parse(new TextDecoder().decode(r)),a=4+s,c={};for(let l of o.meshes){let u=l.vertices,d=l.indices,h=new Float32Array(u*3);for(let v=0;v<u*3;v++)h[v]=i.getInt16(a,!0)/2e4,a+=2;let f=new Float32Array(u*3);for(let v=0;v<u*3;v++)f[v]=i.getInt8(a)/127,a+=1;let x=new Float32Array(u*3);for(let v=0;v<u*3;v++)x[v]=Rw(i.getUint8(a)/255),a+=1;let y=new Uint32Array(d),m=0;for(let v=0;v<d;v++){let T=i.getInt32(a,!0);a+=4,m+=T,y[v]=m}let g=new Dt;g.setAttribute("position",new Zt(h,3)),g.setAttribute("normal",new Zt(f,3)),g.setAttribute("color",new Zt(x,3)),g.setIndex(new Zt(y,1)),c[l.name]=g}return c}function Qt(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function bi(n,e=1,t=1){let i=new Vn(n);return i.colorSpace=Vt,(e!==1||t!==1)&&(i.wrapS=Bn,i.wrapT=Bn,i.repeat.set(e,t)),i}function Sn(n="rgba(255,235,190,1)",e="rgba(255,190,120,0)"){let t=Qt(128,128),i=t.getContext("2d"),s=i.createRadialGradient(64,64,2,64,64,64);s.addColorStop(0,n),s.addColorStop(.45,n.replace(/,\s*1\)$/,",0.45)")),s.addColorStop(1,e),i.fillStyle=s,i.fillRect(0,0,128,128);let r=new Vn(t);return r.colorSpace=Vt,r}function yr(n="#fff4c8"){let e=Qt(128,128),t=e.getContext("2d"),i=t.createRadialGradient(64,64,0,64,64,52);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.28,n),i.addColorStop(1,"rgba(255,240,180,0)"),t.fillStyle=i,t.beginPath();for(let r=0;r<8;r++){let o=r*Math.PI/4,a=r%2===0?58:11,c=64+Math.cos(o)*a,l=64+Math.sin(o)*a;r===0?t.moveTo(c,l):t.lineTo(c,l)}t.closePath(),t.fill();let s=new Vn(e);return s.colorSpace=Vt,s}function Oy(){let n=Qt(512,512),e=n.getContext("2d");e.fillStyle="#6f462f",e.fillRect(0,0,512,512);let t=8,i=512/t;for(let s=0;s<t;s++){let r=(s%2===0?1:-1)*6+Math.sin(s*2.1)*8,o=jt(114+r,85,140),a=jt(72+r*.7,50,98),c=jt(47+r*.5,32,68);e.fillStyle=`rgb(${o|0},${a|0},${c|0})`,e.fillRect(0,s*i,512,i-2),e.strokeStyle="rgba(42,22,12,0.16)",e.lineWidth=1.5;for(let u=0;u<14;u++){let d=s*i+4+u/14*(i-8);e.beginPath(),e.moveTo(0,d);for(let h=0;h<=512;h+=64)e.lineTo(h,d+Math.sin(h*.02+s+u)*2.5);e.stroke()}e.fillStyle="#3b2114",e.fillRect(0,(s+1)*i-2,512,2);let l=(s*173+90)%440+36;e.fillRect(l,s*i,2,i)}return bi(n,2,2)}function By(){let n=Qt(256,256),e=n.getContext("2d");e.fillStyle="#252659",e.fillRect(0,0,256,256);for(let t=0;t<256;t+=32)e.fillStyle="rgba(72,76,146,0.22)",e.fillRect(t,0,14,256);e.fillStyle="rgba(255,222,165,0.26)";for(let t=16;t<256;t+=32)for(let i=7;i<256;i+=32)e.beginPath(),e.arc(i+t/32%2*16,t,2.2,0,Math.PI*2),e.fill();return bi(n,3,2)}function Hy(){let n=Qt(512,512),e=n.getContext("2d"),t=e.createLinearGradient(0,0,512,512);t.addColorStop(0,"#17234f"),t.addColorStop(.5,"#1e3270"),t.addColorStop(1,"#152047"),e.fillStyle=t,e.fillRect(0,0,512,512);let i=[[120,140,110,"rgba(92,126,235,0.18)"],[390,290,130,"rgba(130,100,220,0.16)"],[180,410,100,"rgba(80,180,225,0.15)"]];for(let[o,a,c,l]of i){let u=e.createRadialGradient(o,a,8,o,a,c);u.addColorStop(0,l),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect(0,0,512,512)}e.strokeStyle="rgba(255,236,185,0.22)",e.lineWidth=1.5;let s=[[72,95],[118,68],[164,108],[210,82]];e.beginPath(),s.forEach(([o,a],c)=>c?e.lineTo(o,a):e.moveTo(o,a)),e.stroke();for(let o=0;o<62;o++){let a=(o*197+31)%512,c=(o*131+53)%512,l=o%7===0?3.8:o%3===0?2.4:1.5;e.fillStyle=o%5===0?"#ffe6a3":"#e8f1ff",e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.fill()}let r=(o,a,c,l,u,d)=>{e.save(),e.translate(o,a),e.rotate(d),e.fillStyle=l,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill(),e.strokeStyle=u,e.lineWidth=4,e.beginPath(),e.ellipse(0,0,c*1.9,c*.48,0,0,Math.PI*2),e.stroke(),e.restore()};return r(355,130,22,"#f0b86e","#ffe4ad",-.35),r(140,345,16,"#89b8f5","#cfe4ff",.28),e.save(),e.translate(390,395),e.fillStyle="#fff2be",e.beginPath(),e.arc(0,0,22,0,Math.PI*2),e.fill(),e.fillStyle="#1b2b61",e.beginPath(),e.arc(9,-6,19,0,Math.PI*2),e.fill(),e.restore(),bi(n,1,1)}function Vy(){let n=Qt(512,512),e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0a1230"),t.addColorStop(.55,"#1b2c5c"),t.addColorStop(1,"#314b80"),e.fillStyle=t,e.fillRect(0,0,512,512);for(let s=0;s<65;s++){let r=(s*197+43)%512,o=(s*131+29)%340,a=s%5===0?2.5:1.3;e.fillStyle=`rgba(255,248,225,${.55+s%4*.12})`,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()}let i=e.createRadialGradient(365,130,18,365,130,92);return i.addColorStop(0,"rgba(255,250,226,1)"),i.addColorStop(.42,"rgba(255,242,195,0.45)"),i.addColorStop(1,"rgba(255,242,195,0)"),e.fillStyle=i,e.beginPath(),e.arc(365,130,92,0,Math.PI*2),e.fill(),e.fillStyle="#fff9e6",e.beginPath(),e.arc(365,130,38,0,Math.PI*2),e.fill(),e.fillStyle="#b9cbe3",e.beginPath(),e.moveTo(0,512),e.lineTo(0,415),e.quadraticCurveTo(140,345,290,415),e.quadraticCurveTo(420,360,512,410),e.lineTo(512,512),e.closePath(),e.fill(),e.fillStyle="#eef4fc",e.beginPath(),e.moveTo(0,512),e.lineTo(0,445),e.quadraticCurveTo(160,390,315,448),e.quadraticCurveTo(435,412,512,445),e.lineTo(512,512),e.closePath(),e.fill(),bi(n)}function zy(){let n=Qt(512,512),e=n.getContext("2d"),t=256,i=256,s=[[252,"#f0e2ca"],[232,"#b9445b"],[192,"#3d588f"],[152,"#e2b45c"],[116,"#f0e2ca"],[82,"#c85a6f"],[42,"#4a6b9e"]];for(let[r,o]of s)e.fillStyle=o,e.beginPath(),e.arc(t,i,r,0,Math.PI*2),e.fill();return bi(n)}function ky(n){let e=Qt(256,256),t=e.getContext("2d");if(n==="heart")t.fillStyle="#f8eae4",t.fillRect(0,0,256,256),t.fillStyle="#ea6c87",t.beginPath(),t.moveTo(128,198),t.bezierCurveTo(44,138,42,68,92,68),t.bezierCurveTo(116,68,128,86,128,98),t.bezierCurveTo(128,86,140,68,164,68),t.bezierCurveTo(214,68,212,138,128,198),t.fill();else{let i=t.createLinearGradient(0,0,0,256);i.addColorStop(0,"#182452"),i.addColorStop(1,"#3b4e86"),t.fillStyle=i,t.fillRect(0,0,256,256),t.fillStyle="#ffe9b2",t.beginPath(),t.arc(178,72,28,0,Math.PI*2),t.fill(),t.fillStyle="#242950",t.beginPath(),t.moveTo(0,256),t.lineTo(0,175),t.lineTo(80,108),t.lineTo(155,185),t.lineTo(205,132),t.lineTo(256,195),t.lineTo(256,256),t.closePath(),t.fill(),t.fillStyle="#f4f7fc",t.beginPath(),t.moveTo(80,108),t.lineTo(54,131),t.lineTo(80,126),t.lineTo(106,134),t.closePath(),t.fill()}return bi(e)}function Gy(n){let e=Qt(256,160),t=e.getContext("2d");t.fillStyle="#f6ecd7",t.fillRect(0,0,256,160),t.strokeStyle="#c59c54",t.lineWidth=5,t.strokeRect(8,8,240,144),t.fillStyle="#8b5e34",t.font="600 22px Manrope, sans-serif",t.textAlign="center",t.fillText("F  R  O  M",128,52);let i=String(n||"You").trim(),s=54;for(;s>22&&(t.font=`italic 600 ${s}px Fraunces, serif`,!(t.measureText(i).width<=212));)s-=3;return t.fillStyle="#3f221f",t.fillText(i,128,114),bi(e)}function Wy(n="",e=""){let t=Qt(320,560),i=t.getContext("2d"),s=i.createLinearGradient(0,0,320,0);if(s.addColorStop(0,"#c89e69"),s.addColorStop(.11,"#f3dfb6"),s.addColorStop(.89,"#f3dfb6"),s.addColorStop(1,"#c89e69"),i.fillStyle=s,i.fillRect(0,0,320,560),e){i.fillStyle="#6b4528",i.font="italic 600 20px Fraunces, Georgia, serif",i.textAlign="center",i.fillText(`From ${n}`,160,56),i.strokeStyle="rgba(130,86,40,0.45)",i.lineWidth=1.5,i.beginPath(),i.moveTo(58,72),i.lineTo(262,72),i.stroke(),i.fillStyle="#3a2415",i.font="19px Georgia, serif",i.textAlign="left";let r=String(e).trim().split(/\s+/),o="",a=110,c=240;for(let l of r){let u=o?`${o} ${l}`:l;if(i.measureText(u).width>c&&o){if(i.fillText(o,40,a),o=l,a+=30,a>430)break}else o=u}o&&a<=430&&i.fillText(o,40,a)}else{i.strokeStyle="rgba(92,56,28,0.45)",i.lineWidth=4,i.lineCap="round";for(let r=52;r<430;r+=30){i.beginPath();let o=180+Math.sin(r*.13)*35;i.moveTo(40,r);for(let a=55;a<=40+o;a+=18)i.lineTo(a,r+Math.sin(a*.2+r)*3.5);i.stroke()}}return i.fillStyle="#b42336",i.beginPath(),i.arc(245,492,26,0,Math.PI*2),i.fill(),i.fillStyle="#8b1626",i.beginPath(),i.arc(245,492,17,0,Math.PI*2),i.fill(),bi(t)}function Xy(){let n=Qt(256,160),e=n.getContext("2d");e.fillStyle="#8fd0d6",e.fillRect(0,0,256,160),e.fillStyle="rgba(255,255,255,0.4)",e.fillRect(0,0,256,18),e.fillRect(0,142,256,18),e.fillStyle="#e56f89";let t=[[48,56],[128,92],[206,58],[76,118],[182,116]];for(let[i,s]of t)e.beginPath(),e.moveTo(i,s+14),e.bezierCurveTo(i-18,s+2,i-16,s-14,i-5,s-12),e.bezierCurveTo(i-1,s-11,i,s-6,i,s-5),e.bezierCurveTo(i,s-6,i+1,s-11,i+5,s-12),e.bezierCurveTo(i+16,s-14,i+18,s+2,i,s+14),e.fill();return bi(n)}function qy(){let n=Qt(64,256),e=n.getContext("2d");e.fillStyle="rgba(130,205,255,0.88)",e.fillRect(0,0,64,256);for(let i=0;i<256;i+=32)e.fillStyle="rgba(225,245,255,0.75)",e.fillRect(10,i,14,18),e.fillStyle="rgba(72,155,235,0.55)",e.fillRect(36,(i+12)%256,12,16);let t=bi(n,1,2);return t.wrapT=Bn,t}function Hp(n="#6ea3df"){let e=Qt(256,256),t=e.getContext("2d");t.fillStyle=n,t.fillRect(0,0,256,256),t.fillStyle="rgba(255,255,255,0.06)";for(let o=0;o<256;o+=8)t.fillRect(0,o,256,2);t.fillStyle="rgba(255,250,235,0.65)";let i=[[24,30],[92,58],[160,24],[228,72],[58,134],[132,162],[204,128],[40,212],[110,232],[192,218]];for(let[o,a]of i)t.beginPath(),t.arc(o,a,3.2,0,Math.PI*2),t.fill();t.fillStyle="#ffe599";let s=[[62,34,9],[196,44,10],[28,106,8],[148,100,9],[92,194,10],[226,178,8],[164,236,7]];for(let[o,a,c]of s){t.beginPath();for(let l=0;l<8;l++){let u=l*Math.PI/4,d=l%2===0?c:c*.34,h=o+Math.cos(u)*d,f=a+Math.sin(u)*d;l===0?t.moveTo(h,f):t.lineTo(h,f)}t.closePath(),t.fill()}let r=(o,a,c)=>{t.save(),t.translate(o,a),t.rotate(-.35),t.fillStyle="#fff3c4",t.beginPath(),t.arc(0,0,c,0,Math.PI*2),t.fill(),t.fillStyle=n,t.beginPath(),t.arc(c*.42,-c*.25,c*.85,0,Math.PI*2),t.fill(),t.restore()};return r(122,42,9),r(214,122,9),r(54,176,8),bi(e,1,1)}function yl(n,{bg:e=null,fg:t="#fff",stroke:i="#1c1230",size:s=128,font:r="900 84px Manrope, sans-serif",burst:o=null}={}){let a=Qt(s,s),c=a.getContext("2d");if(o){c.fillStyle=o,c.strokeStyle=i,c.lineWidth=5,c.beginPath();let u=10;for(let d=0;d<u*2;d++){let h=d*Math.PI/u-Math.PI/2,f=d%2===0?s*.46:s*.3,x=s/2+Math.cos(h)*f,y=s/2+Math.sin(h)*f;d===0?c.moveTo(x,y):c.lineTo(x,y)}c.closePath(),c.fill(),c.stroke()}else e&&(c.fillStyle=e,c.beginPath(),c.arc(s/2,s/2,s*.42,0,Math.PI*2),c.fill());c.font=r,c.textAlign="center",c.textBaseline="middle",i&&!o&&(c.lineWidth=8,c.strokeStyle=i,c.strokeText(n,s/2,s/2+4)),c.fillStyle=t,c.fillText(n,s/2,s/2+4);let l=new Vn(a);return l.colorSpace=Vt,new Wt({map:l,transparent:!0,depthTest:!1})}function Yy(){let n=Qt(128,128),e=n.getContext("2d");e.fillStyle="#73c6ff",e.strokeStyle="#1b5f99",e.lineWidth=5,e.beginPath(),e.moveTo(64,14),e.bezierCurveTo(106,62,102,112,64,112),e.bezierCurveTo(26,112,22,62,64,14),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.85)",e.beginPath(),e.ellipse(48,72,7,16,.25,0,Math.PI*2),e.fill();let t=new Vn(n);return t.colorSpace=Vt,new Wt({map:t,transparent:!0,depthTest:!1})}function Zy(n="#ff4b72"){let e=Qt(128,128),t=e.getContext("2d");t.fillStyle=n,t.beginPath(),t.moveTo(64,106),t.bezierCurveTo(16,72,16,28,44,28),t.bezierCurveTo(56,28,64,38,64,46),t.bezierCurveTo(64,38,72,28,84,28),t.bezierCurveTo(112,28,112,72,64,106),t.fill(),t.fillStyle="rgba(255,220,230,0.65)",t.beginPath(),t.ellipse(44,46,8,5,-.5,0,Math.PI*2),t.fill();let i=new Vn(e);return i.colorSpace=Vt,new Wt({map:i,transparent:!0,depthTest:!1})}function Vp(n=.28){let e=new ei;e.moveTo(0,-.55),e.bezierCurveTo(-.72,-.05,-.76,.58,-.34,.62),e.bezierCurveTo(-.1,.64,0,.44,0,.34),e.bezierCurveTo(0,.44,.1,.64,.34,.62),e.bezierCurveTo(.76,.58,.72,-.05,0,-.55);let t=new pi(e,{depth:n,bevelEnabled:!0,bevelSegments:8,steps:2,bevelSize:.11,bevelThickness:.11,curveSegments:24});return t.center(),t}var Ph={asleep:{photo:"asleep",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},rubbing:{photo:"asleep",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},grumpy:{photo:"asleep",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},shocked:{photo:"shocked",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:"!",hearts:!1,sparkles:!1,sweat:!1},nervous:{photo:"shocked",blink:!1,blush:0,wet:!1,well:0,shiver:.3,burst:null,hearts:!1,sparkles:!1,sweat:!0},amazed:{photo:"shocked",blink:!1,blush:.3,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!0,sweat:!1},hurt:{photo:"crying",blink:!1,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!0},honking:{photo:"crying",blink:!1,blush:.38,wet:!0,well:.35,shiver:.25,burst:null,hearts:!1,sparkles:!1,sweat:!1},bawling:{photo:"sad",blink:!0,blush:.42,wet:!0,well:.9,shiver:.32,burst:null,hearts:!1,sparkles:!1,sweat:!1},curious:{photo:"confused",blink:!0,blush:0,wet:!1,well:0,shiver:0,burst:"?",hearts:!1,sparkles:!1,sweat:!1},reading:{photo:"confused",blink:!0,blush:0,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},touched:{photo:"sad",blink:!0,blush:.38,wet:!0,well:.5,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},wobbling:{photo:"sad",blink:!0,blush:.6,wet:!0,well:.8,shiver:1,burst:null,hearts:!1,sparkles:!1,sweat:!1},happy:{photo:"main",blink:!0,blush:.32,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!1,sweat:!1},warm:{photo:"main",blink:!0,blush:.42,wet:!1,well:0,shiver:0,burst:null,hearts:!1,sparkles:!0,sweat:!1},joyful:{photo:"main",blink:!0,blush:.5,wet:!1,well:0,shiver:0,burst:null,hearts:!0,sparkles:!1,sweat:!1}};function Ky(n){return new Promise((e,t)=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=t,i.src=n})}function $y(n,e,t,i=6){let s=Math.max(0,Math.round(e-i)),r=Math.max(0,Math.round(t-i)),o=i*2,a=n.getImageData(s,r,o,o).data,c=0,l=0,u=0,d=0;for(let h=0;h<a.length;h+=4)a[h+3]>200&&(c+=a[h],l+=a[h+1],u+=a[h+2],d++);return d?[Math.round(c/d),Math.round(l/d),Math.round(u/d)]:[196,148,131]}function Cw(n,e,t,i){let s=n.naturalWidth||t,r=n.naturalHeight||i,o=r/640,a=Qt(s,r),c=a.getContext("2d",{willReadFrequently:!0});c.drawImage(n,0,0,s,r);let l=[e.eyeL[0]*s,e.eyeL[1]*r],u=[e.eyeR[0]*s,e.eyeR[1]*r],d=Math.atan2(u[1]-l[1],u[0]-l[0]),h=Qt(s,r),f=h.getContext("2d");f.drawImage(a,0,0);let x=50*o,y=21*o;for(let[T,S]of[l,u]){let A=$y(c,T,S-28*o,6),E=$y(c,T,S+28*o,6),p=[Math.round((A[0]+E[0])*.5),Math.round((A[1]+E[1])*.5),Math.round((A[2]+E[2])*.5)];f.save(),f.translate(T,S),f.rotate(d);let _=f.createRadialGradient(0,0,y*.35,0,0,x);_.addColorStop(0,`rgba(${p[0]},${p[1]},${p[2]},1)`),_.addColorStop(.75,`rgba(${p[0]},${p[1]},${p[2]},0.96)`),_.addColorStop(1,`rgba(${p[0]},${p[1]},${p[2]},0)`),f.fillStyle=_,f.scale(1,y/x),f.beginPath(),f.arc(0,0,x,0,Math.PI*2),f.fill(),f.restore(),f.save(),f.translate(T,S+3*o),f.rotate(d),f.strokeStyle="rgba(28,18,16,0.92)",f.lineWidth=Math.max(4,10*o),f.lineCap="round",f.beginPath(),f.moveTo(-34*o,-2*o),f.quadraticCurveTo(0,12*o,34*o,-2*o),f.stroke(),f.restore()}let m=Qt(s,r),g=m.getContext("2d");g.drawImage(a,0,0);for(let[T,S]of[l,u])g.save(),g.translate(T,S),g.rotate(d),g.strokeStyle="rgba(165,220,255,0.72)",g.lineWidth=Math.max(3,5.5*o),g.lineCap="round",g.beginPath(),g.moveTo(-26*o,13*o),g.quadraticCurveTo(0,21*o,26*o,13*o),g.stroke(),g.fillStyle="rgba(255,255,255,0.92)",g.beginPath(),g.arc(-9*o,-5*o,4.6*o,0,Math.PI*2),g.arc(8*o,4*o,2.9*o,0,Math.PI*2),g.fill(),g.restore();let v=T=>{let S=new Vn(T);return S.colorSpace=Vt,S};return{open:v(a),blink:v(h),wet:v(m)}}async function Jy(n){let e=new lt,t=.72*n.scale,i=t*n.aspect,s=le=>[(le[0]-.5)*i,(.5-le[1])*t],r=["main",...n.moods],o={},a=null;try{a=await Ky("./face.webp")}catch(le){console.warn("Could not load face.webp",le)}for(let le of r){let ae=a;if(le!=="main")try{ae=await Ky(`./face-${le}.webp`)}catch{ae=a}if(ae){let P=n.moodEyes[le]||n.moodEyes.main;o[le]=Cw(ae,P,n.width,n.height)}}if(!o.main){let le=Qt(512,640),ae=le.getContext("2d");ae.fillStyle="#c49483",ae.beginPath(),ae.ellipse(256,320,190,250,0,0,Math.PI*2),ae.fill();let P=new Vn(le);P.colorSpace=Vt,o.main={open:P,blink:P,wet:P}}let c=new cn(i,t),l=new Ft({map:o.main.open,color:16051948,transparent:!0,alphaTest:.35,side:Xt}),u=new j(c,l);e.add(u);let d=Sn("rgba(255,105,130,1)","rgba(255,105,130,0)"),h=new Ft({map:d,transparent:!0,opacity:0,depthWrite:!1}),f=new cn(.15,.1),[x,y]=s(n.points.cheekL),[m,g]=s(n.points.cheekR),v=new j(f,h);v.position.set(x*.92,y,.015);let T=new j(f,h);T.position.set(m*.92,g,.015),e.add(v,T);let[S,A]=s(n.points.eyeL),[E,p]=s(n.points.eyeR),[,_]=s(n.points.chin),D=Sn("rgba(160,222,255,1)","rgba(110,195,255,0)"),C=new Wt({map:D,transparent:!0,opacity:0,depthTest:!1}),R=new zt(C);R.position.set(S-.032,A-.028,.028);let I=new zt(C);I.position.set(E+.032,p-.028,.028),e.add(R,I);let L=qy(),B=new Ft({map:L,transparent:!0,opacity:0,side:Xt,depthWrite:!1}),V=(le,ae,P)=>{let ue=ot(ae,_,.72),de=new $r([new N(le,ae-.01,.03),new N(le+P*.045,ot(ae,ue,.35),.045),new N(le+P*.07,ot(ae,ue,.7),.04),new N(le+P*.06,ue,.03)]);return new j(new wa(de,16,.015,6,!1),B)},q=V(S,A,-1),z=V(E,p,1);e.add(q,z);let $=new zt(yl("!",{burst:"#ffe36e",fg:"#c81d38",stroke:"#3a101e"}));$.position.set(.34,.4,.05),$.scale.set(.2,.2,1),$.visible=!1;let X=new zt(yl("?",{burst:"#c8ecff",fg:"#1e3570",stroke:"#152042"}));X.position.set(.35,.37,.05),X.scale.set(.19,.19,1),X.visible=!1;let se=new zt(Yy());se.position.set(.31,.16,.05),se.scale.set(.09,.09,1),se.visible=!1;let Se=[],Fe=[[-.36,.24,.13],[.36,.3,.16],[.08,.47,.11]];for(let[le,ae,P]of Fe){let ue=new zt(Zy(le<0?"#ff6a8d":"#ff3f6b"));ue.position.set(le,ae,.05),ue.scale.set(P,P,1),ue.visible=!1,Se.push({sprite:ue,base:[le,ae,P]}),e.add(ue)}let Je=yr("#fff2ba"),oe=[],Me=[[-.34,.26,.12],[.36,.22,.14],[.2,.44,.09]];for(let[le,ae,P]of Me){let ue=new zt(new Wt({map:Je,transparent:!0,depthTest:!1}));ue.position.set(le,ae,.05),ue.scale.set(P,P,1),ue.visible=!1,oe.push({sprite:ue,base:[le,ae,P]}),e.add(ue)}e.add($,X,se);let J="asleep",he=0,O=0,ne=!1,Pe=2.6,pe=0,De=0;function qe(le){Ph[le]||(le="happy"),le!==J&&(J=le,he=0,O=1,Pe=le==="wobbling"?1.3:2+Math.random()*2,pe=0)}function ie(le){ne=!!le}function me(le){let ae=Ph[J];return!ae||!ae.shiver?0:Math.sin(le*48)*.045*ae.shiver}function fe(le){De+=le,he+=le;let ae=Ph[J]||Ph.happy;O=Math.max(0,O-le*5.2);let P=1+Math.sin(O*Math.PI)*.08;e.scale.setScalar(P);let ue=!1;ae.blink&&(Pe-=le,Pe<=0&&(pe=.125,Pe=J==="wobbling"?1.3:2+Math.random()*2),pe>0&&(pe-=le,ue=!0));let de=o[ae.photo]||o.main,Oe=ue?de.blink:ae.wet?de.wet:de.open;l.map!==Oe&&(l.map=Oe,l.needsUpdate=!0),h.opacity=ot(h.opacity,ae.blush*.55,Math.min(1,le*7));let we=ae.well;C.opacity=ot(C.opacity,we,Math.min(1,le*6));let F=1+Math.sin(De*5.2)*.18;if(R.scale.set(.036*F,.042*F,1),I.scale.set(.036*F,.042*F,1),B.opacity=0,ne){let Re=De*.48%1;C.opacity=Math.max(C.opacity,.92),R.position.set(S-.022,ot(A-.024,_*.65,Re),.032),R.scale.set(.032,.044,1),I.position.set(E+.022,p-.026,.032),I.scale.set(.03*F,.038*F,1)}else R.position.set(S-.032,A-.028,.028),I.position.set(E+.032,p-.028,.028);let Ve=(Re=0)=>{let Ye=Math.max(0,Math.min(1,(he-Re)/.22));return Ye<1?Ye*(1.2-.2*Ye):1};if($.visible=ae.burst==="!",$.visible){let Re=Ve(0);$.scale.setScalar(.2*Re),$.position.y=.4+Math.sin(De*6)*.02}if(X.visible=ae.burst==="?",X.visible){let Re=Ve(0);X.scale.setScalar(.19*Re),X.position.y=.37+Math.sin(De*4.5)*.02}if(se.visible=ae.sweat,se.visible){let Re=he*.75%1;se.position.y=.2-Re*.14,se.material.opacity=1-Math.max(0,Re-.75)*4}Se.forEach(({sprite:Re,base:Ye},ye)=>{if(Re.visible=ae.hearts,Re.visible){let tt=Ve(ye*.12),We=Math.sin(De*3.8+ye*1.7)*.03;Re.position.set(Ye[0],Ye[1]+We,.05),Re.scale.setScalar(Ye[2]*tt*(.95+Math.sin(De*5+ye)*.1))}}),oe.forEach(({sprite:Re,base:Ye},ye)=>{if(Re.visible=ae.sparkles,Re.visible){let tt=Ve(ye*.1),We=.7+Math.abs(Math.sin(De*4.5+ye*2.1))*.5;Re.position.set(Ye[0],Ye[1]+Math.sin(De*2.6+ye)*.02,.05),Re.scale.setScalar(Ye[2]*tt*We)}})}return{group:e,cardW:i,cardH:t,eyeCenterUV:[(n.points.eyeL[0]+n.points.eyeR[0])*.5,(n.points.eyeL[1]+n.points.eyeR[1])*.5],eyeLUV:n.points.eyeL,eyeRUV:n.points.eyeR,noseUV:n.points.nose,mouthUV:n.points.mouth,uvToLocal:s,setMood:qe,setWaterfalls:ie,getShiver:me,update:fe,getMood:()=>J,getShiverTime:()=>De}}var jy={sleep:{r:[-.23,.05,.14],l:[.23,.05,.14],rate:9},rest:{r:[-.2,.1,.3],l:[.2,.1,.3],rate:9},stand:{r:[-.33,0,.06],l:[.33,0,.06],rate:9},startle:{r:[-.5,.68,.2],l:[.5,.68,.2],rate:20},sore:{r:[-.19,1.06,.22],l:[.24,.14,.28],rate:9},eyes:{r:[-.105,.9,.25],l:[.105,.9,.25],rate:12},chin:{r:[-.06,.62,.3],l:[.32,.02,.08],rate:9},reach:{r:[-.22,.06,.45],l:[.22,.06,.45],rate:9},hold:{r:[-.21,.2,.42],l:[.21,.2,.42],rate:9},listen:{r:[-.15,.36,.4],l:[.42,.42,.32],rate:9},scroll:{r:[-.215,.46,.36],l:[.215,.46,.36],rate:9},offer:{r:[-.14,.3,.45],l:[.14,.3,.45],rate:9},cry:{r:[-.24,.78,.3],l:[.24,.78,.3],rate:12},nose:{r:[-.075,.84,.3],l:[.075,.84,.3],rate:14},chest:{r:[-.07,.3,.25],l:[.32,.02,.1],rate:9},dig:{r:[-.05,.3,.26],l:[.32,.02,.1],rate:9},present:{r:[-.14,.28,.45],l:[.14,.28,.45],rate:3.5},open:{r:[-.46,.52,.25],l:[.46,.52,.25],rate:6},chaseUp:{r:[-.3,1.02,.24],l:[.3,1.02,.24],rate:14},pullBox:{r:[-.46,-.06,.36],l:[.32,.08,.12],rate:11}},Qy={zero:[0,0,0],asleep:[.74,-.12,.3],curious:[.3,0,-.2],listen:[.02,.2,-.24],pick:[.12,0,.14],cry:[-.16,0,0],warm:[.08,0,-.14],grumpy:[.15,0,.16]},Ns=new N,_r=new N,Pw=new N,Iw=new N,Lw=new N(0,1,0);function e_(n,e,t,i,s){Ns.subVectors(e,n);let r=Ns.length(),o=Math.abs(t-i)+.02,a=t+i-.01,c=jt(r,o,a);Ns.normalize();let l=jt((t*t+c*c-i*i)/(2*t*c),-1,1),u=t*l,d=Math.sqrt(Math.max(0,t*t-u*u));_r.copy(s);let h=_r.dot(Ns);_r.addScaledVector(Ns,-h),_r.lengthSq()<1e-6&&_r.set(0,0,-1),_r.normalize();let f=Pw.copy(n).addScaledVector(Ns,u).addScaledVector(_r,d).clone(),x=Iw.copy(n).addScaledVector(Ns,Math.min(r,a)).clone();return{mid:f,end:x}}function Ih(n,e,t){let i=Ns.subVectors(t,e),s=i.length();n.position.copy(e).addScaledVector(i,.5),s>1e-5&&n.quaternion.setFromUnitVectors(Lw,i.normalize()),n.scale.set(1,Math.max(.01,s),1)}function t_(n,e){let t=new lt;t.position.set(0,vn,0);let i=new lt;t.add(i);let s=Hp("#6ea3df"),r=Hp("#598ec9"),o=new ke({color:7250911,map:s,roughness:.9,metalness:0}),a=new ke({color:16777215,map:s,roughness:.9,metalness:0}),c=new ke({color:16777215,map:r,roughness:.91,metalness:0});if(n.torso&&!n.torso.attributes.uv){let K=n.torso.attributes.position,W=new Float32Array(K.count*2);for(let Y=0;Y<K.count;Y++){let Te=K.getX(Y),Ue=K.getY(Y),U=K.getZ(Y);W[Y*2]=Math.atan2(Te,U)/(Math.PI*2)*2+.5,W[Y*2+1]=Ue*2.2}n.torso.setAttribute("uv",new Zt(W,2))}s.wrapS=Bn,s.wrapT=Bn,r.wrapS=Bn,r.wrapT=Bn,o.color.setHex(16777215);let l=new ke({color:15985371,roughness:.75}),u=new ke({color:14857308,roughness:.3,metalness:.72}),d=new ke({color:12883075,roughness:.65}),h=new ke({color:10846319,roughness:.72}),f=new ke({color:15101573,roughness:.9}),x=new ke({color:2303280,roughness:.35,metalness:.4}),y=new ke({color:13706808,roughness:.6}),m=new j(n.torso,o);m.castShadow=!0,m.receiveShadow=!0,i.add(m);let g=new j(new nn(.105,.021,14,32),l);g.rotation.x=Math.PI/2-.12,g.position.set(0,.472,0),i.add(g);let v=new j(new bt(.036,.34,.022),l);v.position.set(0,.285,.162),i.add(v);for(let K of[.385,.285,.185]){let W=new j(new wt(.014,10,10),u);W.position.set(0,K,.175),W.scale.z=.55,i.add(W)}let T=new j(new Et(.068,.082,.14,18),h);T.position.set(0,.505,-.042),T.castShadow=!0,i.add(T);for(let K of[-.205,.205]){let W=new j(new wt(.08,16,14),a);W.position.set(K,.425,0),W.castShadow=!0,i.add(W)}let S=new lt;S.position.set(0,.52,0),i.add(S);let A=new lt;A.position.set(0,.37,.105),A.renderOrder=3,S.add(A),A.add(e.group);let E=new ke({vertexColors:!0,roughness:.85,metalness:.02}),p=new j(n.cap,E);p.position.set(0,.115,-.03),p.scale.setScalar(.95),p.castShadow=!0,A.add(p);let _=new j(new wt(.082,16,14),new ke({color:15765402,roughness:.45}));_.position.set(0,.34,.03),_.scale.set(1,.72,.9),_.visible=!1,A.add(_);let D=new lt,C=new ke({color:13625599,transparent:!0,opacity:.24,roughness:.1,metalness:.1}),[R,I]=e.uvToLocal(e.eyeLUV),[L,B]=e.uvToLocal(e.eyeRUV),V=.066,q=new j(new nn(V,.0085,10,28),u);q.position.set(R,I,.045);let z=new j(new nn(V,.0085,10,28),u);z.position.set(L,B,.045);let $=new j(new di(V-.003,24),C);$.position.set(R,I,.044);let X=new j(new di(V-.003,24),C);X.position.set(L,B,.044);let se=Math.hypot(L-R,B-I),Se=Math.max(.015,se-V*2),Fe=new j(new Et(.006,.006,Se,8),u);Fe.rotation.z=Math.PI/2,Fe.position.set((R+L)*.5,(I+B)*.5+.006,.045),D.add(q,z,$,X,Fe),D.visible=!1,A.add(D);let Je=new ke({vertexColors:!0,roughness:.65});function oe(K,W,Y){let Te=new Et(K,W,1,14),Ue=new j(Te,Y);return Ue.castShadow=!0,Ue.receiveShadow=!0,Ue}function Me(K){let W=oe(.064,.076,a),Y=oe(.048,.063,a),Te=new j(new wt(.063,12,12),a),Ue=new j(new nn(.05,.016,10,18),l);Ue.rotation.x=Math.PI/2;let U=new j(n.hand,Je);U.castShadow=!0,K<0&&(U.scale.x=-1);let re;if(K<0)re=new j(new nn(.043,.0065,8,18),y),re.rotation.x=Math.PI/2;else{re=new lt;let xe=new j(new nn(.044,.0085,8,18),x);xe.rotation.x=Math.PI/2;let Ce=new j(new Et(.022,.022,.012,14),x);Ce.position.set(0,0,.046),Ce.rotation.x=Math.PI/2,re.add(xe,Ce)}return i.add(W,Y,Te,Ue,U,re),{side:K,shoulder:new N(K*.205,.425,0),upper:W,fore:Y,joint:Te,cuff:Ue,hand:U,accessory:re,cur:new N(K*.23,.05,.27),target:new N(K*.23,.05,.27)}}let J=Me(-1),he=Me(1),O=new lt;i.add(O);function ne(K){let W=oe(.082,.1,c),Y=oe(.058,.08,c),Te=new j(new wt(.078,12,12),c),Ue=new j(new nn(.06,.016,10,18),l);Ue.rotation.x=Math.PI/2;let U=new lt,re=new j(new bt(.115,.068,.21),f);re.position.set(0,.02,.05),re.castShadow=!0;let xe=new j(new wt(.062,12,10),f);xe.position.set(0,.032,.145),xe.scale.set(.95,.65,.9);let Ce=new j(new wt(.034,10,10),l);return Ce.position.set(0,.072,.125),U.add(re,xe,Ce),O.add(W,Y,Te,Ue,U),{side:K,hip:new N(K*.105,.02,0),thigh:W,shin:Y,knee:Te,cuff:Ue,slipper:U,footLocal:new N(K*.11,-vn+.015,.02)}}let Pe=ne(-1),pe=ne(1),De=9,qe=new N,ie=new N,me=0,fe=!0,le=0,ae=!1,P=0,ue=!1,de=null;function Oe(K,W=!1){let Y=jy[K]||jy.stand;J.target.set(...Y.r),he.target.set(...Y.l),De=Y.rate||9,W&&(J.cur.copy(J.target),he.cur.copy(he.target))}function we(K,W=!1){let Y=Array.isArray(K)?K:Qy[K]||Qy.zero;ie.set(Y[0],Y[1],Y[2]),W&&qe.copy(ie)}function F(K){ae=!!K}function Ve(K){ue=!!K,_.visible=ue}function Re(K){D.visible=!!K}function Ye(K){O.visible=!!K}function ye(K,W){Pe.footLocal.set(K[0],K[1],K[2]),pe.footLocal.set(W[0],W[1],W[2])}function tt(){Pe.footLocal.set(-.11,-vn+.015,.02),pe.footLocal.set(.11,-vn+.015,.02)}function We(){p.parent!==A&&A.add(p),p.position.set(0,.115,-.03),p.rotation.set(0,0,0),p.scale.setScalar(.95),p.visible=!0}let Ee=new Ln,w=new Ln,b=new Ln,k=new jn;function ge(K,W){me+=K;let Y=fe?Math.PI*2/3.8:2.1,Te=fe?.032:.012,Ue=Math.sin(me*Y);m.scale.set(1+Ue*Te*.45,1+Ue*Te*.35,1+Ue*Te);let U=Math.sin(me*.85)*.025,re=Math.sin(me*.52)*.018;qe.x=Cn(qe.x,ie.x,7.5,K),qe.y=Cn(qe.y,ie.y,7.5,K),qe.z=Cn(qe.z,ie.z,7.5,K);let xe=e.getShiver(me);S.rotation.set(qe.x+re,qe.y,qe.z+U);let Ce=0,G=0,_e=0,Ze=0;ae&&(le+=K,Ce=Math.cos(le*9)*.03,G=Math.sin(le*9)*.022,_e=-Math.cos(le*9+.8)*.03,Ze=Math.sin(le*9+.8)*.022,qe.x+=Math.sin(le*9)*.045*K*6);for(let[Q,st,je]of[[J,Ce,G],[he,_e,Ze]]){Q.cur.x=Cn(Q.cur.x,Q.target.x+st,De,K),Q.cur.y=Cn(Q.cur.y,Q.target.y+je,De,K),Q.cur.z=Cn(Q.cur.z,Q.target.z,De,K),de&&de(Q);let Be=new N(Q.side*.85,-.55,-.55),{mid:nt,end:At}=e_(Q.shoulder,Q.cur,.29,.27,Be);Ih(Q.upper,Q.shoulder,nt),Ih(Q.fore,nt,At),Q.joint.position.copy(nt);let qt=At.clone().sub(nt).normalize();Q.cuff.position.copy(At).addScaledVector(qt,-.022),Q.cuff.quaternion.setFromUnitVectors(new N(0,1,0),qt),Q.accessory.position.copy(At).addScaledVector(qt,-.008),Q.accessory.quaternion.setFromUnitVectors(new N(0,1,0),qt),Q.hand.position.copy(At),Q.hand.quaternion.setFromUnitVectors(new N(0,1,0),qt)}if(O.visible)for(let Q of[Pe,pe]){let st=new N(Q.side*.12,.18,1),{mid:je,end:Be}=e_(Q.hip,Q.footLocal,.27,.26,st);Ih(Q.thigh,Q.hip,je),Ih(Q.shin,je,Be),Q.knee.position.copy(je),Q.cuff.position.copy(Be).add(new N(0,.025,0)),Q.slipper.position.copy(Be),Q.slipper.rotation.set(0,Q.side*.08,0)}if(ue){P+=K;let Q=1+Math.sin(P*11)*.12;_.scale.set(Q,.72*Q,.9*Q)}e.update(K),W&&(i.updateWorldMatrix(!0,!1),S.updateWorldMatrix(!0,!1),S.getWorldQuaternion(w).invert(),W.getWorldQuaternion(Ee),k.set(0,0,qe.z+U+xe),b.setFromEuler(k),A.quaternion.copy(w).multiply(Ee).multiply(b))}function ce(K,W=new N){return(K<0?J:he).hand.getWorldPosition(W)}function Ae(K=new N){let W=new N,Y=new N;return J.hand.getWorldPosition(W),he.hand.getWorldPosition(Y),K.addVectors(W,Y).multiplyScalar(.5)}return{root:t,body:i,headPivot:S,faceHolder:A,capMesh:p,bump:_,glasses:D,setPose:Oe,setTilt:we,setRubbing:F,setBump:Ve,setGlasses:Re,setLegsVisible:Ye,setFootTargets:ye,resetFeet:tt,setDeepBreath:K=>{fe=!!K},setHandOverride:K=>{de=K},attachCapToHead:We,setArmTarget:(K,W,Y,Te)=>{(K<0?J:he).target.set(W,Y,Te)},getHandWorldPos:ce,getBetweenHandsWorld:Ae,update:ge,skinMat:d,reset:()=>{t.position.set(.4,.72,-1),i.rotation.set(-1.15,0,0),Ye(!1),Oe("sleep",!0),we("asleep",!0),F(!1),Ve(!1),Re(!1),fe=!0,tt(),We(),e.setMood("asleep"),e.setWaterfalls(!1)}}}var _l=new N;function ii(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;_l.copy(e),_l[i]=0,_l.normalize();let l=.5*o/(o+a),u=1-_l.angleTo(n)/c;return Math.sign(_l[t])===1?u*l:a/(o+a)+l+l*(1-u)}var si=class n extends bt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,u=new N(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,x=d.length/6,y=new N,m=.5/o;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[g+0]=u.x*Math.sign(c.x)+l.x*r,d[g+1]=u.y*Math.sign(c.y)+l.y*r,d[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/x)){case 0:y.set(1,0,0),f[v+0]=ii(y,l,"z","y",r,i),f[v+1]=1-ii(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),f[v+0]=1-ii(y,l,"z","y",r,i),f[v+1]=1-ii(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),f[v+0]=1-ii(y,l,"x","z",r,e),f[v+1]=ii(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),f[v+0]=1-ii(y,l,"x","z",r,e),f[v+1]=1-ii(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),f[v+0]=1-ii(y,l,"x","y",r,e),f[v+1]=1-ii(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),f[v+0]=ii(y,l,"x","y",r,e),f[v+1]=1-ii(y,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function n_(n="Friend"){let e=new lt,t=new ke({color:8014386,roughness:.72}),i=new ke({color:11105103,roughness:.7}),s=new ke({color:15985371,roughness:.78}),r=new ke({color:14857308,roughness:.3,metalness:.72}),o=new ke({color:11087685,roughness:.85}),a=By(),c=new ke({map:a,roughness:.88}),l=5.4,u=4.6,d=.24,h=new ke({map:Oy(),roughness:.72}),f=new ke({color:4926493,roughness:.8}),x=new j(new si(l,d,u,3,.045),[f,f,h,f,f,f]);x.position.set(.1,ct-d*.5,-.1),x.receiveShadow=!0,e.add(x);let y=3.25,m=.14,g=-2.32,v=-2.52,T=new j(new bt(l,y,m),c);T.position.set(.1,ct+y*.5,g),T.receiveShadow=!0,e.add(T);let S=new j(new bt(m,y,u),c);S.position.set(v,ct+y*.5,-.1),S.receiveShadow=!0,e.add(S);let A=(be,ve,Ie,He,gt,St)=>{let Lt=new j(new bt(be,ve,Ie),s);Lt.position.set(He,gt,St),e.add(Lt)};A(l,.14,.06,.1,ct+.07,g+.08),A(l+.06,.1,.09,.1,ct+y-.04,g+.08),A(.06,.14,u,v+.08,ct+.07,-.1),A(.09,.1,u+.06,v+.08,ct+y-.04,-.1);let E=new lt;E.position.set(.35,ct+1.85,g+.08),e.add(E);let p=1.65,_=1.38,D=new j(new cn(p,_),new Ft({map:Vy()}));D.position.z=.01,E.add(D);let C=34,R=new Float32Array(C*3),I=new Float32Array(C);for(let be=0;be<C;be++)R[be*3]=(Math.random()-.5)*(p-.08),R[be*3+1]=(Math.random()-.5)*(_-.08),R[be*3+2]=.03,I[be]=.18+Math.random()*.22;let L=new Dt;L.setAttribute("position",new Zt(R,3));let B=new Xs(L,new xs({color:16777215,size:.042,transparent:!0,opacity:.85}));E.add(B);let V=.085,q=(be,ve,Ie,He,gt,St)=>{let Lt=new j(new bt(be,ve,Ie),s);Lt.position.set(He,gt,St),E.add(Lt)};q(p+V*2,V,.1,0,_*.5+V*.5,.04),q(p+V*2,V,.12,0,-_*.5-V*.5,.05),q(V,_,.1,-p*.5-V*.5,0,.04),q(V,_,.1,p*.5+V*.5,0,.04),q(.045,_,.05,0,0,.05),q(p,.045,.05,0,.05,.05),q(p+.34,.06,.22,0,-_*.5-.09,.09);let z=new j(new Et(.026,.026,p+.72,12),r);z.rotation.z=Math.PI/2,z.position.set(0,_*.5+.19,.13),E.add(z);for(let be of[-1,1]){let ve=new j(new wt(.045,12,12),r);ve.position.set(be*(p*.5+.38),_*.5+.19,.13),E.add(ve);for(let He=0;He<3;He++){let gt=be*(p*.5+.08+He*.11),St=be*(p*.5+.24+He*.05),Lt=new j(new Et(.065,.085,_+.26,10),o);Lt.position.set((gt+St)*.5,.02,.14+He%2*.02),Lt.rotation.z=be*.09,Lt.scale.z=.6,Lt.castShadow=!0,E.add(Lt)}let Ie=new j(new nn(.11,.022,8,16),r);Ie.rotation.x=Math.PI/2,Ie.position.set(be*(p*.5+.22),-.18,.15),E.add(Ie)}let $=[],X=[16764784,16739206,7791784,8177919,16769162],se=[],Se=16;for(let be=0;be<Se;be++){let ve=be/(Se-1),Ie=ot(-2.3,2.55,ve),He=Math.sin(ve*Math.PI*3)*.16,gt=ct+2.95-Math.abs(He),St=g+.14;if(se.push(new N(Ie,gt,St)),be>0&&be<Se-1){let Lt=X[be%X.length],Gt=new Ft({color:Lt}),on=new j(new wt(.042,8,8),Gt);on.position.set(Ie,gt-.04,St),e.add(on),$.push({bulb:on,mat:Gt,phase:be*1.15,baseCol:new dt(Lt)})}}let Fe=new Dt().setFromPoints(se);e.add(new Ws(Fe,new gs({color:2236472})));let Je=new j(new bt(.28,.05,1.15),i);Je.position.set(v+.2,ct+1.95,.3),Je.castShadow=!0,e.add(Je),[13193060,4551848,14723404,5674618,9265059].forEach((be,ve)=>{let Ie=.22+ve%3*.045,He=new j(new bt(.16,Ie,.08),new ke({color:be,roughness:.7}));He.position.set(v+.2,ct+1.975+Ie*.5,-.1+ve*.095),e.add(He)});let Me=new j(new Et(.08,.06,.14,12),new ke({color:12742222,roughness:.8}));Me.position.set(v+.2,ct+2.045,.62),e.add(Me);let J=new ke({color:3902553,roughness:.75});for(let be=0;be<5;be++){let ve=be/5*Math.PI*2,Ie=new j(new wt(.06,8,8),J);Ie.position.set(v+.2+Math.cos(ve)*.04,ct+2.16,.62+Math.sin(ve)*.05),Ie.scale.set(.7,1.3,.8),e.add(Ie)}let he=(be,ve,Ie)=>{let He=new lt;He.position.set(v+.09,ve,Ie),He.rotation.y=Math.PI/2;let gt=new j(new bt(.56,.56,.05),r),St=new j(new cn(.46,.46),new Ft({map:ky(be)}));St.position.z=.028,He.add(gt,St),e.add(He)};he("heart",ct+1.25,.08),he("moon",ct+1.25,.85);let O=new lt;O.position.set(v+.12,ct+2.38,-.55),O.rotation.y=Math.PI/2;let ne=new j(new nn(.24,.075,10,22),new ke({color:2517825,roughness:.85}));O.add(ne);for(let be=0;be<8;be++){let ve=be/8*Math.PI*2,Ie=new j(new wt(.032,8,8),o);Ie.position.set(Math.cos(ve)*.24,Math.sin(ve)*.24,.07),O.add(Ie)}let Pe=new j(new bt(.18,.09,.05),o);Pe.position.set(0,-.25,.08),O.add(Pe),e.add(O);let pe=new lt;pe.position.set(v+.14,ct+1.35,-.78),pe.rotation.y=Math.PI/2;let De=new j(new Et(.075,.07,.34,12),o);De.scale.z=.55;let qe=new j(new Et(.092,.092,.1,12),s);qe.position.y=.18,qe.scale.z=.58;let ie=new j(new wt(.08,12,10),o);ie.position.set(.09,-.15,0),ie.scale.set(1.35,.8,.6),pe.add(De,qe,ie),e.add(pe);let me=new Ft({map:Sn("rgba(200,220,255,0.22)","rgba(160,195,255,0)"),transparent:!0,opacity:.45,depthWrite:!1,blending:An,side:Xt}),fe=new j(new cn(2.1,2.8),me);fe.position.set(.35,ct+1.12,-1.05),fe.rotation.set(-.62,.14,.12),e.add(fe);let le=38,ae=new Float32Array(le*3),P=new Float32Array(le);for(let be=0;be<le;be++)ae[be*3]=(Math.random()-.5)*4.4,ae[be*3+1]=ct+.35+Math.random()*2.6,ae[be*3+2]=-2+Math.random()*3.6,P[be]=Math.random()*Math.PI*2;let ue=new Dt;ue.setAttribute("position",new Zt(ae,3));let de=new Xs(ue,new xs({color:16771254,map:Sn("rgba(255,240,195,1)","rgba(255,215,140,0)"),size:.085,transparent:!0,opacity:.55,depthWrite:!1,blending:An}));e.add(de);let Oe=50,we=new Float32Array(Oe*3);for(let be=0;be<Oe;be++){let ve=Math.random()<.5?-1:1;we[be*3]=ve*(3.2+Math.random()*4.2)+(Math.random()-.5)*1.4,we[be*3+1]=-.5+Math.random()*5.2,we[be*3+2]=-5.5+Math.random()*4}let F=new Dt;F.setAttribute("position",new Zt(we,3));let Ve=new Xs(F,new xs({color:14673663,map:yr("#dfe8ff"),size:.14,transparent:!0,opacity:.42,depthWrite:!1,blending:An}));e.add(Ve);let Re=new lt;Re.position.set(.45,ct,-1.08),e.add(Re);let Ye=1.92,ye=2.15,tt=new j(new si(Ye,.32,ye,3,.03),t);tt.position.y=.24,tt.castShadow=!0,tt.receiveShadow=!0,Re.add(tt);for(let be of[-1,1])for(let ve of[-1,1]){let Ie=new j(new Et(.065,.055,.2,10),t);Ie.position.set(be*(Ye*.5-.12),.1,ve*(ye*.5-.12)),Re.add(Ie)}let We=new j(new si(Ye+.14,1.28,.14,3,.035),t);We.position.set(0,.72,-ye*.5+.02),We.castShadow=!0,Re.add(We);let Ee=new j(new si(Ye-.12,.92,.09,3,.03),new ke({color:12019320,roughness:.9}));Ee.position.set(0,.78,-ye*.5+.11),Re.add(Ee);let w=new j(new si(Ye-.12,.28,ye-.12,3,.05),new ke({color:16249578,roughness:.85}));w.position.y=.52,w.receiveShadow=!0,Re.add(w);let b=new j(new si(1.18,.22,.52,4,.08),new ke({color:16644594,roughness:.92}));b.position.set(0,.74,-.68),b.rotation.x=.18,b.castShadow=!0,Re.add(b);let k=new ke({color:14646161,roughness:.9});for(let be of[-.48,.48]){let ve=new j(new si(.42,.18,.34,4,.07),k);ve.position.set(be,.82,-.56),ve.rotation.set(.28,be>0?-.18:.18,0),ve.castShadow=!0,Re.add(ve)}let ge=new ke({map:Hy(),roughness:.88}),ce=new lt;Re.add(ce);let Ae=new j(new bt(Ye-.04,.22,1.46,8,2,10),ge);Ae.castShadow=!0,Ae.receiveShadow=!0,ce.add(Ae);let K=new j(new bt(Ye-.02,.16,.26),s);K.castShadow=!0,ce.add(K);let W=Ae.geometry.attributes.position,Y=new Float32Array(W.array.length);Y.set(W.array);let Te="cover",Ue=0;function U(be,ve=!1){Te=be,ve&&(Ue=be==="cover"?0:be==="lap"?1:2,re())}function re(){let be=Math.max(0,1-Ue),ve=Math.max(0,1-Math.abs(Ue-1)),Ie=Math.max(0,Ue-1);ce.position.set(0,ot(ot(.75,.72,ve),.74,Ie),ot(ot(.28,.45,ve),.88,Ie)),ce.scale.set(ot(1,.92,Ie),ot(1,1.45,Ie),ot(ot(1,.65,ve),.28,Ie)),K.position.set(0,.075,-.68),K.visible=Ie<.75;for(let He=0;He<W.count;He++){let gt=Y[He*3],St=Y[He*3+1],Lt=Y[He*3+2],Gt=St;if(St>0){let on=Math.exp(-Math.pow((gt+.04)/.45,2)-Math.pow((Lt+.28)/.42,2))*.28*be,xt=Math.exp(-Math.pow((gt+.04)/.42,2)-Math.pow((Lt-.36)/.28,2))*.16*be,Jt=(Math.sin(gt*6.5)*.06+Math.cos(Lt*5)*.05)*Ie;Gt+=on+xt+Jt}W.setXYZ(He,gt,Gt,Lt)}W.needsUpdate=!0,Ae.geometry.computeVertexNormals()}re();let xe=new lt;xe.position.set(1.88,ct,-1.68),e.add(xe);let Ce=new j(new si(.68,.06,.56,3,.018),t);Ce.position.y=.72,Ce.castShadow=!0,xe.add(Ce);let G=new j(new si(.6,.48,.48,3,.024),i);G.position.y=.45,G.castShadow=!0,xe.add(G);let _e=new j(new wt(.028,10,10),r);_e.position.set(0,.48,.26),xe.add(_e);for(let be of[-.26,.26])for(let ve of[-.2,.2]){let Ie=new j(new Et(.032,.024,.22,8),t);Ie.position.set(be,.11,ve),xe.add(Ie)}let Ze=new j(new Et(.08,.11,.05,14),r);Ze.position.set(-.08,.77,-.04);let Q=new j(new Et(.022,.026,.34,10),r);Q.position.set(-.08,.96,-.04);let st=new ke({color:16770229,emissive:16754253,emissiveIntensity:.4,roughness:.65,side:Xt}),je=new j(new Et(.11,.19,.22,18,1,!0),st);je.position.set(-.08,1.18,-.04),xe.add(Ze,Q,je);let Be=new zt(new Wt({map:Sn("rgba(255,212,135,0.85)","rgba(255,165,80,0)"),transparent:!0,opacity:.35,depthWrite:!1,blending:An}));Be.position.set(-.08,1.18,-.04),Be.scale.set(.95,.95,1),xe.add(Be);let nt=new Ms(16756316,1.2,6.5,1.6);nt.position.set(1.8,ct+1.18,-1.68),e.add(nt);let At=new j(new Et(.08,.08,.07,16),new ke({color:4891563,roughness:.4}));At.rotation.x=Math.PI/2,At.position.set(.17,.83,.06);let qt=new j(new di(.062,16),new Ft({color:16249313}));qt.position.set(.17,.83,.098),xe.add(At,qt);let Gi=new j(new Et(.046,.04,.1,14),s);Gi.position.set(.08,.8,.18),xe.add(Gi);let bn=Sn("rgba(255,250,242,0.75)","rgba(255,250,242,0)"),Fs=[];for(let be=0;be<3;be++){let ve=new zt(new Wt({map:bn,transparent:!0,opacity:0,depthWrite:!1}));ve.scale.setScalar(.08),xe.add(ve),Fs.push({sp:ve,ph:be/3})}let Pn=new lt;Pn.position.set(-1.55,ct,-1.35),e.add(Pn);let us=new j(new Et(.24,.18,.34,16),new ke({color:9386542,roughness:.78}));us.position.y=.17,us.castShadow=!0,Pn.add(us);let Zn=new j(new Et(.09,.11,.35,10),t);Zn.position.y=.42,Pn.add(Zn);let Us=new ke({color:2059075,roughness:.82});[[.74,.74,.8],[.62,.68,1.2],[.49,.62,1.58],[.34,.54,1.94]].forEach(([be,ve,Ie],He)=>{let gt=new j(new Qi(be,ve,14,2),Us);gt.position.y=Ie,gt.castShadow=!0,gt.receiveShadow=!0,Pn.add(gt);let St=new j(new nn(be*.76,.022,8,22),r);St.rotation.x=Math.PI/2+(He%2===0?.12:-.1),St.position.y=Ie-ve*.22,Pn.add(St);let Lt=[16732013,16765286,5687551,13073919];for(let Gt=0;Gt<5;Gt++){let on=Gt/5*Math.PI*2+He*.7,xt=new j(new wt(.052,10,10),new ke({color:Lt[(Gt+He)%Lt.length],roughness:.2,metalness:.65}));xt.position.set(Math.cos(on)*be*.72,Ie-ve*.12+Math.sin(Gt*2)*.04,Math.sin(on)*be*.72),Pn.add(xt)}});let Wi=new ei;for(let be=0;be<10;be++){let ve=be*Math.PI/5-Math.PI/2,Ie=be%2===0?.16:.07,He=Math.cos(ve)*Ie,gt=Math.sin(ve)*Ie;be===0?Wi.moveTo(He,gt):Wi.lineTo(He,gt)}Wi.closePath();let ai=new j(new pi(Wi,{depth:.045,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012}),new ke({color:16769149,emissive:16758832,emissiveIntensity:.9,roughness:.25,metalness:.7}));ai.geometry.center(),ai.position.y=2.28,Pn.add(ai);let Xi=new zt(new Wt({map:Sn("rgba(255,228,135,0.9)","rgba(255,190,80,0)"),transparent:!0,opacity:.65,depthWrite:!1,blending:An}));Xi.position.set(0,2.28,.02),Xi.scale.set(.75,.75,1),Pn.add(Xi);let Os=new Ms(16762746,1.1,5.5,1.6);Os.position.set(-1.35,ct+1.55,-1.05),e.add(Os);let Nn=(be,ve,Ie,He,gt,St,Lt=15985371)=>{let Gt=new lt;Gt.position.set(be,ct+He*.5,ve);let on=new j(new bt(Ie,He,gt),new ke({color:St,roughness:.5}));on.castShadow=!0;let xt=new ke({color:Lt,roughness:.35,metalness:.4}),Jt=new j(new bt(Ie+.014,He+.014,.045),xt),Fn=new j(new bt(.045,He+.014,gt+.014),xt);Gt.add(on,Jt,Fn),e.add(Gt)};Nn(-2.05,-.78,.34,.26,.32,3897543,16766320),Nn(-1.82,-1.85,.28,.34,.28,9393853,15985371),Nn(-.92,-1.78,.32,.22,.28,15239994,16770206),Nn(-.88,-.95,.26,.24,.26,3842975,16766320);let $t=new lt,rn=.36,In=rn*.72,Sr=new ke({color:12723003,roughness:.38}),Ne=new j(new bt(rn,In,rn),Sr);Ne.castShadow=!0,Ne.receiveShadow=!0;let at=new j(new bt(rn+.012,In+.008,.055),r),Xe=new j(new bt(.055,In+.008,rn+.012),r);$t.add(Ne,at,Xe);let M=Gy(n),H=new j(new cn(rn*.68,In*.58),new Ft({map:M}));H.position.set(0,-.01,rn*.5+.01),$t.add(H);let ee=new lt,Z=new j(new bt(rn+.036,.072,rn+.036),Sr);Z.castShadow=!0;let te=new j(new bt(rn+.048,.078,.055),r),Ge=new j(new bt(.055,.078,rn+.048),r);for(let be of[-1,1]){let ve=new j(new nn(.062,.018,8,16),r);ve.position.set(be*.058,.072,0),ve.rotation.set(.3,be*.25,be*.55),ee.add(ve)}ee.add(Z,te,Ge),ee.position.y=In*.5+.02,$t.add(ee);let Qe=new zt(new Wt({map:Sn("rgba(255,230,150,1)","rgba(255,200,100,0)"),transparent:!0,opacity:0,depthWrite:!1,blending:An}));Qe.scale.set(.95,.95,1),$t.add(Qe);let ze=new zt(new Wt({map:yr(),transparent:!0,opacity:0}));ze.position.set(0,.25,.22),ze.scale.set(.35,.35,1),$t.add(ze),$t.position.set(-1.32,ct+In*.5,-.45),e.add($t);let Ke=new j(new Et(.86,.88,.02,36),new ke({map:zy(),roughness:.92}));Ke.position.set(-1.12,ct+.01,1.05),Ke.receiveShadow=!0,e.add(Ke);let rt=new lt,ht=new ke({color:14242922,roughness:.9});for(let[be,ve]of[[-.14,.15],[.14,-.1]]){let Ie=new lt,He=new j(new bt(.115,.065,.21),ht);He.position.y=.032;let gt=new j(new wt(.034,8,8),s);gt.position.set(0,.072,.085),Ie.add(He,gt),Ie.position.set(be,.01,0),Ie.rotation.y=ve,rt.add(Ie)}rt.position.set(-1.12,ct+.015,1.05),e.add(rt);let _t=[],it=new ke({color:10181186,roughness:.82});for(let[be,ve]of[[1.48,1.32],[1.74,1.15]]){let Ie=new j(new Et(.085,.07,.09,14),it);Ie.position.set(be,ct+.045,ve);let He=new j(new Et(.055,.055,.12,12),s);He.position.set(be,ct+.12,ve);let gt=new j(new Qi(.032,.085,8),new Ft({color:16765546}));gt.position.set(be,ct+.215,ve),e.add(Ie,He,gt),_t.push({mesh:gt,phase:be*3.1})}let mt=1.2,Rt=0;function Nt(be){Rt+=be;for(let Ie=0;Ie<C;Ie++){let He=R[Ie*3+1]-I[Ie]*be,gt=R[Ie*3]+Math.sin(Rt*1.4+Ie)*.05*be;He<-_*.5+.05&&(He=_*.5-.05,gt=(Math.random()-.5)*(p-.08)),R[Ie*3]=gt,R[Ie*3+1]=He}L.attributes.position.needsUpdate=!0;for(let Ie of $){let He=.65+.35*Math.sin(Rt*3.2+Ie.phase);Ie.mat.color.copy(Ie.baseCol).multiplyScalar(He),Ie.bulb.scale.setScalar(.9+He*.2)}for(let Ie=0;Ie<le;Ie++)ae[Ie*3+1]+=Math.sin(Rt*.8+P[Ie])*.025*be,ae[Ie*3]+=Math.cos(Rt*.55+P[Ie]*1.3)*.022*be;ue.attributes.position.needsUpdate=!0;for(let Ie of Fs){let He=(Rt*.45+Ie.ph)%1;Ie.sp.position.set(.08+Math.sin(He*5+Ie.ph*6)*.025,.87+He*.22,.18),Ie.sp.scale.setScalar(.055+He*.09),Ie.sp.material.opacity=Math.sin(He*Math.PI)*.48}Ve.rotation.y=Math.sin(Rt*.06)*.08,ai.rotation.y=Math.sin(Rt*1.1)*.35,Xi.material.opacity=.5+Math.sin(Rt*2.4)*.18;for(let Ie of _t){let He=.85+Math.sin(Rt*14+Ie.phase)*.14+Math.cos(Rt*9+Ie.phase)*.08;Ie.mesh.scale.set(.9+(He-.85)*.5,He,.9+(He-.85)*.5)}nt.intensity=ot(nt.intensity,mt,Math.min(1,be*6)),Be.material.opacity=ot(Be.material.opacity,mt>2?.65:.28,Math.min(1,be*6)),st.emissiveIntensity=ot(st.emissiveIntensity,mt>2?1.1:.4,Math.min(1,be*6));let ve=Te==="cover"?0:Te==="lap"?1:2;Math.abs(Ue-ve)>.002&&(Ue=ot(Ue,ve,Math.min(1,be*6)),re())}function Pt(){$t.visible=!0,$t.position.set(-1.32,ct+In*.5,-.45),$t.rotation.set(0,.32,0),$t.scale.setScalar(1),ee.parent!==$t&&$t.add(ee),ee.position.set(0,In*.5+.02,0),ee.rotation.set(0,0,0),ee.visible=!0,Qe.material.opacity=0,ze.material.opacity=0}return{group:e,bed:Re,gift:$t,giftLid:ee,giftGlow:Qe,giftSp:ze,giftH:In,giftSize:rn,rugSlippers:rt,lampLight:nt,setLampOn:be=>{mt=be?3.6:1.2},setDuvet:U,resetGift:Pt,update:Nt,reset:()=>{U("cover",!0),Pt(),rt.visible=!0,mt=1.2,nt.intensity=1.2}}}function i_(n,e="",t=""){let i=new lt,s=new lt,r=new ke({vertexColors:!0,roughness:.85}),o=new j(n.catBody,r);o.castShadow=!0,o.receiveShadow=!0,s.add(o);let a=new lt;a.position.set(.17,.17,.01);let c=new j(n.catHead,r);c.rotation.y=Math.PI/2,c.castShadow=!0,a.add(c);let l=new j(new wt(.016,8,8),new ke({color:15762837,roughness:.4}));l.position.set(.105,-.022,0),a.add(l);let u=new gs({color:3877920});for(let Ne of[-1,1])for(let at of[-.012,0,.012]){let Xe=new Dt().setFromPoints([new N(.088,-.025+at*.4,Ne*.03),new N(.095,-.025+at*2.1,Ne*.115)]);a.add(new Ws(Xe,u))}let d=new lt,h=new lt,f=new Ft({color:2234388}),x=new Ft({color:16765516}),y=new Ft({color:16777215});for(let Ne of[-1,1]){let at=new j(new nn(.018,.004,6,12,Math.PI),f);at.rotation.set(0,Math.PI/2,Math.PI),at.position.set(.095,.015,Ne*.042),d.add(at);let Xe=new j(new wt(.019,10,10),x);Xe.position.set(.092,.014,Ne*.042);let M=new j(new wt(.011,8,8),f);M.position.set(.105,.014,Ne*.042);let H=new j(new wt(.005,6,6),y);H.position.set(.111,.021,Ne*.037),h.add(Xe,M,H)}h.visible=!1,a.add(d,h),s.add(a);let m=new lt,g=new j(new Et(.008,.008,.42,8),new ke({color:9133620}));g.position.y=.21;let v=new j(new Qi(.28,.14,16,1,!0),new ke({color:16765788,roughness:.45,side:Xt}));v.position.y=.42,m.add(g,v),m.position.set(.04,.14,.02),m.visible=!1,s.add(m),s.position.set(.92,.84,-.45),s.rotation.y=-Math.PI*.62,i.add(s);function T(Ne){d.visible=!Ne,h.visible=!!Ne}let S=new lt,A=new j(new wt(.19,20,18),new Aa({color:14677247,emissive:7252197,emissiveIntensity:.18,transparent:!0,opacity:.68,roughness:.04,metalness:.08,clearcoat:1,clearcoatRoughness:.05})),E=new j(new wt(.052,10,10),new Ft({color:16777215,transparent:!0,opacity:.92}));E.position.set(.075,.082,.15);let p=new j(new wt(.022,8,8),new Ft({color:16772856,transparent:!0,opacity:.85}));p.position.set(-.07,-.05,.16),A.position.set(0,-.02,.19),E.position.set(.075,.062,.34),p.position.set(-.07,-.07,.34),S.add(A,E,p),S.renderOrder=6,S.visible=!1,i.add(S);let _=[];for(let Ne=0;Ne<3;Ne++){let at=new zt(yl("z",{fg:"#dce6ff",stroke:"#28326b",font:"italic 700 84px Fraunces, serif"}));at.visible=!1,_.push(at),i.add(at)}let D=new lt,C=new Ea(.062,0),R=new ke({color:16769131,emissive:16758820,emissiveIntensity:.7,roughness:.25,metalness:.6});for(let Ne=0;Ne<4;Ne++){let at=new j(C,R),Xe=Ne/4*Math.PI*2;at.position.set(Math.cos(Xe)*.34,0,Math.sin(Xe)*.22),D.add(at)}D.visible=!1,i.add(D);let I=new lt,L=new j(new Et(.042,.042,.28,16),new ke({color:15520676,roughness:.8}));L.rotation.z=Math.PI/2;let B=new j(new nn(.044,.01,8,16),new ke({color:12723003}));B.rotation.y=Math.PI/2,I.add(L,B),I.visible=!1,i.add(I);let V=new lt,q=new ke({color:8014386,roughness:.6}),z=new ke({color:14857308,roughness:.3,metalness:.72}),$=Ne=>{let at=new lt,Xe=new j(new Et(.022,.022,.56,12),q);Xe.rotation.z=Math.PI/2;let M=new j(new wt(.032,10,10),z);M.position.x=-.29;let H=M.clone();return H.position.x=.29,at.add(Xe,M,H),at.position.y=Ne,at},X=$(0),se=new j(new cn(.48,1,1,12),new ke({map:Wy(e,t),roughness:.9,side:Xt}));se.position.y=-.5;let Se=$(-1);V.add(X,se,Se),V.visible=!1,i.add(V);let Fe=new lt,Je=new j(new bt(.32,.2,.22),new ke({map:Xy(),roughness:.6}));Je.position.y=.1,Je.castShadow=!0;let oe=new j(new bt(.16,.012,.055),new Ft({color:16777215}));oe.position.y=.202;let Me=new j(new Qi(.085,.17,7),new ke({color:16777215,roughness:.78}));Me.position.y=.27,Me.scale.z=.42,Fe.add(Je,oe,Me),Fe.visible=!1,i.add(Fe);let J=new lt,he=new ke({color:16777215,emissive:14412031,emissiveIntensity:.22,side:Xt,roughness:.72}),O=new ke({color:15857151,emissive:13689087,emissiveIntensity:.15,side:Xt,roughness:.8}),ne=new j(new wt(.11,14,12),he);ne.scale.set(1.25,.95,.55);let Pe=new j(new cn(.24,.22,4,4),he);Pe.position.set(-.08,-.05,.02),Pe.rotation.set(.15,.28,-.35);let pe=new j(new cn(.24,.22,4,4),O);pe.position.set(.08,-.04,.03),pe.rotation.set(-.1,-.3,.32);let De=new j(new cn(.22,.18,4,4),he);De.position.set(0,.08,.025),De.rotation.set(-.28,0,.12),J.add(ne,Pe,pe,De),J.renderOrder=8,J.visible=!1,i.add(J);let qe=[],ie=new pa(.052,0),me=new ke({color:16316146,roughness:.92});for(let Ne=0;Ne<18;Ne++){let at=new j(ie,me);at.visible=!1,qe.push({mesh:at,vx:0,vy:0,vz:0,active:!1}),i.add(at)}let fe=new lt,le=new j(new di(.62,32),new ke({color:7259135,transparent:!0,opacity:.72,roughness:.06,metalness:.18}));le.rotation.x=-Math.PI/2,fe.add(le);let ae=[];for(let Ne=0;Ne<3;Ne++){let at=new j(new jr(.54,.59,32),new Ft({color:14677247,transparent:!0,opacity:0,side:Xt}));at.rotation.x=-Math.PI/2,at.position.y=.004,ae.push(at),fe.add(at)}fe.position.set(.15,ct+.008,1.15),fe.scale.setScalar(.01),fe.visible=!1,i.add(fe);let P=new lt,ue=.21,de=.25,Oe=(Ne,at)=>{let Xe=new ei,M=Ne*.5;return Xe.moveTo(-M,0),Xe.lineTo(-M,at-M),Xe.absarc(0,at-M,M,Math.PI,0,!0),Xe.lineTo(M,0),Xe.closePath(),Xe},we=new ke({color:14857308,roughness:.3,metalness:.72}),F=new j(new pi(Oe(ue+.04,de+.02),{depth:.025,bevelEnabled:!1}),we);F.position.y=-de*.5;let Ve=new j(new Ta(Oe(ue-.01,de-.01)),new Ft({color:3871286}));Ve.position.set(0,-de*.5,.028);let Re=new zt(new Wt({map:Sn("rgba(255,220,130,1)","rgba(255,150,90,0)"),transparent:!0,opacity:.85,blending:An}));Re.position.set(0,0,.05),Re.scale.set(.32,.34,1);let Ye=new lt;Ye.position.set(ue*.5,-de*.5,.03);let ye=new pi(Oe(ue,de),{depth:.02,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005});ye.translate(-ue*.5,0,0);let tt=new j(ye,new ke({color:8143911,roughness:.72})),We=new j(Vp(.14),new ke({color:15088476,roughness:.4}));We.scale.setScalar(.052),We.position.set(-ue*.5,de*.58,.028);let Ee=new j(new wt(.016,10,10),we);Ee.position.set(-ue*.8,de*.42,.032),Ye.add(tt,We,Ee),P.add(F,Ve,Re,Ye),P.visible=!1;let w=new zt(new Wt({map:Sn("rgba(255,110,150,1)","rgba(255,60,110,0)"),transparent:!0,opacity:0,depthWrite:!1,blending:An}));w.scale.set(.45,.45,1),w.visible=!1;let b=new lt,k=new j(new Et(.125,.09,.022,18),new ke({color:16183007,roughness:.35})),ge=new j(new Et(.072,.058,.115,16),new ke({color:16183007,roughness:.35}));ge.position.y=.068;let ce=new j(new Et(.07,.064,.032,16),new ke({color:13711439,roughness:.4}));ce.position.y=.078;let Ae=new j(new di(.066,16),new ke({color:10246700,roughness:.25}));Ae.rotation.x=-Math.PI/2,Ae.position.y=.123;let K=new j(new nn(.035,.009,8,12,Math.PI*1.1),new ke({color:16183007,roughness:.35}));K.rotation.z=-Math.PI*.55,K.position.set(.068,.072,0),b.add(k,ge,ce,Ae,K);let W=Sn("rgba(255,250,242,0.78)","rgba(255,250,242,0)"),Y=[];for(let Ne=0;Ne<3;Ne++){let at=new zt(new Wt({map:W,transparent:!0,opacity:0,depthWrite:!1}));at.scale.setScalar(.08),b.add(at),Y.push({sp:at,ph:Ne/3})}b.visible=!1,i.add(b);let Te=new lt,Ue=new j(new Et(.012,.014,.28,8),new ke({color:3906390,roughness:.65}));Ue.position.y=.12;let U=new j(new wt(.045,8,8),new ke({color:3906390,roughness:.65}));U.scale.set(1.5,.3,.8),U.position.set(.045,.11,0),U.rotation.z=.4;let re=new lt;re.position.set(0,.26,.01);let xe=new j(new wt(.045,12,10),new ke({color:16765516,roughness:.5}));re.add(xe);let Ce=new ke({color:16745129,roughness:.55});for(let Ne=0;Ne<8;Ne++){let at=Ne/8*Math.PI*2,Xe=new j(new wt(.042,10,8),Ce);Xe.scale.set(1.25,.85,.42),Xe.position.set(Math.cos(at)*.072,Math.sin(at)*.072,0),Xe.rotation.z=at,re.add(Xe)}Te.add(Ue,U,re),Te.visible=!1,i.add(Te);let G=new ei;for(let Ne=0;Ne<10;Ne++){let at=Ne*Math.PI/5-Math.PI/2,Xe=Ne%2===0?.14:.062,M=Math.cos(at)*Xe,H=Math.sin(at)*Xe;Ne===0?G.moveTo(M,H):G.lineTo(M,H)}G.closePath();let _e=new j(new pi(G,{depth:.055,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018}),new ke({color:16768618,emissive:16757540,emissiveIntensity:.85,roughness:.22,metalness:.72}));_e.geometry.center(),_e.visible=!1,i.add(_e);let Ze=new lt,Q=new ke({color:6274970,roughness:.85}),st=new j(new Et(.05,.046,.18,12),Q);st.position.y=.09;let je=new j(new Et(.058,.058,.055,12),new ke({color:15985371,roughness:.9}));je.position.y=.19;let Be=new j(new wt(.052,12,10),Q);Be.scale.set(1.45,.82,.85),Be.position.set(.055,.02,0),Ze.add(st,je,Be),Ze.visible=!1,i.add(Ze);let nt=new lt,At=new j(Vp(.32),new ke({color:16722776,emissive:10031403,emissiveIntensity:.45,roughness:.18,metalness:.12})),qt=new zt(new Wt({map:Sn("rgba(255,110,160,1)","rgba(255,60,120,0)"),transparent:!0,opacity:.65,depthWrite:!1,blending:An}));qt.scale.set(2.3,2.3,1),nt.add(At,qt);let Gi=new j(new jr(.88,.98,36),new Ft({color:16767392,transparent:!0,opacity:0,side:Xt,depthWrite:!1}));nt.add(Gi),nt.scale.setScalar(.3),nt.visible=!1,i.add(nt);let bn=[],Fs=[16730994,16765286,5687551,7136675,13073919],Pn=new cn(.065,.042),us=yr("#fff3bd"),Zn=Sn("rgba(235,222,205,0.9)","rgba(235,222,205,0)"),Us=new wt(.026,8,8),Oo=new Ft({color:7983103});function Wi(Ne,at=42,Xe=2.6){for(let M=0;M<at;M++){let H=new j(Pn,new Ft({color:Fs[M%Fs.length],side:Xt}));H.position.copy(Ne);let ee=Math.random()*Math.PI*2,Z=1.2+Math.random()*Xe,te=.5+Math.random()*Xe*.7;i.add(H),bn.push({kind:"confetti",mesh:H,vx:Math.cos(ee)*te,vy:Z,vz:Math.sin(ee)*te,life:0,maxLife:2.2+Math.random()*1.1,spin:(Math.random()-.5)*12})}}function ai(Ne,at=14,Xe=.8,M="#fff2ba"){for(let H=0;H<at;H++){let ee=new zt(new Wt({map:us,color:M,transparent:!0,blending:An}));ee.position.copy(Ne),ee.scale.setScalar(.14+Math.random()*.14);let Z=Math.random()*Math.PI*2,te=(Math.random()-.3)*Xe;i.add(ee),bn.push({kind:"spark",mesh:ee,vx:Math.cos(Z)*Xe*(.4+Math.random()*.8),vy:te+.5,vz:Math.sin(Z)*Xe*(.4+Math.random()*.8),life:0,maxLife:.65+Math.random()*.45})}}function Xi(Ne,at=14){for(let Xe=0;Xe<at;Xe++){let M=new zt(new Wt({map:Zn,transparent:!0,opacity:.75}));M.position.copy(Ne),M.scale.setScalar(.24);let H=Xe/at*Math.PI*2;i.add(M),bn.push({kind:"dust",mesh:M,vx:Math.cos(H)*1.05,vy:.18+Math.random()*.18,vz:Math.sin(H)*1.05,life:0,maxLife:.58})}}function Os(Ne,at){let Xe=new j(Us,Oo);Xe.position.copy(Ne),i.add(Xe),bn.push({kind:"tear",mesh:Xe,vx:at*(1.2+Math.random()*.65),vy:.85+Math.random()*.55,vz:.35+(Math.random()-.5)*.4,life:0,maxLife:.9})}let Nn=!0,$t=0,rn=.01;function In(Ne){$t+=Ne,D.visible&&(D.rotation.y+=Ne*3.8);let at=1+Math.sin($t*2.1)*.024;if(o.scale.set(1,at,1+(at-1)*.5),b.visible)for(let Xe of Y){let M=($t*.55+Xe.ph)%1;Xe.sp.position.set(Math.sin(M*6+Xe.ph*4)*.025,.15+M*.24,0),Xe.sp.scale.setScalar(.05+M*.095),Xe.sp.material.opacity=Math.sin(M*Math.PI)*.55}if(_e.visible&&(_e.rotation.y+=Ne*1.4),nt.visible&&Nn){let Xe=1+Math.pow(Math.max(0,Math.sin($t*4.4)),6)*.11;At.scale.setScalar(Xe)}if(fe.visible){let Xe=fe.scale.x,M=ot(Xe,rn,Math.min(1,Ne*4));fe.scale.setScalar(M),ae.forEach((H,ee)=>{let Z=($t*.9+ee*.33)%1;H.scale.setScalar(.35+Z*.85),H.material.opacity=(1-Z)*.65})}for(let Xe of qe)Xe.active&&(Xe.vy-=5.8*Ne,Xe.mesh.position.x+=Xe.vx*Ne,Xe.mesh.position.y+=Xe.vy*Ne,Xe.mesh.position.z+=Xe.vz*Ne,Xe.mesh.rotation.x+=Ne*4,Xe.mesh.rotation.z+=Ne*3,Xe.mesh.position.y<ct+.048&&(Xe.mesh.position.y=ct+.048,Xe.vy=-Xe.vy*.3,Xe.vx*=.6,Xe.vz*=.6,Math.abs(Xe.vy)<.12&&(Xe.vy=0,Xe.vx=0,Xe.vz=0,Xe.active=!1)));for(let Xe=bn.length-1;Xe>=0;Xe--){let M=bn[Xe];if(M.life+=Ne,M.life>=M.maxLife){i.remove(M.mesh),M.mesh.material&&M.kind!=="tear"&&M.mesh.material.dispose(),bn.splice(Xe,1);continue}let H=M.life/M.maxLife;M.kind==="confetti"?(M.vy-=2.4*Ne,M.vx*=.98,M.vz*=.98,M.mesh.position.x+=M.vx*Ne,M.mesh.position.y+=M.vy*Ne,M.mesh.position.z+=M.vz*Ne,M.mesh.rotation.x+=M.spin*Ne,M.mesh.rotation.y+=M.spin*.6*Ne,M.mesh.position.y<ct+.02&&(M.mesh.position.y=ct+.02,M.vy=0,M.vx*=.7,M.vz*=.7)):M.kind==="spark"?(M.mesh.position.x+=M.vx*Ne,M.mesh.position.y+=M.vy*Ne,M.mesh.position.z+=M.vz*Ne,M.mesh.material.opacity=1-H,M.mesh.scale.multiplyScalar(.98)):M.kind==="dust"?(M.mesh.position.x+=M.vx*Ne,M.mesh.position.y+=M.vy*Ne,M.mesh.position.z+=M.vz*Ne,M.mesh.scale.setScalar(.24+H*.36),M.mesh.material.opacity=(1-H)*.65):M.kind==="tear"&&(M.vy-=6.5*Ne,M.mesh.position.x+=M.vx*Ne,M.mesh.position.y+=M.vy*Ne,M.mesh.position.z+=M.vz*Ne,M.mesh.position.y<ct+.02&&(M.life=M.maxLife))}}function Sr(){s.position.set(.92,.84,-.45),s.rotation.set(0,-Math.PI*.62,0),T(!1),m.visible=!1,S.visible=!1,_.forEach(Ne=>{Ne.visible=!1}),D.visible=!1,I.visible=!1,V.visible=!1,Fe.visible=!1,J.visible=!1,qe.forEach(Ne=>{Ne.mesh.visible=!1,Ne.active=!1}),fe.visible=!1,fe.scale.setScalar(.01),rn=.01,P.visible=!1,Ye.rotation.y=0,w.visible=!1,w.material.opacity=0,b.visible=!1,Te.visible=!1,_e.visible=!1,Ze.visible=!1,nt.visible=!1,nt.scale.setScalar(.3),Gi.material.opacity=0;for(let Ne of bn)i.remove(Ne.mesh),Ne.mesh.material&&Ne.kind!=="tear"&&Ne.mesh.material.dispose();bn.length=0}return{group:i,cat:s,catHead:a,umbrella:m,setCatAwake:T,snotBubble:S,zLetters:_,dizzyStars:D,letterRoll:I,scroll:V,scrollSheet:se,scrollBotRod:Se,tissueBox:Fe,flyingTissue:J,tissueBalls:qe,puddle:fe,setPuddleScale:Ne=>{rn=Ne},chestDoor:P,doorHinge:Ye,chestGlow:w,chai:b,flower:Te,giftStar:_e,sock:Ze,heart:nt,heartMesh:At,heartTargetRing:Gi,setHeartBeat:Ne=>{Nn=!!Ne},spawnConfetti:Wi,spawnSparkles:ai,spawnDustRing:Xi,spawnTearFountain:Os,update:In,reset:Sr}}var Dw={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880},Nw={C:[130.81,164.81,196],G:[196,246.94,293.66],F:[174.61,220,261.63],Am:[220,261.63,329.63],Dm:[146.83,174.61,220],Bb:[233.08,293.66,349.23]};function Lh(n){return n.trim().split(/\s+/).map(e=>{let[t,i]=e.split(":");return{freq:Dw[t]||440,beats:parseFloat(i)||1}})}var s_={lullaby:{vol:.05,beatSec:.56,notes:Lh("G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3"),chords:["C","G"]},playful:{vol:.075,beatSec:.21,notes:Lh("E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2"),chords:["C","F"]},tender:{vol:.08,beatSec:.78,notes:Lh("G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3"),chords:["C","Am","F","G"]},finale:{vol:.09,beatSec:.46,notes:Lh("C4:1 F4:1.5 F4:.5 F4:1 A4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 F4:.5 A4:1 C5:1 D5:3 D5:1 C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 D4:.5 D4:1 C4:1 F4:4"),chords:["F","C","Dm","Bb"]}};function r_(){let n=null,e=null,t=null,i=null,s=null,r=null,o=!1,a=!1,c=null,l=null,u=0,d=0,h=0,f=0;function x(R){let I=R.sampleRate*2,L=R.createBuffer(1,I,R.sampleRate),B=L.getChannelData(0);for(let V=0;V<I;V++)B[V]=Math.random()*2-1;return L}function y(R){let I=Math.floor(R.sampleRate*2),L=R.createBuffer(2,I,R.sampleRate);for(let V=0;V<2;V++){let q=L.getChannelData(V);for(let z=0;z<I;z++)q[z]=(Math.random()*2-1)*Math.pow(1-z/I,2.4)}let B=R.createConvolver();return B.buffer=L,B}function m(){if(a)return n&&n.state==="suspended"&&!document.hidden&&n.resume().catch(()=>{}),!0;try{let R=window.AudioContext||window.webkitAudioContext;if(!R)return!1;n=new R,e=n.createGain(),e.gain.value=o?0:.9;let I=n.createDynamicsCompressor();I.threshold.value=-16,I.ratio.value=3,s=y(n);let L=n.createGain();return L.gain.value=.35,t=n.createGain(),t.gain.value=1,i=n.createGain(),i.gain.value=1,t.connect(e),i.connect(e),t.connect(L),i.connect(L),L.connect(s),s.connect(e),e.connect(I),I.connect(n.destination),r=x(n),a=!0,n.state==="suspended"&&n.resume().catch(()=>{}),!0}catch{return!1}}function g(R){o=!!R,e&&n&&e.gain.setTargetAtTime(o?0:.9,n.currentTime,.04)}function v(){n&&(document.hidden?n.suspend().catch(()=>{}):o||n.resume().catch(()=>{}))}document.addEventListener("visibilitychange",v);function T(R,I,L,B){let V=n.createOscillator(),q=n.createGain();V.type="sine",V.frequency.value=R*2,q.gain.setValueAtTime(1e-4,I),q.gain.linearRampToValueAtTime(B*.9,I+.012),q.gain.exponentialRampToValueAtTime(1e-4,I+1.5),V.connect(q).connect(t),V.start(I),V.stop(I+1.55);let z=n.createOscillator(),$=n.createGain();z.type="sine",z.frequency.value=R*4,$.gain.setValueAtTime(1e-4,I),$.gain.linearRampToValueAtTime(B*.22,I+.008),$.gain.exponentialRampToValueAtTime(1e-4,I+.45),z.connect($).connect(t),z.start(I),z.stop(I+.5);let X=n.createOscillator(),se=n.createGain();X.type="triangle",X.frequency.value=R,se.gain.setValueAtTime(1e-4,I),se.gain.linearRampToValueAtTime(B*.48,I+.03),se.gain.exponentialRampToValueAtTime(1e-4,I+Math.max(.25,L)),X.connect(se).connect(t),X.start(I),X.stop(I+Math.max(.3,L+.08))}function S(R,I,L,B){let V=Nw[R];if(V)for(let q of V){let z=n.createOscillator(),$=n.createGain();z.type="triangle",z.frequency.value=q,$.gain.setValueAtTime(1e-4,I),$.gain.linearRampToValueAtTime(B*.22,I+L*.35),$.gain.linearRampToValueAtTime(1e-4,I+L),z.connect($).connect(t),z.start(I),z.stop(I+L+.05)}}function A(){if(!n||!c)return;let R=s_[c],I=n.currentTime+.55;for(;u<I;){d>=R.notes.length&&(d=0,u+=R.beatSec*2);let L=R.notes[d++],B=L.beats*R.beatSec;T(L.freq,u,B,R.vol),u+=B}for(;f<I;){let L=R.chords[h%R.chords.length];h++;let B=R.beatSec*6;S(L,f,B,R.vol),f+=B}}function E(R,I=.6){!n||!s_[R]||c!==R&&(c=R,d=0,h=0,u=n.currentTime+.08,f=n.currentTime+.08,t.gain.cancelScheduledValues(n.currentTime),t.gain.setValueAtTime(.001,n.currentTime),t.gain.linearRampToValueAtTime(1,n.currentTime+I),l||(l=setInterval(A,120)),A())}function p(){c=null,l&&(clearInterval(l),l=null),t&&n&&(t.gain.cancelScheduledValues(n.currentTime),t.gain.setValueAtTime(1e-4,n.currentTime))}function _(R,I,L,B,V=.2,q=0){if(!n)return;let z=n.currentTime+q,$=n.createOscillator(),X=n.createGain();$.type=R,$.frequency.setValueAtTime(I,z),L!==I&&$.frequency.exponentialRampToValueAtTime(Math.max(20,L),z+B),X.gain.setValueAtTime(1e-4,z),X.gain.linearRampToValueAtTime(V,z+.01),X.gain.exponentialRampToValueAtTime(1e-4,z+B),$.connect(X).connect(i),$.start(z),$.stop(z+B+.03)}function D(R,I,L,B=.16,V=0,q=2,z="bandpass"){if(!n||!r)return;let $=n.currentTime+V,X=n.createBufferSource();X.buffer=r;let se=n.createBiquadFilter();se.type=z,se.frequency.setValueAtTime(R,$),I!==R&&se.frequency.exponentialRampToValueAtTime(Math.max(40,I),$+L),se.Q.value=q;let Se=n.createGain();Se.gain.setValueAtTime(1e-4,$),Se.gain.linearRampToValueAtTime(B,$+Math.min(.04,L*.25)),Se.gain.exponentialRampToValueAtTime(1e-4,$+L),X.connect(se).connect(Se).connect(i),X.start($),X.stop($+L+.03)}return{unlock:m,setMuted:g,isMuted:()=>o,playMusic:E,stopMusicDead:p,sfx:{tap(){_("sine",760,980,.09,.11)},snoreIn(){if(n){D(180,430,1.35,.14,0,2.2);for(let R=0;R<8;R++)D(240+R*22,320+R*18,.09,.06,R*.15,4)}},snoreOut(){if(!n)return;let R=n.currentTime,I=n.createOscillator(),L=n.createOscillator(),B=n.createGain(),V=n.createGain();I.type="sine",I.frequency.setValueAtTime(1250,R),I.frequency.exponentialRampToValueAtTime(620,R+1.15),L.frequency.value=6.5,B.gain.value=28,L.connect(B).connect(I.frequency),V.gain.setValueAtTime(1e-4,R),V.gain.linearRampToValueAtTime(.055,R+.12),V.gain.exponentialRampToValueAtTime(1e-4,R+1.2),I.connect(V).connect(i),I.start(R),L.start(R),I.stop(R+1.25),L.stop(R+1.25),D(700,380,1.1,.06,0,1.2)},whistle(){_("sine",1900,420,.85,.14)},bonk(){_("triangle",330,70,.24,.45),_("sine",1180,920,.16,.18),D(2200,600,.06,.28,0,1.5)},birds(){[2250,2650,2400,2850,2150].forEach((I,L)=>{_("sine",I,I*1.22,.09,.08,L*.13)})},meow(){if(!n)return;let R=n.currentTime,I=n.createOscillator(),L=n.createBiquadFilter(),B=n.createGain();I.type="sawtooth",I.frequency.setValueAtTime(480,R),I.frequency.exponentialRampToValueAtTime(790,R+.16),I.frequency.exponentialRampToValueAtTime(420,R+.46),L.type="bandpass",L.frequency.value=1100,L.Q.value=2.5,B.gain.setValueAtTime(1e-4,R),B.gain.linearRampToValueAtTime(.14,R+.05),B.gain.exponentialRampToValueAtTime(1e-4,R+.48),I.connect(L).connect(B).connect(i),I.start(R),I.stop(R+.5)},pop(){_("sine",380,1300,.1,.18)},click(){D(2800,1200,.03,.18,0,2),_("square",680,420,.04,.08)},creak(){if(!n)return;let R=n.currentTime,I=n.createOscillator(),L=n.createOscillator(),B=n.createGain(),V=n.createGain();I.type="sawtooth",I.frequency.setValueAtTime(170,R),I.frequency.linearRampToValueAtTime(330,R+.85),L.frequency.value=22,B.gain.value=25,L.connect(B).connect(I.frequency);let q=n.createBiquadFilter();q.type="bandpass",q.frequency.value=540,V.gain.setValueAtTime(1e-4,R),V.gain.linearRampToValueAtTime(.1,R+.08),V.gain.exponentialRampToValueAtTime(1e-4,R+.9),I.connect(q).connect(V).connect(i),I.start(R),L.start(R),I.stop(R+.92),L.stop(R+.92)},step(){_("sine",130,70,.12,.22),D(900,350,.07,.08,0,2),_("sine",1650,2100,.05,.04,.01)},thud(){_("triangle",110,45,.24,.36),D(280,90,.16,.18,0,1.2,"lowpass")},flip(){D(500,2400,.34,.18,0,1.4)},rustle(){for(let R=0;R<9;R++)D(1400+Math.random()*1400,800,.06,.09,R*.075,2.5)},crinkle(){for(let R=0;R<5;R++)D(2400+Math.random()*1600,1400,.045,.12,R*.05,3)},squeak(){[1400,1750,2100].forEach((R,I)=>_("sine",R,R*1.18,.07,.07,I*.12))},rattle(){for(let R=0;R<6;R++)_("triangle",480+R%2*140,220,.06,.14,R*.09),D(1600,900,.04,.1,R*.09,2)},chime(){[1047,1319,1568,2093,2637].forEach((I,L)=>_("sine",I,I,.9,.11,L*.075))},aww(){[392,494,587].forEach(R=>_("triangle",R,R*.95,.9,.07))},sniff(){D(1100,2600,.14,.12,0,2.2),D(1300,2800,.16,.11,.22,2.2)},wail(){[0,.34,.68].forEach((R,I)=>{if(!n)return;let L=n.currentTime+R,B=n.createOscillator(),V=n.createBiquadFilter(),q=n.createGain();B.type="sawtooth";let z=430-I*18;B.frequency.setValueAtTime(z,L),B.frequency.exponentialRampToValueAtTime(260-I*15,L+.32),V.type="bandpass",V.frequency.value=920,V.Q.value=2,q.gain.setValueAtTime(1e-4,L),q.gain.linearRampToValueAtTime(.14,L+.04),q.gain.exponentialRampToValueAtTime(1e-4,L+.33),B.connect(V).connect(q).connect(i),B.start(L),B.stop(L+.35)})},honk(){_("square",196,190,.22,.14,0),_("square",228,182,.28,.14,.25)},splash(){D(2200,320,.38,.18,0,1.2,"lowpass")},heartbeat(){_("sine",88,42,.14,.35,0),_("sine",78,38,.16,.28,.22)},boing(){if(!n)return;let R=n.currentTime,I=n.createOscillator(),L=n.createOscillator(),B=n.createGain(),V=n.createGain();I.type="sawtooth",I.frequency.setValueAtTime(150,R),I.frequency.exponentialRampToValueAtTime(640,R+.42),L.frequency.value=18,B.gain.value=48,L.connect(B).connect(I.frequency);let q=n.createBiquadFilter();q.type="lowpass",q.frequency.value=1600,V.gain.setValueAtTime(1e-4,R),V.gain.linearRampToValueAtTime(.16,R+.02),V.gain.exponentialRampToValueAtTime(1e-4,R+.46),I.connect(q).connect(V).connect(i),I.start(R),L.start(R),I.stop(R+.48),L.stop(R+.48)},fanfare(){[523.25,659.25,783.99,1046.5].forEach((I,L)=>_("triangle",I,I,.45,.18,L*.11))}}}}var Ut=n=>document.getElementById(n),o_=Ut("scene"),zp=Ut("flash"),c_=Ut("progress"),Fw=Array.from(c_.querySelectorAll(".dash")),kp=Ut("sound-btn"),Dh=Ut("caption"),vr=Ut("catch-pill"),ri=Ut("tap-layer"),Gp=Ut("tap-label"),Uw=Ut("ripples"),a_=Ut("intro"),Ow=Ut("open-btn"),oi=Ut("letter"),vl=Ut("letter-card"),u_=Ut("letter-from"),h_=Ut("letter-body"),Uo=Ut("letter-progress"),Uh=Ut("reply"),Wp=Ut("reply-photo"),Bw=Ut("reply-body"),Xp=Ut("reply-ps"),Fh=Ut("hug-btn"),Hw=Ut("replay-btn"),qp=Ut("hug-burst"),f_=Ut("status"),Vw=Ut("status-text"),Yp=Ut("flat-view"),zw=Ut("flat-open"),l_="\u{1F917} Sending you a big hug back. Your thank-you made my day.",ki={intro:{target:[-.05,1.1,-.75],w:5.15,az:.34,el:.35},sleep:{target:[.35,1.05,-.95],w:2.95,az:.22,el:.32},giftShow:{target:[.05,1.35,1.1],w:2.1,az:.02,el:.14},giftFlight:{target:[-.15,1.45,-.9],w:4.5,az:.18,el:.25},sittingUp:{target:[.32,1.05,-.45],w:3.3,az:.12,el:.24},standing:{target:[.15,.85,.9],w:2.8,az:.08,el:.19},pickingUp:{target:[.15,.7,1.15],w:2.55,az:.12,el:.21},letter:{target:[.15,.18,1.18],w:2.55,az:.04,el:.12},crying:{target:[.22,.82,.9],w:2.9,az:.07,el:.19},littleDoor:{target:[.15,.98,1.1],w:1.65,az:.02,el:.1},chase:{target:[.15,1.28,1.05],w:2.95,az:.03,el:.12},giving:{target:[.15,.85,1.25],w:2.4,az:-.04,el:.12}};window.addEventListener("hashchange",()=>window.location.reload());function Zp(n){let e=n.length%4?"=".repeat(4-n.length%4):"",t=atob(n.replace(/-/g,"+").replace(/_/g,"/")+e),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return i}async function kw(){let n=(window.location.hash||"").replace(/^#/,""),e=n.indexOf(".");if(!n||e<=0||e>=n.length-1)return null;let t=n.slice(0,e),i=n.slice(e+1);try{let s=await fetch("./data.json",{cache:"no-store"});if(!s.ok)return null;let o=(await s.json())[t];if(!o||!o.iv||!o.ct)return null;let a=Zp(i),c=await crypto.subtle.importKey("raw",a,"AES-GCM",!1,["decrypt"]),l=await crypto.subtle.decrypt({name:"AES-GCM",iv:Zp(o.iv)},c,Zp(o.ct));return JSON.parse(new TextDecoder().decode(l))}catch{return null}}function Mr(n){try{navigator.vibrate&&navigator.vibrate(n)}catch{}}function Nh(n,e){let t=document.createElement("div");t.className="tap-ring",t.style.left=`${n}px`,t.style.top=`${e}px`,Uw.appendChild(t),setTimeout(()=>t.remove(),650)}function Ml(n){c_.classList.remove("hidden"),Fw.forEach((e,t)=>e.classList.toggle("active",t<n))}function en(n){if(!n){Dh.classList.add("hidden");return}Dh.textContent=n,Dh.classList.remove("hidden"),Ds(Dh,{opacity:[0,1],y:[14,0],scale:[.92,1]},{type:"spring",stiffness:360,damping:22})}function Kp(n,e,t=0,i=45){n.innerHTML="";let s=String(e||"").split(/(\s+)/),r=0;for(let o of s)if(/^\s+$/.test(o))n.appendChild(document.createTextNode(o));else if(o){let a=document.createElement("span");a.className="word-fade",a.textContent=o,a.style.animationDelay=`${t+r*i}ms`,n.appendChild(a),r++}}function Gw(){qp.innerHTML="";let n=["\u2764","\u{1F496}","\u2728","\u{1F495}","\u{1F497}","\u2B50"];for(let e=0;e<18;e++){let t=document.createElement("span");t.className="hug-float",t.textContent=n[e%n.length],t.style.left=`${8+Math.random()*84}%`,t.style.setProperty("--dx",`${(Math.random()-.5)*140}px`),t.style.setProperty("--rot",`${(Math.random()-.5)*50}deg`),t.style.animationDelay=`${e*.06}s`,qp.appendChild(t)}setTimeout(()=>{qp.innerHTML=""},3500)}function d_(n,e,t){Fh.onclick=async()=>{if(Mr(15),e.unlock(),e.sfx.fanfare(),Gw(),navigator.share)try{await navigator.share({text:l_})}catch{}else try{await navigator.clipboard.writeText(l_),Fh.textContent="Copied. Paste it to me"}catch{Fh.textContent="Copied. Paste it to me"}},Hw.onclick=()=>{e.sfx.tap(),t()}}function p_(n){n.photo?(Wp.src=n.photo,Wp.classList.remove("hidden")):Wp.classList.add("hidden"),Kp(Bw,n.reply,600,45),n.joke?(Xp.textContent=`P.S. ${n.joke}`,Xp.classList.remove("hidden")):Xp.classList.add("hidden"),Fh.textContent="Tap here to send a hug back \u2764",Uh.classList.remove("hidden");let e=Uh.querySelector(".reply-card");e&&Ds(e,{opacity:[0,1],y:[56,0],scale:[.92,1]},{type:"spring",stiffness:260,damping:22})}function Ww(n,e){f_.classList.add("hidden"),Yp.classList.remove("hidden"),d_(n,e,()=>{Uh.classList.add("hidden"),Yp.classList.remove("hidden")}),zw.onclick=()=>{e.unlock(),e.sfx.tap(),Yp.classList.add("hidden"),u_.textContent=n.name,Kp(h_,n.message,1e3,45),oi.classList.remove("hidden");let t=performance.now();oi.onclick=()=>{performance.now()-t<1500||(e.sfx.tap(),oi.classList.add("hidden"),p_(n))}}}async function Xw(){let n=await kw();if(!n){Vw.textContent="This link looks incomplete. Please open the full link you were sent.";return}let e=r_(),t,i,s,r,o,a,c,l;try{t=new Du({canvas:o_,antialias:!0,alpha:!0,powerPreference:"high-performance"}),t.outputColorSpace=Vt,t.toneMapping=Na,t.toneMappingExposure=1.08,t.shadowMap.enabled=!0,t.shadowMap.type=Ys,o_.addEventListener("webglcontextlost",()=>window.location.reload()),i=new Gs;let P=new oo(t);i.environment=P.fromScene(new Uu,.04).texture,i.environmentIntensity=.28,s=new yn(28,window.innerWidth/window.innerHeight,.5,80);let ue=new Pa(11187967,5911080,.85);i.add(ue);let de=new eo(14673151,1.5);de.position.set(2.6,5.4,3.6),de.castShadow=!0,de.shadow.mapSize.set(1024,1024),de.shadow.radius=4,de.shadow.camera.near=1,de.shadow.camera.far=16;let Oe=3.6;de.shadow.camera.left=-Oe,de.shadow.camera.right=Oe,de.shadow.camera.top=Oe,de.shadow.camera.bottom=-Oe,de.shadow.bias=-5e-4,i.add(de);let we=new eo(16769992,.6);we.position.set(-1.2,1.6,4),i.add(we),[r,o]=await Promise.all([Uy("./models.bin"),Jy(Fy)]),c=n_(n.name),a=t_(r,o),l=i_(r,n.name,n.message),l.chestDoor.position.set(0,.34,.178),l.chestGlow.position.set(0,.34,.2),a.body.add(l.chestDoor,l.chestGlow),i.add(c.group,a.root,l.group),a.reset(),c.reset(),l.reset()}catch(P){console.warn("3D init failed, using flat fallback:",P),Ww(n,e);return}let u=Math.min(window.devicePixelRatio||1,2),d=0;function h(){let P=window.innerWidth,ue=window.innerHeight;t.setPixelRatio(u),t.setSize(P,ue,!1),s.aspect=P/ue,s.updateProjectionMatrix()}h(),window.addEventListener("resize",h);let f={target:new N(...ki.intro.target),w:ki.intro.w,az:ki.intro.az,el:ki.intro.el},x={target:new N(...ki.intro.target),w:ki.intro.w,az:ki.intro.az,el:ki.intro.el},y=0,m=0;function g(P,ue=!1){let de=ki[P]||ki.standing;x.target.set(...de.target),x.w=de.w,x.az=de.az,x.el=de.el,ue&&(f.target.copy(x.target),f.w=x.w,f.az=x.az,f.el=x.el)}function v(P=.06){y=Math.max(y,P)}function T(P){m+=P,f.target.x=Cn(f.target.x,x.target.x,2.6,P),f.target.y=Cn(f.target.y,x.target.y,2.6,P),f.target.z=Cn(f.target.z,x.target.z,2.6,P),f.w=Cn(f.w,x.w,2.6,P),f.az=Cn(f.az,x.az,2.6,P),f.el=Cn(f.el,x.el,2.6,P);let ue=Math.tan(14*Math.PI/180),de=Math.max(.4,s.aspect),Oe=Math.max(f.w/(2*ue*de),1.3*f.w/(2*ue)),we=f.az+Math.sin(m*.35)*.012,F=f.el,Ve=(Math.random()-.5)*2*y,Re=(Math.random()-.5)*2*y;y=Math.max(0,y-P*.28),s.position.set(f.target.x+Oe*Math.sin(we)*Math.cos(F)+Ve,f.target.y+Oe*Math.sin(F)+Re,f.target.z+Oe*Math.cos(we)*Math.cos(F)),s.lookAt(f.target)}g("intro",!0),T(.016);let S=0,A=[],E=!1,p=0,_=0,D=!1,C=!1,R=!1,I=0,L=0,B=0,V=!1,q=0,z=!1,$=!1,X=0,se=new N(.15,1.85,1.25),Se=new N,Fe=new N(.55,1.92,1.25),Je=0,oe=0,Me=null,J=0,he=0;function O(P){return P===S}function ne(P,ue){return new Promise(de=>{setTimeout(()=>{O(ue)&&de(!0)},P)})}function Pe(P,ue,de){return new Promise(Oe=>{if(O(de)){if(P<=0){ue(1),Oe(!0);return}A.push({t:0,dur:P,fn:ue,id:de,resolve:Oe})}})}function pe(P,ue,de,Oe,we,F,Ve){let Re=ue.clone(),Ye=de.clone();return Pe(Oe,ye=>{let tt=Mn(ye);P.position.lerpVectors(Re,Ye,tt),P.position.y+=Math.sin(tt*Math.PI)*we,Ve&&Ve(ye,tt)},F)}function De(P,ue,de=350){return new Promise(Oe=>{if(!O(ue))return;Gp.textContent=P;let we=ri.querySelector(".tap-prompt");we&&we.classList.toggle("hidden",!P),ri.classList.remove("hidden");let F=performance.now(),Ve=Re=>{if(!O(ue)){ri.removeEventListener("click",Ve);return}performance.now()-F<de||(Nh(Re.clientX||window.innerWidth/2,Re.clientY||window.innerHeight*.8),Mr(10),e.sfx.tap(),ri.removeEventListener("click",Ve),ri.classList.add("hidden"),Oe(!0))};ri.addEventListener("click",Ve)})}function qe(P){return new Promise(ue=>{if(!O(P))return;u_.textContent=n.name,Kp(h_,n.message,600,45);let de=vl?vl.querySelector(".letter-inner"):null;de&&(de.scrollTop=0);let Oe=String(n.message||"").trim().split(/\s+/),we=Math.max(1200,600+Oe.length*45+300);Uo&&(Uo.style.transition="none",Uo.style.transform="scaleX(0)",Uo.offsetWidth,Uo.style.transition=`transform ${we}ms cubic-bezier(0.22, 0.61, 0.36, 1)`,Uo.style.transform="scaleX(1)");let F=!0,Ve=()=>{F=!1};de&&(de.addEventListener("touchstart",Ve,{passive:!0}),de.addEventListener("wheel",Ve,{passive:!0}));let Re=setInterval(()=>{if(!O(P)||!de||!F)return;de.scrollHeight-de.clientHeight>2&&(de.scrollTop+=.9)},45);if(oi.classList.remove("hidden"),vl){Ds(vl,{opacity:[0,1],y:[36,0],scale:[.92,1]},{type:"spring",stiffness:280,damping:24});let k=vl.querySelector(".letter-seal-badge");k&&Ds(k,{scale:[.2,1.18,1],rotate:[-18,6,0]},{type:"spring",stiffness:420,damping:18,delay:.25})}let Ye=performance.now(),ye=0,tt=!1,We=k=>{ye=k.clientY||k.touches&&k.touches[0]?.clientY||0,tt=!1},Ee=k=>{let ge=k.clientY||k.touches&&k.touches[0]?.clientY||0;Math.abs(ge-ye)>10&&(tt=!0)},w=()=>{clearInterval(Re),oi.removeEventListener("pointerdown",We),oi.removeEventListener("pointermove",Ee),oi.removeEventListener("click",b)},b=k=>{if(!O(P)){w();return}tt||performance.now()-Ye<1500||(Nh(k.clientX||window.innerWidth/2,k.clientY||window.innerHeight*.8),Mr(10),e.sfx.tap(),w(),ue(!0))};oi.addEventListener("pointerdown",We,{passive:!0}),oi.addEventListener("pointermove",Ee,{passive:!0}),oi.addEventListener("click",b)})}function ie(P){if(!$||performance.now()<he)return;let ue=P.clientX,de=P.clientY;Nh(ue,de);let Oe=l.heart.position.clone().project(s),we=(Oe.x*.5+.5)*window.innerWidth,F=(-Oe.y*.5+.5)*window.innerHeight,Ve=Math.hypot(ue-we,de-F),Re=vr.classList.contains("hidden");if(Re||Ve<=96){if(he=performance.now()+340,!Re&&J<2){J++;let Ye=ue<window.innerWidth*.5?1:-1;Fe.set(.15+Ye*(.58+Math.random()*.28),1.62+Math.random()*.55,1.28),Se.set(Ye*3.8,2.2,.4),Je=1.1,e.sfx.boing(),Mr(14),l.spawnSparkles(l.heart.position,14,.85,"#ff9ec2"),en(J===1?"Wait\u2014 hey! Come back!":"Almost! Too slow!"),Ds(vr,{scale:[1,1.12,1]},{type:"spring",stiffness:480,damping:18})}else if($=!1,l.heartTargetRing.material.opacity=0,vr.classList.add("hidden"),ri.classList.add("hidden"),l.spawnConfetti(l.heart.position,28,1.9),Mr([15,30,15]),Me){let Ye=Me;Me=null,Ye()}}}function me(){S++,A=[],E=!1,p=0,D=!1,C=!1,R=!1,I=0,L=0,B=0,V=!1,z=!1,$=!1,Me=null,J=0,en(""),vr.classList.add("hidden"),ri.classList.add("hidden"),oi.classList.add("hidden"),Uh.classList.add("hidden"),zp.style.opacity="0",a.reset(),c.reset(),l.reset(),l.chestDoor.position.set(0,.34,.178),l.chestGlow.position.set(0,.34,.2),g("sleep",!0)}async function fe(){me();let P=S,ue=new N(.15,vn,1),de=new N(.15,ct+c.giftH*.5,1.5),Oe=new N(.4,2.55,-1.42),we=new N(.4,1.78,-1.35);if(Ml(1),e.playMusic("lullaby",.8),g("sleep"),R=!0,l.snotBubble.visible=!0,await ne(700,P),!O(P)||(en("Christmas night. Somebody is fast asleep."),await ne(2600,P),!O(P))||(await De(`Wake him up for ${n.name}\u2019s gift`,P),!O(P)))return;en(""),g("giftShow"),c.giftGlow.material.opacity=.95,c.giftSp.material.opacity=1,e.sfx.chime(),l.spawnSparkles(c.gift.position,16,.75);let F=c.gift.position.clone(),Ve=new N(.06,1.38,1.48);if(await pe(c.gift,F,Ve,.95,.55,P,G=>{let _e=No(G);c.gift.rotation.set(.06,ot(.32,.02,_e),0),c.gift.scale.setScalar(ot(1,1.32,_e))}),!O(P)||(en(`A special delivery from ${n.name}!`),l.spawnSparkles(Ve,14,.7,"#ffe69a"),await ne(1350,P),!O(P)))return;en(""),g("giftFlight");let Re=0;if(await pe(c.gift,Ve,Oe,1.35,1.15,P,G=>{c.gift.rotation.y=G*Math.PI*4,c.gift.scale.setScalar(ot(1.32,1,G)),Re+=1,Re%8===0&&l.spawnSparkles(c.gift.position,2,.25)}),!O(P)||(c.giftGlow.material.opacity=0,c.giftSp.material.opacity=0,g("sleep"),await ne(600,P),!O(P))||(e.sfx.whistle(),await Pe(.75,G=>{let _e=Ch(G);c.gift.position.lerpVectors(Oe,we,_e)},P),!O(P)))return;R=!1,l.spawnSparkles(l.snotBubble.position.clone(),16,.9,"#c8f0ff"),l.snotBubble.visible=!1,l.zLetters.forEach(G=>{G.visible=!1}),e.stopMusicDead(),e.sfx.bonk(),Mr([18,35,22]),v(.09),l.spawnSparkles(we,22,1.2,"#ffffff"),o.setMood("shocked"),a.setPose("startle"),a.setDeepBreath(!1),c.setLampOn(!0),l.dizzyStars.position.set(.4,1.65,-.78),l.dizzyStars.visible=!0,l.setCatAwake(!0),Pe(.45,G=>{l.cat.position.y=.84+Math.sin(G*Math.PI)*.28},P),i.add(a.capMesh),a.capMesh.position.set(.4,1.6,-1.05);let Ye=a.capMesh.position.clone(),ye=new N(.92,1.09,-.45);if(pe(a.capMesh,Ye,ye,1,1.15,P,G=>{a.capMesh.rotation.z=G*Math.PI*4,a.capMesh.scale.setScalar(ot(.94,.48,G))}).then(G=>{G&&(e.sfx.meow(),l.catHead.add(a.capMesh),a.capMesh.position.set(0,.08,-.01),a.capMesh.rotation.set(0,Math.PI*.5,0),a.capMesh.scale.setScalar(.38))}),pe(c.gift,we,de,.95,.9,P,G=>{c.gift.rotation.x=G*Math.PI*2,c.gift.rotation.z=G*Math.PI*1.4}).then(G=>{G&&(c.gift.rotation.set(0,.1,0),e.sfx.thud(),v(.045),l.spawnDustRing(new N(de.x,ct+.05,de.z)))}),Pe(.6,G=>{let _e=Fo(G,2);a.body.rotation.x=ot(-1.15,-.04,_e),a.root.position.set(.4,ot(.72,.8,Mn(G)),ot(-1,-.65,Mn(G))),G>.15&&c.setDuvet("lap")},P),await ne(1500,P),!O(P)||(a.setPose("sore"),o.setMood("hurt"),a.setBump(!0),e.sfx.birds(),await ne(2400,P),!O(P))||(l.dizzyStars.visible=!1,a.setBump(!1),a.setPose("eyes"),a.setTilt([.1,0,.06]),a.setRubbing(!0),o.setMood("rubbing"),e.sfx.squeak(),await ne(1900,P),!O(P))||(a.setRubbing(!1),a.setPose("rest"),a.setTilt("grumpy"),o.setMood("grumpy"),await ne(1100,P),!O(P))||(Ml(2),e.playMusic("playful",.6),g("sittingUp"),o.setMood("curious"),a.setTilt("curious"),a.setPose("chin"),en(`Wait. Is that from ${n.name}?`),await De("Send him out of bed",P),!O(P))||(en(""),o.setMood("happy"),a.setTilt("zero"),a.setPose("open"),c.setDuvet("heap"),e.sfx.flip(),a.setLegsVisible(!0),await ne(350,P),!O(P))||(await Pe(.25,G=>{a.root.position.y=ot(.8,.66,Mn(G)),a.body.rotation.x=ot(-.04,.35,Mn(G))},P),!O(P)))return;e.sfx.boing(),g("standing");let tt=a.root.position.clone(),We=new N(.15,vn,.55);if(Pe(.45,G=>{l.cat.position.y=.84+Math.sin(G*Math.PI)*.24},P),await pe(a.root,tt,We,.85,.9,P,G=>{a.body.rotation.x=ot(.35,.08,G)}),!O(P)||(e.sfx.thud(),v(.055),l.spawnDustRing(new N(We.x,ct+.04,We.z)),c.rugSlippers.visible=!1,o.setMood("shocked"),a.setPose("startle"),await Pe(.3,G=>{a.root.position.y=vn-Math.sin(G*Math.PI)*.16,a.body.rotation.x=.08+Math.sin(G*Math.PI)*.25},P),!O(P))||(o.setMood("curious"),a.setPose("stand"),await ne(350,P),!O(P)))return;let Ee=a.root.position.clone();if(e.sfx.step(),setTimeout(()=>O(P)&&e.sfx.step(),400),await Pe(.8,G=>{a.root.position.lerpVectors(Ee,ue,Mn(G)),a.root.position.y=vn+Math.abs(Math.sin(G*Math.PI*2))*.05;let _e=Math.max(0,Math.sin(G*Math.PI*2)),Ze=Math.max(0,-Math.sin(G*Math.PI*2));a.setFootTargets([-.11,-vn+.015+_e*.11,.02+Math.sin(G*Math.PI*2)*.08],[.11,-vn+.015+Ze*.11,.02-Math.sin(G*Math.PI*2)*.08])},P),!O(P)||(a.resetFeet(),a.setPose("chin"),a.setTilt("curious"),en(`A gift. From ${n.name}.`),await De("Tap to pick up the gift",P),!O(P))||(en(""),g("pickingUp"),o.setMood("happy"),a.setTilt("zero"),a.setPose("reach"),await Pe(.6,G=>{let _e=Mn(G);a.root.position.y=ot(vn,.3,_e),a.body.rotation.x=ot(0,.45,_e)},P),!O(P))||(e.sfx.pop(),E=!0,await Pe(.75,G=>{let _e=Mn(G);a.root.position.y=ot(.3,vn,_e),a.body.rotation.x=ot(.45,0,_e)},P),!O(P))||(await ne(200,P),!O(P))||(a.setPose("listen"),a.setTilt("listen"),o.setMood("curious"),await ne(550,P),!O(P))||(e.sfx.rattle(),await Pe(.85,G=>{p=Math.sin(G*Math.PI)*1},P),!O(P))||(p=0,await ne(160,P),!O(P))||(e.sfx.rattle(),await Pe(.85,G=>{p=Math.sin(G*Math.PI)*1},P),!O(P))||(p=0,a.body.rotation.z=0,a.setPose("hold"),a.setTilt("zero"),o.setMood("happy"),await De("Tap to open the message",P),!O(P)))return;Ml(3),e.playMusic("tender",.9),e.sfx.fanfare(),o.setMood("shocked"),E=!1;let w=new N;if(c.giftLid.getWorldPosition(w),i.add(c.giftLid),c.giftLid.position.copy(w),l.spawnConfetti(w,48,2.8),l.spawnSparkles(w,18,1,"#ffe07d"),pe(c.giftLid,w,new N(2.3,ct+.05,1.3),1,1.1,P,G=>{c.giftLid.rotation.z=-G*Math.PI*3}),l.letterRoll.visible=!0,l.letterRoll.position.copy(c.gift.position),e.sfx.chime(),pe(l.letterRoll,c.gift.position.clone(),new N(.15,1.48,1.35),1,.35,P,G=>{l.letterRoll.rotation.y=G*Math.PI*4}),await ne(1e3,P),!O(P)||(o.setMood("amazed"),pe(c.gift,c.gift.position.clone(),new N(-2.1,ct+.14,1.2),.75,.7,P,G=>{c.gift.rotation.z=G*Math.PI*2}),await ne(650,P),!O(P))||(a.setPose("scroll"),await pe(l.letterRoll,l.letterRoll.position.clone(),new N(.15,1.02,1.36),.8,.15,P),!O(P))||(g("letter"),a.setGlasses(!0),a.glasses.position.y=.25,e.sfx.click(),await Pe(.45,G=>{a.glasses.position.y=ot(.25,0,Fo(G,2.2))},P),!O(P))||(o.setMood("reading"),await ne(350,P),!O(P))||(l.letterRoll.visible=!1,l.scroll.visible=!0,l.scroll.position.set(.15,1.02,1.36),l.scroll.rotation.x=0,e.sfx.rustle(),await Pe(.8,G=>{let _e=Math.max(.05,Mn(G)*1.02);l.scrollSheet.scale.y=_e,l.scrollSheet.position.y=-_e*.5,l.scrollBotRod.position.y=-_e},P),!O(P))||(e.sfx.thud(),await Pe(.9,G=>{l.scroll.rotation.x=-Mn(G)*.55},P),!O(P)))return;let b=!0;if((async()=>{let G=performance.now();for(;b&&O(P);){let _e=(performance.now()-G)/1e3;a.setTilt([.14,Math.sin(_e*2.2)*.14,0]),await ne(90,P)}})(),setTimeout(()=>{!O(P)||!b||(o.setMood("touched"),a.setTilt("pick"),e.sfx.aww())},2400),setTimeout(()=>{!O(P)||!b||(o.setMood("wobbling"),e.sfx.sniff())},5600),setTimeout(()=>{!O(P)||!b||o.setWaterfalls(!0)},7600),await qe(P),!O(P)||(b=!1,oi.classList.add("hidden"),a.setTilt("zero"),g("crying"),l.scroll.visible=!1,l.spawnSparkles(new N(.15,.9,1.35),14,.6),e.sfx.sniff(),a.setTilt([-.14,0,-.05]),await Pe(.65,G=>{a.glasses.position.y=-Ch(G)*.55},P),!O(P))||(a.setGlasses(!1),a.glasses.position.y=0,await ne(900,P),!O(P))||(o.setMood("bawling"),o.setWaterfalls(!0),a.setPose("eyes"),a.setRubbing(!0),z=!0,en("I\u2019m not crying\u2026 it\u2019s just dusty in here."),await ne(1100,P),!O(P))||(a.setRubbing(!1),a.setPose("stand"),a.setTilt([-.12,0,.08]),e.sfx.sniff(),await ne(700,P),!O(P))||(e.sfx.meow(),await pe(l.cat,l.cat.position.clone(),new N(.95,ct,1.1),.65,.65,P,G=>{l.cat.rotation.y=ot(-Math.PI*.62,-Math.PI*.85,G)}),!O(P))||(l.umbrella.visible=!0,l.umbrella.scale.setScalar(.01),Pe(.35,G=>l.umbrella.scale.setScalar(Fo(G,2)),P),await ne(900,P),!O(P)))return;l.tissueBox.visible=!0,l.tissueBox.scale.setScalar(1.22);let k=new N(-.62,2.5,1.4),ge=new N(-.62,ct,1.4);if(await Pe(.55,G=>{l.tissueBox.position.lerpVectors(k,ge,Ch(G))},P),!O(P)||(e.sfx.thud(),v(.035),l.spawnSparkles(new N(-.62,ct+.35,1.45),14,.7,"#b8f3ff"),await Pe(.32,G=>{let _e=1-Math.sin(G*Math.PI)*.28;l.tissueBox.scale.set(1.22/Math.sqrt(_e),1.22*_e,1.22/Math.sqrt(_e))},P),l.tissueBox.scale.setScalar(1.22),en("Okay, maybe just one tiny tissue."),await De("Hand him the tissue box",P),!O(P)))return;l.tissueBox.scale.setScalar(1),en(""),z=!1,e.sfx.sniff();let ce=0,Ae=[.95,.95,1.25];for(let G=0;G<3;G++){if(a.setTilt([.16,-.35,-.14]),a.setPose("pullBox"),await Pe(.38,Ze=>{a.body.rotation.y=ot(0,-.28,Mn(Ze)),a.root.position.x=ot(.15,-.02,Mn(Ze))},P),!O(P)||(e.sfx.rustle(),l.flyingTissue.visible=!0,l.flyingTissue.scale.setScalar(.85),D=!0,await Pe(.45,Ze=>{let Q=No(Ze);a.body.rotation.y=ot(-.28,0,Q),a.root.position.x=ot(-.02,.15,Q),l.flyingTissue.scale.setScalar(ot(.85,1.15,Q))},P),!O(P))||(D=!1,C=!0,a.setPose("nose"),a.setTilt([.08,0,0]),o.setMood("honking"),await ne(160,P),!O(P))||(e.sfx.honk(),Mr(14),v(.05),await Pe(Ae[G],Ze=>{let Q=Math.sin(Ze*Math.PI*6)*.065;a.setArmTarget(-1,-.075+Q,.85,.3),a.setArmTarget(1,.075+Q,.85,.3);let st=1.12+Math.abs(Math.sin(Ze*Math.PI*6))*.36;l.flyingTissue.scale.set(st,st*.92,st),l.flyingTissue.rotation.z=Q*3.2},P),!O(P)))return;C=!1,e.sfx.crinkle();let _e=l.flyingTissue.position.clone();l.spawnSparkles(_e.clone().add(new N(0,0,.08)),6,.45,"#eef6ff"),l.flyingTissue.visible=!1,l.flyingTissue.scale.setScalar(1),a.setPose("stand");for(let Ze=0;Ze<6&&ce<18;Ze++,ce++){let Q=l.tissueBalls[ce];Q.mesh.visible=!0,Q.mesh.position.copy(_e);let st=Ze%2===0?-1:1;Q.vx=st*(.85+Math.random()*1.15),Q.vy=1.45+Math.random()*.95,Q.vz=(Math.random()-.5)*1.25,Q.active=!0}if(await ne(220,P),!O(P))return}if(V=!1,o.setWaterfalls(!1),l.umbrella.visible=!1,l.tissueBox.visible=!1,o.setMood("warm"),await ne(350,P),!O(P)||(Ml(4),o.setMood("warm"),a.setTilt("zero"),a.setPose("chest"),g("littleDoor"),en("I have something for you."),await ne(800,P),!O(P))||(l.chestGlow.visible=!0,e.sfx.heartbeat(),await Pe(.55,G=>{l.chestGlow.material.opacity=Math.sin(G*Math.PI)*.9},P),await ne(150,P),!O(P))||(e.sfx.heartbeat(),await Pe(.55,G=>{l.chestGlow.material.opacity=Math.sin(G*Math.PI)*.9},P),l.chestGlow.visible=!1,a.setPose("stand"),l.chestDoor.visible=!0,l.chestDoor.scale.setScalar(.01),e.sfx.pop(),await Pe(.4,G=>l.chestDoor.scale.setScalar(Fo(G,2.2)),P),!O(P))||(await De("Open the little door",P),!O(P))||(e.sfx.creak(),await Pe(1.2,G=>{l.doorHinge.rotation.y=Mn(G)*1.9},P),!O(P)))return;e.sfx.chime();let K=new N(.15,.85,1.18),W=new N(.15,.91,1.61);async function Y(G,_e,Ze=1){return a.setPose("dig"),a.setTilt("curious"),o.setMood("curious"),e.sfx.rustle(),await ne(1200,P),O(P)?(G.visible=!0,G.position.copy(K),G.scale.setScalar(.08),a.setPose("present"),a.setTilt("zero"),o.setMood("warm"),e.sfx.chime(),l.spawnSparkles(W,16,.75,"#ffe082"),en(_e),await Pe(1.5,Q=>{let st=No(Q);G.position.lerpVectors(K,W,st),G.scale.setScalar(ot(.08,Ze,Fo(Q,1.4)))},P),O(P)):!1}if(!await Y(l.chai,"A cup of chai. Still warm.",1)||(await De("Tap for the next one",P),!O(P))||(pe(l.chai,W,new N(.15-.44,ct+.02,1+.42),.7,.35,P),!await Y(l.flower,"A flower, just because.",1))||(await De("Tap for the next one",P),!O(P))||(pe(l.flower,W,new N(.15+.44,ct+.04,1+.45),.7,.35,P,G=>{l.flower.rotation.z=G*(Math.PI/2-.1)}),!await Y(l.giftStar,"A star, for your bad days.",1))||(await De("Tap for the next one",P),!O(P))||(pe(l.giftStar,W,new N(.15-.66,ct+.15,1+.1),.7,.35,P),a.setPose("dig"),o.setMood("curious"),e.sfx.rustle(),await ne(1200,P),!O(P))||(l.sock.visible=!0,l.sock.position.copy(K),await Pe(.6,G=>{l.sock.position.lerpVectors(K,W,No(G))},P),!O(P))||(o.setMood("shocked"),e.sfx.squeak(),v(.03),en("Oh. Not that one."),await ne(1500,P),!O(P))||(e.sfx.whistle(),await pe(l.sock,W,new N(.95,ct+.25,1.1),.75,.95,P,G=>{l.sock.rotation.z=G*Math.PI*3}),!O(P))||(e.sfx.meow(),l.catHead.rotation.y=.4,a.setPose("dig"),a.setTilt("curious"),o.setMood("curious"),e.sfx.rustle(),await ne(550,P),!O(P))||(l.heart.visible=!0,l.heart.position.copy(K),l.heart.scale.setScalar(.14),e.sfx.boing(),l.spawnSparkles(K,22,1,"#ff8eb6"),Pe(.2,G=>{l.doorHinge.rotation.y=ot(1.9,0,G)},P).then(G=>{G&&(e.sfx.thud(),l.chestDoor.visible=!1)}),o.setMood("shocked"),a.setPose("chaseUp"),g("chase"),l.heart.scale.setScalar(.36),await pe(l.heart,K,new N(.48,2.04,1.28),.62,.45,P,G=>{l.heart.scale.setScalar(ot(.14,.36,No(G)))}),!O(P)))return;o.setMood("nervous"),en("Wait\u2014 my heart is running away!"),vr.classList.remove("hidden"),Ds(vr,{opacity:[0,1],y:[18,0],scale:[.9,1]},{type:"spring",stiffness:360,damping:22}),Gp.textContent="";let Te=ri.querySelector(".tap-prompt");Te&&Te.classList.add("hidden"),ri.classList.remove("hidden"),$=!0,X=0,se.copy(l.heart.position),Se.set(1.4,.6,0),Fe.set(.68,2.02,1.28),Je=.9,J=0,he=performance.now()+280;let Ue=setTimeout(()=>{if(!$||!O(P))return;vr.classList.add("hidden"),Gp.textContent="Tap anywhere to catch it";let G=ri.querySelector(".tap-prompt");G&&G.classList.remove("hidden")},9e3);if(await new Promise(G=>{Me=()=>{clearTimeout(Ue),G(!0)}}),!O(P)||(g("littleDoor"),o.setMood("joyful"),a.setTilt("zero"),a.setPose("present"),l.heart.rotation.set(0,0,0),e.sfx.chime(),en("Got it!"),await pe(l.heart,l.heart.position.clone(),W,.55,.25,P,G=>{l.heart.scale.setScalar(ot(.36,.34,G)),a.root.position.x=ot(a.root.position.x,.15,G*.25),a.root.position.y=ot(a.root.position.y,vn,G*.25)}),!O(P))||(l.spawnSparkles(W,20,.85,"#ff8eb6"),await ne(1250,P),!O(P)))return;Ml(5),e.playMusic("finale",.9),e.sfx.chime(),g("giving"),l.heart.scale.setScalar(.3),a.setPose("offer"),a.setTilt("warm"),o.setMood("warm"),en("");let U=a.root.position.clone(),re=l.heart.position.clone(),xe=new N(.15,.7,1.56);if(await Pe(.8,G=>{let _e=Mn(G);a.root.position.set(U.x,ot(U.y,.34,_e),U.z),a.setFootTargets([-.12,ot(-.535,-.32,_e),ot(.02,-.26,_e)],[.12,ot(-.535,-.32,_e),ot(.02,-.26,_e)]),l.heart.position.lerpVectors(re,xe,_e)},P),!O(P)||(e.sfx.thud(),l.spawnSparkles(xe,16,.75,"#ff8eb6"),l.catHead.rotation.y=-.3,await ne(500,P),!O(P))||(o.setMood("joyful"),en("No return policy. My heart\u2019s all yours."),await ne(500,P),!O(P))||(await De("Tap to open my heart",P),!O(P)))return;en(""),e.sfx.fanfare();let Ce=new N(s.position.x,s.position.y-.12,s.position.z-.85);await pe(l.heart,xe,Ce,.9,.2,P,G=>{l.heart.rotation.y=G*Math.PI*2,l.heart.scale.setScalar(ot(.3,.72,G)),G>.45&&(zp.style.opacity=String(jt((G-.45)/.5,0,1)))}),O(P)&&(l.heart.visible=!1,a.setPose("open"),l.spawnConfetti(new N(.15,2,1.3),70,3),p_(n),await Pe(1,G=>{zp.style.opacity=String(1-Mn(G))},P))}kp.onclick=P=>{P.stopPropagation(),e.unlock();let ue=!e.isMuted();e.setMuted(ue),kp.classList.toggle("muted",ue)},ri.addEventListener("click",ie),d_(n,e,()=>{fe()}),f_.classList.add("hidden"),a_.classList.remove("hidden"),Ow.onclick=P=>{Nh(P.clientX||window.innerWidth/2,P.clientY||window.innerHeight*.8),e.unlock(),e.sfx.tap(),a_.classList.add("hidden"),kp.classList.remove("hidden"),fe()};let le=performance.now();function ae(P){requestAnimationFrame(ae);let ue=Math.max(.001,(P-le)/1e3);le=P,ue>.045?(d++,d>45&&u>1&&(u=Math.max(1,u-.5),h(),d=0)):d=Math.max(0,d-1);let de=Math.min(.05,ue),Oe=Math.min(.25,ue);for(let we=A.length-1;we>=0;we--){let F=A[we];if(F.id!==S){A.splice(we,1);continue}F.t+=Oe;let Ve=jt(F.t/F.dur,0,1);F.fn(Ve),Ve>=1&&(A.splice(we,1),F.resolve(!0))}if(R){I+=de;let we=I%3.8/3.8;we<.08&&L===0?(e.sfx.snoreIn(),L=1):we>.5&&L===1&&(e.sfx.snoreOut(),L=0);let[F,Ve]=o.uvToLocal(o.noseUV),Re=new N(F+.015,Ve-.012,.055);o.group.localToWorld(Re),l.snotBubble.position.copy(Re),l.snotBubble.quaternion.copy(s.quaternion);let Ye=we<.62?Math.pow(we/.62,1.3)*1.18:(1-(we-.62)/.38)*1.18,ye=we>.45&&we<.72?Math.sin(I*28)*.08:0;l.snotBubble.scale.set(Math.max(.06,Ye+ye),Math.max(.06,Ye-ye*.6),Math.max(.06,Ye)),B+=de,l.zLetters.forEach((tt,We)=>{let Ee=(B*.38+We/3)%1;tt.visible=!0,tt.position.set(Re.x+.2+Ee*.35+Math.sin(Ee*6+We)*.05,Re.y+.25+Ee*.65,Re.z+.1);let w=.14+Ee*.12;tt.scale.set(w,w,1),tt.material.opacity=Ee<.2?Ee*5:(1-Ee)*1.1})}if($){if(X+=de,Je-=de,Je<=0){let Ee=Fe.x>.15?-1:1;Fe.set(.15+Ee*(.55+Math.random()*.32),1.66+Math.random()*.48,1.28),Je=.85+Math.random()*.55}let we=Fe.y+Math.sin(X*4.4)*.11,F=18,Ve=4.6;Se.x+=((Fe.x-se.x)*F-Se.x*Ve)*de,Se.y+=((we-se.y)*F-Se.y*Ve)*de,se.x=jt(se.x+Se.x*de,-.78,1.08),se.y=jt(se.y+Se.y*de,1.48,2.32),l.heart.position.copy(se);let Re=Math.hypot(Se.x,Se.y),Ye=1+jt(Re*.055,0,.24);l.heart.scale.set(.36*Ye,.36/Math.sqrt(Ye),.36),l.heart.rotation.z=jt(-Se.x*.16,-.45,.45),l.heart.rotation.y=Math.sin(X*3.1)*.32;let ye=X*1.6%1;l.heartTargetRing.scale.setScalar(.88+ye*.72),l.heartTargetRing.material.opacity=(1-ye)*.75,oe+=de,oe>.11&&(oe=0,l.spawnSparkles(se,1,.22,"#ff9ec2"));let tt=se.x-.15;a.root.position.x=Cn(a.root.position.x,.15+tt*.36,6.5,de),a.root.position.y=vn+Math.abs(Math.sin(X*7.2))*.08,a.setTilt([-.22,jt(tt*.38,-.38,.38),jt(-tt*.2,-.24,.24)]);let We=Math.sin(X*9.5)*.08;a.setArmTarget(-1,-.28+jt(tt*.2,-.1,.18),1.02+We,.24),a.setArmTarget(1,.28+jt(tt*.2,-.18,.1),1.02-We,.24)}if(z?a.body.position.x=Math.sin(P*.024)*.006:a.body.position.x=0,V&&(q+=de,q>.055)){q=0;let we=new N;a.faceHolder.getWorldPosition(we),l.spawnTearFountain(we.clone().add(new N(-.14,.02,.08)),-1),l.spawnTearFountain(we.clone().add(new N(.14,.02,.08)),1)}if(a.update(de,s),c.update(de),l.update(de),E){let we=a.getBetweenHandsWorld();_+=de*42;let F=p*Math.sin(_)*.055,Ve=p*Math.cos(_*1.3)*.04;c.gift.position.set(we.x+F,we.y+Ve,we.z),c.gift.rotation.set(p*Math.sin(_*.9)*.16,Math.sin(P*.002)*.06,p*Math.cos(_*1.1)*.26)}if(D){let we=a.getHandWorldPos(-1);l.flyingTissue.position.copy(we).add(new N(0,.05,.06)),l.flyingTissue.rotation.set(.2,0,Math.sin(P*.01)*.22)}else if(C){let[we,F]=o.uvToLocal(o.noseUV),Ve=new N(we,F,.09);o.group.localToWorld(Ve),l.flyingTissue.position.copy(Ve)}T(de),t.render(i,s)}requestAnimationFrame(ae)}Xw();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

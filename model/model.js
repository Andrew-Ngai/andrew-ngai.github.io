/*! three.js r187 | MIT License | Copyright © 2010-2025 three.js authors */
var B0=Object.defineProperty;var z0=(n,e)=>{for(var t in e)B0(n,t,{get:e[t],enumerable:!0})};var go={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nf=0,Lh=1,rf=2;var Go=1,of=2,_o=3,Kn=0,mi=1,Yi=2,$n=0,Gr=1,Jn=2,Dh=3,Ih=4,sf=5;var Hr=100,af=101,lf=102,cf=103,hf=104,uf=200,ff=201,df=202,pf=203,Ul=204,Fl=205,mf=206,gf=207,xf=208,_f=209,vf=210,Mf=211,Sf=212,yf=213,bf=214,aa=0,la=1,ca=2,Vr=3,ha=4,ua=5,fa=6,da=7,Ol=0,Ef=1,Tf=2,In=0,Ho=1,Vo=2,Wo=3,Wr=4,Xo=5,qo=6,Yo=7;var Nh=300,Mr=301,Xr=302,Bl=303,zl=304,vo=1e3,Tn=1001,pa=1002,gi=1003,wf=1004;var ma=1005;var Di=1006,kl=1007;var Nn=1008;var Ri=1009,Gl=1010,Hl=1011,Ar=1012,Zo=1013,Zi=1014,Gi=1015,hi=1016,Ko=1017,$o=1018,sr=1020,Vl=35902,Wl=35899,Xl=1021,ql=1022,ln=1023,wn=1026,Un=1027,Jo=1028,Qo=1029,Fn=1030,jo=1031;var es=1033,ts=33776,is=33777,ns=33778,rs=33779,ga=35840,xa=35841,_a=35842,va=35843,Ma=36196,Sa=37492,ya=37496,ba=37488,Ea=37489,Mo=37490,Ta=37491,wa=37808,Aa=37809,Ra=37810,Ca=37811,Pa=37812,La=37813,Da=37814,Ia=37815,Na=37816,Ua=37817,Fa=37818,Oa=37819,Ba=37820,za=37821,ka=36492,Ga=36494,Ha=36495,Va=36283,Wa=36284,So=36285,Xa=36286;var Af=3200;var qa=0,Rf=1,Qn="",Ki="srgb",yo="srgb-linear",bo="linear",Nt="srgb";var Yl=7680;var Cf=519,Pf=512,Lf=513,Df=514,Zl=515,If=516,Nf=517,Kl=518,$l=519,Jl=35044,Ya=35048;var Uh="300 es",rn=2e3,Rr=2001;function Ff(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Of(){let n=ss("canvas");return n.style.display="block",n}var Uf={},os=null;function as(...n){let e="THREE."+n.shift();os?os("log",e,...n):console.log(e,...n)}function Bf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Bf(n);let e="THREE."+n.shift();if(os)os("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Et(...n){n=Bf(n);let e="THREE."+n.shift();if(os)os("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Eo(...n){let e=n.join(" ");e in Uf||(Uf[e]=!0,ze(...n))}function zf(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var kf={[aa]:aa,[ca]:fa,[ha]:ha,[Vr]:ua,[la]:la,[fa]:ca,[da]:da,[ua]:Vr};var $i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,qr=Math.PI/180,To=180/Math.PI;function An(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Ql(n,e){return(n%e+e)%e}function k0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function G0(n,e,t){return n!==e?(t-n)/(e-n):0}function ls(n,e,t){return(1-t)*n+t*e}function H0(n,e,t,i){return ls(n,e,1-Math.exp(-t*i))}function V0(n,e=1){return e-Math.abs(Ql(n,e*2)-e)}function W0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function X0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function q0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Y0(n,e){return n+Math.random()*(e-n)}function Z0(n){return n*(.5-Math.random())}function K0(n){n!==void 0&&(Gf=n);let e=Gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $0(n){return n*qr}function J0(n){return n*To}function Q0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function j0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ex(n,e,t,i,r){let o=Math.cos,s=Math.sin,a=o(t/2),l=s(t/2),c=o((e+i)/2),h=s((e+i)/2),p=o((e-i)/2),f=s((e-i)/2),u=o((i-e)/2),_=s((i-e)/2);switch(r){case"XYX":n.set(a*h,l*p,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*p,a*c);break;case"ZXZ":n.set(l*p,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*_,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*_,a*c);break;case"ZYZ":n.set(l*_,l*u,a*h,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function cs(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Za(n,e){if(e.constructor===Float32Array)return n;let t=cs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ka(n,e){if(e.constructor===Float32Array)return n;let t=cs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Oh={DEG2RAD:qr,RAD2DEG:To,generateUUID:An,clamp:ot,euclideanModulo:Ql,mapLinear:k0,inverseLerp:G0,lerp:ls,damp:H0,pingpong:V0,smoothstep:W0,smootherstep:X0,randInt:q0,randFloat:Y0,randFloatSpread:Z0,seededRandom:K0,degToRad:$0,radToDeg:J0,isPowerOfTwo:Q0,ceilPowerOfTwo:j0,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:ex,normalize:Ka,denormalize:Za};var Bh=class Bh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var ce=Bh;var hn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3],f=o[s+0],u=o[s+1],_=o[s+2],T=o[s+3];if(p!==T||l!==f||c!==u||h!==_){let m=l*f+c*u+h*_+p*T;m<0&&(f=-f,u=-u,_=-_,T=-T,m=-m);let d=1-a;if(m<.9995){let E=Math.acos(m),D=Math.sin(E);d=Math.sin(d*E)/D,a=Math.sin(a*E)/D,l=l*d+f*a,c=c*d+u*a,h=h*d+_*a,p=p*d+T*a}else{l=l*d+f*a,c=c*d+u*a,h=h*d+_*a,p=p*d+T*a;let E=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=E,c*=E,h*=E,p*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],p=o[s],f=o[s+1],u=o[s+2],_=o[s+3];return e[t]=a*_+h*p+l*u-c*f,e[t+1]=l*_+h*f+c*p-a*u,e[t+2]=c*_+h*u+a*f-l*p,e[t+3]=h*_-a*p-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),p=a(o/2),f=l(i/2),u=l(r/2),_=l(o/2);switch(s){case"XYZ":this._x=f*h*p+c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p-f*u*_;break;case"YXZ":this._x=f*h*p+c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p+f*u*_;break;case"ZXY":this._x=f*h*p-c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p-f*u*_;break;case"ZYX":this._x=f*h*p-c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p+f*u*_;break;case"YZX":this._x=f*h*p+c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p-f*u*_;break;case"XZY":this._x=f*h*p-c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p+f*u*_;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=i+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(o-c)*u,this._z=(s-r)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(r+s)/u,this._z=(o+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(o-c)/u,this._x=(r+s)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(s-r)/u,this._x=(o+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*a+r*c-o*l,this._y=r*h+s*l+o*a-i*c,this._z=o*h+s*c+i*l-r*a,this._w=s*h-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var kh=class kh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),h=2*(a*t-o*r),p=2*(o*i-s*t);return this.x=t+l*c+s*p-a*h,this.y=i+l*h+a*c-o*p,this.z=r+l*p+o*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var b=kh,zh=new b,Hf=new hn;var Hh=class Hh{constructor(e,t,i,r,o,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],_=i[8],T=r[0],m=r[3],d=r[6],E=r[1],D=r[4],A=r[7],I=r[2],P=r[5],x=r[8];return o[0]=s*T+a*E+l*I,o[3]=s*m+a*D+l*P,o[6]=s*d+a*A+l*x,o[1]=c*T+h*E+p*I,o[4]=c*m+h*D+p*P,o[7]=c*d+h*A+p*x,o[2]=f*T+u*E+_*I,o[5]=f*m+u*D+_*P,o[8]=f*d+u*A+_*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*a*c-i*o*h+i*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*s-a*c,f=a*l-h*o,u=c*o-s*l,_=t*p+i*f+r*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=p*T,e[1]=(r*c-h*i)*T,e[2]=(a*i-r*s)*T,e[3]=f*T,e[4]=(h*t-r*l)*T,e[5]=(r*o-a*t)*T,e[6]=u*T,e[7]=(i*l-c*t)*T,e[8]=(s*t-i*o)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return Eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return Eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return Eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hh.prototype.isMatrix3=!0;var Qe=Hh,Gh=new Qe;var Vf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tx(){let n={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===Nt&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Nt&&(r.r=wo(r.r),r.g=wo(r.g),r.b=wo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?bo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yo]:{primaries:e,whitePoint:i,transfer:bo,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),n}var ft=tx();function ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=ss("canvas")),hs.width=e.width,hs.height=e.height;let r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=ar(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ar(t[i]/255)*255):t[i]=ar(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var ix=0,Yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Vh(r[s].image)):o.push(Vh(r[s]))}else o=Vh(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function Vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var nx=0,Wh=new b,Mi=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tn,r=Tn,o=Di,s=Nn,a=ln,l=Ri,c=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=An(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=Nh;Mi.DEFAULT_ANISOTROPY=1;var Xh=class Xh{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],_=l[9],T=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-T)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+T)<.1&&Math.abs(_+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,A=(u+1)/2,I=(d+1)/2,P=(h+f)/4,x=(p+T)/4,w=(_+m)/4;return D>A&&D>I?D<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(D),r=P/i,o=x/i):A>I?A<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(A),i=P/r,o=w/r):I<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(I),i=x/o,r=w/o),this.set(i,r,o,t),this}let E=Math.sqrt((m-_)*(m-_)+(p-T)*(p-T)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(p-T)/E,this.z=(f-h)/E,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xh.prototype.isVector4=!0;var Vt=Xh;var ec=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new Mi({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ui=class extends ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var us=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nc=class nc{constructor(e,t,i,r,o,s,a,l,c,h,p,f,u,_,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,h,p,f,u,_,T,m)}set(e,t,i,r,o,s,a,l,c,h,p,f,u,_,T,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=o,d[5]=s,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=f,d[3]=u,d[7]=_,d[11]=T,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/fs.setFromMatrixColumn(e,0).length(),o=1/fs.setFromMatrixColumn(e,1).length(),s=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),p=Math.sin(o);if(e.order==="XYZ"){let f=s*h,u=s*p,_=a*h,T=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+_*c,t[5]=f-T*c,t[9]=-a*l,t[2]=T-f*c,t[6]=_+u*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*h,u=l*p,_=c*h,T=c*p;t[0]=f+T*a,t[4]=_*a-u,t[8]=s*c,t[1]=s*p,t[5]=s*h,t[9]=-a,t[2]=u*a-_,t[6]=T+f*a,t[10]=s*l}else if(e.order==="ZXY"){let f=l*h,u=l*p,_=c*h,T=c*p;t[0]=f-T*a,t[4]=-s*p,t[8]=_+u*a,t[1]=u+_*a,t[5]=s*h,t[9]=T-f*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let f=s*h,u=s*p,_=a*h,T=a*p;t[0]=l*h,t[4]=_*c-u,t[8]=f*c+T,t[1]=l*p,t[5]=T*c+f,t[9]=u*c-_,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,u=s*c,_=a*l,T=a*c;t[0]=l*h,t[4]=T-f*p,t[8]=_*p+u,t[1]=p,t[5]=s*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*p+_,t[10]=f-T*p}else if(e.order==="XZY"){let f=s*l,u=s*c,_=a*l,T=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+T,t[5]=s*h,t[9]=u*p-_,t[2]=_*p-u,t[6]=a*h,t[10]=T*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,ox)}lookAt(e,t,i){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Zr.crossVectors(i,On),Zr.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Zr.crossVectors(i,On)),Zr.normalize(),ic.crossVectors(On,Zr),r[0]=Zr.x,r[4]=ic.x,r[8]=On.x,r[1]=Zr.y,r[5]=ic.y,r[9]=On.y,r[2]=Zr.z,r[6]=ic.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],_=i[2],T=i[6],m=i[10],d=i[14],E=i[3],D=i[7],A=i[11],I=i[15],P=r[0],x=r[4],w=r[8],k=r[12],F=r[1],H=r[5],X=r[9],ee=r[13],O=r[2],te=r[6],re=r[10],J=r[14],de=r[3],N=r[7],ae=r[11],V=r[15];return o[0]=s*P+a*F+l*O+c*de,o[4]=s*x+a*H+l*te+c*N,o[8]=s*w+a*X+l*re+c*ae,o[12]=s*k+a*ee+l*J+c*V,o[1]=h*P+p*F+f*O+u*de,o[5]=h*x+p*H+f*te+u*N,o[9]=h*w+p*X+f*re+u*ae,o[13]=h*k+p*ee+f*J+u*V,o[2]=_*P+T*F+m*O+d*de,o[6]=_*x+T*H+m*te+d*N,o[10]=_*w+T*X+m*re+d*ae,o[14]=_*k+T*ee+m*J+d*V,o[3]=E*P+D*F+A*O+I*de,o[7]=E*x+D*H+A*te+I*N,o[11]=E*w+D*X+A*re+I*ae,o[15]=E*k+D*ee+A*J+I*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],u=e[14],_=e[3],T=e[7],m=e[11],d=e[15],E=l*u-c*f,D=a*u-c*p,A=a*f-l*p,I=s*u-c*h,P=s*f-l*h,x=s*p-a*h;return t*(T*E-m*D+d*A)-i*(_*E-m*I+d*P)+r*(_*D-T*I+d*x)-o*(_*A-T*P+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[1],s=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-a*c)-i*(o*h-a*l)+r*(o*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],u=e[11],_=e[12],T=e[13],m=e[14],d=e[15],E=t*a-i*s,D=t*l-r*s,A=t*c-o*s,I=i*l-r*a,P=i*c-o*a,x=r*c-o*l,w=h*T-p*_,k=h*m-f*_,F=h*d-u*_,H=p*m-f*T,X=p*d-u*T,ee=f*d-u*m,O=E*ee-D*X+A*H+I*F-P*k+x*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/O;return e[0]=(a*ee-l*X+c*H)*te,e[1]=(r*X-i*ee-o*H)*te,e[2]=(T*x-m*P+d*I)*te,e[3]=(f*P-p*x-u*I)*te,e[4]=(l*F-s*ee-c*k)*te,e[5]=(t*ee-r*F+o*k)*te,e[6]=(m*A-_*x-d*D)*te,e[7]=(h*x-f*A+u*D)*te,e[8]=(s*X-a*F+c*w)*te,e[9]=(i*F-t*X-o*w)*te,e[10]=(_*P-T*A+d*E)*te,e[11]=(p*A-h*P-u*E)*te,e[12]=(a*k-s*H-l*w)*te,e[13]=(t*H-i*k+r*w)*te,e[14]=(T*D-_*I-m*E)*te,e[15]=(h*I-p*D+f*E)*te,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,h=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*s,0,c*l-r*a,h*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,h=s+s,p=a+a,f=o*c,u=o*h,_=o*p,T=s*h,m=s*p,d=a*p,E=l*c,D=l*h,A=l*p,I=i.x,P=i.y,x=i.z;return r[0]=(1-(T+d))*I,r[1]=(u+A)*I,r[2]=(_-D)*I,r[3]=0,r[4]=(u-A)*P,r[5]=(1-(f+d))*P,r[6]=(m+E)*P,r[7]=0,r[8]=(_+D)*x,r[9]=(m-E)*x,r[10]=(1-(f+T))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let s=fs.set(r[0],r[1],r[2]).length(),a=fs.set(r[4],r[5],r[6]).length(),l=fs.set(r[8],r[9],r[10]).length();o<0&&(s=-s),lr.copy(this);let c=1/s,h=1/a,p=1/l;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=h,lr.elements[5]*=h,lr.elements[6]*=h,lr.elements[8]*=p,lr.elements[9]*=p,lr.elements[10]*=p,t.setFromRotationMatrix(lr),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,r,o,s,a=rn,l=!1){let c=this.elements,h=2*o/(t-e),p=2*o/(i-r),f=(t+e)/(t-e),u=(i+r)/(i-r),_,T;if(l)_=o/(s-o),T=s*o/(s-o);else if(a===rn)_=-(s+o)/(s-o),T=-2*s*o/(s-o);else if(a===Rr)_=-s/(s-o),T=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=rn,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-r),f=-(t+e)/(t-e),u=-(i+r)/(i-r),_,T;if(l)_=1/(s-o),T=s/(s-o);else if(a===rn)_=-2/(s-o),T=-(s+o)/(s-o);else if(a===Rr)_=-1/(s-o),T=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};nc.prototype.isMatrix4=!0;var st=nc,fs=new b,lr=new st,rx=new b(0,0,0),ox=new b(1,1,1),Zr=new b,ic=new b,On=new b;var Xf=new st,qf=new hn,jn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],h=r[9],p=r[2],f=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ot(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var sx=0,Yf=new b,ds=new hn,Cr=new st,rc=new b,$a=new b,ax=new b,lx=new hn,Zf=new b(1,0,0),Kf=new b(0,1,0),$f=new b(0,0,1),Jf={type:"added"},cx={type:"removed"},ps={type:"childadded",child:null},qh={type:"childremoved",child:null},Gt=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new b,t=new jn,i=new hn,r=new b(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new Qe}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rc.copy(e):rc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt($a,rc,this.up):Cr.lookAt(rc,$a,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(Cr),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),ps.child=e,this.dispatchEvent(ps),ps.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),qh.child=e,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*r,o[13]+=i-o[1]*t-o[5]*i-o[9]*r,o[14]+=r-o[2]*t-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];o(e.shapes,p)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),p=s(e.shapes),f=s(e.skeletons),u=s(e.animations),_=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new b(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var hx={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let T of e.hand.values()){let m=t.getJointPose(T,i),d=this._getHandJoint(c,T);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,_=.005;c.inputState.pinching&&f>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$r={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Yh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=Ql(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Yh(s,o,e+1/3),this.g=Yh(s,o,e),this.b=Yh(s,o,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Ki){function i(o){o!==void 0&&parseFloat(o)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ki){let i=Qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ki){return ft.workingToColorSpace(un.copy(this),e),Math.round(ot(un.r*255,0,255))*65536+Math.round(ot(un.g*255,0,255))*256+Math.round(ot(un.b*255,0,255))}getHexString(e=Ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(un.copy(this),t);let i=un.r,r=un.g,o=un.b,s=Math.max(i,r,o),a=Math.min(i,r,o),l,c,h=(a+s)/2;if(a===s)l=0,c=0;else{let p=s-a;switch(c=h<=.5?p/(s+a):p/(2-s-a),s){case i:l=(r-o)/p+(r<o?6:0);break;case r:l=(o-i)/p+2;break;case o:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Ki){ft.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,r=un.b;return e!==Ki?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($r),this.setHSL($r.h+e,$r.s+t,$r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($r),e.getHSL(oc);let i=ls($r.h,oc.h,t),r=ls($r.s,oc.s,t),o=ls($r.l,oc.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new xe;xe.NAMES=Qf;var Ja=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qa=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cr=new b,Pr=new b,Zh=new b,Lr=new b,gs=new b,xs=new b,jf=new b,Kh=new b,$h=new b,Jh=new b,Qh=new Vt,jh=new Vt,eu=new Vt,er=class n{constructor(e=new b,t=new b,i=new b){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),cr.subVectors(e,t),r.cross(cr);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){cr.subVectors(r,t),Pr.subVectors(i,t),Zh.subVectors(e,t);let s=cr.dot(cr),a=cr.dot(Pr),l=cr.dot(Zh),c=Pr.dot(Pr),h=Pr.dot(Zh),p=s*c-a*a;if(p===0)return o.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,_=(s*h-a*l)*f;return o.set(1-u-_,_,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Lr)===null?!1:Lr.x>=0&&Lr.y>=0&&Lr.x+Lr.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,Lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Lr.x),l.addScaledVector(s,Lr.y),l.addScaledVector(a,Lr.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return Qh.setScalar(0),jh.setScalar(0),eu.setScalar(0),Qh.fromBufferAttribute(e,t),jh.fromBufferAttribute(e,i),eu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Qh,o.x),s.addScaledVector(jh,o.y),s.addScaledVector(eu,o.z),s}static isFrontFacing(e,t,i,r){return cr.subVectors(i,t),Pr.subVectors(e,t),cr.cross(Pr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cr.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),cr.cross(Pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;gs.subVectors(r,i),xs.subVectors(o,i),Kh.subVectors(e,i);let l=gs.dot(Kh),c=xs.dot(Kh);if(l<=0&&c<=0)return t.copy(i);$h.subVectors(e,r);let h=gs.dot($h),p=xs.dot($h);if(h>=0&&p<=h)return t.copy(r);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(i).addScaledVector(gs,s);Jh.subVectors(e,o);let u=gs.dot(Jh),_=xs.dot(Jh);if(_>=0&&u<=_)return t.copy(o);let T=u*c-l*_;if(T<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(xs,a);let m=h*_-u*p;if(m<=0&&p-h>=0&&u-_>=0)return jf.subVectors(o,r),a=(p-h)/(p-h+(u-_)),t.copy(r).addScaledVector(jf,a);let d=1/(m+T+f);return s=T*d,a=f*d,t.copy(i).addScaledVector(gs,s).addScaledVector(xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var on=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,hr):hr.fromBufferAttribute(o,s),hr.applyMatrix4(e.matrixWorld),this.expandByPoint(hr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hr),hr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),ac.subVectors(this.max,ja),_s.subVectors(e.a,ja),vs.subVectors(e.b,ja),Ms.subVectors(e.c,ja),Jr.subVectors(vs,_s),Qr.subVectors(Ms,vs),Ao.subVectors(_s,Ms);let t=[0,-Jr.z,Jr.y,0,-Qr.z,Qr.y,0,-Ao.z,Ao.y,Jr.z,0,-Jr.x,Qr.z,0,-Qr.x,Ao.z,0,-Ao.x,-Jr.y,Jr.x,0,-Qr.y,Qr.x,0,-Ao.y,Ao.x,0];return!tu(t,_s,vs,Ms,ac)||(t=[1,0,0,0,1,0,0,0,1],!tu(t,_s,vs,Ms,ac))?!1:(lc.crossVectors(Jr,Qr),t=[lc.x,lc.y,lc.z],tu(t,_s,vs,Ms,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dr=[new b,new b,new b,new b,new b,new b,new b,new b],hr=new b,sc=new on,_s=new b,vs=new b,Ms=new b,Jr=new b,Qr=new b,Ao=new b,ja=new b,ac=new b,lc=new b,Ro=new b;function tu(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){Ro.fromArray(n,o);let a=r.x*Math.abs(Ro.x)+r.y*Math.abs(Ro.y)+r.z*Math.abs(Ro.z),l=e.dot(Ro),c=t.dot(Ro),h=i.dot(Ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ii=new b,cc=new ce,ux=0,vn=class extends $i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jl,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?cs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ii.fromBufferAttribute(this,t),Ii.applyMatrix3(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ii.fromBufferAttribute(this,t),Ii.applyMatrix4(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ii.fromBufferAttribute(this,t),Ii.applyNormalMatrix(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ii.fromBufferAttribute(this,t),Ii.transformDirection(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Za(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ka(e,this.array)}};var Ss=class extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ys=class extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qe=class extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}};var fx=new on,el=new b,iu=new b,Ji=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fx.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;el.subVectors(e,this.center);let t=el.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(el,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(el.copy(e.center).add(iu)),this.expandByPoint(el.copy(e.center).sub(iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var dx=0,tr=new st,nu=new Gt,bs=new b,Bn=new on,tl=new on,Qi=new b,Mt=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?ys:Ss)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Qe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tr.makeRotationFromQuaternion(e),this.applyMatrix4(tr),this}rotateX(e){return tr.makeRotationX(e),this.applyMatrix4(tr),this}rotateY(e){return tr.makeRotationY(e),this.applyMatrix4(tr),this}rotateZ(e){return tr.makeRotationZ(e),this.applyMatrix4(tr),this}translate(e,t,i){return tr.makeTranslation(e,t,i),this.applyMatrix4(tr),this}scale(e,t,i){return tr.makeScale(e,t,i),this.applyMatrix4(tr),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];Bn.setFromBufferAttribute(o),this.morphTargetsRelative?(Qi.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Qi),Qi.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Qi)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];tl.setFromBufferAttribute(a),this.morphTargetsRelative?(Qi.addVectors(Bn.min,tl.min),Bn.expandByPoint(Qi),Qi.addVectors(Bn.max,tl.max),Bn.expandByPoint(Qi)):(Bn.expandByPoint(tl.min),Bn.expandByPoint(tl.max))}Bn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)Qi.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(Qi));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qi.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(e,c),Qi.add(bs)),r=Math.max(r,i.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let a=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)a[k]=new b,l[k]=new b;let h=new b,p=new b,f=new b,u=new ce,_=new ce,T=new ce,m=new b,d=new b;function E(k,F,H){c[k]=c[F]=c[H]=1,h.fromBufferAttribute(i,k),p.fromBufferAttribute(i,F),f.fromBufferAttribute(i,H),u.fromBufferAttribute(o,k),_.fromBufferAttribute(o,F),T.fromBufferAttribute(o,H),p.sub(h),f.sub(h),_.sub(u),T.sub(u);let X=1/(_.x*T.y-T.x*_.y);isFinite(X)&&(m.copy(p).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(X),d.copy(f).multiplyScalar(_.x).addScaledVector(p,-T.x).multiplyScalar(X),a[k].add(m),a[F].add(m),a[H].add(m),l[k].add(d),l[F].add(d),l[H].add(d))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let k=0,F=D.length;k<F;++k){let H=D[k],X=H.start,ee=H.count;for(let O=X,te=X+ee;O<te;O+=3)E(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new b,I=new b,P=new b,x=new b;function w(k){P.fromBufferAttribute(r,k),x.copy(P);let F=a[k];A.copy(F),A.sub(P.multiplyScalar(P.dot(F))).normalize(),I.crossVectors(x,F);let X=I.dot(l[k])<0?-1:1;s.setXYZW(k,A.x,A.y,A.z,X)}for(let k=0,F=i.count;k<F;++k)c[k]&&w(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let r=new b,o=new b,s=new b,a=new b,l=new b,c=new b,h=new b,p=new b;if(e)for(let f=0,u=e.count;f<u;f+=3){let _=e.getX(f+0),T=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,T),s.fromBufferAttribute(t,m),h.subVectors(s,o),p.subVectors(r,o),h.cross(p),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)r.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,o),p.subVectors(r,o),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qi.fromBufferAttribute(e,t),Qi.normalize(),e.setXYZ(t,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,_=0;for(let T=0,m=l.length;T<m;T++){a.isInterleavedBufferAttribute?u=l[T]*a.data.stride+a.offset:u=l[T]*h;for(let d=0;d<h;d++)f[_++]=c[u++]}return new vn(f,h,p)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=e(f,i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(r[l]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],p=o[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ed(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=An()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Mn=new b,il=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?cs(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){as("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){as("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Za(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ka(e,this.data.array)}};var ru=new b,px=new b,mx=new Qe,fn=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ru.subVectors(i,t).cross(px.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ru),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||mx.getNormalMatrix(e),r=this.coplanarPoint(ru).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var gx=0,ji=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Gr,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Fl,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jr=class extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Es,nl=new b,Ts=new b,ws=new b,As=new ce,rl=new ce,nd=new st,uc=new b,ol=new b,fc=new b,td=new ce,ou=new ce,id=new ce,Rs=class extends Gt{constructor(e=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hc(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new il(i,3,0,!1)),Es.setAttribute("uv",new il(i,2,3,!1))}this.geometry=Es,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-ws.z);let i=this.material.rotation,r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));let s=this.center;dc(uc.set(-.5,-.5,0),ws,s,Ts,r,o),dc(ol.set(.5,-.5,0),ws,s,Ts,r,o),dc(fc.set(.5,.5,0),ws,s,Ts,r,o),td.set(0,0),ou.set(1,0),id.set(1,1);let a=e.ray.intersectTriangle(uc,ol,fc,!1,nl);if(a===null&&(dc(ol.set(-.5,.5,0),ws,s,Ts,r,o),ou.set(0,1),a=e.ray.intersectTriangle(uc,fc,ol,!1,nl),a===null))return;let l=e.ray.origin.distanceTo(nl);l<e.near||l>e.far||t.push({distance:l,point:nl.clone(),uv:er.getInterpolation(nl,uc,ol,fc,td,ou,id,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function dc(n,e,t,i,r,o){As.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(rl.x=o*As.x-r*As.y,rl.y=r*As.x+o*As.y):rl.copy(As),n.copy(e),n.x+=rl.x,n.y+=rl.y,n.applyMatrix4(nd)}var Ir=new b,su=new b,pc=new b,mc=new b,zn=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){su.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),mc.copy(this.origin).sub(su);let o=e.distanceTo(t)*.5,s=-this.direction.dot(pc),a=mc.dot(this.direction),l=-mc.dot(pc),c=mc.lengthSq(),h=Math.abs(1-s*s),p,f,u,_;if(h>0)if(p=s*l-a,f=s*a-l,_=o*h,p>=0)if(f>=-_)if(f<=_){let T=1/h;p*=T,f*=T,u=p*(p+s*f+2*a)+f*(s*p+f+2*l)+c}else f=o,p=Math.max(0,-(s*f+a)),u=-p*p+f*(f+2*l)+c;else f=-o,p=Math.max(0,-(s*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-s*o+a)),f=p>0?-o:Math.min(Math.max(-o,-l),o),u=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-o,-l),o),u=f*(f+2*l)+c):(p=Math.max(0,-(s*o+a)),f=p>0?o:Math.min(Math.max(-o,-l),o),u=-p*p+f*(f+2*l)+c);else f=s>0?-o:o,p=Math.max(0,-(s*f+a)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(su).addScaledVector(pc,f),u}intersectSphere(e,t){if(e.radius<0)return null;Ir.subVectors(e.center,this.origin);let i=Ir.dot(this.direction),r=Ir.dot(Ir)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(o=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(o=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),p>=0?(a=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,i,r,o){let s=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=e.x-s.x,f=e.y-s.y,u=e.z-s.z,_=t.x-s.x,T=t.y-s.y,m=t.z-s.z,d=i.x-s.x,E=i.y-s.y,D=i.z-s.z,A=Math.abs(l),I=Math.abs(c),P=Math.abs(h),x,w,k,F,H,X,ee,O,te,re,J,de;if(A>=I&&A>=P?(k=l,X=p,te=_,de=d,l>=0?(x=c,w=h,F=f,H=u,ee=T,O=m,re=E,J=D):(x=h,w=c,F=u,H=f,ee=m,O=T,re=D,J=E)):I>=P?(k=c,X=f,te=T,de=E,c>=0?(x=h,w=l,F=u,H=p,ee=m,O=_,re=D,J=d):(x=l,w=h,F=p,H=u,ee=_,O=m,re=d,J=D)):(k=h,X=u,te=m,de=D,h>=0?(x=l,w=c,F=p,H=f,ee=_,O=T,re=d,J=E):(x=c,w=l,F=f,H=p,ee=T,O=_,re=E,J=d)),k===0)return null;let N=x/k,ae=w/k,V=1/k,Ye=F-N*X,je=H-ae*X,j=ee-N*te,Ee=O-ae*te,Ge=re-N*de,et=J-ae*de,De=Ge*Ee-et*j,gt=Ye*et-je*Ge,Si=j*je-Ee*Ye;if(r){if(De<0||gt<0||Si<0)return null}else if((De<0||gt<0||Si<0)&&(De>0||gt>0||Si>0))return null;let rt=De+gt+Si;if(rt===0)return null;let Xt=V*(De*X+gt*te+Si*de);return(rt>0?Xt<0:Xt>0)?null:this.at(Xt/rt,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ni=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rd=new st,Co=new zn,gc=new Ji,od=new b,xc=new b,_c=new b,vc=new b,au=new b,Mc=new b,sd=new b,Sc=new b,lt=class extends Gt{constructor(e=new Mt,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Mc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],p=o[l];h!==0&&(au.fromBufferAttribute(p,e),s?Mc.addScaledVector(au,h):Mc.addScaledVector(au.sub(t),h))}t.add(Mc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(o),Co.copy(e.ray).recast(e.near),!(gc.containsPoint(Co.origin)===!1&&(Co.intersectSphere(gc,od)===null||Co.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(rd.copy(o).invert(),Co.copy(e.ray).applyMatrix4(rd),!(i.boundingBox!==null&&Co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Co)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,p=o.attributes.normal,f=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(s))for(let _=0,T=f.length;_<T;_++){let m=f[_],d=s[m.materialIndex],E=Math.max(m.start,u.start),D=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let A=E,I=D;A<I;A+=3){let P=a.getX(A),x=a.getX(A+1),w=a.getX(A+2);r=yc(this,d,e,i,c,h,p,P,x,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,u.start),T=Math.min(a.count,u.start+u.count);for(let m=_,d=T;m<d;m+=3){let E=a.getX(m),D=a.getX(m+1),A=a.getX(m+2);r=yc(this,s,e,i,c,h,p,E,D,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,T=f.length;_<T;_++){let m=f[_],d=s[m.materialIndex],E=Math.max(m.start,u.start),D=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let A=E,I=D;A<I;A+=3){let P=A,x=A+1,w=A+2;r=yc(this,d,e,i,c,h,p,P,x,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,u.start),T=Math.min(l.count,u.start+u.count);for(let m=_,d=T;m<d;m+=3){let E=m,D=m+1,A=m+2;r=yc(this,s,e,i,c,h,p,E,D,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function xx(n,e,t,i,r,o,s,a){let l;if(e.side===mi?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Kn,a),l===null)return null;Sc.copy(a),Sc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sc);return c<t.near||c>t.far?null:{distance:c,point:Sc.clone(),object:n}}function yc(n,e,t,i,r,o,s,a,l,c){n.getVertexPosition(a,xc),n.getVertexPosition(l,_c),n.getVertexPosition(c,vc);let h=xx(n,e,t,i,xc,_c,vc,sd);if(h){let p=new b;er.getBarycoord(sd,xc,_c,vc,p),r&&(h.uv=er.getInterpolatedAttribute(r,a,l,c,p,new ce)),o&&(h.uv1=er.getInterpolatedAttribute(o,a,l,c,p,new ce)),s&&(h.normal=er.getInterpolatedAttribute(s,a,l,c,p,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new b,materialIndex:0};er.getNormal(xc,_c,vc,f.normal),h.face=f,h.barycoord=p}return h}var Cs=class extends Mi{constructor(e=null,t=1,i=1,r,o,s,a,l,c=gi,h=gi,p,f){super(null,s,a,l,c,h,r,o,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sl=class extends vn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ps=new st,ad=new st,bc=[],ld=new on,_x=new st,al=new lt,ll=new Ji,Po=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_x)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ps),ld.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ps),ll.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(ll)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(i),e.ray.intersectsSphere(ll)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ps),ad.multiplyMatrices(i,Ps),al.matrixWorld=ad,al.raycast(e,bc);for(let s=0,a=bc.length;s<a;s++){let l=bc[s];l.instanceId=o,l.object=this,t.push(l)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(r*this.count),r,this.count,Jo,Gi));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Lo=new Ji,vx=new ce(.5,.5),Ec=new b,ur=class{constructor(e=new fn,t=new fn,i=new fn,r=new fn,o=new fn,s=new fn){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=rn,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],h=o[4],p=o[5],f=o[6],u=o[7],_=o[8],T=o[9],m=o[10],d=o[11],E=o[12],D=o[13],A=o[14],I=o[15];if(r[0].setComponents(c-s,u-h,d-_,I-E).normalize(),r[1].setComponents(c+s,u+h,d+_,I+E).normalize(),r[2].setComponents(c+a,u+p,d+T,I+D).normalize(),r[3].setComponents(c-a,u-p,d-T,I-D).normalize(),i)r[4].setComponents(l,f,m,A).normalize(),r[5].setComponents(c-l,u-f,d-m,I-A).normalize();else if(r[4].setComponents(c-l,u-f,d-m,I-A).normalize(),t===rn)r[5].setComponents(c+l,u+f,d+m,I+A).normalize();else if(t===Rr)r[5].setComponents(l,f,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lo)}intersectsSprite(e){Lo.center.set(0,0,0);let t=vx.distanceTo(e.center);return Lo.radius=.7071067811865476+t,Lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cd=new st,Tc=class n{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];cd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new ur),i[r].setFromProjectionMatrix(cd,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ur),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Rn=class extends ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var Rc=new b,Cc=new b,hd=new st,cl=new zn,wc=new Ji,lu=new b,ud=new b,Pc=class extends Gt{constructor(e=new Mt,t=new Rn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,o=t.count;r<o;r++)Rc.fromBufferAttribute(t,r-1),Cc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new qe(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(r),wc.radius+=o,e.ray.intersectsSphere(wc)===!1)return;hd.copy(r).invert(),cl.copy(e.ray).applyMatrix4(hd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,s.start),_=Math.min(h.count,s.start+s.count);for(let T=u,m=_-1;T<m;T+=c){let d=h.getX(T),E=h.getX(T+1),D=Ac(this,e,cl,l,d,E,T);D&&t.push(D)}if(this.isLineLoop){let T=h.getX(_-1),m=h.getX(u),d=Ac(this,e,cl,l,T,m,_-1);d&&t.push(d)}}else{let u=Math.max(0,s.start),_=Math.min(f.count,s.start+s.count);for(let T=u,m=_-1;T<m;T+=c){let d=Ac(this,e,cl,l,T,T+1,T);d&&t.push(d)}if(this.isLineLoop){let T=Ac(this,e,cl,l,_-1,u,_-1);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Ac(n,e,t,i,r,o,s){let a=n.geometry.attributes.position;if(Rc.fromBufferAttribute(a,r),Cc.fromBufferAttribute(a,o),t.distanceSqToSegment(Rc,Cc,lu,ud)>i)return;lu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(lu);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var fd=new b,dd=new b,eo=class extends Pc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,o=t.count;r<o;r+=2)fd.fromBufferAttribute(t,r),dd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+fd.distanceTo(dd);e.setAttribute("lineDistance",new qe(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Lc=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var pd=new st,cu=new zn,Dc=new Ji,Ic=new b,Do=class extends Gt{constructor(e=new Mt,t=new Lc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),Dc.radius+=o,e.ray.intersectsSphere(Dc)===!1)return;pd.copy(r).invert(),cu.copy(e.ray).applyMatrix4(pd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let _=f,T=u;_<T;_++){let m=c.getX(_);Ic.fromBufferAttribute(p,m),md(Ic,m,l,r,e,t,this)}}else{let f=Math.max(0,s.start),u=Math.min(p.count,s.start+s.count);for(let _=f,T=u;_<T;_++)Ic.fromBufferAttribute(p,_),md(Ic,_,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function md(n,e,t,i,r,o,s){let a=cu.distanceSqToPoint(n);if(a<t){let l=new b;cu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Ls=class extends Mi{constructor(e=[],t=Mr,i,r,o,s,a,l,c,h){super(e,t,i,r,o,s,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ds=class extends Mi{constructor(e,t,i,r,o,s,a,l,c){super(e,t,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends Mi{constructor(e,t,i=Zi,r,o,s,a=gi,l=gi,c,h=wn,p=1){if(h!==wn&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,r,o,s,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Is=class extends kn{constructor(e,t=Zi,i=Mr,r,o,s=gi,a=gi,l,c=wn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,r,o,s,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var Ns=class extends Mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Sn=class n extends Mt{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=0,u=0;_("z","y","x",-1,-1,i,t,e,s,o,0),_("z","y","x",1,-1,i,t,-e,s,o,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,o,4),_("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(p,2));function _(T,m,d,E,D,A,I,P,x,w,k){let F=A/x,H=I/w,X=A/2,ee=I/2,O=P/2,te=x+1,re=w+1,J=0,de=0,N=new b;for(let ae=0;ae<re;ae++){let V=ae*H-ee;for(let Ye=0;Ye<te;Ye++){let je=Ye*F-X;N[T]=je*E,N[m]=V*D,N[d]=O,c.push(N.x,N.y,N.z),N[T]=0,N[m]=0,N[d]=P>0?1:-1,h.push(N.x,N.y,N.z),p.push(Ye/x),p.push(1-ae/w),J+=1}}for(let ae=0;ae<w;ae++)for(let V=0;V<x;V++){let Ye=f+V+te*ae,je=f+V+te*(ae+1),j=f+(V+1)+te*(ae+1),Ee=f+(V+1)+te*ae;l.push(Ye,je,Ee),l.push(je,j,Ee),de+=6}a.addGroup(u,de,k),u+=de,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hl=class n extends Mt{constructor(e=1,t=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let s=[],a=[],l=[],c=[],h=t/2,p=Math.PI/2*e,f=t,u=2*p+f,_=i*2+o,T=r+1,m=new b,d=new b;for(let E=0;E<=_;E++){let D=0,A=0,I=0,P=0;if(E<=i){let k=E/i,F=k*Math.PI/2;A=-h-e*Math.cos(F),I=e*Math.sin(F),P=-e*Math.cos(F),D=k*p}else if(E<=i+o){let k=(E-i)/o;A=-h+k*t,I=e,P=0,D=p+k*f}else{let k=(E-i-o)/i,F=k*Math.PI/2;A=h+e*Math.sin(F),I=e*Math.cos(F),P=e*Math.sin(F),D=p+f+k*p}let x=Math.max(0,Math.min(1,D/u)),w=0;E===0?w=.5/r:E===_&&(w=-.5/r);for(let k=0;k<=r;k++){let F=k/r,H=F*Math.PI*2,X=Math.sin(H),ee=Math.cos(H);d.x=-I*ee,d.y=A,d.z=I*X,a.push(d.x,d.y,d.z),m.set(-I*ee,P,I*X),m.normalize(),l.push(m.x,m.y,m.z),c.push(F+w,x)}if(E>0){let k=(E-1)*T;for(let F=0;F<r;F++){let H=k+F,X=k+F+1,ee=E*T+F,O=E*T+F+1;s.push(H,X,ee),s.push(X,O,ee)}}}this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Nc=class n extends Mt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let o=[],s=[],a=[],l=[],c=new b,h=new ce;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let u=i+p/t*r;c.x=e*Math.cos(u),c.y=e*Math.sin(u),s.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)o.push(p,p+1,0);this.setIndex(o),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Us=class n extends Mt{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),o=Math.floor(o);let h=[],p=[],f=[],u=[],_=0,T=[],m=i/2,d=0;E(),s===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(u,2));function E(){let A=new b,I=new b,P=0,x=(t-e)/i;for(let w=0;w<=o;w++){let k=[],F=w/o,H=F*(t-e)+e;for(let X=0;X<=r;X++){let ee=X/r,O=ee*l+a,te=Math.sin(O),re=Math.cos(O);I.x=H*te,I.y=-F*i+m,I.z=H*re,p.push(I.x,I.y,I.z),A.set(te,x,re).normalize(),f.push(A.x,A.y,A.z),u.push(ee,1-F),k.push(_++)}T.push(k)}for(let w=0;w<r;w++)for(let k=0;k<o;k++){let F=T[k][w],H=T[k+1][w],X=T[k+1][w+1],ee=T[k][w+1];(e>0||k!==0)&&(h.push(F,H,ee),P+=3),(t>0||k!==o-1)&&(h.push(H,X,ee),P+=3)}c.addGroup(d,P,0),d+=P}function D(A){let I=_,P=new ce,x=new b,w=0,k=A===!0?e:t,F=A===!0?1:-1;for(let X=1;X<=r;X++)p.push(0,m*F,0),f.push(0,F,0),u.push(.5,.5),_++;let H=_;for(let X=0;X<=r;X++){let O=X/r*l+a,te=Math.cos(O),re=Math.sin(O);x.x=k*re,x.y=m*F,x.z=k*te,p.push(x.x,x.y,x.z),f.push(0,F,0),P.x=te*.5+.5,P.y=re*.5*F+.5,u.push(P.x,P.y),_++}for(let X=0;X<r;X++){let ee=I+X,O=H+X;A===!0?h.push(O,O+1,ee):h.push(O+1,O,ee),w+=3}c.addGroup(d,w,A===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Uc=new b,Fc=new b,hu=new b,Oc=new er,ul=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),o=Math.cos(qr*t),s=e.getIndex(),a=e.getAttribute("position"),l=s?s.count:a.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),f=new Map,u=[];for(let _=0;_<l;_+=3){s?(c[0]=s.getX(_),c[1]=s.getX(_+1),c[2]=s.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:T,b:m,c:d}=Oc;if(T.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Oc.getNormal(hu),p[0]=`${Math.round(T.x*r)},${Math.round(T.y*r)},${Math.round(T.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let E=0;E<3;E++){let D=(E+1)%3,A=p[E],I=p[D],P=Oc[h[E]],x=Oc[h[D]],w=`${A}_${I}`,k=`${I}_${A}`,F=f.get(k);F?(hu.dot(F.normal)<=o&&(u.push(P.x,P.y,P.z),u.push(x.x,x.y,x.z)),f.set(k,null)):f.has(w)||f.set(w,{index0:c[E],index1:c[D],normal:hu.clone()})}}for(let _ of f.values())if(_){let{index0:T,index1:m}=_;Uc.fromBufferAttribute(a,T),Fc.fromBufferAttribute(a,m),u.push(Uc.x,Uc.y,Uc.z),u.push(Fc.x,Fc.y,Fc.z)}this.setAttribute("position",new qe(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var gu={};z0(gu,{ArcCurve:()=>Bc,CatmullRomCurve3:()=>Os,CubicBezierCurve:()=>zc,CubicBezierCurve3:()=>kc,EllipseCurve:()=>Fs,LineCurve:()=>Gc,LineCurve3:()=>Hc,QuadraticBezierCurve:()=>Vc,QuadraticBezierCurve3:()=>Bs,SplineCurve:()=>Wc});var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-s,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(o-1);let h=i[r],f=i[r+1]-h,u=(s-h)/f;return(r+u)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let s=this.getPoint(r),a=this.getPoint(o),l=t||(s.isVector2?new ce:new b);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new b,r=[],o=[],s=[],a=new b,l=new st;for(let u=0;u<=e;u++){let _=u/e;r[u]=this.getTangentAt(_,new b)}o[0]=new b,s[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let u=1;u<=e;u++){if(o[u]=o[u-1].clone(),s[u]=s[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ot(r[u-1].dot(r[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(a,_))}s[u].crossVectors(r[u],o[u])}if(t===!0){let u=Math.acos(ot(o[0].dot(o[e]),-1,1));u/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(u=-u);for(let _=1;_<=e;_++)o[_].applyMatrix4(l.makeRotationAxis(r[_],u*_)),s[_].crossVectors(r[_],o[_])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};var Fs=class extends Ui{constructor(e=0,t=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let i=t,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*p+this.aX,c=f*p+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Bc=class extends Fs{constructor(e,t,i,r,o,s){super(e,t,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let n=0,e=0,t=0,i=0;function r(o,s,a,l){n=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){r(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,h,p){let f=(s-o)/c-(a-o)/(c+h)+(a-s)/h,u=(a-s)/h-(l-s)/(h+p)+(l-a)/p;f*=h,u*=h,r(s,a,f,u)},calc:function(o){let s=o*o,a=s*o;return n+e*o+t*s+i*a}}}var gd=new b,xd=new b,uu=new pu,fu=new pu,du=new pu,Os=class extends Ui{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new b){let i=t,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%o]:(xd.subVectors(r[0],r[1]).add(r[0]),c=xd);let p=r[a%o],f=r[(a+1)%o];if(this.closed||a+2<o?h=r[(a+2)%o]:(gd.subVectors(r[o-1],r[o-2]).add(r[o-1]),h=gd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),u),T=Math.pow(p.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);T<1e-4&&(T=1),_<1e-4&&(_=T),m<1e-4&&(m=T),uu.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,_,T,m),fu.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,_,T,m),du.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,_,T,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),fu.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),du.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return i.set(uu.calc(l),fu.calc(l),du.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new b().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mu(n,e,t,i,r){let o=(i-e)*.5,s=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*n+t}function Mx(n,e){let t=1-n;return t*t*e}function Sx(n,e){return 2*(1-n)*n*e}function yx(n,e){return n*n*e}function Io(n,e,t,i){return Mx(n,e)+Sx(n,t)+yx(n,i)}function bx(n,e){let t=1-n;return t*t*t*e}function Ex(n,e){let t=1-n;return 3*t*t*n*e}function Tx(n,e){return 3*(1-n)*n*n*e}function wx(n,e){return n*n*n*e}function No(n,e,t,i,r){return bx(n,e)+Ex(n,t)+Tx(n,i)+wx(n,r)}var zc=class extends Ui{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(No(e,r.x,o.x,s.x,a.x),No(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var kc=class extends Ui{constructor(e=new b,t=new b,i=new b,r=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new b){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(No(e,r.x,o.x,s.x,a.x),No(e,r.y,o.y,s.y,a.y),No(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Gc=class extends Ui{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Hc=class extends Ui{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Vc=class extends Ui{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Io(e,r.x,o.x,s.x),Io(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Bs=class extends Ui{constructor(e=new b,t=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new b){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Io(e,r.x,o.x,s.x),Io(e,r.y,o.y,s.y),Io(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Wc=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(mu(a,l.x,c.x,h.x,p.x),mu(a,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this}};var zs=class n extends Mt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);let o=[],s=[],a=[],l=[],c=[],h=1/t,p=new b,f=new ce,u=new b,_=new b,T=new b,m=0,d=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,u.x=d*1,u.y=-m,u.z=d*0,T.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,u.x=d*1,u.y=-m,u.z=d*0,_.copy(u),u.x+=T.x,u.y+=T.y,u.z+=T.z,u.normalize(),l.push(u.x,u.y,u.z),T.copy(_)}for(let E=0;E<=t;E++){let D=i+E*h*r,A=Math.sin(D),I=Math.cos(D);for(let P=0;P<=e.length-1;P++){p.x=e[P].x*A,p.y=e[P].y,p.z=e[P].x*I,s.push(p.x,p.y,p.z),f.x=E/t,f.y=P/(e.length-1),a.push(f.x,f.y);let x=l[3*P+0]*A,w=l[3*P+1],k=l[3*P+0]*I;c.push(x,w,k)}}for(let E=0;E<t;E++)for(let D=0;D<e.length-1;D++){let A=D+E*e.length,I=A,P=A+e.length,x=A+e.length+1,w=A+1;o.push(I,P,w),o.push(x,w,P)}this.setIndex(o),this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var fr=class n extends Mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,p=e/a,f=t/l,u=[],_=[],T=[],m=[];for(let d=0;d<h;d++){let E=d*f-s;for(let D=0;D<c;D++){let A=D*p-o;_.push(A,-E,0),T.push(0,0,1),m.push(D/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<a;E++){let D=E+c*d,A=E+c*(d+1),I=E+1+c*(d+1),P=E+1+c*d;u.push(D,A,P),u.push(A,I,P)}this.setIndex(u),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(T,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nr=class n extends Mt{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,h=[],p=new b,f=new b,u=[],_=[],T=[],m=[];for(let d=0;d<=i;d++){let E=[],D=d/i,A=s+D*a,I=e*Math.cos(A),P=Math.sqrt(e*e-I*I),x=0;d===0&&s===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let k=w/t,F=r+k*o;p.x=-P*Math.cos(F),p.y=I,p.z=P*Math.sin(F),_.push(p.x,p.y,p.z),f.copy(p).normalize(),T.push(f.x,f.y,f.z),m.push(k+x,1-D),E.push(c++)}h.push(E)}for(let d=0;d<i;d++)for(let E=0;E<t;E++){let D=h[d][E+1],A=h[d][E],I=h[d+1][E],P=h[d+1][E+1];(d!==0||s>0)&&u.push(D,A,P),(d!==i-1||l<Math.PI)&&u.push(A,I,P)}this.setIndex(u),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(T,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xc=class n extends Mt{constructor(e=new Bs(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new b,l=new b,c=new ce,h=new b,p=[],f=[],u=[],_=[];T(),this.setIndex(_),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(u,2));function T(){for(let D=0;D<t;D++)m(D);m(o===!1?t:0),E(),d()}function m(D){h=e.getPointAt(D/t,h);let A=s.normals[D],I=s.binormals[D];for(let P=0;P<=r;P++){let x=P/r*Math.PI*2,w=Math.sin(x),k=-Math.cos(x);l.x=k*A.x+w*I.x,l.y=k*A.y+w*I.y,l.z=k*A.z+w*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,p.push(a.x,a.y,a.z)}}function d(){for(let D=1;D<=t;D++)for(let A=1;A<=r;A++){let I=(r+1)*(D-1)+(A-1),P=(r+1)*D+(A-1),x=(r+1)*D+A,w=(r+1)*(D-1)+A;_.push(I,P,w),_.push(P,x,w)}}function E(){for(let D=0;D<=t;D++)for(let A=0;A<=r;A++)c.x=D/t,c.y=A/r,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new gu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(_d(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(_d(r[0])){let o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[t][i]=o}else e[t][i]=r.slice();else e[t][i]=r}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Ur(n[t]);for(let r in i)e[r]=i[r]}return e}function _d(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Sr={clone:Ur,merge:dn};var Md=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Sd=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var jt=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new b().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new st().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Uo=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var to=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yc=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Zc=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var io=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var fl=class extends io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var xu=new st,yd=new b,bd=new b,ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,s=r?r.z/o.x:1,a=r?r.w/o.y:1,l=r?r.x/o.x:0,c=r?r.y/o.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Kc=new b,$c=new hn,yr=new b,Gs=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kc,$c,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,$c,yr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Kc,$c,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,$c,yr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var no=new b,Ed=new ce,Td=new ce,Fi=class extends Gs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){no.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(no.x,no.y).multiplyScalar(-e/no.z),no.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(no.x,no.y).multiplyScalar(-e/no.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Td),t.subVectors(Td,Ed)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jc=class extends ks{constructor(){super(new Fi(90,1,.5,500)),this.isPointLightShadow=!0}};var Hs=class extends io{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}};var Fr=class extends Gs{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qc=class extends ks{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Vs=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=-90,Xs=1,Fo=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fi(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let o=new Fi(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let s=new Fi(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let a=new Fi(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let l=new Fi(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new Fi(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===rn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,u),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}};var jc=class extends Fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ax.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ax(){this._document.hidden===!1&&this.reset()}var wd=new st,pl=class{constructor(e,t,i=0,r=1/0){this.ray=new zn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(e,t=!0,i=[]){return _u(e,this,i,t),i.sort(Ad),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)_u(e[r],this,i,t);return i.sort(Ad),i}};function Ad(n,e){return n.distance-e.distance}function _u(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let s=0,a=o.length;s<a;s++)_u(o[s],e,t,!0)}}var qs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ml=class extends $i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function vu(n,e,t,i){let r=Rx(i);switch(t){case Xl:return n*e;case Jo:return n*e/r.components*r.byteLength;case Qo:return n*e/r.components*r.byteLength;case Fn:return n*e*2/r.components*r.byteLength;case jo:return n*e*2/r.components*r.byteLength;case ql:return n*e*3/r.components*r.byteLength;case ln:return n*e*4/r.components*r.byteLength;case es:return n*e*4/r.components*r.byteLength;case ts:case is:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ns:case rs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xa:case va:return Math.max(n,16)*Math.max(e,8)/4;case ga:case _a:return Math.max(n,8)*Math.max(e,8)/2;case Ma:case Sa:case ba:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ya:case Mo:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Da:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Na:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ka:case Ga:case Ha:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Va:case Wa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case Xa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rx(n){switch(n){case Ri:case Gl:return{byteLength:1,components:1};case Ar:case Hl:case hi:return{byteLength:2,components:1};case Ko:case $o:return{byteLength:2,components:4};case Zi:case Zo:case Gi:return{byteLength:4,components:1};case Vl:case Wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function eh(){let n=null,e=!1,t=null,i=null;function r(o,s){i=n.requestAnimationFrame(r),t(o,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Rd(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((u,_)=>u.start-_.start);let f=0;for(let u=1;u<p.length;u++){let _=p[f],T=p[u];T.start<=_.start+_.count+1?_.count=Math.max(_.count,T.start+T.count-_.start):(++f,p[f]=T)}p.length=f+1;for(let u=0,_=p.length;u<_;u++){let T=p[u];n.bufferSubData(c,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var Cd=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Pd=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var Ld=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Dd=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Id=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Nd=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Ud=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

	#endif

#endif
`;var Fd=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Od=`
#ifdef USE_BATCHING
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

#endif
`;var Bd=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var zd=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var kd=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Gd=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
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

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var Hd=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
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

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var Vd=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var Wd=`
#if NUM_CLIPPING_PLANES > 0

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

#endif
`;var Xd=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var qd=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var Yd=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Zd=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var Kd=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var $d=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var Jd=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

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

#endif
`;var Qd=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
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

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var jd=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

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

#endif
`;var ep=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var tp=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var ip=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var np=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var rp=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var op=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var sp=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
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

#endif
`;var ap=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`;var lp=`
#ifdef USE_ENVMAP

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

#endif
`;var cp=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var hp=`
#ifdef USE_ENVMAP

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

#endif
`;var up=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var fp=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var dp=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var pp=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var mp=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var gp=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var xp=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var _p=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var vp=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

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

#endif

#include <lightprobes_pars_fragment>
`;var Mp=`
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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

		#ifdef USE_RETROREFLECTION

			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

				#ifdef ENVMAP_TYPE_PMREM

				  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

					return getIBLRetroRadiance( viewDir, bentNormal, roughness );

				#else

					return vec3( 0.0 );

				#endif

			}

		#endif

	#endif

#endif
`;var Sp=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var yp=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var bp=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Ep=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var Tp=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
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

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var wp=`

uniform sampler2D dfgLUT;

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

// temporary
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

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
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

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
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

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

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
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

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

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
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

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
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

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

		#ifdef USE_CLEARCOAT

			vec3 Ncc = geometryClearcoatNormal;

			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );

			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );

			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);

			// LTC Fresnel Approximation for clearcoat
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

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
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

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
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

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;

 	#endif

	// Both indirect specular and indirect diffuse light accumulate here
	// Compute multiscattering separately for dielectric and metallic, then mix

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

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// Diffuse energy conservation uses dielectric path
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );

	#else

		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );

	#endif

	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;

	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;

	#endif

	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var Ap=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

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

		// Sample the last grid whose cells contain the fragment.

		int probeGrid = - 1;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;

		}
		#pragma unroll_loop_end

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;var Rp=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )

		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )

			iblIrradiance += getIBLIrradiance( geometryNormal );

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

#endif
`;var Cp=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Pp=`
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;

	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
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

#endif
`;var Lp=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Dp=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Ip=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Np=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var Up=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Fp=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Op=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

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

#endif
`;var Bp=`
#if defined( USE_POINTS_UV )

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

#endif
`;var zp=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var kp=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Gp=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Hp=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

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

#endif
`;var Vp=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Wp=`
#ifdef USE_MORPHTARGETS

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

#endif
`;var Xp=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var qp=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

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

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var Yp=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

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

#endif
`;var Zp=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Kp=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var $p=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`;var Jp=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var Qp=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var jp=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var em=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var tm=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var im=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var nm=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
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
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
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

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`;var rm=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var om=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var sm=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var am=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var lm=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var cm=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var hm=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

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

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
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

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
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

				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;

				float mean = distribution.x;
				float variance = distribution.y * distribution.y;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					float hard_shadow = step( mean, shadowCoord.z );

				#else

					float hard_shadow = step( shadowCoord.z, mean );

				#endif
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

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

				float depth = texture2D( shadowMap, shadowCoord.xy ).r;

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

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
			vec3 bd3D = normalize( lightToPosition );

			float depth = textureCube( shadowMap, bd3D ).r;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				depth = 1.0 - depth;

			#endif

			shadow = step( dp, depth );

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#endif

	#endif

#endif
`;var um=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var fm=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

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

#endif


`;var dm=`
float getShadowMask() {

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var pm=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var mm=`
#ifdef USE_SKINNING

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

#endif
`;var gm=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var xm=`
#ifdef USE_SKINNING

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

#endif
`;var _m=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var vm=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Mm=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Sm=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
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

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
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

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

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

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var ym=`
#ifdef USE_TRANSMISSION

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

#endif
`;var bm=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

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

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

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

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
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

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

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

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var Em=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Tm=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var wm=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Am=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var Rm=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Cm=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Pm=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Lm=`

uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <envmap_common_pars_fragment>

void main() {

	#ifdef ENVMAP_TYPE_PMREM

		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );

	#else

		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Dm=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Im=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Nm=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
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

}
`,Um=`
#if DEPTH_PACKING == 3200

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

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var Fm=`
#define DISTANCE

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

}
`,Om=`
#define DISTANCE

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
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`;var Bm=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,zm=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var km=`
uniform float scale;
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

}
`,Gm=`
uniform vec3 diffuse;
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

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Hm=`
#include <common>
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

}
`,Vm=`
uniform vec3 diffuse;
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

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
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

}
`;var Wm=`
#define LAMBERT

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

}
`,Xm=`
#define LAMBERT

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

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var qm=`
#define MATCAP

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

}
`,Ym=`
#define MATCAP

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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Zm=`
#define NORMAL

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

}
`,Km=`
#define NORMAL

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

}
`;var $m=`
#define PHONG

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

}
`,Jm=`
#define PHONG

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

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Qm=`
#define STANDARD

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
}
`,jm=`
#define STANDARD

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

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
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

}
`;var eg=`
#define TOON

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

}
`,tg=`
#define TOON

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

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ig=`
uniform float size;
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

}
`,ng=`
uniform vec3 diffuse;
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

}
`;var rg=`
#include <common>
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

}
`,og=`
uniform vec3 color;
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

}
`;var sg=`
uniform float rotation;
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

}
`,ag=`
uniform vec3 diffuse;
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

}
`;var St={alphahash_fragment:Cd,alphahash_pars_fragment:Pd,alphamap_fragment:Ld,alphamap_pars_fragment:Dd,alphatest_fragment:Id,alphatest_pars_fragment:Nd,aomap_fragment:Ud,aomap_pars_fragment:Fd,batching_pars_vertex:Od,batching_vertex:Bd,begin_vertex:zd,beginnormal_vertex:kd,bsdfs:Gd,iridescence_fragment:Hd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:Zd,color_pars_fragment:Kd,color_pars_vertex:$d,color_vertex:Jd,common:Qd,defaultnormal_vertex:jd,displacementmap_pars_vertex:ep,displacementmap_vertex:tp,emissivemap_fragment:ip,emissivemap_pars_fragment:np,colorspace_fragment:rp,colorspace_pars_fragment:op,envmap_fragment:sp,envmap_common_pars_fragment:ap,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:Mp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:fp,fog_fragment:dp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:vp,lights_toon_fragment:Sp,lights_toon_pars_fragment:yp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Tp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:Pp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Gp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:Kp,normal_vertex:$p,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:im,packing:nm,premultiplied_alpha_fragment:rm,project_vertex:om,dithering_fragment:sm,dithering_pars_fragment:am,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:fm,shadowmask_pars_fragment:dm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:ym,transmission_pars_fragment:bm,uv_pars_fragment:Em,uv_pars_vertex:Tm,uv_vertex:wm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Pm,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Im,depth_vert:Nm,depth_frag:Um,distance_vert:Fm,distance_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:km,linedashed_frag:Gm,meshbasic_vert:Hm,meshbasic_frag:Vm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:Km,meshphong_vert:$m,meshphong_frag:Jm,meshphysical_vert:Qm,meshphysical_frag:jm,meshtoon_vert:eg,meshtoon_frag:tg,points_vert:ig,points_frag:ng,shadow_vert:rg,shadow_frag:og,sprite_vert:sg,sprite_frag:ag};var Ue={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}};var ir={basic:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:dn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:dn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:dn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:dn([Ue.points,Ue.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:dn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:dn([Ue.common,Ue.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:dn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:dn([Ue.sprite,Ue.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:dn([Ue.common,Ue.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:dn([Ue.lights,Ue.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};ir.physical={uniforms:dn([ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var th={r:0,b:0,g:0},qx=new st,lg=new Qe;lg.set(-1,0,0,0,1,0,0,0,1);function cg(n,e,t,i,r,o){let s=new xe(0),a=r===!0?0:1,l,c,h=null,p=0,f=null;function u(E){let D=E.isScene===!0?E.background:null;if(D&&D.isTexture){let A=E.backgroundBlurriness>0;D=e.get(D,A)}return D}function _(E){let D=!1,A=u(E);A===null?m(s,a):A&&A.isColor&&(m(A,1),D=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(E,D){let A=u(D);A&&A.isCubeTexture?(c===void 0&&(c=new lt(new Sn(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Ur(ir.backgroundCube.uniforms),vertexShader:ir.backgroundCube.vertexShader,fragmentShader:ir.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,P,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(D.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lg),c.material.toneMapped=ft.getTransfer(A.colorSpace)!==Nt,(h!==A||p!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,p=A.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new lt(new fr(2,2),new jt({name:"BackgroundMaterial",uniforms:Ur(ir.background.uniforms),vertexShader:ir.background.vertexShader,fragmentShader:ir.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=ft.getTransfer(A.colorSpace)!==Nt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||p!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=A,p=A.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,D){E.getRGB(th,qc(n)),t.buffers.color.setClear(th.r,th.g,th.b,D,o)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,D=1){s.set(E),a=D,m(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(s,a)},render:_,addToRenderList:T,dispose:d}}function hg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),o=r,s=!1;function a(H,X,ee,O,te){let re=!1,J=p(H,O,ee,X);o!==J&&(o=J,c(o.object)),re=u(H,O,ee,te),re&&_(H,O,ee,te),te!==null&&e.update(te,n.ELEMENT_ARRAY_BUFFER),(re||s)&&(s=!1,A(H,X,ee,O),te!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function p(H,X,ee,O){let te=O.wireframe===!0,re=i[X.id];re===void 0&&(re={},i[X.id]=re);let J=H.isInstancedMesh===!0?H.id:0,de=re[J];de===void 0&&(de={},re[J]=de);let N=de[ee.id];N===void 0&&(N={},de[ee.id]=N);let ae=N[te];return ae===void 0&&(ae=f(l()),N[te]=ae),ae}function f(H){let X=[],ee=[],O=[];for(let te=0;te<t;te++)X[te]=0,ee[te]=0,O[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:ee,attributeDivisors:O,object:H,attributes:{},index:null}}function u(H,X,ee,O){let te=o.attributes,re=X.attributes,J=0,de=ee.getAttributes();for(let N in de)if(de[N].location>=0){let V=te[N],Ye=re[N];if(Ye===void 0&&(N==="instanceMatrix"&&H.instanceMatrix&&(Ye=H.instanceMatrix),N==="instanceColor"&&H.instanceColor&&(Ye=H.instanceColor)),V===void 0||V.attribute!==Ye||Ye&&V.data!==Ye.data)return!0;J++}return o.attributesNum!==J||o.index!==O}function _(H,X,ee,O){let te={},re=X.attributes,J=0,de=ee.getAttributes();for(let N in de)if(de[N].location>=0){let V=re[N];V===void 0&&(N==="instanceMatrix"&&H.instanceMatrix&&(V=H.instanceMatrix),N==="instanceColor"&&H.instanceColor&&(V=H.instanceColor));let Ye={};Ye.attribute=V,V&&V.data&&(Ye.data=V.data),te[N]=Ye,J++}o.attributes=te,o.attributesNum=J,o.index=O}function T(){let H=o.newAttributes;for(let X=0,ee=H.length;X<ee;X++)H[X]=0}function m(H){d(H,0)}function d(H,X){let ee=o.newAttributes,O=o.enabledAttributes,te=o.attributeDivisors;ee[H]=1,O[H]===0&&(n.enableVertexAttribArray(H),O[H]=1),te[H]!==X&&(n.vertexAttribDivisor(H,X),te[H]=X)}function E(){let H=o.newAttributes,X=o.enabledAttributes;for(let ee=0,O=X.length;ee<O;ee++)X[ee]!==H[ee]&&(n.disableVertexAttribArray(ee),X[ee]=0)}function D(H,X,ee,O,te,re,J){J===!0?n.vertexAttribIPointer(H,X,ee,te,re):n.vertexAttribPointer(H,X,ee,O,te,re)}function A(H,X,ee,O){T();let te=O.attributes,re=ee.getAttributes(),J=X.defaultAttributeValues;for(let de in re){let N=re[de];if(N.location>=0){let ae=te[de];if(ae===void 0&&(de==="instanceMatrix"&&H.instanceMatrix&&(ae=H.instanceMatrix),de==="instanceColor"&&H.instanceColor&&(ae=H.instanceColor)),ae!==void 0){let V=ae.normalized,Ye=ae.itemSize,je=e.get(ae);if(je===void 0)continue;let j=je.buffer,Ee=je.type,Ge=je.bytesPerElement,et=Ee===n.INT||Ee===n.UNSIGNED_INT||ae.gpuType===Zo;if(ae.isInterleavedBufferAttribute){let De=ae.data,gt=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Si=ae.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let rt=0;rt<N.locationSize;rt++)d(N.location+rt,De.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let rt=0;rt<N.locationSize;rt++)m(N.location+rt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let rt=0;rt<N.locationSize;rt++)D(N.location+rt,Ye/N.locationSize,Ee,V,gt*Ge,(Si+Ye/N.locationSize*rt)*Ge,et)}else{if(ae.isInstancedBufferAttribute){for(let De=0;De<N.locationSize;De++)d(N.location+De,ae.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<N.locationSize;De++)m(N.location+De);n.bindBuffer(n.ARRAY_BUFFER,j);for(let De=0;De<N.locationSize;De++)D(N.location+De,Ye/N.locationSize,Ee,V,Ye*Ge,Ye/N.locationSize*De*Ge,et)}}else if(J!==void 0){let V=J[de];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(N.location,V);break;case 3:n.vertexAttrib3fv(N.location,V);break;case 4:n.vertexAttrib4fv(N.location,V);break;default:n.vertexAttrib1fv(N.location,V)}}}}E()}function I(){k();for(let H in i){let X=i[H];for(let ee in X){let O=X[ee];for(let te in O){let re=O[te];for(let J in re)h(re[J].object),delete re[J];delete O[te]}}delete i[H]}}function P(H){if(i[H.id]===void 0)return;let X=i[H.id];for(let ee in X){let O=X[ee];for(let te in O){let re=O[te];for(let J in re)h(re[J].object),delete re[J];delete O[te]}}delete i[H.id]}function x(H){for(let X in i){let ee=i[X];for(let O in ee){let te=ee[O];if(te[H.id]===void 0)continue;let re=te[H.id];for(let J in re)h(re[J].object),delete re[J];delete te[H.id]}}}function w(H){for(let X in i){let ee=i[X],O=H.isInstancedMesh===!0?H.id:0,te=ee[O];if(te!==void 0){for(let re in te){let J=te[re];for(let de in J)h(J[de].object),delete J[de];delete te[re]}delete ee[O],Object.keys(ee).length===0&&delete i[X]}}}function k(){F(),s=!0,o!==r&&(o=r,c(o.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:k,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:m,disableUnusedAttributes:E}}function ug(n,e,t){let i;function r(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function fg(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==ln&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ri&&x!==Gi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:D,maxFragmentUniforms:A,maxSamples:I,samples:P}}function dg(n){let e=this,t=null,i=0,r=!1,o=!1,s=new fn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||r;return r=f,i=p.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,u){let _=p.clippingPlanes,T=p.clipIntersection,m=p.clipShadows,d=n.get(p);if(!r||_===null||_.length===0||o&&!m)o?h(null):c();else{let E=o?0:i,D=E*4,A=d.clippingState||null;l.value=A,A=h(_,f,D,u);for(let I=0;I!==D;++I)A[I]=t[I];d.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,u,_){let T=p!==null?p.length:0,m=null;if(T!==0){if(m=l.value,_!==!0||m===null){let d=u+T*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let D=0,A=u;D!==T;++D,A+=4)s.copy(p[D]).applyMatrix4(E,a),s.normal.toArray(m,A),m[A+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,m}}var ro=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ls(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sn(5,5,5),o=new jt({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mi,blending:$n});o.uniforms.tEquirect.value=t;let s=new lt(r,o),a=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Di),new Fo(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var pg=256,Yx=3,Zx=20,_g=256,vg=16,Kx=3,$x=new b,Jx=new xe,gl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new lt(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,o={}){let{size:s=256,position:a=$x}=o,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(Jx));let m=new Fo(i,r,h);return m.position.copy(a),m.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=_,e.background=T,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pg,Fh(e))}_fromTexture(e,t){e.mapping===Mr||e.mapping===Xr?this._setSize(e.image.length===0?pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mg(e,!1,!1),i=Math.log2(e)-Yx;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Mr||e.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qx(),this._integrationMaterial=jx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/vg);for(let s=0;s<=i;s++){let a=n.lodToRoughness(s,i);if(s>i-Kx)o.roughness.value=a,this._renderCube(e,s,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(_g*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e_());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(o,0,i)}};function mg(n,e,t){return new ro(n,{minFilter:Nn,generateMipmaps:e,type:hi,colorSpace:yo,depthBuffer:t})}function xl(n,e,t){return new jt({name:n,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:mi,blending:$n,depthTest:!1,depthWrite:!1})}function Qx(){return xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_g}u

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
	`)}function jx(){return xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vg}},`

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
	`)}function e_(){return xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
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
	`)}function gg(){return xl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xg(){return xl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mg(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,u=!1){return f==null?null:u?s(f):o(f)}function o(f){if(f&&f.isTexture){let u=f.mapping;if(u===Bl||u===zl)if(e.has(f)){let _=e.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new ro(_.height);return T.fromEquirectangularTexture(n,f),e.set(f,T),f.addEventListener("dispose",c),a(T.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,_=u===Bl||u===zl,T=u===Mr||u===Xr;if(_||T){let m=t.get(f),d=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new gl(n)),m=_?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let E=f.image;return _&&E&&E.height>0||T&&E&&l(E)?(i===null&&(i=new gl(n)),m=_?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Bl?f.mapping=Mr:u===zl&&(f.mapping=Xr),f}function l(f){let u=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&u++;return u===_}function c(f){let u=f.target;u.removeEventListener("dispose",c);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Sg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Eo("WebGLRenderer: "+i+" extension not supported."),r}}}function yg(n,e,t,i){let r={},o=new WeakMap,s=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete r[_.id],s.unregister(_);let T=o.get(_);T&&(e.remove(T),o.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,T){return r[T.id]!==void 0||(T.addEventListener("dispose",a),r[T.id]=new WeakRef(T),s.register(T,T.id,T),t.memory.geometries++),T}function h(_){let T=_.attributes;for(let m in T)e.update(T[m],n.ARRAY_BUFFER)}function p(_){let T=_.index,m=_.attributes.position,d=0;if(m===void 0)return;let E=T!==null?T.array.length:m.array.length/3-1,D=m.count>=65535?ys:Ss,A=new D(Math.ceil(E/3)*6,1),I=A.array;if(T!==null){let x=T.array;d=T.version;for(let w=0,k=0;w<E;w+=3){let F=x[w+0],H=x[w+1],X=x[w+2];I[k++]=F,I[k++]=H,I[k++]=H,I[k++]=X,I[k++]=X,I[k++]=F}}else{d=m.version;for(let x=0,w=0;x<E;x+=3){let k=x+0,F=x+1,H=x+2;I[w++]=k,I[w++]=F,I[w++]=F,I[w++]=H,I[w++]=H,I[w++]=k}}A.version=d;let P=o.get(_);P&&e.remove(P),o.set(_,A)}function f(_){let T=o.get(_);if(T){let m=_.index;m!==null&&T.version<m.version&&p(_)}else p(_);return o.get(_)}function u(){for(let _ in r){let T=r[_].deref();T!==void 0&&l(T)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function bg(n,e,t){let i;function r(p){i=p}let o,s;function a(p){o=p.type,s=p.bytesPerElement}function l(p,f){n.drawElements(i,f,o,p*s),t.update(f,i,1)}function c(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,o,p*s,u),t.update(f,i,u))}function h(p,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,p,0,u);let T=0;for(let m=0;m<u;m++)T+=f[m];t.update(T,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Eg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:Et("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Tg(n,e,t){let i=new WeakMap,r=new Vt;function o(s,a,l){let c=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let k=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],D=0;u===!0&&(D=1),_===!0&&(D=2),T===!0&&(D=3);let A=a.attributes.position.count*D,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let P=new Float32Array(A*I*4*p),x=new us(P,A,I,p);x.type=Gi,x.needsUpdate=!0;let w=D*4;for(let F=0;F<p;F++){let H=m[F],X=d[F],ee=E[F],O=A*I*4*F;for(let te=0;te<H.count;te++){let re=te*w;u===!0&&(r.fromBufferAttribute(H,te),P[O+re+0]=r.x,P[O+re+1]=r.y,P[O+re+2]=r.z,P[O+re+3]=0),_===!0&&(r.fromBufferAttribute(X,te),P[O+re+4]=r.x,P[O+re+5]=r.y,P[O+re+6]=r.z,P[O+re+7]=0),T===!0&&(r.fromBufferAttribute(ee,te),P[O+re+8]=r.x,P[O+re+9]=r.y,P[O+re+10]=r.z,P[O+re+11]=ee.itemSize===4?r.w:1)}}f={count:p,texture:x,size:new ce(A,I)},i.set(a,f),a.addEventListener("dispose",k)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let T=0;T<c.length;T++)u+=c[T];let _=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function wg(n,e,t,i,r){let o=new WeakMap;function s(c){let h=r.render.frame,p=c.geometry,f=e.get(c,p);if(o.get(f)!==h&&(e.update(f),o.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;o.get(u)!==h&&(u.update(),o.set(u,h))}return f}function a(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var t_={[Ho]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Wo]:"CINEON_TONE_MAPPING",[Wr]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function Ag(n,e,t,i,r,o){let s=new ui(e,t,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Mt;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let p=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(h,p),u=new Fr(-1,1,1,-1,0,1),_=null,T=null,m=!1,d,E=null,D=[],A=!1;this.setSize=function(I,P){s.setSize(I,P),a!==null&&a.setSize(I,P),l!==null&&l.setSize(I,P);for(let x=0;x<D.length;x++){let w=D[x];w.setSize&&w.setSize(I,P)}},this.setEffects=function(I){D=I,A=D.length>0&&D[0].isRenderPass===!0;let P=s.width,x=s.height;D.length>0&&a===null&&(a=new ui(P,x,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(P,x,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&D.some(k=>k.needsDepthTexture===!0);w!==(s.depthTexture!==null)&&(w===!0&&c===null&&(c=new kn(P,x),o===!0&&(c.format=Un,c.type=sr)),s.dispose(),s.depthTexture=w?c:null,s.resolveDepthBuffer=w,s.storeMultisampledDepthBuffer=w);for(let k=0;k<D.length;k++){let F=D[k];F.setSize&&F.setSize(P,x),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(I,P){if(m||I.toneMapping===In&&D.length===0)return!1;if(E=P,P!==null){let x=P.width,w=P.height;(s.width!==x||s.height!==w)&&this.setSize(x,w)}return A===!1&&I.setRenderTarget(s),d=I.toneMapping,I.toneMapping=In,!0},this.hasRenderPass=function(){return A},this.end=function(I,P){I.toneMapping=d,m=!0;let x=s,w=a;for(let k=0;k<D.length;k++){let F=D[k];F.enabled!==!1&&(F.render(I,w,x,P),F.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(_!==I.outputColorSpace||T!==I.toneMapping){_=I.outputColorSpace,T=I.toneMapping,p.defines={},ft.getTransfer(_)===Nt&&(p.defines.SRGB_TRANSFER="");let k=t_[T];k&&(p.defines[k]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,I.setRenderTarget(E),I.render(f,u),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Ng=new Mi,Ug=new kn(1,1),Fg=new Is(1),Og=new us,Bg=new tc,zg=new Ls,Rg=[],Cg=[],Pg=new Float32Array(16),Lg=new Float32Array(9),Dg=new Float32Array(4);function Ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=Rg[r];if(o===void 0&&(o=new Float32Array(r),Rg[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Hi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ih(n,e){let t=Cg[e];t===void 0&&(t=new Int32Array(e),Cg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function i_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hi(t,e))return;n.uniform2fv(this.addr,e),Vi(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hi(t,e))return;n.uniform3fv(this.addr,e),Vi(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hi(t,e))return;n.uniform4fv(this.addr,e),Vi(t,e)}}function s_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vi(t,e)}else{if(Hi(t,i))return;Dg.set(i),n.uniformMatrix2fv(this.addr,!1,Dg),Vi(t,i)}}function a_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vi(t,e)}else{if(Hi(t,i))return;Lg.set(i),n.uniformMatrix3fv(this.addr,!1,Lg),Vi(t,i)}}function l_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vi(t,e)}else{if(Hi(t,i))return;Pg.set(i),n.uniformMatrix4fv(this.addr,!1,Pg),Vi(t,i)}}function c_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hi(t,e))return;n.uniform2iv(this.addr,e),Vi(t,e)}}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hi(t,e))return;n.uniform3iv(this.addr,e),Vi(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hi(t,e))return;n.uniform4iv(this.addr,e),Vi(t,e)}}function d_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hi(t,e))return;n.uniform2uiv(this.addr,e),Vi(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hi(t,e))return;n.uniform3uiv(this.addr,e),Vi(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hi(t,e))return;n.uniform4uiv(this.addr,e),Vi(t,e)}}function nh(n){return n.version===0&&(n.compareFunction=$l,n.needsUpdate=!0),n}function x_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=nh(Ug):o=Ng,t.setTexture2D(e||o,r)}function __(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Bg,r)}function v_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nh(Fg):o=zg,t.setTextureCube(e||o,r)}function M_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Og,r)}function S_(n){switch(n){case 5126:return i_;case 35664:return n_;case 35665:return r_;case 35666:return o_;case 35674:return s_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return M_}}function y_(n,e){n.uniform1fv(this.addr,e)}function b_(n,e){let t=Ys(e,this.size,2);n.uniform2fv(this.addr,t)}function E_(n,e){let t=Ys(e,this.size,3);n.uniform3fv(this.addr,t)}function T_(n,e){let t=Ys(e,this.size,4);n.uniform4fv(this.addr,t)}function w_(n,e){let t=Ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function A_(n,e){let t=Ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function R_(n,e){let t=Ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function C_(n,e){n.uniform1iv(this.addr,e)}function P_(n,e){n.uniform2iv(this.addr,e)}function L_(n,e){n.uniform3iv(this.addr,e)}function D_(n,e){n.uniform4iv(this.addr,e)}function I_(n,e){n.uniform1uiv(this.addr,e)}function N_(n,e){n.uniform2uiv(this.addr,e)}function U_(n,e){n.uniform3uiv(this.addr,e)}function F_(n,e){n.uniform4uiv(this.addr,e)}function O_(n,e,t){let i=this.cache,r=e.length,o=ih(t,r);Hi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));let s;this.type===n.SAMPLER_2D_SHADOW?s=nh(Ug):s=Ng;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||s,o[a])}function B_(n,e,t){let i=this.cache,r=e.length,o=ih(t,r);Hi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Bg,o[s])}function z_(n,e,t){let i=this.cache,r=e.length,o=ih(t,r);Hi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=nh(Fg):s=zg;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||s,o[a])}function k_(n,e,t){let i=this.cache,r=e.length,o=ih(t,r);Hi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Og,o[s])}function G_(n){switch(n){case 5126:return y_;case 35664:return b_;case 35665:return E_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return I_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S_(t.type)}},bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},Su=/(\w+)(\])?(\[|\.)?/g;function Ig(n,e){n.seq.push(e),n.map[e.id]=e}function H_(n,e,t){let i=n.name,r=i.length;for(Su.lastIndex=0;;){let o=Su.exec(i),s=Su.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){Ig(t,c===void 0?new yu(a,n,e):new bu(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new Eu(a),Ig(t,p)),t=p}}}var oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),l=e.getUniformLocation(t,a.name);H_(a,l,this)}let r=[],o=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Tu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var V_=37297,W_=0;function X_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var kg=new Qe;function q_(n){ft._getMatrix(kg,ft.workingColorSpace,n);let e=`mat3( ${kg.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case bo:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+X_(n.getShaderSource(e),a)}else return o}function Y_(n,e){let t=q_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z_={[Ho]:"Linear",[Vo]:"Reinhard",[Wo]:"Cineon",[Wr]:"ACESFilmic",[qo]:"AgX",[Yo]:"Neutral",[Xo]:"Custom"};function K_(n,e){let t=Z_[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new b;function $_(){ft.getLuminanceCoefficients(rh);let n=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function Q_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function j_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function _l(n){return n!==""}function Hg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(ev,tv)}function tv(n,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wu(t)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wg(n){return n.replace(iv,nv)}function nv(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Xg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var rv={[Go]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function ov(n){return rv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sv={[Xr]:"ENVMAP_MODE_REFRACTION"};function av(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lv={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function cv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lv[n.combine]||"ENVMAP_BLENDING_NONE"}function qg(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=ov(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=av(t),p=cv(t),f=J_(t),u=Q_(o),_=r.createProgram(),T,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(_l).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(_l).join(`
`),m.length>0&&(m+=`
`)):(T=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),m=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?St.tonemapping_pars_fragment:"",t.toneMapping!==In?K_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_l).join(`
`)),s=wu(s),s=Hg(s,t),s=Vg(s,t),a=wu(a),a=Hg(a,t),a=Vg(a,t),s=Wg(s),a=Wg(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=d+T+s,D=d+m+a,A=Tu(r,r.VERTEX_SHADER,E),I=Tu(r,r.FRAGMENT_SHADER,D);r.attachShader(_,A),r.attachShader(_,I),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function P(F){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(_)||"",X=r.getShaderInfoLog(A)||"",ee=r.getShaderInfoLog(I)||"",O=H.trim(),te=X.trim(),re=ee.trim(),J=!0,de=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,A,I);else{let N=Gg(r,A,"vertex"),ae=Gg(r,I,"fragment");Et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+O+`
`+N+`
`+ae)}else O!==""?ze("WebGLProgram: Program Info Log:",O):(te===""||re==="")&&(de=!1);de&&(F.diagnostics={runnable:J,programLog:O,vertexShader:{log:te,prefix:T},fragmentShader:{log:re,prefix:m}})}r.deleteShader(A),r.deleteShader(I),x=new oo(r,_),w=j_(r,_)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(_,V_)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=I,this}var hv=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Au(e),t.set(e,i)),i}},Au=class{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}};function uv(n){return n===Fn||n===Mo||n===So}function Yg(n,e,t,i,r,o){let s=new Kr,a=new oh,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,w,k,F,H,X){let ee=F.fog,O=H.geometry,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,re=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||te,re),de=f[x.type],N=i.precision;x.precision!==null&&(N=i.getMaxPrecision(x.precision),N!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,V=ae!==void 0?ae.length:0,Ye=0;O.morphAttributes.position!==void 0&&(Ye=1),O.morphAttributes.normal!==void 0&&(Ye=2),O.morphAttributes.color!==void 0&&(Ye=3);let je,j,Ee,Ge;if(de){let Ne=ir[de];je=Ne.vertexShader,j=Ne.fragmentShader}else{je=x.vertexShader,j=x.fragmentShader;let Ne=a.getVertexShaderStage(x),Yt=a.getFragmentShaderStage(x);a.update(x,Ne,Yt),Ee=Ne.id,Ge=Yt.id}let et=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),gt=H.isInstancedMesh===!0,Si=H.isBatchedMesh===!0,rt=!!x.map,Xt=!!x.matcap,$t=!!J,Tt=$t&&J.isPMREMTexture===!0,Ti=!!x.aoMap,xi=!!x.lightMap,Bi=!!x.bumpMap&&x.wireframe===!1,fi=!!x.normalMap,yn=!!x.displacementMap,_i=!!x.emissiveMap,qt=!!x.metalnessMap,bn=!!x.roughnessMap,En=x.anisotropy>0,G=x.clearcoat>0,sn=x.diffuseRoughness>0,zt=x.dispersion>0,Ot=x.retroreflectivity>0,Y=x.iridescence>0,At=x.sheen>0,$e=x.transmission>0,Pe=En&&!!x.anisotropyMap,R=G&&!!x.clearcoatMap,M=G&&!!x.clearcoatNormalMap,K=G&&!!x.clearcoatRoughnessMap,_e=sn&&!!x.diffuseRoughnessMap,he=Y&&!!x.iridescenceMap,Te=Y&&!!x.iridescenceThicknessMap,Ce=At&&!!x.sheenColorMap,oe=At&&!!x.sheenRoughnessMap,se=!!x.specularMap,we=!!x.specularColorMap,U=!!x.specularIntensityMap,le=$e&&!!x.transmissionMap,ne=$e&&!!x.thicknessMap,Ae=!!x.gradientMap,ve=!!x.alphaMap,Re=x.alphaTest>0,Ze=!!x.alphaHash,xt=!!x.extensions,ge=In;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ge=n.toneMapping);let tt=Tt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,dt={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:j,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:Ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Si,batchingColor:Si&&H._colorsTexture!==null,instancing:gt,instancingColor:gt&&H.instanceColor!==null,instancingMorph:gt&&H.morphTexture!==null,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:rt,matcap:Xt,envMap:$t,envMapMode:$t&&J.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?tt.length-1:null,envMapSize:Tt?tt[0].width:null,aoMap:Ti,lightMap:xi,bumpMap:Bi,normalMap:fi,displacementMap:yn,emissiveMap:_i,normalMapObjectSpace:fi&&x.normalMapType===Rf,normalMapTangentSpace:fi&&x.normalMapType===qa,packedNormalMap:fi&&x.normalMapType===qa&&uv(x.normalMap.format),metalnessMap:qt,roughnessMap:bn,anisotropy:En,anisotropyMap:Pe,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:sn,diffuseRoughnessMap:_e,dispersion:zt,retroreflection:Ot,iridescence:Y,iridescenceMap:he,iridescenceThicknessMap:Te,sheen:At,sheenColorMap:Ce,sheenRoughnessMap:oe,specularMap:se,specularColorMap:we,specularIntensityMap:U,transmission:$e,transmissionMap:le,thicknessMap:ne,gradientMap:Ae,opaque:x.transparent===!1&&x.blending===Gr&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Re,alphaHash:Ze,combine:x.combine,mapUv:rt&&u(x.map.channel),aoMapUv:Ti&&u(x.aoMap.channel),lightMapUv:xi&&u(x.lightMap.channel),bumpMapUv:Bi&&u(x.bumpMap.channel),normalMapUv:fi&&u(x.normalMap.channel),displacementMapUv:yn&&u(x.displacementMap.channel),emissiveMapUv:_i&&u(x.emissiveMap.channel),metalnessMapUv:qt&&u(x.metalnessMap.channel),roughnessMapUv:bn&&u(x.roughnessMap.channel),anisotropyMapUv:Pe&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&u(x.sheenRoughnessMap.channel),specularMapUv:se&&u(x.specularMap.channel),specularColorMapUv:we&&u(x.specularColorMap.channel),specularIntensityMapUv:U&&u(x.specularIntensityMap.channel),transmissionMapUv:le&&u(x.transmissionMap.channel),thicknessMapUv:ne&&u(x.thicknessMap.channel),alphaMapUv:ve&&u(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(fi||En),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!O.attributes.uv&&(rt||ve),fog:!!ee,useFog:x.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&fi===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:De,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Ye,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:X.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:rt&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:_i&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yi,flipSided:x.side===mi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&x.extensions.multiDraw===!0||Si)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function T(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)w.push(k),w.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(m(w,x),d(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.retroreflection&&s.enable(24),w.diffuseRoughness&&s.enable(25),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),w.packedNormalMap&&s.enable(22),w.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),w.numLightProbeGrids>0&&s.enable(22),w.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function E(x){let w=f[x.type],k;if(w){let F=ir[w];k=Sr.clone(F.uniforms)}else k=x.uniforms;return k}function D(x,w){let k=h.get(w);return k!==void 0?++k.usedTimes:(k=new qg(n,w,x,r),c.push(k),h.set(w,k)),k}function A(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){a.remove(x)}function P(){a.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:E,acquireProgram:D,releaseProgram:A,releaseShaderCache:I,programs:c,dispose:P}}function Zg(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $g(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,_,T,m,d){let E=n[e];return E===void 0?(E={id:f.id,object:f,geometry:u,material:_,materialVariant:s(f),groupOrder:T,renderOrder:f.renderOrder,z:m,group:d},n[e]=E):(E.id=f.id,E.object=f,E.geometry=u,E.material=_,E.materialVariant=s(f),E.groupOrder=T,E.renderOrder=f.renderOrder,E.z=m,E.group=d),e++,E}function l(f,u,_,T,m,d,E){E.reversedDepth===!0&&(m=-m);let D=a(f,u,_,T,m,d);_.transmission>0?i.push(D):_.transparent===!0?r.push(D):t.push(D)}function c(f,u,_,T,m,d){let E=a(f,u,_,T,m,d);_.transmission>0?i.unshift(E):_.transparent===!0?r.unshift(E):t.unshift(E)}function h(f,u){t.length>1&&t.sort(f||fv),i.length>1&&i.sort(u||Kg),r.length>1&&r.sort(u||Kg)}function p(){for(let f=e,u=n.length;f<u;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:l,unshift:c,finish:p,sort:h}}function Jg(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new $g,n.set(i,[s])):r>=o.length?(s=new $g,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function dv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new b,color:new xe};break;case"SpotLight":t={position:new b,direction:new b,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new b,halfWidth:new b,halfHeight:new b};break}return n[e.id]=t,t}}}function pv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var mv=0;function gv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qg(n){let e=new dv,t=pv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new b);let r=new b,o=new st,s=new st;function a(c){let h=0,p=0,f=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let u=0,_=0,T=0,m=0,d=0,E=0,D=0,A=0,I=0,P=0,x=0,w=0,k=0,F=0;c.sort(gv);for(let X=0,ee=c.length;X<ee;X++){let O=c[X],te=O.color,re=O.intensity,J=O.distance,de=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Fn?de=O.shadow.map.texture:de=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=te.r*re,p+=te.g*re,f+=te.b*re;else if(O.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(O.sh.coefficients[N],re);F++}else if(O.isSunLight){let N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ae=O.shadow,V=t.get(O);V.shadowIntensity=ae.intensity,V.shadowBias=ae.bias,V.shadowNormalBias=ae.normalBias,V.shadowRadius=ae.radius,V.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),i.sunShadow[_]=V,i.sunShadowMap[_]=de;let Ye=ae.getViewportCount();for(let je=0;je<Ye;je++)i.sunShadowMatrix[T+je]=ae.getMatrix(je),i.sunShadowCascade[T+je]=ae._cascadeData[je];T+=Ye,_++}i.sun[u]=N,u++}else if(O.isDirectionalLight){let N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ae=O.shadow,V=t.get(O);V.shadowIntensity=ae.intensity,V.shadowBias=ae.bias,V.shadowNormalBias=ae.normalBias,V.shadowRadius=ae.radius,V.shadowMapSize=ae.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=de,i.directionalShadowMatrix[m]=O.shadow.matrix,I++}i.directional[m]=N,m++}else if(O.isSpotLight){let N=e.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(te).multiplyScalar(re),N.distance=J,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,i.spot[E]=N;let ae=O.shadow;if(O.map&&(i.spotLightMap[w]=O.map,w++,ae.updateMatrices(O),O.castShadow&&k++),i.spotLightMatrix[E]=ae.matrix,O.castShadow){let V=t.get(O);V.shadowIntensity=ae.intensity,V.shadowBias=ae.bias,V.shadowNormalBias=ae.normalBias,V.shadowRadius=ae.radius,V.shadowMapSize=ae.mapSize,i.spotShadow[E]=V,i.spotShadowMap[E]=de,x++}E++}else if(O.isRectAreaLight){let N=e.get(O);N.color.copy(te).multiplyScalar(re),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),i.rectArea[D]=N,D++}else if(O.isPointLight){let N=e.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){let ae=O.shadow,V=t.get(O);V.shadowIntensity=ae.intensity,V.shadowBias=ae.bias,V.shadowNormalBias=ae.normalBias,V.shadowRadius=ae.radius,V.shadowMapSize=ae.mapSize,V.shadowCameraNear=ae.camera.near,V.shadowCameraFar=ae.camera.far,i.pointShadow[d]=V,i.pointShadowMap[d]=de,i.pointShadowMatrix[d]=O.shadow.matrix,P++}i.point[d]=N,d++}else if(O.isHemisphereLight){let N=e.get(O);N.skyColor.copy(O.color).multiplyScalar(re),N.groundColor.copy(O.groundColor).multiplyScalar(re),i.hemi[A]=N,A++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let H=i.hash;(H.sunLength!==u||H.directionalLength!==m||H.pointLength!==d||H.spotLength!==E||H.rectAreaLength!==D||H.hemiLength!==A||H.numSunShadows!==_||H.numDirectionalShadows!==I||H.numPointShadows!==P||H.numSpotShadows!==x||H.numSpotMaps!==w||H.numLightProbes!==F)&&(i.sun.length=u,i.directional.length=m,i.spot.length=E,i.rectArea.length=D,i.point.length=d,i.hemi.length=A,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-k,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=F,H.sunLength=u,H.directionalLength=m,H.pointLength=d,H.spotLength=E,H.rectAreaLength=D,H.hemiLength=A,H.numSunShadows=_,H.numDirectionalShadows=I,H.numPointShadows=P,H.numSpotShadows=x,H.numSpotMaps=w,H.numLightProbes=F,i.version=mv++)}function l(c,h){let p=0,f=0,u=0,_=0,T=0,m=0,d=h.matrixWorldInverse;for(let E=0,D=c.length;E<D;E++){let A=c[E];if(A.isSunLight){let I=i.sun[p];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(d),p++}else if(A.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(d),f++}else if(A.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(d),I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(d),_++}else if(A.isRectAreaLight){let I=i.rectArea[T];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(d),s.identity(),o.copy(A.matrixWorld),o.premultiply(d),s.extractRotation(o),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),I.halfWidth.applyMatrix4(s),I.halfHeight.applyMatrix4(s),T++}else if(A.isPointLight){let I=i.point[u];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(d),u++}else if(A.isHemisphereLight){let I=i.hemi[m];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:i}}function jg(n){let e=new Qg(n),t=[],i=[],r=[];function o(p){h.camera=p,t.length=0,i.length=0,r.length=0}function s(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function l(){e.setup(t),r.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function e0(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new jg(n),e.set(r,[a])):o>=s.length?(a=new jg(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,i0=`
uniform sampler2D shadow_pass;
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

			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );

	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );

}
`;var _v=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],vv=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],n0=new st,vl=new b,Ru=new b;function r0(n,e,t){let i=new ur,r=new ce,o=new ce,s=new Vt,a=new Yc,l=new Zc,c={},h=t.maxTextureSize,p={[Kn]:mi,[mi]:Kn,[Yi]:Yi},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:t0,fragmentShader:i0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let _=new Mt;_.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new lt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let d=this.type;this.render=function(P,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===of&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Go);let k=n.getRenderTarget(),F=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),X=n.state;X.setBlending($n),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let ee=d!==this.type;ee&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(te=>te.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,te=P.length;O<te;O++){let re=P[O],J=re.shadow;if(J===void 0){ze("WebGLShadowMap:",re,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let de=J.getFrameExtents();r.multiply(de),o.copy(J.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/de.x),r.x=o.x*de.x,J.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/de.y),r.y=o.y*de.y,J.mapSize.y=o.y));let N=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=N,J.map===null||ee===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===_o){if(re.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new ui(r.x,r.y,{format:Fn,type:hi,minFilter:Di,magFilter:Di,generateMipmaps:!1}),J.map.texture.name=re.name+".shadowMap",J.map.depthTexture=new kn(r.x,r.y,Gi),J.map.depthTexture.name=re.name+".shadowMapDepth",J.map.depthTexture.format=wn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=gi,J.map.depthTexture.magFilter=gi}else re.isPointLight?(J.map=new ro(r.x),J.map.depthTexture=new Is(r.x,Zi)):(J.map=new ui(r.x,r.y),J.map.depthTexture=new kn(r.x,r.y,Zi)),J.map.depthTexture.name=re.name+".shadowMap",J.map.depthTexture.format=wn,this.type===Go?(J.map.depthTexture.compareFunction=N?Kl:Zl,J.map.depthTexture.minFilter=Di,J.map.depthTexture.magFilter=Di):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=gi,J.map.depthTexture.magFilter=gi);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==r.x||J.map.height!==r.y)&&J.map.setSize(r.x,r.y);let ae=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();re.isPointLight!==!0&&J.updateMatrices(re,w);let V=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Ye=0;Ye<ae;Ye++){let je=J.getCamera(Ye);if(re.isPointLight){let j=J.camera,Ee=J.matrix,Ge=re.distance||j.far;Ge!==j.far&&(j.far=Ge,j.updateProjectionMatrix()),vl.setFromMatrixPosition(re.matrixWorld),j.position.copy(vl),Ru.copy(j.position),Ru.add(_v[Ye]),j.up.copy(vv[Ye]),j.lookAt(Ru),j.updateMatrixWorld(),Ee.makeTranslation(-vl.x,-vl.y,-vl.z),n0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),J._frustum.setFromProjectionMatrix(n0,j.coordinateSystem,j.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,Ye),n.clear();else{Ye===0&&(n.setRenderTarget(J.map),n.clear());let j=J.getViewport(Ye);s.set(o.x*j.x,o.y*j.y,o.x*j.z,o.y*j.w),X.viewport(s)}i=J.getFrustum(Ye),A(x,w,je,re,V,this.type)}J.isPointLightShadow!==!0&&this.type===_o&&E(J,w),J.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(k,F,H)};function E(P,x){let w=e.update(T);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null?P.mapPass=new ui(r.x,r.y,{format:Fn,type:hi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,T,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(x,null,w,u,T,null)}function D(P,x,w,k){let F=null,H=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(H!==void 0)F=H;else if(F=w.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=F.uuid,ee=x.uuid,O=c[X];O===void 0&&(O={},c[X]=O);let te=O[ee];te===void 0&&(te=F.clone(),O[ee]=te,x.addEventListener("dispose",I)),F=te}if(F.visible=x.visible,F.wireframe=x.wireframe,k===_o?F.side=x.shadowSide!==null?x.shadowSide:x.side:F.side=x.shadowSide!==null?x.shadowSide:p[x.side],F.alphaMap=x.alphaMap,F.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,F.map=x.map,F.clipShadows=x.clipShadows,F.clippingPlanes=x.clippingPlanes,F.clipIntersection=x.clipIntersection,F.displacementMap=x.displacementMap,F.displacementScale=x.displacementScale,F.displacementBias=x.displacementBias,F.wireframeLinewidth=x.wireframeLinewidth,F.linewidth=x.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let X=n.properties.get(F);X.light=w}return F}function A(P,x,w,k,F,H){if(P.visible===!1)return;if(P.layers.test(F)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&H===_o)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);let O=e.update(P),te=P.material;if(Array.isArray(te)){let re=O.groups;for(let J=0,de=re.length;J<de;J++){let N=re[J],ae=te[N.materialIndex];if(ae&&ae.visible){let V=D(P,ae,k,H);P.onBeforeShadow(n,P,x,w,O,V,N),n.renderBufferDirect(w,null,O,V,P,N),P.onAfterShadow(n,P,x,w,O,V,N)}}}else if(te.visible){let re=D(P,te,k,H);P.onBeforeShadow(n,P,x,w,O,re,null),n.renderBufferDirect(w,null,O,re,P,null),P.onAfterShadow(n,P,x,w,O,re,null)}}let ee=P.children;for(let O=0,te=ee.length;O<te;O++)A(ee[O],x,w,k,F,H)}function I(P){P.target.removeEventListener("dispose",I);for(let w in c){let k=c[w],F=P.target.uuid;F in k&&(k[F].dispose(),delete k[F])}}}function o0(n,e){function t(){let U=!1,le=new Vt,ne=null,Ae=new Vt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!U&&(n.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){U=ve},setClear:function(ve,Re,Ze,xt,ge){ge===!0&&(ve*=xt,Re*=xt,Ze*=xt),le.set(ve,Re,Ze,xt),Ae.equals(le)===!1&&(n.clearColor(ve,Re,Ze,xt),Ae.copy(le))},reset:function(){U=!1,ne=null,Ae.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,ne=null,Ae=null,ve=null;return{setReversed:function(Re){if(le!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),le=Re;let xt=ve;ve=null,this.setClear(xt)}},getReversed:function(){return le},setTest:function(Re){Re?De(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Re){ne!==Re&&!U&&(n.depthMask(Re),ne=Re)},setFunc:function(Re){if(le&&(Re=kf[Re]),Ae!==Re){switch(Re){case aa:n.depthFunc(n.NEVER);break;case la:n.depthFunc(n.ALWAYS);break;case ca:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case ha:n.depthFunc(n.EQUAL);break;case ua:n.depthFunc(n.GEQUAL);break;case fa:n.depthFunc(n.GREATER);break;case da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Re}},setLocked:function(Re){U=Re},setClear:function(Re){ve!==Re&&(ve=Re,le&&(Re=1-Re),n.clearDepth(Re))},reset:function(){U=!1,ne=null,Ae=null,ve=null,le=!1}}}function r(){let U=!1,le=null,ne=null,Ae=null,ve=null,Re=null,Ze=null,xt=null,ge=null;return{setTest:function(tt){U||(tt?De(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(tt){le!==tt&&!U&&(n.stencilMask(tt),le=tt)},setFunc:function(tt,dt,Ne){(ne!==tt||Ae!==dt||ve!==Ne)&&(n.stencilFunc(tt,dt,Ne),ne=tt,Ae=dt,ve=Ne)},setOp:function(tt,dt,Ne){(Re!==tt||Ze!==dt||xt!==Ne)&&(n.stencilOp(tt,dt,Ne),Re=tt,Ze=dt,xt=Ne)},setLocked:function(tt){U=tt},setClear:function(tt){ge!==tt&&(n.clearStencil(tt),ge=tt)},reset:function(){U=!1,le=null,ne=null,Ae=null,ve=null,Re=null,Ze=null,xt=null,ge=null}}}let o=new t,s=new i,a=new r,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,_=[],T=null,m=!1,d=null,E=null,D=null,A=null,I=null,P=null,x=null,w=new xe(0,0,0),k=0,F=!1,H=null,X=null,ee=null,O=null,te=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,de=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(N)[1]),J=de>=1):N.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),J=de>=2);let ae=null,V={},Ye=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),j=new Vt().fromArray(Ye),Ee=new Vt().fromArray(je);function Ge(U,le,ne,Ae){let ve=new Uint8Array(4),Re=n.createTexture();n.bindTexture(U,Re),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<ne;Ze++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(le+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return Re}let et={};et[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),De(n.DEPTH_TEST),s.setFunc(Vr),Bi(!1),fi(Lh),De(n.CULL_FACE),Ti($n);function De(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Si(U,le){return f[U]!==le?(n.bindFramebuffer(U,le),f[U]=le,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function rt(U,le){let ne=_,Ae=!1;if(U){ne=u.get(le),ne===void 0&&(ne=[],u.set(le,ne));let ve=U.textures;if(ne.length!==ve.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ze=ve.length;Re<Ze;Re++)ne[Re]=n.COLOR_ATTACHMENT0+Re;ne.length=ve.length,Ae=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ne)}function Xt(U){return T!==U?(n.useProgram(U),T=U,!0):!1}let $t={[Hr]:n.FUNC_ADD,[af]:n.FUNC_SUBTRACT,[lf]:n.FUNC_REVERSE_SUBTRACT};$t[cf]=n.MIN,$t[hf]=n.MAX;let Tt={[uf]:n.ZERO,[ff]:n.ONE,[df]:n.SRC_COLOR,[Ul]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[xf]:n.DST_COLOR,[mf]:n.DST_ALPHA,[pf]:n.ONE_MINUS_SRC_COLOR,[Fl]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[gf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[yf]:n.CONSTANT_ALPHA,[bf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ti(U,le,ne,Ae,ve,Re,Ze,xt,ge,tt){if(U===$n){m===!0&&(gt(n.BLEND),m=!1);return}if(m===!1&&(De(n.BLEND),m=!0),U!==sf){if(U!==d||tt!==F){if((E!==Hr||I!==Hr)&&(n.blendEquation(n.FUNC_ADD),E=Hr,I=Hr),tt)switch(U){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Et("WebGLState: Invalid blending: ",U);break}else switch(U){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dh:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",U);break}D=null,A=null,P=null,x=null,w.set(0,0,0),k=0,d=U,F=tt}return}ve=ve||le,Re=Re||ne,Ze=Ze||Ae,(le!==E||ve!==I)&&(n.blendEquationSeparate($t[le],$t[ve]),E=le,I=ve),(ne!==D||Ae!==A||Re!==P||Ze!==x)&&(n.blendFuncSeparate(Tt[ne],Tt[Ae],Tt[Re],Tt[Ze]),D=ne,A=Ae,P=Re,x=Ze),(xt.equals(w)===!1||ge!==k)&&(n.blendColor(xt.r,xt.g,xt.b,ge),w.copy(xt),k=ge),d=U,F=!1}function xi(U,le){U.side===Yi?gt(n.CULL_FACE):De(n.CULL_FACE);let ne=U.side===mi;le&&(ne=!ne),Bi(ne),U.blending===Gr&&U.transparent===!1?Ti($n):Ti(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);let Ae=U.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_i(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bi(U){H!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),H=U)}function fi(U){U!==nf?(De(n.CULL_FACE),U!==X&&(U===Lh?n.cullFace(n.BACK):U===rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),X=U}function yn(U){U!==ee&&(J&&n.lineWidth(U),ee=U)}function _i(U,le,ne){U?(De(n.POLYGON_OFFSET_FILL),(O!==le||te!==ne)&&(O=le,te=ne,s.getReversed()&&(le=-le,ne=-ne),n.polygonOffset(le,ne))):gt(n.POLYGON_OFFSET_FILL)}function qt(U){U?De(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function bn(U){U===void 0&&(U=n.TEXTURE0+re-1),ae!==U&&(n.activeTexture(U),ae=U)}function En(U,le,ne){ne===void 0&&(ae===null?ne=n.TEXTURE0+re-1:ne=ae);let Ae=V[ne];Ae===void 0&&(Ae={type:void 0,texture:void 0},V[ne]=Ae),(Ae.type!==U||Ae.texture!==le)&&(ae!==ne&&(n.activeTexture(ne),ae=ne),n.bindTexture(U,le||et[U]),Ae.type=U,Ae.texture=le)}function G(){let U=V[ae];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function sn(){try{n.compressedTexImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function Ot(){try{n.texSubImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function Y(){try{n.texSubImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function At(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function Pe(){try{n.texStorage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function R(){try{n.texStorage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function M(){try{n.texImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function K(){try{n.texImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function _e(U){return p[U]!==void 0?p[U]:n.getParameter(U)}function he(U,le){p[U]!==le&&(n.pixelStorei(U,le),p[U]=le)}function Te(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function Ce(U){Ee.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ee.copy(U))}function oe(U,le){let ne=c.get(le);ne===void 0&&(ne=new WeakMap,c.set(le,ne));let Ae=ne.get(U);Ae===void 0&&(Ae=n.getUniformBlockIndex(le,U.name),n.uniformBlockBinding(le,Ae,Ae),ne.set(U,Ae))}function se(U,le,ne){let ve=c.get(le).get(U);l[ve]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},ae=null,V={},f={},l={},u=new WeakMap,_=[],T=null,m=!1,d=null,E=null,D=null,A=null,I=null,P=null,x=null,w=new xe(0,0,0),k=0,F=!1,H=null,X=null,ee=null,O=null,te=null,j.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:De,disable:gt,bindFramebuffer:Si,drawBuffers:rt,useProgram:Xt,setBlending:Ti,setMaterial:xi,setFlipSided:Bi,setCullFace:fi,setLineWidth:yn,setPolygonOffset:_i,setScissorTest:qt,activeTexture:bn,bindTexture:En,unbindTexture:G,compressedTexImage2D:sn,compressedTexImage3D:zt,texImage2D:M,texImage3D:K,pixelStorei:he,getParameter:_e,updateUBOMapping:oe,uniformBlockBinding:se,texStorage2D:Pe,texStorage3D:R,texSubImage2D:Ot,texSubImage3D:Y,compressedTexSubImage2D:At,compressedTexSubImage3D:$e,scissor:Te,viewport:Ce,reset:we}}function s0(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,p=new Set,f,u=new WeakMap,_=new Set,T=new FinalizationRegistry(R=>_.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,M){return m?new OffscreenCanvas(R,M):ss("canvas")}function E(R,M,K){let _e=1,he=Pe(R);if((he.width>K||he.height>K)&&(_e=K/Math.max(he.width,he.height)),_e<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Te=Math.floor(_e*he.width),Ce=Math.floor(_e*he.height);f===void 0&&(f=d(Te,Ce));let oe=M?d(Te,Ce):f;return oe.width=Te,oe.height=Ce,oe.getContext("2d").drawImage(R,0,0,Te,Ce),ze("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Te+"x"+Ce+")."),oe}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function D(R){return R.generateMipmaps}function A(R){n.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(R,M,K,_e,he,Te=!1){if(R!==null){if(n[R]!==void 0)return n[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ce;_e&&(Ce=e.get("EXT_texture_norm16"),Ce||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=M;if(M===n.RED&&(K===n.FLOAT&&(oe=n.R32F),K===n.HALF_FLOAT&&(oe=n.R16F),K===n.UNSIGNED_BYTE&&(oe=n.R8),K===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.R16_EXT),K===n.SHORT&&Ce&&(oe=Ce.R16_SNORM_EXT)),M===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.R8UI),K===n.UNSIGNED_SHORT&&(oe=n.R16UI),K===n.UNSIGNED_INT&&(oe=n.R32UI),K===n.BYTE&&(oe=n.R8I),K===n.SHORT&&(oe=n.R16I),K===n.INT&&(oe=n.R32I)),M===n.RG&&(K===n.FLOAT&&(oe=n.RG32F),K===n.HALF_FLOAT&&(oe=n.RG16F),K===n.UNSIGNED_BYTE&&(oe=n.RG8),K===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RG16_EXT),K===n.SHORT&&Ce&&(oe=Ce.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RG8UI),K===n.UNSIGNED_SHORT&&(oe=n.RG16UI),K===n.UNSIGNED_INT&&(oe=n.RG32UI),K===n.BYTE&&(oe=n.RG8I),K===n.SHORT&&(oe=n.RG16I),K===n.INT&&(oe=n.RG32I)),M===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),K===n.UNSIGNED_INT&&(oe=n.RGB32UI),K===n.BYTE&&(oe=n.RGB8I),K===n.SHORT&&(oe=n.RGB16I),K===n.INT&&(oe=n.RGB32I)),M===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),K===n.UNSIGNED_INT&&(oe=n.RGBA32UI),K===n.BYTE&&(oe=n.RGBA8I),K===n.SHORT&&(oe=n.RGBA16I),K===n.INT&&(oe=n.RGBA32I)),M===n.RGB&&(K===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGB16_EXT),K===n.SHORT&&Ce&&(oe=Ce.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),M===n.RGBA){let se=Te?bo:ft.getTransfer(he);K===n.FLOAT&&(oe=n.RGBA32F),K===n.HALF_FLOAT&&(oe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(oe=se===Nt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGBA16_EXT),K===n.SHORT&&Ce&&(oe=Ce.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(R,M){let K;return R?M===null||M===Zi||M===sr?K=n.DEPTH24_STENCIL8:M===Gi?K=n.DEPTH32F_STENCIL8:M===Ar&&(K=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zi||M===sr?K=n.DEPTH_COMPONENT24:M===Gi?K=n.DEPTH_COMPONENT32F:M===Ar&&(K=n.DEPTH_COMPONENT16),K}function w(R,M){return D(R)===!0||R.isFramebufferTexture&&R.minFilter!==gi&&R.minFilter!==Di?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function k(R){let M=new WeakRef(R);i.get(R).__ref=M,_.add(M),T.register(R,M,M)}function F(R){let M=i.get(R).__ref;M!==void 0&&(_.delete(M),T.unregister(M))}function H(R){ee(R.target)}function X(R){O(R.target)}function ee(R){R.removeEventListener("dispose",H),F(R),re(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function O(R){R.removeEventListener("dispose",X),F(R),de(R)}function te(){for(let R of _){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):ee(M))}_.clear(),p.clear()}function re(R){let M=i.get(R);if(M.__webglInit===void 0)return;let K=R.source,_e=u.get(K);if(_e){let he=_e[M.__cacheKey];he.usedTimes--,he.usedTimes===0&&J(R),Object.keys(_e).length===0&&u.delete(K)}i.remove(R)}function J(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let K=R.source,_e=u.get(K);delete _e[M.__cacheKey],s.memory.textures--}function de(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&ee(K),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(M.__webglFramebuffer[he]))for(let Te=0;Te<M.__webglFramebuffer[he].length;Te++)n.deleteFramebuffer(M.__webglFramebuffer[he][Te]);else n.deleteFramebuffer(M.__webglFramebuffer[he]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[he])}else{if(Array.isArray(M.__webglFramebuffer))for(let he=0;he<M.__webglFramebuffer.length;he++)n.deleteFramebuffer(M.__webglFramebuffer[he]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let he=0;he<M.__webglColorRenderbuffer.length;he++)M.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[he]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let _e=R.textures;for(let he=0,Te=_e.length;he<Te;he++){let Ce=i.get(_e[he]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),s.memory.textures--),i.remove(_e[he])}i.remove(R)}let N=0;function ae(){N=0}function V(){return N}function Ye(R){N=R}function je(){let R=N;return R>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,R}function j(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Ee(R,M){let K=i.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let _e=R.image;if(_e===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{xi(K,R,M);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+M)}function Ge(R,M){let K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){xi(K,R,M);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+M)}function et(R,M){let K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){xi(K,R,M);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+M)}function De(R,M){let K=i.get(R);if(R.version>0&&K.__version!==R.version){Bi(K,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+M)}let gt={[vo]:n.REPEAT,[Tn]:n.CLAMP_TO_EDGE,[pa]:n.MIRRORED_REPEAT},Si={[gi]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[Di]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[Nn]:n.LINEAR_MIPMAP_LINEAR},rt={[Pf]:n.NEVER,[$l]:n.ALWAYS,[Lf]:n.LESS,[Zl]:n.LEQUAL,[Df]:n.EQUAL,[Kl]:n.GEQUAL,[If]:n.GREATER,[Nf]:n.NOTEQUAL};function Xt(R,M){if(M.type===Gi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Di||M.magFilter===kl||M.magFilter===ma||M.magFilter===Nn||M.minFilter===Di||M.minFilter===kl||M.minFilter===ma||M.minFilter===Nn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,gt[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,gt[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,gt[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Si[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Si[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,rt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gi||M.minFilter!==ma&&M.minFilter!==Nn||M.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function $t(R,M){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",H),k(M));let _e=M.source,he=u.get(_e);he===void 0&&(he={},u.set(_e,he));let Te=j(M);if(Te!==R.__cacheKey){he[Te]===void 0&&(he[Te]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,K=!0),he[Te].usedTimes++;let Ce=he[R.__cacheKey];Ce!==void 0&&(he[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&J(M)),R.__cacheKey=Te,R.__webglTexture=he[Te].texture}return K}function Tt(R,M,K){return Math.floor(Math.floor(R/K)/M)}function Ti(R,M,K,_e){let Te=R.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,K,_e,M.data);else{Te.sort((U,le)=>U.start-le.start);let Ce=0;for(let U=1;U<Te.length;U++){let le=Te[Ce],ne=Te[U],Ae=le.start+le.count,ve=Tt(ne.start,M.width,4),Re=Tt(le.start,M.width,4);ne.start<=Ae+1&&ve===Re&&Tt(ne.start+ne.count-1,M.width,4)===ve?le.count=Math.max(le.count,ne.start+ne.count-le.start):(++Ce,Te[Ce]=ne)}Te.length=Ce+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let U=0,le=Te.length;U<le;U++){let ne=Te[U],Ae=Math.floor(ne.start/4),ve=Math.ceil(ne.count/4),Re=Ae%M.width,Ze=Math.floor(Ae/M.width),xt=ve,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(n.TEXTURE_2D,0,Re,Ze,xt,ge,K,_e,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function xi(R,M,K){let _e=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(_e=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(_e=n.TEXTURE_3D);let he=$t(R,M),Te=M.source;t.bindTexture(_e,R.__webglTexture,n.TEXTURE0+K);let Ce=i.get(Te);if(Te.version!==Ce.__version||he===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ge=ft.getPrimaries(ft.workingColorSpace),tt=M.colorSpace===Qn?null:ft.getPrimaries(M.colorSpace),dt=M.colorSpace===Qn||ge===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let se=E(M.image,!1,r.maxTextureSize);se=$e(M,se);let we=o.convert(M.format,M.colorSpace),U=o.convert(M.type),le=P(M.internalFormat,we,U,M.normalized,M.colorSpace,M.isVideoTexture);Xt(_e,M);let ne,Ae=M.mipmaps,ve=M.isVideoTexture!==!0,Re=Ce.__version===void 0||he===!0,Ze=Te.dataReady,xt=w(M,se);if(M.isDepthTexture)le=x(M.format===Un,M.type),Re&&(ve?t.texStorage2D(n.TEXTURE_2D,1,le,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,le,se.width,se.height,0,we,U,null));else if(M.isDataTexture)if(Ae.length>0){ve&&Re&&t.texStorage2D(n.TEXTURE_2D,xt,le,Ae[0].width,Ae[0].height);for(let ge=0,tt=Ae.length;ge<tt;ge++)ne=Ae[ge],ve?Ze&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,ne.width,ne.height,we,U,ne.data):t.texImage2D(n.TEXTURE_2D,ge,le,ne.width,ne.height,0,we,U,ne.data);M.generateMipmaps=!1}else ve?(Re&&t.texStorage2D(n.TEXTURE_2D,xt,le,se.width,se.height),Ze&&Ti(M,se,we,U)):t.texImage2D(n.TEXTURE_2D,0,le,se.width,se.height,0,we,U,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ve&&Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,le,Ae[0].width,Ae[0].height,se.depth);for(let ge=0,tt=Ae.length;ge<tt;ge++)if(ne=Ae[ge],M.format!==ln)if(we!==null)if(ve){if(Ze)if(M.layerUpdates.size>0){let dt=vu(ne.width,ne.height,M.format,M.type);for(let Ne of M.layerUpdates){let Yt=ne.data.subarray(Ne*dt/ne.data.BYTES_PER_ELEMENT,(Ne+1)*dt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,Ne,ne.width,ne.height,1,we,Yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,se.depth,we,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,le,ne.width,ne.height,se.depth,0,ne.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,se.depth,we,U,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,le,ne.width,ne.height,se.depth,0,we,U,ne.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ve&&Re&&t.texStorage2D(n.TEXTURE_2D,xt,le,Ae[0].width,Ae[0].height);for(let ge=0,tt=Ae.length;ge<tt;ge++)ne=Ae[ge],M.format!==ln?we!==null?ve?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,ne.width,ne.height,we,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,le,ne.width,ne.height,0,ne.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ze&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,ne.width,ne.height,we,U,ne.data):t.texImage2D(n.TEXTURE_2D,ge,le,ne.width,ne.height,0,we,U,ne.data)}else if(M.isDataArrayTexture)if(ve){if(Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,le,se.width,se.height,se.depth),Ze)if(M.layerUpdates.size>0){let ge=vu(se.width,se.height,M.format,M.type);for(let tt of M.layerUpdates){let dt=se.data.subarray(tt*ge/se.data.BYTES_PER_ELEMENT,(tt+1)*ge/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,se.width,se.height,1,we,U,dt)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,U,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,se.width,se.height,se.depth,0,we,U,se.data);else if(M.isData3DTexture)ve?(Re&&t.texStorage3D(n.TEXTURE_3D,xt,le,se.width,se.height,se.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,U,se.data)):t.texImage3D(n.TEXTURE_3D,0,le,se.width,se.height,se.depth,0,we,U,se.data);else if(M.isFramebufferTexture){if(Re)if(ve)t.texStorage2D(n.TEXTURE_2D,xt,le,se.width,se.height);else{let ge=se.width,tt=se.height;for(let dt=0;dt<xt;dt++)t.texImage2D(n.TEXTURE_2D,dt,le,ge,tt,0,we,U,null),ge>>=1,tt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ge=n.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),se.parentNode!==ge){ge.appendChild(se),p.add(M),ge.onpaint=tt=>{let dt=tt.changedElements;for(let Ne of p)dt.includes(Ne.image)&&(Ne.needsUpdate=!0)},ge.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let dt=n.RGBA,Ne=n.RGBA,Yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,dt,Ne,Yt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(ve&&Re){let ge=Pe(Ae[0]);t.texStorage2D(n.TEXTURE_2D,xt,le,ge.width,ge.height)}for(let ge=0,tt=Ae.length;ge<tt;ge++)ne=Ae[ge],ve?Ze&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,we,U,ne):t.texImage2D(n.TEXTURE_2D,ge,le,we,U,ne);M.generateMipmaps=!1}else if(ve){if(Re){let ge=Pe(se);t.texStorage2D(n.TEXTURE_2D,xt,le,ge.width,ge.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,U,se)}else t.texImage2D(n.TEXTURE_2D,0,le,we,U,se);D(M)&&M.mipmapsAutoUpdate===!0&&A(_e),Ce.__version=Te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Bi(R,M,K){if(M.image.length!==6)return;let _e=$t(R,M),he=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+K);let Te=i.get(he);if(he.version!==Te.__version||_e===!0){t.activeTexture(n.TEXTURE0+K);let Ce=ft.getPrimaries(ft.workingColorSpace),oe=M.colorSpace===Qn?null:ft.getPrimaries(M.colorSpace),se=M.colorSpace===Qn||Ce===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,le=[];for(let Ne=0;Ne<6;Ne++)!we&&!U?le[Ne]=E(M.image[Ne],!0,r.maxCubemapSize):le[Ne]=U?M.image[Ne].image:M.image[Ne],le[Ne]=$e(M,le[Ne]);let ne=le[0],Ae=o.convert(M.format,M.colorSpace),ve=o.convert(M.type),Re=P(M.internalFormat,Ae,ve,M.normalized,M.colorSpace),Ze=M.isVideoTexture!==!0,xt=Te.__version===void 0||_e===!0,ge=he.dataReady,tt=w(M,ne);Xt(n.TEXTURE_CUBE_MAP,M);let dt;if(M.isDepthTexture){if(Re=x(M.format===Un,M.type),xt)if(Ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Re,ne.width,ne.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,ne.width,ne.height,0,Ae,ve,null)}else if(we){Ze&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Re,ne.width,ne.height);for(let Ne=0;Ne<6;Ne++){dt=le[Ne].mipmaps;for(let Yt=0;Yt<dt.length;Yt++){let Pt=dt[Yt];M.format!==ln?Ae!==null?Ze?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt,0,0,Pt.width,Pt.height,Ae,Pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt,Re,Pt.width,Pt.height,0,Pt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt,0,0,Pt.width,Pt.height,Ae,ve,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt,Re,Pt.width,Pt.height,0,Ae,ve,Pt.data)}}}else{if(dt=M.mipmaps,Ze&&xt){dt.length>0&&tt++;let Ne=Pe(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Re,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(U){Ze?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,le[Ne].width,le[Ne].height,Ae,ve,le[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,le[Ne].width,le[Ne].height,0,Ae,ve,le[Ne].data);for(let Yt=0;Yt<dt.length;Yt++){let gr=dt[Yt].image[Ne].image;Ze?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt+1,0,0,gr.width,gr.height,Ae,ve,gr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt+1,Re,gr.width,gr.height,0,Ae,ve,gr.data)}}else{Ze?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ae,ve,le[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,Ae,ve,le[Ne]);for(let Yt=0;Yt<dt.length;Yt++){let Pt=dt[Yt];Ze?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt+1,0,0,Ae,ve,Pt.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Yt+1,Re,Ae,ve,Pt.image[Ne])}}}D(M)&&M.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),Te.__version=he.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function fi(R,M,K,_e,he,Te){let Ce=o.convert(K.format,K.colorSpace),oe=o.convert(K.type),se=P(K.internalFormat,Ce,oe,K.normalized,K.colorSpace),we=i.get(M),U=i.get(K);if(U.__renderTarget=M,!we.__hasExternalTextures){let le=Math.max(1,M.width>>Te),ne=Math.max(1,M.height>>Te);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Te,se,le,ne,M.depth,0,Ce,oe,null):t.texImage2D(he,Te,se,le,ne,0,Ce,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Y(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,he,U.__webglTexture,0,Ot(M)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_e,he,U.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function yn(R,M,K){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let _e=M.depthTexture,he=_e&&_e.isDepthTexture?_e.type:null,Te=x(M.stencilBuffer,he),Ce=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Y(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(M),Te,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(M),Te,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Te,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{let _e=M.textures;for(let he=0;he<_e.length;he++){let Te=_e[he],Ce=o.convert(Te.format,Te.colorSpace),oe=o.convert(Te.type),se=P(Te.internalFormat,Ce,oe,Te.normalized,Te.colorSpace);Y(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(M),se,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(M),se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _i(R,M,K){let _e=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(M.depthTexture);he.__renderTarget=M;let Te=_e?M.depthTexture.image[0]:M.depthTexture.image;(!he.__webglTexture||Te.width!==M.width||Te.height!==M.height)&&(Te.width=M.width,Te.height=M.height,M.depthTexture.needsUpdate=!0),_e?De(M.depthTexture,0):Ee(M.depthTexture,0);let Ce=he.__webglTexture,oe=Ot(M),se=_e?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,we=M.depthTexture.format===Un?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===wn)Y(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,se,Ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,we,se,Ce,0);else if(M.depthTexture.format===Un)Y(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,se,Ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,we,se,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(R){let M=i.get(R),K=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let _e=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),_e){let he=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,_e.removeEventListener("dispose",he)};_e.addEventListener("dispose",he),M.__depthDisposeCallback=he}M.__boundDepthTexture=_e}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)_i(M.__webglFramebuffer[_e],R,_e);else R.texture.mipmaps.length>0?_i(M.__webglFramebuffer[0],R,0):_i(M.__webglFramebuffer,R,0);else if(K){M.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[_e]),M.__webglDepthbuffer[_e]===void 0)M.__webglDepthbuffer[_e]=n.createRenderbuffer(),yn(M.__webglDepthbuffer[_e],R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer[_e];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Te)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),yn(M.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(R,M,K){let _e=i.get(R);M!==void 0&&fi(_e.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&qt(R)}function En(R){let M=R.texture,K=i.get(R),_e=i.get(M);R.addEventListener("dispose",X),k(R);let he=R.textures,Te=R.isWebGLCubeRenderTarget===!0,Ce=he.length>1;if(Ce||(_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture()),_e.__version=M.version,s.memory.textures++),Te){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let se=0;se<M.mipmaps.length;se++)K.__webglFramebuffer[oe][se]=n.createFramebuffer()}else K.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)K.__webglFramebuffer[oe]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let oe=0,se=he.length;oe<se;oe++){let we=i.get(he[oe]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&Y(R)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let se=he[oe];K.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let we=o.convert(se.format,se.colorSpace),U=o.convert(se.type),le=P(se.internalFormat,we,U,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),ne=Ot(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,le,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),yn(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,_e.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)fi(K.__webglFramebuffer[oe][se],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,se);else fi(K.__webglFramebuffer[oe],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);D(M)?A(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let oe=0,se=he.length;oe<se;oe++){let we=he[oe],U=i.get(we),le=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,U.__webglTexture),Xt(le,we),fi(K.__webglFramebuffer,R,we,n.COLOR_ATTACHMENT0+oe,le,0),D(we)&&A(le)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,_e.__webglTexture),Xt(oe,M),M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)fi(K.__webglFramebuffer[se],R,M,n.COLOR_ATTACHMENT0,oe,se);else fi(K.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,oe,0);D(M)?A(oe):M.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&qt(R)}function G(R){let M=R.textures;for(let K=0,_e=M.length;K<_e;K++){let he=M[K];if(D(he)&&he.mipmapsAutoUpdate===!0){let Te=I(R),Ce=i.get(he).__webglTexture;t.bindTexture(Te,Ce),A(Te),t.unbindTexture()}}}let sn=[];function zt(R){if(R.samples>0){if(Y(R)===!1){let M=R.textures,K=R.width,_e=R.height,he=n.COLOR_BUFFER_BIT,Te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),oe=M.length>1;if(oe)for(let we=0;we<M.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<M.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let U=i.get(M[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,K,_e,0,0,K,_e,he,n.NEAREST),l===!0&&(sn.length=0,sn.push(n.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&sn.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<M.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let U=i.get(M[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ot(R){return Math.min(r.maxSamples,R.samples)}function Y(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function At(R){let M=s.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function $e(R,M){let K=R.colorSpace,_e=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==yo&&K!==Qn&&(ft.getTransfer(K)===Nt?(_e!==ln||he!==Ri)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",K)),M}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=ae,this.getTextureUnits=V,this.setTextureUnits=Ye,this.setTexture2D=Ee,this.setTexture2DArray=Ge,this.setTexture3D=et,this.setTextureCube=De,this.rebindTextures=bn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=fi,this.useMultisampledRTT=Y,this.dispose=te}function a0(n,e){function t(i,r=Qn){let o,s=ft.getTransfer(r);if(i===Ri)return n.UNSIGNED_BYTE;if(i===Ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$o)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gl)return n.BYTE;if(i===Hl)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===Zo)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===Gi)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===Xl)return n.ALPHA;if(i===ql)return n.RGB;if(i===ln)return n.RGBA;if(i===wn)return n.DEPTH_COMPONENT;if(i===Un)return n.DEPTH_STENCIL;if(i===Jo)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===Fn)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===es)return n.RGBA_INTEGER;if(i===ts||i===is||i===ns||i===rs)if(s===Nt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ts)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===is)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ns)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ts)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===is)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ns)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===xa||i===_a||i===va)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ga)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===va)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ma||i===Sa||i===ya||i===ba||i===Ea||i===Mo||i===Ta)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ma||i===Sa)return s===Nt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ya)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ba)return o.COMPRESSED_R11_EAC;if(i===Ea)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return o.COMPRESSED_RG11_EAC;if(i===Ta)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wa||i===Aa||i===Ra||i===Ca||i===Pa||i===La||i===Da||i===Ia||i===Na||i===Ua||i===Fa||i===Oa||i===Ba||i===za)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===wa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Aa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ra)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ca)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===La)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Da)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ia)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ua)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ba)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===za)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===Ga||i===Ha)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===ka)return s===Nt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Va||i===Wa||i===So||i===Xa)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Va)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Wa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new fr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var ah=class extends $i{constructor(e,t){super();let i=this,r=null,o=1,s=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,_=null,T=typeof XRWebGLBinding<"u",m=new sh,d={},E=t.getContextAttributes(),D=null,A=null,I=[],P=[],x=new ce,w=null,k=null,F=new Fi;F.viewport=new Vt;let H=new Fi;H.viewport=new Vt;let X=[F,H],ee=new jc,O=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Ee=I[j];return Ee===void 0&&(Ee=new ms,I[j]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(j){let Ee=I[j];return Ee===void 0&&(Ee=new ms,I[j]=Ee),Ee.getGripSpace()},this.getHand=function(j){let Ee=I[j];return Ee===void 0&&(Ee=new ms,I[j]=Ee),Ee.getHandSpace()};function re(j){let Ee=P.indexOf(j.inputSource);if(Ee===-1)return;let Ge=I[Ee];Ge!==void 0&&(Ge.update(j.inputSource,j.frame,c||s),Ge.dispatchEvent({type:j.type,data:j.inputSource}))}function J(){r.removeEventListener("select",re),r.removeEventListener("selectstart",re),r.removeEventListener("selectend",re),r.removeEventListener("squeeze",re),r.removeEventListener("squeezestart",re),r.removeEventListener("squeezeend",re),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",de);for(let j=0;j<I.length;j++){let Ee=P[j];Ee!==null&&(P[j]=null,I[j].disconnect(Ee))}O=null,te=null,m.reset();for(let j in d)delete d[j];if(e.setRenderTarget(D),u=null,f=null,p=null,r=null,A=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),k!==null){let j=k.camera;j.fov=k.fov,j.zoom=k.zoom,j.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(D=e.getRenderTarget(),r.addEventListener("select",re),r.addEventListener("selectstart",re),r.addEventListener("selectend",re),r.addEventListener("squeeze",re),r.addEventListener("squeezestart",re),r.addEventListener("squeezeend",re),r.addEventListener("end",J),r.addEventListener("inputsourceschange",de),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,et=null,De=null;E.depth&&(De=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=E.stencil?Un:wn,et=E.stencil?sr:Zi);let gt={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:o};p=this.getBinding(),f=p.createProjectionLayer(gt),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new ui(f.textureWidth,f.textureHeight,{format:ln,type:Ri,depthTexture:new kn(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ge={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(r,t,Ge),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new ui(u.framebufferWidth,u.framebufferHeight,{format:ln,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),je.setContext(r),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(j){for(let Ee=0;Ee<j.removed.length;Ee++){let Ge=j.removed[Ee],et=P.indexOf(Ge);et>=0&&(P[et]=null,I[et].disconnect(Ge))}for(let Ee=0;Ee<j.added.length;Ee++){let Ge=j.added[Ee],et=P.indexOf(Ge);if(et===-1){for(let gt=0;gt<I.length;gt++)if(gt>=P.length){P.push(Ge),et=gt;break}else if(P[gt]===null){P[gt]=Ge,et=gt;break}if(et===-1)break}let De=I[et];De&&De.connect(Ge)}}function N(j,Ee){Ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let Ee=j.near,Ge=j.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(Ge=m.depthFar)),ee.near=H.near=F.near=Ee,ee.far=H.far=F.far=Ge,(O!==ee.near||te!==ee.far)&&(r.updateRenderState({depthNear:ee.near,depthFar:ee.far}),O=ee.near,te=ee.far),ee.layers.mask=j.layers.mask|6,F.layers.mask=ee.layers.mask&-5,H.layers.mask=ee.layers.mask&-3;let et=j.parent,De=ee.cameras;N(ee,et);for(let gt=0;gt<De.length;gt++)N(De[gt],et);ee.projectionMatrix.copy(F.projectionMatrix),ee.projectionMatrixInverse.copy(F.projectionMatrixInverse),k===null&&j.isPerspectiveCamera&&(k={camera:j,fov:j.fov,zoom:j.zoom}),ae(j,ee,et)};function ae(j,Ee,Ge){Ge===null?j.matrix.copy(Ee.matrixWorld):(j.matrix.copy(Ge.matrixWorld),j.matrix.invert(),j.matrix.multiply(Ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Ee.projectionMatrix),j.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=To*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ee)},this.getCameraTexture=function(j){return d[j]};let V=null;function Ye(j,Ee){if(h=Ee.getViewerPose(c||s),_=Ee,h!==null){let Ge=h.views;u!==null&&(e.setRenderTargetFramebuffer(A,u.framebuffer),e.setRenderTarget(A));let et=!1;Ge.length!==ee.cameras.length&&(ee.cameras.length=0,et=!0);for(let rt=0;rt<Ge.length;rt++){let Xt=Ge[rt],$t=null;if(u!==null)$t=u.getViewport(Xt);else{let Ti=p.getViewSubImage(f,Xt);$t=Ti.viewport,rt===0&&(e.setRenderTargetTextures(A,Ti.colorTexture,Ti.depthStencilTexture),e.setRenderTarget(A))}let Tt=X[rt];Tt===void 0&&(Tt=new Fi,Tt.layers.enable(rt),Tt.viewport=new Vt,X[rt]=Tt),Tt.matrix.fromArray(Xt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Xt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set($t.x,$t.y,$t.width,$t.height),rt===0&&(ee.matrix.copy(Tt.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),et===!0&&ee.cameras.push(Tt)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){p=i.getBinding();let rt=p.getDepthInformation(Ge[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,r.renderState)}if(De&&De.includes("camera-access")&&T){e.state.unbindTexture(),p=i.getBinding();for(let rt=0;rt<Ge.length;rt++){let Xt=Ge[rt].camera;if(Xt){let $t=d[Xt];$t||($t=new Ns,d[Xt]=$t);let Tt=p.getCameraImage(Xt);$t.sourceTexture=Tt}}}}for(let Ge=0;Ge<I.length;Ge++){let et=P[Ge],De=I[Ge];et!==null&&De!==void 0&&De.update(et,Ee,c||s)}V&&V(j,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),_=null}let je=new eh;je.setAnimationLoop(Ye),this.setAnimationLoop=function(j){V=j},this.dispose=function(){}}};var yv=new st,l0=new Qe;l0.set(-1,0,0,0,1,0,0,0,1);function c0(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,qc(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,E,D,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(m,d):d.isMeshLambertMaterial?(o(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(m,d),p(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(m,d),f(m,d),d.isMeshPhysicalMaterial&&u(m,d,A)):d.isMeshMatcapMaterial?(o(m,d),_(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),T(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,E,D):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===mi&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===mi&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),D=E.envMap,A=E.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(A)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(l0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,D){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=D*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,E){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mi&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function T(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function h0(n,e,t,i){let r={},o={};function s(E,D){let A=D.program;i.uniformBlockBinding(E,A,r[E.id])}function a(E,D){let A=r[E.id];A===void 0&&(_(E),A=l(E),r[E.id]=A,E.addEventListener("dispose",m));let I=D.program;i.updateUBOMapping(E,I);let P=e.render.frame;o[E.id]!==P&&(c(E),o[E.id]=P)}function l(E){let D=n.createBuffer(),A=E.__size,I=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,A,I),n.bindBuffer(n.UNIFORM_BUFFER,null),D}function c(E){let D=r[E.id],A=E.uniforms,I=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let P=0,x=A.length;P<x;P++){let w=A[P];if(Array.isArray(w))for(let k=0,F=w.length;k<F;k++)h(w[k],P,k,I);else h(w,P,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,D,A,I){if(f(E,D,A,I)===!0){let P=E.__offset,x=E.value;if(Array.isArray(x)){let w=0;for(let k=0;k<x.length;k++){let F=x[k],H=T(F,!0);p(F,E.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,E.__data)}}function p(E,D,A){typeof E=="number"||typeof E=="boolean"?D[A]=E:E.isMatrix3?(D[A]=E.elements[0],D[A+1]=E.elements[1],D[A+2]=E.elements[2],D[A+3]=0,D[A+4]=E.elements[3],D[A+5]=E.elements[4],D[A+6]=E.elements[5],D[A+7]=0,D[A+8]=E.elements[6],D[A+9]=E.elements[7],D[A+10]=E.elements[8],D[A+11]=0):ArrayBuffer.isView(E)?D.set(E.subarray(0,D.length-A),A):E.toArray(D,A)}function f(E,D,A,I){let P=E.value,x=D+"_"+A;if(Array.isArray(P)){I[x]===void 0&&(I[x]=[]);let w=I[x],k=!1;for(let F=0;F<P.length;F++)u(P[F],w,F)===!0&&(k=!0);return k}return u(P,I,x)}function u(E,D,A){if(D[A]===void 0)return typeof E=="number"||typeof E=="boolean"?D[A]=E:ArrayBuffer.isView(E)?D[A]=E.slice():D[A]=E.clone(),!0;{let I=D[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return D[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(I.equals(E)===!1)return I.copy(E),!0}}return!1}function _(E){let D=E.uniforms,A=0,I=16;for(let x=0,w=D.length;x<w;x++){let k=Array.isArray(D[x])?D[x]:[D[x]];for(let F=0,H=k.length;F<H;F++){let X=k[F],ee=Array.isArray(X.value)?X.value:[X.value],O=Array.isArray(D[x])||Array.isArray(X.value),te=A;for(let J=0,de=ee.length;J<de;J++){let N=ee[J],ae=T(N,O),V=A%I,Ye=V%ae.boundary,je=V+Ye;A+=Ye,je!==0&&I-je<ae.storage&&(A+=I-je),J===0&&(te=A),A+=ae.storage}let re=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new re((A-te)/Float32Array.BYTES_PER_ELEMENT),X.__offset=te}}let P=A%I;return P>0&&(A+=I-P),E.__size=A,E.__cache={},this}function T(E,D){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",E),D===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(E){let D=E.target;D.removeEventListener("dispose",m),n.deleteBuffer(r[D.id]),delete r[D.id],delete o[D.id]}function d(){for(let E in r)n.deleteBuffer(r[E]);r={},o={}}return{bind:s,update:a,dispose:d}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),br=null;function u0(){return br===null&&(br=new Cs(bv,16,16,Fn,hi),br.name="DFG_LUT",br.minFilter=Di,br.magFilter=Di,br.wrapS=Tn,br.wrapT=Tn,br.generateMipmaps=!1,br.needsUpdate=!0),br}var Ml=class{constructor(e={}){let{canvas:t=Of(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ri}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=s;let T=u,m=new Set([es,jo,Qo]),d=new Set([Ri,Zi,Ar,sr,Ko,$o]),E=new Uint32Array(4),D=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},I=null,P=null,x=[],w=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,H=!1,X=null,ee=null,O=null,te=null;this._outputColorSpace=Ki;let re=0,J=0,de=null,N=-1,ae=null,V=new Vt,Ye=new Vt,je=null,j=new xe(0),Ee=0,Ge=t.width,et=t.height,De=1,gt=null,Si=null,rt=new Vt(0,0,Ge,et),Xt=new Vt(0,0,Ge,et),$t=!1,Tt=new ur,Ti=new Tc,xi=!1,Bi=!1,fi=new st,yn=new b,_i=new Vt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function En(){return de===null?De:1}let G=i;function sn(S,z){return t.getContext(S,z)}let zt,Ot,Y,At,$e,Pe,R,M,K,_e,he,Te,Ce,oe,se,we,U,le,ne,Ae,ve,Re,Ze;try{let S={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),G===null){let z="webgl2";if(G=sn(z,S),G===null)throw sn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(S){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Et("WebGLRenderer: "+S.message),S}function xt(){zt=new Sg(G),zt.init(),ve=new a0(G,zt),Ot=new fg(G,zt,e,ve),Y=new o0(G,zt),Ot.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),ee=G.createFramebuffer(),O=G.createFramebuffer(),te=G.createFramebuffer(),At=new Eg(G),$e=new Zg,Pe=new s0(G,zt,Y,$e,Ot,ve,At),R=new Mg(F),M=new Rd(G),Re=new hg(G,M),K=new yg(G,M,At,Re),_e=new wg(G,K,M,Re,At),le=new Tg(G,Ot,Pe),se=new dg($e),he=new Yg(F,R,zt,Ot,Re,se),Te=new c0(F,$e),Ce=new Jg,oe=new e0(zt),U=new cg(F,R,Y,_e,_,l),we=new r0(F,_e,Ot),Ze=new h0(G,At,Ot,Y),ne=new ug(G,zt,At),Ae=new bg(G,zt,At),At.programs=he.programs,F.capabilities=Ot,F.extensions=zt,F.properties=$e,F.renderLists=Ce,F.shadowMap=we,F.state=Y,F.info=At}T!==Ri&&(k=new Ag(T,t.width,t.height,a,r,o));let ge=new ah(F,G);this.xr=ge,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(S){S!==void 0&&(De=S,this.setSize(Ge,et,!1))},this.getSize=function(S){return S.set(Ge,et)},this.setSize=function(S,z,Q=!0){if(ge.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=S,et=z,t.width=Math.floor(S*De),t.height=Math.floor(z*De),Q===!0&&(t.style.width=S+"px",t.style.height=z+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(Ge*De,et*De).floor()},this.setDrawingBufferSize=function(S,z,Q){Ge=S,et=z,De=Q,t.width=Math.floor(S*Q),t.height=Math.floor(z*Q),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(T===Ri){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(V)},this.getViewport=function(S){return S.copy(rt)},this.setViewport=function(S,z,Q,Z){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,z,Q,Z),Y.viewport(V.copy(rt).multiplyScalar(En()).round())},this.getScissor=function(S){return S.copy(Xt)},this.setScissor=function(S,z,Q,Z){S.isVector4?Xt.set(S.x,S.y,S.z,S.w):Xt.set(S,z,Q,Z),Y.scissor(Ye.copy(Xt).multiplyScalar(En()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(S){Y.setScissorTest($t=S)},this.setOpaqueSort=function(S){gt=S},this.setTransparentSort=function(S){Si=S},this.getClearColor=function(S){return S.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,Q=!0){let Z=0;if(S){let $=!1;if(de!==null){let me=de.texture.format;$=m.has(me)}if($){let me=de.texture.type,Fe=d.has(me),ye=U.getClearColor(),Ie=U.getClearAlpha(),He=ye.r,pt=ye.g,Rt=ye.b;Fe?(E[0]=He,E[1]=pt,E[2]=Rt,E[3]=Ie,G.clearBufferuiv(G.COLOR,0,E)):(D[0]=He,D[1]=pt,D[2]=Rt,D[3]=Ie,G.clearBufferiv(G.COLOR,0,D))}else Z|=G.COLOR_BUFFER_BIT}z&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),X=S},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),U.dispose(),Ce.dispose(),oe.dispose(),Pe.dispose(),$e.dispose(),R.dispose(),_e.dispose(),K.dispose(),Re.dispose(),Ze.dispose(),he.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ho),ge.removeEventListener("sessionend",ea),wi.stop()};function tt(S){S.preventDefault(),as("WebGLRenderer: Context Lost."),H=!0}function dt(){as("WebGLRenderer: Context Restored."),H=!1;let S=At.autoReset,z=we.enabled,Q=we.autoUpdate,Z=we.needsUpdate,$=we.type;xt(),At.autoReset=S,we.enabled=z,we.autoUpdate=Q,we.needsUpdate=Z,we.type=$}function Ne(S){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Yt(S){let z=S.target;z.removeEventListener("dispose",Yt),Pt(z)}function Pt(S){gr(S),$e.remove(S)}function gr(S){let z=$e.get(S).programs;z!==void 0&&(z.forEach(function(Q){he.releaseProgram(Q)}),S.isShaderMaterial&&he.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,Q,Z,$,me){z===null&&(z=qt);let Fe=$.isMesh&&$.matrixWorld.determinantAffine()<0,ye=ko(S,z,Q,Z,$);Y.setMaterial(Z,Fe);let Ie=Q.index,He=1;if(Z.wireframe===!0){if(Ie=K.getWireframeAttribute(Q),Ie===void 0)return;He=2}let pt=Q.drawRange,Rt=Q.attributes.position,We=pt.start*He,Dt=(pt.start+pt.count)*He;me!==null&&(We=Math.max(We,me.start*He),Dt=Math.min(Dt,(me.start+me.count)*He)),Ie!==null?(We=Math.max(We,0),Dt=Math.min(Dt,Ie.count)):Rt!=null&&(We=Math.max(We,0),Dt=Math.min(Dt,Rt.count));let vi=Dt-We;if(vi<0||vi===1/0)return;Re.setup($,Z,ye,Q,Ie);let ei,Qt=ne;if(Ie!==null&&(ei=M.get(Ie),Qt=Ae,Qt.setIndex(ei)),$.isMesh)Z.wireframe===!0?(Y.setLineWidth(Z.wireframeLinewidth*En()),Qt.setMode(G.LINES)):Qt.setMode(G.TRIANGLES);else if($.isLine){let zi=Z.linewidth;zi===void 0&&(zi=1),Y.setLineWidth(zi*En()),$.isLineSegments?Qt.setMode(G.LINES):$.isLineLoop?Qt.setMode(G.LINE_LOOP):Qt.setMode(G.LINE_STRIP)}else $.isPoints?Qt.setMode(G.POINTS):$.isSprite&&Qt.setMode(G.TRIANGLES);if($.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Qt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let zi=$._multiDrawStarts,Xe=$._multiDrawCounts,en=$._multiDrawCount,ke=Ie?M.get(Ie).bytesPerElement:1,_r=$e.get(Z).currentProgram.getUniforms();for(let Ai=0;Ai<en;Ai++)_r.setValue(G,"_gl_DrawID",Ai),Qt.render(zi[Ai]/ke,Xe[Ai])}else if($.isInstancedMesh)Qt.renderInstances(We,vi,$.count);else if(Q.isInstancedBufferGeometry){let zi=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Xe=Math.min(Q.instanceCount,zi);Qt.renderInstances(We,vi,Xe)}else Qt.render(We,vi)};function Ci(S,z,Q,Z){X!==null&&S.isNodeMaterial&&X.setObject(Z,S),xi===!0&&se.setState(S,Q,!1),S.transparent===!0&&S.side===Yi&&S.forceSinglePass===!1?(S.side=mi,S.needsUpdate=!0,fo(S,z,Z),S.side=Kn,S.needsUpdate=!0,fo(S,z,Z),S.side=Yi):fo(S,z,Z)}this.compile=function(S,z,Q=null){Q===null&&(Q=S),X!==null&&X.renderStart(S,z,Q),P=oe.get(Q),P.init(z),w.push(P),Q.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(P.pushLight($),$.castShadow&&P.pushShadow($))}),S!==Q&&S.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(P.pushLight($),$.castShadow&&P.pushShadow($))}),P.setupLights(),X!==null&&X.updateLights(P.state.lightsArray),Bi=this.localClippingEnabled,xi=se.init(this.clippingPlanes,Bi),xi===!0&&se.setGlobalState(this.clippingPlanes,z),X!==null&&we.render(P.state.shadowsArray,Q,z);let Z=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let me=$.material;if(me)if(Array.isArray(me))for(let Fe=0;Fe<me.length;Fe++){let ye=me[Fe];Ci(ye,Q,z,$),Z.add(ye)}else Ci(me,Q,z,$),Z.add(me)}),P=w.pop(),X!==null&&X.renderEnd(),Z},this.compileAsync=function(S,z,Q=null){let Z=this.compile(S,z,Q);return new Promise($=>{function me(){if(Z.forEach(function(Fe){let Ie=$e.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(Fe)}),Z.size===0){$(S);return}setTimeout(me,10)}zt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let zo=null;function js(S){zo&&zo(S)}function ho(){wi.stop()}function ea(){wi.start()}let wi=new eh;wi.setAnimationLoop(js),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(S){zo=S,ge.setAnimationLoop(S),S===null?wi.stop():wi.start()},ge.addEventListener("sessionstart",ho),ge.addEventListener("sessionend",ea),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(S,z);let Q=ge.enabled===!0&&ge.isPresenting===!0,Z=k!==null&&(de===null||Q)&&k.begin(F,de);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(z),z=ge.getCamera()),S.isScene===!0&&S.onBeforeRender(F,S,z,de),P=oe.get(S,w.length),P.init(z),P.state.textureUnits=Pe.getTextureUnits(),w.push(P),fi.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ti.setFromArrayCamera(z):Tt.setFromProjectionMatrix(fi,rn,z.reversedDepth),Bi=this.localClippingEnabled,xi=se.init(this.clippingPlanes,Bi),I=Ce.get(S,x.length),I.init(),x.push(I),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Fe=F.xr.getDepthSensingMesh();Fe!==null&&ta(Fe,z,-1/0,F.sortObjects)}ta(S,z,0,F.sortObjects),I.finish(),X!==null&&X.updateLights(P.state.lightsArray),F.sortObjects===!0&&I.sort(gt,Si),bn=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,bn&&U.addToRenderList(I,S),this.info.autoReset===!0&&this.info.reset(),xi===!0&&se.beginShadows();let $=P.state.shadowsArray;if(we.render($,S,z),xi===!0&&se.endShadows(),(Z&&k.hasRenderPass())===!1){let Fe=I.opaque,ye=I.transmissive;if(P.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(ye.length>0)for(let He=0,pt=Ie.length;He<pt;He++){let Rt=Ie[He];rr(Fe,ye,S,Rt)}bn&&U.render(S);for(let He=0,pt=Ie.length;He<pt;He++){let Rt=Ie[He];Al(I,S,Rt,Rt.viewport)}}else ye.length>0&&rr(Fe,ye,S,z),bn&&U.render(S),Al(I,S,z)}de!==null&&J===0&&(Pe.updateMultisampleRenderTarget(de),Pe.updateRenderTargetMipmap(de)),Z&&k.end(F),S.isScene===!0&&S.onAfterRender(F,S,z),Re.resetDefaultState(),N=-1,ae=null,w.pop(),w.length>0?(P=w[w.length-1],Pe.setTextureUnits(P.state.textureUnits),xi===!0&&se.setGlobalState(F.clippingPlanes,P.state.camera)):P=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,X!==null&&X.renderEnd()};function ta(S,z,Q,Z){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)Q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)P.pushLight(S),S.castShadow&&P.pushShadow(S);else if(S.isSprite){let Fe=z.isArrayCamera?Ti:Tt;if(!S.frustumCulled||S.intersectsFrustum(Fe)){Z&&_i.setFromMatrixPosition(S.matrixWorld).applyMatrix4(fi);let ye=_e.update(S),Ie=S.material;Ie.visible&&I.push(S,ye,Ie,Q,_i.z,null,z)}}else if(S.isMesh||S.isLine||S.isPoints){let Fe=z.isArrayCamera?Ti:Tt;if(!S.frustumCulled||S.intersectsFrustum(Fe)){let ye=_e.update(S),Ie=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),_i.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),_i.copy(ye.boundingSphere.center)),_i.applyMatrix4(S.matrixWorld).applyMatrix4(fi)),Array.isArray(Ie)){let He=ye.groups;for(let pt=0,Rt=He.length;pt<Rt;pt++){let We=He[pt],Dt=Ie[We.materialIndex];Dt&&Dt.visible&&I.push(S,ye,Dt,Q,_i.z,We,z)}}else Ie.visible&&I.push(S,ye,Ie,Q,_i.z,null,z)}}}let me=S.children;for(let Fe=0,ye=me.length;Fe<ye;Fe++)ta(me[Fe],z,Q,Z)}function Al(S,z,Q,Z){let{opaque:$,transmissive:me,transparent:Fe}=S;P.setupLightsView(Q),xi===!0&&se.setGlobalState(F.clippingPlanes,Q),Z&&Y.viewport(V.copy(Z)),$.length>0&&Pn($,z,Q),me.length>0&&Pn(me,z,Q),Fe.length>0&&Pn(Fe,z,Q),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function rr(S,z,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[Z.id]===void 0){let We=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[Z.id]=new ui(1,1,{generateMipmaps:!0,type:We?hi:Ri,minFilter:Nn,samples:Math.max(4,Ot.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let me=P.state.transmissionRenderTarget[Z.id],Fe=Z.viewport||V;me.setSize(Fe.z*F.transmissionResolutionScale,Fe.w*F.transmissionResolutionScale);let ye=F.getRenderTarget(),Ie=F.getActiveCubeFace(),He=F.getActiveMipmapLevel();F.setRenderTarget(me),F.getClearColor(j),Ee=F.getClearAlpha(),Ee<1&&F.setClearColor(16777215,.5),F.clear(),bn&&U.render(Q);let pt=F.toneMapping;F.toneMapping=In;let Rt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),P.setupLightsView(Z),xi===!0&&se.setGlobalState(F.clippingPlanes,Z),Pn(S,Q,Z),Pe.updateMultisampleRenderTarget(me),Pe.updateRenderTargetMipmap(me),zt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Dt=0,vi=z.length;Dt<vi;Dt++){let ei=z[Dt],{object:Qt,geometry:zi,material:Xe,group:en}=ei;if(Xe.side===Yi&&Qt.layers.test(Z.layers)){let ke=Xe.side;Xe.side=mi,Xe.needsUpdate=!0,ia(Qt,Q,Z,zi,Xe,en),Xe.side=ke,Xe.needsUpdate=!0,We=!0}}We===!0&&(Pe.updateMultisampleRenderTarget(me),Pe.updateRenderTargetMipmap(me))}F.setRenderTarget(ye,Ie,He),F.setClearColor(j,Ee),Rt!==void 0&&(Z.viewport=Rt),F.toneMapping=pt}function Pn(S,z,Q){let Z=z.isScene===!0?z.overrideMaterial:null;for(let $=0,me=S.length;$<me;$++){let Fe=S[$],{object:ye,geometry:Ie,group:He}=Fe,pt=Fe.material;pt.allowOverride===!0&&Z!==null&&(pt=Z),ye.layers.test(Q.layers)&&ia(ye,z,Q,Ie,pt,He)}}function ia(S,z,Q,Z,$,me){X!==null&&$.isNodeMaterial&&X.setObject(S,$),S.onBeforeRender(F,z,Q,Z,$,me),S.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(F,z,Q,Z,S,me),$.transparent===!0&&$.side===Yi&&$.forceSinglePass===!1?($.side=mi,$.needsUpdate=!0,F.renderBufferDirect(Q,z,Z,$,S,me),$.side=Kn,$.needsUpdate=!0,F.renderBufferDirect(Q,z,Z,$,S,me),$.side=Yi):F.renderBufferDirect(Q,z,Z,$,S,me),S.onAfterRender(F,z,Q,Z,$,me)}function uo(S){let z=0;for(let Q of S)Q.texture!==null&&z++;return z}function fo(S,z,Q){z.isScene!==!0&&(z=qt);let Z=$e.get(S),$=P.state.lights,me=P.state.shadowsArray,Fe=$.state.version,ye=he.getParameters(S,$.state,me,z,Q,P.state.lightProbeGridArray),Ie=he.getProgramCacheKey(ye),He=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let pt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=R.get(S.envMap||Z.environment,pt),Z.envMapRotation=Z.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",Yt),He=new Map,Z.programs=He,Z.programVariants=new Map);let Rt=He.get(Ie);if(Rt!==void 0){if(Z.currentProgram===Rt&&Z.lightsStateVersion===Fe)return Rl(S,ye),Rt}else ye.uniforms=he.getUniforms(S),X!==null&&S.isNodeMaterial&&X.build(S,Q,ye),S.onBeforeCompile(ye,F),Rt=he.acquireProgram(ye,Ie),He.set(Ie,Rt),Z.uniforms=ye.uniforms;let We=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(We.clippingPlanes=se.uniform),Rl(S,ye),Z.needsLights=Eh(S),Z.lightsStateVersion=Fe,Z.needsLights&&(We.ambientLightColor.value=$.state.ambient,We.lightProbe.value=$.state.probe,We.sunLights.value=$.state.sun,We.sunLightShadows.value=$.state.sunShadow,We.directionalLights.value=$.state.directional,We.directionalLightShadows.value=$.state.directionalShadow,We.spotLights.value=$.state.spot,We.spotLightShadows.value=$.state.spotShadow,We.rectAreaLights.value=$.state.rectArea,We.ltc_1.value=$.state.rectAreaLTC1,We.ltc_2.value=$.state.rectAreaLTC2,We.pointLights.value=$.state.point,We.pointLightShadows.value=$.state.pointShadow,We.hemisphereLights.value=$.state.hemi,We.sunShadowMatrix.value=$.state.sunShadowMatrix,We.sunShadowCascade.value=$.state.sunShadowCascade,We.directionalShadowMatrix.value=$.state.directionalShadowMatrix,We.spotLightMatrix.value=$.state.spotLightMatrix,We.spotLightMap.value=$.state.spotLightMap,We.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=uo(P.state.lightProbeGridArray),Z.currentProgram=Rt,Z.uniformsList=null,Rt}function Xn(S,z,Q,Z,$){let me=$e.get(S),Fe=me.currentProgram.id+","+Z+","+$,ye=me.programVariants.get(Fe);return ye===void 0?(ye=fo(S,z,Q),me.programVariants.set(Fe,ye)):(me.currentProgram=ye,me.uniformsList=null,me.outputColorSpace=Z,me.toneMapping=$),ye}function xr(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=oo.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Rl(S,z){let Q=$e.get(S);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function ko(S,z,Q,Z,$){z.isScene!==!0&&(z=qt),Pe.resetTextureUnits();let me=z.fog,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,ye=de===null?F.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ft.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,He=R.get(Z.envMap||Fe,Ie),pt=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Rt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),We=!!Q.morphAttributes.position,Dt=!!Q.morphAttributes.normal,vi=!!Q.morphAttributes.color,ei=In;Z.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ei=F.toneMapping);let Qt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,zi=Qt!==void 0?Qt.length:0,Xe=$e.get(Z),en=P.state.lights;if(xi===!0&&(Bi===!0||S!==ae)){let di=S===ae&&Z.id===N;se.setState(Z,S,di)}let ke=!1,_r=!1;Z.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==en.state.version||$.isBatchedMesh&&Xe.batching===!1||!$.isBatchedMesh&&Xe.batching===!0||$.isBatchedMesh&&Xe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Xe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Xe.instancing===!1||!$.isInstancedMesh&&Xe.instancing===!0||$.isSkinnedMesh&&Xe.skinning===!1||!$.isSkinnedMesh&&Xe.skinning===!0||$.isInstancedMesh&&Xe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xe.instancingMorph===!1&&$.morphTexture!==null||Xe.envMap!==He||Z.fog===!0&&Xe.fog!==me||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==se.numPlanes||Xe.numIntersection!==se.numIntersection)||Xe.vertexAlphas!==pt||Xe.vertexTangents!==Rt||Xe.morphTargets!==We||Xe.morphNormals!==Dt||Xe.morphColors!==vi||Xe.morphTargetsCount!==zi||Xe.numLightProbeGrids!==uo(P.state.lightProbeGridArray)?ke=!0:(Xe.outputColorSpace!==ye||Xe.toneMapping!==ei)&&(_r=!0):(ke=!0,Xe.__version=Z.version);let Ai=Xe.currentProgram;(ke===!0||_r===!0)&&(Ai=_r===!0?Xn(Z,z,$,ye,ei):fo(Z,z,$),X&&Z.isNodeMaterial&&X.onUpdateProgram(Z,Ai,Xe));let zr=!1,or=!1,Tr=!1,Ut=Ai.getUniforms(),Pi=Xe.uniforms;if(Y.useProgram(Ai.program)&&(zr=!0,or=!0,Tr=!0),Z.id!==N&&(N=Z.id,or=!0),zr||ae!==S){Y.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ut.setValue(G,"projectionMatrix",S.projectionMatrix),Ut.setValue(G,"viewMatrix",S.matrixWorldInverse);let yi=Ut.map.cameraPosition;yi!==void 0&&yi.setValue(G,yn.setFromMatrixPosition(S.matrixWorld)),Ot.logarithmicDepthBuffer&&Ut.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ut.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),ae!==S&&(ae=S,or=!0,Tr=!0)}if(Xe.needsLights&&(en.state.sunShadowMap.length>0&&Ut.setValue(G,"sunShadowMap",en.state.sunShadowMap,Pe),en.state.directionalShadowMap.length>0&&Ut.setValue(G,"directionalShadowMap",en.state.directionalShadowMap,Pe),en.state.spotShadowMap.length>0&&Ut.setValue(G,"spotShadowMap",en.state.spotShadowMap,Pe),en.state.pointShadowMap.length>0&&Ut.setValue(G,"pointShadowMap",en.state.pointShadowMap,Pe)),$.isSkinnedMesh){Ut.setOptional(G,$,"bindMatrix"),Ut.setOptional(G,$,"bindMatrixInverse");let di=$.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),Ut.setValue(G,"boneTexture",di.boneTexture,Pe))}$.isBatchedMesh&&(Ut.setOptional(G,$,"batchingTexture"),Ut.setValue(G,"batchingTexture",$._matricesTexture,Pe),Ut.setOptional(G,$,"batchingIdTexture"),Ut.setValue(G,"batchingIdTexture",$._indirectTexture,Pe),Ut.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Ut.setValue(G,"batchingColorTexture",$._colorsTexture,Pe));let Ln=Q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&le.update($,Q,Ai),(or||Xe.receiveShadow!==$.receiveShadow)&&(Xe.receiveShadow=$.receiveShadow,Ut.setValue(G,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Pi.envMapIntensity.value=z.environmentIntensity),Pi.dfgLUT!==void 0&&(Pi.dfgLUT.value=u0()),or){if(Ut.setValue(G,"toneMappingExposure",F.toneMappingExposure),Xe.needsLights&&Cl(Pi,Tr),me&&Z.fog===!0&&Te.refreshFogUniforms(Pi,me),Te.refreshMaterialUniforms(Pi,Z,De,et,P.state.transmissionRenderTarget[S.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let di=A,yi=0;for(let qn of P.state.lightProbeGridArray)qn.texture!==null&&(di.textures[yi]=qn.texture,di.min[yi]=qn.boundingBox.min,di.max[yi]=qn.boundingBox.max,di.resolution[yi]=qn.resolution,yi++);for(let qn in di)di[qn].length=yi;Pi.probesSH.value=di.textures,Pi.probesMin.value=di.min,Pi.probesMax.value=di.max,Pi.probesResolution.value=di.resolution}oo.upload(G,xr(Xe),Pi,Pe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(oo.upload(G,xr(Xe),Pi,Pe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ut.setValue(G,"center",$.center),Ut.setValue(G,"modelViewMatrix",$.modelViewMatrix),Ut.setValue(G,"normalMatrix",$.normalMatrix),Ut.setValue(G,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let di=Z.uniformsGroups;for(let yi=0,qn=di.length;yi<qn;yi++){let Ll=di[yi];Ze.update(Ll,Ai),Ze.bind(Ll,Ai)}}return Ai}function Cl(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.sunLights.needsUpdate=z,S.sunLightShadows.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Eh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(S,z,Q){let Z=$e.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),$e.get(S.texture).__webglTexture=z,$e.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let Q=$e.get(S);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,Q=0){de=S,re=z,J=Q;let Z=null,$=!1,me=!1;if(S){let ye=$e.get(S);if(ye.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(G.FRAMEBUFFER,ye.__webglFramebuffer),V.copy(S.viewport),Ye.copy(S.scissor),je=S.scissorTest,Y.viewport(V),Y.scissor(Ye),Y.setScissorTest(je),N=-1;return}else if(ye.__webglFramebuffer===void 0)Pe.setupRenderTarget(S);else if(ye.__hasExternalTextures)Pe.rebindTextures(S,$e.get(S.texture).__webglTexture,$e.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let pt=S.depthTexture;if(ye.__boundDepthTexture!==pt){if(pt!==null&&$e.has(pt)&&(S.width!==pt.image.width||S.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(S)}}let Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(me=!0);let He=$e.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[z])?Z=He[z][Q]:Z=He[z],$=!0):S.samples>0&&Pe.useMultisampledRTT(S)===!1?Z=$e.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[Q]:Z=He,V.copy(S.viewport),Ye.copy(S.scissor),je=S.scissorTest}else V.copy(rt).multiplyScalar(De).floor(),Ye.copy(Xt).multiplyScalar(De).floor(),je=$t;if(Q!==0&&(Z=ee),Y.bindFramebuffer(G.FRAMEBUFFER,Z)&&Y.drawBuffers(S,Z),Y.viewport(V),Y.scissor(Ye),Y.setScissorTest(je),$){let ye=$e.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,ye.__webglTexture,Q)}else if(me){let ye=z;for(let Ie=0;Ie<S.textures.length;Ie++){let He=$e.get(S.textures[Ie]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ie,He.__webglTexture,Q,ye)}}else if(S!==null&&Q!==0){let ye=$e.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,Q)}N=-1};function Pl(S){let z=$e.get(S);return(z.__readFormat!==S.format||z.__readType!==S.type)&&(z.__readFormat=S.format,z.__readType=S.type,z.__formatReadable=Ot.textureFormatReadable(S.format),z.__typeReadable=Ot.textureTypeReadable(S.type)),z}this.readRenderTargetPixels=function(S,z,Q,Z,$,me,Fe,ye=0){if(!(S&&S.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=$e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Y.bindFramebuffer(G.FRAMEBUFFER,Ie);try{let He=S.textures[ye],pt=He.format,Rt=He.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ye);let We=Pl(He);if(We.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Z&&Q>=0&&Q<=S.height-$&&G.readPixels(z,Q,Z,$,ve.convert(pt),ve.convert(Rt),me)}finally{let He=de!==null?$e.get(de).__webglFramebuffer:null;Y.bindFramebuffer(G.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,z,Q,Z,$,me,Fe,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=$e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(z>=0&&z<=S.width-Z&&Q>=0&&Q<=S.height-$){Y.bindFramebuffer(G.FRAMEBUFFER,Ie);let He=S.textures[ye],pt=He.format,Rt=He.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ye);let We=Pl(He);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(z,Q,Z,$,ve.convert(pt),ve.convert(Rt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let vi=de!==null?$e.get(de).__webglFramebuffer:null;Y.bindFramebuffer(G.FRAMEBUFFER,vi);let ei=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await zf(G,ei,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Dt),G.deleteSync(ei),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,Q=0){let Z=Math.pow(2,-Q),$=Math.floor(S.image.width*Z),me=Math.floor(S.image.height*Z),Fe=z!==null?z.x:0,ye=z!==null?z.y:0;Pe.setTexture2D(S,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Fe,ye,$,me),Y.unbindTexture()},this.copyTextureToTexture=function(S,z,Q=null,Z=null,$=0,me=0){let Fe,ye,Ie,He,pt,Rt,We,Dt,vi,ei=S.isCompressedTexture?S.mipmaps[me]:S.image;if(Q!==null)Fe=Q.max.x-Q.min.x,ye=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,pt=Q.min.y,Rt=Q.isBox3?Q.min.z:0;else{let Ut=Math.pow(2,-$);Fe=Math.floor(ei.width*Ut),ye=Math.floor(ei.height*Ut),S.isDataArrayTexture?Ie=ei.depth:S.isData3DTexture?Ie=Math.floor(ei.depth*Ut):Ie=1,He=0,pt=0,Rt=0}Z!==null?(We=Z.x,Dt=Z.y,vi=Z.z):(We=0,Dt=0,vi=0);let Qt=ve.convert(z.format),zi=ve.convert(z.type),Xe;z.isData3DTexture?(Pe.setTexture3D(z,0),Xe=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Pe.setTexture2DArray(z,0),Xe=G.TEXTURE_2D_ARRAY):(Pe.setTexture2D(z,0),Xe=G.TEXTURE_2D),Y.activeTexture(G.TEXTURE0),Y.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Y.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Y.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let en=Y.getParameter(G.UNPACK_ROW_LENGTH),ke=Y.getParameter(G.UNPACK_IMAGE_HEIGHT),_r=Y.getParameter(G.UNPACK_SKIP_PIXELS),Ai=Y.getParameter(G.UNPACK_SKIP_ROWS),zr=Y.getParameter(G.UNPACK_SKIP_IMAGES);Y.pixelStorei(G.UNPACK_ROW_LENGTH,ei.width),Y.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ei.height),Y.pixelStorei(G.UNPACK_SKIP_PIXELS,He),Y.pixelStorei(G.UNPACK_SKIP_ROWS,pt),Y.pixelStorei(G.UNPACK_SKIP_IMAGES,Rt);let or=S.isDataArrayTexture||S.isData3DTexture,Tr=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let Ut=$e.get(S),Pi=$e.get(z),Ln=$e.get(Ut.__renderTarget),di=$e.get(Pi.__renderTarget);Y.bindFramebuffer(G.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let yi=0;yi<Ie;yi++)or&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$e.get(S).__webglTexture,$,Rt+yi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$e.get(z).__webglTexture,me,vi+yi)),G.blitFramebuffer(He,pt,He+Fe,pt+ye,We,Dt,We+Fe,Dt+ye,G.DEPTH_BUFFER_BIT,G.NEAREST);Y.bindFramebuffer(G.READ_FRAMEBUFFER,null),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||S.isRenderTargetTexture||$e.has(S)){let Ut=$e.get(S),Pi=$e.get(z);Y.bindFramebuffer(G.READ_FRAMEBUFFER,O),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,te);for(let Ln=0;Ln<Ie;Ln++)or?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.__webglTexture,$,Rt+Ln):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ut.__webglTexture,$),Tr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pi.__webglTexture,me,vi+Ln):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pi.__webglTexture,me),$!==0?G.blitFramebuffer(He,pt,He+Fe,pt+ye,We,Dt,We+Fe,Dt+ye,G.COLOR_BUFFER_BIT,G.NEAREST):Tr?G.copyTexSubImage3D(Xe,me,We,Dt,vi+Ln,He,pt,Fe,ye):G.copyTexSubImage2D(Xe,me,We,Dt,He,pt,Fe,ye);Y.bindFramebuffer(G.READ_FRAMEBUFFER,null),Y.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Tr?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(Xe,me,We,Dt,vi,Fe,ye,Ie,Qt,zi,ei.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Xe,me,We,Dt,vi,Fe,ye,Ie,Qt,ei.data):G.texSubImage3D(Xe,me,We,Dt,vi,Fe,ye,Ie,Qt,zi,ei):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,me,We,Dt,Fe,ye,Qt,zi,ei.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,me,We,Dt,ei.width,ei.height,Qt,ei.data):G.texSubImage2D(G.TEXTURE_2D,me,We,Dt,Fe,ye,Qt,zi,ei);Y.pixelStorei(G.UNPACK_ROW_LENGTH,en),Y.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ke),Y.pixelStorei(G.UNPACK_SKIP_PIXELS,_r),Y.pixelStorei(G.UNPACK_SKIP_ROWS,Ai),Y.pixelStorei(G.UNPACK_SKIP_IMAGES,zr),me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Xe),Y.unbindTexture()},this.initRenderTarget=function(S){$e.get(S).__webglFramebuffer===void 0&&Pe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Pe.setTextureCube(S,0):S.isData3DTexture?Pe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Pe.setTexture2DArray(S,0):Pe.setTexture2D(S,0),Y.unbindTexture()},this.resetState=function(){re=0,J=0,de=null,Y.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var f0={type:"change"},Pu={type:"start"},p0={type:"end"},lh=new zn,d0=new fn,Ev=Math.cos(70*Oh.DEG2RAD),Wi=new b,Cn=2*Math.PI,Kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cu=1e-6,ch=class extends ml{constructor(e,t=null){super(e,t),this.state=Kt.NONE,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:go.ROTATE,MIDDLE:go.DOLLY,RIGHT:go.PAN},this.touches={ONE:xo.ROTATE,TWO:xo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new hn,this._lastTargetPosition=new b,this._quat=new hn().setFromUnitVectors(e.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new b,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new b,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Tv.bind(this),this._onPointerUp=Av.bind(this),this._onContextMenu=Nv.bind(this),this._onMouseWheel=Pv.bind(this),this._onKeyDown=Lv.bind(this),this._onTouchStart=Dv.bind(this),this._onTouchMove=Iv.bind(this),this._onMouseDown=Rv.bind(this),this._onMouseMove=Cv.bind(this),this._interceptControlDown=Uv.bind(this),this._interceptControlUp=Fv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Kt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(f0),this.update(),this.state=Kt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wi.copy(t).sub(this.target),Wi.applyQuaternion(this._quat),this._spherical.setFromVector3(Wi),this.autoRotate&&this.state===Kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),r<-Math.PI?r+=Cn:r>Math.PI&&(r-=Cn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=s!=this._spherical.radius}if(Wi.setFromSpherical(this._spherical),Wi.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let a=Wi.length();s=this._clampDistance(a*this._scale);let l=a-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new b(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),s=Wi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(lh.origin.copy(this.object.position),lh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lh.direction))<Ev?this.object.lookAt(this.target):(d0.setFromNormalAndCoplanarPoint(this.object.up,this.target),lh.intersectPlane(d0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Cu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cu||this._lastTargetPosition.distanceToSquared(this.target)>Cu?(this.dispatchEvent(f0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wi.setFromMatrixColumn(t,0),Wi.multiplyScalar(-e),this._panOffset.add(Wi)}_panUp(e,t){this.screenSpacePanning===!0?Wi.setFromMatrixColumn(t,1):(Wi.setFromMatrixColumn(t,0),Wi.crossVectors(this.object.up,Wi)),Wi.multiplyScalar(e),this._panOffset.add(Wi)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Wi.copy(r).sub(this.target);let o=Wi.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,o=t-i.top,s=i.width,a=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(s,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Tv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Av(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(p0),this.state=Kt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Rv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case go.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Kt.DOLLY;break;case go.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Kt.ROTATE}break;case go.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Kt.PAN}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(Pu)}function Cv(n){switch(this.state){case Kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Pv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Kt.NONE||(n.preventDefault(),this.dispatchEvent(Pu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(p0))}function Lv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Dv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xo.ROTATE:if(this.enableRotate===!1){this.state=Kt.NONE;break}this._handleTouchStartRotate(n),this.state=Kt.TOUCH_ROTATE;break;case xo.PAN:if(this.enablePan===!1){this.state=Kt.NONE;break}this._handleTouchStartPan(n),this.state=Kt.TOUCH_PAN;break;default:this.state=Kt.NONE}break;case 2:switch(this.touches.TWO){case xo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Kt.TOUCH_DOLLY_PAN;break;case xo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Kt.TOUCH_DOLLY_ROTATE;break;default:this.state=Kt.NONE}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(Pu)}function Iv(n){switch(this._trackPointer(n),this.state){case Kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Kt.NONE}}function Nv(n){this.enabled!==!1&&n.preventDefault()}function Uv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ov=new Fr(-1,1,1,-1,0,1),Lu=class extends Mt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},Bv=new Lu,so=class{constructor(e){this._mesh=new lt(Bv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ov)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hh=class extends Gn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Sr.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new so(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sl=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let s,a;this.inverse?(s=0,a=1):(s=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),o.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(r.EQUAL,1,4294967295),o.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),o.buffers.stencil.setLocked(!0)}},uh=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hh(Zs),this.copyPass.material.blending=$n,this.timer=new dl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,o=this.passes.length;r<o;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sl!==void 0&&(s instanceof Sl?i=!0:s instanceof uh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dh=class extends Gn{constructor(e,t,i=null,r=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let o,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var m0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ks=class n extends Gn{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new ui(o,s,{type:hi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new ui(o,s,{type:hi,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new ui(o,s,{type:hi,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),s=Math.round(s/2)}let a=m0;this.highPassUniforms=Sr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Sr.clone(Zs.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,premultipliedAlpha:!0,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new Ni,this._fsQuad=new so(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,r),this.renderTargetsVertical[o].setSize(i,r),this.separableBlurMaterials[o].uniforms.invSize.value=new ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=s}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(i*i))/i);let r=[],o=[];for(let s=1;s<e;s+=2){let a=t[s],l=s+1<e?t[s+1]:0,c=a+l;r.push((s*a+(s+1)*l)/c),o.push(c)}return new jt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ks.BlurDirectionX=new ce(1,0);Ks.BlurDirectionY=new ce(0,1);var yl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ph=class extends Gn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Sr.clone(yl.uniforms),this.material=new Uo({name:yl.name,uniforms:this.uniforms,vertexShader:yl.vertexShader,fragmentShader:yl.fragmentShader}),this._fsQuad=new so(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ho?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Tl=[{k:"google",n:"Google, every product",d:"3.2 quadrillion tokens a month, May 2026",v:32e14/30},{k:"api",n:"Google\u2019s API alone",d:"Nearly 32 billion tokens a minute, Oct 2026",v:32e9*1440},{k:"billion",n:"A billion people, one answer each",d:"1,000 tokens apiece, every day. My scenario",v:1e12},{k:"agent",n:"One heavy coding agent",d:"50 million tokens a day. My scenario",v:5e7}],Qs=[{k:"h100",n:"H100",sys:"DGX H100: 8 GPUs, 10.2 kW",kw:10.2/8,rack:32,rackNote:"4 servers a rack",thr:2e3,led:6990079,thrNote:"My estimate. NVIDIA puts B200 at more than 4\xD7 H200 on Llama 3.3 70B, and H100 is no faster than H200."},{k:"b200",n:"B200",sys:"DGX B200: 8 GPUs, about 14.3 kW",kw:14.3/8,rack:32,rackNote:"4 servers a rack",thr:1e4,led:9300191,thrNote:"NVIDIA, InferenceMAX: Llama 3.3 70B at 50 tokens a second per user."},{k:"gb200",n:"GB200 NVL72",sys:"72 GPUs in one rack, about 120 kW",kw:120/72,rack:72,rackNote:"72 GPUs a rack",thr:1e4,led:4183752,thrNote:"My estimate, from NVIDIA\u2019s 4\xD7 per-GPU throughput over H200."},{k:"gb300",n:"GB300 NVL72",sys:"72 GPUs in one rack, 132\u2013140 kW",kw:136/72,rack:72,rackNote:"72 GPUs a rack",thr:15e3,led:6285496,thrNote:"My estimate, from NVIDIA\u2019s 1.5\xD7 over GB200."}],Bu=[{k:"7ha",n:"Gas turbine",m:"GE Vernova 7HA.03",sing:"GE Vernova 7HA.03 gas turbine",plur:"GE Vernova 7HA.03 gas turbines",one:"turbine",many:"turbines",mw:430,shape:"turbine",gas:!0,link:["molecules","Molecules are easy. Machines are hard."],nudge:"The gas is the easy part. The wait is for a turbine slot."},{k:"lm6000",n:"Aeroderivative",m:"GE Vernova LM6000PF+",sing:"GE Vernova LM6000 turbine",plur:"GE Vernova LM6000 turbines",one:"turbine",many:"turbines",mw:56.9,shape:"aero",gas:!0,link:["molecules","Molecules are easy. Machines are hard."],nudge:"Smaller units, more of them, same gas."},{k:"bloom",n:"Fuel cells",m:"Bloom Energy Server",sing:"Bloom Energy Server",plur:"Bloom Energy Servers",one:"Energy Server",many:"Energy Servers",mw:.325,shape:"cell",gas:!0,link:["bloom","The power plant that ships like a server."],nudge:"Each one is a 325 kW box that ships like a server and skips the turbine queue."},{k:"ap1000",n:"Reactor",m:"Westinghouse AP1000",sing:"Westinghouse AP1000 reactor",plur:"Westinghouse AP1000 reactors",one:"reactor",many:"reactors",mw:1117,shape:"reactor",probe:"Nuclear is the 2030s answer to a 2020s problem.",nudge:"Restarts land this decade. Most new reactors land in the next one."}],zv=[{v:2400,t:"H200 \xB7 Llama 70B"},{v:1e4,t:"B200 \xB7 Llama 70B"},{v:3e4,t:"B200 \xB7 gpt-oss"},{v:6e4,t:"B200 peak"}],kv=1200,g0=6,x0=17,gh=Math.log10(500),Iu=5,Bo=(n,e)=>n.find(t=>t.k===e)||n[0],_0={t:Tl[0].v,chip:"gb200",thr:1e4,u:.5,pue:1.09,src:"7ha",preset:"google"};function Gv(n){let e=Bo(Qs,n.chip),t=Bo(Bu,n.src),i=n.t/86400,r=i/(n.thr*n.u),o=r/e.rack,s=r*e.kw/1e3,a=s*n.pue,l=a/t.mw,c=Math.max(1,Math.ceil(l-1e-9)),h=e.kw*1e3*n.pue/(n.thr*n.u);return{c:e,p:t,tps:i,chips:r,racks:o,itMW:s,facMW:a,units:l,build:c,jTok:h,whAnswer:h*1e3/3600,abilene:a/kv,halls:o<1?0:Math.ceil(o/El),many:l>=1}}var yt={w:.6,d:1.2,h:2.3},Nu=40,v0=16,El=Nu*2*v0,$s=3,mh=3,bl=1,Hv=1.2,dr=7,Hn=10,nr=3.4,Vv=[[1e15,"quadrillion"],[1e12,"trillion"],[1e9,"billion"],[1e6,"million"],[1e3,"thousand"]],ai=(n,e=3)=>{if(n===0)return"0";let t=Math.max(0,e-1-Math.floor(Math.log10(Math.abs(n)))),i=Math.min(t,Math.abs(n)<1?8:2);return(+n.toFixed(i)).toLocaleString("en-US",{maximumFractionDigits:i})},co=(n,e=3)=>{for(let[t,i]of Vv)if(n>=t*.9995&&(t>=1e6||n<1e6))return t===1e3?Math.round(n).toLocaleString("en-US"):`${ai(n/t,e)} ${i}`;return ai(n,e)},lo=n=>n>=1e6?co(n):n>=10?Math.round(n).toLocaleString("en-US"):ai(n,2),Vn=n=>n>=1e3?`${ai(n/1e3)} GW`:n>=1?`${ai(n)} MW`:n>=.001?`${ai(n*1e3)} kW`:`${ai(n*1e6)} W`,xh=n=>n>=1?`${ai(n)} J`:`${ai(n*1e3)} mJ`,M0=n=>n>=1?`${ai(n)} Wh`:`${ai(n*1e3)} mWh`,Uu=n=>`${Math.round(n*100)}%`,gn=n=>Math.round(n).toLocaleString("en-US"),Oo=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Js=n=>n.many?gn(n.build):n.units>=.01?`${Math.round(n.units*100)}%`:`${ai(n.units*100,2)}%`,Wv=n=>n.many?`${n.build===1?n.p.sing:n.p.plur} to build`:`of one ${n.p.sing}`;function Xv(){let n=new URLSearchParams(location.search),e={..._0},t=(a,l,c)=>{let h=parseFloat(n.get(a));return isFinite(h)?Math.min(c,Math.max(l,h)):null},i=t("t",10**g0,10**x0);i&&(e.t=i,e.preset=(Tl.find(a=>Math.abs(a.v-i)/a.v<.001)||{}).k||null),n.get("chip")&&Qs.some(a=>a.k===n.get("chip"))&&(e.chip=n.get("chip"),e.thr=Bo(Qs,e.chip).thr);let r=t("thr",10**gh,10**Iu);r&&(e.thr=r);let o=t("u",10,100);o&&(e.u=o/100);let s=t("pue",1.05,1.6);return s&&(e.pue=s),n.get("src")&&Bu.some(a=>a.k===n.get("src"))&&(e.src=n.get("src")),e}function qv(n){let e=new URLSearchParams({t:n.t.toPrecision(4).replace("e+","e"),chip:n.chip,thr:Math.round(n.thr),u:Math.round(n.u*100),pue:n.pue.toFixed(2),src:n.src});try{history.replaceState(null,"",`${location.pathname}?${e}${location.hash}`)}catch{}}var Wn=[{k:"token",n:"Token",name:"One token",tone:"c"},{k:"rack",n:"Rack",name:"One rack",tone:"c"},{k:"hall",n:"Hall",name:"The hall",tone:"c"},{k:"campus",n:"Campus",name:"The campus",tone:"p"},{k:"power",n:"Power",name:"The power",tone:"p"},{k:"all",n:"All",name:"All of it",tone:"p"}];function S0(n,e,t){let i=e.c,r=e.p;if(n==="token")return{big:xh(e.jTok),txt:`What one token costs at the wall, counting the chip, its share of the server and the cooling. A 1,000-token answer is ${M0(e.whAnswer)}. Google measured 0.24 Wh for its median prompt.`};if(n==="rack"){let o=e.racks<1?` This load keeps ${ai(e.chips,2)} of its ${i.rack} GPUs busy, lit here.`:"";return{big:`${ai(i.kw*i.rack,3)} kW`,txt:`One ${i.n} rack, ${i.rack} GPUs. At ${gn(t.thr)} tokens a second each and ${Uu(t.u)} load, it serves ${co(t.thr*t.u*i.rack)} tokens a second.${o}`}}if(n==="hall")return e.racks<1?{big:`${ai(e.racks,2)} racks`,txt:`Less than one rack: the work of ${ai(e.chips,2)} chips. A hall like the one behind it holds ${gn(El)} racks.`}:{big:`${lo(e.racks)} racks`,txt:`${lo(e.chips)} chips. A hall like this holds ${gn(El)} racks, so this load ${e.halls===1?"fits in one":`fills ${gn(e.halls)}`}.`};if(n==="campus"){let o=e.abilene>=.01?`${ai(e.abilene,2)}\xD7 Stargate Abilene, planned at 1.2 GW.`:"Under 1% of Stargate Abilene, planned at 1.2 GW.";return{big:Vn(e.facMW),txt:`${Vn(e.itMW)} for the chips, plus ${Math.round((t.pue-1)*100)}% for cooling and losses. ${o}`}}if(n==="power"){let o=e.many?`${Vn(e.facMW)} of load is ${ai(e.units,3)} ${e.units===1?r.one:r.many} at full output, so you build ${gn(e.build)}.`:`${Vn(e.facMW)} of load, a sliver of one ${r.one}.`;return{big:Js(e),txt:`${o} ${r.nudge}`}}return{big:Js(e),txt:`${co(t.t)} tokens a day \u2192 ${lo(e.chips)} chips \u2192 ${lo(e.racks)} racks \u2192 ${Vn(e.facMW)} \u2192 ${Js(e)} ${e.many?e.build===1?r.one:r.many:`of one ${r.one}`}.`}}var ct=(n,e=document)=>e.querySelector(n),pr=(n,e=document)=>[...e.querySelectorAll(n)],Wt=Xv(),y0=ct("#panel");y0.innerHTML=`
  <section class="ctl">
    <div class="ctl-h"><h3>Tokens served a day</h3><output id="oT"></output></div>
    <input type="range" id="rT" min="${g0}" max="${x0}" step="0.01" aria-label="Tokens served a day, on a log scale">
    <div class="scale"><span>1 million</span><span>1 trillion</span><span>100 quadrillion</span></div>
    <div class="presets" role="group" aria-label="Scenarios">${Tl.map(n=>`<button type="button" data-k="${n.k}"><b>${n.n}</b><small>${n.d}</small></button>`).join("")}</div>
  </section>
  <section class="ctl">
    <div class="ctl-h"><h3>Chip</h3><output id="oC"></output></div>
    <div class="seg" role="group" aria-label="Chip">${Qs.map(n=>`<button type="button" data-k="${n.k}">${n.n}</button>`).join("")}</div>
  </section>
  <section class="ctl">
    <div class="ctl-h"><h3>Tokens a second, per chip</h3><output id="oThr"></output></div>
    <div class="rail-wrap"><input type="range" id="rThr" min="${gh}" max="${Iu}" step="0.005" aria-label="Tokens a second each chip serves">
      <div class="ticks" aria-hidden="true">${zv.map((n,e)=>`<i class="${e%2?"lo":""}" style="left:${((Math.log10(n.v)-gh)/(Iu-gh)*100).toFixed(2)}%"><span>${n.t}</span></i>`).join("")}</div></div>
    <p class="note" id="nThr"></p>
  </section>
  <section class="ctl two">
    <div><div class="ctl-h"><h3>Average load</h3><output id="oU"></output></div>
      <input type="range" id="rU" min="10" max="100" step="1" aria-label="Average share of capacity in use">
      <p class="note">My assumption. Fleets are built for the peak, not the average.</p></div>
    <div><div class="ctl-h"><h3>Cooling overhead (PUE)</h3><output id="oP"></output></div>
      <input type="range" id="rP" min="1.05" max="1.6" step="0.01" aria-label="Power usage effectiveness">
      <p class="note">Google\u2019s fleet averaged 1.09 in 2025. Newer liquid-cooled sites run 1.1 to 1.3.</p></div>
  </section>
  <section class="ctl">
    <div class="ctl-h"><h3>Power it with</h3></div>
    <div class="srcs" role="group" aria-label="Power source">${Bu.map(n=>`<button type="button" data-k="${n.k}"><b>${n.n}</b><small>${n.m} \xB7 ${Vn(n.mw)}</small></button>`).join("")}</div>
    <p class="note" id="nSrc"></p>
  </section>
  <section class="bom" aria-labelledby="bomH">
    <h3 id="bomH">The bill of materials</h3>
    <ol id="bom"></ol>
  </section>
  <div class="acts"><button type="button" id="share">Copy a link to this scenario</button><button type="button" id="reset" class="quiet">Reset</button></div>`;var _h=ct("#rT"),vh=ct("#rThr"),Mh=ct("#rU"),Sh=ct("#rP"),Oi="all";function Yv(){_h.value=Math.log10(Wt.t),vh.value=Math.log10(Wt.thr),Mh.value=Math.round(Wt.u*100),Sh.value=Wt.pue,pr(".presets button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.k===Wt.preset))),pr(".seg button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.k===Wt.chip))),pr(".srcs button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.k===Wt.src))),[_h,vh,Mh,Sh].forEach(n=>n.style.setProperty("--f",`${((n.value-n.min)/(n.max-n.min)*100).toFixed(2)}%`))}var yh=null;function Er(n){let e=yh,t=Wn.find(l=>l.k===n),i=Wn.indexOf(t),{big:r,txt:o}=S0(n,e,Wt);ct("#card").classList.toggle("pw",t.tone==="p"),ct("#cNo").textContent=`${i+1} of ${Wn.length}`,ct("#cName").textContent=t.name,ct("#cBig").textContent=r,ct("#cTxt").textContent=o,ct("#prev").disabled=i===0;let a=Wn[i+1];ct("#nextTxt").textContent=a?`Next: ${a.name}`:document.body.classList.contains("open")?"Start again at one token":"Now tune the numbers",pr("#chaps button").forEach((l,c)=>{if(l.setAttribute("aria-pressed",String(l.dataset.k===n)),l.classList.toggle("past",c<i),l.dataset.k===n&&pn){let h=l.parentNode;h.scrollTo({left:l.offsetLeft-(h.clientWidth-l.offsetWidth)/2,behavior:mn?"auto":"smooth"})}})}function b0(){let n=Gv(Wt),e=n.c,t=n.p;yh=n,ct("#oT").textContent=co(Wt.t),ct("#oC").textContent=e.sys,ct("#oThr").textContent=gn(Wt.thr);let i=Math.abs(Wt.thr-e.thr)/e.thr<.01;ct("#nThr").innerHTML=i?Oo(e.thrNote):`You\u2019ve set your own number. <button type="button" class="link" id="bench">Use the ${Oo(e.n)} default (${gn(e.thr)})</button>`,ct("#oU").textContent=Uu(Wt.u),ct("#oP").textContent=Wt.pue.toFixed(2),ct("#nSrc").innerHTML=t.link?`Ties to my thesis <a href="../#${t.link[0]}">${Oo(t.link[1])}</a>`:`A thesis I\u2019m still testing: <em>${Oo(t.probe)}</em>`,ct("#aBig").textContent=Js(n),ct("#aWhat").textContent=Wv(n);let r=[["Tokens a day",co(Wt.t),Wt.preset?Bo(Tl,Wt.preset).n:"Your number"],["Tokens a second",co(n.tps),"\xF7 86,400 seconds"],["Chips",lo(n.chips),`\xF7 (${gn(Wt.thr)} a second \xD7 ${Uu(Wt.u)} load)`],["Racks",lo(n.racks),`\xF7 ${e.rack} GPUs a rack (${e.rackNote.replace(/ a rack$/,"")})`],["IT power",Vn(n.itMW),`\xD7 ${ai(e.kw,3)} kW a chip, with its share of the server`],["Facility power",Vn(n.facMW),`\xD7 ${Wt.pue.toFixed(2)} PUE for cooling and losses`],[t.many[0].toUpperCase()+t.many.slice(1),n.many?`${ai(n.units,3)} \u2192 build ${gn(n.build)}`:`${ai(n.units,2)} of one`,`\xF7 ${Vn(t.mw)} each`],["Per token, at the wall",xh(n.jTok),`A 1,000-token answer: ${M0(n.whAnswer)}. Google measured 0.24 Wh for its median prompt.`],["Against Abilene",n.abilene>=.01?`${ai(n.abilene,2)}\xD7`:"under 1%","Stargate Abilene is planned at 1.2 GW"]],o=pr("#bom li b").map(s=>s.textContent);ct("#bom").innerHTML=r.map(([s,a,l],c)=>`<li style="--i:${c}"${o.length&&o[c]!==a?' class="flash"':""}><span class="k">${Oo(s)}</span><b>${Oo(a)}</b><span class="n">${Oo(l)}</span></li>`).join(""),Yv(),qv(Wt),pr("#chaps button").forEach(s=>{ct("small",s).textContent=s.dataset.k==="all"?"overview":S0(s.dataset.k,n,Wt).big}),Er(Oi),mr&&mr.update(n,Wt)}var Br=(n,e)=>{Object.assign(Wt,n),b0(),mr&&mr.settle(e)};_h.addEventListener("input",()=>Br({t:10**+_h.value,preset:null}));vh.addEventListener("input",()=>Br({thr:10**+vh.value}));Mh.addEventListener("input",()=>Br({u:+Mh.value/100}));Sh.addEventListener("input",()=>Br({pue:+Sh.value}));pr(".presets button").forEach(n=>n.addEventListener("click",()=>Br({t:Bo(Tl,n.dataset.k).v,preset:n.dataset.k},!0)));pr(".seg button").forEach(n=>n.addEventListener("click",()=>Br({chip:n.dataset.k,thr:Bo(Qs,n.dataset.k).thr},!0)));pr(".srcs button").forEach(n=>n.addEventListener("click",()=>Br({src:n.dataset.k},!0)));y0.addEventListener("click",n=>{n.target.closest("#bench")&&Br({thr:Bo(Qs,Wt.chip).thr})});ct("#reset").addEventListener("click",()=>Br({..._0},!0));ct("#share").addEventListener("click",async()=>{let n=ct("#share");try{await navigator.clipboard.writeText(location.href),n.textContent="Link copied"}catch{n.textContent="Copy the address bar to share"}setTimeout(()=>{n.textContent="Copy a link to this scenario"},2200)});var bh=()=>matchMedia("(min-width: 1180px)").matches,E0=ct("#tune");function wl(n){document.body.classList.toggle("open",n),E0.setAttribute("aria-expanded",String(n)),mr&&mr.frameSide(),yh&&Er(Oi)}E0.addEventListener("click",()=>wl(!document.body.classList.contains("open")));ct("#close").addEventListener("click",()=>{wl(!1),Er(Oi)});addEventListener("keydown",n=>{n.key==="Escape"&&document.body.classList.contains("open")&&!bh()&&wl(!1)});ct("#chaps").innerHTML=Wn.map(n=>`<button type="button" data-k="${n.k}" class="${n.tone==="p"?"pw":""}" aria-pressed="false"><b>${n.n}</b><small></small></button>`).join("");function Or(n){Oi=n,Er(n),mr&&mr.visit(n),!bh()&&document.body.classList.contains("open")&&wl(!1)}pr("#chaps button").forEach(n=>n.addEventListener("click",()=>Or(n.dataset.k)));var Fu=matchMedia("(max-width:760px) and (pointer:coarse)"),ao=!1,Ou=null;function zu(n,e){ao=n;let t=ct(".app"),i=ct("#explore");t.classList.toggle("locked",n),i.setAttribute("aria-pressed",String(!n)),ct("span",i).textContent=n?"Explore in 3D":"Done",Ou&&Ou(n),!n&&e&&t.getBoundingClientRect().top<-4&&scrollTo({top:0,behavior:mn?"auto":"smooth"})}function Zv(){let n=ct("#explore");n.classList.remove("nudge"),n.offsetWidth,n.classList.add("nudge")}ct("#explore").addEventListener("click",()=>zu(!ao,!0));var T0=ct("#chaps"),ku=()=>{let n=T0;n.classList.toggle("fl",n.scrollLeft>2),n.classList.toggle("fr",n.scrollLeft<n.scrollWidth-n.clientWidth-2)};T0.addEventListener("scroll",ku,{passive:!0});addEventListener("resize",ku);requestAnimationFrame(ku);zu(Fu.matches);Fu.addEventListener("change",()=>zu(Fu.matches));var w0=n=>{let e=Wn.findIndex(t=>t.k===Oi);return Wn[Math.min(Wn.length-1,Math.max(0,e+n))].k};ct("#prev").addEventListener("click",()=>Or(w0(-1)));ct("#next").addEventListener("click",()=>{if(Oi!=="all")return Or(w0(1));document.body.classList.contains("open")?Or("token"):(wl(!0),Er(Oi))});ct("#recenter").addEventListener("click",()=>Or(Oi));var Kv=ct("#nav"),A0=()=>Kv.classList.toggle("solid",scrollY>40);addEventListener("scroll",A0,{passive:!0});A0();addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input, textarea, select"))return;let e=Wn.findIndex(t=>t.k===Oi);(n.key==="ArrowRight"||n.key==="]")&&(n.preventDefault(),Or(Wn[Math.min(Wn.length-1,e+1)].k)),(n.key==="ArrowLeft"||n.key==="[")&&(n.preventDefault(),Or(Wn[Math.max(0,e-1)].k))});var Du=["\u2581the","\u2581power","ing","\u2581of","\u2581AI","token","\u2581a","?","\u2581MW","ine","\u2581turb","\u2581chip","\u2581rack","GPU","\u2581is","s","\u2581to","42","\u2581answer","ed","\u2581heat","\u2581grid","\u2581gas","\u2581watt","{","}","def","=>","\u2581hello","\u2581why","\u2581and","\u2581model","\u2581data","er","\u2581build","\u2581slot","\u2581fuel","\u2581cell","\u2581DC","\u2581kW","...","\u2581it","\u2581in","\u2581we","\u2581you","ly","\u2581not","\u2581new","\u2581fast","\u2581cool","\u2581air","\u2581light","\u2581code","\u2581line","\u2581Echo","##","\u2581world","\u2581time","\u2581up","\u2581out","\u2581for","\u2581next","\u2581yes","!"],mn=matchMedia("(prefers-reduced-motion: reduce)").matches,pn=matchMedia("(max-width: 760px)").matches,mr=null;bh()&&document.body.classList.add("open");try{mr=$v()}catch{document.body.classList.add("no-gl")}b0();mr?mr.start():document.body.classList.remove("intro");function $v(){let n=ct("#stage"),e=ct("#cv"),t=new Ml({canvas:e,antialias:!0,powerPreference:"high-performance"});if(!t.capabilities.isWebGL2)throw new Error("WebGL 2 is needed");let i=Math.min(devicePixelRatio||1,pn?1.6:1.75);t.setPixelRatio(i),t.toneMapping=Wr,t.toneMappingExposure=1.08,t.outputColorSpace=Ki;let r=new Qa;r.background=new xe(264723),r.fog=new Ja(1124925,4e-4);let o=new Fi(40,1,.05,8e4),s=new ch(o,e);s.enableDamping=!0,s.dampingFactor=.075,s.enablePan=!0,s.screenSpacePanning=!1;let a=g=>{e.style.touchAction=g?"pan-y":"none"};s.enabled=!ao,a(ao),Ou=g=>{a(g),me||(s.enabled=!g)},s.maxPolarAngle=Math.PI*.485,s.minDistance=1.2,s.maxDistance=14e3,s.zoomSpeed=.9,s.rotateSpeed=.5,s.autoRotateSpeed=.22;let l=null,c=null;try{l=new fh(t,new ui(4,4,{type:hi,samples:pn?0:4})),l.addPass(new dh(r,o)),c=new Ks(new ce(256,256),.6,.5,.95),l.addPass(c),l.addPass(new ph)}catch{l=null}let h=(g,v,y={})=>new jt({vertexShader:g,fragmentShader:v,depthWrite:!1,depthTest:!1,fog:!1,...y}),p=new xe(1456720),f=new xe(1124925),u=new lt(new Nr(100,48,24),h("varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }",`uniform vec3 top, mid, hor, warm, wdir; varying vec3 vD;
     void main(){ vec3 d = normalize(vD); float h = d.y;
       vec3 c = mix(hor, mid, smoothstep(-.01, .14, h)); c = mix(c, top, smoothstep(.1, .7, h));
       float w = pow(max(dot(normalize(vec3(d.x, 0., d.z) + 1e-5), wdir), 0.), 4.) * (1. - smoothstep(-.02, .2, h));
       c += warm * w * .2; if (h < -.01) c = hor * .7;
       gl_FragColor = vec4(c, 1.); }`,{side:mi,uniforms:{top:{value:new xe(132363)},mid:{value:new xe(464682)},hor:{value:p},warm:{value:new xe(16029562)},wdir:{value:new b(-1,0,-.4).normalize()}}}));u.renderOrder=-10,u.frustumCulled=!1,r.add(u);let _=new Mt,T=[],m=[];for(let g=0;g<(pn?900:1800);g++){let v=Math.random()*2-1,y=Math.random()*Math.PI*2,C=.03+Math.pow(Math.random(),.7)*.97,B=Math.sqrt(1-C*C);T.push(Math.cos(y)*B*95,C*95,Math.sin(y)*B*95),m.push(.6+Math.pow(Math.random(),6)*2.4)}_.setAttribute("position",new qe(T,3)),_.setAttribute("aS",new qe(m,1));let d=new Do(_,h("attribute float aS; uniform float pr; varying float vA; void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; gl_PointSize = aS * pr; vA = clamp(aS / 2.6, .15, 1.) * smoothstep(.0, .25, normalize(position).y); }","varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(.72, .82, .95) * vA * (1. - d * 1.6), 1.); }",{blending:Jn,uniforms:{pr:{value:i}}}));d.renderOrder=-9,d.frustumCulled=!1,r.add(d);let E=new Mt,D=[],A=[],I=240;for(let g=0;g<=I;g++){let v=g/I*Math.PI*2,y=.9+Math.sin(v*3+1)*.7+Math.sin(v*7.3)*.45+Math.sin(v*17.1+2)*.22+Math.max(0,Math.sin(v*1.7-.6))*1.6;if(D.push(Math.cos(v)*92,-1,Math.sin(v)*92,Math.cos(v)*92,Math.max(.25,y),Math.sin(v)*92),g<I){let C=g*2;A.push(C,C+1,C+2,C+1,C+3,C+2)}}E.setAttribute("position",new qe(D,3)),E.setIndex(A);let P=new lt(E,h("varying float vY; void main(){ vY = position.y; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }","uniform vec3 c0, c1; varying float vY; void main(){ gl_FragColor = vec4(mix(c0, c1, smoothstep(-1., 3.5, vY)), 1.); }",{side:Yi,uniforms:{c0:{value:new xe(860722)},c1:{value:new xe(529956)}}}));P.renderOrder=-8,P.frustumCulled=!1,r.add(P);let x=new Mt,w=[],k=[];[[.35,40],[1.9,26],[2.8,60],[4.1,18],[5.3,34]].forEach(([g,v])=>{for(let y=0;y<v;y++){let C=g+(Math.random()-.5)*.09;w.push(Math.cos(C)*90,.05+Math.random()*.5,Math.sin(C)*90),k.push(.8+Math.random()*1.6)}}),x.setAttribute("position",new qe(w,3)),x.setAttribute("aS",new qe(k,1));let F=new Do(x,h("attribute float aS; uniform float pr; varying float vA; void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; gl_PointSize = aS * pr; vA = aS / 2.4; }","varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(1., .78, .6) * vA * (1. - d * 1.8), 1.); }",{blending:Jn,uniforms:{pr:{value:i}}}));F.renderOrder=-7,F.frustumCulled=!1,r.add(F);let H=new jt({uniforms:{base:{value:new xe(463132)},lineC:{value:new xe(4183752)},fogC:{value:f},fogD:{value:4e-4}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 base, lineC, fogC; uniform float fogD; varying vec3 vW;
      float gl(vec2 p, float s){ vec2 q = p / s; vec2 fw = max(fwidth(q), vec2(1e-5)); vec2 g = abs(fract(q - .5) - .5) / fw;
        float l = 1. - min(min(g.x, g.y), 1.); return l * (1. - smoothstep(.12, .4, max(fw.x, fw.y))); }
      void main(){ vec2 p = vW.xz; float a = gl(p, 1.) * .03 + gl(p, 10.) * .045 + gl(p, 100.) * .085 + gl(p, 1000.) * .1;
        vec3 c = base + lineC * a; float d = distance(vW, cameraPosition); float f = 1. - exp(-pow(fogD * d, 2.));
        gl_FragColor = vec4(mix(c, fogC, clamp(f, 0., 1.)), 1.); }`}),X=new lt(new fr(6e4,6e4),H);X.rotation.x=-Math.PI/2,X.renderOrder=-5,r.add(X),r.add(new fl(5997224,329742,1.25));let ee=new Vs(12769004,1.9);ee.position.set(-.55,1,.5),r.add(ee);let O=new Vs(4183752,.55);O.position.set(.9,.35,-1),r.add(O);let te=new Hs(4183752,0,0,2);r.add(te);let re=new Hs(16029562,0,0,2);r.add(re);let J=(g,v={})=>new to({color:g,roughness:.82,metalness:.15,...v}),de=(g,v,y={})=>new Ni({color:new xe(g).multiplyScalar(v),...y}),N={pad:J(924201,{roughness:.95}),road:J(1253940,{roughness:.9}),gravel:J(1055786,{roughness:1}),wall:J(1584196),roof:J(1188666),floor:J(858666,{roughness:.6,metalness:.35}),gallery:J(1781576),rack:J(726304,{roughness:.4,metalness:.7}),chiller:J(2242383,{metalness:.45,roughness:.6}),steel:J(2505814,{metalness:.65,roughness:.45}),dark:J(1055787,{metalness:.5,roughness:.5}),stack:J(4281966,{metalness:.5,roughness:.6}),concrete:J(8293532,{roughness:.95}),tower:J(7043723,{roughness:.95,side:Yi}),hall2:J(2768471),cell:J(8820653,{roughness:.5,metalness:.35}),person:J(7307926,{roughness:.8}),truck:J(3360863,{metalness:.4,roughness:.5}),teal:de(4183752,2.4),tealDim:de(4183752,.75),busGlow:de(16029562,.32),lamp:de(16769736,1.9),beacon:de(16029562,3),coral:de(16029562,2.8),coralDim:de(16029562,.7),blue:de(6990079,2.2),off:de(1714746,1),ghost:new to({color:3822966,transparent:!0,opacity:.14,depthWrite:!1,roughness:1}),ghostRoof:new to({color:4183752,transparent:!0,opacity:.035,depthWrite:!1,roughness:1,side:Yi})},ae={teal:new Rn({color:new xe(4183752).multiplyScalar(1.3),transparent:!0,opacity:.55}),tealFaint:new Rn({color:4183752,transparent:!0,opacity:.22}),coral:new Rn({color:new xe(16029562).multiplyScalar(1.2),transparent:!0,opacity:.7}),wire:new Rn({color:10466244,transparent:!0,opacity:.55}),steel:new Rn({color:7308960,transparent:!0,opacity:.8}),field:new Rn({color:12570846,transparent:!0,opacity:.32}),ghost:new Rn({color:new xe(16029562).multiplyScalar(1.1),transparent:!0,opacity:.55})},V={box:new Sn(1,1,1),cyl:new Us(1,1,1,28,1),cylOpen:new Us(1,1,1,36,1,!0),ball:new Nr(1,14,10)};V.box.translate(0,.5,0),V.cyl.translate(0,.5,0),V.cylOpen.translate(0,.5,0);let Ye=new Set([...Object.values(V)]),je=new Gt;function j(g,v,y,C){if(!y.length)return null;let B=new Po(g,v,y.length);return y.forEach((q,ie)=>{je.position.set(q[0],q[1],q[2]),je.rotation.set(0,q[6]||0,0),je.scale.set(q[3]??1,q[4]??1,q[5]??1),je.updateMatrix(),B.setMatrixAt(ie,je.matrix)}),B.instanceMatrix.needsUpdate=!0,B.computeBoundingSphere(),B.computeBoundingBox(),C&&C.add(B),B}function Ee(g,v,y){let C=new Mt;C.setAttribute("position",new qe(g,3));let B=new eo(C,v);return y&&y.add(B),B}function Ge(g,v,y,C,B,q,ie){let ue=[[v,y,C],[B,y,C],[B,y,ie],[v,y,ie],[v,q,C],[B,q,C],[B,q,ie],[v,q,ie]];[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([L,W])=>g.push(...ue[L],...ue[W]))}function et(g){g.traverse(v=>{v.isInstancedMesh&&v.dispose(),v.geometry&&!Ye.has(v.geometry)&&v.geometry.dispose()}),g.parent&&g.parent.remove(g)}let De=(g,v,y,C)=>{let B=document.createElement("canvas");B.width=g,B.height=v,y(B.getContext("2d"),g,v);let q=new Ds(B);return q.anisotropy=4,C&&(q.wrapS=q.wrapT=vo),q},gt=De(64,256,(g,v,y)=>{g.fillStyle="#fff";for(let C=0;C<18;C++){let B=18+C*12.4;g.globalAlpha=C%6===5?.35:1,g.fillRect(8,B,30,3),g.fillRect(44,B,10,3)}g.globalAlpha=.5,g.fillRect(8,6,48,2),g.fillRect(8,y-10,48,2)}),Si=De(128,128,(g,v)=>{g.fillStyle="#fff",g.globalAlpha=.9,g.fillRect(0,0,v,v),g.globalAlpha=1,g.fillStyle="#c8d4de",g.fillRect(0,0,v,2),g.fillRect(0,0,2,v)},!0),rt=De(256,256,(g,v,y)=>{g.fillStyle="#fff",g.fillRect(0,0,v,y),g.fillStyle="#aab6c2";for(let C=0;C<v;C+=32)g.fillRect(C,0,3,y);g.fillStyle="#8d9aa8",g.fillRect(0,y*.12,v,y*.06),g.fillRect(0,y*.9,v,y*.02)},!0);N.hallWall=J(1847625),N.hallWall.map=rt;let Xt=new Ni({map:gt,color:new xe(4183752).multiplyScalar(1.05),transparent:!0,depthWrite:!1}),$t={value:1},Tt=document.createElement("canvas");Tt.width=Tt.height=1024;let Ti=new Ds(Tt);Ti.anisotropy=4;let xi=()=>{let g=Tt.getContext("2d"),v=128;g.clearRect(0,0,1024,1024),g.textAlign="center",g.textBaseline="middle",g.fillStyle="#fff",Du.forEach((y,C)=>{let B=C%8*v+v/2,q=Math.floor(C/8)*v+v/2,ie=58;g.font=`700 ${ie}px "Big Shoulders Text","Arial Narrow",sans-serif`;let ue=g.measureText(y).width;ue>v*.88&&(ie*=v*.88/ue,g.font=`700 ${ie}px "Big Shoulders Text","Arial Narrow",sans-serif`),g.fillText(y,B,q)}),Ti.needsUpdate=!0};xi(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(xi);let Bi=(g,v,y)=>new jt({uniforms:{uScale:$t,uColor:{value:v},uAtlas:{value:Ti}},vertexShader:`attribute float aSize; attribute float aAlpha; attribute float aCell; varying float vA; varying float vCell;
      uniform float uScale; void main(){ vA = aAlpha; vCell = aCell; vec4 mv = modelViewMatrix * vec4(position, 1.);
        gl_PointSize = clamp(aSize * uScale / -mv.z, 0., 220.); if (aAlpha < .005) gl_PointSize = 0.; gl_Position = projectionMatrix * mv; }`,fragmentShader:g,transparent:!0,depthWrite:!1,fog:!1,...y}),fi=`uniform sampler2D uAtlas; uniform vec3 uColor; varying float vA; varying float vCell;
    void main(){ vec2 pc = vec2(gl_PointCoord.x, 1. - gl_PointCoord.y); float cx = mod(vCell, 8.), cy = floor(vCell / 8. + .001);
      vec4 t = texture2D(uAtlas, (vec2(cx, 7. - cy) + pc) / 8.); float a = t.a * vA; if (a < .02) discard; gl_FragColor = vec4(uColor, a); }`,yn="uniform vec3 uColor; varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - d), 1.8) * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a); }";function _i(g,v){let y=new Mt,C=new Float32Array(g*3),B=new Float32Array(g),q=new Float32Array(g),ie=new Float32Array(g);y.setAttribute("position",new qe(C,3).setUsage(Ya)),y.setAttribute("aSize",new qe(B,1).setUsage(Ya)),y.setAttribute("aAlpha",new qe(q,1).setUsage(Ya)),y.setAttribute("aCell",new qe(ie,1));let ue=new Do(y,v);ue.frustumCulled=!1,r.add(ue);let L=Array.from({length:g},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:1,s0:1,s1:1,a:0}));return{p:ue,g:y,st:L,n:g,pos:y.attributes.position.array,size:y.attributes.aSize.array,alpha:y.attributes.aAlpha.array,cell:y.attributes.aCell.array}}let qt=_i(pn?380:900,Bi(fi,new xe(4183752).multiplyScalar(2.1),{blending:Jn}));for(let g=0;g<qt.n;g++)qt.cell[g]=Math.floor(Math.random()*Du.length);qt.g.attributes.aCell.needsUpdate=!0;let bn=_i(pn?160:360,Bi(yn,new xe(16029562).multiplyScalar(.42),{blending:Jn})),En=_i(pn?90:200,Bi(yn,new xe(11123917).multiplyScalar(.5),{}));function G(g,v,y){g.beginPath(),g.moveTo(38,8),g.arcTo(v-8,8,v-8,y-8,30),g.arcTo(v-8,y-8,8,y-8,30),g.arcTo(8,y-8,8,8,30),g.arcTo(8,8,v-8,8,30),g.closePath(),g.fillStyle="rgba(6,16,30,.88)",g.fill(),g.strokeStyle="#3fd6c8",g.lineWidth=7,g.stroke(),g.textAlign="center",g.textBaseline="middle",g.font='800 120px "Big Shoulders Text","Arial Narrow",sans-serif',g.fillStyle="#62798d",g.fillText("\u2581",v/2-128,y/2+8),g.fillStyle="#e9fbf8",g.fillText("power",v/2+22,y/2+8)}let sn=De(512,256,(g,v,y)=>{G(g,v,y)}),zt=new Rs(new jr({map:sn,transparent:!0,depthWrite:!1}));zt.scale.set(.56,.28,1),r.add(zt),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{let g=sn.image,v=g.getContext("2d");v.clearRect(0,0,g.width,g.height),G(v,g.width,g.height),sn.needsUpdate=!0,xi()});let Ot=new ri;{let g=new lt(new hl(.19,1.14,6,14),N.person);g.position.y=.76,Ot.add(g);let v=new lt(new Nr(.12,16,12),N.person);v.position.y=1.68,Ot.add(v);let y=new lt(new Nr(.135,16,8,0,Math.PI*2,0,Math.PI/2),N.tealDim);y.position.y=1.71,Ot.add(y)}r.add(Ot);let Y={},At={campus:null,hero:null,grid:null,plant:null,refs:null},$e={},Pe={lines:[],m:null,mb:null,list:[]},R={racks:[],roofs:[],heat:[],steam:[]};function M(g){let v=Math.max(1,Math.min(v0,Math.ceil(g/(Nu*2)))),y=Math.min(Nu*2,Math.max(1,Math.round(g))),C=Math.ceil(y/2),B=[];for(let be=0;be<v;be++){let Le=be>>1,nt=be&1;B.push(-(Le*(2*yt.d+bl+Hv)+nt*(yt.d+bl))-yt.d/2)}let q=mh,ie=B[v-1]-yt.d/2-mh,ue=(q+ie)/2,L=q-ie,W=C*2*yt.w+$s+2*mh,fe=[],pe=Math.max(1,Math.round(g));for(let be=0;be<v&&pe>0;be++){let Le=Math.min(y,pe);pe-=Le;for(let nt=0;nt<Le;nt++){let Ct=nt<C?0:1,Be=Ct?nt-C:nt;fe.push({x:Ct?$s/2+(Be+.5)*yt.w:-$s/2-(Be+.5)*yt.w,z:B[be]-ue,face:be&1?-1:1,line:be})}}return{racks:fe,inW:W,inD:L,lines:v,lineZ:B.map(be=>be-ue),half:C,w:W+dr,d:L}}function K(g,v){if(g=Math.max(1,Math.ceil(g)),g<=v)return{k:1,n:g};for(let y=0;y<12;y++)for(let C of[1,2,5]){let B=C*10**y;if(B>1&&Math.ceil(g/B)<=v)return{k:B,n:Math.ceil(g/B)}}return{k:1,n:v}}function _e(g){let v=M(El),y=g.racks<1?1:Math.min(El,Math.ceil(g.racks)),C=g.halls>1?v:M(y),B=K(Math.max(1,g.halls),pn?64:180),q=g.racks<1?0:B.n,ie=g.halls>1?v.w:C.w,ue=g.halls>1?v.d:C.d,L=q<=1?1:Math.ceil(Math.sqrt(q*1.5)),W=q<=1?1:Math.ceil(q/L),fe=ie+26,pe=ue+30,be=[];for(let nt=0;nt<q;nt++){let Ct=nt%L,Be=W-1-Math.floor(nt/L);be.push({x:(Ct-(L-1)/2)*fe,z:(Be-(W-1)/2)*pe})}let Le=q?{minX:-((L-1)/2)*fe-ie/2-14,maxX:(L-1)/2*fe+ie/2+14,minZ:-((W-1)/2)*pe-ue/2-14,maxZ:(W-1)/2*pe+ue/2+14}:{minX:-6,maxX:6,minZ:-6,maxZ:6};return{full:v,hero:C,nb:q,k:B.k,halls:be,bw:ie,bd:ue,campus:Le,nHero:y}}function he(g,v){let y=new ri;y.name="campus";let C=v.campus;j(V.box,N.pad,[[(C.minX+C.maxX)/2,0,(C.minZ+C.maxZ)/2,C.maxX-C.minX,.06,C.maxZ-C.minZ]],y);let B=[],q=[],ie=[],ue=[],L=[],W=[];return R.roofs=[],v.halls.forEach((fe,pe)=>{let be=fe.x-v.bw/2,Le=fe.x+v.bw/2,nt=fe.z-v.bd/2,Ct=fe.z+v.bd/2;if(pe!==0){ie.push([fe.x,.06,fe.z,v.bw,Hn,v.bd]),ue.push([fe.x,Hn-1.4,fe.z,v.bw+.3,.35,v.bd+.3]),Ge(B,be,.06,nt,Le,Hn+.06,Ct);for(let Be=0;Be<2;Be++)for(let ht=0;ht<7;ht++)L.push([be+12+ht*(v.bw-20)/6,Hn+.06,fe.z+(Be?1:-1)*v.bd*.22,4,2,2.6]);R.roofs.push({x0:be+4,x1:Le-4,z0:nt+4,z1:Ct-4,y:Hn+2})}}),ie.length&&(N.hallWall.map.repeat.set(v.bw/9.6,1),N.hallWall.needsUpdate=!0),j(V.box,N.hallWall,ie,y),j(V.box,N.tealDim,ue,y),j(V.box,N.chiller,L,y),B.length&&Ee(B,ae.teal,y),v.nb&&Te(y,g,v),y}function Te(g,v,y){let C=y.hero,B=y.halls[0],q=v.c,ue=B.x-(y.bw-C.w)/2+dr/2,L=B.z,W=new ri;W.position.set(ue,0,L),g.add(W);let fe=new lt(new Sn(C.inW,.2,C.inD),N.floor.clone());fe.material.map=Si.clone(),fe.material.map.needsUpdate=!0,fe.material.map.repeat.set(C.inW/.6,C.inD/.6),fe.material.color.set(990509),fe.position.y=.1,W.add(fe);let pe=.35,be=C.inW/2,Le=C.inD/2,nt=[[0,.2,-Le-pe/2,C.inW+2*pe,nr,pe],[be+pe/2,.2,0,pe,nr,C.inD],[-be-pe/2,.2,0,pe,nr,C.inD],[0,.2,Le+pe/2,C.inW+2*pe,1.1,pe]];j(V.box,N.wall,nt,W);let Ct=[],Be=nr+.21,ht=1.31;Ct.push(-be-pe,Be,-Le-pe,be+pe,Be,-Le-pe,be+pe,Be,-Le-pe,be+pe,Be,Le,-be-pe,Be,-Le-pe,-be-pe,Be,Le,-be-pe,ht,Le+pe,be+pe,ht,Le+pe,be+pe,Be,Le,be+pe,ht,Le+pe,-be-pe,Be,Le,-be-pe,ht,Le+pe),Ee(Ct,ae.teal,W);let Ht=[-be-pe-dr/2+pe/2,.2,0,dr-pe,nr,C.inD];j(V.box,N.gallery,[Ht],W);let vt=[];Ge(vt,-be-dr,nr+.2,-Le,-be-pe,nr+.2,Le),Ee(vt.slice(0,24),ae.coral,W);let Ke=Math.max(2,Math.round(C.inD/6));j(V.box,N.lamp,Array.from({length:Ke},(bt,_t)=>[-be-pe-dr/2,nr+.2,-Le+3+_t*(C.inD-6)/(Ke-1),.5,.08,.5]),W);let it=[];Ge(it,-be-dr,.2,-Le,be,Hn,Le),Ee(it,ae.tealFaint,W);let It=new lt(new Sn(C.inW+dr,Hn-nr,C.inD),N.ghostRoof);It.position.set(-dr/2,nr+(Hn-nr)/2+.2,0),W.add(It);let at=-1;C.racks.forEach((bt,_t)=>{bt.line===0&&bt.x>0&&(at<0||bt.x<C.racks[at].x)&&(at=_t)}),at<0&&C.racks.forEach((bt,_t)=>{bt.line===0&&(at<0||bt.x>C.racks[at].x)&&(at=_t)});let kt=C.racks[at],Xi=[],ti=[];R.racks=[],C.racks.forEach((bt,_t)=>{R.racks.push({x:ue+bt.x,z:L+bt.z}),_t!==at&&(Xi.push([bt.x,.2,bt.z,yt.w*.96,yt.h,yt.d]),ti.push([bt.x,.2+.12,bt.z+bt.face*(yt.d/2+.012),yt.w*.82,yt.h*.9,1,bt.face>0?0:Math.PI]))}),j(V.box,N.rack,Xi,W);let Bt=Xt.clone();Bt.color=new xe(q.led).multiplyScalar(1.05);let Me=new fr(1,1);Me.translate(0,.5,0);let Je=j(Me,Bt,ti,W);Je&&(Je.renderOrder=2),j(V.box,N.dark,C.lineZ.map(bt=>[0,3.3,bt,C.half*2*yt.w+$s-.4,.1,.2]),W),j(V.box,N.busGlow,C.lineZ.map(bt=>[0,3.27,bt,C.half*2*yt.w+$s-.4,.03,.05]),W),j(V.box,N.ghost,C.lineZ.filter((bt,_t)=>_t%2===0&&C.lineZ[_t+1]!==void 0).map((bt,_t)=>[0,yt.h+.22,bt-yt.d/2-bl/2,C.half*2*yt.w+$s,.05,bl+.1]),W);let mt=new ri;mt.position.set(kt.x,.2,kt.z),W.add(mt);let wt=new lt(V.box,N.rack);wt.scale.set(yt.w,yt.h,yt.d),mt.add(wt);let ii=yt.d/2+.006,Ft=v.racks<1?v.chips:1/0,Zt=(bt,_t,pi=.5,qi=.03)=>{let oi=new lt(V.box,_t);oi.scale.set(pi,qi,.012),oi.position.set(0,bt,ii),mt.add(oi)},li=de(q.led,1.35),bi=N.off;if(q.rack===72){let bt=[["p"],["p"],...Array(10).fill(["c"]),...Array(9).fill(["s"]),...Array(8).fill(["c"]),["p"],["p"]],_t=0;bt.forEach(([pi],qi)=>{let oi=yt.h-.12-qi*((yt.h-.24)/(bt.length-1));if(pi==="c"){let Se=_t*4<Ft;_t++,Zt(oi,Se?li:bi),Zt(oi+.002,Se?N.lamp:bi,.05,.028)}else Zt(oi,pi==="p"?N.coral:N.blue,.5,.022)})}else{for(let bt=0;bt<4;bt++){let _t=.35+bt*.46,pi=bt*8<Ft,qi=new lt(V.box,N.dark);qi.scale.set(.54,.4,.01),qi.position.set(0,_t,ii-.002),mt.add(qi);for(let oi=0;oi<6;oi++)Zt(_t+.04+oi*.055,pi?li:bi,.44,.016)}Zt(.12,N.coral),Zt(yt.h-.1,N.coral)}Y.heroRack=new b(ue+kt.x,.2,L+kt.z),Y.heroFace=kt.face,Y.heroHall={ix:ue,iz:L,inW:C.inW,inD:C.inD,racks:C.racks,heroX:kt.x,lines:C.lines},Y.hall={c:new b(ue-dr/2,0,L),w:C.w,d:C.d},Ot.position.set(Y.heroRack.x+1.9,.2,Y.heroRack.z+kt.face*(yt.d/2+1)),Ot.rotation.y=-.7,zt.position.set(Y.heroRack.x+.3*kt.face,2.8,Y.heroRack.z+kt.face*(yt.d/2+.34)),te.position.set(ue,16,L+6),te.intensity=Math.min(420,2*C.inW*C.inD/10)}function Ce(g,v,y){let C=new ri;C.name="grid";let B=v.campus,q=v.nb===0,ie=q?10:74,ue=q?8:52,L=B.minX-(q?16:60)-ie/2,W=q?Y.heroRack.z:0;Y.sub={c:new b(L,0,W),w:ie,d:ue},j(V.box,N.gravel,[[L,0,W,ie,.05,ue]],C);let fe=[];Ge(fe,L-ie/2,.05,W-ue/2,L+ie/2,2.4,W+ue/2),Ee(fe,ae.steel,C);let pe=q?1:Math.min(8,Math.max(2,Math.ceil(g.facMW/140)+1)),be=[],Le=[],nt=[],Ct=[];for(let Ke=0;Ke<pe;Ke++){let it=q?L:L-ie/2+10+Ke*((ie-20)/Math.max(1,pe-1)),It=W+(q?0:6),at=q?.35:1;be.push([it,.05,It,6*at,4.6*at,4.4*at]);for(let kt=0;kt<5;kt++)Le.push([it-2.4*at+kt*1.2*at,.4,It+2.6*at,.16,3.6*at,.9*at]);for(let kt=-1;kt<=1;kt++)nt.push([it+kt*1.7*at,4.6*at,It,.22*at,2.2*at,.22*at]),Ct.push([it+kt*1.7*at,6.8*at,It,.34*at,.34*at,.34*at])}if(j(V.box,N.steel,be,C),j(V.box,N.dark,Le,C),j(V.cyl,N.concrete,nt,C),j(V.ball,N.coral,Ct,C),!q){let Ke=[];for(let it=0;it<4;it++){let It=L-ie/2+8+it*((ie-16)/3);Ke.push(It,0,W-16,It,16,W-16,It,16,W-16,It,16,W-4,It,0,W-4,It,16,W-4)}Ke.push(L-ie/2+8,14,W-10,L+ie/2-8,14,W-10),Ee(Ke,ae.steel,C)}let Be=[],ht=v.halls.slice(0,pn?18:48),Ht=B.minX+4;ht.forEach((Ke,it)=>{let It=Ke.x-v.bw/2+(it===0&&v.nb===1,0)+3,at=[[L+ie/2,.25,W-10+it%5*1.2],[Ht-2+it%5*.8,.25,W-10+it%5*1.2],[Ht-2+it%5*.8,.25,Ke.z],[It,.25,Ke.z]];Be.push(at)}),q&&Be.push([[L+ie/2,.25,W],[Y.heroRack.x,.25,W]]);let vt=[];if(Be.forEach(Ke=>{for(let it=0;it<Ke.length-1;it++)vt.push(...Ke[it],...Ke[it+1])}),Ee(vt,ae.coral,C),Pe.lines=[],U(g)){let Ke=[];for(let it=-1;it<=1;it++){let It=[new b(y.maxX-4,.3,W+it*1.6),new b(L-ie/2,.3,W+it*1.6)];Ke.push(...It[0].toArray(),...It[1].toArray()),Pe.lines.push({pts:It,kind:"p",r:.7})}Ee(Ke,ae.coral,C),Y.line=null}else{let Ke=new b(y.maxX+6,0,0),it=new b(L-ie/2-4,0,W),It=Ke.distanceTo(it),at=Math.max(2,Math.round(It/140)+1),kt=[],Xi=[],ti=(Je,mt,wt)=>{let li=[0,9,18,27,34,38],bi=_t=>4.2+(1.1-4.2)*Math.min(1,_t/34),bt=_t=>{let pi=_t>=34?.77:bi(_t);return[[Je-pi,_t,mt-pi],[Je+pi,_t,mt-pi],[Je+pi,_t,mt+pi],[Je-pi,_t,mt+pi]]};for(let _t=0;_t<li.length-1;_t++){let pi=bt(li[_t]),qi=bt(li[_t+1]);for(let oi=0;oi<4;oi++)wt.push(...pi[oi],...qi[oi],...pi[oi],...pi[(oi+1)%4],...pi[oi],...qi[(oi+1)%4],...pi[(oi+1)%4],...qi[oi])}wt.push(Je,34,mt-9,Je,34,mt+9,Je,34,mt-9,Je,30,mt-2.5,Je,34,mt+9,Je,30,mt+2.5,Je,38,mt,Je,34,mt-9,Je,38,mt,Je,34,mt+9)},Bt=[];for(let Je=0;Je<at;Je++){let mt=Je/(at-1),wt=Ke.x+(it.x-Ke.x)*mt,ii=Ke.z+(it.z-Ke.z)*mt;ti(wt,ii,kt),Bt.push(new b(wt,0,ii))}Ee(kt,ae.steel,C),j(V.ball,N.beacon,Bt.map(Je=>[Je.x,38.6,Je.z,.55,.55,.55]),C),[[34,-8.4],[34,8.4],[38,0]].forEach(([Je,mt])=>{let wt=[];for(let Ft=0;Ft<Bt.length-1;Ft++)for(let Zt=0;Zt<=16;Zt++){let li=Zt/16,bi=Bt[Ft].clone().lerp(Bt[Ft+1],li);wt.push(new b(bi.x,Je-3.4*4*li*(1-li)-.6,bi.z+mt))}let ii=[];for(let Ft=0;Ft<wt.length-1;Ft++)ii.push(wt[Ft].x,wt[Ft].y,wt[Ft].z,wt[Ft+1].x,wt[Ft+1].y,wt[Ft+1].z);Ee(ii,ae.wire,C),Pe.lines.push({pts:wt,kind:"p",r:1.1})}),Y.line=Bt[Math.floor(Bt.length/2)].clone().setY(40)}if(Be.slice(v.nb?1:0,pn?8:20).forEach(Ke=>Pe.lines.push({pts:Ke.map(it=>new b(...it)),kind:"p",r:.3})),g.p.gas){let Ke=y.minX-24,it=-2600,It=(y.minZ+y.maxZ)/2,at=[new b(Ke,.9,it),new b(Ke,.9,It-6),new b(Ke+6,.9,It),new b(y.minX+2,.9,It)],kt=new lt(new Xc(new Os(at,!1,"catmullrom",.05),120,.6,10,!1),N.steel);C.add(kt);let Xi=[];for(let ti=it;ti<It-10;ti+=24)Xi.push([Ke,0,ti,.3,.6,1.4]);j(V.box,N.dark,Xi,C),Pe.lines.push({pts:at,kind:"g",r:.75}),Y.gas=new b(Ke,4,Math.max(it+300,It-420))}else Y.gas=null;return C}let oe={turbine:{w:54,d:26,h:40,gx:22,gz:26,cap:120,aspect:1.4},aero:{w:30,d:12,h:18,gx:12,gz:14,cap:300,aspect:1.6},cell:{w:8.9,d:2.4,h:2.2,gx:1.4,gz:2.4,cap:pn?1400:3600,aspect:1.3},reactor:{w:270,d:230,h:152,gx:60,gz:60,cap:24,aspect:1.5}};function se(g,v){let y=C=>v?C===N.coral||C===N.coralDim||C===N.teal||C===N.tealDim||C===N.lamp?N.coralDim:N.ghost:C;return g==="turbine"?[[V.box,y(N.pad),0,0,0,54,.4,26],[V.box,y(N.steel),-18,.4,0,12,6.5,6.5],[V.box,y(N.dark),-18,.4,9.5,6,5,5],[V.box,y(N.hall2),-2,.4,0,20,9,8],[V.box,y(N.steel),-5,9.4,0,10,8,13],[V.box,y(N.dark),-8,3,0,3,7,3],[V.box,y(N.steel),13,.4,0,8,7.5,7.5],[V.cyl,y(N.stack),21,.4,0,4.4,37,4.4],[V.cylOpen,y(N.dark),21,30,0,4.46,1.2,4.46],[V.cylOpen,y(N.coral),21,37,0,4.48,.9,4.48],[V.box,y(N.coralDim),-2,9.1,0,20.2,.25,8.2],[V.box,y(N.lamp),-12.2,6,4.1,.5,.3,.2],[V.box,y(N.lamp),8.2,6,4.1,.5,.3,.2],[V.box,y(N.lamp),-18,6.6,3.35,.5,.3,.2],[V.box,y(N.lamp),-5,17.5,6.6,.6,.3,.2],[V.box,y(N.lamp),17,7.6,3.85,.5,.3,.2]]:g==="aero"?[[V.box,y(N.pad),0,0,0,30,.3,12],[V.box,y(N.hall2),-2,.3,0,14,5.5,4.6],[V.box,y(N.steel),-6,5.8,0,5,4,5.6],[V.box,y(N.steel),-11.5,.3,0,6,4,4],[V.cyl,y(N.dark),8,.3,0,1.7,16,1.7],[V.cylOpen,y(N.coral),8,16.2,0,1.76,.5,1.76],[V.box,y(N.coralDim),-2,5.75,0,14.2,.18,4.8],[V.box,y(N.lamp),-6,3.6,2.35,.4,.25,.15],[V.box,y(N.lamp),3,3.6,2.35,.4,.25,.15]]:g==="cell"?[[V.box,y(N.cell),0,0,0,8.9,2.1,2.4],[V.box,y(N.tealDim),0,1.72,0,8.94,.1,2.44],[V.box,y(N.dark),0,2.1,0,8.6,.14,2.1]]:[[V.box,y(N.pad),0,0,0,270,.5,230],[V.cyl,y(N.concrete),-80,.5,-40,21.5,58,21.5],[V.ball,y(N.concrete),-80,58.5,-40,21.5,11,21.5],[V.cylOpen,y(N.steel),-80,50,-40,21.8,3.2,21.8],[V.box,y(N.concrete),-80,.5,12,50,30,40],[V.box,y(N.hall2),10,.5,-55,92,36,44],[V.box,y(N.wall),10,.5,-20,60,14,20],[V.box,y(N.coralDim),10,34.6,-32.8,92.2,.5,.2],[V.box,y(N.lamp),-20,12,-32.8,1.2,.5,.2],[V.box,y(N.lamp),40,12,-32.8,1.2,.5,.2]]}let we=(()=>{let g=[[0,0],[62,0],[52,40],[40,100],[37,118],[38,136],[41,152],[40.4,152],[36.6,136],[35.8,118],[38.8,100],[50.8,40],[60.8,0]].map(([v,y])=>new ce(v,y));return new zs(g,64)})(),U=g=>g.p.shape==="cell"||g.facMW<20;function le(g){let v=new ri;v.name="plant";let y=oe[g.p.shape],C=!g.many,B=K(C?1:g.build,y.cap),q=B.n,ie=Math.max(1,Math.ceil(Math.sqrt(q*y.aspect*y.d/y.w)));g.p.shape==="cell"&&(ie=Math.max(1,Math.ceil(Math.sqrt(q*3.4)))),ie=Math.min(q,ie);let ue=Math.ceil(q/ie),L=g.p.shape==="cell"?8:0,W=vt=>{let Ke=vt%ie;return Ke*(y.w+y.gx)+(L?Math.floor(Ke/10)*L:0)},fe=vt=>{let Ke=Math.floor(vt/ie);return Ke*(y.d+y.gz)+(L?Math.floor(Ke/10)*L:0)},pe=W(ie-1)+y.w,be=fe((ue-1)*ie)+y.d,Le=16+(g.p.shape==="reactor"?30:0),nt=Y.sub.c.x-Y.sub.w/2-(U(g)?28:Math.max(260,Math.min(700,(pe+be)*.35))),Ct=nt-pe,Be=-be/2,ht={minX:Ct-Le,maxX:nt+Le,minZ:Be-Le,maxZ:Be+be+Le};j(V.box,N.gravel,[[(ht.minX+ht.maxX)/2,0,(ht.minZ+ht.maxZ)/2,ht.maxX-ht.minX,.04,ht.maxZ-ht.minZ]],v);let Ht=Array.from({length:q},(vt,Ke)=>[Ct+W(Ke)+y.w/2,Be+fe(Ke)+y.d/2]);if(se(g.p.shape,C).forEach(([vt,Ke,it,It,at,kt,Xi,ti])=>{if(j(vt,Ke,Ht.map(([Bt,Me])=>[Bt+it,It,Me+at,kt,Xi,ti]),v),C&&Ke===N.ghost){let Bt=new eo(new ul(vt,25),ae.ghost);Bt.position.set(Ht[0][0]+it,It,Ht[0][1]+at),Bt.scale.set(kt,Xi,ti),v.add(Bt)}}),R.heat=[],R.steam=[],g.p.shape==="reactor"){if(j(we,C?N.ghost:N.tower,Ht.map(([vt,Ke])=>[vt+75,.5,Ke+55]),v),C){let vt=new eo(new ul(we,8),ae.ghost);vt.position.set(Ht[0][0]+75,.5,Ht[0][1]+55),v.add(vt)}j(V.ball,N.coral,Ht.flatMap(([vt,Ke])=>[0,1,2,3].map(it=>[vt+75+Math.cos(it*1.57)*41,153,Ke+55+Math.sin(it*1.57)*41,.9,.9,.9])),v),C||Ht.slice(0,8).forEach(([vt,Ke])=>R.steam.push(new b(vt+75,150,Ke+55)))}else if(!C&&g.p.shape!=="cell"){let vt=g.p.shape==="turbine"?21:8,Ke=g.p.shape==="turbine"?38:16.6;Ht.slice(0,pn?10:28).forEach(([it,It])=>R.heat.push(new b(it+vt,Ke,It)))}return Y.plant={c:new b((ht.minX+ht.maxX)/2,0,(ht.minZ+ht.maxZ)/2),w:ht.maxX-ht.minX,d:ht.maxZ-ht.minZ,h:y.h,k:B.k,n:q},Y.P=ht,re.position.set(Y.plant.c.x,y.h*1.4,Y.plant.c.z),re.intensity=C||g.p.shape==="cell"?0:Math.min(24e3,70*Math.sqrt(q)*y.h*y.h/10),{g:v,P:ht}}function ne(g,v,y){let C=new ri;C.name="refs";let B=y.maxX-40,q=y.maxZ+10;j(V.box,N.truck,[[B,.9,q,13.6,3.1,2.6]],C),j(V.box,N.steel,[[B+8.6,.6,q,2.6,3.2,2.5]],C),j(V.box,N.dark,[[B+2,0,q,17,.9,2.4]],C),j(V.box,N.coral,[[B-6.85,1.3,q+.9,.08,.25,.3],[B-6.85,1.3,q-.9,.08,.25,.3]],C),Y.truck=new b(B+2,4.5,q),Y.truckTop=new b(B-3.5,4,q+.2);let ie=v.campus,ue=v.nb?ie.maxX-55-10:ie.maxX+80,L=v.nb?ie.maxZ+52:0,W=109.7,fe=48.8,pe=[];Ge(pe,ue-W/2,.08,L-fe/2,ue+W/2,.08,L+fe/2);for(let be=0;be<=10;be++){let Le=ue-45.72+be*9.144;pe.push(Le,.08,L-fe/2,Le,.08,L+fe/2)}return Ee(pe.slice(0,24).concat(pe.slice(72)),ae.field,C),Y.field=new b(ue,2.5,L),Y.fieldC=v.nb?new b(ue,0,L):null,j(V.box,N.road,[[(y.maxX+ie.minX)/2,0,(v.nb?ie.maxZ:6)+8,ie.minX-y.maxX+40,.05,7]],C),C}let Ae=ct("#labels"),ve={token:{r:[.8,4.6]},rack:{r:[2.4,60]},person:{r:[2.2,34]},hall:{r:[22,600]},field:{r:[90,1800]},campus:{r:[160,12e3]},flow:{r:[70,12e3]},sub:{r:[60,900]},plant:{r:[90,2e4]},truck:{r:[25,460]},gas:{r:[140,4e3]}};Object.entries(ve).forEach(([g,v])=>{let y=document.createElement("div");y.className=`lb lb-${g}`,Ae.appendChild(y),v.el=y,v.p=new b,v.on=!1,v.o=0});function Re(g,v){let y=g.c,C=g.p,B=(ie,ue,L)=>{ve[ie].el.innerHTML=ue,L&&ve[ie].p.copy(L),ve[ie].on=!!L};B("token",`<b>1 token</b><small>${xh(g.jTok)} at the wall</small>`,zt.position.clone().add(new b(0,.3,0))),B("rack",`<b>${ai(y.kw*y.rack,3)} kW</b><small>one ${y.n} rack, ${y.rack} GPUs</small>`,Y.heroRack.clone().add(new b(-.55,yt.h+.05,Y.heroFace*.3))),B("person","<b>1.8 m</b><small>a person, for scale</small>",Ot.position.clone().add(new b(0,1.95,0))),B("hall",v.nb?`<b>${lo(g.racks)} racks</b><small>${lo(g.chips)} chips${g.halls>1?` in ${gn(g.halls)} halls`:""}</small>`:`<b>${ai(g.chips,2)} chips</b><small>less than one rack</small>`,v.nb?Y.hall.c.clone().add(new b(0,Hn+5,0)):Y.heroRack.clone().add(new b(0,4.2,0))),B("campus",`<b>${Vn(g.facMW)}</b><small>${v.k>1?`each hall drawn stands for ${gn(v.k)}`:`at the wall, PUE ${Wt.pue.toFixed(2)}`}</small>`,v.nb>1?new b((v.campus.minX+v.campus.maxX)/2,Hn+20+(v.campus.maxX-v.campus.minX)*.05,(v.campus.minZ+v.campus.maxZ)/2):null),B("flow",`<b>${co(g.tps)}</b><small>tokens a second, out to the world</small>`,(v.nb?Y.hall.c.clone():Y.heroRack.clone()).add(new b(0,v.nb?70:9,0))),B("field","<b>110 m</b><small>a football field</small>",v.nb?Y.field:null),B("sub",`<b>Substation</b><small>${Vn(g.facMW)} stepped down</small>`,Y.sub.c.clone().add(new b(0,v.nb?20:4,0)));let q=Y.plant;B("plant",g.many?`<b>${gn(g.build)} ${g.build===1?C.one:C.many}</b><small>${q.k>1?`each one drawn stands for ${gn(q.k)}`:`${Vn(g.build*C.mw)} of ${C.m}`}</small>`:`<b>${Js(g)}</b><small>of one ${C.one}, drawn as a ghost</small>`,q.c.clone().add(new b(0,q.h+14+q.w*.03,0))),B("truck","<b>16 m</b><small>a semi-truck</small>",Y.truck),B("gas","<b>Gas in</b><small>the molecules are the easy part</small>",Y.gas)}let Ze=new b,xt=[],ge={cx:0,cy:0,k:1};function tt(){let g=n.getBoundingClientRect(),v=be=>{let Le=ct(be);if(!Le)return null;let nt=Le.getBoundingClientRect();return nt.width?{l:nt.left-g.left,r:nt.right-g.left,t:nt.top-g.top,b:nt.bottom-g.top}:null},y=v("#nav"),C=v(".title"),B=v("#card"),q=v(".dock"),ie=0,ue=an,L=y?Math.max(0,y.b):0,W=Li;document.body.classList.contains("open")&&bh()&&(ue=an-ct("#console").offsetWidth-24),q&&(W=Math.min(W,q.t-6)),pn?(C&&(L=Math.max(L,C.b)),B&&(W=Math.min(W,B.t-6))):(C&&(L=Math.max(L,C.t+(C.b-C.t)*.45)),B&&(W=Math.min(W,B.t+(B.b-B.t)*.3)),ie=Math.max(C?C.r:0,B?B.r:0)*.38);let fe=Math.max(120,ue-ie),pe=Math.max(120,W-L);ge={cx:(ie+ue)/2,cy:(L+W)/2,k:Math.min(1.55,Math.max(1,Math.pow(Math.max(Li/pe,an/fe*.7),.62)))}}let dt=()=>{let g=n.getBoundingClientRect(),v=document.createRange();tt(),xt=pr("#nav, .title h1, .title .ans, .title .kicker, #card, .dock > *, .console").filter(y=>getComputedStyle(y).visibility!=="hidden").map(y=>{let C;return y.matches("h1, .ans")?(v.selectNodeContents(y),C=v.getBoundingClientRect()):C=y.getBoundingClientRect(),{l:C.left-g.left-8,r:C.right-g.left+8,t:C.top-g.top-6,b:C.bottom-g.top+6}}).filter(y=>y.r>y.l&&y.b>y.t)},Ne=["plant","campus","hall","rack","token","sub","flow","gas","person","truck","field"];function Yt(g){let v=[];Ne.map(y=>ve[y]).forEach(y=>{let C=0,B=0,q=0,ie=!1;if(y.on){let ue=o.position.distanceTo(y.p);if(Ze.copy(y.p).project(o),B=(Ze.x+1)/2*an,q=(1-Ze.y)/2*Li,Ze.z<1&&ue>y.r[0]&&ue<y.r[1]&&B>-40&&B<an+40&&q>20&&q<Li){let L=y.el.offsetWidth/2,W=y.el.offsetHeight,fe=(pe,be)=>xt.some(Le=>B+L>Le.l&&B-L<Le.r&&be>Le.t&&pe<Le.b)||v.some(Le=>B+L+4>Le.l&&B-L-4<Le.r&&be>Le.t&&pe<Le.b);fe(q-W,q)?!fe(q,q+W)&&q+W<Li-10&&(C=1,ie=!0):C=1,C&&v.push({l:B-L,r:B+L,t:ie?q:q-W,b:ie?q+W:q}),C*=Math.min(1,(ue-y.r[0])/(y.r[0]*.5+.01),(y.r[1]-ue)/(y.r[1]*.25))}}if(y.o+=(C-y.o)*Math.min(1,g*7),y.o<.01){y.el.style.opacity!=="0"&&(y.el.style.opacity="0");return}y.el.style.opacity=y.o.toFixed(3),C&&ie!==y.flip&&(y.flip=ie,y.el.classList.toggle("flip",ie)),y.el.style.transform=`translate(-50%,${y.flip?"0":"-100%"}) translate(${B.toFixed(1)}px,${q.toFixed(1)}px)`})}let Pt=(()=>{let g=(Se,Ve,Oe)=>{let Lt=Math.min(1,Math.max(0,(Oe-Se)/(Ve-Se)));return Lt*Lt*(3-2*Lt)},pe=Se=>Se<=0?.333:Se<.1?.333+.13*Math.sqrt(Math.max(0,1-((.1-Se)/.1)**2)):Se<=.64?.463:Se>=1?0:.463*Math.pow(1-Math.pow((Se-.64)/.36,2.2),.45454545454545453),be=Se=>.82+.1*Math.max(0,Math.cos(Se))**2,Le=(Se,Ve,Oe=new b,Lt=0)=>{let ut=pe(Ve)+Lt;return Oe.set(ut*Math.sin(Se),Ve+.09,ut*Math.cos(Se)*be(Se))},nt=(Se,Ve)=>{let Oe=Le(Se-.002,Ve),Lt=Le(Se+.002,Ve),ut=Le(Se,Ve-.002),Jt=Le(Se,Ve+.002);return Lt.sub(Oe).cross(Jt.sub(ut)).normalize()},Ct=(Se,Ve,Oe,Lt=0)=>(Se.position.copy(Le(Ve,Oe)).addScaledVector(nt(Ve,Oe),Lt),Se.quaternion.setFromUnitVectors(new b(0,0,1),nt(Ve,Oe)),Se),Be=[];for(let Se=0;Se<=5;Se++)Be.push([(.463-.13)*Se/5,0]);for(let Se=1;Se<=16;Se++){let Ve=-Math.PI/2+Se/16*Math.PI/2;Be.push([.463-.13+.13*Math.cos(Ve),.1+.1*Math.sin(Ve)])}for(let Se=1;Se<=14;Se++)Be.push([.463,.1+(.64-.1)*Se/14]);for(let Se=1;Se<=40;Se++){let Ve=Se/40*Math.PI/2;Be.push([.463*Math.pow(Math.cos(Ve),2/2.2),.64+.36*Math.pow(Math.sin(Ve),2/2.2)])}Be[Be.length-1][0]=0;let ht=Se=>new xe(Se),Ht={shellLo:ht(7098354),shell:ht(9402111),shellHi:ht(11772671),belly:ht(15986943),bellyEdge:ht(14471935),base:ht(5914582),finHi:ht(10323711),finLo:ht(6637548),footHi:ht(15130623),footLo:ht(12035572)},vt=Math.asin(.85),Ke=(()=>{let Ve=[],Oe=[],Lt=[],ut=new xe;Be.forEach(([ci,si])=>{for(let _n=0;_n<=120;_n++){let nn=Math.PI+_n/120*Math.PI*2;Ve.push(ci*Math.sin(nn),si+.09,ci*Math.cos(nn)*be(nn));let wr=Math.abs(Math.atan2(Math.sin(nn),Math.cos(nn))),po=(1-g(vt-.035,vt+.035,wr))*(1-g(.955,.985,si))*(si<.002?0:1);ut.copy(Ht.shellLo).lerp(Ht.shell,g(0,.45,si)).lerp(Ht.shellHi,g(.6,1,si)*.8),si<.002&&ut.copy(Ht.base);let vr=Ht.belly.clone().lerp(Ht.bellyEdge,Math.max(g(vt-.45,vt,wr)*.85,g(.22,0,si)*.7));ut.lerp(vr,po),Oe.push(ut.r,ut.g,ut.b)}});let Jt=Be.length,tn=121;for(let ci=0;ci<Jt-1;ci++)for(let si=0;si<120;si++){let _n=ci*tn+si,nn=_n+tn;Lt.push(_n,_n+1,nn,_n+1,nn+1,nn)}let xn=new Mt;xn.setAttribute("position",new qe(Ve,3)),xn.setAttribute("color",new qe(Oe,3)),xn.setIndex(Lt),xn.computeVertexNormals();let Ei=xn.attributes.normal;for(let ci=0;ci<Jt;ci++){let si=ci*tn,_n=si+120,nn=Ei.getX(si)+Ei.getX(_n),wr=Ei.getY(si)+Ei.getY(_n),po=Ei.getZ(si)+Ei.getZ(_n),vr=Math.hypot(nn,wr,po)||1;if(Ei.setXYZ(si,nn/vr,wr/vr,po/vr),Ei.setXYZ(_n,nn/vr,wr/vr,po/vr),ci===0||ci===Jt-1)for(let Zn=0;Zn<=120;Zn++)Ei.setXYZ(si+Zn,0,ci?1:-1,0)}for(let ci=0;ci<5;ci++)for(let si=0;si<=120;si++)Ei.setXYZ(ci*tn+si,0,-1,0);return xn})(),it=(()=>{let Se=[];for(let Jt=0;Jt<=28;Jt++){let tn=Jt/28;Se.push(new ce(Math.max(1e-4,.5*Math.pow(Math.sin(Math.PI*Math.pow(tn,1.55)),.72)),-tn))}let Ve=new zs(Se,36);Ve.scale(.17,.56,.27);let Oe=Ve.attributes.position,Lt=[],ut=new xe;for(let Jt=0;Jt<Oe.count;Jt++)ut.copy(Ht.finHi).lerp(Ht.finLo,g(0,-.56,Oe.getY(Jt))),Lt.push(ut.r,ut.g,ut.b);return Ve.setAttribute("color",new qe(Lt,3)),Ve})(),It=(()=>{let Se=new Nr(1,36,22),Ve=Se.attributes.position,Oe=[],Lt=new xe;for(let ut=0;ut<Ve.count;ut++)Lt.copy(Ht.footLo).lerp(Ht.footHi,g(-.6,.8,Ve.getY(ut))),Oe.push(Lt.r,Lt.g,Lt.b);return Se.setAttribute("color",new qe(Oe,3)),Se})(),at=new Nr(1,28,18),kt=new Us(1,1,1,32),Xi=(Se,Ve,Oe,Lt={})=>{let ut=new to({vertexColors:!0,roughness:Se,metalness:0,...Lt});return ut.userData.u={uSelf:{value:Ve},uRim:{value:Oe},uRimC:{value:new xe(10475775)},uTint:{value:new xe(0,0,0)}},ut.onBeforeCompile=Jt=>{Object.assign(Jt.uniforms,ut.userData.u),Jt.fragmentShader=Jt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSelf, uRim; uniform vec3 uRimC, uTint;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * uSelf + uTint;`).replace("#include <opaque_fragment>",`outgoingLight += uRimC * uRim * pow(1. - saturate(dot(normal, geometryViewDir)), 3.);
#include <opaque_fragment>`)},ut.customProgramCacheKey=()=>"echo-skin",ut},ti=(Se,Ve,Oe,Lt)=>{let ut=Xi(Ve,Oe,.25,Lt);return ut.vertexColors=!1,ut.color=new xe(Se),ut},Bt={skin:Xi(.52,.21,.3),balloon:Xi(.34,.23,.4),eye:ti(1774896,.22,0),shine:new Ni({color:16777215}),gill:new Ni({color:5190600}),nose:ti(14011383,.6,.2),blush:ti(16752052,.7,.35),hat:ti(4183752,.38,.22),brim:ti(2795933,.45,.18),lamp:new Ni({color:new xe(16773852).multiplyScalar(.95)}),ball:ti(9393204,.6,.15),lace:new Ni({color:15921128}),cart:ti(2242639,.5,.12),cartTrim:new Ni({color:new xe(4183752).multiplyScalar(1.6)}),tire:ti(857116,.8,0),crate:ti(2901344,.5,.12),tray:ti(1582646,.45,.1),off:new Ni({color:1714746}),on:new Ni({color:new xe(4183752).multiplyScalar(2)}),crateGlow:new Ni({color:new xe(4183752).multiplyScalar(.9)}),fan:ti(16029562,.6,.3,{side:Yi}),rope:new Rn({color:13227746,transparent:!0,opacity:.5})},Me={x0:16,x1:84,y0:8,y1:48,k:16},Je={awake:{box:"M34 10.8 Q50 8.51 66 10.8 C78.16 11.21 82 17.95 82 28.25 C82 37.84 78.16 46 66 46 L34 46 C21.84 46 18 37.84 18 28.25 C18 17.95 21.84 11.21 34 10.8 Z",beat:"M28.88 28.04 H40.53 L42.96 24.84 L46.16 31.23 L49.62 23.42 L52.56 30.03 L54.61 28.04 H71.12",teeth:["M26.96 15.47 C26.96 13.28 28.96 12.25 31.96 12.1 Q50 10.89 68.04 12.1 C71.04 12.25 73.04 13.28 73.04 15.47 C73.04 18.35 70.74 19.3 67.28 19.3 C63.82 19.3 62.32 18.74 61.52 17.03 C60.72 18.74 59.22 19.3 55.76 19.3 C52.3 19.3 50.8 18.74 50 17.03 C49.2 18.74 47.7 19.3 44.24 19.3 C40.78 19.3 39.28 18.74 38.48 17.03 C37.68 18.74 36.18 19.3 32.72 19.3 C29.26 19.3 26.96 18.35 26.96 15.47 Z","M26.96 41.03 C26.96 43.22 28.96 44.25 31.96 44.4 Q50 45.61 68.04 44.4 C71.04 44.25 73.04 43.22 73.04 41.03 C73.04 38.15 70.74 37.2 67.28 37.2 C63.82 37.2 62.32 37.76 61.52 39.47 C60.72 37.76 59.22 37.2 55.76 37.2 C52.3 37.2 50.8 37.76 50 39.47 C49.2 37.76 47.7 37.2 44.24 37.2 C40.78 37.2 39.28 37.76 38.48 39.47 C37.68 37.76 36.18 37.2 32.72 37.2 C29.26 37.2 26.96 38.15 26.96 41.03 Z"]},sleep:{box:"M37.5 20.13 Q50 19.1 62.5 20.13 C72 20.32 75 23.36 75 28 C75 32.32 72 36 62.5 36 L37.5 36 C28 36 25 32.32 25 28 C25 23.36 28 20.32 37.5 20.13 Z",beat:"M33.5 27.9 H42.6 L44.5 26.46 L47 29.34 L49.7 25.82 L52 28.8 L53.6 27.9 H66.5",teeth:["M32 22.24 C32 21.25 34 20.87 37 20.72 Q50 20.18 63 20.72 C66 20.87 68 21.25 68 22.24 C68 23.54 66.2 23.97 63.5 23.97 C60.8 23.97 59.8 23.71 59 22.94 C58.2 23.71 57.2 23.97 54.5 23.97 C51.8 23.97 50.8 23.71 50 22.94 C49.2 23.71 48.2 23.97 45.5 23.97 C42.8 23.97 41.8 23.71 41 22.94 C40.2 23.71 39.2 23.97 36.5 23.97 C33.8 23.97 32 23.54 32 22.24 Z","M32 33.76 C32 34.75 34 35.13 37 35.28 Q50 35.82 63 35.28 C66 35.13 68 34.75 68 33.76 C68 32.46 66.2 32.03 63.5 32.03 C60.8 32.03 59.8 32.29 59 33.06 C58.2 32.29 57.2 32.03 54.5 32.03 C51.8 32.03 50.8 32.29 50 33.06 C49.2 32.29 48.2 32.03 45.5 32.03 C42.8 32.03 41.8 32.29 41 33.06 C40.2 32.29 39.2 32.03 36.5 32.03 C33.8 32.03 32 32.46 32 33.76 Z"]}},mt=(Se,Ve)=>De((Me.x1-Me.x0)*Me.k,(Me.y1-Me.y0)*Me.k,Oe=>{if(Oe.setTransform(Me.k,0,0,Me.k,-Me.x0*Me.k,-Me.y0*Me.k),Ve){Oe.lineJoin=Oe.lineCap="round",Oe.strokeStyle="#fff",[[4.4,.07],[3,.14],[2,.3],[1.3,1]].forEach(([Jt,tn])=>{Oe.globalAlpha=tn,Oe.lineWidth=Jt,Oe.stroke(new Path2D(Se.beat))});return}let Lt=new Path2D(Se.box);Oe.fillStyle="#241a3a",Oe.fill(Lt),Oe.save(),Oe.clip(Lt);let ut=Oe.createLinearGradient(0,8,0,46);ut.addColorStop(0,"rgba(160,150,255,.22)"),ut.addColorStop(.45,"rgba(160,150,255,0)"),ut.addColorStop(1,"rgba(0,0,0,.25)"),Oe.fillStyle=ut,Oe.fillRect(16,8,68,40),Oe.restore(),Oe.fillStyle="#ffffff",Se.teeth.forEach(Jt=>Oe.fill(new Path2D(Jt))),Oe.lineJoin=Oe.lineCap="round",Oe.strokeStyle="rgba(79,210,255,.45)",Oe.lineWidth=1.3,Oe.stroke(new Path2D(Se.beat)),Oe.strokeStyle="rgba(255,255,255,.07)",Oe.lineWidth=.8,Oe.stroke(Lt)}),wt={awake:mt(Je.awake),sleep:mt(Je.sleep),glow:mt(Je.awake,!0),glowSleep:mt(Je.sleep,!0)};Object.values(wt).forEach(Se=>{Se.anisotropy=8}),wt.awake.colorSpace=wt.sleep.colorSpace=Ki;let ii=Se=>{let Ve=new fr(1,1,36,18),Oe=Ve.attributes.position,Lt=new b;for(let ut=0;ut<Oe.count;ut++){let Jt=Me.x0+(Oe.getX(ut)+.5)*(Me.x1-Me.x0),tn=Me.y1-(Oe.getY(ut)+.5)*(Me.y1-Me.y0),xn=(Jt-50)*.0105,Ei=(95-tn)/94.5,ci=pe(Ei),si=Math.asin(Math.max(-.985,Math.min(.985,xn/Math.max(ci,.001))));Le(si,Ei,Lt,Se),Oe.setXYZ(ut,Lt.x,Lt.y,Lt.z)}return Ve.computeVertexNormals(),Ve},Ft=ii(.004),Zt=ii(.007),li=()=>new jt({uniforms:{map:{value:wt.glow},color:{value:new xe(5231359).multiplyScalar(1.5)},t:{value:0},amp:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D map; uniform vec3 color; uniform float t, amp; varying vec2 vUv;
        void main(){ float a = texture2D(map, vUv).a; float x = (vUv.x - .19) / .62; float d = fract(t) * 1.5 - .2 - x;
          float trail = d >= 0. ? exp(-d * 4.5) : exp(d * 50.); float k = a * (.22 + 1.25 * trail) * amp;
          if (k < .003) discard; gl_FragColor = vec4(color * k, k); }`,transparent:!0,depthWrite:!1,blending:Jn}),bi=De(128,128,Se=>{let Ve=Se.createRadialGradient(64,64,0,64,64,64);Ve.addColorStop(0,"rgba(0,0,0,.55)"),Ve.addColorStop(.55,"rgba(0,0,0,.28)"),Ve.addColorStop(1,"rgba(0,0,0,0)"),Se.fillStyle=Ve,Se.fillRect(0,0,128,128)}),bt=new fr(1,1);bt.rotateX(-Math.PI/2);let _t=(Se,Ve,Oe,Lt,ut,Jt,tn,xn,Ei)=>{let ci=new lt(Se,Ve);return ci.position.set(Oe,Lt,ut),ci.scale.set(Jt,tn??Jt,xn??Jt),Ei&&Ei.add(ci),ci},pi=(()=>{let Se=[[0,.29],[.07,.287],[.14,.276],[.2,.258],[.25,.232],[.29,.2],[.32,.162],[.34,.118],[.352,.07],[.357,.03],[.36,.012],[.4,.006],[.44,0],[.462,-.008],[.468,-.02],[.458,-.028],[.43,-.022],[.37,-.014],[.33,-.01]],Ve=new zs(Se.map(([Oe,Lt])=>new ce(Oe,Lt)),64);return Ve.scale(1,1,.96),Ve})();function qi(Se={}){let Ve=new ri,Oe=new ri;Ve.add(Oe);let Lt=Se.shadow!==!1?_t(bt,new Ni({map:bi,transparent:!0,depthWrite:!1,opacity:.9}),0,.006,.05,1.05,1,.95,Ve):null,ut=Se.mode==="balloon"?Bt.balloon:Bt.skin,Jt=new lt(Ke,ut);Oe.add(Jt);let tn=new lt(Ft,new Ni({map:Se.sleep?wt.sleep:wt.awake,color:12894930,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));tn.renderOrder=3,Oe.add(tn);let xn=new lt(Zt,li());xn.renderOrder=4,Se.sleep&&(xn.material.uniforms.map.value=wt.glowSleep),Oe.add(xn);let Ei=new ri;Ei.position.y=.805+.09,Oe.add(Ei),[-1,1].forEach(ki=>{let ni=Ct(new lt(at,Bt.eye),ki*1.07,.805,-.006);ni.position.y-=.805+.09,ni.scale.set(.04,.047,.026),Ei.add(ni);let mo=nt(ki*1.07,.805),sa=new lt(at,Bt.shine);sa.position.copy(ni.position).addScaledVector(mo,.019).add(new b(-ki*.011,.015,.007)),sa.scale.setScalar(.012),Ei.add(sa)}),[-1,1].forEach(ki=>[.575,.54].forEach(ni=>{let mo=Ct(new lt(new hl(.0055,.026,4,10),Bt.gill),ki*1.2,ni,.001),sa=Le(ki*1.2+.01,ni).sub(Le(ki*1.2-.01,ni)).normalize();mo.quaternion.setFromUnitVectors(new b(0,1,0),sa),Oe.add(mo)})),[-1,1].forEach(ki=>{let ni=Ct(new lt(at,Bt.nose),ki*.36,.93,-.002);ni.scale.set(.013,.009,.006),Oe.add(ni)});let ci=[-1,1].map(ki=>{let ni=Ct(new lt(at,Bt.blush),ki*.82,.66,-.002);return ni.scale.set(.05,.026,.008),ni.visible=!1,Oe.add(ni),ni}),si=ki=>{let ni=new ri;ni.position.set(ki*.44,.62+.09,.02),Oe.add(ni);let mo=new lt(it,ut);return mo.position.set(ki*.025,0,0),ni.add(mo),ni.rotation.z=ki*.14,ni},_n=si(-1),nn=si(1),wr=ki=>{let ni=new ri;return ni.position.set(ki*.2,.1,.06),Oe.add(ni),Se.mode==="sit"?_t(It,ut,0,-.02,.09,.135,.13,.15,ni):_t(It,ut,0,-.01,.06,.19,.1,.21,ni),ni},po=wr(-1),vr=wr(1),Zn=null,Ph=null;if(Se.hat){Zn=new ri,Zn.position.set(0,.91+.09,.01),Zn.rotation.x=-.07,Oe.add(Zn);let ki=new lt(pi,Bt.hat);Zn.add(ki),_t(kt,Bt.brim,0,.12,.33,.055,.03,.055,Zn).rotation.x=Math.PI/2-.35,Ph=_t(at,Bt.lamp,0,.125,.345,.036,.036,.016,Zn),Ph.rotation.x=-.35}let tf=null;return Se.ball&&(tf=_t(at,Bt.ball,0,-.5,.12,.1,.065,.065,nn),_t(kt,Bt.lace,0,-.5+.06,.12,.004,.02,.05,nn).rotation.z=Math.PI/2),{root:Ve,body:Oe,shell:Jt,visor:tn,pulse:xn,eyes:Ei,finL:_n,finR:nn,footL:po,footR:vr,hat:Zn,lamp:Ph,ball:tf,blush:ci,shadow:Lt,o:Se,seed:Math.random()*20,hop:-1,wave:-1,cheer:-1,excite:0,yaw:0,pitch:0,beatT:Math.random(),nextBlink:1+Math.random()*3,blinkT:-1,mode:Se.mode||"stand",sleep:!!Se.sleep}}return{make:qi,mat:Bt,m:_t,sphere:at,cylG:kt,setSleep:(Se,Ve)=>{Se.sleep!==Ve&&(Se.sleep=Ve,Se.visor.material.map=Ve?wt.sleep:wt.awake,Se.pulse.material.uniforms.map.value=Ve?wt.glowSleep:wt.glow,Se.visor.material.needsUpdate=!0)},LIFT:.09}})();function gr(){let g=new ri,v=Pt.mat,y=Pt.m,C=new Sn(1,1,1);y(C,v.cart,0,.3,0,.78,.22,1.25,g),y(C,v.cartTrim,0,.3,.63,.8,.04,.02,g),y(C,v.crate,0,.58,.28,.62,.34,.5,g),y(C,v.crateGlow,0,.76,.28,.5,.02,.38,g),[[-.4,.45],[.4,.45],[-.4,-.42],[.4,-.42]].forEach(([q,ie])=>{let ue=y(Pt.cylG,v.tire,q,.14,ie,.14,.08,.14,g);ue.rotation.z=Math.PI/2}),y(Pt.sphere,v.lamp,0,.34,.66,.06,.045,.02,g),y(Pt.cylG,v.cart,-.3,.85,-.5,.015,.9,.015,g);let B=y(Pt.sphere,N.beacon,-.3,1.32,-.5,.05,.05,.05,g);return{g,beacon:B}}let Ci={},zo=new ri;r.add(zo);let js=10,ho=new Mt;ho.setAttribute("position",new qe(new Float32Array(6*js*2*3),3).setUsage(Ya));let ea=new eo(ho,Pt.mat.rope);ea.frustumCulled=!1,r.add(ea);let wi=_i(48,Bi(yn,new xe(9300191).multiplyScalar(1.6),{blending:Jn}));wi.st.forEach(g=>{g.age=g.life=1});function ta(g){let v=g.root.scale.x;g.root.updateMatrixWorld();let y=new b(0,.8,.2).applyMatrix4(g.root.matrixWorld),C=0;for(let B of wi.st){if(B.age<B.life)continue;let q=Math.random()*Math.PI*2,ie=.5+Math.random();if(B.x=y.x,B.y=y.y,B.z=y.z,B.vx=Math.cos(q)*v*1.4,B.vz=Math.sin(q)*v*1.4,B.vy=ie*v*1.6,B.age=0,B.life=.7+Math.random()*.4,B.s0=v*.09,B.s1=v*.02,B.gr=v*2.4,++C>=12)break}}{let g=(ue,L)=>{let W=Pt.make(L);return W.k=ue,zo.add(W.root),Ci[ue]=W,W};g("sitter",{mode:"sit",shadow:!1});let v=g("tech",{mode:"tech",hat:!0});v.tray=new ri,v.root.add(v.tray),Pt.m(new Sn(1,1,1),Pt.mat.tray,0,0,0,.5,.05,.62,v.tray),v.led=Pt.m(new Sn(1,1,1),Pt.mat.off,0,0,-.315,.42,.025,.012,v.tray);let y=g("cart",{mode:"cart",shadow:!1});y.cart=gr(),y.root.add(y.cart.g),g("campus",{mode:"balloon",shadow:!1}),g("plant",{mode:"balloon",hat:!0,shadow:!1}),g("rider",{mode:"sit",shadow:!1}),g("runner",{mode:"run",ball:!0});let C=g("hot",{mode:"hot"});C.fan=new ri,C.fan.position.set(.02,-.5,.1),C.finL.add(C.fan);let B=new Nc(1,24,0,Math.PI),q=new lt(B,Pt.mat.fan);q.scale.setScalar(.22),q.rotation.y=Math.PI/2,C.fan.add(q),Pt.m(Pt.cylG,Pt.mat.fan,0,-.06,0,.012,.14,.012,C.fan);let ie=De(64,64,ue=>{ue.fillStyle="#fff",ue.font='900 52px "Big Shoulders Display","Arial Narrow",sans-serif',ue.textAlign="center",ue.textBaseline="middle",ue.fillText("z",32,34)});Ci.plant.zs=[0,1,2].map(()=>{let ue=new Rs(new jr({map:ie,color:new xe(13624319),transparent:!0,depthWrite:!1}));return ue.visible=!1,r.add(ue),ue})}function Al(g){let v=Ci,y=Y.heroRack,C=Y.heroFace||1;v.sitter.root.position.set(y.x-.12*C,y.y+yt.h,y.z+C*(yt.d/2-.2)),v.sitter.root.rotation.y=C>0?0:Math.PI,v.sitter.root.scale.setScalar(.62);let B=Y.heroHall,q=B&&(B.racks.find(fe=>fe.line===0&&Math.abs(fe.x-(B.heroX+7.2))<.31)||B.racks.find(fe=>fe.line===0&&Math.abs(fe.x-(B.heroX+3.6))<.31));v.tech.root.visible=!!q,q&&(v.tech.root.position.set(B.ix+q.x,.2,B.iz+q.z+C*(yt.d/2+.78)),v.tech.root.rotation.y=C>0?Math.PI:0,v.tech.root.scale.setScalar(.95)),v.cart.root.visible=!!(B&&B.lines>=3),B&&(v.cart.path={x:B.ix,z0:B.iz+B.inD/2-mh-2*yt.d-bl-1,z1:B.iz-B.inD/2+1.6},v.cart.root.scale.setScalar(1));let ie=ke.campus,ue=ke.nb>0;v.campus.anchor=ue?new b(ie.minX+(ie.maxX-ie.minX)*.62,0,ie.minZ-6):new b(y.x-1.4,.2,y.z-.9),v.campus.size=ue?Math.min(46,30+(ie.maxX-ie.minX)*.02):1.15,v.campus.lift=ue?30+v.campus.size*.5:4.4,v.campus.drift=ue?new b(4,0,-10):new b(-.5,0,.4);let L=Y.plant,W=Y.P;if(v.plant.anchor=new b(W.maxX-8,0,W.minZ+8),v.plant.size=g.p.shape==="reactor"?56:g.p.shape==="cell"?12:g.p.shape==="aero"?20:30,v.plant.lift=L.h+v.plant.size*.75+(g.p.shape==="cell"?6:10),v.plant.drift=new b(-v.plant.size*.5,0,v.plant.size*.4),v.plant.sleep&&g.many&&(v.plant.cheer=performance.now()),Pt.setSleep(v.plant,!g.many),v.hot.root.visible=!!B,B){let fe=ke.halls[1];fe?v.hot.root.position.set(fe.x-ke.bw/2+12+(ke.bw-20)/6*.5,Hn+.06,fe.z):v.hot.root.position.set(B.ix-B.inW/2-dr/2,nr+.2,B.iz+2),v.hot.root.rotation.y=.5,v.hot.root.scale.setScalar(1.1)}v.hot.pue=Wt.pue,v.hot.blush.forEach(fe=>{fe.visible=Wt.pue>=1.3}),v.rider.root.position.copy(Y.truckTop),v.rider.root.rotation.y=0,v.rider.root.scale.setScalar(1.05),v.runner.root.visible=!!Y.fieldC,Y.fieldC&&(v.runner.path={x0:Y.fieldC.x-46,x1:Y.fieldC.x+46,z:Y.fieldC.z+6}),xr.k&&Cl()}let rr=new b,Pn=new b,ia=(g,v)=>{Pn.copy(v),g.root.worldToLocal(Pn);let y=Math.atan2(Pn.x,Pn.z),C=Math.atan2(Pn.y-.8,Math.hypot(Pn.x,Pn.z));return{yaw:y,pitch:C,d:Pn.length()}},uo=(g,v,y)=>Math.min(y,Math.max(v,g));function fo(g,v){let y=Ci,C=g/1e3,B=mn,q=Pt.LIFT,ie=0,ue=ho.attributes.position.array;Object.values(y).forEach(L=>{if(!L.root.visible)return;let W=B?L.seed:C+L.seed,fe=L.root.scale.x;!B&&!L.sleep&&(L.nextBlink-=v,L.nextBlink<=0&&(L.blinkT=0,L.nextBlink=Math.random()<.25?.32:2.2+Math.random()*3.6),L.blinkT>=0&&(L.blinkT+=v,L.blinkT>.16&&(L.blinkT=-1))),L.eyes.scale.y=L.sleep?.14:L.blinkT>=0?.12+Math.abs(L.blinkT-.08)/.08*.88:1,L.excite=Math.max(0,L.excite-v*.35),L.beatT+=B?0:v*(L.sleep?.35:.75+L.excite*1.4),L.pulse.material.uniforms.t.value=B?.55:L.beatT,L.pulse.material.uniforms.amp.value=L.sleep?.55:1;let pe=B?0:Math.sin(W*2.1),be=Math.sin(W*2.4)*.01,Le=B?0:Math.sin(W*1.9)*.06,nt=0,Ct=0,Be=0,ht=0;L.finL.rotation.set(0,0,-.14-Le),L.finR.rotation.set(0,0,.14+Le),L.footL.rotation.set(0,0,0),L.footR.rotation.set(0,0,0),L.footL.position.set(-.2,.1,.06),L.footR.position.set(.2,.1,.06);let Ht=ia(L,o.position),vt=uo(1-(Ht.d-3)/10,0,1),Ke=Ht,it=.7;if(L.mode==="sit"){if(nt=-q,L.footL.position.set(-.2,.07,.36),L.footR.position.set(.2,.07,.36),L.footL.rotation.x=1+Math.sin(W*3.2)*.4,L.footR.rotation.x=1+Math.sin(W*3.2+2.2)*.4,L.k==="sitter"){let Me=B?0:Math.max(0,Math.sin(W*.9))**6;L.finR.rotation.set(-1*Me,0,.14+Le+1.4*Me),W%9<6||vt<.2?(Ke=ia(L,zt.position),Be=1,it=.9):Be=vt,Ct=Me*.12}else{let Me=B?0:Math.max(0,Math.sin(W*.7))**4;L.finL.rotation.set(0,0,-.14-2.4*Me+Math.sin(W*9)*.25*Me),Be=vt}be*=.4}else if(L.mode==="tech"){let Me=W%7/7,Je=Me<.17?Me/.17:Me<.4?1:Me<.57?1-(Me-.4)/.17:0;L.tray.position.set(0,.66,.62-.34*(1-Je)+.05),L.finL.rotation.set(-1.25,0,-.32),L.finR.rotation.set(-1.25,0,.32),Ct=.1-.12*Je,L.body.position.z=-.12*Je,L.led.material=Je<.02&&Me>.6?Pt.mat.on:Pt.mat.off,Be=Me>.7?vt:0,Me>.7&&vt>.3&&L.finR.rotation.set(-.2,0,.3+Math.max(0,Math.sin((Me-.7)/.3*Math.PI))*2.2)}else if(L.mode==="cart"){let Me=L.path;if(Me){let Je=Math.abs(Me.z1-Me.z0),mt=2.4,wt=Je/mt+1.2,ii=2*wt,Ft=B?.3:(C*1+L.seed)%ii,Zt,li;if(Ft<wt){let bi=Math.min(1,Ft/(Je/mt));Zt=Me.z0+(Me.z1-Me.z0)*bi,li=Math.sign(Me.z1-Me.z0),Ft>Je/mt&&(li*=Math.cos(Math.min(1,(Ft-Je/mt)/1.2)*Math.PI))}else{let bi=Math.min(1,(Ft-wt)/(Je/mt));Zt=Me.z1+(Me.z0-Me.z1)*bi,li=Math.sign(Me.z0-Me.z1),Ft-wt>Je/mt&&(li*=Math.cos(Math.min(1,(Ft-wt-Je/mt)/1.2)*Math.PI))}L.root.position.set(Me.x+.2,.2,Zt),L.root.rotation.y=li>=0?0:Math.PI}L.finL.rotation.set(-1.1,0,-.2),L.finR.rotation.set(-1.1,0,.2),L.cart.beacon.visible=B||Math.sin(C*9)>0,nt=.41-q*.82,L.body.position.z=-.38,be=Math.abs(Math.sin(W*7))*.01,Be=vt*.6}else if(L.mode==="balloon"){let Me=L.size||20,Je=B?0:Math.sin(W*.23)*.6+Math.sin(W*.61+2)*.4,mt=B?0:Math.sin(W*.35)*.5,wt=B?0:Math.sin(W*.27+1)*.5;L.root.scale.setScalar(Me),L.root.position.set(L.anchor.x+L.drift.x*(1+mt*.15+Je*.08),L.anchor.y+L.lift+(B?0:Math.sin(W*.6)*Me*.045),L.anchor.z+L.drift.z*(1+wt*.15));let ii=0;if(L.cheer>=0){let Zt=(g-L.cheer)/1800;Zt>=1?L.cheer=-1:ii=Zt}ht=ii?(1-Math.pow(1-ii,3))*Math.PI*2:0,L.root.rotation.set(mt*.06+Je*.03,.5+mt*.25+ht,wt*.05),L.root.updateMatrixWorld();let Ft=B?0:Math.sin(W*1.1);L.finL.rotation.set(Ft*.25,0,-.3-Math.sin(W*.8)*.14-(ii?Math.sin(ii*Math.PI)*2.2:0)),L.finR.rotation.set(-Ft*.25,0,.3+Math.sin(W*.8+1)*.14+(ii?Math.sin(ii*Math.PI)*2.2:0)),L.footL.rotation.x=.3+Ft*.15,L.footR.rotation.x=.3-Ft*.15,be=0,Be=vt*.5,it=.5,L.zs&&L.zs.forEach((Zt,li)=>{if(Zt.visible=L.sleep,!L.sleep)return;let bi=(B?.3*li:C*.35+li/3)%1;rr.set(.32+bi*.5,1.15+bi*.7,.1).applyMatrix4(L.root.matrixWorld),Zt.position.copy(rr),Zt.scale.setScalar(Me*(.14+bi*.16)),Zt.material.opacity=Math.sin(Math.PI*bi)*.9}),[[-.3,.2],[.3,.2],[0,-.28]].forEach(([Zt,li],bi)=>{let bt=new b(Zt,q+.02,li).applyMatrix4(L.root.matrixWorld),_t=new b(L.anchor.x+(bi-1)*Me*.06,L.anchor.y+.05,L.anchor.z+(bi===2?-Me*.05:Me*.03)),pi=Me*(.05+.02*Je),qi=bt.clone();for(let oi=1;oi<=js;oi++){let Se=oi/js,Ve=bt.clone().lerp(_t,Se),Oe=Math.sin(Math.PI*Se)*pi;Ve.x+=Oe*.8,Ve.z-=Oe*.5,ue.set([qi.x,qi.y,qi.z,Ve.x,Ve.y,Ve.z],ie),ie+=6,qi=Ve}})}else if(L.mode==="hot"){let Me=3+(L.pue-1)*40;L.finL.rotation.set(-.6,0,-.9-Math.abs(Math.sin(W*Me*.5))*.5),L.fan.rotation.set(0,0,Math.sin(W*Me)*.5),L.body.rotation.z=Math.sin(W*.8)*.03,Be=vt*.8}else if(L.mode==="run"){let Me=L.path;if(Me){let mt=Me.x1-Me.x0,wt=5.2,ii=mt/wt,Ft=B?.2:(C+L.seed)%(2*ii),Zt=Ft<ii,li=Zt?Ft/ii:(Ft-ii)/ii;L.root.position.set(Zt?Me.x0+mt*li:Me.x1-mt*li,0,Me.z),L.root.rotation.y=Zt?Math.PI/2:-Math.PI/2}let Je=W*11;L.footL.rotation.x=Math.sin(Je)*.7,L.footR.rotation.x=-Math.sin(Je)*.7,L.finL.rotation.set(Math.sin(Je)*.6,0,-.25),L.finR.rotation.set(-.5,0,.55),Ct=.16,be=Math.abs(Math.sin(Je))*.06}else{let Me=Math.sin(W*.9);L.footL.rotation.x=Math.max(0,Me)*.25,L.footR.rotation.x=Math.max(0,-Me)*.25,Be=vt}if(L.wave>=0){let Me=(g-L.wave)/1400;if(Me>=1)L.wave=-1;else{let Je=Math.sin(Math.PI*Math.min(1,Me*1.6))**.5*(Me<.85?1:(1-Me)/.15);L.finL.rotation.set(-.2*Je,0,-.14-2.5*Je+Math.sin(Me*28)*.3*Je),Be=Math.max(Be,1),Ke=Ht,it=.9}}let It=Be?uo(Ke.yaw,-it,it)*Be:0,at=Be?uo(Ke.pitch,-.3,.35)*Be:0,kt=Math.min(1,v*(B?60:3.2));L.yaw+=(It-L.yaw)*kt,L.pitch+=(at-L.pitch)*kt,L.body.rotation.y=L.yaw,L.body.rotation.x=Ct-L.pitch*.35,L.mode!=="tech"&&L.mode!=="cart"&&(L.body.position.z=0);let Xi=0,ti=0;if(L.hop>=0){let Me=(g-L.hop)/700;Me>=1?L.hop=-1:(Xi=Math.sin(Math.PI*uo((Me-.12)/.76,0,1))*.34,ti=Me<.12?-Math.sin(Me/.12*Math.PI)*.1:Me>.88?-Math.sin((Me-.88)/.12*Math.PI)*.08:.04)}let Bt=L.mode==="cart"?.82:1;if(L.body.scale.set(Bt*(1-.012*pe-ti*.6),Bt*(1+.016*pe+ti),Bt*(1-.012*pe-ti*.6)),L.body.position.y=nt+be+Xi,L.shadow){let Me=1-Xi*1.3;L.shadow.scale.set(1.05*Me,1,.95*Me),L.shadow.material.opacity=.9*Me}});for(let L=ie;L<ue.length;L++)ue[L]=0;ho.attributes.position.needsUpdate=!0;for(let L=0;L<wi.n;L++){let W=wi.st[L];if(W.age>=W.life){wi.alpha[L]=0;continue}W.age+=v;let fe=W.age,pe=fe/W.life;wi.pos[L*3]=W.x+W.vx*fe,wi.pos[L*3+1]=W.y+W.vy*fe-W.gr*fe*fe,wi.pos[L*3+2]=W.z+W.vz*fe,wi.size[L]=W.s0+(W.s1-W.s0)*pe,wi.alpha[L]=(1-pe)*.95}wi.g.attributes.position.needsUpdate=!0,wi.g.attributes.aSize.needsUpdate=!0,wi.g.attributes.aAlpha.needsUpdate=!0}let Xn=document.createElement("div");Xn.className="bubble3d",Xn.setAttribute("role","status"),Ae.parentNode.appendChild(Xn);let xr={k:null,until:0};function Rl(g){let v=yh,y=v.p,C=ai(v.c.kw*v.c.rack,3);return{sitter:`That token cost ${xh(v.jTok)}. Worth it.`,tech:`Hot swap! This rack draws ${C} kW.`,cart:`Delivering ${co(v.tps)} tokens a second.`,campus:ke.nb?`${Vn(v.facMW)} and counting!`:`It\u2019s a party: ${ai(v.chips,2)} chips\u2019 worth.`,plant:v.many?`${gn(v.build)} ${v.build===1?y.one:y.many}, coming up.`:`I only need ${Js(v)} of this one. Zzz.`,hot:Wt.pue>=1.3?`PUE ${Wt.pue.toFixed(2)}. It\u2019s getting hot up here.`:`PUE ${Wt.pue.toFixed(2)}. Cooling adds ${Math.round((Wt.pue-1)*100)}%.`,rider:y.gas?"Next stop: the turbine queue.":"Special delivery!",runner:"110 meters. I paced it out."}[g]}function ko(g,v,y=3200){let C=Ci[g];C&&(xr.k=g,xr.until=performance.now()+y,Xn.textContent=v||Rl(g),Xn.classList.add("on"),mn||(C.hop=performance.now(),C.excite=1,ta(C)))}function Cl(){let g=xr.k;if(!g)return;let v=Ci[g];if(performance.now()>xr.until||!v.root.visible){Xn.classList.remove("on"),performance.now()>xr.until+400&&(xr.k=null);return}rr.set(0,v.hat?1.36:1.2,0).applyMatrix4(v.root.matrixWorld).project(o);let y=(rr.x+1)/2*an,C=(1-rr.y)/2*Li,B=rr.z>1||y<-60||y>an+60||C<-40||C>Li+40;Xn.style.opacity=B?"0":"";let q=Xn.offsetWidth,ie=Xn.offsetHeight,ue=Math.min(an-q-12,Math.max(12,y-18)),L=C;for(let W=0;W<3;W++){let fe=xt.find(pe=>ue+q>pe.l&&ue<pe.r&&L>pe.t&&L-ie<pe.b);if(!fe)break;L=fe.t<Li/2?fe.b+ie+10:fe.t-10}Xn.style.transform=`translate(${ue.toFixed(1)}px,${L.toFixed(1)}px) translate(0,-100%)`}function Eh(g){let v=Ci[g],y=v.root.scale.x;v.root.updateMatrixWorld();let C=new b(0,v.mode==="sit"?.5:.62,0).applyMatrix4(v.root.matrixWorld),B=v.mode==="tech"?Y.heroFace>0?1.3:Math.PI+1.3:v.mode==="cart"?v.root.rotation.y+.25:v.mode==="run"?v.root.rotation.y+.75:v.root.rotation.y+.38,q=v.mode==="balloon"?y*3.4:v.mode==="cart"?5.5:v.mode==="run"?7:v.mode==="hot"?6:Math.max(3.2,y*4.2);return{target:C,dist:q,az:B,el:v.mode==="balloon"?.05:v.mode==="cart"?.3:.16,follow:v.mode==="cart"||v.mode==="run"?g:null}}function Pl(g){let v=Ci[g],y=v.root.scale.x,C=o.position.distanceTo(rr.set(0,.5,0).applyMatrix4(v.root.matrixWorld));return y/(2*C*Math.tan(o.fov*Math.PI/360))*Li}function S(g){let v=null,y=1/0;return Object.values(Ci).forEach(C=>{if(!C.root.visible)return;let B=C.root.scale.x,q=rr.set(0,.6,0).applyMatrix4(C.root.matrixWorld),ie=2*o.position.distanceTo(q)*Math.tan(o.fov*Math.PI/360)/Li,ue=new Ji(q.clone(),Math.max(.66*B*(C.mode==="cart"?1.4:1),ie*16));if(g.intersectsSphere(ue)){let L=g.origin.distanceTo(q);L<y&&(y=L,v=C.k)}}),v}function z(){let g=new on().setFromPoints([new b(Y.plant.c.x-Y.plant.w/2,0,Y.plant.c.z-Y.plant.d/2),new b(ke.campus.maxX,0,ke.campus.maxZ),new b(ke.campus.minX,0,ke.campus.minZ),new b(Y.plant.c.x+Y.plant.w/2,0,Y.plant.c.z+Y.plant.d/2)]);return Y.field&&ke.nb&&g.expandByPoint(Y.field.clone().add(new b(60,0,30))),g}function Q(g){let v=(fe,pe,be,Le)=>({target:fe,dist:pe,az:be,el:Le}),y=z(),C=y.getSize(new b),B=y.getCenter(new b),q=ge.k,ie=1,ue=Y.heroFace||1,L=ue>0?0:Math.PI,W=Y.heroRack;if(g==="token")return v(new b(W.x+.1*ue,2.86,W.z+ue*(yt.d/2+.1)),2.5*q,L-.32,.1);if(g==="rack")return v(new b(W.x+.45,2.05,W.z+ue*(yt.d/2+.45)),5.1*q,L-.3,.05);if(g==="hall")return ke.nb?v(Y.hall.c.clone().add(new b(0,1,0)),(Math.max(Y.hall.w,Y.hall.d)*1.12+16)*q,.45,.66):v(Y.heroRack.clone().add(new b(0,1,0)),14*q,.6,.5);if(g==="campus"){let fe=ke.campus,pe=fe.maxX-fe.minX,be=fe.maxZ-fe.minZ;return v(new b((fe.minX+fe.maxX)/2,0,(fe.minZ+fe.maxZ)/2+be*.05),(Math.max(pe,be*1.3)*.9+70)*q*ie,.62,.62)}if(g==="power"){let fe=Ci.plant.lift+Ci.plant.size*1.1;return v(Y.plant.c.clone().add(new b(Y.plant.w*.1,Math.max(Y.plant.h*.3,fe*.38),0)),(Math.max(Y.plant.w,Y.plant.d)*1.05+Math.max(Y.plant.h*1.6,fe*1.15)+50)*q*ie,-.72,.3)}return pn?v(B.setY(0),Math.max(C.x*.7,C.z*1.5)+160,1.42,.42):v(B.setY(0),(Math.max(C.x,C.z*1.6)*.92+150)*q*ie,.34,.3)}let Z=g=>new b(Math.sin(g.az)*Math.cos(g.el),Math.sin(g.el),Math.cos(g.az)*Math.cos(g.el)).multiplyScalar(g.dist);function $(g){s.target.copy(g.target),o.position.copy(g.target).add(Z(g)),o.lookAt(g.target),s.update()}let me=null,Fe=!1,ye=!1,Ie=null;function He(g,v,y=!1){if(mn){$(g);return}let C=o.position.clone().sub(s.target),B=C.length(),q=Math.atan2(C.x,C.z),ie=Math.asin(Math.min(1,C.y/B)),ue=g.az-q;ue=((ue+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,me={t0:performance.now(),dur:v??Math.min(4200,1200+520*Math.abs(Math.log10(g.dist/B))),from:{t:s.target.clone(),d:B,az:q,el:ie},to:g,daz:ue},Fe=y,s.enabled=!1,s.autoRotate=!1,Ie=null}let pt=g=>g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2,Rt=new b;function We(){if(!Ie||me)return;let g=Ci[Ie];if(!g||!g.root.visible){Ie=null;return}Rt.set(0,.55,0).applyMatrix4(g.root.matrixWorld).sub(s.target),s.target.add(Rt),o.position.add(Rt)}function Dt(g){if(!me)return;let v=me,y=Math.min(1,(g-v.t0)/v.dur),C=pt(y);if(v.to.follow){let fe=Ci[v.to.follow];v.to.target.set(0,.55,0).applyMatrix4(fe.root.matrixWorld)}let B=Math.exp(Math.log(v.from.d)+(Math.log(v.to.dist)-Math.log(v.from.d))*C),q=v.to.dist-v.from.d,ue=(Math.abs(q)<1e-6?C:Math.min(1,Math.max(0,(B-v.from.d)/q)))*.75+C*.25;s.target.copy(v.from.t).lerp(v.to.target,ue);let L=v.from.az+v.daz*C,W=v.from.el+(v.to.el-v.from.el)*C;if(o.position.copy(s.target).add(Z({dist:B,az:L,el:W})),o.lookAt(s.target),Fe){let fe="token";for(let pe of["rack","hall","campus","all"])B>=Q(pe).dist*.7&&(fe=pe);fe!==Oi&&(Oi=fe,Er(fe))}y>=1&&(me=null,s.enabled=!ao,s.update(),Fe&&(Fe=!1,document.body.classList.remove("intro"),Oi="all",Er("all")),v.done&&v.done(),v.to.follow&&(Ie=v.to.follow),s.autoRotate=!mn&&Oi==="all"&&!ye)}let vi=ct("#scale"),ei=ct("i",vi),Qt=ct("span",vi),zi="",Xe=g=>{let v=2*g*Math.tan(o.fov*Math.PI/360)/Li,y=(pn?70:110)*v,C=Math.floor(Math.log10(y)),B=10**C,q=[5,2,1].map(ie=>ie*B).find(ie=>ie<=y)||B;return{wpp:v,nice:q,txt:q<1?`${Math.round(q*100)} cm`:q<1e3?`${gn(q)} m`:`${ai(q/1e3,2)} km`}};function en(){let{wpp:g,nice:v,txt:y}=Xe(o.position.distanceTo(s.target));y!==zi&&(Qt.textContent=y,zi=y),ei.style.width=`${(v/g).toFixed(1)}px`}let ke=null,_r=-1e9,Ai=null,zr=!1;function or(g){ke=_e(g);let v=`${ke.nb}|${ke.k}|${ke.nHero}|${g.c.k}|${ke.bw.toFixed(1)}`,y=`${g.p.k}|${g.many?g.build:"ghost"}`,C=`${v}|${y}|${Math.min(8,Math.max(2,Math.ceil(g.facMW/140)+1))}`,B=!1;if(v!==$e.c&&(At.campus&&et(At.campus),At.campus=he(g,ke),r.add(At.campus),$e.c=v,B=!0,!ke.nb)){let q=At.campus,ie=new ri;q.add(ie),Tr(ie,g,{racks:[{x:0,z:0,face:1,line:0}],inW:4,inD:4,lines:1,lineZ:[0],half:1,w:4,d:4})}if(y!==$e.p||C!==$e.g||B){At.plant&&et(At.plant),At.grid&&et(At.grid),At.refs&&et(At.refs);let q={c:new b(ke.campus.minX-60-37,0,0),w:74};Y.sub=q;let ie=le(g);At.plant=ie.g,r.add(ie.g),At.grid=Ce(g,ke,ie.P),r.add(At.grid),At.refs=ne(g,ke,ie.P),r.add(At.refs),Ln(g),$e.p=y,$e.g=C,B=!0}B&&Al(g),B&&zr&&(_r=performance.now()),zr=!1,Re(g,ke),Ut=Math.max(.15,Math.min(1,(Math.log10(Math.max(10,g.tps))-1)/8)),Pi=Math.max(.25,Math.min(1.6,Math.log10(Math.max(.001,g.facMW)*1e3+10)/4)),requestAnimationFrame(dt)}function Tr(g,v,y){let C=v.c;j(V.box,N.pad,[[0,0,0,5,.2,5]],g);let B=new ri;B.position.set(0,.2,0),g.add(B);let q=new lt(V.box,N.rack);q.scale.set(yt.w,yt.h,yt.d),B.add(q);let ie=yt.d/2+.006,ue=v.chips,L=de(C.led,1.35),W=(fe,pe,be=.5,Le=.03)=>{let nt=new lt(V.box,pe);nt.scale.set(be,Le,.012),nt.position.set(0,fe,ie),B.add(nt)};if(C.rack===72){let fe=[["p"],["p"],...Array(10).fill(["c"]),...Array(9).fill(["s"]),...Array(8).fill(["c"]),["p"],["p"]],pe=0;fe.forEach(([be],Le)=>{let nt=yt.h-.12-Le*((yt.h-.24)/(fe.length-1));if(be==="c"){let Ct=pe*4<ue;pe++,W(nt,Ct?L:N.off),W(nt+.002,Ct?N.lamp:N.off,.05,.028)}else W(nt,be==="p"?N.coral:N.blue,.5,.022)})}else{for(let fe=0;fe<4;fe++){let pe=.35+fe*.46,be=fe*8<ue,Le=new lt(V.box,N.dark);Le.scale.set(.54,.4,.01),Le.position.set(0,pe,ie-.002),B.add(Le);for(let nt=0;nt<6;nt++)W(pe+.04+nt*.055,be?L:N.off,.44,.016)}W(.12,N.coral),W(yt.h-.1,N.coral)}Y.heroRack=new b(0,.2,0),Y.heroFace=1,Y.heroHall=null,Y.hall={c:new b(0,0,0),w:5,d:5},R.racks=[{x:0,z:0}],R.roofs=[],Ot.position.set(1.4,.2,yt.d/2+1),Ot.rotation.y=-.7,zt.position.set(.3,2.8,yt.d/2+.34),te.position.set(0,6,3),te.intensity=60}let Ut=.5,Pi=1;function Ln(g){Pe.m&&(Pe.m.parent.remove(Pe.m),Pe.m.dispose(),Pe.m=null),Pe.mb&&(Pe.mb.parent.remove(Pe.mb),Pe.mb.dispose(),Pe.mb=null),Pe.list=[],Pe.lines.forEach((C,B)=>{let q=[0];for(let ue=1;ue<C.pts.length;ue++)q.push(q[ue-1]+C.pts[ue].distanceTo(C.pts[ue-1]));C.len=q[q.length-1],C.cum=q;let ie=Math.max(2,Math.min(C.kind==="g"?60:26,Math.round(C.len/(C.r>1?34:C.kind==="g"?46:22))));for(let ue=0;ue<ie;ue++)Pe.list.push({li:B,u:ue/ie,kind:C.kind})});let v=Pe.list.filter(C=>C.kind==="p").length,y=Pe.list.length-v;Pe.m=new Po(V.ball,de(16029562,3.4),Math.max(1,v)),Pe.m.frustumCulled=!1,r.add(Pe.m),Pe.mb=new Po(V.ball,de(6990079,2.6),Math.max(1,y)),Pe.mb.frustumCulled=!1,r.add(Pe.mb),Pe.m.count=v,Pe.mb.count=y}let di=(g,v,y)=>{let C=v*g.len,B=1;for(;B<g.cum.length-1&&g.cum[B]<C;)B++;let q=g.cum[B-1],ie=g.cum[B],ue=ie>q?(C-q)/(ie-q):0;return y.copy(g.pts[B-1]).lerp(g.pts[B],ue)},yi=new pl,qn=new ce,Ll=new b;function Gu(g){let v=e.getBoundingClientRect();qn.set((g.clientX-v.left)/v.width*2-1,-((g.clientY-v.top)/v.height)*2+1),yi.setFromCamera(qn,o);let y=S(yi.ray);if(y)return"echo:"+y;let C=(q,ie,ue,L)=>new on(new b(q.x-ie/2,0,q.z-L/2),new b(q.x+ie/2,ue,q.z+L/2)),B=[["rack",C(Y.heroRack,1.4,2.6,2),0],["hall",ke.nb?C(Y.hall.c,Y.hall.w,Hn,Y.hall.d):null,0],["power",C(Y.plant.c,Y.plant.w,Y.plant.h,Y.plant.d),0],["campus",C(new b((ke.campus.minX+ke.campus.maxX)/2,0,(ke.campus.minZ+ke.campus.maxZ)/2),ke.campus.maxX-ke.campus.minX,Hn+2,ke.campus.maxZ-ke.campus.minZ),0]];for(let[q,ie]of B)if(ie&&yi.ray.intersectBox(ie,Ll))return q;return null}let Dn=null;e.addEventListener("pointerdown",g=>{Dn={x:g.clientX,y:g.clientY,t:performance.now()},me&&(me=null,s.enabled=!ao,Fe&&(Fe=!1,document.body.classList.remove("intro")))}),e.addEventListener("pointercancel",()=>{Dn=null}),e.addEventListener("pointerup",g=>{if(ao&&Dn&&Math.abs(g.clientX-Dn.x)>28&&Math.abs(g.clientX-Dn.x)>Math.abs(g.clientY-Dn.y)&&Zv(),!Dn||g.button!==0){Dn=null;return}let v=Math.hypot(g.clientX-Dn.x,g.clientY-Dn.y)<6&&performance.now()-Dn.t<450;if(Dn=null,!v)return;let y=Gu(g);if(y&&y.startsWith("echo:")){let C=y.slice(5);Pl(C)<70?(He(Eh(C)),me&&(me.done=()=>ko(C)),me||ko(C)):ko(C);return}y&&y!==Oi?Or(y):y&&Or(y==="hall"?"rack":y==="campus"?"hall":y)});let Th=!1;e.addEventListener("pointermove",g=>{Dn||Th||g.pointerType!=="mouse"||(Th=!0,requestAnimationFrame(()=>{Th=!1;let v=Gu(g);e.style.cursor=v?"pointer":"";let y=v&&v.startsWith("echo:")&&Ci[v.slice(5)],C=performance.now();y&&!mn&&y.wave<0&&C-(y.waved||0)>2600&&(y.wave=C,y.waved=C)}))});let R0=ct("#recenter"),Dl=g=>{ye=g,R0.hidden=!g},C0=0,Hu=()=>{++C0>=2&&n.classList.add("touched")};s.addEventListener("start",()=>{Dl(!0),Ie=null,s.autoRotate=!1,Hu(),Wu()}),s.addEventListener("end",()=>{ra=!1,Ah()}),e.addEventListener("wheel",()=>{Dl(!0),s.autoRotate=!1},{passive:!0}),e.addEventListener("contextmenu",g=>g.preventDefault());let na=new on,kr=new b,Yn=new Set,Vu=null,ra=!1,oa=null,wh=0;function P0(){if(Vu===ke)return na;let g=z(),v=g.getSize(new b);return na.copy(g).expandByVector(new b(Math.max(60,v.x*.15),0,Math.max(60,v.z*.15))),na.min.y=0,na.max.y=Math.max(80,Y.plant.h*1.5),Vu=ke,na}function L0(g){if(me||!ke)return;let v=P0(),y=s.target;kr.copy(y).clamp(v.min,v.max).sub(y),!(kr.lengthSq()<1e-8)&&(kr.multiplyScalar(1-Math.exp(-g*(ra?8:12))),y.add(kr),o.position.add(kr))}function Wu(){clearTimeout(wh),ra=!0,oa||(oa={t:s.target.clone(),d:o.position.distanceTo(s.target)})}let Ah=()=>{clearTimeout(wh),wh=setTimeout(I0,420)};function D0(g,v){let y={};Wn.forEach(be=>{y[be.k]=Q(be.k)});let C=Y.plant,B=ke.campus,q=(B.minX+B.maxX)/2,ie=(B.minZ+B.maxZ)/2,ue=(be,Le)=>Math.hypot(Math.max(be,0),Math.max(Le,0)),L=ue(Math.abs(g.x-C.c.x)-C.w/2,Math.abs(g.z-C.c.z)-C.d/2),W=ue(Math.abs(g.x-q)-(B.maxX-B.minX)/2,Math.abs(g.z-ie)-(B.maxZ-B.minZ)/2),fe=(be,Le)=>Math.sqrt(y[be].dist*y[Le].dist);return v>Math.sqrt(y.all.dist*Math.max(y.campus.dist,y.power.dist))?{k:"all",v:y.all,on:!0}:L<W?{k:"power",v:y.power,on:L===0}:v>fe("campus","hall")?{k:"campus",v:y.campus,on:W===0}:Math.hypot(g.x-y.rack.target.x,g.z-y.rack.target.z)<Math.max(12,v*1.5)&&v<fe("hall","rack")?v<fe("rack","token")?{k:"token",v:y.token}:{k:"rack",v:y.rack}:{k:"hall",v:y.hall}}function I0(){if(!oa||me||ra||Yn.size||Fe)return;let g=oa;oa=null;let v=s.target,y=o.position.distanceTo(v),C=Math.hypot(v.x-g.t.x,v.z-g.t.z)>g.d*.1,B=Math.abs(Math.log(y/g.d))>.2;if(!C&&!B)return;let{k:q,v:ie,on:ue}=D0(v,y);if(q===Oi)return;Oi=q,Er(q);let L=ue&&y<g.d*.85&&y<ie.dist*.5;if(!["campus","power","all"].includes(q)||L)return;let W=o.position.clone().sub(v),fe=Math.atan2(W.x,W.z),pe=Math.asin(Math.min(1,W.y/y));He({target:ie.target.clone(),dist:Math.min(ie.dist*1.35,Math.max(ie.dist*.65,y)),az:fe,el:Math.max(.1,pe)},1100)}addEventListener("keydown",g=>{if(g.metaKey||g.ctrlKey||g.altKey||g.target.closest&&g.target.closest("input, textarea, select"))return;let v=g.key.toLowerCase();!"wasd".includes(v)||v.length!==1||(me&&(me=null,s.enabled=!ao,Fe&&(Fe=!1,document.body.classList.remove("intro"))),Yn.size||(Dl(!0),Ie=null,s.autoRotate=!1,Hu(),Wu(),ra=!1),Yn.add(v))});let N0=g=>{Yn.delete(g)&&!Yn.size&&Ah()};addEventListener("keyup",g=>N0(g.key.toLowerCase())),addEventListener("blur",()=>{let g=Yn.size;Yn.clear(),g&&Ah()});let Rh=new b,Xu=new b;function U0(g){if(!Yn.size||me)return;let v=(Yn.has("w")?1:0)-(Yn.has("s")?1:0),y=(Yn.has("d")?1:0)-(Yn.has("a")?1:0);if(!v&&!y)return;Rh.copy(s.target).sub(o.position).setY(0).normalize(),Xu.crossVectors(Rh,o.up).normalize();let C=o.position.distanceTo(s.target);kr.copy(Rh).multiplyScalar(v).addScaledVector(Xu,y).normalize().multiplyScalar(C*.9*g),s.target.add(kr),o.position.add(kr)}let an=1,Li=1,Il=0,Nl=0,qu=()=>{an=n.clientWidth,Li=n.clientHeight,t.setSize(an,Li,!1),l&&(l.setPixelRatio(i),l.setSize(an,Li)),o.aspect=an/Li,$t.value=Li*i/(2*Math.tan(o.fov*Math.PI/360)),Yu(!0),dt()};function Yu(g){if(dt(),g===!0){Il=an/2-ge.cx,Nl=Li/2-ge.cy;return}clearTimeout(Zu),Zu=setTimeout(()=>{dt(),!me&&!ye&&!Fe&&He(Q(Oi),900)},120)}let Zu=0;new ResizeObserver(qu).observe(n);let Ku=ct("#card");new ResizeObserver(()=>n.parentNode.style.setProperty("--cardh",`${Ku.offsetHeight}px`)).observe(Ku);let $u=!0,Ch=performance.now(),Ju=0;new IntersectionObserver(g=>{$u=g[0].isIntersecting}).observe(n),document.addEventListener("visibilitychange",()=>{document.hidden||(Ch=performance.now())});let Qu=new b;function F0(g){if(R.roofs.length&&Math.random()<.45){let y=R.roofs[Math.random()*R.roofs.length|0];g.x=y.x0+Math.random()*(y.x1-y.x0),g.z=y.z0+Math.random()*(y.z1-y.z0),g.y=y.y,g.vy=9+Math.random()*10,g.vx=(Math.random()-.5)*1.4,g.vz=(Math.random()-.5)*1.4,g.life=6+Math.random()*6,g.s0=2.6,g.s1=7}else{let y=Math.random()<(R.racks.length>1?.12:1),C=y?{x:Y.heroRack.x,z:Y.heroRack.z}:R.racks[Math.random()*R.racks.length|0];g.x=C.x+(Math.random()-.5)*.5,g.z=C.z+(Math.random()-.5)*1,g.y=2.3+Math.random()*.3,g.vy=.45+Math.random()*.5,g.vx=(Math.random()-.5)*.12,g.vz=(Math.random()-.5)*.12,g.life=y?7+Math.random()*6:14+Math.random()*10,g.s0=.15,g.s1=y?.28:1.4,y||(g.vy=2.2+Math.random()*3,g.s0=.3,g.s1=3.2)}g.age=0}qt.st.forEach(g=>{g.age=1e9});function O0(g,v){let y=Math.round(qt.n*Ut);for(let L=0;L<qt.n;L++){let W=qt.st[L];if(W.age>=W.life)if(L<y&&Y.heroRack)F0(W),W.age=mn?Math.random()*W.life:-Math.random()*3,qt.cell[L]=Math.random()*Du.length|0;else{qt.alpha[L]=0;continue}W.age+=mn?0:g;let fe=Math.max(0,W.age),pe=fe/W.life;qt.pos[L*3]=W.x+W.vx*fe,qt.pos[L*3+1]=W.y+W.vy*fe+(W.s1>3?fe*fe*.8:0),qt.pos[L*3+2]=W.z+W.vz*fe,qt.size[L]=W.s0+(W.s1-W.s0)*pe,qt.alpha[L]=W.age<0?0:Math.min(1,pe*8)*(1-pe)*(1-pe)*.95}qt.g.attributes.position.needsUpdate=!0,qt.g.attributes.aSize.needsUpdate=!0,qt.g.attributes.aAlpha.needsUpdate=!0,qt.g.attributes.aCell.needsUpdate=!0;let C=(L,W,fe,pe,be,Le,nt)=>{for(let Ct=0;Ct<L.n;Ct++){let Be=L.st[Ct];if(!W.length){L.alpha[Ct]=0;continue}if(Be.age>=Be.life){let vt=W[Ct%W.length];Be.x=vt.x,Be.y=vt.y,Be.z=vt.z,Be.vx=(Math.random()-.5)*pe+1.5*pe,Be.vz=(Math.random()-.5)*pe,Be.vy=fe*(.7+Math.random()*.6),Be.life=nt*(.7+Math.random()*.6),Be.age=mn?Math.random()*Be.life:-Math.random()*nt}Be.age+=mn?0:g;let ht=Math.max(0,Be.age),Ht=ht/Be.life;L.pos[Ct*3]=Be.x+Be.vx*ht,L.pos[Ct*3+1]=Be.y+Be.vy*ht,L.pos[Ct*3+2]=Be.z+Be.vz*ht,L.size[Ct]=be+(Le-be)*Ht,L.alpha[Ct]=Be.age<0?0:Math.sin(Math.PI*Math.min(1,Ht))*.55}L.g.attributes.position.needsUpdate=!0,L.g.attributes.aSize.needsUpdate=!0,L.g.attributes.aAlpha.needsUpdate=!0};C(bn,R.heat,6,2,2.5,11,4),C(En,R.steam,9,5,30,120,14);let B=0,q=0;Pe.list.forEach(L=>{let W=Pe.lines[L.li];!W||!W.len||(mn||(L.u=(L.u+g*(L.kind==="g"?9:26*Pi)/W.len*(W.r>1?2.2:1))%1),di(W,L.u,Qu),je.position.copy(Qu),je.scale.setScalar(W.r),je.rotation.set(0,0,0),je.updateMatrix(),L.kind==="g"?Pe.mb.setMatrixAt(q++,je.matrix):Pe.m.setMatrixAt(B++,je.matrix))}),Pe.m&&(Pe.m.instanceMatrix.needsUpdate=!0),Pe.mb&&(Pe.mb.instanceMatrix.needsUpdate=!0),zt.position.y+=Math.sin(v/700)*9e-4,zt.material.opacity=1,N.beacon.color.setRGB(3,1.1,.7).multiplyScalar(mn?.8:Math.sin(v/260)>.55?1:.08);let ie=Math.min(1,(v-_r)/900),ue=1-Math.pow(1-ie,3);[At.campus,At.plant,At.grid,At.refs].forEach(L=>{L&&(L.scale.y=mn?1:Math.max(.001,ue))})}function ju(g){if(requestAnimationFrame(ju),!$u||document.hidden)return;let v=Math.min(.05,(g-Ch)/1e3);Ch=g,Ju++,Ai&&(or(Ai),Ai=null),Dt(g),We(),U0(v),me||s.update(),L0(v),Il+=(an/2-ge.cx-Il)*Math.min(1,v*6),Nl+=(Li/2-ge.cy-Nl)*Math.min(1,v*6),o.setViewOffset(an,Li,Il,Nl,an,Li);let y=o.position.distanceTo(s.target);r.fog.density=.26/(y+18),H.uniforms.fogD.value=r.fog.density,o.near=Math.min(6,Math.max(.03,y*.004)),o.updateProjectionMatrix(),u.position.copy(o.position),d.position.copy(o.position),P.position.copy(o.position),F.position.copy(o.position),X.position.set(Math.round(o.position.x/1e3)*1e3,0,Math.round(o.position.z/1e3)*1e3),c&&(c.strength=(pn?.5:.62)*Math.min(1,.45+y/160)),O0(v,g),fo(g,v),Yt(v),Cl(),Ju%3===0&&en(),l?l.render():t.render(r,o)}let ef=0;return{update(g){ke?Ai=g:or(g)},settle(g){if(g&&(zr=!0),clearTimeout(ef),ef=setTimeout(()=>{Fe||He(Q(Oi),1300)},420),g&&!mn){let v=performance.now();Ci.campus.cheer=v,Ci.plant.cheer=v+250}},visit(g){Dl(!1),He(Q(g))},frameSide:Yu,start(){qu(),mn||location.hash==="#all"?(document.body.classList.remove("intro"),Oi="all",Er("all"),$(Q("all")),s.autoRotate=!1):(Oi="token",Er("token"),$(Q("token")),setTimeout(()=>{ko("sitter","Hi, I\u2019m Echo! \u{1F44B} Follow this token.",2600),Ci.sitter.wave=performance.now()},450),setTimeout(()=>{ye?document.body.classList.remove("intro"):He(Q("all"),8200,!0)},2700)),requestAnimationFrame(ju)}}}

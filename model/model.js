/*! three.js r187 | MIT License | Copyright © 2010-2025 three.js authors */
var L0=Object.defineProperty;var D0=(n,e)=>{for(var t in e)L0(n,t,{get:e[t],enumerable:!0})};var go={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$u=0,Ph=1,Ju=2;var Go=1,Qu=2,_o=3,Yn=0,gi=1,qi=2,Zn=0,Gr=1,Kn=2,Lh=3,Dh=4,ju=5;var kr=100,ef=101,tf=102,nf=103,rf=104,of=200,sf=201,af=202,lf=203,Il=204,Nl=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,sa=0,aa=1,la=2,Hr=3,ca=4,ha=5,ua=6,fa=7,Ul=0,_f=1,vf=2,Dn=0,ko=1,Ho=2,Vo=3,Vr=4,Wo=5,Xo=6,qo=7;var Ih=300,_r=301,Wr=302,Fl=303,Ol=304,vo=1e3,wn=1001,da=1002,_i=1003,Mf=1004;var pa=1005;var Li=1006,Bl=1007;var In=1008;var Ai=1009,zl=1010,Gl=1011,wr=1012,Yo=1013,Yi=1014,zi=1015,di=1016,Zo=1017,Ko=1018,or=1020,kl=35902,Hl=35899,Vl=1021,Wl=1022,ln=1023,An=1026,Nn=1027,$o=1028,Jo=1029,Un=1030,Qo=1031;var jo=1033,es=33776,ts=33777,is=33778,ns=33779,ma=35840,ga=35841,xa=35842,_a=35843,va=36196,Ma=37492,Sa=37496,ya=37488,ba=37489,Mo=37490,Ea=37491,Ta=37808,wa=37809,Aa=37810,Ra=37811,Ca=37812,Pa=37813,La=37814,Da=37815,Ia=37816,Na=37817,Ua=37818,Fa=37819,Oa=37820,Ba=37821,za=36492,Ga=36494,ka=36495,Ha=36283,Va=36284,So=36285,Wa=36286;var Sf=3200;var Xa=0,yf=1,$n="",Zi="srgb",yo="srgb-linear",bo="linear",Nt="srgb";var Xl=7680;var bf=519,Ef=512,Tf=513,wf=514,ql=515,Af=516,Rf=517,Yl=518,Zl=519,Kl=35044,qa=35048;var Nh="300 es",tn=2e3,Ar=2001;function Pf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){let n=os("canvas");return n.style.display="block",n}var Cf={},rs=null;function ss(...n){let e="THREE."+n.shift();rs?rs("log",e,...n):console.log(e,...n)}function Df(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=Df(n);let e="THREE."+n.shift();if(rs)rs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function wt(...n){n=Df(n);let e="THREE."+n.shift();if(rs)rs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Eo(...n){let e=n.join(" ");e in Cf||(Cf[e]=!0,ke(...n))}function If(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Nf={[sa]:sa,[la]:ua,[ca]:ca,[Hr]:ha,[aa]:aa,[ua]:la,[fa]:fa,[ha]:Hr};var Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,Xr=Math.PI/180,To=180/Math.PI;function Rn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function $l(n,e){return(n%e+e)%e}function I0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function N0(n,e,t){return n!==e?(t-n)/(e-n):0}function as(n,e,t){return(1-t)*n+t*e}function U0(n,e,t,i){return as(n,e,1-Math.exp(-t*i))}function F0(n,e=1){return e-Math.abs($l(n,e*2)-e)}function O0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function B0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function z0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function G0(n,e){return n+Math.random()*(e-n)}function k0(n){return n*(.5-Math.random())}function H0(n){n!==void 0&&(Uf=n);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function V0(n){return n*Xr}function W0(n){return n*To}function X0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function q0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Uh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y0(n,e,t,i,r){let o=Math.cos,s=Math.sin,a=o(t/2),l=s(t/2),c=o((e+i)/2),h=s((e+i)/2),p=o((e-i)/2),u=s((e-i)/2),f=o((i-e)/2),_=s((i-e)/2);switch(r){case"XYX":n.set(a*h,l*p,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*p,a*c);break;case"ZXZ":n.set(l*p,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*_,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*_,a*c);break;case"ZYZ":n.set(l*_,l*f,a*h,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ls(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ya(n,e){if(e.constructor===Float32Array)return n;let t=ls(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Za(n,e){if(e.constructor===Float32Array)return n;let t=ls(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fh={DEG2RAD:Xr,RAD2DEG:To,generateUUID:Rn,clamp:at,euclideanModulo:$l,mapLinear:I0,inverseLerp:N0,lerp:as,damp:U0,pingpong:F0,smoothstep:O0,smootherstep:B0,randInt:z0,randFloat:G0,randFloatSpread:k0,seededRandom:H0,degToRad:V0,radToDeg:W0,isPowerOfTwo:X0,ceilPowerOfTwo:q0,floorPowerOfTwo:Uh,setQuaternionFromProperEuler:Y0,normalize:Za,denormalize:Ya};var Oh=class Oh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oh.prototype.isVector2=!0;var le=Oh;var hn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3],u=o[s+0],f=o[s+1],_=o[s+2],T=o[s+3];if(p!==T||l!==u||c!==f||h!==_){let m=l*u+c*f+h*_+p*T;m<0&&(u=-u,f=-f,_=-_,T=-T,m=-m);let d=1-a;if(m<.9995){let E=Math.acos(m),D=Math.sin(E);d=Math.sin(d*E)/D,a=Math.sin(a*E)/D,l=l*d+u*a,c=c*d+f*a,h=h*d+_*a,p=p*d+T*a}else{l=l*d+u*a,c=c*d+f*a,h=h*d+_*a,p=p*d+T*a;let E=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=E,c*=E,h*=E,p*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],p=o[s],u=o[s+1],f=o[s+2],_=o[s+3];return e[t]=a*_+h*p+l*f-c*u,e[t+1]=l*_+h*u+c*p-a*f,e[t+2]=c*_+h*f+a*u-l*p,e[t+3]=h*_-a*p-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),p=a(o/2),u=l(i/2),f=l(r/2),_=l(o/2);switch(s){case"XYZ":this._x=u*h*p+c*f*_,this._y=c*f*p-u*h*_,this._z=c*h*_+u*f*p,this._w=c*h*p-u*f*_;break;case"YXZ":this._x=u*h*p+c*f*_,this._y=c*f*p-u*h*_,this._z=c*h*_-u*f*p,this._w=c*h*p+u*f*_;break;case"ZXY":this._x=u*h*p-c*f*_,this._y=c*f*p+u*h*_,this._z=c*h*_+u*f*p,this._w=c*h*p-u*f*_;break;case"ZYX":this._x=u*h*p-c*f*_,this._y=c*f*p+u*h*_,this._z=c*h*_-u*f*p,this._w=c*h*p+u*f*_;break;case"YZX":this._x=u*h*p+c*f*_,this._y=c*f*p+u*h*_,this._z=c*h*_-u*f*p,this._w=c*h*p-u*f*_;break;case"XZY":this._x=u*h*p-c*f*_,this._y=c*f*p-u*h*_,this._z=c*h*_+u*f*p,this._w=c*h*p+u*f*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+a+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(s-r)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(o+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(o-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(s-r)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*a+r*c-o*l,this._y=r*h+s*l+o*a-i*c,this._z=o*h+s*c+i*l-r*a,this._w=s*h-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var zh=class zh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),h=2*(a*t-o*r),p=2*(o*i-s*t);return this.x=t+l*c+s*p-a*h,this.y=i+l*h+a*c-o*p,this.z=r+l*p+o*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var b=zh,Bh=new b,Ff=new hn;var kh=class kh{constructor(e,t,i,r,o,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],f=i[5],_=i[8],T=r[0],m=r[3],d=r[6],E=r[1],D=r[4],A=r[7],I=r[2],C=r[5],x=r[8];return o[0]=s*T+a*E+l*I,o[3]=s*m+a*D+l*C,o[6]=s*d+a*A+l*x,o[1]=c*T+h*E+p*I,o[4]=c*m+h*D+p*C,o[7]=c*d+h*A+p*x,o[2]=u*T+f*E+_*I,o[5]=u*m+f*D+_*C,o[8]=u*d+f*A+_*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*a*c-i*o*h+i*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*s-a*c,u=a*l-h*o,f=c*o-s*l,_=t*p+i*u+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=p*T,e[1]=(r*c-h*i)*T,e[2]=(a*i-r*s)*T,e[3]=u*T,e[4]=(h*t-r*l)*T,e[5]=(r*o-a*t)*T,e[6]=f*T,e[7]=(i*l-c*t)*T,e[8]=(s*t-i*o)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return Eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return Eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return Eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var tt=kh,Gh=new tt;var Of=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let n={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===Nt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Nt&&(r.r=wo(r.r),r.g=wo(r.g),r.b=wo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$n?bo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yo]:{primaries:e,whitePoint:i,transfer:bo,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zi},outputColorSpaceConfig:{drawingBufferColorSpace:Zi}},[Zi]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zi}}}),n}var mt=Z0();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,Jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cs===void 0&&(cs=os("canvas")),cs.width=e.width,cs.height=e.height;let r=cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=os("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=sr(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var K0=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Hh(r[s].image)):o.push(Hh(r[s]))}else o=Hh(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function Hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var $0=0,Vh=new b,vi=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wn,r=wn,o=Li,s=In,a=ln,l=Ai,c=n.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Rn(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Ih;vi.DEFAULT_ANISOTROPY=1;var Wh=class Wh{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],_=l[9],T=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-T)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+T)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,A=(f+1)/2,I=(d+1)/2,C=(h+u)/4,x=(p+T)/4,w=(_+m)/4;return D>A&&D>I?D<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(D),r=C/i,o=x/i):A>I?A<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(A),i=C/r,o=w/r):I<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(I),i=x/o,r=w/o),this.set(i,r,o,t),this}let E=Math.sqrt((m-_)*(m-_)+(p-T)*(p-T)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(p-T)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;var qt=Wh;var Ql=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new vi({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pi=class extends Ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var hs=class extends vi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_i,this.minFilter=_i,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends vi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_i,this.minFilter=_i,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tc=class tc{constructor(e,t,i,r,o,s,a,l,c,h,p,u,f,_,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,h,p,u,f,_,T,m)}set(e,t,i,r,o,s,a,l,c,h,p,u,f,_,T,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=o,d[5]=s,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=u,d[3]=f,d[7]=_,d[11]=T,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),o=1/us.setFromMatrixColumn(e,1).length(),s=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),p=Math.sin(o);if(e.order==="XYZ"){let u=s*h,f=s*p,_=a*h,T=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+_*c,t[5]=u-T*c,t[9]=-a*l,t[2]=T-u*c,t[6]=_+f*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,f=l*p,_=c*h,T=c*p;t[0]=u+T*a,t[4]=_*a-f,t[8]=s*c,t[1]=s*p,t[5]=s*h,t[9]=-a,t[2]=f*a-_,t[6]=T+u*a,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,f=l*p,_=c*h,T=c*p;t[0]=u-T*a,t[4]=-s*p,t[8]=_+f*a,t[1]=f+_*a,t[5]=s*h,t[9]=T-u*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,f=s*p,_=a*h,T=a*p;t[0]=l*h,t[4]=_*c-f,t[8]=u*c+T,t[1]=l*p,t[5]=T*c+u,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,f=s*c,_=a*l,T=a*c;t[0]=l*h,t[4]=T-u*p,t[8]=_*p+f,t[1]=p,t[5]=s*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*p+_,t[10]=u-T*p}else if(e.order==="XZY"){let u=s*l,f=s*c,_=a*l,T=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+T,t[5]=s*h,t[9]=f*p-_,t[2]=_*p-f,t[6]=a*h,t[10]=T*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J0,e,Q0)}lookAt(e,t,i){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Yr.crossVectors(i,Fn),Yr.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Yr.crossVectors(i,Fn)),Yr.normalize(),ec.crossVectors(Fn,Yr),r[0]=Yr.x,r[4]=ec.x,r[8]=Fn.x,r[1]=Yr.y,r[5]=ec.y,r[9]=Fn.y,r[2]=Yr.z,r[6]=ec.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],f=i[13],_=i[2],T=i[6],m=i[10],d=i[14],E=i[3],D=i[7],A=i[11],I=i[15],C=r[0],x=r[4],w=r[8],z=r[12],U=r[1],H=r[5],Y=r[9],ee=r[13],F=r[2],te=r[6],Q=r[10],$=r[14],G=r[3],j=r[7],V=r[11],pe=r[15];return o[0]=s*C+a*U+l*F+c*G,o[4]=s*x+a*H+l*te+c*j,o[8]=s*w+a*Y+l*Q+c*V,o[12]=s*z+a*ee+l*$+c*pe,o[1]=h*C+p*U+u*F+f*G,o[5]=h*x+p*H+u*te+f*j,o[9]=h*w+p*Y+u*Q+f*V,o[13]=h*z+p*ee+u*$+f*pe,o[2]=_*C+T*U+m*F+d*G,o[6]=_*x+T*H+m*te+d*j,o[10]=_*w+T*Y+m*Q+d*V,o[14]=_*z+T*ee+m*$+d*pe,o[3]=E*C+D*U+A*F+I*G,o[7]=E*x+D*H+A*te+I*j,o[11]=E*w+D*Y+A*Q+I*V,o[15]=E*z+D*ee+A*$+I*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],f=e[14],_=e[3],T=e[7],m=e[11],d=e[15],E=l*f-c*u,D=a*f-c*p,A=a*u-l*p,I=s*f-c*h,C=s*u-l*h,x=s*p-a*h;return t*(T*E-m*D+d*A)-i*(_*E-m*I+d*C)+r*(_*D-T*I+d*x)-o*(_*A-T*C+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[1],s=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-a*c)-i*(o*h-a*l)+r*(o*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],f=e[11],_=e[12],T=e[13],m=e[14],d=e[15],E=t*a-i*s,D=t*l-r*s,A=t*c-o*s,I=i*l-r*a,C=i*c-o*a,x=r*c-o*l,w=h*T-p*_,z=h*m-u*_,U=h*d-f*_,H=p*m-u*T,Y=p*d-f*T,ee=u*d-f*m,F=E*ee-D*Y+A*H+I*U-C*z+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/F;return e[0]=(a*ee-l*Y+c*H)*te,e[1]=(r*Y-i*ee-o*H)*te,e[2]=(T*x-m*C+d*I)*te,e[3]=(u*C-p*x-f*I)*te,e[4]=(l*U-s*ee-c*z)*te,e[5]=(t*ee-r*U+o*z)*te,e[6]=(m*A-_*x-d*D)*te,e[7]=(h*x-u*A+f*D)*te,e[8]=(s*Y-a*U+c*w)*te,e[9]=(i*U-t*Y-o*w)*te,e[10]=(_*C-T*A+d*E)*te,e[11]=(p*A-h*C-f*E)*te,e[12]=(a*z-s*H-l*w)*te,e[13]=(t*H-i*z+r*w)*te,e[14]=(T*D-_*I-m*E)*te,e[15]=(h*I-p*D+u*E)*te,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,h=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*s,0,c*l-r*a,h*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,h=s+s,p=a+a,u=o*c,f=o*h,_=o*p,T=s*h,m=s*p,d=a*p,E=l*c,D=l*h,A=l*p,I=i.x,C=i.y,x=i.z;return r[0]=(1-(T+d))*I,r[1]=(f+A)*I,r[2]=(_-D)*I,r[3]=0,r[4]=(f-A)*C,r[5]=(1-(u+d))*C,r[6]=(m+E)*C,r[7]=0,r[8]=(_+D)*x,r[9]=(m-E)*x,r[10]=(1-(u+T))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let s=us.set(r[0],r[1],r[2]).length(),a=us.set(r[4],r[5],r[6]).length(),l=us.set(r[8],r[9],r[10]).length();o<0&&(s=-s),ar.copy(this);let c=1/s,h=1/a,p=1/l;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=h,ar.elements[5]*=h,ar.elements[6]*=h,ar.elements[8]*=p,ar.elements[9]*=p,ar.elements[10]*=p,t.setFromRotationMatrix(ar),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,r,o,s,a=tn,l=!1){let c=this.elements,h=2*o/(t-e),p=2*o/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),_,T;if(l)_=o/(s-o),T=s*o/(s-o);else if(a===tn)_=-(s+o)/(s-o),T=-2*s*o/(s-o);else if(a===Ar)_=-s/(s-o),T=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=tn,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),_,T;if(l)_=1/(s-o),T=s/(s-o);else if(a===tn)_=-2/(s-o),T=-(s+o)/(s-o);else if(a===Ar)_=-1/(s-o),T=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};tc.prototype.isMatrix4=!0;var lt=tc,us=new b,ar=new lt,J0=new b(0,0,0),Q0=new b(1,1,1),Yr=new b,ec=new b,Fn=new b;var zf=new lt,Gf=new hn,Jn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],h=r[9],p=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-at(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var j0=0,kf=new b,fs=new hn,Rr=new lt,ic=new b,Ka=new b,ex=new b,tx=new hn,Hf=new b(1,0,0),Vf=new b(0,1,0),Wf=new b(0,0,1),Xf={type:"added"},ix={type:"removed"},ds={type:"childadded",child:null},Xh={type:"childremoved",child:null},Ht=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new b,t=new Jn,i=new hn,r=new b(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new tt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Hf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Wf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(Ka,ic,this.up):Rr.lookAt(ic,Ka,this.up),this.quaternion.setFromRotationMatrix(Rr),r&&(Rr.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(Rr),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),ds.child=e,this.dispatchEvent(ds),ds.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ix),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,e,ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*r,o[13]+=i-o[1]*t-o[5]*i-o[9]*r,o[14]+=r-o[2]*t-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];o(e.shapes,p)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),_=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new b(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}};var nx={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let T of e.hand.values()){let m=t.getJointPose(T,i),d=this._getHandJoint(c,T);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=$l(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=qh(s,o,e+1/3),this.g=qh(s,o,e),this.b=qh(s,o,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Zi){function i(o){o!==void 0&&parseFloat(o)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zi){let i=qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zi){return mt.workingToColorSpace(un.copy(this),e),Math.round(at(un.r*255,0,255))*65536+Math.round(at(un.g*255,0,255))*256+Math.round(at(un.b*255,0,255))}getHexString(e=Zi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(un.copy(this),t);let i=un.r,r=un.g,o=un.b,s=Math.max(i,r,o),a=Math.min(i,r,o),l,c,h=(a+s)/2;if(a===s)l=0,c=0;else{let p=s-a;switch(c=h<=.5?p/(s+a):p/(2-s-a),s){case i:l=(r-o)/p+(r<o?6:0);break;case r:l=(o-i)/p+2;break;case o:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Zi){mt.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,r=un.b;return e!==Zi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Kr),this.setHSL(Kr.h+e,Kr.s+t,Kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kr),e.getHSL(nc);let i=as(Kr.h,nc.h,t),r=as(Kr.s,nc.s,t),o=as(Kr.l,nc.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ge;ge.NAMES=qf;var $a=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ja=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var lr=new b,Cr=new b,Yh=new b,Pr=new b,ms=new b,gs=new b,Yf=new b,Zh=new b,Kh=new b,$h=new b,Jh=new qt,Qh=new qt,jh=new qt,Qn=class n{constructor(e=new b,t=new b,i=new b){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),lr.subVectors(e,t),r.cross(lr);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){lr.subVectors(r,t),Cr.subVectors(i,t),Yh.subVectors(e,t);let s=lr.dot(lr),a=lr.dot(Cr),l=lr.dot(Yh),c=Cr.dot(Cr),h=Cr.dot(Yh),p=s*c-a*a;if(p===0)return o.set(0,0,0),null;let u=1/p,f=(c*l-a*h)*u,_=(s*h-a*l)*u;return o.set(1-f-_,_,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,Pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Pr.x),l.addScaledVector(s,Pr.y),l.addScaledVector(a,Pr.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return Jh.setScalar(0),Qh.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,i),jh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Jh,o.x),s.addScaledVector(Qh,o.y),s.addScaledVector(jh,o.z),s}static isFrontFacing(e,t,i,r){return lr.subVectors(i,t),Cr.subVectors(e,t),lr.cross(Cr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lr.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),lr.cross(Cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;ms.subVectors(r,i),gs.subVectors(o,i),Zh.subVectors(e,i);let l=ms.dot(Zh),c=gs.dot(Zh);if(l<=0&&c<=0)return t.copy(i);Kh.subVectors(e,r);let h=ms.dot(Kh),p=gs.dot(Kh);if(h>=0&&p<=h)return t.copy(r);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(i).addScaledVector(ms,s);$h.subVectors(e,o);let f=ms.dot($h),_=gs.dot($h);if(_>=0&&f<=_)return t.copy(o);let T=f*c-l*_;if(T<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(gs,a);let m=h*_-f*p;if(m<=0&&p-h>=0&&f-_>=0)return Yf.subVectors(o,r),a=(p-h)/(p-h+(f-_)),t.copy(r).addScaledVector(Yf,a);let d=1/(m+T+u);return s=T*d,a=u*d,t.copy(i).addScaledVector(ms,s).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var nn=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,cr):cr.fromBufferAttribute(o,s),cr.applyMatrix4(e.matrixWorld),this.expandByPoint(cr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cr),cr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),oc.subVectors(this.max,Qa),xs.subVectors(e.a,Qa),_s.subVectors(e.b,Qa),vs.subVectors(e.c,Qa),$r.subVectors(_s,xs),Jr.subVectors(vs,_s),Ao.subVectors(xs,vs);let t=[0,-$r.z,$r.y,0,-Jr.z,Jr.y,0,-Ao.z,Ao.y,$r.z,0,-$r.x,Jr.z,0,-Jr.x,Ao.z,0,-Ao.x,-$r.y,$r.x,0,-Jr.y,Jr.x,0,-Ao.y,Ao.x,0];return!eu(t,xs,_s,vs,oc)||(t=[1,0,0,0,1,0,0,0,1],!eu(t,xs,_s,vs,oc))?!1:(sc.crossVectors($r,Jr),t=[sc.x,sc.y,sc.z],eu(t,xs,_s,vs,oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Lr=[new b,new b,new b,new b,new b,new b,new b,new b],cr=new b,rc=new nn,xs=new b,_s=new b,vs=new b,$r=new b,Jr=new b,Ao=new b,Qa=new b,oc=new b,sc=new b,Ro=new b;function eu(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){Ro.fromArray(n,o);let a=r.x*Math.abs(Ro.x)+r.y*Math.abs(Ro.y)+r.z*Math.abs(Ro.z),l=e.dot(Ro),c=t.dot(Ro),h=i.dot(Ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Di=new b,ac=new le,rx=0,Mn=class extends Ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kl,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?ls(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix3(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix4(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyNormalMatrix(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.transformDirection(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ya(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Za(e,this.array)}};var Ms=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ss=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ze=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}};var ox=new nn,ja=new b,tu=new b,$i=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ox.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ja,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(tu)),this.expandByPoint(ja.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var sx=0,jn=new lt,iu=new Ht,ys=new b,On=new nn,el=new nn,Ji=new b,St=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pf(e)?Ss:Ms)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new tt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];On.setFromBufferAttribute(o),this.morphTargetsRelative?(Ji.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Ji),Ji.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Ji)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];el.setFromBufferAttribute(a),this.morphTargetsRelative?(Ji.addVectors(On.min,el.min),On.expandByPoint(Ji),Ji.addVectors(On.max,el.max),On.expandByPoint(Ji)):(On.expandByPoint(el.min),On.expandByPoint(el.max))}On.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)Ji.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(Ji));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ji.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(e,c),Ji.add(ys)),r=Math.max(r,i.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let a=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)a[z]=new b,l[z]=new b;let h=new b,p=new b,u=new b,f=new le,_=new le,T=new le,m=new b,d=new b;function E(z,U,H){c[z]=c[U]=c[H]=1,h.fromBufferAttribute(i,z),p.fromBufferAttribute(i,U),u.fromBufferAttribute(i,H),f.fromBufferAttribute(o,z),_.fromBufferAttribute(o,U),T.fromBufferAttribute(o,H),p.sub(h),u.sub(h),_.sub(f),T.sub(f);let Y=1/(_.x*T.y-T.x*_.y);isFinite(Y)&&(m.copy(p).multiplyScalar(T.y).addScaledVector(u,-_.y).multiplyScalar(Y),d.copy(u).multiplyScalar(_.x).addScaledVector(p,-T.x).multiplyScalar(Y),a[z].add(m),a[U].add(m),a[H].add(m),l[z].add(d),l[U].add(d),l[H].add(d))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let z=0,U=D.length;z<U;++z){let H=D[z],Y=H.start,ee=H.count;for(let F=Y,te=Y+ee;F<te;F+=3)E(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let A=new b,I=new b,C=new b,x=new b;function w(z){C.fromBufferAttribute(r,z),x.copy(C);let U=a[z];A.copy(U),A.sub(C.multiplyScalar(C.dot(U))).normalize(),I.crossVectors(x,U);let Y=I.dot(l[z])<0?-1:1;s.setXYZW(z,A.x,A.y,A.z,Y)}for(let z=0,U=i.count;z<U;++z)c[z]&&w(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new b,o=new b,s=new b,a=new b,l=new b,c=new b,h=new b,p=new b;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),T=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,T),s.fromBufferAttribute(t,m),h.subVectors(s,o),p.subVectors(r,o),h.cross(p),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,o),p.subVectors(r,o),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ji.fromBufferAttribute(e,t),Ji.normalize(),e.setXYZ(t,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let T=0,m=l.length;T<m;T++){a.isInterleavedBufferAttribute?f=l[T]*a.data.stride+a.offset:f=l[T]*h;for(let d=0;d<h;d++)u[_++]=c[f++]}return new Mn(u,h,p)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,p=c.length;h<p;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],p=o[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Zf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Rn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Sn=new b,tl=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ls(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){ss("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ss("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ya(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Za(e,this.data.array)}};var nu=new b,ax=new b,lx=new tt,fn=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=nu.subVectors(i,t).cross(ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(nu),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lx.getNormalMatrix(e),r=this.coplanarPoint(nu).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var cx=0,Qi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Gr,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Nl,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qr=class extends Qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var bs,il=new b,Es=new b,Ts=new b,ws=new le,nl=new le,Jf=new lt,cc=new b,rl=new b,hc=new b,Kf=new le,ru=new le,$f=new le,As=class extends Ht{constructor(e=new Qr){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lc(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new tl(i,3,0,!1)),bs.setAttribute("uv",new tl(i,2,3,!1))}this.geometry=bs,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Ts.z);let i=this.material.rotation,r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));let s=this.center;uc(cc.set(-.5,-.5,0),Ts,s,Es,r,o),uc(rl.set(.5,-.5,0),Ts,s,Es,r,o),uc(hc.set(.5,.5,0),Ts,s,Es,r,o),Kf.set(0,0),ru.set(1,0),$f.set(1,1);let a=e.ray.intersectTriangle(cc,rl,hc,!1,il);if(a===null&&(uc(rl.set(-.5,.5,0),Ts,s,Es,r,o),ru.set(0,1),a=e.ray.intersectTriangle(cc,hc,rl,!1,il),a===null))return;let l=e.ray.origin.distanceTo(il);l<e.near||l>e.far||t.push({distance:l,point:il.clone(),uv:Qn.getInterpolation(il,cc,rl,hc,Kf,ru,$f,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function uc(n,e,t,i,r,o){ws.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(nl.x=o*ws.x-r*ws.y,nl.y=r*ws.x+o*ws.y):nl.copy(ws),n.copy(e),n.x+=nl.x,n.y+=nl.y,n.applyMatrix4(Jf)}var Dr=new b,ou=new b,fc=new b,dc=new b,Bn=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dr.copy(this.origin).addScaledVector(this.direction,t),Dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ou.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),dc.copy(this.origin).sub(ou);let o=e.distanceTo(t)*.5,s=-this.direction.dot(fc),a=dc.dot(this.direction),l=-dc.dot(fc),c=dc.lengthSq(),h=Math.abs(1-s*s),p,u,f,_;if(h>0)if(p=s*l-a,u=s*a-l,_=o*h,p>=0)if(u>=-_)if(u<=_){let T=1/h;p*=T,u*=T,f=p*(p+s*u+2*a)+u*(s*p+u+2*l)+c}else u=o,p=Math.max(0,-(s*u+a)),f=-p*p+u*(u+2*l)+c;else u=-o,p=Math.max(0,-(s*u+a)),f=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-s*o+a)),u=p>0?-o:Math.min(Math.max(-o,-l),o),f=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(p=Math.max(0,-(s*o+a)),u=p>0?o:Math.min(Math.max(-o,-l),o),f=-p*p+u*(u+2*l)+c);else u=s>0?-o:o,p=Math.max(0,-(s*u+a)),f=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(ou).addScaledVector(fc,u),f}intersectSphere(e,t){if(e.radius<0)return null;Dr.subVectors(e.center,this.origin);let i=Dr.dot(this.direction),r=Dr.dot(Dr)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),p>=0?(a=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(a=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Dr)!==null}intersectTriangle(e,t,i,r,o){let s=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=e.x-s.x,u=e.y-s.y,f=e.z-s.z,_=t.x-s.x,T=t.y-s.y,m=t.z-s.z,d=i.x-s.x,E=i.y-s.y,D=i.z-s.z,A=Math.abs(l),I=Math.abs(c),C=Math.abs(h),x,w,z,U,H,Y,ee,F,te,Q,$,G;if(A>=I&&A>=C?(z=l,Y=p,te=_,G=d,l>=0?(x=c,w=h,U=u,H=f,ee=T,F=m,Q=E,$=D):(x=h,w=c,U=f,H=u,ee=m,F=T,Q=D,$=E)):I>=C?(z=c,Y=u,te=T,G=E,c>=0?(x=h,w=l,U=f,H=p,ee=m,F=_,Q=D,$=d):(x=l,w=h,U=p,H=f,ee=_,F=m,Q=d,$=D)):(z=h,Y=f,te=m,G=D,h>=0?(x=l,w=c,U=p,H=u,ee=_,F=T,Q=d,$=E):(x=c,w=l,U=u,H=p,ee=T,F=_,Q=E,$=d)),z===0)return null;let j=x/z,V=w/z,pe=1/z,ze=U-j*Y,Oe=H-V*Y,re=ee-j*te,De=F-V*te,Ve=Q-j*G,Qe=$-V*G,Fe=Ve*De-Qe*re,xt=ze*Qe-Oe*Ve,Mi=re*Oe-De*ze;if(r){if(Fe<0||xt<0||Mi<0)return null}else if((Fe<0||xt<0||Mi<0)&&(Fe>0||xt>0||Mi>0))return null;let ot=Fe+xt+Mi;if(ot===0)return null;let Vt=pe*(Fe*Y+xt*te+Mi*G);return(ot>0?Vt<0:Vt>0)?null:this.at(Vt/ot,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ii=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qf=new lt,Co=new Bn,pc=new $i,jf=new b,mc=new b,gc=new b,xc=new b,su=new b,_c=new b,ed=new b,vc=new b,ht=class extends Ht{constructor(e=new St,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){_c.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],p=o[l];h!==0&&(su.fromBufferAttribute(p,e),s?_c.addScaledVector(su,h):_c.addScaledVector(su.sub(t),h))}t.add(_c)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(o),Co.copy(e.ray).recast(e.near),!(pc.containsPoint(Co.origin)===!1&&(Co.intersectSphere(pc,jf)===null||Co.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&(Qf.copy(o).invert(),Co.copy(e.ray).applyMatrix4(Qf),!(i.boundingBox!==null&&Co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Co)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,p=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(s))for(let _=0,T=u.length;_<T;_++){let m=u[_],d=s[m.materialIndex],E=Math.max(m.start,f.start),D=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let A=E,I=D;A<I;A+=3){let C=a.getX(A),x=a.getX(A+1),w=a.getX(A+2);r=Mc(this,d,e,i,c,h,p,C,x,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),T=Math.min(a.count,f.start+f.count);for(let m=_,d=T;m<d;m+=3){let E=a.getX(m),D=a.getX(m+1),A=a.getX(m+2);r=Mc(this,s,e,i,c,h,p,E,D,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,T=u.length;_<T;_++){let m=u[_],d=s[m.materialIndex],E=Math.max(m.start,f.start),D=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let A=E,I=D;A<I;A+=3){let C=A,x=A+1,w=A+2;r=Mc(this,d,e,i,c,h,p,C,x,w),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),T=Math.min(l.count,f.start+f.count);for(let m=_,d=T;m<d;m+=3){let E=m,D=m+1,A=m+2;r=Mc(this,s,e,i,c,h,p,E,D,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function hx(n,e,t,i,r,o,s,a){let l;if(e.side===gi?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Yn,a),l===null)return null;vc.copy(a),vc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vc);return c<t.near||c>t.far?null:{distance:c,point:vc.clone(),object:n}}function Mc(n,e,t,i,r,o,s,a,l,c){n.getVertexPosition(a,mc),n.getVertexPosition(l,gc),n.getVertexPosition(c,xc);let h=hx(n,e,t,i,mc,gc,xc,ed);if(h){let p=new b;Qn.getBarycoord(ed,mc,gc,xc,p),r&&(h.uv=Qn.getInterpolatedAttribute(r,a,l,c,p,new le)),o&&(h.uv1=Qn.getInterpolatedAttribute(o,a,l,c,p,new le)),s&&(h.normal=Qn.getInterpolatedAttribute(s,a,l,c,p,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new b,materialIndex:0};Qn.getNormal(mc,gc,xc,u.normal),h.face=u,h.barycoord=p}return h}var Rs=class extends vi{constructor(e=null,t=1,i=1,r,o,s,a,l,c=_i,h=_i,p,u){super(null,s,a,l,c,h,r,o,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ol=class extends Mn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Cs=new lt,td=new lt,Sc=[],id=new nn,ux=new lt,sl=new ht,al=new $i,Po=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ux)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),id.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),al.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(al)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(i),e.ray.intersectsSphere(al)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Cs),td.multiplyMatrices(i,Cs),sl.matrixWorld=td,sl.raycast(e,Sc);for(let s=0,a=Sc.length;s<a;s++){let l=Sc[s];l.instanceId=o,l.object=this,t.push(l)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(r*this.count),r,this.count,$o,zi));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Lo=new $i,fx=new le(.5,.5),yc=new b,hr=class{constructor(e=new fn,t=new fn,i=new fn,r=new fn,o=new fn,s=new fn){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=tn,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],h=o[4],p=o[5],u=o[6],f=o[7],_=o[8],T=o[9],m=o[10],d=o[11],E=o[12],D=o[13],A=o[14],I=o[15];if(r[0].setComponents(c-s,f-h,d-_,I-E).normalize(),r[1].setComponents(c+s,f+h,d+_,I+E).normalize(),r[2].setComponents(c+a,f+p,d+T,I+D).normalize(),r[3].setComponents(c-a,f-p,d-T,I-D).normalize(),i)r[4].setComponents(l,u,m,A).normalize(),r[5].setComponents(c-l,f-u,d-m,I-A).normalize();else if(r[4].setComponents(c-l,f-u,d-m,I-A).normalize(),t===tn)r[5].setComponents(c+l,f+u,d+m,I+A).normalize();else if(t===Ar)r[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lo)}intersectsSprite(e){Lo.center.set(0,0,0);let t=fx.distanceTo(e.center);return Lo.radius=.7071067811865476+t,Lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nd=new lt,bc=class n{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];nd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new hr),i[r].setFromProjectionMatrix(nd,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Cn=class extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var wc=new b,Ac=new b,rd=new lt,ll=new Bn,Ec=new $i,au=new b,od=new b,Rc=class extends Ht{constructor(e=new St,t=new Cn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,o=t.count;r<o;r++)wc.fromBufferAttribute(t,r-1),Ac.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=wc.distanceTo(Ac);e.setAttribute("lineDistance",new Ze(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Ec.radius+=o,e.ray.intersectsSphere(Ec)===!1)return;rd.copy(r).invert(),ll.copy(e.ray).applyMatrix4(rd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,s.start),_=Math.min(h.count,s.start+s.count);for(let T=f,m=_-1;T<m;T+=c){let d=h.getX(T),E=h.getX(T+1),D=Tc(this,e,ll,l,d,E,T);D&&t.push(D)}if(this.isLineLoop){let T=h.getX(_-1),m=h.getX(f),d=Tc(this,e,ll,l,T,m,_-1);d&&t.push(d)}}else{let f=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let T=f,m=_-1;T<m;T+=c){let d=Tc(this,e,ll,l,T,T+1,T);d&&t.push(d)}if(this.isLineLoop){let T=Tc(this,e,ll,l,_-1,f,_-1);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Tc(n,e,t,i,r,o,s){let a=n.geometry.attributes.position;if(wc.fromBufferAttribute(a,r),Ac.fromBufferAttribute(a,o),t.distanceSqToSegment(wc,Ac,au,od)>i)return;au.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(au);if(!(c<e.near||c>e.far))return{distance:c,point:od.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var sd=new b,ad=new b,jr=class extends Rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,o=t.count;r<o;r+=2)sd.fromBufferAttribute(t,r),ad.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+sd.distanceTo(ad);e.setAttribute("lineDistance",new Ze(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cc=class extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var ld=new lt,lu=new Bn,Pc=new $i,Lc=new b,Do=class extends Ht{constructor(e=new St,t=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(r),Pc.radius+=o,e.ray.intersectsSphere(Pc)===!1)return;ld.copy(r).invert(),lu.copy(e.ray).applyMatrix4(ld);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let _=u,T=f;_<T;_++){let m=c.getX(_);Lc.fromBufferAttribute(p,m),cd(Lc,m,l,r,e,t,this)}}else{let u=Math.max(0,s.start),f=Math.min(p.count,s.start+s.count);for(let _=u,T=f;_<T;_++)Lc.fromBufferAttribute(p,_),cd(Lc,_,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function cd(n,e,t,i,r,o,s){let a=lu.distanceSqToPoint(n);if(a<t){let l=new b;lu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Ps=class extends vi{constructor(e=[],t=_r,i,r,o,s,a,l,c,h){super(e,t,i,r,o,s,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ls=class extends vi{constructor(e,t,i,r,o,s,a,l,c){super(e,t,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends vi{constructor(e,t,i=Yi,r,o,s,a=_i,l=_i,c,h=An,p=1){if(h!==An&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,r,o,s,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Ds=class extends zn{constructor(e,t=Yi,i=_r,r,o,s=_i,a=_i,l,c=An){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,r,o,s,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var Is=class extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var yn=class n extends St{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=0,f=0;_("z","y","x",-1,-1,i,t,e,s,o,0),_("z","y","x",1,-1,i,t,-e,s,o,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,o,4),_("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(p,2));function _(T,m,d,E,D,A,I,C,x,w,z){let U=A/x,H=I/w,Y=A/2,ee=I/2,F=C/2,te=x+1,Q=w+1,$=0,G=0,j=new b;for(let V=0;V<Q;V++){let pe=V*H-ee;for(let ze=0;ze<te;ze++){let Oe=ze*U-Y;j[T]=Oe*E,j[m]=pe*D,j[d]=F,c.push(j.x,j.y,j.z),j[T]=0,j[m]=0,j[d]=C>0?1:-1,h.push(j.x,j.y,j.z),p.push(ze/x),p.push(1-V/w),$+=1}}for(let V=0;V<w;V++)for(let pe=0;pe<x;pe++){let ze=u+pe+te*V,Oe=u+pe+te*(V+1),re=u+(pe+1)+te*(V+1),De=u+(pe+1)+te*V;l.push(ze,Oe,De),l.push(Oe,re,De),G+=6}a.addGroup(f,G,z),f+=G,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cl=class n extends St{constructor(e=1,t=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let s=[],a=[],l=[],c=[],h=t/2,p=Math.PI/2*e,u=t,f=2*p+u,_=i*2+o,T=r+1,m=new b,d=new b;for(let E=0;E<=_;E++){let D=0,A=0,I=0,C=0;if(E<=i){let z=E/i,U=z*Math.PI/2;A=-h-e*Math.cos(U),I=e*Math.sin(U),C=-e*Math.cos(U),D=z*p}else if(E<=i+o){let z=(E-i)/o;A=-h+z*t,I=e,C=0,D=p+z*u}else{let z=(E-i-o)/i,U=z*Math.PI/2;A=h+e*Math.sin(U),I=e*Math.cos(U),C=e*Math.sin(U),D=p+u+z*p}let x=Math.max(0,Math.min(1,D/f)),w=0;E===0?w=.5/r:E===_&&(w=-.5/r);for(let z=0;z<=r;z++){let U=z/r,H=U*Math.PI*2,Y=Math.sin(H),ee=Math.cos(H);d.x=-I*ee,d.y=A,d.z=I*Y,a.push(d.x,d.y,d.z),m.set(-I*ee,C,I*Y),m.normalize(),l.push(m.x,m.y,m.z),c.push(U+w,x)}if(E>0){let z=(E-1)*T;for(let U=0;U<r;U++){let H=z+U,Y=z+U+1,ee=E*T+U,F=E*T+U+1;s.push(H,Y,ee),s.push(Y,F,ee)}}}this.setIndex(s),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Dc=class n extends St{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let o=[],s=[],a=[],l=[],c=new b,h=new le;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=i+p/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)o.push(p,p+1,0);this.setIndex(o),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Ns=class n extends St{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),o=Math.floor(o);let h=[],p=[],u=[],f=[],_=0,T=[],m=i/2,d=0;E(),s===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function E(){let A=new b,I=new b,C=0,x=(t-e)/i;for(let w=0;w<=o;w++){let z=[],U=w/o,H=U*(t-e)+e;for(let Y=0;Y<=r;Y++){let ee=Y/r,F=ee*l+a,te=Math.sin(F),Q=Math.cos(F);I.x=H*te,I.y=-U*i+m,I.z=H*Q,p.push(I.x,I.y,I.z),A.set(te,x,Q).normalize(),u.push(A.x,A.y,A.z),f.push(ee,1-U),z.push(_++)}T.push(z)}for(let w=0;w<r;w++)for(let z=0;z<o;z++){let U=T[z][w],H=T[z+1][w],Y=T[z+1][w+1],ee=T[z][w+1];(e>0||z!==0)&&(h.push(U,H,ee),C+=3),(t>0||z!==o-1)&&(h.push(H,Y,ee),C+=3)}c.addGroup(d,C,0),d+=C}function D(A){let I=_,C=new le,x=new b,w=0,z=A===!0?e:t,U=A===!0?1:-1;for(let Y=1;Y<=r;Y++)p.push(0,m*U,0),u.push(0,U,0),f.push(.5,.5),_++;let H=_;for(let Y=0;Y<=r;Y++){let F=Y/r*l+a,te=Math.cos(F),Q=Math.sin(F);x.x=z*Q,x.y=m*U,x.z=z*te,p.push(x.x,x.y,x.z),u.push(0,U,0),C.x=te*.5+.5,C.y=Q*.5*U+.5,f.push(C.x,C.y),_++}for(let Y=0;Y<r;Y++){let ee=I+Y,F=H+Y;A===!0?h.push(F,F+1,ee):h.push(F+1,F,ee),w+=3}c.addGroup(d,w,A===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ic=new b,Nc=new b,cu=new b,Uc=new Qn,hl=class extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),o=Math.cos(Xr*t),s=e.getIndex(),a=e.getAttribute("position"),l=s?s.count:a.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),u=new Map,f=[];for(let _=0;_<l;_+=3){s?(c[0]=s.getX(_),c[1]=s.getX(_+1),c[2]=s.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:T,b:m,c:d}=Uc;if(T.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Uc.getNormal(cu),p[0]=`${Math.round(T.x*r)},${Math.round(T.y*r)},${Math.round(T.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let E=0;E<3;E++){let D=(E+1)%3,A=p[E],I=p[D],C=Uc[h[E]],x=Uc[h[D]],w=`${A}_${I}`,z=`${I}_${A}`,U=u.get(z);U?(cu.dot(U.normal)<=o&&(f.push(C.x,C.y,C.z),f.push(x.x,x.y,x.z)),u.set(z,null)):u.has(w)||u.set(w,{index0:c[E],index1:c[D],normal:cu.clone()})}}for(let _ of u.values())if(_){let{index0:T,index1:m}=_;Ic.fromBufferAttribute(a,T),Nc.fromBufferAttribute(a,m),f.push(Ic.x,Ic.y,Ic.z),f.push(Nc.x,Nc.y,Nc.z)}this.setAttribute("position",new Ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var mu={};D0(mu,{ArcCurve:()=>Fc,CatmullRomCurve3:()=>Fs,CubicBezierCurve:()=>Oc,CubicBezierCurve3:()=>Bc,EllipseCurve:()=>Us,LineCurve:()=>zc,LineCurve3:()=>Gc,QuadraticBezierCurve:()=>kc,QuadraticBezierCurve3:()=>Os,SplineCurve:()=>Hc});var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-s,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(o-1);let h=i[r],u=i[r+1]-h,f=(s-h)/u;return(r+f)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let s=this.getPoint(r),a=this.getPoint(o),l=t||(s.isVector2?new le:new b);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new b,r=[],o=[],s=[],a=new b,l=new lt;for(let f=0;f<=e;f++){let _=f/e;r[f]=this.getTangentAt(_,new b)}o[0]=new b,s[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),s[f]=s[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(at(r[f-1].dot(r[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,_))}s[f].crossVectors(r[f],o[f])}if(t===!0){let f=Math.acos(at(o[0].dot(o[e]),-1,1));f/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let _=1;_<=e;_++)o[_].applyMatrix4(l.makeRotationAxis(r[_],f*_)),s[_].crossVectors(r[_],o[_])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};var Us=class extends Ni{constructor(e=0,t=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let i=t,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*p+this.aX,c=u*p+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Fc=class extends Us{constructor(e,t,i,r,o,s){super(e,t,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let n=0,e=0,t=0,i=0;function r(o,s,a,l){n=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){r(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,h,p){let u=(s-o)/c-(a-o)/(c+h)+(a-s)/h,f=(a-s)/h-(l-s)/(h+p)+(l-a)/p;u*=h,f*=h,r(s,a,u,f)},calc:function(o){let s=o*o,a=s*o;return n+e*o+t*s+i*a}}}var hd=new b,ud=new b,hu=new du,uu=new du,fu=new du,Fs=class extends Ni{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new b){let i=t,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%o]:(ud.subVectors(r[0],r[1]).add(r[0]),c=ud);let p=r[a%o],u=r[(a+1)%o];if(this.closed||a+2<o?h=r[(a+2)%o]:(hd.subVectors(r[o-1],r[o-2]).add(r[o-1]),h=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),f),T=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);T<1e-4&&(T=1),_<1e-4&&(_=T),m<1e-4&&(m=T),hu.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,_,T,m),uu.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,_,T,m),fu.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,_,T,m)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),uu.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),fu.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return i.set(hu.calc(l),uu.calc(l),fu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new b().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(n,e,t,i,r){let o=(i-e)*.5,s=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*n+t}function dx(n,e){let t=1-n;return t*t*e}function px(n,e){return 2*(1-n)*n*e}function mx(n,e){return n*n*e}function Io(n,e,t,i){return dx(n,e)+px(n,t)+mx(n,i)}function gx(n,e){let t=1-n;return t*t*t*e}function xx(n,e){let t=1-n;return 3*t*t*n*e}function _x(n,e){return 3*(1-n)*n*n*e}function vx(n,e){return n*n*n*e}function No(n,e,t,i,r){return gx(n,e)+xx(n,t)+_x(n,i)+vx(n,r)}var Oc=class extends Ni{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(No(e,r.x,o.x,s.x,a.x),No(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Bc=class extends Ni{constructor(e=new b,t=new b,i=new b,r=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new b){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(No(e,r.x,o.x,s.x,a.x),No(e,r.y,o.y,s.y,a.y),No(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var zc=class extends Ni{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Gc=class extends Ni{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var kc=class extends Ni{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Io(e,r.x,o.x,s.x),Io(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Os=class extends Ni{constructor(e=new b,t=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new b){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Io(e,r.x,o.x,s.x),Io(e,r.y,o.y,s.y),Io(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Hc=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(pu(a,l.x,c.x,h.x,p.x),pu(a,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}};var Bs=class n extends St{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);let o=[],s=[],a=[],l=[],c=[],h=1/t,p=new b,u=new le,f=new b,_=new b,T=new b,m=0,d=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,f.x=d*1,f.y=-m,f.z=d*0,T.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,f.x=d*1,f.y=-m,f.z=d*0,_.copy(f),f.x+=T.x,f.y+=T.y,f.z+=T.z,f.normalize(),l.push(f.x,f.y,f.z),T.copy(_)}for(let E=0;E<=t;E++){let D=i+E*h*r,A=Math.sin(D),I=Math.cos(D);for(let C=0;C<=e.length-1;C++){p.x=e[C].x*A,p.y=e[C].y,p.z=e[C].x*I,s.push(p.x,p.y,p.z),u.x=E/t,u.y=C/(e.length-1),a.push(u.x,u.y);let x=l[3*C+0]*A,w=l[3*C+1],z=l[3*C+0]*I;c.push(x,w,z)}}for(let E=0;E<t;E++)for(let D=0;D<e.length-1;D++){let A=D+E*e.length,I=A,C=A+e.length,x=A+e.length+1,w=A+1;o.push(I,C,w),o.push(x,w,C)}this.setIndex(o),this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ur=class n extends St{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,p=e/a,u=t/l,f=[],_=[],T=[],m=[];for(let d=0;d<h;d++){let E=d*u-s;for(let D=0;D<c;D++){let A=D*p-o;_.push(A,-E,0),T.push(0,0,1),m.push(D/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<a;E++){let D=E+c*d,A=E+c*(d+1),I=E+1+c*(d+1),C=E+1+c*d;f.push(D,A,C),f.push(A,I,C)}this.setIndex(f),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(T,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ir=class n extends St{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,h=[],p=new b,u=new b,f=[],_=[],T=[],m=[];for(let d=0;d<=i;d++){let E=[],D=d/i,A=s+D*a,I=e*Math.cos(A),C=Math.sqrt(e*e-I*I),x=0;d===0&&s===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let z=w/t,U=r+z*o;p.x=-C*Math.cos(U),p.y=I,p.z=C*Math.sin(U),_.push(p.x,p.y,p.z),u.copy(p).normalize(),T.push(u.x,u.y,u.z),m.push(z+x,1-D),E.push(c++)}h.push(E)}for(let d=0;d<i;d++)for(let E=0;E<t;E++){let D=h[d][E+1],A=h[d][E],I=h[d+1][E],C=h[d+1][E+1];(d!==0||s>0)&&f.push(D,A,C),(d!==i-1||l<Math.PI)&&f.push(A,I,C)}this.setIndex(f),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(T,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vc=class n extends St{constructor(e=new Os(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new b,l=new b,c=new le,h=new b,p=[],u=[],f=[],_=[];T(),this.setIndex(_),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function T(){for(let D=0;D<t;D++)m(D);m(o===!1?t:0),E(),d()}function m(D){h=e.getPointAt(D/t,h);let A=s.normals[D],I=s.binormals[D];for(let C=0;C<=r;C++){let x=C/r*Math.PI*2,w=Math.sin(x),z=-Math.cos(x);l.x=z*A.x+w*I.x,l.y=z*A.y+w*I.y,l.z=z*A.z+w*I.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,p.push(a.x,a.y,a.z)}}function d(){for(let D=1;D<=t;D++)for(let A=1;A<=r;A++){let I=(r+1)*(D-1)+(A-1),C=(r+1)*D+(A-1),x=(r+1)*D+A,w=(r+1)*(D-1)+A;_.push(I,C,w),_.push(C,x,w)}}function E(){for(let D=0;D<=t;D++)for(let A=0;A<=r;A++)c.x=D/t,c.y=A/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(fd(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(fd(r[0])){let o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[t][i]=o}else e[t][i]=r.slice();else e[t][i]=r}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Nr(n[t]);for(let r in i)e[r]=i[r]}return e}function fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var vr={clone:Nr,merge:dn};var pd=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var md=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Qt=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new b().fromArray(r.value);break;case"v4":this.uniforms[i].value=new qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Uo=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var eo=class extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xc=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var qc=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var to=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ul=class extends to{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var gu=new lt,gd=new b,xd=new b,zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,s=r?r.z/o.x:1,a=r?r.w/o.y:1,l=r?r.x/o.x:0,c=r?r.y/o.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yc=new b,Zc=new hn,Mr=new b,Gs=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yc,Zc,Mr),Mr.x===1&&Mr.y===1&&Mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,Zc,Mr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Yc,Zc,Mr),Mr.x===1&&Mr.y===1&&Mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,Zc,Mr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var io=new b,_d=new le,vd=new le,Ui=class extends Gs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){io.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(io.x,io.y).multiplyScalar(-e/io.z),io.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(io.x,io.y).multiplyScalar(-e/io.z)}getViewSize(e,t){return this.getViewBounds(e,_d,vd),t.subVectors(vd,_d)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kc=class extends zs{constructor(){super(new Ui(90,1,.5,500)),this.isPointLightShadow=!0}};var ks=class extends to{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}};var Ur=class extends Gs{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $c=class extends zs{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Hs=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vs=-90,Ws=1,Fo=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ui(Vs,Ws,e,t);r.layers=this.layers,this.add(r);let o=new Ui(Vs,Ws,e,t);o.layers=this.layers,this.add(o);let s=new Ui(Vs,Ws,e,t);s.layers=this.layers,this.add(s);let a=new Ui(Vs,Ws,e,t);a.layers=this.layers,this.add(a);let l=new Ui(Vs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new Ui(Vs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===tn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}};var Jc=class extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Mx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Mx(){this._document.hidden===!1&&this.reset()}var Md=new lt,dl=class{constructor(e,t,i=0,r=1/0){this.ray=new Bn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(e,t=!0,i=[]){return xu(e,this,i,t),i.sort(Sd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)xu(e[r],this,i,t);return i.sort(Sd),i}};function Sd(n,e){return n.distance-e.distance}function xu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let s=0,a=o.length;s<a;s++)xu(o[s],e,t,!0)}}var Xs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var pl=class extends Ki{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _u(n,e,t,i){let r=Sx(i);switch(t){case Vl:return n*e;case $o:return n*e/r.components*r.byteLength;case Jo:return n*e/r.components*r.byteLength;case Un:return n*e*2/r.components*r.byteLength;case Qo:return n*e*2/r.components*r.byteLength;case Wl:return n*e*3/r.components*r.byteLength;case ln:return n*e*4/r.components*r.byteLength;case jo:return n*e*4/r.components*r.byteLength;case es:case ts:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case is:case ns:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ga:case _a:return Math.max(n,16)*Math.max(e,8)/4;case ma:case xa:return Math.max(n,8)*Math.max(e,8)/2;case va:case Ma:case ya:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Mo:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case La:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Na:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case za:case Ga:case ka:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ha:case Va:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case Wa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sx(n){switch(n){case Ai:case zl:return{byteLength:1,components:1};case wr:case Gl:case di:return{byteLength:2,components:1};case Zo:case Ko:return{byteLength:2,components:4};case Yi:case Yo:case zi:return{byteLength:4,components:1};case kl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qc(){let n=null,e=!1,t=null,i=null;function r(o,s){i=n.requestAnimationFrame(r),t(o,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function yd(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,p=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<p.length;f++){let _=p[u],T=p[f];T.start<=_.start+_.count+1?_.count=Math.max(_.count,T.start+T.count-_.start):(++u,p[u]=T)}p.length=u+1;for(let f=0,_=p.length;f<_;f++){let T=p[f];n.bufferSubData(c,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var bd=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Ed=`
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
`;var Td=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var wd=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Ad=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Rd=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Cd=`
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
`;var Pd=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Ld=`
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
`;var Dd=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Id=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Nd=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Ud=`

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

`;var Fd=`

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

`;var Od=`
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
`;var Bd=`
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
`;var zd=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Gd=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var kd=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Hd=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var Vd=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var Wd=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var Xd=`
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
`;var qd=`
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
`;var Yd=`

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
`;var Zd=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Kd=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var $d=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Jd=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Qd=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var jd=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var ep=`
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
`;var tp=`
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
`;var ip=`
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
`;var np=`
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
`;var rp=`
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
`;var op=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var sp=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var ap=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var lp=`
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
`;var cp=`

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
`;var hp=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var up=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var fp=`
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
`;var dp=`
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
`;var pp=`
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
`;var mp=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var gp=`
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
`;var xp=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var _p=`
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
`;var vp=`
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
`;var Mp=`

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
`;var Sp=`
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
`;var yp=`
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
`;var bp=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Ep=`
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
`;var Tp=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var wp=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Ap=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Rp=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var Cp=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Pp=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Lp=`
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
`;var Dp=`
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
`;var Ip=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Np=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Up=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Fp=`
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
`;var Op=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Bp=`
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
`;var zp=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Gp=`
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

`;var kp=`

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
`;var Hp=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Vp=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Wp=`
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
`;var Xp=`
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
`;var qp=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Yp=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Zp=`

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
`;var Kp=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var $p=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Jp=`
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
`;var Qp=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var jp=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var em=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var tm=`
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
`;var im=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var nm=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var rm=`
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
`;var om=`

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
`;var sm=`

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


`;var am=`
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
`;var lm=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var cm=`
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
`;var hm=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var um=`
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
`;var fm=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var dm=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var pm=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var mm=`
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
`;var gm=`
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
`;var xm=`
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
`;var _m=`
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
`;var vm=`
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
`;var Mm=`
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
`;var Sm=`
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
`;var ym=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,bm=`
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
`;var Em=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Tm=`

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
`;var wm=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Am=`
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
`;var Rm=`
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
`,Cm=`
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
`;var Pm=`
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
`,Lm=`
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
`;var Dm=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Im=`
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
`;var Nm=`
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
`,Um=`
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
`;var Fm=`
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
`,Om=`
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
`;var Bm=`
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
`,zm=`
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
`;var Gm=`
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
`,km=`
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
`;var Hm=`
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
`,Vm=`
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
`;var Wm=`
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
`,Xm=`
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
`;var qm=`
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
`,Ym=`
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
`;var Zm=`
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
`,Km=`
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
`;var $m=`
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
`,Jm=`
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
`;var Qm=`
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
`,jm=`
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
`;var eg=`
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
`,tg=`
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
`;var yt={alphahash_fragment:bd,alphahash_pars_fragment:Ed,alphamap_fragment:Td,alphamap_pars_fragment:wd,alphatest_fragment:Ad,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Pd,batching_pars_vertex:Ld,batching_vertex:Dd,begin_vertex:Id,beginnormal_vertex:Nd,bsdfs:Ud,iridescence_fragment:Fd,bumpmap_pars_fragment:Od,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:kd,color_fragment:Hd,color_pars_fragment:Vd,color_pars_vertex:Wd,color_vertex:Xd,common:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Kd,emissivemap_fragment:$d,emissivemap_pars_fragment:Jd,colorspace_fragment:Qd,colorspace_pars_fragment:jd,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:ip,envmap_pars_vertex:np,envmap_physical_pars_fragment:pp,envmap_vertex:rp,fog_vertex:op,fog_pars_vertex:sp,fog_fragment:ap,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:vp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:yp,lights_fragment_end:bp,lightprobes_pars_fragment:Ep,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Pp,map_particle_fragment:Lp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Np,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:zp,normal_fragment_begin:Gp,normal_fragment_maps:kp,normal_pars_fragment:Hp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:Kp,opaque_fragment:$p,packing:Jp,premultiplied_alpha_fragment:Qp,project_vertex:jp,dithering_fragment:em,dithering_pars_fragment:tm,roughnessmap_fragment:im,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:sm,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:_m,uv_pars_vertex:vm,uv_vertex:Mm,worldpos_vertex:Sm,background_vert:ym,background_frag:bm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:wm,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distance_vert:Pm,distance_frag:Lm,equirect_vert:Dm,equirect_frag:Im,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:Gm,meshmatcap_frag:km,meshnormal_vert:Hm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:Km,points_vert:$m,points_frag:Jm,shadow_vert:Qm,shadow_frag:jm,sprite_vert:eg,sprite_frag:tg};var Ue={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}};var er={basic:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:dn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:dn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:dn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ge(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:dn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:dn([Ue.points,Ue.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:dn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:dn([Ue.common,Ue.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:dn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:dn([Ue.sprite,Ue.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:dn([Ue.common,Ue.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:dn([Ue.lights,Ue.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};er.physical={uniforms:dn([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var jc={r:0,b:0,g:0},zx=new lt,ig=new tt;ig.set(-1,0,0,0,1,0,0,0,1);function ng(n,e,t,i,r,o){let s=new ge(0),a=r===!0?0:1,l,c,h=null,p=0,u=null;function f(E){let D=E.isScene===!0?E.background:null;if(D&&D.isTexture){let A=E.backgroundBlurriness>0;D=e.get(D,A)}return D}function _(E){let D=!1,A=f(E);A===null?m(s,a):A&&A.isColor&&(m(A,1),D=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(E,D){let A=f(D);A&&A.isCubeTexture?(c===void 0&&(c=new ht(new yn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Nr(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(D.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ig),c.material.toneMapped=mt.getTransfer(A.colorSpace)!==Nt,(h!==A||p!==A.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,p=A.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ht(new ur(2,2),new Qt({name:"BackgroundMaterial",uniforms:Nr(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=mt.getTransfer(A.colorSpace)!==Nt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||p!==A.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=A,p=A.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,D){E.getRGB(jc,Wc(n)),t.buffers.color.setClear(jc.r,jc.g,jc.b,D,o)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,D=1){s.set(E),a=D,m(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(s,a)},render:_,addToRenderList:T,dispose:d}}function rg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),o=r,s=!1;function a(H,Y,ee,F,te){let Q=!1,$=p(H,F,ee,Y);o!==$&&(o=$,c(o.object)),Q=f(H,F,ee,te),Q&&_(H,F,ee,te),te!==null&&e.update(te,n.ELEMENT_ARRAY_BUFFER),(Q||s)&&(s=!1,A(H,Y,ee,F),te!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function p(H,Y,ee,F){let te=F.wireframe===!0,Q=i[Y.id];Q===void 0&&(Q={},i[Y.id]=Q);let $=H.isInstancedMesh===!0?H.id:0,G=Q[$];G===void 0&&(G={},Q[$]=G);let j=G[ee.id];j===void 0&&(j={},G[ee.id]=j);let V=j[te];return V===void 0&&(V=u(l()),j[te]=V),V}function u(H){let Y=[],ee=[],F=[];for(let te=0;te<t;te++)Y[te]=0,ee[te]=0,F[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ee,attributeDivisors:F,object:H,attributes:{},index:null}}function f(H,Y,ee,F){let te=o.attributes,Q=Y.attributes,$=0,G=ee.getAttributes();for(let j in G)if(G[j].location>=0){let pe=te[j],ze=Q[j];if(ze===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(ze=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(ze=H.instanceColor)),pe===void 0||pe.attribute!==ze||ze&&pe.data!==ze.data)return!0;$++}return o.attributesNum!==$||o.index!==F}function _(H,Y,ee,F){let te={},Q=Y.attributes,$=0,G=ee.getAttributes();for(let j in G)if(G[j].location>=0){let pe=Q[j];pe===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(pe=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(pe=H.instanceColor));let ze={};ze.attribute=pe,pe&&pe.data&&(ze.data=pe.data),te[j]=ze,$++}o.attributes=te,o.attributesNum=$,o.index=F}function T(){let H=o.newAttributes;for(let Y=0,ee=H.length;Y<ee;Y++)H[Y]=0}function m(H){d(H,0)}function d(H,Y){let ee=o.newAttributes,F=o.enabledAttributes,te=o.attributeDivisors;ee[H]=1,F[H]===0&&(n.enableVertexAttribArray(H),F[H]=1),te[H]!==Y&&(n.vertexAttribDivisor(H,Y),te[H]=Y)}function E(){let H=o.newAttributes,Y=o.enabledAttributes;for(let ee=0,F=Y.length;ee<F;ee++)Y[ee]!==H[ee]&&(n.disableVertexAttribArray(ee),Y[ee]=0)}function D(H,Y,ee,F,te,Q,$){$===!0?n.vertexAttribIPointer(H,Y,ee,te,Q):n.vertexAttribPointer(H,Y,ee,F,te,Q)}function A(H,Y,ee,F){T();let te=F.attributes,Q=ee.getAttributes(),$=Y.defaultAttributeValues;for(let G in Q){let j=Q[G];if(j.location>=0){let V=te[G];if(V===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(V=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(V=H.instanceColor)),V!==void 0){let pe=V.normalized,ze=V.itemSize,Oe=e.get(V);if(Oe===void 0)continue;let re=Oe.buffer,De=Oe.type,Ve=Oe.bytesPerElement,Qe=De===n.INT||De===n.UNSIGNED_INT||V.gpuType===Yo;if(V.isInterleavedBufferAttribute){let Fe=V.data,xt=Fe.isInterleavedBuffer===!0?Fe.stride:Fe.itemSize,Mi=V.offset;if(Fe.isInstancedInterleavedBuffer||Fe.isInstancedBufferAttribute){for(let ot=0;ot<j.locationSize;ot++)d(j.location+ot,Fe.meshPerAttribute);H.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let ot=0;ot<j.locationSize;ot++)m(j.location+ot);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ot=0;ot<j.locationSize;ot++)D(j.location+ot,ze/j.locationSize,De,pe,xt*Ve,(Mi+ze/j.locationSize*ot)*Ve,Qe)}else{if(V.isInstancedBufferAttribute){for(let Fe=0;Fe<j.locationSize;Fe++)d(j.location+Fe,V.meshPerAttribute);H.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Fe=0;Fe<j.locationSize;Fe++)m(j.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Fe=0;Fe<j.locationSize;Fe++)D(j.location+Fe,ze/j.locationSize,De,pe,ze*Ve,ze/j.locationSize*Fe*Ve,Qe)}}else if($!==void 0){let pe=$[G];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(j.location,pe);break;case 3:n.vertexAttrib3fv(j.location,pe);break;case 4:n.vertexAttrib4fv(j.location,pe);break;default:n.vertexAttrib1fv(j.location,pe)}}}}E()}function I(){z();for(let H in i){let Y=i[H];for(let ee in Y){let F=Y[ee];for(let te in F){let Q=F[te];for(let $ in Q)h(Q[$].object),delete Q[$];delete F[te]}}delete i[H]}}function C(H){if(i[H.id]===void 0)return;let Y=i[H.id];for(let ee in Y){let F=Y[ee];for(let te in F){let Q=F[te];for(let $ in Q)h(Q[$].object),delete Q[$];delete F[te]}}delete i[H.id]}function x(H){for(let Y in i){let ee=i[Y];for(let F in ee){let te=ee[F];if(te[H.id]===void 0)continue;let Q=te[H.id];for(let $ in Q)h(Q[$].object),delete Q[$];delete te[H.id]}}}function w(H){for(let Y in i){let ee=i[Y],F=H.isInstancedMesh===!0?H.id:0,te=ee[F];if(te!==void 0){for(let Q in te){let $=te[Q];for(let G in $)h($[G].object),delete $[G];delete te[Q]}delete ee[F],Object.keys(ee).length===0&&delete i[Y]}}}function z(){U(),s=!0,o!==r&&(o=r,c(o.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:z,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:m,disableUnusedAttributes:E}}function og(n,e,t){let i;function r(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function sg(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==ln&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ai&&x!==zi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:D,maxFragmentUniforms:A,maxSamples:I,samples:C}}function ag(n){let e=this,t=null,i=0,r=!1,o=!1,s=new fn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||i!==0||r;return r=u,i=p.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,f){let _=p.clippingPlanes,T=p.clipIntersection,m=p.clipShadows,d=n.get(p);if(!r||_===null||_.length===0||o&&!m)o?h(null):c();else{let E=o?0:i,D=E*4,A=d.clippingState||null;l.value=A,A=h(_,u,D,f);for(let I=0;I!==D;++I)A[I]=t[I];d.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,u,f,_){let T=p!==null?p.length:0,m=null;if(T!==0){if(m=l.value,_!==!0||m===null){let d=f+T*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let D=0,A=f;D!==T;++D,A+=4)s.copy(p[D]).applyMatrix4(E,a),s.normal.toArray(m,A),m[A+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,m}}var no=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ps(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yn(5,5,5),o=new Qt({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gi,blending:Zn});o.uniforms.tEquirect.value=t;let s=new ht(r,o),a=t.minFilter;return t.minFilter===In&&(t.minFilter=Li),new Fo(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var lg=256,Gx=3,kx=20,fg=256,dg=16,Hx=3,Vx=new b,Wx=new ge,ml=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new ht(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,o={}){let{size:s=256,position:a=Vx}=o,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(Wx));let m=new Fo(i,r,h);return m.position.copy(a),m.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,e.background=T,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lg,Uh(e))}_fromTexture(e,t){e.mapping===_r||e.mapping===Wr?this._setSize(e.image.length===0?lg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cg(e,!1,!1),i=Math.log2(e)-Gx;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_r||e.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xx(),this._integrationMaterial=qx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/dg);for(let s=0;s<=i;s++){let a=n.lodToRoughness(s,i);if(s>i-Hx)o.roughness.value=a,this._renderCube(e,s,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(fg*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yx());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(o,0,i)}};function cg(n,e,t){return new no(n,{minFilter:In,generateMipmaps:e,type:di,colorSpace:yo,depthBuffer:t})}function gl(n,e,t){return new Qt({name:n,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:gi,blending:Zn,depthTest:!1,depthWrite:!1})}function Xx(){return gl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fg}u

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
	`)}function qx(){return gl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dg}},`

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
	`)}function Yx(){return gl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kx}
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
	`)}function hg(){return gl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ug(){return gl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pg(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?s(u):o(u)}function o(u){if(u&&u.isTexture){let f=u.mapping;if(f===Fl||f===Ol)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let T=new no(_.height);return T.fromEquirectangularTexture(n,u),e.set(u,T),u.addEventListener("dispose",c),a(T.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Fl||f===Ol,T=f===_r||f===Wr;if(_||T){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new ml(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return _&&E&&E.height>0||T&&E&&l(E)?(i===null&&(i=new ml(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Fl?u.mapping=_r:f===Ol&&(u.mapping=Wr),u}function l(u){let f=0,_=6;for(let T=0;T<_;T++)u[T]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function mg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Eo("WebGLRenderer: "+i+" extension not supported."),r}}}function gg(n,e,t,i){let r={},o=new WeakMap,s=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete r[_.id],s.unregister(_);let T=o.get(_);T&&(e.remove(T),o.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,T){return r[T.id]!==void 0||(T.addEventListener("dispose",a),r[T.id]=new WeakRef(T),s.register(T,T.id,T),t.memory.geometries++),T}function h(_){let T=_.attributes;for(let m in T)e.update(T[m],n.ARRAY_BUFFER)}function p(_){let T=_.index,m=_.attributes.position,d=0;if(m===void 0)return;let E=T!==null?T.array.length:m.array.length/3-1,D=m.count>=65535?Ss:Ms,A=new D(Math.ceil(E/3)*6,1),I=A.array;if(T!==null){let x=T.array;d=T.version;for(let w=0,z=0;w<E;w+=3){let U=x[w+0],H=x[w+1],Y=x[w+2];I[z++]=U,I[z++]=H,I[z++]=H,I[z++]=Y,I[z++]=Y,I[z++]=U}}else{d=m.version;for(let x=0,w=0;x<E;x+=3){let z=x+0,U=x+1,H=x+2;I[w++]=z,I[w++]=U,I[w++]=U,I[w++]=H,I[w++]=H,I[w++]=z}}A.version=d;let C=o.get(_);C&&e.remove(C),o.set(_,A)}function u(_){let T=o.get(_);if(T){let m=_.index;m!==null&&T.version<m.version&&p(_)}else p(_);return o.get(_)}function f(){for(let _ in r){let T=r[_].deref();T!==void 0&&l(T)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function xg(n,e,t){let i;function r(p){i=p}let o,s;function a(p){o=p.type,s=p.bytesPerElement}function l(p,u){n.drawElements(i,u,o,p*s),t.update(u,i,1)}function c(p,u,f){f!==0&&(n.drawElementsInstanced(i,u,o,p*s,f),t.update(u,i,f))}function h(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,p,0,f);let T=0;for(let m=0;m<f;m++)T+=u[m];t.update(T,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _g(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:wt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vg(n,e,t){let i=new WeakMap,r=new qt;function o(s,a,l){let c=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==p){let z=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],D=0;f===!0&&(D=1),_===!0&&(D=2),T===!0&&(D=3);let A=a.attributes.position.count*D,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let C=new Float32Array(A*I*4*p),x=new hs(C,A,I,p);x.type=zi,x.needsUpdate=!0;let w=D*4;for(let U=0;U<p;U++){let H=m[U],Y=d[U],ee=E[U],F=A*I*4*U;for(let te=0;te<H.count;te++){let Q=te*w;f===!0&&(r.fromBufferAttribute(H,te),C[F+Q+0]=r.x,C[F+Q+1]=r.y,C[F+Q+2]=r.z,C[F+Q+3]=0),_===!0&&(r.fromBufferAttribute(Y,te),C[F+Q+4]=r.x,C[F+Q+5]=r.y,C[F+Q+6]=r.z,C[F+Q+7]=0),T===!0&&(r.fromBufferAttribute(ee,te),C[F+Q+8]=r.x,C[F+Q+9]=r.y,C[F+Q+10]=r.z,C[F+Q+11]=ee.itemSize===4?r.w:1)}}u={count:p,texture:x,size:new le(A,I)},i.set(a,u),a.addEventListener("dispose",z)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let f=0;for(let T=0;T<c.length;T++)f+=c[T];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function Mg(n,e,t,i,r){let o=new WeakMap;function s(c){let h=r.render.frame,p=c.geometry,u=e.get(c,p);if(o.get(u)!==h&&(e.update(u),o.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;o.get(f)!==h&&(f.update(),o.set(f,h))}return u}function a(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var Zx={[ko]:"LINEAR_TONE_MAPPING",[Ho]:"REINHARD_TONE_MAPPING",[Vo]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[Xo]:"AGX_TONE_MAPPING",[qo]:"NEUTRAL_TONE_MAPPING",[Wo]:"CUSTOM_TONE_MAPPING"};function Sg(n,e,t,i,r,o){let s=new pi(e,t,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new St;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let p=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ht(h,p),f=new Ur(-1,1,1,-1,0,1),_=null,T=null,m=!1,d,E=null,D=[],A=!1;this.setSize=function(I,C){s.setSize(I,C),a!==null&&a.setSize(I,C),l!==null&&l.setSize(I,C);for(let x=0;x<D.length;x++){let w=D[x];w.setSize&&w.setSize(I,C)}},this.setEffects=function(I){D=I,A=D.length>0&&D[0].isRenderPass===!0;let C=s.width,x=s.height;D.length>0&&a===null&&(a=new pi(C,x,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new pi(C,x,{type:di,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&D.some(z=>z.needsDepthTexture===!0);w!==(s.depthTexture!==null)&&(w===!0&&c===null&&(c=new zn(C,x),o===!0&&(c.format=Nn,c.type=or)),s.dispose(),s.depthTexture=w?c:null,s.resolveDepthBuffer=w,s.storeMultisampledDepthBuffer=w);for(let z=0;z<D.length;z++){let U=D[z];U.setSize&&U.setSize(C,x),w&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(I,C){if(m||I.toneMapping===Dn&&D.length===0)return!1;if(E=C,C!==null){let x=C.width,w=C.height;(s.width!==x||s.height!==w)&&this.setSize(x,w)}return A===!1&&I.setRenderTarget(s),d=I.toneMapping,I.toneMapping=Dn,!0},this.hasRenderPass=function(){return A},this.end=function(I,C){I.toneMapping=d,m=!0;let x=s,w=a;for(let z=0;z<D.length;z++){let U=D[z];U.enabled!==!1&&(U.render(I,w,x,C),U.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(_!==I.outputColorSpace||T!==I.toneMapping){_=I.outputColorSpace,T=I.toneMapping,p.defines={},mt.getTransfer(_)===Nt&&(p.defines.SRGB_TRANSFER="");let z=Zx[T];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,I.setRenderTarget(E),I.render(u,f),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Rg=new vi,Cg=new zn(1,1),Pg=new Ds(1),Lg=new hs,Dg=new jl,Ig=new Ps,yg=[],bg=[],Eg=new Float32Array(16),Tg=new Float32Array(9),wg=new Float32Array(4);function qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=yg[r];if(o===void 0&&(o=new Float32Array(r),yg[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Gi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ki(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eh(n,e){let t=bg[e];t===void 0&&(t=new Int32Array(e),bg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;n.uniform2fv(this.addr,e),ki(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gi(t,e))return;n.uniform3fv(this.addr,e),ki(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;n.uniform4fv(this.addr,e),ki(t,e)}}function jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ki(t,e)}else{if(Gi(t,i))return;wg.set(i),n.uniformMatrix2fv(this.addr,!1,wg),ki(t,i)}}function e_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ki(t,e)}else{if(Gi(t,i))return;Tg.set(i),n.uniformMatrix3fv(this.addr,!1,Tg),ki(t,i)}}function t_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ki(t,e)}else{if(Gi(t,i))return;Eg.set(i),n.uniformMatrix4fv(this.addr,!1,Eg),ki(t,i)}}function i_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;n.uniform2iv(this.addr,e),ki(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gi(t,e))return;n.uniform3iv(this.addr,e),ki(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;n.uniform4iv(this.addr,e),ki(t,e)}}function s_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;n.uniform2uiv(this.addr,e),ki(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gi(t,e))return;n.uniform3uiv(this.addr,e),ki(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;n.uniform4uiv(this.addr,e),ki(t,e)}}function th(n){return n.version===0&&(n.compareFunction=Zl,n.needsUpdate=!0),n}function h_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=th(Cg):o=Rg,t.setTexture2D(e||o,r)}function u_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Dg,r)}function f_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=th(Pg):o=Ig,t.setTextureCube(e||o,r)}function d_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Lg,r)}function p_(n){switch(n){case 5126:return Kx;case 35664:return $x;case 35665:return Jx;case 35666:return Qx;case 35674:return jx;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return i_;case 35667:case 35671:return n_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return s_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(n,e){n.uniform1fv(this.addr,e)}function g_(n,e){let t=qs(e,this.size,2);n.uniform2fv(this.addr,t)}function x_(n,e){let t=qs(e,this.size,3);n.uniform3fv(this.addr,t)}function __(n,e){let t=qs(e,this.size,4);n.uniform4fv(this.addr,t)}function v_(n,e){let t=qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function M_(n,e){let t=qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function S_(n,e){let t=qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y_(n,e){n.uniform1iv(this.addr,e)}function b_(n,e){n.uniform2iv(this.addr,e)}function E_(n,e){n.uniform3iv(this.addr,e)}function T_(n,e){n.uniform4iv(this.addr,e)}function w_(n,e){n.uniform1uiv(this.addr,e)}function A_(n,e){n.uniform2uiv(this.addr,e)}function R_(n,e){n.uniform3uiv(this.addr,e)}function C_(n,e){n.uniform4uiv(this.addr,e)}function P_(n,e,t){let i=this.cache,r=e.length,o=eh(t,r);Gi(i,o)||(n.uniform1iv(this.addr,o),ki(i,o));let s;this.type===n.SAMPLER_2D_SHADOW?s=th(Cg):s=Rg;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||s,o[a])}function L_(n,e,t){let i=this.cache,r=e.length,o=eh(t,r);Gi(i,o)||(n.uniform1iv(this.addr,o),ki(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Dg,o[s])}function D_(n,e,t){let i=this.cache,r=e.length,o=eh(t,r);Gi(i,o)||(n.uniform1iv(this.addr,o),ki(i,o));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=th(Pg):s=Ig;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||s,o[a])}function I_(n,e,t){let i=this.cache,r=e.length,o=eh(t,r);Gi(i,o)||(n.uniform1iv(this.addr,o),ki(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Lg,o[s])}function N_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return v_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return y_;case 35667:case 35671:return b_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return w_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return I_}}var Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}},yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function Ag(n,e){n.seq.push(e),n.map[e.id]=e}function U_(n,e,t){let i=n.name,r=i.length;for(Mu.lastIndex=0;;){let o=Mu.exec(i),s=Mu.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){Ag(t,c===void 0?new Su(a,n,e):new yu(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new bu(a),Ag(t,p)),t=p}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),l=e.getUniformLocation(t,a.name);U_(a,l,this)}let r=[],o=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Eu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var F_=37297,O_=0;function B_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var Ng=new tt;function z_(n){mt._getMatrix(Ng,mt.workingColorSpace,n);let e=`mat3( ${Ng.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case bo:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ug(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+B_(n.getShaderSource(e),a)}else return o}function G_(n,e){let t=z_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k_={[ko]:"Linear",[Ho]:"Reinhard",[Vo]:"Cineon",[Vr]:"ACESFilmic",[Xo]:"AgX",[qo]:"Neutral",[Wo]:"Custom"};function H_(n,e){let t=k_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new b;function V_(){mt.getLuminanceCoefficients(ih);let n=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function X_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function xl(n){return n!==""}function Fg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Og(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(Y_,Z_)}function Z_(n,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tu(t)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bg(n){return n.replace(K_,$_)}function $_(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function zg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var J_={[Go]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function Q_(n){return J_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j_={[Wr]:"ENVMAP_MODE_REFRACTION"};function ev(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":j_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tv={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function iv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":tv[n.combine]||"ENVMAP_BLENDING_NONE"}function Gg(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=Q_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ev(t),p=iv(t),u=W_(t),f=X_(o),_=r.createProgram(),T,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xl).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xl).join(`
`),m.length>0&&(m+=`
`)):(T=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),m=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?yt.tonemapping_pars_fragment:"",t.toneMapping!==Dn?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),V_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),s=Tu(s),s=Fg(s,t),s=Og(s,t),a=Tu(a),a=Fg(a,t),a=Og(a,t),s=Bg(s),a=Bg(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=d+T+s,D=d+m+a,A=Eu(r,r.VERTEX_SHADER,E),I=Eu(r,r.FRAGMENT_SHADER,D);r.attachShader(_,A),r.attachShader(_,I),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(U){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(_)||"",Y=r.getShaderInfoLog(A)||"",ee=r.getShaderInfoLog(I)||"",F=H.trim(),te=Y.trim(),Q=ee.trim(),$=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,A,I);else{let j=Ug(r,A,"vertex"),V=Ug(r,I,"fragment");wt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+j+`
`+V)}else F!==""?ke("WebGLProgram: Program Info Log:",F):(te===""||Q==="")&&(G=!1);G&&(U.diagnostics={runnable:$,programLog:F,vertexShader:{log:te,prefix:T},fragmentShader:{log:Q,prefix:m}})}r.deleteShader(A),r.deleteShader(I),x=new ro(r,_),w=q_(r,_)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(_,F_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=I,this}var nv=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wu(e),t.set(e,i)),i}},wu=class{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}};function rv(n){return n===Un||n===Mo||n===So}function kg(n,e,t,i,r,o){let s=new Zr,a=new nh,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,w,z,U,H,Y){let ee=U.fog,F=H.geometry,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||te,Q),G=u[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let V=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=V!==void 0?V.length:0,ze=0;F.morphAttributes.position!==void 0&&(ze=1),F.morphAttributes.normal!==void 0&&(ze=2),F.morphAttributes.color!==void 0&&(ze=3);let Oe,re,De,Ve;if(G){let Ne=er[G];Oe=Ne.vertexShader,re=Ne.fragmentShader}else{Oe=x.vertexShader,re=x.fragmentShader;let Ne=a.getVertexShaderStage(x),st=a.getFragmentShaderStage(x);a.update(x,Ne,st),De=Ne.id,Ve=st.id}let Qe=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),xt=H.isInstancedMesh===!0,Mi=H.isBatchedMesh===!0,ot=!!x.map,Vt=!!x.matcap,Wt=!!$,Rt=Wt&&$.isPMREMTexture===!0,Ei=!!x.aoMap,xi=!!x.lightMap,rn=!!x.bumpMap&&x.wireframe===!1,ri=!!x.normalMap,gn=!!x.displacementMap,Ut=!!x.emissiveMap,En=!!x.metalnessMap,Tn=!!x.roughnessMap,xn=x.anisotropy>0,k=x.clearcoat>0,Ti=x.diffuseRoughness>0,Bt=x.dispersion>0,ue=x.retroreflectivity>0,me=x.iridescence>0,ci=x.sheen>0,we=x.transmission>0,Ye=xn&&!!x.anisotropyMap,P=k&&!!x.clearcoatMap,M=k&&!!x.clearcoatNormalMap,K=k&&!!x.clearcoatRoughnessMap,xe=Ti&&!!x.diffuseRoughnessMap,ce=me&&!!x.iridescenceMap,Re=me&&!!x.iridescenceThicknessMap,Pe=ci&&!!x.sheenColorMap,oe=ci&&!!x.sheenRoughnessMap,se=!!x.specularMap,Ce=!!x.specularColorMap,N=!!x.specularIntensityMap,ae=we&&!!x.transmissionMap,ne=we&&!!x.thicknessMap,Ee=!!x.gradientMap,ye=!!x.alphaMap,Te=x.alphaTest>0,Je=!!x.alphaHash,pt=!!x.extensions,_e=Dn;x.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(_e=n.toneMapping);let je=Rt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,vt={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:re,defines:x.defines,customVertexShaderID:De,customFragmentShaderID:Ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:Mi,batchingColor:Mi&&H._colorsTexture!==null,instancing:xt,instancingColor:xt&&H.instanceColor!==null,instancingMorph:xt&&H.morphTexture!==null,outputColorSpace:Qe===null?n.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:Vt,envMap:Wt,envMapMode:Wt&&$.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?je.length-1:null,envMapSize:Rt?je[0].width:null,aoMap:Ei,lightMap:xi,bumpMap:rn,normalMap:ri,displacementMap:gn,emissiveMap:Ut,normalMapObjectSpace:ri&&x.normalMapType===yf,normalMapTangentSpace:ri&&x.normalMapType===Xa,packedNormalMap:ri&&x.normalMapType===Xa&&rv(x.normalMap.format),metalnessMap:En,roughnessMap:Tn,anisotropy:xn,anisotropyMap:Ye,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:Ti,diffuseRoughnessMap:xe,dispersion:Bt,retroreflection:ue,iridescence:me,iridescenceMap:ce,iridescenceThicknessMap:Re,sheen:ci,sheenColorMap:Pe,sheenRoughnessMap:oe,specularMap:se,specularColorMap:Ce,specularIntensityMap:N,transmission:we,transmissionMap:ae,thicknessMap:ne,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===Gr&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:Te,alphaHash:Je,combine:x.combine,mapUv:ot&&f(x.map.channel),aoMapUv:Ei&&f(x.aoMap.channel),lightMapUv:xi&&f(x.lightMap.channel),bumpMapUv:rn&&f(x.bumpMap.channel),normalMapUv:ri&&f(x.normalMap.channel),displacementMapUv:gn&&f(x.displacementMap.channel),emissiveMapUv:Ut&&f(x.emissiveMap.channel),metalnessMapUv:En&&f(x.metalnessMap.channel),roughnessMapUv:Tn&&f(x.roughnessMap.channel),anisotropyMapUv:Ye&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(x.sheenRoughnessMap.channel),specularMapUv:se&&f(x.specularMap.channel),specularColorMapUv:Ce&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:ae&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:ye&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ri||xn),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!F.attributes.uv&&(ot||ye),fog:!!ee,useFog:x.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ri===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Fe,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ze,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Y.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qi,flipSided:x.side===gi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||Mi)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function T(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)w.push(z),w.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(w,x),d(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.retroreflection&&s.enable(24),w.diffuseRoughness&&s.enable(25),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),w.packedNormalMap&&s.enable(22),w.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),w.numLightProbeGrids>0&&s.enable(22),w.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function E(x){let w=u[x.type],z;if(w){let U=er[w];z=vr.clone(U.uniforms)}else z=x.uniforms;return z}function D(x,w){let z=h.get(w);return z!==void 0?++z.usedTimes:(z=new Gg(n,w,x,r),c.push(z),h.set(w,z)),z}function A(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){a.remove(x)}function C(){a.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:E,acquireProgram:D,releaseProgram:A,releaseShaderCache:I,programs:c,dispose:C}}function Hg(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function ov(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wg(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,_,T,m,d){let E=n[e];return E===void 0?(E={id:u.id,object:u,geometry:f,material:_,materialVariant:s(u),groupOrder:T,renderOrder:u.renderOrder,z:m,group:d},n[e]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=_,E.materialVariant=s(u),E.groupOrder=T,E.renderOrder=u.renderOrder,E.z=m,E.group=d),e++,E}function l(u,f,_,T,m,d,E){E.reversedDepth===!0&&(m=-m);let D=a(u,f,_,T,m,d);_.transmission>0?i.push(D):_.transparent===!0?r.push(D):t.push(D)}function c(u,f,_,T,m,d){let E=a(u,f,_,T,m,d);_.transmission>0?i.unshift(E):_.transparent===!0?r.unshift(E):t.unshift(E)}function h(u,f){t.length>1&&t.sort(u||ov),i.length>1&&i.sort(f||Vg),r.length>1&&r.sort(f||Vg)}function p(){for(let u=e,f=n.length;u<f;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:l,unshift:c,finish:p,sort:h}}function Xg(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new Wg,n.set(i,[s])):r>=o.length?(s=new Wg,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new b,color:new ge};break;case"SpotLight":t={position:new b,direction:new b,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new b,halfWidth:new b,halfHeight:new b};break}return n[e.id]=t,t}}}function av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lv=0;function cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qg(n){let e=new sv,t=av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new b);let r=new b,o=new lt,s=new lt;function a(c){let h=0,p=0,u=0;for(let Y=0;Y<9;Y++)i.probe[Y].set(0,0,0);let f=0,_=0,T=0,m=0,d=0,E=0,D=0,A=0,I=0,C=0,x=0,w=0,z=0,U=0;c.sort(cv);for(let Y=0,ee=c.length;Y<ee;Y++){let F=c[Y],te=F.color,Q=F.intensity,$=F.distance,G=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Un?G=F.shadow.map.texture:G=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=te.r*Q,p+=te.g*Q,u+=te.b*Q;else if(F.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(F.sh.coefficients[j],Q);U++}else if(F.isSunLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let V=F.shadow,pe=t.get(F);pe.shadowIntensity=V.intensity,pe.shadowBias=V.bias,pe.shadowNormalBias=V.normalBias,pe.shadowRadius=V.radius,pe.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[_]=pe,i.sunShadowMap[_]=G;let ze=V.getViewportCount();for(let Oe=0;Oe<ze;Oe++)i.sunShadowMatrix[T+Oe]=V.getMatrix(Oe),i.sunShadowCascade[T+Oe]=V._cascadeData[Oe];T+=ze,_++}i.sun[f]=j,f++}else if(F.isDirectionalLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let V=F.shadow,pe=t.get(F);pe.shadowIntensity=V.intensity,pe.shadowBias=V.bias,pe.shadowNormalBias=V.normalBias,pe.shadowRadius=V.radius,pe.shadowMapSize=V.mapSize,i.directionalShadow[m]=pe,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=F.shadow.matrix,I++}i.directional[m]=j,m++}else if(F.isSpotLight){let j=e.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(te).multiplyScalar(Q),j.distance=$,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,i.spot[E]=j;let V=F.shadow;if(F.map&&(i.spotLightMap[w]=F.map,w++,V.updateMatrices(F),F.castShadow&&z++),i.spotLightMatrix[E]=V.matrix,F.castShadow){let pe=t.get(F);pe.shadowIntensity=V.intensity,pe.shadowBias=V.bias,pe.shadowNormalBias=V.normalBias,pe.shadowRadius=V.radius,pe.shadowMapSize=V.mapSize,i.spotShadow[E]=pe,i.spotShadowMap[E]=G,x++}E++}else if(F.isRectAreaLight){let j=e.get(F);j.color.copy(te).multiplyScalar(Q),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),i.rectArea[D]=j,D++}else if(F.isPointLight){let j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let V=F.shadow,pe=t.get(F);pe.shadowIntensity=V.intensity,pe.shadowBias=V.bias,pe.shadowNormalBias=V.normalBias,pe.shadowRadius=V.radius,pe.shadowMapSize=V.mapSize,pe.shadowCameraNear=V.camera.near,pe.shadowCameraFar=V.camera.far,i.pointShadow[d]=pe,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=F.shadow.matrix,C++}i.point[d]=j,d++}else if(F.isHemisphereLight){let j=e.get(F);j.skyColor.copy(F.color).multiplyScalar(Q),j.groundColor.copy(F.groundColor).multiplyScalar(Q),i.hemi[A]=j,A++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;let H=i.hash;(H.sunLength!==f||H.directionalLength!==m||H.pointLength!==d||H.spotLength!==E||H.rectAreaLength!==D||H.hemiLength!==A||H.numSunShadows!==_||H.numDirectionalShadows!==I||H.numPointShadows!==C||H.numSpotShadows!==x||H.numSpotMaps!==w||H.numLightProbes!==U)&&(i.sun.length=f,i.directional.length=m,i.spot.length=E,i.rectArea.length=D,i.point.length=d,i.hemi.length=A,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-z,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=U,H.sunLength=f,H.directionalLength=m,H.pointLength=d,H.spotLength=E,H.rectAreaLength=D,H.hemiLength=A,H.numSunShadows=_,H.numDirectionalShadows=I,H.numPointShadows=C,H.numSpotShadows=x,H.numSpotMaps=w,H.numLightProbes=U,i.version=lv++)}function l(c,h){let p=0,u=0,f=0,_=0,T=0,m=0,d=h.matrixWorldInverse;for(let E=0,D=c.length;E<D;E++){let A=c[E];if(A.isSunLight){let I=i.sun[p];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(d),p++}else if(A.isDirectionalLight){let I=i.directional[u];I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(d),u++}else if(A.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(d),I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(d),_++}else if(A.isRectAreaLight){let I=i.rectArea[T];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(d),s.identity(),o.copy(A.matrixWorld),o.premultiply(d),s.extractRotation(o),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),I.halfWidth.applyMatrix4(s),I.halfHeight.applyMatrix4(s),T++}else if(A.isPointLight){let I=i.point[f];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(d),f++}else if(A.isHemisphereLight){let I=i.hemi[m];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:i}}function Yg(n){let e=new qg(n),t=[],i=[],r=[];function o(p){h.camera=p,t.length=0,i.length=0,r.length=0}function s(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function l(){e.setup(t),r.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function Zg(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new Yg(n),e.set(r,[a])):o>=s.length?(a=new Yg(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,$g=`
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
`;var uv=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],fv=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],Jg=new lt,_l=new b,Au=new b;function Qg(n,e,t){let i=new hr,r=new le,o=new le,s=new qt,a=new Xc,l=new qc,c={},h=t.maxTextureSize,p={[Yn]:gi,[gi]:Yn,[qi]:qi},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Kg,fragmentShader:$g}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new St;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ht(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let d=this.type;this.render=function(C,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Qu&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Go);let z=n.getRenderTarget(),U=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Zn),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ee=d!==this.type;ee&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(te=>te.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,te=C.length;F<te;F++){let Q=C[F],$=Q.shadow;if($===void 0){ke("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let G=$.getFrameExtents();r.multiply(G),o.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/G.x),r.x=o.x*G.x,$.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/G.y),r.y=o.y*G.y,$.mapSize.y=o.y));let j=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||ee===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===_o){if(Q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new pi(r.x,r.y,{format:Un,type:di,minFilter:Li,magFilter:Li,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new zn(r.x,r.y,zi),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=An,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=_i,$.map.depthTexture.magFilter=_i}else Q.isPointLight?($.map=new no(r.x),$.map.depthTexture=new Ds(r.x,Yi)):($.map=new pi(r.x,r.y),$.map.depthTexture=new zn(r.x,r.y,Yi)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=An,this.type===Go?($.map.depthTexture.compareFunction=j?Yl:ql,$.map.depthTexture.minFilter=Li,$.map.depthTexture.magFilter=Li):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=_i,$.map.depthTexture.magFilter=_i);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let V=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,w);let pe=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let ze=0;ze<V;ze++){let Oe=$.getCamera(ze);if(Q.isPointLight){let re=$.camera,De=$.matrix,Ve=Q.distance||re.far;Ve!==re.far&&(re.far=Ve,re.updateProjectionMatrix()),_l.setFromMatrixPosition(Q.matrixWorld),re.position.copy(_l),Au.copy(re.position),Au.add(uv[ze]),re.up.copy(fv[ze]),re.lookAt(Au),re.updateMatrixWorld(),De.makeTranslation(-_l.x,-_l.y,-_l.z),Jg.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Jg,re.coordinateSystem,re.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,ze),n.clear();else{ze===0&&(n.setRenderTarget($.map),n.clear());let re=$.getViewport(ze);s.set(o.x*re.x,o.y*re.y,o.x*re.z,o.y*re.w),Y.viewport(s)}i=$.getFrustum(ze),A(x,w,Oe,Q,pe,this.type)}$.isPointLightShadow!==!0&&this.type===_o&&E($,w),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(z,U,H)};function E(C,x){let w=e.update(T);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new pi(r.x,r.y,{format:Un,type:di}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,T,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(x,null,w,f,T,null)}function D(C,x,w,z){let U=null,H=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)U=H;else if(U=w.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Y=U.uuid,ee=x.uuid,F=c[Y];F===void 0&&(F={},c[Y]=F);let te=F[ee];te===void 0&&(te=U.clone(),F[ee]=te,x.addEventListener("dispose",I)),U=te}if(U.visible=x.visible,U.wireframe=x.wireframe,z===_o?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:p[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Y=n.properties.get(U);Y.light=w}return U}function A(C,x,w,z,U,H){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&H===_o)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let F=e.update(C),te=C.material;if(Array.isArray(te)){let Q=F.groups;for(let $=0,G=Q.length;$<G;$++){let j=Q[$],V=te[j.materialIndex];if(V&&V.visible){let pe=D(C,V,z,H);C.onBeforeShadow(n,C,x,w,F,pe,j),n.renderBufferDirect(w,null,F,pe,C,j),C.onAfterShadow(n,C,x,w,F,pe,j)}}}else if(te.visible){let Q=D(C,te,z,H);C.onBeforeShadow(n,C,x,w,F,Q,null),n.renderBufferDirect(w,null,F,Q,C,null),C.onAfterShadow(n,C,x,w,F,Q,null)}}let ee=C.children;for(let F=0,te=ee.length;F<te;F++)A(ee[F],x,w,z,U,H)}function I(C){C.target.removeEventListener("dispose",I);for(let w in c){let z=c[w],U=C.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function jg(n,e){function t(){let N=!1,ae=new qt,ne=null,Ee=new qt(0,0,0,0);return{setMask:function(ye){ne!==ye&&!N&&(n.colorMask(ye,ye,ye,ye),ne=ye)},setLocked:function(ye){N=ye},setClear:function(ye,Te,Je,pt,_e){_e===!0&&(ye*=pt,Te*=pt,Je*=pt),ae.set(ye,Te,Je,pt),Ee.equals(ae)===!1&&(n.clearColor(ye,Te,Je,pt),Ee.copy(ae))},reset:function(){N=!1,ne=null,Ee.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,ne=null,Ee=null,ye=null;return{setReversed:function(Te){if(ae!==Te){let Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ae=Te;let pt=ye;ye=null,this.setClear(pt)}},getReversed:function(){return ae},setTest:function(Te){Te?Fe(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Te){ne!==Te&&!N&&(n.depthMask(Te),ne=Te)},setFunc:function(Te){if(ae&&(Te=Nf[Te]),Ee!==Te){switch(Te){case sa:n.depthFunc(n.NEVER);break;case aa:n.depthFunc(n.ALWAYS);break;case la:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case ca:n.depthFunc(n.EQUAL);break;case ha:n.depthFunc(n.GEQUAL);break;case ua:n.depthFunc(n.GREATER);break;case fa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Te}},setLocked:function(Te){N=Te},setClear:function(Te){ye!==Te&&(ye=Te,ae&&(Te=1-Te),n.clearDepth(Te))},reset:function(){N=!1,ne=null,Ee=null,ye=null,ae=!1}}}function r(){let N=!1,ae=null,ne=null,Ee=null,ye=null,Te=null,Je=null,pt=null,_e=null;return{setTest:function(je){N||(je?Fe(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(je){ae!==je&&!N&&(n.stencilMask(je),ae=je)},setFunc:function(je,vt,Ne){(ne!==je||Ee!==vt||ye!==Ne)&&(n.stencilFunc(je,vt,Ne),ne=je,Ee=vt,ye=Ne)},setOp:function(je,vt,Ne){(Te!==je||Je!==vt||pt!==Ne)&&(n.stencilOp(je,vt,Ne),Te=je,Je=vt,pt=Ne)},setLocked:function(je){N=je},setClear:function(je){_e!==je&&(n.clearStencil(je),_e=je)},reset:function(){N=!1,ae=null,ne=null,Ee=null,ye=null,Te=null,Je=null,pt=null,_e=null}}}let o=new t,s=new i,a=new r,l={},c=new WeakMap,h={},p={},u={},f=new WeakMap,_=[],T=null,m=!1,d=null,E=null,D=null,A=null,I=null,C=null,x=null,w=new ge(0,0,0),z=0,U=!1,H=null,Y=null,ee=null,F=null,te=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,G=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=G>=2);let V=null,pe={},ze=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),re=new qt().fromArray(ze),De=new qt().fromArray(Oe);function Ve(N,ae,ne,Ee){let ye=new Uint8Array(4),Te=n.createTexture();n.bindTexture(N,Te),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<ne;Je++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ae+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Te}let Qe={};Qe[n.TEXTURE_2D]=Ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Qe[n.TEXTURE_CUBE_MAP]=Ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[n.TEXTURE_2D_ARRAY]=Ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Qe[n.TEXTURE_3D]=Ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Fe(n.DEPTH_TEST),s.setFunc(Hr),rn(!1),ri(Ph),Fe(n.CULL_FACE),Ei(Zn);function Fe(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function xt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Mi(N,ae){return u[N]!==ae?(n.bindFramebuffer(N,ae),u[N]=ae,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ot(N,ae){let ne=_,Ee=!1;if(N){ne=f.get(ae),ne===void 0&&(ne=[],f.set(ae,ne));let ye=N.textures;if(ne.length!==ye.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Je=ye.length;Te<Je;Te++)ne[Te]=n.COLOR_ATTACHMENT0+Te;ne.length=ye.length,Ee=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ne)}function Vt(N){return T!==N?(n.useProgram(N),T=N,!0):!1}let Wt={[kr]:n.FUNC_ADD,[ef]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};Wt[nf]=n.MIN,Wt[rf]=n.MAX;let Rt={[of]:n.ZERO,[sf]:n.ONE,[af]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[uf]:n.DST_COLOR,[cf]:n.DST_ALPHA,[lf]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[ff]:n.ONE_MINUS_DST_COLOR,[hf]:n.ONE_MINUS_DST_ALPHA,[pf]:n.CONSTANT_COLOR,[mf]:n.ONE_MINUS_CONSTANT_COLOR,[gf]:n.CONSTANT_ALPHA,[xf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ei(N,ae,ne,Ee,ye,Te,Je,pt,_e,je){if(N===Zn){m===!0&&(xt(n.BLEND),m=!1);return}if(m===!1&&(Fe(n.BLEND),m=!0),N!==ju){if(N!==d||je!==U){if((E!==kr||I!==kr)&&(n.blendEquation(n.FUNC_ADD),E=kr,I=kr),je)switch(N){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.ONE,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:wt("WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lh:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",N);break}D=null,A=null,C=null,x=null,w.set(0,0,0),z=0,d=N,U=je}return}ye=ye||ae,Te=Te||ne,Je=Je||Ee,(ae!==E||ye!==I)&&(n.blendEquationSeparate(Wt[ae],Wt[ye]),E=ae,I=ye),(ne!==D||Ee!==A||Te!==C||Je!==x)&&(n.blendFuncSeparate(Rt[ne],Rt[Ee],Rt[Te],Rt[Je]),D=ne,A=Ee,C=Te,x=Je),(pt.equals(w)===!1||_e!==z)&&(n.blendColor(pt.r,pt.g,pt.b,_e),w.copy(pt),z=_e),d=N,U=!1}function xi(N,ae){N.side===qi?xt(n.CULL_FACE):Fe(n.CULL_FACE);let ne=N.side===gi;ae&&(ne=!ne),rn(ne),N.blending===Gr&&N.transparent===!1?Ei(Zn):Ei(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),o.setMask(N.colorWrite);let Ee=N.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Fe(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function rn(N){H!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),H=N)}function ri(N){N!==$u?(Fe(n.CULL_FACE),N!==Y&&(N===Ph?n.cullFace(n.BACK):N===Ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),Y=N}function gn(N){N!==ee&&($&&n.lineWidth(N),ee=N)}function Ut(N,ae,ne){N?(Fe(n.POLYGON_OFFSET_FILL),(F!==ae||te!==ne)&&(F=ae,te=ne,s.getReversed()&&(ae=-ae,ne=-ne),n.polygonOffset(ae,ne))):xt(n.POLYGON_OFFSET_FILL)}function En(N){N?Fe(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Tn(N){N===void 0&&(N=n.TEXTURE0+Q-1),V!==N&&(n.activeTexture(N),V=N)}function xn(N,ae,ne){ne===void 0&&(V===null?ne=n.TEXTURE0+Q-1:ne=V);let Ee=pe[ne];Ee===void 0&&(Ee={type:void 0,texture:void 0},pe[ne]=Ee),(Ee.type!==N||Ee.texture!==ae)&&(V!==ne&&(n.activeTexture(ne),V=ne),n.bindTexture(N,ae||Qe[N]),Ee.type=N,Ee.texture=ae)}function k(){let N=pe[V];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ti(){try{n.compressedTexImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function Bt(){try{n.compressedTexImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function ue(){try{n.texSubImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function me(){try{n.texSubImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function ci(){try{n.compressedTexSubImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function Ye(){try{n.texStorage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function P(){try{n.texStorage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function K(){try{n.texImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function xe(N){return p[N]!==void 0?p[N]:n.getParameter(N)}function ce(N,ae){p[N]!==ae&&(n.pixelStorei(N,ae),p[N]=ae)}function Re(N){re.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),re.copy(N))}function Pe(N){De.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),De.copy(N))}function oe(N,ae){let ne=c.get(ae);ne===void 0&&(ne=new WeakMap,c.set(ae,ne));let Ee=ne.get(N);Ee===void 0&&(Ee=n.getUniformBlockIndex(ae,N.name),n.uniformBlockBinding(ae,Ee,Ee),ne.set(N,Ee))}function se(N,ae,ne){let ye=c.get(ae).get(N);l[ye]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ne),l[ye]=ne)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},V=null,pe={},u={},l={},f=new WeakMap,_=[],T=null,m=!1,d=null,E=null,D=null,A=null,I=null,C=null,x=null,w=new ge(0,0,0),z=0,U=!1,H=null,Y=null,ee=null,F=null,te=null,re.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:Fe,disable:xt,bindFramebuffer:Mi,drawBuffers:ot,useProgram:Vt,setBlending:Ei,setMaterial:xi,setFlipSided:rn,setCullFace:ri,setLineWidth:gn,setPolygonOffset:Ut,setScissorTest:En,activeTexture:Tn,bindTexture:xn,unbindTexture:k,compressedTexImage2D:Ti,compressedTexImage3D:Bt,texImage2D:M,texImage3D:K,pixelStorei:ce,getParameter:xe,updateUBOMapping:oe,uniformBlockBinding:se,texStorage2D:Ye,texStorage3D:P,texSubImage2D:ue,texSubImage3D:me,compressedTexSubImage2D:ci,compressedTexSubImage3D:we,scissor:Re,viewport:Pe,reset:Ce}}function e0(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,p=new Set,u,f=new WeakMap,_=new Set,T=new FinalizationRegistry(P=>_.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,M){return m?new OffscreenCanvas(P,M):os("canvas")}function E(P,M,K){let xe=1,ce=Ye(P);if((ce.width>K||ce.height>K)&&(xe=K/Math.max(ce.width,ce.height)),xe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Re=Math.floor(xe*ce.width),Pe=Math.floor(xe*ce.height);u===void 0&&(u=d(Re,Pe));let oe=M?d(Re,Pe):u;return oe.width=Re,oe.height=Pe,oe.getContext("2d").drawImage(P,0,0,Re,Pe),ke("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Re+"x"+Pe+")."),oe}else return"data"in P&&ke("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function D(P){return P.generateMipmaps}function A(P){n.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(P,M,K,xe,ce,Re=!1){if(P!==null){if(n[P]!==void 0)return n[P];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;xe&&(Pe=e.get("EXT_texture_norm16"),Pe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=M;if(M===n.RED&&(K===n.FLOAT&&(oe=n.R32F),K===n.HALF_FLOAT&&(oe=n.R16F),K===n.UNSIGNED_BYTE&&(oe=n.R8),K===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.R16_EXT),K===n.SHORT&&Pe&&(oe=Pe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.R8UI),K===n.UNSIGNED_SHORT&&(oe=n.R16UI),K===n.UNSIGNED_INT&&(oe=n.R32UI),K===n.BYTE&&(oe=n.R8I),K===n.SHORT&&(oe=n.R16I),K===n.INT&&(oe=n.R32I)),M===n.RG&&(K===n.FLOAT&&(oe=n.RG32F),K===n.HALF_FLOAT&&(oe=n.RG16F),K===n.UNSIGNED_BYTE&&(oe=n.RG8),K===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RG16_EXT),K===n.SHORT&&Pe&&(oe=Pe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RG8UI),K===n.UNSIGNED_SHORT&&(oe=n.RG16UI),K===n.UNSIGNED_INT&&(oe=n.RG32UI),K===n.BYTE&&(oe=n.RG8I),K===n.SHORT&&(oe=n.RG16I),K===n.INT&&(oe=n.RG32I)),M===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),K===n.UNSIGNED_INT&&(oe=n.RGB32UI),K===n.BYTE&&(oe=n.RGB8I),K===n.SHORT&&(oe=n.RGB16I),K===n.INT&&(oe=n.RGB32I)),M===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),K===n.UNSIGNED_INT&&(oe=n.RGBA32UI),K===n.BYTE&&(oe=n.RGBA8I),K===n.SHORT&&(oe=n.RGBA16I),K===n.INT&&(oe=n.RGBA32I)),M===n.RGB&&(K===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGB16_EXT),K===n.SHORT&&Pe&&(oe=Pe.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),M===n.RGBA){let se=Re?bo:mt.getTransfer(ce);K===n.FLOAT&&(oe=n.RGBA32F),K===n.HALF_FLOAT&&(oe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(oe=se===Nt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGBA16_EXT),K===n.SHORT&&Pe&&(oe=Pe.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(P,M){let K;return P?M===null||M===Yi||M===or?K=n.DEPTH24_STENCIL8:M===zi?K=n.DEPTH32F_STENCIL8:M===wr&&(K=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===or?K=n.DEPTH_COMPONENT24:M===zi?K=n.DEPTH_COMPONENT32F:M===wr&&(K=n.DEPTH_COMPONENT16),K}function w(P,M){return D(P)===!0||P.isFramebufferTexture&&P.minFilter!==_i&&P.minFilter!==Li?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function z(P){let M=new WeakRef(P);i.get(P).__ref=M,_.add(M),T.register(P,M,M)}function U(P){let M=i.get(P).__ref;M!==void 0&&(_.delete(M),T.unregister(M))}function H(P){ee(P.target)}function Y(P){F(P.target)}function ee(P){P.removeEventListener("dispose",H),U(P),Q(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function F(P){P.removeEventListener("dispose",Y),U(P),G(P)}function te(){for(let P of _){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):ee(M))}_.clear(),p.clear()}function Q(P){let M=i.get(P);if(M.__webglInit===void 0)return;let K=P.source,xe=f.get(K);if(xe){let ce=xe[M.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&$(P),Object.keys(xe).length===0&&f.delete(K)}i.remove(P)}function $(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let K=P.source,xe=f.get(K);delete xe[M.__cacheKey],s.memory.textures--}function G(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&ee(K),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(M.__webglFramebuffer[ce]))for(let Re=0;Re<M.__webglFramebuffer[ce].length;Re++)n.deleteFramebuffer(M.__webglFramebuffer[ce][Re]);else n.deleteFramebuffer(M.__webglFramebuffer[ce]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ce])}else{if(Array.isArray(M.__webglFramebuffer))for(let ce=0;ce<M.__webglFramebuffer.length;ce++)n.deleteFramebuffer(M.__webglFramebuffer[ce]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ce=0;ce<M.__webglColorRenderbuffer.length;ce++)M.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ce]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let xe=P.textures;for(let ce=0,Re=xe.length;ce<Re;ce++){let Pe=i.get(xe[ce]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),s.memory.textures--),i.remove(xe[ce])}i.remove(P)}let j=0;function V(){j=0}function pe(){return j}function ze(P){j=P}function Oe(){let P=j;return P>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,P}function re(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function De(P,M){let K=i.get(P);if(P.isVideoTexture&&ci(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let xe=P.image;if(xe===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{xi(K,P,M);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+M)}function Ve(P,M){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){xi(K,P,M);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+M)}function Qe(P,M){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){xi(K,P,M);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+M)}function Fe(P,M){let K=i.get(P);if(P.version>0&&K.__version!==P.version){rn(K,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+M)}let xt={[vo]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},Mi={[_i]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[Li]:n.LINEAR,[Bl]:n.LINEAR_MIPMAP_NEAREST,[In]:n.LINEAR_MIPMAP_LINEAR},ot={[Ef]:n.NEVER,[Zl]:n.ALWAYS,[Tf]:n.LESS,[ql]:n.LEQUAL,[wf]:n.EQUAL,[Yl]:n.GEQUAL,[Af]:n.GREATER,[Rf]:n.NOTEQUAL};function Vt(P,M){if(M.type===zi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Li||M.magFilter===Bl||M.magFilter===pa||M.magFilter===In||M.minFilter===Li||M.minFilter===Bl||M.minFilter===pa||M.minFilter===In)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,xt[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,xt[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,xt[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Mi[M.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Mi[M.minFilter]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ot[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_i||M.minFilter!==pa&&M.minFilter!==In||M.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Wt(P,M){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",H),z(M));let xe=M.source,ce=f.get(xe);ce===void 0&&(ce={},f.set(xe,ce));let Re=re(M);if(Re!==P.__cacheKey){ce[Re]===void 0&&(ce[Re]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,K=!0),ce[Re].usedTimes++;let Pe=ce[P.__cacheKey];Pe!==void 0&&(ce[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&$(M)),P.__cacheKey=Re,P.__webglTexture=ce[Re].texture}return K}function Rt(P,M,K){return Math.floor(Math.floor(P/K)/M)}function Ei(P,M,K,xe){let Re=P.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,K,xe,M.data);else{Re.sort((N,ae)=>N.start-ae.start);let Pe=0;for(let N=1;N<Re.length;N++){let ae=Re[Pe],ne=Re[N],Ee=ae.start+ae.count,ye=Rt(ne.start,M.width,4),Te=Rt(ae.start,M.width,4);ne.start<=Ee+1&&ye===Te&&Rt(ne.start+ne.count-1,M.width,4)===ye?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++Pe,Re[Pe]=ne)}Re.length=Pe+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,ae=Re.length;N<ae;N++){let ne=Re[N],Ee=Math.floor(ne.start/4),ye=Math.ceil(ne.count/4),Te=Ee%M.width,Je=Math.floor(Ee/M.width),pt=ye,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(n.TEXTURE_2D,0,Te,Je,pt,_e,K,xe,M.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function xi(P,M,K){let xe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(xe=n.TEXTURE_3D);let ce=Wt(P,M),Re=M.source;t.bindTexture(xe,P.__webglTexture,n.TEXTURE0+K);let Pe=i.get(Re);if(Re.version!==Pe.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let _e=mt.getPrimaries(mt.workingColorSpace),je=M.colorSpace===$n?null:mt.getPrimaries(M.colorSpace),vt=M.colorSpace===$n||_e===je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let se=E(M.image,!1,r.maxTextureSize);se=we(M,se);let Ce=o.convert(M.format,M.colorSpace),N=o.convert(M.type),ae=C(M.internalFormat,Ce,N,M.normalized,M.colorSpace,M.isVideoTexture);Vt(xe,M);let ne,Ee=M.mipmaps,ye=M.isVideoTexture!==!0,Te=Pe.__version===void 0||ce===!0,Je=Re.dataReady,pt=w(M,se);if(M.isDepthTexture)ae=x(M.format===Nn,M.type),Te&&(ye?t.texStorage2D(n.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ae,se.width,se.height,0,Ce,N,null));else if(M.isDataTexture)if(Ee.length>0){ye&&Te&&t.texStorage2D(n.TEXTURE_2D,pt,ae,Ee[0].width,Ee[0].height);for(let _e=0,je=Ee.length;_e<je;_e++)ne=Ee[_e],ye?Je&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ne.width,ne.height,Ce,N,ne.data):t.texImage2D(n.TEXTURE_2D,_e,ae,ne.width,ne.height,0,Ce,N,ne.data);M.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(n.TEXTURE_2D,pt,ae,se.width,se.height),Je&&Ei(M,se,Ce,N)):t.texImage2D(n.TEXTURE_2D,0,ae,se.width,se.height,0,Ce,N,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,ae,Ee[0].width,Ee[0].height,se.depth);for(let _e=0,je=Ee.length;_e<je;_e++)if(ne=Ee[_e],M.format!==ln)if(Ce!==null)if(ye){if(Je)if(M.layerUpdates.size>0){let vt=_u(ne.width,ne.height,M.format,M.type);for(let Ne of M.layerUpdates){let st=ne.data.subarray(Ne*vt/ne.data.BYTES_PER_ELEMENT,(Ne+1)*vt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,Ne,ne.width,ne.height,1,Ce,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,se.depth,Ce,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,ae,ne.width,ne.height,se.depth,0,ne.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,se.depth,Ce,N,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,ae,ne.width,ne.height,se.depth,0,Ce,N,ne.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(n.TEXTURE_2D,pt,ae,Ee[0].width,Ee[0].height);for(let _e=0,je=Ee.length;_e<je;_e++)ne=Ee[_e],M.format!==ln?Ce!==null?ye?Je&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,ne.width,ne.height,Ce,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,ae,ne.width,ne.height,0,ne.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Je&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ne.width,ne.height,Ce,N,ne.data):t.texImage2D(n.TEXTURE_2D,_e,ae,ne.width,ne.height,0,Ce,N,ne.data)}else if(M.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,ae,se.width,se.height,se.depth),Je)if(M.layerUpdates.size>0){let _e=_u(se.width,se.height,M.format,M.type);for(let je of M.layerUpdates){let vt=se.data.subarray(je*_e/se.data.BYTES_PER_ELEMENT,(je+1)*_e/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,je,se.width,se.height,1,Ce,N,vt)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ce,N,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,Ce,N,se.data);else if(M.isData3DTexture)ye?(Te&&t.texStorage3D(n.TEXTURE_3D,pt,ae,se.width,se.height,se.depth),Je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ce,N,se.data)):t.texImage3D(n.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,Ce,N,se.data);else if(M.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(n.TEXTURE_2D,pt,ae,se.width,se.height);else{let _e=se.width,je=se.height;for(let vt=0;vt<pt;vt++)t.texImage2D(n.TEXTURE_2D,vt,ae,_e,je,0,Ce,N,null),_e>>=1,je>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let _e=n.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),se.parentNode!==_e){_e.appendChild(se),p.add(M),_e.onpaint=je=>{let vt=je.changedElements;for(let Ne of p)vt.includes(Ne.image)&&(Ne.needsUpdate=!0)},_e.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let vt=n.RGBA,Ne=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,vt,Ne,st,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ye&&Te){let _e=Ye(Ee[0]);t.texStorage2D(n.TEXTURE_2D,pt,ae,_e.width,_e.height)}for(let _e=0,je=Ee.length;_e<je;_e++)ne=Ee[_e],ye?Je&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Ce,N,ne):t.texImage2D(n.TEXTURE_2D,_e,ae,Ce,N,ne);M.generateMipmaps=!1}else if(ye){if(Te){let _e=Ye(se);t.texStorage2D(n.TEXTURE_2D,pt,ae,_e.width,_e.height)}Je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,N,se)}else t.texImage2D(n.TEXTURE_2D,0,ae,Ce,N,se);D(M)&&M.mipmapsAutoUpdate===!0&&A(xe),Pe.__version=Re.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function rn(P,M,K){if(M.image.length!==6)return;let xe=Wt(P,M),ce=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);let Re=i.get(ce);if(ce.version!==Re.__version||xe===!0){t.activeTexture(n.TEXTURE0+K);let Pe=mt.getPrimaries(mt.workingColorSpace),oe=M.colorSpace===$n?null:mt.getPrimaries(M.colorSpace),se=M.colorSpace===$n||Pe===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,ae=[];for(let Ne=0;Ne<6;Ne++)!Ce&&!N?ae[Ne]=E(M.image[Ne],!0,r.maxCubemapSize):ae[Ne]=N?M.image[Ne].image:M.image[Ne],ae[Ne]=we(M,ae[Ne]);let ne=ae[0],Ee=o.convert(M.format,M.colorSpace),ye=o.convert(M.type),Te=C(M.internalFormat,Ee,ye,M.normalized,M.colorSpace),Je=M.isVideoTexture!==!0,pt=Re.__version===void 0||xe===!0,_e=ce.dataReady,je=w(M,ne);Vt(n.TEXTURE_CUBE_MAP,M);let vt;if(M.isDepthTexture){if(Te=x(M.format===Nn,M.type),pt)if(Je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,ne.width,ne.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,ne.width,ne.height,0,Ee,ye,null)}else if(Ce){Je&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,Te,ne.width,ne.height);for(let Ne=0;Ne<6;Ne++){vt=ae[Ne].mipmaps;for(let st=0;st<vt.length;st++){let Ri=vt[st];M.format!==ln?Ee!==null?Je?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st,0,0,Ri.width,Ri.height,Ee,Ri.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st,Te,Ri.width,Ri.height,0,Ri.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st,0,0,Ri.width,Ri.height,Ee,ye,Ri.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st,Te,Ri.width,Ri.height,0,Ee,ye,Ri.data)}}}else{if(vt=M.mipmaps,Je&&pt){vt.length>0&&je++;let Ne=Ye(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,Te,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(N){Je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ae[Ne].width,ae[Ne].height,Ee,ye,ae[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,ae[Ne].width,ae[Ne].height,0,Ee,ye,ae[Ne].data);for(let st=0;st<vt.length;st++){let hi=vt[st].image[Ne].image;Je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st+1,0,0,hi.width,hi.height,Ee,ye,hi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st+1,Te,hi.width,hi.height,0,Ee,ye,hi.data)}}else{Je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ee,ye,ae[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,Ee,ye,ae[Ne]);for(let st=0;st<vt.length;st++){let Ri=vt[st];Je?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st+1,0,0,Ee,ye,Ri.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,st+1,Te,Ee,ye,Ri.image[Ne])}}}D(M)&&M.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),Re.__version=ce.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ri(P,M,K,xe,ce,Re){let Pe=o.convert(K.format,K.colorSpace),oe=o.convert(K.type),se=C(K.internalFormat,Pe,oe,K.normalized,K.colorSpace),Ce=i.get(M),N=i.get(K);if(N.__renderTarget=M,!Ce.__hasExternalTextures){let ae=Math.max(1,M.width>>Re),ne=Math.max(1,M.height>>Re);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Re,se,ae,ne,M.depth,0,Pe,oe,null):t.texImage2D(ce,Re,se,ae,ne,0,Pe,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),me(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ce,N.__webglTexture,0,ue(M)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,ce,N.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gn(P,M,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let xe=M.depthTexture,ce=xe&&xe.isDepthTexture?xe.type:null,Re=x(M.stencilBuffer,ce),Pe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue(M),Re,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue(M),Re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Re,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,P)}else{let xe=M.textures;for(let ce=0;ce<xe.length;ce++){let Re=xe[ce],Pe=o.convert(Re.format,Re.colorSpace),oe=o.convert(Re.type),se=C(Re.internalFormat,Pe,oe,Re.normalized,Re.colorSpace);me(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue(M),se,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue(M),se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(P,M,K){let xe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(M.depthTexture);ce.__renderTarget=M;let Re=xe?M.depthTexture.image[0]:M.depthTexture.image;(!ce.__webglTexture||Re.width!==M.width||Re.height!==M.height)&&(Re.width=M.width,Re.height=M.height,M.depthTexture.needsUpdate=!0),xe?Fe(M.depthTexture,0):De(M.depthTexture,0);let Pe=ce.__webglTexture,oe=ue(M),se=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Ce=M.depthTexture.format===Nn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===An)me(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,se,Pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,se,Pe,0);else if(M.depthTexture.format===Nn)me(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,se,Pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,se,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(P){let M=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let xe=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),xe){let ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,xe.removeEventListener("dispose",ce)};xe.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=xe}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let xe=0;xe<6;xe++)Ut(M.__webglFramebuffer[xe],P,xe);else P.texture.mipmaps.length>0?Ut(M.__webglFramebuffer[0],P,0):Ut(M.__webglFramebuffer,P,0);else if(K){M.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[xe]),M.__webglDepthbuffer[xe]===void 0)M.__webglDepthbuffer[xe]=n.createRenderbuffer(),gn(M.__webglDepthbuffer[xe],P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=M.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Re)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),gn(M.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tn(P,M,K){let xe=i.get(P);M!==void 0&&ri(xe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&En(P)}function xn(P){let M=P.texture,K=i.get(P),xe=i.get(M);P.addEventListener("dispose",Y),z(P);let ce=P.textures,Re=P.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=M.version,s.memory.textures++),Re){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let se=0;se<M.mipmaps.length;se++)K.__webglFramebuffer[oe][se]=n.createFramebuffer()}else K.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)K.__webglFramebuffer[oe]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let oe=0,se=ce.length;oe<se;oe++){let Ce=i.get(ce[oe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),s.memory.textures++)}if(P.samples>0&&me(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<ce.length;oe++){let se=ce[oe];K.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let Ce=o.convert(se.format,se.colorSpace),N=o.convert(se.type),ae=C(se.internalFormat,Ce,N,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),ne=ue(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ae,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),gn(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)ri(K.__webglFramebuffer[oe][se],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,se);else ri(K.__webglFramebuffer[oe],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);D(M)?A(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let oe=0,se=ce.length;oe<se;oe++){let Ce=ce[oe],N=i.get(Ce),ae=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,N.__webglTexture),Vt(ae,Ce),ri(K.__webglFramebuffer,P,Ce,n.COLOR_ATTACHMENT0+oe,ae,0),D(Ce)&&A(ae)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,xe.__webglTexture),Vt(oe,M),M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)ri(K.__webglFramebuffer[se],P,M,n.COLOR_ATTACHMENT0,oe,se);else ri(K.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,oe,0);D(M)?A(oe):M.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&En(P)}function k(P){let M=P.textures;for(let K=0,xe=M.length;K<xe;K++){let ce=M[K];if(D(ce)&&ce.mipmapsAutoUpdate===!0){let Re=I(P),Pe=i.get(ce).__webglTexture;t.bindTexture(Re,Pe),A(Re),t.unbindTexture()}}}let Ti=[];function Bt(P){if(P.samples>0){if(me(P)===!1){let M=P.textures,K=P.width,xe=P.height,ce=n.COLOR_BUFFER_BIT,Re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(P),oe=M.length>1;if(oe)for(let Ce=0;Ce<M.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let N=i.get(M[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,K,xe,0,0,K,xe,ce,n.NEAREST),l===!0&&(Ti.length=0,Ti.push(n.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ti.push(Re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ti))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ce=0;Ce<M.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let N=i.get(M[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ue(P){return Math.min(r.maxSamples,P.samples)}function me(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ci(P){let M=s.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function we(P,M){let K=P.colorSpace,xe=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==yo&&K!==$n&&(mt.getTransfer(K)===Nt?(xe!==ln||ce!==Ai)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",K)),M}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=V,this.getTextureUnits=pe,this.setTextureUnits=ze,this.setTexture2D=De,this.setTexture2DArray=Ve,this.setTexture3D=Qe,this.setTextureCube=Fe,this.rebindTextures=Tn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=ri,this.useMultisampledRTT=me,this.dispose=te}function t0(n,e){function t(i,r=$n){let o,s=mt.getTransfer(r);if(i===Ai)return n.UNSIGNED_BYTE;if(i===Zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zl)return n.BYTE;if(i===Gl)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===Yo)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===Vl)return n.ALPHA;if(i===Wl)return n.RGB;if(i===ln)return n.RGBA;if(i===An)return n.DEPTH_COMPONENT;if(i===Nn)return n.DEPTH_STENCIL;if(i===$o)return n.RED;if(i===Jo)return n.RED_INTEGER;if(i===Un)return n.RG;if(i===Qo)return n.RG_INTEGER;if(i===jo)return n.RGBA_INTEGER;if(i===es||i===ts||i===is||i===ns)if(s===Nt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===es)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ts)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===is)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ns)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===es)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ts)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===is)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ns)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ma||i===ga||i===xa||i===_a)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ma)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ga)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_a)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===va||i===Ma||i===Sa||i===ya||i===ba||i===Mo||i===Ea)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===va||i===Ma)return s===Nt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Sa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ya)return o.COMPRESSED_R11_EAC;if(i===ba)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return o.COMPRESSED_RG11_EAC;if(i===Ea)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ta||i===wa||i===Aa||i===Ra||i===Ca||i===Pa||i===La||i===Da||i===Ia||i===Na||i===Ua||i===Fa||i===Oa||i===Ba)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ta)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Aa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ra)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ca)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===La)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Da)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ia)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Na)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ua)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oa)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ba)return s===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===za||i===Ga||i===ka)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===za)return s===Nt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ka)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ha||i===Va||i===So||i===Wa)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ha)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Va)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new ur(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var oh=class extends Ki{constructor(e,t){super();let i=this,r=null,o=1,s=null,a="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,_=null,T=typeof XRWebGLBinding<"u",m=new rh,d={},E=t.getContextAttributes(),D=null,A=null,I=[],C=[],x=new le,w=null,z=null,U=new Ui;U.viewport=new qt;let H=new Ui;H.viewport=new qt;let Y=[U,H],ee=new Jc,F=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let De=I[re];return De===void 0&&(De=new ps,I[re]=De),De.getTargetRaySpace()},this.getControllerGrip=function(re){let De=I[re];return De===void 0&&(De=new ps,I[re]=De),De.getGripSpace()},this.getHand=function(re){let De=I[re];return De===void 0&&(De=new ps,I[re]=De),De.getHandSpace()};function Q(re){let De=C.indexOf(re.inputSource);if(De===-1)return;let Ve=I[De];Ve!==void 0&&(Ve.update(re.inputSource,re.frame,c||s),Ve.dispatchEvent({type:re.type,data:re.inputSource}))}function $(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",G);for(let re=0;re<I.length;re++){let De=C[re];De!==null&&(C[re]=null,I[re].disconnect(De))}F=null,te=null,m.reset();for(let re in d)delete d[re];if(e.setRenderTarget(D),f=null,u=null,p=null,r=null,A=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),z!==null){let re=z.camera;re.fov=z.fov,re.zoom=z.zoom,re.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){o=re,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(D=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",$),r.addEventListener("inputsourceschange",G),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,Qe=null,Fe=null;E.depth&&(Fe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=E.stencil?Nn:An,Qe=E.stencil?or:Yi);let xt={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:o};p=this.getBinding(),u=p.createProjectionLayer(xt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new pi(u.textureWidth,u.textureHeight,{format:ln,type:Ai,depthTexture:new zn(u.textureWidth,u.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ve={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,Ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new pi(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(re){for(let De=0;De<re.removed.length;De++){let Ve=re.removed[De],Qe=C.indexOf(Ve);Qe>=0&&(C[Qe]=null,I[Qe].disconnect(Ve))}for(let De=0;De<re.added.length;De++){let Ve=re.added[De],Qe=C.indexOf(Ve);if(Qe===-1){for(let xt=0;xt<I.length;xt++)if(xt>=C.length){C.push(Ve),Qe=xt;break}else if(C[xt]===null){C[xt]=Ve,Qe=xt;break}if(Qe===-1)break}let Fe=I[Qe];Fe&&Fe.connect(Ve)}}function j(re,De){De===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(De.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let De=re.near,Ve=re.far;m.texture!==null&&(m.depthNear>0&&(De=m.depthNear),m.depthFar>0&&(Ve=m.depthFar)),ee.near=H.near=U.near=De,ee.far=H.far=U.far=Ve,(F!==ee.near||te!==ee.far)&&(r.updateRenderState({depthNear:ee.near,depthFar:ee.far}),F=ee.near,te=ee.far),ee.layers.mask=re.layers.mask|6,U.layers.mask=ee.layers.mask&-5,H.layers.mask=ee.layers.mask&-3;let Qe=re.parent,Fe=ee.cameras;j(ee,Qe);for(let xt=0;xt<Fe.length;xt++)j(Fe[xt],Qe);ee.projectionMatrix.copy(U.projectionMatrix),ee.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&re.isPerspectiveCamera&&(z={camera:re,fov:re.fov,zoom:re.zoom}),V(re,ee,Qe)};function V(re,De,Ve){Ve===null?re.matrix.copy(De.matrixWorld):(re.matrix.copy(Ve.matrixWorld),re.matrix.invert(),re.matrix.multiply(De.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(De.projectionMatrix),re.projectionMatrixInverse.copy(De.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=To*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ee)},this.getCameraTexture=function(re){return d[re]};let pe=null;function ze(re,De){if(h=De.getViewerPose(c||s),_=De,h!==null){let Ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let Qe=!1;Ve.length!==ee.cameras.length&&(ee.cameras.length=0,Qe=!0);for(let ot=0;ot<Ve.length;ot++){let Vt=Ve[ot],Wt=null;if(f!==null)Wt=f.getViewport(Vt);else{let Ei=p.getViewSubImage(u,Vt);Wt=Ei.viewport,ot===0&&(e.setRenderTargetTextures(A,Ei.colorTexture,Ei.depthStencilTexture),e.setRenderTarget(A))}let Rt=Y[ot];Rt===void 0&&(Rt=new Ui,Rt.layers.enable(ot),Rt.viewport=new qt,Y[ot]=Rt),Rt.matrix.fromArray(Vt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Vt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),ot===0&&(ee.matrix.copy(Rt.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),Qe===!0&&ee.cameras.push(Rt)}let Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){p=i.getBinding();let ot=p.getDepthInformation(Ve[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,r.renderState)}if(Fe&&Fe.includes("camera-access")&&T){e.state.unbindTexture(),p=i.getBinding();for(let ot=0;ot<Ve.length;ot++){let Vt=Ve[ot].camera;if(Vt){let Wt=d[Vt];Wt||(Wt=new Is,d[Vt]=Wt);let Rt=p.getCameraImage(Vt);Wt.sourceTexture=Rt}}}}for(let Ve=0;Ve<I.length;Ve++){let Qe=C[Ve],Fe=I[Ve];Qe!==null&&Fe!==void 0&&Fe.update(Qe,De,c||s)}pe&&pe(re,De),De.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:De}),_=null}let Oe=new Qc;Oe.setAnimationLoop(ze),this.setAnimationLoop=function(re){pe=re},this.dispose=function(){}}};var mv=new lt,i0=new tt;i0.set(-1,0,0,0,1,0,0,0,1);function n0(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Wc(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,E,D,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(m,d):d.isMeshLambertMaterial?(o(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(m,d),p(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(m,d),u(m,d),d.isMeshPhysicalMaterial&&f(m,d,A)):d.isMeshMatcapMaterial?(o(m,d),_(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),T(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,E,D):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===gi&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===gi&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),D=E.envMap,A=E.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(A)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(i0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,D){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=D*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,E){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gi&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function T(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function r0(n,e,t,i){let r={},o={};function s(E,D){let A=D.program;i.uniformBlockBinding(E,A,r[E.id])}function a(E,D){let A=r[E.id];A===void 0&&(_(E),A=l(E),r[E.id]=A,E.addEventListener("dispose",m));let I=D.program;i.updateUBOMapping(E,I);let C=e.render.frame;o[E.id]!==C&&(c(E),o[E.id]=C)}function l(E){let D=n.createBuffer(),A=E.__size,I=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,A,I),n.bindBuffer(n.UNIFORM_BUFFER,null),D}function c(E){let D=r[E.id],A=E.uniforms,I=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let C=0,x=A.length;C<x;C++){let w=A[C];if(Array.isArray(w))for(let z=0,U=w.length;z<U;z++)h(w[z],C,z,I);else h(w,C,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,D,A,I){if(u(E,D,A,I)===!0){let C=E.__offset,x=E.value;if(Array.isArray(x)){let w=0;for(let z=0;z<x.length;z++){let U=x[z],H=T(U,!0);p(U,E.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}function p(E,D,A){typeof E=="number"||typeof E=="boolean"?D[A]=E:E.isMatrix3?(D[A]=E.elements[0],D[A+1]=E.elements[1],D[A+2]=E.elements[2],D[A+3]=0,D[A+4]=E.elements[3],D[A+5]=E.elements[4],D[A+6]=E.elements[5],D[A+7]=0,D[A+8]=E.elements[6],D[A+9]=E.elements[7],D[A+10]=E.elements[8],D[A+11]=0):ArrayBuffer.isView(E)?D.set(E.subarray(0,D.length-A),A):E.toArray(D,A)}function u(E,D,A,I){let C=E.value,x=D+"_"+A;if(Array.isArray(C)){I[x]===void 0&&(I[x]=[]);let w=I[x],z=!1;for(let U=0;U<C.length;U++)f(C[U],w,U)===!0&&(z=!0);return z}return f(C,I,x)}function f(E,D,A){if(D[A]===void 0)return typeof E=="number"||typeof E=="boolean"?D[A]=E:ArrayBuffer.isView(E)?D[A]=E.slice():D[A]=E.clone(),!0;{let I=D[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return D[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(I.equals(E)===!1)return I.copy(E),!0}}return!1}function _(E){let D=E.uniforms,A=0,I=16;for(let x=0,w=D.length;x<w;x++){let z=Array.isArray(D[x])?D[x]:[D[x]];for(let U=0,H=z.length;U<H;U++){let Y=z[U],ee=Array.isArray(Y.value)?Y.value:[Y.value],F=Array.isArray(D[x])||Array.isArray(Y.value),te=A;for(let $=0,G=ee.length;$<G;$++){let j=ee[$],V=T(j,F),pe=A%I,ze=pe%V.boundary,Oe=pe+ze;A+=ze,Oe!==0&&I-Oe<V.storage&&(A+=I-Oe),$===0&&(te=A),A+=V.storage}let Q=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new Q((A-te)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=te}}let C=A%I;return C>0&&(A+=I-C),E.__size=A,E.__cache={},this}function T(E,D){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",E),D===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(E){let D=E.target;D.removeEventListener("dispose",m),n.deleteBuffer(r[D.id]),delete r[D.id],delete o[D.id]}function d(){for(let E in r)n.deleteBuffer(r[E]);r={},o={}}return{bind:s,update:a,dispose:d}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sr=null;function o0(){return Sr===null&&(Sr=new Rs(gv,16,16,Un,di),Sr.name="DFG_LUT",Sr.minFilter=Li,Sr.magFilter=Li,Sr.wrapS=wn,Sr.wrapT=wn,Sr.generateMipmaps=!1,Sr.needsUpdate=!0),Sr}var vl=class{constructor(e={}){let{canvas:t=Lf(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ai}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=s;let T=f,m=new Set([jo,Qo,Jo]),d=new Set([Ai,Yi,wr,or,Zo,Ko]),E=new Uint32Array(4),D=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},I=null,C=null,x=[],w=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,H=!1,Y=null,ee=null,F=null,te=null;this._outputColorSpace=Zi;let Q=0,$=0,G=null,j=-1,V=null,pe=new qt,ze=new qt,Oe=null,re=new ge(0),De=0,Ve=t.width,Qe=t.height,Fe=1,xt=null,Mi=null,ot=new qt(0,0,Ve,Qe),Vt=new qt(0,0,Ve,Qe),Wt=!1,Rt=new hr,Ei=new bc,xi=!1,rn=!1,ri=new lt,gn=new b,Ut=new qt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function xn(){return G===null?Fe:1}let k=i;function Ti(S,O){return t.getContext(S,O)}let Bt,ue,me,ci,we,Ye,P,M,K,xe,ce,Re,Pe,oe,se,Ce,N,ae,ne,Ee,ye,Te,Je;try{let S={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),k===null){let O="webgl2";if(k=Ti(O,S),k===null)throw Ti(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(S){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),wt("WebGLRenderer: "+S.message),S}function pt(){Bt=new mg(k),Bt.init(),ye=new t0(k,Bt),ue=new sg(k,Bt,e,ye),me=new jg(k,Bt),ue.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),ee=k.createFramebuffer(),F=k.createFramebuffer(),te=k.createFramebuffer(),ci=new _g(k),we=new Hg,Ye=new e0(k,Bt,me,we,ue,ye,ci),P=new pg(U),M=new yd(k),Te=new rg(k,M),K=new gg(k,M,ci,Te),xe=new Mg(k,K,M,Te,ci),ae=new vg(k,ue,Ye),se=new ag(we),ce=new kg(U,P,Bt,ue,Te,se),Re=new n0(U,we),Pe=new Xg,oe=new Zg(Bt),N=new ng(U,P,me,xe,_,l),Ce=new Qg(U,xe,ue),Je=new r0(k,ci,ue,me),ne=new og(k,Bt,ci),Ee=new xg(k,Bt,ci),ci.programs=ce.programs,U.capabilities=ue,U.extensions=Bt,U.properties=we,U.renderLists=Pe,U.shadowMap=Ce,U.state=me,U.info=ci}T!==Ai&&(z=new Sg(T,t.width,t.height,a,r,o));let _e=new oh(U,k);this.xr=_e,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=Bt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Bt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(S){S!==void 0&&(Fe=S,this.setSize(Ve,Qe,!1))},this.getSize=function(S){return S.set(Ve,Qe)},this.setSize=function(S,O,J=!0){if(_e.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=S,Qe=O,t.width=Math.floor(S*Fe),t.height=Math.floor(O*Fe),J===!0&&(t.style.width=S+"px",t.style.height=O+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Ve*Fe,Qe*Fe).floor()},this.setDrawingBufferSize=function(S,O,J){Ve=S,Qe=O,Fe=J,t.width=Math.floor(S*J),t.height=Math.floor(O*J),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(T===Ai){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(pe)},this.getViewport=function(S){return S.copy(ot)},this.setViewport=function(S,O,J,Z){S.isVector4?ot.set(S.x,S.y,S.z,S.w):ot.set(S,O,J,Z),me.viewport(pe.copy(ot).multiplyScalar(xn()).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,O,J,Z){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,O,J,Z),me.scissor(ze.copy(Vt).multiplyScalar(xn()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(S){me.setScissorTest(Wt=S)},this.setOpaqueSort=function(S){xt=S},this.setTransparentSort=function(S){Mi=S},this.getClearColor=function(S){return S.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,J=!0){let Z=0;if(S){let W=!1;if(G!==null){let Se=G.texture.format;W=m.has(Se)}if(W){let Se=G.texture.type,He=d.has(Se),be=N.getClearColor(),Ie=N.getClearAlpha(),Ke=be.r,ut=be.g,Dt=be.b;He?(E[0]=Ke,E[1]=ut,E[2]=Dt,E[3]=Ie,k.clearBufferuiv(k.COLOR,0,E)):(D[0]=Ke,D[1]=ut,D[2]=Dt,D[3]=Ie,k.clearBufferiv(k.COLOR,0,D))}else Z|=k.COLOR_BUFFER_BIT}O&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Y=S},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),N.dispose(),Pe.dispose(),oe.dispose(),Ye.dispose(),we.dispose(),P.dispose(),xe.dispose(),K.dispose(),Te.dispose(),Je.dispose(),ce.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",js),_e.removeEventListener("sessionend",on),br.stop()};function je(S){S.preventDefault(),ss("WebGLRenderer: Context Lost."),H=!0}function vt(){ss("WebGLRenderer: Context Restored."),H=!1;let S=ci.autoReset,O=Ce.enabled,J=Ce.autoUpdate,Z=Ce.needsUpdate,W=Ce.type;pt(),ci.autoReset=S,Ce.enabled=O,Ce.autoUpdate=J,Ce.needsUpdate=Z,Ce.type=W}function Ne(S){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function st(S){let O=S.target;O.removeEventListener("dispose",st),Ri(O)}function Ri(S){hi(S),we.remove(S)}function hi(S){let O=we.get(S).programs;O!==void 0&&(O.forEach(function(J){ce.releaseProgram(J)}),S.isShaderMaterial&&ce.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,J,Z,W,Se){O===null&&(O=En);let He=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=Rl(S,O,J,Z,W);me.setMaterial(Z,He);let Ie=J.index,Ke=1;if(Z.wireframe===!0){if(Ie=K.getWireframeAttribute(J),Ie===void 0)return;Ke=2}let ut=J.drawRange,Dt=J.attributes.position,Xe=ut.start*Ke,Pt=(ut.start+ut.count)*Ke;Se!==null&&(Xe=Math.max(Xe,Se.start*Ke),Pt=Math.min(Pt,(Se.start+Se.count)*Ke)),Ie!==null?(Xe=Math.max(Xe,0),Pt=Math.min(Pt,Ie.count)):Dt!=null&&(Xe=Math.max(Xe,0),Pt=Math.min(Pt,Dt.count));let Si=Pt-Xe;if(Si<0||Si===1/0)return;Te.setup(W,Z,be,J,Ie);let jt,$t=ne;if(Ie!==null&&(jt=M.get(Ie),$t=Ee,$t.setIndex(jt)),W.isMesh)Z.wireframe===!0?(me.setLineWidth(Z.wireframeLinewidth*xn()),$t.setMode(k.LINES)):$t.setMode(k.TRIANGLES);else if(W.isLine){let Vi=Z.linewidth;Vi===void 0&&(Vi=1),me.setLineWidth(Vi*xn()),W.isLineSegments?$t.setMode(k.LINES):W.isLineLoop?$t.setMode(k.LINE_LOOP):$t.setMode(k.LINE_STRIP)}else W.isPoints?$t.setMode(k.POINTS):W.isSprite&&$t.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))$t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Vi=W._multiDrawStarts,qe=W._multiDrawCounts,it=W._multiDrawCount,zt=Ie?M.get(Ie).bytesPerElement:1,Wn=we.get(Z).currentProgram.getUniforms();for(let Ci=0;Ci<it;Ci++)Wn.setValue(k,"_gl_DrawID",Ci),$t.render(Vi[Ci]/zt,qe[Ci])}else if(W.isInstancedMesh)$t.renderInstances(Xe,Si,W.count);else if(J.isInstancedBufferGeometry){let Vi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,qe=Math.min(J.instanceCount,Vi);$t.renderInstances(Xe,Si,qe)}else $t.render(Xe,Si)};function Qs(S,O,J,Z){Y!==null&&S.isNodeMaterial&&Y.setObject(Z,S),xi===!0&&se.setState(S,J,!1),S.transparent===!0&&S.side===qi&&S.forceSinglePass===!1?(S.side=gi,S.needsUpdate=!0,sn(S,O,Z),S.side=Yn,S.needsUpdate=!0,sn(S,O,Z),S.side=qi):sn(S,O,Z)}this.compile=function(S,O,J=null){J===null&&(J=S),Y!==null&&Y.renderStart(S,O,J),C=oe.get(J),C.init(O),w.push(C),J.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),S!==J&&S.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),C.setupLights(),Y!==null&&Y.updateLights(C.state.lightsArray),rn=this.localClippingEnabled,xi=se.init(this.clippingPlanes,rn),xi===!0&&se.setGlobalState(this.clippingPlanes,O),Y!==null&&Ce.render(C.state.shadowsArray,J,O);let Z=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Se=W.material;if(Se)if(Array.isArray(Se))for(let He=0;He<Se.length;He++){let be=Se[He];Qs(be,J,O,W),Z.add(be)}else Qs(Se,J,O,W),Z.add(Se)}),C=w.pop(),Y!==null&&Y.renderEnd(),Z},this.compileAsync=function(S,O,J=null){let Z=this.compile(S,O,J);return new Promise(W=>{function Se(){if(Z.forEach(function(He){let Ie=we.get(He).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(He)}),Z.size===0){W(S);return}setTimeout(Se,10)}Bt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let lo=null;function zo(S){lo&&lo(S)}function js(){br.stop()}function on(){br.start()}let br=new Qc;br.setAnimationLoop(zo),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(S){lo=S,_e.setAnimationLoop(S),S===null?br.stop():br.start()},_e.addEventListener("sessionstart",js),_e.addEventListener("sessionend",on),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Y!==null&&Y.renderStart(S,O);let J=_e.enabled===!0&&_e.isPresenting===!0,Z=z!==null&&(G===null||J)&&z.begin(U,G);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(O),O=_e.getCamera()),S.isScene===!0&&S.onBeforeRender(U,S,O,G),C=oe.get(S,w.length),C.init(O),C.state.textureUnits=Ye.getTextureUnits(),w.push(C),ri.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ei.setFromArrayCamera(O):Rt.setFromProjectionMatrix(ri,tn,O.reversedDepth),rn=this.localClippingEnabled,xi=se.init(this.clippingPlanes,rn),I=Pe.get(S,x.length),I.init(),x.push(I),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let He=U.xr.getDepthSensingMesh();He!==null&&ea(He,O,-1/0,U.sortObjects)}ea(S,O,0,U.sortObjects),I.finish(),Y!==null&&Y.updateLights(C.state.lightsArray),U.sortObjects===!0&&I.sort(xt,Mi),Tn=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Tn&&N.addToRenderList(I,S),this.info.autoReset===!0&&this.info.reset(),xi===!0&&se.beginShadows();let W=C.state.shadowsArray;if(Ce.render(W,S,O),xi===!0&&se.endShadows(),(Z&&z.hasRenderPass())===!1){let He=I.opaque,be=I.transmissive;if(C.setupLights(),O.isArrayCamera){let Ie=O.cameras;if(be.length>0)for(let Ke=0,ut=Ie.length;Ke<ut;Ke++){let Dt=Ie[Ke];nr(He,be,S,Dt)}Tn&&N.render(S);for(let Ke=0,ut=Ie.length;Ke<ut;Ke++){let Dt=Ie[Ke];ir(I,S,Dt,Dt.viewport)}}else be.length>0&&nr(He,be,S,O),Tn&&N.render(S),ir(I,S,O)}G!==null&&$===0&&(Ye.updateMultisampleRenderTarget(G),Ye.updateRenderTargetMipmap(G)),Z&&z.end(U),S.isScene===!0&&S.onAfterRender(U,S,O),Te.resetDefaultState(),j=-1,V=null,w.pop(),w.length>0?(C=w[w.length-1],Ye.setTextureUnits(C.state.textureUnits),xi===!0&&se.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,Y!==null&&Y.renderEnd()};function ea(S,O,J,Z){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)C.pushLight(S),S.castShadow&&C.pushShadow(S);else if(S.isSprite){let He=O.isArrayCamera?Ei:Rt;if(!S.frustumCulled||S.intersectsFrustum(He)){Z&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ri);let be=xe.update(S),Ie=S.material;Ie.visible&&I.push(S,be,Ie,J,Ut.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let He=O.isArrayCamera?Ei:Rt;if(!S.frustumCulled||S.intersectsFrustum(He)){let be=xe.update(S),Ie=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ut.copy(be.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(ri)),Array.isArray(Ie)){let Ke=be.groups;for(let ut=0,Dt=Ke.length;ut<Dt;ut++){let Xe=Ke[ut],Pt=Ie[Xe.materialIndex];Pt&&Pt.visible&&I.push(S,be,Pt,J,Ut.z,Xe,O)}}else Ie.visible&&I.push(S,be,Ie,J,Ut.z,null,O)}}}let Se=S.children;for(let He=0,be=Se.length;He<be;He++)ea(Se[He],O,J,Z)}function ir(S,O,J,Z){let{opaque:W,transmissive:Se,transparent:He}=S;C.setupLightsView(J),xi===!0&&se.setGlobalState(U.clippingPlanes,J),Z&&me.viewport(pe.copy(Z)),W.length>0&&co(W,O,J),Se.length>0&&co(Se,O,J),He.length>0&&co(He,O,J),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function nr(S,O,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Z.id]===void 0){let Xe=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Z.id]=new pi(1,1,{generateMipmaps:!0,type:Xe?di:Ai,minFilter:In,samples:Math.max(4,ue.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Se=C.state.transmissionRenderTarget[Z.id],He=Z.viewport||pe;Se.setSize(He.z*U.transmissionResolutionScale,He.w*U.transmissionResolutionScale);let be=U.getRenderTarget(),Ie=U.getActiveCubeFace(),Ke=U.getActiveMipmapLevel();U.setRenderTarget(Se),U.getClearColor(re),De=U.getClearAlpha(),De<1&&U.setClearColor(16777215,.5),U.clear(),Tn&&N.render(J);let ut=U.toneMapping;U.toneMapping=Dn;let Dt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),C.setupLightsView(Z),xi===!0&&se.setGlobalState(U.clippingPlanes,Z),co(S,J,Z),Ye.updateMultisampleRenderTarget(Se),Ye.updateRenderTargetMipmap(Se),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Pt=0,Si=O.length;Pt<Si;Pt++){let jt=O[Pt],{object:$t,geometry:Vi,material:qe,group:it}=jt;if(qe.side===qi&&$t.layers.test(Z.layers)){let zt=qe.side;qe.side=gi,qe.needsUpdate=!0,ho($t,J,Z,Vi,qe,it),qe.side=zt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ye.updateMultisampleRenderTarget(Se),Ye.updateRenderTargetMipmap(Se))}U.setRenderTarget(be,Ie,Ke),U.setClearColor(re,De),Dt!==void 0&&(Z.viewport=Dt),U.toneMapping=ut}function co(S,O,J){let Z=O.isScene===!0?O.overrideMaterial:null;for(let W=0,Se=S.length;W<Se;W++){let He=S[W],{object:be,geometry:Ie,group:Ke}=He,ut=He.material;ut.allowOverride===!0&&Z!==null&&(ut=Z),be.layers.test(J.layers)&&ho(be,O,J,Ie,ut,Ke)}}function ho(S,O,J,Z,W,Se){Y!==null&&W.isNodeMaterial&&Y.setObject(S,W),S.onBeforeRender(U,O,J,Z,W,Se),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(U,O,J,Z,S,Se),W.transparent===!0&&W.side===qi&&W.forceSinglePass===!1?(W.side=gi,W.needsUpdate=!0,U.renderBufferDirect(J,O,Z,W,S,Se),W.side=Yn,W.needsUpdate=!0,U.renderBufferDirect(J,O,Z,W,S,Se),W.side=qi):U.renderBufferDirect(J,O,Z,W,S,Se),S.onAfterRender(U,O,J,Z,W,Se)}function wl(S){let O=0;for(let J of S)J.texture!==null&&O++;return O}function sn(S,O,J){O.isScene!==!0&&(O=En);let Z=we.get(S),W=C.state.lights,Se=C.state.shadowsArray,He=W.state.version,be=ce.getParameters(S,W.state,Se,O,J,C.state.lightProbeGridArray),Ie=ce.getProgramCacheKey(be),Ke=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=P.get(S.envMap||Z.environment,ut),Z.envMapRotation=Z.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ke===void 0&&(S.addEventListener("dispose",st),Ke=new Map,Z.programs=Ke,Z.programVariants=new Map);let Dt=Ke.get(Ie);if(Dt!==void 0){if(Z.currentProgram===Dt&&Z.lightsStateVersion===He)return uo(S,be),Dt}else be.uniforms=ce.getUniforms(S),Y!==null&&S.isNodeMaterial&&Y.build(S,J,be),S.onBeforeCompile(be,U),Dt=ce.acquireProgram(be,Ie),Ke.set(Ie,Dt),Z.uniforms=be.uniforms;let Xe=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Xe.clippingPlanes=se.uniform),uo(S,be),Z.needsLights=bh(S),Z.lightsStateVersion=He,Z.needsLights&&(Xe.ambientLightColor.value=W.state.ambient,Xe.lightProbe.value=W.state.probe,Xe.sunLights.value=W.state.sun,Xe.sunLightShadows.value=W.state.sunShadow,Xe.directionalLights.value=W.state.directional,Xe.directionalLightShadows.value=W.state.directionalShadow,Xe.spotLights.value=W.state.spot,Xe.spotLightShadows.value=W.state.spotShadow,Xe.rectAreaLights.value=W.state.rectArea,Xe.ltc_1.value=W.state.rectAreaLTC1,Xe.ltc_2.value=W.state.rectAreaLTC2,Xe.pointLights.value=W.state.point,Xe.pointLightShadows.value=W.state.pointShadow,Xe.hemisphereLights.value=W.state.hemi,Xe.sunShadowMatrix.value=W.state.sunShadowMatrix,Xe.sunShadowCascade.value=W.state.sunShadowCascade,Xe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xe.spotLightMatrix.value=W.state.spotLightMatrix,Xe.spotLightMap.value=W.state.spotLightMap,Xe.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.numLightProbeGrids=wl(C.state.lightProbeGridArray),Z.currentProgram=Dt,Z.uniformsList=null,Dt}function Er(S,O,J,Z,W){let Se=we.get(S),He=Se.currentProgram.id+","+Z+","+W,be=Se.programVariants.get(He);return be===void 0?(be=sn(S,O,J),Se.programVariants.set(He,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=W),be}function Al(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=ro.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function uo(S,O){let J=we.get(S);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Rl(S,O,J,Z,W){O.isScene!==!0&&(O=En),Ye.resetTextureUnits();let Se=O.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,be=G===null?U.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:mt.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=P.get(Z.envMap||He,Ie),ut=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Dt=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!J.morphAttributes.position,Pt=!!J.morphAttributes.normal,Si=!!J.morphAttributes.color,jt=Dn;Z.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(jt=U.toneMapping);let $t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Vi=$t!==void 0?$t.length:0,qe=we.get(Z),it=C.state.lights;if(xi===!0&&(rn===!0||S!==V)){let oi=S===V&&Z.id===j;se.setState(Z,S,oi)}let zt=!1,Wn=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==it.state.version||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==Ke||Z.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==se.numPlanes||qe.numIntersection!==se.numIntersection)||qe.vertexAlphas!==ut||qe.vertexTangents!==Dt||qe.morphTargets!==Xe||qe.morphNormals!==Pt||qe.morphColors!==Si||qe.morphTargetsCount!==Vi||qe.numLightProbeGrids!==wl(C.state.lightProbeGridArray)?zt=!0:(qe.outputColorSpace!==be||qe.toneMapping!==jt)&&(Wn=!0):(zt=!0,qe.__version=Z.version);let Ci=qe.currentProgram;(zt===!0||Wn===!0)&&(Ci=Wn===!0?Er(Z,O,W,be,jt):sn(Z,O,W),Y&&Z.isNodeMaterial&&Y.onUpdateProgram(Z,Ci,qe));let fo=!1,mr=!1,gr=!1,Ft=Ci.getUniforms(),Oi=qe.uniforms;if(me.useProgram(Ci.program)&&(fo=!0,mr=!0,gr=!0),Z.id!==j&&(j=Z.id,mr=!0),fo||V!==S){me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ft.setValue(k,"projectionMatrix",S.projectionMatrix),Ft.setValue(k,"viewMatrix",S.matrixWorldInverse);let wi=Ft.map.cameraPosition;wi!==void 0&&wi.setValue(k,gn.setFromMatrixPosition(S.matrixWorld)),ue.logarithmicDepthBuffer&&Ft.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ft.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),V!==S&&(V=S,mr=!0,gr=!0)}if(qe.needsLights&&(it.state.sunShadowMap.length>0&&Ft.setValue(k,"sunShadowMap",it.state.sunShadowMap,Ye),it.state.directionalShadowMap.length>0&&Ft.setValue(k,"directionalShadowMap",it.state.directionalShadowMap,Ye),it.state.spotShadowMap.length>0&&Ft.setValue(k,"spotShadowMap",it.state.spotShadowMap,Ye),it.state.pointShadowMap.length>0&&Ft.setValue(k,"pointShadowMap",it.state.pointShadowMap,Ye)),W.isSkinnedMesh){Ft.setOptional(k,W,"bindMatrix"),Ft.setOptional(k,W,"bindMatrixInverse");let oi=W.skeleton;oi&&(oi.boneTexture===null&&oi.computeBoneTexture(),Ft.setValue(k,"boneTexture",oi.boneTexture,Ye))}W.isBatchedMesh&&(Ft.setOptional(k,W,"batchingTexture"),Ft.setValue(k,"batchingTexture",W._matricesTexture,Ye),Ft.setOptional(k,W,"batchingIdTexture"),Ft.setValue(k,"batchingIdTexture",W._indirectTexture,Ye),Ft.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&Ft.setValue(k,"batchingColorTexture",W._colorsTexture,Ye));let Ln=J.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ae.update(W,J,Ci),(mr||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,Ft.setValue(k,"receiveShadow",W.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(Oi.envMapIntensity.value=O.environmentIntensity),Oi.dfgLUT!==void 0&&(Oi.dfgLUT.value=o0()),mr){if(Ft.setValue(k,"toneMappingExposure",U.toneMappingExposure),qe.needsLights&&yh(Oi,gr),Se&&Z.fog===!0&&Re.refreshFogUniforms(Oi,Se),Re.refreshMaterialUniforms(Oi,Z,Fe,Qe,C.state.transmissionRenderTarget[S.id]),qe.needsLights&&qe.numLightProbeGrids>0){let oi=A,wi=0;for(let rr of C.state.lightProbeGridArray)rr.texture!==null&&(oi.textures[wi]=rr.texture,oi.min[wi]=rr.boundingBox.min,oi.max[wi]=rr.boundingBox.max,oi.resolution[wi]=rr.resolution,wi++);for(let rr in oi)oi[rr].length=wi;Oi.probesSH.value=oi.textures,Oi.probesMin.value=oi.min,Oi.probesMax.value=oi.max,Oi.probesResolution.value=oi.resolution}ro.upload(k,Al(qe),Oi,Ye)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ro.upload(k,Al(qe),Oi,Ye),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ft.setValue(k,"center",W.center),Ft.setValue(k,"modelViewMatrix",W.modelViewMatrix),Ft.setValue(k,"normalMatrix",W.normalMatrix),Ft.setValue(k,"modelMatrix",W.matrixWorld),Z.uniformsGroups!==void 0){let oi=Z.uniformsGroups;for(let wi=0,rr=oi.length;wi<rr;wi++){let ta=oi[wi];Je.update(ta,Ci),Je.bind(ta,Ci)}}return Ci}function yh(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function bh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(S,O,J){let Z=we.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=O,we.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let J=we.get(S);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,J=0){G=S,Q=O,$=J;let Z=null,W=!1,Se=!1;if(S){let be=we.get(S);if(be.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),pe.copy(S.viewport),ze.copy(S.scissor),Oe=S.scissorTest,me.viewport(pe),me.scissor(ze),me.setScissorTest(Oe),j=-1;return}else if(be.__webglFramebuffer===void 0)Ye.setupRenderTarget(S);else if(be.__hasExternalTextures)Ye.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ut=S.depthTexture;if(be.__boundDepthTexture!==ut){if(ut!==null&&we.has(ut)&&(S.width!==ut.image.width||S.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(S)}}let Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=!0);let Ke=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ke[O])?Z=Ke[O][J]:Z=Ke[O],W=!0):S.samples>0&&Ye.useMultisampledRTT(S)===!1?Z=we.get(S).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[J]:Z=Ke,pe.copy(S.viewport),ze.copy(S.scissor),Oe=S.scissorTest}else pe.copy(ot).multiplyScalar(Fe).floor(),ze.copy(Vt).multiplyScalar(Fe).floor(),Oe=Wt;if(J!==0&&(Z=ee),me.bindFramebuffer(k.FRAMEBUFFER,Z)&&me.drawBuffers(S,Z),me.viewport(pe),me.scissor(ze),me.setScissorTest(Oe),W){let be=we.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,J)}else if(Se){let be=O;for(let Ie=0;Ie<S.textures.length;Ie++){let Ke=we.get(S.textures[Ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ie,Ke.__webglTexture,J,be)}}else if(S!==null&&J!==0){let be=we.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,J)}j=-1};function Cl(S){let O=we.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=ue.textureFormatReadable(S.format),O.__typeReadable=ue.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,J,Z,W,Se,He,be=0){if(!(S&&S.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Ie=Ie[He],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){me.bindFramebuffer(k.FRAMEBUFFER,Ie);try{let Ke=S.textures[be],ut=Ke.format,Dt=Ke.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let Xe=Cl(Ke);if(Xe.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Z&&J>=0&&J<=S.height-W&&k.readPixels(O,J,Z,W,ye.convert(ut),ye.convert(Dt),Se)}finally{let Ke=G!==null?we.get(G).__webglFramebuffer:null;me.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(S,O,J,Z,W,Se,He,be=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Ie=Ie[He],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(O>=0&&O<=S.width-Z&&J>=0&&J<=S.height-W){me.bindFramebuffer(k.FRAMEBUFFER,Ie);let Ke=S.textures[be],ut=Ke.format,Dt=Ke.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let Xe=Cl(Ke);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Pt),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(O,J,Z,W,ye.convert(ut),ye.convert(Dt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Si=G!==null?we.get(G).__webglFramebuffer:null;me.bindFramebuffer(k.FRAMEBUFFER,Si);let jt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await If(k,jt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Pt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Pt),k.deleteSync(jt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,J=0){let Z=Math.pow(2,-J),W=Math.floor(S.image.width*Z),Se=Math.floor(S.image.height*Z),He=O!==null?O.x:0,be=O!==null?O.y:0;Ye.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,He,be,W,Se),me.unbindTexture()},this.copyTextureToTexture=function(S,O,J=null,Z=null,W=0,Se=0){let He,be,Ie,Ke,ut,Dt,Xe,Pt,Si,jt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(J!==null)He=J.max.x-J.min.x,be=J.max.y-J.min.y,Ie=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,ut=J.min.y,Dt=J.isBox3?J.min.z:0;else{let Ft=Math.pow(2,-W);He=Math.floor(jt.width*Ft),be=Math.floor(jt.height*Ft),S.isDataArrayTexture?Ie=jt.depth:S.isData3DTexture?Ie=Math.floor(jt.depth*Ft):Ie=1,Ke=0,ut=0,Dt=0}Z!==null?(Xe=Z.x,Pt=Z.y,Si=Z.z):(Xe=0,Pt=0,Si=0);let $t=ye.convert(O.format),Vi=ye.convert(O.type),qe;O.isData3DTexture?(Ye.setTexture3D(O,0),qe=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ye.setTexture2DArray(O,0),qe=k.TEXTURE_2D_ARRAY):(Ye.setTexture2D(O,0),qe=k.TEXTURE_2D),me.activeTexture(k.TEXTURE0),me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let it=me.getParameter(k.UNPACK_ROW_LENGTH),zt=me.getParameter(k.UNPACK_IMAGE_HEIGHT),Wn=me.getParameter(k.UNPACK_SKIP_PIXELS),Ci=me.getParameter(k.UNPACK_SKIP_ROWS),fo=me.getParameter(k.UNPACK_SKIP_IMAGES);me.pixelStorei(k.UNPACK_ROW_LENGTH,jt.width),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,jt.height),me.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),me.pixelStorei(k.UNPACK_SKIP_ROWS,ut),me.pixelStorei(k.UNPACK_SKIP_IMAGES,Dt);let mr=S.isDataArrayTexture||S.isData3DTexture,gr=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Ft=we.get(S),Oi=we.get(O),Ln=we.get(Ft.__renderTarget),oi=we.get(Oi.__renderTarget);me.bindFramebuffer(k.READ_FRAMEBUFFER,Ln.__webglFramebuffer),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let wi=0;wi<Ie;wi++)mr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,we.get(S).__webglTexture,W,Dt+wi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,we.get(O).__webglTexture,Se,Si+wi)),k.blitFramebuffer(Ke,ut,Ke+He,ut+be,Xe,Pt,Xe+He,Pt+be,k.DEPTH_BUFFER_BIT,k.NEAREST);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||we.has(S)){let Ft=we.get(S),Oi=we.get(O);me.bindFramebuffer(k.READ_FRAMEBUFFER,F),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,te);for(let Ln=0;Ln<Ie;Ln++)mr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,W,Dt+Ln):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,W),gr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oi.__webglTexture,Se,Si+Ln):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oi.__webglTexture,Se),W!==0?k.blitFramebuffer(Ke,ut,Ke+He,ut+be,Xe,Pt,Xe+He,Pt+be,k.COLOR_BUFFER_BIT,k.NEAREST):gr?k.copyTexSubImage3D(qe,Se,Xe,Pt,Si+Ln,Ke,ut,He,be):k.copyTexSubImage2D(qe,Se,Xe,Pt,Ke,ut,He,be);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gr?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(qe,Se,Xe,Pt,Si,He,be,Ie,$t,Vi,jt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(qe,Se,Xe,Pt,Si,He,be,Ie,$t,jt.data):k.texSubImage3D(qe,Se,Xe,Pt,Si,He,be,Ie,$t,Vi,jt):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,Xe,Pt,He,be,$t,Vi,jt.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,Xe,Pt,jt.width,jt.height,$t,jt.data):k.texSubImage2D(k.TEXTURE_2D,Se,Xe,Pt,He,be,$t,Vi,jt);me.pixelStorei(k.UNPACK_ROW_LENGTH,it),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,zt),me.pixelStorei(k.UNPACK_SKIP_PIXELS,Wn),me.pixelStorei(k.UNPACK_SKIP_ROWS,Ci),me.pixelStorei(k.UNPACK_SKIP_IMAGES,fo),Se===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(qe),me.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&Ye.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ye.setTextureCube(S,0):S.isData3DTexture?Ye.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ye.setTexture2DArray(S,0):Ye.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){Q=0,$=0,G=null,me.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var s0={type:"change"},Cu={type:"start"},l0={type:"end"},sh=new Bn,a0=new fn,xv=Math.cos(70*Fh.DEG2RAD),Hi=new b,Pn=2*Math.PI,Kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ru=1e-6,ah=class extends pl{constructor(e,t=null){super(e,t),this.state=Kt.NONE,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:go.ROTATE,MIDDLE:go.DOLLY,RIGHT:go.PAN},this.touches={ONE:xo.ROTATE,TWO:xo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new hn,this._lastTargetPosition=new b,this._quat=new hn().setFromUnitVectors(e.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new b,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new b,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vv.bind(this),this._onPointerDown=_v.bind(this),this._onPointerUp=Mv.bind(this),this._onContextMenu=Av.bind(this),this._onMouseWheel=bv.bind(this),this._onKeyDown=Ev.bind(this),this._onTouchStart=Tv.bind(this),this._onTouchMove=wv.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=yv.bind(this),this._interceptControlDown=Rv.bind(this),this._interceptControlUp=Cv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Kt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(s0),this.update(),this.state=Kt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Hi.copy(t).sub(this.target),Hi.applyQuaternion(this._quat),this._spherical.setFromVector3(Hi),this.autoRotate&&this.state===Kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),r<-Math.PI?r+=Pn:r>Math.PI&&(r-=Pn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=s!=this._spherical.radius}if(Hi.setFromSpherical(this._spherical),Hi.applyQuaternion(this._quatInverse),t.copy(this.target).add(Hi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let a=Hi.length();s=this._clampDistance(a*this._scale);let l=a-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new b(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),s=Hi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(sh.origin.copy(this.object.position),sh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sh.direction))<xv?this.object.lookAt(this.target):(a0.setFromNormalAndCoplanarPoint(this.object.up,this.target),sh.intersectPlane(a0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ru||this._lastTargetPosition.distanceToSquared(this.target)>Ru?(this.dispatchEvent(s0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Hi.setFromMatrixColumn(t,0),Hi.multiplyScalar(-e),this._panOffset.add(Hi)}_panUp(e,t){this.screenSpacePanning===!0?Hi.setFromMatrixColumn(t,1):(Hi.setFromMatrixColumn(t,0),Hi.crossVectors(this.object.up,Hi)),Hi.multiplyScalar(e),this._panOffset.add(Hi)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Hi.copy(r).sub(this.target);let o=Hi.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,o=t-i.top,s=i.width,a=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(s,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function _v(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function vv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Mv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(l0),this.state=Kt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Sv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case go.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Kt.DOLLY;break;case go.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Kt.ROTATE}break;case go.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Kt.PAN}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(Cu)}function yv(n){switch(this.state){case Kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function bv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Kt.NONE||(n.preventDefault(),this.dispatchEvent(Cu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(l0))}function Ev(n){this.enabled!==!1&&this._handleKeyDown(n)}function Tv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xo.ROTATE:if(this.enableRotate===!1){this.state=Kt.NONE;break}this._handleTouchStartRotate(n),this.state=Kt.TOUCH_ROTATE;break;case xo.PAN:if(this.enablePan===!1){this.state=Kt.NONE;break}this._handleTouchStartPan(n),this.state=Kt.TOUCH_PAN;break;default:this.state=Kt.NONE}break;case 2:switch(this.touches.TWO){case xo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Kt.TOUCH_DOLLY_PAN;break;case xo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Kt.TOUCH_DOLLY_ROTATE;break;default:this.state=Kt.NONE}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(Cu)}function wv(n){switch(this._trackPointer(n),this.state){case Kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Kt.NONE}}function Av(n){this.enabled!==!1&&n.preventDefault()}function Rv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ys={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Pv=new Ur(-1,1,1,-1,0,1),Pu=class extends St{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}},Lv=new Pu,oo=class{constructor(e){this._mesh=new ht(Lv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Pv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var lh=class extends Gn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vr.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ml=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let s,a;this.inverse?(s=0,a=1):(s=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),o.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(r.EQUAL,1,4294967295),o.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),o.buffers.stencil.setLocked(!0)}},ch=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var hh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new le);this._width=i.width,this._height=i.height,t=new pi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:di}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lh(Ys),this.copyPass.material.blending=Zn,this.timer=new fl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,o=this.passes.length;r<o;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ml!==void 0&&(s instanceof Ml?i=!0:s instanceof ch&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uh=class extends Gn{constructor(e,t,i=null,r=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ge}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let o,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var c0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zs=class n extends Gn{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new pi(o,s,{type:di,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new pi(o,s,{type:di,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new pi(o,s,{type:di,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),s=Math.round(s/2)}let a=c0;this.highPassUniforms=vr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vr.clone(Ys.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader,premultipliedAlpha:!0,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ge,this._oldClearAlpha=1,this._basic=new Ii,this._fsQuad=new oo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,r),this.renderTargetsVertical[o].setSize(i,r),this.separableBlurMaterials[o].uniforms.invSize.value=new le(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=s}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(i*i))/i);let r=[],o=[];for(let s=1;s<e;s+=2){let a=t[s],l=s+1<e?t[s+1]:0,c=a+l;r.push((s*a+(s+1)*l)/c),o.push(c)}return new Qt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Zs.BlurDirectionX=new le(1,0);Zs.BlurDirectionY=new le(0,1);var Sl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fh=class extends Gn{constructor(){super(),this.isOutputPass=!0,this.uniforms=vr.clone(Sl.uniforms),this.material=new Uo({name:Sl.name,uniforms:this.uniforms,vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader}),this._fsQuad=new oo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ko?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var El=[{k:"google",n:"Google, every product",d:"3.2 quadrillion tokens a month, May 2026",v:32e14/30},{k:"api",n:"Google\u2019s API alone",d:"Nearly 32 billion tokens a minute, Oct 2026",v:32e9*1440},{k:"billion",n:"A billion people, one answer each",d:"1,000 tokens apiece, every day. My scenario",v:1e12},{k:"agent",n:"One heavy coding agent",d:"50 million tokens a day. My scenario",v:5e7}],Js=[{k:"h100",n:"H100",sys:"DGX H100: 8 GPUs, 10.2 kW",kw:10.2/8,rack:32,rackNote:"4 servers a rack",thr:2e3,led:6990079,thrNote:"My estimate. NVIDIA puts B200 at more than 4\xD7 H200 on Llama 3.3 70B, and H100 is no faster than H200."},{k:"b200",n:"B200",sys:"DGX B200: 8 GPUs, about 14.3 kW",kw:14.3/8,rack:32,rackNote:"4 servers a rack",thr:1e4,led:9300191,thrNote:"NVIDIA, InferenceMAX: Llama 3.3 70B at 50 tokens a second per user."},{k:"gb200",n:"GB200 NVL72",sys:"72 GPUs in one rack, about 120 kW",kw:120/72,rack:72,rackNote:"72 GPUs a rack",thr:1e4,led:4183752,thrNote:"My estimate, from NVIDIA\u2019s 4\xD7 per-GPU throughput over H200."},{k:"gb300",n:"GB300 NVL72",sys:"72 GPUs in one rack, 132\u2013140 kW",kw:136/72,rack:72,rackNote:"72 GPUs a rack",thr:15e3,led:6285496,thrNote:"My estimate, from NVIDIA\u2019s 1.5\xD7 over GB200."}],Uu=[{k:"7ha",n:"Gas turbine",m:"GE Vernova 7HA.03",sing:"GE Vernova 7HA.03 gas turbine",plur:"GE Vernova 7HA.03 gas turbines",one:"turbine",many:"turbines",mw:430,shape:"turbine",gas:!0,link:["molecules","Molecules are easy. Machines are hard."],nudge:"The gas is the easy part. The wait is for a turbine slot."},{k:"lm6000",n:"Aeroderivative",m:"GE Vernova LM6000PF+",sing:"GE Vernova LM6000 turbine",plur:"GE Vernova LM6000 turbines",one:"turbine",many:"turbines",mw:56.9,shape:"aero",gas:!0,link:["molecules","Molecules are easy. Machines are hard."],nudge:"Smaller units, more of them, same gas."},{k:"bloom",n:"Fuel cells",m:"Bloom Energy Server",sing:"Bloom Energy Server",plur:"Bloom Energy Servers",one:"Energy Server",many:"Energy Servers",mw:.325,shape:"cell",gas:!0,link:["bloom","The power plant that ships like a server."],nudge:"Each one is a 325 kW box that ships like a server and skips the turbine queue."},{k:"ap1000",n:"Reactor",m:"Westinghouse AP1000",sing:"Westinghouse AP1000 reactor",plur:"Westinghouse AP1000 reactors",one:"reactor",many:"reactors",mw:1117,shape:"reactor",probe:"Nuclear is the 2030s answer to a 2020s problem.",nudge:"Restarts land this decade. Most new reactors land in the next one."}],Dv=[{v:2400,t:"H200 \xB7 Llama 70B"},{v:1e4,t:"B200 \xB7 Llama 70B"},{v:3e4,t:"B200 \xB7 gpt-oss"},{v:6e4,t:"B200 peak"}],Iv=1200,h0=6,u0=17,ph=Math.log10(500),Du=5,Bo=(n,e)=>n.find(t=>t.k===e)||n[0],f0={t:El[0].v,chip:"gb200",thr:1e4,u:.5,pue:1.09,src:"7ha",preset:"google"};function Nv(n){let e=Bo(Js,n.chip),t=Bo(Uu,n.src),i=n.t/86400,r=i/(n.thr*n.u),o=r/e.rack,s=r*e.kw/1e3,a=s*n.pue,l=a/t.mw,c=Math.max(1,Math.ceil(l-1e-9)),h=e.kw*1e3*n.pue/(n.thr*n.u);return{c:e,p:t,tps:i,chips:r,racks:o,itMW:s,facMW:a,units:l,build:c,jTok:h,whAnswer:h*1e3/3600,abilene:a/Iv,halls:o<1?0:Math.ceil(o/bl),many:l>=1}}var bt={w:.6,d:1.2,h:2.3},Iu=40,d0=16,bl=Iu*2*d0,Ks=3,dh=3,yl=1,Uv=1.2,fr=7,kn=10,tr=3.4,Fv=[[1e15,"quadrillion"],[1e12,"trillion"],[1e9,"billion"],[1e6,"million"],[1e3,"thousand"]],li=(n,e=3)=>{if(n===0)return"0";let t=Math.max(0,e-1-Math.floor(Math.log10(Math.abs(n)))),i=Math.min(t,Math.abs(n)<1?8:2);return(+n.toFixed(i)).toLocaleString("en-US",{maximumFractionDigits:i})},ao=(n,e=3)=>{for(let[t,i]of Fv)if(n>=t*.9995&&(t>=1e6||n<1e6))return t===1e3?Math.round(n).toLocaleString("en-US"):`${li(n/t,e)} ${i}`;return li(n,e)},so=n=>n>=1e6?ao(n):n>=10?Math.round(n).toLocaleString("en-US"):li(n,2),Hn=n=>n>=1e3?`${li(n/1e3)} GW`:n>=1?`${li(n)} MW`:n>=.001?`${li(n*1e3)} kW`:`${li(n*1e6)} W`,mh=n=>n>=1?`${li(n)} J`:`${li(n*1e3)} mJ`,p0=n=>n>=1?`${li(n)} Wh`:`${li(n*1e3)} mWh`,Nu=n=>`${Math.round(n*100)}%`,mn=n=>Math.round(n).toLocaleString("en-US"),Oo=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),$s=n=>n.many?mn(n.build):n.units>=.01?`${Math.round(n.units*100)}%`:`${li(n.units*100,2)}%`,Ov=n=>n.many?`${n.build===1?n.p.sing:n.p.plur} to build`:`of one ${n.p.sing}`;function Bv(){let n=new URLSearchParams(location.search),e={...f0},t=(a,l,c)=>{let h=parseFloat(n.get(a));return isFinite(h)?Math.min(c,Math.max(l,h)):null},i=t("t",10**h0,10**u0);i&&(e.t=i,e.preset=(El.find(a=>Math.abs(a.v-i)/a.v<.001)||{}).k||null),n.get("chip")&&Js.some(a=>a.k===n.get("chip"))&&(e.chip=n.get("chip"),e.thr=Bo(Js,e.chip).thr);let r=t("thr",10**ph,10**Du);r&&(e.thr=r);let o=t("u",10,100);o&&(e.u=o/100);let s=t("pue",1.05,1.6);return s&&(e.pue=s),n.get("src")&&Uu.some(a=>a.k===n.get("src"))&&(e.src=n.get("src")),e}function zv(n){let e=new URLSearchParams({t:n.t.toPrecision(4).replace("e+","e"),chip:n.chip,thr:Math.round(n.thr),u:Math.round(n.u*100),pue:n.pue.toFixed(2),src:n.src});try{history.replaceState(null,"",`${location.pathname}?${e}${location.hash}`)}catch{}}var Vn=[{k:"token",n:"Token",name:"One token",tone:"c"},{k:"rack",n:"Rack",name:"One rack",tone:"c"},{k:"hall",n:"Hall",name:"The hall",tone:"c"},{k:"campus",n:"Campus",name:"The campus",tone:"p"},{k:"power",n:"Power",name:"The power",tone:"p"},{k:"all",n:"All",name:"All of it",tone:"p"}];function m0(n,e,t){let i=e.c,r=e.p;if(n==="token")return{big:mh(e.jTok),txt:`What one token costs at the wall, counting the chip, its share of the server and the cooling. A 1,000-token answer is ${p0(e.whAnswer)}. Google measured 0.24 Wh for its median prompt.`};if(n==="rack"){let o=e.racks<1?` This load keeps ${li(e.chips,2)} of its ${i.rack} GPUs busy, lit here.`:"";return{big:`${li(i.kw*i.rack,3)} kW`,txt:`One ${i.n} rack, ${i.rack} GPUs. At ${mn(t.thr)} tokens a second each and ${Nu(t.u)} load, it serves ${ao(t.thr*t.u*i.rack)} tokens a second.${o}`}}if(n==="hall")return e.racks<1?{big:`${li(e.racks,2)} racks`,txt:`Less than one rack: the work of ${li(e.chips,2)} chips. A hall like the one behind it holds ${mn(bl)} racks.`}:{big:`${so(e.racks)} racks`,txt:`${so(e.chips)} chips. A hall like this holds ${mn(bl)} racks, so this load ${e.halls===1?"fits in one":`fills ${mn(e.halls)}`}.`};if(n==="campus"){let o=e.abilene>=.01?`${li(e.abilene,2)}\xD7 Stargate Abilene, planned at 1.2 GW.`:"Under 1% of Stargate Abilene, planned at 1.2 GW.";return{big:Hn(e.facMW),txt:`${Hn(e.itMW)} for the chips, plus ${Math.round((t.pue-1)*100)}% for cooling and losses. ${o}`}}if(n==="power"){let o=e.many?`${Hn(e.facMW)} of load is ${li(e.units,3)} ${e.units===1?r.one:r.many} at full output, so you build ${mn(e.build)}.`:`${Hn(e.facMW)} of load, a sliver of one ${r.one}.`;return{big:$s(e),txt:`${o} ${r.nudge}`}}return{big:$s(e),txt:`${ao(t.t)} tokens a day \u2192 ${so(e.chips)} chips \u2192 ${so(e.racks)} racks \u2192 ${Hn(e.facMW)} \u2192 ${$s(e)} ${e.many?e.build===1?r.one:r.many:`of one ${r.one}`}.`}}var Et=(n,e=document)=>e.querySelector(n),dr=(n,e=document)=>[...e.querySelectorAll(n)],Yt=Bv(),g0=Et("#panel");g0.innerHTML=`
  <section class="ctl">
    <div class="ctl-h"><h3>Tokens served a day</h3><output id="oT"></output></div>
    <input type="range" id="rT" min="${h0}" max="${u0}" step="0.01" aria-label="Tokens served a day, on a log scale">
    <div class="scale"><span>1 million</span><span>1 trillion</span><span>100 quadrillion</span></div>
    <div class="presets" role="group" aria-label="Scenarios">${El.map(n=>`<button type="button" data-k="${n.k}"><b>${n.n}</b><small>${n.d}</small></button>`).join("")}</div>
  </section>
  <section class="ctl">
    <div class="ctl-h"><h3>Chip</h3><output id="oC"></output></div>
    <div class="seg" role="group" aria-label="Chip">${Js.map(n=>`<button type="button" data-k="${n.k}">${n.n}</button>`).join("")}</div>
  </section>
  <section class="ctl">
    <div class="ctl-h"><h3>Tokens a second, per chip</h3><output id="oThr"></output></div>
    <div class="rail-wrap"><input type="range" id="rThr" min="${ph}" max="${Du}" step="0.005" aria-label="Tokens a second each chip serves">
      <div class="ticks" aria-hidden="true">${Dv.map((n,e)=>`<i class="${e%2?"lo":""}" style="left:${((Math.log10(n.v)-ph)/(Du-ph)*100).toFixed(2)}%"><span>${n.t}</span></i>`).join("")}</div></div>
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
    <div class="srcs" role="group" aria-label="Power source">${Uu.map(n=>`<button type="button" data-k="${n.k}"><b>${n.n}</b><small>${n.m} \xB7 ${Hn(n.mw)}</small></button>`).join("")}</div>
    <p class="note" id="nSrc"></p>
  </section>
  <section class="bom" aria-labelledby="bomH">
    <h3 id="bomH">The bill of materials</h3>
    <ol id="bom"></ol>
  </section>
  <div class="acts"><button type="button" id="share">Copy a link to this scenario</button><button type="button" id="reset" class="quiet">Reset</button></div>`;var gh=Et("#rT"),xh=Et("#rThr"),_h=Et("#rU"),vh=Et("#rP"),Fi="all";function Gv(){gh.value=Math.log10(Yt.t),xh.value=Math.log10(Yt.thr),_h.value=Math.round(Yt.u*100),vh.value=Yt.pue,dr(".presets button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.k===Yt.preset))),dr(".seg button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.k===Yt.chip))),dr(".srcs button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.k===Yt.src))),[gh,xh,_h,vh].forEach(n=>n.style.setProperty("--f",`${((n.value-n.min)/(n.max-n.min)*100).toFixed(2)}%`))}var Mh=null;function yr(n){let e=Mh,t=Vn.find(l=>l.k===n),i=Vn.indexOf(t),{big:r,txt:o}=m0(n,e,Yt);Et("#card").classList.toggle("pw",t.tone==="p"),Et("#cNo").textContent=`${i+1} of ${Vn.length}`,Et("#cName").textContent=t.name,Et("#cBig").textContent=r,Et("#cTxt").textContent=o,Et("#prev").disabled=i===0;let a=Vn[i+1];Et("#nextTxt").textContent=a?`Next: ${a.name}`:document.body.classList.contains("open")?"Start again at one token":"Now tune the numbers",dr("#chaps button").forEach((l,c)=>{if(l.setAttribute("aria-pressed",String(l.dataset.k===n)),l.classList.toggle("past",c<i),l.dataset.k===n&&pn){let h=l.parentNode;h.scrollTo({left:l.offsetLeft-(h.clientWidth-l.offsetWidth)/2,behavior:bn?"auto":"smooth"})}})}function x0(){let n=Nv(Yt),e=n.c,t=n.p;Mh=n,Et("#oT").textContent=ao(Yt.t),Et("#oC").textContent=e.sys,Et("#oThr").textContent=mn(Yt.thr);let i=Math.abs(Yt.thr-e.thr)/e.thr<.01;Et("#nThr").innerHTML=i?Oo(e.thrNote):`You\u2019ve set your own number. <button type="button" class="link" id="bench">Use the ${Oo(e.n)} default (${mn(e.thr)})</button>`,Et("#oU").textContent=Nu(Yt.u),Et("#oP").textContent=Yt.pue.toFixed(2),Et("#nSrc").innerHTML=t.link?`Ties to my thesis <a href="../#${t.link[0]}">${Oo(t.link[1])}</a>`:`A thesis I\u2019m still testing: <em>${Oo(t.probe)}</em>`,Et("#aBig").textContent=$s(n),Et("#aWhat").textContent=Ov(n);let r=[["Tokens a day",ao(Yt.t),Yt.preset?Bo(El,Yt.preset).n:"Your number"],["Tokens a second",ao(n.tps),"\xF7 86,400 seconds"],["Chips",so(n.chips),`\xF7 (${mn(Yt.thr)} a second \xD7 ${Nu(Yt.u)} load)`],["Racks",so(n.racks),`\xF7 ${e.rack} GPUs a rack (${e.rackNote.replace(/ a rack$/,"")})`],["IT power",Hn(n.itMW),`\xD7 ${li(e.kw,3)} kW a chip, with its share of the server`],["Facility power",Hn(n.facMW),`\xD7 ${Yt.pue.toFixed(2)} PUE for cooling and losses`],[t.many[0].toUpperCase()+t.many.slice(1),n.many?`${li(n.units,3)} \u2192 build ${mn(n.build)}`:`${li(n.units,2)} of one`,`\xF7 ${Hn(t.mw)} each`],["Per token, at the wall",mh(n.jTok),`A 1,000-token answer: ${p0(n.whAnswer)}. Google measured 0.24 Wh for its median prompt.`],["Against Abilene",n.abilene>=.01?`${li(n.abilene,2)}\xD7`:"under 1%","Stargate Abilene is planned at 1.2 GW"]],o=dr("#bom li b").map(s=>s.textContent);Et("#bom").innerHTML=r.map(([s,a,l],c)=>`<li style="--i:${c}"${o.length&&o[c]!==a?' class="flash"':""}><span class="k">${Oo(s)}</span><b>${Oo(a)}</b><span class="n">${Oo(l)}</span></li>`).join(""),Gv(),zv(Yt),dr("#chaps button").forEach(s=>{Et("small",s).textContent=s.dataset.k==="all"?"overview":m0(s.dataset.k,n,Yt).big}),yr(Fi),pr&&pr.update(n,Yt)}var Or=(n,e)=>{Object.assign(Yt,n),x0(),pr&&pr.settle(e)};gh.addEventListener("input",()=>Or({t:10**+gh.value,preset:null}));xh.addEventListener("input",()=>Or({thr:10**+xh.value}));_h.addEventListener("input",()=>Or({u:+_h.value/100}));vh.addEventListener("input",()=>Or({pue:+vh.value}));dr(".presets button").forEach(n=>n.addEventListener("click",()=>Or({t:Bo(El,n.dataset.k).v,preset:n.dataset.k},!0)));dr(".seg button").forEach(n=>n.addEventListener("click",()=>Or({chip:n.dataset.k,thr:Bo(Js,n.dataset.k).thr},!0)));dr(".srcs button").forEach(n=>n.addEventListener("click",()=>Or({src:n.dataset.k},!0)));g0.addEventListener("click",n=>{n.target.closest("#bench")&&Or({thr:Bo(Js,Yt.chip).thr})});Et("#reset").addEventListener("click",()=>Or({...f0},!0));Et("#share").addEventListener("click",async()=>{let n=Et("#share");try{await navigator.clipboard.writeText(location.href),n.textContent="Link copied"}catch{n.textContent="Copy the address bar to share"}setTimeout(()=>{n.textContent="Copy a link to this scenario"},2200)});var Sh=()=>matchMedia("(min-width: 1180px)").matches,_0=Et("#tune");function Tl(n){document.body.classList.toggle("open",n),_0.setAttribute("aria-expanded",String(n)),pr&&pr.frameSide(),Mh&&yr(Fi)}_0.addEventListener("click",()=>Tl(!document.body.classList.contains("open")));Et("#close").addEventListener("click",()=>{Tl(!1),yr(Fi)});addEventListener("keydown",n=>{n.key==="Escape"&&document.body.classList.contains("open")&&!Sh()&&Tl(!1)});Et("#chaps").innerHTML=Vn.map(n=>`<button type="button" data-k="${n.k}" class="${n.tone==="p"?"pw":""}" aria-pressed="false"><b>${n.n}</b><small></small></button>`).join("");function Fr(n){Fi=n,yr(n),pr&&pr.visit(n),!Sh()&&document.body.classList.contains("open")&&Tl(!1)}dr("#chaps button").forEach(n=>n.addEventListener("click",()=>Fr(n.dataset.k)));var v0=n=>{let e=Vn.findIndex(t=>t.k===Fi);return Vn[Math.min(Vn.length-1,Math.max(0,e+n))].k};Et("#prev").addEventListener("click",()=>Fr(v0(-1)));Et("#next").addEventListener("click",()=>{if(Fi!=="all")return Fr(v0(1));document.body.classList.contains("open")?Fr("token"):(Tl(!0),yr(Fi))});Et("#recenter").addEventListener("click",()=>Fr(Fi));var kv=Et("#nav"),M0=()=>kv.classList.toggle("solid",scrollY>40);addEventListener("scroll",M0,{passive:!0});M0();addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input, textarea, select"))return;let e=Vn.findIndex(t=>t.k===Fi);(n.key==="ArrowRight"||n.key==="]")&&(n.preventDefault(),Fr(Vn[Math.min(Vn.length-1,e+1)].k)),(n.key==="ArrowLeft"||n.key==="[")&&(n.preventDefault(),Fr(Vn[Math.max(0,e-1)].k))});var Lu=["\u2581the","\u2581power","ing","\u2581of","\u2581AI","token","\u2581a","?","\u2581MW","ine","\u2581turb","\u2581chip","\u2581rack","GPU","\u2581is","s","\u2581to","42","\u2581answer","ed","\u2581heat","\u2581grid","\u2581gas","\u2581watt","{","}","def","=>","\u2581hello","\u2581why","\u2581and","\u2581model","\u2581data","er","\u2581build","\u2581slot","\u2581fuel","\u2581cell","\u2581DC","\u2581kW","...","\u2581it","\u2581in","\u2581we","\u2581you","ly","\u2581not","\u2581new","\u2581fast","\u2581cool","\u2581air","\u2581light","\u2581code","\u2581line","\u2581Echo","##","\u2581world","\u2581time","\u2581up","\u2581out","\u2581for","\u2581next","\u2581yes","!"],bn=matchMedia("(prefers-reduced-motion: reduce)").matches,pn=matchMedia("(max-width: 760px)").matches,pr=null;Sh()&&document.body.classList.add("open");try{pr=Hv()}catch{document.body.classList.add("no-gl")}x0();pr?pr.start():document.body.classList.remove("intro");function Hv(){let n=Et("#stage"),e=Et("#cv"),t=new vl({canvas:e,antialias:!0,powerPreference:"high-performance"});if(!t.capabilities.isWebGL2)throw new Error("WebGL 2 is needed");let i=Math.min(devicePixelRatio||1,pn?1.6:1.75);t.setPixelRatio(i),t.toneMapping=Vr,t.toneMappingExposure=1.08,t.outputColorSpace=Zi;let r=new Ja;r.background=new ge(264723),r.fog=new $a(1124925,4e-4);let o=new Ui(40,1,.05,8e4),s=new ah(o,e);s.enableDamping=!0,s.dampingFactor=.075,s.enablePan=!0,s.screenSpacePanning=!1,s.maxPolarAngle=Math.PI*.485,s.minDistance=1.2,s.maxDistance=14e3,s.zoomSpeed=.9,s.rotateSpeed=.5,s.autoRotateSpeed=.22;let a=null,l=null;try{a=new hh(t,new pi(4,4,{type:di,samples:pn?0:4})),a.addPass(new uh(r,o)),l=new Zs(new le(256,256),.6,.5,.95),a.addPass(l),a.addPass(new fh)}catch{a=null}let c=(g,v,y={})=>new Qt({vertexShader:g,fragmentShader:v,depthWrite:!1,depthTest:!1,fog:!1,...y}),h=new ge(1456720),p=new ge(1124925),u=new ht(new Ir(100,48,24),c("varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }",`uniform vec3 top, mid, hor, warm, wdir; varying vec3 vD;
     void main(){ vec3 d = normalize(vD); float h = d.y;
       vec3 c = mix(hor, mid, smoothstep(-.01, .14, h)); c = mix(c, top, smoothstep(.1, .7, h));
       float w = pow(max(dot(normalize(vec3(d.x, 0., d.z) + 1e-5), wdir), 0.), 4.) * (1. - smoothstep(-.02, .2, h));
       c += warm * w * .2; if (h < -.01) c = hor * .7;
       gl_FragColor = vec4(c, 1.); }`,{side:gi,uniforms:{top:{value:new ge(132363)},mid:{value:new ge(464682)},hor:{value:h},warm:{value:new ge(16029562)},wdir:{value:new b(-1,0,-.4).normalize()}}}));u.renderOrder=-10,u.frustumCulled=!1,r.add(u);let f=new St,_=[],T=[];for(let g=0;g<(pn?900:1800);g++){let v=Math.random()*2-1,y=Math.random()*Math.PI*2,R=.03+Math.pow(Math.random(),.7)*.97,B=Math.sqrt(1-R*R);_.push(Math.cos(y)*B*95,R*95,Math.sin(y)*B*95),T.push(.6+Math.pow(Math.random(),6)*2.4)}f.setAttribute("position",new Ze(_,3)),f.setAttribute("aS",new Ze(T,1));let m=new Do(f,c("attribute float aS; uniform float pr; varying float vA; void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; gl_PointSize = aS * pr; vA = clamp(aS / 2.6, .15, 1.) * smoothstep(.0, .25, normalize(position).y); }","varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(.72, .82, .95) * vA * (1. - d * 1.6), 1.); }",{blending:Kn,uniforms:{pr:{value:i}}}));m.renderOrder=-9,m.frustumCulled=!1,r.add(m);let d=new St,E=[],D=[],A=240;for(let g=0;g<=A;g++){let v=g/A*Math.PI*2,y=.9+Math.sin(v*3+1)*.7+Math.sin(v*7.3)*.45+Math.sin(v*17.1+2)*.22+Math.max(0,Math.sin(v*1.7-.6))*1.6;if(E.push(Math.cos(v)*92,-1,Math.sin(v)*92,Math.cos(v)*92,Math.max(.25,y),Math.sin(v)*92),g<A){let R=g*2;D.push(R,R+1,R+2,R+1,R+3,R+2)}}d.setAttribute("position",new Ze(E,3)),d.setIndex(D);let I=new ht(d,c("varying float vY; void main(){ vY = position.y; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }","uniform vec3 c0, c1; varying float vY; void main(){ gl_FragColor = vec4(mix(c0, c1, smoothstep(-1., 3.5, vY)), 1.); }",{side:qi,uniforms:{c0:{value:new ge(860722)},c1:{value:new ge(529956)}}}));I.renderOrder=-8,I.frustumCulled=!1,r.add(I);let C=new St,x=[],w=[];[[.35,40],[1.9,26],[2.8,60],[4.1,18],[5.3,34]].forEach(([g,v])=>{for(let y=0;y<v;y++){let R=g+(Math.random()-.5)*.09;x.push(Math.cos(R)*90,.05+Math.random()*.5,Math.sin(R)*90),w.push(.8+Math.random()*1.6)}}),C.setAttribute("position",new Ze(x,3)),C.setAttribute("aS",new Ze(w,1));let z=new Do(C,c("attribute float aS; uniform float pr; varying float vA; void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; gl_PointSize = aS * pr; vA = aS / 2.4; }","varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(1., .78, .6) * vA * (1. - d * 1.8), 1.); }",{blending:Kn,uniforms:{pr:{value:i}}}));z.renderOrder=-7,z.frustumCulled=!1,r.add(z);let U=new Qt({uniforms:{base:{value:new ge(463132)},lineC:{value:new ge(4183752)},fogC:{value:p},fogD:{value:4e-4}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 base, lineC, fogC; uniform float fogD; varying vec3 vW;
      float gl(vec2 p, float s){ vec2 q = p / s; vec2 fw = max(fwidth(q), vec2(1e-5)); vec2 g = abs(fract(q - .5) - .5) / fw;
        float l = 1. - min(min(g.x, g.y), 1.); return l * (1. - smoothstep(.12, .4, max(fw.x, fw.y))); }
      void main(){ vec2 p = vW.xz; float a = gl(p, 1.) * .03 + gl(p, 10.) * .045 + gl(p, 100.) * .085 + gl(p, 1000.) * .1;
        vec3 c = base + lineC * a; float d = distance(vW, cameraPosition); float f = 1. - exp(-pow(fogD * d, 2.));
        gl_FragColor = vec4(mix(c, fogC, clamp(f, 0., 1.)), 1.); }`}),H=new ht(new ur(6e4,6e4),U);H.rotation.x=-Math.PI/2,H.renderOrder=-5,r.add(H),r.add(new ul(5997224,329742,1.25));let Y=new Hs(12769004,1.9);Y.position.set(-.55,1,.5),r.add(Y);let ee=new Hs(4183752,.55);ee.position.set(.9,.35,-1),r.add(ee);let F=new ks(4183752,0,0,2);r.add(F);let te=new ks(16029562,0,0,2);r.add(te);let Q=(g,v={})=>new eo({color:g,roughness:.82,metalness:.15,...v}),$=(g,v,y={})=>new Ii({color:new ge(g).multiplyScalar(v),...y}),G={pad:Q(924201,{roughness:.95}),road:Q(1253940,{roughness:.9}),gravel:Q(1055786,{roughness:1}),wall:Q(1584196),roof:Q(1188666),floor:Q(858666,{roughness:.6,metalness:.35}),gallery:Q(1781576),rack:Q(726304,{roughness:.4,metalness:.7}),chiller:Q(2242383,{metalness:.45,roughness:.6}),steel:Q(2505814,{metalness:.65,roughness:.45}),dark:Q(1055787,{metalness:.5,roughness:.5}),stack:Q(4281966,{metalness:.5,roughness:.6}),concrete:Q(8293532,{roughness:.95}),tower:Q(7043723,{roughness:.95,side:qi}),hall2:Q(2768471),cell:Q(8820653,{roughness:.5,metalness:.35}),person:Q(7307926,{roughness:.8}),truck:Q(3360863,{metalness:.4,roughness:.5}),teal:$(4183752,2.4),tealDim:$(4183752,.75),busGlow:$(16029562,.32),lamp:$(16769736,1.9),beacon:$(16029562,3),coral:$(16029562,2.8),coralDim:$(16029562,.7),blue:$(6990079,2.2),off:$(1714746,1),ghost:new eo({color:3822966,transparent:!0,opacity:.14,depthWrite:!1,roughness:1}),ghostRoof:new eo({color:4183752,transparent:!0,opacity:.035,depthWrite:!1,roughness:1,side:qi})},j={teal:new Cn({color:new ge(4183752).multiplyScalar(1.3),transparent:!0,opacity:.55}),tealFaint:new Cn({color:4183752,transparent:!0,opacity:.22}),coral:new Cn({color:new ge(16029562).multiplyScalar(1.2),transparent:!0,opacity:.7}),wire:new Cn({color:10466244,transparent:!0,opacity:.55}),steel:new Cn({color:7308960,transparent:!0,opacity:.8}),field:new Cn({color:12570846,transparent:!0,opacity:.32}),ghost:new Cn({color:new ge(16029562).multiplyScalar(1.1),transparent:!0,opacity:.55})},V={box:new yn(1,1,1),cyl:new Ns(1,1,1,28,1),cylOpen:new Ns(1,1,1,36,1,!0),ball:new Ir(1,14,10)};V.box.translate(0,.5,0),V.cyl.translate(0,.5,0),V.cylOpen.translate(0,.5,0);let pe=new Set([...Object.values(V)]),ze=new Ht;function Oe(g,v,y,R){if(!y.length)return null;let B=new Po(g,v,y.length);return y.forEach((q,ie)=>{ze.position.set(q[0],q[1],q[2]),ze.rotation.set(0,q[6]||0,0),ze.scale.set(q[3]??1,q[4]??1,q[5]??1),ze.updateMatrix(),B.setMatrixAt(ie,ze.matrix)}),B.instanceMatrix.needsUpdate=!0,B.computeBoundingSphere(),B.computeBoundingBox(),R&&R.add(B),B}function re(g,v,y){let R=new St;R.setAttribute("position",new Ze(g,3));let B=new jr(R,v);return y&&y.add(B),B}function De(g,v,y,R,B,q,ie){let he=[[v,y,R],[B,y,R],[B,y,ie],[v,y,ie],[v,q,R],[B,q,R],[B,q,ie],[v,q,ie]];[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([L,X])=>g.push(...he[L],...he[X]))}function Ve(g){g.traverse(v=>{v.isInstancedMesh&&v.dispose(),v.geometry&&!pe.has(v.geometry)&&v.geometry.dispose()}),g.parent&&g.parent.remove(g)}let Qe=(g,v,y,R)=>{let B=document.createElement("canvas");B.width=g,B.height=v,y(B.getContext("2d"),g,v);let q=new Ls(B);return q.anisotropy=4,R&&(q.wrapS=q.wrapT=vo),q},Fe=Qe(64,256,(g,v,y)=>{g.fillStyle="#fff";for(let R=0;R<18;R++){let B=18+R*12.4;g.globalAlpha=R%6===5?.35:1,g.fillRect(8,B,30,3),g.fillRect(44,B,10,3)}g.globalAlpha=.5,g.fillRect(8,6,48,2),g.fillRect(8,y-10,48,2)}),xt=Qe(128,128,(g,v)=>{g.fillStyle="#fff",g.globalAlpha=.9,g.fillRect(0,0,v,v),g.globalAlpha=1,g.fillStyle="#c8d4de",g.fillRect(0,0,v,2),g.fillRect(0,0,2,v)},!0),Mi=Qe(256,256,(g,v,y)=>{g.fillStyle="#fff",g.fillRect(0,0,v,y),g.fillStyle="#aab6c2";for(let R=0;R<v;R+=32)g.fillRect(R,0,3,y);g.fillStyle="#8d9aa8",g.fillRect(0,y*.12,v,y*.06),g.fillRect(0,y*.9,v,y*.02)},!0);G.hallWall=Q(1847625),G.hallWall.map=Mi;let ot=new Ii({map:Fe,color:new ge(4183752).multiplyScalar(1.05),transparent:!0,depthWrite:!1}),Vt={value:1},Wt=document.createElement("canvas");Wt.width=Wt.height=1024;let Rt=new Ls(Wt);Rt.anisotropy=4;let Ei=()=>{let g=Wt.getContext("2d"),v=128;g.clearRect(0,0,1024,1024),g.textAlign="center",g.textBaseline="middle",g.fillStyle="#fff",Lu.forEach((y,R)=>{let B=R%8*v+v/2,q=Math.floor(R/8)*v+v/2,ie=58;g.font=`700 ${ie}px "Big Shoulders Text","Arial Narrow",sans-serif`;let he=g.measureText(y).width;he>v*.88&&(ie*=v*.88/he,g.font=`700 ${ie}px "Big Shoulders Text","Arial Narrow",sans-serif`),g.fillText(y,B,q)}),Rt.needsUpdate=!0};Ei(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(Ei);let xi=(g,v,y)=>new Qt({uniforms:{uScale:Vt,uColor:{value:v},uAtlas:{value:Rt}},vertexShader:`attribute float aSize; attribute float aAlpha; attribute float aCell; varying float vA; varying float vCell;
      uniform float uScale; void main(){ vA = aAlpha; vCell = aCell; vec4 mv = modelViewMatrix * vec4(position, 1.);
        gl_PointSize = clamp(aSize * uScale / -mv.z, 0., 220.); if (aAlpha < .005) gl_PointSize = 0.; gl_Position = projectionMatrix * mv; }`,fragmentShader:g,transparent:!0,depthWrite:!1,fog:!1,...y}),rn=`uniform sampler2D uAtlas; uniform vec3 uColor; varying float vA; varying float vCell;
    void main(){ vec2 pc = vec2(gl_PointCoord.x, 1. - gl_PointCoord.y); float cx = mod(vCell, 8.), cy = floor(vCell / 8. + .001);
      vec4 t = texture2D(uAtlas, (vec2(cx, 7. - cy) + pc) / 8.); float a = t.a * vA; if (a < .02) discard; gl_FragColor = vec4(uColor, a); }`,ri="uniform vec3 uColor; varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - d), 1.8) * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a); }";function gn(g,v){let y=new St,R=new Float32Array(g*3),B=new Float32Array(g),q=new Float32Array(g),ie=new Float32Array(g);y.setAttribute("position",new Ze(R,3).setUsage(qa)),y.setAttribute("aSize",new Ze(B,1).setUsage(qa)),y.setAttribute("aAlpha",new Ze(q,1).setUsage(qa)),y.setAttribute("aCell",new Ze(ie,1));let he=new Do(y,v);he.frustumCulled=!1,r.add(he);let L=Array.from({length:g},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:1,s0:1,s1:1,a:0}));return{p:he,g:y,st:L,n:g,pos:y.attributes.position.array,size:y.attributes.aSize.array,alpha:y.attributes.aAlpha.array,cell:y.attributes.aCell.array}}let Ut=gn(pn?380:900,xi(rn,new ge(4183752).multiplyScalar(2.1),{blending:Kn}));for(let g=0;g<Ut.n;g++)Ut.cell[g]=Math.floor(Math.random()*Lu.length);Ut.g.attributes.aCell.needsUpdate=!0;let En=gn(pn?160:360,xi(ri,new ge(16029562).multiplyScalar(.42),{blending:Kn})),Tn=gn(pn?90:200,xi(ri,new ge(11123917).multiplyScalar(.5),{}));function xn(g,v,y){g.beginPath(),g.moveTo(38,8),g.arcTo(v-8,8,v-8,y-8,30),g.arcTo(v-8,y-8,8,y-8,30),g.arcTo(8,y-8,8,8,30),g.arcTo(8,8,v-8,8,30),g.closePath(),g.fillStyle="rgba(6,16,30,.88)",g.fill(),g.strokeStyle="#3fd6c8",g.lineWidth=7,g.stroke(),g.textAlign="center",g.textBaseline="middle",g.font='800 120px "Big Shoulders Text","Arial Narrow",sans-serif',g.fillStyle="#62798d",g.fillText("\u2581",v/2-128,y/2+8),g.fillStyle="#e9fbf8",g.fillText("power",v/2+22,y/2+8)}let k=Qe(512,256,(g,v,y)=>{xn(g,v,y)}),Ti=new As(new Qr({map:k,transparent:!0,depthWrite:!1}));Ti.scale.set(.56,.28,1),r.add(Ti),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{let g=k.image,v=g.getContext("2d");v.clearRect(0,0,g.width,g.height),xn(v,g.width,g.height),k.needsUpdate=!0,Ei()});let Bt=new ni;{let g=new ht(new cl(.19,1.14,6,14),G.person);g.position.y=.76,Bt.add(g);let v=new ht(new Ir(.12,16,12),G.person);v.position.y=1.68,Bt.add(v);let y=new ht(new Ir(.135,16,8,0,Math.PI*2,0,Math.PI/2),G.tealDim);y.position.y=1.71,Bt.add(y)}r.add(Bt);let ue={},me={campus:null,hero:null,grid:null,plant:null,refs:null},ci={},we={lines:[],m:null,mb:null,list:[]},Ye={racks:[],roofs:[],heat:[],steam:[]};function P(g){let v=Math.max(1,Math.min(d0,Math.ceil(g/(Iu*2)))),y=Math.min(Iu*2,Math.max(1,Math.round(g))),R=Math.ceil(y/2),B=[];for(let Ae=0;Ae<v;Ae++){let Le=Ae>>1,rt=Ae&1;B.push(-(Le*(2*bt.d+yl+Uv)+rt*(bt.d+yl))-bt.d/2)}let q=dh,ie=B[v-1]-bt.d/2-dh,he=(q+ie)/2,L=q-ie,X=R*2*bt.w+Ks+2*dh,fe=[],de=Math.max(1,Math.round(g));for(let Ae=0;Ae<v&&de>0;Ae++){let Le=Math.min(y,de);de-=Le;for(let rt=0;rt<Le;rt++){let Ct=rt<R?0:1,Ge=Ct?rt-R:rt;fe.push({x:Ct?Ks/2+(Ge+.5)*bt.w:-Ks/2-(Ge+.5)*bt.w,z:B[Ae]-he,face:Ae&1?-1:1,line:Ae})}}return{racks:fe,inW:X,inD:L,lines:v,lineZ:B.map(Ae=>Ae-he),half:R,w:X+fr,d:L}}function M(g,v){if(g=Math.max(1,Math.ceil(g)),g<=v)return{k:1,n:g};for(let y=0;y<12;y++)for(let R of[1,2,5]){let B=R*10**y;if(B>1&&Math.ceil(g/B)<=v)return{k:B,n:Math.ceil(g/B)}}return{k:1,n:v}}function K(g){let v=P(bl),y=g.racks<1?1:Math.min(bl,Math.ceil(g.racks)),R=g.halls>1?v:P(y),B=M(Math.max(1,g.halls),pn?64:180),q=g.racks<1?0:B.n,ie=g.halls>1?v.w:R.w,he=g.halls>1?v.d:R.d,L=q<=1?1:Math.ceil(Math.sqrt(q*1.5)),X=q<=1?1:Math.ceil(q/L),fe=ie+26,de=he+30,Ae=[];for(let rt=0;rt<q;rt++){let Ct=rt%L,Ge=X-1-Math.floor(rt/L);Ae.push({x:(Ct-(L-1)/2)*fe,z:(Ge-(X-1)/2)*de})}let Le=q?{minX:-((L-1)/2)*fe-ie/2-14,maxX:(L-1)/2*fe+ie/2+14,minZ:-((X-1)/2)*de-he/2-14,maxZ:(X-1)/2*de+he/2+14}:{minX:-6,maxX:6,minZ:-6,maxZ:6};return{full:v,hero:R,nb:q,k:B.k,halls:Ae,bw:ie,bd:he,campus:Le,nHero:y}}function xe(g,v){let y=new ni;y.name="campus";let R=v.campus;Oe(V.box,G.pad,[[(R.minX+R.maxX)/2,0,(R.minZ+R.maxZ)/2,R.maxX-R.minX,.06,R.maxZ-R.minZ]],y);let B=[],q=[],ie=[],he=[],L=[],X=[];return Ye.roofs=[],v.halls.forEach((fe,de)=>{let Ae=fe.x-v.bw/2,Le=fe.x+v.bw/2,rt=fe.z-v.bd/2,Ct=fe.z+v.bd/2;if(de!==0){ie.push([fe.x,.06,fe.z,v.bw,kn,v.bd]),he.push([fe.x,kn-1.4,fe.z,v.bw+.3,.35,v.bd+.3]),De(B,Ae,.06,rt,Le,kn+.06,Ct);for(let Ge=0;Ge<2;Ge++)for(let ft=0;ft<7;ft++)L.push([Ae+12+ft*(v.bw-20)/6,kn+.06,fe.z+(Ge?1:-1)*v.bd*.22,4,2,2.6]);Ye.roofs.push({x0:Ae+4,x1:Le-4,z0:rt+4,z1:Ct-4,y:kn+2})}}),ie.length&&(G.hallWall.map.repeat.set(v.bw/9.6,1),G.hallWall.needsUpdate=!0),Oe(V.box,G.hallWall,ie,y),Oe(V.box,G.tealDim,he,y),Oe(V.box,G.chiller,L,y),B.length&&re(B,j.teal,y),v.nb&&ce(y,g,v),y}function ce(g,v,y){let R=y.hero,B=y.halls[0],q=v.c,he=B.x-(y.bw-R.w)/2+fr/2,L=B.z,X=new ni;X.position.set(he,0,L),g.add(X);let fe=new ht(new yn(R.inW,.2,R.inD),G.floor.clone());fe.material.map=xt.clone(),fe.material.map.needsUpdate=!0,fe.material.map.repeat.set(R.inW/.6,R.inD/.6),fe.material.color.set(990509),fe.position.y=.1,X.add(fe);let de=.35,Ae=R.inW/2,Le=R.inD/2,rt=[[0,.2,-Le-de/2,R.inW+2*de,tr,de],[Ae+de/2,.2,0,de,tr,R.inD],[-Ae-de/2,.2,0,de,tr,R.inD],[0,.2,Le+de/2,R.inW+2*de,1.1,de]];Oe(V.box,G.wall,rt,X);let Ct=[],Ge=tr+.21,ft=1.31;Ct.push(-Ae-de,Ge,-Le-de,Ae+de,Ge,-Le-de,Ae+de,Ge,-Le-de,Ae+de,Ge,Le,-Ae-de,Ge,-Le-de,-Ae-de,Ge,Le,-Ae-de,ft,Le+de,Ae+de,ft,Le+de,Ae+de,Ge,Le,Ae+de,ft,Le+de,-Ae-de,Ge,Le,-Ae-de,ft,Le+de),re(Ct,j.teal,X);let Xt=[-Ae-de-fr/2+de/2,.2,0,fr-de,tr,R.inD];Oe(V.box,G.gallery,[Xt],X);let Mt=[];De(Mt,-Ae-fr,tr+.2,-Le,-Ae-de,tr+.2,Le),re(Mt.slice(0,24),j.coral,X);let $e=Math.max(2,Math.round(R.inD/6));Oe(V.box,G.lamp,Array.from({length:$e},(Tt,_t)=>[-Ae-de-fr/2,tr+.2,-Le+3+_t*(R.inD-6)/($e-1),.5,.08,.5]),X);let nt=[];De(nt,-Ae-fr,.2,-Le,Ae,kn,Le),re(nt,j.tealFaint,X);let It=new ht(new yn(R.inW+fr,kn-tr,R.inD),G.ghostRoof);It.position.set(-fr/2,tr+(kn-tr)/2+.2,0),X.add(It);let ct=-1;R.racks.forEach((Tt,_t)=>{Tt.line===0&&Tt.x>0&&(ct<0||Tt.x<R.racks[ct].x)&&(ct=_t)}),ct<0&&R.racks.forEach((Tt,_t)=>{Tt.line===0&&(ct<0||Tt.x>R.racks[ct].x)&&(ct=_t)});let kt=R.racks[ct],Wi=[],ei=[];Ye.racks=[],R.racks.forEach((Tt,_t)=>{Ye.racks.push({x:he+Tt.x,z:L+Tt.z}),_t!==ct&&(Wi.push([Tt.x,.2,Tt.z,bt.w*.96,bt.h,bt.d]),ei.push([Tt.x,.2+.12,Tt.z+Tt.face*(bt.d/2+.012),bt.w*.82,bt.h*.9,1,Tt.face>0?0:Math.PI]))}),Oe(V.box,G.rack,Wi,X);let Gt=ot.clone();Gt.color=new ge(q.led).multiplyScalar(1.05);let ve=new ur(1,1);ve.translate(0,.5,0);let et=Oe(ve,Gt,ei,X);et&&(et.renderOrder=2),Oe(V.box,G.dark,R.lineZ.map(Tt=>[0,3.3,Tt,R.half*2*bt.w+Ks-.4,.1,.2]),X),Oe(V.box,G.busGlow,R.lineZ.map(Tt=>[0,3.27,Tt,R.half*2*bt.w+Ks-.4,.03,.05]),X),Oe(V.box,G.ghost,R.lineZ.filter((Tt,_t)=>_t%2===0&&R.lineZ[_t+1]!==void 0).map((Tt,_t)=>[0,bt.h+.22,Tt-bt.d/2-yl/2,R.half*2*bt.w+Ks,.05,yl+.1]),X);let gt=new ni;gt.position.set(kt.x,.2,kt.z),X.add(gt);let At=new ht(V.box,G.rack);At.scale.set(bt.w,bt.h,bt.d),gt.add(At);let ti=bt.d/2+.006,Ot=v.racks<1?v.chips:1/0,Zt=(Tt,_t,mi=.5,Xi=.03)=>{let si=new ht(V.box,_t);si.scale.set(mi,Xi,.012),si.position.set(0,Tt,ti),gt.add(si)},ui=$(q.led,1.35),yi=G.off;if(q.rack===72){let Tt=[["p"],["p"],...Array(10).fill(["c"]),...Array(9).fill(["s"]),...Array(8).fill(["c"]),["p"],["p"]],_t=0;Tt.forEach(([mi],Xi)=>{let si=bt.h-.12-Xi*((bt.h-.24)/(Tt.length-1));if(mi==="c"){let Me=_t*4<Ot;_t++,Zt(si,Me?ui:yi),Zt(si+.002,Me?G.lamp:yi,.05,.028)}else Zt(si,mi==="p"?G.coral:G.blue,.5,.022)})}else{for(let Tt=0;Tt<4;Tt++){let _t=.35+Tt*.46,mi=Tt*8<Ot,Xi=new ht(V.box,G.dark);Xi.scale.set(.54,.4,.01),Xi.position.set(0,_t,ti-.002),gt.add(Xi);for(let si=0;si<6;si++)Zt(_t+.04+si*.055,mi?ui:yi,.44,.016)}Zt(.12,G.coral),Zt(bt.h-.1,G.coral)}ue.heroRack=new b(he+kt.x,.2,L+kt.z),ue.heroFace=kt.face,ue.heroHall={ix:he,iz:L,inW:R.inW,inD:R.inD,racks:R.racks,heroX:kt.x,lines:R.lines},ue.hall={c:new b(he-fr/2,0,L),w:R.w,d:R.d},Bt.position.set(ue.heroRack.x+1.9,.2,ue.heroRack.z+kt.face*(bt.d/2+1)),Bt.rotation.y=-.7,Ti.position.set(ue.heroRack.x+.3*kt.face,2.8,ue.heroRack.z+kt.face*(bt.d/2+.34)),F.position.set(he,16,L+6),F.intensity=Math.min(420,2*R.inW*R.inD/10)}function Re(g,v,y){let R=new ni;R.name="grid";let B=v.campus,q=v.nb===0,ie=q?10:74,he=q?8:52,L=B.minX-(q?16:60)-ie/2,X=q?ue.heroRack.z:0;ue.sub={c:new b(L,0,X),w:ie,d:he},Oe(V.box,G.gravel,[[L,0,X,ie,.05,he]],R);let fe=[];De(fe,L-ie/2,.05,X-he/2,L+ie/2,2.4,X+he/2),re(fe,j.steel,R);let de=q?1:Math.min(8,Math.max(2,Math.ceil(g.facMW/140)+1)),Ae=[],Le=[],rt=[],Ct=[];for(let $e=0;$e<de;$e++){let nt=q?L:L-ie/2+10+$e*((ie-20)/Math.max(1,de-1)),It=X+(q?0:6),ct=q?.35:1;Ae.push([nt,.05,It,6*ct,4.6*ct,4.4*ct]);for(let kt=0;kt<5;kt++)Le.push([nt-2.4*ct+kt*1.2*ct,.4,It+2.6*ct,.16,3.6*ct,.9*ct]);for(let kt=-1;kt<=1;kt++)rt.push([nt+kt*1.7*ct,4.6*ct,It,.22*ct,2.2*ct,.22*ct]),Ct.push([nt+kt*1.7*ct,6.8*ct,It,.34*ct,.34*ct,.34*ct])}if(Oe(V.box,G.steel,Ae,R),Oe(V.box,G.dark,Le,R),Oe(V.cyl,G.concrete,rt,R),Oe(V.ball,G.coral,Ct,R),!q){let $e=[];for(let nt=0;nt<4;nt++){let It=L-ie/2+8+nt*((ie-16)/3);$e.push(It,0,X-16,It,16,X-16,It,16,X-16,It,16,X-4,It,0,X-4,It,16,X-4)}$e.push(L-ie/2+8,14,X-10,L+ie/2-8,14,X-10),re($e,j.steel,R)}let Ge=[],ft=v.halls.slice(0,pn?18:48),Xt=B.minX+4;ft.forEach(($e,nt)=>{let It=$e.x-v.bw/2+(nt===0&&v.nb===1,0)+3,ct=[[L+ie/2,.25,X-10+nt%5*1.2],[Xt-2+nt%5*.8,.25,X-10+nt%5*1.2],[Xt-2+nt%5*.8,.25,$e.z],[It,.25,$e.z]];Ge.push(ct)}),q&&Ge.push([[L+ie/2,.25,X],[ue.heroRack.x,.25,X]]);let Mt=[];if(Ge.forEach($e=>{for(let nt=0;nt<$e.length-1;nt++)Mt.push(...$e[nt],...$e[nt+1])}),re(Mt,j.coral,R),we.lines=[],Ce(g)){let $e=[];for(let nt=-1;nt<=1;nt++){let It=[new b(y.maxX-4,.3,X+nt*1.6),new b(L-ie/2,.3,X+nt*1.6)];$e.push(...It[0].toArray(),...It[1].toArray()),we.lines.push({pts:It,kind:"p",r:.7})}re($e,j.coral,R),ue.line=null}else{let $e=new b(y.maxX+6,0,0),nt=new b(L-ie/2-4,0,X),It=$e.distanceTo(nt),ct=Math.max(2,Math.round(It/140)+1),kt=[],Wi=[],ei=(et,gt,At)=>{let ui=[0,9,18,27,34,38],yi=_t=>4.2+(1.1-4.2)*Math.min(1,_t/34),Tt=_t=>{let mi=_t>=34?.77:yi(_t);return[[et-mi,_t,gt-mi],[et+mi,_t,gt-mi],[et+mi,_t,gt+mi],[et-mi,_t,gt+mi]]};for(let _t=0;_t<ui.length-1;_t++){let mi=Tt(ui[_t]),Xi=Tt(ui[_t+1]);for(let si=0;si<4;si++)At.push(...mi[si],...Xi[si],...mi[si],...mi[(si+1)%4],...mi[si],...Xi[(si+1)%4],...mi[(si+1)%4],...Xi[si])}At.push(et,34,gt-9,et,34,gt+9,et,34,gt-9,et,30,gt-2.5,et,34,gt+9,et,30,gt+2.5,et,38,gt,et,34,gt-9,et,38,gt,et,34,gt+9)},Gt=[];for(let et=0;et<ct;et++){let gt=et/(ct-1),At=$e.x+(nt.x-$e.x)*gt,ti=$e.z+(nt.z-$e.z)*gt;ei(At,ti,kt),Gt.push(new b(At,0,ti))}re(kt,j.steel,R),Oe(V.ball,G.beacon,Gt.map(et=>[et.x,38.6,et.z,.55,.55,.55]),R),[[34,-8.4],[34,8.4],[38,0]].forEach(([et,gt])=>{let At=[];for(let Ot=0;Ot<Gt.length-1;Ot++)for(let Zt=0;Zt<=16;Zt++){let ui=Zt/16,yi=Gt[Ot].clone().lerp(Gt[Ot+1],ui);At.push(new b(yi.x,et-3.4*4*ui*(1-ui)-.6,yi.z+gt))}let ti=[];for(let Ot=0;Ot<At.length-1;Ot++)ti.push(At[Ot].x,At[Ot].y,At[Ot].z,At[Ot+1].x,At[Ot+1].y,At[Ot+1].z);re(ti,j.wire,R),we.lines.push({pts:At,kind:"p",r:1.1})}),ue.line=Gt[Math.floor(Gt.length/2)].clone().setY(40)}if(Ge.slice(v.nb?1:0,pn?8:20).forEach($e=>we.lines.push({pts:$e.map(nt=>new b(...nt)),kind:"p",r:.3})),g.p.gas){let $e=y.minX-24,nt=-2600,It=(y.minZ+y.maxZ)/2,ct=[new b($e,.9,nt),new b($e,.9,It-6),new b($e+6,.9,It),new b(y.minX+2,.9,It)],kt=new ht(new Vc(new Fs(ct,!1,"catmullrom",.05),120,.6,10,!1),G.steel);R.add(kt);let Wi=[];for(let ei=nt;ei<It-10;ei+=24)Wi.push([$e,0,ei,.3,.6,1.4]);Oe(V.box,G.dark,Wi,R),we.lines.push({pts:ct,kind:"g",r:.75}),ue.gas=new b($e,4,Math.max(nt+300,It-420))}else ue.gas=null;return R}let Pe={turbine:{w:54,d:26,h:40,gx:22,gz:26,cap:120,aspect:1.4},aero:{w:30,d:12,h:18,gx:12,gz:14,cap:300,aspect:1.6},cell:{w:8.9,d:2.4,h:2.2,gx:1.4,gz:2.4,cap:pn?1400:3600,aspect:1.3},reactor:{w:270,d:230,h:152,gx:60,gz:60,cap:24,aspect:1.5}};function oe(g,v){let y=R=>v?R===G.coral||R===G.coralDim||R===G.teal||R===G.tealDim||R===G.lamp?G.coralDim:G.ghost:R;return g==="turbine"?[[V.box,y(G.pad),0,0,0,54,.4,26],[V.box,y(G.steel),-18,.4,0,12,6.5,6.5],[V.box,y(G.dark),-18,.4,9.5,6,5,5],[V.box,y(G.hall2),-2,.4,0,20,9,8],[V.box,y(G.steel),-5,9.4,0,10,8,13],[V.box,y(G.dark),-8,3,0,3,7,3],[V.box,y(G.steel),13,.4,0,8,7.5,7.5],[V.cyl,y(G.stack),21,.4,0,4.4,37,4.4],[V.cylOpen,y(G.dark),21,30,0,4.46,1.2,4.46],[V.cylOpen,y(G.coral),21,37,0,4.48,.9,4.48],[V.box,y(G.coralDim),-2,9.1,0,20.2,.25,8.2],[V.box,y(G.lamp),-12.2,6,4.1,.5,.3,.2],[V.box,y(G.lamp),8.2,6,4.1,.5,.3,.2],[V.box,y(G.lamp),-18,6.6,3.35,.5,.3,.2],[V.box,y(G.lamp),-5,17.5,6.6,.6,.3,.2],[V.box,y(G.lamp),17,7.6,3.85,.5,.3,.2]]:g==="aero"?[[V.box,y(G.pad),0,0,0,30,.3,12],[V.box,y(G.hall2),-2,.3,0,14,5.5,4.6],[V.box,y(G.steel),-6,5.8,0,5,4,5.6],[V.box,y(G.steel),-11.5,.3,0,6,4,4],[V.cyl,y(G.dark),8,.3,0,1.7,16,1.7],[V.cylOpen,y(G.coral),8,16.2,0,1.76,.5,1.76],[V.box,y(G.coralDim),-2,5.75,0,14.2,.18,4.8],[V.box,y(G.lamp),-6,3.6,2.35,.4,.25,.15],[V.box,y(G.lamp),3,3.6,2.35,.4,.25,.15]]:g==="cell"?[[V.box,y(G.cell),0,0,0,8.9,2.1,2.4],[V.box,y(G.tealDim),0,1.72,0,8.94,.1,2.44],[V.box,y(G.dark),0,2.1,0,8.6,.14,2.1]]:[[V.box,y(G.pad),0,0,0,270,.5,230],[V.cyl,y(G.concrete),-80,.5,-40,21.5,58,21.5],[V.ball,y(G.concrete),-80,58.5,-40,21.5,11,21.5],[V.cylOpen,y(G.steel),-80,50,-40,21.8,3.2,21.8],[V.box,y(G.concrete),-80,.5,12,50,30,40],[V.box,y(G.hall2),10,.5,-55,92,36,44],[V.box,y(G.wall),10,.5,-20,60,14,20],[V.box,y(G.coralDim),10,34.6,-32.8,92.2,.5,.2],[V.box,y(G.lamp),-20,12,-32.8,1.2,.5,.2],[V.box,y(G.lamp),40,12,-32.8,1.2,.5,.2]]}let se=(()=>{let g=[[0,0],[62,0],[52,40],[40,100],[37,118],[38,136],[41,152],[40.4,152],[36.6,136],[35.8,118],[38.8,100],[50.8,40],[60.8,0]].map(([v,y])=>new le(v,y));return new Bs(g,64)})(),Ce=g=>g.p.shape==="cell"||g.facMW<20;function N(g){let v=new ni;v.name="plant";let y=Pe[g.p.shape],R=!g.many,B=M(R?1:g.build,y.cap),q=B.n,ie=Math.max(1,Math.ceil(Math.sqrt(q*y.aspect*y.d/y.w)));g.p.shape==="cell"&&(ie=Math.max(1,Math.ceil(Math.sqrt(q*3.4)))),ie=Math.min(q,ie);let he=Math.ceil(q/ie),L=g.p.shape==="cell"?8:0,X=Mt=>{let $e=Mt%ie;return $e*(y.w+y.gx)+(L?Math.floor($e/10)*L:0)},fe=Mt=>{let $e=Math.floor(Mt/ie);return $e*(y.d+y.gz)+(L?Math.floor($e/10)*L:0)},de=X(ie-1)+y.w,Ae=fe((he-1)*ie)+y.d,Le=16+(g.p.shape==="reactor"?30:0),rt=ue.sub.c.x-ue.sub.w/2-(Ce(g)?28:Math.max(260,Math.min(700,(de+Ae)*.35))),Ct=rt-de,Ge=-Ae/2,ft={minX:Ct-Le,maxX:rt+Le,minZ:Ge-Le,maxZ:Ge+Ae+Le};Oe(V.box,G.gravel,[[(ft.minX+ft.maxX)/2,0,(ft.minZ+ft.maxZ)/2,ft.maxX-ft.minX,.04,ft.maxZ-ft.minZ]],v);let Xt=Array.from({length:q},(Mt,$e)=>[Ct+X($e)+y.w/2,Ge+fe($e)+y.d/2]);if(oe(g.p.shape,R).forEach(([Mt,$e,nt,It,ct,kt,Wi,ei])=>{if(Oe(Mt,$e,Xt.map(([Gt,ve])=>[Gt+nt,It,ve+ct,kt,Wi,ei]),v),R&&$e===G.ghost){let Gt=new jr(new hl(Mt,25),j.ghost);Gt.position.set(Xt[0][0]+nt,It,Xt[0][1]+ct),Gt.scale.set(kt,Wi,ei),v.add(Gt)}}),Ye.heat=[],Ye.steam=[],g.p.shape==="reactor"){if(Oe(se,R?G.ghost:G.tower,Xt.map(([Mt,$e])=>[Mt+75,.5,$e+55]),v),R){let Mt=new jr(new hl(se,8),j.ghost);Mt.position.set(Xt[0][0]+75,.5,Xt[0][1]+55),v.add(Mt)}Oe(V.ball,G.coral,Xt.flatMap(([Mt,$e])=>[0,1,2,3].map(nt=>[Mt+75+Math.cos(nt*1.57)*41,153,$e+55+Math.sin(nt*1.57)*41,.9,.9,.9])),v),R||Xt.slice(0,8).forEach(([Mt,$e])=>Ye.steam.push(new b(Mt+75,150,$e+55)))}else if(!R&&g.p.shape!=="cell"){let Mt=g.p.shape==="turbine"?21:8,$e=g.p.shape==="turbine"?38:16.6;Xt.slice(0,pn?10:28).forEach(([nt,It])=>Ye.heat.push(new b(nt+Mt,$e,It)))}return ue.plant={c:new b((ft.minX+ft.maxX)/2,0,(ft.minZ+ft.maxZ)/2),w:ft.maxX-ft.minX,d:ft.maxZ-ft.minZ,h:y.h,k:B.k,n:q},ue.P=ft,te.position.set(ue.plant.c.x,y.h*1.4,ue.plant.c.z),te.intensity=R||g.p.shape==="cell"?0:Math.min(24e3,70*Math.sqrt(q)*y.h*y.h/10),{g:v,P:ft}}function ae(g,v,y){let R=new ni;R.name="refs";let B=y.maxX-40,q=y.maxZ+10;Oe(V.box,G.truck,[[B,.9,q,13.6,3.1,2.6]],R),Oe(V.box,G.steel,[[B+8.6,.6,q,2.6,3.2,2.5]],R),Oe(V.box,G.dark,[[B+2,0,q,17,.9,2.4]],R),Oe(V.box,G.coral,[[B-6.85,1.3,q+.9,.08,.25,.3],[B-6.85,1.3,q-.9,.08,.25,.3]],R),ue.truck=new b(B+2,4.5,q),ue.truckTop=new b(B-3.5,4,q+.2);let ie=v.campus,he=v.nb?ie.maxX-55-10:ie.maxX+80,L=v.nb?ie.maxZ+52:0,X=109.7,fe=48.8,de=[];De(de,he-X/2,.08,L-fe/2,he+X/2,.08,L+fe/2);for(let Ae=0;Ae<=10;Ae++){let Le=he-45.72+Ae*9.144;de.push(Le,.08,L-fe/2,Le,.08,L+fe/2)}return re(de.slice(0,24).concat(de.slice(72)),j.field,R),ue.field=new b(he,2.5,L),ue.fieldC=v.nb?new b(he,0,L):null,Oe(V.box,G.road,[[(y.maxX+ie.minX)/2,0,(v.nb?ie.maxZ:6)+8,ie.minX-y.maxX+40,.05,7]],R),R}let ne=Et("#labels"),Ee={token:{r:[.8,4.6]},rack:{r:[2.4,60]},person:{r:[2.2,34]},hall:{r:[22,600]},field:{r:[90,1800]},campus:{r:[160,12e3]},flow:{r:[70,12e3]},sub:{r:[60,900]},plant:{r:[90,2e4]},truck:{r:[25,460]},gas:{r:[140,4e3]}};Object.entries(Ee).forEach(([g,v])=>{let y=document.createElement("div");y.className=`lb lb-${g}`,ne.appendChild(y),v.el=y,v.p=new b,v.on=!1,v.o=0});function ye(g,v){let y=g.c,R=g.p,B=(ie,he,L)=>{Ee[ie].el.innerHTML=he,L&&Ee[ie].p.copy(L),Ee[ie].on=!!L};B("token",`<b>1 token</b><small>${mh(g.jTok)} at the wall</small>`,Ti.position.clone().add(new b(0,.3,0))),B("rack",`<b>${li(y.kw*y.rack,3)} kW</b><small>one ${y.n} rack, ${y.rack} GPUs</small>`,ue.heroRack.clone().add(new b(-.55,bt.h+.05,ue.heroFace*.3))),B("person","<b>1.8 m</b><small>a person, for scale</small>",Bt.position.clone().add(new b(0,1.95,0))),B("hall",v.nb?`<b>${so(g.racks)} racks</b><small>${so(g.chips)} chips${g.halls>1?` in ${mn(g.halls)} halls`:""}</small>`:`<b>${li(g.chips,2)} chips</b><small>less than one rack</small>`,v.nb?ue.hall.c.clone().add(new b(0,kn+5,0)):ue.heroRack.clone().add(new b(0,4.2,0))),B("campus",`<b>${Hn(g.facMW)}</b><small>${v.k>1?`each hall drawn stands for ${mn(v.k)}`:`at the wall, PUE ${Yt.pue.toFixed(2)}`}</small>`,v.nb>1?new b((v.campus.minX+v.campus.maxX)/2,kn+20+(v.campus.maxX-v.campus.minX)*.05,(v.campus.minZ+v.campus.maxZ)/2):null),B("flow",`<b>${ao(g.tps)}</b><small>tokens a second, out to the world</small>`,(v.nb?ue.hall.c.clone():ue.heroRack.clone()).add(new b(0,v.nb?70:9,0))),B("field","<b>110 m</b><small>a football field</small>",v.nb?ue.field:null),B("sub",`<b>Substation</b><small>${Hn(g.facMW)} stepped down</small>`,ue.sub.c.clone().add(new b(0,v.nb?20:4,0)));let q=ue.plant;B("plant",g.many?`<b>${mn(g.build)} ${g.build===1?R.one:R.many}</b><small>${q.k>1?`each one drawn stands for ${mn(q.k)}`:`${Hn(g.build*R.mw)} of ${R.m}`}</small>`:`<b>${$s(g)}</b><small>of one ${R.one}, drawn as a ghost</small>`,q.c.clone().add(new b(0,q.h+14+q.w*.03,0))),B("truck","<b>16 m</b><small>a semi-truck</small>",ue.truck),B("gas","<b>Gas in</b><small>the molecules are the easy part</small>",ue.gas)}let Te=new b,Je=[],pt={cx:0,cy:0,k:1};function _e(){let g=n.getBoundingClientRect(),v=Ae=>{let Le=Et(Ae);if(!Le)return null;let rt=Le.getBoundingClientRect();return rt.width?{l:rt.left-g.left,r:rt.right-g.left,t:rt.top-g.top,b:rt.bottom-g.top}:null},y=v("#nav"),R=v(".title"),B=v("#card"),q=v(".dock"),ie=0,he=an,L=y?Math.max(0,y.b):0,X=Pi;document.body.classList.contains("open")&&Sh()&&(he=an-Et("#console").offsetWidth-24),q&&(X=Math.min(X,q.t-6)),pn?(R&&(L=Math.max(L,R.b)),B&&(X=Math.min(X,B.t-6))):(R&&(L=Math.max(L,R.t+(R.b-R.t)*.45)),B&&(X=Math.min(X,B.t+(B.b-B.t)*.3)),ie=Math.max(R?R.r:0,B?B.r:0)*.38);let fe=Math.max(120,he-ie),de=Math.max(120,X-L);pt={cx:(ie+he)/2,cy:(L+X)/2,k:Math.min(1.55,Math.max(1,Math.pow(Math.max(Pi/de,an/fe*.7),.62)))}}let je=()=>{let g=n.getBoundingClientRect(),v=document.createRange();_e(),Je=dr("#nav, .title h1, .title .ans, .title .kicker, #card, .dock > *, .console").filter(y=>getComputedStyle(y).visibility!=="hidden").map(y=>{let R;return y.matches("h1, .ans")?(v.selectNodeContents(y),R=v.getBoundingClientRect()):R=y.getBoundingClientRect(),{l:R.left-g.left-8,r:R.right-g.left+8,t:R.top-g.top-6,b:R.bottom-g.top+6}}).filter(y=>y.r>y.l&&y.b>y.t)},vt=["plant","campus","hall","rack","token","sub","flow","gas","person","truck","field"];function Ne(g){let v=[];vt.map(y=>Ee[y]).forEach(y=>{let R=0,B=0,q=0,ie=!1;if(y.on){let he=o.position.distanceTo(y.p);if(Te.copy(y.p).project(o),B=(Te.x+1)/2*an,q=(1-Te.y)/2*Pi,Te.z<1&&he>y.r[0]&&he<y.r[1]&&B>-40&&B<an+40&&q>20&&q<Pi){let L=y.el.offsetWidth/2,X=y.el.offsetHeight,fe=(de,Ae)=>Je.some(Le=>B+L>Le.l&&B-L<Le.r&&Ae>Le.t&&de<Le.b)||v.some(Le=>B+L+4>Le.l&&B-L-4<Le.r&&Ae>Le.t&&de<Le.b);fe(q-X,q)?!fe(q,q+X)&&q+X<Pi-10&&(R=1,ie=!0):R=1,R&&v.push({l:B-L,r:B+L,t:ie?q:q-X,b:ie?q+X:q}),R*=Math.min(1,(he-y.r[0])/(y.r[0]*.5+.01),(y.r[1]-he)/(y.r[1]*.25))}}if(y.o+=(R-y.o)*Math.min(1,g*7),y.o<.01){y.el.style.opacity!=="0"&&(y.el.style.opacity="0");return}y.el.style.opacity=y.o.toFixed(3),R&&ie!==y.flip&&(y.flip=ie,y.el.classList.toggle("flip",ie)),y.el.style.transform=`translate(-50%,${y.flip?"0":"-100%"}) translate(${B.toFixed(1)}px,${q.toFixed(1)}px)`})}let st=(()=>{let g=(Me,We,Be)=>{let Lt=Math.min(1,Math.max(0,(Be-Me)/(We-Me)));return Lt*Lt*(3-2*Lt)},de=Me=>Me<=0?.333:Me<.1?.333+.13*Math.sqrt(Math.max(0,1-((.1-Me)/.1)**2)):Me<=.64?.463:Me>=1?0:.463*Math.pow(1-Math.pow((Me-.64)/.36,2.2),.45454545454545453),Ae=Me=>.82+.1*Math.max(0,Math.cos(Me))**2,Le=(Me,We,Be=new b,Lt=0)=>{let dt=de(We)+Lt;return Be.set(dt*Math.sin(Me),We+.09,dt*Math.cos(Me)*Ae(Me))},rt=(Me,We)=>{let Be=Le(Me-.002,We),Lt=Le(Me+.002,We),dt=Le(Me,We-.002),Jt=Le(Me,We+.002);return Lt.sub(Be).cross(Jt.sub(dt)).normalize()},Ct=(Me,We,Be,Lt=0)=>(Me.position.copy(Le(We,Be)).addScaledVector(rt(We,Be),Lt),Me.quaternion.setFromUnitVectors(new b(0,0,1),rt(We,Be)),Me),Ge=[];for(let Me=0;Me<=5;Me++)Ge.push([(.463-.13)*Me/5,0]);for(let Me=1;Me<=16;Me++){let We=-Math.PI/2+Me/16*Math.PI/2;Ge.push([.463-.13+.13*Math.cos(We),.1+.1*Math.sin(We)])}for(let Me=1;Me<=14;Me++)Ge.push([.463,.1+(.64-.1)*Me/14]);for(let Me=1;Me<=40;Me++){let We=Me/40*Math.PI/2;Ge.push([.463*Math.pow(Math.cos(We),2/2.2),.64+.36*Math.pow(Math.sin(We),2/2.2)])}Ge[Ge.length-1][0]=0;let ft=Me=>new ge(Me),Xt={shellLo:ft(7098354),shell:ft(9402111),shellHi:ft(11772671),belly:ft(15986943),bellyEdge:ft(14471935),base:ft(5914582),finHi:ft(10323711),finLo:ft(6637548),footHi:ft(15130623),footLo:ft(12035572)},Mt=Math.asin(.85),$e=(()=>{let We=[],Be=[],Lt=[],dt=new ge;Ge.forEach(([fi,ai])=>{for(let vn=0;vn<=120;vn++){let en=Math.PI+vn/120*Math.PI*2;We.push(fi*Math.sin(en),ai+.09,fi*Math.cos(en)*Ae(en));let Tr=Math.abs(Math.atan2(Math.sin(en),Math.cos(en))),po=(1-g(Mt-.035,Mt+.035,Tr))*(1-g(.955,.985,ai))*(ai<.002?0:1);dt.copy(Xt.shellLo).lerp(Xt.shell,g(0,.45,ai)).lerp(Xt.shellHi,g(.6,1,ai)*.8),ai<.002&&dt.copy(Xt.base);let xr=Xt.belly.clone().lerp(Xt.bellyEdge,Math.max(g(Mt-.45,Mt,Tr)*.85,g(.22,0,ai)*.7));dt.lerp(xr,po),Be.push(dt.r,dt.g,dt.b)}});let Jt=Ge.length,ji=121;for(let fi=0;fi<Jt-1;fi++)for(let ai=0;ai<120;ai++){let vn=fi*ji+ai,en=vn+ji;Lt.push(vn,vn+1,en,vn+1,en+1,en)}let _n=new St;_n.setAttribute("position",new Ze(We,3)),_n.setAttribute("color",new Ze(Be,3)),_n.setIndex(Lt),_n.computeVertexNormals();let bi=_n.attributes.normal;for(let fi=0;fi<Jt;fi++){let ai=fi*ji,vn=ai+120,en=bi.getX(ai)+bi.getX(vn),Tr=bi.getY(ai)+bi.getY(vn),po=bi.getZ(ai)+bi.getZ(vn),xr=Math.hypot(en,Tr,po)||1;if(bi.setXYZ(ai,en/xr,Tr/xr,po/xr),bi.setXYZ(vn,en/xr,Tr/xr,po/xr),fi===0||fi===Jt-1)for(let qn=0;qn<=120;qn++)bi.setXYZ(ai+qn,0,fi?1:-1,0)}for(let fi=0;fi<5;fi++)for(let ai=0;ai<=120;ai++)bi.setXYZ(fi*ji+ai,0,-1,0);return _n})(),nt=(()=>{let Me=[];for(let Jt=0;Jt<=28;Jt++){let ji=Jt/28;Me.push(new le(Math.max(1e-4,.5*Math.pow(Math.sin(Math.PI*Math.pow(ji,1.55)),.72)),-ji))}let We=new Bs(Me,36);We.scale(.17,.56,.27);let Be=We.attributes.position,Lt=[],dt=new ge;for(let Jt=0;Jt<Be.count;Jt++)dt.copy(Xt.finHi).lerp(Xt.finLo,g(0,-.56,Be.getY(Jt))),Lt.push(dt.r,dt.g,dt.b);return We.setAttribute("color",new Ze(Lt,3)),We})(),It=(()=>{let Me=new Ir(1,36,22),We=Me.attributes.position,Be=[],Lt=new ge;for(let dt=0;dt<We.count;dt++)Lt.copy(Xt.footLo).lerp(Xt.footHi,g(-.6,.8,We.getY(dt))),Be.push(Lt.r,Lt.g,Lt.b);return Me.setAttribute("color",new Ze(Be,3)),Me})(),ct=new Ir(1,28,18),kt=new Ns(1,1,1,32),Wi=(Me,We,Be,Lt={})=>{let dt=new eo({vertexColors:!0,roughness:Me,metalness:0,...Lt});return dt.userData.u={uSelf:{value:We},uRim:{value:Be},uRimC:{value:new ge(10475775)},uTint:{value:new ge(0,0,0)}},dt.onBeforeCompile=Jt=>{Object.assign(Jt.uniforms,dt.userData.u),Jt.fragmentShader=Jt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSelf, uRim; uniform vec3 uRimC, uTint;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * uSelf + uTint;`).replace("#include <opaque_fragment>",`outgoingLight += uRimC * uRim * pow(1. - saturate(dot(normal, geometryViewDir)), 3.);
#include <opaque_fragment>`)},dt.customProgramCacheKey=()=>"echo-skin",dt},ei=(Me,We,Be,Lt)=>{let dt=Wi(We,Be,.25,Lt);return dt.vertexColors=!1,dt.color=new ge(Me),dt},Gt={skin:Wi(.52,.21,.3),balloon:Wi(.34,.23,.4),eye:ei(1774896,.22,0),shine:new Ii({color:16777215}),gill:new Ii({color:5190600}),nose:ei(14011383,.6,.2),blush:ei(16752052,.7,.35),hat:ei(4183752,.38,.22),brim:ei(2795933,.45,.18),lamp:new Ii({color:new ge(16773852).multiplyScalar(.95)}),ball:ei(9393204,.6,.15),lace:new Ii({color:15921128}),cart:ei(2242639,.5,.12),cartTrim:new Ii({color:new ge(4183752).multiplyScalar(1.6)}),tire:ei(857116,.8,0),crate:ei(2901344,.5,.12),tray:ei(1582646,.45,.1),off:new Ii({color:1714746}),on:new Ii({color:new ge(4183752).multiplyScalar(2)}),crateGlow:new Ii({color:new ge(4183752).multiplyScalar(.9)}),fan:ei(16029562,.6,.3,{side:qi}),rope:new Cn({color:13227746,transparent:!0,opacity:.5})},ve={x0:16,x1:84,y0:8,y1:48,k:16},et={awake:{box:"M34 10.8 Q50 8.51 66 10.8 C78.16 11.21 82 17.95 82 28.25 C82 37.84 78.16 46 66 46 L34 46 C21.84 46 18 37.84 18 28.25 C18 17.95 21.84 11.21 34 10.8 Z",beat:"M28.88 28.04 H40.53 L42.96 24.84 L46.16 31.23 L49.62 23.42 L52.56 30.03 L54.61 28.04 H71.12",teeth:["M26.96 15.47 C26.96 13.28 28.96 12.25 31.96 12.1 Q50 10.89 68.04 12.1 C71.04 12.25 73.04 13.28 73.04 15.47 C73.04 18.35 70.74 19.3 67.28 19.3 C63.82 19.3 62.32 18.74 61.52 17.03 C60.72 18.74 59.22 19.3 55.76 19.3 C52.3 19.3 50.8 18.74 50 17.03 C49.2 18.74 47.7 19.3 44.24 19.3 C40.78 19.3 39.28 18.74 38.48 17.03 C37.68 18.74 36.18 19.3 32.72 19.3 C29.26 19.3 26.96 18.35 26.96 15.47 Z","M26.96 41.03 C26.96 43.22 28.96 44.25 31.96 44.4 Q50 45.61 68.04 44.4 C71.04 44.25 73.04 43.22 73.04 41.03 C73.04 38.15 70.74 37.2 67.28 37.2 C63.82 37.2 62.32 37.76 61.52 39.47 C60.72 37.76 59.22 37.2 55.76 37.2 C52.3 37.2 50.8 37.76 50 39.47 C49.2 37.76 47.7 37.2 44.24 37.2 C40.78 37.2 39.28 37.76 38.48 39.47 C37.68 37.76 36.18 37.2 32.72 37.2 C29.26 37.2 26.96 38.15 26.96 41.03 Z"]},sleep:{box:"M37.5 20.13 Q50 19.1 62.5 20.13 C72 20.32 75 23.36 75 28 C75 32.32 72 36 62.5 36 L37.5 36 C28 36 25 32.32 25 28 C25 23.36 28 20.32 37.5 20.13 Z",beat:"M33.5 27.9 H42.6 L44.5 26.46 L47 29.34 L49.7 25.82 L52 28.8 L53.6 27.9 H66.5",teeth:["M32 22.24 C32 21.25 34 20.87 37 20.72 Q50 20.18 63 20.72 C66 20.87 68 21.25 68 22.24 C68 23.54 66.2 23.97 63.5 23.97 C60.8 23.97 59.8 23.71 59 22.94 C58.2 23.71 57.2 23.97 54.5 23.97 C51.8 23.97 50.8 23.71 50 22.94 C49.2 23.71 48.2 23.97 45.5 23.97 C42.8 23.97 41.8 23.71 41 22.94 C40.2 23.71 39.2 23.97 36.5 23.97 C33.8 23.97 32 23.54 32 22.24 Z","M32 33.76 C32 34.75 34 35.13 37 35.28 Q50 35.82 63 35.28 C66 35.13 68 34.75 68 33.76 C68 32.46 66.2 32.03 63.5 32.03 C60.8 32.03 59.8 32.29 59 33.06 C58.2 32.29 57.2 32.03 54.5 32.03 C51.8 32.03 50.8 32.29 50 33.06 C49.2 32.29 48.2 32.03 45.5 32.03 C42.8 32.03 41.8 32.29 41 33.06 C40.2 32.29 39.2 32.03 36.5 32.03 C33.8 32.03 32 32.46 32 33.76 Z"]}},gt=(Me,We)=>Qe((ve.x1-ve.x0)*ve.k,(ve.y1-ve.y0)*ve.k,Be=>{if(Be.setTransform(ve.k,0,0,ve.k,-ve.x0*ve.k,-ve.y0*ve.k),We){Be.lineJoin=Be.lineCap="round",Be.strokeStyle="#fff",[[4.4,.07],[3,.14],[2,.3],[1.3,1]].forEach(([Jt,ji])=>{Be.globalAlpha=ji,Be.lineWidth=Jt,Be.stroke(new Path2D(Me.beat))});return}let Lt=new Path2D(Me.box);Be.fillStyle="#241a3a",Be.fill(Lt),Be.save(),Be.clip(Lt);let dt=Be.createLinearGradient(0,8,0,46);dt.addColorStop(0,"rgba(160,150,255,.22)"),dt.addColorStop(.45,"rgba(160,150,255,0)"),dt.addColorStop(1,"rgba(0,0,0,.25)"),Be.fillStyle=dt,Be.fillRect(16,8,68,40),Be.restore(),Be.fillStyle="#ffffff",Me.teeth.forEach(Jt=>Be.fill(new Path2D(Jt))),Be.lineJoin=Be.lineCap="round",Be.strokeStyle="rgba(79,210,255,.45)",Be.lineWidth=1.3,Be.stroke(new Path2D(Me.beat)),Be.strokeStyle="rgba(255,255,255,.07)",Be.lineWidth=.8,Be.stroke(Lt)}),At={awake:gt(et.awake),sleep:gt(et.sleep),glow:gt(et.awake,!0),glowSleep:gt(et.sleep,!0)};Object.values(At).forEach(Me=>{Me.anisotropy=8}),At.awake.colorSpace=At.sleep.colorSpace=Zi;let ti=Me=>{let We=new ur(1,1,36,18),Be=We.attributes.position,Lt=new b;for(let dt=0;dt<Be.count;dt++){let Jt=ve.x0+(Be.getX(dt)+.5)*(ve.x1-ve.x0),ji=ve.y1-(Be.getY(dt)+.5)*(ve.y1-ve.y0),_n=(Jt-50)*.0105,bi=(95-ji)/94.5,fi=de(bi),ai=Math.asin(Math.max(-.985,Math.min(.985,_n/Math.max(fi,.001))));Le(ai,bi,Lt,Me),Be.setXYZ(dt,Lt.x,Lt.y,Lt.z)}return We.computeVertexNormals(),We},Ot=ti(.004),Zt=ti(.007),ui=()=>new Qt({uniforms:{map:{value:At.glow},color:{value:new ge(5231359).multiplyScalar(1.5)},t:{value:0},amp:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D map; uniform vec3 color; uniform float t, amp; varying vec2 vUv;
        void main(){ float a = texture2D(map, vUv).a; float x = (vUv.x - .19) / .62; float d = fract(t) * 1.5 - .2 - x;
          float trail = d >= 0. ? exp(-d * 4.5) : exp(d * 50.); float k = a * (.22 + 1.25 * trail) * amp;
          if (k < .003) discard; gl_FragColor = vec4(color * k, k); }`,transparent:!0,depthWrite:!1,blending:Kn}),yi=Qe(128,128,Me=>{let We=Me.createRadialGradient(64,64,0,64,64,64);We.addColorStop(0,"rgba(0,0,0,.55)"),We.addColorStop(.55,"rgba(0,0,0,.28)"),We.addColorStop(1,"rgba(0,0,0,0)"),Me.fillStyle=We,Me.fillRect(0,0,128,128)}),Tt=new ur(1,1);Tt.rotateX(-Math.PI/2);let _t=(Me,We,Be,Lt,dt,Jt,ji,_n,bi)=>{let fi=new ht(Me,We);return fi.position.set(Be,Lt,dt),fi.scale.set(Jt,ji??Jt,_n??Jt),bi&&bi.add(fi),fi},mi=(()=>{let Me=[[0,.29],[.07,.287],[.14,.276],[.2,.258],[.25,.232],[.29,.2],[.32,.162],[.34,.118],[.352,.07],[.357,.03],[.36,.012],[.4,.006],[.44,0],[.462,-.008],[.468,-.02],[.458,-.028],[.43,-.022],[.37,-.014],[.33,-.01]],We=new Bs(Me.map(([Be,Lt])=>new le(Be,Lt)),64);return We.scale(1,1,.96),We})();function Xi(Me={}){let We=new ni,Be=new ni;We.add(Be);let Lt=Me.shadow!==!1?_t(Tt,new Ii({map:yi,transparent:!0,depthWrite:!1,opacity:.9}),0,.006,.05,1.05,1,.95,We):null,dt=Me.mode==="balloon"?Gt.balloon:Gt.skin,Jt=new ht($e,dt);Be.add(Jt);let ji=new ht(Ot,new Ii({map:Me.sleep?At.sleep:At.awake,color:12894930,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ji.renderOrder=3,Be.add(ji);let _n=new ht(Zt,ui());_n.renderOrder=4,Me.sleep&&(_n.material.uniforms.map.value=At.glowSleep),Be.add(_n);let bi=new ni;bi.position.y=.805+.09,Be.add(bi),[-1,1].forEach(Bi=>{let ii=Ct(new ht(ct,Gt.eye),Bi*1.07,.805,-.006);ii.position.y-=.805+.09,ii.scale.set(.04,.047,.026),bi.add(ii);let mo=rt(Bi*1.07,.805),oa=new ht(ct,Gt.shine);oa.position.copy(ii.position).addScaledVector(mo,.019).add(new b(-Bi*.011,.015,.007)),oa.scale.setScalar(.012),bi.add(oa)}),[-1,1].forEach(Bi=>[.575,.54].forEach(ii=>{let mo=Ct(new ht(new cl(.0055,.026,4,10),Gt.gill),Bi*1.2,ii,.001),oa=Le(Bi*1.2+.01,ii).sub(Le(Bi*1.2-.01,ii)).normalize();mo.quaternion.setFromUnitVectors(new b(0,1,0),oa),Be.add(mo)})),[-1,1].forEach(Bi=>{let ii=Ct(new ht(ct,Gt.nose),Bi*.36,.93,-.002);ii.scale.set(.013,.009,.006),Be.add(ii)});let fi=[-1,1].map(Bi=>{let ii=Ct(new ht(ct,Gt.blush),Bi*.82,.66,-.002);return ii.scale.set(.05,.026,.008),ii.visible=!1,Be.add(ii),ii}),ai=Bi=>{let ii=new ni;ii.position.set(Bi*.44,.62+.09,.02),Be.add(ii);let mo=new ht(nt,dt);return mo.position.set(Bi*.025,0,0),ii.add(mo),ii.rotation.z=Bi*.14,ii},vn=ai(-1),en=ai(1),Tr=Bi=>{let ii=new ni;return ii.position.set(Bi*.2,.1,.06),Be.add(ii),Me.mode==="sit"?_t(It,dt,0,-.02,.09,.135,.13,.15,ii):_t(It,dt,0,-.01,.06,.19,.1,.21,ii),ii},po=Tr(-1),xr=Tr(1),qn=null,Ch=null;if(Me.hat){qn=new ni,qn.position.set(0,.91+.09,.01),qn.rotation.x=-.07,Be.add(qn);let Bi=new ht(mi,Gt.hat);qn.add(Bi),_t(kt,Gt.brim,0,.12,.33,.055,.03,.055,qn).rotation.x=Math.PI/2-.35,Ch=_t(ct,Gt.lamp,0,.125,.345,.036,.036,.016,qn),Ch.rotation.x=-.35}let Ku=null;return Me.ball&&(Ku=_t(ct,Gt.ball,0,-.5,.12,.1,.065,.065,en),_t(kt,Gt.lace,0,-.5+.06,.12,.004,.02,.05,en).rotation.z=Math.PI/2),{root:We,body:Be,shell:Jt,visor:ji,pulse:_n,eyes:bi,finL:vn,finR:en,footL:po,footR:xr,hat:qn,lamp:Ch,ball:Ku,blush:fi,shadow:Lt,o:Me,seed:Math.random()*20,hop:-1,wave:-1,cheer:-1,excite:0,yaw:0,pitch:0,beatT:Math.random(),nextBlink:1+Math.random()*3,blinkT:-1,mode:Me.mode||"stand",sleep:!!Me.sleep}}return{make:Xi,mat:Gt,m:_t,sphere:ct,cylG:kt,setSleep:(Me,We)=>{Me.sleep!==We&&(Me.sleep=We,Me.visor.material.map=We?At.sleep:At.awake,Me.pulse.material.uniforms.map.value=We?At.glowSleep:At.glow,Me.visor.material.needsUpdate=!0)},LIFT:.09}})();function Ri(){let g=new ni,v=st.mat,y=st.m,R=new yn(1,1,1);y(R,v.cart,0,.3,0,.78,.22,1.25,g),y(R,v.cartTrim,0,.3,.63,.8,.04,.02,g),y(R,v.crate,0,.58,.28,.62,.34,.5,g),y(R,v.crateGlow,0,.76,.28,.5,.02,.38,g),[[-.4,.45],[.4,.45],[-.4,-.42],[.4,-.42]].forEach(([q,ie])=>{let he=y(st.cylG,v.tire,q,.14,ie,.14,.08,.14,g);he.rotation.z=Math.PI/2}),y(st.sphere,v.lamp,0,.34,.66,.06,.045,.02,g),y(st.cylG,v.cart,-.3,.85,-.5,.015,.9,.015,g);let B=y(st.sphere,G.beacon,-.3,1.32,-.5,.05,.05,.05,g);return{g,beacon:B}}let hi={},Qs=new ni;r.add(Qs);let lo=10,zo=new St;zo.setAttribute("position",new Ze(new Float32Array(6*lo*2*3),3).setUsage(qa));let js=new jr(zo,st.mat.rope);js.frustumCulled=!1,r.add(js);let on=gn(48,xi(ri,new ge(9300191).multiplyScalar(1.6),{blending:Kn}));on.st.forEach(g=>{g.age=g.life=1});function br(g){let v=g.root.scale.x;g.root.updateMatrixWorld();let y=new b(0,.8,.2).applyMatrix4(g.root.matrixWorld),R=0;for(let B of on.st){if(B.age<B.life)continue;let q=Math.random()*Math.PI*2,ie=.5+Math.random();if(B.x=y.x,B.y=y.y,B.z=y.z,B.vx=Math.cos(q)*v*1.4,B.vz=Math.sin(q)*v*1.4,B.vy=ie*v*1.6,B.age=0,B.life=.7+Math.random()*.4,B.s0=v*.09,B.s1=v*.02,B.gr=v*2.4,++R>=12)break}}{let g=(he,L)=>{let X=st.make(L);return X.k=he,Qs.add(X.root),hi[he]=X,X};g("sitter",{mode:"sit",shadow:!1});let v=g("tech",{mode:"tech",hat:!0});v.tray=new ni,v.root.add(v.tray),st.m(new yn(1,1,1),st.mat.tray,0,0,0,.5,.05,.62,v.tray),v.led=st.m(new yn(1,1,1),st.mat.off,0,0,-.315,.42,.025,.012,v.tray);let y=g("cart",{mode:"cart",shadow:!1});y.cart=Ri(),y.root.add(y.cart.g),g("campus",{mode:"balloon",shadow:!1}),g("plant",{mode:"balloon",hat:!0,shadow:!1}),g("rider",{mode:"sit",shadow:!1}),g("runner",{mode:"run",ball:!0});let R=g("hot",{mode:"hot"});R.fan=new ni,R.fan.position.set(.02,-.5,.1),R.finL.add(R.fan);let B=new Dc(1,24,0,Math.PI),q=new ht(B,st.mat.fan);q.scale.setScalar(.22),q.rotation.y=Math.PI/2,R.fan.add(q),st.m(st.cylG,st.mat.fan,0,-.06,0,.012,.14,.012,R.fan);let ie=Qe(64,64,he=>{he.fillStyle="#fff",he.font='900 52px "Big Shoulders Display","Arial Narrow",sans-serif',he.textAlign="center",he.textBaseline="middle",he.fillText("z",32,34)});hi.plant.zs=[0,1,2].map(()=>{let he=new As(new Qr({map:ie,color:new ge(13624319),transparent:!0,depthWrite:!1}));return he.visible=!1,r.add(he),he})}function ea(g){let v=hi,y=ue.heroRack,R=ue.heroFace||1;v.sitter.root.position.set(y.x-.12*R,y.y+bt.h,y.z+R*(bt.d/2-.2)),v.sitter.root.rotation.y=R>0?0:Math.PI,v.sitter.root.scale.setScalar(.62);let B=ue.heroHall,q=B&&(B.racks.find(fe=>fe.line===0&&Math.abs(fe.x-(B.heroX+7.2))<.31)||B.racks.find(fe=>fe.line===0&&Math.abs(fe.x-(B.heroX+3.6))<.31));v.tech.root.visible=!!q,q&&(v.tech.root.position.set(B.ix+q.x,.2,B.iz+q.z+R*(bt.d/2+.78)),v.tech.root.rotation.y=R>0?Math.PI:0,v.tech.root.scale.setScalar(.95)),v.cart.root.visible=!!(B&&B.lines>=3),B&&(v.cart.path={x:B.ix,z0:B.iz+B.inD/2-dh-2*bt.d-yl-1,z1:B.iz-B.inD/2+1.6},v.cart.root.scale.setScalar(1));let ie=it.campus,he=it.nb>0;v.campus.anchor=he?new b(ie.minX+(ie.maxX-ie.minX)*.62,0,ie.minZ-6):new b(y.x-1.4,.2,y.z-.9),v.campus.size=he?Math.min(46,30+(ie.maxX-ie.minX)*.02):1.15,v.campus.lift=he?30+v.campus.size*.5:4.4,v.campus.drift=he?new b(4,0,-10):new b(-.5,0,.4);let L=ue.plant,X=ue.P;if(v.plant.anchor=new b(X.maxX-8,0,X.minZ+8),v.plant.size=g.p.shape==="reactor"?56:g.p.shape==="cell"?12:g.p.shape==="aero"?20:30,v.plant.lift=L.h+v.plant.size*.75+(g.p.shape==="cell"?6:10),v.plant.drift=new b(-v.plant.size*.5,0,v.plant.size*.4),v.plant.sleep&&g.many&&(v.plant.cheer=performance.now()),st.setSleep(v.plant,!g.many),v.hot.root.visible=!!B,B){let fe=it.halls[1];fe?v.hot.root.position.set(fe.x-it.bw/2+12+(it.bw-20)/6*.5,kn+.06,fe.z):v.hot.root.position.set(B.ix-B.inW/2-fr/2,tr+.2,B.iz+2),v.hot.root.rotation.y=.5,v.hot.root.scale.setScalar(1.1)}v.hot.pue=Yt.pue,v.hot.blush.forEach(fe=>{fe.visible=Yt.pue>=1.3}),v.rider.root.position.copy(ue.truckTop),v.rider.root.rotation.y=0,v.rider.root.scale.setScalar(1.05),v.runner.root.visible=!!ue.fieldC,ue.fieldC&&(v.runner.path={x0:ue.fieldC.x-46,x1:ue.fieldC.x+46,z:ue.fieldC.z+6}),Er.k&&Rl()}let ir=new b,nr=new b,co=(g,v)=>{nr.copy(v),g.root.worldToLocal(nr);let y=Math.atan2(nr.x,nr.z),R=Math.atan2(nr.y-.8,Math.hypot(nr.x,nr.z));return{yaw:y,pitch:R,d:nr.length()}},ho=(g,v,y)=>Math.min(y,Math.max(v,g));function wl(g,v){let y=hi,R=g/1e3,B=bn,q=st.LIFT,ie=0,he=zo.attributes.position.array;Object.values(y).forEach(L=>{if(!L.root.visible)return;let X=B?L.seed:R+L.seed,fe=L.root.scale.x;!B&&!L.sleep&&(L.nextBlink-=v,L.nextBlink<=0&&(L.blinkT=0,L.nextBlink=Math.random()<.25?.32:2.2+Math.random()*3.6),L.blinkT>=0&&(L.blinkT+=v,L.blinkT>.16&&(L.blinkT=-1))),L.eyes.scale.y=L.sleep?.14:L.blinkT>=0?.12+Math.abs(L.blinkT-.08)/.08*.88:1,L.excite=Math.max(0,L.excite-v*.35),L.beatT+=B?0:v*(L.sleep?.35:.75+L.excite*1.4),L.pulse.material.uniforms.t.value=B?.55:L.beatT,L.pulse.material.uniforms.amp.value=L.sleep?.55:1;let de=B?0:Math.sin(X*2.1),Ae=Math.sin(X*2.4)*.01,Le=B?0:Math.sin(X*1.9)*.06,rt=0,Ct=0,Ge=0,ft=0;L.finL.rotation.set(0,0,-.14-Le),L.finR.rotation.set(0,0,.14+Le),L.footL.rotation.set(0,0,0),L.footR.rotation.set(0,0,0),L.footL.position.set(-.2,.1,.06),L.footR.position.set(.2,.1,.06);let Xt=co(L,o.position),Mt=ho(1-(Xt.d-3)/10,0,1),$e=Xt,nt=.7;if(L.mode==="sit"){if(rt=-q,L.footL.position.set(-.2,.07,.36),L.footR.position.set(.2,.07,.36),L.footL.rotation.x=1+Math.sin(X*3.2)*.4,L.footR.rotation.x=1+Math.sin(X*3.2+2.2)*.4,L.k==="sitter"){let ve=B?0:Math.max(0,Math.sin(X*.9))**6;L.finR.rotation.set(-1*ve,0,.14+Le+1.4*ve),X%9<6||Mt<.2?($e=co(L,Ti.position),Ge=1,nt=.9):Ge=Mt,Ct=ve*.12}else{let ve=B?0:Math.max(0,Math.sin(X*.7))**4;L.finL.rotation.set(0,0,-.14-2.4*ve+Math.sin(X*9)*.25*ve),Ge=Mt}Ae*=.4}else if(L.mode==="tech"){let ve=X%7/7,et=ve<.17?ve/.17:ve<.4?1:ve<.57?1-(ve-.4)/.17:0;L.tray.position.set(0,.66,.62-.34*(1-et)+.05),L.finL.rotation.set(-1.25,0,-.32),L.finR.rotation.set(-1.25,0,.32),Ct=.1-.12*et,L.body.position.z=-.12*et,L.led.material=et<.02&&ve>.6?st.mat.on:st.mat.off,Ge=ve>.7?Mt:0,ve>.7&&Mt>.3&&L.finR.rotation.set(-.2,0,.3+Math.max(0,Math.sin((ve-.7)/.3*Math.PI))*2.2)}else if(L.mode==="cart"){let ve=L.path;if(ve){let et=Math.abs(ve.z1-ve.z0),gt=2.4,At=et/gt+1.2,ti=2*At,Ot=B?.3:(R*1+L.seed)%ti,Zt,ui;if(Ot<At){let yi=Math.min(1,Ot/(et/gt));Zt=ve.z0+(ve.z1-ve.z0)*yi,ui=Math.sign(ve.z1-ve.z0),Ot>et/gt&&(ui*=Math.cos(Math.min(1,(Ot-et/gt)/1.2)*Math.PI))}else{let yi=Math.min(1,(Ot-At)/(et/gt));Zt=ve.z1+(ve.z0-ve.z1)*yi,ui=Math.sign(ve.z0-ve.z1),Ot-At>et/gt&&(ui*=Math.cos(Math.min(1,(Ot-At-et/gt)/1.2)*Math.PI))}L.root.position.set(ve.x+.2,.2,Zt),L.root.rotation.y=ui>=0?0:Math.PI}L.finL.rotation.set(-1.1,0,-.2),L.finR.rotation.set(-1.1,0,.2),L.cart.beacon.visible=B||Math.sin(R*9)>0,rt=.41-q*.82,L.body.position.z=-.38,Ae=Math.abs(Math.sin(X*7))*.01,Ge=Mt*.6}else if(L.mode==="balloon"){let ve=L.size||20,et=B?0:Math.sin(X*.23)*.6+Math.sin(X*.61+2)*.4,gt=B?0:Math.sin(X*.35)*.5,At=B?0:Math.sin(X*.27+1)*.5;L.root.scale.setScalar(ve),L.root.position.set(L.anchor.x+L.drift.x*(1+gt*.15+et*.08),L.anchor.y+L.lift+(B?0:Math.sin(X*.6)*ve*.045),L.anchor.z+L.drift.z*(1+At*.15));let ti=0;if(L.cheer>=0){let Zt=(g-L.cheer)/1800;Zt>=1?L.cheer=-1:ti=Zt}ft=ti?(1-Math.pow(1-ti,3))*Math.PI*2:0,L.root.rotation.set(gt*.06+et*.03,.5+gt*.25+ft,At*.05),L.root.updateMatrixWorld();let Ot=B?0:Math.sin(X*1.1);L.finL.rotation.set(Ot*.25,0,-.3-Math.sin(X*.8)*.14-(ti?Math.sin(ti*Math.PI)*2.2:0)),L.finR.rotation.set(-Ot*.25,0,.3+Math.sin(X*.8+1)*.14+(ti?Math.sin(ti*Math.PI)*2.2:0)),L.footL.rotation.x=.3+Ot*.15,L.footR.rotation.x=.3-Ot*.15,Ae=0,Ge=Mt*.5,nt=.5,L.zs&&L.zs.forEach((Zt,ui)=>{if(Zt.visible=L.sleep,!L.sleep)return;let yi=(B?.3*ui:R*.35+ui/3)%1;ir.set(.32+yi*.5,1.15+yi*.7,.1).applyMatrix4(L.root.matrixWorld),Zt.position.copy(ir),Zt.scale.setScalar(ve*(.14+yi*.16)),Zt.material.opacity=Math.sin(Math.PI*yi)*.9}),[[-.3,.2],[.3,.2],[0,-.28]].forEach(([Zt,ui],yi)=>{let Tt=new b(Zt,q+.02,ui).applyMatrix4(L.root.matrixWorld),_t=new b(L.anchor.x+(yi-1)*ve*.06,L.anchor.y+.05,L.anchor.z+(yi===2?-ve*.05:ve*.03)),mi=ve*(.05+.02*et),Xi=Tt.clone();for(let si=1;si<=lo;si++){let Me=si/lo,We=Tt.clone().lerp(_t,Me),Be=Math.sin(Math.PI*Me)*mi;We.x+=Be*.8,We.z-=Be*.5,he.set([Xi.x,Xi.y,Xi.z,We.x,We.y,We.z],ie),ie+=6,Xi=We}})}else if(L.mode==="hot"){let ve=3+(L.pue-1)*40;L.finL.rotation.set(-.6,0,-.9-Math.abs(Math.sin(X*ve*.5))*.5),L.fan.rotation.set(0,0,Math.sin(X*ve)*.5),L.body.rotation.z=Math.sin(X*.8)*.03,Ge=Mt*.8}else if(L.mode==="run"){let ve=L.path;if(ve){let gt=ve.x1-ve.x0,At=5.2,ti=gt/At,Ot=B?.2:(R+L.seed)%(2*ti),Zt=Ot<ti,ui=Zt?Ot/ti:(Ot-ti)/ti;L.root.position.set(Zt?ve.x0+gt*ui:ve.x1-gt*ui,0,ve.z),L.root.rotation.y=Zt?Math.PI/2:-Math.PI/2}let et=X*11;L.footL.rotation.x=Math.sin(et)*.7,L.footR.rotation.x=-Math.sin(et)*.7,L.finL.rotation.set(Math.sin(et)*.6,0,-.25),L.finR.rotation.set(-.5,0,.55),Ct=.16,Ae=Math.abs(Math.sin(et))*.06}else{let ve=Math.sin(X*.9);L.footL.rotation.x=Math.max(0,ve)*.25,L.footR.rotation.x=Math.max(0,-ve)*.25,Ge=Mt}if(L.wave>=0){let ve=(g-L.wave)/1400;if(ve>=1)L.wave=-1;else{let et=Math.sin(Math.PI*Math.min(1,ve*1.6))**.5*(ve<.85?1:(1-ve)/.15);L.finL.rotation.set(-.2*et,0,-.14-2.5*et+Math.sin(ve*28)*.3*et),Ge=Math.max(Ge,1),$e=Xt,nt=.9}}let It=Ge?ho($e.yaw,-nt,nt)*Ge:0,ct=Ge?ho($e.pitch,-.3,.35)*Ge:0,kt=Math.min(1,v*(B?60:3.2));L.yaw+=(It-L.yaw)*kt,L.pitch+=(ct-L.pitch)*kt,L.body.rotation.y=L.yaw,L.body.rotation.x=Ct-L.pitch*.35,L.mode!=="tech"&&L.mode!=="cart"&&(L.body.position.z=0);let Wi=0,ei=0;if(L.hop>=0){let ve=(g-L.hop)/700;ve>=1?L.hop=-1:(Wi=Math.sin(Math.PI*ho((ve-.12)/.76,0,1))*.34,ei=ve<.12?-Math.sin(ve/.12*Math.PI)*.1:ve>.88?-Math.sin((ve-.88)/.12*Math.PI)*.08:.04)}let Gt=L.mode==="cart"?.82:1;if(L.body.scale.set(Gt*(1-.012*de-ei*.6),Gt*(1+.016*de+ei),Gt*(1-.012*de-ei*.6)),L.body.position.y=rt+Ae+Wi,L.shadow){let ve=1-Wi*1.3;L.shadow.scale.set(1.05*ve,1,.95*ve),L.shadow.material.opacity=.9*ve}});for(let L=ie;L<he.length;L++)he[L]=0;zo.attributes.position.needsUpdate=!0;for(let L=0;L<on.n;L++){let X=on.st[L];if(X.age>=X.life){on.alpha[L]=0;continue}X.age+=v;let fe=X.age,de=fe/X.life;on.pos[L*3]=X.x+X.vx*fe,on.pos[L*3+1]=X.y+X.vy*fe-X.gr*fe*fe,on.pos[L*3+2]=X.z+X.vz*fe,on.size[L]=X.s0+(X.s1-X.s0)*de,on.alpha[L]=(1-de)*.95}on.g.attributes.position.needsUpdate=!0,on.g.attributes.aSize.needsUpdate=!0,on.g.attributes.aAlpha.needsUpdate=!0}let sn=document.createElement("div");sn.className="bubble3d",sn.setAttribute("role","status"),ne.parentNode.appendChild(sn);let Er={k:null,until:0};function Al(g){let v=Mh,y=v.p,R=li(v.c.kw*v.c.rack,3);return{sitter:`That token cost ${mh(v.jTok)}. Worth it.`,tech:`Hot swap! This rack draws ${R} kW.`,cart:`Delivering ${ao(v.tps)} tokens a second.`,campus:it.nb?`${Hn(v.facMW)} and counting!`:`It\u2019s a party: ${li(v.chips,2)} chips\u2019 worth.`,plant:v.many?`${mn(v.build)} ${v.build===1?y.one:y.many}, coming up.`:`I only need ${$s(v)} of this one. Zzz.`,hot:Yt.pue>=1.3?`PUE ${Yt.pue.toFixed(2)}. It\u2019s getting hot up here.`:`PUE ${Yt.pue.toFixed(2)}. Cooling adds ${Math.round((Yt.pue-1)*100)}%.`,rider:y.gas?"Next stop: the turbine queue.":"Special delivery!",runner:"110 meters. I paced it out."}[g]}function uo(g,v,y=3200){let R=hi[g];R&&(Er.k=g,Er.until=performance.now()+y,sn.textContent=v||Al(g),sn.classList.add("on"),bn||(R.hop=performance.now(),R.excite=1,br(R)))}function Rl(){let g=Er.k;if(!g)return;let v=hi[g];if(performance.now()>Er.until||!v.root.visible){sn.classList.remove("on"),performance.now()>Er.until+400&&(Er.k=null);return}ir.set(0,v.hat?1.36:1.2,0).applyMatrix4(v.root.matrixWorld).project(o);let y=(ir.x+1)/2*an,R=(1-ir.y)/2*Pi,B=ir.z>1||y<-60||y>an+60||R<-40||R>Pi+40;sn.style.opacity=B?"0":"";let q=sn.offsetWidth,ie=sn.offsetHeight,he=Math.min(an-q-12,Math.max(12,y-18)),L=R;for(let X=0;X<3;X++){let fe=Je.find(de=>he+q>de.l&&he<de.r&&L>de.t&&L-ie<de.b);if(!fe)break;L=fe.t<Pi/2?fe.b+ie+10:fe.t-10}sn.style.transform=`translate(${he.toFixed(1)}px,${L.toFixed(1)}px) translate(0,-100%)`}function yh(g){let v=hi[g],y=v.root.scale.x;v.root.updateMatrixWorld();let R=new b(0,v.mode==="sit"?.5:.62,0).applyMatrix4(v.root.matrixWorld),B=v.mode==="tech"?ue.heroFace>0?1.3:Math.PI+1.3:v.mode==="cart"?v.root.rotation.y+.25:v.mode==="run"?v.root.rotation.y+.75:v.root.rotation.y+.38,q=v.mode==="balloon"?y*3.4:v.mode==="cart"?5.5:v.mode==="run"?7:v.mode==="hot"?6:Math.max(3.2,y*4.2);return{target:R,dist:q,az:B,el:v.mode==="balloon"?.05:v.mode==="cart"?.3:.16,follow:v.mode==="cart"||v.mode==="run"?g:null}}function bh(g){let v=hi[g],y=v.root.scale.x,R=o.position.distanceTo(ir.set(0,.5,0).applyMatrix4(v.root.matrixWorld));return y/(2*R*Math.tan(o.fov*Math.PI/360))*Pi}function Cl(g){let v=null,y=1/0;return Object.values(hi).forEach(R=>{if(!R.root.visible)return;let B=R.root.scale.x,q=ir.set(0,.6,0).applyMatrix4(R.root.matrixWorld),ie=2*o.position.distanceTo(q)*Math.tan(o.fov*Math.PI/360)/Pi,he=new $i(q.clone(),Math.max(.66*B*(R.mode==="cart"?1.4:1),ie*16));if(g.intersectsSphere(he)){let L=g.origin.distanceTo(q);L<y&&(y=L,v=R.k)}}),v}function S(){let g=new nn().setFromPoints([new b(ue.plant.c.x-ue.plant.w/2,0,ue.plant.c.z-ue.plant.d/2),new b(it.campus.maxX,0,it.campus.maxZ),new b(it.campus.minX,0,it.campus.minZ),new b(ue.plant.c.x+ue.plant.w/2,0,ue.plant.c.z+ue.plant.d/2)]);return ue.field&&it.nb&&g.expandByPoint(ue.field.clone().add(new b(60,0,30))),g}function O(g){let v=(fe,de,Ae,Le)=>({target:fe,dist:de,az:Ae,el:Le}),y=S(),R=y.getSize(new b),B=y.getCenter(new b),q=pt.k,ie=1,he=ue.heroFace||1,L=he>0?0:Math.PI,X=ue.heroRack;if(g==="token")return v(new b(X.x+.1*he,2.86,X.z+he*(bt.d/2+.1)),2.5*q,L-.32,.1);if(g==="rack")return v(new b(X.x+.45,2.05,X.z+he*(bt.d/2+.45)),5.1*q,L-.3,.05);if(g==="hall")return it.nb?v(ue.hall.c.clone().add(new b(0,1,0)),(Math.max(ue.hall.w,ue.hall.d)*1.12+16)*q,.45,.66):v(ue.heroRack.clone().add(new b(0,1,0)),14*q,.6,.5);if(g==="campus"){let fe=it.campus,de=fe.maxX-fe.minX,Ae=fe.maxZ-fe.minZ;return v(new b((fe.minX+fe.maxX)/2,0,(fe.minZ+fe.maxZ)/2+Ae*.05),(Math.max(de,Ae*1.3)*.9+70)*q*ie,.62,.62)}if(g==="power"){let fe=hi.plant.lift+hi.plant.size*1.1;return v(ue.plant.c.clone().add(new b(ue.plant.w*.1,Math.max(ue.plant.h*.3,fe*.38),0)),(Math.max(ue.plant.w,ue.plant.d)*1.05+Math.max(ue.plant.h*1.6,fe*1.15)+50)*q*ie,-.72,.3)}return pn?v(B.setY(0),Math.max(R.x*.7,R.z*1.5)+160,1.42,.42):v(B.setY(0),(Math.max(R.x,R.z*1.6)*.92+150)*q*ie,.34,.3)}let J=g=>new b(Math.sin(g.az)*Math.cos(g.el),Math.sin(g.el),Math.cos(g.az)*Math.cos(g.el)).multiplyScalar(g.dist);function Z(g){s.target.copy(g.target),o.position.copy(g.target).add(J(g)),o.lookAt(g.target),s.update()}let W=null,Se=!1,He=!1,be=null;function Ie(g,v,y=!1){if(bn){Z(g);return}let R=o.position.clone().sub(s.target),B=R.length(),q=Math.atan2(R.x,R.z),ie=Math.asin(Math.min(1,R.y/B)),he=g.az-q;he=((he+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,W={t0:performance.now(),dur:v??Math.min(4200,1200+520*Math.abs(Math.log10(g.dist/B))),from:{t:s.target.clone(),d:B,az:q,el:ie},to:g,daz:he},Se=y,s.enabled=!1,s.autoRotate=!1,be=null}let Ke=g=>g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2,ut=new b;function Dt(){if(!be||W)return;let g=hi[be];if(!g||!g.root.visible){be=null;return}ut.set(0,.55,0).applyMatrix4(g.root.matrixWorld).sub(s.target),s.target.add(ut),o.position.add(ut)}function Xe(g){if(!W)return;let v=W,y=Math.min(1,(g-v.t0)/v.dur),R=Ke(y);if(v.to.follow){let fe=hi[v.to.follow];v.to.target.set(0,.55,0).applyMatrix4(fe.root.matrixWorld)}let B=Math.exp(Math.log(v.from.d)+(Math.log(v.to.dist)-Math.log(v.from.d))*R),q=v.to.dist-v.from.d,he=(Math.abs(q)<1e-6?R:Math.min(1,Math.max(0,(B-v.from.d)/q)))*.75+R*.25;s.target.copy(v.from.t).lerp(v.to.target,he);let L=v.from.az+v.daz*R,X=v.from.el+(v.to.el-v.from.el)*R;if(o.position.copy(s.target).add(J({dist:B,az:L,el:X})),o.lookAt(s.target),Se){let fe="token";for(let de of["rack","hall","campus","all"])B>=O(de).dist*.7&&(fe=de);fe!==Fi&&(Fi=fe,yr(fe))}y>=1&&(W=null,s.enabled=!0,s.update(),Se&&(Se=!1,document.body.classList.remove("intro"),Fi="all",yr("all")),v.done&&v.done(),v.to.follow&&(be=v.to.follow),s.autoRotate=!bn&&Fi==="all"&&!He)}let Pt=Et("#scale"),Si=Et("i",Pt),jt=Et("span",Pt),$t="",Vi=g=>{let v=2*g*Math.tan(o.fov*Math.PI/360)/Pi,y=(pn?70:110)*v,R=Math.floor(Math.log10(y)),B=10**R,q=[5,2,1].map(ie=>ie*B).find(ie=>ie<=y)||B;return{wpp:v,nice:q,txt:q<1?`${Math.round(q*100)} cm`:q<1e3?`${mn(q)} m`:`${li(q/1e3,2)} km`}};function qe(){let{wpp:g,nice:v,txt:y}=Vi(o.position.distanceTo(s.target));y!==$t&&(jt.textContent=y,$t=y),Si.style.width=`${(v/g).toFixed(1)}px`}let it=null,zt=-1e9,Wn=null,Ci=!1;function fo(g){it=K(g);let v=`${it.nb}|${it.k}|${it.nHero}|${g.c.k}|${it.bw.toFixed(1)}`,y=`${g.p.k}|${g.many?g.build:"ghost"}`,R=`${v}|${y}|${Math.min(8,Math.max(2,Math.ceil(g.facMW/140)+1))}`,B=!1;if(v!==ci.c&&(me.campus&&Ve(me.campus),me.campus=xe(g,it),r.add(me.campus),ci.c=v,B=!0,!it.nb)){let q=me.campus,ie=new ni;q.add(ie),mr(ie,g,{racks:[{x:0,z:0,face:1,line:0}],inW:4,inD:4,lines:1,lineZ:[0],half:1,w:4,d:4})}if(y!==ci.p||R!==ci.g||B){me.plant&&Ve(me.plant),me.grid&&Ve(me.grid),me.refs&&Ve(me.refs);let q={c:new b(it.campus.minX-60-37,0,0),w:74};ue.sub=q;let ie=N(g);me.plant=ie.g,r.add(ie.g),me.grid=Re(g,it,ie.P),r.add(me.grid),me.refs=ae(g,it,ie.P),r.add(me.refs),Oi(g),ci.p=y,ci.g=R,B=!0}B&&ea(g),B&&Ci&&(zt=performance.now()),Ci=!1,ye(g,it),gr=Math.max(.15,Math.min(1,(Math.log10(Math.max(10,g.tps))-1)/8)),Ft=Math.max(.25,Math.min(1.6,Math.log10(Math.max(.001,g.facMW)*1e3+10)/4)),requestAnimationFrame(je)}function mr(g,v,y){let R=v.c;Oe(V.box,G.pad,[[0,0,0,5,.2,5]],g);let B=new ni;B.position.set(0,.2,0),g.add(B);let q=new ht(V.box,G.rack);q.scale.set(bt.w,bt.h,bt.d),B.add(q);let ie=bt.d/2+.006,he=v.chips,L=$(R.led,1.35),X=(fe,de,Ae=.5,Le=.03)=>{let rt=new ht(V.box,de);rt.scale.set(Ae,Le,.012),rt.position.set(0,fe,ie),B.add(rt)};if(R.rack===72){let fe=[["p"],["p"],...Array(10).fill(["c"]),...Array(9).fill(["s"]),...Array(8).fill(["c"]),["p"],["p"]],de=0;fe.forEach(([Ae],Le)=>{let rt=bt.h-.12-Le*((bt.h-.24)/(fe.length-1));if(Ae==="c"){let Ct=de*4<he;de++,X(rt,Ct?L:G.off),X(rt+.002,Ct?G.lamp:G.off,.05,.028)}else X(rt,Ae==="p"?G.coral:G.blue,.5,.022)})}else{for(let fe=0;fe<4;fe++){let de=.35+fe*.46,Ae=fe*8<he,Le=new ht(V.box,G.dark);Le.scale.set(.54,.4,.01),Le.position.set(0,de,ie-.002),B.add(Le);for(let rt=0;rt<6;rt++)X(de+.04+rt*.055,Ae?L:G.off,.44,.016)}X(.12,G.coral),X(bt.h-.1,G.coral)}ue.heroRack=new b(0,.2,0),ue.heroFace=1,ue.heroHall=null,ue.hall={c:new b(0,0,0),w:5,d:5},Ye.racks=[{x:0,z:0}],Ye.roofs=[],Bt.position.set(1.4,.2,bt.d/2+1),Bt.rotation.y=-.7,Ti.position.set(.3,2.8,bt.d/2+.34),F.position.set(0,6,3),F.intensity=60}let gr=.5,Ft=1;function Oi(g){we.m&&(we.m.parent.remove(we.m),we.m.dispose(),we.m=null),we.mb&&(we.mb.parent.remove(we.mb),we.mb.dispose(),we.mb=null),we.list=[],we.lines.forEach((R,B)=>{let q=[0];for(let he=1;he<R.pts.length;he++)q.push(q[he-1]+R.pts[he].distanceTo(R.pts[he-1]));R.len=q[q.length-1],R.cum=q;let ie=Math.max(2,Math.min(R.kind==="g"?60:26,Math.round(R.len/(R.r>1?34:R.kind==="g"?46:22))));for(let he=0;he<ie;he++)we.list.push({li:B,u:he/ie,kind:R.kind})});let v=we.list.filter(R=>R.kind==="p").length,y=we.list.length-v;we.m=new Po(V.ball,$(16029562,3.4),Math.max(1,v)),we.m.frustumCulled=!1,r.add(we.m),we.mb=new Po(V.ball,$(6990079,2.6),Math.max(1,y)),we.mb.frustumCulled=!1,r.add(we.mb),we.m.count=v,we.mb.count=y}let Ln=(g,v,y)=>{let R=v*g.len,B=1;for(;B<g.cum.length-1&&g.cum[B]<R;)B++;let q=g.cum[B-1],ie=g.cum[B],he=ie>q?(R-q)/(ie-q):0;return y.copy(g.pts[B-1]).lerp(g.pts[B],he)},oi=new dl,wi=new le,rr=new b;function ta(g){let v=e.getBoundingClientRect();wi.set((g.clientX-v.left)/v.width*2-1,-((g.clientY-v.top)/v.height)*2+1),oi.setFromCamera(wi,o);let y=Cl(oi.ray);if(y)return"echo:"+y;let R=(q,ie,he,L)=>new nn(new b(q.x-ie/2,0,q.z-L/2),new b(q.x+ie/2,he,q.z+L/2)),B=[["rack",R(ue.heroRack,1.4,2.6,2),0],["hall",it.nb?R(ue.hall.c,ue.hall.w,kn,ue.hall.d):null,0],["power",R(ue.plant.c,ue.plant.w,ue.plant.h,ue.plant.d),0],["campus",R(new b((it.campus.minX+it.campus.maxX)/2,0,(it.campus.minZ+it.campus.maxZ)/2),it.campus.maxX-it.campus.minX,kn+2,it.campus.maxZ-it.campus.minZ),0]];for(let[q,ie]of B)if(ie&&oi.ray.intersectBox(ie,rr))return q;return null}let Br=null;e.addEventListener("pointerdown",g=>{Br={x:g.clientX,y:g.clientY,t:performance.now()},W&&(W=null,s.enabled=!0,Se&&(Se=!1,document.body.classList.remove("intro")))}),e.addEventListener("pointerup",g=>{if(!Br||g.button!==0){Br=null;return}let v=Math.hypot(g.clientX-Br.x,g.clientY-Br.y)<6&&performance.now()-Br.t<450;if(Br=null,!v)return;let y=ta(g);if(y&&y.startsWith("echo:")){let R=y.slice(5);bh(R)<70?(Ie(yh(R)),W&&(W.done=()=>uo(R)),W||uo(R)):uo(R);return}y&&y!==Fi?Fr(y):y&&Fr(y==="hall"?"rack":y==="campus"?"hall":y)});let Eh=!1;e.addEventListener("pointermove",g=>{Br||Eh||g.pointerType!=="mouse"||(Eh=!0,requestAnimationFrame(()=>{Eh=!1;let v=ta(g);e.style.cursor=v?"pointer":"";let y=v&&v.startsWith("echo:")&&hi[v.slice(5)],R=performance.now();y&&!bn&&y.wave<0&&R-(y.waved||0)>2600&&(y.wave=R,y.waved=R)}))});let S0=Et("#recenter"),Pl=g=>{He=g,S0.hidden=!g},y0=0,Fu=()=>{++y0>=2&&n.classList.add("touched")};s.addEventListener("start",()=>{Pl(!0),be=null,s.autoRotate=!1,Fu(),Bu()}),s.addEventListener("end",()=>{na=!1,wh()}),e.addEventListener("wheel",()=>{Pl(!0),s.autoRotate=!1},{passive:!0}),e.addEventListener("contextmenu",g=>g.preventDefault());let ia=new nn,zr=new b,Xn=new Set,Ou=null,na=!1,ra=null,Th=0;function b0(){if(Ou===it)return ia;let g=S(),v=g.getSize(new b);return ia.copy(g).expandByVector(new b(Math.max(60,v.x*.15),0,Math.max(60,v.z*.15))),ia.min.y=0,ia.max.y=Math.max(80,ue.plant.h*1.5),Ou=it,ia}function E0(g){if(W||!it)return;let v=b0(),y=s.target;zr.copy(y).clamp(v.min,v.max).sub(y),!(zr.lengthSq()<1e-8)&&(zr.multiplyScalar(1-Math.exp(-g*(na?8:12))),y.add(zr),o.position.add(zr))}function Bu(){clearTimeout(Th),na=!0,ra||(ra={t:s.target.clone(),d:o.position.distanceTo(s.target)})}let wh=()=>{clearTimeout(Th),Th=setTimeout(w0,420)};function T0(g,v){let y={};Vn.forEach(Ae=>{y[Ae.k]=O(Ae.k)});let R=ue.plant,B=it.campus,q=(B.minX+B.maxX)/2,ie=(B.minZ+B.maxZ)/2,he=(Ae,Le)=>Math.hypot(Math.max(Ae,0),Math.max(Le,0)),L=he(Math.abs(g.x-R.c.x)-R.w/2,Math.abs(g.z-R.c.z)-R.d/2),X=he(Math.abs(g.x-q)-(B.maxX-B.minX)/2,Math.abs(g.z-ie)-(B.maxZ-B.minZ)/2),fe=(Ae,Le)=>Math.sqrt(y[Ae].dist*y[Le].dist);return v>Math.sqrt(y.all.dist*Math.max(y.campus.dist,y.power.dist))?{k:"all",v:y.all,on:!0}:L<X?{k:"power",v:y.power,on:L===0}:v>fe("campus","hall")?{k:"campus",v:y.campus,on:X===0}:Math.hypot(g.x-y.rack.target.x,g.z-y.rack.target.z)<Math.max(12,v*1.5)&&v<fe("hall","rack")?v<fe("rack","token")?{k:"token",v:y.token}:{k:"rack",v:y.rack}:{k:"hall",v:y.hall}}function w0(){if(!ra||W||na||Xn.size||Se)return;let g=ra;ra=null;let v=s.target,y=o.position.distanceTo(v),R=Math.hypot(v.x-g.t.x,v.z-g.t.z)>g.d*.1,B=Math.abs(Math.log(y/g.d))>.2;if(!R&&!B)return;let{k:q,v:ie,on:he}=T0(v,y);if(q===Fi)return;Fi=q,yr(q);let L=he&&y<g.d*.85&&y<ie.dist*.5;if(!["campus","power","all"].includes(q)||L)return;let X=o.position.clone().sub(v),fe=Math.atan2(X.x,X.z),de=Math.asin(Math.min(1,X.y/y));Ie({target:ie.target.clone(),dist:Math.min(ie.dist*1.35,Math.max(ie.dist*.65,y)),az:fe,el:Math.max(.1,de)},1100)}addEventListener("keydown",g=>{if(g.metaKey||g.ctrlKey||g.altKey||g.target.closest&&g.target.closest("input, textarea, select"))return;let v=g.key.toLowerCase();!"wasd".includes(v)||v.length!==1||(W&&(W=null,s.enabled=!0,Se&&(Se=!1,document.body.classList.remove("intro"))),Xn.size||(Pl(!0),be=null,s.autoRotate=!1,Fu(),Bu(),na=!1),Xn.add(v))});let A0=g=>{Xn.delete(g)&&!Xn.size&&wh()};addEventListener("keyup",g=>A0(g.key.toLowerCase())),addEventListener("blur",()=>{let g=Xn.size;Xn.clear(),g&&wh()});let Ah=new b,zu=new b;function R0(g){if(!Xn.size||W)return;let v=(Xn.has("w")?1:0)-(Xn.has("s")?1:0),y=(Xn.has("d")?1:0)-(Xn.has("a")?1:0);if(!v&&!y)return;Ah.copy(s.target).sub(o.position).setY(0).normalize(),zu.crossVectors(Ah,o.up).normalize();let R=o.position.distanceTo(s.target);zr.copy(Ah).multiplyScalar(v).addScaledVector(zu,y).normalize().multiplyScalar(R*.9*g),s.target.add(zr),o.position.add(zr)}let an=1,Pi=1,Ll=0,Dl=0,Gu=()=>{an=n.clientWidth,Pi=n.clientHeight,t.setSize(an,Pi,!1),a&&(a.setPixelRatio(i),a.setSize(an,Pi)),o.aspect=an/Pi,Vt.value=Pi*i/(2*Math.tan(o.fov*Math.PI/360)),ku(!0),je()};function ku(g){if(je(),g===!0){Ll=an/2-pt.cx,Dl=Pi/2-pt.cy;return}clearTimeout(Hu),Hu=setTimeout(()=>{je(),!W&&!He&&!Se&&Ie(O(Fi),900)},120)}let Hu=0;new ResizeObserver(Gu).observe(n);let Vu=Et("#card");new ResizeObserver(()=>n.parentNode.style.setProperty("--cardh",`${Vu.offsetHeight}px`)).observe(Vu);let Wu=!0,Rh=performance.now(),Xu=0;new IntersectionObserver(g=>{Wu=g[0].isIntersecting}).observe(n),document.addEventListener("visibilitychange",()=>{document.hidden||(Rh=performance.now())});let qu=new b;function C0(g){if(Ye.roofs.length&&Math.random()<.45){let y=Ye.roofs[Math.random()*Ye.roofs.length|0];g.x=y.x0+Math.random()*(y.x1-y.x0),g.z=y.z0+Math.random()*(y.z1-y.z0),g.y=y.y,g.vy=9+Math.random()*10,g.vx=(Math.random()-.5)*1.4,g.vz=(Math.random()-.5)*1.4,g.life=6+Math.random()*6,g.s0=2.6,g.s1=7}else{let y=Math.random()<(Ye.racks.length>1?.12:1),R=y?{x:ue.heroRack.x,z:ue.heroRack.z}:Ye.racks[Math.random()*Ye.racks.length|0];g.x=R.x+(Math.random()-.5)*.5,g.z=R.z+(Math.random()-.5)*1,g.y=2.3+Math.random()*.3,g.vy=.45+Math.random()*.5,g.vx=(Math.random()-.5)*.12,g.vz=(Math.random()-.5)*.12,g.life=y?7+Math.random()*6:14+Math.random()*10,g.s0=.15,g.s1=y?.28:1.4,y||(g.vy=2.2+Math.random()*3,g.s0=.3,g.s1=3.2)}g.age=0}Ut.st.forEach(g=>{g.age=1e9});function P0(g,v){let y=Math.round(Ut.n*gr);for(let L=0;L<Ut.n;L++){let X=Ut.st[L];if(X.age>=X.life)if(L<y&&ue.heroRack)C0(X),X.age=bn?Math.random()*X.life:-Math.random()*3,Ut.cell[L]=Math.random()*Lu.length|0;else{Ut.alpha[L]=0;continue}X.age+=bn?0:g;let fe=Math.max(0,X.age),de=fe/X.life;Ut.pos[L*3]=X.x+X.vx*fe,Ut.pos[L*3+1]=X.y+X.vy*fe+(X.s1>3?fe*fe*.8:0),Ut.pos[L*3+2]=X.z+X.vz*fe,Ut.size[L]=X.s0+(X.s1-X.s0)*de,Ut.alpha[L]=X.age<0?0:Math.min(1,de*8)*(1-de)*(1-de)*.95}Ut.g.attributes.position.needsUpdate=!0,Ut.g.attributes.aSize.needsUpdate=!0,Ut.g.attributes.aAlpha.needsUpdate=!0,Ut.g.attributes.aCell.needsUpdate=!0;let R=(L,X,fe,de,Ae,Le,rt)=>{for(let Ct=0;Ct<L.n;Ct++){let Ge=L.st[Ct];if(!X.length){L.alpha[Ct]=0;continue}if(Ge.age>=Ge.life){let Mt=X[Ct%X.length];Ge.x=Mt.x,Ge.y=Mt.y,Ge.z=Mt.z,Ge.vx=(Math.random()-.5)*de+1.5*de,Ge.vz=(Math.random()-.5)*de,Ge.vy=fe*(.7+Math.random()*.6),Ge.life=rt*(.7+Math.random()*.6),Ge.age=bn?Math.random()*Ge.life:-Math.random()*rt}Ge.age+=bn?0:g;let ft=Math.max(0,Ge.age),Xt=ft/Ge.life;L.pos[Ct*3]=Ge.x+Ge.vx*ft,L.pos[Ct*3+1]=Ge.y+Ge.vy*ft,L.pos[Ct*3+2]=Ge.z+Ge.vz*ft,L.size[Ct]=Ae+(Le-Ae)*Xt,L.alpha[Ct]=Ge.age<0?0:Math.sin(Math.PI*Math.min(1,Xt))*.55}L.g.attributes.position.needsUpdate=!0,L.g.attributes.aSize.needsUpdate=!0,L.g.attributes.aAlpha.needsUpdate=!0};R(En,Ye.heat,6,2,2.5,11,4),R(Tn,Ye.steam,9,5,30,120,14);let B=0,q=0;we.list.forEach(L=>{let X=we.lines[L.li];!X||!X.len||(bn||(L.u=(L.u+g*(L.kind==="g"?9:26*Ft)/X.len*(X.r>1?2.2:1))%1),Ln(X,L.u,qu),ze.position.copy(qu),ze.scale.setScalar(X.r),ze.rotation.set(0,0,0),ze.updateMatrix(),L.kind==="g"?we.mb.setMatrixAt(q++,ze.matrix):we.m.setMatrixAt(B++,ze.matrix))}),we.m&&(we.m.instanceMatrix.needsUpdate=!0),we.mb&&(we.mb.instanceMatrix.needsUpdate=!0),Ti.position.y+=Math.sin(v/700)*9e-4,Ti.material.opacity=1,G.beacon.color.setRGB(3,1.1,.7).multiplyScalar(bn?.8:Math.sin(v/260)>.55?1:.08);let ie=Math.min(1,(v-zt)/900),he=1-Math.pow(1-ie,3);[me.campus,me.plant,me.grid,me.refs].forEach(L=>{L&&(L.scale.y=bn?1:Math.max(.001,he))})}function Yu(g){if(requestAnimationFrame(Yu),!Wu||document.hidden)return;let v=Math.min(.05,(g-Rh)/1e3);Rh=g,Xu++,Wn&&(fo(Wn),Wn=null),Xe(g),Dt(),R0(v),W||s.update(),E0(v),Ll+=(an/2-pt.cx-Ll)*Math.min(1,v*6),Dl+=(Pi/2-pt.cy-Dl)*Math.min(1,v*6),o.setViewOffset(an,Pi,Ll,Dl,an,Pi);let y=o.position.distanceTo(s.target);r.fog.density=.26/(y+18),U.uniforms.fogD.value=r.fog.density,o.near=Math.min(6,Math.max(.03,y*.004)),o.updateProjectionMatrix(),u.position.copy(o.position),m.position.copy(o.position),I.position.copy(o.position),z.position.copy(o.position),H.position.set(Math.round(o.position.x/1e3)*1e3,0,Math.round(o.position.z/1e3)*1e3),l&&(l.strength=(pn?.5:.62)*Math.min(1,.45+y/160)),P0(v,g),wl(g,v),Ne(v),Rl(),Xu%3===0&&qe(),a?a.render():t.render(r,o)}let Zu=0;return{update(g){it?Wn=g:fo(g)},settle(g){if(g&&(Ci=!0),clearTimeout(Zu),Zu=setTimeout(()=>{Se||Ie(O(Fi),1300)},420),g&&!bn){let v=performance.now();hi.campus.cheer=v,hi.plant.cheer=v+250}},visit(g){Pl(!1),Ie(O(g))},frameSide:ku,start(){Gu(),bn||location.hash==="#all"?(document.body.classList.remove("intro"),Fi="all",yr("all"),Z(O("all")),s.autoRotate=!1):(Fi="token",yr("token"),Z(O("token")),setTimeout(()=>{uo("sitter","Hi, I\u2019m Echo! \u{1F44B} Follow this token.",2600),hi.sitter.wave=performance.now()},450),setTimeout(()=>{He?document.body.classList.remove("intro"):Ie(O("all"),8200,!0)},2700)),requestAnimationFrame(Yu)}}}

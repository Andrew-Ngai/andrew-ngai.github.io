/*! three.js r187 | MIT License | Copyright © 2010-2025 three.js authors */
var Bm=Object.defineProperty;var Om=(r,e)=>{for(var t in e)Bm(r,t,{get:e[t],enumerable:!0})};var Hr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zc=0,Rl=1,Jc=2;var gn=1,Qc=2,Vr=3,Di=0,pt=1,li=2,Li=0,xr=1,Ss=2,Cl=3,Pl=4,jc=5;var vr=100,eh=101,th=102,ih=103,rh=104,nh=200,sh=201,oh=202,ah=203,Ho=204,zo=205,lh=206,ch=207,hh=208,uh=209,dh=210,ph=211,fh=212,mh=213,gh=214,bs=0,ws=1,ys=2,Mr=3,Ts=4,Es=5,As=6,Rs=7,_n=0,_h=1,xh=2,gi=0,xn=1,vn=2,Mn=3,Sr=4,Sn=5,bn=6,wn=7;var Dl=300,Qi=301,br=302,Vo=303,Wo=304,Cs=1e3,ui=1001,Ps=1002,gt=1003,vh=1004;var Ds=1005;var Tt=1006,Xo=1007;var _i=1008;var wt=1009,qo=1010,Yo=1011,or=1012,yn=1013,Ht=1014,Dt=1015,_t=1016,Tn=1017,En=1018,zi=1020,Ko=35902,$o=35899,Zo=1021,Jo=1022,Jt=1023,di=1026,xi=1027,An=1028,Rn=1029,vi=1030,Cn=1031;var Pn=1033,Dn=33776,Ln=33777,In=33778,Nn=33779,Ls=35840,Is=35841,Ns=35842,Us=35843,Fs=36196,Bs=37492,Os=37496,ks=37488,Gs=37489,Wr=37490,Hs=37491,zs=37808,Vs=37809,Ws=37810,Xs=37811,qs=37812,Ys=37813,Ks=37814,$s=37815,Zs=37816,Js=37817,Qs=37818,js=37819,eo=37820,to=37821,io=36492,ro=36494,no=36495,so=36283,oo=36284,Xr=36285,ao=36286;var Mh=3200;var qr=0,Sh=1,Ii="",Lt="srgb",Yr="srgb-linear",Kr="linear",Ke="srgb";var Qo=7680;var bh=519,wh=512,yh=513,Th=514,jo=515,Eh=516,Ah=517,ea=518,ta=519,Rh=35044;var Ll="300 es",Yt=2e3,ar=2001;function Ph(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Fn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Dh(){let r=Fn("canvas");return r.style.display="block",r}var Ch={},Un=null;function Il(...r){let e="THREE."+r.shift();Un?Un("log",e,...r):console.log(e,...r)}function Lh(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function we(...r){r=Lh(r);let e="THREE."+r.shift();if(Un)Un("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Ye(...r){r=Lh(r);let e="THREE."+r.shift();if(Un)Un("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function $r(...r){let e=r.join(" ");e in Ch||(Ch[e]=!0,we(...r))}function Ih(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Nh={[bs]:bs,[ys]:As,[Ts]:Ts,[Mr]:Es,[ws]:ws,[As]:ys,[Rs]:Rs,[Es]:Mr};var zt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}};var Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,wr=Math.PI/180,Zr=180/Math.PI;function Vi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[r&255]+Qt[r>>8&255]+Qt[r>>16&255]+Qt[r>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Be(r,e,t){return Math.max(e,Math.min(t,r))}function ia(r,e){return(r%e+e)%e}function km(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function Gm(r,e,t){return r!==e?(t-r)/(e-r):0}function Bn(r,e,t){return(1-t)*r+t*e}function Hm(r,e,t,i){return Bn(r,e,1-Math.exp(-t*i))}function zm(r,e=1){return e-Math.abs(ia(r,e*2)-e)}function Vm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Wm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Xm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function qm(r,e){return r+Math.random()*(e-r)}function Ym(r){return r*(.5-Math.random())}function Km(r){r!==void 0&&(Uh=r);let e=Uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $m(r){return r*wr}function Zm(r){return r*Zr}function Jm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Qm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Nl(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function jm(r,e,t,i,n){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(n){case"XYX":r.set(a*u,c*h,c*d,a*l);break;case"YZY":r.set(c*d,a*u,c*h,a*l);break;case"ZXZ":r.set(c*h,c*d,a*u,a*l);break;case"XZX":r.set(a*u,c*g,c*p,a*l);break;case"YXY":r.set(c*p,a*u,c*g,a*l);break;case"ZYZ":r.set(c*g,c*p,a*u,a*l);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ra(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ul(r,e){if(e.constructor===Float32Array)return r;let t=ra(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Fl(r,e){if(e.constructor===Float32Array)return r;let t=ra(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Bl={DEG2RAD:wr,RAD2DEG:Zr,generateUUID:Vi,clamp:Be,euclideanModulo:ia,mapLinear:km,inverseLerp:Gm,lerp:Bn,damp:Hm,pingpong:zm,smoothstep:Vm,smootherstep:Wm,randInt:Xm,randFloat:qm,randFloatSpread:Ym,seededRandom:Km,degToRad:$m,radToDeg:Zm,isPowerOfTwo:Jm,ceilPowerOfTwo:Qm,floorPowerOfTwo:Nl,setQuaternionFromProperEuler:jm,normalize:Fl,denormalize:Ul};var Ol=class Ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;var te=Ol;var jt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,a){let c=i[n+0],l=i[n+1],u=i[n+2],h=i[n+3],d=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(h!==x||c!==d||l!==p||u!==g){let m=c*d+l*p+u*g+h*x;m<0&&(d=-d,p=-p,g=-g,x=-x,m=-m);let f=1-a;if(m<.9995){let S=Math.acos(m),E=Math.sin(S);f=Math.sin(f*S)/E,a=Math.sin(a*S)/E,c=c*f+d*a,l=l*f+p*a,u=u*f+g*a,h=h*f+x*a}else{c=c*f+d*a,l=l*f+p*a,u=u*f+g*a,h=h*f+x*a;let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,s,o){let a=i[n],c=i[n+1],l=i[n+2],u=i[n+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(n/2),h=a(s/2),d=c(i/2),p=c(n/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-n)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-n)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Be(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+n*l-s*c,this._y=n*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-n*a,this._w=o*u-i*a-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var Gl=class Gl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*n-a*i),u=2*(a*t-s*n),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=n+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=n*c-s*a,this.y=s*o-i*c,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gl.prototype.isVector3=!0;var A=Gl,kl=new A,Fh=new jt;var zl=class zl{constructor(e,t,i,n,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,c,l)}set(e,t,i,n,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=n,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],x=n[0],m=n[3],f=n[6],S=n[1],E=n[4],w=n[7],R=n[2],y=n[5],_=n[8];return s[0]=o*x+a*S+c*R,s[3]=o*m+a*E+c*y,s[6]=o*f+a*w+c*_,s[1]=l*x+u*S+h*R,s[4]=l*m+u*E+h*y,s[7]=l*f+u*w+h*_,s[2]=d*x+p*S+g*R,s[5]=d*m+p*E+g*y,s[8]=d*f+p*w+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+n*s*l-n*o*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,p=l*s-o*c,g=t*h+i*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(n*l-u*i)*x,e[2]=(a*i-n*o)*x,e[3]=d*x,e[4]=(u*t-n*c)*x,e[5]=(n*s-a*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-n*l,n*c,-n*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return $r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return $r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return $r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;var Le=zl,Hl=new Le;var Bh=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let r={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ke&&(n.r=Wi(n.r),n.g=Wi(n.g),n.b=Wi(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(n.r=Jr(n.r),n.g=Jr(n.g),n.b=Jr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Kr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Yr]:{primaries:e,whitePoint:i,transfer:Kr,toXYZ:Bh,fromXYZ:Oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:Ke,toXYZ:Bh,fromXYZ:Oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),r}var Oe=eg();function Wi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Jr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var On,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{On===void 0&&(On=Fn("canvas")),On.width=e.width,On.height=e.height;let n=On.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=On}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Wi(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var tg=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Vl(n[o].image)):s.push(Vl(n[o]))}else s=Vl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Vl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?na.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var ig=0,Wl=new A,bt=class r extends zt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=ui,n=ui,s=Tt,o=_i,a=Jt,c=wt,l=r.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Vi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ps:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ps:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=Dl;bt.DEFAULT_ANISOTROPY=1;var Xl=class Xl{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,w=(p+1)/2,R=(f+1)/2,y=(u+d)/4,_=(h+x)/4,b=(g+m)/4;return E>w&&E>R?E<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(E),n=y/i,s=_/i):w>R?w<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(w),i=y/n,s=b/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=_/s,n=b/s),this.set(i,n,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(d-u)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this.w=Be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this.w=Be(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xl.prototype.isVector4=!0;var it=Xl;var sa=class extends zt{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new bt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xt=class extends sa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var kn=class extends bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var la=class la{constructor(e,t,i,n,s,o,a,c,l,u,h,d,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,c,l,u,h,d,p,g,x,m)}set(e,t,i,n,s,o,a,c,l,u,h,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new la().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Gn.setFromMatrixColumn(e,0).length(),s=1/Gn.setFromMatrixColumn(e,1).length(),o=1/Gn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,ng)}lookAt(e,t,i){let n=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Tr.crossVectors(i,Mi),Tr.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Tr.crossVectors(i,Mi)),Tr.normalize(),aa.crossVectors(Mi,Tr),n[0]=Tr.x,n[4]=aa.x,n[8]=Mi.x,n[1]=Tr.y,n[5]=aa.y,n[9]=Mi.y,n[2]=Tr.z,n[6]=aa.z,n[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],S=i[3],E=i[7],w=i[11],R=i[15],y=n[0],_=n[4],b=n[8],L=n[12],C=n[1],N=n[5],O=n[9],z=n[13],D=n[2],W=n[6],K=n[10],X=n[14],ne=n[3],Y=n[7],ee=n[11],F=n[15];return s[0]=o*y+a*C+c*D+l*ne,s[4]=o*_+a*N+c*W+l*Y,s[8]=o*b+a*O+c*K+l*ee,s[12]=o*L+a*z+c*X+l*F,s[1]=u*y+h*C+d*D+p*ne,s[5]=u*_+h*N+d*W+p*Y,s[9]=u*b+h*O+d*K+p*ee,s[13]=u*L+h*z+d*X+p*F,s[2]=g*y+x*C+m*D+f*ne,s[6]=g*_+x*N+m*W+f*Y,s[10]=g*b+x*O+m*K+f*ee,s[14]=g*L+x*z+m*X+f*F,s[3]=S*y+E*C+w*D+R*ne,s[7]=S*_+E*N+w*W+R*Y,s[11]=S*b+E*O+w*K+R*ee,s[15]=S*L+E*z+w*X+R*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15],S=c*p-l*d,E=a*p-l*h,w=a*d-c*h,R=o*p-l*u,y=o*d-c*u,_=o*h-a*u;return t*(x*S-m*E+f*w)-i*(g*S-m*R+f*y)+n*(g*E-x*R+f*_)-s*(g*w-x*y+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+n*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],S=t*a-i*o,E=t*c-n*o,w=t*l-s*o,R=i*c-n*a,y=i*l-s*a,_=n*l-s*c,b=u*x-h*g,L=u*m-d*g,C=u*f-p*g,N=h*m-d*x,O=h*f-p*x,z=d*f-p*m,D=S*z-E*O+w*N+R*C-y*L+_*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(a*z-c*O+l*N)*W,e[1]=(n*O-i*z-s*N)*W,e[2]=(x*_-m*y+f*R)*W,e[3]=(d*y-h*_-p*R)*W,e[4]=(c*C-o*z-l*L)*W,e[5]=(t*z-n*C+s*L)*W,e[6]=(m*w-g*_-f*E)*W,e[7]=(u*_-d*w+p*E)*W,e[8]=(o*O-a*C+l*b)*W,e[9]=(i*C-t*O-s*b)*W,e[10]=(g*y-x*w+f*S)*W,e[11]=(h*w-u*y-p*S)*W,e[12]=(a*L-o*N-c*b)*W,e[13]=(t*N-i*L+n*b)*W,e[14]=(x*E-g*R-m*S)*W,e[15]=(u*R-h*E+d*S)*W,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,u*a+i,u*c-n*o,0,l*c-n*a,u*c+n*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,p=s*u,g=s*h,x=o*u,m=o*h,f=a*h,S=c*l,E=c*u,w=c*h,R=i.x,y=i.y,_=i.z;return n[0]=(1-(x+f))*R,n[1]=(p+w)*R,n[2]=(g-E)*R,n[3]=0,n[4]=(p-w)*y,n[5]=(1-(d+f))*y,n[6]=(m+S)*y,n[7]=0,n[8]=(g+E)*_,n[9]=(m-S)*_,n[10]=(1-(d+x))*_,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Gn.set(n[0],n[1],n[2]).length(),a=Gn.set(n[4],n[5],n[6]).length(),c=Gn.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Xi.copy(this);let l=1/o,u=1/a,h=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=h,Xi.elements[9]*=h,Xi.elements[10]*=h,t.setFromRotationMatrix(Xi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,n,s,o,a=Yt,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Yt)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ar)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,o,a=Yt,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Yt)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ar)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};la.prototype.isMatrix4=!0;var ke=la,Gn=new A,Xi=new ke,rg=new A(0,0,0),ng=new A(1,1,1),Tr=new A,aa=new A,Mi=new A;var kh=new ke,Gh=new jt,pi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],o=n[4],a=n[8],c=n[1],l=n[5],u=n[9],h=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var sg=0,Hh=new A,Hn=new jt,lr=new ke,ca=new A,lo=new A,og=new A,ag=new jt,zh=new A(1,0,0),Vh=new A(0,1,0),Wh=new A(0,0,1),Xh={type:"added"},lg={type:"removed"},zn={type:"childadded",child:null},ql={type:"childremoved",child:null},et=class r extends zt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new pi,i=new jt,n=new A(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ke},normalMatrix:{value:new Le}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.multiply(Hn),this}rotateOnWorldAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.premultiply(Hn),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ca.copy(e):ca.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(lo,ca,this.up):lr.lookAt(ca,lo,this.up),this.quaternion.setFromRotationMatrix(lr),n&&(lr.extractRotation(n.matrixWorld),Hn.setFromRotationMatrix(lr),this.quaternion.premultiply(Hn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),zn.child=e,this.dispatchEvent(zn),zn.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),zn.child=e,this.dispatchEvent(zn),zn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};et.DEFAULT_UP=new A(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}};var cg={type:"move"},Vn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Yl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Oe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Oe.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Oe.workingColorSpace){if(e=ia(e,1),t=Be(t,0,1),i=Be(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Yl(o,s,e+1/3),this.g=Yl(o,s,e),this.b=Yl(o,s,e-1/3)}return Oe.colorSpaceToWorking(this,n),this}setStyle(e,t=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=qh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Oe.workingToColorSpace(ti.copy(this),e),Math.round(Be(ti.r*255,0,255))*65536+Math.round(Be(ti.g*255,0,255))*256+Math.round(Be(ti.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Oe.workingColorSpace){Oe.workingToColorSpace(ti.copy(this),t);let i=ti.r,n=ti.g,s=ti.b,o=Math.max(i,n,s),a=Math.min(i,n,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(n-s)/h+(n<s?6:0);break;case n:c=(s-i)/h+2;break;case s:c=(i-n)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Oe.workingColorSpace){return Oe.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=Lt){Oe.workingToColorSpace(ti.copy(this),e);let t=ti.r,i=ti.g,n=ti.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(ha);let i=Bn(Ar.h,ha.h,t),n=Bn(Ar.s,ha.s,t),s=Bn(Ar.l,ha.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Re;Re.NAMES=qh;var Qr=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var qi=new A,cr=new A,Kl=new A,hr=new A,Wn=new A,Xn=new A,Yh=new A,$l=new A,Zl=new A,Jl=new A,Ql=new it,jl=new it,ec=new it,ji=class r{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),qi.subVectors(e,t),n.cross(qi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){qi.subVectors(n,t),cr.subVectors(i,t),Kl.subVectors(e,t);let o=qi.dot(qi),a=qi.dot(cr),c=qi.dot(Kl),l=cr.dot(cr),u=cr.dot(Kl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,i,n,s,o,a,c){return this.getBarycoord(e,t,i,n,hr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,hr.x),c.addScaledVector(o,hr.y),c.addScaledVector(a,hr.z),c)}static getInterpolatedAttribute(e,t,i,n,s,o){return Ql.setScalar(0),jl.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,i),ec.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Ql,s.x),o.addScaledVector(jl,s.y),o.addScaledVector(ec,s.z),o}static isFrontFacing(e,t,i,n){return qi.subVectors(i,t),cr.subVectors(e,t),qi.cross(cr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),qi.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,o,a;Wn.subVectors(n,i),Xn.subVectors(s,i),$l.subVectors(e,i);let c=Wn.dot($l),l=Xn.dot($l);if(c<=0&&l<=0)return t.copy(i);Zl.subVectors(e,n);let u=Wn.dot(Zl),h=Xn.dot(Zl);if(u>=0&&h<=u)return t.copy(n);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Wn,o);Jl.subVectors(e,s);let p=Wn.dot(Jl),g=Xn.dot(Jl);if(g>=0&&p<=g)return t.copy(s);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Xn,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Yh.subVectors(s,n),a=(h-u)/(h-u+(p-g)),t.copy(n).addScaledVector(Yh,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(Wn,o).addScaledVector(Xn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var ii=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yi):Yi.fromBufferAttribute(s,o),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),da.subVectors(this.max,co),qn.subVectors(e.a,co),Yn.subVectors(e.b,co),Kn.subVectors(e.c,co),Rr.subVectors(Yn,qn),Cr.subVectors(Kn,Yn),jr.subVectors(qn,Kn);let t=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-jr.z,jr.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,jr.z,0,-jr.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-jr.y,jr.x,0];return!tc(t,qn,Yn,Kn,da)||(t=[1,0,0,0,1,0,0,0,1],!tc(t,qn,Yn,Kn,da))?!1:(pa.crossVectors(Rr,Cr),t=[pa.x,pa.y,pa.z],tc(t,qn,Yn,Kn,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new A,new A,new A,new A,new A,new A,new A,new A],Yi=new A,ua=new ii,qn=new A,Yn=new A,Kn=new A,Rr=new A,Cr=new A,jr=new A,co=new A,da=new A,pa=new A,en=new A;function tc(r,e,t,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){en.fromArray(r,s);let a=n.x*Math.abs(en.x)+n.y*Math.abs(en.y)+n.z*Math.abs(en.z),c=e.dot(en),l=t.dot(en),u=i.dot(en);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Et=new A,fa=new te,hg=0,Si=class extends zt{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=Dt,this.version=0,this._normalizationScale=e!==void 0?ra(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ul(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fl(e,this.array)}};var $n=class extends Si{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zn=class extends Si{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ve=class extends Si{constructor(e,t,i){super(new Float32Array(e),t,i)}};var ug=new ii,ho=new A,ic=new A,bi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ug.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ho,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(ic)),this.expandByPoint(ho.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var dg=0,Ni=new ke,rc=new et,Jn=new A,wi=new ii,uo=new ii,Vt=new A,at=class r extends zt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?Zn:$n)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Le().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];wi.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(wi.min,uo.min),wi.expandByPoint(Vt),Vt.addVectors(wi.max,uo.max),wi.expandByPoint(Vt)):(wi.expandByPoint(uo.min),wi.expandByPoint(uo.max))}wi.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Vt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Vt.fromBufferAttribute(a,l),c&&(Jn.fromBufferAttribute(e,l),Vt.add(Jn)),n=Math.max(n,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new A,c[L]=new A;let u=new A,h=new A,d=new A,p=new te,g=new te,x=new te,m=new A,f=new A;function S(L,C,N){l[L]=l[C]=l[N]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,N),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,C),x.fromBufferAttribute(s,N),h.sub(u),d.sub(u),g.sub(p),x.sub(p);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(O),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(O),a[L].add(m),a[C].add(m),a[N].add(m),c[L].add(f),c[C].add(f),c[N].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,C=E.length;L<C;++L){let N=E[L],O=N.start,z=N.count;for(let D=O,W=O+z;D<W;D+=3)S(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new A,R=new A,y=new A,_=new A;function b(L){y.fromBufferAttribute(n,L),_.copy(y);let C=a[L];w.copy(C),w.sub(y.multiplyScalar(y.dot(C))).normalize(),R.crossVectors(_,C);let O=R.dot(c[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,O)}for(let L=0,C=i.count;L<C;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Si(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new A,s=new A,o=new A,a=new A,c=new A,l=new A,u=new A,h=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(n,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(n,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new Si(d,u,h)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(n[c]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let u=n[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nc=new A,pg=new A,fg=new Le,ri=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=nc.subVectors(i,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(nc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fg.getNormalMatrix(e),n=this.coplanarPoint(nc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var mg=0,ni=class extends zt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=xr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=zo,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var dr=new A,sc=new A,ma=new A,ga=new A,Ki=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){sc.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(sc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),c=-ga.dot(ma),l=ga.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(sc).addScaledVector(ma,d),p}intersectSphere(e,t){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);let i=dr.dot(this.direction),n=dr.dot(dr)-i*i,s=e.radius*e.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,i,n,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,f=i.x-o.x,S=i.y-o.y,E=i.z-o.z,w=Math.abs(c),R=Math.abs(l),y=Math.abs(u),_,b,L,C,N,O,z,D,W,K,X,ne;if(w>=R&&w>=y?(L=c,O=h,W=g,ne=f,c>=0?(_=l,b=u,C=d,N=p,z=x,D=m,K=S,X=E):(_=u,b=l,C=p,N=d,z=m,D=x,K=E,X=S)):R>=y?(L=l,O=d,W=x,ne=S,l>=0?(_=u,b=c,C=p,N=h,z=m,D=g,K=E,X=f):(_=c,b=u,C=h,N=p,z=g,D=m,K=f,X=E)):(L=u,O=p,W=m,ne=E,u>=0?(_=c,b=l,C=h,N=d,z=g,D=x,K=f,X=S):(_=l,b=c,C=d,N=h,z=x,D=g,K=S,X=f)),L===0)return null;let Y=_/L,ee=b/L,F=1/L,q=C-Y*O,ie=N-ee*O,B=z-Y*W,re=D-ee*W,se=K-Y*ne,ce=X-ee*ne,de=se*re-ce*B,Pe=q*ce-ie*se,ht=B*ie-re*q;if(n){if(de<0||Pe<0||ht<0)return null}else if((de<0||Pe<0||ht<0)&&(de>0||Pe>0||ht>0))return null;let Ne=de+Pe+ht;if(Ne===0)return null;let $e=F*(de*O+Pe*W+ht*ne);return(Ne>0?$e<0:$e>0)?null:this.at($e/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ui=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=_n,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kh=new ke,tn=new Ki,_a=new bi,$h=new A,xa=new A,va=new A,Ma=new A,oc=new A,Sa=new A,Zh=new A,ba=new A,He=class extends et{constructor(e=new at,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(s&&a){Sa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(oc.fromBufferAttribute(h,e),o?Sa.addScaledVector(oc,u):Sa.addScaledVector(oc.sub(t),u))}t.add(Sa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),tn.copy(e.ray).recast(e.near),!(_a.containsPoint(tn.origin)===!1&&(tn.intersectSphere(_a,$h)===null||tn.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(Kh.copy(s).invert(),tn.copy(e.ray).applyMatrix4(Kh),!(i.boundingBox!==null&&tn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tn)))}_computeIntersections(e,t,i){let n,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=S,R=E;w<R;w+=3){let y=a.getX(w),_=a.getX(w+1),b=a.getX(w+2);n=wa(this,f,e,i,l,u,h,y,_,b),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let S=a.getX(m),E=a.getX(m+1),w=a.getX(m+2);n=wa(this,o,e,i,l,u,h,S,E,w),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=S,R=E;w<R;w+=3){let y=w,_=w+1,b=w+2;n=wa(this,f,e,i,l,u,h,y,_,b),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let S=m,E=m+1,w=m+2;n=wa(this,o,e,i,l,u,h,S,E,w),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function gg(r,e,t,i,n,s,o,a){let c;if(e.side===pt?c=i.intersectTriangle(o,s,n,!0,a):c=i.intersectTriangle(n,s,o,e.side===Di,a),c===null)return null;ba.copy(a),ba.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(ba);return l<t.near||l>t.far?null:{distance:l,point:ba.clone(),object:r}}function wa(r,e,t,i,n,s,o,a,c,l){r.getVertexPosition(a,xa),r.getVertexPosition(c,va),r.getVertexPosition(l,Ma);let u=gg(r,e,t,i,xa,va,Ma,Zh);if(u){let h=new A;ji.getBarycoord(Zh,xa,va,Ma,h),n&&(u.uv=ji.getInterpolatedAttribute(n,a,c,l,h,new te)),s&&(u.uv1=ji.getInterpolatedAttribute(s,a,c,l,h,new te)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,c,l,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new A,materialIndex:0};ji.getNormal(xa,va,Ma,d.normal),u.face=d,u.barycoord=h}return u}var Qn=class extends bt{constructor(e=null,t=1,i=1,n,s,o,a,c,l=gt,u=gt,h,d){super(null,o,a,c,l,u,n,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends Si{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var jn=new ke,Jh=new ke,ya=[],Qh=new ii,_g=new ke,fo=new He,mo=new bi,er=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jn),Qh.copy(e.boundingBox).applyMatrix4(jn),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jn),mo.copy(e.boundingSphere).applyMatrix4(jn),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),e.ray.intersectsSphere(mo)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,jn),Jh.multiplyMatrices(i,jn),fo.matrixWorld=Jh,fo.raycast(e,ya);for(let o=0,a=ya.length;o<a;o++){let c=ya[o];c.instanceId=s,c.object=this,t.push(c)}ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(n*this.count),n,this.count,An,Dt));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var rn=new bi,xg=new te(.5,.5),Ta=new A,$i=class{constructor(e=new ri,t=new ri,i=new ri,n=new ri,s=new ri,o=new ri){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yt,i=!1){let n=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],g=s[8],x=s[9],m=s[10],f=s[11],S=s[12],E=s[13],w=s[14],R=s[15];if(n[0].setComponents(l-o,p-u,f-g,R-S).normalize(),n[1].setComponents(l+o,p+u,f+g,R+S).normalize(),n[2].setComponents(l+a,p+h,f+x,R+E).normalize(),n[3].setComponents(l-a,p-h,f-x,R-E).normalize(),i)n[4].setComponents(c,d,m,w).normalize(),n[5].setComponents(l-c,p-d,f-m,R-w).normalize();else if(n[4].setComponents(l-c,p-d,f-m,R-w).normalize(),t===Yt)n[5].setComponents(l+c,p+d,f+m,R+w).normalize();else if(t===ar)n[5].setComponents(c,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rn)}intersectsSprite(e){rn.center.set(0,0,0);let t=xg.distanceTo(e.center);return rn.radius=.7071067811865476+t,rn.applyMatrix4(e.matrixWorld),this.intersectsSphere(rn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ta.x=n.normal.x>0?e.max.x:e.min.x,Ta.y=n.normal.y>0?e.max.y:e.min.y,Ta.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jh=new ke,Ea=class r{constructor(){this.coordinateSystem=Yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];jh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new $i),i[n].setFromProjectionMatrix(jh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new $i),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var es=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var Ca=new A,Pa=new A,eu=new ke,go=new Ki,Aa=new bi,ac=new A,tu=new A,Da=class extends et{constructor(e=new at,t=new es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Ca.fromBufferAttribute(t,n-1),Pa.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ca.distanceTo(Pa);e.setAttribute("lineDistance",new Ve(i,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(n),Aa.radius+=s,e.ray.intersectsSphere(Aa)===!1)return;eu.copy(n).invert(),go.copy(e.ray).applyMatrix4(eu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=u.getX(x),S=u.getX(x+1),E=Ra(this,e,go,c,f,S,x);E&&t.push(E)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),f=Ra(this,e,go,c,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=Ra(this,e,go,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Ra(this,e,go,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ra(r,e,t,i,n,s,o){let a=r.geometry.attributes.position;if(Ca.fromBufferAttribute(a,n),Pa.fromBufferAttribute(a,s),t.distanceSqToSegment(Ca,Pa,ac,tu)>i)return;ac.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(ac);if(!(l<e.near||l>e.far))return{distance:l,point:tu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var iu=new A,ru=new A,_o=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)iu.fromBufferAttribute(t,n),ru.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+iu.distanceTo(ru);e.setAttribute("lineDistance",new Ve(i,1))}else we("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ts=class extends bt{constructor(e=[],t=Qi,i,n,s,o,a,c,l,u){super(e,t,i,n,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var xo=class extends bt{constructor(e,t,i,n,s,o,a,c,l){super(e,t,i,n,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends bt{constructor(e,t,i=Ht,n,s,o,a=gt,c=gt,l,u=di,h=1){if(u!==di&&u!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,n,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var is=class extends yi{constructor(e,t=Ht,i=Qi,n,s,o=gt,a=gt,c,l=di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,n,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var rs=class extends bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var It=class r extends at{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,n,o,2),g("x","z","y",1,-1,e,i,-t,n,o,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2));function g(x,m,f,S,E,w,R,y,_,b,L){let C=w/_,N=R/b,O=w/2,z=R/2,D=y/2,W=_+1,K=b+1,X=0,ne=0,Y=new A;for(let ee=0;ee<K;ee++){let F=ee*N-z;for(let q=0;q<W;q++){let ie=q*C-O;Y[x]=ie*S,Y[m]=F*E,Y[f]=D,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[f]=y>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(q/_),h.push(1-ee/b),X+=1}}for(let ee=0;ee<b;ee++)for(let F=0;F<_;F++){let q=d+F+W*ee,ie=d+F+W*(ee+1),B=d+(F+1)+W*(ee+1),re=d+(F+1)+W*ee;c.push(q,ie,re),c.push(ie,B,re),ne+=6}a.addGroup(p,ne,L),p+=ne,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var La=class r extends at{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+s,x=n+1,m=new A,f=new A;for(let S=0;S<=g;S++){let E=0,w=0,R=0,y=0;if(S<=i){let L=S/i,C=L*Math.PI/2;w=-u-e*Math.cos(C),R=e*Math.sin(C),y=-e*Math.cos(C),E=L*h}else if(S<=i+s){let L=(S-i)/s;w=-u+L*t,R=e,y=0,E=h+L*d}else{let L=(S-i-s)/i,C=L*Math.PI/2;w=u+e*Math.sin(C),R=e*Math.cos(C),y=e*Math.sin(C),E=h+d+L*h}let _=Math.max(0,Math.min(1,E/p)),b=0;S===0?b=.5/n:S===g&&(b=-.5/n);for(let L=0;L<=n;L++){let C=L/n,N=C*Math.PI*2,O=Math.sin(N),z=Math.cos(N);f.x=-R*z,f.y=w,f.z=R*O,a.push(f.x,f.y,f.z),m.set(-R*z,y,R*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+b,_)}if(S>0){let L=(S-1)*x;for(let C=0;C<n;C++){let N=L+C,O=L+C+1,z=S*x+C,D=S*x+C+1;o.push(N,O,z),o.push(O,D,z)}}}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ia=class r extends at{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new A,u=new te;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=i+h/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ns=class r extends at{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let u=[],h=[],d=[],p=[],g=0,x=[],m=i/2,f=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function S(){let w=new A,R=new A,y=0,_=(t-e)/i;for(let b=0;b<=s;b++){let L=[],C=b/s,N=C*(t-e)+e;for(let O=0;O<=n;O++){let z=O/n,D=z*c+a,W=Math.sin(D),K=Math.cos(D);R.x=N*W,R.y=-C*i+m,R.z=N*K,h.push(R.x,R.y,R.z),w.set(W,_,K).normalize(),d.push(w.x,w.y,w.z),p.push(z,1-C),L.push(g++)}x.push(L)}for(let b=0;b<n;b++)for(let L=0;L<s;L++){let C=x[L][b],N=x[L+1][b],O=x[L+1][b+1],z=x[L][b+1];(e>0||L!==0)&&(u.push(C,N,z),y+=3),(t>0||L!==s-1)&&(u.push(N,O,z),y+=3)}l.addGroup(f,y,0),f+=y}function E(w){let R=g,y=new te,_=new A,b=0,L=w===!0?e:t,C=w===!0?1:-1;for(let O=1;O<=n;O++)h.push(0,m*C,0),d.push(0,C,0),p.push(.5,.5),g++;let N=g;for(let O=0;O<=n;O++){let D=O/n*c+a,W=Math.cos(D),K=Math.sin(D);_.x=L*K,_.y=m*C,_.z=L*W,h.push(_.x,_.y,_.z),d.push(0,C,0),y.x=W*.5+.5,y.y=K*.5*C+.5,p.push(y.x,y.y),g++}for(let O=0;O<n;O++){let z=R+O,D=N+O;w===!0?u.push(D,D+1,z):u.push(D+1,D,z),b+=3}l.addGroup(f,b,w===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Na=new A,Ua=new A,lc=new A,Fa=new ji,Ba=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(wr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:f}=Fa;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),Fa.getNormal(lc),h[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,h[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,h[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){let E=(S+1)%3,w=h[S],R=h[E],y=Fa[u[S]],_=Fa[u[E]],b=`${w}_${R}`,L=`${R}_${w}`,C=d.get(L);C?(lc.dot(C.normal)<=s&&(p.push(y.x,y.y,y.z),p.push(_.x,_.y,_.z)),d.set(L,null)):d.has(b)||d.set(b,{index0:l[S],index1:l[E],normal:lc.clone()})}}for(let g of d.values())if(g){let{index0:x,index1:m}=g;Na.fromBufferAttribute(a,x),Ua.fromBufferAttribute(a,m),p.push(Na.x,Na.y,Na.z),p.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new Ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var fc={};Om(fc,{ArcCurve:()=>Oa,CatmullRomCurve3:()=>nn,CubicBezierCurve:()=>ka,CubicBezierCurve3:()=>Ga,EllipseCurve:()=>ss,LineCurve:()=>Ha,LineCurve3:()=>za,QuadraticBezierCurve:()=>Va,QuadraticBezierCurve3:()=>os,SplineCurve:()=>Wa});var At=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(s-1);let u=i[n],d=i[n+1]-u,p=(o-u)/d;return(n+p)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),c=t||(o.isVector2?new te:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,n=[],s=[],o=[],a=new A,c=new ke;for(let p=0;p<=e;p++){let g=p/e;n[p]=this.getTangentAt(g,new A)}s[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,u=Math.abs(n[0].x),h=Math.abs(n[0].y),d=Math.abs(n[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(n[p-1],n[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Be(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(Be(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(n[g],p*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};var ss=class extends At{constructor(e=0,t=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new te){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Oa=class extends ss{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let r=0,e=0,t=0,i=0;function n(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){n(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,n(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+i*a}}}var nu=new A,su=new A,cc=new dc,hc=new dc,uc=new dc,nn=class extends At{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new A){let i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=n[(a-1)%s]:(su.subVectors(n[0],n[1]).add(n[0]),l=su);let h=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?u=n[(a+2)%s]:(nu.subVectors(n[s-1],n[s-2]).add(n[s-1]),u=nu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),cc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),hc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),uc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),hc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),uc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(cc.calc(c),hc.calc(c),uc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pc(r,e,t,i,n){let s=(i-e)*.5,o=(n-t)*.5,a=r*r,c=r*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*r+t}function vg(r,e){let t=1-r;return t*t*e}function Mg(r,e){return 2*(1-r)*r*e}function Sg(r,e){return r*r*e}function sn(r,e,t,i){return vg(r,e)+Mg(r,t)+Sg(r,i)}function bg(r,e){let t=1-r;return t*t*t*e}function wg(r,e){let t=1-r;return 3*t*t*r*e}function yg(r,e){return 3*(1-r)*r*r*e}function Tg(r,e){return r*r*r*e}function on(r,e,t,i,n){return bg(r,e)+wg(r,t)+yg(r,i)+Tg(r,n)}var ka=class extends At{constructor(e=new te,t=new te,i=new te,n=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new te){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(on(e,n.x,s.x,o.x,a.x),on(e,n.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Ga=class extends At{constructor(e=new A,t=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new A){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(on(e,n.x,s.x,o.x,a.x),on(e,n.y,s.y,o.y,a.y),on(e,n.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Ha=class extends At{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var za=class extends At{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Va=class extends At{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(sn(e,n.x,s.x,o.x),sn(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var os=class extends At{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(sn(e,n.x,s.x,o.x),sn(e,n.y,s.y,o.y),sn(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Wa=class extends At{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),a=s-o,c=n[o===0?o:o-1],l=n[o],u=n[o>n.length-2?n.length-1:o+1],h=n[o>n.length-3?n.length-1:o+2];return i.set(pc(a,c.x,l.x,u.x,h.x),pc(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new te().fromArray(n))}return this}};var Pr=class r extends at{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(n),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let S=f*d-o;for(let E=0;E<l;E++){let w=E*h-s;g.push(w,-S,0),x.push(0,0,1),m.push(E/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let E=S+l*f,w=S+l*(f+1),R=S+1+l*(f+1),y=S+1+l*f;p.push(E,w,y),p.push(w,R,y)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var as=class r extends at{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new A,d=new A,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){let S=[],E=f/i,w=o+E*a,R=e*Math.cos(w),y=Math.sqrt(e*e-R*R),_=0;f===0&&o===0?_=.5/t:f===i&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let L=b/t,C=n+L*s;h.x=-y*Math.cos(C),h.y=R,h.z=y*Math.sin(C),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(L+_,1-E),S.push(l++)}u.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){let E=u[f][S+1],w=u[f][S],R=u[f+1][S],y=u[f+1][S+1];(f!==0||o>0)&&p.push(E,w,y),(f!==i-1||c<Math.PI)&&p.push(w,R,y)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vo=class r extends at{constructor(e=new os(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,c=new A,l=new te,u=new A,h=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function x(){for(let E=0;E<t;E++)m(E);m(s===!1?t:0),S(),f()}function m(E){u=e.getPointAt(E/t,u);let w=o.normals[E],R=o.binormals[E];for(let y=0;y<=n;y++){let _=y/n*Math.PI*2,b=Math.sin(_),L=-Math.cos(_);c.x=L*w.x+b*R.x,c.y=L*w.y+b*R.y,c.z=L*w.z+b*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let E=1;E<=t;E++)for(let w=1;w<=n;w++){let R=(n+1)*(E-1)+(w-1),y=(n+1)*E+(w-1),_=(n+1)*E+w,b=(n+1)*(E-1)+w;g.push(R,y,b),g.push(y,_,b)}}function S(){for(let E=0;E<=t;E++)for(let w=0;w<=n;w++)l.x=E/t,l.y=w/n,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function pr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(ou(n))n.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(ou(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function si(r){let e={};for(let t=0;t<r.length;t++){let i=pr(r[t]);for(let n in i)e[n]=i[n]}return e}function ou(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function au(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Xa(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}var tr={clone:pr,merge:si};var lu=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var cu=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var dt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lu,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(n.value);break;case"v2":this.uniforms[i].value=new te().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new it().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Le().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var an=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fr=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mo=class extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=_n,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qa=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Ya=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var So=class extends es{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};var Dr=class extends et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var bo=class extends Dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var mc=new ke,hu=new A,uu=new A,ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=wt,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(hu),uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,c=n?n.x/s.x:0,l=n?n.y/s.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ka=new A,$a=new jt,ir=new A,cs=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ka,$a,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,$a,ir.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ka,$a,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,$a,ir.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var Lr=new A,du=new te,pu=new te,Rt=class extends cs{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,du,pu),t.subVectors(pu,du)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*n/c,t-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Za=class extends ls{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0}};var ln=class extends Dr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Za}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}};var mr=class extends cs{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,o=i+e,a=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ja=class extends ls{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var wo=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new Ja}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hs=-90,us=1,cn=class extends et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Rt(hs,us,e,t);n.layers=this.layers,this.add(n);let s=new Rt(hs,us,e,t);s.layers=this.layers,this.add(s);let o=new Rt(hs,us,e,t);o.layers=this.layers,this.add(o);let a=new Rt(hs,us,e,t);a.layers=this.layers,this.add(a);let c=new Rt(hs,us,e,t);c.layers=this.layers,this.add(c);let l=new Rt(hs,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yt)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}};var Qa=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Eg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Eg(){this._document.hidden===!1&&this.reset()}var fu=new ke,To=class{constructor(e,t,i=0,n=1/0){this.ray=new Ki(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fu),this}intersectObject(e,t=!0,i=[]){return gc(e,this,i,t),i.sort(mu),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)gc(e[n],this,i,t);return i.sort(mu),i}};function mu(r,e){return r.distance-e.distance}function gc(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)gc(s[o],e,t,!0)}}var ds=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Be(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eo=class extends zt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _c(r,e,t,i){let n=Ag(i);switch(t){case Zo:return r*e;case An:return r*e/n.components*n.byteLength;case Rn:return r*e/n.components*n.byteLength;case vi:return r*e*2/n.components*n.byteLength;case Cn:return r*e*2/n.components*n.byteLength;case Jo:return r*e*3/n.components*n.byteLength;case Jt:return r*e*4/n.components*n.byteLength;case Pn:return r*e*4/n.components*n.byteLength;case Dn:case Ln:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case In:case Nn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Is:case Us:return Math.max(r,16)*Math.max(e,8)/4;case Ls:case Ns:return Math.max(r,8)*Math.max(e,8)/2;case Fs:case Bs:case ks:case Gs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Os:case Wr:case Hs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case zs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vs:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ws:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Xs:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case qs:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ys:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ks:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case $s:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Zs:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Js:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Qs:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case js:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case eo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case to:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case io:case ro:case no:return Math.ceil(r/4)*Math.ceil(e/4)*16;case so:case oo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Xr:case ao:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ag(r){switch(r){case wt:case qo:return{byteLength:1,components:1};case or:case Yo:case _t:return{byteLength:2,components:1};case Tn:case En:return{byteLength:2,components:4};case Ht:case yn:case Dt:return{byteLength:4,components:1};case Ko:case $o:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ja(){let r=null,e=!1,t=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function gu(r){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(r.bindBuffer(l,a),h.length===0)r.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];r.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:s,update:o}}var _u=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var xu=`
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
`;var vu=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Mu=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Su=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var bu=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var wu=`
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
`;var yu=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Tu=`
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
`;var Eu=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Au=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Ru=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Cu=`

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

`;var Pu=`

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

`;var Du=`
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
`;var Lu=`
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
`;var Iu=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Nu=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var Uu=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Fu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var Bu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var Ou=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var ku=`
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
`;var Gu=`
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
`;var Hu=`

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
`;var zu=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Vu=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Wu=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Xu=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var qu=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Yu=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Ku=`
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
`;var $u=`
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
`;var Zu=`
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
`;var Ju=`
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
`;var Qu=`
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
`;var ju=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var ed=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var td=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var id=`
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
`;var rd=`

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
`;var nd=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var sd=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var od=`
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
`;var ad=`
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
`;var ld=`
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
`;var cd=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var hd=`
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
`;var ud=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var dd=`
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
`;var pd=`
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
`;var fd=`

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
`;var md=`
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
`;var gd=`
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
`;var _d=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var xd=`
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
`;var vd=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Md=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Sd=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var bd=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var wd=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var yd=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Td=`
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
`;var Ed=`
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
`;var Ad=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Rd=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Cd=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Pd=`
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
`;var Dd=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Ld=`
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
`;var Id=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Nd=`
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

`;var Ud=`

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
`;var Fd=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Bd=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Od=`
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
`;var kd=`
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
`;var Gd=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Hd=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var zd=`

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
`;var Vd=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var Wd=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Xd=`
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
`;var qd=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Yd=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Kd=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var $d=`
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
`;var Zd=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Jd=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Qd=`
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
`;var jd=`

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
`;var ep=`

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


`;var tp=`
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
`;var ip=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var rp=`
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
`;var np=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var sp=`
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
`;var op=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var ap=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var lp=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var cp=`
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
`;var hp=`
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
`;var up=`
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
`;var dp=`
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
`;var pp=`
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
`;var fp=`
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
`;var mp=`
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
`;var gp=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,_p=`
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
`;var xp=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,vp=`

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
`;var Mp=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Sp=`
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
`;var bp=`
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
`,wp=`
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
`;var yp=`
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
`,Tp=`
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
`;var Ep=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Ap=`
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
`;var Rp=`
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
`,Cp=`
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
`;var Pp=`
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
`,Dp=`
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
`;var Lp=`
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
`,Ip=`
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
`;var Np=`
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
`,Up=`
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
`;var Fp=`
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
`,Bp=`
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
`;var Op=`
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
`,kp=`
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
`;var Gp=`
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
`,Hp=`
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
`;var zp=`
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
`,Vp=`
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
`;var Wp=`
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
`,Xp=`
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
`;var qp=`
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
`,Yp=`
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
`;var Kp=`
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
`,$p=`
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
`;var We={alphahash_fragment:_u,alphahash_pars_fragment:xu,alphamap_fragment:vu,alphamap_pars_fragment:Mu,alphatest_fragment:Su,alphatest_pars_fragment:bu,aomap_fragment:wu,aomap_pars_fragment:yu,batching_pars_vertex:Tu,batching_vertex:Eu,begin_vertex:Au,beginnormal_vertex:Ru,bsdfs:Cu,iridescence_fragment:Pu,bumpmap_pars_fragment:Du,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Uu,color_fragment:Fu,color_pars_fragment:Bu,color_pars_vertex:Ou,color_vertex:ku,common:Gu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:zu,displacementmap_vertex:Vu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:qu,colorspace_pars_fragment:Yu,envmap_fragment:Ku,envmap_common_pars_fragment:$u,envmap_pars_fragment:Zu,envmap_pars_vertex:Ju,envmap_physical_pars_fragment:ld,envmap_vertex:Qu,fog_vertex:ju,fog_pars_vertex:ed,fog_fragment:td,fog_pars_fragment:id,gradientmap_pars_fragment:rd,lightmap_pars_fragment:nd,lights_lambert_fragment:sd,lights_lambert_pars_fragment:od,lights_pars_begin:ad,lights_toon_fragment:cd,lights_toon_pars_fragment:hd,lights_phong_fragment:ud,lights_phong_pars_fragment:dd,lights_physical_fragment:pd,lights_physical_pars_fragment:fd,lights_fragment_begin:md,lights_fragment_maps:gd,lights_fragment_end:_d,lightprobes_pars_fragment:xd,logdepthbuf_fragment:vd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:bd,map_fragment:wd,map_pars_fragment:yd,map_particle_fragment:Td,map_particle_pars_fragment:Ed,metalnessmap_fragment:Ad,metalnessmap_pars_fragment:Rd,morphinstance_vertex:Cd,morphcolor_vertex:Pd,morphnormal_vertex:Dd,morphtarget_pars_vertex:Ld,morphtarget_vertex:Id,normal_fragment_begin:Nd,normal_fragment_maps:Ud,normal_pars_fragment:Fd,normal_pars_vertex:Bd,normal_vertex:Od,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Vd,opaque_fragment:Wd,packing:Xd,premultiplied_alpha_fragment:qd,project_vertex:Yd,dithering_fragment:Kd,dithering_pars_fragment:$d,roughnessmap_fragment:Zd,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:Qd,shadowmap_pars_vertex:jd,shadowmap_vertex:ep,shadowmask_pars_fragment:tp,skinbase_vertex:ip,skinning_pars_vertex:rp,skinning_vertex:np,skinnormal_vertex:sp,specularmap_fragment:op,specularmap_pars_fragment:ap,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:hp,transmission_pars_fragment:up,uv_pars_fragment:dp,uv_pars_vertex:pp,uv_vertex:fp,worldpos_vertex:mp,background_vert:gp,background_frag:_p,backgroundCube_vert:xp,backgroundCube_frag:vp,cube_vert:Mp,cube_frag:Sp,depth_vert:bp,depth_frag:wp,distance_vert:yp,distance_frag:Tp,equirect_vert:Ep,equirect_frag:Ap,linedashed_vert:Rp,linedashed_frag:Cp,meshbasic_vert:Pp,meshbasic_frag:Dp,meshlambert_vert:Lp,meshlambert_frag:Ip,meshmatcap_vert:Np,meshmatcap_frag:Up,meshnormal_vert:Fp,meshnormal_frag:Bp,meshphong_vert:Op,meshphong_frag:kp,meshphysical_vert:Gp,meshphysical_frag:Hp,meshtoon_vert:zp,meshtoon_frag:Vp,points_vert:Wp,points_frag:Xp,shadow_vert:qp,shadow_frag:Yp,sprite_vert:Kp,sprite_frag:$p};var ve={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}};var Fi={basic:{uniforms:si([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:si([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:si([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:si([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:si([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Re(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:si([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:si([ve.points,ve.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:si([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:si([ve.common,ve.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:si([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:si([ve.sprite,ve.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:si([ve.common,ve.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:si([ve.lights,ve.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Fi.physical={uniforms:si([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var el={r:0,b:0,g:0},Xg=new ke,Zp=new Le;Zp.set(-1,0,0,0,1,0,0,0,1);function Jp(r,e,t,i,n,s){let o=new Re(0),a=n===!0?0:1,c,l,u=null,h=0,d=null;function p(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let w=S.backgroundBlurriness>0;E=e.get(E,w)}return E}function g(S){let E=!1,w=p(S);w===null?m(o,a):w&&w.isColor&&(m(w,1),E=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(S,E){let w=p(E);w&&w.isCubeTexture?(l===void 0&&(l=new He(new It(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:pr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(E.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zp),l.material.toneMapped=Oe.getTransfer(w.colorSpace)!==Ke,(u!==w||h!==w.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=w,h=w.version,d=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new He(new Pr(2,2),new dt({name:"BackgroundMaterial",uniforms:pr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(w.colorSpace)!==Ke,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,d=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,E){S.getRGB(el,Xa(r)),t.buffers.color.setClear(el.r,el.g,el.b,E,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:g,addToRenderList:x,dispose:f}}function Qp(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(N,O,z,D,W){let K=!1,X=h(N,D,z,O);s!==X&&(s=X,l(s.object)),K=p(N,D,z,W),K&&g(N,D,z,W),W!==null&&e.update(W,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,w(N,O,z,D),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return r.createVertexArray()}function l(N){return r.bindVertexArray(N)}function u(N){return r.deleteVertexArray(N)}function h(N,O,z,D){let W=D.wireframe===!0,K=i[O.id];K===void 0&&(K={},i[O.id]=K);let X=N.isInstancedMesh===!0?N.id:0,ne=K[X];ne===void 0&&(ne={},K[X]=ne);let Y=ne[z.id];Y===void 0&&(Y={},ne[z.id]=Y);let ee=Y[W];return ee===void 0&&(ee=d(c()),Y[W]=ee),ee}function d(N){let O=[],z=[],D=[];for(let W=0;W<t;W++)O[W]=0,z[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:D,object:N,attributes:{},index:null}}function p(N,O,z,D){let W=s.attributes,K=O.attributes,X=0,ne=z.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let F=W[Y],q=K[Y];if(q===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),F===void 0||F.attribute!==q||q&&F.data!==q.data)return!0;X++}return s.attributesNum!==X||s.index!==D}function g(N,O,z,D){let W={},K=O.attributes,X=0,ne=z.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let F=K[Y];F===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(F=N.instanceColor));let q={};q.attribute=F,F&&F.data&&(q.data=F.data),W[Y]=q,X++}s.attributes=W,s.attributesNum=X,s.index=D}function x(){let N=s.newAttributes;for(let O=0,z=N.length;O<z;O++)N[O]=0}function m(N){f(N,0)}function f(N,O){let z=s.newAttributes,D=s.enabledAttributes,W=s.attributeDivisors;z[N]=1,D[N]===0&&(r.enableVertexAttribArray(N),D[N]=1),W[N]!==O&&(r.vertexAttribDivisor(N,O),W[N]=O)}function S(){let N=s.newAttributes,O=s.enabledAttributes;for(let z=0,D=O.length;z<D;z++)O[z]!==N[z]&&(r.disableVertexAttribArray(z),O[z]=0)}function E(N,O,z,D,W,K,X){X===!0?r.vertexAttribIPointer(N,O,z,W,K):r.vertexAttribPointer(N,O,z,D,W,K)}function w(N,O,z,D){x();let W=D.attributes,K=z.getAttributes(),X=O.defaultAttributeValues;for(let ne in K){let Y=K[ne];if(Y.location>=0){let ee=W[ne];if(ee===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){let F=ee.normalized,q=ee.itemSize,ie=e.get(ee);if(ie===void 0)continue;let B=ie.buffer,re=ie.type,se=ie.bytesPerElement,ce=re===r.INT||re===r.UNSIGNED_INT||ee.gpuType===yn;if(ee.isInterleavedBufferAttribute){let de=ee.data,Pe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,ht=ee.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ne=0;Ne<Y.locationSize;Ne++)f(Y.location+Ne,de.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ne=0;Ne<Y.locationSize;Ne++)m(Y.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,B);for(let Ne=0;Ne<Y.locationSize;Ne++)E(Y.location+Ne,q/Y.locationSize,re,F,Pe*se,(ht+q/Y.locationSize*Ne)*se,ce)}else{if(ee.isInstancedBufferAttribute){for(let de=0;de<Y.locationSize;de++)f(Y.location+de,ee.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<Y.locationSize;de++)m(Y.location+de);r.bindBuffer(r.ARRAY_BUFFER,B);for(let de=0;de<Y.locationSize;de++)E(Y.location+de,q/Y.locationSize,re,F,q*se,q/Y.locationSize*de*se,ce)}}else if(X!==void 0){let F=X[ne];if(F!==void 0)switch(F.length){case 2:r.vertexAttrib2fv(Y.location,F);break;case 3:r.vertexAttrib3fv(Y.location,F);break;case 4:r.vertexAttrib4fv(Y.location,F);break;default:r.vertexAttrib1fv(Y.location,F)}}}}S()}function R(){L();for(let N in i){let O=i[N];for(let z in O){let D=O[z];for(let W in D){let K=D[W];for(let X in K)u(K[X].object),delete K[X];delete D[W]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let z in O){let D=O[z];for(let W in D){let K=D[W];for(let X in K)u(K[X].object),delete K[X];delete D[W]}}delete i[N.id]}function _(N){for(let O in i){let z=i[O];for(let D in z){let W=z[D];if(W[N.id]===void 0)continue;let K=W[N.id];for(let X in K)u(K[X].object),delete K[X];delete W[N.id]}}}function b(N){for(let O in i){let z=i[O],D=N.isInstancedMesh===!0?N.id:0,W=z[D];if(W!==void 0){for(let K in W){let X=W[K];for(let ne in X)u(X[ne].object),delete X[ne];delete W[K]}delete z[D],Object.keys(z).length===0&&delete i[O]}}}function L(){C(),o=!0,s!==n&&(s=n,l(s.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function jp(r,e,t){let i;function n(c){i=c}function s(c,l){r.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(r.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function ef(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(_){return!(_!==Jt&&i.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===_t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==wt&&_!==Dt&&!b&&i.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(we("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=r.getParameter(r.MAX_SAMPLES),y=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:w,maxSamples:R,samples:y}}function tf(r){let e=this,t=null,i=0,n=!1,s=!1,o=new ri,a=new Le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||n;return n=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=r.get(h);if(!n||g===null||g.length===0||s&&!m)s?u(null):l();else{let S=s?0:i,E=S*4,w=f.clippingState||null;c.value=w,w=u(g,d,E,p);for(let R=0;R!==E;++R)w[R]=t[R];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,w=p;E!==x;++E,w+=4)o.copy(h[E]).applyMatrix4(S,a),o.normal.toArray(m,w),m[w+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ir=class extends xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ts(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new It(5,5,5),s=new dt({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pt,blending:Li});s.uniforms.tEquirect.value=t;let o=new He(n,s),a=t.minFilter;return t.minFilter===_i&&(t.minFilter=Tt),new cn(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}};var rf=256,qg=3,Yg=20,af=256,lf=16,Kg=3,$g=new A,Zg=new Re,Nr=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cn(1,10,null),this._boxMesh=new He(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:o=256,position:a=$g}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Zg));let m=new cn(i,n,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rf,Nl(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===br?this._setSize(e.image.length===0?rf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=nf(e,!1,!1),i=Math.log2(e)-qg;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qi||e.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=Qg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/lf);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-Kg)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(af*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function nf(r,e,t){return new Ir(r,{minFilter:_i,generateMipmaps:e,type:_t,colorSpace:Yr,depthBuffer:t})}function Ao(r,e,t){return new dt({name:r,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:pt,blending:Li,depthTest:!1,depthWrite:!1})}function Jg(){return Ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function Qg(){return Ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function jg(){return Ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yg}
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
	`)}function sf(){return Ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return Ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cf(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Vo||p===Wo)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Ir(g.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Vo||p===Wo,x=p===Qi||p===br;if(g||x){let m=t.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Nr(r)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return g&&S&&S.height>0||x&&S&&c(S)?(i===null&&(i=new Nr(r)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===Vo?d.mapping=Qi:p===Wo&&(d.mapping=br),d}function c(d){let p=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function l(d){let p=d.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function hf(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&$r("WebGLRenderer: "+i+" extension not supported."),n}}}function uf(r,e,t,i){let n={},s=new WeakMap,o=new FinalizationRegistry(g=>delete n[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete n[g.id],o.unregister(g);let x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)e.update(x[m],r.ARRAY_BUFFER)}function h(g){let x=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let S=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?Zn:$n,w=new E(Math.ceil(S/3)*6,1),R=w.array;if(x!==null){let _=x.array;f=x.version;for(let b=0,L=0;b<S;b+=3){let C=_[b+0],N=_[b+1],O=_[b+2];R[L++]=C,R[L++]=N,R[L++]=N,R[L++]=O,R[L++]=O,R[L++]=C}}else{f=m.version;for(let _=0,b=0;_<S;_+=3){let L=_+0,C=_+1,N=_+2;R[b++]=L,R[b++]=C,R[b++]=C,R[b++]=N,R[b++]=N,R[b++]=L}}w.version=f;let y=s.get(g);y&&e.remove(y),s.set(g,w)}function d(g){let x=s.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&h(g)}else h(g);return s.get(g)}function p(){for(let g in n){let x=n[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function df(r,e,t){let i;function n(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){r.drawElements(i,d,s,h*o),t.update(d,i,1)}function l(h,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];t.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function pf(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function ff(r,e,t){let i=new WeakMap,n=new it;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let L=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let w=a.attributes.position.count*E,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let y=new Float32Array(w*R*4*h),_=new kn(y,w,R,h);_.type=Dt,_.needsUpdate=!0;let b=E*4;for(let C=0;C<h;C++){let N=m[C],O=f[C],z=S[C],D=w*R*4*C;for(let W=0;W<N.count;W++){let K=W*b;p===!0&&(n.fromBufferAttribute(N,W),y[D+K+0]=n.x,y[D+K+1]=n.y,y[D+K+2]=n.z,y[D+K+3]=0),g===!0&&(n.fromBufferAttribute(O,W),y[D+K+4]=n.x,y[D+K+5]=n.y,y[D+K+6]=n.z,y[D+K+7]=0),x===!0&&(n.fromBufferAttribute(z,W),y[D+K+8]=n.x,y[D+K+9]=n.y,y[D+K+10]=n.z,y[D+K+11]=z.itemSize===4?n.w:1)}}d={count:h,texture:_,size:new te(w,R)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function mf(r,e,t,i,n){let s=new WeakMap;function o(l){let u=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var e0={[xn]:"LINEAR_TONE_MAPPING",[vn]:"REINHARD_TONE_MAPPING",[Mn]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[bn]:"AGX_TONE_MAPPING",[wn]:"NEUTRAL_TONE_MAPPING",[Sn]:"CUSTOM_TONE_MAPPING"};function gf(r,e,t,i,n,s){let o=new xt(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new at;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let h=new an({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new He(u,h),p=new mr(-1,1,1,-1,0,1),g=null,x=null,m=!1,f,S=null,E=[],w=!1;this.setSize=function(R,y){o.setSize(R,y),a!==null&&a.setSize(R,y),c!==null&&c.setSize(R,y);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(R,y)}},this.setEffects=function(R){E=R,w=E.length>0&&E[0].isRenderPass===!0;let y=o.width,_=o.height;E.length>0&&a===null&&(a=new xt(y,_,{type:_t,depthBuffer:!1,stencilBuffer:!1}),c=new xt(y,_,{type:_t,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&E.some(L=>L.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new yi(y,_),s===!0&&(l.format=xi,l.type=zi)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let L=0;L<E.length;L++){let C=E[L];C.setSize&&C.setSize(y,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(R,y){if(m||R.toneMapping===gi&&E.length===0)return!1;if(S=y,y!==null){let _=y.width,b=y.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return w===!1&&R.setRenderTarget(o),f=R.toneMapping,R.toneMapping=gi,!0},this.hasRenderPass=function(){return w},this.end=function(R,y){R.toneMapping=f,m=!0;let _=o,b=a;for(let L=0;L<E.length;L++){let C=E[L];C.enabled!==!1&&(C.render(R,b,_,y),C.needsSwap!==!1&&(_=b,b=b===a?c:a))}if(g!==R.outputColorSpace||x!==R.toneMapping){g=R.outputColorSpace,x=R.toneMapping,h.defines={},Oe.getTransfer(g)===Ke&&(h.defines.SRGB_TRANSFER="");let L=e0[x];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(S),R.render(d,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var wf=new bt,yf=new yi(1,1),Tf=new is(1),Ef=new kn,Af=new oa,Rf=new ts,_f=[],xf=[],vf=new Float32Array(16),Mf=new Float32Array(9),Sf=new Float32Array(4);function ps(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=_f[n];if(s===void 0&&(s=new Float32Array(n),_f[n]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Nt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ut(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function tl(r,e){let t=xf[e];t===void 0&&(t=new Int32Array(e),xf[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function t0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function i0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;r.uniform2fv(this.addr,e),Ut(t,e)}}function r0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;r.uniform3fv(this.addr,e),Ut(t,e)}}function n0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;r.uniform4fv(this.addr,e),Ut(t,e)}}function s0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Sf.set(i),r.uniformMatrix2fv(this.addr,!1,Sf),Ut(t,i)}}function o0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Mf.set(i),r.uniformMatrix3fv(this.addr,!1,Mf),Ut(t,i)}}function a0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;vf.set(i),r.uniformMatrix4fv(this.addr,!1,vf),Ut(t,i)}}function l0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function c0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;r.uniform2iv(this.addr,e),Ut(t,e)}}function h0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;r.uniform3iv(this.addr,e),Ut(t,e)}}function u0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;r.uniform4iv(this.addr,e),Ut(t,e)}}function d0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function p0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;r.uniform2uiv(this.addr,e),Ut(t,e)}}function f0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;r.uniform3uiv(this.addr,e),Ut(t,e)}}function m0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;r.uniform4uiv(this.addr,e),Ut(t,e)}}function il(r){return r.version===0&&(r.compareFunction=ta,r.needsUpdate=!0),r}function g0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=il(yf):s=wf,t.setTexture2D(e||s,n)}function _0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Af,n)}function x0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=il(Tf):s=Rf,t.setTextureCube(e||s,n)}function v0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Ef,n)}function M0(r){switch(r){case 5126:return t0;case 35664:return i0;case 35665:return r0;case 35666:return n0;case 35674:return s0;case 35675:return o0;case 35676:return a0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return p0;case 36295:return f0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return v0}}function S0(r,e){r.uniform1fv(this.addr,e)}function b0(r,e){let t=ps(e,this.size,2);r.uniform2fv(this.addr,t)}function w0(r,e){let t=ps(e,this.size,3);r.uniform3fv(this.addr,t)}function y0(r,e){let t=ps(e,this.size,4);r.uniform4fv(this.addr,t)}function T0(r,e){let t=ps(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function E0(r,e){let t=ps(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function A0(r,e){let t=ps(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function R0(r,e){r.uniform1iv(this.addr,e)}function C0(r,e){r.uniform2iv(this.addr,e)}function P0(r,e){r.uniform3iv(this.addr,e)}function D0(r,e){r.uniform4iv(this.addr,e)}function L0(r,e){r.uniform1uiv(this.addr,e)}function I0(r,e){r.uniform2uiv(this.addr,e)}function N0(r,e){r.uniform3uiv(this.addr,e)}function U0(r,e){r.uniform4uiv(this.addr,e)}function F0(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Nt(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=il(yf):o=wf;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,s[a])}function B0(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Nt(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||Af,s[o])}function O0(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Nt(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=il(Tf):o=Rf;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,s[a])}function k0(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Nt(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Ef,s[o])}function G0(r){switch(r){case 5126:return S0;case 35664:return b0;case 35665:return w0;case 35666:return y0;case 35674:return T0;case 35675:return E0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return D0;case 5125:return L0;case 36294:return I0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return k0}}var Mc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M0(t.type)}},Sc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G0(t.type)}},bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(e,t[a.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function bf(r,e){r.seq.push(e),r.map[e.id]=e}function H0(r,e,t){let i=r.name,n=i.length;for(vc.lastIndex=0;;){let s=vc.exec(i),o=vc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){bf(t,l===void 0?new Mc(a,r,e):new Sc(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new bc(a),bf(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);H0(a,c,this)}let n=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function wc(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var z0=37297,V0=0;function W0(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Cf=new Le;function X0(r){Oe._getMatrix(Cf,Oe.workingColorSpace,r);let e=`mat3( ${Cf.elements.map(t=>t.toFixed(4))} )`;switch(Oe.getTransfer(r)){case Kr:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Pf(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+W0(r.getShaderSource(e),a)}else return s}function q0(r,e){let t=X0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y0={[xn]:"Linear",[vn]:"Reinhard",[Mn]:"Cineon",[Sr]:"ACESFilmic",[bn]:"AgX",[wn]:"Neutral",[Sn]:"Custom"};function K0(r,e){let t=Y0[e];return t===void 0?(we("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new A;function $0(){Oe.getLuminanceCoefficients(rl);let r=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function J0(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Q0(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ro(r){return r!==""}function Df(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(r){return r.replace(j0,e_)}function e_(r,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yc(t)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(r){return r.replace(t_,i_)}function i_(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Nf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var r_={[gn]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function n_(r){return r_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[br]:"ENVMAP_MODE_REFRACTION"};function o_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":s_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[_n]:"ENVMAP_BLENDING_MULTIPLY",[_h]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};function l_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":a_[r.combine]||"ENVMAP_BLENDING_NONE"}function Uf(r,e,t,i){let n=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=n_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=o_(t),h=l_(t),d=Z0(t),p=J0(s),g=n.createProgram(),x,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ro).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ro).join(`
`),m.length>0&&(m+=`
`)):(x=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),m=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?We.tonemapping_pars_fragment:"",t.toneMapping!==gi?K0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),$0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),o=yc(o),o=Df(o,t),o=Lf(o,t),a=yc(a),a=Df(a,t),a=Lf(a,t),o=If(o),a=If(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=f+x+o,E=f+m+a,w=wc(n,n.VERTEX_SHADER,S),R=wc(n,n.FRAGMENT_SHADER,E);n.attachShader(g,w),n.attachShader(g,R),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function y(C){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",O=n.getShaderInfoLog(w)||"",z=n.getShaderInfoLog(R)||"",D=N.trim(),W=O.trim(),K=z.trim(),X=!0,ne=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,w,R);else{let Y=Pf(n,w,"vertex"),ee=Pf(n,R,"fragment");Ye("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+ee)}else D!==""?we("WebGLProgram: Program Info Log:",D):(W===""||K==="")&&(ne=!1);ne&&(C.diagnostics={runnable:X,programLog:D,vertexShader:{log:W,prefix:x},fragmentShader:{log:K,prefix:m}})}n.deleteShader(w),n.deleteShader(R),_=new Ur(n,g),b=Q0(n,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(g,z0)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}var c_=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tc(e),t.set(e,i)),i}},Tc=class{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}};function h_(r){return r===vi||r===Wr||r===Xr}function Ff(r,e,t,i,n,s){let o=new Er,a=new nl,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,L,C,N,O){let z=C.fog,D=N.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||W,K),ne=d[_.type],Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&we("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,F=ee!==void 0?ee.length:0,q=0;D.morphAttributes.position!==void 0&&(q=1),D.morphAttributes.normal!==void 0&&(q=2),D.morphAttributes.color!==void 0&&(q=3);let ie,B,re,se;if(ne){let Me=Fi[ne];ie=Me.vertexShader,B=Me.fragmentShader}else{ie=_.vertexShader,B=_.fragmentShader;let Me=a.getVertexShaderStage(_),ot=a.getFragmentShaderStage(_);a.update(_,Me,ot),re=Me.id,se=ot.id}let ce=r.getRenderTarget(),de=r.state.buffers.depth.getReversed(),Pe=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,Ne=!!_.map,$e=!!_.matcap,tt=!!X,Ze=tt&&X.isPMREMTexture===!0,Xt=!!_.aoMap,Ct=!!_.lightMap,hi=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,Ji=!!_.displacementMap,Ot=!!_.emissiveMap,Ai=!!_.metalnessMap,Ri=!!_.roughnessMap,Ci=_.anisotropy>0,U=_.clearcoat>0,Pi=_.diffuseRoughness>0,ft=_.dispersion>0,mt=_.retroreflectivity>0,xe=_.iridescence>0,Pt=_.sheen>0,Ue=_.transmission>0,Ge=Ci&&!!_.anisotropyMap,T=U&&!!_.clearcoatMap,v=U&&!!_.clearcoatNormalMap,G=U&&!!_.clearcoatRoughnessMap,oe=Pi&&!!_.diffuseRoughnessMap,j=xe&&!!_.iridescenceMap,he=xe&&!!_.iridescenceThicknessMap,ge=Pt&&!!_.sheenColorMap,Z=Pt&&!!_.sheenRoughnessMap,J=!!_.specularMap,pe=!!_.specularColorMap,P=!!_.specularIntensityMap,Q=Ue&&!!_.transmissionMap,$=Ue&&!!_.thicknessMap,fe=!!_.gradientMap,le=!!_.alphaMap,ue=_.alphaTest>0,De=!!_.alphaHash,qe=!!_.extensions,ae=gi;_.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ae=r.toneMapping);let Ie=Ze?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xe={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:B,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&N.instanceColor!==null,instancingMorph:Pe&&N.morphTexture!==null,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:$e,envMap:tt,envMapMode:tt&&X.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ie.length-1:null,envMapSize:Ze?Ie[0].width:null,aoMap:Xt,lightMap:Ct,bumpMap:hi,normalMap:Mt,displacementMap:Ji,emissiveMap:Ot,normalMapObjectSpace:Mt&&_.normalMapType===Sh,normalMapTangentSpace:Mt&&_.normalMapType===qr,packedNormalMap:Mt&&_.normalMapType===qr&&h_(_.normalMap.format),metalnessMap:Ai,roughnessMap:Ri,anisotropy:Ci,anisotropyMap:Ge,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Pi,diffuseRoughnessMap:oe,dispersion:ft,retroreflection:mt,iridescence:xe,iridescenceMap:j,iridescenceThicknessMap:he,sheen:Pt,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:J,specularColorMap:pe,specularIntensityMap:P,transmission:Ue,transmissionMap:Q,thicknessMap:$,gradientMap:fe,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:De,combine:_.combine,mapUv:Ne&&p(_.map.channel),aoMapUv:Xt&&p(_.aoMap.channel),lightMapUv:Ct&&p(_.lightMap.channel),bumpMapUv:hi&&p(_.bumpMap.channel),normalMapUv:Mt&&p(_.normalMap.channel),displacementMapUv:Ji&&p(_.displacementMap.channel),emissiveMapUv:Ot&&p(_.emissiveMap.channel),metalnessMapUv:Ai&&p(_.metalnessMap.channel),roughnessMapUv:Ri&&p(_.roughnessMap.channel),anisotropyMapUv:Ge&&p(_.anisotropyMap.channel),clearcoatMapUv:T&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(_.sheenRoughnessMap.channel),specularMapUv:J&&p(_.specularMap.channel),specularColorMapUv:pe&&p(_.specularColorMap.channel),specularIntensityMapUv:P&&p(_.specularIntensityMap.channel),transmissionMapUv:Q&&p(_.transmissionMap.channel),thicknessMapUv:$&&p(_.thicknessMap.channel),alphaMapUv:le&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Mt||Ci),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ne||le),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===Ke,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(_.emissiveMap.colorSpace)===Ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===li,flipSided:_.side===pt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(b,_),f(b,_),b.push(r.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function f(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let b=d[_.type],L;if(b){let C=Fi[b];L=tr.clone(C.uniforms)}else L=_.uniforms;return L}function E(_,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new Uf(r,b,_,n),l.push(L),u.set(b,L)),L}function w(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){a.remove(_)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:l,dispose:y}}function Bf(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function u_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Of(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function kf(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,x,m,f){let S=r[e];return S===void 0?(S={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:f},r[e]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=g,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=f),e++,S}function c(d,p,g,x,m,f,S){S.reversedDepth===!0&&(m=-m);let E=a(d,p,g,x,m,f);g.transmission>0?i.push(E):g.transparent===!0?n.push(E):t.push(E)}function l(d,p,g,x,m,f){let S=a(d,p,g,x,m,f);g.transmission>0?i.unshift(S):g.transparent===!0?n.unshift(S):t.unshift(S)}function u(d,p){t.length>1&&t.sort(d||u_),i.length>1&&i.sort(p||Of),n.length>1&&n.sort(p||Of)}function h(){for(let d=e,p=r.length;d<p;d++){let g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:c,unshift:l,finish:h,sort:u}}function Gf(){let r=new WeakMap;function e(i,n){let s=r.get(i),o;return s===void 0?(o=new kf,r.set(i,[o])):n>=s.length?(o=new kf,s.push(o)):o=s[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function d_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Re};break;case"SpotLight":t={position:new A,direction:new A,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new A,halfWidth:new A,halfHeight:new A};break}return r[e.id]=t,t}}}function p_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var f_=0;function m_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Hf(r){let e=new d_,t=p_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);let n=new A,s=new ke,o=new ke;function a(l){let u=0,h=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,S=0,E=0,w=0,R=0,y=0,_=0,b=0,L=0,C=0;l.sort(m_);for(let O=0,z=l.length;O<z;O++){let D=l[O],W=D.color,K=D.intensity,X=D.distance,ne=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vi?ne=D.shadow.map.texture:ne=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*K,h+=W.g*K,d+=W.b*K;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],K);C++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,F=t.get(D);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=F,i.sunShadowMap[g]=ne;let q=ee.getViewportCount();for(let ie=0;ie<q;ie++)i.sunShadowMatrix[x+ie]=ee.getMatrix(ie),i.sunShadowCascade[x+ie]=ee._cascadeData[ie];x+=q,g++}i.sun[p]=Y,p++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,F=t.get(D);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=D.shadow.matrix,R++}i.directional[m]=Y,m++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(W).multiplyScalar(K),Y.distance=X,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[S]=Y;let ee=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,ee.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[S]=ee.matrix,D.castShadow){let F=t.get(D);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,i.spotShadow[S]=F,i.spotShadowMap[S]=ne,_++}S++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(W).multiplyScalar(K),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=Y,E++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ee=D.shadow,F=t.get(D);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,F.shadowCameraNear=ee.camera.near,F.shadowCameraFar=ee.camera.far,i.pointShadow[f]=F,i.pointShadowMap[f]=ne,i.pointShadowMatrix[f]=D.shadow.matrix,y++}i.point[f]=Y,f++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(K),Y.groundColor.copy(D.groundColor).multiplyScalar(K),i.hemi[w]=Y,w++}}E>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let N=i.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==f||N.spotLength!==S||N.rectAreaLength!==E||N.hemiLength!==w||N.numSunShadows!==g||N.numDirectionalShadows!==R||N.numPointShadows!==y||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=E,i.point.length=f,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,N.sunLength=p,N.directionalLength=m,N.pointLength=f,N.spotLength=S,N.rectAreaLength=E,N.hemiLength=w,N.numSunShadows=g,N.numDirectionalShadows=R,N.numPointShadows=y,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=C,i.version=f_++)}function c(l,u){let h=0,d=0,p=0,g=0,x=0,m=0,f=u.matrixWorldInverse;for(let S=0,E=l.length;S<E;S++){let w=l[S];if(w.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),h++}else if(w.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(f),d++}else if(w.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(f),g++}else if(w.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),o.identity(),s.copy(w.matrixWorld),s.premultiply(f),o.extractRotation(s),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:a,setupView:c,state:i}}function zf(r){let e=new Hf(r),t=[],i=[],n=[];function s(h){u.camera=h,t.length=0,i.length=0,n.length=0}function o(h){h.isLightProbeGrid?n.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),n.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Vf(r){let e=new WeakMap;function t(n,s=0){let o=e.get(n),a;return o===void 0?(a=new zf(r),e.set(n,[a])):s>=o.length?(a=new zf(r),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Xf=`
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
`;var __=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],x_=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],qf=new ke,Co=new A,Ec=new A;function Yf(r,e,t){let i=new $i,n=new te,s=new te,o=new it,a=new qa,c=new Ya,l={},u=t.maxTextureSize,h={[Di]:pt,[pt]:Di,[li]:li},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Wf,fragmentShader:Xf}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gn;let f=this.type;this.render=function(y,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Qc&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gn);let L=r.getRenderTarget(),C=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Li),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=f!==this.type;z&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=y.length;D<W;D++){let K=y[D],X=K.shadow;if(X===void 0){we("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);let ne=X.getFrameExtents();n.multiply(ne),s.copy(X.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/ne.x),n.x=s.x*ne.x,X.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/ne.y),n.y=s.y*ne.y,X.mapSize.y=s.y));let Y=r.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Vr){if(K.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xt(n.x,n.y,{format:vi,type:_t,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new yi(n.x,n.y,Dt),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=di,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gt,X.map.depthTexture.magFilter=gt}else K.isPointLight?(X.map=new Ir(n.x),X.map.depthTexture=new is(n.x,Ht)):(X.map=new xt(n.x,n.y),X.map.depthTexture=new yi(n.x,n.y,Ht)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=di,this.type===gn?(X.map.depthTexture.compareFunction=Y?ea:jo,X.map.depthTexture.minFilter=Tt,X.map.depthTexture.magFilter=Tt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gt,X.map.depthTexture.magFilter=gt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==n.x||X.map.height!==n.y)&&X.map.setSize(n.x,n.y);let ee=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,b);let F=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let q=0;q<ee;q++){let ie=X.getCamera(q);if(K.isPointLight){let B=X.camera,re=X.matrix,se=K.distance||B.far;se!==B.far&&(B.far=se,B.updateProjectionMatrix()),Co.setFromMatrixPosition(K.matrixWorld),B.position.copy(Co),Ec.copy(B.position),Ec.add(__[q]),B.up.copy(x_[q]),B.lookAt(Ec),B.updateMatrixWorld(),re.makeTranslation(-Co.x,-Co.y,-Co.z),qf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X._frustum.setFromProjectionMatrix(qf,B.coordinateSystem,B.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)r.setRenderTarget(X.map,q),r.clear();else{q===0&&(r.setRenderTarget(X.map),r.clear());let B=X.getViewport(q);o.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),O.viewport(o)}i=X.getFrustum(q),w(_,b,ie,K,F,this.type)}X.isPointLightShadow!==!0&&this.type===Vr&&S(X,b),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(L,C,N)};function S(y,_){let b=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new xt(n.x,n.y,{format:vi,type:_t}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,r.setRenderTarget(y.mapPass),r.clear(),r.renderBufferDirect(_,null,b,d,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,r.setRenderTarget(y.map),r.clear(),r.renderBufferDirect(_,null,b,p,x,null)}function E(y,_,b,L){let C=null,N=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?c:a,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=C.uuid,z=_.uuid,D=l[O];D===void 0&&(D={},l[O]=D);let W=D[z];W===void 0&&(W=C.clone(),D[z]=W,_.addEventListener("dispose",R)),C=W}if(C.visible=_.visible,C.wireframe=_.wireframe,L===Vr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:h[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=r.properties.get(C);O.light=b}return C}function w(y,_,b,L,C,N){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Vr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let D=e.update(y),W=y.material;if(Array.isArray(W)){let K=D.groups;for(let X=0,ne=K.length;X<ne;X++){let Y=K[X],ee=W[Y.materialIndex];if(ee&&ee.visible){let F=E(y,ee,L,N);y.onBeforeShadow(r,y,_,b,D,F,Y),r.renderBufferDirect(b,null,D,F,y,Y),y.onAfterShadow(r,y,_,b,D,F,Y)}}}else if(W.visible){let K=E(y,W,L,N);y.onBeforeShadow(r,y,_,b,D,K,null),r.renderBufferDirect(b,null,D,K,y,null),y.onAfterShadow(r,y,_,b,D,K,null)}}let z=y.children;for(let D=0,W=z.length;D<W;D++)w(z[D],_,b,L,C,N)}function R(y){y.target.removeEventListener("dispose",R);for(let b in l){let L=l[b],C=y.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Kf(r,e){function t(){let P=!1,Q=new it,$=null,fe=new it(0,0,0,0);return{setMask:function(le){$!==le&&!P&&(r.colorMask(le,le,le,le),$=le)},setLocked:function(le){P=le},setClear:function(le,ue,De,qe,ae){ae===!0&&(le*=qe,ue*=qe,De*=qe),Q.set(le,ue,De,qe),fe.equals(Q)===!1&&(r.clearColor(le,ue,De,qe),fe.copy(Q))},reset:function(){P=!1,$=null,fe.set(-1,0,0,0)}}}function i(){let P=!1,Q=!1,$=null,fe=null,le=null;return{setReversed:function(ue){if(Q!==ue){let De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Q=ue;let qe=le;le=null,this.setClear(qe)}},getReversed:function(){return Q},setTest:function(ue){ue?de(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(ue){$!==ue&&!P&&(r.depthMask(ue),$=ue)},setFunc:function(ue){if(Q&&(ue=Nh[ue]),fe!==ue){switch(ue){case bs:r.depthFunc(r.NEVER);break;case ws:r.depthFunc(r.ALWAYS);break;case ys:r.depthFunc(r.LESS);break;case Mr:r.depthFunc(r.LEQUAL);break;case Ts:r.depthFunc(r.EQUAL);break;case Es:r.depthFunc(r.GEQUAL);break;case As:r.depthFunc(r.GREATER);break;case Rs:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}fe=ue}},setLocked:function(ue){P=ue},setClear:function(ue){le!==ue&&(le=ue,Q&&(ue=1-ue),r.clearDepth(ue))},reset:function(){P=!1,$=null,fe=null,le=null,Q=!1}}}function n(){let P=!1,Q=null,$=null,fe=null,le=null,ue=null,De=null,qe=null,ae=null;return{setTest:function(Ie){P||(Ie?de(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(Ie){Q!==Ie&&!P&&(r.stencilMask(Ie),Q=Ie)},setFunc:function(Ie,Xe,Me){($!==Ie||fe!==Xe||le!==Me)&&(r.stencilFunc(Ie,Xe,Me),$=Ie,fe=Xe,le=Me)},setOp:function(Ie,Xe,Me){(ue!==Ie||De!==Xe||qe!==Me)&&(r.stencilOp(Ie,Xe,Me),ue=Ie,De=Xe,qe=Me)},setLocked:function(Ie){P=Ie},setClear:function(Ie){ae!==Ie&&(r.clearStencil(Ie),ae=Ie)},reset:function(){P=!1,Q=null,$=null,fe=null,le=null,ue=null,De=null,qe=null,ae=null}}}let s=new t,o=new i,a=new n,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,g=[],x=null,m=!1,f=null,S=null,E=null,w=null,R=null,y=null,_=null,b=new Re(0,0,0),L=0,C=!1,N=null,O=null,z=null,D=null,W=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ne>=2);let ee=null,F={},q=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),B=new it().fromArray(q),re=new it().fromArray(ie);function se(P,Q,$,fe){let le=new Uint8Array(4),ue=r.createTexture();r.bindTexture(P,ue),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let De=0;De<$;De++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,fe,0,r.RGBA,r.UNSIGNED_BYTE,le):r.texImage2D(Q+De,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,le);return ue}let ce={};ce[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),ce[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ce[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(r.DEPTH_TEST),o.setFunc(Mr),hi(!1),Mt(Rl),de(r.CULL_FACE),Xt(Li);function de(P){u[P]!==!0&&(r.enable(P),u[P]=!0)}function Pe(P){u[P]!==!1&&(r.disable(P),u[P]=!1)}function ht(P,Q){return d[P]!==Q?(r.bindFramebuffer(P,Q),d[P]=Q,P===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Q),P===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ne(P,Q){let $=g,fe=!1;if(P){$=p.get(Q),$===void 0&&($=[],p.set(Q,$));let le=P.textures;if($.length!==le.length||$[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,De=le.length;ue<De;ue++)$[ue]=r.COLOR_ATTACHMENT0+ue;$.length=le.length,fe=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,fe=!0);fe&&r.drawBuffers($)}function $e(P){return x!==P?(r.useProgram(P),x=P,!0):!1}let tt={[vr]:r.FUNC_ADD,[eh]:r.FUNC_SUBTRACT,[th]:r.FUNC_REVERSE_SUBTRACT};tt[ih]=r.MIN,tt[rh]=r.MAX;let Ze={[nh]:r.ZERO,[sh]:r.ONE,[oh]:r.SRC_COLOR,[Ho]:r.SRC_ALPHA,[dh]:r.SRC_ALPHA_SATURATE,[hh]:r.DST_COLOR,[lh]:r.DST_ALPHA,[ah]:r.ONE_MINUS_SRC_COLOR,[zo]:r.ONE_MINUS_SRC_ALPHA,[uh]:r.ONE_MINUS_DST_COLOR,[ch]:r.ONE_MINUS_DST_ALPHA,[ph]:r.CONSTANT_COLOR,[fh]:r.ONE_MINUS_CONSTANT_COLOR,[mh]:r.CONSTANT_ALPHA,[gh]:r.ONE_MINUS_CONSTANT_ALPHA};function Xt(P,Q,$,fe,le,ue,De,qe,ae,Ie){if(P===Li){m===!0&&(Pe(r.BLEND),m=!1);return}if(m===!1&&(de(r.BLEND),m=!0),P!==jc){if(P!==f||Ie!==C){if((S!==vr||R!==vr)&&(r.blendEquation(r.FUNC_ADD),S=vr,R=vr),Ie)switch(P){case xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ss:r.blendFunc(r.ONE,r.ONE);break;case Cl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Pl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ye("WebGLState: Invalid blending: ",P);break}else switch(P){case xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Cl:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",P);break}E=null,w=null,y=null,_=null,b.set(0,0,0),L=0,f=P,C=Ie}return}le=le||Q,ue=ue||$,De=De||fe,(Q!==S||le!==R)&&(r.blendEquationSeparate(tt[Q],tt[le]),S=Q,R=le),($!==E||fe!==w||ue!==y||De!==_)&&(r.blendFuncSeparate(Ze[$],Ze[fe],Ze[ue],Ze[De]),E=$,w=fe,y=ue,_=De),(qe.equals(b)===!1||ae!==L)&&(r.blendColor(qe.r,qe.g,qe.b,ae),b.copy(qe),L=ae),f=P,C=!1}function Ct(P,Q){P.side===li?Pe(r.CULL_FACE):de(r.CULL_FACE);let $=P.side===pt;Q&&($=!$),hi($),P.blending===xr&&P.transparent===!1?Xt(Li):Xt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);let fe=P.stencilWrite;a.setTest(fe),fe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ot(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?de(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function hi(P){N!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),N=P)}function Mt(P){P!==Zc?(de(r.CULL_FACE),P!==O&&(P===Rl?r.cullFace(r.BACK):P===Jc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),O=P}function Ji(P){P!==z&&(X&&r.lineWidth(P),z=P)}function Ot(P,Q,$){P?(de(r.POLYGON_OFFSET_FILL),(D!==Q||W!==$)&&(D=Q,W=$,o.getReversed()&&(Q=-Q,$=-$),r.polygonOffset(Q,$))):Pe(r.POLYGON_OFFSET_FILL)}function Ai(P){P?de(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)}function Ri(P){P===void 0&&(P=r.TEXTURE0+K-1),ee!==P&&(r.activeTexture(P),ee=P)}function Ci(P,Q,$){$===void 0&&(ee===null?$=r.TEXTURE0+K-1:$=ee);let fe=F[$];fe===void 0&&(fe={type:void 0,texture:void 0},F[$]=fe),(fe.type!==P||fe.texture!==Q)&&(ee!==$&&(r.activeTexture($),ee=$),r.bindTexture(P,Q||ce[P]),fe.type=P,fe.texture=Q)}function U(){let P=F[ee];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Pi(){try{r.compressedTexImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ft(){try{r.compressedTexImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function mt(){try{r.texSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function xe(){try{r.texSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Pt(){try{r.compressedTexSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Ue(){try{r.compressedTexSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Ge(){try{r.texStorage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function T(){try{r.texStorage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function v(){try{r.texImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function G(){try{r.texImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function oe(P){return h[P]!==void 0?h[P]:r.getParameter(P)}function j(P,Q){h[P]!==Q&&(r.pixelStorei(P,Q),h[P]=Q)}function he(P){B.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),B.copy(P))}function ge(P){re.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),re.copy(P))}function Z(P,Q){let $=l.get(Q);$===void 0&&($=new WeakMap,l.set(Q,$));let fe=$.get(P);fe===void 0&&(fe=r.getUniformBlockIndex(Q,P.name),r.uniformBlockBinding(Q,fe,fe),$.set(P,fe))}function J(P,Q,$){let le=l.get(Q).get(P);c[le]!==$&&(r.bindBufferBase(r.UNIFORM_BUFFER,le,$),c[le]=$)}function pe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,F={},d={},c={},p=new WeakMap,g=[],x=null,m=!1,f=null,S=null,E=null,w=null,R=null,y=null,_=null,b=new Re(0,0,0),L=0,C=!1,N=null,O=null,z=null,D=null,W=null,B.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:de,disable:Pe,bindFramebuffer:ht,drawBuffers:Ne,useProgram:$e,setBlending:Xt,setMaterial:Ct,setFlipSided:hi,setCullFace:Mt,setLineWidth:Ji,setPolygonOffset:Ot,setScissorTest:Ai,activeTexture:Ri,bindTexture:Ci,unbindTexture:U,compressedTexImage2D:Pi,compressedTexImage3D:ft,texImage2D:v,texImage3D:G,pixelStorei:j,getParameter:oe,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ge,texStorage3D:T,texSubImage2D:mt,texSubImage3D:xe,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ue,scissor:he,viewport:ge,reset:pe}}function $f(r,e,t,i,n,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,u=new WeakMap,h=new Set,d,p=new WeakMap,g=new Set,x=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,v){return m?new OffscreenCanvas(T,v):Fn("canvas")}function S(T,v,G){let oe=1,j=Ge(T);if((j.width>G||j.height>G)&&(oe=G/Math.max(j.width,j.height)),oe<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let he=Math.floor(oe*j.width),ge=Math.floor(oe*j.height);d===void 0&&(d=f(he,ge));let Z=v?f(he,ge):d;return Z.width=he,Z.height=ge,Z.getContext("2d").drawImage(T,0,0,he,ge),we("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+ge+")."),Z}else return"data"in T&&we("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function E(T){return T.generateMipmaps}function w(T){r.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?r.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(T,v,G,oe,j,he=!1){if(T!==null){if(r[T]!==void 0)return r[T];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ge;oe&&(ge=e.get("EXT_texture_norm16"),ge||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===r.RED&&(G===r.FLOAT&&(Z=r.R32F),G===r.HALF_FLOAT&&(Z=r.R16F),G===r.UNSIGNED_BYTE&&(Z=r.R8),G===r.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),G===r.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),v===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(Z=r.R8UI),G===r.UNSIGNED_SHORT&&(Z=r.R16UI),G===r.UNSIGNED_INT&&(Z=r.R32UI),G===r.BYTE&&(Z=r.R8I),G===r.SHORT&&(Z=r.R16I),G===r.INT&&(Z=r.R32I)),v===r.RG&&(G===r.FLOAT&&(Z=r.RG32F),G===r.HALF_FLOAT&&(Z=r.RG16F),G===r.UNSIGNED_BYTE&&(Z=r.RG8),G===r.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),G===r.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),v===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(Z=r.RG8UI),G===r.UNSIGNED_SHORT&&(Z=r.RG16UI),G===r.UNSIGNED_INT&&(Z=r.RG32UI),G===r.BYTE&&(Z=r.RG8I),G===r.SHORT&&(Z=r.RG16I),G===r.INT&&(Z=r.RG32I)),v===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),G===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),G===r.UNSIGNED_INT&&(Z=r.RGB32UI),G===r.BYTE&&(Z=r.RGB8I),G===r.SHORT&&(Z=r.RGB16I),G===r.INT&&(Z=r.RGB32I)),v===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),G===r.UNSIGNED_INT&&(Z=r.RGBA32UI),G===r.BYTE&&(Z=r.RGBA8I),G===r.SHORT&&(Z=r.RGBA16I),G===r.INT&&(Z=r.RGBA32I)),v===r.RGB&&(G===r.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),G===r.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),v===r.RGBA){let J=he?Kr:Oe.getTransfer(j);G===r.FLOAT&&(Z=r.RGBA32F),G===r.HALF_FLOAT&&(Z=r.RGBA16F),G===r.UNSIGNED_BYTE&&(Z=J===Ke?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),G===r.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(T,v){let G;return T?v===null||v===Ht||v===zi?G=r.DEPTH24_STENCIL8:v===Dt?G=r.DEPTH32F_STENCIL8:v===or&&(G=r.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ht||v===zi?G=r.DEPTH_COMPONENT24:v===Dt?G=r.DEPTH_COMPONENT32F:v===or&&(G=r.DEPTH_COMPONENT16),G}function b(T,v){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==gt&&T.minFilter!==Tt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){let v=new WeakRef(T);i.get(T).__ref=v,g.add(v),x.register(T,v,v)}function C(T){let v=i.get(T).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function N(T){z(T.target)}function O(T){D(T.target)}function z(T){T.removeEventListener("dispose",N),C(T),K(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function D(T){T.removeEventListener("dispose",O),C(T),ne(T)}function W(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?D(v):z(v))}g.clear(),h.clear()}function K(T){let v=i.get(T);if(v.__webglInit===void 0)return;let G=T.source,oe=p.get(G);if(oe){let j=oe[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(T),Object.keys(oe).length===0&&p.delete(G)}i.remove(T)}function X(T){let v=i.get(T);r.deleteTexture(v.__webglTexture);let G=T.source,oe=p.get(G);delete oe[v.__cacheKey],o.memory.textures--}function ne(T){let v=i.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=T.depthTexture;if(G&&G.renderTarget===T&&z(G),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let he=0;he<v.__webglFramebuffer[j].length;he++)r.deleteFramebuffer(v.__webglFramebuffer[j][he]);else r.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)r.deleteFramebuffer(v.__webglFramebuffer[j]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let oe=T.textures;for(let j=0,he=oe.length;j<he;j++){let ge=i.get(oe[j]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(oe[j])}i.remove(T)}let Y=0;function ee(){Y=0}function F(){return Y}function q(T){Y=T}function ie(){let T=Y;return T>=n.maxTextures&&we("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,T}function B(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function re(T,v){let G=i.get(T);if(T.isVideoTexture&&Pt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let oe=T.image;if(oe===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(G,T,v);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+v)}function se(T,v){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Ct(G,T,v);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+v)}function ce(T,v){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Ct(G,T,v);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+v)}function de(T,v){let G=i.get(T);if(T.version>0&&G.__version!==T.version){hi(G,T,v);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+v)}let Pe={[Cs]:r.REPEAT,[ui]:r.CLAMP_TO_EDGE,[Ps]:r.MIRRORED_REPEAT},ht={[gt]:r.NEAREST,[vh]:r.NEAREST_MIPMAP_NEAREST,[Ds]:r.NEAREST_MIPMAP_LINEAR,[Tt]:r.LINEAR,[Xo]:r.LINEAR_MIPMAP_NEAREST,[_i]:r.LINEAR_MIPMAP_LINEAR},Ne={[wh]:r.NEVER,[ta]:r.ALWAYS,[yh]:r.LESS,[jo]:r.LEQUAL,[Th]:r.EQUAL,[ea]:r.GEQUAL,[Eh]:r.GREATER,[Ah]:r.NOTEQUAL};function $e(T,v){if(v.type===Dt&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Tt||v.magFilter===Xo||v.magFilter===Ds||v.magFilter===_i||v.minFilter===Tt||v.minFilter===Xo||v.minFilter===Ds||v.minFilter===_i)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(T,r.TEXTURE_WRAP_S,Pe[v.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,Pe[v.wrapT]),(T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY)&&r.texParameteri(T,r.TEXTURE_WRAP_R,Pe[v.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,ht[v.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,ht[v.minFilter]),v.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,Ne[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===gt||v.minFilter!==Ds&&v.minFilter!==_i||v.type===Dt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function tt(T,v){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",N),L(v));let oe=v.source,j=p.get(oe);j===void 0&&(j={},p.set(oe,j));let he=B(v);if(he!==T.__cacheKey){j[he]===void 0&&(j[he]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[he].usedTimes++;let ge=j[T.__cacheKey];ge!==void 0&&(j[T.__cacheKey].usedTimes--,ge.usedTimes===0&&X(v)),T.__cacheKey=he,T.__webglTexture=j[he].texture}return G}function Ze(T,v,G){return Math.floor(Math.floor(T/G)/v)}function Xt(T,v,G,oe){let he=T.updateRanges;if(he.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,v.width,v.height,G,oe,v.data);else{he.sort((P,Q)=>P.start-Q.start);let ge=0;for(let P=1;P<he.length;P++){let Q=he[ge],$=he[P],fe=Q.start+Q.count,le=Ze($.start,v.width,4),ue=Ze(Q.start,v.width,4);$.start<=fe+1&&le===ue&&Ze($.start+$.count-1,v.width,4)===le?Q.count=Math.max(Q.count,$.start+$.count-Q.start):(++ge,he[ge]=$)}he.length=ge+1;let Z=t.getParameter(r.UNPACK_ROW_LENGTH),J=t.getParameter(r.UNPACK_SKIP_PIXELS),pe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,v.width);for(let P=0,Q=he.length;P<Q;P++){let $=he[P],fe=Math.floor($.start/4),le=Math.ceil($.count/4),ue=fe%v.width,De=Math.floor(fe/v.width),qe=le,ae=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(r.UNPACK_SKIP_ROWS,De),t.texSubImage2D(r.TEXTURE_2D,0,ue,De,qe,ae,G,oe,v.data)}T.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Z),t.pixelStorei(r.UNPACK_SKIP_PIXELS,J),t.pixelStorei(r.UNPACK_SKIP_ROWS,pe)}}function Ct(T,v,G){let oe=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(oe=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(oe=r.TEXTURE_3D);let j=tt(T,v),he=v.source;t.bindTexture(oe,T.__webglTexture,r.TEXTURE0+G);let ge=i.get(he);if(he.version!==ge.__version||j===!0){if(t.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=Oe.getPrimaries(Oe.workingColorSpace),Ie=v.colorSpace===Ii?null:Oe.getPrimaries(v.colorSpace),Xe=v.colorSpace===Ii||ae===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment);let J=S(v.image,!1,n.maxTextureSize);J=Ue(v,J);let pe=s.convert(v.format,v.colorSpace),P=s.convert(v.type),Q=y(v.internalFormat,pe,P,v.normalized,v.colorSpace,v.isVideoTexture);$e(oe,v);let $,fe=v.mipmaps,le=v.isVideoTexture!==!0,ue=ge.__version===void 0||j===!0,De=he.dataReady,qe=b(v,J);if(v.isDepthTexture)Q=_(v.format===xi,v.type),ue&&(le?t.texStorage2D(r.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(r.TEXTURE_2D,0,Q,J.width,J.height,0,pe,P,null));else if(v.isDataTexture)if(fe.length>0){le&&ue&&t.texStorage2D(r.TEXTURE_2D,qe,Q,fe[0].width,fe[0].height);for(let ae=0,Ie=fe.length;ae<Ie;ae++)$=fe[ae],le?De&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,$.width,$.height,pe,P,$.data):t.texImage2D(r.TEXTURE_2D,ae,Q,$.width,$.height,0,pe,P,$.data);v.generateMipmaps=!1}else le?(ue&&t.texStorage2D(r.TEXTURE_2D,qe,Q,J.width,J.height),De&&Xt(v,J,pe,P)):t.texImage2D(r.TEXTURE_2D,0,Q,J.width,J.height,0,pe,P,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,Q,fe[0].width,fe[0].height,J.depth);for(let ae=0,Ie=fe.length;ae<Ie;ae++)if($=fe[ae],v.format!==Jt)if(pe!==null)if(le){if(De)if(v.layerUpdates.size>0){let Xe=_c($.width,$.height,v.format,v.type);for(let Me of v.layerUpdates){let ot=$.data.subarray(Me*Xe/$.data.BYTES_PER_ELEMENT,(Me+1)*Xe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Me,$.width,$.height,1,pe,ot)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,J.depth,pe,$.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,Q,$.width,$.height,J.depth,0,$.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?De&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,J.depth,pe,P,$.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,Q,$.width,$.height,J.depth,0,pe,P,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(r.TEXTURE_2D,qe,Q,fe[0].width,fe[0].height);for(let ae=0,Ie=fe.length;ae<Ie;ae++)$=fe[ae],v.format!==Jt?pe!==null?le?De&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,$.width,$.height,pe,$.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,Q,$.width,$.height,0,$.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?De&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,$.width,$.height,pe,P,$.data):t.texImage2D(r.TEXTURE_2D,ae,Q,$.width,$.height,0,pe,P,$.data)}else if(v.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,Q,J.width,J.height,J.depth),De)if(v.layerUpdates.size>0){let ae=_c(J.width,J.height,v.format,v.type);for(let Ie of v.layerUpdates){let Xe=J.data.subarray(Ie*ae/J.data.BYTES_PER_ELEMENT,(Ie+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ie,J.width,J.height,1,pe,P,Xe)}v.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,P,J.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,pe,P,J.data);else if(v.isData3DTexture)le?(ue&&t.texStorage3D(r.TEXTURE_3D,qe,Q,J.width,J.height,J.depth),De&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,P,J.data)):t.texImage3D(r.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,pe,P,J.data);else if(v.isFramebufferTexture){if(ue)if(le)t.texStorage2D(r.TEXTURE_2D,qe,Q,J.width,J.height);else{let ae=J.width,Ie=J.height;for(let Xe=0;Xe<qe;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,Q,ae,Ie,0,pe,P,null),ae>>=1,Ie>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in r){let ae=r.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),h.add(v),ae.onpaint=Ie=>{let Xe=Ie.changedElements;for(let Me of h)Xe.includes(Me.image)&&(Me.needsUpdate=!0)},ae.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,J);else{let Xe=r.RGBA,Me=r.RGBA,ot=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Xe,Me,ot,J)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(fe.length>0){if(le&&ue){let ae=Ge(fe[0]);t.texStorage2D(r.TEXTURE_2D,qe,Q,ae.width,ae.height)}for(let ae=0,Ie=fe.length;ae<Ie;ae++)$=fe[ae],le?De&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,pe,P,$):t.texImage2D(r.TEXTURE_2D,ae,Q,pe,P,$);v.generateMipmaps=!1}else if(le){if(ue){let ae=Ge(J);t.texStorage2D(r.TEXTURE_2D,qe,Q,ae.width,ae.height)}De&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,pe,P,J)}else t.texImage2D(r.TEXTURE_2D,0,Q,pe,P,J);E(v)&&v.mipmapsAutoUpdate===!0&&w(oe),ge.__version=he.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function hi(T,v,G){if(v.image.length!==6)return;let oe=tt(T,v),j=v.source;t.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+G);let he=i.get(j);if(j.version!==he.__version||oe===!0){t.activeTexture(r.TEXTURE0+G);let ge=Oe.getPrimaries(Oe.workingColorSpace),Z=v.colorSpace===Ii?null:Oe.getPrimaries(v.colorSpace),J=v.colorSpace===Ii||ge===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let Me=0;Me<6;Me++)!pe&&!P?Q[Me]=S(v.image[Me],!0,n.maxCubemapSize):Q[Me]=P?v.image[Me].image:v.image[Me],Q[Me]=Ue(v,Q[Me]);let $=Q[0],fe=s.convert(v.format,v.colorSpace),le=s.convert(v.type),ue=y(v.internalFormat,fe,le,v.normalized,v.colorSpace),De=v.isVideoTexture!==!0,qe=he.__version===void 0||oe===!0,ae=j.dataReady,Ie=b(v,$);$e(r.TEXTURE_CUBE_MAP,v);let Xe;if(v.isDepthTexture){if(ue=_(v.format===xi,v.type),qe)if(De)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ue,$.width,$.height);else for(let Me=0;Me<6;Me++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,$.width,$.height,0,fe,le,null)}else if(pe){De&&qe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ue,$.width,$.height);for(let Me=0;Me<6;Me++){Xe=Q[Me].mipmaps;for(let ot=0;ot<Xe.length;ot++){let kt=Xe[ot];v.format!==Jt?fe!==null?De?ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,0,0,kt.width,kt.height,fe,kt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,ue,kt.width,kt.height,0,kt.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,0,0,kt.width,kt.height,fe,le,kt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,ue,kt.width,kt.height,0,fe,le,kt.data)}}}else{if(Xe=v.mipmaps,De&&qe){Xe.length>0&&Ie++;let Me=Ge(Q[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ue,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(P){De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Q[Me].width,Q[Me].height,fe,le,Q[Me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,Q[Me].width,Q[Me].height,0,fe,le,Q[Me].data);for(let ot=0;ot<Xe.length;ot++){let gr=Xe[ot].image[Me].image;De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,0,0,gr.width,gr.height,fe,le,gr.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,ue,gr.width,gr.height,0,fe,le,gr.data)}}else{De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,le,Q[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,fe,le,Q[Me]);for(let ot=0;ot<Xe.length;ot++){let kt=Xe[ot];De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,0,0,fe,le,kt.image[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,ue,fe,le,kt.image[Me])}}}E(v)&&v.mipmapsAutoUpdate===!0&&w(r.TEXTURE_CUBE_MAP),he.__version=j.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Mt(T,v,G,oe,j,he){let ge=s.convert(G.format,G.colorSpace),Z=s.convert(G.type),J=y(G.internalFormat,ge,Z,G.normalized,G.colorSpace),pe=i.get(v),P=i.get(G);if(P.__renderTarget=v,!pe.__hasExternalTextures){let Q=Math.max(1,v.width>>he),$=Math.max(1,v.height>>he);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?t.texImage3D(j,he,J,Q,$,v.depth,0,ge,Z,null):t.texImage2D(j,he,J,Q,$,0,ge,Z,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),xe(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,j,P.__webglTexture,0,mt(v)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,oe,j,P.__webglTexture,he),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ji(T,v,G){if(r.bindRenderbuffer(r.RENDERBUFFER,T),v.depthBuffer){let oe=v.depthTexture,j=oe&&oe.isDepthTexture?oe.type:null,he=_(v.stencilBuffer,j),ge=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xe(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(v),he,v.width,v.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(v),he,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,he,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,T)}else{let oe=v.textures;for(let j=0;j<oe.length;j++){let he=oe[j],ge=s.convert(he.format,he.colorSpace),Z=s.convert(he.type),J=y(he.internalFormat,ge,Z,he.normalized,he.colorSpace);xe(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(v),J,v.width,v.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(v),J,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,J,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ot(T,v,G){let oe=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let he=oe?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),oe?de(v.depthTexture,0):re(v.depthTexture,0);let ge=j.__webglTexture,Z=mt(v),J=oe?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,pe=v.depthTexture.format===xi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(v.depthTexture.format===di)xe(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,J,ge,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,pe,J,ge,0);else if(v.depthTexture.format===xi)xe(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,J,ge,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,pe,J,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ai(T){let v=i.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let oe=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),oe){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,oe.removeEventListener("dispose",j)};oe.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=oe}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Ot(v.__webglFramebuffer[oe],T,oe);else T.texture.mipmaps.length>0?Ot(v.__webglFramebuffer[0],T,0):Ot(v.__webglFramebuffer,T,0);else if(G){v.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[oe]),v.__webglDepthbuffer[oe]===void 0)v.__webglDepthbuffer[oe]=r.createRenderbuffer(),Ji(v.__webglDepthbuffer[oe],T,!1);else{let j=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[oe];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),Ji(v.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,he)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ri(T,v,G){let oe=i.get(T);v!==void 0&&Mt(oe.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Ai(T)}function Ci(T){let v=T.texture,G=i.get(T),oe=i.get(v);T.addEventListener("dispose",O),L(T);let j=T.textures,he=T.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture()),oe.__version=v.version,o.memory.textures++),he){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=r.createFramebuffer()}else G.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)G.__webglFramebuffer[Z]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(ge)for(let Z=0,J=j.length;Z<J;Z++){let pe=i.get(j[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture(),o.memory.textures++)}if(T.samples>0&&xe(T)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];G.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let pe=s.convert(J.format,J.colorSpace),P=s.convert(J.type),Q=y(J.internalFormat,pe,P,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),$=mt(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,Q,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Ji(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){t.bindTexture(r.TEXTURE_CUBE_MAP,oe.__webglTexture),$e(r.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Mt(G.__webglFramebuffer[Z][J],T,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Mt(G.__webglFramebuffer[Z],T,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(v)?w(r.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,J=j.length;Z<J;Z++){let pe=j[Z],P=i.get(pe),Q=r.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),$e(Q,pe),Mt(G.__webglFramebuffer,T,pe,r.COLOR_ATTACHMENT0+Z,Q,0),E(pe)&&w(Q)}t.unbindTexture()}else{let Z=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Z,oe.__webglTexture),$e(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Mt(G.__webglFramebuffer[J],T,v,r.COLOR_ATTACHMENT0,Z,J);else Mt(G.__webglFramebuffer,T,v,r.COLOR_ATTACHMENT0,Z,0);E(v)?w(Z):v.mipmaps.length>0&&r.texParameteri(Z,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ai(T)}function U(T){let v=T.textures;for(let G=0,oe=v.length;G<oe;G++){let j=v[G];if(E(j)&&j.mipmapsAutoUpdate===!0){let he=R(T),ge=i.get(j).__webglTexture;t.bindTexture(he,ge),w(he),t.unbindTexture()}}}let Pi=[];function ft(T){if(T.samples>0){if(xe(T)===!1){let v=T.textures,G=T.width,oe=T.height,j=r.COLOR_BUFFER_BIT,he=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=i.get(T),Z=v.length>1;if(Z)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let P=i.get(v[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,P,0)}r.blitFramebuffer(0,0,G,oe,0,0,G,oe,j,r.NEAREST),c===!0&&(Pi.length=0,Pi.push(r.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Pi.push(he),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Pi))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let P=i.get(v[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,P,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function mt(T){return Math.min(n.maxSamples,T.samples)}function xe(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pt(T){let v=o.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function Ue(T,v){let G=T.colorSpace,oe=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==Yr&&G!==Ii&&(Oe.getTransfer(G)===Ke?(oe!==Jt||j!==wt)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),v}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=ee,this.getTextureUnits=F,this.setTextureUnits=q,this.setTexture2D=re,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=de,this.rebindTextures=Ri,this.setupRenderTarget=Ci,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ai,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=xe,this.dispose=W}function Zf(r,e){function t(i,n=Ii){let s,o=Oe.getTransfer(n);if(i===wt)return r.UNSIGNED_BYTE;if(i===Tn)return r.UNSIGNED_SHORT_4_4_4_4;if(i===En)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ko)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===$o)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===qo)return r.BYTE;if(i===Yo)return r.SHORT;if(i===or)return r.UNSIGNED_SHORT;if(i===yn)return r.INT;if(i===Ht)return r.UNSIGNED_INT;if(i===Dt)return r.FLOAT;if(i===_t)return r.HALF_FLOAT;if(i===Zo)return r.ALPHA;if(i===Jo)return r.RGB;if(i===Jt)return r.RGBA;if(i===di)return r.DEPTH_COMPONENT;if(i===xi)return r.DEPTH_STENCIL;if(i===An)return r.RED;if(i===Rn)return r.RED_INTEGER;if(i===vi)return r.RG;if(i===Cn)return r.RG_INTEGER;if(i===Pn)return r.RGBA_INTEGER;if(i===Dn||i===Ln||i===In||i===Nn)if(o===Ke)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Dn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ln)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Dn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ln)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ls||i===Is||i===Ns||i===Us)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ls)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Is)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ns)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Us)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fs||i===Bs||i===Os||i===ks||i===Gs||i===Wr||i===Hs)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fs||i===Bs)return o===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Os)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ks)return s.COMPRESSED_R11_EAC;if(i===Gs)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return s.COMPRESSED_RG11_EAC;if(i===Hs)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zs||i===Vs||i===Ws||i===Xs||i===qs||i===Ys||i===Ks||i===$s||i===Zs||i===Js||i===Qs||i===js||i===eo||i===to)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zs)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vs)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ws)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xs)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qs)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ys)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ks)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$s)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zs)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Js)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qs)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===js)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===to)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===io||i===ro||i===no)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===io)return o===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ro)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===no)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===so||i===oo||i===Xr||i===ao)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===so)return s.COMPRESSED_RED_RGTC1_EXT;if(i===oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ao)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zi?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new rs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dt({vertexShader:v_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var ol=class extends zt{constructor(e,t){super();let i=this,n=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new sl,f={},S=t.getContextAttributes(),E=null,w=null,R=[],y=[],_=new te,b=null,L=null,C=new Rt;C.viewport=new it;let N=new Rt;N.viewport=new it;let O=[C,N],z=new Qa,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let re=R[B];return re===void 0&&(re=new Vn,R[B]=re),re.getTargetRaySpace()},this.getControllerGrip=function(B){let re=R[B];return re===void 0&&(re=new Vn,R[B]=re),re.getGripSpace()},this.getHand=function(B){let re=R[B];return re===void 0&&(re=new Vn,R[B]=re),re.getHandSpace()};function K(B){let re=y.indexOf(B.inputSource);if(re===-1)return;let se=R[re];se!==void 0&&(se.update(B.inputSource,B.frame,l||o),se.dispatchEvent({type:B.type,data:B.inputSource}))}function X(){n.removeEventListener("select",K),n.removeEventListener("selectstart",K),n.removeEventListener("selectend",K),n.removeEventListener("squeeze",K),n.removeEventListener("squeezestart",K),n.removeEventListener("squeezeend",K),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",ne);for(let B=0;B<R.length;B++){let re=y[B];re!==null&&(y[B]=null,R[B].disconnect(re))}D=null,W=null,m.reset();for(let B in f)delete f[B];if(e.setRenderTarget(E),p=null,d=null,h=null,n=null,w=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),L!==null){let B=L.camera;B.fov=L.fov,B.zoom=L.zoom,B.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(B){if(n=B,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",K),n.addEventListener("selectstart",K),n.addEventListener("selectend",K),n.addEventListener("squeeze",K),n.addEventListener("squeezestart",K),n.addEventListener("squeezeend",K),n.addEventListener("end",X),n.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ce=null,de=null;S.depth&&(de=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?xi:di,ce=S.stencil?zi:Ht);let Pe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Pe),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new xt(d.textureWidth,d.textureHeight,{format:Jt,type:wt,depthTexture:new yi(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new xt(p.framebufferWidth,p.framebufferHeight,{format:Jt,type:wt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),ie.setContext(n),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(B){for(let re=0;re<B.removed.length;re++){let se=B.removed[re],ce=y.indexOf(se);ce>=0&&(y[ce]=null,R[ce].disconnect(se))}for(let re=0;re<B.added.length;re++){let se=B.added[re],ce=y.indexOf(se);if(ce===-1){for(let Pe=0;Pe<R.length;Pe++)if(Pe>=y.length){y.push(se),ce=Pe;break}else if(y[Pe]===null){y[Pe]=se,ce=Pe;break}if(ce===-1)break}let de=R[ce];de&&de.connect(se)}}function Y(B,re){re===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(re.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(n===null)return;let re=B.near,se=B.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(se=m.depthFar)),z.near=N.near=C.near=re,z.far=N.far=C.far=se,(D!==z.near||W!==z.far)&&(n.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,W=z.far),z.layers.mask=B.layers.mask|6,C.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let ce=B.parent,de=z.cameras;Y(z,ce);for(let Pe=0;Pe<de.length;Pe++)Y(de[Pe],ce);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&B.isPerspectiveCamera&&(L={camera:B,fov:B.fov,zoom:B.zoom}),ee(B,z,ce)};function ee(B,re,se){se===null?B.matrix.copy(re.matrixWorld):(B.matrix.copy(se.matrixWorld),B.matrix.invert(),B.matrix.multiply(re.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(re.projectionMatrix),B.projectionMatrixInverse.copy(re.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Zr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(B){return f[B]};let F=null;function q(B,re){if(u=re.getViewerPose(l||o),g=re,u!==null){let se=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ce=!1;se.length!==z.cameras.length&&(z.cameras.length=0,ce=!0);for(let Ne=0;Ne<se.length;Ne++){let $e=se[Ne],tt=null;if(p!==null)tt=p.getViewport($e);else{let Xt=h.getViewSubImage(d,$e);tt=Xt.viewport,Ne===0&&(e.setRenderTargetTextures(w,Xt.colorTexture,Xt.depthStencilTexture),e.setRenderTarget(w))}let Ze=O[Ne];Ze===void 0&&(Ze=new Rt,Ze.layers.enable(Ne),Ze.viewport=new it,O[Ne]=Ze),Ze.matrix.fromArray($e.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray($e.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(tt.x,tt.y,tt.width,tt.height),Ne===0&&(z.matrix.copy(Ze.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ce===!0&&z.cameras.push(Ze)}let de=n.enabledFeatures;if(de&&de.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Ne=h.getDepthInformation(se[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,n.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<se.length;Ne++){let $e=se[Ne].camera;if($e){let tt=f[$e];tt||(tt=new rs,f[$e]=tt);let Ze=h.getCameraImage($e);tt.sourceTexture=Ze}}}}for(let se=0;se<R.length;se++){let ce=y[se],de=R[se];ce!==null&&de!==void 0&&de.update(ce,re,l||o)}F&&F(B,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let ie=new ja;ie.setAnimationLoop(q),this.setAnimationLoop=function(B){F=B},this.dispose=function(){}}};var S_=new ke,Jf=new Le;Jf.set(-1,0,0,0,1,0,0,0,1);function Qf(r,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Xa(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,S,E,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,S,E):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===pt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===pt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=e.get(f),E=S.envMap,w=S.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,S,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function jf(r,e,t,i){let n={},s={};function o(S,E){let w=E.program;i.uniformBlockBinding(S,w,n[S.id])}function a(S,E){let w=n[S.id];w===void 0&&(g(S),w=c(S),n[S.id]=w,S.addEventListener("dispose",m));let R=E.program;i.updateUBOMapping(S,R);let y=e.render.frame;s[S.id]!==y&&(l(S),s[S.id]=y)}function c(S){let E=r.createBuffer(),w=S.__size,R=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,w,R),r.bindBuffer(r.UNIFORM_BUFFER,null),E}function l(S){let E=n[S.id],w=S.uniforms,R=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let y=0,_=w.length;y<_;y++){let b=w[y];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)u(b[L],y,L,R);else u(b,y,0,R)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(S,E,w,R){if(d(S,E,w,R)===!0){let y=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){let C=_[L],N=x(C,!0);h(C,S.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,S.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,y,S.__data)}}function h(S,E,w){typeof S=="number"||typeof S=="boolean"?E[w]=S:S.isMatrix3?(E[w]=S.elements[0],E[w+1]=S.elements[1],E[w+2]=S.elements[2],E[w+3]=0,E[w+4]=S.elements[3],E[w+5]=S.elements[4],E[w+6]=S.elements[5],E[w+7]=0,E[w+8]=S.elements[6],E[w+9]=S.elements[7],E[w+10]=S.elements[8],E[w+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-w),w):S.toArray(E,w)}function d(S,E,w,R){let y=S.value,_=E+"_"+w;if(Array.isArray(y)){R[_]===void 0&&(R[_]=[]);let b=R[_],L=!1;for(let C=0;C<y.length;C++)p(y[C],b,C)===!0&&(L=!0);return L}return p(y,R,_)}function p(S,E,w){if(E[w]===void 0)return typeof S=="number"||typeof S=="boolean"?E[w]=S:ArrayBuffer.isView(S)?E[w]=S.slice():E[w]=S.clone(),!0;{let R=E[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function g(S){let E=S.uniforms,w=0,R=16;for(let _=0,b=E.length;_<b;_++){let L=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,N=L.length;C<N;C++){let O=L[C],z=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(E[_])||Array.isArray(O.value),W=w;for(let X=0,ne=z.length;X<ne;X++){let Y=z[X],ee=x(Y,D),F=w%R,q=F%ee.boundary,ie=F+q;w+=q,ie!==0&&R-ie<ee.storage&&(w+=R-ie),X===0&&(W=w),w+=ee.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((w-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let y=w%R;return y>0&&(w+=R-y),S.__size=w,S.__cache={},this}function x(S,E){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):we("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let E=S.target;E.removeEventListener("dispose",m),r.deleteBuffer(n[E.id]),delete n[E.id],delete s[E.id]}function f(){for(let S in n)r.deleteBuffer(n[S]);n={},s={}}return{bind:o,update:a,dispose:f}}var b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rr=null;function em(){return rr===null&&(rr=new Qn(b_,16,16,vi,_t),rr.name="DFG_LUT",rr.minFilter=Tt,rr.magFilter=Tt,rr.wrapS=ui,rr.wrapT=ui,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}var Po=class{constructor(e={}){let{canvas:t=Dh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=wt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=p,m=new Set([Pn,Cn,Rn]),f=new Set([wt,Ht,or,zi,Tn,En]),S=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},R=null,y=null,_=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,O=null,z=null,D=null,W=null;this._outputColorSpace=Lt;let K=0,X=0,ne=null,Y=-1,ee=null,F=new it,q=new it,ie=null,B=new Re(0),re=0,se=t.width,ce=t.height,de=1,Pe=null,ht=null,Ne=new it(0,0,se,ce),$e=new it(0,0,se,ce),tt=!1,Ze=new $i,Xt=new Ea,Ct=!1,hi=!1,Mt=new ke,Ji=new A,Ot=new it,Ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ri=!1;function Ci(){return ne===null?de:1}let U=i;function Pi(M,I){return t.getContext(M,I)}let ft,mt,xe,Pt,Ue,Ge,T,v,G,oe,j,he,ge,Z,J,pe,P,Q,$,fe,le,ue,De;try{let M={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let I="webgl2";if(U=Pi(I,M),U===null)throw Pi(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(M){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ye("WebGLRenderer: "+M.message),M}function qe(){ft=new hf(U),ft.init(),le=new Zf(U,ft),mt=new ef(U,ft,e,le),xe=new Kf(U,ft),mt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),z=U.createFramebuffer(),D=U.createFramebuffer(),W=U.createFramebuffer(),Pt=new pf(U),Ue=new Bf,Ge=new $f(U,ft,xe,Ue,mt,le,Pt),T=new cf(C),v=new gu(U),ue=new Qp(U,v),G=new uf(U,v,Pt,ue),oe=new mf(U,G,v,ue,Pt),Q=new ff(U,mt,Ge),J=new tf(Ue),j=new Ff(C,T,ft,mt,ue,J),he=new Qf(C,Ue),ge=new Gf,Z=new Vf(ft),P=new Jp(C,T,xe,oe,g,c),pe=new Yf(C,oe,mt),De=new jf(U,Pt,mt,xe),$=new jp(U,ft,Pt),fe=new df(U,ft,Pt),Pt.programs=j.programs,C.capabilities=mt,C.extensions=ft,C.properties=Ue,C.renderLists=ge,C.shadowMap=pe,C.state=xe,C.info=Pt}x!==wt&&(L=new gf(x,t.width,t.height,a,n,s));let ae=new ol(C,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=ft.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ft.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M!==void 0&&(de=M,this.setSize(se,ce,!1))},this.getSize=function(M){return M.set(se,ce)},this.setSize=function(M,I,V=!0){if(ae.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}se=M,ce=I,t.width=Math.floor(M*de),t.height=Math.floor(I*de),V===!0&&(t.style.width=M+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(se*de,ce*de).floor()},this.setDrawingBufferSize=function(M,I,V){se=M,ce=I,de=V,t.width=Math.floor(M*V),t.height=Math.floor(I*V),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(x===wt){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(F)},this.getViewport=function(M){return M.copy(Ne)},this.setViewport=function(M,I,V,k){M.isVector4?Ne.set(M.x,M.y,M.z,M.w):Ne.set(M,I,V,k),xe.viewport(F.copy(Ne).multiplyScalar(Ci()).round())},this.getScissor=function(M){return M.copy($e)},this.setScissor=function(M,I,V,k){M.isVector4?$e.set(M.x,M.y,M.z,M.w):$e.set(M,I,V,k),xe.scissor(q.copy($e).multiplyScalar(Ci()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){xe.setScissorTest(tt=M)},this.setOpaqueSort=function(M){Pe=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,V=!0){let k=0;if(M){let H=!1;if(ne!==null){let _e=ne.texture.format;H=m.has(_e)}if(H){let _e=ne.texture.type,Te=f.has(_e),me=P.getClearColor(),Se=P.getClearAlpha(),Ce=me.r,ze=me.g,Je=me.b;Te?(S[0]=Ce,S[1]=ze,S[2]=Je,S[3]=Se,U.clearBufferuiv(U.COLOR,0,S)):(E[0]=Ce,E[1]=ze,E[2]=Je,E[3]=Se,U.clearBufferiv(U.COLOR,0,E))}else k|=U.COLOR_BUFFER_BIT}I&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),P.dispose(),ge.dispose(),Z.dispose(),Ge.dispose(),Ue.dispose(),T.dispose(),oe.dispose(),G.dispose(),ue.dispose(),De.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Gc),ae.removeEventListener("sessionend",Hc),Or.stop()};function Ie(M){M.preventDefault(),Il("WebGLRenderer: Context Lost."),N=!0}function Xe(){Il("WebGLRenderer: Context Restored."),N=!1;let M=Pt.autoReset,I=pe.enabled,V=pe.autoUpdate,k=pe.needsUpdate,H=pe.type;qe(),Pt.autoReset=M,pe.enabled=I,pe.autoUpdate=V,pe.needsUpdate=k,pe.type=H}function Me(M){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ot(M){let I=M.target;I.removeEventListener("dispose",ot),kt(I)}function kt(M){gr(M),Ue.remove(M)}function gr(M){let I=Ue.get(M).programs;I!==void 0&&(I.forEach(function(V){j.releaseProgram(V)}),M.isShaderMaterial&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,V,k,H,_e){I===null&&(I=Ai);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=Nm(M,I,V,k,H);xe.setMaterial(k,Te);let Se=V.index,Ce=1;if(k.wireframe===!0){if(Se=G.getWireframeAttribute(V),Se===void 0)return;Ce=2}let ze=V.drawRange,Je=V.attributes.position,Ee=ze.start*Ce,Qe=(ze.start+ze.count)*Ce;_e!==null&&(Ee=Math.max(Ee,_e.start*Ce),Qe=Math.min(Qe,(_e.start+_e.count)*Ce)),Se!==null?(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Se.count)):Je!=null&&(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Je.count));let yt=Qe-Ee;if(yt<0||yt===1/0)return;ue.setup(H,k,me,V,Se);let ut,ct=$;if(Se!==null&&(ut=v.get(Se),ct=fe,ct.setIndex(ut)),H.isMesh)k.wireframe===!0?(xe.setLineWidth(k.wireframeLinewidth*Ci()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(H.isLine){let $t=k.linewidth;$t===void 0&&($t=1),xe.setLineWidth($t*Ci()),H.isLineSegments?ct.setMode(U.LINES):H.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else H.isPoints?ct.setMode(U.POINTS):H.isSprite&&ct.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let $t=H._multiDrawStarts,Ae=H._multiDrawCounts,ai=H._multiDrawCount,rt=Se?v.get(Se).bytesPerElement:1,kr=Ue.get(k).currentProgram.getUniforms();for(let Zt=0;Zt<ai;Zt++)kr.setValue(U,"_gl_DrawID",Zt),ct.render($t[Zt]/rt,Ae[Zt])}else if(H.isInstancedMesh)ct.renderInstances(Ee,yt,H.count);else if(V.isInstancedBufferGeometry){let $t=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,$t);ct.renderInstances(Ee,yt,Ae)}else ct.render(Ee,yt)};function kc(M,I,V,k){O!==null&&M.isNodeMaterial&&O.setObject(k,M),Ct===!0&&J.setState(M,V,!1),M.transparent===!0&&M.side===li&&M.forceSinglePass===!1?(M.side=pt,M.needsUpdate=!0,Ms(M,I,k),M.side=Di,M.needsUpdate=!0,Ms(M,I,k),M.side=li):Ms(M,I,k)}this.compile=function(M,I,V=null){V===null&&(V=M),O!==null&&O.renderStart(M,I,V),y=Z.get(V),y.init(I),b.push(y),V.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),M!==V&&M.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),hi=this.localClippingEnabled,Ct=J.init(this.clippingPlanes,hi),Ct===!0&&J.setGlobalState(this.clippingPlanes,I),O!==null&&pe.render(y.state.shadowsArray,V,I);let k=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Te=0;Te<_e.length;Te++){let me=_e[Te];kc(me,V,I,H),k.add(me)}else kc(_e,V,I,H),k.add(_e)}),y=b.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(M,I,V=null){let k=this.compile(M,I,V);return new Promise(H=>{function _e(){if(k.forEach(function(Te){let Se=Ue.get(Te).currentProgram;(Se===void 0||Se.isReady())&&k.delete(Te)}),k.size===0){H(M);return}setTimeout(_e,10)}ft.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let El=null;function Lm(M){El&&El(M)}function Gc(){Or.stop()}function Hc(){Or.start()}let Or=new ja;Or.setAnimationLoop(Lm),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(M){El=M,ae.setAnimationLoop(M),M===null?Or.stop():Or.start()},ae.addEventListener("sessionstart",Gc),ae.addEventListener("sessionend",Hc),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(M,I);let V=ae.enabled===!0&&ae.isPresenting===!0,k=L!==null&&(ne===null||V)&&L.begin(C,ne);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,I,ne),y=Z.get(M,b.length),y.init(I),y.state.textureUnits=Ge.getTextureUnits(),b.push(y),Mt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Xt.setFromArrayCamera(I):Ze.setFromProjectionMatrix(Mt,Yt,I.reversedDepth),hi=this.localClippingEnabled,Ct=J.init(this.clippingPlanes,hi),R=ge.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Al(Te,I,-1/0,C.sortObjects)}Al(M,I,0,C.sortObjects),R.finish(),O!==null&&O.updateLights(y.state.lightsArray),C.sortObjects===!0&&R.sort(Pe,ht),Ri=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ri&&P.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&J.beginShadows();let H=y.state.shadowsArray;if(pe.render(H,M,I),Ct===!0&&J.endShadows(),(k&&L.hasRenderPass())===!1){let Te=R.opaque,me=R.transmissive;if(y.setupLights(),I.isArrayCamera){let Se=I.cameras;if(me.length>0)for(let Ce=0,ze=Se.length;Ce<ze;Ce++){let Je=Se[Ce];Vc(Te,me,M,Je)}Ri&&P.render(M);for(let Ce=0,ze=Se.length;Ce<ze;Ce++){let Je=Se[Ce];zc(R,M,Je,Je.viewport)}}else me.length>0&&Vc(Te,me,M,I),Ri&&P.render(M),zc(R,M,I)}ne!==null&&X===0&&(Ge.updateMultisampleRenderTarget(ne),Ge.updateRenderTargetMipmap(ne)),k&&L.end(C),M.isScene===!0&&M.onAfterRender(C,M,I),ue.resetDefaultState(),Y=-1,ee=null,b.pop(),b.length>0?(y=b[b.length-1],Ge.setTextureUnits(y.state.textureUnits),Ct===!0&&J.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,O!==null&&O.renderEnd()};function Al(M,I,V,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){let Te=I.isArrayCamera?Xt:Ze;if(!M.frustumCulled||M.intersectsFrustum(Te)){k&&Ot.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Mt);let me=oe.update(M),Se=M.material;Se.visible&&R.push(M,me,Se,V,Ot.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let Te=I.isArrayCamera?Xt:Ze;if(!M.frustumCulled||M.intersectsFrustum(Te)){let me=oe.update(M),Se=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ot.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ot.copy(me.boundingSphere.center)),Ot.applyMatrix4(M.matrixWorld).applyMatrix4(Mt)),Array.isArray(Se)){let Ce=me.groups;for(let ze=0,Je=Ce.length;ze<Je;ze++){let Ee=Ce[ze],Qe=Se[Ee.materialIndex];Qe&&Qe.visible&&R.push(M,me,Qe,V,Ot.z,Ee,I)}}else Se.visible&&R.push(M,me,Se,V,Ot.z,null,I)}}}let _e=M.children;for(let Te=0,me=_e.length;Te<me;Te++)Al(_e[Te],I,V,k)}function zc(M,I,V,k){let{opaque:H,transmissive:_e,transparent:Te}=M;y.setupLightsView(V),Ct===!0&&J.setGlobalState(C.clippingPlanes,V),k&&xe.viewport(F.copy(k)),H.length>0&&ko(H,I,V),_e.length>0&&ko(_e,I,V),Te.length>0&&ko(Te,I,V),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Vc(M,I,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[k.id]===void 0){let Ee=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[k.id]=new xt(1,1,{generateMipmaps:!0,type:Ee?_t:wt,minFilter:_i,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let _e=y.state.transmissionRenderTarget[k.id],Te=k.viewport||F;_e.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let me=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(B),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),Ri&&P.render(V);let ze=C.toneMapping;C.toneMapping=gi;let Je=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),y.setupLightsView(k),Ct===!0&&J.setGlobalState(C.clippingPlanes,k),ko(M,V,k),Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Qe=0,yt=I.length;Qe<yt;Qe++){let ut=I[Qe],{object:ct,geometry:$t,material:Ae,group:ai}=ut;if(Ae.side===li&&ct.layers.test(k.layers)){let rt=Ae.side;Ae.side=pt,Ae.needsUpdate=!0,Wc(ct,V,k,$t,Ae,ai),Ae.side=rt,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e))}C.setRenderTarget(me,Se,Ce),C.setClearColor(B,re),Je!==void 0&&(k.viewport=Je),C.toneMapping=ze}function ko(M,I,V){let k=I.isScene===!0?I.overrideMaterial:null;for(let H=0,_e=M.length;H<_e;H++){let Te=M[H],{object:me,geometry:Se,group:Ce}=Te,ze=Te.material;ze.allowOverride===!0&&k!==null&&(ze=k),me.layers.test(V.layers)&&Wc(me,I,V,Se,ze,Ce)}}function Wc(M,I,V,k,H,_e){O!==null&&H.isNodeMaterial&&O.setObject(M,H),M.onBeforeRender(C,I,V,k,H,_e),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(C,I,V,k,M,_e),H.transparent===!0&&H.side===li&&H.forceSinglePass===!1?(H.side=pt,H.needsUpdate=!0,C.renderBufferDirect(V,I,k,H,M,_e),H.side=Di,H.needsUpdate=!0,C.renderBufferDirect(V,I,k,H,M,_e),H.side=li):C.renderBufferDirect(V,I,k,H,M,_e),M.onAfterRender(C,I,V,k,H,_e)}function Xc(M){let I=0;for(let V of M)V.texture!==null&&I++;return I}function Ms(M,I,V){I.isScene!==!0&&(I=Ai);let k=Ue.get(M),H=y.state.lights,_e=y.state.shadowsArray,Te=H.state.version,me=j.getParameters(M,H.state,_e,I,V,y.state.lightProbeGridArray),Se=j.getProgramCacheKey(me),Ce=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;let ze=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=T.get(M.envMap||k.environment,ze),k.envMapRotation=k.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",ot),Ce=new Map,k.programs=Ce,k.programVariants=new Map);let Je=Ce.get(Se);if(Je!==void 0){if(k.currentProgram===Je&&k.lightsStateVersion===Te)return Yc(M,me),Je}else me.uniforms=j.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,V,me),M.onBeforeCompile(me,C),Je=j.acquireProgram(me,Se),Ce.set(Se,Je),k.uniforms=me.uniforms;let Ee=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ee.clippingPlanes=J.uniform),Yc(M,me),k.needsLights=Fm(M),k.lightsStateVersion=Te,k.needsLights&&(Ee.ambientLightColor.value=H.state.ambient,Ee.lightProbe.value=H.state.probe,Ee.sunLights.value=H.state.sun,Ee.sunLightShadows.value=H.state.sunShadow,Ee.directionalLights.value=H.state.directional,Ee.directionalLightShadows.value=H.state.directionalShadow,Ee.spotLights.value=H.state.spot,Ee.spotLightShadows.value=H.state.spotShadow,Ee.rectAreaLights.value=H.state.rectArea,Ee.ltc_1.value=H.state.rectAreaLTC1,Ee.ltc_2.value=H.state.rectAreaLTC2,Ee.pointLights.value=H.state.point,Ee.pointLightShadows.value=H.state.pointShadow,Ee.hemisphereLights.value=H.state.hemi,Ee.sunShadowMatrix.value=H.state.sunShadowMatrix,Ee.sunShadowCascade.value=H.state.sunShadowCascade,Ee.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ee.spotLightMatrix.value=H.state.spotLightMatrix,Ee.spotLightMap.value=H.state.spotLightMap,Ee.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Xc(y.state.lightProbeGridArray),k.currentProgram=Je,k.uniformsList=null,Je}function Im(M,I,V,k,H){let _e=Ue.get(M),Te=_e.currentProgram.id+","+k+","+H,me=_e.programVariants.get(Te);return me===void 0?(me=Ms(M,I,V),_e.programVariants.set(Te,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=k,_e.toneMapping=H),me}function qc(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Ur.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Yc(M,I){let V=Ue.get(M);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Nm(M,I,V,k,H){I.isScene!==!0&&(I=Ai),Ge.resetTextureUnits();let _e=I.fog,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,me=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Oe.workingColorSpace,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ce=T.get(k.envMap||Te,Se),ze=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!V.morphAttributes.position,Qe=!!V.morphAttributes.normal,yt=!!V.morphAttributes.color,ut=gi;k.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ut=C.toneMapping);let ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$t=ct!==void 0?ct.length:0,Ae=Ue.get(k),ai=y.state.lights;if(Ct===!0&&(hi===!0||M!==ee)){let St=M===ee&&k.id===Y;J.setState(k,M,St)}let rt=!1,kr=!1;k.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==ai.state.version||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Ce||k.fog===!0&&Ae.fog!==_e||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==Je||Ae.morphTargets!==Ee||Ae.morphNormals!==Qe||Ae.morphColors!==yt||Ae.morphTargetsCount!==$t||Ae.numLightProbeGrids!==Xc(y.state.lightProbeGridArray)?rt=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==ut)&&(kr=!0):(rt=!0,Ae.__version=k.version);let Zt=Ae.currentProgram;(rt===!0||kr===!0)&&(Zt=kr===!0?Im(k,I,H,me,ut):Ms(k,I,H),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Zt,Ae));let Go=!1,_r=!1,Gr=!1,je=Zt.getUniforms(),qt=Ae.uniforms;if(xe.useProgram(Zt.program)&&(Go=!0,_r=!0,Gr=!0),k.id!==Y&&(Y=k.id,_r=!0),Go||ee!==M){xe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),je.setValue(U,"projectionMatrix",M.projectionMatrix),je.setValue(U,"viewMatrix",M.matrixWorldInverse);let Gt=je.map.cameraPosition;Gt!==void 0&&Gt.setValue(U,Ji.setFromMatrixPosition(M.matrixWorld)),mt.logarithmicDepthBuffer&&je.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&je.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),ee!==M&&(ee=M,_r=!0,Gr=!0)}if(Ae.needsLights&&(ai.state.sunShadowMap.length>0&&je.setValue(U,"sunShadowMap",ai.state.sunShadowMap,Ge),ai.state.directionalShadowMap.length>0&&je.setValue(U,"directionalShadowMap",ai.state.directionalShadowMap,Ge),ai.state.spotShadowMap.length>0&&je.setValue(U,"spotShadowMap",ai.state.spotShadowMap,Ge),ai.state.pointShadowMap.length>0&&je.setValue(U,"pointShadowMap",ai.state.pointShadowMap,Ge)),H.isSkinnedMesh){je.setOptional(U,H,"bindMatrix"),je.setOptional(U,H,"bindMatrixInverse");let St=H.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),je.setValue(U,"boneTexture",St.boneTexture,Ge))}H.isBatchedMesh&&(je.setOptional(U,H,"batchingTexture"),je.setValue(U,"batchingTexture",H._matricesTexture,Ge),je.setOptional(U,H,"batchingIdTexture"),je.setValue(U,"batchingIdTexture",H._indirectTexture,Ge),je.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&je.setValue(U,"batchingColorTexture",H._colorsTexture,Ge));let Hi=V.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&Q.update(H,V,Zt),(_r||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,je.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(qt.envMapIntensity.value=I.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=em()),_r){if(je.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&Um(qt,Gr),_e&&k.fog===!0&&he.refreshFogUniforms(qt,_e),he.refreshMaterialUniforms(qt,k,de,ce,y.state.transmissionRenderTarget[M.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let St=w,Gt=0;for(let sr of y.state.lightProbeGridArray)sr.texture!==null&&(St.textures[Gt]=sr.texture,St.min[Gt]=sr.boundingBox.min,St.max[Gt]=sr.boundingBox.max,St.resolution[Gt]=sr.resolution,Gt++);for(let sr in St)St[sr].length=Gt;qt.probesSH.value=St.textures,qt.probesMin.value=St.min,qt.probesMax.value=St.max,qt.probesResolution.value=St.resolution}Ur.upload(U,qc(Ae),qt,Ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ur.upload(U,qc(Ae),qt,Ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&je.setValue(U,"center",H.center),je.setValue(U,"modelViewMatrix",H.modelViewMatrix),je.setValue(U,"normalMatrix",H.normalMatrix),je.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let St=k.uniformsGroups;for(let Gt=0,sr=St.length;Gt<sr;Gt++){let $c=St[Gt];De.update($c,Zt),De.bind($c,Zt)}}return Zt}function Um(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Fm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(M,I,V){let k=Ue.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=I,Ue.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let V=Ue.get(M);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,V=0){ne=M,K=I,X=V;let k=null,H=!1,_e=!1;if(M){let me=Ue.get(M);if(me.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),F.copy(M.viewport),q.copy(M.scissor),ie=M.scissorTest,xe.viewport(F),xe.scissor(q),xe.setScissorTest(ie),Y=-1;return}else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(me.__hasExternalTextures)Ge.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ze=M.depthTexture;if(me.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(M.width!==ze.image.width||M.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(_e=!0);let Ce=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ce[I])?k=Ce[I][V]:k=Ce[I],H=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?k=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Ce)?k=Ce[V]:k=Ce,F.copy(M.viewport),q.copy(M.scissor),ie=M.scissorTest}else F.copy(Ne).multiplyScalar(de).floor(),q.copy($e).multiplyScalar(de).floor(),ie=tt;if(V!==0&&(k=z),xe.bindFramebuffer(U.FRAMEBUFFER,k)&&xe.drawBuffers(M,k),xe.viewport(F),xe.scissor(q),xe.setScissorTest(ie),H){let me=Ue.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,me.__webglTexture,V)}else if(_e){let me=I;for(let Se=0;Se<M.textures.length;Se++){let Ce=Ue.get(M.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,V,me)}}else if(M!==null&&V!==0){let me=Ue.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,V)}Y=-1};function Kc(M){let I=Ue.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=mt.textureFormatReadable(M.format),I.__typeReadable=mt.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,V,k,H,_e,Te,me=0){if(!(M&&M.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se){xe.bindFramebuffer(U.FRAMEBUFFER,Se);try{let Ce=M.textures[me],ze=Ce.format,Je=Ce.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Ee=Kc(Ce);if(Ee.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&V>=0&&V<=M.height-H&&U.readPixels(I,V,k,H,le.convert(ze),le.convert(Je),_e)}finally{let Ce=ne!==null?Ue.get(ne).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(M,I,V,k,H,_e,Te,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se)if(I>=0&&I<=M.width-k&&V>=0&&V<=M.height-H){xe.bindFramebuffer(U.FRAMEBUFFER,Se);let Ce=M.textures[me],ze=Ce.format,Je=Ce.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Ee=Kc(Ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(I,V,k,H,le.convert(ze),le.convert(Je),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let yt=ne!==null?Ue.get(ne).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,yt);let ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ih(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Qe),U.deleteSync(ut),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,V=0){let k=Math.pow(2,-V),H=Math.floor(M.image.width*k),_e=Math.floor(M.image.height*k),Te=I!==null?I.x:0,me=I!==null?I.y:0;Ge.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Te,me,H,_e),xe.unbindTexture()},this.copyTextureToTexture=function(M,I,V=null,k=null,H=0,_e=0){let Te,me,Se,Ce,ze,Je,Ee,Qe,yt,ut=M.isCompressedTexture?M.mipmaps[_e]:M.image;if(V!==null)Te=V.max.x-V.min.x,me=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,ze=V.min.y,Je=V.isBox3?V.min.z:0;else{let je=Math.pow(2,-H);Te=Math.floor(ut.width*je),me=Math.floor(ut.height*je),M.isDataArrayTexture?Se=ut.depth:M.isData3DTexture?Se=Math.floor(ut.depth*je):Se=1,Ce=0,ze=0,Je=0}k!==null?(Ee=k.x,Qe=k.y,yt=k.z):(Ee=0,Qe=0,yt=0);let ct=le.convert(I.format),$t=le.convert(I.type),Ae;I.isData3DTexture?(Ge.setTexture3D(I,0),Ae=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ge.setTexture2DArray(I,0),Ae=U.TEXTURE_2D_ARRAY):(Ge.setTexture2D(I,0),Ae=U.TEXTURE_2D),xe.activeTexture(U.TEXTURE0),xe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),xe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),xe.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let ai=xe.getParameter(U.UNPACK_ROW_LENGTH),rt=xe.getParameter(U.UNPACK_IMAGE_HEIGHT),kr=xe.getParameter(U.UNPACK_SKIP_PIXELS),Zt=xe.getParameter(U.UNPACK_SKIP_ROWS),Go=xe.getParameter(U.UNPACK_SKIP_IMAGES);xe.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),xe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),xe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ce),xe.pixelStorei(U.UNPACK_SKIP_ROWS,ze),xe.pixelStorei(U.UNPACK_SKIP_IMAGES,Je);let _r=M.isDataArrayTexture||M.isData3DTexture,Gr=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let je=Ue.get(M),qt=Ue.get(I),Hi=Ue.get(je.__renderTarget),St=Ue.get(qt.__renderTarget);xe.bindFramebuffer(U.READ_FRAMEBUFFER,Hi.__webglFramebuffer),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Gt=0;Gt<Se;Gt++)_r&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,H,Je+Gt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(I).__webglTexture,_e,yt+Gt)),U.blitFramebuffer(Ce,ze,Ce+Te,ze+me,Ee,Qe,Ee+Te,Qe+me,U.DEPTH_BUFFER_BIT,U.NEAREST);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Ue.has(M)){let je=Ue.get(M),qt=Ue.get(I);xe.bindFramebuffer(U.READ_FRAMEBUFFER,D),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Hi=0;Hi<Se;Hi++)_r?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,H,Je+Hi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,H),Gr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,_e,yt+Hi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qt.__webglTexture,_e),H!==0?U.blitFramebuffer(Ce,ze,Ce+Te,ze+me,Ee,Qe,Ee+Te,Qe+me,U.COLOR_BUFFER_BIT,U.NEAREST):Gr?U.copyTexSubImage3D(Ae,_e,Ee,Qe,yt+Hi,Ce,ze,Te,me):U.copyTexSubImage2D(Ae,_e,Ee,Qe,Ce,ze,Te,me);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gr?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ae,_e,Ee,Qe,yt,Te,me,Se,ct,$t,ut.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,_e,Ee,Qe,yt,Te,me,Se,ct,ut.data):U.texSubImage3D(Ae,_e,Ee,Qe,yt,Te,me,Se,ct,$t,ut):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,Ee,Qe,Te,me,ct,$t,ut.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,Ee,Qe,ut.width,ut.height,ct,ut.data):U.texSubImage2D(U.TEXTURE_2D,_e,Ee,Qe,Te,me,ct,$t,ut);xe.pixelStorei(U.UNPACK_ROW_LENGTH,ai),xe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rt),xe.pixelStorei(U.UNPACK_SKIP_PIXELS,kr),xe.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),xe.pixelStorei(U.UNPACK_SKIP_IMAGES,Go),_e===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Ae),xe.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),xe.unbindTexture()},this.resetState=function(){K=0,X=0,ne=null,xe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Oe._getUnpackColorSpace()}};var tm={type:"change"},Rc={type:"start"},rm={type:"end"},al=new Ki,im=new ri,w_=Math.cos(70*Bl.DEG2RAD),Ft=new A,fi=2*Math.PI,nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ac=1e-6,ll=class extends Eo{constructor(e,t=null){super(e,t),this.state=nt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hr.ROTATE,MIDDLE:Hr.DOLLY,RIGHT:Hr.PAN},this.touches={ONE:zr.ROTATE,TWO:zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new jt,this._lastTargetPosition=new A,this._quat=new jt().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ds,this._sphericalDelta=new ds,this._scale=1,this._panOffset=new A,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new A,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T_.bind(this),this._onPointerDown=y_.bind(this),this._onPointerUp=E_.bind(this),this._onContextMenu=I_.bind(this),this._onMouseWheel=C_.bind(this),this._onKeyDown=P_.bind(this),this._onTouchStart=D_.bind(this),this._onTouchMove=L_.bind(this),this._onMouseDown=A_.bind(this),this._onMouseMove=R_.bind(this),this._interceptControlDown=N_.bind(this),this._interceptControlUp=U_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=nt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tm),this.update(),this.state=nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=fi:i>Math.PI&&(i-=fi),n<-Math.PI?n+=fi:n>Math.PI&&(n-=fi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ft.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new A(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<w_?this.object.lookAt(this.target):(im.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(im,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ac||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ac||this._lastTargetPosition.distanceToSquared(this.target)>Ac?(this.dispatchEvent(tm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fi/60*this.autoRotateSpeed*e:fi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Ft.copy(n).sub(this.target);let s=Ft.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(n,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function y_(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function T_(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function E_(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rm),this.state=nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function A_(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=nt.DOLLY;break;case Hr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=nt.ROTATE}break;case Hr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=nt.PAN}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(Rc)}function R_(r){switch(this.state){case nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function C_(r){this.enabled===!1||this.enableZoom===!1||this.state!==nt.NONE||(r.preventDefault(),this.dispatchEvent(Rc),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(rm))}function P_(r){this.enabled!==!1&&this._handleKeyDown(r)}function D_(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case zr.ROTATE:if(this.enableRotate===!1){this.state=nt.NONE;break}this._handleTouchStartRotate(r),this.state=nt.TOUCH_ROTATE;break;case zr.PAN:if(this.enablePan===!1){this.state=nt.NONE;break}this._handleTouchStartPan(r),this.state=nt.TOUCH_PAN;break;default:this.state=nt.NONE}break;case 2:switch(this.touches.TWO){case zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=nt.TOUCH_DOLLY_PAN;break;case zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=nt.TOUCH_DOLLY_ROTATE;break;default:this.state=nt.NONE}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(Rc)}function L_(r){switch(this._trackPointer(r),this.state){case nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=nt.NONE}}function I_(r){this.enabled!==!1&&r.preventDefault()}function N_(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U_(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var cl=class extends Qr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new It;e.deleteAttribute("uv");let t=new fr({side:pt}),i=new fr,n=new ln(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let s=new He(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new er(e,i,6),a=new et;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new He(e,fs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new He(e,fs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new He(e,fs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new He(e,fs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new He(e,fs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new He(e,fs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fs(r){return new Mo({color:0,emissive:16777215,emissiveIntensity:r})}var Do=new A;function Bi(r,e,t,i,n,s){let o=2*Math.PI*n/4,a=Math.max(s-2*n,0),c=Math.PI/4;Do.copy(e),Do[i]=0,Do.normalize();let l=.5*o/(o+a),u=1-Do.angleTo(r)/c;return Math.sign(Do[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ms=class r extends It{constructor(e=1,t=1,i=1,n=2,s=.1){let o=n*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new A,l=new A,u=new A(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,x=new A,m=.5/o;for(let f=0,S=0;f<h.length;f+=3,S+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[f+0]=u.x*Math.sign(c.x)+l.x*s,h[f+1]=u.y*Math.sign(c.y)+l.y*s,h[f+2]=u.z*Math.sign(c.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[S+0]=Bi(x,l,"z","y",s,i),p[S+1]=1-Bi(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),p[S+0]=1-Bi(x,l,"z","y",s,i),p[S+1]=1-Bi(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),p[S+0]=1-Bi(x,l,"x","z",s,e),p[S+1]=Bi(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),p[S+0]=1-Bi(x,l,"x","z",s,e),p[S+1]=1-Bi(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),p[S+0]=1-Bi(x,l,"x","y",s,e),p[S+1]=1-Bi(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),p[S+0]=Bi(x,l,"x","y",s,e),p[S+1]=1-Bi(x,l,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var gs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},F_=new mr(-1,1,1,-1,0,1),Cc=class extends at{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},B_=new Cc,Fr=class{constructor(e){this._mesh=new He(B_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,F_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hl=class extends Ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tr.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lo=class extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},ul=class extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new te);this._width=i.width,this._height=i.height,t=new xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_t}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hl(gs),this.copyPass.material.blending=Li,this.timer=new yo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lo!==void 0&&(o instanceof Lo?i=!0:o instanceof ul&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pl=class extends Ti{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Re}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}};var nm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _s=class r extends Ti{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new te(e.x,e.y):new te(256,256),this.clearColor=new Re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xt(s,o,{type:_t,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new xt(s,o,{type:_t,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new xt(s,o,{type:_t,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let a=nm;this.highPassUniforms=tr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new te(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tr.clone(gs.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:gs.vertexShader,fragmentShader:gs.fragmentShader,premultipliedAlpha:!0,blending:Ss,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Re,this._oldClearAlpha=1,this._basic=new Ui,this._fsQuad=new Fr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new te(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;n.push((o*a+(o+1)*c)/l),s.push(l)}return new dt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_s.BlurDirectionX=new te(1,0);_s.BlurDirectionY=new te(0,1);var Io={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fl=class extends Ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=tr.clone(Io.uniforms),this.material=new an({name:Io.name,uniforms:this.uniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this._fsQuad=new Fr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===Ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xn?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vn?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mn?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bn?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wn?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sn&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var sm={nvNames:["Wikipedia, eponyms of Nvidia GPU architectures","https://en.wikipedia.org/wiki/List_of_eponyms_of_Nvidia_GPU_microarchitectures"],nvT4:["NVIDIA, T4 specs","https://www.nvidia.com/en-us/data-center/tesla-t4/"],nvA100:["NVIDIA, A100 specs","https://www.nvidia.com/en-us/data-center/a100/"],nvL40s:["NVIDIA, L40S specs","https://www.nvidia.com/en-us/data-center/l40s/"],metaH100:["Meta on its H100 clusters for Llama 3 (Mar 2024)","https://engineering.fb.com/2024/03/12/data-center-engineering/building-metas-genai-infrastructure/"],b200Toms:["Tom\u2019s Hardware on B200 (Mar 2024)","https://www.tomshardware.com/pc-components/gpus/nvidias-next-gen-ai-gpu-revealed-blackwell-b200-gpu-delivers-up-to-20-petaflops-of-compute-and-massive-improvements-over-hopper-h100"],gb200:["NVIDIA, GB200 NVL72 specs","https://www.nvidia.com/en-us/data-center/gb200-nvl72/"],b300Toms:["Tom\u2019s Hardware on B300 (Mar 2025)","https://www.tomshardware.com/pc-components/gpus/nvidia-announces-blackwell-ultra-b300-1-5x-faster-than-b200-with-288gb-hbm3e-and-15-pflops-dense-fp4"],vrNvl:["NVIDIA, Vera Rubin NVL72 specs","https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/"],rubinTpu:["TechPowerUp on the Rubin GPU (July 2026)","https://www.techpowerup.com/350947/"],rubinTom:["Tom\u2019s Hardware on Vera Rubin NVL72 at CES (Jan 2026)","https://tomshardware.com/pc-components/gpus/nvidia-launches-vera-rubin-nvl72-ai-supercomputer-at-ces-promises-up-to-5x-greater-inference-performance-and-10x-lower-cost-per-token-than-blackwell-coming-2h-2026"],rubinSA:["SemiAnalysis on Vera Rubin\u2019s chiplets and trays","https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution"],rubinWcc:["Wccftech on Rubin\u2019s 3 nm dies","https://wccftech.com/nvidia-rubin-gpu-architecture/"],tpu1:["Jouppi et al., the first TPU (2017)","https://arxiv.org/abs/1704.04760"],tpuWiki:["Wikipedia, Tensor Processing Unit","https://en.wikipedia.org/wiki/Tensor_Processing_Unit"],tpuV4:["Google Cloud, TPU v4 docs","https://docs.cloud.google.com/tpu/docs/v4"],tpuV5p:["Google Cloud, TPU v5p docs","https://docs.cloud.google.com/tpu/docs/v5p"],tpuV6e:["Google Cloud, TPU v6e (Trillium) docs","https://docs.cloud.google.com/tpu/docs/v6e"],tpu7:["Google Cloud, TPU7x (Ironwood) docs","https://docs.cloud.google.com/tpu/docs/tpu7x"],tpu8:["Google Cloud, TPU 8t and 8i technical deep dive (Apr 2026)","https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive"],tpu8Tom:["Tom\u2019s Hardware on TPU 8t and 8i (Apr 2026)","https://www.tomshardware.com/tech-industry/semiconductors/google-splits-its-tpu-into-two-chips-for-the-first-time-with-training-and-inference-variants"],trn2:["The Register on Trainium2 (Dec 2024)","https://www.theregister.com/2024/12/03/amazon_ai_chip/"],trn2SA:["SemiAnalysis on Trainium2\u2019s package","https://newsletter.semianalysis.com/p/amazons-ai-self-sufficiency-trainium2-architecture-networking"],trn2Aws:["AWS on Trn2 instances and UltraServers","https://aws.amazon.com/blogs/aws/amazon-ec2-trn2-instances-and-trn2-ultraservers-for-aiml-training-and-inference-is-now-available/"],trn3:["AWS on Trn3 UltraServers (Dec 2025)","https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-ec2-trn3-ultraservers"],trn3Tom:["Tom\u2019s Hardware on Trainium3\u2019s two chiplets","https://www.tomshardware.com/tech-industry/artificial-intelligence/amazon-launches-trainium3-ai-accelerator-competing-directly-against-blackwell-ultra-in-fp8-performance-new-trn3-gen2-ultraserver-takes-vertical-scaling-notes-from-nvidias-playbook"],maia:["Microsoft on Maia 200 (Jan 2026)","https://blogs.microsoft.com/blog/2026/01/26/maia-200-the-ai-accelerator-built-for-inference/"],maiaDeep:["Microsoft, Maia 200 architecture deep dive","https://techcommunity.microsoft.com/blog/azureinfrastructureblog/deep-dive-into-the-maia-200-architecture/4489312"],mtia:["Meta on MTIA 300, 400, 450 and 500 (Mar 2026)","https://ai.meta.com/blog/meta-mtia-scale-ai-chips-for-billions/"],mtiaHeise:["heise on MTIA 400\u2019s chiplets","https://heise.de/-11209412"],mtiaHpc:["HPCwire on MTIA memory figures","https://www.hpcwire.com/?p=189375"],jalapeno:["Tom\u2019s Hardware on Jalape\xF1o (June 2026)","https://www.tomshardware.com/tech-industry/artificial-intelligence/broadcom-and-openai-unveil-custom-built-jalapeno-inference-processor-openais-first-chip-is-a-massive-reticle-sized-asic-built-in-an-ultra-fast-nine-month-development-cycle"],cerebras:["Cerebras, WSE-3 Turbo","https://www.cerebras.ai/chip"],cerebrasSR:["StorageReview on CS-4 and WSE-3 Turbo (Aug 2026)","https://www.storagereview.com/news/cerebras-cs-4-three-wse-3-turbo-wafers-750-pflops-and-a-claimed-30x-over-gpu-racks"],cerebrasSA:["SemiAnalysis on the wafer\u2019s 84 dies","https://newsletter.semianalysis.com/p/cerebras-faster-tokens-please"],lpx:["NVIDIA, Groq 3 LPX","https://www.nvidia.com/en-us/data-center/lpx/"],lpxTom:["Tom\u2019s Hardware on the LP30 chip (Mar 2026)","https://www.tomshardware.com/tech-industry/semiconductors/nvidias-20-billion-groq-deal-produces-its-first-chip"],lpxWcc:["Wccftech on Groq 3\u2019s transistor count","https://wccftech.com/nvidia-vera-rubin-achieves-40-million-times-more-compute-in-10-years/"],ascend:["TrendForce on Atlas 350 and the 950PR (Mar 2026)","https://www.trendforce.com/news/2026/03/23/news-huawei-debuts-atlas-350-on-ascend-950pr-with-in-house-hbm-touting-2-8x-h20-performance/"],ascendTom:["Tom\u2019s Hardware on Atlas 350","https://www.tomshardware.com/pc-components/gpus/huawei-unveils-new-atlas-350-ai-accelerator-with-1-56-pflops-of-fp4-compute-and-up-to-112gb-of-hbm-claims-2-8x-more-performance-than-nvidias-h20"],ascendPic:["TechPowerUp, the Ascend 950 pictured (Dec 2025)","https://www.techpowerup.com/344062/huawei-ascend-950-ai-accelerator-pictured"],epochHuawei:["Epoch AI on Huawei\u2019s roadmap and HBM supply","https://epoch.ai/publications/huaweis-roadmap-to-2031"],mi455:["AMD, Instinct MI400 series","https://www.amd.com/en/products/accelerators/instinct/mi400.html"],mi455Tom:["Tom\u2019s Hardware on MI455X","https://www.tomshardware.com/pc-components/gpus/amd-takes-the-wraps-off-its-instinct-mi455x-ai-accelerator-cdna-5-and-helios-rack-scale-architecture-combine-to-take-the-fight-to-nvidia-in-the-data-center"],helios:["AMD, Helios rack","https://www.amd.com/en/products/rackscale-solutions/helios.html"],nvP100:["NVIDIA, Tesla P100","https://www.nvidia.com/en-sg/data-center/tesla-p100/"],nvP100blog:["NVIDIA, Inside Pascal (2016)","https://developer.nvidia.com/blog/parallelforall/inside-pascal/"],nvV100:["NVIDIA on Volta and V100 (May 2017)","https://nvidianews.nvidia.com/news/nvidia-launches-revolutionary-volta-gpu-platform-fueling-next-era-of-ai-and-high-performance-computing"],nvV100toms:["Tom\u2019s Hardware on GV100 (May 2017)","https://www.tomshardware.com/news/nvidia-tesla-v100-volta-gpu,34379.html"],roadmapToms:["Tom\u2019s Hardware on NVIDIA\u2019s GTC 2026 roadmap","https://www.tomshardware.com/pc-components/gpus/nvidia-updates-data-center-roadmap-with-rosa-cpu-and-stacked-feynman-gpus-optical-nvlink-groq-lpus-with-nvfp4-and-nvlink-also-on-deck"],roadmapHPC:["HPCwire on Kyber and NVL1152 (Mar 2026)","https://www.hpcwire.com/2026/03/17/huang-shares-nvidia-roadmap-showing-more-chips-nvl1152-scale-up-cpo/"],kyberDecoder:["The Decoder on Rubin Ultra and Kyber (Mar 2026)","https://the-decoder.com/gtc-2026-with-groq-3-lpx-nvidia-adds-dedicated-inference-hardware-to-its-platform-for-the-first-time/"],feynmanTT:["TweakTown on Feynman (Mar 2026)","https://www.tweaktown.com/news/110521/nvidia-updates-roadmap-with-new-details-on-its-next-gen-gpu-feynman-coming-in-2028/index.html"],mi250x:["AMD, Instinct MI250X","https://www.amd.com/en/products/accelerators/instinct/mi200/mi250x.html"],mi250xHC:["AMD at Hot Chips 34 on MI200 (2022)","https://hc34.hotchips.org/assets/program/conference/day1/GPU%20HPC/HC2022.AMD.AlanSmith.v14.Final.20220820.pdf"],mi300x:["AMD, MI300X data sheet","https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/data-sheets/amd-instinct-mi300x-data-sheet.pdf"],mi300xToms:["Tom\u2019s Hardware on MI300X\u2019s chiplets (Dec 2023)","https://www.tomshardware.com/pc-components/cpus/amd-unveils-instinct-mi300x-gpu-and-mi300a-apu-claims-up-to-16x-lead-over-nvidias-competing-gpus"],mi325x:["AMD, MI325X data sheet","https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/product-briefs/instinct-mi325x-datasheet.pdf"],mi325xReg:["The Register on MI325X\u2019s smaller memory (Oct 2024)","https://www.theregister.com/on-prem/2024/10/10/amd-gun-for-nvidia-h200-with-mi325x-ai-chips/1111028"],mi355x:["AMD, Instinct MI355X","https://www.amd.com/en/products/accelerators/instinct/mi350/mi355x.html"],cdna4:["AMD, CDNA 4 architecture white paper","https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/white-papers/amd-cdna-4-architecture-whitepaper.pdf"],mi500HPC:["HPCwire on Helios and MI500 at CES (Jan 2026)","https://www.hpcwire.com/2026/01/07/amd-gives-us-a-peek-at-upcoming-helios-system-mi500-gpus-at-ces/"],advAI26:["Fierce Network on AMD Advancing AI 2026","https://fierce-network.com/cloud/amd-launches-full-stack-ai-compute-agentic-era"],gaudiAT:["AnandTech on Gaudi 3 against Gaudi 2 (Apr 2024)","https://www.anandtech.com/show/21342"],gaudi3Toms:["Tom\u2019s Hardware on Gaudi 3 (Apr 2024)","https://www.tomshardware.com/pc-components/cpus/intel-details-guadi-3-at-vision-2024-new-ai-accelerator-sampling-to-partners-now-volume-production-in-q3"],crescentToms:["Tom\u2019s Hardware on Crescent Island at Hot Chips 2026","https://www.tomshardware.com/pc-components/gpus/hot-chips-2026-intel-dives-deep-on-crescent-island-ai-accelerator-larger-caches-and-deeper-xmx-engines-target-maximum-ai-flops-per-watt"],crescentIntel:["Intel on Crescent Island\u2019s memory","https://www.intel.com/content/www/us/en/newsroom/news/data-center/intel-puts-agentic-ai-xeon-6-networking-ai-systems.html"],crescentTS:["TechSpot on Crescent Island\u2019s specs","https://www.techspot.com/community/topics/intel-confirms-crescent-island-gpu-will-pack-32-xe3p-cores-and-up-to-480gb-of-memory.298590/"],intelRoadmap:["Tom\u2019s Hardware on Intel\u2019s 2026\u201328 roadmap","https://www.tomshardware.com/tech-industry/semiconductors/intel-chip-roadmap-2026-2028"],qai100:["Qualcomm, Cloud AI 100 specs","https://www.qualcomm.com/data-center/products/cloud-ai-100-ultra"],qai100AT:["AnandTech on Cloud AI 100 (Sept 2020)","https://www.anandtech.com/show/16083"],qcomAI200:["Qualcomm on AI200 and AI250 (Oct 2025)","https://www.qualcomm.com/news/releases/2025/10/qualcomm-unveils-ai200-and-ai250-redefining-rack-scale-data-cent"],qcomDC:["Qualcomm, Dragonfly data center racks","https://www.qualcomm.com/data-center"],qcomToms:["Tom\u2019s Hardware on AI200 and AI250","https://www.tomshardware.com/tech-industry/artificial-intelligence/qualcomm-unveils-ai200-and-ai250-ai-inference-accelerators-hexagon-takes-on-amd-and-nvidia-in-the-booming-data-center-realm"],tpuV3:["Google Cloud, TPU v3 docs","https://docs.cloud.google.com/tpu/docs/v3"],tpuV5e:["Google Cloud, TPU v5e docs","https://cloud.google.com/tpu/docs/v5e"],inf:["AWS, Inferentia","https://www.aws.amazon.com/inferentia"],inf2Doc:["AWS Neuron docs, Inferentia2 architecture","https://awsdocs-neuron.readthedocs-hosted.com/en/latest/about-neuron/arch/neuron-hardware/inferentia2.html"],awsNP:["The Next Platform on Inferentia, Trainium and Inferentia2 (Dec 2023)","https://www.nextplatform.com/2023/12/04/how-aws-can-undercut-nvidia-with-homegrown-ai-compute-engines/"],trn4Reg:["The Register on Trainium4 and NVLink Fusion (Dec 2025)","https://www.theregister.com/2025/12/02/amazon_nvidia_trainium/"],trn4SA:["SemiAnalysis on Trainium4\u2019s eight HBM4 stacks","https://newsletter.semianalysis.com/p/aws-trainium3-deep-dive-a-potential"],maia100HC:["Microsoft at Hot Chips 2024 on Maia 100","https://www.hc2024.hotchips.org/assets/program/conference/day2/81_HC2024.Microsoft.Xu.Ramakrishnan.final.v2.pdf"],maia100TPU:["TechPowerUp on Maia 100 (Aug 2024)","https://techpowerup.com/326105/microsoft-unveils-new-details-on-maia-100-its-first-custom-ai-chip"],maiaNP:["The Next Platform on Athena and Braga (Jan 2026)","https://www.nextplatform.com/ai/2026/01/28/microsoft-takes-on-other-clouds-with-braga-maia-200-ai-compute-engines/4092134"],maia300:["Microsoft, Maia 300 architecture deep dive (Oct 2026)","https://azure.microsoft.com/en-us/blog/deep-dive-into-azure-maia-300-architecture/"],maia300SR:["StorageReview on Maia 300","https://www.storagereview.com/news/microsoft-maia-300-hbm4-n2p-chiplet-96-accelerator-rack"],maia300NP:["The Next Platform on \u201CClea\u201D, Maia 300","https://www.nextplatform.com/compute/2026/10/13/microsofts-clea-maia-300-inference-xpu-is-a-bandwidth-beast/5302874"],mtia1:["Meta, MTIA v1 (May 2023)","https://ai.meta.com/blog/meta-training-inference-accelerator-AI-MTIA/"],mtia2:["Meta, next-generation MTIA (Apr 2024)","https://ai.meta.com/blog/next-generation-meta-training-inference-accelerator-AI-MTIA/"],mtiaReg:["The Register on MTIA v1 and v2 (Apr 2024)","https://www.theregister.com/2024/04/10/meta_mtia_chip"],mtiaSTH:["ServeTheHome on MTIA 2","https://www.servethehome.com/new-meta-ai-accelerator-mtia-2-revealed/"],mtiaBB:["Bloomberg on MTIA 300 to 500 and their code names (Mar 2026)","https://www.bloomberg.com/news/articles/2026-03-11/meta-preparing-to-deploy-four-new-homegrown-chips-to-handle-ai"],jalDCD:["DCD on Jalape\xF1o\u2019s 700 W rating","https://www.datacenterdynamics.com/en/news/openai-details-jalape%C3%B1o-ai-chip-with-700w-tdp/"],jalHH:["HotHardware on Jalape\xF1o\u2019s roadmap","https://hothardware.com/news/openai-broadcom-reveal-jalapeno-ai-chip"],dojoHPC:["HPCwire on D1 and the training tile (Aug 2021)","https://www.hpcwire.com/2021/08/20/enter-dojo-tesla-reveals-design-for-modular-supercomputer-d1-chip/"],dojoSA:["SemiAnalysis on Dojo\u2019s packaging","https://newsletter.semianalysis.com/p/tesla-dojo-unique-packaging-and-chip"],dojoWiki:["Wikipedia, Tesla Dojo","https://en.wikipedia.org/wiki/Tesla_Dojo"],dojo3Toms:["Tom\u2019s Hardware on the Dojo 3 restart (Jan 2026)","https://www.tomshardware.com/tech-industry/supercomputers/elon-musk-restarts-dojo3-space-supercomputer-project-as-ai5-chip-design-gets-in-good-shape-will-be-first-tesla-built-supercomputer-to-feature-all-in-house-hardware-with-no-help-from-nvidia"],dojo3TPU:["TechPowerUp on AI5 and Dojo 3\u2019s packaging (Jan 2026)","https://www.techpowerup.com/345369/tesla-completes-ai5-chip-revives-dojo-3-with-intel-packaging-deal"],ai5Wcc:["Wccftech on the AI5 tape-out (Apr 2026)","https://wccftech.com/tesla-ai5-ai-chip-tape-out-elon-musk-shares-first-pictures-confirms-ai6-dojo3-in-work/"],ai5Toms:["Tom\u2019s Hardware on the first AI5 sample","https://www.tomshardware.com/tech-industry/artificial-intelligence/elon-musk-demonstrates-first-sample-of-tesla-ai5-processor-accidentally-thanks-tsc-rather-than-tsmc-claims-40x-performance-boost-over-the-predecessor"],ai5TR:["TechRadar on AI5 for robots and data centers","https://www.techradar.com/vehicle-tech/hybrid-electric-vehicles/elon-musk-reveals-teslas-powerful-new-ai5-chip-but-dont-expect-it-to-improve-full-self-driving-anytime-soon"],baltraToms:["Tom\u2019s Hardware on Baltra","https://www.tomshardware.com/pc-components/cpus/apple-reportedly-readies-baltra-processors-for-ai-servers"],baltraTR:["TechRadar on Baltra and TSMC N3P","https://www.techradar.com/pro/apple-set-to-build-a-server-chip-to-service-its-own-ai-and-may-have-sacrificed-the-companys-fastest-ever-chip-to-achieve-this-report-suggests-a-strategic-tie-in-with-usd850bn-broadcom"],bcmTT:["TweakTown on Broadcom\u2019s next customers","https://www.tweaktown.com/news/107627/broadcom-secures-10-billion-asic-contract-with-apple-and-xai-next-in-line-for-new-ai-chips/index.html"],asicToms:["Tom\u2019s Hardware, the custom AI ASIC state of play (May 2026)","https://www.tomshardware.com/tech-industry/semiconductors/custom-ai-asics-examined-from-broadcom-to-mtia"],wse1:["Cerebras on the first wafer-scale chip (Aug 2019)","https://www.cerebras.ai/press-release/cerebras-systems-unveils-the-industrys-first-trillion-transistor-chip"],wseGens:["arXiv survey of WSE-1, WSE-2 and WSE-3","https://arxiv.org/html/2503.11698v1"],wse2AT:["AnandTech on WSE-2 (Apr 2021)","https://anandtech.com/print/16626/cerebras-unveils-wafer-scale-engine-two-wse2-26-trillion-transistors-100-yield"],wse3NP:["The Next Platform on WSE-3 (Mar 2024)","https://www.nextplatform.com/ai/2024/03/14/cerebras-goes-hyperscale-with-third-gen-waferscale-supercomputers/1642584"],sn40l:["SambaNova at Hot Chips 2024 on SN40L","https://www.hc2024.hotchips.org/assets/program/conference/day1/48_HC2024.Sambanova.Prabhakar.final-withoutvideo.pdf"],sn40lArx:["Prabhakar et al., SN40L (2024)","https://arxiv.org/html/2405.07518v2"],sn50:["SambaNova on SN50 (Feb 2026)","https://www.intelcapital.com/sambanova-unveils-fastest-chip-for-agentic-ai-collaborates-with-intel-and-raises-350m/"],sn50HPC:["HPCwire on SN50 and SambaRacks","https://www.hpcwire.com/aiwire/2026/02/25/sambanova-eyes-10-trillion-parameter-models-for-agentic-ai-with-new-chip/"],etched:["Etched on leaving stealth (June 2026)","https://technologymagazine.com/globenewswire/3319922"],etchedTT:["Tech Times on Sohu\u2019s N4P silicon","https://www.techtimes.com/articles/319393/20260630/transformer-chip-startup-etched-exits-stealth-800m-raised-1b-contracts.htm"],etchedSacra:["Sacra on Etched\u2019s racks","https://sacra.com/c/etched/"],ttBH:["Tenstorrent, Blackhole specifications","https://docs.tenstorrent.com/aibs/blackhole/specifications.html"],ttGalaxy:["The Register on Galaxy Blackhole (Apr 2026)","https://theregister.com/2026/04/28/tenstorrent_galaxy_blackhole_ai_servers_ga"],dmxTR:["TechRadar on d-Matrix Corsair","https://techradar.com/pro/microsoft-backed-a-tiny-hardware-startup-that-just-launched-its-first-ai-processor-that-does-inference-without-gpu-or-expensive-hbm-memory-and-a-key-nvidia-partner-is-collaborating-with-it"],dmxNS:["The New Stack on d-Matrix\u2019s in-memory compute","https://thenewstack.io/why-d-matrix-bets-on-in-memory-compute-to-break-the-ai-inference-bottleneck/"],raptorNP:["The Next Platform on Raptor (Sept 2026)","https://www.nextplatform.com/compute/2026/09/10/startup-d-matrix-will-pair-its-raptor-memory-based-xpu-to-nvidia-rackscale-iron/5295601"],raptorSR:["StorageReview on Raptor and NVLink Fusion","https://www.storagereview.com/news/d-matrix-raptor-xpus-join-nvidia-mgx-racks-through-nvlink-fusion-first-systems-due-q4-2027"],asimov:["Positron, Asimov","https://positron.ai/asimov"],asimovReg:["The Register on Asimov\u2019s LPDDR5X (Feb 2026)","https://www.theregister.com/2026/02/04/positron_hbm_no_need/"],asimovSN:["StorageNewsletter on Asimov\u2019s N3P tape-out","https://www.storagenewsletter.com/?p=305345"],cset910:["CSET on Ascend 910 and 910B","https://cset.georgetown.edu/publication/pushing-the-limits-huaweis-ai-chip-tests-u-s-export-controls/"],gk910:["Glenn Lockwood\u2019s notes on the Ascend line","https://glennklockwood.com/garden/processors/ascend-910"],ascend910B:["Huawei Cloud on 910B and 910C","https://medium.com/@huaweiclouddevelper/a-brief-introduction-to-huawei-ascend-cloud-cbef8f25bc34"],cm384:["The Register on CloudMatrix 384 and 910C (July 2025)","https://www.theregister.com/2025/07/29/huawei_rackscale_boogeyman/"],cm384SA:["SemiAnalysis on CloudMatrix 384 and TSMC\u2019s dies","https://newsletter.semianalysis.com/p/huawei-ai-cloudmatrix-384-chinas-answer-to-nvidia-gb200-nvl72"],hwKeynote:["Huawei Connect 2025 keynote","https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech"],hwReg:["The Register on the Ascend roadmap (Sept 2025)","https://theregister.com/2025/09/18/huawei_ascend_roadmap/"],hwToms26:["Tom\u2019s Hardware on Ascend 960, 970 and 980 (Sept 2026)","https://www.tomshardware.com/tech-industry/artificial-intelligence/huawei-details-ai-accelerator-roadmap-pulls-in-next-generation-ascend-npus-by-quarters-fp4-performance-of-the-ascend-960pr-doubles-expectations"],zhenwuSCMP:["SCMP on Zhenwu 810E (Jan 2026)","https://www.scmp.com/tech/big-tech/article/3341703/alibabas-t-head-unit-unveils-details-ai-chip-designed-rival-nvidias-gpus"],zhenwuTF:["TrendForce on Zhenwu 810E\u2019s memory","https://www.trendforce.com/news/?p=52547"],m890:["Alibaba on Zhenwu M890 (May 2026)","https://home.alibabagroup.com/document-1994119844504535040"],kunlunUDN:["UDN on Kunlun P800 and M100 at WAIC 2026","https://udn.com/news/story/7333/9639904"],kunlunReg:["The Register on Kunlun M100 and Tianchi (Nov 2025)","https://www.theregister.com/2025/11/13/baidu_inference_training_chips/"],kunlunTMT:["TMTPost on Tianchi 256 and 512","https://www.tmtpost.com/7767868.html"],cambTF:["TrendForce on Siyuan 590 and 690 (Dec 2025)","https://www.trendforce.com/news/2025/12/15/insights-cambricon-remains-chinas-top-ai-chip-startup-rumored-2026-triple-output-faces-smic-limits/"],cambToms:["Tom\u2019s Hardware on Cambricon\u2019s 2026 target and yields","https://www.tomshardware.com/tech-industry/semiconductors/cambricon-targets-500000-ai-chips-in-2026-as-china-accelerates-domestic-hardware-push"],cambTBC:["Tech Buzz China on Siyuan 590","https://techbuzzchina.substack.com/p/cambricon-chinas-nvidiaor-nvidia"],mtS5000:["Moore Threads, MTT S5000","https://en.mthreads.com/product/S5000"],mtS5000cn:["cnyes on MTT S5000\u2019s published specs (Feb 2026)","https://hao.cnyes.com/post/232446"],metaxSCMP:["SCMP on MetaX and the C600","https://www.scmp.com/tech/big-tech/article/3330511/meet-metax-chinese-ai-chip-hopeful-challenging-nvidias-dominance"],metaxTF:["TrendForce on C600\u2019s HBM3e (July 2025)","https://www.trendforce.com/news/2025/07/29/news-chinese-ai-chip-unicorns-enflame-metax-unveil-next-gen-chips-shortly-after-nvidias-h20-return/"],birenToms:["Tom\u2019s Hardware on BR100 (Aug 2022)","https://www.tomshardware.com/news/chinese-biren-rolls-out-new-gpus-with-77-billion-transistors-2-pflops-of-ai-performance"],birenHPC:["HPCwire on BR100 at Hot Chips 34","https://www.hpcwire.com/aiwire/2022/08/23/chinese-startup-biren-details-br100-gpu/"],atomMax:["Rebellions, ATOM-Max","https://rebellions.ai/?p=91338"],atomCC:["Chips and Cheese on ATOM-Max\u2019s four chips","https://old.chipsandcheese.com/?p=33832"],rebel:["TechInsights on REBEL-Quad","https://www.techinsights.com/blog/rebellions-rebel-quad-champions-chiplet-first-strategy-large-scale-ai-inference"],rebelJPR:["Jon Peddie on Rebellions","https://www.jonpeddie.com/news/rebellions-bets-on-memory-centric-ai-inference/"],rngd:["FuriosaAI, RNGD","https://furiosa.ai/rngd"],rngdSTH:["ServeTheHome on RNGD at Hot Chips 2024","https://www.servethehome.com/furiosaai-rngd-processor-for-sustainable-ai-compute/"],furiosa3:["Wccftech on Furiosa\u2019s Broadcom-built 2 nm chip","https://wccftech.com/furiosaai-ditches-gpu-playbook-for-2nm-broadcom-built-inference-chip-claims-hbm4-e-bandwidth-beats-gpus/"],furiosaNP:["The Next Platform on Korea\u2019s chip startups (Oct 2026)","https://www.nextplatform.com/ai/2026/10/30/ai-arms-race-puts-sovereign-supply-chains-in-the-spotlight/5306758"],zhenwuCX:["Caixin on T-Head\u2019s PPU shipments (Jan 2026)","https://www.caixinglobal.com/2026-01-29/alibaba-unveils-new-ai-chip-to-rival-nvidias-china-offerings-102409364.html"],zhenwuSMM:["SMM on 100,000 Zhenwu cards in Alibaba Cloud","https://news.metal.com/index2.php/newscontent/103899508-T-Heads-Self-Developed-AI-Chips-Gain-Traction-in-Auto-Industry-Deployed-on-Alibaba-Cloud"],cnGpuTF:["TrendForce on Moore Threads, MetaX and Cambricon","https://www.trendforce.com/news/?p=46411"],hwNPO:["TrendForce on the Ascend 960 SuperPoD\u2019s optics","https://www.trendforce.com/news/?p=64233"],hwRCR:["RCR Wireless on Huawei\u2019s three-year roadmap","https://rcrwireless.com/?p=424706"],kunlunReuters:["Reuters on Baidu\u2019s 30,000-chip cluster","https://finance.yahoo.com/news/baidu-launches-ai-model-amid-021731378.html"],asimovJPR:["Jon Peddie on Atlas and Asimov","https://www.jonpeddie.com/?p=52093"],rebelSyn:["Synopsys on REBEL-Quad and UCIe-Advanced","https://www.synopsys.com/blogs/chip-design/energy-efficient-ai-accelerator-data-centers.html"],cambQ1:["Tom\u2019s Hardware on Cambricon\u2019s Q1 2026 and ByteDance","https://www.tomshardware.com/tech-industry/cambricons-q1-revenue-hits-423-million-as-chinas-domestic-ai-chip-market-accelerates"]},om={memory:["memory","The bottleneck moved below the GPU."],backend:["backend","Packaging was the first job we sent offshore. Now it\u2019s the bottleneck."],heat:["heat","Going 3D saved Moore\u2019s law. Heat is the bill."],asic:["asic","GPUs discover the model. ASICs mass-produce it."],names:["chipnames","Every GPU name is a scientist and a year."],ooms:["ooms","The computer is now the building."],cuda:["cuda","The CUDA moat is deepest where the money isn\u2019t."],weights:["weights","Weights are the new crown jewels."]},am=[{k:"merchant",n:"Sold to anyone"},{k:"self",n:"Built for themselves"},{k:"builders",n:"Buyers turned builders"},{k:"spec",n:"The specialists"},{k:"china",n:"China"},{k:"world",n:"Everywhere else"}],lm=[{k:"nv",shelf:"merchant",n:"NVIDIA",d:"A scientist and a year"},{k:"amd",shelf:"merchant",n:"AMD Instinct",d:"The second source"},{k:"intel",shelf:"merchant",n:"Intel",d:"Third time lucky?"},{k:"qcom",shelf:"merchant",n:"Qualcomm",d:"Phone chip, data center job"},{k:"tpu",shelf:"self",n:"Google TPU",d:"One customer, then everyone"},{k:"aws",shelf:"self",n:"AWS",d:"Two lines become one"},{k:"msft",shelf:"self",n:"Microsoft Maia",d:"Inference first"},{k:"meta",shelf:"self",n:"Meta MTIA",d:"A chip every six months"},{k:"oai",shelf:"builders",n:"OpenAI",d:"Nine months to tape-out"},{k:"tsla",shelf:"builders",n:"Tesla",d:"Car chips, data center dreams"},{k:"oven",shelf:"builders",n:"Still in the oven",d:"Reported, never shown"},{k:"cbrs",shelf:"spec",n:"Cerebras",d:"One chip per wafer"},{k:"up",shelf:"spec",n:"Inference upstarts",d:"Bets against the GPU"},{k:"hw",shelf:"china",n:"Huawei Ascend",d:"Built under sanctions"},{k:"cncloud",shelf:"china",n:"China\u2019s clouds",d:"Alibaba and Baidu go custom"},{k:"cngpu",shelf:"china",n:"China\u2019s GPU makers",d:"Cambricon and the little dragons"},{k:"kr",shelf:"world",n:"Korea",d:"Sovereign silicon"}],ye=(r,e,t,i,n={})=>({n:r,gen:e,gb:t,high:i,...n}),Pc=[{id:"t4",fam:"nv",name:"T4",maker:"NVIDIA",year:2018,arch:"Turing",parts:[["T","Turing (2018), after Alan Turing"],["4","the small, low-power tier"]],role:"Low-power inference on a small PCIe card",tmpl:"card",geo:{board:[168,69],low:!0,die:[23.4,23.3],dieName:"TU104",mem:{n:8,label:"GDDR6, 2 GB each"},cooler:"fins"},num:{mem:[16,"GDDR6"],bw:.32,one:[1,"alone"],tr:13.6,node:"TSMC 12 nm",pw:70},take:"Turing put tensor cores, the matrix-math units AI runs on, into a 70 W card that still serves light traffic.",link:"names",drawn:"The 545 mm\xB2 die is to scale; eight 2 GB GDDR6 chips follow the 256-bit bus. The board is drawn generic.",src:["nvT4","nvNames"]},{id:"a100",fam:"nv",name:"A100",maker:"NVIDIA",year:2020,arch:"Ampere",parts:[["A","Ampere (2020), after Andr\xE9-Marie Amp\xE8re"],["100","the flagship tier"]],role:"The flagship behind early ChatGPT-era training",tmpl:"pkg",geo:{layout:"mono",die:[28.7,28.8],dieName:"GA100",hbm:ye(6,"HBM2e",16,8,{active:5}),inter:"CoWoS-S"},num:{mem:[80,"HBM2e"],bw:2.04,one:[8,"on a board"],tr:54.2,node:"TSMC 7 nm",pw:400},take:"Six memory sites, five in use: switching one off lets more dies pass testing.",link:"names",drawn:"One 826 mm\xB2 die and six HBM sites, five in use, as in NVIDIA\u2019s photos.",src:["nvA100","nvNames"]},{id:"l40s",fam:"nv",name:"L40S",maker:"NVIDIA",year:2023,arch:"Ada Lovelace",parts:[["L","Ada Lovelace (2022), after Ada Lovelace"],["40","the mid tier, for graphics and inference"],["S","a boosted L40"]],role:"Graphics and cheaper inference, no NVLink",tmpl:"card",geo:{board:[267,111],die:[24.7,24.6],dieName:"AD102",mem:{n:12,label:"GDDR6, 2 GB each, 12 more on the back"},cooler:"shroud"},num:{mem:[48,"GDDR6"],bw:.864,one:[1,"no NVLink"],tr:76.3,node:"TSMC 4N",pw:350},take:"Graphics memory soldered on the board, not stacked beside the chip: cheaper, but a quarter of an H100\u2019s bandwidth.",link:"memory",drawn:"The 608 mm\xB2 die is to scale; 24 GDDR6 chips, half on the back, follow the 384-bit bus and 48 GB. The board is drawn generic.",src:["nvL40s","nvNames"]},{id:"h100",fam:"nv",name:"H100",maker:"NVIDIA",year:2022,arch:"Hopper",parts:[["H","Hopper (2022), after Grace Hopper"],["100","the flagship tier"]],role:"The 2023\u201324 workhorse for training and inference",tmpl:"pkg",geo:{layout:"mono",die:[28.5,28.6],dieName:"GH100",hbm:ye(6,"HBM3",16,8,{active:5}),inter:"CoWoS-S"},num:{mem:[80,"HBM3"],bw:3.35,one:[8,"on a board"],tr:80,node:"TSMC 4N",pw:700},take:"Meta trained Llama 3 on two clusters of 24,576 of these.",link:"names",drawn:"One 814 mm\xB2 die and six HBM sites, one of them a blank, as in NVIDIA\u2019s photos.",src:["metaH100","nvNames"]},{id:"h200",fam:"nv",name:"H200",maker:"NVIDIA",year:2023,arch:"Hopper",parts:[["H","still Hopper: the same chip"],["200","the refresh, with more and faster memory"]],role:"The same Hopper chip with more, faster memory",tmpl:"pkg",geo:{layout:"mono",die:[28.5,28.6],dieName:"GH100",hbm:ye(6,"HBM3e",24,8),inter:"CoWoS-S"},num:{mem:[141,"HBM3e"],bw:4.8,one:[8,"on a board"],tr:80,node:"TSMC 4N",pw:700},take:"Same die as the H100. Only the memory changed: 80 \u2192 141 GB and 3.35 \u2192 4.8 TB/s.",link:"memory",drawn:"The H100\u2019s package with all six stacks in use, 24 GB each.",src:["nvNames"]},{id:"b200",fam:"nv",name:"B200",maker:"NVIDIA",year:2024,arch:"Blackwell",parts:[["B","Blackwell (2024), after David Blackwell"],["200","the flagship: two dies in one package"]],role:"Two reticle-size dies that act as one GPU",tmpl:"pkg",geo:{layout:"dual",die:[26,31.5],dieName:"Blackwell",hbm:ye(8,"HBM3e",24,8),inter:"CoWoS-L",link:"NV-HBI"},num:{mem:[192,"HBM3e"],bw:8,one:[8,"on a board"],tr:208,node:"TSMC 4NP",pw:1e3},take:"One die hit the reticle limit, the biggest a lithography tool can print, so Blackwell stitched two together.",link:"backend",drawn:"Two reticle-size dies with four HBM3e stacks each, as shown at launch; die sizes are approximate.",src:["b200Toms","nvNames"]},{id:"gb200",fam:"nv",name:"GB200 NVL72",maker:"NVIDIA",year:2024,arch:"Grace Blackwell",parts:[["G","a Grace CPU, one for every two GPUs"],["B200","Blackwell GPUs"],["NVL72","72 GPUs on one NVLink network"]],role:"72 GPUs and 36 CPUs in one liquid-cooled rack",tmpl:"rack",ladder:["rack","super","gpu"],geo:{gpu:"b200",cpu:"Grace",cpuCores:72,cpuMem:"480 GB LPDDR5X",c2c:"900 GB/s",kw:120,spine:"copper"},num:{mem:[186,"HBM3e per GPU"],bw:8,one:[72,"one rack"],tr:null,node:"TSMC 4NP",pw:null,rack:"about 120 kW"},take:"The rack is the computer: 72 GPUs share one NVLink network, so a model can be split across all of them.",link:"ooms",drawn:"Tray and GPU counts follow NVIDIA\u2019s specs and photos; the parts are simplified.",src:["gb200","nvNames"]},{id:"b300",fam:"nv",name:"B300",maker:"NVIDIA",year:2025,arch:"Blackwell Ultra",parts:[["B","still Blackwell"],["300","Blackwell Ultra, the mid-cycle upgrade"]],role:"Blackwell Ultra: 12-high memory stacks for reasoning models",tmpl:"pkg",geo:{layout:"dual",die:[26,31.5],dieName:"Blackwell Ultra",hbm:ye(8,"HBM3e",36,12),inter:"CoWoS-L",link:"NV-HBI"},num:{mem:[288,"HBM3e"],bw:8,one:[8,"on a board"],tr:208,node:"TSMC 4NP",pw:null},take:"Same two dies as B200. Each memory stack grew from 8 DRAM layers to 12.",link:"memory",drawn:"The same two-die package as B200, with 12-high stacks; die sizes are approximate.",src:["b300Toms","nvNames"]},{id:"vr",fam:"nv",name:"Vera Rubin NVL72",maker:"NVIDIA",year:2026,arch:"Vera Rubin",parts:[["Vera","the Vera CPU, which replaces Grace"],["Rubin","Rubin GPUs, after astronomer Vera Rubin"],["NVL72","72 GPUs and 36 CPUs per rack"]],role:"72 Rubin GPUs and 36 Vera CPUs as one machine",tmpl:"rack",ladder:["rack","super","gpu"],geo:{gpu:"rubin",cpu:"Vera",cpuCores:88,cpuMem:"1.5 TB LPDDR5X",c2c:"1.8 TB/s",spine:"cableless"},num:{mem:[288,"HBM4 per GPU"],bw:22,one:[72,"one rack"],tr:336,node:"TSMC 3 nm",pw:null,rack:"260 TB/s of NVLink"},take:"HBM4 doubles the wires per stack, so bandwidth nearly triples at the same 288 GB.",link:"memory",drawn:"Tray and GPU counts follow NVIDIA\u2019s specs and photos; the parts are simplified.",src:["vrNvl","rubinTpu","rubinTom","rubinSA","rubinWcc"]},{id:"rubin",fam:"nv",hidden:!0,name:"Rubin GPU",maker:"NVIDIA",year:2026,arch:"Rubin",parts:[["Rubin","after astronomer Vera Rubin"]],role:"Two reticle-limited dies, eight HBM4 stacks",tmpl:"pkg",geo:{layout:"dual",die:[26,32],dieName:"Rubin",hbm:ye(8,"HBM4",36,12,{big:!0}),inter:"CoWoS-L",link:"NV-HBI",io:[["NVLink 6 chiplet",7,22],["NVLink-C2C chiplet",6,16]]},num:{mem:[288,"HBM4"],bw:22,one:[72,"one rack"],tr:336,node:"TSMC 3 nm",pw:null},take:"Two compute dies, plus small chiplets that hold the wiring to the other 71 GPUs and to the CPU.",link:"memory",drawn:"Two compute dies, eight HBM4 stacks and I/O chiplets, as in NVIDIA\u2019s die shot; sizes are approximate.",src:["rubinTpu","rubinSA","vrNvl"]},{id:"p100",fam:"nv",name:"P100",maker:"NVIDIA",year:2016,arch:"Pascal",parts:[["P","Pascal (2016), after Blaise Pascal"],["100","the flagship tier"]],role:"NVIDIA\u2019s first GPU with memory stacked beside it",tmpl:"pkg",geo:{layout:"mono",die:[24.7,24.7],dieName:"GP100",hbm:ye(4,"HBM2",4,4),inter:"CoWoS-S"},num:{mem:[16,"HBM2"],bw:.732,one:[8,"on a board"],tr:15.3,node:"TSMC 16 nm",pw:300},take:"Four HBM2 stacks beside the GPU on one slab of silicon: the layout most AI chips still use.",link:"backend",drawn:"The die is 610 mm\xB2; it\u2019s drawn square.",src:["nvP100","nvP100blog","nvNames"]},{id:"v100",fam:"nv",name:"V100",maker:"NVIDIA",year:2017,arch:"Volta",parts:[["V","Volta (2017), after Alessandro Volta"],["100","the flagship tier"]],role:"The first GPU with tensor cores",tmpl:"pkg",geo:{layout:"mono",die:[28.5,28.6],dieName:"GV100",hbm:ye(4,"HBM2",4,4),inter:"CoWoS-S"},num:{mem:[16,"HBM2"],bw:.9,one:[8,"on a board"],tr:21.1,node:"TSMC 12 nm",pw:300},take:"Tensor cores, units built only for matrix math, arrived here. At 815 mm\xB2, NVIDIA said it couldn\u2019t print a bigger die.",link:"names",drawn:"One 815 mm\xB2 die and four HBM2 stacks, as in NVIDIA\u2019s photos.",src:["nvV100","nvV100toms","nvNames"]},{id:"rubinultra",fam:"nv",ghost:!0,when:"Due in 2027.",name:"Rubin Ultra",maker:"NVIDIA",year:2027,arch:"Rubin Ultra",parts:[["Rubin","still Rubin"],["Ultra","the mid-cycle upgrade, like Blackwell Ultra"]],role:"Four GPU dies in one package, 1 TB of memory",tmpl:"pkg",geo:{layout:"dual",nd:4,die:[24,32],dieName:"Rubin Ultra",hbm:ye(16,"HBM4E",64,16),inter:"CoWoS-L",link:"NV-HBI"},num:{mem:[1024,"HBM4E"],bw:null,one:[144,"a Kyber rack"],tr:null,node:null,pw:null},take:"Kyber racks stand the trays on end like books on a shelf: 144 GPUs, wired through a midplane instead of cables.",link:"ooms",drawn:"NVIDIA showed four compute dies and 1 TB of HBM4E in March 2026; sixteen 64 GB stacks are inferred. Reports since say it may shrink to two dies.",src:["roadmapToms","roadmapHPC","kyberDecoder"]},{id:"feynman",fam:"nv",ghost:!0,when:"Due in 2028.",name:"Feynman",maker:"NVIDIA",year:2028,arch:"Feynman",parts:[["Feynman","after physicist Richard Feynman"]],role:"Dies stacked in 3D, with custom memory",tmpl:"pkg",geo:{layout:"amd3d",base:[2,1],die:[24,32],baseName:"Base dies",baseTag:"base",baseDetail:"What sits underneath hasn\u2019t been described",top:{name:"Stacked compute dies",per:[1,1],tag:"Feynman"},hbm:ye(8,"Custom HBM",null,16),inter:"CoWoS-L"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"NVIDIA\u2019s first GPU to stack dies on top of each other, as AMD already does. It comes with a new CPU, Rosa.",link:"heat",drawn:"Only the 3D stacking and custom HBM are announced; the layout is a placeholder.",src:["roadmapToms","feynmanTT"]},{id:"mi250x",fam:"amd",name:"MI250X",maker:"AMD",year:2021,arch:"CDNA 2",parts:[["MI","AMD Instinct"],["250","the MI200 family\u2019s top part"],["X","the full chip"]],role:"Two GPUs in one package, inside the first exascale computer",tmpl:"pkg",geo:{layout:"dual",die:[24,30.5],dieName:"GCD",hbm:ye(8,"HBM2e",16,8),inter:"EFB bridges",link:"Infinity Fabric"},num:{mem:[128,"HBM2e"],bw:3.2,one:[4,"a Frontier node"],tr:58.2,node:"TSMC 6 nm",pw:560},take:"Software sees two GPUs, not one: the dies share a package, but each keeps its own 64 GB.",link:"cuda",drawn:"Die sizes are approximate.",src:["mi250x","mi250xHC"]},{id:"mi300x",fam:"amd",name:"MI300X",maker:"AMD",year:2023,arch:"CDNA 3",parts:[["MI","AMD Instinct"],["300","the MI300 family"],["X","the GPU-only version"]],role:"Twelve chiplets stacked in 3D, 192 GB",tmpl:"pkg",geo:{layout:"amd3d",base:[2,2],die:[14,21],baseName:"I/O dies",baseNode:"6 nm",baseTag:"IOD",baseDetail:"The memory controllers and 256 MB of Infinity Cache, split across four dies",top:{name:"XCD compute chiplets",node:"5 nm",per:[1,2],tag:"XCD"},hbm:ye(8,"HBM3",24,12),inter:"CoWoS-S"},num:{mem:[192,"HBM3"],bw:5.3,one:[8,"on a board"],tr:153,node:"TSMC 5 nm + 6 nm",pw:750},take:"Eight GPU chiplets bonded on top of four I/O dies. At launch it was the biggest chip AMD had ever made.",link:"heat",drawn:"Chiplet counts are AMD\u2019s; die sizes are approximate.",src:["mi300x","mi300xToms"]},{id:"mi325x",fam:"amd",name:"MI325X",maker:"AMD",year:2024,arch:"CDNA 3",parts:[["MI","AMD Instinct"],["325","the MI300 refresh"],["X","the GPU-only version"]],role:"MI300X\u2019s chiplets with faster HBM3E",tmpl:"pkg",geo:{layout:"amd3d",base:[2,2],die:[14,21],baseName:"I/O dies",baseNode:"6 nm",baseTag:"IOD",baseDetail:"The memory controllers and 256 MB of Infinity Cache, split across four dies",top:{name:"XCD compute chiplets",node:"5 nm",per:[1,2],tag:"XCD"},hbm:ye(8,"HBM3E",32,12),inter:"CoWoS-S"},num:{mem:[256,"HBM3E"],bw:6,one:[8,"on a board"],tr:153,node:"TSMC 5 nm + 6 nm",pw:1e3},take:"The same chiplets as MI300X with newer memory. AMD first promised 288 GB, then shipped 256.",link:"memory",drawn:"256 GB across eight stacks is published; the layer count is inferred.",src:["mi325x","mi325xReg"]},{id:"mi355x",fam:"amd",name:"MI355X",maker:"AMD",year:2025,arch:"CDNA 4",parts:[["MI","AMD Instinct"],["355","the top MI350 part"],["X","the GPU-only version"]],role:"3 nm compute chiplets, 288 GB, liquid-cooled",tmpl:"pkg",geo:{layout:"amd3d",base:[1,2],die:[28,21],baseName:"I/O dies",baseNode:"6 nm",baseTag:"IOD",baseDetail:"Two larger I/O dies replace MI300\u2019s four",top:{name:"XCD compute chiplets",node:"3 nm",per:[2,2],tag:"XCD"},hbm:ye(8,"HBM3E",36,12),inter:"CoWoS-S"},num:{mem:[288,"HBM3E"],bw:8,one:[8,"on a board"],tr:185,node:"TSMC 3 nm + 6 nm",pw:1400},take:"Four I/O dies became two, and the eight compute chiplets moved to 3 nm. At 1,400 W it needs liquid cooling.",link:"heat",drawn:"Die sizes are approximate.",src:["mi355x","cdna4"]},{id:"mi500",fam:"amd",ghost:!0,when:"Due in 2027.",name:"MI500",maker:"AMD",year:2027,arch:"next CDNA",parts:[["MI","AMD Instinct"],["500","the generation after MI400"]],role:"The GPU in Helios 500 racks, with Verano CPUs",tmpl:"pkg",geo:{layout:"mi455",die:[28,31],dieName:"base die",baseNode:null,top:{name:"Compute chiplets",node:null,per:[2,2],tag:"XCD"},hbm:ye(12,"HBM",null,12,{big:!0}),inter:"CoWoS-L"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"AMD has promised a new Helios rack every year. MI500 is 2027\u2019s, and Helios 600 comes after it.",link:"ooms",drawn:"Nothing about the package is public; it\u2019s drawn as MI455X.",src:["mi500HPC","advAI26"]},{id:"gaudi2",fam:"intel",name:"Gaudi 2",maker:"Intel \xB7 Habana Labs",year:2022,arch:"Gaudi",parts:[["Gaudi","Habana Labs\u2019 chip line; Intel bought Habana in 2019"],["2","the second generation"]],role:"An AI chip with its Ethernet built in",tmpl:"pkg",geo:{layout:"mono",die:[27,31],dieName:"Gaudi 2",hbm:ye(6,"HBM2E",16,8),inter:"CoWoS-S",sram:48},num:{mem:[96,"HBM2E"],bw:2.45,one:[8,"a server"],tr:null,node:"TSMC 7 nm",pw:600},take:"No separate switch chips: each Gaudi carries its own Ethernet ports and talks straight to the others.",link:"cuda",drawn:"Die size isn\u2019t published; it\u2019s drawn from the memory configuration.",src:["gaudiAT","gaudi3Toms"]},{id:"gaudi3",fam:"intel",name:"Gaudi 3",maker:"Intel",year:2024,arch:"Gaudi",parts:[["Gaudi","Habana Labs\u2019 chip line"],["3","the third generation"]],role:"Two dies, eight memory stacks, still on HBM2E",tmpl:"pkg",geo:{layout:"dual",die:[22,30],dieName:"Gaudi 3 die",hbm:ye(8,"HBM2E",16,8),inter:"CoWoS",link:"a die-to-die bridge",sram:96},num:{mem:[128,"HBM2E"],bw:3.7,one:[8,"a server"],tr:null,node:"TSMC 5 nm",pw:900},take:"Two dies, like Blackwell, but on older HBM2E, where 16 GB is the biggest stack you can buy.",link:"cuda",drawn:"Die sizes are approximate.",src:["gaudiAT","gaudi3Toms"]},{id:"crescent",fam:"intel",name:"Crescent Island",maker:"Intel",year:2026,yearTxt:"2026, sampling",arch:"Xe3P",parts:[["Crescent Island","a code name; the product name isn\u2019t out yet"]],role:"An inference GPU on cheaper memory, cooled by air",tmpl:"card",geo:{board:[267,111],die:[24,24],dieName:"Xe3P",word:"GPU",kind:"gpu",dieLink:"memory",mem:{n:16,label:"LPDDR5X, 160 to 480 GB depending on the version",size:[13,11]},cooler:"shroud"},num:{mem:[480,"LPDDR5X, largest version"],bw:null,one:null,tr:null,node:null,pw:350},take:"No HBM: LPDDR5X gives up speed for capacity and cost, so the card can run on air at 350 W.",link:"memory",drawn:"Intel hasn\u2019t shown the board; the die and memory layout are drawn generic.",src:["crescentToms","crescentIntel","crescentTS"]},{id:"jaguar",fam:"intel",ghost:!0,when:"Expected 2027.",name:"Jaguar Shores",maker:"Intel",year:2027,arch:"rack scale",parts:[["Jaguar Shores","a code name"]],role:"Intel\u2019s rack-scale AI system",tmpl:"pkg",geo:{layout:"mono",die:[28,30],dieName:"Compute",hbm:ye(8,"HBM",null,12),inter:"2.5D"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"Intel\u2019s answer to NVIDIA\u2019s rack-sized machines. Its predecessor, Falcon Shores, was cancelled before it shipped.",link:"ooms",drawn:"Nothing about the chip is public; it\u2019s drawn as a generic accelerator.",src:["intelRoadmap"]},{id:"qai100",fam:"qcom",name:"Cloud AI 100",maker:"Qualcomm",year:2021,arch:"Cloud AI",parts:[["Cloud AI","Qualcomm\u2019s data center line"],["100","the first generation"]],role:"Inference on a 75 W card",tmpl:"card",geo:{board:[169.5,68.9],low:!0,die:[20,20],dieName:"AI 100",mem:{n:4,label:"LPDDR4X, 32 GB in all"},cooler:"fins",sram:144},num:{mem:[32,"LPDDR4X"],bw:.137,one:null,tr:null,node:"TSMC 7 nm",pw:75},take:"Sixteen AI cores share 144 MB of SRAM, and the whole card draws 75 W, about a tenth of an H100.",link:"asic",drawn:"The die and memory chips are drawn generic; the card is the half-height size Qualcomm lists.",src:["qai100","qai100AT"]},{id:"ai200",fam:"qcom",name:"AI200",sub:"Dragonfly",maker:"Qualcomm",year:2026,arch:"Hexagon NPU",parts:[["AI200","Qualcomm\u2019s first rack-scale inference chip"]],role:"768 GB of memory on one card",tmpl:"card",geo:{board:[267,111],die:[26,26],dieName:"AI200",mem:{n:24,title:"LPDDR packages",label:"768 GB per card",size:[12,12]},cooler:"plate",boardDetail:"Cards talk over PCIe inside the rack and Ethernet between racks"},num:{mem:[768,"LPDDR"],bw:null,one:null,tr:null,node:null,pw:null,rack:"about 160 kW a rack"},take:"Nearly 3\xD7 a Rubin GPU\u2019s memory, on cheaper LPDDR instead of HBM: built for big models at low cost, not raw speed.",link:"memory",drawn:"Qualcomm hasn\u2019t shown the chip; the card and memory layout are drawn generic.",src:["qcomAI200","qcomDC","qcomToms"]},{id:"ai250",fam:"qcom",ghost:!0,when:"Due in 2027.",name:"AI250",maker:"Qualcomm",year:2027,arch:"Hexagon NPU",parts:[["AI250","the second generation"]],role:"Compute moved next to the memory",tmpl:"card",geo:{board:[267,111],die:[26,26],dieName:"AI250",mem:{n:24,title:"Memory with compute beside it",label:"Near-memory computing",size:[12,12]},cooler:"plate"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"Instead of hauling data to the chip, AI250 computes beside the memory. Qualcomm claims over 10\xD7 AI200\u2019s effective bandwidth.",link:"memory",drawn:"Nothing about the board is public; it\u2019s drawn as AI200.",src:["qcomAI200","qcomDC"]},{id:"tpu1",fam:"tpu",name:"TPU v1",maker:"Google",year:2015,arch:"TPU",parts:[["TPU","Tensor Processing Unit: Google\u2019s own AI chip"],["v1","the first generation"]],role:"Ran models inside Google only. No training",tmpl:"card",geo:{board:[150,70],die:[18.2,18.2],dieName:"TPU v1",mem:{n:8,label:"DDR3, 8 GB in all"},cooler:"fins",sata:!0},num:{mem:[8,"DDR3"],bw:.034,one:[1,"one chip"],tr:null,node:"28 nm",pw:75},take:"A 256 \xD7 256 grid of multipliers, 65,536 in all, passing numbers along like a heartbeat. Memory, at 34 GB/s, held it back.",link:"asic",drawn:"The card is drawn generic; the paper gives the die at under 331 mm\xB2.",src:["tpu1","tpuWiki"]},{id:"tpu2",fam:"tpu",name:"TPU v2",maker:"Google",year:2017,arch:"TPU",parts:[["TPU","Tensor Processing Unit"],["v2","the second generation"]],role:"Added training and the bfloat16 number format",tmpl:"pkg",geo:{layout:"mono",die:[22,22],dieName:"TPU v2",hbm:ye(2,"HBM",8,4),inter:"2.5D interposer"},num:{mem:[16,"HBM"],bw:.6,one:[256,"a pod"],tr:null,node:"16 nm",pw:null},take:"The first TPU with stacked memory beside the chip, and the first that could train.",link:"asic",drawn:"Die size not published; drawn from the memory configuration.",src:["tpuWiki"]},{id:"tpu4",fam:"tpu",name:"TPU v4",maker:"Google",year:2021,arch:"TPU",parts:[["TPU","Tensor Processing Unit"],["v4","the fourth generation"]],role:"4,096 chips per pod, wired with optical switches",tmpl:"pkg",geo:{layout:"mono",die:[24,24],dieName:"TPU v4",hbm:ye(4,"HBM2",8,8),inter:"2.5D interposer"},num:{mem:[32,"HBM2"],bw:1.2,one:[4096,"a pod"],tr:null,node:"7 nm",pw:null},take:"The pod became the product: 16\xD7 the v2 pod.",link:"ooms",drawn:"Die size not published; drawn from the memory configuration.",src:["tpuV4","tpuWiki"]},{id:"tpu5p",fam:"tpu",name:"TPU v5p",maker:"Google",year:2023,arch:"TPU",parts:[["TPU","Tensor Processing Unit"],["v5","the fifth generation"],["p","the big-pod version"]],role:"The big-pod fifth generation",tmpl:"pkg",geo:{layout:"mono",die:[26,26],dieName:"TPU v5p",hbm:ye(6,"HBM2e",16,8),inter:"2.5D interposer"},num:{mem:[95,"HBM2e"],bw:2.77,one:[8960,"a pod"],tr:null,node:null,pw:null},take:"95 GB a chip and 8,960 chips a pod, the biggest pod until Ironwood.",link:"ooms",drawn:"Die size not published; drawn from the memory configuration.",src:["tpuV5p"]},{id:"tpu6e",fam:"tpu",name:"Trillium",sub:"TPU v6e",maker:"Google",year:2024,arch:"TPU",parts:[["v6","the sixth generation"],["e","the cost-efficient version"],["Trillium","the first TPU with a name: a flower"]],role:"The first named TPU, built to be cheap",tmpl:"pkg",geo:{layout:"mono",die:[23,24],dieName:"Trillium",hbm:ye(2,"HBM",16,8),inter:"2.5D interposer"},num:{mem:[32,"HBM"],bw:1.64,one:[256,"a pod"],tr:null,node:null,pw:null},take:"Twice v5p\u2019s per-chip compute with a third of its memory: tuned for cheap serving, in small pods.",link:"asic",drawn:"Die size not published; drawn from the memory configuration.",src:["tpuV6e"]},{id:"tpu7",fam:"tpu",name:"Ironwood",sub:"TPU7x",maker:"Google",year:2025,arch:"TPU",parts:[["TPU7x","the seventh generation"],["Ironwood","named for a tree"]],role:"Two chiplets, 192 GB, pods of 9,216",tmpl:"pkg",geo:{layout:"dual",die:[22,27],dieName:"TensorCore chiplet",hbm:ye(8,"HBM3e",24,8),inter:"2.5D interposer",link:"die-to-die"},num:{mem:[192,"HBM3e"],bw:7.37,one:[9216,"a pod"],tr:null,node:null,pw:null},take:"Each chiplet is its own TPU with 96 GB; software sees two devices per chip.",link:"ooms",drawn:"Two chiplets and 192 GB are published; die sizes are approximate.",src:["tpu7"]},{id:"tpu8t",fam:"tpu",name:"TPU 8t",sub:"Sunfish",maker:"Google",year:2026,arch:"TPU",parts:[["TPU","Tensor Processing Unit"],["8","the eighth generation, split in two"],["t","training"]],role:"Built to train frontier models, 9,600 to a superpod",tmpl:"pkg",geo:{layout:"mono",die:[27,30],dieName:"TPU 8t",hbm:ye(6,"HBM3e",36,12),inter:"2.5D interposer",sram:128},num:{mem:[216,"HBM3e"],bw:6.53,one:[9600,"a superpod"],tr:null,node:"TSMC N3 family",pw:null},take:"Training is compute-bound, so 8t gets more compute and less memory than its inference twin.",link:"asic",drawn:"216 GB of HBM3e is published; six 36 GB stacks and the die size are inferred.",src:["tpu8","tpu8Tom"]},{id:"tpu8i",fam:"tpu",name:"TPU 8i",sub:"Zebrafish",maker:"Google",year:2026,arch:"TPU",parts:[["TPU","Tensor Processing Unit"],["8","the eighth generation, split in two"],["i","inference"]],role:"Built to serve models and agents",tmpl:"pkg",geo:{layout:"mono",die:[30,30],dieName:"TPU 8i",hbm:ye(8,"HBM3e",36,12),inter:"2.5D interposer",sram:384},num:{mem:[288,"HBM3e"],bw:8.6,one:[1152,"a pod"],tr:null,node:"TSMC N3 family",pw:null},take:"384 MB of SRAM on the die, 3\xD7 Ironwood, so more of a reasoning model\u2019s working memory stays on the chip.",link:"asic",drawn:"288 GB of HBM3e is published; eight 36 GB stacks and the die size are inferred.",src:["tpu8","tpu8Tom"]},{id:"tpu3",fam:"tpu",name:"TPU v3",maker:"Google",year:2018,arch:"TPU",parts:[["TPU","Tensor Processing Unit"],["v3","the third generation"]],role:"The first TPU cooled by liquid",tmpl:"pkg",geo:{layout:"mono",die:[24,24],dieName:"TPU v3",hbm:ye(4,"HBM2",8,8),inter:"2.5D interposer"},num:{mem:[32,"HBM2"],bw:.9,one:[1024,"a pod"],tr:null,node:null,pw:262},take:"More than twice v2\u2019s compute ran hot enough that Google piped water to every chip.",link:"heat",drawn:"Die size isn\u2019t published; four 8 GB stacks are inferred from the 32 GB.",src:["tpuV3","tpuWiki"]},{id:"tpu5e",fam:"tpu",name:"TPU v5e",maker:"Google",year:2023,arch:"TPU",parts:[["TPU","Tensor Processing Unit"],["v5","the fifth generation"],["e","the cost-efficient version"]],role:"The low-cost TPU for serving",tmpl:"pkg",geo:{layout:"mono",die:[20,21],dieName:"TPU v5e",hbm:ye(2,"HBM2e",8,8),inter:"2.5D interposer"},num:{mem:[16,"HBM2e"],bw:.819,one:[256,"a pod"],tr:null,node:null,pw:null},take:"One TensorCore and 16 GB, in pods of 256: built for cost, while v5p, its sibling, was built for size.",link:"asic",drawn:"Die size isn\u2019t published; two 8 GB stacks are inferred from the 16 GB at 819 GB/s.",src:["tpuV5e"]},{id:"inf1",fam:"aws",name:"Inferentia",maker:"AWS",year:2019,arch:"Annapurna Labs",parts:[["Inferentia","built for inference: running models, not training them"]],role:"AWS\u2019s first AI chip",tmpl:"card",geo:{board:[168,69],low:!0,die:[20,20],dieName:"Inferentia",mem:{n:4,label:"DDR4, 8 GB in all"},cooler:"fins"},num:{mem:[8,"DDR4"],bw:null,one:[16,"an Inf1 server"],tr:null,node:null,pw:null},take:"Four NeuronCores and ordinary DDR4 memory: the start of the Annapurna Labs line that became Trainium.",link:"asic",drawn:"AWS never published the die or board; both are drawn generic.",src:["inf","awsNP"]},{id:"trn1",fam:"aws",name:"Trainium",maker:"AWS",year:2022,arch:"Annapurna Labs",parts:[["Train","built for training"],["ium","an element-style suffix"]],role:"AWS\u2019s first training chip",tmpl:"pkg",geo:{layout:"mono",die:[22,24],dieName:"NeuronCore-v2",hbm:ye(2,"HBM2e",16,8),inter:"CoWoS"},num:{mem:[32,"HBM2e"],bw:.82,one:[16,"a Trn1 server"],tr:null,node:null,pw:null},take:"Nearly the same chip as Inferentia2, with twice the chip-to-chip links so 16 can train together.",link:"asic",drawn:"Die size isn\u2019t published; two 16 GB stacks are inferred from the 32 GB at 820 GB/s.",src:["awsNP","trn2SA"]},{id:"inf2",fam:"aws",name:"Inferentia2",maker:"AWS",year:2023,arch:"Annapurna Labs",parts:[["Inferentia","built for inference"],["2","the second generation"]],role:"Trainium\u2019s twin, tuned for serving",tmpl:"pkg",geo:{layout:"mono",die:[22,24],dieName:"NeuronCore-v2",hbm:ye(2,"HBM2e",16,8),inter:"CoWoS"},num:{mem:[32,"HBM2e"],bw:.82,one:[12,"an Inf2 server"],tr:null,node:null,pw:null},take:"4\xD7 the memory and 10\xD7 the bandwidth of the first Inferentia, by moving from DDR4 to stacked HBM.",link:"memory",drawn:"Die size isn\u2019t published; two 16 GB stacks are inferred from the 32 GB at 820 GB/s.",src:["inf2Doc","inf","trn2SA"]},{id:"trn4",fam:"aws",ghost:!0,when:"Expected 2027.",name:"Trainium4",maker:"AWS",year:2027,arch:"Annapurna Labs",parts:[["Train","built for training"],["ium","an element-style suffix"],["4","the fourth generation"]],role:"Trainium that speaks NVIDIA\u2019s NVLink",tmpl:"pkg",geo:{layout:"dual",die:[24,28],dieName:"Trainium4 die",hbm:ye(8,"HBM4",36,12),inter:"CoWoS"},num:{mem:[288,"HBM4, from AWS\u2019s 2\xD7"],bw:19.6,one:null,tr:null,node:null,pw:null},take:"Built to plug into NVIDIA\u2019s NVLink Fusion, so Trainium4, Graviton CPUs and NVIDIA GPUs can share one rack.",link:"ooms",drawn:"Eight HBM4 stacks, 2\xD7 Trainium3\u2019s capacity and 4\xD7 its bandwidth are reported; the numbers here are worked out from those.",src:["trn4Reg","trn4SA","trn3"]},{id:"maia100",fam:"msft",name:"Maia 100",sub:"Athena",maker:"Microsoft",year:2023,arch:"Azure",parts:[["Maia","Microsoft\u2019s accelerator line"],["100","the first generation"]],role:"Microsoft\u2019s first AI chip, near the reticle limit",tmpl:"pkg",geo:{layout:"mono",die:[28.6,28.7],dieName:"Maia 100",hbm:ye(4,"HBM2E",16,8),inter:"CoWoS-S",sram:500},num:{mem:[64,"HBM2E"],bw:1.8,one:[4,"a server"],tr:105,node:"TSMC 5 nm",pw:700},take:"Twelve 400 Gb Ethernet ports on the chip itself. In service it runs at 500 W, below its 700 W design limit.",link:"asic",drawn:"One die and four HBM2E stacks, as Microsoft showed at Hot Chips 2024; the die is drawn at about 820 mm\xB2.",src:["maia100HC","maia100TPU","maiaNP"]},{id:"maia300",fam:"msft",ghost:!0,when:"Rolling out in 2027.",name:"Maia 300",sub:"Clea",maker:"Microsoft",year:2027,arch:"Azure",parts:[["Maia","Microsoft\u2019s accelerator line"],["300","the third generation"]],role:"2 nm chiplets and 288 GB of HBM4, 96 to a rack",tmpl:"pkg",geo:{layout:"hub",die:[26,30],dieName:"compute die",hbm:ye(8,"HBM4",36,12),inter:"2.5D interposer",extraTitle:"I/O dies \xD72 and memory dies \xD74",extraDetail:"Compute, memory control and I/O are now separate chiplets, seven in all"},num:{mem:[288,"HBM4"],bw:18,one:[96,"a rack"],tr:null,node:"TSMC N2P",pw:null,rack:"about 167 kW a rack"},take:"2.5\xD7 Maia 200\u2019s memory bandwidth, so long conversations and agent runs stay fast.",link:"memory",drawn:"Microsoft lists one compute die in the middle, two I/O dies, four memory dies and eight HBM4 stacks. Where the I/O and memory dies sit, and which stacks each serves, is my guess.",src:["maia300","maia300SR","maia300NP"]},{id:"mtia1",fam:"meta",name:"MTIA v1",maker:"Meta",year:2023,arch:"Meta",parts:[["MTIA","Meta Training and Inference Accelerator"],["v1","the first generation, inference only"]],role:"A 25 W chip for ranking ads and posts",tmpl:"card",geo:{board:[110,46],low:!0,module:!0,boardTitle:"Accelerator board",die:[19.3,19.1],dieName:"MTIA v1",mem:{n:4,label:"LPDDR5, 64 GB, up to 128 GB"},cooler:"fins",sram:128},num:{mem:[64,"LPDDR5"],bw:.176,one:null,tr:null,node:"TSMC 7 nm",pw:25},take:"Built for the recommendation models that pick what you see, not chatbots: 64 small cores sharing 128 MB of SRAM.",link:"asic",drawn:"The die is to scale; the board is drawn generic.",src:["mtia1","mtiaReg"]},{id:"mtia2",fam:"meta",name:"MTIA v2",maker:"Meta",year:2024,arch:"Meta",parts:[["MTIA","Meta Training and Inference Accelerator"],["v2","the second generation"]],role:"Two 90 W chips to a board, 72 to a rack",tmpl:"card",geo:{board:[150,70],module:!0,boardTitle:"Accelerator board",boardDetail:"Two chips per board, cooled by air",dies:2,die:[25.6,16.4],dieName:"MTIA v2",mem:{n:8,label:"LPDDR5, 128 GB per chip"},cooler:"fins",sram:256,gx:0},num:{mem:[128,"LPDDR5"],bw:.205,one:[72,"a rack"],tr:null,node:"TSMC 5 nm",pw:90},take:"Cheap LPDDR5 instead of HBM: about ten times the memory per watt of an Intel Gaudi 3.",link:"memory",drawn:"The die is to scale; the board is drawn generic.",src:["mtia2","mtiaReg","mtiaSTH"]},{id:"mtia300",fam:"meta",name:"MTIA 300",maker:"Meta",year:2026,arch:"Meta + Broadcom",parts:[["MTIA","Meta Training and Inference Accelerator"],["300","the first of four generations in two years"]],role:"Trains the recommendation models",tmpl:"pkg",geo:{layout:"mono",die:[24,26],dieName:"compute chiplet",hbm:ye(4,"HBM",null,12),inter:"2.5D interposer",extra:[["network",14,7,0,18],["network",14,7,0,-18]],extraTitle:"Network chiplets \xD72",extraDetail:"Links to the other chips, 200 GB/s out to the network"},num:{mem:null,bw:6.1,one:null,tr:null,node:null,pw:null},take:"One compute chiplet and two network chiplets. Meta now ships MTIA to train models, not just run them.",link:"asic",drawn:"One compute and two network chiplets are published; bandwidth is worked out from MTIA 400\u2019s 51% gain; the stack count is inferred.",src:["mtia","mtiaBB"]},{id:"mtia450",fam:"meta",ghost:!0,when:"Mass rollout early 2027.",name:"MTIA 450",sub:"Arke",maker:"Meta",year:2027,arch:"Meta + Broadcom",parts:[["MTIA","Meta Training and Inference Accelerator"],["450","the third of four"]],role:"Twice MTIA 400\u2019s memory bandwidth",tmpl:"pkg",geo:{layout:"mtia",die:[19,24],dieName:"compute chiplet",hbm:ye(4,"HBM",null,12,{big:!0}),inter:"2.5D interposer"},num:{mem:null,bw:18.4,one:[72,"a rack"],tr:null,node:null,pw:null},take:"Made for serving generative models first, then everything else: a reversal of how Meta built the first MTIAs.",link:"memory",drawn:"Bandwidth is MTIA 400\u2019s doubled, as Meta describes; the layout is drawn as MTIA 400.",src:["mtia","mtiaBB"]},{id:"mtia500",fam:"meta",ghost:!0,when:"Mass rollout in 2027.",name:"MTIA 500",sub:"Astrid",maker:"Meta",year:2027,arch:"Meta + Broadcom",parts:[["MTIA","Meta Training and Inference Accelerator"],["500","the fourth of four"]],role:"Four smaller compute chiplets in a 2\xD72 grid",tmpl:"pkg",geo:{layout:"grid",grid:[2,2],die:[13,14],dieName:"compute chiplet",hbm:ye(4,"HBM",null,12,{big:!0}),inter:"2.5D interposer",extra:[["network",12,6,-8,21],["network",12,6,8,21],["SoC",10,6,0,-21]],extraTitle:"Network and SoC chiplets",extraDetail:"Two network chiplets, plus one for PCIe and the scale-out NICs"},num:{mem:null,bw:27.6,one:[72,"a rack"],tr:null,node:null,pw:null},take:"Up to 80% more memory than MTIA 450 and half again its bandwidth. Meta says it can ship a chip every six months.",link:"asic",drawn:"Meta describes 2\xD72 compute chiplets, HBM, two network chiplets and one SoC chiplet; bandwidth is worked out from its 50% gain. The stack count and sizes are approximate.",src:["mtia","mtiaBB"]},{id:"jalapeno2",fam:"oai",ghost:!0,when:"Reportedly due in 2028.",name:"Second generation",maker:"OpenAI + Broadcom",year:2028,yearTxt:"2028?",arch:"OpenAI",parts:[["Second generation","unnamed: the next rung after Jalape\xF1o"]],role:"The next chip in OpenAI\u2019s multi-generation plan",tmpl:"pkg",geo:{layout:"mono",die:[26,33],dieName:"Compute",hbm:ye(6,"HBM",null,12),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"OpenAI calls Jalape\xF1o the first of a family. Nothing about the second has been shown.",link:"asic",drawn:"Nothing is public; it\u2019s drawn as Jalape\xF1o.",src:["jalHH","jalapeno"]},{id:"dojo",fam:"tsla",name:"Dojo D1",maker:"Tesla",year:2021,arch:"Dojo",parts:[["Dojo","Tesla\u2019s training supercomputer"],["D1","its first chip"]],role:"Twenty-five chips fused into one training tile",tmpl:"tile",geo:{grid:5,die:[25.4,25.4],dieName:"D1",sram:440,carrier:"Fan-out wafer carrier",carrierDetail:"25 dies on one reconstituted wafer, wired edge to edge at full speed"},num:{mem:[.44,"SRAM on each D1"],bw:null,one:[25,"a training tile"],tr:50,node:"TSMC 7 nm",pw:15e3},take:"The unit of scale wasn\u2019t the chip but the tile: 25 D1s drawing 15 kW. Tesla halted Dojo in 2025, then restarted it.",link:"backend",drawn:"25 D1 dies in a 5 \xD7 5 grid, as Tesla showed the training tile; the parts around them are simplified.",src:["dojoHPC","dojoSA","dojoWiki","dojo3Toms"]},{id:"ai5",fam:"tsla",name:"AI5",maker:"Tesla",year:2026,yearTxt:"2026, taped out",arch:"Tesla",parts:[["AI","Tesla\u2019s in-house chip line"],["5","the fifth generation"]],role:"One chip for cars, robots and data centers",tmpl:"card",geo:{board:[150,100],module:!0,die:[24,26],dieName:"AI5",mem:{n:8,label:"144 GB reported"},cooler:"plate"},num:{mem:[144,"reported"],bw:null,one:null,tr:null,node:"TSMC and Samsung",pw:null},take:"Meant for Optimus robots and Tesla\u2019s own clusters as well as cars. Musk claims 40\xD7 AI4 by some measures.",link:"asic",drawn:"Tesla has shown the chip but not its board; the module is drawn generic.",src:["ai5Wcc","ai5Toms","ai5TR"]},{id:"ai6",fam:"tsla",ghost:!0,when:"In design.",name:"AI6",maker:"Tesla",year:2027,yearTxt:"next",arch:"Tesla",parts:[["AI","Tesla\u2019s in-house chip line"],["6","the sixth generation"]],role:"The chip after AI5",tmpl:"card",geo:{board:[150,100],module:!0,die:[24,26],dieName:"AI6",mem:{n:8,label:"Not disclosed"},cooler:"plate"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"Named by Musk alongside Dojo 3 as in the works. Nothing about it has been shown.",link:"asic",drawn:"Nothing is public; it\u2019s drawn as AI5.",src:["ai5Wcc","dojo3TPU"]},{id:"dojo3",fam:"tsla",ghost:!0,when:"Restarted in January 2026.",name:"Dojo 3",maker:"Tesla",year:2027,yearTxt:"next",arch:"Dojo",parts:[["Dojo","Tesla\u2019s training supercomputer"],["3","the third design"]],role:"Tesla\u2019s training supercomputer, revived",tmpl:"tile",geo:{grid:5,die:[25.4,25.4],dieName:"Dojo 3",carrier:"Wafer-scale carrier",carrierDetail:"Reportedly packaged with Intel\u2019s help"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"Musk says it will be Tesla\u2019s first supercomputer built entirely from its own chips, with no NVIDIA parts.",link:"backend",drawn:"Nothing about the package is public; it\u2019s drawn as the D1 tile.",src:["dojo3Toms","dojo3TPU"]},{id:"baltra",fam:"oven",ghost:!0,when:"Reported, not announced.",name:"Baltra",maker:"Apple + Broadcom",year:2026,yearTxt:"reported",arch:"Apple",parts:[["Baltra","a reported code name"]],role:"Apple\u2019s server chip for Apple Intelligence",tmpl:"pkg",geo:{layout:"mono",die:[26,30],dieName:"Compute",hbm:ye(6,"HBM",null,12),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:"TSMC N3P, reportedly",pw:null},take:"Reportedly designed with Broadcom for the Siri and Apple Intelligence requests that phones hand off to the cloud.",link:"asic",drawn:"Apple hasn\u2019t confirmed the chip; it\u2019s drawn as a generic accelerator.",src:["baltraToms","baltraTR","bcmTT"]},{id:"xai",fam:"oven",ghost:!0,when:"Reported, not announced.",name:"xAI\u2019s chip",maker:"xAI + Broadcom",year:2027,yearTxt:"reported",arch:"xAI",parts:[["xAI\u2019s chip","no name yet"]],role:"Grok\u2019s own silicon, in Broadcom\u2019s queue",tmpl:"pkg",geo:{layout:"mono",die:[26,30],dieName:"Compute",hbm:ye(6,"HBM",null,12),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"Reported among Broadcom\u2019s next custom-chip customers, alongside Apple and ByteDance.",link:"asic",drawn:"Nothing is public; it\u2019s drawn as a generic accelerator.",src:["bcmTT"]},{id:"bytedance",fam:"oven",ghost:!0,when:"Reported, not announced.",name:"ByteDance\u2019s chip",maker:"ByteDance + Broadcom",year:2027,yearTxt:"reported",arch:"ByteDance",parts:[["ByteDance\u2019s chip","no name yet"]],role:"TikTok\u2019s owner, designing its own",tmpl:"pkg",geo:{layout:"mono",die:[26,30],dieName:"Compute",hbm:ye(6,"HBM",null,12),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"Named among Broadcom\u2019s custom-chip customers, while at home it\u2019s the biggest buyer of Cambricon\u2019s chips.",link:"asic",drawn:"Nothing is public; it\u2019s drawn as a generic accelerator.",src:["asicToms","bcmTT","cambQ1"]},{id:"wse1",fam:"cbrs",name:"WSE-1",maker:"Cerebras",year:2019,arch:"Wafer scale",parts:[["WSE","Wafer Scale Engine: the whole wafer is the chip"],["1","the first"]],role:"The first chip made from a whole wafer",tmpl:"wafer",geo:{side:215,grid:[12,7],cores:4e5,plate:"Water cools the whole wafer; a CS-1 system is a 15U box drawing about 20 kW"},num:{mem:[18,"SRAM on the wafer"],bw:9e3,one:[1,"one wafer"],tr:1200,node:"TSMC 16 nm",pw:null},take:"1.2 trillion transistors when the biggest GPU had 21 billion. Wires cross the gaps between dies, so 84 act as one.",link:"asic",drawn:"84 dies stitched across one wafer, as Cerebras shows it; the plate behind it is simplified.",src:["wse1","wseGens","wse2AT"]},{id:"wse2",fam:"cbrs",name:"WSE-2",maker:"Cerebras",year:2021,arch:"Wafer scale",parts:[["WSE","Wafer Scale Engine"],["2","the second generation"]],role:"Same wafer, twice the transistors",tmpl:"wafer",geo:{side:215,grid:[12,7],cores:85e4,plate:"Water cools the whole wafer from above, inside a CS-2"},num:{mem:[40,"SRAM on the wafer"],bw:2e4,one:[1,"one wafer"],tr:2600,node:"TSMC 7 nm",pw:null},take:"The same 46,225 mm\xB2 on a newer process: more than twice the cores and SRAM.",link:"asic",drawn:"84 dies stitched across one wafer, as Cerebras shows it; the plate behind it is simplified.",src:["wseGens","wse2AT"]},{id:"wse3",fam:"cbrs",name:"WSE-3",maker:"Cerebras",year:2024,arch:"Wafer scale",parts:[["WSE","Wafer Scale Engine"],["3","the third generation"]],role:"4 trillion transistors on one wafer",tmpl:"wafer",geo:{side:215,grid:[12,7],cores:9e5,plate:"Water cools the whole wafer from above, inside a CS-3"},num:{mem:[44,"SRAM on the wafer"],bw:21e3,one:[1,"one wafer"],tr:4e3,node:"TSMC 5 nm",pw:null},take:"Twice WSE-2\u2019s performance, but only 10% more SRAM: the memory on the wafer grows slower than the compute.",link:"memory",drawn:"84 dies stitched across one wafer, as Cerebras shows it; the plate behind it is simplified.",src:["wseGens","wse3NP"]},{id:"sn40l",fam:"up",name:"SN40L",maker:"SambaNova",year:2023,arch:"Reconfigurable dataflow",parts:[["SN","SambaNova"],["40","the fourth generation"],["L","for language models"]],role:"Three tiers of memory: SRAM, HBM and DDR",tmpl:"pkg",geo:{layout:"dual",die:[22,26],dieName:"dataflow die",hbm:ye(4,"HBM",16,8),inter:"CoWoS",link:"a die-to-die link",sram:520},num:{mem:[64,"HBM, plus 1.5 TB of DDR"],bw:null,one:[16,"a node"],tr:102,node:"TSMC 5 nm",pw:null},take:"Models wait in 1.5 TB of DDR and load into HBM when called, so one chip can swap between many models.",link:"memory",drawn:"Two dies and 64 GB of HBM are published; four 16 GB stacks are inferred.",src:["sn40l","sn40lArx"]},{id:"sn50",fam:"up",name:"SN50",maker:"SambaNova",year:2026,arch:"Reconfigurable dataflow",parts:[["SN","SambaNova"],["50","the fifth generation"]],role:"Five times SN40L\u2019s compute, cooled by air",tmpl:"pkg",geo:{layout:"dual",die:[24,28],dieName:"dataflow die",hbm:ye(4,"HBM",null,12),inter:"CoWoS"},num:{mem:null,bw:null,one:[16,"a SambaRack"],tr:null,node:null,pw:null,rack:"about 20 kW a rack"},take:"Sixteen to a rack at about 20 kW, low enough to run on air in an ordinary data center.",link:"asic",drawn:"SambaNova hasn\u2019t shown the package; it\u2019s drawn as SN40L.",src:["sn50","sn50HPC"]},{id:"sohu",fam:"up",name:"Sohu",maker:"Etched",year:2026,arch:"Transformer ASIC",parts:[["Sohu","Etched\u2019s only chip"]],role:"A chip that only runs transformers",tmpl:"pkg",geo:{layout:"mono",die:[28,29],dieName:"Sohu",hbm:ye(4,"HBM3E",36,12),inter:"CoWoS"},num:{mem:[144,"HBM3E"],bw:null,one:null,tr:null,node:"TSMC N4P",pw:null},take:"Transformer attention is wired into the silicon, so it can\u2019t run other kinds of model. Etched bets it won\u2019t need to.",link:"asic",drawn:"144 GB of HBM3E is reported; four stacks and the die size are inferred.",src:["etched","etchedTT","etchedSacra"]},{id:"blackhole",fam:"up",name:"Blackhole",maker:"Tenstorrent",year:2025,arch:"Tensix + RISC-V",parts:[["Blackhole","Tenstorrent\u2019s second big chip, after Wormhole"]],role:"RISC-V CPUs and AI cores on one chip, no HBM",tmpl:"card",geo:{board:[267,111],die:[26,26],dieName:"Blackhole",mem:{n:8,label:"GDDR6, 32 GB in all"},cooler:"fins",sram:210},num:{mem:[32,"GDDR6"],bw:.512,one:[32,"a Galaxy server"],tr:null,node:null,pw:300},take:"Sixteen RISC-V CPU cores sit beside 140 AI cores, and Ethernet links the chips, so there\u2019s no NVLink-style switch.",link:"cuda",drawn:"The die size isn\u2019t published; the card is drawn generic.",src:["ttBH","ttGalaxy"]},{id:"corsair",fam:"up",name:"Corsair",maker:"d-Matrix",year:2024,arch:"Digital in-memory compute",parts:[["Corsair","d-Matrix\u2019s first data center card"]],role:"Compute built into the memory",tmpl:"card",geo:{board:[267,111],dies:2,die:[22,22],dieName:"Corsair",mem:{n:8,label:"LPDDR5, up to 256 GB"},cooler:"shroud",sram:2e3},num:{mem:[2,"SRAM, plus 256 GB LPDDR5"],bw:null,one:null,tr:null,node:null,pw:null},take:"Weights stay in SRAM with the math built in beside them, so little data has to travel. The catch: 2 GB per card.",link:"memory",drawn:"Two packages per card follow d-Matrix\u2019s photos; sizes are approximate.",src:["dmxTR","dmxNS"]},{id:"raptor",fam:"up",ghost:!0,when:"First systems due late 2027.",name:"Raptor",maker:"d-Matrix",year:2027,arch:"3D DRAM + SRAM",parts:[["Raptor","d-Matrix\u2019s second chip"]],role:"DRAM stacked straight on top of the compute",tmpl:"pkg",geo:{layout:"amd3d",base:[1,1],die:[26,26],baseName:"SRAM compute die",baseNode:"4 nm",baseTag:"compute",baseDetail:"The compute, with SRAM",top:{name:"DRAM die",per:[1,1],tag:"3D DRAM"},hbm:null,inter:null},num:{mem:[32,"3D DRAM per card"],bw:100,one:[144,"an NVLink rack"],tr:null,node:"TSMC 4 nm",pw:null},take:"Memory bonded on top instead of beside, so data comes up through the whole face of the chip, not just its edges.",link:"memory",drawn:"One DRAM die on one compute die, as d-Matrix describes; sizes are approximate.",src:["raptorNP","raptorSR"]},{id:"asimov",fam:"up",ghost:!0,when:"Production in 2027.",name:"Asimov",maker:"Positron",year:2027,arch:"Positron",parts:[["Asimov","Positron\u2019s first custom chip"]],role:"Up to 2.3 TB of LPDDR5X per chip",tmpl:"card",geo:{board:[200,150],module:!0,die:[26,26],dieName:"Asimov",mem:{n:24,title:"LPDDR5X packages",label:"864 GB to 2.3 TB per chip",size:[12,12]},cooler:"fins"},num:{mem:[2304,"LPDDR5X, largest"],bw:2.76,one:[4,"a Titan server"],tr:null,node:"TSMC N3P",pw:400},take:"Positron\u2019s first system, Atlas, ran on FPGAs. Asimov swaps HBM for cheap LPDDR5X: 6\xD7 the capacity, less raw speed.",link:"memory",drawn:"The board is drawn generic; Positron hasn\u2019t shown it.",src:["asimov","asimovReg","asimovSN","asimovJPR"]},{id:"ascend910",fam:"hw",name:"Ascend 910",maker:"Huawei",year:2019,arch:"Da Vinci",parts:[["Ascend","Huawei\u2019s AI chip line"],["910","the training flagship"]],role:"Huawei\u2019s first training chip, made at TSMC",tmpl:"pkg",geo:{layout:"mono",die:[21,22],dieName:"compute",hbm:ye(4,"HBM2",8,8),inter:"CoWoS",extra:[["Nimbus I/O",16,10.5,0,18],["dummy",10.5,10.5,-14.6,18],["dummy",10.5,10.5,14.6,18]],extraTitle:"Nimbus I/O die and two dummy dies",extraDetail:"The I/O die carries PCIe 4 and Huawei\u2019s chip-to-chip links; the dummies are blank silicon that square off the package"},num:{mem:[32,"HBM2"],bw:null,one:null,tr:null,node:"TSMC 7 nm",pw:350},take:"Made at TSMC in 2019, before US rules cut Huawei off. Every Ascend since has had to work around that.",link:"backend",drawn:"Huawei showed a 456 mm\xB2 compute die, a 168 mm\xB2 I/O die, four HBM2 stacks and two 110 mm\xB2 dummy dies; where the I/O and dummy dies sit is approximate.",src:["cset910","gk910"]},{id:"ascend910b",fam:"hw",name:"Ascend 910B",maker:"Huawei",year:2023,arch:"Da Vinci",parts:[["Ascend","Huawei\u2019s AI chip line"],["910","the training flagship"],["B","the second version"]],role:"The workhorse of China\u2019s AI build-out",tmpl:"pkg",geo:{layout:"mono",die:[21.3,31.2],dieName:"910B",hbm:ye(4,"HBM2e",16,8),inter:"CoWoS"},num:{mem:[64,"HBM2e"],bw:1.6,one:null,tr:null,node:"7 nm",pw:400},take:"Fewer cores switched on than the 910, likely so more chips per wafer pass on scarce 7 nm capacity.",link:"backend",drawn:"Die shots show the compute die; whether it keeps the 910\u2019s I/O and dummy dies isn\u2019t public, so only the compute die and four stacks are drawn.",src:["cset910","ascend910B"]},{id:"ascend910c",fam:"hw",name:"Ascend 910C",maker:"Huawei",year:2025,arch:"Da Vinci",parts:[["Ascend","Huawei\u2019s AI chip line"],["910","the training flagship"],["C","two 910B dies in one package"]],role:"Two dies, eight stacks, 384 to a CloudMatrix",tmpl:"pkg",geo:{layout:"dual",die:[21.3,31.2],dieName:"910 die",hbm:ye(8,"HBM2e",16,8),inter:"CoWoS"},num:{mem:[128,"HBM2e"],bw:3.2,one:[384,"a CloudMatrix"],tr:53,node:"7 nm",pw:null},take:"Each chip is a third of a Blackwell, so Huawei wires five times as many together. Teardowns found TSMC-made dies inside.",link:"ooms",drawn:"Two 910B-class dies and eight HBM2e stacks, as teardowns describe; sizes are approximate.",src:["cm384","cm384SA","gk910"]},{id:"ascend950dt",fam:"hw",name:"Ascend 950DT",maker:"Huawei",year:2026,arch:"Ascend",parts:[["Ascend","Huawei\u2019s AI chip line"],["950","the 2026 generation"],["DT","decode and training"]],role:"The 950 die with faster memory, 8,192 to a SuperPoD",tmpl:"pkg",geo:{layout:"ascend",die:[21,24],dieName:"compute die",hbm:ye(4,"HiZQ 2.0",36,12),inter:"2.5D"},num:{mem:[144,"HiZQ 2.0"],bw:4,one:[8192,"a SuperPoD"],tr:null,node:null,pw:null},take:"The same die as the 950PR with Huawei\u2019s faster memory: scarce HBM goes where it matters most, to decoding.",link:"memory",drawn:"Two compute and two I/O dies follow the 950 photos; the stack count is inferred.",src:["hwKeynote","hwReg","epochHuawei"]},{id:"ascend960",fam:"hw",ghost:!0,when:"Due late 2027.",name:"Ascend 960",maker:"Huawei",year:2027,arch:"Ascend",parts:[["Ascend","Huawei\u2019s AI chip line"],["960","the 2027 generation"]],role:"Double the 950\u2019s memory, 15,488 to a SuperPoD",tmpl:"pkg",geo:{layout:"ascend",die:[22,26],dieName:"compute die",hbm:ye(8,"Huawei HBM",36,12),inter:"2.5D"},num:{mem:[288,"Huawei HBM"],bw:9.6,one:[15488,"a SuperPoD"],tr:null,node:null,pw:null},take:"Huawei pulled it forward by quarters. Its SuperPoD is the first to put optics right beside the chips.",link:"ooms",drawn:"288 GB at 9.6 TB/s is announced; the package is drawn as the 950 with eight stacks.",src:["hwReg","hwToms26","hwNPO"]},{id:"ascend970",fam:"hw",ghost:!0,when:"Due late 2028.",name:"Ascend 970",maker:"Huawei",year:2028,arch:"Ascend",parts:[["Ascend","Huawei\u2019s AI chip line"],["970","the 2028 generation"]],role:"The end of Huawei\u2019s published roadmap",tmpl:"pkg",geo:{layout:"ascend",die:[22,26],dieName:"compute die",hbm:ye(8,"Huawei HBM",null,16),inter:"2.5D"},num:{mem:null,bw:14.4,one:null,tr:null,node:null,pw:null},take:"Huawei plans a new Ascend every year, each about doubling the last. The 970 is the third step.",link:"ooms",drawn:"Only the 14.4 TB/s is announced; the package is a placeholder.",src:["hwReg","hwToms26","hwRCR"]},{id:"zhenwu810e",fam:"cncloud",name:"Zhenwu 810E",maker:"Alibaba \xB7 T-Head",year:2026,arch:"PPU",parts:[["Zhenwu","T-Head\u2019s AI chip line"],["810E","the first to be named"]],role:"Alibaba\u2019s own chip, between an A800 and an H20",tmpl:"pkg",geo:{layout:"mono",die:[24,26],dieName:"PPU",hbm:ye(6,"HBM2e",16,8),inter:"2.5D interposer"},num:{mem:[96,"HBM2e"],bw:null,one:null,tr:null,node:null,pw:null},take:"T-Head\u2019s PPU shipped more units than any other Chinese GPU in 2025, and over 100,000 now run in Alibaba\u2019s cloud.",link:"asic",drawn:"96 GB of HBM2e is published; six stacks and the die size are inferred.",src:["zhenwuSCMP","zhenwuTF","zhenwuCX","zhenwuSMM"]},{id:"m890",fam:"cncloud",name:"Zhenwu M890",maker:"Alibaba \xB7 T-Head",year:2026,arch:"PPU",parts:[["Zhenwu","T-Head\u2019s AI chip line"],["M890","the 2026 flagship"]],role:"Three times the 810E",tmpl:"pkg",geo:{layout:"mono",die:[26,28],dieName:"PPU",hbm:ye(4,"HBM",36,12),inter:"2.5D interposer"},num:{mem:[144,"HBM"],bw:null,one:null,tr:null,node:null,pw:null},take:"Alibaba showed its own Qwen model writing a kernel for this chip, unaided, that beat the maker\u2019s own version.",link:"asic",drawn:"144 GB is published; four stacks and the die size are inferred.",src:["m890"]},{id:"p800",fam:"cncloud",name:"Kunlun P800",maker:"Baidu \xB7 Kunlunxin",year:2024,arch:"XPU",parts:[["Kunlun","Baidu\u2019s chip line, named for a mountain range"],["P800","the third generation"]],role:"30,000 in one Baidu training cluster",tmpl:"pkg",geo:{layout:"mono",die:[24,26],dieName:"XPU",hbm:ye(6,"HBM",16,8),inter:"2.5D interposer"},num:{mem:[96,"HBM"],bw:null,one:[256,"a Tianchi supernode"],tr:null,node:null,pw:null},take:"Baidu wired 30,000 into one cluster to train DeepSeek-class models, then 256 into a single supernode.",link:"ooms",drawn:"96 GB of HBM is published; the layout is inferred.",src:["kunlunUDN","kunlunTMT","kunlunReuters"]},{id:"m100",fam:"cncloud",name:"Kunlun M100",maker:"Baidu \xB7 Kunlunxin",year:2026,arch:"XPU",parts:[["Kunlun","Baidu\u2019s chip line"],["M100","the fourth generation, for inference"]],role:"Built for mixture-of-experts models",tmpl:"pkg",geo:{layout:"mono",die:[24,26],dieName:"XPU",hbm:ye(6,"HBM",null,8),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:null},take:"Made entirely in China\u2019s own supply chain and aimed at NVIDIA\u2019s H20, with slightly less memory.",link:"asic",drawn:"Baidu showed the chip but published no specs; it\u2019s drawn as the P800.",src:["kunlunUDN","kunlunReg"]},{id:"br100",fam:"cngpu",name:"BR100",maker:"Biren",year:2022,arch:"Biren",parts:[["BR","Biren"],["100","the flagship"]],role:"China\u2019s biggest GPU of 2022, made at TSMC",tmpl:"pkg",geo:{layout:"dual",die:[22,24.4],dieName:"BR104 die",hbm:ye(4,"HBM2E",16,8),inter:"CoWoS"},num:{mem:[64,"HBM2E"],bw:1.64,one:[8,"a server"],tr:77,node:"TSMC 7 nm",pw:550},take:"77 billion transistors across two dies, close to an H100\u2019s 80, on TSMC\u2019s 7 nm process.",link:"backend",drawn:"Two dies totalling 1,074 mm\xB2 are published; the split is drawn even.",src:["birenToms","birenHPC"]},{id:"siyuan590",fam:"cngpu",name:"Siyuan 590",maker:"Cambricon",year:2024,arch:"MLU",parts:[["Siyuan","Cambricon\u2019s cloud line, also sold as MLU"],["590","the 2024 flagship"]],role:"The chip behind Cambricon\u2019s first profits",tmpl:"pkg",geo:{layout:"mono",die:[25,27],dieName:"MLU590",hbm:ye(4,"HBM",20,8),inter:"2.5D interposer"},num:{mem:[80,"HBM"],bw:null,one:null,tr:null,node:"SMIC 7 nm",pw:null},take:"Made on SMIC\u2019s 7 nm without EUV tools, where reported yields are near 20%: four in five dies don\u2019t make it.",link:"backend",drawn:"80 GB is reported; the layout is inferred.",src:["cambTF","cambToms","cambTBC"]},{id:"siyuan690",fam:"cngpu",name:"Siyuan 690",maker:"Cambricon",year:2026,arch:"MLU",parts:[["Siyuan","Cambricon\u2019s cloud line"],["690","the next generation"]],role:"Cambricon\u2019s answer to the H100",tmpl:"pkg",geo:{layout:"mono",die:[26,28],dieName:"MLU690",hbm:ye(6,"HBM",null,8),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:"SMIC 7 nm",pw:null},take:"Aimed at H100-class performance and ramping in limited volume. Cambricon hasn\u2019t published the specs.",link:"backend",drawn:"No specs are public; it\u2019s drawn generic.",src:["cambTF","cambToms"]},{id:"s5000",fam:"cngpu",name:"MTT S5000",maker:"Moore Threads",year:2025,arch:"MUSA \xB7 PingHu",parts:[["MTT","Moore Threads"],["S5000","the data center flagship"]],role:"China\u2019s self-styled Nvidia, at H100 class",tmpl:"pkg",geo:{layout:"mono",die:[26,28],dieName:"PH100",hbm:ye(4,"HBM",20,8),inter:"2.5D interposer"},num:{mem:[80,"HBM"],bw:1.6,one:[8,"a server"],tr:null,node:null,pw:null},take:"A full GPU, not an AI-only chip: FP8 through FP64. Moore Threads says it\u2019s the only Chinese firm mass-producing full GPUs.",link:"cuda",drawn:"80 GB at 1.6 TB/s is published; the layout is inferred.",src:["mtS5000","mtS5000cn","cnGpuTF"]},{id:"c600",fam:"cngpu",name:"C600",maker:"MetaX",year:2025,arch:"XCORE",parts:[["C","MetaX\u2019s training and inference line"],["600","the second generation"]],role:"Designed, made and packaged entirely in China",tmpl:"pkg",geo:{layout:"mono",die:[26,28],dieName:"C600",hbm:ye(4,"HBM3e",36,12),inter:"2.5D interposer"},num:{mem:[144,"HBM3e"],bw:null,one:null,tr:null,node:null,pw:null},take:"Designed, built and packaged in China with HBM3e and FP8, so it doesn\u2019t depend on TSMC or foreign packaging.",link:"backend",drawn:"144 GB of HBM3e is reported; the layout is inferred.",src:["metaxSCMP","metaxTF"]},{id:"atommax",fam:"kr",name:"ATOM-Max",maker:"Rebellions",year:2024,arch:"ATOM",parts:[["ATOM","Rebellions\u2019 first chip"],["Max","four of them on one card"]],role:"Four chips on a card, running Korea\u2019s AI services",tmpl:"card",geo:{board:[266.5,111],dies:4,die:[14,14],dieName:"ATOM",mem:{n:8,label:"GDDR6, 64 GB on the card"},cooler:"fins",gx:-10},num:{mem:[64,"GDDR6"],bw:1.024,one:[8,"a server"],tr:null,node:"Samsung 5 nm",pw:350},take:"Graphics memory instead of HBM keeps it cheap. It runs Korea\u2019s largest commercial AI service and part of Saudi Arabia\u2019s.",link:"memory",drawn:"Four chips and 64 GB are published; the die size is drawn generic.",src:["atomMax","atomCC","rebelJPR"]},{id:"rebel100",fam:"kr",name:"Rebel100",sub:"REBEL-Quad",maker:"Rebellions",year:2025,arch:"REBEL",parts:[["Rebel","Rebellions\u2019 second architecture"],["100","the first product on it"]],role:"Four chiplets joined with UCIe, 144 GB of HBM3E",tmpl:"pkg",geo:{layout:"grid",grid:[2,2],die:[14,16],dieName:"compute chiplet",hbm:ye(4,"HBM3E",36,12),inter:"2.5D interposer"},num:{mem:[144,"HBM3E"],bw:4.8,one:null,tr:null,node:"Samsung 4 nm",pw:null},take:"The first AI chip to join its chiplets with UCIe-Advanced, an open standard, instead of a company-owned link.",link:"backend",drawn:"Four compute chiplets and 144 GB are published; four stacks and sizes are inferred.",src:["rebel","rebelSyn","rebelJPR"]},{id:"rngd",fam:"kr",name:"RNGD",sub:"Renegade",maker:"FuriosaAI",year:2024,arch:"Tensor contraction",parts:[["RNGD","pronounced Renegade"]],role:"Inference at 180 W, cooled by air",tmpl:"pkg",geo:{layout:"mono",die:[24,27],dieName:"RNGD",hbm:ye(2,"HBM3",24,12),inter:"CoWoS-S",sram:256},num:{mem:[48,"HBM3"],bw:1.5,one:[8,"a server"],tr:null,node:"TSMC 5 nm",pw:180},take:"About a quarter of an H100\u2019s power: eight cards fit a 3 kW server that runs on air. Samsung and LG are among its biggest buyers.",link:"asic",drawn:"The die size isn\u2019t published; it\u2019s drawn from the two stacks.",src:["rngd","rngdSTH","furiosaNP"]},{id:"furiosa3",fam:"kr",ghost:!0,when:"In design.",name:"Furiosa gen 3",maker:"FuriosaAI + Broadcom",year:2027,yearTxt:"next",arch:"Tensor contraction",parts:[["Furiosa gen 3","no name yet"]],role:"A 2 nm chip, built with Broadcom",tmpl:"pkg",geo:{layout:"mono",die:[26,30],dieName:"Compute",hbm:ye(6,"HBM4E",null,12),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:"2 nm",pw:null},take:"Furiosa\u2019s third chip moves to 2 nm and HBM4E, with Broadcom as its design partner.",link:"asic",drawn:"Nothing about the package is public; it\u2019s drawn generic.",src:["furiosa3","furiosaNP"]},{id:"trn2",fam:"aws",name:"Trainium2",maker:"AWS",year:2024,arch:"Annapurna Labs",parts:[["Train","built for training, though most of its work is inference"],["ium","an element-style suffix"],["2","the second generation"]],role:"Two compute dies and four memory stacks, 64 to an UltraServer",tmpl:"pkg",geo:{layout:"trn",die:[21,25],dieName:"NeuronCore die",hbm:ye(4,"HBM3",24,8),inter:"CoWoS",blanks:!0},num:{mem:[96,"HBM3"],bw:2.9,one:[64,"an UltraServer"],tr:null,node:"5 nm",pw:null},take:"Each compute die talks to the two memory stacks beside it. Two more small dies, reportedly blank structural silicon, fill out the package.",link:"asic",drawn:"Die sizes are approximate.",src:["trn2","trn2Aws","trn2SA"]},{id:"trn3",fam:"aws",name:"Trainium3",maker:"AWS",year:2025,arch:"Annapurna Labs",parts:[["Train","built for training"],["ium","an element-style suffix"],["3","the third generation, AWS\u2019s first 3 nm chip"]],role:"AWS\u2019s first 3 nm chip, 144 to an UltraServer",tmpl:"pkg",geo:{layout:"trn",die:[22,26],dieName:"NeuronCore-v4 die",hbm:ye(4,"HBM3e",36,12),inter:"CoWoS"},num:{mem:[144,"HBM3e"],bw:4.9,one:[144,"an UltraServer"],tr:null,node:"TSMC 3 nm",pw:null},take:"Same shape as Trainium2, with taller memory stacks: 1.5\xD7 the memory, 1.7\xD7 the bandwidth.",link:"asic",drawn:"Two chiplets and four stacks are reported; die sizes are approximate.",src:["trn3","trn3Tom"]},{id:"maia200",fam:"msft",name:"Maia 200",sub:"Braga",maker:"Microsoft",year:2026,arch:"Azure",parts:[["Maia","Microsoft\u2019s accelerator line"],["200","the second generation"]],role:"One big 3 nm die built for inference",tmpl:"pkg",geo:{layout:"mono",die:[28.6,28.7],dieName:"Maia 200",hbm:ye(6,"HBM3e",36,12),inter:"2.5D interposer",sram:272},num:{mem:[216,"HBM3e"],bw:7,one:null,tr:140,node:"TSMC 3 nm",pw:750},take:"272 MB of SRAM on the die cuts how often it has to reach out to memory.",link:"asic",drawn:"Die size is approximate; six 36 GB stacks make up the 216 GB.",src:["maia","maiaDeep"]},{id:"mtia400",fam:"meta",name:"MTIA 400",sub:"Iris",maker:"Meta",year:2026,arch:"Meta + Broadcom",parts:[["MTIA","Meta Training and Inference Accelerator"],["400","one of four generations in two years"]],role:"Five chiplets, four memory stacks, 72 to a rack",tmpl:"pkg",geo:{layout:"mtia",die:[19,24],dieName:"compute chiplet",hbm:ye(4,"HBM",72,12,{big:!0}),inter:"2.5D interposer"},num:{mem:[288,"HBM"],bw:9.2,one:[72,"a rack"],tr:null,node:null,pw:null},take:"Chiplets let Meta swap parts each generation: 450 doubles the bandwidth, 500 adds up to 80% more memory.",link:"asic",drawn:"Five chiplets and four HBM stacks are reported; sizes are approximate.",src:["mtia","mtiaHeise","mtiaHpc"]},{id:"jalapeno",fam:"oai",name:"Jalape\xF1o",maker:"OpenAI + Broadcom",year:2026,arch:"OpenAI",parts:[["Jalape\xF1o","OpenAI\u2019s first chip, from design to tape-out in nine months"]],role:"OpenAI\u2019s first chip, built for inference",tmpl:"pkg",geo:{layout:"mono",die:[26,33],dieName:"Jalape\xF1o",hbm:ye(6,"HBM",null,12),inter:"2.5D interposer"},num:{mem:null,bw:null,one:null,tr:null,node:null,pw:700},take:"A reticle-size die and six HBM stacks. Rated for 700 W, it measured 550 W or less on the workloads OpenAI tested.",link:"asic",drawn:"Drawn from the launch photo: a reticle-size die and six stacks. Capacity is undisclosed.",src:["jalapeno","jalDCD"]},{id:"wse3t",fam:"cbrs",name:"WSE-3 Turbo",maker:"Cerebras",year:2026,arch:"Wafer scale",parts:[["WSE","Wafer Scale Engine: the whole wafer is the chip"],["3","the third generation"],["Turbo","same silicon, pushed harder"]],role:"One chip the size of a dinner plate",tmpl:"wafer",geo:{side:215,grid:[12,7],cores:9e5,plate:"Water cools the whole wafer from above; a CS-4 rack holds three of these"},num:{mem:[44,"SRAM on the wafer"],bw:43200,one:[1,"one wafer"],tr:4e3,node:"TSMC 5 nm",pw:null},take:"No HBM at all: 44 GB of SRAM spread across 900,000 cores, so memory sits next to every core.",link:"asic",drawn:"The same 84-die wafer as WSE-3; the plate behind it is simplified.",src:["cerebras","cerebrasSR","cerebrasSA"]},{id:"groq3",fam:"nv",name:"Groq 3 LPU",maker:"NVIDIA (Groq)",year:2026,arch:"LP30",parts:[["Groq 3","Groq\u2019s third chip, now sold by NVIDIA"],["LPU","Language Processing Unit"]],role:"All SRAM, no HBM: speed over capacity",tmpl:"pkg",geo:{layout:"mono",die:[26,27],dieName:"LP30",hbm:null,inter:null,sramDie:!0,dieLink:"asic"},num:{mem:[.5,"SRAM"],bw:150,one:[256,"an LPX rack"],tr:98,node:"Samsung 4 nm",pw:null},take:"500 MB is tiny next to a Rubin\u2019s 288 GB, but it streams at 150 TB/s, about 7\xD7 faster.",link:"asic",drawn:"Die size not published; drawn near reticle size.",src:["lpx","lpxTom","lpxWcc"]},{id:"ascend950",fam:"hw",name:"Ascend 950PR",maker:"Huawei",year:2026,arch:"Ascend",parts:[["Ascend","Huawei\u2019s AI chip line"],["950","the 2026 generation"],["PR","prefill and recommendation"]],role:"China\u2019s answer, with Huawei\u2019s own HBM",tmpl:"pkg",geo:{layout:"ascend",die:[21,24],dieName:"compute die",hbm:ye(4,"HiBL 1.0",null,8),inter:"2.5D"},num:{mem:[112,"HiBL 1.0"],bw:1.4,one:null,tr:null,node:null,pw:600},take:"Its own memory, because foreign HBM is hard to buy: the binding limit on how many Huawei can ship.",link:"memory",drawn:"Two compute dies and two I/O dies follow the first photos; the memory stack count is inferred.",src:["ascend","ascendTom","ascendPic","epochHuawei"]},{id:"mi455x",fam:"amd",name:"MI455X",maker:"AMD",year:2026,arch:"CDNA 5",parts:[["MI","AMD Instinct"],["455","the MI400 family\u2019s flagship"],["X","the full part"]],role:"Chiplets stacked in 3D, 12 HBM4 stacks",tmpl:"pkg",geo:{layout:"mi455",die:[28,31],dieName:"base die",baseNode:"3 nm",top:{name:"Compute chiplets",node:"2 nm",per:[2,2],tag:"XCD"},hbm:ye(12,"HBM4",36,12,{big:!0}),inter:"CoWoS-L",extra:[["I/O",8,20,-33.8,0],["I/O",8,20,33.8,0]],extraTitle:"I/O dies \xD72",extraDetail:"PCIe 6 to the host and the UALink lanes that join 72 GPUs in a Helios rack"},num:{mem:[432,"HBM4"],bw:23.3,one:[72,"a Helios rack"],tr:320,node:"TSMC 2 nm + 3 nm",pw:null},take:"Compute chiplets are bonded on top of base dies: 3D inside the package, 2.5D across it.",link:"heat",drawn:"Two base dies with four compute chiplets each, two I/O dies and twelve stacks, six to a base die, follow AMD\u2019s descriptions and the chip shown at CES; sizes are approximate.",src:["mi455","mi455Tom","helios"]}],hn=r=>Pc.find(e=>e.id===r);var Oi={teal:4183752,tealHi:9300191,beat:6990079,coral:16029562,paper:15660280,dim:10466244,pcb:1194547,sub:1919550,silicon:9280168,die:990507,lid:12043215,gold:14268778,copper:12946012,steel:6056826},Dc=new Map;function Uo(r,e,t,i){if(Dc.has(r))return Dc.get(r);let n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d");i(s,e,t);let o=new xo(n);return o.colorSpace=Lt,o.anisotropy=4,Dc.set(r,o),o}var Ic=r=>()=>((r=r*16807%2147483647)-1)/2147483646,O_=r=>[...r].reduce((e,t)=>(e*31+t.charCodeAt(0))%2147483647,7)||7;function cm(r,e,t=1){let n=Math.round(512/t);return Uo(`die:${r}:${e}:${t.toFixed(2)}`,512,n,s=>{let o=Ic(O_(r+e)),a={gpu:"#0b1a26",tpu:"#0c1a24",asic:"#0d1824",cpu:"#1d1210",io:"#121a22",sram:"#08161d",base:"#101b26"}[r]||"#0b1a26",c={gpu:"#3fd6c8",tpu:"#6aa8ff",asic:"#8de8df",cpu:"#f4977a",io:"#9fb3c4",sram:"#3fd6c8",base:"#6aa8ff"}[r]||"#3fd6c8";if(s.fillStyle=a,s.fillRect(0,0,512,n),r==="sram"){let u=Math.round(22/t);for(let h=0;h<22;h++)for(let d=0;d<u;d++){let p=14+h*484/22,g=14+d*(n-28)/u,x=484/22-3,m=(n-28)/u-3;s.fillStyle=`rgba(63,214,200,${.18+o()*.22})`,s.fillRect(p,g,x,m),s.fillStyle="rgba(141,232,223,.5)",s.fillRect(p,g+m/2,x,1)}}else{let l=r==="cpu"?9:r==="io"?3:8,u=Math.max(2,Math.round(l/t)),h=26,d=(512-h*2)/l,p=(n-h*2)/u;for(let g=0;g<l;g++)for(let x=0;x<u;x++){let m=.14+o()*.3;s.fillStyle=r==="cpu"?`rgba(244,151,122,${m})`:r==="io"?`rgba(159,179,196,${m*.7})`:`rgba(63,214,200,${m})`,s.fillRect(h+g*d+3,h+x*p+3,d-6,p-6),s.strokeStyle=c,s.globalAlpha=.35,s.strokeRect(h+g*d+3.5,h+x*p+3.5,d-7,p-7),s.globalAlpha=1}s.fillStyle="rgba(106,168,255,.55)";for(let g=0;g<10;g++)s.fillRect(h+g*(512-h*2)/10+4,6,(512-h*2)/10-8,10),s.fillRect(h+g*(512-h*2)/10+4,n-16,(512-h*2)/10-8,10);s.fillStyle="rgba(141,232,223,.55)",s.fillRect(512/2-2,h,4,n-h*2)}s.strokeStyle="rgba(238,244,248,.35)",s.lineWidth=3,s.strokeRect(2,2,508,n-4),s.fillStyle="rgba(238,244,248,.8)",s.font="700 26px 'Big Shoulders Text', 'Arial Narrow', sans-serif",s.fillText(e.toUpperCase(),22,n-26)})}function k_(r){return Uo(`hbm:${r}`,256,240,(e,t,i)=>{e.fillStyle="#13294a",e.fillRect(0,0,t,i);for(let n=0;n<4;n++)e.fillStyle=`rgba(106,168,255,${.25+n*.08})`,e.fillRect(16,18+n*52,t-32,40);e.strokeStyle="rgba(238,244,248,.4)",e.lineWidth=3,e.strokeRect(2,2,t-4,i-4),e.fillStyle="#eef4f8",e.font="800 34px 'Big Shoulders Text', 'Arial Narrow', sans-serif",e.fillText(r,18,i-18)})}function hm(r,e){return Uo(`wafer:${r}x${e}`,1024,1024,(t,i,n)=>{let s=Ic(42);t.fillStyle="#081520",t.fillRect(0,0,i,n);let o=i/r,a=n/e;for(let c=0;c<r;c++)for(let l=0;l<e;l++){let u=c*o,h=l*a;for(let d=0;d<6;d++)for(let p=0;p<8;p++)t.fillStyle=`rgba(63,214,200,${.1+s()*.22})`,t.fillRect(u+4+d*(o-8)/6+1,h+4+p*(a-8)/8+1,(o-8)/6-2,(a-8)/8-2);t.strokeStyle="rgba(141,232,223,.6)",t.lineWidth=2,t.strokeRect(u+1,h+1,o-2,a-2)}t.strokeStyle="rgba(238,244,248,.55)",t.lineWidth=1.5;for(let c=1;c<r;c++)for(let l=0;l<e;l++)t.beginPath(),t.moveTo(c*o-5,l*a+a/2),t.lineTo(c*o+5,l*a+a/2),t.stroke();for(let c=1;c<e;c++)for(let l=0;l<r;l++)t.beginPath(),t.moveTo(l*o+o/2,c*a-5),t.lineTo(l*o+o/2,c*a+5),t.stroke()})}function G_(r){return Uo(`pcb:${r}`,512,512,(e,t,i)=>{let n=Ic(9);e.fillStyle="#0e3029",e.fillRect(0,0,t,i),e.strokeStyle="rgba(141,232,223,.14)",e.lineWidth=2;for(let s=0;s<60;s++){let o=n()*t,a=n()*i;e.beginPath(),e.moveTo(o,a),e.lineTo(o+(n()-.5)*160,a),e.lineTo(o+(n()-.5)*160,a+(n()-.5)*160),e.stroke()}e.fillStyle="rgba(217,185,106,.35)";for(let s=0;s<140;s++)e.fillRect(n()*t,n()*i,3,3)})}function um(r,e){return Uo(`grid:${r}`,256,256,(t,i,n)=>{t.fillStyle=e,t.fillRect(0,0,i,n),t.strokeStyle="rgba(238,244,248,.12)",t.lineWidth=1;for(let s=0;s<=16;s++)t.beginPath(),t.moveTo(s*16,0),t.lineTo(s*16,n),t.stroke(),t.beginPath(),t.moveTo(0,s*16),t.lineTo(i,s*16),t.stroke()})}var Wt=r=>new fr({roughness:.55,metalness:.2,...r}),Fe={sub:()=>Wt({color:Oi.sub,roughness:.8,map:um("sub","#1d4a3e")}),pcb:()=>Wt({color:16777215,roughness:.75,map:G_(1)}),inter:()=>Wt({color:10135476,metalness:.55,roughness:.45,map:um("inter","#6f7c89")}),side:()=>Wt({color:1713971,roughness:.45,metalness:.5}),lid:()=>Wt({color:10464698,metalness:.85,roughness:.42,transparent:!0}),hbmL:r=>Wt({color:r%2?3430799:4880312,roughness:.55,metalness:.25,emissive:1454682,emissiveIntensity:.18}),hbmBase:()=>Wt({color:2375786,roughness:.5,metalness:.4}),spare:()=>Wt({color:4872294,roughness:.7,transparent:!0,opacity:.55}),gold:()=>Wt({color:12097103,metalness:.8,roughness:.45}),copper:()=>Wt({color:11039565,metalness:.6,roughness:.5,transparent:!0}),alu:()=>Wt({color:9413555,metalness:.85,roughness:.38,transparent:!0}),dark:()=>Wt({color:1779251,metalness:.5,roughness:.5,transparent:!0}),steel:()=>Wt({color:Oi.steel,metalness:.7,roughness:.45}),glow:(r,e=1.6)=>new fr({color:r,emissive:r,emissiveIntensity:e,roughness:.4}),ghost:r=>new Ui({color:r,transparent:!0,opacity:.14,depthWrite:!1,side:li})};function un(r,e,t,i,n){let s=Wt({color:16777215,roughness:.32,metalness:.45,map:cm(i,n,r/e),emissive:16777215,emissiveMap:cm(i,n,r/e),emissiveIntensity:.42}),o=Fe.side(),a=new He(new It(r,t,e),[o,o,s,o,o,o]);return a.position.y=t/2,a}var Bt=(r,e,t,i,n=0,s=0,o=0)=>{let a=new He(new It(r,e,t),i);return a.position.set(n,s+e/2,o),a},mi=(r,e,t,i,n,s=0,o=0,a=0)=>{let c=new He(new ms(r,e,t,3,i),n);return c.position.set(s,o+e/2,a),c};function st(r,e,t,i,n,s={}){let o=new ei;return o.name=r,e=e.charAt(0).toUpperCase()+e.slice(1),{key:r,title:e,detail:t,link:i?om[i]:null,group:o,off:n.clone?n:new A(...n),...s}}var nr=r=>r.toLocaleString("en-US"),dm=r=>r.geo.kind||(r.geo.sramDie?"sram":{nv:"gpu",amd:"gpu",tpu:"tpu"}[r.fam]||"asic"),pm=r=>r.geo.dieLink||(r.fam==="nv"?"names":r.fam==="amd"?"cuda":"asic"),H_=r=>r.geo.word||{nv:"GPU",amd:"GPU"}[r.fam]||"chip",No=r=>r>=1e3?`${nr(r/1e3)} trillion`:`${nr(r)} billion`;function z_(r,e,t,i){let n=new ei;n.position.set(e,0,t);let[s,o]=r.big?[12.6,11]:[11,10],a=[];if(i)return n.add(Bt(s,1.2,o,Fe.spare())),{g:n,layers:a,w:s,d:o};let c=r.high||8,l=Bt(s,.32,o,Fe.hbmBase());n.add(l);let u=.9/c+.05;for(let h=0;h<c;h++){let d=h===c-1,p=d?Wt({color:16777215,map:k_(r.gen),roughness:.4,metalness:.3}):Fe.hbmL(h),g=new He(new It(s,u,o),d?[Fe.hbmL(h),Fe.hbmL(h),p,Fe.hbmL(h),Fe.hbmL(h),Fe.hbmL(h)]:p);g.userData.y0=.32+u*h+u/2,g.userData.i=h+1,g.userData.thin=!d&&h>0,g.position.y=g.userData.y0,n.add(g),a.push(g)}return{g:n,layers:a,w:s,d:o}}function Lc(r,e={}){let t=r.geo,i=[],[n,s]=t.die,o=t.hbm,a=[],c=[],l=[],u=o?o.big?12.6:11:0,h=o?o.big?11:10:0,d=1.2,p=t.layout;if(p==="mono"){if(a.push([0,0,n,s]),o){let F=Math.ceil(o.n/2),q=F*h+(F-1)*d;for(let ie=-1;ie<=1;ie+=2)for(let B=0;B<F&&c.length<o.n;B++)c.push([ie*(n/2+d+u/2),-q/2+h/2+B*(h+d)])}}else if(p==="dual"){let F=t.nd||2;for(let q=0;q<F;q++)a.push([(q-(F-1)/2)*(n+1),0,n,s]);if(o){let q=o.n/(2*F);for(let[ie]of a)for(let B=-1;B<=1;B+=2)for(let re=0;re<q;re++)c.push([ie-(q-1)*(u+d)/2+re*(u+d),B*(s/2+d+h/2)])}if(t.io){let[q,ie]=t.io;l.push([-(n+1+d+q[1]/2),0,q[1],q[2],"io",q[0]]),l.push([n+1+d+ie[1]/2,0,ie[1],ie[2],"io",ie[0]])}}else if(p==="trn"){for(let F=-1;F<=1;F+=2)a.push([F*(n/2+.6),0,n,s]);for(let[F]of a)for(let q=-1;q<=1;q+=2)c.push([F+Math.sign(F)*(n/2+d+u/2),q*(h/2+d/2)]);t.blanks&&(l.push([0,s/2+4.5,10,6,"io","blank"]),l.push([0,-(s/2+4.5),10,6,"io","blank"]))}else if(p==="mtia"){for(let F=-1;F<=1;F+=2)a.push([F*(n/2+.6),0,n,s]);l.push([0,s/2+5,14,7,"io","network"],[0,-(s/2+5),14,7,"io","network"],[0,s/2+13,8,6,"io","I/O"]);for(let[F]of a)for(let q=-1;q<=1;q+=2)c.push([F+Math.sign(F)*(n/2+d+u/2),q*(h/2+d/2)*1])}else if(p==="ascend"){for(let ie=-1;ie<=1;ie+=2)a.push([ie*(n/2+.6),0,n,s]);for(let ie=-1;ie<=1;ie+=2)l.push([ie*(n/2+.6),s/2+5.5,12,8,"io","I/O die"]);let F=o.n/2,q=F*h+(F-1)*d;for(let[ie]of a)for(let B=0;B<F;B++)c.push([ie+Math.sign(ie)*(n/2+d+u/2),-q/2+h/2+B*(h+d)+1])}else if(p==="grid"){let[F,q]=t.grid;for(let se=0;se<F;se++)for(let ce=0;ce<q;ce++)a.push([(se-(F-1)/2)*(n+.8),(ce-(q-1)/2)*(s+.8),n,s]);let ie=F*n+(F-1)*.8,B=o.n/2,re=B*h+(B-1)*d;for(let se=-1;se<=1;se+=2)for(let ce=0;ce<B;ce++)c.push([se*(ie/2+d+u/2),-re/2+h/2+ce*(h+d)])}else if(p==="amd3d"){let[F,q]=t.base;for(let se=0;se<F;se++)for(let ce=0;ce<q;ce++)a.push([(se-(F-1)/2)*(n+.6),(ce-(q-1)/2)*(s+.6),n,s]);let ie=F*n+(F-1)*.6,B=o?o.n/2:0,re=B*h+(B-1)*d;for(let se=-1;se<=1;se+=2)for(let ce=0;ce<B;ce++)c.push([se*(ie/2+d+u/2),-re/2+h/2+ce*(h+d)])}else if(p==="mi455"){for(let q=-1;q<=1;q+=2)a.push([q*(n/2+.6),0,n,s]);let F=3;for(let[q]of a)for(let ie=-1;ie<=1;ie+=2)for(let B=0;B<F;B++)c.push([q-(F-1)*(u+d)/2+B*(u+d)+Math.sign(q)*2,ie*(s/2+d+h/2)])}else if(p==="hub"){a.push([0,0,n,s]);let[F,q]=t.memDie||[7,12],ie=o.n/4;for(let B=-1;B<=1;B+=2)for(let re=-1;re<=1;re+=2){let se=re*(h+d);l.push([B*(n/2+d+F/2),se,F,q,"io","memory"]);for(let ce=0;ce<ie;ce++)c.push([B*(n/2+d+F+d+u/2),se+(ce-(ie-1)/2)*(h+d)])}for(let B=-1;B<=1;B+=2)l.push([0,B*(s/2+d+4),14,8,"io","I/O"])}t.extra&&t.extra.forEach(([F,q,ie,B,re])=>l.push([B,re,q,ie,"io",F]));let g=1e9,x=-1e9,m=1e9,f=-1e9,S=(F,q,ie,B)=>{g=Math.min(g,F-ie/2),x=Math.max(x,F+ie/2),m=Math.min(m,q-B/2),f=Math.max(f,q+B/2)};a.forEach(([F,q,ie,B])=>S(F,q,ie,B)),c.forEach(([F,q])=>S(F,q,u,h)),l.forEach(([F,q,ie,B])=>S(F,q,ie,B));let E=(g+x)/2,w=(m+f)/2,R=x-g+3,y=f-m+3,_=(F,q)=>[F-E,q-w],b=R+(t.inter?22:14),L=y+(t.inter?22:14),C=Math.max(b,L)/70,N=e.bare;if(!N){let F=st("bga","Solder balls","Thousands of contacts that join the package to the board",null,[0,-7*C,0]),q=Math.max(1.1,Math.sqrt(b*L/3200)),ie=Math.floor((b-3)/q),B=Math.floor((L-3)/q),re=new er(new as(q*.32,8,6),Fe.gold(),ie*B),se=new et,ce=0;for(let de=0;de<ie;de++)for(let Pe=0;Pe<B;Pe++)se.position.set(-((ie-1)*q)/2+de*q,-q*.2,-((B-1)*q)/2+Pe*q),se.updateMatrix(),re.setMatrixAt(ce++,se.matrix);F.group.add(re),i.push(F)}let O=st("sub","Package substrate",t.inter?"Fans the interposer\u2019s fine wiring out to board-sized contacts":"Carries the die\u2019s wiring out to the board","backend",[0,0,0]);O.group.add(mi(b,1.6,L,.8,Fe.sub(),0,0,0)),i.push(O);let z=1.6;if(t.inter){let F={"CoWoS-S":"CoWoS-S: one slab of silicon wiring, so memory sits millimetres from the compute","CoWoS-L":"CoWoS-L: silicon bridges in an organic layer, so the package can outgrow one slab of silicon",CoWoS:"TSMC CoWoS: silicon wiring that puts memory millimetres from the compute","EFB bridges":"Elevated fan-out bridges: small slivers of silicon link each die to its memory, instead of one big interposer"}[t.inter]||"A silicon interposer: wiring far finer than any circuit board, linking dies to memory",q=st("inter",t.inter.startsWith("CoWoS")?`Interposer \xB7 ${t.inter}`:t.inter==="EFB bridges"?"Silicon bridges \xB7 EFB":"Interposer",F,"backend",[0,6*C,0]);q.group.add(Bt(R,.7,y,Fe.inter(),0,z,0)),i.push(q),z+=.7}let D=dm(r),W=p==="mi455"||p==="amd3d",K=a.length,X=(()=>{let F=[];return r.num.tr&&F.push(`${No(r.num.tr)} transistors${K>1?" across both":""}`),r.num.node&&F.push(r.num.node),t.sram&&F.push(`${t.sram} MB of SRAM on chip`),t.sramDie&&F.push("about 500 MB of SRAM, no HBM"),F.join(" \xB7 ")||"Design details not published"})(),ne=t.top||{name:"Compute chiplets",node:null,per:[2,2],tag:"XCD"},Y=W?`${t.baseName||"Base dies"} \xD7${K}${t.baseNode?` (${t.baseNode})`:""}`:K>1?`${t.dieName} \xD7${K}${t.link?` \xB7 joined by ${t.link}`:""}`:/(die|chiplet)$/i.test(t.dieName)?t.dieName:`${t.dieName} die`,ee=st("die",Y,W?t.baseDetail||"Cache and fabric dies that carry the memory controllers":X,pm(r),[0,13*C,0]);if(a.forEach(([F,q,ie,B])=>{let[re,se]=_(F,q),ce=un(ie,B,.9,W?"base":D,W?t.baseTag||"base die":t.dieName);ce.position.x=re,ce.position.z=se,ce.position.y+=z,ee.group.add(ce)}),i.push(ee),W){let[F,q]=ne.per,ie=K*F*q,B=st("stack",`${ne.name} \xD7${ie}${ne.node?` (${ne.node})`:""}, bonded on top`,r.num.tr?`${No(r.num.tr)} transistors in all \xB7 stacked with hybrid bonding`:"Stacked with hybrid bonding, copper to copper","heat",[0,21*C,0]);a.forEach(([re,se,ce,de])=>{for(let Pe=0;Pe<F;Pe++)for(let ht=0;ht<q;ht++){let[Ne,$e]=_(re+(Pe-(F-1)/2)*(ce/F),se+(ht-(q-1)/2)*(de/q)),tt=un(ce/F-1,de/q-1,.7,D==="asic"?"asic":"gpu",ne.tag||"XCD");tt.position.x=Ne,tt.position.z=$e,tt.position.y+=z+.9,B.group.add(tt)}}),i.push(B)}if(l.length){let F=l.filter(B=>B[2]>.5),q=F.every(B=>B[5]==="blank"),ie=st("io",t.extraTitle||(q?`Structural dies \xD7${F.length}`:t.io?"Link chiplets":`I/O and network chiplets \xD7${F.length}`),t.extraDetail||(q?"Small extra dies that fill out the package":t.io?"NVLink 6 to the other 71 GPUs, NVLink-C2C to the CPU":"The wiring to memory, the network and the other chips"),null,[0,13*C,0]);F.forEach(([B,re,se,ce,de,Pe])=>{let[ht,Ne]=_(B,re),$e=un(se,ce,.7,"io",Pe);$e.position.x=ht,$e.position.z=Ne,$e.position.y+=z,ie.group.add($e)}),i.push(ie)}if(o){let F=o.active||o.n,q=o.gb?`${o.gb} GB each`:"capacity not disclosed",ie=st("hbm",`${o.gen} stacks \xD7${o.n}`,`${q} \xB7 ${o.high} DRAM layers high${F<o.n?` \xB7 ${F} of ${o.n} in use`:""}`,"memory",[0,13*C,0],{stacks:[]});c.forEach(([B,re],se)=>{let[ce,de]=_(B,re),Pe=z_(o,ce,de,se>=F);Pe.g.position.y=z,ie.group.add(Pe.g),ie.stacks.push(Pe)}),ie.tick=B=>ie.stacks.forEach(re=>re.layers.forEach(se=>{se.position.y=se.userData.y0+se.userData.i*B*.55})),i.push(ie)}if(!N){let F=st("lid","Lid",r.num.pw?`A metal heat spreader that carries ${nr(r.num.pw)} W off the dies`:"A metal heat spreader that carries the heat off the dies","heat",[0,30*C,-6*C],{fade:!0});F.group.add(mi(R+6,2.2,y+6,.6,Fe.lid(),0,z+1.6,0)),i.push(F)}return{layers:i,size:[b,L],k:C}}function V_(r){let e=r.geo,t=[],[i,n]=e.board,s=i/170,o=e.module,a=e.boardTitle||(o?"Compute module":e.low?"Low-profile PCIe card":"Full-size PCIe card"),c=e.boardDetail||(e.sata?"Built to slide into a server\u2019s drive bay":o?"The board the chip and its memory sit on":r.fam==="nv"?"Plugs into a server\u2019s PCIe slot; no NVLink":"Plugs into a server\u2019s PCIe slot"),l=st("board",a,c,null,[0,0,0]);l.group.add(Bt(i,1.6,n,Fe.pcb()));let u=new et;if(!o){let E=new er(new It(1.1,.2,7),Fe.gold(),60);for(let w=0;w<60;w++)u.position.set(-i*.3+w*1.6,1.7,n/2-3.5),u.updateMatrix(),E.setMatrixAt(w,u.matrix);l.group.add(E),l.group.add(Bt(2,e.low?60:100,n,Fe.steel(),i/2+1,-20,0))}t.push(l);let h=e.gx??-i*.08,d=-n*.05,p=H_(r),g=dm(r),x=e.dies||1,m=st("die",`${e.dieName} ${p}${x>1?` \xD7${x}`:""}`,[r.num.tr&&`${No(r.num.tr)} transistors`,r.num.node,e.sram&&`${e.sram>=1e3?nr(e.sram/1e3)+" GB":e.sram+" MB"} of SRAM on chip`].filter(Boolean).join(" \xB7 ")||"Design details not published",pm(r),[0,10*s,0]);for(let E=0;E<x;E++){let w=h+(E-(x-1)/2)*(e.die[0]+24);m.group.add(mi(e.die[0]+16,1.4,e.die[1]+16,.5,Fe.sub(),w,1.6,d));let R=un(e.die[0],e.die[1],.9,g,e.dieName);R.position.set(w,R.position.y+3,d),m.group.add(R)}if(t.push(m),e.mem){let E=st("mem",`${e.mem.title||"Memory chips"} \xD7${e.mem.n}`,e.mem.label,"memory",[0,10*s,0]),w=e.mem.n,[R,y]=e.mem.size||[14,12];if(w<=12&&x===1){let _=Math.max(e.die[0],e.die[1])/2+22;for(let b=0;b<w;b++){let L=b/w*Math.PI*2+Math.PI/w;E.group.add(mi(R,1.1,y,.3,Fe.dark(),h+Math.cos(L)*_*1.3,1.6,d+Math.sin(L)*_*.72))}}else{let _=Math.ceil(w/2),b=Math.min(R+3,i*.9/_);for(let L=0;L<w;L++){let C=L<_?-1:1,N=L<_?L:L-_,O=C<0?_:w-_;E.group.add(mi(Math.min(R,b-2),1.1,y,.3,Fe.dark(),h-(O-1)*b/2+N*b,1.6,d+C*(e.die[1]/2+8+y/2+4)))}}t.push(E)}let f=i*.86,S=n*.86;if(e.cooler==="plate"){let E=st("cooler","Cold plate",r.num.pw?`Liquid carries ${nr(r.num.pw)} W off the chip`:"Liquid carries the heat off the chip","heat",[0,40*s,-10*s],{fade:!0});E.group.add(mi(f*.7,6,S*.8,1.2,Fe.copper(),h,6,d)),t.push(E)}else if(e.cooler!=="none"){let E=st("cooler",e.cooler==="shroud"?"Heatsink and shroud":"Heatsink",r.num.pw?`Passive: the server\u2019s fans push air through it to shed ${nr(r.num.pw)} W`:"Passive: the server\u2019s fans push air through it","heat",[0,48*s,-10*s],{fade:!0}),w=Math.round(f/3.2);E.group.add(Bt(f,2,S,Fe.alu(),-i*.04,10,0));let R=new er(new It(.8,e.cooler==="shroud"?26:16,S),Fe.alu(),w);for(let y=0;y<w;y++)u.position.set(-i*.04-f/2+y*3.2,12+(e.cooler==="shroud"?13:8),0),u.updateMatrix(),R.setMatrixAt(y,u.matrix);E.group.add(R),e.cooler==="shroud"&&E.group.add(mi(f+6,32,S+6,2,Fe.ghost(Oi.dim),-i*.04,8,0)),t.push(E)}return{layers:t,size:[i,n],k:s}}function W_(r){let e=r.geo,t=[],i=e.grid||5,[n,s]=e.die,o=1.6,a=i*n+(i-1)*o,c=a/70,l=st("board","Power and I/O board","Power comes in from the top; data leaves through the edges",null,[0,0,0]);l.group.add(Bt(a+60,4,a+60,Fe.pcb())),t.push(l);let u=st("inter",e.carrier||"Fan-out wafer carrier",e.carrierDetail||"One reconstituted wafer wires all the dies to each other at full speed","backend",[0,8*c,0]);u.group.add(Bt(a+8,1,a+8,Fe.inter(),0,4,0)),t.push(u);let h=st("die",`${e.dieName} \xD7${i*i}`,[r.num.tr&&`${No(r.num.tr)} transistors each`,r.num.node,e.sram&&`${e.sram} MB of SRAM each`].filter(Boolean).join(" \xB7 "),"asic",[0,16*c,0]);for(let g=0;g<i;g++)for(let x=0;x<i;x++){let m=un(n,s,.9,"asic",e.dieName);m.position.x=(g-(i-1)/2)*(n+o),m.position.z=(x-(i-1)/2)*(s+o),m.position.y+=5,h.group.add(m)}t.push(h);let d=st("power",`Voltage regulators \xD7${i*i}`,e.powerDetail||"Each die gets its own power module, stacked straight on top","heat",[0,26*c,0]);for(let g=0;g<i;g++)for(let x=0;x<i;x++)d.group.add(mi(n*.8,5,s*.8,.6,Fe.dark(),(g-(i-1)/2)*(n+o),7,(x-(i-1)/2)*(s+o)));t.push(d);let p=st("plate","Cold plate",r.num.pw?`Water carries about ${nr(r.num.pw/1e3)} kW off the tile`:"Water carries the heat off the tile","heat",[0,40*c,-10*c],{fade:!0});return p.group.add(mi(a+16,10,a+16,2,Fe.copper(),0,14,0)),t.push(p),{layers:t,size:[a+60,a+60],k:c}}function X_(r){let e=r.geo,t=hn(e.gpu),i=[],n=250,s=160,o=2.4,a=st("board","Superchip board \xB7 NVLink-C2C",`The CPU and both GPUs share memory over NVLink-C2C at ${e.c2c}`,null,[0,0,0]);a.group.add(Bt(n,2,s,Fe.pcb()));for(let g of[-1,1]){let x=new nn([new A(-62,2.4,0),new A(-20,2.4,g*22),new A(40,2.4,g*38)]);a.group.add(new He(new vo(x,40,.9,6),Fe.glow(Oi.teal,2.2)))}i.push(a);let c=st("gpu",`${t.name.replace(" GPU","")} GPUs \xD72`,`${t.num.mem[0]} GB ${t.num.mem[1]} each at ${t.num.bw} TB/s`,"memory",[0,14*o,0]);for(let g of[-1,1]){let x=Lc(t,{bare:!0}),m=new ei;x.layers.forEach(S=>m.add(S.group));let f=x.layers.find(S=>S.key==="hbm");f&&f.tick&&f.tick(0),m.position.set(48,2,g*40),m.scale.setScalar(.92),c.group.add(m)}i.push(c);let l=st("cpu",`${e.cpu} CPU`,`${e.cpuCores} Arm cores \xB7 it feeds the GPUs and holds the overflow`,null,[0,14*o,0]);l.group.add(mi(44,1.6,44,.6,Fe.sub(),-70,2,0));let u=un(26,24,.9,"cpu",e.cpu);u.position.set(-70,u.position.y+3.6,0),l.group.add(u),i.push(l);let h=st("mem",e.cpu==="Vera"?"SOCAMM memory modules":"LPDDR5X memory",`${e.cpuMem} for the CPU, which the GPUs can reach too`,"memory",[0,14*o,0]);if(e.cpu==="Vera")for(let g of[-1,1])h.group.add(mi(90,3,16,.6,Fe.dark(),-70,2,g*46));else for(let g=0;g<16;g++){let x=g/16*Math.PI*2;h.group.add(mi(9,1.1,7,.3,Fe.dark(),-70+Math.cos(x)*34,2,Math.sin(x)*34))}i.push(h);let d=st("plate","Cold plates","Liquid runs over every chip: there are no fans on the hot parts","heat",[0,42*o,-14*o],{fade:!0});[[48,-40,70,66],[48,40,70,66],[-70,0,50,50]].forEach(([g,x,m,f])=>d.group.add(mi(m,7,f,1.5,Fe.copper(),g,9,x)));let p=new nn([new A(-110,18,0),new A(-70,18,0),new A(0,20,0),new A(48,18,-40),new A(48,18,40),new A(110,18,40)]);return d.group.add(new He(new vo(p,80,2.4,8),Fe.copper())),i.push(d),{layers:i,size:[n,s],k:o}}function q_(r){let e=r.geo,t=[],i=600,n=1100,s=2300,o=22,a=44.45,c=[...Array(4).fill("p"),...Array(10).fill("c"),...Array(9).fill("s"),...Array(8).fill("c"),...Array(4).fill("p")],l=320,u={p:[],c:[],s:[]};c.forEach((x,m)=>u[x].push(l+(c.length-1-m)*(a+4)));let h=(x,m,f,S,E,w,R)=>{let y=st(m,f,S,E,w,{trays:[]});u[x].forEach(_=>{let b=new ei;b.position.y=_,b.add(Bt(i-60,a-4,n-120,Fe.dark(),0,0,0)),b.add(Bt(i-64,a-10,2,Wt({color:2241094,roughness:.5,metalness:.6}),0,3,(n-120)/2+1));for(let L=0;L<6;L++)b.add(Bt(10,4,1,Fe.glow(R,2.4),-i/2+70+L*18,a/2-6,(n-120)/2+2.5));b.userData.y0=_,y.group.add(b),y.trays.push(b)}),y.tick=_=>y.trays.forEach((b,L)=>{b.position.y=b.userData.y0+(b.userData.y0-1100)*.22*_}),t.push(y)};h("c","compute","Compute trays \xD718",`2 superchips each: 4 GPUs and 2 ${e.cpu} CPUs a tray`,"ooms",[0,0,520],Oi.teal),h("s","switch","NVLink switch trays \xD79","Switch chips that wire every GPU to every other GPU in the rack","ooms",[0,0,300],Oi.beat),h("p","power","Power shelves",e.kw?`Turn the building\u2019s power into DC for about ${e.kw} kW of chips`:"Turn the building\u2019s power into DC for the trays","heat",[0,0,160],Oi.coral);let d=st("spine",e.spine==="cableless"?"NVLink spine \xB7 cable-free trays":"NVLink spine \xB7 copper cables",e.spine==="cableless"?"Trays plug straight into the backplane: no cables to route by hand":"Copper down the back of the rack links all 72 GPUs, no optics needed","ooms",[0,0,-420]);if(e.spine==="cableless"){d.group.add(Bt(i-80,1500,20,Fe.dark(),0,420,-(n/2)+30));for(let x=0;x<9;x++)d.group.add(Bt(i-120,6,4,Fe.glow(Oi.beat,1.2),0,520+x*150,-(n/2)+42))}else{let m=new er(new ns(4,4,1500,8),Wt({color:3095110,roughness:.6,metalness:.5}),36),f=new et;for(let S=0;S<36;S++)f.position.set(-i/2+60+S*((i-120)/35),1170,-(n/2)+40+S%3*12),f.updateMatrix(),m.setMatrixAt(S,f.matrix);d.group.add(m)}t.push(d);let p=st("frame","Rack and coolant manifold","Liquid in and out of every tray; the rack weighs well over a tonne","heat",[0,0,0],{fade:!0}),g=Fe.steel();for(let x of[-1,1])for(let m of[-1,1])p.group.add(Bt(30,s,30,g,x*(i/2-15),0,m*(n/2-15)));p.group.add(Bt(i,30,n,g,0,s-30,0)),p.group.add(Bt(i,60,n,g,0,0,0));for(let[x,m]of[[-1,Oi.teal],[1,Oi.coral]])p.group.add(Bt(26,1700,26,Fe.glow(m,.7),x*(i/2-60),300,-(n/2)+90));return t.push(p),{layers:t,size:[i,n],k:o,tall:s}}function Y_(r){let e=r.geo,t=[],i=e.side,n=4.2,s=r.num,o=st("board","Main board and power","Power comes in from the back, straight up into the wafer",null,[0,0,0]);o.group.add(Bt(i+90,6,i+90,Fe.pcb())),t.push(o);let a=st("wafer","The 300 mm wafer it\u2019s cut from","Cerebras keeps the biggest square that fits and drops the round edges",null,[0,30*n,0],{ghost:!0}),c=new He(new Ia(150,96),Fe.ghost(Oi.tealHi));c.rotation.x=-Math.PI/2,c.position.y=6.2,a.group.add(c);let l=new He(new ns(150,150,.4,96,1,!0),Fe.ghost(Oi.tealHi));l.position.y=6.2,a.group.add(l),t.push(a);let u=s.mem?`${nr(s.mem[0])} GB of SRAM`:"SRAM",h=st("wse",`${r.name} \xB7 ${e.grid[0]*e.grid[1]} dies as one chip`,`${No(s.tr)} transistors, ${nr(e.cores)} cores and ${u} on ${nr(46225)} mm\xB2`,"asic",[0,30*n,0]),d=Wt({color:16777215,map:hm(...e.grid),emissive:16777215,emissiveMap:hm(...e.grid),emissiveIntensity:.5,roughness:.3,metalness:.4}),p=new He(new It(i,1.4,i),[Fe.side(),Fe.side(),d,Fe.side(),Fe.side(),Fe.side()]);p.position.y=7,h.group.add(p),t.push(h);let g=st("scale","One H100 die, for scale","814 mm\xB2 against 46,225 mm\xB2: about 57 of them would fit","names",[0,30*n,0]),x=un(28.5,28.6,1.4,"gpu","GH100");x.position.set(i/2+26,x.position.y+6.4,-i/2+16),g.group.add(x),t.push(g);let m=st("plate","Cold plate",e.plate||"Water cools the whole wafer from above","heat",[0,70*n,-10*n],{fade:!0});m.group.add(mi(i+30,16,i+30,3,Fe.copper(),0,12,0));for(let f of[-1,1])m.group.add(new He(new ns(7,7,60,16),Fe.copper()).translateX(f*80).translateY(50));return t.push(m),{layers:t,size:[i+90,i+90],k:n}}function fm(r,e){let t=e||(r.ladder?r.ladder[0]:r.tmpl),i;t==="rack"?i=q_(r):t==="super"?i=X_(r):t==="gpu"?i=Lc(hn(r.geo.gpu)):r.tmpl==="card"?i=V_(r):r.tmpl==="wafer"?i=Y_(r):r.tmpl==="tile"?i=W_(r):i=Lc(r);let n=new ei;return i.layers.forEach((s,o)=>{s.i=o,n.add(s.group),s.group.traverse(a=>{(a.isMesh||a.isInstancedMesh)&&(a.userData.layer=s.key)})}),i.root=n,i.level=t,i.ref=t==="rack"?"person":"card",i}var ml={seen:{n:"Matches photos",d:"The maker or a teardown has shown the package. The number of dies and memory stacks, and where they sit, follow those pictures. Sizes are close, not exact."},specs:{n:"From the specs",d:"The maker has published how many dies and stacks there are, but I haven\u2019t matched the layout to a clear photo. Placement follows the usual arrangement."},inferred:{n:"Partly inferred",d:"Only totals are public, like 96 GB of HBM. Stack counts, die sizes or the board are worked out from those, or drawn generic."},outline:{n:"Announced only",d:"Not shipping yet, or never shown. Drawn in dashed outline from what\u2019s been said, or as a placeholder."}},mm=[["l","The layout"],["m","Memory"],["s","The silicon"],["p","Power and scale"],["t","The story"]],gm={nvHopper:["NVIDIA, Hopper architecture: 80 billion transistors on TSMC 4N, in H100 and H200","https://www.nvidia.com/en-in/data-center/technologies/hopper-architecture/"],nvHopperBlog:["NVIDIA, Hopper architecture in depth (Mar 2022)","https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/"],h100Toms:["Tom\u2019s Hardware on H100: six HBM sites, one a dummy","https://www.tomshardware.com/news/nvidia-hopper-h100-gpu-revealed-gtc-2022"],nvAmpereBlog:["NVIDIA, Ampere architecture in depth (May 2020)","https://developer.nvidia.com/blog/nvidia-ampere-architecture-in-depth"],a100Toms:["Tom\u2019s Hardware on A100: six HBM2 sites, five in use","https://www.tomshardware.com/news/nvidia-ampere-A100-gpu-7nm"],a100CB:["ComputerBase on GA100: 826 mm\xB2, one stack switched off","https://www.computerbase.de/2020-05/nvidia-ga100-ampere/"],t4TPU:["TechPowerUp, Tesla T4: TU104, 545 mm\xB2, 256-bit GDDR6","https://www.techpowerup.com/gpu-specs/tesla-t4.c3316"],t4Brief:["NVIDIA, T4 product brief","https://nvidia.com/content/dam/en-zz/Solutions/Data-Center/tesla-t4/t4-tensor-core-product-brief.pdf"],l40sSTH:["ServeTheHome on L40S: AD102, 608 mm\xB2, 384-bit GDDR6","https://www.servethehome.com/?p=71483"],l40TPU:["TechPowerUp, L40: the same AD102 die","https://techpowerup.com/gpu-specs/l40.c3959"],nvBlackwell:["NVIDIA, Blackwell architecture","https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/"],b200AT:["AnandTech on Blackwell going to two dies (Mar 2024)","https://www.anandtech.com/show/21310"],b200TI:["TechInsights, B200 floorplan analysis","https://www.techinsights.com/blog/nvidia-blackwell-b200-processor-floorplan-analysis"],b200IEEE:["IEEE Spectrum on B200\u2019s 1,600 mm\xB2 of silicon","https://spectrum.ieee.org/nvidia-blackwell"],nvH200:["NVIDIA, H200 specs","https://nvidia.com/h200"],h200STH:["ServeTheHome on H200: six stacks, likely 24 GB each","https://www.servethehome.com/nvidia-h200-launched-with-141gb-of-hbm3e-at-sc23/"],h200AT:["AnandTech on H200: a 6,144-bit bus, all six stacks on","https://www.anandtech.com/show/21136/nvidia-at-sc23-h200-accelerator-with-hbm3e-and-jupiter-supercomputer-for-2024"],b300Blog:["NVIDIA, inside Blackwell Ultra: eight 12-high stacks","https://developer.nvidia.com/blog/inside-nvidia-blackwell-ultra-the-chip-powering-the-ai-factory-era"],b300Reg:["The Register on Blackwell Ultra\u2019s 12-high stacks","https://www.theregister.com/2025/03/18/nvidia_blackwell_ultra/"],b300TomsHC:["Tom\u2019s Hardware on Blackwell Ultra\u2019s CoWoS-L package","https://www.tomshardware.com/pc-components/gpus/nvidia-shares-blackwell-ultras-secrets-nvfp4-boost-detailed-and-pcie-6-0-support"],rubinTpuSC:["TechPowerUp, the Vera Rubin superchip pictured (Oct 2025)","https://www.techpowerup.com/342380/nvidias-vera-rubin-superchip-system-pictured-for-the-first-time"],rubinIgor:["Igor\u2019s Lab: two compute dies, eight stacks, one or two I/O chiplets","https://www.igorslab.de/en/ruby-vera-and-the-1800-watt-question-nvidia-shows-its-future-and-sets-for-the-next-ki-storm/"],rubinSTH:["ServeTheHome on Rubin at CES 2026","https://www.servethehome.com/?p=94300"],ultraIgor:["Igor\u2019s Lab: reports that Rubin Ultra may shrink to two dies","https://www.igorslab.de/en/nvidia-rubin-ultra-four-die-scrapped-reversal/"],lpxReg:["The Register\u2019s LPX deep dive: SRAM only, made at Samsung","https://www.theregister.com/2026/03/19/nvidia_lpx_deep_dive/"],lpxIEEE:["IEEE Spectrum on Groq 3: 500 MB of SRAM, no HBM","https://spectrum.ieee.org/nvidia-groq-3"],cdna3:["AMD, CDNA 3 white paper: eight XCDs on four I/O dies","https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/white-papers/amd-cdna-3-white-paper.pdf"],mi300IEEE:["IEEE Spectrum on MI300\u2019s 3D stacking","https://spectrum.ieee.org/amd-mi300"],mi455Reg:["The Register: MI455X shown at CES with twelve HBM4 stacks","https://www.theregister.com/2026/01/07/mi500x_amd_ai/"],mi455STH:["ServeTheHome, MI455X deep dive: six stacks per fabric die","https://www.servethehome.com/amd-instinct-mi455x-deep-dive-cdna-5-marks-the-next-era-of-instinct/5/"],mi455Heise:["heise on MI455X: I/O chiplets above and below the compute","https://heise.de/-11133190"],mi455TPU:["TechPowerUp on CDNA 5: 8 XCDs, 2 I/O dies, 2 fabric dies","https://www.techpowerup.com/351006/"],mi455STH2:["ServeTheHome, MI455X on display at CES 2026","https://www.servethehome.com/amds-epyc-venice-instinct-mi455x-helios-hardware-on-display-for-first-time-at-ces-2026/"],gaudi3WP:["Intel, Gaudi 3 technical paper","https://www.presidio.com/wp-content/uploads/2025/06/gaudi-3-ai-accelerator-white-paper.pdf"],gaudi3HC:["Intel at Hot Chips 2024 on Gaudi 3","https://www.hc2024.hotchips.org/assets/program/conference/day1/60_HC2024.Intel.RomanKaplan.Gaudi3-0826.pdf"],gaudi3STH:["ServeTheHome, Gaudi 3 in hand beside Gaudi 2","https://www.servethehome.com/this-is-intel-gaudi-3-the-new-128gb-hbm2e-ai-chip-in-the-wild-intel-vision-2024/"],gaudiNP:["The Next Platform: Gaudi 2\u2019s six stacks, Gaudi 3\u2019s eight","https://www.nextplatform.com/ai/2024/04/09/with-gaudi-3-intel-can-sell-ai-accelerators-to-the-pytorch-masses/1640695"],tpu7NP:["The Next Platform on Ironwood: two chiplets, four stacks a side","https://www.nextplatform.com/2025/04/09/with-ironwood-tpu-google-pushes-the-ai-accelerator-to-the-floor/"],tpu7HC:["Google at Hot Chips 2025 on Ironwood","https://hc2025.hotchips.org/assets/program/conference/day2/61_Google_Ironwood-Final.pdf"],tpu7Blog:["Google Cloud, inside the Ironwood stack","https://cloud.google.com/blog/products/compute/inside-the-ironwood-tpu-codesigned-ai-stack"],tpuV4paper:["Jouppi et al., TPU v4 (ISCA 2023)","https://arxiv.org/abs/2304.01433"],tpuV4HC:["Google at Hot Chips 2023 on TPU v4","https://hc2023.hotchips.org/assets/program/conference/day2/ML%20training/HC2023.Session5.ML_Training.Google.Norm_Jouppi.Andy_Swing.Final_2023-08-25.pdf"],tpuLessons:["Jouppi et al., ten lessons from three TPU generations (2021)","https://www.cs.cmu.edu/~18742/papers/Jouppi2021.pdf"],trn3Toms2:["Tom\u2019s Hardware: two chiplets, each tied to two of four stacks","https://www.tomshardware.com/tech-industry/artificial-intelligence/amazon-launches-trainium3-ai-accelerator-competing-directly-against-blackwell-ultra-in-fp8-performance-new-trn3-gen2-ultraserver-takes-vertical-scaling-notes-from-nvidias-playbook"],trn3SA:["SemiAnalysis, Trainium3 deep dive","https://newsletter.semianalysis.com/p/aws-trainium3-deep-dive-a-potential"],maiaKlock:["Glenn Lockwood\u2019s notes on Maia 200: six stacks, from die photos","https://glennklockwood.com/garden/processors/maia-200"],maiaSTH:["ServeTheHome on Maia 200 at Hot Chips 2026","https://www.servethehome.com/?p=104037"],a910STH:["ServeTheHome on Ascend 910 at Hot Chips 2019","https://www.servethehome.com/huawei-ascend-910-provides-a-nvidia-ai-training-alternative/"],a910HC:["Huawei at Hot Chips 31 on Da Vinci and Ascend 910","https://www.old.hotchips.org/hc31/HC31_1.11_Huawei.Davinci.HengLiao_v4.0.pdf"],a910Toms:["Tom\u2019s Hardware on Ascend 910 and 910B die shots","https://www.tomshardware.com/tech-industry/artificial-intelligence/huaweis-homegrown-ai-chip-examined-chinese-fab-smic-produced-ascend-910b-is-massively-different-from-the-tsmc-produced-ascend-910"],a910AT:["AnandTech live blog, Hot Chips 31: Ascend 910 at 350 W","https://www.anandtech.com/show/14756"]},_m={p100:{sure:"seen",src:[["nvP100blog","lsm"],["nvP100","mp"],["nvNames","t"]]},v100:{sure:"seen",src:[["nvV100toms","ls"],["nvV100","mpt"],["nvNames","t"]]},t4:{sure:"specs",src:[["t4TPU","lsm"],["t4Brief","mp"],["nvT4","p"],["nvNames","t"]]},a100:{sure:"seen",src:[["a100Toms","lm"],["nvAmpereBlog","sl"],["a100CB","ls"],["nvA100","mp"],["nvNames","t"]]},l40s:{sure:"specs",src:[["l40sSTH","smp"],["l40TPU","ls"],["nvL40s","mp"],["nvNames","t"]]},h100:{sure:"seen",src:[["h100Toms","lmsp"],["nvHopperBlog","ls"],["metaH100","t"],["nvNames","t"]]},h200:{sure:"seen",src:[["h200STH","lm"],["h200AT","m"],["nvH200","mp"],["nvHopper","st"],["nvNames","t"]]},b200:{sure:"seen",src:[["b200Toms","lmsp"],["b200AT","ls"],["b200TI","s"],["b200IEEE","s"],["nvBlackwell","st"],["nvNames","t"]]},gb200:{sure:"seen",src:[["gb200","lmp"],["nvBlackwell","s"],["nvNames","t"]]},b300:{sure:"seen",src:[["b300Blog","lms"],["b300TomsHC","l"],["b300Toms","mp"],["b300Reg","m"],["nvNames","t"]]},vr:{sure:"seen",src:[["vrNvl","lmpt"],["rubinTom","lmt"],["rubinSA","l"],["rubinWcc","s"],["rubinTpu","s"]]},rubin:{sure:"seen",src:[["rubinTpu","ls"],["rubinTpuSC","lm"],["rubinIgor","lt"],["rubinSA","l"],["rubinSTH","s"],["vrNvl","mp"]]},rubinultra:{sure:"outline",src:[["roadmapToms","lm"],["roadmapHPC","p"],["kyberDecoder","pt"],["ultraIgor","l"]]},feynman:{sure:"outline",src:[["roadmapToms","l"],["feynmanTT","lt"]]},groq3:{sure:"specs",src:[["lpx","mp"],["lpxTom","lst"],["lpxReg","l"],["lpxIEEE","m"],["lpxWcc","s"]]},mi250x:{sure:"seen",src:[["mi250xHC","ls"],["mi250x","mpt"]]},mi300x:{sure:"seen",src:[["cdna3","ls"],["mi300xToms","lmspt"],["mi300IEEE","l"],["mi300x","mp"]]},mi325x:{sure:"seen",src:[["cdna3","l"],["mi325x","msp"],["mi325xReg","mt"]]},mi355x:{sure:"seen",src:[["cdna4","lst"],["mi355x","mpt"]]},mi455x:{sure:"seen",src:[["mi455STH2","l"],["mi455Reg","lm"],["mi455Heise","l"],["mi455STH","m"],["mi455Tom","lst"],["mi455TPU","s"],["mi455","m"],["helios","p"]]},mi500:{sure:"outline",src:[["mi500HPC","lt"],["advAI26","t"]]},gaudi2:{sure:"specs",src:[["gaudiNP","lm"],["gaudiAT","mps"],["gaudi3Toms","t"]]},gaudi3:{sure:"seen",src:[["gaudi3STH","l"],["gaudi3WP","ls"],["gaudi3HC","lp"],["gaudi3Toms","lm"],["gaudiAT","smt"]]},crescent:{sure:"inferred",src:[["crescentToms","lst"],["crescentIntel","m"],["crescentTS","mp"]]},jaguar:{sure:"outline",src:[["intelRoadmap","t"]]},qai100:{sure:"inferred",src:[["qai100","mp"],["qai100AT","lst"]]},ai200:{sure:"inferred",src:[["qcomAI200","mt"],["qcomDC","p"],["qcomToms","m"]]},ai250:{sure:"outline",src:[["qcomAI200","mt"],["qcomDC","p"]]},tpu1:{sure:"specs",src:[["tpu1","lsmpt"],["tpuWiki","t"]]},tpu2:{sure:"inferred",src:[["tpuLessons","lmt"],["tpuWiki","mps"]]},tpu3:{sure:"inferred",src:[["tpuV3","mp"],["tpuLessons","lt"],["tpuWiki","p"]]},tpu4:{sure:"inferred",src:[["tpuV4","mp"],["tpuV4paper","lsp"],["tpuV4HC","ls"],["tpuWiki","t"]]},tpu5e:{sure:"inferred",src:[["tpuV5e","mpt"]]},tpu5p:{sure:"inferred",src:[["tpuV5p","mpt"]]},tpu6e:{sure:"inferred",src:[["tpuV6e","mpt"]]},tpu7:{sure:"seen",src:[["tpu7NP","lm"],["tpu7HC","lmp"],["tpu7Blog","mp"],["tpu7","mpt"]]},tpu8t:{sure:"inferred",src:[["tpu8","lmspt"],["tpu8Tom","mt"]]},tpu8i:{sure:"inferred",src:[["tpu8","lmspt"],["tpu8Tom","mt"]]},inf1:{sure:"inferred",src:[["inf","mpt"],["awsNP","t"]]},trn1:{sure:"inferred",src:[["awsNP","mpt"],["trn2SA","t"]]},inf2:{sure:"inferred",src:[["inf2Doc","mp"],["inf","m"],["trn2SA","t"]]},trn2:{sure:"seen",src:[["trn2SA","lt"],["trn2","ms"],["trn2Aws","mp"]]},trn3:{sure:"specs",src:[["trn3Toms2","lms"],["trn3Tom","l"],["trn3","mp"],["trn3SA","pt"]]},trn4:{sure:"outline",src:[["trn4SA","lm"],["trn4Reg","pt"],["trn3","m"]]},maia100:{sure:"seen",src:[["maia100HC","lmsp"],["maia100TPU","lmt"],["maiaNP","t"]]},maia200:{sure:"seen",src:[["maiaKlock","lm"],["maiaSTH","lmp"],["maia","msp"],["maiaDeep","mt"]]},maia300:{sure:"outline",src:[["maia300SR","lmp"],["maia300NP","lt"],["maia300","ms"]]},mtia1:{sure:"specs",src:[["mtia1","lmspt"],["mtiaReg","m"]]},mtia2:{sure:"specs",src:[["mtia2","lmsp"],["mtiaSTH","l"],["mtiaReg","mt"]]},mtia300:{sure:"inferred",src:[["mtia","lmt"],["mtiaBB","t"]]},mtia400:{sure:"specs",src:[["mtiaHeise","l"],["mtia","lmpt"],["mtiaHpc","m"]]},mtia450:{sure:"outline",src:[["mtia","lmpt"],["mtiaBB","t"]]},mtia500:{sure:"outline",src:[["mtia","lmpt"],["mtiaBB","t"]]},jalapeno:{sure:"seen",src:[["jalapeno","lst"],["jalDCD","p"]]},jalapeno2:{sure:"outline",src:[["jalHH","t"],["jalapeno","t"]]},dojo:{sure:"seen",src:[["dojoHPC","lsmp"],["dojoSA","l"],["dojoWiki","t"],["dojo3Toms","t"]]},ai5:{sure:"inferred",src:[["ai5Wcc","ls"],["ai5Toms","t"],["ai5TR","mt"]]},ai6:{sure:"outline",src:[["ai5Wcc","t"],["dojo3TPU","t"]]},dojo3:{sure:"outline",src:[["dojo3TPU","l"],["dojo3Toms","t"]]},baltra:{sure:"outline",src:[["baltraToms","t"],["baltraTR","st"],["bcmTT","t"]]},xai:{sure:"outline",src:[["bcmTT","t"]]},bytedance:{sure:"outline",src:[["bcmTT","t"],["asicToms","t"],["cambQ1","t"]]},wse1:{sure:"seen",src:[["wse1","lsmp"],["wseGens","lsm"],["wse2AT","t"]]},wse2:{sure:"seen",src:[["wseGens","lsmp"],["wse2AT","lsmt"]]},wse3:{sure:"seen",src:[["wseGens","lsmp"],["wse3NP","lsmt"]]},wse3t:{sure:"seen",src:[["cerebras","lms"],["cerebrasSR","mpt"],["cerebrasSA","l"]]},sn40l:{sure:"inferred",src:[["sn40l","lmsp"],["sn40lArx","lmt"]]},sn50:{sure:"inferred",src:[["sn50","t"],["sn50HPC","pt"]]},sohu:{sure:"inferred",src:[["etched","mt"],["etchedTT","s"],["etchedSacra","t"]]},blackhole:{sure:"inferred",src:[["ttBH","lmp"],["ttGalaxy","pt"]]},corsair:{sure:"seen",src:[["dmxTR","lm"],["dmxNS","mt"]]},raptor:{sure:"outline",src:[["raptorNP","lmst"],["raptorSR","p"]]},asimov:{sure:"outline",src:[["asimov","mp"],["asimovReg","mt"],["asimovSN","s"],["asimovJPR","t"]]},ascend910:{sure:"seen",src:[["a910STH","l"],["a910HC","lms"],["a910Toms","ls"],["a910AT","p"],["cset910","st"],["gk910","m"]]},ascend910b:{sure:"inferred",src:[["a910Toms","ls"],["cset910","st"],["ascend910B","mp"]]},ascend910c:{sure:"specs",src:[["cm384SA","lst"],["cm384","mp"],["gk910","m"]]},ascend950:{sure:"specs",src:[["ascendPic","l"],["ascend","mp"],["ascendTom","m"],["epochHuawei","t"]]},ascend950dt:{sure:"specs",src:[["hwKeynote","mp"],["hwReg","m"],["epochHuawei","t"]]},ascend960:{sure:"outline",src:[["hwReg","mp"],["hwToms26","t"],["hwNPO","p"]]},ascend970:{sure:"outline",src:[["hwReg","m"],["hwToms26","t"],["hwRCR","t"]]},zhenwu810e:{sure:"inferred",src:[["zhenwuSCMP","t"],["zhenwuTF","m"],["zhenwuCX","t"],["zhenwuSMM","t"]]},m890:{sure:"inferred",src:[["m890","mt"]]},p800:{sure:"inferred",src:[["kunlunUDN","m"],["kunlunTMT","p"],["kunlunReuters","t"]]},m100:{sure:"inferred",src:[["kunlunUDN","t"],["kunlunReg","t"]]},br100:{sure:"seen",src:[["birenHPC","lsmp"],["birenToms","smt"]]},siyuan590:{sure:"inferred",src:[["cambTF","m"],["cambToms","st"],["cambTBC","t"]]},siyuan690:{sure:"inferred",src:[["cambTF","t"],["cambToms","st"]]},s5000:{sure:"inferred",src:[["mtS5000","mpt"],["mtS5000cn","m"],["cnGpuTF","t"]]},c600:{sure:"inferred",src:[["metaxTF","m"],["metaxSCMP","t"]]},atommax:{sure:"specs",src:[["atomMax","mp"],["atomCC","lms"],["rebelJPR","t"]]},rebel100:{sure:"specs",src:[["rebel","lms"],["rebelSyn","lt"],["rebelJPR","t"]]},rngd:{sure:"specs",src:[["rngd","mp"],["rngdSTH","lst"],["furiosaNP","t"]]},furiosa3:{sure:"outline",src:[["furiosa3","mst"],["furiosaNP","t"]]}};var K_={...sm,...gm},vt=(r,e=document)=>e.querySelector(r),pn=(r,e=document)=>[...e.querySelectorAll(r)],fn=matchMedia("(prefers-reduced-motion: reduce)").matches,Br=r=>r.toLocaleString("en-US"),lt=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),xl=(r,e,t)=>Math.min(t,Math.max(e,r)),Sm=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,bm=Pc.filter(r=>!r.hidden),vl=lm.map(r=>({...r,chips:bm.filter(e=>e.fam===r.k).sort((e,t)=>e.year-t.year||!!e.ghost-!!t.ghost)})).filter(r=>r.chips.length),Fo=vl.flatMap(r=>r.chips),Oo=vt("#stage"),Ei=vt("#cv"),Nc=vt("#labels"),ki;try{ki=new Po({canvas:Ei,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("no-gl")}var Gi=new Qr,Kt=new Rt(32,1,1,4e4),ci,xs,xm;if(ki){ki.setPixelRatio(Math.min(devicePixelRatio,2)),ki.toneMapping=Sr,ki.toneMappingExposure=.95,ki.outputColorSpace=Lt,ki.setClearColor(264723,1);let r=new Nr(ki);Gi.environment=r.fromScene(new cl,.04).texture,Gi.add(new bo(12374758,462877,.55));let e=new wo(16777215,1.6);e.position.set(1,2.2,1.4),Gi.add(e);let t=new ln(4183752,0,0,0);t.intensity=3,Gi.add(t),Gi.userData.rim=t,ci=new ll(Kt,Ei),ci.enableDamping=!0,ci.dampingFactor=.08,ci.enablePan=!1,ci.autoRotateSpeed=.55,xs=new dl(ki),xs.addPass(new pl(Gi,Kt)),xm=new _s(new te(256,256),.32,.4,.9),xs.addPass(xm),xs.addPass(new fl)}var gl=new dt({transparent:!0,depthWrite:!1,uniforms:{step:{value:10},big:{value:50},fade:{value:300}},vertexShader:"varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position,1.); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vP; uniform float step; uniform float big; uniform float fade;
    float ln(vec2 p, float s){ vec2 g = abs(fract(p / s - .5) - .5) / fwidth(p / s); return 1. - min(min(g.x, g.y), 1.); }
    void main(){ float a = ln(vP, step) * .16 + ln(vP, big) * .3; float r = length(vP) / fade; a *= smoothstep(1., .2, r);
      gl_FragColor = vec4(vec3(.42,.62,.78), a); }`}),Ml=new He(new Pr(1,1),gl);Ml.rotation.x=-Math.PI/2;Gi.add(Ml);var Fc=new Ui({color:10466244,transparent:!0,opacity:.22,depthWrite:!1}),Sl=new He(new ms(85.6,.76,53.98,2,3),Fc),mn=new ei;mn.add(new He(new La(170,1120,6,16),Fc).translateY(730));mn.add(new He(new as(120,16,12),Fc).translateY(1580));Gi.add(Sl,mn);var be={chip:null,level:null,view:null,e:0,target:1,focus:null,pin:null,last:performance.now(),idle:0,labels:[]},bl=vt("#ex"),wl=vt("#exBtn");function $_(r){let e=r.k||1,t=[];r.root.traverse(i=>{if(!(i.isMesh||i.isInstancedMesh))return;let n=new Ui({color:4183752,transparent:!0,opacity:i.isInstancedMesh?.025:.055,depthWrite:!1});if(n.userData.ghost=!0,i.material=n,i.isInstancedMesh||i.userData.thin)return;let s=new _o(new Ba(i.geometry,25),new So({color:9300191,dashSize:.9*e,gapSize:.65*e,transparent:!0,opacity:.62,depthWrite:!1}));s.computeLineDistances(),s.userData.layer=i.userData.layer,t.push([i,s])}),t.forEach(([i,n])=>i.add(n))}function vs(r,e,t){let i=hn(r)||bm[0];be.view&&(Gi.remove(be.view.root),be.view.root.traverse(o=>{o.geometry&&o.geometry.dispose()})),be.chip=i,be.level=e||(i.ladder?i.ladder[0]:null);let n=fm(i,be.level);i.ghost&&$_(n),be.view=n,Gi.add(n.root),n.root.traverse(o=>{o.material&&[].concat(o.material).forEach(a=>{a.transparent=!0,a.userData.o=a.opacity})}),n.layers.forEach(o=>{o.group.position.set(0,0,0),o.tick&&o.tick(1);let a=new ii().setFromObject(o.group);o.anchor=new A(a.max.x,(a.min.y+a.max.y)/2,(a.min.z+a.max.z)/2),o.tick&&o.tick(0)}),wm(t),be.e=fn?1:0,be.target=1,bl.value=100,Z_(),j_(),sx();let s=i.name+(be.level&&be.level!=="rack"?` \xB7 ${be.level==="super"?"superchip":"GPU"}`:"");Ei.setAttribute("aria-label",`A 3D model of ${s}, pulled apart into ${n.layers.length} layers. Drag to turn it.`),document.title=`${i.name} \xB7 Chips, exploded \xB7 Andrew Ngai`,history.replaceState(null,"",`#${i.id}${be.level&&i.ladder&&be.level!==i.ladder[0]?"-"+be.level:""}`)}var oi={from:null,to:null,t0:0,tFrom:new A,tTo:new A};function wm(r){let e=be.view;e.layers.forEach(S=>{S.group.position.copy(S.off),S.tick&&S.tick(1)});let t=new ii().setFromObject(e.root);e.layers.forEach(S=>{S.group.position.set(0,0,0),S.tick&&S.tick(0)});let i=t.getCenter(new A),n=t.getSize(new A),s=e.level==="rack";Ml.position.set(i.x,t.min.y-(s?2:1.5),i.z);let o=Math.max(n.x,n.z)*2.6+(s?3e3:200);Ml.scale.set(o,o,1),gl.uniforms.step.value=s?100:n.x>250?20:10,gl.uniforms.big.value=s?500:n.x>250?100:50,gl.uniforms.fade.value=o*.42,Sl.visible=!s,mn.visible=s,s?mn.position.set(t.max.x+520,t.min.y,t.max.z-150):Sl.position.set(t.max.x+60,t.min.y-1,t.max.z-30),Gi.userData.rim&&Gi.userData.rim.position.set(i.x-n.x,i.y+n.y,i.z-n.z*1.4);let a=s?new A(1,.42,1.3).normalize():new A(.62,.78,1).normalize(),c=n.length()/2,l=Math.max(1,Ei.clientWidth),u=Math.max(1,Ei.clientHeight),h=ym(l,u);Kt.setViewOffset(l,u,l/2-(h.x0+h.x1)/2,u/2-(h.y0+h.y1)/2,l,u);let d=Math.tan(Kt.fov*Math.PI/360),p=2*Math.atan(d*(h.y1-h.y0)/u),g=2*Math.atan(d*(h.x1-h.x0)/u),x=c/Math.sin(Math.min(p,g)/2)*.98,m=i.clone(),f=m.clone().addScaledVector(a,x);if(Kt.near=x/50,Kt.far=x*20,Kt.updateProjectionMatrix(),!ci){Kt.position.copy(f),Kt.lookAt(m);return}if(ci.minDistance=x*.35,ci.maxDistance=x*2.4,r||fn||!oi.to){Kt.position.copy(f),ci.target.copy(m),oi.to=f;return}oi.from=Kt.position.clone(),oi.to=f,oi.tFrom.copy(ci.target),oi.tTo.copy(m),oi.t0=performance.now()}function ym(r,e){let t=Oo.getBoundingClientRect(),i=vt("#spec").getBoundingClientRect(),n=vt("#dock").getBoundingClientRect(),s=vt(".title").getBoundingClientRect();if(innerWidth<=860)return{x0:8,y0:Math.min(e*.45,s.bottom-t.top+6),x1:r-8,y1:e-8};let o=vt(".cx-coach"),a=o&&o.offsetParent?o.getBoundingClientRect().top:n.top;return{x0:Math.min(r*.3,(s.right-t.left)*(e<820?.62:.45)),y0:Math.max(0,s.top-t.top),x1:i.left-t.left-14,y1:a-t.top-12}}function Z_(){Nc.innerHTML="";let r=document.createElement("div");r.className="cl ref",r.innerHTML=be.view.ref==="person"?"<b>A person, 1.75 m</b>":"<b>A credit card, for scale</b>",Nc.appendChild(r),be.refEl=r,be.labels=be.view.layers.map(e=>{let t=document.createElement("div");return t.className="cl",t.dataset.k=e.key,t.innerHTML=`<b>${lt(e.title)}</b><span>${lt(e.detail)}</span>`,Nc.appendChild(t),{l:e,el:t,x:0,y:0}})}var Zi=new A;function J_(){let r=Ei.clientWidth,e=Ei.clientHeight,t=[];be.labels.forEach(o=>{let a=o.l.f||0;Zi.copy(o.l.anchor).add(o.l.group.position).project(Kt);let c=(Zi.x*.5+.5)*r,l=(-Zi.y*.5+.5)*e,u=a>.6&&Zi.z<1&&c>-40&&c<r+40;o.show=u,o.x=c,o.y=l,u&&t.push(o)}),t.sort((o,a)=>o.y-a.y);let i=-1e9;t.forEach(o=>{o.ty=Math.max(o.y,i),i=o.ty+o.el.offsetHeight+5});let n=ym(r,e),s=n.y1+14;for(let o=t.length-1;o>=0;o--){let a=t[o];a.ty=Math.max(Math.min(a.ty,s-a.el.offsetHeight),Math.min(a.ty,n.y0+40),a.y-60),s=a.ty-5}if(be.refEl){let o=be.view.ref==="person"?mn:Sl;Zi.copy(o.position),o===mn?Zi.y+=1900:Zi.y+=4,Zi.project(Kt);let a=(Zi.x*.5+.5)*r,c=(-Zi.y*.5+.5)*e,l=Zi.z<1&&a>0&&a<n.x1&&c>n.y0&&c<n.y1;be.refEl.style.opacity=l?.8:0,be.refEl.style.transform=`translate(${(a-be.refEl.offsetWidth/2).toFixed(1)}px, ${(c-30).toFixed(1)}px)`}be.labels.forEach(o=>{let a=o.el.style;if(!o.show){a.opacity=0;return}let c=o.el.offsetWidth,l=o.x+18+c>n.x1+30;o.el.classList.toggle("flip",l);let u=l?Math.max(4,o.x-18-c):o.x+18;a.opacity=be.focus&&be.focus!==o.l.key?.25:1,a.transform=`translate(${u.toFixed(1)}px, ${(o.ty-9).toFixed(1)}px)`,a.setProperty("--lead",`${(o.ty-o.y).toFixed(1)}px`),o.el.classList.toggle("on",be.focus===o.l.key)})}function Q_(){let r=be.view.layers,e=r.length,t=.07,i=1+t*(e-1);r.forEach((n,s)=>{let o=e-1-s,a=Sm(xl(be.e*i-t*o,0,1));n.f=a,n.group.position.copy(n.off).multiplyScalar(a),n.tick&&n.tick(a);let c=n.fade?1-.7*a:1,l=be.focus&&be.focus!==n.key?.12:1;n.group.traverse(u=>{u.material&&[].concat(u.material).forEach(h=>{h.opacity=(h.userData.o??1)*c*l,h.depthWrite=h.opacity>.9})})})}var vm=new To,Tm=new te,yl=null;Ei.addEventListener("pointermove",r=>{let e=Ei.getBoundingClientRect();Tm.set((r.clientX-e.left)/e.width*2-1,-(r.clientY-e.top)/e.height*2+1),yl=!0});Ei.addEventListener("pointerleave",()=>{yl=null,dn(be.pin)});var _l=null;Ei.addEventListener("pointerdown",r=>{_l=[r.clientX,r.clientY],be.idle=0});Ei.addEventListener("pointerup",r=>{if(!_l||Math.hypot(r.clientX-_l[0],r.clientY-_l[1])>6)return;let e=Em();be.pin=e&&be.pin!==e?e:null,dn(be.pin)});function Em(){if(!be.view)return null;vm.setFromCamera(Tm,Kt);let r=vm.intersectObject(be.view.root,!0).find(e=>{let t=[].concat(e.object.material)[0];return t&&(t.opacity>.3||t.userData.ghost&&t.opacity>.02)&&e.object.userData.layer});return r?r.object.userData.layer:null}function dn(r){be.focus=r||null,pn(".cx-layer").forEach(e=>e.classList.toggle("on",e.dataset.k===be.focus)),Ei.style.cursor=r?"pointer":""}function Uc(r,e,t,i){return r==null?0:xl(i?(Math.log10(r)-Math.log10(e))/(Math.log10(t)-Math.log10(e)):r/t,.02,1)*100}function j_(){let r=be.chip,e=be.view,t=r.num,i=["var(--beat)","var(--teal)","var(--coral)"],n=h=>{let d=0,p="";for(let[[g],x]of r.parts.map((m,f)=>[m,f])){let m=h.indexOf(g,d);if(m<0)return null;p+=lt(h.slice(d,m))+`<span style="--c:${i[x%3]}">${lt(g)}</span>`,d=m+g.length}return p+lt(h.slice(d))},s=n(r.name)||r.sub&&n(`${r.sub} ${r.name}`)||r.parts.map(([h],d)=>`<span style="--c:${i[d%3]}">${lt(h)}</span>`).join(" "),o=r.ladder?`<div class="cx-ladder" role="group" aria-label="Zoom level">${r.ladder.map(h=>`<button type="button" data-l="${h}" aria-pressed="${h===be.level}">${{rack:"The rack",super:"A superchip",gpu:"One GPU"}[h]}</button>`).join("")}</div>`:"",a=[...e.layers].reverse().map(h=>`<li class="cx-layer" data-k="${h.key}"><button type="button"><b>${lt(h.title)}</b><span>${lt(h.detail)}</span></button>${h.link?`<a href="../../#${h.link[0]}" class="cx-th">${lt(h.link[1])}</a>`:""}</li>`).join(""),c=t.mem?t.mem[0]<1?`${Math.round(t.mem[0]*1e3)} MB`:t.mem[0]>=1e3?`${Br(t.mem[0]/1e3)} TB`:`${Br(t.mem[0])} GB`:"Not disclosed",l=t.bw==null?"Not disclosed":t.bw>=1e3?`${Br(t.bw/1e3)} PB/s`:`${t.bw<.1?t.bw.toFixed(3):t.bw<1?t.bw.toFixed(2):Br(t.bw)} TB/s`,u=[t.tr&&(t.tr>=1e3?`${Br(t.tr/1e3)} trillion transistors`:`${Br(t.tr)}B transistors`),t.node,t.pw&&`${Br(t.pw)} W`,t.rack].filter(Boolean);vt("#spec").innerHTML=`
    <p class="cx-k">${lt(r.maker)} \xB7 ${lt(r.yearTxt||r.year)}${r.sub?` \xB7 ${lt(r.sub)}`:""}</p>
    <h2 class="cx-name">${s}</h2>
    <p class="cx-role">${lt(r.role)}</p>
    ${o}
    ${r.ghost?`<p class="cx-soon"><b>${lt(r.when||"Announced, not shipping yet.")}</b> Drawn in outline from what\u2019s been said so far.</p>`:""}
    <p class="cx-take">${lt(r.take)}</p>
    <dl class="cx-nums">
      <div><dt>Memory</dt><dd><i class="log" style="--w:${t.mem?Uc(t.mem[0],.1,2048,!0):0}%"></i><b>${c}</b><small>${t.mem?lt(t.mem[1]):""}</small></dd></div>
      <div><dt>Bandwidth</dt><dd><i class="log" style="--w:${Uc(t.bw,.03,5e4,!0)}%"></i><b>${l}</b><small>${t.bw?"log scale":""}</small></dd></div>
      <div><dt>Act as one</dt><dd><i class="log" style="--w:${t.one?Uc(t.one[0],1,2e4,!0):0}%"></i><b>${t.one?Br(t.one[0]):"\u2014"}</b><small>${t.one?lt(t.one[1]):"not published"}</small></dd></div>
    </dl>
    ${u.length?`<p class="cx-facts">${u.map(lt).join(" \xB7 ")}</p>`:""}
    <h3 class="cx-h">What you\u2019re looking at <span>top to bottom</span></h3>
    <ol class="cx-layers">${a}</ol>
    ${ex(r)}`,pn(".cx-ladder button").forEach(h=>h.addEventListener("click",()=>vs(r.id,h.dataset.l))),pn(".cx-layer").forEach(h=>{h.addEventListener("pointerenter",()=>dn(h.dataset.k)),h.addEventListener("pointerleave",()=>dn(be.pin)),vt("button",h).addEventListener("click",()=>{be.pin=be.pin===h.dataset.k?null:h.dataset.k,dn(be.pin),be.e<.5&&Oc(1)})}),vt("#spec").scrollTop=0,tx(r)}var Bc=r=>_m[r.id]||{sure:"inferred",src:(r.src||[]).map(e=>[e,"t"])};function ex(r){let e=Bc(r),t=ml[e.sure];return`<div class="cx-sure" data-s="${e.sure}"><p><b><i aria-hidden="true"></i>${t.n}</b>${r.drawn?` ${lt(r.drawn)}`:""}</p>
    <a href="#sources" class="cx-jump">${e.src.length} ${e.src.length===1?"source":"sources"}, and what each one backs \u2193</a></div>`}function tx(r){let e=vt("#cite");if(!e)return;let t=Bc(r),i=ml[t.sure],n=mm.map(([c,l])=>{let u=t.src.filter(([,h])=>h.includes(c)).map(([h])=>{let d=K_[h];return d?`<li><a href="${d[1]}" target="_blank" rel="noopener">${lt(d[0])}</a></li>`:""}).join("");return u?`<div class="cx-g"><h4>${l}</h4><ul class="src">${u}</ul></div>`:""}).join(""),s=c=>t.src.some(([,l])=>l.includes(c)),o=r.num||{},a=[!s("l")&&"Nothing public shows how the package is laid out, so it\u2019s drawn generic.",!s("m")&&!o.mem&&"The memory isn\u2019t disclosed.",!s("s")&&!o.tr&&!o.node&&"Neither the transistor count nor the process is disclosed.",!s("p")&&!o.pw&&!o.one&&"Power and scale aren\u2019t disclosed."].filter(Boolean);e.innerHTML=`
    <p class="kicker">Sources</p>
    <h2>${lt(r.name)}</h2>
    <div class="cx-sure big" data-s="${t.sure}"><p><b><i aria-hidden="true"></i>${i.n}</b> ${lt(i.d)}</p>${r.drawn?`<p class="cx-how">${lt(r.drawn)}</p>`:""}</div>
    <div class="cx-gs">${n}</div>
    ${a.length?`<p class="cx-gap">${a.join(" ")}</p>`:""}`}function ix(){let r=vt("#sureIdx");r&&(r.innerHTML=Object.entries(ml).map(([e,t])=>{let i=Fo.filter(n=>Bc(n).sure===e);return`<div class="cx-sure" data-s="${e}"><p><b><i aria-hidden="true"></i>${t.n}</b> <small>${i.length}</small></p><p class="cx-def">${lt(t.d)}</p>
      <p class="cx-idx">${i.map(n=>`<a href="#${n.id}" data-id="${n.id}">${lt(n.name)}</a>`).join("")}</p></div>`}).join(""),r.addEventListener("click",e=>{let t=e.target.closest("a[data-id]");t&&(e.preventDefault(),vs(t.dataset.id),scrollTo({top:0,behavior:fn?"auto":"smooth"}))}))}var Mm=null;function rx(){let r=am.map(e=>{let t=vl.filter(i=>i.shelf===e.k);return t.length?`<span class="cx-shelf">${lt(e.n)}</span>`+t.map(i=>`<button type="button" class="cx-sec" data-s="${i.k}" aria-pressed="false">${lt(i.n)}<small>${i.chips.length}</small></button>`).join(""):""}).join("");vt("#rail").innerHTML=`<div class="cx-secs" role="group" aria-label="Sections">${r}</div><div class="cx-lane"><p class="cx-lk"><b id="secName"></b><span id="secTag"></span></p><div class="cx-pills" id="pills" role="group" aria-label="Chips in this section"></div></div>`,pn(".cx-sec").forEach(e=>e.addEventListener("click",()=>{let t=vl.find(i=>i.k===e.dataset.s);vs(([...t.chips].reverse().find(i=>!i.ghost)||t.chips[0]).id)}))}var Am=(r,e)=>r.scrollTo({left:e.offsetLeft-r.offsetLeft-(r.clientWidth-e.offsetWidth)/2,behavior:fn?"auto":"smooth"});function nx(r){if(Mm===r)return;Mm=r;let e=vl.find(t=>t.k===r);vt("#secName").textContent=e.n,vt("#secTag").textContent=e.d,vt("#pills").innerHTML=e.chips.map(t=>`<button type="button" class="cx-pill${t.ghost?" ghost":""}" data-id="${t.id}"${t.ghost?' title="Announced, not shipping yet"':""}><b>${lt(t.name)}</b><small>${lt(t.yearTxt||t.year)}</small></button>`).join(""),pn(".cx-pill").forEach(t=>t.addEventListener("click",()=>vs(t.dataset.id))),pn(".cx-sec").forEach(t=>{let i=t.dataset.s===r;t.setAttribute("aria-pressed",i),i&&Am(t.parentElement,t)})}function sx(){nx(be.chip.fam),pn(".cx-pill").forEach(r=>{let e=r.dataset.id===be.chip.id;r.setAttribute("aria-pressed",e),e&&Am(r.parentElement,r)})}function Oc(r){be.target=r,bl.value=Math.round(r*100),wl.textContent=r>.5?"Put it back together":"Pull it apart",wl.setAttribute("aria-pressed",r>.5)}bl.addEventListener("input",()=>{be.target=bl.value/100,be.e=be.target,wl.textContent=be.target>.5?"Put it back together":"Pull it apart"});wl.addEventListener("click",()=>Oc(be.target>.5?0:1));var Tl=r=>{let e=Fo.findIndex(t=>t.id===be.chip.id);vs(Fo[(e+r+Fo.length)%Fo.length].id)};vt("#prevChip").addEventListener("click",()=>Tl(-1));vt("#nextChip").addEventListener("click",()=>Tl(1));addEventListener("keydown",r=>{r.target.closest("input, textarea")||r.metaKey||r.ctrlKey||r.altKey||(r.key==="ArrowRight"?(Tl(1),r.preventDefault()):r.key==="ArrowLeft"?(Tl(-1),r.preventDefault()):r.key==="e"||r.key==="E"?Oc(be.target>.5?0:1):r.key==="Escape"&&(be.pin=null,dn(null)))});function Rm(){let r=Oo.clientWidth,e=Oo.clientHeight;!ki||!r||!e||(ki.setSize(r,e,!1),xs.setSize(r,e),document.documentElement.style.setProperty("--dockh",vt("#dock").offsetHeight+"px"),Kt.aspect=r/e,Kt.updateProjectionMatrix())}new ResizeObserver(()=>{Rm(),be.view&&wm(!0)}).observe(Oo);var Cm=!0;new IntersectionObserver(([r])=>{Cm=r.isIntersecting}).observe(Oo);function Pm(r){requestAnimationFrame(Pm);let e=Math.min(.05,(r-be.last)/1e3);if(be.last=r,!ki||!Cm||document.hidden||!be.view)return;let t=fn?1:e*1.5;if(be.e+=xl(be.target-be.e,-t,t),Q_(),oi.from){let i=xl((r-oi.t0)/900,0,1),n=Sm(i);Kt.position.lerpVectors(oi.from,oi.to,n),ci.target.lerpVectors(oi.tFrom,oi.tTo,n),i>=1&&(oi.from=null)}if(be.idle+=e,ci.autoRotate=!fn&&be.idle>5&&!oi.from,ci.update(),yl){yl=null;let i=Em();dn(i||be.pin)}xs.render(),J_()}ci&&ci.addEventListener("start",()=>{be.idle=0,oi.from=null});rx();ix();vt("#spec").addEventListener("click",r=>{r.target.closest(".cx-jump")&&(r.preventDefault(),vt("#sources").scrollIntoView({behavior:fn?"auto":"smooth"}))});Rm();var Bo=location.hash.slice(1).split("-"),ox=hn(Bo[0])&&!hn(Bo[0]).hidden?Bo[0]:"h100";vs(ox,["rack","super","gpu"].includes(Bo[1])?Bo[1]:null);requestAnimationFrame(Pm);var ax=vt("#nav"),Dm=()=>ax.classList.toggle("solid",scrollY>40);addEventListener("scroll",Dm,{passive:!0});Dm();
